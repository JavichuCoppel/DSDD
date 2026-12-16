---
# Actualizado 12/12/2026. Lo propio de web; el contrato común está en switch.contrato.json y la guía en switch.guia.md.
component: switch
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.1
    updated: 12/12/2026
    base: DsSwitch de @coppel/dsdd/componentes, sobre el Switch de Chakra UI v3 (Switch.Root, Switch.Control, Switch.Thumb y Switch.Label de zag) con la receta dsddSwitch
---

# Switch · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsSwitch` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en `Switch.Root`, el `<label>` de la fila |
| `data.label` | `label` (prop string; contenido de `Switch.Label`) |
| `data.helperText` | `helperText` (ReactNode; aparece bajo la etiqueta con su propio id enlazado por `aria-describedby`) |
| `bindings.checked` | `checked` (modo controlado) · `defaultChecked` (modo no controlado) |
| `config.size` | `size` (receta dsddSwitch: `'sm'`, `'md'`, `'lg'`; por defecto `'md'`) |
| `config.labelHidden` | `labelHidden` (aplica SR-only al slot `label`; el texto de ayuda sigue visible; por defecto `false`) |
| `state.disabled` | `disabled` |
| `accessibility.label` | `aria-label`: sobrescribe el nombre accesible sin cambiar la etiqueta visible (VisuallyHidden dentro de `Switch.Label`) |
| `accessibility.hint` | `hint`: el componente lo pinta oculto y lo enlaza con `aria-describedby` |
| `events.onCheckedChange` | `onCheckedChange(checked: boolean)` (zag pasa `{ checked }`; el componente desenvuelve el valor) |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` · `value` | `string` | — | Lo que envía el formulario HTML si el interruptor está dentro de uno. Compose y SwiftUI no envían formularios. |
| `defaultChecked` | `boolean` | — | Modo no controlado; zag gestiona el estado interno. |

## Área táctil y texto

- **Área de pulsación:** la fila entera, `Switch.Root` como `<label>`, con 24 × 24 px como mínimo WCAG 2.5.8. El carril `sm` (`switch.size.sm.height`) mide menos y se centra en ese alto, también con `config.labelHidden`.
- La etiqueta va primero y el carril después, separados por `switch.size.<tamaño>.gap`: en el JSX, `Switch.Label` antes de `Switch.Control`.
- La etiqueta y el texto de ayuda crecen hacia abajo si aumenta el tamaño de letra del navegador; el carril se alinea con la primera línea.

## Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `switch.*`; nunca un color suelto en el componente.
- El carril es `Switch.Control` (slot `carril`), con el contorno `switch.border-width` y el radio `switch.radius`. El pulgar es `Switch.Thumb` (slot `pulgar`), de diámetro `switch.size.<tamaño>.thumb`, a `switch.thumb-inset` del borde exterior del carril.
- El pulgar se desliza con `switch.transition-duration` y `switch.transition-easing`; con `prefers-reduced-motion: reduce`, sin transición.
- El foco visible es un contorno alrededor del carril, del grosor `switch.focus-ring.width`, separado `switch.focus-ring.offset`, y solo con `:focus-visible`.
- Los estados hover y active usan `:not([data-disabled])` para no solaparse con el estado deshabilitado.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `switch`

**Interacción con teclado**

- Espacio para activar o desactivar.
- Tab para llegar al interruptor y Shift+Tab para volver.

**Lector de pantalla**

- Se anuncia como interruptor, con su estado: activado o desactivado (el `checked` nativo del input oculto, que es `type="checkbox"` con `role="switch"`).
- El texto de ayuda se lee tras la etiqueta, por `aria-describedby`.
- La pista (`hint`) también entra por `aria-describedby` como span oculto.
- Con `config.labelHidden`, la etiqueta sigue en el DOM para el lector de pantalla (SR-only).
- Con `accessibility.label`, el texto visible lleva `aria-hidden` y el nombre accesible va en un `VisuallyHidden` dentro de `Switch.Label`.

**Atributos ARIA**

- `role="switch"` en el input oculto: lo pone `DsSwitch`, porque zag no lo hace (sin él se anunciaría como casilla). El estado sale del `checked` nativo, sin `aria-checked`.
- `aria-describedby` hacia el texto de ayuda y/o la pista.

## Código

### Proveedor

```
// main.tsx — la app entera usa el sistema del DS
import { DsProvider } from '@coppel/dsdd/componentes'

export function Providers({ children }) {
  return <DsProvider>{children}</DsProvider>
}
```

### Básico

```
import { DsSwitch } from '@coppel/dsdd/componentes'
import { useState } from 'react'

const [checked, setChecked] = useState(false)

<DsSwitch label="Notificaciones" checked={checked} onCheckedChange={setChecked} data-testid="settings-notifications" />
```

### Tamaños

```
<DsSwitch size="sm" label="Pequeño" />
<DsSwitch size="md" label="Mediano" />
<DsSwitch size="lg" label="Grande" />
```

### Con texto de ayuda

```
<DsSwitch label="Alertas de pedidos" helperText="Se envían por correo y por la app" />
```

### Estados

```
<DsSwitch label="Activado" checked />
<DsSwitch label="Bloqueado" disabled />
<DsSwitch label="Oculto (SR-only)" labelHidden />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta desde el Switch v1.0.0 de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 12/12/2026 | Beta | El componente React del paquete, `DsSwitch` de `@coppel/dsdd/componentes` (CDS-T116 F5): receta dsddSwitch, `role="switch"` en el input, thumb con animación y `prefers-reduced-motion`, `accessibility.hint` como pista oculta, `labelHidden` SR-only solo en el slot `label`, y el «por confirmar» de `data.helperText` → `aria-describedby` resuelto |
| 0.3.1 | 15/12/2026 | Beta | La etiqueta, a la altura del carril (`switch.size.<tamaño>.content-offset`), y la fila `sm`, con el alto mínimo del área (CDS-T76) |
