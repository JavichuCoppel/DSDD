---
# BORRADOR (20/11/2026). Lo propio de Android; el contrato común está en tab.contrato.json y la guía en tab.guia.md.
component: tab
platform: android
technologies:
  xml:
    name: XML (Views)
    status: beta
    version: 0.1.0
    updated: 20/11/2026
    base: TabLayout.Tab con una vista propia (setCustomView) para la etiqueta y el contador en línea
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 20/11/2026
    base: Tab de Material 3, con un Row de la etiqueta y el DsCounterBadge en línea
---

# Tab · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` de la vista propia de la pestaña (por confirmar) | `Modifier.testTag` |
| `data.value` | `tag` del `TabLayout.Tab` | Parámetro `value` |
| `data.label` | El `TextView` de la vista propia | Parámetro `label` |
| `data.count` | El contador en línea de la vista propia (`DsCounterBadgeView` con `placement = INLINE`) | Parámetro `count`, que pinta el `DsCounterBadge` con `placement = Inline` |
| `state.selected` | `isSelected` del `TabLayout.Tab`: lo pone la fila | `selected`: su `value` es el de la fila |
| `accessibility.label` | `contentDescription` del `TabLayout.Tab` | `Modifier.semantics { contentDescription = … }` |
| `accessibility.countLabel` | El `accessibilityLabel` del `DsCounterBadgeView`, que se lee con la pestaña | Parámetro `countLabel`, el `accessibilityLabel` del `DsCounterBadge` |

## Área táctil y texto

- La pestaña entera: su área táctil, con `tab.height` de alto; nunca menos de 48 × 48 dp.
- **Texto escalable:** la etiqueta, en sp, crece con el tamaño de fuente del sistema, en una línea y sin recortar.

## Reglas de la plataforma

- Solo dentro de un `DsTabs`.
- El contador es el `DsCounterBadge` del DSDD en línea, no el `BadgeDrawable` de `TabLayout.Tab.getOrCreateBadge`, que se ancla arriba a la derecha con el color de aviso.
- Sin `isEnabled = false`: el contrato no tiene pestaña deshabilitada.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `Role.Tab`, con `selected` en la semántica de la elegida.

**TalkBack**

- Lee la etiqueta, el `accessibility.countLabel` del contador si lo hay, «pestaña» y «seleccionada» si lo está.
- La cifra del contador no se lee aparte: `Modifier.clearAndSetSemantics {}` en el `DsCounterBadge` y la descripción en la pestaña.

## Código

> **Ejemplo de referencia, sin compilar.**

### Compose · Pestaña con contador

```kotlin
Tab(
    selected = value == "reviews",
    onClick = { onValueChange("reviews") },
    modifier = Modifier.testTag("product-detail-tab-reviews")
        .semantics(mergeDescendants = true) { contentDescription = "Opiniones, 128 opiniones" },
) {
    Row(horizontalArrangement = Arrangement.spacedBy(DsTokens.TabGap), verticalAlignment = Alignment.CenterVertically) {
        Text("Opiniones", maxLines = 1)
        DsCounterBadge(count = 128, placement = CounterBadgePlacement.Inline, max = 999)
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión, desde el `.Tab` de producción, con el CounterBadge en línea |
| 0.1.1 | 09/12/2026 | Beta | Nombres de token del código de ejemplo, los que genera `herramientas/tokens` (CDS-T116, F3) |
| 0.1.2 | 15/12/2026 | Beta | La etiqueta de la pestaña elegida, en `text.selected` (CDS-T76). Cambia el token, no el código |
