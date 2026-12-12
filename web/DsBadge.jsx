// DsBadge — el Badge del DSDD en web (fuente/componentes/badge). Cada prop sale de la tabla «Cómo se llama cada parte del contrato»
// de badge.web.md: el icono (data.icon) y la etiqueta (data.label) van como hijos; accessibility.label es accessibilityLabel, un texto
// oculto que sustituye a la etiqueta para el lector de pantalla. La receta (tonos y estilo sin caja) sale del contrato y de los tokens.
import React, { forwardRef } from 'react'
import { chakra, useRecipe, VisuallyHidden } from '@chakra-ui/react'

export const DsBadge = forwardRef(function DsBadge({ variant, appearance, accessibilityLabel, children, ...resto }, ref) {
  // La promoción no tiene estilo sin caja: su texto blanco no se lee sin su fondo (restricción del contrato)
  const estilos = useRecipe({ key: 'dsddBadge' })({ variant, appearance: variant === 'promotion' ? 'subtle' : appearance })
  return (
    <chakra.span ref={ref} css={estilos} data-dsdd-badge="" {...resto}>
      {accessibilityLabel
        ? <><chakra.span display="contents" aria-hidden="true">{children}</chakra.span><VisuallyHidden>{accessibilityLabel}</VisuallyHidden></>
        : children}
    </chakra.span>
  )
})
