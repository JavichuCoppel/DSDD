# Tooltip · Android

**Versión del contrato:** 0.5.1 · **Categoría:** feedback · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** XML, Jetpack Compose

## Propósito y alcance

Nombra o explica en una frase corta el control sobre el que se pasa el cursor o que recibe el foco, sin sacar de la pantalla.

> **Borrador.** Propuesta del 15/11/2026, sin aprobar. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Tooltip nombra o explica en una frase corta el control sobre el que se pasa el cursor o que recibe el foco. Aparece junto al control, flota sobre la página y se va en cuanto el cursor y el foco salen de él. No se pulsa y no lleva nada que se pulse.

Si hace falta un enlace, un botón o un texto largo, ya no es un tooltip. Para guiar por una pantalla nueva, paso a paso y señalando cada parte, está el Coachmark, que se queda abierto y lleva sus botones. Si el mensaje informa del resultado de una acción, es un toast. Si lo que dice es imprescindible para seguir, va escrito en la pantalla: como texto de ayuda de un campo o como un Alert.

```ejemplo
top: Realiza tus búsquedas por voz
```

Esta spec se genera desde `componentes/tooltip/tooltip.contrato.json`, `componentes/tooltip/tooltip.guia.md`, `componentes/tooltip/tooltip.android.md`, `tokens/componentes/tooltip.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

El caso real de Coppel.com: el botón del micrófono del buscador, que solo lleva icono, enseña «Realiza tus búsquedas por voz» al pasar el cursor. Sirve igual para los botones de solo icono de una barra de herramientas, de una tabla o de una tarjeta (favoritos, comparar, compartir) y para una abreviatura que conviene explicar. En una pantalla solo hay un tooltip abierto a la vez: al pasar a otro control, el anterior se cierra.

En un grupo de avatares, el nombre de cada persona sale en un tooltip solo si su Avatar va dentro de un Button, que es el que recibe el foco. Si los avatares no se pulsan, los nombres van escritos o en el nombre accesible del grupo.

### Cuándo usarlo

```ejemplo
bottom: Agregar a favoritos
```

- Para nombrar un botón de solo icono o dar una pista breve de un control que se puede enfocar.
- Con una frase corta. Si nombra un botón de solo icono, dice lo mismo que su nombre accesible; si no, completa lo que el control ya dice.
- Que se abra con el cursor y con el foco, que se pueda pasar el cursor por encima sin que se cierre y que se cierre con Escape.

### Cuándo no usarlo

```ejemplo
top: Consulta los términos y condiciones del crédito antes de continuar con la compra
```

- Con información imprescindible para seguir: si se pierde cuando no se abre, va en la pantalla.
- Con enlaces, botones o cualquier otro control dentro: para guiar por una pantalla, paso a paso, está el Coachmark.
- Sobre algo que no recibe el foco, como un texto suelto o un control deshabilitado.
- Como única forma de explicar algo en las apps: en una pantalla táctil solo sale con una pulsación larga, que nadie descubre.
- Para la ayuda de un campo de formulario: va en su texto de ayuda (`data.helperText` del campo), siempre visible.
- Para la ayuda de un campo que pasa de dos líneas: se abre con un Button `tertiary` bajo el campo («Cómo encontrarlo») que abre un Modal en web o un BottomSheet en las apps.

## Anatomía

```ejemplo
top: Realiza tus búsquedas por voz
```

1. **Contenedor** (`container`): la superficie invertida, con `tooltip.bg.default`, `tooltip.radius` y el relleno `tooltip.padding-vertical` y `tooltip.padding-horizontal`. Crece con el texto hasta `tooltip.max-width`.
2. **Texto** (`text`): `data.text`, con `tooltip.text.default`, `tooltip.font-size`, `tooltip.font-weight` y `tooltip.line-height`. Se parte en varias líneas al llegar al ancho máximo.
3. **Flecha** (`arrow`): apunta al control, mide `tooltip.arrow-size` de alto y lleva el color del contenedor. Entre su punta y el control quedan `tooltip.offset`. Con `config.align` en `start` o `end` se separa del borde el radio del contenedor, para no caer en la esquina. No está con `config.showArrow` en `false`.

El tooltip queda en la capa `tooltip.layer`, por encima de todo, y aparece y se va con un fundido de `tooltip.transition-duration`.

**Otros tokens del componente.** Tipografía: `tooltip.font-family`. Movimiento: `tooltip.transition-easing`. Qué pinta cada uno lo dice su descripción en `tooltip.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | La superficie invertida sobre la página, azul marino en Coppel Light, con el texto dentro. Flota por encima de todo y no se pulsa. |
| `text` | text | Siempre | No | La frase del tooltip, en una línea si cabe. Se parte en varias al llegar al ancho máximo. |
| `arrow` | indicator | Con `config.showArrow` | No | El pico que apunta al control que lo abre, del mismo color que el contenedor. Sale del lado que mira al control (config.placement) y se coloca al inicio, en el centro o al final de ese lado (config.align). |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, header-voice-search-tooltip).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `text` | string | — | — | Sí | `text` | — | Lo que dice el tooltip: el nombre del control o una pista breve. Es texto plano, sin enlaces ni formato. Como mucho, 12 palabras. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `open` | boolean | `false` | `onOpenChange` | — | Si el tooltip está a la vista. Se abre al pasar el cursor por el control o al darle el foco, y se cierra al salir de los dos o con Escape. Su valor lo guarda quien usa el componente. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `placement` | enum | `top` · `bottom` · `start` · `end` | `top` | No | `arrow` | — | Lado del control en que prefiere salir. Si no cabe, la plataforma lo pasa al lado contrario. start y end siguen el sentido de lectura. |
| `align` | enum | `start` · `center` · `end` | `center` | No | `arrow` | — | Dónde queda la flecha a lo largo del lado: al inicio, en el centro o al final, y con ella el tooltip, alineado con ese borde del control. start y end siguen el sentido de lectura en top y bottom, y van de arriba abajo en start y end. |
| `showArrow` | boolean | — | `true` | No | `arrow` | — | Si lleva flecha. Sin ella, el tooltip sale igual junto al control, sin señalarlo. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `tooltip` · teclado: `dismiss`.

