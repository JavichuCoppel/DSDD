---
# BORRADOR (14/11/2026). Lo propio de iOS; el contrato común está en toast.contrato.json y la guía en toast.guia.md.
component: toast
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: UIView propia del DS con UIStackView, en una ventana de avisos
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Vista propia del DS en un overlay, con una cola de avisos
---

# Toast · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.title` | Propiedad `title` de `DSToastView` | Parámetro `title` |
| `data.message` | Propiedad `message` de `DSToastView` | Parámetro `message` |
| `data.actionLabel` | Propiedad `actionLabel` | Parámetro `actionLabel` |
| `bindings.open` | `show()` y `dismiss()` de `DSToastCenter` | `DSToastCenter.show(_:)` y `dismiss()`; la vista está mientras el toast es el actual |
| `config.variant` | Propiedad `variant` | Parámetro `variant` |
| `config.persistent` | Propiedad `isPersistent` | Parámetro `persistent` |
| `config.showIcon` | Propiedad `showIcon` | Parámetro `showIcon` |
| `config.dismissible` | Propiedad `dismissible` | Parámetro `dismissible` |
| `accessibility.closeLabel` | `accessibilityLabel` del botón de cerrar | `.accessibilityLabel` del botón de cerrar |
| `events.onClose` | Acción `onClose` | Cierre `onClose` |
| `events.onActionPress` | Acción `onActionPress` | Cierre `onActionPress` |

## Solo en esta plataforma

- iOS no tiene toast ni snackbar nativos: es una vista propia, que en producción se llamaba Snackbar.
- Sale abajo, encima de la barra de pestañas, a `toast.edge-offset` de ella.
- `DSToastCenter` encola: uno a la vez, como pide el contrato.
- Con VoiceOver o Control por botón activos, un toast sin acción también se queda hasta que se cierra: no hay cursor que detenga su tiempo (por confirmar con el equipo de iOS).

## Área táctil y texto

- La acción es un Button secondary-inverse `sm`, con un área táctil de 44 × 44 pt como mínimo, aunque su contorno mida el alto del Button `sm`, `button.size.sm.height`.
- Cerrar es un IconButton tertiary-inverse, con su área táctil de 44 × 44 pt; su icono mide el del IconButton `sm`, `icon-button.size.sm.icon-size`.
- El mensaje sigue Dynamic Type, y el toast crece hacia abajo. Si la acción no cabe al lado, baja a su propia línea.

## Reglas de la plataforma

- Los colores y las medidas salen de los tokens `toast.*`; nunca un color suelto en el componente.
- Un toast con acción no se cierra solo; sin acción, el tiempo largo del DS (pendiente de su token, ver el informe).
- Entra y sale con `toast.transition-duration`, y con Reducir movimiento activo, solo con un fundido.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** anuncio al aparecer, sin mover el foco.

**VoiceOver**

- Al aparecer se anuncia el título y el mensaje con `AccessibilityNotification.Announcement`; en `error`, con prioridad alta (`accessibilitySpeechAnnouncementPriority`, por confirmar desde qué versión de iOS).
- El orden de lectura es mensaje, acción y cerrar.
- La acción lleva el rasgo de botón y una pista que dice qué hace (por confirmar el texto con Contenido).
- Cerrar se anuncia con `accessibility.closeLabel`.
- El icono del tipo es decorativo: el mensaje ya lo dice.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`toast.success.border.default` → `Color("toast.success.border.default")`). Cada ficha enseña solo los de su tecnología.

### UIKit · Uso

```swift
let aviso = DSToastView(variant: .success, message: "Eliminaste el producto de tu carrito")
aviso.actionLabel = "Deshacer"
aviso.isPersistent = true
aviso.onActionPress = { deshacer() }
DSToastCenter.shared.show(aviso)
```

### SwiftUI · Uso

```swift
toasts.show(DSToast(
    variant: .success,
    message: "Eliminaste el producto de tu carrito",
    actionLabel: "Deshacer",
    persistent: true,
    onActionPress: deshacer
))
```

### SwiftUI · Componente

```swift
struct DSToast: View {
    var variant: ToastVariant = .info
    var title: String? = nil
    let message: String
    var actionLabel: String? = nil
    var persistent = false
    var showIcon = true
    var dismissible = true
    var closeLabel = "Cerrar"
    var onClose: () -> Void = {}
    var onActionPress: () -> Void = {}

    var body: some View {
        HStack(alignment: .top, spacing: Size.toast.gap) {
            if showIcon { variant.icon.foregroundStyle(variant.iconColor).accessibilityHidden(true) }
            VStack(alignment: .leading, spacing: Size.toast.contentGap) {
                if let title { Text(title).font(Font.toast.title).foregroundStyle(Color("toast.title.text.default")) }
                Text(message).font(Font.toast.message).foregroundStyle(variant.text)
            }
            .padding(.top, Size.toast.contentOffset)
            Spacer(minLength: 0)
            if let actionLabel {
                Button(actionLabel) { onActionPress(); onClose() }.buttonStyle(DSButtonStyle(variant: .secondaryInverse, size: .sm))
            }
            if dismissible {
                Button(action: onClose) { iconoCerrar }.buttonStyle(DSIconButtonStyle(variant: .tertiaryInverse, size: .sm)).accessibilityLabel(closeLabel)
            }
        }
        .padding(.horizontal, Size.toast.paddingHorizontal)
        .padding(.vertical, Size.toast.paddingVertical)
        .frame(minWidth: Size.toast.minWidth, maxWidth: Size.toast.maxWidth)
        .background(variant.bg, in: RoundedRectangle(cornerRadius: Size.toast.radius))
        .overlay(RoundedRectangle(cornerRadius: Size.toast.radius).stroke(variant.border))
        .shadow(Shadow.toast)
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario del Snackbar de iOS y del Toast de Web |
| 0.2.0 | 16/11/2026 | Beta | Cerrar es un IconButton y la acción un Button secondary (regla 31) |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 15/12/2026 | Beta | Superficie invertida, con la acción en `secondary-inverse` y cerrar en `tertiary-inverse` (CDS-T76) |
