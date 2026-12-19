# Table · Web

**Versión del contrato:** 0.2.0 · **Categoría:** containers · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Ordena registros en filas y columnas para que se puedan leer, comparar, ordenar y seleccionar: cada fila es un registro y cada columna, un dato de todos ellos.

> **Borrador.** Propuesta de /dsdd (19/11/2026) sobre la Table de producción (Web), las reglas de UX Movement y lo que hacen Carbon, React Aria, USWDS, GOV.UK, Atlassian y Chakra UI. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de web.

La Table ordena registros en filas y columnas para que se puedan leer, comparar, ordenar y seleccionar: cada fila es un registro (un pedido, un cliente, un movimiento del crédito) y cada columna, un dato de todos ellos. Es una tabla de datos, no una rejilla para maquetar: si las filas no tienen los mismos datos, no es una tabla.

Su vecino más parecido es el **ListItem**, que también apila registros, pero cada uno con un solo dato principal y sin columnas que comparar. Y lo que en las apps enseña pares de dato y valor (la ficha de un producto) es la **DescriptionList**, otro componente. Lo que rodea a la tabla —la búsqueda, los filtros, las acciones sobre varias filas, las vistas guardadas o la vista de tarjetas— es del pattern de datos (CDS-T43), que la compone.

Es **solo de web**. En las apps no existe: en un teléfono no caben las columnas (decisión del responsable del DSDD, 15/11/2026).

Tiene dos partes con contrato propio, que nunca se usan sueltas: la **TableHeaderCell**, cada celda de la cabecera, con su orden, y la **TableRow**, cada fila, con su selección y sus celdas.

Esta spec se genera desde `componentes/table/table.contrato.json`, `componentes/table/table.guia.md`, `componentes/table/table.web.md`, `tokens/componentes/table.tokens.json`, `componentes/table-header-cell/table-header-cell.contrato.json`, `componentes/table-header-cell/table-header-cell.guia.md`, `componentes/table-header-cell/table-header-cell.web.md`, `tokens/componentes/table-header-cell.tokens.json`, `componentes/table-row/table-row.contrato.json`, `componentes/table-row/table-row.guia.md`, `componentes/table-row/table-row.web.md`, `tokens/componentes/table-row.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

Los cuatro primeros son los de Coppel.com hoy; los demás, los que la tabla también cubre, apagados por defecto.

- **Comparar opciones:** «Beneficios de ser Cliente Digital», con el beneficio como cabecera de fila (`config.rowHeader`) y una columna
  por tipo de cliente, «Sin crédito» y «Con crédito», con ✓ o ✗ en cada celda y su texto («Incluido», «No incluido»).
- **Texto que se lee:** «Diferencias entre los tipos de garantías», con el tipo como cabecera de fila y la duración, los productos y la
  cobertura en texto de varias líneas.
- **Tarifas:** los rangos de compra como cabecera de fila y los porcentajes alineados a la derecha («De $1,000 a $4,999», «5%»), con una
  nota debajo de la tabla, no dentro: «Limitado a 1,000 bonificaciones».
- **Pares de dato y valor** (las especificaciones de un producto): no es una Table, es la DescriptionList.
- **Registros que se gestionan:** los pedidos de una persona en Mi cuenta o un listado de un panel interno, que se ordenan, se
  seleccionan y se reparten en páginas. Producción no tiene ningún caso de orden, selección ni acciones de fila: la tabla los trae
  porque los usan todos los sistemas de referencia y las reglas de UX Movement, y van apagados por defecto.

Hay una tabla por conjunto de registros, con su título. Si una pantalla lleva dos, cada una con el suyo.

### Cuándo usarlo

```ejemplo
comparison description: Beneficios de ser Cliente Digital
long-text: Diferencias entre los tipos de garantías
rates: Bonificación por compra
simple description selection link actions pagination: Pedidos recientes
```

- Con un título visible que diga qué registros lleva: es el nombre de la tabla.
- Las cabeceras en tipo de frase, cortas; si hay que abreviarlas, con el nombre completo para el lector de pantalla.
- Los números y los importes alineados a la derecha, y su cabecera también.
- Si se puede ordenar, empieza ordenada por la columna que más ayuda a decidir, para que la flecha diga que se puede.
- Dos datos que se leen juntos, en una celda combinada: el principal arriba y el secundario debajo.
- En una comparación, la primera columna es cabecera de fila.
- Un ✓ o un ✗ siempre con su texto: «Incluido» o «No incluido».
- Por debajo del punto de corte sm, cada registro apilado; scroll solo para comparar registros dato a dato.

### Cuándo no usarlo

- Para maquetar: si no hay registros con los mismos datos, no es una tabla.
- En las apps: allí los pares de dato y valor son la DescriptionList.
- Toda la fila pulsable si lleva casilla, enlace o acciones: nada interactivo dentro de algo que se pulsa.
- Más de tres acciones visibles por fila.
- Cabeceras en mayúsculas sostenidas.
- Una tabla vacía sin mensaje, ni un Spinner en lugar de las filas mientras carga.
- Texto centrado: cada columna se alinea al inicio o al final según su dato.

## Anatomía

```ejemplo
simple description selection link actions pagination: Pedidos recientes
```

1. **Contenedor** (`container`): la tabla entera, sobre `table.bg`. Con `config.mobileLayout` en `scroll`, se desplaza a lo ancho dentro de su contenedor con la primera columna fija.
2. **Título** (`caption`): `data.title`, en `table.caption.text`, con `table.caption.font-size` y `table.caption.font-weight`. Es el nombre accesible de la tabla.
3. **Descripción** (`description`): `data.description`, en `table.description.text`, a `table.caption.gap` del título.
4. **Cabecera** (`header`): una TableHeaderCell por columna, también la de las acciones («Acciones»), con la línea `table.header.border` de `table.header.border-width` debajo. Con `config.stickyHeader`, fija en `table.header.layer`.
5. **Seleccionar todo** (`select-all`): solo con `config.selectionMode` en `multiple`. Es un Checkbox con la etiqueta oculta, del `config.size` de la tabla, en la primera celda de la cabecera; indeterminado si solo hay algunas filas marcadas.
6. **Cuerpo** (`body`): las filas, cada una una TableRow con sus tokens `table-row.*`.
7. **Carga** (`loading-indicator`): con `state.loading`, filas de Skeleton text en lugar de los datos, una por fila esperada (cinco si no se sabe).
8. **Mensaje de vacía** (`empty-message`): `data.emptyMessage`, centrado en el cuerpo, en `table.empty-message.text` y `table.empty-message.font-size`, con `table.empty-message.padding-vertical` arriba y abajo.
9. **Pie** (`footer`): con `config.showPagination`, el rango al inicio y el Pagination al final, a `table.footer.gap`.
10. **Rango** (`range`): «1–20 de 240», en `table.range.text` y `table.range.font-size`, calculado de `bindings.page`, `config.pageSize` y `data.totalRows`.
11. **Paginación** (`pagination`): es un Pagination numbered del `config.size` de la tabla, con sus tokens.

Entre el título y la tabla, entre la tabla y el pie, y entre las líneas de carga, `table.gap`. El relleno lateral de cada celda es `table.size.<tamaño>.padding-horizontal`, el mismo en la cabecera y en las filas para que las columnas casen.

**Otros tokens del componente.** Tipografía: `table.font-family`, `table.font-weight`, `table.line-height`. Vista apilada del teléfono: `table.stacked.label.text`, `table.stacked.gap`, `table.stacked.padding`, `table.stacked.pair-gap`. Qué pinta cada uno lo dice su descripción en `table.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | La tabla entera, sobre table.bg. Cómo se ve en el teléfono lo dice config.mobileLayout. |
| `caption` | text | Siempre | No | El título visible (data.title), que es también el nombre accesible de la tabla. |
| `description` | text | Con `data.description` | No | Una frase bajo el título que dice qué recoge la tabla o de cuándo son los datos. |
| `header` | container | Siempre | No | La fila de cabecera: una TableHeaderCell por columna, con la línea table.header.border debajo. Con config.stickyHeader queda fija arriba al desplazarse. |
| `select-all` | control | Con `config.selectionMode` | Sí | Solo con config.selectionMode multiple: es un Checkbox con la etiqueta oculta, del config.size de la Table. Marca o desmarca las filas de la página; indeterminado si hay algunas. |
| `body` | slot | Siempre | No | Las filas de datos, cada una una TableRow del mismo config.size. Con config.striped, una de cada dos es banda. |
| `loading-indicator` | indicator | Con `state.loading` | No | Mientras carga: filas de Skeleton text en lugar de los datos, con la cabecera a la vista. |
| `empty-message` | text | Opcional | No | Sin filas y sin cargar: data.emptyMessage, centrado en el cuerpo, bajo la cabecera. |
| `footer` | container | Con `config.showPagination` | No | Solo con config.showPagination: el pie, con el rango al inicio y el Pagination al final. |
| `range` | text | Con `config.showPagination` | No | «1–20 de 240»: las filas que se ven y el total (data.totalRows). Se anuncia al cambiar de página. |
| `pagination` | control | Con `config.showPagination` | Sí | Es un Pagination numbered del config.size de la Table, con data.totalPages calculado de data.totalRows y config.pageSize. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, orders-table).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `title` | string | — | — | Sí | `caption` | — | El título de la tabla, en tipo de frase: dice qué registros lleva («Pedidos recientes»). Es su nombre accesible. Como mucho, 6 palabras. |
| `description` | string | — | — | No | `description` | — | Una frase opcional bajo el título: de qué periodo son los datos o qué se puede hacer con ellos. Como mucho, 20 palabras. |
| `emptyMessage` | string | — | `No hay resultados` | No | `empty-message` | — | El mensaje de la tabla sin filas. Dice qué está vacío y, si se puede, por qué: «Aún no tienes pedidos». Como mucho, 12 palabras. |
| `totalRows` | number | — | — | No | `range` | — | Cuántos registros hay en total, en todas las páginas: es el «de 240» del rango y, con config.pageSize, el total de páginas del Pagination. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `sortColumn` | string | — | `onSortColumnChange` | `header` | El identificador de la columna por la que se ordena; vacío, sin ordenar. La persona lo cambia al pulsar la cabecera de otra columna que se puede ordenar. |
| `sortDirection` | enum | `ascending` | `onSortDirectionChange` | `header` | El sentido del orden de bindings.sortColumn. Pulsar la columna ordenada lo invierte; pulsar otra la ordena en ascending. |
| `selectedRows` | list de string | `[]` | `onSelectionChange` | `body` | Los data.value de las filas marcadas, con config.selectionMode multiple. La persona los cambia con la casilla de cada fila o con la de seleccionar todo. |
| `page` | number | `1` | `onPageChange` | `pagination` | La página que se ve, con config.showPagination: un entero entre 1 y el total de páginas. Es el bindings.page del Pagination del pie. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` | `md` | No | `container` | `table-row.size.*` · `table-header-cell.size.*` · `table.size.*` | Densidad: alto de filas y cabecera y relleno de las celdas. md por defecto; sm para tablas largas. Las partes compuestas toman el mismo tamaño. |
| `selectionMode` | enum | `none` · `multiple` | `none` | No | `body` | — | none, por defecto: sin selección. multiple: una casilla por fila y la de seleccionar todo; lo seleccionado, en bindings.selectedRows. |
| `mobileLayout` | enum | `stacked` · `scroll` | `stacked` | No | `container` | — | Por debajo del punto de corte sm. stacked, por defecto: cada registro, un bloque de pares cabecera–valor. scroll: desplazamiento a lo ancho con la primera columna fija, para comparar. |
| `pageSize` | number | — | `20` | No | `range` | — | Cuántas filas lleva cada página, con config.showPagination: da el rango y, con data.totalRows, el total de páginas. |
| `stickyHeader` | boolean | — | `false` | No | `header` | — | La cabecera se queda fija arriba al desplazar una tabla larga, para no perder qué es cada columna. |
| `rowHeader` | boolean | — | `false` | No | `body` | — | La primera columna nombra cada fila (th scope="row"): el beneficio en una comparación, el tipo de garantía o el rango de compra. Su dato va en seminegrita. |
| `striped` | boolean | — | `false` | No | `body` | — | Bandas: una fila de cada dos con table-row.striped. Con bandas, las filas no cambian con el cursor. |
| `showPagination` | boolean | — | `false` | No | `footer` | — | Enseña el pie con el rango y el Pagination. Sin él, la tabla lleva todas sus filas. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `loading` | boolean | — | `false` | No | `loading-indicator` | — | Los datos están cargando: filas de Skeleton, la tabla ocupada y nada responde. Lo declara quien la usa. Anula: `interactions`. |

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `select-all` | `hover` · `press` · `keyboard-focus` |
| `pagination` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `table` · teclado: `activate` · `toggle`.

Sin propiedades en esta parte.

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onSortColumnChange` | event · lleva `string` | — | — | No | — | — | Se emite con el identificador de la columna al ordenar por otra. Aviso de cambio de bindings.sortColumn. |
| `onSortDirectionChange` | event · lleva `string` | — | — | No | — | — | Se emite con el sentido nuevo (ascending o descending) cuando cambia. Aviso de cambio de bindings.sortDirection. |
| `onSelectionChange` | event · lleva `list` | — | — | No | — | — | Se emite al marcar o desmarcar una casilla, con la lista nueva de data.value seleccionados. Es el aviso de cambio de bindings.selectedRows. |
| `onPageChange` | event · lleva `number` | — | — | No | — | — | Se emite con la página nueva al cambiarla en el Pagination del pie. Es el aviso de cambio de bindings.page. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.showPagination` = `true` | que esté `data.totalRows` | error | Con config.showPagination, la tabla necesita data.totalRows para el rango y el total de páginas. |
| `config.selectionMode` = `none` | que no esté `bindings.selectedRows` | warning | Sin config.selectionMode multiple las filas no se seleccionan: bindings.selectedRows no hace nada. |

## Partes con contrato propio

### TableHeaderCell · `table-header-cell`

Nombra una columna de la Table y, si se puede, la ordena al pulsarla. Nunca se usa suelta: vive en la cabecera de la Table.

> **Borrador.** Propuesta de /dsdd (19/11/2026) sobre la celda `.row` (`Type=.rowHeader`) de la Table de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de web.

La TableHeaderCell nombra una columna de la Table y, si se puede, la ordena al pulsarla. **Nunca se usa suelta.** Quien sabe por qué columna se ordena es la Table (`bindings.sortColumn` y `bindings.sortDirection`): la celda solo dice si es la ordenada y en qué sentido (`state.sort`).

En Figma, su máster se llama `.TableHeaderCell` y no aparece en el panel de recursos: se edita desde la instancia de la Table.

Es **parte de la Table** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía de la Table. Su contrato es la API de cada celda de cabecera, y se lee en la spec y en la ficha de la Table.

#### Anatomía

1. **Contenedor** (`container`): la celda, de `table-header-cell.size.<tamaño>.height` de alto mínimo y con el relleno lateral de la Table (`table.size.<tamaño>.padding-horizontal`, o `padding-horizontal-compact` con `config.compact`). Con `config.sortable`, toda ella es un botón: fondo en `table-header-cell.bg`, radio `table-header-cell.radius`.
2. **Título** (`label`): `data.label`, en `table-header-cell.text`, con `table-header-cell.size.<tamaño>.font-size` y en `table-header-cell.font-weight`, en tipo de frase.
3. **Indicador de orden** (`sort-indicator`): solo en la columna ordenada, chevron-up en `ascending` y chevron-down en `descending`, de `table-header-cell.size.<tamaño>.icon-size`, en `table-header-cell.icon`, a `table-header-cell.gap` del título.

**Otros tokens del componente.** Borde (transparente): `table-header-cell.border`. Tipografía: `table-header-cell.font-family`, `table-header-cell.line-height`. Foco: `table-header-cell.focus-ring`, `table-header-cell.focus-ring-width`, `table-header-cell.focus-ring-offset`. Movimiento: `table-header-cell.transition-duration`, `table-header-cell.transition-easing`. Qué pinta cada uno lo dice su descripción en `table-header-cell.tokens.json`.

#### Variantes y jerarquías

La TableHeaderCell no tiene variantes. Su tamaño es el `config.size` de la Table. Por columna se elige la alineación (`config.align`: `start` o `end`, que vale para la cabecera y para sus celdas), si se puede ordenar (`config.sortable`) y si es una columna compacta (`config.compact`), de datos de largo fijo, con menos relleno lateral.

#### API

##### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | Sí | La celda de cabecera, del alto de las filas. Con config.sortable, toda ella es un botón que ordena y responde al cursor y al pulsar; sin él, es texto. |
| `label` | text | Siempre | No | El título de la columna (data.label), en seminegrita y en tipo de frase. |
| `sort-indicator` | icon | Con `state.sort` | No | Solo en la columna ordenada: chevron-up en ascending y chevron-down en descending, detrás del título. |

##### componentId · lo da quien lo usa

Obligatorio. Identificador de la celda para los tests (por ejemplo, orders-table-date).

##### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | Sí | `label` | — | El título de la columna: una palabra o dos, en tipo de frase («Fecha», «Importe»). Como mucho, 3 palabras. |

##### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

##### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` | `md` | No | `container` | `table-header-cell.size.*` | El config.size de la Table: lo pone ella, igual en todas sus celdas. |
| `align` | enum | `start` · `end` | `start` | No | `container` | — | Alineación de la columna entera, cabecera y celdas: start para texto y fechas; end para números e importes, que así casan por las unidades. |
| `sortable` | boolean | — | `false` | No | `container` | — | La columna se puede ordenar: la celda es un botón y la Table emite onSortColumnChange u onSortDirectionChange al pulsarla. |
| `compact` | boolean | — | `false` | No | `container` | — | Columna de datos de largo fijo (fechas, importes, folios, estados): relleno lateral reducido, table.size.\<tamaño>.padding-horizontal-compact. |

##### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `sort` | enum | `none` · `ascending` · `descending` | `none` | No | `sort-indicator` | `table-header-cell.icon.*` | Si la Table se ordena por esta columna y en qué sentido; lo pone la Table. none solo es el punto de partida: pulsar ordena en ascending y después alterna. |
| `disabled` | boolean | — | `false` | No | `container` | — | No se puede ordenar, por ejemplo mientras la Table carga. No responde al cursor ni avisa. Anula: `interactions`. |

##### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `container` | `hover` · `press` · `keyboard-focus` |

##### accessibility · lo que se anuncia

Rol `columnheader` · teclado: `activate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | `label` | — | El nombre completo de la columna cuando data.label va abreviado («Cantidad» para «Cant.»): es el que se anuncia. |

##### events · qué avisa

Sin propiedades en esta parte.

##### validation · cómo se valida

No aplica: solo se validan los campos.

##### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.sortable` = `false` | que no esté `state.sort` | warning | Una columna que no se puede ordenar no lleva state.sort. |

#### Estados

| Estado | Qué pasa |
|---|---|
| Sin ordenar | `state.sort` en `none`: el título, sin flecha. Es el punto de partida; una vez ordenada, la columna no vuelve a él al pulsarla. |
| Ordenada | `ascending` o `descending`: la flecha detrás del título y `aria-sort` en la celda. Lo pone la Table. |
| Hover y pulsado | Solo con `config.sortable`, en toda la celda: `table-header-cell.bg.hover` y `.active`, el sombreado de acción de apoyo. Sin él, la celda no responde. |
| Foco de teclado | El anillo `table-header-cell.focus-ring` dentro de la celda (`table-header-cell.focus-ring-offset` es cero: fuera lo taparían sus vecinas). |
| Deshabilitado | `state.disabled`, mientras la Table carga: el título en `table-header-cell.text.disabled`, sin cursor ni pulsado. Gana a hover y pulsado. |

#### Accesibilidad

- Rol `columnheader`, con su ámbito de columna. Con `config.sortable`, dentro va un botón con el título, que activa el orden (`activate`: Intro o Espacio).
- La columna ordenada lleva `aria-sort` con su sentido; las demás, ninguno.
- Si el título va abreviado, `accessibility.label` lleva el nombre completo, que es el que se anuncia.
- La flecha es decorativa: el sentido lo dice `aria-sort`.
- El área que se pulsa es la celda entera, nunca menor que la mínima de web.
- Contraste, medido con `validar.mjs`: el título y la flecha sobre el fondo de la celda en reposo, con cursor y pulsada, en los dos temas, y el anillo de foco. No se ha probado con lector de pantalla: esta guía no lo certifica.

##### En Web

- **Nivel WCAG:** AA · **Rol:** `columnheader`, el nativo de `<th scope="col">`; el botón de dentro, `button`.

**Lector de pantalla**

- «Fecha, botón, orden descendente» en la columna ordenada; «Importe, botón» en una que se puede ordenar y no lo está.

#### Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `table-header-cell.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | — |
| `table-header-cell.bg.hover` | color | `surface.states.hover-subtle` | #CAD2F3 | #0B1542 | — |
| `table-header-cell.bg.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | — |
| `table-header-cell.bg.disabled` | color | `surface.raised` | #FFFFFF | #2E2E2E | — |
| `table-header-cell.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `table-header-cell.text.hover` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `table-header-cell.text.active` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `table-header-cell.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `table-header-cell.border.default` | color | `action.tertiary.border.default` | #000000 · 0 % | #000000 · 0 % | — |
| `table-header-cell.border.hover` | color | `action.tertiary.border.hover` | #000000 · 0 % | #000000 · 0 % | — |
| `table-header-cell.border.active` | color | `action.tertiary.border.active` | #000000 · 0 % | #000000 · 0 % | — |
| `table-header-cell.border.disabled` | color | `action.tertiary.border.disabled` | #000000 · 0 % | #000000 · 0 % | — |
| `table-header-cell.icon.default` | color | `icon.default` | #081754 | #E3E3E3 | — |
| `table-header-cell.icon.hover` | color | `icon.default` | #081754 | #E3E3E3 | — |
| `table-header-cell.icon.active` | color | `icon.default` | #081754 | #E3E3E3 | — |
| `table-header-cell.icon.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `table-header-cell.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado, dentro de la celda que se puede ordenar. |
| `table-header-cell.size.sm.height` | dimension | `size.control.md` | 40px | 40px | Alto mínimo de la celda: el de las filas sm. |
| `table-header-cell.size.sm.font-size` | dimension | `font-size.body.md` | 14px | 14px | — |
| `table-header-cell.size.sm.icon-size` | dimension | `size.icon.sm` | 16px | 16px | — |
| `table-header-cell.size.md.height` | dimension | `size.control.lg` | 48px | 48px | Alto mínimo de la celda: el de las filas md. |
| `table-header-cell.size.md.font-size` | dimension | `font-size.body.md` | 14px | 14px | — |
| `table-header-cell.size.md.icon-size` | dimension | `size.icon.sm` | 16px | 16px | — |
| `table-header-cell.gap` | dimension | `spacing.4` | 4px | 4px | Entre el título y el indicador de orden. |
| `table-header-cell.radius` | dimension | `rounded.none` | 0px | 0px | Sin redondeo: la celda casa con sus vecinas. |
| `table-header-cell.font-family` | fontFamily | `typeface.label` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `table-header-cell.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Seminegrita: el título de la columna se distingue de los datos sin mayúsculas sostenidas. |
| `table-header-cell.line-height` | number | `line-height.label` | 1.3 | 1.3 | — |
| `table-header-cell.focus-ring-width` | dimension | `focus.width` | 2px | 2px | — |
| `table-header-cell.focus-ring-offset` | dimension | `spacing.none` | 0px | 0px | El anillo va dentro de la celda: fuera lo taparían sus vecinas. |
| `table-header-cell.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | — |
| `table-header-cell.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | — |

#### Implementación en Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.3.0 | 19/12/2026 | DsTable.HeaderCell de @coppel/dsdd/componentes, sobre Table.ColumnHeader de Chakra UI v3, dentro de la DsTable |

##### Cómo se llama cada parte del contrato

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

##### Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `column` | `string` | — | El identificador de la columna, el que guarda `sortColumn` de la `DsTable`. |

##### Área táctil y texto

- La cabecera que ordena en `sm`: su área táctil, la celda entera, 40 px de alto como mínimo.
- La cabecera que ordena en `md`: su área táctil, 48 px de alto como mínimo.
- El título crece si aumenta el tamaño de letra del navegador, y la celda con él.

##### Reglas de la plataforma

- Siempre un `<th scope="col">`. Si ordena, dentro va un `<button type="button">` que ocupa toda la celda; la flecha va detrás del título, con `aria-hidden="true"`.
- `aria-sort` solo en la columna ordenada.
- El anillo de foco, con `:focus-visible` y `outline-offset` de `table-header-cell.focus-ring-offset`: queda dentro de la celda.
- El color pasa de un estado a otro en `table-header-cell.transition-duration`, con `table-header-cell.transition-easing`; con `prefers-reduced-motion: reduce`, sin transición.

#### Ejemplos de uso

##### Una cabecera que ordena, alineada al final

```
import { DsTable } from '@coppel/dsdd/componentes'

<DsTable title="Pedidos recientes" defaultSortColumn="amount" defaultSortDirection="descending">
  <DsTable.HeaderCell column="amount" label="Importe" align="end" sortable data-testid="orders-table-amount" />
  …
</DsTable>
```

#### Traducción a Figma

Component set `.TableHeaderCell`, en la página de `Table`: el punto delante lo saca del panel de recursos, porque no se usa suelto.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` | `config.size` |
| `align` | variante | `start` · `end` | `config.align` |
| `sortable` | variante | `false` · `true` | `config.sortable` |
| `sort` | variante | `none` · `ascending` · `descending` | `state.sort` |
| `state` | variante | los estados de la plataforma | interactions |
| `compact` | variante | `false` · `true` | `config.compact` |
| `label` | texto | — | `data.label` |

**Sin propiedad propia en Figma:**

- `state.disabled`: es el valor `disabled` de la variante `state`

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `table-header-cell`: 32 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

#### Reglas: siempre y nunca

##### Siempre

- Dentro de la cabecera de una Table, siempre: ella guarda el orden y avisa del cambio.
- Un título corto en tipo de frase.
- La columna ordenada, con su flecha y anunciada con aria-sort.

##### Nunca

- Una celda de cabecera suelta, fuera de una Table.
- Un icono en lugar del título.
- Tres estados de orden al pulsar: después de ordenar no se vuelve a «sin ordenar».

#### Decisiones

- 19/11/2026 · Sale de la celda `.row` con `Type=.rowHeader` de producción («HEADER», en mayúsculas). Pasa a tipo de frase y a seminegrita: las mayúsculas sostenidas se leen peor.
- 19/11/2026 · Toda la celda es el botón que ordena, no solo la flecha (Carbon dice solo que «Sorting controls are located in the column headers»; React Aria ordena con `allowsSorting` en la columna): el área que se pulsa es grande y el título dice qué se ordena.
- 19/11/2026 · Dos sentidos y «sin ordenar» solo al principio (decisión de la Table). La flecha solo en la columna ordenada.
- 19/11/2026 · Comparte los roles de color del ListItem (`surface.raised` en reposo y el sombreado de apoyo al pasar y al pulsar): `dsdd-composicion-fuente.mjs` lo acusa como parecido (11 de 11 tokens del ListItem). Es a propósito: las dos son superficies que responden con el sombreado de una acción de apoyo. No es un ListItem: es la cabecera de una columna, con su orden y su rol `columnheader`, y no se compone.
- 19/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.

#### Preguntas abiertas

Ninguna.

#### Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 19/11/2026 | Beta | Propuesta de /dsdd. Sustituye a la celda `.row` (`Type=.rowHeader`) de la Table de producción |
| 0.2.0 | 15/12/2026 | Beta | Implementado en `@coppel/dsdd/componentes` como `DsTable.HeaderCell`. Resuelto el «por confirmar»: `accessibility.label` es el `aria-label` del botón (o del `<th>` si no ordena) |
| 0.3.0 | 19/12/2026 | Beta | CDS-T76: la cabecera «Acciones» es visualmente visible en escritorio (la cobertura lo comprueba por geometría) |

#### Contrato completo · JSON

Contenido íntegro de `componentes/table-header-cell/table-header-cell.contrato.json`, con SHA-1 `719b3ecbd0823404158f05fd2e87b7fbde91c659`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.3.0",
  "id": "table-header-cell",
  "name": "TableHeaderCell",
  "version": "0.1.0",
  "category": "containers",
  "description": "Nombra una columna de la Table y, si se puede, la ordena al pulsarla. Nunca se usa suelta: vive en la cabecera de la Table.",
  "partOf": "table",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "not-applicable",
    "ios": "not-applicable"
  },
  "notApplicable": {
    "android": "Es parte de la Table, que no existe en las apps: en un teléfono no caben las columnas.",
    "ios": "Es parte de la Table, que no existe en las apps: en un teléfono no caben las columnas."
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "interactive": true,
      "description": "La celda de cabecera, del alto de las filas. Con config.sortable, toda ella es un botón que ordena y responde al cursor y al pulsar; sin él, es texto."
    },
    {
      "name": "label",
      "kind": "text",
      "required": true,
      "description": "El título de la columna (data.label), en seminegrita y en tipo de frase."
    },
    {
      "name": "sort-indicator",
      "kind": "icon",
      "presentWhen": "state.sort",
      "description": "Solo en la columna ordenada: chevron-up en ascending y chevron-down en descending, detrás del título."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la celda para los tests (por ejemplo, orders-table-date)."
  },
  "data": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "label",
      "maxWords": 3,
      "description": "El título de la columna: una palabra o dos, en tipo de frase («Fecha», «Importe»)."
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "size",
      "type": "enum",
      "values": [
        "sm",
        "md"
      ],
      "default": "md",
      "part": "container",
      "tokens": [
        "table-header-cell.size.*"
      ],
      "description": "El config.size de la Table: lo pone ella, igual en todas sus celdas."
    },
    {
      "name": "align",
      "type": "enum",
      "values": [
        "start",
        "end"
      ],
      "default": "start",
      "part": "container",
      "description": "Alineación de la columna entera, cabecera y celdas: start para texto y fechas; end para números e importes, que así casan por las unidades."
    },
    {
      "name": "sortable",
      "type": "boolean",
      "default": false,
      "part": "container",
      "description": "La columna se puede ordenar: la celda es un botón y la Table emite onSortColumnChange u onSortDirectionChange al pulsarla."
    },
    {
      "name": "compact",
      "type": "boolean",
      "default": false,
      "part": "container",
      "description": "Columna de datos de largo fijo (fechas, importes, folios, estados): relleno lateral reducido, table.size.<tamaño>.padding-horizontal-compact."
    }
  ],
  "state": [
    {
      "name": "sort",
      "type": "enum",
      "values": [
        "none",
        "ascending",
        "descending"
      ],
      "default": "none",
      "part": "sort-indicator",
      "tokens": [
        "table-header-cell.icon.*"
      ],
      "description": "Si la Table se ordena por esta columna y en qué sentido; lo pone la Table. none solo es el punto de partida: pulsar ordena en ascending y después alterna."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "part": "container",
      "overrides": [
        "interactions"
      ],
      "description": "No se puede ordenar, por ejemplo mientras la Table carga. No responde al cursor ni avisa."
    }
  ],
  "interactions": {
    "container": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "columnheader",
    "keyboard": [
      "activate"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "part": "label",
        "description": "El nombre completo de la columna cuando data.label va abreviado («Cantidad» para «Cant.»): es el que se anuncia."
      }
    ]
  },
  "events": [],
  "constraints": [
    {
      "when": {
        "config.sortable": false
      },
      "require": {
        "absent": "state.sort"
      },
      "severity": "warning",
      "message": "Una columna que no se puede ordenar no lleva state.sort."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Dentro de la cabecera de una Table, siempre: ella guarda el orden y avisa del cambio.",
      "Un título corto en tipo de frase.",
      "La columna ordenada, con su flecha y anunciada con aria-sort."
    ],
    "never": [
      "Una celda de cabecera suelta, fuera de una Table.",
      "Un icono en lugar del título.",
      "Tres estados de orden al pulsar: después de ordenar no se vuelve a «sin ordenar»."
    ]
  }
}
```

### TableRow · `table-row`

Muestra un registro de la Table en una fila, con un dato por columna. Nunca se usa suelta: vive en el cuerpo de la Table.

> **Borrador.** Propuesta de /dsdd (19/11/2026) sobre la celda `.row` (`Type=.rowCell`) de la Table de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de web.

La TableRow muestra un registro de la Table en una fila, con un dato por columna, y deja seleccionarlo y actuar sobre él. **Nunca se usa suelta.** Quien guarda qué filas están seleccionadas es la Table (`bindings.selectedRows`): la fila solo dice si lo está (`state.selected`).

En Figma, su máster se llama `.TableRow` y no aparece en el panel de recursos: se edita desde la instancia de la Table.

Es **parte de la Table** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía de la Table. Su contrato es la API de cada fila, y se lee en la spec y en la ficha de la Table.

#### Anatomía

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

#### Variantes y jerarquías

La TableRow no tiene variantes. Su tamaño es el `config.size` de la Table, y su situación la da ella: en reposo, de banda (`config.striped`, en una de cada dos filas con el `config.striped` de la Table) o seleccionada (`state.selected`).

#### API

##### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | Sí | La fila, con su línea debajo. No se pulsa: el cursor solo la resalta, en una tabla sin bandas y si no está seleccionada. |
| `indicator` | indicator | Con `state.selected` | No | Solo en la fila seleccionada: una franja de table-row.indicator-width en su borde de inicio, en table-row.indicator. |
| `select-row` | control | Con `config.selectable` | Sí | Solo si la Table tiene config.selectionMode multiple: es un Checkbox con la etiqueta oculta, del config.size de la Table. |
| `row-header` | text | Con `config.rowHeader` | No | Con config.rowHeader, la primera celda nombra la fila (th scope="row"), en table-row.emphasis-font-weight: el beneficio, el tipo de garantía o el rango de compra. |
| `cell` | text | Siempre | No | Cada celda de datos: el dato de su columna, alineado como ella (config.align de su TableHeaderCell), en table-row.\<situación>.text. |
| `description` | text | Opcional | No | En una celda combinada, el dato secundario debajo del principal, que va en table-row.emphasis-font-weight: un importe y su variación, un nombre y su correo. |
| `icon` | icon | Opcional | No | En una celda de sí o no, un ✓ (check, en table-row.included.icon) o un ✗ (close, en table-row.excluded.icon), siempre con su texto oculto a la vista («Incluido», «No incluido»): el icono solo no se anuncia ni se entiende sin color. |
| `link` | control | Opcional | Sí | Si el registro tiene página propia, su dato principal es un Link md. Es lo único que lleva a otra página. |
| `actions` | slot | Opcional | Sí | En la última columna, hasta tres acciones del registro, cada una un IconButton tertiary-neutral del config.size de la Table con su nombre accesible. |

