import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const GATEWAY_URL = "https://connector-gateway.lovable.dev/resend";
const ADMIN_EMAIL = "icecoocidental@gmail.com";
// Troque para um endereço do seu domínio verificado no Resend (ex.: "I.C.E.C.O. <inscricoes@seudominio.com.br>")
const FROM = "I.C.E.C.O. <onboarding@resend.dev>";

const schema = z.object({
  nome: z.string().trim().min(2).max(120),
  nascimento: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  telefone: z.string().trim().min(8).max(30),
  email: z.string().trim().email().max(255),
  interesse: z.string().trim().min(1).max(80),
  mensagem: z.string().trim().max(1500).optional().default(""),
});

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function sendEmail(payload: Record<string, unknown>) {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const resendKey = process.env["RESEND_API_KEY"];
  if (!lovableKey || !resendKey) throw new Error("Email credentials not configured");
  const res = await fetch(`${GATEWAY_URL}/emails`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${lovableKey}`,
      "X-Connection-Api-Key": resendKey,
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const body = await res.text();
    console.error(`Resend failed [${res.status}]: ${body}`);
    throw new Error(`Resend failed [${res.status}]`);
  }
}

export const enviarInscricao = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => schema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("inscricoes")
      .insert({ ...data, mensagem: data.mensagem || null })
      .select("id")
      .single();
    if (error || !row) {
      console.error("Insert failed", error);
      return { ok: false as const };
    }

    const [y, m, d] = data.nascimento.split("-");
    const linhas: [string, string][] = [
      ["Nome completo", data.nome],
      ["Data de nascimento", `${d}/${m}/${y}`],
      ["Telefone/WhatsApp", data.telefone],
      ["E-mail", data.email],
      ["Área de interesse", data.interesse],
      ["Mensagem", data.mensagem || "Não informada"],
    ];
    const tabela = linhas
      .map(([k, v]) => `<tr><td style="padding:6px 12px;font-weight:bold;vertical-align:top">${esc(k)}</td><td style="padding:6px 12px;white-space:pre-wrap">${esc(v)}</td></tr>`)
      .join("");

    try {
      await sendEmail({
        from: FROM,
        to: [ADMIN_EMAIL],
        reply_to: data.email,
        subject: `Nova inscrição - ${data.nome}`,
        html: `<div style="font-family:Arial,sans-serif"><h2>Nova inscrição no I.C.E.C.O.</h2><table>${tabela}</table></div>`,
        text: linhas.map(([k, v]) => `${k}: ${v}`).join("\n"),
      });
      await supabaseAdmin.from("inscricoes").update({ email_admin_enviado: true }).eq("id", row.id);
    } catch {
      return { ok: false as const };
    }

    try {
      await sendEmail({
        from: FROM,
        to: [data.email],
        reply_to: ADMIN_EMAIL,
        subject: "Recebemos sua inscrição - I.C.E.C.O.",
        html: `<div style="font-family:Arial,sans-serif"><h2>Olá, ${esc(data.nome)}!</h2><p>Recebemos sua inscrição no Instituto Cultural e Esportivo de Cidade Ocidental (I.C.E.C.O.) para <b>${esc(data.interesse)}</b>.</p><p>Nossa equipe entrará em contato em breve.</p><p>Instituto Cultural e Esportivo de Cidade Ocidental<br/>icecoocidental@gmail.com · @icecoocidental</p></div>`,
      });
      await supabaseAdmin.from("inscricoes").update({ email_candidato_enviado: true }).eq("id", row.id);
    } catch {
      // A inscrição foi registrada e o Instituto avisado; a confirmação ao candidato falhou.
    }
    return { ok: true as const };
  });
