# TextField · Web

**Versión del contrato:** 0.2.2 · **Categoría:** inputs · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Campo de una línea para escribir un dato: texto, correo, teléfono, URL, contraseña o importe, con su etiqueta encima, su texto de ayuda y su error.

> **Borrador.** Es una propuesta de /dsdd. No reproduce los campos de producción: es la mejor versión que se puede construir con los semánticos actuales. Los casos que tiene que cubrir salen de las páginas Input, Textarea y Select de Web y TextField / Select / NumberField de Android e iOS. Los nombres nativos marcados «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El TextField sirve para escribir un dato corto en una sola línea: un nombre, un correo, un teléfono, una URL, una contraseña o un importe. La etiqueta va encima de la caja; debajo van el texto de ayuda o el de error.

```ejemplo
filled required icon clearable helper counter: Correo electrónico
```

Es el primero de la familia de campos y fija lo que todos comparten: la etiqueta, la marca de obligatorio, la caja, el texto de ayuda, el texto de error y los tokens `field.*`. Cada vecino tiene su propio componente:

- Para varias líneas, el TextArea.
- Para elegir entre opciones cerradas, el Select.
- Para una cantidad con botones de más y menos, el NumberField.
- Para un código de un solo uso repartido en celdas, el PinField.
- Para buscar, el SearchField.

