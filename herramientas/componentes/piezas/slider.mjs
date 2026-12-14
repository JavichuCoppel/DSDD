// ============================================================
// piezas/slider.mjs — El Slider del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T3)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema`, `receta(c, ref)` y `tipos(valores)`.
// Base: Slider de Chakra UI v3 (Slider.Root, Slider.Control, Slider.Track, Slider.Range, Slider.Thumb,
// Slider.MarkerGroup), con una receta propia del DS. No usa los estilos de Chakra: todo sale de los tokens slider.*.
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddSlider' }

export function receta(c, ref) {
  const id = 'slider'
  const size = contrato(c, 'size')

  const trans = {
    transitionProperty: 'background-color',
    transitionDuration: ref(`${id}.transition-duration`),
    transitionTimingFunction: ref(`${id}.transition-easing`),
    '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0ms' },
  }

  const base = {
    root: {
      display: 'flex',
      flexDirection: 'column',
      width: '100%',
      fontFamily: ref(`${id}.font-family`),
      lineHeight: ref(`${id}.line-height`),
    },
    // Fila de etiqueta + valor
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      gap: ref(`${id}.value-gap`),
      marginBottom: ref(`${id}.label-gap`),
    },
    label: {
      fontWeight: ref(`${id}.font-weight`),
      color: ref(`${id}.label.text.default`),
      '[data-disabled] &': { color: ref(`${id}.label.text.disabled`) },
    },
    valueText: {
      fontWeight: ref(`${id}.font-weight`),
      color: ref(`${id}.value.text.default`),
      marginLeft: 'auto',
      '[data-disabled] &': { color: ref(`${id}.value.text.disabled`) },
    },
    // Slider.Control: zona de pista + pulgares; toda la fila es área táctil
    control: {
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      cursor: 'pointer',
      '[data-disabled] &': { cursor: 'not-allowed' },
    },
    // Slider.Track: la línea visual de la escala
    track: {
      flex: 1,
      position: 'relative',
      borderRadius: ref(`${id}.radius`),
      bg: ref(`${id}.track.bg.default`),
      '[data-disabled] &': { bg: ref(`${id}.track.bg.disabled`) },
    },
    // Slider.Range: el relleno de lo elegido
    range: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      borderRadius: ref(`${id}.radius`),
      bg: ref(`${id}.fill.bg.default`),
      '[data-disabled] &': { bg: ref(`${id}.fill.bg.disabled`) },
    },
    // Slider.Thumb: el pulgar deslizable
    thumb: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'absolute',
      top: '50%',
      // Ark pone en línea transform: var(--slider-thumb-transform) (el translateX que lo centra en horizontal) y pisaba un
      // transform de la receta: el pulgar quedaba con el borde de arriba en el centro del carril. `translate` se suma a ese transform
      translate: '0 -50%',
      borderRadius: '50%',
      bg: ref(`${id}.thumb.bg.default`),
      outline: 'none',
      cursor: 'grab',
      flexShrink: 0,
      ...trans,
      '&[data-hover]:not([data-disabled])': { bg: ref(`${id}.thumb.bg.hover`) },
      '&[data-active]:not([data-disabled])': { bg: ref(`${id}.thumb.bg.active`), cursor: 'grabbing' },
      '&[data-disabled]': { bg: ref(`${id}.thumb.bg.disabled`), cursor: 'not-allowed' },
      '&[data-focus-visible]:not([data-disabled])': {
        outlineStyle: 'solid',
        outlineWidth: ref(`${id}.focus-ring.width`),
        outlineOffset: ref(`${id}.focus-ring.offset`),
        outlineColor: ref(`${id}.thumb.focus-ring`),
      },
    },
    // Punto de fin de escala (stop-indicator): un punto circular en cada extremo de la pista
    // que no cubre el relleno. Se pinta con position: absolute dentro del track.
    stopStart: {
      position: 'absolute',
      left: 0,
      top: '50%',
      transform: 'translate(-50%, -50%)',
      borderRadius: '50%',
      bg: ref(`${id}.stop.bg.default`),
      '[data-disabled] &': { bg: ref(`${id}.stop.bg.disabled`) },
    },
    stopEnd: {
      position: 'absolute',
      right: 0,
      top: '50%',
      transform: 'translate(50%, -50%)',
      borderRadius: '50%',
      bg: ref(`${id}.stop.bg.default`),
      '[data-disabled] &': { bg: ref(`${id}.stop.bg.disabled`) },
    },
    // Slider.MarkerGroup: los marcadores de paso
    markerGroup: {
      position: 'relative',
    },
    marker: {
      position: 'absolute',
      top: '50%',
      transform: 'translate(-50%, -50%)',
      borderRadius: '50%',
      pointerEvents: 'none',
      bg: ref(`${id}.mark.track.default`),
      '[data-disabled] &': { bg: ref(`${id}.mark.track.disabled`) },
      // Cuando el marcador cae dentro del relleno
      '&[data-in-range]': { bg: ref(`${id}.mark.fill.default`) },
      '&[data-disabled][data-in-range]': { bg: ref(`${id}.mark.fill.disabled`) },
    },
    // Límites de escala (min-label / max-label) debajo de la pista
    limits: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: ref(`${id}.limit-gap`),
      fontSize: ref(`${id}.limit-font-size`),
      fontWeight: ref(`${id}.limit-font-weight`),
      color: ref(`${id}.limit.text.default`),
      '[data-disabled] &': { color: ref(`${id}.limit.text.disabled`) },
    },
  }

  // Variante size: grosor de la pista, diámetro del pulgar, fuente
  const sizeVar = {}
  for (const s of size.values) {
    sizeVar[s] = {
      label: { fontSize: ref(`${id}.size.${s}.font-size`) },
      valueText: { fontSize: ref(`${id}.size.${s}.font-size`) },
      track: {
        height: ref(`${id}.size.${s}.height`),
        // El área táctil de la fila incluye el pulgar completo
        marginTop: `calc(${ref(`${id}.size.${s}.thumb`)} / 2 - ${ref(`${id}.size.${s}.height`)} / 2)`,
        marginBottom: `calc(${ref(`${id}.size.${s}.thumb`)} / 2 - ${ref(`${id}.size.${s}.height`)} / 2)`,
      },
      thumb: {
        width: ref(`${id}.size.${s}.thumb`),
        height: ref(`${id}.size.${s}.thumb`),
        marginLeft: `calc(-${ref(`${id}.size.${s}.thumb`)} / 2)`,
      },
      stopStart: {
        width: ref(`${id}.size.${s}.height`),
        height: ref(`${id}.size.${s}.height`),
      },
      stopEnd: {
        width: ref(`${id}.size.${s}.height`),
        height: ref(`${id}.size.${s}.height`),
      },
      marker: {
        width: ref(`${id}.mark-size`),
        height: ref(`${id}.mark-size`),
      },
    }
  }

  return {
    className: 'dsdd-slider',
    slots: ['root', 'header', 'label', 'valueText', 'control', 'track', 'range', 'thumb', 'stopStart', 'stopEnd', 'markerGroup', 'marker', 'limits'],
    base,
    variants: { size: sizeVar },
    defaultVariants: { size: size.default },
  }
}

