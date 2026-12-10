# Skeleton · iOS

**Versión del contrato:** 0.2.1 · **Categoría:** status · **Responsable:** Equipo DSDD · **Estado en iOS:** beta · **Tecnologías:** UIKit, SwiftUI

## Propósito y alcance

Ocupa el sitio del contenido mientras carga, con su forma, para que se vea que algo llega y la pantalla no salte cuando llega.

> **Borrador.** Propuesta del 14/11/2026, a partir del inventario de los Figma de producción de Web, Android e iOS. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Skeleton ocupa el sitio del contenido mientras carga, con su forma: unas líneas donde irá un texto, un círculo donde irá un avatar, un rectángulo donde irá una imagen o un botón. Así se ve que algo llega y cómo será, y la pantalla no salta cuando llega. No dice nada ni se pulsa: pulsa despacio hasta que el contenido lo sustituye.

Sus vecinos: si el avance se puede medir, como una subida, es una ProgressBar. Si no se sabe qué forma tendrá lo que llega, es un Spinner, y si la espera ocurre dentro de un botón, el `loading` del Button. Si la carga falla, no es un Skeleton que sigue pulsando: es un mensaje de error.

```ejemplo
text: Párrafo cargando
```

Esta spec se genera desde `componentes/skeleton/skeleton.contrato.json`, `componentes/skeleton/skeleton.guia.md`, `componentes/skeleton/skeleton.ios.md`, `tokens/componentes/skeleton.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

Pantallas cuya estructura se conoce antes de que lleguen los datos: el listado de productos de Coppel.com, que pinta la columna de filtros y cada tarjeta con su imagen, su nombre, su precio y su botón; el contenido de una hoja inferior en las apps, con su imagen, su título y su precio; un perfil con su avatar. También la transición a una pantalla nueva que tarda más de un segundo en traer sus datos.

Cada pieza del contenido lleva su Skeleton, con la misma forma y el mismo tamaño, y todos los de una región se sustituyen a la vez, o por bloques a medida que llega cada uno.

### Cuándo usarlo

```ejemplo
circle: Avatar
text: Nombre y descripción
rectangle: Imagen del producto
```

- Cuando la espera pasa de un segundo y se conoce la estructura de lo que llega: una lista de productos, una tarjeta, un perfil.
- Con la forma y el tamaño de lo que sustituye: `text` para los textos, `circle` para un avatar, `rectangle` para imágenes, botones y bloques.
- La región que carga se marca como ocupada mientras dura, y cada Skeleton queda oculto para el lector de pantalla: se anuncia la carga una vez, no pieza a pieza.
- Se sustituye por el contenido en cuanto llega, en el mismo sitio y con el mismo tamaño.

### Cuándo no usarlo

```ejemplo
rectangle: Error al cargar
```

- Para una espera de menos de un segundo: el destello molesta más que la espera.
- Cuando falla la carga: entonces va un mensaje de error, como un Alert, con la forma de volver a intentarlo.
- Para un proceso cuyo avance se puede medir, como una subida: eso es una ProgressBar.
- Dentro de un control, como un botón que envía: eso es el loading del Button.
- Cuando no se conoce la forma de lo que llega: eso es un Spinner.
- Con texto dentro: el Skeleton no dice nada, solo ocupa el sitio.
- Sobre `surface.background.primary`: la forma y el fondo son del mismo gris y no se ve.

## Anatomía

```ejemplo
text: Párrafo cargando
```

1. **Forma** (`shape`): la superficie gris, `skeleton.<variante>.bg.default`, con las esquinas de `skeleton.<variante>.radius`. En `text` hay una por línea. Pulsa de opacidad completa a `skeleton.pulse-opacity` y vuelve, en `skeleton.pulse-duration`.

El Skeleton no tiene margen propio: va en el sitio de la pieza que sustituye, con el espacio que esa pieza tendría.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `shape` | indicator | Siempre | No | La forma gris que ocupa el sitio de un texto, una imagen, un avatar o un botón mientras cargan. En text, una por línea. Pulsa despacio, salvo con «reducir movimiento». |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, plp-card-skeleton).

### data · lo que muestra o lleva

Sin propiedades en esta parte.

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `variant` | enum | `text` · `circle` · `rectangle` | `text` | No | `shape` | `skeleton.text.*` · `skeleton.circle.*` · `skeleton.rectangle.*` | La forma de lo que sustituye: text para líneas de texto, circle para un avatar o un icono redondo, rectangle para una imagen, un botón, una etiqueta o un bloque. |
| `lines` | number | — | `3` | No | `shape` | `skeleton.text.height` · `skeleton.text.line-gap` | Solo en text: cuántas líneas. La última es más corta, como la última línea de un párrafo. En circle y rectangle no cuenta: el tamaño lo pone quien lo usa, el de lo que sustituye. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `presentation` · teclado: —.

Sin propiedades en esta parte.

### events · qué avisa

Sin propiedades en esta parte.

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

Ninguna.

## Variantes y jerarquías

```ejemplo
text: Texto
circle: Círculo
rectangle: Rectángulo
```

Las variantes son formas, no jerarquías: se elige la de lo que sustituye.

| Variante | Sustituye a | Tamaño |
|---|---|---|
| `text` | Un texto de una o varias líneas | El ancho de su contenedor; `config.lines` líneas del alto de `skeleton.text.height`, separadas `skeleton.text.line-gap`, y la última al 60 % |
| `circle` | Un avatar o un icono redondo | El del avatar o el icono, que pone quien lo usa |
| `rectangle` | Una imagen, un botón, una etiqueta o un bloque | El de la pieza, que pone quien lo usa |

## Estados

No se pulsa, no se enfoca y no cambia mientras está en pantalla: `state` e `interactions` van vacíos. Lo único que se mueve es su pulso.

| Estado | Qué pasa |
|---|---|
| Cargando | La forma pulsa: va de opacidad completa a `skeleton.pulse-opacity` y vuelve, en `skeleton.pulse-duration`, con `skeleton.pulse-easing`, una y otra vez. |
| Con «reducir movimiento» | No pulsa: la forma se queda quieta, con opacidad completa. Sigue diciendo que el contenido no ha llegado, por su forma y su color. |
| Cargado | Quien lo usa sustituye el Skeleton por el contenido, y la región deja de estar ocupada. |

### En iOS

- **Cargando:** el pulso anima la opacidad de 1 a `skeleton.pulse-opacity`, en `skeleton.pulse-duration`, ida y vuelta, con `.repeatForever(autoreverses: true)` en SwiftUI y `CABasicAnimation` de `opacity` en UIKit.
- **«Reducir movimiento»:** con `@Environment(\.accessibilityReduceMotion)` o `UIAccessibility.isReduceMotionEnabled`, no hay pulso y la forma queda con opacidad 1.

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `skeleton.text.bg.default` | color | `surface.disabled` | #C9C9C9 | #4A4A4A | Color de cada línea. |
| `skeleton.text.radius` | dimension | `rounded.xs` | 4px | 4px | Esquinas de cada línea. |
| `skeleton.text.height` | dimension | `font-size.body.md` | 14px | 14px | Alto de cada línea: el de un texto de cuerpo md. |
| `skeleton.text.line-gap` | dimension | `spacing.8` | 8px | 8px | Separación entre líneas: con el alto, una línea de texto de cuerpo. |
| `skeleton.circle.bg.default` | color | `surface.disabled` | #C9C9C9 | #4A4A4A | Color del círculo. |
| `skeleton.circle.radius` | dimension | `rounded.full` | 999px | 999px | Esquinas: redondo del todo. |
| `skeleton.rectangle.bg.default` | color | `surface.disabled` | #C9C9C9 | #4A4A4A | Color del rectángulo. |
| `skeleton.rectangle.radius` | dimension | `rounded.sm` | 8px | 8px | Esquinas del rectángulo. |
| `skeleton.pulse-duration` | duration | `motion.duration.loop` | 1000ms | 1000ms | Cada ida o vuelta del pulso: de opacidad completa a pulse-opacity, o de vuelta. El ciclo entero dura el doble. |
| `skeleton.pulse-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | Curva del pulso: arranca y frena en cada ida o vuelta. La lineal, motion.easing.loop, es la de un giro continuo. |
| `skeleton.pulse-opacity` | number | `opacity.loading` | 0.5 | 0.5 | El punto más tenue del pulso. Con «reducir movimiento» no hay pulso: la forma se queda con opacidad completa. |

