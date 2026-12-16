# ListItem

## Definición

> **Borrador (16/11/2026).** Propuesta de /dsdd desde el ItemList de los Figma de producción de Android e iOS, el AvatarItem y el MenuCard de web y el ItemList_variant de Retail, que solo son inventario. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.

Presenta una fila de una lista: lo que es (el título), un detalle que ayuda a elegirla (la descripción) y, si hace falta, algo que la identifica al inicio y algo que dice qué hace al final. **La fila entera es una sola cosa que se pulsa**: lleva a otra pantalla (con la flecha), marca una casilla o enciende un interruptor. Sin nada al final, solo enseña.

Dónde acaba y empieza su vecino más parecido:

- **Card:** un bloque con contenido libre (cabecera, cuerpo y acciones). El ListItem es una fila de forma fija que se repite; varias filas pueden ir dentro de una Card, que pone el marco.
- **Checkbox y Switch:** el control con su etiqueta, en un formulario. El ListItem los lleva al final cuando la fila tiene además un icono, un Avatar o una imagen, una descripción larga o forma parte de una lista de ajustes.
- **RadioGroup y SelectionCard:** elegir una sola opción entre varias. El ListItem no lleva radio (ver Decisiones).
- **SelectOption:** una opción de la lista de un Select, que vive dentro de él. El ListItem va en una lista que está en la página.

## Casos de uso

- **Menús de cuenta y de ajustes** («Mis pedidos», «Métodos de pago», «Direcciones»): cada fila lleva a su pantalla, con un icono al inicio y la flecha al final. Es el uso principal de producción, en «Mi cuenta».
- **Ajustes que se encienden** («Notificaciones», «Usar Face ID»): con el interruptor al final, que surte efecto al momento.
- **Elementos que se marcan para confirmar después** («Productos para devolver»): con la casilla al final y la imagen del producto al inicio.
- **Listados de personas o cuentas** («Beneficiarios»): con el Avatar al inicio.
- **Listados que solo informan** («Resumen de pago»): sin nada al final; el dato corto, en el texto final.

En una pantalla, las filas de una misma lista van seguidas, con el mismo tamaño, el mismo inicio y el mismo final, y separadas con config.divider o dentro de una Card. Dentro de una Card, la lista va a sangre y la fila toma el tamaño del relleno de la tarjeta (ver Decisiones). Dos listas distintas llevan cada una su encabezado, que pone la pantalla.

## Cuándo usarlo

- Para una fila de una lista de cosas del mismo tipo: opciones de un menú, ajustes o elementos que se recorren uno a uno.
- Una sola cosa que se pulsa por fila: la fila entera, que navega, marca la casilla o enciende el interruptor.
- Con config.trailing chevron cuando la fila lleva a otra pantalla.
- Con config.trailing switch para un ajuste que surte efecto al momento, y checkbox para marcar filas que se confirman después.
- El mismo inicio, el mismo final y el mismo tamaño en todas las filas de una lista.
- El título dice lo que es la fila, sin punto final; el detalle va en la descripción.
- Dentro de una Card, la lista va a sangre y la fila toma el tamaño del relleno de la tarjeta: su contenido empieza donde el del resto de la tarjeta.

```ejemplo
chevron icon description divider: Mis pedidos
switch description checked divider: Notificaciones
checkbox image description: Sala modular gris
none overline trailingText: Pago mensual
```

## Cuándo no usarlo

- Para elegir una sola opción entre varias con radios: eso es un RadioGroup, o una SelectionCard si cada opción lleva icono.
- Para una pregunta de formulario con varias casillas, leyenda y error: eso es un CheckboxGroup.
- Un botón, un enlace u otro control dentro de la fila, además de la fila: serían dos destinos uno dentro de otro.
- Para una acción que no lleva a otra pantalla, como «Cerrar sesión»: eso es un Button, que en el menú de cuenta va al final, separado del resto por un Divider y sin la variante danger, porque no borra nada.
- Como tarjeta suelta con borde o con fondo de color: el marco lo pone la lista o una Card.
- Un campo de texto, un aviso o un precio dentro de la fila: son composiciones de otros componentes.
- disabled sin explicar en la pantalla por qué.

