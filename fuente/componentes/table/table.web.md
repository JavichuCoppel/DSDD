---
# IMPLEMENTADO (19/12/2026). Lo propio de web; el contrato común está en table.contrato.json y la guía en table.guia.md.
component: table
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.0
    updated: 19/12/2026
    base: DsTable de @coppel/dsdd/componentes, sobre la Table de Chakra UI v3 (Root, ScrollArea, Caption, Header, Body, Row, ColumnHeader y Cell) con una receta propia del DS, y con el DsCheckbox, el DsLink, el DsIconButton, el DsSkeleton y el DsPagination del DS
---

# Table · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsTable` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en el `<table>` |
| `data.title` | `title`: el texto del `<caption>`, arriba y alineado al inicio. Es el nombre accesible de la tabla |
| `data.description` | `description`: una segunda línea dentro del `<caption>`, debajo del título |
| `data.emptyMessage` | `emptyMessage`: una fila con una sola celda que ocupa todas las columnas (`colSpan`) y el mensaje |
| `data.totalRows` | `totalRows`: con `pageSize` da el rango y el total de páginas del `DsPagination` (`Math.ceil(totalRows / pageSize)`) |
| `bindings.sortColumn` | `sortColumn` (controlado) o `defaultSortColumn`: el `column` de la cabecera ordenada |
| `bindings.sortDirection` | `sortDirection` (controlado) o `defaultSortDirection`: `ascending` o `descending`; da el `aria-sort` de la columna ordenada |
| `bindings.selectedRows` | `selectedRows` (controlado) o `defaultSelectedRows`: los `value` de las filas marcadas |
| `bindings.page` | `page` (controlado) o `defaultPage`, de 1 al total de páginas |
| `config.size` | `size` (`sm` o `md`): lo toman las cabeceras, las filas y el mismo `size` del `DsCheckbox`, el `DsIconButton` y el `DsPagination` |
| `config.selectionMode` | `selectionMode`: con `multiple`, una columna de casillas delante, cada una un `DsCheckbox` |
| `config.mobileLayout` | `mobileLayout`: por debajo del breakpoint `sm`, `stacked` apila cada registro y `scroll` lo desplaza a lo ancho con la primera columna fija |
| `config.pageSize` | `pageSize` |
| `config.stickyHeader` | `stickyHeader`: las cabeceras con `position: sticky` arriba, en `table.header.layer` |
| `config.rowHeader` | `rowHeader`: la primera celda de datos de cada fila es `<th scope="row">` |
| `config.striped` | `striped`: una fila de cada dos con el fondo de `table-row.striped.bg` |
| `config.showPagination` | `showPagination`: el pie con el rango y el `DsPagination` `numbered`. Sin `totalRows` no se pinta y avisa en la consola |
| `state.loading` | `loading`: tres filas de `DsSkeleton` `text` en lugar de los datos, `aria-busy="true"` en la tabla, y ni las cabeceras ni las casillas ni el pie responden |
| `events.onSortColumnChange` | `onSortColumnChange(column)` |
| `events.onSortDirectionChange` | `onSortDirectionChange(direction)` |
| `events.onSelectionChange` | `onSelectionChange(values)`, con la lista entera de `value` marcados |
| `events.onPageChange` | `onPageChange(page)`, con el número de la página |

Las columnas son `DsTable.HeaderCell` y las filas `DsTable.Row`, hijos directos de `DsTable`; cada fila lleva sus `DsTable.Cell` en el orden de las columnas. La tabla no ordena ni pagina los datos: los recibe ya ordenados y de la página que se ve, y avisa con los eventos de lo que pide la persona.

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `defaultSortColumn`, `defaultSortDirection`, `defaultSelectedRows`, `defaultPage` | Los de su binding | Sin ordenar, `ascending`, ninguna, 1 | El modo no controlado de React: el valor de partida sin guardarlo fuera. |
| `selectAllLabel` | `string` | «Seleccionar todo» | El nombre accesible de la casilla de la cabecera, para traducirlo. |
| `DsTable.Cell` | Componente | — | La celda de una fila. Con `description`, una celda combinada (el dato principal en `table-row.emphasis-font-weight` y el secundario debajo); con `included`, una celda de sí o no; con `href`, el dato es un `DsLink` `md`; con `actions`, hasta tres `DsIconButton` `tertiary-neutral` del tamaño de la tabla. |
| Punto de corte de `mobileLayout` | Consulta de ancho | El breakpoint `sm` del tema | En web cambia el ancho de la ventana; en las apps no hay Table. |
| Cifras de ancho fijo | `font-variant-numeric: tabular-nums` en las celdas con `config.align` `end` | Activado | Sharp Sans ya las dibuja así; la regla vale por si carga una fuente de respaldo. |

