/**
 * Catálogo de reparación de iPhone para ReparaCel Tapachula.
 *
 * Los precios provienen de `src/data/iphone-catalog.json`, generado por
 * `scripts/extract-catalog.py` a partir del catálogo del taller. Este módulo
 * agrupa las tarifas por modelo, las convierte en servicios con opciones de
 * calidad y añade servicios con cotización por WhatsApp (tapa trasera, tarjeta lógica,
 * señal, humedad, preparación de tarjeta y centro de carga cuando no tiene
 * precio publicado).
 */
import {
  BatteryCharging,
  Cpu,
  Droplets,
  Layers,
  PlugZap,
  RadioTower,
  Smartphone,
  SmartphoneNfc,
  Unlock,
  type LucideIcon,
} from 'lucide-react';
import catalogJson from '../data/iphone-catalog.json';
import { formatHours, normalizeText } from './format';

/* -------------------------------------------------------------------------- */
/* Tipos del catálogo fuente                                                  */
/* -------------------------------------------------------------------------- */

export interface CatalogPrice {
  id: string;
  model: string;
  fault: string;
  faultSlug: string;
  priceMxn: number;
  batteryVariantPrices: Record<string, number> | null;
  turnaroundMinHours: number | null;
  turnaroundMaxHours: number | null;
  partAvailability: string | null;
  summary: string | null;
  description: string | null;
  includedItems: string[] | null;
}

export interface WorkshopSettings {
  workshopName: string;
  phoneWhatsapp: string;
}

const SETTINGS = catalogJson.settings as WorkshopSettings;

/* -------------------------------------------------------------------------- */
/* Datos del sitio                                                            */
/* -------------------------------------------------------------------------- */

const WA_DIGITS = String(SETTINGS.phoneWhatsapp).replace(/\D/g, '');
const WA_PHONE = WA_DIGITS.length === 10 ? `52${WA_DIGITS}` : WA_DIGITS;

export const SITE = {
  name: SETTINGS.workshopName,
  url: 'https://reparaciondecelulares.vercel.app',
  mapUrl: 'https://maps.app.goo.gl/61hF7yrRbuFo7tmFA?g_st=ac',
  hoursLabel: 'Lun a Dom · 9:00 – 19:30',
  city: 'Tapachula, Chiapas',
  phoneLabel:
    WA_DIGITS.length === 10
      ? `${WA_DIGITS.slice(0, 3)} ${WA_DIGITS.slice(3, 6)} ${WA_DIGITS.slice(6)}`
      : WA_DIGITS,
} as const;

export function whatsAppUrl(message: string): string {
  const url = new URL(`https://wa.me/${WA_PHONE}`);
  url.searchParams.set('text', message);
  return url.toString();
}

export function quoteMessage(serviceText: string, modelName: string): string {
  return [
    `Hola, quiero solicitar una cotización para mi ${modelName} en ReparaCel Tapachula.`,
    `Servicio que necesito: ${serviceText}.`,
    'Situación: necesito orientación para identificar el origen exacto de la falla.',
    'Por favor, confírmenme si con esta información basta para una cotización inicial o si hace falta una revisión técnica.',
    'Entiendo que, cuando se requiere diagnóstico especializado, puede costar de $250 a $500 MXN. Antes de realizarlo, confírmenme el importe y esperen mi autorización. Si acepto la reparación con ReparaCel, el diagnóstico se descuenta del total.',
  ].join('\n');
}

/** Mensaje general: el cliente solo debe completar los datos que el sitio no conoce. */
export function generalMessage(modelName?: string): string {
  return [
    `Hola, quiero solicitar una cotización para ${modelName ? `mi ${modelName}` : 'mi celular'} en ReparaCel Tapachula.`,
    modelName ? `Modelo: ${modelName}.` : 'Marca y modelo: todavía no los he indicado; puedo compartirlos en este chat.',
    'Servicio o problema: pantalla, batería, centro de carga, señal, humedad, no enciende, liberación u otro.',
    'Situación: necesito orientación para identificar qué reparación corresponde.',
    'Por favor, confírmenme si pueden darme una cotización inicial o si el caso requiere diagnóstico técnico.',
    'Entiendo que, cuando se necesita diagnóstico especializado, puede costar de $250 a $500 MXN. Me deben confirmar el importe y solicitar mi autorización antes de comenzar; si acepto la reparación con ReparaCel, se descuenta del total.',
  ].join('\n');
}

/** Mensaje para cotizar un celular Android (sin precios publicados, solo por WhatsApp). */
export function androidMessage(): string {
  return [
    'Hola, quiero solicitar una cotización para mi celular Android en ReparaCel Tapachula.',
    'Marca y modelo: todavía no los he indicado; puedo compartirlos en este chat.',
    'Servicio o problema: pantalla, batería, centro de carga, humedad, señal, no enciende u otro.',
    'Situación: necesito orientación para identificar qué reparación corresponde.',
    'Por favor, confírmenme si pueden darme una cotización inicial o si hace falta un diagnóstico técnico.',
    'Entiendo que, cuando se necesita diagnóstico especializado, puede costar de $250 a $500 MXN. Confírmenme el importe y esperen mi autorización antes de comenzar; si acepto la reparación, se descuenta del total.',
  ].join('\n');
}

