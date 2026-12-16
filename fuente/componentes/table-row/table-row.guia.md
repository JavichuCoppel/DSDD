# TableRow

## Definición

> **Borrador.** Propuesta de /dsdd (19/11/2026) sobre la celda `.row` (`Type=.rowCell`) de la Table de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de web.

La TableRow muestra un registro de la Table en una fila, con un dato por columna, y deja seleccionarlo y actuar sobre él. **Nunca se
usa suelta.** Quien guarda qué filas están seleccionadas es la Table (`bindings.selectedRows`): la fila solo dice si lo está
(`state.selected`).

En Figma, su máster se llama `.TableRow` y no aparece en el panel de recursos: se edita desde la instancia de la Table.

Es **parte de la Table** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía de la Table. Su contrato es la
API de cada fila, y se lee en la spec y en la ficha de la Table.

## Variantes y jerarquías

La TableRow no tiene variantes. Su tamaño es el `config.size` de la Table, y su situación la da ella: en reposo, de banda
(`config.striped`, en una de cada dos filas con el `config.striped` de la Table) o seleccionada (`state.selected`).

## Anatomía

1. **Contenedor** (`container`): la fila, de `table-row.size.<tamaño>.height` de alto mínimo, con fondo `table-row.<situación>.bg` y la línea `table-row.<situación>.border` debajo. Radio `table-row.radius`.
2. **Franja** (`indicator`): solo en la fila seleccionada, en su borde de inicio: `table-row.indicator`, de `table-row.indicator-width`.
3. **Casilla** (`select-row`): solo con `config.selectable`. Es un Checkbox con la etiqueta oculta, del `config.size` de la Table, en la primera celda.
4. **Cabecera de fila** (`row-header`): con `config.rowHeader`, la primera celda nombra la fila (el beneficio, el tipo de garantía, el rango de compra), en `table-row.emphasis-font-weight`.
5. **Celda** (`cell`): el dato de cada columna, en `table-row.<situación>.text`, con `table-row.size.<tamaño>.font-size` y `table-row.font-weight`, alineado como su cabecera. Relleno arriba y abajo, `table-row.size.<tamaño>.padding-vertical`; a los lados, el de la Table.
6. **Dato secundario** (`description`): en una celda combinada, debajo del principal (que va en `table-row.emphasis-font-weight`), a `table-row.description-gap`, en `table-row.description.text` y `table-row.size.<tamaño>.secondary-font-size`.
7. **Icono de sí o no** (`icon`): un ✓ (check, en `table-row.included.icon`) o un ✗ (close, en `table-row.excluded.icon`), de `table-row.size.<tamaño>.icon-size`, siempre con su texto oculto a la vista: «Incluido» o «No incluido».
8. **Enlace** (`link`): si el registro tiene página propia, su dato principal es un Link `md`, con sus tokens.
9. **Acciones** (`actions`): en la última columna, hasta tres IconButton tertiary-neutral del `config.size` de la Table, con sus tokens. Su celda lleva `table-row.actions.padding-vertical` arriba y abajo, menos que las demás: los botones ya miden casi el alto de la fila.

**Otros tokens del componente.** Tipografía: `table-row.font-family`, `table-row.line-height`. Movimiento: `table-row.transition-duration`, `table-row.transition-easing`. Qué pinta cada uno lo dice su descripción en `table-row.tokens.json`.

## Estados

| Estado | Qué pasa |
|---|---|
| Reposo | `table-row.default`: fondo `surface.raised` y el dato en `text.body.default`. |
| Banda | `config.striped`: fondo `table-row.striped.bg`, el gris del fondo de página. No cambia con el cursor. |
| Hover | Solo en una tabla sin bandas y si no está seleccionada: la fila toma `table-row.default.bg.hover`, un gris, como ayuda para seguirla. No se pulsa: no hay pulsado ni foco de la fila. |
| Seleccionada | `state.selected`: fondo `table-row.selected.bg`, la franja y la casilla marcada. No cambia con el cursor. |
| Celda de sí o no | Un ✓ o un ✗ con su texto oculto a la vista; la forma los distingue sin el color. |
| Lo que se pulsa dentro | La casilla, el Link y las acciones responden solos, con sus tokens: el cursor, el pulsado y el foco de cada uno. |

## Accesibilidad

- Rol `row`. La fila no se enfoca ni se pulsa: Tab recorre su casilla, su Link y sus acciones, en ese orden.
- La casilla se llama «Seleccionar» y el dato principal (`accessibility.selectionLabel`), y se marca con Espacio (`toggle`). El Link y las acciones se activan con Intro (`activate`).
- La fila seleccionada no depende del color: la casilla marcada. El fondo y la franja la refuerzan.
- Cada acción es un IconButton con su nombre accesible, que dice sobre qué registro actúa si hace falta («Descargar factura del pedido 1042»).
- Los contrastes de todo lo que va encima de cada fondo de la fila están en la guía de la Table. No se ha probado con lector de pantalla: esta guía no lo certifica.

## Decisiones

- 19/11/2026 · Sale de la celda `.row` con `Type=.rowCell` de producción («Text»). La fila es la unidad, no la celda: es la que se selecciona y la que se apila en el teléfono.
- 19/11/2026 · La fila no se pulsa entera: lleva casilla, enlace o acciones, y nada interactivo va dentro de algo que se pulsa. Abrir el registro es su Link.
- 19/11/2026 · El cursor solo resalta la fila en una tabla sin bandas y sin seleccionar, con un gris que deja ver el sombreado azul de la casilla y de las acciones (decisión y medidas en la guía de la Table).
- 19/11/2026 · La franja de la fila seleccionada (R-B-032) va en `border.selected`, el rol del borde de lo elegido, a 4,68:1 en Light y 5,55:1 en Dark sobre su fondo.
- 19/11/2026 · Cabecera de fila (`config.rowHeader`, lo pone la Table) y celda de sí o no con su texto: los casos de la comparación de beneficios de Coppel.com. Las celdas se alinean arriba, para el texto largo de las garantías.
- 19/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 16/12/2026 · **El relleno de la celda de acciones, a token** (CDS-T76): `table-row.actions.padding-vertical`, 4. En Figma era una medida suelta y en el site, el relleno de una celda de texto, que hacía la fila con acciones más alta que las demás.
