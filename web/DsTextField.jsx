// DsTextField — el TextField del DSDD en web (fuente/componentes/text-field). Las props salen de text-field.web.md («Cómo se llama
// cada parte del contrato»): Field.Root de Chakra lleva required, invalid, readOnly y disabled; la etiqueta, la ayuda y el error son
// Field.Label, Field.HelperText y Field.ErrorText. bindings.value es `value` y events.onValueChange, `onValueChange(texto)`; el
// `onChange` nativo sigue llegando con el evento.
import React, { forwardRef, useId, useRef, useState } from 'react'
import { Field, Input, chakra, useSlotRecipe } from '@chakra-ui/react'
import { Icono } from './iconos.jsx'

const NATIVO = { text: 'text', email: 'email', tel: 'tel', url: 'url', password: 'password', currency: 'text' }
const TECLADO = { email: 'email', tel: 'tel', url: 'url', currency: 'decimal' }
const PESOS = new Intl.NumberFormat('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

// validation del contrato: required, minLength y pattern, al salir del campo; pone state.invalid
function comprobar(valor, { required, minLength, pattern }) {
  if (required && valor.trim() === '') return false
  if (valor !== '' && minLength && valor.length < minLength) return false
  if (valor !== '' && pattern && !casaPatron(pattern, valor)) return false
  return true
}
// Un pattern mal escrito no revienta la página: el navegador lo ignora (HTML, atributo pattern), y aquí igual, con un aviso
function casaPatron(pattern, valor) {
  try { return new RegExp(`^(?:${pattern})$`, 'v').test(valor) } catch {
    if (typeof console !== 'undefined') console.warn(`[DSDD] DsTextField: pattern «${pattern}» no es una expresión válida; se ignora.`)
    return true
  }
}

export const DsTextField = forwardRef(function DsTextField(props, ref) {
  const {
    label, type = 'text', size, value, defaultValue = '', onValueChange, onChange, onBlur, onFocus,
    placeholder, helperText, errorText, leadingIcon, trailingIcon, prefix, suffix,
    clearable = false, showCounter = false, required = false, minLength, maxLength, pattern, autoComplete, name,
    invalid, readOnly = false, disabled = false, hint, clearLabel = 'Borrar', showPasswordLabel = 'Mostrar contraseña',
    'data-testid': testId, id: idDado, ...resto
  } = props
  const idPropio = useId(), id = idDado || `dsdd-campo-${idPropio.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const estilos = useSlotRecipe({ key: 'dsddTextField' })({ size })
  const entrada = useRef(null)
  const [propio, setPropio] = useState(defaultValue)
  const controlado = value !== undefined, texto = controlado ? value : propio
  const [tocado, setTocado] = useState(false), [enFoco, setEnFoco] = useState(false), [visible, setVisible] = useState(false)

  // disabled anula invalid y readOnly; readOnly anula invalid (overrides del contrato)
  const valida = comprobar(texto, { required, minLength, pattern })
  const conError = !disabled && !readOnly && (invalid ?? (tocado && !valida))
  const cambiar = (nuevo) => {
    if (disabled || readOnly) return
    if (!controlado) setPropio(nuevo)
    onValueChange?.(nuevo)
  }
  const moneda = type === 'currency'
  // currency: el valor es el importe sin formato; se pinta con formato al salir y sin él al escribir (text-field.web.md, «Reglas»)
  const mostrado = moneda && !enFoco && texto !== '' && !Number.isNaN(Number(texto)) ? PESOS.format(Number(texto)) : texto

  const ids = { ayuda: `${id}-ayuda`, error: `${id}-error`, contador: `${id}-contador`, pista: `${id}-pista` }
  const contador = showCounter && maxLength
  const describe = [conError && errorText ? ids.error : helperText ? ids.ayuda : null, contador ? ids.contador : null, hint ? ids.pista : null]
    .filter(Boolean).join(' ') || undefined
  const conBorrar = clearable && texto !== '' && !disabled && !readOnly && type !== 'password'
  const conOjo = type === 'password' && !disabled
  const antes = prefix ?? (moneda ? '$' : null)

  return (
    <Field.Root id={id} required={required} invalid={conError} readOnly={readOnly} disabled={disabled} css={estilos.root}
      data-dsdd-campo="" data-readonly={readOnly ? '' : undefined} {...resto}>
      <Field.Label css={estilos.label}>{label}{required ? <Field.RequiredIndicator css={estilos.indicador} /> : null}</Field.Label>
      <chakra.div css={estilos.box} onMouseDown={(e) => { if (e.target === e.currentTarget) { e.preventDefault(); entrada.current?.focus() } }}>
        {leadingIcon ? <chakra.span css={estilos.icono} aria-hidden="true">{leadingIcon}</chakra.span> : null}
        {antes ? <chakra.span css={estilos.afijo} aria-hidden="true">{antes}</chakra.span> : null}
        <Input
          ref={(n) => { entrada.current = n; if (typeof ref === 'function') ref(n); else if (ref) ref.current = n }}
          css={estilos.input} type={type === 'password' && visible ? 'text' : NATIVO[type]} inputMode={TECLADO[type]}
          value={mostrado} placeholder={placeholder} name={name} autoComplete={autoComplete}
          minLength={minLength} maxLength={maxLength} pattern={pattern} aria-describedby={describe} data-testid={testId}
          onChange={(e) => {
            onChange?.(e)
            const v = e.target.value
            if (moneda && !/^\d*\.?\d{0,2}$/.test(v)) return
            cambiar(v)
          }}
          onFocus={(e) => { setEnFoco(true); onFocus?.(e) }}
          onBlur={(e) => { setEnFoco(false); setTocado(true); onBlur?.(e) }}
        />
        {suffix ? <chakra.span css={estilos.afijo} aria-hidden="true">{suffix}</chakra.span> : null}
        {conBorrar ? (
          <chakra.button type="button" css={estilos.accion} aria-label={clearLabel}
            onClick={() => { cambiar(''); entrada.current?.focus() }}><Icono nombre="borrar" /></chakra.button>
        ) : null}
        {conOjo ? (
          <chakra.button type="button" css={estilos.accion} aria-pressed={visible}
            aria-label={visible ? 'Ocultar contraseña' : showPasswordLabel} onClick={() => setVisible((x) => !x)}>
            <Icono nombre="contrasena" />
          </chakra.button>
        ) : null}
        {trailingIcon ? <chakra.span css={estilos.icono} aria-hidden="true">{trailingIcon}</chakra.span> : null}
      </chakra.div>
      {conError && errorText ? (
        <Field.ErrorText id={ids.error} css={estilos.error}><Icono nombre="error" />{errorText}</Field.ErrorText>
      ) : helperText ? <Field.HelperText id={ids.ayuda} css={estilos.ayuda}>{helperText}</Field.HelperText> : null}
      {contador ? <chakra.span id={ids.contador} css={estilos.contador}>{`${texto.length}/${maxLength}`}</chakra.span> : null}
      {hint ? <chakra.span id={ids.pista} hidden>{hint}</chakra.span> : null}
    </Field.Root>
  )
})
