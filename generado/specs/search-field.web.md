# SearchField · Web

**Versión del contrato:** 0.4.1 · **Categoría:** inputs · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Busca en un catálogo o en una lista: un campo de una línea con la lupa al principio, el botón de borrar al final y, si hace falta, el botón de buscar.

> **Borrador.** Es una propuesta de /dsdd. No reproduce los buscadores de producción: es la mejor versión que se puede construir con los semánticos actuales. Los casos que tiene que cubrir salen de la página Search de Web y del `_SearchField` de la TopBar de Android e iOS. Los nombres nativos marcados «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El SearchField sirve para buscar en un catálogo o en una lista: la persona escribe lo que busca y pulsa Intro, la tecla Buscar del teclado o el botón de buscar. La lupa va al principio de la caja y el botón de borrar, al final, en cuanto hay texto.

```ejemplo
filled label submit: Buscar productos
```

Es de la familia de campos y comparte con el TextField la etiqueta, la caja y sus tokens `field.*`. Se separa de él porque cambia la API: otro rol (`searchbox`), otro evento (`onSubmit`) y una etiqueta que normalmente no se ve. Sus vecinos:

- Para escribir un dato de un formulario, el TextField.
- Para elegir entre opciones cerradas, el Select.
- Las sugerencias y los resultados no son parte del SearchField: van en una lista aparte, debajo del campo.

Esta spec se genera desde `componentes/search-field/search-field.contrato.json`, `componentes/search-field/search-field.guia.md`, `componentes/search-field/search-field.web.md`, `tokens/componentes/search-field.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- El buscador de la tienda, en la cabecera de Web y en la barra superior de las apps («Busca tus productos»), con la etiqueta oculta.
- Filtrar una tabla o una lista larga en web, con `config.size` `sm`.
- Buscar dentro de una pantalla, como una sucursal o un artículo de ayuda, con la etiqueta visible (`config.labelHidden` `false`) si la pantalla tiene más campos.
- El botón de buscar (`config.showSubmitButton`), donde buscar es la acción principal de la pantalla: la cabecera de la tienda en web. En las apps no hace falta, porque la tecla Buscar del teclado envía.

Un buscador por pantalla, y arriba: es el primer sitio donde se mira. Si hay sugerencias, la lista aparece debajo del campo, con su propio componente.

### Cuándo usarlo

```ejemplo
empty: Buscar productos
```

- La lupa al principio de la caja, en todos los buscadores, para que se reconozcan.
- `data.label` en todos, aunque no se vea: es el nombre que anuncia el lector de pantalla.
- Un placeholder que diga qué se busca («Busca tus productos») cuando la etiqueta está oculta.
- Intro busca; en las apps, la tecla Buscar del teclado. El botón de buscar, solo donde la búsqueda es la acción principal de la pantalla.
- Las sugerencias y los resultados, en una lista aparte, debajo del campo.
- En las apps, `config.size` `lg`.

### Cuándo no usarlo

```ejemplo
empty label: Correo electrónico
```

- Un dato de un formulario, como un correo o un nombre: eso es un TextField.
- Elegir entre opciones cerradas: eso es un Select.
- Una segunda lupa en el botón de buscar: el botón lleva texto.
- El placeholder como único nombre del campo: desaparece al escribir.
- Buscar con el texto vacío: Intro no hace nada hasta que hay texto.
- Un mensaje de error en el campo: si no hay resultados, lo dice la lista o la página de resultados.

## Anatomía

```ejemplo
filled label submit: Buscar productos
```

1. **Etiqueta** (`label`): `data.label`, encima de la caja, en `search-field.label.text` y en seminegrita. Con `config.labelHidden`, el valor por defecto, no se ve, pero es el nombre accesible.
2. **Caja** (`box`): el rectángulo con `search-field.box.bg`, `search-field.box.border`, `search-field.box.border-width` y `search-field.radius`, los mismos que los del TextField. Al pulsar en cualquier punto, el foco pasa al texto.
3. **Lupa** (`leading-icon`): al principio de la caja, en `search-field.icon`. Es decorativa y siempre se ve.
4. **Valor** (`value`): `bindings.value`, o `data.placeholder` cuando está vacío.
5. **Botón de borrar** (`clear-button`): el icono de cerrar. Aparece en cuanto hay texto; vacía la búsqueda y deja el foco en el campo.
6. **Botón de buscar** (`submit-button`): `data.submitText` («Buscar»), con `config.showSubmitButton`, Es un Button primary de la talla de la caja, encajado al final: tapa el borde de la caja en su tramo (con los tokens del Button, `button.primary.*` y `button.size.*.padding-horizontal`).

**Otros tokens del componente.** Tipografía: `search-field.label-font-size`, `search-field.font-family`, `search-field.label-font-weight`, `search-field.font-weight`, `search-field.line-height`. Movimiento: `search-field.transition-duration`, `search-field.transition-easing`. Medidas: `search-field.label-gap`, `search-field.focus-ring.width`, `search-field.focus-ring.offset`. Qué pinta cada uno lo dice su descripción en `search-field.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `label` | text | Siempre | No | El nombre de la búsqueda («Buscar productos»), encima de la caja. Con config.labelHidden, el valor por defecto, no se ve, pero sigue siendo el nombre accesible. |
| `box` | control | Siempre | Sí | El rectángulo con borde donde se escribe, el mismo que el del TextField. Se pulsa en cualquier punto y pone el foco en el texto. |
| `leading-icon` | icon | Siempre | No | La lupa, al principio de la caja y siempre visible. Es decorativa: dice que el campo busca, y no se pulsa. |
| `value` | text | Siempre | No | Lo que escribe la persona (bindings.value), o el placeholder si está vacío. |
| `clear-button` | control | Con `bindings.value` | Sí | Botón con el icono de cerrar que vacía la búsqueda y deja el foco en el campo. Aparece en cuanto hay texto, y nunca con disabled. |
| `submit-button` | control | Con `config.showSubmitButton` | Sí | Es un Button primary de la talla de la caja, encajado al final: tapa el borde de la caja en su tramo. Hace lo mismo que la tecla Intro. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, header-search).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | Sí | `label` | — | Qué se busca, corto y con verbo («Buscar productos», «Buscar sucursal»), sin punto final. Es el nombre accesible aunque no se vea. Como mucho, 3 palabras. |
| `placeholder` | string | — | — | No | `value` | — | Qué se puede escribir, cuando el campo está vacío («Busca tus productos»). Desaparece al escribir, así que no sustituye a data.label. |
| `submitText` | string | — | `Buscar` | No | `submit-button` | — | El texto del botón de buscar: un verbo en infinitivo. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `value` | string | `` | `onValueChange` | `value` | El texto de la búsqueda. La persona lo cambia al escribir, al pegar, con el botón de borrar o con Escape: se emite onValueChange con el texto nuevo, y quien usa el componente lo guarda. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `box` | `search-field.size.*` | Alto de la caja y tamaño del texto, de los tokens search-field.size.\*, los mismos que los del TextField: sm para filtrar tablas en web, md por defecto en web y lg en las apps. |
| `labelHidden` | boolean | — | `true` | No | `label` | — | Oculta la etiqueta, que es lo habitual en un buscador: la lupa y el placeholder dicen para qué es el campo. data.label sigue siendo obligatoria y es el nombre accesible. |
| `showSubmitButton` | boolean | — | `false` | No | `submit-button` | — | Añade el botón de buscar al final de la caja. En las apps no hace falta: la tecla Buscar del teclado envía. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `disabled` | boolean | — | `false` | No | — | — | No se puede usar ni enfocar. Debe explicarse por qué en la pantalla. Anula: `interactions`, `events.onValueChange`, `events.onSubmit`. |

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `box` | `hover` · `focus` |
| `clear-button` | `hover` · `press` · `keyboard-focus` |
| `submit-button` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `searchbox` · teclado: `activate` · `dismiss`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `hint` | string | — | — | No | — | — | Qué se puede buscar, si no lo dice ya el placeholder («Busca por nombre, modelo o código»). |
| `clearLabel` | string | — | `Borrar búsqueda` | No | — | — | Nombre accesible del botón de borrar. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onValueChange` | event · lleva `string` | — | — | No | — | — | Se emite con cada cambio del texto, también al borrar con boton-borrar o con Escape (con «»). Es el aviso de cambio de bindings.value. No se emite con disabled. |
| `onSubmit` | event · lleva `string` | — | — | No | — | — | Se emite con el texto de la búsqueda al pulsar Intro (la tecla Buscar del teclado en las apps) o boton-buscar. No se emite si el texto está vacío o solo tiene espacios, ni con disabled. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.labelHidden` = `true` | que esté `data.placeholder` | warning | Sin etiqueta visible, el placeholder es lo único que dice en pantalla qué se puede buscar. |

