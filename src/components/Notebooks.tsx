import { whatsappLink } from "../config";

export default function Notebooks() {
  return (
    <section>
      <div className="band">
        <div>
          <h2>Notebooks usados com garantia</h2>
          <p>
            Revisados pela nossa equipe, com Windows 11 e 90 dias de garantia.
            Pergunte pelos modelos disponíveis.
          </p>
        </div>
        <a
          className="btn"
          href={whatsappLink(
            "Olá! Quero saber quais notebooks usados estão disponíveis.",
          )}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver modelos
        </a>
      </div>
    </section>
  );
}