/** Mensaje específico desde cada servicio de la ficha de un modelo. */
export function serviceQuoteMessage(
  serviceKey: ServiceKey,
  serviceTitle: string,
  modelName: string,
  symptom: string,
  optionLabel?: string,
): string {
  if (serviceKey === 'liberacion') {
    return [
      `Hola, quiero consultar la liberación de mi ${modelName} en ReparaCel Tapachula.`,
      `Modelo: ${modelName}.`,
      'El equipo funciona correctamente; solo quiero utilizarlo con otra compañía.',
      'Compañía de origen o actual: ___.',
      'Compañía con la que quiero utilizarlo: ___.',
      'Si necesitan algún dato adicional para comprobar la compatibilidad, indíquenme cuál. Por favor, confirmen si la liberación es viable y su costo antes de iniciar. No autorizaré ningún proceso hasta conocer el precio.',
    ].join('\n');
  }

  const serviceLabel = optionLabel
    ? `${serviceTitle} (opción consultada: ${optionLabel})`
    : serviceTitle;

  const lines = [
    `Hola, quiero solicitar una cotización para mi ${modelName} en ReparaCel Tapachula.`,
    `Modelo: ${modelName}.`,
    `Servicio: ${serviceLabel}.`,
    `Situación que presenta: ${symptom}.`,
  ];

  const requiresAdvancedDiagnostic = ['tarjeta_logica', 'senal', 'humedad'].includes(serviceKey);
  if (requiresAdvancedDiagnostic) {
    lines.push(
      'Por favor, díganme si con estos datos pueden darme una cotización inicial o si el caso requiere diagnóstico especializado.',
      'Entiendo que, cuando se necesita diagnóstico especializado, puede costar de $250 a $500 MXN según la complejidad. Antes de iniciar, confírmenme si aplica y el importe exacto, y esperen mi autorización. Si acepto la reparación con ReparaCel, el diagnóstico se descuenta íntegramente del total.',
    );
  } else {
    lines.push('Por favor, confírmenme precio, disponibilidad y tiempo estimado antes de iniciar cualquier trabajo. No autorizo servicios adicionales sin conocer su costo.');
  }

  return lines.join('\n');
}

/** Mensaje general para coordinar recolección opcional. */
export function pickupMessage(): string {
  return 'Hola, quiero agendar el beneficio GRATIS de recolección y entrega de mi celular con ReparaCel Tapachula. Mi colonia: ___. Código postal: ___. Marca y modelo: ___. Falla: ___. Día y horario que me convienen: ___. ¿Me confirman disponibilidad y horario para recogerlo y entregarlo de vuelta después de repararlo?';
}

/** Mensaje personalizado para cada página SEO de colonia. */
export function pickupMessageForArea(colony: string, postalCode: string): string {
  return `Hola, vivo en ${colony}, Tapachula (CP ${postalCode}) y quiero solicitar el beneficio GRATIS de recolección y entrega de mi celular con ReparaCel. Marca y modelo: ___. Falla: ___. Día y horario que me convienen: ___. ¿Me confirman el horario disponible para recogerlo y entregarlo de vuelta sin costo?`;
}

/** Consulta una colonia que no está entre las zonas prioritarias publicadas. */
export function otherColonyMessage(): string {
  return 'Hola, mi colonia no aparece entre las zonas prioritarias de ReparaCel Tapachula. Quiero consultar si pueden atenderme y si el beneficio GRATIS de recolección y entrega está disponible en mi zona. Mi colonia: ___. Código postal: ___. Marca y modelo: ___. Falla: ___. ¿Me confirman disponibilidad?';
}

/**
 * Aviso de atención por WhatsApp: las respuestas las genera un agente de IA y
 * la palabra «soporte» canaliza con una persona del equipo.
 */
export const WHATSAPP_AI_NOTE =
  'Las respuestas en WhatsApp son generadas por un agente de IA. Si necesitas un humano, escribe «soporte».';

/* -------------------------------------------------------------------------- */
/* Imágenes de modelos                                                        */
/* -------------------------------------------------------------------------- */

const modelImageModules = import.meta.glob<string>('../assets/images/iphone-models/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
});

const MODEL_IMAGE_BY_NAME = new Map<string, string>(
  Object.entries(modelImageModules).map(([filePath, url]) => [
    filePath.split('/').pop()!.replace(/\.webp$/, ''),
    url,
  ]),
);

/* -------------------------------------------------------------------------- */
/* Familias (tinte y filtros)                                                 */
/* -------------------------------------------------------------------------- */

export type FamilyKey = '18' | '17' | '16' | '15' | '14' | '13' | '12' | '11' | 'otros';

export interface ModelFamily {
  key: FamilyKey;
  /** Nombre para el chip de filtro: "iPhone 14", "Otros". */
  filterLabel: string;
  /** Etiqueta corta para la ficha: "Serie 14". */
  badgeLabel: string;
  /** Clases del degradado pastel para el fondo de la imagen. */
  tint: string;
  /** Clases del chip de familia. */
  chip: string;
}

