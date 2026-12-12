// ============================================================
// piezas/display.mjs — El Display del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T1)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema`, `receta(c, ref)` y `tipos(valores)`.
// Estado del componente: `planned` en todas las plataformas (display.contrato.json). La receta se implementa
// porque el encargo pide el componente; el estado de ciclo de vida no cambia.
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'recipes', clave: 'dsddDisplay' }

export function receta(c, ref) {
  const color = contrato(c, 'color'), alinear = contrato(c, 'align')
  // Colores de texto: text.heading.default (sobre claro) y text.heading.inverse (sobre oscuro).
  const col = {}
  for (let i = 0; i < color.values.length; i++) col[color.values[i]] = { color: ref(color.tokens[i]) }
  // Alineación: sin tokens, puro CSS.
  const align = {}
  for (const v of alinear.values) align[v] = { textAlign: v }
  return {
    className: 'dsdd-display',
    // El textStyle typography.display (Reckless Neue, 48 px, peso 500) es la base del Display.
    base: { textStyle: ref.texto('typography.display'), margin: 0 },
    variants: { color: col, align },
    defaultVariants: { color: color.default, align: alinear.default },
  }
}

export const tipos = (valores) => `export interface DsDisplayProps extends Omit<HTMLAttributes<HTMLHeadingElement>, 'children'> {
  /** config.color */ color?: ${valores('color')}
  /** config.align */ align?: ${valores('align')}
  /** data.text */ children?: ReactNode
  /** Solo en web: sobreescribe la etiqueta semántica (h1 por defecto, uno por pantalla) */ as?: ElementType
  /** componentId */ 'data-testid'?: string
}
export declare const DsDisplay: ForwardRefExoticComponent<DsDisplayProps & RefAttributes<HTMLHeadingElement>>
`
