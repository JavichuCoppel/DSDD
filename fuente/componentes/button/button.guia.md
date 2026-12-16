# Button

## Definición

> **Borrador.** Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Button ejecuta una acción en cuanto se pulsa: guardar, enviar, continuar, eliminar. Es el control con más peso de la
interfaz, y su variante dice cuánto importa esa acción frente a las demás de la pantalla.

Si lo que hace es llevar a otra página o a otra sección, no es un botón: es un enlace.

```ejemplo
primary sm: Pequeño
primary: Mediano
primary lg: Grande
```

## Casos de uso

La jerarquía se marca con la variante, nunca con el tamaño ni con un color suelto: una acción principal por sección y,
a su lado, las alternativas en variantes de menos peso.

## Cuándo usarlo

```ejemplo
primary: Guardar
secondary: Cancelar
```

- La variante `primary` para la acción principal de la pantalla.
- Un solo botón `primary` por sección.
- Texto descriptivo de la acción: verbo + sustantivo.
- Texto de 4 palabras y 25 caracteres como mucho, con espacios: así cabe en una línea en el botón más estrecho. Si con el texto ampliado no cabe, el botón crece en alto y el texto baja de línea.
- `state.loading` durante operaciones asíncronas.
- En una pantalla estrecha, el Button de envío de un formulario ocupa el ancho de su contenedor; en una ancha, el de su texto. Lo maqueta quien lo usa.
- Para copiar un dato, como un número de pedido, quien lo usa cambia un momento `data.label` por «Copiado» y lo anuncia como mensaje de estado, sin Toast.

## Cuándo no usarlo

```ejemplo
primary: Guardar
primary: Enviar
```

- Más de un botón `primary` en la misma sección.
- `danger` para acciones que no son destructivas.
- `secondary-inverse` fuera de una superficie invertida: en un fondo claro no se ve.
- Un botón solo con icono: para eso está el IconButton, con su nombre accesible obligatorio.
- `disabled` sin explicar a la persona por qué.
- Cortar el texto con puntos suspensivos o encoger la letra para que quepa.

## Variantes y jerarquías

```ejemplo
primary: Primary
secondary: Secondary
secondary-neutral: Secondary neutral
secondary-inverse: Secondary inverse
tertiary: Tertiary
danger: Danger
```

