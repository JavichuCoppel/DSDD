// ============================================================
// piezas/button.mjs — El Button del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5; pieza propia desde la tanda T0)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts; `valores(campo)` da la unión de un enum del contrato).
// ============================================================

import { contrato, colores, botonComun, HOVER, PULSADO, APAGADO, CARGANDO } from '../recetas.mjs'

export const tema = { tipo: 'recipes', clave: 'button' }

export function receta(c, ref) {
  const id = 'button', variante = contrato(c, 'variant'), talla = contrato(c, 'size')
  const variant = {}
  for (const v of variante.values) {
    const g = variante.tokenGroups[v]
    variant[v] = {
      ...colores(ref, g, 'default'), outlineColor: ref(`${g}.focus-ring`),
      [HOVER]: colores(ref, g, 'hover'), [PULSADO]: colores(ref, g, 'active'), [APAGADO]: colores(ref, g, 'disabled'),
      [CARGANDO]: colores(ref, g, 'default'),
    }
  }
  const size = {}
  for (const s of talla.values) {
    const p = `${id}.size.${s}`, icono = ref(`${p}.icon-size`)
    // El alto es mínimo, no fijo: con la letra al 200 % el texto baja de línea y el botón crece (button.web.md, «Área táctil y texto»)
    size[s] = { minHeight: ref(`${p}.height`), paddingInline: ref(`${p}.padding-horizontal`), gap: ref(`${p}.gap`), fontSize: ref(`${p}.font-size`),
      '& svg': { width: icono, height: icono } }
  }
  return { className: 'dsdd-button', base: botonComun(ref, id), variants: { variant, size },
    defaultVariants: { variant: variante.default, size: talla.default } }
}

export const tipos = (valores) => `export interface DsButtonProps extends Nativos {
  /** config.variant */ variant?: ${valores('variant')}
  /** config.size */ size?: ${valores('size')}
  /** data.label y, antes y después, data.startIcon y data.endIcon */ children?: ReactNode
  /** state.loading */ loading?: boolean
  /** data.loadingText */ loadingText?: ReactNode
  /** state.disabled */ disabled?: boolean
  /** events.onPress */ onClick?: MouseEventHandler<HTMLButtonElement>
  /** accessibility.label: el nombre accesible cuando tiene que ser distinto de data.label */ 'aria-label'?: string
  /** accessibility.hint: una pista que no está en pantalla, enlazada con aria-describedby */ hint?: string
  /** Solo en web: lado del indicador de carga */ spinnerPlacement?: 'start' | 'end'
  /** Solo en web: aplica el estilo a un hijo (un enlace) */ asChild?: boolean
  /** componentId */ 'data-testid'?: string
}
export declare const DsButton: ForwardRefExoticComponent<DsButtonProps & RefAttributes<HTMLButtonElement>>
`
