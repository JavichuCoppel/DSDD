# ProgressBar · Android

**Versión del contrato:** 0.3.1 · **Categoría:** status · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** XML, Jetpack Compose

## Propósito y alcance

Enseña cuánto lleva completado un proceso, o que sigue en curso cuando no se sabe cuánto le falta.

> **Borrador.** Propuesta del 14/11/2026, a partir del inventario de los Figma de producción de Web, Android e iOS. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

La ProgressBar enseña cuánto lleva completado un proceso que tarda, para que quien espera sepa que avanza y cuánto le falta. Cuando no se sabe cuánto falta, enseña al menos que el proceso sigue en curso: es la indeterminada (`state.indeterminate`). Solo informa: no se pulsa, no se enfoca y no cambia nada.

Sus vecinos: si la espera es corta y no se puede medir, es un Spinner, y si ocurre dentro de un botón, el `loading` del Button. Si la persona elige un valor arrastrando, es un Slider, otro componente aunque se le parezca. Si el proceso tiene pasos con nombre y hay que enseñar cuáles se han hecho y cuál es el actual, como el checkout, es un Stepper. Si lo que se mide no avanza hacia un final, como el crédito disponible, es un medidor.

```ejemplo
partial showValue: Subiendo tu identificación
```

Esta spec se genera desde `componentes/progress-bar/progress-bar.contrato.json`, `componentes/progress-bar/progress-bar.guia.md`, `componentes/progress-bar/progress-bar.android.md`, `tokens/componentes/progress-bar.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

Procesos que tardan más de unos segundos y cuyo avance se puede medir: subir un documento de identidad para un crédito, descargar un estado de cuenta, o un avance por pasos sin nombre, que se anuncia como «Paso 2 de 4». Mientras el sistema aún no sabe cuánto falta, como al validar una solicitud, la barra va en indeterminada, y pasa a determinada en cuanto lo sabe.

Una barra por proceso. Si hay varios a la vez, como una subida de varios archivos, cada archivo lleva la suya, o una sola cuenta el total con `data.valueText` («3 de 5 archivos»).

### Cuándo usarlo

```ejemplo
steps lg showValue: Elige cómo quieres pagar
indeterminate lg: Validando tu solicitud
```

- Para un proceso que tarda más de unos segundos y cuyo avance se puede medir: subir un archivo, completar los pasos de una compra, descargar un documento.
- `indeterminate` solo mientras no se sabe cuánto falta: en cuanto se sabe, la barra pasa a determinada.
- Con un nombre que diga qué se completa: `label`, o `accessibility.label` si ese texto ya está escrito cerca.
- `valueText` cuando el avance se cuenta en pasos o en unidades: «Paso 2 de 4», «3 de 5 archivos».
- Al terminar, el resultado lo dice otro componente, como un Alert: la barra no avisa sola.

### Cuándo no usarlo

```ejemplo
partial showValue: Crédito disponible
```

- Para una espera de menos de un segundo: no hace falta ningún indicador.
- Para una espera corta cuyo avance no se puede medir: eso es un Spinner, o el loading del Button si ocurre dentro de un botón.
- Para que la persona elija un valor arrastrando: eso es un Slider.
- Para medir una cantidad que no avanza hacia un final, como el crédito disponible: eso es un medidor.
- Para un proceso de varios pasos con su nombre, que enseña cuáles se han hecho y cuál es el actual, como el checkout: eso es un Stepper.
- Sobre una superficie que no sea del sistema, como una foto: el relleno pierde su contraste.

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

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | El bloque entero, a todo el ancho de su contenedor: arriba la línea de la etiqueta y el valor, y debajo la barra. |
| `label` | text | Con `data.label` | No | Qué se está completando, a la izquierda de la línea de arriba. |
| `value` | text | Con `config.showValue` | No | Cuánto va: el porcentaje, o data.valueText si se cuenta en pasos o en unidades. A la derecha de la línea de arriba. No sale en la indeterminada. |
| `track` | indicator | Siempre | No | Lo que queda por completar. Va separada del relleno por un hueco. |
| `fill` | indicator | Siempre | No | Lo que ya se completó, desde el inicio de la pista. En la indeterminada es un tramo que la recorre. |
| `stop-indicator` | indicator | Opcional | No | Un punto al final de la pista, con el color del relleno, que marca dónde está el 100 %. No sale en la indeterminada ni al completarse, porque el relleno ya llega al final. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, checkout-progress).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | `label` | — | Qué se está completando. Es también el nombre accesible de la barra. Sin él, la barra necesita accessibility.label. Como mucho, 5 palabras. |
| `valueText` | string | — | — | No | `value` | — | El valor en palabras, cuando el porcentaje no es lo que entiende quien lo lee: «Paso 2 de 4», «3 de 5 archivos». Se pinta en el valor y se anuncia en lugar del porcentaje. |
| `value` | number | — | `0` | No | `fill` | — | Cuánto se ha completado, de 0 a config.max. Fija el largo del relleno. No cuenta en la indeterminada. |

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` · `lg` | `md` | No | — | `progress-bar.size.*` | Tamaño: el grosor de la barra y el del texto. Las apps usan lg. |
| `showValue` | boolean | — | `true` | No | `value` | — | Pinta el valor a la derecha de la etiqueta. |
| `max` | number | — | `100` | No | — | — | El valor que completa la barra. Con pasos o unidades, su número: 4 en una compra de cuatro pasos. El inicio es siempre 0. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `indeterminate` | boolean | — | `false` | No | — | `progress-bar.loop-duration` · `progress-bar.loop-easing` · `progress-bar.pulse-opacity` | El proceso sigue en curso pero no se sabe cuánto le falta. Un tramo del relleno recorre la pista, sin valor ni marca de fin. Con «reducir movimiento», el tramo no se desplaza: pulsa quieto en el centro. |

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `progressbar` · teclado: —.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | — | — | Nombre accesible de la barra cuando no lleva etiqueta visible, porque lo que se completa ya está escrito cerca, como el título de la pantalla. |

