# AnnouncementBar · Web

**Versión del contrato:** 0.1.0 · **Categoría:** feedback · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Anuncia una promoción o una campaña de la tienda en una franja a todo el ancho, arriba de la pantalla, con un enlace opcional a lo que anuncia.

> **Borrador.** Propuesta de /dsdd sobre el Cintillo de Android e iOS de producción (CDS-T103, 07/12/2026). Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Cintillo (AnnouncementBar) anuncia una promoción o una campaña de la tienda en una franja a todo el ancho, arriba de la pantalla: «Quiero todo para mi bebé», «Buen Fin: hasta 40% en pantallas». Es un mensaje corto y centrado sobre un relleno de color, y si hay algo que ver, lleva una etiqueta con un chevron («Ver artículos ›») y la franja entera se pulsa. Es la *announcement bar* de las tiendas en línea, como la de Shopify. Se ve una sola a la vez y no se cierra.

```ejemplo
brand link: Quiero todo para mi bebé 👶
```

No es un Alert: un Alert avisa de algo del sistema que afecta a lo que se está viendo (un error, un cambio en las condiciones) y se lee como un aviso; el Cintillo anuncia algo que la tienda quiere contar y se lee como publicidad. Tampoco es un Toast, que confirma lo que acaba de hacer la persona y desaparece solo. Y no es un Badge: el Badge señala un atributo de lo que acompaña (un producto en oferta); el Cintillo habla de toda la pantalla.

