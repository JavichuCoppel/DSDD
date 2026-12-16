# Tag · Android

**Versión del contrato:** 0.4.1 · **Categoría:** inputs · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** Jetpack Compose

## Propósito y alcance

Marca o quita un valor de un conjunto, como un filtro de búsqueda o una opción corta que se elige sin filtrar, con una etiqueta corta en forma de píldora.

> **Borrador.** Propuesta de /dsdd sobre el Tag (Chips) de Web y el Chip de Android e iOS de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Tag marca o quita un valor de un conjunto: un color, una marca o un periodo con el que se filtra lo que se ve, o una opción corta que se elige sin filtrar, como un interés de un perfil. Es una píldora con una etiqueta corta, que se pulsa entera. Hace una de dos cosas, nunca las dos: o se marca y se desmarca (`bindings.selected`), o se quita (`config.removable`), que es la forma de un filtro ya aplicado.

```ejemplo
selected count: Negro
```

Si el valor no se pulsa y solo informa (un estado, una promoción), es un Badge. Si al pulsarlo pasa algo, como abrir el panel de filtros, es un Button. Si hay que elegir una sola opción entre varias, es un RadioGroup o un Select, o un SegmentedButton si son de dos a cinco, cortas y homogéneas, y se ven todas a la vez.

Esta spec se genera desde `componentes/tag/tag.contrato.json`, `componentes/tag/tag.guia.md`, `componentes/tag/tag.android.md`, `tokens/componentes/tag.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- **Filtros de una lista de resultados**, como el panel «Filtrar por» de Coppel.com: un Tag por color, con su muestra y el número de resultados entre paréntesis, «Negro (35)», «Plateado (28)». Se marcan varios a la vez.
- **Filtros por estampado o por campaña**: la opción se reconoce por su dibujo y no por un color, como «Floral» o «Rayas» en ropa, o la bandera de una campaña («Buen Fin»). La muestra lleva una imagen pequeña (`data.swatchImage`) en lugar del color.
- **Filtros aplicados**, encima de los resultados o de los pedidos: «Filtros aplicados (8)», un Tag con `config.removable` por cada filtro («Plateado», «Últimos 30 días») y la acción «Limpiar filtros» para quitarlos todos.
- **Elegir varias opciones cortas que no filtran**, fuera de un formulario: los intereses de un perfil («Tecnología», «Hogar», «Moda») o las razones de una valoración («Puntual», «Amable», «Bien empacado»). Sin recuento ni muestra, porque no hay resultados que contar.
- **Etiquetas que la persona añade en un campo**, como las de una búsqueda avanzada: cada valor se convierte en un Tag con `config.removable`.
- Varios Tags van en una fila que se parte en varias líneas, separados `tag.group-gap` en las dos direcciones. Los que se marcan van siempre en grupo de dos o más; un filtro aplicado puede ir solo.

### Cuándo usarlo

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

### Cuándo no usarlo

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

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | Sí | La píldora, que se pulsa entera: con contorno sin marcar y rellena al marcar. Cambia con bindings.selected y state.disabled. |
| `checkmark` | icon | Con `bindings.selected` | No | El icono check al principio, mientras el Tag está marcado. Ocupa el sitio del icono: el estado no depende solo del color. |
| `leading-icon` | icon | Con `data.icon` | No | Icono antes del texto. Al marcar, cede su sitio a la marca. |
| `color-swatch` | indicator | Con `data.swatch` | No | El círculo con el color de la opción, con un contorno para que el blanco y el transparente se vean. No es un icono de la librería. Ocupa el mismo sitio que la muestra con imagen: una opción lleva una de las dos. |
| `image-swatch` | indicator | Con `data.swatchImage` | No | El círculo con una imagen pequeña de la opción, como un estampado o la bandera de una campaña, recortada para llenarlo y con el contorno de la muestra de color. Es decorativa: la etiqueta ya nombra el valor. Mientras la imagen carga, o si no llega, el círculo se queda con su relleno de espera. |
| `label` | text | Siempre | No | El texto del Tag: el valor que se marca o se quita. |
| `counter` | text | Con `data.count` | No | El número de resultados entre paréntesis, detrás de la etiqueta. |
| `remove-icon` | icon | Con `config.removable` | No | La X al final, cuando el Tag se quita. Es una señal y no un botón aparte: se pulsa el Tag entero. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, filter-color-black).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `icon` | icon | — | — | No | `leading-icon` | — | Icono antes del texto: el nombre de un icono de la librería del DSDD. No va con data.swatch ni con data.swatchImage. |
| `swatch` | string | — | — | No | `color-swatch` | — | El color de la opción, como dato del catálogo (el color de un producto), no como token del sistema. No va con data.icon ni con data.swatchImage. |
| `swatchImage` | string | — | — | No | `image-swatch` | — | La imagen de la opción, como dato del catálogo (un estampado, la bandera de una campaña): una URL en web, o un recurso o una URL en las apps, como data.src del Image. Se pinta recortada en el círculo de la muestra y no se anuncia. No va con data.icon ni con data.swatch. |
| `label` | string | — | — | Sí | `label` | — | El valor, con mayúscula inicial y sin punto final («Negro», «Últimos 30 días»). Como mucho, 3 palabras. |
| `count` | number | — | — | No | `counter` | — | Cuántos resultados hay con ese valor. Se pinta entre paréntesis detrás de la etiqueta. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `selected` | boolean | `false` | `onSelectedChange` | `container` | Si el valor está marcado. La persona lo cambia al pulsar el Tag: se emite onSelectedChange con el valor nuevo y quien lo usa lo guarda. No existe en un Tag con config.removable. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` | `md` | No | `container` | `tag.size.*` | Tamaño de la píldora, de la etiqueta y de los iconos. Las apps usan md. Las medidas salen de los tokens tag.size.\*. |
| `removable` | boolean | — | `false` | No | `remove-icon` | — | El Tag se quita en lugar de marcarse: pinta la X y, al pulsarlo, emite onRemove. Es la forma de un filtro ya aplicado. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `disabled` | boolean | — | `false` | No | — | — | No se puede marcar ni quitar. Debe explicarse por qué en la pantalla. Anula: `interactions`, `events.onSelectedChange`, `events.onRemove`. |

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `container` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `button` · teclado: `toggle` · `dismiss`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | — | — | Nombre accesible cuando tiene que ser distinto de data.label y del contador («Color Café, 19 resultados»). |
| `removeLabel` | string | — | `Quitar` | No | `remove-icon` | — | Lo que se antepone al nombre accesible de un Tag con config.removable: «Quitar Plateado». |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onSelectedChange` | event · lleva `boolean` | — | — | No | — | — | Se emite al pulsar un Tag que se marca, con el valor nuevo de selected. Es el aviso de cambio de bindings.selected. No se emite con disabled. |
| `onRemove` | event · lleva `none` | — | — | No | — | — | Se emite al pulsar un Tag con config.removable, o al borrarlo con el teclado. Quien lo usa lo quita de la lista. No se emite con disabled. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.removable` = `true` | que no esté `bindings.selected` | error | Un Tag que se quita no se marca: al pulsarlo se quita. |
| `data.swatchImage` = `true` | que no esté `data.swatch` | error | Una muestra es de color o de imagen, nunca las dos: el círculo es uno. |
| `data.swatchImage` = `true` | que no esté `data.icon` | error | La muestra con imagen ocupa el sitio del icono: no van juntos. |
| `data.swatch` = `true` | que no esté `data.icon` | error | La muestra de color ocupa el sitio del icono: no van juntos. |

