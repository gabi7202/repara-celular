import { generalMessage, whatsAppUrl } from '../lib/catalog';
import { WhatsAppIcon } from './icons';

/**
 * Botón flotante de WhatsApp, siempre a un toque. La etiqueta solo aparece al
 * pasar el cursor o al enfocar con teclado para no tapar contenido.
 */
export function FloatingWhatsApp() {
  return (
    <div className="group fixed bottom-4 right-4 z-50 flex items-center gap-3 sm:bottom-6 sm:right-6">
      <span
        aria-hidden
        className="pointer-events-none hidden translate-x-2 items-center rounded-full bg-white px-4 py-2.5 text-[12.5px] font-bold text-ink opacity-0 shadow-card ring-1 ring-slate-200 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100 md:inline-flex"
      >
        ¿Dudas? Escríbenos
      </span>
      <a
        href={whatsAppUrl(generalMessage())}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Cotizar por WhatsApp"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-wa text-white shadow-wa transition-all duration-300 hover:scale-105 hover:bg-wa-dark active:scale-95"
      >
        <span
          aria-hidden
          className="absolute inset-0 -z-10 rounded-full bg-wa/45 animate-pulse-soft"
        />
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
