# SelectionCardOption

## Definición

> **Borrador.** Propuesta de /dsdd (15/11/2026) sobre el ToggleButton de Android e iOS de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

La SelectionCardOption es una tarjeta de una SelectionCard: un icono, un título, una descripción y el indicador de elegida. **Nunca se
usa suelta.** Sirve para elegir una opción entre varias, y quien sabe cuál está elegida es el grupo: la tarjeta solo dice si es la
elegida.

```ejemplo
selected icon description: Menos de $10,000
```

En Figma, su máster se llama `.SelectionCardOption` y no aparece en el panel de recursos: se edita desde la instancia de la SelectionCard.

Es **parte de la SelectionCard** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía del grupo. Su contrato
es la API de cada tarjeta, y se lee en la spec y en la ficha de la SelectionCard.

## Variantes y jerarquías

La SelectionCardOption no tiene variantes. Su tamaño y la colocación de su contenido los fija el grupo (`config.size`: `sm` y `md`, en
`selection-card-option.size.*`; `config.layout`: `inline` y `stacked`), y su situación la dan el grupo (`state.selected`,
`state.invalid`) y ella misma (`state.disabled`).

```ejemplo
selected sm icon description: Pequeña
selected md icon description: Mediana
selected stacked icon description: Con el icono encima
```

En los ejemplos pintados de esta guía, la primera palabra es la situación de la tarjeta (`unselected`, `selected`, `invalid` o `selected-invalid`), no una variante.

| Tamaño | Relleno | Icono | Indicador | Título | Descripción |
|---|---|---|---|---|---|
| `sm` | `selection-card-option.size.sm.padding-vertical` | `size.icon.md` | `selection-card-option.size.sm.indicator` | `font-size.body.md` | `font-size.body.sm` |
| `md` | `selection-card-option.size.md.padding-vertical` | `size.icon.lg` | `selection-card-option.size.md.indicator` | `font-size.body.lg` | `font-size.body.md` |

## Anatomía

```ejemplo
selected icon description: Título
```

1. **Contenedor** (`container`): la tarjeta entera, con `selection-card-option.<situación>.bg`, `selection-card-option.<situación>.border` y `selection-card-option.radius`. Se pulsa en cualquier punto.
2. **Icono** (`icon`): opcional, con `data.icon`, en `selection-card-option.<situación>.text`. A la izquierda de los textos con `inline` y encima con `stacked`. Es decorativo.
3. **Título** (`title`): `data.label`, en `selection-card-option.<situación>.text` y `selection-card-option.font-weight`.
4. **Descripción** (`description`): opcional, con `data.description`, en `selection-card-option.description.text`. Debajo del título.
5. **Indicador** (`indicator`): el círculo arriba a la derecha, con `selection-card-option.<situación>.indicator` y `selection-card-option.indicator-border-width`, y con el punto `selection-card-option.<situación>.dot` en la elegida. Lo dibuja el componente: no es un icono.

**Otros tokens del componente.** Tipografía: `selection-card-option.font-family`, `selection-card-option.description-font-weight`, `selection-card-option.line-height`. Movimiento: `selection-card-option.transition-duration`, `selection-card-option.transition-easing`. Medidas: `selection-card-option.text-gap`. Color: `selection-card-option.indicator-bg.default`, `selection-card-option.indicator-bg.disabled`. Qué pinta cada uno lo dice su descripción en `selection-card-option.tokens.json`.

## Estados

```ejemplo
unselected description: Sin elegir
selected description: Elegida
invalid description: Con error
unselected hover description: Con el cursor
selected focus description: Con foco
unselected disabled description: Deshabilitada
```

