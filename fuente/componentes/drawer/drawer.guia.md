# Drawer

## Definición

> **Borrador.** Propuesta de /dsdd del 25/11/2026 (CDS-T57), pendiente de revisar por Diseño y Desarrollo. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de web.

El Drawer muestra los filtros de un listado, lo que se acaba de agregar al carrito o un formulario corto sin salir de la página. Entra en un panel, con un velo que oscurece y bloquea lo de detrás, y se cierra con cerrar, con Escape o pulsando el velo. Cambia de forma solo, por el ancho de la pantalla: en una pantalla ancha es un panel lateral que entra desde el borde derecho y ocupa todo el alto; en una estrecha, una hoja que sube desde abajo, como la de las apps. Solo existe en web: en las apps, esta superficie es el BottomSheet.

Si lo que se pide es una decisión que no se puede deshacer, no es un panel: es un Modal. Si el aviso puede convivir con lo que se está haciendo, es un Alert, o un Toast si se va solo. Si es un proceso de varios pasos o un texto largo, es una página.

```ejemplo
side title close actions: Filtrar
bottom title close actions: Filtrar
```

## Casos de uso

Los dos casos de Coppel.com: **filtrar el listado de productos** (precio, marca, color, talla), con «Ver resultados» al pie, y el **carrito rápido** que se abre al agregar un producto, con su resumen, «Ir al carrito» y «Seguir comprando». También sirve para llenar un formulario corto sin perder la página, como los datos de la moto para cotizar un seguro. Dentro de los filtros, una opción con muchos valores, como «Marca», se despliega en un Accordion del contenido, sin salir del panel. Nunca hay dos paneles a la vez: si una elección lleva a otra, la segunda sustituye a la primera o va dentro, en el contenido.

## Cuándo usarlo

```ejemplo
side title close actions: Agregado al carrito
side title close actions: Filtrar
```

- Para filtrar un listado, confirmar lo que se acaba de agregar al carrito o llenar un formulario corto sin salir de la página.
- `data.title` con lo que se hace en el panel, en palabras de quien lo lee.
- Si lo abre un botón para hacer una tarea, `data.title` la nombra con el verbo y el objeto de ese botón: «Agregar dirección» abre «Agregar dirección».
- Un solo Button `primary` en las acciones, con el verbo de lo que pasa («Ver 24 resultados», «Ir al carrito»).
- `dismissible` salvo que haya que elegir una de las acciones para seguir.
- Devolver el foco al elemento que lo abrió al cerrarse.

## Cuándo no usarlo

```ejemplo
side title close: Vaciar carrito
```

- Para confirmar algo que no se puede deshacer, como vaciar el carrito: eso es un Modal con `accessibility.urgent`.
- Para un aviso que no detiene a quien lo lee: eso es un Alert, o un Toast si se va solo.
- Un panel encima de otro panel, o encima de un Modal.
- Un proceso de varios pasos o con navegación propia: eso es una página.
- Para leer un texto largo: eso es una página.
- Acciones que no dicen qué hacen, como «Aceptar» a secas.
- Cerrarlo solo, sin que la persona lo pida.
- Sin `dismissible` y sin acciones: no habría forma de salir.

## Variantes y jerarquías

No tiene variantes: lo que cambia entre un panel de filtros, uno de carrito y uno con un formulario es el contenido, que pone quien lo usa. Tampoco se elige su forma: la decide el ancho de la pantalla, no una propiedad. Los ejemplos de esta guía enseñan las dos:

| Forma | Cuándo | Cómo es |
|---|---|---|
| `side` | Desde el punto de corte `md` de la rejilla | Panel lateral pegado al borde derecho, a todo el alto, de `drawer.width` |
| `bottom` | Por debajo de ese punto de corte | Hoja inferior a todo el ancho (hasta `drawer.width`), con el asa y el alto de su contenido |

