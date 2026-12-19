# Drawer · Web

**Versión del contrato:** 0.2.0 · **Categoría:** containers · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Muestra los filtros de un listado, lo que se acaba de agregar al carrito o un formulario corto sin salir de la página, en un panel que entra desde el borde derecho, o desde abajo en una pantalla estrecha, y bloquea lo de detrás hasta que se cierra.

> **Borrador.** Propuesta de /dsdd del 25/11/2026 (CDS-T57), pendiente de revisar por Diseño y Desarrollo. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de web.

El Drawer muestra los filtros de un listado, lo que se acaba de agregar al carrito o un formulario corto sin salir de la página. Entra en un panel, con un velo que oscurece y bloquea lo de detrás, y se cierra con cerrar, con Escape o pulsando el velo. Cambia de forma solo, por el ancho de la pantalla: en una pantalla ancha es un panel lateral que entra desde el borde derecho y ocupa todo el alto; en una estrecha, una hoja que sube desde abajo, como la de las apps. Solo existe en web: en las apps, esta superficie es el BottomSheet.

Si lo que se pide es una decisión que no se puede deshacer, no es un panel: es un Modal. Si el aviso puede convivir con lo que se está haciendo, es un Alert, o un Toast si se va solo. Si es un proceso de varios pasos o un texto largo, es una página.

```ejemplo
side title close actions: Filtrar
bottom title close actions: Filtrar
```

