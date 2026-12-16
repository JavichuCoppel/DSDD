# CounterBadge · Android

**Versión del contrato:** 0.3.1 · **Categoría:** status · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** XML (Views), Jetpack Compose

## Propósito y alcance

Avisa de cuántos elementos o novedades hay en lo que acompaña, como el carrito, los avisos o las opiniones de una pestaña: con un número o un punto anclado a su icono, o con la cifra en línea detrás de su etiqueta.

> **Borrador.** Propuesta de /dsdd sobre los «Badges» de Android e iOS de producción (`Size=Large` y `Size=Small`), que se toman como inventario de casos. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El CounterBadge avisa de cuántos elementos o novedades hay en lo que acompaña: los productos del carrito, los avisos sin leer, las opiniones de una pestaña. Anclado (`config.placement` `anchored`, por defecto), es un número, o un punto, del color de aviso, en la esquina de un icono. En línea (`inline`), es la cifra en una píldora neutra detrás de la etiqueta que nombra lo que cuenta, como en el Tab: «Opiniones 128». No se pulsa: se pulsa el icono, el IconButton o la pestaña que lo lleva.

```ejemplo
number: 3
```

Si dice un estado o un atributo («Nuevo», «Oferta»), es un Badge: el Badge es una etiqueta con texto, y el CounterBadge es solo una cifra, sobre un icono o detrás de una etiqueta. Material 3 y Spectrum los separan igual. Si avisa de algo que pide una acción, es un Alert.

