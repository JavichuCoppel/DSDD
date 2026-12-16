# Slider · Android

**Versión del contrato:** 0.1.1 · **Categoría:** inputs · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** Jetpack Compose, Views (XML)

## Propósito y alcance

Elige un valor, o un rango con dos extremos, dentro de unos límites conocidos, arrastrando un pulgar sobre una pista o tocando en ella.

> **Borrador.** Propuesta del 23/11/2026, a partir del inventario de los Figma de producción de Android e iOS (Web no tiene Slider) y de las respuestas de negocio del responsable del DSDD del 22 y el 23/11/2026. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Slider deja elegir un valor dentro de unos límites conocidos arrastrando un pulgar sobre una pista, o tocando en ella. Sirve cuando importa más dónde cae el valor dentro de esos límites que la cifra exacta: el plazo de un crédito, el enganche, el monto de un préstamo. Con dos pulgares elige un rango, como el de un filtro de precio (`config.variant` `range`). El valor elegido se escribe siempre encima de la pista, con el formato del dato.

Sus vecinos: si la cantidad se ajusta de poco en poco, como las piezas de un producto, es un NumberField. Si la cifra exacta importa más que su lugar en la escala, es un TextField de tipo `currency`, que puede ir junto al Slider. Si solo enseña cuánto lleva un proceso y nadie lo cambia, es una ProgressBar, aunque se le parezca.

```ejemplo
single showValue showLimits: Plazo
```