Esta spec se genera desde `componentes/announcement-bar/announcement-bar.contrato.json`, `componentes/announcement-bar/announcement-bar.guia.md`, `componentes/announcement-bar/announcement-bar.web.md`, `tokens/componentes/announcement-bar.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- **Una campaña de temporada o de categoría**, en tono `brand`: «Quiero todo para mi bebé», «Regreso a clases», con «Ver artículos» hacia
  el listado de la campaña.
- **Una oferta o un evento de descuentos**, en tono `promotion`: «Buen Fin: hasta 40% en pantallas», «Hot Sale», con «Ver ofertas».
- **Una invitación de la tienda que no es una oferta**, en tono `brand`: suscribirse al boletín o responder una encuesta, con el verbo de
  lo que se hace («Suscribirme»).
- **Un anuncio sin destino**, sin `data.linkLabel`: «Envío gratis en compras desde $999». La franja no se pulsa.

En cada pantalla va como mucho un Cintillo, arriba del contenido: en web, encima de la cabecera del sitio; en las apps, debajo de la barra superior. Se desplaza con el contenido: no se queda fijo.

### Cuándo usarlo

```ejemplo
brand link: Quiero todo para mi bebé 👶
promotion link: Buen Fin: hasta 40% en pantallas
brand: Envío gratis en compras desde $999
```

- Para anunciar una promoción o una campaña de la tienda que vale en toda la pantalla: una oferta, un evento de temporada, una novedad.
- Arriba de la pantalla, a todo el ancho, antes del contenido.
- Un mensaje corto, con lo importante al principio, y como mucho un emoji al final.
- `data.linkLabel` con un verbo que diga adónde lleva, cuando hay algo que ver o hacer.
- `promotion` para ofertas y descuentos; `brand` para todo lo demás.

### Cuándo no usarlo

- Dos franjas en la misma pantalla, ni una que rote varios mensajes: se ve una y con un solo anuncio.
- Para un aviso del sistema, un error o un cambio en las condiciones: eso es un Alert.
- Para confirmar lo que acaba de hacer la persona: eso es un Toast.
- Con un botón de cerrar: la franja no se cierra.
- Con un emoji en lugar de una palabra, o con más de uno.
- Con otros colores de fondo o de texto que los de sus tonos.

## Anatomía

```ejemplo
brand link: Quiero todo para mi bebé 👶
```

1. **Franja** (`container`): ocupa todo el ancho, sin radio ni borde, con el relleno del tono y el contenido centrado. Mide al menos
   `announcement-bar.min-height` y crece hacia abajo si el texto pasa a dos líneas. Con enlace, se pulsa entera.
2. **Mensaje** (`message`): el texto del anuncio. Puede terminar en un emoji, que el lector de pantalla no lee.
3. **Enlace** (`link`): la etiqueta de lo que pasa al pulsar, en negrita y subrayada, del color del texto. Solo con `data.linkLabel`.
4. **Icono final** (`trailing-icon`): el chevron-right detrás de la etiqueta. Va siempre con ella y no se elige.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | Sí | La franja: ocupa todo el ancho de la pantalla, sin radio ni borde, con el relleno del tono (config.variant) y el contenido centrado. Mide al menos announcement-bar.min-height y crece hacia abajo si el texto pasa a dos líneas. Con data.linkLabel, toda la franja es lo que se pulsa. |
| `message` | text | Siempre | No | El texto del anuncio, centrado. Puede terminar en un emoji, que no se lee al lector de pantalla. |
| `link` | text | Con `data.linkLabel` | No | La etiqueta de lo que pasa al pulsar, detrás del mensaje, en negrita y subrayada, del color del texto de la franja. No es un Link del DSDD: es la pista de que la franja entera se pulsa. |
| `trailing-icon` | icon | Con `data.linkLabel` | No | El icono chevron-right detrás de la etiqueta, del color del texto. No se elige: va siempre con la etiqueta. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests.

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `href` | string | — | — | No | — | — | Adónde lleva la franja al pulsarla en web. En las apps, la navegación la hace quien la usa con events.onPress. |
| `message` | string | — | — | Sí | `message` | — | El anuncio, en una frase corta. Puede terminar en un emoji, como mucho uno, que no sustituye a ninguna palabra. Como mucho, 8 palabras. |
| `linkLabel` | string | — | — | No | `link` | — | Lo que pasa al pulsar, con un verbo: «Ver artículos». Sin ella, la franja no se pulsa. Como mucho, 3 palabras. |

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `variant` | enum | `brand` · `promotion` | `brand` | No | `container` | `announcement-bar.brand.*` · `announcement-bar.promotion.*` | El tono: brand, el azul de marca, para una campaña o una novedad de la tienda; promotion, el rojo de las ofertas (el mismo del Badge promotion), para descuentos, rebajas, Buen Fin o Hot Sale. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `container` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `region` · teclado: `activate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | `Anuncio` | No | `container` | — | Nombre de la región que ocupa la franja, para que el lector de pantalla la encuentre y la pueda saltar. El enlace, si lo hay, se nombra con el mensaje y la etiqueta, sin el emoji. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onPress` | event · lleva `none` | — | — | No | — | — | Se emite al pulsar la franja cuando tiene data.linkLabel. Sin ella no se pulsa y no se emite. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

Ninguna.

## Variantes y jerarquías

| Variante (`config.variant`) | Jerarquía | Cuándo |
|---|---|---|
| `brand` | Por defecto | Una campaña, una novedad o una invitación de la tienda. Azul de marca con texto blanco |
| `promotion` | La que más llama | Ofertas, descuentos, rebajas, Buen Fin o Hot Sale. El rojo de las ofertas, el mismo del Badge `promotion`, con texto blanco |

Con o sin enlace no son variantes: lo decide `data.linkLabel`.

## Estados

| Estado | Qué pasa |
|---|---|
| Reposo | El relleno del tono (`announcement-bar.<tono>.bg.default`) con el texto blanco |
| `hover` (`container`) | Solo con enlace: el relleno oscurece un paso (`bg.hover`) |
| `press` (`container`) | Solo con enlace: el relleno oscurece otro paso (`bg.active`) |
| `keyboard-focus` (`container`) | Solo con enlace: un anillo del color del texto por dentro de la franja (`focus-ring-inset`) |

Sin `data.linkLabel` la franja no se pulsa y no tiene más estado que el reposo. No hay `disabled`: un anuncio que no se puede seguir no lleva enlace.

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `announcement-bar.brand.bg.default` | color | `action.primary.bg.default` | #1C42E8 | #4866EA | Fondo de la franja en reposo. |
| `announcement-bar.brand.bg.hover` | color | `action.primary.bg.hover` | #1430A9 | #1C42E8 | Fondo de la franja con el cursor encima (solo con enlace). |
| `announcement-bar.brand.bg.active` | color | `action.primary.bg.active` | #102375 | #1430A9 | Fondo de la franja al pulsar (solo con enlace). |
| `announcement-bar.brand.text.default` | color | `action.primary.text.default` | #FFFFFF | #FFFFFF | Mensaje, etiqueta del enlace e icono en reposo. |
| `announcement-bar.brand.text.hover` | color | `action.primary.text.hover` | #FFFFFF | #FFFFFF | Mensaje, etiqueta del enlace e icono con el cursor encima (solo con enlace). |
| `announcement-bar.brand.text.active` | color | `action.primary.text.active` | #FFFFFF | #FFFFFF | Mensaje, etiqueta del enlace e icono al pulsar (solo con enlace). |
| `announcement-bar.brand.focus-ring-inset` | color | `action.primary.text.default` | #FFFFFF | #FFFFFF | Anillo de foco de teclado, por dentro de la franja y del color del texto: 7,01:1 sobre el fondo en Coppel Light y 4,81:1 en Coppel Dark. Va por dentro porque la franja ocupa todo el ancho y uno por fuera se cortaría en los bordes de la pantalla; por eso se mide contra el fondo de la franja y no contra la página (sondas/contraste.py). |
| `announcement-bar.promotion.bg.default` | color | `surface.promotion.default` | #D43328 | #D43328 | Fondo de la franja en reposo. |
| `announcement-bar.promotion.bg.hover` | color | `surface.promotion.hover` | #A1221A | #A1221A | Fondo de la franja con el cursor encima (solo con enlace). |
| `announcement-bar.promotion.bg.active` | color | `surface.promotion.active` | #70150F | #70150F | Fondo de la franja al pulsar (solo con enlace). |
| `announcement-bar.promotion.text.default` | color | `text.promotion.default` | #FFFFFF | #FFFFFF | Mensaje, etiqueta del enlace e icono en reposo. |
| `announcement-bar.promotion.text.hover` | color | `text.promotion.default` | #FFFFFF | #FFFFFF | Mensaje, etiqueta del enlace e icono con el cursor encima (solo con enlace). |
| `announcement-bar.promotion.text.active` | color | `text.promotion.default` | #FFFFFF | #FFFFFF | Mensaje, etiqueta del enlace e icono al pulsar (solo con enlace). |
| `announcement-bar.promotion.focus-ring-inset` | color | `text.promotion.default` | #FFFFFF | #FFFFFF | Anillo de foco de teclado, por dentro de la franja y del color del texto: 4,88:1 sobre el fondo en los dos temas. Va por dentro porque la franja ocupa todo el ancho y uno por fuera se cortaría en los bordes de la pantalla; por eso se mide contra el fondo de la franja y no contra la página (sondas/contraste.py). |
| `announcement-bar.min-height` | dimension | `size.control.lg` | 48px | 48px | Alto mínimo de la franja: crece si el texto pasa a dos líneas. |
| `announcement-bar.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | Relleno a izquierda y derecha. |
| `announcement-bar.padding-vertical` | dimension | `spacing.8` | 8px | 8px | Relleno arriba y abajo, para cuando el texto ocupa dos líneas. |
| `announcement-bar.gap` | dimension | `spacing.8` | 8px | 8px | Separación entre el mensaje y la etiqueta del enlace. |
| `announcement-bar.link-gap` | dimension | `spacing.4` | 4px | 4px | Separación entre la etiqueta del enlace y su icono. |
| `announcement-bar.icon-size` | dimension | `size.icon.sm` | 16px | 16px | Tamaño del icono chevron-right. |
| `announcement-bar.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Familia del mensaje y de la etiqueta. |
| `announcement-bar.font-size` | dimension | `font-size.body.md` | 14px | 14px | Tamaño del mensaje y de la etiqueta. |
| `announcement-bar.font-weight` | fontWeight | `font-weight.body` | 400 | 400 | Peso del mensaje. |
| `announcement-bar.line-height` | number | `line-height.body` | 1.5 | 1.5 | Interlineado del mensaje y de la etiqueta. |
| `announcement-bar.link.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso de la etiqueta del enlace. |
| `announcement-bar.focus-ring-width` | dimension | `focus.width` | 2px | 2px | Grosor del anillo de foco. |
| `announcement-bar.focus-ring-offset` | dimension | `focus.offset` | 2px | 2px | Distancia del anillo al borde de la franja, hacia dentro. |
| `announcement-bar.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | Duración del cambio de fondo al pasar el cursor o pulsar. |
| `announcement-bar.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | Curva del cambio de fondo. |

