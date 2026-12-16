# Toast · Android

**Versión del contrato:** 0.6.0 · **Categoría:** feedback · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** XML, Jetpack Compose

## Propósito y alcance

Confirma el resultado de una acción con un mensaje breve que flota sobre la pantalla, sin interrumpir ni mover el foco.

> **Borrador.** Propuesta del 14/11/2026, sin aprobar. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Toast confirma a quien usa la pantalla el resultado de algo que acaba de hacer: «Agregaste el producto a tu carrito», «Guardamos tu dirección». Aparece flotando en la región de avisos de la pantalla, no mueve el foco ni detiene a nadie, y se va solo al cabo de un tiempo, salvo que lleve una acción.

Lo que lo separa del Alert es dónde vive, cuánto dura y cómo se ve. El Alert va dentro del contenido, junto a lo que explica, y se queda mientras sea verdad. El Toast flota sobre todo, en una superficie invertida (azul marino en Coppel Light y azul claro en Coppel Dark), responde a una acción y desaparece. Si hay que detenerse a decidir, es un modal; si el mensaje nombra un control, es un tooltip.

```ejemplo
success icon close: Agregaste el producto a tu carrito
```

Esta spec se genera desde `componentes/toast/toast.contrato.json`, `componentes/toast/toast.guia.md`, `componentes/toast/toast.android.md`, `tokens/componentes/toast.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

Confirmaciones de lo que la persona acaba de hacer. El caso real de Coppel.com: «Eliminaste el producto de tu carrito», al quitarlo de la lista. Los de las apps: «Agregaste a tu carrito», «Guardaste tu producto». Con acción, cuando hay un paso siguiente rápido: «Deshacer» tras eliminar, «Ver carrito» tras agregar. En la pantalla hay un toast a la vez: si llega otro, espera en cola a que se cierre el anterior.

### Cuándo usarlo

```ejemplo
success icon action close: Eliminaste el producto de tu carrito
```

- Para confirmar el resultado de una acción que la persona acaba de hacer, sin interrumpirla.
- Con un mensaje que se entiende solo, en una o dos líneas.
- `actionLabel` para una acción rápida y que se puede deshacer, como «Deshacer» o «Ver carrito»; entonces es `persistent` y no se cierra solo.
- Uno a la vez: si llega otro, espera a que se cierre el anterior.

### Cuándo no usarlo

```ejemplo
error icon: No pudimos procesar tu pago
```

- Para un error que impide seguir o un mensaje que hay que leer antes de continuar: eso es un Alert en la pantalla o un modal.
- Para información que acompaña al contenido y se queda en la pantalla: eso es un Alert.
- Con más de una acción, o con una acción que no se puede hacer también desde otro sitio de la pantalla.
- Llevando el foco hasta él al aparecer.
- Para confirmar que se copió algo: «Copiado» sale en el propio botón de copiar, que sigue a la vista, y se anuncia como mensaje de estado.

## Anatomía

```ejemplo
success icon title action close: Mensaje del toast
```

1. **Contenedor** (`container`): la superficie invertida, con `toast.<variante>.bg`, `toast.<variante>.border` (del color del fondo: no se ve, y con los colores forzados del sistema dibuja el contorno), `toast.radius`, `toast.border-width` y la sombra `toast.shadow`. Su ancho va de `toast.min-width` a `toast.max-width`.
2. **Icono** (`status-icon`): opcional (`config.showIcon`). Sale de la variante, no se elige.
3. **Título** (`title`): opcional, con `data.title`, con `toast.title.*`. Es texto, no un encabezado.
4. **Mensaje** (`message`): `data.message`, en una o dos líneas.
5. **Acción** (`action`): opcional, con `data.actionLabel`. Es un Button secondary-inverse `sm` (con sus tokens, `button.secondary-inverse.*`): se distingue del mensaje por su contorno, no solo por el color. Al pulsarlo, se emite `onActionPress` y el toast se cierra.
6. **Cerrar** (`close`): opcional (`config.dismissible`). Es un IconButton tertiary-inverse `sm`, a la derecha.

Icono, textos, acción y cerrar se separan `toast.gap`; título y mensaje, `toast.content-gap`. El toast queda en la capa `toast.layer`, a `toast.edge-offset` del borde de la pantalla, y entra y sale con `toast.transition-duration`.

**Otros tokens del componente.** Tipografía: `toast.font-size`, `toast.font-family`, `toast.font-weight`, `toast.line-height`. Movimiento: `toast.transition-easing`. Medidas: `toast.padding-vertical`, `toast.padding-horizontal`, `toast.icon-size`. Qué pinta cada uno lo dice su descripción en `toast.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | La superficie invertida, con sombra. Flota sobre el contenido, en la región de avisos de la pantalla. |
| `status-icon` | icon | Con `config.showIcon` | No | El icono del tipo de mensaje. Sale de la variante, no se elige. |
| `title` | text | Con `data.title` | No | El título, encima del mensaje. Es texto, no un encabezado de la página. |
| `message` | text | Siempre | No | El texto del mensaje, en una o dos líneas. |
| `action` | control | Con `data.actionLabel` | Sí | Es un Button secondary-inverse sm con una acción rápida, como «Deshacer» o «Ver carrito». Al pulsarlo, el toast se cierra. |
| `close` | control | Con `config.dismissible` | Sí | Es un IconButton tertiary-inverse sm con el icono close, a la derecha: cierra el toast. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, cart-item-removed-toast).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `title` | string | — | — | No | `title` | — | Título del toast, encima del mensaje. Sin él, el toast empieza por el mensaje. Como mucho, 4 palabras. |
| `message` | string | — | — | Sí | `message` | — | Texto del mensaje: qué ha pasado. Como mucho, 12 palabras. |
| `actionLabel` | string | — | — | No | `action` | — | Texto de la acción. Sin él, la acción no se pinta. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `open` | boolean | `true` | `onClose` | `close` | Si el toast está en pantalla. Pasa a false al pulsar cerrar, al pulsar la acción o, si no es persistente, al acabar su tiempo, y se emite onClose. Su valor lo guarda quien usa el componente. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `variant` | enum | `info` · `success` · `error` · `warning` | `info` | No | `container` | `toast.info.*` · `toast.success.*` · `toast.error.*` · `toast.warning.*` | Tipo de mensaje. Fija el icono y su color. |
| `persistent` | boolean | — | `false` | No | — | — | Si es true, no se cierra solo: se queda hasta que la persona lo cierra o pulsa la acción. Con false se cierra al acabar su tiempo, que se detiene con el cursor encima o con el foco dentro. |
| `showIcon` | boolean | — | `true` | No | `status-icon` | — | Pinta el icono del tipo de mensaje. |
| `dismissible` | boolean | — | `true` | No | `close` | — | Pinta el botón de cerrar. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `action` | `hover` · `press` · `keyboard-focus` |
| `close` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `status` · teclado: `activate` · `dismiss`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `closeLabel` | string | — | `Cerrar` | No | `close` | — | Nombre accesible del botón de cerrar, que solo lleva icono. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onClose` | event · lleva `none` | — | — | No | — | — | Se emite al cerrarse el toast, sea con cerrar, con la acción o al acabar su tiempo. Es el aviso de cambio de bindings.open. |
| `onActionPress` | event · lleva `none` | — | — | No | — | — | Se emite al pulsar la acción, antes de cerrarse. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.persistent` = `false` | que no esté `data.actionLabel` | error | Un toast con acción no se cierra solo (WCAG 2.2.1): config.persistent en true. |
| `config.persistent` = `true` y `config.dismissible` = `false` | que esté `data.actionLabel` | error | Un toast que no se cierra solo necesita una forma de cerrarlo: config.dismissible o una acción. |

