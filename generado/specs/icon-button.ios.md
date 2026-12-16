# IconButton · iOS

**Versión del contrato:** 0.8.0 · **Categoría:** actions · **Responsable:** Equipo DSDD · **Estado en iOS:** beta · **Tecnologías:** UIKit, SwiftUI

## Propósito y alcance

Ejecuta una acción con un solo icono, sin texto visible, cuando el icono basta para entenderla: cerrar, compartir, marcar como favorito o pasar de imagen.

> **Borrador.** Propuesta de /dsdd del 14/11/2026, pendiente de revisar por Diseño y Desarrollo. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El IconButton ejecuta una acción con un solo icono, sin texto visible: cerrar, compartir, marcar como favorito, pasar a la imagen siguiente. Es un círculo del tamaño de un control, con el icono en el centro, y su nombre está en `data.label` aunque no se vea.

Si la acción necesita palabras para entenderse, no es un IconButton: es un Button. Si lleva a otra página desde el contenido, es un enlace; las acciones de una barra que abren otra pantalla, como Buscar o el carrito del TopBar y de la cabecera del sitio, sí son IconButton.

```ejemplo
tertiary-neutral sm: Cerrar
tertiary-neutral: Cerrar
tertiary-neutral lg: Cerrar
```

Esta spec se genera desde `componentes/icon-button/icon-button.contrato.json`, `componentes/icon-button/icon-button.guia.md`, `componentes/icon-button/icon-button.ios.md`, `tokens/componentes/icon-button.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

Acciones que se repiten o que se reconocen por su icono: cerrar un Alert o un Modal, las flechas de un carrusel de Coppel.com sobre la imagen del producto, el corazón de favoritos de una tarjeta de producto en las apps, compartir una ficha. La jerarquía se marca con la variante, igual que en el Button: una acción principal por sección y, a su lado, las de menos peso.

### Cuándo usarlo

```ejemplo
tertiary-neutral: Cerrar
elevated: Imagen siguiente
```

- `data.label` con lo que hace el botón, aunque no se vea: es su nombre accesible.
- Un icono que se entienda sin texto: cerrar, compartir, favorito, anterior y siguiente.
- `tertiary-neutral` para cerrar un Alert o un Modal y para las barras de herramientas.
- `elevated` para un botón que va sobre una imagen o un carrusel.
- `config.toggleable` con `data.selectedIcon` para lo que se activa y se desactiva, como un favorito o mostrar una contraseña, solo en `tertiary-neutral` y `elevated`.
- `state.loading` mientras se guarda el cambio.
- `data.selectedIcon` enseña el estado activado, nunca la acción siguiente, en todos los IconButton de una misma barra.
- En las acciones que se repiten en cada fila, `tertiary-neutral` si el icono basta y un Button `tertiary` si necesita texto; nunca `primary`, y `danger` solo para borrar.
- Para copiar un dato, quien lo usa cambia un momento `data.icon` por `check-mark` y `data.label` por «Copiado», y lo anuncia como mensaje de estado, sin Toast.

### Cuándo no usarlo

```ejemplo
primary: Guardar
primary: Enviar
```

- Para una acción que necesita texto para entenderse: eso es un Button.
- Para llevar a otra página desde el contenido: eso es un enlace. Las acciones de una barra que abren otra pantalla, como el carrito del TopBar o de la cabecera del sitio, sí son IconButton.
- Más de un IconButton `primary` en la misma sección.
- El color como única señal de que está activado: cambia también el icono.
- `disabled` sin explicar a la persona por qué.
- `tertiary-inverse` fuera de una superficie invertida: en un fondo claro no se ve.
- `config.toggleable` en `primary`, `secondary`, `secondary-neutral`, `tertiary-inverse` o `danger`: activar y desactivar es una acción de apoyo, en `tertiary-neutral` o en `elevated`.

## Anatomía

```ejemplo
secondary: Compartir
```

1. **Contenedor** (`container`): el círculo que se pulsa. Lleva el fondo, el borde y la sombra de la variante, y su lado es el del tamaño (`icon-button.size.<talla>.height`). El área que se pulsa puede ser mayor que el círculo: la fija cada implementación de plataforma.
2. **Icono** (`icon`): `data.icon`, centrado, de `icon-button.size.<talla>.icon-size`. Con `config.toggleable` y `bindings.selected` en `true`, `data.selectedIcon`.
3. **Indicador de carga** (`loading-indicator`): solo con `state.loading`. Ocupa el lugar del icono mientras dura la operación.

**Otros tokens del componente.** Movimiento: `icon-button.transition-duration`, `icon-button.transition-easing`. Medidas: `icon-button.border-width`. Qué pinta cada uno lo dice su descripción en `icon-button.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | Sí | El círculo que se pulsa, con el fondo, el borde y la sombra de la variante. Su lado es el del tamaño; el área que se pulsa puede ser mayor que el círculo. |
| `icon` | icon | Siempre | No | El icono de la acción, centrado. Con config.toggleable y bindings.selected en true, el icono de activado. |
| `loading-indicator` | indicator | Con `state.loading` | No | El indicador de carga, en el lugar del icono, mientras dura la operación. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, product-card-favorite).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | Sí | — | — | Lo que hace el botón, en palabras. No se pinta: es el nombre accesible y el texto de su tooltip («Cerrar», «Compartir», «Agregar a favoritos»). Como mucho, 4 palabras. |
| `icon` | icon | — | — | Sí | `icon` | — | Icono de la acción: el nombre de un icono de la librería del DSDD. |
| `selectedIcon` | icon | — | — | No | `icon` | — | Icono que sustituye a data.icon mientras bindings.selected es true, como el corazón relleno frente al de contorno. Solo con config.toggleable. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `selected` | boolean | `false` | `onSelectedChange` | `container` | Si está activado, solo con config.toggleable: la persona lo cambia al pulsarlo, se emite onSelectedChange y su valor lo guarda quien usa el componente. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `variant` | enum | `primary` · `secondary` · `secondary-neutral` · `tertiary-neutral` · `tertiary-inverse` · `danger` · `elevated` | `tertiary-neutral` | No | `container` | `icon-button.primary.*` · `icon-button.secondary.*` · `icon-button.secondary-neutral.*` · `icon-button.tertiary-neutral.*` · `icon-button.tertiary-inverse.*` · `icon-button.danger.*` · `icon-button.elevated.*` | Jerarquía visual. Las cuatro que comparte con el Button (primary, secondary, secondary-neutral y danger) pesan lo mismo que en él; tertiary-neutral es la acción de apoyo sin color de marca (cerrar, una barra de herramientas), tertiary-inverse, la misma sobre una superficie invertida, como cerrar un Toast, y elevated, la que va sobre una imagen. |
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `container` | `icon-button.size.*` | Lado del círculo y tamaño del icono. Las medidas salen de los tokens icon-button.size.\*; el área que se pulsa la fija cada plataforma. |
| `toggleable` | boolean | — | `false` | No | — | — | Se activa y se desactiva al pulsarlo, como marcar un favorito o mostrar una contraseña: guarda bindings.selected y se anuncia como botón de alternar. Solo en tertiary-neutral y elevated. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `loading` | boolean | — | `false` | No | — | — | Muestra el indicador de carga en el lugar del icono y bloquea el botón durante una operación asíncrona. Anula: `events.onPress`, `events.onSelectedChange`. |
| `disabled` | boolean | — | `false` | No | — | — | No recibe pulsaciones. Debe explicarse a la persona por qué. Anula: `interactions`, `events.onPress`, `events.onSelectedChange`. |

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `container` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `button` · teclado: `activate` · `toggle`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `hint` | string | — | — | No | — | — | Pista adicional sobre lo que pasa al pulsarlo, si data.label no basta. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onPress` | event · lleva `none` | — | — | No | — | — | Se emite al pulsar el botón. No se emite con disabled ni con loading: lo dicen sus overrides. |
| `onSelectedChange` | event · lleva `boolean` | — | — | No | — | — | Solo con config.toggleable: se emite al pulsarlo, con el valor nuevo de bindings.selected. Es su evento de cambio. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.toggleable` = `true` | que esté `data.selectedIcon` | error | Un IconButton que se activa y se desactiva necesita su icono de activado: el cambio no puede ser solo de color. |
| `config.variant` = `primary` | que no esté `config.toggleable` | error | Activar y desactivar es una acción de apoyo: solo en tertiary-neutral y elevated, no en primary. |
| `config.variant` = `secondary` | que no esté `config.toggleable` | error | Activar y desactivar es una acción de apoyo: solo en tertiary-neutral y elevated, no en secondary. |
| `config.variant` = `secondary-neutral` | que no esté `config.toggleable` | error | Activar y desactivar es una acción de apoyo: solo en tertiary-neutral y elevated, no en secondary-neutral. |
| `config.variant` = `tertiary-inverse` | que no esté `config.toggleable` | error | Activar y desactivar es una acción de apoyo: solo en tertiary-neutral y elevated, no en tertiary-inverse. |
| `config.variant` = `danger` | que no esté `config.toggleable` | error | Activar y desactivar es una acción de apoyo: solo en tertiary-neutral y elevated, no en danger. |

