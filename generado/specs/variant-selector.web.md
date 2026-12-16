# VariantSelector · Web

**Versión del contrato:** 0.1.0 · **Categoría:** inputs · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Permite elegir la variante de un producto antes de comprarlo (su talla, su color, su capacidad, su modelo o su material), una sola entre varias, con su leyenda, la elegida al lado y el error. Cada opción es una VariantSelectorOption.

> **Borrador.** Propuesta de /dsdd (23/11/2026) sobre el SizeChip de Android e iOS y el ColorSelector de Android e iOS Retail de producción, que se toman como inventario de casos y no como modelo. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El VariantSelector permite elegir la variante de un producto antes de comprarlo: su talla, su color, su capacidad, su modelo o versión, o su material o acabado. Se elige una sola, y al elegir otra la anterior deja de estarlo. Cada opción es una VariantSelectorOption (`variant-selector-option`), que solo existe dentro del grupo: el grupo guarda la opción elegida, avisa del cambio, mueve la selección con las flechas, escribe la elegida junto a la leyenda («Talla: M») y lleva la ayuda y el error.

```ejemplo
text price soldOut helper: Talla
```

Hace lo mismo que un RadioGroup, con la forma que la persona espera en una ficha de producto: cajas pequeñas en fila para los nombres cortos y muestras de color para el color. Si lo que se elige no es una variante del producto (un plazo, un método de envío), es un RadioGroup o una SelectionCard. Si se marcan varias para filtrar una lista, son Tags.

Esta spec se genera desde `componentes/variant-selector/variant-selector.contrato.json`, `componentes/variant-selector/variant-selector.guia.md`, `componentes/variant-selector/variant-selector.web.md`, `tokens/componentes/variant-selector.tokens.json`, `componentes/variant-selector-option/variant-selector-option.contrato.json`, `componentes/variant-selector-option/variant-selector-option.guia.md`, `componentes/variant-selector-option/variant-selector-option.web.md`, `tokens/componentes/variant-selector-option.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- **Talla** en la ficha de producto de ropa y calzado («Talla: 26»), con el precio debajo de cada talla si cambia con ella y las agotadas tachadas.
- **Color**, con muestras («Color: Azul marino»): la elegida se dice con palabras en la leyenda.
- **Capacidad** de un celular o una memoria («128 GB») y **modelo o versión** («Wi-Fi», «Wi-Fi + Celular»), con opciones de texto.
- **Material o acabado**: con opciones de texto si se reconoce por su nombre («Piel», «Tela»), y con muestras con imagen si se reconoce por cómo se ve («Acabado: Nogal», «Mármol blanco»).
- Un grupo por cada cosa que se elige, en el orden en que cambia el resto: primero el color y después la talla, si la talla disponible depende del color.

### Cuándo usarlo

```ejemplo
swatch: Color
```

- Para elegir la variante de un producto antes de comprarlo: su talla, su color, su capacidad, su modelo o versión, o su material o acabado.
- Cada opción es una VariantSelectorOption, y las opciones solo viven dentro de un grupo.
- Un grupo por cada cosa que se elige, con su leyenda siempre visible: «Talla», «Color».
- El color, un estampado o un acabado que se reconoce por cómo se ve, con `config.type` `swatch`; todo lo demás, con `text`.
- Una variante agotada, o que no existe en la combinación elegida, se queda en su sitio, tachada, y no se elige: la lista no cambia al elegir en otro grupo.
- `config.required` con su `data.errorText` cuando hay que elegir antes de agregar al carrito.

### Cuándo no usarlo

- Para filtrar una lista de productos: eso son Tags.
- Para elegir algo que no es una variante del producto, como un plazo o un método de envío: eso es un RadioGroup o una SelectionCard.
- Con más de doce opciones: eso es un Select.
- Una variante agotada, o que no existe en la combinación elegida, escondida o movida al final: la persona tiene que ver que existe y que no hay.
- El color como única señal de la opción elegida o de la agotada: el borde, el tachado y el nombre en la leyenda lo dicen sin color.
- `disabled` para decir que una variante se agotó: eso es `state.soldOut` de la opción.
- «Avísame cuando haya» ni otra acción dentro del grupo: si la ficha la necesita, va fuera del componente.

## Anatomía

```ejemplo
text price soldOut helper: Talla
```

1. **Contenedor** (`container`): el grupo entero. Se anuncia como un solo grupo de radios.
2. **Leyenda** (`legend`): `data.label`, en `variant-selector.legend.text`, `variant-selector.legend-font-size` y `variant-selector.legend-font-weight`. Siempre visible: es el nombre accesible del grupo.
3. **Elegida** (`value`): con una opción elegida, su `data.label`, detrás de la leyenda y de dos puntos («Talla: M»), separada `variant-selector.value-gap`, en `variant-selector.value.text` y `variant-selector.value-font-weight`. Lo escribe el componente: quien lo usa no lo da.
4. **Opciones** (`options`): de dos a doce VariantSelectorOption en fila, separadas `variant-selector.gap.<tipo>`, a `variant-selector.legend-gap` de la leyenda. Cada una tiene su guía.
5. **Texto de ayuda** (`helper-text`): opcional, con `data.helperText`, debajo de las opciones, en `variant-selector.helper.text`.
6. **Texto de error** (`error-text`): `data.errorText`, con `state.invalid`. Ocupa el lugar del texto de ayuda, en `variant-selector.error.text`.

**Otros tokens del componente.** Tipografía: `variant-selector.helper-font-size`, `variant-selector.helper-font-weight`, `variant-selector.font-family`, `variant-selector.line-height`. Medidas: `variant-selector.text-gap`. Qué pinta cada uno lo dice su descripción en `variant-selector.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | El grupo entero: leyenda, opciones y textos. Se anuncia como un solo grupo de radios. |
| `legend` | text | Siempre | No | Qué se elige («Talla», «Color»), encima de las opciones. Siempre visible: es el nombre accesible del grupo. |
| `value` | text | Con `bindings.value` | No | El nombre de la opción elegida, a la derecha de la leyenda y detrás de dos puntos («Color: Azul marino»). Lo escribe el componente con el data.label de la opción elegida: en las muestras de color es la única señal escrita del color que se ve. |
| `options` | slot | Siempre | No | Las opciones, dos como mínimo y doce como máximo, en fila: si no caben, pasan a la línea siguiente. Solo una puede estar elegida. |
| `helper-text` | text | Con `data.helperText` | No | Texto de apoyo de todo el grupo, debajo de las opciones («El precio cambia según la talla»). |
| `error-text` | text | Con `state.invalid` | No | Qué falta, en el lugar del texto de ayuda. Es del grupo, no de cada opción. |

### componentId · lo da quien lo usa

