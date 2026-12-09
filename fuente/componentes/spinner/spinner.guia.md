# Spinner

## Definición

> **Borrador.** Propuesta de /dsdd sobre el Spinner de producción de Web (v1.0.0) y el Loader de Android e iOS, tomados como inventario de casos. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Spinner dice que algo se está cargando y que no se sabe cuánto va a tardar: un icono que gira y, debajo, una etiqueta que dice
qué se carga. Ocupa el sitio donde va a aparecer el contenido, para que la persona sepa dónde mirar y que la pantalla no se ha
quedado colgada.

```ejemplo
labeled: Buscando resultados
```

Si se sabe cuánto falta (un porcentaje, un paso de tres), es una barra de progreso. Si lo que espera es un botón, es el estado de
carga del Button. Si se conoce la forma de lo que llega (una lista de tarjetas), un esqueleto de carga enseña esa forma.

## Casos de uso

- **Resultados de una búsqueda o de un filtro:** «Buscando resultados», donde va a aparecer la lista.
- **Un bloque que se carga aparte** del resto de la pantalla: el detalle de un pedido, los domicilios guardados.
- **Una acción que cambia de pantalla** y tarda unos segundos, como guardar un domicilio antes de seguir con la compra.
- **Dentro de una fila o junto a un texto,** en `sm` y con la etiqueta oculta si la fila ya dice qué se carga.

## Cuándo usarlo

```ejemplo
labeled lg: Cargando tus pedidos
```

- Para una espera de duración desconocida que pasa de un segundo, en el sitio donde va a aparecer lo que se carga.
- Una etiqueta que dice qué se carga («Buscando resultados»), aunque se oculte con `labelHidden`.
- `lg` para una sección o una pantalla entera; `md` para un bloque; `sm` junto a un texto o dentro de una fila.
- Al terminar, el Spinner desaparece y la pantalla dice el resultado («12 resultados») o mueve el foco a lo cargado.

## Cuándo no usarlo

```ejemplo
unlabeled sm: Cargando
```

- Para una espera que se puede medir: eso es una barra de progreso.
- Dentro de un botón: el Button tiene su propio estado de carga.
- Más de uno a la vez en la misma zona: una espera, un indicador.
- Como adorno o como logotipo: si no se carga nada, no se enseña.
- `brand` en `sm`, junto a un texto o dentro de una fila: los puntos no se distinguen; ahí va `default`.
- `brand` con `labelHidden`: el amarillo da 1,51:1 sobre una superficie clara, y lo que dice que algo se carga tiene que ser la etiqueta.

## Variantes y jerarquías

El Spinner no tiene variantes: todos los indicadores tienen la misma jerarquía. Cambian su tamaño (`config.size`: `sm`, `md` y `lg`),
si la etiqueta se ve (`config.labelHidden`) y su apariencia (`config.appearance`): `default`, el icono loader que gira; `brand`, los cuatro puntos de Coppel en ola en el
amarillo del símbolo (`spinner.brand.dot`), siempre con la etiqueta a la vista; o `brand-navy`, los mismos puntos en azul marino
(`spinner.brand-navy.dot`). Los dos de marca, solo para la espera de una pantalla o una sección entera, en `md` o `lg`.

```ejemplo
labeled lg brand: Cargando tu pedido
labeled lg brand-navy: Cargando tu pedido
```

```ejemplo
labeled sm: Pequeño
labeled md: Mediano
labeled lg: Grande
```

En los ejemplos pintados de esta guía, la primera palabra es la situación del Spinner (`labeled`, con la etiqueta a la vista, o
`unlabeled`, con `labelHidden`), no una variante.

| Tamaño | Indicador | Etiqueta | Cuándo |
|---|---|---|---|
| `sm` | `spinner.size.sm.box` | `font-size.body.sm` | Junto a un texto o dentro de una fila. |
| `md` | `spinner.size.md.box` | `font-size.body.md` | Un bloque de la pantalla. Por defecto. |
| `lg` | `spinner.size.lg.box` | `font-size.body.lg` | Una sección o una pantalla entera. |

## Anatomía

```ejemplo
labeled lg: Buscando resultados
```

1. **Contenedor** (`container`): el indicador con la etiqueta debajo, centrados y separados `spinner.size.<tamaño>.gap`.
2. **Indicador** (`loading-indicator`): el icono `loader` de la librería, el mismo del estado de carga del Button, en `spinner.icon.default` y del lado `spinner.size.<tamaño>.box`. Da una vuelta en `spinner.rotation-duration`, a velocidad constante (`spinner.rotation-easing`).
3. **Etiqueta** (`label`): `data.label`, en `spinner.text.default`, `spinner.font-weight` y `spinner.size.<tamaño>.font-size`. Con `config.labelHidden` no se ve, pero se anuncia.

**Otros tokens del componente.** Tipografía: `spinner.font-family`, `spinner.line-height`. Qué pinta cada uno lo dice su descripción en `spinner.tokens.json`.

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

## Accesibilidad

- Se anuncia al aparecer, de forma cortés y sin interrumpir: rol `status`, con `data.label` como texto. El icono no se anuncia.
- La etiqueta es obligatoria aunque no se vea (`config.labelHidden`): es lo que oye quien no ve el giro.
- Respeta «reducir movimiento» de cada sistema: sin giro, y con la etiqueta a la vista.
- El final de la espera no lo anuncia el Spinner: lo anuncia la pantalla con el resultado, o mueve el foco a lo que se ha cargado.
- No parpadea: gira a velocidad constante, una vuelta por `spinner.rotation-duration` (WCAG 2.3.1 no se aplica).
- Contraste medido con la fórmula de WCAG 2.2, sobre `surface.raised`, `surface.background.default` y `surface.background.primary`: el indicador (`icon.default`), 10,06:1 como mínimo en Coppel Light y 10,58:1 en Coppel Dark, por encima del 3:1 de un gráfico que informa (1.4.11); la etiqueta, lo mismo, por encima del 4,5:1 del texto.
- Está medido el contraste, con los semánticos de la fuente. No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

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
