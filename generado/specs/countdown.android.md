# Countdown · Android

**Versión del contrato:** 0.1.0 · **Categoría:** status · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** XML, Jetpack Compose

## Propósito y alcance

Dice cuánto falta para que termine o empiece algo con fecha: una oferta, el apartado o la reserva, el reenvío de un código o un evento.

> **Borrador (28/11/2026, CDS-T58).** Propuesta de /dsdd, pendiente de revisar con Diseño y con el equipo de desarrollo. Sale del Timer de
> producción de Web (versiones 1.0 y 2.1) y de iOS, y del BodyCountDown de iOS Retail México, que está en trabajo.

Dice cuánto falta para que termine o empiece algo con una fecha real: una oferta por tiempo, el apartado o la reserva de un producto, el momento en que se puede pedir otro código o un evento, como el inicio del Hot Sale. Recibe el momento en que termina (`data.endsAt`) y calcula lo que falta; cuando llega a cero, dice qué pasó (`data.endedText`) y avisa a la pantalla (`events.onEnd`).

Dónde acaba y empieza su vecino: el **Price** dice lo que cuesta y el Countdown cuánto dura ese precio; en una tarjeta conviven, cada uno con lo suyo. El **Badge** es una etiqueta fija («Oferta»): no cuenta nada, y la cuenta va a su lado, nunca dentro. El **ProgressBar** dice cuánto lleva hecho una tarea que avanza; el Countdown, cuánto falta para una hora del reloj. El **Alert** avisa de algo que pide atención: que la oferta terminó ya lo dice el propio Countdown en el mismo sitio.

