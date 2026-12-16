# Modal · Android

**Versión del contrato:** 0.6.0 · **Categoría:** containers · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** XML, Jetpack Compose

## Propósito y alcance

Detiene lo que se está haciendo para pedir una decisión, enseñar algo que no puede esperar o dar una ayuda que la persona pide y no cabe en la pantalla, en una caja encima de la pantalla que bloquea lo de detrás hasta que se cierra.

> **Borrador.** Propuesta de /dsdd del 14/11/2026, pendiente de revisar por Diseño y Desarrollo. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Modal detiene lo que se está haciendo para pedir una decisión, enseñar algo que no puede esperar o dar una ayuda que la persona pide y no cabe en la pantalla. Aparece en una caja encima de la pantalla, con un velo que oscurece y bloquea lo de detrás, y no se vuelve a la pantalla hasta que se cierra.

Si el aviso puede convivir con lo que se está haciendo, no es un modal: es un Alert, o un toast si se va solo. Si en el móvil lo que se ofrece son opciones para elegir, es un BottomSheet en las apps y un Drawer en la web. Si es un formulario largo o tiene varios pasos, es una página.

```ejemplo
default title close: ¿Eliminar “Sala Oslo”?
```

Esta spec se genera desde `componentes/modal/modal.contrato.json`, `componentes/modal/modal.guia.md`, `componentes/modal/modal.android.md`, `tokens/componentes/modal.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

Cuatro casos reales de Coppel.com: confirmar que se elimina un producto del carrito («¿Quieres eliminar este producto?»), confirmar que se vacían los guardados, avisar de que se agregó un producto al carrito con su resumen y elegir la ciudad de entrega con dos campos. En las apps, avisar del resultado de un proceso que obligaba a esperar. Una ayuda con imagen que la persona pide, como dónde encontrar un dato en su tarjeta, se abre desde un Button `tertiary`: en un Modal `lg` en web y en un BottomSheet en las apps. Nunca hay dos modales a la vez: si una decisión lleva a otra, la segunda sustituye a la primera.

### Cuándo usarlo

```ejemplo
default sm title close: ¿Eliminar “Sala Oslo”?
success icon title close: Agregado al carrito
```

- Para una decisión que hay que tomar antes de seguir, un aviso que no puede esperar o una ayuda que la persona pide y no cabe en la pantalla.
- `data.title` con lo que se decide, en palabras de quien lo lee.
- Si lo abre un botón, `data.title` repite su verbo y nombra lo que toca: «Eliminar» abre «¿Eliminar “Sala Oslo”?».
- Un solo Button `primary` en las acciones, con el verbo de lo que pasa («Sí, eliminar»), y `danger` si borra algo.
- `accessibility.urgent` para confirmar algo que no se puede deshacer.
- `dismissible` salvo que la decisión sea obligatoria o haya un proceso que no se puede interrumpir.
- Devolver el foco al elemento que lo abrió al cerrarse.
- En una confirmación, el elemento por su nombre cuando se conoce («¿Eliminar “Sala Oslo”?»), en `data.description` si no cabe en las seis palabras del título.
- `data.description` dice qué pasa al confirmar y si se puede deshacer («No podrás recuperarlo»).
- En un borrado de varios elementos, cuántos, en cifras («¿Eliminar 12 productos?»).

### Cuándo no usarlo

```ejemplo
info title: Aviso
```

- Para un aviso que no detiene a quien lo lee: eso es un Alert, o un toast si se va solo.
- Un modal encima de otro modal.
- Un formulario largo o varios pasos: eso es una página.
- En el móvil, para elegir entre opciones o filtrar: eso es un BottomSheet en las apps y un Drawer en la web.
- Acciones que no dicen qué hacen, como «Aceptar» a secas.
- Sin `dismissible` y sin acciones, salvo mientras dura un proceso que lo cierra al terminar: no habría forma de salir.
- «Cancelar» como salida de un diálogo cuyo asunto es cancelar algo, como un pedido: los dos botones dirían lo mismo. La salida es «Conservar pedido» o «Regresar».

## Anatomía

```ejemplo
success icon title close: Agregado al carrito
```

1. **Velo** (`scrim`): cubre la pantalla detrás de la caja con `modal.scrim.bg`, en la capa `modal.scrim.layer`. Con `config.dismissible`, pulsarlo cierra.
2. **Contenedor** (`container`): la caja, centrada, con `modal.<variante>.bg`, el borde `modal.<variante>.border` de `modal.border-width`, `modal.radius`, `modal.padding` y la sombra `modal.shadow`, en la capa `modal.layer`. Su ancho va de `modal.min-width` a `modal.size.<talla>.max-width`, y deja `modal.margin` hasta los bordes de la pantalla. El ancho se adapta a la pantalla; el alto crece con el contenido, nunca se fija. Cabecera, descripción, contenido y acciones se separan `modal.gap`.
3. **Icono** (`status-icon`): solo en `info`, `success`, `warning` y `error`, delante del título, de `modal.icon-size` y con `modal.<variante>.icon`.
4. **Título** (`title`): `data.title`, con `modal.title.typography` y `modal.title.text`. Es el nombre accesible.
5. **Cerrar** (`close`): con `config.dismissible`, arriba a la derecha. Es un IconButton `tertiary-neutral` de tamaño `md`, con sus tokens (`icon-button.tertiary-neutral.*`). Icono, título y cerrar se separan `modal.header-gap`.
6. **Descripción** (`description`): `data.description`, con `modal.description.typography` y `modal.description.text`, más clara que el título.
7. **Contenido** (`content`): lo que pone quien usa el componente. El texto escrito directamente en él va en `modal.<variante>.text`. Es lo único que se desplaza si la caja no cabe en la pantalla.
8. **Acciones** (`actions`): los Button de la decisión, separados `modal.actions-gap`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `scrim` | container | Siempre | Sí | La capa que cubre la pantalla detrás de la caja, oscurece lo de detrás y lo bloquea. Con config.dismissible, pulsarla cierra el modal. |
| `container` | container | Siempre | No | La caja del modal, centrada sobre el velo, con su fondo, su borde, su radio y su sombra. Su ancho máximo sale de config.size; el alto crece con el contenido hasta el de la pantalla, y entonces solo se desplaza el contenido. |
| `status-icon` | icon | Con `config.variant` | No | El icono del tipo de mensaje, delante del título, en las variantes info, success, warning y error. Sale de la variante, no se elige. |
| `title` | text | Con `data.title` | No | El título: dice de qué trata el modal y es su nombre accesible. |
| `close` | control | Con `config.dismissible` | Sí | Botón de icono para cerrar, arriba a la derecha: un IconButton tertiary-neutral. |
| `description` | text | Con `data.description` | No | El texto que explica la decisión o el aviso, debajo del título. |
| `content` | slot | Opcional | No | Lo que pone quien usa el componente debajo de la descripción: un formulario corto, el resumen de un producto, una lista. Se desplaza si no cabe. |
| `actions` | slot | Opcional | No | Los Button de la decisión, al pie: uno o dos, como mucho tres, con un solo primary. En fila y alineados a la derecha si caben; si no, apilados y a todo el ancho, con el primary arriba. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, cart-remove-confirm).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `title` | string | — | — | No | `title` | — | Título del modal: de qué trata o qué se decide («¿Eliminar “Sala Oslo”?»; «¿Eliminar este producto?» solo si no hay un nombre corto que dar). Es su nombre accesible. Como mucho, 6 palabras. |
| `description` | string | — | — | No | `description` | — | Texto que explica la decisión o el aviso, debajo del título. Sin él, no se pinta. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `open` | boolean | `false` | `onClose` | `close` | Si el modal está en pantalla. Lo abre quien usa el componente; la persona lo cierra con cerrar, con Escape o el gesto de volver, o pulsando el velo: pasa a false y se emite onClose. Su valor lo guarda quien usa el componente. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `variant` | enum | `default` · `info` · `success` · `warning` · `error` | `default` | No | `container` | `modal.default.*` · `modal.info.*` · `modal.success.*` · `modal.warning.*` · `modal.error.*` | Tipo de mensaje. default no lleva icono; las demás ponen delante del título el icono y el color de su tipo, como el Alert. |
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `container` | `modal.size.*` | Ancho máximo de la caja: sm para una confirmación, md para un aviso o un formulario corto, lg para un resumen con imagen. En una pantalla estrecha, la caja ocupa el ancho menos su margen. |
| `dismissible` | boolean | — | `true` | No | `close` | — | Se puede cerrar sin decidir: pinta cerrar, y Escape, el gesto de volver y pulsar el velo lo cierran. Sin él, solo se sale con una de las acciones o, en un proceso que obliga a esperar, cuando termina. |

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
| `label` | string | — | — | No | — | — | Nombre accesible cuando el modal no tiene data.title. Con título, el nombre es el título. |
| `urgent` | boolean | — | `false` | No | — | — | Pide una respuesta antes de seguir, como confirmar un borrado: se anuncia como alertdialog en lugar de dialog. |
| `closeLabel` | string | — | `Cerrar` | No | `close` | — | Nombre accesible del botón de cerrar, que solo lleva icono. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onClose` | event · lleva `none` | — | — | No | — | — | Se emite cuando la persona cierra el modal sin usar una acción: cerrar, Escape, el gesto de volver o el velo. Es el aviso de cambio de bindings.open. Las acciones avisan con su propio onPress. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `bindings.open` = `true` | al menos una de `data.title`, `accessibility.label` | error | Un modal abierto necesita nombre accesible: data.title o, si no tiene título, accessibility.label. |

