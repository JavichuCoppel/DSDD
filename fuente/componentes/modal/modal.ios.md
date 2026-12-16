---
# BORRADOR (14/11/2026). Lo propio de iOS; el contrato común está en modal.contrato.json y la guía en modal.guia.md.
component: modal
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: UIViewController presentado con modalPresentationStyle .overFullScreen, con la caja y el velo del DS
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: fullScreenCover con fondo transparente y la caja del DS, o una capa encima de la vista, por confirmar
---

# Modal · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` de la caja | `.accessibilityIdentifier` de la caja |
| `data.title` | Etiqueta del título de `DSModalViewController` | Parámetro `title` de `DSModal` |
| `data.description` | Etiqueta de la descripción | Parámetro `description` |
| `bindings.open` | `present(_:animated:)` y `dismiss(animated:)` | `isPresented` de `.fullScreenCover` (un `Binding<Bool>`) |
| `config.variant` | Propiedad `variant`, que pinta el icono del tipo | Parámetro `variant` |
| `config.size` | Propiedad `size`, que limita el ancho de la caja | Parámetro `size`, con `.frame(maxWidth:)` |
| `config.dismissible` | Propiedad `dismissible`: la cruz, tocar el velo y el gesto de escape | Parámetro `dismissible`: la cruz, tocar el velo y `.accessibilityAction(.escape)` |
| `accessibility.label` | `accessibilityLabel` de la caja cuando no hay título | `.accessibilityLabel` de la caja cuando no hay título |
| `accessibility.urgent` | Sin rol propio en iOS: el título lleva el rasgo de encabezado y se lee primero, por confirmar | Sin rol propio en iOS: `.accessibilityAddTraits(.isHeader)` en el título, por confirmar |
| `accessibility.closeLabel` | `accessibilityLabel` del IconButton de cerrar | `.accessibilityLabel` del IconButton de cerrar |
| `events.onClose` | Cierre que `DSModalViewController` llama al cerrarse sin acción | `onDismiss` de `.fullScreenCover` |

## Variantes

| Variante | UIKit | SwiftUI |
|---|---|---|
| `default` | Caja con `modal.default.*`, sin icono | Caja con `modal.default.*`, sin icono |
| `info` · `success` · `warning` · `error` | Caja con `modal.<variante>.*` y el icono del tipo delante del título | Caja con `modal.<variante>.*` y el icono del tipo delante del título |

## Área táctil y texto

- Cerrar es un IconButton `md`: se ve más pequeño y su área de toque, 44 × 44 pt, la amplía sin crecer.
- Los Button de las acciones tienen su propia área, la del Button.
- El texto escala con Tipo dinámico; la caja crece en alto y solo el contenido se desplaza.

## Reglas de la plataforma

- Los colores, el radio y la sombra salen de un catálogo de colores y de tokens con el nombre del token; el velo, de `modal.scrim.bg`.
- La caja ocupa el ancho de la pantalla menos `modal.margin` a cada lado, hasta `modal.size.<talla>.max-width`.
- No es una `UIAlertController` ni un `.alert` de SwiftUI: esos no admiten contenido propio ni los tokens del DS. Tampoco un `.sheet`, que en el iPhone sube desde abajo: eso es el BottomSheet.
- Las acciones van apiladas, a todo el ancho y con el `primary` arriba, salvo que dos quepan en fila en un iPad.
- Con «Reducir movimiento», la caja aparece con un fundido, sin desplazarse.

## Accesibilidad

- **Nivel WCAG:** AA · **Lector de pantalla:** VoiceOver

**Interacción**

- Al abrirse, VoiceOver pone el foco en el título y no sale de la caja: `accessibilityViewIsModal`.
- Deslizar recorre título, descripción, contenido, acciones y cerrar; doble toque activa.
- El gesto de escape (la Z con dos dedos) cierra con `config.dismissible`. Con teclado en iPad, Escape hace lo mismo.

**Lector de pantalla**

- Se anuncia la apertura con `UIAccessibility.post(notification: .screenChanged, argument: título)`, y el cierre devuelve el foco al elemento que lo abrió.
- El título lleva el rasgo de encabezado.
- El icono del tipo es decorativo: el título ya lo dice.
- Cerrar se anuncia con `accessibility.closeLabel` y «botón».

