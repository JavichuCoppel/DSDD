# NumberField · Web

**Versión del contrato:** 0.3.1 · **Categoría:** inputs · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Campo para elegir una cantidad entera con los botones de menos y más (a los lados del valor o como dos flechas a la derecha), o escribiéndola, entre un mínimo y un máximo, con su etiqueta encima, su texto de ayuda, su aviso y su error.

> **Borrador.** Es una propuesta de /dsdd. No reproduce los campos de producción: es la mejor versión que se puede construir con los semánticos actuales. Los casos que tiene que cubrir salen de la página NumberInput de Web y del NumberField de las páginas TextField / Select / NumberField de Android e iOS. Los nombres nativos marcados «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El NumberField sirve para elegir una cantidad entera con los botones de menos y más, o escribiéndola con el teclado numérico, entre un mínimo y un máximo (50 piezas por defecto). Los botones van a los lados del valor, como un contador, o como dos flechas a la derecha (`config.buttons`). La etiqueta va encima de la caja; debajo van el texto de ayuda, el aviso o el error.

```ejemplo
default helper: Cantidad
```

Es de la familia de campos: comparte con el TextField la etiqueta, la caja, el texto de ayuda, el texto de error y los tokens `field.*`. Añade los dos botones dentro de la caja y un aviso que no impide seguir.

Esta spec se genera desde `componentes/number-field/number-field.contrato.json`, `componentes/number-field/number-field.guia.md`, `componentes/number-field/number-field.web.md`, `tokens/componentes/number-field.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- Las piezas de un producto en el carrito o en la ficha del producto, con un máximo por compra.
- Quitar un producto del carrito desde el mismo control: en el mínimo, el botón de menos pasa a eliminar (`config.removable`).
- Avisar de que quedan pocas piezas sin impedir la compra (`state.warning` y `data.warningText`).
- Cantidades pequeñas que se ajustan de una en una: personas, boletos, unidades.
- Formularios de escritorio, con cursor y teclado: las dos flechas a la derecha (`config.buttons` `end`), que dejan el valor alineado con los demás campos.
- Mostrar una cantidad que no se puede cambiar, como la de un pedido ya hecho: `state.readOnly`.

### Cuándo usarlo

```ejemplo
default helper: Cantidad
```

- Una cantidad entera que se ajusta de poco en poco, como las piezas de un producto: lo normal es tocar los botones un par de veces.
- La etiqueta encima de la caja, siempre visible: corta, con mayúscula inicial y sin punto final ni dos puntos.
- El máximo (`config.max`, 50 piezas por defecto) dicho en `data.helperText`, para que el botón de más deshabilitado tenga explicación.
- `config.removable` solo donde quitar el producto es lo esperado, como el carrito.
- En las apps, `config.size` `lg`.
- Con el cursor y el teclado de escritorio, `config.buttons` `end`; en el móvil y en el carrito, `sides`.

### Cuándo no usarlo

```ejemplo
max: Cantidad
```

- Números largos que no se cuentan, como un teléfono, un código postal o un importe: eso es un TextField.
- Elegir entre pocas opciones con nombre: eso es un Select o un RadioGroup.
- Decimales: el NumberField cuenta de uno en uno, y un importe es un TextField de tipo currency.
- El color como única señal del aviso o del error: `data.warningText` y `data.errorText` lo dicen con palabras y llevan su icono.
- Deshabilitar el botón de más sin decir por qué: el máximo va en `data.helperText`.

## Anatomía

```ejemplo
default helper: Cantidad
```

1. **Etiqueta** (`label`): `data.label`, encima de la caja, en `number-field.label.text` y en seminegrita (`number-field.label-font-weight`).
2. **Caja** (`box`): el rectángulo con `number-field.box.bg`, `number-field.box.border`, `number-field.box.border-width` y `number-field.radius`.
3. **Botón de menos** (`decrement-button`): el icono de menos al principio, o la flecha hacia abajo al final con `end`. Resta `config.step`. En el mínimo se apaga; con `config.removable`, pasa a la papelera y elimina.
4. **Valor** (`value`): `bindings.value`, centrado, en `number-field.value.text`. Se puede escribir.
5. **Botón de más** (`increment-button`): el icono de más al final, o la flecha hacia arriba con `end`, encima de la de bajar. Suma `config.step` y se apaga en el máximo.
6. **Texto de ayuda** (`helper-text`): `data.helperText`, debajo de la caja.
7. **Texto de aviso** (`warning-text`): `data.warningText` con el icono de aviso delante, en `number-field.warning.*`. Con `state.warning`, ocupa el lugar del texto de ayuda.
8. **Texto de error** (`error-text`): `data.errorText` con el icono de error delante, en `number-field.error.*`. Con `state.invalid`, ocupa el lugar del texto de ayuda y del aviso.

**Otros tokens del componente.** Tipografía: `number-field.label-font-size`, `number-field.helper-font-size`, `number-field.font-family`, `number-field.font-weight`, `number-field.line-height`. Movimiento: `number-field.transition-duration`, `number-field.transition-easing`. Medidas: `number-field.label-gap`, `number-field.helper-gap`. Color: `number-field.helper.text.default`, `number-field.helper.text.disabled`, `number-field.helper-icon`. Qué pinta cada uno lo dice su descripción en `number-field.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `label` | text | Siempre | No | El nombre de la cantidad, encima de la caja y siempre visible. Es el nombre accesible del campo. |
| `box` | control | Siempre | Sí | El rectángulo con borde que lleva los dos botones y el valor. Se pulsa en el valor y pone el foco en él. |
| `decrement-button` | control | Siempre | Sí | Botón que resta config.step: el icono de menos al principio de la caja, o la flecha hacia abajo al final con config.buttons end. En el mínimo se deshabilita, salvo con config.removable, que lo cambia por el de eliminar. |
| `value` | text | Siempre | No | La cantidad (bindings.value), centrada entre los dos botones, o a la izquierda con config.buttons end. Se puede escribir con el teclado numérico. |
| `increment-button` | control | Siempre | Sí | Botón que suma config.step: el icono de más al final de la caja, o la flecha hacia arriba al final con config.buttons end, encima de la de bajar. En el máximo se deshabilita. |
| `helper-text` | text | Con `data.helperText` | No | Texto de apoyo debajo de la caja: para qué es la cantidad o cuál es el máximo. |
| `warning-text` | text | Con `state.warning` | No | Aviso que no impide seguir, como que quedan pocas piezas, con el icono de aviso delante, en el lugar del texto de ayuda. |
| `error-text` | text | Con `state.invalid` | No | Qué está mal y cómo corregirlo, con el icono de error delante, en el lugar del texto de ayuda y del aviso. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, cart-quantity).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | Sí | `label` | — | El nombre de la cantidad, corto (hasta tres palabras), con mayúscula inicial y tildes, sin punto final, dos puntos, signos de exclamación o interrogación ni emojis («Cantidad»). Como mucho, 3 palabras. |
| `helperText` | string | — | — | No | `helper-text` | — | Texto de ayuda: el máximo que se puede pedir («Máximo 50 piezas») o para qué es la cantidad. Si config.max deshabilita el botón de más, este texto explica por qué. |
| `warningText` | string | — | — | No | `warning-text` | — | El aviso que se enseña con state.warning («Quedan 3 piezas»). Dice qué pasa sin impedir seguir. |
| `errorText` | string | — | — | No | `error-text` | — | El error que se enseña con state.invalid, y dice cómo corregirlo («Puedes agregar hasta 50 piezas»). |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `value` | number | `1` | `onValueChange` | `value` | La cantidad, un número entero. La persona la cambia con los botones, con las flechas o escribiéndola: se emite onValueChange con el valor nuevo, y quien usa el componente lo guarda. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `box` | `number-field.size.*` | Alto de la caja, de los botones y del texto, de los tokens number-field.size.\*: sm para tablas densas en web, md por defecto en web y lg en las apps. |
| `buttons` | enum | `sides` · `end` | `sides` | No | `box` | — | Dónde van los botones: sides, el de menos al principio y el de más al final, como un contador; end, las dos flechas apiladas al final de la caja, como en un formulario de escritorio. end es solo de Web: en las apps cada flecha mide la mitad del alto y no llega al área táctil. |
| `removable` | boolean | — | `false` | No | `decrement-button` | — | Solo con config.buttons sides. En el mínimo, boton-decrementar pasa a ser el de eliminar (icono de papelera y nombre «Eliminar») y emite onRemove en vez de deshabilitarse. Para quitar un producto del carrito. |
| `min` | number | — | `1` | No | — | — | El valor más bajo. En él, boton-decrementar se deshabilita (o pasa a eliminar con config.removable). |
| `max` | number | — | `50` | No | — | — | El valor más alto. Por defecto 50 piezas por producto, regla de negocio de Coppel. En él, boton-incrementar se deshabilita, y data.helperText tiene que decir cuál es. |
| `step` | number | — | `1` | No | — | — | Lo que suma o resta cada pulsación y cada flecha. Un entero. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `warning` | boolean | — | `false` | No | `box` | — | Hay un aviso que no impide seguir: la caja pasa al borde de aviso y data.warningText sustituye al texto de ayuda. Lo declara quien usa el componente. |
| `invalid` | boolean | — | `false` | No | `box` | — | Hay un error: la caja pasa al borde de error y data.errorText sustituye al texto de ayuda y al aviso. Lo activa validation al salir del campo con un valor fuera de config.min y config.max, o lo declara quien usa el componente. Anula: `state.warning`. |
| `readOnly` | boolean | — | `false` | No | `box` | — | Se ve la cantidad y se puede enfocar y copiar, pero no cambiar: los botones no aparecen. Anula: `events.onValueChange`, `events.onRemove`, `state.warning`, `state.invalid`. |
| `disabled` | boolean | — | `false` | No | — | — | No se puede usar ni enfocar. Debe explicarse por qué en la pantalla. Anula: `interactions`, `events.onValueChange`, `events.onRemove`, `state.warning`, `state.invalid`, `state.readOnly`. |

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `box` | `hover` · `focus` |
| `decrement-button` | `hover` · `press` |
| `increment-button` | `hover` · `press` |

