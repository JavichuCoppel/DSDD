# Nomenclatura de tokens del DSDD

> **R1-R9 APLICADAS el 03/11/2026**, por decisión del responsable del sistema de diseño. **Esta carpeta es la fuente de verdad: Figma y los
> repositorios se actualizan desde aquí** (sección 6), no al revés. R1-R7 renombraron (sección 3). R8 completó la capa
> semántica (sección 2.4). R9 retiró lo residual y dejó el Button completo y con contraste AA. El validador da 0 errores,
> 0 avisos y todas las parejas de contraste en verde. **Lo que sigue abierto es la sección 4**: decisiones que cambian el significado o el valor de
> algún token y son del equipo.

Este documento separa dos cosas que suelen mezclarse:

1. **Lo que exige el estándar** —el formato de la W3C, *Design Tokens Technical Reports 2025.10* (DTCG)—. No se negocia:
   un fichero que lo incumple no es un fichero de tokens y el site lo marca como **error**.
2. **La convención del DSDD** —cómo llamamos a las cosas dentro de lo que el estándar permite—. El estándar no la
   fija: es una decisión de este equipo, y se puede cambiar.

## 1. Lo que exige el estándar (DTCG 2025.10)

| Regla | Sección | Qué hace el site si se incumple |
|---|---|---|
| Los ficheros se llaman `*.tokens.json` (o `*.tokens`) | 4.2 | Solo lee `.tokens.json` |
| Un token es un objeto con `$value`; su nombre es la clave del objeto | 5.1 | Error `E-GRUPO-VACIO` si falta `$value` |
| Los nombres distinguen mayúsculas; las herramientas pueden avisar si dos nombres solo difieren en ellas, porque al exportar se pisan | 5.1 | — (por eso la regla R2 de abajo) |
| Un nombre **no empieza por `$`** y **no contiene `{`, `}` ni `.`** | 5.1.1 | Error `E-NOMBRE` o `E-PROPIEDAD` |
| Un grupo es un objeto sin `$value`; un objeto no puede ser token y grupo a la vez | 6.1 | Error `E-FORMA` |
| Un grupo puede tener un token propio llamado `$root` | 6.2 | Lo lee como un token más |
| `$type` se declara en el token o se hereda del grupo más cercano | 5.2.2 | Error `E-TIPO` si no hay tipo |
| `$extensions` lleva claves en notación de dominio inverso (las nuestras, `mx.coppel.dsdd`) | 5.2.3 | — |
| `$deprecated` marca un token obsoleto | 5.2.4 | — |
| Una referencia `{grupo.token}` apunta a un **token completo**, nunca a un grupo | 7.1.1 | Error `E-REF-GRUPO` |
| Las referencias se pueden encadenar y no pueden formar ciclos | 7.2 | Error `E-CICLO` |
| En un tipo compuesto (tipografía, sombra, borde, transición) cada subvalor es un valor o una referencia a un token **de ese tipo** | 9 | Error `E-REF-TIPO` |
| Cada tipo tiene su forma: color `{colorSpace, components, hex}`, dimensión `{value, unit: px\|rem}`, peso de 1 a 1000 o un alias, interlineado como número | 8 · 9.8 | Error `E-VALOR` |

**Lo que el estándar muestra como ventaja, sin exigirlo** (6.10.1, un caso de uso, no una regla): agrupar los tokens en
grupos anidados en vez de repetir prefijos en nombres planos «es probablemente más cómodo de escribir y más fácil de
leer» (ejemplos 27 y 28): `spacing.16` dentro del grupo `spacing`, no `spacing-16` suelto.

**Lo que el estándar NO dice:** cuántos niveles hay, en qué orden van los segmentos, en qué idioma se nombra ni si una
escala se numera por valor o por talla. Eso es la sección 2.

## 2. La convención del DSDD

### 2.1 Forma de cada segmento

- **Minúsculas, kebab-case, ASCII**: sin tildes, sin espacios, sin mayúsculas (`secondary-neutral`, `line-height`). Al
  exportar, la ruta se une con guiones (`--text-link-hover` en CSS) o se pasa a camelCase (Android, iOS), y un nombre
  con mayúsculas o espacios se transforma distinto en cada herramienta.
- **El punto separa grupos; el guion solo separa palabras de un mismo segmento.** Un nombre plano con prefijo
  (`spacing-16`) y su versión agrupada (`spacing.16`) exportan los dos como `--spacing-16`: si conviven, se pisan.
