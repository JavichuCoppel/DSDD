# SelectionCard

## Definición

> **Borrador.** Propuesta de /dsdd (15/11/2026) sobre el ToggleButton de Android e iOS de producción, que se toma como inventario de casos y no como modelo. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

La SelectionCard permite elegir una sola opción entre pocas excluyentes, presentadas como tarjetas: al elegir una, la que estaba
elegida deja de estarlo. Cada tarjeta es una SelectionCardOption (`selection-card-option`), que solo existe dentro del grupo: el grupo
guarda la tarjeta elegida, avisa del cambio, mueve la selección con las flechas y lleva la leyenda, la ayuda y el error.

```ejemplo
vertical icon description helper: Ingresos mensuales
```

Hace lo mismo que un RadioGroup, con más superficie: se usa cuando cada opción necesita un icono o una descripción para entenderse,
y cuando son pocas. Si las opciones se entienden con una o dos palabras, es un RadioGroup. Si se pueden elegir varias, son casillas
(CheckboxGroup). Si lo que se hace es encender o apagar una función, es un Switch.

## Casos de uso

- Elegir un tramo en un simulador o un formulario de perfil: ingresos mensuales, edad aproximada o historial crediticio, con su `data.helperText` para decir para qué se pide.
- Elegir un tipo de producto o de plan con lo que lo distingue en la descripción: «Elige tu crédito ideal», con Nómina y Consumo.
- Responder una pregunta cerrada que decide el resto del recorrido, como «¿Eres cliente Coppel?», con `config.orientation` `horizontal`.

## Cuándo usarlo

```ejemplo
horizontal sm: Edad aproximada
```

- Para elegir una sola opción entre pocas excluyentes, dos como mínimo, cuando cada una necesita un icono o una descripción para entenderse.
- Cada tarjeta es una SelectionCardOption, y las tarjetas solo viven dentro de un grupo.
- La leyenda dice qué se elige, y el título de cada tarjeta dice una opción, sin punto final.
- Las tarjetas de un grupo, con el mismo tamaño, la misma colocación y la misma estructura: todas con icono o ninguna, todas con descripción o ninguna.
- El icono ilustra la opción con un objeto concreto, y se entiende sin el texto como el texto sin el icono; si una opción no tiene un objeto que la ilustre, ninguna tarjeta lleva icono.
- `config.required` con su `data.errorText` cuando hay que elegir para continuar.

## Cuándo no usarlo

- Para elegir varias opciones: eso son casillas, un CheckboxGroup.
- Para encender o apagar una función: eso es un Switch.
- Para cambiar entre vistas de la misma pantalla: eso son pestañas.
- Botones, enlaces o controles dentro de una tarjeta: dos cosas que se pulsan una dentro de otra.
- Para muchas opciones o de una sola palabra sin descripción: eso es un RadioGroup o un desplegable.
- El color como única señal de la tarjeta elegida o del error: el indicador y `data.errorText` lo dicen sin color.
- Para elegir la talla, el color o el modelo de un producto antes de comprarlo: eso es un VariantSelector.

## Variantes y jerarquías

La SelectionCard no tiene variantes. Cambian su orientación (`config.orientation`: `vertical` u `horizontal`), la colocación del
contenido de sus tarjetas (`config.layout`: `inline` o `stacked`), su tamaño (`config.size`: `sm` y `md`) y su situación
(`bindings.value`, `state.invalid` y `state.disabled`).

```ejemplo
vertical icon description: En columna
horizontal icon description: En fila
horizontal stacked icon: Con el icono encima
```

En los ejemplos pintados de esta guía, la primera palabra es la situación del grupo (`vertical`, `horizontal` o `invalid`, en columna), no una variante.

| Orientación | Separación | Cuándo |
|---|---|---|
| `vertical` | `selection-card.gap.vertical` | Por defecto. Tarjetas a todo el ancho, con descripciones de una o dos líneas. |
| `horizontal` | `selection-card.gap.horizontal` | Opciones cortas que se comparan de un vistazo, como tramos o «Sí» y «Todavía no». Las tarjetas tienen el mismo ancho y pasan a la línea siguiente si no caben. |

| Colocación | Cuándo |
|---|---|
| `inline` | Por defecto. El icono a la izquierda y los textos alineados a la izquierda: se leen bien en columna. |
| `stacked` | El icono encima y todo centrado: para tarjetas en fila con títulos cortos. |

| Tamaño | Relleno | Título | Cuándo |
|---|---|---|---|
| `sm` | `selection-card-option.size.sm.padding-vertical` | `font-size.body.md` | Rejillas densas de etiquetas cortas, como los tramos de edad en fila. |
| `md` | `selection-card-option.size.md.padding-vertical` | `font-size.body.lg` | Por defecto. |

## Anatomía

```ejemplo
vertical icon description helper: Leyenda
```

