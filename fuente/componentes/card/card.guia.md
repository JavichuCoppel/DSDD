# Card

## Definición

> **Borrador.** Propuesta de /dsdd sobre la «Card [Plantilla]» de Web (v1.0.0) y la Card de Android e iOS de producción, tomadas como inventario de casos. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

La Card agrupa en una superficie el contenido que trata de una sola cosa: un pedido, un producto, una tarjeta de crédito, un
domicilio. Es un contenedor sin contenido propio: tiene tres huecos, cabecera, cuerpo y acciones, que llena quien la usa con otros
componentes. Separa ese grupo de lo que lo rodea, para que se lea, se compare y se recorra con otros iguales.

```ejemplo
outline header actions: Pedido 4521
```

Puede pulsarse entera, y entonces lleva a lo que describe; o no, y entonces lo que se pulsa son sus acciones. Nunca las dos cosas. Si
el contenido es un solo texto, va suelto; si es un aviso, es un Alert; si son secciones que se abren y se cierran, es un Accordion.

## Casos de uso

- **Resumen de algo que tiene detalle**, como un pedido, un domicilio o una póliza: pulsable entera (`config.pressable`), lleva a su detalle.
- **Productos o servicios que se comparan** en una cuadrícula o un carrusel: todas con la misma variante, el mismo relleno y la misma estructura.
- **Bloques de un formulario o de una pantalla de resumen** que se agrupan, como «Método de pago» con su botón «Cambiar» en las acciones.
- **Sobre el fondo de la página** (`surface.background.default`), `elevated` agrupa sin dibujar un borde, si no se pulsa.
- **Una tarea pendiente que se resuelve en la tarjeta**, como aprobar una solicitud o confirmar un pago: sin `config.pressable`, con un título que diga qué se pide y sus botones en las acciones. Va en el contenido, donde se mira primero; no en un Alert, que avisa y como mucho enlaza.
- **Un detalle corto que se despliega en su sitio**, como las condiciones de una promoción: en una tarjeta que no se pulsa entera, un Accordion de una sola sección en el cuerpo. Nunca en una que se pulsa entera: serían dos cosas que se pulsan una dentro de otra.

## Cuándo usarlo

```ejemplo
outline header pressable: Domicilio principal
outline header actions: Método de pago
```

- Para agrupar contenido que trata de una sola cosa y que se compara o se recorre con otras iguales: un pedido, un producto, una tarjeta de crédito, un domicilio.
- Un título en la cabecera que diga de qué trata la tarjeta: es su nombre accesible.
- `config.pressable` cuando toda la tarjeta lleva a un sitio; si hay más de una cosa que hacer, sin `config.pressable` y con sus botones en las acciones.
- Las tarjetas de una misma lista, con la misma variante, el mismo relleno y la misma estructura.
- Una lista de filas ListItem en el cuerpo, a sangre y con el tamaño de fila igual al relleno de la tarjeta: `sm`, `md` o `lg`.

## Cuándo no usarlo

```ejemplo
elevated header: Sin título claro
```

- Botones, enlaces o controles dentro de una tarjeta que se pulsa entera: dos cosas que se pulsan una dentro de otra.
- Una tarjeta dentro de otra.
- `elevated` en una tarjeta que se pulsa: su sombra no llega a 3:1.
- Para un solo texto o un aviso: un texto va suelto y un aviso es un Alert.
- Más de una acción principal en las acciones.

## Variantes y jerarquías

```ejemplo
outline header actions: Con borde
elevated header actions: Con sombra
```

Las dos variantes (`config.variant`) tienen la misma jerarquía: cambia cómo se separa la tarjeta de lo que la rodea.

| Variante | Cómo se separa | Cuándo |
|---|---|---|
| `outline` | Un borde `card.outline.border.default`, de 3:1 sobre las tres superficies. | Por defecto, y siempre que la tarjeta se pulse entera. |
| `elevated` | La sombra `card.elevated.shadow`, sin borde. | Para agrupar contenido que no se pulsa, sobre el fondo de la página. |

El relleno (`config.padding`) cambia la densidad: `sm` para listas densas, `md` por defecto y `lg` para una tarjeta destacada. Fija
`card.padding.<relleno>` y la separación entre las partes, `card.gap.<relleno>`.

