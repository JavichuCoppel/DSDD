# Skeleton

## Definición

> **Borrador.** Propuesta del 14/11/2026, a partir del inventario de los Figma de producción de Web, Android e iOS. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Skeleton ocupa el sitio del contenido mientras carga, con su forma: unas líneas donde irá un texto, un círculo donde irá un avatar, un rectángulo donde irá una imagen o un botón. Así se ve que algo llega y cómo será, y la pantalla no salta cuando llega. No dice nada ni se pulsa: pulsa despacio hasta que el contenido lo sustituye.

Sus vecinos: si el avance se puede medir, como una subida, es una ProgressBar. Si no se sabe qué forma tendrá lo que llega, es un Spinner, y si la espera ocurre dentro de un botón, el `loading` del Button. Si la carga falla, no es un Skeleton que sigue pulsando: es un mensaje de error.

```ejemplo
text: Párrafo cargando
```

## Casos de uso

Pantallas cuya estructura se conoce antes de que lleguen los datos: el listado de productos de Coppel.com, que pinta la columna de filtros y cada tarjeta con su imagen, su nombre, su precio y su botón; el contenido de una hoja inferior en las apps, con su imagen, su título y su precio; un perfil con su avatar. También la transición a una pantalla nueva que tarda más de un segundo en traer sus datos.

Cada pieza del contenido lleva su Skeleton, con la misma forma y el mismo tamaño, y todos los de una región se sustituyen a la vez, o por bloques a medida que llega cada uno.

## Cuándo usarlo

```ejemplo
circle: Avatar
text: Nombre y descripción
rectangle: Imagen del producto
```

- Cuando la espera pasa de un segundo y se conoce la estructura de lo que llega: una lista de productos, una tarjeta, un perfil.
- Con la forma y el tamaño de lo que sustituye: `text` para los textos, `circle` para un avatar, `rectangle` para imágenes, botones y bloques.
- La región que carga se marca como ocupada mientras dura, y cada Skeleton queda oculto para el lector de pantalla: se anuncia la carga una vez, no pieza a pieza.
- Se sustituye por el contenido en cuanto llega, en el mismo sitio y con el mismo tamaño.

## Cuándo no usarlo

```ejemplo
rectangle: Error al cargar
```

- Para una espera de menos de un segundo: el destello molesta más que la espera.
- Cuando falla la carga: entonces va un mensaje de error, como un Alert, con la forma de volver a intentarlo.
- Para un proceso cuyo avance se puede medir, como una subida: eso es una ProgressBar.
- Dentro de un control, como un botón que envía: eso es el loading del Button.
- Cuando no se conoce la forma de lo que llega: eso es un Spinner.
- Con texto dentro: el Skeleton no dice nada, solo ocupa el sitio.
- Sobre `surface.background.primary`: la forma y el fondo son del mismo gris y no se ve.

## Variantes y jerarquías

```ejemplo
text: Texto
circle: Círculo
rectangle: Rectángulo
```

Las variantes son formas, no jerarquías: se elige la de lo que sustituye.

| Variante | Sustituye a | Tamaño |
|---|---|---|
| `text` | Un texto de una o varias líneas | El ancho de su contenedor; `config.lines` líneas del alto de `skeleton.text.height`, separadas `skeleton.text.line-gap`, y la última al 60 % |
| `circle` | Un avatar o un icono redondo | El del avatar o el icono, que pone quien lo usa |
| `rectangle` | Una imagen, un botón, una etiqueta o un bloque | El de la pieza, que pone quien lo usa |

## Anatomía

```ejemplo
text: Párrafo cargando
```

1. **Forma** (`shape`): la superficie gris, `skeleton.<variante>.bg.default`, con las esquinas de `skeleton.<variante>.radius`. En `text` hay una por línea. Pulsa de opacidad completa a `skeleton.pulse-opacity` y vuelve, en `skeleton.pulse-duration`.

El Skeleton no tiene margen propio: va en el sitio de la pieza que sustituye, con el espacio que esa pieza tendría.

## Estados

No se pulsa, no se enfoca y no cambia mientras está en pantalla: `state` e `interactions` van vacíos. Lo único que se mueve es su pulso.

| Estado | Qué pasa |
|---|---|
| Cargando | La forma pulsa: va de opacidad completa a `skeleton.pulse-opacity` y vuelve, en `skeleton.pulse-duration`, con `skeleton.pulse-easing`, una y otra vez. |
| Con «reducir movimiento» | No pulsa: la forma se queda quieta, con opacidad completa. Sigue diciendo que el contenido no ha llegado, por su forma y su color. |
| Cargado | Quien lo usa sustituye el Skeleton por el contenido, y la región deja de estar ocupada. |

## Accesibilidad

- **No se anuncia pieza a pieza.** Cada Skeleton está oculto para el lector de pantalla (`aria-hidden` en web, sin semántica en Android, `accessibilityHidden` en iOS): una tarjeta de producto en carga son cinco formas, y oír cinco veces «imagen» o «cargando» no dice nada.
- **La región se marca como ocupada.** El contenedor de la región que carga lleva `aria-busy="true"` en web mientras dura, y en las apps se anuncia una sola vez que está cargando (detalle en cada plataforma). Lo pone quien usa el componente, porque la región es suya: el Skeleton no envuelve el contenido (Decisiones).
- **Rol:** `presentation`. La forma no es contenido.
- **Movimiento:** el pulso es un cambio de opacidad, sin desplazamiento, lento (cada ida o vuelta dura `motion.duration.loop`) y sin destellos; aun así, con «reducir movimiento» se quita.
- **Contraste.** La forma es decorativa a efectos de WCAG 1.4.11: lo que hay que saber, que el contenido está cargando, se anuncia con la región ocupada y lo dice el propio hueco. Se mide igual, en pleno y en el punto más tenue del pulso (la forma al 50 % sobre la superficie):