## Contenido

El contrato no fija límites de texto.

## Accesibilidad

- **No se anuncia pieza a pieza.** Cada Skeleton está oculto para el lector de pantalla (`aria-hidden` en web, sin semántica en Android, `accessibilityHidden` en iOS): una tarjeta de producto en carga son cinco formas, y oír cinco veces «imagen» o «cargando» no dice nada.
- **La región se marca como ocupada.** El contenedor de la región que carga lleva `aria-busy="true"` en web mientras dura, y en las apps se anuncia una sola vez que está cargando (detalle en cada plataforma). Lo pone quien usa el componente, porque la región es suya: el Skeleton no envuelve el contenido (Decisiones).
- **Rol:** `presentation`. La forma no es contenido.
- **Movimiento:** el pulso es un cambio de opacidad, sin desplazamiento, lento (cada ida o vuelta dura `motion.duration.loop`) y sin destellos; aun así, con «reducir movimiento» se quita.
- **Contraste.** La forma es decorativa a efectos de WCAG 1.4.11: lo que hay que saber, que el contenido está cargando, se anuncia con la región ocupada y lo dice el propio hueco. Se mide igual, en pleno y en el punto más tenue del pulso (la forma al 50 % sobre la superficie):

| Tema | Momento | `surface.raised` | `surface.background.subtle` | `surface.background.primary` |
|---|---|---|---|---|
| Coppel Light | Pleno | 1,66:1 | 1,29:1 | 1,00:1 |
| Coppel Light | Valle del pulso | 1,27:1 | 1,13:1 | 1,00:1 |
| Coppel Dark | Pleno | 1,53:1 | 1,96:1 | 1,53:1 |
| Coppel Dark | Valle del pulso | 1,23:1 | 1,36:1 | 1,23:1 |

