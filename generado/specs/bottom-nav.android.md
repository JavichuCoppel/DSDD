# BottomNav · Android

**Versión del contrato:** 0.4.0 · **Categoría:** navigation · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** XML (Views), Jetpack Compose

## Propósito y alcance

Lleva de una sección principal de la app a otra con un toque, desde una barra fija abajo de la pantalla que dice en qué sección se está.

> **Borrador.** Propuesta de /dsdd (16/11/2026) sobre el BottomNav de producción de Android y de iOS. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El BottomNav lleva de una sección principal de la app a otra con un toque. Es una barra fija abajo de la pantalla, con tres a cinco destinos, y dice en qué sección se está: la persona cambia de sección sin volver atrás y sin perder el sitio en cada una.

```ejemplo
five-destinations count: Navegación principal
```

Cada destino es un BottomNavItem, su hijo (`partOf`): icono, etiqueta y, si hace falta, un CounterBadge. La barra guarda cuál es el elegido (`bindings.value`) y avisa al cambiar (`onValueChange`) o al pulsar otra vez el elegido (`onReselect`).

Es **exclusivo de las apps**: en web, la navegación principal va en la cabecera (`notApplicable`). Dónde acaba y empieza su vecino:

- Las pestañas cambian de vista **dentro** de una pantalla; el BottomNav cambia de **sección** de la app.
- El Stepper ordena los pasos de un proceso; el BottomNav no tiene orden que seguir.
- Un menú lleva a muchos sitios poco usados; el BottomNav, a pocos que se usan a menudo. Por eso «Menú» puede ser uno de sus destinos.

