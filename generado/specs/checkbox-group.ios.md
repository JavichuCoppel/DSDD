# CheckboxGroup · iOS

**Versión del contrato:** 0.2.3 · **Categoría:** inputs · **Responsable:** Equipo DSDD · **Estado en iOS:** beta · **Tecnologías:** UIKit, SwiftUI

## Propósito y alcance

Permite marcar varias opciones de una lista, con su leyenda, su texto de ayuda y su error, y si hace falta una casilla madre que las marca todas. Cada opción es un Checkbox.

> **Borrador.** Propuesta de /dsdd sobre las demos de grupo del Checkbox v2.0.0 de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El CheckboxGroup permite marcar varias opciones de una lista: cada una se marca o se desmarca sin tocar las demás. Cada opción es un Checkbox (`checkbox`), el mismo que se usa suelto: el grupo guarda la lista de opciones marcadas, avisa del cambio y lleva la leyenda, la ayuda y el error. Si hace falta, encima de las opciones lleva una casilla madre que las marca o desmarca todas.

```ejemplo
vertical helper: Días de entrega
```

Si solo se puede elegir una opción, es un RadioGroup. Si solo hay una opción que se marca o no, es un Checkbox suelto.

Esta spec se genera desde `componentes/checkbox-group/checkbox-group.contrato.json`, `componentes/checkbox-group/checkbox-group.guia.md`, `componentes/checkbox-group/checkbox-group.ios.md`, `tokens/componentes/checkbox-group.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- Elegir varios filtros de una lista: «Marca», «Vendido por» (las tallas y los colores van en Tag; guía Filters).
- Elegir los días o las franjas de una entrega, con la casilla madre «Todos los días».
- Aceptar varias condiciones a la vez en un formulario, con `config.required` y su `data.errorText`.

### Cuándo usarlo

```ejemplo
madre: Días de entrega
```

- Para marcar varias opciones de una lista, dos como mínimo.
- Sin máximo de opciones: con más de diez, en grupos por tema, cada uno con su leyenda.
- Cada opción es un Checkbox con su `data.value`.
- La leyenda dice qué se elige, y cada etiqueta dice una opción, sin punto final.
- La casilla madre, solo en columna y con las opciones sangradas bajo su etiqueta.
- `config.required` con su `data.errorText` cuando hay que marcar al menos una para continuar.

### Cuándo no usarlo

- Para elegir una sola opción: eso es un RadioGroup.
- Para opciones cortas, de una o dos palabras y del mismo tipo, que se ven todas a la vez fuera de un formulario: eso son Tags.
- Un grupo con una sola opción: para eso, un Checkbox suelto.
- La casilla madre en fila, o una madre dentro de otra: un solo nivel.
- El error en cada casilla: es del grupo, con `data.errorText`.
- `disabled` sin explicar en la pantalla por qué.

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

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | El grupo entero: leyenda, casilla madre, opciones y textos. Se anuncia como un solo grupo. |
| `legend` | text | Siempre | No | La pregunta o el nombre del grupo, encima de las opciones. Con config.labelHidden no se ve, pero sigue siendo el nombre accesible del grupo. |
| `parent-checkbox` | slot | Con `config.selectAll` | No | Un Checkbox encima de las opciones que las marca o desmarca todas. Su estado se calcula: marcada si lo están todas, a medias si solo algunas y sin marcar si ninguna. |
| `options` | slot | Siempre | No | Los Checkbox del grupo, en columna o en fila según config.orientation. Con casilla madre, en columna y sangrados bajo su etiqueta. |
| `helper-text` | text | Con `data.helperText` | No | Texto de apoyo de todo el grupo, debajo de las opciones. |
| `error-text` | text | Con `state.invalid` | No | Qué falta o qué está mal, en el lugar del texto de ayuda. Es del grupo, no de cada casilla. |

### componentId · lo da quien lo usa

Obligatorio. Identificador del grupo para los tests (por ejemplo, filters-weekdays).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | Sí | `legend` | — | La pregunta o el nombre del grupo («Días de entrega»), sin punto final. |
| `selectAllLabel` | string | — | — | No | `parent-checkbox` | — | La etiqueta de la casilla madre («Todos los días»). Obligatoria con config.selectAll. |
| `helperText` | string | — | — | No | `helper-text` | — | Texto de ayuda del grupo: amplía la leyenda cuando hace falta. |
| `errorText` | string | — | — | No | `error-text` | — | Qué tiene que hacer la persona para corregir el error. Sustituye a helperText mientras state.invalid es true. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `value` | list de string | `[]` | `onValueChange` | `options` | Los data.value de las casillas marcadas. La persona los cambia al pulsar una casilla o la casilla madre: se emite onValueChange con la lista nueva, y quien usa el componente la guarda. Vacía, el grupo empieza sin ninguna marcada. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `options` | `checkbox.size.*` | Tamaño de todas las casillas del grupo, la madre incluida, y de sus etiquetas. Las medidas salen de los tokens checkbox.size.\*. |
| `orientation` | enum | `vertical` · `horizontal` | `vertical` | No | `options` | `checkbox-group.gap.*` | Opciones en columna o en fila. En fila solo caben pocas opciones de etiqueta corta, y no lleva casilla madre. |
| `labelHidden` | boolean | — | `false` | No | `legend` | — | Oculta la leyenda. data.label sigue siendo obligatoria y pasa a ser solo el nombre accesible del grupo. |
| `selectAll` | boolean | — | `false` | No | `parent-checkbox` | — | Añade la casilla madre, que marca o desmarca todas las opciones. Solo en columna: las opciones se sangran bajo su etiqueta. |
| `required` | boolean | — | `false` | No | — | — | Hay que marcar al menos una opción para continuar. La comprobación la describe validation. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `invalid` | boolean | — | `false` | No | `options` | — | Hay un error: todas las casillas pasan a los tokens de error y data.errorText sustituye al texto de ayuda. |
| `disabled` | boolean | — | `false` | No | — | — | No se puede cambiar ninguna opción. Debe explicarse por qué en la pantalla. Para deshabilitar una sola opción, state.disabled del Checkbox. Anula: `interactions`, `events.onValueChange`, `state.invalid`. |

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `group` · teclado: `toggle`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | — | — | Nombre accesible del grupo cuando tiene que ser distinto de data.label. |
| `hint` | string | — | — | No | — | — | Pista adicional que no está en la pantalla. Si hay helperText o errorText, ya se anuncian. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onValueChange` | event · lleva `list` | — | — | No | — | — | Se emite al marcar o desmarcar una casilla, o todas con la casilla madre, con la lista nueva de data.value. Es el aviso de cambio de bindings.value. No se emite con disabled. |