- **El estado va al final**: `default`, `hover`, `active`, `focus`, `disabled`. Si una propiedad tiene estados,
  también el valor por defecto lleva el suyo (`bg.default`), porque `bg` no puede ser token y grupo a la vez (6.1).

### 2.2 Tres niveles, un fichero cada uno

| Nivel | Fichero | Responde a | Forma del nombre | Apunta a |
|---|---|---|---|---|
| Primitivo | `primitivos.tokens.json` | ¿Qué valores existen? | `<categoría>.<familia>.<paso>` · `color.blue.500`, `space.16`, `font.size.16` | Nada: es un valor |
| Semántico | `semanticos.tokens.json` | ¿Para qué se usa? | `<rol>.<elemento>.<estado>` · `text.link.hover`, `spacing.16`, `elevation.low` | Primitivos |
| Componente | `componentes/<id>.tokens.json` | ¿Dónde se aplica? | `<componente>.<variante>.<propiedad>.<estado>` · `button.primary.bg.hover` | Semánticos |

- **Los primitivos se nombran por su valor o por su posición en la escala, nunca por su uso**: `font.size.12`, no
  `font.size.caption`. El uso vive en el semántico (`typography.body.sm`).
- **Los semánticos se nombran por su propósito, no por su aspecto**: `text.heading.default` dice para qué sirve;
  Un nombre como `text.heading.black`, retirado el 05/11/2026, dice de qué color es, y deja de ser verdad el día que cambie el color o el tema.
- **El grupo de un componente se llama como la variante de su contrato** (`config.variant`): así el contrato no
  necesita traducir nombres en `tokenGroups`.

### 2.3 Las reglas que aplica la tabla

| Regla | Qué cambia | Por qué |
|---|---|---|
| R1 | Nombre plano con prefijo → grupo: `spacing-16` → `spacing.16`, `rounded-md` → `rounded.md`, `elevation-low` → `elevation.low`, `border-1` → `border-width.1` | Convención del DSDD, apoyada en la ventaja que muestra DTCG 6.10.1; y `border-1` se confundía con el grupo de color `border` |
| R2 | Mayúsculas → minúsculas: `typography.Header.1` → `typography.header.1` | DTCG 5.1: los nombres que solo difieren en mayúsculas se pisan al exportar |
| R3 | Segmento repetido → `default` o el estado: `surface.background.background` → `surface.background.default` | El grupo ya lo dice |
| R4 | Estados con un solo nombre: `disable` → `disabled` | Convivían los dos |
| R5 | Primitivo nombrado por uso → por valor: `font.size.caption` → `font.size.12`, `font.line-height.body` → `font.line-height.150` | 2.2: el uso es del semántico |
| R6 | Estado como prefijo → estado al final: `button.primary.hover-bg` → `button.primary.bg.hover` | 2.1 |
| R7 | Grupo del componente = variante del contrato: `button.neutral` → `button.secondary-neutral` | 2.2 |
| R9 | Fuente de verdad, no espejo de Figma: se retiran los semánticos con nombre de componente (`surface.button`, `*.on-button`) y los alias obsoletos; cada componente tiene fondo, texto y borde en los cuatro estados de cada variante, y su texto y su anillo de foco cumplen WCAG 2.2 AA (lo mide el validador) | 2.2 y la sección 6 |
| R8 | Capa semántica completa (2.4): un rol para todo lo que pinta o mide un componente, componentes que apuntan solo a semánticos y un primitivo para cada valor suelto. No renombra: añade, y deja los nombres viejos como alias obsoletos | 2.2: el componente apunta a semánticos y el semántico a primitivos |

### 2.4 Roles semánticos (R8)

Un componente apunta a un semántico, nunca a un primitivo. Para que eso sea posible en cualquier componente, la capa
semántica tiene un rol para cada cosa que un componente pinta o mide. Los valores se definen aquí; la sección 6 dice
qué hay que llevar a Figma y a los repositorios.

