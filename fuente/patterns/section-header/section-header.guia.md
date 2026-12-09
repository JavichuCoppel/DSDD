# SectionHeader

## Definición

La cabecera de una página interior de Coppel.com: dice dónde está la página dentro del sitio, cómo se llama y, si tiene varias
vistas, deja cambiar entre ellas. «Inicio › Mi cuenta › Mis pedidos», el título «Mis pedidos» y las pestañas «En curso · Entregados ·
Cancelados». Es un pattern: el Breadcrumb, el Heading y el Tabs, en ese orden, debajo del Header del sitio y encima del contenido. No
tiene tokens propios: cada pieza se pinta con los suyos. Borrador en `beta` hasta revisarlo con desarrollo de web.

No es el Header, que es la cabecera del sitio y se repite igual en todas las páginas (logotipo, búsqueda, cuenta y carrito): la
SectionHeader va debajo y cambia con cada página. Tampoco es el título de una selección con «Ver todo», que lo resuelven el Carousel y
el ProductGroup en su propia cabecera.

## Cuándo usarlo

- En toda página interior que tenga migas, pestañas o las dos: una categoría del catálogo, Mis pedidos, el Crédito Coppel, el carrito
  con sus productos guardados.
- Con migas, en las páginas a dos niveles o más de la portada.
- Con pestañas, cuando la página enseña de dos a cinco vistas del mismo contenido: los pedidos por estado
  (`fuente/componentes/tabs/tabs.guia.md:25`), los productos agregados y los guardados del carrito.

## Cuándo no usarlo

- En la portada: no tiene niveles encima ni vistas entre las que cambiar.
- En una página interior que solo tiene título, sin migas ni pestañas: ahí basta el Heading `header-1`.
- Para cambiar entre páginas distintas, cada una con su dirección y su carga completa: eso es navegación con enlaces, no un Tabs
  (`fuente/componentes/tabs/tabs.guia.md:105`).
- Dentro de una tarjeta, un modal o un panel: es la cabecera de la página, no de un bloque. El título de una sección dentro de la página
  es un Heading `header-2`.
- En las apps: el título de la pantalla y volver van en el TopBar, y las pestañas, debajo de él.

## Anatomía

De arriba abajo, alineadas con el contenido de la página:

1. **Migas de pan** (`breadcrumb`), opcional: un Breadcrumb `md`. Los niveles superiores, de «Inicio» a la página
   madre, y al final la página actual, con el mismo texto que el título.
2. **Título** (`title`): un Heading `header-1`, el título de la página. Uno por página y de nivel 1 en el documento.
3. **Pestañas** (`tabs`), opcional: un Tabs de todo el ancho de la cabecera, con su línea divisoria. Es la última pieza, para que quede
   justo encima de la vista que cambia (`fuente/componentes/tabs/tabs.guia.md:37`).

Entre las migas y el título van 16 (`space.16`); entre el título y las pestañas, 24 (`space.24`). Lo que va encima (el Header) y debajo
(el contenido) lo separa la maquetación de la página, no este pattern. La tabla de composición, con la configuración de cada pieza, sale
del JSON.

En pantallas estrechas, cada pieza hace lo suyo, sin propiedades nuevas:

- el Breadcrumb se reduce a un solo Link a la página madre, con `chevron-left` (`fuente/componentes/breadcrumb/breadcrumb.guia.md:63`);
- el Heading baja un paso, del tamaño de escritorio al de móvil (`config.level` del Heading);
- el Tabs reparte el ancho (`config.fullWidth`) con dos o tres pestañas de etiqueta corta (`fuente/componentes/tabs/tabs.guia.md:59`);
  si no caben, la fila se desplaza igual, como hace el Tabs.

En Figma, el máster lo enseña con dos variantes, `breakpoint=desktop` y `breakpoint=mobile`. Son una representación del ancho, no
propiedades del pattern.

### Contenido

- El título es el nombre de la página, el mismo que lleva el enlace que trae hasta ella y el último nivel de las migas: «Mis pedidos»,
  no «Consulta tus pedidos».
- Cada pestaña, de una a tres palabras que nombran su vista, con su contador si importa cuántos hay
  (`fuente/componentes/tabs/tabs.guia.md:70`).

## Accesibilidad

- El título es el único `h1` de la página. Las secciones de la vista empiezan en `h2` (`fuente/componentes/heading/heading.guia.md:67`).
- Las migas van antes del contenido principal (`<main>`) y el título, dentro: el enlace «Saltar al contenido» salta las migas y lleva al
  título, como pide GOV.UK.
- Se lee en el orden en que se ve: las migas, el título, las pestañas y la vista elegida. Con el teclado, Tab recorre los niveles de las
  migas, entra en las pestañas por la elegida y de ahí pasa a la vista.
- Las migas son su propia región `navigation`, con nombre («Ruta de navegación»), y la página actual se anuncia como tal: lo resuelve el
  Breadcrumb (`fuente/componentes/breadcrumb/breadcrumb.web.md:56`). Que su último nivel y el título digan lo mismo evita que el lector de pantalla anuncie dos nombres para una página.
- El nombre accesible de las pestañas (`accessibility.label` del Tabs) se toma del título, que ya dice de qué son las vistas
  (`fuente/componentes/tabs/tabs.guia.md:89`).
