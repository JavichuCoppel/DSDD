# Stepper · Android

**Versión del contrato:** 0.4.0 · **Categoría:** status · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** XML, Jetpack Compose

## Propósito y alcance

Indica en qué paso de un proceso de varios pasos está la persona, cuáles ha completado y cuáles le faltan. No se pulsa: informa.

> **Borrador.** Es una propuesta de /dsdd. No reproduce el stepper de producción: es la mejor versión que se puede construir con los semánticos actuales. Los casos que tiene que cubrir salen de la página Stepper de Web (la compra y el seguimiento de un pedido) y del Stepper de Android e iOS. Los nombres nativos marcados «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Stepper indica en qué paso de un proceso de varios pasos está la persona, cuáles ha completado y cuáles le faltan: los datos de entrega, la forma de pago y la confirmación de una compra, o el camino de un pedido hasta su domicilio. No se pulsa: informa. Cada paso es un StepperStep. Si la tarea del paso actual va por partes, el conector que sale de él enseña cuánto lleva (`state.stepProgress`).

```ejemplo
medio description: Entrega · Pago · Confirmación
```

Su vecino más parecido es el ProgressBar, que dice cuánto falta de una tarea con un porcentaje, sin nombrar sus partes. El Stepper nombra los pasos y dice cuál es el actual. Para ver secciones en cualquier orden están las pestañas y el Accordion.

Esta spec se genera desde `componentes/stepper/stepper.contrato.json`, `componentes/stepper/stepper.guia.md`, `componentes/stepper/stepper.android.md`, `tokens/componentes/stepper.tokens.json`, `componentes/stepper-step/stepper-step.contrato.json`, `componentes/stepper-step/stepper-step.guia.md`, `componentes/stepper-step/stepper-step.android.md`, `tokens/componentes/stepper-step.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- La compra, de la dirección de entrega a la confirmación: en fila, encima del formulario de cada paso.
- El seguimiento de un pedido («Confirmando», «Preparando», «En camino», «Entregado»): en columna, con la descripción de cada paso.
- Un alta o una solicitud de crédito con varias pantallas de datos.
- Un paso con una tarea larga dentro, como verificar la identidad o validar un pago: el conector del paso actual enseña cuánto lleva.

Va al principio de la página, debajo del título y encima del contenido del paso, y es el mismo en todas las páginas del proceso. La última página, la del resumen, también lo lleva: con ella la persona revisa antes de enviar.

### Cuándo usarlo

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

### Cuándo no usarlo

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

## Anatomía

```ejemplo
medio description: Entrega · Pago · Confirmación
```

1. **Lista** (`container`): la lista ordenada de pasos, en fila o en columna (`config.orientation`). Se anuncia como una lista con su nombre (`accessibility.label`).
2. **Pasos** (`steps`): de dos a seis StepperStep, en el orden del proceso, separados por `stepper.gap.horizontal` en fila, el mismo hueco que deja la línea a cada lado, y `stepper.gap.vertical` en columna. Cada uno lleva su indicador, su etiqueta y el conector hasta el siguiente, con el avance del paso actual si lo tiene; sus partes están en la guía del StepperStep.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | La lista ordenada de pasos, en fila o en columna según config.orientation. Se anuncia como una lista con su nombre (accessibility.label). |
| `steps` | slot | Siempre | No | Los pasos (StepperStep), de dos a seis, en el orden del proceso. Cada uno pinta su indicador, su etiqueta y el conector hasta el siguiente. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, checkout-steps).

### data · lo que muestra o lleva

Sin propiedades en esta parte.

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` | `md` | No | `steps` | `stepper-step.size.*` | Tamaño del indicador y del texto de todos los pasos, de los tokens stepper-step.size.\*: md por defecto, sm en columnas estrechas y en el seguimiento de un pedido dentro de una tarjeta. |
| `orientation` | enum | `horizontal` · `vertical` | `horizontal` | No | `container` | — | En fila, con la etiqueta debajo de cada indicador, para un proceso que la persona recorre (la compra); en columna, con la etiqueta a la derecha, para un proceso con descripciones o que la persona sigue (el estado de un pedido). |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `currentStep` | number | — | `1` | No | `steps` | — | La posición del paso actual, desde 1. Los pasos anteriores se pintan completados y los siguientes, pendientes: el Stepper se lo dice a cada paso con su state.status. Lo declara quien lleva el proceso, nunca la persona desde el indicador. |
| `stepProgress` | number | — | — | No | `steps` | — | Avance dentro del paso actual, en porcentaje de 1 a 99: el conector que sale de él se rellena hasta ahí y termina en un punto, porque la tarea de ese paso está en curso. Sin él, el conector va entero por recorrer. No vale en el último paso, que no tiene conector. Lo declara quien lleva el proceso; el Stepper se lo pasa al paso actual con su state.progress. |

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `list` · teclado: —.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | Sí | — | — | Nombre del proceso para el lector de pantalla («Pasos de la compra»). No se ve: el título de la página ya lo dice. |

### events · qué avisa

Sin propiedades en esta parte.

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

Ninguna.

## Partes con contrato propio

### StepperStep · `stepper-step`

Un paso de un Stepper: su indicador, su etiqueta y el conector hasta el siguiente. Nunca se usa suelto: vive dentro de un Stepper, que le dice si está completado, es el actual o está pendiente.

> **Borrador.** Es una propuesta de /dsdd, el paso del Stepper. Sale de los átomos `.Step`, `.StepNumeric` y `.StepIcon` de la página Stepper de Web y del `.Stepper/Step` y el `Stepper/Text` de iOS.

Un paso de un Stepper: su indicador, su etiqueta, su descripción si la tiene y el conector hasta el siguiente. Nunca se usa suelto: vive dentro de un Stepper, que le dice con `state.status` si está completado, es el actual o está pendiente. Cuándo se usa lo dice la guía del Stepper.

#### Anatomía

