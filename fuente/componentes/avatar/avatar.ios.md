---
# BORRADOR (14/11/2026). Lo propio de iOS; el contrato común está en avatar.contrato.json y la guía en avatar.guia.md.
component: avatar
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: UIView propia, recortada en círculo, con un UIImageView, un UILabel para las iniciales y una vista para el punto
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: ZStack recortado con Circle, propio del DS, con AsyncImage para la foto
---

# Avatar · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier(_:)` |
| `data.src` | Propiedad `src: URL?` | Parámetro `src: URL?` |
| `data.name` | Propiedad `name: String?` | Parámetro `name: String?` |
| `config.size` | Propiedad `size: AvatarSize` | Parámetro `size: AvatarSize` |
| `state.status` | Propiedad `status: AvatarStatus` | Parámetro `status: AvatarStatus` |
| `accessibility.label` | `accessibilityLabel` | `.accessibilityLabel(_:)` |
| `accessibility.decorative` | `isAccessibilityElement = false` | `.accessibilityHidden(true)` |

## Reglas de la plataforma

- Los colores y medidas salen de los tokens `avatar.*`; nunca un color suelto en el componente.
- La foto llena el círculo con `scaledToFill` (`contentMode = .scaleAspectFill` en UIKit). Mientras carga o si falla, se ven las iniciales o el icono `user-profile`.
- Las iniciales salen de `PersonNameComponentsFormatter` con el estilo `.abbreviated`, que da la primera letra del nombre y la del apellido.
- El punto de disponibilidad va abajo a la derecha, con un trazo de `avatar.status.ring-width` en `avatar.status.ring` que hace de aro.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `.isImage`

**VoiceOver**

- Lee el nombre y la disponibilidad en una sola etiqueta: «Laura Pérez, disponible» (`.accessibilityElement(children: .ignore)` con `.accessibilityAddTraits(.isImage)`).
- Con `decorative`, `.accessibilityHidden(true)`: VoiceOver lo salta.
- No es un botón ni tiene acción.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres salen de los tokens (`avatar.bg.default` → `DSTokens.avatarBgDefault`).

### SwiftUI · Uso

```swift
DSAvatar(src: foto, name: "Laura Pérez", status: .available)
    .accessibilityIdentifier("advisor-avatar")

HStack { DSAvatar(name: "Jorge Martínez", decorative: true); Text("Jorge Martínez") }
```

### SwiftUI · Componente

```swift
struct DSAvatar: View {
    var src: URL? = nil
    var name: String? = nil
    var size: AvatarSize = .md
    var status: AvatarStatus = .none
    var label: String? = nil
    var decorative = false

    var body: some View {
        ZStack(alignment: .bottomTrailing) {
            AsyncImage(url: src) { foto in foto.resizable().scaledToFill() } placeholder: { respaldo }
                .frame(width: size.box, height: size.box)
                .background(DSTokens.avatarBgDefault)
                .clipShape(Circle())
            if status != .none {
                Circle().fill(status.relleno)
                    .overlay(Circle().stroke(DSTokens.avatarStatusRing, lineWidth: DSTokens.avatarStatusRingWidth))
                    .frame(width: size.punto, height: size.punto)
            }
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel([label ?? name, status.texto].compactMap { $0 }.joined(separator: ", "))
        .accessibilityAddTraits(.isImage)
        .accessibilityHidden(decorative)
    }

    @ViewBuilder private var respaldo: some View {
        if let name { Text(iniciales(name)).font(size.fuenteIniciales).foregroundStyle(DSTokens.avatarTextDefault) }
        else { Image("user-profile").foregroundStyle(DSTokens.avatarIconDefault).frame(width: size.icono, height: size.icono) }
    }
}
```

### UIKit · Uso

```swift
let avatar = DSAvatarView()
avatar.name = "Laura Pérez"
avatar.src = foto
avatar.status = .available
avatar.accessibilityIdentifier = "advisor-avatar"
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