Esta spec se genera desde `componentes/countdown/countdown.contrato.json`, `componentes/countdown/countdown.guia.md`, `componentes/countdown/countdown.android.md`, `tokens/componentes/countdown.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

Los cuatro usos que ha fijado Coppel (respuestas de negocio del 22/11/2026):

- **Ofertas por tiempo**: el Hot Sale, el Buen Fin o la oferta del día, en un banner, la cabecera de una campaña o la tarjeta de producto.
  `boxed`, con la acción que anticipa al lado («Ver ofertas»). Se ven días, horas y minutos, y los segundos solo en la última hora
  (`config.seconds` `last-hour`). Al llegar a cero dice que terminó («La oferta terminó») y la pantalla quita la acción de comprar.
- **El apartado o la reserva**: cuánto le queda a la persona para recoger o pagar lo que apartó. `inline`, en la ficha del pedido.
- **El reenvío de un código** (el pattern OTP): mientras no se puede pedir otro, una línea dice cuánto falta («Puedes pedir otro código en
  45 seg»). `inline`, con los segundos siempre (`config.seconds` `always`) y sin pausa (`config.pausable` apagado, decisión del responsable del DSDD del
  28/11/2026): la cuenta es la propia espera de la tarea. Al llegar a cero, `onEnd` habilita el enlace de reenviar y la pantalla lo anuncia.
- **La fecha de un evento**: cuánto falta para que empiece («El Hot Sale empieza en»). `boxed` o `inline` según lo que se destaque.

En una vista, una sola cuenta: dos cuentas compiten y ninguna se lee.

### Cuándo usarlo

- Para decir cuánto falta para que termine o empiece algo con una fecha real: una oferta por tiempo, el apartado o la reserva, el reenvío de un código o un evento.
- Con `data.label`, que dice qué termina o qué empieza: las cifras solas no se entienden.
- `boxed` para una oferta o un evento que se destaca, junto a la acción que anticipa, e `inline` para una espera que se explica en una frase, como el reenvío de un código.
- En una oferta, `data.endedText` dice que terminó al llegar a cero, y la pantalla quita la acción de comprar con `onEnd`.
- Con la pausa a la vista (`config.pausable`), salvo cuando la cuenta es la espera de la tarea que se está haciendo.

```ejemplo
boxed pausable: Termina en
inline: Puedes pedir otro código en
```

### Cuándo no usarlo

- Con una fecha que no es la real, o una cuenta que vuelve a empezar al recargar la pantalla: es una urgencia falsa.
- Para un plazo que corre contra la persona mientras rellena algo, como el cierre de la sesión: eso es un aviso con la opción de pedir más tiempo.
- Dentro de un Badge o de un Tag: son etiquetas fijas de una línea; la cuenta va al lado.
- Para decir que la oferta terminó con un Alert aparte: lo dice `data.endedText` en el mismo sitio.
- Sobre el rojo de la promoción (`surface.promotion.default`): la etiqueta se queda por debajo de 4,5:1. La cuenta va sobre las superficies del tema.
- Más de una cuenta en la misma vista: compiten y ninguna se lee.
- Anunciar cada cambio de cifra al lector de pantalla.

## Anatomía

```ejemplo
boxed pausable: Termina en
```

1. **Contenedor** (`container`): la cuenta entera. No tiene fondo propio y no se pulsa.
2. **Etiqueta** (`label`): qué termina o qué empieza («Termina en»). En `boxed` va encima de las cajas, separada por `countdown.label-gap`;
   en `inline`, delante de la cuenta en la misma línea.
3. **Unidad** (`unit`): cada unidad de tiempo que se ve. En `boxed` es una caja con `countdown.boxed.bg.default` y `countdown.radius`,
   que mide al menos `countdown.size.<talla>.min-width`; todas las cajas de una cuenta miden lo que la más ancha, para que la fila no baile.
4. **Cifra** (`value`): el número, con cifras de ancho fijo. En `boxed`, con dos dígitos como mínimo («08»); en `inline`, sin ceros delante.
5. **Nombre de la unidad** (`unit-label`): «días», «horas», «min» y «seg», en minúscula y en singular con 1 («1 día»). En `boxed` va debajo
   de la cifra; en `inline`, detrás.
6. **Pausa** (`pause`): un IconButton `tertiary-neutral` `sm`, sin `toggleable`, detrás de la última unidad y separado por
   `countdown.pause-gap`. Cambia de icono y de nombre con `bindings.paused`: pause y «Pausar la cuenta regresiva» mientras la cuenta se
   actualiza, play y «Reanudar la cuenta regresiva» cuando está detenida. Solo con `config.pausable`.
7. **Texto del final** (`ended-text`): al llegar a cero, sustituye a la etiqueta, las unidades y la pausa («La oferta terminó»).

Los colores, las tipografías y las medidas salen de `countdown.*`; la pausa se pinta con los tokens del IconButton.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | La cuenta: la etiqueta y las unidades, y la pausa detrás. En boxed, la etiqueta va encima y las unidades en fila; en inline, todo en una línea de texto. No tiene fondo propio y no se pulsa. |
| `label` | text | Siempre | No | Qué termina o qué empieza («Termina en», «El Hot Sale empieza en»). Da contexto a las cifras y empieza el nombre accesible. |
| `unit` | container | Siempre | No | Cada unidad de tiempo que se ve: días, horas, minutos o segundos. En boxed es una caja con el fondo inverso; en inline, un tramo de texto. Cuáles se ven lo decide el tiempo que falta y config.seconds. |
| `value` | text | Siempre | No | La cifra de la unidad, con números de ancho fijo para que no baile al cambiar. En boxed, con dos dígitos como mínimo («08»). |
| `unit-label` | text | Siempre | No | El nombre de la unidad, en minúscula y en singular con 1: «días», «horas», «min», «seg». |
| `pause` | control | Con `config.pausable` | Sí | Es un IconButton tertiary-neutral sm, sin toggleable, detrás de las unidades: detiene y reanuda la actualización de las cifras (bindings.paused). Cambia de icono y de nombre con bindings.paused: pause y accessibility.pauseLabel mientras se actualiza, play y accessibility.resumeLabel cuando está detenida. |
| `ended-text` | text | Con `data.endedText` | No | Al llegar a cero, sustituye a la etiqueta, las unidades y la pausa: «La oferta terminó». Se anuncia una vez. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, hot-sale-countdown).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `endsAt` | string | — | — | Sí | — | — | El momento en que termina la cuenta, en ISO 8601 con zona horaria («2026-12-01T23:59:00-06:00»). El componente calcula lo que falta con el reloj del dispositivo: quien lo usa no le pasa los segundos que quedan. |
| `label` | string | — | — | Sí | `label` | — | Qué termina o qué empieza, en una frase corta sin punto final («Termina en», «Puedes pedir otro código en»). Como mucho, 6 palabras. |
| `endedText` | string | — | — | No | `ended-text` | — | Lo que se lee al llegar a cero, en lugar de la cuenta: «La oferta terminó», «Ya empezó». Sin él, la cuenta se queda en cero hasta que quien la usa la quita con onEnd. Como mucho, 6 palabras. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `paused` | boolean | `false` | `onPausedChange` | `pause` | Si la persona detuvo la actualización de las cifras. Solo cuenta con config.pausable. Detiene lo que se ve, no el plazo: al reanudar, la cuenta salta al tiempo que falta de verdad. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `variant` | enum | `boxed` · `inline` | `boxed` | No | `container` | `countdown.boxed.*` · `countdown.inline.*` · `countdown.label.*` · `countdown.ended.*` | Cómo se ve: boxed, cada unidad en su caja, para una oferta o un evento que se destaca; inline, una línea de texto, para el reenvío de un código, el apartado o la reserva, junto a lo que explica. |
| `size` | enum | `md` · `lg` | `md` | No | `container` | `countdown.size.*` | El tamaño, de los tokens countdown.size.\*: md en una tarjeta, una lista o un formulario; lg en un banner o la cabecera de una campaña. |
| `seconds` | enum | `last-hour` · `always` · `never` | `last-hour` | No | `unit` | — | Cuándo se ven los segundos: last-hour, solo cuando falta menos de una hora (una oferta); always, siempre (el reenvío de un código); never, nunca (una fecha lejana). Las demás unidades las decide el tiempo que falta. |
| `pausable` | boolean | — | `true` | No | `pause` | — | Pinta la pausa, que detiene la actualización de las cifras (WCAG 2.2.2). Encendido por defecto; solo se apaga cuando la cuenta es la espera de la tarea que la persona está haciendo, como el reenvío de un código. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `pause` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `timer` · teclado: `activate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `pauseLabel` | string | — | `Pausar la cuenta regresiva` | No | `pause` | — | Nombre accesible de la pausa mientras la cuenta se actualiza, con el icono pause: dice lo que hará al pulsarla. |
| `resumeLabel` | string | — | `Reanudar la cuenta regresiva` | No | `pause` | — | Nombre accesible de la pausa mientras la cuenta está detenida (bindings.paused), con el icono play: dice lo que hará al pulsarla. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onPausedChange` | event · lleva `boolean` | — | — | No | — | — | Se emite al pulsar la pausa, con true si la cuenta queda detenida y false si se reanuda. Es el aviso de cambio de bindings.paused. |
| `onEnd` | event · lleva `none` | — | — | No | — | — | Se emite una vez, al llegar a cero, aunque la cuenta esté detenida: la pantalla quita la acción que ya no vale, habilita el reenvío o enseña lo que toque. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.variant` = `boxed` | que esté `data.endedText` | warning | Una cuenta boxed (una oferta o un evento) dice qué pasó al llegar a cero: data.endedText. |

## Variantes y jerarquías

| Variante | Jerarquía | Cuándo |
|---|---|---|
| `boxed` | Destacada: cada unidad en su caja, con el fondo inverso | Una oferta por tiempo o un evento en un banner, la cabecera de una campaña o la tarjeta de producto. La etiqueta va encima y la pausa detrás de las cajas. |
| `inline` | Discreta: una línea de texto | El reenvío de un código, el apartado o la reserva: la cuenta explica una espera dentro de una frase o junto al control que habilita. |

