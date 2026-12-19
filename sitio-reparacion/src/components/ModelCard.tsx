import { ArrowUpRight } from 'lucide-react';
import { modelPath, type CatalogModel } from '../lib/catalog';
import { cx, formatMxn } from '../lib/format';
import { WhatsAppIcon } from './icons';

interface ModelCardProps {
  model: CatalogModel;
}

/**
 * Tarjeta del catálogo: imagen del iPhone, nombre y precio de pantalla desde.
 * Enlace nativo (sin router de cliente) para que Google siga cada modelo.
 */
export function ModelCard({ model }: ModelCardProps) {
  return (
    <a
      href={modelPath(model)}
      aria-label={
        model.screenFrom != null
          ? `${model.name}: ver servicios y precios desde ${formatMxn(model.screenFrom)}`
          : `${model.name}: ver servicios y cotizar por WhatsApp`
      }
      className="group relative flex flex-col rounded-[24px] bg-white p-2 shadow-card ring-1 ring-slate-200/80 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift hover:ring-brand/30 active:translate-y-0 active:scale-[0.99] sm:rounded-[28px] sm:p-2.5"
    >
      <div
        className={cx(
          'relative flex aspect-[5/6] items-center justify-center overflow-hidden rounded-[18px] bg-linear-to-br sm:rounded-[22px]',
          model.family.tint,
        )}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-8 bottom-3 h-6 rounded-full bg-ink/25 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
        />
        <img
          src={model.image}
          alt={model.name}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="relative h-[88%] w-[88%] object-contain drop-shadow-[0_18px_18px_rgba(8,26,61,0.16)] transition-transform duration-500 ease-out group-hover:-rotate-1 group-hover:scale-[1.06]"
        />
        <span
          aria-hidden
          className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/85 text-slate-500 shadow-sm ring-1 ring-slate-900/5 backdrop-blur transition-all duration-300 group-hover:bg-ink group-hover:text-white sm:right-2.5 sm:top-2.5 sm:h-8 sm:w-8"
        >
          <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </span>
      </div>

      <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-3 sm:px-2 sm:pb-2 sm:pt-3.5">
        <h3 className="font-display text-[14.5px] font-bold leading-tight tracking-[-0.02em] text-ink sm:text-[17px]">
          {model.name}
        </h3>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-1 text-[11.5px] sm:text-[12.5px]">
          {model.screenFrom != null ? (
            <>
              <span className="text-slate-500">Pantalla desde</span>
              <span className="font-bold text-brand">{formatMxn(model.screenFrom)}</span>
            </>
          ) : (
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
              <WhatsAppIcon className="h-3 w-3" />
              Cotizar por WhatsApp
            </span>
          )}
        </div>
      </div>
    </a>
  );
}
