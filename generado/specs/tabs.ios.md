# Tabs · iOS

**Versión del contrato:** 0.3.2 · **Categoría:** navigation · **Responsable:** Equipo DSDD · **Estado en iOS:** beta · **Tecnologías:** UIKit, SwiftUI

## Propósito y alcance

Cambia entre vistas del mismo contenido dentro de una pantalla, como la descripción, las especificaciones y las opiniones de un producto, sin salir de ella: enseña una sola vista a la vez y dice cuál es.

> **Borrador.** Propuesta de /dsdd (20/11/2026) sobre el TabList de Android (`3:163`) e iOS (`3:4`) y los Tabs de Web (`111:1332`) de producción, que se toman como inventario de casos. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Tabs cambia entre vistas del mismo contenido dentro de una pantalla sin salir de ella: la descripción, las especificaciones y las opiniones de un producto, o los pedidos en curso, entregados y cancelados. Enseña una sola vista a la vez, justo debajo, y dice cuál es con la pestaña elegida. Cada pestaña es un Tab.

```ejemplo
three-tabs count: Información del producto
```

Su vecino más parecido es el BottomNav, que también es una fila de destinos con uno elegido: el BottomNav cambia de **sección de la app** y vive abajo en todas sus pantallas; el Tabs cambia de **vista dentro de una pantalla** y vive encima de esa vista. Un Stepper también enseña una cosa a la vez, pero en un orden que hay que recorrer; las pestañas se visitan en cualquier orden. Y un RadioGroup o una SelectionCard eligen un valor que se guarda, y también un SegmentedButton si son de dos a cinco opciones cortas y homogéneas a la vista; elegir una pestaña solo cambia lo que se ve.

Esta spec se genera desde `componentes/tabs/tabs.contrato.json`, `componentes/tabs/tabs.guia.md`, `componentes/tabs/tabs.ios.md`, `tokens/componentes/tabs.tokens.json`, `componentes/tab/tab.contrato.json`, `componentes/tab/tab.guia.md`, `componentes/tab/tab.ios.md`, `tokens/componentes/tab.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- **Ficha de producto:** Descripción, Especificaciones y Opiniones, con el número de opiniones en la pestaña.
- **Mi cuenta:** Pedidos, Direcciones y Métodos de pago.
- **Crédito Coppel:** Estado de cuenta, Movimientos y Abonos.
- **Pedidos por estado:** En curso, Entregados y Cancelados, con cuántos hay en cada uno.

Un Tabs por vista de contenido. Si una vista tiene a su vez varias vistas, no se anida otro Tabs dentro: se replantea la pantalla.

### Cuándo usarlo

```ejemplo
three-tabs count: Información del producto
five-tabs count: Mis pedidos
```

- Para cambiar entre dos y cinco vistas del mismo contenido dentro de una pantalla: la ficha de producto, Mi cuenta, el Crédito Coppel, los pedidos por estado.
- Justo encima de la vista que cambia, con una sola pestaña elegida y su vista debajo.
- Cada pestaña con una etiqueta de una a tres palabras que nombra su vista, sin punto final y entera: si no caben, la fila se desplaza, nunca se recorta el texto.
- Las pestañas en el mismo orden y con el mismo nombre cada vez que se entra en la pantalla.
- Si una vista no tiene nada, la pestaña sigue ahí y su vista lo dice con un EmptyState.

### Cuándo no usarlo

- Para las secciones principales de la app: eso es el BottomNav.
- Para los pasos de un proceso que se recorren en orden: eso es un Stepper.
- Para elegir un valor que se guarda, como una talla o un plazo: eso es un RadioGroup o una SelectionCard, o un SegmentedButton si son de dos a cinco opciones cortas y homogéneas a la vista.
- Con una sola vista, o con más de cinco: con más hace falta otra forma de organizar el contenido.
- Una pestaña deshabilitada, o que aparece y desaparece según lo que haya dentro.
- Para filtrar una lista: los filtros cambian lo que se ve dentro de la misma vista y van en Tag.

## Anatomía

```ejemplo
three-tabs count: Información del producto
```

1. **Contenedor** (`container`): la fila de pestañas, sobre una línea divisoria de todo su ancho en `tabs.border`, de `tabs.border-width`. Las pestañas van seguidas, con `tabs.gap` entre ellas. Si no caben, la fila se desplaza en horizontal y, al elegir una pestaña que estaba fuera, se desplaza hasta enseñarla entera en `tabs.scroll-duration` con `tabs.scroll-easing`.
2. **Pestañas** (`items`): de dos a cinco, cada una un Tab, con su etiqueta, su contador si lo lleva y la línea del indicador en la elegida. Sus tokens son los del Tab (`tab.*`).

La vista que cambia no es parte del Tabs: la pone quien lo usa debajo de la fila, y el Tabs la enlaza con su pestaña para las tecnologías de apoyo (el documento de cada plataforma dice cómo).

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | La fila de pestañas, sobre una línea divisoria de todo su ancho. Sin config.fullWidth, cada pestaña mide lo que su texto; si no caben todas, la fila se desplaza en horizontal y el texto nunca se recorta. Con nombre accesible (accessibility.label). |
| `items` | slot | Siempre | Sí | De dos a cinco pestañas, cada una un Tab, en el orden en que se leen las vistas. Solo una es la elegida: la de la vista que se ve debajo. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, product-detail-tabs).

### data · lo que muestra o lleva

Sin propiedades en esta parte.

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `value` | string | — | `onValueChange` | `items` | El data.value de la pestaña elegida, la de la vista que se ve. La persona lo cambia al pulsar otra pestaña o al llegar a ella con las flechas del teclado: se emite onValueChange con el valor nuevo, y quien usa el componente enseña esa vista y lo guarda. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `fullWidth` | boolean | — | `false` | No | `container` | — | Las pestañas se reparten el ancho del contenedor a partes iguales, como las fijas de Material 3. Solo cuando caben todas sin recortar ninguna: si no caben, la fila se desplaza igual que sin él. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `tablist` · teclado: `navigate` · `activate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | Sí | `container` | — | Nombre accesible de la lista de pestañas, que dice de qué son las vistas («Información del producto», «Mis pedidos»). Si encima hay un título visible que lo dice, se toma de él. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onValueChange` | event · lleva `string` | — | — | No | — | — | Se emite al elegir una pestaña que no es la elegida, con su data.value: al pulsarla o al llegar a ella con las flechas del teclado. Es el aviso de cambio de bindings.value. No se emite al pulsar la que ya está elegida. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

Ninguna.

## Partes con contrato propio

### Tab · `tab`

Lleva a una de las vistas de un Tabs, con su nombre y, si hace falta, cuántos elementos tiene. Nunca se usa suelta: vive dentro del Tabs, que es quien guarda la vista que se ve.

> **Borrador.** Propuesta de /dsdd (20/11/2026) sobre el `.Tab` de Android e iOS (`status=Active` y `status=Default`) y de Web de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Tab es una pestaña del Tabs: lleva a una de sus vistas. **Nunca se usa suelta.** Quien sabe qué vista se ve es el Tabs: la pestaña solo dice si es la elegida (`state.selected`).

En Figma, su máster se llama `.Tab` y no aparece en el panel de recursos: se edita desde la instancia del Tabs.

Es **parte del Tabs** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía del Tabs. Su contrato es la API de cada pestaña, y se lee en la spec y en la ficha del Tabs. Es la misma pestaña en las tres plataformas, también en iOS.

#### Anatomía

1. **Contenedor** (`container`): la pestaña entera, de `tab.height` de alto y tan ancha como su contenido más `tab.padding-horizontal` a cada lado. Fondo en `tab.<situación>.bg`: transparente en reposo, sombreado con el cursor y al pulsar. Se pulsa en cualquier punto.
2. **Etiqueta** (`label`): `data.label`, en una línea y entera, en `tab.<situación>.text`, con `tab.font-size` y `tab.font-weight`, el mismo peso elegida o no.
3. **Contador** (`counter`): es un CounterBadge `number` en línea (`config.placement` `inline`), con `config.max` 999, detrás de la etiqueta y a `tab.gap` de ella. Se pinta con sus tokens, `counter-badge.inline.*`: la pestaña no tiene tokens propios para él. Solo con `data.count` mayor que 0.
4. **Indicador** (`indicator`): la línea de abajo, de todo el ancho de la pestaña y de `tab.indicator-height` de grueso, en `tab.selected.indicator`. Solo en la pestaña elegida; en las demás, `tab.unselected.indicator` es transparente. Tapa la línea divisoria del Tabs.

**Otros tokens del componente.** Tipografía: `tab.font-family`, `tab.line-height`. Foco: `tab.focus-ring.width`, `tab.focus-ring.offset`. Movimiento: `tab.transition-duration`, `tab.transition-easing`. Qué pinta cada uno lo dice su descripción en `tab.tokens.json`.

#### Variantes y jerarquías

El Tab no tiene variantes. Su situación la da el Tabs: elegida (`state.selected`) o no. Puede llevar un contador (`data.count`), que es un CounterBadge en línea.

#### API

##### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | Sí | La pestaña entera: la etiqueta y, si lo hay, el contador, centrados en una línea, con el indicador abajo. Tan alta como tab.height y tan ancha como su texto más tab.padding-horizontal a cada lado, salvo con config.fullWidth del Tabs. Se pulsa en cualquier punto. |
| `label` | text | Siempre | No | El nombre de la vista, en una línea y nunca recortado. En azul en la pestaña elegida. |
| `counter` | indicator | Con `data.count` | No | Es un CounterBadge number en línea (config.placement inline), con config.max 999, detrás de la etiqueta y separado de ella por tab.gap. Solo aparece con data.count mayor que 0. |
| `indicator` | indicator | Con `state.selected` | No | La línea de abajo, de todo el ancho de la pestaña, del color de acción. Solo en la pestaña elegida: es la señal que no depende del color del texto. |

##### componentId · lo da quien lo usa

Obligatorio. Identificador de la pestaña para los tests (por ejemplo, product-detail-tab-reviews).

##### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `value` | string | — | — | Sí | — | — | El valor que identifica la vista dentro del Tabs («reviews»). No se pinta: es lo que recibe onValueChange del Tabs y lo que guarda su bindings.value. |
| `label` | string | — | — | Sí | `label` | — | El nombre de la vista, sin punto final («Descripción», «Métodos de pago», «Estado de cuenta»). Se pinta entero: no se recorta. Como mucho, 3 palabras. |
| `count` | number | — | — | No | `counter` | — | Cuántos elementos hay en la vista, un entero: es el data.count de su CounterBadge («Opiniones 128»). Con 0 o sin valor no se enseña nada. |

##### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

##### config · cómo es

Sin propiedades en esta parte.

##### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `selected` | boolean | — | `false` | No | `container` | `tab.selected.*` | Si es la pestaña de la vista que se ve: su data.value es el bindings.value del Tabs. Lo pone el Tabs, no se cambia pestaña por pestaña. Se ve en dos señales a la vez: la línea del indicador y la etiqueta en azul. |

##### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `container` | `hover` · `press` · `keyboard-focus` |

##### accessibility · lo que se anuncia

Rol `tab` · teclado: `activate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | — | — | Nombre accesible cuando tiene que ser distinto de data.label. |
| `countLabel` | string | — | — | No | `counter` | — | Lo que cuenta el CounterBadge, con su plural («128 opiniones»): es su accessibility.label, y se lee detrás del nombre de la pestaña («Opiniones, 128 opiniones»). |

