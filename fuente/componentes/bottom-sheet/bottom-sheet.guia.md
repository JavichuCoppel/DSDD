# BottomSheet

## Definición

> **Borrador.** Propuesta de /dsdd del 16/11/2026, pendiente de revisar por Diseño y Desarrollo. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El BottomSheet muestra opciones, un formulario corto o el detalle de algo sin salir de la pantalla. Sube desde el borde inferior en una hoja, con un velo que oscurece y bloquea lo de detrás, y se cierra arrastrándola hacia abajo, con cerrar, volviendo o pulsando el velo. Solo existe en las apps: en web, esta superficie es el Drawer.

Si lo que se pide es una decisión que no se puede deshacer, no es una hoja: es un Modal. Si el aviso puede convivir con lo que se está haciendo, es un Alert, o un Toast si se va solo. Si es un proceso de varios pasos, es una página.

```ejemplo
default title close actions: Filtrar
```

## Casos de uso

Los casos de las apps de Coppel: filtrar la lista de productos (precio, marcas, color, tallas), elegir la talla o la cantidad de un producto, confirmar lo que se acaba de agregar al carrito con su resumen, ordenar una lista («Relevancia», «Menor precio»), ofrecer las acciones de un producto (compartir, guardar), abrir un menú secundario de destinos, ver el detalle de un producto sin perder la lista, sugerir productos que van juntos («Cómpralos juntos») y llenar un formulario corto, como agregar una dirección de entrega o elegir la forma de pago. Nunca hay dos hojas a la vez: si una elección lleva a otra, la segunda sustituye a la primera o va dentro, en el contenido.

## Cuándo usarlo

```ejemplo
default title close actions: Elige tu talla
```

- Para elegir entre opciones, filtrar, llenar un formulario corto o ver el detalle de algo sin salir de la pantalla.
- `data.title` con lo que se hace en la hoja, en palabras de quien la lee.
- Si la abre un botón para hacer una tarea, `data.title` la nombra con el verbo y el objeto de ese botón: «Elegir talla» abre «Elige tu talla».
- Un solo Button `primary` en las acciones, con el verbo de lo que pasa («Ver resultados»).
- `dismissible` salvo que haya que elegir una de las acciones para seguir.
- Devolver el foco al elemento que la abrió al cerrarse.

## Cuándo no usarlo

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

## Variantes y jerarquías

No tiene variantes: lo que cambia entre una hoja de filtros, una de tallas y una de resumen es el contenido, que pone quien la usa. La jerarquía va en las acciones, que llevan la de sus Button: un `primary` arriba y, si hace falta, un `secondary` o un `tertiary` debajo.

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

## Estados

| Estado | Qué pasa |
|---|---|
| Abierta | `bindings.open` en `true`: el velo aparece y la hoja sube desde el borde con `bottom-sheet.transition-duration` y `bottom-sheet.transition-easing-enter`. El foco pasa dentro y lo de detrás deja de responder. |
| Arrastrando | Con `config.dismissible`, la hoja sigue al dedo hacia abajo. Si se suelta pasada la mitad de su alto, o con un gesto rápido, se cierra; si no, vuelve a su sitio. Hacia arriba no crece. |
| Cerrada | La persona cierra sin usar una acción (cerrar, arrastrar, volver o el velo): se emite `onClose`, `bindings.open` pasa a `false` y la hoja baja con `bottom-sheet.transition-easing-exit`. El foco vuelve al elemento que la abrió. Una acción también la cierra, y avisa con su propio `onPress`. |
| Hover, pulsado y foco | Solo en cerrar y en los Button de las acciones, con los suyos: los de un IconButton `tertiary-neutral` y los de cada Button. |
| Sin `dismissible` | No hay asa ni cerrar, y ni el arrastre, ni volver, ni el velo la cierran: solo se sale con una acción. |

Con movimiento reducido del sistema, la hoja aparece y desaparece sin desplazarse.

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
