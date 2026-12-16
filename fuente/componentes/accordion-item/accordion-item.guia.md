# AccordionItem

## Definición

> **Borrador.** Propuesta de /dsdd sobre el Accordion de producción de Web (v1.0.0), Android e iOS. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El AccordionItem es una sección de un Accordion: una cabecera con el título y el icono de desplegar, que se pulsa para abrir o
cerrar, y el panel con el contenido. **Nunca se usa suelto.** Quien sabe qué secciones están abiertas es el Accordion: la sección
solo dice si es una de ellas.

```ejemplo
open: ¿Qué es Coppel Pay?
```

Es **parte del Accordion** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía del Accordion. Su contrato
es la API de cada sección, y se lee en la spec y en la ficha del Accordion.

## Variantes y jerarquías

El AccordionItem no tiene variantes. Su tamaño lo fija el Accordion (`config.size`: `sm`, `md` y `lg`, en `accordion-item.size.*`),
y su situación la dan el Accordion (`state.open`) y él mismo (`state.disabled`).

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

## Anatomía

```ejemplo
open: Acerca de este producto
```

1. **Cabecera** (`header`): la fila que se pulsa, en todo su ancho, con `accordion-item.header.bg`, `accordion-item.radius` y un alto mínimo de `accordion-item.size.<tamaño>.min-height`.
2. **Título** (`title`): `data.title`, en `accordion-item.header.text`, `accordion-item.font-weight` y `accordion-item.size.<tamaño>.font-size`. Crece hacia abajo si no cabe en una línea; el icono se queda arriba.
3. **Icono de desplegar** (`expand-icon`): `chevron-down` de la librería, en `accordion-item.header.icon` y del tamaño `accordion-item.size.<tamaño>.icon-size`, separado del título `accordion-item.gap`. Gira media vuelta con la sección abierta.
4. **Panel** (`panel`): con `state.open`, el contenido de la sección, debajo de la cabecera, con el relleno `accordion-item.size.<tamaño>.padding-horizontal` a los lados y `panel-padding-bottom` debajo. El contenido lo pone quien usa el componente: el texto escrito directamente en el panel va en `accordion-item.panel.text`, y los componentes que van dentro conservan sus colores.

**Otros tokens del componente.** Tipografía: `accordion-item.font-family`, `accordion-item.line-height`. Movimiento: `accordion-item.transition-easing`. Medidas: `accordion-item.border-width`. Qué pinta cada uno lo dice su descripción en `accordion-item.tokens.json`.

## Estados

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

## Accesibilidad

- La cabecera es un botón (rol `button`) dentro de un encabezado del nivel `accessibility.headingLevel` del Accordion. Su nombre accesible es `data.title`, y su estado, abierto o cerrado.
- El botón controla su panel, y el panel lleva como nombre el título (región con nombre en web).
- Intro o Espacio abren y cierran la sección (`toggle`). Moverse entre cabeceras es del Accordion.
- El icono no se anuncia: el estado lo dice la plataforma.
- Contraste medido con la fórmula de WCAG 2.2: el título y el icono llegan a 7,85:1 como mínimo sobre el sombreado de la cabecera, en Coppel Light y en Coppel Dark, y a 10,06:1 sobre las tres superficies. El anillo de foco, `focus.color.default`, llega a 3:1 sobre las tres superficies (`surface.raised`, `surface.background.subtle` y `surface.background.primary`) en los dos temas: 4,24:1 como mínimo en Coppel Light.
- El texto del panel (`text.body.secondary`) da 8,86:1 sobre `surface.raised`, 6,91:1 sobre `surface.background.subtle` y 5,35:1 sobre `surface.background.primary` en Coppel Light; 6,62:1, 8,49:1 y 6,62:1 en Coppel Dark.
- Lo deshabilitado está exento de contraste (WCAG 1.4.3), y por eso se explica en la pantalla. El texto de un panel abierto y deshabilitado da 2,61:1 sobre `surface.raised` en Coppel Light y 2,55:1 en Dark: si hace falta leerlo, la sección no se deshabilita.
- No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 14/11/2026 · Es parte del Accordion (`"partOf": "accordion"`): no tiene página ni spec propias, y su guía no lleva Uso, como el Radio en el RadioGroup.
- 14/11/2026 · El valor que identifica cada sección es `data.value`, obligatorio y sin `part`: no se pinta. Es el `value` de `Accordion.Item` en Chakra y el `id` de `Disclosure` en React Aria.
- 14/11/2026 · `state.open` lo pone el Accordion, como `state.checked` en el Radio: la sección no guarda si está abierta.
- 14/11/2026 · El anillo de foco va por dentro de la cabecera: por fuera pisaría el separador y la sección vecina.
- 14/11/2026 · El panel no tiene tokens de texto: su contenido son otros componentes (Text, una tabla, un CheckboxGroup, chips) con los suyos. El AccordionItem solo pone su relleno.
- 14/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 16/12/2026 · **El texto del panel lleva su token, `accordion-item.panel.text`** (CDS-T76, evaluación de Iván). Sustituye a la decisión del 14/11/2026, «el panel no tiene tokens de texto»: sin token, el texto heredaba el color del título y los dos niveles se leían igual, también al deshabilitar. Va en `text.body.secondary`, y en `text.disabled` con la sección deshabilitada. Solo da color al texto escrito en el panel: un componente que va dentro conserva los suyos.