##### componentId · lo da quien lo usa

Obligatorio. Identificador de la fila para los tests (por ejemplo, orders-table-row-1042).

##### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `value` | string | — | — | Sí | — | — | El identificador del registro (el folio del pedido): no se pinta y es lo que guarda bindings.selectedRows de la Table al seleccionarla. |

##### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

##### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` | `md` | No | `container` | `table-row.size.*` | El config.size de la Table: lo pone ella, igual en todas sus filas. |
| `striped` | boolean | — | `false` | No | `container` | `table-row.striped.*` | Es una fila de banda: la Table lo pone en una de cada dos filas con su config.striped. |
| `selectable` | boolean | — | `false` | No | `select-row` | — | Lleva su casilla: la Table lo pone en todas las filas con config.selectionMode multiple. |
| `rowHeader` | boolean | — | `false` | No | `row-header` | — | La primera celda es cabecera de fila: la Table lo pone en todas sus filas con su config.rowHeader. |

##### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `selected` | boolean | — | `false` | No | `container` | `table-row.selected.*` · `table-row.indicator.*` | La fila está seleccionada; lo pone la Table desde bindings.selectedRows. Se ve con el fondo tenue, la franja y la casilla marcada, que es la que no depende del color. |

##### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `container` | `hover` |
| `select-row` | `hover` · `press` · `keyboard-focus` |
| `link` | `hover` · `press` · `keyboard-focus` |
| `actions` | `hover` · `press` · `keyboard-focus` |

##### accessibility · lo que se anuncia

Rol `row` · teclado: `toggle` · `activate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `selectionLabel` | string | — | — | No | `select-row` | — | Nombre accesible de la casilla: «Seleccionar» y el dato principal del registro («Seleccionar pedido 1042»). |

##### events · qué avisa

Sin propiedades en esta parte.

##### validation · cómo se valida

No aplica: solo se validan los campos.

##### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.selectable` = `false` | que no esté `state.selected` | warning | Una fila sin casilla no se selecciona: state.selected no hace nada. |

#### Estados

| Estado | Qué pasa |
|---|---|
| Reposo | `table-row.default`: fondo `surface.raised` y el dato en `text.body.default`. |
| Banda | `config.striped`: fondo `table-row.striped.bg`, el gris del fondo de página. No cambia con el cursor. |
| Hover | Solo en una tabla sin bandas y si no está seleccionada: la fila toma `table-row.default.bg.hover`, un gris, como ayuda para seguirla. No se pulsa: no hay pulsado ni foco de la fila. |
| Seleccionada | `state.selected`: fondo `table-row.selected.bg`, la franja y la casilla marcada. No cambia con el cursor. |
| Celda de sí o no | Un ✓ o un ✗ con su texto oculto a la vista; la forma los distingue sin el color. |
| Lo que se pulsa dentro | La casilla, el Link y las acciones responden solos, con sus tokens: el cursor, el pulsado y el foco de cada uno. |

#### Accesibilidad

- Rol `row`. La fila no se enfoca ni se pulsa: Tab recorre su casilla, su Link y sus acciones, en ese orden.
- La casilla se llama «Seleccionar» y el dato principal (`accessibility.selectionLabel`), y se marca con Espacio (`toggle`). El Link y las acciones se activan con Intro (`activate`).
- La fila seleccionada no depende del color: la casilla marcada. El fondo y la franja la refuerzan.
- Cada acción es un IconButton con su nombre accesible, que dice sobre qué registro actúa si hace falta («Descargar factura del pedido 1042»).
- Los contrastes de todo lo que va encima de cada fondo de la fila están en la guía de la Table. No se ha probado con lector de pantalla: esta guía no lo certifica.

##### En Web

- **Nivel WCAG:** AA · **Rol:** `row`, el nativo de `<tr>`.

**Lector de pantalla**

- Cada celda se anuncia con su cabecera de columna; la casilla, «Seleccionar pedido 1042, casilla, marcada».

#### Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `table-row.default.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | — |
| `table-row.default.bg.hover` | color | `surface.background.subtle` | #E3E3E3 | #1A1A1A | — |
| `table-row.default.bg.active` | color | `surface.background.subtle` | #E3E3E3 | #1A1A1A | — |
| `table-row.default.bg.disabled` | color | `surface.raised` | #FFFFFF | #2E2E2E | — |
| `table-row.default.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `table-row.default.text.hover` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `table-row.default.text.active` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `table-row.default.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `table-row.default.border.default` | color | `border.subtle` | #C9C9C9 | #4A4A4A | — |
| `table-row.default.border.hover` | color | `border.subtle` | #C9C9C9 | #4A4A4A | — |
| `table-row.default.border.active` | color | `border.subtle` | #C9C9C9 | #4A4A4A | — |
| `table-row.default.border.disabled` | color | `border.subtle` | #C9C9C9 | #4A4A4A | — |
| `table-row.striped.bg.default` | color | `surface.background.subtle` | #E3E3E3 | #1A1A1A | Fondo de la banda: 1,28:1 contra el de las demás filas en los dos temas. |
| `table-row.striped.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `table-row.striped.border.default` | color | `border.subtle` | #C9C9C9 | #4A4A4A | — |
| `table-row.selected.bg.default` | color | `surface.selected` | #CAD2F3 | #060A1E | Fondo de la fila seleccionada. |
| `table-row.selected.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `table-row.selected.border.default` | color | `border.subtle` | #C9C9C9 | #4A4A4A | — |
| `table-row.indicator.default` | color | `border.selected` | #1C42E8 | #758BEC | La franja de la fila seleccionada, en su borde de inicio: 4,68:1 (Coppel Light) y 5,55:1 (Coppel Dark) contra su fondo. |
| `table-row.indicator-width` | dimension | `border-width.3` | 3px | 3px | — |
| `table-row.border-width` | dimension | `border-width.1` | 1px | 1px | — |
| `table-row.description.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `table-row.included.icon.default` | color | `icon.states.success.deep` | #037F32 | #A1EDBE | Color del ✓: 3,43:1 o más sobre los fondos de la fila en Light y 9,94:1 en Dark. |
| `table-row.excluded.icon.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | Color del ✗. |
| `table-row.size.sm.height` | dimension | `size.control.md` | 40px | 40px | Alto mínimo de la fila: cabe un IconButton sm con aire arriba y abajo. |
| `table-row.size.sm.padding-vertical` | dimension | `spacing.8` | 8px | 8px | Relleno arriba y abajo de cada celda. |
| `table-row.size.sm.font-size` | dimension | `font-size.body.md` | 14px | 14px | — |
| `table-row.size.sm.secondary-font-size` | dimension | `font-size.body.sm` | 12px | 12px | — |
| `table-row.size.sm.icon-size` | dimension | `size.icon.md` | 20px | 20px | Lado del ✓ o el ✗. |
| `table-row.size.md.height` | dimension | `size.control.lg` | 48px | 48px | Alto mínimo de la fila: cabe un IconButton md con aire arriba y abajo. |
| `table-row.size.md.padding-vertical` | dimension | `spacing.12` | 12px | 12px | Relleno arriba y abajo de cada celda. |
| `table-row.size.md.font-size` | dimension | `font-size.body.md` | 14px | 14px | — |
| `table-row.size.md.secondary-font-size` | dimension | `font-size.body.sm` | 12px | 12px | — |
| `table-row.size.md.icon-size` | dimension | `size.icon.md` | 20px | 20px | Lado del ✓ o el ✗. |
| `table-row.actions.padding-vertical` | dimension | `spacing.4` | 4px | 4px | Relleno arriba y abajo de las acciones: los IconButton ya miden casi el alto de la fila. |
| `table-row.description-gap` | dimension | `spacing.2` | 2px | 2px | Entre el dato principal y el secundario de una celda combinada. |
| `table-row.radius` | dimension | `rounded.none` | 0px | 0px | Sin redondeo: la fila ocupa el ancho de la tabla. |
| `table-row.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `table-row.font-weight` | fontWeight | `font-weight.body` | 400 | 400 | — |
| `table-row.emphasis-font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso del dato principal de una celda combinada y del dato que más ayuda a decidir. |
| `table-row.line-height` | number | `line-height.body` | 1.5 | 1.5 | — |
| `table-row.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | — |
| `table-row.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | — |

#### Implementación en Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.3.0 | 19/12/2026 | DsTable.Row y DsTable.Cell de @coppel/dsdd/componentes, sobre Table.Row y Table.Cell de Chakra UI v3, dentro de la DsTable |

##### Cómo se llama cada parte del contrato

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

##### Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `DsTable.Cell` | Componente | — | Cada celda de la fila, en el orden de las columnas: con `description`, combinada; con `included`, de sí o no; con `href`, un `DsLink` `md`; con `actions`, hasta tres `DsIconButton` `tertiary-neutral`. |

##### Área táctil y texto

- La fila no se pulsa: lo que se pulsa dentro (la casilla, el enlace y las acciones) lleva el área de su componente.
- Entre dos acciones de la misma fila, el hueco de `table-header-cell.gap`: sus áreas no se pisan.
- El texto crece si aumenta el tamaño de letra del navegador, y la fila con él.

##### Reglas de la plataforma

- Un `<tr>` con sus `<td>`. Sin `onClick` en la fila ni `role="button"`: abrir el registro es el `<a>` del `DsLink`.
- La franja de la fila seleccionada se pinta con `box-shadow: inset` en la primera celda, del ancho `table-row.indicator-width` y el color `table-row.indicator`, para no mover el contenido.
- El cursor solo cambia el fondo con `:hover` en una tabla sin `striped` y en una fila sin `data-selected`, en `table-row.transition-duration`; con `prefers-reduced-motion: reduce`, sin transición.
- Una celda de sí o no: el icono `check` o `close` con `aria-hidden="true"` y su texto («Incluido», «No incluido») en un elemento solo para el lector de pantalla.
- En una celda combinada, el dato principal y el secundario son dos líneas del mismo `<td>`, para que se lean juntos.

#### Ejemplos de uso

##### Una fila con celda combinada, de sí o no y una acción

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

#### Traducción a Figma