## Variantes y jerarquías

El Tag no tiene variantes: todos tienen la misma jerarquía. Cambian su tamaño (`config.size`: `sm` y `md`), si se quita (`config.removable`) y su situación (`bindings.selected` y `state.disabled`).

```ejemplo
unselected sm icon count: Pequeño
unselected md icon count: Mediano
```

En los ejemplos pintados de esta guía, la primera palabra es la situación del Tag (`unselected`, `selected` o `removable`), no una variante.

| Tamaño | Alto | Etiqueta | Cuándo |
|---|---|---|---|
| `sm` | `tag.size.sm.height` | `font-size.label.sm` | Paneles de filtros densos en web. |
| `md` | `tag.size.md.height` | `font-size.label.md` | Por defecto en web, y siempre en las apps. |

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

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `tag.unselected.bg.default` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `tag.unselected.bg.hover` | color | `surface.states.hover-subtle` | #CAD2F3 | #0B1542 | — |
| `tag.unselected.bg.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | — |
| `tag.unselected.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | — |
| `tag.unselected.text.default` | color | `field.text.default` | #081754 | #E3E3E3 | — |
| `tag.unselected.text.hover` | color | `field.text.default` | #081754 | #E3E3E3 | — |
| `tag.unselected.text.active` | color | `field.text.default` | #081754 | #E3E3E3 | — |
| `tag.unselected.text.disabled` | color | `field.text.disabled` | #8C8C8C | #6B6B6B | — |
| `tag.unselected.border.default` | color | `field.border.strong` | #6B6B6B | #8C8C8C | — |
| `tag.unselected.border.hover` | color | `field.border.hover` | #2E2E2E | #C9C9C9 | — |
| `tag.unselected.border.active` | color | `border.selected` | #1C42E8 | #758BEC | — |
| `tag.unselected.border.disabled` | color | `field.border.disabled` | #B5B5B5 | #4A4A4A | — |
| `tag.unselected.icon.default` | color | `icon.default` | #081754 | #E3E3E3 | — |
| `tag.unselected.icon.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `tag.unselected.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado alrededor de la píldora. |
| `tag.selected.bg.default` | color | `action.primary.bg.default` | #1C42E8 | #4866EA | — |
| `tag.selected.bg.hover` | color | `action.primary.bg.hover` | #1430A9 | #1C42E8 | — |
| `tag.selected.bg.active` | color | `action.primary.bg.active` | #102375 | #1430A9 | — |
| `tag.selected.bg.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | — |
| `tag.selected.text.default` | color | `action.primary.text.default` | #FFFFFF | #FFFFFF | — |
| `tag.selected.text.hover` | color | `action.primary.text.hover` | #FFFFFF | #FFFFFF | — |
| `tag.selected.text.active` | color | `action.primary.text.active` | #FFFFFF | #FFFFFF | — |
| `tag.selected.text.disabled` | color | `action.primary.text.disabled` | #FFFFFF | #8C8C8C | — |
| `tag.selected.border.default` | color | `action.primary.bg.default` | #1C42E8 | #4866EA | — |
| `tag.selected.border.hover` | color | `action.primary.bg.hover` | #1430A9 | #1C42E8 | — |
| `tag.selected.border.active` | color | `action.primary.bg.active` | #102375 | #1430A9 | — |
| `tag.selected.border.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | — |
| `tag.selected.icon.default` | color | `action.primary.text.default` | #FFFFFF | #FFFFFF | — |
| `tag.selected.icon.disabled` | color | `action.primary.text.disabled` | #FFFFFF | #8C8C8C | — |
| `tag.selected.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado alrededor de la píldora. |
| `tag.swatch.border` | color | `border.default` | #8C8C8C | #8C8C8C | Contorno de las dos muestras: hace visibles el blanco, el transparente y el borde de una imagen clara. |
| `tag.swatch.placeholder` | color | `surface.disabled` | #C9C9C9 | #4A4A4A | Relleno de la muestra con imagen mientras carga o si no llega: el gris del Image y del Skeleton. |
| `tag.swatch.disabled-opacity` | number | `opacity.disabled` | 0.5 | 0.5 | Opacidad de las dos muestras en un Tag deshabilitado: su color y su imagen son datos sin color de deshabilitado, como el contenido de una Card. |
| `tag.size.sm.height` | dimension | `size.control.sm` | 32px | 32px | Alto de la píldora. |
| `tag.size.sm.padding-horizontal` | dimension | `spacing.12` | 12px | 12px | Relleno a izquierda y derecha. |
| `tag.size.sm.gap` | dimension | `spacing.4` | 4px | 4px | Separación entre la marca o el icono, la etiqueta, el contador y la X. |
| `tag.size.sm.icon-size` | dimension | `size.icon.xs` | 14px | 14px | Tamaño de la marca, del icono, de las dos muestras y de la X. |
| `tag.size.sm.font-size` | dimension | `font-size.label.sm` | 12px | 12px | Tamaño de la etiqueta y del contador. |
| `tag.size.md.height` | dimension | `size.control.md` | 40px | 40px | Alto de la píldora. |
| `tag.size.md.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | Relleno a izquierda y derecha. |
| `tag.size.md.gap` | dimension | `spacing.8` | 8px | 8px | Separación entre la marca o el icono, la etiqueta, el contador y la X. |
| `tag.size.md.icon-size` | dimension | `size.icon.sm` | 16px | 16px | Tamaño de la marca, del icono, de las dos muestras y de la X. |
| `tag.size.md.font-size` | dimension | `font-size.label.md` | 14px | 14px | Tamaño de la etiqueta y del contador. |
| `tag.radius` | dimension | `rounded.full` | 999px | 999px | Esquinas: píldora. |
| `tag.border-width` | dimension | `border-width.1` | 1px | 1px | Grosor del contorno, el mismo marcado y sin marcar. |
| `tag.group-gap` | dimension | `spacing.8` | 8px | 8px | Separación entre Tags vecinos, en la fila y entre filas. |
| `tag.focus-ring.width` | dimension | `focus.width` | 2px | 2px | Grosor del anillo de foco. |
| `tag.focus-ring.offset` | dimension | `focus.offset` | 2px | 2px | Separación entre la píldora y el anillo. |
| `tag.font-family` | fontFamily | `typeface.label` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Familia de la etiqueta y del contador. |
| `tag.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso de la etiqueta y del contador: 600, como las etiquetas del Button. |
| `tag.line-height` | number | `line-height.label` | 1.3 | 1.3 | Interlineado de la etiqueta y del contador. |

## Contenido

Guía de voz: contenido/escritura. Límites: `label`, como mucho 3 palabras.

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

### En Android

- **Nivel WCAG:** AA · **Rol:** `Role.Checkbox` en un Tag que se marca, como `FilterChip`; `Role.Button` en uno que se quita (por confirmar con Desarrollo)

**TalkBack**

- Un Tag que se marca lee la etiqueta y el contador, el rol y el estado (`stateDescription`: «Seleccionado» o «No seleccionado», no configurable): «Color Café (19), seleccionado. Toca dos veces para deseleccionar».
- Uno que se quita lee su `contentDescription`, con el prefijo de `accessibility.removeLabel`, y la acción: «Quitar Plateado, botón. Toca dos veces para activar».
- La marca, el icono, las dos muestras y la X van con `contentDescription = null`: la etiqueta ya lo dice.
- Con `state.disabled`, TalkBack lo anuncia como desactivado y no responde al doble toque.

## Reglas: siempre y nunca

### Siempre

- Para elegir uno o varios valores de un conjunto que filtra lo que se ve, como colores, marcas o fechas.
- Para elegir varias opciones cortas, de una o dos palabras y del mismo tipo, que se ven todas a la vez fuera de un formulario, aunque no filtren: los intereses de un perfil o las razones de una valoración.
- config.removable para enseñar los filtros ya aplicados, cada uno con su X, junto a una acción para quitarlos todos.
- Varios Tags que se marcan, juntos, en una fila que se parte y separados tag.group-gap.
- data.swatch para un valor que se reconoce por su color, y data.swatchImage para uno que se reconoce por su dibujo, como un estampado o la bandera de una campaña.
- La etiqueta nombra el valor; data.count, si la pantalla sabe cuántos resultados hay con él.

### Nunca

- Para ejecutar una acción, como abrir un panel o lanzar una búsqueda: eso es un Button.
- Dentro de un formulario, o con opciones largas o con descripción: eso es un CheckboxGroup.
- Para un estado o un aviso que no se pulsa: eso es un Badge.
- Para elegir una sola opción entre varias: eso es un SegmentedButton, un RadioGroup o un Select, y si es la talla, el color o el modelo del producto que se compra, un VariantSelector.
- Con más de uno a la vez de data.icon, data.swatch y data.swatchImage.
- data.swatchImage para decir algo que la etiqueta no dice: la imagen no se anuncia.
- Un Tag que se quita y además se marca.
- disabled sin explicar en la pantalla por qué.

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Jetpack Compose | beta | 0.2.0 | 15/11/2026 | FilterChip e InputChip de Material 3, con los colores y el contorno de los tokens del DS |

#### Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` |
| `data.icon` | Parámetro `icon`, que va al `leadingIcon` del chip |
| `data.swatch` | Parámetro `swatch: Color?`, un círculo en el `leadingIcon` |
| `data.swatchImage` | Parámetro `swatchImage: String?`, el mismo círculo en el `leadingIcon`, con `AsyncImage` de Coil y `ContentScale.Crop` |
| `data.label` | Parámetro `label`, que va al `label` del chip |
| `data.count` | Parámetro `count: Int?`, pintado entre paréntesis dentro del `label` |
| `bindings.selected` | Parámetro `selected` de `FilterChip` (state hoisting) |
| `config.size` | Parámetro `size`; las apps usan `md` |
| `config.removable` | Parámetro `removable`: con `true` se pinta `InputChip`, con la X en `trailingIcon` |
| `state.disabled` | `enabled = false` (Compose lo invierte) |
| `accessibility.label` | `Modifier.semantics { contentDescription = … }` |
| `accessibility.removeLabel` | Prefijo de la `contentDescription` de un Tag con `removable` («Quitar Plateado») |
| `events.onSelectedChange` | Parámetro `onSelectedChange: (Boolean) -> Unit`, desde el `onClick` de `FilterChip` |
| `events.onRemove` | Parámetro `onRemove: () -> Unit`, desde el `onClick` de `InputChip` |

