# SelectOption

## Definición

> **Borrador.** Es una propuesta de /dsdd, la opción de la lista del Select. Sale del `.Item` de la página Select y del `.MenuItem` de la página Menu de Web, y del Menu de Material 3 de Android. Desde el 29/11/2026 es también la opción de la lista de iOS.

Una opción de la lista de un Select. Nunca se usa suelta: vive dentro de un Select, que es quien guarda la opción elegida y avisa del cambio. Cuándo se usa lo dice la guía del Select.

## Variantes y jerarquías

Sin variantes. Su tamaño (`config.size`) lo fija el Select: todas las opciones de una lista miden lo mismo, y el alto de cada una es `select-option.size.<tamaño>.height`.

## Anatomía

1. **Contenedor** (`container`): la fila entera, del ancho de la lista, en `select-option.bg`. Se pulsa en cualquier punto.
2. **Etiqueta** (`label`): `data.label`, en `select-option.text`; en la elegida, en seminegrita (`select-option.selected-font-weight`).
3. **Icono de elegida** (`check-icon`): `check`, en `select-option.check.icon` (deshabilitada, `select-option.check.icon-disabled`), al final de la fila de la elegida.

**Otros tokens del componente.** Tipografía: `select-option.font-family`, `select-option.font-weight`, `select-option.line-height`. Movimiento: `select-option.transition-duration`, `select-option.transition-easing`. Medidas: `select-option.radius`. Qué pinta cada uno lo dice su descripción en `select-option.tokens.json`.

## Estados

| Estado | Qué pasa |
|---|---|
| Reposo | Fondo `select-option.bg.default`, el de la lista. |
| Hover | Fondo `select-option.bg.hover`. Solo con cursor. |
| Activa con el teclado | El mismo fondo de hover y un anillo de `select-option.focus-ring.color` por dentro, de `select-option.focus-ring.width`. |
| Pulsada | Fondo `select-option.bg.active`. |
| Elegida | `state.selected`: el check y la etiqueta en seminegrita. Se combina con los anteriores; deshabilitada, el check pasa a `select-option.check.icon-disabled`. |
| Deshabilitada | `state.disabled`: texto en `select-option.text.disabled`; no responde y el teclado la salta. |

## Accesibilidad

- En Web, cada opción es un `option` de la lista, con `aria-selected` en la elegida y `aria-disabled` en las deshabilitadas.
- La activa con el teclado no recibe el foco del navegador: lo conserva la caja, que apunta a ella con `aria-activedescendant`. Por eso su indicador es propio: fondo y anillo.
- En las apps, la fila entera mide al menos su área táctil y se anuncia con su texto y, si lo está, como seleccionada.
- Lo comprobado: el contraste de los textos, con `validar.mjs`. No se ha probado con lector de pantalla ni en un dispositivo, así que esta guía no lo certifica.

## Decisiones

- 29/11/2026 · **También en iOS** (decisión del responsable del DSDD): la lista del Select de iOS deja de ser el menú del sistema y la opción es la misma que en Android, con sus tokens, su check y sus estados. Sustituye la del 17/11, que la dejaba en `not-applicable`, sin borrarla. La correspondencia de cada parte vive ahora en `select-option.ios.md`, no en `select.ios.md`.
- 17/11/2026 · **En iOS no aplica:** las opciones son el menú del sistema (UIMenu, o el Picker de estilo .menu), con su aspecto y su check, así que no hay nada del DSDD que pintar ni dibujar. Es el caso 5 de la norma («lo pinta el sistema operativo»), en un hijo con partOf: `not-applicable` con su motivo, sin campo nuevo (decisión del responsable del DSDD, 16/11/2026). La correspondencia de cada parte vive en select.ios.md.
- 13/11/2026 · **La elegida, con check y seminegrita**, no con fondo: el fondo es de la opción con el cursor. Ver las decisiones del Select.
- 13/11/2026 · **Sin iconos ni texto de ayuda**: el `.MenuItem` de producción los tenía, pero una lista de valores se recorre más rápido sin ellos.
- 13/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. Quedan PENDIENTES de revisar con Diseño y con el equipo de desarrollo.
- 15/12/2026 · **El check de la elegida se apaga con la opción** (CDS-T76): se quedaba en `select-option.check.icon`, el azul marino, junto a un texto gris, y parecía activa. Lleva su token, `select-option.check.icon-disabled`, con el gris del texto.
