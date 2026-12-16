# Divider · Android

**Versión del contrato:** 0.2.3 · **Categoría:** containers · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** XML, Jetpack Compose

## Propósito y alcance

Separa con una línea dos bloques de contenido o dos grupos de una misma pantalla.

> **Borrador.** Propuesta del 14/11/2026, a partir del inventario de los Figma de producción de Web, Android e iOS. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Divider separa con una línea dos bloques de contenido, o dos grupos, de una misma pantalla. Organiza la interfaz en secciones o grupos sin añadir un contenedor: la línea ocupa todo el largo de su contenedor y no lleva texto ni se pulsa.

Si lo que hay que separar necesita un nombre, eso es un título (Heading o Text) y el divisor, como mucho, lo acompaña. Si el bloque tiene que verse cerrado por sus cuatro lados, es el borde de una tarjeta, no un divisor.

```ejemplo
subtle: Entre filas de una lista
```

Esta spec se genera desde `componentes/divider/divider.contrato.json`, `componentes/divider/divider.guia.md`, `componentes/divider/divider.android.md`, `tokens/componentes/divider.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

Separar las secciones de una tarjeta de compra: precio, compra a crédito, envío, botón de compra y beneficios, como en la tarjeta de compra de Coppel.com. Separar bloques de la ficha de producto, como el título y el selector de color. Separar las filas de una lista o de un menú. En vertical, separar elementos de una misma fila, como dos enlaces o dos cifras.

Entre elementos de un mismo grupo va `subtle`; entre secciones distintas, `strong`. En una misma pantalla, un nivel de divisor por nivel de agrupación: si todo lleva línea, ninguna separa nada.

### Cuándo usarlo

```ejemplo
subtle: Entre bloques de una tarjeta
strong: Entre secciones
```

- `subtle` para separar elementos de un mismo grupo, como las filas de una lista o los bloques de una tarjeta.
- `strong` para separar secciones distintas, y siempre que el divisor vaya sobre el fondo de la página.
- `inset` `start` cuando el contenido de las filas empieza con un margen, como un icono o un avatar: la línea se alinea con el texto.
- Junto a otra señal de la separación: un título, un espacio o el cambio de contenido.

### Cuándo no usarlo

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

## Anatomía

```ejemplo
subtle inset-start: Divisor
```

1. **Contenedor** (`container`): el espacio del divisor, que ocupa todo el largo de su contenedor: el ancho en horizontal y el alto en vertical. Con `config.inset` deja `divider.inset` al inicio, o a los dos lados.
2. **Línea** (`line`): el trazo, con `divider.<variante>.border.default` y el grosor `divider.border-width`, igual en las dos variantes.

El divisor no tiene margen exterior propio: el espacio antes y después lo pone el contenedor donde va, con su separación entre elementos.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | El espacio que ocupa el divisor a lo largo de su contenedor. Con config.inset deja un margen al inicio o a los dos lados. |
| `line` | indicator | Siempre | No | El trazo, con el color de la variante y el grosor divider.border-width. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, buybox-credit-divider).

### data · lo que muestra o lleva

Sin propiedades en esta parte.

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `variant` | enum | `subtle` · `strong` | `subtle` | No | `line` | `divider.subtle.*` · `divider.strong.*` | Énfasis de la línea: subtle separa elementos de un mismo grupo; strong, secciones distintas. |
| `orientation` | enum | `horizontal` · `vertical` | `horizontal` | No | `container` | — | Dirección de la línea: horizontal separa bloques apilados; vertical, elementos de una misma fila. |
| `inset` | enum | `none` · `start` · `both` | `none` | No | `container` | `divider.inset` | Margen de la línea dentro de su contenedor: none va de borde a borde; start deja divider.inset al inicio; both, a los dos lados. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `separator` · teclado: —.

Sin propiedades en esta parte.

### events · qué avisa

Sin propiedades en esta parte.

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

Ninguna.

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

## Estados

No tiene estados: no se pulsa, no se enfoca y no cambia mientras está en pantalla. `state` e `interactions` van vacíos.

| Estado | Qué pasa |
|---|---|
| Reposo | El único. La línea toma el color de su variante en Coppel Light o en Coppel Dark, según el tema. |

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `divider.subtle.border.default` | color | `border.subtle` | #C9C9C9 | #4A4A4A | Color de la línea. |
| `divider.strong.border.default` | color | `border.default` | #8C8C8C | #8C8C8C | Color de la línea. |
| `divider.border-width` | dimension | `border-width.1` | 1px | 1px | Grosor de la línea, el mismo en las dos variantes y en las dos orientaciones. |
| `divider.inset` | dimension | `spacing.16` | 16px | 16px | Margen que deja config.inset al inicio, o a los dos lados, de la línea. |

## Contenido

El contrato no fija límites de texto.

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

### En Android

- **Nivel WCAG:** AA · **Rol:** sin rol nativo.

**TalkBack**

- TalkBack no lo anuncia: `MaterialDivider`, `HorizontalDivider` y `VerticalDivider` no tienen semántica, y la `View` vertical va con `importantForAccessibility="no"`. Es lo que ya documentaba producción.
- La separación la anuncian los encabezados de cada sección (`accessibilityHeading` o `semantics { heading() }`), no el divisor.
- La línea es decorativa a efectos de WCAG 1.4.11, porque nunca es la única señal de la separación. Su contraste, medido, está en la guía.

## Reglas: siempre y nunca

### Siempre

- subtle para separar elementos de un mismo grupo, como las filas de una lista o los bloques de una tarjeta.
- strong para separar secciones distintas, y siempre que el divisor vaya sobre el fondo de la página.
- inset start cuando el contenido de las filas empieza con un margen, como un icono o un avatar: la línea se alinea con el texto.
- Junto a otra señal de la separación: un título, un espacio o el cambio de contenido.

### Nunca

- Como única señal de que dos bloques son distintos: la línea apoya la estructura, no la crea.
- Con un título o un texto dentro: el título de la sección es un Heading o un Text, debajo del divisor.
- Para enmarcar un bloque por sus cuatro lados: eso es el borde de una tarjeta.
- Entre dos bloques que ya separa un espacio amplio o un cambio de fondo: sobra.
- subtle sobre surface.background.primary: la línea y el fondo son del mismo gris y no se ve.
- Pegado a un elemento con borde propio (un campo, una tarjeta, un Tag): la línea se suma a su borde.
- Entre un título y los controles que titula: son el mismo grupo y los separa el espacio.

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML | beta | 0.1.0 | 14/11/2026 | MaterialDivider de Material Components, y una View para la vertical |
| Jetpack Compose | beta | 0.1.0 | 14/11/2026 | HorizontalDivider y VerticalDivider de Material 3, envueltos en DsDivider |

#### Cómo se llama cada parte del contrato

| Contrato | XML | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` | `Modifier.testTag` |
| `config.variant` | `app:dividerColor`, con `@color/divider_<variante>_border_default` | Parámetro `variant` de `DsDivider`, que pasa su `color` |
| `config.orientation` | `MaterialDivider` en horizontal; en vertical, una `View` de ancho `divider.border-width` (por confirmar: `MaterialDivider` solo es horizontal) | `HorizontalDivider` o `VerticalDivider` |
| `config.inset` | `app:dividerInsetStart` y `app:dividerInsetEnd` con `@dimen/divider_inset`; en vertical, márgenes arriba y abajo | `Modifier.padding` al inicio y al final en horizontal, o arriba y abajo en vertical, con `DsTokens.DividerInset` |

