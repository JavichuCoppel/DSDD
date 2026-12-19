---
# IMPLEMENTADO (19/12/2026). Lo propio de web; el contrato común está en coachmark.contrato.json y la guía en coachmark.guia.md.
component: coachmark
platform: web
technologies:
  chakra-ui:
    name: Chakra UI + Popover
    status: beta
    version: 0.4.0
    updated: 19/12/2026
    base: DsCoachmark de @coppel/dsdd/componentes, sobre el Popover de Chakra UI v3 sin modal (Root, Anchor, Positioner, Content, Title, Description y CloseTrigger) con una receta propia del DS, DsIconButton para cerrar y DsButton para anterior y siguiente
---

# Coachmark · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsCoachmark` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en la tarjeta (`Popover.Content`) |
| `data.totalSteps` | `totalSteps` |
| `data.title` | `title`, en `Popover.Title`: es el nombre accesible (`aria-labelledby`) |
| `data.description` | `description`, en `Popover.Description` (`aria-describedby`) |
| `bindings.open` | `open` (controlado) o `defaultOpen` (no controlado, `false` por defecto). Con `open`, Escape, cerrar y «Entendido» emiten `onOpenChange(false)` y el coachmark sigue abierto mientras `open` sea `true` |
| `bindings.currentStep` | `currentStep` (controlado) o `defaultCurrentStep` (no controlado, `1` por defecto). Con `currentStep`, anterior y siguiente emiten `onStepChange` y no lo cambian |
| `config.placement` | `placement`: `top`, `bottom`, `start` y `end`; `start` y `end` siguen el sentido de lectura |
| `config.align` | `align`: el sufijo `-start` o `-end` de la colocación de floating-ui (sin sufijo, `center`). El pico va al inicio, en el centro o al final del lado, a `coachmark.radius` del borde |
| `accessibility.label` | `aria-label`, en la tarjeta, solo si no hay `title` |
| `accessibility.stepLabel` | `stepLabel`: el texto de una región `aria-live="polite"` oculta a la vista; sin él, «Paso 2 de 5» |
| `accessibility.closeLabel` | `closeLabel`, el `aria-label` de cerrar («Cerrar recorrido» por defecto) |
| `events.onOpenChange` | `onOpenChange(abierto)`: `false` al cerrar con cerrar, Escape o «Entendido» en el último paso |
| `events.onStepChange` | `onStepChange(paso)`: el paso nuevo, al pulsar anterior o siguiente |

El hijo de `DsCoachmark` es el elemento señalado (`Popover.Anchor asChild`): un único elemento que acepta una `ref`. El coachmark no lo abre al pulsarlo: lo abre quien lleva el recorrido.

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `defaultOpen` | `boolean` | `false` | `bindings.open` sin controlar. |
| `defaultCurrentStep` | `number` | `1` | `bindings.currentStep` sin controlar. |
| `previousLabel` · `nextLabel` · `finishLabel` | `string` | «Anterior» · «Siguiente» · «Entendido» | Las etiquetas de los botones, para traducirlas. |
| `children` | `ReactElement` | — | El elemento señalado. |

- `Popover` de Chakra no gestiona pasos: `DsCoachmark` lleva `currentStep`, controlado o no, compone el contador («2 de 3») y cambia «Siguiente» por «Entendido» en el último paso.
- La flecha (`Popover.Arrow`) de Chakra no admite borde ni la alineación del contrato: el pico es un triángulo propio, colocado por el lado y la alineación que resuelve floating-ui (`data-side` y `data-placement`), como el del Tooltip. Lleva el borde con dos triángulos: uno con `coachmark.arrow.border` y, dentro, otro con `coachmark.arrow.fill` desplazado `coachmark.border-width` hacia la tarjeta, que tapa el borde de la tarjeta bajo su base.
- `role="dialog"` lo pone `Popover.Content`; `aria-modal="false"`, `DsCoachmark`.

## Área táctil y texto

- Cerrar es un `DsIconButton` `tertiary-neutral` `md`, con sus tokens (`icon-button.size.md.*`): su área de pulsación, 40 × 40 px, supera los 24 de WCAG 2.5.8. No lleva el Tooltip del IconButton.
- Anterior es un `DsButton` `secondary-neutral` `md`, del alto de `button.size.md.height`: su área de pulsación, 40 px de alto y el ancho de su etiqueta, supera los 24 de WCAG 2.5.8.
- Siguiente es un `DsButton` `primary` `md`, como Anterior: su área de pulsación, 40 px de alto y el ancho de su etiqueta.
- El texto escala con la preferencia del sistema (`rem`); sin unidades fijas en `px` para el `font-size`.

