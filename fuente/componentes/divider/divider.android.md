---
# BORRADOR (14/11/2026). Lo propio de Android; el contrato común está en divider.contrato.json y la guía en divider.guia.md.
component: divider
platform: android
technologies:
  xml:
    name: XML
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: MaterialDivider de Material Components, y una View para la vertical
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: HorizontalDivider y VerticalDivider de Material 3, envueltos en DsDivider
---

# Divider · Android

## Cómo se llama cada parte del contrato

| Contrato | XML | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` | `Modifier.testTag` |
| `config.variant` | `app:dividerColor`, con `@color/divider_<variante>_border_default` | Parámetro `variant` de `DsDivider`, que pasa su `color` |
| `config.orientation` | `MaterialDivider` en horizontal; en vertical, una `View` de ancho `divider.border-width` (por confirmar: `MaterialDivider` solo es horizontal) | `HorizontalDivider` o `VerticalDivider` |
| `config.inset` | `app:dividerInsetStart` y `app:dividerInsetEnd` con `@dimen/divider_inset`; en vertical, márgenes arriba y abajo | `Modifier.padding` al inicio y al final en horizontal, o arriba y abajo en vertical, con `DsTokens.DividerInset` |

## Reglas de la plataforma

- El color, el grosor y el margen salen de los tokens `divider.*` (`divider.border-width` en `app:dividerThickness` o en `thickness`); nunca un color suelto en el componente.
- En horizontal ocupa el ancho de su contenedor (`match_parent` o `fillMaxWidth`); en vertical, el alto de la fila (`fillMaxHeight` dentro de una `Row` con `IntrinsicSize.Min`).
- `dividerInsetStart` y `padding(start)` siguen la dirección del idioma: en uno que se lee de derecha a izquierda, `start` queda a la derecha.
- No lleva margen exterior: lo pone el contenedor.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** sin rol nativo.

**TalkBack**

- TalkBack no lo anuncia: `MaterialDivider`, `HorizontalDivider` y `VerticalDivider` no tienen semántica, y la `View` vertical va con `importantForAccessibility="no"`. Es lo que ya documentaba producción.
- La separación la anuncian los encabezados de cada sección (`accessibilityHeading` o `semantics { heading() }`), no el divisor.
- La línea es decorativa a efectos de WCAG 1.4.11, porque nunca es la única señal de la separación. Su contraste, medido, está en la guía.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`divider.subtle.border.default` → `@color/divider_subtle_border_default`). Cada ficha enseña solo los de su tecnología.

### XML · Uso

```xml
<com.google.android.material.divider.MaterialDivider
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:tag="buybox-credit-divider"
    app:dividerColor="@color/divider_subtle_border_default"
    app:dividerThickness="@dimen/divider_border_width"
    app:dividerInsetStart="@dimen/divider_inset" />
```

### Jetpack Compose · Uso

```kotlin
Column(verticalArrangement = Arrangement.spacedBy(DsTokens.Spacing16)) {
    Precio()
    DsDivider()
    CompraACredito()
    DsDivider(variant = DividerVariant.Strong)
    Beneficios()
}
```

### Jetpack Compose · Componente

```kotlin
@Composable
fun DsDivider(
    modifier: Modifier = Modifier,
    variant: DividerVariant = DividerVariant.Subtle,
    orientation: DividerOrientation = DividerOrientation.Horizontal,
    inset: DividerInset = DividerInset.None,
) {
    val inicio = if (inset == DividerInset.None) 0.dp else DsTokens.DividerInset
    val fin = if (inset == DividerInset.Both) DsTokens.DividerInset else 0.dp
    when (orientation) {
        DividerOrientation.Horizontal -> HorizontalDivider(
            modifier = modifier.fillMaxWidth().padding(start = inicio, end = fin),
            thickness = DsTokens.DividerBorderWidth,
            color = variant.color,
        )
        DividerOrientation.Vertical -> VerticalDivider(
            modifier = modifier.fillMaxHeight().padding(top = inicio, bottom = fin),
            thickness = DsTokens.DividerBorderWidth,
            color = variant.color,
        )
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
