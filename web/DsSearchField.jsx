// DsSearchField — el SearchField del DSDD en web (fuente/componentes/search-field). Las props salen de
// search-field.web.md («Cómo se llama cada parte del contrato»): un form con role="search" y aria-label=data.label
// es el punto de referencia de búsqueda; el input es type="search" con enterKeyHint="search". La lupa es decorativa,
// siempre visible. El botón de borrar aparece con texto y nunca con disabled. El botón de buscar es un DsButton primary
// de la misma talla, encajado a la derecha de la caja.
// Escape vacía el campo y emite onValueChange(''); Intro con texto vacío no envía.
// events.onSubmit recibe el texto recortado; no se emite si está vacío tras recortar.
import React, { forwardRef, useId, useRef, useState } from 'react'
import { chakra, useSlotRecipe } from '@chakra-ui/react'
import { Icono } from './iconos.jsx'
import { DsButton } from './DsButton.jsx'

export const DsSearchField = forwardRef(function DsSearchField(props, ref) {
  const {
    label, size, value, defaultValue = '', onValueChange, onChange, onSubmit,
    placeholder, submitText = 'Buscar', labelHidden = true, showSubmitButton = false,
    disabled = false, hint, clearLabel = 'Borrar búsqueda',
    'data-testid': testId, id: idDado, name = 'q', action, ...resto
  } = props

  const idPropio = useId()
  const id = idDado || `dsdd-busqueda-${idPropio.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const estilos = useSlotRecipe({ key: 'dsddSearchField' })({ size })

  const entrada = useRef(null)
  const [propio, setPropio] = useState(defaultValue)
  const controlado = value !== undefined
  const texto = controlado ? value : propio

  const cambiar = (nuevo) => {
    if (disabled) return
    if (!controlado) setPropio(nuevo)
    onValueChange?.(nuevo)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // No enviar si el texto está vacío o solo tiene espacios (contrato: «Intro no hace nada hasta que hay texto»)
    const recortado = texto.trim()
    if (!recortado) return
    onSubmit?.(recortado)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      // Chrome vacía type="search" por su cuenta y dispara input; prevenimos para controlarlo nosotros
      e.preventDefault()
      if (texto !== '') {
        cambiar('')
        entrada.current?.focus()
      }
    }
  }

  const ids = { pista: `${id}-pista` }
  const describe = hint ? ids.pista : undefined

  return (
    <chakra.form
      role="search" aria-label={label}
      onSubmit={handleSubmit}
      css={estilos.root}
      data-dsdd-busqueda=""
      data-disabled={disabled ? '' : undefined}
      action={action}
      {...resto}
    >
      <chakra.label htmlFor={id} css={estilos.label} data-oculto={labelHidden ? '' : undefined}>
        {label}
      </chakra.label>
      <chakra.div
        css={estilos.box}
        data-con-envio={showSubmitButton ? '' : undefined}
        onMouseDown={(e) => { if (e.target === e.currentTarget) { e.preventDefault(); entrada.current?.focus() } }}>
        <chakra.span css={estilos.icono} aria-hidden="true"><Icono nombre="lupa" /></chakra.span>
        <chakra.input
          ref={(n) => { entrada.current = n; if (typeof ref === 'function') ref(n); else if (ref) ref.current = n }}
          id={id}
          type="search"
          enterKeyHint="search"
          value={texto}
          placeholder={placeholder}
          name={name}
          disabled={disabled}
          aria-label={labelHidden ? label : undefined}
          aria-describedby={describe}
          data-testid={testId}
          css={estilos.input}
          onChange={(e) => { onChange?.(e); cambiar(e.target.value) }}
          onKeyDown={handleKeyDown}
        />
        {!disabled && texto ? (
          <chakra.button
            type="button"
            css={estilos.accion}
            aria-label={clearLabel}
            onClick={() => { cambiar(''); entrada.current?.focus() }}>
            <Icono nombre="borrar" />
          </chakra.button>
        ) : null}
      </chakra.div>
      {showSubmitButton ? (
        <DsButton type="submit" variant="primary" size={size} disabled={disabled} css={estilos.botonBuscar}>
          {submitText}
        </DsButton>
      ) : null}
      {hint ? <chakra.span id={ids.pista} hidden>{hint}</chakra.span> : null}
    </chakra.form>
  )
})
