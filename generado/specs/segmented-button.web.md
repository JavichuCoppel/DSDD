# SegmentedButton · Web

**Versión del contrato:** 0.2.0 · **Categoría:** inputs · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Elige un valor entre dos y cinco opciones cortas y homogéneas que se ven todas a la vez, como un plazo o un monto, como alternativa al RadioGroup y al Select. No filtra, no navega ni cambia el contenido de la pantalla.

> **Borrador.** Propuesta de /dsdd (13/12/2026, CDS-T126). No hay control segmentado en los archivos de producción: el inventario sale de la investigación de sistemas de referencia (`03 …/Componentes/segmented-button/investigacion.md`), del artículo de Lyft «A better segmented control» (`03 …/Componentes/segmented-button/referencias/`) y de las decisiones del responsable del DSDD del 13/12/2026. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El SegmentedButton elige un valor entre dos y cinco opciones cortas y homogéneas que se ven todas a la vez: un plazo, un monto predefinido, una forma de entrega. Es una alternativa al RadioGroup y al Select cuando las opciones caben a la vista. No filtra, no navega ni cambia el contenido de la pantalla. Siempre hay un segmento elegido, una caja de superficie con borde dentro de un carril con aspecto de campo. Cada segmento es un SegmentedButtonItem.

```ejemplo
text: Monto de la recarga
```

Dónde acaba y empieza su vecino:

- **Tabs:** cambia entre vistas del mismo contenido (la lista o la cuadrícula, Pedidos y Direcciones); filtrar lo que se ve (un periodo,
  un color) es del Tag. El SegmentedButton solo elige un valor y no toca el contenido.
- **RadioGroup:** elige un valor entre opciones largas, con descripción o dentro de un formulario. El SegmentedButton, entre dos y cinco
  opciones cortas y homogéneas a la vista.
- **Select:** elige entre más de cinco opciones, en una lista que se abre.
- **Tag:** marca varios valores a la vez para filtrar. El SegmentedButton elige uno solo y no filtra.
- **VariantSelector:** elige la talla, el color o el modelo del producto que se compra.
- **Switch:** enciende o apaga una sola cosa. Dos segmentos «Sí» y «No» son un Switch.

Esta spec se genera desde `componentes/segmented-button/segmented-button.contrato.json`, `componentes/segmented-button/segmented-button.guia.md`, `componentes/segmented-button/segmented-button.web.md`, `tokens/componentes/segmented-button.tokens.json`, `componentes/segmented-button-item/segmented-button-item.contrato.json`, `componentes/segmented-button-item/segmented-button-item.guia.md`, `componentes/segmented-button-item/segmented-button-item.web.md`, `tokens/componentes/segmented-button-item.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- **Un plazo:** 6, 12, 18 o 24 meses, con el importe de cada uno debajo como texto de detalle cuando ayuda a decidir.
- **Un monto predefinido:** $100, $200 o $500 de una recarga o de un abono, junto a la opción de escribir otro con un NumberField.
- **Una forma de entrega corta:** a domicilio o en tienda, con texto o, si se entiende sin él, con los iconos `home` y `store`.
- **Una forma de entrega o un medio de pago que se reconoce por su marca o su dibujo:** la etiqueta con un icono o un logotipo delante, como «A domicilio» con el icono `home` y «En tienda» con el logo de Coppel (`logo / coppel`, en su versión apilada), y, si ayuda a decidir, un detalle debajo («Recoge en tienda»).

Qué pantallas de Coppel lo usan, con qué opciones y qué dato va en el detalle, está en `openQuestions`.

### Cuándo usarlo

```ejemplo
text: Monto de la recarga
detail: Plazo
icon: Entrega
emphasized: Monto del abono
```

- Para elegir un valor entre dos y cinco opciones cortas y homogéneas que se ven todas a la vez, fuera de un formulario: un plazo, un monto predefinido, una forma de entrega.
- Con un segmento siempre elegido al entrar: el valor por defecto que fija quien diseña la pantalla.
- Etiquetas de una o dos palabras, sin punto final y del mismo tipo de dato: todas importes, todas plazos o todas formas de entrega.
- Las opciones en un orden lógico, de menor a mayor, y con el mismo nombre cada vez que se entra en la pantalla.
- `config.type` `detail` cuando un dato de cada opción ayuda a decidir, como el importe de cada plazo; `config.type` `icon` solo si cada icono se entiende sin texto.
- Un icono o un logotipo delante de la etiqueta cuando ayuda a reconocer cada opción, como una forma de entrega o un medio de pago: en todos los segmentos, y solo con dos.
- `config.emphasized` solo cuando elegir en este control es la acción principal de la pantalla, y como mucho uno por pantalla.
- `config.fullWidth` en el teléfono, cuando el componente va solo en su fila.

### Cuándo no usarlo

- Para filtrar lo que se ve, como el periodo de unos movimientos o el color de unos productos: eso son Tags; para cambiar entre vistas del mismo contenido, como la lista o la cuadrícula: eso es un Tabs.
- Dentro de un formulario, o con opciones largas o con descripción: eso es un RadioGroup.
- Con una sola opción o con más de cinco: con más, un Select.
- Para elegir la talla, el color o el modelo del producto que se compra: eso es un VariantSelector.
- Para encender o apagar algo: eso es un Switch.
- Para elegir varias opciones a la vez: eso son Tags.
- Para ejecutar una acción, como pagar o compartir: eso es un Button.
- Con segmentos de tipos distintos mezclados.
- Con un icono o un logotipo delante en unos segmentos y en otros no, o con más de dos segmentos con algo delante: en un teléfono no caben.
- Con un logotipo en `config.type` `icon`: un logotipo no es un nombre accesible.
- Con etiquetas que no caben ni partidas en dos líneas: la etiqueta se parte entre palabras y nunca dentro de una, así que si su palabra más larga no cabe, se acorta la etiqueta o se usa un Select.

## Anatomía

```ejemplo
detail: Plazo
```

1. **Contenedor** (`container`): el carril, con aspecto de campo. Fondo `segmented-button.bg`, borde de `segmented-button.border-width` en `segmented-button.border` y las esquinas de un campo (`segmented-button.radius`). Deja `segmented-button.padding` de aire por dentro, en los cuatro lados. Mide `segmented-button.height` de alto con su borde, o lo que pida el contenido si una etiqueta se parte en dos líneas o con `config.type` `detail`. La fila de segmentos nunca se parte en dos.
2. **Segmentos** (`items`): de dos a cinco, cada uno un SegmentedButtonItem, seguidos y sin hueco entre ellos (`segmented-button.gap`), del mismo ancho y con `segmented-button.padding-horizontal` a cada lado de su contenido. Con un icono o un logotipo delante de la etiqueta, todos llevan uno, y son dos. El elegido es una caja de superficie con borde, o rellena del color de marca con `config.emphasized`; los demás no tienen caja. Sus colores son los del SegmentedButtonItem (`segmented-button-item.*`).

**Otros tokens del componente.** Etiqueta: `segmented-button.font-family`, `segmented-button.font-size`, `segmented-button.font-weight`, `segmented-button.line-height` y `segmented-button.padding-vertical` (el aire encima y debajo, que solo se nota con la etiqueta en dos líneas). Detalle: `segmented-button.detail.font-size`, `segmented-button.detail.font-weight` y `segmented-button.detail.padding-vertical`. Icono solo (`config.type` `icon`): `segmented-button.icon-size`. Delante de la etiqueta: `segmented-button.leading.gap` (el hueco hasta la etiqueta), `segmented-button.leading.icon-size` (el icono) y `segmented-button.logo.height` (el alto del logotipo; el ancho sale de sus proporciones). Movimiento: `segmented-button.transition-duration` y `segmented-button.transition-easing`, el deslizamiento de la caja del elegido de un segmento a otro. Qué pinta cada uno lo dice su descripción en `segmented-button.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | El contenedor de los segmentos, con aspecto de campo: un carril con el fondo segmented-button.bg, el borde de campo segmented-button.border y las esquinas de un campo, que deja segmented-button.padding de aire por dentro. Mide lo que sus segmentos, o todo el ancho con config.fullWidth, y su fila de segmentos nunca se parte en varias: una etiqueta que no cabe se parte ella, en dos líneas, y el carril crece. Con nombre accesible (accessibility.label). |
| `items` | slot | Siempre | Sí | De dos a cinco segmentos, cada uno un SegmentedButtonItem, del mismo ancho y todos del mismo tipo (config.type); con config.type text o detail, todos con un icono o un logotipo delante de la etiqueta o ninguno, y entonces son dos. Siempre hay uno elegido, el de bindings.value: una caja de superficie con borde dentro del carril, o rellena del color de marca con config.emphasized. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, credit-term).

### data · lo que muestra o lleva