- Sobre `surface.background.primary` en Coppel Light no se ve: está prohibido en `rules.never`.
- El tema lo ponen los tokens: el componente no tiene propiedad de tema.

Está comprobado el contraste de la tabla, calculado desde `surface.disabled` y las superficies con la fórmula de WCAG 2.2, en Coppel Light y en Coppel Dark; el valle, mezclando los dos colores al 50 %. Esta guía no certifica cómo lo anuncia cada lector de pantalla: no se ha probado con NVDA, JAWS, TalkBack ni VoiceOver.

### En iOS

- **Nivel WCAG:** AA · **Rol:** sin rol: no se anuncia.

**VoiceOver**

- Cada forma queda fuera de VoiceOver: `.accessibilityHidden(true)` en SwiftUI y `accessibilityElementsHidden = true` en UIKit.
- La región que carga se anuncia una sola vez: su contenedor es un elemento con la etiqueta «Cargando» mientras dura (`.accessibilityElement(children: .ignore)`), y al llegar el contenido se avisa con `UIAccessibility.post(notification: .layoutChanged, argument: nil)`. Por confirmar con VoiceOver.
- No recibe el foco.

## Reglas: siempre y nunca

### Siempre

- Cuando la espera pasa de un segundo y se conoce la estructura de lo que llega: una lista de productos, una tarjeta, un perfil.
- Con la forma y el tamaño de lo que sustituye: text para los textos, circle para un avatar, rectangle para imágenes, botones y bloques.
- La región que carga se marca como ocupada mientras dura, y cada Skeleton queda oculto para el lector de pantalla: se anuncia la carga una vez, no pieza a pieza.
- Se sustituye por el contenido en cuanto llega, en el mismo sitio y con el mismo tamaño.

### Nunca

