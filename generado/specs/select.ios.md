# Select · iOS

**Versión del contrato:** 0.3.1 · **Categoría:** inputs · **Responsable:** Equipo DSDD · **Estado en iOS:** beta · **Tecnologías:** UIKit, SwiftUI

## Propósito y alcance

Campo para elegir una opción de una lista cerrada, con su etiqueta encima, la opción elegida en la caja, su texto de ayuda y su error. La lista se abre debajo de la caja.

> **Borrador.** Es una propuesta de /dsdd. No reproduce el select de producción: es la mejor versión que se puede construir con los semánticos actuales, con la misma anatomía de campo que el TextField. Los casos que tiene que cubrir salen de las páginas Select y Menu de Web, del SelectField de Android e iOS y del Picker de iOS. Los nombres nativos marcados «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Select sirve para elegir una opción de una lista cerrada: un estado de la república, un motivo de devolución, una talla. La etiqueta va encima de la caja, la caja enseña la opción elegida y, al pulsarla, la lista se abre debajo. Las opciones son SelectOption.

```ejemplo
filled required helper: Estado de entrega
```

Comparte con el TextField la etiqueta, la marca de obligatorio, la caja, el texto de ayuda, el de error y los tokens `field.*`. La diferencia es que no se escribe: se elige. Para escribir un dato libre está el TextField; para ver todas las opciones a la vez, si son pocas, el RadioGroup, el SegmentedButton si son de dos a cinco cortas y homogéneas, o la SelectionCard si cada una necesita un icono o una descripción para compararse.

Esta spec se genera desde `componentes/select/select.contrato.json`, `componentes/select/select.guia.md`, `componentes/select/select.ios.md`, `tokens/componentes/select.tokens.json`, `componentes/select-option/select-option.contrato.json`, `componentes/select-option/select-option.guia.md`, `componentes/select-option/select-option.ios.md`, `tokens/componentes/select-option.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- El estado o el municipio de una dirección de entrega.
- El motivo de una devolución o de una cancelación, de una lista que fija Coppel.
- La talla o el color de un producto, cuando hay más opciones de las que caben a la vista.
- El orden de una lista de resultados: «Más vendidos», «Precio más bajo».

En un formulario va en la misma columna que los TextField, con el mismo `config.size`.

### Cuándo usarlo

```ejemplo
filled helper: Motivo de devolución
```

- La etiqueta encima de la caja, siempre visible: corta, con mayúscula inicial y sin punto final.
- Opciones cortas, que se distinguen por su primera palabra, en un orden que se entienda: alfabético, por frecuencia o el natural del dato.
- Entre 6 y 15 opciones. Con cinco o menos, se ven todas en un RadioGroup, o en un SegmentedButton si son de dos a cinco, cortas y homogéneas; con muchas más, la persona busca: eso es un SearchField.
- El error se enseña al salir del campo y dice cómo corregirlo, en `data.errorText`.
- El mismo `config.size` que el resto de campos del formulario; en las apps, `lg`.

### Cuándo no usarlo

```ejemplo
empty: Elige varias
```

- Elegir varias opciones: eso es un CheckboxGroup.
- Escribir un valor que no está en la lista: eso es un TextField.
- Una fecha, ni con tres Select para el día, el mes y el año: eso es un DatePicker, o un TextField si es lejana, como la de nacimiento.
- Una cantidad, como las piezas de un producto: eso es un NumberField.
- Las opciones de un filtro de resultados, si son pocas y cortas, como los colores: son Tags que se marcan a la vista.
- Una acción en la lista, como «Eliminar» o «Compartir»: el Select elige un dato, no ejecuta nada.
- El placeholder como opción ni como etiqueta.
- El color como única señal del error: `data.errorText` lo dice con palabras y lleva su icono.
- `disabled` para enseñar un dato que no se puede cambiar: eso es `readOnly`.

## Anatomía

```ejemplo
open required helper: Estado de entrega
```

1. **Etiqueta** (`label`): `data.label`, encima de la caja, en `select.label.text` y en seminegrita (`select.label-font-weight`).
2. **Marca de obligatorio** (`required-indicator`): el asterisco, pegado a la última palabra de la etiqueta, con `config.required`.
3. **Caja** (`box`): el rectángulo con `select.box.bg`, `select.box.border`, `select.box.border-width` y `select.radius`. Se pulsa entera y abre o cierra la lista.
4. **Valor** (`value`): la etiqueta de la opción elegida, o `data.placeholder` sin ninguna.
5. **Icono de desplegar** (`expand-icon`): `chevron-down`, en `select.icon`, al final de la caja. Gira 180° con la lista abierta.
6. **Texto de ayuda** (`helper-text`): `data.helperText`, debajo de la caja.
7. **Texto de error** (`error-text`): `data.errorText` con el icono de error delante, en `select.error.*`. Con `state.invalid`, ocupa el lugar del texto de ayuda.
8. **Lista** (`list`): las opciones, en `select.list.bg` con `select.list.border`, `select.list.radius` y la sombra `select.list.shadow`, a `select.list.gap` de la caja. Es la misma en las tres plataformas: en iOS no es el menú del sistema.

**Otros tokens del componente.** Tipografía: `select.label-font-size`, `select.helper-font-size`, `select.font-family`, `select.font-weight`, `select.line-height`. Movimiento: `select.transition-duration`, `select.transition-easing`. Medidas: `select.label-gap`, `select.helper-gap`. Color: `select.helper.text.default`, `select.helper.text.disabled`, `select.helper-icon`. Qué pinta cada uno lo dice su descripción en `select.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `label` | text | Siempre | No | El nombre del dato, encima de la caja y siempre visible. Es el nombre accesible del campo. |
| `required-indicator` | indicator | Con `config.required` | No | El asterisco detrás de la etiqueta. No es la única señal: el campo se anuncia como obligatorio. |
| `box` | control | Siempre | Sí | El rectángulo con borde que enseña la opción elegida. Se pulsa en cualquier punto y abre o cierra la lista. |
| `value` | text | Siempre | No | La etiqueta de la opción elegida (bindings.value), o el placeholder si no hay ninguna. |
| `expand-icon` | icon | Siempre | No | El icono chevron-down de la librería, al final de la caja. Gira 180° mientras la lista está abierta. Es decorativo: el estado abierto se anuncia. |
| `helper-text` | text | Con `data.helperText` | No | Texto de apoyo debajo de la caja: para qué se pide el dato o qué pasa al elegir. |
| `error-text` | text | Con `state.invalid` | No | Qué falta, con el icono de error delante, en el lugar del texto de ayuda. |
| `list` | container | Con `bindings.open` | No | Las opciones (SelectOption) en una capa debajo de la caja, con su sombra y su borde. Enseña hasta seis y desplaza el resto. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, checkout-delivery-state).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | Sí | `label` | — | El nombre del dato, corto (hasta tres palabras), con mayúscula inicial y tildes, sin punto final, signos de exclamación o interrogación ni emojis («Estado de entrega»). Como mucho, 3 palabras. |
| `placeholder` | string | — | — | No | `value` | — | Lo que se ve sin opción elegida («Elige un estado»). Nunca sustituye a la etiqueta ni a la ayuda, y no es una opción de la lista. |
| `helperText` | string | — | — | No | `helper-text` | — | Texto de ayuda: para qué se pide el dato o qué pasa al elegir. |
| `errorText` | string | — | — | No | `error-text` | — | Qué tiene que hacer la persona para corregir el error («Elige un estado»). Sustituye a helperText mientras state.invalid es true. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `value` | string | `` | `onValueChange` | `value` | El data.value de la opción elegida, o «» sin ninguna. La persona lo cambia al elegir una opción: se emite onValueChange con el valor nuevo, y quien usa el componente lo guarda. |
| `open` | boolean | `false` | `onOpenChange` | `list` | Si la lista está abierta. La persona la abre al pulsar la caja o con el teclado, y la cierra al elegir, al pulsar fuera o con Escape: se emite onOpenChange. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `box` | `select.size.*` | Alto de la caja y tamaño del texto, de los tokens select.size.\*: sm para tablas y filtros densos en web, md por defecto en web y lg en las apps. Las opciones de la lista toman el mismo. |
| `required` | boolean | — | `false` | No | `required-indicator` | — | Hay que elegir una opción para continuar. Pinta el asterisco y anuncia el campo como obligatorio; la comprobación la describe validation. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `invalid` | boolean | — | `false` | No | `box` | — | Hay un error: la caja pasa al borde de error y data.errorText sustituye al texto de ayuda. |
| `readOnly` | boolean | — | `false` | No | `box` | — | Se ve la opción elegida y recibe el foco, pero la lista no se abre. Anula: `events.onValueChange`, `events.onOpenChange`, `state.invalid`. |
| `disabled` | boolean | — | `false` | No | — | — | No se puede usar ni enfocar. Debe explicarse por qué en la pantalla. Anula: `interactions`, `events.onValueChange`, `events.onOpenChange`, `state.invalid`, `state.readOnly`. |

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `box` | `hover` · `press` · `focus` |