Esta spec se genera desde `componentes/bottom-nav/bottom-nav.contrato.json`, `componentes/bottom-nav/bottom-nav.guia.md`, `componentes/bottom-nav/bottom-nav.android.md`, `tokens/componentes/bottom-nav.tokens.json`, `componentes/bottom-nav-item/bottom-nav-item.contrato.json`, `componentes/bottom-nav-item/bottom-nav-item.guia.md`, `componentes/bottom-nav-item/bottom-nav-item.android.md`, `tokens/componentes/bottom-nav-item.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

La barra principal de la app de Coppel, en las pantallas de primer nivel de cada sección:

- **Cinco destinos:** Inicio, Tienda, Mi crédito, Mi cuenta y Menú. Producción la documenta como variante (`items=5`), sin decir a quién se enseña, y llama
  «Departamentos» al segundo, que con cinco destinos no cabe en una línea.
- **Cuatro destinos:** Inicio, Tienda, Mi cuenta y Menú.
- **Sin sesión iniciada:** el destino de la cuenta se llama «Iniciar sesión» y lleva a entrar; con la sesión, «Mi cuenta». Es la misma
  sección con otra etiqueta, que pone quien usa el componente (`data.label` del destino): no es una propiedad de la barra.
- **Novedades en una sección:** su destino lleva un CounterBadge en el icono, el punto si basta con saber que hay algo nuevo.

Producción documenta estos usos: dar acceso directo a las secciones más importantes, navegar entre ellas sin perder el contexto ni volver a la principal, tenerlas siempre visibles abajo y al alcance del pulgar, y simplificar una app con varias áreas de contenido (tiendas en línea, banca móvil) frente a un menú lateral o una navegación jerárquica.

**Contenido de las etiquetas** (las guías de contenido de producción):

- La etiqueta dice la sección, clara y en lenguaje de la persona («Inicio», «Mi cuenta»), sin tecnicismos ni abreviaturas.
- Una o dos palabras (`data.label` lleva `maxWords: 2`), solo la primera letra en mayúscula salvo los nombres de marca («Crédito Coppel»).
- Nada genérico como «Más» u «Otras», ni en negativo.
- La misma palabra en Android y en iOS, y la misma que el título de su pantalla: quien pulsa «Mi cuenta» llega a «Mi cuenta». Los nombres
  los decide el equipo de producto; los de esta guía son ejemplos.
- El icono acompaña a la etiqueta y es reconocible: la misma idea en las dos.
- Lo más importante, en el centro o al principio; «Menú», al final.

### Cuándo usarlo

- Para las secciones principales de la app, de tres a cinco, que la persona usa a menudo y en cualquier orden.
- En todas las pantallas de primer nivel de esas secciones, siempre en el mismo sitio y con los mismos destinos en el mismo orden.
- Un solo destino elegido, el de la sección que se ve; al pulsarlo otra vez, vuelve al principio de esa sección.
- Cada destino con su icono y su etiqueta, de una o dos palabras, sin punto final y que quepa en una línea.
- Si un destino tiene novedades, su CounterBadge en el icono: el punto si la cifra no ayuda a decidir.

### Cuándo no usarlo

- Con menos de tres destinos o más de cinco: con dos van mejor unas pestañas, y con más hace falta un menú.
- Para acciones como buscar, compartir o añadir al carrito: un destino lleva a una sección, no hace algo.
- Para pasos de un proceso o para filtrar contenido: eso son un Stepper o unas pestañas dentro de la pantalla.
- Con destinos que aparecen, desaparecen o cambian de orden según la pantalla o la sesión.
- Iconos sin etiqueta, ni etiquetas recortadas con puntos suspensivos.
- En flujos que necesitan la pantalla entera, como el pago, un formulario largo o una hoja abierta: ahí se oculta.
- En web: allí la navegación principal va en la cabecera.

## Anatomía

```ejemplo
five-destinations count: Navegación principal
```

1. **Contenedor** (`container`): la barra, de todo el ancho de la pantalla, en `bottom-nav.bg`, con la línea divisoria de arriba en `bottom-nav.border` y `bottom-nav.border-width`. Se alarga por debajo hasta el borde de la pantalla, detrás de la barra del sistema o del indicador de inicio: los destinos quedan encima de esa zona segura.
2. **Destinos** (`destinations`): de tres a cinco BottomNavItem, en una fila y del mismo ancho. Cada uno lleva su indicador, su icono, su etiqueta y, si hace falta, su CounterBadge: su anatomía está en la parte con contrato propio.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | La barra, fija abajo de la pantalla y de todo su ancho, con el fondo de superficie y una línea divisoria arriba. Se alarga por debajo hasta el borde de la pantalla, detrás de la barra o del indicador de inicio del sistema. |
| `destinations` | slot | Siempre | Sí | De tres a cinco destinos, cada uno un BottomNavItem, en una fila y del mismo ancho. Solo uno es el elegido: el de la sección en la que se está. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la barra para los tests (por ejemplo, app-bottom-nav).

### data · lo que muestra o lleva

Sin propiedades en esta parte.

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `value` | string | — | `onValueChange` | `destinations` | El data.value del destino elegido, el de la sección que se ve. La persona lo cambia al pulsar otro destino: se emite onValueChange con el valor nuevo, quien usa el componente enseña esa sección y lo guarda. |

### config · cómo es

Sin propiedades en esta parte.

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `tablist` · teclado: `navigate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | `Navegación principal` | No | `container` | — | Nombre accesible de la barra: la distingue de otras navegaciones de la pantalla. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onValueChange` | event · lleva `string` | — | — | No | — | — | Se emite al pulsar un destino que no es el elegido, con su data.value. Es el aviso de cambio de bindings.value. |
| `onReselect` | event · lleva `string` | — | — | No | — | — | Se emite al pulsar el destino que ya está elegido, con su data.value: quien usa el componente vuelve al principio de esa sección, arriba del todo o a su primera pantalla, como hacen Android e iOS. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

Ninguna.

## Partes con contrato propio

### BottomNavItem · `bottom-nav-item`

Lleva a una sección principal de la app desde el BottomNav, con su icono y su etiqueta. Nunca se usa suelto: vive dentro de la barra, que es quien guarda el destino elegido.

> **Borrador.** Propuesta de /dsdd (16/11/2026) sobre el `_Nav` del BottomNav de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El BottomNavItem es un destino del BottomNav: el icono y la etiqueta de una sección de la app, con la píldora que dice si es la sección que se ve y, si hace falta, un CounterBadge. **Nunca se usa suelto.** Quien sabe qué destino está elegido es la barra: el destino solo dice si es el elegido (`state.selected`).

En Figma, su máster se llama `.BottomNavItem` y no aparece en el panel de recursos: se edita desde la instancia del BottomNav.

Es **parte del BottomNav** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía de la barra. Su contrato es la API de cada destino, y se lee en la spec y en la ficha del BottomNav.

#### Anatomía

1. **Contenedor** (`container`): la columna entera del destino, del ancho que le toca en la barra. Se pulsa en cualquier punto, no solo en el icono. Arriba, `bottom-nav-item.padding-top`; abajo, `bottom-nav-item.padding-bottom`.
2. **Indicador** (`indicator`): la píldora de `bottom-nav-item.indicator-width` por `bottom-nav-item.indicator-height` y radio `bottom-nav-item.radius`, en `bottom-nav-item.<situación>.indicator.bg`. Rellena en el destino elegido; transparente en los demás, salvo con el cursor encima o al pulsar.
3. **Icono** (`icon`): `data.icon`, de `bottom-nav-item.icon-size`, centrado en el indicador y en `bottom-nav-item.<situación>.indicator.icon`. Decorativo.
4. **Contador** (`counter`): opcional, con `data.count` mayor que 0. Es un CounterBadge, `number` o `dot` según `config.counterVariant`, anclado a la esquina superior final del icono con sus propios tokens (`counter-badge.*`).
5. **Etiqueta** (`label`): `data.label`, a `bottom-nav-item.gap` del indicador, centrada, en una línea, en `bottom-nav-item.<situación>.label.text` y con `bottom-nav-item.font-size`. Sin elegir, en `bottom-nav-item.font-weight`; elegida, en `bottom-nav-item.selected-font-weight`.

**Otros tokens del componente.** Tipografía: `bottom-nav-item.font-family`, `bottom-nav-item.line-height`. Movimiento: `bottom-nav-item.transition-easing`. Medidas: `bottom-nav-item.padding-horizontal`. Qué pinta cada uno lo dice su descripción en `bottom-nav-item.tokens.json`.

#### Variantes y jerarquías

El BottomNavItem no tiene variantes ni tamaños. Su situación la da la barra: elegido (`state.selected`) o no. Su contador elige entre la cifra y el punto del CounterBadge con `config.counterVariant`.

#### API

##### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | Sí | El destino entero: la columna con el indicador, el icono y la etiqueta. Se pulsa en cualquier punto, no solo en el icono. |
| `indicator` | indicator | Siempre | No | La píldora detrás del icono. De un azul claro en el destino elegido; en los demás es transparente y solo se ve con el cursor encima o al pulsar. |
| `icon` | icon | Siempre | No | El icono de la sección, de la librería del DSDD, centrado en el indicador. Es decorativo: el destino se llama por su etiqueta. |
| `counter` | indicator | Con `data.count` | No | Es un CounterBadge, number o dot según config.counterVariant, anclado a la esquina superior final del icono. Solo aparece con data.count mayor que 0. |
| `label` | text | Siempre | No | El nombre de la sección, debajo del indicador, centrado y en una línea. En el destino elegido, en seminegrita. |

##### componentId · lo da quien lo usa

Obligatorio. Identificador del destino para los tests (por ejemplo, app-bottom-nav-home).

##### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `value` | string | — | — | Sí | — | — | El valor que identifica el destino dentro de la barra («home»). No se pinta: es lo que recibe onValueChange del BottomNav y lo que guarda su bindings.value. |
| `icon` | icon | — | — | Sí | `icon` | — | El icono de la sección, de la librería del DSDD (home, mosaic-view, credit-coppel-logo, user-profile, hamburguer-menu). El mismo en reposo y elegido. |
| `count` | number | — | — | No | `counter` | — | Cuántas novedades hay en la sección, un entero: es el data.count de su CounterBadge. Con 0 o sin valor no se enseña nada. |
| `label` | string | — | — | Sí | `label` | — | El nombre de la sección, sin punto final («Inicio», «Mi cuenta»). Tiene que caber en una línea: no se recorta. Como mucho, 2 palabras. |

##### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

##### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `counterVariant` | enum | `number` · `dot` | `dot` | No | `counter` | `counter-badge.number.*` · `counter-badge.dot.*` | El config.variant del CounterBadge: dot, el punto, cuando basta con saber que hay novedades; number, la cifra, cuando ayuda a decidir si entrar. |

##### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `selected` | boolean | — | `false` | No | `indicator` | `bottom-nav-item.selected.*` | Si es el destino de la sección que se ve: su data.value es el bindings.value del BottomNav. Lo pone la barra: no se cambia destino por destino. Se ve en tres señales a la vez: la etiqueta en seminegrita, el icono y la etiqueta del color de acción y la píldora de azul claro. |

##### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `container` | `hover` · `press` · `keyboard-focus` |

##### accessibility · lo que se anuncia

Rol `tab` · teclado: `activate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | — | — | Nombre accesible cuando tiene que ser distinto de data.label. |
| `countLabel` | string | — | — | No | `counter` | — | Lo que cuenta el CounterBadge, con su plural («2 avisos nuevos», «Hay novedades»): es su accessibility.label, y se lee detrás de la etiqueta del destino («Mi cuenta, 2 avisos nuevos»). |

##### events · qué avisa

Sin propiedades en esta parte.

##### validation · cómo se valida

No aplica: solo se validan los campos.

##### constraints · reglas que comprueba una máquina

Ninguna.

#### Estados