Esta spec se genera desde `componentes/slider/slider.contrato.json`, `componentes/slider/slider.guia.md`, `componentes/slider/slider.android.md`, `tokens/componentes/slider.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

Tres usos en Coppel, todos con el valor a la vista mientras se arrastra:

- **Filtro de precio** (`config.variant` `range`, `config.format` `currency`): dos pulgares para el precio mínimo y el máximo, que pueden coincidir. `config.min` y `config.max` los fija quien lo usa a partir de los resultados: el precio más bajo y el más alto de lo que se ve. La búsqueda se repite al terminar el cambio, con `events.onChangeEnd`, no con cada paso. Si quien compra quiere una cifra exacta, el filtro lleva además dos TextField de tipo `currency`, «Mínimo» y «Máximo», que mueven los pulgares: es una composición de la pantalla, no una parte del Slider.
- **Plazo o enganche de un crédito**: el plazo con `config.format` `number` y `data.unit` («12 meses»), con los plazos que se ofrecen en `config.values` (6, 12, 18, 24, 36 y 48) y `config.showMarks`; el enganche, con `config.format` `percent` («20%»).
- **Monto de un préstamo** (`config.format` `currency`): con `config.step` de N en N, como 1,000 pesos. Debajo, la pantalla puede enseñar lo que se paga en cada abono: eso no es parte del Slider.

Cada caso fija su paso: con `config.step`, fijo para montos de N en N o el de la cifra más pequeña con sentido para un valor libre, como 1 peso en un filtro de precio; con `config.values`, la lista de valores cuando los pasos no son iguales, como los plazos. Un Slider por dato; si una pantalla lleva varios, como plazo y enganche, uno debajo de otro, cada uno con su etiqueta.

### Cuándo usarlo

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

### Cuándo no usarlo

```ejemplo
single showMarks: Piezas
```

- Para una cantidad que se ajusta de poco en poco, como las piezas de un producto: eso es un NumberField.
- Para elegir entre pocas opciones con nombre: eso es un RadioGroup o un Select.
- Para activar o desactivar algo: eso es un Switch.
- Para enseñar cuánto lleva un proceso: eso es una ProgressBar.
- Sin límites conocidos, o con un importe que se escribe cifra a cifra: eso es un TextField de tipo `currency`.
- Con marcas de paso (`showMarks`) y más de diez pasos: los puntos se juntan y no ayudan.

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

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | El bloque entero, a todo el ancho de su contenedor: arriba la línea de la etiqueta y el valor, en medio la pista con sus pulgares y debajo los límites. |
| `label` | text | Con `data.label` | No | Qué se elige, a la izquierda de la línea de arriba. Es el nombre accesible del Slider. |
| `value` | text | Con `config.showValue` | No | El valor elegido, escrito con config.format, a la derecha de la línea de arriba. En el rango, los dos extremos unidos por un guion largo. Cambia mientras se arrastra. |
| `track` | control | Siempre | Sí | La escala, de config.min a config.max. Se corta con un hueco a cada lado de cada pulgar. Tocar en ella lleva hasta ahí el pulgar más cercano. |
| `fill` | indicator | Siempre | No | Lo elegido: desde el inicio de la pista hasta el pulgar, o entre los dos pulgares en el rango. |
| `tick-marks` | indicator | Con `config.showMarks` | No | Un punto por cada paso de config.step, o por cada valor de config.values, sobre la pista y sobre el relleno. Solo con pocos pasos. |
| `stop-indicator` | indicator | Siempre | No | Un punto en cada extremo de la pista que no cubre el relleno, con el color del relleno: marca dónde acaba la escala. En el valor único, solo al final. |
| `thumb` | control | Siempre | Sí | El círculo que se arrastra. En el valor único marca bindings.value; en el rango, el extremo inferior. |
| `end-thumb` | control | Con `config.variant` | Sí | Solo en el rango (config.variant range): el pulgar del extremo superior, bindings.endValue. Nunca cruza al otro, pero puede coincidir con él. |
| `min-label` | text | Con `config.showLimits` | No | config.min, escrito con config.format, debajo del inicio de la pista. |
| `max-label` | text | Con `config.showLimits` | No | config.max, escrito con config.format, debajo del final de la pista. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, filter-price).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `unit` | string | — | — | No | — | — | Con config.format number, la unidad que sigue a la cifra, en plural y en minúscula («meses», «quincenas»): el componente escribe «12 meses». Sin ella, solo la cifra. |
| `label` | string | — | — | No | `label` | — | Qué se elige, corto, con mayúscula inicial y sin punto final ni dos puntos («Precio», «Plazo»). Es también el nombre accesible. Sin él, el Slider necesita accessibility.label. Como mucho, 4 palabras. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `value` | number | `0` | `onValueChange` | `thumb` | El valor elegido o, en el rango, el extremo inferior. Entre config.min y config.max, en un paso de config.step, o uno de config.values si la lista no está vacía. La persona lo cambia al arrastrar el pulgar, al tocar en la pista o con las teclas: se emite onValueChange con el valor nuevo, y quien usa el componente lo guarda. |
| `endValue` | number | `100` | `onEndValueChange` | `end-thumb` | Solo en el rango: el extremo superior. Nunca por debajo de bindings.value, y puede ser igual: los dos extremos pueden coincidir. Lo cambia la persona igual que el inferior: se emite onEndValueChange. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `variant` | enum | `single` · `range` | `single` | No | — | — | single, un valor con un pulgar; range, un intervalo con dos pulgares, como un filtro de precio. Las dos se pintan con los mismos tokens: su grupo es el del pulgar, slider.thumb, lo único que responde al cursor. |
| `size` | enum | `md` · `lg` | `md` | No | `track` | `slider.size.*` | El grosor de la pista, el diámetro del pulgar y el tamaño del texto. md en web; las apps usan lg. |
| `format` | enum | `number` · `currency` · `percent` | `number` | No | — | — | Cómo escribe el componente el valor y los límites, con el formato de México: number, la cifra con coma de miles («12», «1,500») y data.unit si la hay; currency, en pesos como el Price («$1,299»); percent, «20%». |
| `values` | list | — | `` | No | — | — | Los únicos valores que se pueden elegir, de menor a mayor, cuando los pasos no son iguales, como los plazos 6, 12, 18, 24, 36 y 48. Con la lista, el pulgar solo se para en ellos, en posiciones a la misma distancia; el primero y el último son los extremos de la pista, config.step no se usa y las marcas de paso salen de la lista. Vacía, el Slider usa config.min, config.max y config.step. |
| `showValue` | boolean | — | `true` | No | `value` | — | Pinta el valor elegido a la derecha de la etiqueta. Se apaga solo si la pantalla ya escribe el valor en grande, junto al Slider. |
| `showMarks` | boolean | — | `false` | No | `tick-marks` | — | Pinta un punto por cada paso. Solo con diez pasos o menos: con más, los puntos se juntan y no ayudan. |
| `showLimits` | boolean | — | `true` | No | `min-label` | — | Pinta config.min y config.max debajo de los extremos de la pista. |
| `min` | number | — | `0` | No | — | — | El valor más bajo, el del inicio de la pista. Con config.values, es el primero de la lista. En un filtro, lo fija quien lo usa a partir de los resultados. |
| `max` | number | — | `100` | No | — | — | El valor más alto, el del final de la pista. Con config.values, es el último de la lista. En un filtro, lo fija quien lo usa a partir de los resultados. |
| `step` | number | — | `1` | No | — | — | Lo que avanza cada paso: el arrastre se ajusta a él, y cada flecha suma o resta uno. Un paso fijo para montos de N en N (1,000 en un préstamo); el de la cifra más pequeña con sentido para un valor libre (1 peso en un filtro de precio). Con config.values no se usa. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `disabled` | boolean | — | `false` | No | — | — | No se puede cambiar ni enfocar. Debe explicarse por qué en la pantalla. Anula: `interactions`, `events.onValueChange`, `events.onEndValueChange`, `events.onChangeEnd`. |

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `thumb` | `hover` · `press` · `keyboard-focus` |
| `end-thumb` | `hover` · `press` · `keyboard-focus` |
| `track` | `press` |

### accessibility · lo que se anuncia

Rol `slider` · teclado: `adjust`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | — | — | Nombre accesible cuando no hay etiqueta visible, porque lo que se elige ya está escrito cerca, como el título de un filtro. |
| `startLabel` | string | — | `Mínimo` | No | — | — | Solo en el rango: el nombre del pulgar inferior, que se anuncia tras el del Slider («Precio, mínimo»). |
| `endLabel` | string | — | `Máximo` | No | — | — | Solo en el rango: el nombre del pulgar superior («Precio, máximo»). |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onValueChange` | event · lleva `number` | — | — | No | — | — | Se emite con cada paso que cambia bindings.value: al arrastrar, al tocar en la pista o con las teclas. Es su aviso de cambio. No se emite con disabled. |
| `onEndValueChange` | event · lleva `number` | — | — | No | — | — | Solo en el rango: se emite con cada paso que cambia bindings.endValue. Es su aviso de cambio. No se emite con disabled. |
| `onChangeEnd` | event · lleva `none` | — | — | No | — | — | Se emite una vez al terminar un cambio: al soltar el pulgar, al tocar en la pista o tras cada tecla. Lo que cuesta, como volver a buscar con un filtro, se hace aquí y no con cada paso: los valores ya están en bindings. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.variant` = `single` | al menos una de `data.label`, `accessibility.label` | error | Un Slider necesita un nombre: data.label, o accessibility.label si no lleva etiqueta visible. |
| `config.variant` = `range` | al menos una de `data.label`, `accessibility.label` | error | Un rango necesita un nombre, data.label o accessibility.label: cada pulgar se anuncia con él delante («Precio, mínimo»). |
| `config.format` = `currency` | que no esté `data.unit` | warning | En pesos, el componente ya escribe el signo: data.unit sobra. |
| `config.format` = `percent` | que no esté `data.unit` | warning | En porcentaje, el componente ya escribe el %: data.unit sobra. |
| `config.values` = `true` | que no esté `config.step` | error | Con config.values, el pulgar solo se para en los valores de la lista: config.step no se usa. Se da uno de los dos. |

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

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `slider.label.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Color de la etiqueta. |
| `slider.label.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | Color de la etiqueta con state.disabled. |
| `slider.value.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Color del valor. |
| `slider.value.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | Color del valor con state.disabled. |
| `slider.limit.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | Color de los límites. |
| `slider.limit.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | Color de los límites con state.disabled. |
| `slider.track.bg.default` | color | `indicator.track` | #B5B5B5 | #4A4A4A | Color de la pista. Es decorativa: el final lo marcan los puntos de fin y el valor lo dice el texto. |
| `slider.track.bg.disabled` | color | `indicator.track` | #B5B5B5 | #4A4A4A | Color de la pista con state.disabled: no cambia. |
| `slider.fill.bg.default` | color | `indicator.fill` | #1C42E8 | #758BEC | Color del relleno. |
| `slider.fill.bg.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | Color del relleno con state.disabled. |
| `slider.stop.bg.default` | color | `indicator.fill` | #1C42E8 | #758BEC | Color de los puntos de fin: el del relleno, para que el final de la escala se vea con 3:1. |
| `slider.stop.bg.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | Color de los puntos de fin con state.disabled. |
| `slider.mark.track.default` | color | `indicator.fill` | #1C42E8 | #758BEC | Color de una marca sobre la pista. |
| `slider.mark.track.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | Color de una marca sobre la pista con state.disabled. |
| `slider.mark.fill.default` | color | `text.body.inverse` | #FFFFFF | #081754 | Color de una marca sobre el relleno. |
| `slider.mark.fill.disabled` | color | `text.body.inverse` | #FFFFFF | #081754 | Color de una marca sobre el relleno con state.disabled. |
| `slider.thumb.bg.default` | color | `action.secondary.border.default` | #1C42E8 | #758BEC | Color del pulgar en reposo: el del relleno. |
| `slider.thumb.bg.hover` | color | `action.secondary.border.hover` | #1430A9 | #A1AFEF | Color del pulgar con el cursor encima. |
| `slider.thumb.bg.active` | color | `action.secondary.border.active` | #102375 | #CAD2F3 | Color del pulgar mientras se pulsa o se arrastra. |
| `slider.thumb.bg.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | Color del pulgar con state.disabled. |
| `slider.thumb.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado alrededor del pulgar enfocado. |
| `slider.focus-ring.width` | dimension | `focus.width` | 2px | 2px | Grosor del anillo de foco. |
| `slider.focus-ring.offset` | dimension | `focus.offset` | 2px | 2px | Separación entre el pulgar y su anillo de foco. |
| `slider.size.md.height` | dimension | `spacing.4` | 4px | 4px | Grosor de la pista y del relleno, y diámetro de los puntos de fin. |
| `slider.size.md.thumb` | dimension | `spacing.20` | 20px | 20px | Diámetro del pulgar. |
| `slider.size.md.font-size` | dimension | `font-size.body.md` | 14px | 14px | Tamaño de la etiqueta y del valor. |
| `slider.size.lg.height` | dimension | `spacing.6` | 6px | 6px | Grosor de la pista y del relleno, y diámetro de los puntos de fin. |
| `slider.size.lg.thumb` | dimension | `spacing.24` | 24px | 24px | Diámetro del pulgar. |
| `slider.size.lg.font-size` | dimension | `font-size.body.lg` | 16px | 16px | Tamaño de la etiqueta y del valor. |
| `slider.radius` | dimension | `rounded.full` | 999px | 999px | Esquinas de la pista, del relleno, de las marcas, de los puntos de fin y del pulgar: redondas. |
| `slider.track-gap` | dimension | `spacing.4` | 4px | 4px | Hueco entre cada pulgar y la pista: el pulgar y el relleno solo tocan la superficie. |
| `slider.mark-size` | dimension | `spacing.2` | 2px | 2px | Diámetro de una marca de paso. |
| `slider.label-gap` | dimension | `spacing.8` | 8px | 8px | Separación entre la línea de la etiqueta y el valor, y la pista. |
| `slider.value-gap` | dimension | `spacing.8` | 8px | 8px | Separación entre la etiqueta y el valor, en la misma línea. |
| `slider.limit-gap` | dimension | `spacing.4` | 4px | 4px | Separación entre la pista y los límites. |
| `slider.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Familia de la etiqueta, el valor y los límites. |
| `slider.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso de la etiqueta y del valor. En Sharp Sans, el 400 pinta muy poca tinta para un texto de 14 a 16 px. |
| `slider.line-height` | number | `line-height.label` | 1.3 | 1.3 | Interlineado de la etiqueta, el valor y los límites. |
| `slider.limit-font-size` | dimension | `font-size.body.sm` | 12px | 12px | Tamaño de los límites. |
| `slider.limit-font-weight` | fontWeight | `font-weight.body` | 400 | 400 | Peso de los límites: secundarios a la etiqueta y al valor. |
| `slider.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | Lo que tarda el pulgar en cambiar de color, y en llegar a su sitio al tocar en la pista o con las teclas. Con «reducir movimiento», sin transición. |
| `slider.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | Curva de esa transición. |

