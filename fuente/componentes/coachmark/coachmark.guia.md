# Coachmark

## Definición

> **Borrador.** Propuesta de /dsdd del 15/11/2026, pendiente de revisar por Diseño y Desarrollo. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Coachmark es una tarjeta flotante anclada a un elemento de la pantalla que guía a quien la usa por una función nueva, paso a paso. No bloquea la pantalla ni requiere una decisión; se descarta cerrándolo o completando el recorrido.

A diferencia del Tooltip, que es pasivo y solo informa, el Coachmark contiene controles interactivos (cerrar, anterior, siguiente) y anuncia un número de pasos. A diferencia del Modal, no oscurece la pantalla ni obliga a tomar una decisión antes de seguir.

```ejemplo
top align-start description: Título del coachmark
```

## Casos de uso

Un recorrido de «Nuevos filtros de búsqueda» en Coppel.com que enseña en tres pasos dónde están los filtros, cómo se aplican y dónde se guardan. En las apps, una serie de dos pantallas que explica las notificaciones de pedido al entrar por primera vez. El recorrido se muestra una sola vez, en la primera visita o tras una actualización relevante.

## Cuándo usarlo

```ejemplo
top align-start description: Filtros avanzados
```

- Para enseñar una función nueva o compleja que no se descubre sola.
- Cuando el elemento que se enseña está visible en la pantalla en ese momento.
- En la primera visita o tras publicar una función que cambia el flujo habitual.
- Recorridos cortos: entre 3 y 5 pasos. Más pasos, mejor dividirlos en dos recorridos.

## Cuándo no usarlo

```ejemplo
top align-start: Error
```

- Para pedir una decisión o mostrar un aviso urgente: eso es un Modal.
- Para información puntual sobre un elemento sin pasos ni navegación: eso es un Tooltip.
- Sin anclar a un elemento de la pantalla: sin flecha no es un coachmark.
- Para funciones que la persona ya conoce o que no necesitan explicación.
- Con más de un coachmark visible a la vez.
- Para contenido que cambia con frecuencia: el recorrido se muestra una vez.

## Variantes y jerarquías

El Coachmark no tiene variantes de tipo. La única dimensión configurable es la posición de la flecha: `config.placement` (top, bottom, start, end) y `config.align` (start, center, end). Estas doce combinaciones determinan dónde aparece la tarjeta respecto al elemento señalado.

```ejemplo
top align-start: Arriba
bottom align-start: Abajo
start align-start: A la izquierda
end align-start: A la derecha
```

```ejemplo
top align-start: Arriba, al inicio
top: Arriba, en el centro
top align-end: Arriba, al final
```

| placement | Posición de la tarjeta | Flecha apunta a |
|---|---|---|
| `top` | Encima del elemento | Abajo |
| `bottom` | Debajo del elemento | Arriba |
| `start` | A la izquierda en LTR | Derecha |
| `end` | A la derecha en LTR | Izquierda |

## Anatomía

```ejemplo
top align-start description: Título del coachmark
```

1. **Contenedor** (`container`): la tarjeta, con `coachmark.bg.default`, el borde `coachmark.border.default` de `coachmark.border-width`, el radio `coachmark.radius`, el relleno `coachmark.padding` y la sombra `coachmark.shadow`, en la capa `coachmark.layer`. El ancho máximo es `coachmark.max-width`; el alto crece con el contenido. Cabecera, descripción y acciones se separan `coachmark.gap`.
2. **Flecha** (`arrow`): el triángulo que conecta la tarjeta con el elemento señalado. Mide `coachmark.arrow-size` de alto y el doble de base. Se pinta con `coachmark.arrow.fill` (igual que `coachmark.bg.default`) y `coachmark.arrow.border` (igual que `coachmark.border.default`) en los dos lados visibles. Su posición depende de `config.placement` y `config.align`.
3. **Contador** (`counter`): el texto «2 de 5», compuesto por el componente a partir de `bindings.currentStep` y `data.totalSteps`. Usa `coachmark.counter.typography` y `coachmark.counter.text`. Aparece siempre.
4. **Título** (`title`): `data.title`, con `coachmark.title.typography` y `coachmark.title.text`. Es el nombre accesible del coachmark.
5. **Cerrar** (`close`): arriba a la derecha, siempre visible. Descarta el recorrido completo. Es un IconButton `tertiary-neutral` `md`, con sus tokens (`icon-button.tertiary-neutral.*`). Su nombre accesible es `accessibility.closeLabel` (por defecto «Cerrar recorrido»).
6. **Descripción** (`description`): `data.description`, con `coachmark.description.typography` y `coachmark.description.text`. Solo se pinta si `data.description` tiene valor.
7. **Anterior** (`previous`): botón para retroceder. No aparece en el primer paso (`bindings.currentStep = 1`). Es un Button `secondary-neutral`, con sus tokens (`button.secondary-neutral.*`). Se separan `coachmark.actions-gap` del siguiente.
8. **Siguiente** (`next`): botón para avanzar o cerrar. En el último paso su etiqueta cambia a «Entendido» y al pulsarlo se emite `onOpenChange(false)`. Es un Button `primary`, con sus tokens (`button.primary.*`).

