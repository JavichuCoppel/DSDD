# Tag

## Definición

> **Borrador.** Propuesta de /dsdd sobre el Tag (Chips) de Web y el Chip de Android e iOS de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Tag marca o quita un valor de un conjunto: un color, una marca o un periodo con el que se filtra lo que se ve, o una opción
corta que se elige sin filtrar, como un interés de un perfil. Es una píldora con
una etiqueta corta, que se pulsa entera. Hace una de dos cosas, nunca las dos: o se marca y se desmarca (`bindings.selected`), o se
quita (`config.removable`), que es la forma de un filtro ya aplicado.

```ejemplo
selected count: Negro
```

Si el valor no se pulsa y solo informa (un estado, una promoción), es un Badge. Si al pulsarlo pasa algo, como abrir el panel de
filtros, es un Button. Si hay que elegir una sola opción entre varias, es un RadioGroup o un Select, o un SegmentedButton si son de dos a cinco, cortas y homogéneas, y se ven todas a la vez.

## Casos de uso

- **Filtros de una lista de resultados**, como el panel «Filtrar por» de Coppel.com: un Tag por color, con su muestra y el número de resultados entre paréntesis, «Negro (35)», «Plateado (28)». Se marcan varios a la vez.
- **Filtros por estampado o por campaña**: la opción se reconoce por su dibujo y no por un color, como «Floral» o «Rayas» en ropa, o la bandera de una campaña («Buen Fin»). La muestra lleva una imagen pequeña (`data.swatchImage`) en lugar del color.
- **Filtros aplicados**, encima de los resultados o de los pedidos: «Filtros aplicados (8)», un Tag con `config.removable` por cada filtro («Plateado», «Últimos 30 días») y la acción «Limpiar filtros» para quitarlos todos.
- **Elegir varias opciones cortas que no filtran**, fuera de un formulario: los intereses de un perfil («Tecnología», «Hogar», «Moda») o las razones de una valoración («Puntual», «Amable», «Bien empacado»). Sin recuento ni muestra, porque no hay resultados que contar.
- **Etiquetas que la persona añade en un campo**, como las de una búsqueda avanzada: cada valor se convierte en un Tag con `config.removable`.
- Varios Tags van en una fila que se parte en varias líneas, separados `tag.group-gap` en las dos direcciones. Los que se marcan van siempre en grupo de dos o más; un filtro aplicado puede ir solo.

## Cuándo usarlo

```ejemplo
unselected swatch count: Negro
selected swatch count: Plateado
unselected swatchImage count: Floral
removable: Últimos 30 días
```

- Para elegir uno o varios valores de un conjunto que filtra lo que se ve, como colores, marcas o fechas.
- Para elegir varias opciones cortas, de una o dos palabras y del mismo tipo, que se ven todas a la vez fuera de un formulario, aunque no filtren: los intereses de un perfil o las razones de una valoración.
- `config.removable` para enseñar los filtros ya aplicados, cada uno con su X, junto a una acción para quitarlos todos.
- Varios Tags que se marcan, juntos, en una fila que se parte y separados `tag.group-gap`.
- `data.swatch` para un valor que se reconoce por su color, y `data.swatchImage` para uno que se reconoce por su dibujo, como un estampado o la bandera de una campaña.
- La etiqueta nombra el valor; `data.count`, si la pantalla sabe cuántos resultados hay con él.

## Cuándo no usarlo

```ejemplo
unselected icon: Filtrar mis pedidos
```

- Para ejecutar una acción, como abrir un panel o lanzar una búsqueda: eso es un Button.
- Dentro de un formulario, o con opciones largas o con descripción: eso es un CheckboxGroup.
- Para un estado o un aviso que no se pulsa: eso es un Badge.
- Para elegir una sola opción entre varias: eso es un SegmentedButton, un RadioGroup o un Select, y si es la talla, el color o el modelo del producto que se compra, un VariantSelector.
- Con más de uno a la vez de `data.icon`, `data.swatch` y `data.swatchImage`.
- `data.swatchImage` para decir algo que la etiqueta no dice: la imagen no se anuncia.
- Un Tag que se quita y además se marca.
- `disabled` sin explicar en la pantalla por qué.

