// Datos estructurados (JSON-LD): le describen a Google y a los asistentes qué hay en la página
// sin que tengan que interpretar el diseño. El reemplazo de "<" evita que un texto cierre la etiqueta
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
