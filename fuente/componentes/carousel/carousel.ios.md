---
# BORRADOR (28/11/2026, CDS-T60). Lo propio de iOS; el contrato común está en carousel.contrato.json y la guía en carousel.guia.md.
component: carousel
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.1
    updated: 28/11/2026
    base: UICollectionView con UICollectionViewCompositionalLayout (orthogonalScrollingBehavior) en las dos variantes, con el indicador y las flechas del DS; UIPageViewController en single, por confirmar con desarrollo
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.1
    updated: 28/11/2026
    base: ScrollView horizontal con scrollTargetBehavior (.paging en single, .viewAligned en multiple) y scrollPosition, con el indicador y las flechas del DS; TabView con .tabViewStyle(.page) en single, por confirmar con desarrollo
---

# Carousel · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` de `DsCarouselView` | `.accessibilityIdentifier` de `DsCarousel` |
| `data.title` | `UILabel` del título, con el rasgo `.header` | Parámetro `title`, un `Text` con `.accessibilityAddTraits(.isHeader)` |
| `data.seeAllLabel` | Título del `DsLink` de la fila del título | Parámetro `seeAllLabel` |
| `bindings.page` | Página visible de la sección ortogonal (`visibleItemsInvalidationHandler`); `DsCarouselView` cuenta desde 1 | `Binding<Int>` `page`, ligado a `.scrollPosition(id:)` |
| `bindings.paused` | Propiedad `isPaused` de `DsCarouselView` | `Binding<Bool>` `paused` |
| `config.variant` | Grupo de una diapositiva con `.groupPagingCentered` en `single`; grupo de ancho estimado con `.groupPaging` en `multiple` | `.scrollTargetBehavior(.paging)` en `single`; `.scrollTargetBehavior(.viewAligned)` en `multiple` |
| `config.autoplay` | `autoplay` de `DsCarouselView`: un `Timer` que desplaza a la página siguiente | `autoplay`: una `Task` con `Task.sleep` |
| `config.interval` | `interval`, en milisegundos | `interval`, en milisegundos |
| `config.showArrows` | `showsArrows` de `DsCarouselView` | `showArrows` |
| `accessibility.label` | `accessibilityLabel` del contenedor cuando no hay título | `.accessibilityLabel` cuando no hay título |
| `accessibility.previousLabel` | `accessibilityLabel` del IconButton anterior | `label` del `DsIconButton` anterior |
| `accessibility.nextLabel` | `accessibilityLabel` del IconButton siguiente | `label` del `DsIconButton` siguiente |
| `accessibility.pauseLabel` | `accessibilityLabel` del IconButton de pausa mientras avanza | `label` del `DsIconButton` de pausa mientras avanza |
| `accessibility.resumeLabel` | `accessibilityLabel` del mismo IconButton cuando está detenido, sin el rasgo `.selected` | `label` del mismo `DsIconButton` cuando está detenido |
| `events.onPageChange` | Cierre `onPageChange` con la página nueva | `.onChange(of: page)` |
| `events.onPausedChange` | Cierre `onPausedChange` | `.onChange(of: paused)` |
| `events.onSeeAll` | Cierre `onSeeAll` | Cierre `onSeeAll` |

## Solo en esta plataforma

- **El margen de la pantalla.** La primera diapositiva empieza en el margen de lectura (`readableContentGuide` o el margen de la rejilla) y
  las demás llegan hasta el borde (al final, la última acaba en el margen derecho, alineada con «Ver todo»; el margen es
  `carousel.screen-margin`): `contentInsets` de la sección en UIKit; `.contentMargins(.horizontal, …, for: .scrollContent)` en SwiftUI.
- **El indicador no es `UIPageControl`.** El de iOS no hace la píldora ancha de la página actual sin imágenes propias, ni la mide con los
  tokens: el DS lo dibuja con `carousel.page-indicator.*`. Si desarrollo prefiere `UIPageControl`, con `preferredCurrentPageIndicatorImage`
  (iOS 16), por confirmar.
