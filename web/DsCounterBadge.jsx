// DsCounterBadge — el CounterBadge del DSDD en web (fuente/componentes/counter-badge).
// Props de counter-badge.web.md («Cómo se llama cada parte del contrato»):
// - data.count              → count (entero ≥ 1; con 0 o menor, no se pinta nada)
// - config.variant          → variant (number | dot)
// - config.placement        → placement (anchored | inline)
// - config.max              → max (tope; >max → "max+", por defecto 99)
// - accessibility.label     → accessibilityLabel (texto que el lector anuncia en lugar del ancla)
//
// anchored: el borde inicial del indicador queda fijo a offset-x del borde final del ICONO del ancla y crece hacia fuera, para que la
//           cifra no tape el icono, sea cual sea su largo. Se mide el icono, no la caja del botón que lo lleva
// inline:   el indicador aparece en la misma línea que el texto que le precede, siempre con la cifra
import React, { cloneElement, forwardRef, isValidElement, useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { chakra, useSlotRecipe, VisuallyHidden } from '@chakra-ui/react'

// useLayoutEffect en el navegador (mide antes de pintar) y useEffect en el servidor, donde React 18 avisa del primero
const useEfectoDeMaquetacion = typeof window !== 'undefined' ? useLayoutEffect : useEffect

// El icono del ancla: el primer svg o img que no es del propio indicador
const iconoDe = (raiz) => Array.from(raiz.querySelectorAll('svg, img')).find((x) => !x.closest('[data-dsdd-counter-indicator]'))

// Escribe en el ancla dónde acaba el icono en el sentido de la línea (--dsdd-cb-fin) y dónde empieza por arriba (--dsdd-cb-arriba).
// La receta coloca el indicador con ellas; sin icono se queda con la caja del ancla
function medirAncla(raiz) {
  const icono = iconoDe(raiz)
  if (!icono) { raiz.style.removeProperty('--dsdd-cb-fin'); raiz.style.removeProperty('--dsdd-cb-arriba'); return }
  const a = raiz.getBoundingClientRect(), b = icono.getBoundingClientRect()
  if (!a.width || !b.width) return
  // Con un antepasado escalado, getBoundingClientRect da px ya escalados
  const escala = a.width / (raiz.offsetWidth || a.width)
  const fin = getComputedStyle(raiz).direction === 'rtl' ? a.right - b.left : b.right - a.left
  raiz.style.setProperty('--dsdd-cb-fin', `${fin / escala}px`)
  raiz.style.setProperty('--dsdd-cb-arriba', `${(b.top - a.top) / escala}px`)
}

export const DsCounterBadge = forwardRef(function DsCounterBadge(props, ref) {
  const {
    count = 0,
    variant: variantProp = 'number',
    placement = 'anchored',
    max = 99,
    accessibilityLabel,
    children,
    ...resto
  } = props

  // En línea se muestra siempre la cifra (el guía dice: «detrás de una etiqueta va siempre la cifra»)
  const resolvedVariant = placement === 'inline' ? 'number' : variantProp

  const receta = useSlotRecipe({ key: 'dsddCounterBadge' })
  const estilos = receta({ variant: resolvedVariant, placement })

  const raiz = useRef(null)
  const unirRef = useCallback((nodo) => {
    raiz.current = nodo
    if (typeof ref === 'function') ref(nodo)
    else if (ref) ref.current = nodo
  }, [ref])
  const anclado = placement !== 'inline' && count > 0

  // En cada pintado: el ancla pudo cambiar de icono o de tamaño
  useEfectoDeMaquetacion(() => { if (anclado && raiz.current) medirAncla(raiz.current) })
  // Y cuando el ancla cambia de tamaño sin que este componente se vuelva a pintar (la letra del navegador, una fuente que llega tarde)
  useEfectoDeMaquetacion(() => {
    const nodo = raiz.current
    if (!anclado || !nodo || typeof ResizeObserver === 'undefined') return undefined
    const observador = new ResizeObserver(() => medirAncla(nodo))
    observador.observe(nodo)
    const icono = iconoDe(nodo)
    if (icono) observador.observe(icono)
    return () => observador.disconnect()
  }, [anclado])

  // Texto de la cifra: «99+» si supera el máximo
  const cifra = count > max ? `${max}+` : String(count)

  // Si count es 0 o negativo: no pintar nada, solo los hijos (el ancla)
  if (!count || count <= 0) return <>{children}</>

  // ---- Colocación INLINE: indicador al final de la línea ----
  if (placement === 'inline') {
    return (
      <chakra.span ref={ref} data-dsdd-counter-badge="" css={estilos.anchor} {...resto}>
        {children}
        <chakra.span css={estilos.indicator} data-placement="inline" aria-label={accessibilityLabel || undefined}>
          {cifra}
        </chakra.span>
      </chakra.span>
    )
  }

  // ---- Colocación ANCHORED: sobre la esquina superior del icono ----
  // Si el ancla tiene aria-label (como DsIconButton), clonarlo añadiendo el texto accesible al final
  let ancla = children
  if (accessibilityLabel) {
    if (isValidElement(children) && children.props['aria-label']) {
      ancla = cloneElement(children, { 'aria-label': `${children.props['aria-label']}, ${accessibilityLabel}` })
    } else {
      // No tiene aria-label: añadir el texto en un VisuallyHidden al ancla
      ancla = (
        <>
          {children}
          <VisuallyHidden>{accessibilityLabel}</VisuallyHidden>
        </>
      )
    }
  }

  return (
    <chakra.span ref={unirRef} data-dsdd-counter-badge="" css={estilos.anchor} {...resto}>
      {ancla}
      <chakra.span css={estilos.indicator} data-dsdd-counter-indicator="" data-variant={resolvedVariant} data-placement="anchored" aria-hidden="true">
        {resolvedVariant === 'number' && cifra}
      </chakra.span>
    </chakra.span>
  )
})
