---
# IMPLEMENTADO (15/12/2026). Lo propio de web; el contrato común está en toast.contrato.json y la guía en toast.guia.md.
component: toast
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.5.0
    updated: 15/12/2026
    base: DsToast y DsToastRegion de @coppel/dsdd/componentes, sobre Toaster, Toast y createToaster de Chakra UI v3 con receta propia del DS
---

# Toast · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsToast` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en `Toast.Root` |
| `data.title` | `title`, que pinta `Toast.Title` |
| `data.message` | `message`, que pinta `Toast.Description` |
| `data.actionLabel` | `actionLabel`: pinta la acción, un `DsButton` `secondary-inverse` `sm` |
| `bindings.open` | `open`, controlado; sin él, `defaultOpen` (solo en web, `true` por defecto) y el componente lo guarda |
| `config.variant` | `variant`: `info`, `success`, `error` o `warning` (receta del DS) |
| `config.persistent` | `persistent`: el aviso se crea con `duration: Infinity` |
| `config.showIcon` | `showIcon` |
| `config.dismissible` | `dismissible`: pinta cerrar, un `DsIconButton` `tertiary-inverse` `sm` |
| `accessibility.closeLabel` | `closeLabel`, el `aria-label` de cerrar (por defecto «Cerrar») |
| `events.onClose` | `onClose`: lo emite el componente al cerrarse por sí mismo (cerrar, la acción, su tiempo o Escape), no cuando `open` pasa a `false` desde fuera |
| `events.onActionPress` | `onActionPress`: se emite al pulsar la acción, antes de cerrarse y de `onClose` |
| Solo en web | `duration`: milisegundos en pantalla sin `persistent`. Sin ella, la duración por defecto del toaster |

## Solo en esta plataforma

- **`DsToast` es declarativo** (el contrato tiene `open`): se escribe donde está la lógica que lo abre y se pinta en la región de avisos, `DsToastRegion`. Por dentro crea y cierra avisos en el toaster de Chakra (`createToaster`): la cola, el tiempo, la pausa y Escape son suyos.
- **La región de avisos es una por página**: `<DsToastRegion />`, dentro del elemento que lleva el tema (la clase `dark` llega así al aviso) y al final de la página, para que el orden de Tab llegue a ella después del contenido. Sin región, `DsToast` avisa en la consola y no se ve. No va dentro de `DsProvider`: por encima del elemento del tema, el aviso no recibiría Coppel Dark.
- **Arriba a la derecha** (`placement: 'top-end'`, que sigue el sentido de lectura), a `toast.edge-offset` de los bordes, y **uno a la vez** (`max: 1`): los demás esperan en cola, por orden de llegada, y entran al cerrarse el anterior. La separación bajo una cabecera fija la pone el producto.
- En una pantalla estrecha (por debajo del punto `sm` del tema), la región ocupa el ancho de la pantalla menos `toast.edge-offset` a cada lado.
- Alt+T lleva el foco a la región (la tecla del toaster de Chakra).
- **Con `open` controlado**, al acabar su tiempo o al cerrarse (cerrar, la acción o Escape) el aviso se va y emite `onClose`, y quien lo usa pone `open` a `false`. Si lo deja en `true`, el aviso no reaparece: vive en el toaster, que no lo vuelve a pintar, y crearlo otra vez lo haría reaparecer sin fin si `onClose` no se atiende. Para mostrarlo de nuevo, `open` pasa a `false` y otra vez a `true`.
- **El tiempo en pantalla** no tiene token (`toast.guia.md`, Decisiones del 14/11/2026): sin `persistent`, es la duración por defecto del toaster de Chakra, que la toma de `@zag-js/toast` (`defaultTimeouts`). En la versión que usa el paquete (Chakra UI 3.38.0, `@zag-js/toast` 1.47.0) es de **5 segundos**, la de `info`, `error` y `warning` y la de por defecto. `DsToast` crea todos los avisos con el tipo por defecto de zag y lleva la variante del DS aparte: así los cuatro tipos duran esos 5 segundos y `success` no se queda en los 2 que le da zag, que no es el tiempo largo que pide la guía. El tiempo se detiene con el cursor encima de la región o con el foco dentro, y con la pestaña oculta (`pauseOnPageIdle`). La prop `duration` (solo en web) lo cambia para un caso concreto.

## Área táctil y texto

