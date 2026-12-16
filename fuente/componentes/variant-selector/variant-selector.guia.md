# VariantSelector

## Definición

> **Borrador.** Propuesta de /dsdd (23/11/2026) sobre el SizeChip de Android e iOS y el ColorSelector de Android e iOS Retail de producción, que se toman como inventario de casos y no como modelo. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El VariantSelector permite elegir la variante de un producto antes de comprarlo: su talla, su color, su capacidad, su modelo o versión,
o su material o acabado. Se elige una sola, y al elegir otra la anterior deja de estarlo. Cada opción es una VariantSelectorOption
(`variant-selector-option`), que solo existe dentro del grupo: el grupo guarda la opción elegida, avisa del cambio, mueve la selección
con las flechas, escribe la elegida junto a la leyenda («Talla: M») y lleva la ayuda y el error.

```ejemplo
text price soldOut helper: Talla
```

Hace lo mismo que un RadioGroup, con la forma que la persona espera en una ficha de producto: cajas pequeñas en fila para los nombres
cortos y muestras de color para el color. Si lo que se elige no es una variante del producto (un plazo, un método de envío), es un
RadioGroup o una SelectionCard. Si se marcan varias para filtrar una lista, son Tags.

## Casos de uso

- **Talla** en la ficha de producto de ropa y calzado («Talla: 26»), con el precio debajo de cada talla si cambia con ella y las agotadas tachadas.
- **Color**, con muestras («Color: Azul marino»): la elegida se dice con palabras en la leyenda.
- **Capacidad** de un celular o una memoria («128 GB») y **modelo o versión** («Wi-Fi», «Wi-Fi + Celular»), con opciones de texto.
- **Material o acabado**: con opciones de texto si se reconoce por su nombre («Piel», «Tela»), y con muestras con imagen si se reconoce por cómo se ve («Acabado: Nogal», «Mármol blanco»).
- Un grupo por cada cosa que se elige, en el orden en que cambia el resto: primero el color y después la talla, si la talla disponible depende del color.

## Cuándo usarlo

```ejemplo
swatch: Color
```

- Para elegir la variante de un producto antes de comprarlo: su talla, su color, su capacidad, su modelo o versión, o su material o acabado.
- Cada opción es una VariantSelectorOption, y las opciones solo viven dentro de un grupo.
- Un grupo por cada cosa que se elige, con su leyenda siempre visible: «Talla», «Color».
- El color, un estampado o un acabado que se reconoce por cómo se ve, con `config.type` `swatch`; todo lo demás, con `text`.
- Una variante agotada, o que no existe en la combinación elegida, se queda en su sitio, tachada, y no se elige: la lista no cambia al elegir en otro grupo.
- `config.required` con su `data.errorText` cuando hay que elegir antes de agregar al carrito.

## Cuándo no usarlo

- Para filtrar una lista de productos: eso son Tags.
- Para elegir algo que no es una variante del producto, como un plazo o un método de envío: eso es un RadioGroup o una SelectionCard.
- Con más de doce opciones: eso es un Select.
- Una variante agotada, o que no existe en la combinación elegida, escondida o movida al final: la persona tiene que ver que existe y que no hay.
- El color como única señal de la opción elegida o de la agotada: el borde, el tachado y el nombre en la leyenda lo dicen sin color.
- `disabled` para decir que una variante se agotó: eso es `state.soldOut` de la opción.
- «Avísame cuando haya» ni otra acción dentro del grupo: si la ficha la necesita, va fuera del componente.

## Variantes y jerarquías

El VariantSelector no tiene variantes. Lo que cambia es la forma de sus opciones (`config.type`), igual para todas las del grupo, y su
situación (`bindings.value`, `state.invalid` y `state.disabled`).

```ejemplo
text soldOut: Talla
text price: Talla
swatch: Color
```

En los ejemplos pintados de esta guía, la primera palabra es la forma del grupo (`text` o `swatch`) o el error (`invalid`), no una variante.