| Grupo | Para qué | Forma | Lo usan |
|---|---|---|---|
| `action` | Controles que ejecutan algo | `action.<variante>.<bg/text/border>.<estado>`, con las variantes `primary`, `secondary`, `tertiary`, `danger`, `neutral` e `inverse` (sobre `surface.inverse.default`) | Button, botón de icono, chip, paginación, menú de acciones |
| `focus` | Anillo de foco | `focus.color.<default/danger/neutral/inverse>`, `focus.width`, `focus.offset` | Todo elemento interactivo |
| `field` | Campos donde se escribe o se elige un valor | `field.<bg/border/text>.<estado>` | Input, select, textarea, buscador, selector de fecha |
| `surface` | Capas | `background.*`, `raised`, `overlay`, `selected`, `disabled`, `states.<tipo>.<subtle/strong>` | Card, menú, popover, modal y su velo, fila seleccionada, alerta, toast, badge |
| `text` · `icon` · `border` | Contenido y contornos | Los de Figma, más `text.placeholder`, `text.selected`, `border.default`, `border.subtle` y `border.selected` | Todos |
| `spot` | Color de marca de un spot | `spot.accent.<coppel/bancoppel/max>` | Spots |
| `size` | Medidas de un elemento | `size.control.<sm/md/lg>`, `size.icon.<xs…xl>` | Button, input, select, icono |
| `spacing` · `rounded` · `border-width` · `elevation` | Espacio, radio, grosor y sombra | Ya existían; `spacing.6` es nuevo (Button sm), y `spacing.2` también (Alert: ajuste óptico) | Todos |
| `typeface` · `font-weight` · `font-size` · `line-height` | Una propiedad tipográfica suelta | `typeface.<rol>`, `font-weight.<rol>`, `font-size.<label/body>.<talla>`, `line-height.<rol>` | Un componente que no usa un estilo completo (Button) |
| `typography` | Estilos completos | `typography.<display/header/subheader/body>.*` | Títulos y texto corrido |
| `layer` | Orden de apilado por rol | `layer.<base/dropdown/sticky/overlay/modal/popover/toast/tooltip>` | Menú, cabecera fija, modal y su velo, popover, toast, tooltip |
| `indicator` | Indicadores de cantidad | `indicator.<fill/track>` | ProgressBar, medidor |
| `opacity` | Opacidad por rol | `opacity.<disabled/loading>` | Un elemento deshabilitado sin colores propios; `loading`, el punto más tenue del pulso de una espera (Skeleton, ProgressBar) |
| `motion` | Duración y curva por intención | `motion.duration.<fast/base/slow/loop>`, `motion.easing.<default/enter/exit/loop>` | La transición de cualquier componente; `loop`, lo que se repite mientras dura una espera (Spinner) |

- **Por qué `typeface`, `font-weight`, `font-size` y `line-height` además de `typography`.** Una referencia va a un token completo,
  nunca a un subvalor de un compuesto (DTCG 7.1.1), y el Button pide familia, peso y tamaño por separado. Al exportar no
  chocan con los primitivos: `--font-size-label-md` frente a `--font-size-14`.
- **Cómo se construye `action`.** Cada variante tiene la matriz completa —fondo, texto y borde en reposo, hover,
  pulsado y deshabilitado—, para que un componente nuevo no tenga que adivinar. Reglas: el texto sobre un relleno es
  blanco; hover y pulsado oscurecen un paso de la rampa (500 → 600 → 700); el texto llega a 4,5:1 sobre su fondo en los
  tres estados activos; el deshabilitado es gris (`grey.400` de texto o relleno, `grey.300` de borde) y está exento de
  contraste; donde la variante no pinta fondo o borde, el valor es transparente, y así todas miden lo mismo.
- **Primitivos nuevos, para que ningún semántico lleve un valor suelto:** `color.base.white`, `black` y `transparent`,
  `color.alpha.black-50`, `space.6`, `stroke.0` a `stroke.3`, `font.letter-spacing.0`, `duration.0` a `duration.500`,
  `easing.*`, `z-index.*` (la escala de Chakra UI v3) y `alpha.50`.
- **Inventario de referencia** (los componentes que la capa cubre): Button, botón de icono, enlace, input, select,
  textarea, checkbox, radio, switch, pestañas, card, modal con velo, alerta, toast, badge, tooltip, menú, tabla, divisor,
  avatar y skeleton. Checkbox, radio y switch usan `action.primary` para el estado marcado y `field` para el borde en
  reposo; el tooltip, `surface.inverse.default` con `text.body.inverse`; el skeleton, `surface.disabled`.

## 3. Correspondencia: nombre anterior → actual

