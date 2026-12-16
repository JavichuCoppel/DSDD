# CheckboxGroup

## Definición

> **Borrador.** Propuesta de /dsdd sobre las demos de grupo del Checkbox v2.0.0 de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El CheckboxGroup permite marcar varias opciones de una lista: cada una se marca o se desmarca sin tocar las demás. Cada opción es un
Checkbox (`checkbox`), el mismo que se usa suelto: el grupo guarda la lista de opciones marcadas, avisa del cambio y lleva la leyenda,
la ayuda y el error. Si hace falta, encima de las opciones lleva una casilla madre que las marca o desmarca todas.

```ejemplo
vertical helper: Días de entrega
```

Si solo se puede elegir una opción, es un RadioGroup. Si solo hay una opción que se marca o no, es un Checkbox suelto.

## Casos de uso

- Elegir varios filtros de una lista: «Marca», «Vendido por» (las tallas y los colores van en Tag; guía Filters).
- Elegir los días o las franjas de una entrega, con la casilla madre «Todos los días».
- Aceptar varias condiciones a la vez en un formulario, con `config.required` y su `data.errorText`.

## Cuándo usarlo

```ejemplo
madre: Días de entrega
```

- Para marcar varias opciones de una lista, dos como mínimo.
- Sin máximo de opciones: con más de diez, en grupos por tema, cada uno con su leyenda.
- Cada opción es un Checkbox con su `data.value`.
- La leyenda dice qué se elige, y cada etiqueta dice una opción, sin punto final.
- La casilla madre, solo en columna y con las opciones sangradas bajo su etiqueta.
- `config.required` con su `data.errorText` cuando hay que marcar al menos una para continuar.

## Cuándo no usarlo

- Para elegir una sola opción: eso es un RadioGroup.
- Para opciones cortas, de una o dos palabras y del mismo tipo, que se ven todas a la vez fuera de un formulario: eso son Tags.
- Un grupo con una sola opción: para eso, un Checkbox suelto.
- La casilla madre en fila, o una madre dentro de otra: un solo nivel.
- El error en cada casilla: es del grupo, con `data.errorText`.
- `disabled` sin explicar en la pantalla por qué.

## Variantes y jerarquías

El CheckboxGroup no tiene variantes. Cambian su orientación (`config.orientation`: `vertical` o `horizontal`), la casilla madre
(`config.selectAll`), el tamaño de todas sus casillas (`config.size`: `sm`, `md` y `lg`) y su situación (`bindings.value`,
`state.invalid` y `state.disabled`).

```ejemplo
vertical: En columna
madre: Con casilla madre
horizontal: En fila
```

En los ejemplos pintados de esta guía, la primera palabra es la situación del grupo (`vertical`, `madre`, `horizontal` o `invalid`, en columna), no una variante.

| Tamaño | Casilla | Etiqueta | Cuándo |
|---|---|---|---|
| `sm` | `checkbox.size.sm.box` | `font-size.body.md` | Listas densas, como filtros. |
| `md` | `checkbox.size.md.box` | `font-size.body.lg` | Por defecto, en formularios. |
| `lg` | `checkbox.size.lg.box` | `font-size.body.lg` | Cuando la elección tiene que destacar en móvil. |

| Orientación | Separación | Cuándo |
|---|---|---|
| `vertical` | `checkbox-group.gap.vertical` | Por defecto. Se leen de arriba abajo, caben etiquetas largas y textos de ayuda, y admite la casilla madre. |
| `horizontal` | `checkbox-group.gap.horizontal` | Dos o tres opciones de una o dos palabras. Sin casilla madre. |

## Anatomía

```ejemplo
madre helper: Leyenda
```

1. **Contenedor** (`container`): el grupo entero. Se anuncia como un solo grupo.
2. **Leyenda** (`legend`): `data.label`, en `checkbox-group.legend.text` y `checkbox-group.legend-font-weight`. Con `config.labelHidden` no se ve.
3. **Casilla madre** (`parent-checkbox`): con `config.selectAll`, un Checkbox con `data.selectAllLabel`. Marcada si lo están todas las opciones, a medias (`state.indeterminate`) si solo algunas, y sin marcar si ninguna. Al pulsarla, las marca todas, o las desmarca si ya lo estaban.
4. **Opciones** (`options`): los Checkbox, dos como mínimo, separados por `checkbox-group.gap.<orientación>`. Con casilla madre, sangrados bajo su etiqueta: la casilla (`checkbox.size.<tamaño>.box`) más su separación (`checkbox.size.<tamaño>.gap`). En las apps, en columna, se apilan sin hueco: la separación la da el área táctil de cada opción, que escribe su implementación de plataforma.
5. **Texto de ayuda** (`helper-text`): opcional, con `data.helperText`. Va debajo de las opciones.
6. **Texto de error** (`error-text`): `data.errorText`, con `state.invalid`. Ocupa el lugar del texto de ayuda, en `checkbox-group.error.text`.

