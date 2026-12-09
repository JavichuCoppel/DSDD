# Norma del contrato

**Lo que todo contrato tiene que cumplir.** El site y el validador aplican estas reglas: lo que las incumpla sale en la página de
Validación. La anatomía en partes sale de la sesión de arquitectura del 27/10/2026. El formato JSON y la guía aparte están en vigor
desde el 11/11/2026, y la API ordenada por quién controla cada valor la decidió el responsable del sistema de diseño el
12/11/2026, tras una investigación de cómo lo hacen otros sistemas (Adobe Spectrum, Material, las guías de Compose y
SwiftUI, React Aria). Los nombres nativos de cada plataforma los confirma el equipo de desarrollo en sus documentos. Qué es una spec,
qué es el contrato y qué secciones lleva cada spec: la página [Specs y contratos](#/fuente-de-verdad/specs-y-contratos). El porqué de
cada decisión, en el registro del proceso: `01 Metodología de trabajo/Procesos/Specs y contratos de componentes/`.

**La API del contrato se ordena por quién controla cada valor:** lo define el diseño, lo da quien usa el componente, lo cambia la
persona, lo pone la plataforma o lo avisa el componente. Es el criterio que comparten React, Compose y SwiftUI, y por eso cada
parte se traduce igual en las tres plataformas. Todo contrato lleva estas partes, en este orden. Una propiedad que no encaja en
ninguna es una señal de que el contrato está mal planteado, y el validador la rechaza.

| Parte | La controla | Qué es | Ejemplo en un campo de texto |
|---|---|---|---|
| `anatomy` | el diseño | Las **partes con nombre** del componente. Son las que señala la vista previa, las que reaccionan en `interactions` y las que pinta cada propiedad con `part`. | `label` · `field` · `helper-text` · `error-text` |
| `componentId` | quien lo usa | El identificador que cada **instancia** recibe para los tests: `data-testid` en web, `testTag` en Compose, `accessibilityIdentifier` en iOS. No es el nombre del componente ni se anuncia al lector de pantalla. | `credit-email` |
| `data` | quien lo usa | Lo que el componente **muestra o lleva**: textos e iconos, con la parte que pintan (`part`), y los datos que no se pintan, sin `part`, como el valor que identifica una opción. | `label` · `placeholder` · `supportingText` · `errorText` · `value` |
| `bindings` | la persona; lo guarda quien lo usa | Lo que **cambia la persona**, con el evento que avisa del cambio. Es el `Binding` de SwiftUI, el state hoisting de Compose y el `value` + `onChange` de React. | `value` ↔ `onValueChange` |
| `config` | quien lo usa | **Cómo es**: enumerados y booleanos que eligen la apariencia o un comportamiento fijo, con sus grupos de tokens, y listas de textos que pone quien lo usa (desde la norma 1.2.0) o de números (desde la 1.5.0). | `size` · `inputType` |
| `state` | quien lo usa | **En qué situación está**, siempre declarado y nunca deducido, y **qué anula** mientras dura (`overrides`). | `invalid` · `disabled` · `readOnly` |
| `interactions` | la plataforma | Lo que pasa **al tocarlo**, por parte: `hover` · `press` · `focus` · `keyboard-focus`. Por eso no va en `state`. | `field`: `hover`, `focus` |
| `accessibility` | quien lo usa | **Lo que se anuncia**: el rol, las intenciones de teclado y la etiqueta o pista que se añaden a las nativas. | rol `textbox` · `hint` |
| `events` | el componente | **Qué avisa** a quien lo usa, y con qué dato (`payload`). | `onValueChange` · `onBlur` |
| `validation` | quien lo usa | Solo en campos: qué comprueba, cuándo enseña el error, qué estado activa y qué texto lo explica. | `required` · `maxLength`, al salir |
| `constraints` | la norma | **Reglas entre propiedades** que comprueba una máquina: cuándo, qué exige, su gravedad y el mensaje. | `state.invalid` exige `data.errorText` |

`bindings`, `constraints` y `state` pueden ir vacías; `validation` solo existe en los campos (`category: inputs`).

**Dentro de cada parte, las propiedades van en el orden en que se usa el componente** (decisión del responsable del sistema de
diseño, 13/11/2026):

- **`data`**, en el orden de la anatomía, es decir, de lectura: primero lo que no se pinta (sin `part`, como el `value` de una
  opción) y después por su `part`, de arriba abajo y de izquierda a derecha. En un campo: `label`, `leadingIcon`, `prefix`,
  `placeholder`, `suffix`, `trailingIcon`, `helperText`, `errorText`. El validador lo comprueba (`C-ORDEN`).
- **`config`**: el tipo o la variante, el tamaño, la forma (filas, orientación, etiqueta oculta), los interruptores en el orden de la
  anatomía (`clearable`, `showCounter`) y al final la validación (`required`, `minLength`, `maxLength`, `pattern`) y el autocompletado.
- **`state`**: primero lo que dice el valor (`checked`, `selected`, `loading`), después el aviso y el error (`warning`, `invalid`) y al final
  `readOnly` y `disabled`.
- `config` y `state` también los comprueba `C-ORDEN`, por grupos: lo que no es tipo, tamaño, interruptor, validación ni autocompletado
  cuenta como forma, y en `state`, lo que no es aviso, error, `readOnly` ni `disabled` cuenta como valor.
- **La tabla `## Cómo se llama cada parte del contrato`** de cada implementación de plataforma sigue el orden del contrato:
  `componentId`, `data`, `bindings`, `config`, `state`, `accessibility` y `events`. El validador lo comprueba (`C-ORDEN-TABLA`).

**En Figma**, un interruptor va siempre justo encima de lo que enciende (`showHelperText` encima de `helperText`). El contrato no
puede juntarlos, porque el interruptor no existe en él: lo decide la presencia del dato. En el panel van primero las propiedades de
variante (tipo, tamaño, forma, valor y estado) y después las demás, en el orden de lectura de su capa.

**El vocabulario de `interactions` es cerrado.** `press` equivale a down, active y pressed; `keyboard-focus`, a focus-visible: el
foco que se marca al llegar con el teclado. `focus` es el foco por cualquier medio, como el de un campo al tocarlo. Un botón marca
`keyboard-focus`; un campo de texto, `focus`.

**El contrato obliga y la guía explica.** `<id>.contrato.json` dice lo que el componente promete, y lo leen las máquinas: el
site, los tests, los generadores y los agentes. `<id>.guia.md` dice para qué sirve y cómo se usa, y lo leen las personas. La guía
no repite ni contradice el contrato: nombra sus propiedades (`config.variant`, `state.loading`).

## Los niveles

| Nivel | Qué es | Archivo | Pregunta que responde |
|---|---|---|---|
| Norma del contrato | Lo que todo contrato tiene que cumplir: este documento y su esquema | `_norma-contrato.md` · `../schemas/contrato.schema.json` | ¿Qué debe decir todo contrato? |
| Contrato del componente | Lo que promete un componente, igual en todas las plataformas | `<id>/<id>.contrato.json` | ¿Qué promete este componente? |
| Guía del componente | Para qué sirve y cómo se usa | `<id>/<id>.guia.md` | ¿Cuándo y cómo se usa? |
| Implementación de plataforma | Cómo se cumple el contrato en una plataforma. Puede llevar varias tecnologías. Cada documento se llama por su plataforma: Web, Android o iOS | `<id>/<id>.web.md`, `<id>/<id>.android.md`, `<id>/<id>.ios.md` | ¿Cómo se cumple aquí? |

El contrato es uno por componente: una implementación de plataforma no es otro contrato, y no añade ni cambia lo que promete.
Las partes de `anatomy` son las mismas que numera la sección `## Anatomía` de la guía: el contrato las nombra y la guía las explica.
Para no confundirlas: las **partes de la API** son `data`, `config` y las demás; las **partes del componente** son las de `anatomy`.

Plantillas, en esta carpeta: `_plantilla-contrato.json`, `_plantilla-guia.md`, `_plantilla-plataforma.md` y `_plantilla-spec.md`
(la spec que se genera; no se escribe a mano).

**Los archivos llevan el id delante y el rol detrás,** con el punto entre los dos: el guion queda para el id. El id del nombre
tiene que coincidir con el de la carpeta, o el site no lee el archivo.

## Las reglas

1. **Ningún callback vive fuera de `events`**, y **un valor que cambia la persona va en `bindings`**, con su evento de cambio,
   nunca en `state` ni en `data`.
2. **Data, config o state: ¿quién pone el valor y qué hace?** Lo que el componente muestra (textos, iconos) o lleva sin mostrar (el valor de una opción) es `data`; lo que elige
   cómo es, `config`; la situación que declara quien lo usa, `state`. No importa si va a mutar: en las tres plataformas
   cualquier parámetro puede cambiar al volver a pintar.
3. **El contrato es el mismo en web, Android e iOS.** Los nombres, los modelos y los tokens son comunes. Lo que cambia por
   plataforma (cómo se llama en la API nativa, lo que solo existe allí) va en la implementación de plataforma, nunca en el
   contrato. Un nombre nativo que no se ha comprobado se escribe «por confirmar».
4. **Para saber si algo es del contrato o de una plataforma**, pregúntese si tiene sentido en Chakra UI, en Jetpack Compose
   y en SwiftUI. Si solo tiene sentido en una, es de esa plataforma.
5. **Los colores y medidas se nombran por token**, nunca por valor. El contrato dice `button.primary.bg.default`, no `#1C42E8`.
6. **El tema es contexto, no propiedad.** Ningún contrato lleva `theme` ni nada parecido: el tema vive en los tokens semánticos, y el componente lo hereda. Si algo se ve distinto en un tema, cambia un token, no el contrato. El validador lo comprueba con `C-TEMA`.
7. **Añadir sí; renombrar o borrar, no.** Una propiedad publicada no se renombra: se añade la nueva y la antigua se
   marca como obsoleta (`deprecated`, con la versión y la que la sustituye) hasta que ninguna app la use.
8. **Un nombre no se repite en dos partes de la API**, salvo `accessibility`: `data.label` y `accessibility.label` son cosas distintas.
9. **Los booleanos se nombran con el adjetivo, sin prefijo** (`disabled`, `loading`, `dismissible`). Si una plataforma lo invierte
   (`enabled` en Compose), lo dice su documento.
10. **Todo lo que se nombra existe:** la parte de `part`, `presentWhen` e `interactions`; el evento de `changeEvent`; los destinos de
    `overrides`; las propiedades de `constraints` y de `validation`. El validador lo comprueba (`C-REF`, `C-BINDING`, `C-INTERACCION`).

## El contrato: `<id>.contrato.json`

Un objeto JSON con estos campos. El esquema `../schemas/contrato.schema.json` los describe uno a uno, y un editor de código que
lo lea avisa de los errores mientras se escribe.

| Campo | Obligatorio | Qué es |
|---|---|---|
| `$schema` | no | Ruta al esquema: `../../schemas/contrato.schema.json`. |
| `schemaVersion` | sí | Versión de esta norma con la que se escribió el contrato: `1.0.0`, `1.1.0`, `1.2.0`, `1.3.0`, `1.4.0`, `1.5.0` o `1.6.0`. Ver «Versiones de la norma». |
| `id` · `name` · `version` | sí | El id (el de la carpeta), el nombre en PascalCase y la versión SemVer del contrato. |
| `category` | sí | Una de `actions` · `containers` · `data-visualization` · `feedback` · `inputs` · `navigation` · `status` · `typography`, la lista de Adobe Spectrum. |
| `description` | sí | Una frase que empieza por un verbo. |
| `partOf` | no | Solo en un **hijo que nunca se usa suelto**, como el Radio: el id del componente del que es parte (`"partOf": "radio-group"`). Ver «Un hijo que no se usa suelto». |
| `owner` | sí | Quién responde del componente: `Equipo DSDD`, salvo que se nombre otro responsable (decisión del responsable del DSDD, 17/11/2026). |
| `platforms` | sí | Estado en web, Android e iOS: `planned` · `beta` · `stable` · `deprecated` · `not-applicable`. El site lo pinta en la ficha, la matriz y el filtro por estado; el menú y el filtro por plataforma salen de los documentos de plataforma. |
| `notApplicable` | no | El motivo, en una frase, de cada plataforma en `not-applicable`, y solo de esas (`"notApplicable": { "web": "…" }`). Ver «Un componente en varias plataformas». |
| `systemRendered` | no | En las plataformas donde el componente es el control nativo del sistema, el motivo en una frase: qué control es (`"systemRendered": { "ios": "…" }`). Desde la norma 1.4.0. Ver «Lo pinta el sistema en una plataforma». |
| `vendorRendered` | no | En las plataformas donde el componente es el widget de un proveedor externo, el motivo en una frase: qué proveedor y con qué SDK (`"vendorRendered": { "android": "Storyly, con su SDK de Android…" }`). Desde la norma 1.6.0. Ver «Lo pinta un proveedor externo». |
| La API | sí | `anatomy`, `componentId`, `data`, `bindings`, `config`, `state`, `interactions`, `accessibility`, `events` y `constraints`, aunque alguna esté vacía. `validation`, solo en los campos. |
| `content` | no | `guideline`: la página de Contenido que se aplica, por su ruta en el site: `contenido/mensajes-de-error` en un campo con `errorText` y `contenido/escritura` en el resto. Lo lleva todo componente con texto (una parte `text` o un `maxWords`); se omite si no lleva ninguno. El límite de palabras va en cada texto (`maxWords`). |
| `rules` | sí | `always` y `never`: lo de «Cuándo usarlo» y «Cuándo no usarlo» de la guía, en frases que un agente pueda seguir. Lo que una máquina puede comprobar va en `constraints`. |
| `openQuestions` | no | Lo pendiente de decidir, una pregunta por elemento. Nunca dentro de una descripción. |

Cada parte de `anatomy` lleva `name` (en inglés y con guiones, kebab-case: `container`, `label`), `kind` (`container` · `text` · `icon` ·
`control` · `indicator` · `slot`) y `description`, y si hace falta `required`, `interactive` y `presentWhen` (la propiedad que la
hace aparecer).

Cada propiedad de `data`, `config`, `state`, `accessibility.properties` y `events` lleva:

| Campo | Obligatorio | Qué es |
|---|---|---|
| `name` | sí | Nombre común a las tres plataformas, en inglés y en camelCase. Un evento empieza por `on`. |
| `type` | sí | `string` · `boolean` · `number` · `enum` (con `values`) · `icon` (un icono de la librería del DSDD) · `event` · `list` (solo en `config`, con `items`; desde la norma 1.2.0) |
| `values` | si es `enum` | Los valores posibles. |
| `default` | no | Valor por defecto. En un `enum`, uno de sus `values`; en una `list`, una lista de su tipo: de textos o, con `"items": "number"`, de números (`[]`, `[6, 12, 18]`). Una propiedad sin `default` y sin `required: true` es opcional y vacía. |
| `items` | si es `list` | El tipo de cada elemento de la lista: `string`, o `number` en una `list` de `config` desde la norma 1.5.0. |
| `required` | no | `true` si quien lo usa tiene que darla siempre. |
| `description` | sí | Una frase: para qué sirve. |
| `part` | no | La parte de `anatomy` que pinta. |
| `maxWords` | no | Solo en textos: el número máximo de palabras, si el equipo lo fija. |
| `overrides` | no | Solo en `state`: lo que anula mientras está activo. `interactions` (todas), `events.<nombre>` o `state.<nombre>`. |
| `payload` | sí, en `events` | El dato que lleva el aviso: `none` · `string` · `boolean` · `number` · `list` (una lista de textos, la de un `binding` de tipo `list`). |
| `tokens` | no | Los tokens que intervienen. |
| `tokenGroups` | no | En un `enum`, qué grupo de tokens pinta cada valor: `"secondary-neutral": "button.secondary-neutral"`. |
| `deprecated` | no | `since` y `replacedBy`: la regla 7. |

Cada valor de `bindings` lleva `name`, `type`, `changeEvent` (el evento de `events` que avisa del cambio) y `description`, y si
hace falta `values`, `default` y `part`. Su `type` es `string` · `boolean` · `number` · `enum` o **`list`**, una lista de textos para
lo que la persona elige varias veces, como las casillas marcadas de un CheckboxGroup (13/11/2026). **En `config`, una `list`** (norma 1.2.0,
15/11/2026) es una lista de textos que **pone quien usa el componente y la persona no cambia**, como los días no disponibles de un
DatePicker: por eso no va en `bindings`, que es lo que cambia la persona, ni lleva evento de cambio. Lleva `"items": "string"` y su
`default`, si lo tiene, es `[]`. **Desde la norma 1.5.0 (23/11/2026), una `list` de `config` puede ser de números**, con `"items":
"number"`, como los plazos de un crédito que no van a intervalos iguales (6, 12, 18, 24, 36 y 48 meses en un Slider), y su `default`
es una lista de números. En `bindings` las listas siguen siendo de textos. En `data`, `state`, `accessibility.properties` y `events` no hay listas. Una `list` lleva `"items":
"string"`, y su `default`, si lo tiene, es una lista: `[]`. Su evento de cambio lleva `"payload": "list"`. `interactions` es un mapa «parte: interacciones»; `accessibility`, `{ role, keyboard,
properties }`, con las intenciones de teclado `activate` · `dismiss` · `navigate` · `toggle` · `select` · `adjust` (subir o bajar un
valor, como el de un NumberField: desde el 14/11/2026; qué tecla hace cada una lo dice el documento de plataforma); cada `constraint`, `{ when, require, severity, message }`, con `require` uno de `present`, `absent`
o `anyOf`; y `validation`, `{ checks, showOn, sets, message }`.

### Versiones de la norma

`schemaVersion` dice con qué versión de la norma se escribió el contrato, y sube como la de un componente: una regla nueva que
solo añade sube la menor, y una que obliga a cambiar contratos escritos, la mayor. Una versión menor no invalida los contratos de
las anteriores: el esquema y el validador las admiten todas.

| Versión | Fecha | Qué cambió |
|---|---|---|
| 1.0.0 | 12/11/2026 | La norma en JSON, con la API ordenada por quién controla cada valor. Desde entonces, sin subir la versión, ganó las listas en `bindings` y la carga `list` en `events` (13/11/2026) y la intención de teclado `adjust` (14/11/2026) |
| 1.1.0 | 15/11/2026 | Plataformas que no aplican: el estado `not-applicable`, con su motivo en `notApplicable` |
| 1.2.0 | 15/11/2026 | Listas de textos en `config` (`type: list`, con `items`): valores que pone quien usa el componente, como las fechas no disponibles de un DatePicker. Un contrato con una de ellas se escribe con la 1.2.0 |
| 1.3.0 | 17/11/2026 | Convenciones de navegación de las apps: una barra de navegación de las apps declara en su documento de Android y en el de iOS la sección «Convenciones de navegación» (`C-NAVEGACION`). Y «1.1.0 o posterior» y «1.2.0 o posterior» admiten cualquier versión posterior de la norma, sin una lista que haya que ampliar en cada una |
| 1.4.0 | 23/11/2026 | Lo pinta el sistema en una plataforma: `systemRendered`, con su motivo. En esa plataforma el componente aplica, pero no lleva tokens de componente ni variables en su archivo de Figma (`C-SISTEMA`; CDS-T72, el Tabs de iOS). Desde el 29/11/2026 ningún componente lo usa: el Tabs de iOS pasó a ser de marca, sin subir la norma |
| 1.5.0 | 23/11/2026 | Listas de números en `config`: `"items": "number"`, con un `default` que es una lista de números, como los valores que admite un Slider cuando los pasos no son iguales (CDS-T55, decisión del responsable del DSDD). Un contrato con una de ellas se escribe con la 1.5.0 |
| 1.6.0 | 09/12/2026 | Lo pinta un proveedor externo: `vendorRendered`, con su motivo. En esa plataforma el componente es el widget de un proveedor (Storyly en Stories, CDS-T118, decisión del responsable del DSDD): su documento lleva la sección «Configuración del proveedor», con los valores que el componente tiene en el panel del proveedor, y si lo pinta el proveedor en todas sus plataformas no lleva tokens de componente (`C-PROVEEDOR`) |

## La guía: `<id>.guia.md`

Markdown, sin cabecera. Empieza por `# <Nombre del componente>`, y la nota de borrador, si la hay, va en el primer párrafo de
`## Definición`.

Toda guía lleva estas secciones, en este orden, el de las pestañas de la ficha: `## Definición` · `## Casos de uso` ·
`## Cuándo usarlo` · `## Cuándo no usarlo` · `## Variantes y jerarquías` · `## Anatomía` · `## Estados` · `## Accesibilidad` ·
`## Decisiones`. La de un hijo (`partOf`) no lleva las tres de Uso: ver «Un hijo que no se usa suelto».

`## Definición` es el **propósito**, y se escribe antes que las propiedades: qué hace por quien lo usa, dónde acaba y empieza su
vecino más parecido. Si dos componentes tienen el mismo propósito, uno es una variante del otro. `## Accesibilidad` termina con una
frase que dice qué está comprobado, y con qué, y qué no certifica la guía.

### Un hijo que no se usa suelto (13/11/2026)

Una opción que solo existe dentro de un grupo, como el Radio en el RadioGroup, tiene su contrato, su guía y sus implementaciones de
plataforma, porque en código es una pieza con API propia. Pero **no es un componente con página**: lo dicen los sistemas que tienen grupo
(Chakra, Radix, Spectrum, Fluent), que documentan la opción dentro de él. Se marca con `"partOf": "<id del padre>"`, y entonces:

- **Su guía no lleva Uso:** ni `## Casos de uso`, ni `## Cuándo usarlo`, ni `## Cuándo no usarlo`. Cuándo se usa lo dice la guía del
  padre. Sus `rules` siguen en el contrato, sin el aviso `W-REGLAS`. Una de esas secciones en un hijo da `C-SECCION`.
- **No tiene ficha en el site ni spec propia.** La ficha del padre enseña su API y su JSON en la pestaña API, y la spec del padre
  lleva la sección «Partes con contrato propio», con su definición, anatomía, API, estados, accesibilidad, tokens, implementación de la
  plataforma, decisiones y contrato.
- **Un solo nivel:** el padre existe y no es a su vez parte de otro. Si no, `C-PADRE`.

Un hijo que también se usa suelto, como el Checkbox dentro del CheckboxGroup, no lleva `partOf`: es un componente con su página.

### Un componente tipográfico (13/11/2026)

`Display`, `Heading` y `Text` ponen texto en pantalla y no tienen un dibujo propio: **su aspecto es un estilo de texto** de
`typography.*`. Se marcan con `"category": "typography"`, y entonces:

- **No llevan tokens de componente.** El contrato nombra los estilos `typography.*` que admite y los roles de color `text.*`; el
  validador comprueba que existen (`C-TOKEN`). Un componente tipográfico con `tokens/componentes/<id>.tokens.json` da `C-TIPOGRAFIA`, y
  un componente de otra categoría sin él, también.
- **En Figma no tienen máster ni prototipo:** el estilo de texto de Foundations hace de máster. Su spec se genera como las demás, una por
  plataforma, y va a Foundations, junto a los estilos.
- **Tienen ficha completa en el site:** la vista previa pinta el texto con su estilo, en los dos temas.
- Lo demás no cambia: contrato, guía, implementaciones de plataforma, `accessibility` y las reglas de uso.

## Un componente en varias plataformas (norma 1.1.0, 15/11/2026)

**Un componente tiene un contrato, un nombre y un aspecto en las tres plataformas.** El nombre (`name`) promete lo mismo en web,
Android e iOS: propósito, anatomía, API, comportamiento y accesibilidad, y el mismo aspecto, que sale de los tokens. Por plataforma
solo cambia lo que impone el sistema:

- cómo entra y sale una superficie, y sus gestos (una hoja que se arrastra, el gesto de volver);
- las zonas seguras y las barras del sistema;
- lo que pinta el propio sistema operativo (el teclado, un selector nativo);
- el área táctil y lo que pide la accesibilidad de cada plataforma, que fija su documento;
- las convenciones de navegación de las apps: la alineación del título, el botón de volver, el título grande y el menú de acciones (norma 1.3.0, abajo).

Si cambia la anatomía, el comportamiento o el propósito, ya no es el mismo componente: es otro o una variante. Cuando el nombre
nativo es otro (el Toast se construye en Android con el Snackbar), lo dice el documento de esa plataforma.

**Marca o sistema** (decisión del responsable del DSDD, 29/11/2026). Todo componente del DSDD es de marca, con sus tokens, e igual en Android e
iOS: las apps de Coppel son casi iguales en las dos plataformas. Al caso 5 y a `systemRendered` solo va lo que pinta el sistema
operativo: teclados, barras del sistema, alertas, hojas de acciones y la hoja de compartir. Que una guía de plataforma (las HIG,
Material) proponga su control nativo no basta: los kits oficiales son referencia de comportamiento y accesibilidad, no el modelo. La
clasificación de cada candidato está en `03 Definición del sistema de diseño/Componentes/_por-plataforma.md`.

**Antes de crear un componente, se decide en cuál de estos cinco casos está:**

| Caso | Qué es | Qué se hace |
| --- | --- | --- |
| 1 | La misma necesidad, presentada distinto según la plataforma | Un componente; la diferencia va en el documento de cada plataforma. Por ejemplo, el Toast: la misma barra en las tres |
| 2 | Una necesidad que solo existe en una plataforma | Un componente exclusivo: las demás plataformas en `not-applicable`, con su motivo |
| 3 | Otro aspecto o tamaño del mismo propósito | Una variante del componente que ya existe, no un componente nuevo |
| 4 | Un bloque con contenido de negocio | Una composición de componentes del sistema, no un componente |
| 5 | Lo pinta el sistema operativo | No es del DSDD. La guía del componente equivalente dice cuándo se usa lo del sistema. Por ejemplo, la píldora `android.widget.Toast` |
| 6 | Lo pinta un proveedor externo, con su SDK, en la app o la web de Coppel | Un componente del DSDD con `vendorRendered` (norma 1.6.0): se documenta como lo tiene configurado Coppel, sin rediseñarlo con los tokens. Por ejemplo, Stories, el widget de Storyly |

**`not-applicable` quiere decir que el componente no existirá en esa plataforma.** Es distinto de `planned`, que promete que
llegará. Una plataforma en `not-applicable`:

- lleva su motivo, en una frase, en `notApplicable`;
- no tiene documento `<id>.<plataforma>.md`: si existe, es un error. Sin documento, el componente no sale en el menú de esa
  plataforma ni en «Ver en», y no tiene spec ni máster en ese archivo de Figma;
- en el site sale como «No aplica», con el motivo en la cabecera de la ficha, y se puede filtrar en «Todos los componentes»;
- pide la norma `1.1.0` o posterior (cualquier `schemaVersion` menos `"1.0.0"`). Un contrato que no lo usa puede seguir en `1.0.0`.

**Lo pinta el sistema en una plataforma** (norma 1.4.0, 23/11/2026). El componente es del DSDD y existe en esa plataforma, pero ahí
es el control nativo, con el aspecto del sistema: por ejemplo, un selector que en una plataforma fuera el control del sistema en lugar de uno de marca. Hoy no lo usa
ningún componente: el Tabs de iOS, para el que nació, es de marca desde el 29/11/2026. No es el caso 5 de la tabla, en el que lo del
sistema no es del DSDD, ni un hijo en `not-applicable` porque lo pinta el sistema (hoy no hay ninguno: el `.SelectOption` de iOS, el que lo era, es de marca desde el 29/11/2026). Una plataforma así:

- lleva su motivo, en una frase, en `systemRendered`: qué control nativo es;
- tiene su documento `<id>.<plataforma>.md`, que dice cómo se configura ese control y qué no se personaliza;
- no lleva tokens de componente: el generador no crea sus variables en ese archivo de Figma. Su máster es una instancia del recurso del
  sistema de `Device UI`, en `[DSDD] Icons, Spots & Assets`;
- su spec y su ficha dicen «Lo pinta el sistema», con el motivo;
- no puede estar en `not-applicable` (si no existe, va en `notApplicable`), y pide la norma `1.4.0` o posterior.

**Lo pinta un proveedor externo** (norma 1.6.0, 09/12/2026, CDS-T118). El componente es del DSDD y existe en esa plataforma, pero lo pinta
el SDK de un proveedor, con el aspecto que se fija en el panel del proveedor: por ejemplo, Stories, que es el widget de Storyly (decisión de
El responsable del DSDD, 09/12/2026). No se rediseña con los tokens del DSDD ni se le aplica «la mejor versión con los tokens actuales»: se documenta tal
como Coppel lo tiene configurado. Una plataforma así:

- lleva su motivo, en una frase, en `vendorRendered`: qué proveedor y con qué SDK;
- tiene su documento `<id>.<plataforma>.md`, con la sección `## Configuración del proveedor`: una tabla con cada ajuste del panel del
  proveedor y su valor en Coppel, y de dónde sale cada valor. Los valores van escritos (colores, medidas, tipografía): son del proveedor,
  no del DSDD, y por eso `C-MEDIDA` no los mira dentro de esa sección. La sección no va en una plataforma sin `vendorRendered`;
- si lo pinta el proveedor en todas sus plataformas, no lleva tokens de componente (`tokens/componentes/<id>.tokens.json`) ni variables en
  Figma: su máster se dibuja con los valores de la tabla, sin variables, y se declara. Si solo en alguna, lleva los tokens de las demás;
- su contrato dice lo que se puede configurar y lo que se ve, aunque lo ponga el proveedor desde su panel o su SDK y no quien usa el
  componente: en `data`, lo que el equipo de contenido escribe en el panel; en `config`, los ajustes del panel; en `state`, lo que el SDK
  calcula (un grupo visto), que en esta plataforma no declara quien lo usa. Cada descripción dice quién lo pone. En `events`, lo que el SDK
  avisa a la app;
- su spec y su ficha dicen «Lo pinta el proveedor», con el motivo;
- no puede estar en `not-applicable`, ni llevar a la vez `systemRendered` en esa plataforma, y pide la norma `1.6.0` o posterior.

El validador lo comprueba (`C-PROVEEDOR`): el motivo, la norma, la sección en cada documento con `vendorRendered` y en ninguno más, y que
no haya tokens de componente si lo pinta el proveedor en todas sus plataformas.

Al menos una plataforma tiene que tener el componente: si no existe en ninguna, no es un componente del DSDD. Una tecnología no
puede estar en `not-applicable`: si en una plataforma falta una tecnología, esa tecnología queda en `planned`.

### Las convenciones de navegación de las apps (norma 1.3.0, 17/11/2026)

**Una barra de navegación de las apps es un solo componente en Android y en iOS** (decisión del responsable del DSDD, 16/11/2026): un solo TopBar y un solo BottomNav, con las mismas partes, los mismos tokens y la misma API. Lo que cambia por plataforma son sus **convenciones de navegación**, las que la persona ya espera de su sistema, y por eso no van en el contrato ni crean otro componente. Cada documento de plataforma las declara en la sección `## Convenciones de navegación`, con una línea por convención, **aunque sea para decir que el componente no la tiene** (un BottomNav no tiene título):

```
## Convenciones de navegación

- **Alineación del título:** …
- **Volver:** …
- **Título grande:** …
- **Menú de acciones:** …
```

| Convención | Qué se declara |
| --- | --- |
| Alineación del título | Dónde va el título en la barra: a la izquierda, centrado o debajo de la barra |
| Volver | Cómo es el botón de volver: solo la flecha, o la flecha con el título de la pantalla anterior; y si lo pone el sistema |
| Título grande | Si hay título grande y cuándo se reduce al hacer scroll |
| Menú de acciones | Cuántas acciones caben en la barra y dónde van las demás: el menú de tres puntos, o un botón con un menú |

Se declara **cómo se comporta**, no cómo se ve: el aspecto sale de los tokens, igual en las dos plataformas. Lo que cambie la anatomía, el propósito o la API ya no es una convención: es otro componente o una variante.

**A qué componentes se aplica:** a una barra de navegación de las apps, que en el contrato es `"category": "navigation"`, sin `partOf`, con Web en `not-applicable` y escrito con la norma `1.3.0` o posterior. A los demás, la sección no se les pide. El validador lo comprueba (`C-NAVEGACION`): sin la sección, o con una de sus cuatro líneas de menos, es un error. Una versión menor no invalida los contratos escritos con las anteriores: el BottomNav pasó a la 1.3.0 en la fuente v6.1.0.

## Las implementaciones de plataforma

`<id>.web.md`, `<id>.android.md` e `<id>.ios.md` salen de la misma plantilla, `_plantilla-plataforma.md`: misma estructura en todas
las plataformas, distintos valores. Llevan esta cabecera, y debajo el texto en Markdown:

```
---
component: button          # el id del contrato
platform: android          # web · android · ios, igual que el nombre del fichero
technologies:
  compose:
    status: beta           # planned · beta · stable · deprecated
    version: 1.0.0         # opcional
    base: Button de Material 3 para Compose
---
```

Cada tecnología puede llevar además `name` (el nombre que se ve) y `updated` (fecha de la última actualización). La cabecera es un
YAML sencillo: `clave: valor` con sangría de **dos espacios**, listas con `- ` o en línea `[a, b, c]`, y comentarios con `#` al
principio de la línea o tras un espacio. Una tecnología nueva en una plataforma es una entrada más aquí y una columna más en la
tabla de equivalencias; una plataforma nueva es un archivo nuevo desde la misma plantilla.

Debajo van estas secciones, en este orden. Las obligatorias aparecen siempre, y las opcionales, si hacen falta y con este nombre:

| Sección | Obligatoria |
|---|---|
| `## Cómo se llama cada parte del contrato` | Sí |
| `## Solo en esta plataforma` | No |
| `## Configuración del proveedor` | Sí, en una plataforma con `vendorRendered` (norma 1.6.0). En las demás no va |
| `## Convenciones de navegación` | Sí, en una barra de navegación de las apps (norma 1.3.0). En los demás componentes no va |
| `## Variantes` | No |
| `## Estados` | No |
| `## Área táctil y texto` | Sí, si el componente tiene algo que se pulsa |
| `## Temas` | No. Solo si el componente hace algo distinto en un tema; lo general está en Fundamentos › Temas |
| `## Reglas de la plataforma` | Sí |
| `## Accesibilidad` | Sí |
| `## Código` | Sí |
| `## Ciclo de vida` | Sí |

Si el contrato dice `beta`, `stable` o `deprecated` para una plataforma, su fichero tiene que existir; con `planned` puede
existir o no, y con `not-applicable` no puede existir. Salvo en `## Configuración del proveedor` (norma 1.6.0), las **medidas no se escriben en
estos ficheros**: salen de los tokens `<componente>.size.*` y el site las pinta en px, dp o pt.

La excepción es el **área pulsable**, que no es una medida del diseño sino una regla de cada plataforma. Si el contrato
tiene `events`, algo se pulsa, y cada implementación de plataforma escribe en `## Área táctil y texto` el valor de cada
parte que se pulsa, sin bajar de este mínimo. Si el control se ve más pequeño, el área crece y él no. El contrato y la guía solo
dicen que la parte tiene área accesible: estos valores nunca van en ellos.

| Plataforma | Área mínima | Regla |
|---|---|---|
| Web | 24 × 24 px | WCAG 2.5.8 |
| Android | 48 × 48 dp | Material Design |
| iOS | 44 × 44 pt | Human Interface Guidelines |

## De los ficheros a la ficha del site

Cada componente tiene **una** ficha, con Web, Android e iOS dentro (desde la Fuente de verdad `v2.15.0`; antes, una por
tecnología). Arriba, la cabecera: migas, categoría, nombre, descripción, versión del contrato, el estado en cada plataforma con
sus tecnologías, «Ver en» para elegir plataforma y tecnología (el site lo recuerda) y el contrato descargable. Debajo, seis
pestañas. Lo común se pinta una vez; lo que depende de la plataforma o de la tecnología se enseña según lo elegido en «Ver en».
Cada pestaña lleva a la derecha una columna fija, «En esta página», con sus secciones. Cada una sale de un sitio:

| Pestaña | Secciones | De dónde sale |
|---|---|---|
| Uso | Definición y propósito principal · Casos de uso · Variantes y jerarquías | Arriba, todas las variantes pintadas con sus tokens, cada una en su versión completa: todas las opciones encendidas salvo las que compiten (`loading` con el reposo). De la guía: `## Definición`, `## Casos de uso` (la introducción), `## Cuándo usarlo` y `## Cuándo no usarlo` (las tarjetas Usar y No usar) y `## Variantes y jerarquías`. Otra sección de la guía que no sea de ninguna pestaña también sale aquí |
| Anatomía | Anatomía · Propiedades · Estados · Tokens | `## Anatomía` de la guía (la lista numerada, con las partes señaladas sobre el componente); el área interactiva, donde cada parte que se pulsa responde al cursor y al pulsar con sus tokens `hover` y `active`; `## Estados` de la guía y, si lo hay, el de la implementación de la plataforma elegida; los tokens `<componente>.*` con su exportación CSS |
| API | Qué es · Partes del contrato · Propiedades del contrato · Reglas · lo propio de la plataforma · Medidas · Contrato completo · JSON | Del contrato: cada parte con quién la controla y los nombres de sus propiedades, la API parte a parte (de `anatomy` a `constraints`), `rules.always`, `rules.never` y `constraints`; de la implementación de la plataforma elegida, las secciones que no son de otra pestaña; las medidas de los tokens `<componente>.size.*` en su unidad; y el texto literal de `<id>.contrato.json` con botón Copiar (Props y Contrato hasta la `v2.14.0`) |
| Accesibilidad | Del contrato · En la plataforma | `## Accesibilidad` de la guía y la de la implementación de la plataforma elegida |
| Código | Una por ejemplo | `## Código` de la implementación de la plataforma elegida; sus `###` son los ejemplos. Si se llaman «`<Tecnología> · <tema>`», se enseñan solo los de la tecnología elegida |
| Historial | Estado · Versiones · Decisiones del contrato · Preguntas abiertas | El estado, la versión y la base de la tecnología elegida (cabecera de la implementación de plataforma), su `## Ciclo de vida`, `## Decisiones` de la guía y el responsable y las preguntas abiertas del contrato (Ciclo de vida hasta la `v2.14.0`) |

**Ejemplos pintados con los tokens.** Dentro de cualquier sección de la guía, un bloque de código `ejemplo` pinta componentes
reales, uno por línea, con la forma «`<variante> [opciones]: <texto>`». Las opciones son un tamaño de `config.size`, un
estado (`hover`, `press`, `focus`, `disabled`) y `loading`, `startIcon` o `endIcon`. En el Alert, `icon`, `close` y `link`:

```
primary: Guardar
secondary lg startIcon: Cancelar
```

En `## Anatomía`, cada elemento de la lista puede llevar entre paréntesis, como código, la parte que señala sobre el
componente; en el Button, la etiqueta lleva `label`. Cada parte de la lista es una de `anatomy` del contrato, y cada parte de
`anatomy` está en la lista. Las que la vista previa sabe señalar son `container`, `leading-icon`, `label`, `trailing-icon` e
`loading-indicator`, y en el Alert, `status-icon`, `message`, `link` y `close`. Una variante, una opción o una parte que no existen
salen en Validación (`C-EJEMPLO`, `C-ANATOMIA`).

**La vista previa** se pinta con los tokens: `config.variant` declara en `tokenGroups` qué grupo de tokens pinta cada
variante (`secondary-neutral: button.secondary-neutral`), y `config.size` usa `<componente>.size.<tamaño>.*`.

## La spec

La spec de cada componente **se genera** desde el contrato, la guía, los documentos de plataforma y los tokens, con la estructura de
`_plantilla-spec.md`. Va a `generado/specs/` y a Figma, una por plataforma, con las mismas secciones. No se edita: se cambia la
fuente y se vuelve a generar.