Sin propiedades en esta parte.

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onOpenChange` | event · lleva `boolean` | — | — | No | — | — | Se emite al abrirse o cerrarse, con el valor nuevo. Es el aviso de cambio de bindings.open. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

Ninguna.

## Variantes y jerarquías

Una sola apariencia, la superficie invertida: azul marino en Coppel Light. `config.placement` elige en qué lado del control sale, y `config.align`, dónde va la flecha a lo largo de ese lado: al inicio, en el centro o al final. Con eso hay doce posiciones, y la flecha siempre apunta al control.

```ejemplo
top: Arriba
bottom: Abajo
start: Al inicio
end: Al final
```

```ejemplo
top align-start: Arriba, al inicio
top: Arriba, en el centro
top align-end: Arriba, al final
```

| `config.placement` | Sale | Cuándo |
|---|---|---|
| `top` | Encima del control | Por defecto. |
| `bottom` | Debajo | Cuando encima taparía algo que se está leyendo, como el texto de un buscador. |
| `start` | Al inicio de la línea, a la izquierda en español | Controles pegados al borde final de la pantalla. |
| `end` | Al final de la línea | Controles de una columna estrecha al inicio, como un menú lateral. |

| `config.align` | La flecha va | Cuándo |
|---|---|---|
| `center` | En el centro del lado | Por defecto. |
| `start` | Al inicio del lado: a la izquierda en `top` y `bottom`, arriba en `start` y `end` | El control está cerca del borde inicial de la pantalla y un tooltip centrado se saldría. |
| `end` | Al final del lado | El control está cerca del borde final. |

`config.showArrow` en `false` lo deja sin flecha, junto al control igual.

```ejemplo
top no-arrow: Sin flecha
```

Si no cabe en el lado elegido, la plataforma lo pasa al contrario y conserva la alineación. No hay variantes de color: una segunda superficie no diría nada distinto.

## Estados

| Estado | Qué pasa |
|---|---|
| Cerrado | `bindings.open` en `false`: no se ve ni se anuncia. |
| Abierto | Al pasar el cursor por el control, con un retardo corto para que no parpadee al cruzar la pantalla, o al darle el foco con el teclado, sin retardo. `bindings.open` pasa a `true` y se emite `onOpenChange`. |
| Con el cursor encima del tooltip | Sigue abierto: se puede llevar el cursor hasta él para leerlo o ampliarlo. |
| Cerrado por la persona | Escape lo cierra sin mover el cursor ni el foco. También se cierra al salir el cursor del control y del tooltip, al perder el control el foco o al pulsar el control. |

No tiene hover, pulsado ni foco propios: no es interactivo, y por eso `interactions` va vacío.

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `tooltip.bg.default` | color | `surface.inverse.default` | #081754 | #CDD7ED | Fondo del contenedor y de la flecha: la superficie invertida, azul marino en Coppel Light y azul muy claro en Coppel Dark. |
| `tooltip.text.default` | color | `text.body.inverse` | #E3E3E3 | #081754 | Texto sobre la superficie invertida. |
| `tooltip.padding-vertical` | dimension | `spacing.4` | 4px | 4px | Relleno arriba y abajo. |
| `tooltip.padding-horizontal` | dimension | `spacing.8` | 8px | 8px | Relleno a izquierda y derecha. |
| `tooltip.max-width` | dimension | `size.message.min-width` | 288px | 288px | Ancho máximo: a partir de aquí el texto se parte en otra línea. Provisional, con el valor del ancho mínimo de un mensaje, hasta que exista un rol propio para las pistas (informe). |
| `tooltip.radius` | dimension | `rounded.xs` | 4px | 4px | Radio de las esquinas. |
| `tooltip.arrow-size` | dimension | `spacing.8` | 8px | 8px | Alto de la flecha; su base mide el doble. |
| `tooltip.offset` | dimension | `spacing.4` | 4px | 4px | Separación entre la punta de la flecha y el control. |
| `tooltip.font-size` | dimension | `font-size.body.sm` | 12px | 12px | Tamaño del texto. |
| `tooltip.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Familia del texto. |
| `tooltip.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso del texto. En 400, Sharp Sans pinta mucho menos que el Poppins del original (medido en el Alert). |
| `tooltip.line-height` | number | `line-height.body` | 1.5 | 1.5 | Interlineado del texto. |
| `tooltip.layer` | number | `layer.tooltip` | 1800 | 1800 | Queda por encima de todo, también de un modal y de un toast. |
| `tooltip.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | Duración del fundido al aparecer y al irse. |
| `tooltip.transition-easing` | cubicBezier | `motion.easing.enter` | cubic-bezier(0, 0, 0.58, 1) | cubic-bezier(0, 0, 0.58, 1) | Curva del fundido. |

