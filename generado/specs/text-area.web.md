# TextArea · Web

**Versión del contrato:** 0.2.2 · **Categoría:** inputs · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Campo de varias líneas para escribir un texto libre, como un comentario o unas indicaciones de entrega, con su etiqueta encima, su texto de ayuda, su error y su contador.

> **Borrador.** Es una propuesta de /dsdd. No reproduce el campo de varias líneas de producción: es la mejor versión que se puede construir con los semánticos actuales, con la misma anatomía de campo que el TextField. Los casos que tiene que cubrir salen de la página Textarea de Web y de la documentación de TextField de Android e iOS. Los nombres nativos marcados «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El TextArea sirve para escribir un texto libre en varias líneas: un comentario, una reseña, unas indicaciones de entrega o el motivo de una devolución. La etiqueta va encima de la caja; debajo van el texto de ayuda o el de error, y el contador.

```ejemplo
filled required helper counter: Indicaciones de entrega
```

Para un dato de una línea, como un nombre o un correo, está el TextField. Comparten la etiqueta, la marca de obligatorio, la caja, el texto de ayuda, el texto de error, el contador y los tokens `field.*`. La diferencia es que el TextArea tiene filas: se ve con `config.rows`, crece al escribir hasta `config.maxRows` y después se desplaza por dentro.

