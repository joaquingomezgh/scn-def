import Logo from "@/components/Logo";
import WhatsAppButton from "@/components/WhatsAppButton";
import { INSTAGRAM_URL, INSTAGRAM_USUARIO } from "@/data/contact";

export default function Footer() {
  return (
    <footer className="border-t border-linea">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-sm text-gris sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-4">
          <Logo className="h-16 w-auto" />
          <p>
            <span className="font-display font-extrabold text-tinta">Supercarnes Néstor</span>
            <br />
            Carnicería en San Francisco, Frontera y Devoto.
          </p>
        </div>
        {/* Cada sucursal tiene su WhatsApp: el enlace abre la lista para elegir la tuya */}
        <p className="sm:text-right">
          WhatsApp de encargos:{" "}
          <WhatsAppButton
            message="¡Hola Supercarnes Néstor! "
            className="font-medium text-tinta underline-offset-2 hover:text-carmesi hover:underline"
          >
            elegí tu sucursal
          </WhatsAppButton>
          <br />
          Instagram:{" "}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-tinta hover:text-carmesi"
          >
            @{INSTAGRAM_USUARIO}
          </a>
          <br />© 2026 Supercarnes Néstor
        </p>
      </div>
    </footer>
  );
}