## Variantes y jerarquías

```ejemplo
filled sm: Filtrar pedidos
filled md: Buscar productos
filled lg: Buscar productos
filled submit: Buscar productos
```

El SearchField no tiene variantes de jerarquía. Cambian el tamaño (`config.size`), si se ve la etiqueta (`config.labelHidden`) y si lleva el botón de buscar (`config.showSubmitButton`).

| Tamaño | Alto | Texto escrito | Cuándo |
|---|---|---|---|
| `sm` | `search-field.size.sm.height` | `font-size.body.md` | Filtrar tablas y listas densas en web |
| `md` | `search-field.size.md.height` | `font-size.body.lg` | Por defecto en web |
| `lg` | `search-field.size.lg.height` | `font-size.body.lg` | Apps, y la cabecera de la tienda en web |

## Estados

```ejemplo
empty: Vacío
filled: Con texto
empty hover: Con el cursor
filled focus: Con foco
filled disabled: Deshabilitado
```

| Estado | Qué pasa |
|---|---|
| Reposo | Borde de 1 px en `search-field.box.border.default`, con al menos 3:1 sobre la superficie. Si está vacío, se ve el placeholder en `search-field.value.text.placeholder`. |
| Hover | El borde oscurece a `search-field.box.border.hover`. Solo con cursor. |
| Foco | El borde pasa a 2 px y a `search-field.box.border.focus`. Cambian a la vez el grosor y el color, así que no depende solo del color. Llega por cualquier medio (`focus`), también al tocarlo. |
| Con texto | El texto en `search-field.value.text.default` y el botón de borrar al final. Escape vacía el campo, igual que el botón. |
| Buscando | Intro, la tecla Buscar o el botón de buscar emiten `onSubmit` con el texto. Con el texto vacío no se emite. |
| Deshabilitado | `state.disabled`: gris, sin interacciones, sin `onValueChange` ni `onSubmit`, y sin botón de borrar. |
| Botones | El de borrar tiene hover y pulsado (`search-field.action.halo.*` e icono `search-field.action.icon.*`); el de buscar, los del Button primary (`button.primary.*`). Los dos llevan el anillo de foco de teclado. |

