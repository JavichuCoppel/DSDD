# Checkbox · Web

**Versión del contrato:** 0.3.3 · **Categoría:** inputs · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Permite marcar o desmarcar una opción independiente de las demás, con su etiqueta, su texto de ayuda y su error.

> **Borrador.** Propuesta de /dsdd sobre el Checkbox v2.1.1 de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Checkbox permite marcar o desmarcar una opción independiente de las demás: marcar una no cambia ninguna otra. Se usa para aceptar algo («Acepto los términos y condiciones») o para elegir varias cosas de una lista.

```ejemplo
checked helper: Acepto los términos y condiciones
```

Si solo se puede elegir una opción entre varias, es un radio. Si el cambio surte efecto al momento, sin enviar nada, es un interruptor. El grupo de casillas, con su casilla madre a medias, es el CheckboxGroup: este es la casilla suelta, la misma que el grupo usa en cada opción.

Esta spec se genera desde `componentes/checkbox/checkbox.contrato.json`, `componentes/checkbox/checkbox.guia.md`, `componentes/checkbox/checkbox.web.md`, `tokens/componentes/checkbox.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- Aceptar los términos de una compra o de un registro, con `config.required` y su `data.errorText`.
- Elegir preferencias que se guardan al enviar un formulario: «Guardar para futuras compras».
- Elegir varios elementos de una lista, como filtros, cada uno con su casilla.
- La casilla que agrupa otras, a medias (`state.indeterminate`) cuando solo parte de ellas están marcadas.
- Revelar debajo uno o dos campos opcionales relacionados mientras está marcada, como «Agregar instrucciones de entrega», que enseña un TextArea. Los campos los compone la pantalla y no son parte del Checkbox: van justo después de la casilla en el orden de lectura y no revelan otros a su vez.

### Cuándo usarlo

```ejemplo
checked: Guardar para futuras compras
```

- Una casilla por opción independiente: marcar una no cambia las demás.
- La etiqueta dice la opción en positivo y sin punto final.
- Toda la fila se pulsa, no solo la casilla.
- `state.indeterminate` solo en la casilla que agrupa otras, cuando solo parte de ellas están marcadas.
- `config.required` con su `data.errorText` cuando hay que marcarla para continuar.

### Cuándo no usarlo

```ejemplo
unchecked: No quiero recibir correos
```

- Para elegir una sola opción entre varias: eso es un radio.
- Para activar algo que surte efecto al momento: eso es un interruptor.
- Una etiqueta en negativo («No quiero recibir correos»).
- El color como única señal del error: `data.errorText` lo dice con palabras.
- `disabled` sin explicar en la pantalla por qué.

## Anatomía

```ejemplo
checked helper: Etiqueta
```

1. **Contenedor** (`container`): la fila entera. Se pulsa en cualquier punto, no solo en la casilla.
2. **Casilla** (`box`): la caja, con `checkbox.<situación>.bg`, `checkbox.<situación>.border`, `checkbox.radius` y `checkbox.border-width`.
3. **Marca** (`checkmark`): el ✓, con `bindings.checked`. La dibuja el componente con trazo, en `checkbox.<situación>.icon` y `checkbox.mark-width`.
4. **Marca parcial** (`indeterminate-mark`): el –, con `state.indeterminate`. Sustituye a la marca.
5. **Etiqueta** (`label`): `data.label`, en `checkbox.label.text`. Con `config.labelHidden` no se ve.
6. **Texto de ayuda** (`helper-text`): opcional, con `data.helperText`. Va debajo de la etiqueta, alineado con ella.
7. **Texto de error** (`error-text`): `data.errorText`, con `state.invalid`. Ocupa el lugar del texto de ayuda.

**Otros tokens del componente.** Tipografía: `checkbox.helper-font-size`, `checkbox.font-family`, `checkbox.font-weight`, `checkbox.line-height`. Movimiento: `checkbox.transition-duration`, `checkbox.transition-easing`. Medidas: `checkbox.text-gap`. Color: `checkbox.helper.text.default`, `checkbox.helper.text.disabled`, `checkbox.error.text.default`. Qué pinta cada uno lo dice su descripción en `checkbox.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | Sí | La fila entera: casilla y etiqueta. Se pulsa en cualquier punto, no solo en la casilla. |
| `box` | control | Siempre | No | La caja con contorno, relleno y radio por token. Cambia con bindings.checked, state.invalid y state.disabled. |
| `checkmark` | indicator | Con `bindings.checked` | No | El ✓ dentro de la casilla. La dibuja el componente con trazo: no es un icono de la librería. |
| `indeterminate-mark` | indicator | Con `state.indeterminate` | No | El – que sustituye al ✓ cuando la casilla está a medias. También la dibuja el componente. |
| `label` | text | Siempre | No | El texto de la opción, a la derecha de la casilla. Con config.labelHidden no se ve, pero sigue siendo el nombre accesible. |
| `helper-text` | text | Con `data.helperText` | No | Texto de apoyo debajo de la etiqueta, alineado con ella. |
| `error-text` | text | Con `state.invalid` | No | Qué falta o qué está mal, en el lugar del texto de ayuda. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, checkout-terms).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `value` | string | — | — | No | — | — | El valor que identifica la casilla dentro de un CheckboxGroup («mon»). No se pinta: es lo que el grupo guarda en su bindings.value cuando la casilla está marcada. Suelta, no hace falta. |
| `label` | string | — | — | Sí | `label` | — | Texto de la opción, en positivo y sin punto final («Acepto los términos y condiciones»). |
| `helperText` | string | — | — | No | `helper-text` | — | Texto de ayuda: amplía la etiqueta cuando hace falta. |
| `errorText` | string | — | — | No | `error-text` | — | Qué tiene que hacer la persona para corregir el error. Sustituye a helperText mientras state.invalid es true. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `checked` | boolean | `false` | `onCheckedChange` | `box` | Si la opción está marcada. La persona la cambia al pulsar la fila: se emite onCheckedChange con el valor nuevo, y quien usa el componente lo guarda. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `box` | `checkbox.size.*` | Tamaño de la casilla y de la etiqueta. Las medidas salen de los tokens checkbox.size.\*. |
| `labelHidden` | boolean | — | `false` | No | `label` | — | Oculta la etiqueta. data.label sigue siendo obligatoria y pasa a ser solo el nombre accesible. |
| `required` | boolean | — | `false` | No | — | — | Hay que marcarla para continuar, como aceptar unos términos. La comprobación la describe validation. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `indeterminate` | boolean | — | `false` | No | `box` | — | A medias: pinta marca-parcial en vez de marca. Lo declara quien usa el componente, normalmente una casilla que agrupa otras cuando solo parte de ellas están marcadas. |
| `invalid` | boolean | — | `false` | No | `box` | — | Hay un error: la casilla pasa a los tokens de error y data.errorText sustituye al texto de ayuda. |
| `disabled` | boolean | — | `false` | No | — | — | No se puede cambiar. Debe explicarse por qué en la pantalla. Anula: `interactions`, `events.onCheckedChange`, `state.invalid`. |

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `container` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `checkbox` · teclado: `toggle`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | — | — | Nombre accesible cuando tiene que ser distinto de data.label. |
| `hint` | string | — | — | No | — | — | Pista adicional que no está en la pantalla. Si hay helperText o errorText, ya se anuncian. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onCheckedChange` | event · lleva `boolean` | — | — | No | — | — | Se emite al pulsar la fila, con el valor nuevo de checked. Es el aviso de cambio de bindings.checked. No se emite con disabled. |

### validation · cómo se valida

Comprueba `required`. Enseña el error al `submit`, activa `state.invalid` y lo explica con `data.errorText`.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `state.invalid` = `true` | que esté `data.errorText` | error | Un error necesita su texto: data.errorText dice qué hacer. |
| `config.required` = `true` | que esté `data.errorText` | warning | Una casilla obligatoria necesita el texto que se enseña si no se marca. |

## Variantes y jerarquías

El Checkbox no tiene variantes: todas las casillas tienen la misma jerarquía. Cambian su tamaño (`config.size`: `sm`, `md` y `lg`) y su situación (`bindings.checked`, `state.indeterminate`, `state.invalid` y `state.disabled`).

```ejemplo
checked sm: Pequeño
checked md: Mediano
checked lg: Grande
```

En los ejemplos pintados de esta guía, la primera palabra es la situación de la casilla (`unchecked`, `checked`, `indeterminate`, `invalid` o `checked-invalid`), no una variante.

| Tamaño | Casilla | Etiqueta | Cuándo |
|---|---|---|---|
| `sm` | `checkbox.size.sm.box` | `font-size.body.md` | Listas densas, como filtros. |
| `md` | `checkbox.size.md.box` | `font-size.body.lg` | Por defecto, en formularios. |
| `lg` | `checkbox.size.lg.box` | `font-size.body.lg` | Cuando la casilla tiene que destacar, como la aceptación de términos en móvil. |

## Estados

```ejemplo
unchecked: Sin marcar
checked: Marcada
indeterminate: A medias
invalid: Con error
unchecked hover: Con el cursor
checked focus: Con foco
checked disabled: Deshabilitada
```

| Estado | Qué pasa |
|---|---|
| Sin marcar | `bindings.checked` en `false`: la casilla vacía, con el contorno `checkbox.unchecked.border.default`. |
| Marcada | `bindings.checked` en `true`: la casilla rellena y la marca. Al pulsar la fila se emite `onCheckedChange` con el valor nuevo. |
| A medias | `state.indeterminate`: el relleno de marcada y la marca parcial. Lo declara quien usa el componente; al pulsar, la persona la marca. |
| Error | `state.invalid`: contorno o relleno de error y `data.errorText` en lugar del texto de ayuda. |
| Deshabilitada | `state.disabled`: gris, sin interacciones ni `onCheckedChange`. Gana a todas las demás, también al error. |
| Hover y pulsado | En toda la fila. Sin marcar, el contorno gana contraste con el cursor y pasa al azul de marcada al pulsar; marcada, el relleno cambia de tono. Detrás aparece el halo, `checkbox.halo.bg.*`. |
| Foco de teclado | El anillo `checkbox.<situación>.focus-ring` alrededor de la casilla. |

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `checkbox.unchecked.bg.default` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `checkbox.unchecked.bg.hover` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `checkbox.unchecked.bg.active` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `checkbox.unchecked.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | — |
| `checkbox.unchecked.border.default` | color | `field.border.strong` | #6B6B6B | #8C8C8C | — |
| `checkbox.unchecked.border.hover` | color | `field.border.hover` | #2E2E2E | #C9C9C9 | — |
| `checkbox.unchecked.border.active` | color | `border.selected` | #1C42E8 | #758BEC | — |
| `checkbox.unchecked.border.disabled` | color | `field.border.disabled` | #B5B5B5 | #4A4A4A | — |
| `checkbox.unchecked.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado. |
| `checkbox.checked.bg.default` | color | `border.selected` | #1C42E8 | #758BEC | — |
| `checkbox.checked.bg.hover` | color | `border.states.hover` | #1430A9 | #A1AFEF | — |
| `checkbox.checked.bg.active` | color | `border.states.active` | #4866EA | #CAD2F3 | — |
| `checkbox.checked.bg.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | — |
| `checkbox.checked.border.default` | color | `border.selected` | #1C42E8 | #758BEC | — |
| `checkbox.checked.border.hover` | color | `border.states.hover` | #1430A9 | #A1AFEF | — |
| `checkbox.checked.border.active` | color | `border.states.active` | #4866EA | #CAD2F3 | — |
| `checkbox.checked.border.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | — |
| `checkbox.checked.icon.default` | color | `icon.inverse` | #FFFFFF | #081754 | — |
| `checkbox.checked.icon.hover` | color | `icon.inverse` | #FFFFFF | #081754 | — |
| `checkbox.checked.icon.active` | color | `icon.inverse` | #FFFFFF | #081754 | — |
| `checkbox.checked.icon.disabled` | color | `action.primary.text.disabled` | #FFFFFF | #8C8C8C | — |
| `checkbox.checked.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado. |
| `checkbox.unchecked-invalid.bg.default` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `checkbox.unchecked-invalid.bg.hover` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `checkbox.unchecked-invalid.bg.active` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `checkbox.unchecked-invalid.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | — |
| `checkbox.unchecked-invalid.border.default` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `checkbox.unchecked-invalid.border.hover` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `checkbox.unchecked-invalid.border.active` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `checkbox.unchecked-invalid.border.disabled` | color | `field.border.disabled` | #B5B5B5 | #4A4A4A | — |
| `checkbox.unchecked-invalid.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado. |
| `checkbox.checked-invalid.bg.default` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `checkbox.checked-invalid.bg.hover` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `checkbox.checked-invalid.bg.active` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `checkbox.checked-invalid.bg.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | — |
| `checkbox.checked-invalid.border.default` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `checkbox.checked-invalid.border.hover` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `checkbox.checked-invalid.border.active` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `checkbox.checked-invalid.border.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | — |
| `checkbox.checked-invalid.icon.default` | color | `icon.inverse` | #FFFFFF | #081754 | — |
| `checkbox.checked-invalid.icon.hover` | color | `icon.inverse` | #FFFFFF | #081754 | — |
| `checkbox.checked-invalid.icon.active` | color | `icon.inverse` | #FFFFFF | #081754 | — |
| `checkbox.checked-invalid.icon.disabled` | color | `action.primary.text.disabled` | #FFFFFF | #8C8C8C | — |
| `checkbox.checked-invalid.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado. |
| `checkbox.label.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `checkbox.label.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `checkbox.helper.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `checkbox.helper.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `checkbox.error.text.default` | color | `text.states.error.deep` | #A1221A | #FFAFAA | — |
| `checkbox.halo.bg.hover` | color | `surface.states.hover-subtle` | #CAD2F3 | #0B1542 | — |
| `checkbox.halo.bg.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | — |
| `checkbox.size.sm.box` | dimension | `spacing.12` | 12px | 12px | Lado de la casilla. |
| `checkbox.size.sm.gap` | dimension | `spacing.6` | 6px | 6px | Separación entre la casilla y la etiqueta. El texto de ayuda y el de error se sangran box + gap. |
| `checkbox.size.sm.halo` | dimension | `spacing.20` | 20px | 20px | Diámetro del halo: sobresale de la casilla menos que la separación hasta la etiqueta, para no pisarla (13/11/2026). |
| `checkbox.size.sm.font-size` | dimension | `font-size.body.md` | 14px | 14px | Etiqueta. |
| `checkbox.size.md.box` | dimension | `spacing.16` | 16px | 16px | — |
| `checkbox.size.md.gap` | dimension | `spacing.8` | 8px | 8px | — |
| `checkbox.size.md.halo` | dimension | `spacing.24` | 24px | 24px | — |
| `checkbox.size.md.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `checkbox.size.lg.box` | dimension | `spacing.20` | 20px | 20px | — |
| `checkbox.size.lg.gap` | dimension | `spacing.8` | 8px | 8px | — |
| `checkbox.size.lg.halo` | dimension | `spacing.32` | 32px | 32px | — |
| `checkbox.size.lg.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `checkbox.helper-font-size` | dimension | `font-size.body.sm` | 12px | 12px | Texto de ayuda y de error. |
| `checkbox.text-gap` | dimension | `spacing.2` | 2px | 2px | Separación entre la etiqueta y el texto de ayuda o de error. |
| `checkbox.radius` | dimension | `rounded.xs` | 4px | 4px | Radio de la casilla. |
| `checkbox.border-width` | dimension | `border-width.2` | 2px | 2px | Grosor del contorno de la casilla. |
| `checkbox.mark-width` | dimension | `border-width.2` | 2px | 2px | Grosor del trazo de la marca. |
| `checkbox.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `checkbox.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso de la etiqueta. En Book (font-weight.body) pintaba el 65 % de la tinta del original de producción; en SmBd, el 116 % (13/11/2026). |
| `checkbox.helper-font-weight` | fontWeight | `font-weight.body` | 400 | 400 | Peso del texto de ayuda y del de error. |
| `checkbox.line-height` | number | `line-height.body` | 1.5 | 1.5 | — |
| `checkbox.focus-ring.width` | dimension | `focus.width` | 2px | 2px | — |
| `checkbox.focus-ring.offset` | dimension | `focus.offset` | 2px | 2px | — |
| `checkbox.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | — |
| `checkbox.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | — |

