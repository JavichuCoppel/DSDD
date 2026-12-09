---
# BORRADOR (13/11/2026). Lo propio de Web; el contrato común está en select-option.contrato.json y la guía en select-option.guia.md.
component: select-option
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 13/11/2026
    base: Select.Item de Chakra UI v3 con Select.ItemText y Select.ItemIndicator
---

# SelectOption · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Select.Item` |
| `data.value` | `item.value` |
| `data.label` | `Select.ItemText` |
| `config.size` | El `size` del `Select.Root` |
| `state.selected` | Lo calcula Chakra: `data-state="checked"` cuando su valor es el del `Select.Root` |
| `state.disabled` | `item.disabled` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |

## Área táctil y texto

- **Área de pulsación:** la fila entera, `Select.Item`, del alto de `select-option.size.<tamaño>.height`, por encima de 24 × 24 px.
- Si la etiqueta no cabe, se corta con puntos suspensivos en una línea.

## Reglas de la plataforma

- Solo dentro de un `Select.Content`.
- La activa con el teclado lleva `data-highlighted`: fondo `select-option.bg.hover` y un anillo de `select-option.focus-ring.color` por dentro (`box-shadow` en `inset`).
- El check es `Select.ItemIndicator` con el icono `check` de la librería del DS.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `option`

**Interacción con teclado**

- El teclado es del Select: las flechas recorren las opciones e Intro elige la activa.

**Lector de pantalla**

- Se anuncia con su texto, su posición en la lista y, la elegida, como seleccionada (`aria-selected`).

## Código

### Básico

```
<Select.Item item={{ value: 'nl', label: 'Nuevo León' }} data-testid="checkout-delivery-state-nl">
  <Select.ItemText>Nuevo León</Select.ItemText>
  <Select.ItemIndicator />
</Select.Item>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta de /dsdd. Sustituye a `.Item` y `.MenuItem` de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 17/11/2026 | Beta | En iOS, not-applicable: las opciones las pinta el sistema |
