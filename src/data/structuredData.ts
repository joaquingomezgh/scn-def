import { branches, CIUDADES } from "@/data/branches";
import { INSTAGRAM_URL, WHATSAPP_CENTRAL } from "@/data/contact";
import { SITE_URL } from "@/data/site";

// La empresa y sus sucursales, en el formato de schema.org que leen Google y los buscadores.
// Todo sale de branches.ts y contact.ts: al sumar una sucursal o cambiar el horario, esto se actualiza solo

const EMPRESA_ID = `${SITE_URL}/#empresa`;
const TELEFONO = `+${WHATSAPP_CENTRAL}`;
const IMAGEN = `${SITE_URL}/opengraph-image.png`;

export const negocioJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": EMPRESA_ID,
      name: "Supercarnes Néstor",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logoscn.png`,
      image: IMAGEN,
      description: `Carnicería con ${branches.length} sucursales en San Francisco, Frontera y Devoto.`,
      telephone: TELEFONO,
      sameAs: [INSTAGRAM_URL],
      // Un solo número para toda la red: la central de encargos por WhatsApp
      contactPoint: {
        "@type": "ContactPoint",
        telephone: TELEFONO,
        contactType: "customer service",
        availableLanguage: "es",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#sitio`,
      url: `${SITE_URL}/`,
      name: "Supercarnes Néstor",
      inLanguage: "es-AR",
      publisher: { "@id": EMPRESA_ID },
    },
    // schema.org no tiene un tipo "carnicería": Store (comercio) es el más cercano
    ...branches.map((b) => ({
      "@type": "Store",
      "@id": `${SITE_URL}/#sucursal-${b.id}`,
      name: `Supercarnes Néstor ${b.name}`,
      description: `Carnicería en ${b.city}. Cortes a medida y encargos por WhatsApp.`,
      url: `${SITE_URL}/#sucursales`,
      image: IMAGEN,
      telephone: TELEFONO,
      address: {
        "@type": "PostalAddress",
        streetAddress: b.address,
        addressLocality: b.city,
        addressRegion: CIUDADES[b.city].provincia,
        postalCode: CIUDADES[b.city].codigoPostal,
        addressCountry: "AR",
      },
      geo: { "@type": "GeoCoordinates", latitude: b.lat, longitude: b.lng },
      hasMap: b.mapsUrl,
      // Un tramo por turno: lunes a sábado tiene mañana y tarde, el domingo solo mañana
      openingHoursSpecification: b.hours.flatMap((h) =>
        h.turnos.map(([opens, closes]) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.diasSchema,
          opens,
          closes,
        })),
      ),
      parentOrganization: { "@id": EMPRESA_ID },
    })),
  ],
};
