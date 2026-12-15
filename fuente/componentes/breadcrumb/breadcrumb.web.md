---
# IMPLEMENTADO (15/12/2026). Lo propio de web; el contrato común está en breadcrumb.contrato.json y la guía en breadcrumb.guia.md.
component: breadcrumb
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.5.0
    updated: 15/12/2026
    base: DsBreadcrumb de @coppel/dsdd/componentes, sobre el Breadcrumb de Chakra UI v3 (Root, List, Item y Separator) con una receta propia del DS y DsLink en cada nivel
---

# Breadcrumb · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsBreadcrumb` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en el `<nav>` |
| `links` (parte de la anatomía) | `items`, una lista de `{ label, href }` de la portada a la página madre: el componente pinta cada nivel con `DsLink` |
| `data.currentLabel` | `currentLabel`: un `<span aria-current="page">`, sin enlace |
| `config.size` | `size` (receta del DS), que el componente pasa a cada `DsLink` |
| `accessibility.label` | `aria-label` del `<nav>`, «Ruta de navegación» por defecto |

**Por qué los niveles llegan como lista y no como hijos.** Con `items`, el componente pinta él mismo cada nivel con `DsLink` y del mismo
`size` (regla 31 de /dsdd): no se puede colar un nivel que no sea un Link ni uno de otro tamaño. Y la versión estrecha necesita saber
cuál es la página madre para pintar solo ese enlace. Para navegar con un enrutador, `onLinkPress(href, evento)`.

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| Datos estructurados | JSON-LD `BreadcrumbList` | — | Para que los buscadores enseñen la ruta en sus resultados. Lo pone la página, con los mismos niveles. |
| Reducción en pantallas estrechas | El punto de corte `sm` del sistema, leído con `matchMedia` | Por debajo del punto de corte `sm` de la rejilla | Solo el Link a la página madre, con chevron-left. En las apps no hay migas. |
| `onLinkPress` | `(href, evento) => void` | — | Al pulsar un nivel, con su destino: `evento.preventDefault()` y navega el enrutador (Next.js, React Router). |

## Área táctil y texto

- Cada nivel es un Link: su área de pulsación, 24 × 24 px como mínimo, la de WCAG 2.5.8 (ver el Link).
- Dos niveles de la misma fila quedan separados por el separador y `breadcrumb.gap`, así que sus áreas no se pisan.
- El texto crece si aumenta el tamaño de letra del navegador; si la fila no cabe, los niveles pasan a la línea siguiente sin partir un nivel en dos.

## Reglas de la plataforma

- Marcado: `<nav aria-label>` con una `<ol>`; cada nivel en un `<li>` y cada separador en un `<li aria-hidden="true">` (o pintado con CSS), para que la lista cuente solo los niveles.
- La página actual es un `<span aria-current="page">`, no un `<a>`. No es `Breadcrumb.CurrentLink` de Chakra, que lleva `role="link"`.
- Sin niveles superiores o sin `currentLabel`, el componente avisa en la consola y pinta lo que tiene: la lista sin la página actual, o solo la página actual. En la portada no se usa (guía).
- Los colores y las medidas salen de los tokens `breadcrumb.*`, y los de los niveles, de `link.*`; nunca un color suelto.
- En pantallas estrechas no se oculta la lista con CSS y se deja el enlace: se pinta solo el Link a la página madre, para que el lector de pantalla no lea niveles que no se ven. Lo decide el punto de corte `sm` del sistema, leído con `matchMedia` al pintar (`useSyncExternalStore`), sin una primera pintura estrecha en escritorio. En el servidor sale la versión estrecha, la del móvil.

## Accesibilidad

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

## Código

### Uso

```
import { DsBreadcrumb } from '@coppel/dsdd/componentes'

<DsBreadcrumb
  data-testid="plp-breadcrumb"
  size="md"
  items={[{ label: 'Inicio', href: '/' }, { label: 'Hombres', href: '/hombres' }]}
  currentLabel="Tenis"
/>
```

### Con un enrutador

```
<DsBreadcrumb
  items={niveles}
  currentLabel="Tenis"
  onLinkPress={(href, e) => { e.preventDefault(); router.push(href) }}
/>
```

### Pantalla estrecha

```
// Por debajo del punto de corte sm, el mismo DsBreadcrumb pinta solo el DsLink a la página madre, con chevron-left: no hace falta
// nada más
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el Breadcrumb de producción como inventario de casos: cada nivel es un Link del DSDD y la página actual, texto |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 08/12/2026 | Beta | Sin icono de inicio: el primer nivel es «Inicio», solo con texto (guía, decisión del 08/12/2026) |
| 0.5.0 | 15/12/2026 | Beta | El componente React del paquete, `DsBreadcrumb` de `@coppel/dsdd/componentes` (CDS-T116 F5): los niveles como lista (`items`), cada uno un `DsLink`, y la página actual sin `role="link"` |
