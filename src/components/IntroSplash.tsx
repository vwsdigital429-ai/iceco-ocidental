import logo from "@/assets/iceco-logo.png.asset.json";
import { useEffect, useState } from "react";

export function IntroSplash() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    if (sessionStorage.getItem("iceco-intro")) { setShow(false); return; }
    sessionStorage.setItem("iceco-intro", "1");
    const t = setTimeout(() => setShow(false), 3200);
    return () => clearTimeout(t);
  }, []);
  if (!show) return null;
  return (
    <div className="intro-splash" aria-hidden="true" onClick={() => setShow(false)}>
      <div className="intro-panel intro-panel-blue" />
      <div className="intro-panel intro-panel-orange" />
      <svg className="intro-figures" viewBox="0 0 200 160">
        <polygon className="intro-fig intro-fig-blue" points="20,150 70,20 95,20 60,110 95,150" />
        <polygon className="intro-fig intro-fig-orange" points="180,150 130,20 105,20 140,110 105,150" />
      </svg>
      <div className="intro-brand">
        <img src={logo.url} alt="" />
        <b>I.C.E.C.O.</b>
        <small>Cultura · Esporte · Cidadania</small>
      </div>
    </div>
  );
}