## Variantes y jerarquías

```ejemplo
primary: Agregar
secondary: Compartir
secondary-neutral: Filtrar
tertiary-neutral: Cerrar
tertiary-inverse: Cerrar
danger: Eliminar
elevated: Imagen siguiente
```

| Variante | Jerarquía | Cuándo |
|---|---|---|
| `primary` | 1 · Principal | La acción principal de la sección cuando cabe en un icono, como el más que agrega. Una por sección. |
| `secondary` | 2 · Secundaria | Una alternativa con color de marca: compartir, editar. |
| `secondary-neutral` | 2 · Secundaria neutra | Como `secondary`, cuando el color de marca compite con el contenido: filtros, ordenar. |
| `tertiary-neutral` | 3 · Terciaria neutra | Cerrar un Alert o un Modal, las barras de herramientas: el icono, del color de los iconos, y sin fondo en reposo. Es la variante por defecto. |
| `tertiary-inverse` | 3 · Terciaria invertida | Cerrar algo que va sobre `surface.inverse.default`, como el [Toast](#/componentes/toast): el icono, claro en Coppel Light y oscuro en Coppel Dark. No se activa ni se desactiva. |
| `danger` | Destructiva | Borrar algo que no se puede deshacer, como la papelera de una fila. Pide confirmación. |
| `elevated` | Sobre imagen | Encima de una foto o un carrusel: superficie elevada que flota con la sombra `elevation.low`, sin borde, para que se vea sobre cualquier imagen. |

## Estados

```ejemplo
primary: Agregar
primary hover: Agregar
primary press: Agregar
primary focus: Agregar
primary disabled: Agregar
primary loading: Agregar
```

| Estado | Qué pasa |
|---|---|
| Default | En reposo: los colores `default` de la variante. |
| Hover | El cursor está encima (web, y tablets con ratón): los colores `hover`. En `tertiary-neutral` y `elevated`, un sombreado detrás del icono. |
| Pulsado | Mientras se pulsa: los colores `active`. |
| Foco | Con teclado: el anillo `focus-ring` de la variante, de `icon-button.focus-ring.width` y separado `icon-button.focus-ring.offset`. |
| Activado | Solo con `config.toggleable`: `bindings.selected` en `true` cambia el icono a `data.selectedIcon` y pinta el botón con los colores `selected` de su variante: relleno de marca e icono claro. Solo en `tertiary-neutral` y `elevated`. Son dos señales, la forma y el fondo, y ninguna depende solo del color. Con el cursor y al pulsar, los `selected` de `hover` y `active`. |
| Deshabilitado | `state.disabled`: los colores `disabled`; no recibe pulsaciones. Expliquen a la persona por qué. |
| Cargando | `state.loading`: el indicador sustituye al icono y no recibe pulsaciones. Lleva los colores `default` de la variante, como el Button. |
| Deshabilitado y cargando | Si coinciden, se pinta como Cargando. |

### En iOS

| Estado | Cómo se ve |
|---|---|
| Por defecto | Fondo, borde e icono de la variante |
| Pulsado | UIKit: estado «resaltado» (highlighted), color active de la variante. SwiftUI: el estilo recibe si el botón está pulsado. El color de pulsado del DS sustituye al atenuado de iOS |
| Foco | Solo con teclado físico en iPad: anillo con el token `focus-ring` de la variante |
| Hover | Con puntero en iPad: color hover de la variante |
| Activado | Con `toggleable`: el icono pasa a `data.selectedIcon`. VoiceOver dice «seleccionado» |
| Deshabilitado | Colores disabled de la variante; no recibe toques |
| Cargando | El indicador de actividad en el lugar del icono, botón no pulsable y colores de reposo de la variante |

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `icon-button.primary.bg.default` | color | `action.primary.bg.default` | #1C42E8 | #4866EA | Fondo en reposo. |
| `icon-button.primary.bg.hover` | color | `action.primary.bg.hover` | #1430A9 | #1C42E8 | Fondo con el cursor encima. |
| `icon-button.primary.bg.active` | color | `action.primary.bg.active` | #102375 | #1430A9 | Fondo pulsado. |
| `icon-button.primary.bg.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | Fondo deshabilitado. |
| `icon-button.primary.icon.default` | color | `action.primary.text.default` | #FFFFFF | #FFFFFF | Icono en reposo. |
| `icon-button.primary.icon.hover` | color | `action.primary.text.hover` | #FFFFFF | #FFFFFF | Icono con el cursor encima. |
| `icon-button.primary.icon.active` | color | `action.primary.text.active` | #FFFFFF | #FFFFFF | Icono pulsado. |
| `icon-button.primary.icon.disabled` | color | `action.primary.text.disabled` | #FFFFFF | #8C8C8C | Icono deshabilitado. |
| `icon-button.primary.border.default` | color | `action.primary.border.default` | #000000 · 0 % | #000000 · 0 % | Borde en reposo. |
| `icon-button.primary.border.hover` | color | `action.primary.border.hover` | #000000 · 0 % | #000000 · 0 % | Borde con el cursor encima. |
| `icon-button.primary.border.active` | color | `action.primary.border.active` | #000000 · 0 % | #000000 · 0 % | Borde pulsado. |
| `icon-button.primary.border.disabled` | color | `action.primary.border.disabled` | #000000 · 0 % | #000000 · 0 % | Borde deshabilitado. |
| `icon-button.primary.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco con teclado. |
| `icon-button.secondary.bg.default` | color | `action.secondary.bg.default` | #000000 · 0 % | #000000 · 0 % | Fondo en reposo. |
| `icon-button.secondary.bg.hover` | color | `action.secondary.bg.hover` | #CAD2F3 | #0B1542 | Fondo con el cursor encima. |
| `icon-button.secondary.bg.active` | color | `action.secondary.bg.active` | #A1AFEF | #102375 | Fondo pulsado. |
| `icon-button.secondary.bg.disabled` | color | `action.secondary.bg.disabled` | #000000 · 0 % | #000000 · 0 % | Fondo deshabilitado. |
| `icon-button.secondary.icon.default` | color | `action.secondary.text.default` | #1C42E8 | #A1AFEF | Icono en reposo. |
| `icon-button.secondary.icon.hover` | color | `action.secondary.text.hover` | #1430A9 | #CAD2F3 | Icono con el cursor encima. |
| `icon-button.secondary.icon.active` | color | `action.secondary.text.active` | #102375 | #EBEEF9 | Icono pulsado. |
| `icon-button.secondary.icon.disabled` | color | `action.secondary.text.disabled` | #A0A0A0 | #6B6B6B | Icono deshabilitado. |
| `icon-button.secondary.border.default` | color | `action.secondary.border.default` | #1C42E8 | #758BEC | Borde en reposo. |
| `icon-button.secondary.border.hover` | color | `action.secondary.border.hover` | #1430A9 | #A1AFEF | Borde con el cursor encima. |
| `icon-button.secondary.border.active` | color | `action.secondary.border.active` | #102375 | #CAD2F3 | Borde pulsado. |
| `icon-button.secondary.border.disabled` | color | `action.secondary.border.disabled` | #B5B5B5 | #4A4A4A | Borde deshabilitado. |
| `icon-button.secondary.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco con teclado. |
| `icon-button.secondary-neutral.bg.default` | color | `action.neutral.bg.default` | #000000 · 0 % | #000000 · 0 % | Fondo en reposo. |
| `icon-button.secondary-neutral.bg.hover` | color | `action.neutral.bg.hover` | #E3E3E3 | #2E2E2E | Fondo con el cursor encima. |
| `icon-button.secondary-neutral.bg.active` | color | `action.neutral.bg.active` | #C9C9C9 | #4A4A4A | Fondo pulsado. |
| `icon-button.secondary-neutral.bg.disabled` | color | `action.neutral.bg.disabled` | #000000 · 0 % | #000000 · 0 % | Fondo deshabilitado. |
| `icon-button.secondary-neutral.icon.default` | color | `action.neutral.text.default` | #4A4A4A | #C9C9C9 | Icono en reposo. |
| `icon-button.secondary-neutral.icon.hover` | color | `action.neutral.text.hover` | #4A4A4A | #C9C9C9 | Icono con el cursor encima. |
| `icon-button.secondary-neutral.icon.active` | color | `action.neutral.text.active` | #4A4A4A | #C9C9C9 | Icono pulsado. |
| `icon-button.secondary-neutral.icon.disabled` | color | `action.neutral.text.disabled` | #A0A0A0 | #6B6B6B | Icono deshabilitado. |
| `icon-button.secondary-neutral.border.default` | color | `action.neutral.border.default` | #8C8C8C | #8C8C8C | Borde en reposo. |
| `icon-button.secondary-neutral.border.hover` | color | `action.neutral.border.hover` | #6B6B6B | #A0A0A0 | Borde con el cursor encima. |
| `icon-button.secondary-neutral.border.active` | color | `action.neutral.border.active` | #4A4A4A | #B5B5B5 | Borde pulsado. |
| `icon-button.secondary-neutral.border.disabled` | color | `action.neutral.border.disabled` | #B5B5B5 | #4A4A4A | Borde deshabilitado. |
| `icon-button.secondary-neutral.focus-ring` | color | `focus.color.neutral` | #6B6B6B | #B5B5B5 | Anillo de foco con teclado. |
| `icon-button.tertiary-neutral.bg.default` | color | `action.tertiary.bg.default` | #000000 · 0 % | #000000 · 0 % | Fondo en reposo. |
| `icon-button.tertiary-neutral.bg.hover` | color | `surface.states.hover-subtle` | #CAD2F3 | #0B1542 | Fondo con el cursor encima. |
| `icon-button.tertiary-neutral.bg.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | Fondo pulsado. |
| `icon-button.tertiary-neutral.bg.disabled` | color | `action.tertiary.bg.disabled` | #000000 · 0 % | #000000 · 0 % | Fondo deshabilitado. |
| `icon-button.tertiary-neutral.icon.default` | color | `icon.default` | #081754 | #E3E3E3 | Icono en reposo. |
| `icon-button.tertiary-neutral.icon.hover` | color | `icon.default` | #081754 | #E3E3E3 | Icono con el cursor encima. |
| `icon-button.tertiary-neutral.icon.active` | color | `icon.default` | #081754 | #E3E3E3 | Icono pulsado. |
| `icon-button.tertiary-neutral.icon.disabled` | color | `action.neutral.text.disabled` | #A0A0A0 | #6B6B6B | Icono deshabilitado. |
| `icon-button.tertiary-neutral.border.default` | color | `action.tertiary.border.default` | #000000 · 0 % | #000000 · 0 % | Borde en reposo. |
| `icon-button.tertiary-neutral.border.hover` | color | `action.tertiary.border.hover` | #000000 · 0 % | #000000 · 0 % | Borde con el cursor encima. |
| `icon-button.tertiary-neutral.border.active` | color | `action.tertiary.border.active` | #000000 · 0 % | #000000 · 0 % | Borde pulsado. |
| `icon-button.tertiary-neutral.border.disabled` | color | `action.tertiary.border.disabled` | #000000 · 0 % | #000000 · 0 % | Borde deshabilitado. |
| `icon-button.tertiary-neutral.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco con teclado. |
| `icon-button.tertiary-neutral.selected.bg.default` | color | `action.primary.bg.default` | #1C42E8 | #4866EA | Fondo activado. |
| `icon-button.tertiary-neutral.selected.bg.hover` | color | `action.primary.bg.hover` | #1430A9 | #1C42E8 | Fondo activado con el cursor encima. |
| `icon-button.tertiary-neutral.selected.bg.active` | color | `action.primary.bg.active` | #102375 | #1430A9 | Fondo activado y pulsado. |
| `icon-button.tertiary-neutral.selected.icon.default` | color | `action.primary.text.default` | #FFFFFF | #FFFFFF | Icono activado. |
| `icon-button.tertiary-neutral.selected.icon.hover` | color | `action.primary.text.hover` | #FFFFFF | #FFFFFF | Icono activado con el cursor encima. |
| `icon-button.tertiary-neutral.selected.icon.active` | color | `action.primary.text.active` | #FFFFFF | #FFFFFF | Icono activado y pulsado. |
| `icon-button.tertiary-neutral.selected.border.default` | color | `action.primary.border.default` | #000000 · 0 % | #000000 · 0 % | Borde activado. |
| `icon-button.tertiary-inverse.bg.default` | color | `action.inverse.bg.default` | #000000 · 0 % | #000000 · 0 % | Fondo en reposo. |
| `icon-button.tertiary-inverse.bg.hover` | color | `action.inverse.bg.hover` | #1430A9 | #A1AFEF | Fondo con el cursor encima. |
| `icon-button.tertiary-inverse.bg.active` | color | `action.inverse.bg.active` | #1C42E8 | #758BEC | Fondo pulsado. |
| `icon-button.tertiary-inverse.bg.disabled` | color | `action.inverse.bg.disabled` | #000000 · 0 % | #000000 · 0 % | Fondo deshabilitado. |
| `icon-button.tertiary-inverse.icon.default` | color | `action.inverse.text.default` | #FFFFFF | #081754 | Icono en reposo. |
| `icon-button.tertiary-inverse.icon.hover` | color | `action.inverse.text.hover` | #FFFFFF | #081754 | Icono con el cursor encima. |
| `icon-button.tertiary-inverse.icon.active` | color | `action.inverse.text.active` | #FFFFFF | #081754 | Icono pulsado. |
| `icon-button.tertiary-inverse.icon.disabled` | color | `action.inverse.text.disabled` | #6B6B6B | #8C8C8C | Icono deshabilitado. |
| `icon-button.tertiary-inverse.border.default` | color | `action.tertiary.border.default` | #000000 · 0 % | #000000 · 0 % | Borde en reposo. |
| `icon-button.tertiary-inverse.border.hover` | color | `action.tertiary.border.hover` | #000000 · 0 % | #000000 · 0 % | Borde con el cursor encima. |
| `icon-button.tertiary-inverse.border.active` | color | `action.tertiary.border.active` | #000000 · 0 % | #000000 · 0 % | Borde pulsado. |
| `icon-button.tertiary-inverse.border.disabled` | color | `action.tertiary.border.disabled` | #000000 · 0 % | #000000 · 0 % | Borde deshabilitado. |
| `icon-button.tertiary-inverse.focus-ring` | color | `focus.color.inverse` | #758BEC | #1C42E8 | Anillo de foco con teclado. |
| `icon-button.danger.bg.default` | color | `action.danger.bg.default` | #D43328 | #D43328 | Fondo en reposo. |
| `icon-button.danger.bg.hover` | color | `action.danger.bg.hover` | #A1221A | #A1221A | Fondo con el cursor encima. |
| `icon-button.danger.bg.active` | color | `action.danger.bg.active` | #70150F | #70150F | Fondo pulsado. |
| `icon-button.danger.bg.disabled` | color | `action.danger.bg.disabled` | #A0A0A0 | #4A4A4A | Fondo deshabilitado. |
| `icon-button.danger.icon.default` | color | `action.danger.text.default` | #FFFFFF | #FFFFFF | Icono en reposo. |
| `icon-button.danger.icon.hover` | color | `action.danger.text.hover` | #FFFFFF | #FFFFFF | Icono con el cursor encima. |
| `icon-button.danger.icon.active` | color | `action.danger.text.active` | #FFFFFF | #FFFFFF | Icono pulsado. |
| `icon-button.danger.icon.disabled` | color | `action.danger.text.disabled` | #FFFFFF | #8C8C8C | Icono deshabilitado. |
| `icon-button.danger.border.default` | color | `action.danger.border.default` | #000000 · 0 % | #000000 · 0 % | Borde en reposo. |
| `icon-button.danger.border.hover` | color | `action.danger.border.hover` | #000000 · 0 % | #000000 · 0 % | Borde con el cursor encima. |
| `icon-button.danger.border.active` | color | `action.danger.border.active` | #000000 · 0 % | #000000 · 0 % | Borde pulsado. |
| `icon-button.danger.border.disabled` | color | `action.danger.border.disabled` | #000000 · 0 % | #000000 · 0 % | Borde deshabilitado. |
| `icon-button.danger.focus-ring` | color | `focus.color.danger` | #A1221A | #FF7269 | Anillo de foco con teclado. |
| `icon-button.elevated.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo en reposo. |
| `icon-button.elevated.bg.hover` | color | `surface.states.hover-subtle` | #CAD2F3 | #0B1542 | Fondo con el cursor encima. |
| `icon-button.elevated.bg.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | Fondo pulsado. |
| `icon-button.elevated.bg.disabled` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo deshabilitado. |
| `icon-button.elevated.icon.default` | color | `icon.default` | #081754 | #E3E3E3 | Icono en reposo. |
| `icon-button.elevated.icon.hover` | color | `icon.default` | #081754 | #E3E3E3 | Icono con el cursor encima. |
| `icon-button.elevated.icon.active` | color | `icon.default` | #081754 | #E3E3E3 | Icono pulsado. |
| `icon-button.elevated.icon.disabled` | color | `action.neutral.text.disabled` | #A0A0A0 | #6B6B6B | Icono deshabilitado. |
| `icon-button.elevated.border.default` | color | `action.tertiary.border.default` | #000000 · 0 % | #000000 · 0 % | Borde en reposo. Transparente: el elevated lo separa la sombra, no un borde. |
| `icon-button.elevated.border.hover` | color | `action.tertiary.border.hover` | #000000 · 0 % | #000000 · 0 % | Borde con el cursor encima. |
| `icon-button.elevated.border.active` | color | `action.tertiary.border.active` | #000000 · 0 % | #000000 · 0 % | Borde pulsado. |
| `icon-button.elevated.border.disabled` | color | `action.tertiary.border.disabled` | #000000 · 0 % | #000000 · 0 % | Borde deshabilitado. |
| `icon-button.elevated.shadow` | shadow | `elevation.low` | 0px 2px 4px 0px #000000 · 30 % | 0px 2px 4px 0px #000000 · 30 % | Sombra que lo hace flotar sobre la imagen de debajo, la misma que la Card elevated. |
| `icon-button.elevated.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco con teclado. |
| `icon-button.elevated.selected.bg.default` | color | `action.primary.bg.default` | #1C42E8 | #4866EA | Fondo activado. |
| `icon-button.elevated.selected.bg.hover` | color | `action.primary.bg.hover` | #1430A9 | #1C42E8 | Fondo activado con el cursor encima. |
| `icon-button.elevated.selected.bg.active` | color | `action.primary.bg.active` | #102375 | #1430A9 | Fondo activado y pulsado. |
| `icon-button.elevated.selected.icon.default` | color | `action.primary.text.default` | #FFFFFF | #FFFFFF | Icono activado. |
| `icon-button.elevated.selected.icon.hover` | color | `action.primary.text.hover` | #FFFFFF | #FFFFFF | Icono activado con el cursor encima. |
| `icon-button.elevated.selected.icon.active` | color | `action.primary.text.active` | #FFFFFF | #FFFFFF | Icono activado y pulsado. |
| `icon-button.elevated.selected.border.default` | color | `action.primary.border.default` | #000000 · 0 % | #000000 · 0 % | Borde activado. |
| `icon-button.size.sm.height` | dimension | `size.control.sm` | 32px | 32px | Lado del círculo: alto y ancho. |
| `icon-button.size.sm.icon-size` | dimension | `size.icon.sm` | 16px | 16px | Lado del icono. |
| `icon-button.size.md.height` | dimension | `size.control.md` | 40px | 40px | Lado del círculo: alto y ancho. |
| `icon-button.size.md.icon-size` | dimension | `size.icon.md` | 20px | 20px | Lado del icono. |
| `icon-button.size.lg.height` | dimension | `size.control.lg` | 48px | 48px | Lado del círculo: alto y ancho. |
| `icon-button.size.lg.icon-size` | dimension | `size.icon.lg` | 24px | 24px | Lado del icono. |
| `icon-button.radius` | dimension | `rounded.full` | 999px | 999px | Radio completo: un círculo. |
| `icon-button.border-width` | dimension | `border-width.1` | 1px | 1px | Grosor del borde, en las variantes que lo tienen. |
| `icon-button.focus-ring.width` | dimension | `focus.width` | 2px | 2px | Grosor del anillo de foco. |
| `icon-button.focus-ring.offset` | dimension | `focus.offset` | 2px | 2px | Separación entre el círculo y el anillo de foco. |
| `icon-button.transition-duration` | duration | `motion.duration.base` | 200ms | 200ms | Duración del cambio de color entre estados. |
| `icon-button.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | Curva del cambio de color entre estados. |

## Contenido

Guía de voz: contenido/escritura. Límites: `label`, como mucho 4 palabras.

## Accesibilidad

- **Nombre accesible obligatorio:** `data.label` es requerido y no se pinta; cada plataforma lo pasa a su etiqueta accesible. Un IconButton sin nombre se anuncia como «botón», a secas (WCAG 4.1.2).
- **Tooltip:** en web, el mismo `data.label` se enseña al pasar el cursor y al llegar con el teclado. No sustituye al nombre accesible.
- **Botón de alternar:** con `config.toggleable` se anuncia su estado, activado o no (`aria-pressed` en web). El nombre no cambia al activarlo: cambia el estado.
- **Área que se pulsa:** cada implementación de plataforma da su valor, y en las apps los tamaños `sm` y `md` la amplían sin crecer.
- **Contraste del icono**, medido con la fórmula de WCAG 2.2 sobre su fondo, o sobre `surface.raised`, `surface.background.subtle` y `surface.background.primary` si el fondo es transparente; se da el peor de reposo, hover y pulsado. Todos pasan el 3:1 de un gráfico (1.4.11):

| Variante | Coppel Light | Coppel Dark |
|---|---|---|
| `primary` | 7,01:1 | 4,81:1 |
| `secondary` | 4,24:1 | 6,40:1 |
| `secondary-neutral` | 5,35:1 | 5,35:1 |
| `tertiary-neutral` | 7,85:1 | 10,58:1 |
| `tertiary-inverse`, sobre `surface.inverse.default` | 7,01:1 | 5,28:1 |
| `danger` | 4,88:1 | 4,88:1 |
| `elevated` | 7,85:1 | 10,58:1 |

- **Anillo de foco:** el peor, 4,24:1 en Coppel Light (sobre `surface.background.primary`) y 4,31:1 en Coppel Dark, sobre las tres superficies. El de `tertiary-inverse`, sobre la invertida, 5,28:1 y 4,86:1.
- `elevated` se mide sobre su propia superficie: sobre una foto, lo que lo separa es la sombra, y el contraste con la imagen no se puede medir de antemano.
- Comprobado con `validar.mjs` (el icono sobre los sombreados de hover y pulsado, y el anillo) y con una medida aparte para el resto, desde los semánticos de la fuente. No se ha probado con lector de pantalla: esta guía no certifica el componente.

### En iOS

- **Nivel WCAG:** AA · **Lector de pantalla:** VoiceOver

**Interacción**

- Con VoiceOver: deslizar para llegar al botón y doble toque para activarlo.
- Con teclado en iPad (Acceso total con teclado): Tab hasta el botón y Espacio para activarlo.
- Accesible con Control por botón.

**Lector de pantalla**

- VoiceOver anuncia `data.label` y «botón» (rasgo de botón). Sin `accessibilityLabel`, lee el nombre del fichero de la imagen: es obligatorio.
- Con `toggleable`, añade el rasgo «seleccionado» cuando está activado; el nombre no cambia.
- Deshabilitado se anuncia como «atenuado»: explicar por qué cerca del botón.
- Al pasar a cargando, anunciar el cambio; no basta con el indicador visual.

**Propiedades de accesibilidad**

- Etiqueta de accesibilidad (obligatoria).
- Rasgo de seleccionado (solo con `toggleable`).
- Valor o pista de accesibilidad (cargando).

## Reglas: siempre y nunca

### Siempre

- data.label con lo que hace el botón, aunque no se vea: es su nombre accesible.
- Un icono que se entienda sin texto: cerrar, compartir, favorito, anterior y siguiente.
- tertiary-neutral para cerrar un Alert o un Modal y para las barras de herramientas.
- elevated para un botón que va sobre una imagen o un carrusel.
- config.toggleable con data.selectedIcon para lo que se activa y se desactiva, como un favorito o mostrar una contraseña, solo en tertiary-neutral y elevated.
- state.loading mientras se guarda el cambio.
- data.selectedIcon enseña el estado activado, nunca la acción siguiente, en todos los IconButton de una misma barra.
- En las acciones que se repiten en cada fila, tertiary-neutral si el icono basta y un Button tertiary si necesita texto; nunca primary, y danger solo para borrar.
- Para copiar un dato, quien lo usa cambia un momento data.icon por check-mark y data.label por «Copiado», y lo anuncia como mensaje de estado, sin Toast.

### Nunca

- Para una acción que necesita texto para entenderse: eso es un Button.
- Para llevar a otra página desde el contenido: eso es un enlace. Las acciones de una barra que abren otra pantalla, como el carrito del TopBar o de la cabecera del sitio, sí son IconButton.
- Más de un IconButton primary en la misma sección.
- El color como única señal de que está activado: cambia también el icono.
- disabled sin explicar a la persona por qué.
- tertiary-inverse fuera de una superficie invertida: en un fondo claro no se ve.
- config.toggleable en primary, secondary, secondary-neutral, tertiary-inverse o danger: activar y desactivar es una acción de apoyo, en tertiary-neutral o en elevated.

## Implementación por plataforma

### iOS

Estado en iOS según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| UIKit | beta | 0.1.0 | 14/11/2026 | UIButton con UIButton.Configuration (iOS 15 o superior), solo con imagen |
| SwiftUI | beta | 0.1.0 | 14/11/2026 | Button con una Image y un ButtonStyle propio del DS; Toggle con estilo de botón para alternar |

#### Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.label` | `accessibilityLabel` | `.accessibilityLabel` |
| `data.icon` | `configuration.image` | `Image` de la etiqueta del `Button` |
| `data.selectedIcon` | `configuration.image` mientras `isSelected` es `true` (en el `configurationUpdateHandler`) | `Image` de la etiqueta del `Toggle` cuando `isOn` es `true` |
| `bindings.selected` | `isSelected`, con `changesSelectionAsPrimaryAction = true` | `isOn` del `Toggle` (un `Binding<Bool>`) |
| `config.variant` | Una subclase del DS que traduce variante y tamaño a la configuración | Un estilo por variante y tamaño |
| `config.size` | La subclase del DS lo traduce a la configuración | Parámetro del estilo |
| `config.toggleable` | `changesSelectionAsPrimaryAction = true` | `Toggle` con `.toggleStyle(.button)` en vez de `Button` |
| `state.loading` | `configuration.showsActivityIndicator` | Parámetro `loading` del estilo, con `ProgressView` en el lugar del icono |
| `state.disabled` | `isEnabled = false` | Se hereda del entorno de la vista (`.disabled`) |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |
| `events.onPress` | Acción del botón (`addAction`) | El cierre `action` del `Button` |
| `events.onSelectedChange` | Acción del botón, que lee `isSelected` | `onChange(of:)` del valor del `Toggle`, por confirmar |

#### Variantes

| Variante | UIKit | SwiftUI |
|---|---|---|
| `primary` | Configuración rellena, con los colores `icon-button.primary.*` | Estilo relleno, con los colores `icon-button.primary.*` |
| `secondary` | Configuración con borde, borde e icono `icon-button.secondary.*` | Estilo con borde, borde e icono `icon-button.secondary.*` |
| `secondary-neutral` | Configuración con borde, borde e icono `icon-button.secondary-neutral.*` | Estilo con borde, borde e icono `icon-button.secondary-neutral.*` |
| `tertiary-neutral` | Configuración sin fondo: icono `icon-button.tertiary-neutral.*` y sombreado al pulsar | Estilo sin fondo: icono `icon-button.tertiary-neutral.*` y sombreado al pulsar |
| `tertiary-inverse` | Configuración sin fondo: icono `icon-button.tertiary-inverse.*` y sombreado al pulsar | Estilo sin fondo: icono `icon-button.tertiary-inverse.*` y sombreado al pulsar |
| `danger` | Configuración rellena, con los colores `icon-button.danger.*` | Estilo relleno, con los colores `icon-button.danger.*` |
| `elevated` | Configuración rellena de superficie y la sombra `icon-button.elevated.shadow` en la capa, sin borde | Estilo de superficie con `.shadow` desde `icon-button.elevated.shadow` |

#### Área táctil y texto

- **Área táctil:** 44 × 44 pt. `sm` y `md` se ven más pequeños y amplían el área de toque sin crecer; `lg` ya la cubre.
- Dos IconButton vecinos se separan lo bastante para que sus áreas no se pisen.
- El icono no escala con Tipo dinámico: crece con `size`. Con los tamaños de accesibilidad, el Visor de contenido grande enseña `data.label` al mantenerlo pulsado (`showsLargeContentViewer`).

#### Reglas de la plataforma

- Los colores salen de un catálogo de colores con el nombre del token.
- Círculo en los tres tamaños: token `icon-button.radius`. El lado, `icon-button.size.<talla>.height`, y el icono, `icon-button.size.<talla>.icon-size`.
- Los iconos son los de la biblioteca del DSDD, no SF Symbols.

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`icon-button.tertiary-neutral.bg.active` → `Color("icon-button.tertiary-neutral.bg.active")`). Cada ficha enseña solo los de su tecnología.

