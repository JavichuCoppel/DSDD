# DescriptionList

## Definición

> **Borrador.** Propuesta de /dsdd (20/11/2026) sobre la «Table» de las apps de producción (Android e iOS, `size=sm|lg`), que es una lista de pares de dato y valor, y sobre la tabla de especificaciones de Coppel.com. Pendiente de revisar con Diseño y con el equipo de desarrollo; los nombres nativos «por confirmar» los cierra ese equipo en su documento.

La DescriptionList presenta los datos de **una sola cosa** —un producto, un pedido, una cuenta, una compra— en pares de término y valor,
uno por fila: «Marca · Adidas», «Fecha de entrega · 17 de agosto de 2026», «Total · $5,000». Se lee de arriba abajo y no se pulsa: lo
único que se pulsa es la acción que lleve una fila.

**Dónde acaba y empieza su vecino.** La [Table](#/componentes/table) compara **varios** registros, uno por fila y un dato por columna;
la DescriptionList enseña **uno**, un dato por fila. El [ListItem](#/componentes/list-item) es una fila que se recorre y se pulsa (un
menú, una lista de pedidos); la fila de la DescriptionList no se pulsa entera.

Cada fila es un **DescriptionListItem** (`partOf`): su API está en la pestaña API de esta ficha y en la spec, en «Partes con contrato
propio».

## Casos de uso

- **Especificaciones de producto**, en la ficha: marca, modelo, medidas, material, garantía. Si son muchas, varias listas con su
  título («Dimensiones», «Garantía»).
- **Detalle de pedido:** número de pedido, fecha, dirección de entrega, forma de pago. La dirección pasa de una línea: la lista va en
  `config.orientation` vertical, o el valor crece hacia abajo.
- **Mi cuenta:** datos personales, direcciones y crédito Coppel, con un Link «Cambiar» al final de la fila que se edita.
- **Resumen de compra** (checkout o crédito): subtotal, descuento, envío, abonos y total, con `config.size` sm, `config.valueAlign` end
  para que las cifras se comparen en vertical, los importes con un Price, el descuento como importe que resta («-$500», `config.negative`
  de su fila), el abono con el Price seguido del periodo («$199 semanales») y el total como fila destacada (`config.emphasized`).

```ejemplo
specs title divider: Especificaciones
order title link action divider: Detalle del pedido
summary title action: Resumen de compra
```

## Cuándo usarlo

- Usarla para los datos de una sola cosa (un producto, un pedido, una cuenta, una compra), un par de término y valor por fila.
- Escribir el término en pocas palabras, con mayúscula solo en la inicial y sin dos puntos detrás: el diseño ya separa el término del valor.
- Escribir el importe con un Price y la fecha con el formato de la tabla de formatos de Escritura, igual que en el resto del DSDD.
- Agrupar una lista larga en varias DescriptionList, cada una con su título («Dimensiones», «Garantía»), en lugar de paginarla.
- Usar `config.orientation` vertical cuando el valor pasa de una línea, como una dirección, y `config.valueAlign` end para las cifras de un resumen.

## Cuándo no usarlo

- No usarla para comparar varios registros o planes entre sí: eso es una Table.
- No usarla para un menú o una lista que se recorre y se pulsa fila a fila: eso es una lista de ListItem.
- No usarla para un resumen de métricas o una visión general: eso son Card.
- No cortar un valor con puntos suspensivos ni esconderlo tras «Ver más»: el valor crece hacia abajo, o la lista pasa a vertical.
- No resaltar una fila solo con el color: la fila destacada va en negrita (`config.emphasized` de su fila).

## Variantes y jerarquías

La DescriptionList no tiene variantes. Lo que cambia es la forma, con tres propiedades que reciben todas sus filas:

| Propiedad | Valores | Cuándo |
|---|---|---|
| `config.size` | `md` (por defecto) · `sm` | `sm`, con menos relleno, para un resumen de compra o de crédito; `md` para lo demás. El texto es el mismo |
| `config.orientation` | `horizontal` (por defecto) · `vertical` | `vertical` cuando los valores son largos (una dirección) o la columna no da para dos, como en el teléfono con una acción al final de las filas |
| `config.valueAlign` | `start` (por defecto) · `end` | `end` para las cifras de un resumen. Solo en horizontal |

```ejemplo
order vertical title link action divider: Detalle del pedido
```

Dentro de la lista, una fila puede ir **destacada** (`config.emphasized` de su DescriptionListItem): el total de un resumen, una por
lista como mucho.

**Qué filas lleva.** Las que tenga esa cosa: ninguna es obligatoria ni hay un número fijo, y los datos de los ejemplos son un caso. El orden lo
decide quien la usa, del dato que más se busca al que menos, y es el mismo en todas las pantallas que enseñan lo mismo.

**Dentro de otro componente.** No lleva fondo ni borde: para agruparla, va en el cuerpo de una Card, en un Accordion o en un BottomSheet.

## Anatomía

```ejemplo
order title link action divider: Detalle del pedido
```

1. **Contenedor** (`container`): la lista, sin fondo ni borde propios; ocupa el ancho de su contenedor y toma la superficie que tenga debajo.
2. **Título** (`title`): opcional, con `data.title`, en `description-list.title.text`, `description-list.title.font-size` y `description-list.title.font-weight`, a `description-list.gap` de la primera fila.
3. **Filas** (`items`): cada una es un DescriptionListItem, con su término, su valor y, si hace falta, un Link o un IconButton al final. Sus tokens son los de `description-list-item.*`. Si alguna fila lleva acción, todas reservan su columna, para que los valores queden alineados.
4. **Separador** (`separator`): con `config.divider`, es un Divider subtle entre dos filas, con los tokens del Divider. La última fila no lo lleva.

**Otros tokens del componente.** Tipografía: `description-list.font-family`, `description-list.font-weight`, `description-list.line-height`. Qué pinta cada uno lo dice su descripción en `description-list.tokens.json`.

## Estados

| Estado | Qué pasa |
|---|---|
| Reposo | La lista no tiene estados: no se pulsa ni se enfoca. |
| Lo que se pulsa dentro | El Link o el IconButton de una fila responden solos, con sus tokens: el cursor, el pulsado y el foco de cada uno. |

## Accesibilidad

- **La lista se anuncia como lista** (`accessibility.role` list): en web, el `<dl>` nativo, sin `role` añadido; en Android, la colección
  de la lista (`collectionInfo`), y en iOS (UIKit), el contenedor de tipo lista (`accessibilityContainerType`).
- **Cada fila es un solo dato:** el término y el valor se funden en un elemento que se lee «Marca, Adidas» (el rol text de la fila). En
  web son el `<dt>` (rol term) y el `<dd>` (rol definition) nativos; en Android, `Modifier.semantics(mergeDescendants = true)`, y en iOS,
  `.accessibilityElement(children: .combine)`. El Link o el IconButton de la fila quedan fuera, como elemento propio con su rol.
- **Nombre de la lista:** con `data.title`, el título la nombra (`aria-labelledby` en web). Sin él, la nombra el encabezado de la sección.
- **Orden de lectura:** el término antes que su valor, y las filas de arriba abajo. Con `config.valueAlign` end, el valor se mueve a la
  vista, no en el orden de lectura.
- **Teclado:** la lista no recibe el foco. Tab recorre los Link y los IconButton de las filas, en orden.
- **Lo que no depende del color:** la fila destacada va en negrita; el término y el valor se distinguen por la columna, y en vertical por su
  orden.
- **Contraste**, medido con `sonda-contraste.py` de la propuesta (control: `text.body.default` sobre blanco, 16,65:1): el término
  (`text.body.secondary`) da 8,86:1 sobre `surface.raised`, 6,91:1 sobre `surface.background.subtle` y 5,35:1 sobre
  `surface.background.primary` en Coppel Light, y 6,62:1, 8,49:1 y 6,62:1 en Coppel Dark; el valor, el título y la fila destacada, 10,06:1
  o más en los dos temas. El separador es decorativo: no transmite información y no se le pide 3:1.
- **Zoom y texto grande:** el texto crece con el tamaño de letra del sistema, y el valor pasa a la línea siguiente en lugar de cortarse
  (WCAG 1.4.4 y 1.4.10).

Está comprobado el contraste, con la sonda de la propuesta, en los dos temas. No se ha probado con lector de pantalla: esta guía no lo
certifica.

## Decisiones

- 20/11/2026 · **Caso 1 de la norma, misma necesidad en las tres** (responsable del DSDD, 15/11/2026, `_por-plataforma.md`): la «Table» de las apps
  es una lista de pares de término y valor, y la tabla de especificaciones de Coppel.com, también. La Table de datos sigue solo en web.
- 20/11/2026 · **Dos contratos, la lista y la fila** (`description-list-item` con `partOf`), como la Table y su TableRow: cada fila
  tiene su término, su valor y su acción, y la lista no puede llevarlos como una lista de textos.
- 20/11/2026 · **`size=sm|lg` de producción no es un tamaño**: sm enseña el título y 9 filas, y lg, 24 (sm guarda 15 filas ocultas con
  colores de otro sistema). Se descarta. Los tamaños nuevos, `sm` y `md`, cambian solo el relleno de la fila, como la Table.
- 20/11/2026 · **Sin fila de cabecera de columnas** («Title | Title» de producción): en una lista de pares, «Dato» y «Valor» no dicen
  nada que el término no diga. Queda el título de la lista, que sí la nombra (la propiedad Title de la documentación).
- 20/11/2026 · **Separador en lugar de bandas**: producción alterna `#ffffff` y `#f3f3f3`. Una lista de dos columnas en el teléfono
  se sigue bien con una línea, que es la convención de las listas de Android e iOS y la de la Summary list de GOV.UK. La línea es un
  Divider subtle (regla 31), como en el ListItem; sin ella, en un resumen corto, las filas se separan por su relleno.
- 20/11/2026 · **Dos columnas iguales en horizontal**, como en producción (dos de 137 px), y **vertical** para valores largos (Chakra UI
  DataList y GOV.UK apilan en pantallas estrechas). Ninguna medida de columna se escribe: es el reparto del ancho.
- 20/11/2026 · **El término más suave que el valor** (`text.body.secondary` y `text.body.default`), como el DataList de Chakra UI: se
  busca por el término y se lee el valor. Producción los pinta iguales.
- 20/11/2026 · **Números a la derecha** (la documentación de producción): `config.valueAlign` end, para el resumen de compra.
- 20/11/2026 · **Sin paginador ni «Ver más»** (la documentación pedía 10 filas como máximo y paginador): una lista de los datos de una
  cosa se agrupa con títulos, y un valor no se corta (WCAG 1.4.10). Los textos de dos líneas como mucho quedan como recomendación de
  escritura, no como corte.
- 20/11/2026 · **Formato de los valores** (responsable del DSDD, 20/11/2026): el importe va con el Price y la fecha con la tabla de formatos de
  Escritura («17 de agosto de 2026», `fuente/paginas/contenido/escritura.md:91`). El Price es composición (regla 31), sin tokens propios
  que lo repitan.
- 20/11/2026 · **Acción al final de la fila** (responsable del DSDD, 20/11/2026): un Link o un IconButton, por defecto nada. Composición: el Link es
  `md` en web y `lg` en las apps, el único que tienen.
- 20/11/2026 · **Importe que resta y abonos** (responsable del DSDD, 20/11/2026): el descuento o el abono aplicado se escribe «-$500» en el color normal
  del texto, con el `config.negative` que gana el Price (versión 0.3.0, en esta propuesta); el abono de un crédito es el Price seguido del
  periodo en texto, porque los abonos los compone quien usa el Price (`fuente/componentes/price/price.guia.md:47`).
- 20/11/2026 · **Roles: la lista es `list` y la fila, `text`**, no `term`. En web, `term` es solo el `<dt>`, y el valor es el `<dd>`
  (`definition`): llamar `term` a la fila entera anunciaría mal el valor. En las apps lo habitual es fundir término y valor en un elemento
  («Marca, Adidas») y dejar la acción aparte, que es lo que hacen `mergeDescendants` en Compose y `.combine` en SwiftUI (revisión del hilo
  principal, 20/11/2026).
- 20/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 16/12/2026 · **Se aclara cómo se combina y qué cambia cada propiedad** (CDS-T76, evaluación de Iván): las filas, su orden y el contenedor los pone quien la usa. Horizontal y vertical no son dos aspectos del mismo caso: una es para valores cortos y la otra para los que pasan de una línea.
