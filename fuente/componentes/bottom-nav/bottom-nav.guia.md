# BottomNav

## Definición

> **Borrador.** Propuesta de /dsdd (16/11/2026) sobre el BottomNav de producción de Android y de iOS. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El BottomNav lleva de una sección principal de la app a otra con un toque. Es una barra fija abajo de la pantalla, con tres a cinco
destinos, y dice en qué sección se está: la persona cambia de sección sin volver atrás y sin perder el sitio en cada una.

```ejemplo
five-destinations count: Navegación principal
```

Cada destino es un BottomNavItem, su hijo (`partOf`): icono, etiqueta y, si hace falta, un CounterBadge. La barra guarda cuál es el
elegido (`bindings.value`) y avisa al cambiar (`onValueChange`) o al pulsar otra vez el elegido (`onReselect`).

Es **exclusivo de las apps**: en web, la navegación principal va en la cabecera (`notApplicable`). Dónde acaba y empieza su vecino:

- Las pestañas cambian de vista **dentro** de una pantalla; el BottomNav cambia de **sección** de la app.
- El Stepper ordena los pasos de un proceso; el BottomNav no tiene orden que seguir.
- Un menú lleva a muchos sitios poco usados; el BottomNav, a pocos que se usan a menudo. Por eso «Menú» puede ser uno de sus destinos.

## Casos de uso

La barra principal de la app de Coppel, en las pantallas de primer nivel de cada sección:

- **Cinco destinos:** Inicio, Tienda, Mi crédito, Mi cuenta y Menú. Producción la documenta como variante (`items=5`), sin decir a quién se enseña, y llama
  «Departamentos» al segundo, que con cinco destinos no cabe en una línea.
- **Cuatro destinos:** Inicio, Tienda, Mi cuenta y Menú.
- **Sin sesión iniciada:** el destino de la cuenta se llama «Iniciar sesión» y lleva a entrar; con la sesión, «Mi cuenta». Es la misma
  sección con otra etiqueta, que pone quien usa el componente (`data.label` del destino): no es una propiedad de la barra.
- **Novedades en una sección:** su destino lleva un CounterBadge en el icono, el punto si basta con saber que hay algo nuevo.

Producción documenta estos usos: dar acceso directo a las secciones más importantes, navegar entre ellas sin perder el contexto ni
volver a la principal, tenerlas siempre visibles abajo y al alcance del pulgar, y simplificar una app con varias áreas de contenido
(tiendas en línea, banca móvil) frente a un menú lateral o una navegación jerárquica.

**Contenido de las etiquetas** (las guías de contenido de producción):

- La etiqueta dice la sección, clara y en lenguaje de la persona («Inicio», «Mi cuenta»), sin tecnicismos ni abreviaturas.
- Una o dos palabras (`data.label` lleva `maxWords: 2`), solo la primera letra en mayúscula salvo los nombres de marca («Crédito Coppel»).
- Nada genérico como «Más» u «Otras», ni en negativo.
- La misma palabra en Android y en iOS, y la misma que el título de su pantalla: quien pulsa «Mi cuenta» llega a «Mi cuenta». Los nombres
  los decide el equipo de producto; los de esta guía son ejemplos.
- El icono acompaña a la etiqueta y es reconocible: la misma idea en las dos.
- Lo más importante, en el centro o al principio; «Menú», al final.

## Cuándo usarlo

- Para las secciones principales de la app, de tres a cinco, que la persona usa a menudo y en cualquier orden.
- En todas las pantallas de primer nivel de esas secciones, siempre en el mismo sitio y con los mismos destinos en el mismo orden.
- Un solo destino elegido, el de la sección que se ve; al pulsarlo otra vez, vuelve al principio de esa sección.
- Cada destino con su icono y su etiqueta, de una o dos palabras, sin punto final y que quepa en una línea.
- Si un destino tiene novedades, su CounterBadge en el icono: el punto si la cifra no ayuda a decidir.

## Cuándo no usarlo