Generada aplicando R1-R7 a los ficheros del 03/11/2026, antes del renombrado: **84 de 385 tokens cambiaron de nombre** (385 → 384 por la
fusión). Los que no aparecen se quedaron igual. Sirve para traducir un nombre viejo que aparezca en Figma, en código o en un documento.

### `primitivos.tokens.json` · 13 de 221 cambiaron

| Anterior | Actual | Regla |
|---|---|---|
| `font.size.xs` | `font.size.11` | R5 |
| `font.size.caption` | `font.size.12` | R5 |
| `font.size.small` | `font.size.14` | R5 |
| `font.size.body` | `font.size.16` | R5 |
| `font.size.subtitle2` | `font.size.18` | R5 |
| `font.size.subtitle1` | `font.size.20` | R5 |
| `font.size.h3` | `font.size.24` | R5 |
| `font.size.h2` | `font.size.28` | R5 |
| `font.size.h1` | `font.size.36` | R5 |
| `font.size.display` | `font.size.48` | R5 |
| `font.line-height.display` | `font.line-height.130` | R5 · **se fusiona** con `font.line-height.heading` |
| `font.line-height.heading` | `font.line-height.130` | R5 · **se fusiona** con `font.line-height.display` |
| `font.line-height.body` | `font.line-height.150` | R5 |

### `semanticos.tokens.json` · 42 de 110 cambiaron

| Anterior | Actual | Regla |
|---|---|---|
| `surface.background.background` | `surface.background.default` | R3 |
| `surface.button.on-button` | `action.primary.bg.default` | R3; retirado en R9 |
| `surface.button.on-button-hover` | `action.primary.bg.hover` | R3; retirado en R9 |
| `surface.button.on-button-active` | `action.primary.bg.active` | R3; retirado en R9 |
| `surface.button.on-button-disable` | `action.primary.bg.disabled` | R3 + R4; retirado en R9 |
| `spacing-none` | `spacing.none` | R1 |
| `spacing-4` | `spacing.4` | R1 |
| `spacing-8` | `spacing.8` | R1 |
| `spacing-12` | `spacing.12` | R1 |
| `spacing-16` | `spacing.16` | R1 |
| `spacing-20` | `spacing.20` | R1 |
| `spacing-24` | `spacing.24` | R1 |
| `spacing-32` | `spacing.32` | R1 |
| `spacing-40` | `spacing.40` | R1 |
| `spacing-48` | `spacing.48` | R1 |
| `spacing-56` | `spacing.56` | R1 |
| `rounded-none` | `rounded.none` | R1 |
| `rounded-xs` | `rounded.xs` | R1 |
| `rounded-sm` | `rounded.sm` | R1 |
| `rounded-md` | `rounded.md` | R1 |
| `rounded-lg` | `rounded.lg` | R1 |
| `rounded-xl` | `rounded.xl` | R1 |
| `rounded-2xl` | `rounded.2xl` | R1 |
| `rounded-3xl` | `rounded.3xl` | R1 |
| `rounded-full` | `rounded.full` | R1 |
| `border-none` | `border-width.none` | R1 |
| `border-1` | `border-width.1` | R1 |
| `border-2` | `border-width.2` | R1 |
| `border-3` | `border-width.3` | R1 |
| `elevation-low` | `elevation.low` | R1 |
| `elevation-mid` | `elevation.mid` | R1 |
| `elevation-high` | `elevation.high` | R1 |
| `elevation-overlay` | `elevation.overlay` | R1 |
| `typography.Display` | `typography.display` | R2 |
| `typography.Header.1` | `typography.header.1` | R2 |
| `typography.Header.2` | `typography.header.2` | R2 |
| `typography.Header.3` | `typography.header.3` | R2 |
| `typography.SubHeader.1` | `typography.subheader.1` | R2 |
| `typography.SubHeader.2` | `typography.subheader.2` | R2 |
| `typography.Body.lg` | `typography.body.lg` | R2 |
| `typography.Body.md` | `typography.body.md` | R2 |
| `typography.Body.sm` | `typography.body.sm` | R2 |

### `componentes/button.tokens.json` · 29 de 54 cambiaron