### accessibility · lo que se anuncia

Rol `combobox` · teclado: `activate` · `navigate` · `select` · `dismiss`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `hint` | string | — | — | No | — | — | Pista adicional que no está en la pantalla. Si hay helperText o errorText, ya se anuncian. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onValueChange` | event · lleva `string` | — | — | No | — | — | Se emite al elegir una opción distinta de la elegida, con su data.value. Es el aviso de cambio de bindings.value. No se emite con disabled ni con readOnly. |
| `onOpenChange` | event · lleva `boolean` | — | — | No | — | — | Se emite al abrir o cerrar la lista, con true o false. Es el aviso de cambio de bindings.open. |

### validation · cómo se valida

Comprueba `required`. Enseña el error al `blur`, activa `state.invalid` y lo explica con `data.errorText`.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `state.invalid` = `true` | que esté `data.errorText` | error | Un error necesita su texto: data.errorText dice qué hacer. |
| `config.required` = `true` | que esté `data.errorText` | warning | Un campo obligatorio necesita el texto que se enseña si se deja sin elegir. |

## Partes con contrato propio

### SelectOption · `select-option`

Una opción de la lista de un Select. Nunca se usa suelta: vive dentro de un Select, que es quien guarda la opción elegida.

> **Borrador.** Es una propuesta de /dsdd, la opción de la lista del Select. Sale del `.Item` de la página Select y del `.MenuItem` de la página Menu de Web, y del Menu de Material 3 de Android. Desde el 29/11/2026 es también la opción de la lista de iOS.

Una opción de la lista de un Select. Nunca se usa suelta: vive dentro de un Select, que es quien guarda la opción elegida y avisa del cambio. Cuándo se usa lo dice la guía del Select.

#### Anatomía

1. **Contenedor** (`container`): la fila entera, del ancho de la lista, en `select-option.bg`. Se pulsa en cualquier punto.
2. **Etiqueta** (`label`): `data.label`, en `select-option.text`; en la elegida, en seminegrita (`select-option.selected-font-weight`).
3. **Icono de elegida** (`check-icon`): `check`, en `select-option.check.icon` (deshabilitada, `select-option.check.icon-disabled`), al final de la fila de la elegida.

**Otros tokens del componente.** Tipografía: `select-option.font-family`, `select-option.font-weight`, `select-option.line-height`. Movimiento: `select-option.transition-duration`, `select-option.transition-easing`. Medidas: `select-option.radius`. Qué pinta cada uno lo dice su descripción en `select-option.tokens.json`.

#### Variantes y jerarquías

Sin variantes. Su tamaño (`config.size`) lo fija el Select: todas las opciones de una lista miden lo mismo, y el alto de cada una es `select-option.size.<tamaño>.height`.

#### API

##### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | Sí | La fila entera de la opción, del ancho de la lista. Se pulsa en cualquier punto. |
| `label` | text | Siempre | No | El texto de la opción. En la elegida va en seminegrita. |
| `check-icon` | icon | Con `state.selected` | No | El icono check de la librería, al final de la fila de la opción elegida. Con la seminegrita, marca la elegida sin depender del color. |

##### componentId · lo da quien lo usa

Obligatorio. Identificador de la opción para los tests (por ejemplo, checkout-delivery-state-nl).

##### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `value` | string | — | — | Sí | — | — | El valor que identifica la opción dentro de su Select («nl»). No se pinta: es lo que recibe onValueChange del Select y lo que guarda su bindings.value. |
| `label` | string | — | — | Sí | `label` | — | Texto de la opción, con mayúscula inicial y sin punto final («Nuevo León»). Es también lo que enseña la caja del Select cuando está elegida. |

##### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

##### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `container` | `select-option.size.*` | Alto de la fila y tamaño del texto. Lo fija el Select con su config.size: todas las opciones de una lista miden lo mismo. |

##### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `selected` | boolean | — | `false` | No | `check-icon` | — | Si es la opción elegida: su data.value es el bindings.value del Select. Lo pone el Select: no se cambia opción por opción. |
| `disabled` | boolean | — | `false` | No | — | — | Esta opción no se puede elegir y la navegación con el teclado la salta. Debe explicarse por qué en la pantalla. Anula: `interactions`. |

##### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `container` | `hover` · `press` · `keyboard-focus` |

##### accessibility · lo que se anuncia

Rol `option` · teclado: `select`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `hint` | string | — | — | No | — | — | Pista adicional que no está en la pantalla. |

##### events · qué avisa

Sin propiedades en esta parte.

##### validation · cómo se valida

No aplica: solo se validan los campos.

##### constraints · reglas que comprueba una máquina

Ninguna.

#### Estados

| Estado | Qué pasa |
|---|---|
| Reposo | Fondo `select-option.bg.default`, el de la lista. |
| Hover | Fondo `select-option.bg.hover`. Solo con cursor. |
| Activa con el teclado | El mismo fondo de hover y un anillo de `select-option.focus-ring.color` por dentro, de `select-option.focus-ring.width`. |
| Pulsada | Fondo `select-option.bg.active`. |
| Elegida | `state.selected`: el check y la etiqueta en seminegrita. Se combina con los anteriores; deshabilitada, el check pasa a `select-option.check.icon-disabled`. |
| Deshabilitada | `state.disabled`: texto en `select-option.text.disabled`; no responde y el teclado la salta. |

#### Accesibilidad

- En Web, cada opción es un `option` de la lista, con `aria-selected` en la elegida y `aria-disabled` en las deshabilitadas.
- La activa con el teclado no recibe el foco del navegador: lo conserva la caja, que apunta a ella con `aria-activedescendant`. Por eso su indicador es propio: fondo y anillo.
- En las apps, la fila entera mide al menos su área táctil y se anuncia con su texto y, si lo está, como seleccionada.
- Lo comprobado: el contraste de los textos, con `validar.mjs`. No se ha probado con lector de pantalla ni en un dispositivo, así que esta guía no lo certifica.

##### En iOS

- **Nivel WCAG:** AA · **Rol:** opción de una lista. Un botón (`.button`) con el rasgo `.selected` solo en la elegida; la etiqueta y el check forman un solo elemento, y el check no se lee aparte.
- La deshabilitada lleva el rasgo `.notEnabled` (UIKit) o `.disabled(true)` (SwiftUI): VoiceOver la lee como «atenuada».

**VoiceOver**

- Lee el texto de la opción, «seleccionado» si es la elegida y su posición en la lista («3 de 12»). La posición no la dice VoiceOver solo en una lista propia: va en el `accessibilityValue` de la celda (por confirmar con VoiceOver y con desarrollo).
- Doble toque la elige y cierra la lista.

#### Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `select-option.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | — |
| `select-option.bg.hover` | color | `surface.states.hover-subtle` | #CAD2F3 | #0B1542 | Con el cursor y la opción activa con el teclado. |
| `select-option.bg.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | — |
| `select-option.bg.disabled` | color | `surface.raised` | #FFFFFF | #2E2E2E | — |
| `select-option.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `select-option.text.hover` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `select-option.text.active` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `select-option.text.disabled` | color | `field.text.disabled` | #8C8C8C | #6B6B6B | — |
| `select-option.check.icon` | color | `icon.default` | #081754 | #E3E3E3 | El check de la elegida. Con la seminegrita, la marca sin depender del color. |
| `select-option.check.icon-disabled` | color | `field.text.disabled` | #8C8C8C | #6B6B6B | El check de la elegida cuando está deshabilitada: el mismo gris que su texto. |
| `select-option.focus-ring.color` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo por dentro de la opción activa con el teclado, sobre el fondo de hover. |
| `select-option.focus-ring.width` | dimension | `focus.width` | 2px | 2px | — |
| `select-option.size.sm.height` | dimension | `size.control.sm` | 32px | 32px | Alto de la fila. |
| `select-option.size.sm.padding-horizontal` | dimension | `spacing.8` | 8px | 8px | — |
| `select-option.size.sm.gap` | dimension | `spacing.8` | 8px | 8px | Entre la etiqueta y el check. |
| `select-option.size.sm.font-size` | dimension | `font-size.body.md` | 14px | 14px | — |
| `select-option.size.sm.icon` | dimension | `size.icon.sm` | 16px | 16px | — |
| `select-option.size.md.height` | dimension | `size.control.md` | 40px | 40px | — |
| `select-option.size.md.padding-horizontal` | dimension | `spacing.12` | 12px | 12px | — |
| `select-option.size.md.gap` | dimension | `spacing.8` | 8px | 8px | — |
| `select-option.size.md.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `select-option.size.md.icon` | dimension | `size.icon.md` | 20px | 20px | — |
| `select-option.size.lg.height` | dimension | `size.control.lg` | 48px | 48px | En las apps, el alto de la fila es su área táctil: 48 dp en Android y 48 pt en iOS. |
| `select-option.size.lg.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | — |
| `select-option.size.lg.gap` | dimension | `spacing.8` | 8px | 8px | — |
| `select-option.size.lg.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `select-option.size.lg.icon` | dimension | `size.icon.md` | 20px | 20px | — |
| `select-option.radius` | dimension | `rounded.none` | 0px | 0px | Sin radio: la opción ocupa el ancho de la lista y el radio es el de la lista. |
| `select-option.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `select-option.font-weight` | fontWeight | `font-weight.body` | 400 | 400 | Opción sin elegir. |
| `select-option.selected-font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Opción elegida, en seminegrita. |
| `select-option.line-height` | number | `line-height.body` | 1.5 | 1.5 | — |
| `select-option.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | — |
| `select-option.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | — |

#### Implementación en iOS

Estado en iOS según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| UIKit | beta | 0.1.0 | 29/11/2026 | Celda propia del DSDD (DSSelectOptionCell, una UICollectionViewListCell) con la etiqueta y el icono check, dentro de la lista del DSSelect (por confirmar con desarrollo) |
| SwiftUI | beta | 0.1.0 | 29/11/2026 | Vista propia del DSDD (DSSelectOption), un Button con un HStack de la etiqueta y el icono check, dentro de la lista del DSSelect (por confirmar con desarrollo) |

##### Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` de la celda | `.accessibilityIdentifier` |
| `data.value` | El valor de la opción en `DSSelectOption` | Parámetro `value` de `DSSelectOption` |
| `data.label` | El `UILabel` de la celda, con el texto de `DSSelectOption` | Parámetro `label` |
| `config.size` | El `size` del `DSSelect` | El `size` del `DSSelect` |
| `state.selected` | Lo pone el `DSSelect`: su valor es el `selectedValue`. La celda enseña el icono `check` y la etiqueta en seminegrita | Lo calcula el `DSSelect`: su `value` es el de la `selection` |
| `state.disabled` | `isEnabled` de `DSSelectOption` en `false`: la celda no se puede elegir (`collectionView(_:shouldSelectItemAt:)` devuelve `false`) | `.disabled(true)` |
| `accessibility.hint` | `accessibilityHint` de la celda | `.accessibilityHint` |

