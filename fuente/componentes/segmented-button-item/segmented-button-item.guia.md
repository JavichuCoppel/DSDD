# SegmentedButtonItem

## Definición

> **Borrador.** Propuesta de /dsdd (13/12/2026, CDS-T126), con el SegmentedButton. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El SegmentedButtonItem es un segmento del SegmentedButton: ofrece una de sus opciones, con su etiqueta, su etiqueta y un texto de
detalle, solo su icono o solo una imagen; delante de la etiqueta puede llevar un icono. **Nunca se usa suelto.** Quien sabe qué opción está elegida es el SegmentedButton: el segmento solo dice si es el
elegido (`state.selected`) y si se puede elegir (`state.disabled`).

En Figma, su máster se llama `.SegmentedButtonItem` y no aparece en el panel de recursos: se edita desde la instancia del SegmentedButton.

Es **parte del SegmentedButton** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía del SegmentedButton. Su
contrato es la API de cada segmento, y se lee en la spec y en la ficha del SegmentedButton. Es el mismo segmento en las tres plataformas.

## Variantes y jerarquías

El SegmentedButtonItem no tiene variantes propias: las pone el SegmentedButton. Su `config.type` dice si el segmento enseña la etiqueta
(`data.label`), la etiqueta y el detalle (`data.detail`), solo el icono (`data.icon`) o solo una imagen (`data.image`), y su `config.emphasized`, si el elegido va relleno del
color de marca. Con la etiqueta, el segmento puede llevar delante un icono (`data.icon`), si lo llevan todos. El segmento solo dice si es el elegido (`state.selected`) y si está deshabilitado (`state.disabled`).

## Anatomía

1. **Contenedor** (`container`): el segmento entero, del alto del carril del SegmentedButton menos su relleno y su borde, con `segmented-button.padding-horizontal` a cada lado y las esquinas de `segmented-button-item.radius`. Elegido, es una caja con fondo `segmented-button-item.selected.bg` y borde de `segmented-button-item.border-width` en `segmented-button-item.selected.border`, o rellena de `segmented-button-item.emphasized.bg` con el énfasis primario. Sin elegir, el fondo y el borde son transparentes (`segmented-button-item.unselected.*`) y se sombrea con el cursor y al pulsar. Se pulsa en cualquier punto.
2. **Icono** (`icon`): `data.icon`, de la librería del DSDD, en `segmented-button-item.<situación>.icon`. Con `config.type` `icon`, solo y sin texto visible, de `segmented-button.icon-size`. Con `config.type` `text` o `detail`, delante de la etiqueta y centrado en su alto, de `segmented-button.leading.icon-size` y separado de ella `segmented-button.leading.gap`; es decorativo.
3. **Imagen** (`image`): `data.image`, sola y en lugar del icono y la etiqueta, con `config.type` `image`: un logotipo de `[DSDD] Icons, Spots & Assets` › Logos, en cualquiera de sus versiones, u otra imagen, centrada, de `segmented-button.image.height` de alto y el ancho de sus proporciones, como mucho el del segmento sin su relleno; si es más ancha, se reduce entera. No se tiñe: en Coppel Dark y sobre el relleno de marca, su versión para fondo oscuro (`data.imageOnDark`). `data.label` no se ve y es el nombre accesible.
4. **Etiqueta** (`label`): `data.label`, en `segmented-button-item.<situación>.text`, con la letra del SegmentedButton y el mismo peso elegida o no. Si no cabe en una línea, se parte en dos entre palabras, centrada, y el segmento crece `segmented-button.padding-vertical` arriba y abajo; nunca se recorta. Con `config.type` `icon` o `image` no se ve y es el nombre accesible del segmento.
5. **Detalle** (`detail`): `data.detail`, debajo de la etiqueta, con `segmented-button.detail.font-size` y `segmented-button.detail.font-weight`, en el mismo color que la etiqueta. Solo con `config.type` `detail`. Con un icono delante, centrado debajo de la etiqueta. Si no cabe en una línea, salta a la siguiente como la etiqueta, solo entre palabras y nunca dentro de una.

