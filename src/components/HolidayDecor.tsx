import Image from "next/image";
import { CheckCheck } from "lucide-react";
import { NARROW } from "@/components/promoFormat";
import type { Holidays } from "@/data/holidays";

// Adornos de la sección de Fiestas: bolitas colgantes, moño, acebo, el cartel de horarios,
// el aviso de esperar la respuesta y las ilustraciones de los accesos a la mesa y al asado

// El aviso más importante de los encargos de fiestas: si la sucursal no te contestó, el encargo todavía
// no está anotado. El doble tilde de WhatsApp es lo único que acompaña al texto
// En el paso 3 del encargo ya hay un círculo con el número, así que va sin ícono (`icon={false}`)
export function ReplyNotice({ tone = "dark", icon = true }: { tone?: "dark" | "light"; icon?: boolean }) {
  const dark = tone === "dark";
  return (
    <div className="flex max-w-md items-start gap-4">
      {icon && <span
        className={`grid size-12 shrink-0 place-content-center rounded-full ${dark ? "bg-fluo text-tinta" : "bg-tinta text-fluo"}`}
        aria-hidden
      >
        <CheckCheck size={26} />
      </span>}
      <p>
        <span className={`font-carta block text-2xl leading-tight font-semibold sm:text-3xl ${dark ? "text-white" : "text-tinta"}`}>
          Esperá la respuesta de tu sucursal
        </span>
        <span className={`mt-1.5 block leading-snug ${dark ? "text-white/80" : "text-tinta/75"}`}>
          Tu encargo queda confirmado recién cuando te contestan.
        </span>
      </p>
    </div>
  );
}

// Acceso a la mesa: tres platos servidos sobre el mantel a cuadros
export function TableArt() {
  const plates = [
    { src: "/fiestas/peceto.webp", className: "left-[6%] top-[24%] size-24 sm:size-28 -rotate-6" },
    { src: "/fiestas/pollo-arrollado.webp", className: "right-[6%] top-[22%] size-24 sm:size-28 rotate-6" },
    { src: "/fiestas/lechon.webp", className: "left-1/2 top-[8%] size-32 -translate-x-1/2 sm:size-36 z-10" },
  ];
  return (
    <div className="mantel relative h-44 overflow-hidden sm:h-48" aria-hidden>
      {plates.map((p) => (
        <span
          key={p.src}
          className={`absolute overflow-hidden rounded-full border-[7px] border-white shadow-[0_10px_20px_rgb(43_34_32/0.35)] transition-transform duration-500 group-hover:scale-105 ${p.className}`}
        >
          <Image src={p.src} alt="" fill sizes="144px" className="object-cover" />
        </span>
      ))}
    </div>
  );
}

// Acceso al asado: varios cortes sobre la rejilla de la parrilla
export function GrillArt() {
  const cuts = [
    { src: "/ofertas/costilla.webp", className: "left-[3%] top-[10%] h-[48%] w-[30%]" },
    { src: "/ofertas/vacio.webp", className: "left-[34%] top-[6%] h-[50%] w-[32%]" },
    { src: "/ofertas/entrana.webp", className: "right-[2%] top-[8%] h-[52%] w-[30%] rotate-90" },
    { src: "/ofertas/chorizo.webp", className: "left-[4%] bottom-[6%] h-[38%] w-[28%]" },
    { src: "/ofertas/morcilla.webp", className: "left-[36%] bottom-[8%] h-[34%] w-[28%]" },
    { src: "/ofertas/mollejas.webp", className: "right-[6%] bottom-[6%] h-[38%] w-[22%] -rotate-12" },
  ];
  return (
    <div className="rejilla relative h-44 overflow-hidden sm:h-48" aria-hidden>
      {cuts.map((c) => (
        <span key={c.src} className={`absolute transition-transform duration-500 group-hover:scale-105 ${c.className}`}>
          <Image src={c.src} alt="" fill sizes="160px" className="object-contain drop-shadow-[0_6px_8px_rgb(0_0_0/0.6)]" />
        </span>
      ))}
    </div>
  );
}

// Bolita de árbol colgada de un hilo. Cada una con su largo, color y momento del vaivén
export function Ornament({ className, color, length, delay }: { className: string; color: string; length: number; delay: string }) {
  return (
    <div className={`colgante pointer-events-none absolute top-0 z-0 ${className}`} style={{ animationDelay: delay }} aria-hidden>
      <span className="mx-auto block w-px bg-white/45" style={{ height: length }} />
      <svg viewBox="0 0 40 48" className="-mt-px w-10 drop-shadow-[0_6px_8px_rgb(0_0_0/0.35)] sm:w-12">
        <rect x="14" y="0" width="12" height="7" rx="1.5" fill="#d8b25a" />
        <circle cx="20" cy="27" r="19" fill={color} />
        <path d="M2.5 24 Q20 32 37.5 24" stroke="#fff" strokeOpacity=".35" strokeWidth="2.5" fill="none" />
        <ellipse cx="13" cy="19" rx="4.5" ry="7" fill="#fff" fillOpacity=".35" transform="rotate(30 13 19)" />
      </svg>
    </div>
  );
}