Component set `.TableRow`, en la página de `Table`: el punto delante lo saca del panel de recursos, porque no se usa suelto.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` | `config.size` |
| `striped` | variante | `false` · `true` | `config.striped` |
| `selected` | variante | `false` · `true` | `state.selected` |
| `state` | variante | los estados de la plataforma | interactions |
| `selectable` | booleano | — | `config.selectable`: enseña `select-row` |
| `rowHeader` | booleano | — | `config.rowHeader`: enseña `row-header` |

**Sin propiedad propia en Figma:**

- `data.value`: no tiene parte, no se pinta

**No se deduce del contrato** (lo dice el máster):

- la ranura `actions`: propiedad de slot `actions`, con su interruptor `showActions`, o hueco fijo del máster

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `table-row`: 43 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

#### Reglas: siempre y nunca

##### Siempre

- Dentro del cuerpo de una Table, siempre.
- Un dato por columna, alineado como su cabecera.
- La fila seleccionada, con la casilla marcada además del fondo y la franja.
- Un ✓ o un ✗, con su texto para el lector de pantalla.

##### Nunca

- Una fila suelta, fuera de una Table.
- La fila entera pulsable si lleva casilla, enlace o acciones.
- Más de tres acciones visibles.

#### Decisiones

- 19/11/2026 · Sale de la celda `.row` con `Type=.rowCell` de producción («Text»). La fila es la unidad, no la celda: es la que se selecciona y la que se apila en el teléfono.
- 19/11/2026 · La fila no se pulsa entera: lleva casilla, enlace o acciones, y nada interactivo va dentro de algo que se pulsa. Abrir el registro es su Link.
- 19/11/2026 · El cursor solo resalta la fila en una tabla sin bandas y sin seleccionar, con un gris que deja ver el sombreado azul de la casilla y de las acciones (decisión y medidas en la guía de la Table).
- 19/11/2026 · La franja de la fila seleccionada (R-B-032) va en `border.selected`, el rol del borde de lo elegido, a 4,68:1 en Light y 5,55:1 en Dark sobre su fondo.
- 19/11/2026 · Cabecera de fila (`config.rowHeader`, lo pone la Table) y celda de sí o no con su texto: los casos de la comparación de beneficios de Coppel.com. Las celdas se alinean arriba, para el texto largo de las garantías.
- 19/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 16/12/2026 · **El relleno de la celda de acciones, a token** (CDS-T76): `table-row.actions.padding-vertical`, 4. En Figma era una medida suelta y en el site, el relleno de una celda de texto, que hacía la fila con acciones más alta que las demás.

#### Preguntas abiertas

Ninguna.

#### Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 19/11/2026 | Beta | Propuesta de /dsdd. Sustituye a la celda `.row` (`Type=.rowCell`) de la Table de producción |
| 0.2.0 | 16/12/2026 | Beta | El relleno de la celda de acciones, en `table-row.actions.padding-vertical` (CDS-T76) |
| 0.3.0 | 19/12/2026 | Beta | Implementado en `@coppel/dsdd/componentes` como `DsTable.Row`, con sus `DsTable.Cell`. Resuelto el «por confirmar»: la fila seleccionada se marca con `data-selected` |

#### Contrato completo · JSON

Contenido íntegro de `componentes/table-row/table-row.contrato.json`, con SHA-1 `a8a5883348e66351b95a87c777a9de4ea6f4d85e`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.3.0",
  "id": "table-row",
  "name": "TableRow",
  "version": "0.2.0",
  "category": "containers",
  "description": "Muestra un registro de la Table en una fila, con un dato por columna. Nunca se usa suelta: vive en el cuerpo de la Table.",
  "partOf": "table",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "not-applicable",
    "ios": "not-applicable"
  },
  "notApplicable": {
    "android": "Es parte de la Table, que no existe en las apps: en un teléfono no caben las columnas.",
    "ios": "Es parte de la Table, que no existe en las apps: en un teléfono no caben las columnas."
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "interactive": true,
      "description": "La fila, con su línea debajo. No se pulsa: el cursor solo la resalta, en una tabla sin bandas y si no está seleccionada."
    },
    {
      "name": "indicator",
      "kind": "indicator",
      "presentWhen": "state.selected",
      "description": "Solo en la fila seleccionada: una franja de table-row.indicator-width en su borde de inicio, en table-row.indicator."
    },
    {
      "name": "select-row",
      "kind": "control",
      "interactive": true,
      "presentWhen": "config.selectable",
      "description": "Solo si la Table tiene config.selectionMode multiple: es un Checkbox con la etiqueta oculta, del config.size de la Table."
    },
    {
      "name": "row-header",
      "kind": "text",
      "presentWhen": "config.rowHeader",
      "description": "Con config.rowHeader, la primera celda nombra la fila (th scope=\"row\"), en table-row.emphasis-font-weight: el beneficio, el tipo de garantía o el rango de compra."
    },
    {
      "name": "cell",
      "kind": "text",
      "required": true,
      "description": "Cada celda de datos: el dato de su columna, alineado como ella (config.align de su TableHeaderCell), en table-row.<situación>.text."
    },
    {
      "name": "description",
      "kind": "text",
      "description": "En una celda combinada, el dato secundario debajo del principal, que va en table-row.emphasis-font-weight: un importe y su variación, un nombre y su correo."
    },
    {
      "name": "icon",
      "kind": "icon",
      "description": "En una celda de sí o no, un ✓ (check, en table-row.included.icon) o un ✗ (close, en table-row.excluded.icon), siempre con su texto oculto a la vista («Incluido», «No incluido»): el icono solo no se anuncia ni se entiende sin color."
    },
    {
      "name": "link",
      "kind": "control",
      "interactive": true,
      "description": "Si el registro tiene página propia, su dato principal es un Link md. Es lo único que lleva a otra página."
    },
    {
      "name": "actions",
      "kind": "slot",
      "interactive": true,
      "description": "En la última columna, hasta tres acciones del registro, cada una un IconButton tertiary-neutral del config.size de la Table con su nombre accesible."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la fila para los tests (por ejemplo, orders-table-row-1042)."
  },
  "data": [
    {
      "name": "value",
      "type": "string",
      "required": true,
      "description": "El identificador del registro (el folio del pedido): no se pinta y es lo que guarda bindings.selectedRows de la Table al seleccionarla."
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "size",
      "type": "enum",
      "values": [
        "sm",
        "md"
      ],
      "default": "md",
      "part": "container",
      "tokens": [
        "table-row.size.*"
      ],
      "description": "El config.size de la Table: lo pone ella, igual en todas sus filas."
    },
    {
      "name": "striped",
      "type": "boolean",
      "default": false,
      "part": "container",
      "tokens": [
        "table-row.striped.*"
      ],
      "description": "Es una fila de banda: la Table lo pone en una de cada dos filas con su config.striped."
    },
    {
      "name": "selectable",
      "type": "boolean",
      "default": false,
      "part": "select-row",
      "description": "Lleva su casilla: la Table lo pone en todas las filas con config.selectionMode multiple."
    },
    {
      "name": "rowHeader",
      "type": "boolean",
      "default": false,
      "part": "row-header",
      "description": "La primera celda es cabecera de fila: la Table lo pone en todas sus filas con su config.rowHeader."
    }
  ],
  "state": [
    {
      "name": "selected",
      "type": "boolean",
      "default": false,
      "part": "container",
      "tokens": [
        "table-row.selected.*",
        "table-row.indicator.*"
      ],
      "description": "La fila está seleccionada; lo pone la Table desde bindings.selectedRows. Se ve con el fondo tenue, la franja y la casilla marcada, que es la que no depende del color."
    }
  ],
  "interactions": {
    "container": [
      "hover"
    ],
    "select-row": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "link": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "actions": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "row",
    "keyboard": [
      "toggle",
      "activate"
    ],
    "properties": [
      {
        "name": "selectionLabel",
        "type": "string",
        "part": "select-row",
        "description": "Nombre accesible de la casilla: «Seleccionar» y el dato principal del registro («Seleccionar pedido 1042»)."
      }
    ]
  },
  "events": [],
  "constraints": [
    {
      "when": {
        "config.selectable": false
      },
      "require": {
        "absent": "state.selected"
      },
      "severity": "warning",
      "message": "Una fila sin casilla no se selecciona: state.selected no hace nada."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Dentro del cuerpo de una Table, siempre.",
      "Un dato por columna, alineado como su cabecera.",
      "La fila seleccionada, con la casilla marcada además del fondo y la franja.",
      "Un ✓ o un ✗, con su texto para el lector de pantalla."
    ],
    "never": [
      "Una fila suelta, fuera de una Table.",
      "La fila entera pulsable si lleva casilla, enlace o acciones.",
      "Más de tres acciones visibles."
    ]
  }
}
```

## Variantes y jerarquías

La Table no tiene variantes de aspecto: tiene uno, con una línea entre filas, y lo demás se enciende con `config`.

| Opción | Qué cambia | Cuándo |
|---|---|---|
| `config.size` | `md` por defecto; `sm` baja el alto de las filas y de la cabecera (`table-row.size.*`, `table-header-cell.size.*`) y el relleno de las celdas (`table.size.*`) | `sm` para una tabla larga que se revisa de un vistazo |
| `config.rowHeader` | La primera columna nombra cada fila (`th scope="row"`), en seminegrita | Comparaciones, garantías, tarifas: cuando cada fila es una opción con nombre |
| `config.striped` | Una fila de cada dos, con el fondo de banda (`table-row.striped`) | Tablas anchas, para seguir una fila con la vista. Con bandas, las filas no cambian con el cursor |
| `config.selectionMode` | `multiple`: una casilla por fila y la de seleccionar todo en la cabecera | Cuando el pattern de datos ofrece acciones sobre varias filas |
| `config.stickyHeader` | La cabecera se queda fija al desplazar | Tablas más altas que la pantalla |
| `config.showPagination` | El pie con el rango («1–20 de 240») y el Pagination | Cuando los registros se reparten en páginas (`config.pageSize`, 20 por defecto) |
| `config.mobileLayout` | `stacked` (por defecto): cada registro, un bloque de pares cabecera–valor; `scroll`: desplazamiento a lo ancho con la primera columna fija | Por debajo del punto de corte `sm` |

**Celdas.** Cada columna se alinea con el `config.align` de su TableHeaderCell: `start` para texto, fechas y ✓/✗, `end` para números e importes; nunca al centro. El texto largo pasa a varias líneas y todas las celdas se alinean arriba, para que cada fila se lea desde su primera línea. Una celda de sí o no lleva un ✓ o un ✗ con su texto oculto a la vista (el `icon` de la TableRow). Una columna de datos de largo fijo puede ir `config.compact`, con menos relleno lateral. Dos datos que se leen a la vez comparten celda (la `description` de la TableRow); los que se consultan por separado, como el nombre y el número de cliente, van en columnas distintas. Cada fila destaca el dato que más ayuda a decidir.

**Cualquier dato.** Los pedidos de los ejemplos son un caso: las columnas, sus títulos y sus datos los pone quien usa la tabla. Que en el ejemplo se ordene por «Fecha» y por «Importe» y no por las demás es por el dato, no por la columna: cada una decide si ordena (`config.sortable` de su TableHeaderCell).

**Más columnas.** La tabla ocupa el ancho de su contenedor, sin máximo propio. Si no caben, por este orden: columnas compactas, dos datos en una celda combinada, quitar las que no ayudan a decidir y, para comparar, `config.mobileLayout` en `scroll`.

**Dentro de una Card o sola.** La Table no lleva contenedor propio: va en la página o en el cuerpo de una Card.

## Estados

```ejemplo
simple selection: Pedidos recientes
loading: Pedidos recientes
empty: Pedidos recientes
```