| Anterior | Actual | Regla |
|---|---|---|
| `button.primary.bg` | `button.primary.bg.default` | R6 |
| `button.primary.text` | `button.primary.text.default` | R6 |
| `button.primary.hover-bg` | `button.primary.bg.hover` | R6 |
| `button.primary.active-bg` | `button.primary.bg.active` | R6 |
| `button.primary.disabled-bg` | `button.primary.bg.disabled` | R6 |
| `button.primary.disabled-text` | `button.primary.text.disabled` | R6 |
| `button.secondary.border` | `button.secondary.border.default` | R6 |
| `button.secondary.text` | `button.secondary.text.default` | R6 |
| `button.secondary.hover-bg` | `button.secondary.bg.hover` | R6 |
| `button.secondary.active-bg` | `button.secondary.bg.active` | R6 |
| `button.secondary.disabled-border` | `button.secondary.border.disabled` | R6 |
| `button.secondary.disabled-text` | `button.secondary.text.disabled` | R6 |
| `button.neutral.border` | `button.secondary-neutral.border.default` | R7 + R6 |
| `button.neutral.text` | `button.secondary-neutral.text.default` | R7 + R6 |
| `button.neutral.hover-bg` | `button.secondary-neutral.bg.hover` | R7 + R6 |
| `button.neutral.active-bg` | `button.secondary-neutral.bg.active` | R7 + R6 |
| `button.neutral.focus-ring` | `button.secondary-neutral.focus-ring` | R7 |
| `button.neutral.disabled-border` | `button.secondary-neutral.border.disabled` | R7 + R6 |
| `button.neutral.disabled-text` | `button.secondary-neutral.text.disabled` | R7 + R6 |
| `button.tertiary.text` | `button.tertiary.text.default` | R6 |
| `button.tertiary.hover-text` | `button.tertiary.text.hover` | R6 |
| `button.tertiary.active-text` | `button.tertiary.text.active` | R6 |
| `button.tertiary.disabled-text` | `button.tertiary.text.disabled` | R6 |
| `button.danger.bg` | `button.danger.bg.default` | R6 |
| `button.danger.text` | `button.danger.text.default` | R6 |
| `button.danger.hover-bg` | `button.danger.bg.hover` | R6 |
| `button.danger.active-bg` | `button.danger.bg.active` | R6 |
| `button.danger.disabled-bg` | `button.danger.bg.disabled` | R6 |
| `button.danger.disabled-text` | `button.danger.text.disabled` | R6 |

### R9: retirados

Ya no existen. Lo que los use en Figma o en código pasa al nombre de la derecha (sección 6).

| Retirado | Usar |
|---|---|
| `surface.button.default` · `hover` · `active` · `disabled` | `action.primary.bg.default` · `hover` · `active` · `disabled` |
| `text.on-button.default` · `icon.on-button.default` · `border.on-button.default` | `action.<variante>.text.default` (texto e icono) |
| `text.on-button.disabled` · `icon.on-button.disabled` · `border.on-button.disabled` | `action.<variante>.text.disabled` |
| `border.focus.error` | `focus.color.danger` |
| `surface.states.error.hover` | `action.danger.bg.hover` |

## 4. Lo que la tabla no decide: pendiente del equipo

Estas no son mecánicas: cambian el significado o piden un valor que hoy no existe.

1. **Espaciado semántico por valor** (`spacing.16`): el nombre repite el número del primitivo y no dice para qué es.
   La documentación anterior hablaba de `spacing-xs`, `spacing-md`…, que nunca existieron en los ficheros. Hay que
   elegir: tallas (`spacing.md`) o usos (`spacing.inset.md`, `spacing.stack.md`).
2. **`font.line-height.display` y `heading` valen lo mismo (1,3)**: con R5 se fusionaron en `font.line-height.130`. Si el equipo quiere
   distinguir el interlineado de títulos del de display, hace falta un valor distinto.
3. **Qué componentes usan `opacity.disabled`** (0,5). El Button no: ya tiene colores de deshabilitado, y las dos cosas
   juntas lo atenuarían dos veces.

**Resuelto el 05/11/2026, para el tema Coppel Dark:** los semánticos que nombraban un tono mentirían en oscuro, y se renombraron 32:

| Antes | Ahora |
|---|---|
| `text.heading.black` · `white` | `text.heading.default` · `inverse` |
| `text.body.black` · `white` | `text.body.default` · `inverse` |
| `icon.black` · `white` | `icon.contrast` · `contrast-inverse` |
| `border.black` · `white` | `border.contrast` · `contrast-inverse` |
| `text`, `icon` y `border`, `.states.<tipo>.dark` · `light` | `.states.<tipo>.deep` · `soft` |