## Contenido

Guía de voz: contenido/escritura. Límites: `message`, como mucho 8 palabras; `linkLabel`, como mucho 3 palabras.

## Accesibilidad

- **Región.** La franja es una región con nombre (`accessibility.label`, «Anuncio» por defecto), para que el lector de pantalla la
  encuentre y la pueda saltar. No es `status` ni `alert`: no se anuncia sola al cargar, porque no es un aviso.
- **Enlace.** Con `data.linkLabel`, lo que se pulsa es la franja entera, y su nombre accesible es el mensaje seguido de la etiqueta
  («Quiero todo para mi bebé. Ver artículos»): «Ver artículos» solo no dice adónde lleva. Se activa con la intención `activate`.
- **Emoji.** El emoji no se lee: el lector de pantalla diría su nombre («bebé: tono de piel claro») en medio del anuncio. Cada plataforma
  lo saca del nombre accesible, y por eso nunca sustituye a una palabra.
- **Área.** Con enlace, toda la franja es el área que se pulsa: a todo el ancho y al menos `announcement-bar.min-height` de alto, por
  encima del mínimo de cada plataforma.
- **Foco.** El anillo va por dentro, del color del texto: por fuera se cortaría en los bordes de la pantalla.
- **Texto.** Crece con el tamaño de letra del sistema y pasa a dos líneas antes de cortarse: nunca se trunca.
- **Contraste**, medido con `sondas/contraste.py` sobre los semánticos de la fuente: texto blanco sobre `brand` 7,01:1 en reposo,
  10,37:1 con el cursor y 13,82:1 al pulsar en Coppel Light, y 4,81:1, 7,01:1 y 10,37:1 en Coppel Dark; sobre `promotion`, 4,88:1,
  7,61:1 y 11,65:1 en los dos temas. El anillo da lo mismo que el texto, porque es del mismo color.