Esta spec se genera desde `componentes/text-area/text-area.contrato.json`, `componentes/text-area/text-area.guia.md`, `componentes/text-area/text-area.web.md`, `tokens/componentes/text-area.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- Indicaciones de entrega en el pago: «Casa azul, junto a la farmacia».
- Comentarios y reseñas de un producto, con `config.maxLength` y el contador.
- El motivo de una devolución o de una queja, con `config.minLength` para que no llegue vacío de contenido.
- Mostrar un texto largo que no se puede cambiar pero sí copiar, como una nota del pedido: `state.readOnly`.

En un formulario va en la misma columna que los TextField, con el mismo `config.size`.

### Cuándo usarlo

```ejemplo
filled helper counter: Comentarios
```

- La etiqueta encima de la caja, siempre visible: corta, con mayúscula inicial y sin punto final.
- `config.maxLength` con `config.showCounter` cuando el texto tiene un límite, para que la persona vea cuánto le queda.
- `config.rows` según lo que se espera escribir: 3 para unas indicaciones, más para un comentario.
- El error se enseña al salir del campo y dice cómo corregirlo, en `data.errorText`.
- El mismo `config.size` que el resto de campos del formulario.

### Cuándo no usarlo

```ejemplo
empty: Correo electrónico
```

- Un dato de una sola línea, como un nombre o un correo: eso es un TextField.
- Una caja que la persona tiene que redimensionar a mano: crece sola hasta `config.maxRows`.
- El placeholder como etiqueta o como única instrucción: desaparece al escribir.
- El color como única señal del error: `data.errorText` lo dice con palabras y lleva su icono.
- `disabled` para enseñar un texto que no se puede cambiar: eso es `readOnly`.

## Anatomía

```ejemplo
filled required helper counter: Indicaciones de entrega
```

1. **Etiqueta** (`label`): `data.label`, encima de la caja, en `text-area.label.text` y en seminegrita (`text-area.label-font-weight`).
2. **Marca de obligatorio** (`required-indicator`): el asterisco, pegado a la última palabra de la etiqueta, con `config.required`.
3. **Caja** (`box`): el rectángulo con `text-area.box.bg`, `text-area.box.border`, `text-area.box.border-width` y `text-area.radius`. Mide `config.rows` filas y crece hasta `config.maxRows`; después aparece la barra de desplazamiento (`text-area.scroll.thumb`).
4. **Valor** (`value`): `bindings.value`, en varias líneas, o `data.placeholder` cuando está vacío.
5. **Texto de ayuda** (`helper-text`): `data.helperText`, debajo de la caja.
6. **Texto de error** (`error-text`): `data.errorText` con el icono de error delante, en `text-area.error.*`. Con `state.invalid`, ocupa el lugar del texto de ayuda.
7. **Contador** (`counter`): «120/500» debajo de la caja, a la derecha, con `config.showCounter` y `config.maxLength`.

**Otros tokens del componente.** Tipografía: `text-area.label-font-size`, `text-area.helper-font-size`, `text-area.font-family`, `text-area.font-weight`. Movimiento: `text-area.transition-duration`, `text-area.transition-easing`. Medidas: `text-area.label-gap`, `text-area.helper-gap`. Color: `text-area.helper.text.default`, `text-area.helper.text.disabled`, `text-area.helper-icon`. Qué pinta cada uno lo dice su descripción en `text-area.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `label` | text | Siempre | No | El nombre del dato, encima de la caja y siempre visible. Es el nombre accesible del campo. |
| `required-indicator` | indicator | Con `config.required` | No | El asterisco detrás de la etiqueta. No es la única señal: el campo se anuncia como obligatorio. |
| `box` | control | Siempre | Sí | El rectángulo con borde donde se escribe. Mide config.rows filas, crece hasta config.maxRows y después se desplaza por dentro. Se pulsa en cualquier punto y pone el foco en el texto. |
| `value` | text | Siempre | No | Lo que escribe la persona (bindings.value), en varias líneas, o el placeholder si está vacío. |
| `helper-text` | text | Con `data.helperText` | No | Texto de apoyo debajo de la caja: qué escribir o para qué se pide. |
| `error-text` | text | Con `state.invalid` | No | Qué falta o qué está mal, con el icono de error delante, en el lugar del texto de ayuda. |
| `counter` | text | Con `config.showCounter` | No | Caracteres escritos y máximo («120/500»), debajo de la caja a la derecha. Necesita config.maxLength. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, checkout-delivery-notes).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | Sí | `label` | — | El nombre del dato, corto (hasta tres palabras), con mayúscula inicial y tildes, sin punto final, signos de exclamación o interrogación ni emojis («Indicaciones de entrega»). Como mucho, 3 palabras. |
| `placeholder` | string | — | — | No | `value` | — | Un ejemplo de lo que se espera («Casa azul, junto a la farmacia»). Nunca sustituye a la etiqueta ni a la ayuda: desaparece al escribir. |
| `helperText` | string | — | — | No | `helper-text` | — | Texto de ayuda: qué escribir o para qué se pide. |
| `errorText` | string | — | — | No | `error-text` | — | Qué tiene que hacer la persona para corregir el error («Cuéntanos qué pasó, con al menos 10 caracteres»). Sustituye a helperText mientras state.invalid es true. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `value` | string | `` | `onValueChange` | `value` | El texto del campo, con sus saltos de línea. La persona lo cambia al escribir o al pegar: se emite onValueChange con el texto nuevo, y quien usa el componente lo guarda. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `box` | `text-area.size.*` | Tamaño del texto y del relleno de la caja, de los tokens text-area.size.\*: sm para tablas y paneles densos en web, md por defecto en web y lg en las apps. El mismo que el del TextField al que acompaña. |
| `rows` | number | — | `3` | No | `box` | — | Filas que se ven con el campo vacío. Es el alto mínimo de la caja. |
| `maxRows` | number | — | `6` | No | `box` | — | Filas hasta las que crece la caja al escribir. A partir de ahí no crece más y el texto se desplaza por dentro. |
| `showCounter` | boolean | — | `false` | No | `counter` | — | Enseña el contador «escritos/máximo». Solo con config.maxLength. |
| `required` | boolean | — | `false` | No | `required-indicator` | — | Hay que rellenarlo para continuar. Pinta el asterisco y anuncia el campo como obligatorio; la comprobación la describe validation. |
| `minLength` | number | — | — | No | — | — | Mínimo de caracteres. Lo comprueba validation al salir del campo. |
| `maxLength` | number | — | — | No | — | — | Máximo de caracteres. El campo no deja escribir más, así que no es una comprobación de validation: nunca se pasa. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `invalid` | boolean | — | `false` | No | `box` | — | Hay un error: la caja pasa al borde de error y data.errorText sustituye al texto de ayuda. |
| `readOnly` | boolean | — | `false` | No | `box` | — | Se ve y se puede seleccionar y copiar, pero no cambiar. Recibe el foco, a diferencia de disabled. Anula: `events.onValueChange`, `state.invalid`. |
| `disabled` | boolean | — | `false` | No | — | — | No se puede usar ni enfocar. Debe explicarse por qué en la pantalla. Anula: `interactions`, `events.onValueChange`, `state.invalid`, `state.readOnly`. |

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `box` | `hover` · `focus` |

### accessibility · lo que se anuncia

