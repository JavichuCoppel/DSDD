// DsCounterBadge — el CounterBadge del DSDD en web (fuente/componentes/counter-badge).
// Props de counter-badge.web.md («Cómo se llama cada parte del contrato»):
// - data.count              → count (entero ≥ 1; con 0 o menor, no se pinta nada)
// - config.variant          → variant (number | dot)
// - config.placement        → placement (anchored | inline)
// - config.max              → max (tope; >max → "max+", por defecto 99)
// - accessibility.label     → accessibilityLabel (texto que el lector anuncia en lugar del ancla)
//
// anchored: el indicador flota sobre la esquina superior derecha del ancla (Float)
// inline:   el indicador aparece en la misma línea que el texto que le precede, siempre con la cifra
import React, { cloneElement, forwardRef, isValidElement } from 'react'
import { chakra, Float, useSlotRecipe, useToken, VisuallyHidden } from '@chakra-ui/react'

export const DsCounterBadge = forwardRef(function DsCounterBadge(props, ref) {
  const {
    count = 0,
    variant: variantProp = 'number',
    placement = 'anchored',
    max = 99,
    accessibilityLabel,
    children,
    ...resto
  } = props

  // En línea se muestra siempre la cifra (el guía dice: «detrás de una etiqueta va siempre la cifra»)
  const resolvedVariant = placement === 'inline' ? 'number' : variantProp

  const receta = useSlotRecipe({ key: 'dsddCounterBadge' })
  const estilos = receta({ variant: resolvedVariant, placement })

  // Calcula los offsets del Float a partir de los tokens, usando useToken para obtener refs a variables CSS
  const [numHeight, numOffX, numOffY, dotSize, dotOffX, dotOffY] = useToken('spacing', [
    'counter-badge.number.height',
    'counter-badge.number.offset-x',
    'counter-badge.number.offset-y',
    'counter-badge.dot.size',
    'counter-badge.dot.offset-x',
    'counter-badge.dot.offset-y',
  ])
  const isNumber = resolvedVariant === 'number'
  const floatOffsetX = isNumber ? numOffX : dotOffX
  const floatH       = isNumber ? numHeight : dotSize
  const floatOffsetY = `calc(${floatH} / 2 - ${isNumber ? numOffY : dotOffY})`

  // Texto de la cifra: «99+» si supera el máximo
  const cifra = count > max ? `${max}+` : String(count)

  // Si count es 0 o negativo: no pintar nada, solo los hijos (el ancla)
  if (!count || count <= 0) return <>{children}</>

  // ---- Colocación INLINE: indicador al final de la línea ----
  if (placement === 'inline') {
    return (
      <chakra.span ref={ref} data-dsdd-counter-badge="" css={estilos.anchor} {...resto}>
        {children}
        <chakra.span css={estilos.indicator} data-placement="inline" aria-label={accessibilityLabel || undefined}>
          {cifra}
        </chakra.span>
      </chakra.span>
    )
  }

  // ---- Colocación ANCHORED: Float sobre la esquina del ancla ----
  // Si el ancla tiene aria-label (como DsIconButton), clonarlo añadiendo el texto accesible al final
  let ancla = children
  if (accessibilityLabel) {
    if (isValidElement(children) && children.props['aria-label']) {
      ancla = cloneElement(children, { 'aria-label': `${children.props['aria-label']}, ${accessibilityLabel}` })
    } else {
      // No tiene aria-label: añadir el texto en un VisuallyHidden al ancla
      ancla = (
        <>
          {children}
          <VisuallyHidden>{accessibilityLabel}</VisuallyHidden>
        </>
      )
    }
  }

  return (
    <chakra.span ref={ref} data-dsdd-counter-badge="" css={estilos.anchor} {...resto}>
      {ancla}
      <Float placement="top-end" offsetX={floatOffsetX} offsetY={floatOffsetY}>
        <chakra.span css={estilos.indicator} data-variant={resolvedVariant} data-placement="anchored" aria-hidden="true">
          {resolvedVariant === 'number' && cifra}
        </chakra.span>
      </Float>
    </chakra.span>
  )
})
