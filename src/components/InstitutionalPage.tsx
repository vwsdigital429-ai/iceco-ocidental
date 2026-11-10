import logo from "@/assets/iceco-logo.png.asset.json";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Music2, Trophy, HeartHandshake, Users, CalendarDays, Images, Landmark, Instagram } from "lucide-react";

const nav=[["Início","/"],["Quem somos","/quem-somos"],["Cultura","/cultura"],["Esporte","/esporte"],["Diretoria","/diretoria"],["Eventos","/eventos"],["Galeria","/galeria"]] as const;
const icons={cultura:Music2,esporte:Trophy,social:HeartHandshake,diretoria:Users,eventos:CalendarDays,galeria:Images,quem:Landmark};

export function InstitutionalPage({number,eyebrow,title,highlight,intro,paragraphs,items=[],note,kind="quem"}:{
 number:string;eyebrow:string;title:string;highlight:string;intro:string;paragraphs:string[];items?:{title:string;description:string;image?:string;name?:string}[];note?:string;kind?:keyof typeof icons;
}) {
 const Icon=icons[kind];
 const [menuOpen,setMenuOpen]=useState(false);
 return <main className="iceco-site subpage">
  <header className="site-header"><Link className="brand" to="/"><img className="brand-logo" src={logo.url} alt="Logo I.C.E.C.O." /><span><b>I.C.E.C.O.</b><small>Instituto Cultural e Esportivo<br/>de Cidade Ocidental</small></span></Link>
   <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Abrir menu">{menuOpen ? "Fechar" : "Menu"}</button><nav className={menuOpen ? "nav-links open" : "nav-links"}>{nav.map(([label,to])=><Link key={to} to={to} onClick={()=>setMenuOpen(false)}>{label}</Link>)}<a href="https://www.instagram.com/icecoocidental/" target="_blank" rel="noopener noreferrer" onClick={()=>setMenuOpen(false)} className="nav-instagram"><Instagram size={15}/> Instagram</a></nav><a className="header-cta" href="/#contato">Faça parte <ArrowRight size={16}/></a>
  </header>
  <section className="subpage-hero"><span className="eyebrow light">{eyebrow}</span><div className="subpage-icon"><Icon size={36}/></div><h1>{title}<br/><em>{highlight}</em></h1><p>{intro}</p><Link className="btn btn-gold" to="/">Voltar ao início <ArrowLeft size={17}/></Link></section>
  <section className="section subpage-content"><div className="section-label"><span>{number}</span> I.C.E.C.O. · CIDADE OCIDENTAL</div><div className="subpage-copy"><div><h2>Nosso compromisso<br/>com <em>{highlight.toLowerCase()}</em>.</h2></div><div className="body-copy">{paragraphs.map((p,i)=><p key={i}>{p}</p>)}</div></div>
  {items.length>0&&<div className="subpage-cards">{items.map((item,i)=><article className={item.image ? "subpage-card with-photo" : "subpage-card"} key={item.title}><span>0{i+1}</span>{item.image&&<div className="subpage-card-photo"><img src={item.image} alt={item.name ? `${item.name} — ${item.title}` : item.title} loading="lazy"/></div>}<h3>{item.title}</h3>{item.name&&<b className="subpage-card-name">{item.name}</b>}<p>{item.description}</p></article>)}</div>}
  {note&&<div className="subpage-note"><Icon/><p>{note}</p></div>}
  </section>
  <footer className="footer"><Link className="brand footer-brand" to="/"><img className="brand-logo" src={logo.url} alt="Logo I.C.E.C.O." /><span><b>I.C.E.C.O.</b><small>Instituto Cultural e Esportivo<br/>de Cidade Ocidental</small></span></Link><p>Cultura, esporte e cidadania transformando vidas.</p><a href="/#contato">Entre em contato →</a></footer>
 </main>;
}