## Contenido

Guía de voz: contenido/escritura. Límites: `text`, como mucho 12 palabras.

## Accesibilidad

- Rol `tooltip`. El control lo enlaza con su descripción accesible, así que el lector de pantalla lo lee después del nombre del control.
- Si el tooltip nombra un botón de solo icono, su texto es el mismo que el nombre accesible del botón, y entonces no se enlaza como descripción, para que no se lea dos veces.
- WCAG 1.4.13, contenido al pasar el cursor o al enfocar: se puede descartar con Escape sin mover nada, se puede pasar el cursor por encima sin que se cierre, y se queda abierto mientras el cursor o el foco sigan ahí.
- WCAG 2.1.1 y 2.4.7: sale también con el foco del teclado, no solo con el cursor. Por eso no se pone sobre algo que no se puede enfocar.
- No lleva información imprescindible ni controles: quien no lo abre, por usar una pantalla táctil o por no pasar el cursor, no pierde nada.
- El texto llega a 12,98:1 sobre su fondo en Coppel Light y a 11,53:1 en Coppel Dark.
- Funciona en Coppel Light y Coppel Dark sin cambiar nada del contrato: el tema lo ponen los tokens.

Comprobado: el contraste del texto, con `validar.mjs` y con la fórmula de WCAG 2.2 sobre los semánticos, en los dos temas. No se ha probado con NVDA, JAWS, TalkBack ni VoiceOver, y esta guía no certifica el comportamiento de cada plataforma.

