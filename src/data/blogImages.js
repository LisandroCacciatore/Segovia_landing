// Fotos del blog — lugar de reemplazo por articulo.
//
// UNA foto por articulo, arriba del titulo (y en la tarjeta del indice).
//
// Reglas (pedido del estudio, 2026-12):
//   - Tamano: 1200 x 630 px (16:9). Se ve en la card y en la cabecera.
//   - Peso maximo: 200 KB. Comprimidas (JPEG calidad 80 o WebP).
//   - Texto alternativo: describe la escena, no repite el titulo.
//   - NUNCA fotos de clientes identificables, ni expedientes, ni logos de ART.
//   - Licencia comercial clara: propias del estudio o banco (Unsplash/Pexels).
//   - Credito obligatorio cuando la licencia lo pide.
//
// Para poner una foto: guardarla en public/images/blog/<slug>.jpg y aca
// cambiar src por '/images/blog/<slug>.jpg' (en dev el base es '/').
// Mientras src sea null, el articulo se muestra sin foto: no rompe nada.

export const BLOG_IMAGE_SIZE = { width: 1200, height: 630, maxKb: 200 };

export const blogImages = {
  'accidentes-de-trabajo-art': {
    src: null,
    alt: 'Operario con casco y chaleco revisando su puesto de trabajo en una planta',
    credit: null,
  },
  'enfermedades-profesionales': {
    src: null,
    alt: 'Persona en una consulta medica mostrando estudios de salud',
    credit: null,
  },
  'comisiones-medicas': {
    src: null,
    alt: 'Escritorio con carpeta de expediente y sello, sin rostros',
    credit: null,
  },
  'despidos-indemnizacion': {
    src: null,
    alt: 'Trabajador saliendo de su lugar de trabajo con una caja',
    credit: null,
  },
  'trabajo-no-registrado': {
    src: null,
    alt: 'Manos escribiendo en un cuaderno junto a una obra en construccion',
    credit: null,
  },
  'diferencias-salariales': {
    src: null,
    alt: 'Recibos de sueldo apilados sobre un escritorio',
    credit: null,
  },
  'accidentes-de-transito': {
    src: null,
    alt: 'Calle urbana de dia vista desde la vereda, sin vehiculos identificables',
    credit: null,
  },
  'divorcio-y-alimentos': {
    src: null,
    alt: 'Dos manos sobre una mesa firmando un acuerdo',
    credit: null,
  },
  'sucesiones': {
    src: null,
    alt: 'Casa de familia con luz de tarde y un arbol en el frente',
    credit: null,
  },
  'habeas-data-veraz-nosis-bcra': {
    src: null,
    alt: 'Persona revisando papeles frente a una pantalla de computadora',
    credit: null,
  },
};

export const getBlogImage = (slug) => blogImages[slug] || null;
