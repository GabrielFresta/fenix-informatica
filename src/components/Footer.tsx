import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "../config";

export default function Footer() {
  return (
    <footer>
      <p>
        Siga a gente no Instagram:{" "}
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          {INSTAGRAM_HANDLE}
        </a>
      </p>
      <p>
        © {new Date().getFullYear()} Fênix Informática. Todos os direitos
        reservados.
      </p>
    </footer>
  );
}