#### Área táctil y texto

- **Área táctil:** el Tag entero, con 48 × 48 dp como mínimo (`minimumInteractiveComponentSize`). La píldora no crece: crece su área, centrada en ella.
- La X de un Tag con `removable` no tiene área propia: `trailingIcon` va sin `onClick`, y el toque es el del chip.
- Varios Tags en filas, con `FlowRow` y `tag.group-gap` en las dos direcciones: con `md`, el área que sobresale de cada píldora cabe en esa separación y las de dos filas no se pisan.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema. La píldora crece a lo alto con el texto.

#### Reglas de la plataforma

- Los colores salen de los tokens `tag.*`, por `FilterChipDefaults.filterChipColors` y `filterChipBorder`: nunca un color suelto. El color de `data.swatch` y la imagen de `data.swatchImage` son lo único que llega como dato.
- La muestra con imagen pinta `tag.swatch.placeholder` de fondo: es lo que se ve mientras Coil la carga o si falla (sin `error` ni `placeholder` propios).
- Con `enabled = false`, las dos muestras llevan `Modifier.alpha` con `tag.swatch.disabled-opacity`.
- La marca es el icono `check` de la biblioteca del DSDD en el `leadingIcon`, no el que pone Material por defecto.
- Un Tag con `removable` usa `InputChip` con `selected = false`: no se marca.

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`tag.selected.bg.default` → `DsTokens.TagSelectedBgDefault`).