### En Web

`:hover`, `:focus-within` y `data-disabled` cambian los tokens `search-field.box.*`. El foco se pinta en la caja con `:focus-within`, de modo que pulsar el botón de borrar no lo quita del campo. Se quita la cruz propia del navegador (`::-webkit-search-cancel-button`): el botón de borrar es el del DS.

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `search-field.box.bg.default` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `search-field.box.bg.hover` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `search-field.box.bg.focus` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `search-field.box.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | — |
| `search-field.box.border.default` | color | `field.border.strong` | #6B6B6B | #8C8C8C | 3:1 sobre las tres superficies en los dos temas (WCAG 1.4.11), como el TextField: field.border.default no llega. |
| `search-field.box.border.hover` | color | `field.border.hover` | #2E2E2E | #C9C9C9 | — |
| `search-field.box.border.focus` | color | `field.border.focus` | #1C42E8 | #758BEC | — |
| `search-field.box.border.disabled` | color | `field.border.disabled` | #B5B5B5 | #4A4A4A | — |
| `search-field.box.border-width.default` | dimension | `border-width.1` | 1px | 1px | — |
| `search-field.box.border-width.focus` | dimension | `border-width.2` | 2px | 2px | Con foco: el grosor y el color cambian a la vez, así que el foco no depende solo del color. |
| `search-field.value.text.default` | color | `field.text.default` | #081754 | #E3E3E3 | — |
| `search-field.value.text.placeholder` | color | `field.text.placeholder` | #6B6B6B | #A0A0A0 | — |
| `search-field.value.text.disabled` | color | `field.text.disabled` | #8C8C8C | #6B6B6B | — |
| `search-field.icon.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `search-field.icon.disabled` | color | `field.text.disabled` | #8C8C8C | #6B6B6B | — |
| `search-field.label.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `search-field.label.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `search-field.action.icon.default` | color | `icon.default` | #081754 | #E3E3E3 | — |
| `search-field.action.icon.hover` | color | `icon.states.hover` | #1430A9 | #A1AFEF | — |
| `search-field.action.icon.active` | color | `icon.default` | #081754 | #E3E3E3 | Icono del botón pulsado: icon.default, 7,85:1 sobre el sombreado pulsado en Light y 10,77:1 en Dark. icon.states.active daba 2,27:1 en Light. El pulsado se distingue del cursor por el icono y por el sombreado. |
| `search-field.action.halo.hover` | color | `surface.states.hover-subtle` | #CAD2F3 | #0B1542 | — |
| `search-field.action.halo.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | — |
| `search-field.action.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | — |
| `search-field.cancel.text.default` | color | `text.link.default` | #1C42E8 | #A1AFEF | — |
| `search-field.cancel.text.hover` | color | `text.link.hover` | #1430A9 | #CAD2F3 | — |
| `search-field.cancel.text.active` | color | `action.tertiary.text.active` | #102375 | #EBEEF9 | — |
| `search-field.cancel.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | «Cancelar» con el buscador deshabilitado: no responde. |
| `search-field.size.sm.height` | dimension | `size.control.sm` | 32px | 32px | Alto de la caja, el mismo que el del TextField. |
| `search-field.size.sm.padding-horizontal` | dimension | `spacing.8` | 8px | 8px | — |
| `search-field.size.sm.gap` | dimension | `spacing.6` | 6px | 6px | Entre la lupa, el valor y los botones. |
| `search-field.size.sm.font-size` | dimension | `font-size.body.md` | 14px | 14px | Texto escrito y texto del botón de buscar. |
| `search-field.size.sm.icon` | dimension | `size.icon.sm` | 16px | 16px | La lupa y el icono de borrar. |
| `search-field.size.sm.action` | dimension | `spacing.24` | 24px | 24px | Sombreado del botón de borrar. El área que se pulsa la fija cada plataforma. |
| `search-field.size.md.height` | dimension | `size.control.md` | 40px | 40px | Alto de la caja, el mismo que el del TextField. |
| `search-field.size.md.padding-horizontal` | dimension | `spacing.12` | 12px | 12px | — |
| `search-field.size.md.gap` | dimension | `spacing.8` | 8px | 8px | Entre la lupa, el valor y los botones. |
| `search-field.size.md.font-size` | dimension | `font-size.body.lg` | 16px | 16px | Texto escrito y texto del botón de buscar. |
| `search-field.size.md.icon` | dimension | `size.icon.md` | 20px | 20px | La lupa y el icono de borrar. |
| `search-field.size.md.action` | dimension | `spacing.32` | 32px | 32px | Sombreado del botón de borrar. El área que se pulsa la fija cada plataforma. |
| `search-field.size.lg.height` | dimension | `size.control.lg` | 48px | 48px | Alto de la caja, el mismo que el del TextField. |
| `search-field.size.lg.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | — |
| `search-field.size.lg.gap` | dimension | `spacing.8` | 8px | 8px | Entre la lupa, el valor y los botones. |
| `search-field.size.lg.font-size` | dimension | `font-size.body.lg` | 16px | 16px | Texto escrito y texto del botón de buscar. |
| `search-field.size.lg.icon` | dimension | `size.icon.md` | 20px | 20px | La lupa y el icono de borrar. |
| `search-field.size.lg.action` | dimension | `spacing.32` | 32px | 32px | Sombreado del botón de borrar. El área que se pulsa la fija cada plataforma. |
| `search-field.radius` | dimension | `rounded.sm` | 8px | 8px | El mismo radio que los demás campos, en los tres tamaños. El botón de buscar lo toma en sus dos esquinas de fuera. |
| `search-field.label-gap` | dimension | `spacing.6` | 6px | 6px | — |
| `search-field.label-font-size` | dimension | `font-size.label.md` | 14px | 14px | — |
| `search-field.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `search-field.label-font-weight` | fontWeight | `font-weight.label` | 600 | 600 | — |
| `search-field.font-weight` | fontWeight | `font-weight.body` | 400 | 400 | — |
| `search-field.line-height` | number | `line-height.body` | 1.5 | 1.5 | — |
| `search-field.focus-ring.width` | dimension | `focus.width` | 2px | 2px | — |
| `search-field.focus-ring.offset` | dimension | `focus.offset` | 2px | 2px | — |
| `search-field.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | — |
| `search-field.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | — |

## Contenido

Guía de voz: contenido/escritura. Límites: `label`, como mucho 3 palabras.

## Accesibilidad

- El rol es `searchbox`: el lector de pantalla anuncia que el campo busca. El nombre accesible es `data.label`, también con la etiqueta oculta, y el placeholder no lo sustituye.
- `accessibility.hint` dice qué se puede buscar si el placeholder no lo dice, como pide la documentación de las apps.
- Intro (`activate`) busca y Escape (`dismiss`) vacía el campo. Los dos botones están dentro de la caja, llevan nombre propio (`accessibility.clearLabel` y el texto «Buscar») y su área es la mínima de cada plataforma, con el valor en cada documento de plataforma.
- La lupa es decorativa y no se anuncia.
- El borde de reposo y el de foco dan al menos 3:1 sobre las tres superficies en Coppel Light y Coppel Dark (WCAG 1.4.11), como los del TextField. El texto y el placeholder dan 4,5:1, y el texto del botón de buscar, 4,5:1 sobre su fondo en reposo, con el cursor y pulsado.
- Si hay una lista de sugerencias, el campo y la lista se anuncian juntos como un combobox. Eso lo resuelve la lista, no este componente.
- Lo comprobado: el contraste de los textos, los iconos y los anillos, con `validar.mjs`. No se ha probado con lector de pantalla ni en un dispositivo, así que esta guía no lo certifica.

### En Web

- **Nivel WCAG:** AA · **Rol:** `searchbox` (el de `input type="search"`), dentro de un `form` con `role="search"`

**Interacción con teclado**

- Tab llega al campo y, después, al botón de borrar y al de buscar.
- Intro busca; Escape vacía el campo.
- Intro o Espacio activan los botones.

**Lector de pantalla**

- Lee «Buscar productos, campo de búsqueda» y el valor, también con la etiqueta oculta.
- El punto de referencia «búsqueda» lleva al campo desde la lista de regiones de la página.

**Atributos ARIA**

- `aria-label` en el `form` y en el botón de borrar, y `aria-describedby` hacia el texto de `accessibility.hint` si lo hay.

## Reglas: siempre y nunca

### Siempre

- La lupa al principio de la caja, en todos los buscadores, para que se reconozcan.
- data.label en todos, aunque no se vea: es el nombre que anuncia el lector de pantalla.
- Un placeholder que diga qué se busca («Busca tus productos») cuando la etiqueta está oculta.
- Intro busca; en las apps, la tecla Buscar del teclado. El botón de buscar, solo donde la búsqueda es la acción principal de la pantalla.
- Las sugerencias y los resultados, en una lista aparte, debajo del campo.
- En las apps, config.size lg.

### Nunca

- Un dato de un formulario, como un correo o un nombre: eso es un TextField.
- Elegir entre opciones cerradas: eso es un Select.
- Una segunda lupa en el botón de buscar: el botón lleva texto.
- El placeholder como único nombre del campo: desaparece al escribir.
- Buscar con el texto vacío: Intro no hace nada hasta que hay texto.
- Un mensaje de error en el campo: si no hay resultados, lo dice la lista o la página de resultados.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.4.0 | 12/12/2026 | chakra.form con role="search" y chakra.input type="search", envueltos en DsSearchField con una receta propia del DS; sin Field.Root (gestión manual de aria para permitir el form como raíz semántica) |

#### Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en el `input` |
| `data.label` | `chakra.label`; con `labelHidden`, se aplica el patrón CSS visually-hidden mediante `data-oculto` en la etiqueta |
| `data.placeholder` | `placeholder` |
| `data.submitText` | Texto del `button type="submit"` del DS |
| `bindings.value` | `value` |
| `config.size` | `size` (receta del DS) |
| `config.labelHidden` | Atributo `data-oculto` en el `label`; la receta aplica el patrón CSS visually-hidden estándar (`clip`, `clip-path`, `overflow: hidden`, `white-space: nowrap`) |
| `config.showSubmitButton` | `DsButton` primary hermano de la caja, encajado con `border-top-left-radius: 0` y `border-bottom-left-radius: 0`; la caja anula su border-radius derecho con `[data-con-envio]` |
| `state.disabled` | `disabled` en `Field.Root` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |
| `accessibility.clearLabel` | `aria-label` del botón de borrar |
| `events.onValueChange` | `onChange`, que recibe el evento: el DS entrega `e.target.value` |
| `events.onSubmit` | `onSubmit` del `form`; el DS cancela el `submit` si `value.trim() === ''` y llama `onSubmit(value.trim())` con el texto recortado |

#### Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` | `string` | `q` | El parámetro que envía el formulario en la URL de resultados. Compose y SwiftUI no envían formularios. |
| `action` | `string` | — | La URL de resultados, si la búsqueda navega sin JavaScript. |

