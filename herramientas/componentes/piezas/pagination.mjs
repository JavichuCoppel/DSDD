// ============================================================
// piezas/pagination.mjs — El Pagination del DSDD y su número (PaginationItem, partOf: pagination): su receta de Chakra y sus tipos
// (CDS-T116 F5, tanda T4)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema`, `receta(c, ref)` (del contrato y los tokens) y `tipos(valores)`.
//
// El número de página (pagination-item) no tiene pieza propia: es el slot `item` de esta receta, y sus props, DsPaginationItemProps.
// Las flechas son el DsIconButton tertiary-neutral de la talla del Pagination (regla 31): no llevan tokens aquí, los pone su receta.
// ============================================================

import fs from 'node:fs'
import { contrato as campo } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddPagination' }

export function receta(c, ref) {
  const id = 'pagination', it = 'pagination-item'
  const variante = campo(c, 'variant'), talla = campo(c, 'size'), ancho = campo(c, 'fullWidth')
  // Las tallas del número salen de su propio contrato: si un día difieren de las del Pagination, la compilación lo dice
  const ci = JSON.parse(fs.readFileSync(new URL('../../../fuente/componentes/pagination-item/pagination-item.contrato.json', import.meta.url), 'utf8'))
  const tallaItem = campo(ci, 'size')
  if (tallaItem.values.join('|') !== talla.values.join('|')) throw new Error('pagination: las tallas del Pagination y del PaginationItem no coinciden')

  const pinta = (sit, estado) => ({
    bg: ref(`${it}.${sit}.bg.${estado}`), color: ref(`${it}.${sit}.text.${estado}`), borderColor: ref(`${it}.${sit}.border.${estado}`),
  })
  const ACTUAL = '&[aria-current=page]'
  const APAGADO = '&:is(:disabled, [aria-disabled=true], [data-disabled])'
  const HOVER = '&:is(:hover, [data-hover]):not(:disabled, [aria-disabled=true], [data-disabled])'
  const PULSADO = '&:is(:active, [data-active]):not(:disabled, [aria-disabled=true], [data-disabled])'

  const size = {}
  for (const s of talla.values) {
    size[s] = {
      list: { fontSize: ref(`${id}.size.${s}.font-size`) },
      item: {
        minWidth: ref(`${it}.size.${s}.min-width`), height: ref(`${it}.size.${s}.height`),
        paddingInline: ref(`${it}.size.${s}.padding-horizontal`), fontSize: ref(`${it}.size.${s}.font-size`),
      },
      // La elipsis ocupa lo que un número
      ellipsis: { minWidth: ref(`${it}.size.${s}.min-width`), height: ref(`${it}.size.${s}.height`) },
      pageText: { fontSize: ref(`${id}.size.${s}.font-size`) },
    }
  }
  const variant = {}
  for (const v of variante.values) variant[v] = {}

  return {
    className: 'dsdd-pagination',
    slots: ['root', 'list', 'cell', 'item', 'ellipsis', 'pageText'],
    base: {
      root: { display: 'block', maxWidth: '100%' },
      list: {
        display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: ref(`${id}.gap`), listStyle: 'none', margin: 0, padding: 0,
        fontFamily: ref(`${id}.font-family`), fontWeight: ref(`${id}.font-weight`), lineHeight: ref(`${id}.line-height`),
      },
      cell: { display: 'flex', alignItems: 'center', margin: 0, padding: 0 },
      item: {
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', margin: 0,
        fontFamily: ref(`${it}.font-family`), fontWeight: ref(`${it}.font-weight`), lineHeight: ref(`${it}.line-height`),
        borderRadius: ref(`${it}.radius`), borderWidth: ref(`${it}.border-width`), borderStyle: 'solid',
        cursor: 'pointer', appearance: 'none', userSelect: 'none', textDecoration: 'none', whiteSpace: 'nowrap', outline: 'none',
        fontVariantNumeric: 'tabular-nums',
        transitionProperty: 'background-color, color, border-color', transitionDuration: ref(`${it}.transition-duration`),
        transitionTimingFunction: ref(`${it}.transition-easing`),
        '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
        ...pinta('unselected', 'default'),
        [HOVER]: pinta('unselected', 'hover'),
        [PULSADO]: pinta('unselected', 'active'),
        [APAGADO]: { ...pinta('unselected', 'disabled'), cursor: 'not-allowed' },
        [ACTUAL]: { ...pinta('selected', 'default'), fontWeight: ref(`${it}.selected-font-weight`) },
        [`${ACTUAL}${HOVER.slice(1)}`]: pinta('selected', 'hover'),
        [`${ACTUAL}${PULSADO.slice(1)}`]: pinta('selected', 'active'),
        [`${ACTUAL}${APAGADO.slice(1)}`]: pinta('selected', 'disabled'),
        _focusVisible: {
          outlineStyle: 'solid', outlineWidth: ref(`${it}.focus-ring.width`), outlineOffset: ref(`${it}.focus-ring.offset`),
          outlineColor: ref(`${it}.unselected.focus-ring`),
        },
        [`${ACTUAL}:focus-visible`]: { outlineColor: ref(`${it}.selected.focus-ring`) },
      },
      ellipsis: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: ref(`${id}.ellipsis.text.default`), userSelect: 'none' },
      pageText: { color: ref(`${id}.current-page.text.default`), whiteSpace: 'nowrap' },
    },
    variants: {
      variant,
      size,
      // config.fullWidth: la anterior al inicio, la siguiente al final y las páginas centradas entre las dos (los márgenes automáticos
      // de las flechas se reparten el sitio que sobra a partes iguales)
      fullWidth: {
        true: { root: { width: '100%' }, list: { width: '100%', '& > [data-dsdd-pagination-prev]': { marginInlineEnd: 'auto' }, '& > [data-dsdd-pagination-next]': { marginInlineStart: 'auto' } } },
        false: { root: { width: 'fit-content' } },
      },
    },
    defaultVariants: { variant: variante.default, size: talla.default, fullWidth: ancho.default },
  }
}