Rol `textbox` · teclado: `activate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `hint` | string | — | — | No | — | — | Pista adicional que no está en la pantalla. Si hay helperText o errorText, ya se anuncian. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onValueChange` | event · lleva `string` | — | — | No | — | — | Se emite con cada cambio del texto. Es el aviso de cambio de bindings.value. No se emite con disabled ni con readOnly. |

### validation · cómo se valida

Comprueba `required` · `minLength`. Enseña el error al `blur`, activa `state.invalid` y lo explica con `data.errorText`.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `state.invalid` = `true` | que esté `data.errorText` | error | Un error necesita su texto: data.errorText dice qué hacer. |
| `config.showCounter` = `true` | que esté `config.maxLength` | error | El contador necesita un máximo: config.maxLength. |
| `config.required` = `true` | que esté `data.errorText` | warning | Un campo obligatorio necesita el texto que se enseña si se deja vacío. |

## Variantes y jerarquías

```ejemplo
filled sm: Pequeño
filled md: Mediano
filled lg: Grande
```

El TextArea no tiene variantes de jerarquía. Cambian el tamaño (`config.size`) y las filas (`config.rows` y `config.maxRows`).

| Tamaño | Texto escrito | Relleno | Cuándo |
|---|---|---|---|
| `sm` | `font-size.body.md` | `text-area.size.sm.padding-vertical` y `text-area.size.sm.padding-horizontal` | Paneles densos en web |
| `md` | `font-size.body.lg` | `text-area.size.md.padding-vertical` y `text-area.size.md.padding-horizontal` | Por defecto en web |
| `lg` | `font-size.body.lg` | `text-area.size.lg.padding-vertical` y `text-area.size.lg.padding-horizontal` | Apps, y formularios destacados en web |

El alto de la caja es `config.rows` por el interlineado del texto (`text-area.line-height`), más el relleno vertical arriba y abajo. No hay un token de alto: depende de las filas.

## Estados

```ejemplo
empty helper counter: Vacío
filled helper counter: Con valor
empty hover helper: Con el cursor
filled focus helper counter: Con foco
invalid counter: Con error
read-only helper: Solo lectura
filled disabled helper: Deshabilitado
```

| Estado | Qué pasa |
|---|---|
| Reposo | Borde de 1 px en `text-area.box.border.default`, con al menos 3:1 sobre la superficie. Si está vacío, se ve el placeholder en `text-area.value.text.placeholder`. |
| Hover | El borde oscurece a `text-area.box.border.hover`. Solo con cursor. |
| Foco | El borde pasa a 2 px y a `text-area.box.border.focus`. Cambian a la vez el grosor y el color. Llega por cualquier medio (`focus`), también al tocarlo. |
| Con valor | El texto en `text-area.value.text.default`, en las líneas que haga falta hasta `config.maxRows`. |
| Error | `state.invalid`: borde de 2 px en `text-area.box.border.invalid` y `data.errorText` con su icono en lugar de la ayuda. Lo activa `validation` al salir del campo, o lo declara quien usa el componente. |
| Solo lectura | `state.readOnly`: caja en `text-area.box.bg.read-only`, el placeholder, si está vacío, en `text-area.value.text.placeholder-read-only`, y el mismo borde que el reposo, que da 3:1. Se puede enfocar, seleccionar y copiar, pero no escribir; sin hover y sin error. |
| Deshabilitado | `state.disabled`: gris, sin interacciones ni `onValueChange`. Gana a todos los demás estados. |

### En Web

