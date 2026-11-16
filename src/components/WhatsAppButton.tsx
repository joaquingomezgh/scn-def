"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { LocateFixed, MessageCircle, X } from "lucide-react";
import { branches, type Branch } from "@/data/branches";
import { whatsappLink } from "@/data/contact";

// Botón de WhatsApp de toda la web. Cada sucursal tiene su número, así que antes de escribir
// el cliente elige la suya (o la más cercana) y el mensaje le llega directo a esa sucursal.

// Recordamos la última sucursal elegida para mostrarla primero la próxima vez
const CLAVE = "sucursal-whatsapp";

const leerGuardada = () => {
  try {
    return localStorage.getItem(CLAVE);
  } catch {
    return null;
  }
};

const guardar = (id: string) => {
  try {
    localStorage.setItem(CLAVE, id);
  } catch {
    // Sin almacenamiento (navegación privada): no pasa nada, solo no se recuerda
  }
};

// Distancia en km entre dos puntos (fórmula de haversine)
const km = (lat1: number, lng1: number, lat2: number, lng2: number) => {
  const rad = (g: number) => (g * Math.PI) / 180;
  const a =
    Math.sin(rad(lat2 - lat1) / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lng2 - lng1) / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(a));
};

const formatoKm = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 1 });

type Props = { message: string; className?: string; children: ReactNode };

export default function WhatsAppButton({ message, className, children }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {children}
      </button>
      {open && <BranchPicker message={message} onClose={() => setOpen(false)} />}
    </>
  );
}

type Ubicacion = { estado: "nada" | "buscando" | "error" } | { estado: "lista"; lat: number; lng: number };

function BranchPicker({ message, onClose }: { message: string; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [guardada] = useState(leerGuardada);
  const [ubicacion, setUbicacion] = useState<Ubicacion>({ estado: "nada" });

  // Se abre como ventana modal apenas aparece: Esc y el fondo la cierran
  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  const cerca = (b: Branch) =>
    ubicacion.estado === "lista" ? km(ubicacion.lat, ubicacion.lng, b.lat, b.lng) : null;

  // Con ubicación: de la más cercana a la más lejana. Sin ubicación: la última elegida primero
  const lista =
    ubicacion.estado === "lista"
      ? [...branches].sort((a, b) => cerca(a)! - cerca(b)!)
      : [...branches].sort((a, b) => Number(b.id === guardada) - Number(a.id === guardada));

  const buscarCercana = () => {
    if (!navigator.geolocation) return setUbicacion({ estado: "error" });
    setUbicacion({ estado: "buscando" });
    navigator.geolocation.getCurrentPosition(
      (p) => setUbicacion({ estado: "lista", lat: p.coords.latitude, lng: p.coords.longitude }),
      () => setUbicacion({ estado: "error" }),
      { timeout: 10000, maximumAge: 300000 },
    );
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="elegir-sucursal"
      onClose={onClose}
      // Un clic en el fondo oscuro (fuera de la ventana) la cierra
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      className="mx-0 mt-auto mb-0 max-h-[88dvh] w-full max-w-none overflow-hidden rounded-t-3xl bg-azulejo p-0 text-tinta shadow-2xl backdrop:bg-tinta/55 sm:m-auto sm:max-w-lg sm:rounded-3xl"
    >
      <div className="flex max-h-[88dvh] flex-col">
        <div className="border-b border-linea px-5 pt-5 pb-4 sm:px-6">
          <div className="flex items-start justify-between gap-4">
            <h2 id="elegir-sucursal" className="font-display text-xl leading-tight font-extrabold">
              ¿A qué sucursal le escribís?
            </h2>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Cerrar"
              className="-mt-1 -mr-2 rounded-full p-2 text-gris hover:bg-marmol hover:text-tinta focus-visible:outline-2 focus-visible:outline-carmesi"
            >
              <X size={22} aria-hidden />
            </button>
          </div>
          <p className="mt-1.5 text-gris">
            Cada sucursal tiene su WhatsApp. Elegí donde vas a retirar y el mensaje le llega directo.
          </p>
          <button
            type="button"
            onClick={buscarCercana}
            disabled={ubicacion.estado === "buscando"}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-tinta px-4 py-2 text-sm font-semibold hover:border-carmesi hover:text-carmesi focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-carmesi disabled:opacity-60"
          >
            <LocateFixed size={18} aria-hidden />
            {ubicacion.estado === "buscando" ? "Buscando tu ubicación…" : "Ver la más cercana"}
          </button>
          {ubicacion.estado === "error" && (
            <p className="mt-2 text-sm text-carmesi" role="status">
              No pudimos ver tu ubicación. Elegí tu sucursal de la lista.
            </p>
          )}
        </div>

        <ul className="divide-y divide-linea overflow-y-auto overscroll-contain">
          {lista.map((b, i) => {
            const distancia = cerca(b);
            const etiqueta =
              distancia !== null
                ? i === 0
                  ? "La más cercana"
                  : null
                : b.id === guardada
                  ? "La última que elegiste"
                  : null;
            return (
              <li key={b.id}>
                <a
                  href={whatsappLink(b.whatsapp, message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    guardar(b.id);
                    dialog.current?.close();
                  }}
                  className="flex items-center gap-4 px-5 py-3.5 hover:bg-marmol focus-visible:bg-marmol focus-visible:outline-none sm:px-6"
                >
                  <span className="min-w-0 flex-1">
                    {etiqueta && (
                      <span className="mb-0.5 block text-xs font-bold tracking-wide text-perejil uppercase">
                        {etiqueta}
                      </span>
                    )}
                    <span className="block font-semibold">{b.name}</span>
                    <span className="block text-sm text-gris">
                      {b.address}, {b.city}
                      {distancia !== null && ` · a ${formatoKm.format(distancia)} km`}
                    </span>
                  </span>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-perejil text-white">
                    <MessageCircle size={20} aria-hidden />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </dialog>
  );
}