| Estado | Qué pasa |
|---|---|
| Sin elegir | `state.selected` en `false`: indicador transparente, icono y etiqueta en `text.body.secondary`, etiqueta en 400. |
| Elegido | `state.selected` en `true`: indicador en `bottom-nav-item.selected.indicator.bg`, un azul claro, icono en `bottom-nav-item.selected.indicator.icon` encima, etiqueta en el color de acción y en 600. Lo pone la barra con su `bindings.value`. |
| Hover y pulsado | En todo el destino. El indicador toma `bottom-nav-item.<situación>.indicator.bg.hover` y `.active`: en el elegido cambia el icono y, al pulsar, también la píldora; en los demás aparece el sombreado. |
| Foco de teclado | El anillo `bottom-nav-item.<situación>.focus-ring`, de `bottom-nav-item.focus-ring.width`, alrededor del destino. |

#### Accesibilidad

- Rol `tab`, con su estado, elegido o no, y su posición en la barra («2 de 5»). El nombre accesible es `data.label`; `accessibility.label` solo si tiene que ser distinto.
- El icono es decorativo y no se anuncia. El CounterBadge no se anuncia aparte: su `accessibility.countLabel` se añade al nombre del destino («Mi cuenta, 2 avisos nuevos»).
- Activar el destino con foco (`activate`) es pulsarlo: Intro o Espacio con teclado, y doble toque con el lector de pantalla.
- El estado elegido no depende solo del color: la etiqueta pasa a seminegrita, y la píldora la acompaña. Los contrastes, en la guía del BottomNav.
- Todo el destino responde al puntero: el área es la de la columna, nunca menor que la mínima de cada plataforma.
- No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

##### En Android

- **Nivel WCAG:** AA · **Rol:** `Role.Tab`, con `selected` en la semántica del destino elegido.

**TalkBack**

- Lee la etiqueta, «seleccionado» si lo está, la posición y, con contador, su `accessibility.countLabel`.
- El icono no se anuncia: `contentDescription = null` en el icono.

#### Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `bottom-nav-item.unselected.indicator.bg.default` | color | `action.tertiary.bg.default` | #000000 · 0 % | #000000 · 0 % | — |
| `bottom-nav-item.unselected.indicator.bg.hover` | color | `surface.background.subtle` | #E3E3E3 | #1A1A1A | — |
| `bottom-nav-item.unselected.indicator.bg.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | — |
| `bottom-nav-item.unselected.indicator.icon.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `bottom-nav-item.unselected.indicator.icon.hover` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `bottom-nav-item.unselected.indicator.icon.active` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `bottom-nav-item.unselected.label.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `bottom-nav-item.unselected.label.text.hover` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `bottom-nav-item.unselected.label.text.active` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `bottom-nav-item.unselected.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado, alrededor del destino. |
| `bottom-nav-item.selected.indicator.bg.default` | color | `surface.selected` | #CAD2F3 | #060A1E | — |
| `bottom-nav-item.selected.indicator.bg.hover` | color | `surface.selected` | #CAD2F3 | #060A1E | — |
| `bottom-nav-item.selected.indicator.bg.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | — |
| `bottom-nav-item.selected.indicator.icon.default` | color | `action.secondary.text.default` | #1C42E8 | #A1AFEF | — |
| `bottom-nav-item.selected.indicator.icon.hover` | color | `action.secondary.text.hover` | #1430A9 | #CAD2F3 | — |
| `bottom-nav-item.selected.indicator.icon.active` | color | `action.secondary.text.active` | #102375 | #EBEEF9 | — |
| `bottom-nav-item.selected.label.text.default` | color | `action.secondary.text.default` | #1C42E8 | #A1AFEF | — |
| `bottom-nav-item.selected.label.text.hover` | color | `action.secondary.text.hover` | #1430A9 | #CAD2F3 | — |
| `bottom-nav-item.selected.label.text.active` | color | `action.secondary.text.active` | #102375 | #EBEEF9 | — |
| `bottom-nav-item.selected.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado, alrededor del destino. |
| `bottom-nav-item.indicator-width` | dimension | `spacing.56` | 56px | 56px | Ancho del indicador. |
| `bottom-nav-item.indicator-height` | dimension | `spacing.32` | 32px | 32px | Alto del indicador. |
| `bottom-nav-item.radius` | dimension | `rounded.full` | 999px | 999px | Radio del indicador: una píldora. |
| `bottom-nav-item.icon-size` | dimension | `size.icon.lg` | 24px | 24px | Tamaño del icono. |
| `bottom-nav-item.gap` | dimension | `spacing.4` | 4px | 4px | Del indicador a la etiqueta. |
| `bottom-nav-item.padding-top` | dimension | `spacing.12` | 12px | 12px | Del borde de arriba de la barra al indicador. |
| `bottom-nav-item.padding-bottom` | dimension | `spacing.16` | 16px | 16px | De la etiqueta al borde de abajo de la barra, antes de la zona segura del sistema. |
| `bottom-nav-item.padding-horizontal` | dimension | `spacing.4` | 4px | 4px | Margen a cada lado de la etiqueta, dentro de su columna. |
| `bottom-nav-item.font-size` | dimension | `font-size.label.sm` | 12px | 12px | Tamaño de la etiqueta. |
| `bottom-nav-item.font-family` | fontFamily | `typeface.label` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `bottom-nav-item.font-weight` | fontWeight | `font-weight.body` | 400 | 400 | Peso de la etiqueta de un destino sin elegir. |
| `bottom-nav-item.selected-font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso de la etiqueta del destino elegido: la señal que no depende del color. |
| `bottom-nav-item.line-height` | number | `line-height.label` | 1.3 | 1.3 | — |
| `bottom-nav-item.focus-ring.width` | dimension | `focus.width` | 2px | 2px | — |
| `bottom-nav-item.focus-ring.offset` | dimension | `focus.offset` | 2px | 2px | — |
| `bottom-nav-item.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | Lo que tarda el indicador en aparecer al elegir el destino. |
| `bottom-nav-item.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | — |

#### Implementación en Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML (Views) | beta | 0.1.0 | 16/11/2026 | MenuItem del menú del BottomNavigationView, con su BadgeDrawable |
| Jetpack Compose | beta | 0.1.0 | 16/11/2026 | NavigationBarItem de Material 3, con el DsCounterBadge en un BadgedBox |

##### Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` de la vista del destino (por confirmar) | `Modifier.testTag` |
| `data.value` | `android:id` del `MenuItem` | Parámetro `value` |
| `data.icon` | `android:icon` del `MenuItem` | Parámetro `icon` |
| `data.count` | `getOrCreateBadge(id).number` | Parámetro `count`, que pinta el `DsCounterBadge` dentro de un `BadgedBox` |
| `data.label` | `android:title` del `MenuItem` | Parámetro `label` |
| `config.counterVariant` | `BadgeDrawable` con número o sin él (`clearNumber`) | Parámetro `counterVariant`, el `variant` del `DsCounterBadge` |
| `state.selected` | `isChecked` del `MenuItem`: lo pone la barra | `selected`: su `value` es el de la barra |
| `accessibility.label` | `contentDescription` del `MenuItem` | `Modifier.semantics { contentDescription = … }` |
| `accessibility.countLabel` | `BadgeDrawable.setContentDescriptionNumberless` y `setContentDescriptionQuantityStringsResource` | Parámetro `countLabel`, el `accessibilityLabel` del `DsCounterBadge` |

