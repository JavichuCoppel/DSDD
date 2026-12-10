# EmptyState · Android

**Versión del contrato:** 0.1.0 · **Categoría:** feedback · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** XML, Jetpack Compose

## Propósito y alcance

Explica por qué no hay nada que enseñar en una pantalla, una sección o una tarjeta, y ofrece la salida: el carrito vacío, una búsqueda sin resultados, la primera vez sin pedidos o lo que no se pudo cargar.

> **Borrador.** Propuesta del 20/11/2026, sin aprobar. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El EmptyState explica a quien usa la pantalla por qué no hay nada que enseñar y le ofrece la salida. Ocupa el sitio del contenido que falta: el carrito o los favoritos vacíos, una búsqueda o unos filtros sin resultados, la primera vez en Mis pedidos o en el historial de Crédito Coppel, o lo que no se pudo cargar por la conexión o por el servidor. Dice qué está vacío, por qué o qué se puede hacer, y, si hay algo que hacer, lo ofrece con un botón.

Dónde acaba y empieza su vecino más parecido. Mientras el contenido se carga, lo que se ve es un Skeleton o un Spinner, no un EmptyState. Un error que no quita el contenido de la pantalla es un Alert, y el de una acción que se puede repetir, un Toast. Una Table sin filas lleva su propio mensaje (`data.emptyMessage` de la Table). El EmptyState es para cuando el contenido no está y en su lugar hay que explicar algo.

```ejemplo
default lg icon description action: Tu carrito está vacío
```