`:hover`, `:focus` y los atributos `data-invalid`, `data-readonly` y `data-disabled` de Chakra cambian los tokens `text-area.box.*`.

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `text-area.box.bg.default` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `text-area.box.bg.hover` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `text-area.box.bg.focus` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `text-area.box.bg.read-only` | color | `surface.background.subtle` | #E3E3E3 | #1A1A1A | — |
| `text-area.box.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | — |
| `text-area.box.border.default` | color | `field.border.strong` | #6B6B6B | #8C8C8C | 3:1 sobre las tres superficies en los dos temas (WCAG 1.4.11): field.border.default no llega. |
| `text-area.box.border.hover` | color | `field.border.hover` | #2E2E2E | #C9C9C9 | — |
| `text-area.box.border.focus` | color | `field.border.focus` | #1C42E8 | #758BEC | — |
| `text-area.box.border.invalid` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `text-area.box.border.read-only` | color | `field.border.strong` | #6B6B6B | #8C8C8C | El mismo que el reposo: 3:1 sobre las superficies (WCAG 1.4.11), porque el solo lectura recibe el foco. Se distingue por el fondo y porque no deja escribir. |
| `text-area.box.border.disabled` | color | `field.border.disabled` | #B5B5B5 | #4A4A4A | — |
| `text-area.box.border-width.default` | dimension | `border-width.1` | 1px | 1px | — |
| `text-area.box.border-width.focus` | dimension | `border-width.2` | 2px | 2px | Con foco y con error: el grosor y el color cambian a la vez, así que el foco no depende solo del color. |
| `text-area.value.text.default` | color | `field.text.default` | #081754 | #E3E3E3 | — |
| `text-area.value.text.placeholder` | color | `field.text.placeholder` | #6B6B6B | #A0A0A0 | — |
| `text-area.value.text.placeholder-read-only` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | El placeholder de un campo vacío de solo lectura, sobre box.bg.read-only: 6,91:1 en Coppel Light y 8,49:1 en Coppel Dark. Con field.text.placeholder se quedaba en 4,15:1 en Light. |
| `text-area.value.text.disabled` | color | `field.text.disabled` | #8C8C8C | #6B6B6B | — |
| `text-area.label.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `text-area.label.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `text-area.helper.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `text-area.helper.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `text-area.error.text` | color | `text.states.error.deep` | #A1221A | #FFAFAA | — |
| `text-area.error.icon` | color | `icon.states.error.deep` | #A1221A | #FFAFAA | — |
| `text-area.scroll.thumb` | color | `field.border.strong` | #6B6B6B | #8C8C8C | El mismo gris que el borde: 3:1 sobre la caja. |
| `text-area.size.sm.padding-horizontal` | dimension | `spacing.8` | 8px | 8px | — |
| `text-area.size.sm.padding-vertical` | dimension | `spacing.6` | 6px | 6px | Arriba y abajo del texto. |
| `text-area.size.sm.font-size` | dimension | `font-size.body.md` | 14px | 14px | Texto escrito. |
| `text-area.size.md.padding-horizontal` | dimension | `spacing.12` | 12px | 12px | — |
| `text-area.size.md.padding-vertical` | dimension | `spacing.8` | 8px | 8px | — |
| `text-area.size.md.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `text-area.size.lg.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | — |
| `text-area.size.lg.padding-vertical` | dimension | `spacing.12` | 12px | 12px | — |
| `text-area.size.lg.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `text-area.radius` | dimension | `rounded.sm` | 8px | 8px | Radio de la caja, el mismo en los tres tamaños. |
| `text-area.label-gap` | dimension | `spacing.6` | 6px | 6px | Entre la etiqueta y la caja. |
| `text-area.helper-gap` | dimension | `spacing.4` | 4px | 4px | Entre la caja y el texto de ayuda, de error o el contador. |
| `text-area.label-font-size` | dimension | `font-size.label.md` | 14px | 14px | Etiqueta, en los tres tamaños. |
| `text-area.helper-font-size` | dimension | `font-size.body.sm` | 12px | 12px | Texto de ayuda, de error y contador. |
| `text-area.helper-icon` | dimension | `size.icon.sm` | 16px | 16px | Icono del texto de error. |
| `text-area.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `text-area.label-font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Etiqueta en seminegrita: se distingue del valor sin depender del color. |
| `text-area.font-weight` | fontWeight | `font-weight.body` | 400 | 400 | Valor, ayuda, error y contador. |
| `text-area.line-height` | number | `line-height.body` | 1.5 | 1.5 | — |
| `text-area.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | — |
| `text-area.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | — |

## Contenido

Guía de voz: contenido/mensajes-de-error. Límites: `label`, como mucho 3 palabras.

## Accesibilidad