### events · qué avisa

Sin propiedades en esta parte.

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `state.indeterminate` = `false` | al menos una de `data.label`, `accessibility.label` | error | Una barra de progreso necesita un nombre: data.label, o accessibility.label si no lleva etiqueta visible. |
| `state.indeterminate` = `true` | al menos una de `data.label`, `accessibility.label` | error | Una barra indeterminada no anuncia valor: su nombre, data.label o accessibility.label, es lo único que dice qué se está haciendo. |
| `state.indeterminate` = `true` | que no esté `data.valueText` | warning | En la indeterminada no se sabe cuánto va: data.valueText no se pinta ni se anuncia. |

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

## Estados

No se pulsa ni se enfoca: `interactions` va vacío. Lo que cambia es la situación.

| Estado | Qué pasa |
|---|---|
| Determinada | `state.indeterminate` en `false`. Cuando cambia `data.value`, el relleno llega a su largo nuevo en `progress-bar.transition-duration`, con `progress-bar.transition-easing`. Con «reducir movimiento», salta sin transición. |
| Completada | `data.value` igual a `config.max`: el relleno ocupa la pista entera y la marca de fin no se pinta. La barra no anuncia nada: el resultado lo dice otro componente. |
| Indeterminada | `state.indeterminate` en `true`: el tramo recorre la pista de un extremo al otro en `progress-bar.loop-duration`, con `progress-bar.loop-easing`, una y otra vez. Sin valor ni marca de fin, y `data.value` no cuenta. |
| Indeterminada con «reducir movimiento» | El tramo no se desplaza: queda quieto en el centro y va de opacidad completa a `progress-bar.pulse-opacity` y vuelve, en `progress-bar.loop-duration`. En el centro no se confunde con un valor, porque un valor siempre empieza en el inicio de la pista. |

### En Android