- **`multiple` sin flechas.** Con `showArrows` en `false`, la fila se desplaza como una lista, y VoiceOver la recorre con el gesto de tres
  dedos. En `single` no se apagan.

## Variantes

| Variante | UIKit | SwiftUI |
|---|---|---|
| `single` | Un grupo del ancho de la sección menos `carousel.peek` por debajo de `breakpoint.md`, `.groupPagingCentered` e `interGroupSpacing` de `carousel.gap`; da la vuelta, por confirmar cómo | `LazyHStack` con `.containerRelativeFrame(.horizontal)` y `.scrollTargetBehavior(.paging)`; da la vuelta al llegar al final, por confirmar cómo |
| `multiple` | Grupo de ancho estimado, `.groupPaging` | `LazyHStack(spacing:)` de `carousel.gap`, `.scrollTargetLayout()` y `.scrollTargetBehavior(.viewAligned)` |

## Área táctil y texto

- Las flechas son IconButton `md`: su área táctil, 44 × 44 pt, la amplía sin crecer.
- La pausa es un IconButton `sm`: su área táctil, 44 × 44 pt.
- «Ver todo» es un Link: su área táctil, 44 pt de alto como mínimo.
- Las flechas van encima de las diapositivas, separadas de su borde por `carousel.arrow-inset`; el contenido de la diapositiva no pone nada pulsable en esa franja, para que las áreas no se pisen.
- Los puntos del indicador no se pulsan y no tienen área.
- El título escala con Tipo dinámico y pasa a la línea siguiente si no cabe.

## Reglas de la plataforma

- Los colores, las medidas y el movimiento salen de los tokens `carousel.*` exportados al tema del DS; nunca un valor suelto.
- Las flechas son `DsIconButton` `elevated` `md` con chevron-left y chevron-right, y la pausa, `DsIconButton` `tertiary-neutral` `sm` sin `toggleable`: cambia de icono (pause o play) y de nombre con `paused`, sin el rasgo `.selected`.
- El indicador: una fila de cápsulas de `carousel.page-indicator.dot-size` de alto, separadas por `carousel.page-indicator.gap`; la actual, de `carousel.page-indicator.selected-width`.
- El desplazamiento y el cambio de la píldora usan `carousel.transition-duration` y `carousel.transition-easing`. Con «Reducir movimiento» (`UIAccessibility.isReduceMotionEnabled`, `accessibilityReduceMotion` en SwiftUI), cambia sin desplazarse y el avance automático no arranca.
- El avance automático se detiene mientras la persona toca el carrusel, mientras VoiceOver tiene el foco dentro y cuando la vista desaparece.
- En `multiple`, las flechas del límite se deshabilitan; si tenían el foco de VoiceOver, pasa a la otra.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** contenedor con nombre (`accessibilityContainerType = .semanticGroup`), por confirmar el anuncio de «carrusel».

**VoiceOver**

- El título lleva el rasgo de encabezado: se llega a él con el rotor.
- Cada diapositiva se anuncia con su posición, «2 de 5», en su `accessibilityValue`.
- Al cambiar de página con una flecha, se anuncia la diapositiva nueva (`UIAccessibility.post(notification: .pageScrolled, …)`). Mientras avanza solo, no.
- Los puntos del indicador no se anuncian (`accessibilityElementsHidden`, `.accessibilityHidden(true)`).
- El gesto de desplazar con tres dedos cambia de página.

**Orden del foco**

- En el orden en que se ven: «Ver todo», la flecha anterior, lo que se pulsa en la diapositiva que se ve, la flecha siguiente y la pausa. El avance automático ya se ha detenido al entrar el foco.
- En `multiple` sin flechas, con teclado externo (Acceso total con el teclado) o Control por botón, el foco pasa de una diapositiva a la
  siguiente y la colección se desplaza hasta la que lo tiene: no hace falta ninguna flecha.

## Código

> **Ejemplos de referencia, sin compilar.**

### UIKit · Uso