export const FAMILIES: Record<FamilyKey, ModelFamily> = {
  '18': {
    key: '18',
    filterLabel: 'iPhone 18',
    badgeLabel: 'Serie 18',
    tint: 'from-rose-100/80 via-rose-50 to-orange-50',
    chip: 'bg-rose-50 text-rose-700 ring-rose-200/80',
  },
  '17': {
    key: '17',
    filterLabel: 'iPhone 17',
    badgeLabel: 'Serie 17',
    tint: 'from-sky-100/80 via-sky-50 to-cyan-50',
    chip: 'bg-sky-50 text-sky-700 ring-sky-200/80',
  },
  '16': {
    key: '16',
    filterLabel: 'iPhone 16',
    badgeLabel: 'Serie 16',
    tint: 'from-violet-100/80 via-violet-50 to-indigo-50',
    chip: 'bg-violet-50 text-violet-700 ring-violet-200/80',
  },
  '15': {
    key: '15',
    filterLabel: 'iPhone 15',
    badgeLabel: 'Serie 15',
    tint: 'from-emerald-100/70 via-emerald-50 to-teal-50',
    chip: 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
  },
  '14': {
    key: '14',
    filterLabel: 'iPhone 14',
    badgeLabel: 'Serie 14',
    tint: 'from-blue-100/80 via-blue-50 to-sky-50',
    chip: 'bg-blue-50 text-blue-700 ring-blue-200/80',
  },
  '13': {
    key: '13',
    filterLabel: 'iPhone 13',
    badgeLabel: 'Serie 13',
    tint: 'from-pink-100/80 via-pink-50 to-rose-50',
    chip: 'bg-pink-50 text-pink-700 ring-pink-200/80',
  },
  '12': {
    key: '12',
    filterLabel: 'iPhone 12',
    badgeLabel: 'Serie 12',
    tint: 'from-indigo-100/80 via-indigo-50 to-blue-50',
    chip: 'bg-indigo-50 text-indigo-700 ring-indigo-200/80',
  },
  '11': {
    key: '11',
    filterLabel: 'iPhone 11',
    badgeLabel: 'Serie 11',
    tint: 'from-purple-100/80 via-purple-50 to-fuchsia-50',
    chip: 'bg-purple-50 text-purple-700 ring-purple-200/80',
  },
  otros: {
    key: 'otros',
    filterLabel: 'Otros',
    badgeLabel: 'Clásicos',
    tint: 'from-slate-200/70 via-slate-100 to-slate-50',
    chip: 'bg-slate-100 text-slate-700 ring-slate-200/80',
  },
};

export const FAMILY_ORDER: FamilyKey[] = ['18', '17', '16', '15', '14', '13', '12', '11', 'otros'];

/* -------------------------------------------------------------------------- */
/* Semilla de modelos: todos los iPhone disponibles, con su imagen            */
/* -------------------------------------------------------------------------- */

interface ModelSeed {
  /**
   * Segmento de URL para SEO, sin el prefijo "iphone-": "14-pro" genera
   * `/reparacion-iphone/14-pro/`. Es estable: no cambiarlo sin añadir una
   * redirección 301.
   */
  slug: string;
  name: string;
  family: FamilyKey;
  /** Nombre del archivo en src/assets/images/iphone-models (sin extensión). */
  image: string;
}

/**
 * Orden del catálogo: generación más reciente primero y, dentro de cada
 * generación: modelo base, versión compacta/económica, Plus, Pro y Pro Max.
 */
