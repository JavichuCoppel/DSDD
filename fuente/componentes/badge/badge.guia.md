# Badge

## Definición

> **Borrador.** Propuesta de /dsdd sobre el Badges (Ribbon) de Web y los Ribbons de Android e iOS de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Badge señala un estado o un atributo de lo que acompaña: un producto nuevo, en oferta o sin existencias, una dirección favorita.
Es una etiqueta corta que se lee junto a lo que describe y no se pulsa: con un fondo suave del tono y esquinas pequeñas o, sin caja
(`config.appearance` `plain`), con el icono del tono delante del texto.

```ejemplo
promotion: Oferta
```

Si se pulsa, se marca o se quita, es un Tag. Si es un aviso de la pantalla que pide atención o una acción, es un Alert; el estado de una fila de un listado, aunque pida una acción, sigue siendo un Badge. El número de avisos o de
elementos nuevos sobre un icono (el «Badge» de las apps de producción) es otro componente, el contador, y no está en esta propuesta.

## Casos de uso

- **Tarjeta de producto** (ProductCard), en el listado, en la ficha y debajo del carrito: «Nuevo», «Oferta», «Descuento», «Rebaja», «Exclusivo en línea», «No disponible en línea».
- **Disponibilidad** en la ficha de producto: «Disponible», «Limitado», «Producto agotado».
- **Atributos de un dato** en la compra, como «Domicilio favorito» en la dirección de entrega, con su icono.
- **Etiquetas de origen**, como «Producto internacional» o «Vendido por Coppel»: son Badges neutros con icono.
- **Atributos en una línea de datos**, sin caja (`config.appearance` `plain`): el vendedor («Vendido por Coppel»), cómo se compra («Compra en tienda», «Compra en línea») o la entrega («Llega el 20 de noviembre»), en la tarjeta de producto o en el resumen de un pedido. Es el VendorTag de Web y los Ribbons «borderless» de las apps de producción.

Lo que documenta producción para la tarjeta de producto, PENDIENTE de confirmar con negocio (preguntas abiertas del contrato), y que es
regla de la ProductCard, no del Badge:

- Como máximo dos Badges en escritorio y uno en móvil.
- «No disponible en línea» va sola: no se combina con ninguna otra.
- Para las demás, como máximo una por grupo. Grupo 1, a la izquierda, por este orden de prioridad: Nuevo, Oferta, Descuento y Rebaja. Grupo 2, a la derecha: Exclusivo en línea, +tallas, Dinero electrónico y Mix & Match.
- El lector de pantalla lee el Badge antes que el nombre del producto: «Exclusivo en línea, Pantalla LED…».

## Cuándo usarlo

```ejemplo
info: Nuevo
neutral icon: Domicilio favorito
neutral plain icon: Vendido por Coppel
```

- Para señalar un estado o un atributo de lo que acompaña: un producto, un pedido, una dirección.
- Junto a lo que describe, para que se lea con ello.
- El tono por lo que dice: `promotion` para ofertas y rebajas, `warning` para lo que impide comprar en línea, `neutral` para un atributo.
- Un texto que se entiende solo; el icono, si lo hay, lo acompaña.
- `config.appearance` `plain` para un atributo que va en una línea de datos, junto a otro texto, como el vendedor o la fecha de entrega, siempre con su icono.
- En un listado, el estado que pide una acción va con caja (`config.appearance` `subtle`) y los demás sin caja (`plain`), todos con su icono: así destaca solo lo que hay que atender.

## Cuándo no usarlo

```ejemplo
error: Error
```

- Para algo que se pulsa, se marca o se quita: eso es un Tag o un Button.
- Para un aviso de la pantalla que pide atención o una acción: eso es un Alert. El estado de una fila que pide una acción es un Badge con caja.
- Para contar avisos o elementos nuevos sobre un icono: eso es otro componente, el contador.
- Solo con icono, sin texto.
- `config.appearance` `plain` sin icono, o con `promotion`.
- Con un contorno alrededor: parecería un Tag sin marcar, que se pulsa.
- El color como única señal: el texto dice lo mismo que el tono.
- Más de una línea de texto.