#### UIKit · Uso

```swift
let cerrar = DSIconButton(variant: .tertiaryNeutral, size: .md, image: UIImage(named: "close"))
cerrar.accessibilityLabel = "Cerrar"
cerrar.addAction(UIAction { _ in cerrarModal() }, for: .touchUpInside)

// Favorito: alterna isSelected al pulsarlo y cambia de icono
let favorito = DSIconButton(variant: .elevated, size: .sm, image: UIImage(named: "heart"), selectedImage: UIImage(named: "heart-filled"))
favorito.changesSelectionAsPrimaryAction = true
favorito.accessibilityLabel = "Agregar a favoritos"
favorito.addAction(UIAction { accion in guardarFavorito((accion.sender as? UIButton)?.isSelected ?? false) }, for: .primaryActionTriggered)
```

#### UIKit · Componente

```swift
final class DSIconButton: UIButton {
    init(variant: Variant, size: Size, image: UIImage?, selectedImage: UIImage? = nil) {
        super.init(frame: .zero)
        var config = UIButton.Configuration.filled()
        config.cornerStyle = .capsule                                   // icon-button.radius
        config.image = image
        configuration = config
        widthAnchor.constraint(equalToConstant: size.height).isActive = true
        heightAnchor.constraint(equalToConstant: size.height).isActive = true
        focusEffect = UIFocusHaloEffect()                               // icon-button.focus-ring.*
        showsLargeContentViewer = true
        configurationUpdateHandler = { boton in
            let cargando = boton.configuration?.showsActivityIndicator == true
            let estado: Estado = cargando ? .default : !boton.isEnabled ? .disabled : boton.isHighlighted ? .active : boton.isHovered ? .hover : .default
            boton.configuration?.image = boton.isSelected ? (selectedImage ?? image) : image
            boton.configuration?.baseBackgroundColor = variant.bg(estado)
            boton.configuration?.baseForegroundColor = variant.icon(estado)
            boton.configuration?.background.strokeColor = variant.border(estado)
        }
    }
    // El área de 44: el toque cuenta fuera del círculo cuando el tamaño es menor
    override func point(inside punto: CGPoint, with evento: UIEvent?) -> Bool {
        bounds.insetBy(dx: min(0, (bounds.width - 44) / 2), dy: min(0, (bounds.height - 44) / 2)).contains(punto)
    }
    required init?(coder: NSCoder) { fatalError("init(coder:) no se usa") }
}
```