## Variantes y jerarquías

El Tag no tiene variantes: todos tienen la misma jerarquía. Cambian su tamaño (`config.size`: `sm` y `md`), si se quita
(`config.removable`) y su situación (`bindings.selected` y `state.disabled`).

```ejemplo
unselected sm icon count: Pequeño
unselected md icon count: Mediano
```

En los ejemplos pintados de esta guía, la primera palabra es la situación del Tag (`unselected`, `selected` o `removable`), no una
variante.

| Tamaño | Alto | Etiqueta | Cuándo |
|---|---|---|---|
| `sm` | `tag.size.sm.height` | `font-size.label.sm` | Paneles de filtros densos en web. |
| `md` | `tag.size.md.height` | `font-size.label.md` | Por defecto en web, y siempre en las apps. |

## Anatomía

```ejemplo
removable swatch count: Etiqueta
```

1. **Contenedor** (`container`): la píldora, con `tag.<situación>.bg`, `tag.<situación>.border`, `tag.radius` y `tag.border-width`. Mide `tag.size.<tamaño>.height` de alto y crece a lo ancho con su contenido, con `tag.size.<tamaño>.padding-horizontal` a cada lado.
2. **Marca** (`checkmark`): el icono `check` de la librería, en `tag.selected.icon`, mientras el Tag está marcado.
3. **Icono** (`leading-icon`): opcional, con `data.icon`. Cede su sitio a la marca al marcar.
4. **Muestra de color** (`color-swatch`): opcional, con `data.swatch`, el color del catálogo en hexadecimal: es un dato y no un token. En Figma se cambia el relleno de la capa `color-swatch` de la instancia. Un círculo del tamaño de los iconos, con el contorno `tag.swatch.border`.
5. **Muestra con imagen** (`image-swatch`): opcional, con `data.swatchImage`, en el sitio de la muestra de color. El mismo círculo, con la imagen recortada para llenarlo (sin deformarla) y el mismo contorno, que separa del fondo una imagen clara. Mientras carga, o si no llega, el círculo se queda con `tag.swatch.placeholder`, así que el Tag no cambia de ancho.
6. **Etiqueta** (`label`): `data.label`, en una línea.
7. **Contador** (`counter`): opcional, con `data.count`. El número entre paréntesis, detrás de la etiqueta y con su mismo estilo.
8. **Quitar** (`remove-icon`): la X, con `config.removable`. Es una señal: se pulsa el Tag entero.

Las partes se separan `tag.size.<tamaño>.gap`, y los iconos y las dos muestras miden `tag.size.<tamaño>.icon-size`. Una opción lleva como mucho una de estas tres: el icono, la muestra de color o la muestra con imagen. Al marcar, la marca se pone delante de la muestra, que se queda: es lo que identifica la opción.

**Otros tokens del componente.** Tipografía: `tag.font-family`, `tag.font-weight`, `tag.line-height`. Qué pinta cada uno lo dice su descripción en `tag.tokens.json`.

## Estados

```ejemplo
unselected: Rojo
selected: Azul
unselected hover: Verde
selected press: Gris
removable focus: Blanco
unselected disabled: Café
```

