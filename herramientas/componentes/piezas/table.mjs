// ============================================================
// piezas/table.mjs — La Table del DSDD, su cabecera de columna (TableHeaderCell) y su fila (TableRow), las dos partOf: table: su
// receta de Chakra y sus tipos (CDS-T116 F5, tanda T5)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts).
//
// Los hijos no tienen pieza propia: sus partes son slots de esta receta y sus props, DsTableHeaderCellProps y DsTableRowProps. Las
// partes que son otro componente (la casilla, el Pagination, el Skeleton, el Link y las acciones) no llevan tokens aquí: los pone su
// propia receta (regla 31).
// La vista del teléfono (config.mobileLayout) va con la condición `smDown` de Chakra, que sale del breakpoint.sm del tema.
// ============================================================

import fs from 'node:fs'
import { contrato as campo } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddTable' }

const leer = (id) => JSON.parse(fs.readFileSync(new URL(`../../../fuente/componentes/${id}/${id}.contrato.json`, import.meta.url), 'utf8'))

export function receta(c, ref) {
  const id = 'table', hc = 'table-header-cell', tr = 'table-row'
  const size = campo(c, 'size'), layout = campo(c, 'mobileLayout')
  for (const h of ['table-header-cell', 'table-row']) {
    if (campo(leer(h), 'size').values.join('|') !== size.values.join('|')) throw new Error(`table y ${h} no tienen los mismos tamaños`)
  }
  const trans = (t) => ({ transitionDuration: ref(`${t}.transition-duration`), transitionTimingFunction: ref(`${t}.transition-easing`) })
  // La fila en una situación (default, striped o selected): fondo, texto y la línea de debajo (en sus celdas)
  const fila = (sit, estado = 'default') => ({ bg: ref(`${tr}.${sit}.bg.${estado}`), color: ref(`${tr}.${sit}.text.${estado}`), '& > td, & > th': { borderBottomColor: ref(`${tr}.${sit}.border.${estado}`) } })
  const cab = (estado) => ({ bg: ref(`${hc}.bg.${estado}`), color: ref(`${hc}.text.${estado}`), borderColor: ref(`${hc}.border.${estado}`), '& [data-dsdd-table-sort-icon]': { color: ref(`${hc}.icon.${estado}`) } })
  const VIVO = ':not(:disabled, [data-disabled])'
  // Solo para el lector de pantalla: fuera de la vista, sin dejar de existir
  const oculto = { position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', borderWidth: 0 }
  return {
    className: 'dsdd-table',
    slots: ['root', 'scroll', 'table', 'caption', 'title', 'description', 'headerCell', 'sortButton', 'sortIcon', 'row', 'cell', 'selectCell',
      'main', 'secondary', 'check', 'actions', 'empty', 'footer', 'range', 'oculto'],
    base: {
      root: {
        display: 'flex', flexDirection: 'column', gap: ref(`${id}.gap`), width: '100%', minWidth: 0,
        fontFamily: ref(`${id}.font-family`), fontWeight: ref(`${id}.font-weight`), lineHeight: ref(`${id}.line-height`),
      },
      scroll: { width: '100%', minWidth: 0, outline: 'none', _focusVisible: { outlineStyle: 'solid', outlineWidth: ref(`${hc}.focus-ring-width`), outlineColor: ref(`${hc}.focus-ring`) } },
      table: { width: '100%', borderCollapse: 'separate', borderSpacing: 0, bg: ref(`${id}.bg.default`), textAlign: 'start' },
      // El título y la descripción, arriba y alineados al inicio: <caption> con caption-side top
      caption: { captionSide: 'top', textAlign: 'start', paddingBottom: ref(`${id}.gap`) },
      title: { display: 'block', fontSize: ref(`${id}.caption.font-size`), fontWeight: ref(`${id}.caption.font-weight`), color: ref(`${id}.caption.text.default`) },
      description: { display: 'block', marginTop: ref(`${id}.caption.gap`), fontSize: ref(`${id}.description.font-size`), fontWeight: ref(`${id}.font-weight`), color: ref(`${id}.description.text.default`) },
      // La cabecera de columna (table-header-cell): texto en seminegrita sobre su fondo, con la línea de la cabecera debajo
      headerCell: {
        ...cab('default'), fontFamily: ref(`${hc}.font-family`), fontWeight: ref(`${hc}.font-weight`), lineHeight: ref(`${hc}.line-height`),
        textAlign: 'start', verticalAlign: 'middle', paddingBlock: 0, borderBottomStyle: 'solid', borderBottomWidth: ref(`${id}.header.border-width`),
        borderBottomColor: ref(`${id}.header.border.default`), borderRadius: ref(`${hc}.radius`),
        '&[data-align=end]': { textAlign: 'end' },
        // La que ordena: el botón ocupa toda la celda, así que el relleno es suyo
        '&[data-sortable]': { paddingInline: '0 !important' },
        '[data-sticky] &': { position: 'sticky', top: 0, zIndex: ref(`${id}.header.layer`) },
      },
      sortButton: {
        display: 'flex', alignItems: 'center', gap: ref(`${hc}.gap`), width: '100%', height: '100%', margin: 0, borderWidth: 0,
        font: 'inherit', textAlign: 'inherit', cursor: 'pointer', appearance: 'none', outline: 'none',
        transitionProperty: 'background-color, color', ...trans(hc), '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
        ...cab('default'),
        '[data-align=end] > &': { justifyContent: 'flex-end' },
        [`&:is(:hover, [data-hover])${VIVO}`]: cab('hover'),
        [`&:is(:active, [data-active])${VIVO}`]: cab('active'),
        '&:is(:disabled, [data-disabled])': { ...cab('disabled'), cursor: 'not-allowed' },
        _focusVisible: { outlineStyle: 'solid', outlineWidth: ref(`${hc}.focus-ring-width`), outlineColor: ref(`${hc}.focus-ring`), outlineOffset: ref(`${hc}.focus-ring-offset`) },
      },
      sortIcon: { display: 'inline-flex', flexShrink: 0, '& svg': { width: '100%', height: '100%' } },
      // La fila (table-row): su línea debajo, en cada celda. El cursor solo la resalta sin bandas y sin seleccionar
      row: {
        ...fila('default'), transitionProperty: 'background-color', ...trans(tr), '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
        '[data-dsdd-table]:not([data-striped]) &:is(:hover, [data-hover]):not([data-selected], [data-dsdd-table-empty-row])': fila('default', 'hover'),
        '&[data-selected]': fila('selected'),
        // La franja de la seleccionada: una sombra interior en su borde de inicio, para no mover el contenido
        '&[data-selected] > :first-child': { boxShadow: `inset ${ref(`${tr}.indicator-width`)} 0 0 0 ${ref(`${tr}.indicator.default`)}` },
      },
      cell: {
        fontFamily: ref(`${tr}.font-family`), fontWeight: ref(`${tr}.font-weight`), lineHeight: ref(`${tr}.line-height`), color: 'inherit',
        textAlign: 'start', verticalAlign: 'top', borderBottomStyle: 'solid', borderBottomWidth: ref(`${tr}.border-width`),
        '&[data-align=end]': { textAlign: 'end', fontVariantNumeric: 'tabular-nums' },
        '&[data-compact]': { whiteSpace: 'nowrap' },
        // La cabecera de fila (config.rowHeader): su dato en seminegrita
        '&[scope=row]': { fontWeight: ref(`${tr}.emphasis-font-weight`) },
        // CDS-T76: la celda de acciones usa su propio relleno vertical (tabla-row.actions.padding-vertical)
        '&[data-con-acciones]': { paddingBlock: ref(`${tr}.actions.padding-vertical`) },
      },
      selectCell: { width: '1%', verticalAlign: 'middle' },
      // Una celda combinada: el dato principal en seminegrita y el secundario debajo, más pequeño
      main: { display: 'block', fontWeight: ref(`${tr}.emphasis-font-weight`) },
      secondary: { display: 'block', marginTop: ref(`${tr}.description-gap`), color: ref(`${tr}.description.text.default`) },
      // Una celda de sí o no: ✓ incluido o ✗ excluido, con su texto oculto a la vista
      check: { display: 'inline-flex', verticalAlign: 'middle', '&[data-incluido]': { color: ref(`${tr}.included.icon.default`) }, '&[data-excluido]': { color: ref(`${tr}.excluded.icon.default`) }, '& svg': { width: '100%', height: '100%' } },
      actions: { display: 'inline-flex', gap: ref(`${hc}.gap`), verticalAlign: 'middle' },
      empty: { textAlign: 'center !important', paddingBlock: `${ref(`${id}.empty-message.padding-vertical`)} !important`, fontSize: ref(`${id}.empty-message.font-size`), color: ref(`${id}.empty-message.text.default`) },
      footer: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: ref(`${id}.footer.gap`) },
      range: { fontSize: ref(`${id}.range.font-size`), color: ref(`${id}.range.text.default`), fontVariantNumeric: 'tabular-nums' },
      oculto,
    },
    variants: {
      size: Object.fromEntries(size.values.map((s) => {
        const px = ref(`${id}.size.${s}.padding-horizontal`), compacto = ref(`${id}.size.${s}.padding-horizontal-compact`)
        return [s, {
          headerCell: { height: ref(`${hc}.size.${s}.height`), fontSize: ref(`${hc}.size.${s}.font-size`), paddingInline: px, '&[data-compact]': { paddingInline: compacto } },
          sortButton: { minHeight: ref(`${hc}.size.${s}.height`), paddingInline: px, '[data-compact] > &': { paddingInline: compacto } },
          sortIcon: { width: ref(`${hc}.size.${s}.icon-size`), height: ref(`${hc}.size.${s}.icon-size`) },
          row: { height: ref(`${tr}.size.${s}.height`) },
          cell: { fontSize: ref(`${tr}.size.${s}.font-size`), paddingBlock: ref(`${tr}.size.${s}.padding-vertical`), paddingInline: px, '&[data-compact]': { paddingInline: compacto } },
          secondary: { fontSize: ref(`${tr}.size.${s}.secondary-font-size`) },
          check: { width: ref(`${tr}.size.${s}.icon-size`), height: ref(`${tr}.size.${s}.icon-size`) },
        }]
      })),
      // config.striped: una fila de cada dos con table-row.striped, sin cambiar con el cursor
      striped: {
        true: { row: { '&:nth-of-type(even):not([data-selected])': fila('striped') } },
        false: {},
      },
      // config.mobileLayout, por debajo del breakpoint sm
      mobileLayout: {
        // Cada registro, un bloque de pares cabecera–valor (la técnica de la tabla apilada de USWDS). La cabecera queda como una franja
        // con lo que se pulsa (seleccionar todo y las columnas que ordenan); las demás cabeceras, solo para el lector de pantalla
        stacked: {
          table: { smDown: { display: 'block', '& > thead, & > tbody, & > tbody > tr, & > thead > tr': { display: 'block' } } },
          headerCell: { smDown: { display: 'inline-block', height: 'auto', borderBottomWidth: 0, '&:not([data-sortable], [data-dsdd-table-select-all])': oculto } },
          row: { smDown: { display: 'flex !important', flexDirection: 'column', gap: ref(`${id}.stacked.gap`), padding: ref(`${id}.stacked.padding`), height: 'auto', borderBottomStyle: 'solid', borderBottomWidth: ref(`${tr}.border-width`), borderBottomColor: ref(`${tr}.default.border.default`) } },
          cell: {
            smDown: {
              display: 'flex', flexDirection: 'column', gap: ref(`${id}.stacked.pair-gap`), padding: '0 !important', borderBottomWidth: 0, textAlign: 'start !important',
              '&[data-label]::before': { content: 'attr(data-label)', color: ref(`${id}.stacked.label.text.default`), fontWeight: ref(`${tr}.font-weight`) },
            },
          },
          empty: { smDown: { display: 'block' } },
        },
        // Desplazamiento a lo ancho con la primera columna fija
        scroll: {
          scroll: { overflowX: 'auto' },
          table: { smDown: { width: 'max-content', minWidth: '100%' } },
          headerCell: { smDown: { '&:first-of-type': { position: 'sticky', left: 0, zIndex: ref(`${id}.header.layer`) } } },
          cell: { smDown: { '&:first-child': { position: 'sticky', left: 0, bg: ref(`${id}.bg.default`) } } },
        },
      },
    },
    defaultVariants: { size: size.default, striped: campo(c, 'striped').default, mobileLayout: layout.default },
  }
}

