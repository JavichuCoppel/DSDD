// DsSelectionCard — el SelectionCard del DSDD en web (fuente/componentes/selection-card + selection-card-option).
// Props del SelectionCard salen del contrato selection-card (data.label/helperText/errorText,
// config.size/orientation/layout/labelHidden/required, state.invalid/disabled, bindings.value,
// events.onValueChange, accessibility.label/hint).
// DsSelectionCard.Option representa la parte selection-card-option (partOf: selection-card): sus props salen
// del contrato selection-card-option (data.value/label/icon/description, state.disabled, accessibility.label/hint).
import React, { createContext, useContext, forwardRef, useState, useId } from 'react'
import { chakra, useSlotRecipe, VisuallyHidden, RadioCard } from '@chakra-ui/react'

// Contexto compartido entre el SelectionCard y sus opciones
const SelectionCardCtx = createContext(null)

// ── DsSelectionCard (el contenedor) ──────────────────────────────────────────
export const DsSelectionCard = forwardRef(function DsSelectionCard(props, ref) {
  const {
    // data
    label: dataLabel,
    helperText,
    errorText,
    // config
    size = 'md',
    orientation = 'vertical',
    layout = 'inline',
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

  // Validación al enviar
  const [intentado, setIntentado] = useState(false)
  const conError = !disabled && (invalid ?? (intentado && required && !valor))

  const uid = useId()
  const helperId = `sc-helper-${uid}`
  const errorId = `sc-error-${uid}`
  const hintId = `sc-hint-${uid}`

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

  const onItemInvalid = () => setIntentado(true)

  const estilos = useSlotRecipe({ key: 'dsddSelectionCard' })({ size, orientation, layout })
  const ctx = { size, orientation, layout, onItemInvalid, estilos }

  return (
    <SelectionCardCtx.Provider value={ctx}>
      <RadioCard.Root
        ref={ref}
        value={valor}
        onValueChange={handleValueChange}
        invalid={conError}
        disabled={disabled}
        required={required}
        orientation={orientation}
        name={name}
        aria-label={ariaLabel}
        // accessibility.label manda sobre la etiqueta visible: sin quitar el aria-labelledby de Ark, el lector no lo oye
        aria-labelledby={ariaLabel ? null : undefined}
        aria-required={required ? true : undefined}
        aria-describedby={describeIds}
        css={estilos.root}
        data-testid={testId}
        data-dsdd-selection-card=""
        {...resto}
      >
        {/* Leyenda del grupo */}
        {dataLabel && !labelHidden && (
          <RadioCard.Label css={estilos.legend}>{dataLabel}</RadioCard.Label>
        )}
        {dataLabel && labelHidden && (
          <VisuallyHidden>
            <RadioCard.Label>{dataLabel}</RadioCard.Label>
          </VisuallyHidden>
        )}

        {/* Opciones */}
        <chakra.div css={estilos.options} data-dsdd-sc-options="">
          {children}
        </chakra.div>

        {/* Texto de apoyo o de error */}
        {!conError && helperText && (
          <chakra.span id={helperId} css={estilos.helper}>{helperText}</chakra.span>
        )}
        {conError && errorText && (
          <chakra.span id={errorId} css={estilos.error} data-dsdd-sc-error="">{errorText}</chakra.span>
        )}

        {/* Pista accesible */}
        {hint && <chakra.span id={hintId} hidden>{hint}</chakra.span>}
      </RadioCard.Root>
    </SelectionCardCtx.Provider>
  )
})

// ── DsSelectionCard.Option (una tarjeta) ─────────────────────────────────────
const DsSelectionCardOption = forwardRef(function DsSelectionCardOption(props, ref) {
  const {
    value,
    label,
    icon,
    description,
    disabled: itemDisabled = false,
    'aria-label': itemAriaLabel,
    hint,
    'data-testid': testId,
    ...resto
  } = props

  const ctx = useContext(SelectionCardCtx)
  if (!ctx) return null
  const { estilos, onItemInvalid } = ctx

  const uid = useId()
  const hintId = hint ? `sco-hint-${uid}` : undefined
  const descId = description ? `sco-desc-${uid}` : undefined
  const describe = [descId, hintId].filter(Boolean).join(' ') || undefined

  return (
    <RadioCard.Item
      ref={ref}
      value={value}
      disabled={itemDisabled}
      css={estilos.item}
      data-testid={testId}
      data-dsdd-sc-item=""
      {...resto}
    >
      <RadioCard.ItemHiddenInput
        onInvalid={onItemInvalid}
        aria-label={itemAriaLabel}
        aria-labelledby={itemAriaLabel ? null : undefined}
        aria-describedby={describe}
      />

      {/* Contenido de la tarjeta: icono (opcional) + textos */}
      <RadioCard.ItemControl css={estilos.content} data-dsdd-sc-content="">
        <RadioCard.ItemContent css={{ display: 'contents' }}>
          {icon && (
            <chakra.span css={estilos.icon} aria-hidden="true" data-dsdd-sc-icon="">
              {icon}
            </chakra.span>
          )}
          <chakra.div css={estilos.texts} data-dsdd-sc-texts="">
            <RadioCard.ItemText css={estilos.title} data-dsdd-sc-title="">{label}</RadioCard.ItemText>
            {description && (
              <RadioCard.ItemDescription
                id={descId}
                css={estilos.description}
                data-dsdd-sc-description=""
              >
                {description}
              </RadioCard.ItemDescription>
            )}
          </chakra.div>
        </RadioCard.ItemContent>

        {/* Indicador: círculo con punto */}
        <chakra.span css={estilos.indicator} aria-hidden="true" data-dsdd-sc-indicator="">
          <chakra.span css={estilos.dot} data-dsdd-sc-dot="" />
        </chakra.span>
      </RadioCard.ItemControl>

      {hint && <chakra.span id={hintId} hidden>{hint}</chakra.span>}
    </RadioCard.Item>
  )
})

DsSelectionCard.Option = DsSelectionCardOption
