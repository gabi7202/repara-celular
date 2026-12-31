import { useEffect, useMemo, useRef, useState } from 'react';
import { BadgeCheck, Search, Smartphone, X } from 'lucide-react';
import {
  CATALOG_STATS,
  FAMILY_FILTERS,
  androidMessage,
  filterModels,
  generalMessage,
  whatsAppUrl,
  type FamilyKey,
} from '../lib/catalog';
import { cx } from '../lib/format';
import { ModelCard } from './ModelCard';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './icons';

type FamilySelection = 'all' | FamilyKey;

export function CatalogSection() {
  const [query, setQuery] = useState('');
  const [family, setFamily] = useState<FamilySelection>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  // Atajo "/" para enfocar el buscador, como en los catálogos de tiendas.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const results = useMemo(() => filterModels(query, family), [query, family]);
  const isFiltering = query.trim().length > 0 || family !== 'all';

  const handleQueryChange = (value: string) => {
    setQuery(value);
    if (value.trim().length > 0 && family !== 'all') setFamily('all');
  };

  const handleFamily = (next: FamilySelection) => {
    setFamily(next);
    if (query) setQuery('');
  };

  const resetFilters = () => {
    setQuery('');
    setFamily('all');
    inputRef.current?.focus();
  };

  return (
    <section id="modelos" className="relative scroll-mt-24 pb-16 sm:pb-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand ring-1 ring-blue-200/70 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Catálogo de iPhone
            </span>
            <h2 className="mt-4 font-display text-[32px] font-extrabold leading-[1.03] tracking-[-0.035em] text-ink sm:text-[42px] xl:text-[46px]">
              Reparación de iPhone{' '}
              <span className="block bg-linear-to-r from-brand to-cyan bg-clip-text text-transparent">
                por modelo
              </span>
            </h2>
            <p className="mt-3.5 max-w-xl text-[15.5px] leading-relaxed text-slate-600 sm:text-[17px]">
              Elige tu modelo para ver sus servicios: pantalla, batería, tapa trasera, humedad,
              señal, liberación y más.{' '}
              <span className="font-semibold text-ink">
                {CATALOG_STATS.pricedModels} modelos
              </span>{' '}
              tienen precios publicados y el resto se cotiza por WhatsApp.
            </p>
            <p className="mt-4 flex max-w-xl items-start gap-2.5 rounded-2xl bg-emerald-50/70 px-4 py-3 text-[13px] leading-relaxed text-emerald-900 ring-1 ring-emerald-200/70 sm:text-[13.5px]">
              <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>
                <strong className="font-bold text-emerald-950">
                  Atención coordinada, información clara
                </strong>{' '}
                Consulta las opciones de tu modelo y confirma precio, disponibilidad y tiempo
                estimado antes de autorizar la reparación.
              </span>
            </p>
          </div>
          <p className="hidden shrink-0 items-center gap-2 text-[13px] font-semibold text-slate-500 md:inline-flex">
            <span className="flex h-7 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white font-sans text-[12px] font-bold text-slate-400 shadow-sm">
              /
            </span>
            para buscar rápido
          </p>
        </Reveal>
      </div>

      {/* Barra de búsqueda y filtros por serie */}
      <div className="sticky top-[68px] z-30 mt-5 bg-paper/90 py-3 backdrop-blur-xl sm:top-[76px] sm:mt-7">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-[24px] border border-slate-200/80 bg-white p-2.5 shadow-[0_20px_44px_-32px_rgba(8,18,38,0.4)] sm:p-3">
            <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
              <div className="relative shrink-0 lg:w-[330px]">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(event) => handleQueryChange(event.target.value)}
                  placeholder="Busca tu iPhone: 14 Pro, 16e…"
                  aria-label="Buscar tu modelo de iPhone"
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="search"
                  className="h-12 w-full rounded-2xl border border-slate-200 bg-paper/70 pl-11 pr-12 text-[15px] font-medium text-ink outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-brand/50 focus:bg-white focus:ring-4 focus:ring-brand/10 [&::-webkit-search-cancel-button]:hidden"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      inputRef.current?.focus();
                    }}
                    aria-label="Borrar búsqueda"
                    className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : (
                  <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 items-center rounded-lg border border-slate-200 bg-white px-2 py-1 font-sans text-[11px] font-bold text-slate-400 sm:flex">
                    /
                  </kbd>
                )}
              </div>

              <div
                role="group"
                aria-label="Filtrar por serie de iPhone"
                className="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 py-0.5 lg:flex-wrap lg:overflow-visible"
              >
                {FAMILY_FILTERS.map((filter) => {
                  const active = family === filter.key;
                  return (
                    <button
                      key={filter.key}
                      type="button"
                      onClick={() => handleFamily(filter.key)}
                      aria-pressed={active}
                      className={cx(
                        'inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-[13.5px] font-semibold transition-all duration-200 active:scale-[0.97]',
                        active
                          ? 'bg-ink text-white shadow-[0_12px_20px_-12px_rgba(7,18,38,0.7)]'
                          : 'bg-white text-slate-600 ring-1 ring-slate-200/90 hover:text-ink hover:ring-slate-300',
                      )}
                    >
                      {filter.label}
                      <span
                        className={cx(
                          'text-[11.5px] font-bold tabular-nums',
                          active ? 'text-white/60' : 'text-slate-400',
                        )}
                      >
                        {filter.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] px-4 pt-4 sm:px-6 sm:pt-5 lg:px-8">
        <div className="mb-4 flex min-h-[26px] items-center justify-between gap-3 text-[13px] text-slate-500">
          <p aria-live="polite" className="font-medium">
            {isFiltering ? (
              <>
                <span className="font-bold text-ink">{results.length}</span>{' '}
                {results.length === 1 ? 'modelo encontrado' : 'modelos encontrados'}
                {query.trim() && (
                  <>
                    {' '}
                    para «<span className="font-semibold text-ink">{query.trim()}</span>»
                  </>
                )}
              </>
            ) : (
              <>
                Mostrando <span className="font-bold text-ink">{results.length}</span> modelos de
                iPhone
              </>
            )}
          </p>
          {isFiltering && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[12.5px] font-bold text-brand transition hover:bg-blue-50"
            >
              <X className="h-3.5 w-3.5" />
              Limpiar filtros
            </button>
          )}
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {results.map((model) => (
              <ModelCard key={model.slug} model={model} />
            ))}
          </div>
        ) : (
          <EmptyState query={query} onReset={resetFilters} />
        )}

        <div className="mt-8 flex flex-col items-center justify-center gap-3.5 rounded-[26px] border border-dashed border-slate-300 bg-white/60 px-5 py-6 text-center sm:flex-row sm:gap-4 sm:px-6 sm:text-left">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-brand ring-1 ring-slate-200">
            <Smartphone className="h-5 w-5" />
          </span>
          <p className="flex-1 text-[14px] leading-relaxed text-slate-600">
            <span className="font-bold text-ink">¿No encuentras tu modelo?</span> También atendemos
            otros modelos de iPhone que se cotizan por WhatsApp.
          </p>
          <a
            href={whatsAppUrl(generalMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-white px-[18px] text-[13.5px] font-bold text-ink ring-1 ring-slate-200 shadow-sm transition hover:text-wa-dark hover:ring-wa/40"
          >
            <WhatsAppIcon className="h-4 w-4 text-wa" />
            Pregúntanos
          </a>
        </div>
      </div>
    </section>
  );
}

/** Búsquedas que parecen de un celular Android (marcas o la palabra «android»). */
const ANDROID_QUERY =
  /(android|samsung|galaxy|motorola|moto|xiaomi|redmi|poco|huawei|honor|oppo|realme|vivo|oneplus|tecno|infinix|nokia)/i;

function EmptyState({ query, onReset }: { query: string; onReset: () => void }) {
  const trimmed = query.trim();
  const looksAndroid = ANDROID_QUERY.test(trimmed);

  return (
    <div className="flex flex-col items-center justify-center rounded-[28px] border border-slate-200/80 bg-white px-6 py-14 text-center shadow-card">
      <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-paper text-brand ring-1 ring-slate-200">
        <Search className="h-7 w-7" />
      </span>
      <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-ink">
        {looksAndroid ? '¿Buscas un Android?' : 'No encontramos ese modelo'}
      </h3>
      <p className="mt-2 max-w-md text-[14.5px] leading-relaxed text-slate-600">
        {looksAndroid ? (
          <>
            Este catálogo es de iPhone, pero{' '}
            <span className="font-semibold text-ink">también reparamos Android</span>. Escríbenos
            tu marca, modelo y la falla y te cotizamos por WhatsApp.
          </>
        ) : trimmed ? (
          <>
            No hay resultados para «<span className="font-semibold text-ink">{trimmed}</span>».
            Revisa cómo está escrito tu modelo (por ejemplo, «14 Pro» o «16e») o escríbenos por
            WhatsApp.
          </>
        ) : (
          'No hay modelos en esta serie por ahora. Prueba con otra serie o escríbenos por WhatsApp.'
        )}
      </p>
      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
        {looksAndroid ? (
          <>
            <a
              href={whatsAppUrl(androidMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-wa px-5 text-[13.5px] font-bold text-white shadow-wa transition hover:bg-wa-dark active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Cotizar mi Android por WhatsApp
            </a>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-[13.5px] font-bold text-ink ring-1 ring-slate-200 transition hover:ring-slate-300 active:scale-[0.98]"
            >
              Ver modelos de iPhone
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex h-11 items-center justify-center rounded-full bg-ink px-5 text-[13.5px] font-bold text-white transition hover:bg-ink-soft active:scale-[0.98]"
            >
              Ver todos los modelos
            </button>
            <a
              href={whatsAppUrl(generalMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-[13.5px] font-bold text-ink ring-1 ring-slate-200 transition hover:text-wa-dark hover:ring-wa/40"
            >
              <WhatsAppIcon className="h-4 w-4 text-wa" />
              Cotizar por WhatsApp
            </a>
          </>
        )}
      </div>
      {!looksAndroid && (
        <p className="mt-4 text-[12.5px] leading-relaxed text-slate-500">
          ¿Tu celular es Android?{' '}
          <a
            href={whatsAppUrl(androidMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-wa-dark underline decoration-wa/40 decoration-2 underline-offset-4 transition hover:text-wa"
          >
            También lo cotizamos por WhatsApp
          </a>
          .
        </p>
      )}
    </div>
  );
}
