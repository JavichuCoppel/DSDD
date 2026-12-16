# DescriptionList · Android

**Versión del contrato:** 0.1.1 · **Categoría:** containers · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** XML (Views), Jetpack Compose

## Propósito y alcance

Presenta los datos de una sola cosa en pares de término y valor, uno por fila: las especificaciones de un producto, el detalle de un pedido, los datos de Mi cuenta o el resumen de una compra.

> **Borrador.** Propuesta de /dsdd (20/11/2026) sobre la «Table» de las apps de producción (Android e iOS, `size=sm|lg`), que es una lista de pares de dato y valor, y sobre la tabla de especificaciones de Coppel.com. Pendiente de revisar con Diseño y con el equipo de desarrollo; los nombres nativos «por confirmar» los cierra ese equipo en su documento.

La DescriptionList presenta los datos de **una sola cosa** —un producto, un pedido, una cuenta, una compra— en pares de término y valor, uno por fila: «Marca · Adidas», «Fecha de entrega · 17 de agosto de 2026», «Total · $5,000». Se lee de arriba abajo y no se pulsa: lo único que se pulsa es la acción que lleve una fila.

**Dónde acaba y empieza su vecino.** La [Table](#/componentes/table) compara **varios** registros, uno por fila y un dato por columna; la DescriptionList enseña **uno**, un dato por fila. El [ListItem](#/componentes/list-item) es una fila que se recorre y se pulsa (un menú, una lista de pedidos); la fila de la DescriptionList no se pulsa entera.

Cada fila es un **DescriptionListItem** (`partOf`): su API está en la pestaña API de esta ficha y en la spec, en «Partes con contrato propio».

Esta spec se genera desde `componentes/description-list/description-list.contrato.json`, `componentes/description-list/description-list.guia.md`, `componentes/description-list/description-list.android.md`, `tokens/componentes/description-list.tokens.json`, `componentes/description-list-item/description-list-item.contrato.json`, `componentes/description-list-item/description-list-item.guia.md`, `componentes/description-list-item/description-list-item.android.md`, `tokens/componentes/description-list-item.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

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

### Cuándo usarlo

- Usarla para los datos de una sola cosa (un producto, un pedido, una cuenta, una compra), un par de término y valor por fila.
- Escribir el término en pocas palabras, con mayúscula solo en la inicial y sin dos puntos detrás: el diseño ya separa el término del valor.
- Escribir el importe con un Price y la fecha con el formato de la tabla de formatos de Escritura, igual que en el resto del DSDD.
- Agrupar una lista larga en varias DescriptionList, cada una con su título («Dimensiones», «Garantía»), en lugar de paginarla.
- Usar `config.orientation` vertical cuando el valor pasa de una línea, como una dirección, y `config.valueAlign` end para las cifras de un resumen.

### Cuándo no usarlo

- No usarla para comparar varios registros o planes entre sí: eso es una Table.
- No usarla para un menú o una lista que se recorre y se pulsa fila a fila: eso es una lista de ListItem.
- No usarla para un resumen de métricas o una visión general: eso son Card.
- No cortar un valor con puntos suspensivos ni esconderlo tras «Ver más»: el valor crece hacia abajo, o la lista pasa a vertical.
- No resaltar una fila solo con el color: la fila destacada va en negrita (`config.emphasized` de su fila).

## Anatomía

```ejemplo
order title link action divider: Detalle del pedido
```

1. **Contenedor** (`container`): la lista, sin fondo ni borde propios; ocupa el ancho de su contenedor y toma la superficie que tenga debajo.
2. **Título** (`title`): opcional, con `data.title`, en `description-list.title.text`, `description-list.title.font-size` y `description-list.title.font-weight`, a `description-list.gap` de la primera fila.
3. **Filas** (`items`): cada una es un DescriptionListItem, con su término, su valor y, si hace falta, un Link o un IconButton al final. Sus tokens son los de `description-list-item.*`. Si alguna fila lleva acción, todas reservan su columna, para que los valores queden alineados.
4. **Separador** (`separator`): con `config.divider`, es un Divider subtle entre dos filas, con los tokens del Divider. La última fila no lo lleva.

**Otros tokens del componente.** Tipografía: `description-list.font-family`, `description-list.font-weight`, `description-list.line-height`. Qué pinta cada uno lo dice su descripción en `description-list.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | La lista, sin fondo ni borde propios: ocupa el ancho de su contenedor y toma la superficie que tenga debajo. |
| `title` | text | Con `data.title` | No | El título visible de la lista, encima de las filas, en description-list.title.\*. Le da nombre a la lista para las tecnologías de apoyo. |
| `items` | slot | Siempre | No | Las filas: cada una es un DescriptionListItem, con su término, su valor y, si hace falta, una acción. |
| `separator` | indicator | Con `config.divider` | No | Es un Divider del DSDD subtle, horizontal y sin sangría (config.inset none), entre dos filas: debajo de cada una salvo la última. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests.

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `title` | string | — | — | No | `title` | — | Título de la lista («Especificaciones», «Datos de entrega»). Sin él, la lista no lleva título y la nombra el encabezado de la sección en que va. Como mucho, 5 palabras. |

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` | `md` | No | `items` | `description-list-item.size.*` | Relleno de las filas: sm, compacta, para un resumen de compra o de crédito; md, para especificaciones, pedidos y Mi cuenta. El texto no cambia. Lo reciben todas sus filas. |
| `orientation` | enum | `horizontal` · `vertical` | `horizontal` | No | `items` | — | horizontal: el término y el valor en dos columnas iguales, uno al lado del otro. vertical: el término encima del valor, para valores largos como una dirección de entrega. Lo reciben todas sus filas. |
| `valueAlign` | enum | `start` · `end` | `start` | No | `items` | — | Solo en horizontal: start, el valor al principio de su columna; end, al final, para las cifras de un resumen (subtotal, envío, total), que así se comparan en vertical. |
| `divider` | boolean | — | `true` | No | `separator` | — | Pone un Divider subtle entre dos filas. Sin él, las filas solo se separan por su relleno, como en un resumen corto. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `list` · teclado: —.

Sin propiedades en esta parte.

### events · qué avisa

Sin propiedades en esta parte.

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.orientation` = `vertical` | que no esté `config.valueAlign` | warning | En vertical el valor va debajo del término, alineado al principio: config.valueAlign no hace nada. |

## Partes con contrato propio

### DescriptionListItem · `description-list-item`

Muestra un dato de la DescriptionList en una fila: su término, su valor en texto o con un Price y, si hace falta, un Link o un IconButton al final.

> **Borrador.** Propuesta de /dsdd (20/11/2026) sobre las filas de la «Table» de las apps de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de su plataforma.

El DescriptionListItem muestra un dato de la DescriptionList en una fila: su término, su valor —en texto, o un importe con un Price— y, si hace falta, un Link o un IconButton al final. **Nunca se usa suelto.** Su tamaño, su orientación y la alineación del valor los pone la DescriptionList, igual en todas sus filas.

En Figma, su máster se llama `.DescriptionListItem` y no aparece en el panel de recursos: se edita desde la instancia de la DescriptionList.

Es **parte de la DescriptionList** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía de la DescriptionList. Su contrato es la API de cada fila, y se lee en la spec y en la ficha de la DescriptionList.

#### Anatomía

1. **Contenedor** (`container`): la fila, sin fondo propio, con `description-list-item.size.<tamaño>.padding-vertical` arriba y abajo. En horizontal, el término y el valor en dos columnas iguales, a `description-list-item.column-gap`; en vertical, el valor debajo del término, a `description-list-item.row-gap`.
2. **Término** (`term`): nombra el dato, en `description-list-item.term.text`, con `description-list-item.font-size` y `description-list-item.font-weight`.
3. **Valor** (`value`): el dato en texto, en `description-list-item.value.text`. Crece hacia abajo: no se corta. Con `config.valueType` price, el texto que sigue al Price, como el periodo de un abono («$199 semanales»).
4. **Precio** (`price`): con `config.valueType` price, el valor es un Price regular `sm`, con sus tokens; en la fila destacada, `md`. Con `config.negative`, el Price resta: «-$500», en el mismo color (su `config.negative`).
5. **Enlace** (`link`): con `config.action` link, un Link al final de la fila, con sus tokens: `md` en web y `lg` en las apps.
6. **Acción** (`action`): con `config.action` icon-button, un IconButton tertiary-neutral `sm` al final de la fila, con sus tokens.

**Otros tokens del componente.** Tipografía: `description-list-item.font-family`, `description-list-item.line-height`. La fila destacada: `description-list-item.emphasized.text`, `description-list-item.emphasized.font-weight`. Qué pinta cada uno lo dice su descripción en `description-list-item.tokens.json`.

#### Variantes y jerarquías

El DescriptionListItem no tiene variantes. Su valor es un texto o un importe (`config.valueType`), lleva o no una acción al final (`config.action`) y puede ir destacado (`config.emphasized`), como el total de un resumen.

#### API

##### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | La fila, sin fondo propio, con el relleno de arriba y abajo de description-list-item.size.\<tamaño>.padding-vertical. No se pulsa: lo que se pulsa es su Link o su IconButton. |
| `term` | text | Siempre | No | El término, que nombra el dato, en description-list-item.term.text. En horizontal ocupa la primera columna; en vertical, va encima del valor. |
| `value` | text | Con `data.value` | No | El valor en texto, en description-list-item.value.text. Crece hacia abajo: no se corta. Con config.valueType price, el texto que sigue al Price, como el periodo de un abono («semanales»). |
| `price` | text | Con `data.amount` | No | Con config.valueType price, el valor es un Price del DSDD regular, de tamaño sm (md en la fila destacada), en lugar del texto; con config.negative, el Price resta («-$500», su config.negative). |
| `link` | control | Con `data.linkLabel` | Sí | Con config.action link, es un Link del DSDD al final de la fila: md en web y lg en las apps, el único tamaño que tienen. Su nombre accesible añade el término («Cambiar dirección de entrega»). |
| `action` | control | Con `data.actionIcon` | Sí | Con config.action icon-button, es un IconButton del DSDD tertiary-neutral sm al final de la fila, con su nombre accesible (accessibility.actionLabel). |

##### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests.

##### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `term` | string | — | — | Sí | `term` | — | El término: «Marca», «Fecha de entrega», «Forma de pago». Sin dos puntos detrás. Como mucho, 6 palabras. |
| `value` | string | — | — | No | `value` | — | El valor en texto, ya escrito con el formato de la tabla de formatos de Escritura: una fecha, «17 de agosto de 2026». Con config.valueType price, opcional: el texto que sigue al importe, como el periodo de un abono («semanales»). |
| `amount` | number | — | — | No | `price` | — | Con config.valueType price, el importe en pesos enteros y sin formato: lo escribe el Price («$1,299»). |
| `linkLabel` | string | — | — | No | `link` | — | Texto visible del Link, con config.action link: «Cambiar», «Ver factura». Como mucho, 2 palabras. |
| `actionIcon` | icon | — | — | No | `action` | — | Icono del IconButton, con config.action icon-button: copy para copiar un número de pedido, info para explicar un cargo. |

##### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

##### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` | `md` | No | `container` | `description-list-item.size.*` | El config.size de la DescriptionList: lo pone ella, igual en todas sus filas. |
| `orientation` | enum | `horizontal` · `vertical` | `horizontal` | No | `container` | — | El config.orientation de la DescriptionList: lo pone ella, igual en todas sus filas. |
| `valueAlign` | enum | `start` · `end` | `start` | No | `value` | — | El config.valueAlign de la DescriptionList: lo pone ella, igual en todas sus filas. |
| `valueType` | enum | `text` · `price` | `text` | No | `container` | — | Qué es el valor. text: un texto (data.value). price: un importe (data.amount), que pinta un Price. |
| `action` | enum | `none` · `link` · `icon-button` | `none` | No | `container` | — | Qué va al final de la fila. none: nada, por defecto. link: un Link que lleva a cambiar o ver el dato. icon-button: un IconButton con una acción sobre el dato, como copiarlo. |
| `emphasized` | boolean | — | `false` | No | `container` | `description-list-item.emphasized.*` | Fila destacada: el término y el valor en negrita y en el color del texto, y el Price en md. Para el total de un resumen; una por lista como mucho. |
| `negative` | boolean | — | `false` | No | `price` | — | Con config.valueType price, el importe resta (un descuento, un abono aplicado): el Price lo escribe con su config.negative, «-$500», en el mismo color. |

##### state · en qué situación está

Sin propiedades en esta parte.

##### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `link` | `hover` · `press` · `keyboard-focus` |
| `action` | `hover` · `press` · `keyboard-focus` |

##### accessibility · lo que se anuncia

Rol `text` · teclado: `activate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `actionLabel` | string | — | — | No | `action` | — | Nombre accesible del IconButton, que solo lleva icono: dice qué hace y sobre qué dato («Copiar número de pedido»). |

##### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onActionPress` | event · lleva `none` | — | — | No | — | — | Se emite al pulsar el Link o el IconButton de la fila. |

##### validation · cómo se valida

No aplica: solo se validan los campos.

##### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.valueType` = `text` | que esté `data.value` | error | Una fila de texto necesita su valor, data.value. |
| `config.valueType` = `price` | que esté `data.amount` | error | Una fila de importe necesita su cifra, data.amount: la escribe el Price. |
| `config.action` = `link` | que esté `data.linkLabel` | error | Un Link necesita su texto, data.linkLabel. |
| `config.action` = `icon-button` | que esté `data.actionIcon` | error | Un IconButton necesita su icono, data.actionIcon. |
| `config.action` = `icon-button` | que esté `accessibility.actionLabel` | error | Un IconButton solo lleva icono: necesita su nombre accesible, accessibility.actionLabel. |
| `config.valueType` = `text` | que no esté `config.negative` | warning | config.negative solo vale con config.valueType price: es el signo del Price. |

#### Estados

| Estado | Qué pasa |
|---|---|
| Reposo | El término en `text.body.secondary` y el valor en `text.body.default`. La fila no se pulsa: no tiene cursor, pulsado ni foco. |
| Importe que resta | `config.negative`: el Price lleva un menos delante («-$500») en el mismo color, y se anuncia «menos 500 pesos». No depende del color. |
| Destacada | `config.emphasized`: el término y el valor en `description-list-item.emphasized.*`, en negrita, y el Price en `md`. |
| Lo que se pulsa dentro | El Link y el IconButton responden solos, con sus tokens: el cursor, el pulsado y el foco de cada uno. |

#### Accesibilidad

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

##### En Android

- **Nivel WCAG:** AA · **Rol:** la fila es texto: el término y el valor, fundidos en un elemento con `mergeDescendants = true`. El Link y el IconButton, fuera de él, llevan el suyo (`Role.Button` en el IconButton; el Link, el de su componente).
- TalkBack lee la fila destacada igual que las demás: la negrita no se anuncia, y el término («Total») ya lo dice.

#### Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `description-list-item.term.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | Más suave que el valor: se lee primero el dato, y el término lo nombra. |
| `description-list-item.value.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `description-list-item.emphasized.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `description-list-item.emphasized.font-weight` | fontWeight | `font-weight.emphasis` | 700 | 700 | — |
| `description-list-item.column-gap` | dimension | `spacing.16` | 16px | 16px | En config.orientation horizontal, entre la columna del término y la del valor, y entre el valor y la acción. |
| `description-list-item.row-gap` | dimension | `spacing.4` | 4px | 4px | En config.orientation vertical, entre el término y el valor. |
| `description-list-item.size.sm.padding-vertical` | dimension | `spacing.8` | 8px | 8px | Compacta: el resumen de compra o de crédito, con filas cortas. |
| `description-list-item.size.md.padding-vertical` | dimension | `spacing.12` | 12px | 12px | Por defecto: especificaciones, detalle del pedido y Mi cuenta. |
| `description-list-item.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `description-list-item.font-size` | dimension | `font-size.body.md` | 14px | 14px | Tamaño del término y del valor, igual en los dos tamaños y en las tres plataformas. |
| `description-list-item.font-weight` | fontWeight | `font-weight.body` | 400 | 400 | Peso del término y del valor; la fila destacada lleva description-list-item.emphasized.font-weight. |
| `description-list-item.line-height` | number | `line-height.body` | 1.5 | 1.5 | — |

#### Implementación en Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML (Views) | beta | 0.1.0 | 20/11/2026 | Vista propia DsDescriptionListItemView, un ConstraintLayout con dos TextView y el DsPriceView, DsLinkView o DsIconButtonView del DS |
| Jetpack Compose | beta | 0.1.0 | 20/11/2026 | Row propia con dos Text de igual peso, y el DsPrice, DsLink o DsIconButton del DS |

##### Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` (por confirmar) | `Modifier.testTag` |
| `data.term` | `app:term` | Parámetro `term: String` |
| `data.value` | `app:value` | Parámetro `value: String?` |
| `data.amount` | `app:amount` (entero) | Parámetro `amount: Int?`, que recibe el `DsPrice` |
| `data.linkLabel` | `app:linkLabel` | Parámetro `linkLabel: String?` |
| `data.actionIcon` | `app:actionIcon` (un drawable de la librería del DS) | Parámetro `actionIcon: DsIcon?` |
| `config.size` | El `descriptionListSize` de la lista | El `size` de la lista |
| `config.orientation` | El `orientation` de la lista | El `orientation` de la lista: `Row` en horizontal, `Column` en vertical |
| `config.valueAlign` | El `valueAlign` de la lista | El `valueAlign` de la lista: `TextAlign.End` en el valor |
| `config.valueType` | `app:valueType` (`text`, `price`) | Implícito: con `amount` es un importe (por confirmar si se prefiere un parámetro) |
| `config.action` | `app:action` (`none`, `link`, `icon_button`) | Parámetro `action: DescriptionListAction` |
| `config.emphasized` | `app:emphasized` | Parámetro `emphasized: Boolean` |
| `config.negative` | `app:negative`, que pasa a `app:priceNegative` del `DsPriceView` | Parámetro `negative: Boolean`, que pasa a `negative` del `DsPrice` |
| `accessibility.actionLabel` | `contentDescription` del `DsIconButtonView` | Parámetro `actionLabel: String?`, el `contentDescription` del `DsIconButton` |
| `events.onActionPress` | `setOnActionPressListener` | Parámetro `onActionPress: (() -> Unit)?` |

##### Área táctil y texto

- La fila no se pulsa: lo que se pulsa es su Link o su IconButton, cada uno con el área de su componente.
- Área táctil del Link y del IconButton: 48 × 48 dp como mínimo cada uno (`minimumInteractiveComponentSize`).
- Una fila con acción mide al menos el alto de esa área, para que las áreas de dos filas vecinas no se pisen.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema; la fila crece hacia abajo y el valor no se corta.

##### Reglas de la plataforma

- **Compose:** en horizontal, una `Row` con el término y el valor en `Modifier.weight(1f)` cada uno, y la acción al final con su ancho; en vertical, una `Column`.
- `Modifier.semantics(mergeDescendants = true)` sobre el término y el valor, juntos, y la acción fuera: TalkBack lee «Marca, Adidas» como un elemento y el Link o el IconButton como otro.
- **El Link es `lg`**, el único tamaño del Link de las apps; su `contentDescription` añade el término: «Cambiar, dirección de entrega».
- **XML:** `DsDescriptionListItemView`, un `ConstraintLayout` con la misma estructura.

#### Ejemplos de uso

> **Ejemplos de referencia, sin compilar.**

##### Jetpack Compose · Componente

```kotlin
@Composable
fun DsDescriptionListItem(
    term: String,
    modifier: Modifier = Modifier,
    value: String? = null,
    amount: Int? = null,
    action: DescriptionListAction = DescriptionListAction.None,
    linkLabel: String? = null,
    actionIcon: DsIcon? = null,
    actionLabel: String? = null,
    emphasized: Boolean = false,
    negative: Boolean = false,
    onActionPress: (() -> Unit)? = null,
) {
    val l = LocalDescriptionListLayout.current
    val peso = if (emphasized) DsTokens.DescriptionListItemEmphasizedFontWeight else DsTokens.DescriptionListItemFontWeight
    Row(modifier.fillMaxWidth().padding(vertical = l.size.paddingVertical), verticalAlignment = Alignment.Top,
        horizontalArrangement = Arrangement.spacedBy(DsTokens.DescriptionListItemColumnGap)) {
        Row(Modifier.weight(2f).semantics(mergeDescendants = true) {}) {
            Text(term, Modifier.weight(1f), fontWeight = peso,
                color = if (emphasized) DsTokens.DescriptionListItemEmphasizedTextDefault else DsTokens.DescriptionListItemTermTextDefault)
            Box(Modifier.weight(1f), contentAlignment = if (l.valueAlign == DescriptionListValueAlign.End) Alignment.TopEnd else Alignment.TopStart) {
                if (amount != null) Row(horizontalArrangement = Arrangement.spacedBy(DsTokens.PriceGap), verticalAlignment = Alignment.Bottom) {
                    DsPrice(value = amount, negative = negative, size = if (emphasized) PriceSize.Md else PriceSize.Sm)
                    value?.let { Text(it, fontWeight = peso, color = DsTokens.DescriptionListItemValueTextDefault) }   // el periodo de un abono
                }
                else Text(value.orEmpty(), fontWeight = peso, color = DsTokens.DescriptionListItemValueTextDefault)
            }
        }
        when (action) {
            DescriptionListAction.Link -> DsLink(linkLabel!!, size = LinkSize.Lg, onPress = { onActionPress?.invoke() },
                modifier = Modifier.semantics { contentDescription = "$linkLabel, ${term.lowercase()}" })
            DescriptionListAction.IconButton -> DsIconButton(icon = actionIcon!!, contentDescription = actionLabel!!,
                variant = IconButtonVariant.TertiaryNeutral, size = IconButtonSize.Sm, onPress = { onActionPress?.invoke() })
            DescriptionListAction.None -> Unit
        }
    }
}
```

#### Traducción a Figma

Component set `.DescriptionListItem`, en la página de `DescriptionList`: el punto delante lo saca del panel de recursos, porque no se usa suelto.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `valueType` | variante | `text` · `price` | `config.valueType` |
| `size` | variante | `sm` · `md` | `config.size` |
| `orientation` | variante | `horizontal` · `vertical` | `config.orientation` |
| `valueAlign` | variante | `start` · `end` | `config.valueAlign` |
| `action` | variante | `none` · `link` · `icon-button` | `config.action` |
| `emphasized` | variante | `false` · `true` | `config.emphasized` |
| `term` | texto | — | `data.term` |
| `showValue` | booleano | — | `data.value`: enseña `value` |
| `value` | texto | — | `data.value` |
| `showPrice` | booleano | — | `data.amount`: enseña `price` |
| `amount` | texto | — | `data.amount` |
| `showLink` | booleano | — | `data.linkLabel`: enseña `link`; el texto va en la instancia de la parte |
| `actionIcon` | booleano | — | `data.actionIcon`: enseña `action` |
| `actionIconName` | cambio de instancia | un recurso de [DSDD] Icons, Spots & Assets | `data.actionIcon` |

**No se deduce del contrato** (lo dice el máster):

- `config.negative`: su parte `price` sale con `data.amount`

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `description-list-item`: 12 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

#### Reglas: siempre y nunca

##### Siempre

- Darle un término corto y un valor ya escrito con el formato de la tabla de formatos, o un importe con config.valueType price.
- Poner como mucho una acción al final, un Link o un IconButton, sobre ese mismo dato.

##### Nunca

- No hacer pulsable la fila entera: lo que se pulsa es su Link o su IconButton.
- No usarla suelta, fuera de una DescriptionList.

#### Decisiones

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

#### Preguntas abiertas

Ninguna.

#### Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión |

#### Contrato completo · JSON

Contenido íntegro de `componentes/description-list-item/description-list-item.contrato.json`, con SHA-1 `a1d446c792781f38dcecbfd63d0b276da9c9aa12`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.3.0",
  "id": "description-list-item",
  "name": "DescriptionListItem",
  "version": "0.1.0",
  "category": "containers",
  "description": "Muestra un dato de la DescriptionList en una fila: su término, su valor en texto o con un Price y, si hace falta, un Link o un IconButton al final.",
  "partOf": "description-list",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "beta"
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "description": "La fila, sin fondo propio, con el relleno de arriba y abajo de description-list-item.size.<tamaño>.padding-vertical. No se pulsa: lo que se pulsa es su Link o su IconButton."
    },
    {
      "name": "term",
      "kind": "text",
      "required": true,
      "description": "El término, que nombra el dato, en description-list-item.term.text. En horizontal ocupa la primera columna; en vertical, va encima del valor."
    },
    {
      "name": "value",
      "kind": "text",
      "presentWhen": "data.value",
      "description": "El valor en texto, en description-list-item.value.text. Crece hacia abajo: no se corta. Con config.valueType price, el texto que sigue al Price, como el periodo de un abono («semanales»)."
    },
    {
      "name": "price",
      "kind": "text",
      "presentWhen": "data.amount",
      "description": "Con config.valueType price, el valor es un Price del DSDD regular, de tamaño sm (md en la fila destacada), en lugar del texto; con config.negative, el Price resta («-$500», su config.negative)."
    },
    {
      "name": "link",
      "kind": "control",
      "interactive": true,
      "presentWhen": "data.linkLabel",
      "description": "Con config.action link, es un Link del DSDD al final de la fila: md en web y lg en las apps, el único tamaño que tienen. Su nombre accesible añade el término («Cambiar dirección de entrega»)."
    },
    {
      "name": "action",
      "kind": "control",
      "interactive": true,
      "presentWhen": "data.actionIcon",
      "description": "Con config.action icon-button, es un IconButton del DSDD tertiary-neutral sm al final de la fila, con su nombre accesible (accessibility.actionLabel)."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests."
  },
  "data": [
    {
      "name": "term",
      "type": "string",
      "required": true,
      "part": "term",
      "maxWords": 6,
      "description": "El término: «Marca», «Fecha de entrega», «Forma de pago». Sin dos puntos detrás."
    },
    {
      "name": "value",
      "type": "string",
      "part": "value",
      "description": "El valor en texto, ya escrito con el formato de la tabla de formatos de Escritura: una fecha, «17 de agosto de 2026». Con config.valueType price, opcional: el texto que sigue al importe, como el periodo de un abono («semanales»)."
    },
    {
      "name": "amount",
      "type": "number",
      "part": "price",
      "description": "Con config.valueType price, el importe en pesos enteros y sin formato: lo escribe el Price («$1,299»)."
    },
    {
      "name": "linkLabel",
      "type": "string",
      "part": "link",
      "maxWords": 2,
      "description": "Texto visible del Link, con config.action link: «Cambiar», «Ver factura»."
    },
    {
      "name": "actionIcon",
      "type": "icon",
      "part": "action",
      "description": "Icono del IconButton, con config.action icon-button: copy para copiar un número de pedido, info para explicar un cargo."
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
        "description-list-item.size.*"
      ],
      "description": "El config.size de la DescriptionList: lo pone ella, igual en todas sus filas."
    },
    {
      "name": "orientation",
      "type": "enum",
      "values": [
        "horizontal",
        "vertical"
      ],
      "default": "horizontal",
      "part": "container",
      "description": "El config.orientation de la DescriptionList: lo pone ella, igual en todas sus filas."
    },
    {
      "name": "valueAlign",
      "type": "enum",
      "values": [
        "start",
        "end"
      ],
      "default": "start",
      "part": "value",
      "description": "El config.valueAlign de la DescriptionList: lo pone ella, igual en todas sus filas."
    },
    {
      "name": "valueType",
      "type": "enum",
      "values": [
        "text",
        "price"
      ],
      "default": "text",
      "part": "container",
      "description": "Qué es el valor. text: un texto (data.value). price: un importe (data.amount), que pinta un Price."
    },
    {
      "name": "action",
      "type": "enum",
      "values": [
        "none",
        "link",
        "icon-button"
      ],
      "default": "none",
      "part": "container",
      "description": "Qué va al final de la fila. none: nada, por defecto. link: un Link que lleva a cambiar o ver el dato. icon-button: un IconButton con una acción sobre el dato, como copiarlo."
    },
    {
      "name": "emphasized",
      "type": "boolean",
      "default": false,
      "part": "container",
      "tokens": [
        "description-list-item.emphasized.*"
      ],
      "description": "Fila destacada: el término y el valor en negrita y en el color del texto, y el Price en md. Para el total de un resumen; una por lista como mucho."
    },
    {
      "name": "negative",
      "type": "boolean",
      "default": false,
      "part": "price",
      "description": "Con config.valueType price, el importe resta (un descuento, un abono aplicado): el Price lo escribe con su config.negative, «-$500», en el mismo color."
    }
  ],
  "state": [],
  "interactions": {
    "link": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "action": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "text",
    "keyboard": [
      "activate"
    ],
    "properties": [
      {
        "name": "actionLabel",
        "type": "string",
        "part": "action",
        "description": "Nombre accesible del IconButton, que solo lleva icono: dice qué hace y sobre qué dato («Copiar número de pedido»)."
      }
    ]
  },
  "events": [
    {
      "name": "onActionPress",
      "type": "event",
      "payload": "none",
      "description": "Se emite al pulsar el Link o el IconButton de la fila."
    }
  ],
  "constraints": [
    {
      "when": {
        "config.valueType": "text"
      },
      "require": {
        "present": "data.value"
      },
      "severity": "error",
      "message": "Una fila de texto necesita su valor, data.value."
    },
    {
      "when": {
        "config.valueType": "price"
      },
      "require": {
        "present": "data.amount"
      },
      "severity": "error",
      "message": "Una fila de importe necesita su cifra, data.amount: la escribe el Price."
    },
    {
      "when": {
        "config.action": "link"
      },
      "require": {
        "present": "data.linkLabel"
      },
      "severity": "error",
      "message": "Un Link necesita su texto, data.linkLabel."
    },
    {
      "when": {
        "config.action": "icon-button"
      },
      "require": {
        "present": "data.actionIcon"
      },
      "severity": "error",
      "message": "Un IconButton necesita su icono, data.actionIcon."
    },
    {
      "when": {
        "config.action": "icon-button"
      },
      "require": {
        "present": "accessibility.actionLabel"
      },
      "severity": "error",
      "message": "Un IconButton solo lleva icono: necesita su nombre accesible, accessibility.actionLabel."
    },
    {
      "when": {
        "config.valueType": "text"
      },
      "require": {
        "absent": "config.negative"
      },
      "severity": "warning",
      "message": "config.negative solo vale con config.valueType price: es el signo del Price."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Darle un término corto y un valor ya escrito con el formato de la tabla de formatos, o un importe con config.valueType price.",
      "Poner como mucho una acción al final, un Link o un IconButton, sobre ese mismo dato."
    ],
    "never": [
      "No hacer pulsable la fila entera: lo que se pulsa es su Link o su IconButton.",
      "No usarla suelta, fuera de una DescriptionList."
    ]
  }
}
```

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

Dentro de la lista, una fila puede ir **destacada** (`config.emphasized` de su DescriptionListItem): el total de un resumen, una por lista como mucho.

**Qué filas lleva.** Las que tenga esa cosa: ninguna es obligatoria ni hay un número fijo, y los datos de los ejemplos son un caso. El orden lo decide quien la usa, del dato que más se busca al que menos, y es el mismo en todas las pantallas que enseñan lo mismo.

**Dentro de otro componente.** No lleva fondo ni borde: para agruparla, va en el cuerpo de una Card, en un Accordion o en un BottomSheet.

## Estados

| Estado | Qué pasa |
|---|---|
| Reposo | La lista no tiene estados: no se pulsa ni se enfoca. |
| Lo que se pulsa dentro | El Link o el IconButton de una fila responden solos, con sus tokens: el cursor, el pulsado y el foco de cada uno. |

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `description-list.title.text.default` | color | `text.heading.default` | #081754 | #E3E3E3 | — |
| `description-list.title.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `description-list.title.font-weight` | fontWeight | `font-weight.heading` | 600 | 600 | — |
| `description-list.gap` | dimension | `spacing.8` | 8px | 8px | Entre el título y la primera fila. |
| `description-list.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `description-list.font-weight` | fontWeight | `font-weight.body` | 400 | 400 | Peso de la lista; el título lleva description-list.title.font-weight. |
| `description-list.line-height` | number | `line-height.heading` | 1.3 | 1.3 | Interlineado del título, que suele ir en una línea. |

## Contenido

Guía de voz: contenido/escritura. Límites: `title`, como mucho 5 palabras.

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

Está comprobado el contraste, con la sonda de la propuesta, en los dos temas. No se ha probado con lector de pantalla: esta guía no lo certifica.

### En Android

- **Nivel WCAG:** AA · **Rol:** lista: `Modifier.semantics { collectionInfo = CollectionInfo(rowCount = filas.size, columnCount = 1) }` en la `Column` (en XML, `AccessibilityNodeInfo.CollectionInfo` de `DsDescriptionListView`); el título lleva `heading()`.
- TalkBack anuncia la lista y su número de filas, y lee cada fila como un solo elemento, término y valor («Marca, Adidas»); el Link o el IconButton de la fila, aparte.
- Sin título, la lista la nombra el encabezado de la sección en que va.

## Reglas: siempre y nunca

### Siempre

- Usarla para los datos de una sola cosa (un producto, un pedido, una cuenta, una compra), un par de término y valor por fila.
- Escribir el término en pocas palabras, con mayúscula solo en la inicial y sin dos puntos detrás: el diseño ya separa el término del valor.
- Escribir el importe con un Price y la fecha con el formato de la tabla de formatos de Escritura, igual que en el resto del DSDD.
- Agrupar una lista larga en varias DescriptionList, cada una con su título («Dimensiones», «Garantía»), en lugar de paginarla.
- Usar config.orientation vertical cuando el valor pasa de una línea, como una dirección, y config.valueAlign end para las cifras de un resumen.

### Nunca

- No usarla para comparar varios registros o planes entre sí: eso es una Table.
- No usarla para un menú o una lista que se recorre y se pulsa fila a fila: eso es una lista de ListItem.
- No usarla para un resumen de métricas o una visión general: eso son Card.
- No cortar un valor con puntos suspensivos ni esconderlo tras «Ver más»: el valor crece hacia abajo, o la lista pasa a vertical.
- No resaltar una fila solo con el color: la fila destacada va en negrita (config.emphasized de su fila).

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML (Views) | beta | 0.1.0 | 20/11/2026 | Vista propia DsDescriptionListView, un LinearLayout vertical con las filas y el DsDivider del DS |
| Jetpack Compose | beta | 0.1.0 | 20/11/2026 | Column propia con las filas (Row) y el DsDivider del DS, con los colores, la tipografía y el relleno de los tokens del DS |

#### Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` (por confirmar) | `Modifier.testTag` |
| `data.title` | `app:title` | Parámetro `title: String?`, un `Text` con `Modifier.semantics { heading() }` |
| `config.size` | `app:descriptionListSize` (`sm`, `md`) | Parámetro `size: DescriptionListSize` |
| `config.orientation` | `app:orientation` (`horizontal`, `vertical`) | Parámetro `orientation: DescriptionListOrientation` |
| `config.valueAlign` | `app:valueAlign` (`start`, `end`) | Parámetro `valueAlign: DescriptionListValueAlign` |
| `config.divider` | `app:divider` (booleano) | Parámetro `divider: Boolean`: un `DsDivider` subtle entre dos filas |

