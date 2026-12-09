---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en number-field.contrato.json y la guía en number-field.guia.md.
component: number-field
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: NumberInput de Chakra UI v3 (NumberInput.Root, NumberInput.Input, NumberInput.DecrementTrigger y NumberInput.IncrementTrigger) dentro de Field, envuelto en DsNumberField con una receta propia del DS
---

# NumberField · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en el `input` |
| `data.label` | `Field.Label` |
| `data.helperText` | `Field.HelperText` |
| `data.warningText` | Texto del DS bajo la caja, con el icono de aviso, enlazado con `aria-describedby` (por confirmar) |
| `data.errorText` | `Field.ErrorText`, con el icono de error delante |
| `bindings.value` | `value` (como número; Chakra lo entrega como texto y número en `onValueChange`) |
| `config.size` | `size` (receta del DS) |
| `config.buttons` | `sides`: los dos disparadores a los lados del `NumberInput.Input`; `end`: `NumberInput.Control` con los dos disparadores apilados, como el NumberInput por defecto de Chakra |
| `config.removable` | El DS cambia `NumberInput.DecrementTrigger` por un `IconButton` con la papelera en el mínimo (por confirmar) |
| `config.min` | `min` |
| `config.max` | `max` |
| `config.step` | `step` |
| `state.warning` | Atributo `data-warning` de la receta del DS (por confirmar) |
| `state.invalid` | `invalid` en `Field.Root` |
| `state.readOnly` | `readOnly` en `Field.Root` |
| `state.disabled` | `disabled` en `Field.Root` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |
| `accessibility.decrementLabel` · `accessibility.incrementLabel` · `accessibility.removeLabel` | `aria-label` de cada botón |
| `events.onValueChange` | `onValueChange`, que recibe `{ value, valueAsNumber }`: el DS entrega `valueAsNumber` |
| `events.onRemove` | Clic en el botón de eliminar (por confirmar) |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` | `string` | — | Lo que envía el formulario HTML. Compose y SwiftUI no envían formularios. |

## Variantes

Sin variantes: la receta del DS pinta los tres tamaños con `number-field.size.*`.

## Estados

`:hover`, `:focus-within` y los atributos `data-invalid`, `data-readonly` y `data-disabled` de Chakra, más `data-warning` del DS, cambian los tokens `number-field.box.*`. Chakra pone `data-disabled` en el botón de menos en el mínimo y en el de más en el máximo.

## Área táctil y texto

- **Área de pulsación:** con `sides`, cada botón mide `number-field.size.<tamaño>.action` en ancho y alto, al menos 24 × 24 px.
- Con `end`, cada flecha mide `number-field.arrows.width` de ancho y la mitad del alto de la caja. Por debajo del objetivo de WCAG 2.5.8 vale su excepción de control equivalente: el campo y las flechas del teclado hacen lo mismo.
- El valor no baja de `font-size.body.lg` en `md` y `lg`: por debajo, Safari de iOS amplía la página al enfocar. `sm` es solo para escritorio.
- Con la letra del navegador ampliada, la caja crece en alto y la etiqueta y los textos de debajo pasan a varias líneas.

## Temas

Los colores salen de los tokens `number-field.*`, que cambian con el tema (Coppel Light y Coppel Dark). Nada de colores sueltos en la receta.

## Reglas de la plataforma

- `inputMode="numeric"` en el `input`, para el teclado numérico en el móvil.
- Los botones llevan `tabIndex={-1}`: el foco se queda en el `input` y las flechas hacen lo mismo.
- La cantidad fuera de rango no se corrige al salir del campo: `clampValueOnBlur={false}` y el DS pone `invalid` con `data.errorText`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `spinbutton` (el del `input` de `NumberInput`)

**Interacción con teclado**

- Tab llega al valor; los botones no reciben el foco.
- Flecha arriba y abajo suman y restan `config.step`; Inicio y Fin van al mínimo y al máximo; RePág y AvPág cambian de diez pasos en diez.

**Lector de pantalla**

- Lee la etiqueta, la cantidad (`aria-valuenow`), el mínimo y el máximo (`aria-valuemin` y `aria-valuemax`) y el texto de ayuda, de aviso o de error, por `aria-describedby`.
- El aviso y el error se anuncian al aparecer.

**Atributos ARIA**

- `aria-invalid` con `state.invalid` y `aria-describedby` hacia la ayuda, el aviso y el error. Los pone `Field.Root`.

## Código

### Básico

```
import { DsNumberField } from '@coppel/dsdd'

const [piezas, setPiezas] = useState(1)

<DsNumberField
  label="Cantidad"
  min={1}
  max={50}
  helperText="Máximo 50 piezas"
  errorText="Puedes agregar hasta 50 piezas"
  value={piezas}
  onValueChange={({ valueAsNumber }) => setPiezas(valueAsNumber)}
  data-testid="cart-quantity"
/>
```

### En el carrito, con eliminar

```
<DsNumberField label="Cantidad" min={1} max={50} removable value={piezas} onValueChange={cambiar} onRemove={quitar} />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.2.0 | 14/11/2026 | Beta | `config.buttons` (las dos flechas a la derecha, `end`) y `config.max` por defecto 50 |
| 0.1.0 | 14/11/2026 | Beta | Propuesta de /dsdd. Sustituye a `NumberInput` de producción, que pasa a llamarse NumberField |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
