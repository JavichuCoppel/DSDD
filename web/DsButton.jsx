// DsButton — el Button del DSDD en web (fuente/componentes/button). Cada prop sale de la tabla «Cómo se llama cada parte del
// contrato» de button.web.md: los iconos (data.startIcon, data.endIcon) y el texto (data.label) van como hijos, onPress es onClick,
// state.loading y state.disabled son loading y disabled; accessibility.label es aria-label y accessibility.hint, hint. La receta
// (colores, tamaños, foco) sale del contrato y de los tokens.
import React, { forwardRef } from 'react'
import { Button } from '@chakra-ui/react'
import { Cargando } from './iconos.jsx'
import { usePista } from './pista.jsx'

export const DsButton = forwardRef(function DsButton({ loading = false, spinner, hint, 'aria-describedby': describedBy, ...resto }, ref) {
  const [describe, pista] = usePista(hint, describedBy)
  // aria-busy con loading: el botón está ocupado, no roto. Chakra ya lo deshabilita y pone data-loading.
  const boton = <Button ref={ref} loading={loading} aria-busy={loading || undefined} spinner={spinner ?? <Cargando />} aria-describedby={describe} {...resto} />
  return pista ? <>{boton}{pista}</> : boton
})
