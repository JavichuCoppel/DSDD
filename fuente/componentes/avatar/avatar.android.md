---
# BORRADOR (14/11/2026). Lo propio de Android; el contrato común está en avatar.contrato.json y la guía en avatar.guia.md.
component: avatar
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Box recortado en círculo, propio del DS, con AsyncImage de Coil para la foto (por confirmar) y un Box para el punto
---

# Avatar · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` |
| `data.src` | Parámetro `src: String?` |
| `data.name` | Parámetro `name: String?` |
| `config.size` | Parámetro `size: AvatarSize` |
| `state.status` | Parámetro `status: AvatarStatus` |
| `accessibility.label` | Parámetro `accessibilityLabel`, a `contentDescription` |
| `accessibility.decorative` | Parámetro `decorative`: `Modifier.clearAndSetSemantics {}` |

## Reglas de la plataforma

- Los colores y medidas salen de los tokens `avatar.*`; nunca un color suelto en el componente.
- La foto se pinta con `ContentScale.Crop` dentro de `CircleShape`. Mientras carga o si falla, se ven las iniciales o el icono `user-profile` (el `placeholder` y el `error` de la imagen).
- Las iniciales se sacan de `name`: la primera letra del nombre y la del primer apellido, en mayúsculas.
- El punto de disponibilidad va alineado abajo a la derecha (`Alignment.BottomEnd`), con un borde de `avatar.status.ring-width` en `avatar.status.ring` que hace de aro.
- No hay `Avatar` en Material 3: el componente es propio del DS.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `Role.Image`

**TalkBack**

- Lee el nombre y la disponibilidad como una sola descripción: «Laura Pérez, disponible» (`Modifier.semantics(mergeDescendants = true) { contentDescription = …; role = Role.Image }`).
- La foto, las iniciales y el icono van con `contentDescription = null`.
- Con `decorative`, `clearAndSetSemantics {}`: TalkBack lo salta.
- No es enfocable ni tiene `clickable`.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`avatar.bg.default` → `DsTokens.AvatarBgDefault`).

### Jetpack Compose · Uso

```kotlin
DsAvatar(name = "Laura Pérez", src = foto, status = AvatarStatus.Available, modifier = Modifier.testTag("advisor-avatar"))

Row { DsAvatar(name = "Jorge Martínez", decorative = true); Text("Jorge Martínez") }
```

### Jetpack Compose · Componente

```kotlin
@Composable
fun DsAvatar(
    modifier: Modifier = Modifier,
    src: String? = null,
    name: String? = null,
    size: AvatarSize = AvatarSize.Md,
    status: AvatarStatus = AvatarStatus.None,
    accessibilityLabel: String? = null,
    decorative: Boolean = false,
) {
    val nombre = listOfNotNull(accessibilityLabel ?: name, status.texto).joinToString(", ")
    val semantica = if (decorative) Modifier.clearAndSetSemantics {} else Modifier.semantics(mergeDescendants = true) { contentDescription = nombre; role = Role.Image }
    Box(modifier.then(semantica).size(size.box)) {
        Box(Modifier.matchParentSize().clip(CircleShape).background(DsTokens.AvatarBgDefault), contentAlignment = Alignment.Center) {
            val respaldo: @Composable () -> Unit = {
                if (name != null) Text(iniciales(name), color = DsTokens.AvatarTextDefault, style = size.estiloIniciales)
                else Icon(DsIcons.UserProfile, contentDescription = null, tint = DsTokens.AvatarIconDefault, modifier = Modifier.size(size.icono))
            }
            if (src == null) respaldo()
            else SubcomposeAsyncImage(model = src, contentDescription = null, contentScale = ContentScale.Crop, loading = { respaldo() }, error = { respaldo() })
        }
        if (status != AvatarStatus.None) Box(
            Modifier.align(Alignment.BottomEnd).size(size.punto)
                .border(DsTokens.AvatarStatusRingWidth, DsTokens.AvatarStatusRing, CircleShape)
                .background(status.relleno, CircleShape)
        )
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