Sin propiedades en esta parte.

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `value` | string | — | `onValueChange` | `items` | El data.value del segmento elegido. La persona lo cambia al pulsar otro segmento o al llegar a él con las flechas del teclado: se emite onValueChange con el valor nuevo, y quien usa el componente lo guarda. Siempre tiene valor: el componente nunca se queda sin uno elegido. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `type` | enum | `text` · `detail` · `icon` | `text` | No | `items` | `segmented-button.detail.*` · `segmented-button.icon-size` · `segmented-button.leading.*` · `segmented-button.logo.*` · `segmented-button.padding-vertical` | Lo que enseñan todos los segmentos del grupo: text, la etiqueta; detail, la etiqueta y debajo un texto de detalle con el dato que ayuda a decidir (data.detail, como el importe de cada plazo); icon, solo el icono (data.icon), con data.label como nombre accesible, y solo si cada icono se entiende sin texto. Con text y detail, cada segmento puede llevar delante de la etiqueta un icono (data.icon) o un logotipo (data.logo): todos o ninguno. |
| `fullWidth` | boolean | — | `false` | No | `container` | — | El componente ocupa todo el ancho de su contenedor y los segmentos se lo reparten a partes iguales. Sin él, cada segmento mide lo que el más ancho. |
| `emphasized` | boolean | — | `false` | No | `items` | `segmented-button-item.emphasized.*` | Énfasis primario: el segmento elegido va relleno del color de marca en lugar de la caja de superficie. Solo cuando elegir en este control es la acción principal de la pantalla, y como mucho uno por pantalla. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `radiogroup` · teclado: `navigate` · `select`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | Sí | `container` | — | Nombre accesible del grupo, que dice qué se elige («Plazo», «Monto de la recarga», «Entrega»). Si encima hay un título visible que lo dice, se toma de él. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onValueChange` | event · lleva `string` | — | — | No | — | — | Se emite al elegir un segmento que no es el elegido, con su data.value: al pulsarlo o al llegar a él con las flechas del teclado. Es el aviso de cambio de bindings.value. No se emite al pulsar el que ya está elegido ni uno con state.disabled. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

Ninguna.

## Partes con contrato propio

### SegmentedButtonItem · `segmented-button-item`

Ofrece una de las opciones de un SegmentedButton, con su etiqueta, su etiqueta y un texto de detalle, o solo su icono, y dice si es la elegida. Delante de la etiqueta puede llevar un icono o un logotipo. Nunca se usa suelto: vive dentro del SegmentedButton, que es quien guarda la opción elegida.

> **Borrador.** Propuesta de /dsdd (13/12/2026, CDS-T126), con el SegmentedButton. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El SegmentedButtonItem es un segmento del SegmentedButton: ofrece una de sus opciones, con su etiqueta, su etiqueta y un texto de detalle, o solo su icono; delante de la etiqueta puede llevar un icono o un logotipo. **Nunca se usa suelto.** Quien sabe qué opción está elegida es el SegmentedButton: el segmento solo dice si es el elegido (`state.selected`) y si se puede elegir (`state.disabled`).

En Figma, su máster se llama `.SegmentedButtonItem` y no aparece en el panel de recursos: se edita desde la instancia del SegmentedButton.

Es **parte del SegmentedButton** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía del SegmentedButton. Su contrato es la API de cada segmento, y se lee en la spec y en la ficha del SegmentedButton. Es el mismo segmento en las tres plataformas.

#### Anatomía

1. **Contenedor** (`container`): el segmento entero, del alto del carril del SegmentedButton menos su relleno y su borde, con `segmented-button.padding-horizontal` a cada lado y las esquinas de `segmented-button-item.radius`. Elegido, es una caja con fondo `segmented-button-item.selected.bg` y borde de `segmented-button-item.border-width` en `segmented-button-item.selected.border`, o rellena de `segmented-button-item.emphasized.bg` con el énfasis primario. Sin elegir, el fondo y el borde son transparentes (`segmented-button-item.unselected.*`) y se sombrea con el cursor y al pulsar. Se pulsa en cualquier punto.
2. **Icono** (`icon`): `data.icon`, de la librería del DSDD, en `segmented-button-item.<situación>.icon`. Con `config.type` `icon`, solo y sin texto visible, de `segmented-button.icon-size`. Con `config.type` `text` o `detail`, delante de la etiqueta y centrado en su alto, de `segmented-button.leading.icon-size` y separado de ella `segmented-button.leading.gap`; es decorativo.
3. **Logotipo** (`logo`): `data.logo`, una instancia de `[DSDD] Icons, Spots & Assets` › Logos en su versión compacta (la apilada, el símbolo o el sello de un medio de pago), en el sitio del icono de delante y nunca con él: de `segmented-button.logo.height` de alto, el ancho de sus proporciones y separado de la etiqueta `segmented-button.leading.gap`. Conserva sus colores de marca; sobre el relleno de marca y en Coppel Dark, su versión para fondo oscuro de la librería. Es decorativo.
4. **Etiqueta** (`label`): `data.label`, en `segmented-button-item.<situación>.text`, con la letra del SegmentedButton y el mismo peso elegida o no. Si no cabe en una línea, se parte en dos entre palabras, centrada, y el segmento crece `segmented-button.padding-vertical` arriba y abajo; nunca se recorta. Con `config.type` `icon` no se ve y es el nombre accesible del segmento.
5. **Detalle** (`detail`): `data.detail`, debajo de la etiqueta, con `segmented-button.detail.font-size` y `segmented-button.detail.font-weight`, en el mismo color que la etiqueta. Solo con `config.type` `detail`. Con un icono o un logotipo delante, centrado debajo de la etiqueta; siempre en una línea, también con la etiqueta partida.

**Otros tokens del componente.** Foco: `segmented-button-item.<situación>.focus-ring`, `segmented-button-item.focus-ring.width` y `segmented-button-item.focus-ring.offset`. Logotipo deshabilitado: `segmented-button-item.logo.disabled-opacity`. Qué pinta cada uno lo dice su descripción en `segmented-button-item.tokens.json`; las medidas, en `segmented-button.tokens.json`.

#### Variantes y jerarquías

El SegmentedButtonItem no tiene variantes propias: las pone el SegmentedButton. Su `config.type` dice si el segmento enseña la etiqueta (`data.label`), la etiqueta y el detalle (`data.detail`) o solo el icono (`data.icon`), y su `config.emphasized`, si el elegido va relleno del color de marca. Con la etiqueta, el segmento puede llevar delante un icono (`data.icon`) o un logotipo (`data.logo`), si los llevan todos. El segmento solo dice si es el elegido (`state.selected`) y si está deshabilitado (`state.disabled`).

#### API

##### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | Sí | El segmento entero, del alto del carril menos su relleno, con el contenido centrado y las esquinas de segmented-button-item.radius. Elegido, es una caja de superficie con borde (segmented-button-item.selected.\*), o rellena del color de marca con el énfasis primario (segmented-button-item.emphasized.\*); sin elegir, no tiene caja y se sombrea con el cursor y al pulsar. Se pulsa en cualquier punto. No es un Button ni un IconButton: es una pieza del SegmentedButton. |
| `icon` | icon | Con `data.icon` | No | El icono de la opción, de la librería. Con config.type icon del SegmentedButton, solo y en lugar del texto: data.label no se ve y es el nombre accesible. Con config.type text o detail, delante de la etiqueta y centrado en su alto, de segmented-button.leading.icon-size: es decorativo, porque la etiqueta se ve y es el nombre accesible. |
| `logo` | icon | Con `data.logo` | No | El logotipo de una marca, delante de la etiqueta y centrado en su alto, en el sitio del icono (config.type text o detail del SegmentedButton): una instancia de [DSDD] Icons, Spots & Assets › Logos en su versión compacta, nunca dibujada ni teñida, del alto segmented-button.logo.height. Es decorativo: la etiqueta se ve y es el nombre accesible. |
| `label` | text | Siempre | No | El nombre de la opción, nunca recortado: si no cabe en una línea, se parte en dos entre palabras, nunca dentro de una, centrado, y el segmento crece. Con el icono o el logotipo delante si los hay. Con config.type icon no se ve: es el nombre accesible del segmento. |
| `detail` | text | Con `data.detail` | No | El texto de detalle, debajo de la etiqueta y más pequeño (config.type detail del SegmentedButton): el dato que ayuda a decidir, como el importe de cada plazo. En una línea y nunca recortado, debajo de la etiqueta aunque esta se parta en dos. Con un icono o un logotipo delante, va centrado debajo de la etiqueta, sin icono propio. |

##### componentId · lo da quien lo usa

Obligatorio. Identificador del segmento para los tests (por ejemplo, credit-term-12).

##### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `value` | string | — | — | Sí | — | — | El valor que identifica la opción dentro del SegmentedButton («12»). No se pinta: es lo que recibe onValueChange del SegmentedButton y lo que guarda su bindings.value. |
| `icon` | icon | — | — | No | `icon` | — | Un icono de la librería del DSDD. Con config.type icon del SegmentedButton, solo y en lugar del texto, en todos los segmentos (home y store para la entrega a domicilio o en tienda). Con config.type text o detail, opcional, delante de la etiqueta; nunca con data.logo. |
| `logo` | icon | — | — | No | `logo` | — | Un logotipo de [DSDD] Icons, Spots & Assets › Logos delante de la etiqueta, en el sitio del icono y en su versión compacta, como el logo de Coppel apilado (logo / coppel, version=secondary) o el símbolo (logo / coppel-symbol). Solo con config.type text o detail del SegmentedButton, y nunca con data.icon. |
| `label` | string | — | — | Sí | `label` | — | El nombre de la opción, de una o dos palabras y sin punto final («12 meses», «$500»). Se pinta entero, también con un icono o un logotipo delante: si no cabe en una línea, en dos, partido entre palabras; con config.type icon no se ve y es el nombre accesible («A domicilio»). Como mucho, 2 palabras. |
| `detail` | string | — | — | No | `detail` | — | El dato que ayuda a decidir, debajo de la etiqueta («$1,250 al mes»). Solo con config.type detail del SegmentedButton, y entonces en todos los segmentos. Se anuncia detrás de la etiqueta. Como mucho, 3 palabras. |

##### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

##### config · cómo es

Sin propiedades en esta parte.

##### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `selected` | boolean | — | `false` | No | `container` | `segmented-button-item.selected.*` · `segmented-button-item.emphasized.*` | Si es la opción elegida: su data.value es el bindings.value del SegmentedButton. Lo pone el SegmentedButton, no se cambia segmento por segmento. Se ve en la caja de superficie con borde, o en el relleno de marca con config.emphasized del SegmentedButton, con el texto en el color del texto. |
| `disabled` | boolean | — | `false` | No | — | — | Esta opción no se puede elegir ahora, y el foco la salta. Debe explicarse por qué en la pantalla. Nunca el segmento elegido. Anula: `interactions`. |

##### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `container` | `hover` · `press` · `keyboard-focus` |

##### accessibility · lo que se anuncia

Rol `radio` · teclado: `select`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `hint` | string | — | — | No | — | — | Pista adicional que no está en la pantalla, como por qué un segmento deshabilitado no se puede elegir si la pantalla no lo dice junto a él. |

##### events · qué avisa

Sin propiedades en esta parte.

##### validation · cómo se valida

No aplica: solo se validan los campos.

##### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `state.disabled` = `true` | que no esté `state.selected` | error | El segmento elegido no puede estar deshabilitado: siempre hay uno elegido y tiene que poder verse qué es. |
| `data.logo` = `true` | que no esté `data.icon` | error | Delante de la etiqueta va un icono o un logotipo, no los dos: ocupan el mismo sitio. |

#### Estados

| Estado | Qué pasa |
|---|---|
| Sin elegir | `state.selected` en `false`: sin caja, sobre el carril, con la etiqueta, el detalle y el icono en `text.body.secondary`. El logotipo, con sus colores de marca, en esta y en todas las situaciones. |
| Elegido | `state.selected` en `true`: una caja de `surface.raised` con borde de `field.border.strong`, con la etiqueta y el detalle en `text.body.default` y el icono en `icon.default`. Lo pone el SegmentedButton con su `bindings.value`. |
| Elegido con énfasis primario | `config.emphasized` del SegmentedButton: la caja rellena de `action.secondary.border.*`, con la etiqueta y el detalle en `text.body.inverse` y el icono en `icon.inverse`. El logotipo, en su versión para fondo oscuro. |
| Hover y pulsado | En todo el segmento: el sin elegir se sombrea (`segmented-button-item.unselected.bg.hover` y `.active`) y su texto pasa a `text.body.default`; el borde del elegido se oscurece en Coppel Light y se aclara en Coppel Dark (`field.border.hover`), y el relleno de marca, igual. |
| Foco de teclado | El anillo `segmented-button-item.<situación>.focus-ring`, de `segmented-button-item.focus-ring.width`, por fuera del segmento y separado `segmented-button-item.focus-ring.offset`: cae en el aire del carril y en el relleno lateral del vecino, sin tapar su contenido. Por dentro no se vería sobre el relleno de marca, que es del mismo azul. |
| Deshabilitado | `state.disabled`: la etiqueta, el detalle y el icono en `text.disabled`, y el logotipo a `segmented-button-item.logo.disabled-opacity`, sin sombreado, y el foco lo salta. Gana al cursor y al pulsado. Nunca el segmento elegido (la restricción del contrato). |

#### Accesibilidad

- Rol `radio`, con `aria-checked` en el elegido, dentro del `radiogroup` del SegmentedButton. El nombre accesible es `data.label`, también cuando el segmento solo enseña su icono; el detalle se anuncia detrás.
- El icono y el logotipo de delante de la etiqueta son decorativos (`aria-hidden`): no se anuncian, porque la etiqueta se ve y ya es el nombre.
- Elegir el segmento con foco (`select`) es Espacio, cuando no lo eligieron ya las flechas del SegmentedButton.
- `accessibility.hint` dice por qué un segmento deshabilitado no se puede elegir, si la pantalla no lo dice junto a él.
- El elegido no depende del color: lo marca el borde de su caja, o el relleno de marca. Los contrastes, en la guía del SegmentedButton.
- El área que se pulsa es el segmento entero, y en las apps crece en vertical hasta la mínima de la plataforma, sin pisar a los vecinos.
- No se ha probado con lector de pantalla: esta guía no lo certifica.

##### En Web

- **Nivel WCAG:** AA · **Rol:** `radio`, con su `input type="radio"` oculto y `aria-checked`.
- Se anuncia «12 meses, $1,250 al mes, botón de opción, seleccionado, 2 de 4»; uno de icono, por su `aria-label`.
- El icono y el logotipo de delante de la etiqueta llevan `aria-hidden="true"`: el segmento se anuncia por su etiqueta.
- El anillo de foco va por fuera del segmento (`outline-offset` de `segmented-button-item.focus-ring.offset`), en el aire del carril, solo con `:focus-visible`.

#### Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `segmented-button-item.radius` | dimension | `rounded.xs` | 4px | 4px | Esquinas de cada segmento y de la caja del elegido: las del contenedor menos su relleno y su borde, para que las dos curvas vayan paralelas. |
| `segmented-button-item.border-width` | dimension | `border-width.1` | 1px | 1px | Grosor del borde del segmento: se ve en el elegido; en los demás es transparente, para que todos midan lo mismo. |
| `segmented-button-item.unselected.bg.default` | color | `action.tertiary.bg.default` | #000000 · 0 % | #000000 · 0 % | Fondo del segmento sin elegir: transparente, y sombreado con el cursor y al pulsar. En reposo. |
| `segmented-button-item.unselected.bg.hover` | color | `surface.states.hover-subtle` | #CAD2F3 | #0B1542 | Fondo del segmento sin elegir: transparente, y sombreado con el cursor y al pulsar. Con el cursor encima. |
| `segmented-button-item.unselected.bg.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | Fondo del segmento sin elegir: transparente, y sombreado con el cursor y al pulsar. Al pulsar. |
| `segmented-button-item.unselected.bg.disabled` | color | `action.tertiary.bg.disabled` | #000000 · 0 % | #000000 · 0 % | Fondo del segmento sin elegir: transparente, y sombreado con el cursor y al pulsar. Deshabilitado. |
| `segmented-button-item.unselected.border.default` | color | `action.tertiary.border.default` | #000000 · 0 % | #000000 · 0 % | Borde del segmento sin elegir: transparente. En reposo. |
| `segmented-button-item.unselected.border.hover` | color | `action.tertiary.border.hover` | #000000 · 0 % | #000000 · 0 % | Borde del segmento sin elegir: transparente. Con el cursor encima. |
| `segmented-button-item.unselected.border.active` | color | `action.tertiary.border.active` | #000000 · 0 % | #000000 · 0 % | Borde del segmento sin elegir: transparente. Al pulsar. |
| `segmented-button-item.unselected.border.disabled` | color | `action.tertiary.border.disabled` | #000000 · 0 % | #000000 · 0 % | Borde del segmento sin elegir: transparente. Deshabilitado. |
| `segmented-button-item.unselected.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | Etiqueta y detalle del segmento sin elegir: apagados en reposo, como en Lyft, y en el color del texto con el cursor y al pulsar. En reposo. |
| `segmented-button-item.unselected.text.hover` | color | `text.body.default` | #081754 | #E3E3E3 | Etiqueta y detalle del segmento sin elegir: apagados en reposo, como en Lyft, y en el color del texto con el cursor y al pulsar. Con el cursor encima. |
| `segmented-button-item.unselected.text.active` | color | `text.body.default` | #081754 | #E3E3E3 | Etiqueta y detalle del segmento sin elegir: apagados en reposo, como en Lyft, y en el color del texto con el cursor y al pulsar. Al pulsar. |
| `segmented-button-item.unselected.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | Etiqueta y detalle del segmento sin elegir: apagados en reposo, como en Lyft, y en el color del texto con el cursor y al pulsar. Deshabilitado. |
| `segmented-button-item.unselected.icon.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | Icono del segmento sin elegir. En reposo. |
| `segmented-button-item.unselected.icon.hover` | color | `icon.default` | #081754 | #E3E3E3 | Icono del segmento sin elegir. Con el cursor encima. |
| `segmented-button-item.unselected.icon.active` | color | `icon.default` | #081754 | #E3E3E3 | Icono del segmento sin elegir. Al pulsar. |
| `segmented-button-item.unselected.icon.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | Icono del segmento sin elegir. Deshabilitado. |
| `segmented-button-item.unselected.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Color del anillo de foco. |
| `segmented-button-item.selected.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo del segmento elegido, la superficie elevada: se distingue del carril por su borde. En reposo. |
| `segmented-button-item.selected.bg.hover` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo del segmento elegido, la superficie elevada: se distingue del carril por su borde. Con el cursor encima. |
| `segmented-button-item.selected.bg.active` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo del segmento elegido, la superficie elevada: se distingue del carril por su borde. Al pulsar. |
| `segmented-button-item.selected.border.default` | color | `field.border.strong` | #6B6B6B | #8C8C8C | Borde de la caja del elegido, el de los campos: es lo que marca la elección, con 3:1 o más contra el carril y contra su propio fondo en los dos temas (WCAG 1.4.11). En reposo. |
| `segmented-button-item.selected.border.hover` | color | `field.border.hover` | #4A4A4A | #B5B5B5 | Borde de la caja del elegido, el de los campos: es lo que marca la elección, con 3:1 o más contra el carril y contra su propio fondo en los dos temas (WCAG 1.4.11). Con el cursor encima. |
| `segmented-button-item.selected.border.active` | color | `field.border.hover` | #4A4A4A | #B5B5B5 | Borde de la caja del elegido, el de los campos: es lo que marca la elección, con 3:1 o más contra el carril y contra su propio fondo en los dos temas (WCAG 1.4.11). Al pulsar. |
| `segmented-button-item.selected.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Etiqueta y detalle del segmento elegido. En reposo. |
| `segmented-button-item.selected.text.hover` | color | `text.body.default` | #081754 | #E3E3E3 | Etiqueta y detalle del segmento elegido. Con el cursor encima. |
| `segmented-button-item.selected.text.active` | color | `text.body.default` | #081754 | #E3E3E3 | Etiqueta y detalle del segmento elegido. Al pulsar. |
| `segmented-button-item.selected.icon.default` | color | `icon.default` | #081754 | #E3E3E3 | Icono del segmento elegido. En reposo. |
| `segmented-button-item.selected.icon.hover` | color | `icon.default` | #081754 | #E3E3E3 | Icono del segmento elegido. Con el cursor encima. |
| `segmented-button-item.selected.icon.active` | color | `icon.default` | #081754 | #E3E3E3 | Icono del segmento elegido. Al pulsar. |
| `segmented-button-item.selected.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Color del anillo de foco. |
| `segmented-button-item.emphasized.bg.default` | color | `action.secondary.border.default` | #1C42E8 | #758BEC | Relleno de marca del elegido. En reposo. |
| `segmented-button-item.emphasized.bg.hover` | color | `action.secondary.border.hover` | #1430A9 | #A1AFEF | Relleno de marca del elegido. Con el cursor encima. |
| `segmented-button-item.emphasized.bg.active` | color | `action.secondary.border.active` | #102375 | #CAD2F3 | Relleno de marca del elegido. Al pulsar. |
| `segmented-button-item.emphasized.border.default` | color | `action.secondary.border.default` | #1C42E8 | #758BEC | Borde del elegido, del mismo color que su relleno. En reposo. |
| `segmented-button-item.emphasized.border.hover` | color | `action.secondary.border.hover` | #1430A9 | #A1AFEF | Borde del elegido, del mismo color que su relleno. Con el cursor encima. |
| `segmented-button-item.emphasized.border.active` | color | `action.secondary.border.active` | #102375 | #CAD2F3 | Borde del elegido, del mismo color que su relleno. Al pulsar. |
| `segmented-button-item.emphasized.text.default` | color | `text.body.inverse` | #E3E3E3 | #081754 | Etiqueta y detalle sobre el relleno de marca. En reposo. |
| `segmented-button-item.emphasized.text.hover` | color | `text.body.inverse` | #E3E3E3 | #081754 | Etiqueta y detalle sobre el relleno de marca. Con el cursor encima. |
| `segmented-button-item.emphasized.text.active` | color | `text.body.inverse` | #E3E3E3 | #081754 | Etiqueta y detalle sobre el relleno de marca. Al pulsar. |
| `segmented-button-item.emphasized.icon.default` | color | `icon.inverse` | #FFFFFF | #081754 | Icono sobre el relleno de marca. En reposo. |
| `segmented-button-item.emphasized.icon.hover` | color | `icon.inverse` | #FFFFFF | #081754 | Icono sobre el relleno de marca. Con el cursor encima. |
| `segmented-button-item.emphasized.icon.active` | color | `icon.inverse` | #FFFFFF | #081754 | Icono sobre el relleno de marca. Al pulsar. |
| `segmented-button-item.emphasized.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Color del anillo de foco: va por fuera del relleno de marca, separado por focus.offset de carril, porque es el mismo azul que el relleno en los dos temas (1,00:1). |
| `segmented-button-item.focus-ring.width` | dimension | `focus.width` | 2px | 2px | Grosor del anillo de foco. |
| `segmented-button-item.focus-ring.offset` | dimension | `focus.offset` | 2px | 2px | Separación del anillo por fuera del segmento: el anillo cae en el aire del carril (segmented-button.padding) y sobre el relleno lateral del vecino, sin tapar su contenido. |
| `segmented-button-item.logo.disabled-opacity` | number | `opacity.disabled` | 0.5 | 0.5 | Opacidad del logotipo en un segmento deshabilitado: un logotipo no tiene color de deshabilitado, como la muestra del Tag (tag.swatch.disabled-opacity). |

#### Implementación en Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.3.0 | 14/12/2026 | DsSegmentedButton.Item de @coppel/dsdd/componentes, sobre SegmentGroup.Item de Chakra UI v3, con ItemText o el icono del DS y su ItemHiddenInput |

##### Cómo se llama cada parte del contrato

| Contrato | `DsSegmentedButton.Item` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en `SegmentGroup.Item` |
| `data.value` | `value` de `SegmentGroup.Item` |
| `data.icon` | Prop `icon`, un elemento (como en el resto de componentes del DS), dentro de un `span` con `aria-hidden="true"` en `SegmentGroup.ItemText`. Con `type` `icon`, solo, y `data.label` va en `VisuallyHidden` como nombre accesible; con `type` `text` o `detail`, delante de la etiqueta, de `segmented-button.leading.icon-size` y a `segmented-button.leading.gap` |
| `data.logo` | Prop `logo`: las dos versiones del logotipo de la librería, `{ onLight, onDark }`, cada una un elemento (el SVG con sus colores); el DS pinta `onDark` sobre el relleno de marca (`emphasized`) y en Coppel Dark, y `onLight` en lo demás. Va en el sitio del icono de delante y dentro de un `span` con `aria-hidden="true"`, de `segmented-button.logo.height` de alto y ancho automático; deshabilitado, con `opacity` de `segmented-button-item.logo.disabled-opacity`. Con `icon` a la vez, o con `type` `icon`, el DS no lo pinta |
| `data.label` | El texto de `SegmentGroup.ItemText`, también con un icono o un logotipo delante, partido en dos líneas entre palabras si no cabe; con `type` `icon`, envuelto en `VisuallyHidden` para que sea el nombre accesible |
| `data.detail` | Un `span` con `data-dsdd-sb-detail` dentro de `SegmentGroup.ItemText`, debajo de la etiqueta, con sus propios tokens de fuente |
| `state.selected` | Lo pone el `SegmentGroup.Root` con su `value`: `data-state="checked"` y `aria-checked` en el elegido |
| `state.disabled` | `disabled` de `SegmentGroup.Item` |
| `accessibility.hint` | Prop `hint`: el DS la pinta oculta y la enlaza con `aria-describedby` |

##### Área táctil y texto

- El segmento entero: su área táctil, del alto del carril del SegmentedButton menos su relleno y su borde; nunca menos de 24 × 24 px.
- La etiqueta que no cabe en una línea se parte en dos, entre palabras y centrada (`white-space: normal`, `text-align: center`, sin `hyphens`); el detalle sigue en una línea. La etiqueta y el detalle crecen con el tamaño de letra del navegador y pasan a la segunda línea dentro de su segmento si no caben; nunca `text-overflow: ellipsis`.

##### Reglas de la plataforma

- Solo dentro de un `SegmentGroup.Root` con la receta del DS.
- Deshabilitado, sin `pointer-events` ni foco, y con el texto que lo explica en la pantalla.
- Los colores salen de los tokens `segmented-button-item.*`; las medidas, de `segmented-button.*`.
- El logotipo no se tiñe: sin `fill` ni `color` del estado. Se cambia de versión (`onDark`), no de color.

#### Ejemplos de uso

##### Segmento deshabilitado, con su motivo

El motivo va en `hint`: el DS lo enlaza al segmento con `aria-describedby` para que el lector de pantalla lo anuncie.

```tsx
import { DsSegmentedButton } from '@coppel/dsdd/componentes'

