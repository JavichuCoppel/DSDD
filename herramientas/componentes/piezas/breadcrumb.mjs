// ============================================================
// piezas/breadcrumb.mjs — El Breadcrumb del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T4)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema`, `receta(c, ref)` y `tipos(valores)`.
//
// Los niveles superiores (la parte `links`) son DsLink del mismo tamaño (regla 31 de /dsdd): esta receta no tiene tokens para ellos.
// Solo pinta lo propio del Breadcrumb: la fila, los separadores y la página actual.
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddBreadcrumb' }

export function receta(c, ref) {
  const id = 'breadcrumb', talla = contrato(c, 'size')
  const size = {}
  for (const s of talla.values) {
    const lado = ref(`${id}.size.${s}.separator-size`)
    size[s] = { separator: { '& svg': { width: lado, height: lado } }, current: { fontSize: ref(`${id}.size.${s}.font-size`) } }
  }
  const nada = ref('spacing.none')
  return {
    className: 'dsdd-breadcrumb',
    slots: ['root', 'list', 'item', 'separator', 'current'],
    base: {
      root: { display: 'block', fontFamily: ref(`${id}.font-family`), lineHeight: ref(`${id}.line-height`) },
      // La fila pasa a la línea siguiente si no cabe, sin partir un nivel en dos (breadcrumb.web.md, «Área táctil y texto»)
      list: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: ref(`${id}.gap`), listStyle: 'none', margin: nada, padding: nada },
      item: { display: 'inline-flex', alignItems: 'center', whiteSpace: 'nowrap' },
      separator: { display: 'inline-flex', alignItems: 'center', color: ref(`${id}.separator.icon.default`), '& svg': { flexShrink: 0 } },
      current: {
        color: ref(`${id}.current.text.default`), fontFamily: ref(`${id}.font-family`), fontWeight: ref(`${id}.font-weight`),
        lineHeight: ref(`${id}.line-height`), textDecoration: 'none',
      },
    },
    variants: { size },
    defaultVariants: { size: talla.default },
  }
}

export const tipos = (valores) => `export interface DsBreadcrumbLevel {
  /** El nombre del nivel: el mismo que el título de la página a la que lleva */ label: string
  /** Su destino */ href: string
}
export interface DsBreadcrumbProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** Solo en web: los niveles superiores (la parte links), de la portada a la página madre; cada uno se pinta con DsLink */ items: DsBreadcrumbLevel[]
  /** data.currentLabel: la página actual, al final, sin enlace y con aria-current */ currentLabel: string
  /** config.size: también el de cada DsLink */ size?: ${valores('size')}
  /** accessibility.label: el nombre de la región de navegación */ 'aria-label'?: string
  /** Solo en web: al pulsar un nivel, con su destino y el evento, para navegar con un enrutador */ onLinkPress?: (href: string, evento: Parameters<MouseEventHandler<HTMLAnchorElement>>[0]) => void
  /** componentId */ 'data-testid'?: string
}
export declare const DsBreadcrumb: ForwardRefExoticComponent<DsBreadcrumbProps & RefAttributes<HTMLElement>>
`
