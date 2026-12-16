---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en accordion.contrato.json y la guía en accordion.guia.md.
component: accordion
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Accordion de Chakra UI v3 (Accordion.Root, Accordion.Item, Accordion.ItemTrigger, Accordion.ItemIndicator y Accordion.ItemContent), con una receta propia del DS
---

# Accordion · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Accordion.Root` |
| `bindings.value` | `value`, una lista de valores |
| `config.size` | `size` (receta del DS), que se aplica a todos los `Accordion.Item` |
| `config.multiple` | `multiple` |
| `state.disabled` | `disabled` |
| `accessibility.headingLevel` | Prop `headingLevel` de `DsAccordion`, que envuelve cada `Accordion.ItemTrigger` en un `h2` a `h6` (por confirmar) |
| `events.onValueChange` | `onValueChange`, que recibe `{ value }` |

## Solo en esta plataforma

- `collapsible` va siempre a `true` en `Accordion.Root`: en Chakra, sin él, la sección abierta de un Accordion sin `multiple` no se puede cerrar, y el contrato dice que cualquier sección se cierra.

## Área táctil y texto

- **Área de pulsación:** cada cabecera responde en toda su fila, y su área nunca baja de 24 × 24 px, el mínimo de WCAG 2.5.8. Mide todo el ancho por `accordion-item.size.<tamaño>.min-height`.
- Los títulos crecen hacia abajo si aumenta el tamaño de letra del navegador; la cabecera crece con ellos.

## Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `accordion.*` y `accordion-item.*`; nunca un color suelto.
- Un `Accordion.Item` siempre va dentro de un `Accordion.Root`: Chakra no lo permite fuera.
- El separador es el borde inferior de cada `Accordion.Item`, con `accordion.border.default` y `accordion.border-width`.
- La transición del panel y del icono usa `accordion-item.transition-duration` y `transition-easing`, y se anula con `@media (prefers-reduced-motion: reduce)`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** el contenedor no lleva rol; cada cabecera es un `button` dentro de un encabezado.

**Interacción con teclado**

- Tab pasa de una cabecera a la siguiente y entra en el contenido del panel abierto.
- Intro o Espacio abren y cierran la sección con foco.
- Flechas arriba y abajo mueven el foco a la cabecera anterior o siguiente; Inicio y Fin, a la primera y a la última (lo hace Chakra).

**Lector de pantalla**

- Cada cabecera se anuncia con su título, su nivel de encabezado y su estado: «expandido» o «contraído».

**Atributos ARIA**

- `aria-expanded` y `aria-controls` en cada botón, y `role="region"` con `aria-labelledby` en cada panel (los pone Chakra).
- `aria-disabled` en el botón de una sección deshabilitada.

## Código

> **Ejemplos de referencia, sin compilar.**

### Uso

```
const [abiertas, setAbiertas] = useState([])

<DsAccordion value={abiertas} onValueChange={(e) => setAbiertas(e.value)} data-testid="coppel-pay-faq">
  <DsAccordionItem value="what-is" title="¿Qué es Coppel Pay?">
    <Text>Coppel Pay es la forma de pagar a plazos en tiendas en línea…</Text>
  </DsAccordionItem>
  <DsAccordionItem value="who" title="¿Quién puede comprar con Coppel Pay?">…</DsAccordionItem>
</DsAccordion>
```

### Filtros, varios abiertos

```
<DsAccordion multiple size="sm" value={filtros} onValueChange={(e) => setFiltros(e.value)}>
  <DsAccordionItem value="seller" title="Vendido por">…</DsAccordionItem>
  <DsAccordionItem value="content" title="Contenido">…</DsAccordionItem>
</DsAccordion>
```

### Componente

```
import { Accordion } from '@chakra-ui/react'

export function DsAccordion({ size = 'md', multiple = false, disabled = false, headingLevel = 3, value, onValueChange, children, ...resto }) {
  return (
    <NivelEncabezado.Provider value={headingLevel}>
      <Accordion.Root size={size} multiple={multiple} collapsible disabled={disabled} value={value} onValueChange={onValueChange} {...resto}>
        {children}
      </Accordion.Root>
    </NivelEncabezado.Provider>
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 16/12/2026 | Beta | El texto de las secciones, más claro que el título (CDS-T76) |