export function tipos(valores) {
  return `export interface DsPaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'onChange'> {
  /** data.totalPages: cuántas páginas hay, un entero; con 1 o menos no se pinta nada */ totalPages: number
  /** bindings.page: la página que se ve (modo controlado), de 1 a la última; fuera de ese rango se lleva al más cercano */ page?: number
  /** Solo en web: la página del principio sin controlarla; sin ella, la 1 */ defaultPage?: number
  /** events.onPageChange: se llama con la página nueva; no al pulsar la actual ni una flecha deshabilitada */ onPageChange?: (pagina: number) => void
  /** config.variant */ variant?: ${valores('variant')}
  /** config.size: el alto de los números y de las flechas */ size?: ${valores('size')}
  /** config.siblingCount: páginas a cada lado de la actual en numbered; un entero de 0 en adelante */ siblingCount?: number
  /** config.fullWidth: ocupa el ancho de su contenedor */ fullWidth?: boolean
  /** accessibility.label: nombre accesible de la región de navegación; por defecto «Paginación» */ 'aria-label'?: string
  /** Solo en web: la dirección de cada página; con ella, cada número y cada flecha es un enlace */ getHref?: (pagina: number) => string
  /** Solo en web: lo que quien lo usa pone en el número de una página (su componentId, su nombre accesible, deshabilitarlo) */ getItemProps?: (pagina: number) => DsPaginationItemProps | undefined
  /** componentId */ 'data-testid'?: string
}
export interface DsPaginationItemProps {
  /** componentId */ 'data-testid'?: string
  /** accessibility.label: nombre accesible del número; por defecto «Página» y el número */ 'aria-label'?: string
  /** state.disabled: no se puede pulsar, por ejemplo mientras carga la página pedida */ disabled?: boolean
}
export declare const DsPagination: ForwardRefExoticComponent<DsPaginationProps & RefAttributes<HTMLElement>> & {
  /** Un número de página (pagination-item, partOf: pagination). Lo pinta el Pagination, con su data.page, su config.size y su
   * state.selected; quien lo usa le pasa sus props con getItemProps. */
  Item: ForwardRefExoticComponent<DsPaginationItemProps & { page: number } & RefAttributes<HTMLElement>>
}`
}