Esta spec se genera desde `componentes/text-field/text-field.contrato.json`, `componentes/text-field/text-field.guia.md`, `componentes/text-field/text-field.web.md`, `tokens/componentes/text-field.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- Formularios de registro, de envío y de cuenta: nombre, correo (`config.type` `email`), teléfono (`tel`) y dirección, cada uno con su `config.autocomplete`.
- Inicio de sesión: usuario y contraseña (`password`, con el botón de ojo).
- Registro: la contraseña nueva, con sus requisitos en `data.helperText`, a la vista antes de escribir.
- Importes en pesos mexicanos (`currency`): el campo pone «$» y da formato al importe («1,234.50»), y `bindings.value` guarda el número sin formato.
- Datos con unidad: peso o porcentaje, con `data.suffix`.
- Mostrar un dato que no se puede cambiar, pero que se puede copiar, como un número de cliente: `state.readOnly`.
- Filtros y tablas densas en web: `config.size` `sm`.

En un formulario, los campos van en una columna, en el orden en que la persona tiene los datos. La primera mitad de la etiqueta tiene que distinguirlos. Entre un campo y el siguiente hay `spacing.24`, más que `text-field.label-gap` y `text-field.helper-gap`: así el error de un campo no se lee junto a la etiqueta del siguiente.

### Cuándo usarlo

```ejemplo
filled required helper: Correo electrónico
```

- La etiqueta encima de la caja, siempre visible: corta, con mayúscula inicial y sin punto final.
- Un dato por campo, con el `config.type` que le corresponde, para que el teclado y el autocompletado sean los correctos.
- Un dato con unidad la dice antes de escribir: en la etiqueta («Peso en kg») o en `data.suffix`.
- `config.autocomplete` en todo dato de la persona: nombre, correo, teléfono, dirección, código de un solo uso.
- En un registro, la etiqueta de la contraseña dice que se crea («Crea tu contraseña») y `config.autocomplete` es `new-password`; «Contraseña», con `current-password`, queda para iniciar sesión.
- El error se enseña al salir del campo y dice cómo corregirlo, en `data.errorText`.
- El ancho de la caja, proporcional al dato que se espera: un código postal no ocupa la pantalla entera.
- En las apps, `config.size` `lg`.

### Cuándo no usarlo

```ejemplo
empty: Escribe aquí tu correo electrónico personal
```

- El placeholder como etiqueta o como única instrucción: desaparece al escribir.
- Texto de varias líneas: eso es un TextArea.
- Elegir entre opciones cerradas: eso es un Select.
- Una cantidad con botones de más y menos: eso es un NumberField.
- Un código de un solo uso en celdas: eso es un PinField.
- El color como única señal del error: `data.errorText` lo dice con palabras y lleva su icono.
- `disabled` para enseñar un dato que no se puede cambiar: eso es `readOnly`.
- Un icono que se pulsa en `data.trailingIcon`: los iconos son decorativos.
- Una ayuda que no cabe en dos líneas de `data.helperText`, en un Tooltip: va detrás de un Button `tertiary` debajo del campo que abre un Modal en web o un BottomSheet en las apps, como dice el Tooltip.

## Anatomía

```ejemplo
filled required icon clearable helper counter: Correo electrónico
```

1. **Etiqueta** (`label`): `data.label`, encima de la caja, en `text-field.label.text` y en seminegrita (`text-field.label-font-weight`).
2. **Marca de obligatorio** (`required-indicator`): el asterisco, pegado a la última palabra de la etiqueta, con `config.required`.
3. **Caja** (`box`): el rectángulo con `text-field.box.bg`, `text-field.box.border`, `text-field.box.border-width` y `text-field.radius`. Al pulsar en cualquier punto, el foco pasa al texto.
4. **Icono de inicio** (`leading-icon`): `data.leadingIcon`, decorativo.
5. **Prefijo** (`prefix`): `data.prefix`, o «$» con `currency`, en `text-field.affix.text`.
6. **Valor** (`value`): `bindings.value`, o `data.placeholder` cuando está vacío.
7. **Sufijo** (`suffix`): `data.suffix`.
8. **Botón de borrar** (`clear-button`): el icono de cerrar, con `config.clearable` y solo cuando hay valor.
9. **Botón de contraseña** (`password-toggle`): el icono de ojo, con `password`. Muestra u oculta el texto.
10. **Icono de fin** (`trailing-icon`): `data.trailingIcon`, decorativo. Los dos botones van detrás de él.
11. **Texto de ayuda** (`helper-text`): `data.helperText`, debajo de la caja.
12. **Texto de error** (`error-text`): `data.errorText` con el icono de error delante, en `text-field.error.*`. Con `state.invalid`, ocupa el lugar del texto de ayuda.
13. **Contador** (`counter`): «12/50» debajo de la caja, a la derecha, con `config.showCounter` y `config.maxLength`.

**Otros tokens del componente.** Tipografía: `text-field.label-font-size`, `text-field.helper-font-size`, `text-field.font-family`, `text-field.font-weight`, `text-field.line-height`. Movimiento: `text-field.transition-duration`, `text-field.transition-easing`. Medidas: `text-field.label-gap`, `text-field.helper-gap`, `text-field.focus-ring.width`, `text-field.focus-ring.offset`. Color: `text-field.icon.default`, `text-field.icon.disabled`, `text-field.helper.text.default`, `text-field.helper.text.disabled`, `text-field.helper-icon`. Qué pinta cada uno lo dice su descripción en `text-field.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `label` | text | Siempre | No | El nombre del dato, encima de la caja y siempre visible. Es el nombre accesible del campo. |
| `required-indicator` | indicator | Con `config.required` | No | El asterisco detrás de la etiqueta. No es la única señal: el campo se anuncia como obligatorio. |
| `box` | control | Siempre | Sí | El rectángulo con borde donde se escribe. Se pulsa en cualquier punto y pone el foco en el texto. |
| `leading-icon` | icon | Con `data.leadingIcon` | No | Icono decorativo al principio de la caja, de la librería del DSDD. |
| `prefix` | text | Con `data.prefix` | No | Texto fijo delante del valor, como «$». No forma parte del valor. |
| `value` | text | Siempre | No | Lo que escribe la persona (bindings.value), o el placeholder si está vacío. |
| `suffix` | text | Con `data.suffix` | No | Texto fijo detrás del valor, como «kg». No forma parte del valor. |
| `clear-button` | control | Con `config.clearable` | Sí | Botón con el icono de cerrar que vacía el campo. Solo aparece con valor, y nunca con disabled o readOnly. |
| `password-toggle` | control | Opcional | Sí | Botón con el icono de ojo que muestra u oculta la contraseña. Solo aparece con config.type password: la norma no puede expresar en presentWhen un valor concreto de un enum. |
| `trailing-icon` | icon | Con `data.trailingIcon` | No | Icono decorativo al final de la caja. Los botones de borrar y de contraseña van detrás de él. |
| `helper-text` | text | Con `data.helperText` | No | Texto de apoyo debajo de la caja: el formato o para qué se pide el dato. |
| `error-text` | text | Con `state.invalid` | No | Qué falta o qué está mal, con el icono de error delante, en el lugar del texto de ayuda. |
| `counter` | text | Con `config.showCounter` | No | Caracteres escritos y máximo («12/50»), debajo de la caja a la derecha. Necesita config.maxLength. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, checkout-email).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | Sí | `label` | — | El nombre del dato, corto (hasta tres palabras), con mayúscula inicial y tildes, sin punto final, signos de exclamación o interrogación ni emojis («Correo electrónico»). Como mucho, 3 palabras. |
| `leadingIcon` | icon | — | — | No | `leading-icon` | — | Icono decorativo al principio. No se anuncia: el nombre del campo es la etiqueta. |
| `prefix` | string | — | — | No | `prefix` | — | Texto fijo delante del valor. Con config.type currency es «$» y no hace falta darlo. |
| `placeholder` | string | — | — | No | `value` | — | Ejemplo del formato esperado («nombre@correo.com»). Nunca sustituye a la etiqueta ni a la ayuda: desaparece al escribir. |
| `suffix` | string | — | — | No | `suffix` | — | Texto fijo detrás del valor, como una unidad («kg», «%»). |
| `trailingIcon` | icon | — | — | No | `trailing-icon` | — | Icono decorativo al final. No se pulsa: una acción va en un botón aparte. |
| `helperText` | string | — | — | No | `helper-text` | — | Texto de ayuda: el formato o para qué se pide el dato. |
| `errorText` | string | — | — | No | `error-text` | — | Qué tiene que hacer la persona para corregir el error («Escribe un correo con @»). Sustituye a helperText mientras state.invalid es true. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `value` | string | `` | `onValueChange` | `value` | El texto del campo. La persona lo cambia al escribir, al pegar o con el botón de borrar: se emite onValueChange con el texto nuevo, y quien usa el componente lo guarda. Con config.type currency es el importe sin formato («1234.5»); el componente lo pinta con formato («1,234.50»). |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `type` | enum | `text` · `email` · `tel` · `url` · `password` · `currency` | `text` | No | `value` | — | Qué dato se pide. Cambia el teclado, el autocompletado y el formato, no el aspecto: password oculta el texto y añade boton-contrasena; currency pone el prefijo «$» y el formato de pesos mexicanos. |
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `box` | `text-field.size.*` | Alto de la caja y tamaño del texto escrito, de los tokens text-field.size.\*: sm para tablas y filtros densos en web, md por defecto en web y lg en las apps. |
| `clearable` | boolean | — | `false` | No | `clear-button` | — | Añade el botón de borrar cuando el campo tiene valor. |
| `showCounter` | boolean | — | `false` | No | `counter` | — | Enseña el contador «escritos/máximo». Solo con config.maxLength. |
| `required` | boolean | — | `false` | No | `required-indicator` | — | Hay que rellenarlo para continuar. Pinta el asterisco y anuncia el campo como obligatorio; la comprobación la describe validation. |
| `minLength` | number | — | — | No | — | — | Mínimo de caracteres. Lo comprueba validation al salir del campo. |
| `maxLength` | number | — | — | No | — | — | Máximo de caracteres. El campo no deja escribir más, así que no es una comprobación de validation: nunca se pasa. |
| `pattern` | string | — | — | No | — | — | Expresión regular que el valor tiene que cumplir, para formatos que config.type no cubre (un RFC, un código postal de 5 dígitos). Lo comprueba validation al salir del campo. |
| `autocomplete` | string | — | — | No | — | — | Qué dato personal es, para que el sistema lo autocomplete: los nombres de HTML («email», «tel», «given-name», «postal-code», «one-time-code»). Cada plataforma lo traduce en su documento. Obligatorio cuando el dato es de la persona (WCAG 1.3.5). |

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
| `clear-button` | `hover` · `press` · `keyboard-focus` |
| `password-toggle` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `textbox` · teclado: `activate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `hint` | string | — | — | No | — | — | Pista adicional que no está en la pantalla. Si hay helperText o errorText, ya se anuncian. |
| `clearLabel` | string | — | `Borrar` | No | — | — | Nombre accesible del botón de borrar. |
| `showPasswordLabel` | string | — | `Mostrar contraseña` | No | — | — | Nombre accesible de boton-contrasena con el texto oculto; con el texto visible se anuncia «Ocultar contraseña». |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onValueChange` | event · lleva `string` | — | — | No | — | — | Se emite con cada cambio del texto, también al borrar con boton-borrar (con «»). Es el aviso de cambio de bindings.value. No se emite con disabled ni con readOnly. |

### validation · cómo se valida

