# Button · Android

**Versión del contrato:** 0.9.0 · **Categoría:** actions · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** XML, Jetpack Compose

## Propósito y alcance

Elemento interactivo que ejecuta una acción al pulsarlo. Soporta variantes, tamaños y estados.

> **Borrador.** Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Button ejecuta una acción en cuanto se pulsa: guardar, enviar, continuar, eliminar. Es el control con más peso de la interfaz, y su variante dice cuánto importa esa acción frente a las demás de la pantalla.

Si lo que hace es llevar a otra página o a otra sección, no es un botón: es un enlace.

```ejemplo
primary sm: Pequeño
primary: Mediano
primary lg: Grande
```

Esta spec se genera desde `componentes/button/button.contrato.json`, `componentes/button/button.guia.md`, `componentes/button/button.android.md`, `tokens/componentes/button.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

La jerarquía se marca con la variante, nunca con el tamaño ni con un color suelto: una acción principal por sección y, a su lado, las alternativas en variantes de menos peso.

### Cuándo usarlo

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

### Cuándo no usarlo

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

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | Sí | La superficie que se pulsa, con el fondo, el borde y el radio de la variante. |
| `leading-icon` | icon | Con `data.startIcon` | No | Icono antes del texto. |
| `label` | text | Siempre | No | El texto del botón. Es también su nombre accesible. |
| `trailing-icon` | icon | Con `data.endIcon` | No | Icono después del texto. |
| `loading-indicator` | indicator | Con `state.loading` | No | El indicador de carga, mientras dura la operación. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, checkout-pay).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `startIcon` | icon | — | — | No | `leading-icon` | — | Icono antes del texto: el nombre de un icono de la librería del DSDD. |
| `label` | string | — | — | Sí | `label` | — | Texto del botón. Verbo + sustantivo («Guardar dirección»), de 25 caracteres como mucho, con espacios. Como mucho, 4 palabras. |
| `loadingText` | string | — | — | No | `label` | — | Texto que sustituye a label mientras state.loading es true, de 25 caracteres como mucho, con espacios. Como mucho, 4 palabras. |
| `endIcon` | icon | — | — | No | `trailing-icon` | — | Icono después del texto: el nombre de un icono de la librería del DSDD. |

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `variant` | enum | `primary` · `secondary` · `secondary-neutral` · `secondary-inverse` · `tertiary` · `danger` | `primary` | No | `container` | `button.primary.*` · `button.secondary.*` · `button.secondary-neutral.*` · `button.secondary-inverse.*` · `button.tertiary.*` · `button.danger.*` | Jerarquía visual del botón. |
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `container` | `button.size.*` | Tamaño. Las medidas salen de los tokens button.size.\* y el site las pinta en cada plataforma con su unidad. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `loading` | boolean | — | `false` | No | — | — | Muestra el indicador de carga y bloquea el botón durante una operación asíncrona. Anula: `events.onPress`. |
| `disabled` | boolean | — | `false` | No | — | — | No recibe pulsaciones. Debe explicarse a la persona por qué. Anula: `interactions`, `events.onPress`. |

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `container` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `button` · teclado: `activate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | — | — | Nombre accesible cuando tiene que ser distinto de data.label. |
| `hint` | string | — | — | No | — | — | Pista adicional sobre lo que pasa al pulsarlo. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onPress` | event · lleva `none` | — | — | No | — | — | Se emite al pulsar el botón. No se emite con disabled ni con loading: lo dicen sus overrides. Cada plataforma lo traduce en su documento. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

Ninguna.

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

### En Android

| Estado | Cómo se ve |
|---|---|
| Por defecto | Fondo, borde y texto de la variante |
| Pulsado | XML: color active de la variante, declarado por estado en la lista de colores del fondo. Compose: color active, leído del estado de interacción del botón. El color de pulsado del DS sustituye a la onda de Material |
| Foco | Con teclado físico o D-pad: anillo con el token `focus-ring` |
| Hover | Con ratón o trackpad (tablets, Chromebook): color hover de la variante. Compose lo lee del estado de interacción del botón |
| Deshabilitado | Colores disabled de la variante; no recibe toques |
| Cargando | Material no trae estado de carga: indicador circular en el lugar del icono, texto «Cargando…» y botón no pulsable. Con los colores de reposo de la variante, no con los de deshabilitado |

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `button.primary.bg.default` | color | `action.primary.bg.default` | #1C42E8 | #4866EA | Fondo en reposo. |
| `button.primary.bg.hover` | color | `action.primary.bg.hover` | #1430A9 | #1C42E8 | Fondo con el cursor encima. |
| `button.primary.bg.active` | color | `action.primary.bg.active` | #102375 | #1430A9 | Fondo pulsado. |
| `button.primary.bg.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | Fondo deshabilitado. |
| `button.primary.text.default` | color | `action.primary.text.default` | #FFFFFF | #FFFFFF | Texto e icono en reposo. |
| `button.primary.text.hover` | color | `action.primary.text.hover` | #FFFFFF | #FFFFFF | Texto e icono con el cursor encima. |
| `button.primary.text.active` | color | `action.primary.text.active` | #FFFFFF | #FFFFFF | Texto e icono pulsado. |
| `button.primary.text.disabled` | color | `action.primary.text.disabled` | #FFFFFF | #8C8C8C | Texto e icono deshabilitado. |
| `button.primary.border.default` | color | `action.primary.border.default` | #000000 · 0 % | #000000 · 0 % | Borde en reposo. |
| `button.primary.border.hover` | color | `action.primary.border.hover` | #000000 · 0 % | #000000 · 0 % | Borde con el cursor encima. |
| `button.primary.border.active` | color | `action.primary.border.active` | #000000 · 0 % | #000000 · 0 % | Borde pulsado. |
| `button.primary.border.disabled` | color | `action.primary.border.disabled` | #000000 · 0 % | #000000 · 0 % | Borde deshabilitado. |
| `button.primary.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Color del anillo de foco. |
| `button.secondary.bg.default` | color | `action.secondary.bg.default` | #000000 · 0 % | #000000 · 0 % | Fondo en reposo. |
| `button.secondary.bg.hover` | color | `action.secondary.bg.hover` | #CAD2F3 | #0B1542 | Fondo con el cursor encima. |
| `button.secondary.bg.active` | color | `action.secondary.bg.active` | #A1AFEF | #102375 | Fondo pulsado. |
| `button.secondary.bg.disabled` | color | `action.secondary.bg.disabled` | #000000 · 0 % | #000000 · 0 % | Fondo deshabilitado. |
| `button.secondary.text.default` | color | `action.secondary.text.default` | #1C42E8 | #A1AFEF | Texto e icono en reposo. |
| `button.secondary.text.hover` | color | `action.secondary.text.hover` | #1430A9 | #CAD2F3 | Texto e icono con el cursor encima. |
| `button.secondary.text.active` | color | `action.secondary.text.active` | #102375 | #EBEEF9 | Texto e icono pulsado. |
| `button.secondary.text.disabled` | color | `action.secondary.text.disabled` | #A0A0A0 | #6B6B6B | Texto e icono deshabilitado. |
| `button.secondary.border.default` | color | `action.secondary.border.default` | #1C42E8 | #758BEC | Borde en reposo. |
| `button.secondary.border.hover` | color | `action.secondary.border.hover` | #1430A9 | #A1AFEF | Borde con el cursor encima. |
| `button.secondary.border.active` | color | `action.secondary.border.active` | #102375 | #CAD2F3 | Borde pulsado. |
| `button.secondary.border.disabled` | color | `action.secondary.border.disabled` | #B5B5B5 | #4A4A4A | Borde deshabilitado. |
| `button.secondary.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Color del anillo de foco. |
| `button.tertiary.bg.default` | color | `action.tertiary.bg.default` | #000000 · 0 % | #000000 · 0 % | Fondo en reposo. |
| `button.tertiary.bg.hover` | color | `action.tertiary.bg.hover` | #000000 · 0 % | #000000 · 0 % | Fondo con el cursor encima. |
| `button.tertiary.bg.active` | color | `action.tertiary.bg.active` | #000000 · 0 % | #000000 · 0 % | Fondo pulsado. |
| `button.tertiary.bg.disabled` | color | `action.tertiary.bg.disabled` | #000000 · 0 % | #000000 · 0 % | Fondo deshabilitado. |
| `button.tertiary.text.default` | color | `action.tertiary.text.default` | #1C42E8 | #A1AFEF | Texto e icono en reposo. |
| `button.tertiary.text.hover` | color | `action.tertiary.text.hover` | #1430A9 | #CAD2F3 | Texto e icono con el cursor encima. |
| `button.tertiary.text.active` | color | `action.tertiary.text.active` | #102375 | #EBEEF9 | Texto e icono pulsado. |
| `button.tertiary.text.disabled` | color | `action.tertiary.text.disabled` | #A0A0A0 | #6B6B6B | Texto e icono deshabilitado. |
| `button.tertiary.border.default` | color | `action.tertiary.border.default` | #000000 · 0 % | #000000 · 0 % | Borde en reposo. |
| `button.tertiary.border.hover` | color | `action.tertiary.border.hover` | #000000 · 0 % | #000000 · 0 % | Borde con el cursor encima. |
| `button.tertiary.border.active` | color | `action.tertiary.border.active` | #000000 · 0 % | #000000 · 0 % | Borde pulsado. |
| `button.tertiary.border.disabled` | color | `action.tertiary.border.disabled` | #000000 · 0 % | #000000 · 0 % | Borde deshabilitado. |
| `button.tertiary.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Color del anillo de foco. |
| `button.danger.bg.default` | color | `action.danger.bg.default` | #D43328 | #D43328 | Fondo en reposo. |
| `button.danger.bg.hover` | color | `action.danger.bg.hover` | #A1221A | #A1221A | Fondo con el cursor encima. |
| `button.danger.bg.active` | color | `action.danger.bg.active` | #70150F | #70150F | Fondo pulsado. |
| `button.danger.bg.disabled` | color | `action.danger.bg.disabled` | #A0A0A0 | #4A4A4A | Fondo deshabilitado. |
| `button.danger.text.default` | color | `action.danger.text.default` | #FFFFFF | #FFFFFF | Texto e icono en reposo. |
| `button.danger.text.hover` | color | `action.danger.text.hover` | #FFFFFF | #FFFFFF | Texto e icono con el cursor encima. |
| `button.danger.text.active` | color | `action.danger.text.active` | #FFFFFF | #FFFFFF | Texto e icono pulsado. |
| `button.danger.text.disabled` | color | `action.danger.text.disabled` | #FFFFFF | #8C8C8C | Texto e icono deshabilitado. |
| `button.danger.border.default` | color | `action.danger.border.default` | #000000 · 0 % | #000000 · 0 % | Borde en reposo. |
| `button.danger.border.hover` | color | `action.danger.border.hover` | #000000 · 0 % | #000000 · 0 % | Borde con el cursor encima. |
| `button.danger.border.active` | color | `action.danger.border.active` | #000000 · 0 % | #000000 · 0 % | Borde pulsado. |
| `button.danger.border.disabled` | color | `action.danger.border.disabled` | #000000 · 0 % | #000000 · 0 % | Borde deshabilitado. |
| `button.danger.focus-ring` | color | `focus.color.danger` | #A1221A | #FF7269 | Color del anillo de foco. |
| `button.secondary-neutral.bg.default` | color | `action.neutral.bg.default` | #000000 · 0 % | #000000 · 0 % | Fondo en reposo. |
| `button.secondary-neutral.bg.hover` | color | `action.neutral.bg.hover` | #E3E3E3 | #2E2E2E | Fondo con el cursor encima. |
| `button.secondary-neutral.bg.active` | color | `action.neutral.bg.active` | #C9C9C9 | #4A4A4A | Fondo pulsado. |
| `button.secondary-neutral.bg.disabled` | color | `action.neutral.bg.disabled` | #000000 · 0 % | #000000 · 0 % | Fondo deshabilitado. |
| `button.secondary-neutral.text.default` | color | `action.neutral.text.default` | #4A4A4A | #C9C9C9 | Texto e icono en reposo. |
| `button.secondary-neutral.text.hover` | color | `action.neutral.text.hover` | #4A4A4A | #C9C9C9 | Texto e icono con el cursor encima. |
| `button.secondary-neutral.text.active` | color | `action.neutral.text.active` | #4A4A4A | #C9C9C9 | Texto e icono pulsado. |
| `button.secondary-neutral.text.disabled` | color | `action.neutral.text.disabled` | #A0A0A0 | #6B6B6B | Texto e icono deshabilitado. |
| `button.secondary-neutral.border.default` | color | `action.neutral.border.default` | #8C8C8C | #8C8C8C | Borde en reposo. |
| `button.secondary-neutral.border.hover` | color | `action.neutral.border.hover` | #6B6B6B | #A0A0A0 | Borde con el cursor encima. |
| `button.secondary-neutral.border.active` | color | `action.neutral.border.active` | #4A4A4A | #B5B5B5 | Borde pulsado. |
| `button.secondary-neutral.border.disabled` | color | `action.neutral.border.disabled` | #B5B5B5 | #4A4A4A | Borde deshabilitado. |
| `button.secondary-neutral.focus-ring` | color | `focus.color.neutral` | #6B6B6B | #B5B5B5 | Color del anillo de foco. |
| `button.secondary-inverse.bg.default` | color | `action.inverse.bg.default` | #000000 · 0 % | #000000 · 0 % | Fondo en reposo. |
| `button.secondary-inverse.bg.hover` | color | `action.inverse.bg.hover` | #1430A9 | #A1AFEF | Fondo con el cursor encima. |
| `button.secondary-inverse.bg.active` | color | `action.inverse.bg.active` | #1C42E8 | #758BEC | Fondo pulsado. |
| `button.secondary-inverse.bg.disabled` | color | `action.inverse.bg.disabled` | #000000 · 0 % | #000000 · 0 % | Fondo deshabilitado. |
| `button.secondary-inverse.text.default` | color | `action.inverse.text.default` | #FFFFFF | #081754 | Texto e icono en reposo. |
| `button.secondary-inverse.text.hover` | color | `action.inverse.text.hover` | #FFFFFF | #081754 | Texto e icono con el cursor encima. |
| `button.secondary-inverse.text.active` | color | `action.inverse.text.active` | #FFFFFF | #081754 | Texto e icono pulsado. |
| `button.secondary-inverse.text.disabled` | color | `action.inverse.text.disabled` | #6B6B6B | #8C8C8C | Texto e icono deshabilitado. |
| `button.secondary-inverse.border.default` | color | `action.inverse.border.default` | #FFFFFF | #081754 | Borde en reposo. |
| `button.secondary-inverse.border.hover` | color | `action.inverse.border.hover` | #FFFFFF | #081754 | Borde con el cursor encima. |
| `button.secondary-inverse.border.active` | color | `action.inverse.border.active` | #FFFFFF | #081754 | Borde pulsado. |
| `button.secondary-inverse.border.disabled` | color | `action.inverse.border.disabled` | #4A4A4A | #A0A0A0 | Borde deshabilitado. |
| `button.secondary-inverse.focus-ring` | color | `focus.color.inverse` | #758BEC | #1C42E8 | Color del anillo de foco. |
| `button.size.sm.height` | dimension | `size.control.sm` | 32px | 32px | Alto del botón. |
| `button.size.sm.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | Relleno a izquierda y derecha. |
| `button.size.sm.gap` | dimension | `spacing.6` | 6px | 6px | Separación entre icono y texto. |
| `button.size.sm.icon-size` | dimension | `size.icon.xs` | 14px | 14px | Tamaño del icono y del indicador de carga. |
| `button.size.sm.font-size` | dimension | `font-size.label.sm` | 12px | 12px | Tamaño del texto. |
| `button.size.md.height` | dimension | `size.control.md` | 40px | 40px | Alto del botón. |
| `button.size.md.padding-horizontal` | dimension | `spacing.20` | 20px | 20px | Relleno a izquierda y derecha. |
| `button.size.md.gap` | dimension | `spacing.8` | 8px | 8px | Separación entre icono y texto. |
| `button.size.md.icon-size` | dimension | `size.icon.sm` | 16px | 16px | Tamaño del icono y del indicador de carga. |
| `button.size.md.font-size` | dimension | `font-size.label.md` | 14px | 14px | Tamaño del texto. |
| `button.size.lg.height` | dimension | `size.control.lg` | 48px | 48px | Alto del botón. |
| `button.size.lg.padding-horizontal` | dimension | `spacing.24` | 24px | 24px | Relleno a izquierda y derecha. |
| `button.size.lg.gap` | dimension | `spacing.8` | 8px | 8px | Separación entre icono y texto. |
| `button.size.lg.icon-size` | dimension | `size.icon.sm` | 16px | 16px | Tamaño del icono y del indicador de carga. Igual que el md: el icono no pasa del alto de línea de la etiqueta. |
| `button.size.lg.font-size` | dimension | `font-size.label.lg` | 14px | 14px | Tamaño del texto. |
| `button.font-family` | fontFamily | `typeface.label` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Familia del texto. |
| `button.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso del texto. |
| `button.line-height` | number | `line-height.label` | 1.3 | 1.3 | Interlineado del texto. |
| `button.radius` | dimension | `rounded.full` | 999px | 999px | Esquinas: forma de píldora en los tres tamaños. |
| `button.border-width` | dimension | `border-width.1` | 1px | 1px | Grosor del borde. Las variantes sin borde lo pintan transparente: todas miden lo mismo. |
| `button.focus-ring.width` | dimension | `focus.width` | 2px | 2px | Grosor del anillo de foco. |
| `button.focus-ring.offset` | dimension | `focus.offset` | 2px | 2px | Separación entre el botón y su anillo. |
| `button.transition-duration` | duration | `motion.duration.base` | 200ms | 200ms | Duración del cambio de fondo, texto y borde. |
| `button.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | Curva del cambio de fondo, texto y borde. |