```ejemplo
side title close actions: Filtrar
bottom title close actions: Filtrar
```

La jerarquía va en las acciones, que llevan la de sus Button: un `primary` arriba y, si hace falta, un `secondary` o un `tertiary` debajo.

## Anatomía

```ejemplo
side title close actions: Filtrar
```

1. **Velo** (`scrim`): cubre la página detrás del panel con `drawer.scrim.bg`, en la capa `drawer.scrim.layer`. Con `config.dismissible`, pulsarlo cierra.
2. **Contenedor** (`container`): el panel, con `drawer.bg`, el borde `drawer.border` de `drawer.border-width`, `drawer.radius` en las dos esquinas que no tocan el borde de la pantalla y la sombra `drawer.shadow`, en la capa `drawer.layer`. En el panel lateral mide `drawer.width` de ancho y todo el alto, deja libre `drawer.margin` a su izquierda si la pantalla no da para más, y lleva `drawer.side.padding` en los cuatro lados. En la hoja inferior ocupa el ancho hasta `drawer.width`; su alto se ajusta al contenido y crece hasta dejar `drawer.margin` libre arriba, con `drawer.bottom.padding-top`, que sin asa pasa a `drawer.bottom.padding-top-without-handle`, `drawer.bottom.padding-horizontal` y `drawer.bottom.padding-bottom`. En las dos formas, cabecera, contenido y acciones se separan `drawer.gap`.
3. **Asa** (`handle`): solo en la hoja inferior y con `config.dismissible`, una barra de `drawer.handle.width` por `drawer.handle.height`, con `drawer.handle.bg` y `drawer.handle.radius`, centrada arriba y separada de la cabecera `drawer.handle-gap`. Dice que la hoja se arrastra; no se pulsa.
4. **Título** (`title`): `data.title`, alineado al inicio, con `drawer.title.typography` y `drawer.title.text`. Es el nombre accesible.
5. **Cerrar** (`close`): con `config.dismissible`, a la derecha del título. Es un IconButton `tertiary-neutral` de tamaño `md` con el icono `close`, con sus tokens. Título y cerrar se separan `drawer.header-gap`.
6. **Contenido** (`content`): lo que pone quien usa el componente: filtros, un formulario, un texto, un resumen. Si hace falta una explicación bajo el título, es un Text al principio del contenido. Es lo único que se desplaza si el panel no cabe.
7. **Acciones** (`actions`): los Button de la decisión, de tamaño `lg`, apilados a todo el ancho con el `primary` arriba y separados `drawer.actions-gap`. Se quedan fijos al pie mientras el contenido se desplaza.

## Estados

| Estado | Qué pasa |
|---|---|
| Abierto | `bindings.open` en `true`: el velo aparece y el panel entra desde su borde (el derecho en el lateral, el de abajo en la hoja) con `drawer.transition-duration` y `drawer.transition-easing-enter`. El foco pasa dentro y lo de detrás deja de responder. |
| Arrastrando | Solo en la hoja inferior y con `config.dismissible`: la hoja sigue al dedo hacia abajo. Si se suelta pasada la mitad de su alto, o con un gesto rápido, se cierra; si no, vuelve a su sitio. Hacia arriba no crece. El panel lateral no se arrastra. |
| Cerrado | La persona cierra sin usar una acción (cerrar, Escape, el velo o el arrastre): se emite `onClose`, `bindings.open` pasa a `false` y el panel sale hacia su borde con `drawer.transition-easing-exit`. El foco vuelve al elemento que lo abrió. Una acción también lo cierra, y avisa con su propio `onPress`. |
| Hover, pulsado y foco | Solo en cerrar y en los Button de las acciones, con los suyos: los de un IconButton `tertiary-neutral` y los de cada Button. |
| Sin `dismissible` | No hay asa ni cerrar, y ni Escape, ni el velo, ni el arrastre lo cierran: solo se sale con una acción. |