| Tipo | Qué se elige | Cómo es cada opción |
|---|---|---|
| `text` | Talla, capacidad, modelo o versión, material o acabado. Por defecto. | Una caja con el nombre y, si cambia con la variante, su precio debajo. Mide al menos `variant-selector-option.min-width` por `variant-selector-option.min-height`, y crece con un nombre largo («Extra grande»). |
| `swatch` | Color, y un estampado o un acabado que se reconoce por cómo se ve (madera, mármol). | Un círculo de `variant-selector-option.swatch-size` con el color del catálogo (`data.swatch`) o con su imagen (`data.swatchImage`), en un área de `variant-selector-option.swatch-target`. El nombre no se ve en la muestra: lo escribe la leyenda al elegirla y lo anuncia el lector de pantalla. |

Los tipos son dos y no cinco porque lo que cambia el dibujo es si la variante se reconoce por su nombre o por cómo se ve: una capacidad,
un modelo o un material son nombres, como una talla. Qué se elige lo dice `data.label`.

Las opciones van en fila y, si no caben, pasan a la línea siguiente, separadas `variant-selector.gap.text` o `variant-selector.gap.swatch`
en las dos direcciones. Nunca se desplazan en horizontal: así todas, también las agotadas, se ven a la vez.

## Anatomía

```ejemplo
text price soldOut helper: Talla
```

1. **Contenedor** (`container`): el grupo entero. Se anuncia como un solo grupo de radios.
2. **Leyenda** (`legend`): `data.label`, en `variant-selector.legend.text`, `variant-selector.legend-font-size` y `variant-selector.legend-font-weight`. Siempre visible: es el nombre accesible del grupo.
3. **Elegida** (`value`): con una opción elegida, su `data.label`, detrás de la leyenda y de dos puntos («Talla: M»), separada `variant-selector.value-gap`, en `variant-selector.value.text` y `variant-selector.value-font-weight`. Lo escribe el componente: quien lo usa no lo da.
4. **Opciones** (`options`): de dos a doce VariantSelectorOption en fila, separadas `variant-selector.gap.<tipo>`, a `variant-selector.legend-gap` de la leyenda. Cada una tiene su guía.
5. **Texto de ayuda** (`helper-text`): opcional, con `data.helperText`, debajo de las opciones, en `variant-selector.helper.text`.
6. **Texto de error** (`error-text`): `data.errorText`, con `state.invalid`. Ocupa el lugar del texto de ayuda, en `variant-selector.error.text`.

**Otros tokens del componente.** Tipografía: `variant-selector.helper-font-size`, `variant-selector.helper-font-weight`, `variant-selector.font-family`, `variant-selector.line-height`. Medidas: `variant-selector.text-gap`. Qué pinta cada uno lo dice su descripción en `variant-selector.tokens.json`.

## Estados

```ejemplo
text price soldOut: Talla
invalid: Talla
text soldOut disabled: Talla
```

| Estado | Qué pasa |
|---|---|
| Sin elegir | `bindings.value` vacío: ninguna opción elegida y la leyenda sola («Talla»). Es como empieza el grupo si quien lo usa no da un valor. |
| Con una elegida | `bindings.value` con el valor de una opción: esa opción con el borde `border.selected` más grueso y el fondo `surface.selected` (o el anillo, en una muestra), y su nombre junto a la leyenda («Talla: M»). Al pulsar otra se emite `onValueChange` con su valor. |
| Con agotadas | Las opciones con `state.soldOut` de la VariantSelectorOption, tachadas y apagadas en su sitio: las agotadas y las que no existen en la combinación elegida en otro grupo (una talla que no se fabrica en ese color). La lista no cambia al elegir en otro grupo: solo cambia cuáles van tachadas. Una agotada no recibe el foco: las flechas y Tab la saltan, y el lector de pantalla la anuncia al recorrer la página. Pulsarla no hace nada. |
| Todas agotadas | Todas las opciones tachadas, en su sitio, y ninguna recibe el foco. Que no hay existencias lo explica la ficha, fuera del componente. |
| Error | `state.invalid`: se intentó continuar sin elegir. Las opciones sin elegir pasan a su borde de error y `data.errorText` sustituye al texto de ayuda. Desaparece al elegir. |
| Deshabilitado | `state.disabled`: todo el grupo apagado, sin interacciones ni `onValueChange`. Gana al error y también apaga las agotadas, que conservan su tachado. La muestra y el precio se atenúan con `variant-selector-option.disabled-opacity`. |
| Hover, pulsado y foco | Son de cada opción: los describe la guía de la VariantSelectorOption. |

