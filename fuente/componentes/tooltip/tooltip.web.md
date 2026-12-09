---
# BORRADOR (15/11/2026). Lo propio de web; el contrato común está en tooltip.contrato.json y la guía en tooltip.guia.md.
component: tooltip
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.2.0
    updated: 15/11/2026
    base: Tooltip de Chakra UI v3, envuelto en DsTooltip con los colores y las medidas del DS
---

# Tooltip · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` de `Tooltip.Content` |
| `data.text` | Prop `content` de `DsTooltip`, que pinta `Tooltip.Content` |
| `bindings.open` | `open` de `Tooltip.Root`, que cambia con `onOpenChange` |
| `config.placement` | Primera mitad de `positioning.placement` de `Tooltip.Root`: `top`, `bottom`, `left` o `right`, según el sentido de lectura |
| `config.align` | Segunda mitad de `positioning.placement`: sin sufijo con `center`, `-start` o `-end` (`top-start`, `left-end`) |
| `config.showArrow` | `Tooltip.Arrow` dentro de `Tooltip.Content`, solo si es `true` |
| `events.onOpenChange` | `onOpenChange` de `Tooltip.Root`, que recibe `{ open }` |

## Área táctil y texto

- El tooltip no tiene nada que se pulse: el área es la del control que lo abre, y no baja de 24 × 24 px.
- El texto se parte en varias líneas al llegar a `tooltip.max-width` y crece hacia abajo si aumenta el tamaño de letra del navegador.

## Reglas de la plataforma

- Los colores y las medidas salen de los tokens `tooltip.*`, también la flecha (`Tooltip.Arrow` con `--arrow-background` igual a `tooltip.bg.default` y `--arrow-size` igual a `tooltip.arrow-size`).
- `start` y `end` de `config.placement` y `config.align` siguen el sentido de lectura: en un documento de derecha a izquierda, `start` es `right` y `-start` arranca por la derecha.
- `positioning.gutter` es `tooltip.offset`, y `zIndex` de `Tooltip.Positioner`, `tooltip.layer`.
- Se abre con el cursor tras el retardo por defecto de Chakra (`openDelay`) y sin retardo con el foco del teclado.
- `interactive` en `true`, para que el cursor pueda pasar al tooltip sin que se cierre (WCAG 1.4.13; por confirmar el valor por defecto de la versión que se use).
- `closeOnEscape` se queda en `true`, y `closeOnPointerDown` también: pulsar el control lo cierra.
- El control que lo abre es un elemento que recibe el foco (`button`, `a`), nunca un `span` ni un control con `disabled`. Un control deshabilitado que necesite explicación lleva texto en la pantalla.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `tooltip`, que pone `Tooltip.Content`.

**Interacción con teclado**

- Tab hasta el control lo abre, sin retardo.
- Escape lo cierra sin mover el foco.
- Salir del control con Tab lo cierra.

**Lector de pantalla**

- Chakra enlaza el control con `aria-describedby` al tooltip abierto: se lee después del nombre del control.
- Si el tooltip nombra un botón de solo icono, el botón lleva `aria-label` con el mismo texto y el tooltip no se enlaza como descripción (`aria-describedby` fuera), para que no se lea dos veces. Cómo quitarlo en Chakra v3: por confirmar.
- El texto pasa de 4,5:1 sobre su fondo en los dos temas.

**Atributos ARIA**

- `role="tooltip"` en `Tooltip.Content`.
- `aria-describedby` en el control, salvo el caso del botón de solo icono.

## Código

> **Ejemplos de referencia, sin compilar.**

### Uso

```
<DsTooltip content="Realiza tus búsquedas por voz">
  <IconButton aria-label="Realiza tus búsquedas por voz"><IconoMicrofono /></IconButton>
</DsTooltip>

<DsTooltip content="Compara hasta cuatro productos" placement="bottom" align="start">
  <Button variant="tertiary">Comparar</Button>
</DsTooltip>
```

### Componente

```
import { Tooltip, Portal } from '@chakra-ui/react'

const LADO = { top: 'top', bottom: 'bottom', start: 'left', end: 'right' } // en un documento de derecha a izquierda, start es 'right'

export function DsTooltip({ content, placement = 'top', align = 'center', showArrow = true, open, onOpenChange, children, ...resto }) {
  const lado = LADO[placement] + (align === 'center' ? '' : '-' + align)
  const fondo = 'var(--tooltip-bg-default)'
  return (
    <Tooltip.Root open={open} onOpenChange={onOpenChange} interactive
      positioning={{ placement: lado, gutter: 'var(--tooltip-offset)' }}>
      <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
      <Portal>
        <Tooltip.Positioner zIndex="var(--tooltip-layer)">
          <Tooltip.Content bg={fondo} color="var(--tooltip-text-default)" maxW="var(--tooltip-max-width)"
            px="var(--tooltip-padding-horizontal)" py="var(--tooltip-padding-vertical)" rounded="var(--tooltip-radius)"
            fontSize="var(--tooltip-font-size)" fontWeight="var(--tooltip-font-weight)" lineHeight="var(--tooltip-line-height)" {...resto}>
            {showArrow && (
              <Tooltip.Arrow style={{ '--arrow-background': fondo, '--arrow-size': 'var(--tooltip-arrow-size)' }}>
                <Tooltip.ArrowTip />
              </Tooltip.Arrow>
            )}
            {content}
          </Tooltip.Content>
        </Tooltip.Positioner>
      </Portal>
    </Tooltip.Root>
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario del Tooltip v2.0.0 de Figma |
| 0.2.0 | 15/11/2026 | Beta | Fondo azul marino (`surface.inverse.default`), la flecha al inicio, en el centro o al final del lado (`config.align`) y sin flecha (`config.showArrow`) |
| 0.4.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
