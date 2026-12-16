# Divider

## Definición

> **Borrador.** Propuesta del 14/11/2026, a partir del inventario de los Figma de producción de Web, Android e iOS. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Divider separa con una línea dos bloques de contenido, o dos grupos, de una misma pantalla. Organiza la interfaz en secciones o grupos sin añadir un contenedor: la línea ocupa todo el largo de su contenedor y no lleva texto ni se pulsa.

Si lo que hay que separar necesita un nombre, eso es un título (Heading o Text) y el divisor, como mucho, lo acompaña. Si el bloque tiene que verse cerrado por sus cuatro lados, es el borde de una tarjeta, no un divisor.

```ejemplo
subtle: Entre filas de una lista
```

## Casos de uso

Separar las secciones de una tarjeta de compra: precio, compra a crédito, envío, botón de compra y beneficios, como en la tarjeta de compra de Coppel.com. Separar bloques de la ficha de producto, como el título y el selector de color. Separar las filas de una lista o de un menú. En vertical, separar elementos de una misma fila, como dos enlaces o dos cifras.

Entre elementos de un mismo grupo va `subtle`; entre secciones distintas, `strong`. En una misma pantalla, un nivel de divisor por nivel de agrupación: si todo lleva línea, ninguna separa nada.

## Cuándo usarlo

```ejemplo
subtle: Entre bloques de una tarjeta
strong: Entre secciones
```

- `subtle` para separar elementos de un mismo grupo, como las filas de una lista o los bloques de una tarjeta.
- `strong` para separar secciones distintas, y siempre que el divisor vaya sobre el fondo de la página.
- `inset` `start` cuando el contenido de las filas empieza con un margen, como un icono o un avatar: la línea se alinea con el texto.
- Junto a otra señal de la separación: un título, un espacio o el cambio de contenido.

## Cuándo no usarlo

```ejemplo
strong inset-both: Línea suelta sin nada que separar
```

- Como única señal de que dos bloques son distintos: la línea apoya la estructura, no la crea.
- Con un título o un texto dentro: el título de la sección es un Heading o un Text, debajo del divisor.
- Para enmarcar un bloque por sus cuatro lados: eso es el borde de una tarjeta.
- Entre dos bloques que ya separa un espacio amplio o un cambio de fondo: sobra.
- `subtle` sobre `surface.background.primary`: la línea y el fondo son del mismo gris y no se ve.
- Pegado a un elemento con borde propio (un campo, una tarjeta, un Tag): la línea se suma a su borde.
- Entre un título y los controles que titula: son el mismo grupo y los separa el espacio.

## Variantes y jerarquías

```ejemplo
subtle: Sutil
strong: Marcada
subtle vertical: Vertical
```

| Variante | Jerarquía | Cuándo |
|---|---|---|
| `subtle` | Secundaria, la de por defecto | Entre elementos de un mismo grupo: filas de una lista, bloques de una tarjeta. |
| `strong` | Principal | Entre secciones distintas, y sobre el fondo de la página, donde la sutil casi no se ve. |

Además de la variante, cada divisor elige su forma:

- `config.orientation`: `horizontal`, la de por defecto, separa bloques apilados; `vertical` separa elementos de una misma fila y toma el alto de esa fila.
- `config.inset`: `none` va de borde a borde, para secciones de contenido no relacionado; `start` deja `divider.inset` al inicio, para contenido relacionado dentro de una sección cuyas filas empiezan con un icono o un avatar; `both` deja ese margen a los dos lados, para separar contenido relacionado dentro de una sección sin tocar los bordes. Son el full-width, el inset y el middle-inset de Material, los tres tipos que ya tenían las apps.

## Anatomía

```ejemplo
subtle inset-start: Divisor
```

1. **Contenedor** (`container`): el espacio del divisor, que ocupa todo el largo de su contenedor: el ancho en horizontal y el alto en vertical. Con `config.inset` deja `divider.inset` al inicio, o a los dos lados.
2. **Línea** (`line`): el trazo, con `divider.<variante>.border.default` y el grosor `divider.border-width`, igual en las dos variantes.

El divisor no tiene margen exterior propio: el espacio antes y después lo pone el contenedor donde va, con su separación entre elementos.

## Estados

No tiene estados: no se pulsa, no se enfoca y no cambia mientras está en pantalla. `state` e `interactions` van vacíos.

| Estado | Qué pasa |
|---|---|
| Reposo | El único. La línea toma el color de su variante en Coppel Light o en Coppel Dark, según el tema. |

## Accesibilidad

