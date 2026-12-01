"use client";

import Image from "next/image";
import { ArrowDown, MessageCircle, Sparkles } from "lucide-react";
import HolidayGrill from "@/components/HolidayGrill";
import { Bow, GrillArt, Holly, HoursSign, Ornament, ReplyNotice, TableArt } from "@/components/HolidayDecor";
import { useActive } from "@/components/useActiveOffer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { holidays as data, type HolidayItem } from "@/data/holidays";

// Un solo mensaje para todo el encargo: el cliente escribe abajo qué quiere y cuánto
const MENSAJE = "¡Hola Supercarnes Néstor! Quiero hacer un encargo para las fiestas:\n";

// En escritorio, las cuatro primeras tarjetas van de a dos por fila (3 + 3 columnas) y las tres últimas más chicas (2 + 2 + 2)
const BIG = 4;

// "martes 22": el último día en que se toman encargos (un segundo antes de `until`). Todo es en diciembre
const lastDay = new Intl.DateTimeFormat("es-AR", { weekday: "long", day: "numeric", timeZone: "America/Argentina/Cordoba" });
const deadlineText = (until: string) => lastDay.format(new Date(new Date(until).getTime() - 1000)).replace(",", "");

const CTA =
  "inline-flex items-center justify-center gap-2 bg-fluo font-black text-tinta shadow-[0_8px_20px_rgb(0_0_0/0.3)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fluo";