- **Hueco y marca de fin:** `gapSize` y `drawStopIndicator` en Compose, con `progress-bar.track-gap` y el color `progress-bar.stop.bg.default`; en XML, `app:indicatorTrackGapSize` y `app:trackStopIndicatorSize`. Desde qué versión de Material los tiene cada tecnología, por confirmar.
- **Indeterminada:** la animación de Material se sustituye por la del DS, con `progress-bar.loop-duration`. Cómo se cambia su duración en Compose y en XML, por confirmar.
- **«Reducir movimiento»:** si el sistema tiene las animaciones quitadas (escala de animación en 0), el tramo queda quieto en el centro y pulsa hasta `progress-bar.pulse-opacity`, y el relleno salta sin transición. Cómo se lee ese ajuste en cada tecnología, por confirmar.

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `progress-bar.label.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Color de la etiqueta. |
| `progress-bar.value.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | Color del valor. |
| `progress-bar.track.bg.default` | color | `indicator.track` | #B5B5B5 | #4A4A4A | Color de la pista. |
| `progress-bar.fill.bg.default` | color | `indicator.fill` | #1C42E8 | #758BEC | Color del relleno, y del tramo que se mueve en la indeterminada. |
| `progress-bar.stop.bg.default` | color | `indicator.fill` | #1C42E8 | #758BEC | Color de la marca de fin: el del relleno, para que el final de la pista se vea con 3:1. |
| `progress-bar.size.sm.height` | dimension | `spacing.4` | 4px | 4px | Grosor de la pista, del relleno y del diámetro de la marca de fin. |
| `progress-bar.size.sm.font-size` | dimension | `font-size.body.sm` | 12px | 12px | Tamaño de la etiqueta y del valor. |
| `progress-bar.size.md.height` | dimension | `spacing.6` | 6px | 6px | Grosor de la pista, del relleno y del diámetro de la marca de fin. |
| `progress-bar.size.md.font-size` | dimension | `font-size.body.md` | 14px | 14px | Tamaño de la etiqueta y del valor. |
| `progress-bar.size.lg.height` | dimension | `spacing.8` | 8px | 8px | Grosor de la pista, del relleno y del diámetro de la marca de fin. |
| `progress-bar.size.lg.font-size` | dimension | `font-size.body.lg` | 16px | 16px | Tamaño de la etiqueta y del valor. |
| `progress-bar.radius` | dimension | `rounded.full` | 999px | 999px | Esquinas de la pista, del relleno y de la marca de fin: redondas. |
| `progress-bar.track-gap` | dimension | `spacing.4` | 4px | 4px | Hueco entre el relleno y la pista, y entre el tramo de la indeterminada y la pista. |
| `progress-bar.label-gap` | dimension | `spacing.8` | 8px | 8px | Separación entre la línea de la etiqueta y el valor, y la barra. |
| `progress-bar.value-gap` | dimension | `spacing.8` | 8px | 8px | Separación entre la etiqueta y el valor, en la misma línea: la etiqueta ocupa lo que sobra y no llega a tocar el valor. |
| `progress-bar.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Familia de la etiqueta y del valor. |
| `progress-bar.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso de la etiqueta y del valor. En Sharp Sans, el 400 pinta muy poca tinta para un texto de 12 a 16 px. |
| `progress-bar.line-height` | number | `line-height.label` | 1.3 | 1.3 | Interlineado de la etiqueta y del valor. |
| `progress-bar.transition-duration` | duration | `motion.duration.base` | 200ms | 200ms | Lo que tarda el relleno en llegar a su valor nuevo. |
| `progress-bar.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | Curva con la que el relleno llega a su valor nuevo. |
| `progress-bar.loop-duration` | duration | `motion.duration.loop` | 1000ms | 1000ms | Lo que tarda el tramo de la indeterminada en recorrer la pista de un extremo al otro; con «reducir movimiento», cada ida o vuelta de su pulso. |
| `progress-bar.loop-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | Curva del recorrido y del pulso de la indeterminada: arranca y frena, porque empieza y acaba. La lineal, motion.easing.loop, es la de un giro continuo. |
| `progress-bar.pulse-opacity` | number | `opacity.loading` | 0.5 | 0.5 | Con «reducir movimiento», la indeterminada no se desplaza: su tramo, quieto en el centro, va de opacidad completa a esta y vuelve. |