## Variantes y jerarquías

```ejemplo
info icon: Tu pedido ya va en camino
success icon: Guardamos tu dirección
error icon: No pudimos guardar tu dirección
warning icon: Agregaste la última pieza
```

| Variante | Icono | Cuándo |
|---|---|---|
| `info` | `info` | Algo que conviene saber tras la acción, como que el pedido se actualizó. |
| `success` | `check-mark` | La acción salió bien. Es el caso más común. |
| `error` | `alert-info` | La acción no salió, y se puede volver a intentar. Un error que impide seguir va en un Alert junto al campo o en un modal. |
| `warning` | `alert-warning` | La acción salió, con una salvedad que conviene saber. |

Los cuatro tipos y sus iconos son los del Alert: el mismo tipo se reconoce igual en los dos. El fondo es el mismo en los cuatro; el tipo lo dicen el icono, su color y el texto.

## Estados

| Estado | Qué pasa |
|---|---|
| Abierto | `bindings.open` en `true`: se ve en la región de avisos y se anuncia. |
| Con el cursor encima o el foco dentro | Si no es persistente, su tiempo se detiene, y vuelve a correr al salir. |
| Cerrado | Al pulsar cerrar, al pulsar la acción o, sin `config.persistent`, al acabar su tiempo: `bindings.open` pasa a `false` y se emite `onClose`. Si hay otro en cola, entra entonces. |
| Hover, pulsado y foco | Solo en la acción y en cerrar, con los de su componente: la acción es un Button secondary-inverse (`button.secondary-inverse.*`) y cerrar, un IconButton tertiary-inverse (`icon-button.tertiary-inverse.*`), cada uno con su anillo de foco. |

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `toast.info.bg.default` | color | `surface.inverse.default` | #081754 | #CDD7ED | Fondo: azul marino en Coppel Light y azul claro en Coppel Dark. |
| `toast.info.border.default` | color | `surface.inverse.default` | #081754 | #CDD7ED | Borde, del color del fondo: no se ve, y con los colores forzados del sistema dibuja el contorno. |
| `toast.info.icon.default` | color | `icon.states.information.inverse` | #6AC2F6 | #075E8F | Icono del estado. |
| `toast.info.text.default` | color | `text.body.inverse` | #FFFFFF | #081754 | Mensaje. |
| `toast.success.bg.default` | color | `surface.inverse.default` | #081754 | #CDD7ED | Fondo: azul marino en Coppel Light y azul claro en Coppel Dark. |
| `toast.success.border.default` | color | `surface.inverse.default` | #081754 | #CDD7ED | Borde, del color del fondo: no se ve, y con los colores forzados del sistema dibuja el contorno. |
| `toast.success.icon.default` | color | `icon.states.success.inverse` | #6DE99C | #037F32 | Icono del estado. |
| `toast.success.text.default` | color | `text.body.inverse` | #FFFFFF | #081754 | Mensaje. |
| `toast.error.bg.default` | color | `surface.inverse.default` | #081754 | #CDD7ED | Fondo: azul marino en Coppel Light y azul claro en Coppel Dark. |
| `toast.error.border.default` | color | `surface.inverse.default` | #081754 | #CDD7ED | Borde, del color del fondo: no se ve, y con los colores forzados del sistema dibuja el contorno. |
| `toast.error.icon.default` | color | `icon.states.error.inverse` | #FF8E85 | #A1221A | Icono del estado. |
| `toast.error.text.default` | color | `text.body.inverse` | #FFFFFF | #081754 | Mensaje. |
| `toast.warning.bg.default` | color | `surface.inverse.default` | #081754 | #CDD7ED | Fondo: azul marino en Coppel Light y azul claro en Coppel Dark. |
| `toast.warning.border.default` | color | `surface.inverse.default` | #081754 | #CDD7ED | Borde, del color del fondo: no se ve, y con los colores forzados del sistema dibuja el contorno. |
| `toast.warning.icon.default` | color | `icon.states.warning.inverse` | #FFC06B | #9D5F0C | Icono del estado. |
| `toast.warning.text.default` | color | `text.body.inverse` | #FFFFFF | #081754 | Mensaje. |
| `toast.title.text.default` | color | `text.heading.inverse` | #FFFFFF | #081754 | Título. |
| `toast.title.font-size` | dimension | `font-size.body.lg` | 16px | 16px | Tamaño del título. |
| `toast.title.font-family` | fontFamily | `typeface.heading` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Familia del título. |
| `toast.title.font-weight` | fontWeight | `font-weight.emphasis` | 700 | 700 | Peso del título, el mismo que el del título del Alert. |
| `toast.title.line-height` | number | `line-height.heading` | 1.3 | 1.3 | Interlineado del título. |
| `toast.padding-vertical` | dimension | `spacing.12` | 12px | 12px | Relleno arriba y abajo. |
| `toast.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | Relleno a izquierda y derecha. |
| `toast.min-width` | dimension | `size.message.min-width` | 288px | 288px | Ancho mínimo: por debajo, el texto se parte demasiado. |
| `toast.max-width` | dimension | `size.message.max-width` | 640px | 640px | Ancho máximo: por encima, las líneas son demasiado largas para leerse bien. |
| `toast.gap` | dimension | `spacing.8` | 8px | 8px | Separación entre icono, textos, acción y cerrar. |
| `toast.content-gap` | dimension | `spacing.4` | 4px | 4px | Separación entre título y mensaje. |
| `toast.content-offset` | dimension | `spacing.2` | 2px | 2px | Lo que baja el bloque de textos para alinear su primera línea con el icono. |
| `toast.radius` | dimension | `rounded.sm` | 8px | 8px | Radio de las esquinas. |
| `toast.border-width` | dimension | `border-width.1` | 1px | 1px | Grosor del borde. |
| `toast.icon-size` | dimension | `size.icon.lg` | 24px | 24px | Tamaño del icono del estado. |
| `toast.font-size` | dimension | `font-size.body.md` | 14px | 14px | Tamaño del mensaje y de la acción. |
| `toast.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Familia del mensaje y de la acción. |
| `toast.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso del mensaje. |
| `toast.line-height` | number | `line-height.body` | 1.5 | 1.5 | Interlineado del mensaje y de la acción. |
| `toast.shadow` | shadow | `elevation.high` | 0px 8px 16px 0px #000000 · 30 % | 0px 8px 16px 0px #000000 · 30 % | Sombra: el toast flota sobre el contenido. |
| `toast.layer` | number | `layer.toast` | 1700 | 1700 | Queda por encima del contenido, de un modal y de su velo; solo el tooltip queda encima. |
| `toast.edge-offset` | dimension | `spacing.16` | 16px | 16px | Separación entre el toast y el borde de la pantalla o de la barra que tenga al lado. |
| `toast.transition-duration` | duration | `motion.duration.base` | 200ms | 200ms | Duración de la entrada y la salida. |
| `toast.transition-easing` | cubicBezier | `motion.easing.enter` | cubic-bezier(0, 0, 0.58, 1) | cubic-bezier(0, 0, 0.58, 1) | Curva de la entrada y la salida. |

## Contenido

Guía de voz: contenido/escritura. Límites: `title`, como mucho 4 palabras; `message`, como mucho 12 palabras.

## Accesibilidad

- Rol `status`: el lector de pantalla lo anuncia al aparecer sin interrumpir lo que esté leyendo (WCAG 4.1.3, mensajes de estado). La variante `error` se anuncia con prioridad, como `alert`: cómo se hace en cada plataforma está en su documento.
- No roba el foco: aparece sin moverlo, y la persona llega a la acción o a cerrar con el teclado si quiere.
- WCAG 2.2.1, tiempo suficiente: un toast con acción es siempre persistente y no se cierra solo (lo exige una restricción del contrato). Sin acción, su tiempo se detiene con el cursor encima o con el foco dentro, y lo que dice no se pierde: la acción que confirma ya se ve en la pantalla.
- El tipo no depende solo del color: lleva icono y el mensaje lo dice con palabras.
- La acción se distingue del mensaje por el color y por su contorno.
- Cerrar solo lleva icono: su nombre accesible es `accessibility.closeLabel`.
- Cumple el contraste en Coppel Light y en Coppel Dark: el mensaje llega a 16,65:1 y 11,53:1; el icono del estado, al menos a 7,50:1 y 3,56:1; la acción y cerrar, al menos a 7,01:1 y 5,28:1, también con el cursor y al pulsar; y el toast se distingue del fondo de la pantalla con 16,65:1 y 12,05:1. El tema lo ponen los tokens: el componente no tiene propiedad de tema.

Comprobado: el contraste de cada pareja, con `validar.mjs` y con la fórmula de WCAG 2.2 sobre los semánticos, en los dos temas. No se ha probado con NVDA, JAWS, TalkBack ni VoiceOver, y esta guía no certifica el anuncio de cada plataforma.

### En Android

- **Nivel WCAG:** AA · **Rol:** región viva educada, `LiveRegionMode.Polite`; en `error`, `LiveRegionMode.Assertive`.

**TalkBack**

- Lee el título y el mensaje al aparecer, sin mover el foco.
- La acción y cerrar se alcanzan con los gestos de TalkBack mientras el toast está en pantalla.
- Cerrar se anuncia con `accessibility.closeLabel`.
- El icono del tipo es decorativo: el mensaje ya lo dice.

## Reglas: siempre y nunca

### Siempre

- Para confirmar el resultado de una acción que la persona acaba de hacer, sin interrumpirla.
- Con un mensaje que se entiende solo, en una o dos líneas.
- actionLabel para una acción rápida y que se puede deshacer, como «Deshacer» o «Ver carrito»; entonces es persistent y no se cierra solo.
- Uno a la vez: si llega otro, espera a que se cierre el anterior.

### Nunca

- Para un error que impide seguir o un mensaje que hay que leer antes de continuar: eso es un Alert en la pantalla o un modal.
- Para información que acompaña al contenido y se queda en la pantalla: eso es un Alert.
- Con más de una acción, o con una acción que no se puede hacer también desde otro sitio de la pantalla.
- Llevando el foco hasta él al aparecer.
- Para confirmar que se copió algo: «Copiado» sale en el propio botón de copiar, que sigue a la vista, y se anuncia como mensaje de estado.

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML | beta | 0.1.0 | 14/11/2026 | Snackbar de Material Components con una vista propia del DS |
| Jetpack Compose | beta | 0.1.0 | 14/11/2026 | SnackbarHost de Material 3 con DsToast como contenido |

#### Cómo se llama cada parte del contrato

| Contrato | XML (Snackbar) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` de la vista del toast | `Modifier.testTag` de `DsToast` |
| `data.title` | `title` de `DsToastView` | Parámetro `title` de `DsToast` |
| `data.message` | Texto de `Snackbar.make` | `message` de `showSnackbar` |
| `data.actionLabel` | `setAction` | `actionLabel` de `showSnackbar` |
| `bindings.open` | `show()` y `dismiss()` del Snackbar | `SnackbarHostState.showSnackbar`, que vuelve al cerrarse, y `currentSnackbarData?.dismiss()` |
| `config.variant` | `variant` de `DsToastView` | Parámetro `variant` de `DsToast` |
| `config.persistent` | `Snackbar.LENGTH_INDEFINITE` | `SnackbarDuration.Indefinite` |
| `config.showIcon` | `showIcon` de `DsToastView` | Parámetro `showIcon` de `DsToast` |
| `config.dismissible` | `dismissible` de `DsToastView` | `withDismissAction` de `showSnackbar` |
| `accessibility.closeLabel` | `contentDescription` del botón de cerrar | Parámetro `closeLabel`, que va a `contentDescription` |
| `events.onClose` | `BaseTransientBottomBar.BaseCallback.onDismissed` | Resultado `SnackbarResult.Dismissed` de `showSnackbar` |
| `events.onActionPress` | Escucha de `setAction` | Resultado `SnackbarResult.ActionPerformed` de `showSnackbar` |