Obligatorio. Identificador del grupo para los tests (por ejemplo, product-size).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | Sí | `legend` | — | Qué se elige, en una o dos palabras y sin dos puntos ni punto final («Talla», «Color», «Capacidad»): los dos puntos los pone el componente cuando hay una elegida. Como mucho, 2 palabras. |
| `helperText` | string | — | — | No | `helper-text` | — | Texto de ayuda del grupo, cuando hace falta («El precio cambia según la talla»). |
| `errorText` | string | — | — | No | `error-text` | — | Qué tiene que hacer la persona para continuar («Elige una talla para agregar al carrito»). Sustituye a helperText mientras state.invalid es true. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `value` | string | — | `onValueChange` | `options` | El data.value de la opción elegida. La persona la cambia al pulsar una opción o al moverse con las flechas: se emite onValueChange con el valor nuevo, y quien usa el componente lo guarda. Sin valor, el grupo empieza sin ninguna elegida. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `type` | enum | `text` · `swatch` | `text` | No | `options` | `variant-selector-option.unselected.*` · `variant-selector-option.swatch-unselected.*` | La forma de todas las opciones del grupo: text, una caja con el nombre de la opción (talla, capacidad, modelo o versión, material o acabado), y swatch, un círculo con el color o con la imagen de un estampado o un acabado (color, madera, mármol). Lo que se elige lo dice data.label, no el tipo. |
| `required` | boolean | — | `false` | No | — | — | Hay que elegir una opción para continuar, como antes de agregar al carrito. La comprobación la describe validation. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `invalid` | boolean | — | `false` | No | `options` | — | Falta elegir: las opciones pasan a su borde de error y data.errorText sustituye al texto de ayuda. |
| `disabled` | boolean | — | `false` | No | — | — | No se puede cambiar ninguna opción, por ejemplo mientras se carga otra combinación. Debe explicarse por qué en la pantalla. Una opción agotada no es esto: es state.soldOut de la VariantSelectorOption. Anula: `interactions`, `events.onValueChange`, `state.invalid`. |

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `radiogroup` · teclado: `navigate` · `select`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | — | — | Nombre accesible del grupo cuando tiene que ser distinto de data.label. Nunca lleva la opción elegida: ya la anuncia su radio. |
| `hint` | string | — | — | No | — | — | Pista adicional que no está en la pantalla. Si hay helperText o errorText, ya se anuncian. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onValueChange` | event · lleva `string` | — | — | No | — | — | Se emite al elegir otra opción, con su data.value. Es el aviso de cambio de bindings.value. No se emite con disabled, al pulsar la que ya estaba elegida ni al pulsar una agotada o que no existe en la combinación elegida. |

### validation · cómo se valida

Comprueba `required`. Enseña el error al `submit`, activa `state.invalid` y lo explica con `data.errorText`.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `state.invalid` = `true` | que esté `data.errorText` | error | Un error necesita su texto: data.errorText dice qué elegir. |
| `config.required` = `true` | que esté `data.errorText` | warning | Un grupo obligatorio necesita el texto que se enseña si se intenta continuar sin elegir. |

## Partes con contrato propio

### VariantSelectorOption · `variant-selector-option`

Una opción de un VariantSelector: el nombre de una variante del producto en una caja, o su color en una muestra, con su precio si cambia con ella. Nunca se usa suelta: vive dentro de un VariantSelector, que es quien guarda la opción elegida.

> **Borrador.** Propuesta de /dsdd (23/11/2026) sobre el SizeChip y el ColorSelector de producción, que se toman como inventario de casos y no como modelo. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

La VariantSelectorOption es una opción de un VariantSelector: una variante del producto, con su nombre en una caja o con su color o su imagen en una muestra, y su precio si cambia con ella. No se usa suelta: cuándo se usa lo dice la guía del VariantSelector, que es quien guarda la opción elegida y avisa del cambio.

```ejemplo
selected price: M
```

#### Anatomía

```ejemplo
unselected price sale: 27
```

1. **Contenedor** (`container`): la opción entera, y toda ella se pulsa. Con `text`, una caja de `variant-selector-option.min-width` por `variant-selector-option.min-height` como mínimo, con el radio `variant-selector-option.radius`, el borde de `variant-selector-option.border-width` y el relleno `variant-selector-option.padding-horizontal`, que crece con un nombre largo y, con precio, con `variant-selector-option.padding-vertical`. Con `swatch`, un cuadrado de `variant-selector-option.swatch-target` con la muestra en el centro.
2. **Muestra de color** (`color-swatch`): solo con `swatch` y `data.swatch`, un círculo de `variant-selector-option.swatch-size` con el color y el contorno `variant-selector-option.swatch.border` de `variant-selector-option.swatch-border-width`. Elegida, con cursor, al pulsar o con error, la rodea un anillo de `variant-selector-option.swatch-ring-width` a `variant-selector-option.swatch-ring-offset`.
3. **Muestra con imagen** (`image-swatch`): solo con `swatch` y `data.swatchImage`, en el sitio de la muestra de color: el mismo círculo, el mismo contorno y el mismo anillo, con la imagen recortada para llenarlo sin deformarla. Mientras carga, o si no llega, el círculo se queda con `variant-selector-option.swatch.placeholder`.
4. **Nombre** (`label`): `data.label`, en `variant-selector-option.font-size`, `variant-selector-option.font-weight` y el color de su situación. Solo se ve con `text`.
5. **Precio** (`price`): con `data.price`, es un Price `sm`, `regular` o, con `data.previousPrice`, `sale`, centrado debajo del nombre a `variant-selector-option.text-gap`. Se pinta con los tokens del Price, no con unos propios.
6. **Agotada** (`sold-out-text`): con `state.soldOut` y si la opción lleva precio, «Agotada» en el lugar del precio, en `variant-selector-option.sold-out.text`, `variant-selector-option.sold-out-font-size` y el peso del nombre, `variant-selector-option.font-weight`.
7. **Tachado** (`sold-out-line`): con `state.soldOut`, una línea de esquina a esquina sobre la caja o sobre la muestra de color o de imagen, en `variant-selector-option.sold-out.text-line` sobre la caja y en `variant-selector-option.sold-out.line` sobre la muestra, de `variant-selector-option.sold-out-line-width`, con un borde `variant-selector-option.sold-out.halo` de `variant-selector-option.sold-out-halo-width` a cada lado. En la caja pasa por detrás del nombre y de «Agotada», que la interrumpen con un contorno del color del fondo. No recibe el foco: la opción agotada entera no lo recibe.

**Otros tokens del componente.** `variant-selector-option.border-width-selected`, `variant-selector-option.font-family`, `variant-selector-option.line-height`, `variant-selector-option.disabled-opacity`, `variant-selector-option.focus-ring-width` y `variant-selector-option.focus-ring-offset`. Qué pinta cada uno lo dice su descripción en `variant-selector-option.tokens.json`.

#### Variantes y jerarquías

La VariantSelectorOption no tiene variantes. Su forma la fija el grupo con `config.type`, la misma en todas sus opciones:

```ejemplo
unselected: 26
unselected price sale: 27
swatch-selected: Azul marino
swatch swatchImage: Nogal
```

| Tipo | Qué enseña |
|---|---|
| `text` | Una caja con `data.label` y, con `data.price`, un Price `sm` debajo: `regular`, o `sale` con `data.previousPrice`. |
| `swatch` | Un círculo con el color de `data.swatch` o, para un estampado o un acabado (madera, mármol), con la imagen de `data.swatchImage`, y su contorno. `data.label` no se ve: es su nombre accesible y lo que escribe la leyenda al elegirla. |

En los ejemplos pintados de esta guía, la primera palabra es la situación de la opción (sin elegir, elegida, con error o agotada, y con `swatch-` delante si es una muestra), no una variante.

#### API

##### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | Sí | La opción entera. Con config.type text, una caja con fondo, borde y el radio variant-selector-option.radius; con swatch, un área cuadrada con la muestra en el centro y, si está elegida, su anillo. Se pulsa en cualquier punto. |
| `color-swatch` | indicator | Con `data.swatch` | No | Solo con config.type swatch y data.swatch: el círculo con el color de la variante, que trae el catálogo, con un contorno para que el blanco se vea sobre el blanco. No se anuncia: el nombre lo dice data.label. Ocupa el mismo sitio que la muestra con imagen: una opción lleva una de las dos. |
| `image-swatch` | indicator | Con `data.swatchImage` | No | Solo con config.type swatch y data.swatchImage: el mismo círculo, con la imagen de un estampado o un acabado (madera, mármol) recortada para llenarlo y con el contorno de la muestra de color. Es una pieza de la opción, no un Image. No se anuncia: el nombre lo dice data.label. Mientras la imagen carga, o si no llega, el círculo se queda con su relleno de espera. |
| `label` | text | Siempre | No | El nombre de la variante («M», «128 GB», «Azul marino», «Nogal»). Con config.type text se ve dentro de la caja; con swatch no se ve y es el nombre accesible de la muestra y lo que escribe la leyenda del grupo al elegirla. |
| `price` | text | Con `data.price` | No | Solo con config.type text: es un Price sm debajo del nombre, regular, o sale con data.previousPrice. No lleva tokens propios. En una opción agotada no se enseña: en su lugar va sold-out-text. |
| `sold-out-text` | text | Con `state.soldOut` | No | «Agotada», debajo del nombre y en el lugar del precio, solo en una opción de texto que lleva precio. Así la opción agotada no cambia de alto. |
| `sold-out-line` | indicator | Con `state.soldOut` | No | El tachado de una opción agotada: una línea de esquina a esquina sobre toda la caja, o sobre la muestra de color o de imagen, con un borde del color de la superficie para que se vea también sobre un color o una imagen oscuros. No es el tachado del precio de antes del Price, que va en horizontal y solo sobre una cifra. |

##### componentId · lo da quien lo usa

Obligatorio. Identificador de la opción para los tests (por ejemplo, product-size-m).

##### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `value` | string | — | — | Sí | — | — | El valor que identifica la variante dentro de su grupo (el SKU o «m»). No se pinta: es lo que recibe onValueChange del VariantSelector y lo que guarda su bindings.value. |
| `swatch` | string | — | — | No | `color-swatch` | — | Solo con config.type swatch: el color de la variante en hexadecimal («#1F2A44»), como data.swatch del Tag. Es un dato del catálogo, no un token. |
| `swatchImage` | string | — | — | No | `image-swatch` | — | Solo con config.type swatch: la dirección de la imagen de un estampado o un acabado que no es un color liso («Nogal», «Mármol blanco»), como data.swatchImage del Tag y data.src del Image. Es un dato del catálogo. Va en lugar de data.swatch, no con él. |
| `label` | string | — | — | Sí | `label` | — | El nombre de la variante, como lo dice el catálogo y sin punto final («M», «Extra grande», «128 GB», «Azul marino», «Nogal»). Como mucho, 3 palabras. |
| `price` | number | — | — | No | `price` | — | Solo con config.type text y si el precio cambia con la variante: el precio de esta variante, en pesos enteros. Es el data.value de su Price. Si una opción del grupo lo lleva, lo llevan todas. |
| `previousPrice` | number | — | — | No | `price` | — | Solo si esta variante está en oferta: el precio de antes, en pesos enteros y mayor que data.price. Es el data.previousValue de su Price, que pasa a sale. |

##### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

##### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `type` | enum | `text` · `swatch` | `text` | No | `container` | `variant-selector-option.unselected.*` · `variant-selector-option.swatch-unselected.*` | Caja con el nombre (text) o muestra de color o de imagen (swatch). Lo fija el VariantSelector con su config.type: todas las opciones de un grupo tienen la misma forma. |

##### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `selected` | boolean | — | `false` | No | `container` | `variant-selector-option.selected.*` · `variant-selector-option.swatch-selected.*` | Si es la opción elegida: su data.value es el bindings.value del VariantSelector. Lo pone el grupo. Se ve con el borde más grueso en border.selected y el fondo surface.selected en una caja, y con un anillo separado en una muestra; y su nombre sale junto a la leyenda. |
| `soldOut` | boolean | — | `false` | No | `container` | `variant-selector-option.sold-out.*` | La variante está agotada o no existe en la combinación elegida en otro grupo (una talla que no se fabrica en ese color): se queda en su sitio, tachada y apagada, y no se elige ni recibe el foco del teclado. La lista no cambia al elegir en otro grupo: solo cambia qué opciones van tachadas. Con precio, «Agotada» ocupa su lugar. Se anuncia como «agotada». Anula: `interactions`, `state.selected`, `state.invalid`. |
| `invalid` | boolean | — | `false` | No | `container` | — | El borde, o el anillo de la muestra, pasan a los tokens de error. Lo pone el VariantSelector con su state.invalid: el texto de error es del grupo. |
| `disabled` | boolean | — | `false` | No | — | — | La opción no se puede elegir por un motivo que no es estar agotada, como cuando todo el grupo está deshabilitado. El foco la salta. Debe explicarse por qué en la pantalla. Anula: `interactions`, `state.invalid`. |

##### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `container` | `hover` · `press` · `keyboard-focus` |

##### accessibility · lo que se anuncia

Rol `radio` · teclado: `select`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | — | — | Nombre accesible cuando tiene que ser distinto de data.label. Nunca un código de color: el nombre del color. |
| `hint` | string | — | — | No | — | — | Pista adicional que no está en la pantalla. El precio y «agotada» ya se anuncian. |

##### events · qué avisa

Sin propiedades en esta parte.

##### validation · cómo se valida

No aplica: solo se validan los campos.

##### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.type` = `swatch` | al menos una de `data.swatch`, `data.swatchImage` | error | Una muestra necesita su color (data.swatch) o su imagen (data.swatchImage). |
| `data.swatch` = `true` | que no esté `data.swatchImage` | warning | Una muestra es de color o de imagen: con las dos, se pinta la de color y data.swatchImage se ignora. |
| `config.type` = `text` | que no esté `data.swatch` | warning | Una opción de texto no pinta muestra: data.swatch se ignora. El color se elige con config.type swatch. |
| `config.type` = `text` | que no esté `data.swatchImage` | warning | Una opción de texto no pinta muestra: data.swatchImage se ignora. Un estampado o un acabado que se reconoce por cómo se ve se elige con config.type swatch. |
| `config.type` = `swatch` | que no esté `data.price` | warning | Una muestra no lleva precio: si el precio cambia con el color o el acabado, el Price de la ficha pasa a range hasta que se elige. |
| `data.previousPrice` = `true` | que esté `data.price` | error | Una oferta necesita su precio actual: data.price. |

#### Estados

```ejemplo
unselected price: Sin elegir
selected price: Elegida
invalid price: Con error
unselected hover price: Con el cursor
selected focus price: Con foco
sold-out price soldOut: Agotada
swatch-sold-out soldOut: Rojo
```

| Estado | Qué pasa |
|---|---|
| Sin elegir | `state.selected` en `false`. Caja: fondo `surface.raised` y borde `field.border.strong`. Muestra: sin anillo. |
| Elegida | `state.selected` en `true`. Caja: fondo `surface.selected` y borde `border.selected` de `variant-selector-option.border-width-selected`, más grueso hacia dentro para que el contenido no se mueva. Muestra, de color o de imagen: el anillo en `border.selected`. Lo pone el grupo con su `bindings.value`, que además escribe el nombre junto a la leyenda. |
| Agotada | `state.soldOut`: la variante está agotada o no existe en la combinación elegida en otro grupo. La opción se queda en su sitio con el fondo y el borde de deshabilitada, el nombre en `variant-selector-option.sold-out.text`, que se lee, el tachado y, si lleva precio, «Agotada» en su lugar. La muestra, de color o de imagen, se atenúa con `variant-selector-option.disabled-opacity`, y se sigue viendo. No se elige, no responde al cursor y no recibe el foco del teclado; el lector de pantalla la anuncia como «agotada». Gana a la elegida y al error. Con el grupo deshabilitado se apaga como las demás. |
| Error | `state.invalid`, que pone el grupo: el borde de la caja, o el anillo de la muestra, en `border.states.error.deep`. Con el cursor pasa a un rojo más vivo, y al pulsar, al tono del borde de mayor contraste. El texto de error es del grupo. |
| Deshabilitada | `state.disabled`: fondo, borde y nombre en gris, la muestra y el Price atenuados con `variant-selector-option.disabled-opacity`, sin interacciones, y el foco la salta. Gana al error. |
| Imagen sin cargar | Con `data.swatchImage`, mientras la imagen llega o si falla: el círculo con `variant-selector-option.swatch.placeholder` y su contorno. La opción funciona igual, porque la nombra `data.label`. |
| Hover y pulsado | En toda la opción. Cambian el borde de la caja o el anillo de la muestra (`border.states.hover` y `border.states.active`), no el fondo: el fondo de hover sería igual al de la elegida. |
| Foco de teclado | El anillo `variant-selector-option.<situación>.focus-ring` alrededor de la caja o del anillo de la muestra, a `variant-selector-option.focus-ring-offset`. |