## Contenido

Guía de voz: contenido/escritura. Límites: `label`, como mucho 4 palabras.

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

### En Android

- **Nivel WCAG:** AA · **Rol:** control deslizante, uno por pulgar (`ProgressBarRangeInfo` en la semántica)

**Interacción con teclado y TalkBack**

- TalkBack lee el nombre (la etiqueta o `contentDescription`), el valor con formato (`stateDescription`: «$1,299») y el rol.
- Deslizar arriba o abajo con un dedo, o subir y bajar el volumen con el foco en el pulgar, sube o baja un paso (`setProgress` de la semántica).
- Con un teclado físico, las flechas suben o bajan un paso.
- En el rango, cada pulgar es un elemento de TalkBack con su nombre: «Precio, mínimo».
- Con `state.disabled`, TalkBack lo anuncia como desactivado.

**Semántica**

- `Modifier.semantics { stateDescription = … }` con el valor escrito con `config.format`, para que TalkBack no lea un porcentaje.

## Reglas: siempre y nunca

### Siempre

- Para elegir un valor o un rango dentro de unos límites conocidos, cuando importa más dónde cae dentro de ellos que la cifra exacta: un filtro de precio, el plazo o el enganche de un crédito, el monto de un préstamo.
- config.variant range para un intervalo con dos extremos, como el filtro de precio.
- config.step con el paso que fija cada caso: fijo para montos de N en N, o el de la cifra más pequeña con sentido para un valor libre; config.values si los pasos no son iguales, como los plazos de un crédito.
- En un filtro, config.min y config.max a partir de los resultados: el precio más bajo y el más alto de lo que se ve.
- config.format con el dato que se elige: currency para pesos, percent para un enganche, number con data.unit para un plazo.
- Con un nombre que diga qué se elige: label, o accessibility.label si ese texto ya está escrito cerca.
- Si la cifra exacta importa, como un monto, un TextField de tipo currency junto al Slider para escribirla: arrastrar no es preciso.
- Lo que cuesta, como volver a buscar con un filtro, al terminar el cambio (onChangeEnd), no con cada paso.