Esta spec se genera desde `componentes/counter-badge/counter-badge.contrato.json`, `componentes/counter-badge/counter-badge.guia.md`, `componentes/counter-badge/counter-badge.android.md`, `tokens/componentes/counter-badge.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- **Carrito**, en la cabecera del sitio y en la barra superior de las apps: cuántos productos lleva.
- **Avisos** sin leer, sobre el icono de la campana.
- **Destinos del BottomNav** de las apps, con el punto cuando hay novedades en una sección y la cifra no ayuda a decidir.
- **Pestañas** del Tabs, en línea: cuántas opiniones tiene un producto o cuántos pedidos hay en curso («Opiniones 128»).

Un CounterBadge por icono o por etiqueta. Si hay varios en la misma barra, cada uno cuenta lo suyo, y el orden de lectura es el de los iconos.

### Cuándo usarlo

```ejemplo
number: 3
number: 150
dot: Hay avisos nuevos
```

- Para contar lo que hay dentro de algo que se abre: los productos del carrito, los avisos sin leer, los pedidos con novedades.
- Anclado al icono de lo que cuenta o, en línea, detrás de la etiqueta que lo nombra (config.placement inline), como en una pestaña; nunca suelto en la pantalla.
- Con accessibility.label, que dice qué cuenta y con su plural: se lee junto al nombre del ancla.
- El punto cuando la cifra no ayuda a decidir o no cabe, como en un destino del BottomNav.
- Cuando cuenta novedades, quien lo usa pone `data.count` a 0 en cuanto la persona ve lo que contaba; lo que cuenta lo que hay, como el carrito, no se vacía al visitarlo.

### Cuándo no usarlo

- Para un estado o un atributo, como «Nuevo» u «Oferta»: eso es un Badge.
- Con un 0: si no hay nada que contar, no se enseña.
- Con texto, aunque sea corto: solo una cifra o un punto.
- Como la única forma de saber qué hay dentro: lo que cuenta se puede consultar al abrir el ancla.
- Para anunciar un cambio en el momento: eso lo hace la acción que lo provoca, como un Toast al añadir al carrito.
- Más de uno sobre el mismo icono.
- En línea junto a la categoría de un filtro: las selecciones van en el texto, entre paréntesis («Color (2)»), como «Filtros aplicados (8)» del Tag.
- En línea con el punto: detrás de una etiqueta va siempre la cifra.

## Anatomía

```ejemplo
number: 3
```

1. **Ancla** (`anchor`): el icono o el IconButton que lleva el CounterBadge, o, en línea, la etiqueta a la que sigue; lo pone quien lo usa. Tiene el nombre accesible y, si se pulsa, el área táctil.
2. **Indicador** (`indicator`): la píldora del número o el punto, en `counter-badge.<variante>.bg`, con `counter-badge.radius`. El número mide `counter-badge.number.height` de alto y al menos `counter-badge.number.min-width` de ancho, con `counter-badge.number.padding-horizontal` a los lados; el punto, `counter-badge.dot.size` de lado. Anclado, se coloca sobre la esquina superior final del icono del ancla, no de su área táctil: su borde inicial queda `counter-badge.<variante>.offset-x` hacia dentro del borde final del icono, y sobresale `counter-badge.<variante>.offset-y` por arriba. Ese borde no se mueve: con dos cifras o con «99+» la píldora crece hacia fuera y tapa del icono lo mismo que con una. En línea, va detrás de la etiqueta, centrado en su alto, con la separación que fija el componente que lo lleva (`tab.gap` en el Tab), en `counter-badge.inline.bg` y con la cifra en `counter-badge.inline.text`; los `offset-*` no se usan.
3. **Número** (`number`): `data.count`, en `counter-badge.number.text`, centrado y en una línea, con `counter-badge.font-size` y `counter-badge.font-weight`. Por encima de `config.max`, el máximo seguido de «+».

En un idioma que se lee de derecha a izquierda, la esquina final es la izquierda. El tamaño no se cambia a mano: la píldora solo crece a lo ancho con la cifra, y el punto mide siempre lo mismo.

**Otros tokens del componente.** Tipografía: `counter-badge.font-family`, `counter-badge.line-height`. Qué pinta cada uno lo dice su descripción en `counter-badge.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `anchor` | slot | Siempre | No | Lo que el CounterBadge acompaña, que pone quien lo usa: un icono o un IconButton, o, con config.placement inline, la etiqueta a la que sigue (la de un Tab). Lleva el nombre accesible y, si se pulsa, el área táctil: el CounterBadge no cambia ninguna de las dos. En línea, el ancla es la etiqueta que lo precede y en el código va fuera del CounterBadge, que solo pinta la píldora. |
| `indicator` | indicator | Con `data.count` | No | La píldora o el punto. Anclado (config.placement anchored), del color de aviso y sobre la esquina superior final del icono del ancla. En línea (inline), neutro, detrás de la etiqueta y centrado en su alto. Solo aparece con data.count mayor que 0. |
| `number` | text | Con `data.count` | No | La cifra, centrada en el indicador y en una línea. Solo en config.variant number: el punto no la escribe. Por encima de config.max, el máximo seguido de «+». |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, header-cart-count).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `count` | number | — | — | Sí | `number` | — | Cuántos elementos o novedades hay, un entero. Con 0 no se enseña nada: ni el número ni el punto. |

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `variant` | enum | `number` · `dot` | `number` | No | `indicator` | `counter-badge.number.*` · `counter-badge.dot.*` | Cómo se enseña: number escribe la cifra; dot solo dice que hay novedades, cuando la cifra no importa o no cabe, como en un destino del BottomNav. En línea (config.placement inline), siempre number. |
| `placement` | enum | `anchored` · `inline` | `anchored` | No | `indicator` | `counter-badge.inline.*` | Dónde va. anchored, por defecto: sobre la esquina del icono del ancla, del color de aviso. inline: en la línea del texto, detrás de la etiqueta que nombra lo que cuenta («Opiniones 128»), en la píldora neutra counter-badge.inline.\*; solo con config.variant number, y sin los offset-x ni offset-y, que son del icono. |
| `max` | number | — | `99` | No | `number` | — | La cifra más alta que se escribe. Por encima, el indicador dice el máximo seguido de «+» («99+»), para que no crezca sin límite. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `text` · teclado: —.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | Sí | — | — | Lo que cuenta, con la cifra y en singular o plural («3 productos», «1 aviso nuevo», «más de 99 productos»). El componente lo añade al nombre del ancla («Carrito, 3 productos»), y el número que se ve no se anuncia aparte. |

### events · qué avisa

