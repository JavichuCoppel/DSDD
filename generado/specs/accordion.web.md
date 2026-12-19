# Accordion · Web

**Versión del contrato:** 0.3.0 · **Categoría:** containers · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Agrupa contenido largo en secciones apiladas que la persona abre y cierra desde su cabecera, para ver solo lo que le interesa.

> **Borrador.** Propuesta de /dsdd sobre el Accordion de producción de Web (v1.0.0), Android e iOS, tomado como inventario de casos. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Accordion agrupa contenido largo en secciones apiladas. Cada sección enseña solo su título, y la persona la abre cuando le interesa: así ve primero el índice de lo que hay y decide qué leer, sin perderse en una página larga. Cada sección es un **AccordionItem**, su parte con contrato propio: una cabecera que se pulsa y un panel con el contenido.

```ejemplo
single: ¿Qué es Coppel Pay?
```

Si el contenido se elige de entre varias vistas del mismo nivel y solo se ve una, son pestañas. Si hay que verlo todo para seguir, no se esconde: va a la vista. Si la sección lleva a otra pantalla, es un enlace.

Esta spec se genera desde `componentes/accordion/accordion.contrato.json`, `componentes/accordion/accordion.guia.md`, `componentes/accordion/accordion.web.md`, `tokens/componentes/accordion.tokens.json`, `componentes/accordion-item/accordion-item.contrato.json`, `componentes/accordion-item/accordion-item.guia.md`, `componentes/accordion-item/accordion-item.web.md`, `tokens/componentes/accordion-item.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- **Preguntas frecuentes:** la pregunta en el título y la respuesta completa en el panel («¿Tienes dudas?» de Coppel Pay; las preguntas de la ayuda sobre cambios y garantías).
- **Especificaciones de un producto:** «Acerca de este producto», con el texto, la tabla de características o la lista de lo que incluye.
- **Filtros de una búsqueda:** cada filtro es una sección («Vendido por», «Contenido», «Material»), con sus casillas o sus chips en el panel. Aquí van abiertas varias a la vez (`config.multiple`).
- **Información legal o de apoyo** que pocas personas necesitan, debajo del contenido principal.

Las secciones de un Accordion se ordenan por lo que más se consulta, no por orden alfabético.

### Cuándo usarlo

```ejemplo
multiple: Vendido por
```

- Para contenido largo que se puede leer por partes, como las preguntas frecuentes o las especificaciones de un producto.
- Títulos que se entienden sin abrir la sección, en oraciones completas («Principales beneficios de Coppel Max»), con mayúscula inicial y sin punto final.
- Una pregunta frecuente por sección: la pregunta en el título y la respuesta completa en el panel.
- `multiple` cuando la persona necesita comparar o combinar secciones, como los filtros de una búsqueda.

### Cuándo no usarlo

```ejemplo
single: Ver más
```

- Para contenido que la persona necesita tener a la vista para terminar su tarea.
- Con enlaces, botones o controles en la cabecera: van dentro del panel.
- Con tantas secciones que haya que abrirlas todas: si todo es importante, va a la vista.
- Para navegar entre pantallas: para eso están los enlaces.

## Anatomía

```ejemplo
single: ¿Qué es Coppel Pay?
```

1. **Contenedor** (`container`): la pila de secciones. Ocupa el ancho de su contenedor y crece hacia abajo al abrir una sección.
2. **Secciones** (`items`): los AccordionItem, uno debajo de otro, sin separación entre ellos. Cada uno tiene su cabecera (título e icono de desplegar) y su panel.
3. **Separador** (`separator`): la línea entre una sección y la siguiente, y debajo de la última, con `accordion.border.default` y `accordion.border-width`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | La pila de secciones. Ocupa el ancho de su contenedor y crece hacia abajo al abrir una sección. |
| `items` | slot | Siempre | No | Las secciones, una debajo de otra: cada una es un AccordionItem, con su cabecera y su panel. |
| `separator` | indicator | Siempre | No | La línea que separa una sección de la siguiente, con accordion.border.default y el grosor accordion.border-width. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, coppel-pay-faq).

### data · lo que muestra o lleva

Sin propiedades en esta parte.

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `value` | list de string | `[]` | `onValueChange` | `items` | Los data.value de las secciones abiertas. La persona abre o cierra una sección al pulsar su cabecera: se emite onValueChange con la lista nueva, y quien usa el componente la guarda. Sin config.multiple, la lista tiene una sección como mucho. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `items` | `accordion-item.size.*` | Alto mínimo de las cabeceras, tamaño del título y del icono, y rellenos, de los tokens accordion-item.size.\*: sm para listas densas en web, md por defecto en web y lg en las apps. Todas las secciones de un Accordion miden lo mismo. |
| `multiple` | boolean | — | `false` | No | — | — | Deja abiertas varias secciones a la vez. Sin él, abrir una cierra la que estuviera abierta. Cualquier sección abierta se puede cerrar: el Accordion puede quedarse con todas cerradas. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `disabled` | boolean | — | `false` | No | — | — | Ninguna sección se puede abrir ni cerrar, y el foco las salta. Las abiertas siguen abiertas. Debe explicarse por qué en la pantalla. Para deshabilitar una sola sección, state.disabled del AccordionItem. Anula: `interactions`, `events.onValueChange`. |

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `presentation` · teclado: `navigate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `headingLevel` | number | — | `3` | No | — | — | Nivel de encabezado de las cabeceras (de 2 a 6), el que les toca en la jerarquía de la página. Así las secciones se encuentran navegando por encabezados. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onValueChange` | event · lleva `list` | — | — | No | — | — | Se emite al abrir o cerrar una sección, con los data.value de todas las abiertas. Es el aviso de cambio de bindings.value. No se emite con state.disabled ni al pulsar una sección deshabilitada. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

Ninguna.

## Partes con contrato propio

### AccordionItem · `accordion-item`

Muestra una sección de un Accordion: una cabecera que se pulsa para abrirla o cerrarla y el panel con su contenido.

> **Borrador.** Propuesta de /dsdd sobre el Accordion de producción de Web (v1.0.0), Android e iOS. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El AccordionItem es una sección de un Accordion: una cabecera con el título y el icono de desplegar, que se pulsa para abrir o cerrar, y el panel con el contenido. **Nunca se usa suelto.** Quien sabe qué secciones están abiertas es el Accordion: la sección solo dice si es una de ellas.

```ejemplo
open: ¿Qué es Coppel Pay?
```

Es **parte del Accordion** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía del Accordion. Su contrato es la API de cada sección, y se lee en la spec y en la ficha del Accordion.

#### Anatomía

```ejemplo
open: Acerca de este producto
```

1. **Cabecera** (`header`): la fila que se pulsa, en todo su ancho, con `accordion-item.header.bg`, `accordion-item.radius` y un alto mínimo de `accordion-item.size.<tamaño>.min-height`.
2. **Título** (`title`): `data.title`, en `accordion-item.header.text`, `accordion-item.font-weight` y `accordion-item.size.<tamaño>.font-size`. Crece hacia abajo si no cabe en una línea; el icono se queda arriba.
3. **Icono de desplegar** (`expand-icon`): `chevron-down` de la librería, en `accordion-item.header.icon` y del tamaño `accordion-item.size.<tamaño>.icon-size`, separado del título `accordion-item.gap`. Gira media vuelta con la sección abierta.
4. **Panel** (`panel`): con `state.open`, el contenido de la sección, debajo de la cabecera, con el relleno `accordion-item.size.<tamaño>.padding-horizontal` a los lados y `panel-padding-bottom` debajo. El contenido lo pone quien usa el componente: el texto escrito directamente en el panel va en `accordion-item.panel.text`, y los componentes que van dentro conservan sus colores.

**Otros tokens del componente.** Tipografía: `accordion-item.font-family`, `accordion-item.line-height`. Movimiento: `accordion-item.transition-easing`. Medidas: `accordion-item.border-width`. Qué pinta cada uno lo dice su descripción en `accordion-item.tokens.json`.

#### Variantes y jerarquías

El AccordionItem no tiene variantes. Su tamaño lo fija el Accordion (`config.size`: `sm`, `md` y `lg`, en `accordion-item.size.*`), y su situación la dan el Accordion (`state.open`) y él mismo (`state.disabled`).

```ejemplo
closed sm: Pequeño
closed md: Mediano
closed lg: Grande
```

En los ejemplos pintados de esta guía, la primera palabra es la situación de la sección (`closed` u `open`), no una variante.

| Tamaño | Alto mínimo | Relleno de la cabecera | Título | Icono |
|---|---|---|---|---|
| `sm` | `accordion-item.size.sm.min-height` | `accordion-item.size.sm.padding-vertical` y `padding-horizontal` | `font-size.body.md` | `size.icon.sm` |
| `md` | `accordion-item.size.md.min-height` | `accordion-item.size.md.padding-vertical` y `padding-horizontal` | `font-size.body.lg` | `size.icon.md` |
| `lg` | `accordion-item.size.lg.min-height` | `accordion-item.size.lg.padding-vertical` y `padding-horizontal` | `font-size.body.lg` | `size.icon.lg` |

#### API

##### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `header` | control | Siempre | Sí | La fila que se pulsa para abrir o cerrar la sección: responde en todo su ancho. Lleva el título y el icono de desplegar, y su alto mínimo es accordion-item.size.\<tamaño>.min-height. |
| `title` | text | Siempre | No | El nombre de la sección, a la izquierda de la cabecera. Es el nombre accesible del botón y va dentro de un encabezado. Crece hacia abajo si no cabe en una línea. |
| `expand-icon` | icon | Siempre | No | El chevron-down de la librería, al final de la cabecera. Gira media vuelta con la sección abierta. Lo pone el componente: no se elige. |
| `panel` | slot | Con `state.open` | No | El contenido de la sección, debajo de la cabecera: un texto, una tabla, una lista de casillas o de chips. Lo pone quien usa el componente. |

##### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, faq-what-is-coppel-pay).

##### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `value` | string | — | — | Sí | — | — | El valor que identifica la sección dentro de su Accordion («what-is»). No se pinta: es lo que recibe onValueChange del Accordion y lo que guarda su bindings.value. |
| `title` | string | — | — | Sí | `title` | — | El título de la sección: una oración completa que se entiende sin abrirla, con mayúscula inicial y sin punto final («¿Qué es Coppel Pay?»). Sin enlaces. |

##### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

##### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `header` | `accordion-item.size.*` | Alto mínimo de la cabecera, tamaño del título y del icono, y rellenos. Lo fija el Accordion con su config.size: todas las secciones miden lo mismo. |

##### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `open` | boolean | — | `false` | No | `panel` | — | Si la sección está abierta: su data.value está en el bindings.value del Accordion. Lo pone el Accordion; no se cambia sección por sección. |
| `disabled` | boolean | — | `false` | No | — | — | Esta sección no se puede abrir ni cerrar, y el foco la salta. Si estaba abierta, sigue abierta. Debe explicarse por qué en la pantalla. Anula: `interactions`. |

##### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `header` | `hover` · `press` · `keyboard-focus` |

##### accessibility · lo que se anuncia

Rol `button` · teclado: `toggle`.

Sin propiedades en esta parte.

##### events · qué avisa

Sin propiedades en esta parte.

##### validation · cómo se valida

No aplica: solo se validan los campos.

##### constraints · reglas que comprueba una máquina

Ninguna.

#### Estados

```ejemplo
closed: Cerrada
open: Abierta
closed hover: Con el cursor
closed press: Pulsada
closed focus: Con foco de teclado
closed disabled: Deshabilitada
```

| Estado | Qué pasa |
|---|---|
| Cerrada | `state.open` en `false`: solo la cabecera, con el icono hacia abajo. |
| Abierta | `state.open` en `true`: el panel se despliega debajo y el icono gira media vuelta. Lo pone el Accordion con su `bindings.value`. |
| Hover y pulsado | En toda la cabecera: se sombrea con `accordion-item.header.bg.hover` y `active`. El título y el icono no cambian de color. |
| Foco de teclado | El anillo `accordion-item.header.focus-ring`, por dentro de la cabecera, del grosor `accordion-item.focus-ring-width`. |
| Deshabilitada | `state.disabled`: título, icono y texto del panel en `text.disabled`, sin interacciones, y el foco la salta. Si estaba abierta, sigue abierta; como su texto pierde contraste, va cerrada salvo que no haya otra opción. Gana al cursor y al pulsado. |

#### Accesibilidad

- La cabecera es un botón (rol `button`) dentro de un encabezado del nivel `accessibility.headingLevel` del Accordion. Su nombre accesible es `data.title`, y su estado, abierto o cerrado.
- El botón controla su panel, y el panel lleva como nombre el título (región con nombre en web).
- Intro o Espacio abren y cierran la sección (`toggle`). Moverse entre cabeceras es del Accordion.
- El icono no se anuncia: el estado lo dice la plataforma.
- Contraste medido con la fórmula de WCAG 2.2: el título y el icono llegan a 7,85:1 como mínimo sobre el sombreado de la cabecera, en Coppel Light y en Coppel Dark, y a 10,06:1 sobre las tres superficies. El anillo de foco, `focus.color.default`, llega a 3:1 sobre las tres superficies (`surface.raised`, `surface.background.subtle` y `surface.background.primary`) en los dos temas: 4,24:1 como mínimo en Coppel Light.
- El texto del panel (`text.body.secondary`) da 8,86:1 sobre `surface.raised`, 6,91:1 sobre `surface.background.subtle` y 5,35:1 sobre `surface.background.primary` en Coppel Light; 6,62:1, 8,49:1 y 6,62:1 en Coppel Dark.
- Lo deshabilitado está exento de contraste (WCAG 1.4.3), y por eso se explica en la pantalla. El texto de un panel abierto y deshabilitado da 2,61:1 sobre `surface.raised` en Coppel Light y 2,55:1 en Dark: si hace falta leerlo, la sección no se deshabilita.
- No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

##### En Web

- **Nivel WCAG:** AA · **Rol:** `button` en la cabecera, dentro de un encabezado del nivel de `headingLevel`; `region` en el panel.

**Atributos ARIA**

- `aria-expanded` y `aria-controls` en `Accordion.ItemTrigger`, y `aria-labelledby` en `Accordion.ItemContent` (los pone Chakra).
- El icono lleva `aria-hidden="true"`.

#### Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `accordion-item.header.bg.default` | color | `action.tertiary.bg.default` | #000000 · 0 % | #000000 · 0 % | — |
| `accordion-item.header.bg.hover` | color | `surface.states.hover-subtle` | #CAD2F3 | #0B1542 | — |
| `accordion-item.header.bg.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | — |
| `accordion-item.header.bg.disabled` | color | `action.tertiary.bg.disabled` | #000000 · 0 % | #000000 · 0 % | — |
| `accordion-item.header.text.default` | color | `text.heading.default` | #081754 | #E3E3E3 | — |
| `accordion-item.header.text.hover` | color | `text.heading.default` | #081754 | #E3E3E3 | — |
| `accordion-item.header.text.active` | color | `text.heading.default` | #081754 | #E3E3E3 | — |
| `accordion-item.header.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `accordion-item.header.border.default` | color | `action.tertiary.border.default` | #000000 · 0 % | #000000 · 0 % | — |
| `accordion-item.header.border.hover` | color | `action.tertiary.border.hover` | #000000 · 0 % | #000000 · 0 % | — |
| `accordion-item.header.border.active` | color | `action.tertiary.border.active` | #000000 · 0 % | #000000 · 0 % | — |
| `accordion-item.header.border.disabled` | color | `action.tertiary.border.disabled` | #000000 · 0 % | #000000 · 0 % | — |
| `accordion-item.header.icon.default` | color | `icon.default` | #081754 | #E3E3E3 | — |
| `accordion-item.header.icon.hover` | color | `icon.default` | #081754 | #E3E3E3 | — |
| `accordion-item.header.icon.active` | color | `icon.default` | #081754 | #E3E3E3 | — |
| `accordion-item.header.icon.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `accordion-item.header.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado, por dentro de la cabecera. |
| `accordion-item.panel.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | Color del texto del panel: más claro que el título, para que se lean como dos niveles. |
| `accordion-item.panel.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | Color del texto del panel de una sección abierta y deshabilitada. |
| `accordion-item.focus-ring-width` | dimension | `focus.width` | 2px | 2px | Grosor del anillo de foco. |
| `accordion-item.radius` | dimension | `rounded.xs` | 4px | 4px | Radio de las esquinas del sombreado y del anillo de foco de la cabecera. |
| `accordion-item.border-width` | dimension | `border-width.none` | 0px | 0px | La cabecera no lleva contorno. |
| `accordion-item.gap` | dimension | `spacing.8` | 8px | 8px | Separación entre el título y el icono de desplegar. |
| `accordion-item.font-family` | fontFamily | `typeface.heading` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Familia del título. |
| `accordion-item.font-weight` | fontWeight | `font-weight.heading` | 600 | 600 | Peso del título: el de los encabezados, 600. |
| `accordion-item.line-height` | number | `line-height.heading` | 1.3 | 1.3 | Interlineado del título, que puede ocupar varias líneas. |
| `accordion-item.transition-duration` | duration | `motion.duration.base` | 200ms | 200ms | Lo que tarda en abrirse o cerrarse el panel y en girar el icono. Con «reducir movimiento», nada se anima. |
| `accordion-item.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | Curva de esa transición. |
| `accordion-item.size.sm.min-height` | dimension | `size.control.sm` | 32px | 32px | Alto mínimo de la cabecera. |
| `accordion-item.size.sm.padding-vertical` | dimension | `spacing.6` | 6px | 6px | Relleno arriba y abajo de la cabecera. |
| `accordion-item.size.sm.padding-horizontal` | dimension | `spacing.8` | 8px | 8px | Relleno a los lados de la cabecera y del panel. |
| `accordion-item.size.sm.font-size` | dimension | `font-size.body.md` | 14px | 14px | Tamaño del título. |
| `accordion-item.size.sm.icon-size` | dimension | `size.icon.sm` | 16px | 16px | Tamaño del icono de desplegar. |
| `accordion-item.size.sm.panel-padding-bottom` | dimension | `spacing.8` | 8px | 8px | Relleno debajo del contenido del panel. |
| `accordion-item.size.md.min-height` | dimension | `size.control.md` | 40px | 40px | Alto mínimo de la cabecera. |
| `accordion-item.size.md.padding-vertical` | dimension | `spacing.8` | 8px | 8px | Relleno arriba y abajo de la cabecera. |
| `accordion-item.size.md.padding-horizontal` | dimension | `spacing.12` | 12px | 12px | Relleno a los lados de la cabecera y del panel. |
| `accordion-item.size.md.font-size` | dimension | `font-size.body.lg` | 16px | 16px | Tamaño del título. |
| `accordion-item.size.md.icon-size` | dimension | `size.icon.md` | 20px | 20px | Tamaño del icono de desplegar. |
| `accordion-item.size.md.panel-padding-bottom` | dimension | `spacing.12` | 12px | 12px | Relleno debajo del contenido del panel. |
| `accordion-item.size.lg.min-height` | dimension | `size.control.lg` | 48px | 48px | Alto mínimo de la cabecera: 48, el área táctil de Android. |
| `accordion-item.size.lg.padding-vertical` | dimension | `spacing.12` | 12px | 12px | Relleno arriba y abajo de la cabecera. |
| `accordion-item.size.lg.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | Relleno a los lados de la cabecera y del panel. |
| `accordion-item.size.lg.font-size` | dimension | `font-size.body.lg` | 16px | 16px | Tamaño del título. |
| `accordion-item.size.lg.icon-size` | dimension | `size.icon.lg` | 24px | 24px | Tamaño del icono de desplegar. |
| `accordion-item.size.lg.panel-padding-bottom` | dimension | `spacing.16` | 16px | 16px | Relleno debajo del contenido del panel. |

#### Implementación en Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.4.0 | 19/12/2026 | DsAccordion.Item de @coppel/dsdd/componentes, sobre el Accordion.Item de Chakra UI v3 (con Accordion.ItemTrigger, Accordion.ItemIndicator y Accordion.ItemContent) y la receta del Accordion |

##### Cómo se llama cada parte del contrato

| Contrato | `DsAccordion.Item` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en `Accordion.Item` |
| `data.value` | `value` |
| `data.title` | `title`: el texto de la cabecera, que es su nombre accesible. Sin título, la sección avisa en la consola |
| `config.size` | No es una prop de la sección: la pone el `size` del `DsAccordion`, igual en todas |
| `state.open` | No es una prop de la sección: está abierta si su `value` está en el `value` del `DsAccordion` |
| `state.disabled` | `disabled`: su cabecera no responde y el foco la salta; si estaba abierta, sigue abierta |

##### Área táctil y texto

- **Área de pulsación:** toda la cabecera, de lado a lado, y nunca menos de 24 × 24 px, el mínimo de WCAG 2.5.8.
- El título crece hacia abajo si aumenta el tamaño de letra del navegador.

##### Reglas de la plataforma

- `Accordion.ItemTrigger` es el botón: lleva el título y el `Accordion.ItemIndicator` con el `chevron-down` de la biblioteca (uno de los trazados que el paquete lleva por dentro), que gira con `[data-state=open]`.
- El sombreado de hover y pulsado es el fondo de la cabecera, con `accordion-item.header.bg.hover` y `active`, y `accordion-item.radius`.
- El anillo de foco es `outline` con `outline-offset` negativo, para que quede por dentro: `accordion-item.header.focus-ring` y `accordion-item.focus-ring-width`, solo con `:focus-visible`.

#### Ejemplos de uso

##### Una sección deshabilitada

```
import { DsAccordion } from '@coppel/dsdd/componentes'

