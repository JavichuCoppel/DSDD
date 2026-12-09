---
# BORRADOR (20/11/2026). Lo propio de web; el contrato común está en empty-state.contrato.json y la guía en empty-state.guia.md.
component: empty-state
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 20/11/2026
    base: EmptyState de Chakra UI v3, con DsEmptyState y los colores y las medidas del DS
---

# EmptyState · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` de `EmptyState.Root` |
| `data.illustration` | Prop `illustration` de `DsEmptyState`: el spot o el icono, dentro de `EmptyState.Indicator` |
| `data.title` | Prop `title`, que pinta `EmptyState.Title` |
| `data.description` | Prop `description`, que pinta `EmptyState.Description` |
| `data.primaryActionLabel` | Prop `primaryActionLabel`: el texto de un `Button` primary |
| `data.secondaryActionLabel` | Prop `secondaryActionLabel`: el texto de un `Button` secondary |
| `config.size` | Prop `size` de `DsEmptyState`: `sm` o `lg` |
| `accessibility.headingLevel` | Prop `headingLevel`, que elige la etiqueta de `EmptyState.Title` (`h2` a `h6`) |
| `events.onPrimaryActionPress` | Prop `onPrimaryActionPress`, al `onClick` del Button primary |
| `events.onSecondaryActionPress` | Prop `onSecondaryActionPress`, al `onClick` del Button secondary |

## Solo en esta plataforma

- En una página, el `lg` ocupa el sitio del listado o del contenido, bajo el título de la página, y el pie de la página sigue en su sitio.
- En una pantalla estrecha, si las dos acciones no caben en una fila, se apilan a todo el ancho del bloque, con la principal arriba.

## Área táctil y texto

- La acción principal es un Button primary `md` en `lg` y `sm` en `sm`: su área de pulsación es el propio botón, de `button.size.md.height` o `button.size.sm.height` de alto, por encima de 24 × 24 px.
- La acción secundaria es un Button secondary de la misma talla, y su área, la del propio botón.
- Los textos crecen hacia abajo si aumenta el tamaño de letra del navegador, y las acciones bajan con ellos.

## Reglas de la plataforma

- Los colores y las medidas salen de los tokens `empty-state.*`, y los de las acciones, de los del Button: nunca un color suelto en el componente.
- El spot y el icono salen de la biblioteca del DSDD como SVG, no de Chakra. Cómo llegan al código: PENDIENTE, como los iconos de los demás componentes.
- `EmptyState.Root` lleva `role="status"`. Al sustituir una lista por el EmptyState (una búsqueda sin resultados), la región ya tiene que estar en la página o aparecer en el mismo cambio, para que el lector la anuncie.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `status`, con `aria-live="polite"` implícito.

**Interacción con teclado**

- El foco no se mueve al aparecer.
- Tab llega a la acción principal y después a la secundaria. Enter o Espacio las activan.
- Si la persona quitó lo último que había (el último producto del carrito), el foco va al título, con `tabIndex={-1}`, o a la acción principal.

**Lector de pantalla**

- El título se lee como encabezado del nivel de `headingLevel`.
- La ilustración no se lee: `aria-hidden="true"` en el SVG.

**Atributos ARIA**

- `role="status"` en `EmptyState.Root`.
- `aria-hidden="true"` en el SVG de la ilustración.

## Código

> **Ejemplos de referencia, sin compilar.**

### Uso

```
<DsEmptyState
  data-testid="cart-empty-state"
  size="lg"
  illustration={<SpotCarrito />}
  title="Tu carrito está vacío"
  description="Agrega productos y aquí los verás antes de pagar"
  primaryActionLabel="Ver productos"
  onPrimaryActionPress={irAProductos}
/>

<DsEmptyState size="sm" illustration={<IconoNotificaciones />} title="Aún no tienes notificaciones" headingLevel={3} />
```

### Componente

```
import { EmptyState, HStack } from '@chakra-ui/react'
import { Button } from './button'

export function DsEmptyState({ size = 'lg', illustration, title, description, primaryActionLabel, secondaryActionLabel,
  onPrimaryActionPress, onSecondaryActionPress, headingLevel = 2, ...props }) {
  const t = (n) => `var(--empty-state-size-${size}-${n})`
  const talla = size === 'lg' ? 'md' : 'sm'
  return (
    <EmptyState.Root role="status" {...props} maxW={t('max-width')} mx="auto"
      py={t('padding-vertical')} px={t('padding-horizontal')} textAlign="center">
      <EmptyState.Content gap="0" alignItems="center">
        {illustration && (
          <EmptyState.Indicator aria-hidden="true" boxSize={t('illustration-size')} mb={t('illustration-gap')}
            color="var(--empty-state-illustration-icon-default)" css={{ '--spot-accent': 'var(--empty-state-illustration-accent)' }}>
            {illustration}
          </EmptyState.Indicator>
        )}
        <EmptyState.Title as={`h${headingLevel}`} textStyle={t('title-typography')} color="var(--empty-state-title-text-default)">
          {title}
        </EmptyState.Title>
        {description && (
          <EmptyState.Description mt={t('text-gap')} textStyle={t('description-typography')}
            color="var(--empty-state-description-text-default)">
            {description}
          </EmptyState.Description>
        )}
        {primaryActionLabel && (
          <HStack mt={t('actions-gap')} gap={t('action-gap')} flexWrap="wrap" justify="center">
            <Button variant="primary" size={talla} onClick={onPrimaryActionPress}>{primaryActionLabel}</Button>
            {secondaryActionLabel && (
              <Button variant="secondary" size={talla} onClick={onSecondaryActionPress}>{secondaryActionLabel}</Button>
            )}
          </HStack>
        )}
      </EmptyState.Content>
    </EmptyState.Root>
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión, desde el inventario del Empty State de Web de producción |
