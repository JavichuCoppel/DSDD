---
# BORRADOR (14/11/2026). Lo propio de iOS; el contrato común está en tag.contrato.json y la guía en tag.guia.md.
component: tag
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.2.0
    updated: 15/11/2026
    base: UIControl propio, con la píldora dibujada con CAShapeLayer y un UIStackView dentro
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.2.0
    updated: 15/11/2026
    base: Button con un ButtonStyle propio del DS y una Capsule de fondo
---

# Tag · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.icon` | Propiedad `icon: UIImage?` | Parámetro `icon: Image?` |
| `data.swatch` | Propiedad `swatch: UIColor?` | Parámetro `swatch: Color?` |
| `data.swatchImage` | Propiedad `swatchImage: URL?`, en un `UIImageView` redondo con `.scaleAspectFill` | Parámetro `swatchImage: URL?`, con `AsyncImage` recortada en `Circle` |
| `data.label` | Propiedad `label` | Parámetro `label` |
| `data.count` | Propiedad `count: Int?` | Parámetro `count: Int?` |
| `bindings.selected` | `isSelected`, con `sendActions(for: .valueChanged)` | `isSelected: Binding<Bool>` |
| `config.size` | Propiedad `size`; las apps usan `.md` | Parámetro `size`; las apps usan `.md` |
| `config.removable` | Propiedad `isRemovable` | Parámetro `removable` |
| `state.disabled` | `isEnabled = false` (UIKit lo invierte) | `.disabled(true)` |
| `accessibility.label` | `accessibilityLabel` | `.accessibilityLabel` |
| `accessibility.removeLabel` | Propiedad `removeLabel`, prefijo del `accessibilityLabel` con `isRemovable` | Parámetro `removeLabel`, prefijo de `.accessibilityLabel` con `removable` |
| `events.onSelectedChange` | `addTarget(_:action:for: .valueChanged)` | El `Binding` de `isSelected`, o `.onChange(of:)` |
| `events.onRemove` | `addTarget(_:action:for: .primaryActionTriggered)` con `isRemovable` | Parámetro `onRemove: () -> Void` |

## Área táctil y texto

- **Área táctil:** el Tag entero, con 44 × 44 pt como mínimo. La píldora no crece: crece su área, centrada en ella (`contentShape` en SwiftUI y `point(inside:with:)` en UIKit).
- La X de un Tag con `removable` no tiene área propia: es una imagen dentro del control.
- Varios Tags en filas, separados `tag.group-gap` en las dos direcciones: con `md`, el área que sobresale de cada píldora cabe en esa separación y las de dos filas no se pisan.
- **Texto escalable:** Tipo dinámico, la etiqueta y el contador escalan con el ajuste del sistema y la píldora crece con ellos.

## Reglas de la plataforma

- Los colores salen de los tokens `tag.*`, como colores dinámicos que cambian con el tema: nunca un color suelto. El color de `data.swatch` y la imagen de `data.swatchImage` son lo único que llega como dato.
- Mientras la imagen carga, o si falla, el círculo se queda con `tag.swatch.placeholder` (las fases `.empty` y `.failure` de `AsyncImage`).
- Deshabilitado, las dos muestras llevan la opacidad `tag.swatch.disabled-opacity`.
- La marca es el icono `check` de la biblioteca del DSDD, no un símbolo de SF Symbols.
- Con «Reducir movimiento», el paso de contorno a relleno es inmediato.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** botón (`.isButton`); en un Tag que se marca, con el rasgo `.isSelected` cuando está marcado (por confirmar con Desarrollo)

**VoiceOver**

- Un Tag que se marca lee la etiqueta y el contador, el rol y su estado: «Color Café (19), seleccionado, botón. Toca dos veces para deseleccionar».
- Uno que se quita lee su `accessibilityLabel`, con el prefijo de `accessibility.removeLabel`: «Quitar Plateado, botón».
- La marca, el icono, las dos muestras y la X están ocultos para VoiceOver (`accessibilityHidden`): la etiqueta ya lo dice. La imagen no lleva `accessibilityLabel`.
- Con teclado externo, Espacio marca o quita, y Tab pasa de un Tag al siguiente.

## Código

> **Ejemplos de referencia, sin compilar.**

### UIKit · Básico

```
let negro = DSTag()
negro.label = "Negro"
negro.count = 35
negro.swatch = colorDelCatalogo
negro.size = .md
negro.accessibilityIdentifier = "filter-color-black"
negro.addTarget(self, action: #selector(colorCambiado), for: .valueChanged)
```

### SwiftUI · Básico

```
@State private var negro = false

DSTag("Negro", swatch: colorDelCatalogo, count: 35, isSelected: $negro)
    .accessibilityIdentifier("filter-color-black")

DSTag("Últimos 30 días", removable: true) { quitar(.periodo) }
```

### SwiftUI · Componente

```
struct DSTag: View {
    let label: String
    var icon: Image? = nil
    var swatch: Color? = nil
    var swatchImage: URL? = nil
    var count: Int? = nil
    @Binding var isSelected: Bool
    var size: DSTagSize = .md
    var removable = false
    var removeLabel = "Quitar"
    var onRemove: () -> Void = {}
    @Environment(\.isEnabled) private var isEnabled

    var body: some View {
        Button { removable ? onRemove() : isSelected.toggle() } label: {
            HStack(spacing: size.gap) {
                // La marca va delante y la muestra se queda: es lo que identifica la opción
                if isSelected && !removable { DSIcon.check.accessibilityHidden(true) }
                if let swatch { muestra(Circle().fill(swatch)) }
                else if let swatchImage {
                    muestra(AsyncImage(url: swatchImage) { fase in
                        if let imagen = fase.image { imagen.resizable().scaledToFill() } else { DsTokens.tagSwatchPlaceholder }
                    })
                }
                else if let icon, !(isSelected && !removable) { icon.accessibilityHidden(true) }
                Text(count.map { "\(label) (\($0))" } ?? label)
                if removable { DSIcon.close.accessibilityHidden(true) }
            }
        }
        .buttonStyle(DSTagStyle(selected: isSelected && !removable, size: size))
        .accessibilityLabel(removable ? "\(removeLabel) \(label)" : label)
        .accessibilityAddTraits(isSelected && !removable ? .isSelected : [])
    }

    private func muestra(_ relleno: some View) -> some View {
        relleno.frame(width: size.iconSize, height: size.iconSize).clipShape(Circle())
            .overlay(Circle().stroke(DsTokens.tagSwatchBorder, lineWidth: DsTokens.tagBorderWidth))
            .opacity(isEnabled ? 1 : DsTokens.tagSwatchDisabledOpacity)
            .accessibilityHidden(true)
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta desde el Chip de producción, con la API del contrato |
| 0.2.0 | 15/11/2026 | Beta | La muestra admite también una imagen (`data.swatchImage`), decorativa, con su relleno de espera; las dos muestras se atenúan deshabilitadas |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.1 | 13/12/2026 | Beta | El SegmentedButton en la frontera de la Definición de la guía, contrato 0.3.3 (CDS-T126). Sin cambios en esta plataforma |
