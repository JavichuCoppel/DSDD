# Spinner · Android

**Versión del contrato:** 0.4.0 · **Categoría:** status · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** Jetpack Compose, XML

## Propósito y alcance

Indica que algo se está cargando y no se sabe cuánto va a tardar, con un icono que gira y una etiqueta que dice qué se carga.

> **Borrador.** Propuesta de /dsdd sobre el Spinner de producción de Web (v1.0.0) y el Loader de Android e iOS, tomados como inventario de casos. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Spinner dice que algo se está cargando y que no se sabe cuánto va a tardar: un icono que gira y, debajo, una etiqueta que dice qué se carga. Ocupa el sitio donde va a aparecer el contenido, para que la persona sepa dónde mirar y que la pantalla no se ha quedado colgada.

```ejemplo
labeled: Buscando resultados
```

Si se sabe cuánto falta (un porcentaje, un paso de tres), es una barra de progreso. Si lo que espera es un botón, es el estado de carga del Button. Si se conoce la forma de lo que llega (una lista de tarjetas), un esqueleto de carga enseña esa forma.

Esta spec se genera desde `componentes/spinner/spinner.contrato.json`, `componentes/spinner/spinner.guia.md`, `componentes/spinner/spinner.android.md`, `tokens/componentes/spinner.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- **Resultados de una búsqueda o de un filtro:** «Buscando resultados», donde va a aparecer la lista.
- **Un bloque que se carga aparte** del resto de la pantalla: el detalle de un pedido, los domicilios guardados.
- **Una acción que cambia de pantalla** y tarda unos segundos, como guardar un domicilio antes de seguir con la compra.
- **Dentro de una fila o junto a un texto,** en `sm` y con la etiqueta oculta si la fila ya dice qué se carga.

### Cuándo usarlo

```ejemplo
labeled lg: Cargando tus pedidos
```

- Para una espera de duración desconocida que pasa de un segundo, en el sitio donde va a aparecer lo que se carga.
- Una etiqueta que dice qué se carga («Buscando resultados»), aunque se oculte con `labelHidden`.
- `lg` para una sección o una pantalla entera; `md` para un bloque; `sm` junto a un texto o dentro de una fila.
- Al terminar, el Spinner desaparece y la pantalla dice el resultado («12 resultados») o mueve el foco a lo cargado.

### Cuándo no usarlo

```ejemplo
unlabeled sm: Cargando
```

- Para una espera que se puede medir: eso es una barra de progreso.
- Dentro de un botón: el Button tiene su propio estado de carga.
- Más de uno a la vez en la misma zona: una espera, un indicador.
- Como adorno o como logotipo: si no se carga nada, no se enseña.
- `brand` en `sm`, junto a un texto o dentro de una fila: los puntos no se distinguen; ahí va `default`.
- `brand` con `labelHidden`: el amarillo da 1,51:1 sobre una superficie clara, y lo que dice que algo se carga tiene que ser la etiqueta.

## Anatomía

```ejemplo
labeled lg: Buscando resultados
```

1. **Contenedor** (`container`): el indicador con la etiqueta debajo, centrados y separados `spinner.size.<tamaño>.gap`.
2. **Indicador** (`loading-indicator`): el icono `loader` de la librería, el mismo del estado de carga del Button, en `spinner.icon.default` y del lado `spinner.size.<tamaño>.box`. Da una vuelta en `spinner.rotation-duration`, a velocidad constante (`spinner.rotation-easing`).
3. **Etiqueta** (`label`): `data.label`, en `spinner.text.default`, `spinner.font-weight` y `spinner.size.<tamaño>.font-size`. Con `config.labelHidden` no se ve, pero se anuncia.

**Otros tokens del componente.** Tipografía: `spinner.font-family`, `spinner.line-height`. Qué pinta cada uno lo dice su descripción en `spinner.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | El indicador con su etiqueta debajo, centrados. Se coloca donde va a aparecer lo que se carga. |
| `loading-indicator` | icon | Siempre | No | El indicador de la espera. Con appearance default, el icono loader de la librería, que gira sin parar; con brand, cuatro puntos que avanzan en ola. Con «reducir movimiento», los dos se quedan quietos. |
| `label` | text | Siempre | No | Qué se está cargando, debajo del indicador. Con config.labelHidden no se ve, pero se sigue anunciando; con «reducir movimiento», se ve siempre. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, search-results-loading).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | Sí | `label` | — | Qué se está cargando, en gerundio y sin punto final («Buscando resultados», «Cargando tus pedidos»). Es lo que se anuncia al aparecer, aunque no se vea. |

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `loading-indicator` | `spinner.size.*` | Tamaño del indicador y de la etiqueta, de los tokens spinner.size.\*: sm junto a un texto o dentro de una fila, md para un bloque de la pantalla y lg para una sección o una pantalla entera. No depende de la plataforma. |
| `appearance` | enum | `default` · `brand` · `brand-navy` | `default` | No | `loading-indicator` | `spinner.brand.*` · `spinner.brand-navy.*` | Cómo es el indicador. default, el icono loader que gira: para cualquier espera. brand, los cuatro puntos de Coppel en ola, en el amarillo del símbolo, siempre con la etiqueta a la vista; brand-navy, los mismos puntos en azul marino. Los dos de marca, solo para la espera de una pantalla o una sección entera, en md o lg. Todos dicen lo mismo y se anuncian igual. |
| `labelHidden` | boolean | — | `false` | No | `label` | — | Oculta la etiqueta cuando lo que la rodea ya dice qué se carga. data.label sigue siendo obligatoria y se sigue anunciando. Con «reducir movimiento» no se aplica: la etiqueta se ve. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `status` · teclado: —.

