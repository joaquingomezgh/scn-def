// Ofertas de la semana: una tanda de varios productos. No tienen fecha de cierre porque el local no las
// cambia cada semana: quedan publicadas hasta que se reemplaza este objeto, y cuando no hay ninguna se deja en `null`.

export type WeeklyItem = {
  product: string;
  price: number; // precio de oferta, en pesos
  unit: string;
  note?: string; // condición corta, por ejemplo "Llevando 3 kilos"
  image?: string; // foto recortada en public/ofertas/, por ejemplo "/ofertas/vacio.webp"
};

export type WeeklyOffers = {
  terms?: string; // condición que vale para toda la tanda, por ejemplo si es sólo en algunas sucursales
  items: WeeklyItem[];
};

export const weeklyOffers: WeeklyOffers | null = {
  items: [
    { product: "Supremas", price: 18000, unit: "los 2 kilos", image: "/ofertas/supremas-de-pollo.webp" },
    { product: "Cajón de pollo", price: 74000, unit: "el cajón", image: "/ofertas/cajon-de-pollo.webp" },
    { product: "Pollo", price: 3950, unit: "el kilo", image: "/ofertas/pollo.webp" },
    { product: "Pata muslo", price: 9900, unit: "los 3 kilos", image: "/ofertas/pata-muslo.webp" },
    { product: "Pulpas de ternera", price: 39000, unit: "los 2 kilos", note: "1 kilo: $20.400", image: "/ofertas/pulpa-de-ternera.webp" },
    { product: "Milanesas de carne", price: 27000, unit: "los 2 kilos", image: "/ofertas/milanesas-de-carne.webp" },
    { product: "Pulpas de cerdo", price: 9900, unit: "el kilo", image: "/ofertas/pulpa-de-cerdo.webp" },
    { product: "Costilla de cerdo", price: 8990, unit: "el kilo", image: "/ofertas/costilla-de-cerdo.webp" },
    { product: "Costeletas de cerdo", price: 17000, unit: "los 2 kilos", image: "/ofertas/costeleta-de-cerdo.webp" },
    { product: "Milanesas de cerdo", price: 18000, unit: "los 2 kilos", note: "1 kilo: $10.000", image: "/ofertas/milanesas-de-cerdo.webp" },
  ],
};
