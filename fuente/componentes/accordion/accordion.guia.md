# Accordion

## Definición

> **Borrador.** Propuesta de /dsdd sobre el Accordion de producción de Web (v1.0.0), Android e iOS, tomado como inventario de casos. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Accordion agrupa contenido largo en secciones apiladas. Cada sección enseña solo su título, y la persona la abre cuando le
interesa: así ve primero el índice de lo que hay y decide qué leer, sin perderse en una página larga. Cada sección es un
**AccordionItem**, su parte con contrato propio: una cabecera que se pulsa y un panel con el contenido.

```ejemplo
single: ¿Qué es Coppel Pay?
```

Si el contenido se elige de entre varias vistas del mismo nivel y solo se ve una, son pestañas. Si hay que verlo todo para seguir,
no se esconde: va a la vista. Si la sección lleva a otra pantalla, es un enlace.

## Casos de uso

- **Preguntas frecuentes:** la pregunta en el título y la respuesta completa en el panel («¿Tienes dudas?» de Coppel Pay; las preguntas de la ayuda sobre cambios y garantías).
- **Especificaciones de un producto:** «Acerca de este producto», con el texto, la tabla de características o la lista de lo que incluye.
- **Filtros de una búsqueda:** cada filtro es una sección («Vendido por», «Contenido», «Material»), con sus casillas o sus chips en el panel. Aquí van abiertas varias a la vez (`config.multiple`).
- **Información legal o de apoyo** que pocas personas necesitan, debajo del contenido principal.

Las secciones de un Accordion se ordenan por lo que más se consulta, no por orden alfabético.

## Cuándo usarlo

```ejemplo
multiple: Vendido por
```

- Para contenido largo que se puede leer por partes, como las preguntas frecuentes o las especificaciones de un producto.
- Títulos que se entienden sin abrir la sección, en oraciones completas («Principales beneficios de Coppel Max»), con mayúscula inicial y sin punto final.
- Una pregunta frecuente por sección: la pregunta en el título y la respuesta completa en el panel.
- `multiple` cuando la persona necesita comparar o combinar secciones, como los filtros de una búsqueda.

## Cuándo no usarlo

```ejemplo
single: Ver más
```

- Para contenido que la persona necesita tener a la vista para terminar su tarea.
- Con enlaces, botones o controles en la cabecera: van dentro del panel.
- Con tantas secciones que haya que abrirlas todas: si todo es importante, va a la vista.
- Para navegar entre pantallas: para eso están los enlaces.

## Variantes y jerarquías

El Accordion no tiene variantes: todas las secciones tienen la misma jerarquía. Cambian su tamaño (`config.size`: `sm`, `md` y
`lg`) y si admite varias secciones abiertas (`config.multiple`).

```ejemplo
single sm: Pequeño
single md: Mediano
single lg: Grande
```

En los ejemplos pintados de esta guía, la primera palabra es la situación del Accordion (`single`, una sección abierta como mucho, o
`multiple`, varias), no una variante.

| Tamaño | Alto mínimo de la cabecera | Título | Cuándo |
|---|---|---|---|
| `sm` | `accordion-item.size.sm.min-height` | `font-size.body.md` | Listas densas en web, como los filtros de una columna lateral. |
| `md` | `accordion-item.size.md.min-height` | `font-size.body.lg` | Por defecto en web. |
| `lg` | `accordion-item.size.lg.min-height` | `font-size.body.lg` | Por defecto en Android e iOS: la cabecera mide su área táctil. |

**Cuántas secciones.** Sin un máximo fijo: con más de diez, se reparten en varios Accordion, cada uno con su título. Para que entren todas
abiertas, `config.multiple` y sus valores en `bindings.value`: no hace falta una variante.

**Para qué sirve deshabilitar.** Para una sección que existe y todavía no toca, como «Forma de pago» antes de elegir la entrega: se ve que
está, y la pantalla dice qué falta para abrirla. Si no se va a poder abrir nunca, no se enseña.

## Anatomía

```ejemplo
single: ¿Qué es Coppel Pay?
```

1. **Contenedor** (`container`): la pila de secciones. Ocupa el ancho de su contenedor y crece hacia abajo al abrir una sección.
2. **Secciones** (`items`): los AccordionItem, uno debajo de otro, sin separación entre ellos. Cada uno tiene su cabecera (título e icono de desplegar) y su panel.
3. **Separador** (`separator`): la línea entre una sección y la siguiente, y debajo de la última, con `accordion.border.default` y `accordion.border-width`.

## Estados

```ejemplo
single: Una abierta
multiple: Varias abiertas
single hover: Con el cursor en una cabecera
single disabled: Deshabilitado
```

| Estado | Qué pasa |
|---|---|
| Una sección abierta | Sin `config.multiple`, `bindings.value` lleva una sección como mucho: abrir otra cierra la que estaba abierta. |
| Varias abiertas | Con `config.multiple`, cada sección se abre y se cierra sola. |
| Todas cerradas | Cualquier sección abierta se puede cerrar: `bindings.value` vacío. |
| Hover, pulsado y foco | Son de cada cabecera: los describe el AccordionItem. |
| Deshabilitado | `state.disabled`: ninguna sección se abre ni se cierra, y el foco las salta; las abiertas siguen abiertas, con su texto en gris. Para una sola, `state.disabled` del AccordionItem. |

Al abrir o cerrar, el panel se despliega en `accordion-item.transition-duration`; con «reducir movimiento», al momento.

## Accesibilidad