#### Solo en esta plataforma

- **No es una `LazyColumn`:** una lista de los datos de una cosa es corta y va dentro de la pantalla que se desplaza. Si una ficha
  tiene muchas especificaciones, son varias listas con título, no una lista perezosa.
- TalkBack recorre las filas una a una; el título, marcado como encabezado, se alcanza con la navegación por encabezados.

#### Reglas de la plataforma

- **Compose:** una `Column` con el título y las filas (`DsDescriptionListItem`); entre dos filas, `DsDivider(variant = DividerVariant.Subtle)` si `divider`.
- **XML:** `DsDescriptionListView`, un `LinearLayout` vertical que infla una `DsDescriptionListItemView` por dato y pone un `DsDividerView` entre dos.
- La lista pasa `size`, `orientation` y `valueAlign` a todas sus filas: una fila no los cambia.
- El texto en sp; la lista no fija alto y crece hacia abajo con el tamaño de letra del sistema.

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`description-list-item.term.text.default` → `DsTokens.DescriptionListItemTermTextDefault`).

#### Jetpack Compose · Uso

```kotlin
DsDescriptionList(title = "Detalle del pedido", modifier = Modifier.testTag("order-detail")) {
    DsDescriptionListItem(term = "Número de pedido", value = "4521-0087", action = DescriptionListAction.IconButton,
        actionIcon = DsIcons.Copy, actionLabel = "Copiar número de pedido", onActionPress = { copiar("4521-0087") })
    DsDescriptionListItem(term = "Fecha", value = "17 de agosto de 2026")
    DsDescriptionListItem(term = "Dirección de entrega", value = "Av. Constitución 123, Centro, Monterrey, N. L.",
        action = DescriptionListAction.Link, linkLabel = "Cambiar", onActionPress = { abrirDirecciones() })
}
```