```
let carrusel = DsCarouselView(variant: .single, title: "Ofertas de la semana")
carrusel.accessibilityIdentifier = "home-hero-carousel"
carrusel.setSlides(banners.map { DsBannerView(banner: $0) })
carrusel.onPageChange = { pagina in analitica.registrar(pagina) }
```

### UIKit · Componente

```
final class DsCarouselView: UIView {
    var onPageChange: ((Int) -> Void)?
    var isPaused = false
    private lazy var lista = UICollectionView(frame: .zero, collectionViewLayout: makeLayout())

    private func makeLayout() -> UICollectionViewCompositionalLayout {
        let item = NSCollectionLayoutItem(layoutSize: .init(widthDimension: .fractionalWidth(1), heightDimension: .fractionalHeight(1)))
        let grupo = NSCollectionLayoutGroup.horizontal(layoutSize: .init(widthDimension: .fractionalWidth(1), heightDimension: .estimated(200)), subitems: [item])
        let seccion = NSCollectionLayoutSection(group: grupo)
        seccion.orthogonalScrollingBehavior = .groupPagingCentered
        seccion.interGroupSpacing = DsTokens.carouselGap
        seccion.visibleItemsInvalidationHandler = { [weak self] _, desplazamiento, entorno in
            let pagina = Int((desplazamiento.x / entorno.container.contentSize.width).rounded()) + 1
            self?.indicador.marcar(pagina); self?.onPageChange?(pagina)
        }
        return UICollectionViewCompositionalLayout(section: seccion)
    }
    // Flechas: DsIconButton elevated md, centradas en alto con DsTokens.carouselArrowInset
    // Indicador: DsPageIndicator, dibujado con los tokens carousel.page-indicator.*
}
```

### SwiftUI · Uso

```
DsCarousel(variant: .multiple, title: "Te puede interesar", seeAllLabel: "Ver todo", page: $pagina, onSeeAll: abrirListado) {
    ForEach(productos) { ProductCard(producto: $0) }
}
.accessibilityIdentifier("pdp-recommendations-carousel")
```

### SwiftUI · Componente

```
struct DsCarousel<Contenido: View>: View {
    var variant: CarouselVariant = .single
    var title: String?
    var seeAllLabel: String?
    @Binding var page: Int
    var autoplay = false
    var interval = 6000
    @Binding var paused: Bool
    var showArrows = true
    var onSeeAll: () -> Void = {}
    @ViewBuilder var content: () -> Contenido
    @Environment(\.accessibilityReduceMotion) private var reducir
    @State private var posicion: Int?

    var body: some View {
        VStack(alignment: .leading, spacing: DsTokens.carouselHeaderGap) {
            // Fila del título: Text(title) con .isHeader y DsLink de «Ver todo»
            ZStack {
                ScrollView(.horizontal, showsIndicators: false) {
                    LazyHStack(spacing: DsTokens.carouselGap) { content() }.scrollTargetLayout()
                }
                .scrollTargetBehavior(.viewAligned)
                .scrollPosition(id: $posicion)
                // Flechas: DsIconButton elevated md en cada borde, con DsTokens.carouselArrowInset; con .accessibilitySortPriority,
                // la anterior antes de las diapositivas y la siguiente después
            }
            // Fila del indicador (single): la pausa, un DsIconButton tertiary-neutral sm sin toggleable, con
            //   icon: paused ? .play : .pause y label: paused ? "Reanudar" : "Pausar"; y DsPageIndicator
        }
        .task(id: posicion) {
            guard variant == .single, autoplay, !paused, !reducir else { return }
            try? await Task.sleep(for: .milliseconds(interval)); page += 1
        }
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 28/11/2026 | Beta | Primera versión, desde el «Slider» (con su PageControl) y el ComercialBets de iOS |
| 0.1.1 | 28/11/2026 | Beta | La pausa deja de ser un botón de alternar: sin `toggleable`, cambia de icono y de nombre («Pausar», «Reanudar») con `bindings.paused` (contrato 0.1.3) |
| 0.1.2 | 09/12/2026 | Beta | Nombres de token del código de ejemplo, los que genera `herramientas/tokens` (CDS-T116, F3) |
