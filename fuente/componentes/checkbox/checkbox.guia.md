# Checkbox

## Definición

> **Borrador.** Propuesta de /dsdd sobre el Checkbox v2.1.1 de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Checkbox permite marcar o desmarcar una opción independiente de las demás: marcar una no cambia ninguna otra. Se usa para
aceptar algo («Acepto los términos y condiciones») o para elegir varias cosas de una lista.

```ejemplo
checked helper: Acepto los términos y condiciones
```

Si solo se puede elegir una opción entre varias, es un radio. Si el cambio surte efecto al momento, sin enviar nada, es un
interruptor. El grupo de casillas, con su casilla madre a medias, es el CheckboxGroup: este es la casilla suelta, la misma que el grupo usa en cada opción.

## Casos de uso

- Aceptar los términos de una compra o de un registro, con `config.required` y su `data.errorText`.
- Elegir preferencias que se guardan al enviar un formulario: «Guardar para futuras compras».
- Elegir varios elementos de una lista, como filtros, cada uno con su casilla.
- La casilla que agrupa otras, a medias (`state.indeterminate`) cuando solo parte de ellas están marcadas.
- Revelar debajo uno o dos campos opcionales relacionados mientras está marcada, como «Agregar instrucciones de entrega», que enseña un TextArea. Los campos los compone la pantalla y no son parte del Checkbox: van justo después de la casilla en el orden de lectura y no revelan otros a su vez.

## Cuándo usarlo

```ejemplo
checked: Guardar para futuras compras
```

- Una casilla por opción independiente: marcar una no cambia las demás.
- La etiqueta dice la opción en positivo y sin punto final.
- Toda la fila se pulsa, no solo la casilla.
- `state.indeterminate` solo en la casilla que agrupa otras, cuando solo parte de ellas están marcadas.
- `config.required` con su `data.errorText` cuando hay que marcarla para continuar.

## Cuándo no usarlo

```ejemplo
unchecked: No quiero recibir correos
```

- Para elegir una sola opción entre varias: eso es un radio.
- Para activar algo que surte efecto al momento: eso es un interruptor.
- Una etiqueta en negativo («No quiero recibir correos»).
- El color como única señal del error: `data.errorText` lo dice con palabras.
- `disabled` sin explicar en la pantalla por qué.

## Variantes y jerarquías

El Checkbox no tiene variantes: todas las casillas tienen la misma jerarquía. Cambian su tamaño (`config.size`: `sm`, `md` y
`lg`) y su situación (`bindings.checked`, `state.indeterminate`, `state.invalid` y `state.disabled`).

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

## Accesibilidad

- Rol `checkbox`. Con `state.indeterminate` se anuncia como «parcialmente marcada».
- El nombre accesible es `data.label`, también con `config.labelHidden`. `accessibility.label` solo si tiene que ser distinto.
- Espacio cambia la casilla (`toggle`). El foco llega con Tab, y el anillo rodea la casilla.
- La etiqueta va en peso 600: en 400, la familia del DSDD se queda en el 65 % de la tinta del original a 16 px.
- Toda la fila responde al puntero: el área es la de la fila, y nunca menor que la mínima de cada plataforma.
- La casilla sin marcar se reconoce solo por su contorno: `field.border.strong` da al menos 3:1 sobre las tres superficies en Coppel Light y en Coppel Dark (WCAG 1.4.11). El rojo de error y el azul de marcada, también.
- El error no depende solo del color: `data.errorText` lo explica con palabras, y se anuncia con la casilla.
- Comprobado con `validar.mjs` (la marca sobre su relleno y los textos sobre las superficies) y con la medida del informe (contornos y rellenos sobre las tres superficies). No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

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