### Nunca

- Para una cantidad que se ajusta de poco en poco, como las piezas de un producto: eso es un NumberField.
- Para elegir entre pocas opciones con nombre: eso es un RadioGroup o un Select.
- Para activar o desactivar algo: eso es un Switch.
- Para enseñar cuánto lleva un proceso: eso es una ProgressBar.
- Sin límites conocidos, o con un importe que se escribe cifra a cifra: eso es un TextField de tipo currency.
- Con marcas de paso (showMarks) y más de diez pasos: los puntos se juntan y no ayudan.

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Jetpack Compose | beta | 0.1.0 | 23/11/2026 | Slider y RangeSlider de Material 3 para Compose, con el pulgar y la pista propios del DS (parámetros thumb y track) |
| Views (XML) | beta | 0.1.0 | 23/11/2026 | Slider y RangeSlider de Material Components, con los colores y medidas de los tokens |

#### Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose | Views (XML) |
|---|---|---|
| `componentId` | `Modifier.testTag` | `android:tag` o `contentDescription` de test (por confirmar) |
| `data.unit` | Parámetro `unit` del envoltorio del DS | Propiedad `unit` del envoltorio del DS |
| `data.label` | Parámetro `label` del envoltorio del DS | Atributo `app:dsLabel` del envoltorio (por confirmar) |
| `bindings.value` | `value: Float` del `Slider`, o `value.start` del `RangeSlider` | `value` del `Slider`, o `values[0]` del `RangeSlider` |
| `bindings.endValue` | `value.endInclusive` del `RangeSlider` | `values[1]` del `RangeSlider` |
| `config.variant` | `Slider` (`single`) o `RangeSlider` (`range`) | `Slider` o `RangeSlider` |
| `config.size` | Parámetro `size`; las apps usan `lg` | Estilo del DS por tamaño; las apps usan `lg` |
| `config.format` | Parámetro `format`, que escribe con `NumberFormat` de `es-MX` (por confirmar) | `LabelFormatter` propio del DS (por confirmar) |
| `config.values` | Parámetro `values: List<Float>`: `Slider` sobre los índices (`valueRange = 0f..(n - 1)`, `steps = n - 2`) y el valor de la lista al emitir (por confirmar) | Propiedad `values` del envoltorio: `valueFrom = 0`, `valueTo = n - 1`, `stepSize = 1` y un `LabelFormatter` con el valor de la lista (por confirmar) |
| `config.showValue` | Parámetro `showValue` | Propiedad `showValue` del envoltorio |
| `config.showMarks` | `steps` del `Slider` con las marcas del DS; sin ellas, `steps` y la pista lisa | `app:tickVisible` |
| `config.showLimits` | Parámetro `showLimits` | Propiedad `showLimits` del envoltorio |
| `config.min` | `valueRange.start` | `android:valueFrom` |
| `config.max` | `valueRange.endInclusive` | `android:valueTo` |
| `config.step` | `steps = ((max - min) / step) - 1` | `android:stepSize` |
| `state.disabled` | `enabled = false` (Compose lo invierte) | `isEnabled = false` |
| `accessibility.label` | `Modifier.semantics { contentDescription = … }` | `contentDescription` |
| `accessibility.startLabel` | `contentDescription` del primer pulgar (por confirmar) | Por confirmar: el `RangeSlider` de Views no nombra cada pulgar |
| `accessibility.endLabel` | `contentDescription` del segundo pulgar (por confirmar) | Por confirmar |
| `events.onValueChange` | `onValueChange: (Float) -> Unit`, o `value.start` del `RangeSlider` | `addOnChangeListener`, con `fromUser` |
| `events.onEndValueChange` | `value.endInclusive` en `onValueChange` del `RangeSlider` | `addOnChangeListener` del `RangeSlider`, `values[1]` |
| `events.onChangeEnd` | `onValueChangeFinished` | `addOnSliderTouchListener`, `onStopTrackingTouch` |