Esta spec se genera desde `componentes/empty-state/empty-state.contrato.json`, `componentes/empty-state/empty-state.guia.md`, `componentes/empty-state/empty-state.android.md`, `tokens/componentes/empty-state.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

Los vacíos de Coppel hoy, con los textos de la Guía de escritura y de Mensajes de error:

| Caso | Talla | Spot o icono | Título | Texto | Acciones |
|---|---|---|---|---|---|
| Carrito vacío | lg | `spot / cart` · `cart` | «Tu carrito está vacío» | «Agrega productos y aquí los verás antes de pagar» | «Ver productos» |
| Favoritos vacíos | lg | `heart-favorites-outline` en las dos tallas (spot por crear) | «Aún no tienes favoritos» | «Toca el corazón de un producto para guardarlo aquí» | «Ver productos» |
| Sin resultados | lg | `spot / loupe` · `loupe-search` | «No encontramos resultados para “tenis rojos”» | «Prueba con otras palabras o con algo más general» | «Ver categorías» y, si hay filtros, «Limpiar filtros» |
| Primera vez sin pedidos | lg | `spot / boxes` · `package` | «Aún no tienes pedidos» | «Cuando compres algo, aquí verás dónde va» | «Ver productos» |
| Historial de Crédito Coppel sin movimientos | lg | `credit-coppel-logo` en las dos tallas (spot por crear) | «Aún no tienes movimientos en tu Crédito Coppel» | «Cuando compres con tu crédito, aquí verás tus compras y tus pagos» | «Ver productos» |
| Sin conexión | lg o sm | `spot / error` · `disconnect` | «No tienes conexión a internet» | «Revisa tu red e inténtalo de nuevo» | «Reintentar» |
| No se pudo cargar | lg o sm | `spot / error` · `alert-info` | «No pudimos cargar tus pedidos» | «Inténtalo de nuevo en unos minutos» | «Reintentar» |
| Sin notificaciones | sm | `spot / notification` · `notifications` | «Aún no tienes notificaciones» | «Aquí verás el estado de tus pedidos y tus pagos» | Ninguna |

En una pantalla hay un EmptyState por vacío. Si una pantalla tiene varias secciones vacías, cada una lleva el suyo en `sm`, y la pantalla entera, ninguno.

### Cuándo usarlo

```ejemplo
default lg icon description actions: No encontramos resultados para “tenis rojos”
default sm icon description: Aún no tienes notificaciones
```

- Para el sitio de un contenido que no hay: un carrito o unos favoritos vacíos, una búsqueda o unos filtros sin resultados, la primera vez sin pedidos, o lo que no se pudo cargar.
- `data.title` dice qué está vacío o qué falló, y `data.description`, por qué o qué hacer, con las palabras de la Guía de escritura.
- `lg` con su spot cuando ocupa la pantalla; `sm` con su icono dentro de una sección o una tarjeta.
- Una acción principal que saca de ahí, con el verbo de lo que hace: «Ver productos», «Reintentar».
- Sin acciones cuando no hay nada que hacer, como en «Aún no tienes notificaciones».
- En lo que no se pudo cargar, «Reintentar» como acción principal.

### Cuándo no usarlo

```ejemplo
default lg: Ocurrió un error
```

- Mientras se carga: eso es un Skeleton o un Spinner.
- Para un error de una acción que se puede repetir: eso es un Toast; y para uno que impide seguir sin quitar el contenido, un Alert.
- Dentro de una Table sin filas: la tabla ya tiene su `data.emptyMessage`.
- Una acción secundaria sin principal, o más de dos acciones.
- Dos EmptyState en la misma pantalla para el mismo vacío.
- Un título que no dice qué pasó, como «Ocurrió un error»: el texto de la Guía de escritura dice qué falta y qué hacer.
- Un spot que no sea de la biblioteca del DSDD, o uno de otra marca: los de BanCoppel y Coppel Max se reservan a sus productos.

## Anatomía

```ejemplo
default lg icon description actions: No encontramos resultados para “tenis rojos”
```

1. **Contenedor** (`container`): el bloque centrado, sin superficie propia: toma la de lo que lo contiene. Relleno `empty-state.size.<talla>.padding-vertical` y `padding-horizontal`, y ancho hasta `empty-state.size.<talla>.max-width`.
2. **Ilustración** (`illustration`): opcional, con `data.illustration`. Un spot en `lg` y un icono en `sm`, de la biblioteca del DSDD (un caso sin spot lleva su icono también en `lg`), a `empty-state.size.<talla>.illustration-size`. La línea va en `empty-state.illustration.icon.default` y el círculo de color del spot, en `empty-state.illustration.accent`. Es decorativa.
3. **Título** (`title`): `data.title`, con `empty-state.title.text.default` y `empty-state.size.<talla>.title-typography`. Es un encabezado del nivel de `accessibility.headingLevel`.
4. **Descripción** (`description`): opcional, con `data.description`, en `empty-state.description.text.default` y `empty-state.size.<talla>.description-typography`.
5. **Acción principal** (`primary-action`): opcional, con `data.primaryActionLabel`. Es un Button primary, `md` en `lg` y `sm` en `sm`, con sus tokens (`button.primary.*`). Al pulsarlo se emite `onPrimaryActionPress`.
6. **Acción secundaria** (`secondary-action`): opcional, con `data.secondaryActionLabel`, solo si hay principal. Es un Button secondary de la misma talla (`button.secondary.*`), a la derecha de la principal; si no caben en una fila, se apilan a todo el ancho con la principal arriba. Al pulsarlo se emite `onSecondaryActionPress`.

Todo va centrado. Del dibujo al título hay `empty-state.size.<talla>.illustration-gap`; del título al texto, `text-gap`; de los textos a las acciones, `actions-gap`, y entre las dos acciones, `action-gap`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | El bloque centrado que ocupa el sitio del contenido que falta. No tiene superficie propia: se apoya en la de la pantalla, la sección o la tarjeta que lo contiene. Su relleno, sus separaciones y su ancho máximo salen de config.size. |
| `illustration` | icon | Con `data.illustration` | No | El dibujo que dice de un vistazo qué falta: un spot de la biblioteca del DSDD en lg, a su tamaño de 48, y un icono en sm. Un caso que aún no tiene spot lleva en lg su icono a ese mismo tamaño. Es decorativo: lo que dice ya lo dice el título. |
| `title` | text | Siempre | No | El encabezado: qué está vacío o qué no se pudo cargar, en una frase. |
| `description` | text | Con `data.description` | No | El texto bajo el título: por qué está vacío y qué se puede hacer. |
| `primary-action` | control | Con `data.primaryActionLabel` | Sí | Es un Button primary, md en lg y sm en sm, con sus tokens: la salida principal, como «Ver productos» o «Reintentar». |
| `secondary-action` | control | Con `data.secondaryActionLabel` | Sí | Es un Button secondary de la misma talla que la acción principal, con sus tokens: otra salida, a su derecha o debajo si no cabe. Solo con acción principal. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, cart-empty-state).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `illustration` | icon | — | — | No | `illustration` | — | El spot (en lg) o el icono (en sm) de la biblioteca del DSDD que dice qué falta: spot / cart y cart para el carrito, spot / loupe y loupe-search para una búsqueda, spot / boxes y package para los pedidos, spot / error para lo que no se pudo cargar, por el servidor o por la conexión. Los favoritos (heart-favorites-outline) y el historial de Crédito Coppel (credit-coppel-logo) llevan su icono también en lg hasta que tengan spot. Sin él, el bloque empieza por el título. |
| `title` | string | — | — | Sí | `title` | — | Qué está vacío o qué no se pudo cargar, desde quien lo lee: «Aún no tienes pedidos», «No encontramos resultados para “tenis rojos”», «No pudimos cargar tus pedidos». |
| `description` | string | — | — | No | `description` | — | Por qué está vacío o qué se puede hacer, en una o dos frases: «Cuando compres algo, aquí verás dónde va». Sin él, no se pinta. |
| `primaryActionLabel` | string | — | — | No | `primary-action` | — | Texto de la acción principal, con el verbo de lo que hace: «Ver productos», «Reintentar». Sin él, no hay acciones. |
| `secondaryActionLabel` | string | — | — | No | `secondary-action` | — | Texto de la segunda acción, como «Ver categorías». Solo se pinta si hay acción principal. |

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `lg` | `lg` | No | `container` | `empty-state.size.*` | Dónde vive. lg ocupa una pantalla o una página entera, con spot; sm va dentro de una sección o una tarjeta, con icono, letra más pequeña y Button sm. El ancho lo da el contenedor, hasta el máximo de la talla. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `primary-action` | `hover` · `press` · `keyboard-focus` |
| `secondary-action` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `status` · teclado: `activate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `headingLevel` | number | — | `2` | No | `title` | — | Nivel de encabezado del título (de 2 a 6), el que le toca en la jerarquía de la pantalla: 2 bajo el título de la página, 3 dentro de una sección con su propio encabezado. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onPrimaryActionPress` | event · lleva `none` | — | — | No | — | — | Se emite al pulsar la acción principal. |
| `onSecondaryActionPress` | event · lleva `none` | — | — | No | — | — | Se emite al pulsar la segunda acción. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.size` = `lg` | que esté `data.illustration` | warning | Un EmptyState de pantalla completa lleva su spot: sin él, la pantalla se queda con un título suelto. |

