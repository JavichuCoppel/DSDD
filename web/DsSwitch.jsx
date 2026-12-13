// DsSwitch — interruptor del DSDD sobre el Switch de Chakra UI v3 (zag), con la receta dsddSwitch. CDS-T116 F5.
'use client'
import { forwardRef, useId } from 'react'
import { Switch, chakra, VisuallyHidden, useSlotRecipe } from '@chakra-ui/react'

export const DsSwitch = forwardRef(function DsSwitch(
  {
    label,
    helperText,
    checked,
    defaultChecked,
    onCheckedChange,
    size = 'md',
    labelHidden = false,
    disabled = false,
    'aria-label': ariaLabel,
    hint,
    name,
    value,
    'data-testid': testId,
    ...resto
  },
  ref
) {
  const uid = useId()
  // IDs para aria-describedby del input oculto
  const helperId = helperText ? uid + '-helper' : null
  const hintId = hint ? uid + '-hint' : null
  const describedBy = [helperId, hintId].filter(Boolean).join(' ') || undefined

  const receta = useSlotRecipe({ key: 'dsddSwitch' })
  const estilos = receta({ size, labelHidden })

  return (
    <Switch.Root
      ref={ref}
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={onCheckedChange ? (d) => onCheckedChange(d.checked) : undefined}
      disabled={disabled}
      name={name}
      value={value}
      data-dsdd-switch=""
      data-testid={testId}
      css={estilos.root}
      {...resto}
    >
      {/* role="switch" obligatorio: zag no lo pone, lo añadimos para cumplir accessibility.role del contrato */}
      <Switch.HiddenInput role="switch" aria-describedby={describedBy} />

      {/* Columna de texto: etiqueta + texto de ayuda */}
      <chakra.div css={estilos.textos}>
        <Switch.Label css={estilos.label}>
          {/* accessibility.label: texto visible con aria-hidden + VisuallyHidden con el nombre accesible */}
          {ariaLabel ? (
            <>
              <chakra.span aria-hidden="true">{label}</chakra.span>
              <VisuallyHidden>{ariaLabel}</VisuallyHidden>
            </>
          ) : (
            label
          )}
        </Switch.Label>
        {helperText && (
          <chakra.span id={helperId} css={estilos.helper}>
            {helperText}
          </chakra.span>
        )}
      </chakra.div>

      {/* Carril (Switch.Control) y pulgar (Switch.Thumb) */}
      <Switch.Control css={estilos.carril}>
        <Switch.Thumb css={estilos.pulgar} />
      </Switch.Control>

      {/* Pista oculta para accessibility.hint */}
      {hint && <chakra.span id={hintId} hidden>{hint}</chakra.span>}
    </Switch.Root>
  )
})
