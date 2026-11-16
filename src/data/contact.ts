// Cada sucursal tiene su propio WhatsApp (está en branches.ts). El cliente elige a cuál escribirle
// y el encargo le llega directo a esa sucursal.

// Instagram de la marca. Va en el pie de página y en los datos para buscadores
export const INSTAGRAM_USUARIO = "supercarnes.nestor";
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_USUARIO}/`;

// Link de WhatsApp a un número (formato wa.me) con el mensaje ya escrito
export const whatsappLink = (numero: string, text: string) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(text)}`;
