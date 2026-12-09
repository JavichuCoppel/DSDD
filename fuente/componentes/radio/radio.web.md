---
# BORRADOR (13/11/2026). Lo propio de web; el contrato común está en radio.contrato.json y la guía en radio.guia.md.
component: radio
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.2.0
    updated: 13/11/2026
    base: RadioGroup.Item de Chakra UI v3 (RadioGroup.ItemControl, RadioGroup.ItemIndicator y RadioGroup.ItemText), con una receta propia del DS
---

# Radio · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `RadioGroup.Item` |
| `data.value` | `value` |
| `data.label` | `RadioGroup.ItemText` |
| `data.helperText` | Texto debajo de la etiqueta, enlazado con `aria-describedby` (por confirmar) |
| `config.size` | El `size` del `RadioGroup.Root` |
| `state.checked` | Lo calcula Chakra: el `value` del `RadioGroup.Item` es el del `RadioGroup.Root` |
| `state.invalid` | El `invalid` del `RadioGroup.Root` (por confirmar) |
| `state.disabled` | `disabled` en el `RadioGroup.Item` |
| `accessibility.label` | `aria-label` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |

## Área táctil y texto

- **Área de pulsación:** la fila entera, `RadioGroup.Item` como `<label>`, con 24 × 24 px como mínimo, el de WCAG 2.5.8. El control no crece.
- La etiqueta y el texto de ayuda crecen hacia abajo si aumenta el tamaño de letra del navegador; el control se alinea con la primera línea.

## Reglas de la plataforma

- Solo dentro de un `RadioGroup.Root`.
- Los colores salen de la receta del DS, que lee los tokens `radio.*`; nunca un color suelto.
- El control es un elemento redondo con borde, y el punto, un círculo dentro de `RadioGroup.ItemIndicator`, de diámetro `radio.size.<tamaño>.dot`. No se usa la librería de iconos.
- El halo es un pseudoelemento detrás del control, de diámetro `radio.size.<tamaño>.halo`.
- El foco visible es un contorno alrededor del control, del grosor `radio.focus-ring.width`, separado `radio.focus-ring.offset`, y solo con teclado (`:focus-visible`).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `radio`

**Interacción con teclado**

- El teclado es del grupo: las flechas pasan de una opción a otra y la eligen. Espacio elige la opción con foco.

**Lector de pantalla**

- Se anuncia como radio, con su posición en el grupo y su estado: marcado o sin marcar.
- El texto de ayuda se lee tras la etiqueta, por `aria-describedby`.

**Atributos ARIA**

- `aria-checked` lo pone Chakra en el `input` de tipo radio.
- `aria-describedby` hacia el texto de ayuda.

## Código

### Básico

```
<RadioGroup.Item value="home" data-testid="checkout-delivery-home">
  <RadioGroup.ItemHiddenInput />
  <RadioGroup.ItemIndicator />
  <RadioGroup.ItemText>Envío a domicilio</RadioGroup.ItemText>
</RadioGroup.Item>
```

### Deshabilitada

```
<RadioGroup.Item value="express" disabled>…</RadioGroup.Item>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta desde el RadioButton v2.0.0 de producción, con la API del contrato |
| 0.2.0 | 13/11/2026 | Beta | Parte del RadioGroup (`partOf`): sin página ni spec propias, su API va en las del grupo |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