#### Accesibilidad

- Rol `radio`, dentro del `radiogroup` del VariantSelector. El nombre accesible es `data.label`, también en una muestra de color o de imagen: «Azul marino», «Nogal», nunca un código.
- Se anuncia su nombre, su precio si lo lleva («M, 899 pesos»; en oferta, como lo dice el Price: «antes 1,099 pesos, ahora 899 pesos»), «agotada» si lo está, si está elegida y su posición en el grupo.
- Una opción agotada no recibe el foco del teclado, como un radio deshabilitado, y sí la encuentra el lector de pantalla al recorrer la página: así se sabe que la variante existe y que no hay.
- La muestra, de color o de imagen, y el tachado no se anuncian: el nombre y «agotada» ya lo dicen. La imagen no lleva texto alternativo propio: con él, el nombre se oiría dos veces.
- Área: toda la opción se pulsa, con el área de su plataforma, y la de una vecina no la pisa (ver el documento de cada plataforma).
- Contraste medido con la fórmula de WCAG 2.2 sobre la fuente v6.21.1, en Coppel Light y Coppel Dark (`sondas/contraste.py` y `sondas/tachado-imagen.py` de la propuesta):
  - El borde sin elegir (`field.border.strong`) y el contorno de la muestra dan 3,22:1 o más en Light y 4,04:1 o más en Dark sobre las tres superficies.
  - El anillo de la elegida se mide contra la superficie, no contra el color o la imagen: 4,24:1 o más en Light y 4,31:1 o más en Dark.
  - El Price dentro de la opción da 5,08:1 o más sobre los fondos de la opción sin elegir y elegida, en los dos temas.
  - El tachado, con su borde, da 4,22:1 o más en Light y 3,69:1 o más en Dark sobre cualquier muestra atenuada, de color o de imagen. Con una imagen clara (mármol blanco) y una oscura (mármol negro) da 16,23:1 y 4,95:1 en Light, y 5,67:1 y 12,10:1 en Dark.
  - Una opción agotada o deshabilitada está exenta de los mínimos de contraste (WCAG 1.4.3 y 1.4.11), y aun así el nombre, «Agotada» y el tachado de la caja dan 5,35:1 en Light y 4,32:1 en Dark sobre su fondo.
- No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

##### En Web

- **Nivel WCAG:** AA · **Rol:** `radio`

**Interacción con teclado**

- El teclado es del grupo: las flechas pasan de una opción a otra y la eligen. Una agotada lleva `disabled` en su `input`: no recibe el foco.

**Lector de pantalla**

- Se anuncia como radio, con su nombre, su precio (el texto oculto del Price), «agotada» si lo está, su posición en el grupo y su estado.

**Atributos ARIA**

- `aria-checked` lo pone Chakra en el `input` de tipo radio. La muestra y el tachado, con `aria-hidden`.

#### Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `variant-selector-option.unselected.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo, en reposo. |
| `variant-selector-option.unselected.bg.hover` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo, con el cursor encima. |
| `variant-selector-option.unselected.bg.active` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo, al pulsar. |
| `variant-selector-option.unselected.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | Fondo, deshabilitada o agotada. |
| `variant-selector-option.unselected.border.default` | color | `field.border.strong` | #6B6B6B | #8C8C8C | Borde, en reposo. |
| `variant-selector-option.unselected.border.hover` | color | `border.states.hover` | #1430A9 | #A1AFEF | Borde, con el cursor encima. |
| `variant-selector-option.unselected.border.active` | color | `border.states.active` | #4866EA | #CAD2F3 | Borde, al pulsar. |
| `variant-selector-option.unselected.border.disabled` | color | `field.border.disabled` | #B5B5B5 | #4A4A4A | Borde, deshabilitada o agotada. |
| `variant-selector-option.unselected.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Texto de la opción, en reposo. |
| `variant-selector-option.unselected.text.hover` | color | `text.body.default` | #081754 | #E3E3E3 | Texto de la opción, con el cursor encima. |
| `variant-selector-option.unselected.text.active` | color | `text.body.default` | #081754 | #E3E3E3 | Texto de la opción, al pulsar. |
| `variant-selector-option.unselected.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | Texto de la opción, deshabilitada o agotada. |
| `variant-selector-option.unselected.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco del teclado, por fuera del borde. |
| `variant-selector-option.selected.bg.default` | color | `surface.selected` | #CAD2F3 | #060A1E | Fondo, en reposo. |
| `variant-selector-option.selected.bg.hover` | color | `surface.selected` | #CAD2F3 | #060A1E | Fondo, con el cursor encima. |
| `variant-selector-option.selected.bg.active` | color | `surface.selected` | #CAD2F3 | #060A1E | Fondo, al pulsar. |
| `variant-selector-option.selected.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | Fondo, deshabilitada o agotada. |
| `variant-selector-option.selected.border.default` | color | `border.selected` | #1C42E8 | #758BEC | Borde, en reposo. |
| `variant-selector-option.selected.border.hover` | color | `border.states.hover` | #1430A9 | #A1AFEF | Borde, con el cursor encima. |
| `variant-selector-option.selected.border.active` | color | `border.states.active` | #4866EA | #CAD2F3 | Borde, al pulsar. |
| `variant-selector-option.selected.border.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | Borde, deshabilitada o agotada. |
| `variant-selector-option.selected.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Texto de la opción, en reposo. |
| `variant-selector-option.selected.text.hover` | color | `text.body.default` | #081754 | #E3E3E3 | Texto de la opción, con el cursor encima. |
| `variant-selector-option.selected.text.active` | color | `text.body.default` | #081754 | #E3E3E3 | Texto de la opción, al pulsar. |
| `variant-selector-option.selected.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | Texto de la opción, deshabilitada o agotada. |
| `variant-selector-option.selected.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco del teclado, por fuera del borde. |
| `variant-selector-option.unselected-invalid.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo, en reposo. |
| `variant-selector-option.unselected-invalid.bg.hover` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo, con el cursor encima. |
| `variant-selector-option.unselected-invalid.bg.active` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo, al pulsar. |
| `variant-selector-option.unselected-invalid.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | Fondo, deshabilitada o agotada. |
| `variant-selector-option.unselected-invalid.border.default` | color | `border.states.error.deep` | #A1221A | #FFAFAA | Borde, en reposo. |
| `variant-selector-option.unselected-invalid.border.hover` | color | `icon.states.error.strong` | #D43328 | #FF8E85 | Borde, con el cursor encima. |
| `variant-selector-option.unselected-invalid.border.active` | color | `border.contrast` | #2E2E2E | #C9C9C9 | Borde, al pulsar. |
| `variant-selector-option.unselected-invalid.border.disabled` | color | `field.border.disabled` | #B5B5B5 | #4A4A4A | Borde, deshabilitada o agotada. |
| `variant-selector-option.unselected-invalid.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Texto de la opción, en reposo. |
| `variant-selector-option.unselected-invalid.text.hover` | color | `text.body.default` | #081754 | #E3E3E3 | Texto de la opción, con el cursor encima. |
| `variant-selector-option.unselected-invalid.text.active` | color | `text.body.default` | #081754 | #E3E3E3 | Texto de la opción, al pulsar. |
| `variant-selector-option.unselected-invalid.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | Texto de la opción, deshabilitada o agotada. |
| `variant-selector-option.unselected-invalid.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco del teclado, por fuera del borde. |
| `variant-selector-option.swatch-unselected.ring.default` | color | `action.tertiary.border.default` | #000000 · 0 % | #000000 · 0 % | Anillo exterior de la muestra, separado de ella por swatch-ring-offset, en reposo. |
| `variant-selector-option.swatch-unselected.ring.hover` | color | `border.states.hover` | #1430A9 | #A1AFEF | Anillo exterior de la muestra, separado de ella por swatch-ring-offset, con el cursor encima. |
| `variant-selector-option.swatch-unselected.ring.active` | color | `border.states.active` | #4866EA | #CAD2F3 | Anillo exterior de la muestra, separado de ella por swatch-ring-offset, al pulsar. |
| `variant-selector-option.swatch-unselected.ring.disabled` | color | `action.tertiary.border.default` | #000000 · 0 % | #000000 · 0 % | Anillo exterior de la muestra, separado de ella por swatch-ring-offset, deshabilitada o agotada. |
| `variant-selector-option.swatch-unselected.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco del teclado, por fuera del anillo de la muestra. |
| `variant-selector-option.swatch-selected.ring.default` | color | `border.selected` | #1C42E8 | #758BEC | Anillo exterior de la muestra, separado de ella por swatch-ring-offset, en reposo. |
| `variant-selector-option.swatch-selected.ring.hover` | color | `border.states.hover` | #1430A9 | #A1AFEF | Anillo exterior de la muestra, separado de ella por swatch-ring-offset, con el cursor encima. |
| `variant-selector-option.swatch-selected.ring.active` | color | `border.states.active` | #4866EA | #CAD2F3 | Anillo exterior de la muestra, separado de ella por swatch-ring-offset, al pulsar. |
| `variant-selector-option.swatch-selected.ring.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | Anillo exterior de la muestra, separado de ella por swatch-ring-offset, deshabilitada o agotada. |
| `variant-selector-option.swatch-selected.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco del teclado, por fuera del anillo de la muestra. |
| `variant-selector-option.swatch-unselected-invalid.ring.default` | color | `border.states.error.deep` | #A1221A | #FFAFAA | Anillo exterior de la muestra, separado de ella por swatch-ring-offset, en reposo. |
| `variant-selector-option.swatch-unselected-invalid.ring.hover` | color | `icon.states.error.strong` | #D43328 | #FF8E85 | Anillo exterior de la muestra, separado de ella por swatch-ring-offset, con el cursor encima. |
| `variant-selector-option.swatch-unselected-invalid.ring.active` | color | `border.contrast` | #2E2E2E | #C9C9C9 | Anillo exterior de la muestra, separado de ella por swatch-ring-offset, al pulsar. |
| `variant-selector-option.swatch-unselected-invalid.ring.disabled` | color | `action.tertiary.border.default` | #000000 · 0 % | #000000 · 0 % | Anillo exterior de la muestra, separado de ella por swatch-ring-offset, deshabilitada o agotada. |
| `variant-selector-option.swatch-unselected-invalid.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco del teclado, por fuera del anillo de la muestra. |
| `variant-selector-option.swatch.border` | color | `field.border.strong` | #6B6B6B | #8C8C8C | Contorno de la muestra, encima del color: 3,22:1 o más sobre las tres superficies en Coppel Light y 4,04:1 en Coppel Dark. |
| `variant-selector-option.swatch.placeholder` | color | `surface.disabled` | #C9C9C9 | #4A4A4A | Relleno de la muestra con imagen mientras carga, o si no llega: la opción no cambia de tamaño y sigue funcionando, porque la nombra data.label. El mismo gris que tag.swatch.placeholder. |
| `variant-selector-option.sold-out.line` | color | `text.body.default` | #081754 | #E3E3E3 | El tachado de una muestra, de color o de imagen: una línea de esquina a esquina. Con su borde, da 4,22:1 o más en Coppel Light y 3,69:1 o más en Coppel Dark sobre cualquier muestra atenuada. |
| `variant-selector-option.sold-out.text-line` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | El tachado de una caja de texto: una línea de esquina a esquina, en el mismo gris que el nombre y «Agotada». 5,35:1 en Coppel Light y 4,32:1 en Coppel Dark sobre el fondo de la opción. Sobre una muestra bajaría a 2,64:1, y por eso la muestra lleva sold-out.line. |
| `variant-selector-option.sold-out.halo` | color | `surface.background.subtle` | #E3E3E3 | #1A1A1A | El borde de la línea del tachado, que la separa de una muestra o una imagen del mismo tono que la línea. |
| `variant-selector-option.sold-out.text` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | El nombre de una opción de texto agotada y «Agotada», en el lugar del precio. 5,35:1 en Coppel Light y 4,32:1 en Coppel Dark sobre el fondo de la opción. |
| `variant-selector-option.radius` | dimension | `rounded.sm` | 8px | 8px | Radio de la opción de texto. |
| `variant-selector-option.border-width` | dimension | `border-width.1` | 1px | 1px | Borde de la opción de texto sin elegir. |
| `variant-selector-option.border-width-selected` | dimension | `border-width.2` | 2px | 2px | Borde de la opción de texto elegida o con error: más grueso hacia dentro, sin mover el contenido. |
| `variant-selector-option.swatch-border-width` | dimension | `border-width.1` | 1px | 1px | Contorno de la muestra. |
| `variant-selector-option.swatch-ring-width` | dimension | `border-width.2` | 2px | 2px | Anillo de la muestra elegida, de cursor, de pulsado o de error. |
| `variant-selector-option.swatch-ring-offset` | dimension | `spacing.2` | 2px | 2px | Separación entre la muestra y su anillo, con el color de la superficie. |
| `variant-selector-option.sold-out-line-width` | dimension | `border-width.2` | 2px | 2px | Grosor del tachado. |
| `variant-selector-option.sold-out-halo-width` | dimension | `border-width.1` | 1px | 1px | Grosor del borde del tachado, a cada lado. |
| `variant-selector-option.focus-ring-width` | dimension | `focus.width` | 2px | 2px | Grosor del anillo de foco. |
| `variant-selector-option.focus-ring-offset` | dimension | `focus.offset` | 2px | 2px | Separación del anillo de foco. |
| `variant-selector-option.disabled-opacity` | number | `opacity.disabled` | 0.5 | 0.5 | Opacidad de la muestra (de color o de imagen) y del Price de una opción deshabilitada o agotada: son datos sin color de deshabilitado. |
| `variant-selector-option.font-family` | fontFamily | `typeface.label` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Familia del nombre de la opción. |
| `variant-selector-option.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso del nombre de la opción, igual elegida o no. |
| `variant-selector-option.line-height` | number | `line-height.label` | 1.3 | 1.3 | Interlineado del nombre de la opción. |
| `variant-selector-option.font-size` | dimension | `font-size.label.md` | 14px | 14px | Tamaño del nombre de la opción. |
| `variant-selector-option.sold-out-font-size` | dimension | `font-size.label.sm` | 12px | 12px | Tamaño de «Agotada». |
| `variant-selector-option.min-width` | dimension | `size.control.lg` | 48px | 48px | Ancho mínimo de la opción de texto: una talla de dos cifras queda cuadrada y es su área táctil. |
| `variant-selector-option.min-height` | dimension | `size.control.lg` | 48px | 48px | Alto mínimo de la opción de texto: con precio crece con su contenido. |
| `variant-selector-option.padding-horizontal` | dimension | `spacing.12` | 12px | 12px | Relleno a los lados del nombre. |
| `variant-selector-option.padding-vertical` | dimension | `spacing.4` | 4px | 4px | Relleno arriba y abajo cuando la opción lleva precio. |
| `variant-selector-option.text-gap` | dimension | `spacing.2` | 2px | 2px | Separación entre el nombre y el precio, o «Agotada». |
| `variant-selector-option.swatch-size` | dimension | `size.icon.xl` | 32px | 32px | Diámetro de la muestra de color. |
| `variant-selector-option.swatch-target` | dimension | `size.control.lg` | 48px | 48px | Lado del área de la muestra: la muestra, su anillo y el anillo de foco caben dentro. |

#### Implementación en Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.2.0 | 14/12/2026 | DsVariantSelector.Option de @coppel/dsdd/componentes, sobre RadioGroup.Item de Chakra UI v3 sin su control redondo (con RadioGroup.ItemHiddenInput, RadioGroup.ItemText y RadioGroup.ItemContext), con la receta dsddVariantSelector y DsPrice del DS |

##### Cómo se llama cada parte del contrato

| Contrato | `DsVariantSelector.Option` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en `RadioGroup.Item` |
| `data.value` | `value` |
| `data.swatch` | Color de fondo del círculo de la muestra, con `aria-hidden` |
| `data.swatchImage` | `background-image` del mismo círculo, con `background-size: cover` y el relleno de espera debajo, con `aria-hidden` |
| `data.label` | `RadioGroup.ItemText`; con `swatch`, oculto a la vista y leído |
| `data.price` | `value` del `DsPrice size="sm"` dentro de la opción |
| `data.previousPrice` | `previousValue` del `DsPrice`, que pasa a `variant="sale"` |
| `config.type` | El `type` del `DsVariantSelector` |
| `state.selected` | Lo calcula Chakra: el `value` del `RadioGroup.Item` es el del `RadioGroup.Root` |
| `state.soldOut` | `disabled` en el `RadioGroup.Item`, con «agotada» en un texto oculto dentro de la etiqueta y el tachado con `aria-hidden` |
| `state.invalid` | El `invalid` del `DsVariantSelector` padre, propagado por contexto; cambia los tokens de borde y fondo del DS |
| `state.disabled` | `disabled` en el `RadioGroup.Item` |
| `accessibility.label` | `aria-label` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |

##### Área táctil y texto

- **Área de pulsación:** la opción entera, `RadioGroup.Item` como `<label>`, con 24 × 24 px como mínimo, el de WCAG 2.5.8; la caja y el área de la muestra lo superan.
- El nombre y el precio crecen si aumenta el tamaño de letra del navegador; la caja crece con ellos.

##### Reglas de la plataforma

- Solo dentro del `RadioGroup.Root` de un `DsVariantSelector`.
- Los colores salen de la receta del DS, que lee los tokens `variant-selector-option.*`; el precio es el `DsPrice` del DS, con sus tokens. Nunca un color suelto, salvo el de `data.swatch`, que es un dato.
- El borde de la elegida es más grueso hacia dentro: el grosor de más se resta del relleno, para que el contenido no se mueva.
- El anillo de la muestra es un `box-shadow` doble: primero el color de la superficie de `variant-selector-option.swatch-ring-offset`, y después el anillo.
- El tachado es un `linear-gradient` en diagonal o un SVG con `aria-hidden` y sin recibir eventos (`pointer-events: none`). En la caja va por detrás del nombre y de «Agotada», que llevan un contorno del color del fondo (`paint-order: stroke fill`); en la muestra, encima.
- La muestra con imagen no es un `<img>` con texto alternativo: es el fondo del círculo, decorativo, porque el nombre ya está en la etiqueta. Si la imagen no llega, se queda el relleno de espera.
- Una variante que no existe en la combinación elegida en otro grupo lleva `soldOut`, como una agotada: la lista de opciones no cambia.
- El foco visible es un contorno alrededor de la caja o del anillo, del grosor `variant-selector-option.focus-ring-width`, separado `variant-selector-option.focus-ring-offset`, y solo con teclado (`:focus-visible` sobre el `input`).
- Dentro del `RadioGroup.Item` no va ningún enlace, botón ni control.

#### Ejemplos de uso

##### Básico

```
import { DsVariantSelector } from '@coppel/dsdd/componentes'

