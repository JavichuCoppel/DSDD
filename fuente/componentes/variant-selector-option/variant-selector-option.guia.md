# VariantSelectorOption

## Definición

> **Borrador.** Propuesta de /dsdd (23/11/2026) sobre el SizeChip y el ColorSelector de producción, que se toman como inventario de casos y no como modelo. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

La VariantSelectorOption es una opción de un VariantSelector: una variante del producto, con su nombre en una caja o con su color o
su imagen en una muestra, y su precio si cambia con ella. No se usa suelta: cuándo se usa lo dice la guía del VariantSelector, que es quien guarda la
opción elegida y avisa del cambio.

```ejemplo
selected price: M
```

## Variantes y jerarquías

La VariantSelectorOption no tiene variantes. Su forma la fija el grupo con `config.type`, la misma en todas sus opciones:

```ejemplo
unselected: 26
unselected price sale: 27
swatch-selected: Azul marino
swatch swatchImage: Nogal
```

| Tipo | Qué enseña |
|---|---|
| `text` | Una caja con `data.label` y, con `data.price`, un Price `sm` debajo: `regular`, o `sale` con `data.previousPrice`. |
| `swatch` | Un círculo con el color de `data.swatch` o, para un estampado o un acabado (madera, mármol), con la imagen de `data.swatchImage`, y su contorno. `data.label` no se ve: es su nombre accesible y lo que escribe la leyenda al elegirla. |

En los ejemplos pintados de esta guía, la primera palabra es la situación de la opción (sin elegir, elegida, con error o agotada, y
con `swatch-` delante si es una muestra), no una variante.

## Anatomía

```ejemplo
unselected price sale: 27
```

1. **Contenedor** (`container`): la opción entera, y toda ella se pulsa. Con `text`, una caja de `variant-selector-option.min-width` por `variant-selector-option.min-height` como mínimo, con el radio `variant-selector-option.radius`, el borde de `variant-selector-option.border-width` y el relleno `variant-selector-option.padding-horizontal`, que crece con un nombre largo y, con precio, con `variant-selector-option.padding-vertical`. Con `swatch`, un cuadrado de `variant-selector-option.swatch-target` con la muestra en el centro.
2. **Muestra de color** (`color-swatch`): solo con `swatch` y `data.swatch`, un círculo de `variant-selector-option.swatch-size` con el color y el contorno `variant-selector-option.swatch.border` de `variant-selector-option.swatch-border-width`. Elegida, con cursor, al pulsar o con error, la rodea un anillo de `variant-selector-option.swatch-ring-width` a `variant-selector-option.swatch-ring-offset`.
3. **Muestra con imagen** (`image-swatch`): solo con `swatch` y `data.swatchImage`, en el sitio de la muestra de color: el mismo círculo, el mismo contorno y el mismo anillo, con la imagen recortada para llenarlo sin deformarla. Mientras carga, o si no llega, el círculo se queda con `variant-selector-option.swatch.placeholder`.
4. **Nombre** (`label`): `data.label`, en `variant-selector-option.font-size`, `variant-selector-option.font-weight` y el color de su situación. Solo se ve con `text`.
5. **Precio** (`price`): con `data.price`, es un Price `sm`, `regular` o, con `data.previousPrice`, `sale`, centrado debajo del nombre a `variant-selector-option.text-gap`. Se pinta con los tokens del Price, no con unos propios.
6. **Agotada** (`sold-out-text`): con `state.soldOut` y si la opción lleva precio, «Agotada» en el lugar del precio, en `variant-selector-option.sold-out.text`, `variant-selector-option.sold-out-font-size` y el peso del nombre, `variant-selector-option.font-weight`.
7. **Tachado** (`sold-out-line`): con `state.soldOut`, una línea de esquina a esquina sobre la caja o sobre la muestra de color o de imagen, en `variant-selector-option.sold-out.text-line` sobre la caja y en `variant-selector-option.sold-out.line` sobre la muestra, de `variant-selector-option.sold-out-line-width`, con un borde `variant-selector-option.sold-out.halo` de `variant-selector-option.sold-out-halo-width` a cada lado. En la caja pasa por detrás del nombre y de «Agotada», que la interrumpen con un contorno del color del fondo. No recibe el foco: la opción agotada entera no lo recibe.

