# RadioGroup · iOS

**Versión del contrato:** 0.2.4 · **Categoría:** inputs · **Responsable:** Equipo DSDD · **Estado en iOS:** beta · **Tecnologías:** UIKit, SwiftUI

## Propósito y alcance

Permite elegir una sola opción entre varias excluyentes, con su leyenda, su texto de ayuda y su error. Cada opción es un radio.

> **Borrador.** Propuesta de /dsdd sobre el RadioButton y el RadioGroup v2.0.0 de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El RadioGroup permite elegir una sola opción entre varias excluyentes: al elegir una, la que estaba marcada deja de estarlo. Cada opción es un radio (`radio`), que solo existe dentro de un grupo: el grupo guarda la opción elegida, avisa del cambio, mueve la selección con las flechas y lleva la leyenda, la ayuda y el error.

```ejemplo
vertical helper: Forma de entrega
```

Si se pueden elegir varias opciones, son casillas (Checkbox). Si solo hay una opción que se marca o no, también es un Checkbox. Si hay muchas opciones, es un desplegable.

Esta spec se genera desde `componentes/radio-group/radio-group.contrato.json`, `componentes/radio-group/radio-group.guia.md`, `componentes/radio-group/radio-group.ios.md`, `tokens/componentes/radio-group.tokens.json`, `componentes/radio/radio.contrato.json`, `componentes/radio/radio.guia.md`, `componentes/radio/radio.ios.md`, `tokens/componentes/radio.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- Elegir la forma de entrega o de pago en una compra, con `config.required` y su `data.errorText`.
- Elegir una respuesta en un formulario: «¿Cómo prefieres que te contactemos?».
- Elegir entre opciones que se entienden por su etiqueta, con el texto de ayuda de cada opción para un dato corto que las distingue, como el día de llegada de cada forma de entrega. Un plan o una cobertura que se compara por su icono o su descripción es una SelectionCard.

### Cuándo usarlo

```ejemplo
vertical: ¿Cómo prefieres que te contactemos?
```

- Para elegir una sola opción entre varias excluyentes, dos como mínimo.
- Cada opción es un radio, y los radios solo viven dentro de un grupo.
- La leyenda dice qué se elige, y cada etiqueta dice una opción, sin punto final.
- En columna por defecto; en fila, solo pocas opciones de etiqueta corta.
- `config.required` con su `data.errorText` cuando hay que elegir para continuar.

### Cuándo no usarlo

- Un grupo con una sola opción: para una opción que se marca o no, un Checkbox.
- Para elegir varias opciones: eso son casillas.
- Para muchas opciones: eso es un desplegable.
- Opciones que necesitan un icono o una descripción para compararse: eso es una SelectionCard.
- El color como única señal del error: `data.errorText` lo dice con palabras.
- `disabled` sin explicar en la pantalla por qué.
- Para elegir la talla, el color o el modelo de un producto antes de comprarlo: eso es un VariantSelector.
- Para dos a cinco opciones cortas y homogéneas que se ven todas a la vez, fuera de un formulario: eso es un SegmentedButton. El RadioGroup sigue para opciones largas, con descripción o dentro de un formulario.

## Anatomía

```ejemplo
vertical helper: Leyenda
```

1. **Contenedor** (`container`): el grupo entero. Se anuncia como un solo grupo de radios.
2. **Leyenda** (`legend`): `data.label`, en `radio-group.legend.text` y `radio-group.legend-font-weight`. Con `config.labelHidden` no se ve.
3. **Opciones** (`options`): los radios, dos como mínimo, separados por `radio-group.gap.<orientación>`. En las apps, en columna, se apilan sin hueco: la separación la da el área táctil de cada opción, que escribe su implementación de plataforma. Cada uno es un `radio`, con su guía.
4. **Texto de ayuda** (`helper-text`): opcional, con `data.helperText`. Va debajo de las opciones.
5. **Texto de error** (`error-text`): `data.errorText`, con `state.invalid`. Ocupa el lugar del texto de ayuda, en `radio-group.error.text`.

**Otros tokens del componente.** Tipografía: `radio-group.legend-font-size`, `radio-group.helper-font-size`, `radio-group.helper-font-weight`, `radio-group.font-family`, `radio-group.line-height`. Medidas: `radio-group.legend-gap`, `radio-group.text-gap`. Color: `radio-group.helper.text.default`, `radio-group.helper.text.disabled`. Qué pinta cada uno lo dice su descripción en `radio-group.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | El grupo entero: leyenda, opciones y textos. Se anuncia como un solo grupo de radios. |
| `legend` | text | Siempre | No | La pregunta o el nombre del grupo, encima de las opciones. Con config.labelHidden no se ve, pero sigue siendo el nombre accesible del grupo. |
| `options` | slot | Siempre | No | Los radios, dos como mínimo, en columna o en fila según config.orientation. Solo uno puede estar marcado. |
| `helper-text` | text | Con `data.helperText` | No | Texto de apoyo de todo el grupo, debajo de las opciones. |
| `error-text` | text | Con `state.invalid` | No | Qué falta o qué está mal, en el lugar del texto de ayuda. Es del grupo, no de cada opción. |

### componentId · lo da quien lo usa

