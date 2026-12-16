# PinField · Web

**Versión del contrato:** 0.2.1 · **Categoría:** inputs · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Recoge un código corto de longitud fija, como un código de verificación de un solo uso o un NIP, repartido a la vista en una celda por carácter, con su etiqueta encima, su texto de ayuda y su error.

> **Borrador.** Es una propuesta de /dsdd. No reproduce los PinInput y OTP de producción: es la mejor versión que se puede construir con los semánticos actuales. Los casos que tiene que cubrir salen de las páginas PinInput y OTP de Web y OTP / OtpFields de Android e iOS. Los nombres nativos marcados «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El PinField sirve para escribir un código corto de longitud fija: el código de verificación que llega por SMS o por correo, o un NIP. Reparte el código a la vista en una celda por carácter, para que se vea cuánto falta y se pueda revisar de un vistazo. La etiqueta va encima de las celdas; debajo van el texto de ayuda o el de error.

```ejemplo
partial focus helper: Código de verificación
```

Para las tecnologías de apoyo es **un solo campo de texto**, no una casilla por carácter: un nombre, un valor y un punto de tabulación. Se puede pegar el código entero y el sistema lo puede rellenar solo. Pertenece a la familia de campos y comparte con ella la etiqueta, el texto de ayuda, el de error y los tokens `field.*`. Sus vecinos:

- Para una contraseña, o un dato sin longitud fija, como un teléfono o un código postal, el TextField.
- Para una cantidad con botones de más y menos, el NumberField.

