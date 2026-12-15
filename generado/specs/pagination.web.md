# Pagination · Web

**Versión del contrato:** 0.1.0 · **Categoría:** navigation · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Lleva de una página de resultados a otra cuando una lista larga se reparte en páginas: dice en cuál se está y deja ir a la anterior, a la siguiente o a una concreta.

> **Borrador.** Propuesta de /dsdd (18/11/2026) sobre el Pagination de producción (Web). Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de web.

El Pagination lleva de una página de resultados a otra cuando una lista larga se reparte en páginas: dice en cuál se está y deja ir a la anterior, a la siguiente o a una concreta. Es una navegación: cambia lo que se ve, no ejecuta nada.

Su vecino más parecido es el **Stepper**, que también numera, pero marca el avance de un proceso que se recorre en orden y no se pulsa. Una paginación no tiene orden obligatorio: se puede saltar a cualquier página. Y lo que en las apps hace una lista larga (desplazarse y cargar más al llegar al final) no es un Pagination: es el patrón «cargar más» de la Table o del pattern de datos.

Es **solo de web**. En las apps no existe: allí una lista larga se desplaza sin paginar (decisión del responsable del DSDD, 15/11/2026).

Esta spec se genera desde `componentes/pagination/pagination.contrato.json`, `componentes/pagination/pagination.guia.md`, `componentes/pagination/pagination.web.md`, `tokens/componentes/pagination.tokens.json`, `componentes/pagination-item/pagination-item.contrato.json`, `componentes/pagination-item/pagination-item.guia.md`, `componentes/pagination-item/pagination-item.web.md`, `tokens/componentes/pagination-item.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- Los resultados de una búsqueda o de una categoría del catálogo, cuando la persona quiere volver a una página concreta o compartir
  la dirección de una.
- Una tabla larga de un panel de gestión: pedidos, movimientos del crédito, clientes.
- Un listado en el que importa saber cuánto queda, porque la persona va a revisarlo entero.

Hay uno por lista, debajo de ella. Si la lista es muy larga, puede repetirse encima, con otro nombre accesible (`accessibility.label`).

### Cuándo usarlo

```ejemplo
numbered: Página 5 de 20
compact: Página 5 de 20
```

- Debajo de la lista o de la tabla que reparte, y con las mismas páginas que ella.
- La primera y la última página siempre a la vista, y la actual marcada con aria-current.
- Las dos flechas siempre: en la primera y en la última página, deshabilitadas y en su sitio.
- Por debajo del punto de corte sm, compact.
- Si cada página tiene su dirección, cada número es un enlace.

### Cuándo no usarlo

- Con una sola página: no se pinta.
- En un formulario o un proceso por pasos: eso es un Stepper con los botones de continuar y volver.
- En una lista que la persona recorre de seguido, como un catálogo en el teléfono: ahí va un botón que carga el siguiente bloque.
- Para elegir cuántas filas se ven o para decir «1–20 de 240»: eso es de la Table o del pattern de datos.
- Toda la paginación deshabilitada mientras carga: se deshabilita solo lo que no se puede pulsar.

## Anatomía

```ejemplo
numbered: Página 5 de 20
```

1. **Contenedor** (`container`): la región de navegación que lo lleva todo en una fila, con su nombre accesible.
2. **Anterior** (`previous`): es un IconButton tertiary-neutral con chevron-left, del mismo `config.size`. Lleva a la página anterior; en la primera, deshabilitado y en su sitio.
3. **Páginas** (`items`): solo en `numbered`. Cada número es un PaginationItem, con sus tokens `pagination-item.*`. Entre dos piezas de la fila, `pagination.gap`.
4. **Elipsis** (`ellipsis`): solo en `numbered`. «…» en `pagination.ellipsis.text.default`, con `pagination.size.<tamaño>.font-size`, del ancho mínimo de un número. No se pulsa ni se anuncia.
5. **Página actual** (`current-page`): solo en `compact`. «Página 3 de 10» en `pagination.current-page.text.default`, con `pagination.size.<tamaño>.font-size`.
6. **Siguiente** (`next`): es un IconButton tertiary-neutral con chevron-right, del mismo `config.size`. Lleva a la página siguiente; en la última, deshabilitado y en su sitio.

**Otros tokens del componente.** Tipografía: `pagination.font-family`, `pagination.font-weight`, `pagination.line-height`. Qué pinta cada uno lo dice su descripción en `pagination.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | La región de navegación, con su nombre accesible (accessibility.label). Lleva en una fila la flecha anterior, las páginas y la flecha siguiente; con config.fullWidth, la anterior al inicio, la siguiente al final y las páginas centradas. |
| `previous` | control | Siempre | Sí | Es un IconButton tertiary-neutral con chevron-left, del config.size del Pagination. Lleva a la página anterior. En la primera página va deshabilitado y en su sitio, para que nada se mueva. |
| `items` | slot | Opcional | Sí | Solo en numbered: los números de página, cada uno un PaginationItem del mismo config.size. La primera y la última página se ven siempre, y alrededor de la actual, config.siblingCount páginas a cada lado: como mucho siete posiciones con el valor por defecto. |
| `ellipsis` | text | Opcional | No | Solo en numbered: «…» en lugar de las páginas que se saltan, del ancho de un número. No se pulsa, no recibe el foco y no se anuncia. |
| `current-page` | text | Opcional | No | Solo en compact: «Página 3 de 10», entre las dos flechas. Es texto, no se pulsa, y se anuncia: dice dónde se está. |
| `next` | control | Siempre | Sí | Es un IconButton tertiary-neutral con chevron-right, del config.size del Pagination. Lleva a la página siguiente. En la última página va deshabilitado y en su sitio. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, search-results-pagination).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `totalPages` | number | — | — | Sí | `items` | — | Cuántas páginas hay, un entero de 1 en adelante: es el número de la última página y el «de 10» de compact. Con 1 no hay nada que paginar y el Pagination no se pinta. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `page` | number | `1` | `onPageChange` | `items` | La página que se ve, un entero entre 1 y data.totalPages. La persona la cambia al pulsar un número o una flecha: se emite onPageChange con la página nueva, y quien usa el componente carga esa página y la guarda. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `variant` | enum | `numbered` · `compact` | `numbered` | No | `container` | — | numbered, por defecto: las flechas con los números de página en medio. compact: las flechas con «Página 3 de 10» en medio, sin números; es la de los anchos estrechos, por debajo del punto de corte sm. |
| `size` | enum | `sm` · `md` | `md` | No | `container` | `pagination-item.size.*` · `pagination.size.*` · `icon-button.size.*` | Alto de los números y de las flechas: md por defecto; sm en una tabla o un panel densos. Las flechas son IconButton del mismo tamaño, con sus tokens icon-button.size.\*. |
| `siblingCount` | number | — | `1` | No | `items` | — | Cuántas páginas se ven a cada lado de la actual en numbered, un entero de 0 en adelante. La primera y la última se ven siempre. Con 1, como mucho siete posiciones de número contando las dos elipsis. |
| `fullWidth` | boolean | — | `false` | No | `container` | — | Ocupa el ancho de su contenedor: la flecha anterior al inicio, la siguiente al final y las páginas centradas entre las dos. Sin él, la fila mide lo que su contenido. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `previous` | `hover` · `press` · `keyboard-focus` |
| `next` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `navigation` · teclado: `activate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | `Paginación` | No | `container` | — | Nombre accesible de la región de navegación. Si hay más de una paginación en la página, cada una con el suyo («Paginación de los resultados»). |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onPageChange` | event · lleva `number` | — | — | No | — | — | Se emite al pulsar un número que no es la página actual o una flecha habilitada, con la página nueva. Es el aviso de cambio de bindings.page. No se emite al pulsar la página actual ni una flecha deshabilitada. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.variant` = `compact` | que no esté `config.siblingCount` | warning | compact no enseña números: config.siblingCount no hace nada en ella. |

## Partes con contrato propio

### PaginationItem · `pagination-item`

Lleva a una página concreta desde el Pagination, con su número. Nunca se usa suelto: vive dentro del Pagination, que es quien guarda la página que se ve.

> **Borrador.** Propuesta de /dsdd (18/11/2026) sobre la celda `.IconButton` del Pagination de producción. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de web.

El PaginationItem es un número del Pagination: lleva a esa página. **Nunca se usa suelto.** Quien sabe qué página se ve es el Pagination: el número solo dice si es el de la página actual (`state.selected`).

En Figma, su máster se llama `.PaginationItem` y no aparece en el panel de recursos: se edita desde la instancia del Pagination.

Es **parte del Pagination** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía del Pagination. Su contrato es la API de cada número, y se lee en la spec y en la ficha del Pagination.

#### Anatomía

1. **Contenedor** (`container`): la píldora, de `pagination-item.size.<tamaño>.height` de alto y con un ancho mínimo igual a su alto (`pagination-item.size.<tamaño>.min-width`), radio `pagination-item.radius` y borde de `pagination-item.border-width`. Con una o dos cifras es un círculo; con tres o cuatro, crece con `pagination-item.size.<tamaño>.padding-horizontal` a cada lado. Fondo y borde en `pagination-item.<situación>.bg` y `.border`.
2. **Número** (`number`): `data.page`, centrado, en `pagination-item.<situación>.text`, con `pagination-item.size.<tamaño>.font-size`. En la página actual, en `pagination-item.selected-font-weight`; en las demás, en `pagination-item.font-weight`.

**Otros tokens del componente.** Tipografía: `pagination-item.font-family`, `pagination-item.line-height`. Foco: `pagination-item.focus-ring.width`, `pagination-item.focus-ring.offset`. Movimiento: `pagination-item.transition-duration`, `pagination-item.transition-easing`. Qué pinta cada uno lo dice su descripción en `pagination-item.tokens.json`.

#### Variantes y jerarquías

El PaginationItem no tiene variantes. Su tamaño es el `config.size` del Pagination, y su situación la da él: página actual (`state.selected`) o no.

#### API

##### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | Sí | La píldora del número: tan alta como el config.size, con un ancho mínimo igual a su alto, que crece con un número de tres o cuatro cifras. Rellena del color de acción en la página actual; en las demás, transparente salvo con el cursor encima o al pulsar. |
| `number` | text | Siempre | No | El número de la página, centrado. En la página actual, en seminegrita y en el color inverso sobre el relleno. |

##### componentId · lo da quien lo usa

Obligatorio. Identificador del número para los tests (por ejemplo, search-results-page-3).

##### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `page` | number | — | — | Sí | `number` | — | El número de la página a la que lleva, un entero de 1 en adelante. Se pinta tal cual, sin separador de miles, y es lo que recibe onPageChange del Pagination al pulsarlo. |

##### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

##### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` | `md` | No | `container` | `pagination-item.size.*` | El config.size del Pagination: lo pone él, igual en todos sus números. |

##### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `selected` | boolean | — | `false` | No | `container` | `pagination-item.selected.*` | Si es la página que se ve: su data.page es el bindings.page del Pagination. Lo pone el Pagination, no se cambia número por número. Se ve en dos señales a la vez: la píldora rellena y el número en seminegrita, y se anuncia con aria-current. |
| `disabled` | boolean | — | `false` | No | `container` | — | No se puede pulsar, por ejemplo mientras carga la página pedida. Lo decide quien usa el Pagination; no responde al cursor ni avisa. Anula: `interactions`. |

##### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `container` | `hover` · `press` · `keyboard-focus` |

##### accessibility · lo que se anuncia

Rol `link` · teclado: `activate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | — | — | Nombre accesible del número. Por defecto «Página» y el número («Página 3»), para que no se lea una cifra suelta. |

##### events · qué avisa

Sin propiedades en esta parte.

##### validation · cómo se valida

No aplica: solo se validan los campos.

##### constraints · reglas que comprueba una máquina

Ninguna.

#### Estados

| Estado | Qué pasa |
|---|---|
| Sin elegir | `state.selected` en `false`: sin fondo y el número en `text.body.default`, en 400. |
| Página actual | `state.selected` en `true`: la píldora en `pagination-item.selected.bg`, con 3:1 o más contra las superficies en los dos temas, y el número en `text.body.inverse`, en 600, encima. Lo pone el Pagination con su `bindings.page`. |
| Hover y pulsado | En toda la píldora. Sin elegir, aparece el sombreado (`pagination-item.unselected.bg.hover` y `.active`); en la página actual, el relleno se oscurece en Coppel Light y se aclara en Coppel Dark. Al pulsar no se rellena de azul marino: se confundiría con la página actual. |
| Foco de teclado | El anillo `pagination-item.<situación>.focus-ring`, de `pagination-item.focus-ring.width`, alrededor de la píldora. |
| Deshabilitado | `state.disabled`: el número en gris (`action.neutral.text.disabled`, o el relleno gris si es la página actual), sin cursor ni pulsado y sin avisar. Gana a hover y pulsado. |

#### Accesibilidad

- Rol `link`: un enlace a su página, o un botón si la página es un estado de la pantalla sin dirección propia (lo dice el documento de web).
- El nombre accesible es «Página» y el número («Página 3»); `accessibility.label` solo si tiene que ser distinto.
- La página actual lleva `aria-current="page"`: se anuncia como la página actual.
- Activar el número con foco (`activate`) es pulsarlo: Intro, y también Espacio si es un botón.
- La página actual no depende solo del color: la píldora rellena y el número en seminegrita. Los contrastes, en la guía del Pagination.
- El área que se pulsa es la de la píldora, nunca menor que la mínima de web.
- No se ha probado con lector de pantalla: esta guía no lo certifica.

##### En Web

- **Nivel WCAG:** AA · **Rol:** `link`, el nativo de `<a href>`, con `getHref`; `button` si es un botón (sin `getHref`).

**Lector de pantalla**

- «Página 3, enlace» y, en la actual, «Página 5, página actual, enlace».
- Deshabilitado: «Página 3, no disponible» (el texto exacto lo pone cada lector).

#### Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `pagination-item.unselected.bg.default` | color | `action.tertiary.bg.default` | #000000 · 0 % | #000000 · 0 % | — |
| `pagination-item.unselected.bg.hover` | color | `surface.states.hover-subtle` | #CAD2F3 | #0B1542 | — |
| `pagination-item.unselected.bg.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | — |
| `pagination-item.unselected.bg.disabled` | color | `action.tertiary.bg.disabled` | #000000 · 0 % | #000000 · 0 % | — |
| `pagination-item.unselected.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `pagination-item.unselected.text.hover` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `pagination-item.unselected.text.active` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `pagination-item.unselected.text.disabled` | color | `action.neutral.text.disabled` | #A0A0A0 | #6B6B6B | — |
| `pagination-item.unselected.border.default` | color | `action.tertiary.border.default` | #000000 · 0 % | #000000 · 0 % | — |
| `pagination-item.unselected.border.hover` | color | `action.tertiary.border.hover` | #000000 · 0 % | #000000 · 0 % | — |
| `pagination-item.unselected.border.active` | color | `action.tertiary.border.active` | #000000 · 0 % | #000000 · 0 % | — |
| `pagination-item.unselected.border.disabled` | color | `action.tertiary.border.disabled` | #000000 · 0 % | #000000 · 0 % | — |
| `pagination-item.unselected.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado, alrededor de la píldora. |
| `pagination-item.selected.bg.default` | color | `action.secondary.border.default` | #1C42E8 | #758BEC | — |
| `pagination-item.selected.bg.hover` | color | `action.secondary.border.hover` | #1430A9 | #A1AFEF | — |
| `pagination-item.selected.bg.active` | color | `action.secondary.border.active` | #102375 | #CAD2F3 | — |
| `pagination-item.selected.bg.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | — |
| `pagination-item.selected.text.default` | color | `text.body.inverse` | #E3E3E3 | #081754 | — |
| `pagination-item.selected.text.hover` | color | `text.body.inverse` | #E3E3E3 | #081754 | — |
| `pagination-item.selected.text.active` | color | `text.body.inverse` | #E3E3E3 | #081754 | — |
| `pagination-item.selected.text.disabled` | color | `action.primary.text.disabled` | #FFFFFF | #8C8C8C | — |
| `pagination-item.selected.border.default` | color | `action.secondary.border.default` | #1C42E8 | #758BEC | — |
| `pagination-item.selected.border.hover` | color | `action.secondary.border.hover` | #1430A9 | #A1AFEF | — |
| `pagination-item.selected.border.active` | color | `action.secondary.border.active` | #102375 | #CAD2F3 | — |
| `pagination-item.selected.border.disabled` | color | `action.primary.border.disabled` | #000000 · 0 % | #000000 · 0 % | — |
| `pagination-item.selected.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado, alrededor de la píldora. |
| `pagination-item.size.sm.height` | dimension | `size.control.sm` | 32px | 32px | Alto de la píldora: el mismo que el IconButton sm de las flechas. |
| `pagination-item.size.sm.min-width` | dimension | `size.control.sm` | 32px | 32px | Ancho mínimo: igual al alto, para que un número de una o dos cifras sea un círculo. |
| `pagination-item.size.sm.padding-horizontal` | dimension | `spacing.8` | 8px | 8px | Relleno a cada lado: la píldora crece con un número de tres o cuatro cifras. |
| `pagination-item.size.sm.font-size` | dimension | `font-size.label.sm` | 12px | 12px | Tamaño del número. |
| `pagination-item.size.md.height` | dimension | `size.control.md` | 40px | 40px | Alto de la píldora: el mismo que el IconButton md de las flechas. |
| `pagination-item.size.md.min-width` | dimension | `size.control.md` | 40px | 40px | Ancho mínimo: igual al alto. |
| `pagination-item.size.md.padding-horizontal` | dimension | `spacing.8` | 8px | 8px | Relleno a cada lado. |
| `pagination-item.size.md.font-size` | dimension | `font-size.label.md` | 14px | 14px | Tamaño del número. |
| `pagination-item.radius` | dimension | `rounded.full` | 999px | 999px | Radio: un círculo, o una píldora con un número largo. |
| `pagination-item.border-width` | dimension | `border-width.1` | 1px | 1px | Grosor del borde. |
| `pagination-item.font-family` | fontFamily | `typeface.label` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `pagination-item.font-weight` | fontWeight | `font-weight.body` | 400 | 400 | Peso del número de una página que no es la actual. |
| `pagination-item.selected-font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso del número de la página actual: la señal que no depende del color, junto con el relleno. |
| `pagination-item.line-height` | number | `line-height.label` | 1.3 | 1.3 | — |
| `pagination-item.focus-ring.width` | dimension | `focus.width` | 2px | 2px | — |
| `pagination-item.focus-ring.offset` | dimension | `focus.offset` | 2px | 2px | — |
| `pagination-item.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | Lo que tarda el cambio de color entre estados. |
| `pagination-item.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | — |

#### Implementación en Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.2.0 | 15/12/2026 | DsPagination.Item de @coppel/dsdd/componentes, sobre Pagination.Item de Chakra UI v3, dentro del DsPagination |

##### Cómo se llama cada parte del contrato

| Contrato | `DsPagination.Item` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, que llega con `getItemProps(página)` del `DsPagination` |
| `data.page` | `page`, que pone el `DsPagination`; es el `value` de `Pagination.Item` y su texto, sin separador de miles |
| `config.size` | El `size` del `DsPagination`, igual en todos sus números |
| `state.selected` | Lo calcula el Pagination desde `page`: `aria-current="page"` y `data-selected` (los pone Chakra) |
| `state.disabled` | `disabled` en `getItemProps(página)`: `disabled` en un botón, o `aria-disabled="true"` sin `href` en un enlace |
| `accessibility.label` | `aria-label`, en `getItemProps(página)`; por defecto «Página 3» |

##### Área táctil y texto

- La píldora en `sm`: su área táctil, 32 × 32 px como mínimo.
- La píldora en `md`: su área táctil, 40 × 40 px como mínimo.
- Con tres o cuatro cifras la píldora crece a lo ancho, y su área con ella.
- El número crece si aumenta el tamaño de letra del navegador.

##### Reglas de la plataforma

- Es un `<a href>` si el `DsPagination` tiene `getHref` y un `<button type="button">` si no.
- Lo pinta el `DsPagination`: fuera de él no se pinta y avisa en la consola.
- La página actual lleva `aria-current="page"`, y el texto en seminegrita sale de `pagination-item.selected-font-weight`.
- Deshabilitado no responde al cursor ni avisa: un enlace deshabilitado no lleva a ninguna parte aunque se pulse.
- El color pasa de un estado a otro en `pagination-item.transition-duration`, con `pagination-item.transition-easing`; con `prefers-reduced-motion: reduce`, sin transición.
- El anillo de foco, con `:focus-visible`: solo al llegar con el teclado.

#### Ejemplos de uso

##### Lo que llega a un número

```tsx
import { DsPagination } from '@coppel/dsdd/componentes'

