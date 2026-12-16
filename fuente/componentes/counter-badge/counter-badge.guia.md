# CounterBadge

## Definición

> **Borrador.** Propuesta de /dsdd sobre los «Badges» de Android e iOS de producción (`Size=Large` y `Size=Small`), que se toman como inventario de casos. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El CounterBadge avisa de cuántos elementos o novedades hay en lo que acompaña: los productos del carrito, los avisos sin leer, las
opiniones de una pestaña. Anclado (`config.placement` `anchored`, por defecto), es un número, o un punto, del color de aviso, en la esquina
de un icono. En línea (`inline`), es la cifra en una píldora neutra detrás de la etiqueta que nombra lo que cuenta, como en el Tab:
«Opiniones 128». No se pulsa: se pulsa el icono, el IconButton o la pestaña que lo lleva.

```ejemplo
number: 3
```

Si dice un estado o un atributo («Nuevo», «Oferta»), es un Badge: el Badge es una etiqueta con texto, y el CounterBadge
es solo una cifra, sobre un icono o detrás de una etiqueta. Material 3 y Spectrum los separan igual. Si avisa de algo que pide una acción, es un Alert.

## Casos de uso

- **Carrito**, en la cabecera del sitio y en la barra superior de las apps: cuántos productos lleva.
- **Avisos** sin leer, sobre el icono de la campana.
- **Destinos del BottomNav** de las apps, con el punto cuando hay novedades en una sección y la cifra no ayuda a decidir.
- **Pestañas** del Tabs, en línea: cuántas opiniones tiene un producto o cuántos pedidos hay en curso («Opiniones 128»).

Un CounterBadge por icono o por etiqueta. Si hay varios en la misma barra, cada uno cuenta lo suyo, y el orden de lectura es el de los iconos.

## Cuándo usarlo

```ejemplo
number: 3
number: 150
dot: Hay avisos nuevos
```

- Para contar lo que hay dentro de algo que se abre: los productos del carrito, los avisos sin leer, los pedidos con novedades.
- Anclado al icono de lo que cuenta o, en línea, detrás de la etiqueta que lo nombra (config.placement inline), como en una pestaña; nunca suelto en la pantalla.
- Con accessibility.label, que dice qué cuenta y con su plural: se lee junto al nombre del ancla.
- El punto cuando la cifra no ayuda a decidir o no cabe, como en un destino del BottomNav.
- Cuando cuenta novedades, quien lo usa pone `data.count` a 0 en cuanto la persona ve lo que contaba; lo que cuenta lo que hay, como el carrito, no se vacía al visitarlo.

## Cuándo no usarlo

- Para un estado o un atributo, como «Nuevo» u «Oferta»: eso es un Badge.
- Con un 0: si no hay nada que contar, no se enseña.
- Con texto, aunque sea corto: solo una cifra o un punto.
- Como la única forma de saber qué hay dentro: lo que cuenta se puede consultar al abrir el ancla.
- Para anunciar un cambio en el momento: eso lo hace la acción que lo provoca, como un Toast al añadir al carrito.
- Más de uno sobre el mismo icono.
- En línea junto a la categoría de un filtro: las selecciones van en el texto, entre paréntesis («Color (2)»), como «Filtros aplicados (8)» del Tag.
- En línea con el punto: detrás de una etiqueta va siempre la cifra.

## Variantes y jerarquías

```ejemplo
number: 3
dot: Hay avisos nuevos
```

Las variantes (`config.variant`) dicen cuánto se cuenta, no cuánto importa: las dos tienen el mismo color. La colocación
(`config.placement`) dice dónde va y, con ello, qué cuenta: anclado avisa de lo que hay dentro de un icono, en el color de aviso; en línea,
la etiqueta ya nombra lo que cuenta y la cifra va en una píldora neutra (`counter-badge.inline.*`), porque contar no es avisar.

| Variante | Qué enseña | Cuándo |
|---|---|---|
| `number` | La cifra, hasta `config.max`, y por encima el máximo con «+» («99+»). | Cuando la cifra ayuda a decidir: cuántos productos lleva el carrito, cuántos avisos quedan. Por defecto. |
| `dot` | Un punto, sin cifra. | Cuando solo importa que haya novedades, o la cifra no cabe: un destino del BottomNav, un icono pequeño. Solo anclado. |

## Anatomía

```ejemplo
number: 3
```

1. **Ancla** (`anchor`): el icono o el IconButton que lleva el CounterBadge, o, en línea, la etiqueta a la que sigue; lo pone quien lo usa. Tiene el nombre accesible y, si se pulsa, el área táctil.
2. **Indicador** (`indicator`): la píldora del número o el punto, en `counter-badge.<variante>.bg`, con `counter-badge.radius`. El número mide `counter-badge.number.height` de alto y al menos `counter-badge.number.min-width` de ancho, con `counter-badge.number.padding-horizontal` a los lados; el punto, `counter-badge.dot.size` de lado. Anclado, se coloca sobre la esquina superior final del icono del ancla, no de su área táctil: su borde inicial queda `counter-badge.<variante>.offset-x` hacia dentro del borde final del icono, y sobresale `counter-badge.<variante>.offset-y` por arriba. Ese borde no se mueve: con dos cifras o con «99+» la píldora crece hacia fuera y tapa del icono lo mismo que con una. En línea, va detrás de la etiqueta, centrado en su alto, con la separación que fija el componente que lo lleva (`tab.gap` en el Tab), en `counter-badge.inline.bg` y con la cifra en `counter-badge.inline.text`; los `offset-*` no se usan.
3. **Número** (`number`): `data.count`, en `counter-badge.number.text`, centrado y en una línea, con `counter-badge.font-size` y `counter-badge.font-weight`. Por encima de `config.max`, el máximo seguido de «+».

