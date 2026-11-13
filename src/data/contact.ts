// WhatsApp de la central de encargos. Es uno solo para toda la red: la central recibe los pedidos
// y le indica a cada cliente en qué sucursal retirarlos. Las sucursales no tienen número propio.
// Formato wa.me: 549 + característica + número, sin 0 ni 15 (+54 9 3564 58-0277)
export const WHATSAPP_CENTRAL = "5493564580277";
// El mismo número, como se escribe para mostrarlo en la página
export const WHATSAPP_VISIBLE = "+54 9 3564 58-0277";

// Instagram de la marca. Va en el pie de página y en los datos para buscadores
export const INSTAGRAM_USUARIO = "supercarnes.nestor";
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_USUARIO}/`;

export const whatsappLink =(text: string) =>
  `https://wa.me/${WHATSAPP_CENTRAL}?text=${encodeURIComponent(text)}`;