<DsVariantSelector type="text" label="Talla" value={size} onValueChange={(v) => setSize(v)}>
  <DsVariantSelector.Option value="26" label="26" price={699} previousPrice={899} data-testid="product-size-26" />
  <DsVariantSelector.Option value="27" label="27" price={899} soldOut />
</DsVariantSelector>
```

##### Con muestra de color

```
<DsVariantSelector type="swatch" label="Color" value={color} onValueChange={(v) => setColor(v)}>
  <DsVariantSelector.Option value="azul-marino" label="Azul marino" swatch="#1F2A44" />
  <DsVariantSelector.Option value="negro" label="Negro" swatch="#1A1A1A" soldOut />
</DsVariantSelector>
```

#### Traducción a Figma

Component set `.VariantSelectorOption`, en la página de `VariantSelector`: el punto delante lo saca del panel de recursos, porque no se usa suelto.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `type` | variante | `text` · `swatch` | `config.type` |
| `selected` | variante | `false` · `true` | `state.selected` |
| `invalid` | variante | `false` · `true` | `state.invalid` |
| `state` | variante | los estados de la plataforma | interactions |
| `soldOut` | variante | `false` · `true` | `state.soldOut` |
| `swatch` | booleano | — | `data.swatch`: enseña `color-swatch` |
| `swatchImage` | booleano | — | `data.swatchImage`: enseña `image-swatch` |
| `label` | texto | — | `data.label` |
| `showPrice` | booleano | — | `data.price`: enseña `price` |
| `price` | texto | — | `data.price` |

**Sin propiedad propia en Figma:**

- `state.disabled`: es el valor `disabled` de la variante `state`
- `data.value`: no tiene parte, no se pinta
- `data.previousPrice`: lo enseña `data.price`

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `variant-selector-option`: 83 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

#### Reglas: siempre y nunca

##### Siempre

- Dentro de un VariantSelector, siempre: el grupo guarda la opción elegida y avisa del cambio.
- El nombre de la variante como lo dice el catálogo, sin punto final.
- Toda la opción se pulsa, no solo su texto o su muestra.
- Con precio en una opción, con precio en todas las del grupo.
- Una muestra, de color o de imagen, siempre con su nombre en data.label.
- data.swatchImage para un estampado o un acabado que no es un color liso, como la madera o el mármol.

##### Nunca

- Una opción suelta, fuera de un VariantSelector.
- Botones, enlaces o controles dentro de la opción.
- Su propio texto de error: el error es del grupo.
- El nombre en otro peso al elegirla: la elegida se distingue por el borde, el fondo y la leyenda, y el texto no se mueve.
- Una variante agotada que se elige, o escondida: va tachada y en su sitio.
- Un código o un nombre de catálogo interno como nombre accesible de un color («Azul 0042»): el nombre que entiende la persona.
- data.swatchImage para decir algo que el nombre no dice: la imagen no se anuncia.

#### Decisiones

- 23/11/2026 · **Una agotada se ve tachada y no se elige** (responsable del DSDD, 22/11/2026). **El tachado va de esquina a esquina sobre toda la opción**, como en producción, y no en horizontal sobre el nombre: el tachado horizontal es el del precio de antes del Price (`price.guia.md:89`), que dice otra cosa, y los dos pueden estar a la vez en la misma pantalla.
- 23/11/2026 · **La agotada no depende solo del tachado**: va además con los colores de deshabilitada y, si lleva precio, con «Agotada» en su lugar, y se anuncia como «agotada». Sin precio no hay hueco para la palabra sin cambiar el alto de la opción, y el grupo tiene que medir lo mismo en todas.
- 23/11/2026 · **«Agotada» es el estado de una opción, no un Badge.** El Badge dice el estado del producto entero en la ficha («Producto agotado», `badge.guia.md:21`); aquí dice que no hay una talla o un color, y va dentro de la opción, en el lugar del precio. Un Badge dentro de una opción que se pulsa sería una pieza más que se ve como etiqueta.
- 23/11/2026 · **Una agotada no recibe el foco del teclado**, como el radio deshabilitado del patrón de WAI-ARIA y como el Radio y la SelectionCardOption de esta fuente. El lector de pantalla la encuentra al recorrer la página, que es lo que pedía que se supiera.
- 23/11/2026 · **Una agotada con precio no enseña el precio**: el de una variante que no se compra no ayuda a decidir, y con el precio de antes tachado y el tachado de agotada habría dos tachados en la misma caja.
- 23/11/2026 · **El precio es un Price `sm`**, la talla de «una talla» de su guía (`price.guia.md:37` y `price.guia.md:76`), `regular` o `sale`. Con la oferta, `sale` enseña el precio de antes tachado, que es lo que la hace una oferta: el rojo solo, como en producción, no dice que haya rebaja (WCAG 1.4.1). La opción no lleva el porcentaje de descuento (`data.discountPercent` del Price): no cabe en una caja pequeña y lo dice el precio de la ficha. Por la regla 31 de /dsdd, la parte es una instancia del Price y no tiene tokens propios; el contraste de los tokens del Price sobre los fondos de la opción está medido arriba.
- 23/11/2026 · **Una muestra no lleva precio.** En producción ninguna lo llevaba, y una muestra de color no tiene sitio para una cifra. Si el precio cambia con el color, el Price de la ficha va en `range` hasta que se elige.
- 23/11/2026 · **El color de la muestra es un dato del catálogo** (`data.swatch`), como `data.swatch` del Tag (`tag.guia.md:134`): cada producto trae el suyo. El contorno, `field.border.strong`, separa una muestra blanca de una superficie blanca; `border.default`, el del Tag, da 2,62:1 sobre `surface.background.subtle` en Light y no llega a 3:1.
- 23/11/2026 · **La muestra elegida lleva un anillo separado de ella**, no un borde pegado: el hueco tiene el color de la superficie, así que el anillo se mide contra la superficie (4,24:1 o más en Light y 4,31:1 o más en Dark) y no contra el color de la muestra, que puede ser azul como `border.selected`.
- 23/11/2026 · **El tachado es una línea en `text.body.default` con un borde en `surface.background.subtle`** (`variant-selector-option.sold-out.line` y `variant-selector-option.sold-out.halo`). Una muestra puede ser de cualquier color o imagen, así que se midió el peor caso de cualquier tono atenuado: la línea o su borde dan 4,22:1 o más en Light y 3,69:1 o más en Dark. La primera pareja (`text.body.secondary` con `surface.raised`) se quedaba en 3,00:1 y 2,59:1 en el peor caso.
- 23/11/2026 · **Una variante que no existe en la combinación elegida es `state.soldOut`, como una agotada** (responsable del DSDD, 23/11/2026): se ve tachada, no se elige y la lista no cambia al elegir en otro grupo. Para quien compra, las dos se ven y se comportan igual.
- 23/11/2026 · **Muestra con imagen para estampados y acabados** (responsable del DSDD, 23/11/2026: madera, mármol). **Es una propiedad de `swatch`, `data.swatchImage`, y no un tercer tipo**: tiene la misma forma, el mismo tamaño, el mismo anillo, el mismo tachado, el mismo teclado y la misma API, y solo cambia el relleno. Es lo que decidió el Tag para su muestra con imagen (`tag.guia.md:141` y `tag.guia.md:142`), y así el mismo componente sirve para el color y para el acabado de un mueble.
- 23/11/2026 · **La muestra con imagen es una pieza de la opción, no un Image** (regla 31 de /dsdd). El Image es un marco de proporción fija (`1-1`, `3-2`, `2-1`) con esquinas `image.radius` y un icono de respaldo cuando la imagen no llega (`image.guia.md:63` a `image.guia.md:65`); su guía manda la foto en un círculo al Avatar. Aquí hace falta un círculo del tamaño de un icono, siempre decorativo, y un icono de respaldo del tamaño de `variant-selector-option.swatch-size` no se entendería: si la imagen no llega, el círculo se queda con su relleno de espera y la opción sigue funcionando porque la nombra `data.label`. La imagen se recorta para llenar el círculo, como `config.fit` en `cover` del Image.
- 23/11/2026 · **El nombre de un estampado o un acabado se dice como el de un color**: `data.label` es el nombre accesible de la muestra y lo que escribe la leyenda al elegirla («Acabado: Nogal»). La imagen no se anuncia.
- 23/11/2026 · **El anillo y el tachado no cambian con la imagen**: el anillo va separado de la muestra y se mide contra la superficie, y el tachado lleva su borde, así que se ven igual sobre una imagen clara que sobre una oscura (medido arriba).
- 23/11/2026 · **El nombre no cambia de peso al elegir**: va siempre en `font-weight.label`, como el título de la SelectionCardOption. En producción la elegida cambiaba solo el relleno.
- 23/11/2026 · **Cada opción mide al menos lo que su área táctil**: la caja de texto, `variant-selector-option.min-width` por `variant-selector-option.min-height`; la muestra, en un área de `variant-selector-option.swatch-target`. Así el área no sale de la opción ni entra en la vecina, como la opción del RadioGroup.
- 23/11/2026 · **Los grupos `unselected`, `selected` y `unselected-invalid` repiten los valores de los de la SelectionCardOption** (13 de 13 tokens cada uno, según `dsdd-composicion-fuente.mjs`), y es a propósito: es el mismo modelo de selección, el de la SelectionCard. No es composición (regla 31 de /dsdd): la SelectionCardOption es un hijo con `partOf`, que no se usa suelto, y una caja de talla no es una tarjeta, porque no lleva indicador ni descripción. Si cambia el modelo de selección de la SelectionCard, se cambia aquí también.
- 23/11/2026 · Todas estas decisiones son propuesta de /dsdd, con su regla 2. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 15/12/2026 · **El nombre de la agotada se lee** (CDS-T76). Iba en el gris de deshabilitado, 1,58:1 en Coppel Light y 1,66:1 en Dark, y no se sabía qué talla faltaba. Pasa a `variant-selector-option.sold-out.text`: 5,35:1 y 4,32:1.
- 15/12/2026 · **El tachado, gris en la caja y oscuro en la muestra** (CDS-T76; decisión del responsable del DSDD, 15/12/2026). En la caja, del mismo gris que el nombre y por detrás de él, para no taparlo (`sold-out.text-line`): una talla de dos cifras queda justo en el centro, donde cruza la línea. Sobre una muestra de color ese gris bajaría a 2,64:1 en el peor color de Coppel Light, así que la muestra sigue con `sold-out.line`, 4,22:1 o más.
- 15/12/2026 · **En un grupo deshabilitado, la agotada también se apaga** (CDS-T76): nombre, «Agotada» y tachado en `unselected.text.disabled`. Era lo único que destacaba en un grupo que no responde.
- 15/12/2026 · **Con error, el cursor y el pulsado también se ven** (CDS-T76), como en la SelectionCardOption: `icon.states.error.strong` y `border.contrast`, en el borde de la caja y en el anillo de la muestra. La elegida no cambia de fondo con error porque el error de este grupo es no haber elegido: al elegir, desaparece.

#### Preguntas abiertas

Ninguna.

#### Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 23/11/2026 | Beta | Propuesta desde el SizeChip y el ColorSelector de producción, con la API del contrato |
| 0.2.0 | 14/12/2026 | Beta | Componente implementado como DsVariantSelector.Option; ejemplos actualizados a la API del DS; «por confirmar» resueltos |

#### Contrato completo · JSON

Contenido íntegro de `componentes/variant-selector-option/variant-selector-option.contrato.json`, con SHA-1 `ef7b192a23054f9962c3680d2db69534b6933134`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.5.0",
  "id": "variant-selector-option",
  "name": "VariantSelectorOption",
  "version": "0.1.0",
  "category": "inputs",
  "description": "Una opción de un VariantSelector: el nombre de una variante del producto en una caja, o su color en una muestra, con su precio si cambia con ella. Nunca se usa suelta: vive dentro de un VariantSelector, que es quien guarda la opción elegida.",
  "partOf": "variant-selector",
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
      "interactive": true,
      "description": "La opción entera. Con config.type text, una caja con fondo, borde y el radio variant-selector-option.radius; con swatch, un área cuadrada con la muestra en el centro y, si está elegida, su anillo. Se pulsa en cualquier punto."
    },
    {
      "name": "color-swatch",
      "kind": "indicator",
      "presentWhen": "data.swatch",
      "description": "Solo con config.type swatch y data.swatch: el círculo con el color de la variante, que trae el catálogo, con un contorno para que el blanco se vea sobre el blanco. No se anuncia: el nombre lo dice data.label. Ocupa el mismo sitio que la muestra con imagen: una opción lleva una de las dos."
    },
    {
      "name": "image-swatch",
      "kind": "indicator",
      "presentWhen": "data.swatchImage",
      "description": "Solo con config.type swatch y data.swatchImage: el mismo círculo, con la imagen de un estampado o un acabado (madera, mármol) recortada para llenarlo y con el contorno de la muestra de color. Es una pieza de la opción, no un Image. No se anuncia: el nombre lo dice data.label. Mientras la imagen carga, o si no llega, el círculo se queda con su relleno de espera."
    },
    {
      "name": "label",
      "kind": "text",
      "required": true,
      "description": "El nombre de la variante («M», «128 GB», «Azul marino», «Nogal»). Con config.type text se ve dentro de la caja; con swatch no se ve y es el nombre accesible de la muestra y lo que escribe la leyenda del grupo al elegirla."
    },
    {
      "name": "price",
      "kind": "text",
      "presentWhen": "data.price",
      "description": "Solo con config.type text: es un Price sm debajo del nombre, regular, o sale con data.previousPrice. No lleva tokens propios. En una opción agotada no se enseña: en su lugar va sold-out-text."
    },
    {
      "name": "sold-out-text",
      "kind": "text",
      "presentWhen": "state.soldOut",
      "description": "«Agotada», debajo del nombre y en el lugar del precio, solo en una opción de texto que lleva precio. Así la opción agotada no cambia de alto."
    },
    {
      "name": "sold-out-line",
      "kind": "indicator",
      "presentWhen": "state.soldOut",
      "description": "El tachado de una opción agotada: una línea de esquina a esquina sobre toda la caja, o sobre la muestra de color o de imagen, con un borde del color de la superficie para que se vea también sobre un color o una imagen oscuros. No es el tachado del precio de antes del Price, que va en horizontal y solo sobre una cifra."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la opción para los tests (por ejemplo, product-size-m)."
  },
  "data": [
    {
      "name": "value",
      "type": "string",
      "required": true,
      "description": "El valor que identifica la variante dentro de su grupo (el SKU o «m»). No se pinta: es lo que recibe onValueChange del VariantSelector y lo que guarda su bindings.value."
    },
    {
      "name": "swatch",
      "type": "string",
      "part": "color-swatch",
      "description": "Solo con config.type swatch: el color de la variante en hexadecimal («#1F2A44»), como data.swatch del Tag. Es un dato del catálogo, no un token."
    },
    {
      "name": "swatchImage",
      "type": "string",
      "part": "image-swatch",
      "description": "Solo con config.type swatch: la dirección de la imagen de un estampado o un acabado que no es un color liso («Nogal», «Mármol blanco»), como data.swatchImage del Tag y data.src del Image. Es un dato del catálogo. Va en lugar de data.swatch, no con él."
    },
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "label",
      "description": "El nombre de la variante, como lo dice el catálogo y sin punto final («M», «Extra grande», «128 GB», «Azul marino», «Nogal»).",
      "maxWords": 3
    },
    {
      "name": "price",
      "type": "number",
      "part": "price",
      "description": "Solo con config.type text y si el precio cambia con la variante: el precio de esta variante, en pesos enteros. Es el data.value de su Price. Si una opción del grupo lo lleva, lo llevan todas."
    },
    {
      "name": "previousPrice",
      "type": "number",
      "part": "price",
      "description": "Solo si esta variante está en oferta: el precio de antes, en pesos enteros y mayor que data.price. Es el data.previousValue de su Price, que pasa a sale."
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "type",
      "type": "enum",
      "values": [
        "text",
        "swatch"
      ],
      "default": "text",
      "part": "container",
      "tokens": [
        "variant-selector-option.unselected.*",
        "variant-selector-option.swatch-unselected.*"
      ],
      "description": "Caja con el nombre (text) o muestra de color o de imagen (swatch). Lo fija el VariantSelector con su config.type: todas las opciones de un grupo tienen la misma forma."
    }
  ],
  "state": [
    {
      "name": "selected",
      "type": "boolean",
      "default": false,
      "part": "container",
      "tokens": [
        "variant-selector-option.selected.*",
        "variant-selector-option.swatch-selected.*"
      ],
      "description": "Si es la opción elegida: su data.value es el bindings.value del VariantSelector. Lo pone el grupo. Se ve con el borde más grueso en border.selected y el fondo surface.selected en una caja, y con un anillo separado en una muestra; y su nombre sale junto a la leyenda."
    },
    {
      "name": "soldOut",
      "type": "boolean",
      "default": false,
      "part": "container",
      "tokens": [
        "variant-selector-option.sold-out.*"
      ],
      "description": "La variante está agotada o no existe en la combinación elegida en otro grupo (una talla que no se fabrica en ese color): se queda en su sitio, tachada y apagada, y no se elige ni recibe el foco del teclado. La lista no cambia al elegir en otro grupo: solo cambia qué opciones van tachadas. Con precio, «Agotada» ocupa su lugar. Se anuncia como «agotada».",
      "overrides": [
        "interactions",
        "state.selected",
        "state.invalid"
      ]
    },
    {
      "name": "invalid",
      "type": "boolean",
      "default": false,
      "part": "container",
      "description": "El borde, o el anillo de la muestra, pasan a los tokens de error. Lo pone el VariantSelector con su state.invalid: el texto de error es del grupo."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "La opción no se puede elegir por un motivo que no es estar agotada, como cuando todo el grupo está deshabilitado. El foco la salta. Debe explicarse por qué en la pantalla.",
      "overrides": [
        "interactions",
        "state.invalid"
      ]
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
    "role": "radio",
    "keyboard": [
      "select"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "description": "Nombre accesible cuando tiene que ser distinto de data.label. Nunca un código de color: el nombre del color."
      },
      {
        "name": "hint",
        "type": "string",
        "description": "Pista adicional que no está en la pantalla. El precio y «agotada» ya se anuncian."
      }
    ]
  },
  "events": [],
  "constraints": [
    {
      "when": {
        "config.type": "swatch"
      },
      "require": {
        "anyOf": [
          "data.swatch",
          "data.swatchImage"
        ]
      },
      "severity": "error",
      "message": "Una muestra necesita su color (data.swatch) o su imagen (data.swatchImage)."
    },
    {
      "when": {
        "data.swatch": true
      },
      "require": {
        "absent": "data.swatchImage"
      },
      "severity": "warning",
      "message": "Una muestra es de color o de imagen: con las dos, se pinta la de color y data.swatchImage se ignora."
    },
    {
      "when": {
        "config.type": "text"
      },
      "require": {
        "absent": "data.swatch"
      },
      "severity": "warning",
      "message": "Una opción de texto no pinta muestra: data.swatch se ignora. El color se elige con config.type swatch."
    },
    {
      "when": {
        "config.type": "text"
      },
      "require": {
        "absent": "data.swatchImage"
      },
      "severity": "warning",
      "message": "Una opción de texto no pinta muestra: data.swatchImage se ignora. Un estampado o un acabado que se reconoce por cómo se ve se elige con config.type swatch."
    },
    {
      "when": {
        "config.type": "swatch"
      },
      "require": {
        "absent": "data.price"
      },
      "severity": "warning",
      "message": "Una muestra no lleva precio: si el precio cambia con el color o el acabado, el Price de la ficha pasa a range hasta que se elige."
    },
    {
      "when": {
        "data.previousPrice": true
      },
      "require": {
        "present": "data.price"
      },
      "severity": "error",
      "message": "Una oferta necesita su precio actual: data.price."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Dentro de un VariantSelector, siempre: el grupo guarda la opción elegida y avisa del cambio.",
      "El nombre de la variante como lo dice el catálogo, sin punto final.",
      "Toda la opción se pulsa, no solo su texto o su muestra.",
      "Con precio en una opción, con precio en todas las del grupo.",
      "Una muestra, de color o de imagen, siempre con su nombre en data.label.",
      "data.swatchImage para un estampado o un acabado que no es un color liso, como la madera o el mármol."
    ],
    "never": [
      "Una opción suelta, fuera de un VariantSelector.",
      "Botones, enlaces o controles dentro de la opción.",
      "Su propio texto de error: el error es del grupo.",
      "El nombre en otro peso al elegirla: la elegida se distingue por el borde, el fondo y la leyenda, y el texto no se mueve.",
      "Una variante agotada que se elige, o escondida: va tachada y en su sitio.",
      "Un código o un nombre de catálogo interno como nombre accesible de un color («Azul 0042»): el nombre que entiende la persona.",
      "data.swatchImage para decir algo que el nombre no dice: la imagen no se anuncia."
    ]
  }
}
```