## Contenido

Guía de voz: contenido/escritura. Límites: `label`, como mucho 4 palabras; `loadingText`, como mucho 4 palabras.

## Accesibilidad

- `data.label` es el nombre accesible. `accessibility.label` solo hace falta si ese nombre tiene que ser distinto.
- Hover, pulsado y foco con teclado **no son `state` del contrato**: van en `interactions`, en la parte `container`, los pone cada
  plataforma y sus colores vienen de los tokens de la variante. `state.disabled` los anula.
- Cumple el contraste en Coppel Light y en Coppel Dark. El tema lo ponen los tokens: el componente no tiene propiedad de tema.

### En Android

- **Nivel WCAG:** AA · **Lector de pantalla:** TalkBack

**Interacción**

- Con TalkBack: deslizar para llegar al botón y doble toque para activarlo.
- Con teclado físico: Tab hasta el botón y Enter o Espacio para activarlo.
- Accesible con Switch Access y con el mando de dirección (D-pad).

**Lector de pantalla**

- TalkBack anuncia la etiqueta y «botón»: la etiqueta es el propio texto.
- Deshabilitado se anuncia como «desactivado»: explicar por qué cerca del botón.
- Al pasar a «Cargando», anunciar el cambio de estado; no basta con el indicador visual.
- El área táctil no baja del mínimo, aunque el botón se vea más pequeño.
- Contraste mínimo 4,5:1 del texto y 3:1 del borde o fondo contra la pantalla.

