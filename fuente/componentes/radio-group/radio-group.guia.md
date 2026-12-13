# RadioGroup

## Definición

> **Borrador.** Propuesta de /dsdd sobre el RadioButton y el RadioGroup v2.0.0 de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El RadioGroup permite elegir una sola opción entre varias excluyentes: al elegir una, la que estaba marcada deja de estarlo. Cada
opción es un radio (`radio`), que solo existe dentro de un grupo: el grupo guarda la opción elegida, avisa del cambio, mueve la
selección con las flechas y lleva la leyenda, la ayuda y el error.

```ejemplo
vertical helper: Forma de entrega
```

Si se pueden elegir varias opciones, son casillas (Checkbox). Si solo hay una opción que se marca o no, también es un Checkbox. Si
hay muchas opciones, es un desplegable.

## Casos de uso

- Elegir la forma de entrega o de pago en una compra, con `config.required` y su `data.errorText`.
- Elegir una respuesta en un formulario: «¿Cómo prefieres que te contactemos?».
- Elegir entre opciones que se entienden por su etiqueta, con el texto de ayuda de cada opción para un dato corto que las distingue, como el día de llegada de cada forma de entrega. Un plan o una cobertura que se compara por su icono o su descripción es una SelectionCard.

## Cuándo usarlo

```ejemplo
vertical: ¿Cómo prefieres que te contactemos?
```

- Para elegir una sola opción entre varias excluyentes, dos como mínimo.
- Cada opción es un radio, y los radios solo viven dentro de un grupo.
- La leyenda dice qué se elige, y cada etiqueta dice una opción, sin punto final.
- En columna por defecto; en fila, solo pocas opciones de etiqueta corta.
- `config.required` con su `data.errorText` cuando hay que elegir para continuar.

## Cuándo no usarlo

- Un grupo con una sola opción: para una opción que se marca o no, un Checkbox.
- Para elegir varias opciones: eso son casillas.
- Para muchas opciones: eso es un desplegable.
- Opciones que necesitan un icono o una descripción para compararse: eso es una SelectionCard.
- El color como única señal del error: `data.errorText` lo dice con palabras.
- `disabled` sin explicar en la pantalla por qué.
- Para elegir la talla, el color o el modelo de un producto antes de comprarlo: eso es un VariantSelector.
- Para dos a cinco opciones cortas y homogéneas que se ven todas a la vez, fuera de un formulario: eso es un SegmentedButton. El RadioGroup sigue para opciones largas, con descripción o dentro de un formulario.

## Variantes y jerarquías

El RadioGroup no tiene variantes. Cambian su orientación (`config.orientation`: `vertical` o `horizontal`), el tamaño de todos sus
radios (`config.size`: `sm`, `md` y `lg`) y su situación (`bindings.value`, `state.invalid` y `state.disabled`).

```ejemplo
vertical: En columna
horizontal: En fila
```

En los ejemplos pintados de esta guía, la primera palabra es la situación del grupo (`vertical`, `horizontal` o `invalid`, en columna), no una variante.

| Tamaño | Control | Etiqueta | Cuándo |
|---|---|---|---|
| `sm` | `radio.size.sm.box` | `font-size.body.md` | Listas densas, como filtros. |
| `md` | `radio.size.md.box` | `font-size.body.lg` | Por defecto, en formularios. |
| `lg` | `radio.size.lg.box` | `font-size.body.lg` | Cuando la elección tiene que destacar, como el método de pago en móvil. |

| Orientación | Separación | Cuándo |
|---|---|---|
| `vertical` | `radio-group.gap.vertical` | Por defecto. Se leen de arriba abajo y caben etiquetas largas y textos de ayuda. |
| `horizontal` | `radio-group.gap.horizontal` | Dos o tres opciones de una o dos palabras, como «Sí» y «No». |

## Anatomía

```ejemplo
vertical helper: Leyenda
```

1. **Contenedor** (`container`): el grupo entero. Se anuncia como un solo grupo de radios.
2. **Leyenda** (`legend`): `data.label`, en `radio-group.legend.text` y `radio-group.legend-font-weight`. Con `config.labelHidden` no se ve.
3. **Opciones** (`options`): los radios, dos como mínimo, separados por `radio-group.gap.<orientación>`. En las apps, en columna, se apilan sin hueco: la separación la da el área táctil de cada opción, que escribe su implementación de plataforma. Cada uno es un `radio`, con su guía.
4. **Texto de ayuda** (`helper-text`): opcional, con `data.helperText`. Va debajo de las opciones.
5. **Texto de error** (`error-text`): `data.errorText`, con `state.invalid`. Ocupa el lugar del texto de ayuda, en `radio-group.error.text`.

**Otros tokens del componente.** Tipografía: `radio-group.legend-font-size`, `radio-group.helper-font-size`, `radio-group.helper-font-weight`, `radio-group.font-family`, `radio-group.line-height`. Medidas: `radio-group.legend-gap`, `radio-group.text-gap`. Color: `radio-group.helper.text.default`, `radio-group.helper.text.disabled`. Qué pinta cada uno lo dice su descripción en `radio-group.tokens.json`.

## Estados

```ejemplo
vertical: Con una elegida
invalid: Con error
vertical disabled: Deshabilitado
```

