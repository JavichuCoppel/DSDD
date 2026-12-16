---
# BORRADOR (15/11/2026). Lo propio de Android; el contrato común está en date-picker.contrato.json y la guía en date-picker.guia.md.
component: date-picker
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: BasicTextField con el decorationBox del DS, el mismo que el del TextField, y DatePicker de Material 3 dentro de un ModalBottomSheet del DS, sin botones de confirmar
  xml:
    name: XML
    status: planned
    version: 0.1.0
    updated: 15/11/2026
    base: TextInputLayout con el estilo del DS y MaterialDatePicker de Material Components (por confirmar)
---

# DatePicker · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` |
| `data.label` | Parámetro `label`, en un `Text` encima de la caja |
| `data.helperText` · `data.errorText` | Parámetros `helperText` y `errorText` |
| `bindings.value` | `value: String` (AAAA-MM-DD) y `onValueChange`; dentro, `rememberDatePickerState` en milisegundos UTC |
| `bindings.open` | `expanded` y `onExpandedChange`: muestran u ocultan el `ModalBottomSheet` |
| `config.size` | Parámetro `size` |
| `config.displayFormat` | Parámetro `displayFormat`, con `DateTimeFormatter.ofPattern` en `Locale("es", "MX")` (por confirmar) |
| `config.unavailableDates` | Parámetro `unavailableDates: List<String>`, que el DS lleva a `selectableDates` del `DatePickerState` |
| `config.required` | Parámetro `required` |
| `config.min` · `config.max` | Parámetros `min` y `max`, que pasan a `yearRange` y a `selectableDates` del `DatePickerState` |
| `state.invalid` | Parámetro `invalid`, con `Modifier.semantics { error(errorText) }` |
| `state.readOnly` | Parámetro `readOnly`: la caja recibe el foco, no se escribe y no hay botón de calendario |
| `state.disabled` | `enabled = false` (Compose lo invierte) |
| `accessibility.hint` | `Modifier.semantics { stateDescription }` (por confirmar) |
| `accessibility.calendarButtonLabel` | `contentDescription` del botón de calendario |
| `accessibility.previousMonthLabel` · `accessibility.nextMonthLabel` | Los pone el `DatePicker` de Material 3 en el idioma del sistema (por confirmar que se pueden cambiar) |
| `events.onValueChange` | `onValueChange: (String) -> Unit` |
| `events.onOpenChange` | `onExpandedChange: (Boolean) -> Unit` |

## Variantes

Sin variantes. En las apps se usa `config.size` `lg`.

## Estados

`InteractionSource` da el foco y el pulsado de la caja; los tokens `date-picker.box.*` cambian con `invalid`, `readOnly` y `enabled`. En el calendario, los colores de `DatePickerDefaults.colors` salen de los tokens: `selectedDayContainerColor` de `date-picker.selected.bg`, `todayDateBorderColor` de `date-picker.today.border` y `disabledDayContentColor` de `date-picker.day.text.disabled`. No hay hover en táctil.

## Área táctil y texto

- **Caja:** la caja entera pone el foco en el texto, con su área táctil de 48 × 48 dp como mínimo.
- **Botón de calendario:** su área táctil es de 48 × 48 dp, dentro de la caja.
- **Cada día:** su área táctil es la celda, de 48 × 48 dp.
- **Mes anterior y mes siguiente:** su área táctil es de 48 × 48 dp.
- Las celdas se apilan sin hueco y sus áreas no se pisan.
- **Texto escalable:** las tallas van en `sp`. Con la letra grande del sistema, la caja crece en alto y el calendario se desplaza dentro de la hoja.

## Temas

Los colores salen de los tokens `date-picker.*` como colores del tema del DS (Coppel Light y Coppel Dark).

## Reglas de la plataforma

- El calendario es el `DatePicker` de Material 3 con `showModeToggle = false` y sin título ni cabecera grande: se escribe en la caja, no en la hoja. Va dentro de un `ModalBottomSheet` con `rememberModalBottomSheetState(skipPartiallyExpanded = true)`, el fondo `date-picker.calendar.bg` y el radio `date-picker.calendar.radius` en las esquinas de arriba, y centrado a lo ancho.
- **Elegir al pulsar:** el DS observa `datePickerState.selectedDateMillis`; al cambiar, emite `onValueChange` y cierra la hoja. Sin botones de confirmar: atrás, deslizar la hoja hacia abajo o tocar fuera cierran sin cambiar nada. No se usa `DatePickerDialog`, que es un diálogo y pide un `confirmButton`.
- **La semana empieza en lunes:** el `DatePicker` de Material 3 toma el primer día del `Locale`, y `es-MX` empieza en domingo. Se fuerza con un `CalendarLocale` que empiece en lunes (por confirmar el mecanismo en la versión de Material 3 que se use).
- Sin selector de año: el `DatePicker` de Material 3 lo abre al tocar el mes; se desactiva o se limita `yearRange` a los años de `config.min` a `config.max` (por confirmar).
- **Días no disponibles:** el DS lleva `config.unavailableDates` a `SelectableDates.isSelectableDate`, que es también donde van `min` y `max`. El tachado del no disponible lo tiene que dibujar el DS: Material 3 solo apaga el día (por confirmar).
- La caja usa `KeyboardType.Number` y una `VisualTransformation` que pone las barras de DD/MM/AAAA.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** campo de texto, con un botón que abre una hoja

**TalkBack**

- La caja lee la etiqueta, «obligatorio» si lo es, la fecha en texto, y la ayuda (que dice el formato) o el error.
- Cada día lee su fecha entera, «lunes, 17 de agosto de 2026», y si es hoy, si está elegido o si no está disponible.
- Al cerrar la hoja, el foco vuelve al botón de calendario.

## Código

### Básico

```
var entrega by rememberSaveable { mutableStateOf("") }

DsDatePicker(
    label = "Fecha de entrega",
    helperText = "Ejemplo: 25/08/2026. Elige un día entre el 17 y el 30 de agosto",
    min = "2026-08-17",
    max = "2026-08-30",
    unavailableDates = listOf("2026-08-23", "2026-08-30"),
    value = entrega,
    onValueChange = { entrega = it },
    size = DsDatePickerSize.Lg,
    modifier = Modifier.testTag("checkout-delivery-date"),
)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta de /dsdd. Sustituye al kit de Material 3 sin adaptar de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