**Otros tokens del componente.** `variant-selector-option.border-width-selected`, `variant-selector-option.font-family`, `variant-selector-option.line-height`, `variant-selector-option.disabled-opacity`, `variant-selector-option.focus-ring-width` y `variant-selector-option.focus-ring-offset`. Qué pinta cada uno lo dice su descripción en `variant-selector-option.tokens.json`.

## Estados

```ejemplo
unselected price: Sin elegir
selected price: Elegida
invalid price: Con error
unselected hover price: Con el cursor
selected focus price: Con foco
sold-out price soldOut: Agotada
swatch-sold-out soldOut: Rojo
```

| Estado | Qué pasa |
|---|---|
| Sin elegir | `state.selected` en `false`. Caja: fondo `surface.raised` y borde `field.border.strong`. Muestra: sin anillo. |
| Elegida | `state.selected` en `true`. Caja: fondo `surface.selected` y borde `border.selected` de `variant-selector-option.border-width-selected`, más grueso hacia dentro para que el contenido no se mueva. Muestra, de color o de imagen: el anillo en `border.selected`. Lo pone el grupo con su `bindings.value`, que además escribe el nombre junto a la leyenda. |
| Agotada | `state.soldOut`: la variante está agotada o no existe en la combinación elegida en otro grupo. La opción se queda en su sitio con el fondo y el borde de deshabilitada, el nombre en `variant-selector-option.sold-out.text`, que se lee, el tachado y, si lleva precio, «Agotada» en su lugar. La muestra, de color o de imagen, se atenúa con `variant-selector-option.disabled-opacity`, y se sigue viendo. No se elige, no responde al cursor y no recibe el foco del teclado; el lector de pantalla la anuncia como «agotada». Gana a la elegida y al error. Con el grupo deshabilitado se apaga como las demás. |
| Error | `state.invalid`, que pone el grupo: el borde de la caja, o el anillo de la muestra, en `border.states.error.deep`. Con el cursor pasa a un rojo más vivo, y al pulsar, al tono del borde de mayor contraste. El texto de error es del grupo. |
| Deshabilitada | `state.disabled`: fondo, borde y nombre en gris, la muestra y el Price atenuados con `variant-selector-option.disabled-opacity`, sin interacciones, y el foco la salta. Gana al error. |
| Imagen sin cargar | Con `data.swatchImage`, mientras la imagen llega o si falla: el círculo con `variant-selector-option.swatch.placeholder` y su contorno. La opción funciona igual, porque la nombra `data.label`. |
| Hover y pulsado | En toda la opción. Cambian el borde de la caja o el anillo de la muestra (`border.states.hover` y `border.states.active`), no el fondo: el fondo de hover sería igual al de la elegida. |
| Foco de teclado | El anillo `variant-selector-option.<situación>.focus-ring` alrededor de la caja o del anillo de la muestra, a `variant-selector-option.focus-ring-offset`. |

## Accesibilidad

- Rol `radio`, dentro del `radiogroup` del VariantSelector. El nombre accesible es `data.label`, también en una muestra de color o de imagen: «Azul marino», «Nogal», nunca un código.
- Se anuncia su nombre, su precio si lo lleva («M, 899 pesos»; en oferta, como lo dice el Price: «antes 1,099 pesos, ahora 899 pesos»), «agotada» si lo está, si está elegida y su posición en el grupo.
- Una opción agotada no recibe el foco del teclado, como un radio deshabilitado, y sí la encuentra el lector de pantalla al recorrer la página: así se sabe que la variante existe y que no hay.
- La muestra, de color o de imagen, y el tachado no se anuncian: el nombre y «agotada» ya lo dicen. La imagen no lleva texto alternativo propio: con él, el nombre se oiría dos veces.
- Área: toda la opción se pulsa, con el área de su plataforma, y la de una vecina no la pisa (ver el documento de cada plataforma).
- Contraste medido con la fórmula de WCAG 2.2 sobre la fuente v6.21.1, en Coppel Light y Coppel Dark (`sondas/contraste.py` y `sondas/tachado-imagen.py` de la propuesta):
  - El borde sin elegir (`field.border.strong`) y el contorno de la muestra dan 3,22:1 o más en Light y 4,04:1 o más en Dark sobre las tres superficies.
  - El anillo de la elegida se mide contra la superficie, no contra el color o la imagen: 4,24:1 o más en Light y 4,31:1 o más en Dark.
  - El Price dentro de la opción da 5,08:1 o más sobre los fondos de la opción sin elegir y elegida, en los dos temas.
  - El tachado, con su borde, da 4,22:1 o más en Light y 3,69:1 o más en Dark sobre cualquier muestra atenuada, de color o de imagen. Con una imagen clara (mármol blanco) y una oscura (mármol negro) da 16,23:1 y 4,95:1 en Light, y 5,67:1 y 12,10:1 en Dark.
  - Una opción agotada o deshabilitada está exenta de los mínimos de contraste (WCAG 1.4.3 y 1.4.11), y aun así el nombre, «Agotada» y el tachado de la caja dan 5,35:1 en Light y 4,32:1 en Dark sobre su fondo.
