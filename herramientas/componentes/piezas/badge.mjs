// ============================================================
// piezas/badge.mjs — El Badge del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T1)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts; `valores(campo)` da la unión de un enum del contrato).
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'recipes', clave: 'dsddBadge' }

export function receta(c, ref) {
  const id = 'badge', variante = contrato(c, 'variant'), aspecto = contrato(c, 'appearance')
  // Cada tono: fondo, texto e icono de su grupo (config.variant.tokenGroups)
  const variant = {}
  for (const v of variante.values) {
    const g = variante.tokenGroups[v]
    variant[v] = { bg: ref(`${g}.bg.default`), color: ref(`${g}.text.default`), '& svg': { color: ref(`${g}.icon.default`) } }
  }
  // Sin caja (plain): sin fondo y con su relleno lateral; el color, del grupo badge.plain.<tono>. Solo los tonos que lo tienen: la
  // promoción no (restricción del contrato), y el componente la deja con caja
  const conPlain = variante.values.filter((v) => ref.existe(`${id}.plain.${v}.text.default`))
  const compoundVariants = conPlain.map((v) => ({ variant: v, appearance: 'plain',
    css: { color: ref(`${id}.plain.${v}.text.default`), '& svg': { color: ref(`${id}.plain.${v}.icon.default`) } } }))
  const icono = ref(`${id}.icon-size`)
  return {
    className: 'dsdd-badge',
    base: {
      display: 'inline-flex', alignItems: 'center', verticalAlign: 'middle', whiteSpace: 'nowrap', gap: ref(`${id}.gap`),
      paddingInline: ref(`${id}.padding-horizontal`), paddingBlock: ref(`${id}.padding-vertical`), borderRadius: ref(`${id}.radius`),
      fontFamily: ref(`${id}.font-family`), fontSize: ref(`${id}.font-size`), fontWeight: ref(`${id}.font-weight`), lineHeight: ref(`${id}.line-height`),
      '& svg': { width: icono, height: icono, flexShrink: 0 },
    },
    variants: { variant, appearance: { subtle: {}, plain: { bg: 'transparent', paddingInline: ref(`${id}.plain.padding-horizontal`) } } },
    compoundVariants,
    defaultVariants: { variant: variante.default, appearance: aspecto.default },
  }
}

export const tipos = (valores) => `export interface DsBadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** config.variant */ variant?: ${valores('variant')}
  /** config.appearance: con promotion se queda en subtle (restricción del contrato) */ appearance?: ${valores('appearance')}
  /** data.label y, antes, data.icon: el texto y el icono como hijos */ children?: ReactNode
  /** accessibility.label: el nombre para el lector de pantalla cuando la etiqueta sola no se entiende */ accessibilityLabel?: string
  /** componentId */ 'data-testid'?: string
}
export declare const DsBadge: ForwardRefExoticComponent<DsBadgeProps & RefAttributes<HTMLSpanElement>>
`
