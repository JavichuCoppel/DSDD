---
# IMPLEMENTADO (19/12/2026). Lo propio de web; el contrato común está en modal.contrato.json y la guía en modal.guia.md.
component: modal
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.7.0
    updated: 19/12/2026
    base: DsModal de @coppel/dsdd/componentes, sobre el Dialog de Chakra UI v3 (Root, Backdrop, Positioner, Content, Title, Description y CloseTrigger) con una receta propia del DS, DsIconButton para cerrar y los DsButton de quien lo usa en las acciones
---

# Modal · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsModal` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en la caja (`Dialog.Content`) |
| `data.title` | `title`, en `Dialog.Title` (un `h2`): es el nombre accesible (`aria-labelledby`) |
| `data.description` | `description`, en `Dialog.Description` (`aria-describedby`) |
| `bindings.open` | `open` (controlado) o `defaultOpen` (no controlado, `false` por defecto). Con `open`, Escape, cerrar y el velo emiten `onClose` y el modal sigue abierto mientras `open` sea `true` |
| `config.variant` | `variant` (receta del DS): el fondo (`modal.<variante>.bg`) y el borde de la caja, el icono del tipo delante del título y el color del texto del contenido (`modal.<variante>.text`). La descripción usa `modal.description.text` (fijo, no de variante) |
| `config.size` | `size` (receta del DS): el ancho máximo de la caja |
| `config.dismissible` | `dismissible`: pinta cerrar, y pasa `closeOnEscape` y `closeOnInteractOutside` al `Dialog.Root` |
| `accessibility.label` | `aria-label`, en la caja, solo si no hay `title` |
| `accessibility.urgent` | `urgent`: `role="alertdialog"` en lugar de `dialog` |
| `accessibility.closeLabel` | `closeLabel`, el `aria-label` de cerrar («Cerrar» por defecto) |
| `events.onClose` | `onClose()`, cuando la persona lo cierra sin una acción: cerrar, Escape o el velo. Resuelto: es el `onOpenChange` de Ark con `open: false` |

El contenido (`content`) son los hijos de `DsModal` y las acciones (`actions`), la prop `actions`: los `DsButton` que pone quien lo usa, que lo cierran con su propio `onClick`.

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `defaultOpen` | `boolean` | `false` | `bindings.open` sin controlar. |
| `actions` | `ReactNode` | — | Los `DsButton` de la decisión, al pie. |
| `initialFocusEl` | `() => HTMLElement` | El primer control del contenido o, si no hay, de las acciones | Elige adónde va el foco al abrir, como «Conservar» en una confirmación. En las apps lo decide el lector de pantalla. |
| `finalFocusEl` | `() => HTMLElement` | El que lo abrió | Adónde vuelve el foco si el que lo abrió ya no existe. |
| `preventScroll` | `boolean` | `true` | La página de detrás no se desplaza mientras el modal está abierto. |

## Variantes

| Variante | `DsModal` |
|---|---|
| `default` | La caja con `modal.default.*` (fondo, borde y el color del texto del contenido), sin icono |
| `info` · `success` · `warning` · `error` | La caja con `modal.<variante>.*` (fondo, borde y el color del texto del contenido) y el icono del tipo delante del título (`info`, `check-mark`, `alert-warning` y `alert-info` de la biblioteca del DSDD, los que el paquete lleva por dentro), con `aria-hidden`. La descripción usa siempre `modal.description.text` (texto secundario, más claro que el título) |

## Área táctil y texto

- Cerrar es un `DsIconButton` `tertiary-neutral` `md`: su área de pulsación, 40 × 40 px, supera los 24 de WCAG 2.5.8. No lleva el Tooltip del IconButton: el foco puede llegar a cerrar al abrir y lo abriría encima del título.
- Los Button de las acciones tienen su propia área, la del Button.
- El texto crece con el tamaño de letra del navegador; la caja crece en alto hasta el de la ventana menos `modal.margin`, y entonces solo se desplaza el cuerpo (descripción y contenido).

## Reglas de la plataforma

