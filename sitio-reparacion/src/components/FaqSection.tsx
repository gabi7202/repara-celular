import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQS } from '../data/faqs';
import { generalMessage, whatsAppUrl } from '../lib/catalog';
import { cx } from '../lib/format';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './icons';

/**
 * Preguntas frecuentes en acordeón. Las preguntas viven en `src/data/faqs.ts`
 * y el JSON-LD `FAQPage` se escribe en el `<head>` desde la página de inicio
 * (misma fuente, sin desincronizarse).
 */
export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="preguntas" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-9 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand ring-1 ring-blue-200/70 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Preguntas frecuentes
            </span>
            <h2 className="mt-4 font-display text-[34px] font-extrabold leading-[1.05] tracking-[-0.035em] text-ink sm:text-[44px]">
              Lo que conviene saber{' '}
              <span className="bg-linear-to-r from-brand to-cyan bg-clip-text text-transparent">
                antes de reparar
              </span>
            </h2>
            <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-slate-600">
              Resolvemos las dudas más comunes sobre precios, calidades de piezas y tiempos. Si te
              queda alguna, escríbenos por WhatsApp y te respondemos directo.
            </p>
            <a
              href={whatsAppUrl(generalMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-12 items-center gap-2.5 rounded-2xl bg-wa px-5 text-[14.5px] font-bold text-white shadow-wa transition-all duration-200 hover:bg-wa-dark active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Preguntar por WhatsApp
            </a>
          </Reveal>

          <Reveal delay={90} className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              const buttonId = `faq-btn-${index}`;
              const panelId = `faq-panel-${index}`;
              return (
                <div
                  key={faq.question}
                  className={cx(
                    'rounded-[22px] bg-white ring-1 transition-all duration-300',
                    isOpen
                      ? 'shadow-lift ring-brand/25'
                      : 'shadow-card ring-slate-200/80 hover:ring-slate-300',
                  )}
                >
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-[18px] text-left sm:px-6 sm:py-5"
                    >
                      <span className="font-display text-[16px] font-bold leading-snug tracking-[-0.015em] text-ink sm:text-[17.5px]">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden
                        className={cx(
                          'flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300',
                          isOpen ? 'rotate-45 bg-ink text-white' : 'bg-paper text-slate-500',
                        )}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                    className="collapse-grid"
                    data-open={isOpen}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-[14.5px] leading-relaxed text-slate-600 sm:px-6 sm:pb-6">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
