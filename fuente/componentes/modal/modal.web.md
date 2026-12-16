---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en modal.contrato.json y la guía en modal.guia.md.
component: modal
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Dialog de Chakra UI v3, envuelto en DsModal con una receta propia del DS
---

# Modal · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Dialog.Content` |
| `data.title` | `Dialog.Title` |
| `data.description` | `Dialog.Description` |
| `bindings.open` | `open` de `Dialog.Root`, que cambia con `onOpenChange`: `DsModal` llama a `onClose` cuando pasa a `false` |
| `config.variant` | Prop `variant` de `DsModal`, que pinta el icono del tipo delante de `Dialog.Title` |
| `config.size` | `size` de `Dialog.Root` (receta del DS) |
| `config.dismissible` | Prop `dismissible` de `DsModal`: pinta `Dialog.CloseTrigger` y pasa `closeOnEscape` y `closeOnInteractOutside` |
| `accessibility.label` | `aria-label` en `Dialog.Content` |
| `accessibility.urgent` | `role="alertdialog"` en `Dialog.Root` |
| `accessibility.closeLabel` | `aria-label` del `IconButton` de `Dialog.CloseTrigger` |
| `events.onClose` | `onOpenChange` con `open: false`, por confirmar |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `initialFocusEl` | `() => HTMLElement` | El primero que se puede usar | Elige adónde va el foco al abrir, como «Cancelar» en una confirmación. En las apps lo decide el lector de pantalla. |
| `finalFocusEl` | `() => HTMLElement` | El que lo abrió | Adónde vuelve el foco si el que lo abrió ya no existe. |
| `preventScroll` | `boolean` | `true` | La página de detrás no se desplaza mientras el modal está abierto. |

## Variantes

| Variante | Chakra UI |
|---|---|
| `default` | `Dialog.Content` con `modal.default.*`, sin icono |
| `info` · `success` · `warning` · `error` | `Dialog.Content` con `modal.<variante>.*` y el icono del tipo de la biblioteca del DSDD delante del título |

## Área táctil y texto

- Cerrar es un IconButton `md`: su área de pulsación, 40 × 40 px, supera los 24 de WCAG 2.5.8.
- Los Button de las acciones tienen su propia área, la del Button.
- El texto crece con el tamaño de letra del navegador; la caja crece en alto y solo `Dialog.Body` se desplaza.

## Reglas de la plataforma

- Los colores, el radio y la sombra salen de la receta del DS, que lee los tokens `modal.*`; nunca un valor suelto.
- `Dialog.Backdrop` lleva `modal.scrim.bg` y el `z-index` de `modal.scrim.layer`; `Dialog.Positioner`, el de `modal.layer`.
- El ancho de `Dialog.Content` va de `modal.min-width` a `modal.size.<talla>.max-width`, con `modal.margin` hasta los bordes del viewport; el alto máximo es el del viewport menos ese margen.
- Las acciones van en `Dialog.Footer`: en fila y a la derecha, con el `primary` al final, si caben; si no, en columna, a todo el ancho y con el `primary` arriba.
- `Dialog.Content` lleva el borde `modal.<variante>.border` de `modal.border-width`: en Coppel Dark es lo que separa la caja del velo.
- Con colores forzados del sistema (`forced-colors`), la sombra desaparece y el borde lo pinta el sistema.
- Con `prefers-reduced-motion`, sin desplazamiento al entrar.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `dialog`, o `alertdialog` con `accessibility.urgent`

**Interacción con teclado**

- Tab y Shift+Tab recorren solo lo que hay dentro y dan la vuelta.
- Escape cierra si `config.dismissible` está activo.
- Enter o Espacio activan el botón con el foco; Enter no envía nada que no tenga el foco.

**Lector de pantalla**

- `aria-modal="true"`: lo de detrás queda fuera del árbol de accesibilidad (Chakra lo hace con `aria-hidden` en el resto de la página).
- El nombre es `Dialog.Title` (`aria-labelledby`) y la descripción, `Dialog.Description` (`aria-describedby`). Sin título, `aria-label`.
- Al abrir, el foco entra en el modal; al cerrar, vuelve al botón que lo abrió.

**Atributos ARIA**

- `role="dialog"` o `role="alertdialog"`.
- `aria-modal`, `aria-labelledby` y `aria-describedby`.
- `aria-label` en cerrar.

## Código

> **Ejemplos de referencia, sin compilar.**

### Uso

```
import { DsModal } from './DsModal'
import { Button } from '@chakra-ui/react'

<DsModal
  open={abierto}
  onClose={() => setAbierto(false)}
  size="sm"
  urgent
  title="¿Quieres eliminar este producto?"
  description="Se quitará de tu carrito."
  actions={<>
    <Button variant="secondary" onClick={() => setAbierto(false)}>Cancelar</Button>
    <Button variant="danger" onClick={eliminar}>Sí, eliminar</Button>
  </>}
/>
```

### Componente

```
import { Dialog, Portal } from '@chakra-ui/react'
import { DsIconButton } from './DsIconButton'
// Iconos close, info, check-mark, alert-warning y alert-info de la biblioteca del DSDD. Cómo llegan al código: PENDIENTE
import { IconClose, iconosTipo } from './iconos'

export function DsModal({ open, onClose, variant = 'default', size = 'md', dismissible = true, urgent = false,
  title, description, label, closeLabel = 'Cerrar', actions, children, ...resto }) {
  const Icono = iconosTipo[variant]
  return (
    <Dialog.Root open={open} onOpenChange={(e) => { if (!e.open) onClose?.() }} size={size} role={urgent ? 'alertdialog' : 'dialog'}
      closeOnEscape={dismissible} closeOnInteractOutside={dismissible} placement="center" scrollBehavior="inside">
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content aria-label={title ? undefined : label} {...resto}>
            <Dialog.Header>
              {Icono && <Icono aria-hidden />}
              {title && <Dialog.Title>{title}</Dialog.Title>}
            </Dialog.Header>
            <Dialog.Body>
              {description && <Dialog.Description>{description}</Dialog.Description>}
              {children}
            </Dialog.Body>
            {actions && <Dialog.Footer>{actions}</Dialog.Footer>}
            {dismissible && (
              <Dialog.CloseTrigger asChild>
                <DsIconButton variant="tertiary-neutral" size="md" label={closeLabel} icon={<IconClose />} tooltip={false} />
              </Dialog.CloseTrigger>
            )}
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el Modal de Web y los de las apps |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.6.0 | 16/12/2026 | Beta | La descripción, en su token `modal.description.text`, más clara que el título (CDS-T76) |
