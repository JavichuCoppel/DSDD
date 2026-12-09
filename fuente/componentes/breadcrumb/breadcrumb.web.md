---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en breadcrumb.contrato.json y la guía en breadcrumb.guia.md.
component: breadcrumb
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Breadcrumb de Chakra UI v3 (Root, List, Item, Link, CurrentLink y Separator), con el Link del DS en cada nivel
---

# Breadcrumb · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Breadcrumb.Root` |
| `data.currentLabel` | Hijo de `Breadcrumb.CurrentLink` |
| `config.size` | `size` de `Breadcrumb.Root` (receta del DS), que pasa el mismo `size` a cada Link |
| `accessibility.label` | `aria-label` de `Breadcrumb.Root` |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| Datos estructurados | JSON-LD `BreadcrumbList` | — | Para que los buscadores enseñen la ruta en sus resultados. Lo pone la página, con los mismos niveles. |
| Reducción en pantallas estrechas | Media query | Por debajo del punto de corte `sm` de la rejilla | Solo el Link a la página madre, con chevron-left. En las apps no hay migas. |

## Área táctil y texto

- Cada nivel es un Link: su área de pulsación, 24 × 24 px como mínimo, la de WCAG 2.5.8 (ver el Link).
- Dos niveles de la misma fila quedan separados por el separador y `breadcrumb.gap`, así que sus áreas no se pisan.
- El texto crece si aumenta el tamaño de letra del navegador; si la fila no cabe, los niveles pasan a la línea siguiente sin partir un nivel en dos.

## Reglas de la plataforma

- Marcado: `<nav aria-label>` con una `<ol>`; cada nivel en un `<li>` y cada separador en un `<li aria-hidden="true">` (o pintado con CSS), para que la lista cuente solo los niveles.
- La página actual es un `<span aria-current="page">`, no un `<a>`.
- Los colores y las medidas salen de los tokens `breadcrumb.*`, y los de los niveles, de `link.*`; nunca un color suelto.
- En pantallas estrechas no se oculta la lista con CSS y se deja el enlace: se pinta solo el Link a la página madre, para que el lector de pantalla no lea niveles que no se ven.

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

> **Ejemplos de referencia, sin compilar.** La receta lee los tokens `breadcrumb.*` y `link.*` del tema del DS.

### Uso

```
import { Breadcrumb } from '@chakra-ui/react'
// Icono chevron-right de la biblioteca del DSDD. Cómo llega al código: PENDIENTE
import { IconChevronRight } from './iconos'

<Breadcrumb.Root aria-label="Ruta de navegación" size="md" data-testid="plp-breadcrumb">
  <Breadcrumb.List>
    <Breadcrumb.Item>
      <Breadcrumb.Link href="/">Inicio</Breadcrumb.Link>
    </Breadcrumb.Item>
    <Breadcrumb.Separator><IconChevronRight /></Breadcrumb.Separator>
    <Breadcrumb.Item>
      <Breadcrumb.Link href="/hombres">Hombres</Breadcrumb.Link>
    </Breadcrumb.Item>
    <Breadcrumb.Separator><IconChevronRight /></Breadcrumb.Separator>
    <Breadcrumb.Item>
      <Breadcrumb.CurrentLink>Tenis</Breadcrumb.CurrentLink>
    </Breadcrumb.Item>
  </Breadcrumb.List>
</Breadcrumb.Root>
```

### Pantalla estrecha

```
// Por debajo del punto de corte sm: solo el Link a la página madre
<Link href="/hombres" size="md"><IconChevronLeft aria-hidden /> Hombres</Link>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el Breadcrumb de producción como inventario de casos: cada nivel es un Link del DSDD y la página actual, texto |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 08/12/2026 | Beta | Sin icono de inicio: el primer nivel es «Inicio», solo con texto (guía, decisión del 08/12/2026) |
