# NumberField

## Definición

> **Borrador.** Es una propuesta de /dsdd. No reproduce los campos de producción: es la mejor versión que se puede construir con los semánticos actuales. Los casos que tiene que cubrir salen de la página NumberInput de Web y del NumberField de las páginas TextField / Select / NumberField de Android e iOS. Los nombres nativos marcados «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El NumberField sirve para elegir una cantidad entera con los botones de menos y más, o escribiéndola con el teclado numérico, entre un mínimo y un máximo (50 piezas por defecto). Los botones van a los lados del valor, como un contador, o como dos flechas a la derecha (`config.buttons`). La etiqueta va encima de la caja; debajo van el texto de ayuda, el aviso o el error.

```ejemplo
default helper: Cantidad
```

Es de la familia de campos: comparte con el TextField la etiqueta, la caja, el texto de ayuda, el texto de error y los tokens `field.*`. Añade los dos botones dentro de la caja y un aviso que no impide seguir.

## Casos de uso

- Las piezas de un producto en el carrito o en la ficha del producto, con un máximo por compra.
- Quitar un producto del carrito desde el mismo control: en el mínimo, el botón de menos pasa a eliminar (`config.removable`).
- Avisar de que quedan pocas piezas sin impedir la compra (`state.warning` y `data.warningText`).
- Cantidades pequeñas que se ajustan de una en una: personas, boletos, unidades.
- Formularios de escritorio, con cursor y teclado: las dos flechas a la derecha (`config.buttons` `end`), que dejan el valor alineado con los demás campos.
- Mostrar una cantidad que no se puede cambiar, como la de un pedido ya hecho: `state.readOnly`.

## Cuándo usarlo

```ejemplo
default helper: Cantidad
```

- Una cantidad entera que se ajusta de poco en poco, como las piezas de un producto: lo normal es tocar los botones un par de veces.
- La etiqueta encima de la caja, siempre visible: corta, con mayúscula inicial y sin punto final ni dos puntos.
- El máximo (`config.max`, 50 piezas por defecto) dicho en `data.helperText`, para que el botón de más deshabilitado tenga explicación.
- `config.removable` solo donde quitar el producto es lo esperado, como el carrito.
- En las apps, `config.size` `lg`.
- Con el cursor y el teclado de escritorio, `config.buttons` `end`; en el móvil y en el carrito, `sides`.

## Cuándo no usarlo

```ejemplo
max: Cantidad
```

- Números largos que no se cuentan, como un teléfono, un código postal o un importe: eso es un TextField.
- Elegir entre pocas opciones con nombre: eso es un Select o un RadioGroup.
- Decimales: el NumberField cuenta de uno en uno, y un importe es un TextField de tipo currency.
- El color como única señal del aviso o del error: `data.warningText` y `data.errorText` lo dicen con palabras y llevan su icono.
- Deshabilitar el botón de más sin decir por qué: el máximo va en `data.helperText`.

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

## Accesibilidad

- El rol es `spinbutton`: el lector de pantalla anuncia la etiqueta, la cantidad y, si los hay, el mínimo y el máximo. El nombre accesible es `data.label`, siempre en pantalla.
- Con el teclado, el valor sube y baja con las flechas, Inicio y Fin van al mínimo y al máximo, y RePág y AvPág cambian de diez en diez (intención `adjust`). Los botones quedan fuera del orden del tabulador, como pide la documentación de las apps («sin cambiar el foco»), y su función está en las flechas.
- En las apps, el campo es ajustable: VoiceOver sube y baja con el gesto de deslizar arriba o abajo, y TalkBack ofrece las acciones de aumentar y disminuir.
- Los botones llevan nombre propio: `accessibility.decrementLabel` («Disminuir»), `accessibility.incrementLabel` («Aumentar») y, en el mínimo con `config.removable`, `accessibility.removeLabel` («Eliminar»). Su área es la del control, y el valor está en cada documento de plataforma.
- Eliminar es una acción destructiva: después, el producto desaparece y el foco tiene que ir a un sitio con sentido (el siguiente producto, o el título del carrito). Eso lo hace quien usa el componente.
- El texto de ayuda, el aviso o el error se anuncian después del nombre. El aviso y el error se anuncian también al aparecer, y llevan icono: no dependen del color.
- El borde de reposo, el de foco, el de aviso y el de error dan al menos 3:1 sobre las tres superficies en Coppel Light y Coppel Dark (WCAG 1.4.11). Por eso el aviso y el error usan el tono deep. Los textos dan 4,5:1.
- Lo comprobado: el contraste de los textos, con `validar.mjs`. No se ha probado con lector de pantalla ni en un dispositivo, así que esta guía no lo certifica.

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