Las dos tienen las mismas partes, las mismas unidades y la misma pausa; cambia si las unidades van en cajas o en el texto. `config.size` `md` va en una tarjeta, una lista o un formulario, y `lg` en un banner o la cabecera de una campaña.

**Qué unidades se ven.** No se eligen: salen del tiempo que falta. Con un día o más, días, horas y minutos; con menos de un día, horas y minutos; con menos de una hora, minutos y segundos. Los segundos siguen a `config.seconds`: `last-hour` (por defecto) los enseña solo en la última hora, `always` siempre y `never` nunca. La última unidad que se ve redondea hacia arriba, para que la cuenta no marque cero antes de tiempo. En `boxed` las cajas se quedan aunque marquen «00», para que la fila no cambie de ancho cada minuto; en `inline` no se escriben las unidades a cero de delante: «45 seg», no «0 min 45 seg».

```ejemplo
boxed lg pausable: El Hot Sale empieza en
boxed ended: La oferta terminó
```

## Estados

| Estado | Qué pasa |
|---|---|
| Contando | Las cifras se actualizan solas: cada segundo si se ven los segundos y cada minuto si no. Lo que se ve no se anuncia. |
| Detenida por la persona (`bindings.paused`) | Las cifras se quedan quietas y la pausa pasa a play, con el nombre «Reanudar la cuenta regresiva». El plazo sigue corriendo: al reanudar, la cuenta salta al tiempo que falta de verdad. |
| Terminada | Al llegar a cero, aunque esté detenida: con `data.endedText`, el texto sustituye a la cuenta y se anuncia una vez; sin él, las cifras se quedan en cero. Se emite `events.onEnd` una sola vez. |
| `hover`, `press`, `keyboard-focus` de la pausa | Los del IconButton. |

