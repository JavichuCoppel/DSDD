# SegmentedButton

## Definición

> **Borrador.** Propuesta de /dsdd (13/12/2026, CDS-T126). No hay control segmentado en los archivos de producción: el inventario sale de la investigación de sistemas de referencia (`03 …/Componentes/segmented-button/investigacion.md`), del artículo de Lyft «A better segmented control» (`03 …/Componentes/segmented-button/referencias/`) y de las decisiones del responsable del DSDD del 13/12/2026. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El SegmentedButton elige un valor entre dos y cinco opciones cortas y homogéneas que se ven todas a la vez: un plazo, un monto
predefinido, una forma de entrega. Es una alternativa al RadioGroup y al Select cuando las opciones caben a la vista. No filtra, no
navega ni cambia el contenido de la pantalla. Siempre hay un segmento elegido, una caja de superficie con borde dentro de un carril
con aspecto de campo. Cada segmento es un SegmentedButtonItem.

```ejemplo
text: Monto de la recarga
```

Dónde acaba y empieza su vecino:

- **Tabs:** cambia entre vistas del mismo contenido (la lista o la cuadrícula, Pedidos y Direcciones); filtrar lo que se ve (un periodo,
  un color) es del Tag. El SegmentedButton solo elige un valor y no toca el contenido.
- **RadioGroup:** elige un valor entre opciones largas, con descripción o dentro de un formulario. El SegmentedButton, entre dos y cinco
  opciones cortas y homogéneas a la vista.
- **Select:** elige entre más de cinco opciones, en una lista que se abre.
- **Tag:** marca varios valores a la vez para filtrar. El SegmentedButton elige uno solo y no filtra.
- **VariantSelector:** elige la talla, el color o el modelo del producto que se compra.
- **Switch:** enciende o apaga una sola cosa. Dos segmentos «Sí» y «No» son un Switch.

## Casos de uso

- **Un plazo:** 6, 12, 18 o 24 meses, con el importe de cada uno debajo como texto de detalle cuando ayuda a decidir.
- **Un monto predefinido:** $100, $200 o $500 de una recarga o de un abono, junto a la opción de escribir otro con un NumberField.
- **Una forma de entrega corta:** a domicilio o en tienda, con texto o, si se entiende sin él, con los iconos `home` y `store`.

Qué pantallas de Coppel lo usan, con qué opciones y qué dato va en el detalle, está en `openQuestions`.

## Cuándo usarlo

```ejemplo
text: Monto de la recarga
detail: Plazo
icon: Entrega
emphasized: Monto del abono
```

- Para elegir un valor entre dos y cinco opciones cortas y homogéneas que se ven todas a la vez, fuera de un formulario: un plazo, un monto predefinido, una forma de entrega.
- Con un segmento siempre elegido al entrar: el valor por defecto que fija quien diseña la pantalla.
- Etiquetas de una o dos palabras, sin punto final y del mismo tipo de dato: todas importes, todas plazos o todas formas de entrega.
- Las opciones en un orden lógico, de menor a mayor, y con el mismo nombre cada vez que se entra en la pantalla.
- `config.type` `detail` cuando un dato de cada opción ayuda a decidir, como el importe de cada plazo; `config.type` `icon` solo si cada icono se entiende sin texto.
- `config.emphasized` solo cuando elegir en este control es la acción principal de la pantalla, y como mucho uno por pantalla.
- `config.fullWidth` en el teléfono, cuando el componente va solo en su fila.

## Cuándo no usarlo

- Para filtrar lo que se ve, como el periodo de unos movimientos o el color de unos productos: eso son Tags; para cambiar entre vistas del mismo contenido, como la lista o la cuadrícula: eso es un Tabs.
- Dentro de un formulario, o con opciones largas o con descripción: eso es un RadioGroup.
- Con una sola opción o con más de cinco: con más, un Select.
- Para elegir la talla, el color o el modelo del producto que se compra: eso es un VariantSelector.
- Para encender o apagar algo: eso es un Switch.
- Para elegir varias opciones a la vez: eso son Tags.
- Para ejecutar una acción, como pagar o compartir: eso es un Button.
- Con segmentos de tipos distintos mezclados.
- Con etiquetas que no caben en el ancho: el componente no se parte en dos líneas ni recorta el texto, así que se acortan las etiquetas o se usa un Select.

