// ============================================================
// piezas/heading.mjs — El Heading del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T1)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema`, `receta(c, ref)`, `tipos(valores)` y `exportar()`.
// La etiqueta semántica (h1…h5) se exporta como NIVEL_TAG_HEADING para que DsHeading la consuma sin hardcodear.
//
// «Por confirmar» del contrato: `subheader-2` va a h5. Los cinco niveles cubren la jerarquía de Heading (h1-h3) y
// de subheader (h4-h5) con un paso limpio por nivel, alineado con heading.web.md «El nivel del documento va con `as`».
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'recipes', clave: 'dsddHeading' }

// Etiqueta semántica por defecto de cada nivel. Con la prop `as` del componente se puede sobreescribir.
// subheader-2 → h5 (decisión F5 T2: el nivel es informativo en la jerarquía del documento; con `as` se ajusta por página).
const NIVEL_TAG = { 'header-1': 'h1', 'header-2': 'h2', 'header-3': 'h3', 'subheader-1': 'h4', 'subheader-2': 'h5' }

export function receta(c, ref) {
  const nivel = contrato(c, 'level'), color = contrato(c, 'color'), alinear = contrato(c, 'align')
  // Cada nivel: su textStyle tipográfico (typography.header.1 … typography.subheader.2). Los valores están alineados
  // con los tokens uno a uno: nivel.values[i] ↔ nivel.tokens[i].
  const level = {}
  for (let i = 0; i < nivel.values.length; i++) level[nivel.values[i]] = { textStyle: ref.texto(nivel.tokens[i]) }
  // Colores de texto: text.heading.default (sobre claro) y text.heading.inverse (sobre oscuro).
  const col = {}
  for (let i = 0; i < color.values.length; i++) col[color.values[i]] = { color: ref(color.tokens[i]) }
  // Alineación: sin tokens, puro CSS.
  const align = {}
  for (const v of alinear.values) align[v] = { textAlign: v }
  return {
    className: 'dsdd-heading',
    base: { margin: 0 },
    variants: { level, color: col, align },
    defaultVariants: { level: nivel.default, color: color.default, align: alinear.default },
  }
}

// Exporta la tabla de etiquetas para que DsHeading la importe sin hardcodear el mapeo.
export const exportar = () => [
  '// La etiqueta HTML por defecto de cada nivel del Heading (config.level). Con la prop `as` se puede sobreescribir por página.',
  `export const NIVEL_TAG_HEADING = ${JSON.stringify(NIVEL_TAG)}`,
]

export const tipos = (valores) => `export interface DsHeadingProps extends Omit<HTMLAttributes<HTMLHeadingElement>, 'children'> {
  /** config.level · el estilo tipográfico y la etiqueta semántica por defecto */ level?: ${valores('level')}
  /** config.color */ color?: ${valores('color')}
  /** config.align */ align?: ${valores('align')}
  /** data.text */ children?: ReactNode
  /** Solo en web: sobreescribe la etiqueta semántica (h1-h6) manteniendo el estilo visual del nivel */ as?: ElementType
  /** componentId */ 'data-testid'?: string
}
export declare const DsHeading: ForwardRefExoticComponent<DsHeadingProps & RefAttributes<HTMLHeadingElement>>
`
