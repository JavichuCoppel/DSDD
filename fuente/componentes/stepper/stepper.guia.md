# Stepper

## Definición

> **Borrador.** Es una propuesta de /dsdd. No reproduce el stepper de producción: es la mejor versión que se puede construir con los semánticos actuales. Los casos que tiene que cubrir salen de la página Stepper de Web (la compra y el seguimiento de un pedido) y del Stepper de Android e iOS. Los nombres nativos marcados «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Stepper indica en qué paso de un proceso de varios pasos está la persona, cuáles ha completado y cuáles le faltan: los datos de entrega, la forma de pago y la confirmación de una compra, o el camino de un pedido hasta su domicilio. No se pulsa: informa. Cada paso es un StepperStep. Si la tarea del paso actual va por partes, el conector que sale de él enseña cuánto lleva (`state.stepProgress`).

```ejemplo
medio description: Entrega · Pago · Confirmación
```

Su vecino más parecido es el ProgressBar, que dice cuánto falta de una tarea con un porcentaje, sin nombrar sus partes. El Stepper nombra los pasos y dice cuál es el actual. Para ver secciones en cualquier orden están las pestañas y el Accordion.

## Casos de uso

- La compra, de la dirección de entrega a la confirmación: en fila, encima del formulario de cada paso.
- El seguimiento de un pedido («Confirmando», «Preparando», «En camino», «Entregado»): en columna, con la descripción de cada paso.
- Un alta o una solicitud de crédito con varias pantallas de datos.
- Un paso con una tarea larga dentro, como verificar la identidad o validar un pago: el conector del paso actual enseña cuánto lleva.

Va al principio de la página, debajo del título y encima del contenido del paso, y es el mismo en todas las páginas del proceso. La última página, la del resumen, también lo lleva: con ella la persona revisa antes de enviar.

## Cuándo usarlo

```ejemplo
inicio: Entrega · Pago · Confirmación
```

- Entre 2 y 6 pasos, con etiquetas cortas (de 1 a 3 palabras) y del mismo tipo: o todas con verbo en imperativo, o todas con nombre.
- Con 5 o 6 pasos en un teléfono, en columna: en fila no caben a la vez el indicador, el conector y la palabra más larga de cada etiqueta.
- El paso actual se marca con `state.currentStep` y se anuncia como el paso actual; los completados y los pendientes lo dicen con palabras, no solo con su color.
- Si la tarea del paso actual va por partes, su avance en `state.stepProgress`, con el porcentaje dicho para el lector de pantalla («en curso, 50%»).
- Encima del contenido del paso, al principio de la página, y el mismo en todas las páginas del proceso.
- Volver a un paso anterior es un botón o un enlace de la página, como «Regresar» o «Cambiar dirección», no el indicador.
- En fila para el proceso que la persona recorre; en columna si los pasos llevan descripción o si la persona sigue un estado, como el de un pedido.

## Cuándo no usarlo

```ejemplo
medio: Datos · Pago · Dirección · Envío · Factura · Revisión · Resumen
```

- Un solo paso, ni más de seis: con uno no hay proceso, y con más se pierde quien lo recorre; se agrupan pasos.
- El porcentaje de todo el proceso o una espera: eso es un ProgressBar o un Spinner; el Stepper solo da el avance dentro del paso actual.
- Avance en el último paso: no tiene conector, y terminar el proceso es completar su último paso.
- Secciones que se pueden ver en cualquier orden: eso son unas pestañas o un Accordion.
- Pasos pulsables para saltar adelante o atrás: el indicador informa, no navega.
- El error de un paso en el indicador: el error va junto al campo o en un Alert, en la página del paso.
- Iconos en unos pasos y números en otros: o todos llevan icono o ninguno.
- Para dividir en bloques un formulario largo de una sola página: eso son encabezados (Heading), numerados si ayuda.

## Variantes y jerarquías

```ejemplo
medio: Entrega · Pago · Confirmación
final vertical: Confirmando / 12 de noviembre · Preparando / 13 de noviembre · En camino / Llega el jueves · Entregado / Firma de recibido
medio sm: Entrega · Pago · Confirmación
medio progress: Datos · Entrega · Pago · Factura · Revisión · Confirmación
```

El Stepper no tiene variantes de jerarquía. Cambian la orientación (`config.orientation`) y el tamaño (`config.size`), y todos los pasos toman los mismos.