Comprueba `required` · `minLength` · `pattern`. Enseña el error al `blur`, activa `state.invalid` y lo explica con `data.errorText`.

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
password helper: Crea tu contraseña
currency helper: Monto del abono
```

El TextField no tiene variantes de jerarquía: todos los campos pesan lo mismo. Lo que cambia es el dato que se pide (`config.type`), que no cambia el aspecto, y el tamaño (`config.size`).

| `config.type` | Teclado y comportamiento | Cuándo |
|---|---|---|
| `text` | Teclado general | Nombres, direcciones y texto libre corto |
| `email` | Teclado con @ y sin mayúscula inicial | Correo electrónico |
| `tel` | Teclado de teléfono | Teléfono a 10 dígitos |
| `url` | Teclado de direcciones web | Enlaces |
| `password` | Texto oculto y botón de ojo (`password-toggle`) | Contraseñas y datos sensibles |
| `currency` | Teclado decimal, prefijo «$» y formato de pesos mexicanos | Importes |

| Tamaño | Alto | Texto escrito | Cuándo |
|---|---|---|---|
| `sm` | `text-field.size.sm.height` | `font-size.body.md` | Tablas y filtros densos en web |
| `md` | `text-field.size.md.height` | `font-size.body.lg` | Por defecto en web |
| `lg` | `text-field.size.lg.height` | `font-size.body.lg` | Apps, y formularios destacados en web |

## Estados

```ejemplo
empty helper: Vacío
filled helper: Con valor
empty hover helper: Con el cursor
filled focus helper: Con foco
invalid: Con error
read-only helper: Solo lectura
filled disabled helper: Deshabilitado
```

| Estado | Qué pasa |
|---|---|
| Reposo | Borde de 1 px en `text-field.box.border.default`, con al menos 3:1 sobre la superficie. Si está vacío, se ve el placeholder en `text-field.value.text.placeholder`. |
| Hover | El borde oscurece a `text-field.box.border.hover`. Solo con cursor. |
| Foco | El borde pasa a 2 px y a `text-field.box.border.focus`. Cambian a la vez el grosor y el color, así que no depende solo del color. Llega por cualquier medio (`focus`), también al tocarlo. |
| Con valor | El texto en `text-field.value.text.default`. Si hay `config.clearable`, aparece el botón de borrar. |
| Error | `state.invalid`: borde de 2 px en `text-field.box.border.invalid`, y `data.errorText` con su icono en lugar de la ayuda. Lo activa `validation` al salir del campo, o lo declara quien usa el componente. Con foco, el borde de error se mantiene. |
| Solo lectura | `state.readOnly`: caja en `text-field.box.bg.read-only`, el placeholder, si está vacío, en `text-field.value.text.placeholder-read-only`, y el mismo borde que el reposo, que da 3:1. Se puede enfocar, seleccionar y copiar, pero no escribir; sin botón de borrar, sin hover y sin error. |
| Deshabilitado | `state.disabled`: gris, sin interacciones ni `onValueChange`. Gana a todos los demás estados, también al error y a la solo lectura. |
| Botones | El de borrar y el de contraseña tienen hover y pulsado (`text-field.action.halo.*` e icono `text-field.action.icon.*`) y el anillo de foco de teclado `text-field.action.focus-ring`. |

### En Web

`:hover`, `:focus` y los atributos `data-invalid`, `data-readonly` y `data-disabled` de Chakra cambian los tokens `text-field.box.*`. El foco se pinta en la caja con `:focus-within`, de modo que pulsar un botón interno no lo quita del campo.

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `text-field.box.bg.default` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `text-field.box.bg.hover` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `text-field.box.bg.focus` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `text-field.box.bg.read-only` | color | `surface.background.subtle` | #E3E3E3 | #1A1A1A | — |
| `text-field.box.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | — |
| `text-field.box.border.default` | color | `field.border.strong` | #6B6B6B | #8C8C8C | 3:1 sobre las tres superficies en los dos temas (WCAG 1.4.11): field.border.default no llega. |
| `text-field.box.border.hover` | color | `field.border.hover` | #2E2E2E | #C9C9C9 | — |
| `text-field.box.border.focus` | color | `field.border.focus` | #1C42E8 | #758BEC | — |
| `text-field.box.border.invalid` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `text-field.box.border.read-only` | color | `field.border.strong` | #6B6B6B | #8C8C8C | El mismo que el reposo: 3:1 sobre las superficies (WCAG 1.4.11), porque el solo lectura recibe el foco. Se distingue por el fondo y porque no deja escribir. |
| `text-field.box.border.disabled` | color | `field.border.disabled` | #B5B5B5 | #4A4A4A | — |
| `text-field.box.border-width.default` | dimension | `border-width.1` | 1px | 1px | — |
| `text-field.box.border-width.focus` | dimension | `border-width.2` | 2px | 2px | Con foco y con error: el grosor y el color cambian a la vez, así que el foco no depende solo del color. |
| `text-field.value.text.default` | color | `field.text.default` | #081754 | #E3E3E3 | — |
| `text-field.value.text.placeholder` | color | `field.text.placeholder` | #6B6B6B | #A0A0A0 | — |
| `text-field.value.text.placeholder-read-only` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | El placeholder de un campo vacío de solo lectura, sobre box.bg.read-only: 6,91:1 en Coppel Light y 8,49:1 en Coppel Dark. Con field.text.placeholder se quedaba en 4,15:1 en Light. |
| `text-field.value.text.disabled` | color | `field.text.disabled` | #8C8C8C | #6B6B6B | — |
| `text-field.affix.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `text-field.affix.text.disabled` | color | `field.text.disabled` | #8C8C8C | #6B6B6B | — |
| `text-field.icon.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `text-field.icon.disabled` | color | `field.text.disabled` | #8C8C8C | #6B6B6B | — |
| `text-field.label.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `text-field.label.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `text-field.helper.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `text-field.helper.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `text-field.error.text` | color | `text.states.error.deep` | #A1221A | #FFAFAA | — |
| `text-field.error.icon` | color | `icon.states.error.deep` | #A1221A | #FFAFAA | — |
| `text-field.action.icon.default` | color | `icon.default` | #081754 | #E3E3E3 | — |
| `text-field.action.icon.hover` | color | `icon.states.hover` | #1430A9 | #A1AFEF | — |
| `text-field.action.icon.active` | color | `icon.default` | #081754 | #E3E3E3 | Icono del botón pulsado: icon.default, 7,85:1 sobre el sombreado pulsado en Light y 10,77:1 en Dark. icon.states.active daba 2,27:1 en Light. El pulsado se distingue del cursor por el icono y por el sombreado. |
| `text-field.action.halo.hover` | color | `surface.states.hover-subtle` | #CAD2F3 | #0B1542 | — |
| `text-field.action.halo.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | — |
| `text-field.action.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | — |
| `text-field.size.sm.height` | dimension | `size.control.sm` | 32px | 32px | Alto de la caja. |
| `text-field.size.sm.padding-horizontal` | dimension | `spacing.8` | 8px | 8px | — |
| `text-field.size.sm.gap` | dimension | `spacing.6` | 6px | 6px | Entre iconos, prefijo, valor, sufijo y botones. |
| `text-field.size.sm.font-size` | dimension | `font-size.body.md` | 14px | 14px | Texto escrito, prefijo y sufijo. |
| `text-field.size.sm.icon` | dimension | `size.icon.sm` | 16px | 16px | — |
| `text-field.size.sm.action` | dimension | `spacing.24` | 24px | 24px | Diámetro del sombreado de los botones. |
| `text-field.size.md.height` | dimension | `size.control.md` | 40px | 40px | — |
| `text-field.size.md.padding-horizontal` | dimension | `spacing.12` | 12px | 12px | — |
| `text-field.size.md.gap` | dimension | `spacing.8` | 8px | 8px | — |
| `text-field.size.md.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `text-field.size.md.icon` | dimension | `size.icon.md` | 20px | 20px | — |
| `text-field.size.md.action` | dimension | `spacing.32` | 32px | 32px | — |
| `text-field.size.lg.height` | dimension | `size.control.lg` | 48px | 48px | — |
| `text-field.size.lg.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | — |
| `text-field.size.lg.gap` | dimension | `spacing.8` | 8px | 8px | — |
| `text-field.size.lg.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `text-field.size.lg.icon` | dimension | `size.icon.md` | 20px | 20px | — |
| `text-field.size.lg.action` | dimension | `spacing.32` | 32px | 32px | — |
| `text-field.radius` | dimension | `rounded.sm` | 8px | 8px | Radio de la caja, el mismo en los tres tamaños. |
| `text-field.label-gap` | dimension | `spacing.6` | 6px | 6px | Entre la etiqueta y la caja. |
| `text-field.helper-gap` | dimension | `spacing.4` | 4px | 4px | Entre la caja y el texto de ayuda, de error o el contador. |
| `text-field.label-font-size` | dimension | `font-size.label.md` | 14px | 14px | Etiqueta, en los tres tamaños. |
| `text-field.helper-font-size` | dimension | `font-size.body.sm` | 12px | 12px | Texto de ayuda, de error y contador. |
| `text-field.helper-icon` | dimension | `size.icon.sm` | 16px | 16px | Icono del texto de error. |
| `text-field.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `text-field.label-font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Etiqueta en seminegrita: se distingue del valor sin depender del color. |
| `text-field.font-weight` | fontWeight | `font-weight.body` | 400 | 400 | Valor, prefijo, sufijo, ayuda, error y contador. |
| `text-field.line-height` | number | `line-height.body` | 1.5 | 1.5 | — |
| `text-field.focus-ring.width` | dimension | `focus.width` | 2px | 2px | — |
| `text-field.focus-ring.offset` | dimension | `focus.offset` | 2px | 2px | — |
| `text-field.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | — |
| `text-field.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | — |

## Contenido

Guía de voz: contenido/mensajes-de-error. Límites: `label`, como mucho 3 palabras.

## Accesibilidad

- El rol es `textbox`. El nombre accesible es `data.label`, que siempre está en pantalla: no hay forma de ocultar la etiqueta.
- Pulsar la etiqueta pone el foco en el campo, como pulsar la caja: en web, la etiqueta es un `label` asociado al `input` (`Field.Label`). En las apps, por confirmar en el documento de cada plataforma.
- El texto de ayuda o el de error se anuncian después del nombre. El error se anuncia también al aparecer, y el campo queda marcado como no válido.
- `config.required` anuncia el campo como obligatorio. El asterisco no es la única señal.
- `config.autocomplete` identifica el propósito de los datos de la persona (WCAG 1.3.5). Con `currency` y `tel`, el teclado es el que corresponde.
- Los dos botones están dentro de la caja y llevan nombre propio: `accessibility.clearLabel` y `accessibility.showPasswordLabel`. El de contraseña anuncia si el texto está visible. Su área es la mínima de cada plataforma, y el valor está en cada documento de plataforma.
- El borde de reposo, el de solo lectura, el de foco y el de error dan al menos 3:1 sobre las tres superficies en Coppel Light y Coppel Dark (WCAG 1.4.11). Por eso el reposo usa `field.border.strong` y no `field.border.default`, como en el Checkbox. El texto, el placeholder, la ayuda y el error dan 4,5:1.
- El placeholder no sustituye a la etiqueta ni a la ayuda.
- Lo comprobado: el contraste de los textos, con `validar.mjs`. No se ha probado con lector de pantalla ni en un dispositivo, así que esta guía no lo certifica.

### En Web

- **Nivel WCAG:** AA · **Rol:** `textbox` (el del `input` nativo)

**Interacción con teclado**

- Tab llega al campo y, después, a los botones de borrar y de contraseña.
- Intro o Espacio activan los botones.

**Lector de pantalla**

- Lee la etiqueta, «obligatorio» si lo es, el valor y el texto de ayuda o de error, por `aria-describedby`.
- El texto de error se anuncia al aparecer.
- El botón de contraseña anuncia «Mostrar contraseña» o «Ocultar contraseña», con `aria-pressed`.

**Atributos ARIA**

- `aria-invalid` con `state.invalid`, `aria-required` con `config.required` y `aria-describedby` hacia la ayuda, el error y el contador. Los pone `Field.Root`.

## Reglas: siempre y nunca

### Siempre

- La etiqueta encima de la caja, siempre visible: corta, con mayúscula inicial y sin punto final.
- Un dato por campo, con el config.type que le corresponde, para que el teclado y el autocompletado sean los correctos.
- Un dato con unidad la dice antes de escribir: en la etiqueta («Peso en kg») o en data.suffix.
- config.autocomplete en todo dato de la persona: nombre, correo, teléfono, dirección, código de un solo uso.
- En un registro, la etiqueta de la contraseña dice que se crea («Crea tu contraseña») y config.autocomplete es new-password; «Contraseña», con current-password, queda para iniciar sesión.
- El error se enseña al salir del campo y dice cómo corregirlo, en data.errorText.
- El ancho de la caja, proporcional al dato que se espera: un código postal no ocupa la pantalla entera.
- En las apps, config.size lg.

### Nunca

- El placeholder como etiqueta o como única instrucción: desaparece al escribir.
- Texto de varias líneas: eso es un TextArea.
- Elegir entre opciones cerradas: eso es un Select.
- Una cantidad con botones de más y menos: eso es un NumberField.
- Un código de un solo uso en celdas: eso es un PinField.
- El color como única señal del error: data.errorText lo dice con palabras y lleva su icono.
- disabled para enseñar un dato que no se puede cambiar: eso es readOnly.
- Un icono que se pulsa en data.trailingIcon: los iconos son decorativos.
- Una ayuda que no cabe en dos líneas de data.helperText, en un Tooltip: va detrás de un Button tertiary debajo del campo que abre un Modal en web o un BottomSheet en las apps, como dice el Tooltip.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.3.0 | 09/12/2026 | DsTextField de @coppel/dsdd/componentes, sobre el Field de Chakra UI v3 (Field.Root, Field.Label, Field.HelperText y Field.ErrorText) e Input, con una receta propia del DS |

#### Cómo se llama cada parte del contrato

| Contrato | `DsTextField` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, que va al `input` |
| `data.label` | `label`, en `Field.Label` |
| `data.leadingIcon` · `data.trailingIcon` | `leadingIcon` · `trailingIcon`: dentro de la caja, antes y después del `input`, con `aria-hidden` |
| `data.prefix` · `data.suffix` | `prefix` · `suffix`: texto dentro de la caja, con `aria-hidden`; con `currency`, el prefijo es `$` |
| `data.placeholder` | `placeholder` |
| `data.helperText` | `helperText`, en `Field.HelperText` |
| `data.errorText` | `errorText`, en `Field.ErrorText`, con el icono de error delante |
| `bindings.value` | `value` (controlado) o `defaultValue`; con `currency`, el importe sin formato |
| `config.type` | `type` del `input` (`text`, `email`, `tel`, `url`, `password`) e `inputMode`; `currency` es `type="text"` con `inputMode="decimal"` y formato del DS |
| `config.size` | `size` (receta del DS) |
| `config.clearable` | `clearable`: un botón dentro de la caja, con el icono de cerrar, cuando hay texto |
| `config.showCounter` | `showCounter` (con `maxLength`): «n/máximo» bajo la caja, enlazado con `aria-describedby` |
| `config.required` | `required` en `Field.Root`, con `Field.RequiredIndicator` |
| `config.minLength` | `minLength`, comprobado por el DS al salir del campo |
| `config.maxLength` | `maxLength` |
| `config.pattern` | `pattern`, comprobado por el DS al salir del campo |
| `config.autocomplete` | `autoComplete` |
| `state.invalid` | `invalid` en `Field.Root`; sin él, lo decide la validación al salir del campo |
| `state.readOnly` | `readOnly` en `Field.Root` |
| `state.disabled` | `disabled` en `Field.Root` |
| `accessibility.hint` | `hint`: el componente lo pinta oculto y lo enlaza con `aria-describedby` |
| `accessibility.clearLabel` · `accessibility.showPasswordLabel` | `clearLabel` · `showPasswordLabel`, el `aria-label` de cada botón |
| `events.onValueChange` | `onValueChange(valor)`, con el texto (con `currency`, el importe sin formato). El `onChange` nativo también llega, con el evento |

#### Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` | `string` | — | Lo que envía el formulario HTML. Compose y SwiftUI no envían formularios. |