1. **Contenedor** (`container`): el paso entero, un elemento de la lista del Stepper.
2. **Indicador** (`indicator`): el círculo, de `stepper-step.size.<tamaño>.box` y radio `stepper-step.radius`, con fondo `stepper-step.<estado>.bg.default` y contorno de `stepper-step.border-width` en `stepper-step.<estado>.border.default`.
3. **Número** (`number`): la posición del paso, en `stepper-step.<estado>.text.default`, con `stepper-step.size.<tamaño>.number-font-size` y `stepper-step.number-font-weight`. En el actual y en los pendientes.
4. **Icono** (`icon`): `data.icon`, en lugar del número, en `stepper-step.<estado>.icon.default` y de `stepper-step.size.<tamaño>.icon`.
5. **Marca** (`checkmark`): el icono `check`, en `stepper-step.complete.icon.default`, dentro del indicador de un paso completado.
6. **Etiqueta** (`label`): `data.label`, en `stepper-step.<estado>.label.text.default`, con `stepper-step.size.<tamaño>.font-size` y en seminegrita (`stepper-step.font-weight`, y `stepper-step.current-font-weight` en el actual). Separada del indicador por `stepper-step.size.<tamaño>.gap`; en columna baja `stepper-step.size.<tamaño>.content-offset`, para que su primera línea quede a la altura del círculo.
7. **Descripción** (`description`): `data.description`, debajo de la etiqueta, en `stepper-step.description.text.default`, con `stepper-step.size.<tamaño>.description-font-size` y en peso normal (`stepper-step.description-font-weight`).
8. **Conector** (`connector`): la línea hasta el indicador siguiente, de `stepper-step.connector-width`, en `stepper-step.<estado>.connector`. Deja el mismo hueco con los dos indicadores: `stepper.gap.horizontal` en fila y `stepper-step.connector-gap` en columna. El último paso no la lleva; en el actual con avance, lo que queda tras el punto es pista.
9. **Avance** (`progress`): el tramo recorrido del conector del paso actual, en `stepper-step.current.progress`, hasta el porcentaje de `state.progress`, con un punto final de `stepper-step.size.<tamaño>.progress-dot` en `stepper-step.current.progress-dot`. Solo en el paso actual que no es el último.

**Otros tokens del componente.** Tipografía: `stepper-step.font-family`, `stepper-step.line-height`. Qué pinta cada uno lo dice su descripción en `stepper-step.tokens.json`.

#### Variantes y jerarquías

Sin variantes. Su tamaño (`config.size`) lo fija el Stepper, y su aspecto lo decide su estado (`state.status`). El indicador mide `stepper-step.size.<tamaño>.box`.

#### API

##### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | El paso entero, un elemento de la lista del Stepper: indicador y conector en una línea, y la etiqueta debajo (en fila) o a la derecha (en columna). |
| `indicator` | indicator | Siempre | No | El círculo del paso. Relleno si el paso está completado o es el actual; con contorno si está pendiente. Lleva dentro el número, el icono o la marca. |
| `number` | text | Opcional | No | La posición del paso, desde 1, dentro del indicador del paso actual y de los pendientes. Sin data.icon. |
| `icon` | icon | Con `data.icon` | No | Un icono de la librería en lugar del número, en el paso actual y en los pendientes. Si un paso lo lleva, lo llevan todos. |
| `checkmark` | icon | Con `state.status` | No | El icono check de la librería, dentro del indicador de un paso completado, en lugar del número o del icono. Con él, completado no depende del color. |
| `label` | text | Siempre | No | El nombre del paso, de una a tres palabras, en seminegrita. |
| `description` | text | Con `data.description` | No | Una línea de apoyo debajo de la etiqueta: qué se hace en el paso, si es opcional o cuándo se completó. |
| `connector` | indicator | Opcional | No | La línea que une el indicador con el del paso siguiente. Rellena si este paso está completado; en el actual con avance, rellena hasta su punto y el resto, por recorrer. El último paso no la lleva. |
| `progress` | indicator | Con `state.progress` | No | El tramo recorrido del conector del paso actual, desde su indicador hasta el porcentaje de state.progress, con un punto al final que marca dónde va la tarea del paso. |

##### componentId · lo da quien lo usa

Obligatorio. Identificador del paso para los tests (por ejemplo, checkout-steps-payment).

##### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `icon` | icon | — | — | No | `icon` | — | Icono de la librería del DSDD que sustituye al número en el paso actual y en los pendientes («truck» para la entrega). Decorativo: el nombre del paso lo dice la etiqueta. |
| `label` | string | — | — | Sí | `label` | — | El nombre del paso, de una a tres palabras, con mayúscula inicial y sin punto final («Datos de entrega»). Como mucho, 3 palabras. |
| `description` | string | — | — | No | `description` | — | Texto de apoyo del paso, en una línea y sin punto final («Opcional», «Llega el jueves»). |

##### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

##### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` | `md` | No | `indicator` | `stepper-step.size.*` | Tamaño del indicador y del texto. Lo fija el Stepper con su config.size: todos los pasos miden lo mismo. |

##### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `status` | enum | `complete` · `current` · `pending` | `pending` | No | `indicator` | — | Si el paso está completado, es el actual o está pendiente. Lo pone el Stepper a partir de su state.currentStep: no se cambia paso por paso. |
| `progress` | number | — | — | No | `progress` | `stepper-step.current.progress` · `stepper-step.current.progress-dot` · `stepper-step.size.sm.progress-dot` · `stepper-step.size.md.progress-dot` | Avance dentro del paso, en porcentaje de 1 a 99: rellena esa parte del conector y la termina en un punto. Solo en el paso actual que no es el último. Lo pone el Stepper desde su state.stepProgress. |

##### interactions · lo que pone la plataforma

Ninguna.

##### accessibility · lo que se anuncia

Rol `listitem` · teclado: —.

Sin propiedades en esta parte.

##### events · qué avisa

Sin propiedades en esta parte.

##### validation · cómo se valida

No aplica: solo se validan los campos.

##### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `state.status` = `complete` | que no esté `state.progress` | error | Un paso completado no lleva avance: su conector va entero relleno. |
| `state.status` = `pending` | que no esté `state.progress` | error | Un paso pendiente no lleva avance: su tarea aún no ha empezado. |

#### Estados

| Estado | Qué pasa |
|---|---|
| Completado (`complete`) | Indicador relleno en `stepper-step.complete.bg.default` con la marca check en lugar del número o del icono, etiqueta en el texto principal y conector relleno (`stepper-step.complete.connector`). |
| Actual (`current`) | Indicador relleno con su número o su icono en `stepper-step.current.text.default`, etiqueta en el texto principal y conector por recorrer (`stepper-step.current.connector`). Lleva `aria-current="step"`. |
| Actual con avance (`current` y `state.progress`) | Como el actual, y el conector se rellena con `stepper-step.current.progress` hasta el porcentaje y termina en el punto (`stepper-step.current.progress-dot`); el resto queda en `stepper-step.current.connector`. Su texto oculto dice «en curso» y el porcentaje. |
| Pendiente (`pending`) | Indicador en `stepper-step.pending.bg.default` con contorno en `stepper-step.pending.border.default`, número y etiqueta en el texto secundario. |

No responde al cursor ni al pulsar, y no tiene deshabilitado: un paso que no aplica no se pinta.

#### Accesibilidad

- En Web, cada paso es un `li` de la lista del Stepper. El actual lleva `aria-current="step"`; los demás, su estado en texto oculto después de la etiqueta («completado», «pendiente»).
- El avance se dice con el estado: «paso actual, en curso, 50%». El tramo y el punto son decorativos y no se leen.
- El número, la marca y el icono son decorativos para el lector de pantalla: la posición la da la lista y el estado, el texto oculto.
- En las apps, cada paso se anuncia como un elemento con su etiqueta, su posición («paso 2 de 3») y su estado.
- Lo comprobado: el contraste de los textos, con `validar.mjs`. No se ha probado con lector de pantalla ni en un dispositivo, así que esta guía no lo certifica.

##### En Android

- **Nivel WCAG:** AA · **Rol:** elemento de lista (`CollectionItemInfo`)

**TalkBack**

- Cada paso se lee de una vez, con `mergeDescendants`: etiqueta, descripción y `stateDescription` («completado», «paso actual», «pendiente»; con avance, «paso actual, en curso, 50%»).
- El indicador y el conector van con `clearAndSetSemantics {}` o `importantForAccessibility="no"`: no se leen.

#### Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `stepper-step.complete.bg.default` | color | `indicator.fill` | #1C42E8 | #758BEC | Relleno del indicador: lo que ya se completó. |
| `stepper-step.complete.border.default` | color | `indicator.fill` | #1C42E8 | #758BEC | — |
| `stepper-step.complete.icon.default` | color | `icon.inverse` | #FFFFFF | #081754 | La marca check sobre el relleno. |
| `stepper-step.complete.connector` | color | `indicator.fill` | #1C42E8 | #758BEC | Del indicador al del paso siguiente: tramo ya recorrido. |
| `stepper-step.complete.label.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `stepper-step.current.bg.default` | color | `indicator.fill` | #1C42E8 | #758BEC | — |
| `stepper-step.current.border.default` | color | `indicator.fill` | #1C42E8 | #758BEC | — |
| `stepper-step.current.text.default` | color | `text.body.inverse` | #FFFFFF | #081754 | El número sobre el relleno. |
| `stepper-step.current.icon.default` | color | `icon.inverse` | #FFFFFF | #081754 | El icono de data.icon sobre el relleno. |
| `stepper-step.current.connector` | color | `indicator.track` | #B5B5B5 | #4A4A4A | Tramo que queda por recorrer. |
| `stepper-step.current.progress` | color | `indicator.fill` | #1C42E8 | #758BEC | Tramo del conector ya recorrido dentro del paso actual (state.progress): lo que ya se completó, como el relleno del ProgressBar. |
| `stepper-step.current.progress-dot` | color | `indicator.fill` | #1C42E8 | #758BEC | Punto al final del avance: dónde va la tarea del paso. Del color del relleno, que llega a 3:1 sobre las tres superficies. |
| `stepper-step.current.label.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `stepper-step.pending.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | — |
| `stepper-step.pending.border.default` | color | `field.border.strong` | #6B6B6B | #8C8C8C | El mismo contorno que el Radio sin marcar: llega a 3:1 sobre las tres superficies en los dos temas. |
| `stepper-step.pending.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | El número. |
| `stepper-step.pending.icon.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | El icono de data.icon, del color del número. |
| `stepper-step.pending.connector` | color | `indicator.track` | #B5B5B5 | #4A4A4A | — |
| `stepper-step.pending.label.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `stepper-step.description.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | La descripción del paso, en cualquier estado. |
| `stepper-step.size.sm.box` | dimension | `size.icon.lg` | 24px | 24px | Diámetro del indicador. |
| `stepper-step.size.sm.font-size` | dimension | `font-size.body.md` | 14px | 14px | La etiqueta. |
| `stepper-step.size.sm.number-font-size` | dimension | `font-size.label.sm` | 12px | 12px | El número dentro del indicador. |
| `stepper-step.size.sm.description-font-size` | dimension | `font-size.body.sm` | 12px | 12px | — |
| `stepper-step.size.sm.icon` | dimension | `size.icon.sm` | 16px | 16px | La marca y el icono dentro del indicador. |
| `stepper-step.size.sm.gap` | dimension | `spacing.8` | 8px | 8px | Entre el indicador y la etiqueta. |
| `stepper-step.size.sm.content-offset` | dimension | `spacing.2` | 2px | 2px | En columna: lo que baja el texto para alinear su primera línea con el indicador. |
| `stepper-step.size.sm.progress-dot` | dimension | `spacing.6` | 6px | 6px | Diámetro del punto del avance: mayor que el grosor del conector, para que se vea. |
| `stepper-step.size.md.box` | dimension | `size.icon.xl` | 32px | 32px | — |
| `stepper-step.size.md.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `stepper-step.size.md.number-font-size` | dimension | `font-size.label.md` | 14px | 14px | — |
| `stepper-step.size.md.description-font-size` | dimension | `font-size.body.md` | 14px | 14px | — |
| `stepper-step.size.md.icon` | dimension | `size.icon.md` | 20px | 20px | — |
| `stepper-step.size.md.gap` | dimension | `spacing.8` | 8px | 8px | — |
| `stepper-step.size.md.content-offset` | dimension | `spacing.4` | 4px | 4px | — |
| `stepper-step.size.md.progress-dot` | dimension | `spacing.8` | 8px | 8px | — |
| `stepper-step.radius` | dimension | `rounded.full` | 999px | 999px | El indicador es un círculo. |
| `stepper-step.border-width` | dimension | `border-width.2` | 2px | 2px | Contorno del indicador. |
| `stepper-step.connector-width` | dimension | `border-width.2` | 2px | 2px | Grosor del conector. |
| `stepper-step.connector-gap` | dimension | `spacing.4` | 4px | 4px | En columna: hueco entre el conector y cada indicador. En fila es stepper.gap.horizontal. |
| `stepper-step.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `stepper-step.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Etiqueta de los pasos completados y pendientes: el nombre del paso pesa más que su descripción. |
| `stepper-step.current-font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Etiqueta del paso actual, con el mismo peso que las demás: lo distinguen su relleno y su número. |
| `stepper-step.description-font-weight` | fontWeight | `font-weight.body` | 400 | 400 | La descripción. |
| `stepper-step.number-font-weight` | fontWeight | `font-weight.label` | 600 | 600 | El número dentro del indicador. |
| `stepper-step.line-height` | number | `line-height.body` | 1.5 | 1.5 | — |

#### Implementación en Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML | beta | 0.2.0 | 15/11/2026 | Vista propia del DS, hija de DsStepperView |
| Jetpack Compose | beta | 0.2.0 | 15/11/2026 | Composable propio del DS, DsStepperStep, dentro de DsStepper |

##### Cómo se llama cada parte del contrato

| Contrato | XML | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` de cada paso | `Modifier.testTag` de cada paso |
| `data.icon` | `app:stepIcons`, un icono del DS por paso | Parámetro `icon` de `step()` |
| `data.label` | `app:stepLabels`, un texto por paso | Parámetro `label` de `step()` |
| `data.description` | `app:stepDescriptions`, un texto por paso | Parámetro `description` de `step()` |
| `config.size` | El `app:stepperSize` del Stepper | El `size` del Stepper |
| `state.status` | Lo calcula `DsStepperView` desde `currentStep` | Lo calcula `DsStepper` desde `currentStep` |
| `state.progress` | Lo pone `DsStepperView` desde `setStepProgress` | Parámetro `progress: Int?`, que pone `DsStepper` |

