---
# BORRADOR (25/11/2026, CDS-T57). Lo propio de web; el contrato común está en drawer.contrato.json y la guía en drawer.guia.md.
component: drawer
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 25/11/2026
    base: Drawer de Chakra UI v3, envuelto en DsDrawer con una receta propia del DS
---

# Drawer · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Drawer.Content` |
| `data.title` | `Drawer.Title` |
| `bindings.open` | `open` de `Drawer.Root`, que cambia con `onOpenChange`: `DsDrawer` llama a `onClose` cuando pasa a `false` |
| `config.dismissible` | Prop `dismissible` de `DsDrawer`: pinta `Drawer.CloseTrigger` y el asa, y pasa `closeOnEscape` y `closeOnInteractOutside` |
| `accessibility.label` | `aria-label` en `Drawer.Content` |
| `accessibility.closeLabel` | `aria-label` del `IconButton` de `Drawer.CloseTrigger` |
| `events.onClose` | `onOpenChange` con `open: false`, por confirmar |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `initialFocusEl` | `() => HTMLElement` | El título | Elige adónde va el foco al abrir. En las apps lo decide el lector de pantalla. |
| `finalFocusEl` | `() => HTMLElement` | El que lo abrió | Adónde vuelve el foco si el que lo abrió ya no existe. |
| `preventScroll` | `boolean` | `true` | La página de detrás no se desplaza mientras el panel está abierto. |

## Variantes

No tiene. La forma sale del ancho de la ventana, con el punto de corte `breakpoint.md` de la rejilla:

| Ancho de la ventana | Forma | Chakra UI |
|---|---|---|
| Desde `breakpoint.md` | Panel lateral pegado al borde derecho, a todo el alto | `placement` `end` |
| Por debajo de `breakpoint.md` | Hoja inferior, a todo el ancho hasta `drawer.width` y centrada | `placement` `bottom` |

`DsDrawer` pasa a `Drawer.Root` un `placement` por punto de corte, `{ base: 'bottom', md: 'end' }`, que la receta del DS resuelve con media queries (por confirmar que el `placement` de la receta de Chakra v3 acepta valores por punto de corte; si no, `useBreakpointValue` con el mismo punto). Al cruzar el punto de corte con el panel abierto, cambia de forma sin cerrarse y sin volver a montar el contenido.

## Área táctil y texto

- Cerrar es un IconButton `md`: su área de pulsación, 40 × 40 px, supera los 24 de WCAG 2.5.8.
- Los Button de las acciones tienen su propia área, la del Button `lg`.
- El velo responde en toda su superficie, fuera del panel.
- El asa no se pulsa: el arrastre empieza en toda la cabecera de la hoja inferior, no solo en la barra.
- El texto crece con el tamaño de letra del navegador; el panel crece en alto hasta su tope y solo `Drawer.Body` se desplaza.

## Reglas de la plataforma

- Los colores, el radio y la sombra salen de la receta del DS, que lee los tokens `drawer.*`; nunca un valor suelto.
- `Drawer.Backdrop` lleva `drawer.scrim.bg` y el `z-index` de `drawer.scrim.layer`; `Drawer.Positioner`, el de `drawer.layer`.
- **Panel lateral** (desde `breakpoint.md`): `Drawer.Content` mide `drawer.width` de ancho, con un máximo del ancho de la ventana menos `drawer.margin`, y todo el alto de la ventana (`100dvh`). Lleva `drawer.radius` en las esquinas de la izquierda (`border-start-start-radius` y `border-end-start-radius`) y `drawer.side.padding`.
- **Hoja inferior** (por debajo de `breakpoint.md`): `Drawer.Content` ocupa el ancho de la ventana hasta `drawer.width`, centrado; su alto es el del contenido, con un máximo del alto de la ventana menos `drawer.margin`. Lleva `drawer.radius` en las esquinas de arriba, `drawer.bottom.padding-top` (sin `config.dismissible` no hay asa y es `drawer.bottom.padding-top-without-handle`), `drawer.bottom.padding-horizontal` y `drawer.bottom.padding-bottom`, más `env(safe-area-inset-bottom)` en un teléfono con barra de inicio.
- `Drawer.Header` y `Drawer.Footer` no se desplazan; solo `Drawer.Body` (`overflow-y: auto`).
- Las acciones van en `Drawer.Footer`, en columna, a todo el ancho y con el `primary` arriba, en las dos formas.
- `Drawer.Content` lleva el borde `drawer.border` de `drawer.border-width`: en Coppel Dark es lo que separa el panel del velo.
- La entrada y la salida desplazan el panel desde su borde, con `drawer.transition-duration` y las curvas `drawer.transition-easing-enter` y `drawer.transition-easing-exit`. Con `prefers-reduced-motion`, solo aparece y desaparece, sin desplazarse.
- El arrastre de la hoja inferior, con `config.dismissible`: eventos de puntero sobre la cabecera (por confirmar si Chakra v3 lo trae; si no, en `DsDrawer`). Pasada la mitad del alto, o con un gesto rápido, cierra.
- Con colores forzados del sistema (`forced-colors`), la sombra desaparece y el borde lo pinta el sistema.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `dialog`

