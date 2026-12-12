// DsCountdown — el Countdown del DSDD en web (fuente/componentes/countdown). Las props salen de countdown.web.md:
// data.endsAt (obligatorio, ISO 8601), data.label, data.endedText; config.variant, config.size, config.seconds,
// config.pausable; bindings.paused + events.onPausedChange; events.onEnd.
// La cuenta regresiva tiene role="timer" (aria-live="off"): no anuncia cada tic; los lectores leen el texto
// oculto actualizado cada minuto. endedText se pinta en un role="status" vacío desde el inicio.
// Pausa el tic de la pantalla, no el plazo real: al reanudar, salta al tiempo que falta de verdad.
import React, { forwardRef, useEffect, useMemo, useRef, useState } from 'react'
import { chakra, useSlotRecipe, VisuallyHidden } from '@chakra-ui/react'
import { DsIconButton } from './DsIconButton.jsx'

const ahora = () => Date.now()

// Convierte un número de milisegundos en unidades a mostrar.
// La última unidad se redondea hacia arriba para que nunca aparezca «0 segundos» antes de terminar.
function partesDeTiempo(ms, seconds) {
  const s = Math.max(0, Math.ceil(ms / 1000))
  const conSegs = seconds === 'always' || (seconds !== 'never' && s < 3600)
  const lista = s >= 86400 ? ['d', 'h', 'm'] : s >= 3600 ? ['h', 'm'] : ['m']
  if (conSegs) lista.push('s')
  const tam = { d: 86400, h: 3600, m: 60, s: 1 }
  const ult = lista[lista.length - 1]
  let resto = Math.ceil(s / tam[ult]) * tam[ult]
  const out = []
  for (const u of lista) {
    const v = Math.floor(resto / tam[u])
    resto -= v * tam[u]
    out.push({ valor: v, unidad: u })
  }
  return out
}

// Texto accesible en palabras: "2 horas, 3 minutos y 15 segundos"
function enPalabras(unidades) {
  const nombres = { d: ['día', 'días'], h: ['hora', 'horas'], m: ['minuto', 'minutos'], s: ['segundo', 'segundos'] }
  const partes = unidades.map((u) => `${u.valor} ${nombres[u.unidad][u.valor === 1 ? 0 : 1]}`)
  if (partes.length === 1) return partes[0]
  return partes.slice(0, -1).join(', ') + ' y ' + partes[partes.length - 1]
}

// Nombre corto de cada unidad: "d" → "días", etc.
const NOMBRES_CORTOS = { d: 'días', h: 'h', m: 'min', s: 'seg' }

// Icono Pausa (SVG inline provisional — no existe en la biblioteca del DSDD CDS-T16)
function IconoPausa() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" width="1em" height="1em">
      <path d="M7 4.5h3.5v15H7zM13.5 4.5H17v15h-3.5z" />
    </svg>
  )
}

// Icono Reanudar (SVG inline provisional — no existe en la biblioteca del DSDD CDS-T16)
function IconoReanudar() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" width="1em" height="1em">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

const MAX_TIMEOUT = 2147483647 // 2^31-1 ms (~24,8 días): límite de setTimeout

