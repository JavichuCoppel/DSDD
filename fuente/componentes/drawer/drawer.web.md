---
# IMPLEMENTADO (19/12/2026). Lo propio de web; el contrato común está en drawer.contrato.json y la guía en drawer.guia.md.
component: drawer
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.0
    updated: 19/12/2026
    base: DsDrawer de @coppel/dsdd/componentes, sobre el Drawer de Chakra UI v3 (el Dialog de Ark; Root, Backdrop, Positioner, Content, Title y CloseTrigger) con una receta propia del DS, DsIconButton para cerrar y los DsButton de quien lo usa en las acciones
---

# Drawer · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsDrawer` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en el panel (`Drawer.Content`) |
| `data.title` | `title`, en `Drawer.Title` (un `h2`): es el nombre accesible (`aria-labelledby`) |
| `bindings.open` | `open` (controlado) o `defaultOpen` (no controlado, `false` por defecto). Con `open`, Escape, cerrar, el velo y el arrastre emiten `onClose` y el panel sigue abierto mientras `open` sea `true` |
| `config.dismissible` | `dismissible`: pinta cerrar y el asa, pasa `closeOnEscape` y `closeOnInteractOutside` al `Drawer.Root` y deja arrastrar la hoja |
| `accessibility.label` | `aria-label`, en el panel, solo si no hay `title` |
| `accessibility.closeLabel` | `closeLabel`, el `aria-label` de cerrar («Cerrar» por defecto) |
| `events.onClose` | `onClose()`, cuando la persona lo cierra sin una acción: cerrar, Escape, el velo o el arrastre. Resuelto: es el `onOpenChange` de Ark con `open: false`, más el arrastre, que lo emite `DsDrawer` |

El contenido (`content`) son los hijos de `DsDrawer` y las acciones (`actions`), la prop `actions`: los `DsButton` `lg` que pone quien lo usa, que lo cierran con su propio `onClick`.

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `defaultOpen` | `boolean` | `false` | `bindings.open` sin controlar. |
| `actions` | `ReactNode` | — | Los `DsButton` de la decisión, al pie y siempre a la vista; el `primary`, el primero. |
| `initialFocusEl` | `() => HTMLElement` | El título | Elige adónde va el foco al abrir. Sin título, va al primer control del contenido o de las acciones. En las apps lo decide el lector de pantalla. |
| `finalFocusEl` | `() => HTMLElement` | El que lo abrió | Adónde vuelve el foco si el que lo abrió ya no existe. |
| `preventScroll` | `boolean` | `true` | La página de detrás no se desplaza mientras el panel está abierto. |

## Variantes

No tiene. La forma sale del ancho de la ventana, con el punto de corte `breakpoint.md` de la rejilla:

| Ancho de la ventana | Forma | `DsDrawer` |
|---|---|---|
| Desde `breakpoint.md` | Panel lateral pegado al borde del final (el derecho, de izquierda a derecha), a todo el alto | La receta, con el `md` del tema |
| Por debajo de `breakpoint.md` | Hoja inferior, a todo el ancho hasta `drawer.width` y centrada | La receta, sin punto de corte |

Resuelto: el `placement` de Chakra no se usa. El sistema parte de `defaultBaseConfig`, sin la receta del Drawer de Chakra, así que las dos formas las pone la receta del DS con media queries en `breakpoint.md` (el `md` del tema de Chakra sale de ese token). No hay `useBreakpointValue` ni punto de corte en JavaScript. Al cruzar el punto de corte con el panel abierto, cambia de forma sin cerrarse y sin volver a montar el contenido: es el mismo nodo con otro estilo.

## Área táctil y texto

- Cerrar es un `DsIconButton` `tertiary-neutral` `md`: su área de pulsación, 40 × 40 px, supera los 24 de WCAG 2.5.8. No lleva el Tooltip del IconButton.
- Los Button de las acciones tienen su propia área, la del Button `lg`.
- El velo responde en toda su superficie, fuera del panel.
- El asa no se pulsa: el arrastre empieza en toda la zona del asa y la cabecera de la hoja inferior, no solo en la barra, y no en cerrar.
- El texto crece con el tamaño de letra del navegador; el panel crece en alto hasta su tope y solo el cuerpo se desplaza.

## Reglas de la plataforma

