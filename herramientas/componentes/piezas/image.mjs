// ============================================================
// piezas/image.mjs — La Image del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T5)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts; `valores(campo)` da la unión de un enum del contrato).
//
// Partes (anatomía del contrato): el marco (`root`, el AspectRatio de Chakra), la imagen (`img`) y el respaldo (`respaldo`, con el icono
// image de la librería). El marco pinta image.placeholder.bg.default siempre: mientras carga, si no llega, y detrás de una imagen con
// contain. La imagen entra con un fundido de opacidad (image.fade-*), salvo con «reducir movimiento».
// ============================================================

export const tema = { tipo: 'slotRecipes', clave: 'dsddImage' }

export function receta(c, ref) {
  const id = 'image'
  const icono = ref(`${id}.placeholder.icon-size`)
  return {
    className: 'dsdd-image',
    slots: ['root', 'img', 'respaldo'],
    base: {
      root: { display: 'block', width: '100%', overflow: 'hidden', borderRadius: ref(`${id}.radius`), bg: ref(`${id}.placeholder.bg.default`) },
      img: {
        opacity: 0, transitionProperty: 'opacity', transitionDuration: ref(`${id}.fade-duration`), transitionTimingFunction: ref(`${id}.fade-easing`),
        '&[data-estado=cargada]': { opacity: 1 },
        '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
      },
      respaldo: { color: ref(`${id}.placeholder.icon.default`), '& svg': { width: icono, height: icono, flexShrink: 0 } },
    },
    // config.fit y config.aspectRatio no son estilos de la receta. La proporción es el ratio del AspectRatio, que el componente saca del
    // propio valor del contrato (1-1, 3-2, 2-1: ancho y alto). El ajuste lo pone el componente fuera de la capa de recetas: el
    // AspectRatio de Chakra fija `object-fit: cover` a su img hija sin capa, y una regla de la capa `recipes` nunca le gana
  }
}

export const tipos = (valores) => `export interface DsImageProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onLoad' | 'onError'> {
  /** data.src: la dirección; vacía o si falla, el marco enseña el icono de respaldo */ src?: string
  /** data.alt: el texto alternativo; obligatorio salvo con config.decorative */ alt?: string
  /** config.aspectRatio: la proporción del marco, ancho y alto */ aspectRatio?: ${valores('aspectRatio')}
  /** config.fit: cover la recorta para llenar el marco; contain la enseña entera */ fit?: ${valores('fit')}
  /** config.decorative: alt="" y, sin imagen, el marco con aria-hidden; no admite alt */ decorative?: boolean
  /** Solo en web: carga diferida o inmediata del img nativo (lazy fuera de la primera pantalla) */ loading?: 'lazy' | 'eager'
  /** Solo en web: la prioridad de descarga del img nativo (high en la foto principal de una página de producto) */ fetchPriority?: 'high' | 'low' | 'auto'
  /** Solo en web: las fuentes alternativas del img nativo, por ancho o densidad */ srcSet?: string
  /** Solo en web: el ancho que ocupará la imagen, para elegir de srcSet */ sizes?: string
  /** Solo en web: el load nativo del img, además del fundido */ onLoad?: (evento: Event) => void
  /** Solo en web: el error nativo del img, además del respaldo */ onError?: (evento: Event) => void
  /** componentId */ 'data-testid'?: string
}
export declare const DsImage: ForwardRefExoticComponent<DsImageProps & RefAttributes<HTMLDivElement>>
`