<DsPagination totalPages={10} page={page} onPageChange={setPage}
  getItemProps={(p) => ({ 'data-testid': `search-results-page-${p}`, disabled: p === cargando })} />
```

#### Traducción a Figma

Component set `.PaginationItem`, en la página de `Pagination`: el punto delante lo saca del panel de recursos, porque no se usa suelto.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` | `config.size` |
| `selected` | variante | `false` · `true` | `state.selected` |
| `state` | variante | los estados de la plataforma | interactions |
| `page` | texto | — | `data.page` |

**Sin propiedad propia en Figma:**

- `state.disabled`: es el valor `disabled` de la variante `state`

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `pagination-item`: 44 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

#### Reglas: siempre y nunca

##### Siempre

- Dentro de un Pagination, siempre: él guarda la página que se ve y avisa del cambio.
- Un número por página, sin texto delante ni detrás.
- La página actual, rellena y con aria-current; las demás, sin fondo.

##### Nunca

- Un número suelto, fuera de un Pagination.
- Un icono o una palabra en lugar del número.
- La página actual marcada solo con el color del número.

#### Decisiones

- 18/11/2026 · Sale de la celda `.IconButton` de producción (`State=default`, `selected`, `hover`, `pressed` y `disabled`). La v2.0 de producción añadió el cursor, el pulsado y el deshabilitado, y aquí se conservan los tres.
- 18/11/2026 · No es un IconButton, aunque producción la llame así: lleva un número y no un icono, tiene página actual y crece con el número. Su forma es una píldora con un ancho mínimo igual a su alto: con una o dos cifras, el círculo de producción.
- 18/11/2026 · `State=selected` pasa a `state.selected`, el nombre de la norma para la opción elegida de un grupo (BottomNavItem, SelectionCardOption).
- 18/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.