## Contenido

Guía de voz: contenido/escritura. Límites: `label`, como mucho 5 palabras.

## Accesibilidad

- **Rol:** `progressbar`, con el valor entre 0 y `config.max`. Se anuncia el porcentaje o, si lo hay, `data.valueText`. La indeterminada no lleva valor: se anuncia como barra de progreso en curso, con su nombre.
- **Nombre:** `data.label` o, si no hay etiqueta visible, `accessibility.label`. Es obligatorio (`constraints`): una barra sin nombre se anuncia como «barra de progreso» sin decir de qué.
- **No interrumpe.** Un cambio de valor no se anuncia solo, como dice el patrón de ARIA para `progressbar`: quien la usa con lector de pantalla la consulta cuando quiere. Al terminar, el resultado lo dice otro componente, como un Alert.
- **Movimiento:** la indeterminada respeta «reducir movimiento» en las tres plataformas (Estados), y la transición del relleno también.
- **Contraste.** El relleno y la marca de fin son lo que hay que ver para entender el avance, y llegan a 3:1 frente a todo lo que los rodea, que es siempre la superficie: el hueco de `progress-bar.track-gap` los separa de la pista. La pista es decorativa a efectos de WCAG 1.4.11, porque el final lo marca la marca de fin y el número lo da el valor. El texto llega a 4,5:1.

| Token | Tema | `surface.raised` | `surface.background.subtle` | `surface.background.primary` |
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

### En Android

- **Nivel WCAG:** AA · **Rol:** barra de progreso (`ProgressBarRangeInfo`).

**TalkBack**

- `LinearProgressIndicator` anuncia el porcentaje con su `ProgressBarRangeInfo`; con `data.valueText`, `stateDescription` lo sustituye y TalkBack dice «Paso 2 de 4».
- En la indeterminada, `ProgressBarRangeInfo.Indeterminate`: TalkBack la anuncia en curso, sin valor.
- El nombre sale de la etiqueta o de `accessibility.label` en `contentDescription`. La etiqueta visible no se lee dos veces: el `Text` de la etiqueta va con `clearAndSetSemantics` y su texto pasa al indicador (por confirmar en XML).
- Un cambio de valor no se anuncia solo. El resultado, al terminar, lo dice otro componente.

## Reglas: siempre y nunca

### Siempre

- Para un proceso que tarda más de unos segundos y cuyo avance se puede medir: subir un archivo, completar los pasos de una compra, descargar un documento.
- indeterminate solo mientras no se sabe cuánto falta: en cuanto se sabe, la barra pasa a determinada.
- Con un nombre que diga qué se completa: label, o accessibility.label si ese texto ya está escrito cerca.
- valueText cuando el avance se cuenta en pasos o en unidades: «Paso 2 de 4», «3 de 5 archivos».
- Al terminar, el resultado lo dice otro componente, como un Alert: la barra no avisa sola.

### Nunca

- Para una espera de menos de un segundo: no hace falta ningún indicador.
- Para una espera corta cuyo avance no se puede medir: eso es un Spinner, o el loading del Button si ocurre dentro de un botón.
- Para que la persona elija un valor arrastrando: eso es un Slider.
- Para medir una cantidad que no avanza hacia un final, como el crédito disponible: eso es un medidor.
- Para un proceso de varios pasos con su nombre, que enseña cuáles se han hecho y cuál es el actual, como el checkout: eso es un Stepper.
- Sobre una superficie que no sea del sistema, como una foto: el relleno pierde su contraste.

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML | beta | 0.1.0 | 14/11/2026 | LinearProgressIndicator de Material Components, con hueco y marca de fin |
| Jetpack Compose | beta | 0.1.0 | 14/11/2026 | LinearProgressIndicator de Material 3, envuelto en DsProgressBar |

#### Cómo se llama cada parte del contrato

