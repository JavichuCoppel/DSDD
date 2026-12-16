# Stories

## Definición

> **Borrador (09/12/2026, CDS-T118).** Propuesta de /dsdd, pendiente de revisar con Diseño y con el equipo de desarrollo. Sustituye a la
> versión del 08/12/2026, que rediseñó el componente con los tokens del DSDD: Stories es el widget de Storyly, y se documenta tal como Coppel
> lo tiene configurado, como el `StorySet` del archivo Android Beta Componentes Base (`262:18894`). Los nombres nativos que siguen
> «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

Enseña en una fila las historias que Coppel publica en **Storyly**, un servicio externo de historias, y las abre a pantalla completa al
pulsar un grupo. Es un formato breve y temporal para lo que dura poco: la promoción de la semana, la novedad de un producto o un servicio
Coppel. Sirve para que se vuelva a la app a ver qué hay de nuevo, no para explicar nada con calma.

**No es un componente que dibuje el DSDD: lo pinta Storyly** (`vendorRendered`, norma 1.6.0). La barra, los grupos y el visor salen del SDK
de Storyly en cada plataforma, y su aspecto se configura en el panel de Storyly, no con los tokens del DSDD. Lo que documenta el DSDD es
cómo lo tiene configurado Coppel (la sección «Configuración del proveedor» de cada plataforma), cuándo se usa y qué avisa a la app.

Cada grupo es un **StoryItem**, parte de Stories (`partOf`): su portada con el anillo, la estrella, el contador y el título. El **visor** a
pantalla completa también es de Storyly, y no tiene contrato en el DSDD.

Dónde acaba y empieza su vecino: el **Carousel** enseña piezas del mismo tipo en el sitio de una y se recorre a mano o solo, dentro de la
pantalla; Stories abre su contenido a pantalla completa y Storyly recuerda lo que ya se vio. Una **lista** o una **Card** son para lo que hay
que leer o comparar.

## Casos de uso

En la portada de las apps y de la web, debajo de la barra superior, con los grupos que publica el equipo de contenido en Storyly:

- **Promociones breves y actualizaciones** (Hot Sale, Buen Fin, ofertas de temporada): «Ofertas», «Exclusivos en línea». Caducan con la campaña.
- **Destacar productos o servicios**: «Tendencias», «Hogar de ensueño», «Lo nuevo», una marca como «LG».
- **Contenido narrativo en formato corto**, una experiencia visual inmersiva a pantalla completa.

En las apps, Storyly enseña los grupos como círculos (vista Mobile); en la web, como portadas cuadradas grandes de esquinas redondeadas,
con el título debajo (vista Desktop). Es el mismo widget con otra vista del panel: el mismo componente en las tres plataformas.

### Lo que no se puede cambiar

Las preguntas frecuentes de la documentación del original, que siguen valiendo:

- **¿Se puede modificar el componente?** No: el uso, el contenido y la configuración están limitados a un proveedor externo, y los gestiona
  la Gerencia Comercial Ecommerce App con Storyly.
- **¿Se puede cambiar la duración de las historias?** No: depende de la configuración del proveedor.
- **¿Se puede ver la actividad de otras personas?** No: la visualización está relacionada únicamente con el contenido de la plataforma.
- **¿El contenido puede tener fechas?** Sí, pero dependen de los contenidos que el proveedor asigna. El contador (`config.showCountdown`
  del StoryItem) enseña el tiempo que le queda a un grupo con fecha de fin.

## Cuándo usarlo

- Con el contenido que el equipo de contenido publica en el panel de Storyly: promociones breves, novedades de producto y de categoría, y servicios Coppel.
- Una barra por pantalla, arriba, debajo de la barra superior.
- Con la configuración del widget que dice el documento de cada plataforma (Configuración del proveedor).
- La app atiende onActionClick y lleva a su pantalla; el visor lo pinta Storyly.

## Cuándo no usarlo

- Para rediseñar el widget con los tokens del DSDD: sus colores, medidas y tipografía se fijan en el panel de Storyly.
- Para contenido que hay que leer o comparar entero: lo que pasa solo no se puede releer con calma. Eso es una lista, una Card o un Carousel.
- Para un aviso que no puede perderse: eso es un Alert o un Toast.
- Para ver la actividad de otras personas: solo enseña el contenido de Coppel en Storyly.

## Variantes y jerarquías

Stories no tiene variantes ni tamaños en el contrato. Storyly tiene dos plantillas, Classic view (la de Coppel) y Energized view, y dos
vistas, Mobile y Desktop: las apps usan la Mobile y la web la Desktop. Qué plantilla y qué valores lleva cada plataforma lo dice su
documento, en «Configuración del proveedor».

```ejemplo
mobile pin title: Apps (Mobile)
desktop pin title: Web (Desktop)
```

## Anatomía

```ejemplo
mobile pin countdown title: Historias
```

1. **Barra** (`container`): la fila de Storyly (Bar view), que ocupa el ancho de la pantalla y se desplaza en horizontal, sin flechas. Su
   relleno y la separación entre grupos son los de Layout settings en el panel de Storyly.
2. **Grupos** (`items`): los StoryItem, en el orden que fija Storyly: los que quedan por ver primero. Cada uno es la portada con su anillo,
   la estrella si el grupo está fijado, el contador si tiene fecha de fin y el título.

