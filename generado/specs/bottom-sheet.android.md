# BottomSheet · Android

**Versión del contrato:** 0.4.0 · **Categoría:** containers · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** XML, Jetpack Compose

## Propósito y alcance

Muestra opciones, un formulario corto o el detalle de algo sin salir de la pantalla, en una hoja que sube desde el borde inferior y bloquea lo de detrás hasta que se cierra.

> **Borrador.** Propuesta de /dsdd del 16/11/2026, pendiente de revisar por Diseño y Desarrollo. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El BottomSheet muestra opciones, un formulario corto o el detalle de algo sin salir de la pantalla. Sube desde el borde inferior en una hoja, con un velo que oscurece y bloquea lo de detrás, y se cierra arrastrándola hacia abajo, con cerrar, volviendo o pulsando el velo. Solo existe en las apps: en web, esta superficie es el Drawer.

Si lo que se pide es una decisión que no se puede deshacer, no es una hoja: es un Modal. Si el aviso puede convivir con lo que se está haciendo, es un Alert, o un Toast si se va solo. Si es un proceso de varios pasos, es una página.

```ejemplo
default title close actions: Filtrar
```

Esta spec se genera desde `componentes/bottom-sheet/bottom-sheet.contrato.json`, `componentes/bottom-sheet/bottom-sheet.guia.md`, `componentes/bottom-sheet/bottom-sheet.android.md`, `tokens/componentes/bottom-sheet.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

Los casos de las apps de Coppel: filtrar la lista de productos (precio, marcas, color, tallas), elegir la talla o la cantidad de un producto, confirmar lo que se acaba de agregar al carrito con su resumen, ordenar una lista («Relevancia», «Menor precio»), ofrecer las acciones de un producto (compartir, guardar), abrir un menú secundario de destinos, ver el detalle de un producto sin perder la lista, sugerir productos que van juntos («Cómpralos juntos») y llenar un formulario corto, como agregar una dirección de entrega o elegir la forma de pago. Nunca hay dos hojas a la vez: si una elección lleva a otra, la segunda sustituye a la primera o va dentro, en el contenido.

### Cuándo usarlo

```ejemplo
default title close actions: Elige tu talla
```

- Para elegir entre opciones, filtrar, llenar un formulario corto o ver el detalle de algo sin salir de la pantalla.
- `data.title` con lo que se hace en la hoja, en palabras de quien la lee.
- Si la abre un botón para hacer una tarea, `data.title` la nombra con el verbo y el objeto de ese botón: «Elegir talla» abre «Elige tu talla».
- Un solo Button `primary` en las acciones, con el verbo de lo que pasa («Ver resultados»).
- `dismissible` salvo que haya que elegir una de las acciones para seguir.
- Devolver el foco al elemento que la abrió al cerrarse.

### Cuándo no usarlo

```ejemplo
default title close: Eliminar domicilio
```

- Para confirmar algo que no se puede deshacer, como eliminar un domicilio: eso es un Modal con `accessibility.urgent`.
- Para un aviso que no detiene a quien lo lee: eso es un Alert, o un Toast si se va solo.
- Una hoja encima de otra hoja, o encima de un Modal.
- Un proceso de varios pasos o con navegación propia: eso es una página.
- Para leer un texto largo: eso es una página.
- Acciones que no dicen qué hacen, como «Aceptar» a secas.
- Cerrarla sola, sin que la persona lo pida.
- Sin `dismissible` y sin acciones: no habría forma de salir.

## Anatomía

```ejemplo
default title close actions: Filtrar
```

1. **Velo** (`scrim`): cubre la pantalla por encima de la hoja con `bottom-sheet.scrim.bg`, en la capa `bottom-sheet.scrim.layer`. Con `config.dismissible`, pulsarlo cierra.
2. **Contenedor** (`container`): la hoja, pegada al borde inferior, con `bottom-sheet.bg`, el borde `bottom-sheet.border` de `bottom-sheet.border-width`, `bottom-sheet.radius` en las dos esquinas de arriba y la sombra `bottom-sheet.shadow`, en la capa `bottom-sheet.layer`. Ocupa el ancho de la pantalla hasta `bottom-sheet.max-width`. Su alto se ajusta al contenido y crece hasta dejar `bottom-sheet.top-margin` libre arriba; a partir de ahí, solo se desplaza el contenido. Relleno: `bottom-sheet.padding-top`, que sin asa pasa a `bottom-sheet.padding-top-without-handle`, `bottom-sheet.padding-horizontal` y `bottom-sheet.padding-bottom`, más la zona segura del sistema; cabecera, contenido y acciones se separan `bottom-sheet.gap`.
3. **Asa** (`handle`): con `config.dismissible`, una barra de `bottom-sheet.handle.width` por `bottom-sheet.handle.height`, con `bottom-sheet.handle.bg` y `bottom-sheet.handle.radius`, centrada arriba y separada de la cabecera `bottom-sheet.handle-gap`. Dice que la hoja se arrastra; no se pulsa.
4. **Título** (`title`): `data.title`, alineado al inicio, con `bottom-sheet.title.typography` y `bottom-sheet.title.text`. Es el nombre accesible.
5. **Cerrar** (`close`): con `config.dismissible`, a la derecha del título y separado de él `bottom-sheet.header-gap`. Es un IconButton `tertiary-neutral` de tamaño `md`, con sus tokens.
6. **Contenido** (`content`): lo que pone quien usa el componente: una lista, un formulario, un texto, un resumen. Si hace falta una explicación bajo el título, es un Text al principio del contenido. Es lo único que se desplaza si la hoja no cabe.
7. **Acciones** (`actions`): los Button de la decisión, de tamaño `lg`, apilados a todo el ancho y separados `bottom-sheet.actions-gap`. Se quedan fijos al pie mientras el contenido se desplaza.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `scrim` | container | Siempre | Sí | La capa que cubre la pantalla por encima de la hoja, oscurece lo de detrás y lo bloquea. Con config.dismissible, pulsarla cierra la hoja. |
| `container` | container | Siempre | No | La hoja, pegada al borde inferior y a todo el ancho de la pantalla, con su fondo, su borde, el radio en las dos esquinas de arriba y su sombra. Su alto se ajusta al contenido hasta dejar libre la parte de arriba de la pantalla; a partir de ahí solo se desplaza el contenido. |
| `handle` | indicator | Con `config.dismissible` | No | La barra corta centrada arriba de la hoja: dice que la hoja se arrastra hacia abajo para cerrarla. No se pulsa: cerrar hace lo mismo con un solo toque. |
| `title` | text | Con `data.title` | No | El título: dice de qué trata la hoja y es su nombre accesible. |
| `close` | control | Con `config.dismissible` | Sí | Es un IconButton tertiary-neutral md con el icono close, a la derecha del título: cierra la hoja. |
| `content` | slot | Opcional | No | Lo que pone quien usa el componente debajo de la cabecera: una lista de opciones, un filtro, un formulario corto, el resumen de un producto. Es lo único que se desplaza si no cabe. |
| `actions` | slot | Opcional | No | Los Button de la decisión, al pie y siempre a la vista aunque el contenido se desplace: uno o dos, como mucho tres, con un solo primary. Apilados, a todo el ancho y con el primary arriba. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, plp-filters-sheet).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `title` | string | — | — | No | `title` | — | Título de la hoja: de qué trata o qué se elige («Filtrar», «Elige tu talla»). Es su nombre accesible. Como mucho, 6 palabras. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `open` | boolean | `false` | `onClose` | `close` | Si la hoja está en pantalla. La abre quien usa el componente; la persona la cierra con cerrar, arrastrándola hacia abajo, con el gesto o el botón de volver, o pulsando el velo: pasa a false y se emite onClose. Su valor lo guarda quien usa el componente. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `dismissible` | boolean | — | `true` | No | `close` | — | Se puede cerrar sin usar una acción: pinta el asa y cerrar, y arrastrar hacia abajo, volver y pulsar el velo la cierran. Sin él, solo se sale con una de las acciones. |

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
| `label` | string | — | — | No | — | — | Nombre accesible cuando la hoja no tiene data.title. Con título, el nombre es el título. |
| `closeLabel` | string | — | `Cerrar` | No | `close` | — | Nombre accesible del botón de cerrar, que solo lleva icono. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onClose` | event · lleva `none` | — | — | No | — | — | Se emite cuando la persona cierra la hoja sin usar una acción: cerrar, arrastrarla hacia abajo, volver o el velo. Es el aviso de cambio de bindings.open. Las acciones avisan con su propio onPress. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `bindings.open` = `true` | al menos una de `data.title`, `accessibility.label` | error | Una hoja abierta necesita nombre accesible: data.title o, si no tiene título, accessibility.label. |

