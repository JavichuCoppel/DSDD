---
# BORRADOR (09/12/2026, CDS-T118). Lo propio de Android; el contrato común está en stories.contrato.json y la guía en stories.guia.md.
# Lo pinta Storyly (vendorRendered): sin tokens del DSDD; sus valores, en «Configuración del proveedor».
component: stories
platform: android
technologies:
  xml:
    name: XML (Views)
    status: beta
    version: 0.2.0
    updated: 09/12/2026
    base: StorylyView, la vista del SDK de Storyly para Android, por confirmar con desarrollo
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.2.0
    updated: 09/12/2026
    base: StorylyView del SDK de Storyly dentro de un AndroidView, por confirmar con desarrollo
---

# Stories · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` del `StorylyView`, por confirmar | `Modifier.testTag` del `AndroidView`, por confirmar |
| `events.onStoryGroupOpen` | `storylyEvent` de `StorylyListener` con el evento de grupo abierto, por confirmar | `storylyEvent` de `StorylyListener` con el evento de grupo abierto, por confirmar |
| `events.onActionClick` | `storylyActionClicked` de `StorylyListener`, por confirmar | `storylyActionClicked` de `StorylyListener`, por confirmar |

## Solo en esta plataforma

- **Lo pinta Storyly**, con su SDK de Android, en la vista Mobile: las portadas son círculos. El DSDD no tiene código del componente: la app monta el widget,
  le da el token de la instancia y atiende sus eventos.
- **El visor** a pantalla completa también es de Storyly: no tiene contrato ni se configura desde la app.

## Configuración del proveedor

La barra de Stories en Android, tal como está configurada en el panel de Storyly (Design › Bar view). Los valores son los de Coppel
cuando salen del original; los demás son los de Storyly por defecto y están pendientes de confirmar (`openQuestions`). Los de cada grupo
(portada, título, estrella y contador), en el documento del StoryItem. Son valores del proveedor: no son tokens del DSDD.

| Ajuste de Storyly | Valor en Coppel | De dónde sale |
|---|---|---|
| `Template` | Classic view, vista Mobile | Original (`StorySet`, Android Beta `262:18894`) |
| `Layout settings › Story groups per view` | Tres y medio (con grupos de 82 en una pantalla de 390) | Original (`StorySet`, Android Beta `262:18894`): en Storyly, por confirmar el número exacto |
| `Layout settings › Bar background color` | Sin color propio: el de la pantalla | Original (`StorySet`, Android Beta `262:18894`): la barra no tiene relleno. Storyly trae `#FFFFFF` |
| `Layout settings › Padding › Top` | 16 dp | Original (`StorySet`, Android Beta `262:18894`) |
| `Layout settings › Padding › Bottom` | 16 dp | Original (`StorySet`, Android Beta `262:18894`) |
| `Layout settings › Padding › Left` | 12 dp | Original (`StorySet`, Android Beta `262:18894`) |
| `Layout settings › Padding › Right` | 12 dp | Original (`StorySet`, Android Beta `262:18894`) |
| `Layout settings › Story group spacing` | 24 dp | Original (`StorySet`, Android Beta `262:18894`) |
| `Layout settings › Cover to title spacing` | 8 dp | Original (`StorySet`, Android Beta `262:18894`) |
| `Animate` | Apagado | Storyly por defecto: pendiente de Coppel |

## Área táctil y texto

- **Área táctil:** cada grupo entero, portada y título, que con los valores de la tabla mide 82 × 106 dp.
- **Texto:** si el título crece con el tamaño de fuente del sistema lo decide el SDK de Storyly: por confirmar.

## Reglas de la plataforma

- Los valores de la tabla se cambian en el panel de Storyly, no en el código de la app ni en los tokens del DSDD.
- Una barra por pantalla, arriba, debajo de la barra superior.
- El token de la instancia sale de la configuración de cada entorno: nunca se escribe en la fuente ni en un repositorio.

## Accesibilidad

- **Nivel WCAG:** AA esperado, sin certificar · **Rol:** lista de grupos, si el SDK lo expone: por confirmar.

**TalkBack**

- Qué anuncia el SDK de Storyly (el nombre de la barra, cada grupo con su título y si está visto) está por comprobar en dispositivo.

## Código

### XML · Uso

> **Configuración de referencia, sin compilar.** Los nombres del SDK de Storyly (`StorylyView`, `StorylyInit`, `StorylyListener` y sus
> métodos) son por confirmar con la versión que use Coppel. El token de la instancia sale de la configuración de cada entorno: nunca se
> escribe en la fuente.

```
<com.appsamurai.storyly.StorylyView
    android:id="@+id/historias"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:tag="home-stories" />
```

```
historias.storylyInit = StorylyInit(BuildConfig.STORYLY_TOKEN)
historias.storylyListener = object : StorylyListener {
    override fun storylyActionClicked(storylyView: StorylyView, story: Story) { irA(story.media.actionUrl) }   // onActionClick
}
```

### Jetpack Compose · Uso

> **Configuración de referencia, sin compilar.** El SDK de Storyly es una vista de Android: en Compose se monta en un `AndroidView`, por
> confirmar si la versión que use Coppel trae uno propio.

```
AndroidView(
    modifier = Modifier.testTag("home-stories"),
    factory = { contexto -> StorylyView(contexto).apply { storylyInit = StorylyInit(BuildConfig.STORYLY_TOKEN) } },
)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 08/12/2026 | Beta | Primera versión, con la bandeja y el visor rediseñados con los tokens del DSDD |
| 0.2.0 | 09/12/2026 | Beta | El widget de Storyly, como el original: sin tokens, con su configuración del proveedor; sin el visor |