##### Área táctil y texto

- No se pulsa: no tiene área táctil.
- La etiqueta y la descripción escalan con el tamaño de letra del sistema, en sp.

##### Reglas de la plataforma

- El indicador es un círculo dibujado con los tokens; la marca y el icono, vectores de la librería del DS (`ic_check`).
- El conector se dibuja con `stepper-step.connector-width`; el último paso no lo lleva.
- El avance (`progress`) se dibuja sobre el conector: un tramo de `stepper-step.current.progress` del largo del porcentaje y un punto de `stepper-step.size.<tamaño>.progress-dot` en `stepper-step.current.progress-dot`.

#### Ejemplos de uso

> **Ejemplo de referencia, sin compilar.**

##### Jetpack Compose · Componente

```kotlin
@Composable
fun DsStepperStep(paso: Paso, indice: Int, total: Int, estado: StepStatus, size: StepperSize, orientation: Orientation, modifier: Modifier = Modifier, progress: Int? = null) {
    val colores = estado.colores // stepper-step.complete.*, current.* o pending.*
    Column(modifier.semantics(mergeDescendants = true) {
        stateDescription = when (estado) { StepStatus.Complete -> "completado"; StepStatus.Current -> if (progress != null) "paso actual, en curso, $progress %" else "paso actual"; StepStatus.Pending -> "pendiente" }
        collectionItemInfo = CollectionItemInfo(rowIndex = indice, rowSpan = 1, columnIndex = 0, columnSpan = 1)
    }) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(
                Modifier.size(size.box).clip(CircleShape).background(colores.bg)
                    .border(DsTokens.StepperStepBorderWidth, colores.border, CircleShape).clearAndSetSemantics {},
                contentAlignment = Alignment.Center,
            ) {
                when {
                    estado == StepStatus.Complete -> Icon(DsIcons.Check, null, tint = colores.icon, modifier = Modifier.size(size.icon))
                    paso.icon != null -> Icon(paso.icon, null, tint = colores.icon, modifier = Modifier.size(size.icon))
                    else -> Text("${indice + 1}", color = colores.text, style = size.numberStyle)
                }
            }
            if (indice < total - 1 && orientation == Orientation.Horizontal) HorizontalDivider(
                Modifier.weight(1f).padding(start = DsTokens.StepperGapHorizontal), // al otro lado, el spacedBy de la fila
                thickness = DsTokens.StepperStepConnectorWidth, color = colores.connector,
            )
            // Con avance, el tramo de stepper-step.current.progress y su punto se dibujan encima del conector (DsStepperAvance)
        }
        Text(paso.label, color = colores.label, style = size.labelStyle, fontWeight = if (estado == StepStatus.Current) DsTokens.StepperStepCurrentFontWeight else DsTokens.StepperStepFontWeight)
        paso.description?.let { Text(it, color = DsTokens.StepperStepDescriptionTextDefault, style = size.descriptionStyle) }
    }
}
```

#### Traducción a Figma

