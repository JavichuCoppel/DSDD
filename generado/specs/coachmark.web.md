# Coachmark · Web

**Versión del contrato:** 0.3.1 · **Categoría:** containers · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI + Popover

## Propósito y alcance

Tarjeta flotante anclada a un elemento de la pantalla que guía a quien lo usa por una función nueva, paso a paso. No bloquea la pantalla ni requiere una decisión; se cierra cuando se completa el recorrido o se descarta.

> **Borrador.** Propuesta de /dsdd del 15/11/2026, pendiente de revisar por Diseño y Desarrollo. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Coachmark es una tarjeta flotante anclada a un elemento de la pantalla que guía a quien la usa por una función nueva, paso a paso. No bloquea la pantalla ni requiere una decisión; se descarta cerrándolo o completando el recorrido.

A diferencia del Tooltip, que es pasivo y solo informa, el Coachmark contiene controles interactivos (cerrar, anterior, siguiente) y anuncia un número de pasos. A diferencia del Modal, no oscurece la pantalla ni obliga a tomar una decisión antes de seguir.

```ejemplo
top align-start description: Título del coachmark
```

Esta spec se genera desde `componentes/coachmark/coachmark.contrato.json`, `componentes/coachmark/coachmark.guia.md`, `componentes/coachmark/coachmark.web.md`, `tokens/componentes/coachmark.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

Un recorrido de «Nuevos filtros de búsqueda» en Coppel.com que enseña en tres pasos dónde están los filtros, cómo se aplican y dónde se guardan. En las apps, una serie de dos pantallas que explica las notificaciones de pedido al entrar por primera vez. El recorrido se muestra una sola vez, en la primera visita o tras una actualización relevante.

### Cuándo usarlo

```ejemplo
top align-start description: Filtros avanzados
```

- Para enseñar una función nueva o compleja que no se descubre sola.
- Cuando el elemento que se enseña está visible en la pantalla en ese momento.
- En la primera visita o tras publicar una función que cambia el flujo habitual.
- Recorridos cortos: entre 3 y 5 pasos. Más pasos, mejor dividirlos en dos recorridos.

### Cuándo no usarlo

```ejemplo
top align-start: Error
```

- Para pedir una decisión o mostrar un aviso urgente: eso es un Modal.
- Para información puntual sobre un elemento sin pasos ni navegación: eso es un Tooltip.
- Sin anclar a un elemento de la pantalla: sin flecha no es un coachmark.
- Para funciones que la persona ya conoce o que no necesitan explicación.
- Con más de un coachmark visible a la vez.
- Para contenido que cambia con frecuencia: el recorrido se muestra una vez.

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

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | La tarjeta del coachmark, posicionada sobre el elemento señalado. Lleva el fondo coachmark.bg.default, el borde coachmark.border.default de coachmark.border-width, el radio coachmark.radius, el relleno coachmark.padding y la sombra coachmark.shadow, en la capa coachmark.layer. Su ancho máximo es coachmark.max-width; el alto crece con el contenido. |
| `arrow` | indicator | Siempre | No | El triángulo que sale del contenedor y apunta al elemento señalado. Mide coachmark.arrow-size de alto y el doble de base. Su posición depende de config.placement y config.align. Se pinta con coachmark.arrow.fill y coachmark.arrow.border. |
| `counter` | text | Siempre | No | El indicador de paso, como «2 de 5». Lo compone el componente a partir de bindings.currentStep y data.totalSteps. Usa coachmark.counter.typography y coachmark.counter.text. |
| `title` | text | Siempre | No | El título del paso: data.title. Es el nombre accesible del coachmark. Usa coachmark.title.typography y coachmark.title.text. |
| `close` | control | Siempre | Sí | Botón de icono para descartar el recorrido completo, arriba a la derecha. Es un IconButton tertiary-neutral md, con sus tokens. |
| `description` | text | Con `data.description` | No | Texto de apoyo que explica qué hace la función señalada. Opcional. Usa coachmark.description.typography y coachmark.description.text. |
| `previous` | control | Con `bindings.currentStep` | Sí | Botón para retroceder al paso anterior. No aparece en el primer paso. Es un Button secondary-neutral, con sus tokens. |
| `next` | control | Siempre | Sí | Botón para avanzar al paso siguiente o cerrar el recorrido al llegar al último. En el último paso su etiqueta cambia a «Entendido». Es un Button primary, con sus tokens. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, cart-tour-step).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `totalSteps` | number | — | — | No | — | — | Número total de pasos del recorrido. Lo conoce quien monta el recorrido, no la persona. |
| `title` | string | — | — | No | `title` | — | Título del paso: nombre de la función que se enseña. Es el nombre accesible del coachmark. |
| `description` | string | — | — | No | `description` | — | Texto de apoyo que explica qué hace la función. Sin él, no se pinta la parte descripcion. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `open` | boolean | `false` | `onOpenChange` | — | Si el coachmark está visible. Lo abre quien gestiona el recorrido; la persona lo cierra con cerrar o con Escape. Su valor lo guarda quien usa el componente. |
| `currentStep` | number | `1` | `onStepChange` | — | Paso actual del recorrido (empieza en 1). La persona lo cambia pulsando anterior o siguiente; el componente lo comunica con onStepChange. Su valor lo guarda quien usa el componente. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `placement` | enum | `top` · `bottom` · `start` · `end` | `top` | No | `arrow` | — | Lado del elemento señalado en el que aparece el coachmark y desde el que sale la flecha. top: el coachmark está encima; bottom: debajo; start: a la izquierda en LTR; end: a la derecha en LTR. |
| `align` | enum | `start` · `center` · `end` | `start` | No | `arrow` | — | Alineación de la flecha respecto al lado del contenedor determinado por placement. start: cerca del inicio del lado; center: en el centro; end: cerca del final. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `close` | `hover` · `press` · `keyboard-focus` |
| `previous` | `hover` · `press` · `keyboard-focus` |
| `next` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `dialog` · teclado: `dismiss` · `navigate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | — | — | Nombre accesible del coachmark cuando no hay data.title. Con título, el nombre es el título. |
| `stepLabel` | string | — | — | No | `counter` | — | Texto que anuncia el lector de pantalla al pasar de paso, como «Paso 2 de 5». Si no se proporciona, el componente lo genera a partir de bindings.currentStep y data.totalSteps. |
| `closeLabel` | string | — | `Cerrar recorrido` | No | `close` | — | Nombre accesible del botón de cerrar, que solo lleva icono. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onOpenChange` | event · lleva `boolean` | — | — | No | — | — | Se emite cuando la persona cierra el coachmark sin completar el recorrido (cerrar, Escape). Es el aviso de cambio de bindings.open. Cuando se completa el último paso, se emite también. |
| `onStepChange` | event · lleva `number` | — | — | No | — | — | Se emite cuando la persona avanza (siguiente) o retrocede (anterior). El payload es el nuevo valor de bindings.currentStep. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `bindings.open` = `true` | al menos una de `data.title`, `accessibility.label` | error | Un coachmark abierto necesita nombre accesible: data.title o, si no tiene título, accessibility.label. |
| `bindings.open` = `true` | que esté `data.totalSteps` | error | Un coachmark abierto necesita data.totalSteps para componer el contador y saber en qué paso está. |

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

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `coachmark.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo de la tarjeta. Da 1,28:1 contra surface.background.subtle en Coppel Light y en Coppel Dark: la separa de la página el borde coachmark.border.default. |
| `coachmark.border.default` | color | `field.border.strong` | #6B6B6B | #8C8C8C | Borde de la tarjeta: sin velo, es lo único que la separa de la página. Contra surface.background.subtle da 4,15:1 en Coppel Light y 5,18:1 en Coppel Dark, por encima del 3:1 de WCAG 2.2 para componentes (border.default daba 2,62:1 en Light). El mismo criterio que la Card outline. |
| `coachmark.border-width` | dimension | `border-width.1` | 1px | 1px | Grosor del borde de la tarjeta. |
| `coachmark.shadow` | shadow | `elevation.mid` | 0px 4px 8px 0px #000000 · 30 % | 0px 4px 8px 0px #000000 · 30 % | Sombra de la tarjeta. Popover-level: más visible que un dropdown, menos que un modal. |
| `coachmark.radius` | dimension | `rounded.lg` | 16px | 16px | Radio de la tarjeta. |
| `coachmark.padding` | dimension | `spacing.16` | 16px | 16px | Relleno interior de la tarjeta. |
| `coachmark.gap` | dimension | `spacing.12` | 12px | 12px | Espacio entre la cabecera, la descripción y las acciones. |
| `coachmark.header-gap` | dimension | `spacing.8` | 8px | 8px | Espacio entre el contador, el título y el cerrar dentro de la cabecera. |
| `coachmark.actions-gap` | dimension | `spacing.12` | 12px | 12px | Espacio entre anterior y siguiente. |
| `coachmark.max-width` | dimension | `size.message.min-width` | 288px | 288px | Ancho máximo de la tarjeta. Reutiliza size.message.min-width (288 px) a la espera de que se apruebe size.coachmark.max-width a 320 px. |
| `coachmark.layer` | number | `layer.popover` | 1500 | 1500 | Capa del coachmark. Por encima de los dropdowns, por debajo de los modales. |
| `coachmark.arrow-size` | dimension | `spacing.8` | 8px | 8px | Alto de la flecha; su base mide el doble. El mismo que tooltip.arrow-size. |
| `coachmark.arrow.fill` | color | `surface.raised` | #FFFFFF | #2E2E2E | Relleno del triángulo de la flecha. Debe coincidir con coachmark.bg.default. |
| `coachmark.arrow.border` | color | `field.border.strong` | #6B6B6B | #8C8C8C | Color del borde visible de la flecha (los dos lados que salen de la tarjeta). Debe coincidir con coachmark.border.default. |
| `coachmark.counter.text` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | Color del contador de pasos «2 de 5». Secundario para no competir con el título. |
| `coachmark.counter.typography` | typography | `typography.body.sm` | Sharp Sans Disp No2 · 12px / 1.5 · 400 | Sharp Sans Disp No2 · 12px / 1.5 · 400 | Tipografía del contador. |
| `coachmark.title.text` | color | `text.heading.default` | #081754 | #E3E3E3 | Color del título del paso. |
| `coachmark.title.typography` | typography | `typography.subheader.2` | Sharp Sans Disp No2 · 18px / 1.3 · 600 | Sharp Sans Disp No2 · 18px / 1.3 · 600 | Tipografía del título. subheader.2 (semibold, 18 px en escritorio y 16 en móvil) equilibra jerarquía y compacidad en una tarjeta de 288 px. |
| `coachmark.description.text` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | Color del texto de apoyo: más claro que el título, para que se lean como dos niveles. |
| `coachmark.description.typography` | typography | `typography.body.md` | Sharp Sans Disp No2 · 14px / 1.5 · 400 | Sharp Sans Disp No2 · 14px / 1.5 · 400 | Tipografía del texto de apoyo. |
| `coachmark.transition-duration` | duration | `motion.duration.base` | 200ms | 200ms | Duración de la animación de entrada y salida. |
| `coachmark.transition-easing-enter` | cubicBezier | `motion.easing.enter` | cubic-bezier(0, 0, 0.58, 1) | cubic-bezier(0, 0, 0.58, 1) | Curva de aceleración al entrar. |
| `coachmark.transition-easing-exit` | cubicBezier | `motion.easing.exit` | cubic-bezier(0.42, 0, 1, 1) | cubic-bezier(0.42, 0, 1, 1) | Curva de aceleración al salir. |