## Variantes y jerarquías

El VariantSelector no tiene variantes. Lo que cambia es la forma de sus opciones (`config.type`), igual para todas las del grupo, y su situación (`bindings.value`, `state.invalid` y `state.disabled`).

```ejemplo
text soldOut: Talla
text price: Talla
swatch: Color
```

En los ejemplos pintados de esta guía, la primera palabra es la forma del grupo (`text` o `swatch`) o el error (`invalid`), no una variante.

| Tipo | Qué se elige | Cómo es cada opción |
|---|---|---|
| `text` | Talla, capacidad, modelo o versión, material o acabado. Por defecto. | Una caja con el nombre y, si cambia con la variante, su precio debajo. Mide al menos `variant-selector-option.min-width` por `variant-selector-option.min-height`, y crece con un nombre largo («Extra grande»). |
| `swatch` | Color, y un estampado o un acabado que se reconoce por cómo se ve (madera, mármol). | Un círculo de `variant-selector-option.swatch-size` con el color del catálogo (`data.swatch`) o con su imagen (`data.swatchImage`), en un área de `variant-selector-option.swatch-target`. El nombre no se ve en la muestra: lo escribe la leyenda al elegirla y lo anuncia el lector de pantalla. |

Los tipos son dos y no cinco porque lo que cambia el dibujo es si la variante se reconoce por su nombre o por cómo se ve: una capacidad, un modelo o un material son nombres, como una talla. Qué se elige lo dice `data.label`.