Si la pantalla cambia de ancho con el panel abierto (al girar la tableta o al redimensionar la ventana), cambia de forma sin cerrarse y sin perder lo que había dentro. Con movimiento reducido del sistema, el panel aparece y desaparece sin desplazarse.

## Accesibilidad

- **Rol:** `dialog`, anunciado como modal: lo de detrás queda fuera del alcance del lector de pantalla y del teclado.
- **Nombre:** el título (`data.title`), que además se anuncia como encabezado. Si no hay, `accessibility.label`; una restricción del contrato lo exige.
- **Foco al abrir:** al título, para que se lea desde el principio (unos filtros son largos); sin título, al primer elemento que se puede usar.
- **Orden de lectura:** título, cerrar, contenido y acciones, el orden en que se ven. El asa no es un control y no se anuncia.
- **Foco atrapado:** Tab y Mayús+Tab recorren solo lo de dentro y dan la vuelta.
- **Foco al cerrar:** vuelve al elemento que lo abrió; si ya no existe, a uno lógico de la página.
- **Escape** cierra con `config.dismissible`.
- **Arrastre con alternativa (WCAG 2.5.7):** todo lo que hace el arrastre de la hoja inferior lo hace también un solo toque: cerrar y el velo cierran. La hoja no cambia de alto arrastrándola, así que no hay otra función que necesite alternativa.
- **Cerrar** solo lleva icono: su nombre accesible es `accessibility.closeLabel`, y su área es la del IconButton.
- **Nunca se cierra solo:** la persona decide cuándo sale.
- **Contraste**, medido con la fórmula de WCAG 2.2 sobre el panel (`surface.raised`) y, para su límite, contra el fondo de la página velado (`surface.overlay` sobre `surface.background.subtle`, mezclado en 8 bits como lo pinta el navegador):

| Pareja | Coppel Light | Coppel Dark | Mínimo |
|---|---|---|---|
| Título (`text.heading.default`) | 16,65:1 | 10,58:1 | 4,5:1 |
| Asa (`border.default`) | 3,36:1 | 4,04:1 | 3:1 |
| Límite del panel contra el fondo velado: su fondo en Light, su borde en Dark | 4,81:1 | 5,78:1 | 3:1 |

- El panel se separa del fondo velado por su fondo en Coppel Light y por su borde (`border.default`) en Coppel Dark. La otra pareja de cada tema da 1,43:1: por eso el borde va en los dos.
- El contraste de cerrar es el del IconButton `tertiary-neutral`, sobre `surface.raised` entre otras superficies: lo mide su guía, en «Contraste del icono» de `## Accesibilidad`.
- Comprobado con `validar.mjs` y con `sonda-contraste.py` de la propuesta, que antes de medir reproduce las cifras publicadas del Modal. No se ha probado con lector de pantalla: esta guía no certifica el componente.

## Decisiones

