---
# BORRADOR (19/11/2026). Lo propio de web; el contrato común está en table-row.contrato.json y la guía en table-row.guia.md.
component: table-row
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 19/11/2026
    base: Table.Row y Table.Cell de Chakra UI v3, dentro de la Table del DS
---

# TableRow · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Table.Row` |
| `data.value` | `key` de la fila y el valor que guarda `selectedRows` de la Table |
| `config.size` | El `size` de la Table |
| `config.striped` | Lo aplica `striped` de la Table en las filas pares (`:nth-of-type(even)`) |
| `config.selectable` | Lo aplica `selectionMode="multiple"` de la Table: la primera `Table.Cell` lleva el Checkbox |
| `config.rowHeader` | Lo aplica `rowHeader` de la Table: la primera celda es `<th scope="row">` |
| `state.selected` | `data-selected` en `Table.Row` (por confirmar el nombre que usa la receta), con el fondo de `table-row.selected.bg` y la franja |
| `accessibility.selectionLabel` | `aria-label` del Checkbox de la fila |

## Área táctil y texto

- La fila no se pulsa: lo que se pulsa dentro (la casilla, el Link y las acciones) lleva el área de su componente.
- Entre dos acciones de la misma fila, el hueco del IconButton: sus áreas no se pisan.
- El texto crece si aumenta el tamaño de letra del navegador, y la fila con él.

## Reglas de la plataforma

- Un `<tr>` con sus `<td>`. Sin `onClick` en la fila ni `role="button"`: abrir el registro es el `<a>` del Link.
- La franja de la fila seleccionada se pinta con `box-shadow: inset` en la primera celda, del ancho `table-row.indicator-width` y el color `table-row.indicator`, para no mover el contenido.
- El cursor solo cambia el fondo con `:hover` en una tabla sin `striped` y en una fila sin `data-selected`, en `table-row.transition-duration`; con `prefers-reduced-motion: reduce`, sin transición.
- Una celda de sí o no: el icono `check` o `close` con `aria-hidden="true"` y su texto («Incluido», «No incluido») en un elemento solo para el lector de pantalla.
- En una celda combinada, el dato principal y el secundario son dos líneas del mismo `<td>`, para que se lean juntos.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `row`, el nativo de `<tr>`.

**Lector de pantalla**

- Cada celda se anuncia con su cabecera de columna; la casilla, «Seleccionar pedido 1042, casilla, marcada».

## Código

> **Ejemplo de referencia, sin compilar.**

### Chakra UI · Una fila seleccionada con celda combinada

```tsx
<Table.Row data-selected data-testid="orders-table-row-1042">
  <Table.Cell><Checkbox size="md" labelHidden aria-label="Seleccionar pedido 1042" checked /></Table.Cell>
  <Table.Cell><Link href="/pedidos/1042">1042</Link></Table.Cell>
  <Table.Cell textAlign="end">
    <Text fontWeight="semibold">$12,499</Text>
    <Text color="text.body.secondary">12 meses</Text>
  </Table.Cell>
</Table.Row>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 19/11/2026 | Beta | Propuesta de /dsdd. Sustituye a la celda `.row` (`Type=.rowCell`) de la Table de producción |
| 0.2.0 | 16/12/2026 | Beta | El relleno de la celda de acciones, en `table-row.actions.padding-vertical` (CDS-T76) |