### En Android

- **Nivel WCAG:** AA · **Rol:** sin rol propio en Android: el tooltip es visual.

**TalkBack**

- El control lleva su nombre en `contentDescription`, con el mismo texto que el tooltip si es un botón de solo icono: TalkBack no lee el tooltip, así que el nombre no puede depender de él.
- El texto pasa de 4,5:1 sobre su fondo en los dos temas.

**Teclado**

- Con teclado físico, el foco en el control lo abre y Escape lo cierra: por confirmar en `TooltipBox`.

## Reglas: siempre y nunca

### Siempre

- Para nombrar un botón de solo icono o dar una pista breve de un control que se puede enfocar.
- Con una frase corta. Si nombra un botón de solo icono, dice lo mismo que su nombre accesible; si no, completa lo que el control ya dice.
- Que se abra con el cursor y con el foco, que se pueda pasar el cursor por encima sin que se cierre y que se cierre con Escape.

### Nunca

- Con información imprescindible para seguir: si se pierde cuando no se abre, va en la pantalla.
- Con enlaces, botones o cualquier otro control dentro: para guiar por una pantalla, paso a paso, está el Coachmark.
- Sobre algo que no recibe el foco, como un texto suelto o un control deshabilitado.
- Como única forma de explicar algo en las apps: en una pantalla táctil solo sale con una pulsación larga, que nadie descubre.
- Para la ayuda de un campo de formulario: va en su texto de ayuda (data.helperText del campo), siempre visible.
- Para la ayuda de un campo que pasa de dos líneas: se abre con un Button tertiary bajo el campo («Cómo encontrarlo») que abre un Modal en web o un BottomSheet en las apps.

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML | planned | 0.2.0 | 15/11/2026 | Sin vista propia todavía. El tooltipText del sistema no lee los tokens del DS |
| Jetpack Compose | beta | 0.2.0 | 15/11/2026 | TooltipBox y PlainTooltip de Material 3, envueltos en DsTooltip con los colores y las medidas del DS |

#### Cómo se llama cada parte del contrato

| Contrato | XML | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` del control (por confirmar) | `Modifier.testTag` de `PlainTooltip` |
| `data.text` | `android:tooltipText` del control (por confirmar) | Parámetro `text`, que pinta `PlainTooltip` |
| `bindings.open` | Sin equivalente: lo abre el sistema (por confirmar) | `TooltipState.isVisible`, con `show()` y `dismiss()` |
| `config.placement` | Sin equivalente: el sistema lo coloca (por confirmar) | Parámetro `placement`, que elige el `PopupPositionProvider` (por confirmar para `start` y `end`) |
| `config.align` | Sin equivalente (por confirmar) | Parámetro `align`, que desplaza el `PopupPositionProvider` hacia el inicio o el final del control (por confirmar) |
| `config.showArrow` | Sin equivalente (por confirmar) | `caretShape` de `PlainTooltip` solo si es `true` |
| `events.onOpenChange` | Sin equivalente (por confirmar) | Parámetro `onOpenChange`, que se llama al cambiar `isVisible` |

#### Solo en esta plataforma

- En una pantalla táctil se abre con una pulsación larga sobre el control, y con el cursor si hay ratón. Por eso nunca es la única forma de saber qué hace un control.

#### Área táctil y texto

- El tooltip no tiene nada que se pulse: el área es la del control que lo abre, y no baja de 48 × 48 dp.
- El texto escala con el tamaño de letra del sistema, en sp, y se parte en varias líneas al llegar a `tooltip.max-width`.

#### Reglas de la plataforma

- Los colores y las medidas salen de los tokens `tooltip.*`: `containerColor` y `contentColor` de `PlainTooltip`, y la forma con `tooltip.radius`.
- La flecha es el `caretShape` de `PlainTooltip` (Material 3 1.4 o posterior, por confirmar), con `tooltip.arrow-size`; sin flecha, `caretShape` se queda en su valor por defecto, sin pico.
- La separación con el control es `tooltip.offset`, en `rememberPlainTooltipPositionProvider`.
- Se cierra solo al pasar el tiempo del sistema; con `isPersistent = false`, que es el valor por defecto.

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`tooltip.bg.default` → `DsTokens.TooltipBgDefault`). Cada ficha enseña solo los de su tecnología.

#### XML · Uso

```xml
<!-- Planificado: el tooltip del sistema no lee los tokens del DS. Mientras tanto, el nombre va en contentDescription. -->
<ImageButton
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:contentDescription="@string/busqueda_por_voz"
    android:tooltipText="@string/busqueda_por_voz" />