## Temas

Coppel Dark se activa con la clase `dark` en un antepasado, como en el resto del paquete. La capa va junto al elemento señalado, no al final de `body`, así que la hereda y los tokens del coachmark cambian solos.

## Reglas de la plataforma

- La capa es `Popover.Positioner`, con `position: fixed` (`strategy: 'fixed'` de floating-ui) y el `z-index` de `coachmark.layer`, junto al elemento señalado: un `overflow` de un antepasado no la recorta.
- El anclaje es floating-ui, el de Chakra v3: si el elemento señalado está cerca del borde, da la vuelta (`flip`): `config.placement` describe la preferencia, no la posición forzada.
- Sin token de separación con el elemento: la punta del pico lo toca, y el hueco entre la tarjeta y el elemento es `coachmark.arrow-size`.
- En pantallas estrechas el coachmark ocupa como mucho el ancho de la ventana menos `coachmark.padding` a cada lado.
- Aparece y se va con un fundido de `coachmark.transition-duration`, con `coachmark.transition-easing-enter` al entrar y `coachmark.transition-easing-exit` al salir, sin keyframes propios: una transición que también lleva `display` y arranca de `@starting-style`. Con `prefers-reduced-motion`, sin animación de entrada ni salida.
- Con colores forzados del sistema (`forced-colors`), la sombra desaparece y el borde lo pinta el sistema.

## Accesibilidad

- `Popover.Content` lleva `role="dialog"` y `aria-modal="false"`: el contenido de detrás sigue siendo accesible y se puede usar.
- El foco va a siguiente («Siguiente», o «Entendido» en el último paso) al abrir; nunca a cerrar. Si al cambiar de paso desaparece el control con el foco (anterior, al volver al primero), pasa a siguiente.
- `aria-labelledby` apunta al título; `aria-describedby`, a la descripción si existe. Sin título, `aria-label`.
- El foco queda atrapado dentro de la tarjeta: Tab desde el último control vuelve al primero, y Mayús+Tab desde el primero, al último. Lo hace `DsCoachmark`, porque el Popover sin modal no atrapa el foco.
- Escape cierra y emite `onOpenChange(false)`. Al cerrar, el foco vuelve al elemento que lo tenía al abrirse (el que lanzó el recorrido).
- El paso se anuncia en una región `aria-live="polite"` oculta a la vista, con `accessibility.stepLabel` o «Paso 2 de 3»; el contador visible lleva `aria-hidden` para no leerse dos veces.

## Código

### Uso

```
import { useState } from 'react'
import { DsCoachmark, DsButton } from '@coppel/dsdd/componentes'

const [abierto, setAbierto] = useState(true)
const [paso, setPaso] = useState(1)

<DsCoachmark
  open={abierto}
  onOpenChange={setAbierto}
  currentStep={paso}
  onStepChange={setPaso}
  totalSteps={3}
  title="Filtros avanzados"
  description="Desde aquí filtras por talla, color y precio."
  placement="top"
  align="start"
  data-testid="plp-tour-filters"
>
  <DsButton variant="secondary">Filtros</DsButton>
</DsCoachmark>
```

### Sin controlar el paso

`DsCoachmark` lleva el paso y avisa de cada cambio con `onStepChange`; `onOpenChange(false)` llega al cerrar o al pulsar «Entendido».

```
import { DsCoachmark, DsIconButton } from '@coppel/dsdd/componentes'

<DsCoachmark
  defaultOpen
  totalSteps={2}
  title="Tu carrito"
  placement="bottom"
  align="end"
  onStepChange={registrarPaso}
  onOpenChange={(abierto) => { if (!abierto) marcarRecorridoVisto() }}
  data-testid="header-tour-cart"
>
  <DsIconButton aria-label="Carrito">{iconoCarrito}</DsIconButton>
</DsCoachmark>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Primera propuesta del componente |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.1 | 16/12/2026 | Beta | La descripción, más clara que el título (CDS-T76) |
| 0.4.0 | 19/12/2026 | Beta | El componente React del paquete, `DsCoachmark` de `@coppel/dsdd/componentes` (CDS-T116 F5): sobre el Popover de Chakra UI v3 sin modal, el pico propio con borde, la trampa del foco y su vuelta, `open` y `currentStep` controlados y no controlados, y la capa junto al elemento señalado para heredar el tema |
