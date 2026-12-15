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
- **Una forma de entrega o un medio de pago que se reconoce por su marca o su dibujo:** la etiqueta con un icono o un logotipo delante, como «A domicilio» con el icono `home` y «En tienda» con el logo de Coppel (`logo / coppel`, en su versión apilada), y, si ayuda a decidir, un detalle debajo («Recoge en tienda»).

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
- Un icono o un logotipo delante de la etiqueta cuando ayuda a reconocer cada opción, como una forma de entrega o un medio de pago: en todos los segmentos, y solo con dos.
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
- Con un icono o un logotipo delante en unos segmentos y en otros no, o con más de dos segmentos con algo delante: en un teléfono no caben.
- Con un logotipo en `config.type` `icon`: un logotipo no es un nombre accesible.
- Con etiquetas que no caben ni partidas en dos líneas: la etiqueta se parte entre palabras y nunca dentro de una, así que si su palabra más larga no cabe, se acorta la etiqueta o se usa un Select.

## Variantes y jerarquías

Los cuatro estilos de Lyft, con dos propiedades: `config.type` dice qué enseña cada segmento y `config.emphasized` cómo se marca el
elegido. Todos los segmentos de un grupo son del mismo tipo. Con texto, o con texto y detalle, cada segmento puede llevar además un
icono o un logotipo delante de la etiqueta (`data.icon` o `data.logo` del SegmentedButtonItem).

| Estilo | Propiedades | Qué hace | Cuándo |
|---|---|---|---|
| Texto (por defecto) | `config.type` `text` | La etiqueta de cada opción. | Casi siempre: opciones que se entienden por su nombre. |
| Texto con detalle | `config.type` `detail` | La etiqueta y debajo, más pequeño, el dato de cada opción (`data.detail`). El alto lo da el contenido. | Cuando un dato ayuda a decidir: el importe de cada plazo o de cada porcentaje. |
| Solo icono | `config.type` `icon` | El icono de cada opción (`data.icon`); `data.label` no se ve y es su nombre accesible. | Solo si cada icono se entiende sin texto; si hay duda, texto. |
| Con icono o logotipo delante | `data.icon` o `data.logo` de cada segmento, con `config.type` `text` o `detail` | Un icono o un logotipo delante de la etiqueta, centrado en su alto; con detalle, el detalle va centrado debajo de la etiqueta. En todos los segmentos o en ninguno; uno con icono y otro con logotipo sí valen juntos. | Cuando lo de delante ayuda a reconocer la opción: una forma de entrega, un medio de pago. Solo con dos segmentos. |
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

1. **Contenedor** (`container`): el carril, con aspecto de campo. Fondo `segmented-button.bg`, borde de `segmented-button.border-width` en `segmented-button.border` y las esquinas de un campo (`segmented-button.radius`). Deja `segmented-button.padding` de aire por dentro, en los cuatro lados. Mide `segmented-button.height` de alto con su borde, o lo que pida el contenido si una etiqueta se parte en dos líneas o con `config.type` `detail`. La fila de segmentos nunca se parte en dos.
2. **Segmentos** (`items`): de dos a cinco, cada uno un SegmentedButtonItem, seguidos y sin hueco entre ellos (`segmented-button.gap`), del mismo ancho y con `segmented-button.padding-horizontal` a cada lado de su contenido. Con un icono o un logotipo delante de la etiqueta, todos llevan uno, y son dos. El elegido es una caja de superficie con borde, o rellena del color de marca con `config.emphasized`; los demás no tienen caja. Sus colores son los del SegmentedButtonItem (`segmented-button-item.*`).

**Otros tokens del componente.** Etiqueta: `segmented-button.font-family`, `segmented-button.font-size`, `segmented-button.font-weight`, `segmented-button.line-height` y `segmented-button.padding-vertical` (el aire encima y debajo, que solo se nota con la etiqueta en dos líneas). Detalle: `segmented-button.detail.font-size`, `segmented-button.detail.font-weight` y `segmented-button.detail.padding-vertical`. Icono solo (`config.type` `icon`): `segmented-button.icon-size`. Delante de la etiqueta: `segmented-button.leading.gap` (el hueco hasta la etiqueta), `segmented-button.leading.icon-size` (el icono) y `segmented-button.logo.height` (el alto del logotipo; el ancho sale de sus proporciones). Movimiento: `segmented-button.transition-duration` y `segmented-button.transition-easing`, el deslizamiento de la caja del elegido de un segmento a otro. Qué pinta cada uno lo dice su descripción en `segmented-button.tokens.json`.