- Los colores, el radio y la sombra salen de la receta del DS, que lee los tokens `modal.*`; nunca un valor suelto. Cerrar y las acciones son `DsIconButton` y `DsButton` (regla 31): sin tokens propios, cambian con ellos.
- La capa va en un `Portal` cuyo contenedor está junto al componente, no al final de `body`: así hereda la clase `dark` del tema. Es `position: fixed`; `Dialog.Backdrop` lleva `modal.scrim.bg` y el `z-index` de `modal.scrim.layer`, y `Dialog.Positioner`, el de `modal.layer`. Un antepasado con `transform`, `filter` o `contain` encerraría la capa en su caja: el modal no se pone dentro de uno.
- El ancho de la caja va de `modal.min-width` a `modal.size.<talla>.max-width`, con `modal.margin` hasta los bordes de la ventana; el alto máximo es el de la ventana menos ese margen.
- Las acciones van al pie: en una ventana estrecha, en columna, a todo el ancho y con la última (el `primary`) arriba; desde `breakpoint.sm`, en fila y a la derecha, con el `primary` al final. «Si caben» se resuelve con ese punto de corte, sin medir los botones.
- La caja lleva el borde `modal.<variante>.border` de `modal.border-width`: en Coppel Dark es lo que separa la caja del velo.
- Con colores forzados del sistema (`forced-colors`), la sombra desaparece y el borde lo pinta el sistema.
- La caja entra desde `modal.margin` más abajo y con un fundido, y el velo funde, con `modal.transition-duration` y `modal.transition-easing-enter`; al cerrar, al revés, con `modal.transition-easing-exit`. Sin keyframes propios: transiciones que también llevan `display` y arrancan de `@starting-style`, como el Tooltip. Con `prefers-reduced-motion`, ni se desplaza ni funde.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `dialog`, o `alertdialog` con `accessibility.urgent`

**Interacción con teclado**

- Tab y Shift+Tab recorren solo lo que hay dentro y dan la vuelta.
- Escape cierra si `config.dismissible` está activo.
- Enter o Espacio activan el botón con el foco; Enter no envía nada que no tenga el foco.

**Lector de pantalla**

- `aria-modal="true"`: lo de detrás queda fuera del árbol de accesibilidad (Ark lo hace con `aria-hidden` en el resto de la página).
- El nombre es `Dialog.Title` (`aria-labelledby`) y la descripción, `Dialog.Description` (`aria-describedby`). Sin título, `aria-label`.
- Al abrir, el foco va al primer control del contenido o, si no hay, de las acciones; al cerrar, vuelve al botón que lo abrió.

**Atributos ARIA**

- `role="dialog"` o `role="alertdialog"`.
- `aria-modal`, `aria-labelledby` y `aria-describedby`.
- `aria-label` en cerrar.
- `aria-hidden="true"` en el icono del tipo: el título dice lo mismo con palabras.

## Código

### Uso

```
import { useState } from 'react'
import { DsModal, DsButton } from '@coppel/dsdd/componentes'

const [abierto, setAbierto] = useState(false)

<DsButton variant="secondary" onClick={() => setAbierto(true)}>Eliminar</DsButton>
<DsModal
  open={abierto}
  onClose={() => setAbierto(false)}
  size="sm"
  urgent
  title="¿Eliminar “Sala Oslo”?"
  description="Se quitará de tus salas y no podrás recuperarla."
  data-testid="rooms-remove-confirm"
  actions={<>
    <DsButton variant="secondary" onClick={() => setAbierto(false)}>Conservar</DsButton>
    <DsButton variant="danger" onClick={eliminar}>Sí, eliminar</DsButton>
  </>}
/>
```

### Con contenido y sin cerrar

Un proceso que no se puede interrumpir: sin `dismissible`, ni Escape ni el velo lo cierran, y solo se sale con una acción.

```
import { DsModal, DsButton } from '@coppel/dsdd/componentes'

<DsModal
  open={abierto}
  variant="warning"
  dismissible={false}
  title="Confirma tu dirección"
  description="El pedido se enviará a esta dirección."
  data-testid="checkout-address-confirm"
  actions={<DsButton variant="primary" onClick={confirmar}>Confirmar dirección</DsButton>}
>
  <ResumenDireccion />
</DsModal>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el Modal de Web y los de las apps |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.6.0 | 16/12/2026 | Beta | La descripción, en su token `modal.description.text`, más clara que el título (CDS-T76) |
| 0.7.0 | 19/12/2026 | Beta | El componente React del paquete, `DsModal` de `@coppel/dsdd/componentes` (CDS-T116 F5): sobre el Dialog de Chakra UI v3, cerrar es un `DsIconButton`, `open` controlado y no controlado, la capa junto al componente para heredar el tema, y entrada y salida sin keyframes propios |