##### events · qué avisa

Sin propiedades en esta parte.

##### validation · cómo se valida

No aplica: solo se validan los campos.

##### constraints · reglas que comprueba una máquina

Ninguna.

#### Estados

| Estado | Qué pasa |
|---|---|
| Sin elegir | `state.selected` en `false`: la etiqueta en `text.body.secondary`, sin fondo y sin indicador. |
| Elegida | `state.selected` en `true`: la etiqueta en azul, en `text.selected`, y la línea del indicador debajo, del color de acción. Lo pone el Tabs con su `bindings.value`. |
| Hover y pulsado | En toda la pestaña: aparece el sombreado (`tab.<situación>.bg.hover` y `.active`), la etiqueta sin elegir se oscurece y el indicador de la elegida se oscurece en Coppel Light y se aclara en Coppel Dark. |
| Foco de teclado | El anillo `tab.<situación>.focus-ring`, de `tab.focus-ring.width`, por dentro de la pestaña, para que no lo corte la fila al desplazarse. |

No hay estado deshabilitado: si la vista no tiene nada, la pestaña sigue activa y la vista lo dice.

#### Accesibilidad

- Rol `tab`, con `aria-selected` en la elegida y enlazado a su vista (`tabpanel`). El nombre accesible es `data.label`; `accessibility.label` solo si tiene que ser distinto.
- Con contador, `accessibility.countLabel` se lee detrás del nombre («Opiniones, 128 opiniones»), y la cifra que se ve no se lee aparte.
- Activar la pestaña con foco (`activate`) es elegirla: Intro o Espacio, cuando el Tabs no la elige al llegar con las flechas.
- La elegida no depende solo del color: lleva la línea del indicador. Los contrastes, en la guía del Tabs y en la del CounterBadge.
- El área que se pulsa es la pestaña entera, nunca menor que la mínima de cada plataforma.
- No se ha probado con lector de pantalla: esta guía no lo certifica.