#### Jetpack Compose · Uso

```kotlin
FlowRow(horizontalArrangement = Arrangement.spacedBy(DsTokens.TagGroupGap), verticalArrangement = Arrangement.spacedBy(DsTokens.TagGroupGap)) {
    colores.forEach { c ->
        DsTag(
            label = c.nombre, swatch = c.color, count = c.total,
            selected = c.id in elegidos, onSelectedChange = { marcar(c.id, it) },
            modifier = Modifier.testTag("filter-color-${c.id}"),
        )
    }
}

DsTag(label = "Últimos 30 días", removable = true, onRemove = { quitar("periodo") })
```

#### Jetpack Compose · Componente

```kotlin
@Composable
fun DsTag(
    label: String,
    modifier: Modifier = Modifier,
    icon: ImageVector? = null,
    swatch: Color? = null,
    swatchImage: String? = null,
    count: Int? = null,
    selected: Boolean = false,
    size: TagSize = TagSize.Md,
    removable: Boolean = false,
    enabled: Boolean = true,
    removeLabel: String = "Quitar",
    onSelectedChange: (Boolean) -> Unit = {},
    onRemove: () -> Unit = {},
) {
    val texto = if (count != null) "$label ($count)" else label
    val muestra = Modifier.size(size.iconSize).alpha(if (enabled) 1f else DsTokens.TagSwatchDisabledOpacity).clip(CircleShape)
        .border(DsTokens.TagBorderWidth, DsTokens.TagSwatchBorder, CircleShape)
    // La marca va delante y la muestra se queda: es lo que identifica la opción. El icono solo, sin muestra.
    val marca = selected && !removable
    val inicio: @Composable (() -> Unit)? = if (marca || swatch != null || swatchImage != null || icon != null) { {
        Row(horizontalArrangement = Arrangement.spacedBy(size.gap), verticalAlignment = Alignment.CenterVertically) {
            if (marca) Icon(iconoCheck, contentDescription = null, Modifier.size(size.iconSize))
            when {
                swatch != null -> Box(muestra.background(swatch))
                swatchImage != null -> AsyncImage(model = swatchImage, contentDescription = null, contentScale = ContentScale.Crop,
                    modifier = muestra.background(DsTokens.TagSwatchPlaceholder))
                icon != null && !marca -> Icon(icon, contentDescription = null, Modifier.size(size.iconSize))
            }
        }
    } } else null
    if (removable) {
        InputChip(
            selected = false, onClick = onRemove, enabled = enabled,
            label = { Text(texto) }, leadingIcon = inicio,
            trailingIcon = { Icon(iconoCerrar, contentDescription = null, Modifier.size(size.iconSize)) },
            shape = CircleShape, colors = DsTagColors.unselected(), border = DsTagColors.unselectedBorder(),
            modifier = modifier.height(size.height).semantics { contentDescription = "$removeLabel $label" },
        )
    } else {
        FilterChip(
            selected = selected, onClick = { onSelectedChange(!selected) }, enabled = enabled,
            label = { Text(texto) }, leadingIcon = inicio,
            shape = CircleShape, colors = DsTagColors.colors(), border = DsTagColors.border(selected, enabled),
            modifier = modifier.height(size.height),
        )
    }
}
```