- El rol es `textbox`, multilínea. El nombre accesible es `data.label`, que siempre está en pantalla.
- El texto de ayuda, el de error y el contador se anuncian después del nombre. El error se anuncia también al aparecer.
- `config.required` anuncia el campo como obligatorio. El asterisco no es la única señal.
- Intro escribe un salto de línea: no envía el formulario. Tab sale del campo.
- El borde de reposo, el de solo lectura, el de foco y el de error dan al menos 3:1 sobre las tres superficies en Coppel Light y Coppel Dark (WCAG 1.4.11), con los mismos `field.*` que el TextField. El texto, el placeholder, la ayuda y el error dan 4,5:1.
- Crecer solo evita el asa de redimensionar, que es pequeña, no tiene equivalente táctil y no se alcanza con el teclado.
- Lo comprobado: el contraste de los textos, con `validar.mjs`. No se ha probado con lector de pantalla ni en un dispositivo, así que esta guía no lo certifica.

### En Web

- **Nivel WCAG:** AA · **Rol:** `textbox` multilínea (el del `textarea` nativo, `aria-multiline`)

**Interacción con teclado**

- Tab llega al campo y sale de él; Intro escribe un salto de línea.

**Lector de pantalla**

- Lee la etiqueta, «obligatorio» si lo es, el valor y la ayuda, el error o el contador, por `aria-describedby`.
- El texto de error se anuncia al aparecer.

## Reglas: siempre y nunca

### Siempre

- La etiqueta encima de la caja, siempre visible: corta, con mayúscula inicial y sin punto final.
- config.maxLength con config.showCounter cuando el texto tiene un límite, para que la persona vea cuánto le queda.
- config.rows según lo que se espera escribir: 3 para unas indicaciones, más para un comentario.
- El error se enseña al salir del campo y dice cómo corregirlo, en data.errorText.
- El mismo config.size que el resto de campos del formulario.

### Nunca

- Un dato de una sola línea, como un nombre o un correo: eso es un TextField.
- Una caja que la persona tiene que redimensionar a mano: crece sola hasta config.maxRows.
- El placeholder como etiqueta o como única instrucción: desaparece al escribir.
- El color como única señal del error: data.errorText lo dice con palabras y lleva su icono.
- disabled para enseñar un texto que no se puede cambiar: eso es readOnly.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.3.0 | 12/12/2026 | Field de Chakra UI v3 con Textarea y autoresize, envuelto en DsTextArea con una receta propia del DS |

#### Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en el `textarea` |
| `data.label` | `Field.Label` |
| `data.placeholder` | `placeholder` |
| `data.helperText` | `Field.HelperText` |
| `data.errorText` | `Field.ErrorText`, con el icono de error delante |
| `bindings.value` | `value` |
| `config.size` | `size` (receta del DS) |
| `config.rows` · `config.maxRows` | Atributo `rows` nativo (autoresize observa sus cambios para fijar el alto mínimo); CSS `max-height` calculado con `--ta-max-rows` × `1lh` + `2 × padding-vertical` del tamaño actual; al llegar al máximo, `overflow-y` cambia a `scroll` |
| `config.showCounter` | Span con `{texto.length}/{maxLength}` bajo la caja, enlazado con `aria-describedby`; solo visible cuando hay `maxLength` |
| `config.required` | `required` en `Field.Root`, con `Field.RequiredIndicator` |
| `config.minLength` | `minLength`, comprobado por el DS al salir del campo |
| `config.maxLength` | `maxLength` |
| `state.invalid` | `invalid` en `Field.Root` |
| `state.readOnly` | `readOnly` en `Field.Root` |
| `state.disabled` | `disabled` en `Field.Root` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |
| `events.onValueChange` | `onChange`, que recibe el evento: el DS entrega `e.target.value` |

#### Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` | `string` | — | Lo que envía el formulario HTML. Compose y SwiftUI no envían formularios. |

#### Variantes

Sin variantes: la receta del DS pinta los tres tamaños con `text-area.size.*`.

#### Área táctil y texto

- **Área de pulsación:** toda la caja pone el foco en el `textarea`; su alto mínimo es el de `config.rows`, siempre por encima de 24 × 24 px.
- El texto escrito no baja de `font-size.body.lg` en `md` y `lg`: por debajo, Safari de iOS amplía la página al enfocar. `sm` es solo para escritorio.
- Con la letra del navegador ampliada, la caja crece en alto con sus filas.

#### Temas

Los colores salen de los tokens `text-area.*`, que cambian con el tema (Coppel Light y Coppel Dark).

#### Reglas de la plataforma

- `resize: none`: la caja crece sola hasta `config.maxRows`; desde ahí, `overflow-y: auto` con la barra en `text-area.scroll.thumb`.
- Intro escribe un salto de línea y no envía el formulario.

## Ejemplos de uso

