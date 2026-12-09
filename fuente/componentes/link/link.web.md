---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en link.contrato.json y la guía en link.guia.md.
component: link
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Link de Chakra UI v3, con una receta propia del DS
---

# Link · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` |
| `data.href` | `href` (con un enrutador, `asChild` sobre su enlace) |
| `data.startIcon` · `data.endIcon` | Hijos del enlace, antes y después del texto |
| `data.label` | `children` |
| `config.size` | `size` (receta del DS) |
| `state.disabled` | `aria-disabled="true"`, sin `href` y con `pointer-events: none` (por confirmar en la receta) |
| `accessibility.label` | `aria-label` |
| `events.onPress` | `onClick`, que recibe el evento; el destino es `href` |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `target` | `'_self' \| '_blank'` | `'_self'` | Abrir en otra pestaña. Si se usa, el texto lo dice y va con `rel="noopener"`. |
| `download` | `boolean \| string` | — | Descarga el archivo en vez de abrirlo. El icono `download` y el texto lo anuncian. |
| `asChild` | `boolean` | `false` | Aplica la receta al enlace de un enrutador (Next.js, React Router) en vez de pintar un `<a>`. |

## Área táctil y texto

- Su área de pulsación, 24 × 24 px como mínimo, el de WCAG 2.5.8.
- El `sm` y el `md` se ven más bajos que ese mínimo: la receta añade relleno vertical invisible (o un `::after` del alto del mínimo) sin mover el texto.
- Si el enlace va en una línea con otros, se separan para que sus áreas no se pisen; si eso no es posible, cumplen la excepción de espaciado de WCAG 2.5.8.
- El texto crece si aumenta el tamaño de letra del navegador; si no cabe, pasa a la línea siguiente.

## Reglas de la plataforma

- Es siempre un `<a>` con `href`: así funcionan abrir en otra pestaña, copiar el enlace y el menú contextual. Una acción que no navega es un `<button>` (el Button del DSDD).
- Los colores salen de la receta del DS, que lee los tokens `link.*`; nunca un color suelto en el componente.
- El subrayado es `text-decoration: underline`, con `text-decoration-thickness` de `link.underline.width` y `text-underline-offset` de `link.underline.offset`. Toma el color del texto (`currentColor`).
- El foco visible es un contorno `:focus-visible` de `link.focus-ring-width`, separado `link.focus-ring-offset`, en el color `link.focus-ring` y con las esquinas de `link.radius`.
- El cambio de color usa `link.transition-duration` y `link.transition-easing`; con `prefers-reduced-motion`, sin transición.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `link`, el nativo de `<a href>`.

**Interacción con teclado**

- Tab llega al enlace; Shift+Tab, al anterior.
- Enter lo activa. Espacio no: es la tecla de un botón.

**Lector de pantalla**

- Se anuncia «enlace» y su texto, o `aria-label` si lo hay.
- Los iconos van con `aria-hidden="true"`.
- Una pestaña nueva o una descarga se dicen en el texto: un icono solo no lo anuncia.
- Deshabilitado: `aria-disabled="true"` lo anuncia como no disponible y lo deja en el orden de lectura.

**Atributos ARIA**

- `aria-label` (si el texto no basta fuera de contexto).
- `aria-disabled` (deshabilitado).
- `aria-current="page"` solo si el enlace lleva a la página en la que se está, como en un menú.

## Código

> **Ejemplos de referencia, sin compilar.** La receta lee los tokens `link.*` del tema del DS.

### Uso

```
import { Link } from '@chakra-ui/react'
// Iconos chevron-right, chevron-left y download de la biblioteca del DSDD. Cómo llegan al código: PENDIENTE
import { IconChevronRight, IconChevronLeft, IconDownload } from './iconos'

<Link href="/marcas" data-testid="home-brands-see-all">
  Descubre todas las marcas <IconChevronRight aria-hidden />
</Link>

<Link href="/hombres" size="sm"><IconChevronLeft aria-hidden /> Volver a Hombres</Link>

<Link href="/terminos.pdf" download>Términos y condiciones (PDF) <IconDownload aria-hidden /></Link>
```

### Con un enrutador

```
import NextLink from 'next/link'

<Link asChild><NextLink href="/credito">Solicita tu crédito aquí</NextLink></Link>
```

### Receta

```
// theme.ts — receta del Link: los valores salen de los tokens link.*
link: defineRecipe({
  base: {
    color: 'link.text.default', fontWeight: 'link.font-weight', lineHeight: 'link.line-height',
    textDecoration: 'underline', textDecorationThickness: 'link.underline.width',
    textUnderlineOffset: 'link.underline.offset', gap: 'link.gap', borderRadius: 'link.radius',
    _hover: { color: 'link.text.hover' }, _active: { color: 'link.text.active' },
    _disabled: { color: 'link.text.disabled', pointerEvents: 'none' },
    _focusVisible: { outlineWidth: 'link.focus-ring-width', outlineOffset: 'link.focus-ring-offset', outlineColor: 'link.focus-ring' },
  },
  variants: { size: { sm: { fontSize: 'link.size.sm.font-size' }, md: { fontSize: 'link.size.md.font-size' }, lg: { fontSize: 'link.size.lg.font-size' } } },
  defaultVariants: { size: 'md' },
})
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el TextLink de producción como inventario de casos: siempre subrayado, sin variantes y con `data.href` |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
