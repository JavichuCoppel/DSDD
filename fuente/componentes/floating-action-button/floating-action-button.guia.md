# FloatingActionButton

## Definición

> **Borrador.** Propuesta de /dsdd del 12/12/2026 (CDS-T97), pendiente de revisar por Diseño y Desarrollo. Solo en Android. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de Android.

El FloatingActionButton, el botón de acción flotante, lleva la acción principal de una pantalla de la app en un botón que flota abajo, por encima del contenido que se desplaza: la persona lo tiene a mano en cualquier punto de la lista, sin volver arriba ni bajar hasta el final. Es un cuadrado de esquinas redondeadas con el relleno de marca, la sombra de lo que flota y un icono; el extendido lleva además una etiqueta.

No es un IconButton: el IconButton es una acción dentro del contenido, y el `elevated`, una acción secundaria sobre una imagen. Tampoco es un Button `primary`, que confirma un formulario o un paso al final del contenido, ni una StickyActionBar, que es una barra fija de todo el ancho para confirmar lo que se acaba de leer.

```ejemplo
standard: Agregar
extended: Agregar dirección
```

## Casos de uso

Dos acciones de Coppel lo justifican: **abrir la ayuda o el chat con un asesor**, desde una pantalla en la que la persona puede atascarse (el seguimiento de un pedido, una compra a crédito), y **crear algo nuevo** en una pantalla que es una lista de eso mismo (una dirección en «Mis direcciones», una tarjeta en «Mis tarjetas», una lista en «Mis listas»). En las dos, la acción es la misma en cualquier punto de la lista y no confirma nada de lo que se ve. Hay uno por pantalla, como mucho, y no hay otra acción principal fija.

## Cuándo usarlo

```ejemplo
standard: Agregar
extended: Agregar dirección
extended: Chatear con un asesor
standard: Ayuda
```

- Para la acción principal de una pantalla de la app que la persona puede querer desde cualquier punto de la lista: abrir la ayuda o el chat con un asesor, o crear algo nuevo (una dirección, una tarjeta, una lista).
- `data.label` con lo que hace el botón, aunque no se vea: es su nombre accesible y, en el extendido, su etiqueta.
- Un icono de la librería del DSDD que diga la acción: `add` para crear, `chat` para el chat con un asesor y `help` para el centro de ayuda.
- Uno por pantalla, abajo a la derecha, a `floating-action-button.edge-offset` del borde de la pantalla y, si la pantalla tiene BottomNav, encima de él.
- `config.extended` cuando el icono solo no basta para entender la acción, como «Agregar dirección».
- `state.collapsed` para plegar el extendido a su icono mientras la persona baja por la lista, y desplegarlo al subir; el nombre no cambia.
- El contenido que se desplaza deja abajo un margen del alto del botón más dos veces `floating-action-button.edge-offset`, para que el botón no tape el último elemento ni lo que tiene el foco.

## Cuándo no usarlo

- En web ni en iOS: en web la acción principal va en el contenido y en iOS, en la barra superior o en la barra de herramientas.
- Dos en la misma pantalla, ni junto a una StickyActionBar: los dos son la acción principal fija de la pantalla.
- Para confirmar un formulario o un paso (pagar, solicitar un préstamo, guardar): eso es un Button `primary` al final del contenido o una StickyActionBar.
- Para una acción sobre una imagen o dentro de una tarjeta: eso es un IconButton `elevated`, dentro de su contenido.
- Para una acción de menos peso que la principal de la pantalla, ni para borrar o cerrar: esas van en el contenido o en el TopBar.
- El botón de ayuda en una pantalla con HelpCard: la ayuda ya se ve sin pedirla. Y el botón de ayuda no abre una hoja con la HelpCard: abre el chat o el centro de ayuda.
- Deshabilitado: si la acción no está disponible en esa pantalla, el botón no se pinta.
- Encima de un Toast: el Toast sale por encima del botón.

## Variantes y jerarquías

No tiene variantes de color ni de jerarquía: siempre es la acción principal de la pantalla, con el relleno de marca. Tiene dos formas, que elige `config.extended`:

```ejemplo
standard: Agregar
extended: Agregar dirección
```

| Forma | Qué lleva | Cuándo |
|---|---|---|
| Solo icono (`config.extended` en `false`) | El icono, centrado en un cuadrado de `floating-action-button.height` de lado | Cuando el icono basta: el más de crear en una lista que ya dice qué se crea, el globo del chat |
| Extendido (`config.extended` en `true`) | El icono y la etiqueta, en un botón del mismo alto y más ancho | Cuando hace falta la palabra: «Agregar dirección», «Chatear con un asesor». Se pliega a su icono con `state.collapsed` |