Está comprobado el contraste de texto y anillo en los dos temas, con `validar.mjs` y con la sonda. No se ha probado con lectores de pantalla reales: esta guía no certifica cómo suena el nombre accesible en TalkBack ni en VoiceOver.

### En Web

- **Emoji:** el componente envuelve cada emoji del mensaje, con el espacio de delante, en un `span` con `aria-hidden="true"` (reconoce `\p{Extended_Pictographic}` con
  sus modificadores de tono y sus uniones): en modo lectura no se dice su nombre.
- **Nombre del enlace:** el `aria-label` del `LinkOverlay`, que el componente arma con el mensaje sin el emoji, un punto y la etiqueta:
  «Quiero todo para mi bebé. Ver artículos», con la pausa del punto. No se deja calcular del contenido porque Chrome mete un espacio
  entre las partes de la fila («bebé . Ver artículos»). Empieza por el texto visible (WCAG 2.5.3). El chevron es un `svg` con `aria-hidden`.
- La región no lleva `role="status"` ni `aria-live`: el anuncio está en la página desde que carga y no se anuncia solo.

## Reglas: siempre y nunca

### Siempre

- Para anunciar una promoción o una campaña de la tienda que vale en toda la pantalla: una oferta, un evento de temporada, una novedad.
- Arriba de la pantalla, a todo el ancho, antes del contenido.
- Un mensaje corto, con lo importante al principio, y como mucho un emoji al final.
- data.linkLabel con un verbo que diga adónde lleva, cuando hay algo que ver o hacer.
- promotion para ofertas y descuentos; brand para todo lo demás.

