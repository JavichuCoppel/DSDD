# Button · iOS

**Versión del contrato:** 0.9.0 · **Categoría:** actions · **Responsable:** Equipo DSDD · **Estado en iOS:** beta · **Tecnologías:** UIKit, SwiftUI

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

Esta spec se genera desde `componentes/button/button.contrato.json`, `componentes/button/button.guia.md`, `componentes/button/button.ios.md`, `tokens/componentes/button.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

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

### En iOS

| Estado | Cómo se ve |
|---|---|
| Por defecto | Fondo, borde y texto de la variante |
| Pulsado | UIKit: estado «resaltado» (highlighted), color active de la variante. SwiftUI: el estilo recibe si el botón está pulsado. El color de pulsado del DS sustituye al atenuado de iOS |
| Foco | Solo con teclado físico en iPad: anillo con el token `focus-ring` |
| Hover | Con puntero en iPad: color hover de la variante |
| Deshabilitado | Colores disabled de la variante; no recibe toques |
| Cargando | UIKit: la configuración muestra el indicador de actividad en el lugar del icono. SwiftUI: indicador de progreso en el lugar del icono. En los dos, el botón queda no pulsable y lleva los colores de reposo de la variante, no los de deshabilitado |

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

### En iOS

- **Nivel WCAG:** AA · **Lector de pantalla:** VoiceOver

**Interacción**

- Con VoiceOver: deslizar para llegar al botón y doble toque para activarlo.
- Con teclado en iPad (Acceso total con teclado): Tab hasta el botón y Espacio para activarlo.
- Accesible con Control por botón.

**Lector de pantalla**

- VoiceOver anuncia la etiqueta y «botón» (rasgo de botón).
- Deshabilitado se anuncia como «atenuado»: explicar por qué cerca del botón.
- Al pasar a «Cargando», anunciar el cambio; no basta con el indicador visual.
- El área táctil no baja del mínimo, aunque el botón se vea más pequeño.
- La etiqueta escala con Tipo dinámico: el botón crece en alto, nunca recorta el texto.

**Propiedades de accesibilidad**

- Etiqueta de accesibilidad (solo icono).
- Valor o pista de accesibilidad (cargando).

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

### iOS

Estado en iOS según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| UIKit | beta | 1.3.0 | 06/11/2026 | UIButton con UIButton.Configuration (iOS 15 o superior) |
| SwiftUI | beta | 1.3.0 | 06/11/2026 | Button con un ButtonStyle propio del DS |

#### Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.startIcon` | `configuration.image` con `imagePlacement = .leading` | Imagen antes del texto |
| `data.label` | `configuration.title` | Texto de la etiqueta del `Button` |
| `data.loadingText` | Sustituye a `configuration.title` mientras carga | Sustituye al texto mientras carga |
| `data.endIcon` | `configuration.image` con `imagePlacement = .trailing` | Imagen después del texto |
| `config.variant` | Una subclase del DS que traduce variante y tamaño a la configuración | Un estilo por variante y tamaño |
| `config.size` | La subclase del DS lo traduce a la configuración | Parámetro del estilo |
| `state.loading` | `configuration.showsActivityIndicator` | Parámetro `loading` del estilo, con `ProgressView` en el lugar del icono |
| `state.disabled` | `isEnabled = false` | Se hereda del entorno de la vista (`.disabled`) |
| `accessibility.label` · `accessibility.hint` | `accessibilityLabel` · `accessibilityHint` | `.accessibilityLabel` · `.accessibilityHint` |
| `events.onPress` | Acción del botón (`addAction`) | El cierre `action` del `Button` |

#### Variantes

| Variante | UIKit | SwiftUI |
|---|---|---|
| `primary` | Configuración rellena, con los colores `button.primary.*` | Estilo relleno, con los colores `button.primary.*` |
| `secondary` | Configuración con borde, borde y texto `button.secondary.*` | Estilo con borde, borde y texto `button.secondary.*` |
| `secondary-neutral` | Configuración con borde, borde y texto `button.secondary-neutral.*` | Estilo con borde, borde y texto `button.secondary-neutral.*` |
| `secondary-inverse` | Configuración con borde, borde y texto `button.secondary-inverse.*` | Estilo con borde, borde y texto `button.secondary-inverse.*` |
| `tertiary` | Configuración sin fondo: solo el texto `button.tertiary.*` | Estilo de texto: solo el texto `button.tertiary.*` |
| `danger` | Configuración rellena, con los colores `button.danger.*` | Estilo relleno, con los colores `button.danger.*` |

#### Área táctil y texto

- **Área táctil:** 44 × 44 pt. `sm` y `md` miden menos y amplían el área de toque sin crecer visualmente.
- **Texto escalable:** Tipo dinámico, la etiqueta escala con el ajuste del sistema. El alto es mínimo, no fijo.

#### Reglas de la plataforma

- Los colores salen de un catálogo de colores con el nombre del token.
- Esquinas: radio completo (forma de cápsula) en los tres tamaños: token `button.radius`.

> **Medidas pendientes de validar (CDS-T2).** Igual que en Android: salen de los mismos tokens que web hasta que el
> equipo de App las confirme.

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`button.primary.bg.active` → `Color("button.primary.bg.active")`). Cada ficha enseña solo los de su tecnología.

#### UIKit · Variantes