#### Solo en esta plataforma

- En el código nativo se llama Snackbar. La píldora del sistema (`android.widget.Toast`) no es este componente ni otro del DSDD: no admite acción, desde la API 30 no admite vista propia ni posición, y la pinta el sistema, con el icono de la app, sin los tokens del DS. Solo se usa para un aviso que tiene que verse con la app en segundo plano (por ejemplo, «Descarga completada»); con la app en primer plano, siempre este componente, como recomienda la referencia de `Toast` de Android.
- Sale abajo, encima de la barra de navegación y de un botón flotante, a `toast.edge-offset` de ellos.
- `SnackbarHostState` encola: uno a la vez, como pide el contrato.

#### Área táctil y texto

- La acción es un Button secondary-inverse `sm`, con un área táctil de 48 × 48 dp como mínimo, aunque su contorno mida el alto del Button `sm`, `button.size.sm.height`.
- Cerrar es un IconButton tertiary-inverse, con su área táctil de 48 × 48 dp; su icono mide el del IconButton `sm`, `icon-button.size.sm.icon-size`.
- El mensaje escala con el tamaño de letra del sistema, en sp, y el toast crece hacia abajo. Si la acción no cabe al lado, baja a su propia línea.

#### Reglas de la plataforma

- Los colores y las medidas salen de los tokens `toast.*`; nunca un color suelto en el componente.
- Un toast con acción lleva `SnackbarDuration.Indefinite`; sin acción, `SnackbarDuration.Long`. `SnackbarHost` ya alarga el tiempo con el que recomiende el sistema para quien lo necesita (`calculateRecommendedTimeoutMillis`).
- Ocupa el ancho de la pantalla menos `toast.edge-offset` a cada lado, entre `toast.min-width` y `toast.max-width` (`widthIn`).

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`toast.success.border.default` → `@color/toast_success_border_default`). Cada ficha enseña solo los de su tecnología.

