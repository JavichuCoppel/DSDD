# TextArea

## Definición

> **Borrador.** Es una propuesta de /dsdd. No reproduce el campo de varias líneas de producción: es la mejor versión que se puede construir con los semánticos actuales, con la misma anatomía de campo que el TextField. Los casos que tiene que cubrir salen de la página Textarea de Web y de la documentación de TextField de Android e iOS. Los nombres nativos marcados «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El TextArea sirve para escribir un texto libre en varias líneas: un comentario, una reseña, unas indicaciones de entrega o el motivo de una devolución. La etiqueta va encima de la caja; debajo van el texto de ayuda o el de error, y el contador.

```ejemplo
filled required helper counter: Indicaciones de entrega
```

Para un dato de una línea, como un nombre o un correo, está el TextField. Comparten la etiqueta, la marca de obligatorio, la caja, el texto de ayuda, el texto de error, el contador y los tokens `field.*`. La diferencia es que el TextArea tiene filas: se ve con `config.rows`, crece al escribir hasta `config.maxRows` y después se desplaza por dentro.

## Casos de uso

- Indicaciones de entrega en el pago: «Casa azul, junto a la farmacia».
- Comentarios y reseñas de un producto, con `config.maxLength` y el contador.
- El motivo de una devolución o de una queja, con `config.minLength` para que no llegue vacío de contenido.
- Mostrar un texto largo que no se puede cambiar pero sí copiar, como una nota del pedido: `state.readOnly`.

En un formulario va en la misma columna que los TextField, con el mismo `config.size`.

## Cuándo usarlo

```ejemplo
filled helper counter: Comentarios
```

- La etiqueta encima de la caja, siempre visible: corta, con mayúscula inicial y sin punto final.
- `config.maxLength` con `config.showCounter` cuando el texto tiene un límite, para que la persona vea cuánto le queda.
- `config.rows` según lo que se espera escribir: 3 para unas indicaciones, más para un comentario.
- El error se enseña al salir del campo y dice cómo corregirlo, en `data.errorText`.
- El mismo `config.size` que el resto de campos del formulario.

## Cuándo no usarlo

```ejemplo
empty: Correo electrónico
```

- Un dato de una sola línea, como un nombre o un correo: eso es un TextField.
- Una caja que la persona tiene que redimensionar a mano: crece sola hasta `config.maxRows`.
- El placeholder como etiqueta o como única instrucción: desaparece al escribir.
- El color como única señal del error: `data.errorText` lo dice con palabras y lleva su icono.
- `disabled` para enseñar un texto que no se puede cambiar: eso es `readOnly`.

## Variantes y jerarquías

```ejemplo
filled sm: Pequeño
filled md: Mediano
filled lg: Grande
```

El TextArea no tiene variantes de jerarquía. Cambian el tamaño (`config.size`) y las filas (`config.rows` y `config.maxRows`).

| Tamaño | Texto escrito | Relleno | Cuándo |
|---|---|---|---|
| `sm` | `font-size.body.md` | `text-area.size.sm.padding-vertical` y `text-area.size.sm.padding-horizontal` | Paneles densos en web |
| `md` | `font-size.body.lg` | `text-area.size.md.padding-vertical` y `text-area.size.md.padding-horizontal` | Por defecto en web |
| `lg` | `font-size.body.lg` | `text-area.size.lg.padding-vertical` y `text-area.size.lg.padding-horizontal` | Apps, y formularios destacados en web |

El alto de la caja es `config.rows` por el interlineado del texto (`text-area.line-height`), más el relleno vertical arriba y abajo. No hay un token de alto: depende de las filas.

## Anatomía

```ejemplo
filled required helper counter: Indicaciones de entrega
```

1. **Etiqueta** (`label`): `data.label`, encima de la caja, en `text-area.label.text` y en seminegrita (`text-area.label-font-weight`).
2. **Marca de obligatorio** (`required-indicator`): el asterisco, pegado a la última palabra de la etiqueta, con `config.required`.
3. **Caja** (`box`): el rectángulo con `text-area.box.bg`, `text-area.box.border`, `text-area.box.border-width` y `text-area.radius`. Mide `config.rows` filas y crece hasta `config.maxRows`; después aparece la barra de desplazamiento (`text-area.scroll.thumb`).
4. **Valor** (`value`): `bindings.value`, en varias líneas, o `data.placeholder` cuando está vacío.
5. **Texto de ayuda** (`helper-text`): `data.helperText`, debajo de la caja.
6. **Texto de error** (`error-text`): `data.errorText` con el icono de error delante, en `text-area.error.*`. Con `state.invalid`, ocupa el lugar del texto de ayuda.
7. **Contador** (`counter`): «120/500» debajo de la caja, a la derecha, con `config.showCounter` y `config.maxLength`.

**Otros tokens del componente.** Tipografía: `text-area.label-font-size`, `text-area.helper-font-size`, `text-area.font-family`, `text-area.font-weight`. Movimiento: `text-area.transition-duration`, `text-area.transition-easing`. Medidas: `text-area.label-gap`, `text-area.helper-gap`. Color: `text-area.helper.text.default`, `text-area.helper.text.disabled`, `text-area.helper-icon`. Qué pinta cada uno lo dice su descripción en `text-area.tokens.json`.

## Estados

