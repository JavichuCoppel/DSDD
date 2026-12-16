# IconButton

## Definición

> **Borrador.** Propuesta de /dsdd del 14/11/2026, pendiente de revisar por Diseño y Desarrollo. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El IconButton ejecuta una acción con un solo icono, sin texto visible: cerrar, compartir, marcar como favorito, pasar a la imagen siguiente. Es un círculo del tamaño de un control, con el icono en el centro, y su nombre está en `data.label` aunque no se vea.

Si la acción necesita palabras para entenderse, no es un IconButton: es un Button. Si lleva a otra página desde el contenido, es un enlace; las acciones de una barra que abren otra pantalla, como Buscar o el carrito del TopBar y de la cabecera del sitio, sí son IconButton.

```ejemplo
tertiary-neutral sm: Cerrar
tertiary-neutral: Cerrar
tertiary-neutral lg: Cerrar
```

## Casos de uso

Acciones que se repiten o que se reconocen por su icono: cerrar un Alert o un Modal, las flechas de un carrusel de Coppel.com sobre la imagen del producto, el corazón de favoritos de una tarjeta de producto en las apps, compartir una ficha. La jerarquía se marca con la variante, igual que en el Button: una acción principal por sección y, a su lado, las de menos peso.

## Cuándo usarlo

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

## Cuándo no usarlo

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

## Anatomía

```ejemplo
secondary: Compartir
```

1. **Contenedor** (`container`): el círculo que se pulsa. Lleva el fondo, el borde y la sombra de la variante, y su lado es el del tamaño (`icon-button.size.<talla>.height`). El área que se pulsa puede ser mayor que el círculo: la fija cada implementación de plataforma.
2. **Icono** (`icon`): `data.icon`, centrado, de `icon-button.size.<talla>.icon-size`. Con `config.toggleable` y `bindings.selected` en `true`, `data.selectedIcon`.
3. **Indicador de carga** (`loading-indicator`): solo con `state.loading`. Ocupa el lugar del icono mientras dura la operación.

**Otros tokens del componente.** Movimiento: `icon-button.transition-duration`, `icon-button.transition-easing`. Medidas: `icon-button.border-width`. Qué pinta cada uno lo dice su descripción en `icon-button.tokens.json`.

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