Component set `.StepperStep`, en la página de `Stepper`: el punto delante lo saca del panel de recursos, porque no se usa suelto.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` | `config.size` |
| `status` | variante | `complete` · `current` · `pending` | `state.status` |
| `icon` | booleano | — | `data.icon`: enseña `icon` |
| `iconName` | cambio de instancia | un recurso de [DSDD] Icons, Spots & Assets | `data.icon` |
| `label` | texto | — | `data.label` |
| `showDescription` | booleano | — | `data.description`: enseña `description` |
| `description` | texto | — | `data.description` |
| `showProgress` | booleano | — | `state.progress`: enseña `progress` |

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `stepper-step`: 46 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

#### Reglas: siempre y nunca

##### Siempre

- Dentro de un Stepper, siempre: el Stepper sabe cuál es el paso actual.
- La etiqueta nombra el paso en una a tres palabras, sin punto final.
- El estado se dice con palabras para el lector de pantalla: «completado», «paso actual» o «pendiente», y el avance con su porcentaje («en curso, 50%»).

##### Nunca

- Un paso suelto, fuera de un Stepper.
- Un estado de error o de éxito en el paso: el error va en la página y el éxito es «completado».
- Iconos en unos pasos y números en otros.
- Avance en un paso completado, en uno pendiente o en el último.

#### Decisiones

- 14/11/2026 · **La marca del completado es el icono `check` de la librería**, no un dibujo propio, y sustituye al número o al icono: con ella completado no depende del color.
- 14/11/2026 · **Icono opcional en lugar del número**, como el camión y la tarjeta de la compra en producción: todos los pasos o ninguno, y siempre decorativo.
- 15/11/2026 · **El avance es del paso** (`state.progress`), y lo pone el Stepper desde su `state.stepProgress`, como el estado: solo el paso actual lo lleva, y un completado o un pendiente no (`constraints`). Es una parte propia, `progress`, para que el tramo y el punto se nombren y se señalen en la anatomía. Ver las decisiones del Stepper.
- 14/11/2026 · **Sin estado de error ni de éxito, y sin variante Mini.** Ver las decisiones del Stepper.
- 14/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. Quedan PENDIENTES de revisar con Diseño y con el equipo de desarrollo.
- 15/12/2026 · **Nombre en seminegrita en todos los pasos, descripción en normal y el mismo hueco a los dos lados del conector** (CDS-T76). Ver las decisiones del Stepper.

#### Preguntas abiertas

Ninguna.

#### Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta de /dsdd |
| 0.2.0 | 15/11/2026 | Beta | Avance dentro del paso (`state.progress`), solo en el paso actual |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 15/12/2026 | Beta | Nombre en seminegrita en todos los pasos, descripción en normal y el mismo hueco a los dos lados del conector (CDS-T76) |

#### Contrato completo · JSON

Contenido íntegro de `componentes/stepper-step/stepper-step.contrato.json`, con SHA-1 `a787950d7a02b5e022576649a5fc84df58028b6d`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "stepper-step",
  "name": "StepperStep",
  "version": "0.4.0",
  "category": "status",
  "description": "Un paso de un Stepper: su indicador, su etiqueta y el conector hasta el siguiente. Nunca se usa suelto: vive dentro de un Stepper, que le dice si está completado, es el actual o está pendiente.",
  "partOf": "stepper",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "beta"
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "description": "El paso entero, un elemento de la lista del Stepper: indicador y conector en una línea, y la etiqueta debajo (en fila) o a la derecha (en columna)."
    },
    {
      "name": "indicator",
      "kind": "indicator",
      "required": true,
      "description": "El círculo del paso. Relleno si el paso está completado o es el actual; con contorno si está pendiente. Lleva dentro el número, el icono o la marca."
    },
    {
      "name": "number",
      "kind": "text",
      "description": "La posición del paso, desde 1, dentro del indicador del paso actual y de los pendientes. Sin data.icon."
    },
    {
      "name": "icon",
      "kind": "icon",
      "presentWhen": "data.icon",
      "description": "Un icono de la librería en lugar del número, en el paso actual y en los pendientes. Si un paso lo lleva, lo llevan todos."
    },
    {
      "name": "checkmark",
      "kind": "icon",
      "presentWhen": "state.status",
      "description": "El icono check de la librería, dentro del indicador de un paso completado, en lugar del número o del icono. Con él, completado no depende del color."
    },
    {
      "name": "label",
      "kind": "text",
      "required": true,
      "description": "El nombre del paso, de una a tres palabras, en seminegrita."
    },
    {
      "name": "description",
      "kind": "text",
      "presentWhen": "data.description",
      "description": "Una línea de apoyo debajo de la etiqueta: qué se hace en el paso, si es opcional o cuándo se completó."
    },
    {
      "name": "connector",
      "kind": "indicator",
      "description": "La línea que une el indicador con el del paso siguiente. Rellena si este paso está completado; en el actual con avance, rellena hasta su punto y el resto, por recorrer. El último paso no la lleva."
    },
    {
      "name": "progress",
      "kind": "indicator",
      "presentWhen": "state.progress",
      "description": "El tramo recorrido del conector del paso actual, desde su indicador hasta el porcentaje de state.progress, con un punto al final que marca dónde va la tarea del paso."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador del paso para los tests (por ejemplo, checkout-steps-payment)."
  },
  "data": [
    {
      "name": "icon",
      "type": "icon",
      "part": "icon",
      "description": "Icono de la librería del DSDD que sustituye al número en el paso actual y en los pendientes («truck» para la entrega). Decorativo: el nombre del paso lo dice la etiqueta."
    },
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "label",
      "maxWords": 3,
      "description": "El nombre del paso, de una a tres palabras, con mayúscula inicial y sin punto final («Datos de entrega»)."
    },
    {
      "name": "description",
      "type": "string",
      "part": "description",
      "description": "Texto de apoyo del paso, en una línea y sin punto final («Opcional», «Llega el jueves»)."
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "size",
      "type": "enum",
      "values": [
        "sm",
        "md"
      ],
      "default": "md",
      "part": "indicator",
      "tokens": [
        "stepper-step.size.*"
      ],
      "description": "Tamaño del indicador y del texto. Lo fija el Stepper con su config.size: todos los pasos miden lo mismo."
    }
  ],
  "state": [
    {
      "name": "status",
      "type": "enum",
      "values": [
        "complete",
        "current",
        "pending"
      ],
      "default": "pending",
      "part": "indicator",
      "tokenGroups": {
        "complete": "stepper-step.complete",
        "current": "stepper-step.current",
        "pending": "stepper-step.pending"
      },
      "description": "Si el paso está completado, es el actual o está pendiente. Lo pone el Stepper a partir de su state.currentStep: no se cambia paso por paso."
    },
    {
      "name": "progress",
      "type": "number",
      "part": "progress",
      "tokens": [
        "stepper-step.current.progress",
        "stepper-step.current.progress-dot",
        "stepper-step.size.sm.progress-dot",
        "stepper-step.size.md.progress-dot"
      ],
      "description": "Avance dentro del paso, en porcentaje de 1 a 99: rellena esa parte del conector y la termina en un punto. Solo en el paso actual que no es el último. Lo pone el Stepper desde su state.stepProgress."
    }
  ],
  "interactions": {},
  "accessibility": {
    "role": "listitem",
    "keyboard": [],
    "properties": []
  },
  "events": [],
  "constraints": [
    {
      "when": {
        "state.status": "complete"
      },
      "require": {
        "absent": "state.progress"
      },
      "severity": "error",
      "message": "Un paso completado no lleva avance: su conector va entero relleno."
    },
    {
      "when": {
        "state.status": "pending"
      },
      "require": {
        "absent": "state.progress"
      },
      "severity": "error",
      "message": "Un paso pendiente no lleva avance: su tarea aún no ha empezado."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Dentro de un Stepper, siempre: el Stepper sabe cuál es el paso actual.",
      "La etiqueta nombra el paso en una a tres palabras, sin punto final.",
      "El estado se dice con palabras para el lector de pantalla: «completado», «paso actual» o «pendiente», y el avance con su porcentaje («en curso, 50%»)."
    ],
    "never": [
      "Un paso suelto, fuera de un Stepper.",
      "Un estado de error o de éxito en el paso: el error va en la página y el éxito es «completado».",
      "Iconos en unos pasos y números en otros.",
      "Avance en un paso completado, en uno pendiente o en el último."
    ]
  }
}
```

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

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `stepper.gap.horizontal` | dimension | `spacing.12` | 12px | 12px | En fila: entre la etiqueta de un paso y la del siguiente, y a cada lado de la línea, entre ella y los dos círculos. |
| `stepper.gap.vertical` | dimension | `spacing.24` | 24px | 24px | En columna: entre el final de un paso (su etiqueta o su descripción) y el siguiente. El conector lo cruza. |

