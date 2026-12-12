// DsHeading — el Heading del DSDD en web (fuente/componentes/heading). Cada prop sale de la tabla «Cómo se llama cada parte del
// contrato» de heading.web.md. La etiqueta semántica por defecto (h1-h5) sale de NIVEL_TAG_HEADING; con `as` se puede sobreescribir
// por página (un header-2 que es el primer titular puede ser h1 con as="h1"). La receta sale del contrato y de los tokens.
import React, { forwardRef } from 'react'
import { chakra, useRecipe } from '@chakra-ui/react'
import { NIVEL_TAG_HEADING } from '../generado/componentes/recetas.mjs'

export const DsHeading = forwardRef(function DsHeading({ level, color, align, as, children, ...resto }, ref) {
  const estilos = useRecipe({ key: 'dsddHeading' })({ level, color, align })
  const tagStr = as ?? NIVEL_TAG_HEADING[level ?? 'header-2'] ?? 'h2'
  const EtiquetaChakra = chakra[tagStr]
  return (
    <EtiquetaChakra ref={ref} css={estilos} data-dsdd-heading="" {...resto}>
      {children}
    </EtiquetaChakra>
  )
})
