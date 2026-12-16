---
# BORRADOR (19/11/2026). Lo propio de web; el contrato común está en table.contrato.json y la guía en table.guia.md.
component: table
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 19/11/2026
    base: Table de Chakra UI v3 (Root, ScrollArea, Caption, Header, Body, Row, ColumnHeader y Cell), con el Checkbox, el Link, el IconButton, el Skeleton y el Pagination del DS
---

# Table · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Table.Root` |
| `data.title` | El texto de `Table.Caption`, con `captionSide="top"` (por confirmar el nombre de la prop: la documentación dice `side`) |
| `data.description` | Un párrafo dentro de `Table.Caption`, debajo del título |
| `data.emptyMessage` | Una `Table.Row` con una sola `Table.Cell` que ocupa todas las columnas (`colSpan`) y el mensaje |
| `data.totalRows` | Prop propia `totalRows` de la receta: da el rango y el `count` del Pagination |
| `bindings.sortColumn` | Prop propia `sortColumn` (controlada); cada `Table.ColumnHeader` que ordena pinta un `<button>` |
| `bindings.sortDirection` | Prop propia `sortDirection` (`ascending` o `descending`); da el `aria-sort` de la columna ordenada |
| `bindings.selectedRows` | Prop propia `selectedRows` (controlada): los `value` de las filas marcadas |
| `bindings.page` | `page` del Pagination del pie |
| `config.size` | `size` de `Table.Root` (`sm` o `md`), y el mismo `size` al Checkbox, al IconButton y al Pagination |
| `config.selectionMode` | Prop propia `selectionMode`: con `multiple`, el DS añade la columna de casillas |
| `config.mobileLayout` | Prop propia `mobileLayout`: `stacked` con una consulta de ancho; `scroll` con `Table.ScrollArea` y la primera columna fija (`position: sticky`) |
| `config.pageSize` | Prop propia `pageSize`, y `pageSize` del Pagination |
| `config.stickyHeader` | `stickyHeader` de `Table.Root` |
| `config.rowHeader` | Prop propia `rowHeader`: la primera celda de cada fila es `Table.ColumnHeader` con `scope="row"` (por confirmar que Chakra lo deja pintar en `Table.Body`; si no, un `<th>` propio) |
| `config.striped` | `striped` de `Table.Root`, con el fondo de `table-row.striped.bg` |
| `config.showPagination` | Prop propia `showPagination`: pinta el pie con el rango y el Pagination |
| `state.loading` | Prop propia `loading`: filas de `Skeleton` y `aria-busy="true"` en la tabla |
| `events.onSortColumnChange` | Prop propia `onSortColumnChange(column)` |
| `events.onSortDirectionChange` | Prop propia `onSortDirectionChange(direction)` |
| `events.onSelectionChange` | Prop propia `onSelectionChange(values)` |
| `events.onPageChange` | `onPageChange` del Pagination, que recibe `{ page }`: se pasa `details.page` |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| Punto de corte de la vista apilada | Consulta de ancho | El punto de corte `sm` de la rejilla | En web cambia el ancho de la ventana; en las apps no hay Table. |
| Cifras de ancho fijo | `font-variant-numeric: tabular-nums` en las celdas con `config.align` `end` | Activado | Sharp Sans ya las dibuja así; la regla vale por si carga una fuente de respaldo. |

## Variantes

- `stacked`, por debajo del punto de corte `sm`: cada `<tr>` se pinta como un bloque y cada `<td>` lleva la cabecera de su columna en `data-label`, que el CSS enseña delante del valor en `table.stacked.label.text` (la técnica de la tabla apilada de USWDS). La cabecera se queda como una franja sobre los registros con lo que se pulsa: la casilla de seleccionar todo y las cabeceras que ordenan, con su flecha. Las que no ordenan se ocultan a la vista y siguen para el lector de pantalla; nada que reciba el foco queda oculto (WCAG 2.4.7 y 2.4.11). En cada registro, la casilla y el dato principal van arriba al inicio, y las acciones, arriba al final.
- `scroll`: la tabla dentro de `Table.ScrollArea`, con `tabindex="0"` y su nombre, para que se pueda desplazar con el teclado; la primera columna, fija con `position: sticky`.

## Área táctil y texto

- Cada cabecera que ordena es un botón que ocupa la celda: su área táctil, 40 × 40 px como mínimo en `sm`.
- En `md`, la de cada cabecera que ordena: su área táctil, 48 × 48 px como mínimo.
- Cada casilla es un Checkbox: su área es la del Checkbox de su tamaño (ver el Checkbox).
- Cada acción es un IconButton y el dato principal, un Link: su área es la suya (ver el IconButton y el Link).
- El Pagination del pie lleva la suya (ver el Pagination).
- Las áreas no se pisan: cada parte que se pulsa ocupa su celda, con el relleno de `table.size.*` alrededor.
- El texto crece si aumenta el tamaño de letra del navegador; las filas crecen con él, y una tabla que no cabe se apila o se desplaza según `config.mobileLayout`.

## Reglas de la plataforma