**Interacción con teclado**

- Tab y Shift+Tab recorren solo lo que hay dentro y dan la vuelta.
- Escape cierra si `config.dismissible` está activo.
- Enter o Espacio activan el botón con el foco.

**Lector de pantalla**

- `aria-modal="true"`: lo de detrás queda fuera del árbol de accesibilidad (Chakra lo hace con `aria-hidden` en el resto de la página).
- El nombre es `Drawer.Title` (`aria-labelledby`), que es un encabezado de nivel 2. Sin título, `aria-label`.
- Al abrir, el foco va al título (`tabIndex={-1}`), con `initialFocusEl`; al cerrar, vuelve al botón que lo abrió.
- El asa lleva `aria-hidden="true"`: no es un control.

**Atributos ARIA**

- `role="dialog"`, `aria-modal` y `aria-labelledby`.
- `aria-label` en cerrar.

## Código

> **Ejemplos de referencia, sin compilar.**

### Uso

```
import { DsDrawer } from './DsDrawer'
import { Button } from '@chakra-ui/react'

<DsDrawer
  open={abierto}
  onClose={() => setAbierto(false)}
  title="Filtrar"
  actions={<>
    <Button variant="primary" size="lg" onClick={aplicar}>Ver 24 resultados</Button>
    <Button variant="secondary" size="lg" onClick={limpiar}>Limpiar filtros</Button>
  </>}
>
  <Filtros />
</DsDrawer>
```

### Componente

```
import { Drawer, Portal } from '@chakra-ui/react'
import { DsIconButton } from './DsIconButton'
// Icono close de la biblioteca del DSDD. Cómo llega al código: PENDIENTE
import { IconClose } from './iconos'

export function DsDrawer({ open, onClose, title, label, dismissible = true, closeLabel = 'Cerrar', actions, children, ...resto }) {
  const titulo = React.useRef(null)
  return (
    <Drawer.Root open={open} onOpenChange={(e) => { if (!e.open) onClose?.() }}
      placement={{ base: 'bottom', md: 'end' }} closeOnEscape={dismissible} closeOnInteractOutside={dismissible}
      initialFocusEl={() => titulo.current}>
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content aria-label={title ? undefined : label} {...resto}>
            {dismissible && <span className="ds-drawer-handle" aria-hidden />}
            <Drawer.Header>
              {title && <Drawer.Title ref={titulo} tabIndex={-1}>{title}</Drawer.Title>}
              {dismissible && (
                <Drawer.CloseTrigger asChild>
                  <DsIconButton variant="tertiary-neutral" size="md" label={closeLabel} icon={<IconClose />} tooltip={false} />
                </Drawer.CloseTrigger>
              )}
            </Drawer.Header>
            <Drawer.Body>{children}</Drawer.Body>
            {actions && <Drawer.Footer>{actions}</Drawer.Footer>}
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 25/11/2026 | Beta | Primera versión, desde el Drawer de Web (versiones 1.0, 2.0 y 3.0 de producción) |
| 0.2.0 | 16/12/2026 | Beta | La hoja inferior sin asa, con `drawer.bottom.padding-top-without-handle` arriba (CDS-T76) |