## Variantes y jerarquías

```ejemplo
default title close: Sin tipo
info icon title close: Información
success icon title close: Éxito
warning icon title close: Advertencia
error icon title close: Error
```

| Variante | Icono | Cuándo |
|---|---|---|
| `default` | Ninguno | La mayoría: una confirmación, un formulario corto, un resumen. |
| `info` | `info` | Información que conviene saber antes de seguir. |
| `success` | `check-mark` | Algo salió bien y se ofrece qué hacer después, como «Agregado al carrito». |
| `warning` | `alert-warning` | Algo puede salir mal si se sigue. |
| `error` | `alert-info` | Algo falló y hay que decidir qué hacer. |

Los tamaños (`config.size`) no son jerarquía: `sm` para una confirmación, `md` para un aviso o un formulario corto y `lg` para un resumen con imagen. Las acciones llevan su jerarquía en sus Button: la principal es `primary` en los cinco tipos, y `danger` solo si borra algo. Que el tipo sea `error` o `warning` no la pone en rojo: «Intentar de nuevo» no borra nada. La secundaria es `secondary`.

## Estados

| Estado | Qué pasa |
|---|---|
| Abierto | `bindings.open` en `true`: el velo y la caja entran con `modal.transition-duration` y `modal.transition-easing-enter`, el foco pasa dentro y lo de detrás deja de responder. |
| Cerrado | La persona cierra sin decidir (cerrar, Escape, el gesto de volver o el velo): se emite `onClose`, `bindings.open` pasa a `false` y la caja sale con `modal.transition-easing-exit`. El foco vuelve al elemento que lo abrió. Una acción también lo cierra, y avisa con su propio `onPress`. |
| Hover, pulsado y foco | Solo en cerrar, con los del IconButton tertiary-neutral (`icon-button.tertiary-neutral.*`), y en los Button de las acciones, con los suyos. |
| Sin `dismissible` | No hay cerrar, y ni Escape ni el velo lo cierran: solo se sale con una acción o, en un proceso que obliga a esperar, cuando termina. |

