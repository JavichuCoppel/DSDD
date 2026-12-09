---
# BORRADOR (20/11/2026). Lo propio de Android; el contrato común está en description-list.contrato.json y la guía en description-list.guia.md.
component: description-list
platform: android
technologies:
  xml:
    name: XML (Views)
    status: beta
    version: 0.1.0
    updated: 20/11/2026
    base: Vista propia DsDescriptionListView, un LinearLayout vertical con las filas y el DsDivider del DS
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 20/11/2026
    base: Column propia con las filas (Row) y el DsDivider del DS, con los colores, la tipografía y el relleno de los tokens del DS
---

# DescriptionList · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` (por confirmar) | `Modifier.testTag` |
| `data.title` | `app:title` | Parámetro `title: String?`, un `Text` con `Modifier.semantics { heading() }` |
| `config.size` | `app:descriptionListSize` (`sm`, `md`) | Parámetro `size: DescriptionListSize` |
| `config.orientation` | `app:orientation` (`horizontal`, `vertical`) | Parámetro `orientation: DescriptionListOrientation` |
| `config.valueAlign` | `app:valueAlign` (`start`, `end`) | Parámetro `valueAlign: DescriptionListValueAlign` |
| `config.divider` | `app:divider` (booleano) | Parámetro `divider: Boolean`: un `DsDivider` subtle entre dos filas |

## Solo en esta plataforma

- **No es una `LazyColumn`:** una lista de los datos de una cosa es corta y va dentro de la pantalla que se desplaza. Si una ficha
  tiene muchas especificaciones, son varias listas con título, no una lista perezosa.
- TalkBack recorre las filas una a una; el título, marcado como encabezado, se alcanza con la navegación por encabezados.

## Reglas de la plataforma

- **Compose:** una `Column` con el título y las filas (`DsDescriptionListItem`); entre dos filas, `DsDivider(variant = DividerVariant.Subtle)` si `divider`.
- **XML:** `DsDescriptionListView`, un `LinearLayout` vertical que infla una `DsDescriptionListItemView` por dato y pone un `DsDividerView` entre dos.
- La lista pasa `size`, `orientation` y `valueAlign` a todas sus filas: una fila no los cambia.
- El texto en sp; la lista no fija alto y crece hacia abajo con el tamaño de letra del sistema.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** lista: `Modifier.semantics { collectionInfo = CollectionInfo(rowCount = filas.size, columnCount = 1) }` en la `Column` (en XML, `AccessibilityNodeInfo.CollectionInfo` de `DsDescriptionListView`); el título lleva `heading()`.
- TalkBack anuncia la lista y su número de filas, y lee cada fila como un solo elemento, término y valor («Marca, Adidas»); el Link o el IconButton de la fila, aparte.
- Sin título, la lista la nombra el encabezado de la sección en que va.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`description-list-item.term.text.default` → `DsTokens.DescriptionListItemTermTextDefault`).

### Jetpack Compose · Uso

```kotlin
DsDescriptionList(title = "Detalle del pedido", modifier = Modifier.testTag("order-detail")) {
    DsDescriptionListItem(term = "Número de pedido", value = "4521-0087", action = DescriptionListAction.IconButton,
        actionIcon = DsIcons.Copy, actionLabel = "Copiar número de pedido", onActionPress = { copiar("4521-0087") })
    DsDescriptionListItem(term = "Fecha", value = "17 de agosto de 2026")
    DsDescriptionListItem(term = "Dirección de entrega", value = "Av. Constitución 123, Centro, Monterrey, N. L.",
        action = DescriptionListAction.Link, linkLabel = "Cambiar", onActionPress = { abrirDirecciones() })
}
```

### Jetpack Compose · Componente

```kotlin
@Composable
fun DsDescriptionList(
    modifier: Modifier = Modifier,
    title: String? = null,
    size: DescriptionListSize = DescriptionListSize.Md,
    orientation: DescriptionListOrientation = DescriptionListOrientation.Horizontal,
    valueAlign: DescriptionListValueAlign = DescriptionListValueAlign.Start,
    divider: Boolean = true,
    content: DescriptionListScope.() -> Unit,
) {
    val filas = DescriptionListScope(size, orientation, valueAlign).apply(content).filas
    Column(modifier.semantics { collectionInfo = CollectionInfo(rowCount = filas.size, columnCount = 1) }) {
        title?.let {
            Text(it, style = DsTypography.DescriptionListTitle, color = DsTokens.DescriptionListTitleTextDefault,
                modifier = Modifier.semantics { heading() }.padding(bottom = DsTokens.DescriptionListGap))
        }
        filas.forEachIndexed { i, fila ->
            fila()
            if (divider && i < filas.lastIndex) DsDivider(variant = DividerVariant.Subtle)
        }
    }
}
```

### XML · Uso

```xml
<com.coppel.dsdd.DsDescriptionListView
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    app:title="Especificaciones"
    app:descriptionListSize="md" />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión, desde el inventario de la «Table» de Android de producción |