## Accesibilidad

- Rol `radiogroup`, con la leyenda como nombre accesible. Solo la leyenda («Talla»), no la elegida: la elegida ya la anuncia su radio, y con las dos se oiría dos veces.
- Teclado: Tab entra en el grupo por la opción elegida, o por la primera que se puede elegir, y Tab sale del grupo. Las flechas mueven el foco a la opción siguiente o anterior y la eligen (`navigate` y `select`), y saltan las agotadas y las deshabilitadas. Espacio elige la opción con foco si no está elegida.
- Cada opción se anuncia como un radio, con su nombre, su precio si lo lleva, «agotada» si lo está, y su posición («3 de 6»). Una muestra se anuncia por el nombre del color: la muestra en sí no se anuncia.
- El texto de ayuda y el de error se anuncian con el grupo. Al intentar continuar sin elegir, el foco va a la primera opción que se puede elegir, para que el error se oiga y se vea aunque el grupo esté lejos del botón.
- Nada depende solo del color (WCAG 1.4.1): la elegida lleva un borde más grueso o un anillo, y su nombre sale escrito en la leyenda; la agotada, el tachado y, con precio, «Agotada»; el error, `data.errorText`.
- Contraste medido con la fórmula de WCAG 2.2 sobre la fuente v6.21.1, en Coppel Light y Coppel Dark: la leyenda y los textos, con `validar.mjs`; el borde de la elegida (`border.selected`) da 4,68:1 en Light y 6,23:1 en Dark sobre `surface.selected`, y el anillo de la muestra elegida, 4,24:1 o más en Light y 4,31:1 o más en Dark sobre las tres superficies (el control positivo, los 4,68:1 de la SelectionCard, sale igual).
- No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 23/11/2026 · Sale del SizeChip de Android e iOS (talla, con precio y con la oferta en rojo, y agotada) y del ColorSelector de Android e iOS Retail (de una a ocho muestras; normal, elegida y desactivada), que se toman como inventario de casos y no como modelo, por la regla 2 de /dsdd. Web no tiene este componente en producción. Que talla y color vayan en un mismo componente con tipo lo decidió el responsable del DSDD el 15/11/2026 (`_por-plataforma.md`, filas SizeChip y ColorSelector).
- 23/11/2026 · **Lo que se elige: talla, color, capacidad, modelo o versión, y material o acabado** (responsable del DSDD, 22/11/2026). **Una variante agotada se ve tachada y no se elige** (responsable del DSDD, 22/11/2026).
- 23/11/2026 · **Dos tipos de opción, no cinco: `text` y `swatch`.** El tipo es la forma de la opción, no la lista de lo que se elige: una talla, una capacidad, un modelo y un material se reconocen por su nombre y se dibujan igual; el color se reconoce por el color. La lista de lo que se elige es contenido (`data.label`), y así una sexta (el sabor, la medida de una cama) no pide un tipo nuevo.
- 23/11/2026 · **Dos componentes: el VariantSelector, que es el grupo, y la VariantSelectorOption, su opción (`partOf`)**, como el RadioGroup y el Radio y la SelectionCard y su opción. Cada opción tiene su valor, su nombre, su color, su precio y su agotada: sin contrato propio, esas propiedades no tendrían sitio, porque una `list` de `config` solo lleva textos o números.
- 23/11/2026 · **Grupo de radios, no botones de alternar**: es el patrón de grupo de radios de WAI-ARIA, el de React Aria (`RadioGroup`) y el de los selectores de variante de Shopify Polaris y Spectrum (`SwatchGroup`). En Android, `selectableGroup` con `selectable` y `Role.RadioButton`; en iOS, un grupo con el rasgo de botón y el de elegido.
- 23/11/2026 · **La leyenda, siempre visible, con la elegida al lado** («Color: Azul marino»), como en producción. En las muestras es la única señal escrita del color que se ve (WCAG 1.4.1): por eso no hay `config.labelHidden`. Los dos puntos los pone el componente cuando hay una elegida; `data.label` va sin ellos.
- 23/11/2026 · **El nombre del color no va debajo de cada muestra.** Producción tenía las dos formas. Con el nombre debajo, ocho muestras no caben en una fila de teléfono y los nombres largos se cortan; sin él, la leyenda dice el de la elegida y el lector de pantalla los de todas. Si una pantalla necesita comparar colores por su nombre antes de elegir, es una opción de texto.
- 23/11/2026 · **La elegida se ve como la SelectionCard**: en una caja, el borde más grueso (`variant-selector-option.border-width-selected`) en `border.selected` y el fondo `surface.selected`; en una muestra, un anillo en `border.selected` separado de ella por `variant-selector-option.swatch-ring-offset`, así que se mide contra la superficie y no contra el color de la muestra, que puede ser cualquiera. Fuera el relleno amarillo de producción: el amarillo no es un semántico de selección (la misma decisión de la SelectionCard, 15/11/2026).
- 23/11/2026 · **Las opciones se envuelven en filas en las tres plataformas, nunca en carrusel.** El carrusel de iOS escondía opciones (y agotadas) fuera de la pantalla, y una talla que no se ve no se compara. Hasta doce opciones; con más, un Select. Producción llega a ocho muestras y a seis tallas por fila.
- 23/11/2026 · **El error, como el del RadioGroup**: `data.errorText` debajo de las opciones, en el lugar de la ayuda, y el borde de error en las opciones sin elegir. En producción iba pegado a la leyenda dentro de un marco rojo, y sustituía a la ayuda («El precio varía por talla»): la leyenda y la ayuda son textos distintos y el error no borra la pregunta. El texto sigue `contenido/mensajes-de-error`: dice qué hacer («Elige una talla para agregar al carrito»).
- 23/11/2026 · **Una variante que no existe en la combinación elegida se enseña tachada, como agotada, y la lista no cambia al cambiar de color** (responsable del DSDD, 23/11/2026). Es `state.soldOut` de la opción, sin un estado aparte: para quien compra, las dos se ven y se comportan igual, y una lista que cambia de largo al elegir el color mueve las tallas de sitio.
- 23/11/2026 · **Sin «Avísame cuando haya», por ahora** (responsable del DSDD, 23/11/2026). No es una parte del componente. Si la ficha lo necesita, va fuera del grupo, porque nada se pulsa dentro de una opción.
- 23/11/2026 · **Con todas las variantes agotadas, todas van tachadas y la ficha explica que no hay existencias** (responsable del DSDD, 23/11/2026). El grupo no cambia: el aviso es de la ficha, con su Badge «Producto agotado» (`badge.guia.md:21`).
- 23/11/2026 · **Muestra con imagen para estampados y acabados** (responsable del DSDD, 23/11/2026: madera, mármol). Es una propiedad del tipo `swatch` (`data.swatchImage` de la opción), no un tercer tipo: tiene la misma forma, el mismo anillo, el mismo tachado y la misma API, y solo cambia el relleno, como en el Tag (`tag.guia.md:142`). El detalle, en la guía de la VariantSelectorOption.
- 23/11/2026 · «Selecciona tu talla», que producción ponía junto a la leyenda en el lugar de la elegida, no se escribe: la leyenda sola ya lo pide, y ese hueco es el de la elegida.
- 23/11/2026 · Todas estas decisiones son propuesta de /dsdd, con su regla 2. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 15/12/2026 · **La talla, también sin precio** (CDS-T76): es el caso más común y todos los ejemplos de agotada lo llevaban. Sin precio, la agotada se dice con el tachado y con su nombre accesible.
