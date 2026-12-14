---
component: date-picker
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.0
    updated: 14/12/2026
    base: DsDatePicker de @coppel/dsdd/componentes, sobre DatePicker de Ark UI (Zag.js) que usa Chakra UI v3.38.0 (la 3.38.0 lo trae), con caja y receta propias del DS
---

# DatePicker · Web

## Cómo se llama cada parte del contrato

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
- **Días no disponibles:** el DS convierte `config.unavailableDates` en la función `isDateUnavailable` de `DatePicker.Root`, que apaga el día y lo marca con `data-unavailable`. La receta lo tacha y lo pone con `text-decoration: line-through`.
- **Un `value`, `min` o `max` que no es una fecha válida** (AAAA-MM-DD que no existe, como «2026-02-31», o texto suelto) cuenta como vacío: el campo se pinta sin fecha en vez de romperse.
- **Input propio, no `DatePicker.Input`:** el `input` que muestra DD/MM/AAAA es un `chakra.input` del DS, no el `DatePicker.Input` de Ark. Así el DS controla la máscara, el formato de pantalla y la validación sin depender de las props `format`/`parse` de Ark, que no soportan escritura carácter a carácter.
- **Portal con contenedor propio:** el `DatePicker.Positioner` va dentro de un `Portal` cuyo `container` apunta a un `div` con `display: contents` dentro de `Field.Root`. Así el calendario queda dentro del árbol del componente y hereda la clase del tema (Coppel Dark) de la pantalla. El Select hace lo mismo con su lista.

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

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta de /dsdd. Web no tenía date picker: el cotizador de PISyS usaba un campo de texto con el icono `calendar-store` |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 14/12/2026 | Beta | Implementación web completa (CDS-T116 F5; tanda T3): DsDatePicker, receta dsddDatePicker, historias y cobertura. Resueltos todos los «por confirmar». Chakra v3.38.0 confirmada. Input propio con máscara DD/MM/AAAA; Portal con contenedor para herencia del tema oscuro |