| Contrato | XML | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` | `Modifier.testTag` |
| `data.label` | Un `TextView` encima, enlazado con `labelFor` | Parámetro `label` de `DsProgressBar`, que pinta un `Text` y da el nombre a la barra |
| `data.valueText` | `stateDescription` del indicador y el texto del valor | Parámetro `valueText`, que va a `semantics { stateDescription }` y al texto del valor |
| `data.value` | `setProgressCompat(value, animated)` | Parámetro `value`, que pasa `progress = { value / max }` |
| `config.size` | `app:trackThickness` con `@dimen/progress_bar_size_<tamaño>_height` | Parámetro `size`, que fija el grosor con `DsTokens.ProgressBarSize<Tamaño>Height` |
| `config.showValue` | Un `TextView` del valor, a la derecha de la etiqueta | Parámetro `showValue` |
| `config.max` | `android:max` | Parámetro `max` |
| `state.indeterminate` | `android:indeterminate` | Parámetro `indeterminate`: llama a la versión de `LinearProgressIndicator` sin `progress` |
| `accessibility.label` | `contentDescription` del indicador | Parámetro `accessibilityLabel`, que va a `semantics { contentDescription }` |

#### Variantes

Sin variantes de color. En las apps se usa `config.size` `lg`.

#### Área táctil y texto

- No se pulsa: no tiene área táctil.
- La etiqueta y el valor escalan con el tamaño de letra del sistema, en sp; si no caben en una línea, la etiqueta pasa a dos.

#### Reglas de la plataforma

- Los colores y las medidas salen de los tokens `progress-bar.*`; nunca un color suelto en el componente.
- Ocupa el ancho de su contenedor, `match_parent` o `fillMaxWidth`.
- Esquinas redondas en el relleno y en la pista: `StrokeCap.Round` en Compose y `app:trackCornerRadius` en XML, con `progress-bar.radius`.

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`progress-bar.fill.bg.default` → `@color/progress_bar_fill_bg_default`). Cada ficha enseña solo los de su tecnología.

#### XML · Uso

```xml
<com.google.android.material.progressindicator.LinearProgressIndicator
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:tag="checkout-progress"
    android:max="4"
    android:progress="2"
    app:trackThickness="@dimen/progress_bar_size_lg_height"
    app:trackCornerRadius="@dimen/progress_bar_radius"
    app:indicatorColor="@color/progress_bar_fill_bg_default"
    app:trackColor="@color/progress_bar_track_bg_default"
    app:indicatorTrackGapSize="@dimen/progress_bar_track_gap"
    app:trackStopIndicatorSize="@dimen/progress_bar_size_lg_height" />
```

#### Jetpack Compose · Uso

```kotlin
DsProgressBar(label = "Elige cómo quieres pagar", value = 2f, max = 4f, valueText = "Paso 2 de 4")

