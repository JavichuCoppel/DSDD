# DatePicker · Web

**Versión del contrato:** 0.2.4 · **Categoría:** inputs · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Campo para elegir un día, normalmente futuro (una entrega, una cita, un pago): se escribe en DD/MM/AAAA o se elige en un calendario que abre su botón, con la etiqueta encima, su texto de ayuda y su error.

> **Borrador.** Es una propuesta de /dsdd. No reproduce los date pickers de producción: es la mejor versión que se puede construir con los semánticos actuales, con la misma anatomía de campo que el TextField. Los casos que tiene que cubrir salen del kit de Material 3 de Android (página DatePickers), del Date Picker de Apple en iOS y del campo de fecha del cotizador de PISyS en Web, que no tiene página propia. Los nombres nativos marcados «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El DatePicker sirve para elegir **un día**, casi siempre futuro: la fecha de entrega, la de una cita o la de un pago. La etiqueta va encima de la caja, y la fecha se escribe en DD/MM/AAAA o se elige en un calendario que abre el botón del final de la caja. Sin foco, la fecha elegida se lee en texto: «17 de agosto de 2026».

```ejemplo
filled required helper: Fecha de entrega
```

Comparte con el TextField la etiqueta, la marca de obligatorio, la caja, el texto de ayuda, el de error y los tokens `field.*`. La diferencia es el dato: un día de un calendario, con un primer y un último día que pone cada producto (`config.min` y `config.max`). Para escribir un texto libre está el TextField; para elegir de una lista cerrada, el Select.