#### Área táctil y texto

- **Área de cada pulgar:** 48 × 48 dp como mínimo (`minimumInteractiveComponentSize`), centrada en el pulgar. El pulgar no crece: crece su área.
- **Área de la pista:** toda la fila de la pista mide lo que el área del pulgar, y tocar en ella lleva hasta ahí el pulgar más cercano, como hace Material.
- **Rango:** cuando los pulgares se acercan más que su área, el área de cada uno se corta en el punto medio entre los dos; en el máximo, responde el que se puede mover hacia fuera. Nunca se pisan.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema. La etiqueta, el valor y los límites crecen hacia abajo; la pista no cambia de grosor.

#### Reglas de la plataforma

- Los colores salen de los tokens `slider.*`: nunca un color suelto.
- El pulgar de Material 3 es una línea vertical: se sustituye por el círculo del DS (parámetro `thumb` en Compose; `thumbRadius`, `thumbTintList` y `haloRadius` a cero en Views), del color de `slider.thumb.bg.*`.
- La pista se corta a `slider.track-gap` de cada pulgar, como la de Material 3 desde 2024, y lleva sus puntos de fin del color del relleno.
- **Valores irregulares (`config.values`).** El `stepSize` de Views y el `steps` de Compose solo hacen pasos iguales: con una lista irregular, el Slider va sobre sus índices y el envoltorio del DS traduce el índice al valor de la lista en `onValueChange` y en `stateDescription`. Las marcas son las de cada índice.
- Los dos pulgares del rango pueden coincidir: en Views, `minSeparation` en 0.
- Sin la burbuja de valor de Material (`labelBehavior = gone` en Views; sin `Label` en Compose): el valor va encima de la pista.
- Con «Quitar animaciones» del sistema, el pulgar salta a su sitio sin transición.

## Ejemplos de uso

#### Jetpack Compose · Valor único

```
var plazo by rememberSaveable { mutableFloatStateOf(12f) }

DsSlider(
    value = plazo,
    onValueChange = { plazo = it },
    label = "Plazo",
    valueRange = 6f..48f,
    step = 6f,
    format = SliderFormat.Number,
    unit = "meses",
    showMarks = true,
    modifier = Modifier.testTag("credit-term"),
)
```

#### Jetpack Compose · Rango

```
var precio by rememberSaveable(stateSaver = RangeSaver) { mutableStateOf(1299f..5000f) }

DsRangeSlider(
    value = precio,
    onValueChange = { precio = it },
    onValueChangeFinished = { buscar(precio) },
    label = "Precio",
    valueRange = 0f..20000f,
    step = 1f,
    format = SliderFormat.Currency,
    modifier = Modifier.testTag("filter-price"),
)
```