#### Reglas de la plataforma

- El color, el grosor y el margen salen de los tokens `divider.*` (`divider.border-width` en `app:dividerThickness` o en `thickness`); nunca un color suelto en el componente.
- En horizontal ocupa el ancho de su contenedor (`match_parent` o `fillMaxWidth`); en vertical, el alto de la fila (`fillMaxHeight` dentro de una `Row` con `IntrinsicSize.Min`).
- `dividerInsetStart` y `padding(start)` siguen la dirección del idioma: en uno que se lee de derecha a izquierda, `start` queda a la derecha.
- No lleva margen exterior: lo pone el contenedor.

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`divider.subtle.border.default` → `@color/divider_subtle_border_default`). Cada ficha enseña solo los de su tecnología.

#### XML · Uso

```xml
<com.google.android.material.divider.MaterialDivider
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:tag="buybox-credit-divider"
    app:dividerColor="@color/divider_subtle_border_default"
    app:dividerThickness="@dimen/divider_border_width"
    app:dividerInsetStart="@dimen/divider_inset" />
```

#### Jetpack Compose · Uso

```kotlin
Column(verticalArrangement = Arrangement.spacedBy(DsTokens.Spacing16)) {
    Precio()
    DsDivider()
    CompraACredito()
    DsDivider(variant = DividerVariant.Strong)
    Beneficios()
}
```

#### Jetpack Compose · Componente

