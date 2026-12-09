---
# BORRADOR (14/11/2026). Lo propio de iOS; el contrato común está en spinner.contrato.json y la guía en spinner.guia.md.
component: spinner
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: DSSpinnerView propia del DS, una UIStackView vertical con un UIImageView que gira con CABasicAnimation y un UILabel
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Vista propia del DS con el icono loader de la librería y rotationEffect, en lugar de ProgressView
---

# Spinner · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.label` | Propiedad `label` | Parámetro `label` |
| `config.size` | Propiedad `size` | Parámetro `size` |
| `config.appearance` | Propiedad `appearance = .brand` o `.brandNavy`: los cuatro puntos en lugar del icono | Parámetro `appearance: .brand` o `.brandNavy` |
| `config.labelHidden` | Propiedad `labelHidden`: `UILabel` oculto y el texto en `accessibilityLabel` | Parámetro `labelHidden`: sin `Text` visible y el texto en `.accessibilityLabel` |

## Solo en esta plataforma

- No se usan `UIActivityIndicatorView` ni `ProgressView`: los dibuja el sistema con sus rayas, y el DS usa el icono `loader` de la librería en todas las plataformas.

## Reglas de la plataforma

- El color, las medidas y el giro salen de los tokens `spinner.*`: nunca un valor suelto.
- El giro es una vuelta en `spinner.rotation-duration`, lineal y repetida sin fin.
- Con `brand` o `brand-navy`, los cuatro puntos de `spinner.brand.dot` o `spinner.brand-navy.dot` van del primer paso al segundo en `spinner.rotation-duration` y vuelven al primero de golpe, sin fin. Si se usa la animación Lottie de producción, se tiñe con el mismo token. Con «Reducir movimiento», se quedan en el primer paso.
- Con «Reducir movimiento» (`UIAccessibility.isReduceMotionEnabled`, `accessibilityReduceMotion` en SwiftUI), el icono no gira y la etiqueta se ve siempre, también con `labelHidden`.
- Dynamic Type: la etiqueta crece con el tamaño de letra del sistema.
- **Tirar para recargar** (`UIRefreshControl` o `.refreshable`) lo pinta el sistema; su `tintColor` es `spinner.icon.default` y la pantalla ofrece también un botón para actualizar (WCAG 2.5.7). No es un componente del DSDD (CDS-T22).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** un solo elemento, con el rasgo `.updatesFrequently` y el texto de `label`

**VoiceOver**

- Al aparecer se anuncia `label` con una notificación de anuncio (`UIAccessibility.post(notification: .announcement, …)`, `AccessibilityNotification.Announcement` en SwiftUI): VoiceOver no anuncia solo una vista que aparece.
- El icono no es elemento de accesibilidad.

## Código

> **Ejemplos de referencia, sin compilar.** Cada ficha enseña solo los de su tecnología.

### UIKit · Uso

```swift
let cargando = DSSpinnerView(label: "Buscando resultados", size: .lg)
cargando.accessibilityIdentifier = "search-results-loading"
vista.addSubview(cargando)
```

### SwiftUI · Componente

```swift
struct DSSpinner: View {
    let label: String
    var size: SpinnerSize = .md
    var labelHidden = false
    @Environment(\.accessibilityReduceMotion) private var sinMovimiento
    @State private var girando = false

    var body: some View {
        VStack(spacing: size.gap) {
            Image("loader").resizable().frame(width: size.box, height: size.box)
                .foregroundStyle(Color("spinner.icon.default"))
                .rotationEffect(.degrees(girando && !sinMovimiento ? 360 : 0))
                .animation(sinMovimiento ? nil : .linear(duration: Motion.spinner.rotationDuration).repeatForever(autoreverses: false), value: girando)
            if !labelHidden || sinMovimiento { DSText(label).font(size.font) }
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(label)
        .accessibilityAddTraits(.updatesFrequently)
        .onAppear { girando = true; AccessibilityNotification.Announcement(label).post() }
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 16/11/2026 | Beta | La talla `lg` en la escala de iconos: `size.icon.2xl` (48), en lugar de `size.control.lg` |