## Traducción a Figma

Component set `Tag`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` | `config.size` |
| `selected` | variante | `false` · `true` | `bindings.selected` |
| `state` | variante | los estados de la plataforma | interactions |
| `icon` | booleano | — | `data.icon`: enseña `leading-icon` |
| `iconName` | cambio de instancia | un recurso de [DSDD] Icons, Spots & Assets | `data.icon` |
| `swatch` | booleano | — | `data.swatch`: enseña `color-swatch` |
| `swatchImage` | booleano | — | `data.swatchImage`: enseña `image-swatch` |
| `label` | texto | — | `data.label` |
| `showCount` | booleano | — | `data.count`: enseña `counter` |
| `count` | texto | — | `data.count` |
| `removable` | booleano | — | `config.removable`: enseña `remove-icon` |

**Sin propiedad propia en Figma:**

- `state.disabled`: es el valor `disabled` de la variante `state`

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `tag`: 51 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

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

## Preguntas abiertas

- ¿data.count dice cuántos productos hay con ese valor o cuántos quedarían al aplicarlo junto con los demás filtros?
- ¿De dónde salen los colores de data.swatch (Negro, Plateado, Café…) y quién los mantiene? ¿Cómo se pintan Multicolor y Transparente?
- ¿De dónde salen las imágenes de data.swatchImage (estampados, banderas de campaña), quién las mantiene y con qué tamaño se exportan? En el Tag se ven a tag.size.\<tamaño>.icon-size.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta desde el Chip de producción, con la API del contrato |
| 0.2.0 | 15/11/2026 | Beta | La muestra admite también una imagen (`data.swatchImage`), decorativa, con su relleno de espera; las dos muestras se atenúan deshabilitadas |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.1 | 13/12/2026 | Beta | El SegmentedButton en la frontera de la Definición de la guía, contrato 0.3.3 (CDS-T126). Sin cambios en esta plataforma |

## Contrato completo · JSON

Contenido íntegro de `componentes/tag/tag.contrato.json`, con SHA-1 `7a629fd3dfb3b30844e8d55866e675157f815f74`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "tag",
  "name": "Tag",
  "version": "0.4.1",
  "category": "inputs",
  "description": "Marca o quita un valor de un conjunto, como un filtro de búsqueda o una opción corta que se elige sin filtrar, con una etiqueta corta en forma de píldora.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "beta"
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "interactive": true,
      "description": "La píldora, que se pulsa entera: con contorno sin marcar y rellena al marcar. Cambia con bindings.selected y state.disabled."
    },
    {
      "name": "checkmark",
      "kind": "icon",
      "presentWhen": "bindings.selected",
      "description": "El icono check al principio, mientras el Tag está marcado. Ocupa el sitio del icono: el estado no depende solo del color."
    },
    {
      "name": "leading-icon",
      "kind": "icon",
      "presentWhen": "data.icon",
      "description": "Icono antes del texto. Al marcar, cede su sitio a la marca."
    },
    {
      "name": "color-swatch",
      "kind": "indicator",
      "presentWhen": "data.swatch",
      "description": "El círculo con el color de la opción, con un contorno para que el blanco y el transparente se vean. No es un icono de la librería. Ocupa el mismo sitio que la muestra con imagen: una opción lleva una de las dos."
    },
    {
      "name": "image-swatch",
      "kind": "indicator",
      "presentWhen": "data.swatchImage",
      "description": "El círculo con una imagen pequeña de la opción, como un estampado o la bandera de una campaña, recortada para llenarlo y con el contorno de la muestra de color. Es decorativa: la etiqueta ya nombra el valor. Mientras la imagen carga, o si no llega, el círculo se queda con su relleno de espera."
    },
    {
      "name": "label",
      "kind": "text",
      "required": true,
      "description": "El texto del Tag: el valor que se marca o se quita."
    },
    {
      "name": "counter",
      "kind": "text",
      "presentWhen": "data.count",
      "description": "El número de resultados entre paréntesis, detrás de la etiqueta."
    },
    {
      "name": "remove-icon",
      "kind": "icon",
      "presentWhen": "config.removable",
      "description": "La X al final, cuando el Tag se quita. Es una señal y no un botón aparte: se pulsa el Tag entero."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, filter-color-black)."
  },
  "data": [
    {
      "name": "icon",
      "type": "icon",
      "part": "leading-icon",
      "description": "Icono antes del texto: el nombre de un icono de la librería del DSDD. No va con data.swatch ni con data.swatchImage."
    },
    {
      "name": "swatch",
      "type": "string",
      "part": "color-swatch",
      "description": "El color de la opción, como dato del catálogo (el color de un producto), no como token del sistema. No va con data.icon ni con data.swatchImage."
    },
    {
      "name": "swatchImage",
      "type": "string",
      "part": "image-swatch",
      "description": "La imagen de la opción, como dato del catálogo (un estampado, la bandera de una campaña): una URL en web, o un recurso o una URL en las apps, como data.src del Image. Se pinta recortada en el círculo de la muestra y no se anuncia. No va con data.icon ni con data.swatch."
    },
    {
      "name": "label",
      "type": "string",
      "required": true,
      "maxWords": 3,
      "part": "label",
      "description": "El valor, con mayúscula inicial y sin punto final («Negro», «Últimos 30 días»)."
    },
    {
      "name": "count",
      "type": "number",
      "part": "counter",
      "description": "Cuántos resultados hay con ese valor. Se pinta entre paréntesis detrás de la etiqueta."
    }
  ],
  "bindings": [
    {
      "name": "selected",
      "type": "boolean",
      "default": false,
      "changeEvent": "onSelectedChange",
      "part": "container",
      "description": "Si el valor está marcado. La persona lo cambia al pulsar el Tag: se emite onSelectedChange con el valor nuevo y quien lo usa lo guarda. No existe en un Tag con config.removable."
    }
  ],
  "config": [
    {
      "name": "size",
      "type": "enum",
      "values": [
        "sm",
        "md"
      ],
      "default": "md",
      "part": "container",
      "tokens": [
        "tag.size.*"
      ],
      "description": "Tamaño de la píldora, de la etiqueta y de los iconos. Las apps usan md. Las medidas salen de los tokens tag.size.*."
    },
    {
      "name": "removable",
      "type": "boolean",
      "default": false,
      "part": "remove-icon",
      "description": "El Tag se quita en lugar de marcarse: pinta la X y, al pulsarlo, emite onRemove. Es la forma de un filtro ya aplicado."
    }
  ],
  "state": [
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "No se puede marcar ni quitar. Debe explicarse por qué en la pantalla.",
      "overrides": [
        "interactions",
        "events.onSelectedChange",
        "events.onRemove"
      ]
    }
  ],
  "interactions": {
    "container": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "button",
    "keyboard": [
      "toggle",
      "dismiss"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "description": "Nombre accesible cuando tiene que ser distinto de data.label y del contador («Color Café, 19 resultados»)."
      },
      {
        "name": "removeLabel",
        "type": "string",
        "default": "Quitar",
        "part": "remove-icon",
        "description": "Lo que se antepone al nombre accesible de un Tag con config.removable: «Quitar Plateado»."
      }
    ]
  },
  "events": [
    {
      "name": "onSelectedChange",
      "type": "event",
      "payload": "boolean",
      "description": "Se emite al pulsar un Tag que se marca, con el valor nuevo de selected. Es el aviso de cambio de bindings.selected. No se emite con disabled."
    },
    {
      "name": "onRemove",
      "type": "event",
      "payload": "none",
      "description": "Se emite al pulsar un Tag con config.removable, o al borrarlo con el teclado. Quien lo usa lo quita de la lista. No se emite con disabled."
    }
  ],
  "constraints": [
    {
      "when": {
        "config.removable": true
      },
      "require": {
        "absent": "bindings.selected"
      },
      "severity": "error",
      "message": "Un Tag que se quita no se marca: al pulsarlo se quita."
    },
    {
      "when": {
        "data.swatchImage": true
      },
      "require": {
        "absent": "data.swatch"
      },
      "severity": "error",
      "message": "Una muestra es de color o de imagen, nunca las dos: el círculo es uno."
    },
    {
      "when": {
        "data.swatchImage": true
      },
      "require": {
        "absent": "data.icon"
      },
      "severity": "error",
      "message": "La muestra con imagen ocupa el sitio del icono: no van juntos."
    },
    {
      "when": {
        "data.swatch": true
      },
      "require": {
        "absent": "data.icon"
      },
      "severity": "error",
      "message": "La muestra de color ocupa el sitio del icono: no van juntos."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para elegir uno o varios valores de un conjunto que filtra lo que se ve, como colores, marcas o fechas.",
      "Para elegir varias opciones cortas, de una o dos palabras y del mismo tipo, que se ven todas a la vez fuera de un formulario, aunque no filtren: los intereses de un perfil o las razones de una valoración.",
      "config.removable para enseñar los filtros ya aplicados, cada uno con su X, junto a una acción para quitarlos todos.",
      "Varios Tags que se marcan, juntos, en una fila que se parte y separados tag.group-gap.",
      "data.swatch para un valor que se reconoce por su color, y data.swatchImage para uno que se reconoce por su dibujo, como un estampado o la bandera de una campaña.",
      "La etiqueta nombra el valor; data.count, si la pantalla sabe cuántos resultados hay con él."
    ],
    "never": [
      "Para ejecutar una acción, como abrir un panel o lanzar una búsqueda: eso es un Button.",
      "Dentro de un formulario, o con opciones largas o con descripción: eso es un CheckboxGroup.",
      "Para un estado o un aviso que no se pulsa: eso es un Badge.",
      "Para elegir una sola opción entre varias: eso es un SegmentedButton, un RadioGroup o un Select, y si es la talla, el color o el modelo del producto que se compra, un VariantSelector.",
      "Con más de uno a la vez de data.icon, data.swatch y data.swatchImage.",
      "data.swatchImage para decir algo que la etiqueta no dice: la imagen no se anuncia.",
      "Un Tag que se quita y además se marca.",
      "disabled sin explicar en la pantalla por qué."
    ]
  },
  "openQuestions": [
    "¿data.count dice cuántos productos hay con ese valor o cuántos quedarían al aplicarlo junto con los demás filtros?",
    "¿De dónde salen los colores de data.swatch (Negro, Plateado, Café…) y quién los mantiene? ¿Cómo se pintan Multicolor y Transparente?",
    "¿De dónde salen las imágenes de data.swatchImage (estampados, banderas de campaña), quién las mantiene y con qué tamaño se exportan? En el Tag se ven a tag.size.<tamaño>.icon-size."
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/tag/tag.contrato.json` | `7a629fd3dfb3b30844e8d55866e675157f815f74` |
| `componentes/tag/tag.guia.md` | `227793b8a6b998b5cdb76073fe91f8732a87f5b5` |
| `componentes/tag/tag.android.md` | `82392397b82de58b79bc1207feb1226b35e8448b` |
| `tokens/componentes/tag.tokens.json` | `0ebf44fb557843f8add344e4da4e4327318b022f` |
