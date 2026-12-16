---
# BORRADOR (16/11/2026). Lo propio de iOS; el contrato común está en bottom-sheet.contrato.json y la guía en bottom-sheet.guia.md.
component: bottom-sheet
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 16/11/2026
    base: UISheetPresentationController con una altura propia, y la cabecera y las acciones del DS
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 16/11/2026
    base: .sheet con .presentationDetents de una altura propia, y la cabecera y las acciones del DS
---

# BottomSheet · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` de la vista de la hoja | `.accessibilityIdentifier` del contenido de la hoja |
| `data.title` | Etiqueta del título de `DSBottomSheetViewController` | Parámetro `title` de `DSBottomSheet` |
| `bindings.open` | `present(_:animated:)` y `dismiss(animated:)` | `isPresented` de `.sheet` (un `Binding<Bool>`) |
| `config.dismissible` | `isModalInPresentation` (al revés), `prefersGrabberVisible` y la cruz | `.interactiveDismissDisabled` (al revés), `.presentationDragIndicator` y la cruz |
| `accessibility.label` | `accessibilityLabel` de la hoja cuando no hay título | `.accessibilityLabel` de la hoja cuando no hay título |
| `accessibility.closeLabel` | `accessibilityLabel` del IconButton de cerrar | `.accessibilityLabel` del IconButton de cerrar |
| `events.onClose` | `presentationControllerDidDismiss` del delegado y la cruz | `onDismiss` de `.sheet` |

## Solo en esta plataforma

- **El velo y el asa los pinta el sistema.** iOS no deja elegir el color del atenuado de una hoja ni el de su indicador de arrastre: `bottom-sheet.scrim.*` y `bottom-sheet.handle.*` no se aplican en iOS, y la hoja se ve como las del sistema en ese punto. La norma lo admite: lo que pinta el sistema operativo cambia por plataforma. Una presentación propia que los pintara con los tokens perdería el gesto y la accesibilidad de la hoja del sistema, así que no se hace.
- **Una sola altura**, ajustada al contenido: UIKit, un `UISheetPresentationController.Detent.custom` que devuelve el alto del contenido con su tope; SwiftUI, `.presentationDetents([.height(alto)])` con el alto medido del contenido, por confirmar. Con contenido más alto que la pantalla, el tope deja `bottom-sheet.top-margin` libre arriba.
- **El radio** se aplica con `preferredCornerRadius` (UIKit) y `.presentationCornerRadius` (SwiftUI), y el fondo, con `.presentationBackground`.

## Área táctil y texto

- Cerrar es un IconButton `md`: se ve más pequeño y su área de toque, 44 × 44 pt, la amplía sin crecer.
- Los Button de las acciones tienen su propia área, la del Button `lg`.
- El asa la pinta el sistema y no tiene área propia: la hoja se arrastra desde cualquier punto que no se desplace.
- El texto escala con Tipo dinámico; la hoja crece en alto hasta su tope y entonces solo se desplaza el contenido.

## Reglas de la plataforma

- Los colores, el radio, el borde y la sombra salen de un catálogo de colores y de tokens con el nombre del token.
- No es un `UIAlertController` ni un `.confirmationDialog`: no admiten contenido propio ni los tokens del DS.
- Las acciones van apiladas, a todo el ancho y con el `primary` arriba, encima de la zona segura de abajo.
- `config.dismissible` en `false` impide el arrastre y el gesto de escape: `isModalInPresentation = true` o `.interactiveDismissDisabled()`, y sin indicador de arrastre.
- Con «Reducir movimiento», el sistema presenta la hoja con un fundido.

## Accesibilidad

- **Nivel WCAG:** AA · **Lector de pantalla:** VoiceOver

**Interacción**

- Al abrirse, VoiceOver pone el foco en el título; lo de detrás no se alcanza (`accessibilityViewIsModal` en UIKit; en SwiftUI, la hoja del sistema ya lo hace).
- Deslizar recorre título, cerrar, contenido y acciones; doble toque activa.
- El gesto de escape de VoiceOver (dos dedos en Z) cierra con `config.dismissible`.
- Cerrar con un toque hace lo mismo que arrastrar la hoja hacia abajo (WCAG 2.5.7).

**Lector de pantalla**

