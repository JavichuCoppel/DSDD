---
# BORRADOR (16/11/2026). Lo propio de web; el contrato común está en list-item.contrato.json y la guía en list-item.guia.md.
component: list-item
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 16/11/2026
    base: Fila propia en una lista semántica (li dentro de un ul), con el Checkbox, el Switch, el Avatar, la Image y el Divider del DS
---

# ListItem · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en el `li` |
| `data.leadingIcon` | Prop `leadingIcon`: un icono de la librería del DS, con `aria-hidden` |
| `data.overline` | Prop `overline` |
| `data.label` | Prop `label`: el texto del enlace, del botón o de la etiqueta del control |
| `data.description` | Prop `description` |
| `data.trailingText` | Prop `trailingText` |
| `bindings.checked` | Prop `checked` (controlado), que pasa a `Checkbox.Root` o `Switch.Root` |
| `config.size` | Prop `size` (receta del DS: `sm`, `md`, `lg`), que pasa también al `DsAvatar`, al `DsCheckbox` y al `DsSwitch` |
| `config.leading` | Prop `leading`: `none`, `icon`, `avatar` o `image`, con el elemento en la prop `leadingContent` |
| `config.trailing` | Prop `trailing`: `none`, `chevron`, `checkbox` o `switch` |
| `config.divider` | Prop `divider`: un `DsDivider` subtle al pie del `li` |
| `state.disabled` | Prop `disabled`: `aria-disabled="true"` en el enlace o el botón, o `disabled` en el control |
| `accessibility.label` | `aria-label` en el enlace, el botón o el control |
| `events.onPress` | `onClick` del `button`, o `href` del enlace (`a`) si la fila navega a una dirección |
| `events.onCheckedChange` | `onCheckedChange` de `Checkbox.Root` o `Switch.Root` |

## Solo en esta plataforma

- **La lista la pone quien usa la fila:** las filas van dentro de un `ul` (o un `ol`), y cada fila es un `li`. Sin la lista, el lector no anuncia cuántos elementos hay.
- **Con la flecha, enlace o botón:** si la fila lleva a una dirección, es un `a` con `href` (se puede abrir en otra pestaña); si abre algo sin dirección, un `button`. En los dos, el elemento ocupa toda la fila.
- **El cursor** (`hover`) solo existe aquí: cambia el fondo a `list-item.bg.hover`, con `list-item.transition-duration` y `list-item.transition-easing`.

## Área táctil y texto

- **Área de pulsación:** la fila entera, con 24 × 24 px como mínimo, el de WCAG 2.5.8; nunca menos que el alto mínimo `list-item.size.<tamaño>.height`. El Checkbox y el Switch no tienen área propia: el `label` del control envuelve toda la fila.
- El texto crece hacia abajo si aumenta el tamaño de letra del navegador: la fila no tiene alto fijo, solo mínimo.

## Reglas de la plataforma

- La fila es un `li` con un `div` en `display: flex`: inicio, textos (`flex: 1`, con `min-width: 0`), texto final y flecha o control. El inicio y el final se centran con el título; los textos, de arriba abajo.
- **Con la flecha,** el `a` o el `button` es el bloque de toda la fila, y la flecha es un icono con `aria-hidden`.
- **Con casilla o interruptor,** la fila es un `label` que contiene los textos y el `Checkbox.Root` o `Switch.Root` (`DsCheckbox` o `DsSwitch` con `labelHidden`): pulsar en cualquier punto cambia el control, y su nombre es el título. La descripción va en `aria-describedby`.
- **Sin nada al final,** la fila no tiene `tabindex`, ni cursor, ni hover.
- Los colores, el relleno, los textos y el alto mínimo salen de los tokens `list-item.*` por la receta del DS. El Avatar, la Image, el Checkbox, el Switch y el Divider llevan su receta, sin cambiarla.
- El anillo de foco es un `outline` de `list-item.focus-ring-width` en `list-item.focus-ring`, por dentro de la fila (`outline-offset` igual a menos su grosor), solo con teclado (`:focus-visible`, o `:has(:focus-visible)` en el `li`).
- **Dentro de una Card,** el `ul` va a sangre (`marginInline: calc(var(--card-padding) * -1)`, `card.web.md`) y cada fila lleva el `size` igual al de la tarjeta: su relleno es el que pierde la lista, y su contenido empieza donde el resto de la tarjeta.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `listitem` en el `li`; dentro, `link` o `button` con la flecha, `checkbox` con la casilla y `switch` con el interruptor.

