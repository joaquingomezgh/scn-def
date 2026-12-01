import Image from "next/image";
import type { ReactNode } from "react";
import { Beef, Calculator } from "lucide-react";
import type { Holidays } from "@/data/holidays";

// El asado de las fiestas: la vitrina de una carnicería premium. Cada corte bajo su foco,
// agrupados en estantes. Se encarga todo junto en el bloque de abajo, con un solo mensaje
export default function HolidayGrill({ grill, children }: { grill: Holidays["grill"]; children?: ReactNode }) {
  return (
    <div id="fiestas-asado" className="vitrina scroll-mt-16">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <h3 className="font-carta text-4xl leading-tight font-semibold sm:text-5xl">El asado de las fiestas</h3>
        <p className="mt-3 max-w-[52ch] text-lg leading-relaxed text-[#f3e6cf]/75">
          Todo lo que va a la parrilla el 24 y el 31, cortado como te gusta.
        </p>

        {grill.map((group) => (
          <section key={group.title} className="mt-14 sm:mt-16" aria-label={group.title}>
            {/* El estante: el nombre del grupo y una línea que lo separa del siguiente */}
            <div className="flex items-center gap-4">
              <h4 className="font-carta text-2xl font-semibold text-[#f3e6cf] sm:text-3xl">{group.title}</h4>
              <span className="h-px flex-1 bg-gradient-to-r from-[#f3e6cf]/35 to-transparent" aria-hidden />
            </div>

            <ul className="mt-6 flex flex-wrap justify-center gap-y-6 sm:gap-y-8">
              {group.cuts.map((cut) => (
                <li key={cut.name} className="flex w-1/2 flex-col items-center px-2 text-center sm:w-1/3 lg:w-1/5">
                  <span className="foco relative block aspect-[5/4] w-full">
                    {cut.image ? (
                      <Image
                        src={cut.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 220px, (min-width: 640px) 30vw, 45vw"
                        className="z-[1] object-contain p-[6%] drop-shadow-[0_12px_14px_rgb(0_0_0/0.55)]"
                      />
                    ) : (
                      <Beef className="absolute inset-0 m-auto size-12 text-white/40" strokeWidth={1.5} aria-hidden />
                    )}
                  </span>
                  <span className="font-carta mt-1 text-lg leading-snug font-medium text-[#f3e6cf] sm:text-xl">{cut.name}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        {/* La calculadora, como ayuda al pasar: el protagonista es el encargo */}
        <p className="mt-14 flex items-start gap-3 text-[#f3e6cf]/75 sm:items-center">
          <Calculator size={22} className="mt-0.5 shrink-0 text-fluo sm:mt-0" aria-hidden />
          <span>
            ¿Cuánta carne llevar?{" "}
            <a href="#asadometro" className="font-semibold text-fluo underline decoration-fluo/40 underline-offset-4 hover:decoration-fluo">
              Calculalo con la calculadora de asado
            </a>
          </span>
        </p>

        {children}
      </div>
    </div>
  );
}