##### En iOS

- **Nivel WCAG:** AA · **Rol:** `tab`. Un botón (`.button`) con el rasgo `.selected` solo en la elegida, dentro de la fila con el rasgo `.tabBar`; la etiqueta y el contador forman un solo elemento.

**VoiceOver**

- Lee la etiqueta, el `accessibility.countLabel` del contador si lo hay, «pestaña», «seleccionada» si lo está y su posición («2 de 3»).
- La cifra del contador no se lee aparte: va en el `accessibilityValue` de la pestaña, y el `DSCounterBadge` queda fuera (`isAccessibilityElement = false`, `.accessibilityHidden(true)`).

#### Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `tab.unselected.bg.default` | color | `action.tertiary.bg.default` | #000000 · 0 % | #000000 · 0 % | Fondo de la pestaña: transparente en reposo y sombreado al interactuar. En reposo. |
| `tab.unselected.bg.hover` | color | `surface.states.hover-subtle` | #CAD2F3 | #0B1542 | Fondo de la pestaña: transparente en reposo y sombreado al interactuar. Con el cursor encima. |
| `tab.unselected.bg.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | Fondo de la pestaña: transparente en reposo y sombreado al interactuar. Al pulsar. |
| `tab.unselected.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | Etiqueta. Se oscurece con el cursor y al pulsar. En reposo. |
| `tab.unselected.text.hover` | color | `text.body.default` | #081754 | #E3E3E3 | Etiqueta. Se oscurece con el cursor y al pulsar. Con el cursor encima. |
| `tab.unselected.text.active` | color | `text.body.default` | #081754 | #E3E3E3 | Etiqueta. Se oscurece con el cursor y al pulsar. Al pulsar. |
| `tab.unselected.indicator.default` | color | `action.tertiary.border.default` | #000000 · 0 % | #000000 · 0 % | Línea del indicador. Transparente: solo la lleva la elegida. En reposo. |
| `tab.unselected.indicator.hover` | color | `action.tertiary.border.default` | #000000 · 0 % | #000000 · 0 % | Línea del indicador. Transparente: solo la lleva la elegida. Con el cursor encima. |
| `tab.unselected.indicator.active` | color | `action.tertiary.border.default` | #000000 · 0 % | #000000 · 0 % | Línea del indicador. Transparente: solo la lleva la elegida. Al pulsar. |
| `tab.unselected.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado. |
| `tab.selected.bg.default` | color | `action.tertiary.bg.default` | #000000 · 0 % | #000000 · 0 % | Fondo de la pestaña: transparente en reposo y sombreado al interactuar. En reposo. |
| `tab.selected.bg.hover` | color | `surface.states.hover-subtle` | #CAD2F3 | #0B1542 | Fondo de la pestaña: transparente en reposo y sombreado al interactuar. Con el cursor encima. |
| `tab.selected.bg.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | Fondo de la pestaña: transparente en reposo y sombreado al interactuar. Al pulsar. |
| `tab.selected.text.default` | color | `text.selected` | #1430A9 | #A1AFEF | Etiqueta. En reposo. |
| `tab.selected.text.hover` | color | `text.selected` | #1430A9 | #A1AFEF | Etiqueta. Con el cursor encima. |
| `tab.selected.text.active` | color | `text.selected` | #1430A9 | #A1AFEF | Etiqueta. Al pulsar. |
| `tab.selected.indicator.default` | color | `action.secondary.border.default` | #1C42E8 | #758BEC | Línea del indicador. Del color de acción. En reposo. |
| `tab.selected.indicator.hover` | color | `action.secondary.border.hover` | #1430A9 | #A1AFEF | Línea del indicador. Del color de acción. Con el cursor encima. |
| `tab.selected.indicator.active` | color | `action.secondary.border.active` | #102375 | #CAD2F3 | Línea del indicador. Del color de acción. Al pulsar. |
| `tab.selected.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado. |
| `tab.height` | dimension | `spacing.48` | 48px | 48px | Alto de la pestaña, que es también su área táctil en las apps. |
| `tab.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | Relleno a izquierda y derecha de la etiqueta. |
| `tab.gap` | dimension | `spacing.8` | 8px | 8px | Separación entre la etiqueta y el contador. |
| `tab.indicator-height` | dimension | `border-width.3` | 3px | 3px | Grosor de la línea del indicador de la pestaña elegida. |
| `tab.font-size` | dimension | `font-size.label.md` | 14px | 14px | Tamaño de la etiqueta. |
| `tab.font-family` | fontFamily | `typeface.label` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Familia de la etiqueta. |
| `tab.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso de la etiqueta, el mismo elegida o no: cambiar de peso al elegir movería las pestañas vecinas. |
| `tab.line-height` | number | `line-height.label` | 1.3 | 1.3 | Interlineado de la etiqueta: una sola línea. |
| `tab.focus-ring.width` | dimension | `focus.width` | 2px | 2px | Grosor del anillo de foco. |
| `tab.focus-ring.offset` | dimension | `focus.offset` | 2px | 2px | Separación del anillo de foco, por dentro de la pestaña para que no lo corte la fila al desplazarse. |
| `tab.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | Lo que tarda en cambiar el fondo, el color de la etiqueta y el indicador. |
| `tab.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | Curva de esa transición. |

#### Implementación en iOS

Estado en iOS según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| UIKit | beta | 0.1.0 | 29/11/2026 | Vista propia del DSDD (DSTab, un UIControl) con la etiqueta, el DSCounterBadge en línea y el indicador (por confirmar con desarrollo) |
| SwiftUI | beta | 0.1.0 | 29/11/2026 | Vista propia del DSDD (DSTab), un Button con un HStack de la etiqueta y el DSCounterBadge en línea, y el indicador debajo (por confirmar con desarrollo) |

##### Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` del `DSTab` | `.accessibilityIdentifier` |
| `data.value` | Propiedad `value: String` | Parámetro `value` |
| `data.label` | Propiedad `label`, el `UILabel` de la pestaña | Parámetro `label` |
| `data.count` | Propiedad `count: Int`, que pinta el `DSCounterBadge` con `placement = .inline` | Parámetro `count`, que pinta el `DSCounterBadge` con `placement: .inline` |
| `state.selected` | `isSelected` del `DSTab`: lo pone la fila | Lo calcula el `DSTabs`: su `value` es el de la `selection` |
| `accessibility.label` | `accessibilityLabel` del `DSTab` | `.accessibilityLabel` |
| `accessibility.countLabel` | `accessibilityValue` del `DSTab` | `.accessibilityValue` |

##### Área táctil y texto

- La pestaña entera: su área táctil, con `tab.height` de alto; nunca menos de 44 × 44 pt.
- **Dynamic Type:** la etiqueta crece con el tamaño de texto del sistema, en una línea y sin recortar; el contador crece con ella.

