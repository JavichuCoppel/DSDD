---
# BORRADOR (13/11/2026). Lo propio de Web; el contrato común está en select-option.contrato.json y la guía en select-option.guia.md.
component: select-option
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.4.0
    updated: 14/12/2026
    base: DsSelect.Option de @coppel/dsdd/componentes, sobre Select.Item de Chakra UI v3 (partOf: select)
---

# SelectOption · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsSelect.Option` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en el `Select.Item` que pinta el DS dentro del Portal |
| `data.value` | prop `value` de `DsSelect.Option`; el DS lo pasa a la colección de Chakra |
| `data.label` | prop `label` de `DsSelect.Option`; va dentro de `Select.ItemText` |
| `config.size` | Hereda el `size` del `DsSelect` padre, vía contexto |
| `state.selected` | Lo calcula Chakra: `data-state="checked"` cuando el `value` coincide con el del `Select.Root` |
| `state.disabled` | prop `disabled` de `DsSelect.Option` |
| `accessibility.hint` | prop `hint` de `DsSelect.Option`; texto oculto enlazado con `aria-describedby` |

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
import { DsSelect } from '@coppel/dsdd/componentes'

<DsSelect label="Estado" value={estado} onValueChange={setEstado}>
  <DsSelect.Option value="nl" label="Nuevo León" data-testid="select-opt-nl" />
  <DsSelect.Option value="jal" label="Jalisco" data-testid="select-opt-jal" />
  <DsSelect.Option value="cdmx" label="Ciudad de México" disabled />
</DsSelect>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta de /dsdd. Sustituye a `.Item` y `.MenuItem` de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 17/11/2026 | Beta | En iOS, not-applicable: las opciones las pinta el sistema |
| 0.4.0 | 14/12/2026 | Beta | `DsSelect.Option` implementado como hijo de `DsSelect` (CDS-T116 F5, T3): props `value`, `label`, `disabled`, `hint`, `data-testid`; slots y tipos en pieza `select.mjs` como parte del patrón `partOf` |