- Marcado: `<table>` con `<caption>`, `<thead>` y `<tbody>`; cada cabecera, un `<th scope="col">`. Nunca `role="grid"`.
- Con `config.rowHeader`, la primera celda de cada fila es `<th scope="row">`, y la de la esquina de la cabecera, `<td>` vacía o el nombre de esa columna.
- Todas las celdas con `vertical-align: top`; las de columnas `compact`, con `white-space: nowrap`, y las demás se parten en varias líneas. Nunca `text-align: center`.
- Un ✓ o un ✗ va con su texto en un elemento solo para el lector de pantalla (`<span class="sr-only">Incluido</span>`) y el icono con `aria-hidden="true"`.
- La columna ordenada lleva `aria-sort="ascending"` o `"descending"` en su `<th>`; las demás, ninguno. Dentro del `<th>` que ordena, un `<button type="button">` con el título y la flecha (`aria-hidden="true"`).
- La casilla de seleccionar todo lleva `aria-label="Seleccionar todo"` y `indeterminate` si solo hay algunas filas marcadas.
- Mientras carga, `aria-busy="true"` en la tabla; al terminar, un aviso educado (`aria-live="polite"`) con el número de filas o el mensaje de vacía.
- El rango del pie va en una región `aria-live="polite"`, para que se anuncie al cambiar de página.
- La cabecera fija usa `position: sticky` con `table.header.layer`; la columna fija de `scroll`, también.
- Los colores y las medidas salen de los tokens `table.*`, `table-row.*` y `table-header-cell.*`, y los de las partes compuestas, de los suyos; nunca un color suelto.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `table`, el nativo de `<table>`, con su nombre en `<caption>`.

**Interacción con teclado**

- Tab recorre, en orden de lectura, las cabeceras que ordenan, la casilla de seleccionar todo, y en cada fila su casilla, su Link y sus acciones; después, el Pagination.
- Intro o Espacio en una cabecera que ordena la ordena (`activate`); Espacio en una casilla la marca o desmarca (`toggle`).
- Con `scroll`, el contenedor que se desplaza recibe el foco y se mueve con las flechas.

**Lector de pantalla**

- Se anuncia «tabla, Pedidos recientes», con su número de filas y columnas.
- La columna ordenada, «Fecha, botón, orden descendente».
- Cada casilla, «Seleccionar pedido 1042, casilla, no marcada».

**Atributos ARIA**

- `aria-sort` en la columna ordenada.
- `aria-label` en las casillas y en cada acción.
- `aria-busy` mientras carga y `aria-live="polite"` en el rango.

## Código

> **Ejemplos de referencia, sin compilar.** La receta lee los tokens `table.*`, `table-row.*` y `table-header-cell.*` del tema del DS. Los nombres de Chakra UI v3 (`Table.Root`, `Table.ScrollArea`, `Table.Caption`, `striped`, `stickyHeader`) son los de su documentación; las props propias del DS, por confirmar.

### Chakra UI · Pedidos con selección, orden y paginación

```tsx
import { Table, Text } from '@chakra-ui/react'
import { Checkbox, IconButton, Link, Pagination, Skeleton } from '@coppel/dsdd' // componentes del DS
// Iconos de la biblioteca del DSDD. Cómo llegan al código: PENDIENTE
import { IconChevronUp, IconChevronDown, IconDownload } from './iconos'

<Table.Root size="md" stickyHeader data-testid="orders-table">
  <Table.Caption captionSide="top">
    Pedidos recientes
    <Text>De los últimos 30 días</Text>
  </Table.Caption>
  <Table.Header>
    <Table.Row>
      <Table.ColumnHeader scope="col">
        <Checkbox size="md" labelHidden aria-label="Seleccionar todo" checked={todas} indeterminate={algunas} onCheckedChange={marcarTodas} />
      </Table.ColumnHeader>
      <Table.ColumnHeader scope="col">Pedido</Table.ColumnHeader>
      <Table.ColumnHeader scope="col" aria-sort={sortColumn === 'date' ? sortDirection : undefined}>
        <button type="button" onClick={() => ordenar('date')}>
          Fecha {sortColumn === 'date' && (sortDirection === 'ascending' ? <IconChevronUp aria-hidden /> : <IconChevronDown aria-hidden />)}
        </button>
      </Table.ColumnHeader>
      <Table.ColumnHeader scope="col" textAlign="end">Importe</Table.ColumnHeader>
      <Table.ColumnHeader scope="col" textAlign="end">Acciones</Table.ColumnHeader>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {pedidos.map((p) => (
      <Table.Row key={p.folio} data-selected={selectedRows.includes(p.folio) || undefined}>
        <Table.Cell>
          <Checkbox size="md" labelHidden aria-label={`Seleccionar pedido ${p.folio}`} checked={selectedRows.includes(p.folio)} onCheckedChange={() => alternar(p.folio)} />
        </Table.Cell>
        <Table.Cell><Link href={`/pedidos/${p.folio}`}>{p.folio}</Link></Table.Cell>
        <Table.Cell>{p.fecha}</Table.Cell>
        <Table.Cell textAlign="end" fontVariantNumeric="tabular-nums">{p.importe}</Table.Cell>
        <Table.Cell textAlign="end">
          <IconButton variant="tertiary-neutral" size="md" aria-label={`Descargar factura del pedido ${p.folio}`}><IconDownload aria-hidden /></IconButton>
        </Table.Cell>
      </Table.Row>
    ))}
  </Table.Body>
</Table.Root>
<Text aria-live="polite">1–20 de 240</Text>
<Pagination size="md" totalPages={12} page={page} onPageChange={(d) => setPage(d.page)} aria-label="Paginación de los pedidos" />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 19/11/2026 | Beta | Primera versión, desde la Table de producción como inventario de casos: semántica nativa, orden, selección con Checkbox, acciones con IconButton, carga con Skeleton, pie con Pagination y vista apilada en el teléfono |
| 0.2.0 | 16/12/2026 | Beta | La columna de acciones, con su título a la vista (CDS-T76) |