## Contenido

Guía de voz: contenido/mensajes-de-error.

## Accesibilidad

- Rol `checkbox`. Con `state.indeterminate` se anuncia como «parcialmente marcada».
- El nombre accesible es `data.label`, también con `config.labelHidden`. `accessibility.label` solo si tiene que ser distinto.
- Espacio cambia la casilla (`toggle`). El foco llega con Tab, y el anillo rodea la casilla.
- La etiqueta va en peso 600: en 400, la familia del DSDD se queda en el 65 % de la tinta del original a 16 px.
- Toda la fila responde al puntero: el área es la de la fila, y nunca menor que la mínima de cada plataforma.
- La casilla sin marcar se reconoce solo por su contorno: `field.border.strong` da al menos 3:1 sobre las tres superficies en Coppel Light y en Coppel Dark (WCAG 1.4.11). El rojo de error y el azul de marcada, también.
- El error no depende solo del color: `data.errorText` lo explica con palabras, y se anuncia con la casilla.
- Comprobado con `validar.mjs` (la marca sobre su relleno y los textos sobre las superficies) y con la medida del informe (contornos y rellenos sobre las tres superficies). No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

### En Web

- **Nivel WCAG:** AA · **Rol:** `checkbox`

**Interacción con teclado**

- Espacio para marcar o desmarcar.
- Tab para llegar a la casilla y Shift+Tab para volver.

