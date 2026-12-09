---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en icon-button.contrato.json y la guía en icon-button.guia.md.
component: icon-button
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: IconButton de Chakra UI v3, con una receta propia del DS
---

# IconButton · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` |
| `data.label` | `aria-label`, y el texto del `Tooltip` que lo envuelve |
| `data.icon` | Hijo del botón: el icono de la librería del DSDD |
| `data.selectedIcon` | Hijo del botón mientras `aria-pressed` es `true` |
| `bindings.selected` | Prop `selected` de `DsIconButton`, que pinta `aria-pressed` |
| `config.variant` · `config.size` | `variant` · `size` (receta del DS) |
| `config.toggleable` | Prop `toggleable` de `DsIconButton`: con ella, el botón lleva `aria-pressed` |
| `state.loading` · `state.disabled` | `loading` · `disabled` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |
| `events.onPress` | `onClick` |
| `events.onSelectedChange` | Prop `onSelectedChange` de `DsIconButton`, que se llama en `onClick` con el valor contrario |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `asChild` | `boolean` | `false` | Aplica el estilo a un hijo en vez de pintar un `<button>`. No existe en Compose ni en SwiftUI. |
| `tooltip` | `boolean` | `true` | Enseña `data.label` en un `Tooltip` al pasar el cursor y al llegar con el teclado. En las apps no hay cursor: el nombre lo lee el lector de pantalla. |

## Área táctil y texto

- **Área de pulsación:** 24 × 24 px como mínimo, el de WCAG 2.5.8. Los tres tamaños la superan, así que el área es el propio círculo.
- El icono no escala con el tamaño de letra del navegador: crece con `config.size`.

## Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `icon-button.*`; nunca un color suelto en el componente.
- El lado del círculo es `icon-button.size.<talla>.height` en alto y en ancho, y el radio, `icon-button.radius`.
- El foco visible es un contorno de `icon-button.focus-ring.width`, separado `icon-button.focus-ring.offset`, con el color `focus-ring` de la variante.
- `elevated` lleva la sombra `icon-button.elevated.shadow` y no lleva borde (02/12/2026). Con colores forzados del sistema (`forced-colors`) la sombra desaparece: el botón conserva un contorno transparente, que esos modos pintan con el color del sistema.
- El icono de cada acción sale de la biblioteca del DSDD, no de Chakra. Cómo llega al código: PENDIENTE.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `button`

**Interacción con teclado**

- Enter o Espacio para activar; con `config.toggleable`, también para activar o desactivar.
- Tab para navegar al siguiente elemento.
- Shift+Tab para navegar al anterior.

**Lector de pantalla**

- El nombre es `aria-label`, que sale de `data.label`. Sin él, el botón se anuncia vacío.
- Con `config.toggleable`, `aria-pressed` dice si está activado. El `aria-label` no cambia al activarlo.
- `loading` pone `aria-busy` y deshabilita el botón; el cambio se anuncia en una región viva de la pantalla, no en el botón.
- El `Tooltip` repite el nombre para quien ve el icono y no sabe qué hace; no sustituye a `aria-label`.

**Atributos ARIA**

- `aria-label` (obligatorio).
- `aria-pressed` (solo con `config.toggleable`).
- `aria-busy` y `disabled` (con `loading`).

## Código

> **Ejemplos de referencia, sin compilar.**

### Uso

```
import { DsIconButton } from './DsIconButton'
// Iconos de la biblioteca del DSDD. Cómo llegan al código: PENDIENTE
import { IconClose, IconHeart, IconHeartFilled, IconArrowRight } from './iconos'

<DsIconButton label="Cerrar" icon={<IconClose />} onPress={cerrar} />

<DsIconButton variant="elevated" label="Imagen siguiente" icon={<IconArrowRight />} onPress={siguiente} />

<DsIconButton
  variant="tertiary-neutral"
  label="Agregar a favoritos"
  icon={<IconHeart />}
  selectedIcon={<IconHeartFilled />}
  toggleable
  selected={favorito}
  onSelectedChange={setFavorito}
  loading={guardando}
/>
```

### Componente

```
import { IconButton, Tooltip } from '@chakra-ui/react'

export function DsIconButton({ variant = 'tertiary-neutral', size = 'md', label, icon, selectedIcon, toggleable = false,
  selected = false, onSelectedChange, onPress, loading = false, disabled = false, tooltip = true, ...resto }) {
  const boton = (
    <IconButton
      aria-label={label}
      aria-pressed={toggleable ? selected : undefined}
      variant={variant}
      size={size}
      loading={loading}
      disabled={disabled}
      onClick={() => { if (toggleable) onSelectedChange?.(!selected); onPress?.() }}
      {...resto}
    >
      {toggleable && selected ? selectedIcon : icon}
    </IconButton>
  )
  // El Tooltip de Chakra v3 se compone con Tooltip.Root, Trigger y Content: por confirmar en el repositorio
  return tooltip ? <Tooltip content={label}>{boton}</Tooltip> : boton
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el IconButton de Web y el IconButton y el ToggleIcon de las apps |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