Nada de la barra lleva tokens del DSDD: los valores de Coppel están en la tabla «Configuración del proveedor» del documento de cada
plataforma. En Figma, el máster se dibuja con esos valores, sin variables.

## Estados

Stories no tiene `state`. En cada grupo, Storyly guarda si ya se vio (`state.viewed` del StoryItem) y lo pinta.

```ejemplo
mobile pin title: Dos grupos vistos, detrás
mobile pin countdown title: Un grupo con fecha de fin
```

| Estado | Qué pasa |
|---|---|
| Barra | Se ven los grupos; los que quedan por ver, primero y con el anillo en degradado. |
| Grupo abierto | Storyly abre su visor a pantalla completa con las historias del grupo y avisa con `events.onStoryGroupOpen`. Al acabar, pasa al grupo siguiente. |
| Acción de una historia | Storyly avisa con `events.onActionClick`, con su dirección, y la app lleva a su pantalla. |
| Grupo visto | Storyly pasa su anillo al gris y lo lleva detrás de los que quedan por ver. |

## Accesibilidad

- **Lo que se espera.** La barra es una lista (`list`) y cada grupo, un botón con su título como nombre, al que se llega con el teclado o
  con el lector de pantalla y que se abre con `activate`; la lista se recorre con `navigate`.
- **Lo que no asegura el DSDD.** Lo pinta Storyly: qué anuncia cada SDK a TalkBack, a VoiceOver y al lector de pantalla de la web, y si se
  llega con teclado en la web, está por comprobar en dispositivo (`openQuestions`).
- **Contraste, medido sobre blanco** (sondas de esta propuesta): el título del original, `#1B1A16`, 17,41:1 (WCAG 1.4.3). El anillo sin ver
  es un degradado y **no llega a 3:1 en todo él** (WCAG 1.4.11): 1,55:1 en su tramo claro (`#F6C971`), 3,77:1 en el medio y 7,12:1 en el
  oscuro. El gris de un grupo visto da 1,38:1. Visto y sin ver se distinguen solo por el color del anillo y por el orden (WCAG 1.4.1). La
  estrella, blanca sobre `#CE2E7A`, 4,89:1.

Comprobado con `validar.mjs` (la forma del contrato) y con la sonda de contraste de la propuesta, con un control positivo (negro sobre
blanco, 21:1). No se ha probado con lector de pantalla ni en dispositivo, y esta guía no certifica el widget de Storyly ni el contenido de
las historias: el contraste de una imagen, su texto alternativo y su duración son del proveedor.

## Decisiones

- 09/12/2026 · **Lo pinta Storyly, y el DSDD lo documenta como está** (responsable del DSDD, 09/12/2026, CDS-T118). Stories no es un componente que
  diseñe el DSDD: es la librería de Storyly, con su estrella y su contador. Por eso no se aplica la regla 2 de /dsdd (la mejor versión con
  los tokens actuales): la propuesta del 08/12/2026, con el anillo sólido azul y los tokens del DSDD, se retira, y los colores son los del
  original. Nace la norma 1.6.0, `vendorRendered`, modelada sobre `systemRendered`.
- 09/12/2026 · **Sin tokens** (responsable del DSDD, 09/12/2026). Se borran `stories.tokens.json`, `story-item.tokens.json` y `story-viewer.tokens.json`,
  y no se crea ningún semántico para el degradado: los valores de Storyly viven en la tabla «Configuración del proveedor» de cada
  plataforma. No había ningún semántico creado para Stories, así que en Foundations no hay nada que revertir.
- 09/12/2026 · **El visor se retira** (responsable del DSDD, 09/12/2026). Revoca la decisión del 08/12/2026 por la que el DSDD era dueño de la bandeja y
  del visor: el visor lo pinta Storyly y no tiene contrato. Stories documenta solo la barra y sus grupos (Classic view, Bar view).
- 09/12/2026 · **En las tres plataformas** (responsable del DSDD, 09/12/2026). Sustituye la decisión del 15/11/2026 (`_por-plataforma.md:148`), que lo
  dejaba solo en las apps: en la web, Storyly tiene la vista Desktop. Los valores de la web que no están en el original son los de Storyly
  por defecto, pendientes de la configuración real de Coppel (`openQuestions`).
- 09/12/2026 · **Lo que avisa a la app son dos eventos del SDK**: la apertura de un grupo (`onStoryGroupOpen`, para la analítica) y la
  acción de una historia (`onActionClick`, que la app atiende llevando a su pantalla). El grupo abierto ya no es un `bindings.value`:
  lo lleva Storyly, no la app.
- 09/12/2026 · **Las capas, bien construidas** (responsable del DSDD, 09/12/2026). El máster de Figma se rehace con las partes del contrato y auto layout,
  sin los defectos del original: un grupo («Avatar») en lugar de un marco, la elipse del anillo girada, la imagen descolocada, el texto con un
  nombre que no es su contenido, la estrella en coordenadas a mano y el relleno lateral de la barra enlazado a una variable de tamaño de
  letra. Los valores son los de la tabla, sin variables.
- 09/12/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 16/12/2026 · **El modo oscuro del widget, cerrado** (decisión del responsable del DSDD): Stories es un widget externo, y sus colores en modo oscuro se fijan en el
  panel de Storyly. El DSDD no los define ni los deja como pregunta abierta. Contrato 0.2.1.
