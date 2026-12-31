/**
 * Títulos, descripciones y datos estructurados (JSON-LD) del sitio.
 *
 * Con Astro todo esto se calcula en el build y queda escrito directamente en
 * el HTML de cada página: Google no necesita ejecutar JavaScript para leerlo.
 */
import { FAQS } from '../data/faqs';
import {
  IPHONE_HUB_PATH,
  MODELS,
  SITE,
  modelPath,
  type CatalogModel,
} from './catalog';
import { formatMxn } from './format';

/* -------------------------------------------------------------------------- */
/* Textos SEO                                                                 */
/* -------------------------------------------------------------------------- */

export const HOME_TITLE = 'Reparación de celulares en Tapachula a tu ubicación | ReparaCel';
export const HOME_DESCRIPTION =
  'Reparación de celulares en Tapachula con atención coordinada, recogida en colonias participantes y hoteles para visitantes. Cotiza por WhatsApp.';
export const HOME_OG_ALT =
  'ReparaCel coordina la reparación de iPhone y Android en Tapachula: consulta opciones, precio y recogida desde tu ubicación.';

export const HUB_TITLE = 'Reparación de iPhone por modelo en Tapachula · ReparaCel';
export const HUB_DESCRIPTION =
  'Elige tu modelo de iPhone y consulta precios de pantalla, batería y más servicios de reparación en Tapachula. Cotiza por WhatsApp en ReparaCel.';

export const PICKUP_TITLE = 'Reparación de celulares por colonia y recolección cerca de ti en Tapachula | ReparaCel';
export const PICKUP_DESCRIPTION =
  'Reparación de celulares por colonia en Tapachula. Recolección y entrega GRATIS en Los Laureles 2, San José El Edén, Calcáneo Beltrán, Indeco Cebadilla, 16 de Septiembre y Flora Habitacional.';
export const PICKUP_PATH = '/servicio-recoleccion-cerca-de-ti/';

export const OG_IMAGE_PATH = '/og-reparacel-tapachula.jpg';

export function modelTitle(model: CatalogModel): string {
  return `Reparación de ${model.name} en Tapachula · ReparaCel`;
}

export function modelDescription(model: CatalogModel): string {
  const tapaText = model.tapaFrom != null
    ? `, tapa trasera a ${formatMxn(model.tapaFrom)}`
    : ', tapa trasera a cotizar';

  return model.screenFrom != null
    ? `Reparación de ${model.name} en Tapachula: pantalla desde ${formatMxn(model.screenFrom)}${ 
        model.batteryFrom != null ? `, batería desde ${formatMxn(model.batteryFrom)}` : ''
      }${tapaText}, humedad, señal y más. Cotiza por WhatsApp en ReparaCel.`
    : `Reparación de ${model.name} en Tapachula: pantalla, batería${tapaText}, humedad, problemas de señal y más. Cotiza por WhatsApp en ReparaCel.`;
}

/** URL absoluta a partir de una ruta interna ("/reparacion-iphone/14-pro/"). */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`;
}

/* -------------------------------------------------------------------------- */
/* Datos estructurados                                                        */
/* -------------------------------------------------------------------------- */

const BUSINESS_ID = `${SITE.url}/#reparacel-tapachula`;
const BUSINESS_TELEPHONE = `+52 ${SITE.phoneLabel}`;

function providerRef() {
  return {
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    telephone: BUSINESS_TELEPHONE,
  };
}

interface Crumb {
  name: string;
  path: string;
}

/** `BreadcrumbList` sin `@context`, para usar suelto o dentro de `@graph`. */
export function breadcrumbList(items: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** `LocalBusiness` de la home; los modelos lo referencian por `@id`. */
export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ID,
    name: SITE.name,
    description:
      'Reparación de iPhone y Android en Tapachula, Chiapas. Cotización por WhatsApp y beneficio GRATIS de recolección y entrega del equipo en colonias prioritarias participantes.',
    url: `${SITE.url}/`,
    image: absoluteUrl(OG_IMAGE_PATH),
    telephone: BUSINESS_TELEPHONE,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Tapachula de Córdova y Ordóñez',
      addressRegion: 'Chiapas',
      addressCountry: 'MX',
    },
    areaServed: {
      '@type': 'City',
      name: 'Tapachula de Córdova y Ordóñez, Chiapas, México',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '09:00',
        closes: '19:30',
      },
    ],
    sameAs: [SITE.mapUrl],
    makesOffer: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Reparación de iPhone',
          serviceType: 'Reparación de iPhone',
          areaServed: 'Tapachula, Chiapas',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Reparación de celular Android (cotización por WhatsApp)',
          serviceType: 'Reparación de celular Android',
          areaServed: 'Tapachula, Chiapas',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Recolección y entrega gratuita de celulares para reparación en colonias prioritarias',
          serviceType: 'Recolección y entrega gratuita de celulares',
          areaServed: 'Tapachula, Chiapas',
        },
      },
    ],
  };
}

