# SelectionCard · Web

**Versión del contrato:** 0.2.3 · **Categoría:** inputs · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Permite elegir una sola opción entre varias excluyentes presentadas como tarjetas, con su leyenda, su texto de ayuda y su error. Cada tarjeta es una SelectionCardOption.

> **Borrador.** Propuesta de /dsdd (15/11/2026) sobre el ToggleButton de Android e iOS de producción, que se toma como inventario de casos y no como modelo. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

La SelectionCard permite elegir una sola opción entre pocas excluyentes, presentadas como tarjetas: al elegir una, la que estaba elegida deja de estarlo. Cada tarjeta es una SelectionCardOption (`selection-card-option`), que solo existe dentro del grupo: el grupo guarda la tarjeta elegida, avisa del cambio, mueve la selección con las flechas y lleva la leyenda, la ayuda y el error.

```ejemplo
vertical icon description helper: Ingresos mensuales
```

Hace lo mismo que un RadioGroup, con más superficie: se usa cuando cada opción necesita un icono o una descripción para entenderse, y cuando son pocas. Si las opciones se entienden con una o dos palabras, es un RadioGroup. Si se pueden elegir varias, son casillas (CheckboxGroup). Si lo que se hace es encender o apagar una función, es un Switch.

Esta spec se genera desde `componentes/selection-card/selection-card.contrato.json`, `componentes/selection-card/selection-card.guia.md`, `componentes/selection-card/selection-card.web.md`, `tokens/componentes/selection-card.tokens.json`, `componentes/selection-card-option/selection-card-option.contrato.json`, `componentes/selection-card-option/selection-card-option.guia.md`, `componentes/selection-card-option/selection-card-option.web.md`, `tokens/componentes/selection-card-option.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- Elegir un tramo en un simulador o un formulario de perfil: ingresos mensuales, edad aproximada o historial crediticio, con su `data.helperText` para decir para qué se pide.
- Elegir un tipo de producto o de plan con lo que lo distingue en la descripción: «Elige tu crédito ideal», con Nómina y Consumo.
- Responder una pregunta cerrada que decide el resto del recorrido, como «¿Eres cliente Coppel?», con `config.orientation` `horizontal`.

### Cuándo usarlo

```ejemplo
horizontal sm: Edad aproximada
```

- Para elegir una sola opción entre pocas excluyentes, dos como mínimo, cuando cada una necesita un icono o una descripción para entenderse.
- Cada tarjeta es una SelectionCardOption, y las tarjetas solo viven dentro de un grupo.
- La leyenda dice qué se elige, y el título de cada tarjeta dice una opción, sin punto final.
- Las tarjetas de un grupo, con el mismo tamaño, la misma colocación y la misma estructura: todas con icono o ninguna, todas con descripción o ninguna.
- El icono ilustra la opción con un objeto concreto, y se entiende sin el texto como el texto sin el icono; si una opción no tiene un objeto que la ilustre, ninguna tarjeta lleva icono.
- `config.required` con su `data.errorText` cuando hay que elegir para continuar.

### Cuándo no usarlo

- Para elegir varias opciones: eso son casillas, un CheckboxGroup.
- Para encender o apagar una función: eso es un Switch.
- Para cambiar entre vistas de la misma pantalla: eso son pestañas.
- Botones, enlaces o controles dentro de una tarjeta: dos cosas que se pulsan una dentro de otra.
- Para muchas opciones o de una sola palabra sin descripción: eso es un RadioGroup o un desplegable.
- El color como única señal de la tarjeta elegida o del error: el indicador y `data.errorText` lo dicen sin color.
- Para elegir la talla, el color o el modelo de un producto antes de comprarlo: eso es un VariantSelector.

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

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | El grupo entero: leyenda, tarjetas y textos. Se anuncia como un solo grupo de radios. |
| `legend` | text | Siempre | No | La pregunta o el nombre del grupo, encima de las tarjetas. Con config.labelHidden no se ve, pero sigue siendo el nombre accesible del grupo. |
| `options` | slot | Siempre | No | Las tarjetas, dos como mínimo, en columna o en fila según config.orientation. En fila ocupan el mismo ancho y pasan a la línea siguiente si no caben. Solo una puede estar elegida. |
| `helper-text` | text | Con `data.helperText` | No | Texto de apoyo de todo el grupo, debajo de las tarjetas. |
| `error-text` | text | Con `state.invalid` | No | Qué falta o qué está mal, en el lugar del texto de ayuda. Es del grupo, no de cada tarjeta. |

### componentId · lo da quien lo usa

Obligatorio. Identificador del grupo para los tests (por ejemplo, credit-monthly-income).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | Sí | `legend` | — | La pregunta o el nombre del grupo («Ingresos mensuales»), sin punto final. |
| `helperText` | string | — | — | No | `helper-text` | — | Texto de ayuda del grupo: amplía la leyenda cuando hace falta («Se usa para calcular el mejor plazo posible»). |
| `errorText` | string | — | — | No | `error-text` | — | Qué tiene que hacer la persona para corregir el error. Sustituye a helperText mientras state.invalid es true. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `value` | string | — | `onValueChange` | `options` | El data.value de la tarjeta elegida. La persona la cambia al pulsar una tarjeta o al moverse con las flechas: se emite onValueChange con el valor nuevo, y quien usa el componente lo guarda. Sin valor, el grupo empieza sin ninguna elegida. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` | `md` | No | `options` | `selection-card-option.size.*` | Tamaño de todas las tarjetas del grupo: relleno, icono, indicador y textos. sm para rejillas densas de etiquetas cortas y md por defecto. Las medidas salen de los tokens selection-card-option.size.\*. |
| `orientation` | enum | `vertical` · `horizontal` | `vertical` | No | `options` | `selection-card.gap.*` | Tarjetas en columna, a todo el ancho, o en fila, con el mismo ancho y pasando a la línea siguiente si no caben. |
| `layout` | enum | `inline` · `stacked` | `inline` | No | `options` | — | Cómo se colocan el icono y los textos dentro de cada tarjeta: inline, con el icono a la izquierda de los textos, y stacked, con el icono encima y todo centrado. Lo comparten todas las tarjetas del grupo. |
| `labelHidden` | boolean | — | `false` | No | `legend` | — | Oculta la leyenda. data.label sigue siendo obligatoria y pasa a ser solo el nombre accesible del grupo. |
| `required` | boolean | — | `false` | No | — | — | Hay que elegir una tarjeta para continuar. La comprobación la describe validation. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `invalid` | boolean | — | `false` | No | `options` | — | Hay un error: todas las tarjetas pasan a su borde de error y data.errorText sustituye al texto de ayuda. |
| `disabled` | boolean | — | `false` | No | — | — | No se puede cambiar ninguna tarjeta. Debe explicarse por qué en la pantalla. Para deshabilitar una sola, state.disabled de la SelectionCardOption. Anula: `interactions`, `events.onValueChange`, `state.invalid`. |

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `radiogroup` · teclado: `navigate` · `select`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | — | — | Nombre accesible del grupo cuando tiene que ser distinto de data.label. |
| `hint` | string | — | — | No | — | — | Pista adicional que no está en la pantalla. Si hay helperText o errorText, ya se anuncian. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onValueChange` | event · lleva `string` | — | — | No | — | — | Se emite al elegir otra tarjeta, con su data.value. Es el aviso de cambio de bindings.value. No se emite con disabled ni al pulsar la tarjeta que ya estaba elegida. |

### validation · cómo se valida

Comprueba `required`. Enseña el error al `submit`, activa `state.invalid` y lo explica con `data.errorText`.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `state.invalid` = `true` | que esté `data.errorText` | error | Un error necesita su texto: data.errorText dice qué hacer. |
| `config.required` = `true` | que esté `data.errorText` | warning | Un grupo obligatorio necesita el texto que se enseña si no se elige ninguna tarjeta. |

## Partes con contrato propio

### SelectionCardOption · `selection-card-option`

Una tarjeta de una SelectionCard, con su icono, su título, su descripción y el indicador de elegida. Nunca se usa suelta: vive dentro de una SelectionCard, que es quien guarda la tarjeta elegida.

> **Borrador.** Propuesta de /dsdd (15/11/2026) sobre el ToggleButton de Android e iOS de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

La SelectionCardOption es una tarjeta de una SelectionCard: un icono, un título, una descripción y el indicador de elegida. **Nunca se usa suelta.** Sirve para elegir una opción entre varias, y quien sabe cuál está elegida es el grupo: la tarjeta solo dice si es la elegida.

```ejemplo
selected icon description: Menos de $10,000
```

En Figma, su máster se llama `.SelectionCardOption` y no aparece en el panel de recursos: se edita desde la instancia de la SelectionCard.

Es **parte de la SelectionCard** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía del grupo. Su contrato es la API de cada tarjeta, y se lee en la spec y en la ficha de la SelectionCard.

#### Anatomía

```ejemplo
selected icon description: Título
```

1. **Contenedor** (`container`): la tarjeta entera, con `selection-card-option.<situación>.bg`, `selection-card-option.<situación>.border` y `selection-card-option.radius`. Se pulsa en cualquier punto.
2. **Icono** (`icon`): opcional, con `data.icon`, en `selection-card-option.<situación>.text`. A la izquierda de los textos con `inline` y encima con `stacked`. Es decorativo.
3. **Título** (`title`): `data.label`, en `selection-card-option.<situación>.text` y `selection-card-option.font-weight`.
4. **Descripción** (`description`): opcional, con `data.description`, en `selection-card-option.description.text`. Debajo del título.
5. **Indicador** (`indicator`): el círculo arriba a la derecha, con `selection-card-option.<situación>.indicator` y `selection-card-option.indicator-border-width`, y con el punto `selection-card-option.<situación>.dot` en la elegida. Lo dibuja el componente: no es un icono.

**Otros tokens del componente.** Tipografía: `selection-card-option.font-family`, `selection-card-option.description-font-weight`, `selection-card-option.line-height`. Movimiento: `selection-card-option.transition-duration`, `selection-card-option.transition-easing`. Medidas: `selection-card-option.text-gap`. Color: `selection-card-option.indicator-bg.default`, `selection-card-option.indicator-bg.disabled`. Qué pinta cada uno lo dice su descripción en `selection-card-option.tokens.json`.

#### Variantes y jerarquías

La SelectionCardOption no tiene variantes. Su tamaño y la colocación de su contenido los fija el grupo (`config.size`: `sm` y `md`, en `selection-card-option.size.*`; `config.layout`: `inline` y `stacked`), y su situación la dan el grupo (`state.selected`, `state.invalid`) y ella misma (`state.disabled`).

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

#### API

##### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | Sí | La tarjeta entera, con su fondo, su borde y el radio selection-card-option.radius. Se pulsa en cualquier punto: toda ella es el área de la opción. |
| `icon` | icon | Con `data.icon` | No | Un icono de la librería del DSDD que ilustra la opción: a la izquierda de los textos con config.layout inline y encima con stacked. Es decorativo: la opción la dice el título. |
| `title` | text | Siempre | No | El nombre de la opción, en seminegrita. Es el nombre accesible de la tarjeta. |
| `description` | text | Con `data.description` | No | Lo que distingue esta opción de las demás, debajo del título. |
| `indicator` | indicator | Siempre | No | Un círculo con contorno arriba a la derecha, con un punto dentro cuando la tarjeta es la elegida. Está en todas las tarjetas, elegidas o no: dice sin color que se elige una y cuál. Lo dibuja el componente: no es un icono de la librería. |

##### componentId · lo da quien lo usa

Obligatorio. Identificador de la tarjeta para los tests (por ejemplo, credit-monthly-income-under-10k).

##### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `value` | string | — | — | Sí | — | — | El valor que identifica la tarjeta dentro de su grupo («under-10k»). No se pinta: es lo que recibe onValueChange de la SelectionCard y lo que guarda su bindings.value. |
| `icon` | icon | — | — | No | `icon` | — | Icono de la librería del DSDD que ilustra la opción. Si una tarjeta del grupo lo lleva, lo llevan todas. |
| `label` | string | — | — | Sí | `title` | — | El nombre de la opción, sin punto final («Menos de $10,000»). |
| `description` | string | — | — | No | `description` | — | Lo que distingue esta opción de las demás («Línea de crédito personal sin destino específico»). Si una tarjeta del grupo la lleva, la llevan todas. |

##### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

##### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` | `md` | No | `container` | `selection-card-option.size.*` | Relleno, icono, indicador y textos de la tarjeta. Lo fija la SelectionCard con su config.size: todas las tarjetas de un grupo miden lo mismo. |
| `layout` | enum | `inline` · `stacked` | `inline` | No | `container` | — | Icono a la izquierda de los textos (inline) o encima, con todo centrado (stacked). Lo fija la SelectionCard con su config.layout. |

##### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `selected` | boolean | — | `false` | No | `container` | `selection-card-option.selected.*` | Si es la tarjeta elegida: su data.value es el bindings.value de la SelectionCard. Lo pone el grupo: no se cambia tarjeta por tarjeta. Se ve en tres señales a la vez: el punto del indicador, el borde más grueso en border.selected y el fondo surface.selected. |
| `invalid` | boolean | — | `false` | No | `container` | — | El borde y el indicador pasan a los tokens de error. Lo pone la SelectionCard con su state.invalid: el texto de error es del grupo. |
| `disabled` | boolean | — | `false` | No | — | — | Esta tarjeta no se puede elegir y el foco la salta. Debe explicarse por qué en la pantalla. Anula: `interactions`, `state.invalid`. |

##### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `container` | `hover` · `press` · `keyboard-focus` |

##### accessibility · lo que se anuncia

Rol `radio` · teclado: `select`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | — | — | Nombre accesible cuando tiene que ser distinto de data.label. |
| `hint` | string | — | — | No | — | — | Pista adicional que no está en la pantalla. Si hay description, ya se anuncia. |

##### events · qué avisa

Sin propiedades en esta parte.

##### validation · cómo se valida

No aplica: solo se validan los campos.

##### constraints · reglas que comprueba una máquina

Ninguna.

#### Estados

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

#### Accesibilidad

- Rol `radio`, con su estado: elegida o sin elegir. El nombre accesible es `data.label`, y la descripción se anuncia detrás; `accessibility.label` solo si tiene que ser distinto. El icono no se anuncia.
- El teclado es del grupo: las flechas pasan de una tarjeta a otra y la eligen. Espacio elige la tarjeta con foco (`select`).
- Toda la tarjeta responde al puntero: el área es la de la tarjeta, y nunca menor que la mínima de cada plataforma.
- El orden de lectura es el visual: título, descripción y estado.
- La elegida no depende solo del color: el punto del indicador y el borde más grueso la distinguen también en escala de grises.
- Contraste medido con la fórmula de WCAG 2.2 sobre la fuente v6.10.0: el título da 11,12:1 sobre `surface.selected` en Light y 15,29:1 en Dark, y la descripción, 5,92:1 y 9,57:1. El borde de la elegida, 4,68:1 y 6,23:1 sobre su fondo. Lo deshabilitado está exento (WCAG 1.4.3).
- No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

##### En Web

- **Nivel WCAG:** AA · **Rol:** `radio`

**Interacción con teclado**

- El teclado es del grupo: las flechas pasan de una tarjeta a otra y la eligen. Espacio elige la tarjeta con foco.

**Lector de pantalla**

- Se anuncia como radio, con su título, su posición en el grupo y su estado: marcado o sin marcar.
- La descripción se lee tras el título, por `aria-describedby`. El icono no se lee.

**Atributos ARIA**

- `aria-checked` lo pone Chakra en el `input` de tipo radio de cada tarjeta.
- `aria-describedby` hacia la descripción.

#### Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `selection-card-option.unselected.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo. |
| `selection-card-option.unselected.bg.hover` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo con el cursor encima. |
| `selection-card-option.unselected.bg.active` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo al pulsar. |
| `selection-card-option.unselected.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | Fondo de una tarjeta deshabilitada. |
| `selection-card-option.unselected.border.default` | color | `field.border.strong` | #6B6B6B | #8C8C8C | Borde. |
| `selection-card-option.unselected.border.hover` | color | `border.states.hover` | #1430A9 | #A1AFEF | Borde con el cursor encima. |
| `selection-card-option.unselected.border.active` | color | `border.states.active` | #4866EA | #CAD2F3 | Borde al pulsar. |
| `selection-card-option.unselected.border.disabled` | color | `field.border.disabled` | #B5B5B5 | #4A4A4A | Borde de una tarjeta deshabilitada. |
| `selection-card-option.unselected.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Título e icono. |
| `selection-card-option.unselected.text.hover` | color | `text.body.default` | #081754 | #E3E3E3 | Título e icono con el cursor encima. |
| `selection-card-option.unselected.text.active` | color | `text.body.default` | #081754 | #E3E3E3 | Título e icono al pulsar. |
| `selection-card-option.unselected.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | Título e icono de una tarjeta deshabilitada. |
| `selection-card-option.unselected.indicator.default` | color | `field.border.strong` | #6B6B6B | #8C8C8C | Contorno del indicador. |
| `selection-card-option.unselected.indicator.hover` | color | `border.states.hover` | #1430A9 | #A1AFEF | Contorno del indicador con el cursor encima. |
| `selection-card-option.unselected.indicator.active` | color | `border.states.active` | #4866EA | #CAD2F3 | Contorno del indicador al pulsar. |
| `selection-card-option.unselected.indicator.disabled` | color | `field.border.disabled` | #B5B5B5 | #4A4A4A | Contorno del indicador de una tarjeta deshabilitada. |
| `selection-card-option.unselected.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado, por fuera de la tarjeta. |
| `selection-card-option.selected.bg.default` | color | `surface.selected` | #CAD2F3 | #060A1E | Fondo. |
| `selection-card-option.selected.bg.hover` | color | `surface.selected` | #CAD2F3 | #060A1E | Fondo con el cursor encima. |
| `selection-card-option.selected.bg.active` | color | `surface.selected` | #CAD2F3 | #060A1E | Fondo al pulsar. |
| `selection-card-option.selected.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | Fondo de una tarjeta deshabilitada. |
| `selection-card-option.selected.border.default` | color | `border.selected` | #1C42E8 | #758BEC | Borde. |
| `selection-card-option.selected.border.hover` | color | `border.states.hover` | #1430A9 | #A1AFEF | Borde con el cursor encima. |
| `selection-card-option.selected.border.active` | color | `border.states.active` | #4866EA | #CAD2F3 | Borde al pulsar. |
| `selection-card-option.selected.border.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | Borde de una tarjeta deshabilitada. |
| `selection-card-option.selected.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Título e icono. |
| `selection-card-option.selected.text.hover` | color | `text.body.default` | #081754 | #E3E3E3 | Título e icono con el cursor encima. |
| `selection-card-option.selected.text.active` | color | `text.body.default` | #081754 | #E3E3E3 | Título e icono al pulsar. |
| `selection-card-option.selected.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | Título e icono de una tarjeta deshabilitada. |
| `selection-card-option.selected.indicator.default` | color | `border.selected` | #1C42E8 | #758BEC | Contorno del indicador. |
| `selection-card-option.selected.indicator.hover` | color | `border.states.hover` | #1430A9 | #A1AFEF | Contorno del indicador con el cursor encima. |
| `selection-card-option.selected.indicator.active` | color | `border.states.active` | #4866EA | #CAD2F3 | Contorno del indicador al pulsar. |
| `selection-card-option.selected.indicator.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | Contorno del indicador de una tarjeta deshabilitada. |
| `selection-card-option.selected.dot.default` | color | `border.selected` | #1C42E8 | #758BEC | Punto del indicador. |
| `selection-card-option.selected.dot.hover` | color | `border.states.hover` | #1430A9 | #A1AFEF | Punto del indicador con el cursor encima. |
| `selection-card-option.selected.dot.active` | color | `border.states.active` | #4866EA | #CAD2F3 | Punto del indicador al pulsar. |
| `selection-card-option.selected.dot.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | Punto del indicador de una tarjeta deshabilitada. |
| `selection-card-option.selected.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado, por fuera de la tarjeta. |
| `selection-card-option.unselected-invalid.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo. |
| `selection-card-option.unselected-invalid.bg.hover` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo con el cursor encima. |
| `selection-card-option.unselected-invalid.bg.active` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo al pulsar. |
| `selection-card-option.unselected-invalid.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | Fondo de una tarjeta deshabilitada. |
| `selection-card-option.unselected-invalid.border.default` | color | `border.states.error.deep` | #A1221A | #FFAFAA | Borde. |
| `selection-card-option.unselected-invalid.border.hover` | color | `icon.states.error.strong` | #D43328 | #FF8E85 | Borde con el cursor encima. |
| `selection-card-option.unselected-invalid.border.active` | color | `border.contrast` | #2E2E2E | #C9C9C9 | Borde al pulsar. |
| `selection-card-option.unselected-invalid.border.disabled` | color | `field.border.disabled` | #B5B5B5 | #4A4A4A | Borde de una tarjeta deshabilitada. |
| `selection-card-option.unselected-invalid.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Título e icono. |
| `selection-card-option.unselected-invalid.text.hover` | color | `text.body.default` | #081754 | #E3E3E3 | Título e icono con el cursor encima. |
| `selection-card-option.unselected-invalid.text.active` | color | `text.body.default` | #081754 | #E3E3E3 | Título e icono al pulsar. |
| `selection-card-option.unselected-invalid.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | Título e icono de una tarjeta deshabilitada. |
| `selection-card-option.unselected-invalid.indicator.default` | color | `border.states.error.deep` | #A1221A | #FFAFAA | Contorno del indicador. |
| `selection-card-option.unselected-invalid.indicator.hover` | color | `icon.states.error.strong` | #D43328 | #FF8E85 | Contorno del indicador con el cursor encima. |
| `selection-card-option.unselected-invalid.indicator.active` | color | `border.contrast` | #2E2E2E | #C9C9C9 | Contorno del indicador al pulsar. |
| `selection-card-option.unselected-invalid.indicator.disabled` | color | `field.border.disabled` | #B5B5B5 | #4A4A4A | Contorno del indicador de una tarjeta deshabilitada. |
| `selection-card-option.unselected-invalid.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado, por fuera de la tarjeta. |
| `selection-card-option.selected-invalid.bg.default` | color | `surface.states.error.subtle` | #FFEBEA | #3D0804 | Fondo. |
| `selection-card-option.selected-invalid.bg.hover` | color | `surface.states.error.subtle` | #FFEBEA | #3D0804 | Fondo con el cursor encima. |
| `selection-card-option.selected-invalid.bg.active` | color | `surface.states.error.subtle` | #FFEBEA | #3D0804 | Fondo al pulsar. |
| `selection-card-option.selected-invalid.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | Fondo de una tarjeta deshabilitada. |
| `selection-card-option.selected-invalid.border.default` | color | `border.states.error.deep` | #A1221A | #FFAFAA | Borde. |
| `selection-card-option.selected-invalid.border.hover` | color | `icon.states.error.strong` | #D43328 | #FF8E85 | Borde con el cursor encima. |
| `selection-card-option.selected-invalid.border.active` | color | `border.contrast` | #2E2E2E | #C9C9C9 | Borde al pulsar. |
| `selection-card-option.selected-invalid.border.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | Borde de una tarjeta deshabilitada. |
| `selection-card-option.selected-invalid.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Título e icono. |
| `selection-card-option.selected-invalid.text.hover` | color | `text.body.default` | #081754 | #E3E3E3 | Título e icono con el cursor encima. |
| `selection-card-option.selected-invalid.text.active` | color | `text.body.default` | #081754 | #E3E3E3 | Título e icono al pulsar. |
| `selection-card-option.selected-invalid.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | Título e icono de una tarjeta deshabilitada. |
| `selection-card-option.selected-invalid.indicator.default` | color | `border.states.error.deep` | #A1221A | #FFAFAA | Contorno del indicador. |
| `selection-card-option.selected-invalid.indicator.hover` | color | `icon.states.error.strong` | #D43328 | #FF8E85 | Contorno del indicador con el cursor encima. |
| `selection-card-option.selected-invalid.indicator.active` | color | `border.contrast` | #2E2E2E | #C9C9C9 | Contorno del indicador al pulsar. |
| `selection-card-option.selected-invalid.indicator.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | Contorno del indicador de una tarjeta deshabilitada. |
| `selection-card-option.selected-invalid.dot.default` | color | `border.states.error.deep` | #A1221A | #FFAFAA | Punto del indicador. |
| `selection-card-option.selected-invalid.dot.hover` | color | `icon.states.error.strong` | #D43328 | #FF8E85 | Punto del indicador con el cursor encima. |
| `selection-card-option.selected-invalid.dot.active` | color | `border.contrast` | #2E2E2E | #C9C9C9 | Punto del indicador al pulsar. |
| `selection-card-option.selected-invalid.dot.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | Punto del indicador de una tarjeta deshabilitada. |
| `selection-card-option.selected-invalid.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado, por fuera de la tarjeta. |
| `selection-card-option.description.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | Descripción. |
| `selection-card-option.description.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | Descripción de una tarjeta deshabilitada. |
| `selection-card-option.indicator-bg.default` | color | `field.bg.default` | #FFFFFF | #2E2E2E | Relleno del círculo del indicador. |
| `selection-card-option.indicator-bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | Relleno del círculo de una tarjeta deshabilitada. |
| `selection-card-option.radius` | dimension | `rounded.sm` | 8px | 8px | Radio de las esquinas, el de la Card. |
| `selection-card-option.border-width` | dimension | `border-width.1` | 1px | 1px | Grosor del borde sin elegir. Con field.border.strong da 3:1 sobre las tres superficies. |
| `selection-card-option.border-width-selected` | dimension | `border-width.2` | 2px | 2px | Grosor del borde de la elegida y de la que tiene error. El grosor de más se dibuja hacia dentro: el contenido no se mueve. |
| `selection-card-option.indicator-border-width` | dimension | `border-width.2` | 2px | 2px | Grosor del contorno del indicador, el del Radio. |
| `selection-card-option.focus-ring-width` | dimension | `focus.width` | 2px | 2px | Grosor del anillo de foco. |
| `selection-card-option.focus-ring-offset` | dimension | `focus.offset` | 2px | 2px | Separación entre el anillo y el borde. |
| `selection-card-option.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `selection-card-option.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso del título, el de las etiquetas del Radio y del Checkbox. No cambia al elegir: el texto no se mueve. |
| `selection-card-option.description-font-weight` | fontWeight | `font-weight.body` | 400 | 400 | Peso de la descripción. |
| `selection-card-option.line-height` | number | `line-height.body` | 1.5 | 1.5 | — |
| `selection-card-option.text-gap` | dimension | `spacing.2` | 2px | 2px | Separación entre el título y la descripción. |
| `selection-card-option.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | Lo que tardan el borde, el fondo y el punto en cambiar. |
| `selection-card-option.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | Curva de ese cambio. |
| `selection-card-option.size.sm.padding-vertical` | dimension | `spacing.12` | 12px | 12px | Relleno de arriba y de abajo. |
| `selection-card-option.size.sm.padding-horizontal` | dimension | `spacing.12` | 12px | 12px | Relleno de los lados. |
| `selection-card-option.size.sm.gap` | dimension | `spacing.8` | 8px | 8px | Separación entre el icono, los textos y el indicador. |
| `selection-card-option.size.sm.icon-size` | dimension | `size.icon.md` | 20px | 20px | Lado del icono. |
| `selection-card-option.size.sm.indicator` | dimension | `spacing.16` | 16px | 16px | Diámetro del indicador. |
| `selection-card-option.size.sm.dot` | dimension | `spacing.8` | 8px | 8px | Diámetro del punto: la mitad del indicador. |
| `selection-card-option.size.sm.font-size` | dimension | `font-size.body.md` | 14px | 14px | Título. |
| `selection-card-option.size.sm.description-font-size` | dimension | `font-size.body.sm` | 12px | 12px | Descripción. |
| `selection-card-option.size.md.padding-vertical` | dimension | `spacing.16` | 16px | 16px | — |
| `selection-card-option.size.md.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | — |
| `selection-card-option.size.md.gap` | dimension | `spacing.12` | 12px | 12px | — |
| `selection-card-option.size.md.icon-size` | dimension | `size.icon.lg` | 24px | 24px | — |
| `selection-card-option.size.md.indicator` | dimension | `spacing.20` | 20px | 20px | — |
| `selection-card-option.size.md.dot` | dimension | `spacing.10` | 10px | 10px | — |
| `selection-card-option.size.md.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `selection-card-option.size.md.description-font-size` | dimension | `font-size.body.md` | 14px | 14px | — |

