# Feedback

## Definición

Cómo se le dice a la persona lo que pasa. Es una guía: no tiene piezas fijas ni máster, porque cada aviso y cada espera van donde
ocurren. Dice qué componente corresponde a cada mensaje (en la página, tras una acción o antes de seguir), qué indicador enseña una
espera según lo que dure y qué se hace cuando la carga falla. Reúne reglas que ya fijan el Alert, el Toast, el Modal, el Skeleton, el
Spinner, la ProgressBar, el EmptyState y las páginas de contenido, y enlaza a ellas. Borrador en `beta` hasta revisarlo con desarrollo
de cada plataforma.

## Cuándo usarlo

- Al decidir cómo se avisa de algo: una condición de la compra, el resultado de una acción, un error, una decisión antes de seguir.
- Al decidir qué se enseña mientras algo carga o se procesa: una pantalla, una lista, un envío, un pago.
- Al diseñar qué pasa cuando una carga falla.

## Cuándo no usarlo

- Para los errores de un formulario, campo a campo y al enviarlo: eso es la guía [Form](#/patterns/form).
- Para una tarea que la persona tiene que resolver, como pagar o firmar: va en el contenido, en una Card con sus acciones
  ([Alert](#/componentes/alert), «Cuándo no usarlo»).
- Para un anuncio promocional: es una composición de negocio, no un aviso.
- Para lo que pinta el sistema operativo, como pedir un permiso: es su alerta, no un componente del DSDD.

## Cómo se resuelve

### Qué aviso para cada mensaje

| El mensaje | Va en | Por qué |
| --- | --- | --- |
| Afecta a lo que se ve y conviene saberlo: «Tu envío es gratis a partir de $499» | [Alert](#/componentes/alert), en la pantalla, junto a lo que afecta | Se queda mientras sea cierto y se lee en su orden |
| Confirma lo que la persona acaba de hacer: «Eliminaste el producto de tu carrito» | [Toast](#/componentes/toast), con «Deshacer» si se puede | No interrumpe y se va solo, salvo que lleve acción |
| Una acción falló y se puede repetir | Toast `error`, con «Reintentar» | La persona sigue donde estaba |
| Algo impide seguir, sin nada que decidir | Alert `error` en la pantalla, donde ocurrió | Se lee y se resuelve allí, sin tapar nada |
| Hay que decidir antes de seguir: «¿Eliminar “Sala Oslo”?» | [Modal](#/componentes/modal) | Detiene a la persona hasta que decide |
| Un aviso que no puede esperar, como una sesión que va a caducar | Modal | Se lee antes de seguir, aunque la persona esté en otra parte de la pantalla |
| El resultado con su resumen y lo que se puede hacer después: «Agregado al carrito», con el producto, «Ver carrito» y «Seguir comprando» | Modal `success` | No cabe en una línea ni en una sola acción |

Lo mismo dicho de otra forma: **si hay que detenerse (a decidir, a leer algo que no puede esperar o a elegir qué hacer después),
Modal; si confirma en una línea lo que se acaba de hacer, Toast; todo lo demás, Alert.** Y **cada mensaje, en un solo sitio**: un
envío que falla no lleva a la vez un Toast y un Alert.

Si la pantalla ya enseña el resultado, no hace falta confirmarlo: al guardar una dirección y volver a la lista, la dirección nueva en
la lista es la confirmación.

### Qué indicador según lo que dure

| La espera | Qué se enseña |
| --- | --- |
| Menos de un segundo | Nada: un indicador que destella molesta más que la espera |
| Dentro del botón que la lanzó, como enviar o guardar | El `state.loading` del [Button](#/componentes/button), con su `data.loadingText` |
| Más de un segundo, y se conoce la forma de lo que llega (una lista, una tarjeta) | [Skeleton](#/componentes/skeleton), con la forma de lo que sustituye |
| Más de un segundo, y no se conoce la forma ni se puede medir | [Spinner](#/componentes/spinner), con una etiqueta que dice qué se carga |
| Varios segundos, y el avance se puede contar (pasos, archivos) | [ProgressBar](#/componentes/progress-bar), con «Paso 2 de 3» en `valueText` |
| Más de unos diez segundos | El indicador que toque, más «Está tardando más de lo normal» y, si se puede, la forma de seguir con otra cosa o de cancelar |

- **El indicador va donde va a aparecer lo que se carga**, y uno por zona: una lista que carga no lleva un Spinner encima del Skeleton.
- **El avance es el real.** Una ProgressBar cuenta pasos o unidades que el proceso ha terminado de verdad. Si el proceso no informa de
  su avance, la espera es indeterminada, aunque dure: un porcentaje que avanza solo promete algo que nadie mide.
- **La espera dice qué está pasando, en gerundio**: «Validando tu solicitud» ([Guía de escritura](#/contenido/escritura),
  «Estados vacíos, confirmaciones y esperas»).
- **Un proceso que no se puede interrumpir**, como un pago, se espera en un Modal sin `dismissible` ni acciones, con un Spinner dentro,
  que al terminar se sustituye por el resultado. Es la única espera que bloquea la pantalla.

### Cuando la carga falla

- **Una pantalla o una sección entera**: un [EmptyState](#/componentes/empty-state) de error, en su sitio, con «Reintentar» como acción
  principal: «No pudimos cargar tus pedidos» y «Revisa tu conexión e inténtalo de nuevo».
- **Una parte de la pantalla, con el resto a la vista**: un Alert `error` en el sitio de esa parte, con «Reintentar» en su enlace.
- **Lo que ya se había cargado se queda.** Un fallo no vacía la pantalla.

### Al terminar

- **El contenido llega en el mismo sitio y con el mismo tamaño** que su Skeleton: nada salta.
- **Si el resultado no se ve solo, se dice**: «12 resultados», o un Alert con lo que pasó. La ProgressBar y el Spinner no avisan de que
  terminaron.

## Accesibilidad

- **4.1.3 Mensajes de estado**: el Toast, el Spinner y el Alert se anuncian sin mover el foco (`role status`). Un error que aparece por
  algo que la persona acaba de hacer se anuncia con `role alert`, que interrumpe.
- **La región que carga se marca como ocupada** (`aria-busy` en web) y se anuncia una vez, no pieza a pieza.
- **El foco no se mueve a un aviso** que no pide nada. Solo el Modal se lleva el foco, y al cerrarse lo devuelve a lo que lo abrió.
- **2.2.1 Tiempo suficiente**: un Toast con acción no se cierra solo, y el tiempo de un Toast no se acorta porque llegue otro.
- **2.2.2 y 2.3.3, movimiento reducido** ([Pautas](#/accesibilidad/pautas), «Animación»): el pulso del Skeleton y el giro del Spinner respetan el movimiento reducido de cada plataforma, como
  dicen sus guías.
- **1.4.1 Uso del color**: el tipo de un aviso se dice con su icono y su texto, no solo con el color.

## Decisiones

- 07/12/2026 · **Una guía y no una composición** (CDS-T99; CDS-T66). Cada aviso y cada espera van donde ocurren: no hay un bloque fijo
  que copiar. En Figma lleva ejemplos hechos con instancias, sin máster ni prototipo (norma de patterns 1.2.0). Producción no tiene una
  página que elija entre componentes: las reglas están en la página de cada uno (Alert, Banner, Loader, Modal, Skeleton loading y
  Snackbar de Android e iOS Base).
- 07/12/2026 · **El Alert también responde a lo que hace la persona.** Producción (Android e iOS Base, Alert) lo reserva para avisos
  globales del sistema: «No uses esta alerta en respuesta a las acciones de un usuario individual». El DSDD ya lo usa para el resultado
  de una acción, junto a donde ocurrió (`fuente/componentes/alert/alert.guia.md:28`), como Carbon y Primer con su aviso en la página.
- 07/12/2026 · **Un aviso que no detiene no va en un Modal.** Producción (iOS Base, Modal) lo usa «para notificar un error que no
  necesita interacción, más que cerrar el modal». El Modal es para decidir antes de seguir, para un aviso que no puede esperar o para
  una ayuda que la persona pide (`fuente/componentes/modal/modal.guia.md:26`), y un aviso que no detiene va en un Alert o un Toast
  (`fuente/componentes/modal/modal.guia.md:43`). Un error que impide seguir se lee en la pantalla, donde ocurrió, salvo que no pueda
  esperar (`fuente/componentes/toast/toast.guia.md:36`). Carbon: un modal solo si el mensaje es crítico y pide atención inmediata.
- 07/12/2026 · **Toast o Modal `success`: una línea o un resumen.** La Guía de escritura deja al Toast decir cuándo va cada uno
  (`fuente/paginas/contenido/escritura.md:105`), y el Toast lo fija: si hay que detenerse a decidir, es un modal
  (`fuente/componentes/toast/toast.guia.md:9`). El Modal `success` es para algo que salió bien y ofrece qué hacer después, como
  «Agregado al carrito» con su resumen (`fuente/componentes/modal/modal.guia.md:65`, y el caso real de Coppel.com en
  `fuente/componentes/modal/modal.guia.md:17`). Esta guía lo dice así: una confirmación de una línea con, como mucho, una acción, va
  en Toast; el resultado con su resumen y más de un camino, en Modal `success`.
- 07/12/2026 · **El Toast se queda, solo para confirmar.** Primer no recomienda los avisos temporales y los manda a la página; Carbon
  y Material los usan. El DSDD tiene Toast para confirmar lo que la persona acaba de hacer (`fuente/componentes/toast/toast.guia.md:25`)
  y saca de él lo que hay que leer antes de seguir (`fuente/componentes/toast/toast.guia.md:36`).
- 07/12/2026 · **Un Toast a la vez.** Carbon los apila, el más nuevo arriba. El DSDD los pone en cola
  (`fuente/componentes/toast/toast.guia.md:28`), y no acorta su tiempo si llegan varios, como hacía producción, por WCAG 2.2.1
  (`fuente/componentes/toast/toast.guia.md:112`).
- 07/12/2026 · **Un segundo y diez segundos.** NN/g pone los límites en 0,1, 1 y 10 segundos; Primer, en 1, 3 y 10, con la barra
  determinada desde los 3 «si es posible». El DSDD ya fija el segundo para el Spinner y el Skeleton
  (`fuente/componentes/spinner/spinner.guia.md:31`, `fuente/componentes/skeleton/skeleton.guia.md:29`) y deja la ProgressBar para lo
  que se puede medir (`fuente/componentes/progress-bar/progress-bar.guia.md:28`). No se fija un tercer umbral para la barra: depende de
  si el avance se puede contar, no del tiempo. Los diez segundos solo añaden el aviso de que tarda, con el texto que ya da la Guía de
  escritura (`fuente/paginas/contenido/escritura.md:108`).
- 07/12/2026 · **Sin porcentaje inventado.** NN/g propone animar la barra más despacio al principio y más rápido al final. Se descarta:
  la barra cuenta pasos o unidades reales (`fuente/componentes/progress-bar/progress-bar.guia.md:31`) y es indeterminada mientras no se
  sabe cuánto falta (`fuente/componentes/progress-bar/progress-bar.guia.md:29`). Es lo que se aprendió en la carga de los dos sites del
  DSDD (CDS-T51): el servidor no informa de su avance, así que no se pinta uno.
- 07/12/2026 · **El modal de carga, solo para lo que no se puede interrumpir.** Producción (iOS Base, Modal) lo usa para «mantener al
  usuario atento, sin que haga otras acciones, hasta que el proceso termine»; Primer pide no bloquear. El DSDD lo admite como un Modal sin
  `dismissible` ni acciones con un Spinner dentro (`fuente/componentes/modal/modal.guia.md:136`), y esta guía lo limita a un proceso que
  no se puede cortar, como un pago. El resto de las esperas no bloquea la pantalla.
- 07/12/2026 · **Si falla la carga de una pantalla, EmptyState; si falla una parte, Alert.** Mensajes de error pone el estado vacío al
  cargar una pantalla (`fuente/paginas/contenido/mensajes-de-error.md:30`), y el Skeleton, un Alert cuando falla su carga
  (`fuente/componentes/skeleton/skeleton.guia.md:41`). No se contradicen: depende de si lo que falla es todo lo que hay en ese sitio.
  Primer: un mensaje que diga qué falló y un botón para reintentar.
- 07/12/2026 · **La confirmación, solo si la pantalla no la enseña ya.** Primer pide usar los mensajes de éxito con moderación, y no
  ponerlos cuando la vista ya enseña el resultado. Encaja con la Guía de escritura, que pide que la confirmación diga qué pasó
  (`fuente/paginas/contenido/escritura.md:105`): si ya se ve, no hay nada que decir.
