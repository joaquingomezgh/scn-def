// Sección de Fiestas: los productos para encargar y el horario especial del 24 y el 31.
// Aparece sola hasta `endsAt` y después desaparece de la página y del menú, sin tocar el código.
// Para la próxima temporada: cambiar las fechas y los productos. Para sacarla antes: `holidays = null`.

export type HolidayItem = {
  product: string;
  tag: string; // Para qué se usa, en el cartelito amarillo
  note: string;
  image: string; // Foto entera del plato, en public/fiestas
};

export type Holidays = {
  endsAt: string;
  // Hasta cuándo se aceptan encargos para cada fiesta. La cuenta regresiva va al próximo cierre que falte
  // `until` es el primer instante en que ya no se toma: "hasta el 22" se escribe como el 23 a las 00:00
  deadlines: { label: string; until: string }[];
  items: HolidayItem[];
  // El cartel de la puerta: qué días, de qué hora a qué hora, y la aclaración de la tarde
  hours: { days: string[]; from: string; to: string; mode: string; afternoon: string };
  // Los cortes para el asado, en hileras. Las fotos son los recortes de la biblioteca (public/ofertas);
  // si un corte no tiene foto, se muestra con un ícono
  grill: { title: string; cuts: { name: string; image?: string }[] }[];
};

export const holidays: Holidays | null = {
  endsAt: "2027-01-01T14:00:00-03:00",
  deadlines: [
    { label: "Navidad", until: "2026-12-23T00:00:00-03:00" },
    { label: "Año Nuevo", until: "2026-12-30T00:00:00-03:00" },
  ],
  items: [
    {
      product: "Lechón",
      tag: "La estrella de la mesa",
      note: "El protagonista de la noche. Encargalo con tiempo para asegurarte el tuyo.",
      image: "/fiestas/lechon.webp",
    },
    {
      product: "Pulpetines",
      tag: "Listos para el horno",
      note: "Rellenos y armados en bandeja. Los llevás y van directo al horno.",
      image: "/fiestas/pulpetines.webp",
    },
    {
      product: "Salames",
      tag: "Secos y en grasa",
      note: "Para cortar en la tabla de la previa, con unas aceitunas y un buen pan.",
      image: "/fiestas/salames.webp",
    },
    {
      product: "Pollo arrollado",
      tag: "Para la mesa fría",
      note: "Relleno y atado, para hacer al horno y servir frío o caliente.",
      image: "/fiestas/pollo-arrollado.webp",
    },
    {
      product: "Peceto",
      tag: "Para el vitel toné",
      note: "El clásico de la mesa navideña. Te lo dejamos limpio y listo para hervir.",
      image: "/fiestas/peceto.webp",
    },
    {
      product: "Matambre",
      tag: "Para hacer arrollado",
      note: "Bien parejo para rellenar y enrollar a tu gusto.",
      image: "/fiestas/matambre-arrollado.webp",
    },
    {
      product: "Lengua",
      tag: "Para la picada",
      note: "A la vinagreta o en la picada de la previa.",
      image: "/fiestas/lengua.webp",
    },
  ],
  hours: {
    days: ["24", "31"],
    from: "8",
    to: "14",
    mode: "Abierto de corrido",
    afternoon: "Por la tarde, cerrado",
  },
  grill: [
    {
      title: "Vacuno",
      cuts: [
        { name: "Costilla", image: "/ofertas/costilla.webp" },
        { name: "Vacío", image: "/ofertas/vacio.webp" },
        { name: "Matambre", image: "/ofertas/matambre.webp" },
        { name: "Marucha", image: "/ofertas/marucha.webp" },
        { name: "Entraña", image: "/ofertas/entrana.webp" },
      ],
    },
    {
      title: "Cerdo",
      cuts: [
        { name: "Costilla de cerdo", image: "/ofertas/costilla-de-cerdo.webp" },
        { name: "Vacío de cerdo", image: "/ofertas/vacio-de-cerdo.webp" },
        { name: "Matambre de cerdo", image: "/ofertas/matambre-de-cerdo.webp" },
        { name: "Churrasco de cerdo", image: "/ofertas/churrasco-de-cerdo.webp" },
      ],
    },
    {
      title: "Achuras y embutidos",
      cuts: [
        { name: "Chorizo", image: "/ofertas/chorizo.webp" },
        { name: "Morcilla", image: "/ofertas/morcilla.webp" },
        { name: "Chinchulines condimentados", image: "/ofertas/chinchulines.webp" },
        { name: "Mollejas", image: "/ofertas/mollejas.webp" },
        { name: "Riñón", image: "/ofertas/rinon.webp" },
        { name: "Corazón", image: "/ofertas/corazon.webp" },
        { name: "Tripa gorda", image: "/ofertas/tripa-gorda.webp" },
      ],
    },
  ],
};