Esta spec se genera desde `componentes/drawer/drawer.contrato.json`, `componentes/drawer/drawer.guia.md`, `componentes/drawer/drawer.web.md`, `tokens/componentes/drawer.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

Los dos casos de Coppel.com: **filtrar el listado de productos** (precio, marca, color, talla), con «Ver resultados» al pie, y el **carrito rápido** que se abre al agregar un producto, con su resumen, «Ir al carrito» y «Seguir comprando». También sirve para llenar un formulario corto sin perder la página, como los datos de la moto para cotizar un seguro. Dentro de los filtros, una opción con muchos valores, como «Marca», se despliega en un Accordion del contenido, sin salir del panel. Nunca hay dos paneles a la vez: si una elección lleva a otra, la segunda sustituye a la primera o va dentro, en el contenido.

### Cuándo usarlo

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

### Cuándo no usarlo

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

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `scrim` | container | Siempre | Sí | La capa que cubre la página detrás del panel, oscurece lo de detrás y lo bloquea. Con config.dismissible, pulsarla cierra el panel. |
| `container` | container | Siempre | No | El panel, con su fondo, su borde, su sombra y el radio en las dos esquinas que no tocan el borde de la pantalla. Cambia de forma solo, por el ancho de la pantalla: desde el punto de corte md es un panel lateral pegado al borde derecho y a todo el alto; por debajo, una hoja inferior a todo el ancho, con el alto de su contenido hasta dejar libre la parte de arriba. En las dos formas, cuando el contenido no cabe, solo se desplaza el contenido. |
| `handle` | indicator | Con `config.dismissible` | No | La barra corta centrada arriba de la hoja inferior: dice que se arrastra hacia abajo para cerrarla. No se pulsa, y en el panel lateral no se pinta. |
| `title` | text | Con `data.title` | No | El título: dice de qué trata el panel y es su nombre accesible. |
| `close` | control | Con `config.dismissible` | Sí | Es un IconButton tertiary-neutral md con el icono close, a la derecha del título: cierra el panel. |
| `content` | slot | Opcional | No | Lo que pone quien usa el componente debajo de la cabecera: los filtros de un listado, el resumen de un producto agregado, un formulario corto. Es lo único que se desplaza si no cabe. |
| `actions` | slot | Opcional | No | Los Button de la decisión, al pie y siempre a la vista aunque el contenido se desplace: uno o dos, como mucho tres, con un solo primary. Apilados, a todo el ancho y con el primary arriba, en las dos formas. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, plp-filters-drawer).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `title` | string | — | — | No | `title` | — | Título del panel: de qué trata o qué se hace en él («Filtrar», «Agregado al carrito»). Es su nombre accesible. Como mucho, 6 palabras. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `open` | boolean | `false` | `onClose` | `close` | Si el panel está en pantalla. Lo abre quien usa el componente; la persona lo cierra con cerrar, con Escape, pulsando el velo o, en la hoja inferior, arrastrándola hacia abajo: pasa a false y se emite onClose. Su valor lo guarda quien usa el componente. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `dismissible` | boolean | — | `true` | No | `close` | — | Se puede cerrar sin usar una acción: pinta cerrar y, en la hoja inferior, el asa; Escape, pulsar el velo y arrastrar la hoja hacia abajo lo cierran. Sin él, solo se sale con una de las acciones. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `close` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `dialog` · teclado: `dismiss` · `navigate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | — | — | Nombre accesible cuando el panel no tiene data.title. Con título, el nombre es el título. |
| `closeLabel` | string | — | `Cerrar` | No | `close` | — | Nombre accesible del botón de cerrar, que solo lleva icono. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onClose` | event · lleva `none` | — | — | No | — | — | Se emite cuando la persona cierra el panel sin usar una acción: cerrar, Escape, el velo o el arrastre de la hoja inferior. Es el aviso de cambio de bindings.open. Las acciones avisan con su propio onPress. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `bindings.open` = `true` | al menos una de `data.title`, `accessibility.label` | error | Un panel abierto necesita nombre accesible: data.title o, si no tiene título, accessibility.label. |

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

## Estados

| Estado | Qué pasa |
|---|---|
| Abierto | `bindings.open` en `true`: el velo aparece y el panel entra desde su borde (el derecho en el lateral, el de abajo en la hoja) con `drawer.transition-duration` y `drawer.transition-easing-enter`. El foco pasa dentro y lo de detrás deja de responder. |
| Arrastrando | Solo en la hoja inferior y con `config.dismissible`: la hoja sigue al dedo hacia abajo. Si se suelta pasada la mitad de su alto, o con un gesto rápido, se cierra; si no, vuelve a su sitio. Hacia arriba no crece. El panel lateral no se arrastra. |
| Cerrado | La persona cierra sin usar una acción (cerrar, Escape, el velo o el arrastre): se emite `onClose`, `bindings.open` pasa a `false` y el panel sale hacia su borde con `drawer.transition-easing-exit`. El foco vuelve al elemento que lo abrió. Una acción también lo cierra, y avisa con su propio `onPress`. |
| Hover, pulsado y foco | Solo en cerrar y en los Button de las acciones, con los suyos: los de un IconButton `tertiary-neutral` y los de cada Button. |
| Sin `dismissible` | No hay asa ni cerrar, y ni Escape, ni el velo, ni el arrastre lo cierran: solo se sale con una acción. |

Si la pantalla cambia de ancho con el panel abierto (al girar la tableta o al redimensionar la ventana), cambia de forma sin cerrarse y sin perder lo que había dentro. Con movimiento reducido del sistema, el panel aparece y desaparece sin desplazarse.

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `drawer.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo del panel. |
| `drawer.border.default` | color | `border.default` | #8C8C8C | #8C8C8C | Borde del panel. En Coppel Dark es lo que lo separa del velo: el panel no llega a 3:1 contra el fondo velado y el borde sí. |
| `drawer.title.text.default` | color | `text.heading.default` | #081754 | #E3E3E3 | Color del título. |
| `drawer.title.typography` | typography | `typography.subheader.1` | Sharp Sans Disp No2 · 20px / 1.3 · 600 | Sharp Sans Disp No2 · 20px / 1.3 · 600 | Estilo del título: subheader 1, el del Modal y el BottomSheet. |
| `drawer.handle.bg.default` | color | `border.default` | #8C8C8C | #8C8C8C | Color del asa. |
| `drawer.handle.width` | dimension | `spacing.32` | 32px | 32px | Ancho del asa. |
| `drawer.handle.height` | dimension | `spacing.4` | 4px | 4px | Alto del asa. |
| `drawer.handle.radius` | dimension | `rounded.full` | 999px | 999px | Radio del asa: extremos redondos. |
| `drawer.scrim.bg.default` | color | `surface.overlay` | #000000 · 50 % | #000000 · 50 % | Color del velo. |
| `drawer.scrim.layer` | number | `layer.overlay` | 1300 | 1300 | Orden de apilado del velo. |
| `drawer.width` | dimension | `size.dialog.lg` | 640px | 640px | Ancho del panel lateral, y ancho máximo de la hoja inferior: con el teléfono en horizontal queda centrada. |
| `drawer.margin` | dimension | `spacing.56` | 56px | 56px | Lo que queda libre de pantalla al otro lado del panel: a la izquierda del lateral y encima de la hoja inferior cuando el contenido la llena. Lo de detrás se sigue viendo y el velo se puede pulsar. |
| `drawer.side.padding` | dimension | `spacing.24` | 24px | 24px | Relleno del panel lateral, en los cuatro lados, como el del Modal. |
| `drawer.bottom.padding-top` | dimension | `spacing.8` | 8px | 8px | Relleno de arriba, encima del asa. |
| `drawer.bottom.padding-top-without-handle` | dimension | `spacing.24` | 24px | 24px | Relleno de arriba cuando la hoja no lleva asa: el mismo que abajo. |
| `drawer.bottom.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | Relleno a izquierda y derecha. |
| `drawer.bottom.padding-bottom` | dimension | `spacing.24` | 24px | 24px | Relleno de abajo. |
| `drawer.handle-gap` | dimension | `spacing.8` | 8px | 8px | Separación entre el asa y la cabecera, en la hoja inferior. |
| `drawer.gap` | dimension | `spacing.16` | 16px | 16px | Separación entre la cabecera, el contenido y las acciones. |
| `drawer.header-gap` | dimension | `spacing.12` | 12px | 12px | Separación entre el título y cerrar. |
| `drawer.actions-gap` | dimension | `spacing.12` | 12px | 12px | Separación entre los Button de las acciones, como en el Modal y el BottomSheet. |
| `drawer.radius` | dimension | `rounded.lg` | 16px | 16px | Radio de las dos esquinas que no tocan el borde de la pantalla: las de la izquierda en el panel lateral y las de arriba en la hoja inferior. Las otras dos van a escuadra. |
| `drawer.border-width` | dimension | `border-width.1` | 1px | 1px | Grosor del borde del panel. |
| `drawer.shadow` | shadow | `elevation.overlay` | 0px 16px 32px 0px #000000 · 30 % | 0px 16px 32px 0px #000000 · 30 % | Sombra del panel sobre el velo. |
| `drawer.layer` | number | `layer.modal` | 1400 | 1400 | Orden de apilado del panel, encima del velo. |
| `drawer.transition-duration` | duration | `motion.duration.slow` | 300ms | 300ms | Duración de la entrada y la salida: el panel recorre más pantalla que la caja del Modal, como la hoja del BottomSheet. |
| `drawer.transition-easing-enter` | cubicBezier | `motion.easing.enter` | cubic-bezier(0, 0, 0.58, 1) | cubic-bezier(0, 0, 0.58, 1) | Curva de entrada. |
| `drawer.transition-easing-exit` | cubicBezier | `motion.easing.exit` | cubic-bezier(0.42, 0, 1, 1) | cubic-bezier(0.42, 0, 1, 1) | Curva de salida. |

## Contenido

Guía de voz: contenido/escritura. Límites: `title`, como mucho 6 palabras.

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

### En Web

- **Nivel WCAG:** AA · **Rol:** `dialog`

**Interacción con teclado**

- Tab y Shift+Tab recorren solo lo que hay dentro y dan la vuelta.
- Escape cierra si `config.dismissible` está activo.
- Enter o Espacio activan el botón con el foco.

**Lector de pantalla**

- `aria-modal="true"`: lo de detrás queda fuera del árbol de accesibilidad (Ark lo hace con `aria-hidden` en el resto de la página).
- El nombre es `Drawer.Title` (`aria-labelledby`), que es un encabezado de nivel 2. Sin título, `aria-label`.
- Al abrir, el foco va al título (`tabIndex={-1}`); al cerrar, vuelve al botón que lo abrió.
- El asa lleva `aria-hidden="true"`: no es un control.

**Atributos ARIA**

- `role="dialog"`, `aria-modal` y `aria-labelledby`.
- `aria-label` en cerrar.

## Reglas: siempre y nunca

### Siempre

- Para filtrar un listado, confirmar lo que se acaba de agregar al carrito o llenar un formulario corto sin salir de la página.
- data.title con lo que se hace en el panel, en palabras de quien lo lee.
- Si lo abre un botón para hacer una tarea, data.title la nombra con el verbo y el objeto de ese botón: «Agregar dirección» abre «Agregar dirección».
- Un solo Button primary en las acciones, con el verbo de lo que pasa («Ver 24 resultados», «Ir al carrito»).
- dismissible salvo que haya que elegir una de las acciones para seguir.
- Devolver el foco al elemento que lo abrió al cerrarse.

### Nunca

- Para confirmar algo que no se puede deshacer, como vaciar el carrito: eso es un Modal con accessibility.urgent.
- Para un aviso que no detiene a quien lo lee: eso es un Alert, o un Toast si se va solo.
- Un panel encima de otro panel, o encima de un Modal.
- Un proceso de varios pasos o con navegación propia: eso es una página.
- Para leer un texto largo: eso es una página.
- Acciones que no dicen qué hacen, como «Aceptar» a secas.
- Cerrarlo solo, sin que la persona lo pida.
- Sin dismissible y sin acciones: no habría forma de salir.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.3.0 | 19/12/2026 | DsDrawer de @coppel/dsdd/componentes, sobre el Drawer de Chakra UI v3 (el Dialog de Ark; Root, Backdrop, Positioner, Content, Title y CloseTrigger) con una receta propia del DS, DsIconButton para cerrar y los DsButton de quien lo usa en las acciones |

#### Cómo se llama cada parte del contrato

| Contrato | `DsDrawer` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en el panel (`Drawer.Content`) |
| `data.title` | `title`, en `Drawer.Title` (un `h2`): es el nombre accesible (`aria-labelledby`) |
| `bindings.open` | `open` (controlado) o `defaultOpen` (no controlado, `false` por defecto). Con `open`, Escape, cerrar, el velo y el arrastre emiten `onClose` y el panel sigue abierto mientras `open` sea `true` |
| `config.dismissible` | `dismissible`: pinta cerrar y el asa, pasa `closeOnEscape` y `closeOnInteractOutside` al `Drawer.Root` y deja arrastrar la hoja |
| `accessibility.label` | `aria-label`, en el panel, solo si no hay `title` |
| `accessibility.closeLabel` | `closeLabel`, el `aria-label` de cerrar («Cerrar» por defecto) |
| `events.onClose` | `onClose()`, cuando la persona lo cierra sin una acción: cerrar, Escape, el velo o el arrastre. Resuelto: es el `onOpenChange` de Ark con `open: false`, más el arrastre, que lo emite `DsDrawer` |

El contenido (`content`) son los hijos de `DsDrawer` y las acciones (`actions`), la prop `actions`: los `DsButton` `lg` que pone quien lo usa, que lo cierran con su propio `onClick`.

#### Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `defaultOpen` | `boolean` | `false` | `bindings.open` sin controlar. |
| `actions` | `ReactNode` | — | Los `DsButton` de la decisión, al pie y siempre a la vista; el `primary`, el primero. |
| `initialFocusEl` | `() => HTMLElement` | El título | Elige adónde va el foco al abrir. Sin título, va al primer control del contenido o de las acciones. En las apps lo decide el lector de pantalla. |
| `finalFocusEl` | `() => HTMLElement` | El que lo abrió | Adónde vuelve el foco si el que lo abrió ya no existe. |
| `preventScroll` | `boolean` | `true` | La página de detrás no se desplaza mientras el panel está abierto. |

#### Variantes

No tiene. La forma sale del ancho de la ventana, con el punto de corte `breakpoint.md` de la rejilla:

| Ancho de la ventana | Forma | `DsDrawer` |
|---|---|---|
| Desde `breakpoint.md` | Panel lateral pegado al borde del final (el derecho, de izquierda a derecha), a todo el alto | La receta, con el `md` del tema |
| Por debajo de `breakpoint.md` | Hoja inferior, a todo el ancho hasta `drawer.width` y centrada | La receta, sin punto de corte |

Resuelto: el `placement` de Chakra no se usa. El sistema parte de `defaultBaseConfig`, sin la receta del Drawer de Chakra, así que las dos formas las pone la receta del DS con media queries en `breakpoint.md` (el `md` del tema de Chakra sale de ese token). No hay `useBreakpointValue` ni punto de corte en JavaScript. Al cruzar el punto de corte con el panel abierto, cambia de forma sin cerrarse y sin volver a montar el contenido: es el mismo nodo con otro estilo.

#### Área táctil y texto

- Cerrar es un `DsIconButton` `tertiary-neutral` `md`: su área de pulsación, 40 × 40 px, supera los 24 de WCAG 2.5.8. No lleva el Tooltip del IconButton.
- Los Button de las acciones tienen su propia área, la del Button `lg`.
- El velo responde en toda su superficie, fuera del panel.
- El asa no se pulsa: el arrastre empieza en toda la zona del asa y la cabecera de la hoja inferior, no solo en la barra, y no en cerrar.
- El texto crece con el tamaño de letra del navegador; el panel crece en alto hasta su tope y solo el cuerpo se desplaza.

#### Reglas de la plataforma

- Los colores, el radio y la sombra salen de la receta del DS, que lee los tokens `drawer.*`; nunca un valor suelto. Cerrar y las acciones son `DsIconButton` y `DsButton` (regla 31): sin tokens propios.
- La capa va en un `Portal` cuyo contenedor está junto al componente, no al final de `body`: así hereda la clase `dark` del tema. Es `position: fixed`; `Drawer.Backdrop` lleva `drawer.scrim.bg` y el `z-index` de `drawer.scrim.layer`, y `Drawer.Positioner`, el de `drawer.layer`. Un antepasado con `transform`, `filter` o `contain` encerraría la capa en su caja: el Drawer no se pone dentro de uno.
- **Panel lateral** (desde `breakpoint.md`): el panel mide `drawer.width` de ancho, con un máximo del ancho de la ventana menos `drawer.margin`, y todo el alto de la ventana (`100dvh`). Lleva `drawer.radius` en las esquinas del inicio (`border-start-start-radius` y `border-end-start-radius`) y `drawer.side.padding`.
- **Hoja inferior** (por debajo de `breakpoint.md`): el panel ocupa el ancho de la ventana hasta `drawer.width`, centrado; su alto es el del contenido, con un máximo del alto de la ventana menos `drawer.margin`. Lleva `drawer.radius` en las esquinas de arriba, `drawer.bottom.padding-top` (sin `config.dismissible` no hay asa y es `drawer.bottom.padding-top-without-handle`), `drawer.bottom.padding-horizontal` y `drawer.bottom.padding-bottom`, más `env(safe-area-inset-bottom)` en un teléfono con barra de inicio.
- El asa y la cabecera no se desplazan, ni las acciones; solo el cuerpo (`overflow-y: auto`).
- Las acciones van al pie, en columna, a todo el ancho y con el `primary` (el primero) arriba, en las dos formas.
- El panel lleva el borde `drawer.border` de `drawer.border-width`: en Coppel Dark es lo que separa el panel del velo.
- La entrada y la salida desplazan el panel desde su borde, con `drawer.transition-duration` y las curvas `drawer.transition-easing-enter` y `drawer.transition-easing-exit`, y el velo funde. Sin keyframes propios: transiciones que también llevan `display` y arrancan de `@starting-style`. Con `prefers-reduced-motion`, solo aparece y desaparece, sin desplazarse.
- El arrastre de la hoja inferior, con `config.dismissible`: resuelto, Chakra v3 no lo trae y lo pone `DsDrawer` con eventos de puntero sobre el asa y la cabecera. La hoja sigue al puntero hacia abajo, sin transición; hacia arriba no crece. Al soltar, pasada la mitad del alto, o con un gesto rápido (más de medio píxel por milisegundo en el último tramo; no hay token de movimiento para esto), cierra; si no, vuelve a su sitio. Solo arrastra si el asa se ve: en el panel lateral no se pinta y no se arrastra.
- Con colores forzados del sistema (`forced-colors`), la sombra desaparece y el borde lo pinta el sistema.

## Ejemplos de uso

#### Uso

```
import { useState } from 'react'
import { DsDrawer, DsButton } from '@coppel/dsdd/componentes'