- Para una espera de menos de un segundo: el destello molesta más que la espera.
- Cuando falla la carga: entonces va un mensaje de error, como un Alert, con la forma de volver a intentarlo.
- Para un proceso cuyo avance se puede medir, como una subida: eso es una ProgressBar.
- Dentro de un control, como un botón que envía: eso es el loading del Button.
- Cuando no se conoce la forma de lo que llega: eso es un Spinner.
- Con texto dentro: el Skeleton no dice nada, solo ocupa el sitio.
- Sobre surface.background.primary: la forma y el fondo son del mismo gris y no se ve.

## Implementación por plataforma

### iOS

Estado en iOS según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| UIKit | beta | 0.1.0 | 14/11/2026 | Vista propia del DS, DsSkeletonView, con una animación de opacidad |
| SwiftUI | beta | 0.1.0 | 14/11/2026 | Vista propia del DS, DsSkeleton, sobre RoundedRectangle y Circle |

#### Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `config.variant` | Propiedad `variant` de `DsSkeletonView` | Parámetro `variant` de `DsSkeleton` |
| `config.lines` | Propiedad `lines` de `DsSkeletonView` | Parámetro `lines` de `DsSkeleton` |

#### Solo en esta plataforma

- SwiftUI tiene `.redacted(reason: .placeholder)`, que convierte una vista en su silueta. No se usa: pinta con los colores del sistema, no con `skeleton.*`, y no deja elegir el pulso. Se puede valorar cuando el DS tenga temas en SwiftUI.

#### Reglas de la plataforma

- El color, las esquinas y el pulso salen de los tokens `skeleton.*`; nunca un color suelto en el componente.
- En `circle` y `rectangle`, el tamaño es el de la pieza que sustituye (`.frame` o restricciones), que pone quien lo usa. En `text`, el ancho del contenedor.

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.** Los colores salen de los tokens (`skeleton.text.bg.default` →
> `DsColor.skeletonTextBgDefault`). Cada ficha enseña solo los de su tecnología.

#### SwiftUI · Uso

```swift
VStack(alignment: .leading, spacing: DsTokens.spacing12) {
    if cargando {
        DsSkeleton(variant: .rectangle).frame(height: alturaImagen)
        DsSkeleton(variant: .text, lines: 2)
    } else {
        TarjetaProducto(producto: producto)
    }
}
.accessibilityElement(children: cargando ? .ignore : .contain)
.accessibilityLabel(cargando ? "Cargando" : "")
```

#### SwiftUI · Componente

```swift
struct DsSkeleton: View {
    var variant: DsSkeletonVariant = .text
    var lines = 3
    @Environment(\.accessibilityReduceMotion) private var reducirMovimiento
    @State private var tenue = false

    var body: some View {
        Group {
            switch variant {
            case .text:
                VStack(alignment: .leading, spacing: DsTokens.skeletonTextLineGap) {
                    ForEach(0..<lines, id: \.self) { i in
                        RoundedRectangle(cornerRadius: DsTokens.skeletonTextRadius)
                            .fill(DsColor.skeletonTextBgDefault)
                            .frame(height: DsTokens.skeletonTextHeight)
                            .containerRelativeFrame(.horizontal) { ancho, _ in i == lines - 1 && lines > 1 ? ancho * 0.6 : ancho }
                    }
                }
            case .circle: Circle().fill(DsColor.skeletonCircleBgDefault)
            case .rectangle: RoundedRectangle(cornerRadius: DsTokens.skeletonRectangleRadius).fill(DsColor.skeletonRectangleBgDefault)
            }
        }
        .opacity(tenue ? DsTokens.skeletonPulseOpacity : 1)
        .onAppear {
            guard !reducirMovimiento else { return }
            withAnimation(DsMotion.curva(DsTokens.skeletonPulseEasing, duracion: DsTokens.skeletonPulseDuration / 2).repeatForever(autoreverses: true)) { tenue = true }
        }
        .accessibilityHidden(true)
    }
}
```

## Traducción a Figma

Component set `Skeleton`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `variant` | variante | `text` · `circle` · `rectangle` | `config.variant` |

**Sin propiedad propia en Figma:**