#### Implementación en Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.3.0 | 14/12/2026 | DsSelectionCard.Option de @coppel/dsdd/componentes, sobre RadioCard.Item de Chakra UI v3 (con RadioCard.ItemControl, RadioCard.ItemText, RadioCard.ItemDescription y RadioCard.ItemHiddenInput), con la receta dsddSelectionCard |

##### Cómo se llama cada parte del contrato

| Contrato | `DsSelectionCard.Option` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en `DsSelectionCard.Option` |
| `data.value` | `value` |
| `data.icon` | Prop `icon` (nodo React); se renderiza con `aria-hidden` antes del título |
| `data.label` | `RadioCard.ItemText`; sirve de nombre accesible |
| `data.description` | `RadioCard.ItemDescription` |
| `config.size` | El `size` del `DsSelectionCard` padre, propagado por contexto |
| `config.layout` | El `layout` del `DsSelectionCard` padre, propagado por contexto; `inline` = icono y texto en fila, `stacked` = icono sobre el texto |
| `state.selected` | Lo calcula Chakra: el `value` del `RadioCard.Item` coincide con el del `RadioCard.Root` |
| `state.invalid` | El `invalid` del `DsSelectionCard` padre, propagado por contexto; cambia los tokens de borde y fondo |
| `state.disabled` | `disabled` en la opción |
| `accessibility.label` | `aria-label` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |

##### Área táctil y texto

- **Área de pulsación:** la tarjeta entera, `RadioCard.Item` como `<label>`, con 24 × 24 px como mínimo, el de WCAG 2.5.8.
- El título y la descripción crecen hacia abajo si aumenta el tamaño de letra del navegador; el indicador se queda arriba a la derecha.

##### Reglas de la plataforma

- Solo dentro de un `RadioCard.Root`.
- Los colores salen de la receta del DS, que lee los tokens `selection-card-option.*`; nunca un color suelto.
- El indicador es `RadioCard.ItemIndicator`: un círculo con borde y un punto dentro, de diámetro `selection-card-option.size.<tamaño>.dot`. No se usa la librería de iconos.
- El borde de la elegida es más grueso hacia dentro: el grosor de más va en una sombra interior (`box-shadow: inset`) o se resta del relleno, para que el contenido no se mueva.
- El foco visible es un contorno alrededor de la tarjeta, del grosor `selection-card-option.focus-ring-width`, separado `selection-card-option.focus-ring-offset`, y solo con teclado (`:focus-visible` sobre el `input`).
- Dentro del `RadioCard.Item` no va ningún enlace, botón ni control.