##### Área táctil y texto

- **Área táctil:** la fila entera, con `select-option.size.lg.height` de alto y el ancho de la lista; nunca menos de 44 × 44 pt. Las opciones se apilan sin hueco, así que sus áreas no se pisan.
- **Dynamic Type:** la etiqueta crece con el tamaño de texto del sistema (`UIFontMetrics`, o `.font` con `relativeTo:`) y la fila crece en alto con ella; con letra muy grande la etiqueta pasa a dos líneas en lugar de recortarse.

##### Reglas de la plataforma

- Solo dentro de la lista del `DSSelect`: no es un `UIAction` de un `UIMenu`, ni una fila de un `Picker` o de una `UIPickerView`.
- Los colores, medidas y tipografía salen de los tokens `select-option.*`; nunca el `tintColor` de la app, el resaltado gris de la celda del sistema ni su marca de verificación (`accessoryType = .checkmark`, `UICellAccessory.checkmark`).
- Al pulsar, el fondo pasa a `select-option.bg.active`; con el foco de un teclado externo en iPad, a `select-option.bg.hover` con el anillo de `select-option.focus-ring.color` por dentro, y en iPad con puntero, el sombreado del cursor es también `select-option.bg.hover` (`UIPointerInteraction` o `.hoverEffect`, por confirmar).
- La elegida lleva el icono `check` de la librería al final, en `select-option.check.icon` (deshabilitada, `select-option.check.icon-disabled`), y la etiqueta en `select-option.selected-font-weight`: no depende solo del color.

#### Ejemplos de uso

> **Ejemplo de referencia, sin compilar.**

##### SwiftUI · Opción

```swift
DSSelectOption(value: "nl", label: "Nuevo León")
    .accessibilityIdentifier("checkout-delivery-state-nl")
```

##### UIKit · Opción

```swift
let nuevoLeon = DSSelectOption(value: "nl", label: "Nuevo León")
nuevoLeon.accessibilityIdentifier = "checkout-delivery-state-nl"
```

#### Traducción a Figma

Component set `.SelectOption`, en la página de `Select`: el punto delante lo saca del panel de recursos, porque no se usa suelto.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `selected` | variante | `false` · `true` | `state.selected` |
| `state` | variante | los estados de la plataforma | interactions |
| `label` | texto | — | `data.label` |

**Sin propiedad propia en Figma:**

- `state.disabled`: es el valor `disabled` de la variante `state`
- `data.value`: no tiene parte, no se pinta

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `select-option`: 34 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

#### Reglas: siempre y nunca

##### Siempre

- Dentro de un Select, siempre: el Select guarda la opción elegida y avisa del cambio.
- La etiqueta dice la opción, corta y sin punto final.
- Toda la fila se pulsa, no solo el texto.

##### Nunca

- Una opción suelta, fuera de un Select.
- Iconos decorativos o textos de ayuda en la opción: la lista es para elegir rápido.
- disabled sin explicar en la pantalla por qué.

#### Decisiones