```

#### Jetpack Compose · Uso

```kotlin
DsTooltip(text = "Realiza tus búsquedas por voz") {
    IconButton(onClick = { buscarPorVoz() }) {
        Icon(iconoMicrofono, contentDescription = "Realiza tus búsquedas por voz")
    }
}
```

#### Jetpack Compose · Componente

```kotlin
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun DsTooltip(
    text: String,
    modifier: Modifier = Modifier,
    placement: TooltipPlacement = TooltipPlacement.Top,
    align: TooltipAlign = TooltipAlign.Center,
    showArrow: Boolean = true,
    onOpenChange: (Boolean) -> Unit = {},
    content: @Composable () -> Unit,
) {
    val state = rememberTooltipState()
    LaunchedEffect(state) { snapshotFlow { state.isVisible }.drop(1).collect(onOpenChange) }
    TooltipBox(
        positionProvider = placement.positionProvider(align, DsTokens.TooltipOffset),
        tooltip = {
            PlainTooltip(
                modifier = modifier.widthIn(max = DsTokens.TooltipMaxWidth),
                caretShape = if (showArrow) TooltipDefaults.caretShape(DsTokens.TooltipArrowSize) else null,
                shape = RoundedCornerShape(DsTokens.TooltipRadius),
                containerColor = DsTokens.TooltipBgDefault,
                contentColor = DsTokens.TooltipTextDefault,
            ) { Text(text, style = DsTypography.Tooltip) }
        },
        state = state,
        content = content,
    )
}
```

## Traducción a Figma

Component set `Tooltip`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `placement` | variante | `top` · `bottom` · `start` · `end` | `config.placement` |
| `align` | variante | `start` · `center` · `end` | `config.align` |
| `open` | variante | `false` · `true` | `bindings.open` |
| `text` | texto | — | `data.text` |
| `showArrow` | booleano | — | `config.showArrow`: enseña `arrow` |

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `tooltip`: 15 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 15/11/2026 · **iOS, en `not-applicable`** (norma 1.1.0; decisión del responsable del DSDD: las apps de Coppel solo se usan en teléfono, y en iOS el tooltip solo existe con puntero). Su documento de iOS se retira (`_retirado-tooltip.ios.md`, que el site no lee).
- 14/11/2026 · Sale del Tooltip v2.0.0 de Figma de Web, que solo era inventario. Las apps no tienen tooltip en producción.
- 15/11/2026 · Fondo azul marino, `surface.inverse.default` (`color.navy.600`), el de producción, con `text.body.inverse` encima, como el plain tooltip de Material y el de Spectrum. En Coppel Dark se invierte a `color.navy.100`, como hacía ya el tooltip: oscuro sobre una página clara y claro sobre una oscura. Hasta ahora el fondo era `surface.background.secondary`, `grey/900` en Light, que no es el color de producción. El gris de producción (`grey.700`) se retira: el responsable del DSDD pidió primero los dos colores y, a la vista de la medida, «quita el gris si crees que no es útil» (15/11/2026). No diría nada distinto, y no ayuda ni donde podría: sobre la cabecera azul de Coppel.com (`blue.500`) se separa menos que el azul marino, 1,26:1 frente a 2,37:1.
- 15/11/2026 · Doce posiciones de la flecha: `config.placement` (lado) y `config.align` (inicio, centro o final de ese lado), por la petición del responsable del DSDD (15/11/2026: «asegúrate que pones todas las variantes de flechas […] como la imagen»), que deja sin efecto la flecha siempre centrada del 14/11. Son dos propiedades y no doce valores de una, como el `side` y el `align` de Radix: con `start` y `end` como lados, los valores de uno solo serían `start-start`. En Chakra se juntan en `positioning.placement` (`top-start`).
- 15/11/2026 · `config.showArrow`, la variante sin flecha de producción, como el `hasArrow` de Chakra. Por defecto, con flecha.
- 15/11/2026 · Las tres posiciones `auto` de producción no son una variante: se dibujan igual que una fija y la plataforma resuelve el lado al abrirse. Si no cabe, el tooltip pasa al lado contrario.
- 15/11/2026 · El tooltip «interactivo» de producción, con título, contador, botón y cerrar, es otro componente: el Coachmark. Tiene controles, y `role="tooltip"` no los admite.
- 14/11/2026 · Texto a 12 px, `font-size.body.sm`, como el original y como Material y Spectrum, en peso 600, `font-weight.label`. En el Alert se midió que Sharp Sans en 400 pinta el 66 % de la tinta del Poppins original y en 600, el 114 % (a 14 px). A 12 px falta medirlo al construir en Figma.
- 14/11/2026 · Esquinas de 4 px, `rounded.xs`, y relleno de 4 y 8: es una pieza pequeña, y con el radio de 8 del original el texto de una línea quedaba casi en una píldora.
- 14/11/2026 · Ancho máximo provisional, `size.message.min-width`: hace falta un rol para las pistas cortas, que se propone al equipo en el informe. El valor cabe en la pantalla más estrecha con su margen.
- 14/11/2026 · Sin sombra: la superficie invertida ya se separa de la página.
- 14/11/2026 · El retardo al abrir con el cursor es el de cada plataforma. El sistema no tiene un rol para retardos, y no se escribe un valor suelto: se propone en el informe.
- 14/11/2026 · Categoría `feedback`. Spectrum lo pone entre las capas superpuestas, que la norma no tiene; es lo más cercano.
- 14/11/2026 · iOS en `planned`: en iPhone no hay cursor y no hay tooltip nativo (`.help` solo sale con puntero, en iPad y Mac). En Android sí existe, con pulsación larga, y se usa sobre todo para nombrar botones de solo icono.
- 17/11/2026 · **El texto, de doce palabras como mucho (`data.text`, `maxWords`).** Es una pista breve que se lee en dos líneas; si hace falta más, no es un tooltip.
- 18/11/2026 · **La ayuda de un campo no va en un Tooltip** (CDS-T46; contrastado con GOV.UK, Carbon y Spectrum). La que cabe en dos líneas va en el texto de ayuda del campo, siempre visible (WCAG 3.3.2); la que pasa de dos líneas, tras un Button `tertiary` bajo el campo que abre un Modal en web o un BottomSheet en las apps (un Button y no un Link, porque no lleva a otro sitio). El Tooltip tiene doce palabras como mucho y se cierra al pulsar el control: no sirve para una ayuda larga.
- 18/11/2026 · **En un grupo de avatares, el nombre en un tooltip solo si cada Avatar se pulsa** (CDS-T46; contrastado con Atlassian y Fluent). El Avatar no recibe el foco y el Tooltip no va sobre lo que no lo recibe (WCAG 1.4.13 y 2.1.1): con el Avatar dentro de un Button, sí.

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión. Producción no tenía tooltip en Android; XML, planificado |
| 0.2.0 | 15/11/2026 | Beta | Fondo azul marino (`surface.inverse.default`), la flecha al inicio, en el centro o al final del lado (`config.align`) y sin flecha (`config.showArrow`) |
| 0.4.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |

## Contrato completo · JSON

Contenido íntegro de `componentes/tooltip/tooltip.contrato.json`, con SHA-1 `e2eda32233bd63e89ac48f9ffffe7ef36bd18ea3`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.2.0",
  "id": "tooltip",
  "name": "Tooltip",
  "version": "0.5.1",
  "category": "feedback",
  "description": "Nombra o explica en una frase corta el control sobre el que se pasa el cursor o que recibe el foco, sin sacar de la pantalla.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "not-applicable"
  },
  "notApplicable": {
    "ios": "En iOS el tooltip solo existe con puntero (iPad y Mac), y las apps de Coppel solo se usan en teléfono."
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "description": "La superficie invertida sobre la página, azul marino en Coppel Light, con el texto dentro. Flota por encima de todo y no se pulsa."
    },
    {
      "name": "text",
      "kind": "text",
      "required": true,
      "description": "La frase del tooltip, en una línea si cabe. Se parte en varias al llegar al ancho máximo."
    },
    {
      "name": "arrow",
      "kind": "indicator",
      "required": false,
      "description": "El pico que apunta al control que lo abre, del mismo color que el contenedor. Sale del lado que mira al control (config.placement) y se coloca al inicio, en el centro o al final de ese lado (config.align).",
      "presentWhen": "config.showArrow"
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, header-voice-search-tooltip)."
  },
  "data": [
    {
      "name": "text",
      "type": "string",
      "required": true,
      "description": "Lo que dice el tooltip: el nombre del control o una pista breve. Es texto plano, sin enlaces ni formato.",
      "part": "text",
      "maxWords": 12
    }
  ],
  "bindings": [
    {
      "name": "open",
      "type": "boolean",
      "default": false,
      "changeEvent": "onOpenChange",
      "description": "Si el tooltip está a la vista. Se abre al pasar el cursor por el control o al darle el foco, y se cierra al salir de los dos o con Escape. Su valor lo guarda quien usa el componente."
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
      "description": "Lado del control en que prefiere salir. Si no cabe, la plataforma lo pasa al lado contrario. start y end siguen el sentido de lectura.",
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
      "default": "center",
      "description": "Dónde queda la flecha a lo largo del lado: al inicio, en el centro o al final, y con ella el tooltip, alineado con ese borde del control. start y end siguen el sentido de lectura en top y bottom, y van de arriba abajo en start y end.",
      "part": "arrow"
    },
    {
      "name": "showArrow",
      "type": "boolean",
      "default": true,
      "description": "Si lleva flecha. Sin ella, el tooltip sale igual junto al control, sin señalarlo.",
      "part": "arrow"
    }
  ],
  "state": [],
  "interactions": {},
  "accessibility": {
    "role": "tooltip",
    "keyboard": [
      "dismiss"
    ],
    "properties": []
  },
  "events": [
    {
      "name": "onOpenChange",
      "type": "event",
      "description": "Se emite al abrirse o cerrarse, con el valor nuevo. Es el aviso de cambio de bindings.open.",
      "payload": "boolean"
    }
  ],
  "constraints": [],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para nombrar un botón de solo icono o dar una pista breve de un control que se puede enfocar.",
      "Con una frase corta. Si nombra un botón de solo icono, dice lo mismo que su nombre accesible; si no, completa lo que el control ya dice.",
      "Que se abra con el cursor y con el foco, que se pueda pasar el cursor por encima sin que se cierre y que se cierre con Escape."
    ],
    "never": [
      "Con información imprescindible para seguir: si se pierde cuando no se abre, va en la pantalla.",
      "Con enlaces, botones o cualquier otro control dentro: para guiar por una pantalla, paso a paso, está el Coachmark.",
      "Sobre algo que no recibe el foco, como un texto suelto o un control deshabilitado.",
      "Como única forma de explicar algo en las apps: en una pantalla táctil solo sale con una pulsación larga, que nadie descubre.",
      "Para la ayuda de un campo de formulario: va en su texto de ayuda (data.helperText del campo), siempre visible.",
      "Para la ayuda de un campo que pasa de dos líneas: se abre con un Button tertiary bajo el campo («Cómo encontrarlo») que abre un Modal en web o un BottomSheet en las apps."
    ]
  }
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/tooltip/tooltip.contrato.json` | `e2eda32233bd63e89ac48f9ffffe7ef36bd18ea3` |
| `componentes/tooltip/tooltip.guia.md` | `c540b9cd11af8f6187fdc83d6b81a5caff3602b7` |
| `componentes/tooltip/tooltip.android.md` | `79ed09854e42794762d915be0c73caf80ad76206` |
| `tokens/componentes/tooltip.tokens.json` | `50009bff1fb4e6751e4b8337a45f83e469c69641` |