##### Área táctil y texto

- **Área táctil:** la columna entera del destino, con 48 × 48 dp como mínimo. El indicador no crece: crece la columna, que mide lo que su área.
- **Texto escalable:** la etiqueta, en sp, crece con el tamaño de fuente del sistema y pasa a dos líneas si no cabe en una. Nunca se recorta.

##### Reglas de la plataforma

- Solo dentro de un `DsBottomNav`.
- El contador es el `DsCounterBadge` del DSDD con sus tokens (`counter-badge.*`), no el `Badge` de Material con sus colores: en XML, el `BadgeDrawable` toma `counter-badge.number.bg.default` y `counter-badge.number.text.default`.
- La píldora es el indicador activo de Material 3 con los tokens del DSDD: aparece con `bottom-nav-item.transition-duration`.
- El efecto de pulsación es el sombreado del indicador (`bottom-nav-item.<situación>.indicator.bg.active`), no la onda de Material sobre toda la columna.

#### Ejemplos de uso

##### XML · Un destino del menú, con contador

```
<item
    android:id="@+id/account"
    android:icon="@drawable/ds_ic_user_profile"
    android:title="Mi cuenta" />
```

```
bottomNav.getOrCreateBadge(R.id.account).apply {
    number = 2
    setContentDescriptionQuantityStringsResource(R.plurals.avisos_nuevos)
}
```

##### Jetpack Compose · Un destino con contador

```
DsBottomNavItem(
    value = "account",
    icon = DsIcons.UserProfile,
    label = "Mi cuenta",
    count = 2,
    counterVariant = DsCounterBadgeVariant.Dot,
    countLabel = "2 avisos nuevos",
    modifier = Modifier.testTag("app-bottom-nav-account"),
)
```

#### Traducción a Figma

Component set `.BottomNavItem`, en la página de `BottomNav`: el punto delante lo saca del panel de recursos, porque no se usa suelto.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `counterVariant` | variante | `number` · `dot` | `config.counterVariant` |
| `selected` | variante | `false` · `true` | `state.selected` |
| `state` | variante | los estados de la plataforma | interactions |
| `icon` | cambio de instancia | un recurso de [DSDD] Icons, Spots & Assets | `data.icon` |
| `showCount` | booleano | — | `data.count`: enseña `counter` |
| `label` | texto | — | `data.label` |

**Sin propiedad propia en Figma:**

- `data.value`: no tiene parte, no se pinta

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `bottom-nav-item`: 37 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

#### Reglas: siempre y nunca

##### Siempre

- Dentro de un BottomNav, siempre: la barra guarda el destino elegido y avisa del cambio.
- Icono y etiqueta juntos, y la etiqueta dice la sección, sin punto final.
- Todo el destino se pulsa, no solo el icono.
- Con data.count, también accessibility.countLabel, que dice qué cuenta el CounterBadge.

##### Nunca

- Un destino suelto, fuera de un BottomNav.
- Un icono sin etiqueta, o una etiqueta recortada.
- Un icono distinto en reposo y elegido: lo que cambia es el color, la píldora y el peso de la etiqueta.
- Más de un CounterBadge en el mismo destino.

#### Decisiones

- 16/11/2026 · Sale del `_Nav` de producción (Android y iOS, `isActive` true o false). Es hijo del BottomNav y no se usa suelto: lo hacen así Compose (`NavigationBarItem` dentro de `NavigationBar`) y SwiftUI (`Tab` dentro de `TabView`). En Figma, su máster lleva un punto delante (`.BottomNavItem`), como el `_Nav` de producción.
- 16/11/2026 · El valor que identifica el destino es `data.value`, obligatorio y sin `part`, como el del Radio: es lo que recibe `onValueChange` de la barra.
- 16/11/2026 · `isActive` pasa a `state.selected`, el nombre de la norma para la opción elegida de un grupo (SelectionCardOption).
- 16/11/2026 · El contador es un CounterBadge (regla 31): sus tokens no se repiten aquí. `config.counterVariant` es su `config.variant`, y por defecto `dot`, como dice la guía del CounterBadge para una pestaña de la barra de navegación.
- 16/11/2026 · Sin estado deshabilitado: una sección a la que no se puede ir no es un destino. Material 3 lo admite; producción no lo tenía.
- 16/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 15/12/2026 · **La píldora del elegido, en `surface.selected`, y su icono en azul** (decisión del responsable del DSDD, CDS-T76). Por qué y con qué contrastes, en las decisiones del BottomNav.

#### Preguntas abiertas

Ninguna.

#### Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 16/11/2026 | Beta | Primera versión, propuesta de /dsdd |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 15/12/2026 | Beta | Píldora del elegido en `surface.selected` e icono en azul (CDS-T76). Cambian los tokens, no el código |

#### Contrato completo · JSON