Sin propiedades en esta parte.

### events · qué avisa

Sin propiedades en esta parte.

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

Ninguna.

## Variantes y jerarquías

El Spinner no tiene variantes: todos los indicadores tienen la misma jerarquía. Cambian su tamaño (`config.size`: `sm`, `md` y `lg`), si la etiqueta se ve (`config.labelHidden`) y su apariencia (`config.appearance`): `default`, el icono loader que gira; `brand`, los cuatro puntos de Coppel en ola en el amarillo del símbolo (`spinner.brand.dot`), siempre con la etiqueta a la vista; o `brand-navy`, los mismos puntos en azul marino (`spinner.brand-navy.dot`). Los dos de marca, solo para la espera de una pantalla o una sección entera, en `md` o `lg`.

```ejemplo
labeled lg brand: Cargando tu pedido
labeled lg brand-navy: Cargando tu pedido
```

```ejemplo
labeled sm: Pequeño
labeled md: Mediano
labeled lg: Grande
```

En los ejemplos pintados de esta guía, la primera palabra es la situación del Spinner (`labeled`, con la etiqueta a la vista, o `unlabeled`, con `labelHidden`), no una variante.

| Tamaño | Indicador | Etiqueta | Cuándo |
|---|---|---|---|
| `sm` | `spinner.size.sm.box` | `font-size.body.sm` | Junto a un texto o dentro de una fila. |
| `md` | `spinner.size.md.box` | `font-size.body.md` | Un bloque de la pantalla. Por defecto. |
| `lg` | `spinner.size.lg.box` | `font-size.body.lg` | Una sección o una pantalla entera. |

## Estados

```ejemplo
labeled: Cargando
unlabeled: Cargando
```

| Estado | Qué pasa |
|---|---|
| Cargando | Es el único estado: mientras está en pantalla, gira. Al terminar la espera, quien lo usa lo quita. |
| Con «reducir movimiento» | El indicador se queda quieto (el loader sin girar; los puntos de `brand`, en su primer paso) y la etiqueta se ve siempre, también con `config.labelHidden`: lo que dice que se está cargando es el texto, no el movimiento. |