No tiene `disabled` ni `loading`: si todavía no hay fecha, la pantalla no pinta la cuenta.

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `countdown.boxed.bg.default` | color | `surface.inverse.default` | #081754 | #CDD7ED | El fondo de cada caja: el inverso de la superficie, como el Tooltip, para que la cuenta destaque en Coppel Light y en Coppel Dark. |
| `countdown.boxed.text.default` | color | `text.body.inverse` | #E3E3E3 | #081754 | La cifra y el nombre de la unidad dentro de la caja. |
| `countdown.inline.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | La cifra y el nombre de la unidad. |
| `countdown.inline.value-font-weight` | fontWeight | `font-weight.label` | 600 | 600 | La cifra, en 600 sobre el estilo del texto, para que se distinga de la etiqueta. |
| `countdown.label.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | La etiqueta, en las dos variantes. |
| `countdown.ended.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | «La oferta terminó»: el color del texto, no el de un error. Que terminó lo dice el texto. |
| `countdown.radius` | dimension | `rounded.sm` | 8px | 8px | Radio de cada caja en boxed. |
| `countdown.label-gap` | dimension | `spacing.8` | 8px | 8px | Separación entre la etiqueta y las unidades: debajo en boxed, al lado en inline. |
| `countdown.pause-gap` | dimension | `spacing.8` | 8px | 8px | Separación entre la última unidad y la pausa. |
| `countdown.size.md.typography` | typography | `typography.subheader.2` | Sharp Sans Disp No2 · 18px / 1.3 · 600 | Sharp Sans Disp No2 · 18px / 1.3 · 600 | La cifra en boxed md: 18, en 600. |
| `countdown.size.md.unit-label-typography` | typography | `typography.body.sm` | Sharp Sans Disp No2 · 12px / 1.5 · 400 | Sharp Sans Disp No2 · 12px / 1.5 · 400 | El nombre de la unidad en boxed md: 12. |
| `countdown.size.md.label-typography` | typography | `typography.body.md` | Sharp Sans Disp No2 · 14px / 1.5 · 400 | Sharp Sans Disp No2 · 14px / 1.5 · 400 | La etiqueta, la línea de inline y el texto del final, en md: 14. |
| `countdown.size.md.min-width` | dimension | `size.control.lg` | 48px | 48px | Ancho mínimo de cada caja en boxed md. Todas las cajas de una cuenta miden lo que la más ancha. |
| `countdown.size.md.padding-vertical` | dimension | `spacing.4` | 4px | 4px | Relleno de arriba y de abajo de cada caja; su alto es el de la cifra y el nombre de la unidad. |
| `countdown.size.md.padding-horizontal` | dimension | `spacing.8` | 8px | 8px | Relleno a cada lado de la caja. |
| `countdown.size.md.gap` | dimension | `spacing.4` | 4px | 4px | Separación entre dos cajas en boxed, y entre dos unidades en inline. |
| `countdown.size.lg.typography` | typography | `typography.header.3` | Sharp Sans Disp No2 · 24px / 1.3 · 600 | Sharp Sans Disp No2 · 24px / 1.3 · 600 | La cifra en boxed lg: 24, en 600. |
| `countdown.size.lg.unit-label-typography` | typography | `typography.body.md` | Sharp Sans Disp No2 · 14px / 1.5 · 400 | Sharp Sans Disp No2 · 14px / 1.5 · 400 | El nombre de la unidad en boxed lg: 14. |
| `countdown.size.lg.label-typography` | typography | `typography.body.lg` | Sharp Sans Disp No2 · 16px / 1.5 · 400 | Sharp Sans Disp No2 · 16px / 1.5 · 400 | La etiqueta, la línea de inline y el texto del final, en lg: 16. |
| `countdown.size.lg.min-width` | dimension | `size.control.lg` | 48px | 48px | Ancho mínimo de cada caja en boxed lg. Todas las cajas de una cuenta miden lo que la más ancha. |
| `countdown.size.lg.padding-vertical` | dimension | `spacing.8` | 8px | 8px | Relleno de arriba y de abajo de cada caja. |
| `countdown.size.lg.padding-horizontal` | dimension | `spacing.12` | 12px | 12px | Relleno a cada lado de la caja. |
| `countdown.size.lg.gap` | dimension | `spacing.8` | 8px | 8px | Separación entre dos cajas en boxed, y entre dos unidades en inline. |

## Contenido

Guía de voz: contenido/escritura. Límites: `label`, como mucho 6 palabras; `endedText`, como mucho 6 palabras.

## Accesibilidad

- **Rol y nombre.** Un temporizador (`timer`), que no se anuncia solo al cambiar. Su nombre accesible junta la etiqueta y el tiempo en
  palabras, sin abreviaturas: «Termina en 2 días, 8 horas y 24 minutos». Las cajas y las abreviaturas no se leen sueltas.
- **Sin anuncios en cada cambio.** El lector de pantalla lee la cuenta cuando la persona llega a ella, con el tiempo de ese momento. Solo se
  anuncia una vez, de forma educada, el texto del final.
- **Movimiento y actualización (WCAG 2.2.2).** Lo que se actualiza solo y dura más de cinco segundos junto a otro contenido se puede
  detener: la pausa a la vista, un botón que dice lo que hará y cambia al pulsarlo, «Pausar la cuenta regresiva»
  (`accessibility.pauseLabel`) y «Reanudar la cuenta regresiva» (`accessibility.resumeLabel`), sin estado de alternar. Solo se apaga en la
  espera del reenvío de un código (decisión del responsable del DSDD, 28/11/2026): ahí es parte de la actividad (la excepción de 2.2.2) y no se anuncia. Las cifras cambian sin animación, también con el
  movimiento reducido.
- **Teclado.** La pausa es el único elemento que recibe el foco: Tab llega a ella y Enter o Espacio la activan.
- **Área táctil.** La pausa tiene el área de su IconButton; cada plataforma la escribe en su documento.
- **Tamaño del texto.** Las cajas crecen con el texto; con el texto muy grande, la fila de cajas pasa a la línea siguiente sin partir una
  unidad.
- **Contraste.** La cifra y el nombre de la unidad, en `text.body.inverse` sobre `surface.inverse.default`, dan 12,98:1 en Coppel Light y
  11,53:1 en Coppel Dark. La etiqueta, la línea de `inline` y el texto del final, en `text.body.default`, dan 10,06:1 o más sobre las tres
  superficies de los dos temas. El color no dice nada que no diga el texto.

Comprobado con `validar.mjs` (las parejas de texto de `countdown.*` en los dos temas) y con la sonda de contraste de la propuesta, con un control positivo. Esta guía no certifica lo que la pantalla pone alrededor (la acción que anticipa, la imagen de la campaña) ni que la fecha de `data.endsAt` sea la real.

### En Android

- **Nivel WCAG:** AA · **Rol:** temporizador, sin rol propio en Android: un grupo con `contentDescription` (`mergeDescendants` en
  Compose, `importantForAccessibility` en XML) y `liveRegion` apagado.

**TalkBack**

- La cuenta se lee como un solo elemento, con la etiqueta y el tiempo en palabras («Termina en 2 días, 8 horas y 24 minutos»); la
  descripción se reescribe una vez por minuto y no se anuncia sola (`liveRegion = None`).
- `endedText` se anuncia una vez, en una región `Polite` (`LiveRegionMode.Polite` en Compose, `ACCESSIBILITY_LIVE_REGION_POLITE` en XML).
- La pausa se anuncia como botón con el nombre de lo que hará, que cambia al pulsarla: «Pausar la cuenta regresiva» o «Reanudar la cuenta regresiva». No es un botón de alternar: sin `toggleable` ni `stateDescription`.

**Orden del foco**

- La cuenta y después la pausa.

## Reglas: siempre y nunca

### Siempre

- Para decir cuánto falta para que termine o empiece algo con una fecha real: una oferta por tiempo, el apartado o la reserva, el reenvío de un código o un evento.
- Con data.label, que dice qué termina o qué empieza: las cifras solas no se entienden.
- boxed para una oferta o un evento que se destaca, junto a la acción que anticipa, e inline para una espera que se explica en una frase, como el reenvío de un código.
- En una oferta, data.endedText dice que terminó al llegar a cero, y la pantalla quita la acción de comprar con onEnd.
- Con la pausa a la vista (config.pausable), salvo cuando la cuenta es la espera de la tarea que se está haciendo.

### Nunca

- Con una fecha que no es la real, o una cuenta que vuelve a empezar al recargar la pantalla: es una urgencia falsa.
- Para un plazo que corre contra la persona mientras rellena algo, como el cierre de la sesión: eso es un aviso con la opción de pedir más tiempo.
- Dentro de un Badge o de un Tag: son etiquetas fijas de una línea; la cuenta va al lado.
- Para decir que la oferta terminó con un Alert aparte: lo dice data.endedText en el mismo sitio.
- Sobre el rojo de la promoción (surface.promotion.default): la etiqueta se queda por debajo de 4,5:1. La cuenta va sobre las superficies del tema.
- Más de una cuenta en la misma vista: compiten y ninguna se lee.
- Anunciar cada cambio de cifra al lector de pantalla.

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML | beta | 0.1.0 | 28/11/2026 | Vista propia, DsCountdownView, sobre LinearLayout con TextView, y la pausa como DsIconButton; por confirmar con desarrollo |
| Jetpack Compose | beta | 0.1.0 | 28/11/2026 | Composable propio, DsCountdown, sobre Column, FlowRow y Text, con DsIconButton para la pausa; por confirmar con desarrollo |

#### Cómo se llama cada parte del contrato

| Contrato | XML | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` | `Modifier.testTag` |
| `data.endsAt` | `endsAt`, un `Instant` que la vista lee de un texto ISO 8601 (`app:endsAt`) | `endsAt: Instant` |
| `data.label` | `app:countdownLabel` | `label` |
| `data.endedText` | `app:endedText` | `endedText` |
| `bindings.paused` | `paused` | `paused` |
| `config.variant` | `app:variant` (`boxed`, `inline`) | `variant: CountdownVariant` |
| `config.size` | `app:size` (`md`, `lg`) | `size: CountdownSize` |
| `config.seconds` | `app:seconds` (`last_hour`, `always`, `never`) | `seconds: CountdownSeconds` |
| `config.pausable` | `app:pausable` | `pausable` |
| `accessibility.pauseLabel` | `contentDescription` del `DsIconButton` de la pausa mientras la cuenta se actualiza | `pauseLabel` |
| `accessibility.resumeLabel` | `contentDescription` del `DsIconButton` de la pausa mientras está detenida | `resumeLabel` |
| `events.onPausedChange` | `setOnPausedChangeListener` | `onPausedChange` |
| `events.onEnd` | `setOnEndListener` | `onEnd` |

