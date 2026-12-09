# TableHeaderCell

## Definición

> **Borrador.** Propuesta de /dsdd (19/11/2026) sobre la celda `.row` (`Type=.rowHeader`) de la Table de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de web.

La TableHeaderCell nombra una columna de la Table y, si se puede, la ordena al pulsarla. **Nunca se usa suelta.** Quien sabe por qué
columna se ordena es la Table (`bindings.sortColumn` y `bindings.sortDirection`): la celda solo dice si es la ordenada y en qué
sentido (`state.sort`).

En Figma, su máster se llama `.TableHeaderCell` y no aparece en el panel de recursos: se edita desde la instancia de la Table.

Es **parte de la Table** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía de la Table. Su contrato es la
API de cada celda de cabecera, y se lee en la spec y en la ficha de la Table.

## Variantes y jerarquías

La TableHeaderCell no tiene variantes. Su tamaño es el `config.size` de la Table. Por columna se elige la alineación
(`config.align`: `start` o `end`, que vale para la cabecera y para sus celdas), si se puede ordenar (`config.sortable`) y si es una
columna compacta (`config.compact`), de datos de largo fijo, con menos relleno lateral.

## Anatomía

1. **Contenedor** (`container`): la celda, de `table-header-cell.size.<tamaño>.height` de alto mínimo y con el relleno lateral de la Table (`table.size.<tamaño>.padding-horizontal`, o `padding-horizontal-compact` con `config.compact`). Con `config.sortable`, toda ella es un botón: fondo en `table-header-cell.bg`, radio `table-header-cell.radius`.
2. **Título** (`label`): `data.label`, en `table-header-cell.text`, con `table-header-cell.size.<tamaño>.font-size` y en `table-header-cell.font-weight`, en tipo de frase.
3. **Indicador de orden** (`sort-indicator`): solo en la columna ordenada, chevron-up en `ascending` y chevron-down en `descending`, de `table-header-cell.size.<tamaño>.icon-size`, en `table-header-cell.icon`, a `table-header-cell.gap` del título.

**Otros tokens del componente.** Borde (transparente): `table-header-cell.border`. Tipografía: `table-header-cell.font-family`, `table-header-cell.line-height`. Foco: `table-header-cell.focus-ring`, `table-header-cell.focus-ring-width`, `table-header-cell.focus-ring-offset`. Movimiento: `table-header-cell.transition-duration`, `table-header-cell.transition-easing`. Qué pinta cada uno lo dice su descripción en `table-header-cell.tokens.json`.

## Estados

| Estado | Qué pasa |
|---|---|
| Sin ordenar | `state.sort` en `none`: el título, sin flecha. Es el punto de partida; una vez ordenada, la columna no vuelve a él al pulsarla. |
| Ordenada | `ascending` o `descending`: la flecha detrás del título y `aria-sort` en la celda. Lo pone la Table. |
| Hover y pulsado | Solo con `config.sortable`, en toda la celda: `table-header-cell.bg.hover` y `.active`, el sombreado de acción de apoyo. Sin él, la celda no responde. |
| Foco de teclado | El anillo `table-header-cell.focus-ring` dentro de la celda (`table-header-cell.focus-ring-offset` es cero: fuera lo taparían sus vecinas). |
| Deshabilitado | `state.disabled`, mientras la Table carga: el título en `table-header-cell.text.disabled`, sin cursor ni pulsado. Gana a hover y pulsado. |

## Accesibilidad

- Rol `columnheader`, con su ámbito de columna. Con `config.sortable`, dentro va un botón con el título, que activa el orden (`activate`: Intro o Espacio).
- La columna ordenada lleva `aria-sort` con su sentido; las demás, ninguno.
- Si el título va abreviado, `accessibility.label` lleva el nombre completo, que es el que se anuncia.
- La flecha es decorativa: el sentido lo dice `aria-sort`.
- El área que se pulsa es la celda entera, nunca menor que la mínima de web.
- Contraste, medido con `validar.mjs`: el título y la flecha sobre el fondo de la celda en reposo, con cursor y pulsada, en los dos temas, y el anillo de foco. No se ha probado con lector de pantalla: esta guía no lo certifica.

## Decisiones

- 19/11/2026 · Sale de la celda `.row` con `Type=.rowHeader` de producción («HEADER», en mayúsculas). Pasa a tipo de frase y a seminegrita: las mayúsculas sostenidas se leen peor.
- 19/11/2026 · Toda la celda es el botón que ordena, no solo la flecha (Carbon dice solo que «Sorting controls are located in the column headers»; React Aria ordena con `allowsSorting` en la columna): el área que se pulsa es grande y el título dice qué se ordena.
- 19/11/2026 · Dos sentidos y «sin ordenar» solo al principio (decisión de la Table). La flecha solo en la columna ordenada.
- 19/11/2026 · Comparte los roles de color del ListItem (`surface.raised` en reposo y el sombreado de apoyo al pasar y al pulsar): `dsdd-composicion-fuente.mjs` lo acusa como parecido (11 de 11 tokens del ListItem). Es a propósito: las dos son superficies que responden con el sombreado de una acción de apoyo. No es un ListItem: es la cabecera de una columna, con su orden y su rol `columnheader`, y no se compone.
- 19/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
