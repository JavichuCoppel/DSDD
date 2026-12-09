# ProgressBar

## Definición

> **Borrador.** Propuesta del 14/11/2026, a partir del inventario de los Figma de producción de Web, Android e iOS. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

La ProgressBar enseña cuánto lleva completado un proceso que tarda, para que quien espera sepa que avanza y cuánto le falta. Cuando no se sabe cuánto falta, enseña al menos que el proceso sigue en curso: es la indeterminada (`state.indeterminate`). Solo informa: no se pulsa, no se enfoca y no cambia nada.

Sus vecinos: si la espera es corta y no se puede medir, es un Spinner, y si ocurre dentro de un botón, el `loading` del Button. Si la persona elige un valor arrastrando, es un Slider, otro componente aunque se le parezca. Si el proceso tiene pasos con nombre y hay que enseñar cuáles se han hecho y cuál es el actual, como el checkout, es un Stepper. Si lo que se mide no avanza hacia un final, como el crédito disponible, es un medidor.

```ejemplo
partial showValue: Subiendo tu identificación
```

## Casos de uso

Procesos que tardan más de unos segundos y cuyo avance se puede medir: subir un documento de identidad para un crédito, descargar un estado de cuenta, o un avance por pasos sin nombre, que se anuncia como «Paso 2 de 4». Mientras el sistema aún no sabe cuánto falta, como al validar una solicitud, la barra va en indeterminada, y pasa a determinada en cuanto lo sabe.

Una barra por proceso. Si hay varios a la vez, como una subida de varios archivos, cada archivo lleva la suya, o una sola cuenta el total con `data.valueText` («3 de 5 archivos»).

## Cuándo usarlo

```ejemplo
steps lg showValue: Elige cómo quieres pagar
indeterminate lg: Validando tu solicitud
```

- Para un proceso que tarda más de unos segundos y cuyo avance se puede medir: subir un archivo, completar los pasos de una compra, descargar un documento.
- `indeterminate` solo mientras no se sabe cuánto falta: en cuanto se sabe, la barra pasa a determinada.
- Con un nombre que diga qué se completa: `label`, o `accessibility.label` si ese texto ya está escrito cerca.
- `valueText` cuando el avance se cuenta en pasos o en unidades: «Paso 2 de 4», «3 de 5 archivos».
- Al terminar, el resultado lo dice otro componente, como un Alert: la barra no avisa sola.

## Cuándo no usarlo

```ejemplo
partial showValue: Crédito disponible
```

- Para una espera de menos de un segundo: no hace falta ningún indicador.
- Para una espera corta cuyo avance no se puede medir: eso es un Spinner, o el loading del Button si ocurre dentro de un botón.
- Para que la persona elija un valor arrastrando: eso es un Slider.
- Para medir una cantidad que no avanza hacia un final, como el crédito disponible: eso es un medidor.
- Para un proceso de varios pasos con su nombre, que enseña cuáles se han hecho y cuál es el actual, como el checkout: eso es un Stepper.
- Sobre una superficie que no sea del sistema, como una foto: el relleno pierde su contraste.

## Variantes y jerarquías

```ejemplo
empty showValue: Sin empezar
partial showValue: A medias
steps showValue: Por pasos
complete showValue: Completada
indeterminate: Indeterminada
```

No tiene variantes de color: el resultado, bueno o malo, lo dice otro componente al terminar. Lo que cambia es la situación:

| Situación | Cómo se ve | Cuándo |
|---|---|---|
| Determinada | El relleno crece desde el inicio de la pista hasta `data.value`, y la marca de fin señala el final. | Se sabe cuánto falta. |
| Por pasos | Igual, con `config.max` en el número de pasos y `data.valueText` en el valor («Paso 2 de 4»). | El avance se cuenta en pasos o en unidades. |
| Completada | El relleno llega al final y tapa la marca de fin. | `data.value` llega a `config.max`. |
| Indeterminada | Un tramo del relleno recorre la pista, sin valor ni marca de fin (`state.indeterminate`). | Aún no se sabe cuánto falta. |

`config.size` elige el grosor y el texto: `sm`, `md` (por defecto) y `lg`. Las apps usan `lg`.