En un idioma que se lee de derecha a izquierda, la esquina final es la izquierda. El tamaño no se cambia a mano: la píldora solo crece a lo ancho con la cifra, y el punto mide siempre lo mismo.

**Otros tokens del componente.** Tipografía: `counter-badge.font-family`, `counter-badge.line-height`. Qué pinta cada uno lo dice su descripción en `counter-badge.tokens.json`.

## Estados

El CounterBadge no tiene estados propios: no se pulsa ni recibe el foco. Los estados (hover, pulsado, foco, deshabilitado) son los del ancla, y el CounterBadge no cambia con ellos.

| Situación | Qué pasa |
|---|---|
| `data.count` mayor que 0 | Se enseña: la cifra en `number` o el punto en `dot`. |
| `data.count` mayor que `config.max` | `number` escribe el máximo seguido de «+»; el nombre accesible dice «más de» y el máximo. |
| `data.count` igual a 0 | No se enseña nada, y el nombre del ancla vuelve a ser el suyo. |
| En línea, en una pestaña elegida o con el cursor encima | La píldora no cambia: el fondo y la etiqueta de la pestaña cambian a su alrededor, y la cifra sigue a 4,5:1 o más sobre su píldora. |
| El ancla está deshabilitada | El CounterBadge se queda igual: la cifra sigue siendo cierta. |

## Accesibilidad

