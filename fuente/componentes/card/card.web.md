---
# IMPLEMENTADO (19/12/2026). Lo propio de web; el contrato común está en card.contrato.json y la guía en card.guia.md.
component: card
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.4.0
    updated: 19/12/2026
    base: DsCard de @coppel/dsdd/componentes, sobre el Card de Chakra UI v3 (Card.Root, Card.Header, Card.Body, Card.Footer y Card.Title) con una receta propia del DS, y LinkOverlay en el título de la tarjeta que se pulsa
---

# Card · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsCard` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en la raíz (`Card.Root`) |
| `config.variant` | `variant` (receta del DS: `outline`, `elevated`); con `pressable`, siempre `outline` |
| `config.padding` | `padding` (receta del DS: `sm`, `md`, `lg`): el relleno `--card-padding` y la separación entre partes |
| `config.pressable` | `pressable`: un `LinkOverlay` en el título (un `button`, o un `a` con `href`) que cubre toda la tarjeta |
| `state.disabled` | `disabled`, solo con `pressable`: `data-disabled` en la raíz para atenuarla; el `button` deshabilitado, o el `a` sin `href`, con `role="link"` y `aria-disabled="true"` |
| `accessibility.label` | `aria-label`, en la raíz y, si se pulsa, en el enlace |
| `events.onPress` | `onPress(evento)`, el clic del enlace (en cualquier punto de la tarjeta) |
| La anatomía | `DsCard.Header` (con `DsCard.Title`), `DsCard.Body` y `DsCard.Footer`: la cabecera, el cuerpo y las acciones |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `href` | `string` | — | Con `pressable`, el destino: el enlace del título es un `a` (se puede abrir en otra pestaña) en vez de un `button`. |
| `DsCard.Title` · `as` | `'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6' \| 'p'` | `'h3'` | El nivel del título depende de la página en que va la tarjeta. El título nombra el grupo (`aria-labelledby`) y lleva el enlace de la tarjeta que se pulsa. |

## Área táctil y texto

- **Área de pulsación:** toda la tarjeta, y nunca menos de 24 × 24 px, el mínimo de WCAG 2.5.8.
- La tarjeta crece hacia abajo si aumenta el tamaño de letra del navegador: no tiene alto fijo.

## Reglas de la plataforma

- Los tres huecos son `DsCard.Header`, `DsCard.Body` y `DsCard.Footer` (sobre `Card.Header`, `Card.Body` y `Card.Footer`), en ese orden: la cabecera, el cuerpo y las acciones del contrato. El título de la cabecera es `DsCard.Title`.
- Los colores, el radio, el relleno y la sombra salen de los tokens `card.*` por la receta del DS; nunca un valor suelto en el componente.
- La tarjeta que se pulsa es un «enlace en bloque»: `LinkOverlay` en el título, que extiende su área a toda la tarjeta con un `::before`. Así el nombre accesible es el título y la tarjeta entera responde. **Sin `LinkBox`**: lo único que haría aquí es `position: relative` en la raíz, que ya pone la receta del DS (y elevar los enlaces de dentro, que una tarjeta que se pulsa no lleva). Sin `DsCard.Title`, el enlace va solo al final de la tarjeta, con `aria-label` por nombre.
- Hover y pulsado cambian `border-color`, con `card.transition-duration` y `card.transition-easing`; el grosor es `card.border-width` siempre.
- El anillo de foco es un `outline` de `card.focus-ring-width`, `card.focus-ring` y `card.focus-ring-offset` en la raíz, solo cuando el foco de teclado está en el enlace (`:has([data-dsdd-card-enlace]:focus-visible)`): el foco en las acciones de una tarjeta que no se pulsa no lo pinta.
- **Una lista de filas ListItem en el cuerpo va a sangre, sola:** la receta del DS le pone al `ul` (o al `ol`) hijo de `DsCard.Body` que contiene filas `DsListItem` `margin-inline: calc(var(--card-padding) * -1)`. `--card-padding` es la variable con la que la receta pone el relleno de la raíz, `card.padding.<relleno>`. Cada `DsListItem` conserva su relleno, con el `size` igual al `padding` de la tarjeta (eso lo pone quien la usa): su contenido empieza donde el resto del cuerpo, y su fondo de cursor y de pulsado llega al borde. Nada más del cuerpo va a sangre.
- **Las restricciones del contrato (las dos con `severity: error`) se cumplen y avisan en la consola:** `variant="elevated"` con `pressable` se pinta `outline`, y `disabled` sin `pressable` no hace nada. Unas acciones (`DsCard.Footer`) en una tarjeta que se pulsa, y una tarjeta que se pulsa sin `DsCard.Title` ni `aria-label`, también avisan.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `group` en la raíz, con `aria-labelledby` hacia `DsCard.Title` (o `aria-label`); con `config.pressable`, `link` (o `button`) en el `LinkOverlay`.

**Interacción con teclado**

- Tab llega al título de una tarjeta que se pulsa; Enter la activa.
- En una tarjeta que no se pulsa, Tab va a sus acciones.

**Lector de pantalla**

- Anuncia el grupo con su título y después el contenido, en el orden de lectura.
- Una tarjeta que se pulsa se anuncia como un enlace con el título por nombre: el resto del texto no entra en el nombre.

## Código

### Uso

```
import { DsCard, DsButton } from '@coppel/dsdd/componentes'

<DsCard data-testid="payment-method-card">
  <DsCard.Header><DsCard.Title>Método de pago</DsCard.Title></DsCard.Header>
  <DsCard.Body>Tarjeta Coppel terminada en 4521</DsCard.Body>
  <DsCard.Footer><DsButton variant="secondary" size="sm">Cambiar</DsButton></DsCard.Footer>
</DsCard>
```

### Que se pulsa entera

```
import { DsCard } from '@coppel/dsdd/componentes'

<DsCard pressable href="/pedidos/4521" data-testid="order-card">
  <DsCard.Header><DsCard.Title>Pedido 4521</DsCard.Title></DsCard.Header>
  <DsCard.Body>Llega el jueves 20 de agosto</DsCard.Body>
</DsCard>
```

### Con una lista de filas

```
import { DsCard, DsListItem } from '@coppel/dsdd/componentes'

<DsCard padding="md" data-testid="help-card">
  <DsCard.Header><DsCard.Title>Ayuda con tu pedido</DsCard.Title></DsCard.Header>
  <DsCard.Body>
    Ten a la mano tu número de pedido
    <ul aria-label="Canales de ayuda">
      <DsListItem size="md" leading="icon" leadingIcon={<IconoWhatsApp />} label="Escribir por WhatsApp" description="800 000 0000"
        trailing="chevron" href="https://wa.me/528000000000" data-testid="help-card-whatsapp" />
    </ul>
  </DsCard.Body>
</DsCard>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 08/12/2026 | Beta | Una lista de filas ListItem en el cuerpo va a sangre, con el tamaño de fila igual al relleno (CDS-T111) |
| 0.4.0 | 19/12/2026 | Beta | El componente React del paquete, `DsCard` de `@coppel/dsdd/componentes` con `DsCard.Header`, `DsCard.Body`, `DsCard.Footer` y `DsCard.Title` (CDS-T116 F5): el `LinkOverlay` en el título sin `LinkBox`, la lista de filas a sangre sola, y las dos restricciones del contrato cumplidas y avisadas |