### Nunca

- Dos franjas en la misma pantalla, ni una que rote varios mensajes: se ve una y con un solo anuncio.
- Para un aviso del sistema, un error o un cambio en las condiciones: eso es un Alert.
- Para confirmar lo que acaba de hacer la persona: eso es un Toast.
- Con un botón de cerrar: la franja no se cierra.
- Con un emoji en lugar de una palabra, o con más de uno.
- Con otros colores de fondo o de texto que los de sus tonos.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.2.0 | 15/12/2026 | DsAnnouncementBar de @coppel/dsdd/componentes, sobre LinkBox (un section con nombre) y LinkOverlay de Chakra UI v3, con una receta propia del DS (variante brand y promotion) |

#### Cómo se llama cada parte del contrato

| Contrato | `DsAnnouncementBar` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en la raíz |
| `data.href` | `href`, el del `LinkOverlay`. Sin él, el enlace lleva `#`, no navega y solo emite `onPress` |
| `data.message` | `message` (texto) |
| `data.linkLabel` | `linkLabel` (texto); si está, la franja lleva `LinkOverlay` |
| `config.variant` | `variant` de la receta del DS: `brand` y `promotion` |
| `accessibility.label` | `aria-label` del `section` raíz, «Anuncio» por defecto |
| `events.onPress` | `onPress(evento)`, al pulsar cualquier punto de la franja con enlace. Con `evento.preventDefault()`, navega quien lo usa |

#### Solo en esta plataforma

- **Encima de la cabecera del sitio**, como primera región de la página, y fuera del `header` fijo: se va con el scroll.
- Ocupa el ancho de la ventana, también en escritorio; el contenido se centra y no pasa del ancho máximo de la página.

#### Área táctil y texto

- **Área de pulsación:** toda la franja, y nunca menos de 24 × 24 px, el mínimo de WCAG 2.5.8.
- La franja no tiene alto fijo: con el texto grande del navegador o en una pantalla estrecha, el mensaje pasa a dos líneas y la franja crece.
  Nunca se corta con puntos suspensivos.

#### Reglas de la plataforma

- La raíz es un `section` con `aria-label`: una región que el lector encuentra en su lista de regiones.
- Con `data.linkLabel`, la franja es un «enlace en bloque», como la Card que se pulsa: `LinkBox` en la raíz y `LinkOverlay` alrededor del
  mensaje y la etiqueta, que extiende su área a toda la franja con un `::before`.
- Hover y pulsado cambian `background-color` a `announcement-bar.<tono>.bg.hover` y `.active`, con `announcement-bar.transition-duration`
  y `announcement-bar.transition-easing`; con `prefers-reduced-motion`, sin transición.
- El anillo de foco es un `outline` del color `announcement-bar.<tono>.focus-ring-inset`, de `announcement-bar.focus-ring-width`, con
  `outline-offset` negativo (`announcement-bar.focus-ring-offset` hacia dentro), solo con teclado (`:has(:focus-visible)`), en la franja.
- Si el mensaje pasa de ocho palabras, la etiqueta de tres o el mensaje lleva más de un emoji, el componente avisa en la consola.
- Los colores, el relleno, el alto mínimo y la tipografía salen de los tokens `announcement-bar.*` por la receta; nunca un valor suelto.

## Ejemplos de uso

#### Con enlace

```tsx
import { DsAnnouncementBar } from '@coppel/dsdd/componentes'

<DsAnnouncementBar
  data-testid="cintillo-bebe"
  variant="brand"
  message="Quiero todo para mi bebé 👶"
  linkLabel="Ver artículos"
  href="/bebes"
/>
```

#### Sin enlace, y con un enrutador

```tsx
<DsAnnouncementBar variant="promotion" message="Envío gratis en compras desde $999" />

<DsAnnouncementBar message="Regreso a clases" linkLabel="Ver artículos" href="/escolar"
  onPress={(e) => { e.preventDefault(); router.push('/escolar') }} />
```