Con movimiento reducido del sistema, la caja aparece sin desplazarse.

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `modal.default.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo de la caja. |
| `modal.default.border.default` | color | `border.default` | #8C8C8C | #8C8C8C | Borde de la caja. En Coppel Dark es lo que la separa del velo: la caja da 1,43:1 contra el fondo velado y el borde, 5,78:1. |
| `modal.default.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Texto escrito directamente en el contenido. |
| `modal.info.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo de la caja. |
| `modal.info.border.default` | color | `border.default` | #8C8C8C | #8C8C8C | Borde de la caja. En Coppel Dark es lo que la separa del velo: la caja da 1,43:1 contra el fondo velado y el borde, 5,78:1. |
| `modal.info.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Texto escrito directamente en el contenido. |
| `modal.info.icon.default` | color | `icon.states.information.strong` | #0778BB | #6AC2F6 | Icono del tipo, delante del título. |
| `modal.success.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo de la caja. |
| `modal.success.border.default` | color | `border.default` | #8C8C8C | #8C8C8C | Borde de la caja. En Coppel Dark es lo que la separa del velo: la caja da 1,43:1 contra el fondo velado y el borde, 5,78:1. |
| `modal.success.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Texto escrito directamente en el contenido. |
| `modal.success.icon.default` | color | `icon.states.success.strong` | #079E41 | #6DE99C | Icono del tipo, delante del título. |
| `modal.warning.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo de la caja. |
| `modal.warning.border.default` | color | `border.default` | #8C8C8C | #8C8C8C | Borde de la caja. En Coppel Dark es lo que la separa del velo: la caja da 1,43:1 contra el fondo velado y el borde, 5,78:1. |
| `modal.warning.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Texto escrito directamente en el contenido. |
| `modal.warning.icon.default` | color | `icon.states.warning.strong` | #CA7B12 | #FFC06B | Icono del tipo, delante del título. |
| `modal.error.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo de la caja. |
| `modal.error.border.default` | color | `border.default` | #8C8C8C | #8C8C8C | Borde de la caja. En Coppel Dark es lo que la separa del velo: la caja da 1,43:1 contra el fondo velado y el borde, 5,78:1. |
| `modal.error.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Texto escrito directamente en el contenido. |
| `modal.error.icon.default` | color | `icon.states.error.strong` | #D43328 | #FF8E85 | Icono del tipo, delante del título. |
| `modal.title.text.default` | color | `text.heading.default` | #081754 | #E3E3E3 | Color del título. |
| `modal.title.typography` | typography | `typography.subheader.1` | Sharp Sans Disp No2 · 20px / 1.3 · 600 | Sharp Sans Disp No2 · 20px / 1.3 · 600 | Estilo del título: subheader 1, que en el móvil baja de tamaño. |
| `modal.description.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | Color de la descripción: más claro que el título, para que se lean como dos niveles. |
| `modal.description.typography` | typography | `typography.body.md` | Sharp Sans Disp No2 · 14px / 1.5 · 400 | Sharp Sans Disp No2 · 14px / 1.5 · 400 | Estilo de la descripción. |
| `modal.scrim.bg.default` | color | `surface.overlay` | #000000 · 50 % | #000000 · 50 % | Color del velo. |
| `modal.scrim.layer` | number | `layer.overlay` | 1300 | 1300 | Orden de apilado del velo. |
| `modal.size.sm.max-width` | dimension | `size.dialog.sm` | 400px | 400px | Ancho máximo. |
| `modal.size.md.max-width` | dimension | `size.dialog.md` | 560px | 560px | Ancho máximo. |
| `modal.size.lg.max-width` | dimension | `size.dialog.lg` | 640px | 640px | Ancho máximo. |
| `modal.min-width` | dimension | `size.message.min-width` | 288px | 288px | Ancho mínimo: cabe en la pantalla más estrecha con su margen. |
| `modal.margin` | dimension | `spacing.16` | 16px | 16px | Distancia mínima de la caja a los bordes de la pantalla. |
| `modal.padding` | dimension | `spacing.24` | 24px | 24px | Relleno de la caja. |
| `modal.gap` | dimension | `spacing.16` | 16px | 16px | Separación entre la cabecera, la descripción, el contenido y las acciones. |
| `modal.header-gap` | dimension | `spacing.12` | 12px | 12px | Separación entre el icono, el título y cerrar. |
| `modal.actions-gap` | dimension | `spacing.12` | 12px | 12px | Separación entre los Button de las acciones. |
| `modal.icon-size` | dimension | `size.icon.xl` | 32px | 32px | Lado del icono del tipo. |
| `modal.radius` | dimension | `rounded.lg` | 16px | 16px | Radio de la caja. |
| `modal.border-width` | dimension | `border-width.1` | 1px | 1px | Grosor del borde de la caja. |
| `modal.shadow` | shadow | `elevation.overlay` | 0px 16px 32px 0px #000000 · 30 % | 0px 16px 32px 0px #000000 · 30 % | Sombra de la caja sobre el velo. |
| `modal.layer` | number | `layer.modal` | 1400 | 1400 | Orden de apilado de la caja, encima del velo. |
| `modal.transition-duration` | duration | `motion.duration.base` | 200ms | 200ms | Duración de la entrada y la salida. |
| `modal.transition-easing-enter` | cubicBezier | `motion.easing.enter` | cubic-bezier(0, 0, 0.58, 1) | cubic-bezier(0, 0, 0.58, 1) | Curva de entrada. |
| `modal.transition-easing-exit` | cubicBezier | `motion.easing.exit` | cubic-bezier(0.42, 0, 1, 1) | cubic-bezier(0.42, 0, 1, 1) | Curva de salida. |

## Contenido

Guía de voz: contenido/escritura. Límites: `title`, como mucho 6 palabras.

## Accesibilidad

- **Rol:** `dialog`, y `alertdialog` con `accessibility.urgent`, para una confirmación que no se puede deshacer. Se anuncia como modal: lo de detrás queda fuera del alcance del lector de pantalla y del teclado.
- **Nombre:** el título (`data.title`). Si no hay, `accessibility.label`; una restricción del contrato lo exige. La descripción se asocia como descripción del modal.
- **Foco al abrir:** al primer elemento que se puede usar del contenido o, en una confirmación, a la acción que no destruye nada («Cancelar»). Si el contenido es largo y empieza por texto, al título, para que se lea desde el principio.
- **Sin nada que enfocar**, como mientras dura un proceso: el foco va a la caja, que se anuncia ocupada (`aria-busy` en web) y anuncia el resultado al terminar.
- **Foco atrapado:** Tab y Mayús+Tab recorren solo lo que hay dentro del modal y dan la vuelta.
- **Foco al cerrar:** vuelve al elemento que lo abrió; si ya no existe, a uno lógico de la pantalla.
- **Escape**, y en las apps el gesto o el botón de volver, cierran con `config.dismissible`.
- **Cerrar** solo lleva icono: su nombre accesible es `accessibility.closeLabel`.
- **Contraste**, medido con la fórmula de WCAG 2.2 sobre la caja (`surface.raised`):

| Pareja | Coppel Light | Coppel Dark | Mínimo |
|---|---|---|---|
| Título (`text.heading.default`) | 16,65:1 | 10,58:1 | 4,5:1 |
| Descripción (`text.body.secondary`) | 8,86:1 | 6,62:1 | 4,5:1 |
| Texto del contenido (`text.body.default`) | 16,65:1 | 10,58:1 | 4,5:1 |
| Icono `info` | 4,76:1 | 6,89:1 | 3:1 |
| Icono `success` | 3,51:1 | 8,91:1 | 3:1 |
| Icono `warning` | 3,31:1 | 8,41:1 | 3:1 |
| Icono `error` | 4,88:1 | 6,12:1 | 3:1 |
| Icono de cerrar, el peor de reposo, hover y pulsado | 7,85:1 | 10,58:1 | 3:1 |
| Anillo de foco de cerrar | 7,01:1 | 4,31:1 | 3:1 |

- El icono del tipo nunca va solo: el título dice lo mismo con palabras.
- Comprobado con `validar.mjs` y con una medida aparte desde los semánticos. No se ha probado con lector de pantalla: esta guía no certifica el componente.

### En Android

- **Nivel WCAG:** AA · **Lector de pantalla:** TalkBack

**Interacción**

- Al abrirse, TalkBack anuncia el título de la ventana y pone el foco dentro; lo de detrás no se alcanza.
- Deslizar recorre título, descripción, contenido, acciones y cerrar; doble toque activa.
- Con teclado físico: Tab recorre lo de dentro y Escape cierra con `config.dismissible`.

**Lector de pantalla**

- El título es el nombre de la ventana (`paneTitle` en Compose, el título del diálogo en XML).
- Al cerrarse, el foco vuelve a la vista que lo abrió.
- Cerrar se anuncia con `accessibility.closeLabel` y «botón».

**Propiedades de accesibilidad**

- Título de la ventana.
- Descripción de contenido de cerrar.

## Reglas: siempre y nunca

### Siempre

- Para una decisión que hay que tomar antes de seguir, un aviso que no puede esperar o una ayuda que la persona pide y no cabe en la pantalla.
- data.title con lo que se decide, en palabras de quien lo lee.
- Si lo abre un botón, data.title repite su verbo y nombra lo que toca: «Eliminar» abre «¿Eliminar “Sala Oslo”?».
- Un solo Button primary en las acciones, con el verbo de lo que pasa («Sí, eliminar»), y danger si borra algo.
- accessibility.urgent para confirmar algo que no se puede deshacer.
- dismissible salvo que la decisión sea obligatoria o haya un proceso que no se puede interrumpir.
- Devolver el foco al elemento que lo abrió al cerrarse.
- En una confirmación, el elemento por su nombre cuando se conoce («¿Eliminar “Sala Oslo”?»), en data.description si no cabe en las seis palabras del título.
- data.description dice qué pasa al confirmar y si se puede deshacer («No podrás recuperarlo»).
- En un borrado de varios elementos, cuántos, en cifras («¿Eliminar 12 productos?»).

### Nunca

- Para un aviso que no detiene a quien lo lee: eso es un Alert, o un toast si se va solo.
- Un modal encima de otro modal.
- Un formulario largo o varios pasos: eso es una página.
- En el móvil, para elegir entre opciones o filtrar: eso es un BottomSheet en las apps y un Drawer en la web.
- Acciones que no dicen qué hacen, como «Aceptar» a secas.
- Sin dismissible y sin acciones, salvo mientras dura un proceso que lo cierra al terminar: no habría forma de salir.
- «Cancelar» como salida de un diálogo cuyo asunto es cancelar algo, como un pedido: los dos botones dirían lo mismo. La salida es «Conservar pedido» o «Regresar».

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML | beta | 0.1.0 | 14/11/2026 | DialogFragment con un layout propio del DS (Material Components para Android, tema Material 3) |
| Jetpack Compose | beta | 0.1.0 | 14/11/2026 | Dialog de Compose (androidx.compose.ui.window) con una Surface propia del DS |

#### Cómo se llama cada parte del contrato

| Contrato | XML (DialogFragment) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` de la vista raíz | `Modifier.testTag` en la `Surface` |
| `data.title` | Texto del título del layout del DS | Parámetro `title` de `DsModal` |
| `data.description` | Texto de la descripción del layout del DS | Parámetro `description` |
| `bindings.open` | `show()` y `dismiss()` del `DialogFragment` | Se pinta mientras `open` es `true`; `onDismissRequest` avisa de que la persona lo cierra |
| `config.variant` | Argumento `variant`, que pinta el icono del tipo | Parámetro `variant` |
| `config.size` | Argumento `size`, que limita el ancho de la caja | Parámetro `size`, con `widthIn(max = …)` |
| `config.dismissible` | `isCancelable`, más la cruz de cerrar | `DialogProperties(dismissOnBackPress, dismissOnClickOutside)` y la cruz de cerrar |
| `accessibility.label` | `contentDescription` de la raíz cuando no hay título | `Modifier.semantics { contentDescription = … }` |
| `accessibility.urgent` | Sin rol propio en Android: TalkBack anuncia la ventana con su título, por confirmar | Sin rol propio en Android: `paneTitle` con el título, por confirmar |
| `accessibility.closeLabel` | `contentDescription` del IconButton de cerrar | `label` del `DsIconButton` de cerrar |
| `events.onClose` | `onCancel` del `DialogFragment` | `onDismissRequest`, que `DsModal` pasa a `onClose` |

