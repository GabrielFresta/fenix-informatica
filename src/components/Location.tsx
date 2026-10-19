import {
  ADDRESS,
  HOURS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
} from "../config";

export default function Location() {
  return (
    <section>
      <h2>Onde nos encontrar</h2>
      <div className="info">
        <div>
          <span>Endereço (novo!)</span>
          <strong>{ADDRESS}</strong>
        </div>
        <div>
          <span>Horário</span>
          <strong>{HOURS}</strong>
        </div>
        <div>
          <span>WhatsApp</span>
          <strong>{WHATSAPP_DISPLAY}</strong>
        </div>
        <div>
          <span>Instagram</span>
          <strong>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              {INSTAGRAM_HANDLE}
            </a>
          </strong>
        </div>
      </div>
    </section>
  );
}