## Variantes y jerarquías

Los cuatro estilos de Lyft, con dos propiedades: `config.type` dice qué enseña cada segmento y `config.emphasized` cómo se marca el
elegido. Todos los segmentos de un grupo son del mismo tipo.

| Estilo | Propiedades | Qué hace | Cuándo |
|---|---|---|---|
| Texto (por defecto) | `config.type` `text` | La etiqueta de cada opción. | Casi siempre: opciones que se entienden por su nombre. |
| Texto con detalle | `config.type` `detail` | La etiqueta y debajo, más pequeño, el dato de cada opción (`data.detail`). El alto lo da el contenido. | Cuando un dato ayuda a decidir: el importe de cada plazo o de cada porcentaje. |
| Solo icono | `config.type` `icon` | El icono de cada opción (`data.icon`); `data.label` no se ve y es su nombre accesible. | Solo si cada icono se entiende sin texto; si hay duda, texto. |
| Énfasis primario | `config.emphasized` | El elegido va relleno del color de marca en lugar de la caja de superficie. Se combina con cualquiera de los tres tipos. | Solo cuando elegir en este control es la acción principal de la pantalla; como mucho uno por pantalla. |

Cómo ocupa el ancho:

| Forma | Qué hace | Cuándo |
|---|---|---|
| Ajustado (por defecto) | Cada segmento mide lo que el más ancho del grupo, y el componente lo que suman. | En web, y en las apps cuando comparte la fila con otra cosa. |
| `config.fullWidth` | El componente ocupa todo el ancho y los segmentos se lo reparten a partes iguales. | En el teléfono, cuando va solo en su fila. |

```ejemplo
detail: Plazo
emphasized: Monto del abono
```

## Anatomía

```ejemplo
detail: Plazo
```

1. **Contenedor** (`container`): el carril, con aspecto de campo. Fondo `segmented-button.bg`, borde de `segmented-button.border-width` en `segmented-button.border` y las esquinas de un campo (`segmented-button.radius`). Deja `segmented-button.padding` de aire por dentro, en los cuatro lados. Mide `segmented-button.height` de alto con su borde, o lo que pida el contenido con `config.type` `detail`. Nunca se parte en dos líneas.
2. **Segmentos** (`items`): de dos a cinco, cada uno un SegmentedButtonItem, seguidos y sin hueco entre ellos (`segmented-button.gap`), del mismo ancho y con `segmented-button.padding-horizontal` a cada lado de su contenido. El elegido es una caja de superficie con borde, o rellena del color de marca con `config.emphasized`; los demás no tienen caja. Sus colores son los del SegmentedButtonItem (`segmented-button-item.*`).

**Otros tokens del componente.** Etiqueta: `segmented-button.font-family`, `segmented-button.font-size`, `segmented-button.font-weight` y `segmented-button.line-height`. Detalle: `segmented-button.detail.font-size`, `segmented-button.detail.font-weight` y `segmented-button.detail.padding-vertical`. Icono: `segmented-button.icon-size`. Movimiento: `segmented-button.transition-duration` y `segmented-button.transition-easing`, el deslizamiento de la caja del elegido de un segmento a otro. Qué pinta cada uno lo dice su descripción en `segmented-button.tokens.json`.

## Estados

El SegmentedButton no tiene estados propios. Cada segmento tiene los suyos (sin elegir, elegido, cursor, pulsado, foco de teclado y
deshabilitado): los dice la guía del SegmentedButtonItem.

