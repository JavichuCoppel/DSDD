# Countdown

## Definición

> **Borrador (28/11/2026, CDS-T58).** Propuesta de /dsdd, pendiente de revisar con Diseño y con el equipo de desarrollo. Sale del Timer de
> producción de Web (versiones 1.0 y 2.1) y de iOS, y del BodyCountDown de iOS Retail México, que está en trabajo.

Dice cuánto falta para que termine o empiece algo con una fecha real: una oferta por tiempo, el apartado o la reserva de un producto, el
momento en que se puede pedir otro código o un evento, como el inicio del Hot Sale. Recibe el momento en que termina (`data.endsAt`) y
calcula lo que falta; cuando llega a cero, dice qué pasó (`data.endedText`) y avisa a la pantalla (`events.onEnd`).

Dónde acaba y empieza su vecino: el **Price** dice lo que cuesta y el Countdown cuánto dura ese precio; en una tarjeta conviven, cada uno con
lo suyo. El **Badge** es una etiqueta fija («Oferta»): no cuenta nada, y la cuenta va a su lado, nunca dentro. El **ProgressBar** dice cuánto
lleva hecho una tarea que avanza; el Countdown, cuánto falta para una hora del reloj. El **Alert** avisa de algo que pide atención: que la
oferta terminó ya lo dice el propio Countdown en el mismo sitio.

## Casos de uso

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

## Cuándo usarlo

- Para decir cuánto falta para que termine o empiece algo con una fecha real: una oferta por tiempo, el apartado o la reserva, el reenvío de un código o un evento.
- Con `data.label`, que dice qué termina o qué empieza: las cifras solas no se entienden.
- `boxed` para una oferta o un evento que se destaca, junto a la acción que anticipa, e `inline` para una espera que se explica en una frase, como el reenvío de un código.
- En una oferta, `data.endedText` dice que terminó al llegar a cero, y la pantalla quita la acción de comprar con `onEnd`.
- Con la pausa a la vista (`config.pausable`), salvo cuando la cuenta es la espera de la tarea que se está haciendo.

```ejemplo
boxed pausable: Termina en
inline: Puedes pedir otro código en
```

## Cuándo no usarlo

- Con una fecha que no es la real, o una cuenta que vuelve a empezar al recargar la pantalla: es una urgencia falsa.
- Para un plazo que corre contra la persona mientras rellena algo, como el cierre de la sesión: eso es un aviso con la opción de pedir más tiempo.
- Dentro de un Badge o de un Tag: son etiquetas fijas de una línea; la cuenta va al lado.
- Para decir que la oferta terminó con un Alert aparte: lo dice `data.endedText` en el mismo sitio.
- Sobre el rojo de la promoción (`surface.promotion.default`): la etiqueta se queda por debajo de 4,5:1. La cuenta va sobre las superficies del tema.
- Más de una cuenta en la misma vista: compiten y ninguna se lee.
- Anunciar cada cambio de cifra al lector de pantalla.

## Variantes y jerarquías

| Variante | Jerarquía | Cuándo |
|---|---|---|
| `boxed` | Destacada: cada unidad en su caja, con el fondo inverso | Una oferta por tiempo o un evento en un banner, la cabecera de una campaña o la tarjeta de producto. La etiqueta va encima y la pausa detrás de las cajas. |
| `inline` | Discreta: una línea de texto | El reenvío de un código, el apartado o la reserva: la cuenta explica una espera dentro de una frase o junto al control que habilita. |

Las dos tienen las mismas partes, las mismas unidades y la misma pausa; cambia si las unidades van en cajas o en el texto. `config.size`
`md` va en una tarjeta, una lista o un formulario, y `lg` en un banner o la cabecera de una campaña.

**Qué unidades se ven.** No se eligen: salen del tiempo que falta. Con un día o más, días, horas y minutos; con menos de un día, horas y
minutos; con menos de una hora, minutos y segundos. Los segundos siguen a `config.seconds`: `last-hour` (por defecto) los enseña solo en la
última hora, `always` siempre y `never` nunca. La última unidad que se ve redondea hacia arriba, para que la cuenta no marque cero antes
de tiempo. En `boxed` las cajas se quedan aunque marquen «00», para que la fila no cambie de ancho cada minuto; en `inline` no se escriben
las unidades a cero de delante: «45 seg», no «0 min 45 seg».

```ejemplo
boxed lg pausable: El Hot Sale empieza en
boxed ended: La oferta terminó
```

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

## Estados

| Estado | Qué pasa |
|---|---|
| Contando | Las cifras se actualizan solas: cada segundo si se ven los segundos y cada minuto si no. Lo que se ve no se anuncia. |
| Detenida por la persona (`bindings.paused`) | Las cifras se quedan quietas y la pausa pasa a play, con el nombre «Reanudar la cuenta regresiva». El plazo sigue corriendo: al reanudar, la cuenta salta al tiempo que falta de verdad. |
| Terminada | Al llegar a cero, aunque esté detenida: con `data.endedText`, el texto sustituye a la cuenta y se anuncia una vez; sin él, las cifras se quedan en cero. Se emite `events.onEnd` una sola vez. |
| `hover`, `press`, `keyboard-focus` de la pausa | Los del IconButton. |

No tiene `disabled` ni `loading`: si todavía no hay fecha, la pantalla no pinta la cuenta.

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

Comprobado con `validar.mjs` (las parejas de texto de `countdown.*` en los dos temas) y con la sonda de contraste de la propuesta, con un
control positivo. Esta guía no certifica lo que la pantalla pone alrededor (la acción que anticipa, la imagen de la campaña) ni que la
fecha de `data.endsAt` sea la real.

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
