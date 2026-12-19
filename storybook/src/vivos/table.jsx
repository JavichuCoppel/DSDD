// Historias de la Table viva: DsTable de @coppel/dsdd/componentes, con las props de table.web.md, table-header-cell.web.md y
// table-row.web.md. DsTable.HeaderCell (table-header-cell) y DsTable.Row (table-row) son sus partes; no tienen historia web propia.
// Las props de los hijos van con nombre propio: las de la cabecera (headerTestId, headerAriaLabel, headerDisabled) se aplican a la
// columna Fecha, y las de la fila (rowTestId, rowSelectionLabel) a la primera fila. `sortable`, `compact` y `selectable` son los
// booleanos de config de los hijos: la historia los aplica a las columnas Fecha e Importe y, `selectable`, como selectionMode multiple.
// La tabla no ordena ni pagina: la historia escucha sus eventos y le da las filas ya ordenadas y de la página que se ve.
import React, { useState } from 'react'
import { DsTable } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/table/table.contrato.json'
import { decoradores, accesibles, control, de, anotar, Antes, Icono } from './comun.jsx'

const size = de(contrato, 'config', 'size')
const selectionMode = de(contrato, 'config', 'selectionMode')
const mobileLayout = de(contrato, 'config', 'mobileLayout')

// Los pedidos de ejemplo: el folio, la persona y su correo, la fecha, el importe y si se entregó
const NOMBRES = ['Ana López', 'Luis Pérez', 'María García', 'José Hernández', 'Laura Martínez', 'Pedro Sánchez', 'Carmen Ruiz']
const pedido = (i) => ({
  folio: String(1042 + i), cliente: NOMBRES[i % NOMBRES.length], correo: `cliente${1042 + i}@correo.mx`,
  fecha: `${String(1 + ((i * 7) % 28)).padStart(2, '0')}/11/2026`, orden: (i * 7) % 28, importe: 499 + ((i * 1337) % 12000), entregado: i % 3 !== 1,
})
const pesos = (n) => '$' + n.toLocaleString('es-MX')