##### Reglas de la plataforma

- Solo dentro de un `DSTabs`.
- El contador es el `DSCounterBadge` del DSDD en línea, detrás de la etiqueta y a `tab.gap` de ella, con `max` 999: no el `badgeValue` de la barra de pestañas del sistema.
- En iPad con puntero, el sombreado del cursor es `tab.<situación>.bg.hover` (`.hoverEffect` o `UIPointerInteraction`, por confirmar); al pulsar, `tab.<situación>.bg.active`, nunca el resaltado del sistema.
- Sin `isEnabled = false` ni `.disabled`: el contrato no tiene pestaña deshabilitada.

#### Ejemplos de uso

> **Ejemplo de referencia, sin compilar.**

##### SwiftUI · Pestaña con contador

```swift
DSTab(value: "reviews", label: "Opiniones", count: 128, countLabel: "128 opiniones")
    .accessibilityIdentifier("product-detail-tab-reviews")
```

##### UIKit · Pestaña con contador

```swift
let opiniones = DSTab(value: "reviews", label: "Opiniones")
opiniones.count = 128
opiniones.accessibilityValue = "128 opiniones"
opiniones.accessibilityIdentifier = "product-detail-tab-reviews"
```

#### Traducción a Figma

Component set `.Tab`, en la página de `Tabs`: el punto delante lo saca del panel de recursos, porque no se usa suelto.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `selected` | variante | `false` · `true` | `state.selected` |
| `state` | variante | los estados de la plataforma | interactions |
| `label` | texto | — | `data.label` |
| `showCount` | booleano | — | `data.count`: enseña `counter` |

**Sin propiedad propia en Figma:**

- `data.value`: no tiene parte, no se pinta

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `tab`: 32 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

#### Reglas: siempre y nunca

##### Siempre

- Dentro de un Tabs, siempre: él guarda la vista que se ve y avisa del cambio.
- Con una etiqueta que nombra su vista, entera y en una línea.
- Con accessibility.countLabel si lleva data.count: el lector de pantalla no sabe qué cuenta la cifra.

##### Nunca

- Una pestaña suelta, fuera de un Tabs.
- Con icono: la etiqueta ya nombra la vista.
- La pestaña elegida marcada solo con el color del texto.
- Deshabilitada: si su vista no tiene nada, lo dice la vista.

#### Decisiones

- 20/11/2026 · Sale del `.Tab` de producción (`status=Active`, con el texto y la línea en `Colors/Interactive/Primary`, y `status=Default`, en `Colors/Text/Text-soft`), sin cursor, pulsado ni foco: aquí se añaden los tres.
- ~~20/11/2026 · **La etiqueta elegida, más oscura y no azul; el azul, en la línea** (como Spectrum). Producción la pintaba en el azul de acción, y `action.secondary.text.default` se queda en 4,24:1 sobre `surface.background.primary` en Coppel Light: no llega al 4,5:1. Con `text.body.default` no baja de 7,85:1 en ningún fondo ni tema, y la línea del indicador, en `action.secondary.border.*`, da 3:1 o más contra las tres superficies (la regla del relleno de selección de /dsdd).~~ Sustituida el 15/12/2026 por la última de esta lista.
- 20/11/2026 · **El mismo peso elegida o no** (`font-weight.label`). Cambiar a seminegrita al elegir ensancha la pestaña y mueve las vecinas; la elegida ya tiene dos señales, el color y la línea.
- 20/11/2026 · **Sin icono** (decisión del responsable del DSDD): la etiqueta ya nombra la vista. Web lo tenía en la v2.0 de producción.
- 20/11/2026 · **El contador es un CounterBadge en línea** (decisión del responsable del DSDD, regla 31 de /dsdd): se pinta con sus tokens y la pestaña no los repite. Lleva `config.max` 999, para que «Opiniones 128» no se quede en «99+».
- 20/11/2026 · **Se parece al PaginationItem sin elegir, y no es composición.** `dsdd-composicion-fuente.mjs` acerca `tab.selected` (7 de 7) y `tab.unselected` (6 de 7) a `pagination-item.unselected`: comparten el fondo transparente con el sombreado del cursor y del pulsado y el anillo de foco, que son los semánticos de cualquier pieza que se pulsa sin relleno. El PaginationItem es parte del Pagination (`partOf`), no una variante pública, y la regla 31 de /dsdd no cuenta como composición el parecido de semánticos entre familias.
- 29/11/2026 · **También en iOS** (decisión del responsable del DSDD, CDS-T72): el Tabs de iOS deja de ser el control segmentado del sistema y la pestaña es la misma que en Android, con sus tokens y el CounterBadge en línea. Hasta hoy iOS iba en `not-applicable`.
- 15/12/2026 · **La etiqueta elegida, en azul** (CDS-T76), como el destino elegido del BottomNav y como en producción. El problema del 20/11 era el tono, no el
  azul: `text.selected` es un paso más oscuro que el azul de acción en Coppel Light y no baja de 4,88:1 en ningún fondo ni estado (6,40:1 en Coppel Dark).
  Con la etiqueta sin elegir solo se llevan 1,17:1 y 1,04:1: lo que distingue a la elegida sin depender del color sigue siendo la línea.

#### Preguntas abiertas

Ninguna.

#### Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 29/11/2026 | Beta | Primera versión: la pestaña de marca del Tabs de iOS, igual que la de Android, con el CounterBadge en línea (decisión del responsable del DSDD). Hasta hoy el Tab no aplicaba en iOS porque la pestaña era un segmento del control del sistema |
| 0.1.1 | 15/12/2026 | Beta | La etiqueta de la pestaña elegida, en `text.selected` (CDS-T76). Cambia el token, no el código |

#### Contrato completo · JSON

