# Image

## Definición

> **Borrador.** Propuesta del 14/11/2026, a partir del inventario de los Figma de producción. Web tiene un Image en «Auxiliares», con 45 instancias; Android e iOS no tienen página propia. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Image muestra una foto o una ilustración en un marco de proporción fija, con su texto alternativo. Guarda su sitio desde el primer momento: mientras la imagen carga, el marco ya tiene su tamaño y su fondo gris, así que la página no salta cuando llega; y si no llega, enseña un icono en lugar de un hueco roto. No se pulsa por sí solo.

Sus vecinos: si no se sabe todavía qué contenido llega, la región entera lleva un Skeleton, y el Image aparece cuando ya se sabe qué foto va. Un icono no es una imagen: viene de la librería del DSDD. Un logotipo tampoco: viene de la página Logos de la librería de recursos. La foto de una persona en un círculo es un Avatar.

```ejemplo
loaded: Sofá de tres plazas gris
```

## Casos de uso

La foto de un producto en su tarjeta, en el listado y en el carrito; la galería de la página de producto; la foto de un seguro o de un plan en PISyS; una ilustración en una tarjeta de contenido; un banner. Son los 45 usos del Image de producción: tarjeta de producto, artículo del pedido, añadir al carrito y la cabecera de los seguros.

Varias imágenes en fila llevan la misma proporción, para que las tarjetas se alineen. Cada una dice lo suyo en su texto alternativo, salvo que el nombre del producto ya esté escrito al lado y la foto no añada nada: entonces es decorativa.

## Cuándo usarlo

```ejemplo
loaded: Sofá de tres plazas gris
loading: Sofá de tres plazas gris
fallback: Sofá de tres plazas gris
```

- Con texto alternativo que diga lo que la imagen aporta en su contexto: «Sofá de tres plazas gris», no «imagen» ni el nombre del fichero.
- Con `config.decorative`, y sin texto alternativo, cuando la imagen solo adorna o repite lo que ya dice el texto de al lado.
- Con la proporción de su sitio, para que la página no salte cuando llega la imagen.
- Con `contain` cuando no se puede recortar, como la foto de un producto sobre fondo blanco.

## Cuándo no usarlo

- Para un icono: los iconos vienen de la librería del DSDD.
- Para un logotipo de Coppel o de otra marca: viene de la página Logos de la librería de recursos.
- Con texto dentro que no esté también en la página: el texto de una imagen no se adapta al tamaño de letra ni se traduce.
- Para la región que carga antes de saber qué llega: eso es un Skeleton.
- Como botón o enlace por sí sola: si se pulsa, va dentro de un Link o de un Button, que le dan el nombre accesible.

## Variantes y jerarquías

El Image no tiene variantes ni jerarquías: tiene una proporción (`config.aspectRatio`) y una forma de entrar en el marco (`config.fit`).

| Proporción | Forma | Para qué |
|---|---|---|
| `1-1` | Cuadrada | La foto de un producto, en la tarjeta, el carrito o la galería |
| `3-2` | Apaisada | Una foto de ambiente o la de una tarjeta de contenido |
| `2-1` | Alargada | Un banner o una cabecera |

| Ajuste | Qué hace | Para qué |
|---|---|---|
| `cover` | Recorta la imagen para llenar el marco | Fotos de ambiente y banners, donde perder un borde no importa |
| `contain` | Enseña la imagen entera; donde no llega, se ve el fondo del marco | Fotos de producto, donde recortar quita parte de lo que se vende |

**Se adapta a su sitio.** No tiene tamaños: ocupa el ancho que le dan y el alto sale de la proporción. Los 184 del máster de Figma son los de
su ejemplo.

**Cargando o Skeleton.** Cargando no se elige: es lo que se ve mientras llega una foto que ya se sabe que va ahí. El Skeleton es para cuando
aún no se sabe qué contenido llega, y cubre la región entera.

## Anatomía

```ejemplo
loaded: Sofá de tres plazas gris
```

1. **Contenedor** (`container`): el marco, con la proporción de `config.aspectRatio`, el ancho de su sitio y las esquinas de `image.radius`. Mientras la imagen no está, pinta `image.placeholder.bg.default`.
2. **Imagen** (`image`): la foto de `data.src`, recortada o entera según `config.fit`, y con las mismas esquinas que el marco.
3. **Icono de respaldo** (`placeholder-icon`): el icono image de la librería, de `image.placeholder.icon-size` y en `image.placeholder.icon.default`, centrado en el marco cuando la imagen no llega.

El Image no tiene margen propio: lo pone el contenedor en el que va.

## Estados

No se pulsa ni se enfoca: `state` e `interactions` van vacíos. Lo que cambia es la carga, y eso lo sabe el propio componente: nadie lo declara.

| Situación | Qué pasa |
|---|---|
| Cargando | El marco ya tiene su tamaño y pinta `image.placeholder.bg.default`, sin icono y sin pulso: el pulso es del Skeleton. |
| Cargada | La imagen entra con un fundido de `image.fade-duration` y `image.fade-easing`. |
| Con «reducir movimiento» | La imagen aparece sin fundido. |
| Sin imagen | `data.src` está vacío o la carga falla: el marco sigue con su fondo y enseña el icono de respaldo. El texto alternativo se sigue anunciando, porque dice qué había. |

## Accesibilidad