<DsAccordion defaultValue={['what-is']}>
  <DsAccordion.Item value="what-is" title="¿Qué es Coppel Pay?" data-testid="faq-what-is-coppel-pay">…</DsAccordion.Item>
  <DsAccordion.Item value="limit" title="¿Cuál es mi límite de compra?" disabled>…</DsAccordion.Item>
</DsAccordion>
```

#### Traducción a Figma

Component set `.AccordionItem`, en la página de `Accordion`: el punto delante lo saca del panel de recursos, porque no se usa suelto.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `open` | variante | `false` · `true` | `state.open` |
| `state` | variante | los estados de la plataforma | interactions |
| `title` | texto | — | `data.title` |

**Sin propiedad propia en Figma:**

- `state.disabled`: es el valor `disabled` de la variante `state`
- `data.value`: no tiene parte, no se pinta

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `accordion-item`: 46 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

#### Reglas: siempre y nunca

##### Siempre

- Siempre dentro de un Accordion, aunque tenga una sola sección.
- Un data.value único dentro de su Accordion.

##### Nunca

- Suelto, fuera de un Accordion.
- Una cabecera sin título: el título es su nombre accesible.

#### Decisiones

- 14/11/2026 · Es parte del Accordion (`"partOf": "accordion"`): no tiene página ni spec propias, y su guía no lleva Uso, como el Radio en el RadioGroup.
- 14/11/2026 · El valor que identifica cada sección es `data.value`, obligatorio y sin `part`: no se pinta. Es el `value` de `Accordion.Item` en Chakra y el `id` de `Disclosure` en React Aria.
- 14/11/2026 · `state.open` lo pone el Accordion, como `state.checked` en el Radio: la sección no guarda si está abierta.
- 14/11/2026 · El anillo de foco va por dentro de la cabecera: por fuera pisaría el separador y la sección vecina.
- 14/11/2026 · El panel no tiene tokens de texto: su contenido son otros componentes (Text, una tabla, un CheckboxGroup, chips) con los suyos. El AccordionItem solo pone su relleno.
- 14/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 16/12/2026 · **El texto del panel lleva su token, `accordion-item.panel.text`** (CDS-T76, evaluación de Iván). Sustituye a la decisión del 14/11/2026, «el panel no tiene tokens de texto»: sin token, el texto heredaba el color del título y los dos niveles se leían igual, también al deshabilitar. Va en `text.body.secondary`, y en `text.disabled` con la sección deshabilitada. Solo da color al texto escrito en el panel: un componente que va dentro conserva los suyos.

#### Preguntas abiertas

Ninguna.

#### Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 16/12/2026 | Beta | El texto del panel, en su token `accordion-item.panel.text`: más claro que el título, y en gris al deshabilitar (CDS-T76) |
| 0.4.0 | 19/12/2026 | Beta | El componente React del paquete, `DsAccordion.Item` de `@coppel/dsdd/componentes` (CDS-T116 F5): `value`, `title` y `disabled`; el tamaño y si está abierta los pone el `DsAccordion` |

#### Contrato completo · JSON

Contenido íntegro de `componentes/accordion-item/accordion-item.contrato.json`, con SHA-1 `5421b2046ecc94dddb1330d68dbfb971e644e3ba`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "accordion-item",
  "name": "AccordionItem",
  "version": "0.3.0",
  "category": "containers",
  "description": "Muestra una sección de un Accordion: una cabecera que se pulsa para abrirla o cerrarla y el panel con su contenido.",
  "partOf": "accordion",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "beta"
  },
  "anatomy": [
    {
      "name": "header",
      "kind": "control",
      "required": true,
      "interactive": true,
      "description": "La fila que se pulsa para abrir o cerrar la sección: responde en todo su ancho. Lleva el título y el icono de desplegar, y su alto mínimo es accordion-item.size.<tamaño>.min-height."
    },
    {
      "name": "title",
      "kind": "text",
      "required": true,
      "description": "El nombre de la sección, a la izquierda de la cabecera. Es el nombre accesible del botón y va dentro de un encabezado. Crece hacia abajo si no cabe en una línea."
    },
    {
      "name": "expand-icon",
      "kind": "icon",
      "required": true,
      "description": "El chevron-down de la librería, al final de la cabecera. Gira media vuelta con la sección abierta. Lo pone el componente: no se elige."
    },
    {
      "name": "panel",
      "kind": "slot",
      "presentWhen": "state.open",
      "description": "El contenido de la sección, debajo de la cabecera: un texto, una tabla, una lista de casillas o de chips. Lo pone quien usa el componente."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, faq-what-is-coppel-pay)."
  },
  "data": [
    {
      "name": "value",
      "type": "string",
      "required": true,
      "description": "El valor que identifica la sección dentro de su Accordion («what-is»). No se pinta: es lo que recibe onValueChange del Accordion y lo que guarda su bindings.value."
    },
    {
      "name": "title",
      "type": "string",
      "required": true,
      "part": "title",
      "description": "El título de la sección: una oración completa que se entiende sin abrirla, con mayúscula inicial y sin punto final («¿Qué es Coppel Pay?»). Sin enlaces."
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "size",
      "type": "enum",
      "values": [
        "sm",
        "md",
        "lg"
      ],
      "default": "md",
      "part": "header",
      "tokens": [
        "accordion-item.size.*"
      ],
      "description": "Alto mínimo de la cabecera, tamaño del título y del icono, y rellenos. Lo fija el Accordion con su config.size: todas las secciones miden lo mismo."
    }
  ],
  "state": [
    {
      "name": "open",
      "type": "boolean",
      "default": false,
      "part": "panel",
      "description": "Si la sección está abierta: su data.value está en el bindings.value del Accordion. Lo pone el Accordion; no se cambia sección por sección."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "Esta sección no se puede abrir ni cerrar, y el foco la salta. Si estaba abierta, sigue abierta. Debe explicarse por qué en la pantalla.",
      "overrides": [
        "interactions"
      ]
    }
  ],
  "interactions": {
    "header": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "button",
    "keyboard": [
      "toggle"
    ],
    "properties": []
  },
  "events": [],
  "constraints": [],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Siempre dentro de un Accordion, aunque tenga una sola sección.",
      "Un data.value único dentro de su Accordion."
    ],
    "never": [
      "Suelto, fuera de un Accordion.",
      "Una cabecera sin título: el título es su nombre accesible."
    ]
  }
}
```