1. **Contenedor** (`container`): el grupo entero. Se anuncia como un solo grupo de radios.
2. **Leyenda** (`legend`): `data.label`, en `selection-card.legend.text` y `selection-card.legend-font-weight`. Con `config.labelHidden` no se ve.
3. **Opciones** (`options`): las tarjetas, dos como mínimo, separadas por `selection-card.gap.<orientación>`. Cada una es una `selection-card-option`, con su guía.
4. **Texto de ayuda** (`helper-text`): opcional, con `data.helperText`. Va debajo de las tarjetas.
5. **Texto de error** (`error-text`): `data.errorText`, con `state.invalid`. Ocupa el lugar del texto de ayuda, en `selection-card.error.text`.

**Otros tokens del componente.** Tipografía: `selection-card.legend-font-size`, `selection-card.helper-font-size`, `selection-card.helper-font-weight`, `selection-card.font-family`, `selection-card.line-height`. Medidas: `selection-card.legend-gap`, `selection-card.text-gap`. Color: `selection-card.helper.text.default`, `selection-card.helper.text.disabled`. Qué pinta cada uno lo dice su descripción en `selection-card.tokens.json`.

## Estados

```ejemplo
vertical description: Con una elegida
invalid description: Con error
vertical description disabled: Deshabilitado
```

| Estado | Qué pasa |
|---|---|
| Sin elegir | `bindings.value` vacío: ninguna tarjeta elegida, todas con el indicador vacío. Es como empieza el grupo si quien lo usa no da un valor. |
| Con una elegida | `bindings.value` con el valor de una tarjeta: esa tarjeta, con el punto del indicador, el borde `border.selected` más grueso y el fondo `surface.selected`. Al pulsar otra se emite `onValueChange` con su valor. |
| Error | `state.invalid`: todas las tarjetas pasan a su borde de error y `data.errorText` sustituye al texto de ayuda. |
| Deshabilitado | `state.disabled`: todo el grupo en gris, sin interacciones ni `onValueChange`. Gana al error. Una tarjeta sola se deshabilita con `state.disabled` de la SelectionCardOption. |
| Hover, pulsado y foco | Son de cada tarjeta: los describe la guía de la SelectionCardOption. |

## Accesibilidad

