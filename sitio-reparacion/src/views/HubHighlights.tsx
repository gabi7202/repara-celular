import { MessageCircleQuestion, ShieldCheck, Sparkles } from 'lucide-react';
import { CATALOG_STATS } from '../lib/catalog';

const HIGHLIGHTS = [
  {
    Icon: ShieldCheck,
    title: 'Precios claros',
    text: `${CATALOG_STATS.pricedModels} modelos con tarifas publicadas en pesos mexicanos; el resto se cotiza por WhatsApp.`,
  },
  {
    Icon: Sparkles,
    title: 'Tú eliges la calidad',
    text: 'Incell, OEM, OLED, OLED Premium u original de equipo según tu modelo y presupuesto.',
  },
  {
    Icon: MessageCircleQuestion,
    title: 'Sin sorpresas',
    text: 'Revisamos tu iPhone y te confirmamos precio final y tiempo antes de reparar.',
  },
];

/** Tarjetas informativas del directorio `/reparacion-iphone/` (HTML estático). */
export function HubHighlights() {
  return (
    <div className="grid gap-4">
      {HIGHLIGHTS.map(({ Icon, title, text }) => (
        <div
          key={title}
          className="flex items-start gap-4 rounded-[26px] bg-paper/70 p-5 ring-1 ring-slate-200/80 sm:p-6"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-brand to-cyan text-white shadow-[0_14px_28px_-12px_rgba(11,99,246,0.55)]">
            <Icon className="h-[22px] w-[22px]" />
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-[19px] font-bold tracking-[-0.015em] text-ink">
              {title}
            </h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-slate-600">{text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