## Variantes y jerarquías

El Accordion no tiene variantes: todas las secciones tienen la misma jerarquía. Cambian su tamaño (`config.size`: `sm`, `md` y `lg`) y si admite varias secciones abiertas (`config.multiple`).

```ejemplo
single sm: Pequeño
single md: Mediano
single lg: Grande
```

En los ejemplos pintados de esta guía, la primera palabra es la situación del Accordion (`single`, una sección abierta como mucho, o `multiple`, varias), no una variante.

| Tamaño | Alto mínimo de la cabecera | Título | Cuándo |
|---|---|---|---|
| `sm` | `accordion-item.size.sm.min-height` | `font-size.body.md` | Listas densas en web, como los filtros de una columna lateral. |
| `md` | `accordion-item.size.md.min-height` | `font-size.body.lg` | Por defecto en web. |
| `lg` | `accordion-item.size.lg.min-height` | `font-size.body.lg` | Por defecto en Android e iOS: la cabecera mide su área táctil. |

**Cuántas secciones.** Sin un máximo fijo: con más de diez, se reparten en varios Accordion, cada uno con su título. Para que entren todas abiertas, `config.multiple` y sus valores en `bindings.value`: no hace falta una variante.

**Para qué sirve deshabilitar.** Para una sección que existe y todavía no toca, como «Forma de pago» antes de elegir la entrega: se ve que está, y la pantalla dice qué falta para abrirla. Si no se va a poder abrir nunca, no se enseña.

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

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `accordion.border.default` | color | `border.subtle` | #C9C9C9 | #4A4A4A | Separador. Decorativo: la estructura la dicen las cabeceras, nunca solo la línea. |
| `accordion.border-width` | dimension | `border-width.1` | 1px | 1px | Grosor del separador. |