Obligatorio. Identificador del grupo para los tests (por ejemplo, checkout-delivery).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | Sí | `legend` | — | La pregunta o el nombre del grupo («Forma de entrega»), sin punto final. |
| `helperText` | string | — | — | No | `helper-text` | — | Texto de ayuda del grupo: amplía la leyenda cuando hace falta. |
| `errorText` | string | — | — | No | `error-text` | — | Qué tiene que hacer la persona para corregir el error. Sustituye a helperText mientras state.invalid es true. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `value` | string | — | `onValueChange` | `options` | El data.value de la opción elegida. La persona la cambia al pulsar un radio o al moverse con las flechas: se emite onValueChange con el valor nuevo, y quien usa el componente lo guarda. Sin valor, el grupo empieza sin ninguna marcada. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `options` | `radio.size.*` | Tamaño de todos los radios del grupo y de sus etiquetas. Las medidas salen de los tokens radio.size.\*. |
| `orientation` | enum | `vertical` · `horizontal` | `vertical` | No | `options` | `radio-group.gap.*` | Opciones en columna o en fila. En fila solo caben pocas opciones de etiqueta corta. |
| `labelHidden` | boolean | — | `false` | No | `legend` | — | Oculta la leyenda. data.label sigue siendo obligatoria y pasa a ser solo el nombre accesible del grupo. |
| `required` | boolean | — | `false` | No | — | — | Hay que elegir una opción para continuar. La comprobación la describe validation. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `invalid` | boolean | — | `false` | No | `options` | — | Hay un error: todos los radios pasan a los tokens de error y data.errorText sustituye al texto de ayuda. |
| `disabled` | boolean | — | `false` | No | — | — | No se puede cambiar ninguna opción. Debe explicarse por qué en la pantalla. Para deshabilitar una sola opción, state.disabled del radio. Anula: `interactions`, `events.onValueChange`, `state.invalid`. |

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `radiogroup` · teclado: `navigate` · `select`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | — | — | Nombre accesible del grupo cuando tiene que ser distinto de data.label. |
| `hint` | string | — | — | No | — | — | Pista adicional que no está en la pantalla. Si hay helperText o errorText, ya se anuncian. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onValueChange` | event · lleva `string` | — | — | No | — | — | Se emite al elegir otra opción, con su data.value. Es el aviso de cambio de bindings.value. No se emite con disabled ni al pulsar la opción que ya estaba marcada. |

### validation · cómo se valida

Comprueba `required`. Enseña el error al `submit`, activa `state.invalid` y lo explica con `data.errorText`.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `state.invalid` = `true` | que esté `data.errorText` | error | Un error necesita su texto: data.errorText dice qué hacer. |
| `config.required` = `true` | que esté `data.errorText` | warning | Un grupo obligatorio necesita el texto que se enseña si no se elige ninguna opción. |

## Partes con contrato propio

### Radio · `radio`

Una opción de un RadioGroup, con su etiqueta y su texto de ayuda. Nunca se usa suelto: vive dentro de un grupo, que es quien guarda la opción elegida.

> **Borrador.** Propuesta de /dsdd sobre el RadioButton v2.0.0 de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Radio es una opción de un RadioGroup: un círculo con su etiqueta y, si hace falta, su texto de ayuda. **Nunca se usa suelto.** Sirve para elegir una opción entre varias, y quien sabe cuál está elegida es el grupo: el radio solo dice si es la elegida.

```ejemplo
checked helper: Envío a domicilio
```

En Figma, su máster se llama `.Radio` y no aparece en el panel de recursos: se edita desde la instancia del RadioGroup.

Es **parte del RadioGroup** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía del grupo. Su contrato es la API de cada opción, y se lee en la spec y en la ficha del RadioGroup.

#### Anatomía

```ejemplo
checked helper: Etiqueta
```

1. **Contenedor** (`container`): la fila entera. Se pulsa en cualquier punto, no solo en el control.
2. **Control** (`control`): el círculo, con `radio.<situación>.bg`, `radio.<situación>.border`, `radio.radius` y `radio.border-width`.
3. **Punto** (`dot`): con `state.checked`, en `radio.<situación>.dot` y del diámetro `radio.size.<tamaño>.dot`. Lo dibuja el componente: no es un icono.
4. **Etiqueta** (`label`): `data.label`, en `radio.label.text`.
5. **Texto de ayuda** (`helper-text`): opcional, con `data.helperText`. Va debajo de la etiqueta, alineado con ella.

**Otros tokens del componente.** Tipografía: `radio.helper-font-size`, `radio.font-family`, `radio.font-weight`, `radio.helper-font-weight`, `radio.line-height`. Movimiento: `radio.transition-easing`. Medidas: `radio.text-gap`. Color: `radio.helper.text.default`, `radio.helper.text.disabled`. Qué pinta cada uno lo dice su descripción en `radio.tokens.json`.

#### Variantes y jerarquías

El Radio no tiene variantes. Su tamaño lo fija el grupo (`config.size`: `sm`, `md` y `lg`, en `radio.size.*`), y su situación la dan el grupo (`state.checked`, `state.invalid`) y él mismo (`state.disabled`).

```ejemplo
checked sm: Pequeño
checked md: Mediano
checked lg: Grande
```

En los ejemplos pintados de esta guía, la primera palabra es la situación del radio (`unchecked`, `checked`, `invalid` o `checked-invalid`), no una variante.

| Tamaño | Control | Punto | Etiqueta |
|---|---|---|---|
| `sm` | `radio.size.sm.box` | `radio.size.sm.dot` | `font-size.body.md` |
| `md` | `radio.size.md.box` | `radio.size.md.dot` | `font-size.body.lg` |
| `lg` | `radio.size.lg.box` | `radio.size.lg.dot` | `font-size.body.lg` |

#### API

##### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | Sí | La fila entera: control y etiqueta. Se pulsa en cualquier punto, no solo en el control. |
| `control` | control | Siempre | No | El círculo con contorno. Cambia con state.checked, state.invalid y state.disabled. |
| `dot` | indicator | Con `state.checked` | No | El punto dentro del círculo cuando la opción es la elegida. Lo dibuja el componente: no es un icono de la librería. |
| `label` | text | Siempre | No | El texto de la opción, a la derecha del control. |
| `helper-text` | text | Con `data.helperText` | No | Texto de apoyo de esta opción, debajo de su etiqueta y alineado con ella. |

##### componentId · lo da quien lo usa

Obligatorio. Identificador de la opción para los tests (por ejemplo, checkout-delivery-home).

##### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `value` | string | — | — | Sí | — | — | El valor que identifica la opción dentro de su grupo («home»). No se pinta: es lo que recibe onValueChange del RadioGroup y lo que guarda su bindings.value. |
| `label` | string | — | — | Sí | `label` | — | Texto de la opción, sin punto final («Envío a domicilio»). |
| `helperText` | string | — | — | No | `helper-text` | — | Texto de ayuda de esta opción: lo que la distingue de las demás («Llega en 3 a 5 días»). |

##### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

##### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `control` | `radio.size.*` | Tamaño del control y de la etiqueta. Lo fija el RadioGroup con su config.size: todas las opciones de un grupo miden lo mismo. |

##### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `checked` | boolean | — | `false` | No | `control` | — | Si es la opción elegida: su data.value es el bindings.value del RadioGroup. Lo pone el grupo: no se cambia opción por opción. |
| `invalid` | boolean | — | `false` | No | `control` | — | El control pasa a los tokens de error. Lo pone el RadioGroup con su state.invalid: el texto de error es del grupo. |
| `disabled` | boolean | — | `false` | No | — | — | Esta opción no se puede elegir y el foco la salta. Debe explicarse por qué en la pantalla. Anula: `interactions`, `state.invalid`. |

##### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `container` | `hover` · `press` · `keyboard-focus` |

##### accessibility · lo que se anuncia

Rol `radio` · teclado: `select`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | — | — | Nombre accesible cuando tiene que ser distinto de data.label. |
| `hint` | string | — | — | No | — | — | Pista adicional que no está en la pantalla. Si hay helperText, ya se anuncia. |

##### events · qué avisa

Sin propiedades en esta parte.

##### validation · cómo se valida

No aplica: solo se validan los campos.

##### constraints · reglas que comprueba una máquina

Ninguna.

#### Estados

```ejemplo
unchecked: Sin elegir
checked: Elegida
checked-invalid: Con error
unchecked hover: Con el cursor
checked focus: Con foco
checked disabled: Deshabilitada
```

| Estado | Qué pasa |
|---|---|
| Sin elegir | `state.checked` en `false`: el círculo vacío, con el contorno `radio.unchecked.border.default`. |
| Elegida | `state.checked` en `true`: contorno y punto en `radio.checked.*`. Lo pone el grupo con su `bindings.value`. |
| Error | `state.invalid`, que pone el grupo: contorno, y punto si es la elegida, en los tokens de error. El texto de error es del grupo. |
| Deshabilitada | `state.disabled`: gris y sin interacciones, y el foco la salta. Gana al error. |
| Hover y pulsado | En toda la fila. Sin elegir, el contorno gana contraste con el cursor y pasa al azul de elegido al pulsar. Detrás aparece el halo, `radio.halo.bg.*`. |
| Foco de teclado | El anillo `radio.<situación>.focus-ring` alrededor del control. |

#### Accesibilidad

- Rol `radio`, con su estado: elegida o sin elegir. El nombre accesible es `data.label`; `accessibility.label` solo si tiene que ser distinto.
- El teclado es del grupo: las flechas pasan de una opción a otra y la eligen. Espacio elige la opción con foco (`select`).
- La etiqueta va en peso 600, como la del Checkbox.
- Toda la fila responde al puntero: el área es la de la fila, y nunca menor que la mínima de cada plataforma.
- El círculo sin elegir se reconoce solo por su contorno: `field.border.strong`, el de la casilla del Checkbox, da al menos 3:1 sobre las tres superficies en Coppel Light y en Coppel Dark (WCAG 1.4.11).
- No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

##### En iOS

- **Nivel WCAG:** AA · **Rol:** `radio`. Se anuncia como botón con el rasgo `.isSelected` cuando es la elegida, como las opciones de los selectores del sistema.

**VoiceOver**

- Doble toque para elegir la opción. Espacio con teclado externo.
- Lee la etiqueta, el estado y el texto de ayuda.

#### Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `radio.unchecked.bg.default` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `radio.unchecked.bg.hover` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `radio.unchecked.bg.active` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `radio.unchecked.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | — |
| `radio.unchecked.border.default` | color | `field.border.strong` | #6B6B6B | #8C8C8C | — |
| `radio.unchecked.border.hover` | color | `field.border.hover` | #2E2E2E | #C9C9C9 | — |
| `radio.unchecked.border.active` | color | `border.selected` | #1C42E8 | #758BEC | — |
| `radio.unchecked.border.disabled` | color | `field.border.disabled` | #B5B5B5 | #4A4A4A | — |
| `radio.unchecked.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado. |
| `radio.checked.bg.default` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `radio.checked.bg.hover` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `radio.checked.bg.active` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `radio.checked.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | — |
| `radio.checked.border.default` | color | `border.selected` | #1C42E8 | #758BEC | — |
| `radio.checked.border.hover` | color | `border.states.hover` | #1430A9 | #A1AFEF | — |
| `radio.checked.border.active` | color | `border.states.active` | #4866EA | #CAD2F3 | — |
| `radio.checked.border.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | — |
| `radio.checked.dot.default` | color | `border.selected` | #1C42E8 | #758BEC | — |
| `radio.checked.dot.hover` | color | `border.states.hover` | #1430A9 | #A1AFEF | — |
| `radio.checked.dot.active` | color | `border.states.active` | #4866EA | #CAD2F3 | — |
| `radio.checked.dot.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | — |
| `radio.checked.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | — |
| `radio.unchecked-invalid.bg.default` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `radio.unchecked-invalid.bg.hover` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `radio.unchecked-invalid.bg.active` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `radio.unchecked-invalid.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | — |
| `radio.unchecked-invalid.border.default` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `radio.unchecked-invalid.border.hover` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `radio.unchecked-invalid.border.active` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `radio.unchecked-invalid.border.disabled` | color | `field.border.disabled` | #B5B5B5 | #4A4A4A | — |
| `radio.unchecked-invalid.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | — |
| `radio.checked-invalid.bg.default` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `radio.checked-invalid.bg.hover` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `radio.checked-invalid.bg.active` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `radio.checked-invalid.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | — |
| `radio.checked-invalid.border.default` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `radio.checked-invalid.border.hover` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `radio.checked-invalid.border.active` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `radio.checked-invalid.border.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | — |
| `radio.checked-invalid.dot.default` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `radio.checked-invalid.dot.hover` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `radio.checked-invalid.dot.active` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `radio.checked-invalid.dot.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | — |
| `radio.checked-invalid.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | — |
| `radio.label.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `radio.label.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `radio.helper.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `radio.helper.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `radio.halo.bg.hover` | color | `surface.states.hover-subtle` | #CAD2F3 | #0B1542 | — |
| `radio.halo.bg.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | — |
| `radio.size.sm.box` | dimension | `spacing.12` | 12px | 12px | Diámetro del control. |
| `radio.size.sm.dot` | dimension | `spacing.6` | 6px | 6px | Diámetro del punto: la mitad del control. |
| `radio.size.sm.gap` | dimension | `spacing.6` | 6px | 6px | Separación entre el control y la etiqueta. El texto de ayuda se sangra box + gap. |
| `radio.size.sm.halo` | dimension | `spacing.20` | 20px | 20px | Diámetro del halo: sobresale del control menos que la separación hasta la etiqueta, para no pisarla (13/11/2026). |
| `radio.size.sm.font-size` | dimension | `font-size.body.md` | 14px | 14px | Etiqueta. |
| `radio.size.md.box` | dimension | `spacing.16` | 16px | 16px | — |
| `radio.size.md.dot` | dimension | `spacing.8` | 8px | 8px | — |
| `radio.size.md.gap` | dimension | `spacing.8` | 8px | 8px | — |
| `radio.size.md.halo` | dimension | `spacing.24` | 24px | 24px | — |
| `radio.size.md.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `radio.size.lg.box` | dimension | `spacing.20` | 20px | 20px | — |
| `radio.size.lg.dot` | dimension | `spacing.10` | 10px | 10px | — |
| `radio.size.lg.gap` | dimension | `spacing.8` | 8px | 8px | — |
| `radio.size.lg.halo` | dimension | `spacing.32` | 32px | 32px | — |
| `radio.size.lg.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `radio.helper-font-size` | dimension | `font-size.body.sm` | 12px | 12px | Texto de ayuda. |
| `radio.text-gap` | dimension | `spacing.2` | 2px | 2px | Separación entre la etiqueta y el texto de ayuda. |
| `radio.radius` | dimension | `rounded.full` | 999px | 999px | El control es un círculo. |
| `radio.border-width` | dimension | `border-width.2` | 2px | 2px | Grosor del contorno del control. |
| `radio.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `radio.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso de la etiqueta. En Book (font-weight.body) pintaba el 65 % de la tinta del original de producción; en SmBd, el 116 % (13/11/2026). |
| `radio.helper-font-weight` | fontWeight | `font-weight.body` | 400 | 400 | Peso del texto de ayuda. |
| `radio.line-height` | number | `line-height.body` | 1.5 | 1.5 | — |
| `radio.focus-ring.width` | dimension | `focus.width` | 2px | 2px | — |
| `radio.focus-ring.offset` | dimension | `focus.offset` | 2px | 2px | — |
| `radio.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | — |
| `radio.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | — |

