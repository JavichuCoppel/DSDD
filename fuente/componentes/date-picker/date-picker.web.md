---
# BORRADOR (15/11/2026). Lo propio de web; el contrato común está en date-picker.contrato.json y la guía en date-picker.guia.md.
component: date-picker
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: DatePicker de Ark UI (Zag.js), el que usa Chakra UI v3, envuelto en DsDatePicker con la caja y una receta propias del DS (por confirmar la versión de Chakra que lo trae)
---

# DatePicker · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `DatePicker.Input` |
| `data.label` | `DatePicker.Label` |
| `data.helperText` | `Field.HelperText` |
| `data.errorText` | `Field.ErrorText`, con el icono de error delante |
| `bindings.value` | `value` de `DatePicker.Root`, una lista de un `DateValue`: el DS entrega y recibe AAAA-MM-DD (por confirmar) |
| `bindings.open` | `open` de `DatePicker.Root` |
| `config.size` | `size` (receta del DS) |
| `config.displayFormat` | `format` de `DatePicker.Root`, con `Intl.DateTimeFormat('es-MX', …)` sin foco; con foco, DD/MM/AAAA (por confirmar) |
| `config.unavailableDates` | `unavailableDates: string[]`, que el DS pasa a `isDateUnavailable` de `DatePicker.Root` (por confirmar) |
| `config.required` | `required` en `Field.Root`, con `Field.RequiredIndicator` |
| `config.min` | `min` de `DatePicker.Root` (un `DateValue`, con `parseDate`) |
| `config.max` | `max` de `DatePicker.Root` |
| `state.invalid` | `invalid` en `Field.Root` |
| `state.readOnly` | `readOnly` en `DatePicker.Root` |
| `state.disabled` | `disabled` en `DatePicker.Root` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |
| `accessibility.calendarButtonLabel` | `aria-label` de `DatePicker.Trigger` (por confirmar: Ark trae el suyo en inglés) |
| `accessibility.previousMonthLabel` · `accessibility.nextMonthLabel` | `aria-label` de `DatePicker.PrevTrigger` y `DatePicker.NextTrigger` (por confirmar) |
| `events.onValueChange` | `onValueChange`, que recibe `{ value, valueAsString }`: el DS entrega `value[0].toString()`, o «» |
| `events.onOpenChange` | `onOpenChange`, que recibe `{ open }` |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` | `string` | — | Lo que envía el formulario HTML, en AAAA-MM-DD. Compose y SwiftUI no envían formularios. |

## Variantes

Sin variantes: la receta del DS pinta los tres tamaños con `date-picker.size.*`, la caja y cada día del calendario.

## Estados

`:hover` y los atributos `data-focus`, `data-invalid`, `data-readonly` y `data-disabled` cambian los tokens `date-picker.box.*`. En el calendario, Ark marca cada celda con `data-today`, `data-selected`, `data-unavailable` y `data-disabled`, y la receta los lleva a `date-picker.today.*`, `date-picker.selected.*` y `date-picker.day.*`. El tachado del no disponible es `text-decoration: line-through`.

## Área táctil y texto

- **Área de pulsación de la caja:** toda la caja pone el foco en el `input`.
- **Botón de calendario:** su área es de 24 × 24 px como mínimo, el de WCAG 2.5.8; el sombreado mide `date-picker.size.<tamaño>.action`.
- **Cada día:** su área es la celda entera, de `date-picker.size.<tamaño>.day` de lado, y nunca baja de 24 × 24 px.
- **Mes anterior y mes siguiente:** su área es de 24 × 24 px como mínimo, y miden lo que un día.
- Las celdas se tocan sin hueco y sus áreas no se pisan.
- El texto escrito no baja de `font-size.body.lg` en `md` y `lg`: por debajo, Safari de iOS amplía la página al enfocar. `sm` es solo para escritorio.
- Con la letra del navegador ampliada, la caja crece en alto, y el calendario, en ancho y alto.

## Temas

Los colores salen de los tokens `date-picker.*`, que cambian con el tema (Coppel Light y Coppel Dark). Nada de colores sueltos en la receta.

## Reglas de la plataforma

- El calendario va en `DatePicker.Positioner` dentro de un `Portal`, con `date-picker.calendar.layer`, para que no lo recorte un contenedor con `overflow`. Si no cabe debajo, se abre encima.
- `startOfWeek={1}`: la semana empieza en lunes, aunque el `locale` sea `es-MX`.
- `closeOnSelect` en `true` y `selectionMode="single"`. Sin `fixedWeeks` y sin días de otros meses (`outsideDaySelectable` en `false`, y la celda vacía).
- El `input` lleva `inputMode="numeric"` y una máscara que pone la barra sola. La fecha escrita se interpreta con `parse` en DD/MM/AAAA, nunca en el formato del navegador.
- Sin vista de años ni de meses: `view` se queda en `day`.
- **Días no disponibles:** el DS convierte `config.unavailableDates` en la función `isDateUnavailable` de `DatePicker.Root`, que apaga el día y lo marca con `data-unavailable` (por confirmar). La receta lo tacha.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `textbox` con un `button` que abre un `dialog` con una tabla `grid` (patrón «Date Picker Dialog» de WAI-ARIA)

**Interacción con teclado**

- En la caja, se escribe; Tab llega al botón de calendario, e Intro o Espacio lo abren.
- En el calendario, las flechas mueven un día o una semana; Inicio y Fin, al lunes y al domingo; RePág y AvPág, de mes; con Mayúsculas, de año. Intro o Espacio eligen y cierran; Escape cierra.

**Lector de pantalla**

- La caja lee la etiqueta, «obligatorio» si lo es, la fecha en texto, y la ayuda (que dice el formato) o el error, por `aria-describedby`.
- Cada día lee su fecha entera y su situación: `aria-current="date"` para hoy, `aria-selected` para el elegido y `aria-disabled` para el que no se elige, con «no disponible» en su nombre.
- El mes de la cabecera está en una región `aria-live="polite"`.

## Código

### Básico

```
import { DsDatePicker } from '@coppel/dsdd'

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

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta de /dsdd. Web no tenía date picker: el cotizador de PISyS usaba un campo de texto con el icono `calendar-store` |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