**Otros tokens del componente.** Movimiento: `coachmark.transition-easing-enter`. Medidas: `coachmark.header-gap`. Qué pinta cada uno lo dice su descripción en `coachmark.tokens.json`.

## Estados

| Estado | Qué pasa |
|---|---|
| Paso 1 | `bindings.currentStep = 1`: anterior no aparece; siguiente muestra «Siguiente». |
| Paso intermedio | `1 < bindings.currentStep < data.totalSteps`: anterior y siguiente visibles. |
| Último paso | `bindings.currentStep = data.totalSteps`: anterior visible; siguiente muestra «Entendido». |
| Hover en cerrar | El del IconButton tertiary-neutral, `icon-button.tertiary-neutral.bg.hover`. |
| Hover en anterior | Los del Button `secondary-neutral`: `button.secondary-neutral.bg.hover`, `button.secondary-neutral.text.hover` y `button.secondary-neutral.border.hover`. |
| Hover en siguiente | Los del Button `primary`: `button.primary.bg.hover` y `button.primary.text.hover`. |
| Pulsado | Estados `.active` de cada botón, respectivamente. |
| Foco de teclado | Anillo de foco con el `focus-ring` de cada botón y `focus.width` y `focus.offset`. |
| Cerrado | La tarjeta desaparece con `coachmark.transition-duration` y `coachmark.transition-easing-exit`. |

Con movimiento reducido del sistema, la tarjeta aparece sin animación de entrada ni salida.

## Accesibilidad

- **Rol:** `dialog`. No usa `alertdialog` porque el coachmark no pide respuesta urgente. Se anuncia al abrir.
- **Nombre:** el título (`data.title`). Si no hay, `accessibility.label`; una restricción del contrato lo exige.
- **Foco al abrir:** al botón principal, «Siguiente» o «Entendido» en el último paso; nunca a cerrar, para que un Intro por inercia no termine el recorrido. Al entrar el foco, el diálogo se anuncia con su título y su descripción.
- **Foco atrapado:** Tab y Mayús+Tab recorren solo los controles de la tarjeta (cerrar, anterior, siguiente).
- **Foco al cerrar:** vuelve al elemento que lo abrió.
- **Escape** cierra el coachmark (equivale a pulsar cerrar).
- **Contador:** el lector de pantalla anuncia `accessibility.stepLabel` al abrir cada paso. Si no se proporciona, el componente genera «Paso 2 de 5» a partir de `bindings.currentStep` y `data.totalSteps`.
- **Cerrar** solo lleva icono: su nombre accesible es `accessibility.closeLabel`.
- **Contraste**, medido sobre `coachmark.bg.default` (`surface.raised`):

| Pareja | Coppel Light | Coppel Dark | Mínimo |
|---|---|---|---|
| Título (`text.heading.default`) | 16,65:1 | 10,58:1 | 4,5:1 |
| Descripción (`text.body.secondary`) | 8,86:1 | 6,62:1 | 4,5:1 |
| Contador (`text.body.secondary`) | 8,86:1 | 6,62:1 | 4,5:1 |
| Icono de cerrar (`icon.default`) | 16,65:1 | 10,58:1 | 3:1 |
| «Anterior» texto (`action.neutral.text.default`; su fondo es transparente) | 8,86:1 | 8,20:1 | 4,5:1 |
| «Anterior» borde (`action.neutral.border.default`) | 3,36:1 | 4,04:1 | 3:1 |
| «Siguiente» texto sobre `action.primary.bg.default` | 7,01:1 | 4,81:1 | 4,5:1 |
| Borde del contenedor (`field.border.strong`) contra la página (`surface.background.subtle`) | 4,15:1 | 5,18:1 | 3:1 |
| Fondo de la tarjeta contra la página, sin borde | 1,28:1 | 1,28:1 | — |

- Medido el 15/11/2026 con la fórmula de WCAG 2.2 sobre los valores de la fuente v2.13.0. No se ha probado con lector de pantalla: esta guía no certifica el componente.

## Decisiones

