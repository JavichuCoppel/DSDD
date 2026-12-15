// DsAlert — el Alert del DSDD en web (fuente/componentes/alert). Base: Alert de Chakra UI v3 (Root, Indicator, Content, Title y
// Description), sin su receta y con la del DS. Las props salen de alert.web.md: data.title, data.message y data.linkLabel son title,
// message y linkLabel; bindings.open es open (controlado) o defaultOpen, y cambia con onClose; config.variant, showIcon y dismissible
// van con su nombre; accessibility.closeLabel es closeLabel.
//
// Composición (regla 31 de /dsdd): cerrar ES un DsIconButton tertiary-neutral sm y el enlace ES un DsLink md, sin tokens propios. El
// contrato no da destino al enlace: `linkHref` (solo web) lo pone; sin él, el enlace no navega y solo emite onLinkPress.
//
// Rol: status en todas las variantes, como el contrato; no interrumpe. Que un aviso interrumpa no depende de la variante sino de si
// aparece por algo que acaba de hacer la persona (alert.guia.md, decisión del 17/11/2026), y eso el componente no lo sabe: quien lo
// usa pasa role="alert" cuando lo muestra tras una acción (un formulario enviado con error).
import React, { forwardRef, useState } from 'react'
import { Alert, chakra, useSlotRecipe } from '@chakra-ui/react'
import { DsIconButton } from './DsIconButton.jsx'
import { DsLink } from './DsLink.jsx'
import { Icono } from './iconos.jsx'

const avisar = (msg) => { if (typeof console !== 'undefined') console.warn(`[DSDD] DsAlert: ${msg}`) }
// El icono de cada variante (alert.guia.md, «Variantes y jerarquías»): info, check-mark, alert-info y alert-warning
const ICONO = { info: 'info', success: 'checkmark', error: 'error', warning: 'aviso' }
const palabras = (t) => (typeof t === 'string' ? t.trim().split(/\s+/).filter(Boolean).length : 0)

export const DsAlert = forwardRef(function DsAlert(props, ref) {
  const {
    variant = 'info', title, message, linkLabel, linkHref, open, defaultOpen = true, onClose, onLinkPress,
    showIcon = true, dismissible = true, closeLabel = 'Cerrar', role = 'status', ...resto
  } = props
  const estilos = useSlotRecipe({ key: 'dsddAlert' })({ variant })
  const [abiertaPropia, setAbiertaPropia] = useState(defaultOpen)
  const abierta = open === undefined ? abiertaPropia : open
  if (!abierta) return null
  if (message === undefined || message === null || message === '') avisar('falta el mensaje (data.message).')
  if (palabras(title) > 6) avisar('el título pasa de seis palabras (data.title, maxWords): el detalle va en el mensaje.')

  const cerrar = () => { if (open === undefined) setAbiertaPropia(false); onClose?.() }
  const alEnlace = (destino, e) => { if (!linkHref) e.preventDefault(); onLinkPress?.() }

  return (
    <Alert.Root ref={ref} unstyled css={estilos.root} status={variant} role={role} data-dsdd-alert="" {...resto}>
      {showIcon ? <Alert.Indicator unstyled css={estilos.indicator} aria-hidden="true"><Icono nombre={ICONO[variant] || ICONO.info} /></Alert.Indicator> : null}
      <Alert.Content unstyled css={estilos.content}>
        {title ? <Alert.Title unstyled css={estilos.title}>{title}</Alert.Title> : null}
        <Alert.Description unstyled css={estilos.description}>{message}</Alert.Description>
        {linkLabel ? <DsLink size="md" href={linkHref || '#'} onPress={alEnlace}>{linkLabel}</DsLink> : null}
      </Alert.Content>
      {dismissible ? (
        <chakra.span css={estilos.close}>
          <DsIconButton variant="tertiary-neutral" size="sm" aria-label={closeLabel} onClick={cerrar}><Icono nombre="borrar" /></DsIconButton>
        </chakra.span>
      ) : null}
    </Alert.Root>
  )
})