- 29/11/2026 · **También en iOS** (decisión del responsable del DSDD): la lista del Select de iOS deja de ser el menú del sistema y la opción es la misma que en Android, con sus tokens, su check y sus estados. Sustituye la del 17/11, que la dejaba en `not-applicable`, sin borrarla. La correspondencia de cada parte vive ahora en `select-option.ios.md`, no en `select.ios.md`.
- 17/11/2026 · **En iOS no aplica:** las opciones son el menú del sistema (UIMenu, o el Picker de estilo .menu), con su aspecto y su check, así que no hay nada del DSDD que pintar ni dibujar. Es el caso 5 de la norma («lo pinta el sistema operativo»), en un hijo con partOf: `not-applicable` con su motivo, sin campo nuevo (decisión del responsable del DSDD, 16/11/2026). La correspondencia de cada parte vive en select.ios.md.
- 13/11/2026 · **La elegida, con check y seminegrita**, no con fondo: el fondo es de la opción con el cursor. Ver las decisiones del Select.
- 13/11/2026 · **Sin iconos ni texto de ayuda**: el `.MenuItem` de producción los tenía, pero una lista de valores se recorre más rápido sin ellos.
- 13/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. Quedan PENDIENTES de revisar con Diseño y con el equipo de desarrollo.
- 15/12/2026 · **El check de la elegida se apaga con la opción** (CDS-T76): se quedaba en `select-option.check.icon`, el azul marino, junto a un texto gris, y parecía activa. Lleva su token, `select-option.check.icon-disabled`, con el gris del texto.

#### Preguntas abiertas

Ninguna.

#### Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 29/11/2026 | Beta | Primera versión: la opción de marca de la lista del Select de iOS, igual que la de Android (decisión del responsable del DSDD). Hasta hoy el SelectOption no aplicaba en iOS porque las opciones eran el menú del sistema |

#### Contrato completo · JSON