<DsSegmentedButton.Item
  value="24"
  label="24 meses"
  disabled
  hint="El plazo de 24 meses es para compras de más de $5,000."
  data-testid="credit-term-24"
/>
```

##### Medio de pago, con el logo de Coppel delante

```tsx
<DsSegmentedButton.Item value="coppel" label="Crédito" logo={{ onLight: <LogoCoppel version="secondary" color="blue" />, onDark: <LogoCoppel version="secondary" color="white" /> }} data-testid="payment-coppel" />
```

#### Traducción a Figma

Component set `.SegmentedButtonItem`, en la página de `SegmentedButton`: el punto delante lo saca del panel de recursos, porque no se usa suelto.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `selected` | variante | `false` · `true` | `state.selected` |
| `state` | variante | los estados de la plataforma | interactions |
| `icon` | booleano | — | `data.icon`: enseña `icon` |
| `iconName` | cambio de instancia | un recurso de [DSDD] Icons, Spots & Assets | `data.icon` |
| `logo` | booleano | — | `data.logo`: enseña `logo` |
| `logoName` | cambio de instancia | un recurso de [DSDD] Icons, Spots & Assets | `data.logo` |
| `label` | texto | — | `data.label` |
| `showDetail` | booleano | — | `data.detail`: enseña `detail` |
| `detail` | texto | — | `data.detail` |

**Sin propiedad propia en Figma:**

- `state.disabled`: es el valor `disabled` de la variante `state`
- `data.value`: no tiene parte, no se pinta

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `segmented-button-item`: 48 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

#### Reglas: siempre y nunca

##### Siempre

- Dentro de un SegmentedButton, siempre: él guarda la opción elegida y avisa del cambio.
- Con data.label siempre, también con icono: es su nombre accesible.
- Con el mismo ancho que los demás segmentos del grupo.
- Con un icono o un logotipo delante de la etiqueta solo si todos los segmentos del grupo llevan uno; uno con icono y otro con logotipo sí valen juntos.

##### Nunca

- Un segmento suelto, fuera de un SegmentedButton.
- Con data.icon y data.logo a la vez: ocupan el mismo sitio.
- Con data.logo o data.detail en config.type icon del SegmentedButton: el segmento de icono no lleva texto visible, y un logotipo no es un nombre accesible.
- Con el logotipo teñido con el color de la situación, dibujado o en su versión horizontal, que no cabe.
- El segmento elegido marcado solo con el color del texto.
- Deshabilitado sin explicar en la pantalla por qué, o siendo el elegido.

#### Decisiones

- 13/12/2026 · **Un hijo con contrato propio (`partOf`)**, como el radio del RadioGroup y el Tab del Tabs: cada segmento tiene su valor, su etiqueta, su detalle o su icono y su deshabilitado, y en código es una pieza propia (`SegmentGroup.Item` en Chakra UI v3, un segmento seleccionable en Compose y en SwiftUI). Sin contrato, esas propiedades no tendrían sitio en la norma: `data` no admite listas.
- 13/12/2026 · **No es un Button ni un IconButton**, ni los compone (regla 31 de /dsdd): rol `radio`, sin variantes de jerarquía, y se pinta con sus tokens. Lo que se parece a otros componentes es el relleno de selección de /dsdd con su tinta inversa, que el énfasis primario comparte con el indicador del BottomNavItem porque es el mismo rol.
- 13/12/2026 · **La etiqueta, el detalle o el icono, según el `config.type` del SegmentedButton**, ~~nunca el icono con texto: la guía del SegmentedButton lo explica.~~ Sustituida el 14/12/2026 en su segunda mitad por la siguiente: el icono puede ir también delante de la etiqueta. Con icono, `data.label` sigue siendo obligatorio porque es el nombre accesible (Primer, React Aria).
- 13/12/2026 · **El detalle, en el color de la etiqueta y más pequeño**: la jerarquía la da el tamaño, como en Lyft, y el detalle se lee igual de bien que la etiqueta en las tres situaciones.
- 13/12/2026 · **Deshabilitado, sí, y nunca el elegido.** La restricción lo comprueba: un segmento elegido y deshabilitado no deja ver qué opción se aplica.
- 13/12/2026 · **El sin elegir, con el texto en `text.body.secondary`**, apagado, como en Lyft: la caja con borde ya distingue al elegido y el apagado separa las dos situaciones a primera vista; con el cursor pasa a `text.body.default` para decir que se puede pulsar.
- 14/12/2026 · **Un icono o un logotipo delante de la etiqueta** (lo pidió el equipo el 14/12/2026). `data.icon` deja de ser solo de `config.type` `icon`: con `text` o `detail` va delante de la etiqueta, centrado en su alto, más pequeño (`segmented-button.leading.icon-size`). `data.logo` es nuevo, del tipo `icon` de la norma porque es un recurso de la librería de Icons, Spots & Assets, y va en el mismo sitio. Los dos son excluyentes, y lo comprueba la restricción del contrato: en el mismo sitio no caben dos. Por qué cada medida y el límite de dos segmentos, en la guía del SegmentedButton.
- 14/12/2026 · **La etiqueta, en dos líneas si no cabe en una** (responsable del DSDD, 14/12/2026: «Si una palabra no cabe valoremos el salto de línea para poner 2 palabras»). Se parte entre palabras y nunca dentro de una, centrada, y nunca se recorta; el detalle sigue en una línea debajo. El segmento crece y todos los del grupo se igualan al más alto: lo decide el SegmentedButton, y las medidas están en su guía.
- 14/12/2026 · **El logotipo no cambia con la situación del segmento**: conserva sus colores de marca y solo pasa a su versión para fondo oscuro sobre el relleno de marca y en Coppel Dark, como el logo del TopBar; deshabilitado, baja de opacidad (`opacity.disabled`), como la muestra del Tag. Teñirlo con el color del texto lo dejaría de reconocer como la marca, que es para lo que se pone.

#### Preguntas abiertas

Ninguna.

#### Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/12/2026 | Beta | Primera versión (CDS-T126), con el SegmentedButton |
| 0.2.0 | 14/12/2026 | Beta | Implementado en web como DsSegmentedButton.Item, receta en segmented-button.mjs, guía actualizada (CDS-T116 F5, tanda T3) |
| 0.3.0 | 14/12/2026 | Beta | Contrato 0.2.0: `icon` también delante de la etiqueta con `type` `text` o `detail`, y la prop nueva `logo`, excluyente con `icon`; la etiqueta, en dos líneas entre palabras si no cabe |

#### Contrato completo · JSON

Contenido íntegro de `componentes/segmented-button-item/segmented-button-item.contrato.json`, con SHA-1 `9b50209277230fde4c144092b7cbcbfa9d7257b3`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.3.0",
  "id": "segmented-button-item",
  "name": "SegmentedButtonItem",
  "version": "0.2.0",
  "category": "inputs",
  "description": "Ofrece una de las opciones de un SegmentedButton, con su etiqueta, su etiqueta y un texto de detalle, o solo su icono, y dice si es la elegida. Delante de la etiqueta puede llevar un icono o un logotipo. Nunca se usa suelto: vive dentro del SegmentedButton, que es quien guarda la opción elegida.",
  "partOf": "segmented-button",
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
      "interactive": true,
      "description": "El segmento entero, del alto del carril menos su relleno, con el contenido centrado y las esquinas de segmented-button-item.radius. Elegido, es una caja de superficie con borde (segmented-button-item.selected.*), o rellena del color de marca con el énfasis primario (segmented-button-item.emphasized.*); sin elegir, no tiene caja y se sombrea con el cursor y al pulsar. Se pulsa en cualquier punto. No es un Button ni un IconButton: es una pieza del SegmentedButton."
    },
    {
      "name": "icon",
      "kind": "icon",
      "presentWhen": "data.icon",
      "description": "El icono de la opción, de la librería. Con config.type icon del SegmentedButton, solo y en lugar del texto: data.label no se ve y es el nombre accesible. Con config.type text o detail, delante de la etiqueta y centrado en su alto, de segmented-button.leading.icon-size: es decorativo, porque la etiqueta se ve y es el nombre accesible."
    },
    {
      "name": "logo",
      "kind": "icon",
      "presentWhen": "data.logo",
      "description": "El logotipo de una marca, delante de la etiqueta y centrado en su alto, en el sitio del icono (config.type text o detail del SegmentedButton): una instancia de [DSDD] Icons, Spots & Assets › Logos en su versión compacta, nunca dibujada ni teñida, del alto segmented-button.logo.height. Es decorativo: la etiqueta se ve y es el nombre accesible."
    },
    {
      "name": "label",
      "kind": "text",
      "required": true,
      "description": "El nombre de la opción, nunca recortado: si no cabe en una línea, se parte en dos entre palabras, nunca dentro de una, centrado, y el segmento crece. Con el icono o el logotipo delante si los hay. Con config.type icon no se ve: es el nombre accesible del segmento."
    },
    {
      "name": "detail",
      "kind": "text",
      "presentWhen": "data.detail",
      "description": "El texto de detalle, debajo de la etiqueta y más pequeño (config.type detail del SegmentedButton): el dato que ayuda a decidir, como el importe de cada plazo. En una línea y nunca recortado, debajo de la etiqueta aunque esta se parta en dos. Con un icono o un logotipo delante, va centrado debajo de la etiqueta, sin icono propio."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador del segmento para los tests (por ejemplo, credit-term-12)."
  },
  "data": [
    {
      "name": "value",
      "type": "string",
      "required": true,
      "description": "El valor que identifica la opción dentro del SegmentedButton («12»). No se pinta: es lo que recibe onValueChange del SegmentedButton y lo que guarda su bindings.value."
    },
    {
      "name": "icon",
      "type": "icon",
      "part": "icon",
      "description": "Un icono de la librería del DSDD. Con config.type icon del SegmentedButton, solo y en lugar del texto, en todos los segmentos (home y store para la entrega a domicilio o en tienda). Con config.type text o detail, opcional, delante de la etiqueta; nunca con data.logo."
    },
    {
      "name": "logo",
      "type": "icon",
      "part": "logo",
      "description": "Un logotipo de [DSDD] Icons, Spots & Assets › Logos delante de la etiqueta, en el sitio del icono y en su versión compacta, como el logo de Coppel apilado (logo / coppel, version=secondary) o el símbolo (logo / coppel-symbol). Solo con config.type text o detail del SegmentedButton, y nunca con data.icon."
    },
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "label",
      "maxWords": 2,
      "description": "El nombre de la opción, de una o dos palabras y sin punto final («12 meses», «$500»). Se pinta entero, también con un icono o un logotipo delante: si no cabe en una línea, en dos, partido entre palabras; con config.type icon no se ve y es el nombre accesible («A domicilio»)."
    },
    {
      "name": "detail",
      "type": "string",
      "part": "detail",
      "maxWords": 3,
      "description": "El dato que ayuda a decidir, debajo de la etiqueta («$1,250 al mes»). Solo con config.type detail del SegmentedButton, y entonces en todos los segmentos. Se anuncia detrás de la etiqueta."
    }
  ],
  "bindings": [],
  "config": [],
  "state": [
    {
      "name": "selected",
      "type": "boolean",
      "default": false,
      "part": "container",
      "tokens": [
        "segmented-button-item.selected.*",
        "segmented-button-item.emphasized.*"
      ],
      "description": "Si es la opción elegida: su data.value es el bindings.value del SegmentedButton. Lo pone el SegmentedButton, no se cambia segmento por segmento. Se ve en la caja de superficie con borde, o en el relleno de marca con config.emphasized del SegmentedButton, con el texto en el color del texto."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "Esta opción no se puede elegir ahora, y el foco la salta. Debe explicarse por qué en la pantalla. Nunca el segmento elegido.",
      "overrides": [
        "interactions"
      ]
    }
  ],
  "interactions": {
    "container": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "radio",
    "keyboard": [
      "select"
    ],
    "properties": [
      {
        "name": "hint",
        "type": "string",
        "description": "Pista adicional que no está en la pantalla, como por qué un segmento deshabilitado no se puede elegir si la pantalla no lo dice junto a él."
      }
    ]
  },
  "events": [],
  "constraints": [
    {
      "when": {
        "state.disabled": true
      },
      "require": {
        "absent": "state.selected"
      },
      "severity": "error",
      "message": "El segmento elegido no puede estar deshabilitado: siempre hay uno elegido y tiene que poder verse qué es."
    },
    {
      "when": {
        "data.logo": true
      },
      "require": {
        "absent": "data.icon"
      },
      "severity": "error",
      "message": "Delante de la etiqueta va un icono o un logotipo, no los dos: ocupan el mismo sitio."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Dentro de un SegmentedButton, siempre: él guarda la opción elegida y avisa del cambio.",
      "Con data.label siempre, también con icono: es su nombre accesible.",
      "Con el mismo ancho que los demás segmentos del grupo.",
      "Con un icono o un logotipo delante de la etiqueta solo si todos los segmentos del grupo llevan uno; uno con icono y otro con logotipo sí valen juntos."
    ],
    "never": [
      "Un segmento suelto, fuera de un SegmentedButton.",
      "Con data.icon y data.logo a la vez: ocupan el mismo sitio.",
      "Con data.logo o data.detail en config.type icon del SegmentedButton: el segmento de icono no lleva texto visible, y un logotipo no es un nombre accesible.",
      "Con el logotipo teñido con el color de la situación, dibujado o en su versión horizontal, que no cabe.",
      "El segmento elegido marcado solo con el color del texto.",
      "Deshabilitado sin explicar en la pantalla por qué, o siendo el elegido."
    ]
  }
}
```

