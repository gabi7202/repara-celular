import { Bot, Clock3, MapPin } from 'lucide-react';
import { generalMessage, SITE, WHATSAPP_AI_NOTE, whatsAppUrl } from '../lib/catalog';
import { Brand } from './Brand';
import { WhatsAppIcon } from './icons';

const FOOTER_LINKS = [
  { href: '/reparacion-iphone/', label: 'Reparación de iPhone por modelo' },
  { href: '/servicio-recoleccion-cerca-de-ti/', label: 'Reparación por colonia en Tapachula' },
  { href: '/#android', label: 'Reparación de Android' },
  { href: '/#digital', label: 'Sin renta de plaza' },
  { href: '/#como-funciona', label: 'Cómo funciona' },
  { href: '/#preguntas', label: 'Preguntas frecuentes' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contacto" className="scroll-mt-24 border-t border-slate-200/80 bg-white">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.35fr_0.8fr_1.15fr] md:gap-8">
          <div>
            <Brand />
            <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-slate-600">
              Reparación de iPhone en Tapachula, Chiapas. Elige tu modelo, revisa los servicios
              con precios claros y cotiza por WhatsApp. ¿Tienes Android? También lo reparamos y lo
              cotizamos por WhatsApp.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <p className="inline-flex items-center gap-2 rounded-full bg-paper px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-slate-600 ring-1 ring-slate-200/80">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                Especialistas en iPhone
              </p>
              <p className="inline-flex items-center gap-2 rounded-full bg-paper px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-slate-600 ring-1 ring-slate-200/80">
                <span className="h-1.5 w-1.5 rounded-full bg-wa" />
                Android por WhatsApp
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-slate-400">
              Explora
            </h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[14px] font-semibold text-slate-600 transition-colors hover:text-brand"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-slate-400">
              Contacto
            </h2>
            <ul className="mt-4 space-y-3.5 text-[14px] text-slate-600">
              <li>
                <a
                  href={whatsAppUrl(generalMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 font-semibold text-ink transition-colors hover:text-wa-dark"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-wa ring-1 ring-emerald-100 transition-transform group-hover:scale-105">
                    <WhatsAppIcon className="h-4 w-4" />
                  </span>
                  <span>
                    {SITE.phoneLabel}
                    <span className="block text-[12px] font-medium text-slate-500">
                      Escríbenos por WhatsApp
                    </span>
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-paper text-brand ring-1 ring-slate-200/80">
                  <Clock3 className="h-4 w-4" />
                </span>
                <span>{SITE.hoursLabel}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-paper text-brand ring-1 ring-slate-200/80">
                  <MapPin className="h-4 w-4" />
                </span>
                <a
                  href={SITE.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-ink underline decoration-slate-300 decoration-2 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand/40"
                >
                  {SITE.city} · Ver ubicación
                </a>
              </li>
            </ul>
            <p className="mt-5 flex items-start gap-2.5 rounded-2xl bg-paper px-3.5 py-3 text-[12px] leading-relaxed text-slate-500 ring-1 ring-slate-200/80">
              <Bot className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>{WHATSAPP_AI_NOTE}</span>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2.5 border-t border-slate-200/80 pt-6 text-[12.5px] leading-relaxed text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {SITE.name}. Todos los derechos reservados.</p>
          <p className="max-w-md sm:text-right">
            Los precios publicados son orientativos y pueden variar según el estado del equipo.
          </p>
        </div>
      </div>
    </footer>
  );
}