## Variantes y jerarquías

No tiene variantes: lo que cambia entre una hoja de filtros, una de tallas y una de resumen es el contenido, que pone quien la usa. La jerarquía va en las acciones, que llevan la de sus Button: un `primary` arriba y, si hace falta, un `secondary` o un `tertiary` debajo.

## Estados

| Estado | Qué pasa |
|---|---|
| Abierta | `bindings.open` en `true`: el velo aparece y la hoja sube desde el borde con `bottom-sheet.transition-duration` y `bottom-sheet.transition-easing-enter`. El foco pasa dentro y lo de detrás deja de responder. |
| Arrastrando | Con `config.dismissible`, la hoja sigue al dedo hacia abajo. Si se suelta pasada la mitad de su alto, o con un gesto rápido, se cierra; si no, vuelve a su sitio. Hacia arriba no crece. |
| Cerrada | La persona cierra sin usar una acción (cerrar, arrastrar, volver o el velo): se emite `onClose`, `bindings.open` pasa a `false` y la hoja baja con `bottom-sheet.transition-easing-exit`. El foco vuelve al elemento que la abrió. Una acción también la cierra, y avisa con su propio `onPress`. |
| Hover, pulsado y foco | Solo en cerrar y en los Button de las acciones, con los suyos: los de un IconButton `tertiary-neutral` y los de cada Button. |
| Sin `dismissible` | No hay asa ni cerrar, y ni el arrastre, ni volver, ni el velo la cierran: solo se sale con una acción. |

