// DsNumberField — el NumberField del DSDD en web (fuente/componentes/number-field). Las props salen de number-field.web.md.
// NumberInput.Root de Chakra (zag-js) maneja el spinbutton: role, aria-valuenow/min/max, flechas de teclado y botones.
// Field.Root envuelve todo para: label (with for→input), Field.HelperText y Field.ErrorText.
// config.buttons sides: dec-botón | input | inc-botón. config.buttons end: input | flechas apiladas.
// config.removable: en el mínimo, dec-botón → papelera que emite onRemove.
// state.warning: data-warning en NumberInput.Root; warningText reemplaza helperText.
// Entradas límite: min > max → se invierten silenciosamente. step ≤ 0 → 1. value = NaN → sin onValueChange.
// DOM en sides-mode: input primero (para PISTA), botones con CSS order para posición visual.
import React, { forwardRef, useId, useRef, useState } from 'react'
import { Field, NumberInput, chakra, useSlotRecipe } from '@chakra-ui/react'
import { Icono } from './iconos.jsx'

// Normaliza un valor numérico: acepta number y string numérico; devuelve NaN si no es número válido
const toNum = (v) => { const n = Number(v); return Number.isFinite(n) ? n : NaN }

export const DsNumberField = forwardRef(function DsNumberField(props, ref) {
  const {
    label, size, buttons = 'sides',
    removable = false, min = 1, max = 50, step = 1,
    value, defaultValue, onValueChange, onRemove,
    onBlur, onFocus,
    helperText, warningText, errorText,
    warning = false, invalid, readOnly = false, disabled = false,
    hint, decrementLabel = 'Disminuir', incrementLabel = 'Aumentar', removeLabel = 'Eliminar',
    name, 'data-testid': testId, id: idDado, required = false, ...resto
  } = props

  const idPropio = useId(), id = idDado || `dsdd-nf-${idPropio.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const estilos = useSlotRecipe({ key: 'dsddNumberField' })({ size })
  const inputRef = useRef(null)

  // Entradas límite: min > max → invertir; step ≤ 0 → 1; normalizar props que llegan como string desde URL params
  const minRaw = toNum(min), maxRaw = toNum(max), stepRaw = toNum(step)
  const minEf = !Number.isNaN(minRaw) ? Math.min(minRaw, !Number.isNaN(maxRaw) ? maxRaw : 50) : 1
  const maxEf = !Number.isNaN(maxRaw) ? Math.max(!Number.isNaN(minRaw) ? minRaw : 1, maxRaw) : 50
  const pasoEf = !Number.isNaN(stepRaw) && stepRaw > 0 ? stepRaw : 1

  // Valor: si value no es número o es NaN, se trata como no controlado.
  // toNum acepta strings numéricos de URL params (Storybook pasa args como string cuando no hay argType number).
  const valueNorm = toNum(value)
  const controlado = value !== undefined && !Number.isNaN(valueNorm)
  const [propio, setPropio] = useState(() => {
    const d = toNum(defaultValue); return !Number.isNaN(d) ? d : minEf
  })
  const valorNum = controlado ? valueNorm : propio
  const valorStr = !Number.isNaN(valorNum) ? String(valorNum) : undefined

  // removable: en el mínimo, dec-botón → papelera (solo en modo sides, no readOnly ni disabled)
  const esEliminar = removable && buttons === 'sides' && !disabled && !readOnly &&
    !Number.isNaN(valorNum) && valorNum <= minEf

  // Validación al salir: fuera de rango → state.invalid (si no viene el prop invalid externo)
  const [tocado, setTocado] = useState(false)
  const fueraRango = !Number.isNaN(valorNum) && (valorNum < minEf || valorNum > maxEf)
  const conError = !disabled && !readOnly && (invalid ?? (tocado && fueraRango))
  // readOnly y disabled suprimen el aviso (el contrato dice que readOnly anula state.warning)
  const conAviso = !disabled && !readOnly && !conError && warning

  const ids = { error: `${id}-error`, ayuda: `${id}-ayuda`, aviso: `${id}-aviso`, pista: `${id}-pista` }
  const describe = [
    conError && errorText ? ids.error : null,
    conAviso && warningText ? ids.aviso : null,
    !conError && !conAviso && helperText ? ids.ayuda : null,
    hint ? ids.pista : null,
  ].filter(Boolean).join(' ') || undefined

  return (
    <Field.Root
      id={id}
      ids={{ errorText: ids.error, helperText: ids.ayuda }}
      required={required}
      invalid={conError}
      readOnly={readOnly}
      disabled={disabled}
      css={estilos.root}
      data-dsdd-nf=""
      {...resto}
    >
      <Field.Label css={estilos.label}>{label}</Field.Label>
      <NumberInput.Root
        css={estilos.box}
        value={valorStr}
        min={minEf}
        max={maxEf}
        step={pasoEf}
        clampValueOnBlur={false}
        invalid={conError}
        readOnly={readOnly}
        disabled={disabled}
        data-warning={conAviso ? '' : undefined}
        onValueChange={(detalles) => {
          const { valueAsNumber } = detalles
          if (!Number.isFinite(valueAsNumber)) return
          if (!controlado) setPropio(valueAsNumber)
          onValueChange?.(valueAsNumber)
        }}
      >
        {/* En sides-mode el input va primero en el DOM (PISTA usa querySelector('button,input')).
            CSS order coloca visualmente: dec(1) → input(2) → inc(3). */}
        <NumberInput.Input
          id={id}
          ref={(n) => { inputRef.current = n; if (typeof ref === 'function') ref(n); else if (ref) ref.current = n }}
          css={estilos.input}
          inputMode="numeric"
          aria-describedby={describe}
          required={required}
          name={name}
          data-testid={testId}
          style={buttons === 'sides' ? { order: 2 } : undefined}
          onBlur={(e) => { setTocado(true); onBlur?.(e) }}
          onFocus={(e) => onFocus?.(e)}
        />
        {!readOnly && buttons === 'sides' && !esEliminar ? (
          <NumberInput.DecrementTrigger css={estilos.boton} style={{ order: 1 }} tabIndex={-1} aria-label={decrementLabel}>
            <Icono nombre="menos" />
          </NumberInput.DecrementTrigger>
        ) : null}
        {!readOnly && buttons === 'sides' && esEliminar ? (
          <chakra.button css={estilos.boton} style={{ order: 1 }} type="button" tabIndex={-1} aria-label={removeLabel}
            onClick={() => onRemove?.()}>
            <Icono nombre="eliminar" />
          </chakra.button>
        ) : null}
        {!readOnly && buttons === 'sides' ? (
          <NumberInput.IncrementTrigger css={estilos.boton} style={{ order: 3 }} tabIndex={-1} aria-label={incrementLabel}>
            <Icono nombre="mas" />
          </NumberInput.IncrementTrigger>
        ) : null}
        {!readOnly && buttons === 'end' ? (
          <NumberInput.Control css={estilos.flechas}>
            <NumberInput.IncrementTrigger css={estilos.flecha} tabIndex={-1} aria-label={incrementLabel}>
              <Icono nombre="subirFlecha" />
            </NumberInput.IncrementTrigger>
            <NumberInput.DecrementTrigger css={estilos.flecha} tabIndex={-1} aria-label={decrementLabel}>
              <Icono nombre="bajarFlecha" />
            </NumberInput.DecrementTrigger>
          </NumberInput.Control>
        ) : null}
      </NumberInput.Root>
      {conAviso && warningText ? (
        <chakra.span id={ids.aviso} css={estilos.aviso} role="status" aria-live="polite">
          <Icono nombre="aviso" />{warningText}
        </chakra.span>
      ) : conError && errorText ? (
        <Field.ErrorText id={ids.error} css={estilos.error}><Icono nombre="error" />{errorText}</Field.ErrorText>
      ) : helperText ? (
        <Field.HelperText id={ids.ayuda} css={estilos.ayuda}>{helperText}</Field.HelperText>
      ) : null}
      {hint ? <chakra.span id={ids.pista} hidden>{hint}</chakra.span> : null}
    </Field.Root>
  )
})
