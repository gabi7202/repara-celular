/** Utilidades de formato y texto compartidas. */

/** Formatea un monto en pesos mexicanos: 1800 -> "$1,800". */
export function formatMxn(value: number): string {
  return `$${Math.round(value).toLocaleString('en-US')}`;
}

/** Minúsculas, sin acentos y con espacios normalizados, para búsquedas flexibles. */
export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/** Une clases condicionalmente. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/** "1 a 1.5 h" a partir de los minutos/horas del catálogo. */
export function formatHours(min: number | null, max: number | null): string | null {
  if (min == null && max == null) return null;
  const fmt = (value: number) => String(value).replace('.', ',');
  if (min != null && max != null && min !== max) {
    return `${fmt(min)} a ${fmt(max)} h`;
  }
  return `${fmt((min ?? max) as number)} h`;
}