Sin propiedades en esta parte.

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.variant` = `number` | que esté `accessibility.label` | error | Un CounterBadge necesita accessibility.label: sin él, el lector de pantalla no sabe qué cuenta la cifra. |
| `config.variant` = `dot` | que esté `accessibility.label` | error | El punto no tiene texto: accessibility.label dice qué novedades hay («Hay avisos nuevos»). |

## Variantes y jerarquías

```ejemplo
number: 3
dot: Hay avisos nuevos
```

Las variantes (`config.variant`) dicen cuánto se cuenta, no cuánto importa: las dos tienen el mismo color. La colocación (`config.placement`) dice dónde va y, con ello, qué cuenta: anclado avisa de lo que hay dentro de un icono, en el color de aviso; en línea, la etiqueta ya nombra lo que cuenta y la cifra va en una píldora neutra (`counter-badge.inline.*`), porque contar no es avisar.

| Variante | Qué enseña | Cuándo |
|---|---|---|
| `number` | La cifra, hasta `config.max`, y por encima el máximo con «+» («99+»). | Cuando la cifra ayuda a decidir: cuántos productos lleva el carrito, cuántos avisos quedan. Por defecto. |
| `dot` | Un punto, sin cifra. | Cuando solo importa que haya novedades, o la cifra no cabe: un destino del BottomNav, un icono pequeño. Solo anclado. |

## Estados

El CounterBadge no tiene estados propios: no se pulsa ni recibe el foco. Los estados (hover, pulsado, foco, deshabilitado) son los del ancla, y el CounterBadge no cambia con ellos.

| Situación | Qué pasa |
|---|---|
| `data.count` mayor que 0 | Se enseña: la cifra en `number` o el punto en `dot`. |
| `data.count` mayor que `config.max` | `number` escribe el máximo seguido de «+»; el nombre accesible dice «más de» y el máximo. |
| `data.count` igual a 0 | No se enseña nada, y el nombre del ancla vuelve a ser el suyo. |
| En línea, en una pestaña elegida o con el cursor encima | La píldora no cambia: el fondo y la etiqueta de la pestaña cambian a su alrededor, y la cifra sigue a 4,5:1 o más sobre su píldora. |
| El ancla está deshabilitada | El CounterBadge se queda igual: la cifra sigue siendo cierta. |

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `counter-badge.number.bg.default` | color | `surface.notification.default` | #A1221A | #FF7269 | Fondo de la píldora. |
| `counter-badge.number.text.default` | color | `text.notification.default` | #FFFFFF | #1A1A1A | La cifra: 4,5:1 sobre su fondo en los dos temas. |
| `counter-badge.number.height` | dimension | `spacing.16` | 16px | 16px | Alto de la píldora. |
| `counter-badge.number.min-width` | dimension | `spacing.16` | 16px | 16px | Ancho mínimo: con una cifra, un círculo. |
| `counter-badge.number.padding-horizontal` | dimension | `spacing.4` | 4px | 4px | Relleno a izquierda y derecha, con dos cifras o más. |
| `counter-badge.number.offset-x` | dimension | `spacing.12` | 12px | 12px | Cuánto entra el borde inicial de la píldora desde el borde final del icono del ancla. |
| `counter-badge.number.offset-y` | dimension | `spacing.4` | 4px | 4px | Cuánto sobresale la píldora por encima del icono del ancla. |
| `counter-badge.dot.bg.default` | color | `surface.notification.default` | #A1221A | #FF7269 | Relleno del punto: 3:1 sobre las tres superficies en los dos temas. |
| `counter-badge.dot.size` | dimension | `spacing.8` | 8px | 8px | Lado del punto. |
| `counter-badge.dot.offset-x` | dimension | `spacing.8` | 8px | 8px | Cuánto entra el borde inicial del punto desde el borde final del icono del ancla: queda dentro de su esquina. |
| `counter-badge.dot.offset-y` | dimension | `spacing.none` | 0px | 0px | Cuánto sobresale el punto por encima del icono del ancla: nada. |
| `counter-badge.inline.bg.default` | color | `surface.background.primary` | #C9C9C9 | #2E2E2E | Fondo de la píldora en línea. |
| `counter-badge.inline.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | La cifra en línea: 4,5:1 o más sobre su fondo en los dos temas. |
| `counter-badge.radius` | dimension | `rounded.full` | 999px | 999px | Radio completo: la píldora y el punto son redondos. |
| `counter-badge.font-size` | dimension | `font-size.label.sm` | 12px | 12px | Tamaño de la cifra. |
| `counter-badge.font-family` | fontFamily | `typeface.label` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Familia de la cifra. |
| `counter-badge.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso de la cifra: 600, para que se lea pequeña y sobre rojo. |
| `counter-badge.line-height` | number | `line-height.label` | 1.3 | 1.3 | Interlineado de la cifra: una sola línea. |

## Contenido

Guía de voz: contenido/escritura.

## Accesibilidad

- El CounterBadge no se anuncia solo. `accessibility.label` se añade al nombre del ancla, que es lo que recibe el foco: «Carrito, 3 productos». El número que se ve se oculta al lector de pantalla para que no se lea dos veces ni suelto («3»).
- `accessibility.label` lo escribe quien lo usa, con la cifra y en singular o en plural («1 producto», «3 productos»): el componente no sabe qué cuenta. Por encima de `config.max`, dice «más de 99 productos», no «99 más».
- No es una región viva: no anuncia cada cambio. Cuando la cifra cambia por algo que hace la persona, como añadir al carrito, lo anuncia esa acción (un Toast); el nuevo nombre del ancla se oye la próxima vez que llega a él.
- El color no es la única señal: la cifra está escrita, y el punto siempre lleva su `accessibility.label`.
- Contraste, medido con la fórmula de WCAG 2.2: la cifra sobre su indicador da 7,61:1 en Coppel Light y 6,52:1 en Coppel Dark. En línea, la cifra (`text.body.default`) sobre su píldora (`surface.background.primary`) da 10,06:1 en Coppel Light y 10,58:1 en Coppel Dark. La píldora en línea no tiene que contrastar con lo que hay debajo: la información es la cifra, que se lee sobre ella (1.4.11 no la pide), y en Coppel Dark se funde con `surface.raised`, que tiene el mismo valor. El punto, que no tiene texto, da al menos 4,60:1 en Coppel Light y 5,08:1 en Coppel Dark frente a las tres superficies, `surface.raised`, `surface.background.subtle` y `surface.background.primary` (1.4.11 pide 3:1): se ve sobre cualquiera de ellas.
- La cifra va en peso 600, `font-weight.label`: es pequeña y va sobre rojo, y el 400 de producción pinta menos. Producción usaba Poppins y el DSDD usa su propia familia: no se ha medido la tinta de la cifra contra la del original, y queda en el informe.
- Comprobado con `validar.mjs` (la cifra sobre su indicador, anclado y en línea, en los dos temas) y con un cálculo aparte, con la misma fórmula, para el punto frente a las tres superficies de cada tema. No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

### En Android

- **Nivel WCAG:** AA · **Rol:** ninguno: forma parte del ancla

**TalkBack**

- Lee el ancla con la cifra: «Carrito, 3 productos, botón». La cifra del `Badge` no se lee aparte: en Compose, `Modifier.clearAndSetSemantics {}` en el `Badge`; en XML, `BadgeDrawable` no se anuncia solo.
- `setContentDescriptionNumberless`, `setContentDescriptionQuantityStringsResource` y `setContentDescriptionExceedsMaxBadgeNumberStringResource` de `BadgeDrawable` dan el singular, el plural y el «más de 99» en XML; en Compose, `pluralStringResource`.
- No anuncia los cambios: sin `liveRegion`.

## Reglas: siempre y nunca

### Siempre

- Para contar lo que hay dentro de algo que se abre: los productos del carrito, los avisos sin leer, los pedidos con novedades.
- Anclado al icono de lo que cuenta o, en línea, detrás de la etiqueta que lo nombra (config.placement inline), como en una pestaña; nunca suelto en la pantalla.
- Con accessibility.label, que dice qué cuenta y con su plural: se lee junto al nombre del ancla.
- El punto cuando la cifra no ayuda a decidir o no cabe, como en un destino del BottomNav.
- Cuando cuenta novedades, quien lo usa pone data.count a 0 en cuanto la persona ve lo que contaba; lo que cuenta lo que hay, como el carrito, no se vacía al visitarlo.

### Nunca

- Para un estado o un atributo, como «Nuevo» u «Oferta»: eso es un Badge.
- Con un 0: si no hay nada que contar, no se enseña.
- Con texto, aunque sea corto: solo una cifra o un punto.
- Como la única forma de saber qué hay dentro: lo que cuenta se puede consultar al abrir el ancla.
- Para anunciar un cambio en el momento: eso lo hace la acción que lo provoca, como un Toast al añadir al carrito.
- Más de uno sobre el mismo icono.
- En línea junto a la categoría de un filtro: las selecciones van en el texto, entre paréntesis («Color (2)»), como «Filtros aplicados (8)» del Tag.
- En línea con el punto: detrás de una etiqueta va siempre la cifra.

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML (Views) | beta | 0.1.0 | 15/11/2026 | BadgeDrawable de Material Components, con BadgeUtils.attachBadgeDrawable sobre la vista del icono |
| Jetpack Compose | beta | 0.1.0 | 15/11/2026 | BadgedBox y Badge de Material 3 para Compose, con los colores y medidas del DS |

#### Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` del icono anclado (por confirmar) | `Modifier.testTag` del `BadgedBox` |
| `data.count` | `BadgeDrawable.number` | Parámetro `count: Int` |
| `config.variant` | `number` con `BadgeDrawable.number`; `dot` con `clearNumber()` | Parámetro `variant: CounterBadgeVariant`; `dot` es un `Badge()` sin contenido |
| `config.placement` | `anchored`: `BadgeDrawable` sobre el icono; `inline`: un `TextView` con el fondo de píldora detrás del texto de la pestaña (por confirmar: `BadgeDrawable` no se coloca en línea) | Parámetro `placement: CounterBadgePlacement`; `inline` es un `Badge` dentro de una `Row`, detrás del `Text`, sin `BadgedBox` |
| `config.max` | `BadgeDrawable.maxNumber` (por confirmar: Material cuenta en dígitos, `maxCharacterCount`, en versiones anteriores) | Parámetro `max: Int = 99` |
| `accessibility.label` | `setContentDescriptionQuantityStringsResource` del `BadgeDrawable`, que se lee con el icono anclado | `Modifier.semantics(mergeDescendants = true) { stateDescription = … }` en el `BadgedBox`: TalkBack lo lee detrás del nombre del ancla (por confirmar frente a `contentDescription`) |