#### XML · Uso

```kotlin
DsToastView.make(vista, variant = ToastVariant.Success, message = getString(R.string.producto_eliminado))
    .setAction(R.string.deshacer) { deshacer() }
    .setDuration(Snackbar.LENGTH_INDEFINITE)
    .show()
```

#### Jetpack Compose · Uso

```kotlin
scope.launch {
    val resultado = toasts.showSnackbar(
        DsToastVisuals(
            variant = ToastVariant.Success,
            message = "Eliminaste el producto de tu carrito",
            actionLabel = "Deshacer",
            duration = SnackbarDuration.Indefinite,
        ),
    )
    if (resultado == SnackbarResult.ActionPerformed) deshacer()
}
```

#### Jetpack Compose · Componente

```kotlin
@Composable
fun DsToast(
    data: SnackbarData,
    modifier: Modifier = Modifier,
    closeLabel: String = "Cerrar",
) {
    val v = data.visuals as DsToastVisuals
    Surface(
        modifier = modifier
            .padding(DsTokens.ToastEdgeOffset)
            .widthIn(min = DsTokens.ToastMinWidth, max = DsTokens.ToastMaxWidth)
            .semantics { liveRegion = if (v.variant == ToastVariant.Error) LiveRegionMode.Assertive else LiveRegionMode.Polite },
        shape = RoundedCornerShape(DsTokens.ToastRadius),
        color = v.variant.bg,
        border = BorderStroke(DsTokens.ToastBorderWidth, v.variant.border),
        shadowElevation = DsTokens.ToastShadow,
    ) {
        Row(
            modifier = Modifier.padding(horizontal = DsTokens.ToastPaddingHorizontal, vertical = DsTokens.ToastPaddingVertical),
            horizontalArrangement = Arrangement.spacedBy(DsTokens.ToastGap),
        ) {
            if (v.showIcon) Icon(v.variant.icon, contentDescription = null, tint = v.variant.iconColor)
            Column(Modifier.weight(1f).padding(top = DsTokens.ToastContentOffset), verticalArrangement = Arrangement.spacedBy(DsTokens.ToastContentGap)) {
                v.title?.let { Text(it, color = DsTokens.ToastTitleTextDefault, style = DsTypography.ToastTitle) }
                Text(v.message, color = v.variant.text, style = DsTypography.ToastMessage)
            }
            v.actionLabel?.let { DsButton(it, onPress = { data.performAction() }, variant = DsButtonVariant.SecondaryInverse, size = DsButtonSize.Sm) }
            if (v.withDismissAction) IconButton(onClick = { data.dismiss() }) {
                Icon(iconoCerrar, contentDescription = closeLabel, tint = DsTokens.IconButtonTertiaryInverseIconDefault)
            }
        }
    }
}
```