**Interacción con teclado**

- Tab va de fila en fila, solo por las que se pulsan.
- Enter activa la fila con flecha (y Espacio, si es un `button`).
- Espacio marca la casilla o enciende el interruptor.
- Una fila deshabilitada no recibe el foco.

**Lector de pantalla**

- Anuncia «lista, N elementos» al entrar, y cada fila con su rol y su título; la descripción y el texto superior, después.
- El icono, la flecha y la imagen del inicio no se anuncian.

## Código

> **Ejemplos de referencia, sin compilar.**

### Uso

```
<ul aria-label="Mi cuenta">
  <DsListItem leading="icon" leadingIcon="cart" label="Mis pedidos" description="Revisa el estado de tus compras"
    trailing="chevron" href="/mi-cuenta/pedidos" divider data-testid="account-menu-orders" />
  <DsListItem leading="icon" leadingIcon="notifications" label="Notificaciones" description="Ofertas y estado de tus pedidos"
    trailing="switch" checked={avisos} onCheckedChange={setAvisos} data-testid="account-menu-notifications" />
</ul>
```

### Componente

```
import { Box, Flex, Text, Link, chakra } from '@chakra-ui/react'
import { DsCheckbox, DsSwitch, DsDivider, DsIcon } from '@coppel/dsdd'

export function DsListItem({ size = 'md', leading = 'none', leadingIcon, leadingContent, overline, label, description, trailingText,
  trailing = 'none', checked = false, onCheckedChange, onPress, href, divider = false, disabled = false, ...resto }) {
  const textos = (
    <Box flex="1" minW="0">
      {overline && <Text textStyle="listItemOverline">{overline}</Text>}
      <Text textStyle="listItemLabel">{label}</Text>
      {description && <Text textStyle="listItemSecondary">{description}</Text>}
    </Box>
  )
  const inicio = leading === 'icon' ? <DsIcon name={leadingIcon} aria-hidden /> : leading === 'none' ? null : leadingContent
  const control = trailing === 'checkbox' ? <DsCheckbox size={size} labelHidden label={label} checked={checked} onCheckedChange={onCheckedChange} disabled={disabled} />
    : trailing === 'switch' ? <DsSwitch size={size} labelHidden label={label} checked={checked} onCheckedChange={onCheckedChange} disabled={disabled} /> : null
  const fila = (
    <Flex layerStyle="listItem" data-size={size} data-pressable={trailing !== 'none' || undefined} data-disabled={disabled || undefined}>
      {inicio}{textos}
      {trailingText && (trailing === 'none' || trailing === 'chevron') && <Text textStyle="listItemSecondary">{trailingText}</Text>}
      {trailing === 'chevron' && <DsIcon name="chevron-right" aria-hidden />}
      {control}
    </Flex>
  )
  const cuerpo = trailing === 'chevron' ? (href
      ? <Link href={disabled ? undefined : href} aria-disabled={disabled || undefined} onClick={onPress} display="block">{fila}</Link>
      : <chakra.button type="button" onClick={onPress} disabled={disabled} w="full" textAlign="start">{fila}</chakra.button>)
    : control ? <chakra.label display="block">{fila}</chakra.label> : fila
  return <chakra.li listStyleType="none" {...resto}>{cuerpo}{divider && <DsDivider variant="subtle" />}</chakra.li>
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 16/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 08/12/2026 | Beta | Dentro de una Card, la lista va a sangre y la fila toma el tamaño del relleno de la tarjeta (CDS-T111) |
| 0.4.0 | 16/12/2026 | Beta | El texto superior, más pequeño y en seminegrita, para distinguirlo de la descripción (CDS-T76) |
