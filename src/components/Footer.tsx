import { whatsappLink } from "../config";

export default function Footer() {
  return (
    <>
      <footer>
        © {new Date().getFullYear()} Fênix Informática. Todos os direitos
        reservados.
      </footer>
      <a
        className="wpp"
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
      >
        WhatsApp
      </a>
    </>
  );
}
