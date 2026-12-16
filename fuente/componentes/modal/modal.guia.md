# Modal

## Definición

> **Borrador.** Propuesta de /dsdd del 14/11/2026, pendiente de revisar por Diseño y Desarrollo. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Modal detiene lo que se está haciendo para pedir una decisión, enseñar algo que no puede esperar o dar una ayuda que la persona pide y no cabe en la pantalla. Aparece en una caja encima de la pantalla, con un velo que oscurece y bloquea lo de detrás, y no se vuelve a la pantalla hasta que se cierra.

Si el aviso puede convivir con lo que se está haciendo, no es un modal: es un Alert, o un toast si se va solo. Si en el móvil lo que se ofrece son opciones para elegir, es un BottomSheet en las apps y un Drawer en la web. Si es un formulario largo o tiene varios pasos, es una página.

```ejemplo
default title close: ¿Eliminar “Sala Oslo”?
```

## Casos de uso

Cuatro casos reales de Coppel.com: confirmar que se elimina un producto del carrito («¿Quieres eliminar este producto?»), confirmar que se vacían los guardados, avisar de que se agregó un producto al carrito con su resumen y elegir la ciudad de entrega con dos campos. En las apps, avisar del resultado de un proceso que obligaba a esperar. Una ayuda con imagen que la persona pide, como dónde encontrar un dato en su tarjeta, se abre desde un Button `tertiary`: en un Modal `lg` en web y en un BottomSheet en las apps. Nunca hay dos modales a la vez: si una decisión lleva a otra, la segunda sustituye a la primera.

## Cuándo usarlo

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

## Cuándo no usarlo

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

## Estados

| Estado | Qué pasa |
|---|---|
| Abierto | `bindings.open` en `true`: el velo y la caja entran con `modal.transition-duration` y `modal.transition-easing-enter`, el foco pasa dentro y lo de detrás deja de responder. |
| Cerrado | La persona cierra sin decidir (cerrar, Escape, el gesto de volver o el velo): se emite `onClose`, `bindings.open` pasa a `false` y la caja sale con `modal.transition-easing-exit`. El foco vuelve al elemento que lo abrió. Una acción también lo cierra, y avisa con su propio `onPress`. |
| Hover, pulsado y foco | Solo en cerrar, con los del IconButton tertiary-neutral (`icon-button.tertiary-neutral.*`), y en los Button de las acciones, con los suyos. |
| Sin `dismissible` | No hay cerrar, y ni Escape ni el velo lo cierran: solo se sale con una acción o, en un proceso que obliga a esperar, cuando termina. |

Con movimiento reducido del sistema, la caja aparece sin desplazarse.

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