#### SwiftUI · Uso

```swift
Button { cerrar() } label: { Image("close") }
    .buttonStyle(DSIconButtonStyle(variant: .tertiaryNeutral, size: .md))
    .accessibilityLabel("Cerrar")

Toggle(isOn: $favorito) {
    Image(favorito ? "heart-filled" : "heart")
}
.toggleStyle(.button)
.buttonStyle(DSIconButtonStyle(variant: .elevated, size: .sm))
.accessibilityLabel("Agregar a favoritos")
```

#### SwiftUI · Estilo

```swift
struct DSIconButtonStyle: ButtonStyle {
    let variant: Variant
    let size: Size
    var loading = false

    func makeBody(configuration: Configuration) -> some View {
        Cuerpo(configuration: configuration, variant: variant, size: size, loading: loading)
    }

    private struct Cuerpo: View {
        let configuration: ButtonStyleConfiguration
        let variant: Variant
        let size: Size
        let loading: Bool
        @Environment(\.isEnabled) private var activo
        @State private var sobre = false

        var body: some View {
            let estado: Estado = loading ? .default : !activo ? .disabled : configuration.isPressed ? .active : sobre ? .hover : .default
            Group { if loading { ProgressView() } else { configuration.label.frame(width: size.iconSize, height: size.iconSize) } }
                .foregroundStyle(variant.icon(estado))
                .frame(width: size.height, height: size.height)
                .background(Circle().fill(variant.bg(estado)))
                .overlay(Circle().strokeBorder(variant.border(estado), lineWidth: 1))
                .frame(minWidth: 44, minHeight: 44)                      // el área de toque
                .contentShape(Rectangle())
                .onHover { sobre = $0 }
        }
    }
}
```

