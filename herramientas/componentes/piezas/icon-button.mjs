// ============================================================
// piezas/icon-button.mjs — El IconButton del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5; pieza propia desde la tanda T0)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts; `valores(campo)` da la unión de un enum del contrato).
// ============================================================

import { contrato, colores, botonComun, HOVER, PULSADO, APAGADO, CARGANDO } from '../recetas.mjs'

export const tema = { tipo: 'recipes', clave: 'dsddIconButton' }

export function receta(c, ref) {
  const id = 'icon-button', variante = contrato(c, 'variant'), talla = contrato(c, 'size')
  // Las variantes que se pueden activar son las que tienen tokens `selected` (el contrato lo dice en prosa: «Solo en tertiary-neutral
  // y elevated»; la comprobación de cobertura cruza las dos cosas)
  const conmutables = receta.conmutables = variante.values.filter((v) => ref.existe(`${variante.tokenGroups[v]}.selected.bg.default`))
  const variant = {}
  for (const v of variante.values) {
    const g = variante.tokenGroups[v]
    const r = {
      ...colores(ref, g, 'default', 'icon'), outlineColor: ref(`${g}.focus-ring`),
      [HOVER]: colores(ref, g, 'hover', 'icon'), [PULSADO]: colores(ref, g, 'active', 'icon'), [APAGADO]: colores(ref, g, 'disabled', 'icon'),
      [CARGANDO]: colores(ref, g, 'default', 'icon'),
    }
    // Activado (config.toggleable): solo las variantes que el contrato permite, que son las que tienen tokens `selected`
    if (conmutables.includes(v)) {
      const s = `${g}.selected`
      r['&[aria-pressed=true]'] = { bg: ref(`${s}.bg.default`), color: ref(`${s}.icon.default`), borderColor: ref(`${s}.border.default`) }
      r[`&[aria-pressed=true]${HOVER.slice(1)}`] = { bg: ref(`${s}.bg.hover`), color: ref(`${s}.icon.hover`) }
      r[`&[aria-pressed=true]${PULSADO.slice(1)}`] = { bg: ref(`${s}.bg.active`), color: ref(`${s}.icon.active`) }
    }
    // elevated va sobre una imagen: sombra y sin borde; con colores forzados la sombra desaparece y queda el contorno (icon-button.web.md)
    if (v === 'elevated') r.boxShadow = ref(`${g}.shadow`)
    variant[v] = r
  }
  const size = {}
  for (const s of talla.values) {
    const p = `${id}.size.${s}`, lado = ref(`${p}.height`), icono = ref(`${p}.icon-size`)
    size[s] = { width: lado, height: lado, '& svg': { width: icono, height: icono } }
  }
  return { className: 'dsdd-icon-button', base: { ...botonComun(ref, id, false), padding: 0 }, variants: { variant, size },
    defaultVariants: { variant: variante.default, size: talla.default } }
}

// Lo que esta pieza añade a generado/componentes/recetas.mjs: las variantes que se pueden activar
export const exportar = () => [
  '// Las variantes del IconButton que se pueden activar (config.toggleable): las que tienen tokens `selected`',
  `export const CONMUTABLES = ${JSON.stringify(receta.conmutables)}`,
]

export const tipos = (valores) => `export interface DsIconButtonProps extends Omit<Nativos, 'aria-label'> {
  /** data.label: el nombre accesible y el texto del Tooltip. Obligatorio. */ 'aria-label': string
  /** data.icon */ children: ReactNode
  /** data.selectedIcon: el icono mientras está activado */ selectedIcon?: ReactNode
  /** config.variant */ variant?: ${valores('variant')}
  /** config.size */ size?: ${valores('size')}
  /** config.toggleable: solo en ${receta.conmutables.join(' y ')} */ toggleable?: boolean
  /** bindings.selected */ selected?: boolean
  /** events.onPress */ onClick?: MouseEventHandler<HTMLButtonElement>
  /** events.onSelectedChange */ onSelectedChange?: (seleccionado: boolean) => void
  /** accessibility.hint: una pista que no está en pantalla, enlazada con aria-describedby */ hint?: string
  /** state.loading */ loading?: boolean
  /** state.disabled */ disabled?: boolean
  /** Solo en web: el Tooltip con data.label al pasar el cursor y con el teclado */ tooltip?: boolean
  /** componentId */ 'data-testid'?: string
}
export declare const DsIconButton: ForwardRefExoticComponent<DsIconButtonProps & RefAttributes<HTMLButtonElement>>
`