#### Ejemplos de uso

##### Básico

```
import { DsSelectionCard } from '@coppel/dsdd/componentes'
// IconUserProfile: el icono user-profile de la librería del DS, como en el Avatar (la subruta de iconos llega con CDS-T16)

<DsSelectionCard label="Tipo de crédito">
  <DsSelectionCard.Option
    value="nomina"
    label="Nómina"
    icon={<IconUserProfile aria-hidden />}
    description="Crédito de tipo nómina"
    data-testid="credit-type-nomina"
  />
  <DsSelectionCard.Option value="consumo" label="Consumo" />
</DsSelectionCard>
```

##### Deshabilitada

```
<DsSelectionCard.Option value="consumo" label="Consumo" disabled />
```

#### Traducción a Figma

Component set `.SelectionCardOption`, en la página de `SelectionCard`: el punto delante lo saca del panel de recursos, porque no se usa suelto.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` | `config.size` |
| `layout` | variante | `inline` · `stacked` | `config.layout` |
| `selected` | variante | `false` · `true` | `state.selected` |
| `invalid` | variante | `false` · `true` | `state.invalid` |
| `state` | variante | los estados de la plataforma | interactions |
| `icon` | booleano | — | `data.icon`: enseña `icon` |
| `iconName` | cambio de instancia | un recurso de [DSDD] Icons, Spots & Assets | `data.icon` |
| `label` | texto | — | `data.label` |
| `showDescription` | booleano | — | `data.description`: enseña `description` |
| `description` | texto | — | `data.description` |

**Sin propiedad propia en Figma:**

- `state.disabled`: es el valor `disabled` de la variante `state`
- `data.value`: no tiene parte, no se pinta

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `selection-card-option`: 109 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

#### Reglas: siempre y nunca

##### Siempre

- Dentro de una SelectionCard, siempre: el grupo guarda la tarjeta elegida y avisa del cambio.
- El título dice la opción, sin punto final, y la descripción, lo que la distingue de las demás.
- Toda la tarjeta se pulsa, no solo el indicador.
- El indicador en todas las tarjetas, elegidas o no.

##### Nunca

- Una tarjeta suelta, fuera de una SelectionCard.
- Botones, enlaces o controles dentro de la tarjeta.
- Su propio texto de error: el error es del grupo.
- El título en otro peso al elegirla: la elegida se distingue por el indicador, el borde y el fondo, y el texto no se mueve.
- disabled sin explicar en la pantalla por qué.

#### Decisiones

- 15/11/2026 · Sale del ToggleButton de producción. Es hija de la SelectionCard y no se usa suelta. En Figma, su máster lleva un punto delante (`.SelectionCardOption`) para que no salga en el panel de recursos, como el `.Radio`.
- 15/11/2026 · El indicador y su punto son formas del componente, no iconos, como el control del Radio, y usan sus mismos semánticos.
- 15/11/2026 · Arriba a la derecha, en las dos colocaciones: no mueve el icono ni los textos al elegir, y la tarjeta se lee igual elegida o no. Es donde lo ponen Chakra (`RadioCard.ItemIndicator`) y Mantine (`Radio.Indicator` dentro de `Radio.Card`).
- 15/11/2026 · El valor que identifica cada tarjeta es `data.value`, obligatorio y sin `part`: no se pinta. Es el del Radio.
- 15/11/2026 · El 2,49:1 que la documentación de accesibilidad de producción daba como fallo (`#8C8C8C` sobre `#DEDEDE`) es el de un texto deshabilitado, que WCAG 1.4.3 exime; con la fórmula de WCAG da 2,50:1. La tarjeta deshabilitada usa los semánticos de deshabilitado de los campos (`field.bg.disabled`, `field.border.disabled` y `text.disabled`), como el Radio y el Checkbox.
- 15/11/2026 · Título en `font-weight.label` (600) en todos los estados. En producción, Poppins Regular a 16, 14 y 12 px, y en negrita al elegir.
- 15/11/2026 · Todas estas decisiones son propuesta de /dsdd, con su regla 2. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 15/12/2026 · **La elegida con error, sobre el fondo de error suave** (CDS-T76). Con el azul de elegida y el borde rojo, la tarjeta decía dos cosas a la vez. En `surface.states.error.subtle` el título da 14,53:1 en Coppel Light y 13,25:1 en Dark, la descripción 7,73:1 y 8,29:1, y el borde, 6,64:1 y 9,69:1. La distinguen de las demás el punto y el borde grueso, no el fondo.
- 15/12/2026 · **Con error, el cursor y el pulsado también se ven** (CDS-T76). El borde no cambiaba en ninguno de los dos. El cursor pasa a `icon.states.error.strong` y el pulsado a `border.contrast`: 4,88:1 y 13,58:1 sobre la tarjeta en Coppel Light, 6,12:1 y 8,20:1 en Dark.

#### Preguntas abiertas

Ninguna.

#### Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta desde el ToggleButton de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 14/12/2026 | Beta | Componente implementado como DsSelectionCard.Option; ejemplos actualizados a la API del DS; «por confirmar» resueltos |

#### Contrato completo · JSON