#### Variantes

Sin variantes: la receta del DS pinta los tres tamaños con `text-field.size.*`.

#### Área táctil y texto

- **Área de pulsación:** toda la caja pone el foco en el `input`. El botón de borrar y el de contraseña tienen un área de 24 × 24 px como mínimo, el de WCAG 2.5.8; el sombreado mide `text-field.size.<tamaño>.action`.
- El texto escrito no baja de `font-size.body.lg` en `md` y `lg`: por debajo, Safari de iOS amplía la página al enfocar. `sm` es solo para escritorio.
- Con la letra del navegador ampliada, la caja crece en alto y la etiqueta y los textos de debajo pasan a varias líneas.

#### Temas

Los colores salen de los tokens `text-field.*`, que cambian con el tema (Coppel Light y Coppel Dark). Nada de colores sueltos en la receta.

#### Reglas de la plataforma

- Un `input` por campo, nunca un `contenteditable`.
- El formato de `currency` se aplica al salir del campo y se quita al enfocar, para no mover el cursor mientras se escribe (por confirmar).
- El botón de contraseña cambia `type` entre `password` y `text`, y no envía el formulario (`type="button"`).

## Ejemplos de uso

#### Básico

```
// Dentro de DsProvider (ver la guía web del Button). Necesita react, react-dom, @chakra-ui/react y @emotion/react.
import { DsTextField } from '@coppel/dsdd/componentes'

const [email, setEmail] = useState('')

<DsTextField
  label="Correo electrónico"
  type="email"
  autoComplete="email"
  required
  helperText="Te enviaremos aquí la confirmación"
  errorText="Escribe un correo con @"
  value={email}
  onValueChange={setEmail}
  data-testid="checkout-email"
/>
```