| Variante | Jerarquía | Cuándo |
|---|---|---|
| `primary` | 1 · Principal | La acción principal de la pantalla. Una por sección. |
| `secondary` | 2 · Secundaria | La alternativa a la principal: cancelar, volver, guardar borrador. |
| `secondary-neutral` | 2 · Secundaria neutra | Como `secondary`, cuando el color de marca compite con el contenido: barras de herramientas, filtros. |
| `secondary-inverse` | 2 · Secundaria invertida | La acción de algo que va sobre `surface.inverse.default`, como el [Toast](#/componentes/toast): borde y texto claros en Coppel Light y oscuros en Coppel Dark. |
| `tertiary` | 3 · Terciaria | Acciones de poco peso o que se repiten: «Ver más», «Editar» en cada fila de una lista. |
| `danger` | Destructiva | Acciones que borran o que no se pueden deshacer. Piden confirmación. |

## Anatomía

```ejemplo
primary startIcon endIcon: Etiqueta
```

1. **Contenedor** (`container`): la superficie que se pulsa. Lleva el fondo, el borde y el radio de la variante, y su
   alto es el del tamaño como mínimo (`button.size.<talla>.height`): si el texto baja de línea, crece.
2. **Icono inicial** (`leading-icon`): opcional (`data.startIcon`). Refuerza la acción; si hay texto, nunca lo sustituye.
3. **Etiqueta** (`label`): `data.label`, verbo + sustantivo («Guardar dirección»), de 4 palabras y 25 caracteres como mucho.
4. **Icono final** (`trailing-icon`): opcional (`data.endIcon`). Suele indicar dirección: siguiente, abrir.
5. **Indicador de carga** (`loading-indicator`): solo con `state.loading`. Ocupa el lugar del icono inicial mientras dura la operación.

**Otros tokens del componente.** Tipografía: `button.font-family`, `button.font-weight`, `button.line-height`. Movimiento: `button.transition-duration`, `button.transition-easing`. Medidas: `button.border-width`. Qué pinta cada uno lo dice su descripción en `button.tokens.json`.

## Estados

```ejemplo
primary: Default
primary hover: Hover
primary press: Pulsado
primary focus: Foco
primary disabled: Deshabilitado
primary loading: Cargando
```

| Estado | Qué pasa |
|---|---|
| Default | En reposo: los colores `default` de la variante. |
| Hover | El cursor está encima (web, y tablets con ratón): los colores `hover`. |
| Pulsado | Mientras se pulsa: los colores `active`. |
| Foco | Con teclado: el anillo `focus-ring`, de `button.focus-ring.width` y separado `button.focus-ring.offset`. |
| Deshabilitado | `state.disabled`: los colores `disabled`; no recibe pulsaciones. Expliquen a la persona por qué. |
| Cargando | `state.loading`: el indicador sustituye al icono inicial, el texto pasa a `data.loadingText` y no recibe pulsaciones. Lleva los colores `default` de la variante. |
| Deshabilitado y cargando | Si coinciden, se pinta como Cargando. |

## Accesibilidad

- `data.label` es el nombre accesible. `accessibility.label` solo hace falta si ese nombre tiene que ser distinto.
- Hover, pulsado y foco con teclado **no son `state` del contrato**: van en `interactions`, en la parte `container`, los pone cada
  plataforma y sus colores vienen de los tokens de la variante. `state.disabled` los anula.
- Cumple el contraste en Coppel Light y en Coppel Dark. El tema lo ponen los tokens: el componente no tiene propiedad de tema.

## Decisiones

- 03/11/2026 · Borrador inicial a partir del site v1.43.2. Pendiente de validar: la clasificación en data/config/state,
  los nombres `leftIcon`/`rightIcon` y `onPress`.
- 03/11/2026 · Tokens completos y correctos (reglas R8 y R9 de `tokens/_nomenclatura.md`): cada variante tiene fondo,
  texto y borde en reposo, hover, pulsado y deshabilitado, más su anillo de foco; las medidas, la tipografía (con
  `line-height`) y la transición (`transition-duration`, `transition-easing`) también. Todos apuntan a semánticos. El
  texto llega a 4,5:1 y el anillo a 3:1 en cada variante; `danger` es un paso más oscuro y el texto de los rellenos,
  blanco. Lo que cambia respecto a Figma, en la sección 6 de la nomenclatura.
- 04/11/2026 · `config.iconOnly`: `data.label` era obligatorio y a la vez se admitía un botón sin texto. El nombre accesible sale de
  `data.label`, y un botón solo con icono tiene el mismo propósito, así que es una opción del Button y no otro componente.
- 04/11/2026 · `category` e `interactions`. Equivalencias completas en web, Android e iOS.
  Sigue pendiente de la revisión técnica: los nombres `leftIcon`, `rightIcon` y `onPress`, y si `interactions` se queda en el contrato.
- 04/11/2026 · Cargando lleva los colores `default`: el site ya lo pintaba así, y las apps usaban los de deshabilitado. Decidido al construir el
  Button en Figma, donde el botón tiene que verse igual en las tres plataformas.
- 05/11/2026 · Los iconos salen de la biblioteca `[DSDD] Icons + Spots`: `add`, `arrow-right` y `loader`. Cómo llegan al código, PENDIENTE.
- 05/11/2026 · Funciona en Coppel Light y Coppel Dark sin cambiar nada del contrato: sus tokens apuntan a semánticos, y el tema vive ahí.
- 12/11/2026 · Los iconos van en `data` como `startIcon` y `endIcon`, de tipo `icon`: son contenido que pone
  quien lo usa, y sus nombres no dependen de la dirección de lectura. `state.disabled` anula `interactions` y `events.onPress`, y
  `state.loading` anula `events.onPress`. `interactions` va por parte: `container`, con `hover`, `press` y `keyboard-focus`. El rol es
  `button`, con la intención de teclado `activate`. Una restricción comprueba que `config.iconOnly` lleve un icono. Lo decidió el
  responsable del sistema de diseño.
- 17/11/2026 · **El nombre del evento.** `onPress` es el nombre común en el contrato, como en React Aria y Radix; cada plataforma lo traduce en su documento (`onClick`, `setOnClickListener`, `action`).
- 17/11/2026 · **Sin `config.iconOnly` (fuente v5.0.0).** Un botón solo con icono es el IconButton, que tiene sus tokens, su forma cuadrada y el nombre accesible obligatorio.
- 18/11/2026 · **El Button de envío de un formulario, a todo el ancho solo en pantallas estrechas** (CDS-T46; contrastado con GOV.UK y Material 3). Es maquetación de quien lo usa, sin propiedad nueva: en las anchas se ajusta a su texto.
- 18/11/2026 · **Al copiar, la confirmación sale en el propio Button** (excepción a la decisión del Toast del 15/11/2026, aprobada por el responsable del DSDD el 18/11/2026; CDS-T46; contrastado con Carbon y GOV.UK). La etiqueta pasa un momento a «Copiado» y se anuncia como mensaje de estado (WCAG 4.1.3). Sin cambios en la API.
- 18/11/2026 · **En `lg`, el icono mide como en `md`** (`size.icon.sm`): con `size.icon.md` el icono pasaba del alto de línea de la etiqueta, 18,2 frente a 20 (CDS-T46; aprobado por el responsable del DSDD el 18/11/2026). El alto del botón no cambia.
- 02/12/2026 · **Texto de 4 palabras y 25 caracteres como mucho, con espacios** (comentario del responsable del DSDD en Figma: «cantidad de caracteres
  máximos»). Los sistemas de referencia no coinciden y todos escriben para interfaces en inglés: unos cuentan caracteres (20 en HRSA y
  en el del Gobierno de Victoria, 24 en Intuit, 30 en el de Agricultura de Australia, 35 en el de VA) y otros palabras (tres en Unity,
  cuatro en Splunk, cinco en American Express). La cifra sale de medir: en la pantalla más estrecha de WCAG 1.4.10 (320 px) y con márgenes
  de 16 px, un botón a todo el ancho mide 288 px; en `lg` y con los dos iconos le quedan 192 px al texto, y la etiqueta mide unos 7 px por
  carácter (Sharp Sans Disp SmBd a 14 px: «Guardar dirección de entrega», 28 caracteres, 195 px), así que caben 27. 25 deja margen para
  las letras anchas, y ningún texto de botón de la fuente pasa de 22. `maxWords` va en `data.label` y en `data.loadingText`; los caracteres,
  en su descripción y en las reglas, porque la norma no tiene campo para ellos. Si el texto no cabe (ampliado al 200 %, Tipo dinámico o
  tamaño de letra del sistema), el botón crece en alto y el texto baja de línea; nunca se corta (WCAG 1.4.4 y 1.4.10), como ya hacían
  Android e iOS.
- 15/12/2026 · **Variante `secondary-inverse`** (decisión del responsable del DSDD, CDS-T76). El Toast pasa a la superficie invertida, y ahí `secondary` se queda
  en 2,37:1 en Coppel Light. Lleva los semánticos `action.inverse.*`: el texto da 16,65:1 en Coppel Light y 11,53:1 en Coppel Dark en reposo,
  y 7,01:1 y 5,28:1 en el peor de sus estados, el pulsado; el anillo, `focus.color.inverse`, 5,28:1 y 4,86:1. Es una variante y no un cambio
  de tema en el contenedor, porque en Figma el tema queda fijado en el máster y no sigue al de la pantalla.