| Orientación | Dónde va la etiqueta | Cuándo |
|---|---|---|
| `horizontal` | Debajo de cada indicador, alineada a su inicio | El proceso que la persona recorre, como la compra. Por defecto |
| `vertical` | A la derecha del indicador, con la descripción debajo | Pasos con descripción, y el estado de algo que la persona sigue, como un pedido |

| Tamaño | Indicador | Etiqueta | Cuándo |
|---|---|---|---|
| `sm` | `stepper-step.size.sm.box` | `font-size.body.md` | Columnas estrechas, y el seguimiento de un pedido dentro de una tarjeta |
| `md` | `stepper-step.size.md.box` | `font-size.body.lg` | Por defecto |

Un paso puede llevar un icono (`data.icon` del StepperStep) en lugar del número, como el camión de la entrega. Si lo lleva uno, lo llevan todos.

**Cuántos pasos caben en fila.** Cada paso necesita a la vez el ancho de la palabra más larga de su etiqueta y el de su indicador con una línea de al menos 24 (60 en `sm` y 68 en `md`, con `stepper.gap.horizontal` entre los dos), y entre paso y paso va otra vez `stepper.gap.horizontal`. Si el contenedor no se lo da, el Stepper va en columna. En un teléfono, con 16 de margen a cada lado, quedan 380 de ancho útil en Android Compact y 388 en iPhone Air: 6 pasos no caben ni en `sm` (6 × 60 + 5 × 12 = 420), y 5, solo en `sm` y con palabras de hasta 66 («Entrega» mide 51; «Resumen», 59; «Confirmación», 89; medido en Figma con Sharp Sans en seminegrita). Por eso, con 5 o 6 pasos en un teléfono, columna. El texto más grande del sistema solo empeora la cuenta.

## Anatomía

```ejemplo
medio description: Entrega · Pago · Confirmación
```

1. **Lista** (`container`): la lista ordenada de pasos, en fila o en columna (`config.orientation`). Se anuncia como una lista con su nombre (`accessibility.label`).
2. **Pasos** (`steps`): de dos a seis StepperStep, en el orden del proceso, separados por `stepper.gap.horizontal` en fila, el mismo hueco que deja la línea a cada lado, y `stepper.gap.vertical` en columna. Cada uno lleva su indicador, su etiqueta y el conector hasta el siguiente, con el avance del paso actual si lo tiene; sus partes están en la guía del StepperStep.

## Estados

```ejemplo
inicio: Entrega · Pago · Confirmación
medio: Entrega · Pago · Confirmación
medio progress: Entrega · Pago · Confirmación
final: Entrega · Pago · Confirmación
```

`state.currentStep` dice cuál es el paso actual, desde 1, y de él sale el estado de cada paso (`state.status` del StepperStep):

| Estado del paso | Cuándo | Cómo se ve | Sin color |
|---|---|---|---|
| Completado (`complete`) | Antes del actual | Indicador relleno en `stepper-step.complete.bg.default` con la marca check; conector relleno hasta el siguiente | La marca check, y «completado» para el lector de pantalla |
| Actual (`current`) | El de `state.currentStep` | Indicador relleno con su número | El número sobre relleno, y `aria-current="step"` |
| Actual con avance (`current` y `state.stepProgress`) | El de `state.currentStep`, con su tarea en curso | Como el actual, y además el conector que sale de él se rellena con `stepper-step.current.progress` hasta el porcentaje y termina en un punto de `stepper-step.size.<tamaño>.progress-dot` en `stepper-step.current.progress-dot`; el resto, en `stepper-step.current.connector` | El porcentaje para el lector de pantalla: «en curso, 50%» |
| Pendiente (`pending`) | Después del actual | Indicador con contorno de `stepper-step.border-width` en `stepper-step.pending.border.default`, número y etiqueta en el texto secundario | Contorno sin relleno, y «pendiente» para el lector de pantalla |

El Stepper no tiene hover, foco, pulsado ni deshabilitado: no se pulsa. Tampoco tiene un estado de error ni de éxito por paso: el error se dice en la página del paso, y un paso terminado es completado.

## Accesibilidad

