# Radio

## Definición

> **Borrador.** Propuesta de /dsdd sobre el RadioButton v2.0.0 de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Radio es una opción de un RadioGroup: un círculo con su etiqueta y, si hace falta, su texto de ayuda. **Nunca se usa suelto.**
Sirve para elegir una opción entre varias, y quien sabe cuál está elegida es el grupo: el radio solo dice si es la elegida.

```ejemplo
checked helper: Envío a domicilio
```

En Figma, su máster se llama `.Radio` y no aparece en el panel de recursos: se edita desde la instancia del RadioGroup.

Es **parte del RadioGroup** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía del grupo. Su contrato
es la API de cada opción, y se lee en la spec y en la ficha del RadioGroup.

## Variantes y jerarquías

El Radio no tiene variantes. Su tamaño lo fija el grupo (`config.size`: `sm`, `md` y `lg`, en `radio.size.*`), y su situación la dan
el grupo (`state.checked`, `state.invalid`) y él mismo (`state.disabled`).

```ejemplo
checked sm: Pequeño
checked md: Mediano
checked lg: Grande
```

En los ejemplos pintados de esta guía, la primera palabra es la situación del radio (`unchecked`, `checked`, `invalid` o `checked-invalid`), no una variante.

| Tamaño | Control | Punto | Etiqueta |
|---|---|---|---|
| `sm` | `radio.size.sm.box` | `radio.size.sm.dot` | `font-size.body.md` |
| `md` | `radio.size.md.box` | `radio.size.md.dot` | `font-size.body.lg` |
| `lg` | `radio.size.lg.box` | `radio.size.lg.dot` | `font-size.body.lg` |

## Anatomía

```ejemplo
checked helper: Etiqueta
```

1. **Contenedor** (`container`): la fila entera. Se pulsa en cualquier punto, no solo en el control.
2. **Control** (`control`): el círculo, con `radio.<situación>.bg`, `radio.<situación>.border`, `radio.radius` y `radio.border-width`.
3. **Punto** (`dot`): con `state.checked`, en `radio.<situación>.dot` y del diámetro `radio.size.<tamaño>.dot`. Lo dibuja el componente: no es un icono.
4. **Etiqueta** (`label`): `data.label`, en `radio.label.text`.
5. **Texto de ayuda** (`helper-text`): opcional, con `data.helperText`. Va debajo de la etiqueta, alineado con ella.

**Otros tokens del componente.** Tipografía: `radio.helper-font-size`, `radio.font-family`, `radio.font-weight`, `radio.helper-font-weight`, `radio.line-height`. Movimiento: `radio.transition-easing`. Medidas: `radio.text-gap`. Color: `radio.helper.text.default`, `radio.helper.text.disabled`. Qué pinta cada uno lo dice su descripción en `radio.tokens.json`.

## Estados

```ejemplo
unchecked: Sin elegir
checked: Elegida
checked-invalid: Con error
unchecked hover: Con el cursor
checked focus: Con foco
checked disabled: Deshabilitada
```

| Estado | Qué pasa |
|---|---|
| Sin elegir | `state.checked` en `false`: el círculo vacío, con el contorno `radio.unchecked.border.default`. |
| Elegida | `state.checked` en `true`: contorno y punto en `radio.checked.*`. Lo pone el grupo con su `bindings.value`. |
| Error | `state.invalid`, que pone el grupo: contorno, y punto si es la elegida, en los tokens de error. El texto de error es del grupo. |
| Deshabilitada | `state.disabled`: gris y sin interacciones, y el foco la salta. Gana al error. |
| Hover y pulsado | En toda la fila. Sin elegir, el contorno gana contraste con el cursor y pasa al azul de elegido al pulsar. Detrás aparece el halo, `radio.halo.bg.*`. |
| Foco de teclado | El anillo `radio.<situación>.focus-ring` alrededor del control. |

## Accesibilidad

- Rol `radio`, con su estado: elegida o sin elegir. El nombre accesible es `data.label`; `accessibility.label` solo si tiene que ser distinto.
- El teclado es del grupo: las flechas pasan de una opción a otra y la eligen. Espacio elige la opción con foco (`select`).
- La etiqueta va en peso 600, como la del Checkbox.
- Toda la fila responde al puntero: el área es la de la fila, y nunca menor que la mínima de cada plataforma.
- El círculo sin elegir se reconoce solo por su contorno: `field.border.strong`, el de la casilla del Checkbox, da al menos 3:1 sobre las tres superficies en Coppel Light y en Coppel Dark (WCAG 1.4.11).
- No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 13/11/2026 · Sale del RadioButton v2.0.0 de producción. Se construye con el criterio del Checkbox, por decisión del responsable del sistema de diseño: los dos controles de formulario se ven y responden igual.
- 13/11/2026 · Es hijo del RadioGroup y no se usa suelto. En Figma, su máster lleva un punto delante (`.Radio`) para que no salga en el panel de recursos, como el `.RadioControl` de producción.
- 13/11/2026 · El control y el punto son formas del componente, no iconos. En producción eran los iconos `radio-button-checked` y `radio-button-unchecked`, como la casilla del Checkbox.
- 13/11/2026 · Elegida: contorno y punto del mismo color sobre el relleno de campo, como en producción. El punto mide la mitad del control (6, 8 y 10 px); para el de 10 nace el semántico `spacing.10`, sobre el primitivo `space.10`.
- 13/11/2026 · El halo sustituye al fondo de fila de producción (`#FAFBFC` con radio 8 en toda la opción): es el del Checkbox, y no pisa la etiqueta.
- 13/11/2026 · La etiqueta va en `font-weight.label` (600) y en `font-size.body.md`, `lg` y `lg`, como la del Checkbox. Producción: Poppins Regular a 14, 14 y 16 px.
- 13/11/2026 · Sin error propio: el texto de error es del grupo, y el radio solo cambia su contorno con `state.invalid`. En producción, cada opción ponía rojo su texto auxiliar y el control seguía azul.
- 13/11/2026 · El valor que identifica cada opción es `data.value`, obligatorio y sin `part`: no se pinta. No cabía en la norma, que definía `data` como lo que el componente muestra, y el responsable del sistema de diseño la amplió: `data` es lo que el componente muestra o lleva. Es el `value` de React Aria y de Chakra.
- 13/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 13/11/2026 · El Radio es parte del RadioGroup (`"partOf": "radio-group"`): no tiene página ni spec propias, y su guía no lleva Uso. Lo hacen así los sistemas que tienen grupo (Chakra, Radix, Spectrum, Fluent). Lo decidió el responsable del sistema de diseño.
- 16/12/2026 · **Sin elegir y pulsado, el contorno en `border.selected`** (CDS-T76). Desde el 15/12/2026, el cursor usa el gris de más contraste, el mismo que el pulsado, y la diferencia quedaba solo en el halo, que en Coppel Dark casi no se ve. Ahora el azul frente al gris del cursor da 1,94:1 en Coppel Light y 1,90:1 en Coppel Dark, y anuncia lo que va a pasar, como en el Checkbox, el Switch y el Tag. Contrato 0.3.2.