Las opciones van en fila y, si no caben, pasan a la línea siguiente, separadas `variant-selector.gap.text` o `variant-selector.gap.swatch` en las dos direcciones. Nunca se desplazan en horizontal: así todas, también las agotadas, se ven a la vez.

## Estados

```ejemplo
text price soldOut: Talla
invalid: Talla
text soldOut disabled: Talla
```

| Estado | Qué pasa |
|---|---|
| Sin elegir | `bindings.value` vacío: ninguna opción elegida y la leyenda sola («Talla»). Es como empieza el grupo si quien lo usa no da un valor. |
| Con una elegida | `bindings.value` con el valor de una opción: esa opción con el borde `border.selected` más grueso y el fondo `surface.selected` (o el anillo, en una muestra), y su nombre junto a la leyenda («Talla: M»). Al pulsar otra se emite `onValueChange` con su valor. |
| Con agotadas | Las opciones con `state.soldOut` de la VariantSelectorOption, tachadas y apagadas en su sitio: las agotadas y las que no existen en la combinación elegida en otro grupo (una talla que no se fabrica en ese color). La lista no cambia al elegir en otro grupo: solo cambia cuáles van tachadas. Una agotada no recibe el foco: las flechas y Tab la saltan, y el lector de pantalla la anuncia al recorrer la página. Pulsarla no hace nada. |
| Todas agotadas | Todas las opciones tachadas, en su sitio, y ninguna recibe el foco. Que no hay existencias lo explica la ficha, fuera del componente. |
| Error | `state.invalid`: se intentó continuar sin elegir. Las opciones sin elegir pasan a su borde de error y `data.errorText` sustituye al texto de ayuda. Desaparece al elegir. |
| Deshabilitado | `state.disabled`: todo el grupo apagado, sin interacciones ni `onValueChange`. Gana al error y también apaga las agotadas, que conservan su tachado. La muestra y el precio se atenúan con `variant-selector-option.disabled-opacity`. |
| Hover, pulsado y foco | Son de cada opción: los describe la guía de la VariantSelectorOption. |

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `variant-selector.legend.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Leyenda. |
| `variant-selector.legend.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | Leyenda de un grupo deshabilitado. |
| `variant-selector.value.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Nombre de la opción elegida, junto a la leyenda. |
| `variant-selector.value.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | Nombre de la elegida en un grupo deshabilitado. |
| `variant-selector.helper.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | Texto de ayuda. |
| `variant-selector.helper.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | Texto de ayuda de un grupo deshabilitado. |
| `variant-selector.error.text.default` | color | `text.states.error.deep` | #A1221A | #FFAFAA | Texto de error. |
| `variant-selector.gap.text` | dimension | `spacing.8` | 8px | 8px | Separación entre opciones de texto, en horizontal y en vertical: con el mínimo de 48 de cada opción, las áreas de dos vecinas no se pisan. |
| `variant-selector.gap.swatch` | dimension | `spacing.4` | 4px | 4px | Separación entre las áreas de las muestras de color, en horizontal y en vertical. |
| `variant-selector.legend-gap` | dimension | `spacing.8` | 8px | 8px | Separación entre la leyenda y las opciones. |
| `variant-selector.value-gap` | dimension | `spacing.4` | 4px | 4px | Separación entre «Talla:» y el nombre de la elegida. |
| `variant-selector.text-gap` | dimension | `spacing.4` | 4px | 4px | Separación entre las opciones y el texto de ayuda o de error. |
| `variant-selector.legend-font-size` | dimension | `font-size.body.md` | 14px | 14px | Tamaño de la leyenda y del nombre de la elegida. |
| `variant-selector.legend-font-weight` | fontWeight | `font-weight.body` | 400 | 400 | Peso de la leyenda. |
| `variant-selector.value-font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso del nombre de la elegida: lo que cambia al elegir destaca sobre la pregunta. |
| `variant-selector.helper-font-size` | dimension | `font-size.body.sm` | 12px | 12px | Tamaño del texto de ayuda y del de error. |
| `variant-selector.helper-font-weight` | fontWeight | `font-weight.body` | 400 | 400 | Peso del texto de ayuda y del de error. |
| `variant-selector.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Familia de la leyenda y de los textos. |
| `variant-selector.line-height` | number | `line-height.body` | 1.5 | 1.5 | Interlineado de la leyenda y de los textos. |

