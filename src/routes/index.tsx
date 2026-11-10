import logo from "@/assets/iceco-logo.png.asset.json";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { enviarInscricao } from "@/lib/inscricoes.functions";
import { ArrowRight, Menu, X, Music2, Trophy, Users, HeartHandshake, CalendarDays, Instagram, MapPin, Mail , ChevronRight } from "lucide-react";

export const Route = createFileRoute("/")({ component: Home });

const nav = [
  ["Início", "#inicio"], ["Quem somos", "#quem-somos"], ["Cultura", "#cultura"],
  ["Esporte", "#esporte"], ["Diretoria", "/diretoria"], ["Eventos", "#eventos"], ["Galeria", "#galeria"], ["Inscrições", "#inscricoes"]
];

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const enviar = useServerFn(enviarInscricao);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const handleRegistration = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formEl = event.currentTarget;
    const form = new FormData(formEl);
    setStatus("sending");
    try {
      const res = await enviar({ data: { nome: String(form.get("nome") ?? ""), nascimento: String(form.get("nascimento") ?? ""), telefone: String(form.get("telefone") ?? ""), email: String(form.get("email") ?? ""), interesse: String(form.get("interesse") ?? ""), mensagem: String(form.get("mensagem") ?? "") } });
      if (res.ok) { setStatus("ok"); formEl.reset(); } else setStatus("error");
    } catch { setStatus("error"); }
  };
  return <main className="iceco-site">
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="I.C.E.C.O. início"><img className="brand-logo" src={logo.url} alt="Logo I.C.E.C.O." /><span><b>I.C.E.C.O.</b><small>Instituto Cultural e Esportivo<br/>de Cidade Ocidental</small></span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>{nav.map(([label,href])=><a key={href} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}<a className="nav-instagram" href="https://www.instagram.com/icecoocidental/" target="_blank" rel="noopener noreferrer" onClick={()=>setMenuOpen(false)}><Instagram size={15}/> Instagram</a></nav>
      <a className="header-cta" href="#inscricoes">Inscreva-se <ArrowRight size={16}/></a>
    </header>

    <section className="hero" id="inicio">
      <div className="hero-glow"></div><div className="hero-content">
        <span className="eyebrow light">CIDADE OCIDENTAL · GOIÁS</span>
        <p className="hero-kicker">Cultura, esporte e cidadania</p>
        <h1>Transformando<br/><em>vidas</em> por meio<br/>da comunidade.</h1>
        <p className="hero-copy">O I.C.E.C.O. promove cultura, esporte, arte e inclusão social conectando talentos e oportunidades na região do Entorno.</p>
        <div className="hero-actions"><a className="btn btn-gold" href="#quem-somos">Conheça o Instituto <ArrowRight size={18}/></a><a className="text-link light-link" href="#contato">Conheça o Instituto <ChevronRight size={17}/></a></div>
      </div>
      <div className="hero-side-note">DESDE 22 DE ABRIL DE 2016 <span>·</span> 10 ANOS DE HISTÓRIA</div>
      <div className="hero-bottom"><span>01 / 07</span><span>INSPIRAR · INCLUIR · TRANSFORMAR</span></div>
    </section>

    <section className="intro section" id="quem-somos"><div className="section-label"><span>01</span> NOSSA HISTÓRIA</div><div className="intro-grid"><div><h2>Uma década de<br/><em>propósito</em> e transformação.</h2><p className="lead">Uma década transformando vidas por meio da cultura, do esporte, da educação e da cidadania.</p></div><div className="body-copy"><p>Fundado em 22 de abril de 2016, o Instituto Cultural e Esportivo de Cidade Ocidental — I.C.E.C.O. — nasceu com a missão de promover ações de relevância social, cultural, educacional e esportiva, oferecendo oportunidades e fortalecendo a participação da comunidade.</p><p>Ao longo de sua trajetória, o Instituto consolidou uma atuação voltada à valorização das pessoas e ao desenvolvimento social. Suas iniciativas abrangem bandas e fanfarras, música, dança, teatro, artes visuais, formação profissional, esporte, lazer, assistência social e eventos culturais.</p><p>A cultura ocupa um lugar especial nessa caminhada. O I.C.E.C.O. promove formação artística e musical, oficinas de instrumentos, produção de espetáculos, festivais e projetos que utilizam a arte como instrumento de educação, inclusão e transformação social.</p><a className="text-link" href="#contato">Saiba mais sobre o Instituto <ArrowRight size={17}/></a></div></div><div className="milestone"><strong>10</strong><div><b>anos de I.C.E.C.O.</b><span>Uma década. Muitas histórias. Um propósito.</span></div><span className="milestone-date">2016 — 2026</span></div></section>

    <section className="pillars section" id="cultura"><div className="section-label"><span>02</span> NOSSAS FRENTES</div><div className="section-heading"><h2>O que nos <em>move</em></h2><p>Oportunidades para aprender, criar, conviver e transformar realidades.</p></div><div className="pillar-grid">
      <article className="pillar-card culture"><div className="pillar-icon"><Music2/></div><span className="card-index">01 / CULTURA</span><h3>Arte que conecta<br/>e transforma.</h3><p>Música, bandas e fanfarras, dança, teatro, artes visuais, oficinas e formação artística para todas as idades.</p><a href="#eventos">Explorar cultura <ArrowRight size={17}/></a></article>
      <article className="pillar-card sport" id="esporte"><div className="pillar-icon"><Trophy/></div><span className="card-index">02 / ESPORTE</span><h3>Movimento que<br/>cria oportunidades.</h3><p>Esporte, lazer, convivência e atividades que estimulam saúde, disciplina, inclusão e espírito de equipe.</p><a href="#eventos">Explorar esporte <ArrowRight size={17}/></a></article>
      <article className="pillar-card social"><div className="pillar-icon"><HeartHandshake/></div><span className="card-index">03 / SOCIAL</span><h3>Comunidade mais<br/>forte e presente.</h3><p>Educação, cidadania, voluntariado, qualificação e ações para ampliar oportunidades e fortalecer direitos.</p><a href="#contato">Participe <ArrowRight size={17}/></a></article>
    </div></section>

    <section className="quote-band"><div className="quote-mark">“</div><blockquote>Acreditamos no poder da cultura e do esporte para abrir caminhos, aproximar pessoas e construir um futuro com mais oportunidades.</blockquote><span>INSTITUTO CULTURAL E ESPORTIVO DE CIDADE OCIDENTAL</span></section>

    <section className="board section" id="diretoria"><div className="section-label"><span>03</span> QUEM FAZ ACONTECER</div><div className="section-heading"><h2>Uma equipe com<br/><em>compromisso</em>.</h2><p>Uma história construída coletivamente por pessoas que acreditam no potencial da nossa comunidade.</p></div><div className="board-panel"><Users size={34}/><div><h3>Diretoria I.C.E.C.O.</h3><p>Conheça as pessoas que dedicam seu trabalho à missão do Instituto. A relação completa de membros e seus perfis está no material institucional de origem.</p></div><a href="/diretoria" aria-label="Conheça a diretoria"><ArrowRight/></a></div></section>

    <section className="events section" id="eventos"><div className="section-label"><span>04</span> ACONTECE NO I.C.E.C.O.</div><div className="section-heading"><h2>Encontros que viram<br/><em>memórias</em>.</h2><p>Apresentações, festivais, atividades esportivas, oficinas e ações que movimentam Cidade Ocidental.</p></div><div className="event-feature"><div className="event-art"><CalendarDays size={54}/><span>AGENDA I.C.E.C.O.</span></div><div className="event-info"><span className="eyebrow">CULTURA · ESPORTE · COMUNIDADE</span><h3>Uma cidade em movimento.</h3><p>Acompanhe as iniciativas, participe das atividades e fique por dentro da programação do Instituto.</p><a className="btn btn-dark" href="#contato">Consulte a programação <ArrowRight size={17}/></a></div></div></section>

    <section className="gallery section" id="galeria"><div className="section-label"><span>05</span> NOSSOS MOMENTOS</div><div className="gallery-heading"><h2>Histórias em<br/><em>movimento</em>.</h2><p>Registros de uma comunidade que aprende, celebra e cresce junto.</p></div><div className="gallery-grid"><div className="gallery-tile tile-one"><Music2/><span>ARTE E CULTURA</span></div><div className="gallery-tile tile-two"><Trophy/><span>ESPORTE E LAZER</span></div><div className="gallery-tile tile-three"><Users/><span>COMUNIDADE</span></div><div className="gallery-tile tile-four"><HeartHandshake/><span>INCLUSÃO SOCIAL</span></div></div></section>

    <section className="registration section" id="inscricoes">
      <div className="section-label"><span>07</span> INSCREVA-SE NO I.C.E.C.O.</div>
      <div className="registration-grid">
        <div className="registration-copy"><h2>Seu próximo passo<br/>começa <em>aqui</em>.</h2><p>Preencha seus dados e conte qual atividade do Instituto desperta seu interesse. Sua inscrição será enviada automaticamente ao I.C.E.C.O. e você receberá uma confirmação por e-mail.</p><p className="registration-email"><Mail size={17}/> icecoocidental@gmail.com</p></div>
        <form className="registration-form" onSubmit={handleRegistration}>
          <label>Nome completo<input name="nome" type="text" autoComplete="name" required placeholder="Digite seu nome completo"/></label>
          <div className="registration-fields"><label>Data de nascimento<input name="nascimento" type="date" required/></label><label>Telefone / WhatsApp<input name="telefone" type="tel" autoComplete="tel" required placeholder="(61) 99999-9999"/></label></div>
          <label>E-mail<input name="email" type="email" autoComplete="email" required placeholder="seuemail@exemplo.com"/></label>
          <label>Área de interesse<select name="interesse" required defaultValue=""><option value="" disabled>Selecione uma atividade</option><option>Cultura e música</option><option>Bandas e fanfarras</option><option>Dança e teatro</option><option>Esporte e lazer</option><option>Formação e oficinas</option><option>Voluntariado</option><option>Outras atividades</option></select></label>
          <label>Mensagem (opcional)<textarea name="mensagem" rows={3} placeholder="Conte um pouco mais sobre seu interesse"/></label>
          <label className="registration-consent"><input type="checkbox" required/> Autorizo o uso destes dados para contato sobre esta inscrição.</label>
          <button className="btn btn-gold registration-submit" type="submit" disabled={status === "sending"}>{status === "sending" ? "Enviando..." : "Enviar inscrição"} <ArrowRight size={17}/></button>
          {status === "ok" && <p className="registration-hint" role="status">✅ Inscrição enviada com sucesso! Verifique seu e-mail para a confirmação.</p>}
          {status === "error" && <p className="registration-hint" role="alert">❌ Não foi possível enviar sua inscrição. Tente novamente em instantes ou escreva para icecoocidental@gmail.com.</p>}
        </form>
      </div>
    </section>
    <section className="contact section" id="contato"><div className="contact-copy"><div className="section-label"><span>06</span> CAMINHE COM A GENTE</div><h2>Faça parte<br/>dessa <em>história</em>.</h2><p>Seja voluntário, participe das atividades ou entre em contato para conhecer as formas de apoiar o I.C.E.C.O.</p></div><div className="contact-card"><h3>Vamos conversar?</h3><a href="mailto:icecoocidental@gmail.com?subject=Inscri%C3%A7%C3%A3o%20no%20I.C.E.C.O."><Mail/> icecoocidental@gmail.com</a><a href="https://www.instagram.com/icecoocidental/" target="_blank" rel="noopener noreferrer"><Instagram/> Instagram oficial @icecoocidental</a><span><MapPin/> Cidade Ocidental — GO</span><a className="btn btn-gold" href="#inscricoes">Fazer inscrição <ArrowRight size={17}/></a></div></section>

    <footer className="footer"><a className="brand footer-brand" href="#inicio"><img className="brand-logo" src={logo.url} alt="Logo I.C.E.C.O." /><span><b>I.C.E.C.O.</b><small>Instituto Cultural e Esportivo<br/>de Cidade Ocidental</small></span></a><p>Cultura, esporte e cidadania transformando vidas.</p><span>© 2026 I.C.E.C.O. · Cidade Ocidental, GO</span><a href="https://www.instagram.com/icecoocidental/" target="_blank" rel="noopener noreferrer" aria-label="Instagram oficial do I.C.E.C.O."><Instagram size={18}/> @icecoocidental</a><a href="#inicio">Voltar ao topo ↑</a></footer>
  </main>;
}
