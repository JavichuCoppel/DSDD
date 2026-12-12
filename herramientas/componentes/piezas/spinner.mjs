// ============================================================
// piezas/spinner.mjs — El Spinner del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T1)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts; `valores(campo)` da la unión de un enum del contrato).
// ============================================================

import { contrato as leerCampo } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddSpinner' }

export function receta(c, ref) {
  const id = 'spinner', talla = leerCampo(c, 'size'), aspecto = leerCampo(c, 'appearance')

  // Variantes de tamaño: indicador (caja y fuente), etiqueta (fuente) y contenedor (gap entre indicador y etiqueta)
  const size = {}
  for (const s of talla.values) {
    const p = `${id}.size.${s}`
    size[s] = {
      container: { gap: ref(`${p}.gap`) },
      indicador: {
        width: ref(`${p}.box`), height: ref(`${p}.box`),
        fontSize: ref(`${p}.box`),          // 1em = box-size; los hijos usan em
        '--ds-spin-box': ref(`${p}.box`),   // para los puntos de marca
      },
      label: { fontSize: ref(`${p}.font-size`) },
    }
  }

  // Estilos sr-only reutilizados en labelHidden: visualmente oculto pero anunciado por el lector
  const srOnly = {
    position: 'absolute', width: '1px', height: '1px',
    padding: 0, margin: '-1px', overflow: 'hidden',
    clip: 'rect(0,0,0,0)', whiteSpace: 'nowrap', borderWidth: 0,
  }
  // Inversión de sr-only: se restaura bajo «reducir movimiento»
  const srRevert = {
    position: 'static', width: 'auto', height: 'auto',
    padding: 'initial', margin: 'initial', overflow: 'visible',
    clip: 'auto', whiteSpace: 'normal', borderWidth: 'initial',
  }

  return {
    className: 'dsdd-spinner',
    slots: ['container', 'indicador', 'label'],
    base: {
      container: {
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        // gap viene de la variante de tamaño
      },
      indicador: {
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        // Variables de animación para default (giro) y marca (ola); sobrescritas si hace falta por variante
        '--ds-spin-dur': ref(`${id}.rotation-duration`),
        '--ds-spin-ease': ref(`${id}.rotation-easing`),
        // El indicador de marca usa posición relativa para los puntos absolutamente posicionados
        position: 'relative',
      },
      label: {
        fontFamily: ref(`${id}.font-family`), fontWeight: ref(`${id}.font-weight`),
        lineHeight: ref(`${id}.line-height`), color: ref(`${id}.text.default`),
        textAlign: 'center',
      },
    },
    variants: {
      size,
      appearance: {
        // default: icono que gira; la animación de giro la gestiona el indicador directamente
        default: {
          indicador: {
            color: ref(`${id}.icon.default`),
            // Giro del icono con «reducir movimiento» quieto — el icono es un <svg> que llena el 1em del indicador
            '& svg': {
              width: '1em', height: '1em',
              animationName: 'dsddGiro',
              animationDuration: 'var(--ds-spin-dur)',
              animationTimingFunction: 'linear',
              animationIterationCount: 'infinite',
              '@media (prefers-reduced-motion: reduce)': { animationName: 'none' },
            },
          },
        },
        // brand: cuatro puntos en el amarillo del símbolo de Coppel; siempre con etiqueta visible (labelHidden forzado a false)
        brand: {
          indicador: {
            color: ref(`${id}.brand.dot`),
            '& [data-punto]': {
              position: 'absolute', borderRadius: '50%', backgroundColor: 'currentColor',
              animationName: 'dsddOla',
              animationDuration: 'var(--ds-spin-dur)',
              animationTimingFunction: 'var(--ds-spin-ease)',
              animationIterationCount: 'infinite',
              '@media (prefers-reduced-motion: reduce)': { animationName: 'none' },
            },
          },
        },
        // brand-navy: lo mismo en azul marino; sí puede tener labelHidden (no hay problema de contraste)
        'brand-navy': {
          indicador: {
            color: ref(`${id}.brand-navy.dot`),
            '& [data-punto]': {
              position: 'absolute', borderRadius: '50%', backgroundColor: 'currentColor',
              animationName: 'dsddOla',
              animationDuration: 'var(--ds-spin-dur)',
              animationTimingFunction: 'var(--ds-spin-ease)',
              animationIterationCount: 'infinite',
              '@media (prefers-reduced-motion: reduce)': { animationName: 'none' },
            },
          },
        },
      },
      // labelHidden: oculta visualmente con sr-only; bajo «reducir movimiento» siempre se muestra
      labelHidden: {
        true: {
          label: {
            ...srOnly,
            '@media (prefers-reduced-motion: reduce)': srRevert,
          },
        },
        false: {},
      },
    },
    defaultVariants: { size: talla.default, appearance: aspecto.default, labelHidden: 'false' },
  }
}

export const tipos = (valores) => `export interface DsSpinnerProps extends HTMLAttributes<HTMLDivElement> {
  /** data.label: qué se está cargando; siempre requerido y anunciado */ label: string
  /** config.size */ size?: ${valores('size')}
  /** config.appearance */ appearance?: ${valores('appearance')}
  /** config.labelHidden: oculta la etiqueta visualmente (siempre visible con «reducir movimiento»); brand no puede usarlo */ labelHidden?: boolean
  /** componentId */ 'data-testid'?: string
}
export declare const DsSpinner: ForwardRefExoticComponent<DsSpinnerProps & RefAttributes<HTMLDivElement>>
`