- `config.lines`: es un dato de configuración, no cambia el máster

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `skeleton`: 11 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 14/11/2026 · **Tres formas, `text`, `circle` y `rectangle`**, las de Chakra (`SkeletonText`, `SkeletonCircle` y `Skeleton`) y de MUI. Los cinco tipos de las apps (Image, Ribbon, Text, Icon y Button) son tamaños de esas formas: una imagen, una etiqueta, un icono y un botón son rectángulos, y el tamaño lo pone quien lo usa, el de la pieza que sustituye. Así no hace falta una variante por cada pieza que exista.
- 14/11/2026 · **El tamaño es el de lo que sustituye, no una propiedad.** En `circle` y `rectangle` lo pone quien lo usa; en `text`, las líneas tienen el alto de un texto de cuerpo, `skeleton.text.height`, y se separan `skeleton.text.line-gap`. Las medidas de los másters de producción (256 × 202, 189 × 18, 232 × 40) son las de sus ejemplos.
- 14/11/2026 · **`config.lines` para el texto, con 3 por defecto y la última al 60 %.** Es el SkeletonText de Web, que pintaba 3 líneas y la última más corta. Con un número, la misma pieza vale para un título de una línea y para un párrafo.
- 14/11/2026 · **Pulso, no brillo que barre.** Web alternaba dos colores (Default y Active) y las apps pasaban un degradado de lado a lado (Scene 1 y Scene 2). El pulso cambia solo la opacidad, sin desplazamiento: es el de Chakra por defecto, es igual de fácil en las tres plataformas y molesta menos a quien es sensible al movimiento. Cada ida o vuelta dura `motion.duration.loop`, la duración de una vuelta del Spinner, así que el ciclo entero dura el doble: toda espera que se repite lleva el mismo ritmo en el sistema. La curva es `motion.easing.default` y no la lineal de `motion.easing.loop`, porque un pulso arranca y frena en cada extremo. Su punto más tenue es `opacity.loading`, un semántico nuevo.
- 14/11/2026 · **Con «reducir movimiento», quieto.** La forma ya dice que el contenido no ha llegado; el pulso solo lo refuerza. Es lo que piden las guías de Apple y la preferencia `prefers-reduced-motion`.
- 14/11/2026 · **El color es `surface.disabled`**, el que la nomenclatura de tokens asigna al Skeleton desde el 03/11/2026. El azul claro de Web, `#D9E3F2`, a 1,29:1 sobre blanco, y su segundo tono, `#F7F7F7`, a 1,07:1, no tienen rol en el sistema; el `#F3F3F3` de iOS se queda en 1,11:1. `surface.disabled` es `color.grey.200` en Coppel Light y `color.grey.700` en Coppel Dark, donde queda más claro que el fondo.
- 14/11/2026 · **Esquinas: `rounded.xs` en las líneas, `rounded.full` en el círculo y `rounded.sm` en el rectángulo.** El rectángulo toma el radio de las apps (8); las líneas, uno pequeño, como el de Web, que es de 2 y no tiene semántico.
- 14/11/2026 · **No se usa cuando la carga falla.** La documentación de iOS lo proponía también «cuando existe una falla en la recuperación de datos», y contradice al resto de sus usos: un Skeleton que sigue pulsando dice que algo llegará. Si falla, va un mensaje de error.
- 14/11/2026 · **Desde un segundo de espera.** Por debajo, el Skeleton aparece y desaparece en un destello. Es el umbral que ya fijaba iOS y el de la investigación de Nielsen Norman Group sobre tiempos de respuesta.
- 14/11/2026 · **No envuelve el contenido.** En Chakra v3 el Skeleton puede envolver lo que carga y enseñarlo al terminar (`loading`), pero el contrato no tiene cómo describir un contenido arbitrario dentro de un componente: es un hueco de la norma (un slot). Por eso la región ocupada la marca quien lo usa, y esa obligación está en `rules.always`.
- 14/11/2026 · **Categoría `status`**, la de los indicadores de Spectrum: dice en qué punto está la pantalla, cargando.
- 17/11/2026 · **A los 10 segundos, un mensaje.** Si el contenido no ha llegado, el Skeleton deja paso a un mensaje («Está tardando más de lo normal»), que pone quien lo usa: es el límite de una espera sin explicación.
- 17/11/2026 · **Lo que se anuncia es la región, no el Skeleton.** El Skeleton es decorativo (`role presentation`). La región que carga lleva `aria-busy` mientras espera y su nombre dice qué carga («Cargando productos»); lo pone quien usa el componente.

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |

