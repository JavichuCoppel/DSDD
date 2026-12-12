// ============================================================
// piezas/skeleton.mjs — El Skeleton del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T1)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts; `valores(campo)` da la unión de un enum del contrato).
// ============================================================

import { contrato as leerCampo } from '../recetas.mjs'

export const tema = { tipo: 'recipes', clave: 'dsddSkeleton' }

export function receta(c, ref) {
  const id = 'skeleton', variante = leerCampo(c, 'variant')
  const variant = {}
  for (const v of variante.values) {
    const g = variante.tokenGroups[v]
    const extra = {}
    if (v === 'text') {
      // Alto de cada línea y hueco entre líneas desde los tokens
      extra.height = ref(`${id}.text.height`)
      extra['--ds-skeleton-line-gap'] = ref(`${id}.text.line-gap`)
    }
    variant[v] = {
      backgroundColor: ref(`${g}.bg.default`),
      borderRadius: ref(`${g}.radius`),
      ...extra,
    }
  }
  return {
    className: 'dsdd-skeleton',
    base: {
      display: 'block',
      // Pulso: opacidad de 1 a pulse-opacity y vuelta; con «reducir movimiento», sin animación
      animationName: 'dsddPulso',
      animationDuration: ref(`${id}.pulse-duration`),
      animationTimingFunction: ref(`${id}.pulse-easing`),
      animationIterationCount: 'infinite',
      animationDirection: 'alternate',
      '--ds-pulse-opacity': ref(`${id}.pulse-opacity`),
      '@media (prefers-reduced-motion: reduce)': { animationName: 'none' },
    },
    variants: { variant },
    defaultVariants: { variant: variante.default },
  }
}

export const tipos = (valores) => `export interface DsSkeletonProps extends HTMLAttributes<HTMLElement> {
  /** config.variant */ variant?: ${valores('variant')}
  /** config.lines: solo en text, el número de líneas */ lines?: number
  /** Solo en web: dimensiones (boxSize o width / height) para circle y rectangle */ boxSize?: string | number
  /** componentId */ 'data-testid'?: string
}
export declare const DsSkeleton: ForwardRefExoticComponent<DsSkeletonProps & RefAttributes<HTMLElement>>
`