## Contenido

El contrato no fija límites de texto.

## Accesibilidad

- Es el patrón «Accordion» de las prácticas de WAI-ARIA: cada cabecera es un botón dentro de un encabezado, con su estado abierto o cerrado, y controla su panel.
- El contenedor no se anuncia (rol `presentation` en el contrato): lo que se anuncia son las cabeceras, con su título, su estado y su nivel de encabezado (`accessibility.headingLevel`), para que se encuentren navegando por encabezados.
- El estado no se mete en el nombre: el título es el nombre, y «abierto» o «cerrado» lo dice el estado de cada plataforma. Así no se repite al leerlo.
- Teclado: Tab pasa de una cabecera a la siguiente y entra en el panel abierto; Intro o Espacio abren y cierran (`toggle`, del AccordionItem). Las flechas arriba y abajo, Inicio y Fin mueven el foco entre cabeceras (`navigate`).
- El título y el icono no dependen del color: el icono gira con la sección abierta y el lector de pantalla dice el estado.
- Contraste medido con la fórmula de WCAG 2.2, sobre `surface.raised`, `surface.background.subtle` y `surface.background.primary`: el título, 10,06:1 como mínimo en Coppel Light y 10,58:1 en Coppel Dark; el icono, lo mismo. Sobre el sombreado de la cabecera, 7,85:1 en Light y 10,77:1 en Dark. El separador es decorativo (WCAG 1.4.11 no se aplica): la estructura la dicen las cabeceras.
- Con «reducir movimiento», el panel y el icono cambian al momento, sin animación.
- Está medido el contraste, con los semánticos de la fuente. No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