- Es una lista ordenada: en Web, `ol` con cada paso en un `li`, y con nombre (`accessibility.label`, «Pasos de la compra»). El lector de pantalla anuncia cuántos pasos hay y en cuál está cada uno.
- El paso actual lleva `aria-current="step"`. Los completados y los pendientes llevan su estado en texto oculto («completado», «pendiente»), porque `aria-current` solo marca el actual.
- El avance del paso actual se dice con palabras junto a `aria-current="step"`, en un texto oculto dentro del `li`: «Pago, paso actual, en curso, 50%». WAI-ARIA no tiene una propiedad de avance para un elemento de lista: `aria-current="step"` dice cuál es el paso, y `aria-valuenow` solo vale con un rol de rango como `progressbar`, que añadiría un segundo widget por paso a una lista que no se maneja. Como en el ProgressBar, lo que se anuncia es el porcentaje; el tramo y el punto son decorativos (`aria-hidden`).
- Ningún estado depende solo del color (WCAG 1.4.1): completado lleva la marca check, el actual lleva relleno y número, y el pendiente, solo contorno.
- No es interactivo: no recibe el foco ni tiene teclado. Si un proceso permite volver atrás, lo hace un botón o un enlace de la página, con su propio nombre y su foco.
- Contraste, medido con los semánticos en Coppel Light y Coppel Dark: el número sobre el relleno del actual, 7,01:1 y 5,28:1; la marca sobre el relleno del completado, 7,01:1 y 5,28:1; las etiquetas y la descripción, al menos 5,35:1 sobre las tres superficies. El relleno (`indicator.fill`) y el contorno del pendiente (`field.border.strong`) llegan a 3:1 sobre las tres superficies en los dos temas (WCAG 1.4.11). El tramo recorrido y el punto del avance usan también `indicator.fill`; lo que queda, `indicator.track`, decorativo como el resto del conector. El conector es decorativo: el estado ya lo dice el indicador.
- Lo comprobado: el contraste, con `validar.mjs` y con la fórmula de WCAG 2.2 sobre los semánticos. No se ha probado con lector de pantalla ni en un dispositivo, así que esta guía no lo certifica.

## Decisiones

