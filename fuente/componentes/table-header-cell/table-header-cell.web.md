---
# BORRADOR (19/11/2026). Lo propio de web; el contrato común está en table-header-cell.contrato.json y la guía en table-header-cell.guia.md.
component: table-header-cell
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 19/11/2026
    base: Table.ColumnHeader de Chakra UI v3, dentro de la Table del DS
---

# TableHeaderCell · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Table.ColumnHeader` |
| `data.label` | El texto de `Table.ColumnHeader` (o del `<button>` de dentro, si ordena) |
| `config.size` | El `size` de la Table |
| `config.align` | `textAlign` de `Table.ColumnHeader` (`start` o `end`), y el mismo en las celdas de su columna |
| `config.sortable` | Prop propia `sortable`: pinta un `<button type="button">` que ocupa la celda |
| `config.compact` | Prop propia `compact`: el relleno lateral de `table.size.<tamaño>.padding-horizontal-compact` en la cabecera y en su columna |
| `state.sort` | `aria-sort` del `<th>` (`ascending` o `descending`; sin atributo en `none`) y la flecha |
| `state.disabled` | `disabled` del `<button>` |
| `accessibility.label` | `aria-label` del `<button>` (o `<abbr title>` en el título abreviado; por confirmar cuál prefiere el equipo de desarrollo) |

## Área táctil y texto

- La cabecera que ordena en `sm`: su área táctil, 40 × 40 px como mínimo, la celda entera.
- La cabecera que ordena en `md`: su área táctil, 48 × 48 px como mínimo.
- El título crece si aumenta el tamaño de letra del navegador, y la celda con él.

## Reglas de la plataforma

- Siempre un `<th scope="col">`. Si ordena, dentro va un `<button type="button">` que ocupa toda la celda; la flecha, con `aria-hidden="true"`.
- `aria-sort` solo en la columna ordenada.
- El anillo de foco, con `:focus-visible` y `outline-offset` de `table-header-cell.focus-ring-offset` (cero): queda dentro de la celda.
- El color pasa de un estado a otro en `table-header-cell.transition-duration`, con `table-header-cell.transition-easing`; con `prefers-reduced-motion: reduce`, sin transición.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `columnheader`, el nativo de `<th scope="col">`; el botón de dentro, `button`.

**Lector de pantalla**

- «Fecha, botón, orden descendente» en la columna ordenada; «Importe, botón» en una que se puede ordenar y no lo está.

## Código

> **Ejemplo de referencia, sin compilar.**

### Chakra UI · Una cabecera que ordena

```tsx
<Table.ColumnHeader scope="col" textAlign="end" aria-sort={sort === 'none' ? undefined : sort} data-testid="orders-table-amount">
  <button type="button" onClick={onPress}>
    Importe {sort === 'ascending' ? <IconChevronUp aria-hidden /> : sort === 'descending' ? <IconChevronDown aria-hidden /> : null}
  </button>
</Table.ColumnHeader>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 19/11/2026 | Beta | Propuesta de /dsdd. Sustituye a la celda `.row` (`Type=.rowHeader`) de la Table de producción |