Esta spec se genera desde `componentes/pin-field/pin-field.contrato.json`, `componentes/pin-field/pin-field.guia.md`, `componentes/pin-field/pin-field.web.md`, `tokens/componentes/pin-field.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- Verificar un inicio de sesión, un cambio de datos o un pago con el código de un solo uso que llega por SMS o por correo: `config.autocomplete` `one-time-code`, el valor por defecto.
- Escribir un NIP de 4 dígitos: `config.length` 4, `config.mask` y `config.autocomplete` `off`.
- Un código con letras y dígitos, como el de una promoción: `config.type` `alphanumeric`.
- Mientras se comprueba un código completo: `state.readOnly`, para que no se pueda cambiar sin apagarlo.

En una pantalla de verificación va solo, con un título que diga qué se verifica, el texto de ayuda con el destino del código, el botón de continuar y, debajo, el de reenviar. Los textos de esa pantalla y el tiempo de reenvío son de la pantalla, no del componente.

### Cuándo usarlo

```ejemplo
filled helper: Código de verificación
```

- La etiqueta encima de las celdas, siempre visible y corta; la instrucción larga, en el texto de ayuda.
- Un código de un solo uso dice en el texto de ayuda adónde se ha enviado.
- Se puede pegar el código entero y el sistema puede rellenarlo: `config.autocomplete` `one-time-code` en todo código recibido por SMS o correo.
- El error dice qué hacer: «Escribe los 6 dígitos» si falta alguno, «Revisa el código o pide uno nuevo» si no es correcto.
- Reenviar el código es un botón aparte, debajo del campo.
- En las apps, `config.size` `lg`.

### Cuándo no usarlo

```ejemplo
masked helper: Código de verificación
```

- Cambiar de pantalla solo porque el código se ha completado, sin avisarlo antes (WCAG 3.2.2).
- Impedir pegar el código o el autocompletado del sistema (WCAG 3.3.8).
- Ocultar con `config.mask` un código de un solo uso: hay que poder revisarlo.
- Una contraseña o un código de más de 8 caracteres: eso es un TextField.
- Un dato que no tiene longitud fija, como un teléfono o un código postal: eso es un TextField.
- El color como única señal del error: `data.errorText` lo dice con palabras y lleva su icono.

## Anatomía

```ejemplo
partial focus helper: Código de verificación
```

1. **Etiqueta** (`label`): `data.label`, encima de las celdas, en `pin-field.label.text` y en seminegrita (`pin-field.label-font-weight`).
2. **Celdas** (`cells`): la fila entera, que es un solo campo de texto. Al pulsar en cualquier punto, el foco va a la primera celda vacía; con el código completo, a la última.
3. **Celda** (`cell`): cada caja, con `pin-field.cell.bg`, `pin-field.cell.border`, `pin-field.cell.border-width` y `pin-field.radius`. Hay tantas como `config.length`.
4. **Valor** (`value`): el carácter de cada celda, centrado y en seminegrita (`pin-field.font-weight`), o un punto con `config.mask`.
5. **Texto de ayuda** (`helper-text`): `data.helperText`, debajo de las celdas.
6. **Texto de error** (`error-text`): `data.errorText` con el icono de error delante, en `pin-field.error.*`. Con `state.invalid`, ocupa el lugar del texto de ayuda.

**Otros tokens del componente.** Tipografía: `pin-field.label-font-size`, `pin-field.helper-font-size`, `pin-field.font-family`, `pin-field.helper-font-weight`, `pin-field.line-height`. Movimiento: `pin-field.transition-duration`, `pin-field.transition-easing`. Medidas: `pin-field.label-gap`, `pin-field.helper-gap`. Color: `pin-field.value.text.default`, `pin-field.value.text.disabled`, `pin-field.helper.text.default`, `pin-field.helper.text.disabled`, `pin-field.helper-icon`. Qué pinta cada uno lo dice su descripción en `pin-field.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `label` | text | Siempre | No | El nombre del código, encima de las celdas y siempre visible. Es el nombre accesible del campo. |
| `cells` | control | Siempre | Sí | La fila de celdas: un solo campo de texto que se pinta repartido en config.length celdas. Se pulsa en cualquier punto y pone el foco en la primera celda vacía. |
| `cell` | container | Siempre | No | Cada una de las cajas con borde de la fila, una por carácter. La que recibe el siguiente carácter lleva el borde de foco. |
| `value` | text | Siempre | No | El carácter escrito en cada celda, centrado. Con config.mask, un punto en su lugar. |
| `helper-text` | text | Con `data.helperText` | No | Texto de apoyo debajo de las celdas: adónde se ha enviado el código o de dónde sale. |
| `error-text` | text | Con `state.invalid` | No | Qué falta o qué está mal, con el icono de error delante, en el lugar del texto de ayuda. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, login-otp).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | Sí | `label` | — | El nombre del código, corto (hasta tres palabras), con mayúscula inicial y tildes, sin punto final, signos de exclamación o interrogación ni emojis («Código de verificación»). La instrucción larga va en helperText. Como mucho, 3 palabras. |
| `helperText` | string | — | — | No | `helper-text` | — | Texto de ayuda: adónde se ha enviado el código («Lo enviamos por SMS al celular que termina en 34») o de dónde sale. |
| `errorText` | string | — | — | No | `error-text` | — | Qué tiene que hacer la persona para corregir el error («Escribe los 6 dígitos» o «Revisa el código o pide uno nuevo»). Sustituye a helperText mientras state.invalid es true. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `value` | string | `` | `onValueChange` | `cells` | El código escrito, sin espacios ni guiones y como mucho de config.length caracteres. La persona lo cambia al escribir, al borrar, al pegarlo entero o con el autocompletado del sistema: se emite onValueChange con el código nuevo, y quien usa el componente lo guarda. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `type` | enum | `numeric` · `alphanumeric` | `numeric` | No | `value` | — | Qué caracteres admite: numeric, solo dígitos y con el teclado numérico; alphanumeric, letras sin tilde y dígitos, con el teclado general y en mayúsculas. Lo que no admite no entra, tampoco al pegar. |
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `cell` | `pin-field.size.*` | Lado de cada celda y tamaño del carácter, de los tokens pin-field.size.\*: sm para web densa, md por defecto en web y lg en las apps. |
| `length` | number | — | `6` | No | `cell` | — | Cuántos caracteres tiene el código y, por tanto, cuántas celdas se pintan: de 4 a 8. Al llegar a este número se emite onComplete. |
| `mask` | boolean | — | `false` | No | `value` | — | Pinta un punto en lugar de cada carácter, para un secreto que la persona sabe de memoria, como un NIP. Un código de un solo uso no se oculta: se copia de otro sitio y hay que poder revisarlo. |
| `autocomplete` | string | — | `one-time-code` | No | — | — | Qué dato es, para que el sistema lo rellene: «one-time-code» para un código recibido por SMS o correo, que es el valor por defecto; «off» para un NIP, que no se rellena solo. Cada plataforma lo traduce en su documento. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `invalid` | boolean | — | `false` | No | `cell` | — | Hay un error, del propio campo (código incompleto) o de quien lo comprueba (código incorrecto o caducado): todas las celdas pasan al borde de error y data.errorText sustituye al texto de ayuda. |
| `readOnly` | boolean | — | `false` | No | `cell` | — | Se ve y se puede seleccionar, pero no cambiar, como mientras se comprueba un código ya completo. Recibe el foco, a diferencia de disabled. Anula: `events.onValueChange`, `events.onComplete`, `state.invalid`. |
| `disabled` | boolean | — | `false` | No | — | — | No se puede usar ni enfocar. Debe explicarse por qué en la pantalla. Anula: `interactions`, `events.onValueChange`, `events.onComplete`, `state.invalid`, `state.readOnly`. |

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `cells` | `hover` · `focus` |

### accessibility · lo que se anuncia

Rol `textbox` · teclado: `activate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `hint` | string | — | — | No | — | — | Pista adicional que no está en la pantalla. Si hay helperText o errorText, ya se anuncian. |
| `positionLabel` | string | — | `Posición {posición} de {total}` | No | — | — | Lo que se anuncia de la celda donde va el siguiente carácter, con config.length como total («Posición 3 de 6»). Con el código completo se anuncia la última. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onValueChange` | event · lleva `string` | — | — | No | — | — | Se emite con cada cambio del código, también al pegarlo o al autocompletarlo entero. Es el aviso de cambio de bindings.value. No se emite con disabled ni con readOnly. |
| `onComplete` | event · lleva `string` | — | — | No | — | — | Se emite una vez cuando el código llega a config.length caracteres, con el código entero, se haya escrito, pegado o autocompletado. Sirve para comprobarlo o habilitar el envío, no para cambiar de pantalla sin avisar. No se emite con disabled ni con readOnly. |

### validation · cómo se valida

Comprueba `required`. Enseña el error al `submit`, activa `state.invalid` y lo explica con `data.errorText`.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `state.invalid` = `true` | que esté `data.errorText` | error | Un error necesita su texto: data.errorText dice qué hacer. |
| `config.autocomplete` = `one-time-code` | que esté `data.helperText` | warning | Un código de un solo uso dice en data.helperText adónde se ha enviado. |

