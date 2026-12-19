# Image · Web

**Versión del contrato:** 0.2.2 · **Categoría:** containers · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Muestra una foto o una ilustración en un marco de proporción fija, con su texto alternativo, y guarda su sitio mientras carga o si no llega.

> **Borrador.** Propuesta del 14/11/2026, a partir del inventario de los Figma de producción. Web tiene un Image en «Auxiliares», con 45 instancias; Android e iOS no tienen página propia. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Image muestra una foto o una ilustración en un marco de proporción fija, con su texto alternativo. Guarda su sitio desde el primer momento: mientras la imagen carga, el marco ya tiene su tamaño y su fondo gris, así que la página no salta cuando llega; y si no llega, enseña un icono en lugar de un hueco roto. No se pulsa por sí solo.

Sus vecinos: si no se sabe todavía qué contenido llega, la región entera lleva un Skeleton, y el Image aparece cuando ya se sabe qué foto va. Un icono no es una imagen: viene de la librería del DSDD. Un logotipo tampoco: viene de la página Logos de la librería de recursos. La foto de una persona en un círculo es un Avatar.

```ejemplo
loaded: Sofá de tres plazas gris
```

Esta spec se genera desde `componentes/image/image.contrato.json`, `componentes/image/image.guia.md`, `componentes/image/image.web.md`, `tokens/componentes/image.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

La foto de un producto en su tarjeta, en el listado y en el carrito; la galería de la página de producto; la foto de un seguro o de un plan en PISyS; una ilustración en una tarjeta de contenido; un banner. Son los 45 usos del Image de producción: tarjeta de producto, artículo del pedido, añadir al carrito y la cabecera de los seguros.

Varias imágenes en fila llevan la misma proporción, para que las tarjetas se alineen. Cada una dice lo suyo en su texto alternativo, salvo que el nombre del producto ya esté escrito al lado y la foto no añada nada: entonces es decorativa.

### Cuándo usarlo

```ejemplo
loaded: Sofá de tres plazas gris
loading: Sofá de tres plazas gris
fallback: Sofá de tres plazas gris
```

- Con texto alternativo que diga lo que la imagen aporta en su contexto: «Sofá de tres plazas gris», no «imagen» ni el nombre del fichero.
- Con `config.decorative`, y sin texto alternativo, cuando la imagen solo adorna o repite lo que ya dice el texto de al lado.
- Con la proporción de su sitio, para que la página no salte cuando llega la imagen.
- Con `contain` cuando no se puede recortar, como la foto de un producto sobre fondo blanco.

### Cuándo no usarlo

- Para un icono: los iconos vienen de la librería del DSDD.
- Para un logotipo de Coppel o de otra marca: viene de la página Logos de la librería de recursos.
- Con texto dentro que no esté también en la página: el texto de una imagen no se adapta al tamaño de letra ni se traduce.
- Para la región que carga antes de saber qué llega: eso es un Skeleton.
- Como botón o enlace por sí sola: si se pulsa, va dentro de un Link o de un Button, que le dan el nombre accesible.

## Anatomía

```ejemplo
loaded: Sofá de tres plazas gris
```

1. **Contenedor** (`container`): el marco, con la proporción de `config.aspectRatio`, el ancho de su sitio y las esquinas de `image.radius`. Mientras la imagen no está, pinta `image.placeholder.bg.default`.
2. **Imagen** (`image`): la foto de `data.src`, recortada o entera según `config.fit`, y con las mismas esquinas que el marco.
3. **Icono de respaldo** (`placeholder-icon`): el icono image de la librería, de `image.placeholder.icon-size` y en `image.placeholder.icon.default`, centrado en el marco cuando la imagen no llega.

El Image no tiene margen propio: lo pone el contenedor en el que va.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | El marco de la imagen: tiene la proporción de config.aspectRatio, ocupa el ancho de su sitio y redondea las esquinas con image.radius. Mientras la imagen no está, pinta image.placeholder.bg.default, así que el sitio queda reservado y la página no salta. |
| `image` | container | Siempre | No | La foto o la ilustración de data.src, recortada (cover) o entera (contain) según config.fit. Entra con un fundido de image.fade-duration, salvo con «reducir movimiento». |
| `placeholder-icon` | icon | Opcional | No | El icono image de la librería, centrado en el marco, cuando la imagen no llega: data.src vacío o la carga falla. Lo pone el componente: no se elige. Mientras carga no se pinta. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, pdp-gallery-main-image).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `src` | string | — | — | Sí | `image` | — | La dirección de la imagen: una URL en web o un recurso o una URL en las apps. Si está vacía o la carga falla, el marco enseña el icono de respaldo. |
| `alt` | string | — | — | No | `image` | — | El texto alternativo: lo que la imagen aporta en su contexto, en una frase corta y sin «imagen de» delante («Sofá de tres plazas gris»). Obligatorio salvo con config.decorative. Se anuncia también cuando la imagen no llega. |

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `aspectRatio` | enum | `1-1` · `3-2` · `2-1` | `1-1` | No | `container` | — | La proporción del marco, ancho y alto: 1-1 cuadrada, para la foto de un producto; 3-2 apaisada, para una foto de ambiente o una tarjeta; 2-1 alargada, para un banner. El ancho es el de su sitio y el alto sale de la proporción. |
| `fit` | enum | `cover` · `contain` | `cover` | No | `image` | — | Cómo entra la imagen en el marco: cover la recorta para llenarlo; contain la enseña entera y deja ver el fondo del marco donde no llega, para lo que no se puede recortar, como un producto sobre fondo blanco. |
| `decorative` | boolean | — | `false` | No | `image` | — | La imagen solo adorna o repite lo que ya dice el texto de al lado: no se anuncia y no lleva data.alt. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `img` · teclado: —.

Sin propiedades en esta parte.

### events · qué avisa

Sin propiedades en esta parte.

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.decorative` = `false` | que esté `data.alt` | error | Una imagen que no es decorativa lleva texto alternativo (WCAG 1.1.1). |
| `config.decorative` = `true` | que no esté `data.alt` | warning | Una imagen decorativa no lleva texto alternativo: se oculta al lector de pantalla. |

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