## Variantes y jerarquías

El ListItem no tiene `config.variant`: tiene un solo aspecto. Lo que cambia de una fila a otra es qué lleva al inicio (`config.leading`), qué lleva al final y qué hace (`config.trailing`) y su tamaño (`config.size`).

| Final (`config.trailing`) | Qué hace la fila | Cuándo |
|---|---|---|
| `none` | Solo enseña: no se pulsa ni recibe el foco | Datos que se leen, como un resumen |
| `chevron` | Lleva a otra pantalla: se emite `events.onPress` | Menús y listados que se recorren |
| `checkbox` | Marca o desmarca la casilla: cambia `bindings.checked` | Elegir varias filas para confirmar después |
| `switch` | Enciende o apaga el ajuste al momento: cambia `bindings.checked` | Ajustes |

| Inicio (`config.leading`) | Qué es |
|---|---|
| `none` | Nada: el título empieza en el relleno |
| `icon` | Un icono de la librería del DSDD (`data.leadingIcon`) |
| `avatar` | Un Avatar del DSDD, del mismo tamaño que la fila |
| `image` | Una Image del DSDD cuadrada (`1-1`), decorativa |

| Tamaño (`config.size`) | Cuándo |
|---|---|
| `sm` | Listas densas en web, con poco texto |
| `md` | Por defecto |
| `lg` | Menús principales con imagen o con Avatar grande |

Dentro de una Card, la fila toma el tamaño de su relleno (`config.padding` de la Card): `sm`, `md` o `lg`. Los tres existen en las tres plataformas.

La jerarquía entre listas la dan su encabezado y su orden en la pantalla, no el aspecto de la fila.

