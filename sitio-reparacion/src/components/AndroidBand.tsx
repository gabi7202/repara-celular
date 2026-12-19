import { Bot } from 'lucide-react';
import { androidMessage, WHATSAPP_AI_NOTE, whatsAppUrl } from '../lib/catalog';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './icons';

const ANDROID_SERVICES = ['Pantalla', 'Batería', 'Centro de carga', 'Humedad', 'Y más'];

/**
 * Banda para el mercado Android: no publica precios ni modelos, invita a
 * cotizar por WhatsApp para no dejar fuera a quienes no tienen iPhone.
 */
export function AndroidBand() {
  return (
    <section id="android" aria-labelledby="android-title" className="scroll-mt-24 pb-16 sm:pb-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[34px] bg-ink px-6 py-9 shadow-[0_44px_84px_-44px_rgba(7,18,38,0.8)] ring-1 ring-white/10 sm:px-10 sm:py-11 lg:px-12">
            {/* Fondos decorativos */}
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute inset-0 bg-grid-light mask-fade-b opacity-70" />
              <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-wa/25 blur-3xl" />
              <div className="absolute -bottom-28 right-1/3 h-80 w-80 rounded-full bg-brand/40 blur-3xl" />
              <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
            </div>

            <div className="relative grid items-center gap-9 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-200 ring-1 ring-white/15">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  También reparamos Android
                </span>
                <h2
                  id="android-title"
                  className="mt-4 font-display text-[30px] font-extrabold leading-[1.04] tracking-[-0.035em] text-white sm:text-[40px] xl:text-[44px]"
                >
                  ¿Tu celular es Android?{' '}
                  <span className="block bg-linear-to-r from-emerald-300 to-cyan-300 bg-clip-text pb-1 text-transparent">
                    Cotízalo por WhatsApp.
                  </span>
                </h2>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-300 sm:text-[16.5px]">
                  Samsung, Motorola, Xiaomi y otras marcas: no publicamos precios de Android porque
                  dependen del modelo y de la pieza. Escríbenos tu marca, modelo y la falla, y te
                  cotizamos por WhatsApp.
                </p>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Servicios para Android">
                  {ANDROID_SERVICES.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-white/[0.06] px-3.5 py-1.5 text-[12.5px] font-semibold text-slate-200 ring-1 ring-white/10"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <a
                    href={whatsAppUrl(androidMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-[52px] shrink-0 items-center justify-center gap-2.5 rounded-2xl bg-wa px-6 text-[14.5px] font-bold text-white shadow-wa transition-all duration-300 hover:-translate-y-0.5 hover:bg-wa-dark active:translate-y-0 active:scale-[0.98]"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Cotizar mi Android
                  </a>
                  <p className="flex items-start gap-2 text-[12px] leading-relaxed text-slate-400">
                    <Bot className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                    <span>{WHATSAPP_AI_NOTE}</span>
                  </p>
                </div>
              </div>

              {/* Emblema decorativo con marcas Android */}
              <div className="relative mx-auto hidden w-full max-w-[330px] lg:block" aria-hidden>
                <div className="relative mx-auto flex h-[230px] w-[230px] items-center justify-center rounded-[52px] bg-white/[0.06] ring-1 ring-white/15 backdrop-blur">
                  <span className="absolute inset-5 rounded-[40px] border border-white/10" />
                  <span className="absolute -inset-5 rounded-[64px] bg-emerald-400/15 blur-2xl" />
                  <Bot
                    className="relative h-[112px] w-[112px] text-emerald-300 drop-shadow-[0_22px_30px_rgba(0,0,0,0.45)]"
                    strokeWidth={1.4}
                  />
                </div>
                <span className="absolute left-0 top-3 animate-float-slow rounded-full bg-white px-3.5 py-1.5 text-[12.5px] font-bold text-ink shadow-[0_16px_30px_-14px_rgba(0,0,0,0.6)] ring-1 ring-slate-200">
                  Samsung
                </span>
                <span className="absolute right-0 top-24 animate-float-slower rounded-full bg-white px-3.5 py-1.5 text-[12.5px] font-bold text-ink shadow-[0_16px_30px_-14px_rgba(0,0,0,0.6)] ring-1 ring-slate-200">
                  Xiaomi
                </span>
                <span className="absolute bottom-4 left-5 animate-float-slow rounded-full bg-white px-3.5 py-1.5 text-[12.5px] font-bold text-ink shadow-[0_16px_30px_-14px_rgba(0,0,0,0.6)] ring-1 ring-slate-200">
                  Motorola
                </span>
                <span className="absolute -bottom-1 right-2 inline-flex items-center gap-1.5 rounded-full bg-wa px-3 py-1.5 text-[11.5px] font-bold text-white shadow-wa">
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  Cotización por WhatsApp
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