#### Implementación en iOS

Estado en iOS según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| UIKit | beta | 0.2.0 | 13/11/2026 | UIControl propio, con el control y el punto dibujados con CAShapeLayer |
| SwiftUI | beta | 0.2.0 | 13/11/2026 | Vista propia del DS, con el control y el punto dibujados con Circle |

##### Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.value` | Propiedad `value` | Parámetro `value` (o `.tag`) |
| `data.label` | Propiedad `label` | Etiqueta de `DSRadio` |
| `data.helperText` | Propiedad `helperText` | Parámetro `helperText` |
| `config.size` | El `size` del `DSRadioGroup` | El `size` del `DSRadioGroup` |
| `state.checked` | Propiedad `isSelected`, que pone el grupo | Lo calcula el grupo: el `value` de la opción es el de `selection` |
| `state.invalid` | El `isInvalid` del `DSRadioGroup` | El `isInvalid` del `DSRadioGroup` |
| `state.disabled` | `isEnabled = false` (UIKit lo invierte) | `.disabled(true)` |
| `accessibility.label` | `accessibilityLabel` | `.accessibilityLabel` |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |

##### Área táctil y texto

- **Área táctil:** la fila entera, con 44 × 44 pt como mínimo. El control no crece: crece la fila, que mide lo que su área, con el control y la etiqueta centrados en ella.
- **Texto escalable:** Tipo dinámico, la etiqueta y el texto de ayuda escalan con el ajuste del sistema. La fila crece hacia abajo.