## Anatomía

```ejemplo
partial showValue: Subiendo tu identificación
```

1. **Contenedor** (`container`): ocupa el ancho de su contenedor. Arriba va la línea de la etiqueta y el valor, y debajo la barra, separadas `progress-bar.label-gap`.
2. **Etiqueta** (`label`): opcional, con `data.label`. Qué se está completando, a la izquierda, en `progress-bar.label.text.default`.
3. **Valor** (`value`): con `config.showValue`, a la derecha de la etiqueta. El porcentaje de `data.value` sobre `config.max`, redondeado, o `data.valueText` si lo hay, en `progress-bar.value.text.default`. No sale en la indeterminada.
4. **Pista** (`track`): lo que queda por completar, en `progress-bar.track.bg.default`, con el grosor de `progress-bar.size.<tamaño>.height` y las esquinas redondas de `progress-bar.radius`.
5. **Relleno** (`fill`): lo que ya se completó, en `progress-bar.fill.bg.default`. Entre el relleno y la pista queda un hueco de `progress-bar.track-gap`. En la indeterminada es un tramo, de un 40 % del largo de la pista, que la recorre.
6. **Marca de fin** (`stop-indicator`): un punto al final de la pista, en `progress-bar.stop.bg.default`, con el diámetro del grosor de la barra. Marca dónde está el 100 %. No sale en la indeterminada ni al completarse.

**Otros tokens del componente.** Tipografía: `progress-bar.font-family`, `progress-bar.font-weight`, `progress-bar.line-height`. Medidas: `progress-bar.value-gap`. Qué pinta cada uno lo dice su descripción en `progress-bar.tokens.json`.

## Estados

No se pulsa ni se enfoca: `interactions` va vacío. Lo que cambia es la situación.

| Estado | Qué pasa |
|---|---|
| Determinada | `state.indeterminate` en `false`. Cuando cambia `data.value`, el relleno llega a su largo nuevo en `progress-bar.transition-duration`, con `progress-bar.transition-easing`. Con «reducir movimiento», salta sin transición. |
| Completada | `data.value` igual a `config.max`: el relleno ocupa la pista entera y la marca de fin no se pinta. La barra no anuncia nada: el resultado lo dice otro componente. |
| Indeterminada | `state.indeterminate` en `true`: el tramo recorre la pista de un extremo al otro en `progress-bar.loop-duration`, con `progress-bar.loop-easing`, una y otra vez. Sin valor ni marca de fin, y `data.value` no cuenta. |
| Indeterminada con «reducir movimiento» | El tramo no se desplaza: queda quieto en el centro y va de opacidad completa a `progress-bar.pulse-opacity` y vuelve, en `progress-bar.loop-duration`. En el centro no se confunde con un valor, porque un valor siempre empieza en el inicio de la pista. |

## Accesibilidad

- **Rol:** `progressbar`, con el valor entre 0 y `config.max`. Se anuncia el porcentaje o, si lo hay, `data.valueText`. La indeterminada no lleva valor: se anuncia como barra de progreso en curso, con su nombre.
- **Nombre:** `data.label` o, si no hay etiqueta visible, `accessibility.label`. Es obligatorio (`constraints`): una barra sin nombre se anuncia como «barra de progreso» sin decir de qué.
- **No interrumpe.** Un cambio de valor no se anuncia solo, como dice el patrón de ARIA para `progressbar`: quien la usa con lector de pantalla la consulta cuando quiere. Al terminar, el resultado lo dice otro componente, como un Alert.
- **Movimiento:** la indeterminada respeta «reducir movimiento» en las tres plataformas (Estados), y la transición del relleno también.
- **Contraste.** El relleno y la marca de fin son lo que hay que ver para entender el avance, y llegan a 3:1 frente a todo lo que los rodea, que es siempre la superficie: el hueco de `progress-bar.track-gap` los separa de la pista. La pista es decorativa a efectos de WCAG 1.4.11, porque el final lo marca la marca de fin y el número lo da el valor. El texto llega a 4,5:1.