Contenido íntegro de `componentes/selection-card-option/selection-card-option.contrato.json`, con SHA-1 `3cf8a10c8b852d6bcd8b4c71d2b7d40cf9bad830`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "selection-card-option",
  "name": "SelectionCardOption",
  "version": "0.2.1",
  "category": "inputs",
  "description": "Una tarjeta de una SelectionCard, con su icono, su título, su descripción y el indicador de elegida. Nunca se usa suelta: vive dentro de una SelectionCard, que es quien guarda la tarjeta elegida.",
  "partOf": "selection-card",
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
      "description": "La tarjeta entera, con su fondo, su borde y el radio selection-card-option.radius. Se pulsa en cualquier punto: toda ella es el área de la opción."
    },
    {
      "name": "icon",
      "kind": "icon",
      "presentWhen": "data.icon",
      "description": "Un icono de la librería del DSDD que ilustra la opción: a la izquierda de los textos con config.layout inline y encima con stacked. Es decorativo: la opción la dice el título."
    },
    {
      "name": "title",
      "kind": "text",
      "required": true,
      "description": "El nombre de la opción, en seminegrita. Es el nombre accesible de la tarjeta."
    },
    {
      "name": "description",
      "kind": "text",
      "presentWhen": "data.description",
      "description": "Lo que distingue esta opción de las demás, debajo del título."
    },
    {
      "name": "indicator",
      "kind": "indicator",
      "required": true,
      "description": "Un círculo con contorno arriba a la derecha, con un punto dentro cuando la tarjeta es la elegida. Está en todas las tarjetas, elegidas o no: dice sin color que se elige una y cuál. Lo dibuja el componente: no es un icono de la librería."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la tarjeta para los tests (por ejemplo, credit-monthly-income-under-10k)."
  },
  "data": [
    {
      "name": "value",
      "type": "string",
      "required": true,
      "description": "El valor que identifica la tarjeta dentro de su grupo («under-10k»). No se pinta: es lo que recibe onValueChange de la SelectionCard y lo que guarda su bindings.value."
    },
    {
      "name": "icon",
      "type": "icon",
      "part": "icon",
      "description": "Icono de la librería del DSDD que ilustra la opción. Si una tarjeta del grupo lo lleva, lo llevan todas."
    },
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "title",
      "description": "El nombre de la opción, sin punto final («Menos de $10,000»)."
    },
    {
      "name": "description",
      "type": "string",
      "part": "description",
      "description": "Lo que distingue esta opción de las demás («Línea de crédito personal sin destino específico»). Si una tarjeta del grupo la lleva, la llevan todas."
    }
  ],
  "bindings": [],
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
        "selection-card-option.size.*"
      ],
      "description": "Relleno, icono, indicador y textos de la tarjeta. Lo fija la SelectionCard con su config.size: todas las tarjetas de un grupo miden lo mismo."
    },
    {
      "name": "layout",
      "type": "enum",
      "values": [
        "inline",
        "stacked"
      ],
      "default": "inline",
      "part": "container",
      "description": "Icono a la izquierda de los textos (inline) o encima, con todo centrado (stacked). Lo fija la SelectionCard con su config.layout."
    }
  ],
  "state": [
    {
      "name": "selected",
      "type": "boolean",
      "default": false,
      "part": "container",
      "tokens": [
        "selection-card-option.selected.*"
      ],
      "description": "Si es la tarjeta elegida: su data.value es el bindings.value de la SelectionCard. Lo pone el grupo: no se cambia tarjeta por tarjeta. Se ve en tres señales a la vez: el punto del indicador, el borde más grueso en border.selected y el fondo surface.selected."
    },
    {
      "name": "invalid",
      "type": "boolean",
      "default": false,
      "part": "container",
      "description": "El borde y el indicador pasan a los tokens de error. Lo pone la SelectionCard con su state.invalid: el texto de error es del grupo."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "Esta tarjeta no se puede elegir y el foco la salta. Debe explicarse por qué en la pantalla.",
      "overrides": [
        "interactions",
        "state.invalid"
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
    "role": "radio",
    "keyboard": [
      "select"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "description": "Nombre accesible cuando tiene que ser distinto de data.label."
      },
      {
        "name": "hint",
        "type": "string",
        "description": "Pista adicional que no está en la pantalla. Si hay description, ya se anuncia."
      }
    ]
  },
  "events": [],
  "constraints": [],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Dentro de una SelectionCard, siempre: el grupo guarda la tarjeta elegida y avisa del cambio.",
      "El título dice la opción, sin punto final, y la descripción, lo que la distingue de las demás.",
      "Toda la tarjeta se pulsa, no solo el indicador.",
      "El indicador en todas las tarjetas, elegidas o no."
    ],
    "never": [
      "Una tarjeta suelta, fuera de una SelectionCard.",
      "Botones, enlaces o controles dentro de la tarjeta.",
      "Su propio texto de error: el error es del grupo.",
      "El título en otro peso al elegirla: la elegida se distingue por el indicador, el borde y el fondo, y el texto no se mueve.",
      "disabled sin explicar en la pantalla por qué."
    ]
  }
}
```

## Variantes y jerarquías

La SelectionCard no tiene variantes. Cambian su orientación (`config.orientation`: `vertical` u `horizontal`), la colocación del contenido de sus tarjetas (`config.layout`: `inline` o `stacked`), su tamaño (`config.size`: `sm` y `md`) y su situación (`bindings.value`, `state.invalid` y `state.disabled`).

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

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `selection-card.legend.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `selection-card.legend.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `selection-card.helper.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `selection-card.helper.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `selection-card.error.text.default` | color | `text.states.error.deep` | #A1221A | #FFAFAA | El tono deep, como el del RadioGroup. |
| `selection-card.gap.vertical` | dimension | `spacing.12` | 12px | 12px | Entre tarjetas en columna. |
| `selection-card.gap.horizontal` | dimension | `spacing.12` | 12px | 12px | Entre tarjetas en fila, y entre filas cuando pasan a la siguiente. |
| `selection-card.legend-gap` | dimension | `spacing.8` | 8px | 8px | De la leyenda a las tarjetas. |
| `selection-card.text-gap` | dimension | `spacing.4` | 4px | 4px | De las tarjetas al texto de ayuda o de error. |
| `selection-card.legend-font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `selection-card.legend-font-weight` | fontWeight | `font-weight.label` | 600 | 600 | — |
| `selection-card.helper-font-size` | dimension | `font-size.body.sm` | 12px | 12px | — |
| `selection-card.helper-font-weight` | fontWeight | `font-weight.body` | 400 | 400 | — |
| `selection-card.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `selection-card.line-height` | number | `line-height.body` | 1.5 | 1.5 | — |

## Contenido

Guía de voz: contenido/mensajes-de-error.

## Accesibilidad

- Rol `radiogroup`, con la leyenda como nombre accesible, también con `config.labelHidden`. `accessibility.label` solo si tiene que ser distinto.
- Teclado: Tab entra en el grupo por la tarjeta elegida, o por la primera si no hay ninguna, y Tab sale del grupo. Las flechas mueven el foco a la tarjeta siguiente o anterior y la eligen (`navigate` y `select`), y saltan las deshabilitadas. Espacio elige la tarjeta con foco si no está elegida.
- Cada tarjeta se anuncia como un radio, con su título como nombre, su descripción y su posición («2 de 4»). El icono es decorativo.
- El texto de ayuda y el de error se anuncian con el grupo.
- Nada depende solo del color (WCAG 1.4.1): la elegida lleva el punto del indicador y un borde más grueso, y el error lo explica `data.errorText` con palabras.
- Contraste medido con la fórmula de WCAG 2.2 sobre la fuente v2.11.0, en Coppel Light y Coppel Dark: el borde sin elegir (`field.border.strong`) da al menos 3,22:1 sobre las tres superficies, y el de la elegida (`border.selected`), 4,68:1 en Light y 5,55:1 en Dark sobre `surface.selected`.
- No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

### En Web

- **Nivel WCAG:** AA · **Rol:** `radiogroup`

**Interacción con teclado**

- Tab entra en el grupo por la tarjeta elegida, o por la primera si no hay ninguna. Tab sale del grupo.
- Flechas arriba y abajo, o izquierda y derecha, para pasar a la tarjeta siguiente o anterior y elegirla. Saltan las deshabilitadas.
- Espacio elige la tarjeta con foco si no está elegida.

**Lector de pantalla**

- Se anuncia como grupo de radios con su leyenda, y cada tarjeta con su título, su descripción, su posición («2 de 4») y su estado.
- El texto de ayuda y el de error se leen con el grupo, por `aria-describedby`.

**Atributos ARIA**

- `role="radiogroup"` y `aria-labelledby` hacia la leyenda (los pone Chakra sobre un `input type="radio"` por tarjeta).
- `aria-orientation` según `orientation`.
- `aria-invalid` y `aria-describedby` con `state.invalid`.

## Reglas: siempre y nunca

### Siempre

- Para elegir una sola opción entre pocas excluyentes, dos como mínimo, cuando cada una necesita un icono o una descripción para entenderse.
- Cada tarjeta es una SelectionCardOption, y las tarjetas solo viven dentro de un grupo.
- La leyenda dice qué se elige, y el título de cada tarjeta dice una opción, sin punto final.
- Las tarjetas de un grupo, con el mismo tamaño, la misma colocación y la misma estructura: todas con icono o ninguna, todas con descripción o ninguna.
- El icono ilustra la opción con un objeto concreto, y se entiende sin el texto como el texto sin el icono; si una opción no tiene un objeto que la ilustre, ninguna tarjeta lleva icono.
- config.required con su data.errorText cuando hay que elegir para continuar.

### Nunca

- Para elegir varias opciones: eso son casillas, un CheckboxGroup.
- Para encender o apagar una función: eso es un Switch.
- Para cambiar entre vistas de la misma pantalla: eso son pestañas.
- Botones, enlaces o controles dentro de una tarjeta: dos cosas que se pulsan una dentro de otra.
- Para muchas opciones o de una sola palabra sin descripción: eso es un RadioGroup o un desplegable.
- El color como única señal de la tarjeta elegida o del error: el indicador y data.errorText lo dicen sin color.
- Para elegir la talla, el color o el modelo de un producto antes de comprarlo: eso es un VariantSelector.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.3.0 | 14/12/2026 | DsSelectionCard de @coppel/dsdd/componentes, sobre RadioCard de Chakra UI v3 (RadioCard.Root, RadioCard.Label y RadioCard.Item), con la receta dsddSelectionCard |

#### Cómo se llama cada parte del contrato

| Contrato | `DsSelectionCard` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en `DsSelectionCard` |
| `data.label` | Prop `label` de `DsSelectionCard`; `RadioCard.Label` internamente |
| `data.helperText` | Prop `helperText`; texto debajo de las tarjetas, enlazado con `aria-describedby` |
| `data.errorText` | Prop `errorText`; texto de error en el lugar de la ayuda, con `aria-describedby` |
| `bindings.value` | `value` (modo controlado) |
| `config.size` | `size` (receta del DS), que se propaga a todos los `RadioCard.Item` |
| `config.orientation` | `orientation`; controla la dirección `flex` del contenedor de tarjetas (`row` o `column`) y `aria-orientation` |
| `config.layout` | `layout`; controla la disposición interna de cada tarjeta: `inline` = icono y texto en fila, `stacked` = icono sobre el texto |
| `config.labelHidden` | `labelHidden`; aplica la clase visualmente-oculto a `RadioCard.Label` |
| `config.required` | `required`; propaga `aria-required` al grupo y `required` a cada `input` |
| `state.invalid` | `invalid`; propaga `aria-invalid` al grupo y cambia los tokens de borde y fondo del DS |
| `state.disabled` | `disabled` |
| `accessibility.label` | `aria-label` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |
| `events.onValueChange` | `onValueChange(value: string)`; recibe la cadena del `value` elegido (no `{ value }`) |

#### Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` | `string` | — | El nombre del campo que envía el formulario HTML. Compose y SwiftUI no envían formularios. |