**Card o SelectionCard.** La Card agrupa contenido; si se pulsa, lleva a lo que describe. La [SelectionCard](#/componentes/selection-card) es
la respuesta a una pregunta: se elige, se queda marcada y puede dar error. Por eso la Card no tiene estado elegido ni de error. Comparten el
radio y el borde.

**Qué cabe dentro.** Cualquier componente: texto, una Image, un icono, un Avatar, un Price, una lista, un Accordion. El «Pedido 4521» de los
ejemplos es un caso, no su contenido fijo.

## Anatomía

```ejemplo
outline header actions: Pedido 4521
```

1. **Contenedor** (`container`): la superficie, con el fondo `card.<variante>.bg.default`, el borde (`card.outline.border.default`, de grosor `card.border-width`) o la sombra (`card.elevated.shadow`), el radio `card.radius` y el relleno `card.padding.<relleno>`. Ocupa el ancho que le da su contenedor.
2. **Cabecera** (`header`): opcional. Lo que dice de qué trata la tarjeta: un título y, si hace falta, una imagen pequeña, un Avatar, un subtítulo o un Badge.
3. **Cuerpo** (`body`): el contenido, siempre: texto, una imagen, un precio, una lista. Una lista de filas ListItem va **a sangre**: se sale del relleno de la tarjeta por los dos lados hasta su borde, y cada fila pone el suyo, `list-item.size.<tamaño>.padding-horizontal`, con el tamaño igual al relleno de la tarjeta. Así el contenido de las filas empieza donde el resto, y el fondo de cursor y de pulsado de una fila que se pulsa llega al borde. Cómo se hace en cada plataforma lo dice su documento.
4. **Acciones** (`actions`): opcional. Botones o enlaces, abajo, con una acción principal como mucho. Nunca en una tarjeta que se pulsa.

Las partes se separan `card.gap.<relleno>`. Lo que va dentro de cada hueco lleva sus propios tokens: la Card no pinta texto.

## Estados

```ejemplo
outline header pressable: Reposo
outline header pressable hover: Cursor encima
outline header pressable press: Pulsada
outline header pressable focus: Foco
outline header pressable disabled: Deshabilitada
```

| Estado | Qué pasa |
|---|---|
| Reposo | Los colores `default` de la variante. Una tarjeta que no se pulsa solo tiene este. |
| Cursor encima | Con `config.pressable`, en web y en tabletas con ratón: el borde pasa a `card.outline.border.hover`. |
| Pulsada | Con `config.pressable`: el borde pasa a `card.outline.border.active`. El grosor no cambia. |
| Foco | Con `config.pressable` y teclado: el anillo `card.focus-ring`, de `card.focus-ring-width` y separado `card.focus-ring-offset`, por fuera. |
| Deshabilitada | `state.disabled`, solo en una tarjeta que se pulsa: el borde `card.outline.border.disabled` y toda la tarjeta atenuada con `card.disabled-opacity`; no responde. Expliquen en la pantalla por qué. Gana a los demás. |

## Accesibilidad

- Rol `group`, con el título de la cabecera como nombre (o `accessibility.label`): el lector anuncia el grupo y su nombre antes del contenido.
- **Con `config.pressable`**, la tarjeta es un enlace o un botón, y su nombre accesible empieza por el título. En web, lo que se pulsa es el título y su área se extiende a toda la tarjeta, así que el nombre es solo el título y el resto se lee después; en las apps, TalkBack y VoiceOver leen la tarjeta como un solo elemento, el título primero y después el contenido (lo dice cada documento de plataforma). Intención de teclado `activate`.
- **Sin `config.pressable`**, la tarjeta no se enfoca: el foco va a sus acciones, en el orden de lectura.
- Una tarjeta que se pulsa no lleva nada que se pulse dentro: dos controles anidados no se pueden enfocar ni anunciar bien.
- Contraste, medido con la fórmula de WCAG 2.2 desde los semánticos. Borde de `outline`: 5,33:1 sobre `surface.raised`, 4,15:1 sobre `surface.background.subtle` y 3,22:1 sobre `surface.background.primary` en Coppel Light; 4,04:1, 5,18:1 y 4,04:1 en Coppel Dark (mínimo 3:1, WCAG 1.4.11). Borde con el cursor encima, 10,37:1 sobre `surface.raised` en Light y 6,40:1 en Dark; al pulsar, 4,81:1 y 9,07:1. Anillo de foco, 7,01:1 sobre `surface.raised`, 5,47:1 sobre `surface.background.subtle` y 4,24:1 sobre `surface.background.primary` en Light, y 4,31:1, 5,52:1 y 4,31:1 en Dark.
- `elevated` no llega a 3:1: el fondo de la tarjeta frente a la página da 1,28:1 en los dos temas, y la sombra es borrosa. Por eso no se pulsa (`constraints`): agrupa contenido, y lo que informa es ese contenido.
- Está medido el contraste, con los semánticos de la fuente. No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 14/11/2026 · Sale de la «Card [Plantilla - NO componente]» de Web (v1.0.0: el set `.Card` con default, with-custom-padding, with-border, with-shadow y complex-content, marcado «NO USAR EL COMPONENTE», y las tarjetas de muestra con Default, Hover, Press, With Border y With Shadow) y de la Card de Android e iOS (`Type` borderless, gray y outline; `orientation` vertical y horizontal; `State` default, focus, press y disabled; y los interruptores Head Divider, CardHeader, Image, Content, Slot, Actions y Bottom Divider), leídas como inventario de casos (regla 2 de /dsdd). El diseño se decide con los semánticos de la fuente y la práctica de Material (Card), Compose (Card y OutlinedCard), SwiftUI, Spectrum y React Aria, Chakra UI (Card.Root, Card.Header, Card.Body y Card.Footer), GOV.UK y WCAG 2.2.
- 14/11/2026 · Es un contenedor con tres huecos, cabecera, cuerpo y acciones, sin contenido fijo. Producción la trataba como plantilla en Web, y en las apps fijaba el contenido de una tarjeta de producto (cintas, título, precio, iconos, texto y una casilla «Comparar»). Ese contenido es de la tarjeta de producto, que se compone con esta Card.
- 14/11/2026 · Los huecos son partes de `anatomy` de clase `slot`, sin propiedad en `data`, como el panel del AccordionItem: la norma no tiene un tipo de dato para un hueco. Por eso ninguna `constraint` puede decir «sin acciones si se pulsa»: va en `rules.never` y en el informe, como hueco de la norma.
- 14/11/2026 · Dos variantes: `outline` y `elevated`. Las tres de las apps eran borderless (blanca y sin borde), gray (gris y sin borde) y outline; las de Web, sin borde, con borde y con sombra. Sin borde, una tarjeta blanca o gris solo se separa del fondo por 1,28:1 o 1,29:1: no se distingue. Queda el borde, que llega a 3:1, y la sombra, para agrupar sobre el fondo de la página sin dibujar una línea.
- 14/11/2026 · El borde de `outline` es `field.border.strong`, el rol del sistema para «algo que solo se reconoce por su borde, 3:1 sobre las tres superficies». `border.default` da 2,62:1 sobre `surface.background.subtle` en Light y `border.subtle` es decorativo. El informe propone un rol de borde de contenedor sin el prefijo `field`.
- 14/11/2026 · La tarjeta se pulsa entera solo con `config.pressable`, y entonces no lleva acciones: es el patrón de «enlace en bloque» de GOV.UK y de las Card de React Aria. Si solo se pulsan sus acciones, la tarjeta no es interactiva y no tiene hover, pulsado ni foco.
- 14/11/2026 · `elevated` se queda, solo para agrupar contenido que no se pulsa: se separa de la página por su sombra, que no llega a 3:1 (el fondo da 1,28:1), y WCAG 1.4.11 no le pide un contorno a lo que no se pulsa. En Coppel Dark la sombra apenas se ve, así que sobre el fondo de la página oscura se prefiere `outline`. Si el equipo exige 3:1 a toda tarjeta, `elevated` lleva también el borde de `outline`, como el Modal desde su 0.2.0.
- 14/11/2026 · Solo se pulsa `outline` (`constraints`): lo que se pulsa tiene que verse delimitado a 3:1 (WCAG 1.4.11), y la sombra de `elevated` no se puede medir así.
- 14/11/2026 · Hover y pulsado cambian el color del borde, no su grosor ni el fondo: producción pasaba el borde a 2 al pulsar, y eso mueve el contenido. Un sombreado de toda la tarjeta competiría con lo que lleva dentro.
- 14/11/2026 · Foco con el anillo del sistema, por fuera; producción lo dibujaba con un borde negro (Android) o con el del pulsado.
- 14/11/2026 · Deshabilitada solo si se pulsa, atenuada con `opacity.disabled`, como hacían las apps (opacidad 0,5): su contenido no tiene colores propios de deshabilitado.
- 14/11/2026 · Tres rellenos (`config.padding`: 12, 16 y 24 por sus semánticos), de la «with-custom-padding» de Web y del relleno de 12 de las apps. Se llama `padding` y no `size` porque la tarjeta no tiene un tamaño propio: lo da su contenedor.
- 14/11/2026 · Sin orientación horizontal ni divisores propios: una disposición horizontal es la del contenido dentro del cuerpo, y un Divider va dentro de un hueco si hace falta. Sin imagen a sangre (la «Image» 5:4 de las apps): va en el cuerpo, con el relleno de la tarjeta. Si la tarjeta de producto necesita la imagen de borde a borde, se añade entonces.
- 14/11/2026 · Esquinas `rounded.sm`, las de producción en las tres plataformas.
- 14/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 18/11/2026 · **Un detalle corto se despliega dentro de la tarjeta que no se pulsa** (CDS-T46; contrastado con Carbon y GOV.UK). Con un Accordion de una sola sección en el cuerpo, porque el AccordionItem nunca va suelto; en una tarjeta que se pulsa entera, no: serían dos destinos.
- 28/11/2026 · **Una tarea pendiente se resuelve en una Card, no en un Alert** (UX Movement, 25/11/2026; contrastado con GOV.UK y Atlassian). Sin `config.pressable` y con una acción principal como mucho, como cualquier Card con acciones. Varios elementos con acciones en cada fila no se componen todavía: el ListItem no lleva botones al final (decisión del 16/11/2026); queda en el backlog, con el pattern de panel.
- 08/12/2026 · **Una lista de filas ListItem en el cuerpo va a sangre** (CDS-T111). Hasta ahora la fila sumaba su relleno al de la tarjeta: en los patterns de Web su contenido empezaba 16 más adentro que el resto (12 de 12 filas dentro de una Card: HelpCard, OrderCard, PaymentSummary y AddedToCart), y en las apps 24, con títulos de HelpCard partidos en dos líneas a 328 de ancho (3 de 6). Medido en solo lectura en los tres archivos de Patterns, el 08/12/2026: inicio del contenido de cada fila (el icono o la imagen de inicio, o el texto si no hay) menos el inicio del contenido de la tarjeta. Se queda el relleno de la tarjeta y la lista se sale de él por los dos lados, tanto como `card.padding.<relleno>`; cada fila conserva el suyo y toma el tamaño igual al relleno (`sm`, `md`, `lg`: 12, 16 y 24 por sus semánticos, los mismos en `list-item.size.<tamaño>.padding-horizontal`). Así el contenido de la fila queda alineado con el resto y el fondo de cursor y de pulsado de una fila que se pulsa (HelpCard) llega al borde de la tarjeta, con el relleno de la fila alrededor del texto.
  - Es lo que hacen las listas en un contenedor: en Atlassian, cada opción de un menú lleva su relleno y el contenedor ninguno (`@atlaskit/menu` 11.2.0, `menu-item-primitive.compiled.css` y `menu-section/section.compiled.css`, unpkg.com); en Material, la tarjeta no tiene relleno propio y lo lleva el bloque de texto (`docs/components/Card.md` de material-components-android), y el `ListItem` de Compose lleva 16 a cada lado (`ListItemStartPadding` y `ListItemEndPadding`, `ListItem.kt`); Polaris sacaba así a todo el ancho «Image, table, list, or divider» de una sección (shopify.dev, «Migrate Bleed from Polaris React»); Spectrum 2 saca la imagen de su Card con un margen negativo del relleno de la tarjeta (`CardPreview`, `Card.tsx` de react-spectrum), y shadcn/ui pide `-mx-(--card-spacing)` para el contenido de borde a borde «alineado con el relleno de la tarjeta» (ui.shadcn.com/docs/components/card).
  - Descartado: que la fila pierda su relleno dentro de una tarjeta (una propiedad nueva del ListItem). Alinea el texto igual, pero en una fila que se pulsa el fondo de cursor y de pulsado acabaría justo en el borde del icono y de la flecha, y el anillo de foco, que va por dentro de la fila, se pintaría encima de ellos. Es lo que hace GOV.UK, con filas que no se pulsan (`.govuk-summary-card__content`, `govuk-frontend`, `components/summary-list/_mixin.scss`). Además pedía un eje de variante nuevo en el ListItem de Figma, que ya tiene 288 en Web.
  - Descartado: quitar el relleno a la tarjeta y ponérselo a cada hermano de la lista, como hacen ahora los componentes web de Polaris («padding none» y un `s-box` alrededor de lo que no va a todo el ancho). Obliga a envolver cada texto, aviso o DescriptionList del cuerpo, y el que se olvida queda pegado al borde, peor que hoy. Con la lista a sangre, lo que se olvida es la lista, y vuelve el relleno doble de antes.
  - Solo las listas de filas ListItem van a sangre. La imagen sigue con el relleno de la tarjeta, como decidió el 14/11/2026: si una tarjeta de producto la necesita de borde a borde, usará el mismo mecanismo.
  - Si la fila no tiene el tamaño del relleno, su contenido queda desalineado la diferencia: una fila `lg` en una tarjeta `md` lo deja 8 más adentro, y una `sm`, 4 más afuera. Por eso la regla pide el mismo tamaño.
- 16/12/2026 · **El borde se queda en 3:1 y las dos variantes en el mismo fondo** (CDS-T76, evaluación de Iván, que pedía un borde más claro y un fondo por variante). Una tarjeta que se pulsa se reconoce por su borde, y más claro no llega a 3:1 (WCAG 1.4.11). Un fondo de color diría que una tarjeta importa más que otra, y las dos variantes tienen la misma jerarquía. Deshabilitada, se atenúa entera, también sus imágenes, y no solo los textos.