## Variantes y jerarquías

No tiene variantes de tono: lo que distingue un error de un vacío es el spot y lo que dicen los textos, no un color. Tiene dos tallas, `config.size`:

```ejemplo
default lg icon description action: Tu carrito está vacío
default sm icon description: Aún no tienes notificaciones
```

| Talla | Dónde | Dibujo | Título y texto | Acciones |
|---|---|---|---|---|
| `lg` | Una pantalla o una página entera | Spot, `empty-state.size.lg.illustration-size` | `typography.header.3` y `typography.body.lg` | Button `md` |
| `sm` | Una sección o una tarjeta | Icono, `empty-state.size.sm.illustration-size` | `typography.subheader.2` y `typography.body.md` | Button `sm` |

Las acciones tienen jerarquía: la principal es un Button primary y la segunda, un Button secondary. Si solo hay una, es la principal.

## Estados

| Estado | Qué pasa |
|---|---|
| Reposo | El bloque no cambia: no se pulsa, ni se selecciona, ni se desactiva. |
| Hover, pulsado y foco | Solo en las acciones, con los de su componente: el Button primary (`button.primary.*`) y el Button secondary (`button.secondary.*`), cada uno con su anillo de foco. |
| Al aparecer | Se anuncia como mensaje de estado, sin mover el foco (ver Accesibilidad). |

No hay `state`: un vacío que se está resolviendo («Reintentar» pulsado) vuelve a cargar, y mientras tanto se ve el Skeleton o el Spinner de la pantalla, no un EmptyState en carga.

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `empty-state.title.text.default` | color | `text.heading.default` | #081754 | #E3E3E3 | Color del título. |
| `empty-state.description.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | Color del texto: un paso por debajo del título, a 4,5:1 sobre las superficies de los dos temas. |
| `empty-state.illustration.icon.default` | color | `icon.default` | #081754 | #E3E3E3 | La línea del spot y el icono: la que fija Fundamentos › Spots. |
| `empty-state.illustration.accent` | color | `spot.accent.coppel` | #F0D224 | #F0D224 | El círculo de color del spot, el de Coppel. Es ornamento: no lleva información. |
| `empty-state.size.lg.padding-vertical` | dimension | `spacing.48` | 48px | 48px | Relleno de arriba y de abajo. |
| `empty-state.size.lg.padding-horizontal` | dimension | `spacing.24` | 24px | 24px | Relleno de los lados. |
| `empty-state.size.lg.max-width` | dimension | `size.message.max-width` | 640px | 640px | Ancho máximo del bloque: el de un mensaje, para que las líneas del texto se lean bien. |
| `empty-state.size.lg.illustration-size` | dimension | `size.icon.2xl` | 48px | 48px | El spot, a su tamaño de construcción: 48 con línea de 2 (Fundamentos › Spots). |
| `empty-state.size.lg.illustration-gap` | dimension | `spacing.16` | 16px | 16px | Del dibujo al título. |
| `empty-state.size.lg.title-typography` | typography | `typography.header.3` | Sharp Sans Disp No2 · 24px / 1.3 · 600 | Sharp Sans Disp No2 · 24px / 1.3 · 600 | El título. |
| `empty-state.size.lg.text-gap` | dimension | `spacing.8` | 8px | 8px | Del título al texto. |
| `empty-state.size.lg.description-typography` | typography | `typography.body.lg` | Sharp Sans Disp No2 · 16px / 1.5 · 400 | Sharp Sans Disp No2 · 16px / 1.5 · 400 | El texto. |
| `empty-state.size.lg.actions-gap` | dimension | `spacing.24` | 24px | 24px | De los textos a las acciones. |
| `empty-state.size.lg.action-gap` | dimension | `spacing.12` | 12px | 12px | Entre las dos acciones, en fila o apiladas. |
| `empty-state.size.sm.padding-vertical` | dimension | `spacing.24` | 24px | 24px | Relleno de arriba y de abajo. |
| `empty-state.size.sm.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | Relleno de los lados. |
| `empty-state.size.sm.max-width` | dimension | `size.message.max-width` | 640px | 640px | Ancho máximo del bloque. |
| `empty-state.size.sm.illustration-size` | dimension | `size.icon.xl` | 32px | 32px | El icono. |
| `empty-state.size.sm.illustration-gap` | dimension | `spacing.12` | 12px | 12px | Del dibujo al título. |
| `empty-state.size.sm.title-typography` | typography | `typography.subheader.2` | Sharp Sans Disp No2 · 18px / 1.3 · 600 | Sharp Sans Disp No2 · 18px / 1.3 · 600 | El título. |
| `empty-state.size.sm.text-gap` | dimension | `spacing.4` | 4px | 4px | Del título al texto. |
| `empty-state.size.sm.description-typography` | typography | `typography.body.md` | Sharp Sans Disp No2 · 14px / 1.5 · 400 | Sharp Sans Disp No2 · 14px / 1.5 · 400 | El texto. |
| `empty-state.size.sm.actions-gap` | dimension | `spacing.16` | 16px | 16px | De los textos a las acciones. |
| `empty-state.size.sm.action-gap` | dimension | `spacing.8` | 8px | 8px | Entre las dos acciones. |