#### Área táctil y texto

- **Área de pulsación:** cada tarjeta entera, con 24 × 24 px como mínimo, el de WCAG 2.5.8. La tarjeta ya es mayor por su relleno: su área es la que se ve.
- Entre dos tarjetas queda `selection-card.gap.<orientación>`: sus áreas no se pisan.
- La leyenda, los títulos y las descripciones crecen hacia abajo si aumenta el tamaño de letra del navegador.

#### Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `selection-card.*` y `selection-card-option.*`; nunca un color suelto.
- La separación entre tarjetas es `selection-card.gap.vertical` o `selection-card.gap.horizontal`, según `orientation`. En fila, las tarjetas van en una rejilla de columnas del mismo ancho, que pasa a la línea siguiente cuando no caben.
- Un `RadioCard.Item` siempre va dentro de un `RadioCard.Root`: Chakra no lo permite fuera.
- El valor de cada tarjeta es el `value` de su `RadioCard.Item`, y el del grupo, el `value` de `RadioCard.Root`.

## Ejemplos de uso

#### Básico

```
import { DsSelectionCard } from '@coppel/dsdd/componentes'

const [value, setValue] = useState(null)

<DsSelectionCard
  label="Ingresos mensuales"
  value={value}
  onValueChange={(v) => setValue(v)}
  data-testid="credit-monthly-income"
>
  <DsSelectionCard.Option value="under-10k" label="Menos de $10 000" />
  <DsSelectionCard.Option value="10k-20k" label="$10 000–$20 000" />
</DsSelectionCard>
```

#### Orientación, colocación y tamaño

```
<DsSelectionCard orientation="horizontal" layout="inline" size="sm" label="…">
  …
</DsSelectionCard>
```

#### Estados

```
<DsSelectionCard label="…" invalid required errorText="Elige una opción">…</DsSelectionCard>
<DsSelectionCard label="…" disabled>…</DsSelectionCard>
```

## Traducción a Figma

