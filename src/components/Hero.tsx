import { Award, Handshake, Sparkles } from "lucide-react";
import Logo from "@/components/Logo";
import QuickLinks from "@/components/QuickLinks";

// Las tres prioridades de la casa, cada una en un sello de doble aro como el del logo
const sellos = [
  { label: "Calidad", Icon: Award },
  { label: "Atención", Icon: Handshake },
  { label: "Higiene", Icon: Sparkles },
];

export default function Hero() {
  return (
    <section className="azulejos azulejos-hero">
      <div className="toldo" aria-hidden />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-8 pb-16 sm:px-6 sm:pt-14 sm:pb-24 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
        {/* El logo colgado en la pared, como el cartel de la entrada */}
        <Logo
          className="cartel-logo w-56 justify-self-center sm:w-72 lg:order-last lg:w-[26rem]"
          priority
        />

        {/* Las letras van directo sobre la pared: los azulejos se aclaran detrás para que se lean bien */}
        <div className="min-w-0 max-w-2xl">
          {/* "primera calidad" cambia a la letra con serifa e itálica, en el rojo del logo:
              es la misma frase que rodea a la vaca en el cartel */}
          <h1 className="font-display text-[2.75rem] leading-[1] font-extrabold sm:text-7xl">
            Carnes de{" "}
            <span className="font-carta block pt-1 text-[1.12em] leading-[0.95] font-semibold tracking-normal text-carmesi italic [font-variation-settings:'SOFT'_50,'opsz'_144]">
              primera calidad.
            </span>
          </h1>

          {/* Lo primero que tiene que leer el cliente: las prioridades de la casa */}
          <p className="mt-6 max-w-[34ch] text-xl leading-snug font-semibold text-tinta sm:mt-8 sm:text-2xl">
            Nuestra prioridad es la calidad, la atención y la higiene.
          </p>
          {/* En el celular van en tres columnas con el sello arriba; desde tablet, en fila */}
          <ul aria-hidden className="mt-5 grid grid-cols-3 gap-2 sm:flex sm:gap-8">
            {sellos.map(({ label, Icon }) => (
              <li key={label} className="flex flex-col items-center gap-2 sm:flex-row sm:gap-2.5">
                <span className="grid size-11 place-items-center rounded-full border-2 border-carmesi bg-azulejo text-carmesi outline outline-1 outline-offset-2 outline-carmesi sm:size-12">
                  <Icon size={20} strokeWidth={2.25} />
                </span>
                <span className="font-display text-sm font-extrabold sm:text-base">{label}</span>
              </li>
            ))}
          </ul>

          <p className="mt-7 max-w-[46ch] text-lg leading-relaxed text-gris sm:mt-9">
            Somos una carnicería de San Francisco, Frontera y Devoto. En nuestras 11 sucursales
            cortamos en el momento lo que te llevás, con el espesor y el peso que necesites.
          </p>
        </div>

        {/* Los azulejos son la entrada a cada sección, en mobile y en escritorio */}
        <div className="lg:order-last lg:col-span-2">
          <QuickLinks />
        </div>
      </div>
    </section>
  );
}