| Token | Tema | `surface.raised` | `surface.background.default` | `surface.background.primary` |
|---|---|---|---|---|
| `progress-bar.fill.bg.default` | Coppel Light | 7,01:1 | 5,47:1 | 4,24:1 |
| `progress-bar.fill.bg.default` | Coppel Dark | 4,31:1 | 5,52:1 | 4,31:1 |
| `progress-bar.stop.bg.default` | Coppel Light | 7,01:1 | 5,47:1 | 4,24:1 |
| `progress-bar.stop.bg.default` | Coppel Dark | 4,31:1 | 5,52:1 | 4,31:1 |
| `progress-bar.track.bg.default` | Coppel Light | 2,05:1 | 1,60:1 | 1,24:1 |
| `progress-bar.track.bg.default` | Coppel Dark | 1,53:1 | 1,96:1 | 1,53:1 |
| `progress-bar.label.text.default` | Coppel Light | 16,65:1 | 12,98:1 | 10,06:1 |
| `progress-bar.label.text.default` | Coppel Dark | 10,58:1 | 13,56:1 | 10,58:1 |
| `progress-bar.value.text.default` | Coppel Light | 8,86:1 | 6,91:1 | 5,35:1 |
| `progress-bar.value.text.default` | Coppel Dark | 6,62:1 | 8,49:1 | 6,62:1 |

- El tema lo ponen los tokens: el componente no tiene propiedad de tema.

Está comprobado el contraste de la tabla, calculado desde los semánticos con la fórmula de WCAG 2.2, en Coppel Light y en Coppel Dark. Esta guía no certifica cómo lo anuncia cada lector de pantalla: no se ha probado con NVDA, JAWS, TalkBack ni VoiceOver.

## Decisiones