| Estado | Qué pasa |
|---|---|
| Sin marcar | `bindings.selected` en `false`: contorno `tag.unselected.border.default` y fondo de campo. |
| Marcado | `bindings.selected` en `true`: relleno `tag.selected.bg.default`, texto claro y la marca al principio. Al pulsar se emite `onSelectedChange` con el valor nuevo. |
| Se quita | `config.removable`: el aspecto de sin marcar, con la X al final. Al pulsar el Tag se emite `onRemove`. |
| Deshabilitado | `state.disabled`: gris, sin interacciones ni eventos. Conserva la marca si estaba marcado. Las dos muestras, que no tienen color de deshabilitado porque son un dato, se atenúan con `tag.swatch.disabled-opacity`. Gana a todos los demás. |
| Imagen sin cargar | Con `data.swatchImage`, mientras la imagen llega o si falla: el círculo con `tag.swatch.placeholder` y su contorno. El Tag funciona igual, porque la etiqueta nombra el valor. |
| Hover y pulsado | En todo el Tag. Sin marcar, el fondo toma `surface.states.hover-subtle` y `active-subtle`, y el contorno gana contraste con el cursor y pasa al azul de marcado al pulsar; marcado, el relleno oscurece un paso. |
| Foco de teclado | El anillo `tag.<situación>.focus-ring` alrededor de la píldora, separado `tag.focus-ring.offset`. |

## Accesibilidad

