# Slider

## Definición

> **Borrador.** Propuesta del 23/11/2026, a partir del inventario de los Figma de producción de Android e iOS (Web no tiene Slider) y de las respuestas de negocio del responsable del DSDD del 22 y el 23/11/2026. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Slider deja elegir un valor dentro de unos límites conocidos arrastrando un pulgar sobre una pista, o tocando en ella. Sirve cuando importa más dónde cae el valor dentro de esos límites que la cifra exacta: el plazo de un crédito, el enganche, el monto de un préstamo. Con dos pulgares elige un rango, como el de un filtro de precio (`config.variant` `range`). El valor elegido se escribe siempre encima de la pista, con el formato del dato.

Sus vecinos: si la cantidad se ajusta de poco en poco, como las piezas de un producto, es un NumberField. Si la cifra exacta importa más que su lugar en la escala, es un TextField de tipo `currency`, que puede ir junto al Slider. Si solo enseña cuánto lleva un proceso y nadie lo cambia, es una ProgressBar, aunque se le parezca.

```ejemplo
single showValue showLimits: Plazo
```

## Casos de uso

Tres usos en Coppel, todos con el valor a la vista mientras se arrastra:

- **Filtro de precio** (`config.variant` `range`, `config.format` `currency`): dos pulgares para el precio mínimo y el máximo, que pueden coincidir. `config.min` y `config.max` los fija quien lo usa a partir de los resultados: el precio más bajo y el más alto de lo que se ve. La búsqueda se repite al terminar el cambio, con `events.onChangeEnd`, no con cada paso. Si quien compra quiere una cifra exacta, el filtro lleva además dos TextField de tipo `currency`, «Mínimo» y «Máximo», que mueven los pulgares: es una composición de la pantalla, no una parte del Slider.
- **Plazo o enganche de un crédito**: el plazo con `config.format` `number` y `data.unit` («12 meses»), con los plazos que se ofrecen en `config.values` (6, 12, 18, 24, 36 y 48) y `config.showMarks`; el enganche, con `config.format` `percent` («20%»).
- **Monto de un préstamo** (`config.format` `currency`): con `config.step` de N en N, como 1,000 pesos. Debajo, la pantalla puede enseñar lo que se paga en cada abono: eso no es parte del Slider.

Cada caso fija su paso: con `config.step`, fijo para montos de N en N o el de la cifra más pequeña con sentido para un valor libre, como 1 peso en un filtro de precio; con `config.values`, la lista de valores cuando los pasos no son iguales, como los plazos. Un Slider por dato; si una pantalla lleva varios, como plazo y enganche, uno debajo de otro, cada uno con su etiqueta.

## Cuándo usarlo

```ejemplo
range showValue showLimits: Precio
single showValue showMarks showLimits: Plazo
```

- Para elegir un valor o un rango dentro de unos límites conocidos, cuando importa más dónde cae dentro de ellos que la cifra exacta: un filtro de precio, el plazo o el enganche de un crédito, el monto de un préstamo.
- `config.variant` `range` para un intervalo con dos extremos, como el filtro de precio.
- `config.step` con el paso que fija cada caso: fijo para montos de N en N, o el de la cifra más pequeña con sentido para un valor libre; `config.values` si los pasos no son iguales, como los plazos de un crédito.
- En un filtro, `config.min` y `config.max` a partir de los resultados: el precio más bajo y el más alto de lo que se ve.
- `config.format` con el dato que se elige: `currency` para pesos, `percent` para un enganche, `number` con `data.unit` para un plazo.
- Con un nombre que diga qué se elige: `label`, o `accessibility.label` si ese texto ya está escrito cerca.
- Si la cifra exacta importa, como un monto, un TextField de tipo `currency` junto al Slider para escribirla: arrastrar no es preciso.
- Lo que cuesta, como volver a buscar con un filtro, al terminar el cambio (`onChangeEnd`), no con cada paso.

## Cuándo no usarlo

```ejemplo
single showMarks: Piezas
```

- Para una cantidad que se ajusta de poco en poco, como las piezas de un producto: eso es un NumberField.
- Para elegir entre pocas opciones con nombre: eso es un RadioGroup o un Select.
- Para activar o desactivar algo: eso es un Switch.
- Para enseñar cuánto lleva un proceso: eso es una ProgressBar.
- Sin límites conocidos, o con un importe que se escribe cifra a cifra: eso es un TextField de tipo `currency`.
- Con marcas de paso (`showMarks`) y más de diez pasos: los puntos se juntan y no ayudan.