```ejemplo
empty helper counter: Vacío
filled helper counter: Con valor
empty hover helper: Con el cursor
filled focus helper counter: Con foco
invalid counter: Con error
read-only helper: Solo lectura
filled disabled helper: Deshabilitado
```

| Estado | Qué pasa |
|---|---|
| Reposo | Borde de 1 px en `text-area.box.border.default`, con al menos 3:1 sobre la superficie. Si está vacío, se ve el placeholder en `text-area.value.text.placeholder`. |
| Hover | El borde oscurece a `text-area.box.border.hover`. Solo con cursor. |
| Foco | El borde pasa a 2 px y a `text-area.box.border.focus`. Cambian a la vez el grosor y el color. Llega por cualquier medio (`focus`), también al tocarlo. |
| Con valor | El texto en `text-area.value.text.default`, en las líneas que haga falta hasta `config.maxRows`. |
| Error | `state.invalid`: borde de 2 px en `text-area.box.border.invalid` y `data.errorText` con su icono en lugar de la ayuda. Lo activa `validation` al salir del campo, o lo declara quien usa el componente. |
| Solo lectura | `state.readOnly`: caja en `text-area.box.bg.read-only`, el placeholder, si está vacío, en `text-area.value.text.placeholder-read-only`, y el mismo borde que el reposo, que da 3:1. Se puede enfocar, seleccionar y copiar, pero no escribir; sin hover y sin error. |
| Deshabilitado | `state.disabled`: gris, sin interacciones ni `onValueChange`. Gana a todos los demás estados. |

## Accesibilidad

- El rol es `textbox`, multilínea. El nombre accesible es `data.label`, que siempre está en pantalla.
- El texto de ayuda, el de error y el contador se anuncian después del nombre. El error se anuncia también al aparecer.
- `config.required` anuncia el campo como obligatorio. El asterisco no es la única señal.
- Intro escribe un salto de línea: no envía el formulario. Tab sale del campo.
- El borde de reposo, el de solo lectura, el de foco y el de error dan al menos 3:1 sobre las tres superficies en Coppel Light y Coppel Dark (WCAG 1.4.11), con los mismos `field.*` que el TextField. El texto, el placeholder, la ayuda y el error dan 4,5:1.
- Crecer solo evita el asa de redimensionar, que es pequeña, no tiene equivalente táctil y no se alcanza con el teclado.
- Lo comprobado: el contraste de los textos, con `validar.mjs`. No se ha probado con lector de pantalla ni en un dispositivo, así que esta guía no lo certifica.

## Decisiones

- 16/11/2026 · **Teclado como el TextField:** `accessibility.keyboard` declara `activate` (enfocar el campo y escribir). Estaba vacío y el TextField lo tenía: el hallazgo A-A11Y de la auditoría del ecosistema. Intro inserta un salto de línea, como ya dice la guía; no envía.
- 13/11/2026 · **La mejor versión, no la de hoy**, como el TextField: la página Textarea de producción (siete estados con éxito y un asa de redimensionar, sin etiqueta ni ayuda) y la documentación de las apps sirven de inventario de casos. Lo pidió el responsable del sistema de diseño.
- 13/11/2026 · **Un componente aparte del TextField**, no un `config.type`: tiene filas, crece y se desplaza, e Intro escribe un salto de línea en vez de pasar al campo siguiente. Lo decidió el responsable del sistema de diseño en el plan de la familia.
- 13/11/2026 · **La misma anatomía y los mismos `field.*` que el TextField**: etiqueta encima en seminegrita, borde `field.border.strong` de 1 px que pasa a 2 con foco y error, error en tono deep, sin estado de éxito, error al salir del campo. Así un formulario con los dos se ve como una sola pieza.
- 13/11/2026 · **Crece solo, sin asa.** `config.rows` (3) es el alto mínimo y `config.maxRows` (6) el máximo; después se desplaza por dentro. Fuera el asa de producción en Web y fuera el redimensionado manual: en táctil no existe, con el teclado no se alcanza, y la documentación de las apps ya prohibía estirarlo en vertical.
- 13/11/2026 · **Sin iconos, prefijo, sufijo ni botón de borrar**: en un texto libre de varias líneas no tienen función. El contador sí, porque los textos largos suelen tener límite.
- 13/11/2026 · **Sin token de alto**: el alto sale de las filas por el interlineado más el relleno vertical (`text-area.size.<tamaño>.padding-vertical`). `generar-design-md.mjs` admite desde hoy un componente sin `height` ni `box` si declara ese relleno.
- 13/11/2026 · **El borde de solo lectura es el de reposo**, `field.border.strong`. `field.border.default` daba 2,03:1 sobre `surface.background.primary` en Coppel Light, y el solo lectura recibe el foco: WCAG 1.4.11 solo exime a lo inactivo. Se distingue del reposo por el fondo y porque no deja escribir.
- 13/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. Quedan PENDIENTES de revisar con Diseño y con el equipo de desarrollo.
- 15/12/2026 · **Solo lectura y vacío: el placeholder, en `text-area.value.text.placeholder-read-only`** (CDS-T76). El gris del placeholder sobre el fondo de solo lectura daba 4,15:1 en Coppel Light; con `text.body.secondary` da 6,91:1, y 8,49:1 en Coppel Dark.
- 15/12/2026 · **El asterisco va pegado a la última palabra de la etiqueta** (CDS-T76): con una etiqueta de dos líneas se quedaba a la derecha del bloque, lejos del texto.