**Propiedades de accesibilidad**

- Descripción de contenido (solo icono).
- Descripción de estado (cargando).

## Reglas: siempre y nunca

### Siempre

- La variante primary para la acción principal de la pantalla.
- Un solo botón primary por sección.
- Texto descriptivo de la acción: verbo + sustantivo.
- Texto de 4 palabras y 25 caracteres como mucho, con espacios: así cabe en una línea en el botón más estrecho. Si con el texto ampliado no cabe, el botón crece en alto y el texto baja de línea.
- state.loading durante operaciones asíncronas.
- En una pantalla estrecha, el Button de envío de un formulario ocupa el ancho de su contenedor; en una ancha, el de su texto. Lo maqueta quien lo usa.
- Para copiar un dato, como un número de pedido, quien lo usa cambia un momento data.label por «Copiado» y lo anuncia como mensaje de estado, sin Toast.

### Nunca

- Más de un botón primary en la misma sección.
- danger para acciones que no son destructivas.
- secondary-inverse fuera de una superficie invertida: en un fondo claro no se ve.
- Un botón solo con icono: para eso está el IconButton, con su nombre accesible obligatorio.
- disabled sin explicar a la persona por qué.
- Cortar el texto con puntos suspensivos o encoger la letra para que quepa.

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML | beta | 1.3.0 | 06/11/2026 | MaterialButton (Material Components para Android, tema Material 3) |
| Jetpack Compose | beta | 1.3.0 | 06/11/2026 | Button de Material 3 para Compose, con colores y borde por variante |