export function tipos(valores) {
  return `export interface DsSliderProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** data.label: qué se elige, a la izquierda de la fila de arriba; nombre accesible si no hay accessibility.label */ label?: string
  /** data.unit: unidad que sigue a la cifra cuando el formato es numérico («meses», «quincenas») */ unit?: string
  /** config.variant */ variant?: ${valores('variant')}
  /** config.size */ size?: ${valores('size')}
  /** config.format */ format?: ${valores('format')}
  /** config.values: lista de los únicos valores posibles, de menor a mayor; sustituye a min/max/step */ values?: number[]
  /** config.showValue: pinta el valor elegido a la derecha de la etiqueta */ showValue?: boolean
  /** config.showMarks: pinta un punto por cada paso */ showMarks?: boolean
  /** config.showLimits: pinta min y max debajo de la pista */ showLimits?: boolean
  /** config.min */ min?: number
  /** config.max */ max?: number
  /** config.step */ step?: number
  /** state.disabled: no se puede cambiar ni enfocar */ disabled?: boolean
  /** bindings.value: valor elegido (modo controlado) o extremo inferior del rango */ value?: number
  /** Solo en web: valor inicial sin controlarlo */ defaultValue?: number
  /** events.onValueChange: se llama con el nuevo value */ onValueChange?: (valor: number) => void
  /** bindings.endValue: extremo superior del rango en modo range */ endValue?: number
  /** Solo en web: valor inicial del extremo superior sin controlarlo */ defaultEndValue?: number
  /** events.onEndValueChange: se llama con el nuevo endValue; solo en range */ onEndValueChange?: (valor: number) => void
  /** events.onChangeEnd: se llama al terminar un cambio (soltar el pulgar, tocar la pista o tras una tecla) */ onChangeEnd?: () => void
  /** accessibility.label: nombre accesible cuando no hay etiqueta visible */ 'aria-label'?: string
  /** accessibility.startLabel: nombre del pulgar inferior en el rango */ startLabel?: string
  /** accessibility.endLabel: nombre del pulgar superior en el rango */ endLabel?: string
  /** Solo en web: name del input oculto para formularios; uno por pulgar */ name?: string
  /** componentId */ 'data-testid'?: string
}
export declare const DsSlider: ForwardRefExoticComponent<DsSliderProps & RefAttributes<HTMLElement>>`
}
