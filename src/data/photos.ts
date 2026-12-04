/**
 * Fotos de la web.
 *
 * De momento son fotos de Unsplash (licencia libre, uso comercial permitido, sin atribución
 * obligatoria). Cuando tengas fotos tuyas trabajando, guárdalas en public/img/fotos/ y cambia
 * "src" por la ruta, por ejemplo: src: '/img/fotos/reparando-portatil.jpg'.
 * Una foto real tuya (aunque sea con el móvil) vende más que cualquier foto de banco.
 */
export interface Photo {
  src: string; // id de Unsplash ("photo-...") o ruta local ("/img/...")
  alt: string;
}

export const photos = {
  reparacion: {
    src: 'photo-1721333089073-215a56fd710c',
    alt: 'Técnico desmontando un portátil con un destornillador de precisión',
  },
  bateria: {
    src: 'photo-1709102884400-b50ca1a12bc3',
    alt: 'Manos cambiando la batería de un portátil abierto sobre una mesa de madera',
  },
  taller: {
    src: 'photo-1775519686045-cfd36ca0accc',
    alt: 'Manos trabajando con herramientas junto a un portátil en el banco de trabajo',
  },
  domicilio: {
    src: 'photo-1758686254545-2e8a33d39adb',
    alt: 'Pareja mayor mirando juntos un portátil en el salón de casa',
  },
  ssd: {
    src: 'photo-1661347560497-b8825f2ffb9c',
    alt: 'Instalando un disco SSD M.2 en un ordenador',
  },
  negocio: {
    src: 'photo-1687293233471-187c8df1beef',
    alt: 'Dueña de un pequeño negocio trabajando con su portátil en la tienda',
  },
  red: {
    src: 'photo-1544197150-b99a580bb7a8',
    alt: 'Panel de red con cables de red azules y grises bien etiquetados',
  },
  router: {
    src: 'photo-1554098415-4052459dc340',
    alt: 'Puertos de red de un router con un cable conectado',
  },
  bocetos: {
    src: 'photo-1522542550221-31fd19575a2d',
    alt: 'Bocetos a mano de las pantallas de una página web',
  },
  escritorio: {
    src: 'photo-1499951360447-b19be8fe80f5',
    alt: 'Escritorio con un portátil y una pantalla mostrando una página web',
  },
  ria: {
    src: 'photo-1653501126773-50448a39870f',
    alt: 'Vista aérea de la ría y los prados de la costa de Villaviciosa',
  },
  playa: {
    src: 'photo-1653501212612-d470ae441684',
    alt: 'Vista aérea de una playa de la costa asturiana',
  },
  gijon: {
    src: 'photo-1765100213791-11463c407034',
    alt: 'Paseo marítimo de Gijón con los edificios de la ciudad al fondo',
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

const isLocal = (src: string) => src.startsWith('/');

/** URL de la foto con el ancho pedido (Unsplash recorta y comprime al vuelo). */
export function photoUrl(p: Photo, w: number, h?: number) {
  if (isLocal(p.src)) return p.src;
  const crop = h ? `&h=${h}&fit=crop` : '';
  return `https://images.unsplash.com/${p.src}?auto=format&q=70&w=${w}${crop}`;
}

export function photoSrcset(p: Photo, widths: number[], ratio?: number) {
  if (isLocal(p.src)) return undefined;
  return widths.map((w) => `${photoUrl(p, w, ratio ? Math.round(w * ratio) : undefined)} ${w}w`).join(', ');
}