#### Área táctil y texto

- **Área de pulsación:** toda la caja pone el foco en el `input`.
- El botón de borrar tiene un área de 24 × 24 px como mínimo, el de WCAG 2.5.8; el sombreado mide `search-field.size.<tamaño>.action`.
- El botón de buscar es un Button primary de la talla de la caja: ocupa su alto, `search-field.size.<tamaño>.height`, tapando el borde en su tramo, y su área no baja de 24 × 24 px.
- El texto escrito no baja de `font-size.body.lg` en `md` y `lg`: por debajo, Safari de iOS amplía la página al enfocar. `sm` es solo para escritorio.
- Con la letra del navegador ampliada, la caja crece en alto y el texto del botón de buscar no se corta.

#### Temas

Los colores salen de los tokens `search-field.*`, que cambian con el tema (Coppel Light y Coppel Dark). Nada de colores sueltos en la receta.

#### Reglas de la plataforma

- El DS pinta un `form` con `role="search"` y `aria-label` igual a `data.label`: es el punto de referencia de búsqueda de la página. Si hay dos buscadores en la misma página, cada `data.label` es distinto.
- `input type="search"` con `enterKeyHint="search"`, para que el teclado del móvil diga «Buscar».
- Escape vacía el campo y emite `onValueChange` con «»; si ya está vacío, no hace nada.
- Intro con el texto vacío no envía: el DS cancela el `submit`.
- Las sugerencias no son parte de este componente: con una lista enganchada, el `input` pasa a `role="combobox"` con `aria-expanded` y `aria-controls`, y eso lo pone la lista (por confirmar).

