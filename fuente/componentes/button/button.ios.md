---
# BORRADOR (03/11/2026). Lo propio de iOS; el contrato común está en button.contrato.json y la guía en button.guia.md.
component: button
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 1.3.0
    updated: 06/11/2026
    base: UIButton con UIButton.Configuration (iOS 15 o superior)
  swiftui:
    name: SwiftUI
    status: beta
    version: 1.3.0
    updated: 06/11/2026
    base: Button con un ButtonStyle propio del DS
---

# Button · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.startIcon` | `configuration.image` con `imagePlacement = .leading` | Imagen antes del texto |
| `data.label` | `configuration.title` | Texto de la etiqueta del `Button` |
| `data.loadingText` | Sustituye a `configuration.title` mientras carga | Sustituye al texto mientras carga |
| `data.endIcon` | `configuration.image` con `imagePlacement = .trailing` | Imagen después del texto |
| `config.variant` | Una subclase del DS que traduce variante y tamaño a la configuración | Un estilo por variante y tamaño |
| `config.size` | La subclase del DS lo traduce a la configuración | Parámetro del estilo |
| `state.loading` | `configuration.showsActivityIndicator` | Parámetro `loading` del estilo, con `ProgressView` en el lugar del icono |
| `state.disabled` | `isEnabled = false` | Se hereda del entorno de la vista (`.disabled`) |
| `accessibility.label` · `accessibility.hint` | `accessibilityLabel` · `accessibilityHint` | `.accessibilityLabel` · `.accessibilityHint` |
| `events.onPress` | Acción del botón (`addAction`) | El cierre `action` del `Button` |

## Variantes

| Variante | UIKit | SwiftUI |
|---|---|---|
| `primary` | Configuración rellena, con los colores `button.primary.*` | Estilo relleno, con los colores `button.primary.*` |
| `secondary` | Configuración con borde, borde y texto `button.secondary.*` | Estilo con borde, borde y texto `button.secondary.*` |
| `secondary-neutral` | Configuración con borde, borde y texto `button.secondary-neutral.*` | Estilo con borde, borde y texto `button.secondary-neutral.*` |
| `secondary-inverse` | Configuración con borde, borde y texto `button.secondary-inverse.*` | Estilo con borde, borde y texto `button.secondary-inverse.*` |
| `tertiary` | Configuración sin fondo: solo el texto `button.tertiary.*` | Estilo de texto: solo el texto `button.tertiary.*` |
| `danger` | Configuración rellena, con los colores `button.danger.*` | Estilo relleno, con los colores `button.danger.*` |

## Estados

| Estado | Cómo se ve |
|---|---|
| Por defecto | Fondo, borde y texto de la variante |
| Pulsado | UIKit: estado «resaltado» (highlighted), color active de la variante. SwiftUI: el estilo recibe si el botón está pulsado. El color de pulsado del DS sustituye al atenuado de iOS |
| Foco | Solo con teclado físico en iPad: anillo con el token `focus-ring` |
| Hover | Con puntero en iPad: color hover de la variante |
| Deshabilitado | Colores disabled de la variante; no recibe toques |
| Cargando | UIKit: la configuración muestra el indicador de actividad en el lugar del icono. SwiftUI: indicador de progreso en el lugar del icono. En los dos, el botón queda no pulsable y lleva los colores de reposo de la variante, no los de deshabilitado |

## Área táctil y texto

- **Área táctil:** 44 × 44 pt. `sm` y `md` miden menos y amplían el área de toque sin crecer visualmente.
- **Texto escalable:** Tipo dinámico, la etiqueta escala con el ajuste del sistema. El alto es mínimo, no fijo.

## Reglas de la plataforma

- Los colores salen de un catálogo de colores con el nombre del token.
- Esquinas: radio completo (forma de cápsula) en los tres tamaños: token `button.radius`.

> **Medidas pendientes de validar (CDS-T2).** Igual que en Android: salen de los mismos tokens que web hasta que el
> equipo de App las confirme.

## Accesibilidad

- **Nivel WCAG:** AA · **Lector de pantalla:** VoiceOver

**Interacción**

- Con VoiceOver: deslizar para llegar al botón y doble toque para activarlo.
- Con teclado en iPad (Acceso total con teclado): Tab hasta el botón y Espacio para activarlo.
- Accesible con Control por botón.

**Lector de pantalla**

- VoiceOver anuncia la etiqueta y «botón» (rasgo de botón).
- Deshabilitado se anuncia como «atenuado»: explicar por qué cerca del botón.
- Al pasar a «Cargando», anunciar el cambio; no basta con el indicador visual.
- El área táctil no baja del mínimo, aunque el botón se vea más pequeño.
- La etiqueta escala con Tipo dinámico: el botón crece en alto, nunca recorta el texto.

**Propiedades de accesibilidad**

- Etiqueta de accesibilidad (solo icono).
- Valor o pista de accesibilidad (cargando).

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`button.primary.bg.active` → `Color("button.primary.bg.active")`). Cada ficha enseña solo los de su tecnología.

### UIKit · Variantes

```swift
let guardar = DSButton(variant: .primary, size: .md)
guardar.setTitle("Guardar", for: .normal)
guardar.addAction(UIAction { _ in guardarDatos() }, for: .touchUpInside)

let cancelar = DSButton(variant: .secondary, size: .md)
cancelar.setTitle("Cancelar", for: .normal)
```