#### Jetpack Compose · Componente

```kotlin
@Composable
fun DsDescriptionList(
    modifier: Modifier = Modifier,
    title: String? = null,
    size: DescriptionListSize = DescriptionListSize.Md,
    orientation: DescriptionListOrientation = DescriptionListOrientation.Horizontal,
    valueAlign: DescriptionListValueAlign = DescriptionListValueAlign.Start,
    divider: Boolean = true,
    content: DescriptionListScope.() -> Unit,
) {
    val filas = DescriptionListScope(size, orientation, valueAlign).apply(content).filas
    Column(modifier.semantics { collectionInfo = CollectionInfo(rowCount = filas.size, columnCount = 1) }) {
        title?.let {
            Text(it, style = DsTypography.DescriptionListTitle, color = DsTokens.DescriptionListTitleTextDefault,
                modifier = Modifier.semantics { heading() }.padding(bottom = DsTokens.DescriptionListGap))
        }
        filas.forEachIndexed { i, fila ->
            fila()
            if (divider && i < filas.lastIndex) DsDivider(variant = DividerVariant.Subtle)
        }
    }
}
```

#### XML · Uso

```xml
<com.coppel.dsdd.DsDescriptionListView
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    app:title="Especificaciones"
    app:descriptionListSize="md" />
```

