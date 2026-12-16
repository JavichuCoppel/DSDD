---
# BORRADOR (15/11/2026). Lo propio de web; el contrato común está en counter-badge.contrato.json y la guía en counter-badge.guia.md.
component: counter-badge
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.5.0
    updated: 15/12/2026
    base: DsCounterBadge de @coppel/dsdd/componentes, sobre chakra.span, con la receta slotRecipes dsddCounterBadge
---

# CounterBadge · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsCounterBadge` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` del indicador |
| `data.count` | Prop `count` (número entero) |
| `config.variant` | Prop `variant` (`number`, `dot`) |
| `config.placement` | Prop `placement` (`anchored`, `inline`): con `inline` va en la línea del texto |
| `config.max` | Prop `max`, por defecto 99 |
| `accessibility.label` | Prop `accessibilityLabel`: texto en un `VisuallyHidden` dentro del elemento que recibe el foco (el botón del ancla) |

## Solo en esta plataforma

- El ancla son los `children` de `DsCounterBadge`: un icono o un `DsIconButton`. El componente mide el icono que lleva dentro (el primer `svg` o `img`), no la caja del botón, y coloca el indicador en absoluto: empieza `counter-badge.<variante>.offset-x` antes del final del icono, sobresale `offset-y` por arriba y crece hacia fuera. Vuelve a medir si el ancla o el icono cambian de tamaño; sin icono, usa la caja del ancla.
- El indicador no recibe el clic (`pointer-events: none`): pulsar sobre él pulsa el ancla.
- Con `dir="rtl"`, la esquina final es la izquierda y la píldora crece hacia ese lado, sin cambiar nada.
- En línea (`placement="inline"`), el indicador es un `span` en el flujo del texto, detrás de la etiqueta, con `verticalAlign: middle`; sin `children`, y el `accessibilityLabel` va en un `VisuallyHidden` dentro del elemento que recibe el foco (la pestaña).

## Área táctil y texto

- No se pulsa: no tiene área de pulsación propia. Se pulsa el ancla, con su área.
- La cifra va en una línea (`white-space: nowrap`). Si aumenta el tamaño de letra del navegador, la píldora crece con ella, a lo ancho.

## Reglas de la plataforma

- Los colores y medidas salen de los tokens `counter-badge.*`; nunca un color suelto. No se usa el `colorPalette` de Chakra.
- Con `count` igual a 0 no se pinta nada: ni el indicador ni el texto oculto.
- Por encima de `max`, la cifra que se ve es `${max}+`; `accessibilityLabel` ya lo dice con palabras («más de 99 productos»).
- Si el ancla ya tiene `aria-label`, `DsCounterBadge` lo completa en lugar de añadir un `VisuallyHidden`: `aria-label="Carrito, 3 productos"`.
- No lleva `role="status"` ni `aria-live`: no anuncia los cambios.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** ninguno: el indicador es un `span` con `aria-hidden="true"`

**Lector de pantalla**

- Lee el nombre del ancla seguido de `accessibilityLabel`: «Carrito, 3 productos, botón». El `VisuallyHidden` va dentro del botón del ancla, y la cifra que se ve, con `aria-hidden`.
- Si el ancla ya tiene `aria-label`, el componente lo completa en lugar de añadir el texto oculto: `aria-label="Carrito, 3 productos"`.
- Con un icono que no se pulsa, el icono y el texto oculto van en el mismo `span` con `role="img"` y su `aria-label`.

## Código

### Proveedor

```
// La app entera, dentro de DsProvider. El tema oscuro, con la clase `dark` en un antepasado.
import { DsProvider } from '@coppel/dsdd/componentes'
```

### Anclado a un icono o botón

```
import { DsCounterBadge, DsIconButton } from '@coppel/dsdd/componentes'

// Número sobre un icono de carrito
<DsCounterBadge count={3} accessibilityLabel="3 productos" data-testid="header-cart-count">
  <DsIconButton aria-label="Carrito"><IconCart /></DsIconButton>
</DsCounterBadge>

// Punto rojo (sin cifra) sobre notificaciones
<DsCounterBadge variant="dot" count={1} accessibilityLabel="Hay avisos nuevos">
  <DsIconButton aria-label="Avisos"><IconNotifications /></DsIconButton>
</DsCounterBadge>
```

### En línea

```
import { DsCounterBadge } from '@coppel/dsdd/componentes'

<Tab value="reviews">
  Opiniones <DsCounterBadge placement="inline" count={128} max={999} accessibilityLabel="128 opiniones" />
</Tab>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta desde los Badges de Android e iOS de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 20/11/2026 | Beta | En línea detrás de una etiqueta (`config.placement` `inline`, prop `placement`), con la píldora neutra `counter-badge.inline.*`, para el Tab (CDS-T54) |
| 0.4.0 | 10/12/2026 | Beta | Componente React DsCounterBadge (CDS-T116 F5): receta slotRecipes, Float para modo anchored, offset dinámico con useToken, forwardRef, historias Storybook y cobertura Chrome |
| 0.5.0 | 15/12/2026 | Beta | El indicador se ancla al icono y crece hacia fuera; antes se centraba en la esquina del botón y tapaba el icono (CDS-T76). Deja de usar `Float` |
