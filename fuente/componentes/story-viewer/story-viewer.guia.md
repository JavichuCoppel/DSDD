# StoryViewer

## Definición

> **Borrador (08/12/2026, CDS-T61).** Propuesta de /dsdd. El visor no existe en ningún Figma de producción: se diseña desde Material 3, las
> HIG de Apple, el patrón de carrusel del ARIA APG y la práctica de Instagram y WhatsApp, tomada como dato de patrón. Los nombres nativos que
> siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El StoryViewer enseña a pantalla completa las historias de un grupo de Stories, una detrás de otra: arriba, un tramo por historia que se
llena mientras dura; debajo, el nombre del grupo, la pausa y cerrar; en medio, la historia, y abajo, si la tiene, su acción. Un toque en el
tercio izquierdo vuelve a la anterior y uno en el resto pasa a la siguiente. Al acabar el grupo sigue con el siguiente de la bandeja.

**Nunca se usa suelto.** Lo abre la bandeja (`bindings.value` de Stories) y le dice cuándo pasar de grupo (`onNextGroup`,
`onPreviousGroup`) o cerrar (`onClose`). En Figma, su máster se llama `.StoryViewer` y no aparece en el panel de recursos.

Es **parte de Stories** (`partOf`): no tiene página ni spec propias. Cuándo se usa lo dice la guía de Stories.

## Variantes y jerarquías

El StoryViewer no tiene variantes ni tamaños: ocupa la pantalla. Con `data.actionLabel`, la historia lleva la franja de su acción; sin él,
la historia gana ese alto.

## Anatomía

1. **Visor** (`container`): la pantalla completa en `story-viewer.bg`, la superficie de la pantalla en cada tema, dentro de las zonas
   seguras y con `story-viewer.padding-horizontal` a cada lado. Nada de lo que se lee o se pulsa va encima de la historia.
2. **Avance** (`progress`): arriba, a `story-viewer.padding-top`, un tramo por historia (`data.total`) de `story-viewer.progress.height`,
   separados por `story-viewer.progress.gap` y con radio `story-viewer.progress.radius`. Lo visto, en `story-viewer.progress.fill.bg`; lo que
   queda, en `story-viewer.progress.track.bg`. En el tramo que avanza, el relleno y la pista no se tocan: los separa
   `story-viewer.progress.track-gap`.
3. **Título** (`title`): `data.title`, a `story-viewer.header-gap` del avance, a la izquierda y en una línea, en `story-viewer.title.text` con
   el estilo `story-viewer.title.typography`.
4. **Pausa** (`pause`): un IconButton `tertiary-neutral` `lg`, sin `toggleable`, en la fila del título. Mientras avanza, pause y «Pausar»;
   detenido, play y «Reanudar».
5. **Cerrar** (`close`): un IconButton `tertiary-neutral` `lg` con close, al final de la fila del título.
6. **Historia** (`content`): la imagen o el vídeo del proveedor, a `story-viewer.content-gap` de la cabecera, con las esquinas
   `story-viewer.content.radius` y el fondo `story-viewer.content.bg` mientras carga. Se recorta sin deformarse.
7. **Anterior** (`previous`): el tercio izquierdo de la historia, sin dibujo propio.
8. **Siguiente** (`next`): los dos tercios derechos de la historia, sin dibujo propio.
9. **Acción** (`action`): opcional, con `data.actionLabel`. Un Button `primary` `lg` a todo el ancho, a `story-viewer.content-gap` de la
   historia y a `story-viewer.padding-bottom` del borde inferior de la zona segura.

**Otros tokens del componente.** Movimiento: `story-viewer.progress.easing` (el tramo se llena en línea recta), `story-viewer.transition-duration`
y `story-viewer.transition-easing` (el fundido entre historias y la entrada del visor). La pausa, cerrar y la acción se pintan con los
tokens del IconButton y del Button: el visor no repite los suyos.

## Estados

El StoryViewer no tiene `state`. Lo que cambia es la historia que se ve (`bindings.story`) y si está detenido (`bindings.paused`).

