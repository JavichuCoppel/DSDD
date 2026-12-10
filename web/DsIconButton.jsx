// DsIconButton — el IconButton del DSDD en web (fuente/componentes/icon-button). Las props salen de icon-button.web.md:
// data.label es aria-label (obligatorio) y el texto del Tooltip; data.icon es el hijo; data.selectedIcon, el hijo mientras está
// activado; bindings.selected es `selected` (pinta aria-pressed) y events.onSelectedChange se llama con el valor contrario al pulsar;
// events.onPress es onClick y accessibility.hint, hint.
import React, { forwardRef } from 'react'
import { Button, Portal, Tooltip, useSlotRecipe } from '@chakra-ui/react'
import { Cargando } from './iconos.jsx'
import { usePista } from './pista.jsx'
import { CONMUTABLES, recetas } from '../generado/componentes/recetas.mjs'

const avisar = (msg) => { if (typeof console !== 'undefined') console.warn(`[DSDD] DsIconButton: ${msg}`) }

export const DsIconButton = forwardRef(function DsIconButton(props, ref) {
  const {
    'aria-label': nombre, children, selectedIcon, toggleable = false, selected = false, onSelectedChange, onClick,
    tooltip = true, loading = false, variant = 'tertiary-neutral', spinner, hint, 'aria-describedby': describedBy, ...resto
  } = props
  const [describe, pista] = usePista(hint, describedBy)
  if (!nombre) avisar('falta aria-label (data.label): sin él, el botón se anuncia vacío.')
  // El contrato solo deja activar tertiary-neutral y elevated; en otra variante, toggleable no hace nada y se avisa
  const conmuta = toggleable && CONMUTABLES.includes(variant)
  if (toggleable && !conmuta) avisar(`toggleable solo vale en ${CONMUTABLES.join(' y ')}, no en ${variant}.`)
  const alPulsar = (e) => {
    onClick?.(e)
    if (conmuta && !e.defaultPrevented) onSelectedChange?.(!selected)
  }
  const boton = (
    <Button ref={ref} recipe={recetas['icon-button']} variant={variant} aria-label={nombre} aria-pressed={conmuta ? !!selected : undefined}
      aria-busy={loading || undefined} loading={loading} spinner={spinner ?? <Cargando />} onClick={alPulsar} aria-describedby={describe}
      data-dsdd-icon-button="" {...resto}>
      {conmuta && selected && selectedIcon ? selectedIcon : children}
    </Button>
  )
  const conTooltip = !tooltip || !nombre ? boton : <ConTooltip texto={nombre}>{boton}</ConTooltip>
  return pista ? <>{conTooltip}{pista}</> : conTooltip
})

// El Tooltip del DSDD alrededor del botón: aparece al pasar el cursor y al llegar con el teclado, y repite el nombre; no lo sustituye
function ConTooltip({ texto, children }) {
  const estilos = useSlotRecipe({ key: 'dsddTooltip' })()
  return (
    <Tooltip.Root openDelay={300} closeDelay={100} positioning={{ placement: 'top' }}>
      <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
      <Portal>
        <Tooltip.Positioner>
          <Tooltip.Content css={estilos.contenido}>
            <Tooltip.Arrow css={estilos.flecha}><Tooltip.ArrowTip /></Tooltip.Arrow>
            {texto}
          </Tooltip.Content>
        </Tooltip.Positioner>
      </Portal>
    </Tooltip.Root>
  )
}