## Contenido

Guía de voz: contenido/escritura.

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

### En Web

- `Popover.Content` lleva `role="dialog"` y `aria-modal="false"`: el contenido de detrás sigue siendo accesible y se puede usar.
- El foco va a siguiente («Siguiente», o «Entendido» en el último paso) al abrir; nunca a cerrar. Si al cambiar de paso desaparece el control con el foco (anterior, al volver al primero), pasa a siguiente.
- `aria-labelledby` apunta al título; `aria-describedby`, a la descripción si existe. Sin título, `aria-label`.
- El foco queda atrapado dentro de la tarjeta: Tab desde el último control vuelve al primero, y Mayús+Tab desde el primero, al último. Lo hace `DsCoachmark`, porque el Popover sin modal no atrapa el foco.
- Escape cierra y emite `onOpenChange(false)`. Al cerrar, el foco vuelve al elemento que lo tenía al abrirse (el que lanzó el recorrido).
- El paso se anuncia en una región `aria-live="polite"` oculta a la vista, con `accessibility.stepLabel` o «Paso 2 de 3»; el contador visible lleva `aria-hidden` para no leerse dos veces.

## Reglas: siempre y nunca

### Siempre

- Para enseñar una función nueva o compleja que no se descubre sola.
- Cuando el elemento que se enseña está visible en la pantalla en ese momento.
- En la primera visita o tras publicar una función que cambia el flujo habitual.
- Recorridos cortos: entre 3 y 5 pasos. Más pasos, mejor dividirlos en dos recorridos.

