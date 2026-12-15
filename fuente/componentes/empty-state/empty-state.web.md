---
# IMPLEMENTADO (15/12/2026). Lo propio de web; el contrato común está en empty-state.contrato.json y la guía en empty-state.guia.md.
component: empty-state
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.2.0
    updated: 15/12/2026
    base: DsEmptyState de @coppel/dsdd/componentes, sobre el EmptyState de Chakra UI v3 con una receta propia del DS y acciones DsButton
---

# EmptyState · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsEmptyState` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en el bloque (`EmptyState.Root`) |
| `data.illustration` | `illustration`: el spot o el icono como elemento, dentro de `EmptyState.Indicator`, que lo oculta al lector |
| `data.title` | `title`: el texto de `EmptyState.Title`. Sin él no se pinta el encabezado y se avisa en la consola |
| `data.description` | `description`: el texto de `EmptyState.Description` |
| `data.primaryActionLabel` | `primaryActionLabel`: el texto de un `DsButton` primary |
| `data.secondaryActionLabel` | `secondaryActionLabel`: el texto de un `DsButton` secondary. Sin `primaryActionLabel` no se pinta y se avisa en la consola |
| `config.size` | `size`: `sm` o `lg` (receta del DS). Las acciones van en `md` con `lg` y en `sm` con `sm` |
| `accessibility.headingLevel` | `headingLevel`: la etiqueta del título, de `h2` a `h6`. Fuera de 2 a 6 se queda en `h2` y se avisa en la consola |
| `events.onPrimaryActionPress` | `onPrimaryActionPress`, al pulsar el `DsButton` primary, sin argumentos |
| `events.onSecondaryActionPress` | `onSecondaryActionPress`, al pulsar el `DsButton` secondary, sin argumentos |

## Solo en esta plataforma

- En una página, el `lg` ocupa el sitio del listado o del contenido, bajo el título de la página, y el pie de la página sigue en su sitio.
- En una pantalla estrecha, si las dos acciones no caben en una fila, se apilan a todo el ancho del bloque, con la principal arriba. `DsEmptyState` lo hace solo: el grupo de acciones mide lo que sus botones mientras caben, y si no, el ancho del bloque, y cada botón se estira a su fila.
- Un `lg` sin `illustration` avisa en la consola (la restricción del contrato es un aviso, no un error), y se pinta empezando por el título.

## Área táctil y texto

- La acción principal es un Button primary `md` en `lg` y `sm` en `sm`: su área de pulsación es el propio botón, de `button.size.md.height` o `button.size.sm.height` de alto, por encima de 24 × 24 px.
- La acción secundaria es un Button secondary de la misma talla, y su área, la del propio botón.
- Los textos crecen hacia abajo si aumenta el tamaño de letra del navegador, y las acciones bajan con ellos.

## Reglas de la plataforma

- Los colores y las medidas salen de los tokens `empty-state.*`, y los de las acciones, de los del Button, porque son `DsButton`: nunca un color suelto en el componente.
- El spot y el icono salen de la biblioteca del DSDD como SVG, no de Chakra. Cómo llegan al código: PENDIENTE, como los iconos de los demás componentes. Mientras, llegan como elemento: su línea va con `currentColor` (`empty-state.illustration.icon.default`) y el círculo de color de un spot, con `var(--spot-accent)` (`empty-state.illustration.accent`), que el componente pone en el indicador.
- `EmptyState.Root` lleva `role="status"`. Al sustituir una lista por el EmptyState (una búsqueda sin resultados), la región ya tiene que estar en la página o aparecer en el mismo cambio, para que el lector la anuncie.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `status`, con `aria-live="polite"` implícito.

**Interacción con teclado**

- El foco no se mueve al aparecer.
- Tab llega a la acción principal y después a la secundaria. Enter o Espacio las activan.
- Si la persona quitó lo último que había (el último producto del carrito), el foco va al título o a la acción principal. El título ya lleva `tabIndex={-1}`: se enfoca con `ref.current.querySelector('[data-dsdd-empty-state-title]').focus()`, con la `ref` de `DsEmptyState`, que es la del bloque.

**Lector de pantalla**

- El título se lee como encabezado del nivel de `headingLevel`.
- La ilustración no se lee: `EmptyState.Indicator` lleva `aria-hidden="true"`, así que el SVG queda oculto aunque llegue sin él.

**Atributos ARIA**

- `role="status"` en `EmptyState.Root`.
- `aria-hidden="true"` en `EmptyState.Indicator`, el que envuelve la ilustración.

## Código

### Uso

```
import { DsEmptyState } from '@coppel/dsdd/componentes'
// Spots e iconos de la biblioteca del DSDD. Cómo llegan al código: PENDIENTE (CDS-T16)
import { SpotCarrito, SpotError, IconoNotificaciones } from './ilustraciones'

<DsEmptyState
  data-testid="cart-empty-state"
  size="lg"
  illustration={<SpotCarrito />}
  title="Tu carrito está vacío"
  description="Agrega productos y aquí los verás antes de pagar"
  primaryActionLabel="Ver productos"
  onPrimaryActionPress={irAProductos}
/>

// Dentro de una sección con su propio encabezado h2: el título es un h3, y sin acciones porque no hay nada que hacer
<DsEmptyState size="sm" illustration={<IconoNotificaciones />} title="Aún no tienes notificaciones" headingLevel={3} />
```

### Lo que no se pudo cargar

```
<DsEmptyState
  illustration={<SpotError />}
  title="No pudimos cargar tus pedidos"
  description="Revisa tu conexión e inténtalo de nuevo"
  primaryActionLabel="Reintentar"
  onPrimaryActionPress={recargar}
  secondaryActionLabel="Ir al inicio"
  onSecondaryActionPress={irAlInicio}
/>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión, desde el inventario del Empty State de Web de producción |
| 0.2.0 | 15/12/2026 | Beta | El componente React del paquete, `DsEmptyState` de `@coppel/dsdd/componentes` (CDS-T116 F5), sobre el `EmptyState` de Chakra UI v3: los ejemplos lo usan; las acciones son `DsButton`; la ilustración se oculta en el indicador; título vacío, nivel fuera de 2 a 6, secundaria sin principal y `lg` sin ilustración avisan en la consola |