## Contenido

El contrato no fija límites de texto.

## Accesibilidad

- Es una lista ordenada: en Web, `ol` con cada paso en un `li`, y con nombre (`accessibility.label`, «Pasos de la compra»). El lector de pantalla anuncia cuántos pasos hay y en cuál está cada uno.
- El paso actual lleva `aria-current="step"`. Los completados y los pendientes llevan su estado en texto oculto («completado», «pendiente»), porque `aria-current` solo marca el actual.
- El avance del paso actual se dice con palabras junto a `aria-current="step"`, en un texto oculto dentro del `li`: «Pago, paso actual, en curso, 50%». WAI-ARIA no tiene una propiedad de avance para un elemento de lista: `aria-current="step"` dice cuál es el paso, y `aria-valuenow` solo vale con un rol de rango como `progressbar`, que añadiría un segundo widget por paso a una lista que no se maneja. Como en el ProgressBar, lo que se anuncia es el porcentaje; el tramo y el punto son decorativos (`aria-hidden`).
- Ningún estado depende solo del color (WCAG 1.4.1): completado lleva la marca check, el actual lleva relleno y número, y el pendiente, solo contorno.
- No es interactivo: no recibe el foco ni tiene teclado. Si un proceso permite volver atrás, lo hace un botón o un enlace de la página, con su propio nombre y su foco.
- Contraste, medido con los semánticos en Coppel Light y Coppel Dark: el número sobre el relleno del actual, 7,01:1 y 5,28:1; la marca sobre el relleno del completado, 7,01:1 y 5,28:1; las etiquetas y la descripción, al menos 5,35:1 sobre las tres superficies. El relleno (`indicator.fill`) y el contorno del pendiente (`field.border.strong`) llegan a 3:1 sobre las tres superficies en los dos temas (WCAG 1.4.11). El tramo recorrido y el punto del avance usan también `indicator.fill`; lo que queda, `indicator.track`, decorativo como el resto del conector. El conector es decorativo: el estado ya lo dice el indicador.
- Lo comprobado: el contraste, con `validar.mjs` y con la fórmula de WCAG 2.2 sobre los semánticos. No se ha probado con lector de pantalla ni en un dispositivo, así que esta guía no lo certifica.

### En Android

- **Nivel WCAG:** AA · **Rol:** lista (`CollectionInfo`)

**TalkBack**

- El contenedor lleva `CollectionInfo` con el número de pasos, y cada paso, `CollectionItemInfo` con su posición: TalkBack dice «Pago, paso actual, 2 de 3» (por confirmar en XML).
- No es enfocable como control: no tiene `onClick` ni `focusable`.
- Con avance, el actual lo dice en su `stateDescription`: «Pago, paso actual, en curso, 50%».

## Reglas: siempre y nunca

### Siempre

- Entre 2 y 6 pasos, con etiquetas cortas (de 1 a 3 palabras) y del mismo tipo: o todas con verbo en imperativo, o todas con nombre.
- Con 5 o 6 pasos en un teléfono, en columna: en fila no caben a la vez el indicador, el conector y la palabra más larga de cada etiqueta.
- El paso actual se marca con state.currentStep y se anuncia como el paso actual; los completados y los pendientes lo dicen con palabras, no solo con su color.
- Si la tarea del paso actual va por partes, su avance en state.stepProgress, con el porcentaje dicho para el lector de pantalla («en curso, 50%»).
- Encima del contenido del paso, al principio de la página, y el mismo en todas las páginas del proceso.
- Volver a un paso anterior es un botón o un enlace de la página, como «Regresar» o «Cambiar dirección», no el indicador.
- En fila para el proceso que la persona recorre; en columna si los pasos llevan descripción o si la persona sigue un estado, como el de un pedido.