**ListItem o SelectionCard.** El ListItem es una fila de una lista: lleva a otra pantalla, enciende un ajuste o se marca junto a otras. La
[SelectionCard](#/componentes/selection-card) es una pregunta con sus opciones a la vista: se responde eligiendo, con su leyenda y su error.

**Sin contenedor propio.** La lista va directamente en la pantalla o dentro de una Card, según lo que la rodee: la fila es la misma.

## Anatomía

```ejemplo
chevron icon overline description trailingText divider: Mis pedidos
```

1. **Contenedor** (`container`): la fila entera, a todo el ancho de su lista. Mide al menos su alto mínimo y crece hacia abajo con el contenido. Si se pulsa, se pulsa en cualquier punto.
2. **Inicio** (`leading`): un icono de la librería, un Avatar o una Image cuadrada, según `config.leading`. El Avatar y la Image son los componentes del DSDD, con sus tokens: la fila no los repite.
3. **Texto superior** (`overline`): una línea corta de contexto encima del título, pequeña y en seminegrita (`list-item.size.<tamaño>.overline-font-size` y `list-item.overline-font-weight`). Opcional.
4. **Título** (`title`): lo que es la fila, en seminegrita. Es su nombre accesible.
5. **Descripción** (`description`): el detalle, debajo del título, en peso normal y en el color secundario. Opcional.
6. **Texto final** (`trailing-text`): un dato corto al final, en el color secundario. Opcional, y nunca al lado de una casilla o un interruptor.
7. **Flecha** (`trailing-icon`): el icono chevron-right, con `config.trailing` chevron. Es un icono, no un IconButton: lo que se pulsa es la fila.
8. **Control** (`trailing-control`): un Checkbox o un Switch del DSDD con `config.labelHidden`, con `config.trailing` checkbox o switch. Toma el tamaño de la fila (el Switch de Android e iOS, siempre `lg`: ver Decisiones), y su nombre accesible es el título.
9. **Separador** (`separator`): un Divider subtle debajo de la fila, con `config.divider`.

**Otros tokens del componente.** Tipografía: `list-item.font-family`, `list-item.font-weight`, `list-item.secondary-font-weight`, `list-item.line-height`. Medidas: `list-item.radius`. Qué pinta cada uno lo dice su descripción en `list-item.tokens.json`.

## Estados

| Estado | De dónde sale | Qué pasa |
|---|---|---|
| Reposo | — | Fondo `list-item.bg.default`, título en `list-item.text.default` y el resto en `list-item.secondary.text.default` |
| Hover | `interactions.contenedor` | Solo en una fila que se pulsa: el fondo pasa a `list-item.bg.hover`. El texto no cambia de color ni de peso |
| Pulsado | `interactions.contenedor` | El fondo pasa a `list-item.bg.active` mientras se pulsa, y el texto secundario, a `list-item.secondary.text.active` (el color del título), para no bajar de 4,5:1 |
| Foco de teclado | `interactions.contenedor` | Anillo `list-item.focus-ring` por dentro de la fila, de `list-item.focus-ring-width` |
| Marcada o encendida | `bindings.checked` | La casilla se marca o el interruptor se enciende con sus propios tokens; la fila no cambia de fondo |
| Deshabilitada | `state.disabled` | No se pulsa, no recibe el foco y no avisa; el título, los textos y los iconos pasan a sus `.disabled`, y el control a su deshabilitado. Gana a hover, pulsado y foco |

Una fila con `config.trailing` none no tiene hover, pulsado ni foco: no se pulsa.

## Accesibilidad

- **Rol:** cada fila es un elemento de lista (`listitem`) dentro de una lista: quien usa el componente la pone en la lista de su plataforma, y el lector anuncia «lista, 5 elementos». Lo que se pulsa dentro tiene su propio rol: un enlace o un botón con la flecha, una casilla con el Checkbox y un interruptor con el Switch.
- **Nombre accesible:** el título (`data.label`). La descripción y el texto superior se leen después, como parte de la misma fila. Con casilla o interruptor, el control se llama como el título: no hay dos etiquetas. `accessibility.label` sustituye al título si hace falta otro nombre.
- **Teclado:** el foco salta de fila en fila, solo por las que se pulsan. Con la flecha, la fila se activa (`activate`); con casilla o interruptor, se marca o se enciende (`toggle`). Qué tecla hace cada cosa lo dice el documento de cada plataforma.
- **Una sola cosa que se pulsa por fila:** el control de dentro no tiene foco propio. Así el lector no anuncia dos veces la misma fila y el área no se parte en dos.
- **Iconos e imagen del inicio:** decorativos, porque el título ya dice lo que es la fila. El Avatar se anuncia solo si su nombre no es el título.
- **Contraste, en Coppel Light y en Coppel Dark,** medido con la fórmula de WCAG 2.2 sobre el fondo de la fila en reposo, en hover y pulsado: ningún texto baja de 5,92:1 y ningún icono de 3:1 (tabla en Decisiones). Mientras se pulsa, el texto secundario pasa al color del título, porque el suyo se quedaba por debajo de 4,5:1.
- **Sin depender del color:** que la fila lleva a otra pantalla lo dice la flecha, y que está marcada, la marca de la casilla o la posición del pulgar.

Está comprobado con `validar.mjs` (contraste del título sobre la fila y del texto secundario sobre las superficies) y con la medición de la propuesta de /dsdd del 16/11/2026. Esta guía no certifica el comportamiento con VoiceOver, TalkBack ni lectores de escritorio, que está sin probar.

## Decisiones

- 16/11/2026 · **Un componente, ListItem, en las tres plataformas** (decisión del responsable del DSDD, 15/11/2026, tabla por plataforma). Es la fila de lista de Material 3 (`ListItem`), la celda de las HIG (`UIListContentConfiguration`, la fila de `List`) y el `ListView` de Spectrum. El nombre es el de Material y Compose; en producción se llamaba ItemList, AvatarItem y MenuCard.
- 16/11/2026 · **Las variantes del ItemList de Android, una por combinación, pasan a cuatro propiedades** (`config.size`, `config.leading`, `config.trailing` y `config.divider`) y cuatro textos. El número de líneas («1 line», «2 line», «3 line+») no es una propiedad: lo decide el contenido, y la fila crece.
- 16/11/2026 · **Sin radio.** El Radio solo existe dentro de un RadioGroup (`partOf`), y no tiene `bindings` ni `events`: la opción elegida es el `bindings.value` del grupo. Una fila no puede guardar ese valor sin romper la norma, y un radio dentro de una fila suelta sería un radio fuera de su grupo. Por eso **una lista de filas con radio es un RadioGroup** (las opciones de un RadioGroup en columna ya son filas que se pulsan enteras, con título y texto de ayuda) **o una SelectionCard** si cada opción lleva icono y descripción. Las variantes de producción con radio, al inicio o al final, van a esos dos. Elegir una opción en filas con Avatar o con imagen no cabe hoy en ninguno de los dos: es una pregunta abierta para el equipo, no una propiedad de la fila.
- 16/11/2026 · **El control, siempre al final.** En Android la casilla, el radio y el interruptor iban también al inicio. Al final, como en las HIG y en los ajustes de las dos plataformas, el inicio queda para lo que identifica la fila, los títulos de una lista quedan alineados y el lector lee el título antes que el control.
- 16/11/2026 · **Lo que se pulsa es la fila entera** (Material 3: «la fila entera es el objetivo»; HIG). Por eso la flecha es un icono y no un IconButton, y el Checkbox y el Switch van con `config.labelHidden` y sin área propia: el título es su nombre. Nada más se pulsa dentro de la fila (un «Ver más» dentro serían dos destinos, como decidió la Card).
- 16/11/2026 · **Composición** (regla 31 de /dsdd): el Avatar, la Image, el Checkbox, el Switch y el Divider son los componentes del DSDD, con sus tokens; los tokens `list-item.*` no los repiten. El Avatar, el Checkbox y el Switch toman el tamaño de la fila (`sm`, `md`, `lg`); la Image, el lado `list-item.size.<tamaño>.media`, con `config.aspectRatio` 1-1 y decorativa.
- 16/11/2026 · `scripts/dsdd-composicion-fuente.mjs` empareja `list-item` con `date-picker.day` (9 de 11 tokens): los dos son una pieza que se pulsa sobre `surface.raised`, con `surface.states.hover-subtle` y `surface.states.active-subtle` y el texto en `text.body.default`. El día del calendario no es un componente público, así que no es composición: es el parecido de semánticos que la regla 31 excluye.
- 16/11/2026 · **Un solo inicio.** El MenuCard de web llevaba a la vez un Avatar y un icono; su propia nota decía «utilizar solo uno de los dos». Va uno, el que diga `config.leading`.
- 16/11/2026 · **Fuera el vídeo** del inicio de Android (una miniatura de 114 × 64): el DSDD no tiene vídeo, y una miniatura apaisada desalinea los títulos de la lista. Si hace falta, es una Image cuadrada.
- 16/11/2026 · **Fuera la fila de color.** El «Text color» de iOS (fondo `#1C42E8` y texto blanco) era un atajo promocional de Home, y el AvatarItem y el MenuCard de web eran filas con borde y radio sueltas. Una fila de lista no lleva marco propio: el marco lo pone la lista o una Card (`config.variant` outline), y una llamada de atención de color es una composición con la Card o un Banner. Así el ListItem tiene un solo aspecto y sus estados se leen igual en todas las pantallas.
- 16/11/2026 · **El aviso del MenuCard** («Servicio no disponible en este momento») es un Alert compuesto encima de la fila, no una parte de ella (decisión del responsable del DSDD, 15/11/2026).
- 16/11/2026 · **Fuera el campo de texto dentro de la fila** (el «Content=Textfield» de iOS): una fila con un campo son dos cosas que se pulsan. Es una composición con un TextField.
- 16/11/2026 · **Un dato corto al final** (`data.trailingText`, el «Text» de Android e iOS), solo sin casilla ni interruptor: al lado de un control parece su etiqueta o su estado (`constraints`). Un importe con formato de moneda es pregunta abierta: lo escribiría el Price.
- 16/11/2026 · **Título en seminegrita** (`font-weight.label`), como las etiquetas del Checkbox, del Radio y de la SelectionCard, y como el AvatarItem y el iOS de producción; la descripción en `font-weight.body` y en el color secundario. Así título y detalle se distinguen por tres señales: peso, tamaño y color.
- 16/11/2026 · **El cursor y el pulsado cambian el fondo**, a `surface.states.hover-subtle` y `surface.states.active-subtle`, como la opción del Select. El texto no cambia, salvo el secundario mientras se pulsa, que toma el color del título para seguir por encima de 4,5:1. En producción el pulsado pasaba a gris (`#DEDEDE`), que sobre blanco no llega a 1,4:1 y se confunde con deshabilitado. El fondo en reposo es `surface.raised`; la fila no lleva borde, y la separación es el Divider.
- 16/11/2026 · **El separador es un Divider subtle sin sangría** (`config.inset` none), y no una línea propia: sus tokens son los del Divider. La sangría del Divider (16) no coincide con el inicio del título cuando hay icono o imagen, y una sangría propia sería un valor nuevo; sin sangría, la línea separa las filas igual en los tres tamaños.
- 16/11/2026 · **Tres tamaños** (`sm`, `md`, `lg`), los del AvatarItem de web y los del Avatar, el Checkbox y el Switch que la fila lleva dentro. El alto mínimo de `sm` es 48, el área táctil de Android: una fila nunca queda por debajo del mínimo de ninguna plataforma.
- 16/11/2026 · **Contraste medido** por estado, cada texto con su token de ese estado, con la fórmula de WCAG 2.2 (control positivo: #767676 sobre blanco da 4,54:1). Fondos: reposo · hover · pulsado.

| Texto o icono | Coppel Light | Coppel Dark |
|---|---|---|
| Título (`list-item.text`) | 16,65 · 11,12 · 7,85 | 10,58 · 13,63 · 10,77 |
| Texto secundario (`list-item.secondary.text`; pulsado, en `text.body.default`) | 8,86 · 5,92 · 7,85 | 6,62 · 8,53 · 10,77 |
| Iconos (`list-item.icon`) | 16,65 · 11,12 · 7,85 | 10,58 · 13,63 · 10,77 |
| Anillo de foco (`list-item.focus-ring`), mínimo 3:1 | 7,01 · 4,68 · 3,30 | 4,31 · 5,55 · 4,38 |
| Descartado: `text.body.secondary` en pulsado, sobre `surface.states.active-subtle` | **4,18** | — |
| Descartado: el gris del pulsado de producción `#DEDEDE` contra el blanco | 1,35 | — |

- 16/11/2026 · **El anillo de foco** cumple 3:1 sobre la fila en reposo y en hover en los dos temas. Sobre el fondo pulsado de Coppel Light baja de 3:1 (tabla): solo ocurre mientras se pulsa con Espacio una fila enfocada, un instante, y es el mismo par de semánticos que la opción del Select. Se deja así y se declara; si el equipo lo quiere cubrir, el remedio es un semántico de foco más oscuro, no uno del componente.
- 16/11/2026 · **Límites de palabras**: cuatro en el texto superior, cinco en el título y tres en el dato final. La documentación de iOS pedía tres en el título; un menú de cuenta usa a menudo cuatro o cinco («Métodos de pago guardados»). Está en `openQuestions`.
- 16/11/2026 · La «Descripción general» de iOS (selección múltiple con el botón derecho, doble clic y una sola línea de texto) describe una lista de escritorio, no la de la app, y contradice sus propios ejemplos de dos líneas: no se migra. El texto crece hacia abajo, que es lo que pedía su «No permitido» (no deformar el componente en vertical).
- 16/11/2026 · Todas estas decisiones son propuesta de /dsdd, con su regla 2. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 17/11/2026 · **Los límites de palabras se quedan.** Cuatro en el texto superior, cinco en el título y tres en el dato final: el título de cinco cabe en una línea de un teléfono de 360 dp con imagen y dato final, y tres, como pedía producción, cortaba nombres reales («Pago mensual de ropa»).
- 18/11/2026 · **Deslizar una fila es un comportamiento del ListItem, no un componente** (CDS-T22). En iOS, las acciones las pinta el sistema (`.swipeActions`) con el fondo de los tokens; en Android se construye con el ListItem. Toda acción que se hace deslizando tiene también otra forma de hacerse sin deslizar, como un menú en la fila (WCAG 2.5.7).
- 18/11/2026 · **«Cerrar sesión» es un Button al final del menú de cuenta, separado por un Divider y sin danger** (CDS-T46; contrastado con Apple HIG y Carbon). danger es para lo que borra, y cerrar sesión no borra nada.
- 08/12/2026 · **Dentro de una Card, la lista va a sangre y la fila toma el tamaño del relleno de la tarjeta** (CDS-T111). La fila sumaba su relleno al de la tarjeta, y su contenido empezaba más adentro que el resto: 16 en los patterns de Web y 24 en los de las apps (12 de 12 filas dentro de una Card en cada archivo), con títulos de HelpCard partidos en dos líneas a 328 de ancho en las apps (3 de 6). La decisión, las alternativas descartadas y los sistemas de referencia están en la guía de la Card (`card.guia.md`, Decisiones del 08/12/2026), porque la sangre la pone la tarjeta. Aquí cambia lo de la fila: conserva su relleno (`list-item.size.<tamaño>.padding-horizontal`), que mide lo mismo que `card.padding.<relleno>` en cada tamaño, y por eso el tamaño de la fila es el del relleno de la tarjeta. Con eso, el fondo de cursor y de pulsado de una fila que se pulsa llega al borde de la tarjeta, y el título no queda pegado a él.
- 08/12/2026 · **Los tres tamaños también en Android e iOS** (CDS-T111). Los documentos de las dos plataformas ya decían `sm`, `md` y `lg`, con `md` por defecto, pero las librerías de Figma de las apps solo tenían `lg`, y los patterns que piden `md` salían con `lg`. Se quedan los tres: una fila dentro de una Card `md` (la de los patterns de las apps) necesita el `md` para alinearse, y una Card `sm`, el `sm`. Ningún tamaño baja del área de la plataforma: el alto mínimo de `sm` es `list-item.size.sm.height`, el área táctil de Android y más que la de iOS.
- 08/12/2026 · **El Switch de las apps es `lg` en todos los tamaños de la fila** (CDS-T111). El contrato decía que el Switch toma el tamaño de la fila, y el Switch de Android e iOS dice que las apps solo usan `lg` (`switch.android.md` y `switch.ios.md`, tabla de nombres). Las dos no podían cumplirse con una fila `sm` o `md`; manda la del Switch, porque es su componente (regla 4 de /dsdd), y la fila lo dice en su contrato. Cabe: el carril `lg` mide `switch.size.lg.height`, lo mismo que deja libre una fila `sm` o `md` (su alto mínimo menos dos veces su `padding-vertical`). El Avatar y el Checkbox sí tienen los tres tamaños en las apps.
- 16/12/2026 · **El texto superior se distingue de la descripción** (CDS-T76, evaluación de Iván): iban con el mismo tamaño, peso y color en los tres tamaños de fila. El superior pasa a 12 y en seminegrita, `font-size.label.sm` y `font-weight.label`; la descripción se queda en peso normal, a 12 en `sm` y a 14 en `md` y `lg`. En `sm` miden lo mismo y los separa el peso. El color no cambia: más claro no llegaría a 4,5:1 con el cursor encima. Es lo que hace Material 3, con el texto superior en un estilo de etiqueta.
- 16/12/2026 · **La flecha no es una variante de más** (CDS-T76): `config.trailing` dice qué hace la fila, y la flecha es su señal. Tampoco lo son el icono, el Avatar y la imagen: es un hueco al inicio, `config.leading`, con tres contenidos.
