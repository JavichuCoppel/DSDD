---
# BORRADOR (15/11/2026). Lo propio de iOS; el contrato común está en date-picker.contrato.json y la guía en date-picker.guia.md.
component: date-picker
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: UITextField del DS, el mismo que el del TextField, con un botón de calendario que presenta un UICalendarView (UICalendarSelectionSingleDate) en una hoja
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: Vista propia del DS con el campo del TextField y el mismo UICalendarView envuelto en UIViewRepresentable, en una .sheet
---

# DatePicker · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.label` | Propiedad `label` | Parámetro `label` |
| `data.helperText` · `data.errorText` | Propiedades `helperText` y `errorText` | Parámetros `helperText` y `errorText` |
| `bindings.value` | `value: String` (AAAA-MM-DD), con su acción | `value: Binding<String>` |
| `bindings.open` | `isCalendarPresented`, que presenta y cierra la hoja | `isPresented: Binding<Bool>` de `.sheet` |
| `config.size` | Propiedad `size` | Parámetro `size` |
| `config.displayFormat` | Propiedad `displayFormat`, con `Date.FormatStyle` en `es_MX` (por confirmar) | Parámetro `displayFormat` |
| `config.unavailableDates` | Propiedad `unavailableDates: [String]`, que responde a `dateSelection(_:canSelectDate:)` | Parámetro `unavailableDates: [String]`, igual |
| `config.required` | Propiedad `isRequired` | Parámetro `isRequired` |
| `config.min` · `config.max` | Propiedades `min` y `max`, que pasan a `availableDateRange` del `UICalendarView` | Parámetros `min` y `max`, igual |
| `state.invalid` | Propiedad `isInvalid` | Parámetro `isInvalid` |
| `state.readOnly` | Propiedad `isReadOnly`: no se escribe y no hay botón de calendario | Parámetro `isReadOnly` |
| `state.disabled` | `isEnabled = false` | `.disabled(true)` |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |
| `accessibility.calendarButtonLabel` | `accessibilityLabel` del botón de calendario | `.accessibilityLabel` del botón |
| `accessibility.previousMonthLabel` · `accessibility.nextMonthLabel` | Los pone el `UICalendarView` en el idioma del sistema (por confirmar) | Igual |
| `events.onValueChange` | `dateSelection(_:didSelectDate:)` de `UICalendarSelectionSingleDateDelegate`, y la edición de la caja | El `Binding`, o `.onChange(of:)` |
| `events.onOpenChange` | Al presentar y al cerrar la hoja (`presentationControllerDidDismiss`) | El `Binding` de `.sheet` |

## Variantes

Sin variantes. En las apps se usa `config.size` `lg`.

## Estados

La caja cambia los tokens `date-picker.box.*` con el foco, `isInvalid`, `isReadOnly` e `isEnabled`. En el calendario, `tintColor` sale de `date-picker.selected.bg`; el anillo de hoy y el tachado del no disponible los dibuja el DS con `UICalendarView.Decoration` (por confirmar). No hay hover en táctil.

## Área táctil y texto

- **Caja:** la caja entera pone el foco en el texto, con su área táctil de 44 × 44 pt como mínimo.
- **Botón de calendario:** su área táctil es de 44 × 44 pt, dentro de la caja.
- **Cada día:** su área táctil es la celda, de 44 × 44 pt como mínimo.
- **Mes anterior y mes siguiente:** su área táctil es de 44 × 44 pt.
- Las celdas se apilan sin hueco y sus áreas no se pisan.
- **Texto escalable:** Tipo dinámico. La caja crece en alto y el calendario se desplaza dentro de la hoja; nunca se corta.

## Temas

Los colores salen de los tokens `date-picker.*` como colores dinámicos que cambian con el tema (Coppel Light y Coppel Dark).

## Reglas de la plataforma

- **`UICalendarView`, no el `DatePicker` de SwiftUI.** El `DatePicker` de SwiftUI, en `.graphical`, admite un rango (`in:`) pero no deshabilita días sueltos, y en `.wheels` es la rueda del kit, que no enseña el día de la semana. `UICalendarView` (iOS 16) admite rango, días que no se eligen (`canSelectDate`) y decoraciones; en SwiftUI va envuelto en `UIViewRepresentable` (por confirmar con desarrollo).
- **La semana empieza en lunes:** `calendar.firstWeekday = 2` en el `Calendar` del `UICalendarView`, con `locale` `es_MX`.
- **Elegir al pulsar:** `dateSelection(_:didSelectDate:)` emite `onValueChange` y cierra la hoja. Sin «Cancelar» ni «Confirmar»: deslizar la hoja hacia abajo o tocar fuera cierra sin cambiar nada.
- La hoja tiene el detent `.medium`, y en iPad se presenta como `popover` anclado al botón de calendario.
- **Días no disponibles:** con `config.unavailableDates`, el DS responde `false` en `dateSelection(_:canSelectDate:)` y marca esos días con su decoración, tachados (por confirmar).
- La caja usa `keyboardType = .numberPad` y pone las barras de DD/MM/AAAA al escribir.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** campo de texto, con un botón que presenta el calendario

**VoiceOver**

- La caja lee la etiqueta, «obligatorio» si lo es, la fecha en texto, y la ayuda (que dice el formato) o el error.
- Cada día lee su fecha entera, «lunes, 17 de agosto de 2026», y si es hoy, si está elegido o si no está disponible: el `UICalendarView` da los dos primeros, y «no disponible» lo añade el DS (por confirmar).
- Al cerrar la hoja, el foco vuelve al botón de calendario.

## Código

### UIKit · Básico

```
let entrega = DSDatePicker(label: "Fecha de entrega", size: .lg)
entrega.helperText = "Ejemplo: 25/08/2026. Elige un día entre el 17 y el 30 de agosto"
entrega.min = "2026-08-17"
entrega.max = "2026-08-30"
entrega.unavailableDates = ["2026-08-23", "2026-08-30"]
entrega.accessibilityIdentifier = "checkout-delivery-date"
entrega.addAction(UIAction { [weak self] _ in self?.guardar(entrega.value) }, for: .valueChanged)
```

### SwiftUI · Básico

```
@State private var entrega = ""

DSDatePicker(
    label: "Fecha de entrega",
    value: $entrega,
    helperText: "Ejemplo: 25/08/2026. Elige un día entre el 17 y el 30 de agosto",
    min: "2026-08-17",
    max: "2026-08-30",
    unavailableDates: ["2026-08-23", "2026-08-30"],
    size: .lg
)
.accessibilityIdentifier("checkout-delivery-date")
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta de /dsdd. Sustituye al kit de Apple de producción (rueda y calendario con hora) |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