#### Variantes

| Variante | XML | Jetpack Compose |
|---|---|---|
| `boxed` | `LinearLayout` vertical con la etiqueta y una fila de cajas (`FlexboxLayout`, por confirmar) que pasa a la línea siguiente si no cabe | `Column` con la etiqueta y un `FlowRow` de cajas; las cajas comparten ancho con `IntrinsicSize.Max` |
| `inline` | Un `TextView` con un `SpannableString` (las cifras en `countdown.inline.value-font-weight`) y la pausa detrás | Un `Text` con `AnnotatedString` y la pausa detrás, en un `FlowRow` |

#### Área táctil y texto

- La pausa es un IconButton `sm`: su área táctil, 48 × 48 dp.
- Lo demás no se pulsa y no tiene área.
- Las cifras usan `fontFeatureSettings = "tnum"`, para que la cuenta no baile al cambiar.
- El texto sigue el tamaño de letra del sistema (`sp`); las cajas crecen con él y pasan a la línea siguiente sin partir una unidad.

#### Reglas de la plataforma

- Los colores, las tipografías y las medidas salen del tema del DS, que lee los tokens `countdown.*`; la pausa, de los del IconButton.
- El tiempo que falta se calcula con `endsAt` menos la hora del sistema en cada tic (`LaunchedEffect` con `delay` en Compose, `Handler` en
  XML), nunca restando a un contador. El tic es de un segundo si se ven los segundos y, si no, se alinea con el cambio de minuto.
- La cuenta solo corre con la pantalla a la vista (`repeatOnLifecycle(STARTED)`); al volver, se recalcula.
- Con `paused`, el tic se detiene; `onEnd` se emite igualmente al llegar a `endsAt`.
- Las cifras cambian sin animación, también con las animaciones del sistema apagadas.

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.**

#### XML · Uso

```
<mx.coppel.dsdd.countdown.DsCountdownView
    android:id="@+id/cuentaHotSale"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:tag="hot-sale-countdown"
    app:variant="boxed"
    app:countdownLabel="Termina en"
    app:endsAt="2026-12-01T23:59:00-06:00"
    app:endedText="La oferta terminó" />
```

#### XML · Componente

```
class DsCountdownView(context: Context, attrs: AttributeSet?) : LinearLayout(context, attrs) {
    var endsAt: Instant = Instant.now()
    var paused = false
    var onEnd: (() -> Unit)? = null
    private val tic = object : Runnable {
        override fun run() {
            val falta = Duration.between(Instant.now(), endsAt).coerceAtLeast(Duration.ZERO)
            pintar(falta) // cajas o texto, y contentDescription en palabras
            if (falta.isZero) { onEnd?.invoke(); return }
            if (!paused) postDelayed(this, siguienteTic(falta))
        }
    }
}
```

#### Jetpack Compose · Uso

```
DsCountdown(
    endsAt = Instant.parse("2026-12-02T05:59:00Z"),
    label = "Termina en",
    endedText = "La oferta terminó",
    paused = pausada,
    onPausedChange = { pausada = it },
    onEnd = { ofertaVigente = false },
    modifier = Modifier.testTag("hot-sale-countdown"),
)
```

#### Jetpack Compose · Componente

```
@Composable
fun DsCountdown(endsAt: Instant, label: String, modifier: Modifier = Modifier, endedText: String? = null,
    variant: CountdownVariant = CountdownVariant.Boxed, size: CountdownSize = CountdownSize.Md,
    seconds: CountdownSeconds = CountdownSeconds.LastHour, pausable: Boolean = true, paused: Boolean = false,
    onPausedChange: (Boolean) -> Unit = {}, onEnd: () -> Unit = {}, pauseLabel: String = "Pausar la cuenta regresiva",
    resumeLabel: String = "Reanudar la cuenta regresiva") {
    var ahora by remember { mutableStateOf(Instant.now()) }
    val falta = Duration.between(ahora, endsAt).coerceAtLeast(Duration.ZERO)
    LaunchedEffect(ahora, paused) { if (!paused && !falta.isZero) { delay(siguienteTic(falta, seconds)); ahora = Instant.now() } }
    LaunchedEffect(endsAt) { delay(Duration.between(Instant.now(), endsAt).toMillis().coerceAtLeast(0)); ahora = Instant.now(); onEnd() }
    if (falta.isZero && endedText != null) {
        Text(endedText, modifier.semantics { liveRegion = LiveRegionMode.Polite })
        return
    }
    val unidades = partes(falta, seconds)
    FlowRow(modifier) {
        Column(Modifier.clearAndSetSemantics { contentDescription = "$label ${enPalabras(unidades)}" }) {
            Text(label)
            FlowRow(Modifier.height(IntrinsicSize.Max)) { unidades.forEach { CajaUnidad(it, variant, size) } }
        }
        if (pausable) DsIconButton(icon = if (paused) DsIcons.Play else DsIcons.Pause, label = if (paused) resumeLabel else pauseLabel,
            variant = IconButtonVariant.TertiaryNeutral, size = IconButtonSize.Sm, onClick = { onPausedChange(!paused) })
    }
}
```

