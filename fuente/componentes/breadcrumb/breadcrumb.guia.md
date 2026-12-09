# Breadcrumb

## Definición

> **Borrador (14/11/2026).** Propuesta de /dsdd, hecha con los semánticos actuales y el Figma de producción como inventario de casos. Usa el Link, que se propone a la vez y tiene que publicarse antes. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Breadcrumb dice a quien llega a una página dónde está dentro del sitio y le deja subir a cualquier nivel superior con un toque:
«Inicio › Hombres › Tenis». Cada nivel superior es un Link del DSDD; la página actual va al final, como texto. Lo que enseña es la
jerarquía del sitio, no el camino que ha seguido la persona: es igual entre en la página desde el buscador, desde una campaña o
navegando por las categorías.

Su vecino más parecido es el Link con chevron-left («‹ Volver a Hombres»), que lleva a un solo sitio. El Breadcrumb lo usa así en
pantallas estrechas. No sustituye a la navegación principal, a las pestañas ni al botón de volver.

```ejemplo
three-levels: Tenis
```

## Casos de uso

Páginas de Coppel.com que están a dos niveles o más de la portada. El caso real de producción es la página de resultados de una
búsqueda: «Inicio › Hombres › Encontramos 8014 productos para tu búsqueda de tenis», debajo de la cabecera y encima del número de
resultados. También las de departamento, categoría y producto del catálogo. Va una vez por página, encima de su título y alineado con
él.

## Cuándo usarlo

```ejemplo
three-levels: Tenis
narrow: Tenis
```

- En páginas que están a dos niveles o más de la portada, como una categoría o un producto, encima del título.
- Los niveles superiores en orden, de la portada a la página madre, y la página actual al final, sin enlace.
- Cada nivel con el mismo nombre que el título de la página a la que lleva.
- En pantallas estrechas, solo el enlace a la página madre, con chevron-left.

## Cuándo no usarlo

- Como historial de lo que se ha visitado: enseña la jerarquía del sitio, no el camino recorrido.
- En la portada o en una página de primer nivel: no hay nada encima.
- En lugar de la navegación principal, de las pestañas o del botón de volver.
- Con la página actual como enlace.
- En las apps de teléfono: la jerarquía se recorre con volver, en la barra superior.

## Variantes y jerarquías

```ejemplo
two-levels: Tenis
three-levels: Tenis
four-levels: Tenis
narrow: Tenis
```

No tiene variantes: la cantidad de niveles la da la página, y `config.size` elige el tamaño, que lleva también cada Link.

| Tamaño | Texto | Separador | Links |
|---|---|---|---|
| `sm` | `font-size.body.sm` | `size.icon.xs` | `sm` |
| `md` | `font-size.body.md` | `size.icon.sm` | `md`, por defecto |
| `lg` | `font-size.body.lg` | `size.icon.md` | `lg` |

En pantallas estrechas, las migas enteras se sustituyen por un solo Link a la página madre, con chevron-left. Los ejemplos de arriba
lo enseñan como `narrow`: es una situación de la vista previa, no una propiedad del contrato, porque la decide el ancho de la pantalla.

## Anatomía

```ejemplo
three-levels: Tenis
```

1. **Contenedor** (`container`): la región de navegación, con el nombre accesible de `accessibility.label`. Los niveles van en una fila, separados `breadcrumb.gap`, que pasa a la línea siguiente si no cabe.
2. **Enlaces** (`links`): los niveles superiores, de la portada a la página madre. Cada uno es un Link del DSDD, con sus tokens `link.*` y del mismo `config.size`.
3. **Separador** (`separator`): chevron-right entre dos niveles, de `breadcrumb.size.<tamaño>.separator-size` y en `breadcrumb.separator.icon.default`. Decorativo.
4. **Página actual** (`current-page`): `data.currentLabel`, en `breadcrumb.current.text.default`, `breadcrumb.font-weight` y `breadcrumb.size.<tamaño>.font-size`. Sin subrayado ni color de enlace.

**Otros tokens del componente.** Tipografía: `breadcrumb.font-family`, `breadcrumb.line-height`. Qué pinta cada uno lo dice su descripción en `breadcrumb.tokens.json`.

## Estados

| Estado | Qué pasa |
|---|---|
| Reposo | Los Links en su color de enlace, subrayados; la página actual en el color del texto. |
| Cursor encima, pulsado y foco de teclado | Los de cada Link, nivel a nivel (`hover`, `press` y `keyboard-focus` de `links`). La página actual y los separadores no responden. |

## Accesibilidad

- Es una región `navigation` (`<nav>` en web) con nombre propio, `accessibility.label`: así se distingue de la navegación principal.
- Los niveles van en una lista ordenada: el lector de pantalla dice cuántos hay.
- La página actual lleva `aria-current="page"` y no es un enlace: se anuncia como «página actual», y no se puede pulsar algo que lleva a donde ya se está.
- Los separadores son decorativos: no se anuncian. El primer nivel es «Inicio», con texto y sin icono, y se anuncia como los demás.
- Cada Link se distingue del texto por su subrayado, no solo por el color, y la página actual va además en 400 frente al 600 de los Links.
- Contraste, medido sobre `surface.raised` y `surface.background.default`: la página actual y los separadores, 16,65:1 y 12,98:1 en Coppel Light, y 10,58:1 y 13,56:1 en Coppel Dark. Los Links, los de su guía.
- El área que se pulsa es la de cada Link. Dos niveles en la misma fila quedan separados por el separador y `breadcrumb.gap`; el valor del área está en cada implementación de plataforma.
- Comprobado: el contraste con la fórmula de WCAG 2.2 sobre los semánticos de Coppel Light y Coppel Dark, y `validar.mjs`. No comprobado: el anuncio con NVDA, JAWS y VoiceOver en Safari, que tiene que hacer el equipo de desarrollo con el código real.