## Traducción a Figma

Component set `Toast`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `variant` | variante | `info` · `success` · `error` · `warning` | `config.variant` |
| `open` | variante | `false` · `true` | `bindings.open` |
| `showIcon` | booleano | — | `config.showIcon`: enseña `status-icon` |
| `showTitle` | booleano | — | `data.title`: enseña `title` |
| `title` | texto | — | `data.title` |
| `message` | texto | — | `data.message` |
| `showAction` | booleano | — | `data.actionLabel`: enseña `action`; el texto va en la instancia de la parte |
| `dismissible` | booleano | — | `config.dismissible`: enseña `close` |

**Sin propiedad propia en Figma:**

- `config.persistent`: no tiene parte, no cambia el dibujo

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `toast`: 39 variables, una por token de «Tokens autorizados» salvo el que es sombra o tipografía compuesta, que en Figma es un estilo de Foundations. Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 14/11/2026 · Sale del Toast v2.0.0 de Figma de Web y del Snackbar de Android y de iOS, que solo eran inventario. Un componente en las tres plataformas, con un nombre: Toast, el de Web, Chakra y Spectrum. En Android y en iOS se llama Snackbar en el código nativo, y lo dice su documento.
- 15/11/2026 · **Un solo componente, la barra, en las tres plataformas** (decisión del responsable del DSDD). La píldora que Android saca con `android.widget.Toast` no entra en el DSDD: es del sistema, solo texto, sin acción y, desde Android 11, sin vista propia ni posición, así que no puede llevar los tokens; en Web e iOS no existe. Una confirmación corta («Copiado», «Agregado a favoritos») es este Toast con solo el mensaje, sin una variante compacta aparte. La regla de cuándo se usa la píldora, en `toast.android.md`.
- 18/11/2026 · **Al copiar, la confirmación sale en el propio botón, no en un Toast** (aprobado por el responsable del DSDD el 18/11/2026, como excepción a la decisión anterior; CDS-T46; contrastado con Carbon y GOV.UK). El botón de copiar sigue a la vista y la pantalla no cambia: un Toast en la región de avisos confirmaría lejos de donde se miró. El Button o el IconButton pasa un momento a «Copiado» y lo anuncia como mensaje de estado (WCAG 4.1.3). Las demás confirmaciones cortas, como «Añadido a favoritos», siguen siendo este Toast.
- 14/11/2026 · **Sustituida el 15/12/2026.** Superficie elevada (`surface.raised`) con el borde del tipo y sombra, no la superficie oscura de producción. Medido: sobre la superficie invertida (`surface.background.secondary`) ningún icono de estado llega a 3:1 en Coppel Dark (el mejor, 2,55:1) y la acción no llega a 4,5:1 en ninguno de los dos temas (2,48:1 en Coppel Light). Con la superficie elevada, todo cumple con semánticos que ya existen. Es la práctica de Fluent, Carbon y Atlassian.
- 14/11/2026 · Con iconos de tipo, como Web, y no sin ellos, como pedía la documentación de las apps. La contradicción se resuelve con WCAG 1.4.1: el tipo se reconoce por el icono y no solo por el color del borde, y son los mismos iconos del Alert.
- 14/11/2026 · Lo que separa al Toast del Alert: dónde vive (flota en la región de avisos, con `toast.shadow` y `toast.layer`; el Alert va dentro del contenido), cuánto dura (se va solo; el Alert se queda), qué lleva (una acción en botón; el Alert, un enlace) y cuántos hay (uno a la vez). Los tipos y sus iconos se comparten a propósito; el aspecto, desde el 15/12/2026, no.
- 14/11/2026 · Un toast con acción no se cierra solo (`config.persistent`), como piden Spectrum y Material por accesibilidad (por confirmar en su documentación): con un lector de pantalla, la acción tiene que dar tiempo a llegar a ella. Lo exige la primera restricción del contrato.
- 14/11/2026 · El tiempo en pantalla de un toast no persistente no tiene token: el sistema no tiene un rol para él y no se escribe un valor suelto. Se propone al equipo en el informe, con el mínimo de 5 segundos que usa Spectrum (por confirmar en su documentación). Mientras tanto, cada plataforma usa el suyo largo.
- 14/11/2026 · Rol `status` en el contrato, y `error` anunciado con prioridad en cada plataforma. El contrato admite un solo rol, y que dependa de la variante es un hueco de la norma: va al informe.
- 14/11/2026 · Mensaje en `font-weight.label`, 600, y título en 700 a 16 px, como en el Alert, por la misma medida de tinta: Sharp Sans en 400 pinta el 66 % del Poppins original a 14 px. La acción, en 700, para distinguirse del mensaje también por el peso, como pedía la documentación de las apps.
- 14/11/2026 · Ancho de `size.message.min-width` a `size.message.max-width`, los del Alert.
- 14/11/2026 · Dónde sale lo decide la región de avisos de cada plataforma, no el toast: abajo en las apps, encima de la barra de navegación, como Material, y arriba a la derecha en Web, bajo la cabecera y cerca del carrito, como el caso de producción.
- 14/11/2026 · Uno a la vez, en cola, como pedía la documentación de las apps y hace Material. Producción acortaba el tiempo de cada uno si llegaban varios; se descarta, porque acortar el tiempo va contra WCAG 2.2.1.
- 14/11/2026 · Una sola acción. El «Text & longer action» de las apps (acción larga debajo del texto) se mantiene como comportamiento: si la acción no cabe al lado, baja a su propia línea.
- 16/11/2026 · **Cerrar y acción componen el IconButton y el Button** (regla 31 de `/dsdd`, decisión del responsable del DSDD): cerrar es un IconButton tertiary-neutral `sm` y la acción, un Button secondary `sm`. La acción iba en 700 para no distinguirse solo por el color; como Button tertiary quedaba en 600, igual que el mensaje, así que pasa al secondary, que se distingue por su contorno (WCAG 1.4.1). Sustituye a la decisión del peso 700 del 14/11/2026. El área de cerrar en Web pasa a ser la del IconButton `sm`.
- 17/11/2026 · **Título de cuatro palabras y mensaje de doce como mucho (`maxWords`).** El toast desaparece solo: lo que no se lee en dos líneas antes de que se vaya no se ha dicho.
- 17/11/2026 · **Sin tokens propios en la acción y cerrar** (fuente v6.0.0, CDS-T41). Se pintan con los del componente que componen (regla 31): ningún archivo de Figma enlazaba los suyos, que repetían los mismos semánticos. Se borraron `toast.action.*`, `toast.close.*` y `toast.close-size`.
- 15/12/2026 · **Superficie invertida, `surface.inverse.default`** (decisión del responsable del DSDD, CDS-T76; sale de la revisión de Iván: «parece un alert»).
  Sustituye a la superficie elevada del 14/11/2026: con la misma superficie, el mismo borde y los mismos iconos, el Toast y el Alert solo se
  distinguían por la sombra. Lo que aquel día lo impedía ya está resuelto: hay un color de icono de cada tipo para esta superficie
  (`icon.states.<tipo>.inverse`) y los controles tienen su variante, Button secondary-inverse e IconButton tertiary-inverse. Es la práctica de
  Material 3 (`inverse-surface`) y de Polaris. El borde del tipo se va: sobre azul marino no añade nada al icono.