## Traducción a Figma

Component set `AnnouncementBar`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `variant` | variante | `brand` · `promotion` | `config.variant` |
| `state` | variante | los estados de la plataforma | interactions |
| `message` | texto | — | `data.message` |
| `showLink` | booleano | — | `data.linkLabel`: enseña `link` |
| `linkLabel` | texto | — | `data.linkLabel` |

**Sin propiedad propia en Figma:**

- `data.href`: no tiene parte, no se pinta

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `announcement-bar`: 29 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 07/12/2026 · **Es un componente, no un pattern ni una composición** (decisión del responsable del DSDD): la franja lleva relleno propio y sus tokens.
  Sustituye a la clasificación «Composición» del 15/11/2026 en `_por-plataforma.md`.
- 07/12/2026 · **En Web, Android e iOS** (decisión del responsable del DSDD), aunque producción solo lo tenga en las apps: la franja de anuncio es una
  pieza clásica de una tienda en línea.
- 07/12/2026 · **No se cierra** (decisión del responsable del DSDD): sin `dismissible` ni botón de cerrar. Si un anuncio ya no interesa, se retira desde
  donde se publica.
- 07/12/2026 · **Uno a la vez** (decisión del responsable del DSDD): nunca dos franjas en pantalla ni una que rote mensajes. Un carrusel de anuncios
  arriba se mueve sin que se pida, y para pararlo hay que encontrar un control (WCAG 2.2.2).
- 07/12/2026 · **Con emoji, uno como mucho y al final** (decisión del responsable del DSDD: «el texto puede llevar emoji»). El componente lo saca del
  nombre accesible para que el anuncio se oiga limpio, y la regla «nunca en lugar de una palabra» garantiza que no se pierde nada.