### Nunca

- Un solo paso, ni más de seis: con uno no hay proceso, y con más se pierde quien lo recorre; se agrupan pasos.
- El porcentaje de todo el proceso o una espera: eso es un ProgressBar o un Spinner; el Stepper solo da el avance dentro del paso actual.
- Avance en el último paso: no tiene conector, y terminar el proceso es completar su último paso.
- Secciones que se pueden ver en cualquier orden: eso son unas pestañas o un Accordion.
- Pasos pulsables para saltar adelante o atrás: el indicador informa, no navega.
- El error de un paso en el indicador: el error va junto al campo o en un Alert, en la página del paso.
- Iconos en unos pasos y números en otros: o todos llevan icono o ninguno.
- Para dividir en bloques un formulario largo de una sola página: eso son encabezados (Heading), numerados si ayuda.

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML | beta | 0.2.0 | 15/11/2026 | Vista propia del DS, DsStepperView (Material Components no tiene indicador de pasos) |
| Jetpack Compose | beta | 0.2.0 | 15/11/2026 | Composable propio del DS, DsStepper, sobre Row y Column (Material 3 no tiene indicador de pasos) |

#### Cómo se llama cada parte del contrato

| Contrato | XML | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` | `Modifier.testTag` |
| `config.size` | `app:stepperSize` (`sm`, `md`) | Parámetro `size` |
| `config.orientation` | `android:orientation` | Parámetro `orientation`: `Row` o `Column` |
| `state.currentStep` | `setCurrentStep(n)`, desde 1 | Parámetro `currentStep`, desde 1 |
| `state.stepProgress` | `setStepProgress(n)`, de 1 a 99, o `null` sin avance (por confirmar) | Parámetro `stepProgress: Int?` |
| `accessibility.label` | `contentDescription` del contenedor | Parámetro `accessibilityLabel`, que va a `semantics { contentDescription }` |

#### Solo en esta plataforma

- Ni Material Components ni Material 3 traen un indicador de pasos: los dos son componentes propios del DS. El `Stepper` de otras bibliotecas que suma y resta un número es el NumberField, no este.

#### Área táctil y texto

- No se pulsa: no tiene área táctil ni ripple.
- La etiqueta y la descripción escalan con el tamaño de letra del sistema, en sp; en fila, la etiqueta pasa a dos líneas antes que salirse de su columna.

#### Reglas de la plataforma

- En las apps, `config.size` `sm` en una tarjeta y `md` a lo ancho de la pantalla.
- Con 5 o 6 pasos, `orientation` vertical: en fila no caben en el ancho de un teléfono (la guía da la cuenta).
- Los colores y las medidas salen de los tokens `stepper.*` y `stepper-step.*`: `@color/stepper_step_current_bg_default` en XML y `DsTokens.StepperStepCurrentBgDefault` en Compose.

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.** Cada ficha enseña solo los de su tecnología.

#### XML · Uso

```xml
<mx.coppel.dsdd.DsStepperView
    android:id="@+id/checkout_steps"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:tag="checkout-steps"
    android:orientation="horizontal"
    android:contentDescription="Pasos de la compra"
    app:stepperSize="md"
    app:currentStep="2"
    app:stepLabels="@array/checkout_steps" />
```

#### Jetpack Compose · Uso

```kotlin
DsStepper(currentStep = 2, accessibilityLabel = "Pasos de la compra", modifier = Modifier.testTag("checkout-steps")) {
    step(label = "Entrega")
    step(label = "Pago")
    step(label = "Confirmación")
}
```

#### Jetpack Compose · Componente

```kotlin
@Composable
fun DsStepper(
    currentStep: Int,
    accessibilityLabel: String,
    stepProgress: Int? = null,
    modifier: Modifier = Modifier,
    size: StepperSize = StepperSize.Md,
    orientation: Orientation = Orientation.Horizontal,
    content: StepperScope.() -> Unit,
) {
    val pasos = StepperScope().apply(content).pasos
    val semantica = modifier.semantics {
        contentDescription = accessibilityLabel
        collectionInfo = CollectionInfo(rowCount = pasos.size, columnCount = 1)
    }
    val estado = { i: Int -> if (i + 1 < currentStep) StepStatus.Complete else if (i + 1 == currentStep) StepStatus.Current else StepStatus.Pending }
    if (orientation == Orientation.Horizontal) Row(semantica.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(DsTokens.StepperGapHorizontal)) {
        pasos.forEachIndexed { i, p -> DsStepperStep(p, i, pasos.size, estado(i), size, orientation, Modifier.weight(1f), progress = if (i + 1 == currentStep) stepProgress else null) }
    } else Column(semantica) {
        pasos.forEachIndexed { i, p -> DsStepperStep(p, i, pasos.size, estado(i), size, orientation, progress = if (i + 1 == currentStep) stepProgress else null) }
    }
}
```

## Traducción a Figma

Component set `Stepper`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` | `config.size` |
| `orientation` | variante | `horizontal` · `vertical` | `config.orientation` |
| `currentStep` | variante | valores de ejemplo | `state.currentStep` |
| `stepProgress` | variante | valores de ejemplo | `state.stepProgress` |

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `stepper`: 2 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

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

## Preguntas abiertas

- ¿Los procesos de Coppel que hoy tienen más de seis pasos (si los hay) se pueden agrupar en seis, o hace falta otro patrón para ellos?

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta de /dsdd. Sustituye al Stepper de producción (verde, de 2 a 5 pasos) |
| 0.2.0 | 15/11/2026 | Beta | De 2 a 6 pasos y avance dentro del paso actual (`state.stepProgress`) |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 15/12/2026 | Beta | `stepper.gap.horizontal` pasa a 12 y es el hueco a cada lado del conector (CDS-T76) |

