# Toast

## Definición

> **Borrador.** Propuesta del 14/11/2026, sin aprobar. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Toast confirma a quien usa la pantalla el resultado de algo que acaba de hacer: «Agregaste el producto a tu carrito», «Guardamos tu dirección». Aparece flotando en la región de avisos de la pantalla, no mueve el foco ni detiene a nadie, y se va solo al cabo de un tiempo, salvo que lleve una acción.

Lo que lo separa del Alert es dónde vive, cuánto dura y cómo se ve. El Alert va dentro del contenido, junto a lo que explica, y se queda mientras sea verdad. El Toast flota sobre todo, en una superficie invertida (azul marino en Coppel Light y azul claro en Coppel Dark), responde a una acción y desaparece. Si hay que detenerse a decidir, es un modal; si el mensaje nombra un control, es un tooltip.

```ejemplo
success icon close: Agregaste el producto a tu carrito
```

## Casos de uso

Confirmaciones de lo que la persona acaba de hacer. El caso real de Coppel.com: «Eliminaste el producto de tu carrito», al quitarlo de la lista. Los de las apps: «Agregaste a tu carrito», «Guardaste tu producto». Con acción, cuando hay un paso siguiente rápido: «Deshacer» tras eliminar, «Ver carrito» tras agregar. En la pantalla hay un toast a la vez: si llega otro, espera en cola a que se cierre el anterior.

## Cuándo usarlo

```ejemplo
success icon action close: Eliminaste el producto de tu carrito
```

- Para confirmar el resultado de una acción que la persona acaba de hacer, sin interrumpirla.
- Con un mensaje que se entiende solo, en una o dos líneas.
- `actionLabel` para una acción rápida y que se puede deshacer, como «Deshacer» o «Ver carrito»; entonces es `persistent` y no se cierra solo.
- Uno a la vez: si llega otro, espera a que se cierre el anterior.

## Cuándo no usarlo

```ejemplo
error icon: No pudimos procesar tu pago
```

- Para un error que impide seguir o un mensaje que hay que leer antes de continuar: eso es un Alert en la pantalla o un modal.
- Para información que acompaña al contenido y se queda en la pantalla: eso es un Alert.
- Con más de una acción, o con una acción que no se puede hacer también desde otro sitio de la pantalla.
- Llevando el foco hasta él al aparecer.
- Para confirmar que se copió algo: «Copiado» sale en el propio botón de copiar, que sigue a la vista, y se anuncia como mensaje de estado.

## Variantes y jerarquías

```ejemplo
info icon: Tu pedido ya va en camino
success icon: Guardamos tu dirección
error icon: No pudimos guardar tu dirección
warning icon: Agregaste la última pieza
```

| Variante | Icono | Cuándo |
|---|---|---|
| `info` | `info` | Algo que conviene saber tras la acción, como que el pedido se actualizó. |
| `success` | `check-mark` | La acción salió bien. Es el caso más común. |
| `error` | `alert-info` | La acción no salió, y se puede volver a intentar. Un error que impide seguir va en un Alert junto al campo o en un modal. |
| `warning` | `alert-warning` | La acción salió, con una salvedad que conviene saber. |

Los cuatro tipos y sus iconos son los del Alert: el mismo tipo se reconoce igual en los dos. El fondo es el mismo en los cuatro; el tipo lo dicen el icono, su color y el texto.

## Anatomía

```ejemplo
success icon title action close: Mensaje del toast
```

1. **Contenedor** (`container`): la superficie invertida, con `toast.<variante>.bg`, `toast.<variante>.border` (del color del fondo: no se ve, y con los colores forzados del sistema dibuja el contorno), `toast.radius`, `toast.border-width` y la sombra `toast.shadow`. Su ancho va de `toast.min-width` a `toast.max-width`.
2. **Icono** (`status-icon`): opcional (`config.showIcon`). Sale de la variante, no se elige.
3. **Título** (`title`): opcional, con `data.title`, con `toast.title.*`. Es texto, no un encabezado.
4. **Mensaje** (`message`): `data.message`, en una o dos líneas.
5. **Acción** (`action`): opcional, con `data.actionLabel`. Es un Button secondary-inverse `sm` (con sus tokens, `button.secondary-inverse.*`): se distingue del mensaje por su contorno, no solo por el color. Al pulsarlo, se emite `onActionPress` y el toast se cierra.
6. **Cerrar** (`close`): opcional (`config.dismissible`). Es un IconButton tertiary-inverse `sm`, a la derecha.

Icono, textos, acción y cerrar se separan `toast.gap`; título y mensaje, `toast.content-gap`. El toast queda en la capa `toast.layer`, a `toast.edge-offset` del borde de la pantalla, y entra y sale con `toast.transition-duration`.