| Estado | Qué pasa |
|---|---|
| Con datos | Las filas en reposo; la columna ordenada, con su flecha. |
| Cursor sobre una fila | En una tabla sin bandas, la fila sin seleccionar toma `table-row.default.bg.hover`, un gris: ayuda a seguirla y no invita a pulsarla. Con bandas, o si está seleccionada, no cambia. |
| Filas seleccionadas | Cada una con fondo tenue, franja y casilla marcada (`state.selected` de la TableRow). La casilla de la cabecera, marcada si lo están todas las de la página e indeterminada si solo algunas. |
| Cargando | `state.loading`: filas de Skeleton bajo la cabecera, la tabla se anuncia ocupada y ni la cabecera ni las casillas responden. Gana a todo lo demás. |
| Vacía | Sin filas y sin cargar: `data.emptyMessage` en el cuerpo, con la cabecera a la vista para que se sepa qué habría. |
| Hover, pulsado y foco | De cada parte que se pulsa: la cabecera que ordena (TableHeaderCell), las casillas (Checkbox), el Link, las acciones (IconButton) y el Pagination, cada una con sus tokens. |
| Deshabilitado | La tabla entera no se deshabilita: mientras carga se usa `state.loading`. |

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `table.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo de la tabla, opaco para que la cabecera fija tape las filas al desplazarse. |
| `table.caption.text.default` | color | `text.heading.default` | #081754 | #E3E3E3 | — |
| `table.caption.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `table.caption.font-weight` | fontWeight | `font-weight.heading` | 600 | 600 | — |
| `table.caption.gap` | dimension | `spacing.4` | 4px | 4px | Entre el título y la descripción. |
| `table.description.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `table.description.font-size` | dimension | `font-size.body.md` | 14px | 14px | — |
| `table.header.border.default` | color | `border.default` | #8C8C8C | #8C8C8C | Línea bajo la cabecera: separa los títulos de las columnas de los datos, más marcada que la de entre filas. |
| `table.header.border-width` | dimension | `border-width.1` | 1px | 1px | — |
| `table.header.layer` | number | `layer.sticky` | 1100 | 1100 | Orden de apilado de la cabecera con config.stickyHeader: queda encima de las filas al desplazarse. |
| `table.range.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `table.range.font-size` | dimension | `font-size.body.md` | 14px | 14px | — |
| `table.empty-message.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `table.empty-message.font-size` | dimension | `font-size.body.md` | 14px | 14px | — |
| `table.empty-message.padding-vertical` | dimension | `spacing.32` | 32px | 32px | Relleno arriba y abajo del mensaje, dentro del cuerpo. |
| `table.stacked.label.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | Color de la cabecera de cada par. |
| `table.stacked.gap` | dimension | `spacing.12` | 12px | 12px | Entre dos registros. |
| `table.stacked.padding` | dimension | `spacing.16` | 16px | 16px | Relleno de cada registro. |
| `table.stacked.pair-gap` | dimension | `spacing.4` | 4px | 4px | Entre dos pares de un registro. |
| `table.size.sm.padding-horizontal` | dimension | `spacing.12` | 12px | 12px | Relleno a cada lado de una celda. |
| `table.size.sm.padding-horizontal-compact` | dimension | `spacing.8` | 8px | 8px | Relleno de una columna compacta (config.compact de su TableHeaderCell): datos de largo fijo, como fechas, importes o estados. |
| `table.size.md.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | Relleno a cada lado de una celda. |
| `table.size.md.padding-horizontal-compact` | dimension | `spacing.8` | 8px | 8px | Relleno de una columna compacta (config.compact de su TableHeaderCell). |
| `table.gap` | dimension | `spacing.16` | 16px | 16px | Entre el título y la tabla, entre la tabla y el pie, y entre las líneas de carga. |
| `table.footer.gap` | dimension | `spacing.16` | 16px | 16px | Entre el rango y el Pagination. |
| `table.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `table.font-weight` | fontWeight | `font-weight.body` | 400 | 400 | Peso del rango, del mensaje de vacía y de la descripción. |
| `table.line-height` | number | `line-height.body` | 1.5 | 1.5 | — |

## Contenido

Guía de voz: contenido/escritura. Límites: `title`, como mucho 6 palabras; `description`, como mucho 20 palabras; `emptyMessage`, como mucho 12 palabras.

## Accesibilidad

- Una `table` de verdad, con su `caption` (el título) y una cabecera de columna por columna con su ámbito. No es una rejilla: Tab recorre lo que se pulsa (cabeceras que ordenan, casillas, enlaces, acciones y el Pagination) y las flechas del teclado no se mueven entre celdas. Una tabla que se edita celda a celda es del pattern de datos.
- La columna ordenada se anuncia con su sentido (`aria-sort`), y solo ella lo lleva. Cada cabecera que ordena es un botón con su título.
- Cada casilla tiene su nombre: «Seleccionar todo» en la cabecera y «Seleccionar» y el dato principal en cada fila (`accessibility.selectionLabel` de la TableRow). Activarla con el foco la marca o desmarca (`toggle`).
- La fila seleccionada no depende del color: la casilla marcada, además del fondo y de la franja.
- Mientras carga, la tabla se anuncia ocupada; al terminar, el número de filas o el mensaje de vacía. El rango del pie se anuncia al cambiar de página.
- En el teléfono, la vista apilada repite la cabecera de cada dato junto a su valor, así que nada se lee sin su nombre.
- Contraste, medido con los tokens en Coppel Light y en Coppel Dark sobre los cuatro fondos de una fila (reposo, banda, cursor y seleccionada): el dato, 11,12:1 o más en Light y 10,58:1 o más en Dark; el dato secundario, 5,92:1 y 6,62:1; el Link en sus tres estados, 4,68:1 y 6,40:1; el borde de la casilla sin marcar, 3,56:1 y 4,04:1; el icono de una acción, 11,12:1 y 10,58:1; el anillo de foco, 4,68:1 y 4,31:1; la franja sobre la fila seleccionada, 4,68:1 y 5,55:1.
- Está comprobado con `validar.mjs` (texto sobre fondo, anillo de foco y roles) y con una sonda propia de lo que va encima de cada fondo, con un control positivo y un mutante. No se ha probado con lector de pantalla: esta guía no lo certifica.

### En Web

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

## Reglas: siempre y nunca

### Siempre

- Con un título visible que diga qué registros lleva: es el nombre de la tabla.
- Las cabeceras en tipo de frase, cortas; si hay que abreviarlas, con el nombre completo para el lector de pantalla.
- Los números y los importes alineados a la derecha, y su cabecera también.
- Si se puede ordenar, empieza ordenada por la columna que más ayuda a decidir, para que la flecha diga que se puede.
- Dos datos que se leen juntos, en una celda combinada: el principal arriba y el secundario debajo.
- En una comparación, la primera columna es cabecera de fila.
- Un ✓ o un ✗ siempre con su texto: «Incluido» o «No incluido».
- Por debajo del punto de corte sm, cada registro apilado; scroll solo para comparar registros dato a dato.

### Nunca

- Para maquetar: si no hay registros con los mismos datos, no es una tabla.
- En las apps: allí los pares de dato y valor son la DescriptionList.
- Toda la fila pulsable si lleva casilla, enlace o acciones: nada interactivo dentro de algo que se pulsa.
- Más de tres acciones visibles por fila.
- Cabeceras en mayúsculas sostenidas.
- Una tabla vacía sin mensaje, ni un Spinner en lugar de las filas mientras carga.
- Texto centrado: cada columna se alinea al inicio o al final según su dato.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.3.0 | 19/12/2026 | DsTable de @coppel/dsdd/componentes, sobre la Table de Chakra UI v3 (Root, ScrollArea, Caption, Header, Body, Row, ColumnHeader y Cell) con una receta propia del DS, y con el DsCheckbox, el DsLink, el DsIconButton, el DsSkeleton y el DsPagination del DS |

#### Cómo se llama cada parte del contrato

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

#### Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `defaultSortColumn`, `defaultSortDirection`, `defaultSelectedRows`, `defaultPage` | Los de su binding | Sin ordenar, `ascending`, ninguna, 1 | El modo no controlado de React: el valor de partida sin guardarlo fuera. |
| `selectAllLabel` | `string` | «Seleccionar todo» | El nombre accesible de la casilla de la cabecera, para traducirlo. |
| `DsTable.Cell` | Componente | — | La celda de una fila. Con `description`, una celda combinada (el dato principal en `table-row.emphasis-font-weight` y el secundario debajo); con `included`, una celda de sí o no; con `href`, el dato es un `DsLink` `md`; con `actions`, hasta tres `DsIconButton` `tertiary-neutral` del tamaño de la tabla. |
| Punto de corte de `mobileLayout` | Consulta de ancho | El breakpoint `sm` del tema | En web cambia el ancho de la ventana; en las apps no hay Table. |
| Cifras de ancho fijo | `font-variant-numeric: tabular-nums` en las celdas con `config.align` `end` | Activado | Sharp Sans ya las dibuja así; la regla vale por si carga una fuente de respaldo. |

#### Variantes

- `stacked`, por debajo del breakpoint `sm`: cada `<tr>` se pinta como un bloque, con `table.stacked.padding` y `table.stacked.gap`, y cada `<td>` lleva la cabecera de su columna en `data-label`, que el CSS enseña delante del valor en `table.stacked.label.text`, a `table.stacked.pair-gap` (la técnica de la tabla apilada de USWDS). La cabecera se queda como una franja sobre los registros con lo que se pulsa: la casilla de seleccionar todo y las cabeceras que ordenan, con su flecha. Las que no ordenan se ocultan a la vista y siguen para el lector de pantalla; nada que reciba el foco queda oculto (WCAG 2.4.7 y 2.4.11).
- `scroll`: la tabla dentro de `Table.ScrollArea`; la primera columna, fija con `position: sticky`. Cuando de verdad se desplaza, el contenedor lleva `tabindex="0"`, `role="region"` y el título como nombre, para que se mueva con el teclado; en escritorio, donde cabe, no recibe el foco.

#### Área táctil y texto

- Cada cabecera que ordena es un botón que ocupa la celda: en `sm`, su área táctil, 40 px de alto como mínimo por el ancho de la columna.
- En `md`, la de cada cabecera que ordena: su área táctil, 48 px de alto como mínimo.
- Cada casilla es un `DsCheckbox`: su área es la del Checkbox de su tamaño (ver el Checkbox).
- Cada acción es un `DsIconButton` y el dato principal, un `DsLink`: su área es la suya (ver el IconButton y el Link).
- El `DsPagination` del pie lleva la suya (ver el Pagination).
- Las áreas no se pisan: cada parte que se pulsa ocupa su celda, con el relleno de `table.size.*` alrededor.
- El texto crece si aumenta el tamaño de letra del navegador; las filas crecen con él, y una tabla que no cabe se apila o se desplaza según `config.mobileLayout`.

#### Reglas de la plataforma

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

## Ejemplos de uso

#### Pedidos con selección, orden y paginación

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

#### Cargando

```
<DsTable title="Pedidos recientes" loading>
  <DsTable.HeaderCell column="folio" label="Pedido" />
  <DsTable.HeaderCell column="date" label="Fecha" />
</DsTable>
```

## Traducción a Figma

Component set `Table`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `selectionMode` | variante | `none` · `multiple` | `config.selectionMode` |
| `size` | variante | `sm` · `md` | `config.size` |
| `striped` | variante | `false` · `true` | `config.striped` |
| `sortColumn` | variante | valores de ejemplo | `bindings.sortColumn` |
| `mobileLayout` | variante | `stacked` · `scroll` | `config.mobileLayout` |
| `rowHeader` | variante | `false` · `true` | `config.rowHeader` |
| `stickyHeader` | variante | `false` · `true` | `config.stickyHeader` |
| `loading` | variante | `false` · `true` | `state.loading` |
| `sortDirection` | variante | `ascending` · `descending` | `bindings.sortDirection` |
| `selectedRows` | variante | valores de ejemplo | `bindings.selectedRows` |
| `title` | texto | — | `data.title` |
| `showDescription` | booleano | — | `data.description`: enseña `description` |
| `description` | texto | — | `data.description` |
| `emptyMessage` | texto | — | `data.emptyMessage` |
| `showPagination` | booleano | — | `config.showPagination`: enseña `footer` |

**Sin propiedad propia en Figma:**