**Lector de pantalla**

- Se anuncia como casilla, con su estado: marcada, sin marcar o «mixed» con `state.indeterminate`.
- El texto de ayuda y el de error se leen tras la etiqueta, por `aria-describedby`.
- Con `config.labelHidden`, la etiqueta sigue en el DOM para el lector de pantalla.

**Atributos ARIA**

- `aria-checked="mixed"` con `state.indeterminate` (lo pone Chakra).
- `aria-invalid` con `state.invalid`.
- `aria-describedby` hacia el texto de ayuda o de error.

## Reglas: siempre y nunca

### Siempre

- Una casilla por opción independiente: marcar una no cambia las demás.
- La etiqueta dice la opción en positivo y sin punto final.
- Toda la fila se pulsa, no solo la casilla.
- state.indeterminate solo en la casilla que agrupa otras, cuando solo parte de ellas están marcadas.
- config.required con su data.errorText cuando hay que marcarla para continuar.

### Nunca

- Para elegir una sola opción entre varias: eso es un radio.
- Para activar algo que surte efecto al momento: eso es un interruptor.
- Una etiqueta en negativo («No quiero recibir correos»).
- El color como única señal del error: data.errorText lo dice con palabras.
- disabled sin explicar en la pantalla por qué.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.4.0 | 12/12/2026 | DsCheckbox de @coppel/dsdd/componentes |

#### Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Checkbox.Root` |
| `data.value` | `value` de `Checkbox.Root`, dentro de un `CheckboxGroup` |
| `data.label` | `Checkbox.Label` |
| `data.helperText` | Texto debajo del Root como `<span>`, enlazado con `aria-describedby` al `HiddenInput` |
| `data.errorText` | Texto debajo del Root como `<span>`, enlazado con `aria-describedby` y `aria-invalid="true"` al `HiddenInput`; solo visible con `state.invalid` y sin `state.disabled` |
| `bindings.checked` | `checked` |
| `config.size` | `size` (receta del DS) |
| `config.labelHidden` | `Checkbox.Label` con la clase de solo lectores de pantalla |
| `config.required` | `required` |
| `state.indeterminate` | `checked="indeterminate"` |
| `state.invalid` | `invalid` |
| `state.disabled` | `disabled` |
| `accessibility.label` | `aria-label` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |
| `events.onCheckedChange` | `onCheckedChange`, que recibe `{ checked }` |

#### Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` · `value` | `string` | — | Lo que envía el formulario HTML. Compose y SwiftUI no envían formularios. |

#### Área táctil y texto

- **Área de pulsación:** la fila entera, `Checkbox.Root` como `<label>`. Con `config.labelHidden`, el área de la casilla es de 24 × 24 px como mínimo, el de WCAG 2.5.8, y la casilla no crece.
- La etiqueta y los textos crecen hacia abajo si aumenta el tamaño de letra del navegador; la casilla se alinea con la primera línea.

#### Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `checkbox.*`; nunca un color suelto en el componente.
- La marca y la marca parcial son un SVG de trazo dentro de `Checkbox.Indicator`, con el grosor `checkbox.mark-width`. No se usa la librería de iconos.
- El halo es un pseudoelemento detrás de la casilla, de diámetro `checkbox.size.<tamaño>.halo`.
- El foco visible es un contorno alrededor de la casilla, del grosor `checkbox.focus-ring.width`, separado `checkbox.focus-ring.offset`, y solo con teclado (`:focus-visible`).

## Ejemplos de uso

#### Básico

```
import { DsCheckbox } from '@coppel/dsdd/componentes'

const [checked, setChecked] = useState(false)

<DsCheckbox
  label="Acepto los términos y condiciones"
  checked={checked}
  onCheckedChange={setChecked}
  helperText="Debes aceptarlos para continuar"
  errorText="Acepta los términos para continuar"
  required
  data-testid="checkout-terms"
/>
```

#### Tamaños

```
<DsCheckbox size="sm" label="Pequeño" />
<DsCheckbox size="md" label="Mediano" />
<DsCheckbox size="lg" label="Grande" />
```

#### Estados

```
<DsCheckbox indeterminate label="A medias" />
<DsCheckbox invalid errorText="Debes aceptar" label="Con error" />
<DsCheckbox disabled label="Deshabilitado" />
```

