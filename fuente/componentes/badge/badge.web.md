---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en badge.contrato.json y la guía en badge.guia.md.
component: badge
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.2.0
    updated: 15/11/2026
    base: Badge de Chakra UI v3, envuelto en DsBadge con una receta propia del DS
---

# Badge · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` |
| `data.icon` | Primer hijo del `Badge`, con el icono de la biblioteca del DSDD |
| `data.label` | Texto hijo del `Badge` |
| `config.variant` | `variant` de la receta del DS (`neutral`, `info`, `success`, `warning`, `error`, `promotion`) |
| `config.appearance` | `appearance` de la receta del DS (`subtle`, `plain`) |
| `accessibility.label` | Texto oculto dentro del `Badge` (`VisuallyHidden`), que sustituye a la etiqueta para el lector de pantalla |

## Área táctil y texto

- No se pulsa: no tiene área de pulsación.
- La etiqueta va en una línea, con `white-space: nowrap`. Si aumenta el tamaño de letra del navegador, el Badge crece con ella.

## Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `badge.*`; nunca un color suelto en el componente. No se usa el `colorPalette` de Chakra.
- La receta combina `variant` y `appearance` con `compoundVariants`: con `plain`, cada tono toma `badge.plain.<variante>.text` e `icon`, sin `background`, y el relleno lateral es `badge.plain.padding-horizontal`. La receta no define `plain` con `promotion`.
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

> **Ejemplos de referencia, sin compilar.**

### Uso

```
<DsBadge variant="promotion" label="Oferta" data-testid="product-badge-offer" />
<DsBadge variant="neutral" icon={IconStar} label="Domicilio favorito" />
<DsBadge variant="neutral" appearance="plain" icon={IconStore} label="Vendido por Coppel" />
```

### Componente

```
import { Badge, VisuallyHidden } from '@chakra-ui/react'

export function DsBadge({ variant = 'neutral', appearance = 'subtle', icon: Icono, label, accessibilityLabel, ...resto }) {
  return (
    <Badge variant={variant} appearance={appearance} {...resto}>
      {Icono && <Icono aria-hidden />}
      <span aria-hidden={accessibilityLabel ? true : undefined}>{label}</span>
      {accessibilityLabel && <VisuallyHidden>{accessibilityLabel}</VisuallyHidden>}
    </Badge>
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta desde el Badges (Ribbon) de producción, con la API del contrato |
| 0.2.0 | 15/11/2026 | Beta | El estilo sin caja (`config.appearance` `plain`): icono del tono y texto del cuerpo, sin fondo ni relleno lateral |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