#### Variantes

| Variante | XML | Jetpack Compose |
|---|---|---|
| `default` | Caja con `modal.default.*`, sin icono | `Surface` con `modal.default.*`, sin icono |
| `info` · `success` · `warning` · `error` | Caja con `modal.<variante>.*` y el icono del tipo delante del título | `Surface` con `modal.<variante>.*` y el icono del tipo delante del título |

#### Área táctil y texto

- Cerrar es un IconButton `md`: se ve más pequeño y su área táctil, 48 × 48 dp, la amplía sin crecer.
- Los Button de las acciones tienen su propia área, la del Button.
- El texto escala en sp con el tamaño de fuente del sistema; la caja crece en alto y solo el contenido se desplaza.

#### Reglas de la plataforma

- Los colores, el radio y la sombra salen de los tokens `modal.*`; el velo, de `modal.scrim.bg`, sustituyendo al atenuado de la ventana de Android.
- La caja ocupa el ancho de la pantalla menos `modal.margin` a cada lado, hasta `modal.size.<talla>.max-width`; sin el ancho por defecto de la plataforma (`usePlatformDefaultWidth = false`).
- Las acciones van apiladas, a todo el ancho y con el `primary` arriba, salvo que dos quepan en fila en una tablet.
- El botón y el gesto de volver cierran el modal con `config.dismissible`, y no hacen nada sin él.
- Con las animaciones del sistema desactivadas, la caja aparece sin desplazarse.

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`modal.scrim.bg.default` → `@color/modal_scrim_bg_default`). Cada ficha enseña solo los de su tecnología.