/** `FAQPage` generado desde las mismas preguntas visibles de la home. */
export function faqPageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}

/** Datos estructurados del índice de servicio local. */
export function pickupServiceJsonLd() {
  const pageUrl = absoluteUrl(PICKUP_PATH);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pageUrl}#recoleccion`,
        name: 'Servicio de recolección opcional de celulares cerca de ti en Tapachula',
        serviceType: 'Recolección de celulares para reparación',
        description:
          'Recolección y entrega gratuita de celulares reparados en las colonias prioritarias participantes de Tapachula. Día y horario coordinados por WhatsApp.',
        provider: providerRef(),
        areaServed: {
          '@type': 'City',
          name: 'Tapachula de Córdova y Ordóñez, Chiapas, México',
        },
        url: pageUrl,
      },
      breadcrumbList([
        { name: 'Inicio', path: '/' },
        { name: 'Reparación de celulares por colonia', path: PICKUP_PATH },
      ]),
    ],
  };
}

/** Título SEO para una landing de colonia. */
export function areaPageTitle(colony: string): string {
  return `Reparación de celulares en ${colony}, Tapachula | ReparaCel`;
}

/** Descripción SEO de colonia con intención de reparación y consulta de recolección. */
export function areaPageDescription(colony: string, postalCode: string): string {
  return `Reparación de celulares en ${colony}, Tapachula. Recolección y entrega GRATIS en CP ${postalCode}; cotiza iPhone y Android por WhatsApp.`;
}

/** Datos estructurados de servicio para una página local de colonia. */
export function areaServiceJsonLd(colony: string, path: string) {
  const pageUrl = absoluteUrl(path);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pageUrl}#reparacion-celulares`,
        name: `Reparación de celulares en ${colony}, Tapachula`,
        serviceType: 'Reparación de celulares',
        description:
          `Reparación de celulares para residentes de ${colony}, Tapachula, con beneficio GRATIS de recolección y entrega en esta zona prioritaria; el día y horario se coordinan por WhatsApp.`,
        provider: providerRef(),
        areaServed: {
          '@type': 'Place',
          name: `${colony}, Tapachula de Córdova y Ordóñez, Chiapas, México`,
        },
        url: pageUrl,
      },
      breadcrumbList([
        { name: 'Inicio', path: '/' },
        { name: 'Reparación por colonia', path: PICKUP_PATH },
        { name: `Reparación de celulares en ${colony}`, path },
      ]),
    ],
  };
}

/** Página de un modelo: `Service` con ofertas publicadas + migas de pan. */
export function modelJsonLd(model: CatalogModel) {
  const pageUrl = absoluteUrl(modelPath(model));
  const description = modelDescription(model);
  const offers = model.services.flatMap((service) =>
    service.options.map((option) => ({
      '@type': 'Offer',
      name: option.label ? `${service.title} ${option.label}` : service.title,
      price: String(option.price),
      priceCurrency: 'MXN',
      availability:
        option.availability && /stock/i.test(option.availability)
          ? 'https://schema.org/InStock'
          : 'https://schema.org/InStoreOnly',
      url: `${pageUrl}#servicio-btn-${service.key}`,
    })),
  );

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pageUrl}#servicio`,
        name: `Reparación de ${model.name}`,
        serviceType: 'Reparación de iPhone',
        description,
        provider: providerRef(),
        areaServed: 'Tapachula, Chiapas, México',
        url: pageUrl,
        ...(offers.length > 0 ? { offers } : {}),
      },
      breadcrumbList([
        { name: 'Inicio', path: '/' },
        { name: 'Reparación de iPhone', path: IPHONE_HUB_PATH },
        { name: model.name, path: modelPath(model) },
      ]),
    ],
  };
}

/** Directorio `/reparacion-iphone/`: colección con la lista de los 31 modelos. */
export function hubJsonLd() {
  const hubUrl = absoluteUrl(IPHONE_HUB_PATH);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${hubUrl}#catalogo`,
        name: HUB_TITLE,
        description: HUB_DESCRIPTION,
        url: hubUrl,
        isPartOf: {
          '@type': 'WebSite',
          name: SITE.name,
          url: `${SITE.url}/`,
        },
        about: {
          '@type': 'Service',
          name: 'Reparación de iPhone',
          serviceType: 'Reparación de iPhone',
          areaServed: 'Tapachula, Chiapas',
          provider: providerRef(),
        },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: MODELS.length,
          itemListElement: MODELS.map((model, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: `Reparación de ${model.name}`,
            url: absoluteUrl(modelPath(model)),
          })),
        },
      },
      breadcrumbList([
        { name: 'Inicio', path: '/' },
        { name: 'Reparación de iPhone', path: IPHONE_HUB_PATH },
      ]),
    ],
  };
}