## Traducción a Figma

Component set `Countdown`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `variant` | variante | `boxed` · `inline` | `config.variant` |
| `size` | variante | `md` · `lg` | `config.size` |
| `seconds` | variante | `last-hour` · `always` · `never` | `config.seconds` |
| `paused` | variante | `false` · `true` | `bindings.paused` |
| `label` | texto | — | `data.label` |
| `pausable` | booleano | — | `config.pausable`: enseña `pause` |
| `showEndedText` | booleano | — | `data.endedText`: enseña `ended-text` |
| `endedText` | texto | — | `data.endedText` |

**Sin propiedad propia en Figma:**

- `data.endsAt`: no tiene parte, no se pinta

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `countdown`: 17 variables, una por token de «Tokens autorizados» salvo los 6 que son sombra o tipografía compuesta, que en Figma son estilos de Foundations. Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 28/11/2026 · **Un componente en las tres plataformas** (decisión del responsable del DSDD, 15/11/2026, filas Timer y BodyCountDown de
  `Componentes/_por-plataforma.md:87` y `:144`). El BodyCountDown de iOS Retail no es otro componente: es una composición de negocio (la
  imagen de la campaña, el título, la cuenta y un Button sobre una tarjeta roja) y su título pasa a `data.label`.
- 28/11/2026 · **Lo que no se anuncia y la pausa** (decisión del responsable del DSDD, 15/11/2026: no se anuncia cada segundo y se puede pausar u ocultar,
  WCAG 2.2.2). La pausa es un IconButton `tertiary-neutral` `sm` (regla 31), con `bindings.paused` y `onPausedChange` como la del
  Carousel (`carousel.contrato.json`, parte `pause`). Pausar detiene lo que se ve, no
  el plazo: la persona no puede «parar» una oferta, y al reanudar la cuenta dice la verdad. El temporizador (`timer`) es el rol de WAI-ARIA
  para esto: no anuncia sus cambios.
- 28/11/2026 · **Las unidades no se eligen: salen del tiempo que falta** (respuesta de negocio 3, 22/11/2026: en una oferta, días, horas y
  minutos, y segundos solo en la última hora). Las seis formas fijas de Web (`separated-dd-hh-mm-ss`… y `Units=2/3/4`) eran resultados de
  esa regla escritos a mano: con una forma fija, una cuenta de 3 días con segundos se mueve sin decir nada útil y una de 20 minutos enseña
  «00 días 00 horas». `config.seconds` cubre los usos con otra precisión: `always` para el reenvío de un código, `never` para una fecha lejana.
- 28/11/2026 · **La pausa no es un botón de alternar: cambia de icono y de nombre** (el hilo principal y el responsable del DSDD, 28/11/2026). Es el
  control de rotación del patrón de carrusel del ARIA APG (*Carousel Pattern*, «rotation control»): un botón cuyo nombre dice lo que hará
  («Pausar la cuenta regresiva» o «Reanudar la cuenta regresiva», `accessibility.pauseLabel` y `accessibility.resumeLabel`) y cuyo icono
  cambia con él, sin `aria-pressed`. Con `config.toggleable` y play al detenerse, chocaba con el IconButton: `data.selectedIcon` enseña el
  estado activado, nunca la acción siguiente (`icon-button.contrato.json:210`), y un botón de alternar no cambia de nombre
  (`icon-button.guia.md:111`).
- 28/11/2026 · **Sin pausa solo en el reenvío de un código** (decisión del responsable del DSDD, 28/11/2026: «Sin pausa solo en el OTP»).
  `config.pausable` está encendido por defecto y se apaga solo en la espera del reenvío del pattern OTP, que es parte de la tarea.
- 28/11/2026 · **Dos variantes, `boxed` e `inline`.** `boxed` es el Timer de producción, una caja por unidad. `inline` hace falta para el
  reenvío del código del pattern OTP (`patterns/otp/otp.guia.md:28`: «el reenvío dice cuánto falta mientras no se puede pulsar»), que es
  una línea de texto junto al enlace de reenviar (`otp.pattern.json:87`); también cubre la regla del Link «disabled sin explicar al lado
  por qué» (`link.contrato.json:151`): la cuenta es esa explicación. La forma `combined` de la versión 1.0 de Web (un solo bloque con
  «Solo faltan:» y cifras de 36) se descarta: era la versión del Storybook anterior, y su «Solo faltan:» es `data.label`.
- 28/11/2026 · **El momento de fin, no los segundos que quedan** (`data.endsAt`, en ISO 8601 con zona, como las fechas del DatePicker). Con
  los segundos que quedan, la cuenta se reinicia al volver a la pantalla; con la fecha, todas las pantallas dicen lo mismo. El reloj del
  dispositivo puede ir mal: queda en `openQuestions`.
- 28/11/2026 · **Al llegar a cero, `data.endedText` en el mismo sitio** (respuesta de negocio 2, 22/11/2026: al llegar a 0, una oferta dice
  que terminó). No se pasa a un Alert (`alert.guia.md:27`: el Alert avisa de algo que afecta a lo que se ve; aquí basta el texto donde
  estaba la cuenta). `events.onEnd` avisa a la pantalla para que quite la acción de comprar o habilite el reenvío. Que terminó no es un
  `state`: se deduce de la fecha, y la norma dice que `state` se declara y nunca se deduce.
- 28/11/2026 · **El fondo de las cajas es el inverso de la superficie**, `surface.inverse.default` con `text.body.inverse`, como el
  Tooltip. Producción usa el azul marino en Web (`#081754`, que es este mismo semántico en Coppel Light) y un gris oscuro en iOS
  (`#4A4A4A`); un solo color, el del sistema, que en Coppel Dark se invierte. No se usa el rojo de la promoción: la cuenta ya dice la
  urgencia con la cifra, y sobre ese rojo la etiqueta no llega a 4,5:1 (3,41:1 en Coppel Light).
