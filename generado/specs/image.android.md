# Image · Android

**Versión del contrato:** 0.2.2 · **Categoría:** containers · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** XML, Jetpack Compose

## Propósito y alcance

Muestra una foto o una ilustración en un marco de proporción fija, con su texto alternativo, y guarda su sitio mientras carga o si no llega.

> **Borrador.** Propuesta del 14/11/2026, a partir del inventario de los Figma de producción. Web tiene un Image en «Auxiliares», con 45 instancias; Android e iOS no tienen página propia. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Image muestra una foto o una ilustración en un marco de proporción fija, con su texto alternativo. Guarda su sitio desde el primer momento: mientras la imagen carga, el marco ya tiene su tamaño y su fondo gris, así que la página no salta cuando llega; y si no llega, enseña un icono en lugar de un hueco roto. No se pulsa por sí solo.

Sus vecinos: si no se sabe todavía qué contenido llega, la región entera lleva un Skeleton, y el Image aparece cuando ya se sabe qué foto va. Un icono no es una imagen: viene de la librería del DSDD. Un logotipo tampoco: viene de la página Logos de la librería de recursos. La foto de una persona en un círculo es un Avatar.

```ejemplo
loaded: Sofá de tres plazas gris
```

Esta spec se genera desde `componentes/image/image.contrato.json`, `componentes/image/image.guia.md`, `componentes/image/image.android.md`, `tokens/componentes/image.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

La foto de un producto en su tarjeta, en el listado y en el carrito; la galería de la página de producto; la foto de un seguro o de un plan en PISyS; una ilustración en una tarjeta de contenido; un banner. Son los 45 usos del Image de producción: tarjeta de producto, artículo del pedido, añadir al carrito y la cabecera de los seguros.

Varias imágenes en fila llevan la misma proporción, para que las tarjetas se alineen. Cada una dice lo suyo en su texto alternativo, salvo que el nombre del producto ya esté escrito al lado y la foto no añada nada: entonces es decorativa.

### Cuándo usarlo

```ejemplo
loaded: Sofá de tres plazas gris
loading: Sofá de tres plazas gris
fallback: Sofá de tres plazas gris
```

- Con texto alternativo que diga lo que la imagen aporta en su contexto: «Sofá de tres plazas gris», no «imagen» ni el nombre del fichero.
- Con `config.decorative`, y sin texto alternativo, cuando la imagen solo adorna o repite lo que ya dice el texto de al lado.
- Con la proporción de su sitio, para que la página no salte cuando llega la imagen.
- Con `contain` cuando no se puede recortar, como la foto de un producto sobre fondo blanco.

### Cuándo no usarlo

- Para un icono: los iconos vienen de la librería del DSDD.
- Para un logotipo de Coppel o de otra marca: viene de la página Logos de la librería de recursos.
- Con texto dentro que no esté también en la página: el texto de una imagen no se adapta al tamaño de letra ni se traduce.
- Para la región que carga antes de saber qué llega: eso es un Skeleton.
- Como botón o enlace por sí sola: si se pulsa, va dentro de un Link o de un Button, que le dan el nombre accesible.

## Anatomía

```ejemplo
loaded: Sofá de tres plazas gris
```

1. **Contenedor** (`container`): el marco, con la proporción de `config.aspectRatio`, el ancho de su sitio y las esquinas de `image.radius`. Mientras la imagen no está, pinta `image.placeholder.bg.default`.
2. **Imagen** (`image`): la foto de `data.src`, recortada o entera según `config.fit`, y con las mismas esquinas que el marco.
3. **Icono de respaldo** (`placeholder-icon`): el icono image de la librería, de `image.placeholder.icon-size` y en `image.placeholder.icon.default`, centrado en el marco cuando la imagen no llega.

El Image no tiene margen propio: lo pone el contenedor en el que va.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | El marco de la imagen: tiene la proporción de config.aspectRatio, ocupa el ancho de su sitio y redondea las esquinas con image.radius. Mientras la imagen no está, pinta image.placeholder.bg.default, así que el sitio queda reservado y la página no salta. |
| `image` | container | Siempre | No | La foto o la ilustración de data.src, recortada (cover) o entera (contain) según config.fit. Entra con un fundido de image.fade-duration, salvo con «reducir movimiento». |
| `placeholder-icon` | icon | Opcional | No | El icono image de la librería, centrado en el marco, cuando la imagen no llega: data.src vacío o la carga falla. Lo pone el componente: no se elige. Mientras carga no se pinta. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, pdp-gallery-main-image).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `src` | string | — | — | Sí | `image` | — | La dirección de la imagen: una URL en web o un recurso o una URL en las apps. Si está vacía o la carga falla, el marco enseña el icono de respaldo. |
| `alt` | string | — | — | No | `image` | — | El texto alternativo: lo que la imagen aporta en su contexto, en una frase corta y sin «imagen de» delante («Sofá de tres plazas gris»). Obligatorio salvo con config.decorative. Se anuncia también cuando la imagen no llega. |

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `aspectRatio` | enum | `1-1` · `3-2` · `2-1` | `1-1` | No | `container` | — | La proporción del marco, ancho y alto: 1-1 cuadrada, para la foto de un producto; 3-2 apaisada, para una foto de ambiente o una tarjeta; 2-1 alargada, para un banner. El ancho es el de su sitio y el alto sale de la proporción. |
| `fit` | enum | `cover` · `contain` | `cover` | No | `image` | — | Cómo entra la imagen en el marco: cover la recorta para llenarlo; contain la enseña entera y deja ver el fondo del marco donde no llega, para lo que no se puede recortar, como un producto sobre fondo blanco. |
| `decorative` | boolean | — | `false` | No | `image` | — | La imagen solo adorna o repite lo que ya dice el texto de al lado: no se anuncia y no lleva data.alt. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `img` · teclado: —.

Sin propiedades en esta parte.

### events · qué avisa

Sin propiedades en esta parte.

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.decorative` = `false` | que esté `data.alt` | error | Una imagen que no es decorativa lleva texto alternativo (WCAG 1.1.1). |
| `config.decorative` = `true` | que no esté `data.alt` | warning | Una imagen decorativa no lleva texto alternativo: se oculta al lector de pantalla. |

