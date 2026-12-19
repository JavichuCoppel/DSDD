// DsTable — la Table del DSDD en web (fuente/componentes/table + table-header-cell + table-row). Base: Table de Chakra UI v3 (Root,
// ScrollArea, Caption, Header, Body, Row, ColumnHeader y Cell), sin su receta: la del DS (piezas/table.mjs).
// - Marcado nativo: <table> con <caption> (data.title y data.description), <thead> con un <th scope="col"> por columna y <tbody>.
//   Nunca role="grid".
// - Las columnas son DsTable.HeaderCell y las filas DsTable.Row, hijos directos; cada fila lleva sus DsTable.Cell en el orden de las
//   columnas. La Table no ordena ni pagina los datos: los recibe ya ordenados y de la página que se ve, y avisa de lo que pide la persona.
// - bindings.sortColumn y sortDirection: `sortColumn`/`sortDirection` (controlados) o `defaultSortColumn`/`defaultSortDirection`. Pulsar
//   la columna ordenada invierte el sentido; pulsar otra la ordena en ascending (los dos eventos, cada uno cuando cambia lo suyo).
// - bindings.selectedRows: `selectedRows` o `defaultSelectedRows`, con config.selectionMode multiple. La casilla de cada fila y la de
//   seleccionar todo (las filas que se ven) SON el DsCheckbox del tamaño de la tabla, con la etiqueta oculta (regla 31).
// - bindings.page: `page` o `defaultPage`, con config.showPagination; el pie lleva el rango («1–20 de 240», que se anuncia) y el
//   DsPagination numbered del tamaño de la tabla, con el total de páginas de data.totalRows y config.pageSize.
// - state.loading: filas de DsSkeleton text en lugar de los datos, aria-busy en la tabla, y nada responde; al terminar se anuncia
//   cuántas filas hay, o el mensaje de vacía.
// - Las restricciones del contrato se avisan en la consola: showPagination sin totalRows (sin pie) y selectedRows sin multiple.
import React, { Children, createContext, forwardRef, isValidElement, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { chakra, Table, useSlotRecipe } from '@chakra-ui/react'
import { DsCheckbox } from './DsCheckbox.jsx'
import { DsSkeleton } from './DsSkeleton.jsx'
import { DsPagination } from './DsPagination.jsx'
import { DsLink } from './DsLink.jsx'
import { DsIconButton } from './DsIconButton.jsx'
import { Icono } from './iconos.jsx'

const avisar = (msg) => { if (typeof console !== 'undefined') console.warn(`[DSDD] DsTable: ${msg}`) }
const Ctx = createContext(null)
const useEfectoDeMaquetacion = typeof window !== 'undefined' ? useLayoutEffect : useEffect
// Cuántas filas de Skeleton se pintan mientras carga (state.loading)
const FILAS_CARGANDO = 3
const SENTIDOS = ['ascending', 'descending']
const entero = (x, si) => { const n = Number(x); return x === null || x === '' || x === undefined || !Number.isFinite(n) ? si : Math.trunc(n) }
const lista = (x) => (Array.isArray(x) ? x.map(String) : x === undefined || x === null || x === '' ? [] : [String(x)])

// ── DsTable.HeaderCell ──────────────────────────────────────────────────────
const DsTableHeaderCell = forwardRef(function DsTableHeaderCell(props, ref) {
  const { column, label, align = 'start', sortable = false, compact = false, disabled = false, 'aria-label': ariaLabel, 'data-testid': testId, ...resto } = props
  const ctx = useContext(Ctx)
  if (!ctx) { avisar('DsTable.HeaderCell solo vive dentro de una DsTable.'); return null }
  const { estilos, orden, ordenar, cargando } = ctx
  const col = String(column ?? '')
  // state.sort: solo la columna que ordena y es la de bindings.sortColumn
  const sort = sortable && col && orden.columna === col ? orden.sentido : 'none'
  return (
    <Table.ColumnHeader
      ref={ref}
      scope="col"
      css={estilos.headerCell}
      aria-sort={sort === 'none' ? undefined : sort}
      aria-label={sortable ? undefined : ariaLabel}
      data-align={align}
      data-compact={compact ? '' : undefined}
      data-sortable={sortable ? '' : undefined}
      data-testid={testId}
      data-dsdd-table-header-cell=""
      {...resto}
    >
      {sortable ? (
        <chakra.button type="button" css={estilos.sortButton} disabled={!!disabled || cargando} aria-label={ariaLabel} onClick={() => ordenar(col)} data-dsdd-table-sort="">
          <chakra.span data-dsdd-table-header-label="">{label}</chakra.span>
          {sort !== 'none' && (
            <chakra.span css={estilos.sortIcon} aria-hidden="true" data-dsdd-table-sort-icon="" data-sort={sort}>
              <Icono nombre={sort === 'ascending' ? 'subirFlecha' : 'desplegar'} />
            </chakra.span>
          )}
        </chakra.button>
      ) : <chakra.span data-dsdd-table-header-label="">{label}</chakra.span>}
    </Table.ColumnHeader>
  )
})

// ── DsTable.Cell (solo web) ─────────────────────────────────────────────────
// La pinta la fila: lo que la fila sabe de su columna (alineación, compacta, título para la vista apilada) llega por `columna`
const DsTableCell = forwardRef(function DsTableCell(props, ref) {
  const { children, description, included, includedLabel = 'Incluido', excludedLabel = 'No incluido', href, onLinkPress, actions, columna, cabecera, ...resto } = props
  const ctx = useContext(Ctx)
  if (!ctx) return null
  const { estilos, size, cargando } = ctx
  const Celda = cabecera ? Table.ColumnHeader : Table.Cell
  const dato = href !== undefined
    ? <DsLink size="md" href={href} onPress={onLinkPress ? (destino) => onLinkPress(destino) : undefined}>{children}</DsLink>
    : children
  const acciones = Array.isArray(actions) ? actions.slice(0, 3) : []
  if (Array.isArray(actions) && actions.length > 3 && typeof window !== 'undefined') avisar('una fila lleva hasta tres acciones: se pintan las tres primeras.')
  return (
    <Celda
      ref={ref}
      scope={cabecera ? 'row' : undefined}
      css={estilos.cell}
      data-align={columna?.align}
      data-compact={columna?.compact ? '' : undefined}
      data-label={columna?.label || undefined}
      data-dsdd-table-cell=""
      data-con-acciones={acciones.length > 0 ? '' : undefined}
      {...resto}
    >
      {typeof included === 'boolean' ? (
        <>
          <chakra.span css={estilos.check} aria-hidden="true" data-dsdd-table-check="" {...{ [included ? 'data-incluido' : 'data-excluido']: '' }}>
            <Icono nombre={included ? 'marca' : 'borrar'} />
          </chakra.span>
          <chakra.span css={estilos.oculto}>{included ? includedLabel : excludedLabel}</chakra.span>
        </>
      ) : description !== undefined && description !== null && description !== '' ? (
        <>
          <chakra.span css={estilos.main} data-dsdd-table-main="">{dato}</chakra.span>
          <chakra.span css={estilos.secondary} data-dsdd-table-description="">{description}</chakra.span>
        </>
      ) : dato}
      {acciones.length > 0 && (
        <chakra.span css={estilos.actions} data-dsdd-table-actions="">
          {acciones.map((a, i) => (
            <DsIconButton key={i} variant="tertiary-neutral" size={size} aria-label={a.label} disabled={cargando} onClick={() => a.onPress?.()}>{a.icon}</DsIconButton>
          ))}
        </chakra.span>
      )}
    </Celda>
  )
})

// ── DsTable.Row ─────────────────────────────────────────────────────────────
const DsTableRow = forwardRef(function DsTableRow(props, ref) {
  const { value, selectionLabel, children, 'data-testid': testId, ...resto } = props
  const ctx = useContext(Ctx)
  if (!ctx) { avisar('DsTable.Row solo vive dentro de una DsTable.'); return null }
  const { estilos, columnas, seleccion, size, cabeceraDeFila, cargando } = ctx
  const v = String(value ?? '')
  const marcada = !!seleccion && seleccion.marcadas.includes(v)
  const hijas = Children.toArray(children).filter(isValidElement)
  const celdas = hijas.filter((h) => h.type === DsTableCell)
  if (celdas.length !== hijas.length) avisar(`la fila «${v}» lleva hijos que no son DsTable.Cell: no se pintan.`)
  return (
    <Table.Row ref={ref} css={estilos.row} data-selected={marcada ? '' : undefined} data-testid={testId} data-dsdd-table-row="" data-value={v} {...resto}>
      {seleccion && (
        <Table.Cell css={[estilos.cell, estilos.selectCell]} data-dsdd-table-select-row="">
          <DsCheckbox size={size} labelHidden label={selectionLabel || `Seleccionar ${v}`} checked={marcada} disabled={cargando} onCheckedChange={() => seleccion.alternar(v)} />
        </Table.Cell>
      )}
      {celdas.map((celda, i) => React.cloneElement(celda, { key: celda.key ?? i, columna: columnas[i], cabecera: cabeceraDeFila && i === 0 }))}
    </Table.Row>
  )
})

// ── DsTable ─────────────────────────────────────────────────────────────────
export const DsTable = forwardRef(function DsTable(props, ref) {
  const {
    title, description, emptyMessage = 'No hay resultados', totalRows,
    size = 'md', selectionMode = 'none', mobileLayout = 'stacked', pageSize = 20,
    stickyHeader = false, rowHeader = false, striped = false, showPagination = false, loading = false,
    sortColumn, defaultSortColumn, sortDirection, defaultSortDirection, onSortColumnChange, onSortDirectionChange,
    selectedRows, defaultSelectedRows, onSelectionChange, page: pageProp, defaultPage, onPageChange,
    selectAllLabel = 'Seleccionar todo', 'data-testid': testId, children, ...resto
  } = props

  const hijos = Children.toArray(children).filter(isValidElement)
  const cabeceras = hijos.filter((h) => h.type === DsTableHeaderCell)
  const filas = hijos.filter((h) => h.type === DsTableRow)
  const columnas = cabeceras.map((h) => ({ column: String(h.props.column ?? ''), label: h.props.label, align: h.props.align || 'start', compact: !!h.props.compact }))
  const multiple = selectionMode === 'multiple'

  // bindings.sortColumn y sortDirection
  const [colInterna, setColInterna] = useState(() => (defaultSortColumn ? String(defaultSortColumn) : ''))
  const [sentInterno, setSentInterno] = useState(() => (SENTIDOS.includes(defaultSortDirection) ? defaultSortDirection : 'ascending'))
  const colControlada = sortColumn !== undefined && sortColumn !== null
  const sentControlado = SENTIDOS.includes(sortDirection)
  const orden = { columna: colControlada ? String(sortColumn) : colInterna, sentido: sentControlado ? sortDirection : sentInterno }

  // bindings.selectedRows
  const [marcadasInt, setMarcadasInt] = useState(() => lista(defaultSelectedRows))
  const selControlada = selectedRows !== undefined && selectedRows !== null
  const marcadas = lista(selControlada ? selectedRows : marcadasInt)

  // bindings.page y data.totalRows
  const total = entero(totalRows, null)
  const porPagina = Math.max(1, entero(pageSize, 20))
  const paginas = total === null ? 0 : Math.max(1, Math.ceil(Math.max(0, total) / porPagina))
  const [paginaInt, setPaginaInt] = useState(() => entero(defaultPage, 1))
  const pagControlada = pageProp !== undefined && pageProp !== null
  const pagina = Math.min(Math.max(entero(pagControlada ? pageProp : paginaInt, 1), 1), Math.max(paginas, 1))
  const conPie = !!showPagination && total !== null

  const estilos = useSlotRecipe({ key: 'dsddTable' })({ size, striped: !!striped, mobileLayout })

  // Las restricciones del contrato y los límites, en la consola
  useEffect(() => { if (showPagination && total === null) avisar('con showPagination hace falta totalRows para el rango y el total de páginas: se pinta sin pie.') }, [showPagination, total])
  useEffect(() => { if (!multiple && selControlada) avisar('sin selectionMode multiple las filas no se seleccionan: selectedRows no hace nada.') }, [multiple, selControlada])
  useEffect(() => { if (!String(title ?? '').trim()) avisar('sin título (data.title): la tabla no tiene nombre accesible.') }, [title])

  // Al terminar de cargar se anuncia cuántas filas hay, o el mensaje de vacía (aria-live polite)
  const [aviso, setAviso] = useState('')
  const cargabaRef = useRef(!!loading)
  useEffect(() => {
    if (cargabaRef.current && !loading) setAviso(filas.length ? `${filas.length} ${filas.length === 1 ? 'fila' : 'filas'}` : emptyMessage)
    if (loading) setAviso('')
    cargabaRef.current = !!loading
  }, [loading]) // eslint-disable-line react-hooks/exhaustive-deps

  // scroll: el contenedor que se desplaza recibe el foco (y su nombre) solo si de verdad se desplaza
  const scrollRef = useRef(null)
  const [desborda, setDesborda] = useState(false)
  useEfectoDeMaquetacion(() => {
    const el = scrollRef.current
    if (!el || mobileLayout !== 'scroll') { setDesborda(false); return undefined }
    const medir = () => setDesborda(el.scrollWidth > el.clientWidth + 1)
    medir()
    if (typeof ResizeObserver === 'undefined') return undefined
    const obs = new ResizeObserver(medir)
    obs.observe(el)
    if (el.firstElementChild) obs.observe(el.firstElementChild)
    return () => obs.disconnect()
  }, [mobileLayout])

  const ordenar = (col) => {
    if (loading || !col) return
    if (col === orden.columna) {
      const nuevo = orden.sentido === 'ascending' ? 'descending' : 'ascending'
      if (!sentControlado) setSentInterno(nuevo)
      onSortDirectionChange?.(nuevo)
      return
    }
    if (!colControlada) setColInterna(col)
    onSortColumnChange?.(col)
    if (orden.sentido !== 'ascending') {
      if (!sentControlado) setSentInterno('ascending')
      onSortDirectionChange?.('ascending')
    }
  }
  const cambiarSeleccion = (nuevas) => {
    if (loading) return
    if (!selControlada) setMarcadasInt(nuevas)
    onSelectionChange?.(nuevas)
  }
  const valores = filas.map((f) => String(f.props.value ?? ''))
  const seleccion = multiple ? {
    marcadas,
    alternar: (v) => cambiarSeleccion(marcadas.includes(v) ? marcadas.filter((x) => x !== v) : [...marcadas, v]),
  } : null
  const todas = valores.length > 0 && valores.every((v) => marcadas.includes(v))
  const algunas = !todas && valores.some((v) => marcadas.includes(v))
  const marcarTodas = () => cambiarSeleccion(todas ? marcadas.filter((v) => !valores.includes(v)) : [...marcadas, ...valores.filter((v) => !marcadas.includes(v))])
  const alPedirPagina = (p) => {
    if (loading) return
    if (!pagControlada) setPaginaInt(p)
    onPageChange?.(p)
  }

  const numColumnas = columnas.length + (multiple ? 1 : 0)
  const cuerpo = loading
    ? Array.from({ length: FILAS_CARGANDO }, (_, i) => (
      <Table.Row key={`cargando-${i}`} css={estilos.row} data-dsdd-table-loading-row="">
        {Array.from({ length: Math.max(1, numColumnas) }, (_, j) => (
          <Table.Cell key={j} css={estilos.cell}><DsSkeleton variant="text" lines={1} /></Table.Cell>
        ))}
      </Table.Row>
    ))
    : filas.length ? filas : (
      <Table.Row css={estilos.row} data-dsdd-table-empty-row="">
        <Table.Cell colSpan={Math.max(1, numColumnas)} css={[estilos.cell, estilos.empty]} data-dsdd-table-empty="">{emptyMessage}</Table.Cell>
      </Table.Row>
    )

  const inicio = total ? (pagina - 1) * porPagina + 1 : 0
  const fin = total ? Math.min(pagina * porPagina, total) : 0
  const tabla = (
    <Table.Root
      css={estilos.table}
      aria-busy={loading ? true : undefined}
      data-testid={testId}
      data-dsdd-table-table=""
    >
      <Table.Caption captionSide="top" css={estilos.caption}>
        <chakra.span css={estilos.title} data-dsdd-table-title="">{title}</chakra.span>
        {description ? <chakra.span css={estilos.description} data-dsdd-table-description-text="">{description}</chakra.span> : null}
      </Table.Caption>
      <Table.Header>
        <Table.Row>
          {multiple && (
            <Table.ColumnHeader scope="col" css={[estilos.headerCell, estilos.selectCell]} data-dsdd-table-select-all="">
              <DsCheckbox size={size} labelHidden label={selectAllLabel} checked={todas} indeterminate={algunas} disabled={loading || !valores.length} onCheckedChange={marcarTodas} />
            </Table.ColumnHeader>
          )}
          {cabeceras}
        </Table.Row>
      </Table.Header>
      <Table.Body>{cuerpo}</Table.Body>
    </Table.Root>
  )

  return (
    <Ctx.Provider value={{ estilos, size, columnas, orden, ordenar, seleccion, cabeceraDeFila: !!rowHeader, cargando: !!loading }}>
      <chakra.div
        ref={ref}
        css={estilos.root}
        data-sticky={stickyHeader ? '' : undefined}
        data-striped={striped ? '' : undefined}
        data-dsdd-table=""
        {...resto}
      >
        {mobileLayout === 'scroll' ? (
          <Table.ScrollArea ref={scrollRef} css={estilos.scroll} data-dsdd-table-scroll=""
            {...(desborda ? { tabIndex: 0, role: 'region', 'aria-label': String(title ?? '') || undefined } : {})}>
            {tabla}
          </Table.ScrollArea>
        ) : tabla}
        {conPie && (
          <chakra.div css={estilos.footer} data-dsdd-table-footer="">
            <chakra.span css={estilos.range} aria-live="polite" data-dsdd-table-range="">{total ? `${inicio}–${fin} de ${total}` : `0 de ${Math.max(0, total)}`}</chakra.span>
            <DsPagination variant="numbered" size={size} totalPages={paginas} page={pagina} onPageChange={alPedirPagina} aria-label={`Paginación de ${String(title ?? '').trim() || 'la tabla'}`} />
          </chakra.div>
        )}
        <chakra.span css={estilos.oculto} aria-live="polite" data-dsdd-table-aviso="">{aviso}</chakra.span>
      </chakra.div>
    </Ctx.Provider>
  )
})

DsTable.HeaderCell = DsTableHeaderCell
DsTable.Row = DsTableRow
DsTable.Cell = DsTableCell
