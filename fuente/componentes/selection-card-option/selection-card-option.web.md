---
# BORRADOR (15/11/2026). Lo propio de web; el contrato común está en selection-card-option.contrato.json y la guía en selection-card-option.guia.md.
component: selection-card-option
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.0
    updated: 14/12/2026
    base: DsSelectionCard.Option de @coppel/dsdd/componentes, sobre RadioCard.Item de Chakra UI v3 (con RadioCard.ItemControl, RadioCard.ItemText, RadioCard.ItemDescription y RadioCard.ItemHiddenInput), con la receta dsddSelectionCard
---

# SelectionCardOption · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsSelectionCard.Option` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en `DsSelectionCard.Option` |
| `data.value` | `value` |
| `data.icon` | Prop `icon` (nodo React); se renderiza con `aria-hidden` antes del título |
| `data.label` | `RadioCard.ItemText`; sirve de nombre accesible |
| `data.description` | `RadioCard.ItemDescription` |
| `config.size` | El `size` del `DsSelectionCard` padre, propagado por contexto |
| `config.layout` | El `layout` del `DsSelectionCard` padre, propagado por contexto; `inline` = icono y texto en fila, `stacked` = icono sobre el texto |
| `state.selected` | Lo calcula Chakra: el `value` del `RadioCard.Item` coincide con el del `RadioCard.Root` |
| `state.invalid` | El `invalid` del `DsSelectionCard` padre, propagado por contexto; cambia los tokens de borde y fondo |
| `state.disabled` | `disabled` en la opción |
| `accessibility.label` | `aria-label` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |

## Área táctil y texto

- **Área de pulsación:** la tarjeta entera, `RadioCard.Item` como `<label>`, con 24 × 24 px como mínimo, el de WCAG 2.5.8.
- El título y la descripción crecen hacia abajo si aumenta el tamaño de letra del navegador; el indicador se queda arriba a la derecha.

## Reglas de la plataforma

- Solo dentro de un `RadioCard.Root`.
- Los colores salen de la receta del DS, que lee los tokens `selection-card-option.*`; nunca un color suelto.
- El indicador es `RadioCard.ItemIndicator`: un círculo con borde y un punto dentro, de diámetro `selection-card-option.size.<tamaño>.dot`. No se usa la librería de iconos.
- El borde de la elegida es más grueso hacia dentro: el grosor de más va en una sombra interior (`box-shadow: inset`) o se resta del relleno, para que el contenido no se mueva.
- El foco visible es un contorno alrededor de la tarjeta, del grosor `selection-card-option.focus-ring-width`, separado `selection-card-option.focus-ring-offset`, y solo con teclado (`:focus-visible` sobre el `input`).
- Dentro del `RadioCard.Item` no va ningún enlace, botón ni control.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `radio`

**Interacción con teclado**

- El teclado es del grupo: las flechas pasan de una tarjeta a otra y la eligen. Espacio elige la tarjeta con foco.

**Lector de pantalla**

- Se anuncia como radio, con su título, su posición en el grupo y su estado: marcado o sin marcar.
- La descripción se lee tras el título, por `aria-describedby`. El icono no se lee.

**Atributos ARIA**

- `aria-checked` lo pone Chakra en el `input` de tipo radio de cada tarjeta.
- `aria-describedby` hacia la descripción.

## Código

### Básico

```
import { DsSelectionCard } from '@coppel/dsdd/componentes'
// IconUserProfile: el icono user-profile de la librería del DS, como en el Avatar (la subruta de iconos llega con CDS-T16)

<DsSelectionCard label="Tipo de crédito">
  <DsSelectionCard.Option
    value="nomina"
    label="Nómina"
    icon={<IconUserProfile aria-hidden />}
    description="Crédito de tipo nómina"
    data-testid="credit-type-nomina"
  />
  <DsSelectionCard.Option value="consumo" label="Consumo" />
</DsSelectionCard>
```

### Deshabilitada

```
<DsSelectionCard.Option value="consumo" label="Consumo" disabled />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta desde el ToggleButton de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 14/12/2026 | Beta | Componente implementado como DsSelectionCard.Option; ejemplos actualizados a la API del DS; «por confirmar» resueltos |
