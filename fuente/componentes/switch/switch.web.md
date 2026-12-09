---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en switch.contrato.json y la guía en switch.guia.md.
component: switch
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Switch de Chakra UI v3 (Switch.Root, Switch.Control, Switch.Thumb y Switch.Label), con una receta propia del DS
---

# Switch · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Switch.Root` |
| `data.label` | `Switch.Label` |
| `data.helperText` | Texto debajo de la etiqueta, enlazado con `aria-describedby` (por confirmar) |
| `bindings.checked` | `checked` |
| `config.size` | `size` (receta del DS) |
| `config.labelHidden` | `Switch.Label` con la clase de solo lectores de pantalla |
| `state.disabled` | `disabled` |
| `accessibility.label` | `aria-label` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |
| `events.onCheckedChange` | `onCheckedChange`, que recibe `{ checked }` |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` · `value` | `string` | — | Lo que envía el formulario HTML si el interruptor está dentro de uno. Compose y SwiftUI no envían formularios. |

## Área táctil y texto

- **Área de pulsación:** la fila entera, `Switch.Root` como `<label>`. Con `config.labelHidden`, el área del carril es de 24 × 24 px como mínimo, el de WCAG 2.5.8, y el carril no crece.
- La etiqueta va primero y el carril después, separados por `switch.size.<tamaño>.gap`: en el JSX, `Switch.Label` antes de `Switch.Control`.
- La etiqueta y el texto de ayuda crecen hacia abajo si aumenta el tamaño de letra del navegador; el carril se alinea con la primera línea.

## Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `switch.*`; nunca un color suelto en el componente.
- El carril es `Switch.Control`, con el contorno `switch.border-width` y el radio `switch.radius`. El pulgar es `Switch.Thumb`, de diámetro `switch.size.<tamaño>.thumb`, a `switch.thumb-inset` del borde.
- El pulgar se desliza con `switch.transition-duration` y `switch.transition-easing`; con `prefers-reduced-motion: reduce`, sin transición.
- El foco visible es un contorno alrededor del carril, del grosor `switch.focus-ring.width`, separado `switch.focus-ring.offset`, y solo con teclado (`:focus-visible`).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `switch`

**Interacción con teclado**

- Espacio para activar o desactivar.
- Tab para llegar al interruptor y Shift+Tab para volver.

**Lector de pantalla**

- Se anuncia como interruptor, con su estado: activado o desactivado (`aria-checked`, que pone Chakra).
- El texto de ayuda se lee tras la etiqueta, por `aria-describedby`.
- Con `config.labelHidden`, la etiqueta sigue en el DOM para el lector de pantalla.

**Atributos ARIA**

- `role="switch"` en el `input` oculto (lo pone Chakra).
- `aria-checked` con `bindings.checked`.
- `aria-describedby` hacia el texto de ayuda.

## Código

### Básico

```
import { Switch } from '@chakra-ui/react'

const [checked, setChecked] = useState(false)

<Switch.Root checked={checked} onCheckedChange={(e) => setChecked(e.checked)} data-testid="settings-notifications">
  <Switch.HiddenInput />
  <Switch.Label>Notificaciones</Switch.Label>
  <Switch.Control><Switch.Thumb /></Switch.Control>
</Switch.Root>
```

### Tamaños

```
<Switch.Root size="sm">…</Switch.Root>
<Switch.Root size="md">…</Switch.Root>
<Switch.Root size="lg">…</Switch.Root>
```

### Estados

```
<Switch.Root checked>…</Switch.Root>
<Switch.Root disabled>…</Switch.Root>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta desde el Switch v1.0.0 de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
