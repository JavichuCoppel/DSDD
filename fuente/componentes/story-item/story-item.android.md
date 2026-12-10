---
# BORRADOR (09/12/2026, CDS-T118). Lo propio de Android; el contrato común está en story-item.contrato.json y la guía en story-item.guia.md.
# Lo pinta Storyly (vendorRendered): sin tokens del DSDD; sus valores, en «Configuración del proveedor».
component: story-item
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

# StoryItem · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | No lo pone la app: por confirmar si el SDK lo admite | No lo pone la app: por confirmar si el SDK lo admite |
| `data.image` | Portada del grupo en el panel de Storyly (no es una propiedad del SDK) | Portada del grupo en el panel de Storyly (no es una propiedad del SDK) |
| `data.title` | Título del grupo en el panel de Storyly (no es una propiedad del SDK) | Título del grupo en el panel de Storyly (no es una propiedad del SDK) |
| `config.showPin` | Grupo fijado (Pin) en el panel de Storyly | Grupo fijado (Pin) en el panel de Storyly |
| `config.showCountdown` | Fecha de fin y contador del grupo en el panel de Storyly | Fecha de fin y contador del grupo en el panel de Storyly |
| `config.showTitle` | `Title` del widget en el panel de Storyly | `Title` del widget en el panel de Storyly |
| `state.viewed` | Lo calcula y lo guarda el SDK de Storyly | Lo calcula y lo guarda el SDK de Storyly |

## Solo en esta plataforma

- Cada grupo es un círculo (vista Mobile). Lo pinta Storyly: la app no crea los grupos, los recibe del panel de Storyly.

## Configuración del proveedor

Cada grupo de Stories en Android, tal como está configurado en el panel de Storyly (Design › Bar view: Cover, Title y Pin icon). Los
valores son los de Coppel cuando salen del original; los demás son los de Storyly por defecto y están pendientes de confirmar
(`openQuestions`). Son valores del proveedor: no son tokens del DSDD. En Figma, el máster `.StoryItem` se dibuja con ellos, sin variables.

| Ajuste de Storyly | Valor en Coppel | De dónde sale |
|---|---|---|
| `Cover › Cover ratio` | 1:1 | Original (`_Story`, Android Beta `262:18884`) |
| `Cover (tamaño resultante)` | 80 dp | Original (`_Story`, Android Beta `262:18884`): en Storyly no se escribe, sale de `Story groups per view` y del ancho de la pantalla |
| `Cover › Radius` | 40 dp | Original (`_Story`, Android Beta `262:18884`): un círculo |
| `Cover › Border` | 2 dp | Original (`_Story`, Android Beta `262:18884`) (`EllipseStroke`, trazo interior) |
| `Cover › Border to cover spacing` | 1,6 dp | Original (`_Story`, Android Beta `262:18884`): la imagen de 72,73 dentro de la portada de 80 |
| `Cover › Border unseen color` | Degradado lineal de izquierda a derecha: `#F6C971` 16 % · `#E35152` 47 % · `#7D3D91` 80 % | Original (`_Story`, Android Beta `262:18884`) |
| `Cover › Border seen color` | Degradado gris de Storyly: `#DBDBDB` | Storyly por defecto: pendiente de Coppel (color muestreado de su vista previa): el original no tiene grupos vistos |
| `Cover › Cover badge › Size` | 12 dp | Vista previa de Storyly (captura del responsable del DSDD, 09/12/2026): pendiente de confirmar en el panel de Coppel |
| `Cover › Cover badge › Position` | Bottom Center | Storyly por defecto: pendiente de Coppel |
| `Cover badge (colores)` | Fondo `#7A4BFF` y texto `#FFFFFF` | Storyly por defecto: pendiente de Coppel (colores muestreados de su vista previa) |
| `Title` | Encendido | Original (`_Story`, Android Beta `262:18884`) (`ShowText`) |
| `Title › Unseen color` | `#1B1A16` | Original (`_Story`, Android Beta `262:18884`): el color del texto; su documentación dice `#081754` |
| `Title › Seen color` | `#1B1A16` | El del original, pendiente de Coppel: Storyly trae `#020202` |
| `Title › Position` | Centro | Original (`_Story`, Android Beta `262:18884`) |
| `Title › Font` | Helvetica Neue Regular | Original (`_Story`, Android Beta `262:18884`) |
| `Title › Font size` | 12 sp | Original (`_Story`, Android Beta `262:18884`) |
| `Title (interlineado)` | 150 % | Original (`_Story`, Android Beta `262:18884`): Storyly no tiene ese ajuste, por confirmar cómo lo aplica |
| `Title › Line count` | 2 | Original (`_Story`, Android Beta `262:18884`) |
| `Pin icon › Icon` | Estrella (`Star_Rate_Filled`) | Original (`_Story`, Android Beta `262:18884`) (`ShowIcon`) |
| `Pin icon › Background color` | `#CE2E7A` | Original (`_Story`, Android Beta `262:18884`) |
| `Pin icon › Icon color` | `#FFFFFF` | Original (`_Story`, Android Beta `262:18884`) |
| `Pin icon › Size` | 24 dp | Original (`_Story`, Android Beta `262:18884`): el círculo; la estrella, de 16, dentro |
| `Pin icon › Radius` | 12 dp | Original (`_Story`, Android Beta `262:18884`): un círculo |
| `Pin icon › Position` | Bottom right | Original (`_Story`, Android Beta `262:18884`) |

## Área táctil y texto

- **Área táctil:** el grupo entero, portada y título, que con los valores de la tabla mide 82 × 106 dp.

## Reglas de la plataforma

- Solo dentro de la barra de Stories, y con los valores de la tabla: se cambian en el panel de Storyly, no en el código de la app.
- La estrella y el contador son de Storyly: no se sustituyen por el Badge ni por el Countdown del DSDD.

## Accesibilidad

- **Nivel WCAG:** AA esperado, sin certificar · **Rol:** botón, si el SDK lo expone: por confirmar.
- El anillo sin ver no llega a 3:1 en su tramo claro y el visto da 1,38:1: visto y sin ver se distinguen solo por el color. Lo pinta
  Storyly, y el DSDD no lo puede corregir sin cambiar la configuración del panel.

## Código

> **Sin código propio.** El grupo lo pinta el SDK de Storyly con la configuración de la tabla: la app no lo construye. Cómo se monta el
> widget, en el documento de Stories.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 08/12/2026 | Beta | Primera versión, rediseñada con los tokens del DSDD |
| 0.2.0 | 09/12/2026 | Beta | El grupo de Storyly, como el original: anillo en degradado, estrella, contador y sin tokens |
| 0.2.1 | 09/12/2026 | Beta | El contador, con texto de 12 en un rectángulo de esquinas redondeadas, como en la vista previa de Storyly |
| 0.2.2 | 09/12/2026 | Beta | El grupo declara pulsado y foco de teclado (`interactions`), que pinta Storyly |
