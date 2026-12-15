# Breadcrumb · Web

**Versión del contrato:** 0.4.0 · **Categoría:** navigation · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Enseña dónde está la página dentro de la jerarquía del sitio y lleva a cualquiera de sus niveles superiores.

> **Borrador (14/11/2026).** Propuesta de /dsdd, hecha con los semánticos actuales y el Figma de producción como inventario de casos. Usa el Link, que se propone a la vez y tiene que publicarse antes. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Breadcrumb dice a quien llega a una página dónde está dentro del sitio y le deja subir a cualquier nivel superior con un toque: «Inicio › Hombres › Tenis». Cada nivel superior es un Link del DSDD; la página actual va al final, como texto. Lo que enseña es la jerarquía del sitio, no el camino que ha seguido la persona: es igual entre en la página desde el buscador, desde una campaña o navegando por las categorías.

Su vecino más parecido es el Link con chevron-left («‹ Volver a Hombres»), que lleva a un solo sitio. El Breadcrumb lo usa así en pantallas estrechas. No sustituye a la navegación principal, a las pestañas ni al botón de volver.

```ejemplo
three-levels: Tenis
```

Esta spec se genera desde `componentes/breadcrumb/breadcrumb.contrato.json`, `componentes/breadcrumb/breadcrumb.guia.md`, `componentes/breadcrumb/breadcrumb.web.md`, `tokens/componentes/breadcrumb.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

Páginas de Coppel.com que están a dos niveles o más de la portada. El caso real de producción es la página de resultados de una búsqueda: «Inicio › Hombres › Encontramos 8014 productos para tu búsqueda de tenis», debajo de la cabecera y encima del número de resultados. También las de departamento, categoría y producto del catálogo. Va una vez por página, encima de su título y alineado con él.

### Cuándo usarlo

```ejemplo
three-levels: Tenis
narrow: Tenis
```

- En páginas que están a dos niveles o más de la portada, como una categoría o un producto, encima del título.
- Los niveles superiores en orden, de la portada a la página madre, y la página actual al final, sin enlace.
- Cada nivel con el mismo nombre que el título de la página a la que lleva.
- En pantallas estrechas, solo el enlace a la página madre, con chevron-left.

### Cuándo no usarlo

- Como historial de lo que se ha visitado: enseña la jerarquía del sitio, no el camino recorrido.
- En la portada o en una página de primer nivel: no hay nada encima.
- En lugar de la navegación principal, de las pestañas o del botón de volver.
- Con la página actual como enlace.
- En las apps de teléfono: la jerarquía se recorre con volver, en la barra superior.

## Anatomía

```ejemplo
three-levels: Tenis
```

1. **Contenedor** (`container`): la región de navegación, con el nombre accesible de `accessibility.label`. Los niveles van en una fila, separados `breadcrumb.gap`, que pasa a la línea siguiente si no cabe.
2. **Enlaces** (`links`): los niveles superiores, de la portada a la página madre. Cada uno es un Link del DSDD, con sus tokens `link.*` y del mismo `config.size`.
3. **Separador** (`separator`): chevron-right entre dos niveles, de `breadcrumb.size.<tamaño>.separator-size` y en `breadcrumb.separator.icon.default`. Decorativo.
4. **Página actual** (`current-page`): `data.currentLabel`, en `breadcrumb.current.text.default`, `breadcrumb.font-weight` y `breadcrumb.size.<tamaño>.font-size`. Sin subrayado ni color de enlace.

**Otros tokens del componente.** Tipografía: `breadcrumb.font-family`, `breadcrumb.line-height`. Qué pinta cada uno lo dice su descripción en `breadcrumb.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | La región de navegación, con su nombre accesible. Los niveles van en una fila, que pasa a la línea siguiente si no cabe. |
| `links` | slot | Siempre | Sí | Los niveles superiores, de la raíz a la página madre, en orden. Cada uno es un Link del DSDD, del mismo config.size. |
| `separator` | icon | Siempre | No | chevron-right entre dos niveles. Es decorativo: no se anuncia. |
| `current-page` | text | Siempre | No | El nombre de la página en la que se está, al final. Es texto, no un enlace, y se anuncia como la página actual. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, plp-breadcrumb).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `currentLabel` | string | — | — | Sí | `current-page` | — | Nombre de la página actual: el mismo que su título. |

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `container` | `breadcrumb.size.*` · `link.size.*` | Tamaño del texto y de los separadores. Cada Link de enlaces lleva el mismo config.size. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `links` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `navigation` · teclado: `activate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | `Ruta de navegación` | No | `container` | — | Nombre accesible de la región de navegación. La distingue de las demás regiones de navegación de la página. |

### events · qué avisa

Sin propiedades en esta parte.

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

Ninguna.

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

En pantallas estrechas, las migas enteras se sustituyen por un solo Link a la página madre, con chevron-left. Los ejemplos de arriba lo enseñan como `narrow`: es una situación de la vista previa, no una propiedad del contrato, porque la decide el ancho de la pantalla.

## Estados

| Estado | Qué pasa |
|---|---|
| Reposo | Los Links en su color de enlace, subrayados; la página actual en el color del texto. |
| Cursor encima, pulsado y foco de teclado | Los de cada Link, nivel a nivel (`hover`, `press` y `keyboard-focus` de `links`). La página actual y los separadores no responden. |

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `breadcrumb.current.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Texto de la página actual. |
| `breadcrumb.separator.icon.default` | color | `icon.default` | #081754 | #E3E3E3 | Color del separador. |
| `breadcrumb.size.sm.font-size` | dimension | `font-size.body.sm` | 12px | 12px | Tamaño del texto de la página actual. |
| `breadcrumb.size.sm.separator-size` | dimension | `size.icon.xs` | 14px | 14px | Tamaño del separador. |
| `breadcrumb.size.md.font-size` | dimension | `font-size.body.md` | 14px | 14px | Tamaño del texto de la página actual. |
| `breadcrumb.size.md.separator-size` | dimension | `size.icon.sm` | 16px | 16px | Tamaño del separador. |
| `breadcrumb.size.lg.font-size` | dimension | `font-size.body.lg` | 16px | 16px | Tamaño del texto de la página actual. |
| `breadcrumb.size.lg.separator-size` | dimension | `size.icon.md` | 20px | 20px | Tamaño del separador. |
| `breadcrumb.gap` | dimension | `spacing.4` | 4px | 4px | Separación entre un nivel y su separador, y entre filas si los niveles pasan a otra línea. |
| `breadcrumb.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Familia del texto de la página actual. |
| `breadcrumb.font-weight` | fontWeight | `font-weight.body` | 400 | 400 | Peso de la página actual: 400, frente al 600 de los Links. |
| `breadcrumb.line-height` | number | `line-height.body` | 1.5 | 1.5 | Interlineado de la página actual, igual que el de los Links. |

## Contenido

Guía de voz: contenido/escritura.

## Accesibilidad

- Es una región `navigation` (`<nav>` en web) con nombre propio, `accessibility.label`: así se distingue de la navegación principal.
- Los niveles van en una lista ordenada: el lector de pantalla dice cuántos hay.
- La página actual lleva `aria-current="page"` y no es un enlace: se anuncia como «página actual», y no se puede pulsar algo que lleva a donde ya se está.
- Los separadores son decorativos: no se anuncian. El primer nivel es «Inicio», con texto y sin icono, y se anuncia como los demás.
- Cada Link se distingue del texto por su subrayado, no solo por el color, y la página actual va además en 400 frente al 600 de los Links.
- Contraste, medido sobre `surface.raised` y `surface.background.subtle`: la página actual y los separadores, 16,65:1 y 12,98:1 en Coppel Light, y 10,58:1 y 13,56:1 en Coppel Dark. Los Links, los de su guía.
- El área que se pulsa es la de cada Link. Dos niveles en la misma fila quedan separados por el separador y `breadcrumb.gap`; el valor del área está en cada implementación de plataforma.
- Comprobado: el contraste con la fórmula de WCAG 2.2 sobre los semánticos de Coppel Light y Coppel Dark, y `validar.mjs`. No comprobado: el anuncio con NVDA, JAWS y VoiceOver en Safari, que tiene que hacer el equipo de desarrollo con el código real.

### En Web

- **Nivel WCAG:** AA · **Rol:** `navigation`, el nativo de `<nav>`, con `aria-label`.

**Interacción con teclado**

- Tab recorre los niveles, de la portada a la página madre; la página actual y los separadores no reciben el foco.
- Enter activa el nivel enfocado.

**Lector de pantalla**

- Se anuncia «navegación, Ruta de navegación» y una lista con tantos elementos como niveles.
- La página actual se anuncia como «página actual».
- Los separadores no se anuncian.

**Atributos ARIA**

- `aria-label` en el `<nav>`.
- `aria-current="page"` en la página actual.
- `aria-hidden="true"` en los separadores.

## Reglas: siempre y nunca

### Siempre

- En páginas que están a dos niveles o más de la portada, como una categoría o un producto, encima del título.
- Los niveles superiores en orden, de la portada a la página madre, y la página actual al final, sin enlace.
- Cada nivel con el mismo nombre que el título de la página a la que lleva.
- En pantallas estrechas, solo el enlace a la página madre, con chevron-left.

### Nunca

- Como historial de lo que se ha visitado: enseña la jerarquía del sitio, no el camino recorrido.
- En la portada o en una página de primer nivel: no hay nada encima.
- En lugar de la navegación principal, de las pestañas o del botón de volver.
- Con la página actual como enlace.
- En las apps de teléfono: la jerarquía se recorre con volver, en la barra superior.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.5.0 | 15/12/2026 | DsBreadcrumb de @coppel/dsdd/componentes, sobre el Breadcrumb de Chakra UI v3 (Root, List, Item y Separator) con una receta propia del DS y DsLink en cada nivel |

#### Cómo se llama cada parte del contrato

| Contrato | `DsBreadcrumb` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en el `<nav>` |
| `links` (parte de la anatomía) | `items`, una lista de `{ label, href }` de la portada a la página madre: el componente pinta cada nivel con `DsLink` |
| `data.currentLabel` | `currentLabel`: un `<span aria-current="page">`, sin enlace |
| `config.size` | `size` (receta del DS), que el componente pasa a cada `DsLink` |
| `accessibility.label` | `aria-label` del `<nav>`, «Ruta de navegación» por defecto |

**Por qué los niveles llegan como lista y no como hijos.** Con `items`, el componente pinta él mismo cada nivel con `DsLink` y del mismo `size` (regla 31 de /dsdd): no se puede colar un nivel que no sea un Link ni uno de otro tamaño. Y la versión estrecha necesita saber cuál es la página madre para pintar solo ese enlace. Para navegar con un enrutador, `onLinkPress(href, evento)`.

#### Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| Datos estructurados | JSON-LD `BreadcrumbList` | — | Para que los buscadores enseñen la ruta en sus resultados. Lo pone la página, con los mismos niveles. |
| Reducción en pantallas estrechas | El punto de corte `sm` del sistema, leído con `matchMedia` | Por debajo del punto de corte `sm` de la rejilla | Solo el Link a la página madre, con chevron-left. En las apps no hay migas. |
| `onLinkPress` | `(href, evento) => void` | — | Al pulsar un nivel, con su destino: `evento.preventDefault()` y navega el enrutador (Next.js, React Router). |

#### Área táctil y texto

- Cada nivel es un Link: su área de pulsación, 24 × 24 px como mínimo, la de WCAG 2.5.8 (ver el Link).
- Dos niveles de la misma fila quedan separados por el separador y `breadcrumb.gap`, así que sus áreas no se pisan.
- El texto crece si aumenta el tamaño de letra del navegador; si la fila no cabe, los niveles pasan a la línea siguiente sin partir un nivel en dos.

#### Reglas de la plataforma

- Marcado: `<nav aria-label>` con una `<ol>`; cada nivel en un `<li>` y cada separador en un `<li aria-hidden="true">` (o pintado con CSS), para que la lista cuente solo los niveles.
- La página actual es un `<span aria-current="page">`, no un `<a>`. No es `Breadcrumb.CurrentLink` de Chakra, que lleva `role="link"`.
- Sin niveles superiores o sin `currentLabel`, el componente avisa en la consola y pinta lo que tiene: la lista sin la página actual, o solo la página actual. En la portada no se usa (guía).
- Los colores y las medidas salen de los tokens `breadcrumb.*`, y los de los niveles, de `link.*`; nunca un color suelto.
- En pantallas estrechas no se oculta la lista con CSS y se deja el enlace: se pinta solo el Link a la página madre, para que el lector de pantalla no lea niveles que no se ven. Lo decide el punto de corte `sm` del sistema, leído con `matchMedia` al pintar (`useSyncExternalStore`), sin una primera pintura estrecha en escritorio. En el servidor sale la versión estrecha, la del móvil.

## Ejemplos de uso

#### Uso

```
import { DsBreadcrumb } from '@coppel/dsdd/componentes'

