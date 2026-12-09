# StoryItem

## Definición

> **Borrador (08/12/2026, CDS-T61).** Propuesta de /dsdd sobre el `_Story` de producción (Android `262:18884`, iOS Retail `2308:20852`). Los
> nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El StoryItem es un grupo de historias de la bandeja de Stories: la imagen del grupo en un círculo, el anillo que dice si quedan historias
por ver, la etiqueta y, si hace falta, un Badge. **Nunca se usa suelto.** Al pulsarlo, la bandeja abre el visor con sus historias: el grupo
no sabe nada del visor, solo dice si ya se vio (`state.viewed`).

En Figma, su máster se llama `.StoryItem` y no aparece en el panel de recursos: se edita desde la instancia de Stories.

Es **parte de Stories** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía de Stories. Su contrato es la API de
cada grupo, y se lee en la spec y en la ficha de Stories.

## Variantes y jerarquías

El StoryItem no tiene variantes ni tamaños. Su situación la declara quien usa el componente: sin ver o visto (`state.viewed`).

## Anatomía

1. **Grupo** (`container`): la columna entera, del ancho del anillo. Se pulsa en cualquier punto, no solo en el círculo.
2. **Anillo** (`ring`): el círculo de fuera, separado de la imagen por `story-item.ring-gap`. Sin ver, de `story-item.unviewed.ring-width` en
   `story-item.unviewed.ring`; visto, de `story-item.viewed.ring-width` en `story-item.viewed.ring`. El círculo entero mide lo mismo en los dos.
3. **Imagen** (`image`): `data.image`, de `story-item.image-size`, recortada en un círculo (`story-item.radius`). Mientras carga, o si no
   llega, el círculo se queda en `story-item.image.bg`. Decorativa.
4. **Badge** (`badge`): opcional, con `data.badge`. Es un Badge `promotion` con sus propios tokens (`badge.promotion.*`), centrado sobre el
   borde inferior del anillo. Con Badge, la etiqueta baja la mitad del alto del Badge, para que no la tape.
5. **Etiqueta** (`label`): `data.label`, a `story-item.gap` del anillo, centrada y en dos líneas como mucho. Ocupa el ancho del anillo y,
   además, la mitad del hueco entre grupos a cada lado (`stories.gap`), para que una palabra como «Tendencias» quepa entera; en
   `story-item.<situación>.label.text`, con `story-item.font-size` y `story-item.font-weight`.

**Otros tokens del componente.** Tipografía: `story-item.font-family`, `story-item.line-height`. Foco: `story-item.<situación>.focus-ring`,
`story-item.focus-ring.width`, `story-item.focus-ring.offset`, `story-item.focus-ring.radius`. Movimiento: `story-item.transition-duration`, `story-item.transition-easing`.
Qué pinta cada uno lo dice su descripción en `story-item.tokens.json`.

## Estados

| Estado | Qué pasa |
|---|---|
| Sin ver | `state.viewed` en `false`: el anillo grueso, en el azul de acción (`story-item.unviewed.ring`), con 3:1 o más contra la pantalla en los dos temas. El nombre accesible termina en `accessibility.unviewedLabel`. |
| Visto | `state.viewed` en `true`: el anillo fino y gris (`story-item.viewed.ring`), con 3:1 o más. El nombre termina en `accessibility.viewedLabel`. Lo declara quien usa el componente cuando ya se vieron todas las historias del grupo. |
| Hover y pulsado | En todo el grupo. El anillo toma `story-item.<situación>.ring.hover` y `.active`, más oscuro; la etiqueta no cambia. |
| Foco de teclado | El anillo de foco `story-item.<situación>.focus-ring`, de `story-item.focus-ring.width`: un rectángulo de esquinas `story-item.focus-ring.radius` que rodea el anillo y la etiqueta, a `story-item.focus-ring.offset` de los dos. |

## Accesibilidad

