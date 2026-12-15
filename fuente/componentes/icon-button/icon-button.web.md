---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en icon-button.contrato.json y la guía en icon-button.guia.md.
component: icon-button
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.1
    updated: 15/12/2026
    base: DsIconButton de @coppel/dsdd/componentes, sobre el Button de Chakra UI v3 con una receta propia del DS, y el DsTooltip del paquete para su tooltip
---

# IconButton · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsIconButton` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` |
| `data.label` | `aria-label` (obligatorio), y el texto del `DsTooltip` que lo envuelve |
| `data.icon` | Hijo del botón: el icono de la librería del DSDD |
| `data.selectedIcon` | `selectedIcon`: lo pinta en lugar del hijo mientras `aria-pressed` es `true` |
| `bindings.selected` | Prop `selected` de `DsIconButton`, que pinta `aria-pressed` |
| `config.variant` · `config.size` | `variant` · `size` (receta del DS) |
| `config.toggleable` | Prop `toggleable` de `DsIconButton`: con ella, el botón lleva `aria-pressed` |
| `state.loading` · `state.disabled` | `loading` · `disabled` |
| `accessibility.hint` | `hint`: el componente lo pinta oculto y lo enlaza con `aria-describedby` |
| `events.onPress` | `onClick` |
| `events.onSelectedChange` | Prop `onSelectedChange` de `DsIconButton`, que se llama después de `onClick` con el valor contrario (salvo `preventDefault`) |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `asChild` | `boolean` | `false` | Aplica el estilo a un hijo en vez de pintar un `<button>`. No existe en Compose ni en SwiftUI. |
| `tooltip` | `boolean` | `true` | Enseña `data.label` en un `DsTooltip` al pasar el cursor y al llegar con el teclado; Escape lo cierra sin mover el foco. En las apps no hay cursor: el nombre lo lee el lector de pantalla. |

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
- El `DsTooltip` repite el nombre para quien ve el icono y no sabe qué hace; no sustituye a `aria-label`.

**Atributos ARIA**

- `aria-label` (obligatorio).
- `aria-pressed` (solo con `config.toggleable`).
- `aria-busy` y `disabled` (con `loading`).

## Código

### Uso

```
// Dentro de DsProvider (ver la guía web del Button). Necesita react, react-dom, @chakra-ui/react y @emotion/react.
import { DsIconButton } from '@coppel/dsdd/componentes'
// Iconos de la biblioteca del DSDD. Cómo llegan al código: PENDIENTE (CDS-T16)
import { IconClose, IconHeart, IconHeartFilled, IconArrowRight } from './iconos'

<DsIconButton aria-label="Cerrar" onClick={cerrar}><IconClose /></DsIconButton>

<DsIconButton variant="elevated" aria-label="Imagen siguiente" onClick={siguiente}><IconArrowRight /></DsIconButton>

<DsIconButton
  variant="tertiary-neutral"
  aria-label="Agregar a favoritos"
  selectedIcon={<IconHeartFilled />}
  toggleable
  selected={favorito}
  onSelectedChange={setFavorito}
  loading={guardando}
>
  <IconHeart />
</DsIconButton>
```

`toggleable` solo actúa en `tertiary-neutral` y `elevated`; en otra variante el componente lo ignora y avisa en la consola, igual
que si falta `aria-label`. El `DsTooltip` sale por defecto; `tooltip={false}` lo quita.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el IconButton de Web y el IconButton y el ToggleIcon de las apps |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 09/12/2026 | Beta | El componente React del paquete, `DsIconButton` de `@coppel/dsdd/componentes` (CDS-T116 F5): el icono va como hijo, `onPress` es `onClick` y `accessibility.hint` es `hint`. Sale el código del componente de ejemplo |
| 0.3.1 | 15/12/2026 | Beta | El tooltip es el `DsTooltip` del paquete (regla 31): se queda al pasar el cursor por encima y se cierra con Escape (WCAG 1.4.13). Antes era una copia propia |
