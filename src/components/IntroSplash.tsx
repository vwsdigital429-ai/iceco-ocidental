import { useEffect, useState, type CSSProperties } from "react";

const LETTERS = ["I", ".", "C", ".", "E", ".", "C", ".", "O"];

const STRIPES = [
  { color: "blue", grow: 1.8 },
  { color: "gold", grow: 0.55 },
  { color: "cream", grow: 0.28 },
  { color: "blue", grow: 1.25 },
  { color: "gold", grow: 0.35 },
];

export function IntroSplash() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem("iceco-intro")) {
      setShow(false);
      return;
    }
    sessionStorage.setItem("iceco-intro", "1");
    const t = setTimeout(() => setShow(false), 3900);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;

  return (
    <div className="intro-splash" aria-hidden="true" onClick={() => setShow(false)}>
      <div className="intro-stripes">
        {STRIPES.map((s, i) => (
          <span
            key={i}
            className={`intro-stripe intro-stripe--${s.color}`}
            style={{ "--i": i, flexGrow: s.grow } as CSSProperties}
          />
        ))}
      </div>
      <div className="intro-brand">
        <div className="intro-word">
          {LETTERS.map((l, i) => (
            <span key={i} style={{ "--i": i } as CSSProperties}>
              {l}
            </span>
          ))}
        </div>
        <div className="intro-rule" />
        <div className="intro-tag">Cultura · Esporte · Cidadania</div>
      </div>
    </div>
  );
}
