import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddCountdown' }

export function receta(c, ref) {
  const id = 'countdown'
  const variante = contrato(c, 'variant')
  const tamano = contrato(c, 'size')

  // ── Variante variant (boxed | inline) ────────────────────────────────────
  const variantVar = {
    boxed: {
      container: { display: 'inline-flex', flexDirection: 'column', rowGap: ref(`${id}.label-gap`) },
      unitsRow: { display: 'flex', flexDirection: 'row', alignItems: 'center', columnGap: ref(`${id}.pause-gap`) },
      units: { display: 'flex', flexDirection: 'row', flexWrap: 'wrap' },
      unit: {
        display: 'grid', gridTemplateRows: 'auto auto', justifyItems: 'center',
        bg: ref(`${id}.boxed.bg.default`),
        borderRadius: ref(`${id}.radius`),
        textAlign: 'center',
      },
      value: { color: ref(`${id}.boxed.text.default`) },
      unitLabel: { color: ref(`${id}.boxed.text.default`) },
    },
    inline: {
      container: { display: 'inline-flex', flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: ref(`${id}.label-gap`) },
      unitsRow: { display: 'inline-flex', flexDirection: 'row', alignItems: 'center', columnGap: ref(`${id}.pause-gap`) },
      units: { display: 'inline-flex', flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline' },
      unit: { display: 'inline-flex', flexDirection: 'row', alignItems: 'baseline', columnGap: '0.25em' },
      value: { color: ref(`${id}.inline.text.default`), fontWeight: ref(`${id}.inline.value-font-weight`) },
      unitLabel: { color: ref(`${id}.inline.text.default`) },
    },
  }

  // ── Variante size (md | lg) ───────────────────────────────────────────────
  const sizeVar = {}
  for (const s of tamano.values) {
    sizeVar[s] = {
      label: {
        textStyle: ref.texto(`${id}.size.${s}.label-typography`),
      },
      unit: {
        minWidth: ref(`${id}.size.${s}.min-width`),
        paddingInline: ref(`${id}.size.${s}.padding-horizontal`),
        paddingBlock: ref(`${id}.size.${s}.padding-vertical`),
      },
      value: {
        textStyle: ref.texto(`${id}.size.${s}.typography`),
        fontVariantNumeric: 'tabular-nums',
      },
      unitLabel: {
        textStyle: ref.texto(`${id}.size.${s}.unit-label-typography`),
      },
    }
  }

  // ── Compound variants: gap entre cajas según variant × size ──────────────
  const compoundVariants = []
  for (const v of variante.values) {
    for (const s of tamano.values) {
      compoundVariants.push({
        variant: v, size: s,
        css: { units: { gap: ref(`${id}.size.${s}.gap`) } },
      })
    }
  }

  return {
    className: 'dsdd-countdown',
    slots: ['container', 'label', 'unitsRow', 'units', 'unit', 'value', 'unitLabel'],
    base: {
      container: {
        fontFamily: ref('font.family.sans'),
      },
      label: {
        color: ref(`${id}.label.text.default`),
        fontWeight: ref('font.weight.regular'),
      },
      unitsRow: {},
      units: {},
      unit: {},
      value: {},
      unitLabel: {},
    },
    variants: {
      variant: variantVar,
      size: sizeVar,
    },
    compoundVariants,
    defaultVariants: {
      variant: variante.default,
      size: tamano.default,
    },
  }
}

export function tipos(valores) {
  return `export interface DsCountdownProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** data.endsAt: fecha/hora ISO 8601 de fin del plazo (obligatorio) */ endsAt: string
  /** data.label: texto visible del componente, como "Termina en" (obligatorio) */ label: string
  /** data.endedText: texto que se muestra al llegar a cero, en un role="status" */ endedText?: string
  /** config.variant */ variant?: ${valores('variant')}
  /** config.size */ size?: ${valores('size')}
  /** config.seconds: cuándo mostrar segundos: last-hour=solo en la última hora, always=siempre, never=nunca */ seconds?: ${valores('seconds')}
  /** config.pausable: si se muestra el botón de pausa */ pausable?: boolean
  /** bindings.paused: pausa el tic de la pantalla (el plazo real sigue corriendo) */ paused?: boolean
  /** events.onPausedChange: se llama al pulsar el botón de pausa/reanudar */ onPausedChange?: (pausado: boolean) => void
  /** events.onEnd: se llama al llegar a cero */ onEnd?: () => void
  /** accessibility.pauseLabel: aria-label del botón de pausa */ pauseLabel?: string
  /** accessibility.resumeLabel: aria-label del botón de reanudar */ resumeLabel?: string
  /** componentId */ 'data-testid'?: string
}
export declare const DsCountdown: ForwardRefExoticComponent<DsCountdownProps & RefAttributes<HTMLDivElement>>`
}