const MODEL_SEEDS: ModelSeed[] = [
  { slug: '18-pro', name: 'iPhone 18 Pro', family: '18', image: 'iphone-18-pro' },

  { slug: '17', name: 'iPhone 17', family: '17', image: 'iphone-17' },
  { slug: '17e', name: 'iPhone 17e', family: '17', image: 'iphone-17e' },
  { slug: '17-pro', name: 'iPhone 17 Pro', family: '17', image: 'iphone-17-pro' },
  { slug: '17-pro-max', name: 'iPhone 17 Pro Max', family: '17', image: 'iphone-17-pro' },

  { slug: '16', name: 'iPhone 16', family: '16', image: 'iphone-16' },
  { slug: '16e', name: 'iPhone 16e', family: '16', image: 'iphone-16e' },
  { slug: '16-plus', name: 'iPhone 16 Plus', family: '16', image: 'iphone-16' },
  { slug: '16-pro', name: 'iPhone 16 Pro', family: '16', image: 'iphone-16-pro' },
  { slug: '16-pro-max', name: 'iPhone 16 Pro Max', family: '16', image: 'iphone-16-pro' },

  { slug: '15', name: 'iPhone 15', family: '15', image: 'iphone-15' },
  { slug: '15-plus', name: 'iPhone 15 Plus', family: '15', image: 'iphone-15' },
  { slug: '15-pro', name: 'iPhone 15 Pro', family: '15', image: 'iphone-15-pro' },
  { slug: '15-pro-max', name: 'iPhone 15 Pro Max', family: '15', image: 'iphone-15-pro' },

  { slug: '14', name: 'iPhone 14', family: '14', image: 'iphone-14' },
  { slug: '14-plus', name: 'iPhone 14 Plus', family: '14', image: 'iphone-14' },
  { slug: '14-pro', name: 'iPhone 14 Pro', family: '14', image: 'iphone-14-pro' },
  { slug: '14-pro-max', name: 'iPhone 14 Pro Max', family: '14', image: 'iphone-14-pro' },

  { slug: '13', name: 'iPhone 13', family: '13', image: 'iphone-13' },
  { slug: '13-mini', name: 'iPhone 13 mini', family: '13', image: 'iphone-13' },
  { slug: '13-pro', name: 'iPhone 13 Pro', family: '13', image: 'iphone-13-pro' },
  { slug: '13-pro-max', name: 'iPhone 13 Pro Max', family: '13', image: 'iphone-13-pro' },

  { slug: '12', name: 'iPhone 12', family: '12', image: 'iphone-12' },
  { slug: '12-mini', name: 'iPhone 12 mini', family: '12', image: 'iphone-12' },
  { slug: '12-pro', name: 'iPhone 12 Pro', family: '12', image: 'iphone-12-pro' },
  { slug: '12-pro-max', name: 'iPhone 12 Pro Max', family: '12', image: 'iphone-12-pro' },

  { slug: '11', name: 'iPhone 11', family: '11', image: 'iphone-11' },
  { slug: '11-pro', name: 'iPhone 11 Pro', family: '11', image: 'iphone-11' },
  { slug: '11-pro-max', name: 'iPhone 11 Pro Max', family: '11', image: 'iphone-11' },

  { slug: 'xr', name: 'iPhone XR', family: 'otros', image: 'iphone-xr' },
  { slug: 'se', name: 'iPhone SE', family: 'otros', image: 'iphone-se' },
];

/* -------------------------------------------------------------------------- */
/* Servicios                                                                  */
/* -------------------------------------------------------------------------- */

export type ServiceKey =
  | 'pantalla'
  | 'bateria'
  | 'tapa'
  | 'carga'
  | 'senal'
  | 'humedad'
  | 'tarjeta_logica'
  | 'liberacion'
  | 'tarjeta'
  | 'reprogramacion';

const SERVICE_ORDER: ServiceKey[] = [
  'pantalla',
  'bateria',
  'tapa',
  'carga',
  'senal',
  'humedad',
  'tarjeta_logica',
  'liberacion',
  'tarjeta',
  'reprogramacion',
];

interface ServiceCopy {
  title: string;
  tagline: string;
  icon: LucideIcon;
  /** Frase que completa "quiero cotizar … para mi iPhone X". */
  waPhrase: string;
  /** Texto para modelos sin precio publicado en este servicio. */
  quoteLead: string;
  quoteBullets: string[];
  note?: string;
}