**Otros tokens del componente.** Foco: `segmented-button-item.<situación>.focus-ring`, `segmented-button-item.focus-ring.width` y `segmented-button-item.focus-ring.offset`. Imagen deshabilitada: `segmented-button-item.image.disabled-opacity`. Qué pinta cada uno lo dice su descripción en `segmented-button-item.tokens.json`; las medidas, en `segmented-button.tokens.json`.

## Estados

| Estado | Qué pasa |
|---|---|
| Sin elegir | `state.selected` en `false`: sin caja, sobre el carril, con la etiqueta, el detalle y el icono en `text.body.secondary`. La imagen, con sus colores, en esta y en todas las situaciones. |
| Elegido | `state.selected` en `true`: una caja de `surface.raised` con borde de `field.border.strong`, con la etiqueta y el detalle en `text.body.default` y el icono en `icon.default`. Lo pone el SegmentedButton con su `bindings.value`. |
| Elegido con énfasis primario | `config.emphasized` del SegmentedButton: la caja rellena de `action.secondary.border.*`, con la etiqueta y el detalle en `text.body.inverse` y el icono en `icon.inverse`. Con `config.type` `image` no hay énfasis: la imagen no llega a 3:1 sobre el relleno de Coppel Dark (guía del SegmentedButton). |
| Hover y pulsado | En todo el segmento: el sin elegir se sombrea (`segmented-button-item.unselected.bg.hover` y `.active`) y su texto pasa a `text.body.default`; el borde del elegido se oscurece en Coppel Light y se aclara en Coppel Dark (`field.border.hover`), y el relleno de marca, igual. |
| Foco de teclado | El anillo `segmented-button-item.<situación>.focus-ring`, de `segmented-button-item.focus-ring.width`, por fuera del segmento y separado `segmented-button-item.focus-ring.offset`: cae en el aire del carril y en el relleno lateral del vecino, sin tapar su contenido. Por dentro no se vería sobre el relleno de marca, que es del mismo azul. |
| Deshabilitado | `state.disabled`: la etiqueta, el detalle y el icono en `text.disabled`, y la imagen a `segmented-button-item.image.disabled-opacity`, sin sombreado, y el foco lo salta. Gana al cursor y al pulsado. Nunca el segmento elegido (la restricción del contrato). |

## Accesibilidad

- Rol `radio`, con `aria-checked` en el elegido, dentro del `radiogroup` del SegmentedButton. El nombre accesible es `data.label`, también cuando el segmento solo enseña su icono o su imagen; el detalle se anuncia detrás.
- El icono de delante de la etiqueta es decorativo (`aria-hidden`): no se anuncia, porque la etiqueta se ve y ya es el nombre.
- La imagen sola no tiene nombre propio: el segmento se anuncia por `data.label`, una vez. Con un logotipo, su versión para fondo oscuro es obligatoria, para que se vea en Coppel Dark, donde va en todos los segmentos.
- Elegir el segmento con foco (`select`) es Espacio, cuando no lo eligieron ya las flechas del SegmentedButton.
- `accessibility.hint` dice por qué un segmento deshabilitado no se puede elegir, si la pantalla no lo dice junto a él.
- El elegido no depende del color: lo marca el borde de su caja, o el relleno de marca. Los contrastes, en la guía del SegmentedButton.
- El área que se pulsa es el segmento entero, y en las apps crece en vertical hasta la mínima de la plataforma, sin pisar a los vecinos.
- No se ha probado con lector de pantalla: esta guía no lo certifica.

## Decisiones