- Con menos de tres destinos o más de cinco: con dos van mejor unas pestañas, y con más hace falta un menú.
- Para acciones como buscar, compartir o añadir al carrito: un destino lleva a una sección, no hace algo.
- Para pasos de un proceso o para filtrar contenido: eso son un Stepper o unas pestañas dentro de la pantalla.
- Con destinos que aparecen, desaparecen o cambian de orden según la pantalla o la sesión.
- Iconos sin etiqueta, ni etiquetas recortadas con puntos suspensivos.
- En flujos que necesitan la pantalla entera, como el pago, un formulario largo o una hoja abierta: ahí se oculta.
- En web: allí la navegación principal va en la cabecera.

## Variantes y jerarquías

El BottomNav no tiene variantes: solo cambia cuántos destinos lleva, de tres a cinco, y cuál está elegido. Todos los destinos tienen
la misma jerarquía y el mismo ancho, que es el de la barra entre su número de destinos.

```ejemplo
five-destinations: Cinco destinos
four-destinations: Cuatro destinos
three-destinations: Tres destinos
```

En los ejemplos pintados de esta guía, la primera palabra es el número de destinos, no una variante, y los nombres de los destinos son de ejemplo.

## Anatomía

```ejemplo
five-destinations count: Navegación principal
```

1. **Contenedor** (`container`): la barra, de todo el ancho de la pantalla, en `bottom-nav.bg`, con la línea divisoria de arriba en `bottom-nav.border` y `bottom-nav.border-width`. Se alarga por debajo hasta el borde de la pantalla, detrás de la barra del sistema o del indicador de inicio: los destinos quedan encima de esa zona segura.
2. **Destinos** (`destinations`): de tres a cinco BottomNavItem, en una fila y del mismo ancho. Cada uno lleva su indicador, su icono, su etiqueta y, si hace falta, su CounterBadge: su anatomía está en la parte con contrato propio.

## Estados

```ejemplo
five-destinations: Inicio elegido
five-destinations hover: Con el cursor en otro destino
five-destinations press: Pulsando otro destino
five-destinations focus: Con el foco de teclado en otro destino
```

| Estado | Qué pasa |
|---|---|
| Un destino elegido | El de `bindings.value`: su indicador toma `bottom-nav-item.selected.indicator.bg`, un azul claro, con el icono encima en `bottom-nav-item.selected.indicator.icon`, y la etiqueta pasa al color de acción y a seminegrita. |
| Cambiar de destino | Pulsar otro destino emite `onValueChange` con su `data.value`; quien usa la barra cambia de sección y guarda el valor nuevo. La píldora aparece en `bottom-nav-item.transition-duration`. |
| Volver a pulsar el elegido | Emite `onReselect`: la sección vuelve a su principio. No cambia `bindings.value`. |
| Hover y pulsado | En cada destino, el indicador se sombrea (`bottom-nav-item.<situación>.indicator.bg.hover` y `.active`). |
| Foco de teclado | El anillo `bottom-nav-item.<situación>.focus-ring` alrededor del destino. |

La barra no tiene estado deshabilitado: una sección a la que no se puede ir no es un destino.

## Accesibilidad

