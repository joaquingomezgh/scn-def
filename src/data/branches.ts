// Fuente única de las sucursales: 11 locales en San Francisco, Frontera y Devoto.

// Provincia y código postal de cada ciudad: completan la dirección que leen Google y los buscadores
export const CIUDADES = {
  "San Francisco": { provincia: "Córdoba", codigoPostal: "2400" },
  Frontera: { provincia: "Santa Fe", codigoPostal: "2438" },
  Devoto: { provincia: "Córdoba", codigoPostal: "2426" },
};

export type Ciudad = keyof typeof CIUDADES;

// Un tramo del horario: qué días y en qué turnos abre, con horas de 24 h ("07:30").
// De acá sale el texto de la página y también el horario que leen los buscadores
export type Horario = {
  dias: string; // como se lee en la página
  diasSchema: string[]; // los mismos días en inglés, como los pide schema.org
  turnos: [abre: string, cierra: string][];
};

export type Branch = {
  id: string;
  name: string;
  address: string;
  city: Ciudad;
  hours: Horario[];
  // WhatsApp propio de la sucursal, en formato wa.me: 549 + característica + número, sin 0 ni 15
  whatsapp: string;
  lat: number;
  lng: number;
  mapsUrl: string;
};

// Ruta en Google Maps hasta el punto exacto del pin
const directions = (lat: number, lng: number) =>
  `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

// Horario común a toda la red.
// Si alguna sucursal llega a tener otro horario, ponérselo aparte.
export const HORARIO: Horario[] = [
  {
    dias: "Lunes a sábado",
    diasSchema: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    turnos: [
      ["07:30", "13:00"],
      ["17:30", "21:00"],
    ],
  },
  { dias: "Domingos", diasSchema: ["Sunday"], turnos: [["09:30", "12:30"]] },
];

// "07:30" → "7:30" y "13:00" → "13"
const hora = (h: string) => h.replace(/^0/, "").replace(/:00$/, "");

// Un tramo como se lee en la página: "Lunes a sábado de 7:30 a 13 h y de 17:30 a 21 h"
export const horarioTexto = (h: Horario) =>
  `${h.dias} de ${h.turnos.map(([abre, cierra]) => `${hora(abre)} a ${hora(cierra)} h`).join(" y de ")}`;

// Todo el horario en una frase: "lunes a sábado de 7:30 a 13 h y de 17:30 a 21 h; domingos de 9:30 a 12:30 h"
export const horarioFrase = (hs: Horario[]) => hs.map(horarioTexto).join("; ").toLowerCase();

// Coordenadas tomadas de OpenStreetMap: la esquina exacta o la altura de la calle.
const raw: Omit<Branch, "mapsUrl">[] = [
  // San Francisco (Córdoba)
  { id: "1-de-mayo", name: "1° de Mayo", address: "1° de Mayo y Bv. Sáenz Peña", city: "San Francisco", hours: HORARIO, whatsapp: "5493564474993", lat: -31.4372, lng: -62.07644 },
  { id: "saenz-pena", name: "Sáenz Peña", address: "Bv. Sáenz Peña 2157", city: "San Francisco", hours: HORARIO, whatsapp: "5493454045281", lat: -31.43485, lng: -62.09122 },
  { id: "garibaldi", name: "Garibaldi", address: "Av. Garibaldi y La Madrid", city: "San Francisco", hours: HORARIO, whatsapp: "5493564602092", lat: -31.42142, lng: -62.07628 },
  { id: "libertador", name: "Libertador Norte", address: "Av. Libertador Norte 1200", city: "San Francisco", hours: HORARIO, whatsapp: "5493564523941", lat: -31.41873, lng: -62.08247 },
  { id: "liniers", name: "Liniers", address: "Liniers y Av. 9 de Septiembre", city: "San Francisco", hours: HORARIO, whatsapp: "5493564369127", lat: -31.4414, lng: -62.0764 },
  { id: "caseros", name: "Caseros", address: "Caseros y 9 de Julio", city: "San Francisco", hours: HORARIO, whatsapp: "5493534442201", lat: -31.42932, lng: -62.09723 },
  { id: "rivadavia", name: "Rivadavia", address: "Antártida Argentina y Rivadavia", city: "San Francisco", hours: HORARIO, whatsapp: "5493564648154", lat: -31.44409, lng: -62.08948 },
  // Frontera (Santa Fe): calles numeradas
  { id: "calle-70", name: "Calle 70", address: "Calle 1 y Calle 70", city: "Frontera", hours: HORARIO, whatsapp: "5493564363085", lat: -31.42962, lng: -62.06561 },
  { id: "calle-110", name: "Calle 110", address: "Calle 1 y Calle 110", city: "Frontera", hours: HORARIO, whatsapp: "5493564419611", lat: -31.44566, lng: -62.07001 },
  { id: "calle-100", name: "Calle 100", address: "Calle 100 n.º 395", city: "Frontera", hours: HORARIO, whatsapp: "5493564580277", lat: -31.4413, lng: -62.0647 },
  // Devoto (Córdoba)
  { id: "devoto", name: "Devoto", address: "Bv. San Martín 244", city: "Devoto", hours: HORARIO, whatsapp: "5493564696037", lat: -31.40403, lng: -62.30616 },
];

export const branches: Branch[] = raw.map((b) => ({ ...b, mapsUrl: directions(b.lat, b.lng) }));