#### XML · Uso

```kotlin
DsModalFragment.nuevo(
    title = getString(R.string.eliminar_producto_titulo),
    description = getString(R.string.eliminar_producto_texto),
    size = DsModalSize.Sm,
    dismissible = true,
).apply {
    acciones(secundaria = getString(R.string.cancelar), primaria = getString(R.string.si_eliminar), primariaPeligrosa = true)
    alPulsarPrimaria = { eliminar() }
}.show(parentFragmentManager, "cart-remove-confirm")
```

#### XML · Ventana

```kotlin
class DsModalFragment : DialogFragment(R.layout.ds_modal) {
    override fun onStart() {
        super.onStart()
        dialog?.window?.apply {
            setBackgroundDrawable(ColorDrawable(Color.TRANSPARENT))          // la caja pinta su propio fondo
            setDimAmount(0f)                                                  // el velo es modal.scrim.bg, no el atenuado del sistema
            setLayout(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT)
        }
        isCancelable = requireArguments().getBoolean("dismissible", true)
    }
}
```

#### Jetpack Compose · Uso

```kotlin
if (abierto) DsModal(
    title = "¿Quieres eliminar este producto?",
    description = "Se quitará de tu carrito.",
    size = DsModalSize.Sm,
    onClose = { abierto = false },
    actions = {
        DsButton("Sí, eliminar", onPress = { eliminar() }, variant = DsButtonVariant.Danger, modifier = Modifier.fillMaxWidth())
        DsButton("Cancelar", onPress = { abierto = false }, variant = DsButtonVariant.Secondary, modifier = Modifier.fillMaxWidth())
    },
)
```

#### Jetpack Compose · Componente

```kotlin
@Composable
fun DsModal(
    onClose: () -> Unit,
    modifier: Modifier = Modifier,
    title: String? = null,
    description: String? = null,
    variant: DsModalVariant = DsModalVariant.Default,
    size: DsModalSize = DsModalSize.Md,
    dismissible: Boolean = true,
    label: String? = null,
    closeLabel: String = "Cerrar",
    actions: @Composable ColumnScope.() -> Unit = {},
    content: @Composable ColumnScope.() -> Unit = {},
) {
    Dialog(
        onDismissRequest = { if (dismissible) onClose() },
        properties = DialogProperties(dismissOnBackPress = dismissible, dismissOnClickOutside = dismissible, usePlatformDefaultWidth = false),
    ) {
        Box(Modifier.fillMaxSize().background(DsTokens.ModalScrimBgDefault), contentAlignment = Alignment.Center) {   // modal.scrim.bg
            Surface(
                shape = RoundedCornerShape(DsTokens.ModalRadius), color = variant.bg, shadowElevation = DsTokens.ModalShadow,
                border = BorderStroke(DsTokens.ModalBorderWidth, variant.border),   // modal.<variante>.border: separa la caja del velo en Dark
                modifier = modifier.padding(DsTokens.ModalMargin).widthIn(min = DsTokens.ModalMinWidth, max = size.maxWidth)
                    .semantics { paneTitle = title ?: label.orEmpty() },
            ) {
                Column(Modifier.padding(DsTokens.ModalPadding), verticalArrangement = Arrangement.spacedBy(DsTokens.ModalGap)) {
                    Cabecera(title, variant, dismissible, closeLabel, onClose)       // icono, título y DsIconButton de cerrar
                    Column(Modifier.weight(1f, fill = false).verticalScroll(rememberScrollState())) {
                        description?.let { Text(it, style = DsType.bodyMd, color = DsTokens.ModalDescriptionTextDefault) }
                        content()
                    }
                    Column(verticalArrangement = Arrangement.spacedBy(DsTokens.ModalActionsGap), content = actions)
                }
            }
        }
    }
}
```

