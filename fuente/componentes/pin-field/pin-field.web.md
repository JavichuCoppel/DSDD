---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en pin-field.contrato.json y la guía en pin-field.guia.md.
component: pin-field
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.0
    updated: 14/12/2026
    base: DsPinField de @coppel/dsdd/componentes, sobre Field de Chakra UI v3 con un solo Input y celdas visuales propias
---

# PinField · Web

## Cómo se llama cada parte del contrato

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

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` | `string` | — | Lo que envía el formulario HTML. Compose y SwiftUI no envían formularios. |

## Variantes

Sin variantes: la receta del DS pinta los tres tamaños con `pin-field.size.*` y tantas celdas como `config.length`. Las celdas son `div` con `aria-hidden="true"` encima de un `input` transparente que ocupa toda la fila.

## Estados

`:hover` y `:focus-within` de la fila y los atributos `data-invalid`, `data-readonly` y `data-disabled` de Chakra cambian los tokens `pin-field.cell.*`. La celda con el foco se calcula con la posición del cursor del `input` (`selectionStart`).

## Área táctil y texto

- **Área de pulsación:** toda la fila de celdas es el `input`, con un área de 24 × 24 px como mínimo, la de WCAG 2.5.8; mide `pin-field.size.<tamaño>.box` de alto.
- El carácter no baja de `font-size.body.lg` en `md` y `lg`: por debajo, Safari de iOS amplía la página al enfocar. `sm` es solo para escritorio.
- Con la letra del navegador ampliada, las celdas crecen en alto y en ancho hasta llenar la fila; la etiqueta y los textos de debajo pasan a varias líneas.

## Reglas de la plataforma

- Un `input` por campo, nunca uno por celda: el autocompletado y el gestor de contraseñas rellenan un campo, y pegar el código entero funciona sin repartirlo.
- Al pegar, el DS quita espacios y guiones y descarta lo que `config.type` no admite antes de emitir `onValueChange`.
- La API WebOTP (`navigator.credentials.get({ otp })`) es opcional y la usa la pantalla, no el componente: el componente solo recibe el valor vía `value` / `onValueChange`.
- `onComplete` no envía el formulario.

## Accesibilidad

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

## Código

### Código de verificación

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

### NIP

```
<DsPinField label="NIP" length={4} mask autoComplete="off" />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta de /dsdd. Sustituye a `PinInput` y al `.OTP Field` de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 14/12/2026 | Beta | Componente React `DsPinField` implementado (CDS-T116 F5, T3): un solo `input` transparente con celdas visuales `aria-hidden`, `type="password"` con `mask`, `positionLabel` vía `useState` + `hidden span`, API WebOTP confirmada como responsabilidad de la pantalla; resueltos los tres «por confirmar» |