Contenido íntegro de `componentes/select-option/select-option.contrato.json`, con SHA-1 `76a3f44f8db3b22d36ab0e2a910f8629aee68c53`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.2.0",
  "id": "select-option",
  "name": "SelectOption",
  "version": "0.4.0",
  "category": "inputs",
  "description": "Una opción de la lista de un Select. Nunca se usa suelta: vive dentro de un Select, que es quien guarda la opción elegida.",
  "partOf": "select",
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
      "description": "La fila entera de la opción, del ancho de la lista. Se pulsa en cualquier punto."
    },
    {
      "name": "label",
      "kind": "text",
      "required": true,
      "description": "El texto de la opción. En la elegida va en seminegrita."
    },
    {
      "name": "check-icon",
      "kind": "icon",
      "presentWhen": "state.selected",
      "description": "El icono check de la librería, al final de la fila de la opción elegida. Con la seminegrita, marca la elegida sin depender del color."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la opción para los tests (por ejemplo, checkout-delivery-state-nl)."
  },
  "data": [
    {
      "name": "value",
      "type": "string",
      "required": true,
      "description": "El valor que identifica la opción dentro de su Select («nl»). No se pinta: es lo que recibe onValueChange del Select y lo que guarda su bindings.value."
    },
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "label",
      "description": "Texto de la opción, con mayúscula inicial y sin punto final («Nuevo León»). Es también lo que enseña la caja del Select cuando está elegida."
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
      "part": "container",
      "tokens": [
        "select-option.size.*"
      ],
      "description": "Alto de la fila y tamaño del texto. Lo fija el Select con su config.size: todas las opciones de una lista miden lo mismo."
    }
  ],
  "state": [
    {
      "name": "selected",
      "type": "boolean",
      "default": false,
      "part": "check-icon",
      "description": "Si es la opción elegida: su data.value es el bindings.value del Select. Lo pone el Select: no se cambia opción por opción."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "Esta opción no se puede elegir y la navegación con el teclado la salta. Debe explicarse por qué en la pantalla.",
      "overrides": [
        "interactions"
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
    "role": "option",
    "keyboard": [
      "select"
    ],
    "properties": [
      {
        "name": "hint",
        "type": "string",
        "description": "Pista adicional que no está en la pantalla."
      }
    ]
  },
  "events": [],
  "constraints": [],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Dentro de un Select, siempre: el Select guarda la opción elegida y avisa del cambio.",
      "La etiqueta dice la opción, corta y sin punto final.",
      "Toda la fila se pulsa, no solo el texto."
    ],
    "never": [
      "Una opción suelta, fuera de un Select.",
      "Iconos decorativos o textos de ayuda en la opción: la lista es para elegir rápido.",
      "disabled sin explicar en la pantalla por qué."
    ]
  }
}
```

## Variantes y jerarquías

```ejemplo
filled sm: Pequeño
filled md: Mediano
filled lg: Grande
```

El Select no tiene variantes de jerarquía. Cambia el tamaño (`config.size`), y las opciones de la lista toman el mismo.

| Tamaño | Alto de la caja y de cada opción | Texto | Cuándo |
|---|---|---|---|
| `sm` | `select.size.sm.height` | `font-size.body.md` | Tablas y filtros densos en web |
| `md` | `select.size.md.height` | `font-size.body.lg` | Por defecto en web |
| `lg` | `select.size.lg.height` | `font-size.body.lg` | Apps, y formularios destacados en web |

La lista mide lo que la caja de ancho, enseña hasta seis opciones y desplaza el resto. Flota encima de la ayuda y de lo que haya debajo, sin moverlo.

## Estados

```ejemplo
empty helper: Vacío
filled helper: Con valor
empty hover helper: Con el cursor
open helper: Abierto
invalid: Con error
read-only helper: Solo lectura
filled disabled helper: Deshabilitado
```

| Estado | Qué pasa |
|---|---|
| Reposo | Borde de 1 px en `select.box.border.default`, con al menos 3:1 sobre la superficie. Sin opción elegida, se ve el placeholder en `select.value.text.placeholder`. |
| Hover | El borde oscurece a `select.box.border.hover`. Solo con cursor. |
| Foco | El borde pasa a 2 px y a `select.box.border.focus`. Cambian a la vez el grosor y el color. |
| Abierto | `bindings.open`: la caja sigue con el borde de foco, el chevron gira y la lista aparece debajo. Se cierra al elegir, al pulsar fuera o con Escape. |
| Con valor | La etiqueta de la opción elegida en `select.value.text.default`; si no cabe, se corta con puntos suspensivos. |
| Error | `state.invalid`: borde de 2 px en `select.box.border.invalid` y `data.errorText` con su icono en lugar de la ayuda. Lo activa `validation` al salir del campo sin elegir, o lo declara quien usa el componente. |
| Solo lectura | `state.readOnly`: caja en `select.box.bg.read-only`, el placeholder, si está vacío, en `select.value.text.placeholder-read-only`, y el mismo borde que el reposo, que da 3:1. Recibe el foco y se lee, pero la lista no se abre; sin hover y sin error. |
| Deshabilitado | `state.disabled`: gris, sin interacciones ni eventos. Gana a todos los demás estados. |

Las opciones de la lista son SelectOption (`select-option`), con sus propios estados: con el cursor, activa con el teclado, pulsada, elegida y deshabilitada.

### En iOS

Los tokens `select.box.*` cambian con `isInvalid`, `isReadOnly`, `isEnabled` y la lista abierta: abierta, la caja toma el borde de foco y el chevron gira. Las opciones cambian con sus propios estados (`select-option.ios.md`). No hay hover en táctil; en iPad con puntero, el de la caja es `select.box.border.hover`.

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `select.box.bg.default` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `select.box.bg.hover` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `select.box.bg.focus` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `select.box.bg.read-only` | color | `surface.background.subtle` | #E3E3E3 | #1A1A1A | — |
| `select.box.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | — |
| `select.box.border.default` | color | `field.border.strong` | #6B6B6B | #8C8C8C | 3:1 sobre las tres superficies en los dos temas (WCAG 1.4.11): field.border.default no llega. |
| `select.box.border.hover` | color | `field.border.hover` | #2E2E2E | #C9C9C9 | — |
| `select.box.border.focus` | color | `field.border.focus` | #1C42E8 | #758BEC | Con foco y con la lista abierta. |
| `select.box.border.invalid` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `select.box.border.read-only` | color | `field.border.strong` | #6B6B6B | #8C8C8C | El mismo que el reposo: 3:1 sobre las superficies (WCAG 1.4.11), porque el solo lectura recibe el foco. Se distingue por el fondo y porque no abre la lista. |
| `select.box.border.disabled` | color | `field.border.disabled` | #B5B5B5 | #4A4A4A | — |
| `select.box.border-width.default` | dimension | `border-width.1` | 1px | 1px | — |
| `select.box.border-width.focus` | dimension | `border-width.2` | 2px | 2px | Con foco, con la lista abierta y con error: el grosor y el color cambian a la vez, así que el foco no depende solo del color. |
| `select.value.text.default` | color | `field.text.default` | #081754 | #E3E3E3 | — |
| `select.value.text.placeholder` | color | `field.text.placeholder` | #6B6B6B | #A0A0A0 | — |
| `select.value.text.placeholder-read-only` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | El placeholder de un campo vacío de solo lectura, sobre box.bg.read-only: 6,91:1 en Coppel Light y 8,49:1 en Coppel Dark. Con field.text.placeholder se quedaba en 4,15:1 en Light. |
| `select.value.text.disabled` | color | `field.text.disabled` | #8C8C8C | #6B6B6B | — |
| `select.icon.default` | color | `icon.default` | #081754 | #E3E3E3 | El chevron, 3:1 sobre la caja. |
| `select.icon.disabled` | color | `field.text.disabled` | #8C8C8C | #6B6B6B | — |
| `select.label.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `select.label.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `select.helper.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `select.helper.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `select.error.text` | color | `text.states.error.deep` | #A1221A | #FFAFAA | — |
| `select.error.icon` | color | `icon.states.error.deep` | #A1221A | #FFAFAA | — |
| `select.list.bg` | color | `surface.raised` | #FFFFFF | #2E2E2E | — |
| `select.list.border` | color | `field.border.default` | #8C8C8C | #8C8C8C | Separa la lista de lo que tapa, también en Coppel Dark, donde la sombra apenas se ve. |
| `select.list.border-width` | dimension | `border-width.1` | 1px | 1px | — |
| `select.list.radius` | dimension | `rounded.sm` | 8px | 8px | — |
| `select.list.padding-vertical` | dimension | `spacing.4` | 4px | 4px | Arriba y abajo de la primera y la última opción. |
| `select.list.gap` | dimension | `spacing.4` | 4px | 4px | Entre la caja y la lista. |
| `select.list.shadow` | shadow | `elevation.mid` | 0px 4px 8px 0px #000000 · 30 % | 0px 4px 8px 0px #000000 · 30 % | — |
| `select.list.layer` | number | `layer.dropdown` | 1000 | 1000 | La lista queda por encima del contenido de la página. |
| `select.size.sm.height` | dimension | `size.control.sm` | 32px | 32px | Alto de la caja. |
| `select.size.sm.padding-horizontal` | dimension | `spacing.8` | 8px | 8px | — |
| `select.size.sm.gap` | dimension | `spacing.6` | 6px | 6px | Entre el valor y el chevron. |
| `select.size.sm.font-size` | dimension | `font-size.body.md` | 14px | 14px | Texto de la opción elegida o del placeholder. |
| `select.size.sm.icon` | dimension | `size.icon.sm` | 16px | 16px | — |
| `select.size.md.height` | dimension | `size.control.md` | 40px | 40px | — |
| `select.size.md.padding-horizontal` | dimension | `spacing.12` | 12px | 12px | — |
| `select.size.md.gap` | dimension | `spacing.8` | 8px | 8px | — |
| `select.size.md.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `select.size.md.icon` | dimension | `size.icon.md` | 20px | 20px | — |
| `select.size.lg.height` | dimension | `size.control.lg` | 48px | 48px | — |
| `select.size.lg.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | — |
| `select.size.lg.gap` | dimension | `spacing.8` | 8px | 8px | — |
| `select.size.lg.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `select.size.lg.icon` | dimension | `size.icon.md` | 20px | 20px | — |
| `select.radius` | dimension | `rounded.sm` | 8px | 8px | Radio de la caja, el mismo en los tres tamaños. |
| `select.label-gap` | dimension | `spacing.6` | 6px | 6px | Entre la etiqueta y la caja. |
| `select.helper-gap` | dimension | `spacing.4` | 4px | 4px | Entre la caja y el texto de ayuda o de error. |
| `select.label-font-size` | dimension | `font-size.label.md` | 14px | 14px | Etiqueta, en los tres tamaños. |
| `select.helper-font-size` | dimension | `font-size.body.sm` | 12px | 12px | Texto de ayuda y de error. |
| `select.helper-icon` | dimension | `size.icon.sm` | 16px | 16px | Icono del texto de error. |
| `select.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `select.label-font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Etiqueta en seminegrita: se distingue del valor sin depender del color. |
| `select.font-weight` | fontWeight | `font-weight.body` | 400 | 400 | Valor, ayuda y error. |
| `select.line-height` | number | `line-height.body` | 1.5 | 1.5 | — |
| `select.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | Giro del chevron y aparición de la lista. |
| `select.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | — |

## Contenido

Guía de voz: contenido/mensajes-de-error. Límites: `label`, como mucho 3 palabras.

## Accesibilidad

- En Web, el patrón es el combobox de solo selección de WAI-ARIA: la caja tiene el rol `combobox` y abre una lista `listbox` de opciones `option`. El nombre accesible es `data.label`, siempre en pantalla.
- Con la lista cerrada, Intro, Espacio o la flecha abajo la abren; las flechas recorren las opciones, Intro elige y cierra, Escape cierra sin elegir y Tab sale. Escribir una letra salta a la primera opción que empieza por ella.
- La opción activa con el teclado tiene el fondo de hover y un anillo de foco por dentro; la elegida, el icono `check` y la seminegrita. Ninguna depende solo del color.
- El texto de ayuda y el de error se anuncian después del nombre; el error, también al aparecer. `config.required` anuncia el campo como obligatorio.
- En las apps, la caja se anuncia como campo de selección con su valor y su estado abierto o cerrado, y cada opción mide al menos su área táctil.
- El borde de reposo, el de solo lectura, el de foco y el de error dan al menos 3:1 sobre las tres superficies en Coppel Light y Coppel Dark (WCAG 1.4.11), con los mismos `field.*` que el TextField. El texto, el placeholder, la ayuda y el error dan 4,5:1.
- Lo comprobado: el contraste de los textos, con `validar.mjs`. No se ha probado con lector de pantalla ni en un dispositivo, así que esta guía no lo certifica.

### En iOS

- **Nivel WCAG:** AA · **Rol:** campo de selección. La caja es un botón (`.button`) cuyo valor (`accessibilityValue`) es la opción elegida, o el placeholder sin ninguna.

**VoiceOver**

- Lee la etiqueta, «obligatorio» si lo es, la opción elegida, «botón», si la lista está abierta o cerrada («contraído» o «desplegado», en el `accessibilityValue`; por confirmar con VoiceOver) y la ayuda o el error.
- Al abrir, el foco pasa a la opción elegida, o a la primera si no hay ninguna (`UIAccessibility.post(notification: .screenChanged, argument:)`). La lista es modal (`accessibilityViewIsModal = true`, `.accessibilityAddTraits(.isModal)`): el foco no sale de ella mientras está abierta.
- Cada opción se anuncia con su texto, «seleccionado» si es la elegida y su posición («3 de 12»), como dice `select-option.ios.md`.
- El gesto de escape (`accessibilityPerformEscape()`, `.accessibilityAction(.escape)`) cierra sin elegir. Al cerrar, el foco vuelve a la caja (`UIAccessibility.post(notification: .layoutChanged, argument:)`).
- Con teclado externo en iPad, Espacio o Intro abren la lista, las flechas recorren las opciones, Intro elige y cierra, y Escape cierra sin elegir.

## Reglas: siempre y nunca

### Siempre

- La etiqueta encima de la caja, siempre visible: corta, con mayúscula inicial y sin punto final.
- Opciones cortas, que se distinguen por su primera palabra, en un orden que se entienda: alfabético, por frecuencia o el natural del dato.
- Entre 6 y 15 opciones. Con cinco o menos, se ven todas en un RadioGroup, o en un SegmentedButton si son de dos a cinco, cortas y homogéneas; con muchas más, la persona busca: eso es un SearchField.
- El error se enseña al salir del campo y dice cómo corregirlo, en data.errorText.
- El mismo config.size que el resto de campos del formulario; en las apps, lg.

### Nunca

- Elegir varias opciones: eso es un CheckboxGroup.
- Escribir un valor que no está en la lista: eso es un TextField.
- Una fecha, ni con tres Select para el día, el mes y el año: eso es un DatePicker, o un TextField si es lejana, como la de nacimiento.
- Una cantidad, como las piezas de un producto: eso es un NumberField.
- Las opciones de un filtro de resultados, si son pocas y cortas, como los colores: son Tags que se marcan a la vista.
- Una acción en la lista, como «Eliminar» o «Compartir»: el Select elige un dato, no ejecuta nada.
- El placeholder como opción ni como etiqueta.
- El color como única señal del error: data.errorText lo dice con palabras y lleva su icono.
- disabled para enseñar un dato que no se puede cambiar: eso es readOnly.

## Implementación por plataforma

### iOS

Estado en iOS según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| UIKit | beta | 0.2.0 | 29/11/2026 | Vista propia del DSDD (DSSelect, un UIControl) con la etiqueta, la caja y el texto de ayuda, y la lista de marca en una capa propia anclada debajo de la caja, con una UICollectionView de DSSelectOptionCell (por confirmar con desarrollo) |
| SwiftUI | beta | 0.2.0 | 29/11/2026 | Vista propia del DSDD (DSSelect) con la etiqueta, la caja y el texto de ayuda, y la lista de marca en un overlay anclado debajo de la caja, con un ScrollView de DSSelectOption (por confirmar con desarrollo) |

#### Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.label` | Propiedad `label` | Parámetro `label` |
| `data.placeholder` | Propiedad `placeholder`, el texto de la caja sin elegida | Parámetro `placeholder` |
| `data.helperText` · `data.errorText` | Propiedades `helperText` y `errorText` | Parámetros `helperText` y `errorText` |
| `bindings.value` | `selectedValue`, con la acción `.valueChanged` | `selection: Binding<String>` |
| `bindings.open` | `isOpen`, con la acción `.editingDidBegin` al abrir y `.editingDidEnd` al cerrar (por confirmar) | `isOpen: Binding<Bool>` |
| `config.size` | Propiedad `size` | Parámetro `size` |
| `config.required` | Propiedad `isRequired` | Parámetro `isRequired` |
| `state.invalid` | Propiedad `isInvalid` | Parámetro `isInvalid` |
| `state.readOnly` | Propiedad `isReadOnly`: la caja recibe el foco y no abre la lista | Parámetro `isReadOnly` |
| `state.disabled` | `isEnabled = false` | `.disabled(true)` |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |
| `events.onValueChange` | La acción `.valueChanged` del `DSSelect` | El `Binding` de `selection`, o `.onChange(of:)` |
| `events.onOpenChange` | Las acciones `.editingDidBegin` y `.editingDidEnd` (por confirmar) | El `Binding` de `isOpen`, o `.onChange(of:)` |