Component set `SelectionCard`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` | `config.size` |
| `orientation` | variante | `vertical` · `horizontal` | `config.orientation` |
| `layout` | variante | `inline` · `stacked` | `config.layout` |
| `value` | variante | valores de ejemplo | `bindings.value` |
| `invalid` | variante | `false` · `true` | `state.invalid` |
| `disabled` | variante | `false` · `true` | `state.disabled` |
| `showLabel` | booleano | invertido | `config.labelHidden` |
| `label` | texto | — | `data.label` |
| `showHelperText` | booleano | — | `data.helperText`: enseña `helper-text` |
| `helperText` | texto | — | `data.helperText` |
| `errorText` | texto | — | `data.errorText` |

**Sin propiedad propia en Figma:**

- `config.required`: no tiene parte, no cambia el dibujo

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `selection-card`: 15 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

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

## Preguntas abiertas

- ¿Hay pantallas de Coppel que necesiten elegir varias opciones con tarjetas? En los archivos de producción todas eligen una; si las hay, serían un componente aparte, con rol de casillas.
- ¿Qué tarjetas de producción pasan a componer esta SelectionCard y cuáles siguen como componentes propios (las de cobertura de PISyS de Web, con lista de coberturas, precio y «Ver más detalles» dentro)?
- ¿Una opción con descuento, como una cobertura o un plan, tiene que enseñar dentro de su tarjeta el porcentaje de ahorro y el precio anterior tachado o lo ahorrado en pesos? Recomendación del cotejo: si hace falta, añadir a la SelectionCardOption una parte opcional para un Price (sale, con el precio de antes), y decidirlo junto con la pregunta de las tarjetas de cobertura de PISyS.
- ¿Una opción con coste tiene que enseñar su precio unitario y, debajo y más pequeño, el total para la cantidad o el periodo elegidos, recalculado al cambiar la selección? Recomendación del cotejo: la misma parte opcional para un Price de la pregunta anterior, con el total compuesto y recalculado por la pantalla, no por el componente.
- ¿Hay elecciones en Coppel en las que cada tarjeta necesite una miniatura de lo que se elige junto al título, en lugar de un icono? Recomendación del cotejo: si las hay, una Image 1-1 decorativa en el lugar del icono, decidida junto con la pregunta abierta del ListItem sobre elegir con Avatar o con imagen.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta desde el ToggleButton de Android e iOS de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 14/12/2026 | Beta | Componente implementado (DsSelectionCard + DsSelectionCard.Option con slotRecipe dsddSelectionCard); ejemplos actualizados a la API del DS; «por confirmar» resueltos |

## Contrato completo · JSON

Contenido íntegro de `componentes/selection-card/selection-card.contrato.json`, con SHA-1 `3dcf7549dc2dc024c19d4d8d01fbb52cfa81be3a`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "selection-card",
  "name": "SelectionCard",
  "version": "0.2.3",
  "category": "inputs",
  "description": "Permite elegir una sola opción entre varias excluyentes presentadas como tarjetas, con su leyenda, su texto de ayuda y su error. Cada tarjeta es una SelectionCardOption.",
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
      "description": "El grupo entero: leyenda, tarjetas y textos. Se anuncia como un solo grupo de radios."
    },
    {
      "name": "legend",
      "kind": "text",
      "required": true,
      "description": "La pregunta o el nombre del grupo, encima de las tarjetas. Con config.labelHidden no se ve, pero sigue siendo el nombre accesible del grupo."
    },
    {
      "name": "options",
      "kind": "slot",
      "required": true,
      "description": "Las tarjetas, dos como mínimo, en columna o en fila según config.orientation. En fila ocupan el mismo ancho y pasan a la línea siguiente si no caben. Solo una puede estar elegida."
    },
    {
      "name": "helper-text",
      "kind": "text",
      "presentWhen": "data.helperText",
      "description": "Texto de apoyo de todo el grupo, debajo de las tarjetas."
    },
    {
      "name": "error-text",
      "kind": "text",
      "presentWhen": "state.invalid",
      "description": "Qué falta o qué está mal, en el lugar del texto de ayuda. Es del grupo, no de cada tarjeta."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador del grupo para los tests (por ejemplo, credit-monthly-income)."
  },
  "data": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "legend",
      "description": "La pregunta o el nombre del grupo («Ingresos mensuales»), sin punto final."
    },
    {
      "name": "helperText",
      "type": "string",
      "part": "helper-text",
      "description": "Texto de ayuda del grupo: amplía la leyenda cuando hace falta («Se usa para calcular el mejor plazo posible»)."
    },
    {
      "name": "errorText",
      "type": "string",
      "part": "error-text",
      "description": "Qué tiene que hacer la persona para corregir el error. Sustituye a helperText mientras state.invalid es true."
    }
  ],
  "bindings": [
    {
      "name": "value",
      "type": "string",
      "changeEvent": "onValueChange",
      "part": "options",
      "description": "El data.value de la tarjeta elegida. La persona la cambia al pulsar una tarjeta o al moverse con las flechas: se emite onValueChange con el valor nuevo, y quien usa el componente lo guarda. Sin valor, el grupo empieza sin ninguna elegida."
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
      "part": "options",
      "tokens": [
        "selection-card-option.size.*"
      ],
      "description": "Tamaño de todas las tarjetas del grupo: relleno, icono, indicador y textos. sm para rejillas densas de etiquetas cortas y md por defecto. Las medidas salen de los tokens selection-card-option.size.*."
    },
    {
      "name": "orientation",
      "type": "enum",
      "values": [
        "vertical",
        "horizontal"
      ],
      "default": "vertical",
      "part": "options",
      "tokens": [
        "selection-card.gap.*"
      ],
      "description": "Tarjetas en columna, a todo el ancho, o en fila, con el mismo ancho y pasando a la línea siguiente si no caben."
    },
    {
      "name": "layout",
      "type": "enum",
      "values": [
        "inline",
        "stacked"
      ],
      "default": "inline",
      "part": "options",
      "description": "Cómo se colocan el icono y los textos dentro de cada tarjeta: inline, con el icono a la izquierda de los textos, y stacked, con el icono encima y todo centrado. Lo comparten todas las tarjetas del grupo."
    },
    {
      "name": "labelHidden",
      "type": "boolean",
      "default": false,
      "part": "legend",
      "description": "Oculta la leyenda. data.label sigue siendo obligatoria y pasa a ser solo el nombre accesible del grupo."
    },
    {
      "name": "required",
      "type": "boolean",
      "default": false,
      "description": "Hay que elegir una tarjeta para continuar. La comprobación la describe validation."
    }
  ],
  "state": [
    {
      "name": "invalid",
      "type": "boolean",
      "default": false,
      "part": "options",
      "description": "Hay un error: todas las tarjetas pasan a su borde de error y data.errorText sustituye al texto de ayuda."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "No se puede cambiar ninguna tarjeta. Debe explicarse por qué en la pantalla. Para deshabilitar una sola, state.disabled de la SelectionCardOption.",
      "overrides": [
        "interactions",
        "events.onValueChange",
        "state.invalid"
      ]
    }
  ],
  "interactions": {},
  "accessibility": {
    "role": "radiogroup",
    "keyboard": [
      "navigate",
      "select"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "description": "Nombre accesible del grupo cuando tiene que ser distinto de data.label."
      },
      {
        "name": "hint",
        "type": "string",
        "description": "Pista adicional que no está en la pantalla. Si hay helperText o errorText, ya se anuncian."
      }
    ]
  },
  "events": [
    {
      "name": "onValueChange",
      "type": "event",
      "payload": "string",
      "description": "Se emite al elegir otra tarjeta, con su data.value. Es el aviso de cambio de bindings.value. No se emite con disabled ni al pulsar la tarjeta que ya estaba elegida."
    }
  ],
  "validation": {
    "checks": [
      "required"
    ],
    "showOn": "submit",
    "sets": "state.invalid",
    "message": "data.errorText"
  },
  "constraints": [
    {
      "when": {
        "state.invalid": true
      },
      "require": {
        "present": "data.errorText"
      },
      "severity": "error",
      "message": "Un error necesita su texto: data.errorText dice qué hacer."
    },
    {
      "when": {
        "config.required": true
      },
      "require": {
        "present": "data.errorText"
      },
      "severity": "warning",
      "message": "Un grupo obligatorio necesita el texto que se enseña si no se elige ninguna tarjeta."
    }
  ],
  "content": {
    "guideline": "contenido/mensajes-de-error"
  },
  "rules": {
    "always": [
      "Para elegir una sola opción entre pocas excluyentes, dos como mínimo, cuando cada una necesita un icono o una descripción para entenderse.",
      "Cada tarjeta es una SelectionCardOption, y las tarjetas solo viven dentro de un grupo.",
      "La leyenda dice qué se elige, y el título de cada tarjeta dice una opción, sin punto final.",
      "Las tarjetas de un grupo, con el mismo tamaño, la misma colocación y la misma estructura: todas con icono o ninguna, todas con descripción o ninguna.",
      "El icono ilustra la opción con un objeto concreto, y se entiende sin el texto como el texto sin el icono; si una opción no tiene un objeto que la ilustre, ninguna tarjeta lleva icono.",
      "config.required con su data.errorText cuando hay que elegir para continuar."
    ],
    "never": [
      "Para elegir varias opciones: eso son casillas, un CheckboxGroup.",
      "Para encender o apagar una función: eso es un Switch.",
      "Para cambiar entre vistas de la misma pantalla: eso son pestañas.",
      "Botones, enlaces o controles dentro de una tarjeta: dos cosas que se pulsan una dentro de otra.",
      "Para muchas opciones o de una sola palabra sin descripción: eso es un RadioGroup o un desplegable.",
      "El color como única señal de la tarjeta elegida o del error: el indicador y data.errorText lo dicen sin color.",
      "Para elegir la talla, el color o el modelo de un producto antes de comprarlo: eso es un VariantSelector."
    ]
  },
  "openQuestions": [
    "¿Hay pantallas de Coppel que necesiten elegir varias opciones con tarjetas? En los archivos de producción todas eligen una; si las hay, serían un componente aparte, con rol de casillas.",
    "¿Qué tarjetas de producción pasan a componer esta SelectionCard y cuáles siguen como componentes propios (las de cobertura de PISyS de Web, con lista de coberturas, precio y «Ver más detalles» dentro)?",
    "¿Una opción con descuento, como una cobertura o un plan, tiene que enseñar dentro de su tarjeta el porcentaje de ahorro y el precio anterior tachado o lo ahorrado en pesos? Recomendación del cotejo: si hace falta, añadir a la SelectionCardOption una parte opcional para un Price (sale, con el precio de antes), y decidirlo junto con la pregunta de las tarjetas de cobertura de PISyS.",
    "¿Una opción con coste tiene que enseñar su precio unitario y, debajo y más pequeño, el total para la cantidad o el periodo elegidos, recalculado al cambiar la selección? Recomendación del cotejo: la misma parte opcional para un Price de la pregunta anterior, con el total compuesto y recalculado por la pantalla, no por el componente.",
    "¿Hay elecciones en Coppel en las que cada tarjeta necesite una miniatura de lo que se elige junto al título, en lugar de un icono? Recomendación del cotejo: si las hay, una Image 1-1 decorativa en el lugar del icono, decidida junto con la pregunta abierta del ListItem sobre elegir con Avatar o con imagen."
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/selection-card/selection-card.contrato.json` | `3dcf7549dc2dc024c19d4d8d01fbb52cfa81be3a` |
| `componentes/selection-card/selection-card.guia.md` | `f938dce268898cec8b65fbddfe421b53d6893e15` |
| `componentes/selection-card/selection-card.web.md` | `71296eae39cc242111b4e20bc476bda59ecd8611` |
| `tokens/componentes/selection-card.tokens.json` | `2d659a61175dc560849040426e3214e4306c3bef` |
| `componentes/selection-card-option/selection-card-option.contrato.json` | `3cf8a10c8b852d6bcd8b4c71d2b7d40cf9bad830` |
| `componentes/selection-card-option/selection-card-option.guia.md` | `f2d9fb5fd32e9f0577a2b89ea914a361ced13198` |
| `componentes/selection-card-option/selection-card-option.web.md` | `b829fbf22e1d8360c86bb2ce7fe8ba44e0ba5691` |
| `tokens/componentes/selection-card-option.tokens.json` | `1bc1aabeafacad4913931c72b49aca8ac38f45db` |