#### Views (XML) · Valor único

```
<com.google.android.material.slider.Slider
    android:id="@+id/credit_term"
    android:valueFrom="6"
    android:valueTo="48"
    android:stepSize="6"
    app:labelBehavior="gone"
    style="@style/Widget.DS.Slider.Lg" />
```

## Traducción a Figma

Component set `Slider`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `variant` | variante | `single` · `range` | `config.variant` |
| `size` | variante | `md` · `lg` | `config.size` |
| `value` | variante | valores de ejemplo | `bindings.value` |
| `state` | variante | los estados de la plataforma | interactions |
| `format` | variante | `number` · `currency` · `percent` | `config.format` |
| `showLabel` | booleano | — | `data.label`: enseña `label` |
| `label` | texto | — | `data.label` |
| `showValue` | booleano | — | `config.showValue`: enseña `value` |
| `showMarks` | booleano | — | `config.showMarks`: enseña `tick-marks` |
| `showLimits` | booleano | — | `config.showLimits`: enseña `min-label` |

**Sin propiedad propia en Figma:**

- `config.values`: es un dato de configuración, no cambia el máster
- `config.min`: es un dato de configuración, no cambia el máster
- `config.max`: es un dato de configuración, no cambia el máster
- `config.step`: es un dato de configuración, no cambia el máster
- `state.disabled`: es el valor `disabled` de la variante `state`
- `bindings.endValue`: lo enseña `config.variant`
- `data.unit`: no tiene parte, no se pinta

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `slider`: 43 variables, una por token de «Tokens autorizados», más `slider/touch-target`, que no es token: su valor sale de `slider.android.md`. Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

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

## Preguntas abiertas

- ¿Qué unidades de plazo se usan (meses, quincenas, semanas) y puede el plazo valer 1? data.unit va en plural: con 1, el contrato necesitaría la forma en singular («1 mes»).

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 23/11/2026 | Beta | Primera versión, propuesta desde el inventario del Slider de producción de Android, con la API del contrato |

## Contrato completo · JSON