| Estado | Qué pasa |
|---|---|
| Avanzando | El tramo de la historia que se ve se llena en `config.duration` milisegundos (o lo que dura el vídeo); al llenarse, pasa a la siguiente con un fundido de `story-viewer.transition-duration`. La pausa lleva pause y se llama «Pausar» (`accessibility.pauseLabel`). |
| Detenido por la persona (`bindings.paused`) | El tramo se queda donde iba. La pausa lleva play y se llama «Reanudar» (`accessibility.resumeLabel`). No se queda pulsada: cambia de icono y de nombre, no de estado. |
| Detenido por la plataforma | Mientras se mantiene el dedo sobre la historia, mientras carga, mientras la app no se ve o mientras un diálogo del sistema la tapa. Sigue al acabar, sin cambiar `bindings.paused`. |
| Movimiento reducido o lector de pantalla activo | El visor se abre detenido (`bindings.paused` en `true`) y no avanza solo: se pasa de historia con anterior y siguiente. El tramo enseña la posición sin animarse y las historias cambian sin fundido. |
| Primera y última historia | En la primera, anterior lleva al grupo anterior (`onPreviousGroup`); en la última, siguiente o el final del tramo llevan al grupo siguiente (`onNextGroup`), y tras el último grupo el visor se cierra. |
| Historia con acción | Con `data.actionLabel`, el Button de abajo. Al pulsarlo se emite `onAction`; mientras tanto el avance sigue. |
| `hover`, `press`, `keyboard-focus` de la pausa, cerrar y la acción | Los de su componente: el IconButton y el Button. |
| `press` y `keyboard-focus` de anterior y siguiente | Sin dibujo: al pulsar, cambia la historia. Con el teclado, el anillo de foco del sistema rodea la zona. |

## Accesibilidad

- **Rol y nombre.** Un diálogo a pantalla completa (`dialog`) que se llama como el grupo (`data.title`). Al abrirse, el foco entra en él y no
  sale hasta cerrarlo; al cerrarlo, vuelve al StoryItem del grupo.
- **Posición.** Cada historia se anuncia con su posición («Historia 2 de 5») y el texto alternativo que da el proveedor. El avance no se anuncia
  tramo a tramo.
- **Teclado.** Flecha izquierda y derecha pasan de historia (`navigate`), Intro o Espacio activan lo que tiene el foco y Escape cierra
  (`dismiss`). El orden del foco es el de la pantalla: pausa, cerrar, anterior, siguiente y la acción.
- **Movimiento y tiempo (WCAG 2.2.1, 2.2.2 y 2.3.3).** El avance se puede detener con la pausa, siempre a la vista. Con movimiento reducido o
  con un lector de pantalla activo, el visor se abre detenido: nada avanza ni se anima solo, y cada historia se ve el tiempo que haga falta.
  `config.duration` no baja de 5000 ms.
- **Gestos (WCAG 2.5.1 y 2.5.7).** Ningún gesto es la única forma: deslizar entre grupos tiene anterior y siguiente; deslizar hacia abajo para
  cerrar tiene el botón de cerrar y el gesto de volver; mantener pulsado para detener tiene la pausa. Anterior y siguiente son zonas sin texto,
  y para el lector de pantalla y el teclado son botones con nombre («Historia anterior», «Historia siguiente»).
- **Nada encima de la historia.** El avance, el título, los botones y la acción van en franjas sobre la superficie del visor, así que su
  contraste no depende de la foto. Medido con la sonda de la propuesta en Coppel Light y Coppel Dark: el relleno del avance, 5,47:1 o más
  contra la superficie; el título, 12,98:1 o más; el icono de la pausa y cerrar, 12,98:1 o más; el Button primary, 3,62:1 o más contra la
  superficie y su texto 4,81:1 o más sobre su relleno.
- **Sonido (WCAG 1.4.2).** La propuesta solo admite imagen y vídeo sin sonido. Si el proveedor entrega vídeo con sonido, el visor necesita un
  control para silenciarlo: está en `openQuestions` de Stories.
- **Área táctil.** La pausa, cerrar y la acción tienen el área de su componente; anterior y siguiente, la de su tercio de la historia. Cada
  plataforma la escribe en su documento.

