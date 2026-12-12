---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en avatar.contrato.json y la guía en avatar.guia.md.
component: avatar
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.0
    updated: 10/12/2026
    base: DsAvatar de @coppel/dsdd/componentes, un chakra.span con Float e Icono; receta slotRecipes dsddAvatar
---

# Avatar · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsAvatar` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en el span raíz |
| `data.src` | Prop `src`: si no llega o falla la carga, cae a las iniciales o al icono `user-profile` |
| `data.name` | Prop `name`: da las iniciales (hasta 2 letras) y el nombre accesible por defecto |
| `config.size` | Prop `size` de la receta del DS (`sm`, `md`, `lg`) |
| `state.status` | Prop `status`: pinta el punto de disponibilidad en un `Float` (`bottom-end`) |
| `accessibility.label` | Prop `label`: nombre accesible alternativo en `aria-label`; si no se da, se usa `name` |
| `accessibility.decorative` | Prop `decorative`: pone `aria-hidden="true"` en el span raíz |

## Reglas de la plataforma

- Los colores y medidas salen de los tokens `avatar.*` por la receta del DS; nunca un color suelto en el componente.
- La cadena de fallback es: foto (`src`) → iniciales → icono `user-profile`. Si `src` carga, se ve la foto; si falla `onError`, o no llega `src`, se ven las iniciales; si tampoco hay `name`, se ve el icono `user-profile` del DSDD.
- Las iniciales salen de `name`: dos palabras o más dan la primera letra de cada una («Laura Pérez» → «LP»); una sola palabra da las dos primeras letras («Laura» → «LA»). Siempre en mayúsculas; máximo 2 letras.
- La foto va con `object-fit: cover`, para que no se deforme.
- El punto de disponibilidad va en un `Float` abajo a la derecha (`placement="bottom-end"`), con un `box-shadow` del grosor `avatar.status.ring-width` y el color `avatar.status.ring` como aro.
- No se usa `colorPalette` por persona: todos los Avatar sin foto llevan `avatar.bg.default`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `img`

**Lector de pantalla**

- `DsAvatar` lleva `role="img"` y `aria-label` con el nombre y la disponibilidad: «Laura Pérez, disponible».
- La imagen, las iniciales y el icono llevan `aria-hidden="true"`: el nombre ya lo da el span raíz.
- Con `accessibility.decorative`, `aria-hidden="true"` en el span raíz y nada más.
- No recibe el foco: no tiene `tabindex`.

## Código

### Proveedor

```
// La app entera, dentro de DsProvider. El tema oscuro, con la clase `dark` en un antepasado.
import { DsProvider } from '@coppel/dsdd/componentes'
```

### Foto, iniciales e icono de fallback

```
import { DsAvatar } from '@coppel/dsdd/componentes'

// Con foto y estado: si la foto carga, se ve la foto; si falla, cae a las iniciales
<DsAvatar name="Laura Pérez" src={foto} status="available" data-testid="advisor-avatar" />

// Sin foto: muestra las iniciales «LM»
<DsAvatar name="Luis Martínez" size="lg" />

// Sin nombre ni foto: muestra el icono user-profile
<DsAvatar size="sm" label="Tu cuenta" />

// Decorativo: el nombre ya aparece escrito al lado
<DsAvatar name="Jorge Martínez" decorative />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 10/12/2026 | Beta | Componente React DsAvatar (CDS-T116 F5): receta slotRecipes, Float para indicador de estado, iniciales, icono de fallback, forwardRef, historias Storybook y cobertura Chrome |