- Rol `button`, con su posición en la bandeja («2 de 6»). El nombre accesible es `data.label`, el texto del Badge si lo hay y el estado:
  «Ofertas, Hot Sale, historias nuevas» o «Tendencias, historias vistas» (`accessibility.unviewedLabel` y `accessibility.viewedLabel`);
  `accessibility.label`, solo si el nombre tiene que ser otro.
- La imagen es decorativa y no se anuncia. El Badge no se anuncia aparte: su texto va en el nombre del grupo.
- Activar el grupo con foco (`activate`) es pulsarlo: Intro o Espacio con teclado, y doble toque con el lector de pantalla.
- Visto y sin ver no dependen solo del color: el anillo cambia de grosor y el nombre lo dice. Los contrastes, en la guía de Stories.
- Todo el grupo responde al puntero: el área es la de la columna, nunca menor que la mínima de cada plataforma.
- No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 08/12/2026 · Sale del `_Story` de producción (propiedades `ShowIcon`, `Text`, `ShowStroke` y `ShowText`). Es hijo de Stories y no se usa
  suelto, como el BottomNavItem en el BottomNav. En Figma, su máster lleva un punto delante (`.StoryItem`), como el `_Story` de producción.
- 08/12/2026 · **El anillo es sólido, no en degradado.** Producción lo pintaba con un degradado de 2 px. Los semánticos no tienen degradados, y
  un degradado cambia de contraste a lo largo del anillo, así que no se puede asegurar el 3:1 de WCAG 1.4.11 en todo él. Sin ver va en
  `action.secondary.border.*`, el color de los indicadores de la norma (el BottomNavItem, el Pagination y el Carousel): 4,24:1 o más.
- 08/12/2026 · **`ShowStroke` pasa a `state.viewed`.** Un grupo sin anillo no dice si quedan historias por ver: el anillo va siempre, grueso
  sin ver y fino visto (Instagram y WhatsApp distinguen igual). El círculo entero mide lo mismo en los dos, para que la fila no salte.
- 08/12/2026 · **La imagen no es un Avatar ni una Image.** El Avatar representa a una persona: «Para un logotipo, un producto o una imagen de
  contenido: eso es una imagen, no un Avatar» (`avatar.guia.md:44`). La Image tiene proporciones y radio fijos (`image.radius`) y no se
  recorta en un círculo. Es una parte del StoryItem, con su tamaño y su fondo de carga.
- 08/12/2026 · **La insignia es un Badge `promotion` con texto** (regla 31), no la estrella de producción (un círculo magenta con una estrella
  blanca, `ShowIcon`). Un Badge solo con icono es un «nunca» del Badge (`badge.guia.md:58`): una estrella no dice si el grupo es nuevo, una
  oferta o un favorito. `promotion` es el tono de las ofertas y las rebajas (`badge.guia.md:44`), que es lo que señalan estas historias, y
  su texto va en el nombre accesible.
- 08/12/2026 · **La etiqueta va siempre** (producción tenía `ShowText`): es el nombre del grupo y lo que lee el lector de pantalla. Pasa a
  dos líneas si no cabe, como en producción, y no se recorta.
- 08/12/2026 · **La imagen mide `spacing.56`, no 72 como en producción** (Avatar de 80 con imagen de 72). Es el espacio semántico más
  grande que hay hoy (regla 2: la mejor versión con los tokens actuales), y con el anillo el grupo mide 66, lo que deja ver cinco grupos
  en un teléfono de 390. Si Diseño quiere los 72 de producción, hace falta un semántico de tamaño nuevo: está en el informe.
- 08/12/2026 · **La imagen es decorativa.** El grupo se llama por su etiqueta; una imagen con texto alternativo lo leería dos veces.
- 08/12/2026 · Sin estado deshabilitado: un grupo que no se puede abrir no se enseña.
- 09/12/2026 · **El anillo de foco es un rectángulo redondeado, no un círculo ni un estadio.** Tiene que rodear también la etiqueta,
  que puede ir en dos líneas y es más ancha que el anillo: un estadio con el radio del círculo cortaba sus letras. Sus esquinas, en
  `story-item.focus-ring.radius` (`rounded.sm`, 8 px).
- 08/12/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