## Variantes y jerarquías

```ejemplo
filled sm: Código
filled md: Código
filled lg: Código
masked: NIP
```

El PinField no tiene variantes de jerarquía. Lo que cambia es qué caracteres admite (`config.type`), cuántas celdas tiene (`config.length`), si los oculta (`config.mask`) y el tamaño (`config.size`).

| `config.type` | Teclado y caracteres | Cuándo |
|---|---|---|
| `numeric` | Teclado numérico; solo dígitos | Códigos de verificación y NIP, el caso general |
| `alphanumeric` | Teclado general; letras sin tilde y dígitos, que se pintan en mayúsculas | Códigos con letras |

| Tamaño | Lado de la celda | Carácter | Cuándo |
|---|---|---|---|
| `sm` | `pin-field.size.sm.box` | `font-size.body.md` | Web densa, como un panel lateral |
| `md` | `pin-field.size.md.box` | `font-size.body.lg` | Por defecto en web |
| `lg` | `pin-field.size.lg.box` | `font-size.body.lg` | Apps, y pantallas de verificación en web |

`config.length` va de 4 a 8. Las celdas son cuadradas y se separan con `pin-field.size.<tamaño>.gap`; si no caben en el ancho disponible, se estrechan y conservan el alto, y la fila no pasa nunca a dos líneas.

## Estados

```ejemplo
empty helper: Vacío
partial focus helper: Escribiendo
empty hover helper: Con el cursor
filled helper: Completo
invalid: Con error
read-only helper: Comprobando
filled disabled helper: Deshabilitado
```

| Estado | Qué pasa |
|---|---|
| Reposo | Todas las celdas con borde de 1 px en `pin-field.cell.border.default`, con al menos 3:1 sobre la superficie. Las vacías no llevan nada dentro: ningún guion ni marcador que se confunda con un carácter. |
| Hover | El borde de todas las celdas oscurece a `pin-field.cell.border.hover`. Solo con cursor. |
| Foco | La celda que recibe el siguiente carácter pasa a 2 px y a `pin-field.cell.border.focus`; las demás no cambian. Cambian a la vez el grosor y el color, así que no depende solo del color. Llega por cualquier medio (`focus`), también al tocar. |
| Escribiendo | Cada carácter ocupa su celda y el foco pasa a la siguiente. Retroceso borra el último. Al pegar o al autocompletar, el código se reparte en las celdas: los espacios y los guiones se quitan, y lo que `config.type` no admite no entra. |
| Completo | Al llegar a `config.length` caracteres se emite `onComplete` una vez, con el código entero. El foco se queda en la última celda. |
| Error | `state.invalid`: todas las celdas con borde de 2 px en `pin-field.cell.border.invalid`, y `data.errorText` con su icono en lugar de la ayuda. Lo activa `validation` al enviar un código incompleto, o lo declara quien usa el componente si el código no es correcto o ha caducado. El código no se borra solo: al volver a escribir, quien lo usa quita el error. |
| Solo lectura | `state.readOnly`: celdas en `pin-field.cell.bg.read-only` con el mismo borde que el reposo, que da 3:1. Se puede enfocar y seleccionar, pero no escribir; sin hover, sin `onComplete` y sin error. Es el estado mientras se comprueba el código. |
| Deshabilitado | `state.disabled`: gris, sin interacciones ni eventos. Gana a todos los demás estados, también al error y a la solo lectura. |

### En Web