#### Contraseña e importe

```
<DsTextField label="Contraseña" type="password" autoComplete="current-password" />
<DsTextField label="Crea tu contraseña" type="password" autoComplete="new-password" />
<DsTextField label="Monto" type="currency" />
```

## Traducción a Figma

Component set `TextField`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `type` | variante | `text` · `email` · `tel` · `url` · `password` · `currency` | `config.type` |
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `filled` | variante | `false` · `true` | `bindings.value`: vacío o con valor |
| `state` | variante | los estados de la plataforma | interactions |
| `label` | texto | — | `data.label` |
| `required` | booleano | — | `config.required`: enseña `required-indicator` |
| `leadingIcon` | booleano | — | `data.leadingIcon`: enseña `leading-icon` |
| `leadingIconName` | cambio de instancia | un recurso de [DSDD] Icons, Spots & Assets | `data.leadingIcon` |
| `showPrefix` | booleano | — | `data.prefix`: enseña `prefix` |
| `prefix` | texto | — | `data.prefix` |
| `placeholder` | texto | — | `data.placeholder` |
| `value` | texto | — | `bindings.value` |
| `showSuffix` | booleano | — | `data.suffix`: enseña `suffix` |
| `suffix` | texto | — | `data.suffix` |
| `clearable` | booleano | — | `config.clearable`: enseña `clear-button` |
| `trailingIcon` | booleano | — | `data.trailingIcon`: enseña `trailing-icon` |
| `trailingIconName` | cambio de instancia | un recurso de [DSDD] Icons, Spots & Assets | `data.trailingIcon` |
| `showHelperText` | booleano | — | `data.helperText`: enseña `helper-text` |
| `helperText` | texto | — | `data.helperText` |
| `errorText` | texto | — | `data.errorText` |
| `showCounter` | booleano | — | `config.showCounter`: enseña `counter` |

