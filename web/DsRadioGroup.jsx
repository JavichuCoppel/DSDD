// DsRadioGroup — el RadioGroup del DSDD en web (fuente/componentes/radio-group + radio).
// Props del RadioGroup salen del contrato radio-group (data.label/helperText/errorText,
// config.size/orientation/labelHidden/required, state.invalid/disabled, bindings.value,
// events.onValueChange, accessibility.label/hint).
// DsRadioGroup.Radio representa la parte radio (partOf: radio-group): sus props salen
// del contrato radio (data.value/label/helperText, state.invalid/disabled, accessibility.label).
import React, { createContext, useContext, forwardRef, useState, useId } from 'react'
import { chakra, useSlotRecipe, VisuallyHidden, RadioGroup } from '@chakra-ui/react'

// Contexto compartido entre el RadioGroup y sus opciones
const RadioGroupCtx = createContext(null)

// ── DsRadioGroup (el contenedor) ──────────────────────────────────────────
export const DsRadioGroup = forwardRef(function DsRadioGroup(props, ref) {
  const {
    // data
    label: dataLabel,
    helperText,
    errorText,
    // config
    size = 'md',
    orientation = 'vertical',
    labelHidden = false,
    required = false,
    // state
    invalid,
    disabled = false,
    // bindings
    value: valueProp,
    defaultValue,
    onValueChange,
    // accessibility
    'aria-label': ariaLabel,
    hint,
    // form
    name,
    children,
    'data-testid': testId,
    ...resto
  } = props

  // Valor interno para el modo no controlado
  const [interno, setInterno] = useState(defaultValue ?? '')
  const controlado = valueProp !== undefined
  const valor = controlado ? valueProp : interno

  // Validación al enviar: se activa cuando el input nativo dispara «invalid»
  const [intentado, setIntentado] = useState(false)
  const conError = !disabled && (invalid ?? (intentado && required && !valor))

  const uid = useId()
  const helperId = `rg-helper-${uid}`
  const errorId = `rg-error-${uid}`
  const hintId = `rg-hint-${uid}`

  // aria-describedby del Root: helper o error (según estado), más la pista accesible
  const describeParts = [
    !conError && helperText ? helperId : null,
    conError && errorText ? errorId : null,
    hint ? hintId : null,
  ].filter(Boolean)
  const describeIds = describeParts.length ? describeParts.join(' ') : undefined

  const handleValueChange = ({ value }) => {
    if (!controlado) setInterno(value)
    onValueChange?.(value)
  }

  // Se pasa a cada Radio para que lo enlace al evento nativo invalid del input oculto
  const onItemInvalid = () => setIntentado(true)

  const estilos = useSlotRecipe({ key: 'dsddRadioGroup' })({ size, orientation })

  const ctx = { size, orientation, onItemInvalid }

  return (
    <RadioGroupCtx.Provider value={ctx}>
      <RadioGroup.Root
        ref={ref}
        value={valor}
        onValueChange={handleValueChange}
        invalid={conError}
        disabled={disabled}
        required={required}
        orientation={orientation}
        name={name}
        aria-label={ariaLabel}
        // accessibility.label manda sobre la etiqueta visible: sin quitar el aria-labelledby de Ark, el lector no lo oye (tanda T3)
        aria-labelledby={ariaLabel ? null : undefined}
        aria-required={required ? true : undefined}
        aria-describedby={describeIds}
        css={estilos.root}
        data-testid={testId}
        data-dsdd-radio-group=""
        {...resto}
      >
        {/* Leyenda del grupo */}
        {dataLabel && !labelHidden && (
          <RadioGroup.Label css={estilos.legend}>{dataLabel}</RadioGroup.Label>
        )}
        {dataLabel && labelHidden && (
          <VisuallyHidden>
            <RadioGroup.Label>{dataLabel}</RadioGroup.Label>
          </VisuallyHidden>
        )}

        {/* Opciones */}
        <chakra.div css={estilos.options} data-dsdd-radio-options="">
          {children}
        </chakra.div>

        {/* Texto de apoyo o de error (excluyentes) */}
        {!conError && helperText && (
          <chakra.span id={helperId} css={estilos.helper}>{helperText}</chakra.span>
        )}
        {conError && errorText && (
          <chakra.span id={errorId} css={estilos.error} data-dsdd-radio-error="">{errorText}</chakra.span>
        )}

        {/* Pista accesible (oculta visualmente) */}
        {hint && <chakra.span id={hintId} hidden>{hint}</chakra.span>}
      </RadioGroup.Root>
    </RadioGroupCtx.Provider>
  )
})

// ── DsRadioGroup.Radio (una opción; sin historia web propia) ──────────────
const DsRadioGroupRadio = forwardRef(function DsRadioGroupRadio(props, ref) {
  const {
    value,
    label,
    helperText,
    hint,
    invalid: itemInvalid = false,
    disabled: itemDisabled = false,
    'aria-label': itemAriaLabel,
    'data-testid': testId,
    ...resto
  } = props

  const ctx = useContext(RadioGroupCtx)
  if (!ctx) return null
  const { size, orientation, onItemInvalid } = ctx

  const uid = useId()
  const helperId = helperText ? `radio-helper-${uid}` : undefined
  const hintId = hint ? `radio-hint-${uid}` : undefined
  const describe = [helperId, hintId].filter(Boolean).join(' ') || undefined

  const estilos = useSlotRecipe({ key: 'dsddRadioGroup' })({ size, orientation })

  return (
    <RadioGroup.Item
      ref={ref}
      value={value}
      disabled={itemDisabled}
      invalid={itemInvalid}
      css={estilos.item}
      data-testid={testId}
      data-dsdd-radio-item=""
      {...resto}
    >
      {/* Input nativo oculto: maneja teclado, aria-*, validación nativa */}
      <RadioGroup.ItemHiddenInput
        onInvalid={onItemInvalid}
        aria-label={itemAriaLabel}
        aria-labelledby={itemAriaLabel ? null : undefined}
        aria-describedby={describe}
      />

      {/* Control visual (el círculo): obtiene el estado de Zag para pintar con CSS */}
      <RadioGroup.ItemContext>
        {(itemState) => (
          <chakra.span
            aria-hidden="true"
            data-state={itemState.checked ? 'checked' : 'unchecked'}
            data-disabled={itemState.disabled ? '' : undefined}
            data-invalid={itemState.invalid ? '' : undefined}
            data-hover={itemState.hovered ? '' : undefined}
            data-active={itemState.active ? '' : undefined}
            data-focus-visible={itemState.focusVisible ? '' : undefined}
            css={estilos.control}
            data-dsdd-radio-control=""
          >
            <chakra.span css={estilos.dot} data-dsdd-radio-dot="" />
          </chakra.span>
        )}
      </RadioGroup.ItemContext>

      {/* Texto: etiqueta + texto de apoyo de la opción */}
      <chakra.div css={estilos.text}>
        <RadioGroup.ItemText css={estilos.label}>{label}</RadioGroup.ItemText>
        {helperText && (
          <chakra.span
            id={helperId}
            aria-hidden="true"
            css={estilos.itemHelper}
          >
            {helperText}
          </chakra.span>
        )}
        {hint && <chakra.span id={hintId} hidden>{hint}</chakra.span>}
      </chakra.div>
    </RadioGroup.Item>
  )
})

DsRadioGroup.Radio = DsRadioGroupRadio