#### Básico

```jsx
import { DsTextArea } from '@coppel/dsdd/componentes'

const [notas, setNotas] = useState('')

<DsTextArea
  label="Indicaciones de entrega"
  helperText="Ayuda al repartidor a encontrar tu casa"
  maxLength={200}
  showCounter
  value={notas}
  onValueChange={setNotas}
  data-testid="checkout-delivery-notes"
/>
```

## Traducción a Figma

Component set `TextArea`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `filled` | variante | `false` · `true` | `bindings.value`: vacío o con valor |
| `state` | variante | los estados de la plataforma | interactions |
| `label` | texto | — | `data.label` |
| `required` | booleano | — | `config.required`: enseña `required-indicator` |
| `placeholder` | texto | — | `data.placeholder` |
| `value` | texto | — | `bindings.value` |
| `showHelperText` | booleano | — | `data.helperText`: enseña `helper-text` |
| `helperText` | texto | — | `data.helperText` |
| `errorText` | texto | — | `data.errorText` |
| `showCounter` | booleano | — | `config.showCounter`: enseña `counter` |

**Sin propiedad propia en Figma:**

- `config.rows`: es un dato de configuración, no cambia el máster
- `config.maxRows`: es un dato de configuración, no cambia el máster
- `config.minLength`: es un dato de configuración, no cambia el máster
- `config.maxLength`: es un dato de configuración, no cambia el máster
- `state.invalid`: es el valor `invalid` de la variante `state`
- `state.readOnly`: es el valor `read-only` de la variante `state`
- `state.disabled`: es el valor `disabled` de la variante `state`

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `text-area`: 45 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 16/11/2026 · **Teclado como el TextField:** `accessibility.keyboard` declara `activate` (enfocar el campo y escribir). Estaba vacío y el TextField lo tenía: el hallazgo A-A11Y de la auditoría del ecosistema. Intro inserta un salto de línea, como ya dice la guía; no envía.
- 13/11/2026 · **La mejor versión, no la de hoy**, como el TextField: la página Textarea de producción (siete estados con éxito y un asa de redimensionar, sin etiqueta ni ayuda) y la documentación de las apps sirven de inventario de casos. Lo pidió el responsable del sistema de diseño.
- 13/11/2026 · **Un componente aparte del TextField**, no un `config.type`: tiene filas, crece y se desplaza, e Intro escribe un salto de línea en vez de pasar al campo siguiente. Lo decidió el responsable del sistema de diseño en el plan de la familia.
- 13/11/2026 · **La misma anatomía y los mismos `field.*` que el TextField**: etiqueta encima en seminegrita, borde `field.border.strong` de 1 px que pasa a 2 con foco y error, error en tono deep, sin estado de éxito, error al salir del campo. Así un formulario con los dos se ve como una sola pieza.
- 13/11/2026 · **Crece solo, sin asa.** `config.rows` (3) es el alto mínimo y `config.maxRows` (6) el máximo; después se desplaza por dentro. Fuera el asa de producción en Web y fuera el redimensionado manual: en táctil no existe, con el teclado no se alcanza, y la documentación de las apps ya prohibía estirarlo en vertical.
- 13/11/2026 · **Sin iconos, prefijo, sufijo ni botón de borrar**: en un texto libre de varias líneas no tienen función. El contador sí, porque los textos largos suelen tener límite.
- 13/11/2026 · **Sin token de alto**: el alto sale de las filas por el interlineado más el relleno vertical (`text-area.size.<tamaño>.padding-vertical`). `generar-design-md.mjs` admite desde hoy un componente sin `height` ni `box` si declara ese relleno.
- 13/11/2026 · **El borde de solo lectura es el de reposo**, `field.border.strong`. `field.border.default` daba 2,03:1 sobre `surface.background.primary` en Coppel Light, y el solo lectura recibe el foco: WCAG 1.4.11 solo exime a lo inactivo. Se distingue del reposo por el fondo y porque no deja escribir.
- 13/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. Quedan PENDIENTES de revisar con Diseño y con el equipo de desarrollo.
- 15/12/2026 · **Solo lectura y vacío: el placeholder, en `text-area.value.text.placeholder-read-only`** (CDS-T76). El gris del placeholder sobre el fondo de solo lectura daba 4,15:1 en Coppel Light; con `text.body.secondary` da 6,91:1, y 8,49:1 en Coppel Dark.
- 15/12/2026 · **El asterisco va pegado a la última palabra de la etiqueta** (CDS-T76): con una etiqueta de dos líneas se quedaba a la derecha del bloque, lejos del texto.

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta de /dsdd. Sustituye a `Textarea` de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 16/11/2026 | Beta | Intenciones de teclado como el TextField (`activate`) |
| 0.3.0 | 12/12/2026 | Beta | Componente React `DsTextArea`: pieza, JSX, historias Storybook y cobertura. Resueltas las filas dinámicas (`rows`/`maxRows` vía CSS calc `1lh`) y el contador. Código de ejemplo actualizado a `@coppel/dsdd/componentes` y `onValueChange` |