#### Preguntas abiertas

Ninguna.

#### Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 18/11/2026 | Beta | Propuesta de /dsdd. Sustituye a la celda `.IconButton` del Pagination de producción |
| 0.2.0 | 15/12/2026 | Beta | El componente React del paquete: `DsPagination.Item`, sobre el `Pagination.Item` de Chakra, que pinta el `DsPagination` (CDS-T116 F5, tanda T4). Sus props llegan con `getItemProps` del Pagination. Resuelto el «por confirmar» de `state.selected`: Chakra pone `data-selected` y `aria-current="page"` en la actual |

#### Contrato completo · JSON

Contenido íntegro de `componentes/pagination-item/pagination-item.contrato.json`, con SHA-1 `f3121eacfd8c76ec3649a3e905d4c0e3ed9cdcd7`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.3.0",
  "id": "pagination-item",
  "name": "PaginationItem",
  "version": "0.1.0",
  "category": "navigation",
  "description": "Lleva a una página concreta desde el Pagination, con su número. Nunca se usa suelto: vive dentro del Pagination, que es quien guarda la página que se ve.",
  "partOf": "pagination",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "not-applicable",
    "ios": "not-applicable"
  },
  "notApplicable": {
    "android": "Es parte del Pagination, que no existe en las apps: allí una lista larga se desplaza sin paginar.",
    "ios": "Es parte del Pagination, que no existe en las apps: allí una lista larga se desplaza sin paginar."
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "interactive": true,
      "description": "La píldora del número: tan alta como el config.size, con un ancho mínimo igual a su alto, que crece con un número de tres o cuatro cifras. Rellena del color de acción en la página actual; en las demás, transparente salvo con el cursor encima o al pulsar."
    },
    {
      "name": "number",
      "kind": "text",
      "required": true,
      "description": "El número de la página, centrado. En la página actual, en seminegrita y en el color inverso sobre el relleno."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador del número para los tests (por ejemplo, search-results-page-3)."
  },
  "data": [
    {
      "name": "page",
      "type": "number",
      "required": true,
      "part": "number",
      "description": "El número de la página a la que lleva, un entero de 1 en adelante. Se pinta tal cual, sin separador de miles, y es lo que recibe onPageChange del Pagination al pulsarlo."
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "size",
      "type": "enum",
      "values": [
        "sm",
        "md"
      ],
      "default": "md",
      "part": "container",
      "tokens": [
        "pagination-item.size.*"
      ],
      "description": "El config.size del Pagination: lo pone él, igual en todos sus números."
    }
  ],
  "state": [
    {
      "name": "selected",
      "type": "boolean",
      "default": false,
      "part": "container",
      "tokens": [
        "pagination-item.selected.*"
      ],
      "description": "Si es la página que se ve: su data.page es el bindings.page del Pagination. Lo pone el Pagination, no se cambia número por número. Se ve en dos señales a la vez: la píldora rellena y el número en seminegrita, y se anuncia con aria-current."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "part": "container",
      "overrides": [
        "interactions"
      ],
      "description": "No se puede pulsar, por ejemplo mientras carga la página pedida. Lo decide quien usa el Pagination; no responde al cursor ni avisa."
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
    "role": "link",
    "keyboard": [
      "activate"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "description": "Nombre accesible del número. Por defecto «Página» y el número («Página 3»), para que no se lea una cifra suelta."
      }
    ]
  },
  "events": [],
  "constraints": [],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Dentro de un Pagination, siempre: él guarda la página que se ve y avisa del cambio.",
      "Un número por página, sin texto delante ni detrás.",
      "La página actual, rellena y con aria-current; las demás, sin fondo."
    ],
    "never": [
      "Un número suelto, fuera de un Pagination.",
      "Un icono o una palabra en lugar del número.",
      "La página actual marcada solo con el color del número."
    ]
  }
}
```

## Variantes y jerarquías

| Variante | Jerarquía | Cuándo |
|---|---|---|
| `numbered` | Por defecto | En anchos medianos y grandes: las flechas con los números de página en medio. La primera y la última página se ven siempre, y una ventana de páginas alrededor de la actual (`config.siblingCount`); lo que se salta, con una elipsis. |
| `compact` | La de los anchos estrechos | Por debajo del punto de corte `sm`: las flechas con «Página 3 de 10» en medio, sin números. |

`config.size` cambia el alto de los números y de las flechas: `md` por defecto y `sm` en una tabla o un panel densos. `config.fullWidth` reparte la fila en el ancho de su contenedor, con la flecha anterior al inicio, la siguiente al final y las páginas centradas.

**Qué páginas se ven en `numbered`.** La primera y la última página se ven siempre, y alrededor de la actual, `config.siblingCount` páginas a cada lado (1 por defecto). Lo demás se sustituye por una elipsis, que solo aparece si salta dos páginas o más: si saltara una, se enseña esa página. Con el valor por defecto son como mucho siete posiciones y la fila no cambia de ancho al moverse por el centro: «1 … 4 5 6 … 20».

## Estados

```ejemplo
numbered hover: Página 5 de 20
numbered: Página 1 de 20
```

| Estado | Qué pasa |
|---|---|
| Página actual | El número de `bindings.page` lleva `state.selected` en su PaginationItem: relleno, en seminegrita y con `aria-current="page"`. Lo pone el Pagination. |
| Primera y última página | En la primera, la flecha anterior va deshabilitada; en la última, la siguiente. Siguen en su sitio, para que nada se mueva. |
| Hover y pulsado | Cada número y cada flecha habilitada responden solos: el número toma `pagination-item.<situación>.bg.hover` y `.active`, y las flechas, los del IconButton tertiary-neutral. La elipsis y el texto de `compact` no responden. |
| Foco de teclado | El anillo de foco del número o de la flecha que lo tiene: `pagination-item.<situación>.focus-ring` o el del IconButton. |
| Deshabilitado | El Pagination entero no se deshabilita. Un número puede ir con `state.disabled` mientras carga la página pedida, y una flecha, en el límite. |

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `pagination.gap` | dimension | `spacing.4` | 4px | 4px | Entre dos piezas de la fila: flechas, números y elipsis. |
| `pagination.ellipsis.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | Color de la elipsis. |
| `pagination.current-page.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Color del texto. |
| `pagination.size.sm.font-size` | dimension | `font-size.label.sm` | 12px | 12px | Tamaño del texto. |
| `pagination.size.md.font-size` | dimension | `font-size.label.md` | 14px | 14px | Tamaño del texto. |
| `pagination.font-family` | fontFamily | `typeface.label` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `pagination.font-weight` | fontWeight | `font-weight.body` | 400 | 400 | Peso del texto de la elipsis y de compact. |
| `pagination.line-height` | number | `line-height.label` | 1.3 | 1.3 | — |

## Contenido

Guía de voz: contenido/escritura.

## Accesibilidad

- Rol `navigation`, con su nombre accesible: `accessibility.label`, «Paginación» por defecto. Si hay dos paginaciones en la misma página, cada una con el suyo.
- La página actual se anuncia como tal (`aria-current="page"`), y cada número dice qué es: «Página 3», no «3».
- Las flechas son IconButton y se llaman «Página anterior» y «Página siguiente». Deshabilitadas en el límite, se anuncian deshabilitadas.
- La elipsis no se enfoca ni se anuncia. En `compact`, «Página 3 de 10» se lee como texto entre las dos flechas.
- Tab recorre las flechas y los números en el orden de lectura; Intro (y Espacio, si es un botón) activa el que tiene el foco (`activate`).
- La página actual no depende solo del color: la píldora rellena y el número en seminegrita.
- Contraste, medido con los tokens en Coppel Light y en Coppel Dark: el número de la página actual sobre su relleno, 5,47:1 o más en Light y 5,28:1 o más en Dark; el relleno contra las superficies, 4,24:1 o más en los dos temas y en sus tres estados. El número de las demás páginas usa `text.body.default` y la elipsis, `text.body.secondary`, los dos con 4,5:1 sobre las tres superficies.
- Está comprobado con `validar.mjs` (texto sobre fondo, anillo de foco y roles) y con una sonda propia del relleno contra las superficies. No se ha probado con lector de pantalla: esta guía no lo certifica.

### En Web

- **Nivel WCAG:** AA · **Rol:** `navigation`, el nativo de `<nav>`, con `aria-label`.

**Interacción con teclado**

- Tab recorre la flecha anterior, los números y la flecha siguiente; la elipsis, el texto de `compact` y las flechas deshabilitadas no reciben el foco.
- Intro activa el enlace con el foco; si es un botón, también Espacio.

**Lector de pantalla**

- Se anuncia «navegación, Paginación».
- Cada número, «Página 3», y la actual, «Página 5, página actual».
- Las flechas, «Página anterior» y «Página siguiente»; en el límite, deshabilitadas.
- En `compact`, «Página 3 de 10».

**Atributos ARIA**

- `aria-label` en el `<nav>`.
- `aria-current="page"` en la página actual.
- `aria-label` en cada número («Página 3») y en cada flecha.
- `aria-hidden="true"` en la elipsis y en los iconos de las flechas.

## Reglas: siempre y nunca

### Siempre

- Debajo de la lista o de la tabla que reparte, y con las mismas páginas que ella.
- La primera y la última página siempre a la vista, y la actual marcada con aria-current.
- Las dos flechas siempre: en la primera y en la última página, deshabilitadas y en su sitio.
- Por debajo del punto de corte sm, compact.
- Si cada página tiene su dirección, cada número es un enlace.

### Nunca

- Con una sola página: no se pinta.
- En un formulario o un proceso por pasos: eso es un Stepper con los botones de continuar y volver.
- En una lista que la persona recorre de seguido, como un catálogo en el teléfono: ahí va un botón que carga el siguiente bloque.
- Para elegir cuántas filas se ven o para decir «1–20 de 240»: eso es de la Table o del pattern de datos.
- Toda la paginación deshabilitada mientras carga: se deshabilita solo lo que no se puede pulsar.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.2.0 | 15/12/2026 | DsPagination de @coppel/dsdd/componentes, sobre Pagination de Chakra UI v3 (Root, Item y su contexto) con la receta del DS, y el DsIconButton del paquete en las flechas |

#### Cómo se llama cada parte del contrato

| Contrato | `DsPagination` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` (en el `<nav>`) |
| `data.totalPages` | `totalPages`: es el `count` de `Pagination.Root`, con `pageSize={1}` (Chakra cuenta elementos, y con una página por elemento el total es el de páginas). Si no es un entero de 2 en adelante, no se pinta nada |
| `bindings.page` | `page` (controlado) o `defaultPage` (sin controlar). Fuera de rango se lleva a la página más cercana (0 o un negativo, a la 1; más que el total, a la última), y lo que no es un número, a la 1 |
| `config.variant` | `variant`: `numbered`, los números con su elipsis; `compact`, el texto «Página 3 de 10» entre las flechas |
| `config.size` | `size`, de la receta del DS; pasa el mismo `size` al `DsIconButton` de las flechas y a cada número |
| `config.siblingCount` | `siblingCount`, el de `Pagination.Root`. Un negativo cuenta como 0 |
| `config.fullWidth` | `fullWidth`, de la receta: la fila ocupa el ancho, las flechas a los extremos y los números centrados entre las dos |
| `accessibility.label` | `aria-label` del `<nav>` que pinta `Pagination.Root`; por defecto «Paginación» |
| `events.onPageChange` | `onPageChange`, que recibe el número de la página nueva (no el objeto de Chakra). No se llama al pulsar la página actual ni una flecha deshabilitada |
| `anatomy.previous` · `anatomy.next` | El `DsIconButton` del paquete, `variant="tertiary-neutral"` y del `size` del Pagination, con los iconos `chevron-left` y `chevron-right` y los nombres «Página anterior» y «Página siguiente» |

#### Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| Dirección de cada página | `getHref(página)`, que devuelve la dirección | — | Si cada página tiene su dirección (`?page=3`), cada número y cada flecha es un `<a href>`: se puede abrir en otra pestaña, compartir y lo rastrean los buscadores, como en GOV.UK y USWDS. Sin `getHref`, botones. `onPageChange` se llama igual. |
| Props de un número | `getItemProps(página)`, que devuelve `data-testid`, `aria-label` o `disabled` | — | Los números los pinta el Pagination: así llega a cada uno su `componentId`, su nombre accesible o su `state.disabled` (ver PaginationItem). |
| Variante por ancho | Media query | `compact` por debajo del punto de corte `sm` de la rejilla | La pone quien usa el componente, con el ancho de la ventana; en las apps no hay Pagination. |

#### Área táctil y texto

- Cada flecha es un IconButton: su área es la del IconButton de su tamaño (ver el IconButton).
- Cada número en `sm`: su área táctil, 32 × 32 px como mínimo, la de la píldora.
- Cada número en `md`: su área táctil, 40 × 40 px como mínimo.
- Las áreas no se pisan: entre dos piezas de la fila queda `pagination.gap`.
- El texto crece si aumenta el tamaño de letra del navegador; la píldora crece con él y la fila pasa a la línea siguiente si no cabe.

