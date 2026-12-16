# ListItem · Android

**Versión del contrato:** 0.4.0 · **Categoría:** containers · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** XML (Views), Jetpack Compose

## Propósito y alcance

Presenta una fila de una lista con su título y su texto de apoyo, y si hace falta un icono, un Avatar o una Image al inicio y una flecha, una casilla o un interruptor al final; si se pulsa, se pulsa entera.

> **Borrador (16/11/2026).** Propuesta de /dsdd desde el ItemList de los Figma de producción de Android e iOS, el AvatarItem y el MenuCard de web y el ItemList_variant de Retail, que solo son inventario. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.

Presenta una fila de una lista: lo que es (el título), un detalle que ayuda a elegirla (la descripción) y, si hace falta, algo que la identifica al inicio y algo que dice qué hace al final. **La fila entera es una sola cosa que se pulsa**: lleva a otra pantalla (con la flecha), marca una casilla o enciende un interruptor. Sin nada al final, solo enseña.

Dónde acaba y empieza su vecino más parecido:

- **Card:** un bloque con contenido libre (cabecera, cuerpo y acciones). El ListItem es una fila de forma fija que se repite; varias filas pueden ir dentro de una Card, que pone el marco.
- **Checkbox y Switch:** el control con su etiqueta, en un formulario. El ListItem los lleva al final cuando la fila tiene además un icono, un Avatar o una imagen, una descripción larga o forma parte de una lista de ajustes.
- **RadioGroup y SelectionCard:** elegir una sola opción entre varias. El ListItem no lleva radio (ver Decisiones).
- **SelectOption:** una opción de la lista de un Select, que vive dentro de él. El ListItem va en una lista que está en la página.