**Se adapta a su sitio.** No tiene tamaños: ocupa el ancho que le dan y el alto sale de la proporción. Los 184 del máster de Figma son los de su ejemplo.

**Cargando o Skeleton.** Cargando no se elige: es lo que se ve mientras llega una foto que ya se sabe que va ahí. El Skeleton es para cuando aún no se sabe qué contenido llega, y cubre la región entera.

## Estados

No se pulsa ni se enfoca: `state` e `interactions` van vacíos. Lo que cambia es la carga, y eso lo sabe el propio componente: nadie lo declara.

| Situación | Qué pasa |
|---|---|
| Cargando | El marco ya tiene su tamaño y pinta `image.placeholder.bg.default`, sin icono y sin pulso: el pulso es del Skeleton. |
| Cargada | La imagen entra con un fundido de `image.fade-duration` y `image.fade-easing`. |
| Con «reducir movimiento» | La imagen aparece sin fundido. |
| Sin imagen | `data.src` está vacío o la carga falla: el marco sigue con su fondo y enseña el icono de respaldo. El texto alternativo se sigue anunciando, porque dice qué había. |

### En Web

- **Cargando:** el marco (`AspectRatio`) pinta `image.placeholder.bg.default`, y la imagen está con opacidad 0. No se pinta el icono.
- **Cargada:** en el `onLoad` nativo, la imagen pasa a opacidad 1 con una transición de `image.fade-duration` y `image.fade-easing`. Con `@media (prefers-reduced-motion: reduce)`, sin transición.
- **Sin imagen:** con `src` vacío o en el `onError` nativo, no se pinta `Image` y el marco enseña el icono `image` de la librería, centrado, de `image.placeholder.icon-size` y en `image.placeholder.icon.default`.
- `onLoad` y `onError` son los del elemento `img`, internos de `DsImage`: no son eventos del contrato.
- Si cambia `src`, la fase vuelve a empezar con la dirección nueva: una imagen que falló y recibe otra dirección vuelve a cargar.
- El marco pinta su fondo siempre: con `contain`, se ve donde la imagen no llega.

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `image.radius` | dimension | `rounded.sm` | 8px | 8px | Esquinas del marco y de la imagen, que se recorta con ellas. |
| `image.placeholder.bg.default` | color | `surface.disabled` | #C9C9C9 | #4A4A4A | Fondo del marco mientras no hay imagen, y el que se ve alrededor de una imagen en contain que no lo llena. El mismo gris que el Skeleton. |
| `image.placeholder.icon.default` | color | `icon.default` | #081754 | #E3E3E3 | Color del icono de respaldo cuando la imagen no llega. |
| `image.placeholder.icon-size` | dimension | `size.icon.xl` | 32px | 32px | Tamaño del icono de respaldo: el de un estado vacío. |
| `image.fade-duration` | duration | `motion.duration.base` | 200ms | 200ms | Fundido de entrada de la imagen cuando llega. Con «reducir movimiento», aparece sin fundido. |
| `image.fade-easing` | cubicBezier | `motion.easing.enter` | cubic-bezier(0, 0, 0.58, 1) | cubic-bezier(0, 0, 0.58, 1) | Curva del fundido: la de lo que aparece. |