- Rol `button`. Un Tag que se marca se anuncia como botón que alterna, con su estado («seleccionado» o «no seleccionado»); uno que se quita, como botón que quita.
- El nombre accesible es la etiqueta y el contador («Negro, 35»). `accessibility.label` solo si tiene que ser distinto, como «Color Negro, 35 resultados». En un Tag con `config.removable`, el nombre empieza por `accessibility.removeLabel`: «Quitar Plateado».
- Las dos muestras son decorativas: no se anuncian (`aria-hidden`, `contentDescription = null`, `accessibilityHidden`) y no llevan texto alternativo, porque la etiqueta ya nombra el valor. Con un texto alternativo dentro del botón, el nombre se oiría dos veces («Floral, Floral, 12»).
- La X no es un botón aparte. Un control dentro de otro no se puede anunciar ni enfocar bien, y en las apps las dos áreas se pisarían: el Tag entero es el área.
- Teclado: Espacio o Intro marcan y desmarcan (`toggle`); en uno que se quita, Intro, Espacio, Suprimir o Retroceso lo quitan (`dismiss`). El foco llega con Tab y pasa de un Tag al siguiente.
- El estado no depende solo del color: al marcar aparece la marca y la píldora pasa de contorno a relleno.
- Contraste, medido con la fórmula de WCAG 2.2 sobre `surface.raised`, `surface.background.subtle` y `surface.background.primary`: el contorno sin marcar, `field.border.strong`, da al menos 3,22:1 en Coppel Light y 4,04:1 en Coppel Dark (WCAG 1.4.11). La etiqueta marcada, blanca sobre `action.primary.bg`, da 7,01:1 en Light y 4,81:1 en Dark, en reposo; con el cursor y al pulsar, más. Sin marcar, la etiqueta da al menos 7,85:1 en los dos temas.
- El relleno marcado frente a `surface.raised` da 2,82:1 en Coppel Dark: por eso el estado lo lleva también la marca, que es lo que se ve marcado sin depender del contraste del relleno.
- La etiqueta va en peso 600, `font-weight.label`, como la del Button: el 400 de producción pinta menos con la familia del DSDD. No se ha medido la tinta a 12 y 14 px: queda en el informe.
- Comprobado con `validar.mjs` (la etiqueta y el anillo de foco sobre las superficies, en los dos temas) y con la medida del informe (contorno, relleno y muestra). No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 14/11/2026 · Sale del Tag (Chips) de Web (v1.0.0 y v2.0.0, con su demo y sus capturas) y del Chip de Android e iOS, que se toman como inventario de casos y no como referencia de calidad. Se pidió construir la mejor versión con los tokens actuales.
- 14/11/2026 · Se llama Tag en las tres plataformas, el nombre de la página de Web: es el de Chakra UI, la tecnología de Web, y el de Spectrum y React Aria para un valor que se marca o se quita. Material lo llama chip, y en Android se construye sobre `FilterChip` e `InputChip`.
- 14/11/2026 · El Tag v1.0.0 de Web (Info, Success, Warning y Error, que no se pulsan) no es un Tag: es un Badge, y su caso pasa a ese componente. Los «Status chips» y los «Action chips» de la documentación de las apps, tampoco: el primero es un Badge y el segundo, un Button.
- 14/11/2026 · Hace una de dos cosas: marcar o quitar. En producción, la X era un icono más dentro de un chip que también se marcaba; dos controles anidados no se anuncian bien y, en las apps, el área de la X pisaría la del Tag. Al quitar, se pulsa el Tag entero, como ya documentaban las apps («Filtro aplicado: Marca Nike. Toca dos veces para eliminar el filtro»). Lo fija la restricción del contrato.
- 14/11/2026 · Sin marcar lleva contorno, `field.border.strong`, sobre el fondo de campo, como el Switch apagado. Web tenía dos aspectos, Default (contorno) y Gray (relleno gris), y las apps, el relleno gris #F7F7F7 de casi el mismo tono que el fondo. Un solo aspecto: el contorno se ve sobre las tres superficies.
- 14/11/2026 · Marcado se rellena con `action.primary.bg` y enseña la marca `check`, como el filter chip de Material. Web lo pintaba en azul marino y las apps en amarillo #F0D224: el amarillo no tiene rol semántico y el azul es el del estado marcado del sistema. La marca hace falta en Coppel Dark, donde el relleno da 2,82:1 frente a `surface.raised`.
- 14/11/2026 · La «Color» de producción pasa a `data.swatch`: el color de la opción es un dato del catálogo, no un token, porque cada producto trae el suyo. La norma pide nombrar los colores por token; este es un dato que se pinta, no un color del diseño, y va al informe como hueco de la norma.
- 14/11/2026 · La cantidad «(19)» pasa a `data.count`, un número, y el Tag pinta los paréntesis.
- 14/11/2026 · Tamaños `sm` y `md`, sobre `size.control.sm` y `size.control.md`. Web tenía Large, Medium y Small (40, 37 y 26 px de alto) y las apps, 32: los tres de Web no salen de la escala y Medium casi no se distinguía de Large. Las apps usan `md`: con el área mínima de cada plataforma, dos filas separadas `tag.group-gap` no pisan sus áreas.
- 14/11/2026 · Esquinas de píldora (`rounded.full`), como en producción. El Badge, que no se pulsa, va con esquinas pequeñas: la forma ya separa lo que se pulsa de lo que no.
- 14/11/2026 · Los que se marcan van en grupo de dos o más, como decían las apps («No pueden usarse de manera aislada»). La demo de Web enseña un solo filtro aplicado: un Tag con `config.removable` sí puede ir solo, porque no es una elección entre opciones.
- 14/11/2026 · La etiqueta admite tres palabras (`maxWords`), como fijaba la guía de contenido de las apps. Las reglas de esa guía que hablaban de verbos en infinitivo son del Button y no se migran: la etiqueta es un valor, no una acción.
- 14/11/2026 · Sin variante de una sola elección («Choice chips»): elegir una opción entre varias es un RadioGroup o un Select. Las sugerencias de búsqueda que la lanzan al pulsarlas («Lo más buscado») son acciones, no valores.
- 15/11/2026 · **La muestra admite también una imagen** (decisión del responsable del DSDD, CDS-T24): un estampado o la bandera de una campaña, la «Imagen Flag» del Chip de Android e iOS de producción, que pinta una imagen en el mismo círculo de 16 px de la muestra de color. Es `data.swatchImage`, una cadena con la dirección del recurso como `data.src` del Image y del Avatar, porque la norma no tiene tipo de imagen y no lo necesita. Va en una parte propia, `image-swatch`, y no en `color-swatch`: el nombre de una parte publicada no se cambia.
- 15/11/2026 · La muestra con imagen es redonda, del tamaño de los iconos y con el contorno `tag.swatch.border`, como la de color: las dos son la misma pieza con otro relleno. Se recorta para llenar el círculo, como `config.fit` en `cover` del Image, porque un estampado se reconoce igual recortado. A 14 px (`sm`) una bandera o un estampado se reconocen peor: por eso las apps, que usan `md`, la ven a 16.
- 15/11/2026 · La imagen es decorativa y no lleva texto alternativo: la etiqueta, que es obligatoria, ya nombra el valor, y un texto alternativo dentro del botón repetiría el nombre. Es la regla del Image para una imagen que repite el texto de al lado (`config.decorative`), y la que anotaba iOS de producción («Image decorative Stamp»).
- 15/11/2026 · Una muestra es de color o de imagen, y ninguna va con el icono: el contrato lo comprueba con tres restricciones. La de la muestra de color y el icono ya era regla de «Cuándo no usarlo» y no tenía restricción.
- 15/11/2026 · Mientras la imagen carga, o si no llega, el círculo se queda con `tag.swatch.placeholder` (`surface.disabled`, el gris del Image): el Tag no cambia de ancho y sigue funcionando. Deshabilitado, las dos muestras se atenúan con `tag.swatch.disabled-opacity` (`opacity.disabled`), como el contenido de una Card: su color y su imagen son un dato sin color de deshabilitado, y a todo color parecerían pulsables.
- 15/11/2026 · Al marcar, la marca se pone delante de la muestra y la muestra se queda, como ya hacían el código de Web y la vista previa. El código de ejemplo de Android e iOS cambiaba la muestra por la marca: se corrige, porque la muestra es lo que identifica la opción.
- 14/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 17/11/2026 · **`bindings.selected`.** Un Tag de filtro lo enciende y lo apaga la persona, así que va en `bindings` con su evento, como el `checked` del Checkbox. En las opciones de un grupo (SelectionCardOption, SelectOption) va en `state`, porque lo guarda el grupo.
- 23/11/2026 · **Cuándo va el VariantSelector** (CDS-T56, propuesta de /dsdd): la talla, el color o el modelo de un producto antes de comprarlo se eligen con un VariantSelector, no con un Tag. Va en «Cuándo no usarlo» y en `rules.never`. Contrato 0.3.2.
- 13/12/2026 · **El SegmentedButton, en la frontera de la Definición** (CDS-T126; frontera decidida por el responsable del DSDD el 13/12/2026): elegir un solo valor entre dos y cinco opciones cortas y homogéneas, todas a la vista, es un SegmentedButton. Marcar valores de un conjunto para filtrar sigue siendo del Tag, y el SegmentedButton no filtra. Cambian el párrafo de la frontera y «Cuándo no usarlo», en su sitio. Contrato 0.3.3.
- 13/12/2026 · **El Tag también elige sin filtrar** (CDS-T129; decisión del responsable del DSDD, 13/12/2026, frente a un ToggleButton propio): varias opciones cortas y del mismo tipo, a la vista y fuera de un formulario, aunque no filtren, como el «Toggle Button» del árbol de Lyft, que su guía anterior llama «Choice Chips». Material 3 presenta sus filter chips como alternativa a los toggle buttons y Carbon usa un mismo Tag para filtrar y para elegir; en web los dos serían el mismo botón con `aria-pressed`, así que un segundo componente repetiría el contrato. Dentro de un formulario, o con opciones largas, es un CheckboxGroup. Contrato 0.4.0.
- 15/12/2026 · **Cómo se cambia la muestra de color** (CDS-T76): con `data.swatch` en código y con el relleno de `color-swatch` en Figma. Sin una variante por color: son los del catálogo, y no tienen lista cerrada. Un grupo de Tags no tiene un máximo: se envuelve en filas.
- 16/12/2026 · **Sin marcar y pulsado, el contorno en `border.selected`** (CDS-T76). Desde el 15/12/2026, el cursor usa el gris de más contraste, el mismo que el pulsado, y la diferencia quedaba solo en el fondo. Ahora el azul frente al gris del cursor da 1,94:1 en Coppel Light y 1,90:1 en Coppel Dark, y anuncia lo que va a pasar, como en el Checkbox, el Radio y el Switch. Contrato 0.4.1.