Contenido íntegro de `componentes/bottom-nav-item/bottom-nav-item.contrato.json`, con SHA-1 `6d8cdf4ca799f8f572fb93a13cc431f9910b845d`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.1.0",
  "id": "bottom-nav-item",
  "name": "BottomNavItem",
  "version": "0.3.0",
  "category": "navigation",
  "description": "Lleva a una sección principal de la app desde el BottomNav, con su icono y su etiqueta. Nunca se usa suelto: vive dentro de la barra, que es quien guarda el destino elegido.",
  "partOf": "bottom-nav",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "not-applicable",
    "android": "beta",
    "ios": "beta"
  },
  "notApplicable": {
    "web": "Es parte del BottomNav, que no existe en web: allí la navegación principal va en la cabecera."
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "interactive": true,
      "description": "El destino entero: la columna con el indicador, el icono y la etiqueta. Se pulsa en cualquier punto, no solo en el icono."
    },
    {
      "name": "indicator",
      "kind": "indicator",
      "required": true,
      "description": "La píldora detrás del icono. De un azul claro en el destino elegido; en los demás es transparente y solo se ve con el cursor encima o al pulsar."
    },
    {
      "name": "icon",
      "kind": "icon",
      "required": true,
      "description": "El icono de la sección, de la librería del DSDD, centrado en el indicador. Es decorativo: el destino se llama por su etiqueta."
    },
    {
      "name": "counter",
      "kind": "indicator",
      "presentWhen": "data.count",
      "description": "Es un CounterBadge, number o dot según config.counterVariant, anclado a la esquina superior final del icono. Solo aparece con data.count mayor que 0."
    },
    {
      "name": "label",
      "kind": "text",
      "required": true,
      "description": "El nombre de la sección, debajo del indicador, centrado y en una línea. En el destino elegido, en seminegrita."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador del destino para los tests (por ejemplo, app-bottom-nav-home)."
  },
  "data": [
    {
      "name": "value",
      "type": "string",
      "required": true,
      "description": "El valor que identifica el destino dentro de la barra («home»). No se pinta: es lo que recibe onValueChange del BottomNav y lo que guarda su bindings.value."
    },
    {
      "name": "icon",
      "type": "icon",
      "required": true,
      "part": "icon",
      "description": "El icono de la sección, de la librería del DSDD (home, mosaic-view, credit-coppel-logo, user-profile, hamburguer-menu). El mismo en reposo y elegido."
    },
    {
      "name": "count",
      "type": "number",
      "part": "counter",
      "description": "Cuántas novedades hay en la sección, un entero: es el data.count de su CounterBadge. Con 0 o sin valor no se enseña nada."
    },
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "label",
      "maxWords": 2,
      "description": "El nombre de la sección, sin punto final («Inicio», «Mi cuenta»). Tiene que caber en una línea: no se recorta."
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "counterVariant",
      "type": "enum",
      "values": [
        "number",
        "dot"
      ],
      "default": "dot",
      "part": "counter",
      "tokens": [
        "counter-badge.number.*",
        "counter-badge.dot.*"
      ],
      "description": "El config.variant del CounterBadge: dot, el punto, cuando basta con saber que hay novedades; number, la cifra, cuando ayuda a decidir si entrar."
    }
  ],
  "state": [
    {
      "name": "selected",
      "type": "boolean",
      "default": false,
      "part": "indicator",
      "tokens": [
        "bottom-nav-item.selected.*"
      ],
      "description": "Si es el destino de la sección que se ve: su data.value es el bindings.value del BottomNav. Lo pone la barra: no se cambia destino por destino. Se ve en tres señales a la vez: la etiqueta en seminegrita, el icono y la etiqueta del color de acción y la píldora de azul claro."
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
        "description": "Lo que cuenta el CounterBadge, con su plural («2 avisos nuevos», «Hay novedades»): es su accessibility.label, y se lee detrás de la etiqueta del destino («Mi cuenta, 2 avisos nuevos»)."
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
      "Dentro de un BottomNav, siempre: la barra guarda el destino elegido y avisa del cambio.",
      "Icono y etiqueta juntos, y la etiqueta dice la sección, sin punto final.",
      "Todo el destino se pulsa, no solo el icono.",
      "Con data.count, también accessibility.countLabel, que dice qué cuenta el CounterBadge."
    ],
    "never": [
      "Un destino suelto, fuera de un BottomNav.",
      "Un icono sin etiqueta, o una etiqueta recortada.",
      "Un icono distinto en reposo y elegido: lo que cambia es el color, la píldora y el peso de la etiqueta.",
      "Más de un CounterBadge en el mismo destino."
    ]
  }
}
```

## Variantes y jerarquías

El BottomNav no tiene variantes: solo cambia cuántos destinos lleva, de tres a cinco, y cuál está elegido. Todos los destinos tienen la misma jerarquía y el mismo ancho, que es el de la barra entre su número de destinos.

```ejemplo
five-destinations: Cinco destinos
four-destinations: Cuatro destinos
three-destinations: Tres destinos
```

En los ejemplos pintados de esta guía, la primera palabra es el número de destinos, no una variante, y los nombres de los destinos son de ejemplo.

## Estados

```ejemplo
five-destinations: Inicio elegido
five-destinations hover: Con el cursor en otro destino
five-destinations press: Pulsando otro destino
five-destinations focus: Con el foco de teclado en otro destino
```

| Estado | Qué pasa |
|---|---|
| Un destino elegido | El de `bindings.value`: su indicador toma `bottom-nav-item.selected.indicator.bg`, un azul claro, con el icono encima en `bottom-nav-item.selected.indicator.icon`, y la etiqueta pasa al color de acción y a seminegrita. |
| Cambiar de destino | Pulsar otro destino emite `onValueChange` con su `data.value`; quien usa la barra cambia de sección y guarda el valor nuevo. La píldora aparece en `bottom-nav-item.transition-duration`. |
| Volver a pulsar el elegido | Emite `onReselect`: la sección vuelve a su principio. No cambia `bindings.value`. |
| Hover y pulsado | En cada destino, el indicador se sombrea (`bottom-nav-item.<situación>.indicator.bg.hover` y `.active`). |
| Foco de teclado | El anillo `bottom-nav-item.<situación>.focus-ring` alrededor del destino. |

La barra no tiene estado deshabilitado: una sección a la que no se puede ir no es un destino.

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `bottom-nav.bg` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo de la barra, el de una superficie elevada: en Coppel Dark se separa del fondo de la pantalla. |
| `bottom-nav.border` | color | `border.subtle` | #C9C9C9 | #4A4A4A | La línea divisoria de arriba, que separa la barra del contenido que pasa por debajo. Decorativa. |
| `bottom-nav.border-width` | dimension | `border-width.1` | 1px | 1px | Grosor de la línea divisoria. |

## Contenido

El contrato no fija límites de texto.

## Accesibilidad

- La barra se anuncia como un grupo de pestañas (rol `tablist`) con su nombre, `accessibility.label`: «Navegación principal» por defecto. Cada destino es una pestaña (`tab`) con su posición («2 de 5») y su estado, elegido o no.
- El nombre de cada destino es su etiqueta; el icono es decorativo. Con CounterBadge, su `accessibility.countLabel` se lee detrás («Mi cuenta, 2 avisos nuevos»).
- El destino elegido se distingue por tres señales, y una no es de color: la etiqueta en seminegrita (600 frente a 400), el icono y la etiqueta en azul, y la píldora detrás del icono. La píldora es un fondo suave que no llega a 3:1 contra la barra (tabla de abajo): no basta para decir cuál es el elegido, y por eso nunca va sola. El icono y la etiqueta, que son lo que hay que leer, dan 4,5:1 o más. El color de la etiqueta elegida y el de las demás dan 1,26:1 entre sí: solo por el color no se distinguirían.
- Contraste, con la fórmula de WCAG 2.2 (control: #767676 sobre blanco da 4,54:1), sobre `bottom-nav.bg`:

| Texto o gráfico | Coppel Light | Coppel Dark |
|---|---|---|
| Etiqueta e icono sin elegir (`text.body.secondary`) | 8,86 | 6,62 |
| Etiqueta elegida (`action.secondary.text.default`) | 7,01 | 6,40 |
| Píldora elegida contra la barra (`surface.selected`) | 1,50 | 1,45 |
| Icono elegido sobre la píldora, en reposo, con el cursor y al pulsar | 4,68 · 6,92 · 6,51 | 9,25 · 13,11 · 11,93 |
| Contador sobre la píldora, en reposo y al pulsar (`surface.notification.default`) | 5,08 · 3,59 | 7,35 · 5,18 |
| Icono sin elegir sobre el sombreado pulsado (`surface.states.active-subtle`) | 4,18 | 6,74 |
| Anillo de foco (`focus.color.default`) | 7,01 | 4,31 |

- Cada destino se pulsa entero, en toda su columna: el área es la de la columna, nunca menor que la mínima de cada plataforma.
- Con el texto grande del sistema, la etiqueta no se recorta: Android la parte en dos líneas e iOS enseña el visor de contenido grande al mantener pulsado. Lo dice el documento de cada plataforma.
- Comprobado: los contrastes de la tabla, medidos sobre los tokens de la fuente; la etiqueta más larga de producción, medida en Chrome. No se ha probado con TalkBack ni con VoiceOver, ni en dispositivo: esta guía no lo certifica.

### En Android

- **Nivel WCAG:** AA · **Rol:** `tablist`. Compose y Views no tienen un rol de grupo de pestañas para la barra: se anuncia como un contenedor con su `contentDescription`, y cada destino lleva `Role.Tab` y su estado.

**TalkBack**

- Lee cada destino con su etiqueta, su estado («seleccionado») y su posición («2 de 5»); el CounterBadge, detrás de la etiqueta.
- Doble toque activa el destino. Con teclado externo, Tab y las flechas pasan entre destinos e Intro activa.

## Reglas: siempre y nunca

### Siempre

- Para las secciones principales de la app, de tres a cinco, que la persona usa a menudo y en cualquier orden.
- En todas las pantallas de primer nivel de esas secciones, siempre en el mismo sitio y con los mismos destinos en el mismo orden.
- Un solo destino elegido, el de la sección que se ve; al pulsarlo otra vez, vuelve al principio de esa sección.
- Cada destino con su icono y su etiqueta, de una o dos palabras, sin punto final y que quepa en una línea.
- Si un destino tiene novedades, su CounterBadge en el icono: el punto si la cifra no ayuda a decidir.

### Nunca

- Con menos de tres destinos o más de cinco: con dos van mejor unas pestañas, y con más hace falta un menú.
- Para acciones como buscar, compartir o añadir al carrito: un destino lleva a una sección, no hace algo.
- Para pasos de un proceso o para filtrar contenido: eso son un Stepper o unas pestañas dentro de la pantalla.
- Con destinos que aparecen, desaparecen o cambian de orden según la pantalla o la sesión.
- Iconos sin etiqueta, ni etiquetas recortadas con puntos suspensivos.
- En flujos que necesitan la pantalla entera, como el pago, un formulario largo o una hoja abierta: ahí se oculta.
- En web: allí la navegación principal va en la cabecera.

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML (Views) | beta | 0.1.0 | 16/11/2026 | BottomNavigationView de Material Components, con un menú de destinos y colores por token |
| Jetpack Compose | beta | 0.1.0 | 16/11/2026 | NavigationBar de Material 3, con un DsBottomNavItem por destino |

#### Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` (por confirmar) | `Modifier.testTag` |
| `bindings.value` | `selectedItemId`: el id del `MenuItem` del destino elegido | Parámetro `value`, con el estado elevado a quien usa la barra |
| `accessibility.label` | `contentDescription` de la barra | `Modifier.semantics { contentDescription = … }` |
| `events.onValueChange` | `setOnItemSelectedListener` | Parámetro `onValueChange: (String) -> Unit` |
| `events.onReselect` | `setOnItemReselectedListener` | Parámetro `onReselect: (String) -> Unit` |

