# PaginationItem

## Definición

> **Borrador.** Propuesta de /dsdd (18/11/2026) sobre la celda `.IconButton` del Pagination de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de web.

El PaginationItem es un número del Pagination: lleva a esa página. **Nunca se usa suelto.** Quien sabe qué página se ve es el
Pagination: el número solo dice si es el de la página actual (`state.selected`).

En Figma, su máster se llama `.PaginationItem` y no aparece en el panel de recursos: se edita desde la instancia del Pagination.

Es **parte del Pagination** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía del Pagination. Su contrato
es la API de cada número, y se lee en la spec y en la ficha del Pagination.

## Variantes y jerarquías

El PaginationItem no tiene variantes. Su tamaño es el `config.size` del Pagination, y su situación la da él: página actual
(`state.selected`) o no.

## Anatomía

1. **Contenedor** (`container`): la píldora, de `pagination-item.size.<tamaño>.height` de alto y con un ancho mínimo igual a su alto (`pagination-item.size.<tamaño>.min-width`), radio `pagination-item.radius` y borde de `pagination-item.border-width`. Con una o dos cifras es un círculo; con tres o cuatro, crece con `pagination-item.size.<tamaño>.padding-horizontal` a cada lado. Fondo y borde en `pagination-item.<situación>.bg` y `.border`.
2. **Número** (`number`): `data.page`, centrado, en `pagination-item.<situación>.text`, con `pagination-item.size.<tamaño>.font-size`. En la página actual, en `pagination-item.selected-font-weight`; en las demás, en `pagination-item.font-weight`.

**Otros tokens del componente.** Tipografía: `pagination-item.font-family`, `pagination-item.line-height`. Foco: `pagination-item.focus-ring.width`, `pagination-item.focus-ring.offset`. Movimiento: `pagination-item.transition-duration`, `pagination-item.transition-easing`. Qué pinta cada uno lo dice su descripción en `pagination-item.tokens.json`.

## Estados

| Estado | Qué pasa |
|---|---|
| Sin elegir | `state.selected` en `false`: sin fondo y el número en `text.body.default`, en 400. |
| Página actual | `state.selected` en `true`: la píldora en `pagination-item.selected.bg`, con 3:1 o más contra las superficies en los dos temas, y el número en `text.body.inverse`, en 600, encima. Lo pone el Pagination con su `bindings.page`. |
| Hover y pulsado | En toda la píldora. Sin elegir, aparece el sombreado (`pagination-item.unselected.bg.hover` y `.active`); en la página actual, el relleno se oscurece en Coppel Light y se aclara en Coppel Dark. Al pulsar no se rellena de azul marino: se confundiría con la página actual. |
| Foco de teclado | El anillo `pagination-item.<situación>.focus-ring`, de `pagination-item.focus-ring.width`, alrededor de la píldora. |
| Deshabilitado | `state.disabled`: el número en gris (`action.neutral.text.disabled`, o el relleno gris si es la página actual), sin cursor ni pulsado y sin avisar. Gana a hover y pulsado. |

## Accesibilidad

- Rol `link`: un enlace a su página, o un botón si la página es un estado de la pantalla sin dirección propia (lo dice el documento de web).
- El nombre accesible es «Página» y el número («Página 3»); `accessibility.label` solo si tiene que ser distinto.
- La página actual lleva `aria-current="page"`: se anuncia como la página actual.
- Activar el número con foco (`activate`) es pulsarlo: Intro, y también Espacio si es un botón.
- La página actual no depende solo del color: la píldora rellena y el número en seminegrita. Los contrastes, en la guía del Pagination.
- El área que se pulsa es la de la píldora, nunca menor que la mínima de web.
- No se ha probado con lector de pantalla: esta guía no lo certifica.

## Decisiones

- 18/11/2026 · Sale de la celda `.IconButton` de producción (`State=default`, `selected`, `hover`, `pressed` y `disabled`). La v2.0 de producción añadió el cursor, el pulsado y el deshabilitado, y aquí se conservan los tres.
- 18/11/2026 · No es un IconButton, aunque producción la llame así: lleva un número y no un icono, tiene página actual y crece con el número. Su forma es una píldora con un ancho mínimo igual a su alto: con una o dos cifras, el círculo de producción.
- 18/11/2026 · `State=selected` pasa a `state.selected`, el nombre de la norma para la opción elegida de un grupo (BottomNavItem, SelectionCardOption).
- 18/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
