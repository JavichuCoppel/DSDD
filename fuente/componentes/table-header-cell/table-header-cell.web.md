---
# IMPLEMENTADO (19/12/2026). Lo propio de web; el contrato común está en table-header-cell.contrato.json y la guía en table-header-cell.guia.md.
component: table-header-cell
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.0
    updated: 19/12/2026
    base: DsTable.HeaderCell de @coppel/dsdd/componentes, sobre Table.ColumnHeader de Chakra UI v3, dentro de la DsTable
---

# TableHeaderCell · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsTable.HeaderCell` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en el `<th>` |
| `data.label` | `label`: el texto del `<th>`, o del `<button>` de dentro si ordena |
| `config.size` | El `size` de la `DsTable` |
| `config.align` | `align` (`start` o `end`): alinea la cabecera y las celdas de su columna |
| `config.sortable` | `sortable`: dentro del `<th>`, un `<button type="button">` que ocupa la celda |
| `config.compact` | `compact`: el relleno lateral de `table.size.<tamaño>.padding-horizontal-compact` en la cabecera y en su columna, sin partir el dato |
| `state.sort` | Lo pone la `DsTable` con su `sortColumn` y `sortDirection`: `aria-sort` del `<th>` (sin atributo en `none`) y la flecha `chevron-up` o `chevron-down` |
| `state.disabled` | `disabled`: el `<button>` deshabilitado, con los colores de `table-header-cell.*.disabled` |
| `accessibility.label` | `aria-label`: en el `<button>` si ordena; si no, en el `<th>` |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `column` | `string` | — | El identificador de la columna, el que guarda `sortColumn` de la `DsTable`. |

## Área táctil y texto

- La cabecera que ordena en `sm`: su área táctil, la celda entera, 40 px de alto como mínimo.
- La cabecera que ordena en `md`: su área táctil, 48 px de alto como mínimo.
- El título crece si aumenta el tamaño de letra del navegador, y la celda con él.

## Reglas de la plataforma

- Siempre un `<th scope="col">`. Si ordena, dentro va un `<button type="button">` que ocupa toda la celda; la flecha va detrás del título, con `aria-hidden="true"`.
- `aria-sort` solo en la columna ordenada.
- El anillo de foco, con `:focus-visible` y `outline-offset` de `table-header-cell.focus-ring-offset`: queda dentro de la celda.
- El color pasa de un estado a otro en `table-header-cell.transition-duration`, con `table-header-cell.transition-easing`; con `prefers-reduced-motion: reduce`, sin transición.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `columnheader`, el nativo de `<th scope="col">`; el botón de dentro, `button`.

**Lector de pantalla**

- «Fecha, botón, orden descendente» en la columna ordenada; «Importe, botón» en una que se puede ordenar y no lo está.

## Código

### Una cabecera que ordena, alineada al final

```
import { DsTable } from '@coppel/dsdd/componentes'

<DsTable title="Pedidos recientes" defaultSortColumn="amount" defaultSortDirection="descending">
  <DsTable.HeaderCell column="amount" label="Importe" align="end" sortable data-testid="orders-table-amount" />
  …
</DsTable>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 19/11/2026 | Beta | Propuesta de /dsdd. Sustituye a la celda `.row` (`Type=.rowHeader`) de la Table de producción |
| 0.2.0 | 15/12/2026 | Beta | Implementado en `@coppel/dsdd/componentes` como `DsTable.HeaderCell`. Resuelto el «por confirmar»: `accessibility.label` es el `aria-label` del botón (o del `<th>` si no ordena) |
| 0.3.0 | 19/12/2026 | Beta | CDS-T76: la cabecera «Acciones» es visualmente visible en escritorio (la cobertura lo comprueba por geometría) |