function Pedidos(a) {
  const {
    size: s, selectionMode: modo, mobileLayout: ml, pageSize, stickyHeader, rowHeader, striped, showPagination, loading, emptyMessage, totalRows,
    sortColumn, sortDirection, selectedRows, page, defaultSortColumn, defaultSortDirection, defaultSelectedRows, defaultPage,
    sortable, compact, selectable, filas, alto, ancho, headerTestId, headerAriaLabel, headerDisabled, rowTestId, rowSelectionLabel, sinTitulo,
    onSortColumnChange, onSortDirectionChange, onSelectionChange, onPageChange,
  } = a
  // Lo que la historia sabe del orden y la página para darle las filas: lo que la tabla avisa, o lo que la controla
  const [col, setCol] = useState(defaultSortColumn || '')
  const [dir, setDir] = useState(defaultSortDirection || 'ascending')
  const [pag, setPag] = useState(Number(defaultPage) || 1)
  const columna = sortColumn ?? col, sentido = sortDirection ?? dir, pagina = Number(page ?? pag) || 1
  const porPagina = Number(pageSize) || 20
  const n = Math.max(0, Math.min(Number(filas ?? porPagina), porPagina))
  const base = (pagina - 1) * porPagina
  let datos = Array.from({ length: n }, (_, i) => pedido(base + i))
  if (columna === 'fecha' || columna === 'importe') {
    const k = columna === 'fecha' ? 'orden' : 'importe'
    datos = [...datos].sort((x, y) => (sentido === 'ascending' ? x[k] - y[k] : y[k] - x[k]))
  }
  return (
    <div style={{ width: Number(ancho) || 860, maxWidth: '100%', ...(alto ? { height: Number(alto), overflow: 'auto' } : {}) }} data-dsdd-table-marco="">
      <DsTable
        title={sinTitulo ? '' : 'Pedidos recientes'}
        description="De los últimos 30 días"
        emptyMessage={emptyMessage}
        totalRows={totalRows}
        size={s}
        selectionMode={selectable ? 'multiple' : modo}
        mobileLayout={ml}
        pageSize={pageSize}
        stickyHeader={stickyHeader}
        rowHeader={rowHeader}
        striped={striped}
        showPagination={showPagination}
        loading={loading}
        sortColumn={sortColumn}
        sortDirection={sortDirection}
        selectedRows={selectedRows}
        page={page}
        defaultSortColumn={defaultSortColumn}
        defaultSortDirection={defaultSortDirection}
        defaultSelectedRows={defaultSelectedRows}
        defaultPage={defaultPage}
        {...accesibles(a)}
        onSortColumnChange={(v) => { anotar('onSortColumnChange', v); setCol(v); onSortColumnChange?.(v) }}
        onSortDirectionChange={(v) => { anotar('onSortDirectionChange', v); setDir(v); onSortDirectionChange?.(v) }}
        onSelectionChange={(v) => { anotar('onSelectionChange', v.join('|')); onSelectionChange?.(v) }}
        onPageChange={(v) => { anotar('onPageChange', v); setPag(v); onPageChange?.(v) }}
      >
        <DsTable.HeaderCell column="folio" label="Pedido" compact={compact} />
        <DsTable.HeaderCell column="cliente" label="Cliente" />
        <DsTable.HeaderCell column="fecha" label="Fecha" sortable={sortable} compact={compact} disabled={headerDisabled}
          aria-label={headerAriaLabel || undefined} data-testid={headerTestId || undefined} />
        <DsTable.HeaderCell column="importe" label="Importe" align="end" sortable={sortable} compact={compact} />
        <DsTable.HeaderCell column="entregado" label="Entregado" />
        <DsTable.HeaderCell column="acciones" label="Acciones" align="end" />
        {datos.map((p, i) => (
          <DsTable.Row key={p.folio} value={p.folio}
            selectionLabel={i === 0 && rowSelectionLabel ? rowSelectionLabel : `Seleccionar pedido ${p.folio}`}
            data-testid={i === 0 ? rowTestId || undefined : undefined}>
            <DsTable.Cell href={`#pedido-${p.folio}`} onLinkPress={() => {}}>{p.folio}</DsTable.Cell>
            <DsTable.Cell description={p.correo}>{p.cliente}</DsTable.Cell>
            <DsTable.Cell>{p.fecha}</DsTable.Cell>
            <DsTable.Cell>{pesos(p.importe)}</DsTable.Cell>
            <DsTable.Cell included={p.entregado} includedLabel="Entregado" excludedLabel="No entregado" />
            <DsTable.Cell actions={[
              { label: `Ver el pedido ${p.folio}`, icon: <Icono nombre="visibility" /> },
              { label: `Enviar el pedido ${p.folio} por correo`, icon: <Icono nombre="mail" /> },
            ]} />
          </DsTable.Row>
        ))}
      </DsTable>
    </div>
  )
}

const hijo = (nombre, desc) => ({ name: nombre, description: desc, control: 'text', table: { category: 'Accesibilidad y tests' } })

