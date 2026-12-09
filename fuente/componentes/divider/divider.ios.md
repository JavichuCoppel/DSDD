---
# BORRADOR (14/11/2026). Lo propio de iOS; el contrato común está en divider.contrato.json y la guía en divider.guia.md.
component: divider
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: UIView propia del DS con restricciones de Auto Layout
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Vista propia del DS con un Rectangle, en lugar de Divider
---

# Divider · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `config.variant` | Propiedad `variant` de `DSDividerView`, que pone su `backgroundColor` | Parámetro `variant` de `DSDivider`, que rellena el `Rectangle` |
| `config.orientation` | Propiedad `orientation`: restricción de alto en horizontal, o de ancho en vertical, igual a `divider.border-width` | Parámetro `orientation`: `frame(height:)` en horizontal o `frame(width:)` en vertical, con `divider.border-width` |
| `config.inset` | Propiedad `inset`: constantes de las restricciones de los extremos con `divider.inset` | Parámetro `inset`: `.padding(.leading)` y `.padding(.trailing)` en horizontal, o `.padding(.top)` y `.padding(.bottom)` en vertical, con `divider.inset` |

## Solo en esta plataforma

- No se usa el `Divider` de SwiftUI: su grosor y su color los decide el sistema, y su dirección, la pila donde está. `DSDivider` los fija con los tokens y declara su orientación.

## Reglas de la plataforma

- El color, el grosor y el margen salen de los tokens `divider.*`; nunca un color suelto en el componente.
- En horizontal ocupa el ancho de su contenedor; en vertical, el alto de la fila.
- `.leading` y `.trailing` siguen la dirección del idioma: en uno que se lee de derecha a izquierda, `start` queda a la derecha.
- No lleva margen exterior: lo pone la pila donde va, con su `spacing`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** sin rol nativo.

**VoiceOver**

- VoiceOver no lo anuncia: el `Rectangle` va con `.accessibilityHidden(true)`, y la `UIView` no es elemento de accesibilidad (`isAccessibilityElement` en `false`, su valor por defecto). Es lo que ya documentaba producción.
- La separación la anuncian los encabezados de cada sección (`.accessibilityAddTraits(.isHeader)`), no el divisor.
- La línea es decorativa a efectos de WCAG 1.4.11, porque nunca es la única señal de la separación. Su contraste, medido, está en la guía.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`divider.subtle.border.default` → `Color("divider.subtle.border.default")`). Cada ficha enseña solo los de su tecnología.

### UIKit · Uso

```swift
let linea = DSDividerView(variant: .subtle, orientation: .horizontal, inset: .start)
linea.accessibilityIdentifier = "buybox-credit-divider"
pila.addArrangedSubview(linea)
```

### SwiftUI · Uso

```swift
VStack(spacing: Size.spacing16) {
    Precio()
    DSDivider()
    CompraACredito()
    DSDivider(variant: .strong)
    Beneficios()
}
```

### SwiftUI · Componente

```swift
struct DSDivider: View {
    var variant: DividerVariant = .subtle
    var orientation: DividerOrientation = .horizontal
    var inset: DividerInset = .none

    var body: some View {
        let inicio = inset == .none ? 0 : Size.divider.inset
        let fin = inset == .both ? Size.divider.inset : 0
        Group {
            if orientation == .horizontal {
                Rectangle().fill(variant.color)
                    .frame(maxWidth: .infinity, minHeight: Size.divider.borderWidth, maxHeight: Size.divider.borderWidth)
                    .padding(.leading, inicio).padding(.trailing, fin)
            } else {
                Rectangle().fill(variant.color)
                    .frame(minWidth: Size.divider.borderWidth, maxWidth: Size.divider.borderWidth, maxHeight: .infinity)
                    .padding(.top, inicio).padding(.bottom, fin)
            }
        }
        .accessibilityHidden(true)
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
