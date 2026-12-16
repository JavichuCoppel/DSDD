# Select

## Definición

> **Borrador.** Es una propuesta de /dsdd. No reproduce el select de producción: es la mejor versión que se puede construir con los semánticos actuales, con la misma anatomía de campo que el TextField. Los casos que tiene que cubrir salen de las páginas Select y Menu de Web, del SelectField de Android e iOS y del Picker de iOS. Los nombres nativos marcados «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Select sirve para elegir una opción de una lista cerrada: un estado de la república, un motivo de devolución, una talla. La etiqueta va encima de la caja, la caja enseña la opción elegida y, al pulsarla, la lista se abre debajo. Las opciones son SelectOption.

```ejemplo
filled required helper: Estado de entrega
```

Comparte con el TextField la etiqueta, la marca de obligatorio, la caja, el texto de ayuda, el de error y los tokens `field.*`. La diferencia es que no se escribe: se elige. Para escribir un dato libre está el TextField; para ver todas las opciones a la vez, si son pocas, el RadioGroup, el SegmentedButton si son de dos a cinco cortas y homogéneas, o la SelectionCard si cada una necesita un icono o una descripción para compararse.

## Casos de uso

- El estado o el municipio de una dirección de entrega.
- El motivo de una devolución o de una cancelación, de una lista que fija Coppel.
- La talla o el color de un producto, cuando hay más opciones de las que caben a la vista.
- El orden de una lista de resultados: «Más vendidos», «Precio más bajo».

En un formulario va en la misma columna que los TextField, con el mismo `config.size`.

## Cuándo usarlo

```ejemplo
filled helper: Motivo de devolución
```

- La etiqueta encima de la caja, siempre visible: corta, con mayúscula inicial y sin punto final.
- Opciones cortas, que se distinguen por su primera palabra, en un orden que se entienda: alfabético, por frecuencia o el natural del dato.
- Entre 6 y 15 opciones. Con cinco o menos, se ven todas en un RadioGroup, o en un SegmentedButton si son de dos a cinco, cortas y homogéneas; con muchas más, la persona busca: eso es un SearchField.
- El error se enseña al salir del campo y dice cómo corregirlo, en `data.errorText`.
- El mismo `config.size` que el resto de campos del formulario; en las apps, `lg`.

## Cuándo no usarlo

```ejemplo
empty: Elige varias
```

- Elegir varias opciones: eso es un CheckboxGroup.
- Escribir un valor que no está en la lista: eso es un TextField.
- Una fecha, ni con tres Select para el día, el mes y el año: eso es un DatePicker, o un TextField si es lejana, como la de nacimiento.
- Una cantidad, como las piezas de un producto: eso es un NumberField.
- Las opciones de un filtro de resultados, si son pocas y cortas, como los colores: son Tags que se marcan a la vista.
- Una acción en la lista, como «Eliminar» o «Compartir»: el Select elige un dato, no ejecuta nada.
- El placeholder como opción ni como etiqueta.
- El color como única señal del error: `data.errorText` lo dice con palabras y lleva su icono.
- `disabled` para enseñar un dato que no se puede cambiar: eso es `readOnly`.

## Variantes y jerarquías

```ejemplo
filled sm: Pequeño
filled md: Mediano
filled lg: Grande
```

El Select no tiene variantes de jerarquía. Cambia el tamaño (`config.size`), y las opciones de la lista toman el mismo.

| Tamaño | Alto de la caja y de cada opción | Texto | Cuándo |
|---|---|---|---|
| `sm` | `select.size.sm.height` | `font-size.body.md` | Tablas y filtros densos en web |
| `md` | `select.size.md.height` | `font-size.body.lg` | Por defecto en web |
| `lg` | `select.size.lg.height` | `font-size.body.lg` | Apps, y formularios destacados en web |

La lista mide lo que la caja de ancho, enseña hasta seis opciones y desplaza el resto. Flota encima de la ayuda y de lo que haya debajo, sin moverlo.

## Anatomía

```ejemplo
open required helper: Estado de entrega
```

1. **Etiqueta** (`label`): `data.label`, encima de la caja, en `select.label.text` y en seminegrita (`select.label-font-weight`).
2. **Marca de obligatorio** (`required-indicator`): el asterisco, pegado a la última palabra de la etiqueta, con `config.required`.
3. **Caja** (`box`): el rectángulo con `select.box.bg`, `select.box.border`, `select.box.border-width` y `select.radius`. Se pulsa entera y abre o cierra la lista.
4. **Valor** (`value`): la etiqueta de la opción elegida, o `data.placeholder` sin ninguna.
5. **Icono de desplegar** (`expand-icon`): `chevron-down`, en `select.icon`, al final de la caja. Gira 180° con la lista abierta.
6. **Texto de ayuda** (`helper-text`): `data.helperText`, debajo de la caja.
7. **Texto de error** (`error-text`): `data.errorText` con el icono de error delante, en `select.error.*`. Con `state.invalid`, ocupa el lugar del texto de ayuda.
8. **Lista** (`list`): las opciones, en `select.list.bg` con `select.list.border`, `select.list.radius` y la sombra `select.list.shadow`, a `select.list.gap` de la caja. Es la misma en las tres plataformas: en iOS no es el menú del sistema.

