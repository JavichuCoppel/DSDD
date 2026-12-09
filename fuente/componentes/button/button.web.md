---
# BORRADOR (03/11/2026). Lo propio de web; el contrato común está en button.contrato.json y la guía en button.guia.md.
component: button
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 1.3.0
    updated: 06/11/2026
    base: Button e IconButton de Chakra UI v3, con una receta propia del DS
---

# Button · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` |
| `data.startIcon` · `data.endIcon` | Hijos del botón, antes y después del texto |
| `data.label` | `children` (en Chakra v3 los iconos también van como hijos) |
| `data.loadingText` | `loadingText` |
| `config.variant` · `config.size` | `variant` · `size` (receta del DS) |
| `state.loading` · `state.disabled` | `loading` · `disabled` |
| `accessibility.label` | `aria-label` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |
| `events.onPress` | `onClick` |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `asChild` | `boolean` | `false` | Aplica el estilo a un hijo (por ejemplo, un enlace) en vez de pintar un `<button>`. No existe en Compose ni en SwiftUI. |
| `spinnerPlacement` | `'start' \| 'end'` | `'start'` | Lado del indicador de carga. Detalle de Chakra. |
| `loadingText` como `ReactNode` | `ReactNode` | — | El contrato lo define como texto; web admite además marcado. |

## Área táctil y texto

- **Área de pulsación:** 24 × 24 px como mínimo, el de WCAG 2.5.8. Todos los tamaños lo superan, así que el área es el propio botón.
- **Texto largo:** el alto del tamaño (`button.size.<talla>.height`) es mínimo (`min-height`), no fijo. Con el texto ampliado al 200 % o
  sin ancho suficiente, la etiqueta baja de línea y el botón crece en alto; nunca se corta con puntos suspensivos (WCAG 1.4.4 y 1.4.10).

## Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `button.*`; nunca un color suelto en el componente.
- El foco visible es un contorno del grosor `button.focus-ring.width`, separado `button.focus-ring.offset`.
- Cargando lleva los colores de reposo de la variante: la receta no aplica los de deshabilitado cuando el botón está en `loading`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `button`

**Interacción con teclado**

- Enter o Espacio para activar.
- Tab para navegar al siguiente elemento.
- Shift+Tab para navegar al anterior.

**Lector de pantalla**

- Contraste mínimo 4,5:1 para el texto sobre el fondo.
- Contraste mínimo 3:1 para el borde o el fondo del botón contra su contenedor.
- Foco visible obligatorio: la receta pinta un contorno con el token `focus-ring` de la variante.
- Un botón solo con icono es el IconButton (`icon-button.web.md`), no una opción del Button.

**Atributos ARIA**

- `aria-label` (`IconButton`, solo icono).
- `disabled` (lo pone también `loading`).

## Código

### Proveedor y tipos

```
// main.tsx — la app entera usa el sistema del DS
import { ChakraProvider } from '@chakra-ui/react'
import { system } from './theme'

export function Providers({ children }: { children: React.ReactNode }) {
  return <ChakraProvider value={system}>{children}</ChakraProvider>
}

// Para que TypeScript conozca las variantes nuevas (primary, danger…):
// npx @chakra-ui/cli typegen ./theme.ts
```

### Variantes

```
import { Button } from '@chakra-ui/react'

<Button variant="primary">Guardar</Button>
<Button variant="secondary">Cancelar</Button>
<Button variant="secondary-neutral">Opciones</Button>
<Button variant="tertiary">Más info</Button>
<Button variant="danger">Eliminar</Button>
```

### Tamaños

```
<Button size="sm">Pequeño</Button>
<Button size="md">Mediano</Button>
<Button size="lg">Grande</Button>
```

### Estados

```
<Button disabled>Deshabilitado</Button>
<Button loading loadingText="Guardando">Guardar</Button>
```

### Con iconos

```
import { Button, IconButton } from '@chakra-ui/react'
// Iconos add y arrow-right de la biblioteca del DSDD. Cómo llegan al código: PENDIENTE
import { IconAdd, IconArrowRight } from './iconos'

// En Chakra v3 los iconos van como hijos
<Button><IconAdd /> Añadir</Button>
<Button>Siguiente <IconArrowRight /></Button>

// Solo icono: IconButton, con aria-label obligatorio
<IconButton aria-label="Añadir" variant="secondary"><IconAdd /></IconButton>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 1.0.0 | 05/10/2026 | Beta | Receta de Chakra UI v3 generada de los tokens del sistema |
| 1.1.0 | 03/11/2026 | Beta | Tokens completos (fondo, texto y borde en los cuatro estados de cada variante, `line-height` y transición), todos a semánticos; `danger` más oscuro y texto blanco en los rellenos para llegar a 4,5:1 |
| 1.2.0 | 04/11/2026 | Beta | Opción `iconOnly` y equivalencias de todas las propiedades del contrato |
| 1.2.1 | 04/11/2026 | Beta | Cargando con los colores de reposo |
| 1.2.2 | 05/11/2026 | Beta | Los ejemplos usan los iconos de la biblioteca del DSDD |
| 1.2.3 | 05/11/2026 | Beta | Archivo renombrado, y secciones con los nombres de la norma |
| 1.2.4 | 06/11/2026 | Beta | Área de pulsación |
| 1.3.0 | 12/11/2026 | Beta | Iconos en `data.startIcon` y `data.endIcon` |
| 0.5.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.8.0 | 02/12/2026 | Beta | Texto largo: alto mínimo y salto de línea, nunca recortado |
