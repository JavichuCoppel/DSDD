// ============================================================
// piezas/divider.mjs — El Divider del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T5)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts; `valores(campo)` da la unión de un enum del contrato).
//
// La línea es el borde del propio Separator de Chakra (un span con role="separator"): el de arriba en horizontal y el del inicio en
// vertical, con el grosor divider.border-width y el color de su variante. El margen de config.inset va en propiedades lógicas, para que
// «start» quede a la derecha en un idioma que se lee de derecha a izquierda.
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'recipes', clave: 'dsddDivider' }

export function receta(c, ref) {
  const id = 'divider', variante = contrato(c, 'variant'), orientacion = contrato(c, 'orientation'), sangria = contrato(c, 'inset')
  const grosor = ref(`${id}.border-width`), margen = ref(`${id}.inset`)
  // Cada énfasis: el color de su grupo (config.variant.tokenGroups)
  const variant = {}
  for (const v of variante.values) variant[v] = { borderColor: ref(`${variante.tokenGroups[v]}.border.default`) }
  // Horizontal: a lo ancho de su contenedor, con la línea arriba. Vertical: el alto de la fila (stretch), con la línea al inicio
  const orientation = {
    horizontal: { width: 'auto', height: 0, borderTopWidth: grosor },
    vertical: { width: 0, height: 'auto', alignSelf: 'stretch', borderInlineStartWidth: grosor },
  }
  // El margen, en el eje de la línea: none de borde a borde; start, al inicio; both, a los dos lados
  const inset = Object.fromEntries(sangria.values.map((v) => [v, {}]))
  const compoundVariants = []
  for (const o of orientacion.values) {
    const [inicio, fin] = o === 'horizontal' ? ['marginInlineStart', 'marginInlineEnd'] : ['marginBlockStart', 'marginBlockEnd']
    compoundVariants.push({ orientation: o, inset: 'start', css: { [inicio]: margen } })
    compoundVariants.push({ orientation: o, inset: 'both', css: { [inicio]: margen, [fin]: margen } })
  }
  return {
    className: 'dsdd-divider',
    // Sin margen exterior: lo pone el contenedor, con gap (divider.web.md, «Reglas de la plataforma»)
    base: { display: 'block', flexShrink: 0, margin: 0, borderWidth: 0, borderStyle: 'solid' },
    variants: { variant, orientation, inset },
    compoundVariants,
    defaultVariants: { variant: variante.default, orientation: orientacion.default, inset: sangria.default },
  }
}

export const tipos = (valores) => `export interface DsDividerProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** config.variant */ variant?: ${valores('variant')}
  /** config.orientation: en vertical lleva aria-orientation="vertical" y toma el alto de su fila */ orientation?: ${valores('orientation')}
  /** config.inset: el margen de la línea, con divider.inset */ inset?: ${valores('inset')}
  /** componentId */ 'data-testid'?: string
}
export declare const DsDivider: ForwardRefExoticComponent<DsDividerProps & RefAttributes<HTMLSpanElement>>
`