| Estado | Qué pasa |
|---|---|
| Sin elegir | `state.selected` en `false`: fondo `surface.raised`, borde `field.border.strong` de `selection-card-option.border-width` e indicador vacío. |
| Elegida | `state.selected` en `true`: fondo `surface.selected`, borde `border.selected` de `selection-card-option.border-width-selected` e indicador con su punto. El grosor de más se dibuja hacia dentro: el contenido no se mueve. Lo pone el grupo con su `bindings.value`. |
| Error | `state.invalid`, que pone el grupo: borde e indicador, y el punto si es la elegida, en `border.states.error.deep`. La elegida cambia además su fondo a `selection-card-option.selected-invalid.bg`. Con el cursor, el borde y el indicador pasan a un rojo más vivo, y al pulsar, al tono del borde de mayor contraste. El texto de error es del grupo. |
| Deshabilitada | `state.disabled`: fondo, borde y textos en gris, sin interacciones, y el foco la salta. Gana al error. |
| Hover y pulsado | En toda la tarjeta. Cambian el borde y el indicador (`border.states.hover` y `border.states.active`), no el fondo: el fondo de hover sería igual al de la elegida. |
| Foco de teclado | El anillo `selection-card-option.<situación>.focus-ring` alrededor de la tarjeta, a `selection-card-option.focus-ring-offset`. |

## Accesibilidad

- Rol `radio`, con su estado: elegida o sin elegir. El nombre accesible es `data.label`, y la descripción se anuncia detrás; `accessibility.label` solo si tiene que ser distinto. El icono no se anuncia.
- El teclado es del grupo: las flechas pasan de una tarjeta a otra y la eligen. Espacio elige la tarjeta con foco (`select`).
- Toda la tarjeta responde al puntero: el área es la de la tarjeta, y nunca menor que la mínima de cada plataforma.
- El orden de lectura es el visual: título, descripción y estado.
- La elegida no depende solo del color: el punto del indicador y el borde más grueso la distinguen también en escala de grises.
- Contraste medido con la fórmula de WCAG 2.2 sobre la fuente v6.10.0: el título da 11,12:1 sobre `surface.selected` en Light y 15,29:1 en Dark, y la descripción, 5,92:1 y 9,57:1. El borde de la elegida, 4,68:1 y 6,23:1 sobre su fondo. Lo deshabilitado está exento (WCAG 1.4.3).
- No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 15/11/2026 · Sale del ToggleButton de producción. Es hija de la SelectionCard y no se usa suelta. En Figma, su máster lleva un punto delante (`.SelectionCardOption`) para que no salga en el panel de recursos, como el `.Radio`.
- 15/11/2026 · El indicador y su punto son formas del componente, no iconos, como el control del Radio, y usan sus mismos semánticos.
- 15/11/2026 · Arriba a la derecha, en las dos colocaciones: no mueve el icono ni los textos al elegir, y la tarjeta se lee igual elegida o no. Es donde lo ponen Chakra (`RadioCard.ItemIndicator`) y Mantine (`Radio.Indicator` dentro de `Radio.Card`).
- 15/11/2026 · El valor que identifica cada tarjeta es `data.value`, obligatorio y sin `part`: no se pinta. Es el del Radio.
- 15/11/2026 · El 2,49:1 que la documentación de accesibilidad de producción daba como fallo (`#8C8C8C` sobre `#DEDEDE`) es el de un texto deshabilitado, que WCAG 1.4.3 exime; con la fórmula de WCAG da 2,50:1. La tarjeta deshabilitada usa los semánticos de deshabilitado de los campos (`field.bg.disabled`, `field.border.disabled` y `text.disabled`), como el Radio y el Checkbox.
- 15/11/2026 · Título en `font-weight.label` (600) en todos los estados. En producción, Poppins Regular a 16, 14 y 12 px, y en negrita al elegir.
- 15/11/2026 · Todas estas decisiones son propuesta de /dsdd, con su regla 2. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 15/12/2026 · **La elegida con error, sobre el fondo de error suave** (CDS-T76). Con el azul de elegida y el borde rojo, la tarjeta decía dos cosas a la vez. En `surface.states.error.subtle` el título da 14,53:1 en Coppel Light y 13,25:1 en Dark, la descripción 7,73:1 y 8,29:1, y el borde, 6,64:1 y 9,69:1. La distinguen de las demás el punto y el borde grueso, no el fondo.
- 15/12/2026 · **Con error, el cursor y el pulsado también se ven** (CDS-T76). El borde no cambiaba en ninguno de los dos. El cursor pasa a `icon.states.error.strong` y el pulsado a `border.contrast`: 4,88:1 y 13,58:1 sobre la tarjeta en Coppel Light, 6,12:1 y 8,20:1 en Dark.