El Spinner no se pulsa ni se enfoca: no tiene hover, pulsado ni foco.

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `spinner.icon.default` | color | `icon.default` | #081754 | #E3E3E3 | Color del icono loader: 3:1 sobre las tres superficies en los dos temas. |
| `spinner.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Color de la etiqueta. |
| `spinner.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Familia de la etiqueta. |
| `spinner.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso de la etiqueta: 600, como el mensaje del Alert. |
| `spinner.line-height` | number | `line-height.body` | 1.5 | 1.5 | Interlineado de la etiqueta. |
| `spinner.rotation-duration` | duration | `motion.duration.loop` | 1000ms | 1000ms | Lo que tarda una vuelta del indicador. Con «reducir movimiento», no gira. |
| `spinner.rotation-easing` | cubicBezier | `motion.easing.loop` | cubic-bezier(0, 0, 1, 1) | cubic-bezier(0, 0, 1, 1) | Curva del giro: constante, para que no parezca que se atasca. |
| `spinner.size.sm.box` | dimension | `size.icon.sm` | 16px | 16px | Lado del indicador, junto a un texto o dentro de una fila. |
| `spinner.size.sm.font-size` | dimension | `font-size.body.sm` | 12px | 12px | Tamaño de la etiqueta. |
| `spinner.size.sm.gap` | dimension | `spacing.4` | 4px | 4px | Separación entre el indicador y la etiqueta. |
| `spinner.size.md.box` | dimension | `size.icon.xl` | 32px | 32px | Lado del indicador, para un bloque de la pantalla. |
| `spinner.size.md.font-size` | dimension | `font-size.body.md` | 14px | 14px | Tamaño de la etiqueta. |
| `spinner.size.md.gap` | dimension | `spacing.8` | 8px | 8px | Separación entre el indicador y la etiqueta. |
| `spinner.size.lg.box` | dimension | `size.icon.2xl` | 48px | 48px | Lado del indicador, para una sección o una pantalla entera: el mayor de la escala de iconos. |
| `spinner.size.lg.font-size` | dimension | `font-size.body.lg` | 16px | 16px | Tamaño de la etiqueta. |
| `spinner.size.lg.gap` | dimension | `spacing.12` | 12px | 12px | Separación entre el indicador y la etiqueta. |
| `spinner.brand.dot` | color | `spot.accent.coppel` | #F0D224 | #F0D224 | El amarillo del símbolo de Coppel, igual en los dos temas. Da 1,51:1 sobre una superficie clara: con brand, la etiqueta se ve siempre. |
| `spinner.brand-navy.dot` | color | `icon.default` | #081754 | #E3E3E3 | El azul marino de Coppel (color.navy.600) en Coppel Light; en Coppel Dark, el claro de los iconos, para que se siga viendo. |

## Contenido

Guía de voz: contenido/escritura.

## Accesibilidad

- Se anuncia al aparecer, de forma cortés y sin interrumpir: rol `status`, con `data.label` como texto. El icono no se anuncia.
- La etiqueta es obligatoria aunque no se vea (`config.labelHidden`): es lo que oye quien no ve el giro.
- Respeta «reducir movimiento» de cada sistema: sin giro, y con la etiqueta a la vista.
- El final de la espera no lo anuncia el Spinner: lo anuncia la pantalla con el resultado, o mueve el foco a lo que se ha cargado.
- No parpadea: gira a velocidad constante, una vuelta por `spinner.rotation-duration` (WCAG 2.3.1 no se aplica).
- Contraste medido con la fórmula de WCAG 2.2, sobre `surface.raised`, `surface.background.subtle` y `surface.background.primary`: el indicador (`icon.default`), 10,06:1 como mínimo en Coppel Light y 10,58:1 en Coppel Dark, por encima del 3:1 de un gráfico que informa (1.4.11); la etiqueta, lo mismo, por encima del 4,5:1 del texto.
- Está medido el contraste, con los semánticos de la fuente. No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

### En Android

- **Nivel WCAG:** AA · **Rol:** región viva cortés, con indicador de progreso indeterminado

**TalkBack**

- Al aparecer se anuncia `label`: `liveRegion = LiveRegionMode.Polite` en Compose y `accessibilityLiveRegion="polite"` en XML.
- El conjunto se lee como un solo elemento, con `progressBarRangeInfo = ProgressBarRangeInfo.Indeterminate` en Compose.
- El icono va sin `contentDescription`: el texto lo da `label`.

## Reglas: siempre y nunca

### Siempre

- Para una espera de duración desconocida que pasa de un segundo, en el sitio donde va a aparecer lo que se carga.
- Una etiqueta que dice qué se carga («Buscando resultados»), aunque se oculte con labelHidden.
- lg para una sección o una pantalla entera; md para un bloque; sm junto a un texto o dentro de una fila.
- Al terminar, el Spinner desaparece y la pantalla dice el resultado («12 resultados») o mueve el foco a lo cargado.

### Nunca

- Para una espera que se puede medir: eso es una barra de progreso.
- Dentro de un botón: el Button tiene su propio estado de carga.
- Más de uno a la vez en la misma zona: una espera, un indicador.
- Como adorno o como logotipo: si no se carga nada, no se enseña.
- brand en sm, junto a un texto o dentro de una fila: los puntos no se distinguen; ahí va default.
- brand con labelHidden: el amarillo da 1,51:1 sobre una superficie clara, y lo que dice que algo se carga tiene que ser la etiqueta.

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Jetpack Compose | beta | 0.1.0 | 14/11/2026 | Column propia del DS con el icono loader de la librería, girado con rememberInfiniteTransition |
| XML | beta | 0.1.0 | 14/11/2026 | DSSpinnerView propia del DS, un LinearLayout vertical con un ImageView que gira con un ObjectAnimator y un TextView |

#### Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose | XML |
|---|---|---|
| `componentId` | `Modifier.testTag` | `android:tag` (por confirmar) |
| `data.label` | Parámetro `label` | Atributo `app:label` |
| `config.size` | Parámetro `size` | Atributo `app:spinnerSize` |
| `config.appearance` | Parámetro `appearance = SpinnerAppearance.Brand` o `.BrandNavy`: los cuatro puntos en lugar del icono | Atributo `app:appearance="brand"` o `"brand_navy"` |
| `config.labelHidden` | Parámetro `labelHidden`: sin texto visible, el `label` queda en `contentDescription` | Atributo `app:labelHidden`: `TextView` en `GONE` y el texto en `contentDescription` |

#### Solo en esta plataforma

- No se usa `CircularProgressIndicator`: dibuja un arco de Material, y el DS usa el icono `loader` de la librería en todas las plataformas.
- «Reducir movimiento» en Android es «Quitar animaciones» (escala de animación a cero): se lee con `Settings.Global.ANIMATOR_DURATION_SCALE` (por confirmar en Compose).

#### Reglas de la plataforma

- El color, las medidas y el giro salen de los tokens `spinner.*`: nunca un valor suelto.
- El giro es una vuelta en `spinner.rotation-duration`, lineal y repetida sin fin (`infiniteRepeatable` en Compose, `ObjectAnimator` con `REPEAT_COUNT_INFINITE` en XML).
- Con `brand` o `brand-navy`, los cuatro puntos de `spinner.brand.dot` o `spinner.brand-navy.dot` van del primer paso al segundo en `spinner.rotation-duration` y vuelven al primero de golpe (`infiniteRepeatable` con `RepeatMode.Restart`). Si se usa la animación Lottie de producción, se tiñe con el mismo token. Sin animaciones del sistema, se quedan en el primer paso.
- Con las animaciones del sistema quitadas, el icono no gira y la etiqueta se ve siempre, también con `labelHidden`.
- El texto, en sp, respeta el tamaño de fuente del sistema.
- **Tirar para recargar** (`SwipeRefreshLayout` o `PullToRefreshBox`) lo pinta el sistema; su indicador toma el color de `spinner.icon.default` y la pantalla ofrece también un botón para actualizar (WCAG 2.5.7). No es un componente del DSDD (CDS-T22).

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.** Cada ficha enseña solo los de su tecnología.

#### Jetpack Compose · Uso

```kotlin
if (cargando) DsSpinner(label = "Buscando resultados", size = SpinnerSize.Lg, modifier = Modifier.testTag("search-results-loading"))
```

#### Jetpack Compose · Componente

```kotlin
@Composable
fun DsSpinner(label: String, modifier: Modifier = Modifier, size: SpinnerSize = SpinnerSize.Md, labelHidden: Boolean = false) {
    val sinAnimaciones = rememberSinAnimaciones()
    val giro = rememberInfiniteTransition(label = "giro").animateFloat(
        0f, 360f, infiniteRepeatable(tween(Motion.spinner.rotationDuration, easing = LinearEasing)), label = "giro",
    )
    Column(
        modifier.semantics(mergeDescendants = true) {
            liveRegion = LiveRegionMode.Polite
            progressBarRangeInfo = ProgressBarRangeInfo.Indeterminate
            contentDescription = label
        },
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(size.gap),
    ) {
        Icon(DsIcons.Loader, contentDescription = null, Modifier.size(size.box).rotate(if (sinAnimaciones) 0f else giro.value), tint = SpinnerTokens.icon)
        if (!labelHidden || sinAnimaciones) DsText(label, style = SpinnerTokens.label(size), color = SpinnerTokens.text)
    }
}
```

#### XML · Uso

```xml
<mx.coppel.dsdd.DSSpinnerView
    android:id="@+id/cargando"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    app:label="Buscando resultados"
    app:spinnerSize="lg" />