## Traducción a Figma

Component set `Modal`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `variant` | variante | `default` · `info` · `success` · `warning` · `error` | `config.variant` |
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `open` | variante | `false` · `true` | `bindings.open` |
| `showTitle` | booleano | — | `data.title`: enseña `title` |
| `title` | texto | — | `data.title` |
| `dismissible` | booleano | — | `config.dismissible`: enseña `close` |
| `showDescription` | booleano | — | `data.description`: enseña `description` |
| `description` | texto | — | `data.description` |

**No se deduce del contrato** (lo dice el máster):

- la ranura `content`: propiedad de slot `content`, con su interruptor `showContent`, o hueco fijo del máster
- la ranura `actions`: propiedad de slot `actions`, con su interruptor `showActions`, o hueco fijo del máster

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `modal`: 39 variables, una por token de «Tokens autorizados» salvo los 3 que son sombra o tipografía compuesta, que en Figma son estilos de Foundations. Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 14/11/2026 · **Una caja centrada en las tres plataformas.** Producción tenía la misma idea en Web y en las apps: caja blanca, radio de 16, título, texto de apoyo, icono opcional y botones. El BottomSheet es otro componente y no una variante del Modal.
- 14/11/2026 · **El contenido y las acciones son partes `slot`**, como las opciones del CheckboxGroup. El Modal de Web ya tenía un slot de contenido, y es lo que hacen Chakra UI (`Dialog.Body` y `Dialog.Footer`), Compose (`confirmButton`, `dismissButton` y `text`, que reciben contenido) y SwiftUI. Las acciones van como Button y no como textos con eventos, porque cada una necesita su variante (`danger` al borrar) y su `onPress`. Cómo se da el contenido de un slot no lo dice la norma: va al informe y a `openQuestions`.
- 14/11/2026 · **`dismissible` agrupa las tres salidas sin decidir**: cerrar, Escape o volver, y el velo. Producción las tenía como variantes sueltas (`without-close-button`, `close-on-overlay-click`, `no-close-on-overlay-click`); separadas, permitían un modal que se cierra con el velo y no con el teclado. Sin `dismissible` solo se sale con una acción, como en el modal de carga de iOS.
- 14/11/2026 · **`alertdialog` con `accessibility.urgent`.** Una confirmación que no se puede deshacer pide respuesta: así lo distingue WAI-ARIA, y React Aria y Spectrum lo separan en su AlertDialog. El contrato tiene un solo rol, así que el cambio va en una propiedad de accesibilidad.
- 14/11/2026 · **Cinco variantes, como el Alert**, a partir del icono opcional de producción (`ShowUpIcon` y `Show icon` en Web, el estado Success de las apps): `default` sin icono e `info`, `success`, `warning` y `error` con el icono del tipo, en el tono `strong`. En producción el verde de éxito, `#0ABF4F`, da 2,45:1 sobre blanco (su documentación de iOS dice 2,44:1), por debajo del 3:1; `icon.states.success.strong` da 3,51:1.
- 14/11/2026 · **Tres anchos máximos**: `sm` (400), `md` (560) y `lg` (640, el contenedor `sm` de la rejilla), con el rol nuevo `size.dialog.*`. Web tenía cinco tamaños (384, 448, 512, 576 y 720) y uno de pantalla completa; se quedan tres, redondeados a la rejilla de 8: 400 cerca del más pequeño, 560, que es el máximo de un diálogo de Material, y el contenedor `sm`. En una pantalla estrecha la caja ocupa el ancho menos `modal.margin`, como pedía la documentación de las apps («que ocupe el 90 % en móviles»). Sin pantalla completa: un contenido que la necesita es una página. El ancho mínimo es `size.message.min-width` (288), no los 340 de la documentación de las apps: 340 no cabe en una pantalla de 320 con su margen.
- 14/11/2026 · **Siempre alineado al inicio**, sin la variante centrada de producción: un texto de varias líneas centrado se lee peor, y el título y el icono quedan alineados con la descripción.
- 14/11/2026 · **El título lleva `typography.subheader.1`** (20, y 18 en el móvil), no el 24 de Web: en una caja de 400 un título de dos líneas a 24 empuja la decisión fuera de la vista. Va en `text.heading.default`, como el del Alert.
- 14/11/2026 · **El velo es `surface.overlay`**, el rol que ya existía para esto, y no el gris de Web ni el negro de las apps. Va en la capa `layer.overlay`, y la caja, en `layer.modal`, encima. La sombra, `elevation.overlay`.
- 14/11/2026 · **Un borde de 1 px en la caja, `border.default`, en los dos temas.** Se propuso sin borde, con la sombra y el velo como separación, y en Coppel Dark no basta: la caja (`surface.raised`) da 1,43:1 contra el fondo velado al 50 % y la sombra negra no se ve sobre negro. El borde da 5,78:1 contra el fondo velado y 4,04:1 contra la caja. En Light la caja ya da 4,81:1 y el borde no estorba. Ningún contrato lleva propiedad de tema (regla 26): el borde va en los dos. Lo midió la propuesta del Scrim al publicarse el Modal.
- 14/11/2026 · **Cerrar es un IconButton `tertiary-neutral` `md`.** Mientras los dos componentes no estén publicados, el Modal lleva sus tokens `modal.close.*` sobre los mismos semánticos, como el cerrar del Alert, para que ninguno dependa del otro.
- 14/11/2026 · **Sin estado de carga**: el modal de carga de las apps es un Modal sin `dismissible` ni acciones, con un Spinner en el contenido, y al terminar se sustituye por el resultado.
- 14/11/2026 · **Hasta tres acciones**, como permitía Web, con un solo `primary`. En fila y a la derecha si caben, con el `primary` al final; si no, apiladas a todo el ancho, con el `primary` arriba, como el modal de ciudad de entrega de producción.
- 17/11/2026 · **El título, de seis palabras como mucho (`data.title`, `maxWords`).** Dice qué se decide en una línea («¿Eliminar este producto?»); lo demás va en la descripción.
- 17/11/2026 · **Sin tokens propios en cerrar** (fuente v6.0.0, CDS-T41). Se pintan con los del componente que componen (regla 31): ningún archivo de Figma enlazaba los suyos, que repetían los mismos semánticos. Se borró `modal.close.*`.
- 18/11/2026 · **La alerta del sistema no es un componente** (CDS-T22). Los diálogos de la app son este Modal en las tres plataformas. La alerta del sistema (`UIAlertController`, `AlertDialog`) queda para lo que impone el sistema operativo, como pedir un permiso, que la app no puede pintar.
- 18/11/2026 · **El Modal también da una ayuda que la persona pide y no cabe en la pantalla** (CDS-T46; contrastado con Apple HIG, Material 3 y GOV.UK). Amplía su alcance: una ayuda con imagen se abre desde un Button `tertiary` (no un Link, porque no lleva a otro sitio) en un Modal `lg` en web y en un BottomSheet en las apps.
- 18/11/2026 · **La confirmación nombra el elemento, dice qué pasa y, en un borrado múltiple, cuántos** (CDS-T46; contrastado con Polaris y Apple HIG, y WCAG 3.3.4). El nombre concreto («“Sala Oslo”») y no el tipo («este producto»); la consecuencia y si se puede deshacer, en `data.description`; la cifra, con números.
- 18/11/2026 · **Un diálogo de cancelar algo no lleva «Cancelar»** (CDS-T46; contrastado con Apple HIG y Polaris). Los dos botones dirían lo mismo: la salida dice lo que se conserva o es «Regresar».
- 18/11/2026 · **El ejemplo nombra el elemento**: «¿Eliminar “Sala Oslo”?»; «este producto» queda para cuando no hay un nombre corto que dar (CDS-T47; decisión del responsable del DSDD).
- 25/11/2026 · **En la web móvil, elegir entre opciones o filtrar es un Drawer** (CDS-T57). El Drawer es el panel de web, que por debajo del punto de corte `md` sube desde abajo como el BottomSheet de las apps. En las apps sigue siendo el BottomSheet.
- 04/12/2026 · **El título nombra la tarea del botón que lo abrió** (UX Movement, «Tarjeta de acción del panel de control», 02/12/2026; contrastado con Carbon y Atlassian). Carbon pide la etiqueta del botón como título del modal; Atlassian, que el botón principal refleje el título. Se pide el mismo verbo y el mismo objeto, no las mismas palabras: el título se conjuga o nombra el elemento. Igual en el Modal, el Drawer y el BottomSheet, que son la misma familia de superficies.
- 16/12/2026 · **La descripción, en `text.body.secondary`** (CDS-T76, evaluación de Iván), con su token `modal.description.text`: con el color del título, los dos niveles se leían igual. El contenido conserva `modal.<variante>.text`.
- 16/12/2026 · **El botón rojo, solo para borrar, y un ejemplo propio por tipo** (CDS-T76, evaluación de Iván). En Figma los cinco tipos enseñaban «Sí, eliminar» en `danger`, y parecía que el Modal lo llevara siempre. Ahora cada tipo enseña su caso, con la principal en `primary` y la secundaria en `secondary`, que en Figma era `secondary-neutral`.
- 16/12/2026 · **El icono, delante del título y solo el de su tipo** (CDS-T76): encima y centrado pediría centrar también el texto, que ya se descartó el 14/11/2026. No se elige otro, para que cada color e icono signifiquen siempre lo mismo.