#### Solo en esta plataforma

- **Compose:** `BadgedBox(badge = { … }) { anchor }`. El ancla es el contenido; el `Badge` lleva el color, el tamaño y la cifra de los tokens `counter-badge.*`. La colocación de Material 3 se sustituye por la de los tokens `offset-x` y `offset-y` (`Modifier.offset`), por confirmar que no se suman.
- **XML:** `BadgeDrawable.create(context)` con `setBadgeGravity(BadgeDrawable.TOP_END)`, `horizontalOffset` y `verticalOffset` de los tokens, y `BadgeUtils.attachBadgeDrawable(badge, iconView)`. Los colores, con `backgroundColor` y `badgeTextColor`.
- En una `BottomNavigationView`, `getOrCreateBadge(itemId)` da el mismo `BadgeDrawable`.
- **En línea** (`inline`), los colores son `counter-badge.inline.bg.default` y `counter-badge.inline.text.default`, no los de aviso, y no hay desplazamiento: va centrado en el alto de la etiqueta.

#### Área táctil y texto

- No se pulsa: no tiene área táctil ni `clickable`. Se pulsa el ancla, con su área.
- **Texto escalable:** la cifra va en sp y crece con el tamaño de fuente del sistema, en una línea.

#### Reglas de la plataforma

- Los colores y medidas salen de los tokens `counter-badge.*`; nunca el `errorContainer` de Material ni un color suelto.
- Con `count` igual a 0, `isVisible = false` en XML y sin `Badge` en Compose.
- Por encima de `max`, la cifra es el máximo con «+»: `BadgeDrawable` lo hace solo; en Compose, `if (count > max) "$max+" else "$count"`.

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`counter-badge.number.bg.default` → `DsTokens.CounterBadgeNumberBgDefault`).