Con movimiento reducido del sistema, la hoja aparece y desaparece sin desplazarse.

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `bottom-sheet.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo de la hoja. |
| `bottom-sheet.border.default` | color | `border.default` | #8C8C8C | #8C8C8C | Borde de la hoja. En Coppel Dark es lo que la separa del velo: la hoja da 1,43:1 contra el fondo velado y el borde, 5,78:1. |
| `bottom-sheet.title.text.default` | color | `text.heading.default` | #081754 | #E3E3E3 | Color del título. |
| `bottom-sheet.title.typography` | typography | `typography.subheader.1` | Sharp Sans Disp No2 · 20px / 1.3 · 600 | Sharp Sans Disp No2 · 20px / 1.3 · 600 | Estilo del título: subheader 1, el del título del Modal. |
| `bottom-sheet.handle.bg.default` | color | `border.default` | #8C8C8C | #8C8C8C | Color del asa: 3,36:1 sobre la hoja en Coppel Light y 4,04:1 en Coppel Dark. |
| `bottom-sheet.handle.width` | dimension | `spacing.32` | 32px | 32px | Ancho del asa. |
| `bottom-sheet.handle.height` | dimension | `spacing.4` | 4px | 4px | Alto del asa. |
| `bottom-sheet.handle.radius` | dimension | `rounded.full` | 999px | 999px | Radio del asa: extremos redondos. |
| `bottom-sheet.scrim.bg.default` | color | `surface.overlay` | #000000 · 50 % | #000000 · 50 % | Color del velo. |
| `bottom-sheet.scrim.layer` | number | `layer.overlay` | 1300 | 1300 | Orden de apilado del velo. |
| `bottom-sheet.max-width` | dimension | `size.dialog.lg` | 640px | 640px | Ancho máximo de la hoja: con el teléfono en horizontal queda centrada. |
| `bottom-sheet.top-margin` | dimension | `spacing.56` | 56px | 56px | Distancia mínima de la hoja al borde de arriba de la pantalla cuando el contenido la llena: lo de detrás se sigue viendo. |
| `bottom-sheet.padding-top` | dimension | `spacing.8` | 8px | 8px | Relleno de arriba, encima del asa. |
| `bottom-sheet.padding-top-without-handle` | dimension | `spacing.24` | 24px | 24px | Relleno de arriba cuando la hoja no lleva asa: el mismo que abajo. |
| `bottom-sheet.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | Relleno a izquierda y derecha. |
| `bottom-sheet.padding-bottom` | dimension | `spacing.24` | 24px | 24px | Relleno de abajo, que se suma a la zona segura del sistema. |
| `bottom-sheet.handle-gap` | dimension | `spacing.8` | 8px | 8px | Separación entre el asa y la cabecera. |
| `bottom-sheet.gap` | dimension | `spacing.16` | 16px | 16px | Separación entre la cabecera, el contenido y las acciones. |
| `bottom-sheet.header-gap` | dimension | `spacing.12` | 12px | 12px | Separación entre el título y cerrar. |
| `bottom-sheet.actions-gap` | dimension | `spacing.12` | 12px | 12px | Separación entre los Button de las acciones, como en el Modal. |
| `bottom-sheet.radius` | dimension | `rounded.lg` | 16px | 16px | Radio de las dos esquinas de arriba de la hoja; las de abajo van a escuadra. |
| `bottom-sheet.border-width` | dimension | `border-width.1` | 1px | 1px | Grosor del borde de la hoja. |
| `bottom-sheet.shadow` | shadow | `elevation.overlay` | 0px 16px 32px 0px #000000 · 30 % | 0px 16px 32px 0px #000000 · 30 % | Sombra de la hoja sobre el velo. |
| `bottom-sheet.layer` | number | `layer.modal` | 1400 | 1400 | Orden de apilado de la hoja, encima del velo. |
| `bottom-sheet.transition-duration` | duration | `motion.duration.slow` | 300ms | 300ms | Duración de la entrada y la salida: la hoja recorre más pantalla que la caja del Modal. |
| `bottom-sheet.transition-easing-enter` | cubicBezier | `motion.easing.enter` | cubic-bezier(0, 0, 0.58, 1) | cubic-bezier(0, 0, 0.58, 1) | Curva de entrada. |
| `bottom-sheet.transition-easing-exit` | cubicBezier | `motion.easing.exit` | cubic-bezier(0.42, 0, 1, 1) | cubic-bezier(0.42, 0, 1, 1) | Curva de salida. |

## Contenido

Guía de voz: contenido/escritura. Límites: `title`, como mucho 6 palabras.

## Accesibilidad

