---
# BORRADOR (28/11/2026, CDS-T60). Lo propio de Android; el contrato común está en carousel.contrato.json y la guía en carousel.guia.md.
component: carousel
platform: android
technologies:
  xml:
    name: XML
    status: beta
    version: 0.1.1
    updated: 28/11/2026
    base: ViewPager2 en single y RecyclerView con CarouselLayoutManager de Material Components en multiple, con el indicador y las flechas del DS, por confirmar con desarrollo
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.1
    updated: 28/11/2026
    base: HorizontalPager en single y LazyRow con snap (o HorizontalMultiBrowseCarousel de Material 3) en multiple, con el indicador y las flechas del DS, por confirmar con desarrollo
---

# Carousel · Android

## Cómo se llama cada parte del contrato

| Contrato | XML | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` de la vista raíz de `DsCarouselView` | `Modifier.testTag` de `DsCarousel` |
| `data.title` | `TextView` del título, con `accessibilityHeading` | Parámetro `title`, un `Text` con `Modifier.semantics { heading() }` |
| `data.seeAllLabel` | Texto del `DsLink` de la fila del título | Parámetro `seeAllLabel` |
| `bindings.page` | `currentItem` del `ViewPager2` (desde 0) o la posición del `RecyclerView`; `DsCarouselView` suma 1 | `pagerState.currentPage + 1`, con `animateScrollToPage` al cambiarla |
| `bindings.paused` | Propiedad `paused` de `DsCarouselView` | Parámetro `paused` |
| `config.variant` | `ViewPager2` en `single`; `RecyclerView` con `CarouselLayoutManager` en `multiple` | `HorizontalPager` en `single`; `LazyRow` con `rememberSnapFlingBehavior` en `multiple` |
| `config.autoplay` | `autoplay` de `DsCarouselView`: un `Handler` que llama a `setCurrentItem` | `autoplay`: un `LaunchedEffect` que llama a `animateScrollToPage` |
| `config.interval` | `interval`, en milisegundos | `interval`, en milisegundos |
| `config.showArrows` | `showArrows` de `DsCarouselView` | `showArrows` |
| `accessibility.label` | `contentDescription` de la raíz cuando no hay título | `Modifier.semantics { contentDescription = … }` cuando no hay título |
| `accessibility.previousLabel` | `contentDescription` del IconButton anterior | `label` del `DsIconButton` anterior |
| `accessibility.nextLabel` | `contentDescription` del IconButton siguiente | `label` del `DsIconButton` siguiente |
| `accessibility.pauseLabel` | `contentDescription` del IconButton de pausa mientras avanza | `label` del `DsIconButton` de pausa mientras avanza |
| `accessibility.resumeLabel` | `contentDescription` del mismo IconButton cuando está detenido | `label` del mismo `DsIconButton` cuando está detenido |
| `events.onPageChange` | `ViewPager2.OnPageChangeCallback.onPageSelected`, con la posición + 1 | `snapshotFlow { pagerState.currentPage }`, con la página + 1 |
| `events.onPausedChange` | `setOnPausedChangeListener` | `onPausedChange` |
| `events.onSeeAll` | `setOnSeeAllClickListener` | `onSeeAll` |

## Solo en esta plataforma

- **El margen de la pantalla.** La primera diapositiva empieza en el margen de la rejilla (`carousel.screen-margin`) y las demás llegan hasta el
  borde de la pantalla; al final, la última acaba en el margen derecho, alineada con «Ver todo»:
  `clipToPadding = false` con el margen como `paddingStart` del `RecyclerView` o del `ViewPager2`; en Compose, `contentPadding` del pager o
  de la fila.
- **`multiple` sin flechas.** Con `showArrows = false`, la fila se desplaza como una lista y TalkBack la recorre con sus acciones de
  desplazamiento. En `single` no se apagan.

## Variantes

| Variante | XML | Jetpack Compose |
|---|---|---|
| `single` | `ViewPager2` con `offscreenPageLimit = 1` y la siguiente asomando (`carousel.peek`) por debajo de `breakpoint.md`; da la vuelta, por confirmar cómo | `HorizontalPager` con `pageSpacing` de `carousel.gap`, `contentPadding` final de `carousel.peek` por debajo de `breakpoint.md` y un `pageCount` grande con módulo para dar la vuelta, por confirmar |
| `multiple` | `RecyclerView` con `CarouselLayoutManager` y `CarouselSnapHelper`, por confirmar si su estrategia *multi-browse* deja las tarjetas a su ancho | `LazyRow` con `horizontalArrangement = spacedBy(carousel.gap)` y `rememberSnapFlingBehavior`; `HorizontalMultiBrowseCarousel` de Material 3 si las tarjetas pueden encogerse, por confirmar |

## Área táctil y texto

- Las flechas son IconButton `md`: su área táctil, 48 × 48 dp, la amplía sin crecer.
- La pausa es un IconButton `sm`: su área táctil, 48 × 48 dp.
- «Ver todo» es un Link: su área táctil, 48 dp de alto como mínimo.
- Las flechas van encima de las diapositivas, separadas de su borde por `carousel.arrow-inset`; el contenido de la diapositiva no pone nada pulsable en esa franja, para que las áreas no se pisen.
- Los puntos del indicador no se pulsan y no tienen área.
- El título escala con el tamaño de fuente del sistema y pasa a la línea siguiente si no cabe.

## Reglas de la plataforma

- Los colores, las medidas y el movimiento salen de los tokens `carousel.*` exportados al tema del DS; nunca un valor suelto.
- Las flechas son `DsIconButton` `elevated` `md` con chevron-left y chevron-right, y la pausa, `DsIconButton` `tertiary-neutral` `sm` sin `toggleable`: cambia de icono (pause o play) y de nombre con `paused`, sin `stateDescription` de activado.
- El indicador lo dibuja el DS con los tokens: una fila de puntos de `carousel.page-indicator.dot-size`, separados por `carousel.page-indicator.gap`, y la página actual de `carousel.page-indicator.selected-width`. No es el `TabLayout` de puntos de Material Components, que no hace la píldora.
- El desplazamiento y el cambio de la píldora usan `carousel.transition-duration` y `carousel.transition-easing`. Con «Quitar animaciones» del sistema (`ANIMATOR_DURATION_SCALE` a 0), cambia sin desplazarse y el avance automático no arranca.
- El avance automático se detiene mientras la persona toca el carrusel, mientras TalkBack tiene el foco dentro y cuando la pantalla deja de verse (`Lifecycle` en `STOPPED`).
- En `multiple`, las flechas del límite se deshabilitan; si tenían el foco de accesibilidad, pasa a la otra.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** región con nombre (`paneTitle` en Compose, `accessibilityPaneTitle` en XML), por confirmar que TalkBack anuncia «carrusel» con `roleDescription`.

**TalkBack**

- El título es un encabezado: se llega a él con la navegación por encabezados.
- Cada diapositiva se anuncia con su posición, «2 de 5», con `collectionItemInfo` o `stateDescription`.
- Al cambiar de página con una flecha, se anuncia la diapositiva nueva (`liveRegion` educado). Mientras avanza solo, no.
- Los puntos del indicador no se anuncian: `importantForAccessibility = no` en XML y `clearAndSetSemantics {}` en Compose.
- Los gestos de desplazamiento de TalkBack (desplazar a izquierda y derecha) cambian de página.

**Orden del foco**

- En el orden en que se ven: «Ver todo», la flecha anterior, lo que se pulsa en la diapositiva que se ve, la flecha siguiente y la pausa. El avance automático ya se ha detenido al entrar el foco.
- En `multiple` sin flechas, con teclado externo o Accesibilidad con interruptores (Switch Access), el foco pasa de una diapositiva a la
  siguiente y el `LazyRow` o el `RecyclerView` se desplaza hasta la que lo tiene: no hace falta ninguna flecha.

## Código

> **Ejemplos de referencia, sin compilar.**

### XML · Uso

```
<mx.coppel.dsdd.carousel.DsCarouselView
    android:id="@+id/carruselOfertas"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:tag="home-hero-carousel"
    app:variant="single"
    app:carouselTitle="Ofertas de la semana" />