`:hover` y `:focus-within` de la fila y los atributos `data-invalid`, `data-readonly` y `data-disabled` de Chakra cambian los tokens `pin-field.cell.*`. La celda con el foco se calcula con la posición del cursor del `input` (`selectionStart`).

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `pin-field.cell.bg.default` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `pin-field.cell.bg.hover` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `pin-field.cell.bg.focus` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `pin-field.cell.bg.read-only` | color | `surface.background.subtle` | #E3E3E3 | #1A1A1A | — |
| `pin-field.cell.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | — |
| `pin-field.cell.border.default` | color | `field.border.strong` | #6B6B6B | #8C8C8C | 3:1 sobre las tres superficies en los dos temas (WCAG 1.4.11): el borde es lo único que dibuja una celda vacía. |
| `pin-field.cell.border.hover` | color | `field.border.hover` | #2E2E2E | #C9C9C9 | — |
| `pin-field.cell.border.focus` | color | `field.border.focus` | #1C42E8 | #758BEC | Solo en la celda que recibe el siguiente carácter. |
| `pin-field.cell.border.invalid` | color | `border.states.error.deep` | #A1221A | #FFAFAA | En todas las celdas: el error es del código entero. |
| `pin-field.cell.border.read-only` | color | `field.border.strong` | #6B6B6B | #8C8C8C | El mismo que el reposo: el solo lectura recibe el foco, y WCAG 1.4.11 solo exime a lo inactivo. |
| `pin-field.cell.border.disabled` | color | `field.border.disabled` | #B5B5B5 | #4A4A4A | — |
| `pin-field.cell.border-width.default` | dimension | `border-width.1` | 1px | 1px | — |
| `pin-field.cell.border-width.focus` | dimension | `border-width.2` | 2px | 2px | En la celda con el foco y en todas con error: el grosor y el color cambian a la vez, así que no depende solo del color. |
| `pin-field.value.text.default` | color | `field.text.default` | #081754 | #E3E3E3 | — |
| `pin-field.value.text.disabled` | color | `field.text.disabled` | #8C8C8C | #6B6B6B | — |
| `pin-field.label.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `pin-field.label.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `pin-field.helper.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `pin-field.helper.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `pin-field.error.text` | color | `text.states.error.deep` | #A1221A | #FFAFAA | — |
| `pin-field.error.icon` | color | `icon.states.error.deep` | #A1221A | #FFAFAA | — |
| `pin-field.size.sm.box` | dimension | `size.control.sm` | 32px | 32px | Lado de la celda. |
| `pin-field.size.sm.gap` | dimension | `spacing.6` | 6px | 6px | Entre celdas. |
| `pin-field.size.sm.font-size` | dimension | `font-size.body.md` | 14px | 14px | Carácter de la celda. |
| `pin-field.size.md.box` | dimension | `size.control.md` | 40px | 40px | — |
| `pin-field.size.md.gap` | dimension | `spacing.8` | 8px | 8px | — |
| `pin-field.size.md.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `pin-field.size.lg.box` | dimension | `size.control.lg` | 48px | 48px | — |
| `pin-field.size.lg.gap` | dimension | `spacing.8` | 8px | 8px | — |
| `pin-field.size.lg.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `pin-field.radius` | dimension | `rounded.sm` | 8px | 8px | Radio de cada celda, el mismo en los tres tamaños y el mismo que el de los demás campos. |
| `pin-field.label-gap` | dimension | `spacing.6` | 6px | 6px | Entre la etiqueta y las celdas. |
| `pin-field.helper-gap` | dimension | `spacing.4` | 4px | 4px | Entre las celdas y el texto de ayuda o de error. |
| `pin-field.label-font-size` | dimension | `font-size.label.md` | 14px | 14px | Etiqueta, en los tres tamaños. |
| `pin-field.helper-font-size` | dimension | `font-size.body.sm` | 12px | 12px | Texto de ayuda y de error. |
| `pin-field.helper-icon` | dimension | `size.icon.sm` | 16px | 16px | Icono del texto de error. |
| `pin-field.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `pin-field.label-font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Etiqueta en seminegrita, como en los demás campos. |
| `pin-field.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Carácter de la celda, en seminegrita: es texto de un control y se lee suelto, sin palabra que lo apoye. |
| `pin-field.helper-font-weight` | fontWeight | `font-weight.body` | 400 | 400 | Texto de ayuda y de error. |
| `pin-field.line-height` | number | `line-height.body` | 1.5 | 1.5 | — |
| `pin-field.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | — |
| `pin-field.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | — |

## Contenido

Guía de voz: contenido/mensajes-de-error. Límites: `label`, como mucho 3 palabras.

## Accesibilidad

- El rol es `textbox`. El nombre accesible es `data.label`, que siempre está en pantalla. Las celdas son dibujo: el lector de pantalla oye un solo campo, con un solo valor, y la tecla de tabulación entra y sale de él una sola vez.
- Además del valor, se anuncia la posición de la celda donde va el siguiente carácter, con `accessibility.positionLabel` («Posición 3 de 6»). Con `config.mask`, el valor se anuncia como caracteres ocultos y no se lee en voz alta.
- El texto de ayuda o el de error se anuncian después del nombre. El error se anuncia también al aparecer, y el campo queda marcado como no válido.
- Se puede pegar el código entero y el sistema lo puede rellenar (`config.autocomplete` `one-time-code`): copiar un código de un SMS a mano es una prueba de memoria, y WCAG 3.3.8 pide que haya otra forma. `one-time-code` no está en la lista de propósitos de WCAG 1.3.5: se usa por 3.3.8.
- Completar el código no cambia de pantalla por sí solo (WCAG 3.2.2). `onComplete` puede comprobarlo, y si al comprobarlo cambia la pantalla, el texto de ayuda lo dice antes.
- Con `numeric`, el teclado es el numérico en las tres plataformas.
- El área que se pulsa es la fila entera, con la mínima de cada plataforma; el valor está en cada documento de plataforma.
- El borde de reposo, el de solo lectura, el de foco y el de error dan al menos 3:1 sobre las tres superficies en Coppel Light y Coppel Dark (WCAG 1.4.11); el más justo, el de reposo sobre `surface.background.primary`, con 3,22:1 en Light. Por eso el reposo usa `field.border.strong` y no `field.border.default`, que se queda en 2,03:1. La etiqueta, el carácter, la ayuda y el error dan 4,5:1; el más justo, el error, con 4,60:1 sobre `surface.background.primary` en Light.
- Lo comprobado: el contraste, con `validar.mjs` y con un cálculo aparte sobre los JSON de tokens, en los dos temas. No se ha probado con lector de pantalla, ni el autocompletado en un dispositivo, así que esta guía no lo certifica.

### En Web

- **Nivel WCAG:** AA · **Rol:** `textbox` (el del `input` nativo)

**Interacción con teclado**

- Tab entra en el campo una vez y sale al siguiente elemento.
- Retroceso borra el último carácter; las flechas mueven el cursor entre celdas.

**Lector de pantalla**

- Lee la etiqueta, el valor, la posición («Posición 3 de 6») y el texto de ayuda o de error, por `aria-describedby`.
- Con `config.mask`, el valor se anuncia como oculto.
- El texto de error se anuncia al aparecer.

