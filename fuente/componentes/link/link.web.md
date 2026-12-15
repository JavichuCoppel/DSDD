---
# IMPLEMENTADO (15/12/2026). Lo propio de web; el contrato común está en link.contrato.json y la guía en link.guia.md.
component: link
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.0
    updated: 15/12/2026
    base: DsLink de @coppel/dsdd/componentes, sobre el Link de Chakra UI v3 con una receta propia del DS
---

# Link · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsLink` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` |
| `data.href` | `href` (con un enrutador, `asChild` y el `href` en su enlace) |
| `data.startIcon` · `data.endIcon` | `startIcon` · `endIcon`: el icono como elemento, antes y después del texto, oculto al lector |
| `data.label` | `children` |
| `config.size` | `size` (receta del DS) |
| `state.disabled` | `disabled`: el componente quita el `href` y pone `role="link"` y `aria-disabled="true"`. Sin `pointer-events: none`: el cursor dice que no está disponible, y la guarda del clic está en el componente, que no emite `onPress` ni `onClick` |
| `accessibility.label` | `aria-label` |
| `events.onPress` | `onPress(href, evento)`: recibe el destino y el evento del clic. Con `evento.preventDefault()`, la navegación la hace quien lo usa. `onClick` sigue siendo el clic nativo |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `target` | `'_self' \| '_blank'` | `'_self'` | Abrir en otra pestaña. Si se usa, el texto lo dice; el componente añade `rel="noopener noreferrer"`. |
| `download` | `boolean \| string` | — | Descarga el archivo en vez de abrirlo. El icono `download` y el texto lo anuncian. |
| `asChild` | `boolean` | `false` | Aplica la receta al enlace de un enrutador (Next.js, React Router) en vez de pintar un `<a>`. |

## Área táctil y texto

- Su área de pulsación, 24 × 24 px como mínimo, el de WCAG 2.5.8.
- El `sm` y el `md` se ven más bajos que ese mínimo: la receta añade un `::after` invisible, centrado y de al menos `spacing.24` de alto y de ancho, sin mover el texto. No hay token de área de pulsación: `spacing.24` es el primitivo de ese valor.
- Si el enlace va en una línea con otros, se separan para que sus áreas no se pisen; si eso no es posible, cumplen la excepción de espaciado de WCAG 2.5.8.
- El texto crece si aumenta el tamaño de letra del navegador; si no cabe, pasa a la línea siguiente.

## Reglas de la plataforma

- Es siempre un `<a>` con `href`: así funcionan abrir en otra pestaña, copiar el enlace y el menú contextual. Una acción que no navega es un `<button>` (el Button del DSDD). Deshabilitado es la única excepción: un `<a>` sin `href`, con `role="link"`.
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
- Deshabilitado: `role="link"` y `aria-disabled="true"` lo anuncian como enlace no disponible y lo dejan en el orden de lectura. Sin `href` no entra en el orden de tabulación: Tab lo salta.

**Atributos ARIA**

- `aria-label` (si el texto no basta fuera de contexto).
- `aria-disabled` (deshabilitado).
- `aria-current="page"` solo si el enlace lleva a la página en la que se está, como en un menú.

## Código

### Uso

```
import { DsLink } from '@coppel/dsdd/componentes'
// Iconos chevron-right, chevron-left y download de la biblioteca del DSDD. Cómo llegan al código: PENDIENTE (CDS-T16)
import { IconChevronRight, IconChevronLeft, IconDownload } from './iconos'

<DsLink href="/marcas" endIcon={<IconChevronRight />} data-testid="home-brands-see-all">Descubre todas las marcas</DsLink>

<DsLink href="/hombres" size="sm" startIcon={<IconChevronLeft />}>Volver a Hombres</DsLink>

<DsLink href="/terminos.pdf" download endIcon={<IconDownload />}>Términos y condiciones (PDF, 240 KB)</DsLink>

<DsLink href="/credito" disabled>Solicita tu crédito aquí</DsLink>
```

### Con un enrutador

```
import NextLink from 'next/link'
import { DsLink } from '@coppel/dsdd/componentes'

// asChild: el enlace es el del enrutador, con su href; DsLink le pone la receta, los iconos y onPress
<DsLink asChild><NextLink href="/credito">Solicita tu crédito aquí</NextLink></DsLink>

// O con onPress, que recibe el destino: preventDefault() y navega el enrutador
<DsLink href="/credito" onPress={(href, e) => { e.preventDefault(); router.push(href) }}>Solicita tu crédito aquí</DsLink>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el TextLink de producción como inventario de casos: siempre subrayado, sin variantes y con `data.href` |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 15/12/2026 | Beta | El componente React del paquete, `DsLink` de `@coppel/dsdd/componentes` (CDS-T116 F5): `startIcon` y `endIcon` como elemento, `onPress` con el destino y deshabilitado con `role="link"`, sin `href` y sin `pointer-events: none` |