## Contenido

El contrato no fija límites de texto.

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

### En Web

- **Nivel WCAG:** AA · **Rol:** `img`, el nativo de `img`.

**Lector de pantalla**

- El nombre es `alt`. Con `decorative`, `alt=""`, y el lector la salta.
- Sin imagen, el marco lleva `role="img"` y `aria-label` con el mismo texto alternativo, y el icono de respaldo, `aria-hidden="true"`. Si es decorativa, el marco va con `aria-hidden="true"`.
- No recibe el foco. Si se pulsa, va dentro de un `Link` o de un `Button`; con el texto alternativo dentro del enlace, el enlace se nombra con él.

**Atributos ARIA**

- `alt` en `img`; `role="img"` y `aria-label` en el marco solo cuando no hay imagen; `aria-hidden="true"` en el icono de respaldo.

## Reglas: siempre y nunca

### Siempre

- Con texto alternativo que diga lo que la imagen aporta en su contexto: «Sofá de tres plazas gris», no «imagen» ni el nombre del fichero.
- Con config.decorative, y sin texto alternativo, cuando la imagen solo adorna o repite lo que ya dice el texto de al lado.
- Con la proporción de su sitio, para que la página no salte cuando llega la imagen.
- Con contain cuando no se puede recortar, como la foto de un producto sobre fondo blanco.

### Nunca

- Para un icono: los iconos vienen de la librería del DSDD.
- Para un logotipo de Coppel o de otra marca: viene de la página Logos de la librería de recursos.
- Con texto dentro que no esté también en la página: el texto de una imagen no se adapta al tamaño de letra ni se traduce.
- Para la región que carga antes de saber qué llega: eso es un Skeleton.
- Como botón o enlace por sí sola: si se pulsa, va dentro de un Link o de un Button, que le dan el nombre accesible.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.3.0 | 19/12/2026 | DsImage de @coppel/dsdd/componentes, sobre el Image de Chakra UI v3 dentro de su AspectRatio, con una receta propia del DS (el marco, el respaldo y el fundido) |

#### Cómo se llama cada parte del contrato

| Contrato | `DsImage` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en el marco |
| `data.src` | `src`, del `img` |
| `data.alt` | `alt`, del `img`; sin imagen, el `aria-label` del marco |
| `config.aspectRatio` | `aspectRatio` (`1-1`, `3-2`, `2-1`), que pasa `ratio` a `AspectRatio`: `1`, `3 / 2` o `2`, sacado del propio valor |
| `config.fit` | `fit` (receta del DS): el `object-fit` del `img`, `cover` o `contain` |
| `config.decorative` | `decorative`: pone `alt=""` y no admite `alt` |

#### Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `loading` | `'lazy' \| 'eager'` | — | `lazy` en las imágenes que quedan fuera de la primera pantalla. Es una decisión de rendimiento de cada pantalla, no del contrato. Pasa al `img`. |
| `fetchPriority` | `'high' \| 'low' \| 'auto'` | — | `high` en la foto principal de una página de producto. Pasa al `img`. |
| `srcSet` y `sizes` | `string` | — | Las fuentes por ancho o densidad del `img` nativo. |
| `onLoad` y `onError` | `(evento) => void` | — | Los del `img` nativo, que se llaman además del fundido y del respaldo. No son eventos del contrato. |

- El marco con su proporción reserva el alto antes de que llegue la imagen: es lo que evita el salto que mide el *Cumulative Layout Shift*.

