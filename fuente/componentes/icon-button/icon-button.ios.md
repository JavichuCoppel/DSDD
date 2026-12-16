---
# BORRADOR (14/11/2026). Lo propio de iOS; el contrato común está en icon-button.contrato.json y la guía en icon-button.guia.md.
component: icon-button
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: UIButton con UIButton.Configuration (iOS 15 o superior), solo con imagen
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Button con una Image y un ButtonStyle propio del DS; Toggle con estilo de botón para alternar
---

# IconButton · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.label` | `accessibilityLabel` | `.accessibilityLabel` |
| `data.icon` | `configuration.image` | `Image` de la etiqueta del `Button` |
| `data.selectedIcon` | `configuration.image` mientras `isSelected` es `true` (en el `configurationUpdateHandler`) | `Image` de la etiqueta del `Toggle` cuando `isOn` es `true` |
| `bindings.selected` | `isSelected`, con `changesSelectionAsPrimaryAction = true` | `isOn` del `Toggle` (un `Binding<Bool>`) |
| `config.variant` | Una subclase del DS que traduce variante y tamaño a la configuración | Un estilo por variante y tamaño |
| `config.size` | La subclase del DS lo traduce a la configuración | Parámetro del estilo |
| `config.toggleable` | `changesSelectionAsPrimaryAction = true` | `Toggle` con `.toggleStyle(.button)` en vez de `Button` |
| `state.loading` | `configuration.showsActivityIndicator` | Parámetro `loading` del estilo, con `ProgressView` en el lugar del icono |
| `state.disabled` | `isEnabled = false` | Se hereda del entorno de la vista (`.disabled`) |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |
| `events.onPress` | Acción del botón (`addAction`) | El cierre `action` del `Button` |
| `events.onSelectedChange` | Acción del botón, que lee `isSelected` | `onChange(of:)` del valor del `Toggle`, por confirmar |

## Variantes

| Variante | UIKit | SwiftUI |
|---|---|---|
| `primary` | Configuración rellena, con los colores `icon-button.primary.*` | Estilo relleno, con los colores `icon-button.primary.*` |
| `secondary` | Configuración con borde, borde e icono `icon-button.secondary.*` | Estilo con borde, borde e icono `icon-button.secondary.*` |
| `secondary-neutral` | Configuración con borde, borde e icono `icon-button.secondary-neutral.*` | Estilo con borde, borde e icono `icon-button.secondary-neutral.*` |
| `tertiary-neutral` | Configuración sin fondo: icono `icon-button.tertiary-neutral.*` y sombreado al pulsar | Estilo sin fondo: icono `icon-button.tertiary-neutral.*` y sombreado al pulsar |
| `tertiary-inverse` | Configuración sin fondo: icono `icon-button.tertiary-inverse.*` y sombreado al pulsar | Estilo sin fondo: icono `icon-button.tertiary-inverse.*` y sombreado al pulsar |
| `danger` | Configuración rellena, con los colores `icon-button.danger.*` | Estilo relleno, con los colores `icon-button.danger.*` |
| `elevated` | Configuración rellena de superficie y la sombra `icon-button.elevated.shadow` en la capa, sin borde | Estilo de superficie con `.shadow` desde `icon-button.elevated.shadow` |

## Estados

| Estado | Cómo se ve |
|---|---|
| Por defecto | Fondo, borde e icono de la variante |
| Pulsado | UIKit: estado «resaltado» (highlighted), color active de la variante. SwiftUI: el estilo recibe si el botón está pulsado. El color de pulsado del DS sustituye al atenuado de iOS |
| Foco | Solo con teclado físico en iPad: anillo con el token `focus-ring` de la variante |
| Hover | Con puntero en iPad: color hover de la variante |
| Activado | Con `toggleable`: el icono pasa a `data.selectedIcon`. VoiceOver dice «seleccionado» |
| Deshabilitado | Colores disabled de la variante; no recibe toques |
| Cargando | El indicador de actividad en el lugar del icono, botón no pulsable y colores de reposo de la variante |

## Área táctil y texto

- **Área táctil:** 44 × 44 pt. `sm` y `md` se ven más pequeños y amplían el área de toque sin crecer; `lg` ya la cubre.
- Dos IconButton vecinos se separan lo bastante para que sus áreas no se pisen.
- El icono no escala con Tipo dinámico: crece con `size`. Con los tamaños de accesibilidad, el Visor de contenido grande enseña `data.label` al mantenerlo pulsado (`showsLargeContentViewer`).

## Reglas de la plataforma

- Los colores salen de un catálogo de colores con el nombre del token.
- Círculo en los tres tamaños: token `icon-button.radius`. El lado, `icon-button.size.<talla>.height`, y el icono, `icon-button.size.<talla>.icon-size`.
- Los iconos son los de la biblioteca del DSDD, no SF Symbols.

## Accesibilidad

- **Nivel WCAG:** AA · **Lector de pantalla:** VoiceOver

**Interacción**

- Con VoiceOver: deslizar para llegar al botón y doble toque para activarlo.
- Con teclado en iPad (Acceso total con teclado): Tab hasta el botón y Espacio para activarlo.
- Accesible con Control por botón.