Esta spec se genera desde `componentes/list-item/list-item.contrato.json`, `componentes/list-item/list-item.guia.md`, `componentes/list-item/list-item.android.md`, `tokens/componentes/list-item.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- **Menús de cuenta y de ajustes** («Mis pedidos», «Métodos de pago», «Direcciones»): cada fila lleva a su pantalla, con un icono al inicio y la flecha al final. Es el uso principal de producción, en «Mi cuenta».
- **Ajustes que se encienden** («Notificaciones», «Usar Face ID»): con el interruptor al final, que surte efecto al momento.
- **Elementos que se marcan para confirmar después** («Productos para devolver»): con la casilla al final y la imagen del producto al inicio.
- **Listados de personas o cuentas** («Beneficiarios»): con el Avatar al inicio.
- **Listados que solo informan** («Resumen de pago»): sin nada al final; el dato corto, en el texto final.

En una pantalla, las filas de una misma lista van seguidas, con el mismo tamaño, el mismo inicio y el mismo final, y separadas con config.divider o dentro de una Card. Dentro de una Card, la lista va a sangre y la fila toma el tamaño del relleno de la tarjeta (ver Decisiones). Dos listas distintas llevan cada una su encabezado, que pone la pantalla.

### Cuándo usarlo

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

### Cuándo no usarlo

- Para elegir una sola opción entre varias con radios: eso es un RadioGroup, o una SelectionCard si cada opción lleva icono.
- Para una pregunta de formulario con varias casillas, leyenda y error: eso es un CheckboxGroup.
- Un botón, un enlace u otro control dentro de la fila, además de la fila: serían dos destinos uno dentro de otro.
- Para una acción que no lleva a otra pantalla, como «Cerrar sesión»: eso es un Button, que en el menú de cuenta va al final, separado del resto por un Divider y sin la variante danger, porque no borra nada.
- Como tarjeta suelta con borde o con fondo de color: el marco lo pone la lista o una Card.
- Un campo de texto, un aviso o un precio dentro de la fila: son composiciones de otros componentes.
- disabled sin explicar en la pantalla por qué.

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

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | Sí | La fila entera, a todo el ancho de su lista, con el fondo list-item.bg y el relleno list-item.size.\<tamaño>. Mide al menos list-item.size.\<tamaño>.height y crece hacia abajo con su contenido. Con config.trailing chevron, checkbox o switch se pulsa en cualquier punto, y es la única parte que se pulsa. |
| `leading` | slot | Con `config.leading` | No | Lo que identifica la fila, a la izquierda y centrado con el título. Según config.leading: un icono de la librería del DSDD (data.leadingIcon), un Avatar del DSDD del mismo config.size que la fila o una Image del DSDD con config.aspectRatio 1-1 y config.decorative, del lado list-item.size.\<tamaño>.media. Uno solo. El Avatar y la Image los pone quien usa la fila, con su propia API. |
| `overline` | text | Con `data.overline` | No | Una línea corta encima del título que da el contexto de la fila: una categoría, un número de pedido o una fecha. Opcional. |
| `title` | text | Siempre | No | Lo que es la fila, en seminegrita. Es el nombre accesible de la fila y, con casilla o interruptor, también el de ese control. |
| `description` | text | Con `data.description` | No | El texto de apoyo, debajo del título y en el color secundario: el detalle que ayuda a elegir la fila. Hasta tres líneas; si no cabe, la fila crece. |
| `trailing-text` | text | Con `data.trailingText` | No | Un dato corto al final, alineado a la derecha y en el color secundario: un recuento o un estado («2 de 24», «Activa»). Va delante de la flecha. No lleva casilla ni interruptor al lado. |
| `trailing-icon` | icon | Con `config.trailing` | No | La flecha chevron-right de la librería del DSDD, al final, con config.trailing chevron: dice que la fila lleva a otra pantalla. Es un icono y no un IconButton: lo que se pulsa es la fila entera. Es decorativa: el rol de enlace o de botón ya lo dice. |
| `trailing-control` | control | Con `config.trailing` | No | Con config.trailing checkbox, es un Checkbox del DSDD con config.labelHidden y el mismo config.size que la fila; con switch, un Switch del DSDD con config.labelHidden, del mismo config.size en web y lg en Android e iOS, donde el Switch solo tiene esa talla. Su nombre accesible es el título de la fila, y no tiene área propia: pulsar la fila entera lo cambia. |
| `separator` | indicator | Con `config.divider` | No | Es un Divider del DSDD subtle, horizontal y sin sangría (config.inset none), pegado al borde inferior de la fila. Separa una fila de la siguiente; la última de la lista no lo lleva. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la fila para los tests (por ejemplo, account-menu-orders).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `leadingIcon` | icon | — | — | No | `leading` | — | Icono de la librería del DSDD al inicio, con config.leading icon. Es decorativo: la fila la nombra el título. |
| `overline` | string | — | — | No | `overline` | — | Línea de contexto encima del título («Pedido 4521»), sin punto final. Como mucho, 4 palabras. |
| `label` | string | — | — | Sí | `title` | — | El título de la fila, sin punto final y empezando por mayúscula («Mis pedidos»). Como mucho, 5 palabras. |
| `description` | string | — | — | No | `description` | — | Texto de apoyo debajo del título («Revisa el estado de tus compras»). Sin punto final si es una sola frase. |
| `trailingText` | string | — | — | No | `trailing-text` | — | Dato corto al final de la fila («2 de 24»). Solo con config.trailing none o chevron. Como mucho, 3 palabras. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `checked` | boolean | `false` | `onCheckedChange` | `trailing-control` | Si la casilla está marcada o el interruptor encendido, con config.trailing checkbox o switch. La persona lo cambia al pulsar la fila entera: se emite onCheckedChange con el valor nuevo, y quien usa la fila lo guarda. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `container` | `list-item.size.*` | Alto mínimo, relleno, textos, icono e imagen de la fila, de los tokens list-item.size.\*. El Avatar y el Checkbox que lleva toman el mismo tamaño, y el Switch también en web (en las apps, lg). sm para listas densas, md por defecto y lg para un menú con imagen. Dentro de una Card, el mismo tamaño que su config.padding. Todas las filas de una lista miden lo mismo. |
| `leading` | enum | `none` · `icon` · `avatar` · `image` | `none` | No | `leading` | — | Qué va al inicio: nada, un icono de la librería, un Avatar o una Image cuadrada. Si una fila de la lista lo lleva, lo llevan todas, para que los títulos queden alineados. |
| `trailing` | enum | `none` · `chevron` · `checkbox` · `switch` | `none` | No | `container` | — | Qué va al final y qué hace la fila. none: solo enseña, no se pulsa. chevron: lleva a otra pantalla y se emite onPress. checkbox o switch: la fila entera marca o enciende el control y cambia bindings.checked. |
| `divider` | boolean | — | `false` | No | `separator` | — | Pone un Divider debajo de la fila. Se usa en todas las filas de una lista salvo en la última. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `disabled` | boolean | — | `false` | No | — | — | La fila no se puede pulsar ni cambiar, y el foco la salta. Los textos y el icono pasan a list-item.\*.disabled, y la casilla o el interruptor, a su deshabilitado. Debe explicarse por qué en la pantalla. Anula: `interactions`, `events.onPress`, `events.onCheckedChange`. |

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `container` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `listitem` · teclado: `activate` · `toggle`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | — | — | Nombre accesible de la fila cuando tiene que ser distinto de data.label (por ejemplo, para añadir el dato de data.trailingText: «Mis pedidos, 2 en camino»). |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onPress` | event · lleva `none` | — | — | No | — | — | Se emite al pulsar una fila con config.trailing chevron. No se emite con state.disabled ni en una fila que no se pulsa. |
| `onCheckedChange` | event · lleva `boolean` | — | — | No | — | — | Se emite al pulsar una fila con config.trailing checkbox o switch, con el valor nuevo. Es el aviso de cambio de bindings.checked. No se emite con state.disabled. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.leading` = `icon` | que esté `data.leadingIcon` | error | Con config.leading icon, la fila necesita su icono: data.leadingIcon. |
| `config.trailing` = `checkbox` | que no esté `data.trailingText` | warning | Un dato al final al lado de la casilla parece su etiqueta: va en data.description. |
| `config.trailing` = `switch` | que no esté `data.trailingText` | warning | Un dato al final al lado del interruptor parece su estado: va en data.description. |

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

**ListItem o SelectionCard.** El ListItem es una fila de una lista: lleva a otra pantalla, enciende un ajuste o se marca junto a otras. La [SelectionCard](#/componentes/selection-card) es una pregunta con sus opciones a la vista: se responde eligiendo, con su leyenda y su error.

**Sin contenedor propio.** La lista va directamente en la pantalla o dentro de una Card, según lo que la rodee: la fila es la misma.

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

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `list-item.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo de la fila en reposo. |
| `list-item.bg.hover` | color | `surface.states.hover-subtle` | #CAD2F3 | #0B1542 | Con el cursor encima de una fila que se pulsa. |
| `list-item.bg.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | Mientras se pulsa. |
| `list-item.bg.disabled` | color | `surface.raised` | #FFFFFF | #2E2E2E | Deshabilitada: el fondo no cambia; cambian los textos y el icono. |
| `list-item.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | El título. |
| `list-item.text.hover` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `list-item.text.active` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `list-item.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `list-item.secondary.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `list-item.secondary.text.hover` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `list-item.secondary.text.active` | color | `text.body.default` | #081754 | #E3E3E3 | Mientras se pulsa, el texto secundario pasa al color del título: sobre surface.states.active-subtle, text.body.secondary se queda por debajo de 4,5:1 en Coppel Light. |
| `list-item.secondary.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `list-item.icon.default` | color | `icon.default` | #081754 | #E3E3E3 | El icono del inicio y la flecha del final. |
| `list-item.icon.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `list-item.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco por dentro de la fila, al llegar con el teclado. |
| `list-item.focus-ring-width` | dimension | `focus.width` | 2px | 2px | — |
| `list-item.size.sm.height` | dimension | `spacing.48` | 48px | 48px | Alto mínimo de la fila: el de una línea. En Android es también el área táctil mínima. |
| `list-item.size.sm.padding-horizontal` | dimension | `spacing.12` | 12px | 12px | — |
| `list-item.size.sm.padding-vertical` | dimension | `spacing.8` | 8px | 8px | — |
| `list-item.size.sm.gap` | dimension | `spacing.12` | 12px | 12px | Entre el inicio, los textos, el dato final y el control. |
| `list-item.size.sm.font-size` | dimension | `font-size.body.md` | 14px | 14px | El título. |
| `list-item.size.sm.overline-font-size` | dimension | `font-size.label.sm` | 12px | 12px | El texto superior: el tamaño más pequeño de la fila. |
| `list-item.size.sm.secondary-font-size` | dimension | `font-size.body.sm` | 12px | 12px | La descripción y el dato final. |
| `list-item.size.sm.icon` | dimension | `size.icon.md` | 20px | 20px | El icono del inicio y la flecha del final. |
| `list-item.size.sm.media` | dimension | `size.control.md` | 40px | 40px | Lado de la Image cuadrada del inicio. |
| `list-item.size.md.height` | dimension | `spacing.56` | 56px | 56px | Alto mínimo de la fila: el de una línea. |
| `list-item.size.md.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | — |
| `list-item.size.md.padding-vertical` | dimension | `spacing.12` | 12px | 12px | — |
| `list-item.size.md.gap` | dimension | `spacing.16` | 16px | 16px | — |
| `list-item.size.md.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `list-item.size.md.overline-font-size` | dimension | `font-size.label.sm` | 12px | 12px | — |
| `list-item.size.md.secondary-font-size` | dimension | `font-size.body.md` | 14px | 14px | — |
| `list-item.size.md.icon` | dimension | `size.icon.lg` | 24px | 24px | — |
| `list-item.size.md.media` | dimension | `size.control.lg` | 48px | 48px | — |
| `list-item.size.lg.height` | dimension | `spacing.56` | 56px | 56px | Alto mínimo de la fila: el de una línea. Con imagen o con dos líneas, la fila crece con su relleno. |
| `list-item.size.lg.padding-horizontal` | dimension | `spacing.24` | 24px | 24px | — |
| `list-item.size.lg.padding-vertical` | dimension | `spacing.16` | 16px | 16px | — |
| `list-item.size.lg.gap` | dimension | `spacing.16` | 16px | 16px | — |
| `list-item.size.lg.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `list-item.size.lg.overline-font-size` | dimension | `font-size.label.sm` | 12px | 12px | — |
| `list-item.size.lg.secondary-font-size` | dimension | `font-size.body.md` | 14px | 14px | — |
| `list-item.size.lg.icon` | dimension | `size.icon.lg` | 24px | 24px | — |
| `list-item.size.lg.media` | dimension | `spacing.56` | 56px | 56px | — |
| `list-item.radius` | dimension | `rounded.none` | 0px | 0px | Sin radio: la fila ocupa el ancho de su lista, y el radio, si lo hay, es el de la lista o el de la Card que la contiene. |
| `list-item.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `list-item.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | El título, en seminegrita, como las etiquetas del Checkbox, del Radio y de la SelectionCard. |
| `list-item.overline-font-weight` | fontWeight | `font-weight.label` | 600 | 600 | El texto superior, en seminegrita: con su tamaño, lo distingue de la descripción, que va en el mismo color. |
| `list-item.secondary-font-weight` | fontWeight | `font-weight.body` | 400 | 400 | La descripción y el dato final. |
| `list-item.line-height` | number | `line-height.body` | 1.5 | 1.5 | — |
| `list-item.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | — |
| `list-item.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | — |

