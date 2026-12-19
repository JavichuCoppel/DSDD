// ============================================================
// piezas/carousel.mjs — El Carousel del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T5)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts; `valores(campo)` da la unión de un enum del contrato).
//
// Las flechas, la pausa y «Ver todo» son DsIconButton y DsLink (regla 31): no llevan tokens aquí, solo su sitio. La duración y la curva
// del desplazamiento van en variables CSS del root, que lee DsCarousel para animar el scroll (como la fila de DsTabs).
// El asomo de la siguiente diapositiva va con la condición `mdDown` de Chakra, que sale del breakpoint.md del tema.
// ============================================================

import { contrato as campo } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddCarousel' }

export function receta(c, ref) {
  const id = 'carousel', pi = `${id}.page-indicator`
  const variant = campo(c, 'variant')
  const quieto = { '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' } }
  return {
    className: 'dsdd-carousel',
    slots: ['root', 'header', 'title', 'viewport', 'group', 'item', 'arrow', 'footer', 'pause', 'indicators', 'dot'],
    base: {
      root: {
        position: 'relative', display: 'flex', flexDirection: 'column', width: '100%', minWidth: 0,
        '--dsdd-carousel-duration': ref(`${id}.transition-duration`), '--dsdd-carousel-easing': ref(`${id}.transition-easing`),
      },
      // La fila del título: el título al inicio y «Ver todo» al final, separados carousel.title-gap; debajo, carousel.header-gap
      header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: ref(`${id}.title-gap`), marginBottom: ref(`${id}.header-gap`), '&[data-solo-enlace]': { justifyContent: 'flex-end' } },
      // Sin el reset de Chakra, el h2 trae el margen del navegador: se quita
      title: { margin: 0, minWidth: 0, textStyle: ref.texto(`${id}.title.typography`), color: ref(`${id}.title.text.default`) },
      viewport: { position: 'relative', width: '100%', minWidth: 0 },
      // Mientras DsCarousel anima el desplazamiento, sin ajuste: con el ajuste obligatorio, cada paso volvería a la página de partida
      group: {
        '--slide-spacing': ref(`${id}.gap`), scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' },
        '&[data-dsdd-carousel-moviendo]': { scrollSnapType: 'none !important' },
        '&:focus-visible': { outline: 'none' },
      },
      item: { minWidth: 0 },
      // Las flechas, encima del borde de las diapositivas, centradas en alto y a carousel.arrow-inset del borde
      arrow: {
        position: 'absolute', top: '50%', transform: 'translateY(-50%)', zIndex: 1, display: 'flex',
        '&[data-lado=prev]': { insetInlineStart: ref(`${id}.arrow-inset`) }, '&[data-lado=next]': { insetInlineEnd: ref(`${id}.arrow-inset`) },
      },
      // La fila del indicador: la pausa al principio y los puntos centrados, a carousel.indicator-gap de las diapositivas
      footer: { display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', marginTop: ref(`${id}.indicator-gap`) },
      pause: { gridColumn: '1', justifySelf: 'start', display: 'flex' },
      indicators: { gridColumn: '2', display: 'flex', alignItems: 'center', gap: ref(`${pi}.gap`) },
      dot: {
        display: 'block', flexShrink: 0, width: ref(`${pi}.dot-size`), height: ref(`${pi}.dot-size`), borderRadius: ref(`${pi}.radius`),
        bg: ref(`${pi}.unselected.bg.default`),
        transitionProperty: 'width, background-color', transitionDuration: ref(`${id}.transition-duration`), transitionTimingFunction: ref(`${id}.transition-easing`), ...quieto,
        '&[data-current]': { width: ref(`${pi}.selected-width`), bg: ref(`${pi}.selected.bg.default`) },
        '@media (forced-colors: active)': { bg: 'CanvasText', '&[data-current]': { bg: 'Highlight' } },
      },
    },
    variants: {
      variant: {
        // Una a todo el ancho; por debajo del breakpoint md asoma el principio de la siguiente (carousel.peek)
        single: { group: { mdDown: { gridAutoColumns: `calc(100% - ${ref(`${id}.peek`)} - ${ref(`${id}.gap`)}) !important` } } },
        // Cada una mide lo que su contenido (autoSize de zag)
        multiple: { item: { flexShrink: 0 } },
      },
    },
    defaultVariants: { variant: variant.default },
  }
}

export function tipos(valores) {
  return `export interface DsCarouselProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'title'> {
  /** data.title: el título de la selección; es el nombre accesible del carrusel */ title?: string
  /** data.seeAllLabel: el texto del enlace al listado completo; sin él, no hay enlace */ seeAllLabel?: string
  /** Solo en web: la dirección del listado completo, el href de «Ver todo» */ seeAllHref?: string
  /** config.variant: una cada vez (single) o varias que se desplazan por páginas (multiple) */ variant?: ${valores('variant')}
  /** config.autoplay: solo en single, la página avanza sola y se pinta la pausa */ autoplay?: boolean
  /** config.interval: milisegundos de cada diapositiva con autoplay, desde el mínimo del contrato */ interval?: number
  /** config.showArrows: las flechas anterior y siguiente; en single van siempre */ showArrows?: boolean
  /** bindings.page: la página que se ve, de 1 en adelante (modo controlado) */ page?: number
  /** Solo en web: la página al empezar, sin controlarla */ defaultPage?: number
  /** bindings.paused: el avance automático detenido por la persona (modo controlado) */ paused?: boolean
  /** Solo en web: detenido al empezar, sin controlarlo */ defaultPaused?: boolean
  /** events.onPageChange: se llama con la página nueva */ onPageChange?: (pagina: number) => void
  /** events.onPausedChange: se llama con true al detener y false al reanudar */ onPausedChange?: (detenido: boolean) => void
  /** events.onSeeAll: se llama al pulsar «Ver todo» */ onSeeAll?: () => void
  /** accessibility.label: el nombre accesible sin título */ 'aria-label'?: string
  /** accessibility.previousLabel: el nombre de la flecha anterior */ previousLabel?: string
  /** accessibility.nextLabel: el nombre de la flecha siguiente */ nextLabel?: string
  /** accessibility.pauseLabel: el nombre de la pausa mientras avanza */ pauseLabel?: string
  /** accessibility.resumeLabel: el nombre de la pausa cuando está detenido */ resumeLabel?: string
  /** Solo en web: las diapositivas, una por hijo */ children: ReactNode
  /** componentId */ 'data-testid'?: string
}
export declare const DsCarousel: ForwardRefExoticComponent<DsCarouselProps & RefAttributes<HTMLElement>>`
}
