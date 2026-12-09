---
# BORRADOR (09/12/2026, CDS-T118). Lo propio de iOS; el contrato común está en stories.contrato.json y la guía en stories.guia.md.
# Lo pinta Storyly (vendorRendered): sin tokens del DSDD; sus valores, en «Configuración del proveedor».
component: stories
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.2.0
    updated: 09/12/2026
    base: StorylyView, la vista del SDK de Storyly para iOS, por confirmar con desarrollo
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.2.0
    updated: 09/12/2026
    base: StorylyView del SDK de Storyly dentro de un UIViewRepresentable, por confirmar con desarrollo
---

# Stories · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` del `StorylyView`, por confirmar | `.accessibilityIdentifier` del `UIViewRepresentable`, por confirmar |
| `events.onStoryGroupOpen` | `storylyEvent` de `StorylyDelegate` con el evento de grupo abierto, por confirmar | `storylyEvent` de `StorylyDelegate` con el evento de grupo abierto, por confirmar |
| `events.onActionClick` | `storylyActionClicked` de `StorylyDelegate`, por confirmar | `storylyActionClicked` de `StorylyDelegate`, por confirmar |

## Solo en esta plataforma

- **Lo pinta Storyly**, con su SDK de iOS, en la vista Mobile: las portadas son círculos. El DSDD no tiene código del componente: la app monta el widget,
  le da el token de la instancia y atiende sus eventos.
- **El visor** a pantalla completa también es de Storyly: no tiene contrato ni se configura desde la app.

## Configuración del proveedor

La barra de Stories en iOS, tal como está configurada en el panel de Storyly (Design › Bar view). Los valores son los de Coppel
cuando salen del original; los demás son los de Storyly por defecto y están pendientes de confirmar (`openQuestions`). Los de cada grupo
(portada, título, estrella y contador), en el documento del StoryItem. Son valores del proveedor: no son tokens del DSDD.

| Ajuste de Storyly | Valor en Coppel | De dónde sale |
|---|---|---|
| `Template` | Classic view, vista Mobile | Original (`StorySet`, Android Beta `262:18894`) |
| `Layout settings › Story groups per view` | Tres y medio (con grupos de 82 en una pantalla de 390) | Original (`StorySet`, Android Beta `262:18894`): en Storyly, por confirmar el número exacto |
| `Layout settings › Bar background color` | Sin color propio: el de la pantalla | Original (`StorySet`, Android Beta `262:18894`): la barra no tiene relleno. Storyly trae `#FFFFFF` |
| `Layout settings › Padding › Top` | 16 pt | Original (`StorySet`, Android Beta `262:18894`) |
| `Layout settings › Padding › Bottom` | 16 pt | Original (`StorySet`, Android Beta `262:18894`) |
| `Layout settings › Padding › Left` | 12 pt | Original (`StorySet`, Android Beta `262:18894`) |
| `Layout settings › Padding › Right` | 12 pt | Original (`StorySet`, Android Beta `262:18894`) |
| `Layout settings › Story group spacing` | 24 pt | Original (`StorySet`, Android Beta `262:18894`) |
| `Layout settings › Cover to title spacing` | 8 pt | Original (`StorySet`, Android Beta `262:18894`) |
| `Animate` | Apagado | Storyly por defecto: pendiente de Coppel |

## Área táctil y texto

- **Área táctil:** cada grupo entero, portada y título, que con los valores de la tabla mide 82 × 106 pt.
- **Texto:** si el título crece con Dynamic Type lo decide el SDK de Storyly: por confirmar.

## Reglas de la plataforma

- Los valores de la tabla se cambian en el panel de Storyly, no en el código de la app ni en los tokens del DSDD.
- Una barra por pantalla, arriba, debajo de la barra superior.
- El token de la instancia sale de la configuración de cada entorno: nunca se escribe en la fuente ni en un repositorio.

## Accesibilidad

- **Nivel WCAG:** AA esperado, sin certificar · **Rol:** lista de grupos, si el SDK lo expone: por confirmar.

**VoiceOver**

- Qué anuncia el SDK de Storyly (el nombre de la barra, cada grupo con su título y si está visto) está por comprobar en dispositivo.

## Código

### UIKit · Uso

> **Configuración de referencia, sin compilar.** Los nombres del SDK de Storyly (`StorylyView`, `StorylyInit`, `StorylyDelegate` y sus
> métodos) son por confirmar con la versión que use Coppel. El token de la instancia sale de la configuración de cada entorno: nunca se
> escribe en la fuente.

```
let historias = StorylyView()
historias.accessibilityIdentifier = "home-stories"
historias.storylyInit = StorylyInit(storylyId: Entorno.storylyToken)
historias.rootViewController = self
historias.delegate = self   // storylyActionClicked → onActionClick
```

### SwiftUI · Uso

> **Configuración de referencia, sin compilar.** El SDK de Storyly es una vista de UIKit: en SwiftUI se monta en un
> `UIViewRepresentable`, por confirmar si la versión que use Coppel trae uno propio.

```
HistoriasStoryly(token: Entorno.storylyToken)   // UIViewRepresentable con el StorylyView
    .accessibilityIdentifier("home-stories")
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 08/12/2026 | Beta | Primera versión, con la bandeja y el visor rediseñados con los tokens del DSDD |
| 0.2.0 | 09/12/2026 | Beta | El widget de Storyly, como el original: sin tokens, con su configuración del proveedor; sin el visor |
