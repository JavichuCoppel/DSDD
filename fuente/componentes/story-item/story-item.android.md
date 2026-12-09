---
# BORRADOR (08/12/2026, CDS-T61). Lo propio de Android; el contrato común está en story-item.contrato.json y la guía en story-item.guia.md.
component: story-item
platform: android
technologies:
  xml:
    name: XML (Views)
    status: beta
    version: 0.1.0
    updated: 08/12/2026
    base: Vista propia DsStoryItemView (ShapeableImageView circular con el anillo dibujado por el DS y un TextView), por confirmar con desarrollo
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 08/12/2026
    base: Column con un AsyncImage recortado en CircleShape, el anillo con Modifier.border y el DsBadge, por confirmar con desarrollo
---

# StoryItem · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` de `DsStoryItemView` | `Modifier.testTag` |
| `data.value` | Propiedad `value` | Parámetro `value` |
| `data.image` | Propiedad `imageUrl`, cargada en el `ShapeableImageView` | Parámetro `image`, en un `AsyncImage` con `CircleShape` |
| `data.badge` | Propiedad `badgeText`, que pinta un `DsBadgeView` `promotion` | Parámetro `badge`, que pinta un `DsBadge` `promotion` |
| `data.label` | Texto del `TextView` de la etiqueta | Parámetro `label` |
| `state.viewed` | Propiedad `viewed`: cambia el color y el grosor del anillo | Parámetro `viewed` |
| `accessibility.label` | `contentDescription` de la vista | `Modifier.semantics { contentDescription = … }` |
| `accessibility.unviewedLabel` | `stateDescription` sin ver | `stateDescription` sin ver |
| `accessibility.viewedLabel` | `stateDescription` visto | `stateDescription` visto |

## Área táctil y texto

- **Área táctil:** la columna entera del grupo, con 48 × 48 dp como mínimo. El círculo no crece: crece la columna.
- **Texto escalable:** la etiqueta, en sp, crece con el tamaño de fuente del sistema y pasa a dos líneas si no cabe en una. Nunca se recorta en una línea.

## Reglas de la plataforma

- Solo dentro de un `DsStories`.
- El anillo lo dibuja el DS: un borde de `story-item.unviewed.ring-width` o `story-item.viewed.ring-width`, en `story-item.<situación>.ring`, separado de la imagen por `story-item.ring-gap`. Sin degradados.
- El Badge es el `DsBadge` `promotion` del DSDD con sus tokens (`badge.promotion.*`), centrado sobre el borde inferior del anillo.
- Con Badge, la etiqueta baja la mitad del alto del Badge, para que no la tape.
- La etiqueta ocupa el ancho del anillo y, además, la mitad del hueco entre grupos a cada lado (`stories.gap`), por confirmar cómo se
  expresa en el layout nativo: los ejemplos de código la limitan al ancho de la columna.
- El efecto de pulsación es el cambio de color del anillo (`story-item.<situación>.ring.active`), no la onda de Material sobre la columna.
- Con «Quitar animaciones» del sistema, el anillo cambia sin transición.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `Role.Button`, con `stateDescription` del estado visto.

**TalkBack**

- Lee la etiqueta, el texto del Badge si lo hay, el estado («historias nuevas» o «historias vistas») y la posición en la bandeja.
- La imagen no se anuncia: `contentDescription = null`. El Badge tampoco por separado: `clearAndSetSemantics` en el grupo.

## Código

> **Ejemplos de referencia, sin compilar.**

### Jetpack Compose · Un grupo sin ver, con Badge

```
DsStoryItem(
    value = "ofertas",
    image = "https://…/ofertas.jpg",
    badge = "Hot Sale",
    label = "Ofertas",
    viewed = false,
    modifier = Modifier.testTag("home-stories-ofertas"),
)
```

### Jetpack Compose · Componente

```
@Composable
fun DsStoryItem(value: String, image: String, label: String, viewed: Boolean, badge: String? = null, modifier: Modifier = Modifier) {
    val t = DsTheme.storyItem
    val estado = if (viewed) "Historias vistas" else "Historias nuevas"
    Column(
        modifier.clearAndSetSemantics { contentDescription = listOfNotNull(label, badge).joinToString(", "); stateDescription = estado; role = Role.Button },
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Box(contentAlignment = Alignment.BottomCenter) {
            AsyncImage(
                model = image, contentDescription = null,
                modifier = Modifier
                    .border(if (viewed) t.viewed.ringWidth else t.unviewed.ringWidth, if (viewed) t.viewed.ring else t.unviewed.ring, CircleShape)
                    .padding(t.ringGap + t.unviewed.ringWidth).size(t.imageSize).clip(CircleShape).background(t.imageBg),
            )
            // El Badge, centrado sobre el borde inferior del anillo: la mitad de su alto por fuera, por confirmar cómo se mide
            badge?.let { DsBadge(variant = DsBadgeVariant.Promotion, label = it) }
        }
        Text(label, maxLines = 2, textAlign = TextAlign.Center, modifier = Modifier.padding(top = t.gap))
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 08/12/2026 | Beta | Primera versión, desde el `_Story` de Android |
