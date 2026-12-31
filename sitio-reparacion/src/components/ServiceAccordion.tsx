import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Clock3,
  Info,
  PackageCheck,
  TriangleAlert,
} from 'lucide-react';
import {
  serviceQuoteMessage,
  whatsAppUrl,
  type CatalogModel,
  type ResolvedService,
  type ServiceKey,
  type ServiceOption,
} from '../lib/catalog';
import { cx, formatMxn, normalizeText } from '../lib/format';
import { WhatsAppIcon } from './icons';

interface ServiceAccordionProps {
  model: CatalogModel;
  service: ResolvedService;
  open: boolean;
  onToggle: () => void;
}

const ADVANCED_DIAGNOSTIC_SERVICES: ServiceKey[] = [
  'tarjeta_logica',
  'senal',
  'humedad',
];

const DEFAULT_SYMPTOM = 'Necesito orientación para identificar la falla';

const SERVICE_SYMPTOMS: Record<ServiceKey, string[]> = {
  pantalla: [
    'La pantalla está rota o estrellada',
    'No da imagen, tiene líneas o manchas',
    'El táctil no responde',
  ],
  bateria: [
    'Se descarga muy rápido',
    'Se apaga o no retiene la carga',
    'Se calienta o la batería parece inflada',
  ],
  tapa: [
    'La tapa trasera está rota o estrellada',
    'Está dañado el cristal de las cámaras',
    'La tapa está despegada o levantada',
  ],
  carga: [
    'No carga',
    'Carga de forma intermitente o el cable queda flojo',
    'Carga muy lento o no reconoce el cable',
  ],
  senal: [
    'Aparece “Sin servicio” o no tengo señal',
    'No reconoce la SIM o eSIM',
    'No funcionan los datos móviles, Wi-Fi o Bluetooth',
  ],
  humedad: [
    'Tuvo contacto con agua o algún líquido',
    'Se apagó después de mojarse',
    'No enciende o no carga después del contacto con líquido',
  ],
  tarjeta_logica: [
    'No enciende',
    'Se reinicia o se apaga solo',
    'Se calienta o parece tener un corto',
    'Dejó de funcionar después de mojarse',
  ],
  liberacion: [],
  tarjeta: [
    'Quiero configurar una tarjeta SIM',
    'Quiero activar o configurar una eSIM',
    'No reconoce la SIM o no tengo datos móviles',
  ],
  reprogramacion: [
    'Aparece el aviso “Pieza desconocida”',
    'El aviso apareció después de cambiar la pantalla',
    'El aviso apareció después de cambiar la batería',
  ],
};

function cheapestOption(options: ServiceOption[]): ServiceOption {
  return options.reduce((best, option) => (option.price < best.price ? option : best), options[0]);
}