### En Web

- **Nivel WCAG:** AA · **Rol:** el contenedor no lleva rol; cada cabecera es un `button` dentro de un encabezado.

**Interacción con teclado**

- Tab pasa de una cabecera a la siguiente y entra en el contenido del panel abierto; salta las cabeceras deshabilitadas.
- Intro o Espacio abren y cierran la sección con foco.
- Flechas arriba y abajo mueven el foco a la cabecera anterior o siguiente; Inicio y Fin, a la primera y a la última (lo hace Chakra).

**Lector de pantalla**

- Cada cabecera se anuncia con su título, su nivel de encabezado y su estado: «expandido» o «contraído».

**Atributos ARIA**

- `aria-expanded` y `aria-controls` en cada botón, y `role="region"` con `aria-labelledby` en cada panel (los pone Chakra).
- `disabled` en el botón de una sección deshabilitada, o de todas con `state.disabled`.

## Reglas: siempre y nunca

### Siempre

- Para contenido largo que se puede leer por partes, como las preguntas frecuentes o las especificaciones de un producto.
- Títulos que se entienden sin abrir la sección, en oraciones completas («Principales beneficios de Coppel Max»), con mayúscula inicial y sin punto final.
- Una pregunta frecuente por sección: la pregunta en el título y la respuesta completa en el panel.
- multiple cuando la persona necesita comparar o combinar secciones, como los filtros de una búsqueda.