- 15/12/2026 · **Un mensaje propio por tipo en los ejemplos.** Los cuatro enseñaban el de éxito, y el de error decía que el producto se agregó.

## Preguntas abiertas

- ¿Hay mensajes de Coppel que por ley o por negocio no puedan ir en un toast porque desaparecen, como un cargo o una condición de crédito?

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario del Snackbar de Android y del Toast de Web |
| 0.2.0 | 16/11/2026 | Beta | Cerrar es un IconButton y la acción un Button secondary (regla 31) |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 15/12/2026 | Beta | Superficie invertida, con la acción en `secondary-inverse` y cerrar en `tertiary-inverse` (CDS-T76) |

## Contrato completo · JSON

Contenido íntegro de `componentes/toast/toast.contrato.json`, con SHA-1 `a1168e0a26ad71a1e834e76c4f3dd5d802d61ddf`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "toast",
  "name": "Toast",
  "version": "0.6.0",
  "category": "feedback",
  "description": "Confirma el resultado de una acción con un mensaje breve que flota sobre la pantalla, sin interrumpir ni mover el foco.",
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
      "description": "La superficie invertida, con sombra. Flota sobre el contenido, en la región de avisos de la pantalla."
    },
    {
      "name": "status-icon",
      "kind": "icon",
      "presentWhen": "config.showIcon",
      "description": "El icono del tipo de mensaje. Sale de la variante, no se elige."
    },
    {
      "name": "title",
      "kind": "text",
      "presentWhen": "data.title",
      "description": "El título, encima del mensaje. Es texto, no un encabezado de la página."
    },
    {
      "name": "message",
      "kind": "text",
      "required": true,
      "description": "El texto del mensaje, en una o dos líneas."
    },
    {
      "name": "action",
      "kind": "control",
      "interactive": true,
      "presentWhen": "data.actionLabel",
      "description": "Es un Button secondary-inverse sm con una acción rápida, como «Deshacer» o «Ver carrito». Al pulsarlo, el toast se cierra."
    },
    {
      "name": "close",
      "kind": "control",
      "interactive": true,
      "presentWhen": "config.dismissible",
      "description": "Es un IconButton tertiary-inverse sm con el icono close, a la derecha: cierra el toast."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, cart-item-removed-toast)."
  },
  "data": [
    {
      "name": "title",
      "type": "string",
      "description": "Título del toast, encima del mensaje. Sin él, el toast empieza por el mensaje.",
      "part": "title",
      "maxWords": 4
    },
    {
      "name": "message",
      "type": "string",
      "required": true,
      "description": "Texto del mensaje: qué ha pasado.",
      "part": "message",
      "maxWords": 12
    },
    {
      "name": "actionLabel",
      "type": "string",
      "description": "Texto de la acción. Sin él, la acción no se pinta.",
      "part": "action"
    }
  ],
  "bindings": [
    {
      "name": "open",
      "type": "boolean",
      "default": true,
      "changeEvent": "onClose",
      "part": "close",
      "description": "Si el toast está en pantalla. Pasa a false al pulsar cerrar, al pulsar la acción o, si no es persistente, al acabar su tiempo, y se emite onClose. Su valor lo guarda quien usa el componente."
    }
  ],
  "config": [
    {
      "name": "variant",
      "type": "enum",
      "values": [
        "info",
        "success",
        "error",
        "warning"
      ],
      "default": "info",
      "description": "Tipo de mensaje. Fija el icono y su color.",
      "tokens": [
        "toast.info.*",
        "toast.success.*",
        "toast.error.*",
        "toast.warning.*"
      ],
      "tokenGroups": {
        "info": "toast.info",
        "success": "toast.success",
        "error": "toast.error",
        "warning": "toast.warning"
      },
      "part": "container"
    },
    {
      "name": "persistent",
      "type": "boolean",
      "default": false,
      "description": "Si es true, no se cierra solo: se queda hasta que la persona lo cierra o pulsa la acción. Con false se cierra al acabar su tiempo, que se detiene con el cursor encima o con el foco dentro."
    },
    {
      "name": "showIcon",
      "type": "boolean",
      "default": true,
      "description": "Pinta el icono del tipo de mensaje.",
      "part": "status-icon"
    },
    {
      "name": "dismissible",
      "type": "boolean",
      "default": true,
      "description": "Pinta el botón de cerrar.",
      "part": "close"
    }
  ],
  "state": [],
  "interactions": {
    "action": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "close": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "status",
    "keyboard": [
      "activate",
      "dismiss"
    ],
    "properties": [
      {
        "name": "closeLabel",
        "type": "string",
        "default": "Cerrar",
        "description": "Nombre accesible del botón de cerrar, que solo lleva icono.",
        "part": "close"
      }
    ]
  },
  "events": [
    {
      "name": "onClose",
      "type": "event",
      "description": "Se emite al cerrarse el toast, sea con cerrar, con la acción o al acabar su tiempo. Es el aviso de cambio de bindings.open.",
      "payload": "none"
    },
    {
      "name": "onActionPress",
      "type": "event",
      "description": "Se emite al pulsar la acción, antes de cerrarse.",
      "payload": "none"
    }
  ],
  "constraints": [
    {
      "when": {
        "config.persistent": false
      },
      "require": {
        "absent": "data.actionLabel"
      },
      "severity": "error",
      "message": "Un toast con acción no se cierra solo (WCAG 2.2.1): config.persistent en true."
    },
    {
      "when": {
        "config.persistent": true,
        "config.dismissible": false
      },
      "require": {
        "present": "data.actionLabel"
      },
      "severity": "error",
      "message": "Un toast que no se cierra solo necesita una forma de cerrarlo: config.dismissible o una acción."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para confirmar el resultado de una acción que la persona acaba de hacer, sin interrumpirla.",
      "Con un mensaje que se entiende solo, en una o dos líneas.",
      "actionLabel para una acción rápida y que se puede deshacer, como «Deshacer» o «Ver carrito»; entonces es persistent y no se cierra solo.",
      "Uno a la vez: si llega otro, espera a que se cierre el anterior."
    ],
    "never": [
      "Para un error que impide seguir o un mensaje que hay que leer antes de continuar: eso es un Alert en la pantalla o un modal.",
      "Para información que acompaña al contenido y se queda en la pantalla: eso es un Alert.",
      "Con más de una acción, o con una acción que no se puede hacer también desde otro sitio de la pantalla.",
      "Llevando el foco hasta él al aparecer.",
      "Para confirmar que se copió algo: «Copiado» sale en el propio botón de copiar, que sigue a la vista, y se anuncia como mensaje de estado."
    ]
  },
  "openQuestions": [
    "¿Hay mensajes de Coppel que por ley o por negocio no puedan ir en un toast porque desaparecen, como un cargo o una condición de crédito?"
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/toast/toast.contrato.json` | `a1168e0a26ad71a1e834e76c4f3dd5d802d61ddf` |
| `componentes/toast/toast.guia.md` | `dd742ff8e8a1e240ac2f8bb3604e98e3a5f98aa6` |
| `componentes/toast/toast.android.md` | `6f2d4200548613dcbc546522716c6bebb0ae7f54` |
| `tokens/componentes/toast.tokens.json` | `409a1ca2a1e82a800b9d2443ca1e83d93e408f18` |