```

## Traducción a Figma

Component set `Spinner`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `appearance` | variante | `default` · `brand` · `brand-navy` | `config.appearance` |
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `showLabel` | booleano | invertido | `config.labelHidden` |
| `label` | texto | — | `data.label` |

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `spinner`: 18 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 16/11/2026 · **Las tres tallas, en la escala de iconos** (16, 32 y 48). La `lg` usaba el alto de un control grande (`size.control.lg`, también 48): el mismo valor, pero de otra escala, y el indicador no es un control. Se añade `size.icon.2xl` (48), el tamaño del indicador circular de Material 3, y el Spinner grande lo toma. Decisión del responsable del DSDD (16/11/2026), por el hallazgo A-TAMANO de la auditoría del ecosistema.
- 14/11/2026 · Sale del Spinner de producción de Web (v1.0.0: Default amarillo y Blue, en 32, 40 y 56) y del Loader de Android e iOS (Brand, Spinner con porcentaje, Rotation y Progress bar), leídos como inventario de casos (regla 2 de /dsdd). El diseño se decide con los semánticos de la fuente y la práctica de Spectrum (ProgressCircle), Material y Compose (CircularProgressIndicator), SwiftUI (ProgressView), Chakra (Spinner) y WCAG 2.2.
- 14/11/2026 · Solo el indeterminado. El anillo que se llena con un porcentaje (Spinner del Loader de las apps) es progreso medible, y va con la barra de progreso o con un futuro ProgressCircle. La barra de progreso ya tiene su página en Web.
- 14/11/2026 · El indicador es el icono `loader` de la librería, el mismo del estado de carga del Button, y no un dibujo propio: un solo símbolo de carga en todo el sistema. En Web eran puntos en una imagen y en las apps, un arco: los dos se sustituyen.
- 14/11/2026 · Color `icon.default`, el de los iconos del sistema. El azul de acción de producción (`action.primary.bg.default`) se queda en 2,82:1 sobre `surface.raised` en Coppel Dark: no llega al 3:1. El amarillo de marca (`spot.accent.coppel`) da 1,51:1 sobre blanco: se descarta como indicador, y si Coppel quiere un indicador de marca queda en las preguntas abiertas.
- 14/11/2026 · Sin variante sobre relleno de color (el `white` de las apps): sobre un relleno, la espera es la de un botón, y el Button ya la tiene. Si aparece otro caso, se añade una variante.
- 14/11/2026 · La etiqueta es obligatoria y se ve por defecto, debajo del indicador, como el «Buscando resultados» de producción y la etiqueta de `ProgressView` en SwiftUI. Se oculta con `config.labelHidden` cuando lo que la rodea ya lo dice. Va en 600, `font-weight.label`, como el mensaje del Alert.
- 14/11/2026 · Rol `status`: se anuncia al aparecer sin interrumpir. Un `progressbar` sin valor no se anuncia solo al aparecer.
- 14/11/2026 · Con «reducir movimiento», el indicador no gira y la etiqueta se ve siempre. Parar el giro sin más dejaría un icono quieto que parece colgado; el texto lo evita. El estado de carga del Button tendrá que seguir la misma regla (informe).
- 14/11/2026 · Tamaños `sm`, `md` y `lg` por contexto (una fila, un bloque, una pantalla), no por plataforma: los mismos en web y en las apps, y `md` por defecto. Producción tenía seis tamaños en las apps y tres en Web.
- 14/11/2026 · Una vuelta por segundo, a velocidad constante: semánticos nuevos `motion.duration.loop` y `motion.easing.loop`, sobre los primitivos nuevos `duration.1000` y `easing.linear`. Ninguna duración ni curva de la fuente servía para una animación continua: las que había son de transiciones de 100 a 300 ms, y ninguna curva era constante.
- 14/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 17/11/2026 · **La apariencia de marca sale del loader de producción** (CDS-T28, decisión del responsable del DSDD en la tabla por plataforma). El `.Loader/Brand` del Figma de Android de producción: cuatro puntos que avanzan en ola en dos pasos, el segundo con Smart Animate y la vuelta al primero instantánea, en bucle. Es `config.appearance`, no otro componente: dice lo mismo que el loader y se anuncia igual.
- 17/11/2026 · **Los puntos van en `indicator.fill`, no en el amarillo de marca.** `spot.accent.coppel` da 1,51:1 sobre blanco y un indicador que informa pide 3:1 (WCAG 1.4.11); `indicator.fill` es el azul de Coppel, el de la variante «blue» de producción, y cambia con el tema.
- 17/11/2026 · **El ciclo es el del giro:** `spinner.rotation-duration` (`motion.duration.loop`, 1 s) con `spinner.rotation-easing`. Producción usaba 0,6 s; no hay un token de esa duración y un segundo da la misma ola, más tranquila.
- 17/11/2026 · **Solo en `md` y `lg`, para una pantalla o una sección:** en `sm` los puntos miden menos de 3 px y no se distinguen.
- 17/11/2026 · **Amarillo y azul marino, con sus tokens** (responsable del DSDD: «El símbolo de coppel es en amarillo»; deja sin efecto la de `indicator.fill`). `brand` va en `spot.accent.coppel`, el amarillo del símbolo, y `brand-navy` en `icon.default`, el azul marino (`color.navy.600`), como las variantes «yellow» y «dark blue» de producción. El amarillo da 1,51:1 sobre una superficie clara: con `brand` la etiqueta se ve siempre, y es ella la que informa (WCAG 1.4.11 pide 3:1 a lo que hace falta para entender, y aquí lo hace el texto).
- 17/11/2026 · **La ola encaja en bucle.** El paso 2 deja los tres puntos visibles exactamente donde empieza el paso 1, cada uno en el sitio del de su izquierda: el que entra crece desde la derecha y el que sale se encoge por la izquierda. La geometría de producción no encajaba (el grande acababa en el 30 % del lado y volvía de golpe al 25 %) y se veía un salto. Centrada en el lado.

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 16/11/2026 | Beta | La talla `lg` en la escala de iconos: `size.icon.2xl` (48), en lugar de `size.control.lg` |

## Contrato completo · JSON

Contenido íntegro de `componentes/spinner/spinner.contrato.json`, con SHA-1 `1f7f90ad9d6d478affd03f6b2871f17f4a385ffc`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "spinner",
  "name": "Spinner",
  "version": "0.4.0",
  "category": "status",
  "description": "Indica que algo se está cargando y no se sabe cuánto va a tardar, con un icono que gira y una etiqueta que dice qué se carga.",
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
      "description": "El indicador con su etiqueta debajo, centrados. Se coloca donde va a aparecer lo que se carga."
    },
    {
      "name": "loading-indicator",
      "kind": "icon",
      "required": true,
      "description": "El indicador de la espera. Con appearance default, el icono loader de la librería, que gira sin parar; con brand, cuatro puntos que avanzan en ola. Con «reducir movimiento», los dos se quedan quietos."
    },
    {
      "name": "label",
      "kind": "text",
      "required": true,
      "description": "Qué se está cargando, debajo del indicador. Con config.labelHidden no se ve, pero se sigue anunciando; con «reducir movimiento», se ve siempre."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, search-results-loading)."
  },
  "data": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "label",
      "description": "Qué se está cargando, en gerundio y sin punto final («Buscando resultados», «Cargando tus pedidos»). Es lo que se anuncia al aparecer, aunque no se vea."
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
      "part": "loading-indicator",
      "tokens": [
        "spinner.size.*"
      ],
      "description": "Tamaño del indicador y de la etiqueta, de los tokens spinner.size.*: sm junto a un texto o dentro de una fila, md para un bloque de la pantalla y lg para una sección o una pantalla entera. No depende de la plataforma."
    },
    {
      "name": "appearance",
      "type": "enum",
      "values": [
        "default",
        "brand",
        "brand-navy"
      ],
      "default": "default",
      "part": "loading-indicator",
      "tokens": [
        "spinner.brand.*",
        "spinner.brand-navy.*"
      ],
      "description": "Cómo es el indicador. default, el icono loader que gira: para cualquier espera. brand, los cuatro puntos de Coppel en ola, en el amarillo del símbolo, siempre con la etiqueta a la vista; brand-navy, los mismos puntos en azul marino. Los dos de marca, solo para la espera de una pantalla o una sección entera, en md o lg. Todos dicen lo mismo y se anuncian igual."
    },
    {
      "name": "labelHidden",
      "type": "boolean",
      "default": false,
      "part": "label",
      "description": "Oculta la etiqueta cuando lo que la rodea ya dice qué se carga. data.label sigue siendo obligatoria y se sigue anunciando. Con «reducir movimiento» no se aplica: la etiqueta se ve."
    }
  ],
  "state": [],
  "interactions": {},
  "accessibility": {
    "role": "status",
    "keyboard": [],
    "properties": []
  },
  "events": [],
  "constraints": [],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para una espera de duración desconocida que pasa de un segundo, en el sitio donde va a aparecer lo que se carga.",
      "Una etiqueta que dice qué se carga («Buscando resultados»), aunque se oculte con labelHidden.",
      "lg para una sección o una pantalla entera; md para un bloque; sm junto a un texto o dentro de una fila.",
      "Al terminar, el Spinner desaparece y la pantalla dice el resultado («12 resultados») o mueve el foco a lo cargado."
    ],
    "never": [
      "Para una espera que se puede medir: eso es una barra de progreso.",
      "Dentro de un botón: el Button tiene su propio estado de carga.",
      "Más de uno a la vez en la misma zona: una espera, un indicador.",
      "Como adorno o como logotipo: si no se carga nada, no se enseña.",
      "brand en sm, junto a un texto o dentro de una fila: los puntos no se distinguen; ahí va default.",
      "brand con labelHidden: el amarillo da 1,51:1 sobre una superficie clara, y lo que dice que algo se carga tiene que ser la etiqueta."
    ]
  }
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/spinner/spinner.contrato.json` | `1f7f90ad9d6d478affd03f6b2871f17f4a385ffc` |
| `componentes/spinner/spinner.guia.md` | `effb56d51bcb300e060d59545b88b0aac546344c` |
| `componentes/spinner/spinner.android.md` | `8ce27d365d5aa5118995094c05177654268e820e` |
| `tokens/componentes/spinner.tokens.json` | `bba4da816b7b7b113f0ae901d81b345063ab6fe5` |