## Variantes y jerarquías

```ejemplo
single showValue showLimits: Monto
range showValue showLimits: Precio
```

| Variante | Qué elige | Cuándo |
|---|---|---|
| `single` | Un valor, con un pulgar. El relleno va del inicio de la pista al pulgar. | El plazo, el enganche, el monto. |
| `range` | Un intervalo, con dos pulgares que no se cruzan y pueden coincidir. El relleno va de un pulgar al otro. | El filtro de precio. |

No tiene variantes de color. `config.size` elige el grosor y el texto: `md` en web y `lg` en las apps. `config.format` elige cómo se escriben el valor y los límites, `config.values` fija una lista de valores con pasos desiguales, y `config.showMarks` pinta un punto por paso.

## Anatomía

```ejemplo
range showValue showMarks showLimits: Precio
```

1. **Contenedor** (`container`): ocupa el ancho de su contenedor. Arriba va la línea de la etiqueta y el valor; debajo, a `slider.label-gap`, la pista con sus pulgares, y debajo de ella los límites, a `slider.limit-gap`.
2. **Etiqueta** (`label`): opcional, con `data.label`. Qué se elige, a la izquierda, en `slider.label.text.default`.
3. **Valor** (`value`): con `config.showValue`, a la derecha de la etiqueta, separados `slider.value-gap`, en `slider.value.text.default`. El valor de `bindings.value` escrito con `config.format`; en el rango, los dos extremos unidos por un guion largo («$1,299 – $5,000»). Cambia mientras se arrastra.
4. **Pista** (`track`): la escala de `config.min` a `config.max`, en `slider.track.bg.default`, con el grosor de `slider.size.<tamaño>.height` y las esquinas de `slider.radius`. Empieza y acaba medio pulgar hacia dentro: así el pulgar, en el mínimo y en el máximo, queda alineado con los textos y no se sale del contenedor. Se corta a `slider.track-gap` de cada pulgar. Tocar en ella lleva hasta ahí el pulgar más cercano.
5. **Relleno** (`fill`): lo elegido, en `slider.fill.bg.default`: del inicio de la pista al pulgar, o entre los dos pulgares en el rango.
6. **Marcas de paso** (`tick-marks`): con `config.showMarks`, un punto de `slider.mark-size` por cada paso, o por cada valor de `config.values`, en `slider.mark.track.default` sobre la pista y en `slider.mark.fill.default` sobre el relleno.
7. **Puntos de fin** (`stop-indicator`): un punto en cada extremo de la pista que no cubre el relleno, en `slider.stop.bg.default`, con el diámetro del grosor de la pista. En el valor único, solo al final; en el rango, en los dos extremos. No se pintan bajo un pulgar.
8. **Pulgar** (`thumb`): el círculo que se arrastra, de `slider.size.<tamaño>.thumb` de diámetro, en `slider.thumb.bg.default`, centrado sobre la pista. Marca `bindings.value`; en el rango, el extremo inferior.
9. **Pulgar final** (`end-thumb`): solo en el rango, igual que el pulgar. Marca `bindings.endValue` y nunca cruza al otro, pero puede coincidir con él.
10. **Mínimo** (`min-label`): con `config.showLimits`, `config.min` escrito con `config.format`, debajo del inicio de la pista, en `slider.limit.text.default`, con `slider.limit-font-size` y `slider.limit-font-weight`.
11. **Máximo** (`max-label`): con `config.showLimits`, `config.max`, debajo del final de la pista y alineado a su borde derecho.

**Otros tokens del componente.** Tipografía: `slider.font-family`, `slider.font-weight`, `slider.line-height`. Foco: `slider.thumb.focus-ring`, `slider.focus-ring.width`, `slider.focus-ring.offset`. Movimiento: `slider.transition-duration`, `slider.transition-easing`. Qué pinta cada uno lo dice su descripción en `slider.tokens.json`.

## Estados

