import { useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  BatteryCharging,
  Bot,
  ChevronRight,
  Info,
  Layers,
  ScanSearch,
  Smartphone,
  Store,
  Truck,
} from 'lucide-react';
import { ServiceAccordion } from '../components/ServiceAccordion';
import { WhatsAppIcon } from '../components/icons';
import {
  WHATSAPP_AI_NOTE,
  androidMessage,
  generalMessage,
  getModelBySlug,
  pickupMessage,
  quoteMessage,
  whatsAppUrl,
  type ServiceKey,
} from '../lib/catalog';
import { cx, formatMxn } from '../lib/format';

/**
 * Ficha interactiva de un modelo de iPhone. Astro la renderiza en el build
 * (el HTML ya trae el H1, precios y servicios) y la hidrata como isla para
 * abrir/cerrar servicios y elegir la calidad de la pieza.
 */
export function ModelPage({ slug }: { slug: string }) {
  const model = getModelBySlug(slug);
  const [openKey, setOpenKey] = useState<ServiceKey | null>('pantalla');

  if (!model) return null;

  return (
    <article data-intent-model={model.name}>
      {/* Volver al catálogo */}
      <div className="mx-auto max-w-[1200px] px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <a
            href="/#modelos"
            className="group inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-[13.5px] font-bold text-ink shadow-sm ring-1 ring-slate-200 transition hover:shadow-md hover:ring-brand/30"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-paper text-slate-600 transition group-hover:bg-ink group-hover:text-white">
              <ArrowLeft className="h-4 w-4" />
            </span>
            Todos los modelos
          </a>

          <nav
            aria-label="Ruta de navegación"
            className="hidden items-center gap-1.5 text-[12.5px] font-medium text-slate-500 sm:flex"
          >
            <a href="/" className="transition hover:text-ink">
              Inicio
            </a>
            <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
            <a href="/reparacion-iphone/" className="transition hover:text-ink">
              Reparación de iPhone
            </a>
            <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
            <span className="font-semibold text-ink">{model.name}</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] px-4 pb-16 pt-5 sm:px-6 sm:pb-24 sm:pt-7 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,390px)_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[410px_minmax(0,1fr)]">
          {/* Ficha del modelo (fija en escritorio mientras se recorren los servicios) */}
          <aside className="model-aside min-w-0">
            <div className="overflow-hidden rounded-[32px] bg-white shadow-lift ring-1 ring-slate-200/80">
              <div
                className={cx(
                  'relative overflow-hidden bg-linear-to-br px-6 pb-5 pt-6 sm:pb-6 sm:pt-8 lg:pb-5 lg:pt-6',
                  model.family.tint,
                )}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/50 blur-2xl"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute -bottom-14 -left-10 h-44 w-44 rounded-full bg-white/40 blur-2xl"
                />
                <span
                  className={cx(
                    'relative inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] ring-1',
                    model.family.chip,
                  )}
                >
                  {model.family.badgeLabel}
                </span>
                <img
                  src={model.image}
                  alt={`${model.name}: vista frontal y trasera`}
                  className="relative mx-auto mt-1 h-[218px] w-auto max-w-full object-contain drop-shadow-[0_28px_28px_rgba(8,26,61,0.22)] sm:h-[250px] lg:h-[200px] xl:h-[212px]"
                  draggable={false}
                />
              </div>

              <div className="p-5 sm:p-7 lg:p-6">
                <h1 className="font-display text-[32px] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink sm:text-[36px] lg:text-[32px] xl:text-[34px]">
                  <span className="mb-1.5 block text-[11.5px] font-bold uppercase leading-none tracking-[0.16em] text-slate-400">
                    Reparación de
                  </span>{' '}
                  {model.name}
                </h1>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-500">
                  {model.hasPublishedPrices
                    ? 'Precios publicados en pesos mexicanos y cotización directa por WhatsApp.'
                    : 'Cotización directa por WhatsApp con precio, disponibilidad y tiempo estimado.'}
                </p>

                {model.hasPublishedPrices ? (
                  <div className="mt-5 overflow-hidden rounded-2xl bg-paper/80 ring-1 ring-slate-200/70 lg:mt-4">
                    {model.screenFrom != null && (
                      <div className="flex items-center justify-between gap-3 px-4 py-3 lg:py-2.5">
                        <span className="flex items-center gap-2.5 text-[13.5px] font-semibold text-slate-600">
                          <Smartphone className="h-4 w-4 text-brand" />
                          Pantalla
                        </span>
                        <span className="whitespace-nowrap text-right">
                          <span className="text-[11.5px] font-semibold text-slate-400">
                            desde{' '}
                          </span>
                          <span className="font-display text-[17px] font-extrabold tracking-tight text-ink">
                            {formatMxn(model.screenFrom)}
                          </span>
                        </span>
                      </div>
                    )}
                    {model.batteryFrom != null && (
                      <div className="flex items-center justify-between gap-3 border-t border-slate-200/70 px-4 py-3 lg:py-2.5">
                        <span className="flex items-center gap-2.5 text-[13.5px] font-semibold text-slate-600">
                          <BatteryCharging className="h-4 w-4 text-brand" />
                          Batería
                        </span>
                        <span className="whitespace-nowrap text-right">
                          <span className="text-[11.5px] font-semibold text-slate-400">
                            desde{' '}
                          </span>
                          <span className="font-display text-[17px] font-extrabold tracking-tight text-ink">
                            {formatMxn(model.batteryFrom)}
                          </span>
                        </span>
                      </div>
                    )}
                    {model.tapaFrom != null && (
                      <div className="flex items-center justify-between gap-3 border-t border-slate-200/70 px-4 py-3 lg:py-2.5">
                        <span className="flex items-center gap-2.5 text-[13.5px] font-semibold text-slate-600">
                          <Layers className="h-4 w-4 text-brand" />
                          Tapa trasera
                        </span>
                        <span className="whitespace-nowrap text-right">
                          <span className="text-[11.5px] font-semibold text-slate-400">
                            precio{' '}
                          </span>
                          <span className="font-display text-[17px] font-extrabold tracking-tight text-ink">
                            {formatMxn(model.tapaFrom)}
                          </span>
                        </span>
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-3 border-t border-slate-200/70 bg-white/70 px-4 py-2.5 lg:py-2">
                      <span className="text-[12.5px] font-medium text-slate-500">
                        Servicios con precio publicado
                      </span>
                      <span className="text-[12.5px] font-bold text-ink">
                        {model.pricedCount} de {model.services.length}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="mt-5 rounded-2xl bg-emerald-50/70 p-4 ring-1 ring-emerald-200/70 lg:mt-4">
                    <p className="flex items-center gap-2 text-[13.5px] font-bold text-emerald-800">
                      <WhatsAppIcon className="h-4 w-4" />
                      Este modelo se cotiza por WhatsApp
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-emerald-900/80">
                      Todavía no tenemos precios publicados para el {model.name}. Escríbenos tu
                      modelo y el servicio que necesitas: te damos precio, disponibilidad y tiempo
                      estimado al momento.
                    </p>
                  </div>
                )}

                <a
                  href={whatsAppUrl(generalMessage(model.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex h-[52px] w-full items-center justify-center gap-2.5 rounded-2xl bg-wa px-5 text-[15px] font-bold text-white shadow-wa transition-all duration-200 hover:bg-wa-dark active:scale-[0.98] lg:mt-4 lg:h-12"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Cotizar mi {model.name}
                </a>
                <a
                  href="#servicios"
                  className="mt-2.5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-white text-[13.5px] font-bold text-ink ring-1 ring-slate-200 transition hover:bg-paper hover:ring-slate-300 lg:hidden"
                >
                  Ver servicios
                  <ArrowDown className="h-4 w-4" />
                </a>
                <p className="mt-4 flex items-start gap-2 text-[12px] leading-relaxed text-slate-500 lg:mt-3">
                  <Info className="mt-px h-3.5 w-3.5 shrink-0 text-brand" />
                  Precios orientativos en MXN; el precio final se confirma al revisar tu equipo,
                  antes de reparar.
                </p>
                <p className="mt-2.5 flex items-start gap-2 text-[12px] leading-relaxed text-slate-500">
                  <Store className="mt-px h-3.5 w-3.5 shrink-0 text-brand" />
                  <span>
                    <a
                      href="/#preguntas"
                      className="font-semibold text-slate-600 underline decoration-slate-300 decoration-2 underline-offset-2 transition hover:text-brand hover:decoration-brand"
                    >
                      ¿Cómo coordinamos tu atención?
                    </a>{' '}
                    Comparte tu ubicación por WhatsApp. Confirmamos cobertura, disponibilidad,
                    precio y horario antes de programar la recogida.
                  </span>
                </p>
                <p className="mt-2.5 flex items-start gap-2 text-[12px] leading-relaxed text-slate-500">
                  <Bot className="mt-px h-3.5 w-3.5 shrink-0 text-brand" />
                  <span>{WHATSAPP_AI_NOTE}</span>
                </p>
              </div>
            </div>
          </aside>

          {/* Servicios del modelo */}
          <div id="servicios" className="min-w-0 scroll-mt-[92px]">
            <h2 className="font-display text-[27px] font-extrabold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[33px]">
              ¿Qué necesita tu <span className="text-brand">{model.name}</span>?
            </h2>
            <p className="mt-2.5 max-w-xl text-[14.5px] leading-relaxed text-slate-600 sm:text-[15.5px]">
              Elige el servicio y la situación que más se parezca a lo que le ocurre a tu equipo.
              WhatsApp recibirá el modelo y los datos seleccionados, sin que tengas que redactar el mensaje.
            </p>

            <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50/70 p-4 sm:p-5">
              <p className="text-[13px] font-extrabold text-ink">La cotización puede ser sin costo o requerir diagnóstico</p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-700">
                Cuando podemos identificar el trabajo con el modelo y la falla, te damos una cotización inicial sin costo.
                Si el caso necesita pruebas técnicas o desmontaje, el diagnóstico especializado puede costar de
                <strong> $250 a $500 MXN</strong>, según la complejidad.
              </p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-slate-600">
                Siempre te confirmamos el importe y pedimos tu autorización antes de comenzar. Si realizas la reparación
                con ReparaCel, descontamos íntegramente el diagnóstico del total. La liberación de operador es diferente:
                solo verificamos compatibilidad y no requiere este diagnóstico técnico.
              </p>
            </div>

            <div className="mt-5 space-y-3 sm:mt-6">
              {model.services.map((service) => (
                <ServiceAccordion
                  key={service.key}
                  model={model}
                  service={service}
                  open={openKey === service.key}
                  onToggle={() =>
                    setOpenKey((current) => (current === service.key ? null : service.key))
                  }
                />
              ))}
            </div>

            <div className="mt-5 flex flex-col gap-4 rounded-[26px] bg-white p-5 shadow-card ring-1 ring-slate-200/80 sm:flex-row sm:items-center sm:p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-brand ring-1 ring-blue-100">
                <ScanSearch className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <p className="font-display text-[16px] font-bold tracking-tight text-ink">
                  Diagnóstico antes de reparar
                </p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">
                  Revisamos tu {model.name} y te explicamos qué tiene antes de tocar nada. Si el
                  trabajo cambia, te lo consultamos primero.
                </p>
                <a
                  href={whatsAppUrl(pickupMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-bold text-wa-dark underline decoration-wa/40 decoration-2 underline-offset-4 transition hover:text-wa"
                >
                  <Truck className="h-4 w-4" />
                  ¿No puedes venir? Pide la recolección opcional
                </a>
              </div>
              <a
                href={whatsAppUrl(quoteMessage('una revisión general', model.name))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-4 text-[13px] font-bold text-white transition hover:bg-ink-soft active:scale-[0.98]"
              >
                <WhatsAppIcon className="h-4 w-4 text-emerald-300" />
                Cotizar mi revisión
              </a>
            </div>

            {/* Enlaces internos para seguir explorando o resolver dudas por WhatsApp */}
            <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-[22px] border border-dashed border-slate-300 bg-white/60 px-5 py-4 text-[13.5px] text-slate-600 sm:flex-row sm:items-center">
              <p>
                <span className="font-bold text-ink">¿Otro modelo o un Android?</span> Explora el
                catálogo completo o cotiza por WhatsApp.
              </p>
              <div className="flex shrink-0 flex-wrap gap-2">
                <a
                  href="/reparacion-iphone/"
                  className="inline-flex h-10 items-center rounded-full bg-white px-4 text-[13px] font-bold text-ink ring-1 ring-slate-200 transition hover:ring-brand/30"
                >
                  Ver todos los modelos
                </a>
                <a
                  href={whatsAppUrl(androidMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-[13px] font-bold text-ink ring-1 ring-slate-200 transition hover:text-wa-dark hover:ring-wa/40"
                >
                  <WhatsAppIcon className="h-4 w-4 text-wa" />
                  Cotizar Android
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