- 14/11/2026 · **La mejor versión, no la de hoy:** la página Stepper de Web, con sus capturas de la compra y del seguimiento de un pedido, y el Stepper de Android e iOS sirven de inventario de casos. Lo pidió el responsable del sistema de diseño.
- 14/11/2026 · **Informa, no navega.** Producción no lo hace pulsable (sus capturas lo marcan sin rol y fuera del tabulador) y la vuelta atrás ya la hacen los botones y enlaces de cada página. Como el indicador de pasos de USWDS, que «complementa la navegación atrás y adelante» y no es «una navegación en sí», es una lista ordenada con el paso actual marcado; el valor `step` de `aria-current` es el que WAI-ARIA define para un paso de un proceso (USWDS usa `true`). Sin nada que se pulse, no lleva `events` ni área táctil (regla 28 de /dsdd).
- 14/11/2026 · **Frente al ProgressBar por pasos:** si los pasos tienen nombre y la persona necesita saber cuál viene (la compra de las capturas: «Datos de entrega», «Formas de pago»), es un Stepper; si solo importa cuánto falta, un ProgressBar con «Paso 2 de 4». La guía del ProgressBar describe el Stepper como una navegación a la que se puede volver; esta propuesta no lo hace pulsable, así que esa frase del ProgressBar queda por ajustar con el equipo.
- 14/11/2026 · **Categoría `status`**, como el ProgressBar: dice dónde está la persona, no la lleva a ningún sitio. En producción estaba en el grupo de navegación.
- 14/11/2026 · **Los pasos son un componente hijo, StepperStep**, como la opción del Select o el Radio del RadioGroup y como `Steps.Item` de Chakra UI: cada paso tiene su etiqueta, su descripción, su icono y su estado.
- 14/11/2026 · **Tres estados, cada uno con una forma:** completado (relleno y marca check), actual (relleno y número) y pendiente (contorno y número). Sustituyen a los cinco de Web: `Success` y `Complete` eran el mismo, `Focus` es el actual, `Inactive` el pendiente, y `Error` se descarta.
- 14/11/2026 · **Los colores, de `indicator.*`:** el relleno y el conector recorrido son `indicator.fill`, lo que ya se completó, que llega a 3:1 sobre las tres superficies en los dos temas; el conector por recorrer es `indicator.track`. El verde de las apps se descarta: el blanco sobre `surface.states.success.strong` da 2,45:1, y completar un paso no es un éxito que haya que celebrar.
- 14/11/2026 · **El contorno del pendiente, `field.border.strong`**, el mismo que el Radio sin marcar: es el único semántico de borde que llega a 3:1 sobre las tres superficies en los dos temas.
- 15/11/2026 · **De 2 a 6 pasos** (sustituye a «De 2 a 5 pasos» del 14/11): lo pidió el responsable del sistema de diseño, y Web ya llegaba a 6. Las guías de iOS se quedaban en 5 porque en un teléfono no caben más en fila: la regla nueva no limita los pasos, sino la orientación (con 5 o 6 en un teléfono, columna; ver «Cuántos pasos caben en fila»). USWDS lo reserva para tres pasos o más: con dos, el equipo puede preferir no ponerlo.
- 14/11/2026 · **Los sistemas de referencia:** Material 3, Compose y SwiftUI no tienen indicador de pasos (el `Stepper` de SwiftUI y el `UIStepper` de UIKit son el control de sumar y restar, el NumberField); Spectrum y React Aria tampoco, por confirmar. Chakra UI v3 tiene `Steps`, con `step`, `count`, `orientation` y `size`. GOV.UK pide probar primero el formulario sin indicador y avisa de que los que enseñan todos los pasos, dejan volver a uno anterior y marcan el actual «pueden dar problemas»: por eso este no deja volver, y la guía pide pocos pasos con nombre.
- 14/11/2026 · **Dos tamaños, `sm` y `md`**, en vez de tres: el indicador de `md` mide `size.icon.xl` y el de `sm`, `size.icon.lg`, y el número y la marca caben dentro con aire. La variante Mini de Web (solo puntos, sin número) se descarta: pierde la posición del paso.
- 14/11/2026 · **En fila, la etiqueta debajo y alineada al inicio del indicador**, como en las apps; en columna, a su derecha. Así caben más pasos en fila que con la etiqueta al lado, y el texto largo no se sale por el primer paso; cuántos caben, en «Cuántos pasos caben en fila» (15/11/2026: con 5 o 6 en un teléfono, columna).
- 15/11/2026 · **Avance dentro del paso** (sustituye a «Sin conector con porcentaje ni con punto» del 14/11, que lo dejaba en un ProgressBar aparte): lo pidió el responsable del sistema de diseño a partir del Stepper de producción, que rellena a medias el conector del paso actual y lo termina en un punto. Es `state.stepProgress` del Stepper, que el paso actual recibe como `state.progress`: un porcentaje de 1 a 99, porque 0 es no haber empezado (sin avance) y 100 es haber terminado, que se dice completando el paso. Los colores, de `indicator.*`, como el ProgressBar: lo recorrido y el punto en `indicator.fill`, lo que falta en `indicator.track`; el amarillo y el marino de producción no se copian (regla 2). El punto va en la cabeza del relleno, no al final de la pista como la marca de fin del ProgressBar, y mide `spacing.6` en `sm` y `spacing.8` en `md`, mayor que el grosor del conector (`border-width.2`) para que se vea. Sin avance en el último paso, que no tiene conector. El porcentaje de todo el proceso sigue siendo un ProgressBar.
- 14/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. Quedan PENDIENTES de revisar con Diseño y con el equipo de desarrollo.
- 17/11/2026 · **`state.currentStep`.** El paso actual lo fija el flujo que usa el Stepper, no la persona tocándolo, así que va en `state`. En el Coachmark va en `bindings`, porque la persona lo cambia con anterior y siguiente.
- 18/11/2026 · **Un formulario largo de una sola página se divide con encabezados, no con un Stepper** (CDS-T46; contrastado con GOV.UK, Material Design y WCAG 1.3.1 y 2.4.6). El Stepper va encima del contenido de un proceso de varias páginas; los bloques de una página son encabezados (Heading), numerados si ayuda.
- 15/12/2026 · **Jerarquía y separación** (CDS-T76). El nombre de cada paso va en seminegrita y la descripción en normal: las dos iban en el mismo peso y no se
  distinguían. Todos los nombres pesan lo mismo, así que el paso actual lo dicen su relleno y su número. En fila, `stepper.gap.horizontal` pasa de 8 a 12 y es
  el mismo a los dos lados de la línea, que antes dejaba menos junto al círculo. La marca del completado sigue en azul: el verde del sistema da 2,45:1. Y el
  texto sigue al inicio de su círculo, no centrado: así los textos largos se leen igual en todos los pasos y la fila y la columna son la misma lectura.