**Sin propiedad propia en Figma:**

- `config.minLength`: es un dato de configuración, no cambia el máster
- `config.maxLength`: es un dato de configuración, no cambia el máster
- `config.pattern`: es un dato de configuración, no cambia el máster
- `config.autocomplete`: es un dato de configuración, no cambia el máster
- `state.invalid`: es el valor `invalid` de la variante `state`
- `state.readOnly`: es el valor `read-only` de la variante `state`
- `state.disabled`: es el valor `disabled` de la variante `state`

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `text-field`: 65 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 15/11/2026 · **El icono de un botón pulsado, en `icon.default`** (fuente `v2.20.3`). Con `icon.states.active` sobre el sombreado pulsado (`surface.states.active-subtle`) daba 2,27:1 en Coppel Light, por debajo del 3:1 de WCAG 1.4.11; con `icon.default` da 7,85:1 en Light y 10,77:1 en Dark. El pulsado se sigue distinguiendo del cursor: el icono pasa de `icon.states.hover` a `icon.default` y el sombreado, de `hover-subtle` a `active-subtle`.
- 13/11/2026 · **La mejor versión, no la de hoy.** El responsable del sistema de diseño pidió construir la mejor versión con los tokens actuales, sea cual sea el uso actual de Web, Android e iOS. Las páginas de producción sirven de inventario de casos: tipos, estados, iconos, contraseña, moneda y reglas de la etiqueta. No son un modelo. El inventario está en `03 …/Componentes/campos-de-entrada/`.
- 13/11/2026 · **Cinco componentes, no uno con variantes.** TextField, TextArea, Select, NumberField y PinField comparten la anatomía de campo, pero no la API. Se separa un componente cuando cambia la API: otra anatomía, otro rol, otros eventos u otros bindings. Si solo cambian el teclado, la máscara o el formato, es un `config.type`. Así lo hacen Spectrum, Material y React Aria. Lo decidió el responsable del sistema de diseño.
- 13/11/2026 · **El mismo nombre en los tres repositorios:** `DsTextField` en Chakra y Compose y `DSTextField` en UIKit y SwiftUI, como `DsAlert` y `DSAlert` (regla 3 de la norma). «TextField» es el nombre nativo en Compose y en SwiftUI, y también el de Spectrum y React Aria. «Input» solo lo usa Chakra, y además es un elemento de HTML. Web deja de llamarlo Input.
- 13/11/2026 · **Etiqueta encima de la caja, en las tres plataformas.** Se descarta la etiqueta flotante dentro de la caja de las apps, la de Material: encoge al escribir, con letra grande no cabe y obliga a tener el placeholder y la etiqueta en el mismo sitio. GOV.UK, Spectrum y Primer ponen la etiqueta encima. Lo decidió el responsable del sistema de diseño.
- 13/11/2026 · **Etiqueta en seminegrita de 14 px** (`font-weight.label`, `font-size.label.md`), en los tres tamaños: se distingue del valor, que va en regular, sin depender del color. Lo decidió el responsable del sistema de diseño.
- 13/11/2026 · **Tres tamaños, `sm`, `md` y `lg`, con los `size.control` que ya existían.** Las apps usan `lg`. Fuera el tamaño xs de producción, que es demasiado pequeño para escribir. Lo decidió el responsable del sistema de diseño.
- 13/11/2026 · **Sin estado de éxito**, como Material, Chakra y GOV.UK: un dato correcto no necesita marca, y el verde junto al rojo de error depende del color. Lo decidió el responsable del sistema de diseño.
- 13/11/2026 · **El error se enseña al salir del campo** (`validation.showOn` `blur`): avisa del formato antes de enviar, sin interrumpir mientras se escribe. Lleva el icono de error delante, para que no dependa del color. Lo decidió el responsable del sistema de diseño.
- 13/11/2026 · **Prefijo y sufijo, solo lectura, contador y botón de borrar**, a petición del responsable del sistema de diseño. La contraseña se muestra y se oculta con un botón de ojo dentro de la caja, no con un enlace.
- 13/11/2026 · **Borde de reposo en `field.border.strong`**, gris 600 en Light y 500 en Dark. `field.border.default` se queda en 2,03:1 sobre `surface.background.primary`, medido en el Checkbox, y el borde es lo único que dibuja la caja. Con foco y con error, el borde pasa a 2 px.
- 13/11/2026 · **El error usa el tono deep**, `border.states.error.deep` y `text.states.error.deep`, como el Checkbox: el default da 1,87:1 sobre `surface.background.primary` en Light.
- 13/11/2026 · **Un solo radio, `rounded.sm`, en los tres tamaños**, para que un formulario con tamaños mezclados no cambie de forma.
- 13/11/2026 · **Sin opción de etiqueta oculta.** La etiqueta siempre se ve, como pide la documentación de las apps («siempre mostrarse visible»). Un campo sin etiqueta visible es un SearchField, que tendrá su propio componente.
- 13/11/2026 · **`currency` guarda el número sin formato** en `bindings.value` y lo pinta en formato es-MX con «$» delante. El máximo de 7 dígitos que recomienda la documentación de las apps queda como pregunta de negocio en `openQuestions`.
- 13/11/2026 · **`config.autocomplete`**, con los nombres de HTML, en el contrato común: identificar el propósito del dato es WCAG 1.3.5 AA, y las tres plataformas lo tienen (`autocomplete`, `autofill` y `textContentType`).
- 13/11/2026 · **El borde de solo lectura es el de reposo**, `field.border.strong`. `field.border.default` daba 2,03:1 sobre `surface.background.primary` en Coppel Light, y el solo lectura recibe el foco: WCAG 1.4.11 solo exime a lo inactivo. Se distingue del reposo por el fondo y porque no deja escribir.
- 13/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. Quedan PENDIENTES de revisar con Diseño y con el equipo de desarrollo.
- 17/11/2026 · **El nombre del evento.** `onValueChange` es el nombre común en el contrato, como en React Aria y Radix; cada plataforma lo traduce en su documento (`onChange`, `doAfterTextChanged`, `onValueChange`, el `Binding` de SwiftUI).
- 18/11/2026 · **La contraseña nueva se distingue de la de iniciar sesión.** En un registro, la etiqueta dice que se crea («Crea tu contraseña») y `config.autocomplete` es `new-password`, que es lo que deja al sistema proponer una contraseña segura; los requisitos van en `data.helperText`, antes de escribir. Si se marcan en directo y si se pide la contraseña una segunda vez quedan en `openQuestions` (CDS-T46; contrastado con WCAG 1.3.5 y 3.3.2, Apple HIG, Android y GOV.UK).
- 18/11/2026 · **Un dato con unidad la dice antes de escribir**, en la etiqueta o en `data.suffix`. El mecanismo ya existía; ahora es una regla (CDS-T46; contrastado con GOV.UK, Material 3 y WCAG 3.3.2).
- 18/11/2026 · **La ayuda larga, fuera del Tooltip.** Si no cabe en dos líneas de `data.helperText`, va detrás de un Button `tertiary` debajo del campo que abre un Modal en web o un BottomSheet en las apps, como dice el Tooltip: el Tooltip no admite texto largo ni se descubre en una pantalla táctil, y el icono del campo no se pulsa (CDS-T46; contrastado con Spectrum, Carbon, GOV.UK y WCAG 1.4.13).
- 18/11/2026 · **`spacing.24` entre un campo y el siguiente**, más que la separación de la etiqueta y la de la ayuda, para que el error de un campo no se lea junto a la etiqueta del siguiente. El valor es una propuesta, PENDIENTE de revisar con Diseño (CDS-T46; contrastado con GOV.UK).
- 18/11/2026 · **Pulsar la etiqueta pone el foco en el campo.** En web lo da el `label` asociado al `input`; en las apps, por confirmar (CDS-T46; contrastado con GOV.UK, Spectrum y WCAG 1.3.1).
- 15/12/2026 · **Solo lectura y vacío: el placeholder, en `text-field.value.text.placeholder-read-only`** (CDS-T76). El gris del placeholder sobre el fondo de solo lectura daba 4,15:1 en Coppel Light; con `text.body.secondary` da 6,91:1, y 8,49:1 en Coppel Dark.
- 15/12/2026 · **El asterisco va pegado a la última palabra de la etiqueta** (CDS-T76): con una etiqueta de dos líneas se quedaba a la derecha del bloque, lejos del texto.
- 15/12/2026 · **Cada ejemplo, con sus textos** (CDS-T76): la contraseña y el importe llevaban la ayuda y el error del correo. La contraseña se enseña también visible, y su ayuda dice el requisito antes de escribir. Las cifras de los ejemplos no son una regla: las pone el producto.

