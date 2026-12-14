// DsCheckboxGroup — el CheckboxGroup del DSDD en web (fuente/componentes/checkbox-group). Las props salen del contrato:
// data.label como `label`, data.selectAllLabel como `selectAllLabel`, bindings.value como `value`/`defaultValue`,
// events.onValueChange como `onValueChange(value: string[])`. Los hijos son DsCheckbox con su prop `value`.
// La casilla madre (selectAll) va FUERA del Checkbox.Group de Ark para que su estado calculado no sea
// sobreescrito por el contexto del grupo.
import React, { forwardRef, useId, Children, isValidElement } from 'react'
import { Fieldset, Checkbox, VisuallyHidden, chakra, useSlotRecipe } from '@chakra-ui/react'
import { DsCheckbox } from './DsCheckbox.jsx'

export const DsCheckboxGroup = forwardRef(function DsCheckboxGroup(props, ref) {
  const {
    label, selectAllLabel, helperText, errorText,
    value: valueProp, defaultValue, onValueChange,
    size, orientation = 'vertical', labelHidden = false,
    selectAll = false, required = false,
    invalid = false, disabled = false,
    'aria-label': ariaLabel, hint, children,
    'data-testid': testId,
    ...resto
  } = props
  const idPropio = useId(), base = `dsdd-chkgrp-${idPropio.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const ids = { error: `${base}-error`, ayuda: `${base}-ayuda`, pista: `${base}-pista` }
  const estilos = useSlotRecipe({ key: 'dsddCheckboxGroup' })({ size, orientation })
  const conError = invalid && !disabled

  // Normaliza value/defaultValue: acepta string (de URL args en Storybook) o array
  const normalizar = (v) => {
    if (v === undefined || v === null) return undefined
    if (Array.isArray(v)) return v
    if (v === '') return []
    return [String(v)]
  }
  const valuePropNorm = normalizar(valueProp)
  const defaultValueNorm = normalizar(defaultValue) ?? []

  // Valores de todos los hijos (para calcular el estado de la casilla madre)
  const valoresPosibles = React.useMemo(() => {
    const vals = []
    Children.forEach(children, (child) => { if (isValidElement(child) && child.props.value) vals.push(String(child.props.value)) })
    return vals
  }, [children])

  // La aria-describedby del fieldset apunta al error o al texto de ayuda
  const describe = [conError && errorText ? ids.error : helperText ? ids.ayuda : null, hint ? ids.pista : null]
    .filter(Boolean).join(' ') || undefined

  // El estado actual del valor
  const [valorLocal, setValorLocal] = React.useState(valuePropNorm ?? defaultValueNorm)
  const valorActivo = valuePropNorm !== undefined ? valuePropNorm : valorLocal
  const manejarCambio = (vals) => { if (valuePropNorm === undefined) setValorLocal(vals); onValueChange?.(vals) }

  // Estado de la casilla madre
  const todasMarcadas = valoresPosibles.length > 0 && valoresPosibles.every((v) => valorActivo.includes(v))
  const algunasMarcadas = !todasMarcadas && valoresPosibles.some((v) => valorActivo.includes(v))
  const estadoMadre = todasMarcadas ? true : algunasMarcadas ? 'indeterminate' : false
  const handleSelectAll = (checked) => {
    if (disabled) return
    manejarCambio(checked ? [...valoresPosibles] : [])
  }

  return (
    <Fieldset.Root
      ref={ref}
      disabled={disabled}
      invalid={conError}
      data-dsdd-checkbox-group=""
      data-disabled={disabled ? '' : undefined}
      data-invalid={conError ? '' : undefined}
      aria-label={ariaLabel}
      // accessibility.label manda sobre la etiqueta visible: sin quitar el aria-labelledby de Ark, el lector no lo oye (tanda T3)
      aria-labelledby={ariaLabel ? null : undefined}
      aria-describedby={describe}
      data-testid={testId}
      css={estilos.root}
      {...resto}
    >
      <Fieldset.Legend css={estilos.legend}>
        {labelHidden ? <VisuallyHidden>{label}</VisuallyHidden> : label}
      </Fieldset.Legend>
      {selectAll && selectAllLabel && (
        <chakra.div css={estilos.madre}>
          <DsCheckbox
            label={selectAllLabel}
            checked={estadoMadre}
            indeterminate={estadoMadre === 'indeterminate'}
            onCheckedChange={handleSelectAll}
            disabled={disabled}
            size={size}
          />
        </chakra.div>
      )}
      <Checkbox.Group
        value={valorActivo}
        onValueChange={manejarCambio}
        disabled={disabled}
        invalid={conError}
        required={required}
        name={base}
        css={estilos.opciones}
      >
        {children}
      </Checkbox.Group>
      {conError && errorText
        ? <chakra.span id={ids.error} css={estilos.error}>{errorText}</chakra.span>
        : helperText
          ? <chakra.span id={ids.ayuda} css={estilos.ayuda}>{helperText}</chakra.span>
          : null}
      {hint ? <chakra.span id={ids.pista} hidden>{hint}</chakra.span> : null}
    </Fieldset.Root>
  )
})
