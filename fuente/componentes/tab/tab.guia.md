# Tab

## Definición

> **Borrador.** Propuesta de /dsdd (20/11/2026) sobre el `.Tab` de Android e iOS (`status=Active` y `status=Default`) y de Web de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Tab es una pestaña del Tabs: lleva a una de sus vistas. **Nunca se usa suelta.** Quien sabe qué vista se ve es el Tabs: la pestaña
solo dice si es la elegida (`state.selected`).

En Figma, su máster se llama `.Tab` y no aparece en el panel de recursos: se edita desde la instancia del Tabs.

Es **parte del Tabs** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía del Tabs. Su contrato es la API de
cada pestaña, y se lee en la spec y en la ficha del Tabs. Es la misma pestaña en las tres
plataformas, también en iOS.

## Variantes y jerarquías

El Tab no tiene variantes. Su situación la da el Tabs: elegida (`state.selected`) o no. Puede llevar un contador (`data.count`), que es
un CounterBadge en línea.

## Anatomía

1. **Contenedor** (`container`): la pestaña entera, de `tab.height` de alto y tan ancha como su contenido más `tab.padding-horizontal` a cada lado. Fondo en `tab.<situación>.bg`: transparente en reposo, sombreado con el cursor y al pulsar. Se pulsa en cualquier punto.
2. **Etiqueta** (`label`): `data.label`, en una línea y entera, en `tab.<situación>.text`, con `tab.font-size` y `tab.font-weight`, el mismo peso elegida o no.
3. **Contador** (`counter`): es un CounterBadge `number` en línea (`config.placement` `inline`), con `config.max` 999, detrás de la etiqueta y a `tab.gap` de ella. Se pinta con sus tokens, `counter-badge.inline.*`: la pestaña no tiene tokens propios para él. Solo con `data.count` mayor que 0.
4. **Indicador** (`indicator`): la línea de abajo, de todo el ancho de la pestaña y de `tab.indicator-height` de grueso, en `tab.selected.indicator`. Solo en la pestaña elegida; en las demás, `tab.unselected.indicator` es transparente. Tapa la línea divisoria del Tabs.

**Otros tokens del componente.** Tipografía: `tab.font-family`, `tab.line-height`. Foco: `tab.focus-ring.width`, `tab.focus-ring.offset`. Movimiento: `tab.transition-duration`, `tab.transition-easing`. Qué pinta cada uno lo dice su descripción en `tab.tokens.json`.

## Estados

| Estado | Qué pasa |
|---|---|
| Sin elegir | `state.selected` en `false`: la etiqueta en `text.body.secondary`, sin fondo y sin indicador. |
| Elegida | `state.selected` en `true`: la etiqueta en azul, en `text.selected`, y la línea del indicador debajo, del color de acción. Lo pone el Tabs con su `bindings.value`. |
| Hover y pulsado | En toda la pestaña: aparece el sombreado (`tab.<situación>.bg.hover` y `.active`), la etiqueta sin elegir se oscurece y el indicador de la elegida se oscurece en Coppel Light y se aclara en Coppel Dark. |
| Foco de teclado | El anillo `tab.<situación>.focus-ring`, de `tab.focus-ring.width`, por dentro de la pestaña, para que no lo corte la fila al desplazarse. |

No hay estado deshabilitado: si la vista no tiene nada, la pestaña sigue activa y la vista lo dice.

## Accesibilidad

- Rol `tab`, con `aria-selected` en la elegida y enlazado a su vista (`tabpanel`). El nombre accesible es `data.label`; `accessibility.label` solo si tiene que ser distinto.
- Con contador, `accessibility.countLabel` se lee detrás del nombre («Opiniones, 128 opiniones»), y la cifra que se ve no se lee aparte.
- Activar la pestaña con foco (`activate`) es elegirla: Intro o Espacio, cuando el Tabs no la elige al llegar con las flechas.
- La elegida no depende solo del color: lleva la línea del indicador. Los contrastes, en la guía del Tabs y en la del CounterBadge.
- El área que se pulsa es la pestaña entera, nunca menor que la mínima de cada plataforma.
- No se ha probado con lector de pantalla: esta guía no lo certifica.

## Decisiones

- 20/11/2026 · Sale del `.Tab` de producción (`status=Active`, con el texto y la línea en `Colors/Interactive/Primary`, y `status=Default`, en `Colors/Text/Text-soft`), sin cursor, pulsado ni foco: aquí se añaden los tres.
- ~~20/11/2026 · **La etiqueta elegida, más oscura y no azul; el azul, en la línea** (como Spectrum). Producción la pintaba en el azul de acción, y `action.secondary.text.default` se queda en 4,24:1 sobre `surface.background.primary` en Coppel Light: no llega al 4,5:1. Con `text.body.default` no baja de 7,85:1 en ningún fondo ni tema, y la línea del indicador, en `action.secondary.border.*`, da 3:1 o más contra las tres superficies (la regla del relleno de selección de /dsdd).~~ Sustituida el 15/12/2026 por la última de esta lista.
- 20/11/2026 · **El mismo peso elegida o no** (`font-weight.label`). Cambiar a seminegrita al elegir ensancha la pestaña y mueve las vecinas; la elegida ya tiene dos señales, el color y la línea.
- 20/11/2026 · **Sin icono** (decisión del responsable del DSDD): la etiqueta ya nombra la vista. Web lo tenía en la v2.0 de producción.
- 20/11/2026 · **El contador es un CounterBadge en línea** (decisión del responsable del DSDD, regla 31 de /dsdd): se pinta con sus tokens y la pestaña no los repite. Lleva `config.max` 999, para que «Opiniones 128» no se quede en «99+».
- 20/11/2026 · **Se parece al PaginationItem sin elegir, y no es composición.** `dsdd-composicion-fuente.mjs` acerca `tab.selected` (7 de 7) y `tab.unselected` (6 de 7) a `pagination-item.unselected`: comparten el fondo transparente con el sombreado del cursor y del pulsado y el anillo de foco, que son los semánticos de cualquier pieza que se pulsa sin relleno. El PaginationItem es parte del Pagination (`partOf`), no una variante pública, y la regla 31 de /dsdd no cuenta como composición el parecido de semánticos entre familias.
- 29/11/2026 · **También en iOS** (decisión del responsable del DSDD, CDS-T72): el Tabs de iOS deja de ser el control segmentado del sistema y la pestaña es la misma que en Android, con sus tokens y el CounterBadge en línea. Hasta hoy iOS iba en `not-applicable`.
- 15/12/2026 · **La etiqueta elegida, en azul** (CDS-T76), como el destino elegido del BottomNav y como en producción. El problema del 20/11 era el tono, no el
  azul: `text.selected` es un paso más oscuro que el azul de acción en Coppel Light y no baja de 4,88:1 en ningún fondo ni estado (6,40:1 en Coppel Dark).
  Con la etiqueta sin elegir solo se llevan 1,17:1 y 1,04:1: lo que distingue a la elegida sin depender del color sigue siendo la línea.