#### Reglas de la plataforma

- Marcado: `<nav aria-label="Paginación">` con una lista (`<ul>`); cada número y cada flecha en su `<li>`, y la elipsis en un `<li>` con `aria-hidden="true"`.
- La página actual lleva `aria-current="page"`. Es un enlace o un botón como los demás (GOV.UK y USWDS), y pulsarlo no emite `onPageChange`.
- Las flechas en el límite se deshabilitan con `disabled` (botón) o `aria-disabled="true"` sin `href` (enlace): no desaparecen ni se mueven.
- Los colores y las medidas salen de los tokens `pagination.*` y `pagination-item.*`; los de las flechas, de la receta del `DsIconButton` (`icon-button.*`): el Pagination no lleva tokens propios para ellas.
- Con `data.totalPages` en 1, no se pinta nada.
- Con `compact` y un `siblingCount`, avisa en la consola: compact no enseña números (el aviso del contrato).

## Ejemplos de uso

#### Con dirección por página

```tsx
import { DsPagination } from '@coppel/dsdd/componentes'

<DsPagination totalPages={totalPages} page={page} onPageChange={setPage} getHref={(p) => `?page=${p}`}
  aria-label="Paginación de los resultados" data-testid="search-results-pagination" />
```

#### Compact, por debajo del punto de corte sm

```tsx
<DsPagination variant="compact" size="sm" totalPages={totalPages} page={page} onPageChange={setPage} />
```

#### Sin controlar, con la página pedida deshabilitada mientras carga

```tsx
<DsPagination totalPages={24} defaultPage={1} onPageChange={cargar}
  getItemProps={(p) => (p === cargando ? { disabled: true } : { 'data-testid': `search-results-page-${p}` })} />
```

## Traducción a Figma

Component set `Pagination`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `variant` | variante | `numbered` · `compact` | `config.variant` |
| `size` | variante | `sm` · `md` | `config.size` |
| `fullWidth` | variante | `false` · `true` | `config.fullWidth` |
| `page` | variante | valores de ejemplo | `bindings.page` |
| `state` | variante | los estados de la plataforma | interactions |

**Sin propiedad propia en Figma:**

