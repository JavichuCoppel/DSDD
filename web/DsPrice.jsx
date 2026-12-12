// DsPrice — el componente de precio del DSDD en web (fuente/componentes/price). Las props salen de price.web.md («Cómo se llama
// cada parte del contrato»). Formato MXN: Intl.NumberFormat('es-MX', style currency, 0 decimales). El contenido visible va
// con aria-hidden="true" y un VisuallyHidden dentro del contenedor anuncia el precio con palabras al lector de pantalla.
import React, { forwardRef } from 'react'
import { chakra, useSlotRecipe, VisuallyHidden } from '@chakra-ui/react'

const MXN = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 0, maximumFractionDigits: 0 })
const CIFRA = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 0 })

const entero = (n) => {
  if (n != null && !Number.isInteger(n)) {
    if (typeof process !== 'undefined' && process.env.NODE_ENV !== 'production') {
      console.error(`[DSDD] DsPrice: valor no entero (${n}); se trunca con Math.trunc`)
    }
  }
  return n == null ? n : Math.trunc(n)
}

const pesos = (n) => `${CIFRA.format(n)} pesos`

export const DsPrice = forwardRef(function DsPrice(props, ref) {
  const {
    variant = 'regular', size = 'md', negative = false,
    value: vRaw, maxValue: mRaw, previousValue: pRaw, discountPercent,
    ...resto
  } = props

  const receta = useSlotRecipe({ key: 'dsddPrice' })
  const estilos = receta({ variant, size })

  const [value, maxValue, previousValue] = [vRaw, mRaw, pRaw].map(entero)

  // Texto para el lector de pantalla
  const dicho =
    variant === 'pending' ? 'Precio por confirmar'
    : variant === 'sale'
      ? `Antes ${pesos(previousValue)}, ahora ${pesos(value)}${discountPercent ? `, ${discountPercent}% de descuento` : ''}`
    : variant === 'range'
      ? `Desde ${CIFRA.format(value)} hasta ${pesos(maxValue)}`
    : (negative ? 'menos ' : '') + pesos(value)

  // Precio con signo de menos para el visual (regular con negative)
  const precioVisual = variant === 'regular' && negative
    ? `−${MXN.format(value)}`  // U+2212 menos matemático
    : value != null ? MXN.format(value) : null

  return (
    <chakra.span ref={ref} css={estilos.container} data-dsdd-price="" {...resto}>
      {/* Contenido visible: todo aria-hidden para el lector de pantalla */}
      <chakra.span css={estilos.visual} aria-hidden="true">
        {variant === 'pending' && (
          <chakra.span css={estilos.price} data-parte="price">Precio por confirmar</chakra.span>
        )}
        {variant !== 'pending' && precioVisual != null && (
          <chakra.span css={estilos.price} data-parte="price">{precioVisual}</chakra.span>
        )}
        {variant === 'range' && maxValue != null && (
          <>
            <chakra.span>–</chakra.span>
            <chakra.span css={estilos.maxPrice} data-parte="maxPrice">{MXN.format(maxValue)}</chakra.span>
          </>
        )}
        {variant === 'sale' && previousValue != null && (
          <chakra.span css={estilos.previousPrice} data-parte="previousPrice">{MXN.format(previousValue)}</chakra.span>
        )}
        {variant === 'sale' && discountPercent != null && (
          <chakra.span css={estilos.discount} data-parte="discount">-{discountPercent}%</chakra.span>
        )}
      </chakra.span>
      {/* Texto accesible para el lector de pantalla */}
      <VisuallyHidden data-parte="dicho">{dicho}</VisuallyHidden>
    </chakra.span>
  )
})