- La barra se anuncia como un grupo de pestañas (rol `tablist`) con su nombre, `accessibility.label`: «Navegación principal» por defecto. Cada destino es una pestaña (`tab`) con su posición («2 de 5») y su estado, elegido o no.
- El nombre de cada destino es su etiqueta; el icono es decorativo. Con CounterBadge, su `accessibility.countLabel` se lee detrás («Mi cuenta, 2 avisos nuevos»).
- El destino elegido se distingue por tres señales, y una no es de color: la etiqueta en seminegrita (600 frente a 400), el icono y la etiqueta en azul, y la píldora detrás del icono. La píldora es un fondo suave que no llega a 3:1 contra la barra (tabla de abajo): no basta para decir cuál es el elegido, y por eso nunca va sola. El icono y la etiqueta, que son lo que hay que leer, dan 4,5:1 o más. El color de la etiqueta elegida y el de las demás dan 1,26:1 entre sí: solo por el color no se distinguirían.
- Contraste, con la fórmula de WCAG 2.2 (control: #767676 sobre blanco da 4,54:1), sobre `bottom-nav.bg`:

| Texto o gráfico | Coppel Light | Coppel Dark |
|---|---|---|
| Etiqueta e icono sin elegir (`text.body.secondary`) | 8,86 | 6,62 |
| Etiqueta elegida (`action.secondary.text.default`) | 7,01 | 6,40 |
| Píldora elegida contra la barra (`surface.selected`) | 1,50 | 1,45 |
| Icono elegido sobre la píldora, en reposo, con el cursor y al pulsar | 4,68 · 6,92 · 6,51 | 9,25 · 13,11 · 11,93 |
| Contador sobre la píldora, en reposo y al pulsar (`surface.notification.default`) | 5,08 · 3,59 | 7,35 · 5,18 |
| Icono sin elegir sobre el sombreado pulsado (`surface.states.active-subtle`) | 4,18 | 6,74 |
| Anillo de foco (`focus.color.default`) | 7,01 | 4,31 |

- Cada destino se pulsa entero, en toda su columna: el área es la de la columna, nunca menor que la mínima de cada plataforma.
- Con el texto grande del sistema, la etiqueta no se recorta: Android la parte en dos líneas e iOS enseña el visor de contenido grande al mantener pulsado. Lo dice el documento de cada plataforma.
- Comprobado: los contrastes de la tabla, medidos sobre los tokens de la fuente; la etiqueta más larga de producción, medida en Chrome. No se ha probado con TalkBack ni con VoiceOver, ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 16/11/2026 · **Exclusivo de las apps** (caso 2 de la norma), decisión del responsable del DSDD del 15/11/2026: la web móvil de Coppel navega desde la cabecera. Web en `not-applicable`, sin documento.
- 16/11/2026 · **Barra y destino, dos contratos.** Cada destino lleva icono, etiqueta, contador y su estado elegido, y la norma no tiene listas de objetos en `data`: el destino es un hijo con `partOf`, como el Radio del RadioGroup y el NavigationBarItem de Compose. La barra guarda el destino elegido en `bindings.value`, como el RadioGroup.
- 16/11/2026 · **Una sola anatomía en Android y en iOS: la píldora de Material 3 también en iOS.** El mismo nombre promete el mismo aspecto, y la barra de pestañas clásica de iOS marca el destino solo con el tinte: el color de la etiqueta elegida y el de las demás dan 1,26:1, y eso es depender del color (WCAG 1.4.1). La píldora rellena es una señal de forma, y la barra de pestañas de iOS 26 ya enseña una cápsula detrás del elegido. Lo que cambia por sistema (zona segura, texto grande, cómo se pinta la barra) está en el documento de cada plataforma.
- ~~16/11/2026 · La píldora, rellena de `action.primary.bg`: 7,01:1 en Light y 2,82:1 en Dark, apoyada en Dark en el icono y en la seminegrita.~~ Sustituida el mismo día por la siguiente: el responsable del sistema de diseño no la aceptó, porque un indicador de estado necesita 3:1 contra la barra él solo (WCAG 1.4.11) y la seminegrita no lo suple.
- ~~16/11/2026 · **La píldora, rellena de `action.secondary.border` (decisión del responsable del sistema de diseño: 3:1 o más en los dos temas y en los tres estados).** Material 3 la pinta tonal, y el gris de producción (#F3F3F3) también lo era: `surface.selected` sobre la barra da 1,50:1 en Coppel Light y 1,29:1 en Coppel Dark. `action.primary.bg` da 2,82:1 en Dark en reposo, y aún menos con el cursor (1,94) y al pulsar (1,31), porque en Dark oscurece contra una barra oscura. `action.secondary.border` es el mismo azul de acción en Light (7,01, 10,37 y 13,82) y en Dark aclara en vez de oscurecer (4,31, 6,40 y 9,07): cumple en los seis casos sin un semántico nuevo. El icono, `icon.inverse`, el mismo en los tres estados: blanco en Light y azul marino en Dark, con 5,28:1 o más.~~ Sustituida el 15/12/2026: la píldora pasa a un azul claro.
- 16/11/2026 · **La píldora no es un IconButton.** No se compone, por la regla 31 leída al revés: lo que se pulsa es el destino entero, con su rol de pestaña y su foco, y un IconButton dentro sería un segundo control con su propio rol y su propio foco. Además no tiene su forma (una píldora más ancha que alta frente al círculo de `size.control.*`) y solo existe en el destino elegido.
- ~~16/11/2026 · **`action.secondary.border` y no `indicator.fill`, el relleno del paso actual del Stepper.** Los dos valen lo mismo en reposo (7,01 en Light y 4,31 en Dark), pero `indicator` no tiene cursor ni pulsado. El destino es un control, y sus tres estados salen de una sola familia de acción.~~ Sin objeto desde el 15/12/2026: la píldora ya no lleva un color de acción.
- 16/11/2026 · **La etiqueta, a 12 (`font-size.label.sm`) y no a 8.** Producción la bajó a 8 px «para poder leer completa la palabra»: a ese tamaño no se lee en un teléfono. Se sube al tamaño de etiqueta del sistema, y el texto que no cabe se resuelve acortando la etiqueta, no encogiéndola (`openQuestions`).
- 16/11/2026 · **La etiqueta elegida, en seminegrita (`font-weight.label`, 600), y las demás en 400.** Es la señal del estado que no depende del color.
- 16/11/2026 · **El mismo icono en reposo y elegido.** La librería del DSDD no tiene la versión rellena de cada icono de los destinos, y el cambio ya lo dicen la píldora, el color y el peso.
- 16/11/2026 · **Una línea divisoria arriba (`border.subtle`) y sin sombra.** Producción tenía dos sombras distintas (0 0 4 al 8 % en el componente y 0 -6 24 en su documentación); una sombra hacia arriba no se ve en Coppel Dark, y la línea sí.
- 16/11/2026 · **De tres a cinco destinos, y no una propiedad `items`.** El número lo dan los destinos que pone quien usa la barra; producción tenía 4 y 5 como variantes. Lo mismo `isLoggedIn`: «Iniciar sesión» o «Mi cuenta» es la etiqueta de un destino.
- 16/11/2026 · **`onReselect`.** Pulsar el destino elegido vuelve al principio de la sección, como en Android e iOS; producción no lo documentaba.
- 16/11/2026 · **Contador: un CounterBadge** (regla 31), anclado al icono, y no un punto propio. Sus colores y medidas son los suyos (`counter-badge.*`); el destino solo dice cuántas novedades hay y si se ve la cifra o el punto. Producción no tenía contador.
- 16/11/2026 · **Las barras del sistema no son partes del componente.** La barra de navegación de Android y el indicador de inicio de iOS, que producción dibujaba dentro del componente, los pinta el sistema: el BottomNav se alarga por detrás y respeta su zona segura.
- 16/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 17/11/2026 · **Norma 1.3.0 y convenciones de navegación** (CDS-T33). Los documentos de Android e iOS declaran sus cuatro convenciones: sin título, cómo se vuelve (y qué hace pulsar el destino elegido), sin título grande y sin menú. En iOS 26 la píldora se queda: lo que cambia por plataforma es el comportamiento, no el aspecto.
- 15/12/2026 · **La píldora del elegido, en azul claro (`surface.selected`)** (decisión del responsable del DSDD, CDS-T76). Rellena de azul de acción pesaba más que el
  resto de la barra, y el contador rojo se perdía encima, a 1,09:1 en Coppel Light; ahora da 5,08:1. Sustituye a la regla de los 3:1 del 16/11/2026: la
  píldora baja a 1,50:1 y 1,45:1 contra la barra, y el elegido lo dicen el icono y la etiqueta en azul y la etiqueta en seminegrita. Se descarta quitarla:
  el cambio de color solo, como en producción, deja la diferencia en 1,26:1.
- 15/12/2026 · **Los nombres de los destinos los decide el producto** (decisión del responsable del DSDD, CDS-T76); la guía da la regla: una o dos palabras, en una línea,
  iguales en las dos apps y en el título de su pantalla. Con cinco destinos, cada uno deja 64 dp a su nombre en un teléfono de 360.
- 15/12/2026 · **Con el cursor, un destino sin elegir va en gris (`surface.background.subtle`)** (CDS-T76): el azul claro que llevaba es ahora el del elegido.