#### Reglas de la plataforma

- El fondo, las esquinas, el icono y el fundido salen de los tokens `image.*`; nunca un color suelto en el componente.
- El ancho es el de su contenedor, y el alto, el que da la proporción. No se fijan `width` ni `height` en `DsImage`.
- La imagen se recorta con las esquinas del marco (`overflow: hidden` y `image.radius`).
- El `AspectRatio` de Chakra fija `object-fit: cover` en su `img` hija con un selector más fuerte que el del propio `img`: la receta del DS pone `fit` desde el marco, con el mismo selector, para que `contain` llegue.
- **Las restricciones del contrato, en la consola:** sin `decorative` y sin `alt` (o con un texto vacío), avisa y pinta `alt=""`, que la oculta al lector en vez de leerle el nombre del fichero; con `decorative` y `alt`, avisa e ignora `alt`.

## Ejemplos de uso

#### Uso

```
import { DsImage } from '@coppel/dsdd/componentes'

<DsImage
  data-testid="plp-card-image"
  src={producto.foto}
  alt={producto.nombre}
  aspectRatio="1-1"
  fit="contain"
/>
```

#### Decorativa y diferida

Una imagen de ambiente que repite lo que dice el texto de al lado, fuera de la primera pantalla.

```
import { DsImage } from '@coppel/dsdd/componentes'

<DsImage
  data-testid="home-banner-image"
  src="/banners/temporada.jpg"
  aspectRatio="2-1"
  decorative
  loading="lazy"
/>
```

## Traducción a Figma

Component set `Image`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `aspectRatio` | variante | `1-1` · `3-2` · `2-1` | `config.aspectRatio` |
| `fit` | variante | `cover` · `contain` | `config.fit` |
| `decorative` | variante | `false` · `true` | `config.decorative` |

**Sin propiedad propia en Figma:**

- `data.src`: su parte `image` no es un texto
- `data.alt`: su parte `image` no es un texto

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `image`: 6 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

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

## Preguntas abiertas

- ¿Qué proporciones usa Coppel en sus fotos de producto, de ambiente y en sus banners? La propuesta lleva las tres del Figma de producción (1:1, 3:2 y 2:1); ¿falta alguna, como 4:3 o 16:9?
- ¿Fija Coppel un largo máximo para el texto alternativo de las fotos de producto, o lo genera el catálogo a partir del nombre del producto?
- ¿Necesita Coppel saber qué imágenes no cargan, por ejemplo para avisar al equipo de catálogo? Si es así, hace falta un evento de fallo, y antes, que la norma admita eventos que no son de pulsar (informe).

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 19/12/2026 | Beta | El componente React del paquete, `DsImage` de `@coppel/dsdd/componentes` (CDS-T116 F5): las tres fases (cargando, cargada y sin imagen), el fundido sin animación con «reducir movimiento», el icono `image` de respaldo, `fit` desde el marco y las restricciones de `alt` avisadas en la consola |

## Contrato completo · JSON