- 15/11/2026 · **Foco al abrir, en el botón principal** (fuente `v2.20.3`). La guía decía «cerrar o siguiente» y la implementación de Web, «cerrar». Se unifica en «Siguiente» (o «Entendido» en el último paso): es lo que se hace en un recorrido, y con el foco en cerrar un Intro por inercia lo terminaría. El diálogo se anuncia con su título y su descripción al entrar el foco.
- 15/11/2026 · **Separado del Tooltip.** El Tooltip es pasivo y sin controles. El Coachmark tiene botones de navegación y anuncia un rol `dialog`. Spectrum (Adobe), Coinbase CDS y Abyss los separan; Material 3 llama «rich tooltip» a un componente similar pero sin pasos, lo que lo convierte en un antipatrón para recorridos. PMI Catalyst y Fluent («teaching popover») coinciden en la separación.
- 15/11/2026 · **`role="dialog"`, no `role="tooltip"`.** La presencia de controles interactivos (cerrar, anterior, siguiente) exige `dialog`; `tooltip` solo admite contenido pasivo (WAI-ARIA 1.2).
- 15/11/2026 · **Sin `config.dismissible`.** El coachmark es siempre descartable: no tiene sentido obligar a completar un recorrido informativo. El botón `close` es parte de la anatomía requerida.
- 15/11/2026 · **`bindings.currentStep`, no `state.currentStep`.** El paso lo cambia la persona pulsando anterior o siguiente: es un valor reactivo que va en `bindings`, como `open`. Ponerlo en `state` violaría la regla 1 del contrato (un valor que cambia la persona va en `bindings`). Precedente: el Stepper usa `state.currentStep` porque «lo declara quien lleva el proceso, nunca la persona»; el Coachmark es distinto porque la persona avanza y retrocede directamente.
- 15/11/2026 · **`data.totalSteps` sin `part`.** El número total no se pinta directamente en ninguna parte: lo usa el componente para componer el contador y decidir la etiqueta del último paso. Va en `data` antes que los textos con `part`, como exige C-ORDEN.
- 15/11/2026 · **Sin spotlight ni velo.** YAGNI: añadir un velo semitransparente recortado sobre el elemento señalado requiere una implementación compleja (clip-path o dos capas) y bloquearía la interacción con el resto de la pantalla, contradiciendo el principio de no-bloqueo del Coachmark. Si se necesita en el futuro, va como `config.spotlight`.
- 15/11/2026 · **Mismo API de flecha que el Tooltip** (`config.placement` + `config.align`). Doce combinaciones; sin `showArrow` porque la flecha es obligatoria (sin ella el coachmark no se entiende).
- 15/11/2026 · **«Anterior» y «Siguiente» componen Button neutral y Button primary** sin copiar sus tokens: `coachmark.previous.*` y `coachmark.next.*` apuntan a los mismos semánticos (`action.neutral.*` y `action.primary.*`). Así los botones reflejan el sistema sin crear dependencia de que Button esté publicado antes que el Coachmark.
- 15/11/2026 · **Borde `field.border.strong` en los dos temas.** La tarjeta (`surface.raised`) da 1,28:1 contra el fondo de página (`surface.background.subtle`) en Coppel Light y en Coppel Dark, y el Coachmark no lleva velo: el borde es lo único que lo separa de la página. Con `border.default` daba 2,62:1 en Light, por debajo del 3:1 de WCAG 2.2 para componentes (el 3,36:1 que se escribió antes era contra la propia tarjeta). Con `field.border.strong` da **4,15:1 en Light y 5,18:1 en Dark**, medido contra `surface.background.subtle`. Es el mismo criterio que la Card `outline`. El Modal usa `border.default` porque lleva velo detrás. La flecha toma el mismo color (`coachmark.arrow.border`).
- 15/11/2026 · **`coachmark.max-width` apunta a `size.message.min-width` (288 px).** No existe `space.320` en los primitivos. Se propone crear `size.coachmark.max-width → {space.320}` (y por tanto el primitivo `space.320`). Mientras tanto, 288 px es el rol de anchura compacta más cercano. La propuesta completa está en `openQuestions`.
- 15/11/2026 · **Plataformas: web y Android en `beta`; iOS en `planned`.** Coppel.com y las apps Android tienen casos de uso confirmados. iOS 17+ ofrece `TipKit.popoverTip` como solución nativa; si el mínimo de las apps es anterior a iOS 17, se necesita una implementación UIKit propia. Se deja en `planned` hasta confirmar la versión mínima.
- 17/11/2026 · **El componente no recuerda el recorrido.** Si ya se completó lo guarda quien lo usa, que decide si lo vuelve a enseñar: el Coachmark no sabe de la persona ni de sus otras sesiones.
- 17/11/2026 · **Se admite un recorrido de un paso.** Sin anterior, y el siguiente dice «Entendido» desde el principio.
- 17/11/2026 · **`coachmark.max-width` se queda en 288 px.** Sigue en `size.message.min-width`: cabe en el teléfono más estrecho, 360 dp menos dos márgenes de 16, y no hace falta un primitivo nuevo.
- 17/11/2026 · **Sin tokens propios en cerrar, anterior y siguiente** (fuente v6.0.0, CDS-T41). Se pintan con los del componente que componen (regla 31): ningún archivo de Figma enlazaba los suyos, que repetían los mismos semánticos. Se borraron `coachmark.close.*`, `coachmark.previous.*` y `coachmark.next.*`.
- 16/12/2026 · **La descripción, en `text.body.secondary`** (CDS-T76, evaluación de Iván): con el color del título, los dos niveles se leían igual. Cambia el valor de `coachmark.description.text`, no su nombre.
- 16/12/2026 · **Lo que son variantes solo en Figma** (CDS-T76). «Cerrado» (`open=false`) está para que el prototipo pueda cerrar la tarjeta: no es un aspecto que se elija. El último paso no es una variante: cambia la etiqueta del botón. Y el cursor y el pulsado de los botones son los del Button y el IconButton que lleva dentro: ningún componente repite las variantes de otro.