Contenido íntegro de `componentes/tab/tab.contrato.json`, con SHA-1 `6ff2418aaa45b35da7f4873955b9368a436b5be7`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.3.0",
  "id": "tab",
  "name": "Tab",
  "version": "0.3.0",
  "category": "navigation",
  "description": "Lleva a una de las vistas de un Tabs, con su nombre y, si hace falta, cuántos elementos tiene. Nunca se usa suelta: vive dentro del Tabs, que es quien guarda la vista que se ve.",
  "partOf": "tabs",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "beta"
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "interactive": true,
      "description": "La pestaña entera: la etiqueta y, si lo hay, el contador, centrados en una línea, con el indicador abajo. Tan alta como tab.height y tan ancha como su texto más tab.padding-horizontal a cada lado, salvo con config.fullWidth del Tabs. Se pulsa en cualquier punto."
    },
    {
      "name": "label",
      "kind": "text",
      "required": true,
      "description": "El nombre de la vista, en una línea y nunca recortado. En azul en la pestaña elegida."
    },
    {
      "name": "counter",
      "kind": "indicator",
      "presentWhen": "data.count",
      "description": "Es un CounterBadge number en línea (config.placement inline), con config.max 999, detrás de la etiqueta y separado de ella por tab.gap. Solo aparece con data.count mayor que 0."
    },
    {
      "name": "indicator",
      "kind": "indicator",
      "presentWhen": "state.selected",
      "description": "La línea de abajo, de todo el ancho de la pestaña, del color de acción. Solo en la pestaña elegida: es la señal que no depende del color del texto."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la pestaña para los tests (por ejemplo, product-detail-tab-reviews)."
  },
  "data": [
    {
      "name": "value",
      "type": "string",
      "required": true,
      "description": "El valor que identifica la vista dentro del Tabs («reviews»). No se pinta: es lo que recibe onValueChange del Tabs y lo que guarda su bindings.value."
    },
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "label",
      "maxWords": 3,
      "description": "El nombre de la vista, sin punto final («Descripción», «Métodos de pago», «Estado de cuenta»). Se pinta entero: no se recorta."
    },
    {
      "name": "count",
      "type": "number",
      "part": "counter",
      "description": "Cuántos elementos hay en la vista, un entero: es el data.count de su CounterBadge («Opiniones 128»). Con 0 o sin valor no se enseña nada."
    }
  ],
  "bindings": [],
  "config": [],
  "state": [
    {
      "name": "selected",
      "type": "boolean",
      "default": false,
      "part": "container",
      "tokens": [
        "tab.selected.*"
      ],
      "description": "Si es la pestaña de la vista que se ve: su data.value es el bindings.value del Tabs. Lo pone el Tabs, no se cambia pestaña por pestaña. Se ve en dos señales a la vez: la línea del indicador y la etiqueta en azul."
    }
  ],
  "interactions": {
    "container": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "tab",
    "keyboard": [
      "activate"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "description": "Nombre accesible cuando tiene que ser distinto de data.label."
      },
      {
        "name": "countLabel",
        "type": "string",
        "part": "counter",
        "description": "Lo que cuenta el CounterBadge, con su plural («128 opiniones»): es su accessibility.label, y se lee detrás del nombre de la pestaña («Opiniones, 128 opiniones»)."
      }
    ]
  },
  "events": [],
  "constraints": [],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Dentro de un Tabs, siempre: él guarda la vista que se ve y avisa del cambio.",
      "Con una etiqueta que nombra su vista, entera y en una línea.",
      "Con accessibility.countLabel si lleva data.count: el lector de pantalla no sabe qué cuenta la cifra."
    ],
    "never": [
      "Una pestaña suelta, fuera de un Tabs.",
      "Con icono: la etiqueta ya nombra la vista.",
      "La pestaña elegida marcada solo con el color del texto.",
      "Deshabilitada: si su vista no tiene nada, lo dice la vista."
    ]
  }
}
```

## Variantes y jerarquías

El Tabs no tiene variantes: un solo estilo, la fila de pestañas con la línea del indicador debajo de la elegida, como las pestañas principales de Material 3 y las de Spectrum. Lo único que se elige es cómo se reparte el ancho:

| Forma | Qué hace | Cuándo |
|---|---|---|
| Por defecto | Cada pestaña mide lo que su texto, alineadas al inicio. Si no caben, la fila se desplaza en horizontal. | Casi siempre: con etiquetas de largo distinto y en web. |
| `config.fullWidth` | Las pestañas se reparten el ancho a partes iguales. Si no caben, se desplaza igual. | En el teléfono, con dos o tres pestañas de etiqueta corta, para que cada una sea fácil de alcanzar. |

En las tres plataformas es la misma fila de pestañas, con los mismos tokens: también en iOS, donde es de marca y no el control segmentado del sistema (ver su documento).

## Estados

El Tabs no tiene estados propios. Cada pestaña tiene los suyos (sin elegir, elegida, cursor, pulsado y foco de teclado): los dice la guía del Tab.

| Situación | Qué pasa |
|---|---|
| Una pestaña elegida | Siempre hay una: la de `bindings.value`. Su vista se ve debajo. |
| La persona elige otra | Se emite `onValueChange` con su valor; quien usa el componente enseña esa vista y guarda el valor. |
| No caben todas | La fila se desplaza en horizontal; la última pestaña visible queda cortada en el borde, para que se vea que hay más. |
| Una vista sin contenido | La pestaña no se deshabilita ni desaparece: la vista lo dice con un EmptyState. |

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `tabs.border` | color | `border.subtle` | #C9C9C9 | #4A4A4A | Línea divisoria de todo el ancho, debajo de la fila: decorativa, separa las pestañas de su vista. El indicador de la elegida va encima. |
| `tabs.border-width` | dimension | `border-width.1` | 1px | 1px | Grosor de la línea divisoria. |
| `tabs.gap` | dimension | `spacing.none` | 0px | 0px | Separación entre dos pestañas: ninguna, para que sus áreas se toquen sin pisarse; el aire lo da tab.padding-horizontal. |
| `tabs.scroll-duration` | duration | `motion.duration.base` | 200ms | 200ms | Lo que tarda la fila en desplazarse hasta dejar a la vista la pestaña elegida, si no cabían todas. Sin movimiento si la persona lo pide al sistema. |
| `tabs.scroll-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | Curva de ese desplazamiento. |

## Contenido

El contrato no fija límites de texto.

## Accesibilidad

- Rol `tablist`, con nombre accesible (`accessibility.label`): «Información del producto». Cada pestaña es un `tab`, y la vista que enseña, un `tabpanel` con el nombre de su pestaña.
- Teclado (patrón Tabs de WAI-ARIA APG): Tab entra en la fila por la pestaña elegida y sale a la vista; las flechas izquierda y derecha pasan de una pestaña a otra y la eligen (`navigate`, activación automática: la vista ya está cargada o carga al momento); Inicio y Fin van a la primera y a la última. Si una vista tarda en cargar, las flechas solo mueven el foco y la elige Intro o Espacio (`activate`).
- La pestaña elegida no depende solo del color: lleva la línea del indicador. La etiqueta sin elegir, en `text.body.secondary`, da al menos 5,35:1 en Coppel Light y 6,62:1 en Coppel Dark sobre las tres superficies donde va; la elegida, en `text.selected`, al menos 4,88:1 y 6,40:1, también sobre el sombreado del cursor y del pulsado. La línea del indicador (`action.secondary.border.*`) da 3:1 o más contra `surface.raised`, `surface.background.subtle` y `surface.background.primary` en los dos temas.
- El texto nunca se recorta: crece con el tamaño de letra de la persona y la fila se desplaza.
- Comprobado con `validar.mjs` (cada etiqueta sobre su fondo, en los tres estados y en los dos temas) y con una sonda aparte, con la misma fórmula, para el indicador y para las etiquetas frente a las tres superficies, con un control positivo que da la cifra ya conocida del CounterBadge (7,61:1). No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

