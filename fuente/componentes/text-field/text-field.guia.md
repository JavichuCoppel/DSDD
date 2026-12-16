# TextField

## Definición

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

## Casos de uso

- Formularios de registro, de envío y de cuenta: nombre, correo (`config.type` `email`), teléfono (`tel`) y dirección, cada uno con su `config.autocomplete`.
- Inicio de sesión: usuario y contraseña (`password`, con el botón de ojo).
- Registro: la contraseña nueva, con sus requisitos en `data.helperText`, a la vista antes de escribir.
- Importes en pesos mexicanos (`currency`): el campo pone «$» y da formato al importe («1,234.50»), y `bindings.value` guarda el número sin formato.
- Datos con unidad: peso o porcentaje, con `data.suffix`.
- Mostrar un dato que no se puede cambiar, pero que se puede copiar, como un número de cliente: `state.readOnly`.
- Filtros y tablas densas en web: `config.size` `sm`.

En un formulario, los campos van en una columna, en el orden en que la persona tiene los datos. La primera mitad de la etiqueta tiene que distinguirlos. Entre un campo y el siguiente hay `spacing.24`, más que `text-field.label-gap` y `text-field.helper-gap`: así el error de un campo no se lee junto a la etiqueta del siguiente.

## Cuándo usarlo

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

## Cuándo no usarlo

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