export function tipos(valores) {
  const al = campo(leer('table-header-cell'), 'align').values.map((v) => JSON.stringify(v)).join(' | ')
  return `export interface DsTableProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'title'> {
  /** data.title: el título de la tabla (su caption), que es su nombre accesible */ title: string
  /** data.description: una frase bajo el título */ description?: string
  /** data.emptyMessage: el mensaje de la tabla sin filas */ emptyMessage?: string
  /** data.totalRows: cuántos registros hay en total; con config.pageSize da el rango y el total de páginas */ totalRows?: number
  /** config.size: lo toman las cabeceras, las filas, las casillas, las acciones y el Pagination */ size?: ${valores('size')}
  /** config.selectionMode: con multiple, una casilla por fila y la de seleccionar todo */ selectionMode?: ${valores('selectionMode')}
  /** config.mobileLayout: cómo se ve por debajo del breakpoint sm */ mobileLayout?: ${valores('mobileLayout')}
  /** config.pageSize: filas por página, con config.showPagination */ pageSize?: number
  /** config.stickyHeader: la cabecera se queda fija arriba al desplazar */ stickyHeader?: boolean
  /** config.rowHeader: la primera celda de cada fila es su cabecera (th scope="row") */ rowHeader?: boolean
  /** config.striped: bandas, una fila de cada dos */ striped?: boolean
  /** config.showPagination: el pie con el rango y el Pagination */ showPagination?: boolean
  /** state.loading: filas de Skeleton, la tabla ocupada y nada responde */ loading?: boolean
  /** bindings.sortColumn: la columna por la que se ordena (su column); vacío, sin ordenar (modo controlado) */ sortColumn?: string
  /** Solo en web: la columna ordenada al empezar, sin controlarla */ defaultSortColumn?: string
  /** bindings.sortDirection: el sentido del orden (modo controlado) */ sortDirection?: 'ascending' | 'descending'
  /** Solo en web: el sentido al empezar, sin controlarlo */ defaultSortDirection?: 'ascending' | 'descending'
  /** bindings.selectedRows: los value de las filas marcadas (modo controlado) */ selectedRows?: string[]
  /** Solo en web: las filas marcadas al empezar, sin controlarlas */ defaultSelectedRows?: string[]
  /** bindings.page: la página que se ve, de 1 al total (modo controlado) */ page?: number
  /** Solo en web: la página al empezar, sin controlarla */ defaultPage?: number
  /** events.onSortColumnChange: se llama con la column nueva al ordenar por otra */ onSortColumnChange?: (columna: string) => void
  /** events.onSortDirectionChange: se llama con el sentido nuevo cuando cambia */ onSortDirectionChange?: (sentido: 'ascending' | 'descending') => void
  /** events.onSelectionChange: se llama con la lista nueva de value marcados */ onSelectionChange?: (valores: string[]) => void
  /** events.onPageChange: se llama con la página nueva al cambiarla en el Pagination del pie */ onPageChange?: (pagina: number) => void
  /** Solo en web: el nombre accesible de la casilla de seleccionar todo */ selectAllLabel?: string
  /** Solo en web: las columnas (DsTable.HeaderCell) y, detrás, las filas (DsTable.Row) */ children: ReactNode
  /** componentId */ 'data-testid'?: string
}
export interface DsTableHeaderCellProps extends Omit<HTMLAttributes<HTMLTableCellElement>, 'children'> {
  /** Solo en web: el identificador de la columna, el que guarda bindings.sortColumn de la Table */ column: string
  /** data.label: el título de la columna */ label: string
  /** config.align: alineación de la columna entera, cabecera y celdas */ align?: ${al}
  /** config.sortable: la celda es un botón que ordena */ sortable?: boolean
  /** config.compact: relleno lateral reducido y sin partir el dato */ compact?: boolean
  /** state.disabled: no se puede ordenar */ disabled?: boolean
  /** accessibility.label: el nombre completo de la columna cuando label va abreviado */ 'aria-label'?: string
  /** componentId */ 'data-testid'?: string
}
export interface DsTableRowProps extends Omit<HTMLAttributes<HTMLTableRowElement>, 'children'> {
  /** data.value: el identificador del registro; es lo que guarda bindings.selectedRows de la Table */ value: string
  /** accessibility.selectionLabel: el nombre accesible de su casilla («Seleccionar pedido 1042») */ selectionLabel?: string
  /** Solo en web: sus celdas, como DsTable.Cell, en el orden de las columnas */ children: ReactNode
  /** componentId */ 'data-testid'?: string
}
export interface DsTableAction {
  /** Solo en web: el nombre accesible de la acción */ label: string
  /** Solo en web: su icono */ icon: ReactNode
  /** Solo en web: al pulsarla */ onPress?: () => void
}
export interface DsTableCellProps extends Omit<HTMLAttributes<HTMLTableCellElement>, 'children'> {
  /** Solo en web: el dato de la celda (cell) */ children?: ReactNode
  /** Solo en web: el dato secundario de una celda combinada, debajo del principal (description) */ description?: ReactNode
  /** Solo en web: una celda de sí o no, con ✓ o ✗ y su texto oculto (icon) */ included?: boolean
  /** Solo en web: el texto oculto del ✓ («Incluido») */ includedLabel?: string
  /** Solo en web: el texto oculto del ✗ («No incluido») */ excludedLabel?: string
  /** Solo en web: el dato es un DsLink md hacia esta dirección (link) */ href?: string
  /** Solo en web: al pulsar el DsLink, con su dirección */ onLinkPress?: (href: string) => void
  /** Solo en web: hasta tres acciones, cada una un DsIconButton tertiary-neutral del tamaño de la tabla (actions) */ actions?: DsTableAction[]
}
export declare const DsTable: ForwardRefExoticComponent<DsTableProps & RefAttributes<HTMLDivElement>> & {
  /** Una cabecera de columna (table-header-cell, partOf: table). Hijo directo de DsTable, antes de las filas. Su tamaño (config.size) y
   *  su orden (state.sort) los pone la Table. */
  HeaderCell: ForwardRefExoticComponent<DsTableHeaderCellProps & RefAttributes<HTMLTableCellElement>>
  /** Una fila (table-row, partOf: table). Hijo directo de DsTable. Su tamaño, sus bandas (config.striped), su casilla
   *  (config.selectable), su cabecera de fila (config.rowHeader) y si está seleccionada (state.selected) los pone la Table. */
  Row: ForwardRefExoticComponent<DsTableRowProps & RefAttributes<HTMLTableRowElement>>
  /** Solo en web: una celda de una fila. */
  Cell: ForwardRefExoticComponent<DsTableCellProps & RefAttributes<HTMLTableCellElement>>
}`
}