// Cuenta regresiva como un reloj de paletas: cada número en su tarjetita crema, partida al medio
function FlipCountdown({ seconds }: { seconds: number | null }) {
  const parts =
    seconds === null
      ? null
      : [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
  return (
    <div className="flex gap-2">
      {["días", "horas", "min", "seg"].map((u, i) => (
        <div key={u} className="text-center">
          <span className="font-carta relative block w-14 bg-[#fbf6ea] py-1.5 text-3xl leading-none font-semibold text-carmesi tabular-nums shadow-[0_6px_14px_rgb(0_0_0/0.3)] sm:w-16 sm:text-4xl">
            {parts ? String(parts[i]).padStart(2, "0") : "--"}
            <span className="absolute inset-x-0 top-1/2 h-px bg-tinta/15" aria-hidden />
          </span>
          <span className="mt-1 block text-xs text-white/70">{u}</span>
        </div>
      ))}
    </div>
  );
}

// Llamado a ver cómo encargar, al final de la mesa y del asado
function HowToLink({ question }: { question: string }) {
  return (
    <a
      href="#fiestas-encargo"
      className="group mt-14 flex flex-col gap-4 border-2 border-fluo bg-tinta/35 p-5 transition-colors hover:bg-tinta/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fluo sm:flex-row sm:items-center sm:justify-between sm:p-7"
    >
      <span>
        <span className="font-carta block text-2xl leading-tight font-semibold sm:text-3xl">{question}</span>
        <span className="mt-1 block text-white/80">Pedí todo junto en un solo mensaje a tu sucursal.</span>
      </span>
      <span className={`${CTA} shrink-0 self-start px-5 py-3 sm:self-auto`}>
        Ver cómo encargar
        <ArrowDown size={18} className="transition-transform group-hover:translate-y-0.5" aria-hidden />
      </span>
    </a>
  );
}

function Item({ item, index }: { item: HolidayItem; index: number }) {
  const big = index < BIG;
  return (
    <li
      className={`relative flex flex-col bg-azulejo text-tinta shadow-[0_14px_30px_rgb(0_0_0/0.3)] sm:last:odd:col-span-2 ${big ? "lg:col-span-3" : "lg:col-span-2"}`}
    >
      <Bow />
      <div className={`relative ${big ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        <Image
          src={item.image}
          alt={`${item.product} preparado para las fiestas`}
          fill
          sizes={big ? "(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"}
          className="object-cover"
        />
        {/* El para qué, en un cartelito fluo pegado al borde de la foto */}
        <span className="absolute -bottom-3 left-4 -rotate-2 bg-fluo px-2.5 py-1 text-sm font-black text-tinta uppercase shadow-[0_2px_6px_rgb(43_34_32/0.3)]">
          {item.tag}
        </span>
      </div>
      <div className="p-5 pt-7">
        <h4 className={`font-carta leading-tight font-semibold ${big ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"}`}>
          {item.product}
        </h4>
        <p className="mt-2 leading-relaxed text-gris">{item.note}</p>
      </div>
    </li>
  );
}

// Acceso a cada parte: la ilustración arriba y el nombre abajo
function PartLink({ href, title, hint, children }: { href: string; title: string; hint: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="group flex flex-col overflow-hidden bg-tinta/40 shadow-[0_14px_30px_rgb(0_0_0/0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fluo"
    >
      {children}
      <span className="flex items-center justify-between gap-4 p-5">
        <span>
          <span className="font-carta block text-2xl leading-tight font-semibold sm:text-3xl">{title}</span>
          <span className="mt-1 block text-white/75">{hint}</span>
        </span>
        <span className="grid size-11 shrink-0 place-content-center rounded-full bg-fluo text-tinta transition-transform group-hover:translate-y-1">
          <ArrowDown size={20} aria-hidden />
        </span>
      </span>
    </a>
  );
}

// Sección de Fiestas: portada con los encargos abiertos y el cartel de horarios, la mesa, el asado y un solo
// bloque para encargar. Aparece y se va sola según `endsAt` en src/data/holidays.ts
export default function Holidays() {
  const { promo, now } = useActive(data);
  if (!promo) return null;

  const passed = (until: string) => now !== null && new Date(until).getTime() / 1000 <= now;
  // El próximo cierre de encargos que todavía no pasó: primero el de Navidad, después el de Año Nuevo
  const next = promo.deadlines.find((d) => !passed(d.until));
  const seconds = next && now !== null ? Math.floor(new Date(next.until).getTime() / 1000) - now : null;

  return (
    <section id="fiestas" className="scroll-mt-16 overflow-clip bg-carmesi-oscuro text-white">
      {/* Portada: la mesa navideña de fondo, con nieve cayendo y adornos colgados del techo */}
      <div className="nieve relative isolate">
        <Image src="/fiestas/mesa-navidena.webp" alt="" fill sizes="100vw" className="-z-10 object-cover object-[50%_40%]" />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-b from-tinta/60 via-carmesi-oscuro/80 to-carmesi-oscuro lg:bg-gradient-to-r lg:from-carmesi-oscuro lg:via-carmesi-oscuro/80 lg:to-tinta/40"
          aria-hidden
        />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-b from-transparent to-carmesi-oscuro" aria-hidden />
        <div className="guirnalda absolute inset-x-0 top-0 z-10" aria-hidden />

        <Ornament className="left-[4%]" color="#a3162e" length={64} delay="0s" />
        <Ornament className="left-[14%] hidden sm:block" color="#d8b25a" length={28} delay="-1.6s" />
        <Ornament className="right-[5%] lg:hidden" color="#2e6b4a" length={44} delay="-2.8s" />

        <div className="relative z-10 mx-auto grid max-w-6xl gap-14 px-4 pt-32 pb-16 sm:px-6 sm:pt-40 sm:pb-20 lg:grid-cols-[minmax(0,1fr)_23rem] lg:items-center lg:gap-12 xl:gap-16">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold tracking-[0.2em] text-fluo uppercase">
              <Sparkles size={16} aria-hidden />
              Fiestas {promo.deadlines[0].until.slice(0, 4)} en Supercarnes Néstor
            </p>
            <h2 className="mt-3">
              <span className="font-fiesta block text-[5.5rem] leading-[0.9] text-white [text-shadow:0_4px_0_var(--color-carmesi),0_0_40px_rgb(255_236_74/0.35)] sm:text-[9rem] lg:text-[8.5rem] xl:text-[10rem]">
                Navidad
              </span>
              <span className="font-fiesta mt-1 block pl-[0.3em] text-4xl text-fluo [text-shadow:0_3px_0_var(--color-carmesi-oscuro)] sm:text-6xl">
                y Año Nuevo
              </span>
            </h2>

            {/* Encargos abiertos: lo primero que tiene que ver la gente, con sus dos fechas de cierre */}
            <div className="mt-10">
              {/* En la letra de la marca, ancha y pesada como los carteles de oferta: es un aviso, no un título de carta */}
              <p className="font-display flex items-center gap-3 text-3xl leading-none font-black tracking-tight sm:text-[2.75rem]">
                <span className="relative flex size-3.5 shrink-0" aria-hidden>
                  <span className="absolute inset-0 animate-ping rounded-full bg-fluo opacity-75 motion-reduce:animate-none" />
                  <span className="relative size-3.5 rounded-full bg-fluo" />
                </span>
                ¡Ya podés encargar!
              </p>
              {/* Las fechas de cierre como renglones de una carta: la fiesta, la línea de puntos y el último día */}
              <dl className="mt-7 max-w-lg space-y-3">
                {promo.deadlines.map((d) => (
                  <div key={d.label} className={`flex items-baseline ${passed(d.until) ? "line-through opacity-50" : ""}`}>
                    <dt className="font-carta text-2xl leading-tight font-semibold whitespace-nowrap italic sm:text-3xl">{d.label}</dt>
                    <span className="mx-3 min-w-4 flex-1 translate-y-[-0.3em] border-b-2 border-dotted border-white/35" aria-hidden />
                    <dd className="whitespace-nowrap">
                      <span className="text-sm text-white/70 sm:text-base">hasta el </span>
                      <span className="font-carta text-2xl leading-tight font-semibold text-fluo sm:text-3xl">{deadlineText(d.until)}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-end gap-x-8 gap-y-6">
              {next && (
                <div>
                  <p className="mb-2 text-sm text-white/75">Cierran los de {next.label} en</p>
                  <FlipCountdown seconds={seconds} />
                </div>
              )}
              <WhatsAppButton message={MENSAJE} className={`${CTA} px-6 py-4 text-lg`}>
                <MessageCircle size={22} aria-hidden />
                Hacer mi encargo
              </WhatsAppButton>
            </div>

            <div className="mt-10">
              <ReplyNotice />
            </div>
          </div>

          <HoursSign hours={promo.hours} />
        </div>
      </div>

      <div className="copitos">
        {/* Las dos partes: lo especial de las fiestas y el asado */}
        <nav aria-label="Partes de Fiestas" className="mx-auto grid max-w-6xl gap-5 px-4 pt-4 sm:grid-cols-2 sm:px-6">
          <PartLink href="#fiestas-mesa" title="La mesa de las fiestas" hint="Lechón, vitel toné, arrollados y picada">
            <TableArt />
          </PartLink>
          <PartLink href="#fiestas-asado" title="El asado de las fiestas" hint="Vacuno, cerdo, achuras y embutidos">
            <GrillArt />
          </PartLink>
        </nav>

        <div id="fiestas-mesa" className="mx-auto max-w-6xl scroll-mt-16 px-4 pt-16 pb-16 sm:px-6 sm:pt-24 sm:pb-24">
          <h3 className="font-carta text-4xl leading-tight font-semibold sm:text-5xl">La mesa de las fiestas</h3>
          <p className="mt-3 max-w-[52ch] text-lg leading-relaxed text-white/80">Lo especial de estas fechas, para encargar con tiempo.</p>
          <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
            {promo.items.map((item, i) => (
              <Item key={item.product} item={item} index={i} />
            ))}
          </ul>
          <HowToLink question="¿Ya sabés qué vas a llevar para la mesa?" />
        </div>
      </div>

      <HolidayGrill grill={promo.grill}>
        <HowToLink question="¿Ya tenés armado tu asado?" />
      </HolidayGrill>

      {/* Un solo lugar para encargar todo: los pasos, el aviso de confirmación y el botón */}
      <div id="fiestas-encargo" className="copitos scroll-mt-16">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <h3 className="font-carta text-4xl leading-tight font-semibold sm:text-5xl">Hacé tu encargo de fiestas</h3>
          <p className="mt-3 max-w-[52ch] text-lg leading-relaxed text-white/80">Todo en un solo mensaje, a la sucursal donde vas a retirar.</p>

          <ol className="mt-10 grid gap-4 lg:grid-cols-3">
            <li className="border border-white/25 bg-tinta/25 p-6">
              <span className="font-carta grid size-11 place-content-center rounded-full bg-fluo text-2xl font-semibold text-tinta">1</span>
              <p className="font-carta mt-4 text-2xl leading-tight font-semibold">Elegí tu sucursal</p>
              <p className="mt-2 leading-relaxed text-white/80">El botón te muestra la lista, o la más cercana con tu ubicación.</p>
            </li>
            <li className="border border-white/25 bg-tinta/25 p-6">
              <span className="font-carta grid size-11 place-content-center rounded-full bg-fluo text-2xl font-semibold text-tinta">2</span>
              <p className="font-carta mt-4 text-2xl leading-tight font-semibold">Contale qué y cuánto</p>
              <p className="mt-2 leading-relaxed text-white/80">Por ejemplo: 3 kg de vacío, 1 kg de chorizo y un pollo arrollado.</p>
            </li>
            {/* El paso que la gente no se puede saltear: va en amarillo */}
            <li className="bg-fluo p-6 text-tinta">
              <span className="font-carta grid size-11 place-content-center rounded-full bg-tinta text-2xl font-semibold text-fluo">3</span>
              <div className="mt-4">
                <ReplyNotice tone="light" icon={false} />
              </div>
            </li>
          </ol>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <WhatsAppButton message={MENSAJE} className={`${CTA} self-start px-7 py-4 text-lg`}>
              <MessageCircle size={22} aria-hidden />
              Encargar por WhatsApp
            </WhatsAppButton>
            <p className="text-white/80">
              {promo.deadlines.map((d, i) => (
                <span key={d.label} className={passed(d.until) ? "line-through opacity-60" : ""}>
                  {i > 0 && ", "}
                  {d.label} hasta el {deadlineText(d.until)}
                </span>
              ))}{" "}
              de diciembre
            </p>
          </div>

          {/* Saludo de cierre de la casa */}
          <div className="mt-24 flex flex-col items-center text-center">
            <Holly className="w-20" />
            <p className="font-carta mt-3 text-5xl leading-none font-semibold italic sm:text-6xl">¡Felices fiestas!</p>
            <p className="mt-3 text-lg text-white/80">Les desea toda la familia de Supercarnes Néstor</p>
          </div>
        </div>
      </div>
    </section>
  );
}