- `config.pageSize`: es un dato de configuración, no cambia el máster
- `bindings.page`: lo enseña `config.showPagination`
- `data.totalRows`: lo enseña `config.showPagination`

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `table`: 28 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 19/11/2026 · Solo web: Android e iOS en `not-applicable` (responsable del DSDD, 15/11/2026: en las apps los pares de dato y valor son la DescriptionList).
- 19/11/2026 · Un componente de tabla de datos, no el pattern: barra de herramientas, filtros, vistas guardadas, acciones en bloque, comparar, edición, vista de tarjetas y «cargar más» van al pattern de datos (CDS-T43), que compone esta tabla.
- 19/11/2026 · `table` semántica con `caption`, cabeceras de columna y `aria-sort` solo en la ordenada, como GOV.UK y USWDS. Sin `role="grid"`: las flechas entre celdas solo hacen falta en una tabla que se edita, que es del pattern.
- 19/11/2026 · `category` `containers`, como el ListItem: el DSDD no tiene página de Figma ni sitio en `CATS` para `data-visualization`.
- 19/11/2026 · El orden alterna entre ascendente y descendente; «sin ordenar» solo es el punto de partida, como el `sortDescriptor` de React Aria. Carbon documenta tres estados; se descarta volver a «sin ordenar» al pulsar porque desordena sin avisar. La flecha solo sale en la columna ordenada: por eso una tabla que se puede ordenar empieza ordenada.
- 19/11/2026 · El orden son dos valores, `bindings.sortColumn` y `bindings.sortDirection`, con un evento cada uno: la norma no admite un objeto como carga (`{ column, direction }`). Hueco de la norma, en el informe.
- 19/11/2026 · Selección múltiple (`config.selectionMode`) con casillas que son instancias del Checkbox (regla 31): una por fila y la de seleccionar todo, `indeterminate` si solo hay algunas, sobre la página que se ve. Sin selección única: elegir un registro es abrir su Link.
- 19/11/2026 · Los fondos de una fila salen de los semánticos que ya hay: reposo `surface.raised`, banda `surface.background.subtle` y seleccionada `surface.selected`, con la franja de `border.selected` (R-B-032) y la casilla marcada, que es la señal que no depende del color (WCAG 1.4.1). El cursor es el gris de la banda, y por eso con bandas las filas no responden. No se usa `surface.states.hover-subtle`: es el sombreado del IconButton y del Checkbox de dentro, y su cursor no se vería (1,00:1).
- 19/11/2026 · Límite conocido, medido: en Coppel Light el cursor del IconButton tertiary-neutral es igual al fondo de la fila seleccionada (`surface.selected` y `surface.states.hover-subtle` valen lo mismo: 1,00:1), y en Coppel Dark casi igual al gris del cursor y de la banda (1,01:1, ΔE 0,086 en OKLab). Su pulsado (1,42:1 sobre la seleccionada en los dos temas) y su anillo de foco sí se ven. La fila seleccionada contra la de banda da 1,17:1 en Light (ΔE 0,067): la distinguen la franja (4,68:1 sobre su fondo) y la casilla marcada, no el fondo. En Coppel Dark, desde la v6.10.0, 1,13:1 (decisión de más abajo).
- 19/11/2026 · Nada interactivo anidado: la fila no se pulsa. El dato principal con página propia es un Link, y las acciones, hasta tres IconButton tertiary-neutral (R-B-052). Las que no caben no se inventan: el Menu se decidió «no es componente».
- 19/11/2026 · **Como mucho tres acciones por fila, sin menú** (decisión del responsable del DSDD, CDS-T49): lo que no cabe va en el detalle del registro, al que lleva su Link. El Menu sigue sin ser componente.
- 19/11/2026 · **20 filas por página por defecto** (decisión del responsable del DSDD, CDS-T49), la misma cifra que el Pagination; cada tabla puede cambiar `config.pageSize`.
- 19/11/2026 · **`surface.selected` pasa en Coppel Dark de `blue.800` a `blue.900`** (decisión del responsable del DSDD, CDS-T49, fuente v6.10.0). Medido con `sonda-contraste.mjs`: la fila seleccionada contra la de banda, de 1,01:1 a 1,13:1; contra el reposo, de 1,29:1 a 1,45:1; el cursor del IconButton sobre ella, de 1,00:1 a 1,12:1, y todo lo que va encima sube (dato 15,29:1, Link 9,25:1). En Light no hay margen: con `blue.200` el Link se quedaría en 3,30:1, y la siguen distinguiendo la casilla y la franja (WCAG 1.4.1). Afecta también a la SelectionCardOption, único otro consumidor.
- 19/11/2026 · Dos densidades con el alto de los tokens de control: `sm` (`size.control.md`) y `md` (`size.control.lg`). Carbon documenta cinco; con dos caben la casilla y un IconButton del mismo tamaño con aire.
- 19/11/2026 · Bandas (`config.striped`, como USWDS, Carbon y Chakra UI) y cabecera fija (`config.stickyHeader`, como USWDS y Chakra UI) opcionales. El `unstyled` de producción no se adopta: es el reinicio de estilos de Chakra, no un aspecto. `simple` es el aspecto único.
- 19/11/2026 · Cabeceras en tipo de frase y seminegrita, no en MAYÚSCULAS: se leen peor y la página de escritura las prohíbe para destacar. Abreviables si impiden estrechar la columna (R-B-078), con el nombre completo en `accessibility.label` de la TableHeaderCell.
- 19/11/2026 · Números a la derecha (`config.align` `end`), como GOV.UK y USWDS. Sharp Sans ya dibuja las cifras con el mismo ancho (588 unidades de 0 a 9 en los pesos 400 a 700, medido en sus ficheros, y tiene `tnum`); web pide `tabular-nums` por la fuente de respaldo.
- 19/11/2026 · Celda combinada (R-B-075): la `description` de la TableRow bajo el dato principal en seminegrita. R-B-076 y R-B-080 son reglas de uso; R-B-077 es `config.compact` de la TableHeaderCell, y una tabla ancha se condensa así antes de desplazarse (R-B-079).
- 19/11/2026 · En el teléfono, `stacked` por defecto: pares cabecera–valor sin desplazamiento horizontal, como la tabla apilada de USWDS (R-B-083). El `stacked` de producción es otra cosa: en la v1.0.0, la tabla traspuesta (cabeceras de fila y un registro por columna), que cubre `config.rowHeader`; en la v2.0.0, la cabecera tintada con bandas, con el dato principal y la casilla arriba al inicio y las acciones arriba al final (R-B-084, R-B-085). La cabecera queda como una franja con seleccionar todo y las columnas que ordenan: lo que recibe el foco no se oculta. `scroll`, con la primera columna fija, para comparar. El «Ver más» de R-B-086 va al pattern: pide un estado abierto por registro y elegir columnas prioritarias.
- 19/11/2026 · Cargando, filas de Skeleton text, como pide Carbon («use skeleton states instead of spinners»); vacía, `data.emptyMessage`. El EmptyState no existe aún (CDS-T26): cuando exista, la tabla vacía lo compondrá.
- 19/11/2026 · El pie lleva el rango «1–20 de 240», que el Pagination dejó para la tabla, y un Pagination numbered del tamaño de la tabla. El selector de filas por página va al pattern con «cargar más» (R-B-092 a R-B-094): sería un Select compuesto con otro binding, y depende de la pantalla.
- 19/11/2026 · Producción (las cuatro tablas de Coppel.com, leídas en Figma el 19/11/2026) solo tiene tablas de contenido: especificaciones, una comparación, las garantías y unas tarifas. Ninguna ordena, selecciona ni lleva acciones de fila. Esas tres cosas se quedan, sin caso en producción, porque el responsable del DSDD pidió una tabla mejor que la de hoy y las respaldan los sistemas de referencia y UX Movement; van apagadas por defecto.
- 19/11/2026 · Las especificaciones de un producto (clave y valor en dos columnas) no son una Table: son la DescriptionList (CDS-T26).
- 19/11/2026 · Cabecera de fila (`config.rowHeader`): la primera celda de cada fila es un `th scope="row"` en seminegrita. Cubre la comparación de beneficios, las garantías, las tarifas y la tabla traspuesta de la v1.0.0, y el lector de pantalla anuncia cada valor con el nombre de su fila y de su columna.
- 19/11/2026 · Celda de sí o no: un ✓ (check) o un ✗ (close) con su texto oculto a la vista, «Incluido» o «No incluido». El ✓ va en `icon.states.success.deep` (3,43:1 o más sobre los fondos de la fila en Light) y el ✗ en `text.body.secondary`, neutro: no incluir algo no es un error. La forma distingue los dos sin el color (WCAG 1.4.1). Los nombres de los iconos, por confirmar en la biblioteca.
- 19/11/2026 · Texto largo (las garantías): las celdas pasan a varias líneas y se alinean arriba, para que cada fila se lea desde su primera línea; las columnas de largo fijo (`config.compact`) no se parten y dejan el ancho al texto. Sin un ancho máximo propio: con las columnas cortas ajustadas, la de texto se queda en un ancho de lectura, y otro token sería una medida más que mantener.
- 19/11/2026 · La cabecera no lleva fondo: se distingue por la seminegrita y por la línea `table.header.border`, más marcada que la de entre filas. La v2.0.0 la tintaba del mismo #F1F4FA que sus bandas, y una tabla de tarifas con cabecera gris la confundía igual: con bandas, la cabecera parecía una banda más. Carbon le pone fondo (sin comprobar); aquí lo prohíbe la colisión con `config.striped`.
- 19/11/2026 · Sin bordes en todas las celdas: la línea entre filas basta, y las columnas se separan por su alineación y su relleno. Los bordes de la tabla de tarifas de producción duplican la estructura que ya da la alineación.
- 19/11/2026 · Sin alineación centrada: solo inicio y fin según el dato. Un valor centrado deja los dos bordes irregulares y no se lee de arriba abajo; las tarifas centradas de producción pasan a rangos al inicio y porcentajes al final.
- 19/11/2026 · Dos hijos con contrato propio (`partOf`): la TableHeaderCell (orden y cursor) y la TableRow (selección y celdas). Producción dibuja por columnas (`.colum`); aquí se construye por filas, como en HTML.
- 19/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 16/12/2026 · **La columna de acciones lleva su título a la vista, «Acciones»** (CDS-T76, evaluación de Iván). Estaba solo para el lector de pantalla: una cabecera vacía entre las demás parece un olvido, y el título ya existía.
- 16/12/2026 · **Cargando es un estado, no una variante con nombre de componente** (CDS-T76): es `state.loading`, y dentro compone el Skeleton.

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 19/11/2026 | Beta | Primera versión, desde la Table de producción como inventario de casos: semántica nativa, orden, selección con Checkbox, acciones con IconButton, carga con Skeleton, pie con Pagination y vista apilada en el teléfono |
| 0.2.0 | 16/12/2026 | Beta | La columna de acciones, con su título a la vista (CDS-T76) |
| 0.3.0 | 19/12/2026 | Beta | Implementado en `@coppel/dsdd/componentes` como `DsTable`, con `DsTable.HeaderCell`, `DsTable.Row` y `DsTable.Cell`. Resueltos los «por confirmar»: el título va en `<caption>` con `caption-side: top` desde la receta; la cabecera de fila es un `<th scope="row">` de `Table.ColumnHeader` dentro del cuerpo; la fila seleccionada se marca con `data-selected`. Bindings controlados y no controlados; `onPageChange` recibe el número de página |

## Contrato completo · JSON