## Variantes y jerarquías

Los cuatro estilos de Lyft, con dos propiedades: `config.type` dice qué enseña cada segmento y `config.emphasized` cómo se marca el elegido. Todos los segmentos de un grupo son del mismo tipo. Con texto, o con texto y detalle, cada segmento puede llevar además un icono o un logotipo delante de la etiqueta (`data.icon` o `data.logo` del SegmentedButtonItem).

| Estilo | Propiedades | Qué hace | Cuándo |
|---|---|---|---|
| Texto (por defecto) | `config.type` `text` | La etiqueta de cada opción. | Casi siempre: opciones que se entienden por su nombre. |
| Texto con detalle | `config.type` `detail` | La etiqueta y debajo, más pequeño, el dato de cada opción (`data.detail`). El alto lo da el contenido. | Cuando un dato ayuda a decidir: el importe de cada plazo o de cada porcentaje. |
| Solo icono | `config.type` `icon` | El icono de cada opción (`data.icon`); `data.label` no se ve y es su nombre accesible. | Solo si cada icono se entiende sin texto; si hay duda, texto. |
| Con icono o logotipo delante | `data.icon` o `data.logo` de cada segmento, con `config.type` `text` o `detail` | Un icono o un logotipo delante de la etiqueta, centrado en su alto; con detalle, el detalle va centrado debajo de la etiqueta. En todos los segmentos o en ninguno; uno con icono y otro con logotipo sí valen juntos. | Cuando lo de delante ayuda a reconocer la opción: una forma de entrega, un medio de pago. Solo con dos segmentos. |
| Énfasis primario | `config.emphasized` | El elegido va relleno del color de marca en lugar de la caja de superficie. Se combina con cualquiera de los tres tipos. | Solo cuando elegir en este control es la acción principal de la pantalla; como mucho uno por pantalla. |

