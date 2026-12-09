---
# BORRADOR (23/11/2026). Lo propio de web; el contrato común está en slider.contrato.json y la guía en slider.guia.md.
component: slider
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 23/11/2026
    base: Slider de Chakra UI v3 (Slider.Root, Slider.Control, Slider.Track, Slider.Range, Slider.Thumb, Slider.MarkerGroup), con una receta propia del DS
---

# Slider · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Slider.Root` |
| `data.unit` | Opción `unit` del formateador del DS (por confirmar) |
| `data.label` | `Slider.Label` |
| `bindings.value` | `value[0]` de `value`, un array |
| `bindings.endValue` | `value[1]` de `value`, solo en el rango |
| `config.variant` | Un elemento en `value` (`single`) o dos, con dos `Slider.Thumb` (`range`) |
| `config.size` | `size` (receta del DS) |
| `config.format` | Formateador del DS sobre `Intl.NumberFormat('es-MX')`, que escribe `Slider.ValueText`, los límites y `getAriaValueText` (por confirmar) |
| `config.values` | `min={0}`, `max={n - 1}` y `step={1}` sobre los índices de la lista; `value` guarda el índice y el formateador escribe el valor de la lista (por confirmar) |
| `config.showValue` | `Slider.ValueText` presente u omitido |
| `config.showMarks` | `Slider.MarkerGroup` con un `Slider.Marker` por paso |
| `config.showLimits` | Dos textos debajo de `Slider.Control`, fuera del control (por confirmar) |
| `config.min` | `min` |
| `config.max` | `max` |
| `config.step` | `step` |
| `state.disabled` | `disabled` |
| `accessibility.label` | `aria-label` en `Slider.Root` |
| `accessibility.startLabel` | `aria-label` del primer `Slider.Thumb` (por confirmar) |
| `accessibility.endLabel` | `aria-label` del segundo `Slider.Thumb` (por confirmar) |
| `events.onValueChange` | `onValueChange`, que recibe `{ value }`: su primer elemento |
| `events.onEndValueChange` | `onValueChange`, su segundo elemento |
| `events.onChangeEnd` | `onValueChangeEnd` |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` | `string` | — | Lo que envía el formulario HTML: Chakra pone un `input` oculto por pulgar. Compose y SwiftUI no envían formularios. |

## Área táctil y texto

- **Área de cada pulgar:** 24 × 24 px como mínimo, el de WCAG 2.5.8, centrada en el pulgar. El pulgar `md` se ve más pequeño y no crece: crece su área.
- **Área de la pista:** toda la fila de la pista, con el alto del área del pulgar. Pulsar en ella lleva hasta ahí el pulgar más cercano.
- **Rango:** cuando los pulgares se acercan más que su área, el área de cada uno se corta en el punto medio entre los dos, y en el máximo queda encima el que se puede mover hacia fuera. Así nunca se pisan.
- El texto crece hacia abajo si aumenta el tamaño de letra del navegador; la pista no cambia de grosor.

## Reglas de la plataforma

- Los colores y las medidas salen de la receta del DS, que lee los tokens `slider.*`; nunca un color suelto.
- No se usa `input type="range"` del navegador: no tiene rango con dos pulgares, y su pulgar no se pinta igual en todos los navegadores. Chakra da un `role="slider"` por pulgar, con su `input` oculto.
- **Valores irregulares (`config.values`).** Ni el `step` de Chakra ni el de `input type="range"` admiten pasos desiguales: el Slider va sobre los índices de la lista (de 0 a su largo menos uno, de uno en uno), y `getAriaValueText` y `Slider.ValueText` escriben el valor de la lista. `aria-valuenow` lleva el índice y `aria-valuetext`, el valor con su formato («24 meses»). Los marcadores van en cada índice.
- Los dos pulgares del rango pueden coincidir: `minStepsBetweenThumbs` en 0.
- La pista se pinta en tramos, cortados a `slider.track-gap` de cada pulgar, y cada extremo que no cubre el relleno lleva su punto de fin.
- El pulgar cambia de color y se desplaza con `slider.transition-duration` y `slider.transition-easing`; con `prefers-reduced-motion: reduce`, sin transición.
- El foco visible es un contorno alrededor del pulgar, de `slider.focus-ring.width`, separado `slider.focus-ring.offset`, y solo con teclado (`:focus-visible`).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `slider`, uno por pulgar

**Interacción con teclado**

- Tab llega a cada pulgar; en el rango, primero al inferior y después al superior.
- Flecha derecha o arriba, un paso más; flecha izquierda o abajo, un paso menos.
- Re Pág y Av Pág, diez pasos, o una décima parte de la escala si hay menos de diez.
- Inicio y Fin, al límite: `config.min` y `config.max`, o el valor del otro pulgar en el rango.
- Con `config.values`, las flechas, Re Pág y Av Pág van al valor siguiente o anterior de la lista, e Inicio y Fin, al primero y al último.
- `onChangeEnd` se emite tras cada tecla.

**Lector de pantalla**

- Cada pulgar se anuncia como control deslizante, con su nombre y el valor con formato: «Precio, mínimo, $1,299».

**Atributos ARIA**

- `role="slider"` en cada pulgar (lo pone Chakra), con `aria-valuemin`, `aria-valuemax` y `aria-valuenow`.
- `aria-valuetext` con el valor escrito con `config.format`: «$1,299», «20%», «12 meses».
- `aria-labelledby` hacia la etiqueta; en el rango, cada pulgar con su `aria-label` («Precio, mínimo»).
- `aria-disabled="true"` con `state.disabled`.

## Código

### Valor único

```
import { Slider } from '@chakra-ui/react'

const [plazo, setPlazo] = useState([12])

<Slider.Root value={plazo} onValueChange={(e) => setPlazo(e.value)} min={6} max={48} step={6}
  data-testid="credit-term" getAriaValueText={(d) => formatearSlider(d.value, { format: 'number', unit: 'meses' })}>
  <Slider.Label>Plazo</Slider.Label>
  <Slider.ValueText />
  <Slider.Control>
    <Slider.Track><Slider.Range /></Slider.Track>
    <Slider.Thumb index={0}><Slider.HiddenInput /></Slider.Thumb>
  </Slider.Control>
</Slider.Root>
```

### Rango con búsqueda al soltar

```
const [precio, setPrecio] = useState([1299, 5000])

<Slider.Root value={precio} onValueChange={(e) => setPrecio(e.value)} onValueChangeEnd={(e) => buscar(e.value)}
  min={0} max={20000} step={1} data-testid="filter-price">
  <Slider.Label>Precio</Slider.Label>
  <Slider.ValueText />
  <Slider.Control>
    <Slider.Track><Slider.Range /></Slider.Track>
    <Slider.Thumb index={0} aria-label="Precio, mínimo"><Slider.HiddenInput /></Slider.Thumb>
    <Slider.Thumb index={1} aria-label="Precio, máximo"><Slider.HiddenInput /></Slider.Thumb>
  </Slider.Control>
</Slider.Root>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 23/11/2026 | Beta | Primera versión, propuesta desde el inventario de producción de las apps (Web no tenía Slider) |