Comprobado con `validar.mjs` (los roles y los textos) y con la sonda de contraste de la propuesta (con un control positivo). No se ha
probado con lector de pantalla ni en dispositivo, y esta guía no certifica el contenido de las historias: el contraste de la imagen, su texto
alternativo y su duración son del proveedor.

## Decisiones

- 08/12/2026 · **El visor es del DSDD aunque no exista en producción** (responsable del DSDD, 08/12/2026). Se diseña con Material 3, las HIG, el ARIA APG y
  la práctica de Instagram y WhatsApp como dato de patrón: tramos arriba, toque a los lados, mantener pulsado para detener.
- 08/12/2026 · **Nada encima de la historia: dos franjas sobre la superficie de la pantalla** (`surface.background.default`, que cambia con el
  tema). Los visores de referencia ponen el avance y los botones sobre la foto con un velo, y ahí el contraste depende de la foto: no se
  puede medir ni asegurar. Es la misma razón por la que el indicador del Carousel va debajo de las diapositivas, nunca encima (`carousel.guia.md:150`). Con las
  franjas, la pausa y cerrar son IconButton `tertiary-neutral`, que en las franjas dan 12,98:1 o más, y no hace falta un rol nuevo constante
  en los dos temas (`text.body.inverse` e `icon.inverse` cambian de valor en Coppel Dark).
- 08/12/2026 · **Los tramos son una parte propia, no una ProgressBar** (regla 31). La ProgressBar enseña cuánto lleva un proceso que tarda
  (`progress-bar.guia.md:28`); aquí cada tramo es una historia y su relleno, el tiempo que le queda. Varias ProgressBar se anunciarían una por
  una; la posición se dice una vez en texto («Historia 2 de 5»). Usan los mismos semánticos que la ProgressBar, `indicator.fill` e
  `indicator.track`, y la misma solución de contraste: el relleno no toca la pista. Medido: en Coppel Dark el relleno sobre la pista daría 2,81:1.
- 08/12/2026 · **La pausa es la del Carousel 0.1.3** (`carousel.guia.md:156`): un IconButton sin `toggleable`, que cambia de icono y de nombre
  con `bindings.paused` («Pausar», «Reanudar»), el control de rotación del ARIA APG. En el visor va en `lg`, como cerrar y como las acciones
  del TopBar (`top-bar.contrato.json:48`), porque ocupa la cabecera; en el Carousel es `sm` porque va en la fila del indicador.
- 08/12/2026 · **Detenerse con el dedo, al cargar o con la app en segundo plano no cambia `bindings.paused`**: son pausas de la plataforma,
  como la del cursor o el foco dentro del Carousel.
- 08/12/2026 · **Movimiento reducido o lector de pantalla: se abre detenido.** Es la regla del Carousel (no arranca con movimiento reducido, `carousel.guia.md:153`)
  llevada a un componente que avanza solo por definición; con un lector de pantalla, leer el texto alternativo de una historia lleva más que
  su duración (WCAG 2.2.1).
- 08/12/2026 · **Anterior y siguiente son zonas de toque con nombre**, sin dibujo, como en los visores de referencia; el tercio izquierdo para
  volver y el resto para avanzar, porque avanzar es lo frecuente. Para el lector de pantalla y el teclado son botones; deslizar entre grupos y
  hacia abajo para cerrar son atajos con su alternativa de un toque (WCAG 2.5.7).
- 08/12/2026 · **Un Button `primary` `lg` como mucho, a todo el ancho** (responsable del DSDD, 22/11/2026: un botón de acción opcional, uno como mucho). Va en
  la franja de abajo, no encima de la historia, y el visor no se cierra solo al pulsarlo: lo decide quien lo usa (`onAction`).
- 08/12/2026 · **La duración es `config.duration`, 6000 ms por defecto y nunca menos de 5000**, el intervalo del Carousel (`carousel.guia.md:153`). La documentación de
  producción dice que la duración depende del proveedor: si la da, manda la suya, y su límite está en `openQuestions` de Stories.
- 08/12/2026 · **Un grupo cambia con `onNextGroup` y `onPreviousGroup`**: el visor no conoce la bandeja, solo avisa de que se acabó o se
  quiere volver, y la bandeja cambia `bindings.value`.
- 08/12/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