- No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 23/11/2026 · **Una agotada se ve tachada y no se elige** (responsable del DSDD, 22/11/2026). **El tachado va de esquina a esquina sobre toda la opción**, como en producción, y no en horizontal sobre el nombre: el tachado horizontal es el del precio de antes del Price (`price.guia.md:89`), que dice otra cosa, y los dos pueden estar a la vez en la misma pantalla.
- 23/11/2026 · **La agotada no depende solo del tachado**: va además con los colores de deshabilitada y, si lleva precio, con «Agotada» en su lugar, y se anuncia como «agotada». Sin precio no hay hueco para la palabra sin cambiar el alto de la opción, y el grupo tiene que medir lo mismo en todas.
- 23/11/2026 · **«Agotada» es el estado de una opción, no un Badge.** El Badge dice el estado del producto entero en la ficha («Producto agotado», `badge.guia.md:21`); aquí dice que no hay una talla o un color, y va dentro de la opción, en el lugar del precio. Un Badge dentro de una opción que se pulsa sería una pieza más que se ve como etiqueta.
- 23/11/2026 · **Una agotada no recibe el foco del teclado**, como el radio deshabilitado del patrón de WAI-ARIA y como el Radio y la SelectionCardOption de esta fuente. El lector de pantalla la encuentra al recorrer la página, que es lo que pedía que se supiera.
- 23/11/2026 · **Una agotada con precio no enseña el precio**: el de una variante que no se compra no ayuda a decidir, y con el precio de antes tachado y el tachado de agotada habría dos tachados en la misma caja.
- 23/11/2026 · **El precio es un Price `sm`**, la talla de «una talla» de su guía (`price.guia.md:37` y `price.guia.md:76`), `regular` o `sale`. Con la oferta, `sale` enseña el precio de antes tachado, que es lo que la hace una oferta: el rojo solo, como en producción, no dice que haya rebaja (WCAG 1.4.1). La opción no lleva el porcentaje de descuento (`data.discountPercent` del Price): no cabe en una caja pequeña y lo dice el precio de la ficha. Por la regla 31 de /dsdd, la parte es una instancia del Price y no tiene tokens propios; el contraste de los tokens del Price sobre los fondos de la opción está medido arriba.
- 23/11/2026 · **Una muestra no lleva precio.** En producción ninguna lo llevaba, y una muestra de color no tiene sitio para una cifra. Si el precio cambia con el color, el Price de la ficha va en `range` hasta que se elige.
- 23/11/2026 · **El color de la muestra es un dato del catálogo** (`data.swatch`), como `data.swatch` del Tag (`tag.guia.md:134`): cada producto trae el suyo. El contorno, `field.border.strong`, separa una muestra blanca de una superficie blanca; `border.default`, el del Tag, da 2,62:1 sobre `surface.background.subtle` en Light y no llega a 3:1.
- 23/11/2026 · **La muestra elegida lleva un anillo separado de ella**, no un borde pegado: el hueco tiene el color de la superficie, así que el anillo se mide contra la superficie (4,24:1 o más en Light y 4,31:1 o más en Dark) y no contra el color de la muestra, que puede ser azul como `border.selected`.
- 23/11/2026 · **El tachado es una línea en `text.body.default` con un borde en `surface.background.subtle`** (`variant-selector-option.sold-out.line` y `variant-selector-option.sold-out.halo`). Una muestra puede ser de cualquier color o imagen, así que se midió el peor caso de cualquier tono atenuado: la línea o su borde dan 4,22:1 o más en Light y 3,69:1 o más en Dark. La primera pareja (`text.body.secondary` con `surface.raised`) se quedaba en 3,00:1 y 2,59:1 en el peor caso.
- 23/11/2026 · **Una variante que no existe en la combinación elegida es `state.soldOut`, como una agotada** (responsable del DSDD, 23/11/2026): se ve tachada, no se elige y la lista no cambia al elegir en otro grupo. Para quien compra, las dos se ven y se comportan igual.
- 23/11/2026 · **Muestra con imagen para estampados y acabados** (responsable del DSDD, 23/11/2026: madera, mármol). **Es una propiedad de `swatch`, `data.swatchImage`, y no un tercer tipo**: tiene la misma forma, el mismo tamaño, el mismo anillo, el mismo tachado, el mismo teclado y la misma API, y solo cambia el relleno. Es lo que decidió el Tag para su muestra con imagen (`tag.guia.md:141` y `tag.guia.md:142`), y así el mismo componente sirve para el color y para el acabado de un mueble.
- 23/11/2026 · **La muestra con imagen es una pieza de la opción, no un Image** (regla 31 de /dsdd). El Image es un marco de proporción fija (`1-1`, `3-2`, `2-1`) con esquinas `image.radius` y un icono de respaldo cuando la imagen no llega (`image.guia.md:63` a `image.guia.md:65`); su guía manda la foto en un círculo al Avatar. Aquí hace falta un círculo del tamaño de un icono, siempre decorativo, y un icono de respaldo del tamaño de `variant-selector-option.swatch-size` no se entendería: si la imagen no llega, el círculo se queda con su relleno de espera y la opción sigue funcionando porque la nombra `data.label`. La imagen se recorta para llenar el círculo, como `config.fit` en `cover` del Image.
- 23/11/2026 · **El nombre de un estampado o un acabado se dice como el de un color**: `data.label` es el nombre accesible de la muestra y lo que escribe la leyenda al elegirla («Acabado: Nogal»). La imagen no se anuncia.
- 23/11/2026 · **El anillo y el tachado no cambian con la imagen**: el anillo va separado de la muestra y se mide contra la superficie, y el tachado lleva su borde, así que se ven igual sobre una imagen clara que sobre una oscura (medido arriba).
- 23/11/2026 · **El nombre no cambia de peso al elegir**: va siempre en `font-weight.label`, como el título de la SelectionCardOption. En producción la elegida cambiaba solo el relleno.
- 23/11/2026 · **Cada opción mide al menos lo que su área táctil**: la caja de texto, `variant-selector-option.min-width` por `variant-selector-option.min-height`; la muestra, en un área de `variant-selector-option.swatch-target`. Así el área no sale de la opción ni entra en la vecina, como la opción del RadioGroup.
- 23/11/2026 · **Los grupos `unselected`, `selected` y `unselected-invalid` repiten los valores de los de la SelectionCardOption** (13 de 13 tokens cada uno, según `dsdd-composicion-fuente.mjs`), y es a propósito: es el mismo modelo de selección, el de la SelectionCard. No es composición (regla 31 de /dsdd): la SelectionCardOption es un hijo con `partOf`, que no se usa suelto, y una caja de talla no es una tarjeta, porque no lleva indicador ni descripción. Si cambia el modelo de selección de la SelectionCard, se cambia aquí también.
- 23/11/2026 · Todas estas decisiones son propuesta de /dsdd, con su regla 2. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 15/12/2026 · **El nombre de la agotada se lee** (CDS-T76). Iba en el gris de deshabilitado, 1,58:1 en Coppel Light y 1,66:1 en Dark, y no se sabía qué talla faltaba. Pasa a `variant-selector-option.sold-out.text`: 5,35:1 y 4,32:1.
- 15/12/2026 · **El tachado, gris en la caja y oscuro en la muestra** (CDS-T76; decisión del responsable del DSDD, 15/12/2026). En la caja, del mismo gris que el nombre y por detrás de él, para no taparlo (`sold-out.text-line`): una talla de dos cifras queda justo en el centro, donde cruza la línea. Sobre una muestra de color ese gris bajaría a 2,64:1 en el peor color de Coppel Light, así que la muestra sigue con `sold-out.line`, 4,22:1 o más.
- 15/12/2026 · **En un grupo deshabilitado, la agotada también se apaga** (CDS-T76): nombre, «Agotada» y tachado en `unselected.text.disabled`. Era lo único que destacaba en un grupo que no responde.
- 15/12/2026 · **Con error, el cursor y el pulsado también se ven** (CDS-T76), como en la SelectionCardOption: `icon.states.error.strong` y `border.contrast`, en el borde de la caja y en el anillo de la muestra. La elegida no cambia de fondo con error porque el error de este grupo es no haber elegido: al elegir, desaparece.
