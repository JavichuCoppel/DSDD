---
# BORRADOR (08/12/2026, CDS-T61). Lo propio de Android; el contrato común está en stories.contrato.json y la guía en stories.guia.md.
component: stories
platform: android
technologies:
  xml:
    name: XML (Views)
    status: beta
    version: 0.1.0
    updated: 08/12/2026
    base: RecyclerView horizontal con LinearLayoutManager para la bandeja y un DialogFragment a pantalla completa para el visor, por confirmar con desarrollo
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 08/12/2026
    base: LazyRow para la bandeja y un Dialog a pantalla completa (usePlatformDefaultWidth = false) para el visor, por confirmar con desarrollo
---

# Stories · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` del `RecyclerView` de `DsStoriesView` | `Modifier.testTag` de `DsStories` |
| `bindings.value` | Propiedad `value` de `DsStoriesView`: con un valor, muestra el `DsStoryViewerFragment`; vacía, lo cierra | Parámetro `value`; el visor se compone mientras no está vacío |
| `accessibility.label` | `contentDescription` del `RecyclerView`, con `collectionInfo` de la lista | `Modifier.semantics { contentDescription = … }` sobre la `LazyRow`, con `collectionInfo` |
| `events.onValueChange` | `setOnValueChangeListener`: al pulsar un grupo, al pasar de grupo y con `""` al cerrar | `onValueChange` |

## Solo en esta plataforma

- **El margen de la pantalla.** El primer grupo empieza en el margen de la rejilla (`stories.screen-margin`) y los demás llegan hasta el borde:
  `clipToPadding = false` con el margen como `paddingStart` y `paddingEnd` del `RecyclerView`; en Compose, `contentPadding` de la `LazyRow`.
- **Volver.** Con el visor abierto, el gesto o el botón de volver del sistema lo cierra (`OnBackPressedCallback` o `BackHandler`), no la pantalla.

## Área táctil y texto

- Cada grupo es un StoryItem: su área táctil, la columna entera, con 48 × 48 dp como mínimo.
- Los grupos se separan por `stories.gap`: las áreas de dos vecinos no se pisan.
- La fila crece en alto con las etiquetas de dos líneas y con el tamaño de fuente del sistema; nunca recorta la etiqueta.

## Reglas de la plataforma

- Los colores, las medidas y el movimiento salen de los tokens `stories.*`, `story-item.*` y `story-viewer.*` exportados al tema del DS; nunca un valor suelto.
- La bandeja no lleva flechas ni indicador de desplazamiento: se desplaza como una lista.
- El visor se abre por encima de la pantalla y de sus barras, con su propia ventana; al cerrarse, el foco de TalkBack vuelve al grupo que se veía.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** lista, con `CollectionInfo` (una fila y tantos grupos como haya) y `CollectionItemInfo` en cada grupo.

**TalkBack**

- Lee el nombre de la bandeja y, en cada grupo, su posición («2 de 6»).
- Los gestos de desplazamiento de TalkBack recorren la fila.

**Orden del foco**

- Con teclado externo o Accesibilidad con interruptores, el foco pasa de un grupo al siguiente y la fila se desplaza hasta el que lo tiene.

## Código

> **Ejemplos de referencia, sin compilar.**

### XML · Uso

```
<mx.coppel.dsdd.stories.DsStoriesView
    android:id="@+id/historias"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:tag="home-stories"
    android:contentDescription="Historias" />
```

```
historias.submitList(grupos)   // DsStoryItem: value, image, badge, label, viewed
historias.setOnValueChangeListener { valor -> estado.grupoAbierto = valor }
```

### Jetpack Compose · Uso

```
DsStories(
    value = grupoAbierto,
    onValueChange = { grupoAbierto = it },
    label = "Historias",
    modifier = Modifier.testTag("home-stories"),
) {
    grupos.forEach { g ->
        DsStoryItem(value = g.id, image = g.portada, badge = g.insignia, label = g.nombre, viewed = g.visto)
    }
}
```

### Jetpack Compose · Componente

```
@Composable
fun DsStories(
    value: String,
    onValueChange: (String) -> Unit,
    label: String = "Historias",
    modifier: Modifier = Modifier,
    items: StoriesScope.() -> Unit,
) {
    val grupos = rememberStoryItems(items)
    LazyRow(
        modifier = modifier.semantics { contentDescription = label; collectionInfo = CollectionInfo(1, grupos.size) },
        contentPadding = PaddingValues(horizontal = DsTheme.stories.screenMargin, vertical = DsTheme.stories.paddingVertical),
        horizontalArrangement = Arrangement.spacedBy(DsTheme.stories.gap),
    ) {
        itemsIndexed(grupos) { i, g -> g.contenido(Modifier.clickable { onValueChange(g.value) }) }
    }
    if (value.isNotEmpty()) {
        // DsStoryViewer en un Dialog a pantalla completa, con las historias del grupo value; onNextGroup y onPreviousGroup
        // llaman a onValueChange con el grupo vecino (o con "" tras el último), y onClose con ""
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 08/12/2026 | Beta | Primera versión, desde el `StorySet` de Android y de Android Retail |