## Contrato completo · JSON

Contenido íntegro de `componentes/text-area/text-area.contrato.json`, con SHA-1 `99ed178d8dec7e1850ff1499388bd78443d2eb46`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "text-area",
  "name": "TextArea",
  "version": "0.2.2",
  "category": "inputs",
  "description": "Campo de varias líneas para escribir un texto libre, como un comentario o unas indicaciones de entrega, con su etiqueta encima, su texto de ayuda, su error y su contador.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "beta"
  },
  "anatomy": [
    {
      "name": "label",
      "kind": "text",
      "required": true,
      "description": "El nombre del dato, encima de la caja y siempre visible. Es el nombre accesible del campo."
    },
    {
      "name": "required-indicator",
      "kind": "indicator",
      "presentWhen": "config.required",
      "description": "El asterisco detrás de la etiqueta. No es la única señal: el campo se anuncia como obligatorio."
    },
    {
      "name": "box",
      "kind": "control",
      "required": true,
      "interactive": true,
      "description": "El rectángulo con borde donde se escribe. Mide config.rows filas, crece hasta config.maxRows y después se desplaza por dentro. Se pulsa en cualquier punto y pone el foco en el texto."
    },
    {
      "name": "value",
      "kind": "text",
      "required": true,
      "description": "Lo que escribe la persona (bindings.value), en varias líneas, o el placeholder si está vacío."
    },
    {
      "name": "helper-text",
      "kind": "text",
      "presentWhen": "data.helperText",
      "description": "Texto de apoyo debajo de la caja: qué escribir o para qué se pide."
    },
    {
      "name": "error-text",
      "kind": "text",
      "presentWhen": "state.invalid",
      "description": "Qué falta o qué está mal, con el icono de error delante, en el lugar del texto de ayuda."
    },
    {
      "name": "counter",
      "kind": "text",
      "presentWhen": "config.showCounter",
      "description": "Caracteres escritos y máximo («120/500»), debajo de la caja a la derecha. Necesita config.maxLength."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, checkout-delivery-notes)."
  },
  "data": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "label",
      "maxWords": 3,
      "description": "El nombre del dato, corto (hasta tres palabras), con mayúscula inicial y tildes, sin punto final, signos de exclamación o interrogación ni emojis («Indicaciones de entrega»)."
    },
    {
      "name": "placeholder",
      "type": "string",
      "part": "value",
      "description": "Un ejemplo de lo que se espera («Casa azul, junto a la farmacia»). Nunca sustituye a la etiqueta ni a la ayuda: desaparece al escribir."
    },
    {
      "name": "helperText",
      "type": "string",
      "part": "helper-text",
      "description": "Texto de ayuda: qué escribir o para qué se pide."
    },
    {
      "name": "errorText",
      "type": "string",
      "part": "error-text",
      "description": "Qué tiene que hacer la persona para corregir el error («Cuéntanos qué pasó, con al menos 10 caracteres»). Sustituye a helperText mientras state.invalid es true."
    }
  ],
  "bindings": [
    {
      "name": "value",
      "type": "string",
      "default": "",
      "changeEvent": "onValueChange",
      "part": "value",
      "description": "El texto del campo, con sus saltos de línea. La persona lo cambia al escribir o al pegar: se emite onValueChange con el texto nuevo, y quien usa el componente lo guarda."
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
      "part": "box",
      "tokens": [
        "text-area.size.*"
      ],
      "description": "Tamaño del texto y del relleno de la caja, de los tokens text-area.size.*: sm para tablas y paneles densos en web, md por defecto en web y lg en las apps. El mismo que el del TextField al que acompaña."
    },
    {
      "name": "rows",
      "type": "number",
      "default": 3,
      "part": "box",
      "description": "Filas que se ven con el campo vacío. Es el alto mínimo de la caja."
    },
    {
      "name": "maxRows",
      "type": "number",
      "default": 6,
      "part": "box",
      "description": "Filas hasta las que crece la caja al escribir. A partir de ahí no crece más y el texto se desplaza por dentro."
    },
    {
      "name": "showCounter",
      "type": "boolean",
      "default": false,
      "part": "counter",
      "description": "Enseña el contador «escritos/máximo». Solo con config.maxLength."
    },
    {
      "name": "required",
      "type": "boolean",
      "default": false,
      "part": "required-indicator",
      "description": "Hay que rellenarlo para continuar. Pinta el asterisco y anuncia el campo como obligatorio; la comprobación la describe validation."
    },
    {
      "name": "minLength",
      "type": "number",
      "description": "Mínimo de caracteres. Lo comprueba validation al salir del campo."
    },
    {
      "name": "maxLength",
      "type": "number",
      "description": "Máximo de caracteres. El campo no deja escribir más, así que no es una comprobación de validation: nunca se pasa."
    }
  ],
  "state": [
    {
      "name": "invalid",
      "type": "boolean",
      "default": false,
      "part": "box",
      "description": "Hay un error: la caja pasa al borde de error y data.errorText sustituye al texto de ayuda."
    },
    {
      "name": "readOnly",
      "type": "boolean",
      "default": false,
      "part": "box",
      "description": "Se ve y se puede seleccionar y copiar, pero no cambiar. Recibe el foco, a diferencia de disabled.",
      "overrides": [
        "events.onValueChange",
        "state.invalid"
      ]
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "No se puede usar ni enfocar. Debe explicarse por qué en la pantalla.",
      "overrides": [
        "interactions",
        "events.onValueChange",
        "state.invalid",
        "state.readOnly"
      ]
    }
  ],
  "interactions": {
    "box": [
      "hover",
      "focus"
    ]
  },
  "accessibility": {
    "role": "textbox",
    "keyboard": [
      "activate"
    ],
    "properties": [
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
      "description": "Se emite con cada cambio del texto. Es el aviso de cambio de bindings.value. No se emite con disabled ni con readOnly."
    }
  ],
  "validation": {
    "checks": [
      "required",
      "minLength"
    ],
    "showOn": "blur",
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
        "config.showCounter": true
      },
      "require": {
        "present": "config.maxLength"
      },
      "severity": "error",
      "message": "El contador necesita un máximo: config.maxLength."
    },
    {
      "when": {
        "config.required": true
      },
      "require": {
        "present": "data.errorText"
      },
      "severity": "warning",
      "message": "Un campo obligatorio necesita el texto que se enseña si se deja vacío."
    }
  ],
  "content": {
    "guideline": "contenido/mensajes-de-error"
  },
  "rules": {
    "always": [
      "La etiqueta encima de la caja, siempre visible: corta, con mayúscula inicial y sin punto final.",
      "config.maxLength con config.showCounter cuando el texto tiene un límite, para que la persona vea cuánto le queda.",
      "config.rows según lo que se espera escribir: 3 para unas indicaciones, más para un comentario.",
      "El error se enseña al salir del campo y dice cómo corregirlo, en data.errorText.",
      "El mismo config.size que el resto de campos del formulario."
    ],
    "never": [
      "Un dato de una sola línea, como un nombre o un correo: eso es un TextField.",
      "Una caja que la persona tiene que redimensionar a mano: crece sola hasta config.maxRows.",
      "El placeholder como etiqueta o como única instrucción: desaparece al escribir.",
      "El color como única señal del error: data.errorText lo dice con palabras y lleva su icono.",
      "disabled para enseñar un texto que no se puede cambiar: eso es readOnly."
    ]
  }
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/text-area/text-area.contrato.json` | `99ed178d8dec7e1850ff1499388bd78443d2eb46` |
| `componentes/text-area/text-area.guia.md` | `75e0bb0972d8ac6cc12684c9774f675c6c67ea32` |
| `componentes/text-area/text-area.web.md` | `75850db6311c5168acfc540780dd412f3984d3b6` |
| `tokens/componentes/text-area.tokens.json` | `8282f668fa84666d492b696a523726f10ef88c37` |