- `config.siblingCount`: es un dato de configuración, no cambia el máster
- `data.totalPages`: su parte `items` no es un texto

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `pagination`: 8 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 19/11/2026 · **20 resultados por página por defecto** (decisión del responsable del DSDD, CDS-T49), la misma cifra que la Table (`config.pageSize`). Sigue abierto dónde se pagina en lugar de cargar más.
- 18/11/2026 · Solo web: Android e iOS en `not-applicable` (responsable del DSDD, 15/11/2026: «en las apps se desplaza sin paginar»).
- 18/11/2026 · Las flechas son un IconButton tertiary-neutral con chevron-left y chevron-right, del mismo `config.size` (regla 31): sin tokens propios. El `.chevron` de producción, con su grosor y su círculo al pulsar, lo cubre el IconButton.
- 18/11/2026 · Las flechas se ven siempre y van deshabilitadas en el límite, no ocultas, para que nada se mueva al llegar a la primera o a la última página. Es lo que hace Carbon («turning off» las flechas en el límite). GOV.UK y USWDS las ocultan: se prefiere que la fila no cambie.
- 18/11/2026 · Cada número es un hijo con contrato propio, el PaginationItem (`partOf`; en Figma, `.PaginationItem`), como el BottomNavItem y el StepperStep: tiene estados, una página actual y su rol.
- 18/11/2026 · La página actual se rellena con `action.secondary.border.*`, no con `action.primary.bg.*` como se pidió al encargarlo: el relleno primario da 2,82:1, 1,94:1 y 1,31:1 contra `surface.raised` en Coppel Dark (reposo, cursor y pulsado), por debajo del 3:1 de un indicador (WCAG 1.4.11). El secundario da 4,24:1 o más en los dos temas, y el número en `text.body.inverse`, 5,28:1 o más. Es la solución del destino elegido del BottomNavItem, cuya primera entrega se devolvió por ese mismo 2,82:1.
- 18/11/2026 · Un número que no es la página actual usa los roles del IconButton tertiary-neutral en el fondo y el borde (sin fondo, el sombreado al pasar y al pulsar): es una acción de apoyo y tiene que parecerlo. No es un IconButton: lleva un número y no un icono, crece con tres o cuatro cifras, tiene página actual y su rol es `link`. Por eso compone sus propios tokens y no una instancia. Al pulsar, no se rellena de azul marino como en producción: se confundiría con la página actual.
- 18/11/2026 · La elipsis es texto del Pagination, sin pulsar, sin foco y oculta a los lectores de pantalla, como en GOV.UK.
- 18/11/2026 · La página que se ve es `bindings.page`, con `onPageChange`. Su aviso lleva la página nueva como `number`: la norma no admite un objeto como carga (`{ page }`). El total, `data.totalPages`.
- 18/11/2026 · La primera y la última página se ven siempre y `config.siblingCount` es 1 por defecto: como mucho siete posiciones, el tope de USWDS («a maximum of seven slots»). La ventana de los extremos no es una propiedad: es siempre una página.
- 18/11/2026 · Que `bindings.page` esté entre 1 y `data.totalPages` no cabe en `constraints`, que no compara números: va en la descripción y en las reglas, y al informe como hueco de la norma.
- 18/11/2026 · `compact` sustituye al «Compact jumper» de producción sin su campo para escribir la página: pocos sistemas lo tienen (Ant Design, con `showQuickJumper`); con muchas páginas sirve más filtrar o buscar que saltar a la 57, y un campo dentro obligaría a componer un NumberField.
- 18/11/2026 · Sin botones de primera y última página («« »»): en `numbered` la primera y la última página ya se ven, y en `compact` no hacen falta (YAGNI). GOV.UK y USWDS no los tienen, y MUI los deja apagados por defecto.
- 18/11/2026 · La variante `disabled` de producción no se adopta: una paginación entera deshabilitada no tiene caso. Lo que se deshabilita es la flecha del límite, y cada número tiene su `state.disabled`.
- 18/11/2026 · `config.fullWidth` es la variante `full-width` de producción: no cambia las partes, solo reparte el ancho.
- 18/11/2026 · Dos tamaños, `sm` y `md` (`size.control.sm` y `size.control.md`), como el IconButton que compone. Producción solo tenía 32 de alto (y 40 en el «Compact jumper»).
- 18/11/2026 · Fuera, con su destino en la Table o el pattern de datos (CDS-T43): el botón de cargar más, el resumen «1–20 de 240» y el selector de filas por página. Las reglas de UX Movement R-B-092, R-B-093 y R-B-094 van allí.
- 18/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.

## Preguntas abiertas

- ¿Dónde se usa paginar en lugar de cargar más en los listados de Coppel (catálogo, búsqueda, pedidos, movimientos del crédito)?

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 18/11/2026 | Beta | Primera versión, desde el Pagination de producción como inventario de casos: las flechas son IconButton tertiary-neutral y cada número, un PaginationItem |
| 0.2.0 | 15/12/2026 | Beta | El componente React del paquete: `DsPagination`, sobre el Pagination de Chakra con la receta del DS y el `DsIconButton` en las flechas (CDS-T116 F5, tanda T4). Resueltos los «por confirmar»: `aria-label` va en el `<nav>` que pinta Chakra; enlace o botón lo decide `getHref`, sin prop `type`; el texto de `compact` es «Página 3 de 10». Saneadas las entradas límite (total, página y `siblingCount`) |

## Contrato completo · JSON