- Los colores, el radio y la sombra salen de la receta del DS, que lee los tokens `drawer.*`; nunca un valor suelto. Cerrar y las acciones son `DsIconButton` y `DsButton` (regla 31): sin tokens propios.
- La capa va en un `Portal` cuyo contenedor está junto al componente, no al final de `body`: así hereda la clase `dark` del tema. Es `position: fixed`; `Drawer.Backdrop` lleva `drawer.scrim.bg` y el `z-index` de `drawer.scrim.layer`, y `Drawer.Positioner`, el de `drawer.layer`. Un antepasado con `transform`, `filter` o `contain` encerraría la capa en su caja: el Drawer no se pone dentro de uno.
- **Panel lateral** (desde `breakpoint.md`): el panel mide `drawer.width` de ancho, con un máximo del ancho de la ventana menos `drawer.margin`, y todo el alto de la ventana (`100dvh`). Lleva `drawer.radius` en las esquinas del inicio (`border-start-start-radius` y `border-end-start-radius`) y `drawer.side.padding`.
- **Hoja inferior** (por debajo de `breakpoint.md`): el panel ocupa el ancho de la ventana hasta `drawer.width`, centrado; su alto es el del contenido, con un máximo del alto de la ventana menos `drawer.margin`. Lleva `drawer.radius` en las esquinas de arriba, `drawer.bottom.padding-top` (sin `config.dismissible` no hay asa y es `drawer.bottom.padding-top-without-handle`), `drawer.bottom.padding-horizontal` y `drawer.bottom.padding-bottom`, más `env(safe-area-inset-bottom)` en un teléfono con barra de inicio.
- El asa y la cabecera no se desplazan, ni las acciones; solo el cuerpo (`overflow-y: auto`).
- Las acciones van al pie, en columna, a todo el ancho y con el `primary` (el primero) arriba, en las dos formas.
- El panel lleva el borde `drawer.border` de `drawer.border-width`: en Coppel Dark es lo que separa el panel del velo.
- La entrada y la salida desplazan el panel desde su borde, con `drawer.transition-duration` y las curvas `drawer.transition-easing-enter` y `drawer.transition-easing-exit`, y el velo funde. Sin keyframes propios: transiciones que también llevan `display` y arrancan de `@starting-style`. Con `prefers-reduced-motion`, solo aparece y desaparece, sin desplazarse.
- El arrastre de la hoja inferior, con `config.dismissible`: resuelto, Chakra v3 no lo trae y lo pone `DsDrawer` con eventos de puntero sobre el asa y la cabecera. La hoja sigue al puntero hacia abajo, sin transición; hacia arriba no crece. Al soltar, pasada la mitad del alto, o con un gesto rápido (más de medio píxel por milisegundo en el último tramo; no hay token de movimiento para esto), cierra; si no, vuelve a su sitio. Solo arrastra si el asa se ve: en el panel lateral no se pinta y no se arrastra.
- Con colores forzados del sistema (`forced-colors`), la sombra desaparece y el borde lo pinta el sistema.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `dialog`

**Interacción con teclado**

- Tab y Shift+Tab recorren solo lo que hay dentro y dan la vuelta.
- Escape cierra si `config.dismissible` está activo.
- Enter o Espacio activan el botón con el foco.

**Lector de pantalla**

- `aria-modal="true"`: lo de detrás queda fuera del árbol de accesibilidad (Ark lo hace con `aria-hidden` en el resto de la página).
- El nombre es `Drawer.Title` (`aria-labelledby`), que es un encabezado de nivel 2. Sin título, `aria-label`.
- Al abrir, el foco va al título (`tabIndex={-1}`); al cerrar, vuelve al botón que lo abrió.
- El asa lleva `aria-hidden="true"`: no es un control.

**Atributos ARIA**

- `role="dialog"`, `aria-modal` y `aria-labelledby`.
- `aria-label` en cerrar.

## Código

### Uso

```
import { useState } from 'react'
import { DsDrawer, DsButton } from '@coppel/dsdd/componentes'

const [abierto, setAbierto] = useState(false)

<DsButton variant="secondary" onClick={() => setAbierto(true)}>Filtrar</DsButton>
<DsDrawer
  open={abierto}
  onClose={() => setAbierto(false)}
  title="Filtrar"
  data-testid="plp-filters-drawer"
  actions={<>
    <DsButton variant="primary" size="lg" onClick={aplicar}>Ver 24 resultados</DsButton>
    <DsButton variant="secondary" size="lg" onClick={limpiar}>Limpiar filtros</DsButton>
  </>}
>
  <Filtros />
</DsDrawer>
```

### Sin controlar

Abierto al cargar y cerrado por la propia persona: `DsDrawer` guarda el valor y avisa con `onClose`.

```
import { DsDrawer, DsButton } from '@coppel/dsdd/componentes'

<DsDrawer
  defaultOpen
  title="Agregado al carrito"
  onClose={registrarCierre}
  data-testid="pdp-added-drawer"
  actions={<DsButton variant="primary" size="lg" onClick={irAlCarrito}>Ir al carrito</DsButton>}
>
  <ResumenProducto />
</DsDrawer>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 25/11/2026 | Beta | Primera versión, desde el Drawer de Web (versiones 1.0, 2.0 y 3.0 de producción) |
| 0.2.0 | 16/12/2026 | Beta | La hoja inferior sin asa, con `drawer.bottom.padding-top-without-handle` arriba (CDS-T76) |
| 0.3.0 | 19/12/2026 | Beta | El componente React del paquete, `DsDrawer` de `@coppel/dsdd/componentes` (CDS-T116 F5): sobre el Drawer de Chakra UI v3, las dos formas con media queries en `breakpoint.md`, el arrastre de la hoja inferior propio, cerrar es un `DsIconButton` y `open` controlado y no controlado |