## Variantes

- `stacked`, por debajo del breakpoint `sm`: cada `<tr>` se pinta como un bloque, con `table.stacked.padding` y `table.stacked.gap`, y cada `<td>` lleva la cabecera de su columna en `data-label`, que el CSS enseña delante del valor en `table.stacked.label.text`, a `table.stacked.pair-gap` (la técnica de la tabla apilada de USWDS). La cabecera se queda como una franja sobre los registros con lo que se pulsa: la casilla de seleccionar todo y las cabeceras que ordenan, con su flecha. Las que no ordenan se ocultan a la vista y siguen para el lector de pantalla; nada que reciba el foco queda oculto (WCAG 2.4.7 y 2.4.11).
- `scroll`: la tabla dentro de `Table.ScrollArea`; la primera columna, fija con `position: sticky`. Cuando de verdad se desplaza, el contenedor lleva `tabindex="0"`, `role="region"` y el título como nombre, para que se mueva con el teclado; en escritorio, donde cabe, no recibe el foco.

## Área táctil y texto

- Cada cabecera que ordena es un botón que ocupa la celda: en `sm`, su área táctil, 40 px de alto como mínimo por el ancho de la columna.
- En `md`, la de cada cabecera que ordena: su área táctil, 48 px de alto como mínimo.
- Cada casilla es un `DsCheckbox`: su área es la del Checkbox de su tamaño (ver el Checkbox).
- Cada acción es un `DsIconButton` y el dato principal, un `DsLink`: su área es la suya (ver el IconButton y el Link).
- El `DsPagination` del pie lleva la suya (ver el Pagination).
- Las áreas no se pisan: cada parte que se pulsa ocupa su celda, con el relleno de `table.size.*` alrededor.
- El texto crece si aumenta el tamaño de letra del navegador; las filas crecen con él, y una tabla que no cabe se apila o se desplaza según `config.mobileLayout`.

## Reglas de la plataforma

- Marcado: `<table>` con `<caption>`, `<thead>` y `<tbody>`; cada cabecera, un `<th scope="col">`. Nunca `role="grid"`.
- Con `config.rowHeader`, la primera celda de datos de cada fila es `<th scope="row">`, en `table-row.emphasis-font-weight`; con selección, la casilla va antes y sigue siendo `<td>`.
- Todas las celdas con `vertical-align: top`; las de columnas `compact`, con `white-space: nowrap`, y las demás se parten en varias líneas. El mensaje de vacía es lo único centrado.
- Un ✓ o un ✗ va con su texto en un elemento solo para el lector de pantalla («Incluido», «No incluido», o los de `includedLabel` y `excludedLabel`) y el icono con `aria-hidden="true"`.
- La columna ordenada lleva `aria-sort="ascending"` o `"descending"` en su `<th>`; las demás, ninguno. Pulsar la ordenada invierte el sentido; pulsar otra la ordena en `ascending`.
- La casilla de seleccionar todo marca o desmarca las filas que se ven, y queda `indeterminate` si solo hay algunas marcadas. Sin filas, deshabilitada.
- Mientras carga, `aria-busy="true"` en la tabla; al terminar, un aviso educado (`aria-live="polite"`) con el número de filas («5 filas») o el mensaje de vacía.
- El rango del pie («1–20 de 240») va en una región `aria-live="polite"`, para que se anuncie al cambiar de página.
- La cabecera fija usa `position: sticky` con `table.header.layer`; la columna fija de `scroll`, también.
- Los colores y las medidas salen de los tokens `table.*`, `table-row.*` y `table-header-cell.*`, y los de las partes compuestas, de los suyos: la casilla, el pie, el esqueleto, el enlace y las acciones son los componentes del DS, nunca un elemento suelto.
- Las restricciones del contrato se avisan en la consola: `showPagination` sin `totalRows`, `selectedRows` sin `selectionMode` `multiple` y la tabla sin título.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `table`, el nativo de `<table>`, con su nombre en `<caption>`.

