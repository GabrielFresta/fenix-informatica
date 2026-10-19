import { whatsappLink } from "../config";

export default function Header() {
  return (
    <header>
      <div className="logo">
        FÊNIX<small>INFORMÁTICA</small>
      </div>
      <a
        className="btn"
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
      >
        Chamar no WhatsApp
      </a>
    </header>
  );
}