Esta spec se genera desde `componentes/date-picker/date-picker.contrato.json`, `componentes/date-picker/date-picker.guia.md`, `componentes/date-picker/date-picker.web.md`, `tokens/componentes/date-picker.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- La fecha de entrega de un pedido, entre los días que ofrece la logística.
- La fecha de una cita: recoger en tienda, una visita técnica, una consulta.
- La fecha de un pago o de un recordatorio de pago.

En un formulario va en la misma columna que los TextField, con el mismo `config.size`. Lo normal es que el día esté en las próximas semanas, así que el calendario se abre en el mes del día elegido o, sin ninguno, en el de hoy.

### Cuándo usarlo

```ejemplo
empty helper: Fecha de cita
```

- La etiqueta encima de la caja, siempre visible: corta, con mayúscula inicial y sin punto final.
- Un solo día, normalmente futuro: la entrega, la cita o el pago. `config.min` y `config.max` los pone cada producto.
- `data.helperText` dice entre qué días se puede elegir cuando hay `config.min` o `config.max`.
- `data.helperText` dice también el formato, DD/MM/AAAA, que así sigue a la vista mientras se escribe: el placeholder desaparece con el primer número («Ejemplo: 25/08/2026. Elige un día entre el 17 y el 30 de agosto»), con el ejemplo como en los mensajes de error.
- El error se enseña al salir del campo y dice cómo corregirlo, en `data.errorText`.
- El mismo `config.size` que el resto de campos del formulario; en las apps, `lg`.

### Cuándo no usarlo

```ejemplo
invalid: Fecha de nacimiento
```

- Un periodo con fecha de inicio y de fin: el DatePicker elige un día.
- Una fecha lejana en el pasado, como la de nacimiento: eso se escribe en un TextField, sin calendario.
- Una hora: el DatePicker no la lleva.
- `config.displayFormat` `short` con una fecha que puede caer en otro año: sin año, sería ambigua.
- El color como única señal de hoy, del día elegido, del que no está disponible o del error.
- `disabled` para enseñar una fecha que no se puede cambiar: eso es `readOnly`.

## Anatomía

```ejemplo
open required helper: Fecha de entrega
```

1. **Etiqueta** (`label`): `data.label`, encima de la caja, en `date-picker.label.text` y en seminegrita (`date-picker.label-font-weight`).
2. **Marca de obligatorio** (`required-indicator`): el asterisco, pegado a la última palabra de la etiqueta, con `config.required`.
3. **Caja** (`box`): el rectángulo con `date-picker.box.bg`, `date-picker.box.border`, `date-picker.box.border-width` y `date-picker.radius`. Se pulsa para escribir.
4. **Valor** (`value`): la fecha. Mientras se escribe, en DD/MM/AAAA, que es el placeholder de la caja vacía; sin foco, en texto, con `config.displayFormat`.
5. **Botón de calendario** (`calendar-button`): el icono `calendar` en `date-picker.action.icon`, con su halo al pasar el cursor y al pulsar. Abre y cierra el calendario.
6. **Texto de ayuda** (`helper-text`): `data.helperText`, debajo de la caja.
7. **Texto de error** (`error-text`): `data.errorText` con el icono de error delante, en `date-picker.error.*`. Con `state.invalid`, ocupa el lugar del texto de ayuda.
8. **Calendario** (`calendar`): un mes, en `date-picker.calendar.bg` con su borde, su radio y la sombra `date-picker.calendar.shadow`. Su ancho es propio, el de siete días (`date-picker.size.<tamaño>.day`) más el relleno y el borde, y no el de la caja: las celdas no se estiran. En web, a `date-picker.calendar.gap` debajo de la caja, alineado a su inicio y flotando sobre la ayuda sin moverla; en las apps, en una hoja que sube desde abajo.
9. **Mes** (`month`): el mes y el año, «agosto de 2026», en `date-picker.month.text` y en seminegrita.
10. **Mes anterior** (`previous`): `chevron-left`, en `date-picker.nav.icon`.
11. **Mes siguiente** (`next`): `chevron-right`, en `date-picker.nav.icon`.
12. **Días de la semana** (`weekdays`): lun, mar, mié, jue, vie, sáb y dom, en `date-picker.weekday.text`. La semana empieza en lunes.
13. **Día** (`day`): el número en `date-picker.day.text`, en una celda de `date-picker.size.<tamaño>.day` de lado, con un círculo de `date-picker.day.bg` al pasar el cursor y al pulsar.
14. **Hoy** (`today`): el día de hoy, con un anillo de `date-picker.today-border-width` en `date-picker.today.border`.
15. **Día elegido** (`selected-day`): el día de `bindings.value`, en un círculo de `date-picker.selected.bg` con el número en `date-picker.selected.text` y en seminegrita.

**Otros tokens del componente.** Tipografía: `date-picker.label-font-size`, `date-picker.helper-font-size`, `date-picker.month-font-size`, `date-picker.weekday-font-size`, `date-picker.font-family`, `date-picker.font-weight`, `date-picker.month-font-weight`, `date-picker.selected-font-weight`, `date-picker.line-height`. Movimiento: `date-picker.transition-duration`, `date-picker.transition-easing`. Medidas: `date-picker.day-radius`, `date-picker.label-gap`, `date-picker.helper-gap`, `date-picker.focus-ring.width`, `date-picker.focus-ring.offset`. Color: `date-picker.helper.text.default`, `date-picker.helper.text.disabled`, `date-picker.helper-icon`. Qué pinta cada uno lo dice su descripción en `date-picker.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `label` | text | Siempre | No | El nombre del dato, encima de la caja y siempre visible. Es el nombre accesible del campo. |
| `required-indicator` | indicator | Con `config.required` | No | El asterisco detrás de la etiqueta. No es la única señal: el campo se anuncia como obligatorio. |
| `box` | control | Siempre | Sí | El rectángulo con borde donde se escribe la fecha. Se pulsa en cualquier punto y pone el foco en el texto, con el teclado numérico; no abre el calendario. |
| `value` | text | Siempre | No | La fecha. Mientras se escribe, en DD/MM/AAAA, que es también el placeholder con la caja vacía. Sin foco y con una fecha válida, en texto, con el formato de config.displayFormat («17 de agosto de 2026» o «lun, 17 de ago»). |
| `calendar-button` | control | Opcional | Sí | Botón con el icono calendar al final de la caja. Abre y cierra el calendario. Con disabled se ve apagado, y con readOnly no aparece. |
| `helper-text` | text | Con `data.helperText` | No | Texto de apoyo debajo de la caja: el formato DD/MM/AAAA, que sigue a la vista mientras se escribe, y para qué es la fecha o entre qué días se puede elegir. |
| `error-text` | text | Con `state.invalid` | No | Qué falta o qué está mal, con el icono de error delante, en el lugar del texto de ayuda. |
| `calendar` | container | Con `bindings.open` | No | El calendario de un mes, con su cabecera, los días de la semana y los días. En web, en una capa debajo de la caja, que no mueve lo demás; en las apps, en una hoja. |
| `month` | text | Con `bindings.open` | No | El mes y el año que enseña el calendario, en texto («agosto de 2026»). Se anuncia cuando cambia. |
| `previous` | control | Con `bindings.open` | Sí | Botón con el icono chevron-left que pasa al mes anterior. Se deshabilita en el mes de config.min. |
| `next` | control | Con `bindings.open` | Sí | Botón con el icono chevron-right que pasa al mes siguiente. Se deshabilita en el mes de config.max. |
| `weekdays` | text | Con `bindings.open` | No | Las abreviaturas de los días, de lunes a domingo: lun, mar, mié, jue, vie, sáb, dom. Cada una se anuncia con el nombre entero. |
| `day` | control | Con `bindings.open` | Sí | Un día del mes, en su celda. Se pulsa para elegirlo. Fuera de config.min y config.max se ve apagado, y si está en config.unavailableDates, apagado y tachado: ninguno de los dos se elige. Los huecos de otros meses quedan vacíos. |
| `today` | control | Con `bindings.open` | Sí | El día de hoy, con un anillo alrededor del número. Se elige como cualquier otro día, si está en el rango. |
| `selected-day` | control | Con `bindings.value` | Sí | El día de bindings.value, en un círculo relleno y con el número en seminegrita. Si es hoy, el relleno gana al anillo. Lleva los colores del Button primary sin ser un Button: es una celda de la cuadrícula del calendario, con `aria-selected`. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, checkout-delivery-date).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | Sí | `label` | — | El nombre del dato, corto (hasta tres palabras), con mayúscula inicial y tildes, sin punto final, signos de exclamación o interrogación ni emojis («Fecha de entrega»). Como mucho, 3 palabras. |
| `helperText` | string | — | — | No | `helper-text` | — | Texto de ayuda: para qué es la fecha o entre qué días se puede elegir («Entre el 17 y el 30 de agosto»). |
| `errorText` | string | — | — | No | `error-text` | — | Qué tiene que hacer la persona para corregir el error («Elige un día entre el 17 y el 30 de agosto»). Sustituye a helperText mientras state.invalid es true. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `value` | string | `` | `onValueChange` | `value` | El día elegido, en ISO 8601 (AAAA-MM-DD, «2026-08-17»), o «» sin ninguno. La persona lo cambia al pulsar un día del calendario o al terminar de escribir una fecha válida: se emite onValueChange con el valor nuevo, y quien usa el componente lo guarda. |
| `open` | boolean | `false` | `onOpenChange` | `calendar` | Si el calendario está abierto. La persona lo abre con boton-calendario y lo cierra al elegir un día, al pulsar fuera, con Escape o con el mismo botón: se emite onOpenChange. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `box` | `date-picker.size.*` | Alto de la caja, tamaño del texto y lado de cada día del calendario, de los tokens date-picker.size.\*: sm para filtros densos en web, md por defecto en web y lg en las apps. |
| `displayFormat` | enum | `long` · `short` | `long` | No | `value` | — | Cómo se enseña la fecha elegida sin foco: long, «17 de agosto de 2026»; short, «lun, 17 de ago», sin año, solo cuando la fecha cae en los próximos meses del mismo año. Se escribe siempre en DD/MM/AAAA. |
| `unavailableDates` | list | — | `` | No | `day` | — | Los días que no se pueden elegir aunque estén entre config.min y config.max, en ISO 8601 (AAAA-MM-DD): festivos, días sin reparto. Los pone cada producto, que no los cambia la persona: no hay ninguno común en Coppel. Se ven apagados y tachados, se anuncian «no disponible», y una fecha escrita que esté en la lista da error al salir del campo. |
| `required` | boolean | — | `false` | No | `required-indicator` | — | Hay que elegir un día para continuar. Pinta el asterisco y anuncia el campo como obligatorio; la comprobación la describe validation. |
| `min` | string | — | — | No | — | — | El primer día que se puede elegir, en ISO 8601 (AAAA-MM-DD). Lo fija cada producto: no hay uno común en Coppel. Los días anteriores se ven apagados, y una fecha escrita anterior da error al salir del campo. |
| `max` | string | — | — | No | — | — | El último día que se puede elegir, en ISO 8601 (AAAA-MM-DD). Lo fija cada producto. Los días posteriores se ven apagados, y una fecha escrita posterior da error al salir del campo. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `invalid` | boolean | — | `false` | No | `box` | — | Hay un error: la caja pasa al borde de error y data.errorText sustituye al texto de ayuda. |
| `readOnly` | boolean | — | `false` | No | `box` | — | Se ve la fecha y recibe el foco, pero no se escribe y boton-calendario no aparece. Anula: `events.onValueChange`, `events.onOpenChange`, `state.invalid`. |
| `disabled` | boolean | — | `false` | No | — | — | No se puede usar ni enfocar. Debe explicarse por qué en la pantalla. Anula: `interactions`, `events.onValueChange`, `events.onOpenChange`, `state.invalid`, `state.readOnly`. |

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `box` | `hover` · `focus` |
| `calendar-button` | `hover` · `press` · `keyboard-focus` |
| `previous` | `hover` · `press` · `keyboard-focus` |
| `next` | `hover` · `press` · `keyboard-focus` |
| `day` | `hover` · `press` · `keyboard-focus` |
| `today` | `hover` · `press` · `keyboard-focus` |
| `selected-day` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `textbox` · teclado: `activate` · `navigate` · `select` · `dismiss`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `hint` | string | — | — | No | — | — | Pista adicional que no está en la pantalla. El formato ya no va aquí: lo dice helperText, que se anuncia con la caja, y así no se repite. |
| `calendarButtonLabel` | string | — | `Elegir fecha` | No | — | — | Nombre accesible de boton-calendario, y del calendario que abre. |
| `previousMonthLabel` | string | — | `Mes anterior` | No | — | — | Nombre accesible de anterior. |
| `nextMonthLabel` | string | — | `Mes siguiente` | No | — | — | Nombre accesible de siguiente. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onValueChange` | event · lleva `string` | — | — | No | — | — | Se emite al elegir un día distinto del elegido, o al terminar de escribir una fecha válida, con su AAAA-MM-DD; y con «» al vaciar la caja. Es el aviso de cambio de bindings.value. No se emite con disabled ni con readOnly, ni con una fecha a medio escribir. |
| `onOpenChange` | event · lleva `boolean` | — | — | No | — | — | Se emite al abrir o cerrar el calendario, con true o false. Es el aviso de cambio de bindings.open. |

### validation · cómo se valida

Comprueba `required` · `min` · `max`. Enseña el error al `blur`, activa `state.invalid` y lo explica con `data.errorText`.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `state.invalid` = `true` | que esté `data.errorText` | error | Un error necesita su texto: data.errorText dice qué hacer. |
| `config.required` = `true` | que esté `data.errorText` | warning | Un campo obligatorio necesita el texto que se enseña si se deja sin fecha. |

## Variantes y jerarquías

```ejemplo
filled sm: Pequeño
filled md: Mediano
filled lg: Grande
```

El DatePicker no tiene variantes de jerarquía. Cambia el tamaño (`config.size`), que fija la caja y el lado de cada día del calendario, y el formato de la fecha elegida (`config.displayFormat`).

| Tamaño | Alto de la caja | Lado de cada día | Cuándo |
|---|---|---|---|
| `sm` | `date-picker.size.sm.height` | `date-picker.size.sm.day` | Filtros densos en web |
| `md` | `date-picker.size.md.height` | `date-picker.size.md.day` | Por defecto en web |
| `lg` | `date-picker.size.lg.height` | `date-picker.size.lg.day` | Apps, y formularios destacados en web |

| Formato | Se ve sin foco | Cuándo |
|---|---|---|
| `long` | «17 de agosto de 2026» | Por defecto |
| `short` | «lun, 17 de ago» | Fechas de los próximos meses del mismo año, cuando importa el día de la semana: una entrega, una cita |

## Estados

```ejemplo
empty helper: Vacío
filled helper: Con fecha
empty hover helper: Con el cursor
open helper: Abierto
invalid: Con error
read-only helper: Solo lectura
filled disabled helper: Deshabilitado
```

| Estado | Qué pasa |
|---|---|
| Reposo | Borde de 1 px en `date-picker.box.border.default`, con al menos 3:1 sobre la superficie. Sin fecha, se ve el formato DD/MM/AAAA en `date-picker.value.text.placeholder`. |
| Hover | El borde de la caja oscurece a `date-picker.box.border.hover`; el botón de calendario, los de mes y cada día que se puede elegir toman su halo. Solo con cursor. |
| Foco | La caja pasa a 2 px de borde en `date-picker.box.border.focus` y enseña la fecha en DD/MM/AAAA para editarla. |
| Abierto | `bindings.open`: el calendario aparece en el mes del día elegido o, sin ninguno, en el de hoy (o en el de `config.min`, si hoy queda antes). Se cierra al elegir un día, al pulsar fuera, con Escape o con el botón de calendario, sin cambiar la fecha salvo al elegir. |
| Con fecha | La fecha en texto, en `date-picker.value.text.default`, con `config.displayFormat`. |
| Error | `state.invalid`: borde de 2 px en `date-picker.box.border.invalid` y `data.errorText` con su icono en lugar de la ayuda. Lo activa `validation` al salir del campo: obligatorio sin fecha, una fecha que no existe (31/02/2026) o una fuera de `config.min` y `config.max`. También lo puede declarar quien usa el componente. |
| Solo lectura | `state.readOnly`: caja en `date-picker.box.bg.read-only`, el placeholder, si está vacío, en `date-picker.value.text.placeholder-read-only`, y el mismo borde que el reposo. Recibe el foco y se lee, pero no se escribe y el botón de calendario no aparece; sin hover y sin error. |
| Deshabilitado | `state.disabled`: gris, con el botón de calendario apagado, sin interacciones ni eventos. Gana a todos los demás estados. |

Dentro del calendario, cada día tiene su situación. Ninguna depende solo del color:

| Día | Cómo se ve | Se anuncia |
|---|---|---|
| Se puede elegir | El número en `date-picker.day.text.default`; con el cursor, círculo en `date-picker.day.bg.hover`, y al pulsar, en `.active` | «martes, 18 de agosto de 2026» |
| Hoy | Anillo en `date-picker.today.border` | «…, hoy» |
| Elegido | Círculo relleno en `date-picker.selected.bg` y número en seminegrita. Gana al anillo de hoy | «…, elegido» |
| Fuera de `config.min` o `config.max` | Número en `date-picker.day.text.disabled`, sin halo | «…, no disponible» |
| En `config.unavailableDates` | Igual, y además tachado | «…, no disponible» |
| Con el foco del teclado | Anillo de foco en `date-picker.day.focus-ring` | — |

Los botones de mes se apagan en `date-picker.nav.icon.disabled` en el mes de `config.min` y en el de `config.max`.

### En Web

`:hover` y los atributos `data-focus`, `data-invalid`, `data-readonly` y `data-disabled` cambian los tokens `date-picker.box.*`. En el calendario, Ark marca cada celda con `data-today`, `data-selected`, `data-unavailable` y `data-disabled`, y la receta los lleva a `date-picker.today.*`, `date-picker.selected.*` y `date-picker.day.*`. El tachado del no disponible es `text-decoration: line-through`.

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `date-picker.box.bg.default` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `date-picker.box.bg.hover` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `date-picker.box.bg.focus` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `date-picker.box.bg.read-only` | color | `surface.background.subtle` | #E3E3E3 | #1A1A1A | — |
| `date-picker.box.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | — |
| `date-picker.box.border.default` | color | `field.border.strong` | #6B6B6B | #8C8C8C | Borde de reposo: 3:1 sobre las tres superficies, como el TextField. |
| `date-picker.box.border.hover` | color | `field.border.hover` | #2E2E2E | #C9C9C9 | — |
| `date-picker.box.border.focus` | color | `field.border.focus` | #1C42E8 | #758BEC | — |
| `date-picker.box.border.invalid` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `date-picker.box.border.read-only` | color | `field.border.strong` | #6B6B6B | #8C8C8C | — |
| `date-picker.box.border.disabled` | color | `field.border.disabled` | #B5B5B5 | #4A4A4A | — |
| `date-picker.box.border-width.default` | dimension | `border-width.1` | 1px | 1px | — |
| `date-picker.box.border-width.focus` | dimension | `border-width.2` | 2px | 2px | Con foco y con error. |
| `date-picker.value.text.default` | color | `field.text.default` | #081754 | #E3E3E3 | — |
| `date-picker.value.text.placeholder` | color | `field.text.placeholder` | #6B6B6B | #A0A0A0 | El formato DD/MM/AAAA con la caja vacía. |
| `date-picker.value.text.placeholder-read-only` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | El placeholder de un campo vacío de solo lectura, sobre box.bg.read-only: 6,91:1 en Coppel Light y 8,49:1 en Coppel Dark. Con field.text.placeholder se quedaba en 4,15:1 en Light. |
| `date-picker.value.text.disabled` | color | `field.text.disabled` | #8C8C8C | #6B6B6B | — |
| `date-picker.label.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `date-picker.label.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `date-picker.helper.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `date-picker.helper.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `date-picker.error.text` | color | `text.states.error.deep` | #A1221A | #FFAFAA | — |
| `date-picker.error.icon` | color | `icon.states.error.deep` | #A1221A | #FFAFAA | — |
| `date-picker.action.icon.default` | color | `icon.default` | #081754 | #E3E3E3 | — |
| `date-picker.action.icon.hover` | color | `icon.states.hover` | #1430A9 | #A1AFEF | — |
| `date-picker.action.icon.active` | color | `icon.default` | #081754 | #E3E3E3 | — |
| `date-picker.action.icon.disabled` | color | `field.text.disabled` | #8C8C8C | #6B6B6B | — |
| `date-picker.action.halo.hover` | color | `surface.states.hover-subtle` | #CAD2F3 | #0B1542 | — |
| `date-picker.action.halo.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | — |
| `date-picker.action.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | — |
| `date-picker.calendar.bg` | color | `surface.raised` | #FFFFFF | #2E2E2E | — |
| `date-picker.calendar.border` | color | `field.border.default` | #8C8C8C | #8C8C8C | — |
| `date-picker.calendar.border-width` | dimension | `border-width.1` | 1px | 1px | — |
| `date-picker.calendar.radius` | dimension | `rounded.md` | 12px | 12px | — |
| `date-picker.calendar.padding` | dimension | `spacing.12` | 12px | 12px | — |
| `date-picker.calendar.gap` | dimension | `spacing.4` | 4px | 4px | Separación entre la caja y el calendario, en web. |
| `date-picker.calendar.shadow` | shadow | `elevation.mid` | 0px 4px 8px 0px #000000 · 30 % | 0px 4px 8px 0px #000000 · 30 % | — |
| `date-picker.calendar.layer` | number | `layer.dropdown` | 1000 | 1000 | — |
| `date-picker.month.text` | color | `text.body.default` | #081754 | #E3E3E3 | Mes y año de la cabecera: «agosto de 2026». |
| `date-picker.nav.icon.default` | color | `icon.default` | #081754 | #E3E3E3 | — |
| `date-picker.nav.icon.hover` | color | `icon.states.hover` | #1430A9 | #A1AFEF | — |
| `date-picker.nav.icon.active` | color | `icon.default` | #081754 | #E3E3E3 | — |
| `date-picker.nav.icon.disabled` | color | `field.text.disabled` | #8C8C8C | #6B6B6B | En el mes de config.min o de config.max. |
| `date-picker.nav.halo.hover` | color | `surface.states.hover-subtle` | #CAD2F3 | #0B1542 | — |
| `date-picker.nav.halo.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | — |
| `date-picker.nav.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | — |
| `date-picker.weekday.text` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | Las abreviaturas de los días de la semana, de lunes a domingo. |
| `date-picker.day.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | — |
| `date-picker.day.bg.hover` | color | `surface.states.hover-subtle` | #CAD2F3 | #0B1542 | — |
| `date-picker.day.bg.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | — |
| `date-picker.day.bg.disabled` | color | `surface.raised` | #FFFFFF | #2E2E2E | — |
| `date-picker.day.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `date-picker.day.text.hover` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `date-picker.day.text.active` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `date-picker.day.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | Fuera de rango o no disponible: exento de contraste (WCAG 1.4.3). El no disponible lleva además el texto tachado. |
| `date-picker.day.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | — |
| `date-picker.today.border` | color | `border.selected` | #1C42E8 | #758BEC | El anillo del día de hoy: lo marca sin depender del color, con el anillo y con «hoy» en su nombre accesible. |
| `date-picker.selected.bg.default` | color | `indicator.fill` | #1C42E8 | #758BEC | — |
| `date-picker.selected.bg.hover` | color | `action.secondary.border.hover` | #1430A9 | #A1AFEF | — |
| `date-picker.selected.bg.active` | color | `action.secondary.border.active` | #102375 | #CAD2F3 | — |
| `date-picker.selected.bg.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | — |
| `date-picker.selected.text.default` | color | `text.body.inverse` | #FFFFFF | #081754 | — |
| `date-picker.selected.text.hover` | color | `text.body.inverse` | #FFFFFF | #081754 | — |
| `date-picker.selected.text.active` | color | `text.body.inverse` | #FFFFFF | #081754 | — |
| `date-picker.selected.text.disabled` | color | `action.primary.text.disabled` | #FFFFFF | #8C8C8C | — |
| `date-picker.size.sm.height` | dimension | `size.control.sm` | 32px | 32px | — |
| `date-picker.size.sm.padding-horizontal` | dimension | `spacing.8` | 8px | 8px | — |
| `date-picker.size.sm.gap` | dimension | `spacing.6` | 6px | 6px | — |
| `date-picker.size.sm.font-size` | dimension | `font-size.body.md` | 14px | 14px | — |
| `date-picker.size.sm.icon` | dimension | `size.icon.sm` | 16px | 16px | — |
| `date-picker.size.sm.action` | dimension | `spacing.24` | 24px | 24px | — |
| `date-picker.size.sm.day` | dimension | `size.control.sm` | 32px | 32px | Lado de la celda de cada día y de los botones de mes, que es también su área de pulsación. |
| `date-picker.size.sm.day-font-size` | dimension | `font-size.body.sm` | 12px | 12px | — |
| `date-picker.size.md.height` | dimension | `size.control.md` | 40px | 40px | — |
| `date-picker.size.md.padding-horizontal` | dimension | `spacing.12` | 12px | 12px | — |
| `date-picker.size.md.gap` | dimension | `spacing.8` | 8px | 8px | — |
| `date-picker.size.md.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `date-picker.size.md.icon` | dimension | `size.icon.md` | 20px | 20px | — |
| `date-picker.size.md.action` | dimension | `spacing.32` | 32px | 32px | — |
| `date-picker.size.md.day` | dimension | `size.control.md` | 40px | 40px | Lado de la celda de cada día y de los botones de mes, que es también su área de pulsación. |
| `date-picker.size.md.day-font-size` | dimension | `font-size.body.md` | 14px | 14px | — |
| `date-picker.size.lg.height` | dimension | `size.control.lg` | 48px | 48px | — |
| `date-picker.size.lg.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | — |
| `date-picker.size.lg.gap` | dimension | `spacing.8` | 8px | 8px | — |
| `date-picker.size.lg.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `date-picker.size.lg.icon` | dimension | `size.icon.md` | 20px | 20px | — |
| `date-picker.size.lg.action` | dimension | `spacing.32` | 32px | 32px | — |
| `date-picker.size.lg.day` | dimension | `size.control.lg` | 48px | 48px | Lado de la celda de cada día y de los botones de mes, que es también su área de pulsación. |
| `date-picker.size.lg.day-font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `date-picker.radius` | dimension | `rounded.sm` | 8px | 8px | — |
| `date-picker.day-radius` | dimension | `rounded.full` | 999px | 999px | — |
| `date-picker.today-border-width` | dimension | `border-width.1` | 1px | 1px | — |
| `date-picker.label-gap` | dimension | `spacing.6` | 6px | 6px | — |
| `date-picker.helper-gap` | dimension | `spacing.4` | 4px | 4px | — |
| `date-picker.label-font-size` | dimension | `font-size.label.md` | 14px | 14px | — |
| `date-picker.helper-font-size` | dimension | `font-size.body.sm` | 12px | 12px | — |
| `date-picker.helper-icon` | dimension | `size.icon.sm` | 16px | 16px | — |
| `date-picker.month-font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `date-picker.weekday-font-size` | dimension | `font-size.body.sm` | 12px | 12px | — |
| `date-picker.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `date-picker.label-font-weight` | fontWeight | `font-weight.label` | 600 | 600 | — |
| `date-picker.font-weight` | fontWeight | `font-weight.body` | 400 | 400 | — |
| `date-picker.month-font-weight` | fontWeight | `font-weight.label` | 600 | 600 | — |
| `date-picker.selected-font-weight` | fontWeight | `font-weight.label` | 600 | 600 | — |
| `date-picker.line-height` | number | `line-height.body` | 1.5 | 1.5 | — |
| `date-picker.focus-ring.width` | dimension | `focus.width` | 2px | 2px | — |
| `date-picker.focus-ring.offset` | dimension | `focus.offset` | 2px | 2px | — |
| `date-picker.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | — |
| `date-picker.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | — |

## Contenido

Guía de voz: contenido/mensajes-de-error. Límites: `label`, como mucho 3 palabras.

## Accesibilidad

- En Web, el patrón es el «Date Picker Dialog» de WAI-ARIA: la caja es un `textbox` con el formato en su descripción, el botón de calendario abre un diálogo con su nombre (`accessibility.calendarButtonLabel`) y, dentro, el mes es una tabla `grid` con los días como celdas que se eligen. El nombre accesible del campo es `data.label`, siempre en pantalla.
- Al abrirse, el foco va al día elegido o, sin ninguno, al de hoy, o al primero que se puede elegir. Las flechas mueven un día o una semana; Inicio y Fin, al lunes y al domingo de esa semana; RePág y AvPág, al mes anterior y al siguiente, y con Mayúsculas, al año anterior y al siguiente. Intro o Espacio eligen el día y cierran; Escape cierra sin cambiar nada. El foco vuelve al botón de calendario.
- Cada día se anuncia con su fecha entera, «lunes, 17 de agosto de 2026», y su situación: «hoy», «elegido» o «no disponible». El mes se anuncia al cambiar. Los días de la semana se anuncian con su nombre entero, no con la abreviatura.
- Hoy se marca con un anillo y el elegido con un círculo relleno y la seminegrita; el no disponible, además de apagado, va tachado. Ninguna de las tres situaciones depende solo del color (WCAG 1.4.1).
- Escribir la fecha es siempre posible, con el teclado numérico y la barra puesta sola: el calendario no es el único camino (WCAG 2.1.1 y 2.5.7).
- El texto de ayuda y el de error se anuncian después del nombre; el error, también al aparecer. `config.required` anuncia el campo como obligatorio.
- El borde de reposo, el de solo lectura, el de foco y el de error dan al menos 3:1 sobre las tres superficies en Coppel Light y Coppel Dark (WCAG 1.4.11), con los mismos `field.*` que el TextField. El texto de cada día y el del día elegido dan 4,5:1 sobre su fondo; el anillo de hoy, 3:1. Los días que no se eligen están exentos (WCAG 1.4.3).
- Lo comprobado: el contraste de los textos y fondos de los días, con `validar.mjs`, y el del anillo de hoy, aparte, en los dos temas. No se ha probado con lector de pantalla ni en un dispositivo, así que esta guía no lo certifica.