## Variantes y jerarquías

El Image no tiene variantes ni jerarquías: tiene una proporción (`config.aspectRatio`) y una forma de entrar en el marco (`config.fit`).

| Proporción | Forma | Para qué |
|---|---|---|
| `1-1` | Cuadrada | La foto de un producto, en la tarjeta, el carrito o la galería |
| `3-2` | Apaisada | Una foto de ambiente o la de una tarjeta de contenido |
| `2-1` | Alargada | Un banner o una cabecera |

| Ajuste | Qué hace | Para qué |
|---|---|---|
| `cover` | Recorta la imagen para llenar el marco | Fotos de ambiente y banners, donde perder un borde no importa |
| `contain` | Enseña la imagen entera; donde no llega, se ve el fondo del marco | Fotos de producto, donde recortar quita parte de lo que se vende |

**Se adapta a su sitio.** No tiene tamaños: ocupa el ancho que le dan y el alto sale de la proporción. Los 184 del máster de Figma son los de su ejemplo.

**Cargando o Skeleton.** Cargando no se elige: es lo que se ve mientras llega una foto que ya se sabe que va ahí. El Skeleton es para cuando aún no se sabe qué contenido llega, y cubre la región entera.

## Estados

No se pulsa ni se enfoca: `state` e `interactions` van vacíos. Lo que cambia es la carga, y eso lo sabe el propio componente: nadie lo declara.

| Situación | Qué pasa |
|---|---|
| Cargando | El marco ya tiene su tamaño y pinta `image.placeholder.bg.default`, sin icono y sin pulso: el pulso es del Skeleton. |
| Cargada | La imagen entra con un fundido de `image.fade-duration` y `image.fade-easing`. |
| Con «reducir movimiento» | La imagen aparece sin fundido. |
| Sin imagen | `data.src` está vacío o la carga falla: el marco sigue con su fondo y enseña el icono de respaldo. El texto alternativo se sigue anunciando, porque dice qué había. |