// Moño de regalo para la esquina de cada tarjeta
export function Bow() {
  return (
    <svg viewBox="0 0 64 44" className="absolute -top-5 right-4 z-10 w-14 drop-shadow-[0_3px_4px_rgb(0_0_0/0.3)]" aria-hidden>
      <path d="M30 20 C 18 2, 2 6, 6 18 C 9 27, 22 24, 30 20 Z" className="fill-carmesi" />
      <path d="M34 20 C 46 2, 62 6, 58 18 C 55 27, 42 24, 34 20 Z" className="fill-carmesi" />
      <path d="M29 22 L 20 42 L 26 39 L 30 43 L 32 24 Z" className="fill-carmesi-oscuro" />
      <path d="M35 22 L 44 42 L 38 39 L 34 43 L 32 24 Z" className="fill-carmesi-oscuro" />
      <rect x="26" y="15" width="12" height="11" rx="3" className="fill-carmesi-oscuro" />
    </svg>
  );
}

// Ramito de acebo
export function Holly({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 80 50" className={className} aria-hidden>
      <path d="M40 30 C 30 10, 10 8, 2 14 C 8 16, 8 22, 4 26 C 12 26, 16 32, 14 38 C 24 32, 34 34, 40 30 Z" className="fill-perejil" />
      <path d="M40 30 C 50 10, 70 8, 78 14 C 72 16, 72 22, 76 26 C 68 26, 64 32, 66 38 C 56 32, 46 34, 40 30 Z" className="fill-perejil" />
      <circle cx="36" cy="32" r="6" className="fill-carmesi" />
      <circle cx="45" cy="34" r="6" className="fill-carmesi" />
      <circle cx="40" cy="25" r="6" className="fill-carmesi" />
      <circle cx="38" cy="23" r="1.8" fill="#fff" fillOpacity=".6" />
    </svg>
  );
}

// Hoja de almanaque para los días con horario especial
function CalendarSheet({ day, tilt }: { day: string; tilt: string }) {
  return (
    <div className={`w-24 shrink-0 bg-white text-center shadow-[0_6px_14px_rgb(43_34_32/0.25)] sm:w-28 ${tilt}`}>
      <div className="relative bg-carmesi py-1.5 text-xs font-bold tracking-widest text-white uppercase">
        {/* Los aritos del almanaque */}
        <span className="absolute -top-2 left-4 h-4 w-1.5 rounded-full bg-tinta/75" aria-hidden />
        <span className="absolute -top-2 right-4 h-4 w-1.5 rounded-full bg-tinta/75" aria-hidden />
        Diciembre
      </div>
      <p className="font-display py-2 text-6xl leading-none font-extrabold text-carmesi sm:text-7xl">{day}</p>
    </div>
  );
}

// El horario de las fiestas como el cartel que se cuelga en la puerta del local
export function HoursSign({ hours }: { hours: Holidays["hours"] }) {
  return (
    <div className="cartel-fiestas relative mx-auto w-full max-w-sm pt-16">
      {/* Clavo y los dos hilos que sostienen el cartel */}
      <svg viewBox="0 0 200 64" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-16 w-full" aria-hidden>
        <path d="M100 6 L 40 64 M100 6 L 160 64" stroke="#e9dcc0" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="absolute top-0.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-[#d8b25a] shadow" aria-hidden />

      <div className="relative bg-[#fbf6ea] p-2 text-tinta shadow-[0_24px_50px_rgb(0_0_0/0.45)]">
        <Holly className="absolute -top-6 -left-6 w-24 -rotate-12" />
        <div className="border-2 border-dashed border-carmesi/40 px-5 pt-6 pb-7 text-center sm:px-7">
          <p className="font-fiesta text-4xl leading-none text-carmesi sm:text-5xl">Horario de fiestas</p>

          <div className="mt-6 flex justify-center gap-4">
            {hours.days.map((d, i) => (
              <CalendarSheet key={d} day={d} tilt={i % 2 ? "rotate-2" : "-rotate-3"} />
            ))}
          </div>

          <p className="mt-6 text-sm font-bold tracking-[0.2em] text-gris uppercase">{hours.mode}</p>
          <p className="mt-1 flex items-baseline justify-center gap-2 text-carmesi">
            <span className="text-2xl font-bold">de</span>
            <span className={`${NARROW} text-7xl leading-none font-black tabular-nums sm:text-8xl`}>{hours.from}</span>
            <span className="text-2xl font-bold">a</span>
            <span className={`${NARROW} text-7xl leading-none font-black tabular-nums sm:text-8xl`}>{hours.to}</span>
            <span className="text-2xl font-bold">hs</span>
          </p>

          {/* Sello de goma, como el de la caja */}
          <p className="mt-5 inline-block -rotate-3 rounded-md border-[3px] border-carmesi px-3 py-1 text-lg font-black text-carmesi uppercase">
            {hours.afternoon}
          </p>
        </div>
      </div>
    </div>
  );
}