### En Web

- **Nivel WCAG:** AA · **Rol:** `textbox` con un `button` que abre un `dialog` con una tabla `grid` (patrón «Date Picker Dialog» de WAI-ARIA)

**Interacción con teclado**

- En la caja, se escribe; Tab llega al botón de calendario, e Intro o Espacio lo abren.
- En el calendario, las flechas mueven un día o una semana; Inicio y Fin, al lunes y al domingo; RePág y AvPág, de mes; con Mayúsculas, de año. Intro o Espacio eligen y cierran; Escape cierra.

**Lector de pantalla**

- La caja lee la etiqueta, «obligatorio» si lo es, la fecha en texto, y la ayuda (que dice el formato) o el error, por `aria-describedby`.
- Cada día lee su fecha entera y su situación: `aria-current="date"` para hoy, `aria-selected` para el elegido y `aria-disabled` para el que no se elige, con «no disponible» en su nombre.
- El mes de la cabecera está en una región `aria-live="polite"`.

## Reglas: siempre y nunca

### Siempre

- La etiqueta encima de la caja, siempre visible: corta, con mayúscula inicial y sin punto final.
- Un solo día, normalmente futuro: la entrega, la cita o el pago. config.min y config.max los pone cada producto.
- data.helperText dice entre qué días se puede elegir cuando hay config.min o config.max.
- data.helperText dice también el formato, DD/MM/AAAA, que así sigue a la vista mientras se escribe: el placeholder desaparece con el primer número («Ejemplo: 25/08/2026. Elige un día entre el 17 y el 30 de agosto»), con el ejemplo como en los mensajes de error.
- El error se enseña al salir del campo y dice cómo corregirlo, en data.errorText.
- El mismo config.size que el resto de campos del formulario; en las apps, lg.