```swift
let guardar = DSButton(variant: .primary, size: .md)
guardar.setTitle("Guardar", for: .normal)
guardar.addAction(UIAction { _ in guardarDatos() }, for: .touchUpInside)

let cancelar = DSButton(variant: .secondary, size: .md)
cancelar.setTitle("Cancelar", for: .normal)
```

#### UIKit · Colores por estado

```swift
final class DSButton: UIButton {
    init(variant: Variant, size: Size) {
        super.init(frame: .zero)
        var config = UIButton.Configuration.filled()
        config.cornerStyle = .capsule                                  // button.radius
        config.contentInsets = .init(top: 0, leading: size.paddingHorizontal, bottom: 0, trailing: size.paddingHorizontal)
        config.imagePadding = size.gap
        configuration = config
        heightAnchor.constraint(greaterThanOrEqualToConstant: size.height).isActive = true
        focusEffect = UIFocusHaloEffect()                              // anillo de foco en iPad con teclado: button.focus-ring.*
        // Un color por estado, del catálogo de colores con el nombre del token
        configurationUpdateHandler = { boton in
            // Cargando gana a deshabilitado y lleva los colores de reposo
            let cargando = boton.configuration?.showsActivityIndicator == true
            let estado: Estado = cargando ? .default : !boton.isEnabled ? .disabled : boton.isHighlighted ? .active : boton.isHovered ? .hover : .default
            boton.configuration?.baseBackgroundColor = variant.bg(estado)
            boton.configuration?.baseForegroundColor = variant.text(estado)
            boton.configuration?.background.strokeColor = variant.border(estado)
            boton.configuration?.background.strokeWidth = 1             // button.border-width
        }
    }
    required init?(coder: NSCoder) { fatalError("init(coder:) no se usa") }
}
```

#### UIKit · Con iconos y carga

```swift
guardar.configuration?.image = UIImage(named: "add")           // icono add de la biblioteca del DSDD, no un SF Symbol
guardar.configuration?.imagePlacement = .leading

// Cargando: el indicador ocupa el lugar del icono y el botón no se puede pulsar
guardar.configuration?.showsActivityIndicator = true
guardar.configuration?.title = "Guardando"
guardar.isEnabled = false
```

#### SwiftUI · Variantes

```swift
Button("Guardar") { guardar() }
    .buttonStyle(DSButtonStyle(variant: .primary, size: .md))

Button("Cancelar") { volver() }
    .buttonStyle(DSButtonStyle(variant: .secondary, size: .md))
```

#### SwiftUI · Colores por estado

```swift
struct DSButtonStyle: ButtonStyle {
    let variant: Variant
    let size: Size
    var loading = false

    func makeBody(configuration: Configuration) -> some View {
        Cuerpo(configuration: configuration, variant: variant, size: size, loading: loading)
    }

    // Una vista aparte: el hover necesita estado propio, y el estilo solo recibe si está pulsado
    private struct Cuerpo: View {
        let configuration: ButtonStyleConfiguration
        let variant: Variant
        let size: Size
        let loading: Bool
        @Environment(\.isEnabled) private var activo
        @Environment(\.isFocused) private var enfocado
        @State private var sobre = false

        var body: some View {
            // Cargando gana a deshabilitado y lleva los colores de reposo
            let estado: Estado = loading ? .default : !activo ? .disabled : configuration.isPressed ? .active : sobre ? .hover : .default
            configuration.label
                .font(DSFont.label(size))                                // typeface.label, font-size.label.<talla>
                .foregroundStyle(variant.text(estado))
                .padding(.horizontal, size.paddingHorizontal)
                .frame(minHeight: size.height)
                .background(Capsule().fill(variant.bg(estado)))
                .overlay(Capsule().strokeBorder(variant.border(estado), lineWidth: 1))
                .overlay { if enfocado { Capsule().strokeBorder(variant.focusRing, lineWidth: 2).padding(-4) } }  // button.focus-ring.*
                .onHover { sobre = $0 }
        }
    }
}
```

#### SwiftUI · Con iconos y carga

```swift
Button { guardar() } label: {
    HStack(spacing: Size.md.gap) {
        if cargando { ProgressView() } else { Image("add") }
        Text(cargando ? "Guardando" : "Guardar")
    }
}
.buttonStyle(DSButtonStyle(variant: .primary, size: .md, loading: cargando))
.disabled(cargando)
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

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `button`: 103 variables, una por token de «Tokens autorizados», más `button/touch-target`, que no es token: su valor sale de `button.ios.md`. Nunca a un semántico ni a un valor suelto.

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
| 1.0.0 | 05/10/2026 | Beta | Primera especificación para UIKit y SwiftUI |
| 1.1.0 | 03/11/2026 | Beta | Tokens completos (fondo, texto y borde en los cuatro estados de cada variante, `line-height` y transición), todos a semánticos; `danger` más oscuro y texto blanco en los rellenos para llegar a 4,5:1 |
| 1.2.0 | 04/11/2026 | Beta | Opción `iconOnly` y equivalencias de todas las propiedades del contrato |
| 1.2.1 | 04/11/2026 | Beta | Cargando con los colores de reposo; hover y foco en el código |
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
| `componentes/button/button.ios.md` | `02089631dc1ef26aeecf4d108ff7b70e9739c0a8` |
| `tokens/componentes/button.tokens.json` | `acd99202c18afde6854257f4020a59241c7f40fc` |