- **Rol:** `dialog`, anunciado como modal: lo de detrás queda fuera del alcance del lector de pantalla y del teclado.
- **Nombre:** el título (`data.title`), que además se anuncia como encabezado. Si no hay, `accessibility.label`; una restricción del contrato lo exige.
- **Foco al abrir:** al título, para que se lea desde el principio; sin título, al primer elemento que se puede usar.
- **Orden de lectura:** título, cerrar, contenido y acciones, el orden en que se ven. El asa no es un control: en Android no se anuncia, y en iOS la pinta y la anuncia el sistema.
- **Foco atrapado:** con teclado físico, Tab y Mayús+Tab recorren solo lo de dentro y dan la vuelta.
- **Foco al cerrar:** vuelve al elemento que la abrió; si ya no existe, a uno lógico de la pantalla.
- **Arrastre con alternativa (WCAG 2.5.7):** todo lo que hace el arrastre lo hace también un solo toque: cerrar, el velo y volver cierran. La hoja no cambia de alto arrastrándola, así que no hay otra función que necesite alternativa.
- **Volver**, el gesto o el botón de Android y el gesto de escape de VoiceOver, cierran con `config.dismissible`. Escape, con teclado físico.
- **Cerrar** solo lleva icono: su nombre accesible es `accessibility.closeLabel`, y su área es la del IconButton.
- **Nunca se cierra sola:** la persona decide cuándo sale.
- **Contraste**, medido con la fórmula de WCAG 2.2 sobre la hoja (`surface.raised`):

| Pareja | Coppel Light | Coppel Dark | Mínimo |
|---|---|---|---|
| Título (`text.heading.default`) | 16,65:1 | 10,58:1 | 4,5:1 |
| Asa (`border.default`) | 3,36:1 | 4,04:1 | 3:1 |
| Límite de la hoja contra el fondo velado: su fondo en Light, su borde en Dark | 4,81:1 | 5,78:1 | 3:1 |

- La hoja se separa del fondo velado por su fondo en Coppel Light y por su borde (`border.default`) en Coppel Dark. La otra pareja de cada tema da 1,43:1: por eso el borde va en los dos.
- Comprobado con `validar.mjs` y con una medida aparte desde los semánticos. No se ha probado con lector de pantalla: esta guía no certifica el componente.

### En Android

- **Nivel WCAG:** AA · **Lector de pantalla:** TalkBack

**Interacción**

- Al abrirse, TalkBack anuncia la ventana con su título y pone el foco en el título; lo de detrás no se alcanza.
- Deslizar recorre título, cerrar, contenido y acciones; doble toque activa.
- Cerrar con un toque hace lo mismo que arrastrar la hoja hacia abajo (WCAG 2.5.7).
- Con teclado físico: Tab recorre lo de dentro y Escape cierra con `config.dismissible`.

**Lector de pantalla**

- El título es el nombre de la ventana (`paneTitle` en Compose, el título del diálogo en XML) y se marca como encabezado.
- El asa no se anuncia.
- Al cerrarse, el foco vuelve a la vista que la abrió.
- Cerrar se anuncia con `accessibility.closeLabel` y «botón».

**Propiedades de accesibilidad**

- Título de la ventana.
- Descripción de contenido de cerrar.

## Reglas: siempre y nunca

### Siempre

- Para elegir entre opciones, filtrar, llenar un formulario corto o ver el detalle de algo sin salir de la pantalla.
- data.title con lo que se hace en la hoja, en palabras de quien la lee.
- Si la abre un botón para hacer una tarea, data.title la nombra con el verbo y el objeto de ese botón: «Elegir talla» abre «Elige tu talla».
- Un solo Button primary en las acciones, con el verbo de lo que pasa («Ver resultados»).
- dismissible salvo que haya que elegir una de las acciones para seguir.
- Devolver el foco al elemento que la abrió al cerrarse.

### Nunca

- Para confirmar algo que no se puede deshacer, como eliminar un domicilio: eso es un Modal con accessibility.urgent.
- Para un aviso que no detiene a quien lo lee: eso es un Alert, o un Toast si se va solo.
- Una hoja encima de otra hoja, o encima de un Modal.
- Un proceso de varios pasos o con navegación propia: eso es una página.
- Para leer un texto largo: eso es una página.
- Acciones que no dicen qué hacen, como «Aceptar» a secas.
- Cerrarla sola, sin que la persona lo pida.
- Sin dismissible y sin acciones: no habría forma de salir.

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML | beta | 0.1.0 | 16/11/2026 | BottomSheetDialogFragment de Material Components para Android (tema Material 3), con un layout propio del DS |
| Jetpack Compose | beta | 0.1.0 | 16/11/2026 | ModalBottomSheet de Material 3 para Compose, con el asa y la cabecera del DS |

#### Cómo se llama cada parte del contrato