Cómo ocupa el ancho:

| Forma | Qué hace | Cuándo |
|---|---|---|
| Ajustado (por defecto) | Cada segmento mide lo que el más ancho del grupo, y el componente lo que suman. | En web, y en las apps cuando comparte la fila con otra cosa. |
| `config.fullWidth` | El componente ocupa todo el ancho y los segmentos se lo reparten a partes iguales. | En el teléfono, cuando va solo en su fila. |

```ejemplo
detail: Plazo
emphasized: Monto del abono
```

## Estados

El SegmentedButton no tiene estados propios. Cada segmento tiene los suyos (sin elegir, elegido, cursor, pulsado, foco de teclado y deshabilitado): los dice la guía del SegmentedButtonItem.

| Situación | Qué pasa |
|---|---|
| Un segmento elegido | Siempre hay uno: el de `bindings.value`. Al entrar en la pantalla, el que fija quien lo usa. |
| La persona elige otro | Se emite `onValueChange` con su valor y quien usa el componente lo guarda. La caja del elegido se desliza hasta el segmento nuevo en `segmented-button.transition-duration`, sin movimiento si la persona lo ha pedido en su sistema. El contenido de la pantalla no cambia. |
| Un segmento deshabilitado | No se puede elegir y el foco lo salta. La pantalla dice por qué junto al componente. Nunca el elegido. |
| No caben las etiquetas | La que no cabe se parte en dos líneas, entre palabras y centrada; el segmento crece y todos los del grupo se igualan al más alto. Si ni así cabe su palabra más larga, se acorta la etiqueta o, con más opciones, se usa un Select (ver «Cuándo no usarlo»). Nunca se recorta. Con un icono o un logotipo delante, cada segmento pide además lo de delante y su hueco: por eso son dos. |
| Texto grande | Con el tamaño de letra de la persona, la etiqueta y el detalle crecen y el segmento con ellos; si no caben en una línea, pasan a la segunda dentro de su segmento y todos crecen a la vez. Si aun así una palabra no cabe sola en el segmento, se parte antes que recortarse o salirse: es una red de seguridad, y la etiqueta se acorta. La fila nunca se parte. |

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `segmented-button.bg` | color | `surface.background.subtle` | #E3E3E3 | #1A1A1A | Fondo del contenedor, el del campo de solo lectura (text-field.box.bg.read-only): un carril hundido, para que la caja de superficie del elegido se vea encima. El fondo del campo editable, field.bg.default, es el mismo color que surface.raised en los dos temas (1,00:1) y la caja no se vería. |
| `segmented-button.border` | color | `field.border.strong` | #6B6B6B | #8C8C8C | Borde del contenedor, el de los campos: es el límite del control y da 3:1 o más contra su fondo y contra las superficies en los dos temas (WCAG 1.4.11). |
| `segmented-button.border-width` | dimension | `border-width.1` | 1px | 1px | Grosor del borde del contenedor. |
| `segmented-button.radius` | dimension | `rounded.sm` | 8px | 8px | Esquinas del contenedor, las de un campo (text-field.radius): ni la píldora del Tag ni la fila sin caja del Tabs. |
| `segmented-button.padding` | dimension | `spacing.4` | 4px | 4px | Aire entre el borde del contenedor y los segmentos, por los cuatro lados: la caja del elegido se ve dentro del carril, y cabe el anillo de foco (focus.width más focus.offset) sin salirse del borde. |
| `segmented-button.gap` | dimension | `spacing.none` | 0px | 0px | Separación entre dos segmentos: ninguna, para que sus áreas se toquen sin pisarse; el aire lo da el relleno horizontal de cada segmento. |
| `segmented-button.height` | dimension | `size.control.md` | 40px | 40px | Alto del contenedor con su borde y su relleno, el de un campo md (text-field.size.md.height), con config.type text o icon; con text es el mínimo: si una etiqueta se parte en dos líneas, el carril crece (padding-vertical). Con detail lo da el contenido (detail.padding-vertical). El segmento mide height menos dos veces padding y border-width; el área que se pulsa la escribe cada implementación de plataforma. |
| `segmented-button.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | Relleno a izquierda y derecha del texto o del icono de cada segmento. |
| `segmented-button.padding-vertical` | dimension | `spacing.4` | 4px | 4px | Aire mínimo encima y debajo del contenido del segmento con config.type text: con una línea no se nota, porque manda el alto (height menos dos veces padding y border-width); con la etiqueta partida en dos líneas, la separa del borde, y el segmento mide las dos líneas, este aire y su borde. Con detail manda detail.padding-vertical. |
| `segmented-button.icon-size` | dimension | `size.icon.md` | 20px | 20px | Tamaño del icono con config.type icon, el icono solo en el segmento. El de delante de la etiqueta es leading.icon-size. |
| `segmented-button.leading.gap` | dimension | `spacing.8` | 8px | 8px | Hueco entre el icono o el logotipo y la etiqueta, el del Button md (button.size.md.gap). No es segmented-button.gap, que separa dos segmentos. |
| `segmented-button.leading.icon-size` | dimension | `size.icon.sm` | 16px | 16px | Tamaño del icono delante de la etiqueta, el del Button md (button.size.md.icon-size) con la etiqueta de 14. No es segmented-button.icon-size, el del icono solo de config.type icon. |
| `segmented-button.logo.height` | dimension | `size.icon.sm` | 16px | 16px | Alto del logotipo: el del icono de delante (leading.icon-size), para que un segmento con icono y otro con logotipo tengan la etiqueta a la misma altura. El ancho sale de sus proporciones, como top-bar.logo.height. |
| `segmented-button.font-family` | fontFamily | `typeface.label` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Familia de la etiqueta y del texto de detalle. |
| `segmented-button.font-size` | dimension | `font-size.label.md` | 14px | 14px | Tamaño de la etiqueta. |
| `segmented-button.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso de la etiqueta, el mismo elegida o no: cambiar de peso al elegir ensancharía el texto. |
| `segmented-button.line-height` | number | `line-height.label` | 1.3 | 1.3 | Interlineado de la etiqueta y del texto de detalle, también entre las dos líneas de una etiqueta partida. |
| `segmented-button.detail.font-size` | dimension | `font-size.body.sm` | 12px | 12px | Tamaño del texto de detalle, menor que la etiqueta. |
| `segmented-button.detail.font-weight` | fontWeight | `font-weight.body` | 400 | 400 | Peso del texto de detalle, el del texto corrido: la etiqueta manda. |
| `segmented-button.detail.padding-vertical` | dimension | `spacing.6` | 6px | 6px | Relleno encima de la etiqueta y debajo del detalle: con detalle, el alto lo da el contenido. |
| `segmented-button.transition-duration` | duration | `motion.duration.base` | 200ms | 200ms | Lo que tarda la caja del elegido en deslizarse de un segmento a otro. Sin movimiento si la persona lo ha pedido en su sistema. |
| `segmented-button.transition-easing` | cubicBezier | `motion.easing.enter` | cubic-bezier(0, 0, 0.58, 1) | cubic-bezier(0, 0, 0.58, 1) | Curva del deslizamiento de la caja: sale rápida y frena al llegar. |

## Contenido

Guía de voz: contenido/escritura.

## Accesibilidad

- Rol `radiogroup`, con nombre accesible (`accessibility.label`): «Plazo», «Monto de la recarga». Cada segmento es un `radio`, con `aria-checked` en el elegido.
- Teclado (patrón Radio Group de WAI-ARIA APG): Tab entra en el grupo por el segmento elegido y Tab sale de él; las flechas izquierda y derecha pasan al segmento anterior o siguiente, en círculo, y lo eligen al llegar (`navigate` y `select`), saltando los deshabilitados; Espacio elige el segmento con foco si no lo está.
- El texto de detalle se anuncia detrás de la etiqueta («12 meses, $1,250 al mes, botón de opción, seleccionado, 2 de 4»). Un segmento de icono se anuncia por su `data.label` («A domicilio»).
- Con un icono o un logotipo delante de la etiqueta, el segmento se anuncia igual, por su etiqueta y su detalle: lo de delante es decorativo y no se anuncia, como el icono de delante del Button. El icono lleva los colores del icono del segmento (`segmented-button-item.<situación>.icon`), los mismos que el de `config.type` `icon`. El logotipo conserva sus colores de marca: no tiene que cumplir un contraste porque es decorativo y la etiqueta lleva el significado (WCAG 1.4.11 pide contraste a lo que hace falta para entender el control, y 1.4.3 exime los logotipos), pero el azul de Coppel da 1,94:1 sobre el fondo oscuro del TopBar (`top-bar.guia.md`, Decisiones del 25/11/2026), así que sobre el relleno de marca y en Coppel Dark va su versión para fondo oscuro de la librería.
- Con la etiqueta partida en dos líneas, el lector de pantalla la lee de una vez, como una sola etiqueta, y lo que se pulsa sigue siendo el segmento entero, que crece con ella.
- El elegido no depende del color: lo marca el borde de su caja, `segmented-button-item.selected.border`, que da al menos 4,15:1 en Coppel Light y 4,04:1 en Coppel Dark contra el carril y contra su propio fondo (WCAG 1.4.11). Con el énfasis primario, el relleno de marca da al menos 5,47:1 y 5,52:1 contra el carril; la etiqueta sobre él, al menos 5,47:1 y 5,28:1.
- La etiqueta y el detalle sin elegir, en `text.body.secondary` sobre el carril, dan 6,91:1 y 8,49:1; con el cursor y al pulsar, en `text.body.default`, al menos 7,85:1 y 10,58:1. El detalle es de 12 px y cumple el 4,5:1 del texto normal. El borde del contenedor, en `field.border.strong`, da al menos 3,22:1 y 4,04:1 contra el carril y las cuatro superficies: es el límite del control.
- El anillo de foco va por fuera del segmento, separado por `focus.offset`, en el aire del carril (`segmented-button.padding`, que se hace de 4 para que quepa), y da 5,47:1 y 5,52:1 contra el carril. Por dentro no valdría: sobre el relleno de marca, `focus.color.default` es el mismo azul (1,00:1 en los dos temas).
- Lo de delante no es una parte que se pulse aparte: el área es el segmento entero, como sin él.
- Comprobado con `validar.mjs` y con una sonda aparte (`03 …/Componentes/segmented-button/sondas/sonda-contraste.py`), con la misma fórmula, que lee los tokens de componente de la propuesta y tiene dos controles positivos con cifras ya publicadas (2,82:1 de `action.primary.bg.default` en Coppel Dark y las del icono del BottomNavItem, `bottom-nav.guia.md:118`). No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

### En Web

- **Nivel WCAG:** AA · **Rol:** `radiogroup`, con `aria-label` o `aria-labelledby`.

**Interacción con teclado**

- Tab entra en el grupo por el segmento elegido (los demás llevan `tabindex="-1"`) y la siguiente pulsación sale del grupo.
- Flecha izquierda y derecha (y arriba y abajo): el segmento anterior y el siguiente, en círculo, y lo eligen al llegar. Saltan los deshabilitados.
- Espacio elige el segmento con foco si no lo está.

**Lector de pantalla**

- Se anuncia «Plazo, grupo de opciones», y cada segmento, «12 meses, $1,250 al mes, botón de opción, seleccionado, 2 de 4».
- Un segmento de icono se anuncia por su `data.label`: el icono lleva `aria-hidden="true"`.
- Con un icono o un logotipo delante de la etiqueta, el segmento se anuncia por su etiqueta y su detalle: lo de delante lleva `aria-hidden="true"`.

## Reglas: siempre y nunca