## Contenido

Guía de voz: contenido/escritura. Límites: `overline`, como mucho 4 palabras; `label`, como mucho 5 palabras; `trailingText`, como mucho 3 palabras.

## Accesibilidad

- **Rol:** cada fila es un elemento de lista (`listitem`) dentro de una lista: quien usa el componente la pone en la lista de su plataforma, y el lector anuncia «lista, 5 elementos». Lo que se pulsa dentro tiene su propio rol: un enlace o un botón con la flecha, una casilla con el Checkbox y un interruptor con el Switch.
- **Nombre accesible:** el título (`data.label`). La descripción y el texto superior se leen después, como parte de la misma fila. Con casilla o interruptor, el control se llama como el título: no hay dos etiquetas. `accessibility.label` sustituye al título si hace falta otro nombre.
- **Teclado:** el foco salta de fila en fila, solo por las que se pulsan. Con la flecha, la fila se activa (`activate`); con casilla o interruptor, se marca o se enciende (`toggle`). Qué tecla hace cada cosa lo dice el documento de cada plataforma.
- **Una sola cosa que se pulsa por fila:** el control de dentro no tiene foco propio. Así el lector no anuncia dos veces la misma fila y el área no se parte en dos.
- **Iconos e imagen del inicio:** decorativos, porque el título ya dice lo que es la fila. El Avatar se anuncia solo si su nombre no es el título.
- **Contraste, en Coppel Light y en Coppel Dark,** medido con la fórmula de WCAG 2.2 sobre el fondo de la fila en reposo, en hover y pulsado: ningún texto baja de 5,92:1 y ningún icono de 3:1 (tabla en Decisiones). Mientras se pulsa, el texto secundario pasa al color del título, porque el suyo se quedaba por debajo de 4,5:1.
- **Sin depender del color:** que la fila lleva a otra pantalla lo dice la flecha, y que está marcada, la marca de la casilla o la posición del pulgar.