## Traducción a Figma

Component set `IconButton`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `variant` | variante | `primary` · `secondary` · `secondary-neutral` · `tertiary-neutral` · `tertiary-inverse` · `danger` · `elevated` | `config.variant` |
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `selected` | variante | `false` · `true` | `bindings.selected` |
| `state` | variante | los estados de la plataforma | interactions |
| `icon` | cambio de instancia | un recurso de [DSDD] Icons, Spots & Assets | `data.icon` |
| `selectedIcon` | cambio de instancia | un recurso de [DSDD] Icons, Spots & Assets | `data.selectedIcon` |

**Sin propiedad propia en Figma:**

- `config.toggleable`: no tiene parte, no cambia el dibujo
- `state.loading`: es el valor `loading` de la variante `state`
- `state.disabled`: es el valor `disabled` de la variante `state`
- `data.label`: no tiene parte, no se pinta

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `icon-button`: 118 variables, una por token de «Tokens autorizados» salvo el que es sombra o tipografía compuesta, que en Figma es un estilo de Foundations, más `icon-button/touch-target`, que no es token: su valor sale de `icon-button.ios.md`. Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 14/11/2026 · **Es un componente aparte, y no `config.iconOnly` del Button.** El Button no tiene tokens para la forma solo con icono, así que hoy cada plataforma la resuelve a su manera: en web, `iconOnly` es el `IconButton` de Chakra, cuadrado; en las apps, el código de Compose y SwiftUI conserva el relleno horizontal del tamaño (`button.size.md.padding-horizontal`) y sale una píldora, con el icono de 16 del texto. El IconButton es un círculo del lado del control en las tres, con un icono mayor, tiene variantes que el Button no tiene (`tertiary-neutral` y `elevated`), se activa y se desactiva (`config.toggleable`) y su área se amplía sin crecer. Producción ya lo tenía aparte en las tres plataformas, y así lo hacen Material, Compose y Chakra UI. Se propone marcar `config.iconOnly` del Button como obsoleto; lo decide el responsable del sistema de diseño, porque deshace la decisión del 04/11/2026 de su guía.
- 14/11/2026 · Las cinco variantes que comparte con el Button usan sus mismos semánticos `action.*`, para que un IconButton y un Button de la misma jerarquía se vean iguales.
- 14/11/2026 · `tertiary-neutral` es la variante por defecto y la de cerrar: icono `icon.default` y sombreado `surface.states.hover-subtle` y `active-subtle`, los mismos que el cerrar del Alert. Sustituye al `unstyled` de Web, que no respondía al cursor, y al `tertiary` de las apps.
- 14/11/2026 · `elevated` sale del `float` de Web, las flechas del carrusel de Coppel.com, y del corazón con borde de las apps: superficie `surface.raised`, borde `border.subtle` y sombra `elevation.mid`.
- 14/11/2026 · Sin las variantes `outline`, `link`, `unstyled` ni `errorSecondary` de Web: el borde de `outline` daba 1,29:1 sobre blanco y no delimitaba nada, un botón no es un enlace, y lo destructivo se marca con una sola variante, rellena, como en el Button.
- 14/11/2026 · Tres tamaños, del alto de los controles (`size.control.*`): 32, 40 y 48, como Web. El icono crece con ellos (`size.icon.sm`, `md` y `lg`). En las apps, `sm` y `md` amplían su área hasta el mínimo de la plataforma sin crecer, como hacían sus 40 dentro de 48.
- 14/11/2026 · Siempre un círculo (`rounded.full`), como en las tres plataformas de producción y como la píldora del Button.
- 14/11/2026 · **Activar y desactivar** (`config.toggleable`, `bindings.selected` con `onSelectedChange`) a partir del ToggleIcon de las apps, el corazón de favoritos. El activado cambia el icono (`data.selectedIcon`, el corazón relleno), no el color, para que no dependa solo del color (WCAG 1.4.1); por eso es obligatorio, y lo comprueba una restricción. Es el patrón del IconButton de Material 3 y del ToggleButton de React Aria.
- 14/11/2026 · El indicador de carga es el del Button (el icono `loader`), no los tres puntos del ToggleIcon de las apps: el mismo estado se ve igual en los dos componentes.
- 14/11/2026 · `data.label` admite como mucho 4 palabras, como las etiquetas de la guía de contenido del Button de las apps («Usa máximo 4 palabras, de preferencia máximo 3»).
- 17/11/2026 · **Sustituye a `config.iconOnly` del Button.** Ese se borra en la fuente v5.0.0: nada lo usaba fuera de las librerías, así que no se deja obsoleto.
- 18/11/2026 · **Las acciones de cada fila, discretas** (CDS-T46; contrastado con Carbon, Polaris y Atlassian). `tertiary-neutral` si el icono basta y un Button `tertiary` si hace falta texto, nunca `primary`; `danger`, que es rellena, queda para borrar, como la papelera de una fila. Lo que necesita texto sigue siendo un Button.
- 18/11/2026 · **`data.selectedIcon` es siempre el estado activado** (CDS-T46; contrastado con el ARIA APG del toggle button y Material 3). Una barra con un icono que enseña el estado y otro que enseña la acción siguiente mezcla dos convenciones.
- 18/11/2026 · **Al copiar, la confirmación sale en el propio IconButton** (excepción a la decisión del Toast del 15/11/2026, aprobada por el responsable del DSDD el 18/11/2026; CDS-T46; contrastado con Carbon y GOV.UK). El icono pasa un momento a `check-mark` y el nombre a «Copiado», anunciado como mensaje de estado (WCAG 4.1.3). No es una alternancia: no lleva `config.toggleable`, que lo anunciaría como pulsado. Sin cambios en la API.
- 18/11/2026 · **El activado también se ve en el fondo**, no solo en el icono: las variantes de poco peso pasan a relleno de marca con el icono claro, y `primary` y `danger` conservan su relleno (CDS-T46; contrastado con Material 3, que rellena el botón de icono seleccionado, y Spectrum; aprobado por el responsable del DSDD el 18/11/2026). Icono claro sobre el relleno: el mismo par que el Button `primary`.
- 25/11/2026 · **La regla del enlace vale para el contenido, no para las barras** (0.3.1, CDS-T59; decisión del hilo principal). «Para llevar a otra página: eso es un enlace» chocaba con las acciones de una barra que abren otra pantalla: Buscar y el carrito del TopBar de las apps y el carrito del pattern Header de web (`header.pattern.json`), que ya era un IconButton. En el contenido, lo que lleva a otra página sigue siendo un enlace; en una barra, sus acciones son IconButton, como las acciones de la barra superior de Material 3 y los botones de barra (bar button items) de las HIG. La regla vale igual en web, Android e iOS.
- 29/11/2026 · **`elevated`, sin sombra** (decisión del responsable del DSDD, CDS-T84). Sobre las tarjetas del carrusel, la sombra `elevation.mid` dibujaba una franja
  difusa bajo la flecha, y las flechas de Coppel.com no la llevan: lo separan de la imagen la superficie `surface.raised` y el borde
  `border.subtle`. Sustituye a la sombra de la decisión del 14/11/2026.