## Contenido

Guía de voz: contenido/escritura.

## Accesibilidad

- El título es un encabezado (`accessibility.headingLevel`, 2 por defecto), para que quien navega por encabezados encuentre el vacío.
- Rol `status`: cuando el EmptyState aparece porque cambió algo —una búsqueda o un filtro que dejan la lista vacía, un «Reintentar» que vuelve a fallar—, el lector de pantalla lo anuncia sin interrumpir y sin mover el foco (WCAG 4.1.3, mensajes de estado).
- La ilustración es decorativa: no tiene nombre accesible ni se anuncia, porque el título ya dice lo que dibuja. Nada depende de ella.
- Las acciones son Button: se llega a ellas con el tabulador, en el orden de lectura (la principal antes), y se activan con Intro o Espacio. Su texto dice lo que hacen.
- Si la persona pulsó algo que deja la pantalla vacía (quitar el último producto del carrito), el foco va al título o a la acción principal: el botón que tenía ya no existe.
- Cumple el contraste en Coppel Light y en Coppel Dark, medido sobre las tres superficies (`surface.raised`, `surface.background.subtle` y `surface.background.primary`): el título, al menos 10,06:1 en Light y 10,58:1 en Dark; el texto, al menos 5,35:1 y 6,62:1; la línea del dibujo, al menos 10,06:1 y 10,58:1. Las acciones, las del Button. El tema lo ponen los tokens: el componente no tiene propiedad de tema.

Comprobado: el contraste de cada pareja, con `validar.mjs` y con la fórmula de WCAG 2.2 sobre los semánticos resueltos en los dos temas, con un control de cifra conocida (el texto del Toast, 16,65:1 y 10,58:1). No se ha probado con NVDA, JAWS, TalkBack ni VoiceOver, y esta guía no certifica el anuncio de cada plataforma.

### En Android

- **Rol:** el bloque es una región de anuncio: `accessibilityLiveRegion="polite"` en XML y `Modifier.semantics { liveRegion = LiveRegionMode.Polite }` en Compose, el equivalente del `status` del contrato (por confirmar con TalkBack que se anuncia al aparecer).
- El título es un encabezado (`accessibilityHeading` en XML, `heading()` en Compose), para que TalkBack lo encuentre navegando por encabezados.
- El foco no se mueve al aparecer. Si la persona quitó lo último que había, el foco de accesibilidad va al título.
- Las acciones son Button: se llega con el gesto de deslizar y se activan con doble toque.

## Reglas: siempre y nunca

### Siempre

- Para el sitio de un contenido que no hay: un carrito o unos favoritos vacíos, una búsqueda o unos filtros sin resultados, la primera vez sin pedidos, o lo que no se pudo cargar.
- data.title dice qué está vacío o qué falló, y data.description, por qué o qué hacer, con las palabras de la Guía de escritura.
- lg con su spot cuando ocupa la pantalla; sm con su icono dentro de una sección o una tarjeta.
- Una acción principal que saca de ahí, con el verbo de lo que hace: «Ver productos», «Reintentar».
- Sin acciones cuando no hay nada que hacer, como en «Aún no tienes notificaciones».
- En lo que no se pudo cargar, «Reintentar» como acción principal.