## Preguntas abiertas

- ¿Se admite abrir un modal sin que la persona lo pida, como la ciudad de entrega al entrar en Coppel.com?

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el Modal y el Dialog de producción |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.1 | 09/12/2026 | Beta | Nombres de token del código de ejemplo, los que genera `herramientas/tokens` (CDS-T116, F3) |
| 0.6.0 | 16/12/2026 | Beta | La descripción, en su token `modal.description.text`, más clara que el título (CDS-T76) |

## Contrato completo · JSON

Contenido íntegro de `componentes/modal/modal.contrato.json`, con SHA-1 `06800f3cef799143d11e18b2865a5859bedfab65`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "modal",
  "name": "Modal",
  "version": "0.6.0",
  "category": "containers",
  "description": "Detiene lo que se está haciendo para pedir una decisión, enseñar algo que no puede esperar o dar una ayuda que la persona pide y no cabe en la pantalla, en una caja encima de la pantalla que bloquea lo de detrás hasta que se cierra.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "beta"
  },
  "anatomy": [
    {
      "name": "scrim",
      "kind": "container",
      "required": true,
      "interactive": true,
      "description": "La capa que cubre la pantalla detrás de la caja, oscurece lo de detrás y lo bloquea. Con config.dismissible, pulsarla cierra el modal."
    },
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "description": "La caja del modal, centrada sobre el velo, con su fondo, su borde, su radio y su sombra. Su ancho máximo sale de config.size; el alto crece con el contenido hasta el de la pantalla, y entonces solo se desplaza el contenido."
    },
    {
      "name": "status-icon",
      "kind": "icon",
      "presentWhen": "config.variant",
      "description": "El icono del tipo de mensaje, delante del título, en las variantes info, success, warning y error. Sale de la variante, no se elige."
    },
    {
      "name": "title",
      "kind": "text",
      "presentWhen": "data.title",
      "description": "El título: dice de qué trata el modal y es su nombre accesible."
    },
    {
      "name": "close",
      "kind": "control",
      "interactive": true,
      "presentWhen": "config.dismissible",
      "description": "Botón de icono para cerrar, arriba a la derecha: un IconButton tertiary-neutral."
    },
    {
      "name": "description",
      "kind": "text",
      "presentWhen": "data.description",
      "description": "El texto que explica la decisión o el aviso, debajo del título."
    },
    {
      "name": "content",
      "kind": "slot",
      "description": "Lo que pone quien usa el componente debajo de la descripción: un formulario corto, el resumen de un producto, una lista. Se desplaza si no cabe."
    },
    {
      "name": "actions",
      "kind": "slot",
      "description": "Los Button de la decisión, al pie: uno o dos, como mucho tres, con un solo primary. En fila y alineados a la derecha si caben; si no, apilados y a todo el ancho, con el primary arriba."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, cart-remove-confirm)."
  },
  "data": [
    {
      "name": "title",
      "type": "string",
      "description": "Título del modal: de qué trata o qué se decide («¿Eliminar “Sala Oslo”?»; «¿Eliminar este producto?» solo si no hay un nombre corto que dar). Es su nombre accesible.",
      "part": "title",
      "maxWords": 6
    },
    {
      "name": "description",
      "type": "string",
      "description": "Texto que explica la decisión o el aviso, debajo del título. Sin él, no se pinta.",
      "part": "description"
    }
  ],
  "bindings": [
    {
      "name": "open",
      "type": "boolean",
      "default": false,
      "changeEvent": "onClose",
      "part": "close",
      "description": "Si el modal está en pantalla. Lo abre quien usa el componente; la persona lo cierra con cerrar, con Escape o el gesto de volver, o pulsando el velo: pasa a false y se emite onClose. Su valor lo guarda quien usa el componente."
    }
  ],
  "config": [
    {
      "name": "variant",
      "type": "enum",
      "values": [
        "default",
        "info",
        "success",
        "warning",
        "error"
      ],
      "default": "default",
      "description": "Tipo de mensaje. default no lleva icono; las demás ponen delante del título el icono y el color de su tipo, como el Alert.",
      "tokens": [
        "modal.default.*",
        "modal.info.*",
        "modal.success.*",
        "modal.warning.*",
        "modal.error.*"
      ],
      "tokenGroups": {
        "default": "modal.default",
        "info": "modal.info",
        "success": "modal.success",
        "warning": "modal.warning",
        "error": "modal.error"
      },
      "part": "container"
    },
    {
      "name": "size",
      "type": "enum",
      "values": [
        "sm",
        "md",
        "lg"
      ],
      "default": "md",
      "description": "Ancho máximo de la caja: sm para una confirmación, md para un aviso o un formulario corto, lg para un resumen con imagen. En una pantalla estrecha, la caja ocupa el ancho menos su margen.",
      "tokens": [
        "modal.size.*"
      ],
      "part": "container"
    },
    {
      "name": "dismissible",
      "type": "boolean",
      "default": true,
      "description": "Se puede cerrar sin decidir: pinta cerrar, y Escape, el gesto de volver y pulsar el velo lo cierran. Sin él, solo se sale con una de las acciones o, en un proceso que obliga a esperar, cuando termina.",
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
        "description": "Nombre accesible cuando el modal no tiene data.title. Con título, el nombre es el título."
      },
      {
        "name": "urgent",
        "type": "boolean",
        "default": false,
        "description": "Pide una respuesta antes de seguir, como confirmar un borrado: se anuncia como alertdialog en lugar de dialog."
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
      "description": "Se emite cuando la persona cierra el modal sin usar una acción: cerrar, Escape, el gesto de volver o el velo. Es el aviso de cambio de bindings.open. Las acciones avisan con su propio onPress."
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
      "message": "Un modal abierto necesita nombre accesible: data.title o, si no tiene título, accessibility.label."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para una decisión que hay que tomar antes de seguir, un aviso que no puede esperar o una ayuda que la persona pide y no cabe en la pantalla.",
      "data.title con lo que se decide, en palabras de quien lo lee.",
      "Si lo abre un botón, data.title repite su verbo y nombra lo que toca: «Eliminar» abre «¿Eliminar “Sala Oslo”?».",
      "Un solo Button primary en las acciones, con el verbo de lo que pasa («Sí, eliminar»), y danger si borra algo.",
      "accessibility.urgent para confirmar algo que no se puede deshacer.",
      "dismissible salvo que la decisión sea obligatoria o haya un proceso que no se puede interrumpir.",
      "Devolver el foco al elemento que lo abrió al cerrarse.",
      "En una confirmación, el elemento por su nombre cuando se conoce («¿Eliminar “Sala Oslo”?»), en data.description si no cabe en las seis palabras del título.",
      "data.description dice qué pasa al confirmar y si se puede deshacer («No podrás recuperarlo»).",
      "En un borrado de varios elementos, cuántos, en cifras («¿Eliminar 12 productos?»)."
    ],
    "never": [
      "Para un aviso que no detiene a quien lo lee: eso es un Alert, o un toast si se va solo.",
      "Un modal encima de otro modal.",
      "Un formulario largo o varios pasos: eso es una página.",
      "En el móvil, para elegir entre opciones o filtrar: eso es un BottomSheet en las apps y un Drawer en la web.",
      "Acciones que no dicen qué hacen, como «Aceptar» a secas.",
      "Sin dismissible y sin acciones, salvo mientras dura un proceso que lo cierra al terminar: no habría forma de salir.",
      "«Cancelar» como salida de un diálogo cuyo asunto es cancelar algo, como un pedido: los dos botones dirían lo mismo. La salida es «Conservar pedido» o «Regresar»."
    ]
  },
  "openQuestions": [
    "¿Se admite abrir un modal sin que la persona lo pida, como la ciudad de entrega al entrar en Coppel.com?"
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/modal/modal.contrato.json` | `06800f3cef799143d11e18b2865a5859bedfab65` |
| `componentes/modal/modal.guia.md` | `f08652b787ba9bccb00b38cf1df29a0a8ebaa532` |
| `componentes/modal/modal.android.md` | `a04ec3356c02056b9b19d65b088803a9d5f285fd` |
| `tokens/componentes/modal.tokens.json` | `6abb98042e2bad643d618099023f4add9609d531` |
