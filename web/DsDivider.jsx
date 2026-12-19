// DsDivider — el Divider del DSDD en web (fuente/componentes/divider). Base: Separator de Chakra UI v3 (un span con role="separator"
// y aria-orientation), sin su receta y con la del DS. Las props salen de divider.web.md: config.variant, config.orientation y
// config.inset van con su nombre. No recibe el foco y no lleva hijos: el título de una sección va fuera, en un Heading o un Text.
import React, { forwardRef } from 'react'
import { Separator, useRecipe } from '@chakra-ui/react'

export const DsDivider = forwardRef(function DsDivider({ variant = 'subtle', orientation = 'horizontal', inset = 'none', className, ...resto }, ref) {
  const receta = useRecipe({ key: 'dsddDivider' }), estilos = receta({ variant, orientation, inset })
  // La clase de la receta (dsdd-divider) marca que la parte de otro componente ES este Divider (regla 31)
  return <Separator ref={ref} unstyled orientation={orientation} css={estilos} data-dsdd-divider="" {...resto}
    className={[receta.className, className].filter(Boolean).join(' ')} />
})
