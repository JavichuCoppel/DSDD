---
# BORRADOR (05/11/2026). Lo propio de web; el contrato común está en alert.contrato.json y la guía en alert.guia.md.
component: alert
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.1
    updated: 13/11/2026
    base: Alert de Chakra UI v3, envuelto en DsAlert con una receta propia del DS
---

# Alert · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` |
| `data.title` | `Alert.Title` |
| `data.message` | `Alert.Description` |
| `data.linkLabel` | Prop `linkLabel` de `DsAlert`, que pinta un `Link` |
| `bindings.open` | Prop `open`, que cambia con `onClose`: con `false`, `DsAlert` no pinta nada |
| `config.variant` | `status` de `Alert.Root` |
| `config.showIcon` | Prop `showIcon`, que pinta `Alert.Indicator` |
| `config.dismissible` | Prop `dismissible`, que pinta `CloseButton` |
| `accessibility.closeLabel` | `aria-label` de `CloseButton` |
| `events.onClose` | `onClick` de `CloseButton` |
| `events.onLinkPress` | `onClick` del `Link` |

## Área táctil y texto

- Cerrar es un IconButton tertiary-neutral `sm`, con sus tokens (`icon-button.size.sm.*`): su área de pulsación, 32 × 32 px, es el propio botón.
- El mensaje crece hacia abajo si aumenta el tamaño de letra del navegador.
- El enlace es un Link `md`, subrayado.
- El título, si lo hay, va encima del mensaje, con `alert.title.*`. Título, mensaje y enlace se separan `alert.content-gap`.
- El bloque de textos baja `alert.content-offset` para alinear su primera línea con el icono: la del título si lo hay, y si no, la del mensaje.
- Cerrar centra su icono en el alto del icono de tipo.
- El sombreado de cerrar es el del IconButton tertiary-neutral, `icon-button.tertiary-neutral.bg.*`.

## Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `alert.*`; nunca un color suelto en el componente.
- El ancho es el del contenedor, `width: 100%`, entre `alert.min-width` y `alert.max-width`. La medida del máster de Figma no se traslada.
- El icono de cada variante sale de la biblioteca del DSDD, no de Chakra. Cómo llega al código: PENDIENTE.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** PENDIENTE: `alert` o `status`, según el tipo.

**Interacción con teclado**

- Tab llega al enlace y a cerrar.
- Enter activa el enlace. Enter o Espacio activan cerrar.

**Lector de pantalla**

- El mensaje llega a 4,5:1 sobre su fondo, y el icono, a 3:1.
- Cerrar se anuncia con `accessibility.closeLabel`.
- El título es texto: `Alert.Title` no lleva rol de encabezado, y no se le pone.
- PENDIENTE: adónde va el foco al cerrar.

**Atributos ARIA**

- `aria-label` en `CloseButton`.

## Código

> **Ejemplos de referencia, sin compilar.**

### Uso

```
<DsAlert variant="info" message="La fecha de entrega puede variar" dismissible={false} />

<DsAlert
  variant="error"
  title="No se guardó tu dirección"
  message="No pudimos guardar tu dirección."
  linkLabel="Intentar de nuevo"
  onLinkPress={reintentar}
  open={abierta}
  onClose={() => setAbierta(false)}
/>
```

### Componente

```
import { Alert, CloseButton, Link } from '@chakra-ui/react'
// Iconos info, check-mark, alert-info y alert-warning de la biblioteca del DSDD. Cómo llegan al código: PENDIENTE
import { iconosAlert } from './iconos'

export function DsAlert({ variant = 'info', title, message, linkLabel, showIcon = true, dismissible = true,
  open = true, closeLabel = 'Cerrar', onClose, onLinkPress, ...resto }) {
  if (!open) return null
  const Icono = iconosAlert[variant]
  return (
    <Alert.Root status={variant} minW="var(--alert-min-width)" maxW="var(--alert-max-width)" {...resto}>
      {showIcon && <Alert.Indicator><Icono /></Alert.Indicator>}
      <Alert.Content pt="var(--alert-content-offset)" gap="var(--alert-content-gap)">
        {title && <Alert.Title>{title}</Alert.Title>}
        <Alert.Description>{message}</Alert.Description>
        {linkLabel && <Link textDecoration="underline" onClick={onLinkPress}>{linkLabel}</Link>}
      </Alert.Content>
      {dismissible && <CloseButton aria-label={closeLabel} onClick={onClose} />}
    </Alert.Root>
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 05/11/2026 | Beta | Primera versión, desde el Alert v2.0.0 de Figma |
| 0.1.1 | 05/11/2026 | Beta | Área de pulsación de cerrar |
| 0.1.2 | 05/11/2026 | Beta | Enlace subrayado |
| 0.1.3 | 05/11/2026 | Beta | Mensaje y cerrar alineados con el icono |
| 0.1.4 | 06/11/2026 | Beta | Sombreado de cerrar en hover y pulsado |
| 0.1.5 | 06/11/2026 | Beta | Medidas por su token, y área con su valor |
| 0.2.0 | 12/11/2026 | Beta | `open` en `bindings`, con `onClose` como evento de cambio |
| 0.3.0 | 13/11/2026 | Beta | Título opcional, `data.title`, y `alert.content-gap` entre título, mensaje y enlace |
| 0.3.1 | 13/11/2026 | Beta | Ancho mínimo y máximo, `alert.min-width` y `alert.max-width` |
| 0.4.0 | 16/11/2026 | Beta | Cerrar es un IconButton y el enlace un Link (regla 31) |
| 0.5.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