### accessibility · lo que se anuncia

Rol `spinbutton` · teclado: `adjust`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `hint` | string | — | — | No | — | — | Pista adicional que no está en la pantalla. Si hay helperText, warningText o errorText, ya se anuncian. |
| `decrementLabel` | string | — | `Disminuir` | No | — | — | Nombre accesible de boton-decrementar. Con config.removable en el mínimo se anuncia removeLabel. |
| `incrementLabel` | string | — | `Aumentar` | No | — | — | Nombre accesible de boton-incrementar. |
| `removeLabel` | string | — | `Eliminar` | No | — | — | Nombre accesible de boton-decrementar cuando elimina, con config.removable en el mínimo. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onValueChange` | event · lleva `number` | — | — | No | — | — | Se emite con cada cambio de la cantidad: al pulsar un botón, con las flechas o al salir del campo tras escribir. Es el aviso de cambio de bindings.value. No se emite con disabled ni con readOnly. |
| `onRemove` | event · lleva `none` | — | — | No | — | — | Solo con config.removable: se emite al pulsar boton-decrementar en el mínimo. Quitar el producto, pedir confirmación si hace falta y mover el foco es trabajo de quien usa el componente. |

### validation · cómo se valida

Comprueba `min` · `max`. Enseña el error al `blur`, activa `state.invalid` y lo explica con `data.errorText`.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `state.invalid` = `true` | que esté `data.errorText` | error | Un error necesita su texto: data.errorText dice qué hacer. |
| `state.warning` = `true` | que esté `data.warningText` | error | Un aviso necesita su texto: data.warningText dice qué pasa. |
| `config.max` = `true` | que esté `data.helperText` | warning | Con un máximo (por defecto 50), el botón de más se deshabilita al llegar: data.helperText tiene que decir cuál es. |
| `config.buttons` = `end` | que no esté `config.removable` | error | La papelera de config.removable solo existe con los botones a los lados (config.buttons sides). |

## Variantes y jerarquías

```ejemplo
default sm: Pequeño
default md: Mediano
default lg: Grande
removable: Cantidad
default arrows: Con flechas
```

El NumberField no tiene variantes de jerarquía. Lo que cambia es el tamaño (`config.size`), dónde van los botones (`config.buttons`) y, con `config.removable`, el botón de menos en el mínimo.

| `config.buttons` | Botones | Cuándo |
|---|---|---|
| `sides` | Menos al principio y más al final, cada uno un cuadrado del alto del control | Por defecto; en las apps y en el carrito, con la papelera |
| `end` | Dos flechas apiladas al final (`number-field.arrows.*`), la de subir encima | Formularios de escritorio en web; sin papelera |

| Tamaño | Alto | Texto | Cuándo |
|---|---|---|---|
| `sm` | `number-field.size.sm.height` | `font-size.body.md` | Tablas densas en web |
| `md` | `number-field.size.md.height` | `font-size.body.lg` | Por defecto en web |
| `lg` | `number-field.size.lg.height` | `font-size.body.lg` | Apps, y la ficha del producto en web |

La caja son tres cuadrados del alto del control: el botón de menos, la cantidad y el botón de más (`number-field.size.*.action` y `value-width`). Así mide lo mismo en los tres tamaños de proporción, y cada botón tiene el área de un control.

## Estados

```ejemplo
default helper: Reposo
default hover helper: Con el cursor
default focus helper: Con foco
min helper: En el mínimo
max helper: En el máximo
removable helper: Para eliminar
warning: Con aviso
invalid: Con error
read-only helper: Solo lectura
default disabled helper: Deshabilitado
```

| Estado | Qué pasa |
|---|---|
| Reposo | Borde de 1 px en `number-field.box.border.default`, con al menos 3:1 sobre la superficie. |
| Hover | El borde oscurece a `number-field.box.border.hover`. Solo con cursor. |
| Foco | El foco está en el valor: el borde pasa a 2 px y a `number-field.box.border.focus`. Cambian a la vez el grosor y el color. |
| En el mínimo | El botón de menos se apaga (`number-field.action.icon.disabled`) y no responde. No es un estado del contrato: sale de que `bindings.value` sea `config.min`. |
| Para eliminar | Con `config.removable`, en el mínimo el botón de menos pasa a la papelera, se anuncia «Eliminar» y emite `onRemove`. |
| En el máximo | El botón de más se apaga. `data.helperText` dice cuál es el máximo. |
| Aviso | `state.warning`: borde de 2 px en `number-field.box.border.warning`, y `data.warningText` con su icono en lugar de la ayuda. No impide seguir. |
| Error | `state.invalid`: borde de 2 px en `number-field.box.border.invalid`, y `data.errorText` con su icono. Lo activa `validation` al salir del campo con una cantidad fuera de `config.min` y `config.max`, o lo declara quien usa el componente. Gana al aviso. |
| Solo lectura | `state.readOnly`: caja en `number-field.box.bg.read-only`, sin botones. Se puede enfocar y copiar la cantidad. |
| Deshabilitado | `state.disabled`: gris, sin interacciones ni eventos. Gana a todos los demás estados. |
| Botones | El de menos y el de más tienen hover y pulsado (`number-field.action.halo.*` e icono `number-field.action.icon.*`). No reciben el foco del teclado: las flechas hacen lo mismo desde el valor. |

### En Web

`:hover`, `:focus-within` y los atributos `data-invalid`, `data-readonly` y `data-disabled` de Chakra, más `data-warning` del DS, cambian los tokens `number-field.box.*`. Chakra pone `data-disabled` en el botón de menos en el mínimo y en el de más en el máximo.

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `number-field.box.bg.default` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `number-field.box.bg.hover` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `number-field.box.bg.focus` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `number-field.box.bg.read-only` | color | `surface.background.subtle` | #E3E3E3 | #1A1A1A | — |
| `number-field.box.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | — |
| `number-field.box.border.default` | color | `field.border.strong` | #6B6B6B | #8C8C8C | — |
| `number-field.box.border.hover` | color | `field.border.hover` | #4A4A4A | #B5B5B5 | — |
| `number-field.box.border.focus` | color | `field.border.focus` | #1C42E8 | #758BEC | — |
| `number-field.box.border.warning` | color | `border.states.warning.deep` | #9D5F0C | #FFD399 | — |
| `number-field.box.border.invalid` | color | `border.states.error.deep` | #A1221A | #FFAFAA | — |
| `number-field.box.border.read-only` | color | `field.border.strong` | #6B6B6B | #8C8C8C | — |
| `number-field.box.border.disabled` | color | `field.border.disabled` | #B5B5B5 | #4A4A4A | — |
| `number-field.box.border-width.default` | dimension | `border-width.1` | 1px | 1px | — |
| `number-field.box.border-width.focus` | dimension | `border-width.2` | 2px | 2px | — |
| `number-field.value.text.default` | color | `field.text.default` | #081754 | #E3E3E3 | — |
| `number-field.value.text.disabled` | color | `field.text.disabled` | #8C8C8C | #6B6B6B | — |
| `number-field.action.icon.default` | color | `icon.default` | #081754 | #E3E3E3 | — |
| `number-field.action.icon.hover` | color | `icon.states.hover` | #1430A9 | #A1AFEF | — |
| `number-field.action.icon.active` | color | `icon.default` | #081754 | #E3E3E3 | Icono del botón pulsado: icon.default, 7,85:1 sobre el sombreado pulsado en Light y 10,77:1 en Dark. icon.states.active daba 2,27:1 en Light. El pulsado se distingue del cursor por el icono y por el sombreado. |
| `number-field.action.icon.disabled` | color | `field.text.disabled` | #8C8C8C | #6B6B6B | — |
| `number-field.action.halo.hover` | color | `surface.states.hover-subtle` | #CAD2F3 | #0B1542 | — |
| `number-field.action.halo.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | — |
| `number-field.arrows.width` | dimension | `spacing.24` | 24px | 24px | — |
| `number-field.arrows.icon` | dimension | `size.icon.sm` | 16px | 16px | — |
| `number-field.label.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `number-field.label.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `number-field.helper.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `number-field.helper.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `number-field.warning.text` | color | `text.states.warning.deep` | #9D5F0C | #FFD399 | — |
| `number-field.warning.icon` | color | `icon.states.warning.deep` | #9D5F0C | #FFD399 | — |
| `number-field.error.text` | color | `text.states.error.deep` | #A1221A | #FFAFAA | — |
| `number-field.error.icon` | color | `icon.states.error.deep` | #A1221A | #FFAFAA | — |
| `number-field.size.sm.height` | dimension | `size.control.sm` | 32px | 32px | — |
| `number-field.size.sm.action` | dimension | `size.control.sm` | 32px | 32px | — |
| `number-field.size.sm.value-width` | dimension | `size.control.sm` | 32px | 32px | — |
| `number-field.size.sm.padding-horizontal` | dimension | `spacing.8` | 8px | 8px | — |
| `number-field.size.sm.font-size` | dimension | `font-size.body.md` | 14px | 14px | — |
| `number-field.size.sm.icon` | dimension | `size.icon.sm` | 16px | 16px | — |
| `number-field.size.md.height` | dimension | `size.control.md` | 40px | 40px | — |
| `number-field.size.md.action` | dimension | `size.control.md` | 40px | 40px | — |
| `number-field.size.md.value-width` | dimension | `size.control.md` | 40px | 40px | — |
| `number-field.size.md.padding-horizontal` | dimension | `spacing.12` | 12px | 12px | — |
| `number-field.size.md.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `number-field.size.md.icon` | dimension | `size.icon.md` | 20px | 20px | — |
| `number-field.size.lg.height` | dimension | `size.control.lg` | 48px | 48px | — |
| `number-field.size.lg.action` | dimension | `size.control.lg` | 48px | 48px | — |
| `number-field.size.lg.value-width` | dimension | `size.control.lg` | 48px | 48px | — |
| `number-field.size.lg.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | — |
| `number-field.size.lg.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `number-field.size.lg.icon` | dimension | `size.icon.md` | 20px | 20px | — |
| `number-field.radius` | dimension | `rounded.sm` | 8px | 8px | — |
| `number-field.label-gap` | dimension | `spacing.6` | 6px | 6px | — |
| `number-field.helper-gap` | dimension | `spacing.4` | 4px | 4px | — |
| `number-field.label-font-size` | dimension | `font-size.label.md` | 14px | 14px | — |
| `number-field.helper-font-size` | dimension | `font-size.body.sm` | 12px | 12px | — |
| `number-field.helper-icon` | dimension | `size.icon.sm` | 16px | 16px | — |
| `number-field.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `number-field.label-font-weight` | fontWeight | `font-weight.label` | 600 | 600 | — |
| `number-field.font-weight` | fontWeight | `font-weight.body` | 400 | 400 | — |
| `number-field.line-height` | number | `line-height.body` | 1.5 | 1.5 | — |
| `number-field.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | — |
| `number-field.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | — |

## Contenido

Guía de voz: contenido/mensajes-de-error. Límites: `label`, como mucho 3 palabras.

## Accesibilidad

- El rol es `spinbutton`: el lector de pantalla anuncia la etiqueta, la cantidad y, si los hay, el mínimo y el máximo. El nombre accesible es `data.label`, siempre en pantalla.
- Con el teclado, el valor sube y baja con las flechas, Inicio y Fin van al mínimo y al máximo, y RePág y AvPág cambian de diez en diez (intención `adjust`). Los botones quedan fuera del orden del tabulador, como pide la documentación de las apps («sin cambiar el foco»), y su función está en las flechas.
- En las apps, el campo es ajustable: VoiceOver sube y baja con el gesto de deslizar arriba o abajo, y TalkBack ofrece las acciones de aumentar y disminuir.
- Los botones llevan nombre propio: `accessibility.decrementLabel` («Disminuir»), `accessibility.incrementLabel` («Aumentar») y, en el mínimo con `config.removable`, `accessibility.removeLabel` («Eliminar»). Su área es la del control, y el valor está en cada documento de plataforma.
- Eliminar es una acción destructiva: después, el producto desaparece y el foco tiene que ir a un sitio con sentido (el siguiente producto, o el título del carrito). Eso lo hace quien usa el componente.
- El texto de ayuda, el aviso o el error se anuncian después del nombre. El aviso y el error se anuncian también al aparecer, y llevan icono: no dependen del color.
- El borde de reposo, el de foco, el de aviso y el de error dan al menos 3:1 sobre las tres superficies en Coppel Light y Coppel Dark (WCAG 1.4.11). Por eso el aviso y el error usan el tono deep. Los textos dan 4,5:1.
- Lo comprobado: el contraste de los textos, con `validar.mjs`. No se ha probado con lector de pantalla ni en un dispositivo, así que esta guía no lo certifica.

### En Web

- **Nivel WCAG:** AA · **Rol:** `spinbutton` (el del `input` de `NumberInput`)

**Interacción con teclado**

- Tab llega al valor; los botones no reciben el foco.
- Flecha arriba y abajo suman y restan `config.step`; Inicio y Fin van al mínimo y al máximo; RePág y AvPág cambian de diez pasos en diez.

**Lector de pantalla**

- Lee la etiqueta, la cantidad (`aria-valuenow`), el mínimo y el máximo (`aria-valuemin` y `aria-valuemax`) y el texto de ayuda, de aviso o de error, por `aria-describedby`.
- El aviso y el error se anuncian al aparecer.

**Atributos ARIA**

- `aria-invalid` con `state.invalid` y `aria-describedby` hacia la ayuda, el aviso y el error. Los pone `Field.Root`.

## Reglas: siempre y nunca

### Siempre

- Una cantidad entera que se ajusta de poco en poco, como las piezas de un producto: lo normal es tocar los botones un par de veces.
- La etiqueta encima de la caja, siempre visible: corta, con mayúscula inicial y sin punto final ni dos puntos.
- El máximo (config.max, 50 piezas por defecto) dicho en data.helperText, para que el botón de más deshabilitado tenga explicación.
- config.removable solo donde quitar el producto es lo esperado, como el carrito.
- En las apps, config.size lg.
- Con el cursor y el teclado de escritorio, config.buttons end; en el móvil y en el carrito, sides.

### Nunca

- Números largos que no se cuentan, como un teléfono, un código postal o un importe: eso es un TextField.
- Elegir entre pocas opciones con nombre: eso es un Select o un RadioGroup.
- Decimales: el NumberField cuenta de uno en uno, y un importe es un TextField de tipo currency.
- El color como única señal del aviso o del error: data.warningText y data.errorText lo dicen con palabras y llevan su icono.
- Deshabilitar el botón de más sin decir por qué: el máximo va en data.helperText.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.4.1 | 14/12/2026 | NumberInput de Chakra UI v3 (NumberInput.Root, NumberInput.Input, NumberInput.DecrementTrigger, NumberInput.IncrementTrigger y NumberInput.Control) dentro de Field.Root, envuelto en DsNumberField con una receta de slots propia del DS |

#### Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en el `input` |
| `data.label` | `Field.Label` |
| `data.helperText` | `Field.HelperText` |
| `data.warningText` | `chakra.span` con `role="status"` y `aria-live="polite"`, con el icono de aviso delante, enlazado con `aria-describedby` en el `input`. Solo aparece con `state.warning` |
| `data.errorText` | `Field.ErrorText`, con el icono de error delante |
| `bindings.value` | `value` (como número; Chakra lo entrega como texto y número en `onValueChange`) |
| `config.size` | `size` (receta del DS) |
| `config.buttons` | `sides`: los dos disparadores a los lados del `NumberInput.Input`; `end`: `NumberInput.Control` con los dos disparadores apilados, como el NumberInput por defecto de Chakra |
| `config.removable` | El DS sustituye `NumberInput.DecrementTrigger` por un `chakra.button` con el icono de papelera (`eliminar`) cuando `value === min`. Emite `events.onRemove` en vez de decrementar |
| `config.min` | `min` |
| `config.max` | `max` |
| `config.step` | `step` |
| `state.warning` | `data-warning=""` en `NumberInput.Root`: cambia el borde al token de aviso vía `&[data-warning]` en la receta. `data.warningText` reemplaza a `data.helperText` debajo de la caja |
| `state.invalid` | `invalid` en `Field.Root` |
| `state.readOnly` | `readOnly` en `Field.Root` |
| `state.disabled` | `disabled` en `Field.Root` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |
| `accessibility.decrementLabel` · `accessibility.incrementLabel` · `accessibility.removeLabel` | `aria-label` de cada botón |
| `events.onValueChange` | `onValueChange`, que recibe un `number` directamente. Se emite al pulsar un botón, con las teclas de flecha o al cambiar el valor. No se emite si el valor no es un número válido |
| `events.onRemove` | Clic en el `chakra.button` de papelera, solo con `config.removable` y `value === min` |

#### Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` | `string` | — | Lo que envía el formulario HTML. Compose y SwiftUI no envían formularios. |