### Siempre

- Para elegir un valor entre dos y cinco opciones cortas y homogéneas que se ven todas a la vez, fuera de un formulario: un plazo, un monto predefinido, una forma de entrega.
- Con un segmento siempre elegido al entrar: el valor por defecto que fija quien diseña la pantalla.
- Etiquetas de una o dos palabras, sin punto final y del mismo tipo de dato: todas importes, todas plazos o todas formas de entrega.
- Las opciones en un orden lógico, de menor a mayor, y con el mismo nombre cada vez que se entra en la pantalla.
- config.type detail cuando un dato de cada opción ayuda a decidir, como el importe de cada plazo; config.type icon solo si cada icono se entiende sin texto.
- Un icono o un logotipo delante de la etiqueta cuando ayuda a reconocer cada opción, como una forma de entrega o un medio de pago: en todos los segmentos, y solo con dos.
- config.emphasized solo cuando elegir en este control es la acción principal de la pantalla, y como mucho uno por pantalla.
- config.fullWidth en el teléfono, cuando el componente va solo en su fila.

### Nunca

- Para filtrar lo que se ve, como el periodo de unos movimientos o el color de unos productos: eso son Tags; para cambiar entre vistas del mismo contenido, como la lista o la cuadrícula: eso es un Tabs.
- Dentro de un formulario, o con opciones largas o con descripción: eso es un RadioGroup.
- Con una sola opción o con más de cinco: con más, un Select.
- Para elegir la talla, el color o el modelo del producto que se compra: eso es un VariantSelector.
- Para encender o apagar algo: eso es un Switch.
- Para elegir varias opciones a la vez: eso son Tags.
- Para ejecutar una acción, como pagar o compartir: eso es un Button.
- Con segmentos de tipos distintos mezclados.
- Con un icono o un logotipo delante en unos segmentos y en otros no, o con más de dos segmentos con algo delante: en un teléfono no caben.
- Con un logotipo en config.type icon: un logotipo no es un nombre accesible.
- Con etiquetas que no caben ni partidas en dos líneas: la etiqueta se parte entre palabras y nunca dentro de una, así que si su palabra más larga no cabe, se acorta la etiqueta o se usa un Select.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.3.0 | 14/12/2026 | DsSegmentedButton de @coppel/dsdd/componentes, sobre SegmentGroup de Chakra UI v3 (Root, Indicator, Item, ItemText e ItemHiddenInput) con la receta del DS en lugar de sus tamaños y colores |

#### Cómo se llama cada parte del contrato

| Contrato | `DsSegmentedButton` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en `SegmentGroup.Root` |
| `bindings.value` | `value` de `SegmentGroup.Root` (controlado) |
| `config.type` | Variante `type` de la receta del DS (`text`, `detail`, `icon`); determina qué pinta cada `DsSegmentedButton.Item`: etiqueta, etiqueta + detalle, o icono con `VisuallyHidden`. Con `text` y `detail`, el `icon` o el `logo` de cada `Item` va delante de la etiqueta |
| `config.fullWidth` | Variante `fullWidth` de la receta: `display: flex; width: 100%` en `Root` y `flex: 1` en cada `Item` |
| `config.emphasized` | Variante `emphasized` de la receta del DS: el `SegmentGroup.Indicator` con el relleno `segmented-button-item.emphasized.*` |
| `accessibility.label` | `aria-label` de `SegmentGroup.Root`, o `aria-labelledby` con el id del título visible |
| `events.onValueChange` | `onValueChange(valor)`, con la cadena del `value` elegido: el DS desempaqueta el `{ value }` de `SegmentGroup.Root` |

#### Área táctil y texto

- Cada segmento: su área táctil, el segmento entero, del alto del carril (`segmented-button.height`) menos dos veces su relleno (`segmented-button.padding`) y su borde, o más con la etiqueta en dos líneas; nunca menos de 24 × 24 px.
- Las áreas no se pisan: los segmentos van seguidos, con `segmented-button.gap` entre ellos.
- La etiqueta que no cabe se parte en dos líneas, entre palabras: `white-space: normal`, `text-align: center`, sin `hyphens`, y `overflow-wrap: anywhere` como red de seguridad: si una palabra no cabe sola, se parte antes que recortarse o salirse del carril (la guía manda acortar esa etiqueta). El segmento lleva `min-height` (el alto del carril menos su relleno y su borde) en lugar de un alto fijo y `padding-block` de `segmented-button.padding-vertical`, y la rejilla de segmentos estira todos al más alto (`align-items: stretch`), así que el carril crece con ellos. El icono o el logotipo de delante, centrado en el alto de la etiqueta (`align-items: center`). Con `type` `detail`, la etiqueta se parte igual y el detalle sigue en una línea debajo.
- El texto crece si aumenta el tamaño de letra del navegador; el segmento crece con él y, si la etiqueta o el detalle no caben en una línea, pasan a la segunda dentro de su segmento. Nunca `text-overflow: ellipsis` ni `flex-wrap` en la fila.

#### Reglas de la plataforma

- Marcado (lo pone Chakra, sobre el grupo de radios de Ark UI): `role="radiogroup"` en `SegmentGroup.Root`, un `input type="radio"` oculto en cada segmento (`SegmentGroup.ItemHiddenInput`) y `data-state="checked"` en el elegido.
- La caja del elegido es `SegmentGroup.Indicator`, con el fondo y el borde de `segmented-button-item.selected.*` (o el relleno de `segmented-button-item.emphasized.*`), y se desliza al segmento elegido en `segmented-button.transition-duration` con `segmented-button.transition-easing`; sin movimiento con `prefers-reduced-motion`.
- El carril es el `SegmentGroup.Root`, con el fondo, el borde y las esquinas de `segmented-button.*`.
- Los colores y las medidas salen de los tokens `segmented-button.*` y `segmented-button-item.*`; nunca el `colorPalette` ni los tamaños de Chakra.
- Si elegir lleva a otra página o cambia lo que se ve, no es un SegmentedButton: son enlaces o un Tabs.

## Ejemplos de uso

#### Plazo, con texto de detalle

```tsx
import { DsSegmentedButton } from '@coppel/dsdd/componentes'

const plazos = [['6', '6 meses', '$2,400 al mes'], ['12', '12 meses', '$1,250 al mes'], ['18', '18 meses', '$870 al mes'], ['24', '24 meses', '$680 al mes']]

<DsSegmentedButton type="detail" aria-label="Plazo" value={plazo} onValueChange={setPlazo} data-testid="credit-term">
  {plazos.map(([valor, etiqueta, detalle]) => (
    <DsSegmentedButton.Item key={valor} value={valor} label={etiqueta} detail={detalle} data-testid={`credit-term-${valor}`} />
  ))}
</DsSegmentedButton>
```

#### Entrega, solo con iconos

El icono llega como elemento, de la biblioteca de iconos del DS (la subruta de iconos llega con CDS-T16); el `label` sigue siendo el nombre accesible de cada segmento.

```tsx
<DsSegmentedButton type="icon" aria-label="Entrega" value={entrega} onValueChange={setEntrega} data-testid="delivery">
  <DsSegmentedButton.Item value="home" label="A domicilio" icon={<IconHome />} />
  <DsSegmentedButton.Item value="store" label="En tienda" icon={<IconStore />} />
</DsSegmentedButton>
```

#### Entrega, con un icono y un logotipo delante

Con `type` `text` o `detail`, el `icon` va delante de la etiqueta, y el `logo` en su sitio: uno u otro en cada segmento, y en todos. Los dos llegan como elemento, un SVG de `[DSDD] Icons, Spots & Assets`; el logotipo, en su versión compacta y con sus colores, y con las dos versiones (`onLight` y `onDark`): el DS pinta la de fondo oscuro sobre el relleno de marca y en Coppel Dark.

```tsx
<DsSegmentedButton type="detail" aria-label="Entrega" value={entrega} onValueChange={setEntrega} data-testid="delivery">
  <DsSegmentedButton.Item value="home" label="A domicilio" detail="Llega mañana" icon={<IconHome />} data-testid="delivery-home" />
  <DsSegmentedButton.Item value="store" label="En tienda" detail="Recoge hoy" logo={{ onLight: <LogoCoppel version="secondary" color="blue" />, onDark: <LogoCoppel version="secondary" color="white" /> }} data-testid="delivery-store" />
</DsSegmentedButton>
```

## Traducción a Figma

