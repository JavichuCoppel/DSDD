---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en progress-bar.contrato.json y la guía en progress-bar.guia.md.
component: progress-bar
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Progress de Chakra UI v3, envuelto en DsProgressBar con la pista, el hueco y la marca de fin del DS
---

# ProgressBar · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` |
| `data.label` | `Progress.Label`, que da también el nombre accesible |
| `data.valueText` | Prop `valueText` de `DsProgressBar`: el texto de `Progress.ValueText` y el `aria-valuetext` |
| `data.value` | `value` de `Progress.Root` |
| `config.size` | Prop `size` de `DsProgressBar`, que fija el grosor con `progress-bar.size.<tamaño>.height` |
| `config.showValue` | Prop `showValue` de `DsProgressBar`, que pinta `Progress.ValueText` |
| `config.max` | `max` de `Progress.Root` |
| `state.indeterminate` | Prop `indeterminate` de `DsProgressBar`, que pasa `value={null}` a `Progress.Root` |
| `accessibility.label` | `aria-label` de `Progress.Root` |

## Solo en esta plataforma

- El inicio de la barra es el inicio de la línea (`inset-inline-start`): en un idioma que se lee de derecha a izquierda, el relleno crece desde la derecha sin cambiar nada.

## Estados

- **Determinada:** el relleno anima su ancho con `progress-bar.transition-duration` y `progress-bar.transition-easing`.
- **Indeterminada:** el tramo se desplaza con una animación CSS de `progress-bar.loop-duration`, en bucle.
- **«Reducir movimiento»:** con `@media (prefers-reduced-motion: reduce)`, la transición del relleno se quita y el tramo de la indeterminada queda quieto en el centro, con una animación de opacidad hasta `progress-bar.pulse-opacity`.

## Área táctil y texto

- No se pulsa: no tiene área táctil.
- La etiqueta y el valor crecen con el tamaño de letra del navegador; si no caben en una línea, la etiqueta pasa a dos y el valor se queda a la derecha.

## Reglas de la plataforma

- Los colores y las medidas salen de los tokens `progress-bar.*`; nunca un color suelto en el componente.
- Ocupa el ancho de su contenedor, `width: 100%`. La medida del máster de Figma no se traslada.
- La pista, el hueco y la marca de fin no existen en `Progress` de Chakra: los pinta la receta de `DsProgressBar`. Cómo se monta exactamente sobre `Progress.Track`, por confirmar.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `progressbar`.

**Lector de pantalla**

- `Progress.Root` lleva `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax` con `config.max` y `aria-valuenow` con `data.value`. Qué elemento lleva el rol en Chakra v3, por confirmar.
- Con `data.valueText`, `aria-valuetext` lo lleva, y el lector anuncia «Paso 2 de 4» en vez del porcentaje.
- En la indeterminada no lleva `aria-valuenow` ni `aria-valuetext`.
- El nombre sale de `Progress.Label` (`aria-labelledby`) o de `aria-label` con `accessibility.label`.
- No es una región viva: un cambio de valor no se anuncia solo. El resultado, al terminar, lo dice otro componente.
- El relleno y la marca de fin llegan a 3:1 sobre las superficies en Coppel Light y en Coppel Dark; la tabla está en la guía.

**Atributos ARIA**

- `role="progressbar"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-valuetext` y `aria-labelledby` o `aria-label`.

## Código

> **Ejemplos de referencia, sin compilar.**

### Uso

```
<DsProgressBar label="Subiendo tu identificación" value={60} />

<DsProgressBar label="Elige cómo quieres pagar" value={2} max={4} valueText="Paso 2 de 4" />

<DsProgressBar label="Validando tu solicitud" indeterminate />
```

### Componente

```
import { Progress, HStack } from '@chakra-ui/react'

// La receta del DS (por confirmar) pinta la pista desde el final del relleno más --progress-bar-track-gap hasta el final,
// y la marca de fin en el extremo, con --progress-bar-stop-bg-default. Con prefers-reduced-motion quita la transición
// y cambia el desplazamiento de la indeterminada por un pulso de opacidad hasta --progress-bar-pulse-opacity.
export function DsProgressBar({ label, valueText, value = 0, size = 'md', showValue = true, max = 100,
  indeterminate = false, 'aria-label': ariaLabel, ...resto }) {
  const porcentaje = Math.round((Math.min(Math.max(value, 0), max) / max) * 100)
  return (
    <Progress.Root
      value={indeterminate ? null : value}
      max={max}
      aria-label={label ? undefined : ariaLabel}
      aria-valuetext={indeterminate ? undefined : valueText}
      className={`ds-progress-bar ds-progress-bar--${size}`}
      {...resto}
    >
      <HStack justify="space-between" mb="var(--progress-bar-label-gap)">
        {label && <Progress.Label>{label}</Progress.Label>}
        {showValue && !indeterminate && <Progress.ValueText>{valueText || `${porcentaje}%`}</Progress.ValueText>}
      </HStack>
      <Progress.Track>
        <Progress.Range />
      </Progress.Track>
    </Progress.Root>
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