const SERVICE_COPY: Record<ServiceKey, ServiceCopy> = {
  pantalla: {
    title: 'Cambio de pantalla',
    tagline: 'Elige la calidad de tu pantalla',
    icon: Smartphone,
    waPhrase: 'cambio de pantalla',
    quoteLead:
      'Reemplazamos la pantalla de tu iPhone con instalación profesional y pruebas de imagen y respuesta táctil. Escríbenos y te confirmamos las calidades disponibles para tu modelo: Incell, OEM, OLED, OLED Premium u original de equipo.',
    quoteBullets: [
      'Diagnóstico del cristal, la imagen y el táctil',
      'Instalación profesional de la pantalla',
      'Pruebas de imagen y respuesta táctil',
    ],
  },
  bateria: {
    title: 'Cambio de batería',
    tagline: 'Batería nueva con instalación incluida',
    icon: BatteryCharging,
    waPhrase: 'cambio de batería',
    quoteLead:
      'Si tu batería dura poco, se descarga rápido o el equipo se apaga, la reemplazamos y hacemos pruebas de funcionamiento. Te confirmamos por WhatsApp las opciones disponibles (original u OEM) para tu modelo.',
    quoteBullets: [
      'Revisión del estado y la salud de la batería',
      'Reemplazo con instalación profesional',
      'Pruebas de funcionamiento al terminar',
    ],
  },
  tapa: {
    title: 'Tapa trasera',
    tagline: 'Tapa rota o cristal estrellado',
    icon: Layers,
    waPhrase: 'cambio de tapa trasera',
    quoteLead:
      '¿Se rompió o se estrelló la tapa trasera de tu iPhone? Revisamos primero el estado de la carcasa y del módulo de cámaras para confirmar que el cambio es seguro, y te cotizamos el reemplazo por WhatsApp.',
    quoteBullets: [
      'Revisión de la tapa, el cristal de cámara y el marco',
      'Reemplazo de tapa o cristal según el daño',
      'Prueba de cámaras y ajuste de la tapa al terminar',
    ],
  },
  carga: {
    title: 'Centro de carga',
    tagline: 'No carga, carga lento o no conecta',
    icon: PlugZap,
    waPhrase: 'revisión de centro de carga',
    quoteLead:
      'Si tu iPhone no carga, carga intermitente o el cable no hace buen contacto, revisamos primero el puerto: a veces solo necesita limpieza. Si el flex de carga está dañado, lo reemplazamos y te lo cotizamos por WhatsApp.',
    quoteBullets: [
      'Limpieza y revisión del puerto de carga',
      'Diagnóstico del flex de carga y sus pines',
      'Prueba de carga y transferencia de datos',
    ],
  },
  senal: {
    title: 'Problemas de señal',
    tagline: 'Sin servicio, sin red o Wi-Fi inestable',
    icon: RadioTower,
    waPhrase: 'revisión de problemas de señal',
    quoteLead:
      '¿Tu iPhone se queda sin señal, no toman los datos móviles o el Wi-Fi y Bluetooth fallan? Revisamos antena, SIM/eSIM y los componentes de radio para encontrar el origen y decirte con claridad si tiene reparación.',
    quoteBullets: [
      'Diagnóstico de antena y módulo de radio',
      'Revisión de SIM/eSIM y configuración de red',
      'Pruebas de llamadas, datos móviles y Wi-Fi',
    ],
  },
  tarjeta_logica: {
    title: 'Reparación de tarjeta lógica',
    tagline: 'Fallas de encendido, corto o componentes',
    icon: Cpu,
    waPhrase: 'reparación de tarjeta lógica',
    quoteLead:
      'Si tu iPhone no enciende, se reinicia, presenta un corto, consume batería de forma anormal o dejó de funcionar después de mojarse, el problema puede estar en la tarjeta lógica. No todas las fallas tienen la misma causa: revisamos la alimentación, los circuitos y los componentes para determinar si la reparación es viable y qué trabajo requiere. Por eso el precio se establece después del diagnóstico, no por una tarifa genérica.',
    quoteBullets: [
      'Pruebas de encendido, consumo y líneas de alimentación',
      'Revisión de circuitos y componentes afectados',
      'Evaluación de reparación electrónica y microsoldadura',
    ],
  },
  humedad: {
    title: 'Daño por humedad',
    tagline: 'Limpieza y revisión por líquido',
    icon: Droplets,
    waPhrase: 'limpieza y revisión por humedad',
    quoteLead:
      'Si tu iPhone se mojó, revisamos la placa y los componentes afectados, hacemos limpieza y te decimos con honestidad qué se puede rescatar. El tiempo y el costo dependen del daño, por eso lo cotizamos después del diagnóstico.',
    quoteBullets: [
      'Limpieza de placa y componentes afectados',
      'Revisión de corrosión y sulfatación',
      'Pruebas de funcionamiento después del servicio',
    ],
    note:
      'Si tu iPhone se mojó, no lo cargues ni lo prendas: la electricidad acelera la corrosión. Escríbenos y revísalo lo antes posible.',
  },
  liberacion: {
    title: 'Liberación',
    tagline: 'Para usar con otra compañía',
    icon: Unlock,
    waPhrase: 'liberación para usar con otra compañía',
    quoteLead:
      'Si tu iPhone funciona correctamente y solo quieres utilizarlo con otra compañía, no necesitas un diagnóstico de tarjeta lógica ni desmontar el equipo. Revisamos el modelo, la compañía de origen y el tipo de bloqueo para confirmar si existe una opción de liberación compatible. Te informamos la viabilidad y el costo antes de iniciar cualquier gestión.',
    quoteBullets: [
      'Identificación del modelo y operador de origen',
      'Comprobación de compatibilidad para el cambio de compañía',
      'Confirmación del precio antes de iniciar la liberación',
    ],
  },
  tarjeta: {
    title: 'Configuración de SIM / eSIM',
    tagline: 'Tu línea y datos móviles listos',
    icon: SmartphoneNfc,
    waPhrase: 'preparación de tarjeta (SIM o eSIM)',
    quoteLead:
      'Dejamos tu iPhone configurado con tu compañía: colocamos o configuramos tu SIM o eSIM, ajustamos los datos móviles y verificamos que las llamadas y la navegación funcionen correctamente.',
    quoteBullets: [
      'Colocación o configuración de SIM o eSIM',
      'Ajuste de datos móviles y red',
      'Pruebas de llamadas y navegación',
    ],
  },
  reprogramacion: {
    title: 'Reprogramación de pieza',
    tagline: 'Quita el aviso de pieza desconocida',
    icon: Cpu,
    waPhrase: 'reprogramación para quitar el aviso de pieza desconocida',
    quoteLead:
      'Si tu iPhone muestra el aviso de pieza desconocida después de un cambio de pantalla o batería, revisamos la compatibilidad del modelo y de la pieza y te cotizamos la reprogramación por WhatsApp. Es un servicio opcional y se contrata por separado.',
    quoteBullets: [
      'Revisión de compatibilidad del modelo y la pieza',
      'Reprogramación con tu autorización',
      'Verificación del aviso después del proceso',
    ],
  },
};