### validation · cómo se valida

Comprueba `required`. Enseña el error al `submit`, activa `state.invalid` y lo explica con `data.errorText`.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `state.invalid` = `true` | que esté `data.errorText` | error | Un error necesita su texto: data.errorText dice qué hacer. |
| `config.required` = `true` | que esté `data.errorText` | warning | Un grupo obligatorio necesita el texto que se enseña si no se marca ninguna opción. |
| `config.selectAll` = `true` | que esté `data.selectAllLabel` | error | La casilla madre necesita su etiqueta: data.selectAllLabel. |

## Variantes y jerarquías

El CheckboxGroup no tiene variantes. Cambian su orientación (`config.orientation`: `vertical` o `horizontal`), la casilla madre (`config.selectAll`), el tamaño de todas sus casillas (`config.size`: `sm`, `md` y `lg`) y su situación (`bindings.value`, `state.invalid` y `state.disabled`).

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

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `checkbox-group.legend.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `checkbox-group.legend.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `checkbox-group.helper.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `checkbox-group.helper.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `checkbox-group.error.text.default` | color | `text.states.error.deep` | #A1221A | #FFAFAA | El tono deep, como el del Checkbox y el del RadioGroup. |
| `checkbox-group.gap.vertical` | dimension | `spacing.8` | 8px | 8px | Entre opciones en columna. |
| `checkbox-group.gap.horizontal` | dimension | `spacing.24` | 24px | 24px | Entre opciones en fila. |
| `checkbox-group.legend-gap` | dimension | `spacing.8` | 8px | 8px | De la leyenda a la primera opción, o a la casilla madre. |
| `checkbox-group.text-gap` | dimension | `spacing.4` | 4px | 4px | De la última opción al texto de ayuda o de error. |
| `checkbox-group.legend-font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `checkbox-group.legend-font-weight` | fontWeight | `font-weight.label` | 600 | 600 | — |
| `checkbox-group.helper-font-size` | dimension | `font-size.body.sm` | 12px | 12px | — |
| `checkbox-group.helper-font-weight` | fontWeight | `font-weight.body` | 400 | 400 | — |
| `checkbox-group.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `checkbox-group.line-height` | number | `line-height.body` | 1.5 | 1.5 | — |