**Interacción con teclado**

- Tab recorre, en orden de lectura, la casilla de seleccionar todo y las cabeceras que ordenan, y en cada fila su casilla, su `DsLink` y sus acciones; después, el `DsPagination`.
- Intro o Espacio en una cabecera que ordena la ordena (`activate`); Espacio en una casilla la marca o desmarca (`toggle`).
- Con `scroll` y una tabla que no cabe, el contenedor que se desplaza recibe el foco y se mueve con las flechas.

**Lector de pantalla**

- Se anuncia «tabla, Pedidos recientes», con su número de filas y columnas.
- La columna ordenada, «Fecha, botón, orden descendente».
- Cada casilla, «Seleccionar pedido 1042, casilla, no marcada».

**Atributos ARIA**

- `aria-sort` en la columna ordenada.
- `aria-label` en cada acción; las casillas, con su etiqueta oculta a la vista.
- `aria-busy` mientras carga y `aria-live="polite"` en el rango y en el aviso de fin de carga.

## Código

### Pedidos con selección, orden y paginación

```
import { DsTable } from '@coppel/dsdd/componentes'

<DsTable
  title="Pedidos recientes"
  description="De los últimos 30 días"
  data-testid="orders-table"
  selectionMode="multiple"
  showPagination
  totalRows={240}
  pageSize={20}
  page={page}
  onPageChange={setPage}
  sortColumn={columna}
  sortDirection={sentido}
  onSortColumnChange={setColumna}
  onSortDirectionChange={setSentido}
  selectedRows={marcadas}
  onSelectionChange={setMarcadas}
>
  <DsTable.HeaderCell column="folio" label="Pedido" compact />
  <DsTable.HeaderCell column="date" label="Fecha" sortable />
  <DsTable.HeaderCell column="amount" label="Importe" align="end" sortable />
  <DsTable.HeaderCell column="actions" label="Acciones" align="end" />
  {pedidos.map((p) => (
    <DsTable.Row key={p.folio} value={p.folio} selectionLabel={`Seleccionar pedido ${p.folio}`}>
      <DsTable.Cell href={`/pedidos/${p.folio}`}>{p.folio}</DsTable.Cell>
      <DsTable.Cell>{p.fecha}</DsTable.Cell>
      <DsTable.Cell description="12 meses">{p.importe}</DsTable.Cell>
      <DsTable.Cell actions={[{ label: `Descargar la factura del pedido ${p.folio}`, icon: <IconoDescarga />, onPress: () => descargar(p) }]} />
    </DsTable.Row>
  ))}
</DsTable>
```

### Cargando

```
<DsTable title="Pedidos recientes" loading>
  <DsTable.HeaderCell column="folio" label="Pedido" />
  <DsTable.HeaderCell column="date" label="Fecha" />
</DsTable>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 19/11/2026 | Beta | Primera versión, desde la Table de producción como inventario de casos: semántica nativa, orden, selección con Checkbox, acciones con IconButton, carga con Skeleton, pie con Pagination y vista apilada en el teléfono |
| 0.2.0 | 16/12/2026 | Beta | La columna de acciones, con su título a la vista (CDS-T76) |
| 0.3.0 | 19/12/2026 | Beta | Implementado en `@coppel/dsdd/componentes` como `DsTable`, con `DsTable.HeaderCell`, `DsTable.Row` y `DsTable.Cell`. Resueltos los «por confirmar»: el título va en `<caption>` con `caption-side: top` desde la receta; la cabecera de fila es un `<th scope="row">` de `Table.ColumnHeader` dentro del cuerpo; la fila seleccionada se marca con `data-selected`. Bindings controlados y no controlados; `onPageChange` recibe el número de página |