##### Reglas de la plataforma

- Solo dentro de un `DSRadioGroup`. Una opción no se agrupa ni se excluye por su cuenta: fuera el `groupID` de producción.
- Los colores salen de los tokens `radio.*`, como colores dinámicos que cambian con el tema: nunca un color suelto.
- El control y el punto son círculos dibujados (`CAShapeLayer` en UIKit, `Circle` en SwiftUI). No se usa un SF Symbol ni un icono de la librería.

#### Ejemplos de uso

##### UIKit · Básico

```
let home = DSRadio(value: "home", label: "Envío a domicilio")
home.helperText = "Llega en 3 a 5 días"
home.accessibilityIdentifier = "checkout-delivery-home"
```

##### SwiftUI · Básico

```
DSRadio("Envío a domicilio", value: "home", helperText: "Llega en 3 a 5 días")
    .accessibilityIdentifier("checkout-delivery-home")
```

##### SwiftUI · Deshabilitada

```
DSRadio("Envío exprés", value: "express")
    .disabled(true)
```

#### Traducción a Figma

Component set `.Radio`, en la página de `RadioGroup`: el punto delante lo saca del panel de recursos, porque no se usa suelto.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `checked` | variante | `false` · `true` | `state.checked` |
| `invalid` | variante | `false` · `true` | `state.invalid` |
| `state` | variante | los estados de la plataforma | interactions |
| `label` | texto | — | `data.label` |
| `showHelperText` | booleano | — | `data.helperText`: enseña `helper-text` |
| `helperText` | texto | — | `data.helperText` |

**Sin propiedad propia en Figma:**

- `state.disabled`: es el valor `disabled` de la variante `state`
- `data.value`: no tiene parte, no se pinta

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `radio`: 78 variables, una por token de «Tokens autorizados», más `radio/touch-target`, que no es token: su valor sale de `radio.ios.md`. Nunca a un semántico ni a un valor suelto.

#### Reglas: siempre y nunca

##### Siempre

- Dentro de un RadioGroup, siempre: el grupo guarda la opción elegida y avisa del cambio.
- La etiqueta dice la opción, sin punto final.
- Toda la fila se pulsa, no solo el control.
- El texto de ayuda de una opción dice lo que la distingue de las demás.

##### Nunca

- Un radio suelto, fuera de un RadioGroup.
- Su propio texto de error: el error es del grupo.
- Una etiqueta en negativo.
- disabled sin explicar en la pantalla por qué.

#### Decisiones

- 13/11/2026 · Sale del RadioButton v2.0.0 de producción. Se construye con el criterio del Checkbox, por decisión del responsable del sistema de diseño: los dos controles de formulario se ven y responden igual.
- 13/11/2026 · Es hijo del RadioGroup y no se usa suelto. En Figma, su máster lleva un punto delante (`.Radio`) para que no salga en el panel de recursos, como el `.RadioControl` de producción.
- 13/11/2026 · El control y el punto son formas del componente, no iconos. En producción eran los iconos `radio-button-checked` y `radio-button-unchecked`, como la casilla del Checkbox.
- 13/11/2026 · Elegida: contorno y punto del mismo color sobre el relleno de campo, como en producción. El punto mide la mitad del control (6, 8 y 10 px); para el de 10 nace el semántico `spacing.10`, sobre el primitivo `space.10`.
- 13/11/2026 · El halo sustituye al fondo de fila de producción (`#FAFBFC` con radio 8 en toda la opción): es el del Checkbox, y no pisa la etiqueta.
- 13/11/2026 · La etiqueta va en `font-weight.label` (600) y en `font-size.body.md`, `lg` y `lg`, como la del Checkbox. Producción: Poppins Regular a 14, 14 y 16 px.
- 13/11/2026 · Sin error propio: el texto de error es del grupo, y el radio solo cambia su contorno con `state.invalid`. En producción, cada opción ponía rojo su texto auxiliar y el control seguía azul.
- 13/11/2026 · El valor que identifica cada opción es `data.value`, obligatorio y sin `part`: no se pinta. No cabía en la norma, que definía `data` como lo que el componente muestra, y el responsable del sistema de diseño la amplió: `data` es lo que el componente muestra o lleva. Es el `value` de React Aria y de Chakra.
- 13/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 13/11/2026 · El Radio es parte del RadioGroup (`"partOf": "radio-group"`): no tiene página ni spec propias, y su guía no lleva Uso. Lo hacen así los sistemas que tienen grupo (Chakra, Radix, Spectrum, Fluent). Lo decidió el responsable del sistema de diseño.
- 16/12/2026 · **Sin elegir y pulsado, el contorno en `border.selected`** (CDS-T76). Desde el 15/12/2026, el cursor usa el gris de más contraste, el mismo que el pulsado, y la diferencia quedaba solo en el halo, que en Coppel Dark casi no se ve. Ahora el azul frente al gris del cursor da 1,94:1 en Coppel Light y 1,90:1 en Coppel Dark, y anuncia lo que va a pasar, como en el Checkbox, el Switch y el Tag. Contrato 0.3.2.