Está comprobado con `validar.mjs` (contraste del título sobre la fila y del texto secundario sobre las superficies) y con la medición de la propuesta de /dsdd del 16/11/2026. Esta guía no certifica el comportamiento con VoiceOver, TalkBack ni lectores de escritorio, que está sin probar.

### En Android

- **Nivel WCAG:** AA · **Rol:** ninguno sin acción; `Role.Button` con la flecha; `Role.Checkbox` o `Role.Switch` con el control.

**TalkBack**

- Lee la fila entera de una vez: título, descripción, texto superior y, con el control, «casilla marcada» o «activado».
- Con la flecha, «Toca dos veces para activar»; con el control, «Toca dos veces para cambiar».
- Con `enabled = false`, «desactivado».
- En la lista, «elemento 2 de 5».

## Reglas: siempre y nunca

### Siempre

- Para una fila de una lista de cosas del mismo tipo: opciones de un menú, ajustes o elementos que se recorren uno a uno.
- Una sola cosa que se pulsa por fila: la fila entera, que navega, marca la casilla o enciende el interruptor.
- Con config.trailing chevron cuando la fila lleva a otra pantalla.
- Con config.trailing switch para un ajuste que surte efecto al momento, y checkbox para marcar filas que se confirman después.
- El mismo inicio, el mismo final y el mismo tamaño en todas las filas de una lista.
- El título dice lo que es la fila, sin punto final; el detalle va en la descripción.
- Dentro de una Card, la lista va a sangre y la fila toma el tamaño del relleno de la tarjeta: su contenido empieza donde el del resto de la tarjeta.

### Nunca

- Para elegir una sola opción entre varias con radios: eso es un RadioGroup, o una SelectionCard si cada opción lleva icono.
- Para una pregunta de formulario con varias casillas, leyenda y error: eso es un CheckboxGroup.
- Un botón, un enlace u otro control dentro de la fila, además de la fila: serían dos destinos uno dentro de otro.
- Para una acción que no lleva a otra pantalla, como «Cerrar sesión»: eso es un Button, que en el menú de cuenta va al final, separado del resto por un Divider y sin la variante danger, porque no borra nada.
- Como tarjeta suelta con borde o con fondo de color: el marco lo pone la lista o una Card.
- Un campo de texto, un aviso o un precio dentro de la fila: son composiciones de otros componentes.
- disabled sin explicar en la pantalla por qué.

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML (Views) | beta | 0.1.0 | 16/11/2026 | Vista propia DsListItemView para la fila de un RecyclerView, con MaterialCheckBox y MaterialSwitch del DS |
| Jetpack Compose | beta | 0.1.0 | 16/11/2026 | ListItem de Material 3 para Compose, con los colores, los textos y el relleno de los tokens del DS |

#### Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` (por confirmar) | `Modifier.testTag` |
| `data.leadingIcon` | `app:leadingIcon` (un drawable de la librería del DS) | Parámetro `leadingIcon: DsIcon?` |
| `data.overline` | `app:overline` | `overlineContent` de `ListItem` |
| `data.label` | `app:label` | `headlineContent` de `ListItem` |
| `data.description` | `app:description` | `supportingContent` de `ListItem` |
| `data.trailingText` | `app:trailingText` | Parámetro `trailingText`, dentro de `trailingContent` |
| `bindings.checked` | `isChecked` y `setChecked` del control | Parámetro `checked` (state hoisting) |
| `config.size` | `app:listItemSize` (`sm`, `md`, `lg`) | Parámetro `size: ListItemSize` |
| `config.leading` | `app:leading` (`none`, `icon`, `avatar`, `image`), con la vista en el hueco `leading_container` | Parámetro `leading: ListItemLeading`, con el composable en `leadingContent` |
| `config.trailing` | `app:trailing` (`none`, `chevron`, `checkbox`, `switch`) | Parámetro `trailing: ListItemTrailing` |
| `config.divider` | `DsDividerItemDecoration` del `RecyclerView` (por confirmar) | Parámetro `divider`: un `DsDivider` debajo |
| `state.disabled` | `isEnabled = false` | `enabled = false` (Compose lo invierte) |
| `accessibility.label` | `contentDescription` de la fila | `Modifier.semantics { contentDescription = … }` |
| `events.onPress` | `setOnClickListener` de la fila | Parámetro `onPress`, en `Modifier.clickable(role = Role.Button)` |
| `events.onCheckedChange` | `setOnCheckedChangeListener` del control | Parámetro `onCheckedChange: (Boolean) -> Unit`, en `Modifier.toggleable` |

