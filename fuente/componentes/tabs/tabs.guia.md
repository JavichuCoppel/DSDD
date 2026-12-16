# Tabs

## Definición

> **Borrador.** Propuesta de /dsdd (20/11/2026) sobre el TabList de Android (`3:163`) e iOS (`3:4`) y los Tabs de Web (`111:1332`) de producción, que se toman como inventario de casos. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Tabs cambia entre vistas del mismo contenido dentro de una pantalla sin salir de ella: la descripción, las especificaciones y las
opiniones de un producto, o los pedidos en curso, entregados y cancelados. Enseña una sola vista a la vez, justo debajo, y dice cuál es
con la pestaña elegida. Cada pestaña es un Tab.

```ejemplo
three-tabs count: Información del producto
```

Su vecino más parecido es el BottomNav, que también es una fila de destinos con uno elegido: el BottomNav cambia de **sección de la
app** y vive abajo en todas sus pantallas; el Tabs cambia de **vista dentro de una pantalla** y vive encima de esa vista. Un Stepper
también enseña una cosa a la vez, pero en un orden que hay que recorrer; las pestañas se visitan en cualquier orden. Y un RadioGroup o
una SelectionCard eligen un valor que se guarda, y también un SegmentedButton si son de dos a cinco opciones cortas y homogéneas a la vista; elegir una pestaña solo cambia lo que se ve.

## Casos de uso

- **Ficha de producto:** Descripción, Especificaciones y Opiniones, con el número de opiniones en la pestaña.
- **Mi cuenta:** Pedidos, Direcciones y Métodos de pago.
- **Crédito Coppel:** Estado de cuenta, Movimientos y Abonos.
- **Pedidos por estado:** En curso, Entregados y Cancelados, con cuántos hay en cada uno.

Un Tabs por vista de contenido. Si una vista tiene a su vez varias vistas, no se anida otro Tabs dentro: se replantea la pantalla.

## Cuándo usarlo

```ejemplo
three-tabs count: Información del producto
five-tabs count: Mis pedidos
```

- Para cambiar entre dos y cinco vistas del mismo contenido dentro de una pantalla: la ficha de producto, Mi cuenta, el Crédito Coppel, los pedidos por estado.
- Justo encima de la vista que cambia, con una sola pestaña elegida y su vista debajo.
- Cada pestaña con una etiqueta de una a tres palabras que nombra su vista, sin punto final y entera: si no caben, la fila se desplaza, nunca se recorta el texto.
- Las pestañas en el mismo orden y con el mismo nombre cada vez que se entra en la pantalla.
- Si una vista no tiene nada, la pestaña sigue ahí y su vista lo dice con un EmptyState.

## Cuándo no usarlo

- Para las secciones principales de la app: eso es el BottomNav.
- Para los pasos de un proceso que se recorren en orden: eso es un Stepper.
- Para elegir un valor que se guarda, como una talla o un plazo: eso es un RadioGroup o una SelectionCard, o un SegmentedButton si son de dos a cinco opciones cortas y homogéneas a la vista.
- Con una sola vista, o con más de cinco: con más hace falta otra forma de organizar el contenido.
- Una pestaña deshabilitada, o que aparece y desaparece según lo que haya dentro.
- Para filtrar una lista: los filtros cambian lo que se ve dentro de la misma vista y van en Tag.

## Variantes y jerarquías

El Tabs no tiene variantes: un solo estilo, la fila de pestañas con la línea del indicador debajo de la elegida, como las pestañas
principales de Material 3 y las de Spectrum. Lo único que se elige es cómo se reparte el ancho:

| Forma | Qué hace | Cuándo |
|---|---|---|
| Por defecto | Cada pestaña mide lo que su texto, alineadas al inicio. Si no caben, la fila se desplaza en horizontal. | Casi siempre: con etiquetas de largo distinto y en web. |
| `config.fullWidth` | Las pestañas se reparten el ancho a partes iguales. Si no caben, se desplaza igual. | En el teléfono, con dos o tres pestañas de etiqueta corta, para que cada una sea fácil de alcanzar. |

En las tres plataformas es la misma fila de pestañas, con los mismos tokens: también en iOS, donde es de marca y no el control segmentado del sistema (ver su documento).

## Anatomía

```ejemplo
three-tabs count: Información del producto
```