## Variantes y jerarquías

```ejemplo
neutral icon: Neutro
info icon: Información
success icon: Éxito
warning icon: Advertencia
error icon: Error
promotion icon: Promoción
```

Las variantes son tonos (`config.variant`): ninguna tiene más jerarquía que otra. El tono lo elige lo que dice el texto. Aparte del
tono, `config.appearance` elige si el Badge lleva caja.

| Variante | Qué dice | Casos de producción |
|---|---|---|
| `neutral` | Un atributo, sin valoración. | Exclusivo en línea, +tallas, Dinero electrónico, Mix & Match, Limitado, Domicilio favorito |
| `info` | Una novedad o un dato que conviene saber. | Nuevo |
| `success` | Algo a favor. | Disponible |
| `warning` | Algo que limita la compra. | No disponible en línea, Producto agotado |
| `error` | Algo que no se permite o salió mal. | El tipo «Alert» del Ribbon («una acción no permitida») |
| `promotion` | Un precio rebajado. | Oferta, Oferta especial, Descuento, Rebaja |

```ejemplo
neutral plain icon: Vendido por Coppel
info plain icon: Llega el 20 de noviembre
success plain icon: Disponible
warning plain icon: No disponible en línea
error plain icon: Pago rechazado
```

| Apariencia | Cómo se ve | Cuándo |
|---|---|---|
| `subtle` | Fondo suave del tono y esquinas pequeñas. Por defecto. | Para señalar lo que acompaña: en la tarjeta de producto, junto al título o sobre la foto. |
| `plain` | Sin caja: el icono del tono y el texto del cuerpo, alineados con el texto de al lado. El icono es obligatorio y `promotion` no se usa. | Para un atributo dentro de una línea de datos, como el vendedor o la entrega, donde una caja más competiría con el precio y con las acciones. |

## Anatomía

```ejemplo
neutral icon: Etiqueta
```

1. **Contenedor** (`container`): la superficie, con `badge.<variante>.bg` y `badge.radius`. Abraza su contenido, con `badge.padding-horizontal` a los lados y `badge.padding-vertical` arriba y abajo. Sin caja (`config.appearance` `plain`) no pinta fondo, y a los lados lleva `badge.plain.padding-horizontal`: el icono se alinea con el texto de al lado.
2. **Icono** (`leading-icon`): opcional con caja, con `data.icon`, y obligatorio sin ella. Mide `badge.icon-size` y va del color del tono, `badge.<variante>.icon`; sin caja, `badge.plain.<variante>.icon`, el mismo color.
3. **Etiqueta** (`label`): `data.label`, en una línea, en `badge.<variante>.text`; sin caja, en `badge.plain.<variante>.text`, el texto del cuerpo.

El icono y la etiqueta se separan `badge.gap`.

**Otros tokens del componente.** Tipografía: `badge.font-size`, `badge.font-family`, `badge.font-weight`, `badge.line-height`. Qué pinta cada uno lo dice su descripción en `badge.tokens.json`.

## Estados

El Badge no tiene estados: no se pulsa ni cambia con la persona. Cambia de tono cuando cambia lo que dice, y eso lo decide quien lo usa
con `config.variant`.

| Estado | Qué pasa |
|---|---|
| Reposo | El único. No responde al cursor, al toque ni al teclado, y no recibe el foco. |

## Accesibilidad