#### Cómo se llama cada parte del contrato

| Contrato | XML (MaterialButton) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` | `Modifier.testTag` |
| `data.startIcon` | `app:icon` con `app:iconGravity="textStart"` | Parámetro `startIcon` |
| `data.label` | `android:text` | Parámetro `label` |
| `data.loadingText` | Sustituye a `android:text` mientras carga | Parámetro `loadingText` |
| `data.endIcon` | `app:icon` con `app:iconGravity="textEnd"` | Parámetro `endIcon` |
| `config.variant` | Un estilo por variante: relleno, con contorno o de texto | Parámetro `variant` de `DsButton`, que cambia los colores y el borde sobre el `Button` de Material |
| `config.size` | Un estilo por tamaño | Parámetro `size` |
| `state.loading` | Lo resuelve el DS: Material no trae estado de carga | Parámetro `loading` |
| `state.disabled` | `isEnabled = false` | Parámetro `disabled` |
| `accessibility.label` | `contentDescription` | `Modifier.semantics { contentDescription = … }` |
| `accessibility.hint` | `AccessibilityNodeInfoCompat.setHintText` | Etiqueta de la acción: `Modifier.semantics { onClick(label = …, action = null) }` |
| `events.onPress` | `setOnClickListener` | Parámetro `onPress`, que `DsButton` pasa al `onClick` de Material |

#### Variantes

| Variante | XML | Jetpack Compose |
|---|---|---|
| `primary` | MaterialButton relleno, con los colores `button.primary.*` | `Button` con los colores `button.primary.*` |
| `secondary` | MaterialButton con contorno, borde y texto `button.secondary.*` | `Button` con fondo transparente, borde y texto `button.secondary.*` |
| `secondary-neutral` | MaterialButton con contorno, borde y texto `button.secondary-neutral.*` | `Button` con fondo transparente, borde y texto `button.secondary-neutral.*` |
| `secondary-inverse` | MaterialButton con contorno, borde y texto `button.secondary-inverse.*` | `Button` con fondo transparente, borde y texto `button.secondary-inverse.*` |
| `tertiary` | MaterialButton de texto, sin fondo ni borde: solo el texto `button.tertiary.*` | `Button` con fondo y borde transparentes: solo se ve el texto `button.tertiary.*` |
| `danger` | MaterialButton relleno, con los colores `button.danger.*` | `Button` con los colores `button.danger.*` |

#### Área táctil y texto

- **Área táctil:** 48 × 48 dp. `sm` y `md` miden menos y amplían el área táctil sin crecer visualmente.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema. El alto es mínimo, no fijo.

#### Reglas de la plataforma

- Los colores salen de recursos con el nombre del token (XML) o de un objeto de tokens del DS (Compose). Nunca un
  hexadecimal en el layout.
- Radio completo (forma de píldora) en los tres tamaños: token `button.radius`.

> **Medidas pendientes de validar (CDS-T2).** Salen de los mismos tokens que web: Figma no publica las medidas del
> botón. Pasan a definitivas cuando el equipo de App las confirme.

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`button.primary.bg.active` → `@color/button_primary_bg_active`). Cada ficha enseña solo los de su tecnología.

#### XML · Variantes

```xml
<com.google.android.material.button.MaterialButton
    style="@style/Widget.DSDD.Button.Primary"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="@string/guardar" />

