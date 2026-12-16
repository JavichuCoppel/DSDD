# DatePicker

## Definición

> **Borrador.** Es una propuesta de /dsdd. No reproduce los date pickers de producción: es la mejor versión que se puede construir con los semánticos actuales, con la misma anatomía de campo que el TextField. Los casos que tiene que cubrir salen del kit de Material 3 de Android (página DatePickers), del Date Picker de Apple en iOS y del campo de fecha del cotizador de PISyS en Web, que no tiene página propia. Los nombres nativos marcados «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El DatePicker sirve para elegir **un día**, casi siempre futuro: la fecha de entrega, la de una cita o la de un pago. La etiqueta va encima de la caja, y la fecha se escribe en DD/MM/AAAA o se elige en un calendario que abre el botón del final de la caja. Sin foco, la fecha elegida se lee en texto: «17 de agosto de 2026».

```ejemplo
filled required helper: Fecha de entrega
```

Comparte con el TextField la etiqueta, la marca de obligatorio, la caja, el texto de ayuda, el de error y los tokens `field.*`. La diferencia es el dato: un día de un calendario, con un primer y un último día que pone cada producto (`config.min` y `config.max`). Para escribir un texto libre está el TextField; para elegir de una lista cerrada, el Select.

## Casos de uso

- La fecha de entrega de un pedido, entre los días que ofrece la logística.
- La fecha de una cita: recoger en tienda, una visita técnica, una consulta.
- La fecha de un pago o de un recordatorio de pago.

En un formulario va en la misma columna que los TextField, con el mismo `config.size`. Lo normal es que el día esté en las próximas semanas, así que el calendario se abre en el mes del día elegido o, sin ninguno, en el de hoy.

## Cuándo usarlo

```ejemplo
empty helper: Fecha de cita
```

- La etiqueta encima de la caja, siempre visible: corta, con mayúscula inicial y sin punto final.
- Un solo día, normalmente futuro: la entrega, la cita o el pago. `config.min` y `config.max` los pone cada producto.
- `data.helperText` dice entre qué días se puede elegir cuando hay `config.min` o `config.max`.
- `data.helperText` dice también el formato, DD/MM/AAAA, que así sigue a la vista mientras se escribe: el placeholder desaparece con el primer número («Ejemplo: 25/08/2026. Elige un día entre el 17 y el 30 de agosto»), con el ejemplo como en los mensajes de error.
- El error se enseña al salir del campo y dice cómo corregirlo, en `data.errorText`.
- El mismo `config.size` que el resto de campos del formulario; en las apps, `lg`.

## Cuándo no usarlo

```ejemplo
invalid: Fecha de nacimiento
```

- Un periodo con fecha de inicio y de fin: el DatePicker elige un día.
- Una fecha lejana en el pasado, como la de nacimiento: eso se escribe en un TextField, sin calendario.
- Una hora: el DatePicker no la lleva.
- `config.displayFormat` `short` con una fecha que puede caer en otro año: sin año, sería ambigua.
- El color como única señal de hoy, del día elegido, del que no está disponible o del error.
- `disabled` para enseñar una fecha que no se puede cambiar: eso es `readOnly`.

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

## Accesibilidad

- En Web, el patrón es el «Date Picker Dialog» de WAI-ARIA: la caja es un `textbox` con el formato en su descripción, el botón de calendario abre un diálogo con su nombre (`accessibility.calendarButtonLabel`) y, dentro, el mes es una tabla `grid` con los días como celdas que se eligen. El nombre accesible del campo es `data.label`, siempre en pantalla.
- Al abrirse, el foco va al día elegido o, sin ninguno, al de hoy, o al primero que se puede elegir. Las flechas mueven un día o una semana; Inicio y Fin, al lunes y al domingo de esa semana; RePág y AvPág, al mes anterior y al siguiente, y con Mayúsculas, al año anterior y al siguiente. Intro o Espacio eligen el día y cierran; Escape cierra sin cambiar nada. El foco vuelve al botón de calendario.
- Cada día se anuncia con su fecha entera, «lunes, 17 de agosto de 2026», y su situación: «hoy», «elegido» o «no disponible». El mes se anuncia al cambiar. Los días de la semana se anuncian con su nombre entero, no con la abreviatura.
- Hoy se marca con un anillo y el elegido con un círculo relleno y la seminegrita; el no disponible, además de apagado, va tachado. Ninguna de las tres situaciones depende solo del color (WCAG 1.4.1).
- Escribir la fecha es siempre posible, con el teclado numérico y la barra puesta sola: el calendario no es el único camino (WCAG 2.1.1 y 2.5.7).
- El texto de ayuda y el de error se anuncian después del nombre; el error, también al aparecer. `config.required` anuncia el campo como obligatorio.
- El borde de reposo, el de solo lectura, el de foco y el de error dan al menos 3:1 sobre las tres superficies en Coppel Light y Coppel Dark (WCAG 1.4.11), con los mismos `field.*` que el TextField. El texto de cada día y el del día elegido dan 4,5:1 sobre su fondo; el anillo de hoy, 3:1. Los días que no se eligen están exentos (WCAG 1.4.3).
- Lo comprobado: el contraste de los textos y fondos de los días, con `validar.mjs`, y el del anillo de hoy, aparte, en los dos temas. No se ha probado con lector de pantalla ni en un dispositivo, así que esta guía no lo certifica.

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