### En Android

- **Cargando:** el marco pinta `image.placeholder.bg.default` (el `loading` de `SubcomposeAsyncImage`; el `placeholder` en XML).
- **Cargada:** la imagen entra con un fundido de `image.fade-duration` (`crossfade` de Coil). Si el sistema tiene las animaciones quitadas, sin fundido: en XML se comprueba con `ValueAnimator.areAnimatorsEnabled()`; en Compose, cómo se lee ese ajuste, por confirmar.
- **Sin imagen:** con `src` vacío o si Coil da error, el marco enseña el icono `image` de la librería, centrado, de `image.placeholder.icon-size` y en `image.placeholder.icon.default` (el `error` de `SubcomposeAsyncImage`).

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `image.radius` | dimension | `rounded.sm` | 8px | 8px | Esquinas del marco y de la imagen, que se recorta con ellas. |
| `image.placeholder.bg.default` | color | `surface.disabled` | #C9C9C9 | #4A4A4A | Fondo del marco mientras no hay imagen, y el que se ve alrededor de una imagen en contain que no lo llena. El mismo gris que el Skeleton. |
| `image.placeholder.icon.default` | color | `icon.default` | #081754 | #E3E3E3 | Color del icono de respaldo cuando la imagen no llega. |
| `image.placeholder.icon-size` | dimension | `size.icon.xl` | 32px | 32px | Tamaño del icono de respaldo: el de un estado vacío. |
| `image.fade-duration` | duration | `motion.duration.base` | 200ms | 200ms | Fundido de entrada de la imagen cuando llega. Con «reducir movimiento», aparece sin fundido. |
| `image.fade-easing` | cubicBezier | `motion.easing.enter` | cubic-bezier(0, 0, 0.58, 1) | cubic-bezier(0, 0, 0.58, 1) | Curva del fundido: la de lo que aparece. |

## Contenido

El contrato no fija límites de texto.

## Accesibilidad

- **Rol:** `img`, con el texto alternativo como nombre accesible (WCAG 1.1.1).
- **Decorativa:** con `config.decorative`, la imagen queda oculta al lector de pantalla (`alt=""` en web, sin descripción en Android, `accessibilityHidden` en iOS). Una imagen decorativa con `data.alt` da un aviso; una que no lo es y no lo lleva, un error (`constraints`).
- **Sin imagen:** el icono de respaldo es parte del marco y no se anuncia aparte: se anuncia el texto alternativo, como si la imagen estuviera.
- **Texto en imágenes:** no se usa para decir algo que no esté también como texto en la página (WCAG 1.4.5).
- **No recibe el foco.** Si la imagen se pulsa, el foco y el nombre son del Link o del Button que la envuelve.
- **Movimiento:** el fundido es un cambio de opacidad corto, sin desplazamiento, y se quita con «reducir movimiento».
- **Contraste.** El icono de respaldo informa de que la imagen no está, y pide 3:1 sobre el fondo del marco (WCAG 1.4.11). El marco es decorativo, y se mide igual:

| Tema | Icono `image.placeholder.icon.default` sobre el marco | Marco sobre `surface.raised` | Marco sobre `surface.background.subtle` | Marco sobre `surface.background.primary` |
|---|---|---|---|---|
| Coppel Light | 10,06:1 | 1,66:1 | 1,29:1 | 1,00:1 |
| Coppel Dark | 6,91:1 | 1,53:1 | 1,96:1 | 1,53:1 |

- Sobre `surface.background.primary` en Coppel Light el marco vacío no se distingue del fondo. La imagen sí, y el icono de respaldo, también: no se prohíbe, pero el sitio reservado no se ve mientras carga.
- El tema lo ponen los tokens: el componente no tiene propiedad de tema.

