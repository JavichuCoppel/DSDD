---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en progress-bar.contrato.json y la guía en progress-bar.guia.md.
component: progress-bar
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.1
    updated: 15/12/2026
    base: DsProgressBar de @coppel/dsdd/componentes, un chakra.div con rol progressbar y una slotRecipe propia del DS
---

# ProgressBar · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsProgressBar` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en la raíz |
| `data.label` | Prop `label`: pinta el texto de etiqueta visible y activa `aria-labelledby` al `<span>` con ese texto |
| `data.valueText` | Prop `valueText`: sustituye el porcentaje calculado en el texto del valor y en `aria-valuetext` |
| `data.value` | Prop `value` (número, 0 a `max`); se satura en `[0, max]` |
| `config.size` | Prop `size` (`sm` / `md` / `lg`); controla el grosor de la barra con `progress-bar.size.<tamaño>.height` |
| `config.showValue` | Prop `showValue` (boolean): pinta o suprime el texto del valor en la cabecera |
| `config.max` | Prop `max` (número, por defecto 100): va a `aria-valuemax` |
| `state.indeterminate` | Prop `indeterminate` (boolean): anula `aria-valuenow` / `aria-valuemin` / `aria-valuemax` y activa la animación de desplazamiento |
| `accessibility.label` | Prop `aria-label`: se aplica al elemento raíz cuando no hay `label` visible |

## Solo en esta plataforma

- El relleno avanza desde el inicio de la línea (`inset-inline-start`): en un idioma que se lee de derecha a izquierda el avance es automático sin cambiar nada.
- La pista, el hueco y la marca de fin no existen en Chakra UI; los pinta la slot recipe `dsddProgressBar`.

## Estados

- **Determinada:** el ancho del relleno refleja `var(--ds-pb-pct)`, calculado en JSX como `Math.round((value / max) * 100)%`.
- **Indeterminada:** el tramo de relleno (40 % de la barra) se desplaza con la animación `dsddDeslizar` durante `progress-bar.loop-duration`.
- **«Reducir movimiento» (determinada):** el relleno salta a su largo nuevo, sin transición.
- **«Reducir movimiento» (indeterminada):** el tramo queda quieto en el centro y pulsa con `dsddPulso` (opacidad), en vez de desplazarse.

## Área táctil y texto

- No es interactivo: no tiene área táctil.
- La etiqueta y el valor heredan el tamaño de letra del contexto; si no caben en una línea la etiqueta pasa a dos y el valor se queda a la derecha.

## Reglas de la plataforma

- Colores y medidas vienen de tokens `progress-bar.*`; nunca valores sueltos en el componente.
- Ocupa el ancho de su contenedor (`width: 100%`). La medida del máster de Figma no se traslada.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `progressbar`.

**Lector de pantalla**

- El elemento raíz lleva `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax` con `config.max` y `aria-valuenow` con el valor calculado. En el estado indeterminado no lleva ninguno de los tres.
- Con `data.valueText`, `aria-valuetext` sustituye el anuncio numérico: el lector dice «Paso 2 de 4» en vez de «50%».
- El nombre sale de `aria-labelledby` (cuando hay `label` visible) o de `aria-label` (con `accessibility.label`). Sin ninguno de los dos la barra carece de nombre accesible.
- No es una región viva: un cambio de valor no se anuncia automáticamente. El resultado al terminar lo dice otro componente.
- El relleno y la marca de fin tienen 3:1 sobre las superficies en Coppel Light y Coppel Dark; la tabla de contraste está en la guía.

**Atributos ARIA**

- `role="progressbar"` · `aria-valuemin` · `aria-valuemax` · `aria-valuenow` · `aria-valuetext` · `aria-labelledby` o `aria-label`.

## Código

### Determinada

```jsx
import { DsProgressBar } from '@coppel/dsdd/componentes'

<DsProgressBar label="Subiendo tu identificación" value={60} />
<DsProgressBar label="Elige cómo quieres pagar" value={2} max={4} valueText="Paso 2 de 4" />
```

### Indeterminada

```jsx
<DsProgressBar label="Validando tu solicitud" indeterminate />
```

### Tamaños

```jsx
<DsProgressBar size="sm" label="Pequeña" value={40} />
<DsProgressBar size="md" label="Mediana" value={40} />
<DsProgressBar size="lg" label="Grande" value={40} />
```

### Sin etiqueta visible

```jsx
{/* Sin label: usa aria-label como nombre accesible */}
<DsProgressBar aria-label="Progreso de carga" value={40} />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 10/12/2026 | Beta | Componente implementado (`DsProgressBar`): slot recipe `dsddProgressBar`, JSX con `useId` para aria-labelledby, inline style `--ds-pb-pct`, track y stop solo cuando `pct < 100`; historia `Variantes` con uso sin etiqueta visible |
| 0.3.1 | 15/12/2026 | Beta | Los ejemplos de «Código» son los del componente del paquete: ya no llevan el aviso de que eran solo de referencia |
