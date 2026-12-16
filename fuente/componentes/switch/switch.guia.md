# Switch

## Definición

> **Borrador.** Propuesta de /dsdd sobre el Switch de producción de Web (v1.0.0), Android e iOS. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Switch activa o desactiva un ajuste que surte efecto al momento, sin botón de guardar: las notificaciones, el modo oscuro, el
inicio de sesión con huella. Es un control binario: cada posición es un estado opuesto, y el pulgar a la derecha dice que está activado.

```ejemplo
checked helper: Notificaciones
```

Si el cambio se aplica al enviar un formulario, o hay que aceptar algo para seguir, es un checkbox. Si hay que elegir una opción
entre varias, es un radio. Las tarjetas que se eligen de una lista («Elige tu crédito ideal») son la SelectionCard, no un interruptor.

## Casos de uso

- Activar o desactivar una función o una configuración: las notificaciones, la ubicación, el inicio de sesión con huella.
- Habilitar o deshabilitar una opción concreta de la app, como la conexión por Wi-Fi o Bluetooth de un dispositivo.
- Cambiar una configuración global, como el modo oscuro.
- Una lista de ajustes: un interruptor por fila, con la etiqueta al principio y el interruptor al final.

## Cuándo usarlo

```ejemplo
checked: Recibir ofertas
```

- Un interruptor por ajuste que surte efecto al momento, sin botón de guardar.
- La etiqueta nombra el ajuste, sin punto final y sin decir si está activado.
- Toda la fila se pulsa, no solo el carril.
- Si el cambio falla, el interruptor vuelve a su posición y la pantalla dice por qué.

## Cuándo no usarlo

```ejemplo
unchecked: Acepto los términos
```

- Dentro de un formulario que se envía: eso es un checkbox.
- Para aceptar unos términos o algo obligatorio: eso es un checkbox.
- Para elegir una opción entre varias: eso es un radio.
- Una etiqueta que cambia con el estado («Activado» o «Desactivado»).
- `disabled` sin explicar en la pantalla por qué.

## Variantes y jerarquías

El Switch no tiene variantes: todos los interruptores tienen la misma jerarquía. Cambian su tamaño (`config.size`: `sm`, `md` y
`lg`) y su situación (`bindings.checked` y `state.disabled`).

```ejemplo
checked sm: Pequeño
checked md: Mediano
checked lg: Grande
```

En los ejemplos pintados de esta guía, la primera palabra es la situación del interruptor (`unchecked` o `checked`), no una variante.

| Tamaño | Carril | Etiqueta | Cuándo |
|---|---|---|---|
| `sm` | `switch.size.sm.width` × `switch.size.sm.height` | `font-size.body.md` | Listas densas en web, como los ajustes de una tabla. |
| `md` | `switch.size.md.width` × `switch.size.md.height` | `font-size.body.lg` | Por defecto en web. |
| `lg` | `switch.size.lg.width` × `switch.size.lg.height` | `font-size.body.lg` | En las apps, siempre; en web, cuando el ajuste tiene que destacar. |

## Anatomía

```ejemplo
checked helper: Etiqueta
```

1. **Contenedor** (`container`): la fila entera. Se pulsa en cualquier punto, no solo en el carril.
2. **Etiqueta** (`label`): `data.label`, en `switch.label.text`, al principio de la fila. Con `config.labelHidden` no se ve. Baja `switch.size.<tamaño>.content-offset`, para que su primera línea quede a la altura del carril.
3. **Carril** (`track`): la píldora, con `switch.<situación>.bg`, `switch.<situación>.border`, `switch.radius` y `switch.border-width`, separada de la etiqueta por `switch.size.<tamaño>.gap`.
4. **Pulgar** (`thumb`): el círculo, en `switch.<situación>.thumb`, a `switch.thumb-inset` del borde. A la izquierda apagado y a la derecha activado.
5. **Texto de ayuda** (`helper-text`): opcional, con `data.helperText`. Va debajo de la etiqueta, alineado con ella.