**Otros tokens del componente.** Tipografía: `checkbox-group.legend-font-size`, `checkbox-group.helper-font-size`, `checkbox-group.helper-font-weight`, `checkbox-group.font-family`, `checkbox-group.line-height`. Medidas: `checkbox-group.legend-gap`, `checkbox-group.text-gap`. Color: `checkbox-group.helper.text.default`, `checkbox-group.helper.text.disabled`. Qué pinta cada uno lo dice su descripción en `checkbox-group.tokens.json`.

## Estados

```ejemplo
vertical: Con una marcada
invalid: Con error
vertical disabled: Deshabilitado
```

| Estado | Qué pasa |
|---|---|
| Sin marcar | `bindings.value` vacío: ninguna opción marcada, y la casilla madre sin marcar. |
| Con algunas marcadas | `bindings.value` con los `data.value` de esas opciones. La casilla madre, a medias. Al pulsar una opción se emite `onValueChange` con la lista nueva. |
| Con todas marcadas | La casilla madre, marcada. Al pulsarla, se desmarcan todas. |
| Error | `state.invalid`: todas las casillas pasan a sus tokens de error y `data.errorText` sustituye al texto de ayuda. |
| Deshabilitado | `state.disabled`: todo el grupo en gris, sin interacciones ni `onValueChange`. Gana al error. Una opción sola se deshabilita con `state.disabled` del Checkbox. |
| Hover, pulsado y foco | Son de cada casilla, la madre incluida: los describe la guía del Checkbox. |

## Accesibilidad

- Rol `group`, con la leyenda como nombre accesible, también con `config.labelHidden`. `accessibility.label` solo si tiene que ser distinto.
- Teclado: cada casilla es una parada de Tab, la madre incluida, y Espacio la marca o la desmarca (`toggle`). Las deshabilitadas no reciben el foco.
- La casilla madre se anuncia con su estado: marcada, sin marcar o mixta (a medias).
- El texto de ayuda y el de error se anuncian con el grupo.
- El error no depende solo del color: `data.errorText` lo explica con palabras, y el contorno de error es el del Checkbox.
- No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 13/11/2026 · Sale de las demos «CheckboxGroup» e «Indeterminate» del Checkbox v2.0.0 de producción («DD - Comp. Centrales y Transversales - Web Coppel.com»): producción no tenía un componente de grupo. La guía del Checkbox ya lo anunciaba: «El grupo de casillas, con su casilla madre a medias, será su propio componente».
- 13/11/2026 · Se construye como el RadioGroup, pero la casilla hija es el Checkbox público, no un hijo oculto: el Checkbox también se usa suelto («Acepto los términos»). Lo decidió el responsable del sistema de diseño.
- 13/11/2026 · Lo marcado es `bindings.value`, una lista de los `data.value` de las casillas, con `onValueChange`. Para que quepa, la norma admite desde hoy listas de textos (`"type": "list"`). Lo decidió el responsable del sistema de diseño.
- 13/11/2026 · La casilla madre es opcional (`config.selectAll`), solo en columna y de un solo nivel. Su estado se calcula de las opciones, no lo pone quien usa el grupo.
- 13/11/2026 · El grupo lleva leyenda siempre, también con casilla madre: la madre es una opción más («Todos los días»), y la leyenda dice qué se elige. Va en el peso de las etiquetas, como la del RadioGroup.
- 13/11/2026 · El error es del grupo, y `config.required` pide al menos una marcada. El Checkbox suelto conserva su propio error y su `required`; dentro de un grupo no se usan.
- 13/11/2026 · La sangría bajo la madre no tiene token propio: es la casilla más su separación, como el texto de ayuda del Checkbox. En `md` da los 24 de la demo de producción.
- 13/11/2026 · Las separaciones son las del RadioGroup: 8 en columna y 24 en fila (`checkbox-group.gap.*`). En producción, 4. En las apps, en columna, cada opción mide lo que su área táctil y se apilan sin hueco, como en el RadioGroup.
- 13/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 17/11/2026 · **El nombre del evento.** `onValueChange` es el nombre común en el contrato, como en React Aria y Radix; cada plataforma lo traduce en su documento (el mismo que el RadioGroup y el TextField).
- 13/12/2026 · **Opciones cortas fuera de un formulario, Tags** (CDS-T129; decisión del responsable del DSDD, 13/12/2026): varias opciones de una o dos palabras y del mismo tipo, a la vista y fuera de un formulario, se eligen con Tags aunque no filtren. El CheckboxGroup sigue para las opciones largas, con descripción o dentro de un formulario. Contrato 0.2.2.
- 15/12/2026 · **Sin máximo, y por temas a partir de diez** (CDS-T76). Aquí se marcan varias, así que esconderlas en un desplegable no ayuda, como con el RadioGroup; una lista larga se recorre mejor en grupos con leyenda. Contrato 0.2.3.
