import { createFileRoute } from "@tanstack/react-router";
import * as React from "react";
import logo from "@/assets/iceco-logo.png.asset.json";
import { ArrowLeft, ExternalLink, Instagram } from "lucide-react";

export const Route = createFileRoute("/instagram")({ component: InstagramPage });

function InstagramPage() {
  React.useEffect(() => {
    const scriptId = "elfsight-platform-script";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://elfsightcdn.com/platform.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <main className="iceco-site instagram-page">
      <header className="site-header">
        <a className="brand" href="/" aria-label="I.C.E.C.O. início">
          <img className="brand-logo" src={logo.url} alt="Logo I.C.E.C.O." />
          <span><b>I.C.E.C.O.</b><small>Instituto Cultural e Esportivo<br />de Cidade Ocidental</small></span>
        </a>
        <a className="instagram-back" href="/"><ArrowLeft size={16} /> Voltar ao site</a>
      </header>
      <section className="instagram-hero">
        <span className="eyebrow">ACOMPANHE NOSSAS ATIVIDADES</span>
        <div className="instagram-heading">
          <span className="instagram-icon"><Instagram size={30} /></span>
          <div><h1>Instagram <em>I.C.E.C.O.</em></h1><p>Novidades, projetos, eventos e momentos da nossa comunidade.</p></div>
        </div>
        <a className="btn btn-gold" href="https://www.instagram.com/icecoocidental/" target="_blank" rel="noopener noreferrer">
          Seguir @icecoocidental <ExternalLink size={16} />
        </a>
      </section>
      <section className="instagram-feed-section">
        <div className="instagram-feed-title"><div><span className="section-label">NOSSA COMUNIDADE EM MOVIMENTO</span><h2>Publicações <em>recentes</em></h2></div><span className="instagram-handle">@icecoocidental</span></div>
        <div className="elfsight-app-a67a1da3-0dc6-4979-8027-36aa1ebdc21c" data-elfsight-app-lazy />
        <p className="instagram-feed-note">O feed é carregado pelo serviço Elfsight. Caso as publicações não apareçam, confira se o widget está publicado e se o perfil do Instagram está público.</p>
      </section>
      <footer className="footer"><a className="brand footer-brand" href="/"><img className="brand-logo" src={logo.url} alt="Logo I.C.E.C.O." /><span><b>I.C.E.C.O.</b><small>Instituto Cultural e Esportivo<br />de Cidade Ocidental</small></span></a><p>Cultura, esporte e cidadania transformando vidas.</p><a href="https://www.instagram.com/icecoocidental/" target="_blank" rel="noopener noreferrer">@icecoocidental</a><a href="/">Voltar ao início ↑</a></footer>
    </main>
  );
}