**Otros tokens del componente.** Tipografía: `toast.font-size`, `toast.font-family`, `toast.font-weight`, `toast.line-height`. Movimiento: `toast.transition-easing`. Medidas: `toast.padding-vertical`, `toast.padding-horizontal`, `toast.icon-size`. Qué pinta cada uno lo dice su descripción en `toast.tokens.json`.

## Estados

| Estado | Qué pasa |
|---|---|
| Abierto | `bindings.open` en `true`: se ve en la región de avisos y se anuncia. |
| Con el cursor encima o el foco dentro | Si no es persistente, su tiempo se detiene, y vuelve a correr al salir. |
| Cerrado | Al pulsar cerrar, al pulsar la acción o, sin `config.persistent`, al acabar su tiempo: `bindings.open` pasa a `false` y se emite `onClose`. Si hay otro en cola, entra entonces. |
| Hover, pulsado y foco | Solo en la acción y en cerrar, con los de su componente: la acción es un Button secondary-inverse (`button.secondary-inverse.*`) y cerrar, un IconButton tertiary-inverse (`icon-button.tertiary-inverse.*`), cada uno con su anillo de foco. |

## Accesibilidad

- Rol `status`: el lector de pantalla lo anuncia al aparecer sin interrumpir lo que esté leyendo (WCAG 4.1.3, mensajes de estado). La variante `error` se anuncia con prioridad, como `alert`: cómo se hace en cada plataforma está en su documento.
- No roba el foco: aparece sin moverlo, y la persona llega a la acción o a cerrar con el teclado si quiere.
- WCAG 2.2.1, tiempo suficiente: un toast con acción es siempre persistente y no se cierra solo (lo exige una restricción del contrato). Sin acción, su tiempo se detiene con el cursor encima o con el foco dentro, y lo que dice no se pierde: la acción que confirma ya se ve en la pantalla.
- El tipo no depende solo del color: lleva icono y el mensaje lo dice con palabras.
- La acción se distingue del mensaje por el color y por su contorno.
- Cerrar solo lleva icono: su nombre accesible es `accessibility.closeLabel`.
- Cumple el contraste en Coppel Light y en Coppel Dark: el mensaje llega a 16,65:1 y 11,53:1; el icono del estado, al menos a 7,50:1 y 3,56:1; la acción y cerrar, al menos a 7,01:1 y 5,28:1, también con el cursor y al pulsar; y el toast se distingue del fondo de la pantalla con 16,65:1 y 12,05:1. El tema lo ponen los tokens: el componente no tiene propiedad de tema.

Comprobado: el contraste de cada pareja, con `validar.mjs` y con la fórmula de WCAG 2.2 sobre los semánticos, en los dos temas. No se ha probado con NVDA, JAWS, TalkBack ni VoiceOver, y esta guía no certifica el anuncio de cada plataforma.

## Decisiones

