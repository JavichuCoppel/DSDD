---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en badge.contrato.json y la guía en badge.guia.md.
component: badge
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.4.0
    updated: 10/12/2026
    base: DsBadge de @coppel/dsdd/componentes, un span de Chakra UI v3 con una receta propia del DS
---

# Badge · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsBadge` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` |
| `data.icon` | Primer hijo, con el icono de la biblioteca del DSDD |
| `data.label` | `children`, después del icono |
| `config.variant` | `variant` de la receta del DS (`neutral`, `info`, `success`, `warning`, `error`, `promotion`) |
| `config.appearance` | `appearance` de la receta del DS (`subtle`, `plain`) |
| `accessibility.label` | `accessibilityLabel`: texto oculto (`VisuallyHidden`) que sustituye a la etiqueta para el lector de pantalla |

## Área táctil y texto

- No se pulsa: no tiene área de pulsación.
- La etiqueta va en una línea, con `white-space: nowrap`. Si aumenta el tamaño de letra del navegador, el Badge crece con ella.

## Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `badge.*`; nunca un color suelto en el componente. No se usa el `colorPalette` de Chakra.
- La receta combina `variant` y `appearance` con `compoundVariants`: con `plain`, cada tono toma `badge.plain.<variante>.text` e `icon`, sin `background`, y el relleno lateral es `badge.plain.padding-horizontal`. La receta no define `plain` con `promotion`, y `DsBadge` la deja con su caja aunque llegue `appearance="plain"`.
- Es un `span`: no recibe el foco ni lleva `onClick`.
- Va dentro del mismo bloque que lo que describe, para que el lector de pantalla los lea juntos.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** ninguno: es texto (`span`)

**Lector de pantalla**

- Se lee como texto, en su sitio del orden de lectura: en la tarjeta de producto, antes del nombre.
- El icono lleva `aria-hidden`: la etiqueta ya lo dice.
- Si la etiqueta sola no se entiende fuera de su sitio, `accessibility.label` va en un `VisuallyHidden` y la etiqueta visible, con `aria-hidden`.
- No lleva `role="status"`: no avisa de cambios.

## Código

### Proveedor

```
// La app entera, dentro de DsProvider (igual que el Button). El tema oscuro, con la clase `dark` en un antepasado.
import { DsProvider } from '@coppel/dsdd/componentes'
```

### Tonos y aspecto

```
import { DsBadge } from '@coppel/dsdd/componentes'
import { IconStar, IconStore } from './iconos'   // los de la biblioteca del DSDD

<DsBadge variant="promotion" data-testid="product-badge-offer">Oferta</DsBadge>
<DsBadge variant="neutral"><IconStar aria-hidden />Domicilio favorito</DsBadge>
<DsBadge variant="neutral" appearance="plain"><IconStore aria-hidden />Vendido por Coppel</DsBadge>
```

### Nombre accesible

```
<DsBadge variant="promotion" accessibilityLabel="Producto en oferta">Oferta</DsBadge>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta desde el Badges (Ribbon) de producción, con la API del contrato |
| 0.2.0 | 15/11/2026 | Beta | El estilo sin caja (`config.appearance` `plain`): icono del tono y texto del cuerpo, sin fondo ni relleno lateral |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 10/12/2026 | Beta | El componente React del paquete, `DsBadge` de `@coppel/dsdd/componentes` (CDS-T116 F5): los ejemplos lo usan; icono y etiqueta van como hijos, y `accessibility.label` es la prop `accessibilityLabel` |
