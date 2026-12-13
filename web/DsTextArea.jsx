// DsTextArea — el TextArea del DSDD en web (fuente/componentes/text-area). Las props salen de text-area.web.md
// («Cómo se llama cada parte del contrato»): Field.Root lleva required, invalid, readOnly y disabled; la etiqueta,
// la ayuda y el error son Field.Label, Field.HelperText y Field.ErrorText. bindings.value es `value` y
// events.onValueChange, `onValueChange(texto)`; el `onChange` nativo también llega con el evento.
// La caja crece automáticamente con autoresize (Ark-UI + @zag-js/auto-resize): el alto mínimo viene de `rows`
// (atributo nativo que autoresize observa) y el máximo de `maxRows` (via CSS calc con --ta-rows/--ta-max-rows).
import React, { forwardRef, useId, useRef, useState } from 'react'
import { Field, Textarea, chakra, useSlotRecipe } from '@chakra-ui/react'
import { Icono } from './iconos.jsx'

function validar(valor, { required, minLength }) {
  if (required && valor.trim() === '') return false
  if (valor !== '' && minLength && valor.length < minLength) return false
  return true
}

export const DsTextArea = forwardRef(function DsTextArea(props, ref) {
  const {
    label, size, value, defaultValue = '', onValueChange, onChange, onBlur, onFocus,
    placeholder, helperText, errorText, showCounter = false, required = false,
    minLength, maxLength, rows = 3, maxRows = 6,
    invalid, readOnly = false, disabled = false, hint,
    'data-testid': testId, id: idDado, name, ...resto
  } = props

  const idPropio = useId()
  const id = idDado || `dsdd-area-${idPropio.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const estilos = useSlotRecipe({ key: 'dsddTextArea' })({ size })

  const entrada = useRef(null)
  const [propio, setPropio] = useState(defaultValue)
  const controlado = value !== undefined
  const texto = controlado ? value : propio
  const [tocado, setTocado] = useState(false)

  // disabled anula invalid y readOnly; readOnly anula invalid (overrides del contrato)
  const valida = validar(texto, { required, minLength })
  const conError = !disabled && !readOnly && (invalid ?? (tocado && !valida))

  const cambiar = (nuevo) => {
    if (disabled || readOnly) return
    if (!controlado) setPropio(nuevo)
    onValueChange?.(nuevo)
  }

  const filas = typeof rows === 'number' && rows > 0 ? rows : 3
  const filasMax = typeof maxRows === 'number' && maxRows >= filas ? maxRows : Math.max(filas, 6)

  const ids = { ayuda: `${id}-ayuda`, error: `${id}-error`, contador: `${id}-contador`, pista: `${id}-pista` }
  const contador = showCounter && maxLength
  const describe = [
    conError && errorText ? ids.error : helperText ? ids.ayuda : null,
    contador ? ids.contador : null,
    hint ? ids.pista : null,
  ].filter(Boolean).join(' ') || undefined

  return (
    <Field.Root id={id} required={required} invalid={conError} readOnly={readOnly} disabled={disabled}
      css={estilos.root} data-dsdd-area=""
      data-readonly={readOnly ? '' : undefined} {...resto}>
      <Field.Label css={estilos.label}>
        {label}
        {required ? <Field.RequiredIndicator css={estilos.indicador} /> : null}
      </Field.Label>
      <chakra.div css={estilos.box}
        // Pulsar en la caja pero fuera del textarea enfoca el textarea
        onMouseDown={(e) => { if (e.target === e.currentTarget) { e.preventDefault(); entrada.current?.focus() } }}
        // Las variables CSS --ta-rows y --ta-max-rows controlan el alto mínimo y máximo del textarea
        style={{ '--ta-rows': filas, '--ta-max-rows': filasMax }}>
        <Textarea
          ref={(n) => { entrada.current = n; if (typeof ref === 'function') ref(n); else if (ref) ref.current = n }}
          css={estilos.textarea}
          autoresize
          rows={filas}
          value={texto}
          placeholder={placeholder}
          name={name}
          maxLength={maxLength}
          minLength={minLength}
          aria-describedby={describe}
          data-testid={testId}
          onChange={(e) => { onChange?.(e); cambiar(e.target.value) }}
          onFocus={(e) => { onFocus?.(e) }}
          onBlur={(e) => { setTocado(true); onBlur?.(e) }}
        />
      </chakra.div>
      {conError && errorText ? (
        <Field.ErrorText id={ids.error} css={estilos.error}>
          <Icono nombre="error" />{errorText}
        </Field.ErrorText>
      ) : helperText ? (
        <Field.HelperText id={ids.ayuda} css={estilos.ayuda}>{helperText}</Field.HelperText>
      ) : null}
      {contador ? (
        <chakra.span id={ids.contador} css={estilos.contador}>{`${texto.length}/${maxLength}`}</chakra.span>
      ) : null}
      {hint ? <chakra.span id={ids.pista} hidden>{hint}</chakra.span> : null}
    </Field.Root>
  )
})
