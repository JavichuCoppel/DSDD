---
component: coachmark
platform: web
technologies:
  chakra-ui:
    name: Chakra UI + Popover
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: Popover (Chakra UI v3)
---

# Coachmark · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | prop `id` del elemento raíz |
| `data.totalSteps` | prop `totalSteps` |
| `data.title` | prop `title` / `PopoverHeader` |
| `data.description` | prop `description` / `PopoverBody` |
| `bindings.open` | `isOpen` en `Popover` |
| `bindings.currentStep` | estado local o externo `currentStep` |
| `config.placement` | `placement` en `Popover` (top, bottom, left → start, right → end) |
| `config.align` | gestionado con offset de `placement` (top-start, top, top-end) |
| `accessibility.label` | `aria-label` en `PopoverContent` |
| `accessibility.stepLabel` | `aria-label` del elemento `counter`, o generado internamente |
| `accessibility.closeLabel` | `aria-label` del `IconButton` de cerrar |
| `events.onOpenChange` | `onClose` de `Popover` |
| `events.onStepChange` | callback `onNext` / `onPrev` del componente |

## Solo en esta plataforma

- `Popover` de Chakra no gestiona pasos: el componente envuelve `Popover` y mantiene `currentStep` como estado interno o lo recibe como binding externo.
- La flecha (`PopoverArrow`) de Chakra no admite borde directamente: se superpone un pseudoelemento CSS para dibujar los dos lados visibles con `coachmark.arrow.border`.
- `role="dialog"` se aplica con `role="dialog"` en `PopoverContent`; Chakra lo pone como `section` por defecto.

## Área táctil y texto

- Cerrar es un IconButton tertiary-neutral `md`, con sus tokens (`icon-button.size.md.*`): su área de pulsación, 40 × 40 px, supera los 24 de WCAG 2.5.8.
- Anterior es un Button `md`, del alto de `button.size.md.height`: su área de pulsación, 40 px de alto y el ancho de su etiqueta, supera los 24 de WCAG 2.5.8.
- Siguiente es un Button `md`, como Anterior: su área de pulsación, 40 px de alto y el ancho de su etiqueta.
- El texto escala con la preferencia del sistema (`rem`); sin unidades fijas en `px` para el `font-size`.

## Temas

Coppel Dark se activa con `data-theme="dark"` en el elemento raíz del documento. Los tokens CSS del coachmark cambian automáticamente.

## Reglas de la plataforma

- El coachmark usa `position: fixed` o `position: absolute` con `z-index: coachmark.layer`.
- El anclaje se gestiona con Floating UI (ya incluido en Chakra v3).
- En pantallas estrechas el coachmark ocupa el ancho disponible menos `coachmark.padding` a cada lado, con la flecha centrada respecto al elemento.
- Si el elemento señalado está cerca del borde, Floating UI hace `flip` automático: `config.placement` describe la preferencia, no la posición forzada.

## Accesibilidad

- `PopoverContent` lleva `role="dialog"` y `aria-modal="false"` (el contenido de detrás sigue siendo accesible).
- El foco va al botón principal («Siguiente», o «Entendido» en el último paso) al abrir; nunca a `close`.
- `aria-labelledby` apunta al `title`; `aria-describedby` apunta a la `description` si existe.
- El foco queda atrapado dentro de la tarjeta con `FocusTrap` de Chakra o una implementación propia.
- Escape llama a `onClose`.
- El contador lleva `aria-live="polite"` para que el lector anuncie el cambio de paso.

## Código

```tsx
// por confirmar — pendiente de implementación
<Coachmark
  id="cart-tour-step"
  totalSteps={3}
  currentStep={currentStep}
  title="Filtros avanzados"
  description="Desde aquí puedes filtrar por talla, color y precio."
  placement="top"
  align="start"
  onStepChange={(step) => setCurrentStep(step)}
  onOpenChange={(open) => setOpen(open)}
  anchorRef={filterButtonRef}
/>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Primera propuesta del componente |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.1 | 16/12/2026 | Beta | La descripción, más clara que el título (CDS-T76) |