1. **Contenedor** (`container`): la fila de pestañas, sobre una línea divisoria de todo su ancho en `tabs.border`, de `tabs.border-width`. Las pestañas van seguidas, con `tabs.gap` entre ellas. Si no caben, la fila se desplaza en horizontal y, al elegir una pestaña que estaba fuera, se desplaza hasta enseñarla entera en `tabs.scroll-duration` con `tabs.scroll-easing`.
2. **Pestañas** (`items`): de dos a cinco, cada una un Tab, con su etiqueta, su contador si lo lleva y la línea del indicador en la elegida. Sus tokens son los del Tab (`tab.*`).

La vista que cambia no es parte del Tabs: la pone quien lo usa debajo de la fila, y el Tabs la enlaza con su pestaña para las
tecnologías de apoyo (el documento de cada plataforma dice cómo).

## Estados

El Tabs no tiene estados propios. Cada pestaña tiene los suyos (sin elegir, elegida, cursor, pulsado y foco de teclado): los dice la
guía del Tab.

| Situación | Qué pasa |
|---|---|
| Una pestaña elegida | Siempre hay una: la de `bindings.value`. Su vista se ve debajo. |
| La persona elige otra | Se emite `onValueChange` con su valor; quien usa el componente enseña esa vista y guarda el valor. |
| No caben todas | La fila se desplaza en horizontal; la última pestaña visible queda cortada en el borde, para que se vea que hay más. |
| Una vista sin contenido | La pestaña no se deshabilita ni desaparece: la vista lo dice con un EmptyState. |

## Accesibilidad