## Contrato completo · JSON

Contenido íntegro de `componentes/stepper/stepper.contrato.json`, con SHA-1 `59684a166ec164cb6c48718caa9201165b71cf11`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "stepper",
  "name": "Stepper",
  "version": "0.4.0",
  "category": "status",
  "description": "Indica en qué paso de un proceso de varios pasos está la persona, cuáles ha completado y cuáles le faltan. No se pulsa: informa.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "beta"
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "description": "La lista ordenada de pasos, en fila o en columna según config.orientation. Se anuncia como una lista con su nombre (accessibility.label)."
    },
    {
      "name": "steps",
      "kind": "slot",
      "required": true,
      "description": "Los pasos (StepperStep), de dos a seis, en el orden del proceso. Cada uno pinta su indicador, su etiqueta y el conector hasta el siguiente."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, checkout-steps)."
  },
  "data": [],
  "bindings": [],
  "config": [
    {
      "name": "size",
      "type": "enum",
      "values": [
        "sm",
        "md"
      ],
      "default": "md",
      "part": "steps",
      "tokens": [
        "stepper-step.size.*"
      ],
      "description": "Tamaño del indicador y del texto de todos los pasos, de los tokens stepper-step.size.*: md por defecto, sm en columnas estrechas y en el seguimiento de un pedido dentro de una tarjeta."
    },
    {
      "name": "orientation",
      "type": "enum",
      "values": [
        "horizontal",
        "vertical"
      ],
      "default": "horizontal",
      "part": "container",
      "description": "En fila, con la etiqueta debajo de cada indicador, para un proceso que la persona recorre (la compra); en columna, con la etiqueta a la derecha, para un proceso con descripciones o que la persona sigue (el estado de un pedido)."
    }
  ],
  "state": [
    {
      "name": "currentStep",
      "type": "number",
      "default": 1,
      "part": "steps",
      "description": "La posición del paso actual, desde 1. Los pasos anteriores se pintan completados y los siguientes, pendientes: el Stepper se lo dice a cada paso con su state.status. Lo declara quien lleva el proceso, nunca la persona desde el indicador."
    },
    {
      "name": "stepProgress",
      "type": "number",
      "part": "steps",
      "description": "Avance dentro del paso actual, en porcentaje de 1 a 99: el conector que sale de él se rellena hasta ahí y termina en un punto, porque la tarea de ese paso está en curso. Sin él, el conector va entero por recorrer. No vale en el último paso, que no tiene conector. Lo declara quien lleva el proceso; el Stepper se lo pasa al paso actual con su state.progress."
    }
  ],
  "interactions": {},
  "accessibility": {
    "role": "list",
    "keyboard": [],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "required": true,
        "description": "Nombre del proceso para el lector de pantalla («Pasos de la compra»). No se ve: el título de la página ya lo dice."
      }
    ]
  },
  "events": [],
  "constraints": [],
  "rules": {
    "always": [
      "Entre 2 y 6 pasos, con etiquetas cortas (de 1 a 3 palabras) y del mismo tipo: o todas con verbo en imperativo, o todas con nombre.",
      "Con 5 o 6 pasos en un teléfono, en columna: en fila no caben a la vez el indicador, el conector y la palabra más larga de cada etiqueta.",
      "El paso actual se marca con state.currentStep y se anuncia como el paso actual; los completados y los pendientes lo dicen con palabras, no solo con su color.",
      "Si la tarea del paso actual va por partes, su avance en state.stepProgress, con el porcentaje dicho para el lector de pantalla («en curso, 50%»).",
      "Encima del contenido del paso, al principio de la página, y el mismo en todas las páginas del proceso.",
      "Volver a un paso anterior es un botón o un enlace de la página, como «Regresar» o «Cambiar dirección», no el indicador.",
      "En fila para el proceso que la persona recorre; en columna si los pasos llevan descripción o si la persona sigue un estado, como el de un pedido."
    ],
    "never": [
      "Un solo paso, ni más de seis: con uno no hay proceso, y con más se pierde quien lo recorre; se agrupan pasos.",
      "El porcentaje de todo el proceso o una espera: eso es un ProgressBar o un Spinner; el Stepper solo da el avance dentro del paso actual.",
      "Avance en el último paso: no tiene conector, y terminar el proceso es completar su último paso.",
      "Secciones que se pueden ver en cualquier orden: eso son unas pestañas o un Accordion.",
      "Pasos pulsables para saltar adelante o atrás: el indicador informa, no navega.",
      "El error de un paso en el indicador: el error va junto al campo o en un Alert, en la página del paso.",
      "Iconos en unos pasos y números en otros: o todos llevan icono o ninguno.",
      "Para dividir en bloques un formulario largo de una sola página: eso son encabezados (Heading), numerados si ayuda."
    ]
  },
  "openQuestions": [
    "¿Los procesos de Coppel que hoy tienen más de seis pasos (si los hay) se pueden agrupar en seis, o hace falta otro patrón para ellos?"
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/stepper/stepper.contrato.json` | `59684a166ec164cb6c48718caa9201165b71cf11` |
| `componentes/stepper/stepper.guia.md` | `5dffc94aeec13446edf9511be2e990366f23949c` |
| `componentes/stepper/stepper.android.md` | `57a2e9895a7cbbee083aecbe5a3ca7cf4dee821f` |
| `tokens/componentes/stepper.tokens.json` | `55dd271c8ae191693aede1f3be92268391333dd3` |
| `componentes/stepper-step/stepper-step.contrato.json` | `a787950d7a02b5e022576649a5fc84df58028b6d` |
| `componentes/stepper-step/stepper-step.guia.md` | `f1b1acd1e486994435dfb29dc30e7e462289e28c` |
| `componentes/stepper-step/stepper-step.android.md` | `c19a1a207de88198a5da4774629f011c39e8cdb6` |
| `tokens/componentes/stepper-step.tokens.json` | `05eb2c84ff332a3d9a8e90736a8dedc46a8b54d7` |