## Preguntas abiertas

- Importes (config.type currency): ¿el máximo de 7 dígitos enteros que recomienda la documentación de las apps ($9,999,999) es una regla de negocio de Coppel, y se admiten centavos en todos los casos?
- Contraseña nueva (config.type password): ¿se quiere una lista de requisitos que marque en directo, mientras se escribe, cuáles se cumplen? Sería una parte nueva del TextField y una excepción a enseñar el error al salir del campo; la recomendación es dejar los requisitos en data.helperText, a la vista antes de escribir, y, si se añade la lista, que trate cada requisito como cumplido o pendiente, no como un error, y que anuncie el cambio sin mover el foco (WCAG 4.1.3).
- Registro: ¿se pide la contraseña nueva una sola vez, con el botón de ojo y sin un segundo campo para confirmarla? Es una decisión de seguridad de Coppel; la recomendación es pedirla una vez, porque el botón de ojo ya deja comprobar lo escrito, como en GOV.UK y Material 3.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta de /dsdd. Sustituye a `Input` de producción, que pasa a llamarse TextField |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 09/12/2026 | Beta | El componente React del paquete, `DsTextField` de `@coppel/dsdd/componentes` (CDS-T116 F5): cada parte del contrato con su prop, `onValueChange` con el valor y `hint` |

## Contrato completo · JSON

