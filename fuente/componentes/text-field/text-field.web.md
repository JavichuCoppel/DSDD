---
# BORRADOR (13/11/2026). Lo propio de web; el contrato común está en text-field.contrato.json y la guía en text-field.guia.md.
component: text-field
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.0
    updated: 09/12/2026
    base: DsTextField de @coppel/dsdd/componentes, sobre el Field de Chakra UI v3 (Field.Root, Field.Label, Field.HelperText y Field.ErrorText) e Input, con una receta propia del DS
---

# TextField · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsTextField` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, que va al `input` |
| `data.label` | `label`, en `Field.Label` |
| `data.leadingIcon` · `data.trailingIcon` | `leadingIcon` · `trailingIcon`: dentro de la caja, antes y después del `input`, con `aria-hidden` |
| `data.prefix` · `data.suffix` | `prefix` · `suffix`: texto dentro de la caja, con `aria-hidden`; con `currency`, el prefijo es `$` |
| `data.placeholder` | `placeholder` |
| `data.helperText` | `helperText`, en `Field.HelperText` |
| `data.errorText` | `errorText`, en `Field.ErrorText`, con el icono de error delante |
| `bindings.value` | `value` (controlado) o `defaultValue`; con `currency`, el importe sin formato |
| `config.type` | `type` del `input` (`text`, `email`, `tel`, `url`, `password`) e `inputMode`; `currency` es `type="text"` con `inputMode="decimal"` y formato del DS |
| `config.size` | `size` (receta del DS) |
| `config.clearable` | `clearable`: un botón dentro de la caja, con el icono de cerrar, cuando hay texto |
| `config.showCounter` | `showCounter` (con `maxLength`): «n/máximo» bajo la caja, enlazado con `aria-describedby` |
| `config.required` | `required` en `Field.Root`, con `Field.RequiredIndicator` |
| `config.minLength` | `minLength`, comprobado por el DS al salir del campo |
| `config.maxLength` | `maxLength` |
| `config.pattern` | `pattern`, comprobado por el DS al salir del campo |
| `config.autocomplete` | `autoComplete` |
| `state.invalid` | `invalid` en `Field.Root`; sin él, lo decide la validación al salir del campo |
| `state.readOnly` | `readOnly` en `Field.Root` |
| `state.disabled` | `disabled` en `Field.Root` |
| `accessibility.hint` | `hint`: el componente lo pinta oculto y lo enlaza con `aria-describedby` |
| `accessibility.clearLabel` · `accessibility.showPasswordLabel` | `clearLabel` · `showPasswordLabel`, el `aria-label` de cada botón |
| `events.onValueChange` | `onValueChange(valor)`, con el texto (con `currency`, el importe sin formato). El `onChange` nativo también llega, con el evento |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` | `string` | — | Lo que envía el formulario HTML. Compose y SwiftUI no envían formularios. |

## Variantes

Sin variantes: la receta del DS pinta los tres tamaños con `text-field.size.*`.

## Estados

`:hover`, `:focus` y los atributos `data-invalid`, `data-readonly` y `data-disabled` de Chakra cambian los tokens `text-field.box.*`. El foco se pinta en la caja con `:focus-within`, de modo que pulsar un botón interno no lo quita del campo.

## Área táctil y texto

- **Área de pulsación:** toda la caja pone el foco en el `input`. El botón de borrar y el de contraseña tienen un área de 24 × 24 px como mínimo, el de WCAG 2.5.8; el sombreado mide `text-field.size.<tamaño>.action`.
- El texto escrito no baja de `font-size.body.lg` en `md` y `lg`: por debajo, Safari de iOS amplía la página al enfocar. `sm` es solo para escritorio.
- Con la letra del navegador ampliada, la caja crece en alto y la etiqueta y los textos de debajo pasan a varias líneas.

## Temas

Los colores salen de los tokens `text-field.*`, que cambian con el tema (Coppel Light y Coppel Dark). Nada de colores sueltos en la receta.

## Reglas de la plataforma

- Un `input` por campo, nunca un `contenteditable`.
- El formato de `currency` se aplica al salir del campo y se quita al enfocar, para no mover el cursor mientras se escribe (por confirmar).
- El botón de contraseña cambia `type` entre `password` y `text`, y no envía el formulario (`type="button"`).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `textbox` (el del `input` nativo)

**Interacción con teclado**

- Tab llega al campo y, después, a los botones de borrar y de contraseña.
- Intro o Espacio activan los botones.

**Lector de pantalla**

- Lee la etiqueta, «obligatorio» si lo es, el valor y el texto de ayuda o de error, por `aria-describedby`.
- El texto de error se anuncia al aparecer.
- El botón de contraseña anuncia «Mostrar contraseña» o «Ocultar contraseña», con `aria-pressed`.

**Atributos ARIA**

- `aria-invalid` con `state.invalid`, `aria-required` con `config.required` y `aria-describedby` hacia la ayuda, el error y el contador. Los pone `Field.Root`.

## Código

### Básico

```
// Dentro de DsProvider (ver la guía web del Button). Necesita react, react-dom, @chakra-ui/react y @emotion/react.
import { DsTextField } from '@coppel/dsdd/componentes'

const [email, setEmail] = useState('')

<DsTextField
  label="Correo electrónico"
  type="email"
  autoComplete="email"
  required
  helperText="Te enviaremos aquí la confirmación"
  errorText="Escribe un correo con @"
  value={email}
  onValueChange={setEmail}
  data-testid="checkout-email"
/>
```

### Contraseña e importe

```
<DsTextField label="Contraseña" type="password" autoComplete="current-password" />
<DsTextField label="Crea tu contraseña" type="password" autoComplete="new-password" />
<DsTextField label="Monto" type="currency" />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta de /dsdd. Sustituye a `Input` de producción, que pasa a llamarse TextField |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 09/12/2026 | Beta | El componente React del paquete, `DsTextField` de `@coppel/dsdd/componentes` (CDS-T116 F5): cada parte del contrato con su prop, `onValueChange` con el valor y `hint` |