## Ejemplos de uso

#### Básico

```jsx
import { DsSearchField } from '@coppel/dsdd/componentes'

const [q, setQ] = useState('')

<DsSearchField
  label="Buscar productos"
  placeholder="Busca tus productos"
  value={q}
  onValueChange={setQ}
  onSubmit={(texto) => router.push(`/buscar?q=${encodeURIComponent(texto)}`)}
  data-testid="header-search"
/>
```

#### Con botón de buscar

```jsx
import { DsSearchField } from '@coppel/dsdd/componentes'

<DsSearchField
  label="Buscar productos"
  placeholder="Busca tus productos"
  size="lg"
  showSubmitButton
  value={q}
  onValueChange={setQ}
  onSubmit={buscar}
/>
```

## Traducción a Figma

Component set `SearchField`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `filled` | variante | `false` · `true` | `bindings.value`: vacío o con valor |
| `state` | variante | los estados de la plataforma | interactions |
| `showLabel` | booleano | invertido | `config.labelHidden` |
| `label` | texto | — | `data.label` |
| `placeholder` | texto | — | `data.placeholder` |
| `value` | texto | — | `bindings.value` |
| `showSubmitButton` | booleano | — | `config.showSubmitButton`: enseña `submit-button` |

**Sin propiedad propia en Figma:**