export interface ServiceOption {
  key: string;
  /** "Incell", "OLED Premium", "Original", "OEM"… Vacío si no hay variantes. */
  label: string;
  /** Etiqueta corta: "Económica", "Premium", "Original"… */
  tag: string;
  /** Frase comparativa de una línea. */
  short: string;
  price: number;
  description: string;
  included: string[];
  /** Texto que completa "quiero cotizar … para mi iPhone X". */
  waText: string;
  /** Tiempo estimado: "1 a 1,5 h". */
  arrival: string | null;
  /** Disponibilidad de la pieza: "En stock", "En taller"… */
  availability: string | null;
}

export interface ResolvedService {
  key: ServiceKey;
  title: string;
  tagline: string;
  icon: LucideIcon;
  waPhrase: string;
  /** Opciones con precio publicado. Vacío cuando el servicio se cotiza. */
  options: ServiceOption[];
  quoteOnly: boolean;
  /** Precio más bajo publicado (para "Desde $X"). */
  priceFrom: number | null;
  turnaround: string | null;
  availability: string | null;
  /** Copy para servicios sin precio publicado. */
  quoteLead: string | null;
  quoteBullets: string[];
  note: string | null;
}

/** Metadatos de las calidades de pantalla presentes en el catálogo. */
const SCREEN_TIERS: Record<string, { label: string; tag: string; short: string; rank: number }> = {
  'Pantalla Incell': {
    label: 'Incell',
    tag: 'Económica',
    short: 'La opción más accesible para dejar tu pantalla funcionando.',
    rank: 1,
  },
  'Pantalla OEM': {
    label: 'OEM',
    tag: 'Equilibrada',
    short: 'Mejor brillo que la Incell, con buena relación precio-calidad.',
    rank: 2,
  },
  'Pantalla OLED': {
    label: 'OLED',
    tag: 'OLED',
    short: 'Imagen OLED para tu modelo, con instalación incluida.',
    rank: 3,
  },
  'Pantalla OLED Premium': {
    label: 'OLED Premium',
    tag: 'Premium',
    short: 'Calidad de imagen similar a la original, con instalación incluida.',
    rank: 4,
  },
  'Pantalla Original de equipo': {
    label: 'Original de equipo',
    tag: 'Original',
    short: 'La opción de pantalla original de equipo para tu modelo.',
    rank: 5,
  },
  'Pantalla 120Hz': {
    label: '120 Hz',
    tag: '120 Hz',
    short: 'Panel LTPO OLED de 120 Hz con Dynamic Island calibrada.',
    rank: 6,
  },
};

const BATTERY_VARIANTS: Record<string, { label: string; tag: string; short: string }> = {
  original: {
    label: 'Original',
    tag: 'Original',
    short: 'Batería original para tu modelo, con instalación incluida.',
  },
  oem: {
    label: 'OEM',
    tag: 'OEM',
    short: 'Alternativa OEM con instalación profesional incluida.',
  },
};

function serviceKeyForPrice(price: CatalogPrice): ServiceKey | null {
  const fault = price.fault ?? '';
  const slug = price.faultSlug ?? '';
  if (/^pantalla/i.test(fault) || slug.startsWith('pantalla')) return 'pantalla';
  if (/^bater/i.test(fault) || slug === 'bateria') return 'bateria';
  if (slug === 'centro-de-carga' || /centro de carga/i.test(fault)) return 'carga';
  if (/tarjeta[-_\s]?l[oó]gica|placa[-_\s]?l[oó]gica|microsoldadura/i.test(`${slug} ${fault}`)) return 'tarjeta_logica';
  if (slug.startsWith('reprogramacion') || /reprogramaci/i.test(fault)) return 'reprogramacion';
  return null;
}

function detailText(price: CatalogPrice): string {
  return price.description ?? price.summary ?? '';
}

function turnaroundOf(price: CatalogPrice): string | null {
  return formatHours(price.turnaroundMinHours, price.turnaroundMaxHours);
}

function reprogrammingPriceForModel(modelName: string): number {
  const generation = Number(modelName.match(/^iPhone\s+(\d+)/i)?.[1] ?? 0);
  return generation >= 15 ? 1000 : 500;
}

/** Tarifas fijas de tapa trasera para modelos seleccionados de las series 11–16. */
function rearCoverPriceForModel(modelName: string): number | null {
  if (/^iPhone (11|12|13) Pro Max$/i.test(modelName)) return 1300;
  if (/^iPhone (11|12|13)(?: Pro)?$/i.test(modelName)) return 1100;
  if (/Pro Max$/i.test(modelName)) return 1700;
  const match = /^iPhone (14|15|16)(?: (Plus|Pro))?$/i.exec(modelName);
  if (!match) return null;
  return match[2] ? 1600 : 1500;
}

