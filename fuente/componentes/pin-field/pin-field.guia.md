# PinField

## Definición

> **Borrador.** Es una propuesta de /dsdd. No reproduce los PinInput y OTP de producción: es la mejor versión que se puede construir con los semánticos actuales. Los casos que tiene que cubrir salen de las páginas PinInput y OTP de Web y OTP / OtpFields de Android e iOS. Los nombres nativos marcados «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El PinField sirve para escribir un código corto de longitud fija: el código de verificación que llega por SMS o por correo, o un NIP. Reparte el código a la vista en una celda por carácter, para que se vea cuánto falta y se pueda revisar de un vistazo. La etiqueta va encima de las celdas; debajo van el texto de ayuda o el de error.

```ejemplo
partial focus helper: Código de verificación
```

Para las tecnologías de apoyo es **un solo campo de texto**, no una casilla por carácter: un nombre, un valor y un punto de tabulación. Se puede pegar el código entero y el sistema lo puede rellenar solo. Pertenece a la familia de campos y comparte con ella la etiqueta, el texto de ayuda, el de error y los tokens `field.*`. Sus vecinos:

- Para una contraseña, o un dato sin longitud fija, como un teléfono o un código postal, el TextField.
- Para una cantidad con botones de más y menos, el NumberField.

## Casos de uso

- Verificar un inicio de sesión, un cambio de datos o un pago con el código de un solo uso que llega por SMS o por correo: `config.autocomplete` `one-time-code`, el valor por defecto.
- Escribir un NIP de 4 dígitos: `config.length` 4, `config.mask` y `config.autocomplete` `off`.
- Un código con letras y dígitos, como el de una promoción: `config.type` `alphanumeric`.
- Mientras se comprueba un código completo: `state.readOnly`, para que no se pueda cambiar sin apagarlo.

En una pantalla de verificación va solo, con un título que diga qué se verifica, el texto de ayuda con el destino del código, el botón de continuar y, debajo, el de reenviar. Los textos de esa pantalla y el tiempo de reenvío son de la pantalla, no del componente.

## Cuándo usarlo

```ejemplo
filled helper: Código de verificación
```

- La etiqueta encima de las celdas, siempre visible y corta; la instrucción larga, en el texto de ayuda.
- Un código de un solo uso dice en el texto de ayuda adónde se ha enviado.
- Se puede pegar el código entero y el sistema puede rellenarlo: `config.autocomplete` `one-time-code` en todo código recibido por SMS o correo.
- El error dice qué hacer: «Escribe los 6 dígitos» si falta alguno, «Revisa el código o pide uno nuevo» si no es correcto.
- Reenviar el código es un botón aparte, debajo del campo.
- En las apps, `config.size` `lg`.

## Cuándo no usarlo

```ejemplo
masked helper: Código de verificación
```

- Cambiar de pantalla solo porque el código se ha completado, sin avisarlo antes (WCAG 3.2.2).
- Impedir pegar el código o el autocompletado del sistema (WCAG 3.3.8).
- Ocultar con `config.mask` un código de un solo uso: hay que poder revisarlo.
- Una contraseña o un código de más de 8 caracteres: eso es un TextField.
- Un dato que no tiene longitud fija, como un teléfono o un código postal: eso es un TextField.
- El color como única señal del error: `data.errorText` lo dice con palabras y lleva su icono.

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