DsProgressBar(label = "Validando tu solicitud", indeterminate = true)
```

#### Jetpack Compose · Componente

```kotlin
@Composable
fun DsProgressBar(
    modifier: Modifier = Modifier,
    label: String? = null,
    valueText: String? = null,
    value: Float = 0f,
    size: ProgressBarSize = ProgressBarSize.Lg,
    showValue: Boolean = true,
    max: Float = 100f,
    indeterminate: Boolean = false,
    accessibilityLabel: String? = null,
) {
    val porcentaje = ((value.coerceIn(0f, max) / max) * 100).roundToInt()
    val nombre = label ?: accessibilityLabel
    Column(modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(DsTokens.ProgressBarLabelGap)) {
        Row(Modifier.fillMaxWidth().clearAndSetSemantics {}, horizontalArrangement = Arrangement.SpaceBetween) {
            label?.let { Text(it, color = DsTokens.ProgressBarLabelTextDefault, style = size.textStyle) }
            if (showValue && !indeterminate) Text(valueText ?: "$porcentaje%", color = DsTokens.ProgressBarValueTextDefault, style = size.textStyle)
        }
        val semantica = Modifier.fillMaxWidth().height(size.height).semantics {
            nombre?.let { contentDescription = it }
            if (!indeterminate) valueText?.let { stateDescription = it }
        }
        if (indeterminate) {
            // La animación del DS (progress-bar.loop-duration) y su versión quieta con «reducir movimiento»: por confirmar
            LinearProgressIndicator(modifier = semantica, color = DsTokens.ProgressBarFillBgDefault,
                trackColor = DsTokens.ProgressBarTrackBgDefault, strokeCap = StrokeCap.Round, gapSize = DsTokens.ProgressBarTrackGap)
        } else {
            LinearProgressIndicator(progress = { value.coerceIn(0f, max) / max }, modifier = semantica,
                color = DsTokens.ProgressBarFillBgDefault, trackColor = DsTokens.ProgressBarTrackBgDefault,
                strokeCap = StrokeCap.Round, gapSize = DsTokens.ProgressBarTrackGap,
                drawStopIndicator = { /* punto de progress-bar.stop.bg.default al final de la pista */ })
        }
    }
}
```

## Traducción a Figma

Component set `ProgressBar`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `indeterminate` | variante | `false` · `true` | `state.indeterminate` |
| `value` | variante | valores de ejemplo | `data.value` |
| `showLabel` | booleano | — | `data.label`: enseña `label` |
| `label` | texto | — | `data.label` |
| `showValue` | booleano | — | `config.showValue`: enseña `value` |

**Sin propiedad propia en Figma:**

- `config.max`: es un dato de configuración, no cambia el máster
- `data.valueText`: lo enseña `config.showValue`

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `progress-bar`: 23 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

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

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |

## Contrato completo · JSON

Contenido íntegro de `componentes/progress-bar/progress-bar.contrato.json`, con SHA-1 `be5d7f9c5ac63ec0fec2390656d7ad4087d5c396`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "progress-bar",
  "name": "ProgressBar",
  "version": "0.3.1",
  "category": "status",
  "description": "Enseña cuánto lleva completado un proceso, o que sigue en curso cuando no se sabe cuánto le falta.",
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
      "description": "El bloque entero, a todo el ancho de su contenedor: arriba la línea de la etiqueta y el valor, y debajo la barra."
    },
    {
      "name": "label",
      "kind": "text",
      "presentWhen": "data.label",
      "description": "Qué se está completando, a la izquierda de la línea de arriba."
    },
    {
      "name": "value",
      "kind": "text",
      "presentWhen": "config.showValue",
      "description": "Cuánto va: el porcentaje, o data.valueText si se cuenta en pasos o en unidades. A la derecha de la línea de arriba. No sale en la indeterminada."
    },
    {
      "name": "track",
      "kind": "indicator",
      "required": true,
      "description": "Lo que queda por completar. Va separada del relleno por un hueco."
    },
    {
      "name": "fill",
      "kind": "indicator",
      "required": true,
      "description": "Lo que ya se completó, desde el inicio de la pista. En la indeterminada es un tramo que la recorre."
    },
    {
      "name": "stop-indicator",
      "kind": "indicator",
      "description": "Un punto al final de la pista, con el color del relleno, que marca dónde está el 100 %. No sale en la indeterminada ni al completarse, porque el relleno ya llega al final."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, checkout-progress)."
  },
  "data": [
    {
      "name": "label",
      "type": "string",
      "description": "Qué se está completando. Es también el nombre accesible de la barra. Sin él, la barra necesita accessibility.label.",
      "part": "label",
      "maxWords": 5
    },
    {
      "name": "valueText",
      "type": "string",
      "description": "El valor en palabras, cuando el porcentaje no es lo que entiende quien lo lee: «Paso 2 de 4», «3 de 5 archivos». Se pinta en el valor y se anuncia en lugar del porcentaje.",
      "part": "value"
    },
    {
      "name": "value",
      "type": "number",
      "default": 0,
      "description": "Cuánto se ha completado, de 0 a config.max. Fija el largo del relleno. No cuenta en la indeterminada.",
      "part": "fill"
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "size",
      "type": "enum",
      "values": [
        "sm",
        "md",
        "lg"
      ],
      "default": "md",
      "description": "Tamaño: el grosor de la barra y el del texto. Las apps usan lg.",
      "tokens": [
        "progress-bar.size.*"
      ]
    },
    {
      "name": "showValue",
      "type": "boolean",
      "default": true,
      "description": "Pinta el valor a la derecha de la etiqueta.",
      "part": "value"
    },
    {
      "name": "max",
      "type": "number",
      "default": 100,
      "description": "El valor que completa la barra. Con pasos o unidades, su número: 4 en una compra de cuatro pasos. El inicio es siempre 0."
    }
  ],
  "state": [
    {
      "name": "indeterminate",
      "type": "boolean",
      "default": false,
      "description": "El proceso sigue en curso pero no se sabe cuánto le falta. Un tramo del relleno recorre la pista, sin valor ni marca de fin. Con «reducir movimiento», el tramo no se desplaza: pulsa quieto en el centro.",
      "tokens": [
        "progress-bar.loop-duration",
        "progress-bar.loop-easing",
        "progress-bar.pulse-opacity"
      ]
    }
  ],
  "interactions": {},
  "accessibility": {
    "role": "progressbar",
    "keyboard": [],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "description": "Nombre accesible de la barra cuando no lleva etiqueta visible, porque lo que se completa ya está escrito cerca, como el título de la pantalla."
      }
    ]
  },
  "events": [],
  "constraints": [
    {
      "when": {
        "state.indeterminate": false
      },
      "require": {
        "anyOf": [
          "data.label",
          "accessibility.label"
        ]
      },
      "severity": "error",
      "message": "Una barra de progreso necesita un nombre: data.label, o accessibility.label si no lleva etiqueta visible."
    },
    {
      "when": {
        "state.indeterminate": true
      },
      "require": {
        "anyOf": [
          "data.label",
          "accessibility.label"
        ]
      },
      "severity": "error",
      "message": "Una barra indeterminada no anuncia valor: su nombre, data.label o accessibility.label, es lo único que dice qué se está haciendo."
    },
    {
      "when": {
        "state.indeterminate": true
      },
      "require": {
        "absent": "data.valueText"
      },
      "severity": "warning",
      "message": "En la indeterminada no se sabe cuánto va: data.valueText no se pinta ni se anuncia."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para un proceso que tarda más de unos segundos y cuyo avance se puede medir: subir un archivo, completar los pasos de una compra, descargar un documento.",
      "indeterminate solo mientras no se sabe cuánto falta: en cuanto se sabe, la barra pasa a determinada.",
      "Con un nombre que diga qué se completa: label, o accessibility.label si ese texto ya está escrito cerca.",
      "valueText cuando el avance se cuenta en pasos o en unidades: «Paso 2 de 4», «3 de 5 archivos».",
      "Al terminar, el resultado lo dice otro componente, como un Alert: la barra no avisa sola."
    ],
    "never": [
      "Para una espera de menos de un segundo: no hace falta ningún indicador.",
      "Para una espera corta cuyo avance no se puede medir: eso es un Spinner, o el loading del Button si ocurre dentro de un botón.",
      "Para que la persona elija un valor arrastrando: eso es un Slider.",
      "Para medir una cantidad que no avanza hacia un final, como el crédito disponible: eso es un medidor.",
      "Para un proceso de varios pasos con su nombre, que enseña cuáles se han hecho y cuál es el actual, como el checkout: eso es un Stepper.",
      "Sobre una superficie que no sea del sistema, como una foto: el relleno pierde su contraste."
    ]
  }
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/progress-bar/progress-bar.contrato.json` | `be5d7f9c5ac63ec0fec2390656d7ad4087d5c396` |
| `componentes/progress-bar/progress-bar.guia.md` | `76d606682af98aed8166a482e0c8a64cac468464` |
| `componentes/progress-bar/progress-bar.android.md` | `ee091ae5ae658796a7ffb1363e6da8ac1285df41` |
| `tokens/componentes/progress-bar.tokens.json` | `3e0d854dfec8936ad55bc2d1bdf4293549096904` |