#### Variantes

Sin variantes: la receta del DS pinta los tres tamaños con `number-field.size.*`.

#### Área táctil y texto

- **Área de pulsación:** con `sides`, cada botón mide `number-field.size.<tamaño>.action` en ancho y alto, al menos 24 × 24 px.
- Con `end`, cada flecha mide `number-field.arrows.width` de ancho y la mitad del alto de la caja. Por debajo del objetivo de WCAG 2.5.8 vale su excepción de control equivalente: el campo y las flechas del teclado hacen lo mismo.
- El valor no baja de `font-size.body.lg` en `md` y `lg`: por debajo, Safari de iOS amplía la página al enfocar. `sm` es solo para escritorio.
- Con la letra del navegador ampliada, la caja crece en alto y la etiqueta y los textos de debajo pasan a varias líneas.

#### Temas

Los colores salen de los tokens `number-field.*`, que cambian con el tema (Coppel Light y Coppel Dark). Nada de colores sueltos en la receta.

#### Reglas de la plataforma

- `inputMode="numeric"` en el `input`, para el teclado numérico en el móvil.
- Los botones llevan `tabIndex={-1}`: el foco se queda en el `input` y las flechas hacen lo mismo.
- La cantidad fuera de rango no se corrige al salir del campo: `clampValueOnBlur={false}` y el DS pone `invalid` con `data.errorText`.