export const historias = {
  meta: {
    component: DsTable,
    decorators: decoradores,
    // El punto de partida del teclado va delante: la cobertura llega a la primera cabecera que ordena con Tab
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16 }}>
        <Antes />
        <Pedidos {...a} />
      </div>
    ),
    argTypes: {
      headerTestId: hijo('componentId de la columna Fecha', '`table-header-cell.componentId`'),
      headerAriaLabel: hijo('Nombre accesible de la columna Fecha', '`table-header-cell.accessibility.label`'),
      rowTestId: hijo('componentId de la primera fila', '`table-row.componentId`'),
      rowSelectionLabel: hijo('Nombre de la casilla de la primera fila', '`table-row.accessibility.selectionLabel`'),
      size: control(size, 'Tamaño'),
      selectionMode: control(selectionMode, 'Selección'),
      mobileLayout: control(mobileLayout, 'En el teléfono'),
      pageSize: control(de(contrato, 'config', 'pageSize'), 'Filas por página'),
      stickyHeader: control(de(contrato, 'config', 'stickyHeader'), 'Cabecera fija'),
      rowHeader: control(de(contrato, 'config', 'rowHeader'), 'Cabecera de fila'),
      striped: control(de(contrato, 'config', 'striped'), 'Bandas'),
      showPagination: control(de(contrato, 'config', 'showPagination'), 'Con paginación'),
      loading: control(de(contrato, 'state', 'loading'), 'Cargando'),
      emptyMessage: control(de(contrato, 'data', 'emptyMessage'), 'Mensaje sin filas'),
      totalRows: control(de(contrato, 'data', 'totalRows'), 'Registros en total'),
      // Los bindings: declarados sin valor en args (sin ellos, la tabla no está controlada). Storybook descarta el arg de la URL que no declara
      sortColumn: control(de(contrato, 'bindings', 'sortColumn'), 'Columna ordenada (controlado)'),
      sortDirection: { name: 'Sentido (controlado)', description: '`bindings.sortDirection`', control: 'select', options: ['ascending', 'descending'] },
      selectedRows: { name: 'Filas marcadas (controlado)', description: '`bindings.selectedRows` · los value marcados', control: 'object', table: { type: { summary: 'string[]' } } },
      page: control(de(contrato, 'bindings', 'page'), 'Página (controlado)'),
      defaultSortColumn: { name: 'Columna ordenada al empezar', description: 'Solo en web', control: 'text' },
      defaultSortDirection: { name: 'Sentido al empezar', description: 'Solo en web', control: 'select', options: ['ascending', 'descending'] },
      defaultSelectedRows: { name: 'Filas marcadas al empezar', description: 'Solo en web', control: 'object' },
      defaultPage: { name: 'Página al empezar', description: 'Solo en web', control: 'number' },
      sortable: { name: 'Fecha e Importe se ordenan', description: '`table-header-cell.config.sortable`', control: 'boolean' },
      compact: { name: 'Columnas compactas', description: '`table-header-cell.config.compact` · Pedido, Fecha e Importe', control: 'boolean' },
      selectable: { name: 'Filas con casilla', description: '`table-row.config.selectable` · como selectionMode multiple', control: 'boolean' },
      headerDisabled: { name: 'Fecha deshabilitada', description: '`table-header-cell.state.disabled`', control: 'boolean' },
      filas: { name: 'Filas en la página', description: 'Límite: 0 es la tabla vacía', control: { type: 'number', min: 0 } },
      sinTitulo: { name: 'Sin título', description: 'Límite: `data.title` vacío', control: 'boolean' },
      alto: { name: 'Alto del marco (px)', description: 'Un marco que se desplaza, para ver la cabecera fija', control: 'number' },
      ancho: { name: 'Ancho del marco (px)', description: 'Para ver la tabla en un contenedor estrecho', control: 'number' },
      onSortColumnChange: { action: 'onSortColumnChange' },
      onSortDirectionChange: { action: 'onSortDirectionChange' },
      onSelectionChange: { action: 'onSelectionChange' },
      onPageChange: { action: 'onPageChange' },
    },
    args: {
      size: size.default, selectionMode: selectionMode.default, mobileLayout: mobileLayout.default, pageSize: 5, stickyHeader: false,
      rowHeader: false, striped: false, showPagination: false, loading: false, emptyMessage: 'Aún no tienes pedidos', totalRows: 23,
      sortable: true, compact: true, selectable: false, headerDisabled: false, sinTitulo: false,
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Tamanos: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {size.values.map((s) => (
          <div key={s}>
            <p style={{ marginBottom: 8, fontSize: 12, color: '#666' }}>{s}</p>
            <Pedidos {...a} size={s} filas={3} />
          </div>
        ))}
      </div>
    ),
    parameters: { controls: { exclude: ['size'] } },
  },
  Estados: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        <div><p style={{ marginBottom: 8, fontSize: 12, color: '#666' }}>Selección, bandas y paginación</p><Pedidos {...a} selectionMode="multiple" striped showPagination defaultSelectedRows={['1043']} /></div>
        <div><p style={{ marginBottom: 8, fontSize: 12, color: '#666' }}>Ordenada por importe, de mayor a menor</p><Pedidos {...a} defaultSortColumn="importe" defaultSortDirection="descending" filas={3} /></div>
        <div><p style={{ marginBottom: 8, fontSize: 12, color: '#666' }}>Cargando</p><Pedidos {...a} loading /></div>
        <div><p style={{ marginBottom: 8, fontSize: 12, color: '#666' }}>Sin filas</p><Pedidos {...a} filas={0} /></div>
      </div>
    ),
    parameters: { controls: { exclude: ['loading', 'filas'] } },
  },
}