### UIKit · Colores por estado

```swift
final class DSButton: UIButton {
    init(variant: Variant, size: Size) {
        super.init(frame: .zero)
        var config = UIButton.Configuration.filled()
        config.cornerStyle = .capsule                                  // button.radius
        config.contentInsets = .init(top: 0, leading: size.paddingHorizontal, bottom: 0, trailing: size.paddingHorizontal)
        config.imagePadding = size.gap
        configuration = config
        heightAnchor.constraint(greaterThanOrEqualToConstant: size.height).isActive = true
        focusEffect = UIFocusHaloEffect()                              // anillo de foco en iPad con teclado: button.focus-ring.*
        // Un color por estado, del catálogo de colores con el nombre del token
        configurationUpdateHandler = { boton in
            // Cargando gana a deshabilitado y lleva los colores de reposo
            let cargando = boton.configuration?.showsActivityIndicator == true
            let estado: Estado = cargando ? .default : !boton.isEnabled ? .disabled : boton.isHighlighted ? .active : boton.isHovered ? .hover : .default
            boton.configuration?.baseBackgroundColor = variant.bg(estado)
            boton.configuration?.baseForegroundColor = variant.text(estado)
            boton.configuration?.background.strokeColor = variant.border(estado)
            boton.configuration?.background.strokeWidth = 1             // button.border-width
        }
    }
    required init?(coder: NSCoder) { fatalError("init(coder:) no se usa") }
}
```

### UIKit · Con iconos y carga

```swift
guardar.configuration?.image = UIImage(named: "add")           // icono add de la biblioteca del DSDD, no un SF Symbol
guardar.configuration?.imagePlacement = .leading

// Cargando: el indicador ocupa el lugar del icono y el botón no se puede pulsar
guardar.configuration?.showsActivityIndicator = true
guardar.configuration?.title = "Guardando"
guardar.isEnabled = false
```

### SwiftUI · Variantes

```swift
Button("Guardar") { guardar() }
    .buttonStyle(DSButtonStyle(variant: .primary, size: .md))

Button("Cancelar") { volver() }
    .buttonStyle(DSButtonStyle(variant: .secondary, size: .md))
```

### SwiftUI · Colores por estado

```swift
struct DSButtonStyle: ButtonStyle {
    let variant: Variant
    let size: Size
    var loading = false

    func makeBody(configuration: Configuration) -> some View {
        Cuerpo(configuration: configuration, variant: variant, size: size, loading: loading)
    }

    // Una vista aparte: el hover necesita estado propio, y el estilo solo recibe si está pulsado
    private struct Cuerpo: View {
        let configuration: ButtonStyleConfiguration
        let variant: Variant
        let size: Size
        let loading: Bool
        @Environment(\.isEnabled) private var activo
        @Environment(\.isFocused) private var enfocado
        @State private var sobre = false

        var body: some View {
            // Cargando gana a deshabilitado y lleva los colores de reposo
            let estado: Estado = loading ? .default : !activo ? .disabled : configuration.isPressed ? .active : sobre ? .hover : .default
            configuration.label
                .font(DSFont.label(size))                                // typeface.label, font-size.label.<talla>
                .foregroundStyle(variant.text(estado))
                .padding(.horizontal, size.paddingHorizontal)
                .frame(minHeight: size.height)
                .background(Capsule().fill(variant.bg(estado)))
                .overlay(Capsule().strokeBorder(variant.border(estado), lineWidth: 1))
                .overlay { if enfocado { Capsule().strokeBorder(variant.focusRing, lineWidth: 2).padding(-4) } }  // button.focus-ring.*
                .onHover { sobre = $0 }
        }
    }
}
```

### SwiftUI · Con iconos y carga

```swift
Button { guardar() } label: {
    HStack(spacing: Size.md.gap) {
        if cargando { ProgressView() } else { Image("add") }
        Text(cargando ? "Guardando" : "Guardar")
    }
}
.buttonStyle(DSButtonStyle(variant: .primary, size: .md, loading: cargando))
.disabled(cargando)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 1.0.0 | 05/10/2026 | Beta | Primera especificación para UIKit y SwiftUI |
| 1.1.0 | 03/11/2026 | Beta | Tokens completos (fondo, texto y borde en los cuatro estados de cada variante, `line-height` y transición), todos a semánticos; `danger` más oscuro y texto blanco en los rellenos para llegar a 4,5:1 |
| 1.2.0 | 04/11/2026 | Beta | Opción `iconOnly` y equivalencias de todas las propiedades del contrato |
| 1.2.1 | 04/11/2026 | Beta | Cargando con los colores de reposo; hover y foco en el código |
| 1.2.2 | 05/11/2026 | Beta | Los ejemplos usan los iconos de la biblioteca del DSDD |
| 1.2.3 | 05/11/2026 | Beta | Archivo renombrado, y secciones con los nombres de la norma |
| 1.2.4 | 06/11/2026 | Beta | Medidas por su token, y área con su valor |
| 1.3.0 | 12/11/2026 | Beta | Iconos en `data.startIcon` y `data.endIcon` |
| 0.5.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