## Traducción a Figma

Component set `Checkbox`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `checked` | variante | `false` · `true` | `bindings.checked` |
| `indeterminate` | variante | `false` · `true` | `state.indeterminate` |
| `invalid` | variante | `false` · `true` | `state.invalid` |
| `state` | variante | los estados de la plataforma | interactions |
| `showLabel` | booleano | invertido | `config.labelHidden` |
| `label` | texto | — | `data.label` |
| `showHelperText` | booleano | — | `data.helperText`: enseña `helper-text` |
| `helperText` | texto | — | `data.helperText` |
| `errorText` | texto | — | `data.errorText` |

**Sin propiedad propia en Figma:**

- `config.required`: no tiene parte, no cambia el dibujo
- `state.disabled`: es el valor `disabled` de la variante `state`
- `data.value`: no tiene parte, no se pinta

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `checkbox`: 76 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 13/11/2026 · Sale del Checkbox v2.1.1 de producción («DD - Comp. Centrales y Transversales - Web Coppel.com»), que se toma como punto de partida y no como referencia de calidad. Se pidió construir la mejor versión, como se hizo con el Alert.
- 13/11/2026 · La casilla y la marca son formas del componente, no iconos. En producción eran el icono `check-box`, con la caja y la marca horneadas. Los tokens tienen que pintar el contorno, el relleno, el radio y el grosor en cada estado, la marca escala con la casilla, y las tres plataformas la dibujan (Chakra, Compose y SwiftUI). No contradice la regla de que los iconos vienen de la librería: esto no es un icono.
- 13/11/2026 · `checked` va en `bindings`, con `onCheckedChange`: la persona lo cambia y quien usa el componente lo guarda. `indeterminate` va en `state`: no lo pone la persona, lo declara quien usa el componente.
- 13/11/2026 · Fuera el estado Success de producción. Ninguno de los tres repositorios lo tiene, ni Chakra, Compose o SwiftUI: una casilla marcada no necesita un «correcto».
- 13/11/2026 · Fuera la combinación «Disabled Unchecked» sobre una casilla marcada (gris, sin marca). Con `state.disabled` aparte de `bindings.checked`, cada combinación es una sola.
- 13/11/2026 · El error tiene texto propio, `data.errorText`, que sustituye al de ayuda. En producción solo se ponía rojo el mismo texto. iOS ya tiene `validationErrorMessage`.
- 13/11/2026 · La casilla sin marcar usa `field.border.strong`, un semántico nuevo: gris 600 en Coppel Light y 500 en Coppel Dark. El gris de producción, `#C9C9C9`, daba 1,66:1 sobre blanco y 1,29:1 sobre el fondo de página; `field.border.default` se queda en 2,03:1 sobre `surface.background.primary`.
- 13/11/2026 · El error usa el tono deep, `border.states.error.deep`. El default da 1,87:1 sobre `surface.background.primary` en Light.
- 13/11/2026 · La casilla marcada usa `border.selected` y no la rampa de `action.primary.bg`: en Coppel Dark, esa rampa se queda en 2,82, 1,94 y 1,31:1 sobre `surface.raised`. La marca es `icon.inverse`: blanca en Light y azul marino en Dark.
- 13/11/2026 · La etiqueta de `lg` sube a la de `md`. En producción era más pequeña que la de `md` (14 frente a 16 px) aunque la casilla crecía. Las casillas conservan las medidas de producción, las de Chakra.
- 13/11/2026 · La separación entre la casilla y la etiqueta pasa de 4 a 6 y 8 px, y el halo de hover y pulsado sigue al del cerrar del Alert. Su diámetro (`checkbox.size.<tamaño>.halo`) sobresale de la casilla menos que esa separación: en Figma, uno mayor pisaba la etiqueta. En Coppel Dark casi no se ve: el cambio visible lo da el contorno o el relleno.
- 13/11/2026 · Sin la etiqueta visible (producción la apaga con «Show Label»), `data.label` sigue siendo obligatoria y `config.labelHidden` la oculta, como el `iconOnly` del Button. La norma no puede expresar «sin etiqueta exige nombre accesible» como restricción.
- 13/11/2026 · La etiqueta va en `font-weight.label`, 600. El original es Poppins Regular a 16 px, y en la familia del DSDD el peso de cuerpo pinta el 65 % de su tinta; Medium, el 86 % y sin token; SmBd, el 116 %. Medido en Figma, como en el Alert. El texto de ayuda y el de error siguen en `font-weight.body` (`checkbox.helper-font-weight`). Lo decidió el responsable del sistema de diseño.
- 13/11/2026 · Gana `data.value`, el valor que identifica la casilla dentro de un CheckboxGroup. No se pinta, y suelta no hace falta. Dentro de un grupo, el error y `config.required` son del grupo, no de cada casilla.
- 13/11/2026 · En las apps, la fila mide lo que su área táctil, como el radio: varias casillas apiladas pisaban sus áreas. Lo decidió el responsable del sistema de diseño. Web no cambia.
- 13/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 17/11/2026 · **El nombre del evento.** `onCheckedChange` es el nombre común en el contrato, como en React Aria y Radix; cada plataforma lo traduce en su documento (`onChange`, `setOnCheckedChangeListener`, `onCheckedChange`, el `Binding` de SwiftUI).
- 18/11/2026 · **Una casilla puede revelar uno o dos campos relacionados** mientras está marcada: los compone la pantalla, van justo después de la casilla en el orden de lectura y no se anidan. No se adopta la condición de que la etiqueta exprese un beneficio (CDS-T46; contrastado con GOV.UK, Polaris y WCAG 1.3.2).
- 16/12/2026 · **Sin marcar y pulsada, el contorno en `border.selected`** (CDS-T76). Desde el 15/12/2026, el cursor usa el gris de más contraste, el mismo que el pulsado, y la diferencia quedaba solo en el halo, que en Coppel Dark casi no se ve. Ahora el azul frente al gris del cursor da 1,94:1 en Coppel Light y 1,90:1 en Coppel Dark, y anuncia lo que va a pasar, como en el Radio, el Switch y el Tag. Contrato 0.3.3.

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta desde el Checkbox v2.1.1 de producción, con la API del contrato |
| 0.2.0 | 13/11/2026 | Beta | `data.value`, para el CheckboxGroup |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 12/12/2026 | Beta | Implementado en React como DsCheckbox de @coppel/dsdd/componentes; pieza, historia y cobertura completas |