### En iOS

- **Nivel WCAG:** AA · **Rol:** `tablist`. La fila lleva el rasgo `.tabBar` (`UIAccessibilityTraits.tabBar`; en SwiftUI, `.accessibilityElement(children: .contain)` con `.accessibilityAddTraits(.isTabBar)`, por confirmar en la versión mínima de la app), y cada pestaña es un botón con el rasgo `.selected` en la elegida.

**VoiceOver**

- Lee el nombre de la fila (`accessibility.label`) al entrar, y cada pestaña con su etiqueta, su contador si lo hay, «pestaña», «seleccionada» si lo está y su posición («2 de 3»): el rasgo `.tabBar` de la fila es el que hace que diga «pestaña» y la posición.
- Doble toque elige la pestaña. Al elegirla, el foco no salta a la vista: la persona sigue en la fila, y el rasgo `.selected` anuncia el cambio.
- Si las pestañas cambian mientras se ve la pantalla, se avisa con `UIAccessibility.post(notification: .layoutChanged, argument:)`.
- Con teclado externo, Tab y las flechas pasan de una pestaña a otra y Espacio la elige.

## Reglas: siempre y nunca

### Siempre

- Para cambiar entre dos y cinco vistas del mismo contenido dentro de una pantalla: la ficha de producto, Mi cuenta, el Crédito Coppel, los pedidos por estado.
- Justo encima de la vista que cambia, con una sola pestaña elegida y su vista debajo.
- Cada pestaña con una etiqueta de una a tres palabras que nombra su vista, sin punto final y entera: si no caben, la fila se desplaza, nunca se recorta el texto.
- Las pestañas en el mismo orden y con el mismo nombre cada vez que se entra en la pantalla.
- Si una vista no tiene nada, la pestaña sigue ahí y su vista lo dice con un EmptyState.

### Nunca

- Para las secciones principales de la app: eso es el BottomNav.
- Para los pasos de un proceso que se recorren en orden: eso es un Stepper.
- Para elegir un valor que se guarda, como una talla o un plazo: eso es un RadioGroup o una SelectionCard, o un SegmentedButton si son de dos a cinco opciones cortas y homogéneas a la vista.
- Con una sola vista, o con más de cinco: con más hace falta otra forma de organizar el contenido.
- Una pestaña deshabilitada, o que aparece y desaparece según lo que haya dentro.
- Para filtrar una lista: los filtros cambian lo que se ve dentro de la misma vista y van en Tag.

## Implementación por plataforma

### iOS

Estado en iOS según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| UIKit | beta | 0.2.0 | 29/11/2026 | Vista propia del DSDD (DSTabs), una UIScrollView horizontal con una UIStackView de DSTab y la línea divisoria, con los colores y medidas de los tokens (por confirmar con desarrollo) |
| SwiftUI | beta | 0.2.0 | 29/11/2026 | Vista propia del DSDD (DSTabs), un ScrollView horizontal con un HStack de DSTab y la línea divisoria, con los colores y medidas de los tokens (por confirmar con desarrollo) |

#### Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` del `DSTabs` | `.accessibilityIdentifier` |
| `bindings.value` | Propiedad `value: String`; la pestaña elegida se calcula de ella | Parámetro `selection: Binding<String>` |
| `config.fullWidth` | Propiedad `fullWidth: Bool`: la `UIStackView` con `distribution = .fillEqually` y del ancho de la vista | Parámetro `fullWidth: Bool`: cada `DSTab` con `.frame(maxWidth: .infinity)` |
| `accessibility.label` | `accessibilityLabel` del `DSTabs` | `.accessibilityLabel` |
| `events.onValueChange` | Cierre `onValueChange: (String) -> Void`, o `UIControl.Event.valueChanged` | El `Binding` de `selection`, o `.onChange(of: selection)` |

#### Solo en esta plataforma

- **Es la misma pestaña de marca que en Android y en Web** (decisión del responsable del DSDD, 29/11/2026): la fila de pestañas con la línea del indicador debajo de la elegida, el contador en línea y los colores y medidas de `tabs.*` y `tab.*`, en Coppel Light y en Coppel Dark. No es el control segmentado del sistema: producción ya usa en iOS una pestaña propia igual a la de Android.
- **De dos a cinco pestañas que se desplazan** y nunca se recortan, como en Android: sin `config.fullWidth`, cada pestaña mide lo que su texto y la fila se desplaza con el dedo si no caben; con él, se reparten el ancho y, si no caben, la fila se desplaza igual.
- **Al elegir una pestaña que estaba fuera**, la fila se desplaza hasta enseñarla entera en `tabs.scroll-duration` con `tabs.scroll-easing` (`scrollRectToVisible` o `ScrollViewReader.scrollTo`); sin movimiento si la persona tiene activado Reducir movimiento (`UIAccessibility.isReduceMotionEnabled`, `accessibilityReduceMotion`).
- Deslizar la vista con el dedo para cambiar de pestaña (`UIPageViewController`, o `TabView` con `.tabViewStyle(.page)`) es opcional y lo decide la pantalla: no cambia el contrato. Si se usa, cambiar de pestaña al deslizar emite `onValueChange` igual.

#### Área táctil y texto

- Cada pestaña: su área táctil, la pestaña entera, con `tab.height` de alto; nunca menos de 44 × 44 pt. Las pestañas van seguidas, con `tabs.gap` entre ellas, y sus áreas no se pisan.
- **Dynamic Type:** la etiqueta crece con el tamaño de texto del sistema (`UIFontMetrics`, o `.font` con `relativeTo:`); la pestaña crece con ella y la fila se desplaza. Nunca se recorta: una línea, sin `lineBreakMode = .byTruncatingTail` ni `.truncationMode`.

#### Reglas de la plataforma

- No se usa `UISegmentedControl` ni `Picker` con `pickerStyle(.segmented)` o `.menu`: el Tabs es el del DSDD, igual que en Android.
- Va arriba de la vista que cambia, debajo de la barra de navegación, nunca dentro de ella.
- Los colores y medidas salen de los tokens `tabs.*` y `tab.*`, y los del contador, de `counter-badge.inline.*`; nunca el `tintColor` de la app ni un color del sistema.
- La línea divisoria es una vista de `tabs.border-width` de alto en `tabs.border`; el indicador de la elegida, una de `tab.indicator-height` en `tab.selected.indicator.default`, que se desliza a la pestaña elegida en `tab.transition-duration`, sin movimiento con Reducir movimiento.
- Sin pestañas deshabilitadas (`isEnabled = false`, `.disabled`): si una vista no tiene nada, lo dice la vista.

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.** Los colores y medidas salen de los tokens (`tab.selected.indicator.default` → `DSTokens.tabSelectedIndicatorDefault`).