function OptionDetail({ option }: { option: ServiceOption }) {
  return (
    <>
      {(option.arrival || option.availability) && (
        <div className="flex flex-wrap items-center gap-2">
          {option.arrival && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11.5px] font-semibold text-slate-600 ring-1 ring-slate-200">
              <Clock3 className="h-3.5 w-3.5 text-brand" />
              Tiempo estimado: {option.arrival}
            </span>
          )}
          {option.availability && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11.5px] font-semibold text-slate-600 ring-1 ring-slate-200">
              <PackageCheck className="h-3.5 w-3.5 text-brand" />
              {option.availability}
            </span>
          )}
        </div>
      )}

      {option.description && (
        <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600">{option.description}</p>
      )}

      {option.included.length > 0 && (
        <div className="mt-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
            Incluye
          </p>
          <ul className="mt-2.5 grid gap-2 sm:grid-cols-3">
            {option.included.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-[13.5px] font-medium leading-snug text-slate-700"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

/**
 * Servicio de reparación en formato acordeón. Si tiene varias opciones con
 * precio (pantalla o batería) permite elegir una y el botón de WhatsApp arma
 * el mensaje con la opción seleccionada.
 */
export function ServiceAccordion({ model, service, open, onToggle }: ServiceAccordionProps) {
  const [selectedKey, setSelectedKey] = useState<string>(() => {
    if (service.options.length === 0) return '';
    return cheapestOption(service.options).key;
  });
  const [selectedSymptom, setSelectedSymptom] = useState<string>(DEFAULT_SYMPTOM);

  const Icon = service.icon;
  const hasSelector = service.options.length > 1;
  const selected =
    service.options.find((option) => option.key === selectedKey) ??
    (service.options.length > 0 ? cheapestOption(service.options) : null);

  const requiresAdvancedDiagnostic = ADVANCED_DIAGNOSTIC_SERVICES.includes(service.key);
  const buttonId = `servicio-btn-${service.key}`;
  const panelId = `servicio-panel-${service.key}`;
  const symptomOptions = [DEFAULT_SYMPTOM, ...SERVICE_SYMPTOMS[service.key]];
  const ctaUrl = whatsAppUrl(
    serviceQuoteMessage(
      service.key,
      service.title,
      model.name,
      selectedSymptom,
      selected?.label || undefined,
    ),
  );

  return (
    <div
      data-intent-service={service.title}
      className={cx(
        'overflow-hidden rounded-[24px] bg-white transition-all duration-300 sm:rounded-[26px]',
        open
          ? 'shadow-lift ring-2 ring-brand/20'
          : 'shadow-card ring-1 ring-slate-200/80 hover:ring-slate-300',
      )}
    >
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          data-intent-service={service.title}
          onClick={onToggle}
          className="flex w-full items-center gap-3 p-4 text-left sm:gap-4 sm:p-5"
        >
          <span
            className={cx(
              'flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-all duration-300 sm:h-12 sm:w-12',
              open
                ? 'bg-ink text-white shadow-[0_14px_24px_-12px_rgba(7,18,38,0.65)]'
                : 'bg-paper text-brand ring-1 ring-slate-200/70',
            )}
          >
            <Icon className="h-5 w-5 sm:h-[22px] sm:w-[22px]" />
          </span>

          <span className="min-w-0 flex-1">
            <span className="block font-display text-[16px] font-bold leading-tight tracking-[-0.02em] text-ink sm:text-[19px]">
              {service.title}
            </span>
            <span className="mt-0.5 block truncate text-[12px] text-slate-500 sm:mt-1 sm:text-[13px]">
              {service.tagline}
            </span>
          </span>

          <span className="flex shrink-0 items-center gap-2 sm:gap-3">
            {service.priceFrom != null ? (
              <span className="flex flex-col items-end">
                <span className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-slate-400 sm:text-[10px]">
                  {service.key === 'reprogramacion' || service.key === 'tapa' ? 'Precio' : 'Desde'}
                </span>
                <span className="font-display text-[17px] font-extrabold leading-none tracking-tight text-ink sm:text-[21px]">
                  {formatMxn(service.priceFrom)}
                </span>
              </span>
            ) : (
              <span className="inline-flex items-center whitespace-nowrap rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200/80">
                {requiresAdvancedDiagnostic ? 'Diagnóstico previo' : 'A cotizar'}
              </span>
            )}
            <span
              aria-hidden
              className={cx(
                'hidden h-8 w-8 items-center justify-center rounded-full transition-all duration-300 sm:flex',
                open ? 'rotate-180 bg-ink text-white' : 'bg-paper text-slate-500',
              )}
            >
              <ChevronDown className="h-4 w-4" />
            </span>
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!open}
        inert={!open}
        className="collapse-grid"
        data-open={open}
      >
        <div className="overflow-hidden">
          <div className="px-4 pb-5 sm:px-5 sm:pb-6">
            <div className="border-t border-slate-100 pt-4 sm:pt-5">
              {service.quoteOnly ? (
                <>
                  {service.note && (
                    <div className="mb-4 flex items-start gap-3 rounded-2xl bg-amber-50 p-3.5 text-[13.5px] leading-relaxed text-amber-900 ring-1 ring-amber-200/80">
                      <TriangleAlert className="mt-0.5 h-[18px] w-[18px] shrink-0 text-amber-600" />
                      <p>{service.note}</p>
                    </div>
                  )}
                  <p className="text-[14.5px] leading-relaxed text-slate-600">
                    {service.quoteLead}
                  </p>
                  {requiresAdvancedDiagnostic && (
                    <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-amber-800">
                        ¿Por qué requiere diagnóstico?
                      </p>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-amber-950">
                        El costo real depende del origen de la falla, los componentes afectados y el trabajo necesario. En tarjeta lógica, humedad o fallas de señal, puede ser necesario abrir el iPhone y hacer pruebas técnicas. En una liberación, primero verificamos el modelo, el operador de origen y el tipo de bloqueo para saber si es viable.
                      </p>
                      <p className="mt-3 text-[13.5px] leading-relaxed text-amber-950">
                        <strong>Cuando el caso necesita un diagnóstico técnico avanzado, puede costar de $250 a $500 MXN</strong>, según la complejidad y si requiere desmontaje. Te confirmamos el importe antes y no abrimos el equipo ni iniciamos una revisión con costo sin tu autorización.
                      </p>
                      <p className="mt-2 text-[13.5px] font-semibold leading-relaxed text-amber-950">
                        Si autorizas la reparación con nosotros, el importe pagado por el diagnóstico se descuenta del total de la reparación.
                      </p>
                    </div>
                  )}
                  <div className="mt-4 rounded-2xl bg-paper/80 p-4 ring-1 ring-slate-200/70 sm:p-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      Qué revisamos
                    </p>
                    <ul className="mt-2.5 grid gap-2 sm:grid-cols-3">
                      {service.quoteBullets.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-[13.5px] font-medium leading-snug text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-3 flex items-start gap-2 text-[12.5px] leading-relaxed text-slate-500">
                    <Info className="mt-px h-4 w-4 shrink-0 text-brand" />
                    Precio y tiempo te los confirmamos por WhatsApp después de revisar tu equipo.
                  </p>
                </>
              ) : hasSelector && selected ? (
                <>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    {service.key === 'pantalla'
                      ? 'Elige la calidad de la pantalla'
                      : 'Elige el tipo de batería'}
                  </p>
                  <div
                    role="radiogroup"
                    aria-label={
                      service.key === 'pantalla' ? 'Calidad de pantalla' : 'Tipo de batería'
                    }
                    className="mt-3 space-y-2.5"
                  >
                    {service.options.map((option) => {
                      const checked = option.key === selected.key;
                      const optionSymptom =
                        selectedSymptom === DEFAULT_SYMPTOM
                          ? (SERVICE_SYMPTOMS[service.key]?.[0] ?? DEFAULT_SYMPTOM)
                          : selectedSymptom;
                      const optionUrl = whatsAppUrl(
                        serviceQuoteMessage(
                          service.key,
                          service.title,
                          model.name,
                          optionSymptom,
                          option.label || undefined,
                        ),
                      );
                      return (
                        <div
                          key={option.key}
                          className={cx(
                            'rounded-2xl border p-3.5 transition-all duration-200 sm:p-4',
                            checked
                              ? 'border-brand/50 bg-blue-50/50 shadow-[0_14px_30px_-24px_rgba(11,99,246,0.7)] ring-2 ring-brand/15'
                              : 'border-slate-200 bg-white hover:border-slate-300',
                          )}
                        >
                          <div className="flex items-start gap-3">
                            <button
                              type="button"
                              role="radio"
                              aria-checked={checked}
                              data-intent-option={option.label}
                              onClick={() => setSelectedKey(option.key)}
                              className="flex min-w-0 flex-1 items-start gap-3 text-left"
                            >
                              <span
                                aria-hidden
                                className={cx(
                                  'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
                                  checked ? 'border-brand' : 'border-slate-300',
                                )}
                              >
                                {checked && <span className="h-2.5 w-2.5 rounded-full bg-brand" />}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                  <span className="text-[15px] font-bold tracking-tight text-ink">
                                    {option.label}
                                  </span>
                                  {option.tag && normalizeText(option.tag) !== normalizeText(option.label) && (
                                    <span
                                      className={cx(
                                        'rounded-full px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wide ring-1',
                                        checked
                                          ? 'bg-white text-brand ring-brand/20'
                                          : 'bg-paper text-slate-500 ring-slate-200',
                                      )}
                                    >
                                      {option.tag}
                                    </span>
                                  )}
                                </span>
                                <span className="mt-1 block text-[13px] leading-snug text-slate-500">
                                  {option.short}
                                </span>
                              </span>
                            </button>
                            <span className="shrink-0 text-right">
                              <span className="block font-display text-[18px] font-extrabold leading-none tracking-tight text-ink sm:text-xl">
                                {formatMxn(option.price)}
                              </span>
                              <span className="mt-1 block text-[10.5px] font-semibold text-slate-400">
                                MXN
                              </span>
                            </span>
                          </div>
                          <div className="mt-3 flex justify-end">
                            <a
                              href={optionUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-9 items-center justify-center gap-2 rounded-xl bg-wa px-3.5 py-2 text-[12.5px] font-bold text-white shadow-wa transition hover:bg-wa-dark"
                              aria-label={`Solicitar ${service.title} ${option.label} para ${model.name} por WhatsApp`}
                            >
                              <WhatsAppIcon className="h-4 w-4" />
                              Solicitar servicio
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-3.5 rounded-2xl bg-paper/80 p-4 ring-1 ring-slate-200/70 sm:p-5">
                    <OptionDetail option={selected} />
                  </div>
                </>
              ) : selected ? (
                <div className="rounded-2xl bg-paper/80 p-4 ring-1 ring-slate-200/70 sm:p-5">
                  <OptionDetail option={selected} />
                  <div className="mt-4 flex justify-end">
                    <a
                      href={whatsAppUrl(
                        serviceQuoteMessage(
                          service.key,
                          service.title,
                          model.name,
                          selectedSymptom === DEFAULT_SYMPTOM
                            ? (SERVICE_SYMPTOMS[service.key]?.[0] ?? DEFAULT_SYMPTOM)
                            : selectedSymptom,
                          selected.label || undefined,
                        ),
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-wa px-4 py-2 text-[13px] font-bold text-white shadow-wa transition hover:bg-wa-dark"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Solicitar servicio
                    </a>
                  </div>
                </div>
              ) : null}

              {service.key !== 'liberacion' && (
                <div className="mt-5 rounded-2xl bg-paper/80 p-4 ring-1 ring-slate-200/70 sm:p-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                    ¿Qué situación describe mejor tu equipo?
                  </p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-slate-500">
                    Selecciona una opción. El modelo y el servicio ya están identificados en el mensaje.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Síntoma o situación del equipo">
                    {symptomOptions.map((symptom) => {
                      const checked = selectedSymptom === symptom;
                      return (
                        <button
                          key={symptom}
                          type="button"
                          role="radio"
                          aria-checked={checked}
                          onClick={() => setSelectedSymptom(symptom)}
                          className={cx(
                            'rounded-full border px-3 py-2 text-left text-[12.5px] font-semibold transition',
                            checked
                              ? 'border-brand bg-blue-50 text-brand ring-2 ring-brand/15'
                              : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300',
                          )}
                        >
                          {symptom}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-2xl bg-wa px-5 text-[14.5px] font-bold text-white shadow-wa transition-all duration-200 hover:bg-wa-dark active:scale-[0.98] sm:w-auto"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Solicitar cotización
                </a>
                <p className="text-[12.5px] leading-snug text-slate-500">
                  WhatsApp se abrirá con tu modelo, servicio, opción de pieza y situación ya cargados.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