- Es el patrón «Accordion» de las prácticas de WAI-ARIA: cada cabecera es un botón dentro de un encabezado, con su estado abierto o cerrado, y controla su panel.
- El contenedor no se anuncia (rol `presentation` en el contrato): lo que se anuncia son las cabeceras, con su título, su estado y su nivel de encabezado (`accessibility.headingLevel`), para que se encuentren navegando por encabezados.
- El estado no se mete en el nombre: el título es el nombre, y «abierto» o «cerrado» lo dice el estado de cada plataforma. Así no se repite al leerlo.
- Teclado: Tab pasa de una cabecera a la siguiente y entra en el panel abierto; Intro o Espacio abren y cierran (`toggle`, del AccordionItem). Las flechas arriba y abajo, Inicio y Fin mueven el foco entre cabeceras (`navigate`).
- El título y el icono no dependen del color: el icono gira con la sección abierta y el lector de pantalla dice el estado.
- Contraste medido con la fórmula de WCAG 2.2, sobre `surface.raised`, `surface.background.subtle` y `surface.background.primary`: el título, 10,06:1 como mínimo en Coppel Light y 10,58:1 en Coppel Dark; el icono, lo mismo. Sobre el sombreado de la cabecera, 7,85:1 en Light y 10,77:1 en Dark. El separador es decorativo (WCAG 1.4.11 no se aplica): la estructura la dicen las cabeceras.
- Con «reducir movimiento», el panel y el icono cambian al momento, sin animación.
- Está medido el contraste, con los semánticos de la fuente. No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 14/11/2026 · Sale del Accordion de producción de Web (v1.0.0, con Chakra), de Android y de iOS, leídos como inventario de casos (regla 2 de /dsdd). El diseño se decide con los semánticos de la fuente y la práctica de Spectrum, Chakra, React Aria, Material, GOV.UK y las prácticas de WAI-ARIA.
- 14/11/2026 · El Accordion es el grupo y cada sección es un **AccordionItem**, su parte con contrato propio (`partOf`), como el Radio en el RadioGroup. En producción el componente era una sola sección y el grupo no tenía dónde decir si se abre una o varias («Comportamiento de cuando se abre uno en un grupo», sin contenido, en Android). Es el modelo de Chakra (`Accordion.Root` y `Accordion.Item`), de React Aria (`DisclosureGroup` y `Disclosure`) y de Spectrum.
- 14/11/2026 · Por defecto, una sección abierta como mucho, y `config.multiple` para varias, como Chakra y Spectrum. Cualquier sección se puede cerrar: no hay opción para impedirlo, porque obligar a tener una abierta no aporta en ninguno de los casos de uso.
- 14/11/2026 · El título va en `text.heading.default` y en 600 (`font-weight.heading`), en las tres plataformas. En Web era azul de acción (`#1C42E8`) y en las apps, azul marino en negrita: el azul de acción lo leería como un enlace, y una sección no lleva a ningún sitio.
- 14/11/2026 · La cabecera responde en toda la fila con un sombreado, `surface.states.hover-subtle` y `active-subtle`, como el cerrar del Alert. En Web había un «Disabled Hover» que sombreaba una cabecera deshabilitada: se descarta, porque lo deshabilitado no responde.
- 14/11/2026 · El icono es `chevron-down` de la librería, al final de la cabecera, y gira media vuelta al abrir. En producción eran dos iconos, `chevron-up` y `chevron-down`: uno solo que gira enseña el cambio en lugar de sustituirlo.
- 14/11/2026 · El título es obligatorio. En Android era opcional («no siempre se necesita»): sin título, la cabecera no tiene nombre accesible ni dice qué contiene.
- 14/11/2026 · El panel es un hueco (`slot`) para cualquier contenido: texto, tabla, lista de casillas o de chips, los cuatro tipos de producción (`contentSwitchable`). La norma no tiene un tipo de dato para un hueco: el contrato lo declara en la anatomía y queda para el equipo cómo se nombra en código (informe).
- 14/11/2026 · Las cabeceras son encabezados, con su nivel en `accessibility.headingLevel` (3 por defecto). En Android venía `isHeading` en falso: las prácticas de WAI-ARIA lo piden, y deja saltar de sección en sección navegando por encabezados.
- 14/11/2026 · El estado («abierto», «cerrado») lo anuncia la plataforma, no el nombre. La documentación de Android lo metía en el nombre accesible y además en `stateDescription`, y se habría leído dos veces. Tampoco se fija una pista («Toca dos veces para expandir»): la añade el lector de pantalla.
- 14/11/2026 · Tamaños `sm`, `md` y `lg`, como la familia de controles: `md` por defecto en web y `lg` en las apps, donde la cabecera mide su área táctil.
- 14/11/2026 · Las secciones se separan con una línea, `border.subtle`, también debajo de la última, como en producción. Es decorativa: la estructura la dicen las cabeceras.
- 14/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 16/12/2026 · **El título y el texto de cada sección se distinguen por el color** (CDS-T76, evaluación de Iván): el texto del panel va en `accordion-item.panel.text`, más claro que el título.
- 16/12/2026 · **El separador se queda** (CDS-T76): sin él, con varias secciones cerradas, los títulos se leen como un párrafo. Es la línea `border.subtle`, la más suave del sistema.
- 16/12/2026 · **Sin variante con todo desplegado** (CDS-T76): es `config.multiple` con todas las secciones en `bindings.value`. Si siempre va a estar todo abierto, no es un Accordion.
