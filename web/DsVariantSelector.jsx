// DsVariantSelector — el VariantSelector del DSDD en web (fuente/componentes/variant-selector + variant-selector-option).
// Props del VariantSelector salen del contrato variant-selector (data.label/helperText/errorText,
// config.type/required, state.invalid/disabled, bindings.value, events.onValueChange, accessibility.label/hint).
// DsVariantSelectorOption representa la parte variant-selector-option (partOf: variant-selector): sus props salen
// del contrato variant-selector-option (data.value/label/swatch/swatchImage/price/previousPrice, state.soldOut/disabled,
// accessibility.label/hint).
import React, { createContext, useContext, forwardRef, useState, useId } from 'react'
import { chakra, useSlotRecipe, VisuallyHidden, RadioGroup } from '@chakra-ui/react'
import { DsPrice } from './DsPrice.jsx'

// Contexto compartido entre el VariantSelector y sus opciones
const VariantSelectorCtx = createContext(null)

// ── DsVariantSelector (el contenedor) ────────────────────────────────────────
export const DsVariantSelector = forwardRef(function DsVariantSelector(props, ref) {
  const {
    // data
    label: dataLabel,
    helperText,
    errorText,
    // config
    type = 'text',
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
  const helperId = `vs-helper-${uid}`
  const errorId = `vs-error-${uid}`
  const hintId = `vs-hint-${uid}`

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

  const estilos = useSlotRecipe({ key: 'dsddVariantSelector' })({ type })

  // Busca el label de la opción elegida entre los hijos para pintar «Talla: M»
  const etiquetaElegida = React.useMemo(() => {
    let etiqueta = null
    React.Children.forEach(children, (child) => {
      if (React.isValidElement(child) && child.props.value === valor && child.props.label) {
        etiqueta = child.props.label
      }
    })
    return etiqueta
  }, [children, valor])

  const ctx = { type, estilos, onItemInvalid, conError }

  return (
    <VariantSelectorCtx.Provider value={ctx}>
      <RadioGroup.Root
        ref={ref}
        value={controlado ? (valueProp ?? null) : undefined}
        defaultValue={!controlado ? (defaultValue ?? undefined) : undefined}
        onValueChange={handleValueChange}
        invalid={conError}
        disabled={disabled}
        required={required}
        orientation="horizontal"
        name={name}
        aria-label={ariaLabel}
        // accessibility.label manda sobre la etiqueta visible: sin quitar el aria-labelledby de Ark, el lector no lo oye
        aria-labelledby={ariaLabel ? null : undefined}
        aria-required={required ? true : undefined}
        aria-describedby={describeIds}
        css={estilos.root}
        data-testid={testId}
        data-dsdd-variant-selector=""
        {...resto}
      >
        {/* Fila de leyenda + elegida («Talla: M»): aria-labelledby del Root apunta solo a la leyenda */}
        <chakra.div css={estilos.legendRow}>
          {dataLabel && (
            <RadioGroup.Label css={estilos.legend} data-dsdd-vs-legend="">
              {dataLabel}
            </RadioGroup.Label>
          )}
          {/* El valor elegido va fuera del elemento al que apunta aria-labelledby del Root */}
          {dataLabel && etiquetaElegida && (
            <chakra.span css={estilos.value} aria-hidden="true" data-dsdd-vs-value="">
              : {etiquetaElegida}
            </chakra.span>
          )}
        </chakra.div>

        {/* Opciones */}
        <chakra.div css={estilos.options} data-dsdd-vs-options="">
          {children}
        </chakra.div>

        {/* Texto de apoyo o de error */}
        {!conError && helperText && (
          <chakra.span id={helperId} css={estilos.helper}>{helperText}</chakra.span>
        )}
        {conError && errorText && (
          <chakra.span id={errorId} css={estilos.error} data-dsdd-vs-error="">{errorText}</chakra.span>
        )}

        {/* Pista accesible */}
        {hint && <chakra.span id={hintId} hidden>{hint}</chakra.span>}
      </RadioGroup.Root>
    </VariantSelectorCtx.Provider>
  )
})

// ── DsVariantSelectorOption (una opción) ─────────────────────────────────────
const DsVariantSelectorOption = forwardRef(function DsVariantSelectorOption(props, ref) {
  const {
    value,
    label,
    swatch,
    swatchImage,
    price,
    previousPrice,
    soldOut = false,
    disabled: itemDisabled = false,
    'aria-label': itemAriaLabel,
    hint,
    'data-testid': testId,
    ...resto
  } = props

  const ctx = useContext(VariantSelectorCtx)
  if (!ctx) return null
  const { type, estilos, onItemInvalid } = ctx

  const uid = useId()
  const hintId = hint ? `vso-hint-${uid}` : undefined
  // soldOut desactiva la opción: no recibe el foco
  const isDisabled = itemDisabled || soldOut

  // Con soldOut y precio: «Agotada» en lugar del precio
  const tienePrecio = type === 'text' && price != null
  const esSwatch = type === 'swatch'

  return (
    <RadioGroup.Item
      ref={ref}
      value={value}
      disabled={isDisabled}
      css={estilos.item}
      data-testid={testId}
      data-dsdd-vs-item=""
      data-sold-out={soldOut ? '' : undefined}
      {...resto}
    >
      <RadioGroup.ItemHiddenInput
        onInvalid={onItemInvalid}
        aria-label={itemAriaLabel}
        aria-labelledby={itemAriaLabel ? null : undefined}
        aria-describedby={hintId}
      />

      {esSwatch ? (
        /* Muestra de color o de imagen */
        <chakra.div css={estilos.swatch} data-dsdd-vs-swatch="">
          <RadioGroup.ItemContext>
            {(itemState) => (
              <chakra.div
                aria-hidden="true"
                data-state={itemState.checked ? 'checked' : 'unchecked'}
                data-disabled={itemState.disabled ? '' : undefined}
                data-invalid={itemState.invalid ? '' : undefined}
                data-hover={itemState.hovered ? '' : undefined}
                data-active={itemState.active ? '' : undefined}
                data-focus-visible={itemState.focusVisible ? '' : undefined}
                css={estilos.swatchCircle}
                style={{
                  // swatch gana a swatchImage; type=swatch exige uno de los dos
                  backgroundColor: swatch || undefined,
                  backgroundImage: !swatch && swatchImage ? `url(${swatchImage})` : undefined,
                }}
                data-dsdd-vs-swatch-circle=""
              />
            )}
          </RadioGroup.ItemContext>
          {/* Etiqueta visible oculta para el lector de pantalla */}
          <VisuallyHidden>
            <RadioGroup.ItemText>{label}</RadioGroup.ItemText>
            {soldOut && ', agotada'}
          </VisuallyHidden>
          {soldOut && (
            <chakra.svg
              css={estilos.soldOutLine}
              viewBox="0 0 1 1"
              preserveAspectRatio="none"
              aria-hidden="true"
              data-dsdd-vs-sold-out-line=""
            >
              <line x1="0" y1="0" x2="1" y2="1" vectorEffect="non-scaling-stroke"
                stroke="currentColor" strokeWidth="1.5" />
            </chakra.svg>
          )}
        </chakra.div>
      ) : (
        /* Caja de texto */
        <RadioGroup.ItemContext>
          {(itemState) => (
            <chakra.div
              aria-hidden="true"
              data-state={itemState.checked ? 'checked' : 'unchecked'}
              data-disabled={itemState.disabled ? '' : undefined}
              data-invalid={itemState.invalid ? '' : undefined}
              data-hover={itemState.hovered ? '' : undefined}
              data-active={itemState.active ? '' : undefined}
              data-focus-visible={itemState.focusVisible ? '' : undefined}
              css={estilos.textBox}
              data-dsdd-vs-text-box=""
            >
              <RadioGroup.ItemText css={estilos.itemLabel} data-dsdd-vs-item-label="">
                {label}
                {soldOut && <VisuallyHidden>, agotada</VisuallyHidden>}
              </RadioGroup.ItemText>

              {tienePrecio && !soldOut && (
                <chakra.div css={estilos.priceWrapper} data-dsdd-vs-price="">
                  <DsPrice
                    size="sm"
                    variant={previousPrice != null ? 'sale' : 'regular'}
                    value={price}
                    previousValue={previousPrice}
                  />
                </chakra.div>
              )}

              {tienePrecio && soldOut && (
                <chakra.span css={estilos.soldOutText} aria-hidden="true" data-dsdd-vs-sold-out-text="">
                  Agotada
                </chakra.span>
              )}

              {/* Tachado diagonal */}
              {soldOut && (
                <chakra.svg
                  css={estilos.soldOutLine}
                  viewBox="0 0 1 1"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  data-dsdd-vs-sold-out-line=""
                >
                  <line x1="0" y1="0" x2="1" y2="1" vectorEffect="non-scaling-stroke"
                    stroke="currentColor" strokeWidth="1.5" />
                </chakra.svg>
              )}
            </chakra.div>
          )}
        </RadioGroup.ItemContext>
      )}

      {hint && <chakra.span id={hintId} hidden>{hint}</chakra.span>}
    </RadioGroup.Item>
  )
})

// La opción, como en los demás grupos del paquete (DsRadioGroup.Radio, DsSelect.Option, DsSelectionCard.Option)
DsVariantSelector.Option = DsVariantSelectorOption