#### Variantes

Sin variantes. En las apps se usa `config.size` `lg`, y las opciones de la lista toman el mismo.

#### Área táctil y texto

- **Área táctil de la caja:** la caja entera abre y cierra la lista, con 44 × 44 pt como mínimo.
- **Área táctil de cada opción:** la fila entera, con 44 × 44 pt como mínimo (`select-option.ios.md`). Las opciones se apilan sin hueco y la lista queda a `select.list.gap` de la caja, así que ninguna área pisa a otra.
- **Dynamic Type:** la etiqueta, el valor, la ayuda y las opciones crecen con el tamaño de texto del sistema (`UIFontMetrics`, o `.font` con `relativeTo:`); la caja y las filas crecen en alto.

#### Temas

Los colores de la caja y de la lista salen de los tokens `select.*` y `select-option.*` como colores dinámicos que cambian con el tema (Coppel Light y Coppel Dark). La lista no usa el material ni el fondo del sistema.

#### Reglas de la plataforma

- La lista es de marca, igual que en Android: una capa propia anclada debajo de la caja, del ancho de la caja, con el fondo `select.list.bg`, el borde `select.list.border` de `select.list.border-width`, el radio `select.list.radius`, la sombra `select.list.shadow` y `select.list.padding-vertical` arriba y abajo. Va por encima del contenido de la pantalla (`select.list.layer`) y no la recorta el contenedor de la caja.
- Enseña hasta seis opciones y desplaza el resto. Si no cabe debajo de la caja, se abre encima.
- Aparece y se cierra en `select.transition-duration` con `select.transition-easing`, igual que el giro del chevron; con Reducir movimiento (`UIAccessibility.isReduceMotionEnabled`, `accessibilityReduceMotion`), sin desplazamiento ni giro animado.
- Se cierra al elegir, al pulsar fuera de la lista y con el gesto de escape de VoiceOver.
- No se usa el menú del sistema (`UIMenu`, `Picker` con `pickerStyle(.menu)`), ni una hoja de acciones (`UIAlertController` con `.actionSheet`, `confirmationDialog`), ni un popover que el sistema adapte a hoja en el iPhone: el Select es el del DSDD, igual que en Android.
- La rueda (`UIPickerView`) no se usa para elegir una opción, ni el `Picker` con `pickerStyle(.wheel)`: queda para fechas y horas.
- Cada opción es un SelectOption (`select-option.ios.md`).

## Ejemplos de uso

> **Ejemplo de referencia, sin compilar.**

#### SwiftUI · Básico

```swift
@State private var estado = ""

DSSelect("Estado de entrega", selection: $estado, options: [
    DSSelectOption(value: "nl", label: "Nuevo León"),
    DSSelectOption(value: "jal", label: "Jalisco"),
])
.placeholder("Elige un estado")
.size(.lg)
.accessibilityIdentifier("checkout-delivery-state")
```

#### UIKit · Básico

```swift
let estado = DSSelect(label: "Estado de entrega")
estado.placeholder = "Elige un estado"
estado.options = [
    DSSelectOption(value: "nl", label: "Nuevo León"),
    DSSelectOption(value: "jal", label: "Jalisco"),
]
estado.size = .lg
estado.accessibilityIdentifier = "checkout-delivery-state"
estado.addTarget(self, action: #selector(estadoCambiado), for: .valueChanged)
```

## Traducción a Figma

Component set `Select`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `filled` | variante | `false` · `true` | `bindings.value`: vacío o con valor |
| `open` | variante | `false` · `true` | `bindings.open` |
| `state` | variante | los estados de la plataforma | interactions |
| `label` | texto | — | `data.label` |
| `required` | booleano | — | `config.required`: enseña `required-indicator` |
| `placeholder` | texto | — | `data.placeholder` |
| `value` | texto | — | `bindings.value` |
| `showHelperText` | booleano | — | `data.helperText`: enseña `helper-text` |
| `helperText` | texto | — | `data.helperText` |
| `errorText` | texto | — | `data.errorText` |