## Decisiones

- 15/11/2026 · **Android e iOS, en `not-applicable`** (norma 1.1.0; decisión del responsable del DSDD: las apps de Coppel solo se usan en teléfono). Antes estaban en `planned`, que prometía que llegarían. Sus documentos de plataforma se retiran (`_retirado-breadcrumb.android.md` y `_retirado-breadcrumb.ios.md`, que el site no lee); su texto sobre la tableta sigue ahí por si un día cambia.
- 14/11/2026 · **Cada nivel es un Link del DSDD.** Producción tenía su propio `.BreadcrumLink` con tres estados y su `.BreadcrumbSeparator`. Con el Link, los niveles se subrayan, responden y se enfocan igual que cualquier enlace del sistema, y el Breadcrumb solo añade la página actual, los separadores y su orden. Es como lo hacen Chakra (`Breadcrumb.Link`), React Aria (`Breadcrumbs` con `Link`) y GOV.UK.
- 14/11/2026 · **La lista de niveles no tiene propiedad en el contrato.** La norma no admite listas en `data`, y los niveles son una lista de textos con destino. Se declaran como una parte `slot` de la anatomía (`links`) llena de Links, como las opciones del CheckboxGroup. Es un hueco de la norma: va al informe como decisión del equipo.
- 14/11/2026 · **La página actual es texto, con `aria-current="page"`, y no lleva subrayado ni color de enlace.** En producción ya era texto, en el color del texto y en 400. Un enlace a la página en la que se está no lleva a ningún sitio.
- 14/11/2026 · **Separador chevron-right, de la librería, en `icon.default`.** Producción usaba el azul de los enlaces. Al ser decorativo no necesita contraste, pero en azul competía con los enlaces y se leía como uno más.
- ~~14/11/2026 · **Icono home en el primer nivel, con su texto.** Producción tenía `Show Home` encendido por defecto, y en su versión «Back page» el icono iba solo, sin texto: un icono solo pide un nombre accesible y no se entiende igual. Se queda el icono como `startIcon` del Link de «Inicio», decorativo.~~ Sustituida el 17/11/2026 por la decisión **El primer nivel es «Inicio», con texto y sin icono**, más abajo; el 08/12/2026 el icono salió también del contrato.
- 14/11/2026 · **En pantallas estrechas, un solo Link a la página madre.** Es el patrón de GOV.UK (`collapseOnMobile`) y el recomendado para móvil: la fila entera no cabe y partirla en tres líneas empuja el título. Lo decide el ancho, no una propiedad: va en la implementación de web.
- 14/11/2026 · **Sin elipsis.** Spectrum y Chakra pliegan los niveles del medio en un menú. Producción dibuja hasta siete niveles (seis enlaces y la página actual): en escritorio, si no caben en la fila, pasan a la línea siguiente, y en pantallas estrechas se reducen a uno. Si un caso real pide plegarlos, se añadirá.
- 14/11/2026 · **Tamaños `sm`, `md` y `lg`, los del Link.** Producción anunciaba «variantes de tamaño» en su v2.0.0 y solo dibujaba una, la de 16. Por defecto `md`, como el Link.
- 14/11/2026 · **Android e iOS, en `planned`.** No hay migas en las apps de producción, ni en Material ni en las Human Interface Guidelines: en un teléfono la jerarquía se recorre con volver, en la barra superior. Si una app de tableta las necesita, sus documentos ya dicen cómo se construirían.
- 14/11/2026 · **Las variantes de la v1.0.0 de producción (`default`, `two-levels`, `four-levels`, `with-analytics` y `with-custom-styling`) no pasan.** Las tres primeras son cantidades de niveles, que da la página; la analítica es de quien usa el componente; y un estilo propio está prohibido por la norma: los colores salen de los tokens.
- 14/11/2026 · **Categoría `navigation`,** como Breadcrumbs en Spectrum.
- 17/11/2026 · **El primer nivel es «Inicio», con texto y sin icono.** El texto ya dice adónde lleva; un icono solo necesitaría su propio nombre accesible y no añade nada.
- 08/12/2026 · **Sin icono de inicio en el componente** (contrato 0.4.0, CDS-T112). La decisión del 17/11/2026 lo quitó del primer nivel, pero el contrato seguía con la parte `leading-icon` y `config.showHomeIcon`, encendida por defecto: la guía se contradecía y el site pintaba el icono. Salen las dos. Con `default: false` se quedaría una propiedad que nunca debe encenderse, y no se marcan como obsoletas porque nada las necesita: el SectionHeader, el único que compone el Breadcrumb, la apagaba, y en Figma las migas de los patterns ya iban sin icono (lo que nadie usa no se marca, se borra: `fuente/paginas/empezar/estados-y-versiones.md:26`). GOV.UK y Carbon tampoco llevan icono en sus migas. En pantallas estrechas sigue el chevron-left del Link a la página madre, que no es este icono.