#### Preguntas abiertas

Ninguna.

#### Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta desde el RadioButton v2.0.0 de producción, con la API del contrato |
| 0.2.0 | 13/11/2026 | Beta | Parte del RadioGroup (`partOf`): sin página ni spec propias, su API va en las del grupo |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |

#### Contrato completo · JSON

Contenido íntegro de `componentes/radio/radio.contrato.json`, con SHA-1 `867eecd2ca409c69312cbd0c4b65687f8a719c3e`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "radio",
  "name": "Radio",
  "version": "0.3.2",
  "category": "inputs",
  "description": "Una opción de un RadioGroup, con su etiqueta y su texto de ayuda. Nunca se usa suelto: vive dentro de un grupo, que es quien guarda la opción elegida.",
  "partOf": "radio-group",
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
      "description": "La fila entera: control y etiqueta. Se pulsa en cualquier punto, no solo en el control."
    },
    {
      "name": "control",
      "kind": "control",
      "required": true,
      "description": "El círculo con contorno. Cambia con state.checked, state.invalid y state.disabled."
    },
    {
      "name": "dot",
      "kind": "indicator",
      "presentWhen": "state.checked",
      "description": "El punto dentro del círculo cuando la opción es la elegida. Lo dibuja el componente: no es un icono de la librería."
    },
    {
      "name": "label",
      "kind": "text",
      "required": true,
      "description": "El texto de la opción, a la derecha del control."
    },
    {
      "name": "helper-text",
      "kind": "text",
      "presentWhen": "data.helperText",
      "description": "Texto de apoyo de esta opción, debajo de su etiqueta y alineado con ella."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la opción para los tests (por ejemplo, checkout-delivery-home)."
  },
  "data": [
    {
      "name": "value",
      "type": "string",
      "required": true,
      "description": "El valor que identifica la opción dentro de su grupo («home»). No se pinta: es lo que recibe onValueChange del RadioGroup y lo que guarda su bindings.value."
    },
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "label",
      "description": "Texto de la opción, sin punto final («Envío a domicilio»)."
    },
    {
      "name": "helperText",
      "type": "string",
      "part": "helper-text",
      "description": "Texto de ayuda de esta opción: lo que la distingue de las demás («Llega en 3 a 5 días»)."
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "size",
      "type": "enum",
      "values": [
        "sm",
        "md",
        "lg"
      ],
      "default": "md",
      "part": "control",
      "tokens": [
        "radio.size.*"
      ],
      "description": "Tamaño del control y de la etiqueta. Lo fija el RadioGroup con su config.size: todas las opciones de un grupo miden lo mismo."
    }
  ],
  "state": [
    {
      "name": "checked",
      "type": "boolean",
      "default": false,
      "part": "control",
      "description": "Si es la opción elegida: su data.value es el bindings.value del RadioGroup. Lo pone el grupo: no se cambia opción por opción."
    },
    {
      "name": "invalid",
      "type": "boolean",
      "default": false,
      "part": "control",
      "description": "El control pasa a los tokens de error. Lo pone el RadioGroup con su state.invalid: el texto de error es del grupo."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "Esta opción no se puede elegir y el foco la salta. Debe explicarse por qué en la pantalla.",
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
        "description": "Nombre accesible cuando tiene que ser distinto de data.label."
      },
      {
        "name": "hint",
        "type": "string",
        "description": "Pista adicional que no está en la pantalla. Si hay helperText, ya se anuncia."
      }
    ]
  },
  "events": [],
  "constraints": [],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Dentro de un RadioGroup, siempre: el grupo guarda la opción elegida y avisa del cambio.",
      "La etiqueta dice la opción, sin punto final.",
      "Toda la fila se pulsa, no solo el control.",
      "El texto de ayuda de una opción dice lo que la distingue de las demás."
    ],
    "never": [
      "Un radio suelto, fuera de un RadioGroup.",
      "Su propio texto de error: el error es del grupo.",
      "Una etiqueta en negativo.",
      "disabled sin explicar en la pantalla por qué."
    ]
  }
}
```

## Variantes y jerarquías

El RadioGroup no tiene variantes. Cambian su orientación (`config.orientation`: `vertical` o `horizontal`), el tamaño de todos sus radios (`config.size`: `sm`, `md` y `lg`) y su situación (`bindings.value`, `state.invalid` y `state.disabled`).

```ejemplo
vertical: En columna
horizontal: En fila
```

En los ejemplos pintados de esta guía, la primera palabra es la situación del grupo (`vertical`, `horizontal` o `invalid`, en columna), no una variante.

| Tamaño | Control | Etiqueta | Cuándo |
|---|---|---|---|
| `sm` | `radio.size.sm.box` | `font-size.body.md` | Listas densas, como filtros. |
| `md` | `radio.size.md.box` | `font-size.body.lg` | Por defecto, en formularios. |
| `lg` | `radio.size.lg.box` | `font-size.body.lg` | Cuando la elección tiene que destacar, como el método de pago en móvil. |

| Orientación | Separación | Cuándo |
|---|---|---|
| `vertical` | `radio-group.gap.vertical` | Por defecto. Se leen de arriba abajo y caben etiquetas largas y textos de ayuda. |
| `horizontal` | `radio-group.gap.horizontal` | Dos o tres opciones de una o dos palabras, como «Sí» y «No». |

## Estados

```ejemplo
vertical: Con una elegida
invalid: Con error
vertical disabled: Deshabilitado
```

| Estado | Qué pasa |
|---|---|
| Sin elegir | `bindings.value` vacío: ninguna opción marcada. Es como empieza el grupo si quien lo usa no da un valor. |
| Con una elegida | `bindings.value` con el valor de una opción: esa opción, marcada. Al pulsar otra se emite `onValueChange` con su valor. |
| Error | `state.invalid`: todos los radios pasan a sus tokens de error y `data.errorText` sustituye al texto de ayuda. |
| Deshabilitado | `state.disabled`: todo el grupo en gris, sin interacciones ni `onValueChange`. Gana al error. Una opción sola se deshabilita con `state.disabled` del radio. |
| Hover, pulsado y foco | Son de cada opción: los describe la guía del radio. |

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `radio-group.legend.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `radio-group.legend.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `radio-group.helper.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `radio-group.helper.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `radio-group.error.text.default` | color | `text.states.error.deep` | #A1221A | #FFAFAA | El tono deep, como el del Checkbox. |
| `radio-group.gap.vertical` | dimension | `spacing.8` | 8px | 8px | Entre opciones en columna. |
| `radio-group.gap.horizontal` | dimension | `spacing.24` | 24px | 24px | Entre opciones en fila. |
| `radio-group.legend-gap` | dimension | `spacing.8` | 8px | 8px | De la leyenda a la primera opción. |
| `radio-group.text-gap` | dimension | `spacing.4` | 4px | 4px | De la última opción al texto de ayuda o de error. |
| `radio-group.legend-font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `radio-group.legend-font-weight` | fontWeight | `font-weight.label` | 600 | 600 | — |
| `radio-group.helper-font-size` | dimension | `font-size.body.sm` | 12px | 12px | — |
| `radio-group.helper-font-weight` | fontWeight | `font-weight.body` | 400 | 400 | — |
| `radio-group.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `radio-group.line-height` | number | `line-height.body` | 1.5 | 1.5 | — |

## Contenido

Guía de voz: contenido/mensajes-de-error.

## Accesibilidad

- Rol `radiogroup`, con la leyenda como nombre accesible, también con `config.labelHidden`. `accessibility.label` solo si tiene que ser distinto.
- Teclado: Tab entra en el grupo por la opción marcada, o por la primera si no hay ninguna, y Tab sale del grupo. Las flechas mueven el foco a la opción siguiente o anterior y la eligen (`navigate` y `select`), y saltan las deshabilitadas. Espacio elige la opción con foco si no está marcada.
- El texto de ayuda y el de error se anuncian con el grupo.
- El error no depende solo del color: `data.errorText` lo explica con palabras, y el contorno de error tiene 3:1 sobre las tres superficies, como el del Checkbox.
- No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

### En iOS

- **Nivel WCAG:** AA · **Rol:** `radiogroup`. UIKit y SwiftUI no tienen un rasgo de grupo de radios: el grupo es un contenedor de accesibilidad con la leyenda como etiqueta, y cada opción lleva `.isSelected` cuando es la elegida.

**VoiceOver**

- Lee la leyenda al entrar en el grupo, y cada opción con su etiqueta, su estado y su texto de ayuda.
- Doble toque elige la opción. Con teclado externo, las flechas pasan entre opciones y Espacio elige.
- Con `state.invalid`, se anuncia el error con `UIAccessibility.post(notification: .announcement, …)` cuando aparece, como en el Checkbox.

## Reglas: siempre y nunca

### Siempre

- Para elegir una sola opción entre varias excluyentes, dos como mínimo.
- Cada opción es un radio, y los radios solo viven dentro de un grupo.
- La leyenda dice qué se elige, y cada etiqueta dice una opción, sin punto final.
- En columna por defecto; en fila, solo pocas opciones de etiqueta corta.
- config.required con su data.errorText cuando hay que elegir para continuar.

### Nunca

- Un grupo con una sola opción: para una opción que se marca o no, un Checkbox.
- Para elegir varias opciones: eso son casillas.
- Para muchas opciones: eso es un desplegable.
- Opciones que necesitan un icono o una descripción para compararse: eso es una SelectionCard.
- El color como única señal del error: data.errorText lo dice con palabras.
- disabled sin explicar en la pantalla por qué.
- Para elegir la talla, el color o el modelo de un producto antes de comprarlo: eso es un VariantSelector.
- Para dos a cinco opciones cortas y homogéneas que se ven todas a la vez, fuera de un formulario: eso es un SegmentedButton. El RadioGroup sigue para opciones largas, con descripción o dentro de un formulario.

## Implementación por plataforma

### iOS

Estado en iOS según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| UIKit | beta | 0.1.0 | 13/11/2026 | UIControl propio que contiene un DSRadio por opción en un UIStackView |
| SwiftUI | beta | 0.1.0 | 13/11/2026 | Vista propia del DS con un Binding al valor elegido y un DSRadio por opción |

#### Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.label` | Propiedad `label` | Parámetro `label` |
| `data.helperText` | Propiedad `helperText` | Parámetro `helperText` |
| `data.errorText` | Propiedad `errorText` | Parámetro `errorText` |
| `bindings.value` | Propiedad `value`, con `sendActions(for: .valueChanged)` | `selection: Binding<String?>` |
| `config.size` | Propiedad `size`, que se pasa a cada `DSRadio` | Parámetro `size` |
| `config.orientation` | Propiedad `axis` del `UIStackView` | Parámetro `orientation`: `VStack` o `HStack` |
| `config.labelHidden` | Propiedad `labelHidden`: la leyenda pasa a `accessibilityLabel` | `.labelsHidden()` |
| `config.required` | Propiedad `isRequired` (por confirmar) | Parámetro `isRequired` (por confirmar) |
| `state.invalid` | Propiedad `isInvalid` | Parámetro `isInvalid` |
| `state.disabled` | `isEnabled = false` (UIKit lo invierte) | `.disabled(true)` |
| `accessibility.label` | `accessibilityLabel` | `.accessibilityLabel` |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |
| `events.onValueChange` | `addTarget(_:action:for: .valueChanged)` | El `Binding` de `selection`, o `.onChange(of:)` |