| Contrato | XML (BottomSheetDialogFragment) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` de la vista raíz | `Modifier.testTag` del contenido de la hoja |
| `data.title` | Texto del título del layout del DS | Parámetro `title` de `DsBottomSheet` |
| `bindings.open` | `show()` y `dismiss()` del `BottomSheetDialogFragment` | Se pinta mientras `open` es `true`; `onDismissRequest` avisa de que la persona la cierra |
| `config.dismissible` | `isCancelable`, `behavior.isDraggable`, el asa y la cruz de cerrar | `sheetState` con `confirmValueChange`, `ModalBottomSheetProperties(shouldDismissOnBackPress)`, el asa y la cruz, por confirmar |
| `accessibility.label` | `contentDescription` de la raíz cuando no hay título | `Modifier.semantics { paneTitle = … }` cuando no hay título |
| `accessibility.closeLabel` | `contentDescription` del IconButton de cerrar | `label` del `DsIconButton` de cerrar |
| `events.onClose` | `onCancel` del `BottomSheetDialogFragment` | `onDismissRequest`, que `DsBottomSheet` pasa a `onClose` |

#### Solo en esta plataforma

- **Una sola altura.** XML: `behavior.skipCollapsed = true` y `state = STATE_EXPANDED`, con la hoja en `WRAP_CONTENT`. Compose: `rememberModalBottomSheetState(skipPartiallyExpanded = true)`. La hoja no pasa por la media pantalla de Material 3.
- **El tope de arriba** es `bottom-sheet.top-margin`: en XML, `behavior.maxHeight` es el alto de la ventana menos ese tope; en Compose, `Modifier.heightIn(max = …)` en el contenido de la hoja, por confirmar.
- **Sin `dismissible`**, la hoja no se arrastra: `behavior.isDraggable = false` en XML, y en Compose `confirmValueChange` rechaza el estado `Hidden`.

#### Área táctil y texto

- Cerrar es un IconButton `md`: se ve más pequeño y su área táctil, 48 × 48 dp, la amplía sin crecer.
- Los Button de las acciones tienen su propia área, la del Button `lg`.
- El asa no se pulsa: no tiene área táctil propia. La hoja se arrastra desde toda la cabecera.
- El texto escala en sp con el tamaño de fuente del sistema; la hoja crece en alto hasta su tope y entonces solo se desplaza el contenido.

#### Reglas de la plataforma

- Los colores, el radio, el borde y la sombra salen de los tokens `bottom-sheet.*`; el velo, de `bottom-sheet.scrim.bg`, en `scrimColor` (Compose) y sustituyendo al atenuado de la ventana (XML).
- El asa es la del DS, con `bottom-sheet.handle.*`: en Compose se pasa en `dragHandle`, y en XML, una vista propia en el layout en lugar de `BottomSheetDragHandleView`, que se anuncia como botón. Se marca como no importante para la accesibilidad.
- La hoja ocupa el ancho de la pantalla hasta `bottom-sheet.max-width`, centrada en horizontal (`sheetMaxWidth` en Compose, por confirmar).
- El relleno de abajo suma la zona segura de la barra de navegación del sistema (`WindowInsets.navigationBars`), y las acciones se quedan encima del teclado cuando hay un campo en el contenido.
- El botón y el gesto de volver cierran la hoja con `config.dismissible`, y no hacen nada sin él.
- Con las animaciones del sistema desactivadas, la hoja aparece sin desplazarse.

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`bottom-sheet.scrim.bg.default` → `@color/bottom_sheet_scrim_bg_default`). Cada ficha enseña solo los de su tecnología.

#### XML · Uso

```kotlin
DsBottomSheetFragment.nuevo(
    title = getString(R.string.filtrar),
    dismissible = true,
).apply {
    contenido = { contenedor -> layoutInflater.inflate(R.layout.filtros_plp, contenedor, true) }
    acciones(primaria = getString(R.string.ver_resultados), secundaria = getString(R.string.cancelar))
    alPulsarPrimaria = { aplicarFiltros() }
}.show(parentFragmentManager, "plp-filters-sheet")
```

#### XML · Hoja

```kotlin
class DsBottomSheetFragment : BottomSheetDialogFragment(R.layout.ds_bottom_sheet) {
    override fun onStart() {
        super.onStart()
        val dismissible = requireArguments().getBoolean("dismissible", true)
        isCancelable = dismissible
        dialog?.window?.setDimAmount(0f)                                       // el velo es bottom-sheet.scrim.bg, no el atenuado del sistema
        (dialog as BottomSheetDialog).behavior.apply {
            skipCollapsed = true                                               // una sola altura
            state = BottomSheetBehavior.STATE_EXPANDED
            isDraggable = dismissible
            maxHeight = resources.displayMetrics.heightPixels - resources.getDimensionPixelSize(R.dimen.bottom_sheet_top_margin)
        }
    }
}
```

#### Jetpack Compose · Uso

```kotlin
if (abierta) DsBottomSheet(
    title = "Filtrar",
    onClose = { abierta = false },
    actions = {
        DsButton("Ver resultados", onPress = { aplicarFiltros() }, size = DsButtonSize.Lg, modifier = Modifier.fillMaxWidth())
        DsButton("Cancelar", onPress = { abierta = false }, variant = DsButtonVariant.Secondary, size = DsButtonSize.Lg, modifier = Modifier.fillMaxWidth())
    },
) {
    FiltrosPlp()
}
```

#### Jetpack Compose · Componente

```kotlin
@Composable
fun DsBottomSheet(
    onClose: () -> Unit,
    modifier: Modifier = Modifier,
    title: String? = null,
    dismissible: Boolean = true,
    label: String? = null,
    closeLabel: String = "Cerrar",
    actions: @Composable ColumnScope.() -> Unit = {},
    content: @Composable ColumnScope.() -> Unit,
) {
    val estado = rememberModalBottomSheetState(
        skipPartiallyExpanded = true,                                          // una sola altura
        confirmValueChange = { dismissible || it != SheetValue.Hidden },
    )
    ModalBottomSheet(
        onDismissRequest = onClose,
        sheetState = estado,
        sheetMaxWidth = DsTokens.BottomSheetMaxWidth,
        shape = RoundedCornerShape(topStart = DsTokens.BottomSheetRadius, topEnd = DsTokens.BottomSheetRadius),
        containerColor = DsTokens.BottomSheetBgDefault,
        scrimColor = DsTokens.BottomSheetScrimBgDefault,                             // bottom-sheet.scrim.bg
        dragHandle = if (dismissible) ({ DsAsa() }) else null,                 // bottom-sheet.handle.*, sin semántica de botón
        properties = ModalBottomSheetProperties(shouldDismissOnBackPress = dismissible),
        modifier = modifier.border(DsTokens.BottomSheetBorderWidth, DsTokens.BottomSheetBorderDefault, RoundedCornerShape(topStart = DsTokens.BottomSheetRadius, topEnd = DsTokens.BottomSheetRadius))
            .semantics { paneTitle = title ?: label.orEmpty() },
    ) {
        Column(Modifier.padding(horizontal = DsTokens.BottomSheetPaddingHorizontal)
            .padding(top = if (dismissible) 0.dp else DsTokens.BottomSheetPaddingTopWithoutHandle, bottom = DsTokens.BottomSheetPaddingBottom) // con asa, el de arriba lo pone DsAsa
            .windowInsetsPadding(WindowInsets.navigationBars), verticalArrangement = Arrangement.spacedBy(DsTokens.BottomSheetGap)) {
            Cabecera(title, dismissible, closeLabel, onClose)                  // título (encabezado) y DsIconButton tertiary-neutral md
            Column(Modifier.weight(1f, fill = false).verticalScroll(rememberScrollState()), content = content)
            Column(verticalArrangement = Arrangement.spacedBy(DsTokens.BottomSheetActionsGap), content = actions)
        }
    }
}
```

## Traducción a Figma

Component set `BottomSheet`.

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

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `bottom-sheet`: 25 variables, una por token de «Tokens autorizados» salvo los 2 que son sombra o tipografía compuesta, que en Figma son estilos de Foundations. Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 16/11/2026 · **Un componente solo de apps.** el responsable del DSDD decidió el 15/11/2026, tras leer el Drawer 3.0 de web, que la hoja de las apps y el panel de web son dos componentes: el BottomSheet, aquí, y el Drawer, solo de web. Web va en `not-applicable`. Los nombres que pueden compartir (`title`, `open` con `onClose`, `dismissible`, `scrim`, `content`, `actions`) son los del Modal, para que el Drawer los herede.
- 16/11/2026 · **Una sola altura, ajustada al contenido.** La hoja crece con su contenido hasta dejar `bottom-sheet.top-margin` libre arriba, y entonces se desplaza el contenido. Sin alturas intermedias (la media pantalla de Material 3 y el `.medium` de iOS): con una, el contenido largo se abre cortado y hay que arrastrar para verlo, y el arrastre hacia arriba necesitaría su propia alternativa de un toque (WCAG 2.5.7). Es lo que pedía producción: «el espacio se adaptará al alto del contenido» en Android, y en iOS, ajustar con el auto layout y no cambiar el alto a mano. Material 3 lo permite con `skipPartiallyExpanded`, e iOS, con una altura propia en `.presentationDetents`.
- 16/11/2026 · **`dismissible` como en el Modal**, con una salida más: arrastrar hacia abajo. Agrupa las salidas sin decidir, como pedía la nota de iOS de producción («debe poder cerrarse mediante gesto y botón cerrar accesible»). Sin él no hay asa ni cerrar. Producción tenía cerrar como interruptor suelto (`Close`); suelto, permitía una hoja que se arrastra pero no tiene salida de un toque.
- 16/11/2026 · **El asa no se pulsa.** Dice que la hoja se arrastra, y solo aparece cuando se puede arrastrar. Con una sola altura, pulsarla solo podría cerrar, y eso ya lo hace cerrar con su nombre: un segundo control con la misma función, sin nombre visible, confunde al lector de pantalla. Va en `border.default`, que da 3:1 sobre la hoja en los dos temas, aunque no se pulse. El contenedor de 40 px de producción para arrastrar lo da el relleno de la cabecera: se arrastra desde toda la cabecera, no solo desde la barra.
- 16/11/2026 · **Cerrar es un IconButton `tertiary-neutral` `md`**, como en el Modal, y no lleva tokens propios (regla 31): toma los del IconButton, también su área táctil, que fija el documento de cada plataforma.
- 16/11/2026 · **El contenido y las acciones son partes `slot`**, como en el Modal: las variantes de contenido de producción (`Filtros`, `SelectSize`, `agregado`, `List`, `TextContent`, «Cómpralos juntos», el acordeón) son casos de uso, no variantes. Las acciones son Button `lg` apilados a todo el ancho, con el `primary` arriba, y se quedan al pie mientras el contenido se desplaza, como en producción. Hasta tres, como permitía Android (`showTerteary`). Cómo se da el contenido de un slot no lo dice la norma: va a `openQuestions`.
- 16/11/2026 · **Sin «Atrás» dentro de la hoja.** iOS de producción tenía una acción de volver con chevrón para navegar por niveles. En Android, volver ya cierra la hoja, y dos «volver» que hacen cosas distintas se contradicen. Un filtro con niveles se resuelve con un Accordion en el contenido, como hace la hoja de filtros de producción; un proceso con pasos es una página.
- 16/11/2026 · **El título va alineado al inicio**, con cerrar a la derecha, como en el Modal y en el Drawer de web, y no centrado como en producción: un título de dos líneas centrado se lee peor. Lleva `typography.subheader.1`, el del Modal, que en el móvil es de 18, el tamaño de producción.
- 16/11/2026 · **El velo es `surface.overlay`, en `layer.overlay`, y la hoja va en `layer.modal`, encima**, como en el Modal. No hacía falta un semántico nuevo: en el DatePicker faltó el token de componente, no el rol. En iOS el velo y el asa los pinta el sistema (documento de iOS).
- 16/11/2026 · **Un borde de 1 px en la hoja, `border.default`, en los dos temas.** Medido desde los semánticos: en Coppel Dark la hoja (`surface.raised`) da 1,43:1 contra el fondo velado al 50 % y la sombra negra no se ve sobre negro; el borde da 5,78:1 contra el fondo velado. En Coppel Light la hoja ya da 4,81:1. Es la misma medida y la misma decisión que en el Modal.
- 16/11/2026 · **El radio, `rounded.lg` arriba y a escuadra abajo**, como el Modal, el Drawer de web y producción (16).
- 16/11/2026 · **Ancho máximo `size.dialog.lg`**, el mismo que el Modal `lg`: con el teléfono en horizontal, una hoja a todo el ancho deja líneas demasiado largas, y Material 3 la limita igual.
- 16/11/2026 · **`motion.duration.slow` para entrar y salir**, un paso más que el Modal: la hoja recorre más pantalla.
- 16/11/2026 · **Los casos de producción que no son una hoja.** Confirmar que se elimina un domicilio pide una respuesta que no se puede deshacer: es un Modal con `accessibility.urgent`, como dice su guía. Las notificaciones no intrusivas son un Toast o un Alert. Producción las ponía en una hoja porque no tenía esos componentes.
- 17/11/2026 · **El título, de seis palabras como mucho (`data.title`, `maxWords`).** Dice de qué trata la hoja en una línea; lo demás va en el contenido.
- 18/11/2026 · **La hoja de acciones no es un componente** (CDS-T22). En Android, la lista de opciones que sube desde abajo es este BottomSheet con ListItem dentro, una composición. En iOS se usa la del sistema (`.confirmationDialog`), que la pinta iOS y no se personaliza.
- 04/12/2026 · **El título nombra la tarea del botón que la abrió** (UX Movement, «Tarjeta de acción del panel de control», 02/12/2026; contrastado con Carbon y Atlassian). Carbon pide la etiqueta del botón como título del modal; Atlassian, que el botón principal refleje el título. Se pide el mismo verbo y el mismo objeto, no las mismas palabras: el título se conjuga o nombra el elemento. Igual en el Modal, el Drawer y el BottomSheet, que son la misma familia de superficies.
- 16/12/2026 · **Sin asa, más relleno arriba** (CDS-T76): `padding-top` son 8 porque encima de la cabecera va el asa. Sin `config.dismissible` no hay asa y el título quedaba a 8 del borde, pegado al radio. Ahora son 24, los de abajo (`bottom-sheet.padding-top-without-handle`).
- 16/12/2026 · **Los ejemplos enseñan contenidos distintos** (CDS-T76, evaluación de Iván): en Figma todas las hojas llevaban un grupo de radios, y parecía que el componente fuera eso. El contenido es un hueco, también en Figma.
- 16/12/2026 · **Sin una parte de descripción** (CDS-T76): el contenido empieza justo debajo del título, y un Text ahí hace lo mismo sin otra propiedad.

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 16/11/2026 | Beta | Primera versión, desde el BottomSheet de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 09/12/2026 | Beta | Nombres de token del código de ejemplo, los que genera `herramientas/tokens` (CDS-T116, F3) |
| 0.4.0 | 16/12/2026 | Beta | Sin asa, el relleno de arriba es `bottom-sheet.padding-top-without-handle` (CDS-T76) |

## Contrato completo · JSON

Contenido íntegro de `componentes/bottom-sheet/bottom-sheet.contrato.json`, con SHA-1 `0429b225aaaf49d67275ef4bd12287f3f3b66cc3`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.1.0",
  "id": "bottom-sheet",
  "name": "BottomSheet",
  "version": "0.4.0",
  "category": "containers",
  "description": "Muestra opciones, un formulario corto o el detalle de algo sin salir de la pantalla, en una hoja que sube desde el borde inferior y bloquea lo de detrás hasta que se cierra.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "not-applicable",
    "android": "beta",
    "ios": "beta"
  },
  "notApplicable": {
    "web": "En web, esta superficie es el Drawer."
  },
  "anatomy": [
    {
      "name": "scrim",
      "kind": "container",
      "required": true,
      "interactive": true,
      "description": "La capa que cubre la pantalla por encima de la hoja, oscurece lo de detrás y lo bloquea. Con config.dismissible, pulsarla cierra la hoja."
    },
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "description": "La hoja, pegada al borde inferior y a todo el ancho de la pantalla, con su fondo, su borde, el radio en las dos esquinas de arriba y su sombra. Su alto se ajusta al contenido hasta dejar libre la parte de arriba de la pantalla; a partir de ahí solo se desplaza el contenido."
    },
    {
      "name": "handle",
      "kind": "indicator",
      "presentWhen": "config.dismissible",
      "description": "La barra corta centrada arriba de la hoja: dice que la hoja se arrastra hacia abajo para cerrarla. No se pulsa: cerrar hace lo mismo con un solo toque."
    },
    {
      "name": "title",
      "kind": "text",
      "presentWhen": "data.title",
      "description": "El título: dice de qué trata la hoja y es su nombre accesible."
    },
    {
      "name": "close",
      "kind": "control",
      "interactive": true,
      "presentWhen": "config.dismissible",
      "description": "Es un IconButton tertiary-neutral md con el icono close, a la derecha del título: cierra la hoja."
    },
    {
      "name": "content",
      "kind": "slot",
      "description": "Lo que pone quien usa el componente debajo de la cabecera: una lista de opciones, un filtro, un formulario corto, el resumen de un producto. Es lo único que se desplaza si no cabe."
    },
    {
      "name": "actions",
      "kind": "slot",
      "description": "Los Button de la decisión, al pie y siempre a la vista aunque el contenido se desplace: uno o dos, como mucho tres, con un solo primary. Apilados, a todo el ancho y con el primary arriba."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, plp-filters-sheet)."
  },
  "data": [
    {
      "name": "title",
      "type": "string",
      "description": "Título de la hoja: de qué trata o qué se elige («Filtrar», «Elige tu talla»). Es su nombre accesible.",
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
      "description": "Si la hoja está en pantalla. La abre quien usa el componente; la persona la cierra con cerrar, arrastrándola hacia abajo, con el gesto o el botón de volver, o pulsando el velo: pasa a false y se emite onClose. Su valor lo guarda quien usa el componente."
    }
  ],
  "config": [
    {
      "name": "dismissible",
      "type": "boolean",
      "default": true,
      "description": "Se puede cerrar sin usar una acción: pinta el asa y cerrar, y arrastrar hacia abajo, volver y pulsar el velo la cierran. Sin él, solo se sale con una de las acciones.",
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
        "description": "Nombre accesible cuando la hoja no tiene data.title. Con título, el nombre es el título."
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
      "description": "Se emite cuando la persona cierra la hoja sin usar una acción: cerrar, arrastrarla hacia abajo, volver o el velo. Es el aviso de cambio de bindings.open. Las acciones avisan con su propio onPress."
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
      "message": "Una hoja abierta necesita nombre accesible: data.title o, si no tiene título, accessibility.label."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para elegir entre opciones, filtrar, llenar un formulario corto o ver el detalle de algo sin salir de la pantalla.",
      "data.title con lo que se hace en la hoja, en palabras de quien la lee.",
      "Si la abre un botón para hacer una tarea, data.title la nombra con el verbo y el objeto de ese botón: «Elegir talla» abre «Elige tu talla».",
      "Un solo Button primary en las acciones, con el verbo de lo que pasa («Ver resultados»).",
      "dismissible salvo que haya que elegir una de las acciones para seguir.",
      "Devolver el foco al elemento que la abrió al cerrarse."
    ],
    "never": [
      "Para confirmar algo que no se puede deshacer, como eliminar un domicilio: eso es un Modal con accessibility.urgent.",
      "Para un aviso que no detiene a quien lo lee: eso es un Alert, o un Toast si se va solo.",
      "Una hoja encima de otra hoja, o encima de un Modal.",
      "Un proceso de varios pasos o con navegación propia: eso es una página.",
      "Para leer un texto largo: eso es una página.",
      "Acciones que no dicen qué hacen, como «Aceptar» a secas.",
      "Cerrarla sola, sin que la persona lo pida.",
      "Sin dismissible y sin acciones: no habría forma de salir."
    ]
  }
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/bottom-sheet/bottom-sheet.contrato.json` | `0429b225aaaf49d67275ef4bd12287f3f3b66cc3` |
| `componentes/bottom-sheet/bottom-sheet.guia.md` | `9db6ebfb2df1c0c3bd9689feca4d44ca1bc4b016` |
| `componentes/bottom-sheet/bottom-sheet.android.md` | `b2585cc462250391be7b7b3a949ea8d9e704ee7b` |
| `tokens/componentes/bottom-sheet.tokens.json` | `c23d3331085525994f9aadc101ad21b0ef488515` |