Está comprobado el contraste de la tabla, calculado desde `surface.disabled`, `icon.default` y las superficies con la fórmula de WCAG 2.2, en Coppel Light y en Coppel Dark. Esta guía no certifica cómo lo anuncia cada lector de pantalla: no se ha probado con NVDA, JAWS, TalkBack ni VoiceOver.

### En Android

- **Nivel WCAG:** AA · **Rol:** imagen, el de `Image` y de `ImageView` con descripción.

**TalkBack**

- Lee `contentDescription`, que es `data.alt`. Con `decorative`, `contentDescription = null` en Compose e `importantForAccessibility="no"` en XML, y TalkBack la salta.
- Sin imagen, el marco conserva la misma descripción y el icono de respaldo no lleva la suya: se anuncia una vez.
- No recibe el foco. Si se pulsa, la fila o la tarjeta que la contiene es la que se pulsa y se nombra.

## Reglas: siempre y nunca

### Siempre

- Con texto alternativo que diga lo que la imagen aporta en su contexto: «Sofá de tres plazas gris», no «imagen» ni el nombre del fichero.
- Con config.decorative, y sin texto alternativo, cuando la imagen solo adorna o repite lo que ya dice el texto de al lado.
- Con la proporción de su sitio, para que la página no salte cuando llega la imagen.
- Con contain cuando no se puede recortar, como la foto de un producto sobre fondo blanco.

### Nunca

- Para un icono: los iconos vienen de la librería del DSDD.
- Para un logotipo de Coppel o de otra marca: viene de la página Logos de la librería de recursos.
- Con texto dentro que no esté también en la página: el texto de una imagen no se adapta al tamaño de letra ni se traduce.
- Para la región que carga antes de saber qué llega: eso es un Skeleton.
- Como botón o enlace por sí sola: si se pulsa, va dentro de un Link o de un Button, que le dan el nombre accesible.

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML | beta | 0.1.0 | 14/11/2026 | Vista propia del DS, DsImageView, sobre ImageView con la carga de Coil |
| Jetpack Compose | beta | 0.1.0 | 14/11/2026 | Composable propio del DS, DsImage, sobre SubcomposeAsyncImage de Coil |

#### Cómo se llama cada parte del contrato

| Contrato | XML | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` | `Modifier.testTag` |
| `data.src` | `app:src` de `DsImageView` (URL o recurso) | Parámetro `src` de `DsImage` (el `model` de Coil) |
| `data.alt` | `android:contentDescription` | Parámetro `alt`, que pasa a `contentDescription` |
| `config.aspectRatio` | `app:aspectRatio` de `DsImageView` | Parámetro `aspectRatio`, con `Modifier.aspectRatio` |
| `config.fit` | `android:scaleType`: `centerCrop` o `fitCenter` | `contentScale`: `ContentScale.Crop` o `ContentScale.Fit` |
| `config.decorative` | `android:importantForAccessibility="no"` | Parámetro `decorative`: `contentDescription = null` |

#### Solo en esta plataforma

- La carga la hace Coil, la librería de imágenes de Compose y de las vistas: caché, tamaño de descarga ajustado al marco y cancelación al salir de la pantalla. Qué librería usa hoy cada app de Coppel, por confirmar.

#### Reglas de la plataforma

- El fondo, las esquinas, el icono y el fundido salen de los tokens `image.*`; nunca un color suelto en el componente.
- El ancho es el de su contenedor (`fillMaxWidth`, o `match_parent` en XML), y el alto, el que da la proporción.
- La imagen se recorta con las esquinas del marco (`Modifier.clip` con `image.radius`; en XML, `shapeAppearance` o `clipToOutline`).

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`image.placeholder.bg.default` → `@color/image_placeholder_bg_default`). Cada ficha enseña solo los de su tecnología.

#### XML · Uso

```xml
<com.coppel.dsdd.DsImageView
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:tag="plp-card-image"
    android:contentDescription="@string/producto_nombre"
    android:scaleType="fitCenter"
    app:aspectRatio="1-1"
    app:src="@{producto.foto}" />