- El CounterBadge no se anuncia solo. `accessibility.label` se añade al nombre del ancla, que es lo que recibe el foco: «Carrito, 3 productos». El número que se ve se oculta al lector de pantalla para que no se lea dos veces ni suelto («3»).
- `accessibility.label` lo escribe quien lo usa, con la cifra y en singular o en plural («1 producto», «3 productos»): el componente no sabe qué cuenta. Por encima de `config.max`, dice «más de 99 productos», no «99 más».
- No es una región viva: no anuncia cada cambio. Cuando la cifra cambia por algo que hace la persona, como añadir al carrito, lo anuncia esa acción (un Toast); el nuevo nombre del ancla se oye la próxima vez que llega a él.
- El color no es la única señal: la cifra está escrita, y el punto siempre lleva su `accessibility.label`.
- Contraste, medido con la fórmula de WCAG 2.2: la cifra sobre su indicador da 7,61:1 en Coppel Light y 6,52:1 en Coppel Dark. En línea, la cifra (`text.body.default`) sobre su píldora (`surface.background.primary`) da 10,06:1 en Coppel Light y 10,58:1 en Coppel Dark. La píldora en línea no tiene que contrastar con lo que hay debajo: la información es la cifra, que se lee sobre ella (1.4.11 no la pide), y en Coppel Dark se funde con `surface.raised`, que tiene el mismo valor. El punto, que no tiene texto, da al menos 4,60:1 en Coppel Light y 5,08:1 en Coppel Dark frente a las tres superficies, `surface.raised`, `surface.background.subtle` y `surface.background.primary` (1.4.11 pide 3:1): se ve sobre cualquiera de ellas.
- La cifra va en peso 600, `font-weight.label`: es pequeña y va sobre rojo, y el 400 de producción pinta menos. Producción usaba Poppins y el DSDD usa su propia familia: no se ha medido la tinta de la cifra contra la del original, y queda en el informe.
- Comprobado con `validar.mjs` (la cifra sobre su indicador, anclado y en línea, en los dos temas) y con un cálculo aparte, con la misma fórmula, para el punto frente a las tres superficies de cada tema. No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 15/11/2026 · Sale de los «Badges» de Android (`lKgQE5dHV18Lx2OxLNlsLj`, página `134:1025`) e iOS (`9AaXtpV3ZGiPcpzCp1IGCu`, página `256:879`) de producción, con dos tamaños (`Size=Large`, el número, y `Size=Small`, el punto) y su documentación de iOS. Se toman como inventario de casos y no como referencia de calidad: se pidió construir la mejor versión con los tokens actuales.
- 15/11/2026 · Es un componente aparte del Badge (decisión del responsable del DSDD): el Badge es una etiqueta que no va sobre nada y este va siempre sobre un icono. Material 3 llama Badge a este y Spectrum lo separa como contador; en el DSDD, Badge ya es la etiqueta, y este se llama CounterBadge en las tres plataformas.
- 15/11/2026 · El ancla es parte del componente (`anchor`, de tipo slot), como en `BadgedBox` de Compose: así la colocación sobre el icono la decide el sistema y no cada pantalla.
- 15/11/2026 · Dos variantes, `number` y `dot`, en lugar de los tamaños `Large` y `Small` de producción: no son dos tamaños del mismo dibujo, sino dos formas de contar. El punto mide `counter-badge.dot.size`, más que el de producción, para que se distinga sobre el trazo del icono.
- 15/11/2026 · El máximo, `config.max`, es 99 por defecto, el de Material 3: por encima, «99+». Un carrito o una bandeja con más de 99 no necesita la cifra exacta en el icono, y tres cifras ya ensanchan la píldora sobre el icono vecino. Producción no lo fijaba.
- 15/11/2026 · Con 0 no se enseña nada, ni en `number` ni en `dot`, como en Material 3 y en las apps de sistema: un «0» sobre el carrito es ruido. No hay propiedad para enseñarlo.
- 15/11/2026 · La posición sale de los tokens `offset-x` y `offset-y` de cada variante, medidos desde la esquina superior final del icono: el punto queda dentro de esa esquina, y el número entra en el icono hasta la mitad y sobresale por arriba, para que tapen lo menos posible el trazo y no se salgan del área táctil del ancla.
- 15/11/2026 · El color de aviso es un semántico nuevo, `surface.notification.default` con `text.notification.default`, para no depender de la promoción: un contador no es una promoción. No se usa `surface.promotion.default`, que en oscuro dejaría el punto en 2,78:1 sobre `surface.raised`, ni `surface.states.error.strong`, con el blanco encima a 3,09:1.
- 16/11/2026 · **`red.700` en Coppel Light, no `red.600`** (decisión del responsable del sistema de diseño, regla 2): un aviso tiene que verse sobre cualquier superficie, y prohibir una superficie en las reglas es algo que nadie recuerda al montar una pantalla. Con `red.600` el punto se quedaba en 2,95:1 sobre `surface.background.primary`; con `red.700` da 7,61:1, 5,93:1 y 4,60:1 sobre `surface.raised`, `surface.background.subtle` y `surface.background.primary`, y la cifra blanca, 7,61:1. En Coppel Dark, `red.400` con la cifra en `grey.900`: 6,52:1 la cifra y 5,08:1, 6,52:1 y 5,08:1 el punto. Es más oscuro que el rojo de producción (#C8180D) y que el de la promoción del Badge (`red.600`), y por eso se distinguen: uno avisa y el otro vende.
- 15/11/2026 · Sin aro del color de la superficie alrededor del indicador, como en Material 3: la superficie bajo el icono cambia (cabecera, barra, tarjeta) y un aro de otro color se vería como un borde.
- 15/11/2026 · La cifra va en `font-weight.label` (600) y `font-size.label.sm`, el tamaño de producción con más peso.
- 15/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 18/11/2026 · **Las novedades se vacían al verlas; lo que cuenta lo que hay, no** (CDS-T46; contrastado con Material 3 y Apple HIG). Cuándo pasa `data.count` a 0 lo decide el producto, no el componente: los avisos, al abrirlos; el carrito, solo cuando cambia lo que lleva.
- ~~18/11/2026 · **Junto a un texto no va un CounterBadge** (CDS-T46; contrastado con Material 3 y Atlassian). Su rojo de aviso, junto a una categoría de filtros, diría «aviso» donde solo hay selecciones: la cifra va en el texto, entre paréntesis, como en el Tag.~~ Sustituida el 20/11/2026 por la siguiente: sigue en pie para los filtros, y deja de valer para una etiqueta que nombra una vista.
- 20/11/2026 · **El CounterBadge puede ir en línea, detrás de una etiqueta** (`config.placement` `inline`; decisión del responsable del DSDD para el Tabs, CDS-T54, que cierra el «CounterBadge sin ancla» pendiente desde el 16/11/2026, CDS-T32), como hacen Material 3 en sus pestañas y Spectrum. El argumento del 18/11 era el color: el rojo de aviso junto a un texto dice «aviso» donde no lo hay. Se resuelve con el color, no prohibiendo el sitio: en línea la píldora es neutra (`counter-badge.inline.*`, `surface.background.primary` con la cifra en `text.body.default`), porque la etiqueta ya nombra lo que se cuenta («Opiniones 128») y contar lo que hay no es avisar. Anclado sigue siendo del color de aviso. En línea solo hay cifra, sin punto, y no usa los `offset-*`: no hay icono del que medirlos. Los filtros siguen con la cifra entre paréntesis, como el Tag: allí la cifra son selecciones de la persona, no un recuento de la vista.
- 15/12/2026 · **La píldora crece hacia fuera, también en Figma, en el site y en React** (CDS-T76). La posición ya era esta desde el 15/11/2026, pero
  no se cumplía: en Figma crecía hacia el inicio y en React se centraba en la esquina del botón. Sobre un icono de 24 tapaba el 25 % con una cifra,
  el 40 % con dos y el 50 % con «99+»; ahora, el 25 % con cualquiera. En la última acción del TopBar, «99+» llega justo al borde de la pantalla:
  su icono queda a 16 de él, y la píldora sobresale 16 del icono. El gris es solo de la colocación en línea: cuenta, no avisa.
