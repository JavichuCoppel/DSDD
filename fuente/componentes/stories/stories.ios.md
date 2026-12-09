---
# BORRADOR (08/12/2026, CDS-T61). Lo propio de iOS; el contrato común está en stories.contrato.json y la guía en stories.guia.md.
component: stories
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 08/12/2026
    base: UICollectionView con UICollectionViewCompositionalLayout (orthogonalScrollingBehavior .continuous) para la bandeja y un UIViewController con modalPresentationStyle .fullScreen para el visor, por confirmar con desarrollo
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 08/12/2026
    base: ScrollView horizontal con LazyHStack para la bandeja y fullScreenCover para el visor, por confirmar con desarrollo
---

# Stories · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` de `DsStoriesView` | `.accessibilityIdentifier` de `DsStories` |
| `bindings.value` | Propiedad `value` de `DsStoriesView`: con un valor, presenta `DsStoryViewerController`; vacía, lo descarta | `Binding<String>` `value`, ligado a `.fullScreenCover(item:)` |
| `accessibility.label` | `accessibilityLabel` del contenedor, con el rasgo de lista por confirmar (`accessibilityContainerType = .list`) | `.accessibilityLabel` y `.accessibilityElement(children: .contain)` |
| `events.onValueChange` | Cierre `onValueChange`: al pulsar un grupo, al pasar de grupo y con `""` al cerrar | `.onChange(of: value)` |

## Solo en esta plataforma

- **El margen de la pantalla.** El primer grupo empieza en el margen de la rejilla (`stories.screen-margin`) y los demás llegan hasta el
  borde: `contentInsets` de la sección en UIKit; `.contentMargins(.horizontal, …, for: .scrollContent)` en SwiftUI.
- **Cerrar con el gesto.** Con el visor abierto, deslizar hacia abajo lo cierra; el gesto de VoiceOver de escape (dos dedos en Z) también.

## Área táctil y texto

- Cada grupo es un StoryItem: su área táctil, la columna entera, con 44 × 44 pt como mínimo.
- Los grupos se separan por `stories.gap`: las áreas de dos vecinos no se pisan.
- La fila crece en alto con las etiquetas de dos líneas y con Dynamic Type; nunca recorta la etiqueta.

## Reglas de la plataforma

- Los colores, las medidas y el movimiento salen de los tokens `stories.*`, `story-item.*` y `story-viewer.*` exportados al tema del DS; nunca un valor suelto.
- La bandeja no lleva flechas ni indicador de desplazamiento (`showsHorizontalScrollIndicator = false`): se desplaza como una lista.
- El visor se presenta a pantalla completa, por encima de las barras; al cerrarse, el foco de VoiceOver vuelve al grupo que se veía.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** contenedor de lista (`accessibilityContainerType = .list`, por confirmar) con su nombre.

**VoiceOver**

- Lee el nombre de la bandeja al entrar y, en cada grupo, su nombre y su estado.
- El gesto de tres dedos desplaza la fila.

**Orden del foco**

- Con teclado externo o Control por botón, el foco pasa de un grupo al siguiente y la fila se desplaza hasta el que lo tiene.

## Código

> **Ejemplos de referencia, sin compilar.**

### UIKit · Uso

```
let historias = DsStoriesView()
historias.accessibilityIdentifier = "home-stories"
historias.accessibilityLabel = "Historias"
historias.items = grupos   // DsStoryItem: value, image, badge, label, viewed
historias.onValueChange = { valor in estado.grupoAbierto = valor }
```

### SwiftUI · Uso

```
DsStories(value: $grupoAbierto, label: "Historias") {
    ForEach(grupos) { g in
        DsStoryItem(value: g.id, image: g.portada, badge: g.insignia, label: g.nombre, viewed: g.visto)
    }
}
.accessibilityIdentifier("home-stories")
```

### SwiftUI · Componente

```
struct DsStories<Items: View>: View {
    @Binding var value: String
    var label: String = "Historias"
    @ViewBuilder var items: Items

    var body: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            LazyHStack(spacing: DsTheme.stories.gap) { items }
                .padding(.vertical, DsTheme.stories.paddingVertical)
        }
        .contentMargins(.horizontal, DsTheme.stories.screenMargin, for: .scrollContent)
        .accessibilityElement(children: .contain)
        .accessibilityLabel(label)
        .fullScreenCover(isPresented: Binding(get: { !value.isEmpty }, set: { if !$0 { value = "" } })) {
            // DsStoryViewer con las historias del grupo value; onNextGroup y onPreviousGroup cambian value al grupo vecino
        }
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 08/12/2026 | Beta | Primera versión, desde el `StorySet` de iOS Retail |
