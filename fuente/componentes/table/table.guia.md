# Table

## Definición

> **Borrador.** Propuesta de /dsdd (19/11/2026) sobre la Table de producción (Web), las reglas de UX Movement y lo que hacen Carbon, React Aria, USWDS, GOV.UK, Atlassian y Chakra UI. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de web.

La Table ordena registros en filas y columnas para que se puedan leer, comparar, ordenar y seleccionar: cada fila es un registro
(un pedido, un cliente, un movimiento del crédito) y cada columna, un dato de todos ellos. Es una tabla de datos, no una rejilla
para maquetar: si las filas no tienen los mismos datos, no es una tabla.

Su vecino más parecido es el **ListItem**, que también apila registros, pero cada uno con un solo dato principal y sin columnas que
comparar. Y lo que en las apps enseña pares de dato y valor (la ficha de un producto) es la **DescriptionList**, otro componente. Lo
que rodea a la tabla —la búsqueda, los filtros, las acciones sobre varias filas, las vistas guardadas o la vista de tarjetas— es del
pattern de datos (CDS-T43), que la compone.

Es **solo de web**. En las apps no existe: en un teléfono no caben las columnas (decisión del responsable del DSDD, 15/11/2026).

Tiene dos partes con contrato propio, que nunca se usan sueltas: la **TableHeaderCell**, cada celda de la cabecera, con su orden, y la
**TableRow**, cada fila, con su selección y sus celdas.

## Casos de uso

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

## Cuándo usarlo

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

## Cuándo no usarlo

- Para maquetar: si no hay registros con los mismos datos, no es una tabla.
- En las apps: allí los pares de dato y valor son la DescriptionList.
- Toda la fila pulsable si lleva casilla, enlace o acciones: nada interactivo dentro de algo que se pulsa.
- Más de tres acciones visibles por fila.
- Cabeceras en mayúsculas sostenidas.
- Una tabla vacía sin mensaje, ni un Spinner en lugar de las filas mientras carga.
- Texto centrado: cada columna se alinea al inicio o al final según su dato.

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

**Celdas.** Cada columna se alinea con el `config.align` de su TableHeaderCell: `start` para texto, fechas y ✓/✗, `end` para números e
importes; nunca al centro. El texto largo pasa a varias líneas y todas las celdas se alinean arriba, para que cada fila se lea desde su
primera línea. Una celda de sí o no lleva un ✓ o un ✗ con su texto oculto a la vista (el `icon` de la TableRow). Una columna de datos de largo fijo puede ir `config.compact`, con menos relleno lateral. Dos datos que se leen a la vez
comparten celda (la `description` de la TableRow); los que se consultan por separado, como el nombre y el número de cliente, van en
columnas distintas. Cada fila destaca el dato que más ayuda a decidir.

**Cualquier dato.** Los pedidos de los ejemplos son un caso: las columnas, sus títulos y sus datos los pone quien usa la tabla. Que en el
ejemplo se ordene por «Fecha» y por «Importe» y no por las demás es por el dato, no por la columna: cada una decide si ordena
(`config.sortable` de su TableHeaderCell).

**Más columnas.** La tabla ocupa el ancho de su contenedor, sin máximo propio. Si no caben, por este orden: columnas compactas, dos datos en
una celda combinada, quitar las que no ayudan a decidir y, para comparar, `config.mobileLayout` en `scroll`.

**Dentro de una Card o sola.** La Table no lleva contenedor propio: va en la página o en el cuerpo de una Card.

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

## Accesibilidad

- Una `table` de verdad, con su `caption` (el título) y una cabecera de columna por columna con su ámbito. No es una rejilla: Tab recorre lo que se pulsa (cabeceras que ordenan, casillas, enlaces, acciones y el Pagination) y las flechas del teclado no se mueven entre celdas. Una tabla que se edita celda a celda es del pattern de datos.
- La columna ordenada se anuncia con su sentido (`aria-sort`), y solo ella lo lleva. Cada cabecera que ordena es un botón con su título.
- Cada casilla tiene su nombre: «Seleccionar todo» en la cabecera y «Seleccionar» y el dato principal en cada fila (`accessibility.selectionLabel` de la TableRow). Activarla con el foco la marca o desmarca (`toggle`).
- La fila seleccionada no depende del color: la casilla marcada, además del fondo y de la franja.
- Mientras carga, la tabla se anuncia ocupada; al terminar, el número de filas o el mensaje de vacía. El rango del pie se anuncia al cambiar de página.
- En el teléfono, la vista apilada repite la cabecera de cada dato junto a su valor, así que nada se lee sin su nombre.
- Contraste, medido con los tokens en Coppel Light y en Coppel Dark sobre los cuatro fondos de una fila (reposo, banda, cursor y seleccionada): el dato, 11,12:1 o más en Light y 10,58:1 o más en Dark; el dato secundario, 5,92:1 y 6,62:1; el Link en sus tres estados, 4,68:1 y 6,40:1; el borde de la casilla sin marcar, 3,56:1 y 4,04:1; el icono de una acción, 11,12:1 y 10,58:1; el anillo de foco, 4,68:1 y 4,31:1; la franja sobre la fila seleccionada, 4,68:1 y 5,55:1.
- Está comprobado con `validar.mjs` (texto sobre fondo, anillo de foco y roles) y con una sonda propia de lo que va encima de cada fondo, con un control positivo y un mutante. No se ha probado con lector de pantalla: esta guía no lo certifica.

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