**Atributos ARIA**

- `aria-invalid` con `state.invalid` y `aria-describedby` hacia la ayuda, el error y la posición. Los pone `Field.Root`; la posición, el DS.

## Reglas: siempre y nunca

### Siempre

- La etiqueta encima de las celdas, siempre visible y corta; la instrucción larga, en el texto de ayuda.
- Un código de un solo uso dice en el texto de ayuda adónde se ha enviado.
- Se puede pegar el código entero y el sistema puede rellenarlo: config.autocomplete one-time-code en todo código recibido por SMS o correo.
- El error dice qué hacer: «Escribe los 6 dígitos» si falta alguno, «Revisa el código o pide uno nuevo» si no es correcto.
- Reenviar el código es un botón aparte, debajo del campo.
- En las apps, config.size lg.

### Nunca

- Cambiar de pantalla solo porque el código se ha completado, sin avisarlo antes (WCAG 3.2.2).
- Impedir pegar el código o el autocompletado del sistema (WCAG 3.3.8).
- Ocultar con config.mask un código de un solo uso: hay que poder revisarlo.
- Una contraseña o un código de más de 8 caracteres: eso es un TextField.
- Un dato que no tiene longitud fija, como un teléfono o un código postal: eso es un TextField.
- El color como única señal del error: data.errorText lo dice con palabras y lleva su icono.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.3.0 | 14/12/2026 | DsPinField de @coppel/dsdd/componentes, sobre Field de Chakra UI v3 con un solo Input y celdas visuales propias |

#### Cómo se llama cada parte del contrato

| Contrato | `DsPinField` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en el `input` |
| `data.label` | `Field.Label` |
| `data.helperText` | `Field.HelperText` |
| `data.errorText` | `Field.ErrorText`, con el icono de error delante |
| `bindings.value` | `value` |
| `config.type` | `inputMode="numeric"` y `pattern="[0-9]*"` con `numeric`; `inputMode="text"` y `autoCapitalize="characters"` con `alphanumeric`. El `input` siempre es `type="text"` |
| `config.size` | `size` (receta del DS) |
| `config.length` | `maxLength` del `input` y número de celdas que pinta la receta |
| `config.mask` | `mask`: el DS pinta `•` en cada celda visual (aria-hidden) y el `input` pasa a `type="password"` para que el lector de pantalla lo anuncie como campo oculto |
| `config.autocomplete` | `autoComplete` (`one-time-code` u `off`) |
| `state.invalid` | `invalid` en `Field.Root` |
| `state.readOnly` | `readOnly` en `Field.Root` |
| `state.disabled` | `disabled` en `Field.Root` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |
| `accessibility.positionLabel` | Texto del DS fuera de la vista (`hidden`), enlazado con `aria-describedby` del `input` y actualizado con `useState` al cambiar el cursor (`selectionStart`); la plantilla interpola `{posición}` y `{total}` |
| `events.onValueChange` | `onValueChange`, con el código ya limpio (sin espacios ni guiones) |
| `events.onComplete` | `onComplete`, propio del DS, con el código entero |

#### Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` | `string` | — | Lo que envía el formulario HTML. Compose y SwiftUI no envían formularios. |

#### Variantes

Sin variantes: la receta del DS pinta los tres tamaños con `pin-field.size.*` y tantas celdas como `config.length`. Las celdas son `div` con `aria-hidden="true"` encima de un `input` transparente que ocupa toda la fila.

#### Área táctil y texto

- **Área de pulsación:** toda la fila de celdas es el `input`, con un área de 24 × 24 px como mínimo, la de WCAG 2.5.8; mide `pin-field.size.<tamaño>.box` de alto.
- El carácter no baja de `font-size.body.lg` en `md` y `lg`: por debajo, Safari de iOS amplía la página al enfocar. `sm` es solo para escritorio.
- Con la letra del navegador ampliada, las celdas crecen en alto y en ancho hasta llenar la fila; la etiqueta y los textos de debajo pasan a varias líneas.

#### Reglas de la plataforma

- Un `input` por campo, nunca uno por celda: el autocompletado y el gestor de contraseñas rellenan un campo, y pegar el código entero funciona sin repartirlo.
- Al pegar, el DS quita espacios y guiones y descarta lo que `config.type` no admite antes de emitir `onValueChange`.
- La API WebOTP (`navigator.credentials.get({ otp })`) es opcional y la usa la pantalla, no el componente: el componente solo recibe el valor vía `value` / `onValueChange`.
- `onComplete` no envía el formulario.

## Ejemplos de uso

#### Código de verificación

```
import { DsPinField } from '@coppel/dsdd/componentes'

const [codigo, setCodigo] = useState('')

<DsPinField
  label="Código de verificación"
  length={6}
  autoComplete="one-time-code"
  helperText="Lo enviamos por SMS al celular que termina en 34"
  errorText="Revisa el código o pide uno nuevo"
  value={codigo}
  onValueChange={setCodigo}
  onComplete={comprobarCodigo}
  data-testid="login-otp"
/>
```

#### NIP

```
<DsPinField label="NIP" length={4} mask autoComplete="off" />
```

## Traducción a Figma

