// DsSkeleton — el Skeleton del DSDD en web (fuente/componentes/skeleton). Las props salen de skeleton.web.md:
// config.variant determina la forma (text, circle, rectangle) y config.lines las líneas de texto. Siempre aria-hidden="true"
// porque el contenedor de la región lleva aria-busy="true" mientras carga. La receta (pulso y tokens) sale del contrato.
import React, { forwardRef } from 'react'
import { chakra, useRecipe } from '@chakra-ui/react'

// La última línea del text es más corta (60 %) para simular el final de un párrafo; es un valor de diseño, no un token.
const ULTIMA_LINEA = '60%'
// El espacio entre líneas de texto, en la variante text, viene de los tokens; se aplica como marginTop en cada línea salvo la primera.
// Se establece como inline style para no hardcodear el valor.

export const DsSkeleton = forwardRef(function DsSkeleton({ variant = 'text', lines = 3, ...resto }, ref) {
  const estilos = useRecipe({ key: 'dsddSkeleton' })({ variant })

  if (variant === 'circle' || variant === 'rectangle') {
    return (
      <chakra.span
        ref={ref}
        css={estilos}
        aria-hidden="true"
        data-dsdd-skeleton=""
        {...resto}
      />
    )
  }

  // text: un wrapper (sin estilo de receta) con N líneas; la última más corta
  const { width: _w, height: _h, boxSize: _bs, 'data-testid': testId, ...wrapperResto } = resto
  return (
    <div ref={ref} data-dsdd-skeleton="" data-testid={testId} {...wrapperResto}>
      {Array.from({ length: Math.max(1, lines) }, (_, i) => (
        <chakra.span
          key={i}
          css={estilos}
          aria-hidden="true"
          style={{
            width: i === lines - 1 && lines > 1 ? ULTIMA_LINEA : '100%',
            // marginTop entre líneas usando el CSS custom property del token (establecido por la receta en la variante text)
            marginTop: i > 0 ? 'var(--ds-skeleton-line-gap)' : undefined,
          }}
        />
      ))}
    </div>
  )
})