### Nunca

- Un periodo con fecha de inicio y de fin: el DatePicker elige un día.
- Una fecha lejana en el pasado, como la de nacimiento: eso se escribe en un TextField, sin calendario.
- Una hora: el DatePicker no la lleva.
- config.displayFormat short con una fecha que puede caer en otro año: sin año, sería ambigua.
- El color como única señal de hoy, del día elegido, del que no está disponible o del error.
- disabled para enseñar una fecha que no se puede cambiar: eso es readOnly.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.3.0 | 14/12/2026 | DsDatePicker de @coppel/dsdd/componentes, sobre DatePicker de Ark UI (Zag.js) que usa Chakra UI v3.38.0 (la 3.38.0 lo trae), con caja y receta propias del DS |

#### Cómo se llama cada parte del contrato

| Contrato | `DsDatePicker` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en el `input` propio del DS (no en `DatePicker.Input`; ver «Reglas de la plataforma») |
| `data.label` | `Field.Label` (dentro de `Field.Root` que envuelve todo el componente) |
| `data.helperText` | `Field.HelperText` |
| `data.errorText` | `Field.ErrorText`, con el icono de error delante |
| `bindings.value` | `value` de `DatePicker.Root`, como lista de un `DateValue` creado con `parseDate(iso)` (re-exportado de `@ark-ui/react/date-picker` vía `@chakra-ui/react`); el DS entrega y recibe AAAA-MM-DD como string |
| `bindings.open` | `open` de `DatePicker.Root` |
| `config.size` | `size` (receta del DS: `dsddDatePicker`) |
| `config.displayFormat` | Lógica propia del DS: sin foco, el valor ISO se formatea con `Intl.DateTimeFormat('es-MX')` (long: «17 de agosto de 2026», short: «lun, 17 de ago»); con foco o sin valor, el `input` muestra DD/MM/AAAA como máscara |
| `config.unavailableDates` | El DS convierte `string[]` (AAAA-MM-DD) en `isDateUnavailable` de `DatePicker.Root`; Ark marca la celda con `data-unavailable` y la receta la tacha |
| `config.required` | `required` en `Field.Root`, con `Field.RequiredIndicator`; el `input` lleva `aria-required="true"` |
| `config.min` | `min` de `DatePicker.Root` (un `DateValue`, con `parseDate`); también valida al salir del campo |
| `config.max` | `max` de `DatePicker.Root` (igual que `min`) |
| `state.invalid` | `invalid` en `Field.Root`; sin él, la validación (required/min/max) lo activa al perder el foco |
| `state.readOnly` | `readOnly` en `DatePicker.Root`; oculta el botón de calendario (quien usa el campo no puede cambiar la fecha) |
| `state.disabled` | `disabled` en `DatePicker.Root` y en el `input` propio |
| `accessibility.hint` | `usePista` de `web/pista.jsx`: añade un `<span hidden>` al DOM y lo enlaza con `aria-describedby` en el `input` |
| `accessibility.calendarButtonLabel` | `aria-label` del `DatePicker.Trigger` (Ark trae el suyo en inglés; el DS lo sustituye con el valor de esta prop, cuyo defecto es «Elegir fecha») |
| `accessibility.previousMonthLabel` · `accessibility.nextMonthLabel` | `aria-label` del `DatePicker.PrevTrigger` y `DatePicker.NextTrigger` (Ark espera funciones en `translations`, no cadenas; los labels se pasan directamente como `aria-label`) |
| `events.onValueChange` | Callback que recibe AAAA-MM-DD (cadena) o «»; se dispara al elegir en el calendario o al confirmar la escritura manual (blur con fecha válida) |
| `events.onOpenChange` | `onOpenChange` de `DatePicker.Root`, que recibe `{ open }` |

#### Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` | `string` | — | Lo que envía el formulario HTML, en AAAA-MM-DD. Compose y SwiftUI no envían formularios. |

#### Variantes

Sin variantes: la receta del DS pinta los tres tamaños con `date-picker.size.*`, la caja y cada día del calendario.

#### Área táctil y texto

- **Área de pulsación de la caja:** toda la caja pone el foco en el `input`.
- **Botón de calendario:** su área es de 24 × 24 px como mínimo, el de WCAG 2.5.8; el sombreado mide `date-picker.size.<tamaño>.action`.
- **Cada día:** su área es la celda entera, de `date-picker.size.<tamaño>.day` de lado, y nunca baja de 24 × 24 px.
- **Mes anterior y mes siguiente:** su área es de 24 × 24 px como mínimo, y miden lo que un día.
- Las celdas se tocan sin hueco y sus áreas no se pisan.
- El texto escrito no baja de `font-size.body.lg` en `md` y `lg`: por debajo, Safari de iOS amplía la página al enfocar. `sm` es solo para escritorio.
- Con la letra del navegador ampliada, la caja crece en alto, y el calendario, en ancho y alto.

#### Temas

