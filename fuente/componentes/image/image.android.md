---
# BORRADOR (14/11/2026). Lo propio de Android; el contrato común está en image.contrato.json y la guía en image.guia.md.
component: image
platform: android
technologies:
  xml:
    name: XML
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Vista propia del DS, DsImageView, sobre ImageView con la carga de Coil
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Composable propio del DS, DsImage, sobre SubcomposeAsyncImage de Coil
---

# Image · Android

## Cómo se llama cada parte del contrato

| Contrato | XML | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` | `Modifier.testTag` |
| `data.src` | `app:src` de `DsImageView` (URL o recurso) | Parámetro `src` de `DsImage` (el `model` de Coil) |
| `data.alt` | `android:contentDescription` | Parámetro `alt`, que pasa a `contentDescription` |
| `config.aspectRatio` | `app:aspectRatio` de `DsImageView` | Parámetro `aspectRatio`, con `Modifier.aspectRatio` |
| `config.fit` | `android:scaleType`: `centerCrop` o `fitCenter` | `contentScale`: `ContentScale.Crop` o `ContentScale.Fit` |
| `config.decorative` | `android:importantForAccessibility="no"` | Parámetro `decorative`: `contentDescription = null` |

## Solo en esta plataforma

- La carga la hace Coil, la librería de imágenes de Compose y de las vistas: caché, tamaño de descarga ajustado al marco y cancelación al salir de la pantalla. Qué librería usa hoy cada app de Coppel, por confirmar.

## Estados

- **Cargando:** el marco pinta `image.placeholder.bg.default` (el `loading` de `SubcomposeAsyncImage`; el `placeholder` en XML).
- **Cargada:** la imagen entra con un fundido de `image.fade-duration` (`crossfade` de Coil). Si el sistema tiene las animaciones quitadas, sin fundido: en XML se comprueba con `ValueAnimator.areAnimatorsEnabled()`; en Compose, cómo se lee ese ajuste, por confirmar.
- **Sin imagen:** con `src` vacío o si Coil da error, el marco enseña el icono `image` de la librería, centrado, de `image.placeholder.icon-size` y en `image.placeholder.icon.default` (el `error` de `SubcomposeAsyncImage`).

## Reglas de la plataforma

- El fondo, las esquinas, el icono y el fundido salen de los tokens `image.*`; nunca un color suelto en el componente.
- El ancho es el de su contenedor (`fillMaxWidth`, o `match_parent` en XML), y el alto, el que da la proporción.
- La imagen se recorta con las esquinas del marco (`Modifier.clip` con `image.radius`; en XML, `shapeAppearance` o `clipToOutline`).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** imagen, el de `Image` y de `ImageView` con descripción.

**TalkBack**

- Lee `contentDescription`, que es `data.alt`. Con `decorative`, `contentDescription = null` en Compose e `importantForAccessibility="no"` en XML, y TalkBack la salta.
- Sin imagen, el marco conserva la misma descripción y el icono de respaldo no lleva la suya: se anuncia una vez.
- No recibe el foco. Si se pulsa, la fila o la tarjeta que la contiene es la que se pulsa y se nombra.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`image.placeholder.bg.default` → `@color/image_placeholder_bg_default`). Cada ficha enseña solo los de su tecnología.

### XML · Uso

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

### Jetpack Compose · Uso

```kotlin
DsImage(
    src = producto.foto,
    alt = producto.nombre,
    aspectRatio = ImageAspectRatio.Square,
    fit = ImageFit.Contain,
    modifier = Modifier.fillMaxWidth().testTag("plp-card-image"),
)
```

### Jetpack Compose · Componente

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

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