#### SwiftUI · Ficha de producto

```swift
DSTabs(selection: $vista, accessibilityLabel: "Información del producto") {
    DSTab(value: "description", label: "Descripción")
    DSTab(value: "specs", label: "Especificaciones")
    DSTab(value: "reviews", label: "Opiniones", count: 128, countLabel: "128 opiniones")
}
.accessibilityIdentifier("product-detail-tabs")
```

#### UIKit · Pedidos por estado, cinco vistas que se desplazan

```swift
let estados = DSTabs(items: [
    DSTab(value: "in-progress", label: "En curso", count: 2, countLabel: "2 pedidos en curso"),
    DSTab(value: "to-pick-up", label: "Por recoger"),
    DSTab(value: "delivered", label: "Entregados"),
    DSTab(value: "returns", label: "Devoluciones"),
    DSTab(value: "cancelled", label: "Cancelados"),
])
estados.value = "in-progress"
estados.accessibilityLabel = "Mis pedidos"
estados.accessibilityIdentifier = "orders-tabs"
estados.onValueChange = { mostrar($0) }
```

## Traducción a Figma

Component set `Tabs`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `fullWidth` | variante | `false` · `true` | `config.fullWidth` |
| `value` | variante | valores de ejemplo | `bindings.value` |

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `tabs`: 5 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 20/11/2026 · Sale del TabList de Android (V1.0 y V1.1) e iOS y de los Tabs de Web (v2.1.0, con `line`, `enclosed`, `unstyled`, `soft-rounded` y `solid-rounded`, tres tamaños e icono a la izquierda) de producción. Se toman como inventario de casos y no como referencia de calidad: se pidió construir la mejor versión con los tokens actuales.
- 20/11/2026 · **Un componente en las tres plataformas** (caso 1 de la norma; decisión del responsable del DSDD del 15/11/2026 en `_por-plataforma.md`). En iOS lo pinta el sistema: el control segmentado, que es lo que las HIG piden para cambiar de vista dentro de una pantalla, y la norma prevé que la plataforma cambie «lo que pinta el propio sistema operativo (el teclado, un selector nativo)» (`_norma-contrato.md:217`). Por eso el Tab, la pestaña, va en `not-applicable` en iOS, como la opción del Select.
- 20/11/2026 · **Hasta cinco pestañas, que se desplazan y nunca se recortan** (decisión del responsable del DSDD). Producción documentaba de 2 a 6 columnas, recomendaba la elipsis en iOS y limitó Android a 2 en la V1.1 por esfuerzo: las tres se descartan. En iOS, de dos a cuatro, el límite del control segmentado en las HIG.
- 20/11/2026 · **En iOS, con más de cuatro vistas, un selector de menú** (decisión del responsable del DSDD): la pantalla usa el `Picker` de estilo `.menu` en SwiftUI, o un `UIButton` con `menu` y `showsMenuAsPrimaryAction` en UIKit, en lugar del control segmentado. Android y Web siguen con pestañas. El menú enseña la vista elegida en el botón y las demás al abrirlo, y también lo pinta el sistema, sin tokens del DSDD.
- 20/11/2026 · **Un solo estilo, sin variantes ni tamaños.** Las cinco variantes de Chakra que tenía Web (`line`, `enclosed`, `unstyled`, `soft-rounded`, `solid-rounded`) y sus tres tamaños dicen lo mismo: cuál es la vista elegida. Material 3 y Spectrum resuelven las pestañas con la línea debajo de la elegida, y es la que tenían Android e iOS. Un solo alto, `tab.height`, que es además el área táctil de las apps.
- 20/11/2026 · **Sin flechas de desplazamiento.** Con cinco pestañas como mucho, en escritorio caben; en el teléfono la fila se desplaza con el dedo, y la pestaña cortada en el borde dice que hay más, como las pestañas desplazables de Material 3. Con el teclado, las flechas llevan a cada pestaña y la fila la enseña.
- 20/11/2026 · **Sin pestañas deshabilitadas.** Lo pedía la documentación de accesibilidad de iOS de producción («No deshabilitar tabs; si no hay contenido, mostrar mensaje dentro de la sección»): una pestaña que no se puede abrir no explica por qué, y la vista vacía sí puede decirlo. La vista vacía lo dice con un EmptyState.
- 20/11/2026 · **Cambiar de vista no es elegir un valor** (resuelve la fila del control segmentado de `_por-plataforma.md`): el Tabs cambia lo que se ve y no guarda nada; elegir entre pocas opciones que se guardan es un RadioGroup o una SelectionCard. En iOS los dos se parecen porque el sistema usa el mismo control, pero el componente del DSDD es el Tabs.
- 20/11/2026 · **Si cada vista es otra página**, con su dirección y su carga completa, no es un Tabs: es navegación con enlaces. Un Tabs puede guardar la vista en la dirección (`?vista=opiniones`) para volver o compartir, y sigue siendo un Tabs.
- 23/11/2026 · **En iOS lo pinta el sistema, y el contrato lo dice** (`systemRendered`, norma 1.4.0; decisión del responsable del DSDD, CDS-T72). Los tokens del Tabs son de Web y Android: en iOS el generador ya no crea sus variables, que nada usaba, y la spec y la ficha lo dicen con su motivo.
- 29/11/2026 · **En iOS, el Tabs es de marca, igual que en Android** (decisión del responsable del DSDD, CDS-T72). Sustituye la parte de iOS de las decisiones del 20/11 sobre el componente en las tres plataformas (el control segmentado y el Tab en `not-applicable`), el límite de dos a cuatro y el selector de menú con más de cuatro vistas, la frase de iOS de «Cambiar de vista no es elegir un valor», y la del 23/11 sobre `systemRendered`. Producción ya usa en iOS una pestaña propia igual a la de Android (el TabList `3:4`, con su subrayado, los rasgos `.button` y `.selected` y 44 × 44 pt), y casi toda la app es igual en las dos plataformas. En iOS rigen las mismas reglas que en Android: de dos a cinco pestañas que se desplazan y nunca se recortan, con el contador en línea, y el Tab aplica en iOS. Desaparece el selector de menú, que solo existía por el límite de cuatro del control segmentado. Es el criterio general del DSDD desde este día: todo componente es de marca e igual en las dos apps, y al sistema solo va lo que pinta el sistema operativo (teclados, barras del sistema, alertas, hojas de acciones, la hoja de compartir). El contrato deja de llevar `systemRendered`, que se queda en la norma sin ningún componente que lo use.
- 20/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 13/12/2026 · **Elegir un valor también puede ser un SegmentedButton** (CDS-T126; frontera decidida por el responsable del DSDD el 13/12/2026, como la de Lyft): elige un valor entre dos y cinco opciones cortas y homogéneas, todas a la vista. No filtra, no navega ni cambia el contenido de la pantalla: eso sigue siendo del Tabs, y la decisión del 20/11/2026 «Cambiar de vista no es elegir un valor» sigue valiendo. Se añade donde la Definición dice qué es elegir un valor y en «Cuándo no usarlo», en su sitio y sin mover ninguna línea. Contrato 0.3.1.
- 15/12/2026 · **La pestaña elegida, en azul** (CDS-T76): su etiqueta pasa a `text.selected`. Por qué, en las decisiones del Tab. El contador sigue neutro,
  porque cuenta lo que hay y no avisa, y la línea de debajo de la fila se queda en todas: marca dónde acaban las pestañas y empieza la vista.

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión, desde el TabList de iOS de producción como inventario de casos: es el control segmentado del sistema, de dos a cuatro segmentos y sin contador, y con más de cuatro vistas, el selector de menú (decisión del responsable del DSDD) |
| 0.2.0 | 29/11/2026 | Beta | El Tabs de iOS es de marca, igual que el de Android (decisión del responsable del DSDD): la fila de pestañas con el indicador, el contador en línea y los tokens `tabs.*` y `tab.*`, de dos a cinco pestañas que se desplazan. Se retiran el control segmentado y el selector de menú |
| 0.2.1 | 13/12/2026 | Beta | El SegmentedButton, en «Cuándo no usarlo» como forma de elegir un valor, en la guía y el contrato 0.3.1 (CDS-T126). Sin cambios en esta plataforma |
| 0.2.2 | 15/12/2026 | Beta | La etiqueta de la pestaña elegida, en `text.selected` (CDS-T76). Cambia el token, no el código |