function buildOptions(key: ServiceKey, rows: CatalogPrice[], modelName: string): ServiceOption[] {
  if (key === 'tapa') {
    const price = rearCoverPriceForModel(modelName);
    if (price == null) return [];
    const first = rows[0];
    return [
      {
        key: 'tapa',
        label: '',
        tag: '',
        short: '',
        price,
        description: first
          ? detailText(first)
          : `Cambio de tapa trasera para ${modelName}. Se revisa el estado de la carcasa, el cristal de cámara y el marco; incluye ajuste y prueba de cámaras al terminar.`,
        included: first?.includedItems ?? [
          'Revisión de tapa, cristal de cámara y marco',
          'Reemplazo de tapa trasera',
          'Prueba de cámaras y ajuste al terminar',
        ],
        waText: SERVICE_COPY[key].waPhrase,
        arrival: first ? turnaroundOf(first) : null,
        availability: first?.partAvailability ?? null,
      },
    ];
  }

  if (key === 'reprogramacion') {
    const first = rows[0];
    return [
      {
        key: 'reprogramacion',
        label: '',
        tag: '',
        short: '',
        price: reprogrammingPriceForModel(modelName),
        description: first
          ? detailText(first)
          : `Servicio opcional para quitar el aviso de pieza desconocida en ${modelName}. Se verifica la compatibilidad del equipo y de la pieza, y solo se realiza con tu autorización. No está incluido en el cambio de pantalla o batería.`,
        included: first?.includedItems ?? [
          'Revisión de compatibilidad del modelo y la pieza',
          'Reprogramación con autorización del cliente',
          'Verificación del aviso después del proceso',
        ],
        waText: SERVICE_COPY[key].waPhrase,
        arrival: first ? turnaroundOf(first) : null,
        availability: first?.partAvailability ?? null,
      },
    ];
  }

  if (key === 'pantalla') {
    return [...rows]
      .sort((a, b) => {
        const rankA = SCREEN_TIERS[a.fault]?.rank ?? 99;
        const rankB = SCREEN_TIERS[b.fault]?.rank ?? 99;
        return rankA - rankB || a.priceMxn - b.priceMxn;
      })
      .map((price) => {
        const meta = SCREEN_TIERS[price.fault];
        const label = meta?.label ?? price.fault.replace(/^Pantalla\s+/i, '');
        return {
          key: price.faultSlug || price.id,
          label,
          tag: meta?.tag ?? '',
          short: meta?.short ?? price.summary ?? '',
          price: price.priceMxn,
          description: detailText(price),
          included: price.includedItems ?? [],
          waText: `cambio de pantalla ${label}`,
          arrival: turnaroundOf(price),
          availability: price.partAvailability,
        };
      });
  }

  if (key === 'bateria') {
    const first = rows[0];
    const variants = first.batteryVariantPrices
      ? Object.entries(first.batteryVariantPrices).filter(
          (entry): entry is [string, number] => typeof entry[1] === 'number' && entry[1] > 0,
        )
      : [];

    if (variants.length > 1) {
      return variants.map(([variantKey, price]) => {
        const meta = BATTERY_VARIANTS[variantKey.toLowerCase()];
        const label = meta?.label ?? variantKey.charAt(0).toUpperCase() + variantKey.slice(1);
        return {
          key: variantKey,
          label,
          tag: meta?.tag ?? label,
          short: meta?.short ?? 'Batería con instalación profesional incluida.',
          price,
          description: detailText(first),
          included: first.includedItems ?? [],
          waText: `cambio de batería ${label}`,
          arrival: turnaroundOf(first),
          availability: first.partAvailability,
        };
      });
    }

    const onlyPrice = variants[0]?.[1] ?? first.priceMxn;
    return [
      {
        key: 'bateria',
        label: '',
        tag: '',
        short: '',
        price: onlyPrice,
        description: detailText(first),
        included: first.includedItems ?? [],
        waText: 'cambio de batería',
        arrival: turnaroundOf(first),
        availability: first.partAvailability,
      },
    ];
  }

  // Servicios con un único precio publicado: centro de carga, reprogramación.
  const first = rows[0];
  return [
    {
      key: key,
      label: '',
      tag: '',
      short: '',
      price: first.priceMxn,
      description: detailText(first),
      included: first.includedItems ?? [],
      waText: SERVICE_COPY[key].waPhrase,
      arrival: turnaroundOf(first),
      availability: first.partAvailability,
    },
  ];
}

/** Construye la lista completa de servicios (con y sin precio) para un modelo. */
export function buildServices(prices: CatalogPrice[], modelName: string): ResolvedService[] {
  const grouped = new Map<ServiceKey, CatalogPrice[]>();
  for (const price of prices) {
    const key = serviceKeyForPrice(price);
    if (!key) continue;
    const list = grouped.get(key);
    if (list) list.push(price);
    else grouped.set(key, [price]);
  }

  return SERVICE_ORDER.map((key) => {
    const copy = SERVICE_COPY[key];
    const rows = grouped.get(key) ?? [];
    const options =
      rows.length > 0 || key === 'reprogramacion' || key === 'tapa'
        ? buildOptions(key, rows, modelName)
        : [];
    const first = rows[0];

    return {
      key,
      title: copy.title,
      tagline: copy.tagline,
      icon: copy.icon,
      waPhrase: copy.waPhrase,
      options,
      quoteOnly: options.length === 0,
      priceFrom: options.length > 0 ? Math.min(...options.map((option) => option.price)) : null,
      turnaround: first ? turnaroundOf(first) : null,
      availability: first?.partAvailability ?? null,
      quoteLead: options.length === 0 ? copy.quoteLead : null,
      quoteBullets: options.length === 0 ? copy.quoteBullets : [],
      note: options.length === 0 ? (copy.note ?? null) : null,
    };
  });
}

