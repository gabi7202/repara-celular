import { generalMessage, whatsAppUrl } from '../lib/catalog';
import { Brand } from './Brand';
import { WhatsAppIcon } from './icons';

/**
 * Enlaces de la navegación principal. En la home bajan a la sección; desde
 * cualquier otra página llevan a la home con el ancla correspondiente.
 */
const NAV_LINKS = [
  { href: '/#modelos', label: 'Modelos' },
  { href: '/reparacion-iphone/', label: 'Reparación de iPhone' },
  { href: '/servicio-recoleccion-cerca-de-ti/', label: 'Recolección por colonia' },
  { href: '/#como-funciona', label: 'Cómo funciona' },
  { href: '/#preguntas', label: 'Preguntas' },
];

/**
 * Cabecera fija. El cambio de fondo al hacer scroll lo aplica un script
 * global del layout cambiando `data-scrolled` (sin hidratar React).
 */
export function Header() {
  return (
    <header
      id="site-header"
      data-scrolled="false"
      className="sticky top-0 z-40 border-b border-transparent bg-paper/70 backdrop-blur-sm transition-all duration-300 data-[scrolled=true]:border-slate-200/70 data-[scrolled=true]:bg-white/95 data-[scrolled=true]:shadow-[0_14px_34px_-28px_rgba(8,18,38,0.55)] data-[scrolled=true]:backdrop-blur-xl"
    >
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-3 px-4 sm:h-[76px] sm:px-6 lg:px-8">
        <Brand />

        <nav aria-label="Navegación principal" className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-[14px] font-semibold text-slate-600 transition-colors duration-200 hover:bg-white hover:text-ink hover:shadow-sm xl:px-4"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsAppUrl(generalMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden h-11 items-center gap-2.5 rounded-full bg-ink pl-2 pr-4 text-[13.5px] font-bold text-white shadow-cta transition-all duration-300 hover:bg-ink-soft active:scale-[0.98] sm:inline-flex"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-wa text-white transition-transform duration-300 group-hover:scale-110">
              <WhatsAppIcon className="h-4 w-4" />
            </span>
            Escríbenos
          </a>
          <a
            href={whatsAppUrl(generalMessage())}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escríbenos por WhatsApp"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-wa text-white shadow-wa transition active:scale-95 sm:hidden"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </header>
  );
}
