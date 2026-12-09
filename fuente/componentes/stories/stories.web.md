---
# BORRADOR (09/12/2026, CDS-T118). Lo propio de Web; el contrato común está en stories.contrato.json y la guía en stories.guia.md.
# Lo pinta Storyly (vendorRendered): sin tokens del DSDD; sus valores, en «Configuración del proveedor».
component: stories
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 09/12/2026
    base: el SDK de Storyly para la web dentro de la app web de Coppel, por confirmar con desarrollo
---

# Stories · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en el contenedor del widget, por confirmar |
| `events.onStoryGroupOpen` | Evento de apertura de un grupo en `events` de la inicialización del SDK, por confirmar |
| `events.onActionClick` | `actionClicked` en `events` de la inicialización del SDK, por confirmar |

## Solo en esta plataforma

- **Lo pinta Storyly**, con su SDK de Web, en la vista Desktop: las portadas son cuadrados grandes de esquinas redondeadas. El DSDD no tiene código del componente: la app monta el widget,
  le da el token de la instancia y atiende sus eventos.
- **El visor** a pantalla completa también es de Storyly: no tiene contrato ni se configura desde la app.

## Configuración del proveedor

La barra de Stories en Web, tal como está configurada en el panel de Storyly (Design › Bar view). Los valores son los de Coppel
cuando salen del original; los demás son los de Storyly por defecto y están pendientes de confirmar (`openQuestions`). Los de cada grupo
(portada, título, estrella y contador), en el documento del StoryItem. Son valores del proveedor: no son tokens del DSDD.

| Ajuste de Storyly | Valor en Coppel | De dónde sale |
|---|---|---|
| `Template` | Classic view, vista Desktop | Storyly por defecto: pendiente de Coppel |
| `Layout settings › Story groups per view` | 4 | Storyly por defecto: pendiente de Coppel (la vista previa Desktop de Storyly enseña cuatro y medio) |
| `Layout settings › Bar background color` | `#FFFFFF` | Storyly por defecto: pendiente de Coppel |
| `Layout settings › Padding › Top` | 5 px | Storyly por defecto: pendiente de Coppel |
| `Layout settings › Padding › Bottom` | 5 px | Storyly por defecto: pendiente de Coppel |
| `Layout settings › Padding › Left` | 10 px | Storyly por defecto: pendiente de Coppel |
| `Layout settings › Padding › Right` | 10 px | Storyly por defecto: pendiente de Coppel |
| `Layout settings › Story group spacing` | 6 px | Storyly por defecto: pendiente de Coppel |
| `Layout settings › Cover to title spacing` | 3 px | Storyly por defecto: pendiente de Coppel |
| `Animate` | Apagado | Storyly por defecto: pendiente de Coppel |

## Área táctil y texto

- **Área táctil:** cada grupo entero, portada y título, que con cualquier valor de la tabla pasa de 24 × 24 px.
- **Texto:** el título no crece con el zoom del navegador si Storyly lo fija en px: por confirmar con el SDK.

## Reglas de la plataforma

- Los valores de la tabla se cambian en el panel de Storyly, no en el código de la app ni en los tokens del DSDD.
- Una barra por pantalla, arriba, debajo de la barra superior.
- El token de la instancia sale de la configuración de cada entorno: nunca se escribe en la fuente ni en un repositorio.

## Accesibilidad

- **Nivel WCAG:** AA esperado, sin certificar · **Rol:** lista de grupos, si el SDK lo expone: por confirmar.

**el lector de pantalla del navegador**

- Qué anuncia el SDK de Storyly (el nombre de la barra, cada grupo con su título y si está visto) está por comprobar en dispositivo.

## Código

### Chakra UI · Uso

> **Configuración de referencia, sin compilar.** Los nombres del SDK de Storyly para la web (la etiqueta del widget, `init`, sus eventos)
> son por confirmar con la versión que use Coppel. El token de la instancia sale de la configuración de cada entorno: nunca se escribe en
> la fuente.

```
<storyly-web data-testid="home-stories"></storyly-web>
```

```
storylyWeb.init({
  token: entorno.storylyToken,
  events: {
    actionClicked: (historia) => irA(historia.actionUrl),   // onActionClick
  },
})
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 09/12/2026 | Beta | Primera versión: el widget de Storyly en su vista Desktop, con los valores de Storyly por defecto pendientes de Coppel |