## Anatomía

```ejemplo
extended: Agregar dirección
```

1. **Contenedor** (`container`): el botón que se pulsa, de `floating-action-button.height` de alto, con las esquinas `floating-action-button.radius`, el relleno `floating-action-button.bg` y la sombra `floating-action-button.shadow`. Solo icono, es un cuadrado; extendido, mide lo que su contenido, con `floating-action-button.padding-start` delante del icono y `floating-action-button.padding-end` detrás de la etiqueta.
2. **Icono** (`icon`): `data.icon`, de `floating-action-button.icon-size`, en `floating-action-button.icon`. Centrado en el botón de solo icono; en el extendido, delante de la etiqueta.
3. **Etiqueta** (`label`): `data.label`, solo con `config.extended` y sin plegar, a `floating-action-button.gap` del icono, en `floating-action-button.text`, con la letra de las etiquetas de botón (`floating-action-button.font-size`, `floating-action-button.font-weight`). Una línea, sin cortar.

**Otros tokens del componente.** Medidas: `floating-action-button.edge-offset`, `floating-action-button.focus-ring-width`, `floating-action-button.focus-ring-offset`. Letra: `floating-action-button.font-family`, `floating-action-button.line-height`. Color: `floating-action-button.border`, `floating-action-button.focus-ring`. Movimiento: `floating-action-button.transition-duration`, `floating-action-button.transition-easing`. Qué pinta cada uno lo dice su descripción en `floating-action-button.tokens.json`.

### Posición y desplazamiento

- **Abajo a la derecha**, a `floating-action-button.edge-offset` del borde derecho y del de abajo. Con BottomNav, a esa misma distancia por encima de él; nunca encima de la barra ni tapándola.
- **Por encima del contenido que se desplaza**, y quieto mientras se desplaza. El contenido deja abajo un margen del alto del botón más dos veces `floating-action-button.edge-offset`: así el último elemento de la lista se puede leer y pulsar entero, y nada que reciba el foco queda debajo del botón (WCAG 2.4.11).
- **El extendido se pliega** a su icono (`state.collapsed`) cuando la persona baja por la lista y se despliega al subir o al volver arriba, con `floating-action-button.transition-duration`. Con la animación reducida del sistema, cambia sin animar. Plegado conserva su nombre.
- **Con el teclado abierto**, el botón se queda detrás del teclado, como la StickyActionBar: no sube con él.

### Convivencia con otros componentes

- **Uno por pantalla**, y nunca junto a una StickyActionBar: los dos son la acción principal fija, y dos fijas no dicen cuál es la principal.
- **Encima del BottomNav**, a `floating-action-button.edge-offset`.
- **El Toast sale encima del botón**, a `toast.edge-offset` de él (lo dice el documento de Android del Toast), y no lo tapa.
- **Con una HelpCard en la pantalla**, no hay botón de ayuda: la HelpCard ya se ve sin pedirla (`help-card.pattern.json`). El botón de ayuda abre el chat o el centro de ayuda, nunca una hoja con la HelpCard dentro.
- **Con un BottomSheet o un Modal abiertos**, el botón queda debajo de su velo, como el resto de la pantalla.

## Estados

```ejemplo
standard: Agregar
standard hover: Agregar
standard press: Agregar
standard focus: Agregar
```

| Estado | Qué pasa |
|---|---|
| Default | En reposo: `floating-action-button.bg.default`, con el icono y la etiqueta encima. |
| Hover | Con ratón o trackpad (tablets, Chromebook): `floating-action-button.bg.hover`. |
| Pulsado | Mientras se pulsa: `floating-action-button.bg.active`. El color de pulsado sustituye a la onda de Material. |
| Foco | Con teclado físico o D-pad: el anillo `floating-action-button.focus-ring`, de `floating-action-button.focus-ring-width` y separado `floating-action-button.focus-ring-offset`, por fuera del botón. |
| Plegado | Solo el extendido, con `state.collapsed`: se ve como el de solo icono y conserva su nombre. Responde igual al cursor, al pulsar y al foco. |

No hay deshabilitado ni cargando: si la acción no se puede hacer en esa pantalla, el botón no se pinta, y la acción abre otra pantalla o una hoja, que es la que espera lo que tarde.

## Accesibilidad

