# Pagination

## Definición

> **Borrador.** Propuesta de /dsdd (18/11/2026) sobre el Pagination de producción (Web). Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de web.

El Pagination lleva de una página de resultados a otra cuando una lista larga se reparte en páginas: dice en cuál se está y deja ir
a la anterior, a la siguiente o a una concreta. Es una navegación: cambia lo que se ve, no ejecuta nada.

Su vecino más parecido es el **Stepper**, que también numera, pero marca el avance de un proceso que se recorre en orden y no se
pulsa. Una paginación no tiene orden obligatorio: se puede saltar a cualquier página. Y lo que en las apps hace una lista larga
(desplazarse y cargar más al llegar al final) no es un Pagination: es el patrón «cargar más» de la Table o del pattern de datos.

Es **solo de web**. En las apps no existe: allí una lista larga se desplaza sin paginar (decisión del responsable del DSDD, 15/11/2026).

## Casos de uso

- Los resultados de una búsqueda o de una categoría del catálogo, cuando la persona quiere volver a una página concreta o compartir
  la dirección de una.
- Una tabla larga de un panel de gestión: pedidos, movimientos del crédito, clientes.
- Un listado en el que importa saber cuánto queda, porque la persona va a revisarlo entero.

Hay uno por lista, debajo de ella. Si la lista es muy larga, puede repetirse encima, con otro nombre accesible
(`accessibility.label`).

## Cuándo usarlo

```ejemplo
numbered: Página 5 de 20
compact: Página 5 de 20
```

- Debajo de la lista o de la tabla que reparte, y con las mismas páginas que ella.
- La primera y la última página siempre a la vista, y la actual marcada con aria-current.
- Las dos flechas siempre: en la primera y en la última página, deshabilitadas y en su sitio.
- Por debajo del punto de corte sm, compact.
- Si cada página tiene su dirección, cada número es un enlace.

## Cuándo no usarlo

- Con una sola página: no se pinta.
- En un formulario o un proceso por pasos: eso es un Stepper con los botones de continuar y volver.
- En una lista que la persona recorre de seguido, como un catálogo en el teléfono: ahí va un botón que carga el siguiente bloque.
- Para elegir cuántas filas se ven o para decir «1–20 de 240»: eso es de la Table o del pattern de datos.
- Toda la paginación deshabilitada mientras carga: se deshabilita solo lo que no se puede pulsar.

## Variantes y jerarquías

| Variante | Jerarquía | Cuándo |
|---|---|---|
| `numbered` | Por defecto | En anchos medianos y grandes: las flechas con los números de página en medio. La primera y la última página se ven siempre, y una ventana de páginas alrededor de la actual (`config.siblingCount`); lo que se salta, con una elipsis. |
| `compact` | La de los anchos estrechos | Por debajo del punto de corte `sm`: las flechas con «Página 3 de 10» en medio, sin números. |

`config.size` cambia el alto de los números y de las flechas: `md` por defecto y `sm` en una tabla o un panel densos.
`config.fullWidth` reparte la fila en el ancho de su contenedor, con la flecha anterior al inicio, la siguiente al final y las
páginas centradas.

**Qué páginas se ven en `numbered`.** La primera y la última página se ven siempre, y alrededor de la actual,
`config.siblingCount` páginas a cada lado (1 por defecto). Lo demás se sustituye por una elipsis, que solo aparece si salta dos
páginas o más: si saltara una, se enseña esa página. Con el valor por defecto son como mucho siete posiciones y la fila no cambia de
ancho al moverse por el centro: «1 … 4 5 6 … 20».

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

## Accesibilidad

- Rol `navigation`, con su nombre accesible: `accessibility.label`, «Paginación» por defecto. Si hay dos paginaciones en la misma página, cada una con el suyo.
- La página actual se anuncia como tal (`aria-current="page"`), y cada número dice qué es: «Página 3», no «3».
- Las flechas son IconButton y se llaman «Página anterior» y «Página siguiente». Deshabilitadas en el límite, se anuncian deshabilitadas.
- La elipsis no se enfoca ni se anuncia. En `compact`, «Página 3 de 10» se lee como texto entre las dos flechas.
- Tab recorre las flechas y los números en el orden de lectura; Intro (y Espacio, si es un botón) activa el que tiene el foco (`activate`).
- La página actual no depende solo del color: la píldora rellena y el número en seminegrita.
- Contraste, medido con los tokens en Coppel Light y en Coppel Dark: el número de la página actual sobre su relleno, 5,47:1 o más en Light y 5,28:1 o más en Dark; el relleno contra las superficies, 4,24:1 o más en los dos temas y en sus tres estados. El número de las demás páginas usa `text.body.default` y la elipsis, `text.body.secondary`, los dos con 4,5:1 sobre las tres superficies.
- Está comprobado con `validar.mjs` (texto sobre fondo, anillo de foco y roles) y con una sonda propia del relleno contra las superficies. No se ha probado con lector de pantalla: esta guía no lo certifica.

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
