---
# BORRADOR (15/11/2026). Lo propio de web; el contrato común está en selection-card-option.contrato.json y la guía en selection-card-option.guia.md.
component: selection-card-option
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: RadioCard.Item de Chakra UI v3 (con RadioCard.ItemControl, RadioCard.ItemText, RadioCard.ItemDescription y RadioCard.ItemIndicator), con la receta del DS
---

# SelectionCardOption · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `RadioCard.Item` |
| `data.value` | `value` |
| `data.icon` | Icono de la librería del DS dentro de `RadioCard.ItemContent`, con `aria-hidden` |
| `data.label` | `RadioCard.ItemText` |
| `data.description` | `RadioCard.ItemDescription` |
| `config.size` | El `size` del `RadioCard.Root` |
| `config.layout` | El `orientation` del `RadioCard.Root` en cada tarjeta (por confirmar) |
| `state.selected` | Lo calcula Chakra: el `value` del `RadioCard.Item` es el del `RadioCard.Root` |
| `state.invalid` | El `invalid` del `RadioCard.Root` (por confirmar) |
| `state.disabled` | `disabled` en el `RadioCard.Item` |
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
// IconUserProfile: el icono user-profile de la librería del DS, como en el Avatar
<RadioCard.Item value="nomina" data-testid="credit-type-nomina">
  <RadioCard.ItemHiddenInput />
  <RadioCard.ItemControl>
    <RadioCard.ItemContent>
      <IconUserProfile aria-hidden />
      <RadioCard.ItemText>Nómina</RadioCard.ItemText>
      <RadioCard.ItemDescription>Descripción de la opción</RadioCard.ItemDescription>
    </RadioCard.ItemContent>
    <RadioCard.ItemIndicator />
  </RadioCard.ItemControl>
</RadioCard.Item>
```

### Deshabilitada

```
<RadioCard.Item value="consumo" disabled>…</RadioCard.Item>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta desde el ToggleButton de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
