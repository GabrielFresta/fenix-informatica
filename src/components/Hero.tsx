import { useEffect, useState } from "react";
import { whatsappLink } from "../config";

const IMAGENS = [
  { src: "/img/letreiro.jpg", alt: "Letreiro neon da Fênix Informática" },
  { src: "/img/fachada.jpg", alt: "Fachada da Fênix Informática" },
];

const INTERVALO_MS = 4000;

export default function Hero() {
  const [atual, setAtual] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => {
      setAtual((i) => (i + 1) % IMAGENS.length);
    }, INTERVALO_MS);

    return () => clearInterval(id);
  }, []);

  return (
    <div className="hero">
      <div>
        <h1>Seu computador de volta à vida.</h1>
        <p>
          Assistência técnica para notebooks, computadores, videogames e
          impressoras. Diagnóstico claro, conserto bem feito e garantia no
          serviço.
        </p>
        <div className="cta">
          <a
            className="btn"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Pedir orçamento
          </a>
          <a className="btn ghost" href="#servicos">
            Ver serviços
          </a>
        </div>
      </div>
      <div>
        <figure className="carousel">
          {IMAGENS.map((img, i) => (
            <img
              key={img.src}
              className={i === atual ? "slide ativo" : "slide"}
              src={img.src}
              alt={img.alt}
              width={640}
              height={544}
              aria-hidden={i !== atual}
            />
          ))}
        </figure>
        <div className="badge">
          <b>90 dias</b>de garantia nos notebooks usados que vendemos.
        </div>
      </div>
    </div>
  );
}