- 25/11/2026 · **Un componente solo de web.** el responsable del DSDD decidió el 15/11/2026, tras leer el Drawer 3.0 de producción, que la hoja de las apps y el panel de web son dos componentes: el BottomSheet, solo de apps, y el Drawer, aquí. Android e iOS van en `not-applicable`. Los nombres que comparten (`title`, `open` con `onClose`, `dismissible`, `scrim`, `handle`, `content`, `actions`) son los del BottomSheet y el Modal.
- 25/11/2026 · **La forma la decide el ancho de la pantalla, no una propiedad.** Producción tenía `Breakpoints` como propiedad: seis valores en la versión 2.0 (de 320 a 1920) y `base` y `2xl` en la 3.0, pero solo dibujaba dos formas, un panel lateral pegado a la derecha desde `md` y una hoja inferior a todo el ancho por debajo, y sus rangos son los primitivos `breakpoint.*` de la fuente. Un punto de corte no lo elige quien usa el componente: lo decide la pantalla. Es lo que hace Material 3, con la hoja lateral en pantallas medianas y amplias y la inferior en las compactas, y el «responsive drawer» de shadcn/ui sobre Vaul. Sin `config.placement` ni `config.breakpoint`; el documento de web lo implementa con el punto de corte `breakpoint.md`.
- 25/11/2026 · **Sin hoja inferior en escritorio ni panel por la izquierda.** La versión 1.0 tenía `placement-bottom` como variante elegible en escritorio, y ningún caso de Coppel la pide: en una pantalla ancha, una hoja a todo el ancho deja líneas demasiado largas. El panel por la izquierda es la navegación lateral, que estudia CDS-T63; si la necesita, pedirá la propiedad entonces.
- 25/11/2026 · **Un solo ancho, `drawer.width` (`size.dialog.lg`)**, el de la versión 3.0 de producción y el del Modal `lg`, sin `config.size`: los dos casos de Coppel caben en él y ninguno pide otro. Si la pantalla no da para más, el panel deja `drawer.margin` libre al otro lado, para que se vea lo de detrás y se pueda pulsar el velo, como el margen del Modal. La hoja inferior tiene el mismo ancho máximo, como el BottomSheet.
- 25/11/2026 · **La hoja inferior es la del BottomSheet**: una sola altura, ajustada al contenido, hasta dejar `drawer.margin` libre arriba; a partir de ahí solo se desplaza el contenido. Con sus mismos rellenos, su asa y su arrastre. Así, la misma superficie se ve igual en la web móvil y en las apps.
- 25/11/2026 · **El contenido y las acciones son partes `slot`**, como en el Modal y el BottomSheet: el formulario de seguro de producción (`.VentaIndividual`) y su `.Slot` de cambio de instancia son casos de uso, no variantes. Cómo se da el contenido de un slot no lo dice la norma: va al informe.
- 25/11/2026 · **Acciones apiladas, a todo el ancho y con el `primary` arriba, en las dos formas**, con el criterio del BottomSheet y no el del Modal. Producción ya las apilaba («Continuar con la compra» y «Volver»). Con un solo criterio, las acciones no cambian de sitio cuando la pantalla cruza el punto de corte, y en un panel estrecho y alto el `primary` a todo el ancho es el blanco más fácil. La fila a la derecha del Modal sirve a una caja centrada, en la que la lectura termina abajo a la derecha. De paso desaparece el defecto de la versión 3.0 de producción, cuyas acciones medían más que el panel en `base`.
- 25/11/2026 · **Sin «Atrás» dentro del panel**, como el BottomSheet (`bottom-sheet.guia.md`, «Sin “Atrás” dentro de la hoja», 16/11/2026). En una pantalla estrecha, el Drawer es esa misma hoja con el mismo caso, los filtros, y los dos hermanos se comportan igual: una opción con muchos valores, como «Marca», se despliega en un Accordion del contenido, y un proceso con pasos es una página. Producción tenía la flecha de volver (`hasArrow` en la versión 2.0, `arrow-left` en la 3.0) oculta por defecto en las dos. La primera versión de esta propuesta llevaba volver con un segundo nivel; se quitó en su revisión, el mismo día, por coherencia con el BottomSheet.
- 25/11/2026 · **`dismissible` como en el Modal y el BottomSheet.** Agrupa las salidas sin decidir: cerrar, Escape, el velo y, en la hoja inferior, el arrastre. Producción tenía el arrastre suelto (`hasSwipe`) y cerrar como variante de la versión 1.0 (`with-close-button`); por separado permitían un panel que se arrastra y no tiene salida de un toque. Sin él no hay asa ni cerrar.
- 25/11/2026 · **El asa solo en la hoja inferior, y no se pulsa**, como en el BottomSheet. El panel lateral no se arrastra: en escritorio se cierra con el ratón o el teclado. Mide lo que la del BottomSheet (`drawer.handle.width` por `drawer.handle.height`); producción tenía dos medidas distintas, una en la versión 1.0 y otra en la 3.0.
- 25/11/2026 · **Sin divisor bajo la cabecera.** La versión 1.0 lo tenía; la cabecera se separa del contenido con `drawer.gap`, como en el Modal y el BottomSheet, y no se desplaza con él.
- 25/11/2026 · **Cerrar es un IconButton `tertiary-neutral` `md`**, como en el Modal y el BottomSheet, sin tokens propios (regla 31). La versión 1.0 de producción tenía una cruz de 28 dibujada a mano.
- 25/11/2026 · **El título va alineado al inicio**, con `typography.subheader.1`, el del Modal y el BottomSheet, y de seis palabras como mucho (`maxWords`), como ellos.
- 25/11/2026 · **El velo es `surface.overlay`, en `layer.overlay`, y el panel va en `layer.modal`, encima**, como en el Modal. La versión 1.0 de producción tenía velo; la 2.0 y la 3.0 no lo dibujaban. Sin velo, el panel no se ve modal, y lo es: bloquea lo de detrás.
- 25/11/2026 · **Un borde de 1 px en el panel, `border.default`, en los dos temas.** Medido con `sonda-contraste.py`: en Coppel Dark el panel da 1,43:1 contra el fondo velado, y el borde, 5,78:1; en Coppel Light, el panel ya da 4,81:1. Es la misma medida y la misma decisión que en el Modal y el BottomSheet.
- 25/11/2026 · **El radio, `rounded.lg` en las dos esquinas que no tocan el borde de la pantalla.** En la hoja inferior, las de arriba, como el BottomSheet y producción (16). En el panel lateral, las de la izquierda, como la hoja lateral modal de Material 3; producción lo tenía a escuadra. Un solo token para las dos formas: la misma superficie, con el mismo dibujo.
- 25/11/2026 · **Dos rellenos, uno por forma.** El panel lateral lleva `drawer.side.padding` en los cuatro lados, el relleno del Modal en escritorio. La hoja inferior lleva los del BottomSheet, con menos arriba porque ahí va el asa. Producción usaba el mismo en las dos (24 arriba y 16 en los lados).
- 25/11/2026 · **`motion.duration.slow` para entrar y salir, desde su borde**, como el BottomSheet: el panel recorre más pantalla que la caja del Modal. Con movimiento reducido, sin desplazamiento.
- 25/11/2026 · **Los tokens se parecen a los del Modal y el BottomSheet a propósito**: fondo, borde, título, velo y sombra salen de los mismos semánticos porque es la misma familia de superficies. Es parecido de semánticos, no composición: el Drawer no contiene un Modal ni un BottomSheet.
- 04/12/2026 · **El título nombra la tarea del botón que lo abrió** (UX Movement, «Tarjeta de acción del panel de control», 02/12/2026; contrastado con Carbon y Atlassian). Carbon pide la etiqueta del botón como título del modal; Atlassian, que el botón principal refleje el título. Se pide el mismo verbo y el mismo objeto, no las mismas palabras: el título se conjuga o nombra el elemento. Igual en el Modal, el Drawer y el BottomSheet, que son la misma familia de superficies.
- 16/12/2026 · **La hoja inferior sin asa lleva más relleno arriba** (CDS-T76), como el BottomSheet: 24 en vez de 8, con `drawer.bottom.padding-top-without-handle`. El panel lateral no cambia.
- 16/12/2026 · **Los ejemplos enseñan contenidos distintos** (CDS-T76, evaluación de Iván): en Figma todos llevaban un grupo de casillas, también «Agregaste 2 productos a tu carrito de compras». El contenido es un hueco, también en Figma.
- 16/12/2026 · **El cursor y el pulsado de los botones no son variantes del Drawer** (CDS-T76): son los del Button y el IconButton que lleva dentro. Es la regla de todo componente que compone otro.