const [abierto, setAbierto] = useState(false)

<DsButton variant="secondary" onClick={() => setAbierto(true)}>Filtrar</DsButton>
<DsDrawer
  open={abierto}
  onClose={() => setAbierto(false)}
  title="Filtrar"
  data-testid="plp-filters-drawer"
  actions={<>
    <DsButton variant="primary" size="lg" onClick={aplicar}>Ver 24 resultados</DsButton>
    <DsButton variant="secondary" size="lg" onClick={limpiar}>Limpiar filtros</DsButton>
  </>}
>
  <Filtros />
</DsDrawer>
```

#### Sin controlar

Abierto al cargar y cerrado por la propia persona: `DsDrawer` guarda el valor y avisa con `onClose`.

```
import { DsDrawer, DsButton } from '@coppel/dsdd/componentes'

<DsDrawer
  defaultOpen
  title="Agregado al carrito"
  onClose={registrarCierre}
  data-testid="pdp-added-drawer"
  actions={<DsButton variant="primary" size="lg" onClick={irAlCarrito}>Ir al carrito</DsButton>}
>
  <ResumenProducto />
</DsDrawer>
```

## Traducción a Figma

Component set `Drawer`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `open` | variante | `false` · `true` | `bindings.open` |
| `showTitle` | booleano | — | `data.title`: enseña `title` |
| `title` | texto | — | `data.title` |
| `dismissible` | booleano | — | `config.dismissible`: enseña `close` |

**No se deduce del contrato** (lo dice el máster):

- la ranura `content`: propiedad de slot `content`, con su interruptor `showContent`, o hueco fijo del máster
- la ranura `actions`: propiedad de slot `actions`, con su interruptor `showActions`, o hueco fijo del máster

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `drawer`: 26 variables, una por token de «Tokens autorizados» salvo los 2 que son sombra o tipografía compuesta, que en Figma son estilos de Foundations. Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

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

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 25/11/2026 | Beta | Primera versión, desde el Drawer de Web (versiones 1.0, 2.0 y 3.0 de producción) |
| 0.2.0 | 16/12/2026 | Beta | La hoja inferior sin asa, con `drawer.bottom.padding-top-without-handle` arriba (CDS-T76) |
| 0.3.0 | 19/12/2026 | Beta | El componente React del paquete, `DsDrawer` de `@coppel/dsdd/componentes` (CDS-T116 F5): sobre el Drawer de Chakra UI v3, las dos formas con media queries en `breakpoint.md`, el arrastre de la hoja inferior propio, cerrar es un `DsIconButton` y `open` controlado y no controlado |

## Contrato completo · JSON

Contenido íntegro de `componentes/drawer/drawer.contrato.json`, con SHA-1 `34a62de2e296f23a10724a155085c4981d47ff91`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.1.0",
  "id": "drawer",
  "name": "Drawer",
  "version": "0.2.0",
  "category": "containers",
  "description": "Muestra los filtros de un listado, lo que se acaba de agregar al carrito o un formulario corto sin salir de la página, en un panel que entra desde el borde derecho, o desde abajo en una pantalla estrecha, y bloquea lo de detrás hasta que se cierra.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "not-applicable",
    "ios": "not-applicable"
  },
  "notApplicable": {
    "android": "En las apps, esta superficie es el BottomSheet.",
    "ios": "En las apps, esta superficie es el BottomSheet."
  },
  "anatomy": [
    {
      "name": "scrim",
      "kind": "container",
      "required": true,
      "interactive": true,
      "description": "La capa que cubre la página detrás del panel, oscurece lo de detrás y lo bloquea. Con config.dismissible, pulsarla cierra el panel."
    },
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "description": "El panel, con su fondo, su borde, su sombra y el radio en las dos esquinas que no tocan el borde de la pantalla. Cambia de forma solo, por el ancho de la pantalla: desde el punto de corte md es un panel lateral pegado al borde derecho y a todo el alto; por debajo, una hoja inferior a todo el ancho, con el alto de su contenido hasta dejar libre la parte de arriba. En las dos formas, cuando el contenido no cabe, solo se desplaza el contenido."
    },
    {
      "name": "handle",
      "kind": "indicator",
      "presentWhen": "config.dismissible",
      "description": "La barra corta centrada arriba de la hoja inferior: dice que se arrastra hacia abajo para cerrarla. No se pulsa, y en el panel lateral no se pinta."
    },
    {
      "name": "title",
      "kind": "text",
      "presentWhen": "data.title",
      "description": "El título: dice de qué trata el panel y es su nombre accesible."
    },
    {
      "name": "close",
      "kind": "control",
      "interactive": true,
      "presentWhen": "config.dismissible",
      "description": "Es un IconButton tertiary-neutral md con el icono close, a la derecha del título: cierra el panel."
    },
    {
      "name": "content",
      "kind": "slot",
      "description": "Lo que pone quien usa el componente debajo de la cabecera: los filtros de un listado, el resumen de un producto agregado, un formulario corto. Es lo único que se desplaza si no cabe."
    },
    {
      "name": "actions",
      "kind": "slot",
      "description": "Los Button de la decisión, al pie y siempre a la vista aunque el contenido se desplace: uno o dos, como mucho tres, con un solo primary. Apilados, a todo el ancho y con el primary arriba, en las dos formas."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, plp-filters-drawer)."
  },
  "data": [
    {
      "name": "title",
      "type": "string",
      "description": "Título del panel: de qué trata o qué se hace en él («Filtrar», «Agregado al carrito»). Es su nombre accesible.",
      "part": "title",
      "maxWords": 6
    }
  ],
  "bindings": [
    {
      "name": "open",
      "type": "boolean",
      "default": false,
      "changeEvent": "onClose",
      "part": "close",
      "description": "Si el panel está en pantalla. Lo abre quien usa el componente; la persona lo cierra con cerrar, con Escape, pulsando el velo o, en la hoja inferior, arrastrándola hacia abajo: pasa a false y se emite onClose. Su valor lo guarda quien usa el componente."
    }
  ],
  "config": [
    {
      "name": "dismissible",
      "type": "boolean",
      "default": true,
      "description": "Se puede cerrar sin usar una acción: pinta cerrar y, en la hoja inferior, el asa; Escape, pulsar el velo y arrastrar la hoja hacia abajo lo cierran. Sin él, solo se sale con una de las acciones.",
      "part": "close"
    }
  ],
  "state": [],
  "interactions": {
    "close": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "dialog",
    "keyboard": [
      "dismiss",
      "navigate"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "description": "Nombre accesible cuando el panel no tiene data.title. Con título, el nombre es el título."
      },
      {
        "name": "closeLabel",
        "type": "string",
        "default": "Cerrar",
        "description": "Nombre accesible del botón de cerrar, que solo lleva icono.",
        "part": "close"
      }
    ]
  },
  "events": [
    {
      "name": "onClose",
      "type": "event",
      "payload": "none",
      "description": "Se emite cuando la persona cierra el panel sin usar una acción: cerrar, Escape, el velo o el arrastre de la hoja inferior. Es el aviso de cambio de bindings.open. Las acciones avisan con su propio onPress."
    }
  ],
  "constraints": [
    {
      "when": {
        "bindings.open": true
      },
      "require": {
        "anyOf": [
          "data.title",
          "accessibility.label"
        ]
      },
      "severity": "error",
      "message": "Un panel abierto necesita nombre accesible: data.title o, si no tiene título, accessibility.label."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para filtrar un listado, confirmar lo que se acaba de agregar al carrito o llenar un formulario corto sin salir de la página.",
      "data.title con lo que se hace en el panel, en palabras de quien lo lee.",
      "Si lo abre un botón para hacer una tarea, data.title la nombra con el verbo y el objeto de ese botón: «Agregar dirección» abre «Agregar dirección».",
      "Un solo Button primary en las acciones, con el verbo de lo que pasa («Ver 24 resultados», «Ir al carrito»).",
      "dismissible salvo que haya que elegir una de las acciones para seguir.",
      "Devolver el foco al elemento que lo abrió al cerrarse."
    ],
    "never": [
      "Para confirmar algo que no se puede deshacer, como vaciar el carrito: eso es un Modal con accessibility.urgent.",
      "Para un aviso que no detiene a quien lo lee: eso es un Alert, o un Toast si se va solo.",
      "Un panel encima de otro panel, o encima de un Modal.",
      "Un proceso de varios pasos o con navegación propia: eso es una página.",
      "Para leer un texto largo: eso es una página.",
      "Acciones que no dicen qué hacen, como «Aceptar» a secas.",
      "Cerrarlo solo, sin que la persona lo pida.",
      "Sin dismissible y sin acciones: no habría forma de salir."
    ]
  }
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/drawer/drawer.contrato.json` | `34a62de2e296f23a10724a155085c4981d47ff91` |
| `componentes/drawer/drawer.guia.md` | `b4f2e1433cd960c61c4ddd7d10d7a71fc5ccfef1` |
| `componentes/drawer/drawer.web.md` | `8d6cc96713f2b71e3250cb54d0b04405a578c688` |
| `tokens/componentes/drawer.tokens.json` | `fcded2b736eaf45ca0a984ef69b308e065dd4b57` |