- 28/11/2026 · **Tamaños `md` y `lg`**, los dos de la versión 2.1 de Web. La cifra va en `typography.subheader.2` (18) y
  `typography.header.3` (24), en 600: la de Web md (14) apenas se distinguía del nombre de la unidad (12), y Helvetica Neue
  (iOS Retail) no es la familia del DSDD. Las cajas crecen con el texto en lugar de medir 48 × 48 fijos: con el texto grande, una caja fija
  corta la cifra.
- 28/11/2026 · **Lo que dice la documentación de iOS sobre la urgencia no se migra tal cual.** «Escasez», «urgencia» y «el miedo a perderse
  algo» describen el efecto, no una regla: la regla es que la fecha sea real y que la cuenta no se reinicie. Lo que sí se migra: el
  mensaje breve, la acción al lado y no dejar una cuenta vencida en pantalla.
- 28/11/2026 · **Con sus vecinos.** Dentro de un Badge no va (`badge.guia.md:62`: el Badge es de una línea y fija). El Tag es un control de
  filtro (`tag.guia.md:48`) y no tiene nada que ver. Con el Price convive en la tarjeta de producto, cada uno con lo suyo; el pattern
  `product-card` no tiene hueco para una cuenta, y añadirlo es un paso aparte.

## Preguntas abiertas

- ¿Qué unidades se enseñan en el apartado o la reserva y en la fecha de un evento? Hoy salen las de la oferta (días, horas y minutos, con segundos en la última hora); si el apartado se cuenta en días, sería config.seconds never.
- ¿Hay una regla legal o de Coppel sobre lo que se puede anunciar como plazo de una oferta (por ejemplo, que la fecha de fin sea la del sistema de precios y no una de la campaña)?
- ¿De dónde sale data.endsAt: del servidor, en la hora del centro de México, o de la campaña? Con el reloj del dispositivo mal puesto, la cuenta se adelanta o se atrasa: si el plazo es estricto, el servidor tiene que dar también su hora.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 28/11/2026 | Beta | Primera versión. En Android no había Timer en producción (la página de Android Beta está vacía): sale del de Web y de iOS |

## Contrato completo · JSON