## Ejemplos de uso

#### Básico

```
import { DsNumberField } from '@coppel/dsdd/componentes'

const [piezas, setPiezas] = useState(1)

<DsNumberField
  label="Cantidad"
  min={1}
  max={50}
  helperText="Máximo 50 piezas"
  errorText="Puedes agregar hasta 50 piezas"
  value={piezas}
  onValueChange={(v) => setPiezas(v)}
  data-testid="cart-quantity"
/>
```

#### En el carrito, con eliminar

```
<DsNumberField label="Cantidad" min={1} max={50} removable value={piezas} onValueChange={cambiar} onRemove={quitar} />
```

## Traducción a Figma

Component set `NumberField`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `buttons` | variante | `sides` · `end` | `config.buttons` |
| `value` | variante | valores de ejemplo | `bindings.value` |
| `state` | variante | los estados de la plataforma | interactions |
| `removable` | variante | `false` · `true` | `config.removable` |
| `label` | texto | — | `data.label` |
| `showHelperText` | booleano | — | `data.helperText`: enseña `helper-text` |
| `helperText` | texto | — | `data.helperText` |
| `warningText` | texto | — | `data.warningText` |
| `errorText` | texto | — | `data.errorText` |

**Sin propiedad propia en Figma:**

- `config.min`: es un dato de configuración, no cambia el máster
- `config.max`: es un dato de configuración, no cambia el máster
- `config.step`: es un dato de configuración, no cambia el máster
- `state.warning`: es el valor `warning` de la variante `state`
- `state.invalid`: es el valor `invalid` de la variante `state`
- `state.readOnly`: es el valor `read-only` de la variante `state`
- `state.disabled`: es el valor `disabled` de la variante `state`

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `number-field`: 62 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 15/11/2026 · **El icono de un botón pulsado, en `icon.default`** (fuente `v2.20.3`). Con `icon.states.active` sobre el sombreado pulsado (`surface.states.active-subtle`) daba 2,27:1 en Coppel Light, por debajo del 3:1 de WCAG 1.4.11; con `icon.default` da 7,85:1 en Light y 10,77:1 en Dark. El pulsado se sigue distinguiendo del cursor: el icono pasa de `icon.states.hover` a `icon.default` y el sombreado, de `hover-subtle` a `active-subtle`.
- 14/11/2026 · **La mejor versión, no la de hoy.** Las páginas de producción sirven de inventario de casos: los botones de menos y más, el mínimo, el máximo, el aviso, la papelera del carrito y el error de máximo. No son un modelo. El inventario está en `03 …/Componentes/number-field/inventario.md`.
- 14/11/2026 · **El mismo nombre en los tres repositorios:** `DsNumberField` en Chakra y Compose y `DSNumberField` en UIKit y SwiftUI, como el resto de la familia. Web deja de llamarlo NumberInput.
- 14/11/2026 · **Rol `spinbutton`, con los botones fuera del tabulador.** Es el patrón de WAI-ARIA, el de React Aria y el de Spectrum: el valor recibe el foco y las flechas hacen lo que los botones. La documentación de las apps pide que los botones «sean accesibles sin cambiar el foco». La norma no tenía una intención de teclado para subir o bajar un valor, y se añade `adjust`.
- 14/11/2026 · **Los botones a los dos lados del valor**, menos al principio y más al final, como el contador de las apps y de Web. Es el patrón de las tiendas, y deja cada botón lejos del otro para no pulsar el contrario. Spectrum los apila a la derecha, pero con el dedo son más pequeños.
- 14/11/2026 · **Una cantidad fuera del rango es un error, no se corrige sola.** Al salir del campo con una cantidad mayor que `config.max` o menor que `config.min`, sale `data.errorText` («Solo puedes agregar un máximo de 50 piezas», el texto de Web). Ajustarla en silencio cambiaría lo que la persona escribió sin decírselo. Con los botones y las flechas no se puede salir del rango.
- 14/11/2026 · **El mínimo y el máximo no son estados del contrato:** salen de comparar `bindings.value` con `config.min` y `config.max`. El `minReached` de las apps es eso, y en Figma es la variante `value=min`.
- 14/11/2026 · **La papelera del carrito, dentro del componente, con `config.removable` y el evento `onRemove`.** Separar componentes cuando cambian los eventos (el criterio de la familia) es para cuando cambia lo que hace el componente. Aquí es el mismo botón en el último paso: en vez de apagarse, elimina. El TextField hace lo mismo con su botón de borrar, aunque reutiliza `onValueChange`; aquí hace falta un evento propio porque quitar el producto no es una cantidad.
- 14/11/2026 · **Un aviso además del error**, con `state.warning` y el tono deep de `border.states.warning` y `text.states.warning`. Viene del estado `warning` de las apps («quedan pocas piezas»). No bloquea, y el error le gana.
- 14/11/2026 · **El máximo es 50 piezas por producto**, regla de negocio de Coppel que fijó el responsable del sistema de diseño: es el valor por defecto de `config.max`, y el texto de error es el de Web.
- 14/11/2026 · **Las dos flechas a la derecha, como `config.buttons` `end`**, a petición del responsable del sistema de diseño: es la forma del NumberInput por defecto de Chakra y la de los formularios de escritorio. Va en una propiedad de forma y no en `config.variant`, porque no cambia la jerarquía. Solo en web: en las apps cada flecha mide la mitad del alto y no llega al área táctil. En web, a `sm` y `md`, cada flecha queda por debajo del objetivo de 2.5.8, que se cumple por su excepción de control equivalente: el campo, donde se escribe la cantidad, y las flechas del teclado. Sin papelera: eliminar es del contador del carrito.
- 14/11/2026 · **Solo enteros.** Los decimales y los importes son un TextField de tipo currency; un contador con céntimos no se ajusta con botones.
- 14/11/2026 · **Sin separadores entre los botones y el valor**, a diferencia del contador de Web. El borde de la caja y el halo de los botones al pasar el cursor bastan, y las líneas sumaban dos bordes que no daban 3:1.
- 14/11/2026 · **Fuera del componente:** el «Disponible», «Agotado» y «Ya casi se acaban» de Web (`.Estatus`) y los botones de favorito y compartir que las apps esconden dentro del NumberField. Son de la ficha del producto, no de la cantidad.
- 14/11/2026 · **Tres tamaños, `sm`, `md` y `lg`**, como la familia; las apps usan `lg`.
- 14/11/2026 · Todas estas decisiones son propuesta de /dsdd, tomadas en ausencia del responsable del sistema de diseño, que pidió avanzar sin esperarle. Quedan PENDIENTES de revisar con Diseño y con el equipo de desarrollo.
- 17/11/2026 · **Quitar un producto no pide confirmación.** Con `config.removable`, se quita al momento y se ofrece deshacer en un Toast. Confirmar cada vez frena lo frecuente; deshacer protege del error.