- 02/12/2026 · **`elevated`, con la sombra `elevation.low` y sin borde** (decisión del responsable del DSDD, comentario en Figma: «el elevated por qué lleva
  un stroke? no debería llevar una sombra?»). Elevado quiere decir que flota, y eso lo dice una sombra, como en Material 3; un borde es un
  contorno plano. La franja del 29/11 la hacía `elevation.mid` (desplazamiento 4, desenfoque 8); `elevation.low` (2 y 4) es la de la Card
  `elevated`, más ceñida. El borde apunta a `action.tertiary.border.*`, transparente, como en `tertiary-neutral`, para que la
  variante conserve fondo, icono y borde en cada estado (R9). Las flechas del Carousel son este mismo botón y lo heredan. Sustituye a la
  decisión del 29/11/2026.
- 02/12/2026 · **Sin la variante `tertiary`** (decisión del responsable del DSDD, comentario en Figma: «tertiary y danger no deberían estar»; `danger` se
  queda, por coherencia con el Button). Un icono solo, sin fondo y en azul de marca, no se distingue de un enlace y no añadía nada a
  `tertiary-neutral`, que es la de poco peso. Ningún componente ni pattern la usaba. `tertiary-neutral` conserva su nombre: el sufijo
  `-neutral` es la convención del DSDD para la versión sin color de marca, como `secondary-neutral` en el Button, y `tertiary` sigue
  queriendo decir lo mismo en los dos componentes.