## Contrato completo · JSON

Contenido íntegro de `componentes/checkbox/checkbox.contrato.json`, con SHA-1 `deaa9506c520e12545e2636a13efb4816edaff78`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "checkbox",
  "name": "Checkbox",
  "version": "0.3.3",
  "category": "inputs",
  "description": "Permite marcar o desmarcar una opción independiente de las demás, con su etiqueta, su texto de ayuda y su error.",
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
      "interactive": true,
      "description": "La fila entera: casilla y etiqueta. Se pulsa en cualquier punto, no solo en la casilla."
    },
    {
      "name": "box",
      "kind": "control",
      "required": true,
      "description": "La caja con contorno, relleno y radio por token. Cambia con bindings.checked, state.invalid y state.disabled."
    },
    {
      "name": "checkmark",
      "kind": "indicator",
      "presentWhen": "bindings.checked",
      "description": "El ✓ dentro de la casilla. La dibuja el componente con trazo: no es un icono de la librería."
    },
    {
      "name": "indeterminate-mark",
      "kind": "indicator",
      "presentWhen": "state.indeterminate",
      "description": "El – que sustituye al ✓ cuando la casilla está a medias. También la dibuja el componente."
    },
    {
      "name": "label",
      "kind": "text",
      "required": true,
      "description": "El texto de la opción, a la derecha de la casilla. Con config.labelHidden no se ve, pero sigue siendo el nombre accesible."
    },
    {
      "name": "helper-text",
      "kind": "text",
      "presentWhen": "data.helperText",
      "description": "Texto de apoyo debajo de la etiqueta, alineado con ella."
    },
    {
      "name": "error-text",
      "kind": "text",
      "presentWhen": "state.invalid",
      "description": "Qué falta o qué está mal, en el lugar del texto de ayuda."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, checkout-terms)."
  },
  "data": [
    {
      "name": "value",
      "type": "string",
      "description": "El valor que identifica la casilla dentro de un CheckboxGroup («mon»). No se pinta: es lo que el grupo guarda en su bindings.value cuando la casilla está marcada. Suelta, no hace falta."
    },
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "label",
      "description": "Texto de la opción, en positivo y sin punto final («Acepto los términos y condiciones»)."
    },
    {
      "name": "helperText",
      "type": "string",
      "part": "helper-text",
      "description": "Texto de ayuda: amplía la etiqueta cuando hace falta."
    },
    {
      "name": "errorText",
      "type": "string",
      "part": "error-text",
      "description": "Qué tiene que hacer la persona para corregir el error. Sustituye a helperText mientras state.invalid es true."
    }
  ],
  "bindings": [
    {
      "name": "checked",
      "type": "boolean",
      "default": false,
      "changeEvent": "onCheckedChange",
      "part": "box",
      "description": "Si la opción está marcada. La persona la cambia al pulsar la fila: se emite onCheckedChange con el valor nuevo, y quien usa el componente lo guarda."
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
      "part": "box",
      "tokens": [
        "checkbox.size.*"
      ],
      "description": "Tamaño de la casilla y de la etiqueta. Las medidas salen de los tokens checkbox.size.*."
    },
    {
      "name": "labelHidden",
      "type": "boolean",
      "default": false,
      "part": "label",
      "description": "Oculta la etiqueta. data.label sigue siendo obligatoria y pasa a ser solo el nombre accesible."
    },
    {
      "name": "required",
      "type": "boolean",
      "default": false,
      "description": "Hay que marcarla para continuar, como aceptar unos términos. La comprobación la describe validation."
    }
  ],
  "state": [
    {
      "name": "indeterminate",
      "type": "boolean",
      "default": false,
      "part": "box",
      "description": "A medias: pinta marca-parcial en vez de marca. Lo declara quien usa el componente, normalmente una casilla que agrupa otras cuando solo parte de ellas están marcadas."
    },
    {
      "name": "invalid",
      "type": "boolean",
      "default": false,
      "part": "box",
      "description": "Hay un error: la casilla pasa a los tokens de error y data.errorText sustituye al texto de ayuda."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "No se puede cambiar. Debe explicarse por qué en la pantalla.",
      "overrides": [
        "interactions",
        "events.onCheckedChange",
        "state.invalid"
      ]
    }
  ],
  "interactions": {
    "container": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "checkbox",
    "keyboard": [
      "toggle"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "description": "Nombre accesible cuando tiene que ser distinto de data.label."
      },
      {
        "name": "hint",
        "type": "string",
        "description": "Pista adicional que no está en la pantalla. Si hay helperText o errorText, ya se anuncian."
      }
    ]
  },
  "events": [
    {
      "name": "onCheckedChange",
      "type": "event",
      "payload": "boolean",
      "description": "Se emite al pulsar la fila, con el valor nuevo de checked. Es el aviso de cambio de bindings.checked. No se emite con disabled."
    }
  ],
  "validation": {
    "checks": [
      "required"
    ],
    "showOn": "submit",
    "sets": "state.invalid",
    "message": "data.errorText"
  },
  "constraints": [
    {
      "when": {
        "state.invalid": true
      },
      "require": {
        "present": "data.errorText"
      },
      "severity": "error",
      "message": "Un error necesita su texto: data.errorText dice qué hacer."
    },
    {
      "when": {
        "config.required": true
      },
      "require": {
        "present": "data.errorText"
      },
      "severity": "warning",
      "message": "Una casilla obligatoria necesita el texto que se enseña si no se marca."
    }
  ],
  "content": {
    "guideline": "contenido/mensajes-de-error"
  },
  "rules": {
    "always": [
      "Una casilla por opción independiente: marcar una no cambia las demás.",
      "La etiqueta dice la opción en positivo y sin punto final.",
      "Toda la fila se pulsa, no solo la casilla.",
      "state.indeterminate solo en la casilla que agrupa otras, cuando solo parte de ellas están marcadas.",
      "config.required con su data.errorText cuando hay que marcarla para continuar."
    ],
    "never": [
      "Para elegir una sola opción entre varias: eso es un radio.",
      "Para activar algo que surte efecto al momento: eso es un interruptor.",
      "Una etiqueta en negativo («No quiero recibir correos»).",
      "El color como única señal del error: data.errorText lo dice con palabras.",
      "disabled sin explicar en la pantalla por qué."
    ]
  }
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/checkbox/checkbox.contrato.json` | `deaa9506c520e12545e2636a13efb4816edaff78` |
| `componentes/checkbox/checkbox.guia.md` | `c348048b132f4d57265d5c61bebd7ecfc636d6e7` |
| `componentes/checkbox/checkbox.web.md` | `7c6d73faf62afca4098dda6099118906ce6238e7` |
| `tokens/componentes/checkbox.tokens.json` | `993fcec87a2784ae880d37504847edcbdc3f2435` |
