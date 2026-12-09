---
# BORRADOR (15/11/2026). Lo propio de web; el contrato común está en counter-badge.contrato.json y la guía en counter-badge.guia.md.
component: counter-badge
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: Componente propio DsCounterBadge, con Box y Float de Chakra UI v3 para anclarlo al icono; no el Badge de Chakra, que es la etiqueta del DSDD
---

# CounterBadge · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` del indicador |
| `data.count` | Prop `count` (número entero) |
| `config.variant` | Prop `variant` (`number`, `dot`) |
| `config.placement` | Prop `placement` (`anchored`, `inline`): con `inline` no usa `Float` y va en la línea del texto |
| `config.max` | Prop `max`, por defecto 99 |
| `accessibility.label` | Prop `accessibilityLabel`: texto en un `VisuallyHidden` dentro del elemento que recibe el foco (el botón del ancla) |

## Solo en esta plataforma

- El ancla son los `children` de `DsCounterBadge`: un icono o un `DsIconButton`. El indicador se coloca con `Float` (`placement="top-end"`) y el desplazamiento de los tokens `counter-badge.<variante>.offset-x` y `offset-y`, medidos desde la caja del icono y no desde la del botón.
- Con `dir="rtl"`, `top-end` pasa a la izquierda sin cambiar nada.
- En línea (`placement="inline"`), el indicador es un `span` en el flujo del texto, detrás de la etiqueta, con `verticalAlign: middle`; sin `children` ni `Float`, y el `accessibilityLabel` va en un `VisuallyHidden` dentro del elemento que recibe el foco (la pestaña).

## Área táctil y texto

- No se pulsa: no tiene área de pulsación propia. Se pulsa el ancla, con su área.
- La cifra va en una línea (`white-space: nowrap`). Si aumenta el tamaño de letra del navegador, la píldora crece con ella, a lo ancho.

## Reglas de la plataforma

- Los colores y medidas salen de los tokens `counter-badge.*`; nunca un color suelto. No se usa el `colorPalette` de Chakra.
- Con `count` igual a 0 no se pinta nada: ni el indicador ni el texto oculto.
- Por encima de `max`, la cifra que se ve es `${max}+`; `accessibilityLabel` ya lo dice con palabras («más de 99 productos»).
- No lleva `role="status"` ni `aria-live`: no anuncia los cambios.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** ninguno: el indicador es un `span` con `aria-hidden="true"`

**Lector de pantalla**

- Lee el nombre del ancla seguido de `accessibilityLabel`: «Carrito, 3 productos, botón». El `VisuallyHidden` va dentro del botón del ancla, y la cifra que se ve, con `aria-hidden`.
- Si el ancla ya tiene `aria-label`, el componente lo completa en lugar de añadir el texto oculto: `aria-label="Carrito, 3 productos"`.
- Con un icono que no se pulsa, el icono y el texto oculto van en el mismo `span` con `role="img"` y su `aria-label`.

## Código

> **Ejemplos de referencia, sin compilar.**

### Uso

```
<DsCounterBadge count={3} accessibilityLabel="3 productos" data-testid="header-cart-count">
  <DsIconButton icon={IconCart} label="Carrito" />
</DsCounterBadge>

<DsCounterBadge variant="dot" count={1} accessibilityLabel="Hay avisos nuevos">
  <DsIconButton icon={IconNotifications} label="Avisos" />
</DsCounterBadge>

<Tab value="reviews">Opiniones <DsCounterBadge placement="inline" count={128} max={999} accessibilityLabel="128 opiniones" /></Tab>
```

### Componente

```
import { Box, Float } from '@chakra-ui/react'

export function DsCounterBadge({ count, variant = 'number', max = 99, accessibilityLabel, children, ...resto }) {
  if (!count || count <= 0) return children
  const cifra = count > max ? `${max}+` : String(count)
  return (
    <Box position="relative" display="inline-flex">
      {withAccessibleSuffix(children, accessibilityLabel)}
      <Float placement="top-end" offsetX={`counterBadge.${variant}.offsetX`} offsetY={`counterBadge.${variant}.offsetY`}>
        <Box as="span" aria-hidden="true" {...resto} layerStyle={`counterBadge.${variant}`}>
          {variant === 'number' ? cifra : null}
        </Box>
      </Float>
    </Box>
  )
}
```

`withAccessibleSuffix` añade el `VisuallyHidden`, o completa el `aria-label`, en el elemento del ancla que recibe el foco: por confirmar con desarrollo cómo se resuelve en `DsIconButton`. También por confirmar: `Float` centra el elemento en la esquina, así que `offsetX` y `offsetY` se calculan desde los tokens `offset-x` y `offset-y` y el tamaño del indicador.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta desde los Badges de Android e iOS de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 20/11/2026 | Beta | En línea detrás de una etiqueta (`config.placement` `inline`, prop `placement`), con la píldora neutra `counter-badge.inline.*`, para el Tab (CDS-T54) |
