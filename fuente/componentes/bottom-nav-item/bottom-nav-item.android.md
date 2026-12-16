---
# BORRADOR (16/11/2026). Lo propio de Android; el contrato común está en bottom-nav-item.contrato.json y la guía en bottom-nav-item.guia.md.
component: bottom-nav-item
platform: android
technologies:
  xml:
    name: XML (Views)
    status: beta
    version: 0.1.0
    updated: 16/11/2026
    base: MenuItem del menú del BottomNavigationView, con su BadgeDrawable
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 16/11/2026
    base: NavigationBarItem de Material 3, con el DsCounterBadge en un BadgedBox
---

# BottomNavItem · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` de la vista del destino (por confirmar) | `Modifier.testTag` |
| `data.value` | `android:id` del `MenuItem` | Parámetro `value` |
| `data.icon` | `android:icon` del `MenuItem` | Parámetro `icon` |
| `data.count` | `getOrCreateBadge(id).number` | Parámetro `count`, que pinta el `DsCounterBadge` dentro de un `BadgedBox` |
| `data.label` | `android:title` del `MenuItem` | Parámetro `label` |
| `config.counterVariant` | `BadgeDrawable` con número o sin él (`clearNumber`) | Parámetro `counterVariant`, el `variant` del `DsCounterBadge` |
| `state.selected` | `isChecked` del `MenuItem`: lo pone la barra | `selected`: su `value` es el de la barra |
| `accessibility.label` | `contentDescription` del `MenuItem` | `Modifier.semantics { contentDescription = … }` |
| `accessibility.countLabel` | `BadgeDrawable.setContentDescriptionNumberless` y `setContentDescriptionQuantityStringsResource` | Parámetro `countLabel`, el `accessibilityLabel` del `DsCounterBadge` |

## Área táctil y texto

- **Área táctil:** la columna entera del destino, con 48 × 48 dp como mínimo. El indicador no crece: crece la columna, que mide lo que su área.
- **Texto escalable:** la etiqueta, en sp, crece con el tamaño de fuente del sistema y pasa a dos líneas si no cabe en una. Nunca se recorta.

## Reglas de la plataforma

- Solo dentro de un `DsBottomNav`.
- El contador es el `DsCounterBadge` del DSDD con sus tokens (`counter-badge.*`), no el `Badge` de Material con sus colores: en XML, el `BadgeDrawable` toma `counter-badge.number.bg.default` y `counter-badge.number.text.default`.
- La píldora es el indicador activo de Material 3 con los tokens del DSDD: aparece con `bottom-nav-item.transition-duration`.
- El efecto de pulsación es el sombreado del indicador (`bottom-nav-item.<situación>.indicator.bg.active`), no la onda de Material sobre toda la columna.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `Role.Tab`, con `selected` en la semántica del destino elegido.

**TalkBack**

- Lee la etiqueta, «seleccionado» si lo está, la posición y, con contador, su `accessibility.countLabel`.
- El icono no se anuncia: `contentDescription = null` en el icono.

## Código

### XML · Un destino del menú, con contador

```
<item
    android:id="@+id/account"
    android:icon="@drawable/ds_ic_user_profile"
    android:title="Mi cuenta" />
```

```
bottomNav.getOrCreateBadge(R.id.account).apply {
    number = 2
    setContentDescriptionQuantityStringsResource(R.plurals.avisos_nuevos)
}
```

### Jetpack Compose · Un destino con contador

```
DsBottomNavItem(
    value = "account",
    icon = DsIcons.UserProfile,
    label = "Mi cuenta",
    count = 2,
    counterVariant = DsCounterBadgeVariant.Dot,
    countLabel = "2 avisos nuevos",
    modifier = Modifier.testTag("app-bottom-nav-account"),
)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 16/11/2026 | Beta | Primera versión, propuesta de /dsdd |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 15/12/2026 | Beta | Píldora del elegido en `surface.selected` e icono en azul (CDS-T76). Cambian los tokens, no el código |
