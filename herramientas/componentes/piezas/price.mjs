// ============================================================
// piezas/price.mjs — El Price del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T1)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts; `valores(campo)` da la unión de un enum del contrato).
//
// Los 9 tokens tipográficos compuestos (typography, previous-typography, pending-typography × 3 tallas) son textStyles de Chakra,
// no tokens de spacing/color: se acceden con `textStyle: ref.texto(id)` que valida su existencia en theme.textStyles.
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddPrice' }

export const PARTES_PRICE = ['container', 'visual', 'price', 'previousPrice', 'maxPrice', 'discount']

export function receta(c, ref) {
  const tallas = contrato(c, 'size').values
  // size: textStyle por talla — ref.texto() valida que el token existe en theme.textStyles
  const size = {}
  for (const s of tallas) {
    size[s] = {
      price: { textStyle: ref.texto(`price.size.${s}.typography`) },
      previousPrice: { textStyle: ref.texto(`price.size.${s}.previous-typography`) },
      maxPrice: { textStyle: ref.texto(`price.size.${s}.typography`) },
      discount: { textStyle: ref.texto(`price.size.${s}.previous-typography`) },
    }
  }
  // Variantes de color: el contenedor hereda el color; solo sale y discount override con sus propios tokens
  const variant = {
    regular: { container: { color: ref('price.regular.text.default') } },
    sale: {
      container: { color: ref('price.sale.text.default') },
      previousPrice: { color: ref('price.previous.text.default') },
      discount: { color: ref('price.discount.text.default') },
    },
    range: {
      container: { color: ref('price.range.text.default') },
      visual: { gap: ref('price.range-gap') },
    },
    pending: { container: { color: ref('price.pending.text.default') } },
  }
  // Compound: pending + talla → price usa pending-typography en vez de typography
  const compoundVariants = tallas.map((s) => ({
    variant: 'pending', size: s,
    css: { price: { textStyle: ref.texto(`price.size.${s}.pending-typography`) } },
  }))

  return {
    className: 'dsdd-price',
    slots: PARTES_PRICE,
    base: {
      container: {
        display: 'inline-flex',
        alignItems: 'baseline',
        fontVariantNumeric: 'tabular-nums',
      },
      visual: {
        display: 'inline-flex',
        flexWrap: 'wrap',
        alignItems: 'baseline',
        gap: ref('price.gap'),
      },
      previousPrice: {
        textDecoration: 'line-through',
      },
      discount: {
        fontWeight: ref('price.discount.font-weight'),
      },
    },
    variants: { variant, size },
    compoundVariants,
    defaultVariants: { variant: 'regular', size: 'md' },
  }
}

export const tipos = (valores) => `export interface DsPriceProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** config.variant */ variant?: ${valores('variant')}
  /** config.size */ size?: ${valores('size')}
  /** config.negative — solo en regular: el importe resta */ negative?: boolean
  /** data.value — el precio principal */ value?: number
  /** data.maxValue — precio máximo (range) */ maxValue?: number
  /** data.previousValue — precio anterior (sale) */ previousValue?: number
  /** data.discountPercent — porcentaje de descuento (sale) */ discountPercent?: number

  /** componentId */ 'data-testid'?: string
}
export declare const DsPrice: ForwardRefExoticComponent<DsPriceProps & RefAttributes<HTMLSpanElement>>`