### Nunca

- Para contenido que la persona necesita tener a la vista para terminar su tarea.
- Con enlaces, botones o controles en la cabecera: van dentro del panel.
- Con tantas secciones que haya que abrirlas todas: si todo es importante, va a la vista.
- Para navegar entre pantallas: para eso están los enlaces.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.4.0 | 19/12/2026 | DsAccordion de @coppel/dsdd/componentes, sobre el Accordion de Chakra UI v3 (Root, Item, ItemTrigger, ItemIndicator e ItemContent) con una receta propia del DS |

#### Cómo se llama cada parte del contrato

| Contrato | `DsAccordion` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en `Accordion.Root` |
| `bindings.value` | `value` (controlado) o `defaultValue` (no controlado): la lista de los `value` de las secciones abiertas. Sin `multiple`, si llegan varias se abre la primera y se avisa en la consola |
| `config.size` | `size` (receta del DS): lo toman todas las secciones |
| `config.multiple` | `multiple` |
| `state.disabled` | `disabled`: ninguna cabecera responde y el foco las salta; las abiertas siguen abiertas |
| `accessibility.headingLevel` | `headingLevel`, de 2 a 6 (3 por defecto): cada cabecera va dentro de un `h2` a `h6`. Un nivel fuera de rango se lleva al más cercano y se avisa en la consola |
| `events.onValueChange` | `onValueChange(valores)`, con la lista nueva de secciones abiertas. No se emite con `disabled` ni al pulsar una sección deshabilitada |

#### Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `defaultValue` | `string[]` | `[]` | `bindings.value` sin controlar: las secciones abiertas al empezar. |

- `collapsible` va siempre en `Accordion.Root`: en Chakra, sin él, la sección abierta de un Accordion sin `multiple` no se puede cerrar, y el contrato dice que cualquier sección se cierra.

#### Área táctil y texto

- **Área de pulsación:** cada cabecera responde en toda su fila, y su área nunca baja de 24 × 24 px, el mínimo de WCAG 2.5.8. Mide todo el ancho por `accordion-item.size.<tamaño>.min-height`.
- Los títulos crecen hacia abajo si aumenta el tamaño de letra del navegador; la cabecera crece con ellos.

#### Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `accordion.*` y `accordion-item.*`; nunca un color suelto.
- Un `DsAccordion.Item` siempre va dentro de un `DsAccordion`: fuera de él no pinta nada y avisa en la consola.
- El separador es el borde inferior de cada sección, con `accordion.border.default` y `accordion.border-width`.
- El chevron gira en `accordion-item.transition-duration` con `accordion-item.transition-easing`, y el panel aparece con un fundido de la misma duración (una transición de opacidad que arranca de `@starting-style`). Con `prefers-reduced-motion: reduce`, sin transiciones.

## Ejemplos de uso

#### Uso

```
import { DsAccordion } from '@coppel/dsdd/componentes'

const [abiertas, setAbiertas] = useState([])

<DsAccordion value={abiertas} onValueChange={setAbiertas} data-testid="coppel-pay-faq">
  <DsAccordion.Item value="what-is" title="¿Qué es Coppel Pay?">
    <p>Coppel Pay es la forma de pagar a plazos en tiendas en línea…</p>
  </DsAccordion.Item>
  <DsAccordion.Item value="who" title="¿Quién puede comprar con Coppel Pay?">…</DsAccordion.Item>
</DsAccordion>
```

#### Filtros, varios abiertos

```
import { DsAccordion } from '@coppel/dsdd/componentes'

<DsAccordion multiple size="sm" headingLevel={2} defaultValue={['seller']}>
  <DsAccordion.Item value="seller" title="Vendido por">…</DsAccordion.Item>
  <DsAccordion.Item value="content" title="Contenido">…</DsAccordion.Item>
</DsAccordion>
```

## Traducción a Figma

Component set `Accordion`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `value` | variante | valores de ejemplo | `bindings.value` |
| `disabled` | variante | `false` · `true` | `state.disabled` |

**Sin propiedad propia en Figma:**

- `config.multiple`: no tiene parte, no cambia el dibujo

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `accordion`: 2 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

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

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 16/12/2026 | Beta | El texto de las secciones, más claro que el título (CDS-T76) |
| 0.4.0 | 19/12/2026 | Beta | El componente React del paquete, `DsAccordion` de `@coppel/dsdd/componentes` (CDS-T116 F5): `value` controlado y no controlado con `defaultValue` (solo en web), `headingLevel` resuelto con un `h2` a `h6` alrededor de cada cabecera, y el panel con un fundido que se anula con «reducir movimiento» |