- 13/12/2026 · **Un hijo con contrato propio (`partOf`)**, como el radio del RadioGroup y el Tab del Tabs: cada segmento tiene su valor, su etiqueta, su detalle o su icono y su deshabilitado, y en código es una pieza propia (`SegmentGroup.Item` en Chakra UI v3, un segmento seleccionable en Compose y en SwiftUI). Sin contrato, esas propiedades no tendrían sitio en la norma: `data` no admite listas.
- 13/12/2026 · **No es un Button ni un IconButton**, ni los compone (regla 31 de /dsdd): rol `radio`, sin variantes de jerarquía, y se pinta con sus tokens. Lo que se parece a otros componentes es el relleno de selección de /dsdd con su tinta inversa, que el énfasis primario comparte con el indicador del BottomNavItem porque es el mismo rol.
- 13/12/2026 · **La etiqueta, el detalle o el icono, según el `config.type` del SegmentedButton**, ~~nunca el icono con texto: la guía del SegmentedButton lo explica.~~ Sustituida el 14/12/2026 en su segunda mitad por la siguiente: el icono puede ir también delante de la etiqueta. Con icono, `data.label` sigue siendo obligatorio porque es el nombre accesible (Primer, React Aria).
- 13/12/2026 · **El detalle, en el color de la etiqueta y más pequeño**: la jerarquía la da el tamaño, como en Lyft, y el detalle se lee igual de bien que la etiqueta en las tres situaciones.
- 13/12/2026 · **Deshabilitado, sí, y nunca el elegido.** La restricción lo comprueba: un segmento elegido y deshabilitado no deja ver qué opción se aplica.
- 13/12/2026 · **El sin elegir, con el texto en `text.body.secondary`**, apagado, como en Lyft: la caja con borde ya distingue al elegido y el apagado separa las dos situaciones a primera vista; con el cursor pasa a `text.body.default` para decir que se puede pulsar.
- 14/12/2026 · **Un icono ~~o un logotipo~~ delante de la etiqueta** (lo pidió el equipo el 14/12/2026). `data.icon` deja de ser solo de `config.type` `icon`: con `text` o `detail` va delante de la etiqueta, centrado en su alto, más pequeño (`segmented-button.leading.icon-size`). ~~`data.logo` es nuevo, del tipo `icon` de la norma porque es un recurso de la librería de Icons, Spots & Assets, y va en el mismo sitio. Los dos son excluyentes, y lo comprueba la restricción del contrato: en el mismo sitio no caben dos.~~ (El logotipo, sustituido el 14/12/2026 por «Solo la imagen», más abajo.) Por qué cada medida y el límite de dos segmentos, en la guía del SegmentedButton.
- 14/12/2026 · **La etiqueta, en dos líneas si no cabe en una** (responsable del DSDD, 14/12/2026: «Si una palabra no cabe valoremos el salto de línea para poner 2 palabras»). Se parte entre palabras y nunca dentro de una, centrada, y nunca se recorta; ~~el detalle sigue en una línea debajo~~ el detalle también salta de línea, solo entre palabras (14/12/2026). El segmento crece y todos los del grupo se igualan al más alto: lo decide el SegmentedButton, y las medidas están en su guía.
- 14/12/2026 · ~~**El logotipo no cambia con la situación del segmento**: conserva sus colores de marca y solo pasa a su versión para fondo oscuro sobre el relleno de marca y en Coppel Dark, como el logo del TopBar; deshabilitado, baja de opacidad (`opacity.disabled`), como la muestra del Tag. Teñirlo con el color del texto lo dejaría de reconocer como la marca, que es para lo que se pone.~~ Sustituida el 14/12/2026 por «Solo la imagen», más abajo: la imagen tampoco cambia con la situación.
- 14/12/2026 · **Solo la imagen** (responsable del DSDD, 14/12/2026: «tiene que haber otra variante que sea únicamente el contenido»). `data.image` sustituye a `data.logo`, que se retira con su parte `logo`: la imagen va sola, en lugar del icono y la etiqueta, con `config.type` `image` del SegmentedButton. Es de tipo `string`, como `data.src` del Image y del Avatar, porque vale cualquier imagen y no solo la librería, y su parte es un `indicator`, como la imagen del Avatar. `data.imageOnDark` es la versión para fondo oscuro, aparte y opcional en el contrato (una foto no la necesita), obligatoria con un logotipo por `rules`. Las restricciones comprueban que con imagen no hay icono ni detalle, y que no hay versión oscura sin imagen. No cambia con la situación del segmento, como el logotipo de antes: conserva sus colores, cambia de versión en lo oscuro y deshabilitada baja de opacidad (`opacity.disabled`). Las medidas y el límite de segmentos, en la guía del SegmentedButton.