Contenido íntegro de `componentes/image/image.contrato.json`, con SHA-1 `9c1886056ae5582bb27af03a90e58a2a19459b84`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "image",
  "name": "Image",
  "version": "0.2.2",
  "category": "containers",
  "description": "Muestra una foto o una ilustración en un marco de proporción fija, con su texto alternativo, y guarda su sitio mientras carga o si no llega.",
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
      "description": "El marco de la imagen: tiene la proporción de config.aspectRatio, ocupa el ancho de su sitio y redondea las esquinas con image.radius. Mientras la imagen no está, pinta image.placeholder.bg.default, así que el sitio queda reservado y la página no salta."
    },
    {
      "name": "image",
      "kind": "container",
      "required": true,
      "description": "La foto o la ilustración de data.src, recortada (cover) o entera (contain) según config.fit. Entra con un fundido de image.fade-duration, salvo con «reducir movimiento»."
    },
    {
      "name": "placeholder-icon",
      "kind": "icon",
      "description": "El icono image de la librería, centrado en el marco, cuando la imagen no llega: data.src vacío o la carga falla. Lo pone el componente: no se elige. Mientras carga no se pinta."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, pdp-gallery-main-image)."
  },
  "data": [
    {
      "name": "src",
      "type": "string",
      "required": true,
      "part": "image",
      "description": "La dirección de la imagen: una URL en web o un recurso o una URL en las apps. Si está vacía o la carga falla, el marco enseña el icono de respaldo."
    },
    {
      "name": "alt",
      "type": "string",
      "part": "image",
      "description": "El texto alternativo: lo que la imagen aporta en su contexto, en una frase corta y sin «imagen de» delante («Sofá de tres plazas gris»). Obligatorio salvo con config.decorative. Se anuncia también cuando la imagen no llega."
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "aspectRatio",
      "type": "enum",
      "values": [
        "1-1",
        "3-2",
        "2-1"
      ],
      "default": "1-1",
      "part": "container",
      "description": "La proporción del marco, ancho y alto: 1-1 cuadrada, para la foto de un producto; 3-2 apaisada, para una foto de ambiente o una tarjeta; 2-1 alargada, para un banner. El ancho es el de su sitio y el alto sale de la proporción."
    },
    {
      "name": "fit",
      "type": "enum",
      "values": [
        "cover",
        "contain"
      ],
      "default": "cover",
      "part": "image",
      "description": "Cómo entra la imagen en el marco: cover la recorta para llenarlo; contain la enseña entera y deja ver el fondo del marco donde no llega, para lo que no se puede recortar, como un producto sobre fondo blanco."
    },
    {
      "name": "decorative",
      "type": "boolean",
      "default": false,
      "part": "image",
      "description": "La imagen solo adorna o repite lo que ya dice el texto de al lado: no se anuncia y no lleva data.alt."
    }
  ],
  "state": [],
  "interactions": {},
  "accessibility": {
    "role": "img",
    "keyboard": [],
    "properties": []
  },
  "events": [],
  "constraints": [
    {
      "when": {
        "config.decorative": false
      },
      "require": {
        "present": "data.alt"
      },
      "severity": "error",
      "message": "Una imagen que no es decorativa lleva texto alternativo (WCAG 1.1.1)."
    },
    {
      "when": {
        "config.decorative": true
      },
      "require": {
        "absent": "data.alt"
      },
      "severity": "warning",
      "message": "Una imagen decorativa no lleva texto alternativo: se oculta al lector de pantalla."
    }
  ],
  "rules": {
    "always": [
      "Con texto alternativo que diga lo que la imagen aporta en su contexto: «Sofá de tres plazas gris», no «imagen» ni el nombre del fichero.",
      "Con config.decorative, y sin texto alternativo, cuando la imagen solo adorna o repite lo que ya dice el texto de al lado.",
      "Con la proporción de su sitio, para que la página no salte cuando llega la imagen.",
      "Con contain cuando no se puede recortar, como la foto de un producto sobre fondo blanco."
    ],
    "never": [
      "Para un icono: los iconos vienen de la librería del DSDD.",
      "Para un logotipo de Coppel o de otra marca: viene de la página Logos de la librería de recursos.",
      "Con texto dentro que no esté también en la página: el texto de una imagen no se adapta al tamaño de letra ni se traduce.",
      "Para la región que carga antes de saber qué llega: eso es un Skeleton.",
      "Como botón o enlace por sí sola: si se pulsa, va dentro de un Link o de un Button, que le dan el nombre accesible."
    ]
  },
  "openQuestions": [
    "¿Qué proporciones usa Coppel en sus fotos de producto, de ambiente y en sus banners? La propuesta lleva las tres del Figma de producción (1:1, 3:2 y 2:1); ¿falta alguna, como 4:3 o 16:9?",
    "¿Fija Coppel un largo máximo para el texto alternativo de las fotos de producto, o lo genera el catálogo a partir del nombre del producto?",
    "¿Necesita Coppel saber qué imágenes no cargan, por ejemplo para avisar al equipo de catálogo? Si es así, hace falta un evento de fallo, y antes, que la norma admita eventos que no son de pulsar (informe)."
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/image/image.contrato.json` | `9c1886056ae5582bb27af03a90e58a2a19459b84` |
| `componentes/image/image.guia.md` | `9026ca90463f26148431bc844b90c721d3a4487d` |
| `componentes/image/image.web.md` | `bb7c338752860080ae934657541c1b30e1726b14` |
| `tokens/componentes/image.tokens.json` | `5d4123d99a8d44a0376ffa1403e5f55cb1b3958a` |