| Estado | Qué pasa |
|---|---|
| Reposo | El pulgar en `slider.thumb.bg.default`, el mismo color que el relleno. |
| Cursor (`hover`) | Sobre un pulgar: pasa a `slider.thumb.bg.hover`. El cursor sobre la pista no cambia nada: el pulgar se mueve al pulsar. |
| Pulsado y arrastre (`press`) | Mientras se pulsa o se arrastra un pulgar, `slider.thumb.bg.active`. El valor de arriba cambia con cada paso y se emite `onValueChange` (o `onEndValueChange`); al soltar, `onChangeEnd`. Pulsar en la pista lleva hasta ahí el pulgar más cercano, en `slider.transition-duration`. |
| Foco de teclado (`keyboard-focus`) | Anillo de `slider.thumb.focus-ring` alrededor del pulgar enfocado, de `slider.focus-ring.width`, separado `slider.focus-ring.offset`. En el rango, cada pulgar se enfoca por separado. |
| Deshabilitado (`state.disabled`) | No se mueve ni se enfoca: el relleno, los puntos de fin y los pulgares pasan a `slider.fill.bg.disabled` y `slider.thumb.bg.disabled`, y los textos a sus tokens `disabled`. Gana a todo lo anterior. Debe explicarse por qué en la pantalla. |

El rango tiene dos pulgares, y cada uno, sus estados: en Figma, `thumb-hover`, `thumb-press` y `thumb-focus` son los del primero, y `end-thumb-hover`, `end-thumb-press` y `end-thumb-focus`, los del segundo.

Con «reducir movimiento», el pulgar salta a su sitio sin transición.

## Accesibilidad

- **Rol:** `slider` en cada pulgar, con su valor mínimo, máximo y actual. El valor se anuncia como se escribe, con `config.format`: «$1,299», «20%», «12 meses» (`aria-valuetext` en web, `stateDescription` en Android, `accessibilityValue` en iOS).
- **Nombre:** `data.label` o, si no hay etiqueta visible, `accessibility.label`. Es obligatorio (`constraints`). En el rango, cada pulgar se anuncia con el nombre del Slider y el suyo, `accessibility.startLabel` y `accessibility.endLabel`: «Precio, mínimo» y «Precio, máximo».
- **Teclado** (`adjust`): el foco va a cada pulgar. La pista (`track`) no recibe el foco: se pulsa con el dedo o el cursor, y con el teclado se mueve el pulgar. Las flechas suben o bajan un paso; Re Pág y Av Pág, diez pasos, o una décima parte de la escala si hay menos de diez; Inicio y Fin llevan al límite. En el rango, el límite de cada pulgar es el valor del otro. Con `config.values`, cada flecha y Re Pág o Av Pág van al valor siguiente o anterior de la lista, e Inicio y Fin, al primero y al último. Qué tecla hace cada cosa en cada plataforma lo dice su documento.
- **Arrastrar tiene alternativa de un toque** (WCAG 2.5.7): tocar en la pista lleva hasta ahí el pulgar más cercano, y las tecnologías de apoyo suben y bajan un paso con el gesto de la plataforma. Para una cifra exacta, un TextField junto al Slider (Casos de uso).
- **Área de cada pulgar** (WCAG 2.5.8): la fija el documento de cada plataforma. En el rango, cuando los pulgares se acercan, el área de cada uno se corta en el punto medio entre los dos: nunca se pisan.
- **El valor siempre a la vista.** No hay burbuja sobre el pulgar, que el dedo tapa: el valor está encima de la pista y cambia mientras se arrastra.
- **No depende del color.** La posición la dicen el pulgar, su forma y el valor escrito; el relleno la refuerza.
- **Contraste.** Lo que hay que ver para entender y usar el Slider, el pulgar, el relleno y los puntos de fin, llega a 3:1 frente a todo lo que lo rodea, que es siempre la superficie: el hueco de `slider.track-gap` separa los pulgares de la pista, como el de la ProgressBar. La pista es decorativa a efectos de WCAG 1.4.11: el final lo marcan los puntos de fin y el valor lo dice el texto. Contra la pista, el relleno se queda en 2,81:1 en Coppel Dark, y por eso no se tocan. El texto llega a 4,5:1. Las marcas de paso son una ayuda: el paso lo dicen el valor y las teclas.

