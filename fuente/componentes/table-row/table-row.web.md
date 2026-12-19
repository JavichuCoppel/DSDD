---
# IMPLEMENTADO (19/12/2026). Lo propio de web; el contrato común está en table-row.contrato.json y la guía en table-row.guia.md.
component: table-row
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.0
    updated: 19/12/2026
    base: DsTable.Row y DsTable.Cell de @coppel/dsdd/componentes, sobre Table.Row y Table.Cell de Chakra UI v3, dentro de la DsTable
---

# TableRow · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsTable.Row` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en el `<tr>` |
| `data.value` | `value`: el valor que guarda `selectedRows` de la `DsTable` |
| `config.size` | El `size` de la `DsTable` |
| `config.striped` | Lo aplica `striped` de la `DsTable` en las filas pares (`:nth-of-type(even)`) |
| `config.selectable` | Lo aplica `selectionMode="multiple"` de la `DsTable`: la primera celda lleva un `DsCheckbox` del tamaño de la tabla |
| `config.rowHeader` | Lo aplica `rowHeader` de la `DsTable`: la primera celda de datos es `<th scope="row">` |
| `state.selected` | Lo pone la `DsTable` con su `selectedRows`: `data-selected` en el `<tr>`, con el fondo de `table-row.selected.bg` y la franja |
| `accessibility.selectionLabel` | `selectionLabel`: la etiqueta, oculta a la vista, del `DsCheckbox` de la fila |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `DsTable.Cell` | Componente | — | Cada celda de la fila, en el orden de las columnas: con `description`, combinada; con `included`, de sí o no; con `href`, un `DsLink` `md`; con `actions`, hasta tres `DsIconButton` `tertiary-neutral`. |

## Área táctil y texto

- La fila no se pulsa: lo que se pulsa dentro (la casilla, el enlace y las acciones) lleva el área de su componente.
- Entre dos acciones de la misma fila, el hueco de `table-header-cell.gap`: sus áreas no se pisan.
- El texto crece si aumenta el tamaño de letra del navegador, y la fila con él.

## Reglas de la plataforma

- Un `<tr>` con sus `<td>`. Sin `onClick` en la fila ni `role="button"`: abrir el registro es el `<a>` del `DsLink`.
- La franja de la fila seleccionada se pinta con `box-shadow: inset` en la primera celda, del ancho `table-row.indicator-width` y el color `table-row.indicator`, para no mover el contenido.
- El cursor solo cambia el fondo con `:hover` en una tabla sin `striped` y en una fila sin `data-selected`, en `table-row.transition-duration`; con `prefers-reduced-motion: reduce`, sin transición.
- Una celda de sí o no: el icono `check` o `close` con `aria-hidden="true"` y su texto («Incluido», «No incluido») en un elemento solo para el lector de pantalla.
- En una celda combinada, el dato principal y el secundario son dos líneas del mismo `<td>`, para que se lean juntos.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `row`, el nativo de `<tr>`.

**Lector de pantalla**

- Cada celda se anuncia con su cabecera de columna; la casilla, «Seleccionar pedido 1042, casilla, marcada».

## Código

### Una fila con celda combinada, de sí o no y una acción

```
import { DsTable } from '@coppel/dsdd/componentes'

<DsTable title="Pedidos recientes" selectionMode="multiple" defaultSelectedRows={['1042']}>
  …
  <DsTable.Row value="1042" selectionLabel="Seleccionar pedido 1042" data-testid="orders-table-row-1042">
    <DsTable.Cell href="/pedidos/1042">1042</DsTable.Cell>
    <DsTable.Cell description="12 meses">$12,499</DsTable.Cell>
    <DsTable.Cell included includedLabel="Entregado" excludedLabel="No entregado" />
    <DsTable.Cell actions={[{ label: 'Ver el pedido 1042', icon: <IconoVer />, onPress: abrir }]} />
  </DsTable.Row>
</DsTable>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 19/11/2026 | Beta | Propuesta de /dsdd. Sustituye a la celda `.row` (`Type=.rowCell`) de la Table de producción |
| 0.2.0 | 16/12/2026 | Beta | El relleno de la celda de acciones, en `table-row.actions.padding-vertical` (CDS-T76) |
| 0.3.0 | 19/12/2026 | Beta | Implementado en `@coppel/dsdd/componentes` como `DsTable.Row`, con sus `DsTable.Cell`. Resuelto el «por confirmar»: la fila seleccionada se marca con `data-selected` |
