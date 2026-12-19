// DsCard — la Card del DSDD en web (fuente/componentes/card). Las props salen de card.web.md: config.* con su nombre, state.disabled es
// disabled, accessibility.label es aria-label y events.onPress es onPress. La cabecera, el cuerpo y las acciones de la anatomía son
// DsCard.Header, DsCard.Body y DsCard.Footer, y el título de la cabecera, DsCard.Title: el Card de Chakra sin su receta, con la del DS.
//
// La raíz es un grupo (role group) nombrado por su título, o por aria-label si no lo tiene o tiene que ser otro. La tarjeta que se pulsa
// lleva un LinkOverlay de Chakra en el título (un a con href, o un button sin él): su ::before cubre toda la tarjeta, así que la tarjeta
// entera responde y el nombre del enlace es el título. Sin título, el enlace va solo, nombrado por aria-label.
//
// Las restricciones del contrato (severity error) se cumplen y avisan: elevated con pressable se pinta outline, y disabled sin pressable no
// hace nada. Unas acciones (DsCard.Footer) en una tarjeta que se pulsa avisan: serían dos cosas que se pulsan una dentro de otra.
import React, { createContext, forwardRef, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { Card, LinkOverlay, useSlotRecipe } from '@chakra-ui/react'

const avisar = (msg) => { if (typeof console !== 'undefined') console.warn(`[DSDD] DsCard: ${msg}`) }
const Contexto = createContext(null)

const usarCard = (parte) => {
  const ctx = useContext(Contexto)
  if (!ctx) avisar(`DsCard.${parte} va dentro de una DsCard.`)
  return ctx
}

// El enlace que cubre la tarjeta: un a con destino, o un button; deshabilitado, ni destino ni foco
function Enlace({ ctx, children, ...resto }) {
  const { href, onPress, disabled, estilos, etiqueta } = ctx
  const comun = { css: estilos.enlace, 'data-dsdd-card-enlace': '', 'aria-label': etiqueta, ...resto }
  if (href) {
    return <LinkOverlay {...comun} href={disabled ? undefined : href} role={disabled ? 'link' : undefined} aria-disabled={disabled || undefined}
      onClick={disabled ? (e) => e.preventDefault() : onPress}>{children}</LinkOverlay>
  }
  return <LinkOverlay asChild {...comun}><button type="button" disabled={disabled} onClick={disabled ? undefined : onPress}>{children}</button></LinkOverlay>
}

const DsCardRoot = forwardRef(function DsCard(props, ref) {
  const { variant: pedida = 'outline', padding = 'md', pressable = false, disabled: pedido = false, href, onPress, 'aria-label': ariaLabel, className, children, ...resto } = props
  // Restricciones del contrato
  if (pressable && pedida === 'elevated') avisar('una tarjeta que se pulsa necesita un borde de 3:1 que la delimite: se pinta outline (config.variant).')
  if (pedido && !pressable) avisar('solo se deshabilita una tarjeta que se pulsa: disabled no hace nada sin pressable.')
  const variant = pressable ? 'outline' : pedida
  const disabled = pressable && pedido
  const receta = useSlotRecipe({ key: 'dsddCard' }), estilos = receta({ variant, padding })
  const uid = useId(), tituloId = `dsdd-card-${uid.replace(/[^a-zA-Z0-9_-]/g, '')}-titulo`
  // DsCard.Title se registra al montarse: el estado vuelve a pintar (nombre del grupo y enlace sin título), la referencia la lee el aviso
  const [conTitulo, setConTitulo] = useState(false), hayTitulo = useRef(false)
  const marcar = useRef((v) => { hayTitulo.current = v; setConTitulo(v) }).current
  const ctx = { pressable, disabled, href, onPress, estilos, tituloId, etiqueta: ariaLabel, marcar, hayTitulo }
  const nombre = ariaLabel ? { 'aria-label': ariaLabel } : conTitulo ? { 'aria-labelledby': tituloId } : {}
  return (
    <Contexto.Provider value={ctx}>
      <Card.Root ref={ref} unstyled css={estilos.root} role="group" {...nombre} data-dsdd-card="" data-variant={variant}
        data-pulsable={pressable ? '' : undefined} data-disabled={disabled ? '' : undefined} aria-disabled={disabled || undefined}
        className={[receta.classNameMap && receta.classNameMap.root, className].filter(Boolean).join(' ')} {...resto}>
        {children}
        {pressable && !conTitulo ? <Enlace ctx={ctx} /> : null}
      </Card.Root>
      {pressable ? <Comprobar ctx={ctx} /> : null}
    </Contexto.Provider>
  )
})

// Tras montarse (un efecto pasivo, que corre después del registro del título): una tarjeta que se pulsa necesita un nombre, un título o
// aria-label
function Comprobar({ ctx }) {
  const { hayTitulo, etiqueta } = ctx
  useEffect(() => { if (!hayTitulo.current && !etiqueta) avisar('una tarjeta que se pulsa necesita un DsCard.Title o aria-label: es el nombre de su enlace.') })
  return null
}

const DsCardHeader = forwardRef(function DsCardHeader(props, ref) {
  const ctx = usarCard('Header')
  return <Card.Header ref={ref} unstyled css={ctx && ctx.estilos.header} data-dsdd-card-header="" {...props} />
})
const DsCardBody = forwardRef(function DsCardBody(props, ref) {
  const ctx = usarCard('Body')
  return <Card.Body ref={ref} unstyled css={ctx && ctx.estilos.body} data-dsdd-card-body="" {...props} />
})
const DsCardFooter = forwardRef(function DsCardFooter(props, ref) {
  const ctx = usarCard('Footer')
  if (ctx && ctx.pressable) avisar('una tarjeta que se pulsa entera no lleva acciones: dos cosas que se pulsan una dentro de otra.')
  return <Card.Footer ref={ref} unstyled css={ctx && ctx.estilos.footer} data-dsdd-card-footer="" {...props} />
})
const DsCardTitle = forwardRef(function DsCardTitle({ as = 'h3', children, ...props }, ref) {
  const ctx = usarCard('Title')
  const registrar = ctx && ctx.marcar
  useLayoutEffect(() => { if (!registrar) return undefined; registrar(true); return () => registrar(false) }, [registrar])
  if (!ctx) return null
  return (
    <Card.Title ref={ref} unstyled as={as} id={ctx.tituloId} css={ctx.estilos.title} data-dsdd-card-title="" {...props}>
      {ctx.pressable ? <Enlace ctx={ctx}>{children}</Enlace> : children}
    </Card.Title>
  )
})

export const DsCard = Object.assign(DsCardRoot, { Header: DsCardHeader, Body: DsCardBody, Footer: DsCardFooter, Title: DsCardTitle })