- El Header y la SectionHeader no se confunden para el lector de pantalla: el Header es el `banner` del sitio y su navegación, y aquí
  solo hay la navegación de las migas, con otro nombre.

## Decisiones

- 08/12/2026 · **Composición, no plantilla** (CDS-T64). El backlog, la página en blanco aprobada y el análisis de tipos del 06/12/2026 la
  llamaban plantilla. La norma define la plantilla como «una pantalla entera, con su estructura, para empezar a diseñar desde ella» y la
  composición como «un bloque fijo que se usa como instancia» (`fuente/patterns/_norma-pattern.md:18` y `:19`). La SectionHeader es un
  bloque de la parte de arriba de muchas pantallas, como el Header, que es una composición; y solo una composición puede ser pieza de
  otro pattern (`fuente/patterns/_norma-pattern.md:26`), así que una plantilla de página interior la podrá usar. Aprobado por el responsable del DSDD
  el 08/12/2026, que el 07/12 había aprobado «plantilla».
- 08/12/2026 · **Solo web** (decisión del responsable del DSDD, 07/12/2026). En las apps, el título va en el TopBar y la jerarquía se recorre con
  volver, en esa barra; el Breadcrumb es `not-applicable` en teléfono.
- 08/12/2026 · **Migas, título y pestañas, en ese orden.** Es el de Carbon (las migas, debajo de la cabecera del sitio y encima del
  título; las pestañas, como navegación de la cabecera de página de IBM Products) y el de GOV.UK, que pone las migas arriba de la página,
  antes del contenido principal. Las migas dicen dónde se está antes de leer qué es; las
  pestañas, al final, quedan pegadas a la vista que cambian.
- 08/12/2026 · **Sin descripción y sin acciones.** Polaris y Carbon admiten un subtítulo y botones en la cabecera; producción no tiene
  ningún caso de los dos. Una acción de la página casi siempre es de una vista (descargar un estado de cuenta es de esa pestaña), y en la
  cabecera quedaría por encima de las pestañas, lejos de lo que cambia. Si llega un caso real, se añade como pieza opcional.
- 08/12/2026 · **Las migas, sin el icono de inicio.** El Breadcrumb ya no lo tiene: su guía lo quitó del primer nivel el 17/11/2026
  («con texto y sin icono», `fuente/componentes/breadcrumb/breadcrumb.guia.md:111`) y el 08/12/2026 salió también de su contrato
  (`fuente/componentes/breadcrumb/breadcrumb.guia.md:112`, contrato 0.4.0). Hasta ese cambio esta pieza lo apagaba en su `config`; desde
  él solo fija el tamaño. «Inicio» ya dice adónde lleva, y en una cabecera con título y pestañas el icono solo añadiría ruido.
- 08/12/2026 · **WCAG 2.2 AA, por pieza.** La cabecera no añade colores ni controles propios: el contraste es el de sus piezas
  (`validar.mjs`, 572 de 572 parejas cumplen AA; 1.4.3 y 1.4.11). Cada nivel de las migas mide como mínimo 24 × 24 (`link-1` de la
  librería, `741:6536`) y cada pestaña, 48 de alto (`--tab-height`, `1876:133`): 2.5.8. El título es el único `h1` y las migas tienen su
  nombre (1.3.1 y 2.4.6); el orden de lectura es el visual (1.3.2 y 2.4.3).
- 08/12/2026 · **Breadcrumb `md`**, su talla por defecto y la del Link. Por debajo del título de 36, en `sm` se quedaría en 12 y costaría
  leerlo; en `lg` competiría con el título.
- 08/12/2026 · **El título, `header-1`.** Es el título de la página, uno por página (`fuente/componentes/heading/heading.guia.md:66`).
  La página actual de las migas lleva el mismo texto, como pide el Breadcrumb («el mismo que su título», `fuente/componentes/breadcrumb/breadcrumb.contrato.json:61`).
- 08/12/2026 · **Pestañas de todo el ancho, alineadas al inicio.** La línea divisoria del Tabs cierra la cabecera y separa la vista; en
  escritorio cada pestaña mide lo que su texto (por defecto del Tabs) y en el teléfono se reparten el ancho, con dos o tres de etiqueta
  corta. Con contador, tres pestañas no caben en el ancho de un teléfono: el ejemplo de Figma va sin contadores.
- 08/12/2026 · **Una página de primer nivel con pestañas también la lleva, sin migas.** Es el caso del carrito de producción: «Mi
  carrito» con «Agregados» y «Guardados». Sin migas ni pestañas no hace falta: el título solo es un Heading.
- 08/12/2026 · **El vacío de una vista va dentro de la vista.** En producción, el carrito sin productos enseña la cabecera con sus
  pestañas y, debajo, el mensaje de vacío. La pestaña sigue ahí y su vista lo dice con un EmptyState (`fuente/componentes/tabs/tabs.guia.md:40`); la EmptyPage
  es para la pantalla entera sin pestañas.
- 08/12/2026 · **No recoge el título con enlace del `ComponentHeading` de producción.** Ese «ver todo» al lado de un título es de una
  selección, y lo tienen el Carousel y el ProductGroup. La guía del Heading lo llamaba «patrón de cabecera de sección»; se alinea en esta
  misma versión para que no apunte a este pattern.