- 14/11/2026 · Sale del Toast v2.0.0 de Figma de Web y del Snackbar de Android y de iOS, que solo eran inventario. Un componente en las tres plataformas, con un nombre: Toast, el de Web, Chakra y Spectrum. En Android y en iOS se llama Snackbar en el código nativo, y lo dice su documento.
- 15/11/2026 · **Un solo componente, la barra, en las tres plataformas** (decisión del responsable del DSDD). La píldora que Android saca con `android.widget.Toast` no entra en el DSDD: es del sistema, solo texto, sin acción y, desde Android 11, sin vista propia ni posición, así que no puede llevar los tokens; en Web e iOS no existe. Una confirmación corta («Copiado», «Agregado a favoritos») es este Toast con solo el mensaje, sin una variante compacta aparte. La regla de cuándo se usa la píldora, en `toast.android.md`.
- 18/11/2026 · **Al copiar, la confirmación sale en el propio botón, no en un Toast** (aprobado por el responsable del DSDD el 18/11/2026, como excepción a la decisión anterior; CDS-T46; contrastado con Carbon y GOV.UK). El botón de copiar sigue a la vista y la pantalla no cambia: un Toast en la región de avisos confirmaría lejos de donde se miró. El Button o el IconButton pasa un momento a «Copiado» y lo anuncia como mensaje de estado (WCAG 4.1.3). Las demás confirmaciones cortas, como «Añadido a favoritos», siguen siendo este Toast.
- 14/11/2026 · **Sustituida el 15/12/2026.** Superficie elevada (`surface.raised`) con el borde del tipo y sombra, no la superficie oscura de producción. Medido: sobre la superficie invertida (`surface.background.secondary`) ningún icono de estado llega a 3:1 en Coppel Dark (el mejor, 2,55:1) y la acción no llega a 4,5:1 en ninguno de los dos temas (2,48:1 en Coppel Light). Con la superficie elevada, todo cumple con semánticos que ya existen. Es la práctica de Fluent, Carbon y Atlassian.
- 14/11/2026 · Con iconos de tipo, como Web, y no sin ellos, como pedía la documentación de las apps. La contradicción se resuelve con WCAG 1.4.1: el tipo se reconoce por el icono y no solo por el color del borde, y son los mismos iconos del Alert.
- 14/11/2026 · Lo que separa al Toast del Alert: dónde vive (flota en la región de avisos, con `toast.shadow` y `toast.layer`; el Alert va dentro del contenido), cuánto dura (se va solo; el Alert se queda), qué lleva (una acción en botón; el Alert, un enlace) y cuántos hay (uno a la vez). Los tipos y sus iconos se comparten a propósito; el aspecto, desde el 15/12/2026, no.
- 14/11/2026 · Un toast con acción no se cierra solo (`config.persistent`), como piden Spectrum y Material por accesibilidad (por confirmar en su documentación): con un lector de pantalla, la acción tiene que dar tiempo a llegar a ella. Lo exige la primera restricción del contrato.
- 14/11/2026 · El tiempo en pantalla de un toast no persistente no tiene token: el sistema no tiene un rol para él y no se escribe un valor suelto. Se propone al equipo en el informe, con el mínimo de 5 segundos que usa Spectrum (por confirmar en su documentación). Mientras tanto, cada plataforma usa el suyo largo.
- 14/11/2026 · Rol `status` en el contrato, y `error` anunciado con prioridad en cada plataforma. El contrato admite un solo rol, y que dependa de la variante es un hueco de la norma: va al informe.
- 14/11/2026 · Mensaje en `font-weight.label`, 600, y título en 700 a 16 px, como en el Alert, por la misma medida de tinta: Sharp Sans en 400 pinta el 66 % del Poppins original a 14 px. La acción, en 700, para distinguirse del mensaje también por el peso, como pedía la documentación de las apps.
- 14/11/2026 · Ancho de `size.message.min-width` a `size.message.max-width`, los del Alert.
- 14/11/2026 · Dónde sale lo decide la región de avisos de cada plataforma, no el toast: abajo en las apps, encima de la barra de navegación, como Material, y arriba a la derecha en Web, bajo la cabecera y cerca del carrito, como el caso de producción.
- 14/11/2026 · Uno a la vez, en cola, como pedía la documentación de las apps y hace Material. Producción acortaba el tiempo de cada uno si llegaban varios; se descarta, porque acortar el tiempo va contra WCAG 2.2.1.
- 14/11/2026 · Una sola acción. El «Text & longer action» de las apps (acción larga debajo del texto) se mantiene como comportamiento: si la acción no cabe al lado, baja a su propia línea.
- 16/11/2026 · **Cerrar y acción componen el IconButton y el Button** (regla 31 de `/dsdd`, decisión del responsable del DSDD): cerrar es un IconButton tertiary-neutral `sm` y la acción, un Button secondary `sm`. La acción iba en 700 para no distinguirse solo por el color; como Button tertiary quedaba en 600, igual que el mensaje, así que pasa al secondary, que se distingue por su contorno (WCAG 1.4.1). Sustituye a la decisión del peso 700 del 14/11/2026. El área de cerrar en Web pasa a ser la del IconButton `sm`.
- 17/11/2026 · **Título de cuatro palabras y mensaje de doce como mucho (`maxWords`).** El toast desaparece solo: lo que no se lee en dos líneas antes de que se vaya no se ha dicho.
- 17/11/2026 · **Sin tokens propios en la acción y cerrar** (fuente v6.0.0, CDS-T41). Se pintan con los del componente que componen (regla 31): ningún archivo de Figma enlazaba los suyos, que repetían los mismos semánticos. Se borraron `toast.action.*`, `toast.close.*` y `toast.close-size`.
- 15/12/2026 · **Superficie invertida, `surface.inverse.default`** (decisión del responsable del DSDD, CDS-T76; sale de la revisión de Iván: «parece un alert»).
  Sustituye a la superficie elevada del 14/11/2026: con la misma superficie, el mismo borde y los mismos iconos, el Toast y el Alert solo se
  distinguían por la sombra. Lo que aquel día lo impedía ya está resuelto: hay un color de icono de cada tipo para esta superficie
  (`icon.states.<tipo>.inverse`) y los controles tienen su variante, Button secondary-inverse e IconButton tertiary-inverse. Es la práctica de
  Material 3 (`inverse-surface`) y de Polaris. El borde del tipo se va: sobre azul marino no añade nada al icono.
- 15/12/2026 · **Un mensaje propio por tipo en los ejemplos.** Los cuatro enseñaban el de éxito, y el de error decía que el producto se agregó.
