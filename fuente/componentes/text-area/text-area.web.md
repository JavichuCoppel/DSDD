---
component: text-area
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.0
    updated: 12/12/2026
    base: Field de Chakra UI v3 con Textarea y autoresize, envuelto en DsTextArea con una receta propia del DS
---

# TextArea · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en el `textarea` |
| `data.label` | `Field.Label` |
| `data.placeholder` | `placeholder` |
| `data.helperText` | `Field.HelperText` |
| `data.errorText` | `Field.ErrorText`, con el icono de error delante |
| `bindings.value` | `value` |
| `config.size` | `size` (receta del DS) |
| `config.rows` · `config.maxRows` | Atributo `rows` nativo (autoresize observa sus cambios para fijar el alto mínimo); CSS `max-height` calculado con `--ta-max-rows` × `1lh` + `2 × padding-vertical` del tamaño actual; al llegar al máximo, `overflow-y` cambia a `scroll` |
| `config.showCounter` | Span con `{texto.length}/{maxLength}` bajo la caja, enlazado con `aria-describedby`; solo visible cuando hay `maxLength` |
| `config.required` | `required` en `Field.Root`, con `Field.RequiredIndicator` |
| `config.minLength` | `minLength`, comprobado por el DS al salir del campo |
| `config.maxLength` | `maxLength` |
| `state.invalid` | `invalid` en `Field.Root` |
| `state.readOnly` | `readOnly` en `Field.Root` |
| `state.disabled` | `disabled` en `Field.Root` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |
| `events.onValueChange` | `onChange`, que recibe el evento: el DS entrega `e.target.value` |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` | `string` | — | Lo que envía el formulario HTML. Compose y SwiftUI no envían formularios. |

## Variantes

Sin variantes: la receta del DS pinta los tres tamaños con `text-area.size.*`.

## Estados

`:hover`, `:focus` y los atributos `data-invalid`, `data-readonly` y `data-disabled` de Chakra cambian los tokens `text-area.box.*`.

## Área táctil y texto

- **Área de pulsación:** toda la caja pone el foco en el `textarea`; su alto mínimo es el de `config.rows`, siempre por encima de 24 × 24 px.
- El texto escrito no baja de `font-size.body.lg` en `md` y `lg`: por debajo, Safari de iOS amplía la página al enfocar. `sm` es solo para escritorio.
- Con la letra del navegador ampliada, la caja crece en alto con sus filas.

## Temas

Los colores salen de los tokens `text-area.*`, que cambian con el tema (Coppel Light y Coppel Dark).

## Reglas de la plataforma

- `resize: none`: la caja crece sola hasta `config.maxRows`; desde ahí, `overflow-y: auto` con la barra en `text-area.scroll.thumb`.
- Intro escribe un salto de línea y no envía el formulario.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `textbox` multilínea (el del `textarea` nativo, `aria-multiline`)

**Interacción con teclado**

- Tab llega al campo y sale de él; Intro escribe un salto de línea.

**Lector de pantalla**

- Lee la etiqueta, «obligatorio» si lo es, el valor y la ayuda, el error o el contador, por `aria-describedby`.
- El texto de error se anuncia al aparecer.

## Código

### Básico

```jsx
import { DsTextArea } from '@coppel/dsdd/componentes'

const [notas, setNotas] = useState('')

<DsTextArea
  label="Indicaciones de entrega"
  helperText="Ayuda al repartidor a encontrar tu casa"
  maxLength={200}
  showCounter
  value={notas}
  onValueChange={setNotas}
  data-testid="checkout-delivery-notes"
/>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta de /dsdd. Sustituye a `Textarea` de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 16/11/2026 | Beta | Intenciones de teclado como el TextField (`activate`) |
| 0.3.0 | 12/12/2026 | Beta | Componente React `DsTextArea`: pieza, JSX, historias Storybook y cobertura. Resueltas las filas dinámicas (`rows`/`maxRows` vía CSS calc `1lh`) y el contador. Código de ejemplo actualizado a `@coppel/dsdd/componentes` y `onValueChange` |