<!-- Secondary, SecondaryNeutral, SecondaryInverse, Tertiary y Danger: el mismo botón con su estilo -->
<com.google.android.material.button.MaterialButton
    style="@style/Widget.DSDD.Button.Secondary"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="@string/cancelar" />
```

#### XML · Colores por estado

```xml
<!-- res/values/themes.xml -->
<style name="Widget.DSDD.Button.Primary" parent="Widget.Material3.Button">
    <item name="backgroundTint">@color/button_primary_bg</item>
    <item name="android:textColor">@color/button_primary_text</item>
    <item name="strokeColor">@color/button_primary_border</item>
    <item name="strokeWidth">@dimen/button_border_width</item>
    <item name="cornerRadius">@dimen/button_radius</item>
    <item name="android:minHeight">@dimen/button_size_md_height</item>
    <item name="android:paddingStart">@dimen/button_size_md_padding_horizontal</item>
    <item name="android:paddingEnd">@dimen/button_size_md_padding_horizontal</item>
    <item name="rippleColor">@android:color/transparent</item>
    <!-- Anillo de foco: un selector con state_focused, con los tokens focus-ring -->
    <item name="android:foreground">@drawable/button_primary_focus_ring</item>
</style>

<!-- res/color/button_primary_bg.xml: un color por estado, de los tokens -->
<selector xmlns:android="http://schemas.android.com/apk/res/android">
    <item android:state_enabled="false" android:color="@color/button_primary_bg_disabled" />
    <item android:state_pressed="true" android:color="@color/button_primary_bg_active" />
    <item android:state_hovered="true" android:color="@color/button_primary_bg_hover" />
    <item android:color="@color/button_primary_bg_default" />