Contenido íntegro de `componentes/countdown/countdown.contrato.json`, con SHA-1 `f9cbe461a3aea89897ccd41383faf4913c04e263`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.3.0",
  "id": "countdown",
  "name": "Countdown",
  "version": "0.1.0",
  "category": "status",
  "description": "Dice cuánto falta para que termine o empiece algo con fecha: una oferta, el apartado o la reserva, el reenvío de un código o un evento.",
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
      "description": "La cuenta: la etiqueta y las unidades, y la pausa detrás. En boxed, la etiqueta va encima y las unidades en fila; en inline, todo en una línea de texto. No tiene fondo propio y no se pulsa."
    },
    {
      "name": "label",
      "kind": "text",
      "required": true,
      "description": "Qué termina o qué empieza («Termina en», «El Hot Sale empieza en»). Da contexto a las cifras y empieza el nombre accesible."
    },
    {
      "name": "unit",
      "kind": "container",
      "required": true,
      "description": "Cada unidad de tiempo que se ve: días, horas, minutos o segundos. En boxed es una caja con el fondo inverso; en inline, un tramo de texto. Cuáles se ven lo decide el tiempo que falta y config.seconds."
    },
    {
      "name": "value",
      "kind": "text",
      "required": true,
      "description": "La cifra de la unidad, con números de ancho fijo para que no baile al cambiar. En boxed, con dos dígitos como mínimo («08»)."
    },
    {
      "name": "unit-label",
      "kind": "text",
      "required": true,
      "description": "El nombre de la unidad, en minúscula y en singular con 1: «días», «horas», «min», «seg»."
    },
    {
      "name": "pause",
      "kind": "control",
      "interactive": true,
      "presentWhen": "config.pausable",
      "description": "Es un IconButton tertiary-neutral sm, sin toggleable, detrás de las unidades: detiene y reanuda la actualización de las cifras (bindings.paused). Cambia de icono y de nombre con bindings.paused: pause y accessibility.pauseLabel mientras se actualiza, play y accessibility.resumeLabel cuando está detenida."
    },
    {
      "name": "ended-text",
      "kind": "text",
      "presentWhen": "data.endedText",
      "description": "Al llegar a cero, sustituye a la etiqueta, las unidades y la pausa: «La oferta terminó». Se anuncia una vez."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, hot-sale-countdown)."
  },
  "data": [
    {
      "name": "endsAt",
      "type": "string",
      "required": true,
      "description": "El momento en que termina la cuenta, en ISO 8601 con zona horaria («2026-12-01T23:59:00-06:00»). El componente calcula lo que falta con el reloj del dispositivo: quien lo usa no le pasa los segundos que quedan."
    },
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "label",
      "maxWords": 6,
      "description": "Qué termina o qué empieza, en una frase corta sin punto final («Termina en», «Puedes pedir otro código en»)."
    },
    {
      "name": "endedText",
      "type": "string",
      "part": "ended-text",
      "maxWords": 6,
      "description": "Lo que se lee al llegar a cero, en lugar de la cuenta: «La oferta terminó», «Ya empezó». Sin él, la cuenta se queda en cero hasta que quien la usa la quita con onEnd."
    }
  ],
  "bindings": [
    {
      "name": "paused",
      "type": "boolean",
      "default": false,
      "changeEvent": "onPausedChange",
      "part": "pause",
      "description": "Si la persona detuvo la actualización de las cifras. Solo cuenta con config.pausable. Detiene lo que se ve, no el plazo: al reanudar, la cuenta salta al tiempo que falta de verdad."
    }
  ],
  "config": [
    {
      "name": "variant",
      "type": "enum",
      "values": [
        "boxed",
        "inline"
      ],
      "default": "boxed",
      "part": "container",
      "tokens": [
        "countdown.boxed.*",
        "countdown.inline.*",
        "countdown.label.*",
        "countdown.ended.*"
      ],
      "description": "Cómo se ve: boxed, cada unidad en su caja, para una oferta o un evento que se destaca; inline, una línea de texto, para el reenvío de un código, el apartado o la reserva, junto a lo que explica."
    },
    {
      "name": "size",
      "type": "enum",
      "values": [
        "md",
        "lg"
      ],
      "default": "md",
      "part": "container",
      "tokens": [
        "countdown.size.*"
      ],
      "description": "El tamaño, de los tokens countdown.size.*: md en una tarjeta, una lista o un formulario; lg en un banner o la cabecera de una campaña."
    },
    {
      "name": "seconds",
      "type": "enum",
      "values": [
        "last-hour",
        "always",
        "never"
      ],
      "default": "last-hour",
      "part": "unit",
      "description": "Cuándo se ven los segundos: last-hour, solo cuando falta menos de una hora (una oferta); always, siempre (el reenvío de un código); never, nunca (una fecha lejana). Las demás unidades las decide el tiempo que falta."
    },
    {
      "name": "pausable",
      "type": "boolean",
      "default": true,
      "part": "pause",
      "description": "Pinta la pausa, que detiene la actualización de las cifras (WCAG 2.2.2). Encendido por defecto; solo se apaga cuando la cuenta es la espera de la tarea que la persona está haciendo, como el reenvío de un código."
    }
  ],
  "state": [],
  "interactions": {
    "pause": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "timer",
    "keyboard": [
      "activate"
    ],
    "properties": [
      {
        "name": "pauseLabel",
        "type": "string",
        "default": "Pausar la cuenta regresiva",
        "part": "pause",
        "description": "Nombre accesible de la pausa mientras la cuenta se actualiza, con el icono pause: dice lo que hará al pulsarla."
      },
      {
        "name": "resumeLabel",
        "type": "string",
        "default": "Reanudar la cuenta regresiva",
        "part": "pause",
        "description": "Nombre accesible de la pausa mientras la cuenta está detenida (bindings.paused), con el icono play: dice lo que hará al pulsarla."
      }
    ]
  },
  "events": [
    {
      "name": "onPausedChange",
      "type": "event",
      "payload": "boolean",
      "description": "Se emite al pulsar la pausa, con true si la cuenta queda detenida y false si se reanuda. Es el aviso de cambio de bindings.paused."
    },
    {
      "name": "onEnd",
      "type": "event",
      "payload": "none",
      "description": "Se emite una vez, al llegar a cero, aunque la cuenta esté detenida: la pantalla quita la acción que ya no vale, habilita el reenvío o enseña lo que toque."
    }
  ],
  "constraints": [
    {
      "when": {
        "config.variant": "boxed"
      },
      "require": {
        "present": "data.endedText"
      },
      "severity": "warning",
      "message": "Una cuenta boxed (una oferta o un evento) dice qué pasó al llegar a cero: data.endedText."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para decir cuánto falta para que termine o empiece algo con una fecha real: una oferta por tiempo, el apartado o la reserva, el reenvío de un código o un evento.",
      "Con data.label, que dice qué termina o qué empieza: las cifras solas no se entienden.",
      "boxed para una oferta o un evento que se destaca, junto a la acción que anticipa, e inline para una espera que se explica en una frase, como el reenvío de un código.",
      "En una oferta, data.endedText dice que terminó al llegar a cero, y la pantalla quita la acción de comprar con onEnd.",
      "Con la pausa a la vista (config.pausable), salvo cuando la cuenta es la espera de la tarea que se está haciendo."
    ],
    "never": [
      "Con una fecha que no es la real, o una cuenta que vuelve a empezar al recargar la pantalla: es una urgencia falsa.",
      "Para un plazo que corre contra la persona mientras rellena algo, como el cierre de la sesión: eso es un aviso con la opción de pedir más tiempo.",
      "Dentro de un Badge o de un Tag: son etiquetas fijas de una línea; la cuenta va al lado.",
      "Para decir que la oferta terminó con un Alert aparte: lo dice data.endedText en el mismo sitio.",
      "Sobre el rojo de la promoción (surface.promotion.default): la etiqueta se queda por debajo de 4,5:1. La cuenta va sobre las superficies del tema.",
      "Más de una cuenta en la misma vista: compiten y ninguna se lee.",
      "Anunciar cada cambio de cifra al lector de pantalla."
    ]
  },
  "openQuestions": [
    "¿Qué unidades se enseñan en el apartado o la reserva y en la fecha de un evento? Hoy salen las de la oferta (días, horas y minutos, con segundos en la última hora); si el apartado se cuenta en días, sería config.seconds never.",
    "¿Hay una regla legal o de Coppel sobre lo que se puede anunciar como plazo de una oferta (por ejemplo, que la fecha de fin sea la del sistema de precios y no una de la campaña)?",
    "¿De dónde sale data.endsAt: del servidor, en la hora del centro de México, o de la campaña? Con el reloj del dispositivo mal puesto, la cuenta se adelanta o se atrasa: si el plazo es estricto, el servidor tiene que dar también su hora."
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/countdown/countdown.contrato.json` | `f9cbe461a3aea89897ccd41383faf4913c04e263` |
| `componentes/countdown/countdown.guia.md` | `2db3939072727761972dc077a37101afab79f1d5` |
| `componentes/countdown/countdown.android.md` | `265caecf38ff07bc5cbb7582e0a9d98b8ff34051` |
| `tokens/componentes/countdown.tokens.json` | `e60337851d57a1e67b4e7393c90130de0e8a6ac5` |