#### Área táctil y texto

- **Área táctil:** cada opción, la fila entera, con 44 × 44 pt como mínimo. El control no crece: crece la fila, que mide lo que su área. En columna, las opciones se apilan sin hueco: la separación la da el área, y `radio-group.gap.vertical` no se aplica. Así el área de una opción no pisa la de la siguiente.
- **Texto escalable:** Tipo dinámico, la leyenda, las etiquetas y los textos escalan con el ajuste del sistema. Las filas crecen hacia abajo.

#### Reglas de la plataforma

- Los colores salen de los tokens `radio-group.*` y `radio.*`, como colores dinámicos que cambian con el tema: nunca un color suelto.
- La exclusión es del grupo: al elegir una opción, el grupo cambia `value` y cada `DSRadio` se redibuja. Una opción nunca desmarca a otra por su cuenta: es el `groupID` de producción, que se retira.
- La separación entre opciones es `radio-group.gap.vertical` o `radio-group.gap.horizontal`, el `spacing` del `UIStackView`, del `VStack` o del `HStack`.
- iOS no tiene un grupo de radios del sistema: el `Picker` con estilo de radios solo existe en macOS.

## Ejemplos de uso

#### UIKit · Básico

```
let delivery = DSRadioGroup(label: "Forma de entrega")
delivery.addOption(DSRadio(value: "home", label: "Envío a domicilio"))
delivery.addOption(DSRadio(value: "store", label: "Recoger en tienda"))
delivery.accessibilityIdentifier = "checkout-delivery"
delivery.addTarget(self, action: #selector(deliveryChanged), for: .valueChanged)
```