**Sin propiedad propia en Figma:**

- `state.invalid`: es el valor `invalid` de la variante `state`
- `state.readOnly`: es el valor `read-only` de la variante `state`
- `state.disabled`: es el valor `disabled` de la variante `state`

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `select`: 59 variables, una por token de «Tokens autorizados» salvo el que es sombra o tipografía compuesta, que en Figma es un estilo de Foundations. Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 17/11/2026 · **Las opciones de iOS las pinta el sistema**, así que el `.SelectOption` no aplica en iOS (decisión del responsable del DSDD, 16/11/2026); la correspondencia de cada parte de la opción con UIKit y SwiftUI pasa a select.ios.md.
- 13/11/2026 · **La mejor versión, no la de hoy**, como el TextField: las páginas Select y Menu de Web, el SelectField de las apps y el Picker de iOS sirven de inventario de casos. Lo pidió el responsable del sistema de diseño.
- 13/11/2026 · **La misma anatomía y los mismos `field.*` que el TextField**: etiqueta encima en seminegrita, borde `field.border.strong` de 1 px que pasa a 2 con foco y error, error en tono deep, sin estado de éxito, error al salir del campo. Así un formulario con los dos se ve como una sola pieza.
- 13/11/2026 · **Abierto es foco, no error.** La variante Open de producción en Web lleva el borde de error; aquí la caja abierta conserva el borde de foco y el chevron gira, como en las apps.
- 13/11/2026 · **Las opciones son un componente hijo, SelectOption**, como el Radio del RadioGroup y como el Item de Chakra, Radix y Spectrum: cada opción tiene su valor, su texto y sus estados.
- 13/11/2026 · **La elegida se marca con un check y seminegrita, sin fondo propio.** `surface.selected` y `surface.states.hover-subtle` son el mismo azul en Coppel Light: con fondo, la opción elegida y la que tiene el cursor no se distinguirían. El fondo queda para la opción con el cursor o activa con el teclado, que además lleva un anillo de foco.
- 13/11/2026 · **Una sola opción, sin búsqueda ni escritura.** Elegir varias es el CheckboxGroup, y filtrar escribiendo es el SearchField (F6). Sin iconos en las opciones: la página Menu de Web los tenía, pero en una lista de valores distraen.
- 13/11/2026 · **Hasta seis opciones a la vista**, y el resto se desplaza dentro de la lista. Es el término medio entre el Menu de 4 y el de 12 de producción.
- 13/11/2026 · **En iOS, el menú del sistema** (`Picker` con estilo `.menu` en SwiftUI y `UIMenu` en UIKit), no la rueda: es la presentación nativa que pide el plan de la familia, se lee con VoiceOver sin trabajo extra y la rueda queda para fechas y horas. La caja es del DS; la lista, del sistema, así que en iOS los tokens `select.list.*` y `select-option.*` no se aplican.
- 13/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. Quedan PENDIENTES de revisar con Diseño y con el equipo de desarrollo.
- 18/11/2026 · **La SelectionCard, en la Definición.** Para pocas opciones que necesitan un icono o una descripción para compararse, la alternativa al Select es la SelectionCard, no solo el RadioGroup (CDS-T46; contrastado con Carbon, GOV.UK y WCAG 1.3.1).
- 18/11/2026 · **Una fecha no se pide con Select.** Tres desplegables para el día, el mes y el año obligan a recorrer listas larguísimas: es un DatePicker, o un TextField si la fecha es lejana (CDS-T46; contrastado con GOV.UK, Material 3 y Spectrum).
- 18/11/2026 · **Una cantidad es un NumberField**, como ya decía la guía del TextField (CDS-T46; contrastado con Apple HIG, Spectrum y Carbon).
- 18/11/2026 · **Las opciones de un filtro de resultados, si son pocas y cortas, son Tags**, que ya cubren los filtros; el Select queda para un filtro de una opción entre muchas (CDS-T46; contrastado con Material 3 y Polaris).
- 29/11/2026 · **En iOS, la lista es de marca, igual que en Android** (decisión del responsable del DSDD, que la mantiene aunque el Figma de producción de iOS documenta la rueda, `UIPickerView`, o la hoja de acciones, `UIAlertController`; con el criterio general del DSDD: todo componente es de marca e igual en Android e iOS, y al sistema solo va lo que pinta el sistema operativo; `_norma-contrato.md`, «Marca o sistema», fuente v6.28.1). Sustituye la del 13/11 sobre el menú del sistema (`Picker` con estilo `.menu` y `UIMenu`) y la del 17/11 sobre las opciones de iOS, sin borrarlas: la lista se abre debajo de la caja con los tokens `select.list.*`, y cada opción es un SelectOption con sus tokens, su check y sus estados, como en Android. La rueda sigue reservada para fechas y horas. Producción de iOS tampoco usaba el menú: su `SelectField` documenta la rueda (`UIPickerView`), que el DSDD descartó el 13/11, o una hoja de acciones (`UIAlertController`), y las dos son del sistema.
- 13/12/2026 · **De dos a cinco opciones cortas a la vista, un SegmentedButton** (CDS-T126; frontera decidida por el responsable del DSDD el 13/12/2026, como la de Lyft): con seis o más, el Select (la regla pasa de «entre 5 y 15» a «entre 6 y 15», para que el cinco no sea de los dos); con dos a cinco, cortas y homogéneas, se ven todas en un SegmentedButton, y si son largas o llevan descripción, en un RadioGroup. Cambian la Definición y la regla del número de opciones, en su sitio. Contrato 0.3.1.
- 15/12/2026 · **La ayuda no se mueve al abrir** (CDS-T76): la lista flota encima de la ayuda y de lo que haya debajo, y al cerrar todo sigue en su sitio. En React ya era así; el máster de Figma y la vista previa del site la empujaban hacia abajo.
- 15/12/2026 · **Solo lectura y vacío: el placeholder, en `select.value.text.placeholder-read-only`** (CDS-T76). El gris del placeholder sobre el fondo de solo lectura daba 4,15:1 en Coppel Light; con `text.body.secondary` da 6,91:1, y 8,49:1 en Coppel Dark.
- 15/12/2026 · **El asterisco va pegado a la última palabra de la etiqueta** (CDS-T76): con una etiqueta de dos líneas se quedaba a la derecha del bloque, lejos del texto.

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta de /dsdd. Sustituye a `SelectField` y al `Picker` de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 17/11/2026 | Beta | Las opciones de iOS, del sistema: su correspondencia pasa a select.ios.md |
| 0.3.0 | 29/11/2026 | Beta | La lista, de marca como en Android, con sus tokens y sus opciones SelectOption (decisión del responsable del DSDD): deja de ser el menú del sistema |
| 0.3.1 | 13/12/2026 | Beta | El SegmentedButton en la Definición y en la regla del número de opciones de la guía, contrato 0.3.1 (CDS-T126). Sin cambios en esta plataforma |

## Contrato completo · JSON

