# BottomNavItem

## Definición

> **Borrador.** Propuesta de /dsdd (16/11/2026) sobre el `_Nav` del BottomNav de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El BottomNavItem es un destino del BottomNav: el icono y la etiqueta de una sección de la app, con la píldora que dice si es la
sección que se ve y, si hace falta, un CounterBadge. **Nunca se usa suelto.** Quien sabe qué destino está elegido es la barra: el
destino solo dice si es el elegido (`state.selected`).

En Figma, su máster se llama `.BottomNavItem` y no aparece en el panel de recursos: se edita desde la instancia del BottomNav.

Es **parte del BottomNav** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía de la barra. Su contrato es
la API de cada destino, y se lee en la spec y en la ficha del BottomNav.

## Variantes y jerarquías

El BottomNavItem no tiene variantes ni tamaños. Su situación la da la barra: elegido (`state.selected`) o no. Su contador elige entre
la cifra y el punto del CounterBadge con `config.counterVariant`.

## Anatomía

1. **Contenedor** (`container`): la columna entera del destino, del ancho que le toca en la barra. Se pulsa en cualquier punto, no solo en el icono. Arriba, `bottom-nav-item.padding-top`; abajo, `bottom-nav-item.padding-bottom`.
2. **Indicador** (`indicator`): la píldora de `bottom-nav-item.indicator-width` por `bottom-nav-item.indicator-height` y radio `bottom-nav-item.radius`, en `bottom-nav-item.<situación>.indicator.bg`. Rellena en el destino elegido; transparente en los demás, salvo con el cursor encima o al pulsar.
3. **Icono** (`icon`): `data.icon`, de `bottom-nav-item.icon-size`, centrado en el indicador y en `bottom-nav-item.<situación>.indicator.icon`. Decorativo.
4. **Contador** (`counter`): opcional, con `data.count` mayor que 0. Es un CounterBadge, `number` o `dot` según `config.counterVariant`, anclado a la esquina superior final del icono con sus propios tokens (`counter-badge.*`).
5. **Etiqueta** (`label`): `data.label`, a `bottom-nav-item.gap` del indicador, centrada, en una línea, en `bottom-nav-item.<situación>.label.text` y con `bottom-nav-item.font-size`. Sin elegir, en `bottom-nav-item.font-weight`; elegida, en `bottom-nav-item.selected-font-weight`.

**Otros tokens del componente.** Tipografía: `bottom-nav-item.font-family`, `bottom-nav-item.line-height`. Movimiento: `bottom-nav-item.transition-easing`. Medidas: `bottom-nav-item.padding-horizontal`. Qué pinta cada uno lo dice su descripción en `bottom-nav-item.tokens.json`.

## Estados

| Estado | Qué pasa |
|---|---|
| Sin elegir | `state.selected` en `false`: indicador transparente, icono y etiqueta en `text.body.secondary`, etiqueta en 400. |
| Elegido | `state.selected` en `true`: indicador en `bottom-nav-item.selected.indicator.bg`, un azul claro, icono en `bottom-nav-item.selected.indicator.icon` encima, etiqueta en el color de acción y en 600. Lo pone la barra con su `bindings.value`. |
| Hover y pulsado | En todo el destino. El indicador toma `bottom-nav-item.<situación>.indicator.bg.hover` y `.active`: en el elegido cambia el icono y, al pulsar, también la píldora; en los demás aparece el sombreado. |
| Foco de teclado | El anillo `bottom-nav-item.<situación>.focus-ring`, de `bottom-nav-item.focus-ring.width`, alrededor del destino. |

## Accesibilidad

- Rol `tab`, con su estado, elegido o no, y su posición en la barra («2 de 5»). El nombre accesible es `data.label`; `accessibility.label` solo si tiene que ser distinto.
- El icono es decorativo y no se anuncia. El CounterBadge no se anuncia aparte: su `accessibility.countLabel` se añade al nombre del destino («Mi cuenta, 2 avisos nuevos»).
- Activar el destino con foco (`activate`) es pulsarlo: Intro o Espacio con teclado, y doble toque con el lector de pantalla.
- El estado elegido no depende solo del color: la etiqueta pasa a seminegrita, y la píldora la acompaña. Los contrastes, en la guía del BottomNav.
- Todo el destino responde al puntero: el área es la de la columna, nunca menor que la mínima de cada plataforma.
- No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 16/11/2026 · Sale del `_Nav` de producción (Android y iOS, `isActive` true o false). Es hijo del BottomNav y no se usa suelto: lo hacen así Compose (`NavigationBarItem` dentro de `NavigationBar`) y SwiftUI (`Tab` dentro de `TabView`). En Figma, su máster lleva un punto delante (`.BottomNavItem`), como el `_Nav` de producción.
- 16/11/2026 · El valor que identifica el destino es `data.value`, obligatorio y sin `part`, como el del Radio: es lo que recibe `onValueChange` de la barra.
- 16/11/2026 · `isActive` pasa a `state.selected`, el nombre de la norma para la opción elegida de un grupo (SelectionCardOption).
- 16/11/2026 · El contador es un CounterBadge (regla 31): sus tokens no se repiten aquí. `config.counterVariant` es su `config.variant`, y por defecto `dot`, como dice la guía del CounterBadge para una pestaña de la barra de navegación.
- 16/11/2026 · Sin estado deshabilitado: una sección a la que no se puede ir no es un destino. Material 3 lo admite; producción no lo tenía.
- 16/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 15/12/2026 · **La píldora del elegido, en `surface.selected`, y su icono en azul** (decisión del responsable del DSDD, CDS-T76). Por qué y con qué contrastes, en las decisiones del BottomNav.