- **Rol:** `separator`. En web se anuncia como separador, y en vertical lleva su orientación. En Android e iOS no hay rol nativo de separador: TalkBack y VoiceOver no lo anuncian, y la separación la dan los encabezados de cada sección.
- **No es la única señal.** Por eso la línea es decorativa a efectos de WCAG 1.4.11: el contraste no gráfico de 3:1 se exige a lo que hace falta para entender el contenido, y aquí lo entienden los títulos, el espacio y el propio contenido. Si una pantalla dependiera solo de la línea para separar dos bloques, el divisor estaría mal usado (`rules.never`).
- **Contraste medido** de la línea sobre las tres superficies del sistema, con la fórmula de WCAG 2.2:

| Variante | Tema | `surface.raised` | `surface.background.subtle` | `surface.background.primary` |
|---|---|---|---|---|
| `subtle` | Coppel Light | 1,66:1 | 1,29:1 | 1,00:1 |
| `strong` | Coppel Light | 3,36:1 | 2,62:1 | 2,03:1 |
| `subtle` | Coppel Dark | 1,53:1 | 1,96:1 | 1,53:1 |
| `strong` | Coppel Dark | 4,04:1 | 5,18:1 | 4,04:1 |

- `strong` llega a 3:1 sobre `surface.raised` en los dos temas y sobre todas las superficies en Coppel Dark. `subtle` sobre `surface.background.primary` en Coppel Light no se ve: está prohibido en `rules.never`.
- El tema lo ponen los tokens: el componente no tiene propiedad de tema.

Está comprobado el contraste de la tabla, calculado desde los semánticos `border.subtle` y `border.default` y las superficies, en Coppel Light y en Coppel Dark. Esta guía no certifica cómo lo anuncia cada lector de pantalla: no se ha probado con NVDA, JAWS, TalkBack ni VoiceOver.

## Decisiones

- 14/11/2026 · Variante y orientación, por separado. En Web, `variant` mezclaba `horizontal`, `vertical` y `thick`; en las apps, `direction` y `type`. La dirección es forma, no énfasis, y así lo separan Spectrum, React Aria, Chakra (`orientation`) y Compose (`HorizontalDivider` y `VerticalDivider`): `config.variant` es el énfasis y `config.orientation`, la dirección.
- 14/11/2026 · La variante thick de Web, de 2 px y el mismo color, pasa a `strong`: el énfasis lo da el contraste, no el grosor. Un trazo de 2 px a 1,29:1 sigue casi sin verse, y cambiar el grosor entre variantes mueve el ritmo vertical de la pantalla. Material usa un solo grosor de 1 dp; Spectrum sube grosor y color a la vez. El grosor es uno, `divider.border-width`, sobre `border-width.1`.
- 14/11/2026 · `subtle` es `border.subtle`, el semántico de «divisores y bordes de tarjeta», que es el mismo gris que ya usaban las apps. El azul claro de Web (1,29:1 sobre blanco) no tiene rol en el sistema y se queda en producción. `strong` es `border.default`, el de los bordes de campos y controles.
- 14/11/2026 · El margen es `config.inset`, con `none`, `start` y `both`: full-width, inset y middle-inset de Material, los tres tipos que tenían las apps. Mide `divider.inset`, sobre `spacing.16`, el de las apps y el relleno por defecto del sistema. `start` es el inicio de la línea: a la izquierda en horizontal (a la derecha en un idioma que se lee de derecha a izquierda) y arriba en vertical.
- 14/11/2026 · Sin subtítulo. Android tenía un tipo «Divider with subhead», con un texto debajo de la línea. Ese texto es el título de una sección y se compone aparte, con un Heading o un Text debajo del divisor: así el título conserva su rol de encabezado. Tampoco hay texto en medio de la línea: ningún caso de producción lo usa.
- 14/11/2026 · Sin margen exterior propio, como Chakra, Compose y SwiftUI: lo pone el contenedor con su separación entre elementos, y así no se suma a ella.
- 14/11/2026 · El rol es `separator`, el de WAI-ARIA, con el que también lo anuncian Spectrum y React Aria. En las apps se mantiene lo que documentaba producción: TalkBack y VoiceOver no lo anuncian.
- 14/11/2026 · La línea es decorativa a efectos de WCAG 1.4.11 porque nunca es la única señal de la separación. Aun así se mide y la tabla queda en «Accesibilidad».
- 14/11/2026 · Categoría `containers`: organiza la pantalla en secciones. La lista de la norma no tiene una categoría de contenido.
- 14/11/2026 · Ocupa todo el largo de su contenedor. En Figma los másters de producción miden 200 o 320 de ancho fijo: es la medida del máster, no la del componente.
- 18/11/2026 · **Sin divisor junto a un borde ni entre un título y sus controles** (CDS-T46; contrastado con Material 3). Donde ya separan el borde de un elemento o el espacio, la línea sobra.
- 16/12/2026 · **La diferencia entre `subtle` y `strong` es de agrupación** (CDS-T76, evaluación de Iván): `subtle` separa lo que va junto, y `strong`, lo que no. Ya lo decían la tabla de variantes y «Cuándo usarlo»; se repite aquí porque en Figma solo se ve que una línea es más oscura.