#### Solo en esta plataforma

- **La lista es un `RecyclerView` (XML) o una `LazyColumn` (Compose):** la fila no pinta el marco de la lista. TalkBack anuncia el recuento con `collectionInfo` en la lista y `collectionItemInfo` en cada fila.
- El efecto de pulsado de Material (`ripple`) se sustituye por el fondo `list-item.bg.active`: el estado se ve igual que en web y en iOS.

#### Área táctil y texto

- **Área táctil:** la fila entera, con 48 × 48 dp como mínimo (`minimumInteractiveComponentSize`), que es el alto mínimo de la fila `sm`. La casilla y el interruptor no tienen área propia: se pulsa la fila, que mide lo que su área, y las filas de una lista se apilan sin hueco.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema. La fila crece hacia abajo; el título y la descripción no se cortan.

#### Reglas de la plataforma

- **Compose:** `ListItem` de Material 3, con `ListItemDefaults.colors` desde los tokens `list-item.*` y el relleno de `list-item.size.<tamaño>`. El Avatar, la Image, el Checkbox y el Switch del DS van en `leadingContent` y `trailingContent`, con su propio tamaño.
- **Con la flecha,** `Modifier.clickable(role = Role.Button, onClick = onPress)` en la fila y la flecha como `Icon` sin `contentDescription`.
- **Con casilla o interruptor,** `Modifier.toggleable(value = checked, role = Role.Checkbox o Role.Switch, onValueChange = onCheckedChange)` en la fila, y el `DsCheckbox` o `DsSwitch` de dentro con `onCheckedChange = null`: no tiene foco ni área propia.
- `Modifier.semantics(mergeDescendants = true)` en la fila: TalkBack la lee como un solo elemento, con el título, la descripción y el estado del control.
- **XML:** `DsListItemView`, un `ConstraintLayout` para el `ViewHolder`, con los mismos huecos y la misma regla de una sola cosa que se pulsa.
- **El Switch, siempre `lg`:** con `trailing = Switch`, el `DsSwitch` va sin `size` en los tres tamaños de la fila: las apps solo usan su talla `lg` (`switch.android.md`). Su carril, `switch.size.lg.height`, cabe en lo que deja libre una fila `sm` o `md`. El Avatar y el Checkbox toman el tamaño de la fila.
- **Dentro de una `DsCard`,** las filas van en una `Column` con `Modifier.cardBleed()` (`card.android.md`), y cada una con el `size` igual al de la tarjeta.

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`list-item.bg.hover` → `DsTokens.ListItemBgHover`).

#### Jetpack Compose · Uso

```kotlin
LazyColumn {
    item { DsListItem(label = "Mis pedidos", description = "Revisa el estado de tus compras", leading = ListItemLeading.Icon, leadingIcon = DsIcons.Cart,
        trailing = ListItemTrailing.Chevron, divider = true, onPress = { abrirPedidos() }, modifier = Modifier.testTag("account-menu-orders")) }
    item { DsListItem(label = "Notificaciones", leading = ListItemLeading.Icon, leadingIcon = DsIcons.Notifications,
        trailing = ListItemTrailing.Switch, checked = avisos, onCheckedChange = { avisos = it }) }
}
```

#### Jetpack Compose · Componente