Los colores salen de los tokens `date-picker.*`, que cambian con el tema (Coppel Light y Coppel Dark). Nada de colores sueltos en la receta.

#### Reglas de la plataforma

- El calendario va en `DatePicker.Positioner` dentro de un `Portal`, con `date-picker.calendar.layer`, para que no lo recorte un contenedor con `overflow`. Si no cabe debajo, se abre encima.
- `startOfWeek={1}`: la semana empieza en lunes, aunque el `locale` sea `es-MX`.
- `closeOnSelect` en `true` y `selectionMode="single"`. Sin `fixedWeeks` y sin días de otros meses (`outsideDaySelectable` en `false`, y la celda vacía).
- El `input` lleva `inputMode="numeric"` y una máscara que pone la barra sola. La fecha escrita se interpreta con `parse` en DD/MM/AAAA, nunca en el formato del navegador.
- Sin vista de años ni de meses: `view` se queda en `day`.
- **Días no disponibles:** el DS convierte `config.unavailableDates` en la función `isDateUnavailable` de `DatePicker.Root`, que apaga el día y lo marca con `data-unavailable`. La receta lo tacha y lo pone con `text-decoration: line-through`.
- **Un `value`, `min` o `max` que no es una fecha válida** (AAAA-MM-DD que no existe, como «2026-02-31», o texto suelto) cuenta como vacío: el campo se pinta sin fecha en vez de romperse.
- **Input propio, no `DatePicker.Input`:** el `input` que muestra DD/MM/AAAA es un `chakra.input` del DS, no el `DatePicker.Input` de Ark. Así el DS controla la máscara, el formato de pantalla y la validación sin depender de las props `format`/`parse` de Ark, que no soportan escritura carácter a carácter.
- **Portal con contenedor propio:** el `DatePicker.Positioner` va dentro de un `Portal` cuyo `container` apunta a un `div` con `display: contents` dentro de `Field.Root`. Así el calendario queda dentro del árbol del componente y hereda la clase del tema (Coppel Dark) de la pantalla. El Select hace lo mismo con su lista.

## Ejemplos de uso

#### Básico

```
import { DsDatePicker } from '@coppel/dsdd/componentes'

const [entrega, setEntrega] = useState('')

<DsDatePicker
  label="Fecha de entrega"
  helperText="Ejemplo: 25/08/2026. Elige un día entre el 17 y el 30 de agosto"
  min="2026-08-17"
  max="2026-08-30"
  unavailableDates={['2026-08-23', '2026-08-30']}
  value={entrega}
  onValueChange={setEntrega}
  data-testid="checkout-delivery-date"
/>
```

## Traducción a Figma

Component set `DatePicker`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `displayFormat` | variante | `long` · `short` | `config.displayFormat` |
| `filled` | variante | `false` · `true` | `bindings.value`: vacío o con valor |
| `open` | variante | `false` · `true` | `bindings.open` |
| `state` | variante | los estados de la plataforma | interactions |
| `label` | texto | — | `data.label` |
| `required` | booleano | — | `config.required`: enseña `required-indicator` |
| `value` | texto | — | `bindings.value` |
| `showHelperText` | booleano | — | `data.helperText`: enseña `helper-text` |
| `helperText` | texto | — | `data.helperText` |
| `errorText` | texto | — | `data.errorText` |

**Sin propiedad propia en Figma:**

- `config.unavailableDates`: es un dato de configuración, no cambia el máster
- `config.min`: es un dato de configuración, no cambia el máster
- `config.max`: es un dato de configuración, no cambia el máster
- `state.invalid`: es el valor `invalid` de la variante `state`
- `state.readOnly`: es el valor `read-only` de la variante `state`
- `state.disabled`: es el valor `disabled` de la variante `state`

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `date-picker`: 108 variables, una por token de «Tokens autorizados» salvo el que es sombra o tipografía compuesta, que en Figma es un estilo de Foundations. Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 15/11/2026 · **La mejor versión, no la de hoy**, como el TextField: el kit de Material 3 de Android, el de Apple de iOS y el campo de fecha de PISyS sirven de inventario de casos. Lo pidió el responsable del sistema de diseño.
- 15/11/2026 · **Un solo día, normalmente futuro: entrega, cita o pago** (decisión de negocio del responsable del sistema de diseño). Por eso fuera el rango del kit (pantalla completa con inicio y fin) y la vista de años: con fechas de las próximas semanas, el año se cambia con los botones de mes o escribiendo. Un periodo, si hace falta, va en `openQuestions`.
- 15/11/2026 · **Un campo que abre un calendario, y se puede escribir.** Es el modelo de Material 3 (docked e input), de React Aria (DatePicker con Calendar) y del «Date Picker Dialog» de WAI-ARIA. Escribir es lo más rápido con una fecha conocida y es el camino accesible; el calendario ayuda a ver el día de la semana y lo que se puede elegir.
- 15/11/2026 · **Un componente, sin hijo con `partOf`.** Hoy, elegido, fuera de rango y no disponible salen de `bindings.value`, `config.min`, `config.max`, `config.unavailableDates` y la fecha del dispositivo: nadie los declara día a día, así que el día es una parte de la anatomía (`day`, `today`, `selected-day`), como en la anatomía del date picker de Material 3, y no un contrato propio como el SelectOption. Un Calendar que se use suelto sería otro componente.
- 15/11/2026 · **La semana empieza en lunes** (decisión de negocio del responsable del sistema de diseño), y la plataforma no lo decide: el es-MX empieza en domingo, como el kit de Android y el de iOS. Abreviaturas de tres letras, **lun, mar, mié, jue, vie, sáb, dom**: no se repiten, como sí lo hacía la «M» de martes y miércoles del kit, y son las del formato corto de la fecha.
- 15/11/2026 · **Se escribe en DD/MM/AAAA y se lee en texto** (decisión de negocio del responsable del sistema de diseño). Con foco, la caja enseña la fecha en DD/MM/AAAA para editarla; sin foco, en texto con `config.displayFormat`: `long`, «17 de agosto de 2026», o `short`, «lun, 17 de ago». La barra se pone sola, con teclado numérico. `bindings.value` guarda AAAA-MM-DD: el formato de la pantalla no viaja con el dato.
- 15/11/2026 · **Elegir al pulsar, sin Cancelar ni Aceptar.** Pulsar un día lo elige, cierra el calendario y devuelve el foco; Escape, pulsar fuera o el botón de calendario cierran sin cambiar nada. Es lo que hacen React Aria, Spectrum y el modo docked de Material, y ahorra un paso con un solo día. El «OK» del kit de Material servía para su modo de rango y para escribir dentro del diálogo, y aquí se escribe en la caja. Vale igual en las tres plataformas: en las apps la hoja se cierra al elegir.
- 15/11/2026 · **Hoy con anillo, elegido con círculo relleno y seminegrita, no disponible tachado.** Las tres señales son de forma, no solo de color (WCAG 1.4.1), como hacen Material 3 (anillo de hoy) y Spectrum (tachado de lo no disponible). El elegido usaba `action.primary.*`, el azul de la acción principal, porque es lo que la persona ha hecho (sus tokens cambian el 15/12/2026, más abajo); hoy, `border.selected`. Fuera de rango y no disponible se diferencian por el tachado: lo segundo es una regla del producto, que puede cambiar, y conviene verlo.
- 15/11/2026 · **Los días de otros meses no se pintan.** El kit los enseñaba en el modo docked, apagados; con un solo día y botones de mes, solo confunden.
- 15/11/2026 · **`config.min` y `config.max` en AAAA-MM-DD, y sin bloqueos comunes a Coppel** (decisión de negocio del responsable del sistema de diseño): cada producto pone los suyos, y el componente no trae festivos. ~~Las fechas no disponibles no caben en la norma: `config` no admite una lista.~~ Sustituido el mismo día: **las fechas no disponibles van en `config.unavailableDates`**, una lista de AAAA-MM-DD vacía por defecto. Para eso la norma del contrato pasa a la 1.2.0, que admite listas de textos en `config` (decisión del responsable del sistema de diseño): las pone quien usa el componente y la persona no las cambia, así que no son un `binding`.
- 15/11/2026 · **En web, flotante; en las apps, diálogo** (sustituida el 15/12/2026: en las apps, una hoja). En web el calendario cuelga de la caja, como la lista del Select, y no tapa el formulario. En las apps, el diálogo de la plataforma: en una pantalla de móvil un calendario flotante no cabe debajo del campo.
- 15/11/2026 · **Textos del kit en un idioma.** El kit mezclaba «August 2023» con «Agosto», «S M T W» con «D L M» y «Depart - Return dates». Todo va en español y en minúscula, como escribe las fechas la RAE: «agosto de 2026», «lun, 17 de ago».
- 15/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. Quedan PENDIENTES de revisar con Diseño y con el equipo de desarrollo.
- 18/11/2026 · **El formato, también en el texto de ayuda.** El placeholder DD/MM/AAAA desaparece al escribir y solo el lector de pantalla lo oía siempre; en `data.helperText` queda a la vista de quien ve mientras escribe (CDS-T46; contrastado con GOV.UK, Spectrum y WCAG 3.3.2).
- 18/11/2026 · **El formato, solo en la ayuda.** `accessibility.hint` deja de anunciarlo: lo dice `data.helperText`, que el lector de pantalla ya lee con la caja, y los ejemplos de código lo llevan (CDS-T47; decisión del responsable del DSDD).
- 15/12/2026 · **La ayuda no se mueve al abrir** (CDS-T76): el calendario flota encima de la ayuda y de lo que haya debajo, y al cerrar todo sigue en su sitio. En React ya era así; el máster de Figma y la vista previa del site la empujaban hacia abajo.
- 15/12/2026 · **En las apps, el calendario va en una hoja** (CDS-T76), en Android y en iOS. La guía decía diálogo y el documento de iOS, hoja: una sola forma para las dos, en la mitad de abajo, donde llega el pulgar, que se cierra al elegir, al deslizarla o al tocar fuera. Sustituye la del 15/11/2026.
- 15/12/2026 · **El calendario tiene su ancho y no el de la caja** (CDS-T76). Si se estirara con un campo ancho, los días quedarían separados y la fila costaría más de seguir; en un campo estrecho no cabrían siete celdas pulsables. Es lo que hacen React Aria, Spectrum y Material 3.
- 15/12/2026 · **El día elegido, en `indicator.fill` con el número en `text.body.inverse`** (CDS-T76), y el cursor y el pulsado en `action.secondary.border.*`, como el BottomNav. En Coppel Light se ve igual: mismo azul y número blanco. En Coppel Dark el círculo se confundía con el calendario, 2,82:1 y menos con el cursor; ahora da 4,31:1, 6,40:1 con el cursor y 9,07:1 al pulsar, y el número, 5,28:1 o más.
- 15/12/2026 · **Solo lectura y vacío: el placeholder, en `date-picker.value.text.placeholder-read-only`** (CDS-T76). El gris del placeholder sobre el fondo de solo lectura daba 4,15:1 en Coppel Light; con `text.body.secondary` da 6,91:1, y 8,49:1 en Coppel Dark.
- 15/12/2026 · **El asterisco va pegado a la última palabra de la etiqueta** (CDS-T76): con una etiqueta de dos líneas se quedaba a la derecha del bloque, lejos del texto.