## Contenido

Guía de voz: contenido/mensajes-de-error.

## Accesibilidad

- Rol `group`, con la leyenda como nombre accesible, también con `config.labelHidden`. `accessibility.label` solo si tiene que ser distinto.
- Teclado: cada casilla es una parada de Tab, la madre incluida, y Espacio la marca o la desmarca (`toggle`). Las deshabilitadas no reciben el foco.
- La casilla madre se anuncia con su estado: marcada, sin marcar o mixta (a medias).
- El texto de ayuda y el de error se anuncian con el grupo.
- El error no depende solo del color: `data.errorText` lo explica con palabras, y el contorno de error es el del Checkbox.
- No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

### En iOS

- **Nivel WCAG:** AA · **Rol:** `group`. UIKit y SwiftUI no tienen un rasgo de grupo: el grupo es un contenedor de accesibilidad con la leyenda como etiqueta, y cada casilla se anuncia con su estado.

**VoiceOver**

- Lee la leyenda al entrar en el grupo, y cada casilla con su etiqueta, su estado y su texto de ayuda. La madre a medias se anuncia como «mixto» (`accessibilityValue`).
- Doble toque marca o desmarca. Con teclado externo, Tab pasa entre casillas y Espacio marca o desmarca.
- Con `state.invalid`, se anuncia el error con `UIAccessibility.post(notification: .announcement, …)` cuando aparece, como en el Checkbox.

## Reglas: siempre y nunca

### Siempre

- Para marcar varias opciones de una lista, dos como mínimo.
- Sin máximo de opciones: con más de diez, en grupos por tema, cada uno con su leyenda.
- Cada opción es un Checkbox con su data.value.
- La leyenda dice qué se elige, y cada etiqueta dice una opción, sin punto final.
- La casilla madre, solo en columna y con las opciones sangradas bajo su etiqueta.
- config.required con su data.errorText cuando hay que marcar al menos una para continuar.

### Nunca

- Para elegir una sola opción: eso es un RadioGroup.
- Para opciones cortas, de una o dos palabras y del mismo tipo, que se ven todas a la vez fuera de un formulario: eso son Tags.
- Un grupo con una sola opción: para eso, un Checkbox suelto.
- La casilla madre en fila, o una madre dentro de otra: un solo nivel.
- El error en cada casilla: es del grupo, con data.errorText.
- disabled sin explicar en la pantalla por qué.

## Implementación por plataforma

### iOS

Estado en iOS según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| UIKit | beta | 0.1.0 | 13/11/2026 | UIControl propio que contiene un DSCheckbox por opción en un UIStackView, y la casilla madre si la hay |
| SwiftUI | beta | 0.1.0 | 13/11/2026 | Vista propia del DS con un Binding a la lista de valores marcados y un DSCheckbox por opción |

#### Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.label` | Propiedad `label` | Parámetro `label` |
| `data.selectAllLabel` | Propiedad `selectAllLabel` | Parámetro `selectAllLabel` |
| `data.helperText` | Propiedad `helperText` | Parámetro `helperText` |
| `data.errorText` | Propiedad `errorText` | Parámetro `errorText` |
| `bindings.value` | Propiedad `value: [String]`, con `sendActions(for: .valueChanged)` | `selection: Binding<Set<String>>` |
| `config.size` | Propiedad `size`, que se pasa a cada `DSCheckbox` | Parámetro `size` |
| `config.orientation` | Propiedad `axis` del `UIStackView` | Parámetro `orientation`: `VStack` o `HStack` |
| `config.labelHidden` | Propiedad `labelHidden`: la leyenda pasa a `accessibilityLabel` | `.labelsHidden()` |
| `config.selectAll` | Propiedad `showsSelectAll`: un `DSCheckbox` encima, con su estado calculado de `value` | Parámetro `selectAll` |
| `config.required` | Propiedad `isRequired` (por confirmar) | Parámetro `isRequired` (por confirmar) |
| `state.invalid` | Propiedad `isInvalid` | Parámetro `isInvalid` |
| `state.disabled` | `isEnabled = false` (UIKit lo invierte) | `.disabled(true)` |
| `accessibility.label` | `accessibilityLabel` | `.accessibilityLabel` |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |
| `events.onValueChange` | `addTarget(_:action:for: .valueChanged)` | El `Binding` de `selection`, o `.onChange(of:)` |

#### Área táctil y texto

- **Área táctil:** cada opción, la fila entera, con 44 × 44 pt como mínimo, la casilla madre incluida. La casilla no crece: crece la fila, que mide lo que su área. En columna, las opciones se apilan sin hueco: la separación la da el área, y `checkbox-group.gap.vertical` no se aplica. Así el área de una opción no pisa la de la siguiente.
- **Texto escalable:** Tipo dinámico, la leyenda, las etiquetas y los textos escalan con el ajuste del sistema. Las filas crecen hacia abajo.

#### Reglas de la plataforma

- Los colores salen de los tokens `checkbox-group.*` y `checkbox.*`, como colores dinámicos que cambian con el tema: nunca un color suelto.
- La lista es del grupo: al marcar una opción, el grupo cambia `value` y cada `DSCheckbox` se redibuja. Una casilla nunca desmarca a otra: el `groupID` de producción, que las hacía excluirse, sigue prohibido.
- La separación entre opciones es `checkbox-group.gap.vertical` o `checkbox-group.gap.horizontal`, el `spacing` del `UIStackView`, del `VStack` o del `HStack`.
- La casilla madre no está en `value`: su estado (marcada, a medias o sin marcar) se calcula de cuántas opciones están marcadas.

## Ejemplos de uso

#### UIKit · Básico

```
let days = DSCheckboxGroup(label: "Días de entrega")
days.addOption(DSCheckbox(value: "mon", label: "Lunes"))
days.addOption(DSCheckbox(value: "tue", label: "Martes"))
days.accessibilityIdentifier = "filters-weekdays"
days.addTarget(self, action: #selector(daysChanged), for: .valueChanged)
```

#### SwiftUI · Básico

```
@State private var days: Set<String> = []

DSCheckboxGroup("Días de entrega", selection: $days) {
    DSCheckbox("Lunes", value: "mon")
    DSCheckbox("Martes", value: "tue")
}
.accessibilityIdentifier("filters-weekdays")
```

#### SwiftUI · Casilla madre y estados

```
DSCheckboxGroup("Días de entrega", selection: $days, selectAll: true, selectAllLabel: "Todos los días") { … }
DSCheckboxGroup("Días de entrega", selection: $days, isInvalid: true, errorText: "Elige al menos un día") { … }
DSCheckboxGroup("Días de entrega", selection: $days) { … }
    .disabled(true)
```

## Traducción a Figma

