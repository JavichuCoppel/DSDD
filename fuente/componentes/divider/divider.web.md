---
# IMPLEMENTADO (19/12/2026). Lo propio de web; el contrato común está en divider.contrato.json y la guía en divider.guia.md.
component: divider
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.0
    updated: 19/12/2026
    base: DsDivider de @coppel/dsdd/componentes, sobre el Separator de Chakra UI v3 (un span con role="separator") con una receta propia del DS
---

# Divider · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsDivider` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` |
| `config.variant` | `variant` (receta del DS): el color de la línea, `divider.<variante>.border.default` |
| `config.orientation` | `orientation`, que pasa al `Separator` y pone `aria-orientation` |
| `config.inset` | `inset` (receta del DS): `marginInlineStart` y `marginInlineEnd` en horizontal, `marginBlockStart` y `marginBlockEnd` en vertical, con `divider.inset` |

## Solo en esta plataforma

- El margen usa propiedades lógicas (`marginInlineStart`, `marginInlineEnd`): en un idioma que se lee de derecha a izquierda, `start` queda a la derecha sin cambiar nada.

## Reglas de la plataforma

- El color, el grosor y el margen salen de los tokens `divider.*`; nunca un color suelto en el componente.
- En horizontal ocupa el ancho de su contenedor; en vertical, el alto de la fila, con `alignSelf: stretch`. La medida del máster de Figma no se traslada.
- No lleva margen exterior: lo pone el contenedor, con `gap`.
- La línea es el borde del propio `Separator`: el de arriba en horizontal y el del inicio en vertical, con el grosor `divider.border-width`. El sistema parte de `defaultBaseConfig`, sin la receta `separator` de Chakra, así que no hay `size` ni `--separator-thickness` que sobrescribir: la receta del DS (`dsddDivider`) pone el grosor y el color.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `separator`.

**Lector de pantalla**

- `Separator` pinta un `span` con `role="separator"` explícito (no un `hr`), y `aria-orientation` con la orientación: `vertical` en vertical; en horizontal también lo lleva, con el valor por defecto del rol, y no cambia nada.
- No recibe el foco: un separador que se enfoca es otro componente, el que redimensiona dos paneles.
- La línea es decorativa a efectos de WCAG 1.4.11, porque nunca es la única señal de la separación. Su contraste, medido, está en la guía.

**Atributos ARIA**

- `role="separator"` y `aria-orientation` en el `span`.

## Código

### Uso

```
import { DsDivider } from '@coppel/dsdd/componentes'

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

### Con margen al inicio

En una lista cuyas filas empiezan con un icono, la línea se alinea con el texto.

```
import { DsDivider } from '@coppel/dsdd/componentes'

<DsDivider inset="start" data-testid="account-menu-divider" />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 19/12/2026 | Beta | El componente React del paquete, `DsDivider` de `@coppel/dsdd/componentes` (CDS-T116 F5): un `span` con `role="separator"` del `Separator` de Chakra, la línea como su borde con `divider.border-width` y el margen de `inset` en propiedades lógicas |