```kotlin
@Composable
fun DsListItem(
    label: String,
    modifier: Modifier = Modifier,
    size: ListItemSize = ListItemSize.Md,
    leading: ListItemLeading = ListItemLeading.None,
    leadingIcon: DsIcon? = null,
    leadingContent: (@Composable () -> Unit)? = null,
    overline: String? = null,
    description: String? = null,
    trailingText: String? = null,
    trailing: ListItemTrailing = ListItemTrailing.None,
    checked: Boolean = false,
    onCheckedChange: ((Boolean) -> Unit)? = null,
    onPress: (() -> Unit)? = null,
    divider: Boolean = false,
    enabled: Boolean = true,
) {
    val accion = when (trailing) {
        ListItemTrailing.Chevron -> Modifier.clickable(enabled = enabled, role = Role.Button) { onPress?.invoke() }
        ListItemTrailing.Checkbox -> Modifier.toggleable(checked, enabled, Role.Checkbox) { onCheckedChange?.invoke(it) }
        ListItemTrailing.Switch -> Modifier.toggleable(checked, enabled, Role.Switch) { onCheckedChange?.invoke(it) }
        ListItemTrailing.None -> Modifier
    }
    Column(modifier) {
        ListItem(
            modifier = accion.semantics(mergeDescendants = true) {}.heightIn(min = size.altoMinimo),
            overlineContent = overline?.let { { Text(it, style = size.superior) } },   // overline-font-size y overline-font-weight
            headlineContent = { Text(label, style = size.titulo) },
            supportingContent = description?.let { { Text(it, style = size.secundario) } },
            leadingContent = when (leading) {
                ListItemLeading.Icon -> { { Icon(leadingIcon!!.painter, contentDescription = null, Modifier.size(size.icono)) } }
                ListItemLeading.None -> null
                else -> leadingContent
            },
            trailingContent = {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(size.separacion)) {
                    if (trailingText != null && (trailing == ListItemTrailing.None || trailing == ListItemTrailing.Chevron)) Text(trailingText, style = size.secundario)
                    when (trailing) {
                        ListItemTrailing.Chevron -> Icon(DsIcons.ChevronRight.painter, contentDescription = null, Modifier.size(size.icono))
                        ListItemTrailing.Checkbox -> DsCheckbox(checked = checked, onCheckedChange = null, size = size.control, labelHidden = true, label = label, enabled = enabled)
                        ListItemTrailing.Switch -> DsSwitch(checked = checked, onCheckedChange = null, labelHidden = true, label = label, enabled = enabled)
                        ListItemTrailing.None -> Unit
                    }
                }
            },
            colors = ListItemDefaults.colors(containerColor = DsTokens.ListItemBgDefault, headlineColor = DsTokens.ListItemTextDefault,
                supportingColor = DsTokens.ListItemSecondaryTextDefault, overlineColor = DsTokens.ListItemSecondaryTextDefault,
                leadingIconColor = DsTokens.ListItemIconDefault, disabledHeadlineColor = DsTokens.ListItemTextDisabled),
        )
        if (divider) DsDivider(variant = DividerVariant.Subtle)
    }
}
```

#### XML · Uso

```xml
<com.coppel.dsdd.DsListItemView
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    app:leading="icon"
    app:leadingIcon="@drawable/ds_ic_cart"
    app:label="Mis pedidos"
    app:description="Revisa el estado de tus compras"
    app:trailing="chevron" />
```

## Traducción a Figma

Component set `ListItem`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `leading` | variante | `none` · `icon` · `avatar` · `image` | `config.leading` |
| `trailing` | variante | `none` · `chevron` · `checkbox` · `switch` | `config.trailing` |
| `checked` | variante | `false` · `true` | `bindings.checked` |
| `state` | variante | los estados de la plataforma | interactions |
| `showOverline` | booleano | — | `data.overline`: enseña `overline` |
| `overline` | texto | — | `data.overline` |
| `label` | texto | — | `data.label` |
| `showDescription` | booleano | — | `data.description`: enseña `description` |
| `description` | texto | — | `data.description` |
| `showTrailingText` | booleano | — | `data.trailingText`: enseña `trailing-text` |
| `trailingText` | texto | — | `data.trailingText` |
| `divider` | booleano | — | `config.divider`: enseña `separator` |

**Sin propiedad propia en Figma:**

- `state.disabled`: es el valor `disabled` de la variante `state`
- `data.leadingIcon`: lo enseña `config.leading`

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `list-item`: 51 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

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

## Preguntas abiertas

- ¿Hace falta elegir una sola opción en filas con Avatar o con imagen (una cuenta, una tarjeta guardada, una dirección con foto)? Hoy no cabe: el RadioGroup solo tiene texto y la SelectionCard solo un icono. Sería una decisión del equipo sobre el Radio o la SelectionCard, no una propiedad de esta fila.
- ¿Las filas que enseñan un importe («Pago mensual de ropa · $160») lo escriben con el Price? Hoy data.trailingText es un texto: si hace falta el formato de moneda, la fila necesitaría un hueco al final para un Price.
- ¿Coppel tendrá una lista de avisos o notificaciones en la que cada fila tenga que marcarse como no leída hasta que la persona la abra? Recomendación del cotejo: si la tiene, añadir state.unread al ListItem, con fondo y punto, y «no leída» también en el nombre accesible, porque el fondo y el punto solos no bastan (WCAG 1.4.1 y 1.3.1).

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 16/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 08/12/2026 | Beta | Dentro de una Card, la lista va a sangre y la fila toma el tamaño del relleno de la tarjeta (CDS-T111) |
| 0.4.0 | 16/12/2026 | Beta | El texto superior, más pequeño y en seminegrita, para distinguirlo de la descripción (CDS-T76) |

## Contrato completo · JSON