- Rol `text`: se lee como texto, nunca como botón. Va en el orden de lectura junto a lo que describe, y lo nombra: en la tarjeta de producto, antes del nombre.
- El nombre accesible es la etiqueta. `accessibility.label` solo si la etiqueta sola no se entiende fuera de su sitio («Producto en oferta»).
- El icono es decorativo: el texto ya lo dice.
- El tono no depende solo del color: el texto dice lo mismo. En un listado con varios estados, cada tono lleva su icono (`data.icon`), para que la prioridad se distinga también por la forma.
- No anuncia cambios por sí solo: si el estado cambia mientras se mira la pantalla y hay que avisar, eso es un Alert.
- Contraste, medido con la fórmula de WCAG 2.2: la etiqueta sobre su fondo da al menos 4,71:1 en Coppel Light (`success`) y 4,88:1 en Coppel Dark (`promotion`, el mismo en los dos temas); el icono, del mismo color, también. El fondo `neutral` frente a `surface.raised` da 1,28:1: el Badge no es un control y no lo necesita, porque lo que informa es el texto.
- Sin caja, medido sobre `surface.raised` y `surface.background.default`: la etiqueta, en `text.body.default`, da al menos 12,98:1 en Coppel Light y 10,58:1 en Coppel Dark; el icono del tono, al menos 4,00:1 en Light (`success` sobre `surface.background.default`) y 7,74:1 en Dark (`error` sobre `surface.raised`). El texto del tono no se usa sin caja porque `success` y `warning` se quedan en 4,00:1 y 4,01:1 sobre `surface.background.default` en Light.
- La etiqueta va en peso 600, `font-weight.label`: a 12 px, el 400 de producción pinta menos con la familia del DSDD. No se ha medido la tinta: queda en el informe.
- Comprobado con `validar.mjs` (la etiqueta y el icono sobre el fondo de cada tono, en los dos temas). No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 14/11/2026 · Sale de la página «Badges (Ribbon)» de Web (v1.0.0 y v2.0.0, con su demo y sus capturas), de los Ribbons de Android e iOS y de las reglas de la tarjeta de producto de Android, que se toman como inventario de casos y no como referencia de calidad. Se pidió construir la mejor versión con los tokens actuales.
- 14/11/2026 · Se llama Badge en las tres plataformas: es el de Chakra UI y el de Spectrum para una etiqueta de estado que no se pulsa. «Ribbon» no es otro componente: es el nombre que las apps dan a este mismo Badge, y Web ya lo decía («la variante equivalente al componente Ribbon de app»). El «Badge» de las apps de producción, en cambio, es otra cosa: el punto o el número sobre un icono, el Badge de Material. Ese queda fuera, como componente aparte.
- 14/11/2026 · El Tag v1.0.0 de Web (Info, Success, Warning y Error, que no se pulsaban) es este componente: sus casos están aquí.
- 14/11/2026 · Un solo aspecto: fondo suave del tono, sin borde. Producción tenía tres (Outline con borde, Borderless sin fondo y Flat con fondo), y la misma etiqueta de producto salía con borde en las apps y con fondo en Web. El fondo agrupa el texto con su tono sin competir con los controles, que son los que llevan contorno; el texto suelto de Borderless es un Text, no un Badge.
- 14/11/2026 · Las variantes son tonos, con los nombres del Alert, más `neutral` y `promotion`. El «Info» de producción era gris y pasa a `neutral`; `info` es el tono de información del sistema, y lo toma «Nuevo». El «Default» azul marino también pasa a `neutral`.
- 14/11/2026 · `promotion` es una variante aparte aunque se pintaba como `error`: una oferta no es un error, y el día que existiera un rol de promoción solo cambiarían sus tokens, no el contrato ni las pantallas.
- 15/11/2026 · **Promoción en rojo relleno** (decisión del responsable del DSDD): `surface.promotion.default` (`color.red.600`) con texto e icono blancos (`text.promotion.default` e `icon.promotion.default`), 4,88:1 en los dos temas. Mantiene el rojo que el comercio asocia a una rebaja y deja de confundirse con `error`, que es fondo suave y texto rojo: «Oferta» y «No permitido» ya no se ven iguales. Se compararon el amarillo de marca (12,57:1), el morado (9,04:1) y el magenta (6,10:1).
- 14/11/2026 · El texto de cada tono es su `deep` sobre su `subtle`: el color de texto de producción para «No disponible en línea» se corrigió en la v2.0.0 por contraste, y con estos semánticos llega a 4,82:1 en Light.
- 14/11/2026 · Esquinas pequeñas, `rounded.xs`. Producción mezclaba 4 y 8. El Tag, que se pulsa, es una píldora: la forma ya separa lo que se pulsa de lo que no.
- 14/11/2026 · Un solo tamaño, con la etiqueta en `font-size.label.sm`, el de producción, y peso 600 en lugar del Regular.
- 14/11/2026 · El icono es opcional y no tiene interruptor propio: está si hay `data.icon`. El «Show icon» de producción encendía un icono de ejemplo («block»).
- 14/11/2026 · «Tipo de Cobertura», en amarillo de marca en Web, sale como `neutral` mientras negocio no diga que necesita el amarillo: no hay un rol semántico de superficie amarilla.
- 14/11/2026 · Las reglas de combinación de la tarjeta de producto (cuántos, cuáles juntos y en qué orden) son de la ProductCard: se documentan en Casos de uso y quedan en las preguntas abiertas.
- 15/11/2026 · **El Badge admite un estilo sin caja** (decisión del responsable del DSDD, CDS-T25), `config.appearance` `plain`: el icono y el texto, sin fondo. Es como producción usa los Ribbons «borderless» de las apps y el VendorTag de Web («Versión del componente sin fondo como se usa actualmente en app»). Sustituye a la decisión del 14/11/2026 de un solo aspecto, que descartaba Borderless como texto suelto: lo que lo distingue de un Text es el icono del tono, y por eso sin caja es obligatorio.
- 15/11/2026 · **No hay estilo «con borde»** (decisión del responsable del DSDD): una píldora con contorno se ve como un Tag sin marcar, y el Tag se pulsa y el Badge no. La forma ya separa lo que se pulsa de lo que no; un contorno lo borraría.
- 15/11/2026 · Sin caja, la etiqueta va en el texto del cuerpo (`text.body.default`) y el tono, en el icono, como el status light de Spectrum y como el VendorTag de producción, que pintaba el texto en azul marino. El texto de cada tono, el `deep` que se usa con caja, no llega a 4,5:1 sobre `surface.background.default` en Coppel Light con `success` (4,00:1) ni con `warning` (4,01:1), y ningún semántico verde o naranja llega. Mezclar texto de color en unos tonos y neutro en otros haría que dos Badges sin caja juntos no se leyeran como el mismo componente.
- 15/11/2026 · Sin caja no hay `promotion`: su texto e icono son blancos (1,00:1 sobre `surface.raised` en Light), y en rojo se confundiría con `error`, justo lo que deshizo la decisión de promoción en rojo relleno. Lo dice una restricción del contrato.
- 15/11/2026 · Se llama `appearance`, con `subtle` y `plain`. `variant` ya es el tono. `appearance` es el nombre de Fluent para el Badge y de Atlassian para el Lozenge; `subtle` y `plain` son dos de las variantes del Badge de Chakra UI, la tecnología de Web. Va detrás de `config.variant`, como una forma (regla de orden de la norma).
- 15/11/2026 · Los tokens sin caja van en `badge.plain.<variante>` (texto e icono) y `badge.plain.padding-horizontal`, `spacing.none`, como el relleno lateral cero de producción. Arriba y abajo sigue `badge.padding-vertical`: un Badge con caja y otro sin ella miden lo mismo en una fila. No hay token de fondo: el único transparente semántico es de `action`, y un Badge no es una acción.
- 14/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 17/11/2026 · **La etiqueta, de cinco palabras como mucho (`data.label`, `maxWords`).** Caben «No disponible en línea» y «Llega el 20 de noviembre», los más largos de producción y de esta guía; más largo, deja de leerse de un vistazo.
- 18/11/2026 · **En un listado, la caja marca el estado que pide una acción** (CDS-T46; contrastado con Atlassian y Carbon). El que pide una acción va con caja e icono y los demás sin caja, con las dos apariencias que ya existen; lo que va al Alert es un aviso de la pantalla, no el estado de una fila, que no cabe en ella. En un listado, cada tono lleva su icono para que la prioridad se distinga también por la forma (WCAG 1.4.1 ya se cumple con el texto).