- `state.disabled`: es el valor `disabled` de la variante `state`
- `data.submitText`: lo enseña `config.showSubmitButton`

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `search-field`: 56 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 15/11/2026 · **El fondo de «Buscar» frente a la caja da 2,82:1 en Coppel Dark, y se acepta.** WCAG 1.4.11 pide 3:1 a lo que hace falta para identificar un control; aquí lo identifica su texto, «Buscar», que cumple 4,5:1 en los dos temas. Es la misma pareja que la del Button primario sobre `surface.raised`. Medido en Figma el 15/11/2026.
- 15/11/2026 · **El icono de un botón pulsado, en `icon.default`** (fuente `v2.20.3`). Con `icon.states.active` sobre el sombreado pulsado (`surface.states.active-subtle`) daba 2,27:1 en Coppel Light, por debajo del 3:1 de WCAG 1.4.11; con `icon.default` da 7,85:1 en Light y 10,77:1 en Dark. El pulsado se sigue distinguiendo del cursor: el icono pasa de `icon.states.hover` a `icon.default` y el sombreado, de `hover-subtle` a `active-subtle`.
- 15/11/2026 · **«Cancelar» de iOS con tokens propios** (`search-field.cancel.text.*`, fuente `v2.14.1`). Sin ellos, su texto no tenía a qué variable enlazarse en Figma. Va con los colores del enlace (`text.link.default` y `text.link.hover`), y el pulsado es `action.tertiary.text.active`, como en el Link, porque `text.link.active` no llega a 4,5:1 en Coppel Light. Aprobado por el responsable del sistema de diseño.
- 15/11/2026 · **La mejor versión, no la de hoy.** El responsable del sistema de diseño pidió construir la mejor versión con los tokens actuales. El buscador de Web (página Search, con `.InputSearch`, `.ListSearch`, `.ContentMenu`, `Search-v2` y los cuatro tipos de `.Search-v1`) y el `_SearchField` de la TopBar de Android e iOS sirven de inventario de casos, no de modelo. El inventario está en `03 …/Componentes/search-field/`.
- 15/11/2026 · **Componente aparte del TextField, con su anatomía.** Comparte la caja, el valor y los tokens `field.*`, pero cambia la API: rol `searchbox`, evento `onSubmit` y etiqueta oculta por defecto. Es el criterio de la familia (plan de campos de entrada, F6), y el que siguen Spectrum y React Aria, que tienen SearchField y TextField por separado. Cumple lo que dice la guía del TextField: un campo sin etiqueta visible es un SearchField.
- 15/11/2026 · **Etiqueta oculta por defecto, nunca ausente.** `data.label` es obligatoria y `config.labelHidden` vale `true`, como el buscador de GOV.UK y el `aria-label` de Spectrum: la lupa y el placeholder bastan a la vista, y el lector de pantalla necesita un nombre que no desaparezca al escribir. Es la misma propiedad que la del Checkbox y la del Switch.
- 15/11/2026 · **La lupa al principio, siempre, y el botón de borrar al final.** Así lo hacen Spectrum, Material y el `.searchable` de SwiftUI, y así lo tienen las apps. En Web, la lupa del principio era opcional y estaba apagada por defecto (`ShowIconInput`); se deja fija para que el buscador se reconozca igual en las tres plataformas.
- 15/11/2026 · **El botón de buscar lleva texto, «Buscar», y es opcional.** Web lo pinta con texto o con lupa (`.Search-v1`, `Type`) y las apps no lo tienen. Con texto no hay dos lupas en la caja y el botón se entiende sin icono. Va dentro del borde de la caja, con los colores del Button primario (`action.primary.*`), porque buscar es la acción principal de esa pantalla. Se descarta el amarillo de marca de Web (`colors/brand`, #F0D224): con el icono y el texto blancos (`colors/text/invert`) da 1,51:1, medido sobre el `.InputSearch` md, y WCAG pide 3:1 al icono y 4,5:1 al texto.
- 15/11/2026 · **Intro busca y Escape borra.** `onSubmit` lleva el texto y no se emite con el texto vacío: una búsqueda vacía no tiene resultados que enseñar. En las apps, la tecla del teclado se llama Buscar. Borrar con el botón o con Escape emite `onValueChange` con «», como el botón de borrar del TextField, y no hay un evento propio de borrar.
- 15/11/2026 · **Las sugerencias son una lista aparte**, como dice el plan de la familia. Las secciones de `.ListSearch` de Web (Recomendaciones, Categoría, Marcas y Búsqueda avanzada) y sus filas (`.ContentMenu`, con la lupa y la flecha para completar el texto) pasan a ese componente, que no existe todavía. Con la lista enganchada, el conjunto se anuncia como combobox; la norma no tiene cómo componer dos contratos, y queda como decisión del equipo en el informe.
- 15/11/2026 · **Sin error, sin texto de ayuda y sin solo lectura.** Ningún buscador de producción los tiene, y Material, Spectrum y GOV.UK tampoco los usan en la búsqueda: si no hay resultados, lo dice la lista o la página de resultados. Si un caso los necesita, es un TextField.
- 15/11/2026 · **Los tamaños y el radio del TextField**, `sm`, `md` y `lg` con `size.control.*` y `rounded.sm`, para que un buscador junto a un formulario no cambie de forma. Se descarta la caja rellena de gris y sin borde de las apps: el borde es lo que da el 3:1 de WCAG 1.4.11.
- 15/11/2026 · **La búsqueda por voz queda fuera del contrato** hasta que se decida si se ofrece: la tienen Web e iOS, y Android la aplaza por una nota de producto. Está en `openQuestions`.
- 15/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. Quedan PENDIENTES de revisar con Diseño y con el equipo de desarrollo.
- 16/11/2026 · **El botón de buscar compone el Button primary** (regla 31 de `/dsdd`, decisión del responsable del DSDD). Era una copia más baja que el Button, dentro del borde; el Button de cada talla mide lo que la caja y no cabe dentro, así que va **encajado al final, de la talla de la caja, tapando el borde en su tramo** (patrón de grupo de entrada). La caja no cambia de alto, y el relleno del botón pasa a ser el del Button de su talla.
- 17/11/2026 · **Sin tokens propios en el botón de buscar** (fuente v6.0.0, CDS-T41). Se pintan con los del componente que componen (regla 31): ningún archivo de Figma enlazaba los suyos, que repetían los mismos semánticos. Se borraron `search-field.submit.*`, `search-field.submit-font-weight` y `search-field.size.*.submit-padding-horizontal`.
- 18/11/2026 · **Lo que enseña la lista de sugerencias, a `openQuestions`**: si con el campo vacío y con foco enseña búsquedas recientes y populares, y si admite filas de producto con precio o valoración. Las dos son de esa lista, que todavía no existe, y no del SearchField (CDS-T46; contrastado con Spectrum, Material 3 y WAI-ARIA APG).
- 15/12/2026 · **El ancho lo da el contenedor, y no baja del que deja leer entero el placeholder** (CDS-T76). Si no cabe, primero se quita el botón de buscar (`config.showSubmitButton`), porque la lupa y la tecla Buscar ya lo cubren; después se acorta el placeholder. El botón de borrar y el de buscar sí conviven: uno vacía y el otro busca.
- 15/12/2026 · **Deshabilitado, todo se apaga** (CDS-T76): el botón de buscar usa el estado deshabilitado del Button, y «Cancelar» de iOS, `search-field.cancel.text.disabled`. En Figma los dos seguían en su color de reposo.

## Preguntas abiertas

- ¿Se ofrece la búsqueda por voz? La tienen el buscador de Web y el de iOS, y una nota de producto de Android la aplaza. Si se quiere, se añade como un botón opcional que solo avisa con un evento, y la app reconoce la voz.
- ¿Fija el buscador de Coppel un máximo de caracteres para la búsqueda?
- Lista de sugerencias, el componente aparte que todavía no existe: con el campo vacío y con foco, ¿enseña búsquedas recientes y populares antes de escribir? Es una decisión de negocio y de privacidad, porque las recientes guardan lo que buscó la persona; la recomendación es resolverlo en esa lista y no en el SearchField, como Spectrum y Material 3, con el patrón combobox de WAI-ARIA.
- Lista de sugerencias: mientras se escribe, ¿admite filas de producto con datos como el precio o la valoración, además de las palabras sugeridas? La recomendación es que, si las admite, cada fila diga esos datos también en su nombre accesible, porque en el combobox de WAI-ARIA cada sugerencia es una opción y se anuncia por su nombre.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta de /dsdd. Sustituye a `.InputSearch` y `Search-v2` de producción; la lista de sugerencias pasa a otro componente |
| 0.2.0 | 16/11/2026 | Beta | El botón de buscar es un Button primary encajado (regla 31) |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 12/12/2026 | Beta | Componente React `DsSearchField`: pieza, JSX, historias Storybook y cobertura. Confirmado `events.onSubmit` con texto recortado. Implementación con `chakra.form` y gestión manual de aria. Código de ejemplo actualizado a `@coppel/dsdd/componentes` y `onValueChange` |

## Contrato completo · JSON

Contenido íntegro de `componentes/search-field/search-field.contrato.json`, con SHA-1 `18ff7546cf43ab312b1ba9fdb383f75509405cd5`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "search-field",
  "name": "SearchField",
  "version": "0.4.1",
  "category": "inputs",
  "description": "Busca en un catálogo o en una lista: un campo de una línea con la lupa al principio, el botón de borrar al final y, si hace falta, el botón de buscar.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "beta"
  },
  "anatomy": [
    {
      "name": "label",
      "kind": "text",
      "required": true,
      "description": "El nombre de la búsqueda («Buscar productos»), encima de la caja. Con config.labelHidden, el valor por defecto, no se ve, pero sigue siendo el nombre accesible."
    },
    {
      "name": "box",
      "kind": "control",
      "required": true,
      "interactive": true,
      "description": "El rectángulo con borde donde se escribe, el mismo que el del TextField. Se pulsa en cualquier punto y pone el foco en el texto."
    },
    {
      "name": "leading-icon",
      "kind": "icon",
      "required": true,
      "description": "La lupa, al principio de la caja y siempre visible. Es decorativa: dice que el campo busca, y no se pulsa."
    },
    {
      "name": "value",
      "kind": "text",
      "required": true,
      "description": "Lo que escribe la persona (bindings.value), o el placeholder si está vacío."
    },
    {
      "name": "clear-button",
      "kind": "control",
      "interactive": true,
      "presentWhen": "bindings.value",
      "description": "Botón con el icono de cerrar que vacía la búsqueda y deja el foco en el campo. Aparece en cuanto hay texto, y nunca con disabled."
    },
    {
      "name": "submit-button",
      "kind": "control",
      "interactive": true,
      "presentWhen": "config.showSubmitButton",
      "description": "Es un Button primary de la talla de la caja, encajado al final: tapa el borde de la caja en su tramo. Hace lo mismo que la tecla Intro."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, header-search)."
  },
  "data": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "label",
      "maxWords": 3,
      "description": "Qué se busca, corto y con verbo («Buscar productos», «Buscar sucursal»), sin punto final. Es el nombre accesible aunque no se vea."
    },
    {
      "name": "placeholder",
      "type": "string",
      "part": "value",
      "description": "Qué se puede escribir, cuando el campo está vacío («Busca tus productos»). Desaparece al escribir, así que no sustituye a data.label."
    },
    {
      "name": "submitText",
      "type": "string",
      "default": "Buscar",
      "part": "submit-button",
      "description": "El texto del botón de buscar: un verbo en infinitivo."
    }
  ],
  "bindings": [
    {
      "name": "value",
      "type": "string",
      "default": "",
      "changeEvent": "onValueChange",
      "part": "value",
      "description": "El texto de la búsqueda. La persona lo cambia al escribir, al pegar, con el botón de borrar o con Escape: se emite onValueChange con el texto nuevo, y quien usa el componente lo guarda."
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
        "search-field.size.*"
      ],
      "description": "Alto de la caja y tamaño del texto, de los tokens search-field.size.*, los mismos que los del TextField: sm para filtrar tablas en web, md por defecto en web y lg en las apps."
    },
    {
      "name": "labelHidden",
      "type": "boolean",
      "default": true,
      "part": "label",
      "description": "Oculta la etiqueta, que es lo habitual en un buscador: la lupa y el placeholder dicen para qué es el campo. data.label sigue siendo obligatoria y es el nombre accesible."
    },
    {
      "name": "showSubmitButton",
      "type": "boolean",
      "default": false,
      "part": "submit-button",
      "description": "Añade el botón de buscar al final de la caja. En las apps no hace falta: la tecla Buscar del teclado envía."
    }
  ],
  "state": [
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "No se puede usar ni enfocar. Debe explicarse por qué en la pantalla.",
      "overrides": [
        "interactions",
        "events.onValueChange",
        "events.onSubmit"
      ]
    }
  ],
  "interactions": {
    "box": [
      "hover",
      "focus"
    ],
    "clear-button": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "submit-button": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "searchbox",
    "keyboard": [
      "activate",
      "dismiss"
    ],
    "properties": [
      {
        "name": "hint",
        "type": "string",
        "description": "Qué se puede buscar, si no lo dice ya el placeholder («Busca por nombre, modelo o código»)."
      },
      {
        "name": "clearLabel",
        "type": "string",
        "default": "Borrar búsqueda",
        "description": "Nombre accesible del botón de borrar."
      }
    ]
  },
  "events": [
    {
      "name": "onValueChange",
      "type": "event",
      "payload": "string",
      "description": "Se emite con cada cambio del texto, también al borrar con boton-borrar o con Escape (con «»). Es el aviso de cambio de bindings.value. No se emite con disabled."
    },
    {
      "name": "onSubmit",
      "type": "event",
      "payload": "string",
      "description": "Se emite con el texto de la búsqueda al pulsar Intro (la tecla Buscar del teclado en las apps) o boton-buscar. No se emite si el texto está vacío o solo tiene espacios, ni con disabled."
    }
  ],
  "constraints": [
    {
      "when": {
        "config.labelHidden": true
      },
      "require": {
        "present": "data.placeholder"
      },
      "severity": "warning",
      "message": "Sin etiqueta visible, el placeholder es lo único que dice en pantalla qué se puede buscar."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "La lupa al principio de la caja, en todos los buscadores, para que se reconozcan.",
      "data.label en todos, aunque no se vea: es el nombre que anuncia el lector de pantalla.",
      "Un placeholder que diga qué se busca («Busca tus productos») cuando la etiqueta está oculta.",
      "Intro busca; en las apps, la tecla Buscar del teclado. El botón de buscar, solo donde la búsqueda es la acción principal de la pantalla.",
      "Las sugerencias y los resultados, en una lista aparte, debajo del campo.",
      "En las apps, config.size lg."
    ],
    "never": [
      "Un dato de un formulario, como un correo o un nombre: eso es un TextField.",
      "Elegir entre opciones cerradas: eso es un Select.",
      "Una segunda lupa en el botón de buscar: el botón lleva texto.",
      "El placeholder como único nombre del campo: desaparece al escribir.",
      "Buscar con el texto vacío: Intro no hace nada hasta que hay texto.",
      "Un mensaje de error en el campo: si no hay resultados, lo dice la lista o la página de resultados."
    ]
  },
  "openQuestions": [
    "¿Se ofrece la búsqueda por voz? La tienen el buscador de Web y el de iOS, y una nota de producto de Android la aplaza. Si se quiere, se añade como un botón opcional que solo avisa con un evento, y la app reconoce la voz.",
    "¿Fija el buscador de Coppel un máximo de caracteres para la búsqueda?",
    "Lista de sugerencias, el componente aparte que todavía no existe: con el campo vacío y con foco, ¿enseña búsquedas recientes y populares antes de escribir? Es una decisión de negocio y de privacidad, porque las recientes guardan lo que buscó la persona; la recomendación es resolverlo en esa lista y no en el SearchField, como Spectrum y Material 3, con el patrón combobox de WAI-ARIA.",
    "Lista de sugerencias: mientras se escribe, ¿admite filas de producto con datos como el precio o la valoración, además de las palabras sugeridas? La recomendación es que, si las admite, cada fila diga esos datos también en su nombre accesible, porque en el combobox de WAI-ARIA cada sugerencia es una opción y se anuncia por su nombre."
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/search-field/search-field.contrato.json` | `18ff7546cf43ab312b1ba9fdb383f75509405cd5` |
| `componentes/search-field/search-field.guia.md` | `166825d130a8d9d861f04e991676ce911e0cccf4` |
| `componentes/search-field/search-field.web.md` | `3ed63b83b97de14e2ee01d12f71f747c630febbe` |
| `tokens/componentes/search-field.tokens.json` | `f1a09f0a26f4b39b059e4b45ab91515eb6b9af7d` |
