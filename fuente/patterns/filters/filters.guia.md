# Filters

## Definición

Cómo se acota un listado: los productos de una categoría o de una búsqueda, y los pedidos de Mi cuenta. Es una guía: no tiene piezas
fijas ni máster, porque los filtros cambian de sitio con la plataforma y el ancho, y cada faceta lleva el control que pide su dato. Dice
dónde van los filtros, cuándo se aplican, qué control lleva cada faceta, cómo se enseñan y se quitan los que ya están aplicados, dónde va
«Ordenar por» y qué pasa si no queda nada. Reúne reglas que ya fijan el Drawer, el BottomSheet, el Accordion, el Tag, el Slider, el
Select y el EmptyState, y enlaza a ellas. Borrador en `beta` hasta revisarlo con desarrollo de cada plataforma.

## Cuándo usarlo

- Un listado de productos, de una categoría o de una búsqueda, con más de una faceta: precio, marca, color, talla, envío.
- Un listado de Mi cuenta que se acota por su estado, como los pedidos.
- Al decidir cómo se ordena un listado, que va con los filtros.

## Cuándo no usarlo

- Para buscar escribiendo: eso es el [SearchField](#/componentes/search-field). Los filtros acotan lo que ya devolvió la búsqueda.
- Para elegir la talla, el color o el modelo de un producto antes de comprarlo: eso es el [VariantSelector](#/componentes/variant-selector).
- Para pasar entre vistas de una misma pantalla: eso son unas [Tabs](#/componentes/tabs).
- Para un formulario que se envía y se valida: eso es la guía [Form](#/patterns/form). Un filtro no tiene errores.
- Para la barra de búsqueda y filtros de una tabla de datos en web: eso es la guía Tabla de datos (CDS-T65, pendiente).

## Cómo se resuelve

### Dónde van los filtros

| Dónde | Los filtros | Ordenar por | Cuándo se aplican |
| --- | --- | --- | --- |
| Web, desde el punto de corte `lg` | En una columna a la izquierda de los resultados, siempre a la vista | Un [Select](#/componentes/select) encima de los resultados, a la derecha del número de resultados | Al momento: la lista cambia con cada filtro |
| Web, por debajo de `lg` | En un [Drawer](#/componentes/drawer) que abre «Filtrar y ordenar»: lateral en una pantalla mediana y desde abajo en una estrecha, porque lo decide el Drawer | La primera sección del panel, con un [RadioGroup](#/componentes/radio-group) | Al pulsar «Ver 128 resultados» |
| Android e iOS | En un [BottomSheet](#/componentes/bottom-sheet) que abre «Filtrar y ordenar» | La primera sección de la hoja, con un RadioGroup | Al pulsar «Ver 128 resultados» |
| Un listado con una sola faceta de pocos valores, como los pedidos | En una fila de [Tags](#/componentes/tag) encima de la lista, sin panel | Si hace falta, un Select | Al momento |

- **«Filtrar y ordenar»** es un [Button](#/componentes/button) `secondary-neutral` encima de los resultados, con el número de filtros
  aplicados entre paréntesis: «Filtrar y ordenar (3)». Al lado, el número de resultados: «128 resultados».
- **Cuando la lista se ve, se aplica al momento; cuando el panel la tapa, al pulsar.** En la columna, cada cambio se ve en la lista. En
  el panel, la lista está debajo del velo: lo marcado cuenta al momento en el botón, «Ver 128 resultados», y la lista cambia al pulsarlo.
- **Cerrar el panel sin pulsar descarta los cambios.** Cerrar, el velo, volver y arrastrar la hoja son salir sin decidir: la lista se
  queda como estaba y el panel se abre la próxima vez con lo aplicado. Por eso no lleva «Cancelar».
- **Las acciones del panel:** «Ver 128 resultados», el `primary`, y «Limpiar filtros», `tertiary`, debajo. «Limpiar filtros» desmarca
  todo en el panel y el botón recalcula; no cierra.

### Qué control para cada faceta

| La faceta | El control | Ejemplo |
| --- | --- | --- |
| Valores con nombre, de los que se marcan varios | [CheckboxGroup](#/componentes/checkbox-group), con el número de resultados en cada etiqueta | «Samsung (35)», «LG (28)» |
| Valores cortos que se reconocen de un vistazo | Tags que se marcan, en una fila que se parte en líneas | Tallas «22 (8)», «23 (14)»; colores con su muestra, «Negro (35)» |
| Un rango de números | [Slider](#/componentes/slider) `range`, y debajo un [TextField](#/componentes/text-field) `currency` para el mínimo y otro para el máximo | Precio de «$299» a «$24,999» |
| Un filtro que se activa o no | Un [Checkbox](#/componentes/checkbox) suelto | «Envío gratis», «Recoger hoy en tienda» |
| Una sola opción entre varias, como un periodo | RadioGroup en el panel o un Select en la columna | «Últimos 30 días» |

- **Cada valor de una faceta dice cuántos resultados da**, entre paréntesis y contando con los demás filtros aplicados: «Samsung (35)» son los
  Samsung que quedarían con el precio y el envío que ya están marcados.
- **Dentro de una faceta, los valores suman; entre facetas, se combinan.** «Samsung» y «LG» dan los dos; «Samsung» y «Envío gratis»,
  los Samsung con envío gratis. Por eso el número de un valor no cuenta lo marcado en su propia faceta.
- **Un valor que dejaría la lista vacía no se ofrece**, salvo que ya esté marcado. Así, ningún clic lleva a cero.
- **El precio** pone sus límites con el precio más bajo y el más alto de los resultados, y los dos extremos pueden coincidir. El Slider
  busca al soltarlo (`onChangeEnd`), no con cada paso, y los campos, al salir de ellos o con Intro.

### Orden y agrupación de las facetas

- **Arriba, lo que tienen todos los listados:** en el panel, primero «Ordenar por» y después el precio, a la vista; luego las facetas de
  la categoría, de la más usada a la menos.
- **Cada faceta es una sección de un [Accordion](#/componentes/accordion)** con `config.multiple`, como ya dice su guía: «Marca», «Color»,
  «Talla», «Envío». En la web ancha, con `config.size` `sm`; en las apps, `lg`.
- **El título dice cuántos van marcados**, entre paréntesis: «Marca (2)». Sin CounterBadge: las selecciones no son un aviso.
- **Abiertas al empezar:** en la columna, las tres primeras y las que tienen algo marcado; en el panel, solo las que tienen algo
  marcado, para que se vean todas las facetas de un vistazo.
- **Los valores, en el orden de su dato:** las tallas y los rangos, de menor a mayor; los nombres, como las marcas, por orden alfabético.
  Un valor no cambia de sitio al marcarlo.

### Facetas largas

- **Más de ocho valores:** se ven los cinco que más resultados dan y un Button `tertiary` que dice cuántos hay: «Ver las 24 marcas». Al
  pulsarlo, la lista entera, alfabética, en el mismo sitio, y el botón pasa a «Ver menos».
- **Más de veinte valores:** al desplegar la lista entera, un SearchField arriba (en web, `sm`, como dice el SearchField), «Busca una marca», que acota la lista mientras se
  escribe.
- **Sin un segundo nivel:** no hay «Atrás» dentro del panel. Una faceta con muchos valores se despliega en su sección, como dicen el
  Drawer y el BottomSheet.

### Los filtros aplicados

- **Encima de los resultados, un Tag con `config.removable` por cada filtro**, en el orden de las facetas, y «Limpiar filtros» al final,
  como dice el Tag: «Samsung», «LG», «$1,000 – $8,000», «Envío gratis». Se ven en la web ancha y en la estrecha, y en las apps.
- **Quitar un Tag aplica al momento**, también en la web estrecha y en las apps: la persona ya está viendo la lista.
- **El panel no los repite:** lo marcado se ve en cada faceta y en su título.

### Sin resultados

- **Con un filtro de valores no se llega a cero**, porque esos valores no se ofrecen. Se puede llegar con el precio escrito o con un
  enlace guardado.
- **En el panel, el botón dice el número aunque sea cero** («Ver 0 resultados») y la persona decide: no se deshabilita.
- **El listado vacío lleva un [EmptyState](#/componentes/empty-state) `lg` en el sitio de los resultados**, con los Tags de los filtros
  aplicados a la vista encima: «No encontramos productos con estos filtros», «Quita alguno o cambia el rango de precio» y «Limpiar
  filtros» como acción principal.

### Al cambiar de página

- **Los filtros se conservan** al entrar en un producto y volver, y al pasar de página de resultados. En web van en la dirección de la
  página, para que volver, recargar y compartir den la misma lista.
- **Una búsqueda nueva los reinicia**: sus facetas son otras.
- **Mientras la lista se recarga**, el Skeleton de los resultados, como dice la guía [Feedback](#/patterns/feedback); la columna de
  filtros no se recarga.

## Accesibilidad

- **4.1.3 Mensajes de estado:** el número de resultados se anuncia al cambiar, «128 resultados», sin mover el foco, una vez por cambio
  y no por cada paso del Slider. Dentro del panel, la región que lo anuncia va dentro del panel: lo de detrás queda fuera del alcance
  del lector de pantalla. El listado vacío lo anuncia el EmptyState (`role status`).
- **3.2.2 Al introducir datos:** marcar un valor en la columna cambia la lista, no el sitio: el foco se queda en la casilla y nada se
  abre ni se cierra. Elegir una opción de «Ordenar por» en el panel no lo cierra.
- **El foco al cerrar el panel** vuelve a «Filtrar y ordenar», como dicen el Drawer y el BottomSheet, y la región de estado dice el
  número de resultados.
- **El foco al quitar un filtro aplicado** pasa al Tag siguiente, al anterior si era el último, o a «Filtrar y ordenar» si no queda
  ninguno. Nunca se pierde al principio de la página.
- **El nombre de un filtro aplicado dice su faceta:** con `accessibility.label` del Tag se anuncia «Quitar Marca Samsung», aunque el
  Tag solo enseñe «Samsung»; `removeLabel` pone el «Quitar».
- **El título de cada faceta es su nombre accesible**: el CheckboxGroup va con `config.labelHidden` y el título de la sección como leyenda.
- **2.5.8 Tamaño del objetivo:** cada control conserva su área, también en una fila de Tags o en una columna densa: 24 × 24 px en web,
  48 × 48 dp en Android y 44 × 44 pt en iOS. En las apps, los Tags y los campos van en su talla de app.
- **2.5.7 Arrastre:** el precio también se escribe en los campos, y la pista del Slider responde a un toque.
- **1.4.1 Uso del color:** un color se nombra en la etiqueta («Negro (35)»), no solo con su muestra.

## Decisiones

- 08/12/2026 · **Una guía y no una composición** (CDS-T99; CDS-T88). Los filtros cambian de sitio con la plataforma y el ancho, y cada
  faceta lleva el control de su dato: no hay un bloque fijo que copiar. En Figma lleva ejemplos hechos con instancias, sin máster ni
  prototipo (norma de patterns 1.2.0). Producción tiene una página «Filtros» en Android Retail e iOS Retail con el contenido de la hoja.
- 08/12/2026 · **También en web.** La tabla por plataforma la pedía solo en las apps, pero Coppel.com filtra su listado de productos, y la
  fuente ya lo da por hecho: es el primer caso del Drawer (`fuente/componentes/drawer/drawer.guia.md:18`), el Tag lo cita como el panel
  «Filtrar por» de Coppel.com (`fuente/componentes/tag/tag.guia.md:20`), el Accordion `sm` existe para «los filtros de una columna
  lateral» (`fuente/componentes/accordion/accordion.guia.md:65`) y el Skeleton pinta «la columna de filtros» del listado
  (`fuente/componentes/skeleton/skeleton.guia.md:17`).
- 08/12/2026 · **Columna en la web ancha y panel en el resto.** NN/g y Baymard: con espacio, los filtros a la vista junto a los
  resultados; en el móvil, en un panel que se abre. El punto de corte es `breakpoint.lg`: entre `md` y `lg` el Drawer ya es lateral, pero
  una columna fija dejaría la rejilla de productos en una o dos columnas. La forma del panel no la elige esta guía: la decide el Drawer por
  el ancho (`fuente/componentes/drawer/drawer.guia.md:118`).
- 08/12/2026 · **Al momento donde se ve la lista, al pulsar donde no.** NN/g distingue los filtros que se aplican al momento de los que se
  aplican en lote, y recomienda el lote cuando la lista no se ve. La guía Form decía que los filtros cambian el resultado al momento, sin
  enviar nada, y desde esta versión remite aquí (`fuente/patterns/form/form.guia.md:19`). El Drawer y el BottomSheet piden un `primary` con lo que pasa al pulsar, «Ver 24
  resultados» (`fuente/componentes/drawer/drawer.guia.md:30`, `fuente/componentes/bottom-sheet/bottom-sheet.guia.md:28`). Las dos cosas
  caben: en el panel, el recuento cambia al momento y la lista, al pulsar.
- 08/12/2026 · **El número de resultados en el botón.** La Guía de escritura ya pone el ejemplo «Ver 24 resultados»
  (`fuente/paginas/contenido/escritura.md:41`). Baymard: decir el número antes de aplicar evita llegar a una lista vacía.
- 08/12/2026 · **Cerrar descarta y no hay «Cancelar».** Producción llevaba «Cancelar» debajo de «Ver resultados». En el Drawer y el
  BottomSheet, cerrar, el velo y volver son salir sin decidir (`config.dismissible`), así que «Cancelar» repetiría lo que ya hacen, y la
  Guía de escritura pide que cada botón de un diálogo nombre un resultado distinto (`fuente/paginas/contenido/escritura.md:45`). No se
  pregunta al cerrar: lo descartado se vuelve a marcar en un toque y lo aplicado sigue a la vista, y un Modal encima del panel apilaría
  dos superficies modales para algo que se deshace solo.
- 08/12/2026 · **«Limpiar filtros», no «Quitar filtros».** La fuente dice las dos: «Limpiar filtros» en el Tag
  (`fuente/componentes/tag/tag.guia.md:22`) y en producción, y «Quitar filtros» en el EmptyState
  (`fuente/componentes/empty-state/empty-state.guia.md:23`). Se usa la del Tag, que es la de los filtros aplicados, y el EmptyState se
  alinea en esta misma versión (su guía y el ejemplo del site).
- 08/12/2026 · **Los filtros aplicados, encima de la lista y no en el panel.** Producción los repetía arriba del panel, como «Filtros
  Activos (3)». El Tag los pone encima de los resultados (`fuente/componentes/tag/tag.guia.md:22`), que es donde la persona mira lo que
  ve; en el panel, cada faceta ya enseña lo suyo con su número en el título. Baymard: un resumen de lo aplicado junto a los resultados,
  con un modo de quitar cada filtro y todos.
- 08/12/2026 · **Ordenar va con filtrar en el panel y aparte en la columna.** Producción de iOS lo tenía en una hoja propia, con una lista
  que marca la opción. Con dos botones, «Ordenar» y «Filtrar», en una pantalla estrecha hay dos hojas para una misma tarea; en una sola,
  «Filtrar y ordenar», una. En la web ancha hay sitio: un Select encima de los resultados, como en la mayoría de las tiendas. En el
  panel es un RadioGroup porque son pocas opciones que se ven todas, y el Select lo deja para entre 6 y 15
  (`fuente/componentes/select/select.guia.md:32`).
- 08/12/2026 · **Valores cortos en Tag, nombres en CheckboxGroup.** El Select no sirve para los valores de un filtro
  (`fuente/componentes/select/select.guia.md:137`), y la talla de un listado es un Tag, no un VariantSelector
  (`fuente/componentes/variant-selector/variant-selector.guia.md:43`). Los Tags que se marcan van en grupo de dos o más
  (`fuente/componentes/tag/tag.guia.md:24`).
- 08/12/2026 · **Checkbox y no Switch.** Un Switch hace su efecto al cambiarlo, y en el panel nada se aplica hasta pulsar: eso es una
  casilla (`fuente/componentes/switch/switch.guia.md`, «Cuándo no usarlo»). En la columna, igual, para que la faceta sea la misma en las
  dos formas. El ejemplo del Switch `sm` («listas densas en web, como filtros») pasa a «como los ajustes de una tabla», y el del
  CheckboxGroup («Tallas», «Colores») a «Marca», «Vendido por»: las tallas y los colores van en Tag.
- 08/12/2026 · **El precio con Slider y campos.** Producción solo tenía los dos campos, «$ Mínimo» y «$ Máximo». El Slider ya prevé el
  filtro de precio con `range` y un TextField `currency` al lado para la cifra exacta
  (`fuente/componentes/slider/slider.guia.md:19`, `fuente/componentes/slider/slider.guia.md:38`), y busca al soltarlo
  (`fuente/componentes/slider/slider.guia.md:39`). Baymard: el Slider solo es impreciso, y los campos solos no enseñan el rango.
- 08/12/2026 · **Facetas en Accordion, sin segundo nivel.** Producción tenía filas de faceta con chevron («Filter», ocultas) para abrir
  un nivel. El Drawer y el BottomSheet ya decidieron que una faceta con muchos valores se despliega en un Accordion del contenido, sin
  «Atrás» (`fuente/componentes/bottom-sheet/bottom-sheet.guia.md:108`, `fuente/componentes/drawer/drawer.guia.md:124`), y el Accordion
  pone los filtros como su caso, con varias secciones abiertas (`fuente/componentes/accordion/accordion.guia.md:22`).
- 08/12/2026 · **Qué cuenta el número de un valor.** Lo que quedaría al marcarlo, con los demás filtros aplicados y sin contar su propia
  faceta: es la búsqueda por facetas de Baymard y de la mayoría de las tiendas, y es lo que hace que «Samsung (35)» y «LG (28)» sumen. El
  Tag lo tenía como pregunta abierta (`fuente/componentes/tag/tag.contrato.json`, `openQuestions`); es una regla de comportamiento, no de
  negocio, y esta guía la fija.
- 08/12/2026 · **Cinco a la vista y «Ver las 24 marcas».** Baymard recomienda recortar las facetas largas y buscar dentro de las muy
  largas. Los números (más de ocho, cinco a la vista, búsqueda desde veinte) son de partida: se revisan con los datos de uso. El texto
  del botón sigue la Guía de escritura: el que carga más dice cuántos (`fuente/paginas/contenido/escritura.md:42`).
- 08/12/2026 · **La cifra de selecciones, en el texto.** «Marca (2)» y «Filtrar y ordenar (3)», sin CounterBadge, como pide el
  CounterBadge para una categoría de filtros (`fuente/componentes/counter-badge/counter-badge.guia.md:50`).
- 08/12/2026 · **Sin valores que dejan la lista vacía.** Baymard: no ofrecer un valor que lleva a cero resultados. Si aun así se llega,
  el botón del panel dice «Ver 0 resultados» en vez de deshabilitarse, y la lista vacía es el EmptyState de «Sin resultados» con
  «Limpiar filtros» (`fuente/componentes/empty-state/empty-state.guia.md:23`).
- 08/12/2026 · **Los pedidos de Mi cuenta, con Tags y sin panel.** `_por-plataforma.md` nombra unos «Filtros (iOS)» en Mi cuenta: es la
  misma página de producción de iOS Retail, que cuelga del grupo MY ACCOUNT, y no hay en ella una barra de filtros de pedidos. Un
  listado con una sola faceta de pocos valores no necesita panel: una fila de Tags encima de la lista, como ya enseña el Tag con
  «Filtrar mis pedidos».

### Preguntas abiertas

- ¿Qué facetas lleva cada categoría, en qué orden, y cuáles son comunes a todas además del precio?
- ¿Qué opciones tiene «Ordenar por» y cuál va por defecto? Producción de iOS tenía «Relevancia», «Marcas», «Nombre», «Menor precio» y
  «Mayor precio». Esta guía usa «Más relevantes» como ejemplo.
- ¿Los filtros de una categoría se conservan al pasar a otra categoría, o se reinician como con una búsqueda nueva?
- 13/12/2026 · **El Select, de 6 a 15 opciones** (CDS-T126): con el SegmentedButton, que cubre de dos a cinco, la regla del Select pasó de
  «entre 5 y 15» a «entre 6 y 15» (`fuente/componentes/select/select.guia.md:32`), y esta guía la cita así.