Contenido íntegro de `componentes/list-item/list-item.contrato.json`, con SHA-1 `c225c04d2fa1814a345b913a6c34c93b85e99563`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "list-item",
  "name": "ListItem",
  "version": "0.4.0",
  "category": "containers",
  "description": "Presenta una fila de una lista con su título y su texto de apoyo, y si hace falta un icono, un Avatar o una Image al inicio y una flecha, una casilla o un interruptor al final; si se pulsa, se pulsa entera.",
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
      "description": "La fila entera, a todo el ancho de su lista, con el fondo list-item.bg y el relleno list-item.size.<tamaño>. Mide al menos list-item.size.<tamaño>.height y crece hacia abajo con su contenido. Con config.trailing chevron, checkbox o switch se pulsa en cualquier punto, y es la única parte que se pulsa."
    },
    {
      "name": "leading",
      "kind": "slot",
      "presentWhen": "config.leading",
      "description": "Lo que identifica la fila, a la izquierda y centrado con el título. Según config.leading: un icono de la librería del DSDD (data.leadingIcon), un Avatar del DSDD del mismo config.size que la fila o una Image del DSDD con config.aspectRatio 1-1 y config.decorative, del lado list-item.size.<tamaño>.media. Uno solo. El Avatar y la Image los pone quien usa la fila, con su propia API."
    },
    {
      "name": "overline",
      "kind": "text",
      "presentWhen": "data.overline",
      "description": "Una línea corta encima del título que da el contexto de la fila: una categoría, un número de pedido o una fecha. Opcional."
    },
    {
      "name": "title",
      "kind": "text",
      "required": true,
      "description": "Lo que es la fila, en seminegrita. Es el nombre accesible de la fila y, con casilla o interruptor, también el de ese control."
    },
    {
      "name": "description",
      "kind": "text",
      "presentWhen": "data.description",
      "description": "El texto de apoyo, debajo del título y en el color secundario: el detalle que ayuda a elegir la fila. Hasta tres líneas; si no cabe, la fila crece."
    },
    {
      "name": "trailing-text",
      "kind": "text",
      "presentWhen": "data.trailingText",
      "description": "Un dato corto al final, alineado a la derecha y en el color secundario: un recuento o un estado («2 de 24», «Activa»). Va delante de la flecha. No lleva casilla ni interruptor al lado."
    },
    {
      "name": "trailing-icon",
      "kind": "icon",
      "presentWhen": "config.trailing",
      "description": "La flecha chevron-right de la librería del DSDD, al final, con config.trailing chevron: dice que la fila lleva a otra pantalla. Es un icono y no un IconButton: lo que se pulsa es la fila entera. Es decorativa: el rol de enlace o de botón ya lo dice."
    },
    {
      "name": "trailing-control",
      "kind": "control",
      "presentWhen": "config.trailing",
      "description": "Con config.trailing checkbox, es un Checkbox del DSDD con config.labelHidden y el mismo config.size que la fila; con switch, un Switch del DSDD con config.labelHidden, del mismo config.size en web y lg en Android e iOS, donde el Switch solo tiene esa talla. Su nombre accesible es el título de la fila, y no tiene área propia: pulsar la fila entera lo cambia."
    },
    {
      "name": "separator",
      "kind": "indicator",
      "presentWhen": "config.divider",
      "description": "Es un Divider del DSDD subtle, horizontal y sin sangría (config.inset none), pegado al borde inferior de la fila. Separa una fila de la siguiente; la última de la lista no lo lleva."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la fila para los tests (por ejemplo, account-menu-orders)."
  },
  "data": [
    {
      "name": "leadingIcon",
      "type": "icon",
      "part": "leading",
      "description": "Icono de la librería del DSDD al inicio, con config.leading icon. Es decorativo: la fila la nombra el título."
    },
    {
      "name": "overline",
      "type": "string",
      "part": "overline",
      "maxWords": 4,
      "description": "Línea de contexto encima del título («Pedido 4521»), sin punto final."
    },
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "title",
      "maxWords": 5,
      "description": "El título de la fila, sin punto final y empezando por mayúscula («Mis pedidos»)."
    },
    {
      "name": "description",
      "type": "string",
      "part": "description",
      "description": "Texto de apoyo debajo del título («Revisa el estado de tus compras»). Sin punto final si es una sola frase."
    },
    {
      "name": "trailingText",
      "type": "string",
      "part": "trailing-text",
      "maxWords": 3,
      "description": "Dato corto al final de la fila («2 de 24»). Solo con config.trailing none o chevron."
    }
  ],
  "bindings": [
    {
      "name": "checked",
      "type": "boolean",
      "default": false,
      "changeEvent": "onCheckedChange",
      "part": "trailing-control",
      "description": "Si la casilla está marcada o el interruptor encendido, con config.trailing checkbox o switch. La persona lo cambia al pulsar la fila entera: se emite onCheckedChange con el valor nuevo, y quien usa la fila lo guarda."
    }
  ],
  "config": [
    {
      "name": "size",
      "type": "enum",
      "values": [
        "sm",
        "md",
        "lg"
      ],
      "default": "md",
      "part": "container",
      "tokens": [
        "list-item.size.*"
      ],
      "description": "Alto mínimo, relleno, textos, icono e imagen de la fila, de los tokens list-item.size.*. El Avatar y el Checkbox que lleva toman el mismo tamaño, y el Switch también en web (en las apps, lg). sm para listas densas, md por defecto y lg para un menú con imagen. Dentro de una Card, el mismo tamaño que su config.padding. Todas las filas de una lista miden lo mismo."
    },
    {
      "name": "leading",
      "type": "enum",
      "values": [
        "none",
        "icon",
        "avatar",
        "image"
      ],
      "default": "none",
      "part": "leading",
      "description": "Qué va al inicio: nada, un icono de la librería, un Avatar o una Image cuadrada. Si una fila de la lista lo lleva, lo llevan todas, para que los títulos queden alineados."
    },
    {
      "name": "trailing",
      "type": "enum",
      "values": [
        "none",
        "chevron",
        "checkbox",
        "switch"
      ],
      "default": "none",
      "part": "container",
      "description": "Qué va al final y qué hace la fila. none: solo enseña, no se pulsa. chevron: lleva a otra pantalla y se emite onPress. checkbox o switch: la fila entera marca o enciende el control y cambia bindings.checked."
    },
    {
      "name": "divider",
      "type": "boolean",
      "default": false,
      "part": "separator",
      "description": "Pone un Divider debajo de la fila. Se usa en todas las filas de una lista salvo en la última."
    }
  ],
  "state": [
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "La fila no se puede pulsar ni cambiar, y el foco la salta. Los textos y el icono pasan a list-item.*.disabled, y la casilla o el interruptor, a su deshabilitado. Debe explicarse por qué en la pantalla.",
      "overrides": [
        "interactions",
        "events.onPress",
        "events.onCheckedChange"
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
    "role": "listitem",
    "keyboard": [
      "activate",
      "toggle"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "description": "Nombre accesible de la fila cuando tiene que ser distinto de data.label (por ejemplo, para añadir el dato de data.trailingText: «Mis pedidos, 2 en camino»)."
      }
    ]
  },
  "events": [
    {
      "name": "onPress",
      "type": "event",
      "payload": "none",
      "description": "Se emite al pulsar una fila con config.trailing chevron. No se emite con state.disabled ni en una fila que no se pulsa."
    },
    {
      "name": "onCheckedChange",
      "type": "event",
      "payload": "boolean",
      "description": "Se emite al pulsar una fila con config.trailing checkbox o switch, con el valor nuevo. Es el aviso de cambio de bindings.checked. No se emite con state.disabled."
    }
  ],
  "constraints": [
    {
      "when": {
        "config.leading": "icon"
      },
      "require": {
        "present": "data.leadingIcon"
      },
      "severity": "error",
      "message": "Con config.leading icon, la fila necesita su icono: data.leadingIcon."
    },
    {
      "when": {
        "config.trailing": "checkbox"
      },
      "require": {
        "absent": "data.trailingText"
      },
      "severity": "warning",
      "message": "Un dato al final al lado de la casilla parece su etiqueta: va en data.description."
    },
    {
      "when": {
        "config.trailing": "switch"
      },
      "require": {
        "absent": "data.trailingText"
      },
      "severity": "warning",
      "message": "Un dato al final al lado del interruptor parece su estado: va en data.description."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para una fila de una lista de cosas del mismo tipo: opciones de un menú, ajustes o elementos que se recorren uno a uno.",
      "Una sola cosa que se pulsa por fila: la fila entera, que navega, marca la casilla o enciende el interruptor.",
      "Con config.trailing chevron cuando la fila lleva a otra pantalla.",
      "Con config.trailing switch para un ajuste que surte efecto al momento, y checkbox para marcar filas que se confirman después.",
      "El mismo inicio, el mismo final y el mismo tamaño en todas las filas de una lista.",
      "El título dice lo que es la fila, sin punto final; el detalle va en la descripción.",
      "Dentro de una Card, la lista va a sangre y la fila toma el tamaño del relleno de la tarjeta: su contenido empieza donde el del resto de la tarjeta."
    ],
    "never": [
      "Para elegir una sola opción entre varias con radios: eso es un RadioGroup, o una SelectionCard si cada opción lleva icono.",
      "Para una pregunta de formulario con varias casillas, leyenda y error: eso es un CheckboxGroup.",
      "Un botón, un enlace u otro control dentro de la fila, además de la fila: serían dos destinos uno dentro de otro.",
      "Para una acción que no lleva a otra pantalla, como «Cerrar sesión»: eso es un Button, que en el menú de cuenta va al final, separado del resto por un Divider y sin la variante danger, porque no borra nada.",
      "Como tarjeta suelta con borde o con fondo de color: el marco lo pone la lista o una Card.",
      "Un campo de texto, un aviso o un precio dentro de la fila: son composiciones de otros componentes.",
      "disabled sin explicar en la pantalla por qué."
    ]
  },
  "openQuestions": [
    "¿Hace falta elegir una sola opción en filas con Avatar o con imagen (una cuenta, una tarjeta guardada, una dirección con foto)? Hoy no cabe: el RadioGroup solo tiene texto y la SelectionCard solo un icono. Sería una decisión del equipo sobre el Radio o la SelectionCard, no una propiedad de esta fila.",
    "¿Las filas que enseñan un importe («Pago mensual de ropa · $160») lo escriben con el Price? Hoy data.trailingText es un texto: si hace falta el formato de moneda, la fila necesitaría un hueco al final para un Price.",
    "¿Coppel tendrá una lista de avisos o notificaciones en la que cada fila tenga que marcarse como no leída hasta que la persona la abra? Recomendación del cotejo: si la tiene, añadir state.unread al ListItem, con fondo y punto, y «no leída» también en el nombre accesible, porque el fondo y el punto solos no bastan (WCAG 1.4.1 y 1.3.1)."
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/list-item/list-item.contrato.json` | `c225c04d2fa1814a345b913a6c34c93b85e99563` |
| `componentes/list-item/list-item.guia.md` | `106bc5c89b723cad602e25ee6970e227c96ce4f8` |
| `componentes/list-item/list-item.android.md` | `1c159d4b858cd88e55299d1462d6801d7e918afc` |
| `tokens/componentes/list-item.tokens.json` | `c91d7eb7c234b2ecb0565d1bab4b067a9426d770` |