- La acción es un Button secondary-inverse `sm`: su área de pulsación es el propio botón, de `button.size.sm.height` de alto, por encima de 24 × 24 px.
- Cerrar es un IconButton tertiary-inverse `sm`: su área de pulsación es el propio botón, de `icon-button.size.sm.height` de lado, y su icono mide el del IconButton `sm`, `icon-button.size.sm.icon-size`.
- El mensaje crece hacia abajo si aumenta el tamaño de letra del navegador.
- El bloque de textos baja `toast.content-offset` para alinear su primera línea con el icono.

## Reglas de la plataforma

- Los colores y las medidas salen de los tokens `toast.*` (receta `dsddToast`): nunca un color suelto en el componente. La acción y cerrar llevan los de su componente, sin tokens propios (regla 31).
- **Las dos restricciones del contrato se avisan en la consola y se aplican**: con `actionLabel`, el aviso es persistente aunque `persistent` sea `false` (WCAG 2.2.1); persistente sin acción y sin `dismissible`, se pinta cerrar.
- `zIndex` de la región, `toast.layer`: Chakra la fija en línea con el máximo posible, y `DsToastRegion` lo sustituye.
- Entra y sale con un fundido de opacidad de `toast.transition-duration` y `toast.transition-easing`. Con «reducir movimiento» (`prefers-reduced-motion: reduce`), sin transición.
- El icono de cada variante sale de la biblioteca del DSDD (`info`, `check-mark`, `alert-info` y `alert-warning`, que en el paquete son `<Icono>` `info`, `checkmark`, `error` y `aviso`), no de Chakra.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `status`, con `aria-live="polite"`. En la variante `error`, `role="alert"` y `aria-live="assertive"` sobre `Toast.Root`. La región es un `role="region"` con `aria-live="polite"`, que existe antes de que llegue el aviso.

**Interacción con teclado**

- El foco no se mueve al aparecer.
- Tab llega al aviso (`Toast.Root`, con `tabIndex` 0 de Chakra), a la acción y a cerrar, en su orden en la página. Alt+T lleva el foco a la región.
- Enter activa la acción. Enter o Espacio activan cerrar. Escape cierra el toast con el foco dentro.

**Lector de pantalla**

- El mensaje se lee al aparecer, con el título delante si lo hay, sin interrumpir lo que esté leyendo; `error`, con prioridad.
- Cerrar se anuncia con `accessibility.closeLabel`.
- El icono del tipo es decorativo (`aria-hidden`): el mensaje ya lo dice.

**Atributos ARIA**

- `role="status"` y `aria-live="polite"`, o `role="alert"` y `aria-live="assertive"` en `error`.
- `aria-label` en cerrar, con `closeLabel`.

## Código

### La región, una vez por página

```
import { DsProvider, DsToastRegion } from '@coppel/dsdd/componentes'

<DsProvider>
  <div className={tema}>        {/* el elemento que lleva la clase light o dark */}
    <App />
    <DsToastRegion />
  </div>
</DsProvider>
```

### Uso

```
import { DsToast, DsButton } from '@coppel/dsdd/componentes'

const [agregado, setAgregado] = useState(false)

<DsButton onClick={() => { agregar(); setAgregado(true) }}>Agregar al carrito</DsButton>
<DsToast open={agregado} onClose={() => setAgregado(false)} variant="success"
  message="Agregaste el producto a tu carrito" />

// Con acción: es persistente
<DsToast open={eliminado} onClose={() => setEliminado(false)} variant="success" persistent
  message="Eliminaste el producto de tu carrito" actionLabel="Deshacer" onActionPress={deshacer} />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario del Toast v2.0.0 de Figma |
| 0.2.0 | 16/11/2026 | Beta | Cerrar es un IconButton y la acción un Button secondary (regla 31) |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 15/12/2026 | Beta | El componente React del paquete, `DsToast` con su región `DsToastRegion` (CDS-T116 F5, T4): declarativo sobre el toaster de Chakra, uno a la vez, la duración por defecto de la plataforma igual en los cuatro tipos, `error` anunciado con prioridad, la acción y cerrar con `DsButton` y `DsIconButton`, y las restricciones del contrato aplicadas |
| 0.5.0 | 15/12/2026 | Beta | Superficie invertida, con la acción en `secondary-inverse` y cerrar en `tertiary-inverse` (CDS-T76) |