export const DsCountdown = forwardRef(function DsCountdown(props, ref) {
  const {
    endsAt,
    label,
    endedText,
    variant = 'boxed',
    size = 'md',
    seconds = 'last-hour',
    pausable = true,
    paused = false,
    onPausedChange,
    onEnd,
    pauseLabel = 'Pausar la cuenta regresiva',
    resumeLabel = 'Reanudar la cuenta regresiva',
    'data-testid': testId,
    ...resto
  } = props

  const fin = useMemo(() => new Date(endsAt).getTime(), [endsAt])

  const [ahora_, setAhora] = useState(() => ahora())
  const onEndLlamado = useRef(false)

  const terminada = ahora_ >= fin

  // Al reanudar, saltar al tiempo real actual
  useEffect(() => {
    if (!paused) setAhora(ahora())
  }, [paused])

  // Tic de pantalla: cada segundo si hay segundos, cada minuto si no, o al inicio del próximo minuto
  useEffect(() => {
    if (paused || terminada) return
    const faltaMs = fin - ahora()
    const unidades = partesDeTiempo(Math.max(0, faltaMs), seconds)
    const conSegs = unidades.some((u) => u.unidad === 's')
    const delay = conSegs ? 1000 : 60000 - (ahora() % 60000)
    const t = setTimeout(() => setAhora(ahora()), Math.max(10, delay))
    return () => clearTimeout(t)
  }, [ahora_, paused, terminada, fin, seconds])

  // Reajustar al volver de otra pestaña
  useEffect(() => {
    const sincronizar = () => { if (!paused) setAhora(ahora()) }
    document.addEventListener('visibilitychange', sincronizar)
    return () => document.removeEventListener('visibilitychange', sincronizar)
  }, [paused])

  // onEnd: programado hasta endsAt sin importar el estado de pausa
  useEffect(() => {
    onEndLlamado.current = false
    let t
    const programar = () => {
      const faltaMs = fin - ahora()
      if (faltaMs <= 0) {
        if (!onEndLlamado.current) { onEndLlamado.current = true; onEnd?.() }
        setAhora(ahora())
        return
      }
      const delay = Math.min(faltaMs, MAX_TIMEOUT)
      t = setTimeout(() => { programar() }, delay)
    }
    programar()
    return () => clearTimeout(t)
  }, [fin]) // eslint-disable-line react-hooks/exhaustive-deps

  const unidades = terminada ? [] : partesDeTiempo(Math.max(0, fin - ahora_), seconds)

  // Para inline: eliminar ceros iniciales (días=0, horas=0…)
  const unidadesMostradas = variant === 'inline'
    ? unidades.slice(unidades.findIndex((u) => u.valor > 0 || u === unidades[unidades.length - 1]))
    : unidades

  // Texto accesible actualizado cada minuto (el role="timer" no anuncia tics)
  const textoAccesible = terminada
    ? (endedText || '')
    : `${label}: ${enPalabras(unidades)}`

  const estilos = useSlotRecipe({ key: 'dsddCountdown' })({ variant, size })

  return (
    <chakra.div ref={ref} data-dsdd-countdown="" data-testid={testId} {...resto}>
      {/* role="status": siempre en el DOM (vacío al inicio); se llena al terminar → anuncia educadamente */}
      <chakra.span role="status" aria-atomic="true" style={{ position: 'absolute', width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0,0,0,0)', whiteSpace: 'nowrap', border: 0 }}>
        {terminada && endedText ? endedText : ''}
      </chakra.span>

      {/* El contador principal: role="timer" tiene aria-live="off", no anuncia tics */}
      <chakra.div
        css={estilos.container}
        role="timer"
        aria-hidden={terminada && !!endedText ? true : undefined}
        data-variant={variant}
        data-size={size}
      >
        <VisuallyHidden aria-live="off">{textoAccesible}</VisuallyHidden>

        <chakra.span css={estilos.label} aria-hidden="true" data-dsdd-countdown-label="">{label}</chakra.span>

        <chakra.div css={estilos.unitsRow}>
          <chakra.div css={estilos.units} aria-hidden="true">
            {terminada ? null : unidadesMostradas.map((u) => (
              <chakra.div key={u.unidad} css={estilos.unit} data-dsdd-countdown-unit="">
                <chakra.span css={estilos.value} data-dsdd-countdown-value="">
                  {variant === 'boxed' ? String(u.valor).padStart(2, '0') : u.valor}
                </chakra.span>
                <chakra.span css={estilos.unitLabel} data-dsdd-countdown-unit-label="">
                  {NOMBRES_CORTOS[u.unidad]}
                </chakra.span>
              </chakra.div>
            ))}
          </chakra.div>

          {pausable && !terminada && (
            <DsIconButton
              variant="tertiary-neutral"
              size="sm"
              aria-label={paused ? resumeLabel : pauseLabel}
              data-dsdd-countdown-pause=""
              onClick={() => onPausedChange?.(!paused)}
            >
              {paused ? <IconoReanudar /> : <IconoPausa />}
            </DsIconButton>
          )}
        </chakra.div>
      </chakra.div>
    </chakra.div>
  )
})
