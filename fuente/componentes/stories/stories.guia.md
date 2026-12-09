# Stories

## Definición

> **Borrador (08/12/2026, CDS-T61).** Propuesta de /dsdd, pendiente de revisar con Diseño y con el equipo de desarrollo. Sale del `StorySet`
> y el `_Story` de producción (Android `262:18881`, iOS Retail `2262:2858`, Android Retail `579:1425`), tomados como inventario de casos; el
> visor no existe en ningún Figma de producción y se diseña desde los sistemas de referencia. Los nombres nativos que siguen «por confirmar»
> los cierra el equipo de desarrollo en el documento de cada plataforma.

Enseña en una fila de círculos las historias de Coppel y de sus marcas, dice de un vistazo cuáles quedan por ver y las abre a pantalla
completa, una detrás de otra. Es un formato breve y temporal para lo que dura poco: la promoción de la semana, la novedad de un producto, un
servicio Coppel o el contenido de una marca. Sirve para que se vuelva a la app a ver qué hay de nuevo, no para explicar nada con calma.

Tiene dos piezas y una API: la **bandeja**, la fila de grupos que se desplaza en horizontal, y el **visor**, que se abre encima de todo al
pulsar un grupo. Cada grupo es un **StoryItem** y el visor es el **StoryViewer**; los dos son partes de Stories (`partOf`), con su contrato,
y no se usan sueltos. Stories guarda qué grupo se ve (`bindings.value`) y lleva el visor de un grupo al siguiente.

Dónde acaba y empieza su vecino: el **Carousel** enseña piezas del mismo tipo en el sitio de una y se recorre a mano o solo, dentro de la
pantalla; Stories abre su contenido a pantalla completa, avanza solo por definición y recuerda lo que ya se vio. Una **lista** o una
**Card** son para lo que hay que leer o comparar. El contenido y su duración los da un proveedor externo: el DSDD es dueño de la bandeja
y del visor, no de lo que enseñan.

## Casos de uso

En la portada de las apps, debajo de la barra superior, con los grupos del proveedor:

- **Promociones breves y campañas** (Hot Sale, Buen Fin, ofertas de temporada): «Ofertas», «Exclusivos en línea». Caducan con la campaña.
- **Novedades de producto o de una categoría**: «Tendencias», «Hogar de ensueño».
- **Servicios Coppel**: crédito, seguros, la cuenta, con una acción que lleva al servicio («Conoce el plan»).
- **Contenido de marcas**: una marca enseña sus productos en formato corto.

En la bandeja, los grupos sin ver van primero y los vistos detrás; dentro de cada grupo, el orden lo da el proveedor. Al abrir un grupo, el
visor empieza en la primera historia que no se haya visto y, al acabar el grupo, sigue con el siguiente.

## Cuándo usarlo

- Para historias de Coppel y de sus marcas que caducan: promociones, novedades de producto, servicios Coppel y contenido de marcas.
- Una bandeja por pantalla, arriba, debajo de la barra superior.
- Los grupos sin ver, primero; los vistos, detrás.
- Qué historias se han visto lo guarda quien usa el componente, entre sesiones, y lo declara en state.viewed de cada StoryItem.
- Cada grupo abre el visor a pantalla completa, desde la primera historia que no se haya visto.

## Cuándo no usarlo

- En web: las historias son de las apps. En la web, las promociones van en un Carousel.
- Para contenido que hay que leer o comparar entero: lo que pasa solo no se puede releer con calma. Eso es una lista, una Card o un Carousel.
- Para un aviso que no puede perderse: eso es un Alert o un Toast.
- Historias de otras personas: la bandeja solo enseña contenido de Coppel y de sus marcas.
- Un grupo sin etiqueta o con una sola letra: la etiqueta dice qué hay dentro.

## Variantes y jerarquías

Stories no tiene variantes ni tamaños. Cada grupo está sin ver o visto (`state.viewed` del StoryItem), y el visor está cerrado o abierto
con un grupo (`bindings.value`).

## Anatomía

```ejemplo
open action: Historias
```

1. **Bandeja** (`container`): la fila que ocupa el ancho de la pantalla y se desplaza en horizontal, como una lista y sin flechas. El primer
   grupo empieza en el margen de la rejilla (`stories.screen-margin`) y, al desplazarse, los grupos llegan al borde de la pantalla. Arriba y
   abajo, `stories.padding-vertical`. No tiene fondo propio.
2. **Grupos** (`items`): los StoryItem, separados por `stories.gap`; la etiqueta de cada uno puede ocupar la mitad de ese hueco a cada lado. Cada uno es el círculo con su imagen y su anillo, la etiqueta y, si lo
   hay, un Badge.
3. **Visor** (`viewer`): el StoryViewer, a pantalla completa, con el avance, el título, la pausa, cerrar, la historia y, si la tiene, su
   acción. Solo con `bindings.value`.

Los anillos, la imagen y la etiqueta se pintan con los tokens del StoryItem (`story-item.*`); el visor, con los suyos (`story-viewer.*`).
El Badge, la pausa, cerrar y la acción son el Badge, el IconButton y el Button del DSDD, con sus tokens: Stories no repite los suyos.

