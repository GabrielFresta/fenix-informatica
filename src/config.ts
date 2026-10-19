export const WHATSAPP_NUMBER = "5522998789622";
export const WHATSAPP_DISPLAY = "(22) 99878-9622";
export const INSTAGRAM_URL = "https://www.instagram.com/fenix_informatica_spa/";
export const INSTAGRAM_HANDLE = "@fenix_informatica_spa";
export const ADDRESS = "Av. Francisco Coelho Pereira, nº 12, Centro";
export const HOURS = "Segunda a sexta, 9h às 17h";

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