Component set `SegmentedButton`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `type` | variante | `text` · `detail` · `icon` | `config.type` |
| `fullWidth` | variante | `false` · `true` | `config.fullWidth` |
| `emphasized` | variante | `false` · `true` | `config.emphasized` |
| `value` | variante | valores de ejemplo | `bindings.value` |

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `segmented-button`: 22 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 13/12/2026 · **La frontera, como Lyft: solo elegir** (responsable del DSDD, 13/12/2026). El SegmentedButton elige un valor entre dos y cinco opciones cortas y homogéneas a la vista, como alternativa al RadioGroup y al Select; no filtra, no navega ni cambia el contenido de la pantalla: cambiar de vista es del Tabs y filtrar, del Tag, como ya decían `tabs.guia.md` y `tag.guia.md` (responsable del DSDD, 13/12/2026, «Filtrar = Tag»: Lyft manda filtrar a Tabs, el DSDD no). Es la definición y el árbol de decisión de Lyft («A better segmented control», Lyft Product Language): su sistema permitía las dos cosas y los equipos acabaron con 14 controles segmentados distintos en 10 productos, por la confusión entre elegir y navegar. **No se adopta la postura de designsystems.surf y de Carbon** (el control segmentado también cambia la vista o filtra el mismo contenido, el «content switcher» de Carbon) por ese motivo: dos componentes que hacen lo mismo se separan con el primer cambio. La decisión del 20/11/2026 «Cambiar de vista no es elegir un valor» de `tabs.guia.md` sigue valiendo.
- 13/12/2026 · **Los ejemplos: un plazo, un monto predefinido, una forma de entrega** (responsable del DSDD, 13/12/2026). Los casos de periodo, lista o cuadrícula y tipo de gráfico no son suyos: el periodo filtra (Tag), y la lista o cuadrícula y el tipo de gráfico cambian de vista (Tabs). Las pantallas concretas de Coppel van a `openQuestions`.
- 13/12/2026 · **Los cuatro estilos de Lyft** (aprobados por el responsable del DSDD, 13/12/2026), con dos propiedades y no con una variante de cuatro valores (regla 30 de /dsdd): `config.type` (`text`, `detail`, `icon`) dice qué enseña cada segmento, y `config.emphasized`, cómo se marca el elegido. Son dos preguntas distintas: el énfasis primario se puede querer con detalle o con icono, y con una sola lista habría que repetir cada tipo con y sin énfasis. Las dos van en el padre, no en cada segmento, para que el grupo sea homogéneo. `type` y `emphasized` están en la lista de variantes de Figma (`VARIANTES`).
- 13/12/2026 · **El texto con detalle, dentro de la regla 2.** Una segunda línea más pequeña (`font-size.body.sm`, 12 px, con el peso del texto corrido) con el dato que ayuda a decidir: Lyft enseña el importe de cada porcentaje de propina, y aquí el de cada plazo. El detalle cumple el 4,5:1 del texto normal porque es de 12 px, en los dos temas. El alto lo da el contenido.
- 13/12/2026 · **El énfasis primario, dentro de la regla 2.** El elegido relleno del color de marca, solo cuando elegir en el control es la acción principal de la pantalla y como mucho uno por pantalla: en todas partes, competiría con el Button principal. El relleno es la familia de selección de /dsdd, `action.secondary.border.*` con `text.body.inverse`: `action.primary.bg.*` contra el carril da 3,62, 2,48 y 1,68 en Coppel Dark y no llega al 3:1 de WCAG 1.4.11. Sin ninguna pantalla de Coppel que lo pida todavía (`openQuestions`).
- 13/12/2026 · **El carril, con fondo `surface.background.subtle` y no `field.bg.default`.** el responsable del DSDD pidió el fondo y el borde de un campo, como Lyft, pero `field.bg.default` es el mismo color que `surface.raised` en los dos temas (1,00:1) y la caja del elegido no se vería. `surface.background.subtle` es el fondo del campo de solo lectura (`text-field.box.bg.read-only`), un carril hundido como el gris de Lyft, y el borde sí es el de los campos, `field.border.strong`. En Coppel Dark ese fondo coincide con el de la página: el carril lo dibuja su borde, con 5,17:1.
- 13/12/2026 · **El elegido, una caja de superficie con borde**, como Lyft: `surface.raised` con `field.border.strong`. La caja y el carril solo se separan 1,28:1, así que lo que marca la elección es el borde, con 4,15:1 y 4,04:1 o más (la sonda de la propuesta). Sin elegir, el texto va en `text.body.secondary`, apagado, como en Lyft; con el cursor, en el color del texto.
- 13/12/2026 · **Distinto del Tabs en selección, forma y movimiento** (Lyft separó los dos así). Selección: una caja dentro del carril, no una línea debajo. Forma: un contenedor con borde y las esquinas de un campo (`rounded.sm`), no una fila sin caja como el Tabs ni una píldora como el Tag. Movimiento: la caja se desliza de un segmento a otro con `motion.easing.enter`; el indicador del Tab no se desliza, cambia en su sitio en `motion.duration.fast`.
- 13/12/2026 · **Se construye en las tres plataformas, de marca e igual en las dos apps** (responsable del DSDD, 13/12/2026; criterio del 29/11/2026). Ni `UISegmentedControl`, ni `Picker` con `pickerStyle(.segmented)`, ni el `SegmentedButton` de Material 3 tal cual: se pinta con los tokens del DSDD.
- 13/12/2026 · **Selección única, siempre una elegida.** Lo comparten Lyft, designsystems.surf, Carbon y Primer. La selección múltiple son Tags (`tag.guia.md`), que ya marcan varios valores de un conjunto.
- 13/12/2026 · **De dos a cinco segmentos.** Es el rango de Lyft, designsystems.surf, Primer (con texto), Compose y Flutter. Con uno no hay nada que elegir; con más de cinco, un Select.
- 13/12/2026 · **Todos del mismo tipo, sin mezclar** (Lyft, designsystems.surf, Carbon, Primer, Apple). Un grupo mixto obliga a leer dos códigos a la vez. ~~Tampoco icono y texto en el mismo segmento: el ancho de un teléfono no lo aguanta con cinco.~~ Sustituida el 14/12/2026 por «Un icono o un logotipo delante de la etiqueta», más abajo: lo pidió el equipo, y el ancho se resuelve con un límite de dos segmentos.
- 13/12/2026 · **Mismo ancho para todos** (Carbon, Apple): el del segmento más ancho, o el reparto a partes iguales con `config.fullWidth`. Segmentos de anchos distintos parecen de importancia distinta, y la caja cambiaría de tamaño al deslizarse.
- 13/12/2026 · **Un solo alto, el de un campo `md`** (`size.control.md`), sin `config.size`: va junto a los campos y los botones de una pantalla. Los tamaños pequeños de Carbon y Primer son para barras de herramientas, donde el control filtra o cambia la vista: aquí eso es del Tabs. En las apps el área táctil crece hasta la mínima sin que crezca el control, como en el IconButton.
- 13/12/2026 · **Estrecho, no se parte ni se recorta.** Primer pasa a solo iconos o a un menú y Carbon a iconos; aquí el componente no cambia de forma solo, porque la forma es decisión de quien diseña la pantalla: ~~si no caben las etiquetas, se acortan o se usa un Select~~ Sustituida el 14/12/2026 por «La etiqueta, en dos líneas si no cabe en una», más abajo: primero se parte la etiqueta, y solo si ni así cabe se acorta o se usa un Select. Con texto grande, la etiqueta pasa a dos líneas dentro de su segmento (WCAG 1.4.4 y 1.4.10) y la fila sigue entera.
- 13/12/2026 · **Segmento deshabilitado, sí; el elegido, nunca** (designsystems.surf, Carbon, React Aria). Si se enseña deshabilitado o no se enseña lo decide el negocio (`openQuestions`); la regla es que la pantalla diga por qué.
- 13/12/2026 · **Semántica de grupo de radios (`radiogroup` y `radio`), con flechas.** Es la de una elección única: anuncia cuántas opciones hay («2 de 4»), deja una sola parada de Tab y elige al llegar con las flechas. `tablist` promete un panel que no existe, y los botones con `aria-pressed` anuncian interruptores independientes. Es la semántica del VariantSelector y la SelectionCard del DSDD, la del `SegmentGroup` de Chakra UI v3 y la de las filas de selección única de Compose (`Role.RadioButton`).
- 13/12/2026 · **El segmento no es un Button ni un IconButton**, ni los compone (regla 31 de /dsdd): es una pieza del SegmentedButton, con su propio rol (`radio`), y no se usa suelto. Por eso es un hijo con `partOf` y lleva sus tokens (`segmented-button-item.*`). `dsdd-composicion-fuente.mjs` no lo acerca a ningún Button ni IconButton: acerca `segmented-button-item.emphasized` al FloatingActionButton y al PaginationItem elegido (10/13) y al indicador del BottomNavItem (6/6), porque usan el relleno de selección de /dsdd, y `segmented-button-item.unselected` a la cabecera del AccordionItem y a la TableHeaderCell (13/17), y al Tab sin elegir (7/7), porque es el fondo transparente con el sombreado sutil de lo que se pulsa sin relleno. Es el mismo rol, no la misma pieza.
- 13/12/2026 · **El anillo de foco, por fuera del segmento**, en el aire del carril, que por eso es de `spacing.4` (`focus.width` más `focus.offset`). Por dentro, sobre el relleno de marca, `focus.color.default` sería invisible: es el mismo azul en los dos temas. Por fuera cae sobre el carril, con 5,47:1 y 5,52:1, y sobre el relleno lateral del vecino, sin tapar su texto.
- 13/12/2026 · **El mismo peso elegido o no** (`font-weight.label`): cambiar a otro peso al elegir ensancharía la etiqueta.
- 13/12/2026 · **Los iconos son `home` y `store`**, de la librería (`[DSDD] Icons, Spots & Assets`), para la entrega a domicilio o en tienda. Si se entienden sin texto está en `openQuestions`; si hay duda, el ejemplo va con texto.
- 14/12/2026 · **Un icono o un logotipo delante de la etiqueta** (lo pidió el equipo el 14/12/2026, con «[camión] Domicilio» y «[logo] Coppel Collect» con el detalle «Recoge en tienda»). Con `config.type` `text` o `detail`, cada segmento puede llevar delante de la etiqueta un icono (`data.icon`) o un logotipo (`data.logo`), como la etiqueta con icono del Button y el segmento con icono y texto de Material 3 y de Spectrum. Es un añadido y no cambia nada de lo publicado: `config.type` `icon` sigue siendo el icono solo, con la etiqueta como nombre accesible. No es un cuarto valor de `config.type`: lo de delante se combina con `text` y con `detail`, y un valor más obligaría a repetir cada uno con y sin icono (la misma razón por la que `config.emphasized` es una propiedad aparte).
- 14/12/2026 · **El icono de delante reutiliza `data.icon`**, y no es un `data.leadingIcon` nuevo: es el mismo icono de la librería en el mismo segmento, y lo que cambia es su sitio según `config.type`. Con un nombre nuevo, un segmento podría llevar los dos y habría que prohibirlo con otra regla. El icono solo sigue en `segmented-button.icon-size` (20); el de delante, en `segmented-button.leading.icon-size` (16), el del Button `md`, que lleva la misma letra de 14: un icono de 20 junto a una etiqueta de 14 pesa más que ella.
- 14/12/2026 · **El logotipo, en el sitio del icono y nunca con él** (responsable del DSDD, 14/12/2026: «Sí, también logotipos»). Es una instancia de `[DSDD] Icons, Spots & Assets` › Logos (regla 14 de /dsdd), en su versión compacta: la apilada (`logo / coppel` `version=secondary`, 2,16:1), el símbolo (`logo / coppel-symbol`, 2,24:1) o el sello de un medio de pago (`payment / metodos-de-pago`, 1,45:1), nunca la horizontal (`logo / coppel` `version=primary`, 4,83:1; `logo / coppel-pay`, 6,96:1), que no cabe: a 16 de alto mide 77 de ancho y, con dos segmentos en 360 dp, deja 42 px de etiqueta, en los que no cabe ninguna real. Los ejemplos usan el logo de Coppel apilado (responsable del DSDD, 14/12/2026: «usa el logo de coppel por ahora») hasta que llegue el de Coppel Collect, que no está en la librería. Mide de alto `segmented-button.logo.height`, el mismo que el icono de delante, para que en un grupo con icono en un segmento y logotipo en otro las etiquetas queden a la misma altura; el ancho sale de sus proporciones, como el logo del TopBar. Lo excluyente lo comprueba la restricción del SegmentedButtonItem (`data.logo` exige que no haya `data.icon`). No vale con `config.type` `icon`: sin etiqueta visible, un logotipo no dice qué se elige.
- 14/12/2026 · **El logotipo no se tiñe y es decorativo.** Conserva sus colores de marca en reposo, con el cursor, al pulsar y elegido, y no cambia con el énfasis primario: «Mismo color» para todas las opciones (responsable del DSDD, 14/12/2026), sin un color por opción. Sobre el relleno de marca del énfasis primario y en Coppel Dark va su versión para fondo oscuro de la librería (`color=white`, el nombre en blanco con los círculos amarillos, o, en los conjuntos que no la tienen, como el símbolo, `color=positive`, la blanca entera; `negative` es la negra, comprobado en la librería el 14/12/2026), como el logo del TopBar en Coppel Dark: se cambia de versión, no de color. Deshabilitado, baja a `segmented-button-item.logo.disabled-opacity` (`opacity.disabled`), como la muestra del Tag: un logotipo no tiene color de deshabilitado. Lleva `aria-hidden`: la etiqueta se ve y es el nombre accesible, y anunciar la marca repetiría el nombre.
- 14/12/2026 · **Todos con algo delante o ninguno; icono y logotipo, mezclados, sí.** Un segmento con icono junto a otro sin nada parece de otra importancia, como un segmento más ancho. El icono y el logotipo cumplen la misma función, reconocer la opción, y miden lo mismo de alto: el ejemplo del equipo los mezcla. La regla es del grupo, entre varios segmentos, así que va en `rules` y no en `constraints`, que comprueban un solo componente.
- 14/12/2026 · **Con detalle, el icono va solo a la altura de la etiqueta**, como en el ejemplo del equipo, y el detalle, centrado debajo de ella. Un icono a la altura de la etiqueta y del detalle crecería con el detalle y dejaría de medir lo que en los segmentos de texto; el detalle es un dato de la opción y no necesita otro dibujo.
- 14/12/2026 · **Dos segmentos con algo delante, no más.** Medido en Chrome con la letra de la etiqueta (`sondas/sonda-cabe.mjs` de la propuesta), lo de delante cuesta por segmento `segmented-button.leading.icon-size` más `segmented-button.leading.gap` (24) con un icono, y 19 más con el logo de Coppel apilado (35 de ancho a 16 de alto; el símbolo, 36). En un teléfono de 360 dp, con los dos márgenes de 16 (328 útiles), caben dos segmentos con etiquetas de hasta 103 px con icono (dos palabras como «A domicilio», 81) y tres con etiquetas de hasta 50 px (una palabra corta, como «Tienda»); cuatro, solo con etiquetas de 23 px, que no existen. Con el logo de Coppel apilado delante son 84 px con dos y 31 con tres. En 320 px, el ancho de WCAG 1.4.10, con los márgenes de 12, son 87 px con dos y 39 con tres con icono, y 68 y 20 con el logo. Con tres, ninguna etiqueta real cabe en 320 y en 360 solo una palabra corta con icono, así que el límite son dos: tres dependería del ancho de cada etiqueta, y una regla que hay que medir en cada pantalla no se cumple. Con la etiqueta en dos líneas (decisión siguiente) lo que tiene que caber en una línea es su palabra más larga, y el límite no sube: con tres segmentos quedan 50 px por línea con icono y 31 con el logo en 360 dp (solo «En tienda» con icono, partida en «En» y «tienda»), y 39 y 20 en 320, donde no cabe ninguna de las medidas («Envío» mide 40). Con dos, en cambio, caben las de dos palabras que en una línea no: «Coppel Collect» (105 entera, 52 su palabra más larga) y «Crédito Coppel», en 360 y en 320; y el ejemplo del equipo, «Domicilio» con icono y «Coppel Collect» con el logo y el detalle «Recoge en tienda», cabe en 328 y en 296. Sin nada delante, el límite sigue siendo el de siempre: si no caben, se acortan las etiquetas o se usa un Select.
- 14/12/2026 · **La etiqueta, en dos líneas si no cabe en una** (responsable del DSDD, 14/12/2026: «no importa si es Collect o cualquier otra palabra, lo que importa es que se pueda poner un label. Si una palabra no cabe valoremos el salto de línea para poner 2 palabras»). Sustituye a «Estrecho, no se parte ni se recorta» del 13/12/2026 en lo que toca a la etiqueta; la fila de segmentos sigue sin partirse. Se parte solo cuando no cabe, entre palabras y nunca dentro de una (sin guiones), y como mucho en dos líneas, porque la etiqueta es de una o dos palabras; nunca se recorta. El texto partido va centrado, y el icono o el logotipo de delante, centrado en el alto de las dos líneas: es de la etiqueta entera, no de su primera línea. El segmento crece de 30 a 46,4 (dos líneas de 18,2, `segmented-button.padding-vertical`, `spacing.4`, encima y debajo, y su borde; medido con `sondas/sonda-cabe.mjs` y en el site), y todos los del grupo se igualan al más alto: el carril pasa de 40 a 56,4. El alto mínimo sigue siendo `segmented-button.height`: con una línea, 18,2 de texto, 8 de aire y 2 de borde no llegan a los 30 del segmento, y el token no se nota. El interlineado es el de siempre, `line-height.label` (1,3), y no hace falta otro. Con `config.type` `detail` la etiqueta también se parte y el detalle sigue en una línea debajo: tres líneas, 66 de segmento y 76 de carril. El ejemplo del equipo es justo ese («Coppel Collect» con «Recoge en tienda»), así que prohibirlo devolvería el problema; el detalle es un dato corto y, si no cabe en una línea, se acorta. El área que se pulsa es el segmento entero y nunca baja: con dos líneas crece con él. Red de seguridad: si aun así una palabra no cabe sola en el segmento (una etiqueta que la pantalla no acortó, o la letra ampliada por la persona, WCAG 1.4.4), se parte por donde quepa antes que recortarse o salirse del carril, y entonces puede pasar de dos líneas; no es diseño, y esa etiqueta se acorta. Es la única vez que se parte una palabra.
- 13/12/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.