| Situación | Qué pasa |
|---|---|
| Un segmento elegido | Siempre hay uno: el de `bindings.value`. Al entrar en la pantalla, el que fija quien lo usa. |
| La persona elige otro | Se emite `onValueChange` con su valor y quien usa el componente lo guarda. La caja del elegido se desliza hasta el segmento nuevo en `segmented-button.transition-duration`, sin movimiento si la persona lo ha pedido en su sistema. El contenido de la pantalla no cambia. |
| Un segmento deshabilitado | No se puede elegir y el foco lo salta. La pantalla dice por qué junto al componente. Nunca el elegido. |
| No caben las etiquetas | No pasa: el componente no se parte ni recorta el texto. Se acortan las etiquetas o, con más opciones, se usa un Select (ver «Cuándo no usarlo»). |
| Texto grande | Con el tamaño de letra de la persona, la etiqueta y el detalle crecen y el segmento con ellos; si no caben en una línea, pasan a la segunda dentro de su segmento y todos crecen a la vez. La fila nunca se parte. |

## Accesibilidad

- Rol `radiogroup`, con nombre accesible (`accessibility.label`): «Plazo», «Monto de la recarga». Cada segmento es un `radio`, con `aria-checked` en el elegido.
- Teclado (patrón Radio Group de WAI-ARIA APG): Tab entra en el grupo por el segmento elegido y Tab sale de él; las flechas izquierda y derecha pasan al segmento anterior o siguiente, en círculo, y lo eligen al llegar (`navigate` y `select`), saltando los deshabilitados; Espacio elige el segmento con foco si no lo está.
- El texto de detalle se anuncia detrás de la etiqueta («12 meses, $1,250 al mes, botón de opción, seleccionado, 2 de 4»). Un segmento de icono se anuncia por su `data.label` («A domicilio»).
- El elegido no depende del color: lo marca el borde de su caja, `segmented-button-item.selected.border`, que da al menos 4,15:1 en Coppel Light y 4,04:1 en Coppel Dark contra el carril y contra su propio fondo (WCAG 1.4.11). Con el énfasis primario, el relleno de marca da al menos 5,47:1 y 5,52:1 contra el carril; la etiqueta sobre él, al menos 5,47:1 y 5,28:1.
- La etiqueta y el detalle sin elegir, en `text.body.secondary` sobre el carril, dan 6,91:1 y 8,49:1; con el cursor y al pulsar, en `text.body.default`, al menos 7,85:1 y 10,58:1. El detalle es de 12 px y cumple el 4,5:1 del texto normal. El borde del contenedor, en `field.border.strong`, da al menos 3,22:1 y 4,04:1 contra el carril y las cuatro superficies: es el límite del control.
- El anillo de foco va por fuera del segmento, separado por `focus.offset`, en el aire del carril (`segmented-button.padding`, que se hace de 4 para que quepa), y da 5,47:1 y 5,52:1 contra el carril. Por dentro no valdría: sobre el relleno de marca, `focus.color.default` es el mismo azul (1,00:1 en los dos temas).
- Comprobado con `validar.mjs` y con una sonda aparte (`03 …/Componentes/segmented-button/sondas/sonda-contraste.py`), con la misma fórmula, que lee los tokens de componente de la propuesta y tiene dos controles positivos con cifras ya publicadas (2,82:1 de `action.primary.bg.default` en Coppel Dark y las del icono del BottomNavItem, `bottom-nav.guia.md:118`). No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 13/12/2026 · **La frontera, como Lyft: solo elegir** (responsable del DSDD, 13/12/2026). El SegmentedButton elige un valor entre dos y cinco opciones cortas y homogéneas a la vista, como alternativa al RadioGroup y al Select; no filtra, no navega ni cambia el contenido de la pantalla: cambiar de vista es del Tabs y filtrar, del Tag, como ya decían `tabs.guia.md` y `tag.guia.md` (responsable del DSDD, 13/12/2026, «Filtrar = Tag»: Lyft manda filtrar a Tabs, el DSDD no). Es la definición y el árbol de decisión de Lyft («A better segmented control», Lyft Product Language): su sistema permitía las dos cosas y los equipos acabaron con 14 controles segmentados distintos en 10 productos, por la confusión entre elegir y navegar. **No se adopta la postura de designsystems.surf y de Carbon** (el control segmentado también cambia la vista o filtra el mismo contenido, el «content switcher» de Carbon) por ese motivo: dos componentes que hacen lo mismo se separan con el primer cambio. La decisión del 20/11/2026 «Cambiar de vista no es elegir un valor» de `tabs.guia.md` sigue valiendo.
- 13/12/2026 · **Los ejemplos: un plazo, un monto predefinido, una forma de entrega** (responsable del DSDD, 13/12/2026). Los casos de periodo, lista o cuadrícula y tipo de gráfico no son suyos: el periodo filtra (Tag), y la lista o cuadrícula y el tipo de gráfico cambian de vista (Tabs). Las pantallas concretas de Coppel van a `openQuestions`.
- 13/12/2026 · **Los cuatro estilos de Lyft** (aprobados por el responsable del DSDD, 13/12/2026), con dos propiedades y no con una variante de cuatro valores (regla 30 de /dsdd): `config.type` (`text`, `detail`, `icon`) dice qué enseña cada segmento, y `config.emphasized`, cómo se marca el elegido. Son dos preguntas distintas: el énfasis primario se puede querer con detalle o con icono, y con una sola lista habría que repetir cada tipo con y sin énfasis. Las dos van en el padre, no en cada segmento, para que el grupo sea homogéneo. `type` y `emphasized` están en la lista de variantes de Figma (`VARIANTES`).
- 13/12/2026 · **El texto con detalle, dentro de la regla 2.** Una segunda línea más pequeña (`font-size.body.sm`, 12 px, con el peso del texto corrido) con el dato que ayuda a decidir: Lyft enseña el importe de cada porcentaje de propina, y aquí el de cada plazo. El detalle cumple el 4,5:1 del texto normal porque es de 12 px, en los dos temas. El alto lo da el contenido.
- 13/12/2026 · **El énfasis primario, dentro de la regla 2.** El elegido relleno del color de marca, solo cuando elegir en el control es la acción principal de la pantalla y como mucho uno por pantalla: en todas partes, competiría con el Button principal. El relleno es la familia de selección de /dsdd, `action.secondary.border.*` con `text.body.inverse`: `action.primary.bg.*` contra el carril da 3,62, 2,48 y 1,68 en Coppel Dark y no llega al 3:1 de WCAG 1.4.11. Sin ninguna pantalla de Coppel que lo pida todavía (`openQuestions`).
- 13/12/2026 · **El carril, con fondo `surface.background.subtle` y no `field.bg.default`.** el responsable del DSDD pidió el fondo y el borde de un campo, como Lyft, pero `field.bg.default` es el mismo color que `surface.raised` en los dos temas (1,00:1) y la caja del elegido no se vería. `surface.background.subtle` es el fondo del campo de solo lectura (`text-field.box.bg.read-only`), un carril hundido como el gris de Lyft, y el borde sí es el de los campos, `field.border.strong`. En Coppel Dark ese fondo coincide con el de la página: el carril lo dibuja su borde, con 5,17:1.
- 13/12/2026 · **El elegido, una caja de superficie con borde**, como Lyft: `surface.raised` con `field.border.strong`. La caja y el carril solo se separan 1,28:1, así que lo que marca la elección es el borde, con 4,15:1 y 4,04:1 o más (la sonda de la propuesta). Sin elegir, el texto va en `text.body.secondary`, apagado, como en Lyft; con el cursor, en el color del texto.
- 13/12/2026 · **Distinto del Tabs en selección, forma y movimiento** (Lyft separó los dos así). Selección: una caja dentro del carril, no una línea debajo. Forma: un contenedor con borde y las esquinas de un campo (`rounded.sm`), no una fila sin caja como el Tabs ni una píldora como el Tag. Movimiento: la caja se desliza de un segmento a otro con `motion.easing.enter`; el indicador del Tab no se desliza, cambia en su sitio en `motion.duration.fast`.
- 13/12/2026 · **Se construye en las tres plataformas, de marca e igual en las dos apps** (responsable del DSDD, 13/12/2026; criterio del 29/11/2026). Ni `UISegmentedControl`, ni `Picker` con `pickerStyle(.segmented)`, ni el `SegmentedButton` de Material 3 tal cual: se pinta con los tokens del DSDD.
- 13/12/2026 · **Selección única, siempre una elegida.** Lo comparten Lyft, designsystems.surf, Carbon y Primer. La selección múltiple son Tags (`tag.guia.md`), que ya marcan varios valores de un conjunto.
- 13/12/2026 · **De dos a cinco segmentos.** Es el rango de Lyft, designsystems.surf, Primer (con texto), Compose y Flutter. Con uno no hay nada que elegir; con más de cinco, un Select.
- 13/12/2026 · **Todos del mismo tipo, sin mezclar** (Lyft, designsystems.surf, Carbon, Primer, Apple). Un grupo mixto obliga a leer dos códigos a la vez. Tampoco icono y texto en el mismo segmento: el ancho de un teléfono no lo aguanta con cinco.
- 13/12/2026 · **Mismo ancho para todos** (Carbon, Apple): el del segmento más ancho, o el reparto a partes iguales con `config.fullWidth`. Segmentos de anchos distintos parecen de importancia distinta, y la caja cambiaría de tamaño al deslizarse.
- 13/12/2026 · **Un solo alto, el de un campo `md`** (`size.control.md`), sin `config.size`: va junto a los campos y los botones de una pantalla. Los tamaños pequeños de Carbon y Primer son para barras de herramientas, donde el control filtra o cambia la vista: aquí eso es del Tabs. En las apps el área táctil crece hasta la mínima sin que crezca el control, como en el IconButton.
- 13/12/2026 · **Estrecho, no se parte ni se recorta.** Primer pasa a solo iconos o a un menú y Carbon a iconos; aquí el componente no cambia de forma solo, porque la forma es decisión de quien diseña la pantalla: si no caben las etiquetas, se acortan o se usa un Select. Con texto grande, la etiqueta pasa a dos líneas dentro de su segmento (WCAG 1.4.4 y 1.4.10) y la fila sigue entera.
- 13/12/2026 · **Segmento deshabilitado, sí; el elegido, nunca** (designsystems.surf, Carbon, React Aria). Si se enseña deshabilitado o no se enseña lo decide el negocio (`openQuestions`); la regla es que la pantalla diga por qué.
- 13/12/2026 · **Semántica de grupo de radios (`radiogroup` y `radio`), con flechas.** Es la de una elección única: anuncia cuántas opciones hay («2 de 4»), deja una sola parada de Tab y elige al llegar con las flechas. `tablist` promete un panel que no existe, y los botones con `aria-pressed` anuncian interruptores independientes. Es la semántica del VariantSelector y la SelectionCard del DSDD, la del `SegmentGroup` de Chakra UI v3 y la de las filas de selección única de Compose (`Role.RadioButton`).
- 13/12/2026 · **El segmento no es un Button ni un IconButton**, ni los compone (regla 31 de /dsdd): es una pieza del SegmentedButton, con su propio rol (`radio`), y no se usa suelto. Por eso es un hijo con `partOf` y lleva sus tokens (`segmented-button-item.*`). `dsdd-composicion-fuente.mjs` no lo acerca a ningún Button ni IconButton: acerca `segmented-button-item.emphasized` al FloatingActionButton y al PaginationItem elegido (10/13) y al indicador del BottomNavItem (6/6), porque usan el relleno de selección de /dsdd, y `segmented-button-item.unselected` a la cabecera del AccordionItem y a la TableHeaderCell (13/17), y al Tab sin elegir (7/7), porque es el fondo transparente con el sombreado sutil de lo que se pulsa sin relleno. Es el mismo rol, no la misma pieza.
- 13/12/2026 · **El anillo de foco, por fuera del segmento**, en el aire del carril, que por eso es de `spacing.4` (`focus.width` más `focus.offset`). Por dentro, sobre el relleno de marca, `focus.color.default` sería invisible: es el mismo azul en los dos temas. Por fuera cae sobre el carril, con 5,47:1 y 5,52:1, y sobre el relleno lateral del vecino, sin tapar su texto.
- 13/12/2026 · **El mismo peso elegido o no** (`font-weight.label`): cambiar a otro peso al elegir ensancharía la etiqueta.
- 13/12/2026 · **Los iconos son `home` y `store`**, de la librería (`[DSDD] Icons, Spots & Assets`), para la entrega a domicilio o en tienda. Si se entienden sin texto está en `openQuestions`; si hay duda, el ejemplo va con texto.
- 13/12/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
