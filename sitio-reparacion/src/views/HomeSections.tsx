import {
  ArrowDown,
  BadgeCheck,
  Bot,
  CheckCircle2,
  Clock3,
  ChevronRight,
  Globe,
  Hotel,
  CreditCard,
  ShieldCheck,
  Layers,
  ListChecks,
  MapPin,
  ScanSearch,
  Smartphone,
  Store,
  Truck,
  type LucideIcon,
} from 'lucide-react';
import heroRojo from '../assets/images/hero/hero-iphone-18-pro-rojo.webp?url';
import { Reveal } from '../components/Reveal';
import { WhatsAppIcon } from '../components/icons';
import {
  CATALOG_STATS,
  SITE,
  WHATSAPP_AI_NOTE,
  androidMessage,
  generalMessage,
  otherColonyMessage,
  pickupMessage,
  whatsAppUrl,
} from '../lib/catalog';

const HERO_TRUST = [
  'Atención coordinada en Tapachula',
  'Precio confirmado antes de reparar',
  'Recogida programada según cobertura',
  'Opciones según modelo y pieza',
];

/**
 * Secciones estáticas de la home. Se renderizan en el build sin hidratar
 * React: el navegador recibe HTML puro y solo descarga JavaScript para el
 * catálogo (buscador) y las preguntas frecuentes (acordeón).
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Fondos decorativos */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-soft mask-fade-b" />
        <div className="absolute -left-32 -top-28 h-[420px] w-[420px] rounded-full bg-blue-200/50 blur-3xl" />
        <div className="absolute -right-24 top-6 h-[460px] w-[460px] rounded-full bg-cyan-200/50 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 lg:px-8 lg:pb-24 lg:pt-16">
        {/* Texto principal */}
        <div className="relative">
          <span className="inline-flex animate-fade-up items-center gap-2.5 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-bold text-ink shadow-sm ring-1 ring-slate-200/80 sm:text-[12.5px]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Reparación coordinada · Tapachula
          </span>

          {/* H1 con la palabra clave principal, distinto de la acción (CTA) del hero. */}
          <h1 className="mt-6 animate-fade-up font-display font-extrabold tracking-[-0.04em] text-ink [animation-delay:70ms]">
            <span className="block text-[38px] leading-[0.96] sm:text-[52px] lg:text-[56px] xl:text-[66px]">
              Reparación de
            </span>{' '}
            <span className="mt-1 block bg-linear-to-r from-brand via-blue-600 to-cyan-500 bg-clip-text pb-1.5 text-[33px] leading-[0.98] text-transparent sm:text-[44px] lg:text-[46px] xl:text-[52px]">
              iPhone en Tapachula.
            </span>
          </h1>

          <p className="mt-5 max-w-xl animate-fade-up font-display text-[20px] font-bold leading-snug tracking-[-0.02em] text-ink [animation-delay:120ms] sm:text-[23px]">
            Tu día no tiene que detenerse por una reparación.
          </p>
          <p className="mt-2 max-w-xl animate-fade-up text-[15.5px] leading-relaxed text-slate-600 [animation-delay:160ms] sm:text-[17px]">
            Coordinamos la recogida de tu celular, confirmamos contigo la reparación y te
            lo devolvemos. Atención en hoteles, domicilios y zonas participantes de Tapachula.
            Consulta opciones y precios según tu modelo.
          </p>

          <div className="mt-8 flex animate-fade-up flex-col gap-3 [animation-delay:210ms] sm:flex-row sm:items-center">
            <a
              href="#modelos"
              className="group inline-flex h-[54px] items-center justify-center gap-2.5 rounded-2xl bg-ink px-6 text-[15px] font-bold text-white shadow-cta transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink-soft active:translate-y-0 active:scale-[0.98]"
            >
              Consultar reparaciones
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition-transform duration-300 group-hover:translate-y-0.5">
                <ArrowDown className="h-4 w-4" />
              </span>
            </a>
            <a
              href={whatsAppUrl(generalMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[54px] items-center justify-center gap-2.5 rounded-2xl bg-white px-6 text-[15px] font-bold text-ink shadow-sm ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-0.5 hover:ring-wa/40 active:translate-y-0 active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-5 w-5 text-wa" />
              Coordinar mi atención
            </a>
          </div>

          <p className="mt-5 animate-fade-up text-[13.5px] leading-relaxed text-slate-600 [animation-delay:240ms] sm:text-[14.5px]">
            <span className="font-bold text-ink">¿Tienes Android?</span> También lo reparamos:{' '}
            <a
              href={whatsAppUrl(androidMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-wa-dark underline decoration-wa/40 decoration-2 underline-offset-[3px] transition hover:text-wa"
            >
              cotiza por WhatsApp
            </a>
            .
          </p>
          <p className="mt-2.5 flex animate-fade-up items-start gap-2 text-[12.5px] leading-relaxed text-slate-500 [animation-delay:270ms]">
            <Bot className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <span>{WHATSAPP_AI_NOTE}</span>
          </p>

          <ul className="mt-7 flex animate-fade-up flex-wrap items-center gap-x-6 gap-y-2.5 text-[13px] font-semibold text-slate-600 [animation-delay:300ms]">
            {HERO_TRUST.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Visual: iPhone integrado en la atmósfera del hero, sin tarjeta ni marco */}
        <div className="relative isolate mx-auto w-full max-w-[480px] animate-fade-up [animation-delay:200ms] lg:max-w-none">
          {/* Luz ambiental suave para fundir el producto con el fondo general del hero. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-[5%] -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.20)_0%,rgba(59,130,246,0.10)_42%,transparent_72%)] blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[53%] -z-10 h-[68%] w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-300/15"
          />

          <div className="relative mx-auto aspect-[5/5.4] w-full sm:aspect-[5/5.15]">
            <img
              src={heroRojo}
              alt="iPhone 18 Pro en acabado gris, vista frontal y trasera"
              width={942}
              height={1126}
              fetchPriority="high"
              draggable={false}
              className="absolute left-1/2 top-1/2 w-[86%] max-w-none -translate-x-1/2 -translate-y-1/2 animate-float-slow drop-shadow-[0_30px_44px_rgba(15,23,42,0.24)] sm:w-[84%] lg:w-[84%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

interface Step {
  num: string;
  title: string;
  text: string;
  Icon: LucideIcon | null;
}

const STEPS: Step[] = [
  {
    num: '01',
    title: 'Elige tu modelo',
    text: 'Busca tu iPhone en el catálogo y entra a su página. Cada modelo tiene su propia lista de servicios y precios publicados.',
    Icon: Smartphone,
  },
  {
    num: '02',
    title: 'Revisa opciones y precios',
    text: 'Compara calidades de pantalla o batería, revisa qué incluye cada servicio y cuánto tarda.',
    Icon: ListChecks,
  },
  {
    num: '03',
    title: 'Cotiza por WhatsApp',
    text: 'Cuéntanos dónde estás y qué necesita tu celular. Confirmamos cobertura, disponibilidad, precio y horario; si te conviene, coordinamos la recogida y devolución.',
    Icon: null,
  },
];

export function VisitorServiceSection() {
  const visitorMessage = [
    'Hola, estoy de visita en Tapachula y necesito reparar mi celular.',
    'Hotel y ubicación: ___.',
    'Marca y modelo: ___.',
    'Falla: ___.',
    'Quiero consultar la recogida y entrega gratuita en mi hotel.',
    'Por favor, confirmen disponibilidad, precio y horario. Entiendo que el pago se realiza al recibir el equipo reparado y puedo pagar con tarjeta, transferencia o efectivo.',
  ].join('\n');

  return (
    <section className="relative overflow-hidden border-y border-slate-200/70 bg-white py-14 sm:py-20">
      <div aria-hidden className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-cyan-100/70 blur-3xl" />
      <div className="relative mx-auto grid max-w-[1200px] gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-800 ring-1 ring-emerald-200">
            <Hotel className="h-3.5 w-3.5" />
            Atención especial a visitantes
          </span>
          <h2 className="mt-4 max-w-2xl font-display text-[32px] font-extrabold leading-[1.05] tracking-[-0.035em] text-ink sm:text-[42px]">
            ¿Estás de visita en Tapachula y tu celular necesita reparación?
          </h2>
          <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-slate-600 sm:text-[17px]">
            No necesitas desplazarte ni interrumpir tu viaje. Podemos acudir a tu hotel, recoger tu
            equipo, repararlo y devolvértelo. Queremos contribuir a que tu estancia en Tapachula
            sea lo más cómoda y agradable posible.
          </p>
          <p className="mt-3 text-[15px] font-bold text-emerald-800">
            La recogida y la entrega en tu hotel son gratuitas.
          </p>
          <a
            href={whatsAppUrl(visitorMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-ink px-6 py-3 text-[14.5px] font-bold text-white shadow-cta transition hover:-translate-y-0.5 hover:bg-ink-soft"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Solicitar atención desde mi hotel
          </a>
          <a href="/reparacion-de-celulares-para-visitantes-tapachula/" className="mt-4 block text-[13.5px] font-bold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
            Conocer el servicio para visitantes
          </a>
        </div>

        <div className="rounded-[28px] bg-paper p-6 ring-1 ring-slate-200/80 sm:p-8">
          <h3 className="font-display text-[21px] font-extrabold text-ink">Cómodo y sencillo durante tu estancia</h3>
          <ul className="mt-5 space-y-4">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-brand ring-1 ring-slate-200"><MapPin className="h-5 w-5" /></span>
              <span><strong className="block text-[14px] text-ink">Recogemos tu celular en el hotel</strong><span className="text-[13px] leading-relaxed text-slate-600">Coordinamos contigo la ubicación y el horario.</span></span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-brand ring-1 ring-slate-200"><ShieldCheck className="h-5 w-5" /></span>
              <span><strong className="block text-[14px] text-ink">Precio confirmado antes de reparar</strong><span className="text-[13px] leading-relaxed text-slate-600">Te informamos el costo y esperamos tu autorización.</span></span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-brand ring-1 ring-slate-200"><CreditCard className="h-5 w-5" /></span>
              <span><strong className="block text-[14px] text-ink">Pagas cuando recibes tu equipo</strong><span className="text-[13px] leading-relaxed text-slate-600">Aceptamos tarjeta, transferencia o efectivo.</span></span>
            </li>
          </ul>
          <div className="mt-6 border-t border-slate-200 pt-5">
            <p className="text-[13px] font-bold text-ink">For visitors · English service</p>
            <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
              Visiting Tapachula? We can pick up your phone at your hotel, arrange the repair and
              return it to you. Hotel pickup and delivery are free. Pay when your repaired phone is
              returned: card, bank transfer or cash.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      className="scroll-mt-24 border-y border-slate-200/70 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-paper px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand ring-1 ring-blue-200/70">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            Así de fácil
          </span>
          <h2 className="mt-4 font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.035em] text-ink sm:text-[46px]">
            Reparar tu iPhone,{' '}
            <span className="block bg-linear-to-r from-brand to-cyan bg-clip-text text-transparent">
              en tres pasos
            </span>
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600 sm:text-[17px]">
            Sin registros ni vueltas: elige tu modelo, revisa las opciones y escríbenos con el
            mensaje ya listo.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-3 md:gap-10">
          {STEPS.map((step, index) => {
            const StepIcon = step.Icon;
            return (
              <Reveal key={step.num} delay={index * 90} className="relative h-full">
                <div className="group relative h-full rounded-[28px] border border-slate-200/80 bg-paper/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/25 hover:bg-white hover:shadow-lift sm:p-7">
                  <div className="flex items-start justify-between">
                    <span className="bg-linear-to-br from-brand to-cyan bg-clip-text font-display text-[46px] font-extrabold leading-none tracking-[-0.05em] text-transparent">
                      {step.num}
                    </span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand shadow-sm ring-1 ring-slate-200 transition-colors duration-300 group-hover:bg-ink group-hover:text-white group-hover:ring-ink">
                      {StepIcon ? (
                        <StepIcon className="h-[22px] w-[22px]" />
                      ) : (
                        <WhatsAppIcon className="h-[22px] w-[22px]" />
                      )}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-[21px] font-bold tracking-[-0.02em] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">{step.text}</p>
                </div>
                {index < STEPS.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute -right-[38px] top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm ring-1 ring-slate-200 md:flex"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </span>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface Feature {
  Icon: LucideIcon;
  title: string;
  text: string;
}

const FEATURES: Feature[] = [
  {
    Icon: BadgeCheck,
    title: 'Precio antes de comenzar',
    text: 'Revisamos tu solicitud, confirmamos el alcance y te compartimos el precio para que autorices antes de realizar el trabajo.',
  },
  {
    Icon: Layers,
    title: 'Tú eliges la calidad',
    text: 'Incell, OEM, OLED, OLED Premium u original de equipo: compara opciones y decide con calma.',
  },
  {
    Icon: Clock3,
    title: 'Tiempo estimado confirmado',
    text: 'Te indicamos el tiempo previsto según el servicio, la disponibilidad de la pieza y la coordinación del traslado.',
  },
  {
    Icon: ScanSearch,
    title: 'Autorización antes de reparar',
    text: 'Conoces el precio y el trabajo propuesto antes de dar tu aprobación. No realizamos trabajos adicionales sin consultarte.',
  },
];

const TRUST_STATS = [
  {
    label: 'En el catálogo',
    value: `${CATALOG_STATS.totalModels} modelos`,
    caption: 'Todos los iPhone disponibles, cada uno con su imagen y servicios.',
  },
  {
    label: 'Precios publicados',
    value: `${CATALOG_STATS.pricedModels} modelos`,
    caption: 'Con tarifas por pantalla, batería y otros servicios; el resto se cotiza por WhatsApp.',
  },
  {
    label: 'Atención',
    value: 'Coordinada',
    caption: 'Confirmamos ubicación, disponibilidad y horario antes de recoger tu equipo.',
  },
];

export function TrustSection() {
  return (
    <section className="relative overflow-hidden bg-ink py-16 text-white sm:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-light mask-fade-b opacity-70" />
        <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-brand/35 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-200 ring-1 ring-white/15">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
            Confianza ReparaCel
          </span>
          <h2 className="mt-4 font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.035em] text-white sm:text-[46px]">
            Reparar con calma empieza por saber{' '}
            <span className="bg-linear-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
              qué esperar
            </span>
          </h2>
          <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-slate-300/90 sm:text-[17px]">
            Por eso publicamos precios por modelo y calidad de pieza, explicamos qué incluye cada
            servicio y te confirmamos todo antes de empezar.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 80} className="h-full">
              <div className="h-full rounded-[26px] bg-white/[0.045] p-6 ring-1 ring-white/10 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.08] hover:ring-white/20">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-brand to-cyan text-white shadow-[0_14px_28px_-10px_rgba(22,182,245,0.55)]">
                  <feature.Icon className="h-[22px] w-[22px]" />
                </span>
                <h3 className="mt-5 font-display text-[19px] font-bold tracking-[-0.015em] text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-slate-300/85">{feature.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-10 grid gap-7 rounded-[28px] bg-white/[0.04] p-6 ring-1 ring-white/10 sm:grid-cols-3 sm:gap-6 sm:p-8">
            {TRUST_STATS.map((stat) => (
              <div key={stat.label}>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-200/80">
                  {stat.label}
                </p>
                <p className="mt-2 font-display text-[30px] font-extrabold leading-none tracking-tight text-white sm:text-[34px]">
                  {stat.value}
                </p>
                <p className="mt-2.5 text-[13px] leading-relaxed text-slate-300/80">{stat.caption}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

interface DigitalPerk {
  Icon: LucideIcon;
  title: string;
  text: string;
  /** Ancla opcional para enlazar directo a esta tarjeta. */
  anchor?: string;
}

const DIGITAL_PERKS: DigitalPerk[] = [
  {
    Icon: Store,
    title: 'Atención desde tu ubicación',
    text: 'En lugar de hacerte perder tiempo buscando un taller, coordinamos contigo el punto y horario de recogida según la cobertura disponible.',
  },
  {
    Icon: Layers,
    title: 'Calidad de pieza a tu elección',
    text: 'El ahorro no está en la calidad de la pieza: eliges entre Incell (la más accesible), OEM, OLED, OLED Premium u original de equipo según tu modelo, y ves su precio antes de autorizar.',
  },
  {
    Icon: Globe,
    title: 'Coordinación sencilla',
    text: 'Comparte tu modelo y ubicación por WhatsApp. Te orientamos sobre el servicio y coordinamos los siguientes pasos.',
  },
  {
    Icon: Truck,
    title: 'Recolección y entrega GRATIS',
    text: 'En las colonias prioritarias pasamos por tu celular y, al terminar la reparación, te lo entregamos de vuelta sin costo de traslado. Coordinamos el día y horario por WhatsApp.',
    anchor: 'recoleccion',
  },
];

export function DigitalSection() {
  return (
    <section id="digital" className="relative scroll-mt-24 overflow-hidden py-16 sm:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-soft mask-fade-b opacity-70" />
        <div className="absolute -left-28 top-10 h-80 w-80 rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-blue-200/50 blur-3xl" />
      </div>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand ring-1 ring-blue-200/70 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Ventaja digital
            </span>
            <h2 className="mt-4 font-display text-[32px] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink sm:text-[42px] xl:text-[46px]">
              La opción digital{' '}
              <span className="block bg-linear-to-r from-brand to-cyan bg-clip-text text-transparent">
                a tu ritmo
              </span>
            </h2>
            <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-slate-600 sm:text-[17px]">
              No necesitas organizar tu día alrededor de una visita al taller. Coordinamos la atención desde tu ubicación, con información clara del servicio, precio y horario antes de comenzar. no se
              trasladan a tu bolsillo.
            </p>
            <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-slate-600 sm:text-[17px]">
              Pagas por la pieza que eliges y el trabajo, no por el local. Además, en las colonias
              prioritarias tienes recolección y entrega GRATIS: recogemos tu equipo y te lo devolvemos
              después de repararlo, con horario coordinado por WhatsApp.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={whatsAppUrl(pickupMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-wa px-6 text-[14.5px] font-bold text-white shadow-wa transition-all duration-300 hover:-translate-y-0.5 hover:bg-wa-dark active:translate-y-0 active:scale-[0.98]"
              >
                <Truck className="h-5 w-5" />
                Agendar recolección y entrega GRATIS
              </a>
              <a
                href="#modelos"
                className="inline-flex h-[52px] items-center justify-center gap-2 rounded-2xl bg-white px-6 text-[14.5px] font-bold text-ink shadow-sm ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-0.5 hover:ring-brand/30 active:translate-y-0 active:scale-[0.98]"
              >
                Elegir mi modelo
              </a>
            </div>
          </Reveal>

          <div className="grid gap-4">
            {DIGITAL_PERKS.map((perk, index) => (
              <Reveal key={perk.title} delay={index * 90}>
                <div
                  id={perk.anchor}
                  className={`flex scroll-mt-28 items-start gap-4 rounded-[26px] p-5 shadow-card ring-1 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift sm:gap-5 sm:p-6 ${perk.anchor === 'recoleccion' ? 'bg-emerald-50 ring-emerald-200/90 hover:ring-emerald-300' : 'bg-white ring-slate-200/80 hover:ring-brand/20'}`}
                >
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white ${perk.anchor === 'recoleccion' ? 'bg-emerald-700 shadow-[0_14px_28px_-12px_rgba(4,120,87,0.45)]' : 'bg-linear-to-br from-brand to-cyan shadow-[0_14px_28px_-12px_rgba(11,99,246,0.55)]'}`}>
                    <perk.Icon className="h-[22px] w-[22px]" />
                  </span>
                  <div className="min-w-0">
                    {perk.anchor === 'recoleccion' && (
                      <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-800">
                        Beneficio incluido · Sin costo de traslado
                      </p>
                    )}
                    <h3 className={`font-display text-[19px] font-bold tracking-[-0.015em] sm:text-[21px] ${perk.anchor === 'recoleccion' ? 'text-emerald-950' : 'text-ink'}`}>
                      {perk.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-slate-600 sm:text-[14.5px]">
                      {perk.text}
                    </p>
                    {perk.anchor === 'recoleccion' && (
                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                        <a
                          href="/servicio-recoleccion-cerca-de-ti/"
                          className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-brand underline decoration-brand/30 decoration-2 underline-offset-4 transition hover:text-brand-deep"
                        >
                          <MapPin className="h-4 w-4" />
                          Ver colonias prioritarias
                        </a>
                        <a
                          href={whatsAppUrl(otherColonyMessage())}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-wa-dark underline decoration-wa/40 decoration-2 underline-offset-4 transition hover:text-wa"
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          Mi otra colonia
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CtaBanner() {
  return (
    <section className="pb-16 sm:pb-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal className="relative overflow-hidden rounded-[36px] bg-ink px-6 py-12 text-center shadow-[0_40px_80px_-40px_rgba(7,18,38,0.7)] ring-1 ring-white/10 sm:px-12 sm:py-16">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-grid-light mask-fade-b opacity-70" />
            <div className="absolute -left-16 -top-20 h-72 w-72 rounded-full bg-brand/40 blur-3xl" />
            <div className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-cyan-400/25 blur-3xl" />
          </div>

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-200 ring-1 ring-white/15">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
              {SITE.name}
            </span>
            <h2 className="mx-auto mt-5 max-w-2xl font-display text-[32px] font-extrabold leading-[1.03] tracking-[-0.035em] text-white sm:text-[48px]">
              ¿Listo para reparar tu iPhone?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-slate-300 sm:text-[17px]">
              Elige tu modelo, revisa los servicios y escríbenos por WhatsApp. Te confirmamos
              disponibilidad y precio final antes de empezar. ¿Tienes Android?{' '}
              <a
                href={whatsAppUrl(androidMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-emerald-300 underline decoration-emerald-300/40 decoration-2 underline-offset-4 transition hover:text-emerald-200"
              >
                Cotízalo por WhatsApp
              </a>
              .
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#modelos"
                className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-white px-6 text-[15px] font-bold text-ink shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50 active:translate-y-0 active:scale-[0.98] sm:w-auto"
              >
                Elegir mi modelo
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href={whatsAppUrl(generalMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[52px] w-full items-center justify-center gap-2.5 rounded-2xl bg-wa px-6 text-[15px] font-bold text-white shadow-wa transition-all duration-300 hover:-translate-y-0.5 hover:bg-wa-dark active:translate-y-0 active:scale-[0.98] sm:w-auto"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Cotizar por WhatsApp
              </a>
            </div>
            <p className="mt-6 text-[12.5px] font-medium text-slate-400">
              {SITE.hoursLabel} · {SITE.city} · Recolección opcional
            </p>
            <p className="mx-auto mt-2 flex max-w-xl items-start justify-center gap-2 text-[12px] leading-relaxed text-slate-400">
              <Bot className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300" />
              <span>{WHATSAPP_AI_NOTE}</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