#### SwiftUI · Básico

```
@State private var delivery: String? = nil

DSRadioGroup("Forma de entrega", selection: $delivery) {
    DSRadio("Envío a domicilio", value: "home")
    DSRadio("Recoger en tienda", value: "store")
}
.accessibilityIdentifier("checkout-delivery")
```

#### SwiftUI · Estados

```
DSRadioGroup("Forma de entrega", selection: $delivery, isInvalid: true, errorText: "Elige una forma de entrega") { … }
DSRadioGroup("Forma de entrega", selection: $delivery) { … }
    .disabled(true)
```

## Traducción a Figma

Component set `RadioGroup`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `orientation` | variante | `vertical` · `horizontal` | `config.orientation` |
| `value` | variante | valores de ejemplo | `bindings.value` |
| `invalid` | variante | `false` · `true` | `state.invalid` |
| `disabled` | variante | `false` · `true` | `state.disabled` |
| `showLabel` | booleano | invertido | `config.labelHidden` |
| `label` | texto | — | `data.label` |
| `showHelperText` | booleano | — | `data.helperText`: enseña `helper-text` |
| `helperText` | texto | — | `data.helperText` |
| `errorText` | texto | — | `data.errorText` |

**Sin propiedad propia en Figma:**

- `config.required`: no tiene parte, no cambia el dibujo

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `radio-group`: 15 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 13/11/2026 · Sale del RadioButton y del RadioGroup v2.0.0 de producción («DD - Comp. Centrales y Transversales - Web Coppel.com»), que se toman como punto de partida y no como referencia de calidad, como el Checkbox.
- 13/11/2026 · Dos componentes: el RadioGroup, que es el que se usa, y el radio, su hijo. El radio no sirve suelto: se usa para elegir una entre varias, y la opción elegida es un valor del grupo. Pero cada opción tiene su etiqueta, su ayuda y su deshabilitado, y en código es una pieza propia (`RadioGroup.Item` en Chakra, `RadioButton` en Compose): sin contrato, sus propiedades no tendrían sitio. Lo decidió el responsable del sistema de diseño.
- 13/11/2026 · Fuera la dirección `onlyOne` de producción, un grupo con un solo radio: una opción única no se puede desmarcar, y para eso está el Checkbox.
- 13/11/2026 · La opción elegida es `bindings.value`, del grupo, con `onValueChange`: la persona la cambia y quien usa el grupo la guarda. Su valor es el `data.value` de un radio, y cada radio solo dice si es el elegido (`state.checked`).
- 13/11/2026 · El error es del grupo: un `data.errorText` debajo de las opciones, y todos los radios con el contorno de error. En producción solo se ponía rojo el texto auxiliar de cada opción y el control seguía azul.
- 13/11/2026 · Fuera el estado Success de producción, como en el Checkbox: una opción elegida no necesita un «correcto».
- 13/11/2026 · El grupo lleva leyenda (`data.label`, obligatoria): el grupo de producción no tenía, y sin ella el lector de pantalla no sabe qué se elige. Va en el peso de las etiquetas (`font-weight.label`) y en `font-size.body.lg`.
- 13/11/2026 · `direction` (`row` y `column`) pasa a `config.orientation` (`horizontal` y `vertical`), el nombre de Chakra, React Aria y WAI-ARIA. En columna por defecto: producción lo tenía en fila.
- 13/11/2026 · El tamaño por defecto es `md`, como en el Checkbox; en producción era `sm`.
- 13/11/2026 · Las separaciones dejan sitio al halo de cada radio: 8 px en columna y 24 en fila (`radio-group.gap.*`). En producción, 4 px más 4 de relleno por lado en cada opción.
- 13/11/2026 · En las apps, cada opción mide lo que su área táctil y, en columna, las opciones se apilan sin hueco. Con la fila más baja que el área y `radio-group.gap.vertical` entre opciones, el área de una entraba en la siguiente. Lo decidió el responsable del sistema de diseño. Web no cambia.
- 13/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 17/11/2026 · **El nombre del evento.** `onValueChange` es el nombre común en el contrato, como en React Aria y Radix; cada plataforma lo traduce en su documento (el mismo que el CheckboxGroup y el TextField).
- 17/11/2026 · **Hasta seis opciones.** Con siete o más, un Select: una lista de radios más larga obliga a desplazarse para compararlas.
- 18/11/2026 · **Las opciones que se comparan por su icono o su descripción son una SelectionCard**, y el caso de planes y coberturas pasa a ella: el RadioGroup queda para opciones que se entienden por su etiqueta, con una ayuda corta si hace falta (CDS-T46; contrastado con Carbon, GOV.UK y WCAG 1.3.1).
- 23/11/2026 · **Cuándo va el VariantSelector** (CDS-T56, propuesta de /dsdd): la talla, el color o el modelo de un producto antes de comprarlo se eligen con un VariantSelector, no con un RadioGroup. Va en «Cuándo no usarlo» y en `rules.never`. Contrato 0.2.3.
- 13/12/2026 · **La frontera con el SegmentedButton** (CDS-T126; frontera decidida por el responsable del DSDD el 13/12/2026, como la de Lyft): de dos a cinco opciones cortas y homogéneas, todas a la vista y fuera de un formulario, se eligen con un SegmentedButton; el RadioGroup sigue para opciones largas, con descripción o dentro de un formulario. Va en «Cuándo no usarlo» y en `rules.never`. Contrato 0.2.4.

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta desde el RadioGroup v2.0.0 de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 13/12/2026 | Beta | La frontera con el SegmentedButton en «Cuándo no usarlo» y el contrato 0.2.4 (CDS-T126). Sin cambios en esta plataforma |