#### Solo en esta plataforma

- **Zona segura:** la barra se dibuja hasta el borde de abajo, detrás de la barra de navegación del sistema (pantalla de borde a borde), y sus destinos quedan encima de ella: en Compose, `windowInsets = NavigationBarDefaults.windowInsets`; en XML, el `BottomNavigationView` ya aplica el relleno de la zona segura.

#### Convenciones de navegación

- **Alineación del título:** no tiene título: es la barra de destinos de abajo, y el título de la pantalla es del TopBar.
- **Volver:** el gesto o el botón de volver del sistema vuelve atrás dentro de la sección y, en la primera pantalla de una sección que no es Inicio, lleva a Inicio. Pulsar el destino elegido vuelve a la primera pantalla de su sección y sube el scroll (`onReselect`). Lo gestiona quien usa la barra con su navegación (Navigation Compose o el `NavController`).
- **Título grande:** no tiene.
- **Menú de acciones:** no tiene: de tres a cinco destinos, todos a la vista y sin «Más».

#### Área táctil y texto

- **Área táctil:** cada destino, su columna entera, del ancho que le toca en la barra y del alto de la barra, con 48 × 48 dp como mínimo.
- **Texto escalable:** la etiqueta, en sp, crece con el tamaño de fuente del sistema. Si no cabe en una línea, pasa a dos y la barra crece: nunca se recorta con puntos suspensivos.

#### Reglas de la plataforma

- Los colores salen de los tokens `bottom-nav.*` y `bottom-nav-item.*`: en Compose, `NavigationBarDefaults` con `containerColor = bottom-nav.bg`, `tonalElevation` a cero y la línea divisoria dibujada arriba; en XML, `itemIconTint` e `itemTextColor` con un `ColorStateList` por estado, `itemActiveIndicatorStyle` con `bottom-nav-item.selected.indicator.bg` y `bottom-nav-item.radius`, y `elevation` a cero.
- Las etiquetas se ven siempre, en todos los destinos: `alwaysShowLabel = true` en Compose y `labelVisibilityMode = labeled` en XML.
- Los destinos son de tres a cinco. `BottomNavigationView` no admite más de cinco y lanza una excepción con el sexto.
- La barra se oculta en los flujos que necesitan la pantalla entera; no se oculta al hacer scroll.

## Ejemplos de uso

#### XML · Barra con cinco destinos

```
<com.google.android.material.bottomnavigation.BottomNavigationView
    android:id="@+id/bottomNav"
    android:tag="app-bottom-nav"
    android:contentDescription="Navegación principal"
    app:menu="@menu/bottom_nav"
    app:labelVisibilityMode="labeled"
    app:itemIconTint="@color/bottom_nav_item_indicator_icon"
    app:itemTextColor="@color/bottom_nav_item_label_text"
    app:itemActiveIndicatorStyle="@style/Ds.BottomNavItem.Indicator" />
```

```
bottomNav.setOnItemSelectedListener { item -> abrirSeccion(item.itemId); true }
bottomNav.setOnItemReselectedListener { item -> volverAlPrincipio(item.itemId) }
```

#### Jetpack Compose · Barra con cinco destinos

