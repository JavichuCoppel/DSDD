// DsTooltip — el Tooltip del DSDD en web (fuente/componentes/tooltip). Las props salen de tooltip.web.md: data.text es `text`,
// bindings.open es `open` (o `defaultOpen` sin controlarlo) con onOpenChange, y config.placement, config.align y config.showArrow
// van con su nombre. El hijo es el control que lo abre (Tooltip.Trigger asChild).
//
// Sobre Tooltip de Chakra UI v3 (zag), con tres cosas propias, todas por WCAG 1.4.13:
//   · `interactive`: el cursor puede pasar del control al tooltip sin que se cierre.
//   · Se queda abierto mientras el foco de teclado o el cursor siguen en el control o en el tooltip. zag lo cierra al salir el cursor
//     aunque el control conserve el foco: por eso DsTooltip lo lleva siempre controlado por dentro y descarta ese cierre.
//   · Escape lo cierra sin mover el foco, también en ese caso (zag solo escucha Escape en su estado «abierto»). Pulsar el control
//     también lo cierra.
// La capa va junto al control, no al final de body, con `strategy: 'fixed'`: hereda la clase `dark` del tema (como la lista de
// DsSelect) y un overflow de un antepasado no la recorta. Sin Portal: con un contenedor por ref, el Positioner se monta un pintado
// después, y un tooltip que nace abierto (controlado) se quedaba sin colocar, porque zag busca el Positioner al abrirse.
// La flecha es un triángulo propio (recetaTooltip, parte `pico`) colocado por el lado y la alineación que resuelve floating-ui,
// porque la de zag apunta al centro del control y el contrato la pone al inicio, en el centro o al final.
// Si el control es un botón de solo icono cuyo nombre es el texto del tooltip, no se enlaza como descripción: se leería dos veces.
import React, { forwardRef, useCallback, useEffect, useRef, useState, isValidElement } from 'react'
import { Tooltip, chakra, useLocaleContext, useSlotRecipe } from '@chakra-ui/react'

export const DsTooltip = forwardRef(function DsTooltip(props, ref) {
  const {
    text, children, placement = 'top', align = 'center', showArrow = true,
    open: openProp, defaultOpen = false, onOpenChange, 'data-testid': testId, ...resto
  } = props
  const estilos = useSlotRecipe({ key: 'dsddTooltip' })()
  const { dir } = useLocaleContext()

  // start y end siguen el sentido de lectura; la alineación, sufijo de floating-ui (-start y -end también siguen el sentido)
  const lado = { top: 'top', bottom: 'bottom', start: dir === 'rtl' ? 'right' : 'left', end: dir === 'rtl' ? 'left' : 'right' }[placement] || 'top'
  const colocacion = align === 'start' || align === 'end' ? `${lado}-${align}` : lado

  const [propio, setPropio] = useState(defaultOpen)
  const controlado = openProp !== undefined
  const abierto = controlado ? !!openProp : propio
  const abiertoRef = useRef(abierto)
  abiertoRef.current = abierto

  // Dónde están el foco de teclado y el cursor, y si la persona lo ha descartado (Escape o pulsar el control)
  const foco = useRef(false), sobreControl = useRef(false), sobreCapa = useRef(false), descartado = useRef(false)
  const avisar = useRef(onOpenChange)
  avisar.current = onOpenChange

  const cambiar = useCallback((o) => {
    if (o === abiertoRef.current) return
    if (!controlado) setPropio(o)
    abiertoRef.current = o
    avisar.current?.(o)
  }, [controlado])

  const alCambiar = useCallback(({ open: o }) => {
    if (o) { descartado.current = false; cambiar(true); return }
    const quedarse = !descartado.current && (foco.current || sobreControl.current || sobreCapa.current)
    if (quedarse) return
    cambiar(false)
  }, [cambiar])

  // Escape: mientras está abierto, en captura sobre el documento y sin propagarse, como hace zag
  useEffect(() => {
    if (!abierto) return undefined
    const alTeclear = (e) => {
      if (e.key !== 'Escape' || e.isComposing) return
      e.stopPropagation()
      descartado.current = true
      cambiar(false)
    }
    document.addEventListener('keydown', alTeclear, true)
    return () => document.removeEventListener('keydown', alTeclear, true)
  }, [abierto, cambiar])

  // Un botón de solo icono que ya se llama como el tooltip: sin aria-describedby (null pisa el que pone zag)
  const nombre = isValidElement(children) ? children.props['aria-label'] : undefined
  const repite = typeof nombre === 'string' && typeof text === 'string' && nombre.trim() === text.trim()

  return (
    <Tooltip.Root
      open={abierto}
      onOpenChange={alCambiar}
      interactive
      closeOnEscape={false}
      positioning={{ placement: colocacion, strategy: 'fixed', gutter: 0 }}
      unmountOnExit={false}
    >
      <Tooltip.Trigger
        asChild
        aria-describedby={repite ? null : undefined}
        onFocusCapture={(e) => { foco.current = e.currentTarget.matches(':focus-visible') }}
        onBlurCapture={() => { foco.current = false }}
        onPointerEnter={(e) => { if (e.pointerType !== 'touch') sobreControl.current = true }}
        onPointerLeave={() => { sobreControl.current = false }}
        onPointerDownCapture={() => { descartado.current = true }}
        onClickCapture={() => { descartado.current = true }}
      >
        {children}
      </Tooltip.Trigger>
      {/* La capa, junto al control: hereda la clase del tema y no ocupa sitio (display: contents) */}
      <chakra.span display="contents" data-dsdd-tooltip-capa="">
        <Tooltip.Positioner css={estilos.capa}>
          <Tooltip.Content
            ref={ref}
            css={estilos.burbuja}
            data-testid={testId}
            data-dsdd-tooltip=""
            data-con-pico={showArrow ? '' : undefined}
            onPointerEnter={() => { sobreCapa.current = true }}
            onPointerLeave={() => { sobreCapa.current = false }}
            {...resto}
          >
            {showArrow ? <chakra.span css={estilos.pico} aria-hidden="true" data-dsdd-tooltip-pico="" /> : null}
            {text}
          </Tooltip.Content>
        </Tooltip.Positioner>
      </chakra.span>
    </Tooltip.Root>
  )
})