</selector>
```

#### XML · Con iconos y carga

```kotlin
binding.guardar.setIconResource(R.drawable.ic_add)        // icono add de la biblioteca del DSDD
binding.guardar.iconGravity = MaterialButton.ICON_GRAVITY_TEXT_START
binding.guardar.iconPadding = resources.getDimensionPixelSize(R.dimen.button_size_md_gap)

// Material no trae estado de carga: indicador en el lugar del icono y botón no pulsable.
// No se usa isEnabled: pintaría los colores de deshabilitado, y Cargando lleva los de reposo.
fun MaterialButton.cargando(activo: Boolean, texto: CharSequence) {
    isClickable = !activo
    icon = if (activo) IndeterminateDrawable.createCircularDrawable(context, CircularProgressIndicatorSpec(context, null)) else null
    text = texto
}
```

#### Jetpack Compose · Variantes

```kotlin
DsButton("Guardar", onPress = { guardar() })
DsButton("Cancelar", onPress = { volver() }, variant = DsButtonVariant.Secondary)
DsButton("Eliminar", onPress = { borrar() }, variant = DsButtonVariant.Danger, size = DsButtonSize.Lg)
```

#### Jetpack Compose · Colores por estado

```kotlin
@Composable
fun DsButton(
    label: String,
    onPress: () -> Unit,
    modifier: Modifier = Modifier,
    variant: DsButtonVariant = DsButtonVariant.Primary,
    size: DsButtonSize = DsButtonSize.Md,
    disabled: Boolean = false,
    loading: Boolean = false,
    loadingText: String? = null,
    startIcon: ImageVector? = null,
    endIcon: ImageVector? = null,
) {
    val interaccion = remember { MutableInteractionSource() }
    val pulsado by interaccion.collectIsPressedAsState()
    val sobre by interaccion.collectIsHoveredAsState()
    val enfocado by interaccion.collectIsFocusedAsState()
    // Cargando gana a deshabilitado y lleva los colores de reposo
    val estado = when {
        loading -> Estado.Default
        disabled -> Estado.Disabled
        pulsado -> Estado.Active
        sobre -> Estado.Hover
        else -> Estado.Default
    }
    // El color de pulsado del DS sustituye a la onda de Material
    CompositionLocalProvider(LocalRippleConfiguration provides null) {
        Button(
            onClick = onPress,
            enabled = !disabled && !loading,
            interactionSource = interaccion,
            shape = CircleShape,                               // button.radius
            border = BorderStroke(DsTokens.ButtonBorderWidth, variant.border(estado)),
            colors = ButtonDefaults.buttonColors(
                containerColor = variant.bg(estado), contentColor = variant.text(estado),
                disabledContainerColor = variant.bg(estado), disabledContentColor = variant.text(estado),
            ),
            contentPadding = PaddingValues(horizontal = size.paddingHorizontal),
            modifier = modifier.heightIn(min = size.height).anilloDeFoco(enfocado, variant),  // button.focus-ring.*
        ) { Contenido(label, loading, loadingText, startIcon, endIcon, size) }
    }
}
```

#### Jetpack Compose · Con iconos y carga

```kotlin
@Composable
private fun Contenido(label: String, loading: Boolean, loadingText: String?, startIcon: ImageVector?, endIcon: ImageVector?, size: DsButtonSize) {
    Row(horizontalArrangement = Arrangement.spacedBy(size.gap), verticalAlignment = Alignment.CenterVertically) {
        when {
            loading -> CircularProgressIndicator(Modifier.size(size.iconSize), strokeWidth = 2.dp, color = LocalContentColor.current)
            startIcon != null -> Icon(startIcon, contentDescription = null, modifier = Modifier.size(size.iconSize))
        }
        Text(if (loading) loadingText ?: label else label, style = DsType.label(size))
        if (endIcon != null && !loading) Icon(endIcon, contentDescription = null, modifier = Modifier.size(size.iconSize))
    }
}
```

## Traducción a Figma

Component set `Button`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `variant` | variante | `primary` · `secondary` · `secondary-neutral` · `secondary-inverse` · `tertiary` · `danger` | `config.variant` |
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `state` | variante | los estados de la plataforma | interactions |
| `startIcon` | booleano | — | `data.startIcon`: enseña `leading-icon` |
| `startIconName` | cambio de instancia | un recurso de [DSDD] Icons, Spots & Assets | `data.startIcon` |
| `label` | texto | — | `data.label` |
| `loadingText` | texto | — | `data.loadingText` |
| `endIcon` | booleano | — | `data.endIcon`: enseña `trailing-icon` |
| `endIconName` | cambio de instancia | un recurso de [DSDD] Icons, Spots & Assets | `data.endIcon` |

**Sin propiedad propia en Figma:**

- `state.loading`: es el valor `loading` de la variante `state`
- `state.disabled`: es el valor `disabled` de la variante `state`

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `button`: 103 variables, una por token de «Tokens autorizados», más `button/touch-target`, que no es token: su valor sale de `button.android.md`. Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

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

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 1.0.0 | 05/10/2026 | Beta | Primera especificación para XML y Jetpack Compose |
| 1.1.0 | 03/11/2026 | Beta | Tokens completos (fondo, texto y borde en los cuatro estados de cada variante, `line-height` y transición), todos a semánticos; `danger` más oscuro y texto blanco en los rellenos para llegar a 4,5:1 |
| 1.2.0 | 04/11/2026 | Beta | Opción `iconOnly` y equivalencias de todas las propiedades del contrato |
| 1.2.1 | 04/11/2026 | Beta | Cargando con los colores de reposo; hover y foco en el código; sin onda de Material; `onPress` y el `Button` base, como en el código |
| 1.2.2 | 05/11/2026 | Beta | Los ejemplos usan los iconos de la biblioteca del DSDD |
| 1.2.3 | 05/11/2026 | Beta | Archivo renombrado, y secciones con los nombres de la norma |
| 1.2.4 | 06/11/2026 | Beta | Medidas por su token, y área con su valor |
| 1.3.0 | 12/11/2026 | Beta | Iconos en `data.startIcon` y `data.endIcon` |
| 0.5.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |

## Contrato completo · JSON

Contenido íntegro de `componentes/button/button.contrato.json`, con SHA-1 `e3c4db8d54ca25995e02cba5c0a3ed93a4f38079`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "button",
  "name": "Button",
  "version": "0.9.0",
  "category": "actions",
  "description": "Elemento interactivo que ejecuta una acción al pulsarlo. Soporta variantes, tamaños y estados.",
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
      "description": "La superficie que se pulsa, con el fondo, el borde y el radio de la variante."
    },
    {
      "name": "leading-icon",
      "kind": "icon",
      "presentWhen": "data.startIcon",
      "description": "Icono antes del texto."
    },
    {
      "name": "label",
      "kind": "text",
      "required": true,
      "description": "El texto del botón. Es también su nombre accesible."
    },
    {
      "name": "trailing-icon",
      "kind": "icon",
      "presentWhen": "data.endIcon",
      "description": "Icono después del texto."
    },
    {
      "name": "loading-indicator",
      "kind": "indicator",
      "presentWhen": "state.loading",
      "description": "El indicador de carga, mientras dura la operación."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, checkout-pay)."
  },
  "data": [
    {
      "name": "startIcon",
      "type": "icon",
      "part": "leading-icon",
      "description": "Icono antes del texto: el nombre de un icono de la librería del DSDD."
    },
    {
      "name": "label",
      "type": "string",
      "required": true,
      "description": "Texto del botón. Verbo + sustantivo («Guardar dirección»), de 25 caracteres como mucho, con espacios.",
      "part": "label",
      "maxWords": 4
    },
    {
      "name": "loadingText",
      "type": "string",
      "description": "Texto que sustituye a label mientras state.loading es true, de 25 caracteres como mucho, con espacios.",
      "part": "label",
      "maxWords": 4
    },
    {
      "name": "endIcon",
      "type": "icon",
      "part": "trailing-icon",
      "description": "Icono después del texto: el nombre de un icono de la librería del DSDD."
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "variant",
      "type": "enum",
      "values": [
        "primary",
        "secondary",
        "secondary-neutral",
        "secondary-inverse",
        "tertiary",
        "danger"
      ],
      "default": "primary",
      "description": "Jerarquía visual del botón.",
      "tokens": [
        "button.primary.*",
        "button.secondary.*",
        "button.secondary-neutral.*",
        "button.secondary-inverse.*",
        "button.tertiary.*",
        "button.danger.*"
      ],
      "tokenGroups": {
        "primary": "button.primary",
        "secondary": "button.secondary",
        "secondary-neutral": "button.secondary-neutral",
        "secondary-inverse": "button.secondary-inverse",
        "tertiary": "button.tertiary",
        "danger": "button.danger"
      },
      "part": "container"
    },
    {
      "name": "size",
      "type": "enum",
      "values": [
        "sm",
        "md",
        "lg"
      ],
      "default": "md",
      "description": "Tamaño. Las medidas salen de los tokens button.size.* y el site las pinta en cada plataforma con su unidad.",
      "tokens": [
        "button.size.*"
      ],
      "part": "container"
    }
  ],
  "state": [
    {
      "name": "loading",
      "type": "boolean",
      "default": false,
      "description": "Muestra el indicador de carga y bloquea el botón durante una operación asíncrona.",
      "overrides": [
        "events.onPress"
      ]
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "No recibe pulsaciones. Debe explicarse a la persona por qué.",
      "overrides": [
        "interactions",
        "events.onPress"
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
    "role": "button",
    "keyboard": [
      "activate"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "description": "Nombre accesible cuando tiene que ser distinto de data.label."
      },
      {
        "name": "hint",
        "type": "string",
        "description": "Pista adicional sobre lo que pasa al pulsarlo."
      }
    ]
  },
  "events": [
    {
      "name": "onPress",
      "type": "event",
      "payload": "none",
      "description": "Se emite al pulsar el botón. No se emite con disabled ni con loading: lo dicen sus overrides. Cada plataforma lo traduce en su documento."
    }
  ],
  "constraints": [],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "La variante primary para la acción principal de la pantalla.",
      "Un solo botón primary por sección.",
      "Texto descriptivo de la acción: verbo + sustantivo.",
      "Texto de 4 palabras y 25 caracteres como mucho, con espacios: así cabe en una línea en el botón más estrecho. Si con el texto ampliado no cabe, el botón crece en alto y el texto baja de línea.",
      "state.loading durante operaciones asíncronas.",
      "En una pantalla estrecha, el Button de envío de un formulario ocupa el ancho de su contenedor; en una ancha, el de su texto. Lo maqueta quien lo usa.",
      "Para copiar un dato, como un número de pedido, quien lo usa cambia un momento data.label por «Copiado» y lo anuncia como mensaje de estado, sin Toast."
    ],
    "never": [
      "Más de un botón primary en la misma sección.",
      "danger para acciones que no son destructivas.",
      "secondary-inverse fuera de una superficie invertida: en un fondo claro no se ve.",
      "Un botón solo con icono: para eso está el IconButton, con su nombre accesible obligatorio.",
      "disabled sin explicar a la persona por qué.",
      "Cortar el texto con puntos suspensivos o encoger la letra para que quepa."
    ]
  }
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/button/button.contrato.json` | `e3c4db8d54ca25995e02cba5c0a3ed93a4f38079` |
| `componentes/button/button.guia.md` | `443ff023239ce0d263e67699b826eb4d1e4b702d` |
| `componentes/button/button.android.md` | `26f090525df9dd46cac4569aefd95e5515b1580a` |
| `tokens/componentes/button.tokens.json` | `acd99202c18afde6854257f4020a59241c7f40fc` |