- El título lleva el rasgo de encabezado (`.isHeader`) y es el nombre de la hoja.
- El indicador de arrastre lo pinta y lo anuncia el sistema; con una sola altura, VoiceOver no ofrece cambiar de alto, por confirmar.
- Al cerrarse, el foco vuelve al elemento que la abrió.
- Cerrar se anuncia con `accessibility.closeLabel` y «botón».

**Propiedades de accesibilidad**

- Rasgo de encabezado del título.
- Etiqueta accesible de cerrar.

## Código

> **Ejemplos de referencia, sin compilar.** Los colores salen del catálogo con el nombre del token
> (`bottom-sheet.bg.default` → `Color("bottom-sheet.bg.default")`). Cada ficha enseña solo los de su tecnología.

### UIKit · Uso

```swift
let hoja = DSBottomSheetViewController(title: "Filtrar", contenido: FiltrosPlpView())
hoja.acciones(primaria: "Ver resultados", secundaria: "Cancelar")
hoja.alPulsarPrimaria = { [weak self] in self?.aplicarFiltros() }
hoja.view.accessibilityIdentifier = "plp-filters-sheet"
present(hoja, animated: true)
```

### UIKit · Hoja

```swift
final class DSBottomSheetViewController: UIViewController {
    var dismissible = true
    override func viewDidLoad() {
        super.viewDidLoad()
        view.accessibilityViewIsModal = true
        guard let hoja = sheetPresentationController else { return }
        hoja.detents = [.custom(identifier: .init("contenido")) { [weak self] contexto in
            min(self?.altoDelContenido ?? 0, contexto.maximumDetentValue - DsTokens.bottomSheetTopMargin)   // una sola altura, con su tope
        }]
        hoja.prefersGrabberVisible = dismissible
        hoja.preferredCornerRadius = DsTokens.bottomSheetRadius
        isModalInPresentation = !dismissible
    }
}
```

### SwiftUI · Uso

```swift
.sheet(isPresented: $abierta) {
    DSBottomSheet(title: "Filtrar", onClose: { abierta = false }) {
        FiltrosPlp()
    } actions: {
        DSButton("Ver resultados", size: .lg) { aplicarFiltros() }
        DSButton("Cancelar", variant: .secondary, size: .lg) { abierta = false }
    }
}
```

### SwiftUI · Componente

```swift
struct DSBottomSheet<Contenido: View, Acciones: View>: View {
    let title: String?
    var dismissible = true
    var closeLabel = "Cerrar"
    let onClose: () -> Void
    @ViewBuilder let contenido: Contenido
    @ViewBuilder let actions: Acciones
    @State private var altoContenido: CGFloat = 0
    @State private var altoResto: CGFloat = 0                                  // cabecera, acciones, rellenos y separaciones, medidos igual (se omite)

    var body: some View {
        VStack(spacing: DsTokens.bottomSheetGap) {
            Cabecera(title: title, dismissible: dismissible, closeLabel: closeLabel, onClose: onClose)   // título .isHeader y DSIconButton tertiary-neutral md
            ScrollView {
                // Se mide DENTRO del ScrollView: el ScrollView ocupa todo el alto que se le ofrece y medido desde fuera daría siempre el máximo
                contenido.onGeometryChange(for: CGFloat.self) { $0.size.height } action: { altoContenido = $0 }
            }
            VStack(spacing: DsTokens.bottomSheetActionsGap) { actions }
        }
        .padding(.horizontal, DsTokens.bottomSheetPaddingHorizontal)
        .padding(.top, dismissible ? 0 : DsTokens.bottomSheetPaddingTopWithoutHandle)
        .padding(.bottom, DsTokens.bottomSheetPaddingBottom)
        // Una sola altura, la del contenido más el resto; mientras no hay medida, .large para no abrirse a altura cero. Por confirmar
        .presentationDetents(altoContenido > 0 ? [.height(altoContenido + altoResto)] : [.large])
        .presentationDragIndicator(dismissible ? .visible : .hidden)
        .presentationCornerRadius(DsTokens.bottomSheetRadius)
        .presentationBackground(Color("bottom-sheet.bg.default"))
        .interactiveDismissDisabled(!dismissible)
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 16/11/2026 | Beta | Primera versión, desde el BottomSheet de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 09/12/2026 | Beta | Nombres de token del código de ejemplo, los que genera `herramientas/tokens` (CDS-T116, F3) |
| 0.4.0 | 16/12/2026 | Beta | Sin asa, el relleno de arriba es `bottom-sheet.padding-top-without-handle` (CDS-T76) |
