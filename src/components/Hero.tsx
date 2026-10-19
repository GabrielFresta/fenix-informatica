import { whatsappLink } from "../config";

export default function Hero() {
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
        <figure className="sign">
          <img
            src="/img/letreiro.jpg"
            width={640}
            height={544}
            alt="Letreiro neon da Fênix Informática"
          />
        </figure>
        <div className="badge">
          <b>90 dias</b>de garantia nos notebooks usados que vendemos.
        </div>
      </div>
    </div>
  );
}