**Otros tokens del componente.** Tipografía: `switch.helper-font-size`, `switch.font-family`, `switch.font-weight`, `switch.helper-font-weight`, `switch.line-height`. Medidas: `switch.text-gap`. Color: `switch.helper.text.default`, `switch.helper.text.disabled`. Qué pinta cada uno lo dice su descripción en `switch.tokens.json`.

## Estados

```ejemplo
unchecked: Ubicación
checked: Notificaciones
unchecked hover: Modo oscuro
checked press: Recibir ofertas
checked focus: Inicio con huella
checked disabled: Compartir datos
```

| Estado | Qué pasa |
|---|---|
| Desactivado | `bindings.checked` en `false`: el carril con contorno `switch.unchecked.border.default` y el pulgar gris a la izquierda. |
| Activado | `bindings.checked` en `true`: el carril relleno y el pulgar claro a la derecha. Al pulsar la fila se emite `onCheckedChange` con el valor nuevo, y el ajuste surte efecto en ese momento. |
| Deshabilitado | `state.disabled`: gris, sin interacciones ni `onCheckedChange`. Conserva la posición del pulgar. Gana a todos los demás. |
| Hover y pulsado | En toda la fila. Apagado, el contorno y el pulgar ganan contraste con el cursor y pasan al azul de activado al pulsar; activado, el relleno cambia de tono. |
| Foco de teclado | El anillo `switch.<situación>.focus-ring` alrededor del carril. |

## Accesibilidad