### Nunca

- Para pedir una decisión o mostrar un aviso urgente: eso es un Modal.
- Para información puntual sobre un elemento sin pasos ni navegación: eso es un Tooltip.
- Sin anclar a un elemento de la pantalla: sin flecha no es un coachmark.
- Para funciones que la persona ya conoce o que no necesitan explicación.
- Con más de un coachmark visible a la vez.
- Para contenido que cambia con frecuencia: el recorrido se muestra una vez.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI + Popover | beta | 0.4.0 | 19/12/2026 | DsCoachmark de @coppel/dsdd/componentes, sobre el Popover de Chakra UI v3 sin modal (Root, Anchor, Positioner, Content, Title, Description y CloseTrigger) con una receta propia del DS, DsIconButton para cerrar y DsButton para anterior y siguiente |

#### Cómo se llama cada parte del contrato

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

#### Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `defaultOpen` | `boolean` | `false` | `bindings.open` sin controlar. |
| `defaultCurrentStep` | `number` | `1` | `bindings.currentStep` sin controlar. |
| `previousLabel` · `nextLabel` · `finishLabel` | `string` | «Anterior» · «Siguiente» · «Entendido» | Las etiquetas de los botones, para traducirlas. |
| `children` | `ReactElement` | — | El elemento señalado. |