<DsBreadcrumb
  data-testid="plp-breadcrumb"
  size="md"
  items={[{ label: 'Inicio', href: '/' }, { label: 'Hombres', href: '/hombres' }]}
  currentLabel="Tenis"
/>
```

#### Con un enrutador

```
<DsBreadcrumb
  items={niveles}
  currentLabel="Tenis"
  onLinkPress={(href, e) => { e.preventDefault(); router.push(href) }}
/>
```

#### Pantalla estrecha

```
// Por debajo del punto de corte sm, el mismo DsBreadcrumb pinta solo el DsLink a la página madre, con chevron-left: no hace falta
// nada más
```

## Traducción a Figma

Component set `Breadcrumb`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `currentLabel` | texto | — | `data.currentLabel` |

**No se deduce del contrato** (lo dice el máster):

- la ranura `links`: propiedad de slot `links` o hueco fijo del máster

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `breadcrumb`: 12 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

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

## Preguntas abiertas

- ¿Qué páginas de Coppel.com llevan migas: solo el catálogo (departamento, categoría, producto) o también Mi cuenta, el crédito y la ayuda?

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el Breadcrumb de producción como inventario de casos: cada nivel es un Link del DSDD y la página actual, texto |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 08/12/2026 | Beta | Sin icono de inicio: el primer nivel es «Inicio», solo con texto (guía, decisión del 08/12/2026) |
| 0.5.0 | 15/12/2026 | Beta | El componente React del paquete, `DsBreadcrumb` de `@coppel/dsdd/componentes` (CDS-T116 F5): los niveles como lista (`items`), cada uno un `DsLink`, y la página actual sin `role="link"` |

## Contrato completo · JSON

Contenido íntegro de `componentes/breadcrumb/breadcrumb.contrato.json`, con SHA-1 `397ee344b61295a32c949fee2039fd1212d64d04`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.2.0",
  "id": "breadcrumb",
  "name": "Breadcrumb",
  "version": "0.4.0",
  "category": "navigation",
  "description": "Enseña dónde está la página dentro de la jerarquía del sitio y lleva a cualquiera de sus niveles superiores.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "not-applicable",
    "ios": "not-applicable"
  },
  "notApplicable": {
    "android": "En un teléfono la jerarquía se recorre con volver, en la barra superior, y las apps de Coppel solo se usan en teléfono.",
    "ios": "En un teléfono la jerarquía se recorre con volver, en la barra superior, y las apps de Coppel solo se usan en teléfono."
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "description": "La región de navegación, con su nombre accesible. Los niveles van en una fila, que pasa a la línea siguiente si no cabe."
    },
    {
      "name": "links",
      "kind": "slot",
      "required": true,
      "interactive": true,
      "description": "Los niveles superiores, de la raíz a la página madre, en orden. Cada uno es un Link del DSDD, del mismo config.size."
    },
    {
      "name": "separator",
      "kind": "icon",
      "required": true,
      "description": "chevron-right entre dos niveles. Es decorativo: no se anuncia."
    },
    {
      "name": "current-page",
      "kind": "text",
      "required": true,
      "description": "El nombre de la página en la que se está, al final. Es texto, no un enlace, y se anuncia como la página actual."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, plp-breadcrumb)."
  },
  "data": [
    {
      "name": "currentLabel",
      "type": "string",
      "required": true,
      "description": "Nombre de la página actual: el mismo que su título.",
      "part": "current-page"
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "size",
      "type": "enum",
      "values": [
        "sm",
        "md",
        "lg"
      ],
      "default": "md",
      "description": "Tamaño del texto y de los separadores. Cada Link de enlaces lleva el mismo config.size.",
      "tokens": [
        "breadcrumb.size.*",
        "link.size.*"
      ],
      "part": "container"
    }
  ],
  "state": [],
  "interactions": {
    "links": [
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
        "default": "Ruta de navegación",
        "description": "Nombre accesible de la región de navegación. La distingue de las demás regiones de navegación de la página.",
        "part": "container"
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
      "En páginas que están a dos niveles o más de la portada, como una categoría o un producto, encima del título.",
      "Los niveles superiores en orden, de la portada a la página madre, y la página actual al final, sin enlace.",
      "Cada nivel con el mismo nombre que el título de la página a la que lleva.",
      "En pantallas estrechas, solo el enlace a la página madre, con chevron-left."
    ],
    "never": [
      "Como historial de lo que se ha visitado: enseña la jerarquía del sitio, no el camino recorrido.",
      "En la portada o en una página de primer nivel: no hay nada encima.",
      "En lugar de la navegación principal, de las pestañas o del botón de volver.",
      "Con la página actual como enlace.",
      "En las apps de teléfono: la jerarquía se recorre con volver, en la barra superior."
    ]
  },
  "openQuestions": [
    "¿Qué páginas de Coppel.com llevan migas: solo el catálogo (departamento, categoría, producto) o también Mi cuenta, el crédito y la ayuda?"
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/breadcrumb/breadcrumb.contrato.json` | `397ee344b61295a32c949fee2039fd1212d64d04` |
| `componentes/breadcrumb/breadcrumb.guia.md` | `c9e0bad096533247276caf0dff3a0268e0fb09bd` |
| `componentes/breadcrumb/breadcrumb.web.md` | `45e0fdae2fb8a9a06f292c8d31f5bffa9bd78849` |
| `tokens/componentes/breadcrumb.tokens.json` | `88ace589e54337d8dd803084a2fd66fe247411d6` |
