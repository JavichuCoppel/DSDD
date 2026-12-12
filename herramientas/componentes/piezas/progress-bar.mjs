// ============================================================
// piezas/progress-bar.mjs — La ProgressBar del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T1)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts; `valores(campo)` da la unión de un enum del contrato).
// ============================================================

import { contrato as leerCampo } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddProgressBar' }

export function receta(c, ref) {
  const id = 'progress-bar', talla = leerCampo(c, 'size')
  const size = {}
  for (const s of talla.values) {
    const p = `${id}.size.${s}`
    size[s] = {
      bar: { height: ref(`${p}.height`), '--ds-pb-stop': ref(`${p}.height`) },
      label: { fontSize: ref(`${p}.font-size`) },
      value: { fontSize: ref(`${p}.font-size`) },
    }
  }
  return {
    className: 'dsdd-progress-bar',
    slots: ['container', 'cab', 'label', 'value', 'bar', 'fill', 'track', 'stop'],
    base: {
      container: {
        width: '100%', display: 'flex', flexDirection: 'column',
        fontFamily: ref(`${id}.font-family`), fontWeight: ref(`${id}.font-weight`), lineHeight: ref(`${id}.line-height`),
      },
      cab: {
        display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
        marginBottom: ref(`${id}.label-gap`),
      },
      label: { color: ref(`${id}.label.text.default`), flexGrow: 1 },
      value: { color: ref(`${id}.value.text.default`), flexShrink: 0, marginInlineStart: ref(`${id}.value-gap`) },
      // La barra: contiene fill + track + stop, todos posicionados absolutamente
      bar: {
        position: 'relative', borderRadius: ref(`${id}.radius`),
        '--ds-pb-gap': ref(`${id}.track-gap`),
        '--ds-pb-loop-dur': ref(`${id}.loop-duration`),
        '--ds-pb-loop-ease': ref(`${id}.loop-easing`),
        '--ds-pb-pulse-op': ref(`${id}.pulse-opacity`),
      },
      // Relleno: ancho fijado por variante (determinada → --ds-pb-pct via inline; indeterminada → 40%)
      fill: {
        position: 'absolute', top: 0, bottom: 0, left: 0,
        borderRadius: ref(`${id}.radius`),
        backgroundColor: ref(`${id}.fill.bg.default`),
        transitionProperty: 'width',
        transitionDuration: ref(`${id}.transition-duration`),
        transitionTimingFunction: ref(`${id}.transition-easing`),
        // «Reducir movimiento»: el relleno salta a su largo nuevo, sin transición (progress-bar.guia.md, Estados)
        '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
      },
      // Pista: desde tras el relleno + hueco hasta el final; left fijado vía inline style en el componente
      track: {
        position: 'absolute', top: 0, bottom: 0, right: 0,
        borderRadius: ref(`${id}.radius`),
        backgroundColor: ref(`${id}.track.bg.default`),
      },
      // Marca de fin: círculo en el extremo derecho de la pista; ancho = alto de la barra (tamaño fijado por variante)
      stop: {
        position: 'absolute', top: 0, bottom: 0, right: 0,
        width: 'var(--ds-pb-stop)',
        borderRadius: ref(`${id}.radius`),
        backgroundColor: ref(`${id}.stop.bg.default`),
      },
    },
    variants: {
      size,
      // indeterminate: el tramo de relleno se anima; en «reducir movimiento», pulsa quieto en el centro
      indeterminate: {
        true: {
          fill: {
            width: '40%',
            transitionProperty: 'none',
            animationName: 'dsddDeslizar',
            animationDuration: 'var(--ds-pb-loop-dur)',
            animationTimingFunction: 'var(--ds-pb-loop-ease)',
            animationIterationCount: 'infinite',
            '@media (prefers-reduced-motion: reduce)': {
              animationName: 'dsddPulso',
              animationDirection: 'alternate',
              transform: 'none',
              left: '30%',
            },
          },
        },
        false: {
          fill: { width: 'var(--ds-pb-pct, 0%)' },
        },
      },
    },
    defaultVariants: { size: talla.default, indeterminate: 'false' },
  }
}

export const tipos = (valores) => `export interface DsProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  /** data.label: qué se está completando; es también el nombre accesible de la barra */ label?: string
  /** data.valueText: el valor en palabras («Paso 2 de 4») */ valueText?: string
  /** data.value: cuánto se ha completado, de 0 a config.max */ value?: number
  /** config.size */ size?: ${valores('size')}
  /** config.showValue: pinta el valor a la derecha de la etiqueta */ showValue?: boolean
  /** config.max: el valor que completa la barra */ max?: number
  /** state.indeterminate */ indeterminate?: boolean
  /** accessibility.label: nombre accesible cuando no hay etiqueta visible */ 'aria-label'?: string
  /** componentId */ 'data-testid'?: string
}
export declare const DsProgressBar: ForwardRefExoticComponent<DsProgressBarProps & RefAttributes<HTMLDivElement>>
`