```
DsBottomNav(
    value = seccion,
    onValueChange = { seccion = it },
    onReselect = { volverAlPrincipio(it) },
    modifier = Modifier.testTag("app-bottom-nav"),
) {
    DsBottomNavItem(value = "home", icon = DsIcons.Home, label = "Inicio")
    DsBottomNavItem(value = "store", icon = DsIcons.MosaicView, label = "Tienda")
    DsBottomNavItem(value = "credit", icon = DsIcons.CreditCoppelLogo, label = "Mi crédito")
    DsBottomNavItem(value = "account", icon = DsIcons.UserProfile, label = "Mi cuenta", count = 2, countLabel = "2 avisos nuevos")
    DsBottomNavItem(value = "menu", icon = DsIcons.HamburguerMenu, label = "Menú")
}
```

## Traducción a Figma

Component set `BottomNav`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `value` | variante | valores de ejemplo | `bindings.value` |

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `bottom-nav`: 3 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 16/11/2026 · **Exclusivo de las apps** (caso 2 de la norma), decisión del responsable del DSDD del 15/11/2026: la web móvil de Coppel navega desde la cabecera. Web en `not-applicable`, sin documento.
- 16/11/2026 · **Barra y destino, dos contratos.** Cada destino lleva icono, etiqueta, contador y su estado elegido, y la norma no tiene listas de objetos en `data`: el destino es un hijo con `partOf`, como el Radio del RadioGroup y el NavigationBarItem de Compose. La barra guarda el destino elegido en `bindings.value`, como el RadioGroup.
- 16/11/2026 · **Una sola anatomía en Android y en iOS: la píldora de Material 3 también en iOS.** El mismo nombre promete el mismo aspecto, y la barra de pestañas clásica de iOS marca el destino solo con el tinte: el color de la etiqueta elegida y el de las demás dan 1,26:1, y eso es depender del color (WCAG 1.4.1). La píldora rellena es una señal de forma, y la barra de pestañas de iOS 26 ya enseña una cápsula detrás del elegido. Lo que cambia por sistema (zona segura, texto grande, cómo se pinta la barra) está en el documento de cada plataforma.
- ~~16/11/2026 · La píldora, rellena de `action.primary.bg`: 7,01:1 en Light y 2,82:1 en Dark, apoyada en Dark en el icono y en la seminegrita.~~ Sustituida el mismo día por la siguiente: el responsable del sistema de diseño no la aceptó, porque un indicador de estado necesita 3:1 contra la barra él solo (WCAG 1.4.11) y la seminegrita no lo suple.
- ~~16/11/2026 · **La píldora, rellena de `action.secondary.border` (decisión del responsable del sistema de diseño: 3:1 o más en los dos temas y en los tres estados).** Material 3 la pinta tonal, y el gris de producción (#F3F3F3) también lo era: `surface.selected` sobre la barra da 1,50:1 en Coppel Light y 1,29:1 en Coppel Dark. `action.primary.bg` da 2,82:1 en Dark en reposo, y aún menos con el cursor (1,94) y al pulsar (1,31), porque en Dark oscurece contra una barra oscura. `action.secondary.border` es el mismo azul de acción en Light (7,01, 10,37 y 13,82) y en Dark aclara en vez de oscurecer (4,31, 6,40 y 9,07): cumple en los seis casos sin un semántico nuevo. El icono, `icon.inverse`, el mismo en los tres estados: blanco en Light y azul marino en Dark, con 5,28:1 o más.~~ Sustituida el 15/12/2026: la píldora pasa a un azul claro.
- 16/11/2026 · **La píldora no es un IconButton.** No se compone, por la regla 31 leída al revés: lo que se pulsa es el destino entero, con su rol de pestaña y su foco, y un IconButton dentro sería un segundo control con su propio rol y su propio foco. Además no tiene su forma (una píldora más ancha que alta frente al círculo de `size.control.*`) y solo existe en el destino elegido.
- ~~16/11/2026 · **`action.secondary.border` y no `indicator.fill`, el relleno del paso actual del Stepper.** Los dos valen lo mismo en reposo (7,01 en Light y 4,31 en Dark), pero `indicator` no tiene cursor ni pulsado. El destino es un control, y sus tres estados salen de una sola familia de acción.~~ Sin objeto desde el 15/12/2026: la píldora ya no lleva un color de acción.
- 16/11/2026 · **La etiqueta, a 12 (`font-size.label.sm`) y no a 8.** Producción la bajó a 8 px «para poder leer completa la palabra»: a ese tamaño no se lee en un teléfono. Se sube al tamaño de etiqueta del sistema, y el texto que no cabe se resuelve acortando la etiqueta, no encogiéndola (`openQuestions`).
- 16/11/2026 · **La etiqueta elegida, en seminegrita (`font-weight.label`, 600), y las demás en 400.** Es la señal del estado que no depende del color.
- 16/11/2026 · **El mismo icono en reposo y elegido.** La librería del DSDD no tiene la versión rellena de cada icono de los destinos, y el cambio ya lo dicen la píldora, el color y el peso.
- 16/11/2026 · **Una línea divisoria arriba (`border.subtle`) y sin sombra.** Producción tenía dos sombras distintas (0 0 4 al 8 % en el componente y 0 -6 24 en su documentación); una sombra hacia arriba no se ve en Coppel Dark, y la línea sí.
- 16/11/2026 · **De tres a cinco destinos, y no una propiedad `items`.** El número lo dan los destinos que pone quien usa la barra; producción tenía 4 y 5 como variantes. Lo mismo `isLoggedIn`: «Iniciar sesión» o «Mi cuenta» es la etiqueta de un destino.
- 16/11/2026 · **`onReselect`.** Pulsar el destino elegido vuelve al principio de la sección, como en Android e iOS; producción no lo documentaba.
- 16/11/2026 · **Contador: un CounterBadge** (regla 31), anclado al icono, y no un punto propio. Sus colores y medidas son los suyos (`counter-badge.*`); el destino solo dice cuántas novedades hay y si se ve la cifra o el punto. Producción no tenía contador.
- 16/11/2026 · **Las barras del sistema no son partes del componente.** La barra de navegación de Android y el indicador de inicio de iOS, que producción dibujaba dentro del componente, los pinta el sistema: el BottomNav se alarga por detrás y respeta su zona segura.
- 16/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 17/11/2026 · **Norma 1.3.0 y convenciones de navegación** (CDS-T33). Los documentos de Android e iOS declaran sus cuatro convenciones: sin título, cómo se vuelve (y qué hace pulsar el destino elegido), sin título grande y sin menú. En iOS 26 la píldora se queda: lo que cambia por plataforma es el comportamiento, no el aspecto.
- 15/12/2026 · **La píldora del elegido, en azul claro (`surface.selected`)** (decisión del responsable del DSDD, CDS-T76). Rellena de azul de acción pesaba más que el
  resto de la barra, y el contador rojo se perdía encima, a 1,09:1 en Coppel Light; ahora da 5,08:1. Sustituye a la regla de los 3:1 del 16/11/2026: la
  píldora baja a 1,50:1 y 1,45:1 contra la barra, y el elegido lo dicen el icono y la etiqueta en azul y la etiqueta en seminegrita. Se descarta quitarla:
  el cambio de color solo, como en producción, deja la diferencia en 1,26:1.
- 15/12/2026 · **Los nombres de los destinos los decide el producto** (decisión del responsable del DSDD, CDS-T76); la guía da la regla: una o dos palabras, en una línea,
  iguales en las dos apps y en el título de su pantalla. Con cinco destinos, cada uno deja 64 dp a su nombre en un teléfono de 360.
- 15/12/2026 · **Con el cursor, un destino sin elegir va en gris (`surface.background.subtle`)** (CDS-T76): el azul claro que llevaba es ahora el del elegido.

## Preguntas abiertas

- ¿Cuándo hay cuatro destinos y cuándo cinco? Producción añade «Mi crédito» sin decir a quién.
- ¿Qué destinos llevan CounterBadge, y con número o con punto?

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 16/11/2026 | Beta | Primera versión, propuesta de /dsdd |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 09/12/2026 | Beta | Nombres de token del código de ejemplo, los que genera `herramientas/tokens` (CDS-T116, F3) |
| 0.2.2 | 15/12/2026 | Beta | La píldora del destino elegido, en `surface.selected`, con el icono y la etiqueta en azul (CDS-T76). Cambian los tokens, no el código |

## Contrato completo · JSON

Contenido íntegro de `componentes/bottom-nav/bottom-nav.contrato.json`, con SHA-1 `3d68058f03ba1b9d5cae03cbf09f7d4a09d83381`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.3.0",
  "id": "bottom-nav",
  "name": "BottomNav",
  "version": "0.4.0",
  "category": "navigation",
  "description": "Lleva de una sección principal de la app a otra con un toque, desde una barra fija abajo de la pantalla que dice en qué sección se está.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "not-applicable",
    "android": "beta",
    "ios": "beta"
  },
  "notApplicable": {
    "web": "En web la navegación principal va en la cabecera: la web móvil de Coppel no usa barra inferior."
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "description": "La barra, fija abajo de la pantalla y de todo su ancho, con el fondo de superficie y una línea divisoria arriba. Se alarga por debajo hasta el borde de la pantalla, detrás de la barra o del indicador de inicio del sistema."
    },
    {
      "name": "destinations",
      "kind": "slot",
      "required": true,
      "interactive": true,
      "description": "De tres a cinco destinos, cada uno un BottomNavItem, en una fila y del mismo ancho. Solo uno es el elegido: el de la sección en la que se está."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la barra para los tests (por ejemplo, app-bottom-nav)."
  },
  "data": [],
  "bindings": [
    {
      "name": "value",
      "type": "string",
      "changeEvent": "onValueChange",
      "part": "destinations",
      "description": "El data.value del destino elegido, el de la sección que se ve. La persona lo cambia al pulsar otro destino: se emite onValueChange con el valor nuevo, quien usa el componente enseña esa sección y lo guarda."
    }
  ],
  "config": [],
  "state": [],
  "interactions": {},
  "accessibility": {
    "role": "tablist",
    "keyboard": [
      "navigate"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "default": "Navegación principal",
        "part": "container",
        "description": "Nombre accesible de la barra: la distingue de otras navegaciones de la pantalla."
      }
    ]
  },
  "events": [
    {
      "name": "onValueChange",
      "type": "event",
      "payload": "string",
      "description": "Se emite al pulsar un destino que no es el elegido, con su data.value. Es el aviso de cambio de bindings.value."
    },
    {
      "name": "onReselect",
      "type": "event",
      "payload": "string",
      "description": "Se emite al pulsar el destino que ya está elegido, con su data.value: quien usa el componente vuelve al principio de esa sección, arriba del todo o a su primera pantalla, como hacen Android e iOS."
    }
  ],
  "constraints": [],
  "rules": {
    "always": [
      "Para las secciones principales de la app, de tres a cinco, que la persona usa a menudo y en cualquier orden.",
      "En todas las pantallas de primer nivel de esas secciones, siempre en el mismo sitio y con los mismos destinos en el mismo orden.",
      "Un solo destino elegido, el de la sección que se ve; al pulsarlo otra vez, vuelve al principio de esa sección.",
      "Cada destino con su icono y su etiqueta, de una o dos palabras, sin punto final y que quepa en una línea.",
      "Si un destino tiene novedades, su CounterBadge en el icono: el punto si la cifra no ayuda a decidir."
    ],
    "never": [
      "Con menos de tres destinos o más de cinco: con dos van mejor unas pestañas, y con más hace falta un menú.",
      "Para acciones como buscar, compartir o añadir al carrito: un destino lleva a una sección, no hace algo.",
      "Para pasos de un proceso o para filtrar contenido: eso son un Stepper o unas pestañas dentro de la pantalla.",
      "Con destinos que aparecen, desaparecen o cambian de orden según la pantalla o la sesión.",
      "Iconos sin etiqueta, ni etiquetas recortadas con puntos suspensivos.",
      "En flujos que necesitan la pantalla entera, como el pago, un formulario largo o una hoja abierta: ahí se oculta.",
      "En web: allí la navegación principal va en la cabecera."
    ]
  },
  "openQuestions": [
    "¿Cuándo hay cuatro destinos y cuándo cinco? Producción añade «Mi crédito» sin decir a quién.",
    "¿Qué destinos llevan CounterBadge, y con número o con punto?"
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/bottom-nav/bottom-nav.contrato.json` | `3d68058f03ba1b9d5cae03cbf09f7d4a09d83381` |
| `componentes/bottom-nav/bottom-nav.guia.md` | `6bcbe589660a272ad5df07878590e53abb945292` |
| `componentes/bottom-nav/bottom-nav.android.md` | `9e821b0ed5ba928a1d73d57f6993f50b7750967a` |
| `tokens/componentes/bottom-nav.tokens.json` | `6800e9b6ab329690f1969b04df46b4ab64506cd3` |
| `componentes/bottom-nav-item/bottom-nav-item.contrato.json` | `6d8cdf4ca799f8f572fb93a13cc431f9910b845d` |
| `componentes/bottom-nav-item/bottom-nav-item.guia.md` | `05c26717825534b8b2f66e4db4e84ae93d74b841` |
| `componentes/bottom-nav-item/bottom-nav-item.android.md` | `217b17322cd8985755f164d0b828efb9159d6ad6` |
| `tokens/componentes/bottom-nav-item.tokens.json` | `9a704c03023a9e62f951043e3ff8c2cb6b830dc7` |
