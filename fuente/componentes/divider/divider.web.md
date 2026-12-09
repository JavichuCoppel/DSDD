---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en divider.contrato.json y la guía en divider.guia.md.
component: divider
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Separator de Chakra UI v3, envuelto en DsDivider con los colores y el margen del DS
---

# Divider · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` |
| `config.variant` | Prop `variant` de `DsDivider`, que pone `borderColor` con `divider.<variante>.border.default`. No es el `variant` de `Separator`, que se queda en `solid` |
| `config.orientation` | `orientation` de `Separator`, que añade `aria-orientation` en vertical |
| `config.inset` | Prop `inset` de `DsDivider`: `marginInlineStart` y `marginInlineEnd` en horizontal, `marginBlockStart` y `marginBlockEnd` en vertical, con `divider.inset` |

## Solo en esta plataforma

- El margen usa propiedades lógicas (`marginInlineStart`, `marginInlineEnd`): en un idioma que se lee de derecha a izquierda, `start` queda a la derecha sin cambiar nada.

## Reglas de la plataforma

- El color, el grosor y el margen salen de los tokens `divider.*`; nunca un color suelto en el componente.
- En horizontal ocupa el ancho de su contenedor; en vertical, el alto de la fila, con `alignSelf: stretch`. La medida del máster de Figma no se traslada.
- No lleva margen exterior: lo pone el contenedor, con `gap`.
- El grosor de `Separator` sale de su receta (`size`): `DsDivider` lo fija con `divider.border-width`. Cómo se sobrescribe en la receta de Chakra v3: por confirmar.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `separator`.

**Lector de pantalla**

- `Separator` lleva el rol `separator`, implícito si pinta un `hr` o explícito si no: qué elemento pinta, por confirmar.
- En vertical lleva `aria-orientation="vertical"`; en horizontal no hace falta, porque es el valor por defecto del rol.
- No recibe el foco: un separador que se enfoca es otro componente, el que redimensiona dos paneles.
- La línea es decorativa a efectos de WCAG 1.4.11, porque nunca es la única señal de la separación. Su contraste, medido, está en la guía.

**Atributos ARIA**

- `aria-orientation` en vertical.

## Código

> **Ejemplos de referencia, sin compilar.**

### Uso

```
<Stack gap="4">
  <Precio />
  <DsDivider />
  <CompraACredito />
  <DsDivider variant="strong" />
  <Beneficios />
</Stack>

<HStack gap="3">
  <Link>Ayuda</Link>
  <DsDivider orientation="vertical" />
  <Link>Mis pedidos</Link>
</HStack>
```

### Componente

```
import { Separator } from '@chakra-ui/react'

export function DsDivider({ variant = 'subtle', orientation = 'horizontal', inset = 'none', ...resto }) {
  const inicio = inset === 'none' ? '0' : 'var(--divider-inset)'
  const fin = inset === 'both' ? 'var(--divider-inset)' : '0'
  const margen = orientation === 'horizontal'
    ? { marginInlineStart: inicio, marginInlineEnd: fin }
    : { marginBlockStart: inicio, marginBlockEnd: fin, alignSelf: 'stretch', height: 'auto' }
  return (
    <Separator
      orientation={orientation}
      borderColor={`var(--divider-${variant}-border-default)`}
      // El grosor, con el token: cómo se sobrescribe en la receta de Chakra v3, por confirmar
      css={{ '--separator-thickness': 'var(--divider-border-width)' }}
      {...margen}
      {...resto}
    />
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