#### Jetpack Compose · Uso

```kotlin
DsCounterBadge(count = 3, accessibilityLabel = pluralStringResource(R.plurals.cart_products, 3, 3), modifier = Modifier.testTag("header-cart-count")) {
    DsIconButton(icon = DsIcons.Cart, label = "Carrito", onClick = abrirCarrito)
}
```

#### Jetpack Compose · Componente

```kotlin
@Composable
fun DsCounterBadge(
    count: Int,
    accessibilityLabel: String,
    modifier: Modifier = Modifier,
    variant: CounterBadgeVariant = CounterBadgeVariant.Number,
    max: Int = 99,
    anchor: @Composable () -> Unit,
) {
    if (count <= 0) { anchor(); return }
    BadgedBox(
        modifier = modifier.semantics(mergeDescendants = true) { stateDescription = accessibilityLabel },
        badge = {
            Badge(
                modifier = Modifier.clearAndSetSemantics {},
                containerColor = DsTokens.CounterBadgeNumberBgDefault,
                contentColor = DsTokens.CounterBadgeNumberTextDefault,
            ) { if (variant == CounterBadgeVariant.Number) Text(if (count > max) "$max+" else "$count", style = DsTypography.CounterBadge) }
        },
    ) { anchor() }
}
```

#### XML · Uso

```kotlin
val badge = BadgeDrawable.create(context).apply {
    number = 3
    maxNumber = 99
    badgeGravity = BadgeDrawable.TOP_END
    backgroundColor = ContextCompat.getColor(context, R.color.counter_badge_number_bg_default)
    badgeTextColor = ContextCompat.getColor(context, R.color.counter_badge_number_text_default)
    setContentDescriptionQuantityStringsResource(R.plurals.cart_products)
}
BadgeUtils.attachBadgeDrawable(badge, cartIconView)
```

Por confirmar con desarrollo: si `stateDescription` o `contentDescription` es mejor en Compose para que TalkBack diga «Carrito, 3 productos» con el nombre del botón delante.

## Traducción a Figma

Component set `CounterBadge`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `variant` | variante | `number` · `dot` | `config.variant` |
| `placement` | variante | `anchored` · `inline` | `config.placement` |
| `count` | texto | — | `data.count` |