Contenido íntegro de `componentes/pagination/pagination.contrato.json`, con SHA-1 `9673dfbcb76162749ad1c696b638b4c753748e28`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.3.0",
  "id": "pagination",
  "name": "Pagination",
  "version": "0.1.0",
  "category": "navigation",
  "description": "Lleva de una página de resultados a otra cuando una lista larga se reparte en páginas: dice en cuál se está y deja ir a la anterior, a la siguiente o a una concreta.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "not-applicable",
    "ios": "not-applicable"
  },
  "notApplicable": {
    "android": "No existe en las apps: en las apps una lista larga se desplaza y carga más al llegar al final, sin paginar (decisión del responsable del DSDD, 15/11/2026).",
    "ios": "No existe en las apps: en las apps una lista larga se desplaza y carga más al llegar al final, sin paginar (decisión del responsable del DSDD, 15/11/2026)."
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "description": "La región de navegación, con su nombre accesible (accessibility.label). Lleva en una fila la flecha anterior, las páginas y la flecha siguiente; con config.fullWidth, la anterior al inicio, la siguiente al final y las páginas centradas."
    },
    {
      "name": "previous",
      "kind": "control",
      "required": true,
      "interactive": true,
      "description": "Es un IconButton tertiary-neutral con chevron-left, del config.size del Pagination. Lleva a la página anterior. En la primera página va deshabilitado y en su sitio, para que nada se mueva."
    },
    {
      "name": "items",
      "kind": "slot",
      "interactive": true,
      "description": "Solo en numbered: los números de página, cada uno un PaginationItem del mismo config.size. La primera y la última página se ven siempre, y alrededor de la actual, config.siblingCount páginas a cada lado: como mucho siete posiciones con el valor por defecto."
    },
    {
      "name": "ellipsis",
      "kind": "text",
      "description": "Solo en numbered: «…» en lugar de las páginas que se saltan, del ancho de un número. No se pulsa, no recibe el foco y no se anuncia."
    },
    {
      "name": "current-page",
      "kind": "text",
      "description": "Solo en compact: «Página 3 de 10», entre las dos flechas. Es texto, no se pulsa, y se anuncia: dice dónde se está."
    },
    {
      "name": "next",
      "kind": "control",
      "required": true,
      "interactive": true,
      "description": "Es un IconButton tertiary-neutral con chevron-right, del config.size del Pagination. Lleva a la página siguiente. En la última página va deshabilitado y en su sitio."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, search-results-pagination)."
  },
  "data": [
    {
      "name": "totalPages",
      "type": "number",
      "required": true,
      "part": "items",
      "description": "Cuántas páginas hay, un entero de 1 en adelante: es el número de la última página y el «de 10» de compact. Con 1 no hay nada que paginar y el Pagination no se pinta."
    }
  ],
  "bindings": [
    {
      "name": "page",
      "type": "number",
      "default": 1,
      "changeEvent": "onPageChange",
      "part": "items",
      "description": "La página que se ve, un entero entre 1 y data.totalPages. La persona la cambia al pulsar un número o una flecha: se emite onPageChange con la página nueva, y quien usa el componente carga esa página y la guarda."
    }
  ],
  "config": [
    {
      "name": "variant",
      "type": "enum",
      "values": [
        "numbered",
        "compact"
      ],
      "default": "numbered",
      "part": "container",
      "description": "numbered, por defecto: las flechas con los números de página en medio. compact: las flechas con «Página 3 de 10» en medio, sin números; es la de los anchos estrechos, por debajo del punto de corte sm."
    },
    {
      "name": "size",
      "type": "enum",
      "values": [
        "sm",
        "md"
      ],
      "default": "md",
      "part": "container",
      "tokens": [
        "pagination-item.size.*",
        "pagination.size.*",
        "icon-button.size.*"
      ],
      "description": "Alto de los números y de las flechas: md por defecto; sm en una tabla o un panel densos. Las flechas son IconButton del mismo tamaño, con sus tokens icon-button.size.*."
    },
    {
      "name": "siblingCount",
      "type": "number",
      "default": 1,
      "part": "items",
      "description": "Cuántas páginas se ven a cada lado de la actual en numbered, un entero de 0 en adelante. La primera y la última se ven siempre. Con 1, como mucho siete posiciones de número contando las dos elipsis."
    },
    {
      "name": "fullWidth",
      "type": "boolean",
      "default": false,
      "part": "container",
      "description": "Ocupa el ancho de su contenedor: la flecha anterior al inicio, la siguiente al final y las páginas centradas entre las dos. Sin él, la fila mide lo que su contenido."
    }
  ],
  "state": [],
  "interactions": {
    "previous": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "next": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "navigation",
    "keyboard": [
      "activate"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "default": "Paginación",
        "part": "container",
        "description": "Nombre accesible de la región de navegación. Si hay más de una paginación en la página, cada una con el suyo («Paginación de los resultados»)."
      }
    ]
  },
  "events": [
    {
      "name": "onPageChange",
      "type": "event",
      "payload": "number",
      "description": "Se emite al pulsar un número que no es la página actual o una flecha habilitada, con la página nueva. Es el aviso de cambio de bindings.page. No se emite al pulsar la página actual ni una flecha deshabilitada."
    }
  ],
  "constraints": [
    {
      "when": {
        "config.variant": "compact"
      },
      "require": {
        "absent": "config.siblingCount"
      },
      "severity": "warning",
      "message": "compact no enseña números: config.siblingCount no hace nada en ella."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Debajo de la lista o de la tabla que reparte, y con las mismas páginas que ella.",
      "La primera y la última página siempre a la vista, y la actual marcada con aria-current.",
      "Las dos flechas siempre: en la primera y en la última página, deshabilitadas y en su sitio.",
      "Por debajo del punto de corte sm, compact.",
      "Si cada página tiene su dirección, cada número es un enlace."
    ],
    "never": [
      "Con una sola página: no se pinta.",
      "En un formulario o un proceso por pasos: eso es un Stepper con los botones de continuar y volver.",
      "En una lista que la persona recorre de seguido, como un catálogo en el teléfono: ahí va un botón que carga el siguiente bloque.",
      "Para elegir cuántas filas se ven o para decir «1–20 de 240»: eso es de la Table o del pattern de datos.",
      "Toda la paginación deshabilitada mientras carga: se deshabilita solo lo que no se puede pulsar."
    ]
  },
  "openQuestions": [
    "¿Dónde se usa paginar en lugar de cargar más en los listados de Coppel (catálogo, búsqueda, pedidos, movimientos del crédito)?"
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/pagination/pagination.contrato.json` | `9673dfbcb76162749ad1c696b638b4c753748e28` |
| `componentes/pagination/pagination.guia.md` | `531f2daca628fd305fe4b9c13761a961303d7423` |
| `componentes/pagination/pagination.web.md` | `771678b8dcb7143559cf3f54f2a1d80326d78370` |
| `tokens/componentes/pagination.tokens.json` | `d8691e6d04e0ab0b42b8d11c0a6f3ca69e0c5dbd` |
| `componentes/pagination-item/pagination-item.contrato.json` | `f3121eacfd8c76ec3649a3e905d4c0e3ed9cdcd7` |
| `componentes/pagination-item/pagination-item.guia.md` | `e8952218187c3d652557652a755bb7d3db0b48ac` |
| `componentes/pagination-item/pagination-item.web.md` | `d7a944e487b2c4ea4827dd5fbbbe5e7f8a61adef` |
| `tokens/componentes/pagination-item.tokens.json` | `28d2e3f4eb83dfc90deaf7ed504966437ece763d` |