/* -------------------------------------------------------------------------- */
/* Modelos                                                                    */
/* -------------------------------------------------------------------------- */

export interface CatalogModel {
  slug: string;
  name: string;
  family: ModelFamily;
  image: string;
  searchText: string;
  searchCompact: string;
  services: ResolvedService[];
  screenFrom: number | null;
  batteryFrom: number | null;
  tapaFrom: number | null;
  pricedCount: number;
  hasPublishedPrices: boolean;
}

const PRICES = (catalogJson.prices as CatalogPrice[]).filter((price) =>
  String(price.model).startsWith('iPhone'),
);

const PRICES_BY_MODEL = new Map<string, CatalogPrice[]>();
for (const price of PRICES) {
  const list = PRICES_BY_MODEL.get(price.model);
  if (list) list.push(price);
  else PRICES_BY_MODEL.set(price.model, [price]);
}

function buildModel(seed: ModelSeed): CatalogModel | null {
  const image = MODEL_IMAGE_BY_NAME.get(seed.image);
  if (!image) return null;

  const prices = PRICES_BY_MODEL.get(seed.name) ?? [];
  const services = buildServices(prices, seed.name);
  const screen = services.find((service) => service.key === 'pantalla');
  const battery = services.find((service) => service.key === 'bateria');
  const tapa = services.find((service) => service.key === 'tapa');
  const normalized = normalizeText(seed.name);

  return {
    slug: seed.slug,
    name: seed.name,
    family: FAMILIES[seed.family],
    image,
    searchText: normalized,
    searchCompact: normalized.replace(/\s+/g, ''),
    services,
    screenFrom: screen?.priceFrom ?? null,
    batteryFrom: battery?.priceFrom ?? null,
    tapaFrom: tapa?.priceFrom ?? null,
    pricedCount: services.filter((service) => service.priceFrom != null).length,
    hasPublishedPrices: services.some((service) => service.priceFrom != null),
  };
}

export const MODELS: CatalogModel[] = MODEL_SEEDS.map(buildModel).filter(
  (model): model is CatalogModel => model !== null,
);

const MODEL_BY_SLUG = new Map(MODELS.map((model) => [model.slug, model]));

export function getModelBySlug(slug: string): CatalogModel | null {
  return MODEL_BY_SLUG.get(slug) ?? null;
}

/**
 * Directorio SEO de todas las páginas de modelo. Google entiende la jerarquía
 * `/reparacion-iphone/` → `/reparacion-iphone/14-pro/` y cada modelo enlaza de
 * vuelta al directorio con las migas de pan.
 */
export const IPHONE_HUB_PATH = '/reparacion-iphone/';

export function modelPath(model: Pick<CatalogModel, 'slug'>): string {
  return `${IPHONE_HUB_PATH}${model.slug}/`;
}

export interface FamilyFilter {
  key: 'all' | FamilyKey;
  label: string;
  count: number;
}

export const FAMILY_FILTERS: FamilyFilter[] = [
  { key: 'all', label: 'Todos', count: MODELS.length },
  ...FAMILY_ORDER.map((key) => ({
    key,
    label: FAMILIES[key].filterLabel,
    count: MODELS.filter((model) => model.family.key === key).length,
  })).filter((filter) => filter.count > 0),
];

export function filterModels(query: string, family: 'all' | FamilyKey): CatalogModel[] {
  const normalized = normalizeText(query);
  const compact = normalized.replace(/\s+/g, '');
  const tokens = normalized.split(' ').filter(Boolean);

  return MODELS.filter((model) => {
    if (family !== 'all' && model.family.key !== family) return false;
    if (tokens.length === 0) return true;
    const matchesTokens = tokens.every((token) => model.searchText.includes(token));
    const matchesCompact = compact.length > 0 && model.searchCompact.includes(compact);
    return matchesTokens || matchesCompact;
  });
}

/* -------------------------------------------------------------------------- */
/* Resumen del catálogo (cifras reales para hero y fichas)                    */
/* -------------------------------------------------------------------------- */

export const CATALOG_STATS = {
  totalModels: MODELS.length,
  pricedModels: MODELS.filter((model) => model.hasPublishedPrices).length,
  minScreen: Math.min(...MODELS.map((model) => model.screenFrom ?? Infinity)),
  minBattery: Math.min(...MODELS.map((model) => model.batteryFrom ?? Infinity)),
  minScreenModel: MODELS.find((model) => model.screenFrom === Math.min(...MODELS.map((m) => m.screenFrom ?? Infinity)))?.name ?? '',
  totalPublishedPrices: MODELS.reduce(
    (total, model) =>
      total + model.services.reduce((serviceTotal, service) => serviceTotal + service.options.length, 0),
    0,
  ),
} as const;