- Rol `radiogroup`, con la leyenda como nombre accesible, también con `config.labelHidden`. `accessibility.label` solo si tiene que ser distinto.
- Teclado: Tab entra en el grupo por la tarjeta elegida, o por la primera si no hay ninguna, y Tab sale del grupo. Las flechas mueven el foco a la tarjeta siguiente o anterior y la eligen (`navigate` y `select`), y saltan las deshabilitadas. Espacio elige la tarjeta con foco si no está elegida.
- Cada tarjeta se anuncia como un radio, con su título como nombre, su descripción y su posición («2 de 4»). El icono es decorativo.
- El texto de ayuda y el de error se anuncian con el grupo.
- Nada depende solo del color (WCAG 1.4.1): la elegida lleva el punto del indicador y un borde más grueso, y el error lo explica `data.errorText` con palabras.
- Contraste medido con la fórmula de WCAG 2.2 sobre la fuente v2.11.0, en Coppel Light y Coppel Dark: el borde sin elegir (`field.border.strong`) da al menos 3,22:1 sobre las tres superficies, y el de la elegida (`border.selected`), 4,68:1 en Light y 5,55:1 en Dark sobre `surface.selected`.
- No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 15/11/2026 · **La descripción de la tarjeta, en `font-weight.body`.** Es el peso de todo el texto de cuerpo del sistema. Con Sharp Sans pinta menos tinta que el Poppins Regular de producción (el 66 %, medido en el Alert), pero cambiarlo solo aquí haría la tarjeta distinta del resto. Si hace falta más peso en el cuerpo, se decide para todo el sistema, en `font-weight.body`.
- 15/11/2026 · Sale del ToggleButton de Android e iOS de producción (36 variantes en cada uno), que se toma como inventario de casos y no como modelo, por la regla 2 de /dsdd. En Web, buscado por nombre de página, no hay una página del componente; sí las tarjetas de cobertura de PISyS, que se eligen igual.
- 15/11/2026 · **El nombre es SelectionCard, no ToggleButton.** Un toggle button enciende o apaga algo (el `ToggleButton` de Android, el `aria-pressed` de la web), y en producción se usa para elegir una opción entre varias. El nombre lo fija el plan de los campos de entrada (fase F8).
- 15/11/2026 · **Dos componentes: la SelectionCard, que es el grupo y el que se usa, y la SelectionCardOption, su tarjeta (`partOf`)**, como el RadioGroup y el Radio, y como Chakra (`RadioCard.Root` y `RadioCard.Item`) y Mantine (`Radio.Group` y `Radio.Card`). Cada tarjeta tiene su icono, su título, su descripción y su deshabilitado: sin contrato propio, esas propiedades no tendrían sitio.
- 15/11/2026 · **Solo selección única.** Un `config.selectionMode` no cabe en la norma: el contrato tiene un solo rol (`radiogroup` o `group`) y un solo tipo de `bindings.value` (`string` o `list`), y cambiar de modo cambia los dos. Es el mismo criterio que separa el RadioGroup del CheckboxGroup en esta fuente y que fija el plan («componente aparte cuando cambia la API»). Todos los casos de producción eligen una. Si Coppel necesita elegir varias con tarjetas, será otro componente, con rol de casillas: está en `openQuestions`.
- 15/11/2026 · **La elegida se ve con tres señales y no solo con el color** (WCAG 1.4.1): el punto del indicador, un borde más grueso (`selection-card-option.border-width-selected`) en `border.selected` y el fondo `surface.selected`. En producción, la secundaria solo cambiaba el color del borde y el peso del título, y la primaria solo pasaba a fondo amarillo. Es el modelo de Chakra (`RadioCard`) y de Mantine (`Radio.Card` con su indicador).
- 15/11/2026 · **El indicador está en todas las tarjetas**, vacío en las no elegidas: dice antes de pulsar que se elige una sola. Es un círculo con punto, como el del Radio y con sus mismos semánticos, y lo dibuja el componente.
- 15/11/2026 · **Fuera la variante `primary` de producción** (fondo gris sin borde y elegida en amarillo de marca). El gris sobre blanco no delimita la tarjeta (`#F3F3F3`, 1,11:1; WCAG 1.4.11), y el amarillo no es un semántico de selección: hacerlo sería crear un rol nuevo para repetir lo que ya dicen `border.selected` y `surface.selected`. Queda un solo aspecto, el de la `secondary`. La jerarquía que daban las dos (`primary` para las opciones de primer nivel y `secondary` para las de menor relevancia) la dan la leyenda y el orden en la pantalla, no el color de la tarjeta.
- 15/11/2026 · **Borde sin elegir en `field.border.strong`**, como la Card `outline`: 5,33:1 sobre `surface.raised` y 3,22:1 sobre `surface.background.primary` en Light, y 4,04:1 en Dark. El `#C9C9C9` de producción no llegaba a 3:1 sobre blanco: da 1,66:1.
- 15/11/2026 · **El cursor y el pulsado cambian el borde, no el fondo.** `surface.selected` tiene el mismo valor que `surface.states.hover-subtle` en Coppel Light: con el fondo de hover, una tarjeta sin elegir se vería elegida con el cursor encima.
- 15/11/2026 · **El título no cambia de peso al elegir**: va siempre en `font-weight.label`, como las etiquetas del Radio y del Checkbox. En producción pasaba a negrita y el texto se movía.
- 15/11/2026 · `size` `body`, `small` y `caption` pasan a `config.size` `sm` y `md`: el título en `font-size.body.md` y `font-size.body.lg`. Fuera `caption`: un título de 12 px no se lee bien en una tarjeta que se pulsa.
- 15/11/2026 · `view` `list` y `mosaic` pasan a `config.layout` `inline` y `stacked`, que dicen dónde va el icono. Cómo se colocan las tarjetas lo dice `config.orientation`, el nombre del RadioGroup.
- 15/11/2026 · **Fuera el spot de producción** (`showSpot`, una ilustración de 48 px): compite con el título y duplica el alto de la tarjeta en una rejilla. La tarjeta lleva un icono de la librería (`data.icon`).
- 15/11/2026 · **Nada que se pulse dentro de una tarjeta.** La tarjeta de cobertura de Web lleva «Ver más detalles» dentro: son dos destinos uno dentro de otro. El detalle va fuera de la tarjeta o en otra pantalla, como en la Card.
- 15/11/2026 · Los usos de la documentación de iOS («encender o apagar una función», «Modo oscuro», «alternar entre la vista de cuadrícula y la de lista») no son de este componente: lo primero es un Switch y lo segundo, pestañas. Van a «Cuándo no usarlo».
- 15/11/2026 · **En las apps, la tarjeta mide al menos lo que su área táctil**, como la opción del RadioGroup: una `sm` sin descripción, con su relleno y una línea de título, queda por debajo del mínimo de Android, y crece hasta él con el contenido centrado. Así su área nunca sale de la tarjeta ni entra en la vecina.
- 15/11/2026 · El tamaño de cada tarjeta no se fija a mano: crece hacia abajo con su contenido y, en fila, todas toman el ancho de la columna. Es lo que decía la documentación de producción («no debe deformarse con un resize vertical»).
- 15/11/2026 · Todas estas decisiones son propuesta de /dsdd, con su regla 2. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 17/11/2026 · **Hasta cuatro tarjetas.** Con más, un RadioGroup o un Select: las tarjetas se comparan de un vistazo solo si caben a la vez.
- 18/11/2026 · **El icono ilustra la opción con un objeto concreto** (CDS-T46; contrastado con Apple HIG y WCAG 1.1.1). Si una opción no tiene un objeto que la ilustre, el grupo va sin iconos, como ya pedía «todas con icono o ninguna».
- 23/11/2026 · **Cuándo va el VariantSelector** (CDS-T56, propuesta de /dsdd): la talla, el color o el modelo de un producto antes de comprarlo se eligen con un VariantSelector, no con una SelectionCard. Va en «Cuándo no usarlo» y en `rules.never`. Contrato 0.2.3.
