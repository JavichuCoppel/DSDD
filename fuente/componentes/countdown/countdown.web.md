---
# BORRADOR (28/11/2026, CDS-T58). Lo propio de web; el contrato común está en countdown.contrato.json y la guía en countdown.guia.md.
component: countdown
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 28/11/2026
    base: Componente propio, DsCountdown, sobre Box y HStack de Chakra UI v3 con una receta del DS; la pausa es DsIconButton
---

# Countdown · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en la raíz de `DsCountdown` |
| `data.endsAt` | `endsAt`, un texto ISO 8601 que `DsCountdown` pasa a `Date` |
| `data.label` | `label` |
| `data.endedText` | `endedText` |
| `bindings.paused` | `paused` |
| `config.variant` | `variant` de la receta (`boxed`, `inline`) |
| `config.size` | `size` de la receta (`md`, `lg`) |
| `config.seconds` | `seconds` (`last-hour`, `always`, `never`) |
| `config.pausable` | `pausable` |
| `accessibility.pauseLabel` | `aria-label` del `DsIconButton` de la pausa mientras la cuenta se actualiza (`paused` en `false`) |
| `accessibility.resumeLabel` | `aria-label` del `DsIconButton` de la pausa mientras está detenida (`paused` en `true`) |
| `events.onPausedChange` | `onPausedChange` |
| `events.onEnd` | `onEnd` |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `now` | `() => number` | `Date.now` | La hora de referencia, para que los tests y Storybook fijen el reloj; en producción no se toca. |

## Variantes

| Variante | Chakra UI |
|---|---|
| `boxed` | `Stack` con la etiqueta encima y un `HStack` de cajas con `flexWrap="wrap"`; cada caja, un `Box` con `display="grid"` y la cifra encima del nombre de la unidad. Las cajas comparten ancho con `display: grid` y `grid-auto-columns: 1fr` en el `HStack`. |
| `inline` | Un `Text` en línea: la etiqueta, la cuenta (cifras en `countdown.inline.value-font-weight`) y la pausa detrás. |

## Área táctil y texto

- La pausa es un IconButton `sm`: su área táctil, 32 × 32 px, supera los 24 de WCAG 2.5.8.
- Lo demás no se pulsa y no tiene área.
- Las cifras usan `font-variant-numeric: tabular-nums`, para que la cuenta no baile al cambiar.
- El texto crece con el tamaño de letra del navegador; las cajas crecen con él y pasan a la línea siguiente sin partir una unidad.

## Reglas de la plataforma

- Los colores, las tipografías y las medidas salen de la receta del DS, que lee los tokens `countdown.*`; la pausa, de los del IconButton.
- El tiempo que falta se calcula con `endsAt - now()` en cada tic, nunca restando a un contador: así no se desvía si la pestaña se duerme.
  El tic es de un segundo si se ven los segundos y, si no, se alinea con el cambio de minuto.
- Cuando la pestaña no está a la vista (`document.visibilityState`), no se pinta; al volver, se recalcula.
- Con `paused`, el tic se detiene; `onEnd` sigue programado con un `setTimeout` hasta `endsAt`.
- Las cifras cambian sin transición, también con `prefers-reduced-motion`.
- Con colores forzados (`forced-colors`), las cajas llevan un borde de `CanvasText` para que no se pierdan.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `timer`

**Interacción con teclado**

- La pausa es el único elemento que recibe el foco; Enter o Espacio la activan.

**Lector de pantalla**

- La raíz lleva `role="timer"`, que tiene `aria-live="off"`: no se anuncia al cambiar. Su contenido para el lector es un texto oculto con la
  etiqueta y el tiempo en palabras («Termina en 2 días, 8 horas y 24 minutos»), que se reescribe una vez por minuto; las cajas y las
  abreviaturas llevan `aria-hidden="true"`.
- `endedText` se pinta en un `role="status"` que ya existe vacío en la página: así se anuncia una vez, de forma educada.

**Atributos ARIA**

- `role="timer"`, `aria-hidden` en las cajas y `role="status"` en el texto del final.
- El `aria-label` de la pausa cambia con `paused`; no lleva `aria-pressed`, porque no es un botón de alternar.

## Código

> **Ejemplos de referencia, sin compilar.**

### Uso

```
import { DsCountdown } from './DsCountdown'

<DsCountdown
  data-testid="hot-sale-countdown"
  variant="boxed"
  label="Termina en"
  endsAt="2026-12-01T23:59:00-06:00"
  endedText="La oferta terminó"
  paused={pausada}
  onPausedChange={setPausada}
  onEnd={() => setOfertaVigente(false)}
/>
```

### Componente

```
import { Box, HStack, Stack, Text } from '@chakra-ui/react'
import { DsIconButton } from './DsIconButton'
// Iconos de la biblioteca del DSDD. Cómo llegan al código: PENDIENTE
import { IconPause, IconPlay } from './iconos'
import { partes, enPalabras } from './cuenta' // partes(ms, seconds) da [{ valor, unidad }] con el redondeo hacia arriba de la guía

export function DsCountdown({ endsAt, label, endedText, variant = 'boxed', size = 'md', seconds = 'last-hour', pausable = true,
  paused = false, onPausedChange, onEnd, pauseLabel = 'Pausar la cuenta regresiva', resumeLabel = 'Reanudar la cuenta regresiva', now = Date.now, ...resto }) {
  const fin = React.useMemo(() => Date.parse(endsAt), [endsAt])
  const [ahora, setAhora] = React.useState(now())
  const falta = Math.max(0, fin - ahora), terminada = falta === 0
  React.useEffect(() => {
    if (paused || terminada) return
    const conSegundos = partes(falta, seconds).some((p) => p.unidad === 'seg')
    const t = setTimeout(() => setAhora(now()), conSegundos ? 1000 : 60000 - (now() % 60000))
    return () => clearTimeout(t)
  }, [ahora, paused, terminada])
  React.useEffect(() => { const t = setTimeout(() => { setAhora(now()); onEnd?.() }, Math.max(0, fin - now())); return () => clearTimeout(t) }, [fin])
  const unidades = partes(falta, seconds)
  return (
    <Box data-countdown {...resto}>
      <Box role="status">{terminada && endedText ? <Text>{endedText}</Text> : null}</Box>
      {!(terminada && endedText) && (
        <Stack direction={variant === 'inline' ? 'row' : 'column'} role="timer">
          <Text className="ds-visually-hidden">{`${label} ${enPalabras(unidades)}`}</Text>
          <Text aria-hidden>{label}</Text>
          <HStack aria-hidden className={`ds-countdown-${variant}`}>
            {unidades.map((u) => (
              <Box key={u.unidad} className="ds-countdown-unit">
                <span className="ds-countdown-value">{variant === 'boxed' ? String(u.valor).padStart(2, '0') : u.valor}</span>
                <span className="ds-countdown-unit-label">{u.unidad}</span>
              </Box>
            ))}
          </HStack>
          {pausable && (
            <DsIconButton variant="tertiary-neutral" size="sm" label={paused ? resumeLabel : pauseLabel}
              icon={paused ? <IconPlay /> : <IconPause />} onClick={() => onPausedChange?.(!paused)} />
          )}
        </Stack>
      )}
    </Box>
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 28/11/2026 | Beta | Primera versión, desde el Timer de Web (versiones 1.0 y 2.1 de producción) |
