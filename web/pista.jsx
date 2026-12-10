// accessibility.hint del contrato: una pista que no está en pantalla y que el lector de pantalla lee después del nombre. Se pinta
// como un span oculto y el control la enlaza con aria-describedby, sumada a la que ya traiga quien lo usa.
import React, { useId } from 'react'
import { chakra } from '@chakra-ui/react'

export function usePista(hint, describedBy) {
  const id = 'dsdd-pista-' + useId().replace(/[^A-Za-z0-9_-]/g, '')
  if (!hint) return [describedBy, null]
  return [[describedBy, id].filter(Boolean).join(' '), <chakra.span key="pista" id={id} hidden>{hint}</chakra.span>]
}
