// ============================================================
// piezas/counter-badge.mjs — El CounterBadge del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T1)
//
// compilar.mjs la descubre por el directorio. Slots: anchor (wrapper), indicator.
// - anchored: sobre la esquina superior del icono del ancla (number o dot). El borde inicial del indicador queda a offset-x del borde
//             final del icono y crece hacia fuera. Dónde está el icono lo mide el componente: --dsdd-cb-fin y --dsdd-cb-arriba
// - inline:   siempre number, con colores neutros (counter-badge.inline.*)
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddCounterBadge' }

export const PARTES_COUNTER_BADGE = ['anchor', 'indicator']

export function receta(c, ref) {
  const variant   = contrato(c, 'variant')
  const placement = contrato(c, 'placement')

  // Estilos base del indicator
  const indicatorBase = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'inherit',
    fontSize: ref('counter-badge.font-size'),
    fontWeight: ref('counter-badge.font-weight'),
    lineHeight: 1,
    fontVariantNumeric: 'tabular-nums',
    borderRadius: ref('counter-badge.radius'),
    whiteSpace: 'nowrap',
    userSelect: 'none',
  }

  // Variantes de tipo de indicador
  const variantStyles = {
    number: {
      indicator: {
        ...indicatorBase,
        height: ref('counter-badge.number.height'),
        minWidth: ref('counter-badge.number.min-width'),
        paddingInline: ref('counter-badge.number.padding-horizontal'),
        bg: ref('counter-badge.number.bg.default'),
        color: ref('counter-badge.number.text.default'),
      },
    },
    dot: {
      indicator: {
        ...indicatorBase,
        width: ref('counter-badge.dot.size'),
        height: ref('counter-badge.dot.size'),
        minWidth: 'auto',
        padding: 0,
        bg: ref('counter-badge.dot.bg.default'),
      },
    },
  }

  // Cuando placement=inline, el indicador usa los colores neutros inline.*
  // y siempre pinta la cifra (variant=number se fuerza en el componente)
  const compoundVariants = [
    // Anclado: en absoluto, medido desde el icono. No se pulsa: el clic llega al ancla
    ...['number', 'dot'].map((v) => ({
      variant: v,
      placement: 'anchored',
      css: {
        indicator: {
          position: 'absolute',
          insetInlineStart: `calc(var(--dsdd-cb-fin, 100%) - ${ref(`counter-badge.${v}.offset-x`)})`,
          top: `calc(var(--dsdd-cb-arriba, 0px) - ${ref(`counter-badge.${v}.offset-y`)})`,
          boxSizing: 'border-box',
          pointerEvents: 'none',
        },
      },
    })),
    {
      variant: 'number',
      placement: 'inline',
      css: {
        indicator: {
          bg: ref('counter-badge.inline.bg.default'),
          color: ref('counter-badge.inline.text.default'),
        },
      },
    },
  ]

  return {
    className: 'dsdd-counter-badge',
    slots: PARTES_COUNTER_BADGE,
    base: {
      anchor: {
        // La referencia de la posición del indicador
        position: 'relative',
        display: 'inline-flex',
      },
    },
    variants: {
      variant: variantStyles,
      placement: {
        anchored: {},
        inline: {
          anchor: { display: 'inline-flex', alignItems: 'center', gap: '0.25em' },
        },
      },
    },
    compoundVariants,
    defaultVariants: { variant: variant.default, placement: placement.default },
  }
}

export const tipos = (valores) => `export interface DsCounterBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** config.variant */ variant?: ${valores('variant')}
  /** config.placement */ placement?: ${valores('placement')}
  /** config.max — cifra tope; por encima escribe «max+» */ max?: number
  /** data.count — cuántos elementos hay; con 0 no se pinta nada */ count?: number
  /** accessibility.label — texto que el lector anuncia en lugar del ancla */ accessibilityLabel?: string
  /** Solo en web — el elemento del ancla (anchored) o el texto previo (inline) */ children?: React.ReactNode

  /** componentId */ 'data-testid'?: string
}
export declare const DsCounterBadge: ForwardRefExoticComponent<DsCounterBadgeProps & RefAttributes<HTMLSpanElement>>`