## Contrato completo · JSON

Contenido íntegro de `componentes/radio-group/radio-group.contrato.json`, con SHA-1 `0d2732df6cb62f3df1a9ac17c01b68c6a1aa3589`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "radio-group",
  "name": "RadioGroup",
  "version": "0.2.4",
  "category": "inputs",
  "description": "Permite elegir una sola opción entre varias excluyentes, con su leyenda, su texto de ayuda y su error. Cada opción es un radio.",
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
      "description": "La pregunta o el nombre del grupo, encima de las opciones. Con config.labelHidden no se ve, pero sigue siendo el nombre accesible del grupo."
    },
    {
      "name": "options",
      "kind": "slot",
      "required": true,
      "description": "Los radios, dos como mínimo, en columna o en fila según config.orientation. Solo uno puede estar marcado."
    },
    {
      "name": "helper-text",
      "kind": "text",
      "presentWhen": "data.helperText",
      "description": "Texto de apoyo de todo el grupo, debajo de las opciones."
    },
    {
      "name": "error-text",
      "kind": "text",
      "presentWhen": "state.invalid",
      "description": "Qué falta o qué está mal, en el lugar del texto de ayuda. Es del grupo, no de cada opción."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador del grupo para los tests (por ejemplo, checkout-delivery)."
  },
  "data": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "legend",
      "description": "La pregunta o el nombre del grupo («Forma de entrega»), sin punto final."
    },
    {
      "name": "helperText",
      "type": "string",
      "part": "helper-text",
      "description": "Texto de ayuda del grupo: amplía la leyenda cuando hace falta."
    },
    {
      "name": "errorText",
      "type": "string",
      "part": "error-text",
      "description": "Qué tiene que hacer la persona para corregir el error. Sustituye a helperText mientras state.invalid es true."
    }
  ],
  "bindings": [
    {
      "name": "value",
      "type": "string",
      "changeEvent": "onValueChange",
      "part": "options",
      "description": "El data.value de la opción elegida. La persona la cambia al pulsar un radio o al moverse con las flechas: se emite onValueChange con el valor nuevo, y quien usa el componente lo guarda. Sin valor, el grupo empieza sin ninguna marcada."
    }
  ],
  "config": [
    {
      "name": "size",
      "type": "enum",
      "values": [
        "sm",
        "md",
        "lg"
      ],
      "default": "md",
      "part": "options",
      "tokens": [
        "radio.size.*"
      ],
      "description": "Tamaño de todos los radios del grupo y de sus etiquetas. Las medidas salen de los tokens radio.size.*."
    },
    {
      "name": "orientation",
      "type": "enum",
      "values": [
        "vertical",
        "horizontal"
      ],
      "default": "vertical",
      "part": "options",
      "tokens": [
        "radio-group.gap.*"
      ],
      "description": "Opciones en columna o en fila. En fila solo caben pocas opciones de etiqueta corta."
    },
    {
      "name": "labelHidden",
      "type": "boolean",
      "default": false,
      "part": "legend",
      "description": "Oculta la leyenda. data.label sigue siendo obligatoria y pasa a ser solo el nombre accesible del grupo."
    },
    {
      "name": "required",
      "type": "boolean",
      "default": false,
      "description": "Hay que elegir una opción para continuar. La comprobación la describe validation."
    }
  ],
  "state": [
    {
      "name": "invalid",
      "type": "boolean",
      "default": false,
      "part": "options",
      "description": "Hay un error: todos los radios pasan a los tokens de error y data.errorText sustituye al texto de ayuda."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "No se puede cambiar ninguna opción. Debe explicarse por qué en la pantalla. Para deshabilitar una sola opción, state.disabled del radio.",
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
        "description": "Nombre accesible del grupo cuando tiene que ser distinto de data.label."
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
      "description": "Se emite al elegir otra opción, con su data.value. Es el aviso de cambio de bindings.value. No se emite con disabled ni al pulsar la opción que ya estaba marcada."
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
      "message": "Un error necesita su texto: data.errorText dice qué hacer."
    },
    {
      "when": {
        "config.required": true
      },
      "require": {
        "present": "data.errorText"
      },
      "severity": "warning",
      "message": "Un grupo obligatorio necesita el texto que se enseña si no se elige ninguna opción."
    }
  ],
  "content": {
    "guideline": "contenido/mensajes-de-error"
  },
  "rules": {
    "always": [
      "Para elegir una sola opción entre varias excluyentes, dos como mínimo.",
      "Cada opción es un radio, y los radios solo viven dentro de un grupo.",
      "La leyenda dice qué se elige, y cada etiqueta dice una opción, sin punto final.",
      "En columna por defecto; en fila, solo pocas opciones de etiqueta corta.",
      "config.required con su data.errorText cuando hay que elegir para continuar."
    ],
    "never": [
      "Un grupo con una sola opción: para una opción que se marca o no, un Checkbox.",
      "Para elegir varias opciones: eso son casillas.",
      "Para muchas opciones: eso es un desplegable.",
      "Opciones que necesitan un icono o una descripción para compararse: eso es una SelectionCard.",
      "El color como única señal del error: data.errorText lo dice con palabras.",
      "disabled sin explicar en la pantalla por qué.",
      "Para elegir la talla, el color o el modelo de un producto antes de comprarlo: eso es un VariantSelector.",
      "Para dos a cinco opciones cortas y homogéneas que se ven todas a la vez, fuera de un formulario: eso es un SegmentedButton. El RadioGroup sigue para opciones largas, con descripción o dentro de un formulario."
    ]
  }
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/radio-group/radio-group.contrato.json` | `0d2732df6cb62f3df1a9ac17c01b68c6a1aa3589` |
| `componentes/radio-group/radio-group.guia.md` | `f92210351d919e9f4a03a645e7412a6aedb0e171` |
| `componentes/radio-group/radio-group.ios.md` | `8d084fce7772b18c9a148b2774234c5277c85703` |
| `tokens/componentes/radio-group.tokens.json` | `c02fdbac07ac9e0ef54103b0b3ada5c22c420990` |
| `componentes/radio/radio.contrato.json` | `867eecd2ca409c69312cbd0c4b65687f8a719c3e` |
| `componentes/radio/radio.guia.md` | `1b9c5132381d386586381bc0d9c553949f448a8d` |
| `componentes/radio/radio.ios.md` | `142508e93b8b61cc02a88f5ef800154f15d4068f` |
| `tokens/componentes/radio.tokens.json` | `8737313461cc806dad9926b19dc7ba2f73661333` |