- `Popover` de Chakra no gestiona pasos: `DsCoachmark` lleva `currentStep`, controlado o no, compone el contador («2 de 3») y cambia «Siguiente» por «Entendido» en el último paso.
- La flecha (`Popover.Arrow`) de Chakra no admite borde ni la alineación del contrato: el pico es un triángulo propio, colocado por el lado y la alineación que resuelve floating-ui (`data-side` y `data-placement`), como el del Tooltip. Lleva el borde con dos triángulos: uno con `coachmark.arrow.border` y, dentro, otro con `coachmark.arrow.fill` desplazado `coachmark.border-width` hacia la tarjeta, que tapa el borde de la tarjeta bajo su base.
- `role="dialog"` lo pone `Popover.Content`; `aria-modal="false"`, `DsCoachmark`.

#### Área táctil y texto

- Cerrar es un `DsIconButton` `tertiary-neutral` `md`, con sus tokens (`icon-button.size.md.*`): su área de pulsación, 40 × 40 px, supera los 24 de WCAG 2.5.8. No lleva el Tooltip del IconButton.
- Anterior es un `DsButton` `secondary-neutral` `md`, del alto de `button.size.md.height`: su área de pulsación, 40 px de alto y el ancho de su etiqueta, supera los 24 de WCAG 2.5.8.
- Siguiente es un `DsButton` `primary` `md`, como Anterior: su área de pulsación, 40 px de alto y el ancho de su etiqueta.
- El texto escala con la preferencia del sistema (`rem`); sin unidades fijas en `px` para el `font-size`.