## Preguntas abiertas

- Si algún producto necesita un periodo (de un día a otro), ¿se amplía el DatePicker o es otro componente?

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta de /dsdd. Web no tenía date picker: el cotizador de PISyS usaba un campo de texto con el icono `calendar-store` |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 14/12/2026 | Beta | Implementación web completa (CDS-T116 F5; tanda T3): DsDatePicker, receta dsddDatePicker, historias y cobertura. Resueltos todos los «por confirmar». Chakra v3.38.0 confirmada. Input propio con máscara DD/MM/AAAA; Portal con contenedor para herencia del tema oscuro |

## Contrato completo · JSON

Contenido íntegro de `componentes/date-picker/date-picker.contrato.json`, con SHA-1 `72a3438bc8df1eff67d52c735384d4c732e800a8`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.2.0",
  "id": "date-picker",
  "name": "DatePicker",
  "version": "0.2.4",
  "category": "inputs",
  "description": "Campo para elegir un día, normalmente futuro (una entrega, una cita, un pago): se escribe en DD/MM/AAAA o se elige en un calendario que abre su botón, con la etiqueta encima, su texto de ayuda y su error.",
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
      "description": "El rectángulo con borde donde se escribe la fecha. Se pulsa en cualquier punto y pone el foco en el texto, con el teclado numérico; no abre el calendario."
    },
    {
      "name": "value",
      "kind": "text",
      "required": true,
      "description": "La fecha. Mientras se escribe, en DD/MM/AAAA, que es también el placeholder con la caja vacía. Sin foco y con una fecha válida, en texto, con el formato de config.displayFormat («17 de agosto de 2026» o «lun, 17 de ago»)."
    },
    {
      "name": "calendar-button",
      "kind": "control",
      "interactive": true,
      "description": "Botón con el icono calendar al final de la caja. Abre y cierra el calendario. Con disabled se ve apagado, y con readOnly no aparece."
    },
    {
      "name": "helper-text",
      "kind": "text",
      "presentWhen": "data.helperText",
      "description": "Texto de apoyo debajo de la caja: el formato DD/MM/AAAA, que sigue a la vista mientras se escribe, y para qué es la fecha o entre qué días se puede elegir."
    },
    {
      "name": "error-text",
      "kind": "text",
      "presentWhen": "state.invalid",
      "description": "Qué falta o qué está mal, con el icono de error delante, en el lugar del texto de ayuda."
    },
    {
      "name": "calendar",
      "kind": "container",
      "presentWhen": "bindings.open",
      "description": "El calendario de un mes, con su cabecera, los días de la semana y los días. En web, en una capa debajo de la caja, que no mueve lo demás; en las apps, en una hoja."
    },
    {
      "name": "month",
      "kind": "text",
      "presentWhen": "bindings.open",
      "description": "El mes y el año que enseña el calendario, en texto («agosto de 2026»). Se anuncia cuando cambia."
    },
    {
      "name": "previous",
      "kind": "control",
      "interactive": true,
      "presentWhen": "bindings.open",
      "description": "Botón con el icono chevron-left que pasa al mes anterior. Se deshabilita en el mes de config.min."
    },
    {
      "name": "next",
      "kind": "control",
      "interactive": true,
      "presentWhen": "bindings.open",
      "description": "Botón con el icono chevron-right que pasa al mes siguiente. Se deshabilita en el mes de config.max."
    },
    {
      "name": "weekdays",
      "kind": "text",
      "presentWhen": "bindings.open",
      "description": "Las abreviaturas de los días, de lunes a domingo: lun, mar, mié, jue, vie, sáb, dom. Cada una se anuncia con el nombre entero."
    },
    {
      "name": "day",
      "kind": "control",
      "interactive": true,
      "presentWhen": "bindings.open",
      "description": "Un día del mes, en su celda. Se pulsa para elegirlo. Fuera de config.min y config.max se ve apagado, y si está en config.unavailableDates, apagado y tachado: ninguno de los dos se elige. Los huecos de otros meses quedan vacíos."
    },
    {
      "name": "today",
      "kind": "control",
      "interactive": true,
      "presentWhen": "bindings.open",
      "description": "El día de hoy, con un anillo alrededor del número. Se elige como cualquier otro día, si está en el rango."
    },
    {
      "name": "selected-day",
      "kind": "control",
      "interactive": true,
      "presentWhen": "bindings.value",
      "description": "El día de bindings.value, en un círculo relleno y con el número en seminegrita. Si es hoy, el relleno gana al anillo. Lleva los colores del Button primary sin ser un Button: es una celda de la cuadrícula del calendario, con `aria-selected`."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, checkout-delivery-date)."
  },
  "data": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "label",
      "maxWords": 3,
      "description": "El nombre del dato, corto (hasta tres palabras), con mayúscula inicial y tildes, sin punto final, signos de exclamación o interrogación ni emojis («Fecha de entrega»)."
    },
    {
      "name": "helperText",
      "type": "string",
      "part": "helper-text",
      "description": "Texto de ayuda: para qué es la fecha o entre qué días se puede elegir («Entre el 17 y el 30 de agosto»)."
    },
    {
      "name": "errorText",
      "type": "string",
      "part": "error-text",
      "description": "Qué tiene que hacer la persona para corregir el error («Elige un día entre el 17 y el 30 de agosto»). Sustituye a helperText mientras state.invalid es true."
    }
  ],
  "bindings": [
    {
      "name": "value",
      "type": "string",
      "default": "",
      "changeEvent": "onValueChange",
      "part": "value",
      "description": "El día elegido, en ISO 8601 (AAAA-MM-DD, «2026-08-17»), o «» sin ninguno. La persona lo cambia al pulsar un día del calendario o al terminar de escribir una fecha válida: se emite onValueChange con el valor nuevo, y quien usa el componente lo guarda."
    },
    {
      "name": "open",
      "type": "boolean",
      "default": false,
      "changeEvent": "onOpenChange",
      "part": "calendar",
      "description": "Si el calendario está abierto. La persona lo abre con boton-calendario y lo cierra al elegir un día, al pulsar fuera, con Escape o con el mismo botón: se emite onOpenChange."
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
        "date-picker.size.*"
      ],
      "description": "Alto de la caja, tamaño del texto y lado de cada día del calendario, de los tokens date-picker.size.*: sm para filtros densos en web, md por defecto en web y lg en las apps."
    },
    {
      "name": "displayFormat",
      "type": "enum",
      "values": [
        "long",
        "short"
      ],
      "default": "long",
      "part": "value",
      "description": "Cómo se enseña la fecha elegida sin foco: long, «17 de agosto de 2026»; short, «lun, 17 de ago», sin año, solo cuando la fecha cae en los próximos meses del mismo año. Se escribe siempre en DD/MM/AAAA."
    },
    {
      "name": "unavailableDates",
      "type": "list",
      "items": "string",
      "default": [],
      "part": "day",
      "description": "Los días que no se pueden elegir aunque estén entre config.min y config.max, en ISO 8601 (AAAA-MM-DD): festivos, días sin reparto. Los pone cada producto, que no los cambia la persona: no hay ninguno común en Coppel. Se ven apagados y tachados, se anuncian «no disponible», y una fecha escrita que esté en la lista da error al salir del campo."
    },
    {
      "name": "required",
      "type": "boolean",
      "default": false,
      "part": "required-indicator",
      "description": "Hay que elegir un día para continuar. Pinta el asterisco y anuncia el campo como obligatorio; la comprobación la describe validation."
    },
    {
      "name": "min",
      "type": "string",
      "description": "El primer día que se puede elegir, en ISO 8601 (AAAA-MM-DD). Lo fija cada producto: no hay uno común en Coppel. Los días anteriores se ven apagados, y una fecha escrita anterior da error al salir del campo."
    },
    {
      "name": "max",
      "type": "string",
      "description": "El último día que se puede elegir, en ISO 8601 (AAAA-MM-DD). Lo fija cada producto. Los días posteriores se ven apagados, y una fecha escrita posterior da error al salir del campo."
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
      "description": "Se ve la fecha y recibe el foco, pero no se escribe y boton-calendario no aparece.",
      "overrides": [
        "events.onValueChange",
        "events.onOpenChange",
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
        "events.onOpenChange",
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
    "calendar-button": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "previous": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "next": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "day": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "today": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "selected-day": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "textbox",
    "keyboard": [
      "activate",
      "navigate",
      "select",
      "dismiss"
    ],
    "properties": [
      {
        "name": "hint",
        "type": "string",
        "description": "Pista adicional que no está en la pantalla. El formato ya no va aquí: lo dice helperText, que se anuncia con la caja, y así no se repite."
      },
      {
        "name": "calendarButtonLabel",
        "type": "string",
        "default": "Elegir fecha",
        "description": "Nombre accesible de boton-calendario, y del calendario que abre."
      },
      {
        "name": "previousMonthLabel",
        "type": "string",
        "default": "Mes anterior",
        "description": "Nombre accesible de anterior."
      },
      {
        "name": "nextMonthLabel",
        "type": "string",
        "default": "Mes siguiente",
        "description": "Nombre accesible de siguiente."
      }
    ]
  },
  "events": [
    {
      "name": "onValueChange",
      "type": "event",
      "payload": "string",
      "description": "Se emite al elegir un día distinto del elegido, o al terminar de escribir una fecha válida, con su AAAA-MM-DD; y con «» al vaciar la caja. Es el aviso de cambio de bindings.value. No se emite con disabled ni con readOnly, ni con una fecha a medio escribir."
    },
    {
      "name": "onOpenChange",
      "type": "event",
      "payload": "boolean",
      "description": "Se emite al abrir o cerrar el calendario, con true o false. Es el aviso de cambio de bindings.open."
    }
  ],
  "validation": {
    "checks": [
      "required",
      "min",
      "max"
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
        "config.required": true
      },
      "require": {
        "present": "data.errorText"
      },
      "severity": "warning",
      "message": "Un campo obligatorio necesita el texto que se enseña si se deja sin fecha."
    }
  ],
  "content": {
    "guideline": "contenido/mensajes-de-error"
  },
  "rules": {
    "always": [
      "La etiqueta encima de la caja, siempre visible: corta, con mayúscula inicial y sin punto final.",
      "Un solo día, normalmente futuro: la entrega, la cita o el pago. config.min y config.max los pone cada producto.",
      "data.helperText dice entre qué días se puede elegir cuando hay config.min o config.max.",
      "data.helperText dice también el formato, DD/MM/AAAA, que así sigue a la vista mientras se escribe: el placeholder desaparece con el primer número («Ejemplo: 25/08/2026. Elige un día entre el 17 y el 30 de agosto»), con el ejemplo como en los mensajes de error.",
      "El error se enseña al salir del campo y dice cómo corregirlo, en data.errorText.",
      "El mismo config.size que el resto de campos del formulario; en las apps, lg."
    ],
    "never": [
      "Un periodo con fecha de inicio y de fin: el DatePicker elige un día.",
      "Una fecha lejana en el pasado, como la de nacimiento: eso se escribe en un TextField, sin calendario.",
      "Una hora: el DatePicker no la lleva.",
      "config.displayFormat short con una fecha que puede caer en otro año: sin año, sería ambigua.",
      "El color como única señal de hoy, del día elegido, del que no está disponible o del error.",
      "disabled para enseñar una fecha que no se puede cambiar: eso es readOnly."
    ]
  },
  "openQuestions": [
    "Si algún producto necesita un periodo (de un día a otro), ¿se amplía el DatePicker o es otro componente?"
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/date-picker/date-picker.contrato.json` | `72a3438bc8df1eff67d52c735384d4c732e800a8` |
| `componentes/date-picker/date-picker.guia.md` | `e3fc74298669b220f5067970b6c7a043834366e5` |
| `componentes/date-picker/date-picker.web.md` | `bffb26083b8d9d5798ea6d11f643f36a7efd4ee0` |
| `tokens/componentes/date-picker.tokens.json` | `d57e900c9afe29a9e734f94057569b7190dc7419` |