## Traducción a Figma

Component set `DescriptionList`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` | `config.size` |
| `orientation` | variante | `horizontal` · `vertical` | `config.orientation` |
| `valueAlign` | variante | `start` · `end` | `config.valueAlign` |
| `showTitle` | booleano | — | `data.title`: enseña `title` |
| `title` | texto | — | `data.title` |
| `divider` | booleano | — | `config.divider`: enseña `separator` |

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `description-list`: 7 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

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

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión, desde el inventario de la «Table» de Android de producción |

## Contrato completo · JSON

Contenido íntegro de `componentes/description-list/description-list.contrato.json`, con SHA-1 `9d85357deebd5cc80bc774c2e9acc9cc9d581547`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.3.0",
  "id": "description-list",
  "name": "DescriptionList",
  "version": "0.1.1",
  "category": "containers",
  "description": "Presenta los datos de una sola cosa en pares de término y valor, uno por fila: las especificaciones de un producto, el detalle de un pedido, los datos de Mi cuenta o el resumen de una compra.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "beta"
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "description": "La lista, sin fondo ni borde propios: ocupa el ancho de su contenedor y toma la superficie que tenga debajo."
    },
    {
      "name": "title",
      "kind": "text",
      "presentWhen": "data.title",
      "description": "El título visible de la lista, encima de las filas, en description-list.title.*. Le da nombre a la lista para las tecnologías de apoyo."
    },
    {
      "name": "items",
      "kind": "slot",
      "required": true,
      "description": "Las filas: cada una es un DescriptionListItem, con su término, su valor y, si hace falta, una acción."
    },
    {
      "name": "separator",
      "kind": "indicator",
      "presentWhen": "config.divider",
      "description": "Es un Divider del DSDD subtle, horizontal y sin sangría (config.inset none), entre dos filas: debajo de cada una salvo la última."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests."
  },
  "data": [
    {
      "name": "title",
      "type": "string",
      "part": "title",
      "maxWords": 5,
      "description": "Título de la lista («Especificaciones», «Datos de entrega»). Sin él, la lista no lleva título y la nombra el encabezado de la sección en que va."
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
      "part": "items",
      "tokens": [
        "description-list-item.size.*"
      ],
      "description": "Relleno de las filas: sm, compacta, para un resumen de compra o de crédito; md, para especificaciones, pedidos y Mi cuenta. El texto no cambia. Lo reciben todas sus filas."
    },
    {
      "name": "orientation",
      "type": "enum",
      "values": [
        "horizontal",
        "vertical"
      ],
      "default": "horizontal",
      "part": "items",
      "description": "horizontal: el término y el valor en dos columnas iguales, uno al lado del otro. vertical: el término encima del valor, para valores largos como una dirección de entrega. Lo reciben todas sus filas."
    },
    {
      "name": "valueAlign",
      "type": "enum",
      "values": [
        "start",
        "end"
      ],
      "default": "start",
      "part": "items",
      "description": "Solo en horizontal: start, el valor al principio de su columna; end, al final, para las cifras de un resumen (subtotal, envío, total), que así se comparan en vertical."
    },
    {
      "name": "divider",
      "type": "boolean",
      "default": true,
      "part": "separator",
      "description": "Pone un Divider subtle entre dos filas. Sin él, las filas solo se separan por su relleno, como en un resumen corto."
    }
  ],
  "state": [],
  "interactions": {},
  "accessibility": {
    "role": "list",
    "keyboard": [],
    "properties": []
  },
  "events": [],
  "constraints": [
    {
      "when": {
        "config.orientation": "vertical"
      },
      "require": {
        "absent": "config.valueAlign"
      },
      "severity": "warning",
      "message": "En vertical el valor va debajo del término, alineado al principio: config.valueAlign no hace nada."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Usarla para los datos de una sola cosa (un producto, un pedido, una cuenta, una compra), un par de término y valor por fila.",
      "Escribir el término en pocas palabras, con mayúscula solo en la inicial y sin dos puntos detrás: el diseño ya separa el término del valor.",
      "Escribir el importe con un Price y la fecha con el formato de la tabla de formatos de Escritura, igual que en el resto del DSDD.",
      "Agrupar una lista larga en varias DescriptionList, cada una con su título («Dimensiones», «Garantía»), en lugar de paginarla.",
      "Usar config.orientation vertical cuando el valor pasa de una línea, como una dirección, y config.valueAlign end para las cifras de un resumen."
    ],
    "never": [
      "No usarla para comparar varios registros o planes entre sí: eso es una Table.",
      "No usarla para un menú o una lista que se recorre y se pulsa fila a fila: eso es una lista de ListItem.",
      "No usarla para un resumen de métricas o una visión general: eso son Card.",
      "No cortar un valor con puntos suspensivos ni esconderlo tras «Ver más»: el valor crece hacia abajo, o la lista pasa a vertical.",
      "No resaltar una fila solo con el color: la fila destacada va en negrita (config.emphasized de su fila)."
    ]
  }
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/description-list/description-list.contrato.json` | `9d85357deebd5cc80bc774c2e9acc9cc9d581547` |
| `componentes/description-list/description-list.guia.md` | `bb2b6e250a0fd1cab78e3120e7a1ebeb3fa62869` |
| `componentes/description-list/description-list.android.md` | `3553d081b58e37db186f35b93b625e8a1be62b96` |
| `tokens/componentes/description-list.tokens.json` | `48c9c70fe28b3e64a8975719b672f11f7ad59150` |
| `componentes/description-list-item/description-list-item.contrato.json` | `a1d446c792781f38dcecbfd63d0b276da9c9aa12` |
| `componentes/description-list-item/description-list-item.guia.md` | `58b805f8ba3f2ecf17e668dbdf3060712e7eaa92` |
| `componentes/description-list-item/description-list-item.android.md` | `7975a7b2a55cac376a100cc872d2a3f1464e0ae7` |
| `tokens/componentes/description-list-item.tokens.json` | `9f234d8a768de732a51bf54b7b3f67d0a0f69c9a` |
