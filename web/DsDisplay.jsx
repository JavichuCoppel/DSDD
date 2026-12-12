// DsDisplay — el Display del DSDD en web (fuente/componentes/display). Cada prop sale de la tabla «Cómo se llama cada parte del
// contrato» de display.web.md. Siempre es h1 por la regla del contrato (uno por pantalla, titular de portada o campaña); con `as`
// se puede sobreescribir. La receta sale del textStyle typography.display (Reckless Neue, 48 px) y de los tokens de color.
import React, { forwardRef } from 'react'
import { chakra, useRecipe } from '@chakra-ui/react'

export const DsDisplay = forwardRef(function DsDisplay({ color, align, as: tagStr = 'h1', children, ...resto }, ref) {
  const estilos = useRecipe({ key: 'dsddDisplay' })({ color, align })
  const EtiquetaChakra = chakra[tagStr]
  return (
    <EtiquetaChakra ref={ref} css={estilos} data-dsdd-display="" {...resto}>
      {children}
    </EtiquetaChakra>
  )
})