### Nunca

- Mientras se carga: eso es un Skeleton o un Spinner.
- Para un error de una acción que se puede repetir: eso es un Toast; y para uno que impide seguir sin quitar el contenido, un Alert.
- Dentro de una Table sin filas: la tabla ya tiene su data.emptyMessage.
- Una acción secundaria sin principal, o más de dos acciones.
- Dos EmptyState en la misma pantalla para el mismo vacío.
- Un título que no dice qué pasó, como «Ocurrió un error»: el texto de la Guía de escritura dice qué falta y qué hacer.
- Un spot que no sea de la biblioteca del DSDD, o uno de otra marca: los de BanCoppel y Coppel Max se reservan a sus productos.

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML | beta | 0.1.0 | 20/11/2026 | Vista propia del DS (DsEmptyStateView), un LinearLayout vertical con MaterialButton para las acciones |
| Jetpack Compose | beta | 0.1.0 | 20/11/2026 | Composable propio del DS (DsEmptyState), una Column con DsButton para las acciones; Material 3 no tiene un estado vacío |

#### Cómo se llama cada parte del contrato

| Contrato | XML | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` de `DsEmptyStateView` | `Modifier.testTag` de `DsEmptyState` |
| `data.illustration` | Atributo `app:illustration`, un drawable vectorial de la biblioteca | Parámetro `illustration: Painter` |
| `data.title` | Atributo `app:title` | Parámetro `title` |
| `data.description` | Atributo `app:description` | Parámetro `description` |
| `data.primaryActionLabel` | Atributo `app:primaryActionLabel` | Parámetro `primaryActionLabel` |
| `data.secondaryActionLabel` | Atributo `app:secondaryActionLabel` | Parámetro `secondaryActionLabel` |
| `config.size` | Atributo `app:size`: `sm` o `lg` | Parámetro `size: DsEmptyStateSize` |
| `accessibility.headingLevel` | Sin equivalente: Android no tiene niveles de encabezado; el título lleva `accessibilityHeading` | Sin equivalente: el título lleva `Modifier.semantics { heading() }` |
| `events.onPrimaryActionPress` | `setOnPrimaryActionClickListener` | Parámetro `onPrimaryActionPress` |
| `events.onSecondaryActionPress` | `setOnSecondaryActionClickListener` | Parámetro `onSecondaryActionPress` |

#### Solo en esta plataforma

- En una pantalla, el `lg` se centra en el espacio que queda entre la barra superior y la barra de navegación, y se desplaza con el contenido si no cabe (pantalla horizontal, letra grande).
- Si las dos acciones no caben en una fila, se apilan a todo el ancho, con la principal arriba.

#### Área táctil y texto

- La acción principal es un Button primary `md` en `lg` y `sm` en `sm`: su área táctil es la del Button, 48 × 48 dp como mínimo, aunque el botón se vea más pequeño.
- La acción secundaria es un Button secondary de la misma talla, con la misma área táctil que la principal.
- Los textos crecen con el tamaño de letra del sistema (sp) y bajan las acciones con ellos.

#### Reglas de la plataforma

- Los colores y las medidas salen de los tokens `empty-state.*`, y los de las acciones, de los del Button.
- El spot y el icono son drawables vectoriales de la biblioteca del DSDD: la línea toma `empty-state.illustration.icon.default` y el círculo, `empty-state.illustration.accent`, para que cambien con el tema.
- La ilustración no se anuncia: `importantForAccessibility="no"` en XML y `contentDescription = null` en Compose.

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.**

#### XML · Uso

```
<com.coppel.ds.DsEmptyStateView
    android:id="@+id/carritoVacio"
    android:tag="cart-empty-state"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    app:size="lg"
    app:illustration="@drawable/spot_carrito"
    app:title="Tu carrito está vacío"
    app:description="Agrega productos y aquí los verás antes de pagar"
    app:primaryActionLabel="Ver productos" />