Contenido íntegro de `componentes/slider/slider.contrato.json`, con SHA-1 `f455eb520bbf670d0e21ff07321b1dd5fca23fa5`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.5.0",
  "id": "slider",
  "name": "Slider",
  "version": "0.1.1",
  "category": "inputs",
  "description": "Elige un valor, o un rango con dos extremos, dentro de unos límites conocidos, arrastrando un pulgar sobre una pista o tocando en ella.",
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
      "description": "El bloque entero, a todo el ancho de su contenedor: arriba la línea de la etiqueta y el valor, en medio la pista con sus pulgares y debajo los límites."
    },
    {
      "name": "label",
      "kind": "text",
      "presentWhen": "data.label",
      "description": "Qué se elige, a la izquierda de la línea de arriba. Es el nombre accesible del Slider."
    },
    {
      "name": "value",
      "kind": "text",
      "presentWhen": "config.showValue",
      "description": "El valor elegido, escrito con config.format, a la derecha de la línea de arriba. En el rango, los dos extremos unidos por un guion largo. Cambia mientras se arrastra."
    },
    {
      "name": "track",
      "kind": "control",
      "required": true,
      "interactive": true,
      "description": "La escala, de config.min a config.max. Se corta con un hueco a cada lado de cada pulgar. Tocar en ella lleva hasta ahí el pulgar más cercano."
    },
    {
      "name": "fill",
      "kind": "indicator",
      "required": true,
      "description": "Lo elegido: desde el inicio de la pista hasta el pulgar, o entre los dos pulgares en el rango."
    },
    {
      "name": "tick-marks",
      "kind": "indicator",
      "presentWhen": "config.showMarks",
      "description": "Un punto por cada paso de config.step, o por cada valor de config.values, sobre la pista y sobre el relleno. Solo con pocos pasos."
    },
    {
      "name": "stop-indicator",
      "kind": "indicator",
      "required": true,
      "description": "Un punto en cada extremo de la pista que no cubre el relleno, con el color del relleno: marca dónde acaba la escala. En el valor único, solo al final."
    },
    {
      "name": "thumb",
      "kind": "control",
      "required": true,
      "interactive": true,
      "description": "El círculo que se arrastra. En el valor único marca bindings.value; en el rango, el extremo inferior."
    },
    {
      "name": "end-thumb",
      "kind": "control",
      "interactive": true,
      "presentWhen": "config.variant",
      "description": "Solo en el rango (config.variant range): el pulgar del extremo superior, bindings.endValue. Nunca cruza al otro, pero puede coincidir con él."
    },
    {
      "name": "min-label",
      "kind": "text",
      "presentWhen": "config.showLimits",
      "description": "config.min, escrito con config.format, debajo del inicio de la pista."
    },
    {
      "name": "max-label",
      "kind": "text",
      "presentWhen": "config.showLimits",
      "description": "config.max, escrito con config.format, debajo del final de la pista."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, filter-price)."
  },
  "data": [
    {
      "name": "unit",
      "type": "string",
      "description": "Con config.format number, la unidad que sigue a la cifra, en plural y en minúscula («meses», «quincenas»): el componente escribe «12 meses». Sin ella, solo la cifra."
    },
    {
      "name": "label",
      "type": "string",
      "part": "label",
      "maxWords": 4,
      "description": "Qué se elige, corto, con mayúscula inicial y sin punto final ni dos puntos («Precio», «Plazo»). Es también el nombre accesible. Sin él, el Slider necesita accessibility.label."
    }
  ],
  "bindings": [
    {
      "name": "value",
      "type": "number",
      "default": 0,
      "changeEvent": "onValueChange",
      "part": "thumb",
      "description": "El valor elegido o, en el rango, el extremo inferior. Entre config.min y config.max, en un paso de config.step, o uno de config.values si la lista no está vacía. La persona lo cambia al arrastrar el pulgar, al tocar en la pista o con las teclas: se emite onValueChange con el valor nuevo, y quien usa el componente lo guarda."
    },
    {
      "name": "endValue",
      "type": "number",
      "default": 100,
      "changeEvent": "onEndValueChange",
      "part": "end-thumb",
      "description": "Solo en el rango: el extremo superior. Nunca por debajo de bindings.value, y puede ser igual: los dos extremos pueden coincidir. Lo cambia la persona igual que el inferior: se emite onEndValueChange."
    }
  ],
  "config": [
    {
      "name": "variant",
      "type": "enum",
      "values": [
        "single",
        "range"
      ],
      "default": "single",
      "description": "single, un valor con un pulgar; range, un intervalo con dos pulgares, como un filtro de precio. Las dos se pintan con los mismos tokens: su grupo es el del pulgar, slider.thumb, lo único que responde al cursor.",
      "tokenGroups": {
        "single": "slider.thumb",
        "range": "slider.thumb"
      }
    },
    {
      "name": "size",
      "type": "enum",
      "values": [
        "md",
        "lg"
      ],
      "default": "md",
      "part": "track",
      "tokens": [
        "slider.size.*"
      ],
      "description": "El grosor de la pista, el diámetro del pulgar y el tamaño del texto. md en web; las apps usan lg."
    },
    {
      "name": "format",
      "type": "enum",
      "values": [
        "number",
        "currency",
        "percent"
      ],
      "default": "number",
      "description": "Cómo escribe el componente el valor y los límites, con el formato de México: number, la cifra con coma de miles («12», «1,500») y data.unit si la hay; currency, en pesos como el Price («$1,299»); percent, «20%»."
    },
    {
      "name": "values",
      "type": "list",
      "items": "number",
      "default": [],
      "description": "Los únicos valores que se pueden elegir, de menor a mayor, cuando los pasos no son iguales, como los plazos 6, 12, 18, 24, 36 y 48. Con la lista, el pulgar solo se para en ellos, en posiciones a la misma distancia; el primero y el último son los extremos de la pista, config.step no se usa y las marcas de paso salen de la lista. Vacía, el Slider usa config.min, config.max y config.step."
    },
    {
      "name": "showValue",
      "type": "boolean",
      "default": true,
      "part": "value",
      "description": "Pinta el valor elegido a la derecha de la etiqueta. Se apaga solo si la pantalla ya escribe el valor en grande, junto al Slider."
    },
    {
      "name": "showMarks",
      "type": "boolean",
      "default": false,
      "part": "tick-marks",
      "description": "Pinta un punto por cada paso. Solo con diez pasos o menos: con más, los puntos se juntan y no ayudan."
    },
    {
      "name": "showLimits",
      "type": "boolean",
      "default": true,
      "part": "min-label",
      "description": "Pinta config.min y config.max debajo de los extremos de la pista."
    },
    {
      "name": "min",
      "type": "number",
      "default": 0,
      "description": "El valor más bajo, el del inicio de la pista. Con config.values, es el primero de la lista. En un filtro, lo fija quien lo usa a partir de los resultados."
    },
    {
      "name": "max",
      "type": "number",
      "default": 100,
      "description": "El valor más alto, el del final de la pista. Con config.values, es el último de la lista. En un filtro, lo fija quien lo usa a partir de los resultados."
    },
    {
      "name": "step",
      "type": "number",
      "default": 1,
      "description": "Lo que avanza cada paso: el arrastre se ajusta a él, y cada flecha suma o resta uno. Un paso fijo para montos de N en N (1,000 en un préstamo); el de la cifra más pequeña con sentido para un valor libre (1 peso en un filtro de precio). Con config.values no se usa."
    }
  ],
  "state": [
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "No se puede cambiar ni enfocar. Debe explicarse por qué en la pantalla.",
      "overrides": [
        "interactions",
        "events.onValueChange",
        "events.onEndValueChange",
        "events.onChangeEnd"
      ]
    }
  ],
  "interactions": {
    "thumb": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "end-thumb": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "track": [
      "press"
    ]
  },
  "accessibility": {
    "role": "slider",
    "keyboard": [
      "adjust"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "description": "Nombre accesible cuando no hay etiqueta visible, porque lo que se elige ya está escrito cerca, como el título de un filtro."
      },
      {
        "name": "startLabel",
        "type": "string",
        "default": "Mínimo",
        "description": "Solo en el rango: el nombre del pulgar inferior, que se anuncia tras el del Slider («Precio, mínimo»)."
      },
      {
        "name": "endLabel",
        "type": "string",
        "default": "Máximo",
        "description": "Solo en el rango: el nombre del pulgar superior («Precio, máximo»)."
      }
    ]
  },
  "events": [
    {
      "name": "onValueChange",
      "type": "event",
      "payload": "number",
      "description": "Se emite con cada paso que cambia bindings.value: al arrastrar, al tocar en la pista o con las teclas. Es su aviso de cambio. No se emite con disabled."
    },
    {
      "name": "onEndValueChange",
      "type": "event",
      "payload": "number",
      "description": "Solo en el rango: se emite con cada paso que cambia bindings.endValue. Es su aviso de cambio. No se emite con disabled."
    },
    {
      "name": "onChangeEnd",
      "type": "event",
      "payload": "none",
      "description": "Se emite una vez al terminar un cambio: al soltar el pulgar, al tocar en la pista o tras cada tecla. Lo que cuesta, como volver a buscar con un filtro, se hace aquí y no con cada paso: los valores ya están en bindings."
    }
  ],
  "constraints": [
    {
      "when": {
        "config.variant": "single"
      },
      "require": {
        "anyOf": [
          "data.label",
          "accessibility.label"
        ]
      },
      "severity": "error",
      "message": "Un Slider necesita un nombre: data.label, o accessibility.label si no lleva etiqueta visible."
    },
    {
      "when": {
        "config.variant": "range"
      },
      "require": {
        "anyOf": [
          "data.label",
          "accessibility.label"
        ]
      },
      "severity": "error",
      "message": "Un rango necesita un nombre, data.label o accessibility.label: cada pulgar se anuncia con él delante («Precio, mínimo»)."
    },
    {
      "when": {
        "config.format": "currency"
      },
      "require": {
        "absent": "data.unit"
      },
      "severity": "warning",
      "message": "En pesos, el componente ya escribe el signo: data.unit sobra."
    },
    {
      "when": {
        "config.format": "percent"
      },
      "require": {
        "absent": "data.unit"
      },
      "severity": "warning",
      "message": "En porcentaje, el componente ya escribe el %: data.unit sobra."
    },
    {
      "when": {
        "config.values": true
      },
      "require": {
        "absent": "config.step"
      },
      "severity": "error",
      "message": "Con config.values, el pulgar solo se para en los valores de la lista: config.step no se usa. Se da uno de los dos."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para elegir un valor o un rango dentro de unos límites conocidos, cuando importa más dónde cae dentro de ellos que la cifra exacta: un filtro de precio, el plazo o el enganche de un crédito, el monto de un préstamo.",
      "config.variant range para un intervalo con dos extremos, como el filtro de precio.",
      "config.step con el paso que fija cada caso: fijo para montos de N en N, o el de la cifra más pequeña con sentido para un valor libre; config.values si los pasos no son iguales, como los plazos de un crédito.",
      "En un filtro, config.min y config.max a partir de los resultados: el precio más bajo y el más alto de lo que se ve.",
      "config.format con el dato que se elige: currency para pesos, percent para un enganche, number con data.unit para un plazo.",
      "Con un nombre que diga qué se elige: label, o accessibility.label si ese texto ya está escrito cerca.",
      "Si la cifra exacta importa, como un monto, un TextField de tipo currency junto al Slider para escribirla: arrastrar no es preciso.",
      "Lo que cuesta, como volver a buscar con un filtro, al terminar el cambio (onChangeEnd), no con cada paso."
    ],
    "never": [
      "Para una cantidad que se ajusta de poco en poco, como las piezas de un producto: eso es un NumberField.",
      "Para elegir entre pocas opciones con nombre: eso es un RadioGroup o un Select.",
      "Para activar o desactivar algo: eso es un Switch.",
      "Para enseñar cuánto lleva un proceso: eso es una ProgressBar.",
      "Sin límites conocidos, o con un importe que se escribe cifra a cifra: eso es un TextField de tipo currency.",
      "Con marcas de paso (showMarks) y más de diez pasos: los puntos se juntan y no ayudan."
    ]
  },
  "openQuestions": [
    "¿Qué unidades de plazo se usan (meses, quincenas, semanas) y puede el plazo valer 1? data.unit va en plural: con 1, el contrato necesitaría la forma en singular («1 mes»)."
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/slider/slider.contrato.json` | `f455eb520bbf670d0e21ff07321b1dd5fca23fa5` |
| `componentes/slider/slider.guia.md` | `98e105ad1a8439d2262c33989e6420b53a574f70` |
| `componentes/slider/slider.android.md` | `5bc32d9b79b6db48759a5e7b37c4f1a11db2b008` |
| `tokens/componentes/slider.tokens.json` | `37adf2badaf7ef9665c5f70a9bccc5583de9688a` |