- 14/11/2026 · **Relleno, hueco y marca de fin.** Entre el relleno y la pista hay un hueco de `progress-bar.track-gap`, y la pista acaba en un punto con el color del relleno: es el indicador lineal de Material 3 desde su revisión de 2024, que separa así el relleno de la pista y añadió la marca de fin para que el final se vea aunque la pista tenga poco contraste. Con ellos, lo que hay que ver (el relleno y el final) toca solo la superficie, y llega a 3:1 sobre las tres en los dos temas. Sin el hueco, ninguna pista sirve: para dar 3:1 sobre `surface.background.primary` tendría que ser un gris medio, y entonces el azul del relleno no se distingue de ella (1,32:1 frente a `color.grey.600`). Si el equipo quiere además una pista con 3:1, el gris que lo cumple es `color.grey.600` en Coppel Light (3,22:1 sobre `surface.background.primary`) y `color.grey.500` en Coppel Dark: es una barra más pesada, en la que lo que falta pesa más que lo hecho.
- 14/11/2026 · **El relleno es azul, `indicator.fill`, y no el amarillo de producción.** El `#FFCA00` de Web se queda en 1,53:1 sobre blanco y en 1,08:1 sobre su pista: el avance no se ve. `indicator.fill` es `color.blue.500` en Coppel Light y `color.blue.300` en Coppel Dark.
- 14/11/2026 · **Dos semánticos nuevos, `indicator.fill` e `indicator.track`.** Ningún rol decía «lo que ya se completó»: `border.selected` tiene el mismo valor, pero es un borde, y `action.primary.bg.default` se queda en 2,82:1 sobre `surface.raised` en Coppel Dark. El grupo vale para cualquier indicador de cantidad, no solo para este componente. La pista es `color.grey.300` en Coppel Light, que se ve algo sobre las tres superficies, y `color.grey.700` en Coppel Dark.
- 14/11/2026 · **Sin el punto del extremo del relleno.** La variante `showTail` de Web ponía un punto azul donde acaba el relleno: repite lo que el relleno ya dice. El punto que sí aporta es la marca de fin, al final de la pista, porque enseña dónde está el 100 %.
- 14/11/2026 · **La pista no cambia de color al completarse.** En Web cambiaba al 100 % (a `#4A4A4A` en una versión y a `#D9E3F2` en otra), sin motivo de uso: al completarse, el relleno ya la tapa.
- 14/11/2026 · **Tres tamaños, `sm`, `md` y `lg`, con grosores de `spacing.4`, `spacing.6` y `spacing.8`**, la escala de Spectrum. Las apps usan `lg`, que es el grosor que ya tenía producción. El texto acompaña: `font-size.body.sm`, `md` y `lg`.
- 14/11/2026 · **Etiqueta y valor van en una línea encima de la barra**, como en Spectrum y React Aria. En producción el porcentaje iba a la derecha de la barra, en un hueco fijo que la acortaba. Encima, la barra ocupa todo el ancho y la etiqueta puede ser larga.
- 14/11/2026 · **Etiqueta y valor en `font-weight.label`, 600.** Producción usa Poppins Regular a 16 px, y el 400 no se copia por su número: en Sharp Sans pinta mucha menos tinta (el Alert midió un 66 % de la de Poppins a 14 px). El valor va en `text.body.secondary` para que la etiqueta mande.
- 14/11/2026 · **`data.valueText` y `config.max` para el avance por pasos.** El checkout de Web contaba pasos con variantes fijas (4 pasos: 0, 33, 66 y 100 %; 5 pasos: de 20 en 20). Con `config.max` en 4 y `data.value` en 2, la barra está a la mitad y se anuncia «Paso 2 de 4» en vez de «50%», que es lo que entiende quien compra (aria-valuetext en web, stateDescription en Android, accessibilityValue en iOS). El inicio es siempre 0: ningún caso de producción empieza en otro número. Si los pasos tienen nombre, como en el checkout de Coppel.com («Datos de entrega», «Formas de pago»), es un Stepper (decidido al publicar el Stepper, 14/11/2026): enseña cuáles se han hecho y cuál es el actual, y no solo cuánto falta.
- 14/11/2026 · **La indeterminada es un estado, `state.indeterminate`, como en el Checkbox.** Es la situación del proceso, no la forma del componente. Su tramo recorre la pista en `motion.duration.loop`, la misma duración que una vuelta del Spinner: toda espera que se repite lleva el mismo ritmo en el sistema. La curva es `motion.easing.default` y no la lineal de `motion.easing.loop`: el recorrido empieza y acaba, y un tramo a velocidad constante se ve mecánico; la lineal es la de un giro sin principio ni fin.
- 14/11/2026 · **«Reducir movimiento»: el tramo pulsa quieto en el centro.** Un tramo parado no diría que el proceso sigue, y uno a la izquierda se leería como un valor. Las guías de Apple piden sustituir el desplazamiento por un fundido: el tramo va de opacidad completa a `opacity.loading`, un semántico nuevo, y vuelve, y cada ida o vuelta dura `motion.duration.loop`, como el pulso del Skeleton.
- 14/11/2026 · **Sin variantes de color de éxito o error.** Ninguna aparece en producción, y un color como único aviso del resultado no cumpliría WCAG 1.4.1: el resultado lo dice un Alert o un Toast.
- 14/11/2026 · **Las páginas «Slider (ProgressBar)» de Android e iOS son otro componente.** Llevan tirador, mínimo y máximo, y la persona cambia el valor: es un Slider, de la categoría `inputs`. No se migra nada de su anatomía.
- 14/11/2026 · **Categoría `status`**, la de la ProgressBar en Spectrum: informa de en qué punto está un proceso.
- 14/11/2026 · Ocupa el ancho de su contenedor. En Figma los másters de producción miden 228, 280 o 320 de ancho: es la medida del máster.
- 17/11/2026 · **La etiqueta, de cinco palabras como mucho (`data.label`, `maxWords`).** Nombra lo que se completa («Subiendo tu identificación»), no lo explica.
- 17/11/2026 · **El porcentaje, con espacio.** Se escribe «60 %», como pide la RAE, con un espacio que no parte la línea (U+00A0).
- 23/11/2026 · **En la interfaz, el porcentaje sin espacio: «60%»** (CDS-T45). Sustituye a la entrada anterior. La guía de escritura de Contenido (fuente `v6.5.0`, posterior) fija «50%» para todo texto de la interfaz, en el español de México, como ya lo escribía el Price; el espacio de la RAE se queda para la prosa de la documentación. Cambian el valor que pinta `config.showValue` y el anuncio del Stepper.
