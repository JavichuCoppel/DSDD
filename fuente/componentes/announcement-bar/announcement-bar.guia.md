# AnnouncementBar

## Definición

> **Borrador.** Propuesta de /dsdd sobre el Cintillo de Android e iOS de producción (CDS-T103, 07/12/2026). Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Cintillo (AnnouncementBar) anuncia una promoción o una campaña de la tienda en una franja a todo el ancho, arriba de la pantalla:
«Quiero todo para mi bebé», «Buen Fin: hasta 40% en pantallas». Es un mensaje corto y centrado sobre un relleno de color, y si hay algo
que ver, lleva una etiqueta con un chevron («Ver artículos ›») y la franja entera se pulsa. Es la *announcement bar* de las tiendas en
línea, como la de Shopify. Se ve una sola a la vez y no se cierra.

```ejemplo
brand link: Quiero todo para mi bebé 👶
```

No es un Alert: un Alert avisa de algo del sistema que afecta a lo que se está viendo (un error, un cambio en las condiciones) y se lee
como un aviso; el Cintillo anuncia algo que la tienda quiere contar y se lee como publicidad. Tampoco es un Toast, que confirma lo que
acaba de hacer la persona y desaparece solo. Y no es un Badge: el Badge señala un atributo de lo que acompaña (un producto en oferta);
el Cintillo habla de toda la pantalla.

## Casos de uso

- **Una campaña de temporada o de categoría**, en tono `brand`: «Quiero todo para mi bebé», «Regreso a clases», con «Ver artículos» hacia
  el listado de la campaña.
- **Una oferta o un evento de descuentos**, en tono `promotion`: «Buen Fin: hasta 40% en pantallas», «Hot Sale», con «Ver ofertas».
- **Una invitación de la tienda que no es una oferta**, en tono `brand`: suscribirse al boletín o responder una encuesta, con el verbo de
  lo que se hace («Suscribirme»).
- **Un anuncio sin destino**, sin `data.linkLabel`: «Envío gratis en compras desde $999». La franja no se pulsa.

En cada pantalla va como mucho un Cintillo, arriba del contenido: en web, encima de la cabecera del sitio; en las apps, debajo de la barra
superior. Se desplaza con el contenido: no se queda fijo.

## Cuándo usarlo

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

## Cuándo no usarlo

- Dos franjas en la misma pantalla, ni una que rote varios mensajes: se ve una y con un solo anuncio.
- Para un aviso del sistema, un error o un cambio en las condiciones: eso es un Alert.
- Para confirmar lo que acaba de hacer la persona: eso es un Toast.
- Con un botón de cerrar: la franja no se cierra.
- Con un emoji en lugar de una palabra, o con más de uno.
- Con otros colores de fondo o de texto que los de sus tonos.

## Variantes y jerarquías

| Variante (`config.variant`) | Jerarquía | Cuándo |
|---|---|---|
| `brand` | Por defecto | Una campaña, una novedad o una invitación de la tienda. Azul de marca con texto blanco |
| `promotion` | La que más llama | Ofertas, descuentos, rebajas, Buen Fin o Hot Sale. El rojo de las ofertas, el mismo del Badge `promotion`, con texto blanco |

Con o sin enlace no son variantes: lo decide `data.linkLabel`.

## Anatomía

```ejemplo
brand link: Quiero todo para mi bebé 👶
```

1. **Franja** (`container`): ocupa todo el ancho, sin radio ni borde, con el relleno del tono y el contenido centrado. Mide al menos
   `announcement-bar.min-height` y crece hacia abajo si el texto pasa a dos líneas. Con enlace, se pulsa entera.
2. **Mensaje** (`message`): el texto del anuncio. Puede terminar en un emoji, que el lector de pantalla no lee.
3. **Enlace** (`link`): la etiqueta de lo que pasa al pulsar, en negrita y subrayada, del color del texto. Solo con `data.linkLabel`.
4. **Icono final** (`trailing-icon`): el chevron-right detrás de la etiqueta. Va siempre con ella y no se elige.

## Estados

| Estado | Qué pasa |
|---|---|
| Reposo | El relleno del tono (`announcement-bar.<tono>.bg.default`) con el texto blanco |
| `hover` (`container`) | Solo con enlace: el relleno oscurece un paso (`bg.hover`) |
| `press` (`container`) | Solo con enlace: el relleno oscurece otro paso (`bg.active`) |
| `keyboard-focus` (`container`) | Solo con enlace: un anillo del color del texto por dentro de la franja (`focus-ring-inset`) |

Sin `data.linkLabel` la franja no se pulsa y no tiene más estado que el reposo. No hay `disabled`: un anuncio que no se puede seguir no
lleva enlace.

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

Está comprobado el contraste de texto y anillo en los dos temas, con `validar.mjs` y con la sonda. No se ha probado con lectores de
pantalla reales: esta guía no certifica cómo suena el nombre accesible en TalkBack ni en VoiceOver.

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