#### Temas

Coppel Dark se activa con la clase `dark` en un antepasado, como en el resto del paquete. La capa va junto al elemento señalado, no al final de `body`, así que la hereda y los tokens del coachmark cambian solos.

#### Reglas de la plataforma

- La capa es `Popover.Positioner`, con `position: fixed` (`strategy: 'fixed'` de floating-ui) y el `z-index` de `coachmark.layer`, junto al elemento señalado: un `overflow` de un antepasado no la recorta.
- El anclaje es floating-ui, el de Chakra v3: si el elemento señalado está cerca del borde, da la vuelta (`flip`): `config.placement` describe la preferencia, no la posición forzada.
- Sin token de separación con el elemento: la punta del pico lo toca, y el hueco entre la tarjeta y el elemento es `coachmark.arrow-size`.
- En pantallas estrechas el coachmark ocupa como mucho el ancho de la ventana menos `coachmark.padding` a cada lado.
- Aparece y se va con un fundido de `coachmark.transition-duration`, con `coachmark.transition-easing-enter` al entrar y `coachmark.transition-easing-exit` al salir, sin keyframes propios: una transición que también lleva `display` y arranca de `@starting-style`. Con `prefers-reduced-motion`, sin animación de entrada ni salida.
- Con colores forzados del sistema (`forced-colors`), la sombra desaparece y el borde lo pinta el sistema.

## Ejemplos de uso

#### Uso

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

#### Sin controlar el paso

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

## Traducción a Figma

Component set `Coachmark`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `placement` | variante | `top` · `bottom` · `start` · `end` | `config.placement` |
| `align` | variante | `start` · `center` · `end` | `config.align` |
| `open` | variante | `false` · `true` | `bindings.open` |
| `state` | variante | los estados de la plataforma | interactions |
| `title` | texto | — | `data.title` |
| `showDescription` | booleano | — | `data.description`: enseña `description` |
| `description` | texto | — | `data.description` |

**Sin propiedad propia en Figma:**

- `bindings.currentStep`: no tiene parte
- `data.totalSteps`: no tiene parte, no se pinta

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `coachmark`: 19 variables, una por token de «Tokens autorizados» salvo los 4 que son sombra o tipografía compuesta, que en Figma son estilos de Foundations. Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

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

## Preguntas abiertas

- iOS: TipKit popoverTip (iOS 17+) cubre este patrón de forma nativa. ¿Es iOS 17 el mínimo de las apps? Si no, se necesita una implementación UIKit propia.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Primera propuesta del componente |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.1 | 16/12/2026 | Beta | La descripción, más clara que el título (CDS-T76) |
| 0.4.0 | 19/12/2026 | Beta | El componente React del paquete, `DsCoachmark` de `@coppel/dsdd/componentes` (CDS-T116 F5): sobre el Popover de Chakra UI v3 sin modal, el pico propio con borde, la trampa del foco y su vuelta, `open` y `currentStep` controlados y no controlados, y la capa junto al elemento señalado para heredar el tema |

## Contrato completo · JSON

