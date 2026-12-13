// DsCheckbox — el Checkbox del DSDD en web (fuente/componentes/checkbox). Las props salen de checkbox.web.md («Cómo se llama cada
// parte del contrato»): data.label como `label`, data.value como `value`, bindings.checked como `checked` y `defaultChecked`,
// events.onCheckedChange como `onCheckedChange(checked: boolean)`. La marca y la marca parcial son SVG de trazo propio
// con el grosor `checkbox.mark-width` (via CSS en la receta). El texto de ayuda y el de error van fuera del <label>
// y se enlazan con aria-describedby en el HiddenInput.
import React, { forwardRef, useId } from 'react'
import { Checkbox, VisuallyHidden, chakra, useSlotRecipe } from '@chakra-ui/react'

// La marca del ✓: SVG de trazo, el strokeWidth lo fija la receta con el token checkbox.mark-width
const MarcaCheck = () => (
  <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" focusable="false">
    <polyline points="1.5,6 4.5,9.5 10.5,2.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
// La marca del –: SVG de trazo para el estado indeterminado
const MarcaParcial = () => (
  <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" focusable="false">
    <line x1="2" y1="6" x2="10" y2="6" stroke="currentColor" strokeLinecap="round" />
  </svg>
)

export const DsCheckbox = forwardRef(function DsCheckbox(props, ref) {
  const {
    label, value, helperText, errorText,
    checked, defaultChecked, onCheckedChange,
    size, labelHidden = false, required = false,
    indeterminate = false, invalid = false, disabled = false,
    'aria-label': ariaLabel, hint, name,
    'data-testid': testId,
    ...resto
  } = props
  const idPropio = useId(), base = `dsdd-chk-${idPropio.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const ids = { ayuda: `${base}-ayuda`, error: `${base}-error`, pista: `${base}-pista` }
  const estilos = useSlotRecipe({ key: 'dsddCheckbox' })({ size })
  // Estado del checked: `indeterminate` como prop externa toma precedencia
  const estadoChecked = indeterminate ? 'indeterminate' : checked
  // disabled anula invalid (overrides del contrato)
  const conError = invalid && !disabled
  const describe = [conError && errorText ? ids.error : helperText ? ids.ayuda : null, hint ? ids.pista : null]
    .filter(Boolean).join(' ') || undefined

  return (
    <chakra.div data-dsdd-checkbox="" {...resto}>
      <Checkbox.Root
        ref={ref}
        checked={estadoChecked}
        defaultChecked={defaultChecked}
        {...(conError ? { invalid: true } : {})}
        disabled={disabled}
        required={required}
        name={name}
        value={value}
        onCheckedChange={(e) => { if (!disabled) onCheckedChange?.(e.checked === true) }}
        aria-label={ariaLabel}
        data-testid={testId}
        css={estilos.root}
      >
        <Checkbox.HiddenInput aria-describedby={describe} />
        <chakra.div data-dsdd-checkbox-caja="" css={estilos.caja}>
          <Checkbox.Control unstyled css={estilos.control}>
            <Checkbox.Indicator
              checked={<MarcaCheck />}
              indeterminate={<MarcaParcial />}
              css={estilos.indicador}
            />
          </Checkbox.Control>
        </chakra.div>
        <Checkbox.Label css={estilos.etiqueta}>
          {labelHidden ? <VisuallyHidden>{label}</VisuallyHidden> : label}
        </Checkbox.Label>
      </Checkbox.Root>
      {conError && errorText
        ? <chakra.span id={ids.error} css={estilos.error} data-disabled={disabled ? '' : undefined}>{errorText}</chakra.span>
        : helperText
          ? <chakra.span id={ids.ayuda} css={estilos.ayuda} data-disabled={disabled ? '' : undefined}>{helperText}</chakra.span>
          : null}
      {hint ? <chakra.span id={ids.pista} hidden>{hint}</chakra.span> : null}
    </chakra.div>
  )
})