**Sin propiedad propia en Figma:**

- `config.max`: es un dato de configuración, no cambia el máster

**No se deduce del contrato** (lo dice el máster):

- la ranura `anchor`: propiedad de slot `anchor` o hueco fijo del máster

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `counter-badge`: 18 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 15/11/2026 · Sale de los «Badges» de Android (`lKgQE5dHV18Lx2OxLNlsLj`, página `134:1025`) e iOS (`9AaXtpV3ZGiPcpzCp1IGCu`, página `256:879`) de producción, con dos tamaños (`Size=Large`, el número, y `Size=Small`, el punto) y su documentación de iOS. Se toman como inventario de casos y no como referencia de calidad: se pidió construir la mejor versión con los tokens actuales.
- 15/11/2026 · Es un componente aparte del Badge (decisión del responsable del DSDD): el Badge es una etiqueta que no va sobre nada y este va siempre sobre un icono. Material 3 llama Badge a este y Spectrum lo separa como contador; en el DSDD, Badge ya es la etiqueta, y este se llama CounterBadge en las tres plataformas.
- 15/11/2026 · El ancla es parte del componente (`anchor`, de tipo slot), como en `BadgedBox` de Compose: así la colocación sobre el icono la decide el sistema y no cada pantalla.
- 15/11/2026 · Dos variantes, `number` y `dot`, en lugar de los tamaños `Large` y `Small` de producción: no son dos tamaños del mismo dibujo, sino dos formas de contar. El punto mide `counter-badge.dot.size`, más que el de producción, para que se distinga sobre el trazo del icono.
- 15/11/2026 · El máximo, `config.max`, es 99 por defecto, el de Material 3: por encima, «99+». Un carrito o una bandeja con más de 99 no necesita la cifra exacta en el icono, y tres cifras ya ensanchan la píldora sobre el icono vecino. Producción no lo fijaba.
- 15/11/2026 · Con 0 no se enseña nada, ni en `number` ni en `dot`, como en Material 3 y en las apps de sistema: un «0» sobre el carrito es ruido. No hay propiedad para enseñarlo.
- 15/11/2026 · La posición sale de los tokens `offset-x` y `offset-y` de cada variante, medidos desde la esquina superior final del icono: el punto queda dentro de esa esquina, y el número entra en el icono hasta la mitad y sobresale por arriba, para que tapen lo menos posible el trazo y no se salgan del área táctil del ancla.
- 15/11/2026 · El color de aviso es un semántico nuevo, `surface.notification.default` con `text.notification.default`, para no depender de la promoción: un contador no es una promoción. No se usa `surface.promotion.default`, que en oscuro dejaría el punto en 2,78:1 sobre `surface.raised`, ni `surface.states.error.strong`, con el blanco encima a 3,09:1.
- 16/11/2026 · **`red.700` en Coppel Light, no `red.600`** (decisión del responsable del sistema de diseño, regla 2): un aviso tiene que verse sobre cualquier superficie, y prohibir una superficie en las reglas es algo que nadie recuerda al montar una pantalla. Con `red.600` el punto se quedaba en 2,95:1 sobre `surface.background.primary`; con `red.700` da 7,61:1, 5,93:1 y 4,60:1 sobre `surface.raised`, `surface.background.subtle` y `surface.background.primary`, y la cifra blanca, 7,61:1. En Coppel Dark, `red.400` con la cifra en `grey.900`: 6,52:1 la cifra y 5,08:1, 6,52:1 y 5,08:1 el punto. Es más oscuro que el rojo de producción (#C8180D) y que el de la promoción del Badge (`red.600`), y por eso se distinguen: uno avisa y el otro vende.
- 15/11/2026 · Sin aro del color de la superficie alrededor del indicador, como en Material 3: la superficie bajo el icono cambia (cabecera, barra, tarjeta) y un aro de otro color se vería como un borde.
- 15/11/2026 · La cifra va en `font-weight.label` (600) y `font-size.label.sm`, el tamaño de producción con más peso.
- 15/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 18/11/2026 · **Las novedades se vacían al verlas; lo que cuenta lo que hay, no** (CDS-T46; contrastado con Material 3 y Apple HIG). Cuándo pasa `data.count` a 0 lo decide el producto, no el componente: los avisos, al abrirlos; el carrito, solo cuando cambia lo que lleva.
- ~~18/11/2026 · **Junto a un texto no va un CounterBadge** (CDS-T46; contrastado con Material 3 y Atlassian). Su rojo de aviso, junto a una categoría de filtros, diría «aviso» donde solo hay selecciones: la cifra va en el texto, entre paréntesis, como en el Tag.~~ Sustituida el 20/11/2026 por la siguiente: sigue en pie para los filtros, y deja de valer para una etiqueta que nombra una vista.
- 20/11/2026 · **El CounterBadge puede ir en línea, detrás de una etiqueta** (`config.placement` `inline`; decisión del responsable del DSDD para el Tabs, CDS-T54, que cierra el «CounterBadge sin ancla» pendiente desde el 16/11/2026, CDS-T32), como hacen Material 3 en sus pestañas y Spectrum. El argumento del 18/11 era el color: el rojo de aviso junto a un texto dice «aviso» donde no lo hay. Se resuelve con el color, no prohibiendo el sitio: en línea la píldora es neutra (`counter-badge.inline.*`, `surface.background.primary` con la cifra en `text.body.default`), porque la etiqueta ya nombra lo que se cuenta («Opiniones 128») y contar lo que hay no es avisar. Anclado sigue siendo del color de aviso. En línea solo hay cifra, sin punto, y no usa los `offset-*`: no hay icono del que medirlos. Los filtros siguen con la cifra entre paréntesis, como el Tag: allí la cifra son selecciones de la persona, no un recuento de la vista.
- 15/12/2026 · **La píldora crece hacia fuera, también en Figma, en el site y en React** (CDS-T76). La posición ya era esta desde el 15/11/2026, pero
  no se cumplía: en Figma crecía hacia el inicio y en React se centraba en la esquina del botón. Sobre un icono de 24 tapaba el 25 % con una cifra,
  el 40 % con dos y el 50 % con «99+»; ahora, el 25 % con cualquiera. En la última acción del TopBar, «99+» llega justo al borde de la pantalla:
  su icono queda a 16 de él, y la píldora sobresale 16 del icono. El gris es solo de la colocación en línea: cuenta, no avisa.

## Preguntas abiertas

- En el carrito, ¿la cifra cuenta productos distintos o unidades? Con dos pantallas iguales, «2» y «3» dicen cosas distintas, y es una regla del carrito, no del componente.
- ¿Qué avisos de Coppel llevan punto en lugar de número? Producción documenta los dos tamaños, pero no dice dónde se usa cada uno.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta desde el Badge de Android de producción (`Size=Large` y `Size=Small`), con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 20/11/2026 | Beta | En línea detrás de una etiqueta (`config.placement` `inline`, parámetro `placement`), con la píldora neutra `counter-badge.inline.*`, para el Tab (CDS-T54) |

## Contrato completo · JSON

Contenido íntegro de `componentes/counter-badge/counter-badge.contrato.json`, con SHA-1 `ea10aba6e82fba01d3e010cf5bbff04f035d4ec1`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "counter-badge",
  "name": "CounterBadge",
  "version": "0.3.1",
  "category": "status",
  "description": "Avisa de cuántos elementos o novedades hay en lo que acompaña, como el carrito, los avisos o las opiniones de una pestaña: con un número o un punto anclado a su icono, o con la cifra en línea detrás de su etiqueta.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "beta"
  },
  "anatomy": [
    {
      "name": "anchor",
      "kind": "slot",
      "required": true,
      "description": "Lo que el CounterBadge acompaña, que pone quien lo usa: un icono o un IconButton, o, con config.placement inline, la etiqueta a la que sigue (la de un Tab). Lleva el nombre accesible y, si se pulsa, el área táctil: el CounterBadge no cambia ninguna de las dos. En línea, el ancla es la etiqueta que lo precede y en el código va fuera del CounterBadge, que solo pinta la píldora."
    },
    {
      "name": "indicator",
      "kind": "indicator",
      "presentWhen": "data.count",
      "description": "La píldora o el punto. Anclado (config.placement anchored), del color de aviso y sobre la esquina superior final del icono del ancla. En línea (inline), neutro, detrás de la etiqueta y centrado en su alto. Solo aparece con data.count mayor que 0."
    },
    {
      "name": "number",
      "kind": "text",
      "presentWhen": "data.count",
      "description": "La cifra, centrada en el indicador y en una línea. Solo en config.variant number: el punto no la escribe. Por encima de config.max, el máximo seguido de «+»."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, header-cart-count)."
  },
  "data": [
    {
      "name": "count",
      "type": "number",
      "required": true,
      "part": "number",
      "description": "Cuántos elementos o novedades hay, un entero. Con 0 no se enseña nada: ni el número ni el punto."
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "variant",
      "type": "enum",
      "values": [
        "number",
        "dot"
      ],
      "default": "number",
      "part": "indicator",
      "tokens": [
        "counter-badge.number.*",
        "counter-badge.dot.*"
      ],
      "tokenGroups": {
        "number": "counter-badge.number",
        "dot": "counter-badge.dot"
      },
      "description": "Cómo se enseña: number escribe la cifra; dot solo dice que hay novedades, cuando la cifra no importa o no cabe, como en un destino del BottomNav. En línea (config.placement inline), siempre number."
    },
    {
      "name": "placement",
      "type": "enum",
      "values": [
        "anchored",
        "inline"
      ],
      "default": "anchored",
      "part": "indicator",
      "tokens": [
        "counter-badge.inline.*"
      ],
      "description": "Dónde va. anchored, por defecto: sobre la esquina del icono del ancla, del color de aviso. inline: en la línea del texto, detrás de la etiqueta que nombra lo que cuenta («Opiniones 128»), en la píldora neutra counter-badge.inline.*; solo con config.variant number, y sin los offset-x ni offset-y, que son del icono."
    },
    {
      "name": "max",
      "type": "number",
      "default": 99,
      "part": "number",
      "description": "La cifra más alta que se escribe. Por encima, el indicador dice el máximo seguido de «+» («99+»), para que no crezca sin límite."
    }
  ],
  "state": [],
  "interactions": {},
  "accessibility": {
    "role": "text",
    "keyboard": [],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "required": true,
        "description": "Lo que cuenta, con la cifra y en singular o plural («3 productos», «1 aviso nuevo», «más de 99 productos»). El componente lo añade al nombre del ancla («Carrito, 3 productos»), y el número que se ve no se anuncia aparte."
      }
    ]
  },
  "events": [],
  "constraints": [
    {
      "when": {
        "config.variant": "number"
      },
      "require": {
        "present": "accessibility.label"
      },
      "severity": "error",
      "message": "Un CounterBadge necesita accessibility.label: sin él, el lector de pantalla no sabe qué cuenta la cifra."
    },
    {
      "when": {
        "config.variant": "dot"
      },
      "require": {
        "present": "accessibility.label"
      },
      "severity": "error",
      "message": "El punto no tiene texto: accessibility.label dice qué novedades hay («Hay avisos nuevos»)."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para contar lo que hay dentro de algo que se abre: los productos del carrito, los avisos sin leer, los pedidos con novedades.",
      "Anclado al icono de lo que cuenta o, en línea, detrás de la etiqueta que lo nombra (config.placement inline), como en una pestaña; nunca suelto en la pantalla.",
      "Con accessibility.label, que dice qué cuenta y con su plural: se lee junto al nombre del ancla.",
      "El punto cuando la cifra no ayuda a decidir o no cabe, como en un destino del BottomNav.",
      "Cuando cuenta novedades, quien lo usa pone data.count a 0 en cuanto la persona ve lo que contaba; lo que cuenta lo que hay, como el carrito, no se vacía al visitarlo."
    ],
    "never": [
      "Para un estado o un atributo, como «Nuevo» u «Oferta»: eso es un Badge.",
      "Con un 0: si no hay nada que contar, no se enseña.",
      "Con texto, aunque sea corto: solo una cifra o un punto.",
      "Como la única forma de saber qué hay dentro: lo que cuenta se puede consultar al abrir el ancla.",
      "Para anunciar un cambio en el momento: eso lo hace la acción que lo provoca, como un Toast al añadir al carrito.",
      "Más de uno sobre el mismo icono.",
      "En línea junto a la categoría de un filtro: las selecciones van en el texto, entre paréntesis («Color (2)»), como «Filtros aplicados (8)» del Tag.",
      "En línea con el punto: detrás de una etiqueta va siempre la cifra."
    ]
  },
  "openQuestions": [
    "En el carrito, ¿la cifra cuenta productos distintos o unidades? Con dos pantallas iguales, «2» y «3» dicen cosas distintas, y es una regla del carrito, no del componente.",
    "¿Qué avisos de Coppel llevan punto en lugar de número? Producción documenta los dos tamaños, pero no dice dónde se usa cada uno."
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/counter-badge/counter-badge.contrato.json` | `ea10aba6e82fba01d3e010cf5bbff04f035d4ec1` |
| `componentes/counter-badge/counter-badge.guia.md` | `0c026f1039f56bb1548055081c0de9d20802b85b` |
| `componentes/counter-badge/counter-badge.android.md` | `23ad1b33ce69bb1ac664024980063e0662b13a34` |
| `tokens/componentes/counter-badge.tokens.json` | `e0f049499156979e6e43ea6fa5c5c6ae65dd65c9` |