- **Rol y nombre:** es un botón, y su nombre es `data.label`, que es requerido. En el botón de solo icono no se pinta: cada plataforma lo pasa a su etiqueta accesible (WCAG 4.1.2). En el extendido es la etiqueta que se ve, así que lo que se lee es lo que se ve (WCAG 2.5.3).
- **Plegado conserva el nombre:** al plegarse desaparece la etiqueta, no el nombre accesible. TalkBack lo sigue anunciando como «Agregar dirección, botón».
- **Foco no tapado (WCAG 2.4.11):** el contenido termina encima del botón, con su margen inferior, así que nada que reciba el foco queda debajo de él, ni con el teclado físico ni con el lector de pantalla.
- **Área táctil:** su lado ya es mayor que la mínima de Android; su valor está en la implementación de Android.
- **Contraste**, medido con la fórmula de WCAG 2.2 desde los semánticos de la fuente, en reposo, con el cursor y pulsado:

| Pareja | Coppel Light | Coppel Dark |
|---|---|---|
| Relleno contra la superficie de debajo, la peor de las cuatro (WCAG 1.4.11, 3:1) | 4,24 · 6,26 · 8,35 | 4,31 · 6,40 · 9,07 |
| Icono (`icon.inverse`) sobre el relleno (3:1) | 7,01 · 10,37 · 13,82 | 5,28 · 7,85 · 11,12 |
| Etiqueta (`text.body.inverse`) sobre el relleno (4,5:1) | 5,47 · 8,08 · 10,77 | 5,28 · 7,85 · 11,12 |
| Anillo de foco contra la superficie, el peor (3:1) | 4,24 | 4,31 |

- **Sobre una foto**, lo que separa el botón de la imagen es su relleno y su sombra; el contraste con la imagen no se puede medir de antemano.
- Comprobado con `validar.mjs` (la etiqueta y el icono sobre el relleno, y el anillo) y con una sonda aparte para el relleno contra las superficies, con dos controles de cifras ya publicadas. No se ha probado con TalkBack: esta guía no certifica el componente.

## Decisiones