Contenido íntegro de `componentes/coachmark/coachmark.contrato.json`, con SHA-1 `41e4745ed59b9436137d287a394a1d6b789db148`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "coachmark",
  "name": "Coachmark",
  "version": "0.3.1",
  "category": "containers",
  "description": "Tarjeta flotante anclada a un elemento de la pantalla que guía a quien lo usa por una función nueva, paso a paso. No bloquea la pantalla ni requiere una decisión; se cierra cuando se completa el recorrido o se descarta.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "planned"
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "description": "La tarjeta del coachmark, posicionada sobre el elemento señalado. Lleva el fondo coachmark.bg.default, el borde coachmark.border.default de coachmark.border-width, el radio coachmark.radius, el relleno coachmark.padding y la sombra coachmark.shadow, en la capa coachmark.layer. Su ancho máximo es coachmark.max-width; el alto crece con el contenido."
    },
    {
      "name": "arrow",
      "kind": "indicator",
      "required": true,
      "description": "El triángulo que sale del contenedor y apunta al elemento señalado. Mide coachmark.arrow-size de alto y el doble de base. Su posición depende de config.placement y config.align. Se pinta con coachmark.arrow.fill y coachmark.arrow.border."
    },
    {
      "name": "counter",
      "kind": "text",
      "required": true,
      "description": "El indicador de paso, como «2 de 5». Lo compone el componente a partir de bindings.currentStep y data.totalSteps. Usa coachmark.counter.typography y coachmark.counter.text."
    },
    {
      "name": "title",
      "kind": "text",
      "required": true,
      "description": "El título del paso: data.title. Es el nombre accesible del coachmark. Usa coachmark.title.typography y coachmark.title.text."
    },
    {
      "name": "close",
      "kind": "control",
      "interactive": true,
      "required": true,
      "description": "Botón de icono para descartar el recorrido completo, arriba a la derecha. Es un IconButton tertiary-neutral md, con sus tokens."
    },
    {
      "name": "description",
      "kind": "text",
      "presentWhen": "data.description",
      "description": "Texto de apoyo que explica qué hace la función señalada. Opcional. Usa coachmark.description.typography y coachmark.description.text."
    },
    {
      "name": "previous",
      "kind": "control",
      "interactive": true,
      "presentWhen": "bindings.currentStep",
      "description": "Botón para retroceder al paso anterior. No aparece en el primer paso. Es un Button secondary-neutral, con sus tokens."
    },
    {
      "name": "next",
      "kind": "control",
      "interactive": true,
      "required": true,
      "description": "Botón para avanzar al paso siguiente o cerrar el recorrido al llegar al último. En el último paso su etiqueta cambia a «Entendido». Es un Button primary, con sus tokens."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, cart-tour-step)."
  },
  "data": [
    {
      "name": "totalSteps",
      "type": "number",
      "description": "Número total de pasos del recorrido. Lo conoce quien monta el recorrido, no la persona."
    },
    {
      "name": "title",
      "type": "string",
      "description": "Título del paso: nombre de la función que se enseña. Es el nombre accesible del coachmark.",
      "part": "title"
    },
    {
      "name": "description",
      "type": "string",
      "description": "Texto de apoyo que explica qué hace la función. Sin él, no se pinta la parte descripcion.",
      "part": "description"
    }
  ],
  "bindings": [
    {
      "name": "open",
      "type": "boolean",
      "default": false,
      "changeEvent": "onOpenChange",
      "description": "Si el coachmark está visible. Lo abre quien gestiona el recorrido; la persona lo cierra con cerrar o con Escape. Su valor lo guarda quien usa el componente."
    },
    {
      "name": "currentStep",
      "type": "number",
      "default": 1,
      "changeEvent": "onStepChange",
      "description": "Paso actual del recorrido (empieza en 1). La persona lo cambia pulsando anterior o siguiente; el componente lo comunica con onStepChange. Su valor lo guarda quien usa el componente."
    }
  ],
  "config": [
    {
      "name": "placement",
      "type": "enum",
      "values": [
        "top",
        "bottom",
        "start",
        "end"
      ],
      "default": "top",
      "description": "Lado del elemento señalado en el que aparece el coachmark y desde el que sale la flecha. top: el coachmark está encima; bottom: debajo; start: a la izquierda en LTR; end: a la derecha en LTR.",
      "part": "arrow"
    },
    {
      "name": "align",
      "type": "enum",
      "values": [
        "start",
        "center",
        "end"
      ],
      "default": "start",
      "description": "Alineación de la flecha respecto al lado del contenedor determinado por placement. start: cerca del inicio del lado; center: en el centro; end: cerca del final.",
      "part": "arrow"
    }
  ],
  "state": [],
  "interactions": {
    "close": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "previous": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "next": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "dialog",
    "keyboard": [
      "dismiss",
      "navigate"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "description": "Nombre accesible del coachmark cuando no hay data.title. Con título, el nombre es el título."
      },
      {
        "name": "stepLabel",
        "type": "string",
        "description": "Texto que anuncia el lector de pantalla al pasar de paso, como «Paso 2 de 5». Si no se proporciona, el componente lo genera a partir de bindings.currentStep y data.totalSteps.",
        "part": "counter"
      },
      {
        "name": "closeLabel",
        "type": "string",
        "default": "Cerrar recorrido",
        "description": "Nombre accesible del botón de cerrar, que solo lleva icono.",
        "part": "close"
      }
    ]
  },
  "events": [
    {
      "name": "onOpenChange",
      "type": "event",
      "payload": "boolean",
      "description": "Se emite cuando la persona cierra el coachmark sin completar el recorrido (cerrar, Escape). Es el aviso de cambio de bindings.open. Cuando se completa el último paso, se emite también."
    },
    {
      "name": "onStepChange",
      "type": "event",
      "payload": "number",
      "description": "Se emite cuando la persona avanza (siguiente) o retrocede (anterior). El payload es el nuevo valor de bindings.currentStep."
    }
  ],
  "constraints": [
    {
      "when": {
        "bindings.open": true
      },
      "require": {
        "anyOf": [
          "data.title",
          "accessibility.label"
        ]
      },
      "severity": "error",
      "message": "Un coachmark abierto necesita nombre accesible: data.title o, si no tiene título, accessibility.label."
    },
    {
      "when": {
        "bindings.open": true
      },
      "require": {
        "present": "data.totalSteps"
      },
      "severity": "error",
      "message": "Un coachmark abierto necesita data.totalSteps para componer el contador y saber en qué paso está."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para enseñar una función nueva o compleja que no se descubre sola.",
      "Cuando el elemento que se enseña está visible en la pantalla en ese momento.",
      "En la primera visita o tras publicar una función que cambia el flujo habitual.",
      "Recorridos cortos: entre 3 y 5 pasos. Más pasos, mejor dividirlos en dos recorridos."
    ],
    "never": [
      "Para pedir una decisión o mostrar un aviso urgente: eso es un Modal.",
      "Para información puntual sobre un elemento sin pasos ni navegación: eso es un Tooltip.",
      "Sin anclar a un elemento de la pantalla: sin flecha no es un coachmark.",
      "Para funciones que la persona ya conoce o que no necesitan explicación.",
      "Con más de un coachmark visible a la vez.",
      "Para contenido que cambia con frecuencia: el recorrido se muestra una vez."
    ]
  },
  "openQuestions": [
    "iOS: TipKit popoverTip (iOS 17+) cubre este patrón de forma nativa. ¿Es iOS 17 el mínimo de las apps? Si no, se necesita una implementación UIKit propia."
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/coachmark/coachmark.contrato.json` | `41e4745ed59b9436137d287a394a1d6b789db148` |
| `componentes/coachmark/coachmark.guia.md` | `9a6fae4d76168dad5a6d72dc3f9cadd0776d8c0d` |
| `componentes/coachmark/coachmark.web.md` | `92a5ab2a7378d0ed9fc63173da56dc3883acf464` |
| `tokens/componentes/coachmark.tokens.json` | `d57a4420f008f1f46121c7cbedff12cedb7ef17e` |
