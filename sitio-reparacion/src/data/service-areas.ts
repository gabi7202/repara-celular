/**
 * Colonias prioritarias iniciales para landings locales de ReparaCel Tapachula.
 * Códigos postales contrastados con directorios postales y referencias oficiales locales.
 * La existencia de una landing no garantiza cobertura de recolección en esa colonia.
 */
export interface ServiceArea {
  name: string;
  slug: string;
  postalCode: string;
}

export const SERVICE_AREA_NEIGHBORHOODS: ServiceArea[] = [
  {
    "name": "Los Laureles 2",
    "slug": "reparacion-de-celulares-los-laureles-2",
    "postalCode": "30780"
  },
  {
    "name": "San José El Edén",
    "slug": "reparacion-de-celulares-san-jose-el-eden",
    "postalCode": "30794"
  },
  {
    "name": "Calcáneo Beltrán",
    "slug": "reparacion-de-celulares-calcaneo-beltran",
    "postalCode": "30790"
  },
  {
    "name": "Indeco Cebadilla",
    "slug": "reparacion-de-celulares-indeco-cebadilla",
    "postalCode": "30786"
  },
  {
    "name": "16 de Septiembre",
    "slug": "reparacion-de-celulares-16-de-septiembre",
    "postalCode": "30705"
  },
  {
    "name": "Flora Habitacional",
    "slug": "reparacion-de-celulares-flora-habitacional",
    "postalCode": "30795"
  }
];

export function serviceAreaPath(area: ServiceArea): string {
  return `/${area.slug}/`;
}