## Contrato completo · JSON

Contenido íntegro de `componentes/skeleton/skeleton.contrato.json`, con SHA-1 `6247435175a9ceffc64170a32c722c0627759adf`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "skeleton",
  "name": "Skeleton",
  "version": "0.2.1",
  "category": "status",
  "description": "Ocupa el sitio del contenido mientras carga, con su forma, para que se vea que algo llega y la pantalla no salte cuando llega.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "beta"
  },
  "anatomy": [
    {
      "name": "shape",
      "kind": "indicator",
      "required": true,
      "description": "La forma gris que ocupa el sitio de un texto, una imagen, un avatar o un botón mientras cargan. En text, una por línea. Pulsa despacio, salvo con «reducir movimiento»."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, plp-card-skeleton)."
  },
  "data": [],
  "bindings": [],
  "config": [
    {
      "name": "variant",
      "type": "enum",
      "values": [
        "text",
        "circle",
        "rectangle"
      ],
      "default": "text",
      "description": "La forma de lo que sustituye: text para líneas de texto, circle para un avatar o un icono redondo, rectangle para una imagen, un botón, una etiqueta o un bloque.",
      "tokens": [
        "skeleton.text.*",
        "skeleton.circle.*",
        "skeleton.rectangle.*"
      ],
      "tokenGroups": {
        "text": "skeleton.text",
        "circle": "skeleton.circle",
        "rectangle": "skeleton.rectangle"
      },
      "part": "shape"
    },
    {
      "name": "lines",
      "type": "number",
      "default": 3,
      "description": "Solo en text: cuántas líneas. La última es más corta, como la última línea de un párrafo. En circle y rectangle no cuenta: el tamaño lo pone quien lo usa, el de lo que sustituye.",
      "tokens": [
        "skeleton.text.height",
        "skeleton.text.line-gap"
      ],
      "part": "shape"
    }
  ],
  "state": [],
  "interactions": {},
  "accessibility": {
    "role": "presentation",
    "keyboard": [],
    "properties": []
  },
  "events": [],
  "constraints": [],
  "rules": {
    "always": [
      "Cuando la espera pasa de un segundo y se conoce la estructura de lo que llega: una lista de productos, una tarjeta, un perfil.",
      "Con la forma y el tamaño de lo que sustituye: text para los textos, circle para un avatar, rectangle para imágenes, botones y bloques.",
      "La región que carga se marca como ocupada mientras dura, y cada Skeleton queda oculto para el lector de pantalla: se anuncia la carga una vez, no pieza a pieza.",
      "Se sustituye por el contenido en cuanto llega, en el mismo sitio y con el mismo tamaño."
    ],
    "never": [
      "Para una espera de menos de un segundo: el destello molesta más que la espera.",
      "Cuando falla la carga: entonces va un mensaje de error, como un Alert, con la forma de volver a intentarlo.",
      "Para un proceso cuyo avance se puede medir, como una subida: eso es una ProgressBar.",
      "Dentro de un control, como un botón que envía: eso es el loading del Button.",
      "Cuando no se conoce la forma de lo que llega: eso es un Spinner.",
      "Con texto dentro: el Skeleton no dice nada, solo ocupa el sitio.",
      "Sobre surface.background.primary: la forma y el fondo son del mismo gris y no se ve."
    ]
  }
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/skeleton/skeleton.contrato.json` | `6247435175a9ceffc64170a32c722c0627759adf` |
| `componentes/skeleton/skeleton.guia.md` | `493034e55083e6ae520553cab6706338db7e985c` |
| `componentes/skeleton/skeleton.ios.md` | `f1edfdaaae5c427bc8d04cfb9e3c1d11f82355a7` |
| `tokens/componentes/skeleton.tokens.json` | `4d58408de1787daef0649290081da3fed6e1b361` |
