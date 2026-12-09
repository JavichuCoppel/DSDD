---
# BORRADOR (13/11/2026). Lo propio de web; el contrato común está en checkbox.contrato.json y la guía en checkbox.guia.md.
component: checkbox
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.2.0
    updated: 13/11/2026
    base: Checkbox de Chakra UI v3 (Checkbox.Root, Checkbox.Control, Checkbox.Indicator y Checkbox.Label), con una receta propia del DS
---

# Checkbox · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Checkbox.Root` |
| `data.value` | `value` de `Checkbox.Root`, dentro de un `CheckboxGroup` |
| `data.label` | `Checkbox.Label` |
| `data.helperText` | Texto debajo de la etiqueta, enlazado con `aria-describedby` (por confirmar) |
| `data.errorText` | Texto debajo de la etiqueta, enlazado con `aria-describedby` y `aria-invalid` (por confirmar) |
| `bindings.checked` | `checked` |
| `config.size` | `size` (receta del DS) |
| `config.labelHidden` | `Checkbox.Label` con la clase de solo lectores de pantalla |
| `config.required` | `required` |
| `state.indeterminate` | `checked="indeterminate"` |
| `state.invalid` | `invalid` |
| `state.disabled` | `disabled` |
| `accessibility.label` | `aria-label` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |
| `events.onCheckedChange` | `onCheckedChange`, que recibe `{ checked }` |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` · `value` | `string` | — | Lo que envía el formulario HTML. Compose y SwiftUI no envían formularios. |

## Área táctil y texto

- **Área de pulsación:** la fila entera, `Checkbox.Root` como `<label>`. Con `config.labelHidden`, el área de la casilla es de 24 × 24 px como mínimo, el de WCAG 2.5.8, y la casilla no crece.
- La etiqueta y los textos crecen hacia abajo si aumenta el tamaño de letra del navegador; la casilla se alinea con la primera línea.

## Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `checkbox.*`; nunca un color suelto en el componente.
- La marca y la marca parcial son un SVG de trazo dentro de `Checkbox.Indicator`, con el grosor `checkbox.mark-width`. No se usa la librería de iconos.
- El halo es un pseudoelemento detrás de la casilla, de diámetro `checkbox.size.<tamaño>.halo`.
- El foco visible es un contorno alrededor de la casilla, del grosor `checkbox.focus-ring.width`, separado `checkbox.focus-ring.offset`, y solo con teclado (`:focus-visible`).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `checkbox`

**Interacción con teclado**

- Espacio para marcar o desmarcar.
- Tab para llegar a la casilla y Shift+Tab para volver.

**Lector de pantalla**

- Se anuncia como casilla, con su estado: marcada, sin marcar o «mixed» con `state.indeterminate`.
- El texto de ayuda y el de error se leen tras la etiqueta, por `aria-describedby`.
- Con `config.labelHidden`, la etiqueta sigue en el DOM para el lector de pantalla.

**Atributos ARIA**

- `aria-checked="mixed"` con `state.indeterminate` (lo pone Chakra).
- `aria-invalid` con `state.invalid`.
- `aria-describedby` hacia el texto de ayuda o de error.

## Código

### Básico

```
import { Checkbox } from '@chakra-ui/react'

const [checked, setChecked] = useState(false)

<Checkbox.Root checked={checked} onCheckedChange={(e) => setChecked(!!e.checked)} data-testid="checkout-terms">
  <Checkbox.HiddenInput />
  <Checkbox.Control><Checkbox.Indicator /></Checkbox.Control>
  <Checkbox.Label>Acepto los términos y condiciones</Checkbox.Label>
</Checkbox.Root>
```

### Tamaños

```
<Checkbox.Root size="sm">…</Checkbox.Root>
<Checkbox.Root size="md">…</Checkbox.Root>
<Checkbox.Root size="lg">…</Checkbox.Root>
```

### Estados

```
<Checkbox.Root checked="indeterminate">…</Checkbox.Root>
<Checkbox.Root invalid required>…</Checkbox.Root>
<Checkbox.Root disabled>…</Checkbox.Root>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta desde el Checkbox v2.1.1 de producción, con la API del contrato |
| 0.2.0 | 13/11/2026 | Beta | `data.value`, para el CheckboxGroup |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
