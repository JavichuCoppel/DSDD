---
# BORRADOR (05/11/2026). Lo propio de iOS; el contrato común está en alert.contrato.json y la guía en alert.guia.md.
component: alert
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.3.1
    updated: 13/11/2026
    base: UIView propia del DS con UIStackView
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.3.1
    updated: 13/11/2026
    base: Vista propia del DS con HStack
---

# Alert · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.title` | Propiedad `title` de `DSAlertView` | Parámetro `title` |
| `data.message` | Propiedad `message` de `DSAlertView` | Parámetro `message` |
| `data.linkLabel` | Propiedad `linkLabel` | Parámetro `linkLabel` |
| `bindings.open` | `isHidden` de la vista | Parámetro `open`, que cambia con `onClose`: con `false`, la vista queda vacía. Si pasa a ser un `Binding<Bool>`, como `isPresented`: por confirmar |
| `config.variant` | Propiedad `variant` | Parámetro `variant` |
| `config.showIcon` | Propiedad `showIcon` | Parámetro `showIcon` |
| `config.dismissible` | Propiedad `dismissible` | Parámetro `dismissible` |
| `accessibility.closeLabel` | `accessibilityLabel` del botón de cerrar | `.accessibilityLabel` del botón de cerrar |
| `events.onClose` | Acción `onClose` | Cierre `onClose` |
| `events.onLinkPress` | Acción `onLinkPress` | Cierre `onLinkPress` |

## Área táctil y texto

- Cerrar es un IconButton tertiary-neutral `sm`, con sus tokens (`icon-button.size.sm.*`) y su área táctil, 44 × 44 pt.
- El mensaje sigue Dynamic Type, y la alerta crece hacia abajo.
- El enlace es un Link `md`, subrayado.
- El título, si lo hay, va encima del mensaje, con `alert.title.*`. Título, mensaje y enlace se separan `alert.content-gap`.
- El bloque de textos baja `alert.content-offset` para alinear su primera línea con el icono: la del título si lo hay, y si no, la del mensaje.
- Cerrar centra su icono en el alto del icono de tipo.
- El sombreado de cerrar es el del IconButton tertiary-neutral, `icon-button.tertiary-neutral.bg.*`.

## Reglas de la plataforma

- Los colores y medidas salen de los tokens `alert.*`; nunca un color suelto en el componente.
- Ocupa el ancho de su contenedor, entre `alert.min-width` y `alert.max-width`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** PENDIENTE: si se anuncia al aparecer.

**VoiceOver**

- El mensaje llega a 4,5:1 sobre su fondo, y el icono, a 3:1.
- Cerrar se anuncia con `accessibility.closeLabel`.
- El icono del tipo es decorativo: el mensaje ya lo dice.
- El título es texto: no lleva el rasgo `.isHeader`.
- PENDIENTE: adónde va el foco al cerrar.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`alert.info.border.default` → `Color("alert.info.border.default")`). Cada ficha enseña solo los de su tecnología.

### UIKit · Uso

```swift
let aviso = DSAlertView(variant: .info, message: "La fecha de entrega puede variar")
aviso.dismissible = false
aviso.accessibilityIdentifier = "cart-delivery-notice"
```

### SwiftUI · Uso

```swift
DSAlert(
    variant: .error,
    title: "No se guardó tu dirección",
    message: "No pudimos guardar tu dirección.",
    linkLabel: "Intentar de nuevo",
    open: abierta,
    onClose: { abierta = false },
    onLinkPress: reintentar
)
```

### SwiftUI · Componente

```swift
struct DSAlert: View {
    var variant: AlertVariant = .info
    var title: String? = nil
    let message: String
    var linkLabel: String? = nil
    var showIcon = true
    var dismissible = true
    var open = true
    var closeLabel = "Cerrar"
    var onClose: () -> Void = {}
    var onLinkPress: () -> Void = {}

    var body: some View {
        if open {
            HStack(alignment: .top, spacing: Size.alert.gap) {
                if showIcon { variant.icon.foregroundStyle(variant.iconColor).accessibilityHidden(true) }
                VStack(alignment: .leading, spacing: Size.alert.contentGap) {
                    if let title { Text(title).font(Font.alert.title).foregroundStyle(Color("alert.title.text.default")) }
                    Text(message).foregroundStyle(variant.text)
                    if let linkLabel { Button(action: onLinkPress) { Text(linkLabel).underline() } }
                }
                .padding(.top, Size.alert.contentOffset)
                Spacer(minLength: 0)
                if dismissible {
                    Button(action: onClose) { iconoCerrar }.accessibilityLabel(closeLabel)
                }
            }
            .padding(.horizontal, Size.alert.paddingHorizontal)
            .frame(minWidth: Size.alert.minWidth, maxWidth: Size.alert.maxWidth)
            .padding(.vertical, Size.alert.paddingVertical)
            .background(variant.bg)
            .overlay(RoundedRectangle(cornerRadius: Size.alert.radius).stroke(variant.border))
        }
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 05/11/2026 | Beta | Primera versión, desde el Alert v2.0.0 de Figma |
| 0.1.1 | 05/11/2026 | Beta | Enlace subrayado |
| 0.1.2 | 05/11/2026 | Beta | Mensaje y cerrar alineados con el icono |
| 0.1.3 | 06/11/2026 | Beta | Sombreado de cerrar en hover y pulsado |
| 0.1.4 | 06/11/2026 | Beta | Medidas por su token, y área con su valor |
| 0.2.0 | 12/11/2026 | Beta | `open` en `bindings`, con `onClose` como evento de cambio |
| 0.3.0 | 13/11/2026 | Beta | Título opcional, `data.title`, y `alert.content-gap` entre título, mensaje y enlace |
| 0.3.1 | 13/11/2026 | Beta | Ancho mínimo y máximo, `alert.min-width` y `alert.max-width` |
| 0.4.0 | 16/11/2026 | Beta | Cerrar es un IconButton y el enlace un Link (regla 31) |
| 0.5.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