## Contenido

Guía de voz: contenido/mensajes-de-error. Límites: `label`, como mucho 2 palabras.

## Accesibilidad

- Rol `radiogroup`, con la leyenda como nombre accesible. Solo la leyenda («Talla»), no la elegida: la elegida ya la anuncia su radio, y con las dos se oiría dos veces.
- Teclado: Tab entra en el grupo por la opción elegida, o por la primera que se puede elegir, y Tab sale del grupo. Las flechas mueven el foco a la opción siguiente o anterior y la eligen (`navigate` y `select`), y saltan las agotadas y las deshabilitadas. Espacio elige la opción con foco si no está elegida.
- Cada opción se anuncia como un radio, con su nombre, su precio si lo lleva, «agotada» si lo está, y su posición («3 de 6»). Una muestra se anuncia por el nombre del color: la muestra en sí no se anuncia.
- El texto de ayuda y el de error se anuncian con el grupo. Al intentar continuar sin elegir, el foco va a la primera opción que se puede elegir, para que el error se oiga y se vea aunque el grupo esté lejos del botón.
- Nada depende solo del color (WCAG 1.4.1): la elegida lleva un borde más grueso o un anillo, y su nombre sale escrito en la leyenda; la agotada, el tachado y, con precio, «Agotada»; el error, `data.errorText`.
- Contraste medido con la fórmula de WCAG 2.2 sobre la fuente v6.21.1, en Coppel Light y Coppel Dark: la leyenda y los textos, con `validar.mjs`; el borde de la elegida (`border.selected`) da 4,68:1 en Light y 6,23:1 en Dark sobre `surface.selected`, y el anillo de la muestra elegida, 4,24:1 o más en Light y 4,31:1 o más en Dark sobre las tres superficies (el control positivo, los 4,68:1 de la SelectionCard, sale igual).
- No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

### En Web

- **Nivel WCAG:** AA · **Rol:** `radiogroup`

**Interacción con teclado**

- Tab entra por la opción elegida, o por la primera que se puede elegir, y sale del grupo. Las flechas izquierda y derecha (y arriba y abajo) mueven el foco y eligen; saltan las agotadas y las deshabilitadas, que llevan `disabled` en su `input`.

**Lector de pantalla**

- El grupo se anuncia con la leyenda; cada opción, como radio, con su nombre, su precio, «agotada» si lo está y su posición.

**Atributos ARIA**

- `role="radiogroup"` y `aria-labelledby` los pone Chakra en el `RadioGroup.Root`; `aria-invalid` y `aria-describedby`, el componente.

## Reglas: siempre y nunca

### Siempre

- Para elegir la variante de un producto antes de comprarlo: su talla, su color, su capacidad, su modelo o versión, o su material o acabado.
- Cada opción es una VariantSelectorOption, y las opciones solo viven dentro de un grupo.
- Un grupo por cada cosa que se elige, con su leyenda siempre visible: «Talla», «Color».
- El color, un estampado o un acabado que se reconoce por cómo se ve, con config.type swatch; todo lo demás, con text.
- Una variante agotada, o que no existe en la combinación elegida, se queda en su sitio, tachada, y no se elige: la lista no cambia al elegir en otro grupo.
- config.required con su data.errorText cuando hay que elegir antes de agregar al carrito.

### Nunca

- Para filtrar una lista de productos: eso son Tags.
- Para elegir algo que no es una variante del producto, como un plazo o un método de envío: eso es un RadioGroup o una SelectionCard.
- Con más de doce opciones: eso es un Select.
- Una variante agotada, o que no existe en la combinación elegida, escondida o movida al final: la persona tiene que ver que existe y que no hay.
- El color como única señal de la opción elegida o de la agotada: el borde, el tachado y el nombre en la leyenda lo dicen sin color.
- disabled para decir que una variante se agotó: eso es state.soldOut de la opción.
- «Avísame cuando haya» ni otra acción dentro del grupo: si la ficha la necesita, va fuera del componente.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.2.0 | 14/12/2026 | DsVariantSelector de @coppel/dsdd/componentes, sobre RadioGroup.Root de Chakra UI v3 (role radiogroup), con DsVariantSelector.Option por opción y la receta dsddVariantSelector |

#### Cómo se llama cada parte del contrato

| Contrato | `DsVariantSelector` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en `RadioGroup.Root` |
| `data.label` | `RadioGroup.Label`, con `aria-labelledby` del grupo apuntando solo a él |
| `data.helperText` | Texto de ayuda debajo de las opciones, con `aria-describedby` desde el grupo |
| `data.errorText` | Texto de error en el lugar de la ayuda, con `aria-describedby` y `aria-invalid` |
| `bindings.value` | `value` + `onValueChange` del `RadioGroup.Root` (controlado) |
| `config.type` | Prop `type` del `DsVariantSelector`, que se pasa a cada `DsVariantSelector.Option` |
| `config.required` | `required` del `RadioGroup.Root`; propaga `aria-required` al grupo y `required` a cada `input` |
| `state.invalid` | `invalid` del `RadioGroup.Root`; propaga `aria-invalid` y cambia los tokens de borde y fondo del DS |
| `state.disabled` | `disabled` del `RadioGroup.Root` |
| `accessibility.label` | `aria-label` en el `RadioGroup.Root` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |
| `events.onValueChange` | `onValueChange={(v) => …}`, con la cadena del `value` elegido (no `{ value }`) |

#### Área táctil y texto

- **Área de pulsación:** cada opción entera, la de su VariantSelectorOption, con 24 × 24 px como mínimo, el de WCAG 2.5.8; su caja ya lo supera.
- Las opciones se separan `variant-selector.gap.<tipo>` y sus áreas no se pisan.
- Con el texto del navegador al 200 %, las opciones pasan a la línea siguiente (`flex-wrap: wrap`) y nada se desplaza en horizontal (WCAG 1.4.10).

#### Reglas de la plataforma

- El grupo es un `RadioGroup.Root` con `orientation="horizontal"` y sus opciones en un contenedor `display: flex; flex-wrap: wrap`, con `gap` de `variant-selector.gap.<tipo>`.
- La elegida junto a la leyenda la escribe el componente con el `label` de la opción cuyo `value` es el del grupo: en un `<span>` dentro del bloque de la leyenda pero fuera del elemento al que apunta `aria-labelledby`.
- Los colores salen de la receta del DS, que lee los tokens `variant-selector.*` y `variant-selector-option.*`; nunca un color suelto.
- Al enviar sin elegir, el formulario pone `invalid` y mueve el foco a la primera opción que se puede elegir.
- Al elegir en otro grupo (el color), la lista de este no cambia: las variantes que no existen en esa combinación pasan a `soldOut`, tachadas en su sitio. Si todas quedan tachadas, la ficha explica que no hay existencias; el grupo no lleva «Avísame cuando haya» ni ninguna otra acción.

## Ejemplos de uso

#### Básico

```
const [size, setSize] = useState<string | null>(null)

<DsVariantSelector
  type="text"
  label="Talla"
  value={size}
  onValueChange={(v) => setSize(v)}
  data-testid="product-size"
>
  <DsVariantSelector.Option value="25" label="25" price={899} />
  <DsVariantSelector.Option value="26" label="26" price={699} previousPrice={899} />
  <DsVariantSelector.Option value="27" label="27" price={899} soldOut />
</DsVariantSelector>
```

#### Color

```
<DsVariantSelector type="swatch" label="Color" value={color} onValueChange={(v) => setColor(v)}>
  <DsVariantSelector.Option value="azul-marino" label="Azul marino" swatch="#1F2A44" />
  <DsVariantSelector.Option value="rosa" label="Rosa" swatch="#F4C6CC" />
</DsVariantSelector>
```

#### Error

```
<DsVariantSelector label="Talla" value={null} required invalid errorText="Elige una talla para agregar al carrito" onValueChange={…}>…</DsVariantSelector>
```

## Traducción a Figma

Component set `VariantSelector`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `type` | variante | `text` · `swatch` | `config.type` |
| `value` | variante | valores de ejemplo | `bindings.value` |
| `invalid` | variante | `false` · `true` | `state.invalid` |
| `disabled` | variante | `false` · `true` | `state.disabled` |
| `label` | texto | — | `data.label` |
| `showHelperText` | booleano | — | `data.helperText`: enseña `helper-text` |
| `helperText` | texto | — | `data.helperText` |
| `errorText` | texto | — | `data.errorText` |

**Sin propiedad propia en Figma:**