Component set `PinField`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `type` | variante | `numeric` · `alphanumeric` | `config.type` |
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `value` | variante | valores de ejemplo | `bindings.value` |
| `state` | variante | los estados de la plataforma | interactions |
| `mask` | variante | `false` · `true` | `config.mask` |
| `label` | texto | — | `data.label` |
| `showHelperText` | booleano | — | `data.helperText`: enseña `helper-text` |
| `helperText` | texto | — | `data.helperText` |
| `errorText` | texto | — | `data.errorText` |

**Sin propiedad propia en Figma:**

- `config.length`: es un dato de configuración, no cambia el máster
- `config.autocomplete`: es un dato de configuración, no cambia el máster
- `state.invalid`: es el valor `invalid` de la variante `state`
- `state.readOnly`: es el valor `read-only` de la variante `state`
- `state.disabled`: es el valor `disabled` de la variante `state`

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `pin-field`: 43 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 14/11/2026 · **La mejor versión, no la de hoy.** El responsable del sistema de diseño pidió construir la mejor versión con los tokens actuales (13/11/2026). Las páginas PinInput y OTP de Web y OTP / OtpFields de las apps sirven de inventario de casos: tamaños, estados, máscara, longitud de 6, texto de ayuda y accesibilidad por celda. No son un modelo. El inventario está en `03 …/Componentes/pin-field/inventario.md`.
- 14/11/2026 · **El mismo nombre en los tres repositorios:** `DsPinField` en Chakra y Compose y `DSPinField` en UIKit y SwiftUI, como el resto de la familia (`DsTextField`, `DsNumberField`). Web deja de llamarlo PinInput; el OTP de las apps, OtpFields, pasa a ser este componente con `config.autocomplete` `one-time-code`. «Field» repite el sufijo de la familia de campos, que comparte la etiqueta, la ayuda y el error.
- 14/11/2026 · **Un solo campo, pintado en celdas, y no un campo por celda.** GOV.UK aconseja, para un código que no se sabe de memoria, separar los caracteres a la vista dentro de un campo («Codes and sequences» de su Text input). El autocompletado del sistema (`autocomplete="one-time-code"` en web, `textContentType` `.oneTimeCode` en iOS y el autocompletado de Android) rellena un campo, no seis. Pegar el código entero funciona sin repartirlo a mano. Y el lector de pantalla oye un dato, no seis casillas. La accesibilidad por celda de las apps de producción («Posición 1 de 6», «Editar casilla») se conserva como posición del cursor (`accessibility.positionLabel`), no como seis campos.
- 14/11/2026 · **La base de cada plataforma es su campo de texto, no un componente de celdas.** En Compose, un `BasicTextField` con un `decorationBox` que pinta las celdas; en SwiftUI y UIKit, un `TextField` o un `UITextField`; en web, un `input` dentro del `Field` de Chakra. Se descarta el `PinInput` de Chakra UI v3, aunque ya trae `otp`, `mask` y `onValueComplete`: pinta un `input` por celda (`PinInput.Input` con su `index`), así que el lector de pantalla oye seis campos, y su `autoSubmit` envía el formulario al completarse, que es lo que prohíbe la decisión siguiente. De él se toman los nombres de las ideas: la máscara, el código de un solo uso y el aviso al completarse.
- 14/11/2026 · **`onComplete` no envía solo.** Avisa de que el código está completo, con el código, para comprobarlo o para habilitar el botón de continuar. Cambiar de pantalla al completarlo, sin avisar, incumple WCAG 3.2.2 (cambio de contexto al introducir datos).
- 14/11/2026 · **El error se enseña al enviar** (`validation.showOn` `submit`), no al salir del campo como en el TextField: quien espera el código sale de la app o de la pestaña para leer el SMS, y un error al salir le saltaría a mitad. El código incorrecto o caducado no es una comprobación del campo: lo declara quien lo comprueba, con `state.invalid` y `data.errorText`.
- 14/11/2026 · **Sin `config.required`:** un código siempre se pide entero. `validation.checks` nombra `required` porque la lista de la norma no tiene una comprobación de «completo»; aquí significa «con `config.length` caracteres». Es un hueco de la norma, en el informe.
- 14/11/2026 · **Tres tamaños, `sm`, `md` y `lg`, con los `size.control` de la familia**, y la celda cuadrada. Fuera el tamaño xs de producción, que es demasiado pequeño para tocar y para leer. Las apps usan `lg`.
- 14/11/2026 · **Las celdas se estrechan antes que partir la fila.** Seis celdas `lg` con sus separaciones no caben en el ancho útil de un teléfono estrecho; la celda pierde ancho y conserva el alto, y el área que se pulsa es la fila entera, así que no baja del mínimo de la plataforma.
- 14/11/2026 · **Carácter en `font-size.body.lg` y seminegrita** (`font-weight.label`). Es el tamaño del valor del TextField, y en web no baja de 16 px en `md` y `lg`, porque por debajo Safari de iOS amplía la página al enfocar. No hay un semántico de tamaño mayor para el texto de un control, y la fase no crea ninguno. La seminegrita porque cada carácter se lee suelto, sin una palabra que lo apoye.
- 14/11/2026 · **Sin estado de éxito**, como el resto de la familia: el código correcto lleva a la pantalla siguiente, y el verde junto al rojo del error depende del color.
- 14/11/2026 · **Sin marcador en las celdas vacías.** Producción pinta un punto en el PinInput de Web; aquí el punto es la máscara de un NIP, y un marcador en la vacía se confundiría con él. La celda vacía es solo su borde, con 3:1.
- 14/11/2026 · **`config.mask` solo para un NIP.** Un código de un solo uso se copia de otro sitio y hay que poder revisarlo carácter a carácter.
- 14/11/2026 · **`config.length` de 4 a 8.** Por debajo de 4 no es un código; por encima, las celdas dejan de ayudar a contar y el dato es un TextField. La longitud que usa Coppel es una pregunta de negocio, en `openQuestions`.
- 14/11/2026 · **El error en tono deep** (`border.states.error.deep` y `text.states.error.deep`) y el reposo en `field.border.strong`, como el TextField, por el contraste medido.
- 14/11/2026 · Todas estas decisiones son propuesta de /dsdd, con la regla de construir la mejor versión que fijó el responsable del sistema de diseño. Quedan PENDIENTES de revisar con Diseño y con el equipo de desarrollo.

