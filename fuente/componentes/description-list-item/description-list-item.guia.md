# DescriptionListItem

## Definición

> **Borrador.** Propuesta de /dsdd (20/11/2026) sobre las filas de la «Table» de las apps de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de su plataforma.

El DescriptionListItem muestra un dato de la DescriptionList en una fila: su término, su valor —en texto, o un importe con un Price— y,
si hace falta, un Link o un IconButton al final. **Nunca se usa suelto.** Su tamaño, su orientación y la alineación del valor los pone
la DescriptionList, igual en todas sus filas.

En Figma, su máster se llama `.DescriptionListItem` y no aparece en el panel de recursos: se edita desde la instancia de la
DescriptionList.

Es **parte de la DescriptionList** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía de la DescriptionList.
Su contrato es la API de cada fila, y se lee en la spec y en la ficha de la DescriptionList.

## Variantes y jerarquías

El DescriptionListItem no tiene variantes. Su valor es un texto o un importe (`config.valueType`), lleva o no una acción al final
(`config.action`) y puede ir destacado (`config.emphasized`), como el total de un resumen.

## Anatomía

1. **Contenedor** (`container`): la fila, sin fondo propio, con `description-list-item.size.<tamaño>.padding-vertical` arriba y abajo. En horizontal, el término y el valor en dos columnas iguales, a `description-list-item.column-gap`; en vertical, el valor debajo del término, a `description-list-item.row-gap`.
2. **Término** (`term`): nombra el dato, en `description-list-item.term.text`, con `description-list-item.font-size` y `description-list-item.font-weight`.
3. **Valor** (`value`): el dato en texto, en `description-list-item.value.text`. Crece hacia abajo: no se corta. Con `config.valueType` price, el texto que sigue al Price, como el periodo de un abono («$199 semanales»).
4. **Precio** (`price`): con `config.valueType` price, el valor es un Price regular `sm`, con sus tokens; en la fila destacada, `md`. Con `config.negative`, el Price resta: «-$500», en el mismo color (su `config.negative`).
5. **Enlace** (`link`): con `config.action` link, un Link al final de la fila, con sus tokens: `md` en web y `lg` en las apps.
6. **Acción** (`action`): con `config.action` icon-button, un IconButton tertiary-neutral `sm` al final de la fila, con sus tokens.

**Otros tokens del componente.** Tipografía: `description-list-item.font-family`, `description-list-item.line-height`. La fila destacada: `description-list-item.emphasized.text`, `description-list-item.emphasized.font-weight`. Qué pinta cada uno lo dice su descripción en `description-list-item.tokens.json`.

## Estados

| Estado | Qué pasa |
|---|---|
| Reposo | El término en `text.body.secondary` y el valor en `text.body.default`. La fila no se pulsa: no tiene cursor, pulsado ni foco. |
| Importe que resta | `config.negative`: el Price lleva un menos delante («-$500») en el mismo color, y se anuncia «menos 500 pesos». No depende del color. |
| Destacada | `config.emphasized`: el término y el valor en `description-list-item.emphasized.*`, en negrita, y el Price en `md`. |
| Lo que se pulsa dentro | El Link y el IconButton responden solos, con sus tokens: el cursor, el pulsado y el foco de cada uno. |

## Accesibilidad

- **La fila es un solo dato** (`accessibility.role` text): el término y el valor se funden en un elemento que se lee «Marca, Adidas».
  En web son el `<dt>` (rol term) y el `<dd>` (rol definition) nativos, dentro del `<div>` de la fila, que no lleva rol; en Android,
  `Modifier.semantics(mergeDescendants = true)` sobre los dos, y en iOS, `.accessibilityElement(children: .combine)`.
- **La acción queda fuera** de ese elemento: el Link o el IconButton es un elemento propio, con su rol (enlace o botón), y Tab o el gesto
  de pasar llegan a él después del dato.
- **El Link dice sobre qué dato actúa:** su texto visible es corto («Cambiar»), y su nombre accesible añade el término, «Cambiar
  dirección de entrega», como la Summary list de GOV.UK. Sin eso, varios «Cambiar» en la misma lista no se distinguen (WCAG 2.4.4).
- **El IconButton** lleva su nombre accesible en `accessibility.actionLabel`, que dice qué hace y sobre qué dato («Copiar número de
  pedido»). Se activa con Intro o Espacio (`activate`).
- El Price se anuncia con su propio nombre accesible («5,000 pesos»), no con el texto de la vista.
- La fila destacada no depende del color: va en negrita.
- Los contrastes están en la guía de la DescriptionList. No se ha probado con lector de pantalla: esta guía no lo certifica.

## Decisiones

- 20/11/2026 · Sale de las filas de la «Table» de las apps de producción, con dos columnas de término y valor. La fila no se pulsa
  entera: lleva, como mucho, un Link o un IconButton (responsable del DSDD, 20/11/2026), y nada interactivo va dentro de algo que se pulsa.
- 20/11/2026 · **Dos tipos de valor, texto e importe** (`config.valueType`): la fecha llega ya escrita con la tabla de formatos de
  Escritura, y el importe, como número para el Price (regla 31), que lo escribe con el formato de México.
- 20/11/2026 · **El nombre accesible del Link añade el término**, porque el texto visible se repite en cada fila editable (WCAG 2.4.4).
- 20/11/2026 · **Fila destacada** para el total: negrita (`font-weight.emphasis`) y el Price en `md`, para que el total se lea antes que
  sus sumandos sin depender del color.
- 20/11/2026 · **Importe que resta** (responsable del DSDD, 20/11/2026): «-$500» en el color normal del texto. La fila lo pide con `config.negative`, que pasa al `config.negative` del Price (versión 0.3.0 del Price, en esta misma propuesta).
- 20/11/2026 · **El abono de un crédito** («$199 semanales») no es pregunta: los abonos los compone quien usa el Price, junto a él (`fuente/componentes/price/price.guia.md:47`). En la fila, el Price seguido del periodo en texto: `config.valueType` price, `data.amount` 199 y `data.value` «semanales».
- 20/11/2026 · **Rol `text`, no `term`**: `term` es solo el `<dt>` de web; la fila es término y valor juntos, y en las apps se anuncia
  como un elemento («Marca, Adidas»), con la acción aparte (revisión del hilo principal, 20/11/2026).
- 20/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