## Estados

El SegmentedButton no tiene estados propios. Cada segmento tiene los suyos (sin elegir, elegido, cursor, pulsado, foco de teclado y
deshabilitado): los dice la guía del SegmentedButtonItem.

| Situación | Qué pasa |
|---|---|
| Un segmento elegido | Siempre hay uno: el de `bindings.value`. Al entrar en la pantalla, el que fija quien lo usa. |
| La persona elige otro | Se emite `onValueChange` con su valor y quien usa el componente lo guarda. La caja del elegido se desliza hasta el segmento nuevo en `segmented-button.transition-duration`, sin movimiento si la persona lo ha pedido en su sistema. El contenido de la pantalla no cambia. |
| Un segmento deshabilitado | No se puede elegir y el foco lo salta. La pantalla dice por qué junto al componente. Nunca el elegido. |
| No caben las etiquetas | La que no cabe se parte en dos líneas, entre palabras y centrada; el segmento crece y todos los del grupo se igualan al más alto. Si ni así cabe su palabra más larga, se acorta la etiqueta o, con más opciones, se usa un Select (ver «Cuándo no usarlo»). Nunca se recorta. Con un icono o un logotipo delante, cada segmento pide además lo de delante y su hueco: por eso son dos. |
| Texto grande | Con el tamaño de letra de la persona, la etiqueta y el detalle crecen y el segmento con ellos; si no caben en una línea, pasan a la segunda dentro de su segmento y todos crecen a la vez. Si aun así una palabra no cabe sola en el segmento, se parte antes que recortarse o salirse: es una red de seguridad, y la etiqueta se acorta. La fila nunca se parte. |

## Accesibilidad

