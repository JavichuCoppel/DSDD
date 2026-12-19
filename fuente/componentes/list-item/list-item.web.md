---
# IMPLEMENTADO (19/12/2026). Lo propio de web; el contrato común está en list-item.contrato.json y la guía en list-item.guia.md.
component: list-item
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.5.0
    updated: 19/12/2026
    base: DsListItem de @coppel/dsdd/componentes, una fila propia sobre chakra.li con una receta propia del DS, con DsCheckbox, DsSwitch, DsAvatar, DsImage y DsDivider
---

# ListItem · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsListItem` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en el `li` |
| `data.leadingIcon` | `leadingIcon`: un icono de la librería del DS, como elemento, con `aria-hidden` |
| `data.overline` | `overline` |
| `data.label` | `label`: el título, y el nombre del `button`, del `a` o del control |
| `data.description` | `description` |
| `data.trailingText` | `trailingText`; con casilla o interruptor no se pinta (avisa) |
| `bindings.checked` | `checked` (controlado) o `defaultChecked` (no controlado), que pasa al `DsCheckbox` o al `DsSwitch` |
| `config.size` | `size` (receta del DS: `sm`, `md`, `lg`), que pasa también al `DsAvatar`, al `DsCheckbox` y al `DsSwitch` |
| `config.leading` | `leading`: `none`, `icon` (con `leadingIcon`), `avatar` o `image` (con el `DsAvatar` o la `DsImage` en `leadingContent`) |
| `config.trailing` | `trailing`: `none`, `chevron`, `checkbox` o `switch` |
| `config.divider` | `divider`: un `DsDivider` subtle al pie del `li` |
| `state.disabled` | `disabled`: `disabled` en el `button` y en el control; en el `a`, sin `href`, con `role="link"` y `aria-disabled="true"` |
| `accessibility.label` | `aria-label`: en el `button`, el `a` o el control; en el `li` si la fila solo enseña |
| `events.onPress` | `onPress(evento)`, el clic del `button` o del `a` |
| `events.onCheckedChange` | `onCheckedChange(valor)`, al pulsar la fila o el control, con el valor nuevo |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `href` | `string` | — | Con la flecha, el destino: la fila es un `a` (se puede abrir en otra pestaña) en vez de un `button`. |
| `leadingContent` | `ReactElement` | — | El `DsAvatar` o la `DsImage` del inicio, con su propia API (el contrato dice que los pone quien usa la fila). La fila les pone el tamaño: al `DsAvatar`, el suyo y `decorative`; a la `DsImage`, `aspectRatio="1-1"` y `decorative`. Otro elemento avisa en la consola. |
| `defaultChecked` | `boolean` | `false` | `bindings.checked` sin controlar. |

- **La lista la pone quien usa la fila:** las filas van dentro de un `ul` (o un `ol`), y cada fila es un `li`. Sin la lista, el lector no anuncia cuántos elementos hay.
- **Con la flecha, enlace o botón:** si la fila lleva a una dirección, es un `a` con `href` (se puede abrir en otra pestaña); si abre algo sin dirección, un `button`. En los dos, el elemento ocupa toda la fila.
- **El cursor** (`hover`) solo existe aquí: cambia el fondo a `list-item.bg.hover`, con `list-item.transition-duration` y `list-item.transition-easing`.

## Área táctil y texto

- **Área de pulsación:** la fila entera, con 24 × 24 px como mínimo, el de WCAG 2.5.8; nunca menos que el alto mínimo `list-item.size.<tamaño>.height`. El Checkbox y el Switch no tienen área propia: pulsar en cualquier punto de la fila los cambia.
- El texto crece hacia abajo si aumenta el tamaño de letra del navegador: la fila no tiene alto fijo, solo mínimo.

## Reglas de la plataforma