| Tema | Momento | `surface.raised` | `surface.background.default` | `surface.background.primary` |
|---|---|---|---|---|
| Coppel Light | Pleno | 1,66:1 | 1,29:1 | 1,00:1 |
| Coppel Light | Valle del pulso | 1,27:1 | 1,13:1 | 1,00:1 |
| Coppel Dark | Pleno | 1,53:1 | 1,96:1 | 1,53:1 |
| Coppel Dark | Valle del pulso | 1,23:1 | 1,36:1 | 1,23:1 |

- Sobre `surface.background.primary` en Coppel Light no se ve: está prohibido en `rules.never`.
- El tema lo ponen los tokens: el componente no tiene propiedad de tema.

Está comprobado el contraste de la tabla, calculado desde `surface.disabled` y las superficies con la fórmula de WCAG 2.2, en Coppel Light y en Coppel Dark; el valle, mezclando los dos colores al 50 %. Esta guía no certifica cómo lo anuncia cada lector de pantalla: no se ha probado con NVDA, JAWS, TalkBack ni VoiceOver.

## Decisiones

- 14/11/2026 · **Tres formas, `text`, `circle` y `rectangle`**, las de Chakra (`SkeletonText`, `SkeletonCircle` y `Skeleton`) y de MUI. Los cinco tipos de las apps (Image, Ribbon, Text, Icon y Button) son tamaños de esas formas: una imagen, una etiqueta, un icono y un botón son rectángulos, y el tamaño lo pone quien lo usa, el de la pieza que sustituye. Así no hace falta una variante por cada pieza que exista.
- 14/11/2026 · **El tamaño es el de lo que sustituye, no una propiedad.** En `circle` y `rectangle` lo pone quien lo usa; en `text`, las líneas tienen el alto de un texto de cuerpo, `skeleton.text.height`, y se separan `skeleton.text.line-gap`. Las medidas de los másters de producción (256 × 202, 189 × 18, 232 × 40) son las de sus ejemplos.
- 14/11/2026 · **`config.lines` para el texto, con 3 por defecto y la última al 60 %.** Es el SkeletonText de Web, que pintaba 3 líneas y la última más corta. Con un número, la misma pieza vale para un título de una línea y para un párrafo.
- 14/11/2026 · **Pulso, no brillo que barre.** Web alternaba dos colores (Default y Active) y las apps pasaban un degradado de lado a lado (Scene 1 y Scene 2). El pulso cambia solo la opacidad, sin desplazamiento: es el de Chakra por defecto, es igual de fácil en las tres plataformas y molesta menos a quien es sensible al movimiento. Cada ida o vuelta dura `motion.duration.loop`, la duración de una vuelta del Spinner, así que el ciclo entero dura el doble: toda espera que se repite lleva el mismo ritmo en el sistema. La curva es `motion.easing.default` y no la lineal de `motion.easing.loop`, porque un pulso arranca y frena en cada extremo. Su punto más tenue es `opacity.loading`, un semántico nuevo.
- 14/11/2026 · **Con «reducir movimiento», quieto.** La forma ya dice que el contenido no ha llegado; el pulso solo lo refuerza. Es lo que piden las guías de Apple y la preferencia `prefers-reduced-motion`.
- 14/11/2026 · **El color es `surface.disabled`**, el que la nomenclatura de tokens asigna al Skeleton desde el 03/11/2026. El azul claro de Web, `#D9E3F2`, a 1,29:1 sobre blanco, y su segundo tono, `#F7F7F7`, a 1,07:1, no tienen rol en el sistema; el `#F3F3F3` de iOS se queda en 1,11:1. `surface.disabled` es `color.grey.200` en Coppel Light y `color.grey.700` en Coppel Dark, donde queda más claro que el fondo.
- 14/11/2026 · **Esquinas: `rounded.xs` en las líneas, `rounded.full` en el círculo y `rounded.sm` en el rectángulo.** El rectángulo toma el radio de las apps (8); las líneas, uno pequeño, como el de Web, que es de 2 y no tiene semántico.
- 14/11/2026 · **No se usa cuando la carga falla.** La documentación de iOS lo proponía también «cuando existe una falla en la recuperación de datos», y contradice al resto de sus usos: un Skeleton que sigue pulsando dice que algo llegará. Si falla, va un mensaje de error.
- 14/11/2026 · **Desde un segundo de espera.** Por debajo, el Skeleton aparece y desaparece en un destello. Es el umbral que ya fijaba iOS y el de la investigación de Nielsen Norman Group sobre tiempos de respuesta.
- 14/11/2026 · **No envuelve el contenido.** En Chakra v3 el Skeleton puede envolver lo que carga y enseñarlo al terminar (`loading`), pero el contrato no tiene cómo describir un contenido arbitrario dentro de un componente: es un hueco de la norma (un slot). Por eso la región ocupada la marca quien lo usa, y esa obligación está en `rules.always`.
- 14/11/2026 · **Categoría `status`**, la de los indicadores de Spectrum: dice en qué punto está la pantalla, cargando.
- 17/11/2026 · **A los 10 segundos, un mensaje.** Si el contenido no ha llegado, el Skeleton deja paso a un mensaje («Está tardando más de lo normal»), que pone quien lo usa: es el límite de una espera sin explicación.
- 17/11/2026 · **Lo que se anuncia es la región, no el Skeleton.** El Skeleton es decorativo (`role presentation`). La región que carga lleva `aria-busy` mientras espera y su nombre dice qué carga («Cargando productos»); lo pone quien usa el componente.