Component set `CheckboxGroup`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `orientation` | variante | `vertical` · `horizontal` | `config.orientation` |
| `value` | variante | valores de ejemplo | `bindings.value` |
| `invalid` | variante | `false` · `true` | `state.invalid` |
| `disabled` | variante | `false` · `true` | `state.disabled` |
| `showLabel` | booleano | invertido | `config.labelHidden` |
| `label` | texto | — | `data.label` |
| `selectAll` | booleano | — | `config.selectAll`: enseña `parent-checkbox` |
| `showHelperText` | booleano | — | `data.helperText`: enseña `helper-text` |
| `helperText` | texto | — | `data.helperText` |
| `errorText` | texto | — | `data.errorText` |

**Sin propiedad propia en Figma:**

- `config.required`: no tiene parte, no cambia el dibujo
- `data.selectAllLabel`: lo enseña `config.selectAll`

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `checkbox-group`: 15 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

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

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta desde las demos de grupo del Checkbox v2.0.0 de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |

## Contrato completo · JSON

Contenido íntegro de `componentes/checkbox-group/checkbox-group.contrato.json`, con SHA-1 `23658a1ab6d7e524ecf8f64a990bf189d0c414f6`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "checkbox-group",
  "name": "CheckboxGroup",
  "version": "0.2.3",
  "category": "inputs",
  "description": "Permite marcar varias opciones de una lista, con su leyenda, su texto de ayuda y su error, y si hace falta una casilla madre que las marca todas. Cada opción es un Checkbox.",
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
      "description": "El grupo entero: leyenda, casilla madre, opciones y textos. Se anuncia como un solo grupo."
    },
    {
      "name": "legend",
      "kind": "text",
      "required": true,
      "description": "La pregunta o el nombre del grupo, encima de las opciones. Con config.labelHidden no se ve, pero sigue siendo el nombre accesible del grupo."
    },
    {
      "name": "parent-checkbox",
      "kind": "slot",
      "presentWhen": "config.selectAll",
      "description": "Un Checkbox encima de las opciones que las marca o desmarca todas. Su estado se calcula: marcada si lo están todas, a medias si solo algunas y sin marcar si ninguna."
    },
    {
      "name": "options",
      "kind": "slot",
      "required": true,
      "description": "Los Checkbox del grupo, en columna o en fila según config.orientation. Con casilla madre, en columna y sangrados bajo su etiqueta."
    },
    {
      "name": "helper-text",
      "kind": "text",
      "presentWhen": "data.helperText",
      "description": "Texto de apoyo de todo el grupo, debajo de las opciones."
    },
    {
      "name": "error-text",
      "kind": "text",
      "presentWhen": "state.invalid",
      "description": "Qué falta o qué está mal, en el lugar del texto de ayuda. Es del grupo, no de cada casilla."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador del grupo para los tests (por ejemplo, filters-weekdays)."
  },
  "data": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "legend",
      "description": "La pregunta o el nombre del grupo («Días de entrega»), sin punto final."
    },
    {
      "name": "selectAllLabel",
      "type": "string",
      "part": "parent-checkbox",
      "description": "La etiqueta de la casilla madre («Todos los días»). Obligatoria con config.selectAll."
    },
    {
      "name": "helperText",
      "type": "string",
      "part": "helper-text",
      "description": "Texto de ayuda del grupo: amplía la leyenda cuando hace falta."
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
      "name": "value",
      "type": "list",
      "items": "string",
      "default": [],
      "changeEvent": "onValueChange",
      "part": "options",
      "description": "Los data.value de las casillas marcadas. La persona los cambia al pulsar una casilla o la casilla madre: se emite onValueChange con la lista nueva, y quien usa el componente la guarda. Vacía, el grupo empieza sin ninguna marcada."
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
      "part": "options",
      "tokens": [
        "checkbox.size.*"
      ],
      "description": "Tamaño de todas las casillas del grupo, la madre incluida, y de sus etiquetas. Las medidas salen de los tokens checkbox.size.*."
    },
    {
      "name": "orientation",
      "type": "enum",
      "values": [
        "vertical",
        "horizontal"
      ],
      "default": "vertical",
      "part": "options",
      "tokens": [
        "checkbox-group.gap.*"
      ],
      "description": "Opciones en columna o en fila. En fila solo caben pocas opciones de etiqueta corta, y no lleva casilla madre."
    },
    {
      "name": "labelHidden",
      "type": "boolean",
      "default": false,
      "part": "legend",
      "description": "Oculta la leyenda. data.label sigue siendo obligatoria y pasa a ser solo el nombre accesible del grupo."
    },
    {
      "name": "selectAll",
      "type": "boolean",
      "default": false,
      "part": "parent-checkbox",
      "description": "Añade la casilla madre, que marca o desmarca todas las opciones. Solo en columna: las opciones se sangran bajo su etiqueta."
    },
    {
      "name": "required",
      "type": "boolean",
      "default": false,
      "description": "Hay que marcar al menos una opción para continuar. La comprobación la describe validation."
    }
  ],
  "state": [
    {
      "name": "invalid",
      "type": "boolean",
      "default": false,
      "part": "options",
      "description": "Hay un error: todas las casillas pasan a los tokens de error y data.errorText sustituye al texto de ayuda."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "No se puede cambiar ninguna opción. Debe explicarse por qué en la pantalla. Para deshabilitar una sola opción, state.disabled del Checkbox.",
      "overrides": [
        "interactions",
        "events.onValueChange",
        "state.invalid"
      ]
    }
  ],
  "interactions": {},
  "accessibility": {
    "role": "group",
    "keyboard": [
      "toggle"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "description": "Nombre accesible del grupo cuando tiene que ser distinto de data.label."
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
      "name": "onValueChange",
      "type": "event",
      "payload": "list",
      "description": "Se emite al marcar o desmarcar una casilla, o todas con la casilla madre, con la lista nueva de data.value. Es el aviso de cambio de bindings.value. No se emite con disabled."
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
      "message": "Un grupo obligatorio necesita el texto que se enseña si no se marca ninguna opción."
    },
    {
      "when": {
        "config.selectAll": true
      },
      "require": {
        "present": "data.selectAllLabel"
      },
      "severity": "error",
      "message": "La casilla madre necesita su etiqueta: data.selectAllLabel."
    }
  ],
  "content": {
    "guideline": "contenido/mensajes-de-error"
  },
  "rules": {
    "always": [
      "Para marcar varias opciones de una lista, dos como mínimo.",
      "Sin máximo de opciones: con más de diez, en grupos por tema, cada uno con su leyenda.",
      "Cada opción es un Checkbox con su data.value.",
      "La leyenda dice qué se elige, y cada etiqueta dice una opción, sin punto final.",
      "La casilla madre, solo en columna y con las opciones sangradas bajo su etiqueta.",
      "config.required con su data.errorText cuando hay que marcar al menos una para continuar."
    ],
    "never": [
      "Para elegir una sola opción: eso es un RadioGroup.",
      "Para opciones cortas, de una o dos palabras y del mismo tipo, que se ven todas a la vez fuera de un formulario: eso son Tags.",
      "Un grupo con una sola opción: para eso, un Checkbox suelto.",
      "La casilla madre en fila, o una madre dentro de otra: un solo nivel.",
      "El error en cada casilla: es del grupo, con data.errorText.",
      "disabled sin explicar en la pantalla por qué."
    ]
  }
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/checkbox-group/checkbox-group.contrato.json` | `23658a1ab6d7e524ecf8f64a990bf189d0c414f6` |
| `componentes/checkbox-group/checkbox-group.guia.md` | `266d2a6254fc1e1be7e8c7411ee7faca29ba068a` |
| `componentes/checkbox-group/checkbox-group.ios.md` | `128da6ee93a3981d8d74b571b9f923c1fdb60ecf` |
| `tokens/componentes/checkbox-group.tokens.json` | `b07933f30e7d3d44eef72b287db6b40c2a99e565` |
