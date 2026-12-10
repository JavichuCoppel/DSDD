---
# BORRADOR (09/12/2026, CDS-T118). Lo propio de Web; el contrato común está en story-item.contrato.json y la guía en story-item.guia.md.
# Lo pinta Storyly (vendorRendered): sin tokens del DSDD; sus valores, en «Configuración del proveedor».
component: story-item
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 09/12/2026
    base: el SDK de Storyly para la web dentro de la app web de Coppel, por confirmar con desarrollo
---

# StoryItem · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | No lo pone la app: por confirmar si el SDK lo admite |
| `data.image` | Portada del grupo en el panel de Storyly (no es una propiedad del SDK) |
| `data.title` | Título del grupo en el panel de Storyly (no es una propiedad del SDK) |
| `config.showPin` | Grupo fijado (Pin) en el panel de Storyly |
| `config.showCountdown` | Fecha de fin y contador del grupo en el panel de Storyly |
| `config.showTitle` | `Title` del widget en el panel de Storyly |
| `state.viewed` | Lo calcula y lo guarda el SDK de Storyly |

## Solo en esta plataforma

- Cada grupo es un cuadrado grande de esquinas redondeadas, con el título debajo (vista Desktop). Lo pinta Storyly: la app no crea los grupos, los recibe del panel de Storyly.

## Configuración del proveedor

Cada grupo de Stories en Web, tal como está configurado en el panel de Storyly (Design › Bar view: Cover, Title y Pin icon). Los
valores son los de Coppel cuando salen del original; los demás son los de Storyly por defecto y están pendientes de confirmar
(`openQuestions`). Son valores del proveedor: no son tokens del DSDD. En Figma, el máster `.StoryItem` se dibuja con ellos, sin variables.

| Ajuste de Storyly | Valor en Coppel | De dónde sale |
|---|---|---|
| `Cover › Cover ratio` | 1:1 | Storyly por defecto: pendiente de Coppel (la vista Desktop) |
| `Cover (tamaño resultante)` | El que sale de `Story groups per view` y del ancho de la página | Storyly: no es un ajuste |
| `Cover › Radius` | 28 px | Storyly por defecto: pendiente de Coppel: en portadas grandes da un cuadrado de esquinas redondeadas |
| `Cover › Border` | 1,5 px | Storyly por defecto: pendiente de Coppel |
| `Cover › Border to cover spacing` | 1,5 px | Storyly por defecto: pendiente de Coppel |
| `Cover › Border unseen color` | Degradado lineal de izquierda a derecha: `#F6C971` 16 % · `#E35152` 47 % · `#7D3D91` 80 % | Se supone el de las apps: pendiente de Coppel |
| `Cover › Border seen color` | Degradado gris de Storyly: `#DBDBDB` | Storyly por defecto: pendiente de Coppel (color muestreado de su vista previa) |
| `Cover › Cover badge › Size` | 12 px | Vista previa de Storyly (captura del responsable del DSDD, 09/12/2026): pendiente de confirmar en el panel de Coppel |
| `Cover › Cover badge › Position` | Bottom Center | Storyly por defecto: pendiente de Coppel |
| `Cover badge (colores)` | Fondo `#7A4BFF` y texto `#FFFFFF` | Storyly por defecto: pendiente de Coppel (colores muestreados de su vista previa) |
| `Title` | Encendido | Se supone el de las apps: pendiente de Coppel |
| `Title › Unseen color` | `#1B1A16` | Se supone el de las apps: pendiente de Coppel |
| `Title › Seen color` | `#1B1A16` | Se supone el de las apps: pendiente de Coppel. Storyly trae `#020202` |
| `Title › Position` | Centro | Se supone el de las apps: pendiente de Coppel |
| `Title › Font` | Helvetica Neue Regular | Se supone el de las apps: pendiente de Coppel |
| `Title › Font size` | 12 px | Se supone el de las apps: pendiente de Coppel |
| `Title (interlineado)` | 150 % | Se supone el de las apps: pendiente de Coppel: Storyly no tiene ese ajuste |
| `Title › Line count` | 2 | Se supone el de las apps: pendiente de Coppel |
| `Pin icon › Icon` | Estrella | Se supone el de las apps: pendiente de Coppel |
| `Pin icon › Background color` | `#CE2E7A` | Se supone el de las apps: pendiente de Coppel |
| `Pin icon › Icon color` | `#FFFFFF` | Se supone el de las apps: pendiente de Coppel |
| `Pin icon › Size` | 24 px | Se supone el de las apps: pendiente de Coppel |
| `Pin icon › Radius` | 12 px | Se supone el de las apps: pendiente de Coppel |
| `Pin icon › Position` | Bottom right | Se supone el de las apps: pendiente de Coppel |

## Área táctil y texto

- **Área táctil:** el grupo entero, portada y título, que con cualquier valor de la tabla pasa de 24 × 24 px.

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
| 0.1.0 | 09/12/2026 | Beta | Primera versión: el grupo de Storyly en su vista Desktop, con los valores de Storyly por defecto pendientes de Coppel |
| 0.2.1 | 09/12/2026 | Beta | El contador, con texto de 12 en un rectángulo de esquinas redondeadas, como en la vista previa de Storyly |
| 0.2.2 | 09/12/2026 | Beta | El grupo declara pulsado y foco de teclado (`interactions`), que pinta Storyly |