- Rol `radiogroup`, con nombre accesible (`accessibility.label`): «Plazo», «Monto de la recarga». Cada segmento es un `radio`, con `aria-checked` en el elegido.
- Teclado (patrón Radio Group de WAI-ARIA APG): Tab entra en el grupo por el segmento elegido y Tab sale de él; las flechas izquierda y derecha pasan al segmento anterior o siguiente, en círculo, y lo eligen al llegar (`navigate` y `select`), saltando los deshabilitados; Espacio elige el segmento con foco si no lo está.
- El texto de detalle se anuncia detrás de la etiqueta («12 meses, $1,250 al mes, botón de opción, seleccionado, 2 de 4»). Un segmento de icono se anuncia por su `data.label` («A domicilio»).
- Con un icono o un logotipo delante de la etiqueta, el segmento se anuncia igual, por su etiqueta y su detalle: lo de delante es decorativo y no se anuncia, como el icono de delante del Button. El icono lleva los colores del icono del segmento (`segmented-button-item.<situación>.icon`), los mismos que el de `config.type` `icon`. El logotipo conserva sus colores de marca: no tiene que cumplir un contraste porque es decorativo y la etiqueta lleva el significado (WCAG 1.4.11 pide contraste a lo que hace falta para entender el control, y 1.4.3 exime los logotipos), pero el azul de Coppel da 1,94:1 sobre el fondo oscuro del TopBar (`top-bar.guia.md`, Decisiones del 25/11/2026), así que sobre el relleno de marca y en Coppel Dark va su versión para fondo oscuro de la librería.
- Con la etiqueta partida en dos líneas, el lector de pantalla la lee de una vez, como una sola etiqueta, y lo que se pulsa sigue siendo el segmento entero, que crece con ella.
- El elegido no depende del color: lo marca el borde de su caja, `segmented-button-item.selected.border`, que da al menos 4,15:1 en Coppel Light y 4,04:1 en Coppel Dark contra el carril y contra su propio fondo (WCAG 1.4.11). Con el énfasis primario, el relleno de marca da al menos 5,47:1 y 5,52:1 contra el carril; la etiqueta sobre él, al menos 5,47:1 y 5,28:1.
- La etiqueta y el detalle sin elegir, en `text.body.secondary` sobre el carril, dan 6,91:1 y 8,49:1; con el cursor y al pulsar, en `text.body.default`, al menos 7,85:1 y 10,58:1. El detalle es de 12 px y cumple el 4,5:1 del texto normal. El borde del contenedor, en `field.border.strong`, da al menos 3,22:1 y 4,04:1 contra el carril y las cuatro superficies: es el límite del control.
- El anillo de foco va por fuera del segmento, separado por `focus.offset`, en el aire del carril (`segmented-button.padding`, que se hace de 4 para que quepa), y da 5,47:1 y 5,52:1 contra el carril. Por dentro no valdría: sobre el relleno de marca, `focus.color.default` es el mismo azul (1,00:1 en los dos temas).
- Lo de delante no es una parte que se pulse aparte: el área es el segmento entero, como sin él.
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
- 13/12/2026 · **Todos del mismo tipo, sin mezclar** (Lyft, designsystems.surf, Carbon, Primer, Apple). Un grupo mixto obliga a leer dos códigos a la vez. ~~Tampoco icono y texto en el mismo segmento: el ancho de un teléfono no lo aguanta con cinco.~~ Sustituida el 14/12/2026 por «Un icono o un logotipo delante de la etiqueta», más abajo: lo pidió el equipo, y el ancho se resuelve con un límite de dos segmentos.
- 13/12/2026 · **Mismo ancho para todos** (Carbon, Apple): el del segmento más ancho, o el reparto a partes iguales con `config.fullWidth`. Segmentos de anchos distintos parecen de importancia distinta, y la caja cambiaría de tamaño al deslizarse.
- 13/12/2026 · **Un solo alto, el de un campo `md`** (`size.control.md`), sin `config.size`: va junto a los campos y los botones de una pantalla. Los tamaños pequeños de Carbon y Primer son para barras de herramientas, donde el control filtra o cambia la vista: aquí eso es del Tabs. En las apps el área táctil crece hasta la mínima sin que crezca el control, como en el IconButton.
- 13/12/2026 · **Estrecho, no se parte ni se recorta.** Primer pasa a solo iconos o a un menú y Carbon a iconos; aquí el componente no cambia de forma solo, porque la forma es decisión de quien diseña la pantalla: ~~si no caben las etiquetas, se acortan o se usa un Select~~ Sustituida el 14/12/2026 por «La etiqueta, en dos líneas si no cabe en una», más abajo: primero se parte la etiqueta, y solo si ni así cabe se acorta o se usa un Select. Con texto grande, la etiqueta pasa a dos líneas dentro de su segmento (WCAG 1.4.4 y 1.4.10) y la fila sigue entera.
- 13/12/2026 · **Segmento deshabilitado, sí; el elegido, nunca** (designsystems.surf, Carbon, React Aria). Si se enseña deshabilitado o no se enseña lo decide el negocio (`openQuestions`); la regla es que la pantalla diga por qué.
- 13/12/2026 · **Semántica de grupo de radios (`radiogroup` y `radio`), con flechas.** Es la de una elección única: anuncia cuántas opciones hay («2 de 4»), deja una sola parada de Tab y elige al llegar con las flechas. `tablist` promete un panel que no existe, y los botones con `aria-pressed` anuncian interruptores independientes. Es la semántica del VariantSelector y la SelectionCard del DSDD, la del `SegmentGroup` de Chakra UI v3 y la de las filas de selección única de Compose (`Role.RadioButton`).
- 13/12/2026 · **El segmento no es un Button ni un IconButton**, ni los compone (regla 31 de /dsdd): es una pieza del SegmentedButton, con su propio rol (`radio`), y no se usa suelto. Por eso es un hijo con `partOf` y lleva sus tokens (`segmented-button-item.*`). `dsdd-composicion-fuente.mjs` no lo acerca a ningún Button ni IconButton: acerca `segmented-button-item.emphasized` al FloatingActionButton y al PaginationItem elegido (10/13) y al indicador del BottomNavItem (6/6), porque usan el relleno de selección de /dsdd, y `segmented-button-item.unselected` a la cabecera del AccordionItem y a la TableHeaderCell (13/17), y al Tab sin elegir (7/7), porque es el fondo transparente con el sombreado sutil de lo que se pulsa sin relleno. Es el mismo rol, no la misma pieza.
- 13/12/2026 · **El anillo de foco, por fuera del segmento**, en el aire del carril, que por eso es de `spacing.4` (`focus.width` más `focus.offset`). Por dentro, sobre el relleno de marca, `focus.color.default` sería invisible: es el mismo azul en los dos temas. Por fuera cae sobre el carril, con 5,47:1 y 5,52:1, y sobre el relleno lateral del vecino, sin tapar su texto.
- 13/12/2026 · **El mismo peso elegido o no** (`font-weight.label`): cambiar a otro peso al elegir ensancharía la etiqueta.
- 13/12/2026 · **Los iconos son `home` y `store`**, de la librería (`[DSDD] Icons, Spots & Assets`), para la entrega a domicilio o en tienda. Si se entienden sin texto está en `openQuestions`; si hay duda, el ejemplo va con texto.
- 14/12/2026 · **Un icono o un logotipo delante de la etiqueta** (lo pidió el equipo el 14/12/2026, con «[camión] Domicilio» y «[logo] Coppel Collect» con el detalle «Recoge en tienda»). Con `config.type` `text` o `detail`, cada segmento puede llevar delante de la etiqueta un icono (`data.icon`) o un logotipo (`data.logo`), como la etiqueta con icono del Button y el segmento con icono y texto de Material 3 y de Spectrum. Es un añadido y no cambia nada de lo publicado: `config.type` `icon` sigue siendo el icono solo, con la etiqueta como nombre accesible. No es un cuarto valor de `config.type`: lo de delante se combina con `text` y con `detail`, y un valor más obligaría a repetir cada uno con y sin icono (la misma razón por la que `config.emphasized` es una propiedad aparte).
- 14/12/2026 · **El icono de delante reutiliza `data.icon`**, y no es un `data.leadingIcon` nuevo: es el mismo icono de la librería en el mismo segmento, y lo que cambia es su sitio según `config.type`. Con un nombre nuevo, un segmento podría llevar los dos y habría que prohibirlo con otra regla. El icono solo sigue en `segmented-button.icon-size` (20); el de delante, en `segmented-button.leading.icon-size` (16), el del Button `md`, que lleva la misma letra de 14: un icono de 20 junto a una etiqueta de 14 pesa más que ella.
- 14/12/2026 · **El logotipo, en el sitio del icono y nunca con él** (responsable del DSDD, 14/12/2026: «Sí, también logotipos»). Es una instancia de `[DSDD] Icons, Spots & Assets` › Logos (regla 14 de /dsdd), en su versión compacta: la apilada (`logo / coppel` `version=secondary`, 2,16:1), el símbolo (`logo / coppel-symbol`, 2,24:1) o el sello de un medio de pago (`payment / metodos-de-pago`, 1,45:1), nunca la horizontal (`logo / coppel` `version=primary`, 4,83:1; `logo / coppel-pay`, 6,96:1), que no cabe: a 16 de alto mide 77 de ancho y, con dos segmentos en 360 dp, deja 42 px de etiqueta, en los que no cabe ninguna real. Los ejemplos usan el logo de Coppel apilado (responsable del DSDD, 14/12/2026: «usa el logo de coppel por ahora») hasta que llegue el de Coppel Collect, que no está en la librería. Mide de alto `segmented-button.logo.height`, el mismo que el icono de delante, para que en un grupo con icono en un segmento y logotipo en otro las etiquetas queden a la misma altura; el ancho sale de sus proporciones, como el logo del TopBar. Lo excluyente lo comprueba la restricción del SegmentedButtonItem (`data.logo` exige que no haya `data.icon`). No vale con `config.type` `icon`: sin etiqueta visible, un logotipo no dice qué se elige.
- 14/12/2026 · **El logotipo no se tiñe y es decorativo.** Conserva sus colores de marca en reposo, con el cursor, al pulsar y elegido, y no cambia con el énfasis primario: «Mismo color» para todas las opciones (responsable del DSDD, 14/12/2026), sin un color por opción. Sobre el relleno de marca del énfasis primario y en Coppel Dark va su versión para fondo oscuro de la librería (`color=white`, el nombre en blanco con los círculos amarillos, o, en los conjuntos que no la tienen, como el símbolo, `color=positive`, la blanca entera; `negative` es la negra, comprobado en la librería el 14/12/2026), como el logo del TopBar en Coppel Dark: se cambia de versión, no de color. Deshabilitado, baja a `segmented-button-item.logo.disabled-opacity` (`opacity.disabled`), como la muestra del Tag: un logotipo no tiene color de deshabilitado. Lleva `aria-hidden`: la etiqueta se ve y es el nombre accesible, y anunciar la marca repetiría el nombre.
- 14/12/2026 · **Todos con algo delante o ninguno; icono y logotipo, mezclados, sí.** Un segmento con icono junto a otro sin nada parece de otra importancia, como un segmento más ancho. El icono y el logotipo cumplen la misma función, reconocer la opción, y miden lo mismo de alto: el ejemplo del equipo los mezcla. La regla es del grupo, entre varios segmentos, así que va en `rules` y no en `constraints`, que comprueban un solo componente.
- 14/12/2026 · **Con detalle, el icono va solo a la altura de la etiqueta**, como en el ejemplo del equipo, y el detalle, centrado debajo de ella. Un icono a la altura de la etiqueta y del detalle crecería con el detalle y dejaría de medir lo que en los segmentos de texto; el detalle es un dato de la opción y no necesita otro dibujo.
- 14/12/2026 · **Dos segmentos con algo delante, no más.** Medido en Chrome con la letra de la etiqueta (`sondas/sonda-cabe.mjs` de la propuesta), lo de delante cuesta por segmento `segmented-button.leading.icon-size` más `segmented-button.leading.gap` (24) con un icono, y 19 más con el logo de Coppel apilado (35 de ancho a 16 de alto; el símbolo, 36). En un teléfono de 360 dp, con los dos márgenes de 16 (328 útiles), caben dos segmentos con etiquetas de hasta 103 px con icono (dos palabras como «A domicilio», 81) y tres con etiquetas de hasta 50 px (una palabra corta, como «Tienda»); cuatro, solo con etiquetas de 23 px, que no existen. Con el logo de Coppel apilado delante son 84 px con dos y 31 con tres. En 320 px, el ancho de WCAG 1.4.10, con los márgenes de 12, son 87 px con dos y 39 con tres con icono, y 68 y 20 con el logo. Con tres, ninguna etiqueta real cabe en 320 y en 360 solo una palabra corta con icono, así que el límite son dos: tres dependería del ancho de cada etiqueta, y una regla que hay que medir en cada pantalla no se cumple. Con la etiqueta en dos líneas (decisión siguiente) lo que tiene que caber en una línea es su palabra más larga, y el límite no sube: con tres segmentos quedan 50 px por línea con icono y 31 con el logo en 360 dp (solo «En tienda» con icono, partida en «En» y «tienda»), y 39 y 20 en 320, donde no cabe ninguna de las medidas («Envío» mide 40). Con dos, en cambio, caben las de dos palabras que en una línea no: «Coppel Collect» (105 entera, 52 su palabra más larga) y «Crédito Coppel», en 360 y en 320; y el ejemplo del equipo, «Domicilio» con icono y «Coppel Collect» con el logo y el detalle «Recoge en tienda», cabe en 328 y en 296. Sin nada delante, el límite sigue siendo el de siempre: si no caben, se acortan las etiquetas o se usa un Select.
- 14/12/2026 · **La etiqueta, en dos líneas si no cabe en una** (responsable del DSDD, 14/12/2026: «no importa si es Collect o cualquier otra palabra, lo que importa es que se pueda poner un label. Si una palabra no cabe valoremos el salto de línea para poner 2 palabras»). Sustituye a «Estrecho, no se parte ni se recorta» del 13/12/2026 en lo que toca a la etiqueta; la fila de segmentos sigue sin partirse. Se parte solo cuando no cabe, entre palabras y nunca dentro de una (sin guiones), y como mucho en dos líneas, porque la etiqueta es de una o dos palabras; nunca se recorta. El texto partido va centrado, y el icono o el logotipo de delante, centrado en el alto de las dos líneas: es de la etiqueta entera, no de su primera línea. El segmento crece de 30 a 46,4 (dos líneas de 18,2, `segmented-button.padding-vertical`, `spacing.4`, encima y debajo, y su borde; medido con `sondas/sonda-cabe.mjs` y en el site), y todos los del grupo se igualan al más alto: el carril pasa de 40 a 56,4. El alto mínimo sigue siendo `segmented-button.height`: con una línea, 18,2 de texto, 8 de aire y 2 de borde no llegan a los 30 del segmento, y el token no se nota. El interlineado es el de siempre, `line-height.label` (1,3), y no hace falta otro. Con `config.type` `detail` la etiqueta también se parte y el detalle sigue en una línea debajo: tres líneas, 66 de segmento y 76 de carril. El ejemplo del equipo es justo ese («Coppel Collect» con «Recoge en tienda»), así que prohibirlo devolvería el problema; el detalle es un dato corto y, si no cabe en una línea, se acorta. El área que se pulsa es el segmento entero y nunca baja: con dos líneas crece con él. Red de seguridad: si aun así una palabra no cabe sola en el segmento (una etiqueta que la pantalla no acortó, o la letra ampliada por la persona, WCAG 1.4.4), se parte por donde quepa antes que recortarse o salirse del carril, y entonces puede pasar de dos líneas; no es diseño, y esa etiqueta se acorta. Es la única vez que se parte una palabra.
- 13/12/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