| Token | Tema | `surface.raised` | `surface.background.subtle` | `surface.background.primary` |
|---|---|---|---|---|
| `slider.fill.bg.default` · `slider.stop.bg.default` · `slider.thumb.bg.default` | Coppel Light | 7,01:1 | 5,47:1 | 4,24:1 |
| `slider.fill.bg.default` · `slider.stop.bg.default` · `slider.thumb.bg.default` | Coppel Dark | 4,31:1 | 5,52:1 | 4,31:1 |
| `slider.thumb.bg.hover` | Coppel Light | 10,37:1 | 8,08:1 | 6,26:1 |
| `slider.thumb.bg.hover` | Coppel Dark | 6,40:1 | 8,20:1 | 6,40:1 |
| `slider.thumb.bg.active` | Coppel Light | 13,82:1 | 10,77:1 | 8,35:1 |
| `slider.thumb.bg.active` | Coppel Dark | 9,07:1 | 11,62:1 | 9,07:1 |
| `slider.thumb.focus-ring` | Coppel Light | 7,01:1 | 5,47:1 | 4,24:1 |
| `slider.thumb.focus-ring` | Coppel Dark | 4,31:1 | 5,52:1 | 4,31:1 |
| `slider.label.text.default` · `slider.value.text.default` | Coppel Light | 16,65:1 | 12,98:1 | 10,06:1 |
| `slider.label.text.default` · `slider.value.text.default` | Coppel Dark | 10,58:1 | 13,56:1 | 10,58:1 |
| `slider.limit.text.default` | Coppel Light | 8,86:1 | 6,91:1 | 5,35:1 |
| `slider.limit.text.default` | Coppel Dark | 6,62:1 | 8,49:1 | 6,62:1 |

Una marca sobre el relleno (`slider.mark.fill.default`) da 7,01:1 en Coppel Light y 5,28:1 en Coppel Dark contra él.

- El tema lo ponen los tokens: el componente no tiene propiedad de tema.

Está comprobado el contraste de la tabla, calculado desde los semánticos con la fórmula de WCAG 2.2, en Coppel Light y en Coppel Dark, con una sonda que da las cifras ya publicadas del relleno de la ProgressBar (7,01:1 y 4,31:1). Esta guía no certifica cómo lo anuncia cada lector de pantalla: no se ha probado con NVDA, JAWS, TalkBack ni VoiceOver.

## Decisiones