- Rol `switch`: se anuncia como interruptor, con su estado, «activado» o «desactivado».
- El nombre accesible es `data.label`, también con `config.labelHidden`. `accessibility.label` solo si tiene que ser distinto. La etiqueta no cambia con el estado: el estado lo anuncia el rol.
- Espacio cambia el interruptor (`toggle`). El foco llega con Tab, y el anillo rodea el carril.
- El estado no depende solo del color: el pulgar cambia de lado y el carril pasa de contorno a relleno.
- La etiqueta va en peso 600, como la del Checkbox: en 400, la familia del DSDD se queda en el 65 % de la tinta del original a 16 px.
- Toda la fila responde al puntero: el área es la de la fila, y nunca menor que la mínima de cada plataforma.
- Contraste (WCAG 1.4.11), sobre las tres superficies (`surface.background.subtle`, `surface.background.primary` y `surface.raised`): el contorno del carril apagado, `field.border.strong`, da al menos 3,22:1 en Coppel Light y 4,04:1 en Coppel Dark; el carril activado, `border.selected`, al menos 4,24:1 y 4,31:1. El pulgar sobre su carril da 5,33:1 y 4,04:1 apagado, y 7,01:1 y 5,28:1 activado. Mientras se pulsa, en Coppel Light, el carril activado (`border.states.active`) baja a 2,91:1 sobre `surface.background.primary`, igual que el Checkbox: es deuda de los semánticos (el anillo de foco, que estaba igual, se corrigió en la v6.18.0), no de este componente.
- Con «reducir movimiento», el pulgar cambia de lado sin desplazarse.
- Comprobado con `validar.mjs` (la etiqueta y el texto de ayuda sobre las superficies, y el anillo de foco) y con la medida del informe (carril y pulgar en los dos temas). No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 14/11/2026 · Sale del Switch de producción de Web («Switch» v1.0.0, 12 variantes), Android e iOS («Switch», 4 variantes cada uno), que se toman como inventario de casos y no como referencia de calidad. Se pidió construir la mejor versión con los tokens actuales.
- 14/11/2026 · El carril apagado lleva contorno, `field.border.strong`, y el pulgar del mismo gris, como Material 3. En producción, el carril apagado era un relleno gris claro sin contorno que no se distinguía del fondo: 1,66:1 en Web (#C9C9C9 sobre blanco) y 1,35:1 en las apps (#DEDEDE sobre blanco), y el pulgar blanco sobre él daba 1,55:1 y 1,35:1. El 2,49:1 que declara la documentación de iOS es el pulgar deshabilitado (#8C8C8C sobre #DEDEDE), exento de contraste: el fallo que se corrige es el del interruptor habilitado.
- 14/11/2026 · El carril activado usa `border.selected` y su rampa (`border.states.hover` y `border.states.active`), como el Checkbox, y no la rampa de `action.primary.bg` que nombraba el plan de la familia: en Coppel Dark, esa rampa se queda en 2,82, 1,94 y 1,31:1 sobre `surface.raised`, y el pulgar `icon.inverse` sobre ella en 3,46, 2,37 y 1,61:1. El pulgar activado es `icon.inverse`: blanco en Light y azul marino en Dark.
- 14/11/2026 · Sin estado de error ni `validation`. Spectrum, Material, Compose, SwiftUI y React Aria no tienen error en el interruptor: surte efecto al momento y no hay un valor equivocado. Si el cambio falla, quien lo usa lo devuelve a su posición y la pantalla lo explica. Lo que hay que marcar para seguir es un checkbox. Tampoco hay estado de éxito, como en toda la familia.
- 14/11/2026 · Sin `readOnly`, `indeterminate` ni carga. Un ajuste que la persona no puede cambiar es `disabled`, con el porqué en la pantalla.
- 14/11/2026 · La etiqueta va al principio de la fila y el interruptor al final, en las tres plataformas, como en los ajustes de iOS y de Material. Web la tenía a la derecha del interruptor (la demo de producción); Spectrum y Chakra también, pero un ajuste se lee por su nombre y el lector de pantalla anuncia primero la etiqueta. PENDIENTE de revisar con Diseño.
- 14/11/2026 · Gana `data.helperText`, como en el Checkbox: un ajuste suele necesitar una línea que diga qué cambia. Producción no lo tenía.
- 14/11/2026 · Sin la etiqueta visible, `data.label` sigue siendo obligatoria y `config.labelHidden` la oculta, como en el Checkbox. Producción la apagaba con «Label»; la documentación de las apps la llama `contentDescription` y la marca como configurable.
- 14/11/2026 · Tamaños `sm`, `md` y `lg`, con medidas de la escala `spacing.*` y el pulgar igual al alto del carril menos dos veces `switch.thumb-inset`. `lg` es el de las apps y se acerca al de Material 3 y al de iOS. Las medidas de Web (26, 34 y 50 px de ancho) no están en la escala. El contrato quita la duplicidad de producción, donde Web repetía `isChecked` e `isDisabled` como booleano y como variante.
- 14/11/2026 · El pulgar mide lo mismo apagado y activado, y no lleva icono: la posición y el paso de contorno a relleno ya dicen el estado sin depender del color.
- 14/11/2026 · Sin halo detrás del pulgar: el cambio de color del contorno, del pulgar y del relleno se ve en los dos temas, y el halo del Checkbox casi no se ve en Coppel Dark.
- 14/11/2026 · El texto de la documentación de Android que hablaba de «Text Fields», de «Checkbox», de ribbons y de rango de precios es de otras plantillas y no se migra.
- 14/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 15/12/2026 · **Es de marca en las dos apps, no el interruptor del sistema** (CDS-T76), como todo componente desde el 29/11/2026: al sistema solo va lo que pinta el sistema operativo.
- 16/12/2026 · **Apagado y pulsado, el contorno y el pulgar en `border.selected`** (CDS-T76). Desde el 15/12/2026, el cursor usa el gris de más contraste, el mismo que el pulsado, y los dos estados se veían igual: el Switch no lleva halo. Ahora el azul frente al gris del cursor da 1,94:1 en Coppel Light y 1,90:1 en Coppel Dark, y anuncia lo que va a pasar, como en el Checkbox, el Radio y el Tag. Contrato 0.2.3.
