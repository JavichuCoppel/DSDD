# StepperStep

## Definición

> **Borrador.** Es una propuesta de /dsdd, el paso del Stepper. Sale de los átomos `.Step`, `.StepNumeric` y `.StepIcon` de la página Stepper de Web y del `.Stepper/Step` y el `Stepper/Text` de iOS.

Un paso de un Stepper: su indicador, su etiqueta, su descripción si la tiene y el conector hasta el siguiente. Nunca se usa suelto: vive dentro de un Stepper, que le dice con `state.status` si está completado, es el actual o está pendiente. Cuándo se usa lo dice la guía del Stepper.

## Variantes y jerarquías

Sin variantes. Su tamaño (`config.size`) lo fija el Stepper, y su aspecto lo decide su estado (`state.status`). El indicador mide `stepper-step.size.<tamaño>.box`.

## Anatomía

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

## Estados

| Estado | Qué pasa |
|---|---|
| Completado (`complete`) | Indicador relleno en `stepper-step.complete.bg.default` con la marca check en lugar del número o del icono, etiqueta en el texto principal y conector relleno (`stepper-step.complete.connector`). |
| Actual (`current`) | Indicador relleno con su número o su icono en `stepper-step.current.text.default`, etiqueta en el texto principal y conector por recorrer (`stepper-step.current.connector`). Lleva `aria-current="step"`. |
| Actual con avance (`current` y `state.progress`) | Como el actual, y el conector se rellena con `stepper-step.current.progress` hasta el porcentaje y termina en el punto (`stepper-step.current.progress-dot`); el resto queda en `stepper-step.current.connector`. Su texto oculto dice «en curso» y el porcentaje. |
| Pendiente (`pending`) | Indicador en `stepper-step.pending.bg.default` con contorno en `stepper-step.pending.border.default`, número y etiqueta en el texto secundario. |

No responde al cursor ni al pulsar, y no tiene deshabilitado: un paso que no aplica no se pinta.

## Accesibilidad

- En Web, cada paso es un `li` de la lista del Stepper. El actual lleva `aria-current="step"`; los demás, su estado en texto oculto después de la etiqueta («completado», «pendiente»).
- El avance se dice con el estado: «paso actual, en curso, 50%». El tramo y el punto son decorativos y no se leen.
- El número, la marca y el icono son decorativos para el lector de pantalla: la posición la da la lista y el estado, el texto oculto.
- En las apps, cada paso se anuncia como un elemento con su etiqueta, su posición («paso 2 de 3») y su estado.
- Lo comprobado: el contraste de los textos, con `validar.mjs`. No se ha probado con lector de pantalla ni en un dispositivo, así que esta guía no lo certifica.

## Decisiones

- 14/11/2026 · **La marca del completado es el icono `check` de la librería**, no un dibujo propio, y sustituye al número o al icono: con ella completado no depende del color.
- 14/11/2026 · **Icono opcional en lugar del número**, como el camión y la tarjeta de la compra en producción: todos los pasos o ninguno, y siempre decorativo.
- 15/11/2026 · **El avance es del paso** (`state.progress`), y lo pone el Stepper desde su `state.stepProgress`, como el estado: solo el paso actual lo lleva, y un completado o un pendiente no (`constraints`). Es una parte propia, `progress`, para que el tramo y el punto se nombren y se señalen en la anatomía. Ver las decisiones del Stepper.
- 14/11/2026 · **Sin estado de error ni de éxito, y sin variante Mini.** Ver las decisiones del Stepper.
- 14/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. Quedan PENDIENTES de revisar con Diseño y con el equipo de desarrollo.
- 15/12/2026 · **Nombre en seminegrita en todos los pasos, descripción en normal y el mismo hueco a los dos lados del conector** (CDS-T76). Ver las decisiones del Stepper.
