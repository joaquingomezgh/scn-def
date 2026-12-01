"use client";

import { Beef, Calculator, ChefHat, Gift, MapPin, Store, Tag, type LucideIcon } from "lucide-react";
import { useActive, useActiveOffer } from "@/components/useActiveOffer";
import { holidays } from "@/data/holidays";
import { weeklyOffers } from "@/data/weeklyOffers";

export type Section = { href: string; label: string; hint: string; Icon: LucideIcon };

// Única lista de secciones, en el mismo orden en que aparecen en la página.
// La usan el menú de arriba y los azulejos del hero: si se agrega una sección, va solo acá
const all: Section[] = [
  { href: "#fiestas", label: "Fiestas", hint: "Encargá para el 24 y el 31", Icon: Gift },
  { href: "#ofertas", label: "Ofertas", hint: "Las promos vigentes", Icon: Tag },
  { href: "#cortes", label: "Cortes", hint: "Qué llevar para cada comida", Icon: Beef },
  { href: "#recetas", label: "Recetas", hint: "Las de la casa", Icon: ChefHat },
  { href: "#asadometro", label: "Calculadora de asado", hint: "Cuánto llevar", Icon: Calculator },
  { href: "#nosotros", label: "Nosotros", hint: "Nuestra historia", Icon: Store },
  { href: "#sucursales", label: "Sucursales", hint: "Horarios y cómo llegar", Icon: MapPin },
];

// Ofertas y Fiestas aparecen y se van con la misma regla que sus secciones
export function useSections() {
  const { offer } = useActiveOffer();
  const { promo: fiestas } = useActive(holidays);
  return all.filter(
    (s) => (s.href !== "#ofertas" || offer || weeklyOffers) && (s.href !== "#fiestas" || fiestas),
  );
}
