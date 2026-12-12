// DsProgressBar — la ProgressBar del DSDD en web (fuente/componentes/progress-bar). Las props salen de progress-bar.web.md:
// data.label y data.valueText como props; data.value, config.size, config.showValue, config.max y state.indeterminate también.
// accessibility.label es aria-label. La receta (animación, tokens) sale del contrato y de los tokens.
import React, { forwardRef, useId } from 'react'
import { chakra, useSlotRecipe } from '@chakra-ui/react'

export const DsProgressBar = forwardRef(function DsProgressBar({
  label, valueText, value = 0, size = 'md', showValue = true, max = 100,
  indeterminate = false, 'aria-label': ariaLabel, 'data-testid': testId, ...resto
}, ref) {
  const uid = useId()
  // Sujetar el valor al rango [0, max] y calcular el porcentaje. Un max que no es positivo o un value que no es un número cuentan
  // como barra vacía: así no se pinta «NaN%» ni se anuncia aria-valuenow="NaN"
  const tope = Number(max) > 0 ? Number(max) : 0, n = Number(value)
  const val = tope && Number.isFinite(n) ? Math.min(Math.max(n, 0), tope) : 0
  const pct = indeterminate || !tope ? 0 : Math.round((val / tope) * 100)
  const estilos = useSlotRecipe({ key: 'dsddProgressBar' })({ size, indeterminate: indeterminate ? 'true' : 'false' })

  const mostraCab = label || (!indeterminate && showValue)
  return (
    <chakra.div
      ref={ref}
      role="progressbar"
      aria-labelledby={label ? uid : undefined}
      aria-label={!label ? ariaLabel : undefined}
      aria-valuemin={indeterminate ? undefined : 0}
      aria-valuemax={indeterminate ? undefined : tope}
      aria-valuenow={indeterminate ? undefined : val}
      aria-valuetext={indeterminate ? undefined : valueText}
      css={estilos.container}
      data-dsdd-progress-bar=""
      data-testid={testId}
      {...resto}
    >
      {mostraCab && (
        <chakra.div css={estilos.cab}>
          {label && <chakra.span id={uid} css={estilos.label}>{label}</chakra.span>}
          {!indeterminate && showValue && (
            <chakra.span css={estilos.value}>{valueText || `${pct}%`}</chakra.span>
          )}
        </chakra.div>
      )}
      {/* La barra: posición relativa, contiene fill y, en modo determinado, track y stop */}
      <chakra.div css={estilos.bar} style={{ '--ds-pb-pct': `${pct}%` }} data-parte="track" aria-hidden="true">
        {(indeterminate || pct > 0) && (
          <chakra.span css={estilos.fill} data-parte="fill" />
        )}
        {!indeterminate && pct < 100 && (
          <chakra.span
            css={estilos.track}
            style={{ left: `calc(${pct}% + var(--ds-pb-gap))` }}
            data-parte="track-bg"
          />
        )}
        {!indeterminate && pct < 100 && (
          <chakra.span css={estilos.stop} data-parte="stop-indicator" />
        )}
      </chakra.div>
    </chakra.div>
  )
})
