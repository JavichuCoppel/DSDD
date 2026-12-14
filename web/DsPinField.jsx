// DsPinField — el PinField del DSDD en web (fuente/componentes/pin-field). Las props salen de pin-field.web.md:
// Field.Root lleva required, invalid, readOnly y disabled; un solo input pinta las celdas con la receta.
// La base es un solo input (no PinInput de Chakra): el autocompletado y el pegar funcionan de forma nativa.
// config.type: inputMode="numeric" y pattern="[0-9]*" con numeric; inputMode="text" con alphanumeric (mayúsculas).
// config.mask: las celdas pintan un punto; el input pasa a type="password" para que el lector lo anuncie como oculto.
// config.length llega como texto desde URL params: se parsea con Number() y se acota a [4, 8].
// accessibility.positionLabel: texto fuera de la vista, actualizado con selectionStart, enlazado con aria-describedby.
// Al pegar: se cancela el evento nativo, se sanea y se trunca antes de emitir onValueChange.
// readOnly nativo no frena paste: la guarda está en el handler y en el de onChange.
// onComplete: se emite una vez al llegar a config.length por acción de la persona.
import React, { forwardRef, useId, useRef, useState, useEffect, useCallback } from 'react'
import { Field, Input, chakra, useSlotRecipe } from '@chakra-ui/react'
import { Icono } from './iconos.jsx'

// Sanea la entrada según type: elimina lo no admitido y convierte a mayúsculas si alphanumeric
const sanear = (texto, type) => {
  if (type === 'numeric') return texto.replace(/[^0-9]/g, '')
  // alphanumeric: solo A-Z y 0-9; sin Ñ ni caracteres especiales, como indica el contrato
  return texto.replace(/[^A-Z0-9]/gi, '').toUpperCase()
}

// Parsea la longitud: número entre 4 y 8
const parsearLength = (v) => {
  const n = Number(v)
  if (!Number.isFinite(n) || n < 4) return 4
  if (n > 8) return 8
  return Math.round(n)
}