## Preguntas abiertas

- ¿Se usará el NumberField fuera del carrito (por ejemplo, número de personas o de meses)? Si no, config.removable podría ser su comportamiento por defecto.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.2.0 | 14/11/2026 | Beta | `config.buttons` (las dos flechas a la derecha, `end`) y `config.max` por defecto 50 |
| 0.1.0 | 14/11/2026 | Beta | Propuesta de /dsdd. Sustituye a `NumberInput` de producción, que pasa a llamarse NumberField |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 12/12/2026 | Beta | Implementación web T2 (CDS-T116 F5): DsNumberField, receta de slots, stories y cobertura. Resueltas todas las secciones «por confirmar» |
| 0.4.1 | 14/12/2026 | Beta | El ejemplo importa de `@coppel/dsdd/componentes`: el paquete no exporta su raíz |

## Contrato completo · JSON

Contenido íntegro de `componentes/number-field/number-field.contrato.json`, con SHA-1 `b8b92ab6f3fd9622968bf7890aa56999bd9b73d6`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "number-field",
  "name": "NumberField",
  "version": "0.3.1",
  "category": "inputs",
  "description": "Campo para elegir una cantidad entera con los botones de menos y más (a los lados del valor o como dos flechas a la derecha), o escribiéndola, entre un mínimo y un máximo, con su etiqueta encima, su texto de ayuda, su aviso y su error.",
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
      "description": "El nombre de la cantidad, encima de la caja y siempre visible. Es el nombre accesible del campo."
    },
    {
      "name": "box",
      "kind": "control",
      "required": true,
      "interactive": true,
      "description": "El rectángulo con borde que lleva los dos botones y el valor. Se pulsa en el valor y pone el foco en él."
    },
    {
      "name": "decrement-button",
      "kind": "control",
      "required": true,
      "interactive": true,
      "description": "Botón que resta config.step: el icono de menos al principio de la caja, o la flecha hacia abajo al final con config.buttons end. En el mínimo se deshabilita, salvo con config.removable, que lo cambia por el de eliminar."
    },
    {
      "name": "value",
      "kind": "text",
      "required": true,
      "description": "La cantidad (bindings.value), centrada entre los dos botones, o a la izquierda con config.buttons end. Se puede escribir con el teclado numérico."
    },
    {
      "name": "increment-button",
      "kind": "control",
      "required": true,
      "interactive": true,
      "description": "Botón que suma config.step: el icono de más al final de la caja, o la flecha hacia arriba al final con config.buttons end, encima de la de bajar. En el máximo se deshabilita."
    },
    {
      "name": "helper-text",
      "kind": "text",
      "presentWhen": "data.helperText",
      "description": "Texto de apoyo debajo de la caja: para qué es la cantidad o cuál es el máximo."
    },
    {
      "name": "warning-text",
      "kind": "text",
      "presentWhen": "state.warning",
      "description": "Aviso que no impide seguir, como que quedan pocas piezas, con el icono de aviso delante, en el lugar del texto de ayuda."
    },
    {
      "name": "error-text",
      "kind": "text",
      "presentWhen": "state.invalid",
      "description": "Qué está mal y cómo corregirlo, con el icono de error delante, en el lugar del texto de ayuda y del aviso."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, cart-quantity)."
  },
  "data": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "label",
      "maxWords": 3,
      "description": "El nombre de la cantidad, corto (hasta tres palabras), con mayúscula inicial y tildes, sin punto final, dos puntos, signos de exclamación o interrogación ni emojis («Cantidad»)."
    },
    {
      "name": "helperText",
      "type": "string",
      "part": "helper-text",
      "description": "Texto de ayuda: el máximo que se puede pedir («Máximo 50 piezas») o para qué es la cantidad. Si config.max deshabilita el botón de más, este texto explica por qué."
    },
    {
      "name": "warningText",
      "type": "string",
      "part": "warning-text",
      "description": "El aviso que se enseña con state.warning («Quedan 3 piezas»). Dice qué pasa sin impedir seguir."
    },
    {
      "name": "errorText",
      "type": "string",
      "part": "error-text",
      "description": "El error que se enseña con state.invalid, y dice cómo corregirlo («Puedes agregar hasta 50 piezas»)."
    }
  ],
  "bindings": [
    {
      "name": "value",
      "type": "number",
      "default": 1,
      "changeEvent": "onValueChange",
      "part": "value",
      "description": "La cantidad, un número entero. La persona la cambia con los botones, con las flechas o escribiéndola: se emite onValueChange con el valor nuevo, y quien usa el componente lo guarda."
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
        "number-field.size.*"
      ],
      "description": "Alto de la caja, de los botones y del texto, de los tokens number-field.size.*: sm para tablas densas en web, md por defecto en web y lg en las apps."
    },
    {
      "name": "buttons",
      "type": "enum",
      "values": [
        "sides",
        "end"
      ],
      "default": "sides",
      "part": "box",
      "description": "Dónde van los botones: sides, el de menos al principio y el de más al final, como un contador; end, las dos flechas apiladas al final de la caja, como en un formulario de escritorio. end es solo de Web: en las apps cada flecha mide la mitad del alto y no llega al área táctil."
    },
    {
      "name": "removable",
      "type": "boolean",
      "default": false,
      "part": "decrement-button",
      "description": "Solo con config.buttons sides. En el mínimo, boton-decrementar pasa a ser el de eliminar (icono de papelera y nombre «Eliminar») y emite onRemove en vez de deshabilitarse. Para quitar un producto del carrito."
    },
    {
      "name": "min",
      "type": "number",
      "default": 1,
      "description": "El valor más bajo. En él, boton-decrementar se deshabilita (o pasa a eliminar con config.removable)."
    },
    {
      "name": "max",
      "type": "number",
      "default": 50,
      "description": "El valor más alto. Por defecto 50 piezas por producto, regla de negocio de Coppel. En él, boton-incrementar se deshabilita, y data.helperText tiene que decir cuál es."
    },
    {
      "name": "step",
      "type": "number",
      "default": 1,
      "description": "Lo que suma o resta cada pulsación y cada flecha. Un entero."
    }
  ],
  "state": [
    {
      "name": "warning",
      "type": "boolean",
      "default": false,
      "part": "box",
      "description": "Hay un aviso que no impide seguir: la caja pasa al borde de aviso y data.warningText sustituye al texto de ayuda. Lo declara quien usa el componente."
    },
    {
      "name": "invalid",
      "type": "boolean",
      "default": false,
      "part": "box",
      "description": "Hay un error: la caja pasa al borde de error y data.errorText sustituye al texto de ayuda y al aviso. Lo activa validation al salir del campo con un valor fuera de config.min y config.max, o lo declara quien usa el componente.",
      "overrides": [
        "state.warning"
      ]
    },
    {
      "name": "readOnly",
      "type": "boolean",
      "default": false,
      "part": "box",
      "description": "Se ve la cantidad y se puede enfocar y copiar, pero no cambiar: los botones no aparecen.",
      "overrides": [
        "events.onValueChange",
        "events.onRemove",
        "state.warning",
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
        "events.onRemove",
        "state.warning",
        "state.invalid",
        "state.readOnly"
      ]
    }
  ],
  "interactions": {
    "box": [
      "hover",
      "focus"
    ],
    "decrement-button": [
      "hover",
      "press"
    ],
    "increment-button": [
      "hover",
      "press"
    ]
  },
  "accessibility": {
    "role": "spinbutton",
    "keyboard": [
      "adjust"
    ],
    "properties": [
      {
        "name": "hint",
        "type": "string",
        "description": "Pista adicional que no está en la pantalla. Si hay helperText, warningText o errorText, ya se anuncian."
      },
      {
        "name": "decrementLabel",
        "type": "string",
        "default": "Disminuir",
        "description": "Nombre accesible de boton-decrementar. Con config.removable en el mínimo se anuncia removeLabel."
      },
      {
        "name": "incrementLabel",
        "type": "string",
        "default": "Aumentar",
        "description": "Nombre accesible de boton-incrementar."
      },
      {
        "name": "removeLabel",
        "type": "string",
        "default": "Eliminar",
        "description": "Nombre accesible de boton-decrementar cuando elimina, con config.removable en el mínimo."
      }
    ]
  },
  "events": [
    {
      "name": "onValueChange",
      "type": "event",
      "payload": "number",
      "description": "Se emite con cada cambio de la cantidad: al pulsar un botón, con las flechas o al salir del campo tras escribir. Es el aviso de cambio de bindings.value. No se emite con disabled ni con readOnly."
    },
    {
      "name": "onRemove",
      "type": "event",
      "payload": "none",
      "description": "Solo con config.removable: se emite al pulsar boton-decrementar en el mínimo. Quitar el producto, pedir confirmación si hace falta y mover el foco es trabajo de quien usa el componente."
    }
  ],
  "validation": {
    "checks": [
      "min",
      "max"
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
        "state.warning": true
      },
      "require": {
        "present": "data.warningText"
      },
      "severity": "error",
      "message": "Un aviso necesita su texto: data.warningText dice qué pasa."
    },
    {
      "when": {
        "config.max": true
      },
      "require": {
        "present": "data.helperText"
      },
      "severity": "warning",
      "message": "Con un máximo (por defecto 50), el botón de más se deshabilita al llegar: data.helperText tiene que decir cuál es."
    },
    {
      "when": {
        "config.buttons": "end"
      },
      "require": {
        "absent": "config.removable"
      },
      "severity": "error",
      "message": "La papelera de config.removable solo existe con los botones a los lados (config.buttons sides)."
    }
  ],
  "content": {
    "guideline": "contenido/mensajes-de-error"
  },
  "rules": {
    "always": [
      "Una cantidad entera que se ajusta de poco en poco, como las piezas de un producto: lo normal es tocar los botones un par de veces.",
      "La etiqueta encima de la caja, siempre visible: corta, con mayúscula inicial y sin punto final ni dos puntos.",
      "El máximo (config.max, 50 piezas por defecto) dicho en data.helperText, para que el botón de más deshabilitado tenga explicación.",
      "config.removable solo donde quitar el producto es lo esperado, como el carrito.",
      "En las apps, config.size lg.",
      "Con el cursor y el teclado de escritorio, config.buttons end; en el móvil y en el carrito, sides."
    ],
    "never": [
      "Números largos que no se cuentan, como un teléfono, un código postal o un importe: eso es un TextField.",
      "Elegir entre pocas opciones con nombre: eso es un Select o un RadioGroup.",
      "Decimales: el NumberField cuenta de uno en uno, y un importe es un TextField de tipo currency.",
      "El color como única señal del aviso o del error: data.warningText y data.errorText lo dicen con palabras y llevan su icono.",
      "Deshabilitar el botón de más sin decir por qué: el máximo va en data.helperText."
    ]
  },
  "openQuestions": [
    "¿Se usará el NumberField fuera del carrito (por ejemplo, número de personas o de meses)? Si no, config.removable podría ser su comportamiento por defecto."
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/number-field/number-field.contrato.json` | `b8b92ab6f3fd9622968bf7890aa56999bd9b73d6` |
| `componentes/number-field/number-field.guia.md` | `363a572e36f472c5873878b29417a14154603bfa` |
| `componentes/number-field/number-field.web.md` | `ec5794b3d18e903480ac4ad9e29de9145a061b2b` |
| `tokens/componentes/number-field.tokens.json` | `c91eda0ffecd9ffd978a419671bd3f60d9c20fad` |