- 02/12/2026 · **Activable solo en `tertiary-neutral` y `elevated`** (decisión del responsable del DSDD, CDS-T95: «siento que usar el corazón no estoy
  entendiendo bien el botón»). Activar y desactivar (un favorito, mostrar una contraseña, los avisos) es una acción de apoyo: en una barra o
  una tarjeta, `tertiary-neutral`; sobre una foto, `elevated`. En `primary` el activado no se distinguía del reposo (los dos rellenos de
  marca) y en `danger` no tenía sentido: un favorito no es destructivo. Cuatro restricciones lo comprueban, y las variantes de esas cuatro
  pierden sus tokens `selected`. Sustituye, para ellas, a la decisión del 18/11/2026 («`primary` y `danger` conservan su relleno»).
- 15/12/2026 · **Variante `tertiary-inverse`** (decisión del responsable del DSDD, CDS-T76): cerrar un Toast, que pasa a la superficie invertida, donde
  `tertiary-neutral` no se ve. Es `tertiary-neutral` con los semánticos `action.inverse.*`: sin borde y con sombreado al responder.

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el IconButton y el ToggleIcon de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |

## Contrato completo · JSON

Contenido íntegro de `componentes/icon-button/icon-button.contrato.json`, con SHA-1 `efe8cbaf1c6ad21de27b29584d81280267c54d6c`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "icon-button",
  "name": "IconButton",
  "version": "0.8.0",
  "category": "actions",
  "description": "Ejecuta una acción con un solo icono, sin texto visible, cuando el icono basta para entenderla: cerrar, compartir, marcar como favorito o pasar de imagen.",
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
      "description": "El círculo que se pulsa, con el fondo, el borde y la sombra de la variante. Su lado es el del tamaño; el área que se pulsa puede ser mayor que el círculo."
    },
    {
      "name": "icon",
      "kind": "icon",
      "required": true,
      "description": "El icono de la acción, centrado. Con config.toggleable y bindings.selected en true, el icono de activado."
    },
    {
      "name": "loading-indicator",
      "kind": "indicator",
      "presentWhen": "state.loading",
      "description": "El indicador de carga, en el lugar del icono, mientras dura la operación."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, product-card-favorite)."
  },
  "data": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "description": "Lo que hace el botón, en palabras. No se pinta: es el nombre accesible y el texto de su tooltip («Cerrar», «Compartir», «Agregar a favoritos»).",
      "maxWords": 4
    },
    {
      "name": "icon",
      "type": "icon",
      "required": true,
      "part": "icon",
      "description": "Icono de la acción: el nombre de un icono de la librería del DSDD."
    },
    {
      "name": "selectedIcon",
      "type": "icon",
      "part": "icon",
      "description": "Icono que sustituye a data.icon mientras bindings.selected es true, como el corazón relleno frente al de contorno. Solo con config.toggleable."
    }
  ],
  "bindings": [
    {
      "name": "selected",
      "type": "boolean",
      "default": false,
      "changeEvent": "onSelectedChange",
      "part": "container",
      "description": "Si está activado, solo con config.toggleable: la persona lo cambia al pulsarlo, se emite onSelectedChange y su valor lo guarda quien usa el componente."
    }
  ],
  "config": [
    {
      "name": "variant",
      "type": "enum",
      "values": [
        "primary",
        "secondary",
        "secondary-neutral",
        "tertiary-neutral",
        "tertiary-inverse",
        "danger",
        "elevated"
      ],
      "default": "tertiary-neutral",
      "description": "Jerarquía visual. Las cuatro que comparte con el Button (primary, secondary, secondary-neutral y danger) pesan lo mismo que en él; tertiary-neutral es la acción de apoyo sin color de marca (cerrar, una barra de herramientas), tertiary-inverse, la misma sobre una superficie invertida, como cerrar un Toast, y elevated, la que va sobre una imagen.",
      "tokens": [
        "icon-button.primary.*",
        "icon-button.secondary.*",
        "icon-button.secondary-neutral.*",
        "icon-button.tertiary-neutral.*",
        "icon-button.tertiary-inverse.*",
        "icon-button.danger.*",
        "icon-button.elevated.*"
      ],
      "tokenGroups": {
        "primary": "icon-button.primary",
        "secondary": "icon-button.secondary",
        "secondary-neutral": "icon-button.secondary-neutral",
        "tertiary-neutral": "icon-button.tertiary-neutral",
        "tertiary-inverse": "icon-button.tertiary-inverse",
        "danger": "icon-button.danger",
        "elevated": "icon-button.elevated"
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
      "description": "Lado del círculo y tamaño del icono. Las medidas salen de los tokens icon-button.size.*; el área que se pulsa la fija cada plataforma.",
      "tokens": [
        "icon-button.size.*"
      ],
      "part": "container"
    },
    {
      "name": "toggleable",
      "type": "boolean",
      "default": false,
      "description": "Se activa y se desactiva al pulsarlo, como marcar un favorito o mostrar una contraseña: guarda bindings.selected y se anuncia como botón de alternar. Solo en tertiary-neutral y elevated."
    }
  ],
  "state": [
    {
      "name": "loading",
      "type": "boolean",
      "default": false,
      "description": "Muestra el indicador de carga en el lugar del icono y bloquea el botón durante una operación asíncrona.",
      "overrides": [
        "events.onPress",
        "events.onSelectedChange"
      ]
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "No recibe pulsaciones. Debe explicarse a la persona por qué.",
      "overrides": [
        "interactions",
        "events.onPress",
        "events.onSelectedChange"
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
      "activate",
      "toggle"
    ],
    "properties": [
      {
        "name": "hint",
        "type": "string",
        "description": "Pista adicional sobre lo que pasa al pulsarlo, si data.label no basta."
      }
    ]
  },
  "events": [
    {
      "name": "onPress",
      "type": "event",
      "payload": "none",
      "description": "Se emite al pulsar el botón. No se emite con disabled ni con loading: lo dicen sus overrides."
    },
    {
      "name": "onSelectedChange",
      "type": "event",
      "payload": "boolean",
      "description": "Solo con config.toggleable: se emite al pulsarlo, con el valor nuevo de bindings.selected. Es su evento de cambio."
    }
  ],
  "constraints": [
    {
      "when": {
        "config.toggleable": true
      },
      "require": {
        "present": "data.selectedIcon"
      },
      "severity": "error",
      "message": "Un IconButton que se activa y se desactiva necesita su icono de activado: el cambio no puede ser solo de color."
    },
    {
      "when": {
        "config.variant": "primary"
      },
      "require": {
        "absent": "config.toggleable"
      },
      "severity": "error",
      "message": "Activar y desactivar es una acción de apoyo: solo en tertiary-neutral y elevated, no en primary."
    },
    {
      "when": {
        "config.variant": "secondary"
      },
      "require": {
        "absent": "config.toggleable"
      },
      "severity": "error",
      "message": "Activar y desactivar es una acción de apoyo: solo en tertiary-neutral y elevated, no en secondary."
    },
    {
      "when": {
        "config.variant": "secondary-neutral"
      },
      "require": {
        "absent": "config.toggleable"
      },
      "severity": "error",
      "message": "Activar y desactivar es una acción de apoyo: solo en tertiary-neutral y elevated, no en secondary-neutral."
    },
    {
      "when": {
        "config.variant": "tertiary-inverse"
      },
      "require": {
        "absent": "config.toggleable"
      },
      "severity": "error",
      "message": "Activar y desactivar es una acción de apoyo: solo en tertiary-neutral y elevated, no en tertiary-inverse."
    },
    {
      "when": {
        "config.variant": "danger"
      },
      "require": {
        "absent": "config.toggleable"
      },
      "severity": "error",
      "message": "Activar y desactivar es una acción de apoyo: solo en tertiary-neutral y elevated, no en danger."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "data.label con lo que hace el botón, aunque no se vea: es su nombre accesible.",
      "Un icono que se entienda sin texto: cerrar, compartir, favorito, anterior y siguiente.",
      "tertiary-neutral para cerrar un Alert o un Modal y para las barras de herramientas.",
      "elevated para un botón que va sobre una imagen o un carrusel.",
      "config.toggleable con data.selectedIcon para lo que se activa y se desactiva, como un favorito o mostrar una contraseña, solo en tertiary-neutral y elevated.",
      "state.loading mientras se guarda el cambio.",
      "data.selectedIcon enseña el estado activado, nunca la acción siguiente, en todos los IconButton de una misma barra.",
      "En las acciones que se repiten en cada fila, tertiary-neutral si el icono basta y un Button tertiary si necesita texto; nunca primary, y danger solo para borrar.",
      "Para copiar un dato, quien lo usa cambia un momento data.icon por check-mark y data.label por «Copiado», y lo anuncia como mensaje de estado, sin Toast."
    ],
    "never": [
      "Para una acción que necesita texto para entenderse: eso es un Button.",
      "Para llevar a otra página desde el contenido: eso es un enlace. Las acciones de una barra que abren otra pantalla, como el carrito del TopBar o de la cabecera del sitio, sí son IconButton.",
      "Más de un IconButton primary en la misma sección.",
      "El color como única señal de que está activado: cambia también el icono.",
      "disabled sin explicar a la persona por qué.",
      "tertiary-inverse fuera de una superficie invertida: en un fondo claro no se ve.",
      "config.toggleable en primary, secondary, secondary-neutral, tertiary-inverse o danger: activar y desactivar es una acción de apoyo, en tertiary-neutral o en elevated."
    ]
  }
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/icon-button/icon-button.contrato.json` | `efe8cbaf1c6ad21de27b29584d81280267c54d6c` |
| `componentes/icon-button/icon-button.guia.md` | `4151a6cbe5abf5e1770e8c1f0cc459cc7b1c7714` |
| `componentes/icon-button/icon-button.ios.md` | `93dd72a40954b218faf73f70c2e737af605041fa` |
| `tokens/componentes/icon-button.tokens.json` | `25b154a28f9cb31038bc2fc080a68d7214267a0a` |
