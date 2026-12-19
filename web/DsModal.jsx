// DsModal — el Modal del DSDD en web (fuente/componentes/modal). Las props salen de modal.web.md: data.title es `title` y su nombre
// accesible, data.description es `description`, bindings.open es `open` (o `defaultOpen` sin controlarlo) con onClose al cerrarlo la
// persona sin una acción, y config.variant, config.size, config.dismissible y accessibility.urgent van con su nombre.
//
// Sobre Dialog de Chakra UI v3 (Ark/zag), que pone el foco que entra, queda atrapado (Tab da la vuelta) y vuelve al elemento que lo
// abrió, Escape, cerrar al pulsar el velo, `aria-modal` y el `aria-hidden` del resto de la página. Por dentro va siempre controlado:
// con `open` controlado, Escape, cerrar y el velo emiten onClose y el modal sigue abierto mientras `open` diga true.
// La capa va en un Portal cuyo contenedor está junto al componente, como la lista de DsSelect: hereda la clase `dark` del tema, que en
// un Portal al final de body se perdería. Es `position: fixed`, con las capas de modal.scrim.layer y modal.layer. El Root espera a que
// exista el contenedor: así un modal que nace abierto se monta ya dentro, con su foco y su trampa, y no primero en body.
// Cerrar es un DsIconButton tertiary-neutral md y las acciones, los DsButton que pone quien lo usa (regla 31).
import React, { forwardRef, useMemo, useRef, useState } from 'react'
import { Dialog, Portal, chakra, useSlotRecipe } from '@chakra-ui/react'
import { DsIconButton } from './DsIconButton.jsx'
import { Icono } from './iconos.jsx'

const avisar = (msg) => { if (typeof console !== 'undefined') console.warn(`[DSDD] DsModal: ${msg}`) }

// El icono de cada tipo, el mismo que el del Alert y el Toast
const ICONOS = { info: 'info', success: 'checkmark', warning: 'aviso', error: 'error' }
// Lo que recibe el foco con Tab: el primero que se ve de una parte es adonde va el foco al abrir
const TABULABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
const primeroDe = (el) => (el ? [...el.querySelectorAll(TABULABLE)].find((x) => x.getClientRects().length > 0) || null : null)

export const DsModal = forwardRef(function DsModal(props, ref) {
  const {
    title, description, variant = 'default', size = 'md', dismissible = true, urgent = false, closeLabel = 'Cerrar',
    open: openProp, defaultOpen = false, onClose, actions, children, initialFocusEl, finalFocusEl, preventScroll = true,
    'aria-label': label, 'data-testid': testId, ...resto
  } = props
  const estilos = useSlotRecipe({ key: 'dsddModal' })({ variant, size })

  const [propio, setPropio] = useState(defaultOpen)
  const controlado = openProp !== undefined
  const abierto = controlado ? !!openProp : propio
  const avisos = useRef({ onClose, controlado })
  avisos.current = { onClose, controlado }

  // El contenedor del Portal, junto al componente (hereda el tema)
  const [capa, setCapa] = useState(null)
  const contenedor = useMemo(() => ({ current: capa }), [capa])

  const conTitulo = title !== undefined && title !== null && title !== ''
  if (abierto && !conTitulo && !label) avisar('abierto sin title ni aria-label: el diálogo no tiene nombre accesible.')

  // Ark avisa con open: false cuando la persona lo cierra (cerrar, Escape o el velo): es onClose. Abrir solo lo hace `open`
  const alCambiar = ({ open: o }) => {
    if (o) return
    if (!avisos.current.controlado) setPropio(false)
    avisos.current.onClose?.()
  }

  // Foco al abrir: al primer control del contenido o, si no hay, de las acciones; sin ninguno, Ark lo lleva a cerrar o a la caja
  const cuerpo = useRef(null), pie = useRef(null)
  const alAbrir = initialFocusEl || (() => primeroDe(cuerpo.current) || primeroDe(pie.current))

  const tipo = ICONOS[variant]
  return (
    <>
      <chakra.div ref={setCapa} css={estilos.capa} data-dsdd-modal-capa="" />
      {capa ? (
        <Dialog.Root
          open={abierto}
          onOpenChange={alCambiar}
          role={urgent ? 'alertdialog' : 'dialog'}
          aria-label={conTitulo ? undefined : label}
          closeOnEscape={dismissible}
          closeOnInteractOutside={dismissible}
          initialFocusEl={alAbrir}
          finalFocusEl={finalFocusEl}
          preventScroll={preventScroll}
          lazyMount
          unmountOnExit={false}
        >
          <Portal container={contenedor}>
            <Dialog.Backdrop css={estilos.velo} data-dsdd-modal-velo="" />
            <Dialog.Positioner css={estilos.posicion}>
              <Dialog.Content ref={ref} css={estilos.caja} data-testid={testId} data-dsdd-modal="" data-variant={variant} data-size={size} {...resto}>
                <chakra.div css={estilos.cabecera}>
                  {tipo ? <chakra.span css={estilos.icono} aria-hidden="true" data-dsdd-modal-icono=""><Icono nombre={tipo} /></chakra.span> : null}
                  {conTitulo ? <Dialog.Title css={estilos.titulo}>{title}</Dialog.Title> : <chakra.span css={estilos.titulo} />}
                  {dismissible ? (
                    <Dialog.CloseTrigger asChild>
                      <DsIconButton variant="tertiary-neutral" size="md" aria-label={closeLabel} tooltip={false} data-dsdd-modal-cerrar="">
                        <Icono nombre="borrar" />
                      </DsIconButton>
                    </Dialog.CloseTrigger>
                  ) : null}
                </chakra.div>
                {description || children ? (
                  <chakra.div ref={cuerpo} css={estilos.cuerpo} data-dsdd-modal-cuerpo="">
                    {description ? <Dialog.Description css={estilos.descripcion}>{description}</Dialog.Description> : null}
                    {children}
                  </chakra.div>
                ) : null}
                {actions ? <chakra.div ref={pie} css={estilos.acciones} data-dsdd-modal-acciones="">{actions}</chakra.div> : null}
              </Dialog.Content>
            </Dialog.Positioner>
          </Portal>
        </Dialog.Root>
      ) : null}
    </>
  )
})