```

#### Jetpack Compose · Uso

```kotlin
DsImage(
    src = producto.foto,
    alt = producto.nombre,
    aspectRatio = ImageAspectRatio.Square,
    fit = ImageFit.Contain,
    modifier = Modifier.fillMaxWidth().testTag("plp-card-image"),
)
```

#### Jetpack Compose · Componente

```kotlin
@Composable
fun DsImage(
    src: Any?,
    alt: String?,
    modifier: Modifier = Modifier,
    aspectRatio: ImageAspectRatio = ImageAspectRatio.Square,
    fit: ImageFit = ImageFit.Cover,
    decorative: Boolean = false,
) {
    val forma = RoundedCornerShape(DsTokens.ImageRadius)
    val marco = modifier.aspectRatio(aspectRatio.ratio).clip(forma).background(DsColor.ImagePlaceholderBgDefault)
    SubcomposeAsyncImage(
        model = ImageRequest.Builder(LocalContext.current).data(src).crossfade(DsTokens.ImageFadeDurationMs).build(),
        contentDescription = if (decorative) null else alt,
        contentScale = if (fit == ImageFit.Cover) ContentScale.Crop else ContentScale.Fit,
        modifier = marco,
        loading = { },
        error = {
            Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                DsIcon(DsIcons.Image, tint = DsColor.ImagePlaceholderIconDefault, size = DsTokens.ImagePlaceholderIconSize, contentDescription = null)
            }
        },
    )
}
```

## Traducción a Figma

Component set `Image`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `aspectRatio` | variante | `1-1` · `3-2` · `2-1` | `config.aspectRatio` |
| `fit` | variante | `cover` · `contain` | `config.fit` |
| `decorative` | variante | `false` · `true` | `config.decorative` |

**Sin propiedad propia en Figma:**

- `data.src`: su parte `image` no es un texto
- `data.alt`: su parte `image` no es un texto

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `image`: 6 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 14/11/2026 · **Es un componente**, como el `Image` de Spectrum y de Chakra y el `AsyncImage` de SwiftUI y de Coil en Compose: los cuatro dan un marco, el texto alternativo y qué pasa mientras carga o si falla. Es lo que no da una etiqueta `img` suelta, y lo que se repite en los 45 usos de producción.
- 14/11/2026 · **Tres proporciones, las del Figma de producción**: `1-1` (Default, 184 × 184), `3-2` (PartlyRectangular, 184 × 124) y `2-1` (Rectangular, 184 × 92). Se nombran por la proporción y no por la forma, porque así dicen lo que hacen. Solo se usa la cuadrada (45 instancias de 45); las otras dos se quedan porque son los casos de banner y de foto de ambiente. La norma no admite `:` en un valor, y por eso se escriben con guion.
- 14/11/2026 · **El ancho es el de su sitio y el alto sale de la proporción.** El tamaño no es una propiedad: las medidas del máster (184) son las de su ejemplo. Así la página reserva el alto antes de que llegue la imagen, y no salta (es lo que mide el *Cumulative Layout Shift* en web).
- 14/11/2026 · **`config.fit` con `cover` por defecto y `contain` para producto.** Producción solo recorta (relleno FILL). Recortar la foto de un producto puede quitar justo lo que se vende; `contain` la enseña entera sobre el fondo del marco.
- 14/11/2026 · **Texto alternativo obligatorio, o decorativa explícita.** No hay término medio: una imagen sin `alt` la lee cada lector a su manera (el nombre del fichero, «imagen» o nada). Por eso `config.decorative` se declara, y las dos `constraints` lo comprueban. Es la pauta de GOV.UK y de WCAG 1.1.1.
- 14/11/2026 · **Respaldo con el icono image de la librería**, sobre el mismo fondo del marco. Así un fallo no deja un hueco roto ni el icono del navegador, y la tarjeta conserva su forma. El icono es `icon.default`: 10,06:1 en Light y 6,91:1 en Dark.
- 14/11/2026 · **Mientras carga, el marco gris y quieto, sin pulso.** El fondo es `surface.disabled`, el del Skeleton, para que el paso de un Skeleton a un Image no cambie de color. El pulso se queda en el Skeleton: si la imagen de una tarjeta ya cargada tarda, no hace falta otra animación en la pantalla.
- 14/11/2026 · **Carga y fallo no van en `state` ni en `events`.** `state` es lo que declara quien usa el componente, y esto lo sabe el componente. Un aviso de fallo (`onError`) no entra hoy en la norma: un contrato con `events` debe declarar un área táctil (`C-AREA`), y el Image no se pulsa. Va al informe y a `openQuestions`.
- 14/11/2026 · **Fundido de entrada**, con `motion.duration.base` y la curva de lo que aparece. Material lo recomienda para las imágenes que llegan de la red, y Coil (`crossfade`) y `AsyncImage` (con su `transaction`) lo permiten, aunque ninguno lo hace por defecto. Con «reducir movimiento», sin fundido.
- 14/11/2026 · **Esquinas `rounded.sm`**, las de producción (8, enlazadas a `size/8`). Producción enlazaba también un borde de 1 sin color: no se lleva, porque un borde gris alrededor de cada foto compite con ella.
- 14/11/2026 · **Categoría `containers`**, la del Divider: el Image enseña contenido y no es una acción, un control ni un estado. La lista de Spectrum que usa la norma no tiene categoría de medios.
- 14/11/2026 · **`image` es de tipo `container`.** La norma no tiene un tipo de parte para una foto (`media`): de los seis que admite, es el más cercano. Va al informe.
- 16/12/2026 · **Se aclaran el tamaño y la diferencia con el Skeleton** (CDS-T76, evaluación de Iván), que estaban repartidos entre la definición y las decisiones.

## Preguntas abiertas

- ¿Qué proporciones usa Coppel en sus fotos de producto, de ambiente y en sus banners? La propuesta lleva las tres del Figma de producción (1:1, 3:2 y 2:1); ¿falta alguna, como 4:3 o 16:9?
- ¿Fija Coppel un largo máximo para el texto alternativo de las fotos de producto, o lo genera el catálogo a partir del nombre del producto?
- ¿Necesita Coppel saber qué imágenes no cargan, por ejemplo para avisar al equipo de catálogo? Si es así, hace falta un evento de fallo, y antes, que la norma admita eventos que no son de pulsar (informe).

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |

## Contrato completo · JSON

Contenido íntegro de `componentes/image/image.contrato.json`, con SHA-1 `9c1886056ae5582bb27af03a90e58a2a19459b84`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "image",
  "name": "Image",
  "version": "0.2.2",
  "category": "containers",
  "description": "Muestra una foto o una ilustración en un marco de proporción fija, con su texto alternativo, y guarda su sitio mientras carga o si no llega.",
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
      "description": "El marco de la imagen: tiene la proporción de config.aspectRatio, ocupa el ancho de su sitio y redondea las esquinas con image.radius. Mientras la imagen no está, pinta image.placeholder.bg.default, así que el sitio queda reservado y la página no salta."
    },
    {
      "name": "image",
      "kind": "container",
      "required": true,
      "description": "La foto o la ilustración de data.src, recortada (cover) o entera (contain) según config.fit. Entra con un fundido de image.fade-duration, salvo con «reducir movimiento»."
    },
    {
      "name": "placeholder-icon",
      "kind": "icon",
      "description": "El icono image de la librería, centrado en el marco, cuando la imagen no llega: data.src vacío o la carga falla. Lo pone el componente: no se elige. Mientras carga no se pinta."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, pdp-gallery-main-image)."
  },
  "data": [
    {
      "name": "src",
      "type": "string",
      "required": true,
      "part": "image",
      "description": "La dirección de la imagen: una URL en web o un recurso o una URL en las apps. Si está vacía o la carga falla, el marco enseña el icono de respaldo."
    },
    {
      "name": "alt",
      "type": "string",
      "part": "image",
      "description": "El texto alternativo: lo que la imagen aporta en su contexto, en una frase corta y sin «imagen de» delante («Sofá de tres plazas gris»). Obligatorio salvo con config.decorative. Se anuncia también cuando la imagen no llega."
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "aspectRatio",
      "type": "enum",
      "values": [
        "1-1",
        "3-2",
        "2-1"
      ],
      "default": "1-1",
      "part": "container",
      "description": "La proporción del marco, ancho y alto: 1-1 cuadrada, para la foto de un producto; 3-2 apaisada, para una foto de ambiente o una tarjeta; 2-1 alargada, para un banner. El ancho es el de su sitio y el alto sale de la proporción."
    },
    {
      "name": "fit",
      "type": "enum",
      "values": [
        "cover",
        "contain"
      ],
      "default": "cover",
      "part": "image",
      "description": "Cómo entra la imagen en el marco: cover la recorta para llenarlo; contain la enseña entera y deja ver el fondo del marco donde no llega, para lo que no se puede recortar, como un producto sobre fondo blanco."
    },
    {
      "name": "decorative",
      "type": "boolean",
      "default": false,
      "part": "image",
      "description": "La imagen solo adorna o repite lo que ya dice el texto de al lado: no se anuncia y no lleva data.alt."
    }
  ],
  "state": [],
  "interactions": {},
  "accessibility": {
    "role": "img",
    "keyboard": [],
    "properties": []
  },
  "events": [],
  "constraints": [
    {
      "when": {
        "config.decorative": false
      },
      "require": {
        "present": "data.alt"
      },
      "severity": "error",
      "message": "Una imagen que no es decorativa lleva texto alternativo (WCAG 1.1.1)."
    },
    {
      "when": {
        "config.decorative": true
      },
      "require": {
        "absent": "data.alt"
      },
      "severity": "warning",
      "message": "Una imagen decorativa no lleva texto alternativo: se oculta al lector de pantalla."
    }
  ],
  "rules": {
    "always": [
      "Con texto alternativo que diga lo que la imagen aporta en su contexto: «Sofá de tres plazas gris», no «imagen» ni el nombre del fichero.",
      "Con config.decorative, y sin texto alternativo, cuando la imagen solo adorna o repite lo que ya dice el texto de al lado.",
      "Con la proporción de su sitio, para que la página no salte cuando llega la imagen.",
      "Con contain cuando no se puede recortar, como la foto de un producto sobre fondo blanco."
    ],
    "never": [
      "Para un icono: los iconos vienen de la librería del DSDD.",
      "Para un logotipo de Coppel o de otra marca: viene de la página Logos de la librería de recursos.",
      "Con texto dentro que no esté también en la página: el texto de una imagen no se adapta al tamaño de letra ni se traduce.",
      "Para la región que carga antes de saber qué llega: eso es un Skeleton.",
      "Como botón o enlace por sí sola: si se pulsa, va dentro de un Link o de un Button, que le dan el nombre accesible."
    ]
  },
  "openQuestions": [
    "¿Qué proporciones usa Coppel en sus fotos de producto, de ambiente y en sus banners? La propuesta lleva las tres del Figma de producción (1:1, 3:2 y 2:1); ¿falta alguna, como 4:3 o 16:9?",
    "¿Fija Coppel un largo máximo para el texto alternativo de las fotos de producto, o lo genera el catálogo a partir del nombre del producto?",
    "¿Necesita Coppel saber qué imágenes no cargan, por ejemplo para avisar al equipo de catálogo? Si es así, hace falta un evento de fallo, y antes, que la norma admita eventos que no son de pulsar (informe)."
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/image/image.contrato.json` | `9c1886056ae5582bb27af03a90e58a2a19459b84` |
| `componentes/image/image.guia.md` | `9026ca90463f26148431bc844b90c721d3a4487d` |
| `componentes/image/image.android.md` | `24fc0814d0af3f7ebcec2a331a0f60d3a68b0b8c` |
| `tokens/componentes/image.tokens.json` | `5d4123d99a8d44a0376ffa1403e5f55cb1b3958a` |