**Lector de pantalla**

- VoiceOver anuncia `data.label` y «botón» (rasgo de botón). Sin `accessibilityLabel`, lee el nombre del fichero de la imagen: es obligatorio.
- Con `toggleable`, añade el rasgo «seleccionado» cuando está activado; el nombre no cambia.
- Deshabilitado se anuncia como «atenuado»: explicar por qué cerca del botón.
- Al pasar a cargando, anunciar el cambio; no basta con el indicador visual.

**Propiedades de accesibilidad**

- Etiqueta de accesibilidad (obligatoria).
- Rasgo de seleccionado (solo con `toggleable`).
- Valor o pista de accesibilidad (cargando).

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`icon-button.tertiary-neutral.bg.active` → `Color("icon-button.tertiary-neutral.bg.active")`). Cada ficha enseña solo los de su tecnología.

### UIKit · Uso

```swift
let cerrar = DSIconButton(variant: .tertiaryNeutral, size: .md, image: UIImage(named: "close"))
cerrar.accessibilityLabel = "Cerrar"
cerrar.addAction(UIAction { _ in cerrarModal() }, for: .touchUpInside)

// Favorito: alterna isSelected al pulsarlo y cambia de icono
let favorito = DSIconButton(variant: .elevated, size: .sm, image: UIImage(named: "heart"), selectedImage: UIImage(named: "heart-filled"))
favorito.changesSelectionAsPrimaryAction = true
favorito.accessibilityLabel = "Agregar a favoritos"
favorito.addAction(UIAction { accion in guardarFavorito((accion.sender as? UIButton)?.isSelected ?? false) }, for: .primaryActionTriggered)
```

### UIKit · Componente

```swift
final class DSIconButton: UIButton {
    init(variant: Variant, size: Size, image: UIImage?, selectedImage: UIImage? = nil) {
        super.init(frame: .zero)
        var config = UIButton.Configuration.filled()
        config.cornerStyle = .capsule                                   // icon-button.radius
        config.image = image
        configuration = config
        widthAnchor.constraint(equalToConstant: size.height).isActive = true
        heightAnchor.constraint(equalToConstant: size.height).isActive = true
        focusEffect = UIFocusHaloEffect()                               // icon-button.focus-ring.*
        showsLargeContentViewer = true
        configurationUpdateHandler = { boton in
            let cargando = boton.configuration?.showsActivityIndicator == true
            let estado: Estado = cargando ? .default : !boton.isEnabled ? .disabled : boton.isHighlighted ? .active : boton.isHovered ? .hover : .default
            boton.configuration?.image = boton.isSelected ? (selectedImage ?? image) : image
            boton.configuration?.baseBackgroundColor = variant.bg(estado)
            boton.configuration?.baseForegroundColor = variant.icon(estado)
            boton.configuration?.background.strokeColor = variant.border(estado)
        }
    }
    // El área de 44: el toque cuenta fuera del círculo cuando el tamaño es menor
    override func point(inside punto: CGPoint, with evento: UIEvent?) -> Bool {
        bounds.insetBy(dx: min(0, (bounds.width - 44) / 2), dy: min(0, (bounds.height - 44) / 2)).contains(punto)
    }
    required init?(coder: NSCoder) { fatalError("init(coder:) no se usa") }
}
```

### SwiftUI · Uso

```swift
Button { cerrar() } label: { Image("close") }
    .buttonStyle(DSIconButtonStyle(variant: .tertiaryNeutral, size: .md))
    .accessibilityLabel("Cerrar")

Toggle(isOn: $favorito) {
    Image(favorito ? "heart-filled" : "heart")
}
.toggleStyle(.button)
.buttonStyle(DSIconButtonStyle(variant: .elevated, size: .sm))
.accessibilityLabel("Agregar a favoritos")
```

### SwiftUI · Estilo

```swift
struct DSIconButtonStyle: ButtonStyle {
    let variant: Variant
    let size: Size
    var loading = false

    func makeBody(configuration: Configuration) -> some View {
        Cuerpo(configuration: configuration, variant: variant, size: size, loading: loading)
    }

    private struct Cuerpo: View {
        let configuration: ButtonStyleConfiguration
        let variant: Variant
        let size: Size
        let loading: Bool
        @Environment(\.isEnabled) private var activo
        @State private var sobre = false

        var body: some View {
            let estado: Estado = loading ? .default : !activo ? .disabled : configuration.isPressed ? .active : sobre ? .hover : .default
            Group { if loading { ProgressView() } else { configuration.label.frame(width: size.iconSize, height: size.iconSize) } }
                .foregroundStyle(variant.icon(estado))
                .frame(width: size.height, height: size.height)
                .background(Circle().fill(variant.bg(estado)))
                .overlay(Circle().strokeBorder(variant.border(estado), lineWidth: 1))
                .frame(minWidth: 44, minHeight: 44)                      // el área de toque
                .contentShape(Rectangle())
                .onHover { sobre = $0 }
        }
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el IconButton y el ToggleIcon de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
