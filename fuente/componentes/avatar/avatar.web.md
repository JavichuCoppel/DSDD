---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en avatar.contrato.json y la guía en avatar.guia.md.
component: avatar
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Avatar de Chakra UI v3 (Avatar.Root, Avatar.Image y Avatar.Fallback), con una receta propia del DS y un Float para el indicador
---

# Avatar · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Avatar.Root` |
| `data.src` | `src` de `Avatar.Image` |
| `data.name` | `name` de `Avatar.Fallback`: Chakra saca las iniciales |
| `config.size` | `size` de `Avatar.Root` (receta del DS) |
| `state.status` | Prop `status` del `DsAvatar`: pinta el punto en un `Float` |
| `accessibility.label` | `aria-label` en `Avatar.Root` |
| `accessibility.decorative` | `aria-hidden="true"` en `Avatar.Root` |

## Reglas de la plataforma

- Los colores y medidas salen de los tokens `avatar.*` por la receta del DS; nunca un color suelto en el componente.
- La cadena foto → iniciales → icono es la de Chakra: `Avatar.Fallback` se ve hasta que `Avatar.Image` carga, y si no hay `name`, pinta el icono `user-profile`.
- La foto va con `object-fit: cover`, para que no se deforme.
- El punto de disponibilidad va en un `Float` abajo a la derecha, con un `box-shadow` del grosor `avatar.status.ring-width` y el color `avatar.status.ring` como aro.
- No se usa `colorPalette` por persona: todos los Avatar sin foto llevan `avatar.bg.default`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `img`

**Lector de pantalla**

- `Avatar.Root` lleva `role="img"` y `aria-label` con el nombre y la disponibilidad: «Laura Pérez, disponible».
- `Avatar.Image` lleva `alt=""` y las iniciales y el icono, `aria-hidden="true"`: el nombre ya lo da la raíz.
- Con `accessibility.decorative`, `aria-hidden="true"` en la raíz y nada más.
- No recibe el foco: no tiene `tabindex`.

## Código

> **Ejemplos de referencia, sin compilar.**

### Uso

```
<DsAvatar name="Laura Pérez" src={foto} status="available" data-testid="advisor-avatar" />

<HStack><DsAvatar name="Jorge Martínez" size="md" decorative /><Text>Jorge Martínez</Text></HStack>

<DsAvatar label="Tu cuenta" size="sm" />
```

### Componente

```
import { Avatar, Float } from '@chakra-ui/react'
// user-profile, de la biblioteca del DSDD. Cómo llega al código: PENDIENTE
import { UserProfile } from './iconos'

const ESTADO = { available: 'disponible', unavailable: 'no disponible', inactive: 'sin actividad' }

export function DsAvatar({ name, src, size = 'md', status = 'none', label, decorative = false, ...resto }) {
  const nombre = [label || name, ESTADO[status]].filter(Boolean).join(', ')
  return (
    <Avatar.Root size={size} role="img" aria-label={decorative ? undefined : nombre} aria-hidden={decorative || undefined} {...resto}>
      <Avatar.Fallback name={name} aria-hidden>{name ? undefined : <UserProfile />}</Avatar.Fallback>
      {src && <Avatar.Image src={src} alt="" />}
      {status !== 'none' && <Float placement="bottom-end"><span className={`ds-avatar__estado ds-avatar__estado--${status}`} /></Float>}
    </Avatar.Root>
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