## Preguntas abiertas

- Longitud de los códigos de Coppel: ¿el código de verificación tiene siempre 6 dígitos y el NIP 4, en todos los canales? ¿Hay algún código con letras?
- Caducidad y reenvío: ¿cuánto dura un código, cuánto hay que esperar para pedir otro (producción enseña «Reenviar código en 1:00») y cuántos intentos fallidos se admiten antes de bloquear?
- Canales: ¿por qué medios llega el código (SMS, correo, WhatsApp) y qué texto lleva el mensaje? El autocompletado del SMS en web y en Android pide que el mensaje acabe con el dominio de Coppel o con la huella de la app.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta de /dsdd. Sustituye a `PinInput` y al `.OTP Field` de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 14/12/2026 | Beta | Componente React `DsPinField` implementado (CDS-T116 F5, T3): un solo `input` transparente con celdas visuales `aria-hidden`, `type="password"` con `mask`, `positionLabel` vía `useState` + `hidden span`, API WebOTP confirmada como responsabilidad de la pantalla; resueltos los tres «por confirmar» |

## Contrato completo · JSON

Contenido íntegro de `componentes/pin-field/pin-field.contrato.json`, con SHA-1 `f0ad5091b5afbcb743bb0d1c32e619d2b9cc4fd4`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "pin-field",
  "name": "PinField",
  "version": "0.2.1",
  "category": "inputs",
  "description": "Recoge un código corto de longitud fija, como un código de verificación de un solo uso o un NIP, repartido a la vista en una celda por carácter, con su etiqueta encima, su texto de ayuda y su error.",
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
      "description": "El nombre del código, encima de las celdas y siempre visible. Es el nombre accesible del campo."
    },
    {
      "name": "cells",
      "kind": "control",
      "required": true,
      "interactive": true,
      "description": "La fila de celdas: un solo campo de texto que se pinta repartido en config.length celdas. Se pulsa en cualquier punto y pone el foco en la primera celda vacía."
    },
    {
      "name": "cell",
      "kind": "container",
      "required": true,
      "description": "Cada una de las cajas con borde de la fila, una por carácter. La que recibe el siguiente carácter lleva el borde de foco."
    },
    {
      "name": "value",
      "kind": "text",
      "required": true,
      "description": "El carácter escrito en cada celda, centrado. Con config.mask, un punto en su lugar."
    },
    {
      "name": "helper-text",
      "kind": "text",
      "presentWhen": "data.helperText",
      "description": "Texto de apoyo debajo de las celdas: adónde se ha enviado el código o de dónde sale."
    },
    {
      "name": "error-text",
      "kind": "text",
      "presentWhen": "state.invalid",
      "description": "Qué falta o qué está mal, con el icono de error delante, en el lugar del texto de ayuda."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, login-otp)."
  },
  "data": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "label",
      "maxWords": 3,
      "description": "El nombre del código, corto (hasta tres palabras), con mayúscula inicial y tildes, sin punto final, signos de exclamación o interrogación ni emojis («Código de verificación»). La instrucción larga va en helperText."
    },
    {
      "name": "helperText",
      "type": "string",
      "part": "helper-text",
      "description": "Texto de ayuda: adónde se ha enviado el código («Lo enviamos por SMS al celular que termina en 34») o de dónde sale."
    },
    {
      "name": "errorText",
      "type": "string",
      "part": "error-text",
      "description": "Qué tiene que hacer la persona para corregir el error («Escribe los 6 dígitos» o «Revisa el código o pide uno nuevo»). Sustituye a helperText mientras state.invalid es true."
    }
  ],
  "bindings": [
    {
      "name": "value",
      "type": "string",
      "default": "",
      "changeEvent": "onValueChange",
      "part": "cells",
      "description": "El código escrito, sin espacios ni guiones y como mucho de config.length caracteres. La persona lo cambia al escribir, al borrar, al pegarlo entero o con el autocompletado del sistema: se emite onValueChange con el código nuevo, y quien usa el componente lo guarda."
    }
  ],
  "config": [
    {
      "name": "type",
      "type": "enum",
      "values": [
        "numeric",
        "alphanumeric"
      ],
      "default": "numeric",
      "part": "value",
      "description": "Qué caracteres admite: numeric, solo dígitos y con el teclado numérico; alphanumeric, letras sin tilde y dígitos, con el teclado general y en mayúsculas. Lo que no admite no entra, tampoco al pegar."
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
      "part": "cell",
      "tokens": [
        "pin-field.size.*"
      ],
      "description": "Lado de cada celda y tamaño del carácter, de los tokens pin-field.size.*: sm para web densa, md por defecto en web y lg en las apps."
    },
    {
      "name": "length",
      "type": "number",
      "default": 6,
      "part": "cell",
      "description": "Cuántos caracteres tiene el código y, por tanto, cuántas celdas se pintan: de 4 a 8. Al llegar a este número se emite onComplete."
    },
    {
      "name": "mask",
      "type": "boolean",
      "default": false,
      "part": "value",
      "description": "Pinta un punto en lugar de cada carácter, para un secreto que la persona sabe de memoria, como un NIP. Un código de un solo uso no se oculta: se copia de otro sitio y hay que poder revisarlo."
    },
    {
      "name": "autocomplete",
      "type": "string",
      "default": "one-time-code",
      "description": "Qué dato es, para que el sistema lo rellene: «one-time-code» para un código recibido por SMS o correo, que es el valor por defecto; «off» para un NIP, que no se rellena solo. Cada plataforma lo traduce en su documento."
    }
  ],
  "state": [
    {
      "name": "invalid",
      "type": "boolean",
      "default": false,
      "part": "cell",
      "description": "Hay un error, del propio campo (código incompleto) o de quien lo comprueba (código incorrecto o caducado): todas las celdas pasan al borde de error y data.errorText sustituye al texto de ayuda."
    },
    {
      "name": "readOnly",
      "type": "boolean",
      "default": false,
      "part": "cell",
      "description": "Se ve y se puede seleccionar, pero no cambiar, como mientras se comprueba un código ya completo. Recibe el foco, a diferencia de disabled.",
      "overrides": [
        "events.onValueChange",
        "events.onComplete",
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
        "events.onComplete",
        "state.invalid",
        "state.readOnly"
      ]
    }
  ],
  "interactions": {
    "cells": [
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
      },
      {
        "name": "positionLabel",
        "type": "string",
        "default": "Posición {posición} de {total}",
        "description": "Lo que se anuncia de la celda donde va el siguiente carácter, con config.length como total («Posición 3 de 6»). Con el código completo se anuncia la última."
      }
    ]
  },
  "events": [
    {
      "name": "onValueChange",
      "type": "event",
      "payload": "string",
      "description": "Se emite con cada cambio del código, también al pegarlo o al autocompletarlo entero. Es el aviso de cambio de bindings.value. No se emite con disabled ni con readOnly."
    },
    {
      "name": "onComplete",
      "type": "event",
      "payload": "string",
      "description": "Se emite una vez cuando el código llega a config.length caracteres, con el código entero, se haya escrito, pegado o autocompletado. Sirve para comprobarlo o habilitar el envío, no para cambiar de pantalla sin avisar. No se emite con disabled ni con readOnly."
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
        "config.autocomplete": "one-time-code"
      },
      "require": {
        "present": "data.helperText"
      },
      "severity": "warning",
      "message": "Un código de un solo uso dice en data.helperText adónde se ha enviado."
    }
  ],
  "content": {
    "guideline": "contenido/mensajes-de-error"
  },
  "rules": {
    "always": [
      "La etiqueta encima de las celdas, siempre visible y corta; la instrucción larga, en el texto de ayuda.",
      "Un código de un solo uso dice en el texto de ayuda adónde se ha enviado.",
      "Se puede pegar el código entero y el sistema puede rellenarlo: config.autocomplete one-time-code en todo código recibido por SMS o correo.",
      "El error dice qué hacer: «Escribe los 6 dígitos» si falta alguno, «Revisa el código o pide uno nuevo» si no es correcto.",
      "Reenviar el código es un botón aparte, debajo del campo.",
      "En las apps, config.size lg."
    ],
    "never": [
      "Cambiar de pantalla solo porque el código se ha completado, sin avisarlo antes (WCAG 3.2.2).",
      "Impedir pegar el código o el autocompletado del sistema (WCAG 3.3.8).",
      "Ocultar con config.mask un código de un solo uso: hay que poder revisarlo.",
      "Una contraseña o un código de más de 8 caracteres: eso es un TextField.",
      "Un dato que no tiene longitud fija, como un teléfono o un código postal: eso es un TextField.",
      "El color como única señal del error: data.errorText lo dice con palabras y lleva su icono."
    ]
  },
  "openQuestions": [
    "Longitud de los códigos de Coppel: ¿el código de verificación tiene siempre 6 dígitos y el NIP 4, en todos los canales? ¿Hay algún código con letras?",
    "Caducidad y reenvío: ¿cuánto dura un código, cuánto hay que esperar para pedir otro (producción enseña «Reenviar código en 1:00») y cuántos intentos fallidos se admiten antes de bloquear?",
    "Canales: ¿por qué medios llega el código (SMS, correo, WhatsApp) y qué texto lleva el mensaje? El autocompletado del SMS en web y en Android pide que el mensaje acabe con el dominio de Coppel o con la huella de la app."
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/pin-field/pin-field.contrato.json` | `f0ad5091b5afbcb743bb0d1c32e619d2b9cc4fd4` |
| `componentes/pin-field/pin-field.guia.md` | `bcc201e5dfb30cbd173e8a0da82ae3e53359dabc` |
| `componentes/pin-field/pin-field.web.md` | `93140edd643ad9c028111713b6d8271f9ff4b78b` |
| `tokens/componentes/pin-field.tokens.json` | `4df85da141c1f5bc04ffe720c2b954ffc8116889` |
