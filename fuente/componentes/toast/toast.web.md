---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en toast.contrato.json y la guía en toast.guia.md.
component: toast
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Toaster y Toast de Chakra UI v3, con una región propia del DS y DsToast con los colores y las medidas del DS
---

# Toast · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` de `Toast.Root` |
| `data.title` | `title` de `toaster.create`, que pinta `Toast.Title` |
| `data.message` | `description` de `toaster.create`, que pinta `Toast.Description` |
| `data.actionLabel` | `action.label` de `toaster.create`, que pinta `Toast.ActionTrigger` |
| `bindings.open` | La vida del toast en `toaster`: `toaster.create` lo abre y `toaster.dismiss(id)` lo cierra |
| `config.variant` | `type` de `toaster.create`: `info`, `success`, `error` o `warning` |
| `config.persistent` | `duration: Infinity` en `toaster.create` (por confirmar el nombre en la versión que se use) |
| `config.showIcon` | Prop `showIcon` de `DsToast`, que pinta `Toast.Indicator` |
| `config.dismissible` | `closable` de `toaster.create`, que pinta `Toast.CloseTrigger` |
| `accessibility.closeLabel` | `aria-label` de `Toast.CloseTrigger` |
| `events.onClose` | `onStatusChange` de `toaster.create`, con `status` en `unmounted` (por confirmar) |
| `events.onActionPress` | `action.onClick` de `toaster.create` |

## Solo en esta plataforma

- La región de avisos es una por página: `createToaster` con `placement: 'top-end'`, bajo la cabecera, y `max: 1`, para que haya uno a la vez y los demás esperen en cola (por confirmar que `max` encola y no descarta).
- En una pantalla estrecha, la región ocupa el ancho de la pantalla menos `toast.edge-offset` a cada lado.

## Área táctil y texto

- La acción es un Button secondary `sm`: su área de pulsación es el propio botón, de `button.size.sm.height` de alto, por encima de 24 × 24 px.
- Cerrar es un IconButton tertiary-neutral `sm`: su área de pulsación es el propio botón, 32 × 32 px, y su icono mide el del IconButton `sm`, `icon-button.size.sm.icon-size`.
- El mensaje crece hacia abajo si aumenta el tamaño de letra del navegador. Si la acción no cabe al lado del mensaje, baja a su propia línea.
- El bloque de textos baja `toast.content-offset` para alinear su primera línea con el icono.

## Reglas de la plataforma

- Los colores y las medidas salen de los tokens `toast.*`: nunca un color suelto en el componente.
- Un toast con `action` lleva siempre `duration: Infinity`; sin acción, el tiempo largo del DS (pendiente de su token, ver el informe) y `pauseOnPageIdle`. Chakra pausa el tiempo con el cursor encima y con el foco dentro.
- `zIndex` de la región, `toast.layer`, y su separación del borde, `toast.edge-offset`.
- El icono de cada variante sale de la biblioteca del DSDD, no de Chakra. Cómo llega al código: PENDIENTE.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `status`, con `aria-live="polite"`. En la variante `error`, `role="alert"` y `aria-live="assertive"` sobre `Toast.Root` (por confirmar cómo lo deja cambiar Chakra).

**Interacción con teclado**

- El foco no se mueve al aparecer.
- Tab llega a la acción y a cerrar en su orden en la página: la región va al final del documento, y una tecla de acceso a la región (como F6) queda por confirmar.
- Enter activa la acción. Enter o Espacio activan cerrar. Escape cierra el toast con el foco dentro.

**Lector de pantalla**

- El mensaje se lee al aparecer, con el título delante si lo hay, sin interrumpir lo que esté leyendo; `error`, con prioridad.
- Cerrar se anuncia con `accessibility.closeLabel`.
- El icono del tipo es decorativo: el mensaje ya lo dice.

**Atributos ARIA**

- `role="status"` y `aria-live="polite"`, o `role="alert"` en `error`.
- `aria-label` en `Toast.CloseTrigger`.

## Código

> **Ejemplos de referencia, sin compilar.**

### Uso

```
toaster.create({ type: 'success', description: 'Agregaste el producto a tu carrito' })

toaster.create({
  type: 'success',
  description: 'Eliminaste el producto de tu carrito',
  action: { label: 'Deshacer', onClick: deshacer },
  duration: Infinity,
})
```

### Componente

```
import { createToaster, Toaster, Toast, Portal, Stack } from '@chakra-ui/react'
// Iconos info, check-mark, alert-info y alert-warning de la biblioteca del DSDD. Cómo llegan al código: PENDIENTE
import { iconosToast } from './iconos'

export const toaster = createToaster({ placement: 'top-end', max: 1, pauseOnPageIdle: true })

export function DsToaster({ closeLabel = 'Cerrar', showIcon = true }) {
  return (
    <Portal>
      <Toaster toaster={toaster} zIndex="var(--toast-layer)" insetInline="var(--toast-edge-offset)">
        {(toast) => {
          const Icono = iconosToast[toast.type]
          return (
            <Toast.Root bg={`var(--toast-${toast.type}-bg-default)`} borderColor={`var(--toast-${toast.type}-border-default)`}
              borderWidth="var(--toast-border-width)" rounded="var(--toast-radius)" boxShadow="var(--toast-shadow)"
              minW="var(--toast-min-width)" maxW="var(--toast-max-width)" gap="var(--toast-gap)"
              role={toast.type === 'error' ? 'alert' : 'status'} aria-live={toast.type === 'error' ? 'assertive' : 'polite'}>
              {showIcon && <Toast.Indicator><Icono /></Toast.Indicator>}
              <Stack pt="var(--toast-content-offset)" gap="var(--toast-content-gap)" flex="1">
                {toast.title && <Toast.Title>{toast.title}</Toast.Title>}
                <Toast.Description>{toast.description}</Toast.Description>
              </Stack>
              {toast.action && <Toast.ActionTrigger asChild><Button variant="secondary" size="sm">{toast.action.label}</Button></Toast.ActionTrigger>}
              {toast.closable !== false && <Toast.CloseTrigger aria-label={closeLabel} />}
            </Toast.Root>
          )
        }}
      </Toaster>
    </Portal>
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario del Toast v2.0.0 de Figma |
| 0.2.0 | 16/11/2026 | Beta | Cerrar es un IconButton y la acción un Button secondary (regla 31) |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