```kotlin
@Composable
fun DsDivider(
    modifier: Modifier = Modifier,
    variant: DividerVariant = DividerVariant.Subtle,
    orientation: DividerOrientation = DividerOrientation.Horizontal,
    inset: DividerInset = DividerInset.None,
) {
    val inicio = if (inset == DividerInset.None) 0.dp else DsTokens.DividerInset
    val fin = if (inset == DividerInset.Both) DsTokens.DividerInset else 0.dp
    when (orientation) {
        DividerOrientation.Horizontal -> HorizontalDivider(
            modifier = modifier.fillMaxWidth().padding(start = inicio, end = fin),
            thickness = DsTokens.DividerBorderWidth,
            color = variant.color,
        )
        DividerOrientation.Vertical -> VerticalDivider(
            modifier = modifier.fillMaxHeight().padding(top = inicio, bottom = fin),
            thickness = DsTokens.DividerBorderWidth,
            color = variant.color,
        )
    }
}
```

## Traducción a Figma

Component set `Divider`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `variant` | variante | `subtle` · `strong` | `config.variant` |
| `orientation` | variante | `horizontal` · `vertical` | `config.orientation` |
| `inset` | variante | `none` · `start` · `both` | `config.inset` |

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `divider`: 4 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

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

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |

## Contrato completo · JSON

Contenido íntegro de `componentes/divider/divider.contrato.json`, con SHA-1 `5e6a59818e0578669488099a0cff224afc0468f8`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "divider",
  "name": "Divider",
  "version": "0.2.3",
  "category": "containers",
  "description": "Separa con una línea dos bloques de contenido o dos grupos de una misma pantalla.",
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
      "description": "El espacio que ocupa el divisor a lo largo de su contenedor. Con config.inset deja un margen al inicio o a los dos lados."
    },
    {
      "name": "line",
      "kind": "indicator",
      "required": true,
      "description": "El trazo, con el color de la variante y el grosor divider.border-width."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, buybox-credit-divider)."
  },
  "data": [],
  "bindings": [],
  "config": [
    {
      "name": "variant",
      "type": "enum",
      "values": [
        "subtle",
        "strong"
      ],
      "default": "subtle",
      "description": "Énfasis de la línea: subtle separa elementos de un mismo grupo; strong, secciones distintas.",
      "tokens": [
        "divider.subtle.*",
        "divider.strong.*"
      ],
      "tokenGroups": {
        "subtle": "divider.subtle",
        "strong": "divider.strong"
      },
      "part": "line"
    },
    {
      "name": "orientation",
      "type": "enum",
      "values": [
        "horizontal",
        "vertical"
      ],
      "default": "horizontal",
      "description": "Dirección de la línea: horizontal separa bloques apilados; vertical, elementos de una misma fila.",
      "part": "container"
    },
    {
      "name": "inset",
      "type": "enum",
      "values": [
        "none",
        "start",
        "both"
      ],
      "default": "none",
      "description": "Margen de la línea dentro de su contenedor: none va de borde a borde; start deja divider.inset al inicio; both, a los dos lados.",
      "tokens": [
        "divider.inset"
      ],
      "part": "container"
    }
  ],
  "state": [],
  "interactions": {},
  "accessibility": {
    "role": "separator",
    "keyboard": [],
    "properties": []
  },
  "events": [],
  "constraints": [],
  "rules": {
    "always": [
      "subtle para separar elementos de un mismo grupo, como las filas de una lista o los bloques de una tarjeta.",
      "strong para separar secciones distintas, y siempre que el divisor vaya sobre el fondo de la página.",
      "inset start cuando el contenido de las filas empieza con un margen, como un icono o un avatar: la línea se alinea con el texto.",
      "Junto a otra señal de la separación: un título, un espacio o el cambio de contenido."
    ],
    "never": [
      "Como única señal de que dos bloques son distintos: la línea apoya la estructura, no la crea.",
      "Con un título o un texto dentro: el título de la sección es un Heading o un Text, debajo del divisor.",
      "Para enmarcar un bloque por sus cuatro lados: eso es el borde de una tarjeta.",
      "Entre dos bloques que ya separa un espacio amplio o un cambio de fondo: sobra.",
      "subtle sobre surface.background.primary: la línea y el fondo son del mismo gris y no se ve.",
      "Pegado a un elemento con borde propio (un campo, una tarjeta, un Tag): la línea se suma a su borde.",
      "Entre un título y los controles que titula: son el mismo grupo y los separa el espacio."
    ]
  }
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/divider/divider.contrato.json` | `5e6a59818e0578669488099a0cff224afc0468f8` |
| `componentes/divider/divider.guia.md` | `967b37fee65497c01177e51b41c4407e8a6b0be1` |
| `componentes/divider/divider.android.md` | `f4f113c3f424588fcd7066d060ace06e4f3e58eb` |
| `tokens/componentes/divider.tokens.json` | `8c8ae69c16ce091cf3ab8c5aa3399c9631a58ed5` |