## Contrato completo · JSON

Contenido íntegro de `componentes/tabs/tabs.contrato.json`, con SHA-1 `cf87081af254b04bed17f0592e385dccfe64b716`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.4.0",
  "id": "tabs",
  "name": "Tabs",
  "version": "0.3.2",
  "category": "navigation",
  "description": "Cambia entre vistas del mismo contenido dentro de una pantalla, como la descripción, las especificaciones y las opiniones de un producto, sin salir de ella: enseña una sola vista a la vez y dice cuál es.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "beta"
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "description": "La fila de pestañas, sobre una línea divisoria de todo su ancho. Sin config.fullWidth, cada pestaña mide lo que su texto; si no caben todas, la fila se desplaza en horizontal y el texto nunca se recorta. Con nombre accesible (accessibility.label)."
    },
    {
      "name": "items",
      "kind": "slot",
      "required": true,
      "interactive": true,
      "description": "De dos a cinco pestañas, cada una un Tab, en el orden en que se leen las vistas. Solo una es la elegida: la de la vista que se ve debajo."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, product-detail-tabs)."
  },
  "data": [],
  "bindings": [
    {
      "name": "value",
      "type": "string",
      "changeEvent": "onValueChange",
      "part": "items",
      "description": "El data.value de la pestaña elegida, la de la vista que se ve. La persona lo cambia al pulsar otra pestaña o al llegar a ella con las flechas del teclado: se emite onValueChange con el valor nuevo, y quien usa el componente enseña esa vista y lo guarda."
    }
  ],
  "config": [
    {
      "name": "fullWidth",
      "type": "boolean",
      "default": false,
      "part": "container",
      "description": "Las pestañas se reparten el ancho del contenedor a partes iguales, como las fijas de Material 3. Solo cuando caben todas sin recortar ninguna: si no caben, la fila se desplaza igual que sin él."
    }
  ],
  "state": [],
  "interactions": {},
  "accessibility": {
    "role": "tablist",
    "keyboard": [
      "navigate",
      "activate"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "required": true,
        "part": "container",
        "description": "Nombre accesible de la lista de pestañas, que dice de qué son las vistas («Información del producto», «Mis pedidos»). Si encima hay un título visible que lo dice, se toma de él."
      }
    ]
  },
  "events": [
    {
      "name": "onValueChange",
      "type": "event",
      "payload": "string",
      "description": "Se emite al elegir una pestaña que no es la elegida, con su data.value: al pulsarla o al llegar a ella con las flechas del teclado. Es el aviso de cambio de bindings.value. No se emite al pulsar la que ya está elegida."
    }
  ],
  "constraints": [],
  "rules": {
    "always": [
      "Para cambiar entre dos y cinco vistas del mismo contenido dentro de una pantalla: la ficha de producto, Mi cuenta, el Crédito Coppel, los pedidos por estado.",
      "Justo encima de la vista que cambia, con una sola pestaña elegida y su vista debajo.",
      "Cada pestaña con una etiqueta de una a tres palabras que nombra su vista, sin punto final y entera: si no caben, la fila se desplaza, nunca se recorta el texto.",
      "Las pestañas en el mismo orden y con el mismo nombre cada vez que se entra en la pantalla.",
      "Si una vista no tiene nada, la pestaña sigue ahí y su vista lo dice con un EmptyState."
    ],
    "never": [
      "Para las secciones principales de la app: eso es el BottomNav.",
      "Para los pasos de un proceso que se recorren en orden: eso es un Stepper.",
      "Para elegir un valor que se guarda, como una talla o un plazo: eso es un RadioGroup o una SelectionCard, o un SegmentedButton si son de dos a cinco opciones cortas y homogéneas a la vista.",
      "Con una sola vista, o con más de cinco: con más hace falta otra forma de organizar el contenido.",
      "Una pestaña deshabilitada, o que aparece y desaparece según lo que haya dentro.",
      "Para filtrar una lista: los filtros cambian lo que se ve dentro de la misma vista y van en Tag."
    ]
  }
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/tabs/tabs.contrato.json` | `cf87081af254b04bed17f0592e385dccfe64b716` |
| `componentes/tabs/tabs.guia.md` | `23b0579b2c9f095fa193008e9fdc252457733c96` |
| `componentes/tabs/tabs.ios.md` | `aca31730b59e12ebbee1db5323de346a84d29d72` |
| `tokens/componentes/tabs.tokens.json` | `d45482f726db6a91087e46ab110537fbe1dce624` |
| `componentes/tab/tab.contrato.json` | `6ff2418aaa45b35da7f4873955b9368a436b5be7` |
| `componentes/tab/tab.guia.md` | `5dc4d4b67240c2005c42191b4171d50e3ad5a120` |
| `componentes/tab/tab.ios.md` | `fea89b33759ce27b7d4064d3ab44f06d325519ce` |
| `tokens/componentes/tab.tokens.json` | `aca4ec1076b2fdf1f419a4e981b065e0ffdfa94b` |