```

#### Jetpack Compose · Uso

```
DsEmptyState(
    modifier = Modifier.testTag("orders-empty-state"),
    size = DsEmptyStateSize.Lg,
    illustration = painterResource(R.drawable.spot_error),
    title = "No pudimos cargar tus pedidos",
    description = "Inténtalo de nuevo en unos minutos",
    primaryActionLabel = "Reintentar",
    onPrimaryActionPress = { viewModel.cargarPedidos() },
)
```

#### Jetpack Compose · Componente

```
@Composable
fun DsEmptyState(
    title: String,
    modifier: Modifier = Modifier,
    size: DsEmptyStateSize = DsEmptyStateSize.Lg,
    illustration: Painter? = null,
    description: String? = null,
    primaryActionLabel: String? = null,
    onPrimaryActionPress: () -> Unit = {},
    secondaryActionLabel: String? = null,
    onSecondaryActionPress: () -> Unit = {},
) {
    val t = EmptyStateTokens.size(size)   // empty-state.size.<talla>.*
    val talla = if (size == DsEmptyStateSize.Lg) DsButtonSize.Md else DsButtonSize.Sm
    Column(
        modifier = modifier
            .widthIn(max = t.maxWidth)
            .padding(vertical = t.paddingVertical, horizontal = t.paddingHorizontal)
            .semantics { liveRegion = LiveRegionMode.Polite },
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        if (illustration != null) {
            Icon(illustration, contentDescription = null, tint = EmptyStateTokens.illustrationIcon, modifier = Modifier.size(t.illustrationSize))
            Spacer(Modifier.height(t.illustrationGap))
        }
        Text(title, style = t.titleTypography, color = EmptyStateTokens.titleText, textAlign = TextAlign.Center,
            modifier = Modifier.semantics { heading() })
        if (description != null) {
            Spacer(Modifier.height(t.textGap))
            Text(description, style = t.descriptionTypography, color = EmptyStateTokens.descriptionText, textAlign = TextAlign.Center)
        }
        if (primaryActionLabel != null) {
            Spacer(Modifier.height(t.actionsGap))
            FlowRow(horizontalArrangement = Arrangement.spacedBy(t.actionGap, Alignment.CenterHorizontally),
                verticalArrangement = Arrangement.spacedBy(t.actionGap)) {
                DsButton(primaryActionLabel, onClick = onPrimaryActionPress, variant = DsButtonVariant.Primary, size = talla)
                if (secondaryActionLabel != null) {
                    DsButton(secondaryActionLabel, onClick = onSecondaryActionPress, variant = DsButtonVariant.Secondary, size = talla)
                }
            }
        }
    }
}
```

El spot lleva dos colores: con `Icon` y `tint` se pintaría entero de uno. Cómo se pasa el del círculo (`empty-state.illustration.accent`) a un drawable de dos colores queda por confirmar con desarrollo: un `Image` con el drawable que ya lleva sus dos colores de tema es la otra opción.

## Traducción a Figma

Component set `EmptyState`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `lg` | `config.size` |
| `illustration` | booleano | — | `data.illustration`: enseña `illustration` |
| `illustrationName` | cambio de instancia | un recurso de [DSDD] Icons, Spots & Assets | `data.illustration` |
| `title` | texto | — | `data.title` |
| `showDescription` | booleano | — | `data.description`: enseña `description` |
| `description` | texto | — | `data.description` |
| `showPrimaryAction` | booleano | — | `data.primaryActionLabel`: enseña `primary-action`; el texto va en la instancia de la parte |
| `showSecondaryAction` | booleano | — | `data.secondaryActionLabel`: enseña `secondary-action`; el texto va en la instancia de la parte |

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `empty-state`: 20 variables, una por token de «Tokens autorizados» salvo los 4 que son sombra o tipografía compuesta, que en Figma son estilos de Foundations. Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 20/11/2026 · Sale del Empty State de Web de producción (`2616:380`), que solo era inventario; Android e iOS no tienen uno en sus archivos. Un componente en las tres plataformas, con un nombre (caso 1 de la norma): EmptyState, como Atlassian, Polaris y Chakra UI v3 (por confirmar en su documentación). En iOS se construye sobre `ContentUnavailableView`, y lo dice su documento.
- 20/11/2026 · **Spot en pantalla completa e icono en una sección** (decisión del responsable del DSDD). Es `config.size`: `lg` y `sm`. El dispositivo (escritorio o móvil), que producción tenía como variante, no lo es: el bloque se adapta al ancho de su contenedor.
- 20/11/2026 · **El spot va a su tamaño de construcción, 48.** Fundamentos › Spots fija el contenedor en 48 × 48 con una línea de 2 y entrega los de iOS en PNG @2x y @3x: escalarlo engordaría la línea, y en iOS un PNG hecho para ese tamaño se vería borroso más grande. El peso de la pantalla lo da el título en `typography.header.3`.
- 20/11/2026 · **Hasta un Button primary y uno secondary, y puede ir sin acciones** (decisión del responsable del DSDD). Componen el Button (regla 31): se pintan con sus tokens y el EmptyState no tiene tokens de acción. `md` en `lg`, no `lg`: es la talla por defecto del Button y la de las acciones de una página; en las apps su área táctil crece sola hasta el mínimo. Que la secundaria exija la principal no lo puede comprobar una máquina (la norma no tiene «cuando esté presente»): va en `rules.never`.
- 20/11/2026 · **Sin superficie propia.** El fondo blanco con radio de producción se descarta: el EmptyState ocupa el sitio del contenido y toma la superficie de lo que lo contiene, como Spectrum, Material y `ContentUnavailableView` (por confirmar en su documentación). Dentro de una Card, es la Card la que pone la superficie.
- 20/11/2026 · **Sin título de página ni aviso dentro.** El «Header» y el «Subheader» de producción son el título de la pantalla («Mi carrito»), que pone la pantalla y no el vacío. El aviso opcional era un Alert dentro del bloque: si hace falta uno («Quitamos un producto que se agotó»), va encima, fuera del EmptyState, porque es otro mensaje con su propio rol.
- 20/11/2026 · **Sin variantes de tono.** El error y el vacío se distinguen por el spot (`spot / error`) y por el texto, no por un color: el texto en rojo bajaría el contraste y no diría más. Como Spectrum (IllustratedMessage) y Polaris (por confirmar en su documentación).
- 20/11/2026 · Texto en `text.body.secondary`, un paso por debajo del título, como el texto de apoyo de Material (`onSurfaceVariant`, por confirmar en su documentación). Medido: 5,35:1 en su peor superficie de Light y 6,62:1 en la de Dark.
- 20/11/2026 · Rol `status`, como el Alert: el vacío que aparece tras una búsqueda o un filtro tiene que anunciarse (WCAG 4.1.3); el que está desde que se abre la pantalla se lee en su orden.
- 20/11/2026 · **Los spots de cada caso** (decisiones del responsable del DSDD):
  - **Carrito:** `spot / cart` (clave `2f386779f8f1d3d9754a0553b04e629823990321`), renombrado en la biblioteca el 21/11/2026 desde `spot / component`, con la misma clave.
  - **Favoritos:** el icono `heart-favorites-outline`, también en `lg`, hasta que diseño cree el spot de favoritos.
  - **Sin conexión:** `spot / error`, como el error del servidor: el texto dice cuál de los dos es. En `sm`, el icono `disconnect`.
  - **Historial de Crédito Coppel:** el icono `credit-coppel-logo`, también en `lg`, hasta que diseño cree el spot.
- 20/11/2026 · Ancho máximo `size.message.max-width`, el de un mensaje: líneas que se leen bien en escritorio.

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión, desde el inventario del Empty State de Web de producción |

## Contrato completo · JSON

Contenido íntegro de `componentes/empty-state/empty-state.contrato.json`, con SHA-1 `d83b664aed2748ddd52d54ede72ba5c37f3926b1`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.3.0",
  "id": "empty-state",
  "name": "EmptyState",
  "version": "0.1.0",
  "category": "feedback",
  "description": "Explica por qué no hay nada que enseñar en una pantalla, una sección o una tarjeta, y ofrece la salida: el carrito vacío, una búsqueda sin resultados, la primera vez sin pedidos o lo que no se pudo cargar.",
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
      "description": "El bloque centrado que ocupa el sitio del contenido que falta. No tiene superficie propia: se apoya en la de la pantalla, la sección o la tarjeta que lo contiene. Su relleno, sus separaciones y su ancho máximo salen de config.size."
    },
    {
      "name": "illustration",
      "kind": "icon",
      "presentWhen": "data.illustration",
      "description": "El dibujo que dice de un vistazo qué falta: un spot de la biblioteca del DSDD en lg, a su tamaño de 48, y un icono en sm. Un caso que aún no tiene spot lleva en lg su icono a ese mismo tamaño. Es decorativo: lo que dice ya lo dice el título."
    },
    {
      "name": "title",
      "kind": "text",
      "required": true,
      "description": "El encabezado: qué está vacío o qué no se pudo cargar, en una frase."
    },
    {
      "name": "description",
      "kind": "text",
      "presentWhen": "data.description",
      "description": "El texto bajo el título: por qué está vacío y qué se puede hacer."
    },
    {
      "name": "primary-action",
      "kind": "control",
      "interactive": true,
      "presentWhen": "data.primaryActionLabel",
      "description": "Es un Button primary, md en lg y sm en sm, con sus tokens: la salida principal, como «Ver productos» o «Reintentar»."
    },
    {
      "name": "secondary-action",
      "kind": "control",
      "interactive": true,
      "presentWhen": "data.secondaryActionLabel",
      "description": "Es un Button secondary de la misma talla que la acción principal, con sus tokens: otra salida, a su derecha o debajo si no cabe. Solo con acción principal."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, cart-empty-state)."
  },
  "data": [
    {
      "name": "illustration",
      "type": "icon",
      "description": "El spot (en lg) o el icono (en sm) de la biblioteca del DSDD que dice qué falta: spot / cart y cart para el carrito, spot / loupe y loupe-search para una búsqueda, spot / boxes y package para los pedidos, spot / error para lo que no se pudo cargar, por el servidor o por la conexión. Los favoritos (heart-favorites-outline) y el historial de Crédito Coppel (credit-coppel-logo) llevan su icono también en lg hasta que tengan spot. Sin él, el bloque empieza por el título.",
      "part": "illustration"
    },
    {
      "name": "title",
      "type": "string",
      "required": true,
      "description": "Qué está vacío o qué no se pudo cargar, desde quien lo lee: «Aún no tienes pedidos», «No encontramos resultados para “tenis rojos”», «No pudimos cargar tus pedidos».",
      "part": "title"
    },
    {
      "name": "description",
      "type": "string",
      "description": "Por qué está vacío o qué se puede hacer, en una o dos frases: «Cuando compres algo, aquí verás dónde va». Sin él, no se pinta.",
      "part": "description"
    },
    {
      "name": "primaryActionLabel",
      "type": "string",
      "description": "Texto de la acción principal, con el verbo de lo que hace: «Ver productos», «Reintentar». Sin él, no hay acciones.",
      "part": "primary-action"
    },
    {
      "name": "secondaryActionLabel",
      "type": "string",
      "description": "Texto de la segunda acción, como «Ver categorías». Solo se pinta si hay acción principal.",
      "part": "secondary-action"
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "size",
      "type": "enum",
      "values": [
        "sm",
        "lg"
      ],
      "default": "lg",
      "description": "Dónde vive. lg ocupa una pantalla o una página entera, con spot; sm va dentro de una sección o una tarjeta, con icono, letra más pequeña y Button sm. El ancho lo da el contenedor, hasta el máximo de la talla.",
      "tokens": [
        "empty-state.size.*"
      ],
      "part": "container"
    }
  ],
  "state": [],
  "interactions": {
    "primary-action": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "secondary-action": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "status",
    "keyboard": [
      "activate"
    ],
    "properties": [
      {
        "name": "headingLevel",
        "type": "number",
        "default": 2,
        "description": "Nivel de encabezado del título (de 2 a 6), el que le toca en la jerarquía de la pantalla: 2 bajo el título de la página, 3 dentro de una sección con su propio encabezado.",
        "part": "title"
      }
    ]
  },
  "events": [
    {
      "name": "onPrimaryActionPress",
      "type": "event",
      "payload": "none",
      "description": "Se emite al pulsar la acción principal."
    },
    {
      "name": "onSecondaryActionPress",
      "type": "event",
      "payload": "none",
      "description": "Se emite al pulsar la segunda acción."
    }
  ],
  "constraints": [
    {
      "when": {
        "config.size": "lg"
      },
      "require": {
        "present": "data.illustration"
      },
      "severity": "warning",
      "message": "Un EmptyState de pantalla completa lleva su spot: sin él, la pantalla se queda con un título suelto."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para el sitio de un contenido que no hay: un carrito o unos favoritos vacíos, una búsqueda o unos filtros sin resultados, la primera vez sin pedidos, o lo que no se pudo cargar.",
      "data.title dice qué está vacío o qué falló, y data.description, por qué o qué hacer, con las palabras de la Guía de escritura.",
      "lg con su spot cuando ocupa la pantalla; sm con su icono dentro de una sección o una tarjeta.",
      "Una acción principal que saca de ahí, con el verbo de lo que hace: «Ver productos», «Reintentar».",
      "Sin acciones cuando no hay nada que hacer, como en «Aún no tienes notificaciones».",
      "En lo que no se pudo cargar, «Reintentar» como acción principal."
    ],
    "never": [
      "Mientras se carga: eso es un Skeleton o un Spinner.",
      "Para un error de una acción que se puede repetir: eso es un Toast; y para uno que impide seguir sin quitar el contenido, un Alert.",
      "Dentro de una Table sin filas: la tabla ya tiene su data.emptyMessage.",
      "Una acción secundaria sin principal, o más de dos acciones.",
      "Dos EmptyState en la misma pantalla para el mismo vacío.",
      "Un título que no dice qué pasó, como «Ocurrió un error»: el texto de la Guía de escritura dice qué falta y qué hacer.",
      "Un spot que no sea de la biblioteca del DSDD, o uno de otra marca: los de BanCoppel y Coppel Max se reservan a sus productos."
    ]
  }
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/empty-state/empty-state.contrato.json` | `d83b664aed2748ddd52d54ede72ba5c37f3926b1` |
| `componentes/empty-state/empty-state.guia.md` | `772c2b65e688580ec613b11af3114c1746bfc711` |
| `componentes/empty-state/empty-state.android.md` | `c8b07b39ea89b679ae53331f7f16d7389e022f66` |
| `tokens/componentes/empty-state.tokens.json` | `da45d6917a4bdf535707efcc4226a273640ebf13` |
