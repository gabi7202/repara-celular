import { ArrowLeft, SearchX } from 'lucide-react';
import { WhatsAppIcon } from '../components/icons';
import { androidMessage, generalMessage, whatsAppUrl } from '../lib/catalog';

/** Página 404 estática: se sirve con estado HTTP 404 real. */
export function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-[1200px] flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
      <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white text-brand shadow-card ring-1 ring-slate-200">
        <SearchX className="h-7 w-7" />
      </span>
      <p className="mt-6 text-[11.5px] font-bold uppercase tracking-[0.18em] text-brand">
        Error 404
      </p>
      <h1 className="mt-2 font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl">
        No encontramos ese modelo
      </h1>
      <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-slate-600">
        Puede que el enlace haya cambiado. Vuelve al catálogo para elegir tu iPhone o escríbenos por
        WhatsApp y lo cotizamos contigo. ¿Tu celular es Android? También lo reparamos.
      </p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <a
          href="/#modelos"
          className="inline-flex h-[52px] items-center justify-center gap-2 rounded-2xl bg-ink px-6 text-[14.5px] font-bold text-white shadow-cta transition hover:bg-ink-soft active:scale-[0.98]"
        >
          <ArrowLeft className="h-4 w-4" />
          Ver todos los modelos
        </a>
        <a
          href={whatsAppUrl(generalMessage())}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-wa px-6 text-[14.5px] font-bold text-white shadow-wa transition hover:bg-wa-dark active:scale-[0.98]"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Cotizar por WhatsApp
        </a>
      </div>
      <p className="mt-5 text-[13.5px] leading-relaxed text-slate-500">
        ¿Buscas un Android?{' '}
        <a
          href={whatsAppUrl(androidMessage())}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-wa-dark underline decoration-wa/40 decoration-2 underline-offset-4 transition hover:text-wa"
        >
          Cotízalo por WhatsApp
        </a>
        .
      </p>
    </section>
  );
}