**Propiedades de accesibilidad**

- Vista modal (`accessibilityViewIsModal`).
- Rasgo de encabezado en el título.
- Acción de escape.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`modal.scrim.bg.default` → `Color("modal.scrim.bg.default")`). Cada ficha enseña solo los de su tecnología.

### UIKit · Uso

```swift
let modal = DSModalViewController(title: "¿Quieres eliminar este producto?", description: "Se quitará de tu carrito.", size: .sm)
modal.addAction(DSButton(variant: .danger, size: .md, title: "Sí, eliminar")) { eliminar() }
modal.addAction(DSButton(variant: .secondary, size: .md, title: "Cancelar")) { modal.dismiss(animated: true) }
present(modal, animated: true)
```

### UIKit · Componente

```swift
final class DSModalViewController: UIViewController {
    var dismissible = true
    var onClose: (() -> Void)?

    init(title: String?, description: String?, variant: Variant = .default, size: Size = .md) {
        super.init(nibName: nil, bundle: nil)
        modalPresentationStyle = .overFullScreen                         // el velo es del DS, no del sistema
        modalTransitionStyle = .crossDissolve
        // caja con modal.<variante>.bg, modal.<variante>.border, modal.radius, modal.padding y modal.shadow; velo con modal.scrim.bg
    }
    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        caja.accessibilityViewIsModal = true
        UIAccessibility.post(notification: .screenChanged, argument: etiquetaTitulo)
    }
    // El gesto de escape de VoiceOver y Escape en el teclado
    override func accessibilityPerformEscape() -> Bool {
        guard dismissible else { return false }
        cerrar(); return true
    }
    @objc private func cerrar() { dismiss(animated: true) { [onClose] in onClose?() } }
    required init?(coder: NSCoder) { fatalError("init(coder:) no se usa") }
}
```

### SwiftUI · Uso

```swift
.fullScreenCover(isPresented: $abierto) {
    DSModal(title: "¿Quieres eliminar este producto?", description: "Se quitará de tu carrito.", size: .sm, onClose: { abierto = false }) {
        Button("Sí, eliminar") { eliminar() }.buttonStyle(DSButtonStyle(variant: .danger, size: .md))
        Button("Cancelar") { abierto = false }.buttonStyle(DSButtonStyle(variant: .secondary, size: .md))
    }
    .presentationBackground(.clear)                                     // el velo lo pinta DSModal
}
```

### SwiftUI · Componente

```swift
struct DSModal<Acciones: View>: View {
    let title: String?
    let description: String?
    var variant: Variant = .default
    var size: Size = .md
    var dismissible = true
    var closeLabel = "Cerrar"
    let onClose: () -> Void
    @ViewBuilder let actions: () -> Acciones

    var body: some View {
        ZStack {
            Color("modal.scrim.bg.default").ignoresSafeArea()
                .onTapGesture { if dismissible { onClose() } }
                .accessibilityHidden(true)
            VStack(alignment: .leading, spacing: Tokens.modalGap) {
                Cabecera(title: title, variant: variant, dismissible: dismissible, closeLabel: closeLabel, onClose: onClose)
                ScrollView { if let description { Text(description).font(DSFont.bodyMd).foregroundStyle(Color("modal.description.text.default")) } }
                VStack(spacing: Tokens.modalActionsGap) { actions() }
            }
            .padding(Tokens.modalPadding)
            .frame(maxWidth: size.maxWidth)
            .background(RoundedRectangle(cornerRadius: Tokens.modalRadius).fill(variant.bg).shadow(Tokens.modalShadow))
            .overlay(RoundedRectangle(cornerRadius: Tokens.modalRadius).stroke(variant.border, lineWidth: Tokens.modalBorderWidth))
            .padding(Tokens.modalMargin)
            .accessibilityAddTraits(.isModal)
            .accessibilityAction(.escape) { if dismissible { onClose() } }
        }
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el Modal y el Alert iOS de producción |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.6.0 | 16/12/2026 | Beta | La descripción, en su token `modal.description.text`, más clara que el título (CDS-T76) |
