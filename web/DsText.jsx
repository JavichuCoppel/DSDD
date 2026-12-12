// DsText — el Text del DSDD en web (fuente/componentes/text). Cada prop sale de la tabla «Cómo se llama cada parte del contrato»
// de text.web.md. maxLines aplica CSS line-clamp; onLinkPress intercepta clics en <a> hijos sin redirigir.
import React, { forwardRef, useCallback } from 'react'
import { chakra, useRecipe } from '@chakra-ui/react'

export const DsText = forwardRef(function DsText({ textStyle, color, align, maxLines, onLinkPress, children, ...resto }, ref) {
  const estilos = useRecipe({ key: 'dsddText' })({ textStyle, color, align })
  // Intercepta clics en <a> hijos: si hay onLinkPress, llama al handler y evita la navegación nativa.
  const onClick = useCallback((e) => {
    if (!onLinkPress) return
    const a = e.target.closest('a[href]')
    if (!a) return
    e.preventDefault()
    onLinkPress(a.getAttribute('href'))
  }, [onLinkPress])
  return (
    <chakra.p
      ref={ref}
      css={estilos}
      lineClamp={maxLines ?? undefined}
      onClick={onLinkPress ? onClick : undefined}
      data-dsdd-text=""
      {...resto}
    >
      {children}
    </chakra.p>
  )
})
