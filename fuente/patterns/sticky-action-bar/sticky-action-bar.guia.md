# StickyActionBar

## Definición

La Barra de acción fija lleva la acción principal de una pantalla larga de la app, fija abajo y a todo el ancho, para que siga a mano
mientras la persona lee lo que va a confirmar. Es un pattern: una barra con el fondo de superficie y una línea arriba, con un Button
`primary` y, si la acción lo pide, un Checkbox con el que la persona confirma algo antes de pulsarlo. No tiene tokens propios: cada pieza
se pinta con los suyos. Solo en Android e iOS. Borrador en `beta` hasta revisarlo con desarrollo de cada plataforma.

## Cuándo usarlo

- En una pantalla de la app más alta que la pantalla del teléfono, cuya acción principal se quiere poder pulsar sin bajar hasta el final:
  el resumen de un préstamo antes de solicitarlo, la revisión de un pedido antes de pagar.
- Cuando la acción pide que la persona confirme antes lo que ha revisado («Revisé mis datos y acepto las condiciones del préstamo»):
  la casilla va en la barra, encima del botón, para que las dos se vean juntas.
- En un flujo que ocupa la pantalla entera, sin BottomNav (`fuente/componentes/bottom-nav/bottom-nav.guia.md:60`).

## Cuándo no usarlo

- En web: la acción principal va al final del formulario, alineada con los campos y del ancho de su texto en una pantalla ancha
  (`fuente/patterns/form/form.guia.md:33`). Ver Decisiones.
- En una pantalla que cabe entera: el botón va al final del contenido, como en el pattern Form.
- Para dos acciones o más: la barra lleva una. La salida es la flecha de volver del TopBar; las demás acciones van en el contenido.
- Para una acción que no confirma lo que se ve y que se quiere en cualquier punto de la lista, como abrir el chat o agregar una
  dirección: eso es un FloatingActionButton, solo en Android (`fuente/componentes/floating-action-button/floating-action-button.guia.md`).
  Nunca los dos en la misma pantalla.
- Para un formulario corto o unas opciones que se abren sobre la pantalla: eso es un BottomSheet, con sus acciones dentro.
- Para enseñar un total o un resumen de lo que se paga: va en la pantalla, con el PaymentSummary, encima de la barra.

## Anatomía

De arriba abajo:

1. **La barra**: de todo el ancho de la pantalla y pegada a su borde de abajo, con el fondo `surface.raised`, como el BottomNav
   (`fuente/componentes/bottom-nav/bottom-nav.guia.md:82`). Su relleno es el margen de la pantalla. No es una pieza: es el marco del
   pattern.
2. **La línea de arriba**, un Divider `subtle` horizontal de borde a borde, que la separa del contenido que pasa por debajo.
3. **La casilla**, opcional: un Checkbox `lg`, obligatorio (`config.required`), con su etiqueta y su texto de error. El tamaño `lg` es el
   de la aceptación de términos en móvil (`fuente/componentes/checkbox/checkbox.guia.md:66`).
4. **El botón**: un Button `primary` `lg`, a todo el ancho de la barra.

En Figma, el máster es un conjunto con tres variantes, `context`: `consent`, la casilla y el botón; `consent-error`, lo mismo después de
pulsar sin marcar la casilla, con su error; y `action`, solo el botón. Mide el ancho del dispositivo de cada plataforma. La tabla de
composición, con la configuración de cada pieza, sale del JSON.

### Comportamiento

- **Fija abajo mientras se desplaza el contenido**, y el contenido termina encima de ella: el último elemento de la pantalla nunca queda
  debajo de la barra. En Compose, la barra va en el `bottomBar` del `Scaffold`, que pasa su alto al contenido por el `PaddingValues`; en
  SwiftUI, en `.safeAreaInset(edge: .bottom)`, y en UIKit, en `additionalSafeAreaInsets`.
- **Zona segura**: el fondo llega hasta el borde de abajo, detrás de la barra de navegación del sistema o del indicador de inicio, y la
  casilla y el botón quedan encima, como en el BottomNav (`fuente/componentes/bottom-nav/bottom-nav.android.md:34`,
  `fuente/componentes/bottom-nav/bottom-nav.ios.md:34`).
- **Con el teclado abierto**, la barra se queda en su sitio, detrás del teclado: subirla con él taparía el campo que se está escribiendo.
  Vuelve a verse al cerrarlo. En Compose, sin `imePadding` en la barra; en SwiftUI, la barra lleva `.ignoresSafeArea(.keyboard, edges:
  .bottom)`, porque el contenido de `.safeAreaInset` sube con el teclado si no se le dice.
- **Con el texto grande o en horizontal**, si la barra pasa de un tercio del alto de la pantalla, deja de ser fija y va al final del
  contenido, con el mismo orden.
- **Al pulsar sin marcar la casilla**, la acción no se lanza: la casilla pasa a `state.invalid` con su `data.errorText` y recibe el foco.
  Al marcarla, el error desaparece. El botón nunca se deshabilita (`fuente/patterns/form/form.guia.md:50`).
- **Mientras se envía**, el botón pasa a `state.loading`, como en el pattern Form.

### Contenido

