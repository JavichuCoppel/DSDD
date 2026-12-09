---
# BORRADOR (14/11/2026). Lo propio de Android; el contrato común está en skeleton.contrato.json y la guía en skeleton.guia.md.
component: skeleton
platform: android
technologies:
  xml:
    name: XML
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Vista propia del DS, DsSkeletonView, sobre View con un fondo redondeado
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Box propio del DS, DsSkeleton, con el pulso de rememberInfiniteTransition
---

# Skeleton · Android

## Cómo se llama cada parte del contrato

| Contrato | XML | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` | `Modifier.testTag` |
| `config.variant` | `app:variant` de `DsSkeletonView` | Parámetro `variant` de `DsSkeleton` |
| `config.lines` | `app:lines` de `DsSkeletonView` | Parámetro `lines` de `DsSkeleton` |

## Estados

- **Cargando:** el pulso anima el alfa de 1 a `skeleton.pulse-opacity`, en `skeleton.pulse-duration`, ida y vuelta: `rememberInfiniteTransition` en Compose y un `ObjectAnimator` de `alpha` en XML.
- **«Reducir movimiento»:** si el sistema tiene las animaciones quitadas, no hay pulso y la forma queda con alfa 1. En XML se comprueba con `ValueAnimator.areAnimatorsEnabled()`; en Compose, cómo se lee ese ajuste, por confirmar.

## Reglas de la plataforma

- El color, las esquinas y el pulso salen de los tokens `skeleton.*`; nunca un color suelto en el componente.
- En `circle` y `rectangle`, el tamaño es el de la pieza que sustituye (`Modifier.size` o `layout_width` y `layout_height`), que pone quien lo usa. En `text`, el ancho del contenedor.
- No hay un componente de Material para esto: es una pieza propia del DS. Una librería de brillo que barre no se usa, porque el pulso es otro (guía, Decisiones).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** sin rol: no se anuncia.

**TalkBack**

- Cada forma queda fuera de TalkBack: `Modifier.clearAndSetSemantics {}` en Compose e `importantForAccessibility="no"` en XML.
- La región que carga se anuncia una sola vez: su contenedor lleva `contentDescription` «Cargando» (o `semantics { contentDescription }` en Compose) mientras dura, y al llegar el contenido se quita. Si la espera es larga, un aviso con `liveRegion` lo dice una vez. Por confirmar con TalkBack.
- No recibe el foco.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`skeleton.text.bg.default` → `@color/skeleton_text_bg_default`). Cada ficha enseña solo los de su tecnología.

### XML · Uso

```xml
<com.coppel.dsdd.DsSkeletonView
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:tag="plp-card-skeleton"
    android:importantForAccessibility="no"
    app:variant="text"
    app:lines="2" />
```

### Jetpack Compose · Uso

```kotlin
Column(Modifier.semantics { if (cargando) contentDescription = "Cargando" }) {
    if (cargando) {
        DsSkeleton(variant = SkeletonVariant.Rectangle, modifier = Modifier.fillMaxWidth().aspectRatio(1f))
        DsSkeleton(variant = SkeletonVariant.Text, lines = 2)
    } else {
        TarjetaProducto(producto)
    }
}
```

### Jetpack Compose · Componente

```kotlin
@Composable
fun DsSkeleton(
    modifier: Modifier = Modifier,
    variant: SkeletonVariant = SkeletonVariant.Text,
    lines: Int = 3,
) {
    // Con las animaciones del sistema quitadas, alfa fijo en 1: por confirmar cómo se lee el ajuste
    val pulso = rememberInfiniteTransition(label = "skeleton")
    val alfa by pulso.animateFloat(
        initialValue = 1f, targetValue = DsTokens.SkeletonPulseOpacity,
        animationSpec = infiniteRepeatable(tween(DsTokens.SkeletonPulseDurationMs / 2, easing = DsTokens.SkeletonPulseEasing), RepeatMode.Reverse),
        label = "alfa",
    )
    val forma = @Composable { m: Modifier ->
        Box(m.clearAndSetSemantics {}.graphicsLayer { alpha = alfa }.background(variant.color, variant.shape))
    }
    when (variant) {
        SkeletonVariant.Text -> Column(modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(DsTokens.SkeletonTextLineGap)) {
            repeat(lines) { i -> forma(Modifier.fillMaxWidth(if (i == lines - 1 && lines > 1) 0.6f else 1f).height(DsTokens.SkeletonTextHeight)) }
        }
        else -> forma(modifier)
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