- La fila es un `li` con un `div` en `display: flex`: inicio, textos (`flex: 1`, con `min-width: 0`), texto final y flecha o control. El inicio y el final se centran con el título; los textos, de arriba abajo.
- **Con la flecha,** el `a` o el `button` es el bloque de toda la fila, y la flecha es un icono con `aria-hidden`.
- **Con casilla o interruptor,** la fila es un bloque (`div`) que contiene los textos y el `DsCheckbox` o el `DsSwitch` (con `labelHidden`, el título por nombre y el tamaño de la fila): pulsar en cualquier punto cambia el control, una sola vez y con el valor nuevo. **No es un `label`**, como decía esta guía: la raíz del `DsCheckbox` y la del `DsSwitch` ya son un `label`, y uno dentro de otro no vale en HTML y cambiaría el control dos veces. El clic fuera del control lo cambia la fila; el del control, el control. La descripción llega al control por su pista (`hint`, en `aria-describedby`).
- **Sin nada al final,** la fila no tiene `tabindex`, ni cursor, ni hover.
- Los colores, el relleno, los textos y el alto mínimo salen de los tokens `list-item.*` por la receta del DS. El Avatar, la Image, el Checkbox, el Switch y el Divider llevan su receta, sin cambiarla.
- El anillo de foco es un `outline` de `list-item.focus-ring-width` en `list-item.focus-ring`, por dentro de la fila (`outline-offset` igual a menos su grosor), solo con teclado: `:focus-visible` en el `a` o el `button`, y `:has(:focus-visible)` en la fila con casilla o interruptor. El control conserva además el anillo propio del `DsCheckbox` o del `DsSwitch`, que la fila no cambia (regla 31).
- **El Avatar, la Image, el Checkbox, el Switch y el Divider son esos componentes del paquete** (regla 31), sin tokens propios: la fila solo les pasa el tamaño y reserva el hueco de la Image (`list-item.size.<tamaño>.media`).
- **Las restricciones del contrato, en la consola:** `leading="icon"` sin `leadingIcon`, un dato final con casilla o interruptor (que no se pinta), un título vacío y los textos que pasan de su `maxWords` avisan.
- **Sin nada al final, ni el cursor ni el pulsado cambian el fondo**; deshabilitada, tampoco.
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

### Uso

```
import { DsListItem } from '@coppel/dsdd/componentes'

<ul aria-label="Mi cuenta">
  <DsListItem leading="icon" leadingIcon={<IconoCarrito />} label="Mis pedidos" description="Revisa el estado de tus compras"
    trailing="chevron" href="/mi-cuenta/pedidos" divider data-testid="account-menu-orders" />
  <DsListItem leading="icon" leadingIcon={<IconoAvisos />} label="Notificaciones" description="Ofertas y estado de tus pedidos"
    trailing="switch" checked={avisos} onCheckedChange={setAvisos} data-testid="account-menu-notifications" />
</ul>
```

### Con Avatar

```
import { DsListItem, DsAvatar } from '@coppel/dsdd/componentes'

<ul aria-label="Cuentas">
  <DsListItem size="lg" leading="avatar" leadingContent={<DsAvatar name="Ana López" />} label="Ana López"
    description="Cuenta principal" trailing="checkbox" defaultChecked data-testid="accounts-main" />
</ul>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 16/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 08/12/2026 | Beta | Dentro de una Card, la lista va a sangre y la fila toma el tamaño del relleno de la tarjeta (CDS-T111) |
| 0.4.0 | 16/12/2026 | Beta | El texto superior, más pequeño y en seminegrita, para distinguirlo de la descripción (CDS-T76) |
| 0.5.0 | 19/12/2026 | Beta | El componente React del paquete, `DsListItem` de `@coppel/dsdd/componentes` (CDS-T116 F5): `DsCheckbox`, `DsSwitch`, `DsAvatar`, `DsImage` y `DsDivider` del paquete; la fila con casilla o interruptor es un bloque que se pulsa entero y no un `label` (no se anidan), `checked` controlado y no controlado, `href` y `leadingContent` solo en web |