- `config.required`: no tiene parte, no cambia el dibujo

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `variant-selector`: 19 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 23/11/2026 · Sale del SizeChip de Android e iOS (talla, con precio y con la oferta en rojo, y agotada) y del ColorSelector de Android e iOS Retail (de una a ocho muestras; normal, elegida y desactivada), que se toman como inventario de casos y no como modelo, por la regla 2 de /dsdd. Web no tiene este componente en producción. Que talla y color vayan en un mismo componente con tipo lo decidió el responsable del DSDD el 15/11/2026 (`_por-plataforma.md`, filas SizeChip y ColorSelector).
- 23/11/2026 · **Lo que se elige: talla, color, capacidad, modelo o versión, y material o acabado** (responsable del DSDD, 22/11/2026). **Una variante agotada se ve tachada y no se elige** (responsable del DSDD, 22/11/2026).
- 23/11/2026 · **Dos tipos de opción, no cinco: `text` y `swatch`.** El tipo es la forma de la opción, no la lista de lo que se elige: una talla, una capacidad, un modelo y un material se reconocen por su nombre y se dibujan igual; el color se reconoce por el color. La lista de lo que se elige es contenido (`data.label`), y así una sexta (el sabor, la medida de una cama) no pide un tipo nuevo.
- 23/11/2026 · **Dos componentes: el VariantSelector, que es el grupo, y la VariantSelectorOption, su opción (`partOf`)**, como el RadioGroup y el Radio y la SelectionCard y su opción. Cada opción tiene su valor, su nombre, su color, su precio y su agotada: sin contrato propio, esas propiedades no tendrían sitio, porque una `list` de `config` solo lleva textos o números.
- 23/11/2026 · **Grupo de radios, no botones de alternar**: es el patrón de grupo de radios de WAI-ARIA, el de React Aria (`RadioGroup`) y el de los selectores de variante de Shopify Polaris y Spectrum (`SwatchGroup`). En Android, `selectableGroup` con `selectable` y `Role.RadioButton`; en iOS, un grupo con el rasgo de botón y el de elegido.
- 23/11/2026 · **La leyenda, siempre visible, con la elegida al lado** («Color: Azul marino»), como en producción. En las muestras es la única señal escrita del color que se ve (WCAG 1.4.1): por eso no hay `config.labelHidden`. Los dos puntos los pone el componente cuando hay una elegida; `data.label` va sin ellos.
- 23/11/2026 · **El nombre del color no va debajo de cada muestra.** Producción tenía las dos formas. Con el nombre debajo, ocho muestras no caben en una fila de teléfono y los nombres largos se cortan; sin él, la leyenda dice el de la elegida y el lector de pantalla los de todas. Si una pantalla necesita comparar colores por su nombre antes de elegir, es una opción de texto.
- 23/11/2026 · **La elegida se ve como la SelectionCard**: en una caja, el borde más grueso (`variant-selector-option.border-width-selected`) en `border.selected` y el fondo `surface.selected`; en una muestra, un anillo en `border.selected` separado de ella por `variant-selector-option.swatch-ring-offset`, así que se mide contra la superficie y no contra el color de la muestra, que puede ser cualquiera. Fuera el relleno amarillo de producción: el amarillo no es un semántico de selección (la misma decisión de la SelectionCard, 15/11/2026).
- 23/11/2026 · **Las opciones se envuelven en filas en las tres plataformas, nunca en carrusel.** El carrusel de iOS escondía opciones (y agotadas) fuera de la pantalla, y una talla que no se ve no se compara. Hasta doce opciones; con más, un Select. Producción llega a ocho muestras y a seis tallas por fila.
- 23/11/2026 · **El error, como el del RadioGroup**: `data.errorText` debajo de las opciones, en el lugar de la ayuda, y el borde de error en las opciones sin elegir. En producción iba pegado a la leyenda dentro de un marco rojo, y sustituía a la ayuda («El precio varía por talla»): la leyenda y la ayuda son textos distintos y el error no borra la pregunta. El texto sigue `contenido/mensajes-de-error`: dice qué hacer («Elige una talla para agregar al carrito»).
- 23/11/2026 · **Una variante que no existe en la combinación elegida se enseña tachada, como agotada, y la lista no cambia al cambiar de color** (responsable del DSDD, 23/11/2026). Es `state.soldOut` de la opción, sin un estado aparte: para quien compra, las dos se ven y se comportan igual, y una lista que cambia de largo al elegir el color mueve las tallas de sitio.
- 23/11/2026 · **Sin «Avísame cuando haya», por ahora** (responsable del DSDD, 23/11/2026). No es una parte del componente. Si la ficha lo necesita, va fuera del grupo, porque nada se pulsa dentro de una opción.
- 23/11/2026 · **Con todas las variantes agotadas, todas van tachadas y la ficha explica que no hay existencias** (responsable del DSDD, 23/11/2026). El grupo no cambia: el aviso es de la ficha, con su Badge «Producto agotado» (`badge.guia.md:21`).
- 23/11/2026 · **Muestra con imagen para estampados y acabados** (responsable del DSDD, 23/11/2026: madera, mármol). Es una propiedad del tipo `swatch` (`data.swatchImage` de la opción), no un tercer tipo: tiene la misma forma, el mismo anillo, el mismo tachado y la misma API, y solo cambia el relleno, como en el Tag (`tag.guia.md:142`). El detalle, en la guía de la VariantSelectorOption.
- 23/11/2026 · «Selecciona tu talla», que producción ponía junto a la leyenda en el lugar de la elegida, no se escribe: la leyenda sola ya lo pide, y ese hueco es el de la elegida.
- 23/11/2026 · Todas estas decisiones son propuesta de /dsdd, con su regla 2. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 15/12/2026 · **La talla, también sin precio** (CDS-T76): es el caso más común y todos los ejemplos de agotada lo llevaban. Sin precio, la agotada se dice con el tachado y con su nombre accesible.

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 23/11/2026 | Beta | Propuesta desde el SizeChip y el ColorSelector de producción, con la API del contrato |
| 0.2.0 | 14/12/2026 | Beta | Componente implementado (DsVariantSelector + DsVariantSelector.Option con slotRecipe dsddVariantSelector); «por confirmar» resueltos; firma de onValueChange corregida a string plano |

## Contrato completo · JSON

Contenido íntegro de `componentes/variant-selector/variant-selector.contrato.json`, con SHA-1 `1561f9a2e6ea50b6bbaf73bb18771640c7002141`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.5.0",
  "id": "variant-selector",
  "name": "VariantSelector",
  "version": "0.1.0",
  "category": "inputs",
  "description": "Permite elegir la variante de un producto antes de comprarlo (su talla, su color, su capacidad, su modelo o su material), una sola entre varias, con su leyenda, la elegida al lado y el error. Cada opción es una VariantSelectorOption.",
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
      "description": "El grupo entero: leyenda, opciones y textos. Se anuncia como un solo grupo de radios."
    },
    {
      "name": "legend",
      "kind": "text",
      "required": true,
      "description": "Qué se elige («Talla», «Color»), encima de las opciones. Siempre visible: es el nombre accesible del grupo."
    },
    {
      "name": "value",
      "kind": "text",
      "presentWhen": "bindings.value",
      "description": "El nombre de la opción elegida, a la derecha de la leyenda y detrás de dos puntos («Color: Azul marino»). Lo escribe el componente con el data.label de la opción elegida: en las muestras de color es la única señal escrita del color que se ve."
    },
    {
      "name": "options",
      "kind": "slot",
      "required": true,
      "description": "Las opciones, dos como mínimo y doce como máximo, en fila: si no caben, pasan a la línea siguiente. Solo una puede estar elegida."
    },
    {
      "name": "helper-text",
      "kind": "text",
      "presentWhen": "data.helperText",
      "description": "Texto de apoyo de todo el grupo, debajo de las opciones («El precio cambia según la talla»)."
    },
    {
      "name": "error-text",
      "kind": "text",
      "presentWhen": "state.invalid",
      "description": "Qué falta, en el lugar del texto de ayuda. Es del grupo, no de cada opción."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador del grupo para los tests (por ejemplo, product-size)."
  },
  "data": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "legend",
      "description": "Qué se elige, en una o dos palabras y sin dos puntos ni punto final («Talla», «Color», «Capacidad»): los dos puntos los pone el componente cuando hay una elegida.",
      "maxWords": 2
    },
    {
      "name": "helperText",
      "type": "string",
      "part": "helper-text",
      "description": "Texto de ayuda del grupo, cuando hace falta («El precio cambia según la talla»)."
    },
    {
      "name": "errorText",
      "type": "string",
      "part": "error-text",
      "description": "Qué tiene que hacer la persona para continuar («Elige una talla para agregar al carrito»). Sustituye a helperText mientras state.invalid es true."
    }
  ],
  "bindings": [
    {
      "name": "value",
      "type": "string",
      "changeEvent": "onValueChange",
      "part": "options",
      "description": "El data.value de la opción elegida. La persona la cambia al pulsar una opción o al moverse con las flechas: se emite onValueChange con el valor nuevo, y quien usa el componente lo guarda. Sin valor, el grupo empieza sin ninguna elegida."
    }
  ],
  "config": [
    {
      "name": "type",
      "type": "enum",
      "values": [
        "text",
        "swatch"
      ],
      "default": "text",
      "part": "options",
      "tokens": [
        "variant-selector-option.unselected.*",
        "variant-selector-option.swatch-unselected.*"
      ],
      "description": "La forma de todas las opciones del grupo: text, una caja con el nombre de la opción (talla, capacidad, modelo o versión, material o acabado), y swatch, un círculo con el color o con la imagen de un estampado o un acabado (color, madera, mármol). Lo que se elige lo dice data.label, no el tipo."
    },
    {
      "name": "required",
      "type": "boolean",
      "default": false,
      "description": "Hay que elegir una opción para continuar, como antes de agregar al carrito. La comprobación la describe validation."
    }
  ],
  "state": [
    {
      "name": "invalid",
      "type": "boolean",
      "default": false,
      "part": "options",
      "description": "Falta elegir: las opciones pasan a su borde de error y data.errorText sustituye al texto de ayuda."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "No se puede cambiar ninguna opción, por ejemplo mientras se carga otra combinación. Debe explicarse por qué en la pantalla. Una opción agotada no es esto: es state.soldOut de la VariantSelectorOption.",
      "overrides": [
        "interactions",
        "events.onValueChange",
        "state.invalid"
      ]
    }
  ],
  "interactions": {},
  "accessibility": {
    "role": "radiogroup",
    "keyboard": [
      "navigate",
      "select"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "description": "Nombre accesible del grupo cuando tiene que ser distinto de data.label. Nunca lleva la opción elegida: ya la anuncia su radio."
      },
      {
        "name": "hint",
        "type": "string",
        "description": "Pista adicional que no está en la pantalla. Si hay helperText o errorText, ya se anuncian."
      }
    ]
  },
  "events": [
    {
      "name": "onValueChange",
      "type": "event",
      "payload": "string",
      "description": "Se emite al elegir otra opción, con su data.value. Es el aviso de cambio de bindings.value. No se emite con disabled, al pulsar la que ya estaba elegida ni al pulsar una agotada o que no existe en la combinación elegida."
    }
  ],
  "validation": {
    "checks": [
      "required"
    ],
    "showOn": "submit",
    "sets": "state.invalid",
    "message": "data.errorText"
  },
  "constraints": [
    {
      "when": {
        "state.invalid": true
      },
      "require": {
        "present": "data.errorText"
      },
      "severity": "error",
      "message": "Un error necesita su texto: data.errorText dice qué elegir."
    },
    {
      "when": {
        "config.required": true
      },
      "require": {
        "present": "data.errorText"
      },
      "severity": "warning",
      "message": "Un grupo obligatorio necesita el texto que se enseña si se intenta continuar sin elegir."
    }
  ],
  "content": {
    "guideline": "contenido/mensajes-de-error"
  },
  "rules": {
    "always": [
      "Para elegir la variante de un producto antes de comprarlo: su talla, su color, su capacidad, su modelo o versión, o su material o acabado.",
      "Cada opción es una VariantSelectorOption, y las opciones solo viven dentro de un grupo.",
      "Un grupo por cada cosa que se elige, con su leyenda siempre visible: «Talla», «Color».",
      "El color, un estampado o un acabado que se reconoce por cómo se ve, con config.type swatch; todo lo demás, con text.",
      "Una variante agotada, o que no existe en la combinación elegida, se queda en su sitio, tachada, y no se elige: la lista no cambia al elegir en otro grupo.",
      "config.required con su data.errorText cuando hay que elegir antes de agregar al carrito."
    ],
    "never": [
      "Para filtrar una lista de productos: eso son Tags.",
      "Para elegir algo que no es una variante del producto, como un plazo o un método de envío: eso es un RadioGroup o una SelectionCard.",
      "Con más de doce opciones: eso es un Select.",
      "Una variante agotada, o que no existe en la combinación elegida, escondida o movida al final: la persona tiene que ver que existe y que no hay.",
      "El color como única señal de la opción elegida o de la agotada: el borde, el tachado y el nombre en la leyenda lo dicen sin color.",
      "disabled para decir que una variante se agotó: eso es state.soldOut de la opción.",
      "«Avísame cuando haya» ni otra acción dentro del grupo: si la ficha la necesita, va fuera del componente."
    ]
  }
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/variant-selector/variant-selector.contrato.json` | `1561f9a2e6ea50b6bbaf73bb18771640c7002141` |
| `componentes/variant-selector/variant-selector.guia.md` | `0be579394cac318439b98d134a505ea31f7aeb09` |
| `componentes/variant-selector/variant-selector.web.md` | `6fa0a71fd8bb8983b7e642e9cf9b31f0d7d2764f` |
| `tokens/componentes/variant-selector.tokens.json` | `cb64045e6694fca2ea08b0a4d6e58c52fd1b24c6` |
| `componentes/variant-selector-option/variant-selector-option.contrato.json` | `ef7b192a23054f9962c3680d2db69534b6933134` |
| `componentes/variant-selector-option/variant-selector-option.guia.md` | `04aee7087ee85a0d7e7eb879b32f5a0c90da5249` |
| `componentes/variant-selector-option/variant-selector-option.web.md` | `ccf14380d745f9b56046775b06b55686dd707d89` |
| `tokens/componentes/variant-selector-option.tokens.json` | `3b019ccdc113562a9727e00213dbead54d2dad88` |