- 08/12/2026 · **Es una excepción promocional de las páginas de Contenido** (decisión del responsable del DSDD). [Escritura](#/contenido/escritura) y
  [Voz y tono](#/contenido/voz-y-tono) piden «sin emojis», y lo siguen pidiendo para el texto de interfaz; desde este día nombran el
  texto promocional del Cintillo como su única excepción, con los límites de esta guía.
- 07/12/2026 · **Dos tonos: `brand` y `promotion`.** Producción enseñaba cuatro fondos (el azul de marca, el rojo de ofertas, el azul
  claro de información y el amarillo Coppel). El azul claro es el color de información del Alert: con él, el anuncio se leería como un
  aviso del sistema. El amarillo es `spot.accent.coppel`, un color de ilustración: como relleno de texto haría falta un rol nuevo y dos
  tonos de marca dejarían de decir nada. `promotion` usa el mismo rojo del Badge `promotion`, así que una oferta se reconoce igual en la
  franja y en la tarjeta de producto.
- 07/12/2026 · **El color no se elige desde el gestor de contenidos.** Producción pedía elegir fondo y texto desde el CMS. Con un color
  libre no se puede garantizar el contraste, que justo es lo que su propia documentación prohibía («textos en otro color que no sea
  texto primario o invertido»); el CMS elige el tono (`config.variant`).
- 07/12/2026 · **`brand` usa el relleno de la acción principal** (`action.primary.bg.*`), como el Checkbox marcado y el Switch encendido
  (`tokens/_nomenclatura.md:118`), y `promotion`, `surface.promotion.*`. Para que la franja que se pulsa responda al cursor hacían falta
  `surface.promotion.hover` (red.700) y `surface.promotion.active` (red.800), dos semánticos nuevos que no existían porque el Badge no se
  pulsa. Por eso `announcement-bar.brand` repite los seis tokens de `button.primary` (`dsdd-composicion-fuente.mjs`), igual que
  `tag.selected` y `date-picker.selected`: no es composición, porque la franja no es un Button (no tiene su forma, su radio, su alto ni su
  etiqueta); comparte con él el relleno de marca.
- 07/12/2026 · **Con enlace, se pulsa la franja entera, y la etiqueta no es un Link.** El Link del DSDD no tiene versión sobre un relleno
  de color (`componentes/link/link.guia.md:114`: «se añadirán cuando aparezca uno»), y su texto sobre la franja da entre 1,00:1
  (`brand`, Coppel Light) y 2,30:1 (`promotion`, Coppel Dark), medido con `sondas/contraste.py`. En una franja a todo el ancho, además, la etiqueta sola sería un área pequeña: pulsando la franja entera el área es de todo el ancho, como en la
  Card con `config.pressable` y en las franjas de anuncio de las tiendas. La etiqueta queda como pista de que se pulsa, subrayada y con
  chevron. Si el equipo prefiere componer un Link, haría falta antes esa variante del Link.
- 07/12/2026 · **El borde de la franja no se mide contra la página** (WCAG 1.4.11): lo que dice que se pulsa es la etiqueta subrayada con
  su chevron, a más de 4,5:1 sobre la franja, no el contorno. Para que quede dicho: en Coppel Dark el relleno `brand` da 2,82:1 sobre
  `surface.raised` y el `promotion`, 2,78:1.
- 07/12/2026 · **Letra de 14** (`font-size.body.md`). La documentación de producción decía 12 y el componente usaba 14: manda el
  componente, que es lo que se lee en el móvil a todo el ancho.
- 07/12/2026 · **El alto crece con el texto.** Producción prohibía el «resize vertical» para que no se deformara; con el texto grande del
  sistema (WCAG 1.4.4, Dynamic Type) una franja de alto fijo cortaría el mensaje. Por eso el alto es mínimo (`min-height`) y el texto pasa
  a dos líneas. El ancho siempre es el de la pantalla.
- 07/12/2026 · **Un solo tamaño.** La franja tiene un solo uso y un solo sitio; un tamaño más no respondería a ningún caso del inventario.

## Preguntas abiertas

- ¿La «Experiencia en tienda» de las apps de Retail, la franja que va encima de la barra superior (_por-plataforma.md, fila del TopBar), es este componente con otro tono o es otro componente?
- ¿El texto y el enlace de la franja los pone el gestor de contenidos (CMS)? Producción pedía elegir también el fondo y el color del texto desde el CMS; el DSDD solo deja elegir el tono (config.variant).

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 07/12/2026 | Beta | Primera versión, desde el inventario del Cintillo de Android e iOS (CDS-T103) |
| 0.2.0 | 15/12/2026 | Beta | El componente React del paquete, `DsAnnouncementBar` de `@coppel/dsdd/componentes` (CDS-T116 F5): la franja entera se pulsa, sin `href` solo emite `onPress`, y avisa de los límites de palabras y de emoji |

## Contrato completo · JSON

Contenido íntegro de `componentes/announcement-bar/announcement-bar.contrato.json`, con SHA-1 `caba4323a1aca659a450b0857633939e13b98cec`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.3.0",
  "id": "announcement-bar",
  "name": "AnnouncementBar",
  "version": "0.1.0",
  "category": "feedback",
  "description": "Anuncia una promoción o una campaña de la tienda en una franja a todo el ancho, arriba de la pantalla, con un enlace opcional a lo que anuncia.",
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
      "interactive": true,
      "description": "La franja: ocupa todo el ancho de la pantalla, sin radio ni borde, con el relleno del tono (config.variant) y el contenido centrado. Mide al menos announcement-bar.min-height y crece hacia abajo si el texto pasa a dos líneas. Con data.linkLabel, toda la franja es lo que se pulsa."
    },
    {
      "name": "message",
      "kind": "text",
      "required": true,
      "description": "El texto del anuncio, centrado. Puede terminar en un emoji, que no se lee al lector de pantalla."
    },
    {
      "name": "link",
      "kind": "text",
      "presentWhen": "data.linkLabel",
      "description": "La etiqueta de lo que pasa al pulsar, detrás del mensaje, en negrita y subrayada, del color del texto de la franja. No es un Link del DSDD: es la pista de que la franja entera se pulsa."
    },
    {
      "name": "trailing-icon",
      "kind": "icon",
      "presentWhen": "data.linkLabel",
      "description": "El icono chevron-right detrás de la etiqueta, del color del texto. No se elige: va siempre con la etiqueta."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests."
  },
  "data": [
    {
      "name": "href",
      "type": "string",
      "description": "Adónde lleva la franja al pulsarla en web. En las apps, la navegación la hace quien la usa con events.onPress."
    },
    {
      "name": "message",
      "type": "string",
      "required": true,
      "part": "message",
      "maxWords": 8,
      "description": "El anuncio, en una frase corta. Puede terminar en un emoji, como mucho uno, que no sustituye a ninguna palabra."
    },
    {
      "name": "linkLabel",
      "type": "string",
      "part": "link",
      "maxWords": 3,
      "description": "Lo que pasa al pulsar, con un verbo: «Ver artículos». Sin ella, la franja no se pulsa."
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "variant",
      "type": "enum",
      "values": [
        "brand",
        "promotion"
      ],
      "default": "brand",
      "part": "container",
      "tokens": [
        "announcement-bar.brand.*",
        "announcement-bar.promotion.*"
      ],
      "tokenGroups": {
        "brand": "announcement-bar.brand",
        "promotion": "announcement-bar.promotion"
      },
      "description": "El tono: brand, el azul de marca, para una campaña o una novedad de la tienda; promotion, el rojo de las ofertas (el mismo del Badge promotion), para descuentos, rebajas, Buen Fin o Hot Sale."
    }
  ],
  "state": [],
  "interactions": {
    "container": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "region",
    "keyboard": [
      "activate"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "default": "Anuncio",
        "part": "container",
        "description": "Nombre de la región que ocupa la franja, para que el lector de pantalla la encuentre y la pueda saltar. El enlace, si lo hay, se nombra con el mensaje y la etiqueta, sin el emoji."
      }
    ]
  },
  "events": [
    {
      "name": "onPress",
      "type": "event",
      "payload": "none",
      "description": "Se emite al pulsar la franja cuando tiene data.linkLabel. Sin ella no se pulsa y no se emite."
    }
  ],
  "constraints": [],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para anunciar una promoción o una campaña de la tienda que vale en toda la pantalla: una oferta, un evento de temporada, una novedad.",
      "Arriba de la pantalla, a todo el ancho, antes del contenido.",
      "Un mensaje corto, con lo importante al principio, y como mucho un emoji al final.",
      "data.linkLabel con un verbo que diga adónde lleva, cuando hay algo que ver o hacer.",
      "promotion para ofertas y descuentos; brand para todo lo demás."
    ],
    "never": [
      "Dos franjas en la misma pantalla, ni una que rote varios mensajes: se ve una y con un solo anuncio.",
      "Para un aviso del sistema, un error o un cambio en las condiciones: eso es un Alert.",
      "Para confirmar lo que acaba de hacer la persona: eso es un Toast.",
      "Con un botón de cerrar: la franja no se cierra.",
      "Con un emoji en lugar de una palabra, o con más de uno.",
      "Con otros colores de fondo o de texto que los de sus tonos."
    ]
  },
  "openQuestions": [
    "¿La «Experiencia en tienda» de las apps de Retail, la franja que va encima de la barra superior (_por-plataforma.md, fila del TopBar), es este componente con otro tono o es otro componente?",
    "¿El texto y el enlace de la franja los pone el gestor de contenidos (CMS)? Producción pedía elegir también el fondo y el color del texto desde el CMS; el DSDD solo deja elegir el tono (config.variant)."
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/announcement-bar/announcement-bar.contrato.json` | `caba4323a1aca659a450b0857633939e13b98cec` |
| `componentes/announcement-bar/announcement-bar.guia.md` | `e5eb64a9c4efdba0a493748b22349577b275a195` |
| `componentes/announcement-bar/announcement-bar.web.md` | `8667cab9951e5056fb7b180b8e57f55fd69685f5` |
| `tokens/componentes/announcement-bar.tokens.json` | `3ae2b71f98e94d2cd8fd91320f0b92b01cf8d7ce` |