## Preguntas abiertas

- ¿En qué pantallas de Coppel se elige hoy un valor entre dos y cinco opciones cortas (el plazo de un crédito o de un abono, un monto predefinido de recarga o de abono, la forma de entrega) y cuál viene elegido al entrar?
- En el plazo de un crédito, ¿qué dato va en el detalle de cada segmento (la mensualidad, el total a pagar) y con qué formato legal tiene que enseñarse?
- ¿Hay alguna pantalla donde elegir en el SegmentedButton sea la acción principal, para el énfasis primario, o se queda sin uso hasta que la haya?
- Cuando el monto no está entre las opciones, ¿se ofrece «Otro monto» junto al componente (un Link o un Button que abre un NumberField), como el «Custom tip» de Lyft?
- Si una opción no se puede elegir (un plazo que no aplica al importe), ¿se enseña deshabilitada con su explicación, o no se enseña?
- ¿Dónde está el logotipo de Coppel Collect? No está en la página Logos de [DSDD] Icons, Spots & Assets (14/12/2026): queda pendiente de que llegue el recurso, sin inventarlo; hasta entonces, los ejemplos usan logo / coppel en su versión apilada (responsable del DSDD, 14/12/2026).

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/12/2026 | Beta | Primera versión (CDS-T126): elige un valor, como Lyft, con sus cuatro estilos; de marca e igual en las tres plataformas |
| 0.2.0 | 14/12/2026 | Beta | Implementado en web: DsSegmentedButton.jsx, receta segmented-button.mjs, historias, cobertura y guía actualizada (CDS-T116 F5, tanda T3) |
| 0.3.0 | 14/12/2026 | Beta | Contrato 0.2.0: un icono o un logotipo delante de la etiqueta con `type` `text` o `detail` (props `icon` y `logo` de `DsSegmentedButton.Item`), solo con dos segmentos; la etiqueta en dos líneas, entre palabras, si no cabe; tokens `segmented-button.leading.*`, `segmented-button.logo.height` y `segmented-button.padding-vertical` |

## Contrato completo · JSON

Contenido íntegro de `componentes/segmented-button/segmented-button.contrato.json`, con SHA-1 `8a3d96a558292a8361b1aafc56789e5708d2d80d`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.3.0",
  "id": "segmented-button",
  "name": "SegmentedButton",
  "version": "0.2.0",
  "category": "inputs",
  "description": "Elige un valor entre dos y cinco opciones cortas y homogéneas que se ven todas a la vez, como un plazo o un monto, como alternativa al RadioGroup y al Select. No filtra, no navega ni cambia el contenido de la pantalla.",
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
      "description": "El contenedor de los segmentos, con aspecto de campo: un carril con el fondo segmented-button.bg, el borde de campo segmented-button.border y las esquinas de un campo, que deja segmented-button.padding de aire por dentro. Mide lo que sus segmentos, o todo el ancho con config.fullWidth, y su fila de segmentos nunca se parte en varias: una etiqueta que no cabe se parte ella, en dos líneas, y el carril crece. Con nombre accesible (accessibility.label)."
    },
    {
      "name": "items",
      "kind": "slot",
      "required": true,
      "interactive": true,
      "description": "De dos a cinco segmentos, cada uno un SegmentedButtonItem, del mismo ancho y todos del mismo tipo (config.type); con config.type text o detail, todos con un icono o un logotipo delante de la etiqueta o ninguno, y entonces son dos. Siempre hay uno elegido, el de bindings.value: una caja de superficie con borde dentro del carril, o rellena del color de marca con config.emphasized."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, credit-term)."
  },
  "data": [],
  "bindings": [
    {
      "name": "value",
      "type": "string",
      "changeEvent": "onValueChange",
      "part": "items",
      "description": "El data.value del segmento elegido. La persona lo cambia al pulsar otro segmento o al llegar a él con las flechas del teclado: se emite onValueChange con el valor nuevo, y quien usa el componente lo guarda. Siempre tiene valor: el componente nunca se queda sin uno elegido."
    }
  ],
  "config": [
    {
      "name": "type",
      "type": "enum",
      "values": [
        "text",
        "detail",
        "icon"
      ],
      "default": "text",
      "part": "items",
      "tokens": [
        "segmented-button.detail.*",
        "segmented-button.icon-size",
        "segmented-button.leading.*",
        "segmented-button.logo.*",
        "segmented-button.padding-vertical"
      ],
      "description": "Lo que enseñan todos los segmentos del grupo: text, la etiqueta; detail, la etiqueta y debajo un texto de detalle con el dato que ayuda a decidir (data.detail, como el importe de cada plazo); icon, solo el icono (data.icon), con data.label como nombre accesible, y solo si cada icono se entiende sin texto. Con text y detail, cada segmento puede llevar delante de la etiqueta un icono (data.icon) o un logotipo (data.logo): todos o ninguno."
    },
    {
      "name": "fullWidth",
      "type": "boolean",
      "default": false,
      "part": "container",
      "description": "El componente ocupa todo el ancho de su contenedor y los segmentos se lo reparten a partes iguales. Sin él, cada segmento mide lo que el más ancho."
    },
    {
      "name": "emphasized",
      "type": "boolean",
      "default": false,
      "part": "items",
      "tokens": [
        "segmented-button-item.emphasized.*"
      ],
      "description": "Énfasis primario: el segmento elegido va relleno del color de marca en lugar de la caja de superficie. Solo cuando elegir en este control es la acción principal de la pantalla, y como mucho uno por pantalla."
    }
  ],
  "state": [],
  "interactions": {},
  "accessibility": {
    "role": "radiogroup",
    "keyboard": [
      "navigate",
      "select"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "required": true,
        "part": "container",
        "description": "Nombre accesible del grupo, que dice qué se elige («Plazo», «Monto de la recarga», «Entrega»). Si encima hay un título visible que lo dice, se toma de él."
      }
    ]
  },
  "events": [
    {
      "name": "onValueChange",
      "type": "event",
      "payload": "string",
      "description": "Se emite al elegir un segmento que no es el elegido, con su data.value: al pulsarlo o al llegar a él con las flechas del teclado. Es el aviso de cambio de bindings.value. No se emite al pulsar el que ya está elegido ni uno con state.disabled."
    }
  ],
  "constraints": [],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para elegir un valor entre dos y cinco opciones cortas y homogéneas que se ven todas a la vez, fuera de un formulario: un plazo, un monto predefinido, una forma de entrega.",
      "Con un segmento siempre elegido al entrar: el valor por defecto que fija quien diseña la pantalla.",
      "Etiquetas de una o dos palabras, sin punto final y del mismo tipo de dato: todas importes, todas plazos o todas formas de entrega.",
      "Las opciones en un orden lógico, de menor a mayor, y con el mismo nombre cada vez que se entra en la pantalla.",
      "config.type detail cuando un dato de cada opción ayuda a decidir, como el importe de cada plazo; config.type icon solo si cada icono se entiende sin texto.",
      "Un icono o un logotipo delante de la etiqueta cuando ayuda a reconocer cada opción, como una forma de entrega o un medio de pago: en todos los segmentos, y solo con dos.",
      "config.emphasized solo cuando elegir en este control es la acción principal de la pantalla, y como mucho uno por pantalla.",
      "config.fullWidth en el teléfono, cuando el componente va solo en su fila."
    ],
    "never": [
      "Para filtrar lo que se ve, como el periodo de unos movimientos o el color de unos productos: eso son Tags; para cambiar entre vistas del mismo contenido, como la lista o la cuadrícula: eso es un Tabs.",
      "Dentro de un formulario, o con opciones largas o con descripción: eso es un RadioGroup.",
      "Con una sola opción o con más de cinco: con más, un Select.",
      "Para elegir la talla, el color o el modelo del producto que se compra: eso es un VariantSelector.",
      "Para encender o apagar algo: eso es un Switch.",
      "Para elegir varias opciones a la vez: eso son Tags.",
      "Para ejecutar una acción, como pagar o compartir: eso es un Button.",
      "Con segmentos de tipos distintos mezclados.",
      "Con un icono o un logotipo delante en unos segmentos y en otros no, o con más de dos segmentos con algo delante: en un teléfono no caben.",
      "Con un logotipo en config.type icon: un logotipo no es un nombre accesible.",
      "Con etiquetas que no caben ni partidas en dos líneas: la etiqueta se parte entre palabras y nunca dentro de una, así que si su palabra más larga no cabe, se acorta la etiqueta o se usa un Select."
    ]
  },
  "openQuestions": [
    "¿En qué pantallas de Coppel se elige hoy un valor entre dos y cinco opciones cortas (el plazo de un crédito o de un abono, un monto predefinido de recarga o de abono, la forma de entrega) y cuál viene elegido al entrar?",
    "En el plazo de un crédito, ¿qué dato va en el detalle de cada segmento (la mensualidad, el total a pagar) y con qué formato legal tiene que enseñarse?",
    "¿Hay alguna pantalla donde elegir en el SegmentedButton sea la acción principal, para el énfasis primario, o se queda sin uso hasta que la haya?",
    "Cuando el monto no está entre las opciones, ¿se ofrece «Otro monto» junto al componente (un Link o un Button que abre un NumberField), como el «Custom tip» de Lyft?",
    "Si una opción no se puede elegir (un plazo que no aplica al importe), ¿se enseña deshabilitada con su explicación, o no se enseña?",
    "¿Dónde está el logotipo de Coppel Collect? No está en la página Logos de [DSDD] Icons, Spots & Assets (14/12/2026): queda pendiente de que llegue el recurso, sin inventarlo; hasta entonces, los ejemplos usan logo / coppel en su versión apilada (responsable del DSDD, 14/12/2026)."
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/segmented-button/segmented-button.contrato.json` | `8a3d96a558292a8361b1aafc56789e5708d2d80d` |
| `componentes/segmented-button/segmented-button.guia.md` | `e1357b44cd2e9a7a454079d4badf45f6d4aaf687` |
| `componentes/segmented-button/segmented-button.web.md` | `6a5857ebddf99874c14fef5d4ddad78bddfac7a2` |
| `tokens/componentes/segmented-button.tokens.json` | `5b2d9a918fdb5a4bea12c60458b2594517a3d2c3` |
| `componentes/segmented-button-item/segmented-button-item.contrato.json` | `9b50209277230fde4c144092b7cbcbfa9d7257b3` |
| `componentes/segmented-button-item/segmented-button-item.guia.md` | `b1aedcd358cf05e8de0876b954a8093d5c8b7076` |
| `componentes/segmented-button-item/segmented-button-item.web.md` | `9df61e41efa1d3b3f1ec53784d8cdcea10cc82de` |
| `tokens/componentes/segmented-button-item.tokens.json` | `cf0a6cf053f02c6e0a1dda0cbe36bcd97926e597` |
