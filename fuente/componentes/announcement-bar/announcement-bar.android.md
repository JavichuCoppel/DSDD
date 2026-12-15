---
# BORRADOR (07/12/2026). Lo propio de Android; el contrato común está en announcement-bar.contrato.json y la guía en announcement-bar.guia.md.
component: announcement-bar
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.1
    updated: 15/12/2026
    base: Surface propia del DS a todo el ancho, con un Row centrado; con enlace, la sobrecarga de Surface con onClick
---

# AnnouncementBar · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` |
| `data.href` | No aplica: la navegación la hace `onClick` |
| `data.message` | Parámetro `message: String` |
| `data.linkLabel` | Parámetro `linkLabel: String?`; si es nulo, la franja no se pulsa |
| `config.variant` | Parámetro `variant: AnnouncementBarVariant` (`Brand`, `Promotion`) |
| `accessibility.label` | `Modifier.semantics { paneTitle = … }`, por confirmar |
| `events.onPress` | `onClick` |

## Solo en esta plataforma

- **Debajo de la barra superior** (TopBar), como primer elemento del contenido que se desplaza: no se queda fijo con la barra.

## Área táctil y texto

- **Área táctil:** toda la franja, y nunca menos de 48 × 48 dp, el mínimo de Material.
- **Texto escalable:** la franja no tiene alto fijo y crece con el tamaño de fuente del sistema; el mensaje pasa a dos líneas antes de
  cortarse, y nunca se trunca.

## Reglas de la plataforma

- `Surface` con `color` del token `announcement-bar.<tono>.bg.default` y `contentColor` del de texto, y `fillMaxWidth()`.
- Con enlace, la `Surface` con `onClick` y una `indication` propia que pinta `bg.hover` y `bg.active` según el `InteractionSource`; no se usa
  el *ripple* de Material, que no respeta el tono.
- El foco de teclado o de mando dibuja un borde por dentro con `announcement-bar.<tono>.focus-ring-inset` y `announcement-bar.focus-ring-width`.
- Los colores, el relleno, el alto mínimo y la tipografía salen de los tokens `announcement-bar.*`; nunca un valor suelto.

## Accesibilidad

- **Un solo nodo:** con enlace, `Modifier.semantics(mergeDescendants = true)` junta mensaje y etiqueta, con `Role.Button` (Compose no tiene
  rol de enlace; por confirmar con TalkBack) y `onClick(label = linkLabel)`, que TalkBack lee como acción.
- **Emoji:** `contentDescription` del nodo es el mensaje sin emojis, seguido de la etiqueta; el texto visible conserva el emoji.
- Sin enlace, el mensaje es un texto más de la pantalla, sin rol.

## Código

### Jetpack Compose · Con enlace

```kotlin
AnnouncementBar(
    message = "Quiero todo para mi bebé 👶",
    linkLabel = "Ver artículos",
    variant = AnnouncementBarVariant.Brand,
    onClick = { navController.navigate("bebes") },
    modifier = Modifier.testTag("cintillo-bebe"),
)
```

### Jetpack Compose · Nombre accesible sin emoji

```kotlin
val nombre = listOfNotNull(message.sinEmoji(), linkLabel).joinToString(". ")
Surface(
    onClick = onClick,
    modifier = modifier.fillMaxWidth().semantics(mergeDescendants = true) { contentDescription = nombre },
) { /* Row centrado: mensaje, etiqueta y chevron */ }
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 07/12/2026 | Beta | Primera versión, desde el inventario del Cintillo de Android e iOS (CDS-T103) |
| 0.1.1 | 15/12/2026 | Beta | Subtítulos de «Código» con mayúscula, como los de las demás guías: el site juntaba «Con enlace» de web y «con enlace» de las apps en dos secciones con el mismo id |