## Estados

Stories no tiene `state`. Lo que cambia es el grupo abierto (`bindings.value`) y, en cada grupo, si ya se vio.

```ejemplo
tray: Visor cerrado
tray hover: Con el cursor en un grupo sin ver
open action: Un grupo abierto, con la acción de la historia
```

| Estado | Qué pasa |
|---|---|
| Visor cerrado (`bindings.value` vacío) | Solo se ve la bandeja. |
| Grupo abierto (`bindings.value` con el `data.value` de un StoryItem) | El visor cubre la pantalla con las historias de ese grupo. Al acabar la última, pasa al grupo siguiente de la bandeja; tras el último, se cierra. |
| Visor cerrado tras verse un grupo | El foco vuelve al StoryItem del último grupo que se veía. Si ya se vieron todas sus historias, quien usa el componente lo declara visto (`state.viewed`) y su anillo pasa a fino y gris. |
| Hover, pulsado y foco de un grupo | Los del StoryItem. |

## Accesibilidad

- **Rol y nombre.** La bandeja es una lista (`list`) con su nombre, `accessibility.label` («Historias»), que no tiene título a la vista. Cada
  grupo es un botón con su posición («2 de 6») y un nombre que dice si quedan historias por ver («Ofertas, Hot Sale, historias nuevas»).
- **Teclado y lector de pantalla.** Con teclado externo o el control por botón, el foco recorre los grupos y la fila se desplaza hasta el
  que lo tiene; Intro o Espacio lo abren (`activate`). La lista se recorre con los gestos de desplazamiento del lector de pantalla.
- **Visor.** Al abrirse, el foco entra en él y no sale hasta cerrarlo; al cerrarlo, vuelve al grupo. El detalle, en la guía del StoryViewer.
- **Contraste.** Medido con la sonda de la propuesta en Coppel Light y Coppel Dark sobre las tres superficies: el anillo sin ver, 4,24:1 o
  más; el visto, 3,22:1 o más (WCAG 1.4.11); la etiqueta, 10,06:1 o más (WCAG 1.4.3). Visto y sin ver se distinguen también por el grosor del
  anillo y por el nombre, no solo por el color (WCAG 1.4.1).

Comprobado con `validar.mjs` (los roles y los textos) y con la sonda de contraste de la propuesta (los anillos y el visor, con un control
positivo). No se ha probado con lector de pantalla ni en dispositivo, y esta guía no certifica el contenido de las historias: el contraste
de una imagen, su texto alternativo y su duración son del proveedor.

## Decisiones

- 08/12/2026 · **Componente exclusivo de las apps** (responsable del DSDD, 15/11/2026, `_por-plataforma.md:148`): Web en `not-applicable`, sin documento; en la web,
  las promociones van en el Carousel.
- 08/12/2026 · **El DSDD es dueño de la bandeja y del visor** (responsable del DSDD, 08/12/2026). La documentación de producción decía que el componente no
  se modifica porque su contenido y su configuración los gestiona un proveedor externo: el contenido y la duración siguen siendo del proveedor,
  y la bandeja y el visor, que pintan ese contenido en las apps de Coppel, son del DSDD.
- 08/12/2026 · **Un componente con dos partes con contrato propio**, como la Table con TableRow y TableHeaderCell: el **StoryItem**, que se repite
  en la bandeja y tiene dato, rol y estado (como el BottomNavItem), y el **StoryViewer**, que no se abre sin la bandeja y avanza por sus grupos.
  Un solo contrato para los dos mezclaría la API de la fila con la del visor; dos componentes públicos darían una página a un visor que no
  se usa solo. Si Coppel abre el visor desde fuera de la bandeja (un banner, una notificación), pasa a ser público: está en `openQuestions`.
- 08/12/2026 · **El grupo abierto es `bindings.value`, con `onValueChange` y el `data.value` del StoryItem como carga**, la misma API que el
  BottomNav. Vacío, el visor está cerrado.
- 08/12/2026 · **La bandeja se desplaza como una lista, sin flechas**, como un Carousel `multiple` de las apps (`carousel.guia.md:189`): con teclado externo o el control por botón, el foco recorre los grupos y la fila lo sigue.
- 08/12/2026 · **Las vistas se recuerdan entre sesiones, y las guarda quien usa el componente** (responsable del DSDD, 22/11/2026). El componente avisa de
  cada historia que empieza a verse (`onStoryChange` del StoryViewer) y pinta lo que se le declara (`state.viewed`): no guarda nada.
- 08/12/2026 · **Lo de producción que no es de Stories:** el `.PulsePointer` de iOS Retail (un punto que late sin fin, en cuatro escenas) no
  forma parte de la bandeja ni del visor; un punto que late sin parar choca además con WCAG 2.2.2 y 2.3.3. La sección oculta de casos de uso
  de la documentación (*ribbons*, grupos de Badges y rangos de precio) es de la ProductCard.
- 08/12/2026 · **Lo de negocio que queda abierto** está en `openQuestions`: si el visor se abre fuera de la bandeja, la duración que da el
  proveedor, si hay vídeo con sonido y cuánto se recuerda lo visto.
- 08/12/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