Contenido íntegro de `componentes/select/select.contrato.json`, con SHA-1 `6a0dcfafccff697f4b056963b89016f3411893cc`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "select",
  "name": "Select",
  "version": "0.3.1",
  "category": "inputs",
  "description": "Campo para elegir una opción de una lista cerrada, con su etiqueta encima, la opción elegida en la caja, su texto de ayuda y su error. La lista se abre debajo de la caja.",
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
      "description": "El nombre del dato, encima de la caja y siempre visible. Es el nombre accesible del campo."
    },
    {
      "name": "required-indicator",
      "kind": "indicator",
      "presentWhen": "config.required",
      "description": "El asterisco detrás de la etiqueta. No es la única señal: el campo se anuncia como obligatorio."
    },
    {
      "name": "box",
      "kind": "control",
      "required": true,
      "interactive": true,
      "description": "El rectángulo con borde que enseña la opción elegida. Se pulsa en cualquier punto y abre o cierra la lista."
    },
    {
      "name": "value",
      "kind": "text",
      "required": true,
      "description": "La etiqueta de la opción elegida (bindings.value), o el placeholder si no hay ninguna."
    },
    {
      "name": "expand-icon",
      "kind": "icon",
      "required": true,
      "description": "El icono chevron-down de la librería, al final de la caja. Gira 180° mientras la lista está abierta. Es decorativo: el estado abierto se anuncia."
    },
    {
      "name": "helper-text",
      "kind": "text",
      "presentWhen": "data.helperText",
      "description": "Texto de apoyo debajo de la caja: para qué se pide el dato o qué pasa al elegir."
    },
    {
      "name": "error-text",
      "kind": "text",
      "presentWhen": "state.invalid",
      "description": "Qué falta, con el icono de error delante, en el lugar del texto de ayuda."
    },
    {
      "name": "list",
      "kind": "container",
      "presentWhen": "bindings.open",
      "description": "Las opciones (SelectOption) en una capa debajo de la caja, con su sombra y su borde. Enseña hasta seis y desplaza el resto."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, checkout-delivery-state)."
  },
  "data": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "label",
      "maxWords": 3,
      "description": "El nombre del dato, corto (hasta tres palabras), con mayúscula inicial y tildes, sin punto final, signos de exclamación o interrogación ni emojis («Estado de entrega»)."
    },
    {
      "name": "placeholder",
      "type": "string",
      "part": "value",
      "description": "Lo que se ve sin opción elegida («Elige un estado»). Nunca sustituye a la etiqueta ni a la ayuda, y no es una opción de la lista."
    },
    {
      "name": "helperText",
      "type": "string",
      "part": "helper-text",
      "description": "Texto de ayuda: para qué se pide el dato o qué pasa al elegir."
    },
    {
      "name": "errorText",
      "type": "string",
      "part": "error-text",
      "description": "Qué tiene que hacer la persona para corregir el error («Elige un estado»). Sustituye a helperText mientras state.invalid es true."
    }
  ],
  "bindings": [
    {
      "name": "value",
      "type": "string",
      "default": "",
      "changeEvent": "onValueChange",
      "part": "value",
      "description": "El data.value de la opción elegida, o «» sin ninguna. La persona lo cambia al elegir una opción: se emite onValueChange con el valor nuevo, y quien usa el componente lo guarda."
    },
    {
      "name": "open",
      "type": "boolean",
      "default": false,
      "changeEvent": "onOpenChange",
      "part": "list",
      "description": "Si la lista está abierta. La persona la abre al pulsar la caja o con el teclado, y la cierra al elegir, al pulsar fuera o con Escape: se emite onOpenChange."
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
        "select.size.*"
      ],
      "description": "Alto de la caja y tamaño del texto, de los tokens select.size.*: sm para tablas y filtros densos en web, md por defecto en web y lg en las apps. Las opciones de la lista toman el mismo."
    },
    {
      "name": "required",
      "type": "boolean",
      "default": false,
      "part": "required-indicator",
      "description": "Hay que elegir una opción para continuar. Pinta el asterisco y anuncia el campo como obligatorio; la comprobación la describe validation."
    }
  ],
  "state": [
    {
      "name": "invalid",
      "type": "boolean",
      "default": false,
      "part": "box",
      "description": "Hay un error: la caja pasa al borde de error y data.errorText sustituye al texto de ayuda."
    },
    {
      "name": "readOnly",
      "type": "boolean",
      "default": false,
      "part": "box",
      "description": "Se ve la opción elegida y recibe el foco, pero la lista no se abre.",
      "overrides": [
        "events.onValueChange",
        "events.onOpenChange",
        "state.invalid"
      ]
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "No se puede usar ni enfocar. Debe explicarse por qué en la pantalla.",
      "overrides": [
        "interactions",
        "events.onValueChange",
        "events.onOpenChange",
        "state.invalid",
        "state.readOnly"
      ]
    }
  ],
  "interactions": {
    "box": [
      "hover",
      "press",
      "focus"
    ]
  },
  "accessibility": {
    "role": "combobox",
    "keyboard": [
      "activate",
      "navigate",
      "select",
      "dismiss"
    ],
    "properties": [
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
      "payload": "string",
      "description": "Se emite al elegir una opción distinta de la elegida, con su data.value. Es el aviso de cambio de bindings.value. No se emite con disabled ni con readOnly."
    },
    {
      "name": "onOpenChange",
      "type": "event",
      "payload": "boolean",
      "description": "Se emite al abrir o cerrar la lista, con true o false. Es el aviso de cambio de bindings.open."
    }
  ],
  "validation": {
    "checks": [
      "required"
    ],
    "showOn": "blur",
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
      "message": "Un campo obligatorio necesita el texto que se enseña si se deja sin elegir."
    }
  ],
  "content": {
    "guideline": "contenido/mensajes-de-error"
  },
  "rules": {
    "always": [
      "La etiqueta encima de la caja, siempre visible: corta, con mayúscula inicial y sin punto final.",
      "Opciones cortas, que se distinguen por su primera palabra, en un orden que se entienda: alfabético, por frecuencia o el natural del dato.",
      "Entre 6 y 15 opciones. Con cinco o menos, se ven todas en un RadioGroup, o en un SegmentedButton si son de dos a cinco, cortas y homogéneas; con muchas más, la persona busca: eso es un SearchField.",
      "El error se enseña al salir del campo y dice cómo corregirlo, en data.errorText.",
      "El mismo config.size que el resto de campos del formulario; en las apps, lg."
    ],
    "never": [
      "Elegir varias opciones: eso es un CheckboxGroup.",
      "Escribir un valor que no está en la lista: eso es un TextField.",
      "Una fecha, ni con tres Select para el día, el mes y el año: eso es un DatePicker, o un TextField si es lejana, como la de nacimiento.",
      "Una cantidad, como las piezas de un producto: eso es un NumberField.",
      "Las opciones de un filtro de resultados, si son pocas y cortas, como los colores: son Tags que se marcan a la vista.",
      "Una acción en la lista, como «Eliminar» o «Compartir»: el Select elige un dato, no ejecuta nada.",
      "El placeholder como opción ni como etiqueta.",
      "El color como única señal del error: data.errorText lo dice con palabras y lleva su icono.",
      "disabled para enseñar un dato que no se puede cambiar: eso es readOnly."
    ]
  }
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/select/select.contrato.json` | `6a0dcfafccff697f4b056963b89016f3411893cc` |
| `componentes/select/select.guia.md` | `4364f50cf9ec5cc4df412cda4bd2980298e38ee5` |
| `componentes/select/select.ios.md` | `7bc741842138426e5a92935f2b5580924a3d11f0` |
| `tokens/componentes/select.tokens.json` | `de831ab498913d49e1a2e6c027ace724bf472c96` |
| `componentes/select-option/select-option.contrato.json` | `76a3f44f8db3b22d36ab0e2a910f8629aee68c53` |
| `componentes/select-option/select-option.guia.md` | `4c3f9175aa73892fcac1af5cc284fd65651fcc02` |
| `componentes/select-option/select-option.ios.md` | `608ab5b21121df599ab268b8d9cbd45d9d489bf7` |
| `tokens/componentes/select-option.tokens.json` | `837d5d97bbd39640ea3820c378a66bea96c67420` |