**Otros tokens del componente.** Tipografía: `select.label-font-size`, `select.helper-font-size`, `select.font-family`, `select.font-weight`, `select.line-height`. Movimiento: `select.transition-duration`, `select.transition-easing`. Medidas: `select.label-gap`, `select.helper-gap`. Color: `select.helper.text.default`, `select.helper.text.disabled`, `select.helper-icon`. Qué pinta cada uno lo dice su descripción en `select.tokens.json`.

## Estados

```ejemplo
empty helper: Vacío
filled helper: Con valor
empty hover helper: Con el cursor
open helper: Abierto
invalid: Con error
read-only helper: Solo lectura
filled disabled helper: Deshabilitado
```

| Estado | Qué pasa |
|---|---|
| Reposo | Borde de 1 px en `select.box.border.default`, con al menos 3:1 sobre la superficie. Sin opción elegida, se ve el placeholder en `select.value.text.placeholder`. |
| Hover | El borde oscurece a `select.box.border.hover`. Solo con cursor. |
| Foco | El borde pasa a 2 px y a `select.box.border.focus`. Cambian a la vez el grosor y el color. |
| Abierto | `bindings.open`: la caja sigue con el borde de foco, el chevron gira y la lista aparece debajo. Se cierra al elegir, al pulsar fuera o con Escape. |
| Con valor | La etiqueta de la opción elegida en `select.value.text.default`; si no cabe, se corta con puntos suspensivos. |
| Error | `state.invalid`: borde de 2 px en `select.box.border.invalid` y `data.errorText` con su icono en lugar de la ayuda. Lo activa `validation` al salir del campo sin elegir, o lo declara quien usa el componente. |
| Solo lectura | `state.readOnly`: caja en `select.box.bg.read-only`, el placeholder, si está vacío, en `select.value.text.placeholder-read-only`, y el mismo borde que el reposo, que da 3:1. Recibe el foco y se lee, pero la lista no se abre; sin hover y sin error. |
| Deshabilitado | `state.disabled`: gris, sin interacciones ni eventos. Gana a todos los demás estados. |

Las opciones de la lista son SelectOption (`select-option`), con sus propios estados: con el cursor, activa con el teclado, pulsada, elegida y deshabilitada.

## Accesibilidad

- En Web, el patrón es el combobox de solo selección de WAI-ARIA: la caja tiene el rol `combobox` y abre una lista `listbox` de opciones `option`. El nombre accesible es `data.label`, siempre en pantalla.
- Con la lista cerrada, Intro, Espacio o la flecha abajo la abren; las flechas recorren las opciones, Intro elige y cierra, Escape cierra sin elegir y Tab sale. Escribir una letra salta a la primera opción que empieza por ella.
- La opción activa con el teclado tiene el fondo de hover y un anillo de foco por dentro; la elegida, el icono `check` y la seminegrita. Ninguna depende solo del color.
- El texto de ayuda y el de error se anuncian después del nombre; el error, también al aparecer. `config.required` anuncia el campo como obligatorio.
- En las apps, la caja se anuncia como campo de selección con su valor y su estado abierto o cerrado, y cada opción mide al menos su área táctil.
- El borde de reposo, el de solo lectura, el de foco y el de error dan al menos 3:1 sobre las tres superficies en Coppel Light y Coppel Dark (WCAG 1.4.11), con los mismos `field.*` que el TextField. El texto, el placeholder, la ayuda y el error dan 4,5:1.
- Lo comprobado: el contraste de los textos, con `validar.mjs`. No se ha probado con lector de pantalla ni en un dispositivo, así que esta guía no lo certifica.

## Decisiones