- 23/11/2026 · **Respuestas de negocio del responsable del DSDD (22/11/2026).** Tres usos: el filtro de precio con dos extremos, el plazo o el enganche de un crédito y el monto de un préstamo. Los pasos los fija cada caso: el componente admite pasos fijos y valor libre, con `config.step`.
- 23/11/2026 · **Plazos en listas irregulares: `config.values`, una lista de números (norma 1.5.0).** Respuesta del responsable del DSDD (23/11/2026): los plazos no siempre van a intervalos iguales (6, 12, 18, 24, 36, 48), y `config.step` no los cubre. El responsable del DSDD eligió ampliar la norma: desde la 1.5.0, una `list` de `config` puede ser de números. Con la lista, el pulgar solo se para en sus valores, `config.step` no se usa (una `constraint` da error si se dan los dos) y las marcas salen de la lista. Los valores van a la misma distancia en la pista, no a la de su cifra: cada plazo cuesta lo mismo de alcanzar, y es como se construye en las tres plataformas, con un Slider de índices (0, 1, 2…) que anuncia el valor de la lista.
- 23/11/2026 · **En el filtro de precio, los límites salen de los resultados y los dos extremos pueden coincidir** (responsable del DSDD, 23/11/2026). `config.min` y `config.max` los fija quien lo usa con el precio más bajo y el más alto de lo que se ve; `bindings.endValue` puede ser igual a `bindings.value`, para buscar un precio exacto.
- 23/11/2026 · **Un componente para el valor y el rango, con `config.variant` `single` o `range`.** Tienen el mismo propósito, elegir dentro de unos límites, y la misma anatomía con un pulgar más: es una variante, como dice la norma (caso 3), y así lo tratan Material 3 (el *range slider* es una configuración del Slider) y React Aria (un Slider con varios pulgares). En código, cada plataforma usa la pieza que tenga: `RangeSlider` en Android, un control propio en iOS. El extremo superior es otro `binding`, `bindings.endValue`, con su evento: un `binding` de tipo `list` solo admite textos, y los dos extremos son números.
- 23/11/2026 · **El valor, escrito encima de la pista y siempre a la vista, sin burbuja.** Es la etiqueta y el valor de la ProgressBar y de Spectrum. En producción, Android sacaba una burbuja sobre el pulgar al pulsar: en el móvil el dedo la tapa justo cuando se mira, y sería un Tooltip con su propia composición. Encima de la pista se lee mientras se arrastra, también en el rango.
- 23/11/2026 · **El componente escribe las cifras: `config.format` y `data.unit`.** El valor que se anuncia (`aria-valuetext`) tiene que llevar el formato del dato, y el contrato no admite una función que lo calcule. Con `currency`, como el Price: el signo de pesos pegado, la coma de miles y sin decimales («$1,299», `price.guia.md`, línea 93); con `percent`, «20%», sin espacio (`paginas/contenido/escritura.md`, línea 89); con `number`, la cifra y la unidad («12 meses»).
- 23/11/2026 · **Pulgar redondo, del color del relleno, separado de la pista por un hueco.** Es la forma de iOS, Spectrum y la web, y en Android el tirador de línea es propio de Material 3. El hueco de `slider.track-gap` es el de la ProgressBar (`progress-bar.guia.md`, línea 121, «Relleno, hueco y marca de fin»): el pulgar y el relleno solo tocan la superficie, y llegan a 3:1 en los dos temas. Sin hueco, el pulgar contra la pista da 2,81:1 en Coppel Dark. Por la misma razón, la pista acaba en un punto de fin del color del relleno.
- 23/11/2026 · **El relleno en `indicator.fill` y el pulgar en `action.secondary.border.*`.** En reposo tienen el mismo color (`color.blue.500` en Coppel Light y `color.blue.300` en Coppel Dark), y el pulgar necesita además cursor, pulsado y deshabilitado, que `indicator.*` no tiene. No hace falta ningún semántico nuevo. `action.primary.bg.default` se queda en 2,82:1 sobre `surface.raised` en Coppel Dark.
- 23/11/2026 · **El pulgar no es un PaginationItem aunque comparta sus colores.** `scripts/dsdd-composicion-fuente.mjs` señala `slider.thumb` ≈ `pagination-item.selected` (5 de 5): los dos usan `action.secondary.border.*`, el relleno de una selección que llega a 3:1 en los dos temas. Es parecido de semánticos, no composición: el pulgar no es un botón con número, y no hay variante pública que componer.
- 23/11/2026 · **El relleno es azul, no el amarillo de producción.** El amarillo de Android e iOS (`#F0D224`, la variable `Colores/Brand/coppel` de los dos archivos) se queda en 1,51:1 sobre blanco y en 1,12:1 sobre su pista gris (`#DEDEDE`): lo elegido no se vería.
- 23/11/2026 · **Sin los botones de menos y más de Android.** La alternativa de un toque al arrastre ya la da tocar en la pista, y las teclas dan el paso fino. Dos botones serían dos IconButton con su composición y su área, y acortarían la pista. Cuando la cifra exacta importa, un TextField junto al Slider la escribe mejor que diez toques.
- 23/11/2026 · **Los límites debajo de los extremos, con `config.showLimits`.** iOS los ponía a los lados de la pista («1,000» y «50,000», el «Ranking» de su documentación), que la acortan; debajo dejan la pista a todo el ancho. Van en texto secundario y más pequeño, porque informan y no se tocan.
- 23/11/2026 · **Marcas de paso solo con `config.showMarks`, y con diez pasos o menos.** En producción, el discreto de Android pintaba un punto por paso. Con muchos pasos se juntan en una línea punteada que no ayuda; el paso lo dicen el valor y las teclas.
- 23/11/2026 · **El cambio se avisa con cada paso (`onValueChange`) y al terminar (`onChangeEnd`).** El primero mantiene el valor a la vista mientras se arrastra; el segundo es el momento de lo que cuesta, como repetir una búsqueda. Es el `onValueChangeFinished` de Compose y el `onValueChangeEnd` de Chakra.
- 23/11/2026 · **El área de los pulgares del rango se corta en el punto medio.** Cuando los dos se acercan más que su área, cada uno responde solo en su mitad, y tocar en la pista mueve el más cercano: las áreas nunca se pisan. Si los dos coinciden, el arrastre mueve el que va en esa dirección y tocar en la pista, el del lado donde se toca.
- 23/11/2026 · **Dos tamaños, `md` y `lg`.** `md` es el de la web y `lg` el de las apps, como en el Switch y la ProgressBar. Un `sm` no tiene caso: un Slider no va en tablas densas.
- 23/11/2026 · **Categoría `inputs`**, la del Slider en Spectrum: la persona cambia un valor. Las páginas «Slider (ProgressBar)» de producción mezclaban los dos componentes; la ProgressBar ya decidió que son otro (`progress-bar.guia.md`, línea 133).
- 23/11/2026 · Ocupa el ancho de su contenedor y no crece hacia abajo: la documentación de iOS lo prohibía, y aquí lo fija la anatomía.