- Rol `tablist`, con nombre accesible (`accessibility.label`): «Información del producto». Cada pestaña es un `tab`, y la vista que enseña, un `tabpanel` con el nombre de su pestaña.
- Teclado (patrón Tabs de WAI-ARIA APG): Tab entra en la fila por la pestaña elegida y sale a la vista; las flechas izquierda y derecha pasan de una pestaña a otra y la eligen (`navigate`, activación automática: la vista ya está cargada o carga al momento); Inicio y Fin van a la primera y a la última. Si una vista tarda en cargar, las flechas solo mueven el foco y la elige Intro o Espacio (`activate`).
- La pestaña elegida no depende solo del color: lleva la línea del indicador. La etiqueta sin elegir, en `text.body.secondary`, da al menos 5,35:1 en Coppel Light y 6,62:1 en Coppel Dark sobre las tres superficies donde va; la elegida, en `text.selected`, al menos 4,88:1 y 6,40:1, también sobre el sombreado del cursor y del pulsado. La línea del indicador (`action.secondary.border.*`) da 3:1 o más contra `surface.raised`, `surface.background.subtle` y `surface.background.primary` en los dos temas.
- El texto nunca se recorta: crece con el tamaño de letra de la persona y la fila se desplaza.
- Comprobado con `validar.mjs` (cada etiqueta sobre su fondo, en los tres estados y en los dos temas) y con una sonda aparte, con la misma fórmula, para el indicador y para las etiquetas frente a las tres superficies, con un control positivo que da la cifra ya conocida del CounterBadge (7,61:1). No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 20/11/2026 · Sale del TabList de Android (V1.0 y V1.1) e iOS y de los Tabs de Web (v2.1.0, con `line`, `enclosed`, `unstyled`, `soft-rounded` y `solid-rounded`, tres tamaños e icono a la izquierda) de producción. Se toman como inventario de casos y no como referencia de calidad: se pidió construir la mejor versión con los tokens actuales.
- 20/11/2026 · **Un componente en las tres plataformas** (caso 1 de la norma; decisión del responsable del DSDD del 15/11/2026 en `_por-plataforma.md`). En iOS lo pinta el sistema: el control segmentado, que es lo que las HIG piden para cambiar de vista dentro de una pantalla, y la norma prevé que la plataforma cambie «lo que pinta el propio sistema operativo (el teclado, un selector nativo)» (`_norma-contrato.md:217`). Por eso el Tab, la pestaña, va en `not-applicable` en iOS, como la opción del Select.
- 20/11/2026 · **Hasta cinco pestañas, que se desplazan y nunca se recortan** (decisión del responsable del DSDD). Producción documentaba de 2 a 6 columnas, recomendaba la elipsis en iOS y limitó Android a 2 en la V1.1 por esfuerzo: las tres se descartan. En iOS, de dos a cuatro, el límite del control segmentado en las HIG.
- 20/11/2026 · **En iOS, con más de cuatro vistas, un selector de menú** (decisión del responsable del DSDD): la pantalla usa el `Picker` de estilo `.menu` en SwiftUI, o un `UIButton` con `menu` y `showsMenuAsPrimaryAction` en UIKit, en lugar del control segmentado. Android y Web siguen con pestañas. El menú enseña la vista elegida en el botón y las demás al abrirlo, y también lo pinta el sistema, sin tokens del DSDD.
- 20/11/2026 · **Un solo estilo, sin variantes ni tamaños.** Las cinco variantes de Chakra que tenía Web (`line`, `enclosed`, `unstyled`, `soft-rounded`, `solid-rounded`) y sus tres tamaños dicen lo mismo: cuál es la vista elegida. Material 3 y Spectrum resuelven las pestañas con la línea debajo de la elegida, y es la que tenían Android e iOS. Un solo alto, `tab.height`, que es además el área táctil de las apps.
- 20/11/2026 · **Sin flechas de desplazamiento.** Con cinco pestañas como mucho, en escritorio caben; en el teléfono la fila se desplaza con el dedo, y la pestaña cortada en el borde dice que hay más, como las pestañas desplazables de Material 3. Con el teclado, las flechas llevan a cada pestaña y la fila la enseña.
- 20/11/2026 · **Sin pestañas deshabilitadas.** Lo pedía la documentación de accesibilidad de iOS de producción («No deshabilitar tabs; si no hay contenido, mostrar mensaje dentro de la sección»): una pestaña que no se puede abrir no explica por qué, y la vista vacía sí puede decirlo. La vista vacía lo dice con un EmptyState.
- 20/11/2026 · **Cambiar de vista no es elegir un valor** (resuelve la fila del control segmentado de `_por-plataforma.md`): el Tabs cambia lo que se ve y no guarda nada; elegir entre pocas opciones que se guardan es un RadioGroup o una SelectionCard. En iOS los dos se parecen porque el sistema usa el mismo control, pero el componente del DSDD es el Tabs.
- 20/11/2026 · **Si cada vista es otra página**, con su dirección y su carga completa, no es un Tabs: es navegación con enlaces. Un Tabs puede guardar la vista en la dirección (`?vista=opiniones`) para volver o compartir, y sigue siendo un Tabs.
- 23/11/2026 · **En iOS lo pinta el sistema, y el contrato lo dice** (`systemRendered`, norma 1.4.0; decisión del responsable del DSDD, CDS-T72). Los tokens del Tabs son de Web y Android: en iOS el generador ya no crea sus variables, que nada usaba, y la spec y la ficha lo dicen con su motivo.
- 29/11/2026 · **En iOS, el Tabs es de marca, igual que en Android** (decisión del responsable del DSDD, CDS-T72). Sustituye la parte de iOS de las decisiones del 20/11 sobre el componente en las tres plataformas (el control segmentado y el Tab en `not-applicable`), el límite de dos a cuatro y el selector de menú con más de cuatro vistas, la frase de iOS de «Cambiar de vista no es elegir un valor», y la del 23/11 sobre `systemRendered`. Producción ya usa en iOS una pestaña propia igual a la de Android (el TabList `3:4`, con su subrayado, los rasgos `.button` y `.selected` y 44 × 44 pt), y casi toda la app es igual en las dos plataformas. En iOS rigen las mismas reglas que en Android: de dos a cinco pestañas que se desplazan y nunca se recortan, con el contador en línea, y el Tab aplica en iOS. Desaparece el selector de menú, que solo existía por el límite de cuatro del control segmentado. Es el criterio general del DSDD desde este día: todo componente es de marca e igual en las dos apps, y al sistema solo va lo que pinta el sistema operativo (teclados, barras del sistema, alertas, hojas de acciones, la hoja de compartir). El contrato deja de llevar `systemRendered`, que se queda en la norma sin ningún componente que lo use.
- 20/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 13/12/2026 · **Elegir un valor también puede ser un SegmentedButton** (CDS-T126; frontera decidida por el responsable del DSDD el 13/12/2026, como la de Lyft): elige un valor entre dos y cinco opciones cortas y homogéneas, todas a la vista. No filtra, no navega ni cambia el contenido de la pantalla: eso sigue siendo del Tabs, y la decisión del 20/11/2026 «Cambiar de vista no es elegir un valor» sigue valiendo. Se añade donde la Definición dice qué es elegir un valor y en «Cuándo no usarlo», en su sitio y sin mover ninguna línea. Contrato 0.3.1.
- 15/12/2026 · **La pestaña elegida, en azul** (CDS-T76): su etiqueta pasa a `text.selected`. Por qué, en las decisiones del Tab. El contador sigue neutro,
  porque cuenta lo que hay y no avisa, y la línea de debajo de la fila se queda en todas: marca dónde acaban las pestañas y empieza la vista.