- **Rol:** `img`, con el texto alternativo como nombre accesible (WCAG 1.1.1).
- **Decorativa:** con `config.decorative`, la imagen queda oculta al lector de pantalla (`alt=""` en web, sin descripción en Android, `accessibilityHidden` en iOS). Una imagen decorativa con `data.alt` da un aviso; una que no lo es y no lo lleva, un error (`constraints`).
- **Sin imagen:** el icono de respaldo es parte del marco y no se anuncia aparte: se anuncia el texto alternativo, como si la imagen estuviera.
- **Texto en imágenes:** no se usa para decir algo que no esté también como texto en la página (WCAG 1.4.5).
- **No recibe el foco.** Si la imagen se pulsa, el foco y el nombre son del Link o del Button que la envuelve.
- **Movimiento:** el fundido es un cambio de opacidad corto, sin desplazamiento, y se quita con «reducir movimiento».
- **Contraste.** El icono de respaldo informa de que la imagen no está, y pide 3:1 sobre el fondo del marco (WCAG 1.4.11). El marco es decorativo, y se mide igual:

| Tema | Icono `image.placeholder.icon.default` sobre el marco | Marco sobre `surface.raised` | Marco sobre `surface.background.subtle` | Marco sobre `surface.background.primary` |
|---|---|---|---|---|
| Coppel Light | 10,06:1 | 1,66:1 | 1,29:1 | 1,00:1 |
| Coppel Dark | 6,91:1 | 1,53:1 | 1,96:1 | 1,53:1 |

- Sobre `surface.background.primary` en Coppel Light el marco vacío no se distingue del fondo. La imagen sí, y el icono de respaldo, también: no se prohíbe, pero el sitio reservado no se ve mientras carga.
- El tema lo ponen los tokens: el componente no tiene propiedad de tema.

Está comprobado el contraste de la tabla, calculado desde `surface.disabled`, `icon.default` y las superficies con la fórmula de WCAG 2.2, en Coppel Light y en Coppel Dark. Esta guía no certifica cómo lo anuncia cada lector de pantalla: no se ha probado con NVDA, JAWS, TalkBack ni VoiceOver.

## Decisiones

- 14/11/2026 · **Es un componente**, como el `Image` de Spectrum y de Chakra y el `AsyncImage` de SwiftUI y de Coil en Compose: los cuatro dan un marco, el texto alternativo y qué pasa mientras carga o si falla. Es lo que no da una etiqueta `img` suelta, y lo que se repite en los 45 usos de producción.
- 14/11/2026 · **Tres proporciones, las del Figma de producción**: `1-1` (Default, 184 × 184), `3-2` (PartlyRectangular, 184 × 124) y `2-1` (Rectangular, 184 × 92). Se nombran por la proporción y no por la forma, porque así dicen lo que hacen. Solo se usa la cuadrada (45 instancias de 45); las otras dos se quedan porque son los casos de banner y de foto de ambiente. La norma no admite `:` en un valor, y por eso se escriben con guion.
- 14/11/2026 · **El ancho es el de su sitio y el alto sale de la proporción.** El tamaño no es una propiedad: las medidas del máster (184) son las de su ejemplo. Así la página reserva el alto antes de que llegue la imagen, y no salta (es lo que mide el *Cumulative Layout Shift* en web).
- 14/11/2026 · **`config.fit` con `cover` por defecto y `contain` para producto.** Producción solo recorta (relleno FILL). Recortar la foto de un producto puede quitar justo lo que se vende; `contain` la enseña entera sobre el fondo del marco.
- 14/11/2026 · **Texto alternativo obligatorio, o decorativa explícita.** No hay término medio: una imagen sin `alt` la lee cada lector a su manera (el nombre del fichero, «imagen» o nada). Por eso `config.decorative` se declara, y las dos `constraints` lo comprueban. Es la pauta de GOV.UK y de WCAG 1.1.1.
- 14/11/2026 · **Respaldo con el icono image de la librería**, sobre el mismo fondo del marco. Así un fallo no deja un hueco roto ni el icono del navegador, y la tarjeta conserva su forma. El icono es `icon.default`: 10,06:1 en Light y 6,91:1 en Dark.
- 14/11/2026 · **Mientras carga, el marco gris y quieto, sin pulso.** El fondo es `surface.disabled`, el del Skeleton, para que el paso de un Skeleton a un Image no cambie de color. El pulso se queda en el Skeleton: si la imagen de una tarjeta ya cargada tarda, no hace falta otra animación en la pantalla.
- 14/11/2026 · **Carga y fallo no van en `state` ni en `events`.** `state` es lo que declara quien usa el componente, y esto lo sabe el componente. Un aviso de fallo (`onError`) no entra hoy en la norma: un contrato con `events` debe declarar un área táctil (`C-AREA`), y el Image no se pulsa. Va al informe y a `openQuestions`.
- 14/11/2026 · **Fundido de entrada**, con `motion.duration.base` y la curva de lo que aparece. Material lo recomienda para las imágenes que llegan de la red, y Coil (`crossfade`) y `AsyncImage` (con su `transaction`) lo permiten, aunque ninguno lo hace por defecto. Con «reducir movimiento», sin fundido.
- 14/11/2026 · **Esquinas `rounded.sm`**, las de producción (8, enlazadas a `size/8`). Producción enlazaba también un borde de 1 sin color: no se lleva, porque un borde gris alrededor de cada foto compite con ella.
- 14/11/2026 · **Categoría `containers`**, la del Divider: el Image enseña contenido y no es una acción, un control ni un estado. La lista de Spectrum que usa la norma no tiene categoría de medios.
- 14/11/2026 · **`image` es de tipo `container`.** La norma no tiene un tipo de parte para una foto (`media`): de los seis que admite, es el más cercano. Va al informe.
- 16/12/2026 · **Se aclaran el tamaño y la diferencia con el Skeleton** (CDS-T76, evaluación de Iván), que estaban repartidos entre la definición y las decisiones.
