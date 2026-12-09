---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en card.contrato.json y la guía en card.guia.md.
component: card
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Card de Chakra UI v3 (Card.Root, Card.Header, Card.Body y Card.Footer), con una receta propia del DS y LinkOverlay para la tarjeta que se pulsa
---

# Card · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Card.Root` |
| `config.variant` | `variant` de `Card.Root` (receta del DS: `outline` y `elevated`) |
| `config.padding` | `size` de `Card.Root` (receta del DS) |
| `config.pressable` | `LinkBox` como raíz y `LinkOverlay` en el título |
| `state.disabled` | `aria-disabled="true"` en el `LinkOverlay`, y `data-disabled` en la raíz para atenuarla |
| `accessibility.label` | `aria-label` en `Card.Root`, o en el `LinkOverlay` si se pulsa |
| `events.onPress` | `onClick` o `href` del `LinkOverlay` |

## Área táctil y texto

- **Área de pulsación:** toda la tarjeta, y nunca menos de 24 × 24 px, el mínimo de WCAG 2.5.8.
- La tarjeta crece hacia abajo si aumenta el tamaño de letra del navegador: no tiene alto fijo.

## Reglas de la plataforma

- Los tres huecos son `Card.Header`, `Card.Body` y `Card.Footer`, en ese orden: la cabecera, el cuerpo y las acciones del contrato.
- Los colores, el radio, el relleno y la sombra salen de los tokens `card.*` por la receta del DS; nunca un valor suelto en el componente.
- La tarjeta que se pulsa es un «enlace en bloque»: `LinkBox` en la raíz y `LinkOverlay` en el título, que extiende su área a toda la tarjeta con un `::before`. Así el nombre accesible es el título y la tarjeta entera responde.
- Hover y pulsado cambian `border-color`, con `card.transition-duration` y `card.transition-easing`; el grosor es `card.border-width` siempre.
- El anillo de foco es un `outline` de `card.focus-ring-width` y `card.focus-ring-offset` en la raíz, con `:focus-within` cuando el foco está en el `LinkOverlay` y solo con teclado (`:has(:focus-visible)`).
- **Una lista de filas ListItem en el cuerpo va a sangre:** el `ul` lleva `marginInline: calc(var(--card-padding) * -1)`. `--card-padding` es la variable con la que la receta de Chakra pone el relleno de `Card.Header`, `Card.Body` y `Card.Footer`, y la del DS le da `card.padding.<relleno>` según el `size` de `Card.Root`. Cada `DsListItem` conserva su relleno, con el `size` igual al de la tarjeta: su contenido empieza donde el resto del cuerpo, y su fondo de cursor y de pulsado llega al borde. Nada más del cuerpo va a sangre.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `group` en `Card.Root`, con `aria-labelledby` hacia el título; con `config.pressable`, `link` (o `button`) en el `LinkOverlay`.

**Interacción con teclado**

- Tab llega al título de una tarjeta que se pulsa; Enter la activa.
- En una tarjeta que no se pulsa, Tab va a sus acciones.

**Lector de pantalla**

- Anuncia el grupo con su título y después el contenido, en el orden de lectura.
- Una tarjeta que se pulsa se anuncia como un enlace con el título por nombre: el resto del texto no entra en el nombre.

## Código

> **Ejemplos de referencia, sin compilar.**

### Uso

```
<DsCard data-testid="payment-method-card">
  <Card.Header><Heading as="h3">Método de pago</Heading></Card.Header>
  <Card.Body><Text>Tarjeta Coppel terminada en 4521</Text></Card.Body>
  <Card.Footer><Button variant="secondary">Cambiar</Button></Card.Footer>
</DsCard>

<DsCard pressable href="/pedidos/4521" data-testid="order-card" title="Pedido 4521">
  <Card.Body><Text>Llega el jueves 20 de noviembre</Text></Card.Body>
</DsCard>

<DsCard data-testid="help-card">
  <Card.Header><Heading as="h3">Ayuda con tu pedido</Heading></Card.Header>
  <Card.Body>
    <Text>Ten a la mano tu número de pedido</Text>
    <chakra.ul aria-label="Canales de ayuda" marginInline="calc(var(--card-padding) * -1)">
      <DsListItem size="md" leading="icon" leadingIcon="whatsapp" label="Escribir por WhatsApp" description="800 000 0000"
        trailing="chevron" href="https://wa.me/528000000000" data-testid="help-card-whatsapp" />
    </chakra.ul>
  </Card.Body>
</DsCard>
```

### Componente

```
import { Card, Heading, LinkBox, LinkOverlay } from '@chakra-ui/react'

export function DsCard({ variant = 'outline', padding = 'md', pressable = false, disabled = false, title, href, onPress, children, ...resto }) {
  if (!pressable) return <Card.Root variant={variant} size={padding} role="group" {...resto}>{children}</Card.Root>
  return (
    <Card.Root as={LinkBox} variant="outline" size={padding} role="group" data-disabled={disabled || undefined} {...resto}>
      <Card.Header>
        <Heading as="h3"><LinkOverlay href={disabled ? undefined : href} onClick={disabled ? undefined : onPress} aria-disabled={disabled || undefined}>{title}</LinkOverlay></Heading>
      </Card.Header>
      {children}
    </Card.Root>
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 08/12/2026 | Beta | Una lista de filas ListItem en el cuerpo va a sangre, con el tamaño de fila igual al relleno (CDS-T111) |