Contenido íntegro de `componentes/text-field/text-field.contrato.json`, con SHA-1 `7e865667fb801dd3afd61ed88154a52806f4c7db`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "text-field",
  "name": "TextField",
  "version": "0.2.2",
  "category": "inputs",
  "description": "Campo de una línea para escribir un dato: texto, correo, teléfono, URL, contraseña o importe, con su etiqueta encima, su texto de ayuda y su error.",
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
      "description": "El rectángulo con borde donde se escribe. Se pulsa en cualquier punto y pone el foco en el texto."
    },
    {
      "name": "leading-icon",
      "kind": "icon",
      "presentWhen": "data.leadingIcon",
      "description": "Icono decorativo al principio de la caja, de la librería del DSDD."
    },
    {
      "name": "prefix",
      "kind": "text",
      "presentWhen": "data.prefix",
      "description": "Texto fijo delante del valor, como «$». No forma parte del valor."
    },
    {
      "name": "value",
      "kind": "text",
      "required": true,
      "description": "Lo que escribe la persona (bindings.value), o el placeholder si está vacío."
    },
    {
      "name": "suffix",
      "kind": "text",
      "presentWhen": "data.suffix",
      "description": "Texto fijo detrás del valor, como «kg». No forma parte del valor."
    },
    {
      "name": "clear-button",
      "kind": "control",
      "interactive": true,
      "presentWhen": "config.clearable",
      "description": "Botón con el icono de cerrar que vacía el campo. Solo aparece con valor, y nunca con disabled o readOnly."
    },
    {
      "name": "password-toggle",
      "kind": "control",
      "interactive": true,
      "description": "Botón con el icono de ojo que muestra u oculta la contraseña. Solo aparece con config.type password: la norma no puede expresar en presentWhen un valor concreto de un enum."
    },
    {
      "name": "trailing-icon",
      "kind": "icon",
      "presentWhen": "data.trailingIcon",
      "description": "Icono decorativo al final de la caja. Los botones de borrar y de contraseña van detrás de él."
    },
    {
      "name": "helper-text",
      "kind": "text",
      "presentWhen": "data.helperText",
      "description": "Texto de apoyo debajo de la caja: el formato o para qué se pide el dato."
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
      "description": "Caracteres escritos y máximo («12/50»), debajo de la caja a la derecha. Necesita config.maxLength."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, checkout-email)."
  },
  "data": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "label",
      "maxWords": 3,
      "description": "El nombre del dato, corto (hasta tres palabras), con mayúscula inicial y tildes, sin punto final, signos de exclamación o interrogación ni emojis («Correo electrónico»)."
    },
    {
      "name": "leadingIcon",
      "type": "icon",
      "part": "leading-icon",
      "description": "Icono decorativo al principio. No se anuncia: el nombre del campo es la etiqueta."
    },
    {
      "name": "prefix",
      "type": "string",
      "part": "prefix",
      "description": "Texto fijo delante del valor. Con config.type currency es «$» y no hace falta darlo."
    },
    {
      "name": "placeholder",
      "type": "string",
      "part": "value",
      "description": "Ejemplo del formato esperado («nombre@correo.com»). Nunca sustituye a la etiqueta ni a la ayuda: desaparece al escribir."
    },
    {
      "name": "suffix",
      "type": "string",
      "part": "suffix",
      "description": "Texto fijo detrás del valor, como una unidad («kg», «%»)."
    },
    {
      "name": "trailingIcon",
      "type": "icon",
      "part": "trailing-icon",
      "description": "Icono decorativo al final. No se pulsa: una acción va en un botón aparte."
    },
    {
      "name": "helperText",
      "type": "string",
      "part": "helper-text",
      "description": "Texto de ayuda: el formato o para qué se pide el dato."
    },
    {
      "name": "errorText",
      "type": "string",
      "part": "error-text",
      "description": "Qué tiene que hacer la persona para corregir el error («Escribe un correo con @»). Sustituye a helperText mientras state.invalid es true."
    }
  ],
  "bindings": [
    {
      "name": "value",
      "type": "string",
      "default": "",
      "changeEvent": "onValueChange",
      "part": "value",
      "description": "El texto del campo. La persona lo cambia al escribir, al pegar o con el botón de borrar: se emite onValueChange con el texto nuevo, y quien usa el componente lo guarda. Con config.type currency es el importe sin formato («1234.5»); el componente lo pinta con formato («1,234.50»)."
    }
  ],
  "config": [
    {
      "name": "type",
      "type": "enum",
      "values": [
        "text",
        "email",
        "tel",
        "url",
        "password",
        "currency"
      ],
      "default": "text",
      "part": "value",
      "description": "Qué dato se pide. Cambia el teclado, el autocompletado y el formato, no el aspecto: password oculta el texto y añade boton-contrasena; currency pone el prefijo «$» y el formato de pesos mexicanos."
    },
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
        "text-field.size.*"
      ],
      "description": "Alto de la caja y tamaño del texto escrito, de los tokens text-field.size.*: sm para tablas y filtros densos en web, md por defecto en web y lg en las apps."
    },
    {
      "name": "clearable",
      "type": "boolean",
      "default": false,
      "part": "clear-button",
      "description": "Añade el botón de borrar cuando el campo tiene valor."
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
    },
    {
      "name": "pattern",
      "type": "string",
      "description": "Expresión regular que el valor tiene que cumplir, para formatos que config.type no cubre (un RFC, un código postal de 5 dígitos). Lo comprueba validation al salir del campo."
    },
    {
      "name": "autocomplete",
      "type": "string",
      "description": "Qué dato personal es, para que el sistema lo autocomplete: los nombres de HTML («email», «tel», «given-name», «postal-code», «one-time-code»). Cada plataforma lo traduce en su documento. Obligatorio cuando el dato es de la persona (WCAG 1.3.5)."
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
    ],
    "clear-button": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "password-toggle": [
      "hover",
      "press",
      "keyboard-focus"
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
      },
      {
        "name": "clearLabel",
        "type": "string",
        "default": "Borrar",
        "description": "Nombre accesible del botón de borrar."
      },
      {
        "name": "showPasswordLabel",
        "type": "string",
        "default": "Mostrar contraseña",
        "description": "Nombre accesible de boton-contrasena con el texto oculto; con el texto visible se anuncia «Ocultar contraseña»."
      }
    ]
  },
  "events": [
    {
      "name": "onValueChange",
      "type": "event",
      "payload": "string",
      "description": "Se emite con cada cambio del texto, también al borrar con boton-borrar (con «»). Es el aviso de cambio de bindings.value. No se emite con disabled ni con readOnly."
    }
  ],
  "validation": {
    "checks": [
      "required",
      "minLength",
      "pattern"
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
      "Un dato por campo, con el config.type que le corresponde, para que el teclado y el autocompletado sean los correctos.",
      "Un dato con unidad la dice antes de escribir: en la etiqueta («Peso en kg») o en data.suffix.",
      "config.autocomplete en todo dato de la persona: nombre, correo, teléfono, dirección, código de un solo uso.",
      "En un registro, la etiqueta de la contraseña dice que se crea («Crea tu contraseña») y config.autocomplete es new-password; «Contraseña», con current-password, queda para iniciar sesión.",
      "El error se enseña al salir del campo y dice cómo corregirlo, en data.errorText.",
      "El ancho de la caja, proporcional al dato que se espera: un código postal no ocupa la pantalla entera.",
      "En las apps, config.size lg."
    ],
    "never": [
      "El placeholder como etiqueta o como única instrucción: desaparece al escribir.",
      "Texto de varias líneas: eso es un TextArea.",
      "Elegir entre opciones cerradas: eso es un Select.",
      "Una cantidad con botones de más y menos: eso es un NumberField.",
      "Un código de un solo uso en celdas: eso es un PinField.",
      "El color como única señal del error: data.errorText lo dice con palabras y lleva su icono.",
      "disabled para enseñar un dato que no se puede cambiar: eso es readOnly.",
      "Un icono que se pulsa en data.trailingIcon: los iconos son decorativos.",
      "Una ayuda que no cabe en dos líneas de data.helperText, en un Tooltip: va detrás de un Button tertiary debajo del campo que abre un Modal en web o un BottomSheet en las apps, como dice el Tooltip."
    ]
  },
  "openQuestions": [
    "Importes (config.type currency): ¿el máximo de 7 dígitos enteros que recomienda la documentación de las apps ($9,999,999) es una regla de negocio de Coppel, y se admiten centavos en todos los casos?",
    "Contraseña nueva (config.type password): ¿se quiere una lista de requisitos que marque en directo, mientras se escribe, cuáles se cumplen? Sería una parte nueva del TextField y una excepción a enseñar el error al salir del campo; la recomendación es dejar los requisitos en data.helperText, a la vista antes de escribir, y, si se añade la lista, que trate cada requisito como cumplido o pendiente, no como un error, y que anuncie el cambio sin mover el foco (WCAG 4.1.3).",
    "Registro: ¿se pide la contraseña nueva una sola vez, con el botón de ojo y sin un segundo campo para confirmarla? Es una decisión de seguridad de Coppel; la recomendación es pedirla una vez, porque el botón de ojo ya deja comprobar lo escrito, como en GOV.UK y Material 3."
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/text-field/text-field.contrato.json` | `7e865667fb801dd3afd61ed88154a52806f4c7db` |
| `componentes/text-field/text-field.guia.md` | `5f9dfb6cd3745d512ea0e5298e57ba2a493a4ef0` |
| `componentes/text-field/text-field.web.md` | `5566b1f705dbb5a1552d7fa13b7c7f5e78d1c2f1` |
| `tokens/componentes/text-field.tokens.json` | `dbfd64a1f8328e6be612e0374aeebb77d1d357a7` |
