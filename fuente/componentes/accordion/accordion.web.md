---
# IMPLEMENTADO (19/12/2026). Lo propio de web; el contrato común está en accordion.contrato.json y la guía en accordion.guia.md.
component: accordion
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.4.0
    updated: 19/12/2026
    base: DsAccordion de @coppel/dsdd/componentes, sobre el Accordion de Chakra UI v3 (Root, Item, ItemTrigger, ItemIndicator e ItemContent) con una receta propia del DS
---

# Accordion · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsAccordion` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en `Accordion.Root` |
| `bindings.value` | `value` (controlado) o `defaultValue` (no controlado): la lista de los `value` de las secciones abiertas. Sin `multiple`, si llegan varias se abre la primera y se avisa en la consola |
| `config.size` | `size` (receta del DS): lo toman todas las secciones |
| `config.multiple` | `multiple` |
| `state.disabled` | `disabled`: ninguna cabecera responde y el foco las salta; las abiertas siguen abiertas |
| `accessibility.headingLevel` | `headingLevel`, de 2 a 6 (3 por defecto): cada cabecera va dentro de un `h2` a `h6`. Un nivel fuera de rango se lleva al más cercano y se avisa en la consola |
| `events.onValueChange` | `onValueChange(valores)`, con la lista nueva de secciones abiertas. No se emite con `disabled` ni al pulsar una sección deshabilitada |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `defaultValue` | `string[]` | `[]` | `bindings.value` sin controlar: las secciones abiertas al empezar. |

- `collapsible` va siempre en `Accordion.Root`: en Chakra, sin él, la sección abierta de un Accordion sin `multiple` no se puede cerrar, y el contrato dice que cualquier sección se cierra.

## Área táctil y texto

- **Área de pulsación:** cada cabecera responde en toda su fila, y su área nunca baja de 24 × 24 px, el mínimo de WCAG 2.5.8. Mide todo el ancho por `accordion-item.size.<tamaño>.min-height`.
- Los títulos crecen hacia abajo si aumenta el tamaño de letra del navegador; la cabecera crece con ellos.

## Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `accordion.*` y `accordion-item.*`; nunca un color suelto.
- Un `DsAccordion.Item` siempre va dentro de un `DsAccordion`: fuera de él no pinta nada y avisa en la consola.
- El separador es el borde inferior de cada sección, con `accordion.border.default` y `accordion.border-width`.
- El chevron gira en `accordion-item.transition-duration` con `accordion-item.transition-easing`, y el panel aparece con un fundido de la misma duración (una transición de opacidad que arranca de `@starting-style`). Con `prefers-reduced-motion: reduce`, sin transiciones.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** el contenedor no lleva rol; cada cabecera es un `button` dentro de un encabezado.

**Interacción con teclado**

- Tab pasa de una cabecera a la siguiente y entra en el contenido del panel abierto; salta las cabeceras deshabilitadas.
- Intro o Espacio abren y cierran la sección con foco.
- Flechas arriba y abajo mueven el foco a la cabecera anterior o siguiente; Inicio y Fin, a la primera y a la última (lo hace Chakra).

**Lector de pantalla**

- Cada cabecera se anuncia con su título, su nivel de encabezado y su estado: «expandido» o «contraído».

**Atributos ARIA**

- `aria-expanded` y `aria-controls` en cada botón, y `role="region"` con `aria-labelledby` en cada panel (los pone Chakra).
- `disabled` en el botón de una sección deshabilitada, o de todas con `state.disabled`.

## Código

### Uso

```
import { DsAccordion } from '@coppel/dsdd/componentes'

const [abiertas, setAbiertas] = useState([])

<DsAccordion value={abiertas} onValueChange={setAbiertas} data-testid="coppel-pay-faq">
  <DsAccordion.Item value="what-is" title="¿Qué es Coppel Pay?">
    <p>Coppel Pay es la forma de pagar a plazos en tiendas en línea…</p>
  </DsAccordion.Item>
  <DsAccordion.Item value="who" title="¿Quién puede comprar con Coppel Pay?">…</DsAccordion.Item>
</DsAccordion>
```

### Filtros, varios abiertos

```
import { DsAccordion } from '@coppel/dsdd/componentes'

<DsAccordion multiple size="sm" headingLevel={2} defaultValue={['seller']}>
  <DsAccordion.Item value="seller" title="Vendido por">…</DsAccordion.Item>
  <DsAccordion.Item value="content" title="Contenido">…</DsAccordion.Item>
</DsAccordion>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 16/12/2026 | Beta | El texto de las secciones, más claro que el título (CDS-T76) |
| 0.4.0 | 19/12/2026 | Beta | El componente React del paquete, `DsAccordion` de `@coppel/dsdd/componentes` (CDS-T116 F5): `value` controlado y no controlado con `defaultValue` (solo en web), `headingLevel` resuelto con un `h2` a `h6` alrededor de cada cabecera, y el panel con un fundido que se anula con «reducir movimiento» |