- 12/12/2026 · **Solo en Android** (decisión del responsable del DSDD, CDS-T97). Es el caso 2 de la norma, un componente exclusivo: iOS en `not-applicable`, porque las Human Interface Guidelines no tienen botón flotante y la acción principal va en la barra superior o en la de herramientas; Web en `not-applicable`, porque la acción principal va en el contenido (`fuente/patterns/form/form.guia.md:33`) y una acción fija en el navegador tapa lo que tiene el foco (`fuente/patterns/sticky-action-bar/sticky-action-bar.guia.md:20`). Se construye sin pantalla de producción que lo use: el responsable del DSDD reabrió la regla «no se construye mientras ninguna pantalla lo use» («Construirlo ya»). El inventario sale de Material 3 y de esta decisión.
- 12/12/2026 · **Para la ayuda o el chat y para crear algo nuevo** (decisión del responsable del DSDD, CDS-T97). Son acciones que la persona quiere en cualquier punto de la lista y que no confirman lo que ve. Lo que confirma es un Button `primary` al final o una StickyActionBar.
- 12/12/2026 · **Componente propio, no una variante del IconButton** (decisión de diseño, regla 2 de /dsdd). El IconButton es una acción dentro del contenido: `primary` es la acción principal de una sección cuando cabe en un icono (`fuente/componentes/icon-button/icon-button.guia.md:65`) y `elevated`, una acción secundaria sobre una foto o un carrusel (`fuente/componentes/icon-button/icon-button.guia.md:70`). El FloatingActionButton no pertenece a ningún contenido: flota sobre la pantalla, tiene reglas de posición y de convivencia que el IconButton no tiene, una forma extendida con texto, que un IconButton nunca lleva, y un estado plegado. Material 3 y Compose los separan igual (`FloatingActionButton` frente a `IconButton`). Tampoco es un Button `primary`: también es la acción principal de la pantalla (`fuente/componentes/button/button.guia.md:30`), pero va en el contenido, al final del formulario (`fuente/patterns/form/form.guia.md:33`), y confirma lo que la persona acaba de rellenar o leer; el FloatingActionButton lleva una acción que no confirma nada de lo que se ve.
- 12/12/2026 · **El relleno es `action.secondary.border.*`, no `action.primary.bg.*`.** El botón flota sobre cualquier superficie y lo que lo separa es su relleno: tiene que llegar a 3:1 contra ella (WCAG 1.4.11). `action.primary.bg` da 2,82, 1,94 y 1,31 contra `surface.raised` en Coppel Dark (reposo, cursor y pulsado), porque en Dark oscurece contra un fondo oscuro; `action.secondary.border` es el mismo azul de acción en Coppel Light y en Dark aclara: 4,31 o más en los dos temas y los tres estados. Es la solución del destino elegido del BottomNavItem (`fuente/componentes/bottom-nav/bottom-nav.guia.md:132`) y de la página actual de la Pagination, sin un semántico nuevo. La sombra sola no basta: en Coppel Dark casi no separa una superficie del fondo.
- 12/12/2026 · **No compone el BottomNavItem.** `dsdd-composicion-fuente.mjs` señala que el relleno y el icono del botón coinciden con los del indicador del destino elegido (`bottom-nav-item.selected.indicator`), porque salen de la decisión anterior. Es el mismo rol, un relleno de marca que tiene que verse solo sobre la superficie con su icono encima, no la misma pieza: el botón no es un destino de navegación, no tiene estado elegido y lleva sombra, forma y etiqueta propias.
- 12/12/2026 · **Icono `icon.inverse` y etiqueta `text.body.inverse` sobre el relleno**, como el BottomNavItem: blanco y casi blanco en Coppel Light, azul marino en Dark. Las cifras, en Accesibilidad.
- 12/12/2026 · **Una sola talla, de 56 dp de alto** (`floating-action-button.height`, `spacing.56`). Es la del FAB de Material 3; su FAB pequeño (40) está retirado en Material 3 Expressive y el mediano (80) y el grande (96) son para pantallas grandes, que la app de Coppel no tiene. Ningún semántico `size.*` mide 56: se usa `spacing.56`, como el indicador del BottomNavItem (`bottom-nav-item.indicator-width`). Como el lado pasa del área mínima de Android, el área táctil es el propio botón.
- 12/12/2026 · **Un cuadrado de esquinas redondeadas** (`rounded.lg`), como el FAB de Material 3, y no un círculo. El círculo es el IconButton y la píldora, el Button: la forma propia dice que el botón no es parte del contenido.
- 12/12/2026 · **La sombra `elevation.high`**, la de los elementos que flotan sobre el contenido (`fuente/paginas/fundamentos/elevacion.md:46`), la misma que el Toast. Sin borde: lo separan el relleno y la sombra.
- 12/12/2026 · **El extendido es `config.extended`, y su etiqueta es `data.label`.** El nombre accesible y la etiqueta son el mismo texto, así que no hay un segundo campo que pueda decir otra cosa. Los rellenos (`padding-start`, `gap` y `padding-end`: 16, 12 y 20) son los del FAB extendido de Material 3, y la letra, la de la etiqueta del Button `lg`.
- 12/12/2026 · **Se pliega con `state.collapsed`**, como el FAB extendido de Material 3 al desplazarse, y lo declara quien lo usa, igual que el `expanded` del `ExtendedFloatingActionButton` de Compose: el componente no mira el desplazamiento. Plegado conserva su nombre accesible. Una restricción impide plegar el botón de solo icono.
- 12/12/2026 · **Sin deshabilitado ni cargando.** Material 3 no deshabilita el FAB: si la acción no está disponible, no se pinta. Un botón principal deshabilitado no dice qué falta (es la regla del pattern Form, `fuente/patterns/form/form.guia.md:50`). La acción abre otra pantalla o una hoja, y es ahí donde se espera.
- 12/12/2026 · **Abajo a la derecha y a `floating-action-button.edge-offset`** (16, el margen del FAB en Material 3 y el `toast.edge-offset` del Toast), encima del BottomNav. El Toast sale encima de él: lo dice ya `fuente/componentes/toast/toast.android.md:42`, y esta guía no lo cambia.
- 12/12/2026 · **El contenido deja abajo el margen del botón** (WCAG 2.4.11, foco no tapado). En Compose, el `PaddingValues` del `Scaffold` no descuenta el FAB: el margen lo pone quien usa el componente en la lista.
- 12/12/2026 · **Sin botón de ayuda donde hay HelpCard**, y el botón de ayuda no abre una hoja con ella: la HelpCard va en la pantalla y se ve sin pedirla (`fuente/patterns/help-card/help-card.pattern.json:86` y `:92`).
- 12/12/2026 · **Los iconos, de la librería**: `add`, `chat` y `help`, comprobados en `[DSDD] Icons, Spots & Assets`. La etiqueta admite como mucho 4 palabras, como la del IconButton.
- 12/12/2026 · **No es el «FloatingActionButton» de producción.** Android Retail llama así a una barra fija con una casilla y un botón (página `1299:10670`): es la StickyActionBar (CDS-T89), y su guía se corrige en esta misma propuesta para nombrar este componente.