`icon.default`, `icon.inverse` y `border.default` ya existían con otros valores, y por eso esos cuatro no se llaman así. `soft`, `deep` y `contrast` están por revisar con el equipo. `dark` y `light` quedan reservados para los temas.

**Resuelto con R8 el 03/11/2026:**

- **Valores sin primitivo:** todos tienen el suyo (2.4).
- **Familia de las tipografías:** los estilos usan el primitivo, que pone primero la fuente de marca (Sharp Sans
  Display No.2 y Reckless Neue, las de `origen/typography`) y deja Poppins y Playfair Display como respaldo. El site carga
  Poppins y Playfair Display. Desde el 04/11/2026 la pila usa el nombre de familia real de los archivos:
  `Sharp Sans Disp No2` y `Monosten Pro`. Cada peso corresponde a un corte: Foundations › Tipografía lo detalla.
- **Tokens del botón que apuntaban a primitivos:** apuntan a semánticos.
- **`radius.full`:** su `$description` dice que 999 px es una convención para «píldora».

**Resuelto con R9 el 03/11/2026:**

- **Contraste:** las cinco parejas que no llegaban (el texto de `danger`, el de `secondary` pulsado y los anillos de
  foco `danger` y `neutral`) cumplen ya, y `validar.mjs` mide cada pareja de cada componente en cada cambio.
- **`on-button`:** retirado; el texto sobre un relleno es `action.<variante>.text.*`.
- **`text.disabled`:** era blanco; ahora es `color.grey.400`, como el resto de lo deshabilitado.
- **Los valores sin origen en Figma** (campos, capas, superficies, bordes): son la definición. Van a Figma con el resto
  (sección 6).

## 5. Cómo se decide lo pendiente

1. El equipo revisa las secciones 2 y 4 y decide cada punto de la 4.
2. Se actualiza este documento con lo decidido: la regla nueva entra en 2.3 con su número (R10…) y su tabla en la 3.
3. Un solo cambio renombra los ficheros de tokens, los `tokens` y `tokenGroups` de cada contrato y los `prefijo` de las
   páginas. Se anota en el ciclo de vida de cada componente afectado.
4. El validador del site (página Validación) debe dar 0 errores antes de subir los ficheros a Drive.

## 6. Lo que hay que llevar a Figma y a los repositorios

Esta carpeta manda. Para que Figma y el código digan lo mismo:

1. **Crear los roles de 2.4** que no existen allí: `action`, `focus`, `field`, `size`, `typeface`, `font-weight`,
   `font-size`, `line-height`, `layer`, `opacity` y `motion`, y las capas nuevas de `surface`.
2. **Retirar lo de la tabla «R9: retirados»** y pasar lo que lo use al nombre nuevo.
3. **Dar al Button todos sus tokens** (`button.<variante>.<bg|text|border>.<estado>`, `focus-ring`, medidas,
   tipografía con `line-height` y transición con `transition-easing`), todos apuntando a semánticos.
4. **Cambiar los valores que difieren de Figma:**

| Token | Antes (Figma) | Ahora | Por qué |
|---|---|---|---|
| `action.primary.text.*`, `action.danger.text.*` | #E3E3E3 (`grey.100`) | #FFFFFF (`base.white`) | El texto sobre un relleno es blanco |
| `action.danger.bg.default` · `hover` · `active` | `red.500` · `red.600` · `red.700` | `red.600` · `red.700` · `red.800` | Con `red.500`, el texto blanco se queda en 3,09:1 |
| `action.secondary.text.hover` · `active` y su borde | `blue.500` | `blue.600` · `blue.700` | El texto pulsado sobre `blue.200` se quedaba en 3,30:1 |
| `action.neutral.border.default` · `hover` · `active` | `grey.200` | `grey.500` · `grey.600` · `grey.700` | `grey.200` no se distingue del fondo (1,66:1 sobre blanco) |
| `focus.color.default` | `blue.400` | `blue.500` | 3:1 mínimo para el anillo, también sobre `surface.background.primary`: `blue.400` daba 2,91:1 |
| `focus.color.danger` | `red.400` | `red.700` | 3:1 mínimo para el anillo; `red.400` daba 2,67:1, y `red.600`, 2,95:1 sobre `surface.background.primary` |
| `focus.color.neutral` | `grey.400` | `grey.600` | `grey.400` daba 2,61:1 |
| `text.disabled` | #FFFFFF | `grey.400` | Blanco solo se lee sobre fondo oscuro |
