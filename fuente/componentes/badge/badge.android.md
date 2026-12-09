---
# BORRADOR (14/11/2026). Lo propio de Android; el contrato común está en badge.contrato.json y la guía en badge.guia.md.
component: badge
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.2.0
    updated: 15/11/2026
    base: Surface con una Row propia del DS; no el Badge de Material 3, que es el contador sobre un icono
---

# Badge · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` |
| `data.icon` | Parámetro `icon: ImageVector?` |
| `data.label` | Parámetro `label` |
| `config.variant` | Parámetro `variant: BadgeVariant` |
| `config.appearance` | Parámetro `appearance: BadgeAppearance` (`Subtle`, `Plain`) |
| `accessibility.label` | `Modifier.semantics { contentDescription = … }` |

## Área táctil y texto

- No se pulsa: no tiene área táctil ni `clickable`.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema. La etiqueta va en una línea (`maxLines = 1`) y el Badge crece a lo ancho.

## Reglas de la plataforma

- Los colores y medidas salen de los tokens `badge.*`; nunca un color suelto en el componente. Con `BadgeAppearance.Plain`, de `badge.plain.*`, y sin `Surface`: no pinta fondo.
- No se usa el `Badge` de Material 3: ese es el punto o el número sobre un icono, otro componente.
- En la tarjeta de producto, el Badge va dentro del grupo de la tarjeta (`Modifier.semantics(mergeDescendants = true)` en la tarjeta), para que TalkBack lo lea con el producto.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** ninguno: es texto

**TalkBack**

- Lee la etiqueta (`contentDescription`, configurable) y nada más: sin rol, sin estado y sin pista.
- El icono va con `contentDescription = null`: la etiqueta ya lo dice.
- Dentro de la tarjeta de producto, se lee primero: «Oferta, Ventilador de piso…».

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`badge.promotion.bg.default` → `DsTokens.BadgePromotionBgDefault`).

### Jetpack Compose · Uso

```kotlin
DsBadge(label = "Oferta", variant = BadgeVariant.Promotion, modifier = Modifier.testTag("product-badge-offer"))
DsBadge(label = "Vendido por Coppel", icon = DsIcons.Store, appearance = BadgeAppearance.Plain)
```

### Jetpack Compose · Componente

```kotlin
@Composable
fun DsBadge(
    label: String,
    modifier: Modifier = Modifier,
    variant: BadgeVariant = BadgeVariant.Neutral,
    appearance: BadgeAppearance = BadgeAppearance.Subtle,
    icon: ImageVector? = null,
    accessibilityLabel: String? = null,
) {
    // Sin caja: sin fondo, sin relleno lateral y con los colores de badge.plain.<variante>
    val plain = appearance == BadgeAppearance.Plain
    val fondo = if (plain) Modifier else Modifier.background(variant.bg, RoundedCornerShape(DsTokens.BadgeRadius))
    Row(
        modifier = modifier.semantics { accessibilityLabel?.let { contentDescription = it } }.then(fondo)
            .padding(horizontal = if (plain) DsTokens.BadgePlainPaddingHorizontal else DsTokens.BadgePaddingHorizontal, vertical = DsTokens.BadgePaddingVertical),
        horizontalArrangement = Arrangement.spacedBy(DsTokens.BadgeGap),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        icon?.let { Icon(it, contentDescription = null, tint = if (plain) variant.plainIcon else variant.icon, modifier = Modifier.size(DsTokens.BadgeIconSize)) }
        Text(label, color = if (plain) variant.plainText else variant.text, style = DsTypography.BadgeLabel, maxLines = 1)
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta desde los Ribbons de producción, con la API del contrato |
| 0.2.0 | 15/11/2026 | Beta | El estilo sin caja (`config.appearance` `plain`): icono del tono y texto del cuerpo, sin fondo ni relleno lateral |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