- 17/11/2026 · **Las opciones de iOS las pinta el sistema**, así que el `.SelectOption` no aplica en iOS (decisión del responsable del DSDD, 16/11/2026); la correspondencia de cada parte de la opción con UIKit y SwiftUI pasa a select.ios.md.
- 13/11/2026 · **La mejor versión, no la de hoy**, como el TextField: las páginas Select y Menu de Web, el SelectField de las apps y el Picker de iOS sirven de inventario de casos. Lo pidió el responsable del sistema de diseño.
- 13/11/2026 · **La misma anatomía y los mismos `field.*` que el TextField**: etiqueta encima en seminegrita, borde `field.border.strong` de 1 px que pasa a 2 con foco y error, error en tono deep, sin estado de éxito, error al salir del campo. Así un formulario con los dos se ve como una sola pieza.
- 13/11/2026 · **Abierto es foco, no error.** La variante Open de producción en Web lleva el borde de error; aquí la caja abierta conserva el borde de foco y el chevron gira, como en las apps.
- 13/11/2026 · **Las opciones son un componente hijo, SelectOption**, como el Radio del RadioGroup y como el Item de Chakra, Radix y Spectrum: cada opción tiene su valor, su texto y sus estados.
- 13/11/2026 · **La elegida se marca con un check y seminegrita, sin fondo propio.** `surface.selected` y `surface.states.hover-subtle` son el mismo azul en Coppel Light: con fondo, la opción elegida y la que tiene el cursor no se distinguirían. El fondo queda para la opción con el cursor o activa con el teclado, que además lleva un anillo de foco.
- 13/11/2026 · **Una sola opción, sin búsqueda ni escritura.** Elegir varias es el CheckboxGroup, y filtrar escribiendo es el SearchField (F6). Sin iconos en las opciones: la página Menu de Web los tenía, pero en una lista de valores distraen.
- 13/11/2026 · **Hasta seis opciones a la vista**, y el resto se desplaza dentro de la lista. Es el término medio entre el Menu de 4 y el de 12 de producción.
- 13/11/2026 · **En iOS, el menú del sistema** (`Picker` con estilo `.menu` en SwiftUI y `UIMenu` en UIKit), no la rueda: es la presentación nativa que pide el plan de la familia, se lee con VoiceOver sin trabajo extra y la rueda queda para fechas y horas. La caja es del DS; la lista, del sistema, así que en iOS los tokens `select.list.*` y `select-option.*` no se aplican.
- 13/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. Quedan PENDIENTES de revisar con Diseño y con el equipo de desarrollo.
- 18/11/2026 · **La SelectionCard, en la Definición.** Para pocas opciones que necesitan un icono o una descripción para compararse, la alternativa al Select es la SelectionCard, no solo el RadioGroup (CDS-T46; contrastado con Carbon, GOV.UK y WCAG 1.3.1).
- 18/11/2026 · **Una fecha no se pide con Select.** Tres desplegables para el día, el mes y el año obligan a recorrer listas larguísimas: es un DatePicker, o un TextField si la fecha es lejana (CDS-T46; contrastado con GOV.UK, Material 3 y Spectrum).
- 18/11/2026 · **Una cantidad es un NumberField**, como ya decía la guía del TextField (CDS-T46; contrastado con Apple HIG, Spectrum y Carbon).
- 18/11/2026 · **Las opciones de un filtro de resultados, si son pocas y cortas, son Tags**, que ya cubren los filtros; el Select queda para un filtro de una opción entre muchas (CDS-T46; contrastado con Material 3 y Polaris).
- 29/11/2026 · **En iOS, la lista es de marca, igual que en Android** (decisión del responsable del DSDD, que la mantiene aunque el Figma de producción de iOS documenta la rueda, `UIPickerView`, o la hoja de acciones, `UIAlertController`; con el criterio general del DSDD: todo componente es de marca e igual en Android e iOS, y al sistema solo va lo que pinta el sistema operativo; `_norma-contrato.md`, «Marca o sistema», fuente v6.28.1). Sustituye la del 13/11 sobre el menú del sistema (`Picker` con estilo `.menu` y `UIMenu`) y la del 17/11 sobre las opciones de iOS, sin borrarlas: la lista se abre debajo de la caja con los tokens `select.list.*`, y cada opción es un SelectOption con sus tokens, su check y sus estados, como en Android. La rueda sigue reservada para fechas y horas. Producción de iOS tampoco usaba el menú: su `SelectField` documenta la rueda (`UIPickerView`), que el DSDD descartó el 13/11, o una hoja de acciones (`UIAlertController`), y las dos son del sistema.
- 13/12/2026 · **De dos a cinco opciones cortas a la vista, un SegmentedButton** (CDS-T126; frontera decidida por el responsable del DSDD el 13/12/2026, como la de Lyft): con seis o más, el Select (la regla pasa de «entre 5 y 15» a «entre 6 y 15», para que el cinco no sea de los dos); con dos a cinco, cortas y homogéneas, se ven todas en un SegmentedButton, y si son largas o llevan descripción, en un RadioGroup. Cambian la Definición y la regla del número de opciones, en su sitio. Contrato 0.3.1.
- 15/12/2026 · **La ayuda no se mueve al abrir** (CDS-T76): la lista flota encima de la ayuda y de lo que haya debajo, y al cerrar todo sigue en su sitio. En React ya era así; el máster de Figma y la vista previa del site la empujaban hacia abajo.
- 15/12/2026 · **Solo lectura y vacío: el placeholder, en `select.value.text.placeholder-read-only`** (CDS-T76). El gris del placeholder sobre el fondo de solo lectura daba 4,15:1 en Coppel Light; con `text.body.secondary` da 6,91:1, y 8,49:1 en Coppel Dark.
- 15/12/2026 · **El asterisco va pegado a la última palabra de la etiqueta** (CDS-T76): con una etiqueta de dos líneas se quedaba a la derecha del bloque, lejos del texto.