- El botón, en infinitivo con su objeto (`fuente/paginas/contenido/escritura.md:27`): «Solicitar préstamo», «Continuar al pago». Nunca
  «Aceptar» o «Continuar» a secas si la pantalla hace algo que se puede nombrar.
- La etiqueta de la casilla dice qué confirma la persona, en primera persona y en dos líneas como mucho: «Revisé mis datos y acepto las
  condiciones del préstamo». El texto legal completo va en la pantalla, encima, y la etiqueta puede enlazarlo.
- El error, en imperativo y diciendo qué hacer: «Confirma que revisaste tus datos para continuar».
- Ni casillas marcadas de antemano ni letra pequeña (`fuente/paginas/contenido/voz-y-tono.md:45`).

## Accesibilidad

- **Orden de lectura**: la barra es lo último de la pantalla para TalkBack y VoiceOver, aunque se vea fija; primero se lee el contenido
  que la persona va a confirmar, después la casilla y por último el botón.
- **Nada queda tapado**: el contenido termina encima de la barra, así que ningún elemento que reciba el foco queda debajo de ella, ni con
  el teclado físico ni con el lector de pantalla.
- **El error se anuncia** al pulsar el botón sin la casilla: el foco va a la casilla y su texto de error forma parte de su descripción.
- **El texto grande no la convierte en un muro**: por encima de un tercio del alto de la pantalla deja de ser fija.
- Las áreas táctiles son las de la casilla y el botón, que ya cumplen las de cada plataforma; la barra no las cambia ni las junta.

## Decisiones

- 07/12/2026 · **Una barra de todo el ancho, no un panel que flota.** Producción dibuja un panel blanco con esquinas redondeadas y sombra,
  separado de los bordes («FloatingActionButton», Android Retail `1306:4357`, 343 de ancho; iOS Retail `3005:10008`, 328). Un panel que
  flota deja ver el contenido por los lados y por debajo, y no tiene dónde poner la zona segura. La barra fija del DSDD ya existe, el
  BottomNav, y es de todo el ancho, con `surface.raised` y una línea arriba (`fuente/componentes/bottom-nav/bottom-nav.guia.md:82`): la
  barra de acción se pinta igual, como la barra inferior de Material 3 y la barra de herramientas de las HIG.
- 07/12/2026 · **El nombre: StickyActionBar, no FloatingActionButton.** Producción la llama como el botón flotante de Material 3, que es
  otra cosa: un botón redondo en una esquina, que queda para CDS-T97. Este pattern es una barra fija con su acción.
- 07/12/2026 · **El botón no se deshabilita hasta marcar la casilla.** El pattern Form ya lo fija para el botón de enviar
  (`fuente/patterns/form/form.guia.md:50`), y el Checkbox, para aceptar unos términos, pide `config.required` y su `data.errorText`
  (`fuente/componentes/checkbox/checkbox.guia.md:19`). Un botón deshabilitado no dice qué falta.
- 07/12/2026 · **La casilla, opcional; el botón, obligatorio.** Producción solo tiene el caso con casilla. La razón de la barra es que la
  acción siga a mano en una pantalla larga, y eso vale también sin nada que confirmar: «Continuar al pago» tras revisar el pedido.
- 07/12/2026 · **Sin el panel que se pliega.** Los dos másteres de producción llevan oculto un marco `Chevron` con un `chevron-up`, que
  apunta a una barra que se despliega. Un control más dentro de una barra fija tapa más contenido y añade un estado que ninguna pantalla
  enseña: lo que la persona tiene que leer va en la pantalla, no en la barra.
- 07/12/2026 · **Sin Web.** El inventario de producción solo la tiene en las apps (`03 …/Componentes/_por-plataforma.md`, fila
  «FloatingActionButton»: Android Retail e iOS Retail), y la página pendiente aprobada es de Android e iOS (`_paginas-pendientes.json`). En el navegador, una barra fija tapa lo que tiene el foco al recorrer la página con el teclado (WCAG
  2.4.11) y, con el zoom al 400 % (WCAG 1.4.10), se come casi toda la ventana; y en una pantalla ancha la acción va al final del
  formulario, del ancho de su texto (`fuente/patterns/form/form.guia.md:33`). Si un flujo de web móvil la necesita, se reabre.
- 07/12/2026 · **Detrás del teclado, y al final del contenido con el texto grande.** Las dos situaciones en las que una barra fija tapa
  lo que la persona está haciendo: escribir en un campo y leer con el texto ampliado. En las dos, la barra cede el sitio.
- 07/12/2026 · **El texto de ejemplo es inventado.** Producción usa «Los datos son correctos, acepto recibir préstamos» y «Recibir
  préstamo». El texto legal de la casilla depende de cada producto financiero y lo decide Coppel: el ejemplo solo enseña la forma.
- 12/12/2026 · **El botón flotante ya está en el DSDD** (StickyActionBar 0.1.1, CDS-T97): es el FloatingActionButton, solo en Android, para
  abrir la ayuda o el chat y para crear algo nuevo. «Cuándo no usarlo» lo nombra en lugar de decir que no existe, y los dos no van en la
  misma pantalla: los dos son la acción principal fija.