## Contrato completo · JSON

Contenido íntegro de `componentes/accordion/accordion.contrato.json`, con SHA-1 `4f493c8928861925661e106ca74ca63534c397ad`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "accordion",
  "name": "Accordion",
  "version": "0.3.0",
  "category": "containers",
  "description": "Agrupa contenido largo en secciones apiladas que la persona abre y cierra desde su cabecera, para ver solo lo que le interesa.",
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
      "description": "La pila de secciones. Ocupa el ancho de su contenedor y crece hacia abajo al abrir una sección."
    },
    {
      "name": "items",
      "kind": "slot",
      "required": true,
      "description": "Las secciones, una debajo de otra: cada una es un AccordionItem, con su cabecera y su panel."
    },
    {
      "name": "separator",
      "kind": "indicator",
      "required": true,
      "description": "La línea que separa una sección de la siguiente, con accordion.border.default y el grosor accordion.border-width."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, coppel-pay-faq)."
  },
  "data": [],
  "bindings": [
    {
      "name": "value",
      "type": "list",
      "items": "string",
      "default": [],
      "changeEvent": "onValueChange",
      "part": "items",
      "description": "Los data.value de las secciones abiertas. La persona abre o cierra una sección al pulsar su cabecera: se emite onValueChange con la lista nueva, y quien usa el componente la guarda. Sin config.multiple, la lista tiene una sección como mucho."
    }
  ],
  "config": [
    {
      "name": "size",
      "type": "enum",
      "values": [
        "sm",
        "md",
        "lg"
      ],
      "default": "md",
      "part": "items",
      "tokens": [
        "accordion-item.size.*"
      ],
      "description": "Alto mínimo de las cabeceras, tamaño del título y del icono, y rellenos, de los tokens accordion-item.size.*: sm para listas densas en web, md por defecto en web y lg en las apps. Todas las secciones de un Accordion miden lo mismo."
    },
    {
      "name": "multiple",
      "type": "boolean",
      "default": false,
      "description": "Deja abiertas varias secciones a la vez. Sin él, abrir una cierra la que estuviera abierta. Cualquier sección abierta se puede cerrar: el Accordion puede quedarse con todas cerradas."
    }
  ],
  "state": [
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "Ninguna sección se puede abrir ni cerrar, y el foco las salta. Las abiertas siguen abiertas. Debe explicarse por qué en la pantalla. Para deshabilitar una sola sección, state.disabled del AccordionItem.",
      "overrides": [
        "interactions",
        "events.onValueChange"
      ]
    }
  ],
  "interactions": {},
  "accessibility": {
    "role": "presentation",
    "keyboard": [
      "navigate"
    ],
    "properties": [
      {
        "name": "headingLevel",
        "type": "number",
        "default": 3,
        "description": "Nivel de encabezado de las cabeceras (de 2 a 6), el que les toca en la jerarquía de la página. Así las secciones se encuentran navegando por encabezados."
      }
    ]
  },
  "events": [
    {
      "name": "onValueChange",
      "type": "event",
      "payload": "list",
      "description": "Se emite al abrir o cerrar una sección, con los data.value de todas las abiertas. Es el aviso de cambio de bindings.value. No se emite con state.disabled ni al pulsar una sección deshabilitada."
    }
  ],
  "constraints": [],
  "rules": {
    "always": [
      "Para contenido largo que se puede leer por partes, como las preguntas frecuentes o las especificaciones de un producto.",
      "Títulos que se entienden sin abrir la sección, en oraciones completas («Principales beneficios de Coppel Max»), con mayúscula inicial y sin punto final.",
      "Una pregunta frecuente por sección: la pregunta en el título y la respuesta completa en el panel.",
      "multiple cuando la persona necesita comparar o combinar secciones, como los filtros de una búsqueda."
    ],
    "never": [
      "Para contenido que la persona necesita tener a la vista para terminar su tarea.",
      "Con enlaces, botones o controles en la cabecera: van dentro del panel.",
      "Con tantas secciones que haya que abrirlas todas: si todo es importante, va a la vista.",
      "Para navegar entre pantallas: para eso están los enlaces."
    ]
  }
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/accordion/accordion.contrato.json` | `4f493c8928861925661e106ca74ca63534c397ad` |
| `componentes/accordion/accordion.guia.md` | `c03515ec66927ba269320e33cf251feed89d1767` |
| `componentes/accordion/accordion.web.md` | `ccf4923d59fa0d248a7a133c198074aff4bfb959` |
| `tokens/componentes/accordion.tokens.json` | `27a6b4842c9bbbd665b921dccb45b95170b85102` |
| `componentes/accordion-item/accordion-item.contrato.json` | `5421b2046ecc94dddb1330d68dbfb971e644e3ba` |
| `componentes/accordion-item/accordion-item.guia.md` | `ec94d458d85610a61d369eebf79fda90e468fc88` |
| `componentes/accordion-item/accordion-item.web.md` | `16218ba39743f8fd439200bfdbb18f17a195cb3d` |
| `tokens/componentes/accordion-item.tokens.json` | `f93f691947893bb8120aeaf553faaa6bbfd8c512` |