```

### XML · Componente

```
class DsCarouselView(context: Context, attrs: AttributeSet?) : LinearLayout(context, attrs) {
    private val pager: ViewPager2 = ViewPager2(context)
    var paused = false
    var onPageChange: ((Int) -> Unit)? = null

    init {
        orientation = VERTICAL
        pager.registerOnPageChangeCallback(object : ViewPager2.OnPageChangeCallback() {
            override fun onPageSelected(position: Int) { indicador.marcar(position); onPageChange?.invoke(position + 1) }
        })
        // Flechas: DsIconButton elevated md (chevron-left y chevron-right), encima del pager con carousel.arrow-inset
        // Indicador: DsPageIndicator, dibujado con carousel.page-indicator.*
    }
}
```

### Jetpack Compose · Uso

```
DsCarousel(
    variant = CarouselVariant.Multiple,
    title = "Te puede interesar",
    seeAllLabel = "Ver todo",
    onSeeAll = { abrirListado() },
    page = pagina,
    onPageChange = { pagina = it },
    modifier = Modifier.testTag("pdp-recommendations-carousel"),
) {
    productos.forEach { ProductCard(it) }
}
```

### Jetpack Compose · Componente

```
@Composable
fun DsCarousel(
    variant: CarouselVariant = CarouselVariant.Single,
    title: String? = null,
    seeAllLabel: String? = null,
    onSeeAll: () -> Unit = {},
    page: Int = 1,
    onPageChange: (Int) -> Unit = {},
    autoplay: Boolean = false,
    interval: Long = 6000,
    paused: Boolean = false,
    onPausedChange: (Boolean) -> Unit = {},
    showArrows: Boolean = true,
    modifier: Modifier = Modifier,
    content: CarouselScope.() -> Unit,
) {
    val piezas = rememberCarouselItems(content)
    val estado = rememberPagerState(initialPage = page - 1) { piezas.size }
    LaunchedEffect(estado) { snapshotFlow { estado.currentPage }.collect { onPageChange(it + 1) } }
    if (variant == CarouselVariant.Single && autoplay && !paused) {
        LaunchedEffect(estado.currentPage) { delay(interval); estado.animateScrollToPage((estado.currentPage + 1) % piezas.size) }
    }
    Column(modifier.semantics { paneTitle = title ?: "" }) {
        // Fila del título: Text con heading() y DsLink de «Ver todo»
        Box {
            // Orden del foco: la flecha anterior se compone antes del pager y la siguiente después (traversalIndex si hace falta)
            HorizontalPager(state = estado, pageSpacing = DsTokens.CarouselGap) { i ->
                Box(Modifier.semantics { stateDescription = "${i + 1} de ${piezas.size}" }) { piezas[i]() }
            }
            // Flechas: DsIconButton elevated md, alineadas al centro de cada borde con DsTokens.CarouselArrowInset
        }
        // Fila del indicador: la pausa (si autoplay), un DsIconButton tertiary-neutral sm sin toggleable, con
        //   icon = if (paused) Icons.Play else Icons.Pause y label = if (paused) "Reanudar" else "Pausar"; y DsPageIndicator(estado.currentPage, piezas.size)
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 28/11/2026 | Beta | Primera versión, desde el «Slider», el ProductCarousel y el ComercialBets de Android |
| 0.1.1 | 28/11/2026 | Beta | La pausa deja de ser un botón de alternar: sin `toggleable`, cambia de icono y de nombre («Pausar», «Reanudar») con `bindings.paused` (contrato 0.1.3) |
| 0.1.2 | 09/12/2026 | Beta | Nombres de token del código de ejemplo, los que genera `herramientas/tokens` (CDS-T116, F3) |
