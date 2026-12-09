---
# BORRADOR (14/11/2026). Lo propio de Android; el contrato común está en link.contrato.json y la guía en link.guia.md.
component: link
platform: android
technologies:
  xml:
    name: XML
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: TextView del DS con el texto subrayado y los iconos como compound drawables
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: DsLink, una Row con Text y LinkAnnotation de Compose
---

# Link · Android

## Cómo se llama cada parte del contrato

| Contrato | XML | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` | `Modifier.testTag` |
| `data.href` | Destino que recibe el `OnClickListener` (por confirmar: atributo propio `app:href` de `DsLinkView`) | Parámetro `href` de `DsLink`, que va en `LinkAnnotation.Url` o en `LinkAnnotation.Clickable` |
| `data.startIcon` · `data.endIcon` | `drawableStart` · `drawableEnd`, tintados con el color del texto | Parámetros `startIcon` y `endIcon`: un `Icon` antes y otro después del `Text` |
| `data.label` | `android:text`, con `UnderlineSpan` | `text` de `DsLink`, con `TextDecoration.Underline` |
| `config.size` | Estilo `Widget.DS.Link.Small`, `.Medium` o `.Large` | Parámetro `size` de `DsLink` |
| `state.disabled` | `android:enabled="false"` | `enabled = false` (Compose invierte el booleano) |
| `accessibility.label` | `android:contentDescription` | `Modifier.semantics { contentDescription = … }` |
| `events.onPress` | `setOnClickListener`, con el destino | `onPress: (String) -> Unit`, con el destino |

## Área táctil y texto

- Su área táctil, 48 × 48 dp como mínimo, la de Material Design.
- El texto se ve más bajo que esa área: en XML, `android:minHeight` con relleno vertical y el texto centrado; en Compose, `Modifier.minimumInteractiveComponentSize()`. El dibujo no crece.
- El texto escala con el tamaño de letra del sistema, en sp; si no cabe, pasa a la línea siguiente.
- Dos enlaces seguidos se apilan, uno por fila, para que sus áreas no se pisen.

## Reglas de la plataforma

- Los colores salen de los tokens `link.*` (`link.text.default` → `@color/link_text_default`); nunca un color suelto en el componente.
- El pulsado lleva el color `link.text.active` mientras dura la pulsación, sin onda (*ripple*): el cambio de color es la respuesta, como en producción.
- El foco de teclado, con un teclado físico o un mando, dibuja el anillo `link.focus-ring` de `link.focus-ring-width` alrededor del área táctil.
- Un enlace a una web abre el navegador del sistema o una Custom Tab; un enlace a una pantalla de la app navega con su `NavController`. Lo decide quien recibe `onPress`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** enlace.

**TalkBack**

- Se anuncia el texto y «enlace». En Compose lo da `LinkAnnotation`; en XML, `AccessibilityNodeInfo` con `roleDescription` «enlace» (por confirmar en `DsLinkView`).
- Doble toque para activarlo. Con un teclado físico, Tab llega al enlace y Enter lo activa.
- Los iconos son decorativos: `contentDescription = null`.
- Deshabilitado se anuncia como «desactivado» y no lleva acción: explicar al lado por qué no se puede ir.
- Una apertura en el navegador o una descarga se dicen en el texto.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`link.text.default` → `@color/link_text_default`). Cada ficha enseña solo los de su tecnología.

### XML · Uso

```xml
<com.coppel.ds.DsLinkView
    style="@style/Widget.DS.Link.Medium"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:tag="home-brands-see-all"
    android:text="@string/descubre_todas_las_marcas"
    app:drawableEndCompat="@drawable/ic_chevron_right"
    app:href="coppel://marcas" />
```

### Jetpack Compose · Uso

```kotlin
DsLink(
    text = stringResource(R.string.descubre_todas_las_marcas),
    href = "coppel://marcas",
    endIcon = DsIcons.ChevronRight,
    modifier = Modifier.testTag("home-brands-see-all"),
    onPress = { destino -> navController.navigate(destino) },
)
```

### Jetpack Compose · Tamaños y deshabilitado

```kotlin
DsLink(text = "Ver términos", href = "coppel://terminos", size = DsLinkSize.Small, onPress = abrir)
DsLink(text = "Volver a Hombres", href = "coppel://hombres", startIcon = DsIcons.ChevronLeft, onPress = abrir)
DsLink(text = "Rastrear pedido", href = "coppel://pedido", enabled = false, onPress = abrir)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el Link de producción como inventario de casos: siempre subrayado, sin variantes y con `data.href` |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