export const DsPinField = forwardRef(function DsPinField(props, ref) {
  const {
    label, helperText, errorText,
    type = 'numeric', size = 'md', length = 6, mask = false,
    autocomplete, autoComplete = autocomplete ?? 'one-time-code',
    value: valueProp, defaultValue = '', onValueChange, onComplete,
    invalid, readOnly = false, disabled = false,
    hint, positionLabel = 'Posición {posición} de {total}',
    name, 'data-testid': testId, id: idDado, ...resto
  } = props

  const totalCeldas = parsearLength(length)
  const idPropio = useId()
  const id = idDado || `dsdd-pin-${idPropio.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const estilos = useSlotRecipe({ key: 'dsddPinField' })({ size })
  const inputRef = useRef(null)

  // Valor
  const [propio, setPropio] = useState(() => sanear(String(defaultValue || ''), type).slice(0, totalCeldas))
  const controlado = valueProp !== undefined
  const valor = controlado ? sanear(String(valueProp || ''), type).slice(0, totalCeldas) : propio

  // Posición del cursor: celda activa
  const [cursor, setCursor] = useState(0)
  // Rastrear el último valor completo emitido (para onComplete solo una vez)
  const ultimoCompleto = useRef('')

  const conError = !disabled && !readOnly && (invalid ?? false)
  const ids = { ayuda: `${id}-ayuda`, error: `${id}-error`, pista: `${id}-pista`, pos: `${id}-pos` }
  const describe = [
    conError && errorText ? ids.error : helperText ? ids.ayuda : null,
    hint ? ids.pista : null,
    ids.pos,
  ].filter(Boolean).join(' ') || undefined

  // Texto de la posición accesible
  const posIdx = Math.min(cursor, totalCeldas - 1)
  const posTexto = positionLabel
    .replace('{posición}', String(posIdx + 1))
    .replace('{total}', String(totalCeldas))

  // Actualizar la posición del cursor desde el input
  const actualizarCursor = useCallback(() => {
    const inp = inputRef.current
    if (!inp) return
    const pos = inp.selectionStart ?? 0
    setCursor(Math.min(pos, totalCeldas - 1))
  }, [totalCeldas])

  useEffect(() => {
    actualizarCursor()
  }, [valor, actualizarCursor])

  const cambiar = useCallback((nuevo) => {
    const limpio = sanear(nuevo, type).slice(0, totalCeldas)
    if (!controlado) setPropio(limpio)
    onValueChange?.(limpio)
    if (limpio.length === totalCeldas && limpio !== ultimoCompleto.current) {
      ultimoCompleto.current = limpio
      onComplete?.(limpio)
    } else if (limpio.length < totalCeldas) {
      // Si borra de nuevo, reiniciar para poder disparar onComplete cuando vuelva a completar
      ultimoCompleto.current = ''
    }
  }, [type, totalCeldas, controlado, onValueChange, onComplete])

  const manejarChange = useCallback((e) => {
    if (disabled || readOnly) return
    cambiar(e.target.value)
    // Posponer la actualización del cursor hasta que React vuelva a pintar
    setTimeout(actualizarCursor, 0)
  }, [disabled, readOnly, cambiar, actualizarCursor])

  const manejarPaste = useCallback((e) => {
    if (disabled || readOnly) return
    e.preventDefault()
    const pegado = (e.clipboardData || window.clipboardData).getData('text') || ''
    // Sanear y truncar
    const limpio = sanear(pegado.replace(/[\s-]/g, ''), type).slice(0, totalCeldas)
    cambiar(limpio)
    setTimeout(actualizarCursor, 0)
  }, [disabled, readOnly, type, totalCeldas, cambiar, actualizarCursor])

  const manejarKeyUp = useCallback(() => {
    setTimeout(actualizarCursor, 0)
  }, [actualizarCursor])

  const manejarClick = useCallback(() => {
    setTimeout(actualizarCursor, 0)
  }, [actualizarCursor])

  // Poner el foco en el input al pulsar la fila de celdas
  const manejarClickCeldas = useCallback((e) => {
    if (disabled) return
    const inp = inputRef.current
    if (inp && e.target !== inp) {
      inp.focus()
    }
  }, [disabled])

  return (
    <Field.Root
      id={id}
      invalid={conError}
      readOnly={readOnly}
      disabled={disabled}
      css={estilos.root}
      data-dsdd-pin=""
      data-readonly={readOnly ? '' : undefined}
      {...resto}
    >
      <Field.Label css={estilos.label}>{label}</Field.Label>

      <chakra.div
        css={estilos.celdas}
        data-dsdd-pin-cells=""
        onClick={manejarClickCeldas}
      >
        {/* Celdas visuales (aria-hidden) */}
        <chakra.div css={estilos.fila} aria-hidden="true">
          {Array.from({ length: totalCeldas }).map((_, i) => {
            const char = valor[i] ?? ''
            const esCelda = !disabled && !readOnly && i === Math.min(cursor, valor.length)
            return (
              <chakra.div
                key={i}
                css={estilos.celda}
                data-active={esCelda ? '' : undefined}
              >
                <chakra.span css={estilos.valor}>
                  {char ? (mask ? '•' : char) : ''}
                </chakra.span>
              </chakra.div>
            )
          })}
        </chakra.div>

        {/* Input real (transparente, encima de las celdas) */}
        <Input
          ref={(n) => {
            inputRef.current = n
            if (typeof ref === 'function') ref(n)
            else if (ref) ref.current = n
          }}
          css={estilos.input}
          type={mask ? 'password' : 'text'}
          inputMode={type === 'numeric' ? 'numeric' : 'text'}
          pattern={type === 'numeric' ? '[0-9]*' : undefined}
          autoCapitalize={type === 'alphanumeric' ? 'characters' : 'none'}
          autoComplete={autoComplete}
          value={valor}
          maxLength={totalCeldas}
          name={name}
          readOnly={readOnly}
          disabled={disabled}
          aria-describedby={describe}
          data-testid={testId}
          onChange={manejarChange}
          onPaste={manejarPaste}
          onKeyUp={manejarKeyUp}
          onClick={manejarClick}
          onSelect={actualizarCursor}
        />
      </chakra.div>

      {/* Texto de posición accesible (fuera de la vista) */}
      <chakra.span id={ids.pos} hidden>{posTexto}</chakra.span>

      {conError && errorText ? (
        <Field.ErrorText id={ids.error} css={estilos.error}>
          <Icono nombre="error" />{errorText}
        </Field.ErrorText>
      ) : helperText ? (
        <Field.HelperText id={ids.ayuda} css={estilos.ayuda}>{helperText}</Field.HelperText>
      ) : null}
      {hint ? <chakra.span id={ids.pista} hidden>{hint}</chakra.span> : null}
    </Field.Root>
  )
})