Contenido íntegro de `componentes/table/table.contrato.json`, con SHA-1 `f794ca6cc8200fb0743ee929af27d894c28a002d`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.3.0",
  "id": "table",
  "name": "Table",
  "version": "0.2.0",
  "category": "containers",
  "description": "Ordena registros en filas y columnas para que se puedan leer, comparar, ordenar y seleccionar: cada fila es un registro y cada columna, un dato de todos ellos.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "not-applicable",
    "ios": "not-applicable"
  },
  "notApplicable": {
    "android": "En un teléfono no caben las columnas: los pares de dato y valor de las apps son la DescriptionList (responsable del DSDD, 15/11/2026).",
    "ios": "En un teléfono no caben las columnas: los pares de dato y valor de las apps son la DescriptionList (responsable del DSDD, 15/11/2026)."
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "description": "La tabla entera, sobre table.bg. Cómo se ve en el teléfono lo dice config.mobileLayout."
    },
    {
      "name": "caption",
      "kind": "text",
      "required": true,
      "description": "El título visible (data.title), que es también el nombre accesible de la tabla."
    },
    {
      "name": "description",
      "kind": "text",
      "presentWhen": "data.description",
      "description": "Una frase bajo el título que dice qué recoge la tabla o de cuándo son los datos."
    },
    {
      "name": "header",
      "kind": "container",
      "required": true,
      "description": "La fila de cabecera: una TableHeaderCell por columna, con la línea table.header.border debajo. Con config.stickyHeader queda fija arriba al desplazarse."
    },
    {
      "name": "select-all",
      "kind": "control",
      "interactive": true,
      "presentWhen": "config.selectionMode",
      "description": "Solo con config.selectionMode multiple: es un Checkbox con la etiqueta oculta, del config.size de la Table. Marca o desmarca las filas de la página; indeterminado si hay algunas."
    },
    {
      "name": "body",
      "kind": "slot",
      "required": true,
      "description": "Las filas de datos, cada una una TableRow del mismo config.size. Con config.striped, una de cada dos es banda."
    },
    {
      "name": "loading-indicator",
      "kind": "indicator",
      "presentWhen": "state.loading",
      "description": "Mientras carga: filas de Skeleton text en lugar de los datos, con la cabecera a la vista."
    },
    {
      "name": "empty-message",
      "kind": "text",
      "description": "Sin filas y sin cargar: data.emptyMessage, centrado en el cuerpo, bajo la cabecera."
    },
    {
      "name": "footer",
      "kind": "container",
      "presentWhen": "config.showPagination",
      "description": "Solo con config.showPagination: el pie, con el rango al inicio y el Pagination al final."
    },
    {
      "name": "range",
      "kind": "text",
      "presentWhen": "config.showPagination",
      "description": "«1–20 de 240»: las filas que se ven y el total (data.totalRows). Se anuncia al cambiar de página."
    },
    {
      "name": "pagination",
      "kind": "control",
      "interactive": true,
      "presentWhen": "config.showPagination",
      "description": "Es un Pagination numbered del config.size de la Table, con data.totalPages calculado de data.totalRows y config.pageSize."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, orders-table)."
  },
  "data": [
    {
      "name": "title",
      "type": "string",
      "required": true,
      "part": "caption",
      "maxWords": 6,
      "description": "El título de la tabla, en tipo de frase: dice qué registros lleva («Pedidos recientes»). Es su nombre accesible."
    },
    {
      "name": "description",
      "type": "string",
      "part": "description",
      "maxWords": 20,
      "description": "Una frase opcional bajo el título: de qué periodo son los datos o qué se puede hacer con ellos."
    },
    {
      "name": "emptyMessage",
      "type": "string",
      "default": "No hay resultados",
      "part": "empty-message",
      "maxWords": 12,
      "description": "El mensaje de la tabla sin filas. Dice qué está vacío y, si se puede, por qué: «Aún no tienes pedidos»."
    },
    {
      "name": "totalRows",
      "type": "number",
      "part": "range",
      "description": "Cuántos registros hay en total, en todas las páginas: es el «de 240» del rango y, con config.pageSize, el total de páginas del Pagination."
    }
  ],
  "bindings": [
    {
      "name": "sortColumn",
      "type": "string",
      "changeEvent": "onSortColumnChange",
      "part": "header",
      "description": "El identificador de la columna por la que se ordena; vacío, sin ordenar. La persona lo cambia al pulsar la cabecera de otra columna que se puede ordenar."
    },
    {
      "name": "sortDirection",
      "type": "enum",
      "values": [
        "ascending",
        "descending"
      ],
      "default": "ascending",
      "changeEvent": "onSortDirectionChange",
      "part": "header",
      "description": "El sentido del orden de bindings.sortColumn. Pulsar la columna ordenada lo invierte; pulsar otra la ordena en ascending."
    },
    {
      "name": "selectedRows",
      "type": "list",
      "items": "string",
      "default": [],
      "changeEvent": "onSelectionChange",
      "part": "body",
      "description": "Los data.value de las filas marcadas, con config.selectionMode multiple. La persona los cambia con la casilla de cada fila o con la de seleccionar todo."
    },
    {
      "name": "page",
      "type": "number",
      "default": 1,
      "changeEvent": "onPageChange",
      "part": "pagination",
      "description": "La página que se ve, con config.showPagination: un entero entre 1 y el total de páginas. Es el bindings.page del Pagination del pie."
    }
  ],
  "config": [
    {
      "name": "size",
      "type": "enum",
      "values": [
        "sm",
        "md"
      ],
      "default": "md",
      "part": "container",
      "tokens": [
        "table-row.size.*",
        "table-header-cell.size.*",
        "table.size.*"
      ],
      "description": "Densidad: alto de filas y cabecera y relleno de las celdas. md por defecto; sm para tablas largas. Las partes compuestas toman el mismo tamaño."
    },
    {
      "name": "selectionMode",
      "type": "enum",
      "values": [
        "none",
        "multiple"
      ],
      "default": "none",
      "part": "body",
      "description": "none, por defecto: sin selección. multiple: una casilla por fila y la de seleccionar todo; lo seleccionado, en bindings.selectedRows."
    },
    {
      "name": "mobileLayout",
      "type": "enum",
      "values": [
        "stacked",
        "scroll"
      ],
      "default": "stacked",
      "part": "container",
      "description": "Por debajo del punto de corte sm. stacked, por defecto: cada registro, un bloque de pares cabecera–valor. scroll: desplazamiento a lo ancho con la primera columna fija, para comparar."
    },
    {
      "name": "pageSize",
      "type": "number",
      "default": 20,
      "part": "range",
      "description": "Cuántas filas lleva cada página, con config.showPagination: da el rango y, con data.totalRows, el total de páginas."
    },
    {
      "name": "stickyHeader",
      "type": "boolean",
      "default": false,
      "part": "header",
      "description": "La cabecera se queda fija arriba al desplazar una tabla larga, para no perder qué es cada columna."
    },
    {
      "name": "rowHeader",
      "type": "boolean",
      "default": false,
      "part": "body",
      "description": "La primera columna nombra cada fila (th scope=\"row\"): el beneficio en una comparación, el tipo de garantía o el rango de compra. Su dato va en seminegrita."
    },
    {
      "name": "striped",
      "type": "boolean",
      "default": false,
      "part": "body",
      "description": "Bandas: una fila de cada dos con table-row.striped. Con bandas, las filas no cambian con el cursor."
    },
    {
      "name": "showPagination",
      "type": "boolean",
      "default": false,
      "part": "footer",
      "description": "Enseña el pie con el rango y el Pagination. Sin él, la tabla lleva todas sus filas."
    }
  ],
  "state": [
    {
      "name": "loading",
      "type": "boolean",
      "default": false,
      "part": "loading-indicator",
      "overrides": [
        "interactions"
      ],
      "description": "Los datos están cargando: filas de Skeleton, la tabla ocupada y nada responde. Lo declara quien la usa."
    }
  ],
  "interactions": {
    "select-all": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "pagination": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "table",
    "keyboard": [
      "activate",
      "toggle"
    ],
    "properties": []
  },
  "events": [
    {
      "name": "onSortColumnChange",
      "type": "event",
      "payload": "string",
      "description": "Se emite con el identificador de la columna al ordenar por otra. Aviso de cambio de bindings.sortColumn."
    },
    {
      "name": "onSortDirectionChange",
      "type": "event",
      "payload": "string",
      "description": "Se emite con el sentido nuevo (ascending o descending) cuando cambia. Aviso de cambio de bindings.sortDirection."
    },
    {
      "name": "onSelectionChange",
      "type": "event",
      "payload": "list",
      "description": "Se emite al marcar o desmarcar una casilla, con la lista nueva de data.value seleccionados. Es el aviso de cambio de bindings.selectedRows."
    },
    {
      "name": "onPageChange",
      "type": "event",
      "payload": "number",
      "description": "Se emite con la página nueva al cambiarla en el Pagination del pie. Es el aviso de cambio de bindings.page."
    }
  ],
  "constraints": [
    {
      "when": {
        "config.showPagination": true
      },
      "require": {
        "present": "data.totalRows"
      },
      "severity": "error",
      "message": "Con config.showPagination, la tabla necesita data.totalRows para el rango y el total de páginas."
    },
    {
      "when": {
        "config.selectionMode": "none"
      },
      "require": {
        "absent": "bindings.selectedRows"
      },
      "severity": "warning",
      "message": "Sin config.selectionMode multiple las filas no se seleccionan: bindings.selectedRows no hace nada."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Con un título visible que diga qué registros lleva: es el nombre de la tabla.",
      "Las cabeceras en tipo de frase, cortas; si hay que abreviarlas, con el nombre completo para el lector de pantalla.",
      "Los números y los importes alineados a la derecha, y su cabecera también.",
      "Si se puede ordenar, empieza ordenada por la columna que más ayuda a decidir, para que la flecha diga que se puede.",
      "Dos datos que se leen juntos, en una celda combinada: el principal arriba y el secundario debajo.",
      "En una comparación, la primera columna es cabecera de fila.",
      "Un ✓ o un ✗ siempre con su texto: «Incluido» o «No incluido».",
      "Por debajo del punto de corte sm, cada registro apilado; scroll solo para comparar registros dato a dato."
    ],
    "never": [
      "Para maquetar: si no hay registros con los mismos datos, no es una tabla.",
      "En las apps: allí los pares de dato y valor son la DescriptionList.",
      "Toda la fila pulsable si lleva casilla, enlace o acciones: nada interactivo dentro de algo que se pulsa.",
      "Más de tres acciones visibles por fila.",
      "Cabeceras en mayúsculas sostenidas.",
      "Una tabla vacía sin mensaje, ni un Spinner en lugar de las filas mientras carga.",
      "Texto centrado: cada columna se alinea al inicio o al final según su dato."
    ]
  },
  "openQuestions": []
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/table/table.contrato.json` | `f794ca6cc8200fb0743ee929af27d894c28a002d` |
| `componentes/table/table.guia.md` | `170d683cea5adc3aa2ec014def2b22e7c53193a1` |
| `componentes/table/table.web.md` | `727de316a6d807232a904173fc884635b1be4df8` |
| `tokens/componentes/table.tokens.json` | `5394c5a5cf6ceafbccfb1af74cc375591306f19b` |
| `componentes/table-header-cell/table-header-cell.contrato.json` | `719b3ecbd0823404158f05fd2e87b7fbde91c659` |
| `componentes/table-header-cell/table-header-cell.guia.md` | `12e0d44ff0a7c9cf5c52640c772e19839164e3ca` |
| `componentes/table-header-cell/table-header-cell.web.md` | `666f9ecd8bcc3bf8c62f1d8cfe1a94833d7a0ba2` |
| `tokens/componentes/table-header-cell.tokens.json` | `77ad8ae0ec09c1c9c07e1af293d5f5ea06728be6` |
| `componentes/table-row/table-row.contrato.json` | `a8a5883348e66351b95a87c777a9de4ea6f4d85e` |
| `componentes/table-row/table-row.guia.md` | `e292f8247acc827578c6441f0b878abb52ad4e11` |
| `componentes/table-row/table-row.web.md` | `a54cfcf6a95823aff5f81ab6494902bede3a3685` |
| `tokens/componentes/table-row.tokens.json` | `1c9bc02ec60fe4d1474a3fb57173a3f9c94ed4da` |