| Estado | Qué pasa |
|---|---|
| Sin elegir | `bindings.value` vacío: ninguna opción marcada. Es como empieza el grupo si quien lo usa no da un valor. |
| Con una elegida | `bindings.value` con el valor de una opción: esa opción, marcada. Al pulsar otra se emite `onValueChange` con su valor. |
| Error | `state.invalid`: todos los radios pasan a sus tokens de error y `data.errorText` sustituye al texto de ayuda. |
| Deshabilitado | `state.disabled`: todo el grupo en gris, sin interacciones ni `onValueChange`. Gana al error. Una opción sola se deshabilita con `state.disabled` del radio. |
| Hover, pulsado y foco | Son de cada opción: los describe la guía del radio. |

## Accesibilidad

- Rol `radiogroup`, con la leyenda como nombre accesible, también con `config.labelHidden`. `accessibility.label` solo si tiene que ser distinto.
- Teclado: Tab entra en el grupo por la opción marcada, o por la primera si no hay ninguna, y Tab sale del grupo. Las flechas mueven el foco a la opción siguiente o anterior y la eligen (`navigate` y `select`), y saltan las deshabilitadas. Espacio elige la opción con foco si no está marcada.
- El texto de ayuda y el de error se anuncian con el grupo.
- El error no depende solo del color: `data.errorText` lo explica con palabras, y el contorno de error tiene 3:1 sobre las tres superficies, como el del Checkbox.
- No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 13/11/2026 · Sale del RadioButton y del RadioGroup v2.0.0 de producción («DD - Comp. Centrales y Transversales - Web Coppel.com»), que se toman como punto de partida y no como referencia de calidad, como el Checkbox.
- 13/11/2026 · Dos componentes: el RadioGroup, que es el que se usa, y el radio, su hijo. El radio no sirve suelto: se usa para elegir una entre varias, y la opción elegida es un valor del grupo. Pero cada opción tiene su etiqueta, su ayuda y su deshabilitado, y en código es una pieza propia (`RadioGroup.Item` en Chakra, `RadioButton` en Compose): sin contrato, sus propiedades no tendrían sitio. Lo decidió el responsable del sistema de diseño.
- 13/11/2026 · Fuera la dirección `onlyOne` de producción, un grupo con un solo radio: una opción única no se puede desmarcar, y para eso está el Checkbox.
- 13/11/2026 · La opción elegida es `bindings.value`, del grupo, con `onValueChange`: la persona la cambia y quien usa el grupo la guarda. Su valor es el `data.value` de un radio, y cada radio solo dice si es el elegido (`state.checked`).
- 13/11/2026 · El error es del grupo: un `data.errorText` debajo de las opciones, y todos los radios con el contorno de error. En producción solo se ponía rojo el texto auxiliar de cada opción y el control seguía azul.
- 13/11/2026 · Fuera el estado Success de producción, como en el Checkbox: una opción elegida no necesita un «correcto».
- 13/11/2026 · El grupo lleva leyenda (`data.label`, obligatoria): el grupo de producción no tenía, y sin ella el lector de pantalla no sabe qué se elige. Va en el peso de las etiquetas (`font-weight.label`) y en `font-size.body.lg`.
- 13/11/2026 · `direction` (`row` y `column`) pasa a `config.orientation` (`horizontal` y `vertical`), el nombre de Chakra, React Aria y WAI-ARIA. En columna por defecto: producción lo tenía en fila.
- 13/11/2026 · El tamaño por defecto es `md`, como en el Checkbox; en producción era `sm`.
- 13/11/2026 · Las separaciones dejan sitio al halo de cada radio: 8 px en columna y 24 en fila (`radio-group.gap.*`). En producción, 4 px más 4 de relleno por lado en cada opción.
- 13/11/2026 · En las apps, cada opción mide lo que su área táctil y, en columna, las opciones se apilan sin hueco. Con la fila más baja que el área y `radio-group.gap.vertical` entre opciones, el área de una entraba en la siguiente. Lo decidió el responsable del sistema de diseño. Web no cambia.
- 13/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 17/11/2026 · **El nombre del evento.** `onValueChange` es el nombre común en el contrato, como en React Aria y Radix; cada plataforma lo traduce en su documento (el mismo que el CheckboxGroup y el TextField).
- 17/11/2026 · **Hasta seis opciones.** Con siete o más, un Select: una lista de radios más larga obliga a desplazarse para compararlas.
- 18/11/2026 · **Las opciones que se comparan por su icono o su descripción son una SelectionCard**, y el caso de planes y coberturas pasa a ella: el RadioGroup queda para opciones que se entienden por su etiqueta, con una ayuda corta si hace falta (CDS-T46; contrastado con Carbon, GOV.UK y WCAG 1.3.1).
- 23/11/2026 · **Cuándo va el VariantSelector** (CDS-T56, propuesta de /dsdd): la talla, el color o el modelo de un producto antes de comprarlo se eligen con un VariantSelector, no con un RadioGroup. Va en «Cuándo no usarlo» y en `rules.never`. Contrato 0.2.3.
- 13/12/2026 · **La frontera con el SegmentedButton** (CDS-T126; frontera decidida por el responsable del DSDD el 13/12/2026, como la de Lyft): de dos a cinco opciones cortas y homogéneas, todas a la vista y fuera de un formulario, se eligen con un SegmentedButton; el RadioGroup sigue para opciones largas, con descripción o dentro de un formulario. Va en «Cuándo no usarlo» y en `rules.never`. Contrato 0.2.4.
