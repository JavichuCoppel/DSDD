// DsLink — el Link del DSDD en web (fuente/componentes/link). Base: Link de Chakra UI v3 (un <a>), sin su receta y con la del DS.
// Cada prop sale de la tabla «Cómo se llama cada parte del contrato» de link.web.md: data.href es href, data.label el hijo,
// data.startIcon y data.endIcon llegan como elemento (como el icono del Button), state.disabled es disabled, accessibility.label es
// aria-label y events.onPress es onPress(href, evento).
//
// Deshabilitado: un <a> sin href deja de ser un enlace para el navegador (ni rol ni foco), así que lleva role="link" explícito y
// aria-disabled, para que se anuncie como enlace no disponible y siga en el orden de lectura. Sin href no entra en el orden de
// tabulación, y el clic no emite onPress ni onClick: la guarda va en el manejador, porque un clic por código no mira el CSS.
import React, { forwardRef, isValidElement, cloneElement } from 'react'
import { chakra, Link, useRecipe } from '@chakra-ui/react'

const avisar = (msg) => { if (typeof console !== 'undefined') console.warn(`[DSDD] DsLink: ${msg}`) }

export const DsLink = forwardRef(function DsLink(props, ref) {
  const { href, size, disabled = false, startIcon, endIcon, children, onPress, onClick, target, rel, asChild = false, ...resto } = props
  const estilos = useRecipe({ key: 'dsddLink' })({ size })
  // Con asChild el enlace es el hijo (el de un enrutador): su href es el destino y su contenido, la etiqueta
  const hijo = asChild && !disabled && isValidElement(children) ? children : null
  const etiqueta = hijo ? hijo.props.children : children
  const destino = hijo ? hijo.props.href : href
  if (etiqueta === undefined || etiqueta === null || etiqueta === '') avisar('falta el texto (data.label): el enlace se anuncia vacío.')
  if (!disabled && !destino) avisar('falta href (data.href): sin destino, el navegador no lo trata como enlace.')

  const alPulsar = (e) => {
    if (disabled) { e.preventDefault(); return }
    onClick?.(e)
    onPress?.(typeof destino === 'string' ? destino : String(destino ?? ''), e)
  }
  const contenido = (
    <>
      {startIcon ? <chakra.span data-dsdd-link-icono="" aria-hidden="true">{startIcon}</chakra.span> : null}
      <chakra.span data-dsdd-link-texto="">{etiqueta}</chakra.span>
      {endIcon ? <chakra.span data-dsdd-link-icono="" aria-hidden="true">{endIcon}</chakra.span> : null}
    </>
  )
  // rel con _blank: la página nueva no recibe window.opener ni la dirección de esta (link.web.md, «Solo en esta plataforma»)
  const relacion = target === '_blank' ? (rel ?? 'noopener noreferrer') : rel
  const comunes = { ref, unstyled: true, css: estilos, 'data-dsdd-link': '', onClick: alPulsar, ...resto }
  if (disabled) return <Link {...comunes} role="link" aria-disabled="true">{contenido}</Link>
  if (hijo) return <Link {...comunes} asChild target={target} rel={relacion}>{cloneElement(hijo, undefined, contenido)}</Link>
  return <Link {...comunes} href={href} target={target} rel={relacion}>{contenido}</Link>
})
