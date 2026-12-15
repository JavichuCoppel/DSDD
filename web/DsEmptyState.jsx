// DsEmptyState — el EmptyState del DSDD en web (fuente/componentes/empty-state), sobre el EmptyState de Chakra UI v3. Cada prop sale de
// la tabla «Cómo se llama cada parte del contrato» de empty-state.web.md: data.illustration es un elemento que se pinta oculto al
// lector (es decorativo); data.title es un encabezado del nivel de accessibility.headingLevel; las dos acciones son DsButton primary y
// secondary (regla 31), md en lg y sm en sm, y la secundaria solo sale con la principal. La receta sale del contrato y de los tokens.
import React, { forwardRef, useEffect } from 'react'
import { EmptyState, chakra, useSlotRecipe } from '@chakra-ui/react'
import { DsButton } from './DsButton.jsx'

const avisar = (msg) => { if (typeof console !== 'undefined') console.warn(`[DSDD] DsEmptyState: ${msg}`) }
// La talla del Button de las acciones en cada talla del EmptyState (anatomía del contrato: «md en lg y sm en sm»)
const TALLA_BOTON = { lg: 'md', sm: 'sm' }
// Los niveles que admite accessibility.headingLevel («de 2 a 6»)
const NIVELES = [2, 3, 4, 5, 6]
const conTexto = (x) => x != null && String(x).trim() !== ''

export const DsEmptyState = forwardRef(function DsEmptyState(props, ref) {
  const {
    size = 'lg', illustration, title, description, primaryActionLabel, secondaryActionLabel,
    onPrimaryActionPress, onSecondaryActionPress, headingLevel = 2, ...resto
  } = props
  const estilos = useSlotRecipe({ key: 'dsddEmptyState' })({ size })
  const pedido = Number(headingLevel), nivel = NIVELES.includes(pedido) ? pedido : 2
  const hayTitulo = conTexto(title), hayPrincipal = conTexto(primaryActionLabel), haySecundaria = conTexto(secondaryActionLabel)

  // Los usos que el contrato prohíbe o desaconseja se avisan en la consola, una vez por cambio
  useEffect(() => { if (!hayTitulo) avisar('falta title (data.title): sin él no hay encabezado y el bloque no dice qué falta.') }, [hayTitulo])
  useEffect(() => { if (pedido !== nivel) avisar(`headingLevel ${headingLevel} no está entre 2 y 6: se pinta un h2.`) }, [pedido, nivel, headingLevel])
  useEffect(() => {
    if (haySecundaria && !hayPrincipal) avisar('secondaryActionLabel sin primaryActionLabel: la acción secundaria solo sale con la principal.')
  }, [haySecundaria, hayPrincipal])
  // Restricción del contrato (severity: warning): en lg, el spot
  useEffect(() => {
    if (size === 'lg' && !illustration) avisar('size lg sin illustration: un EmptyState de pantalla completa lleva su spot.')
  }, [size, illustration])

  const talla = TALLA_BOTON[size] || TALLA_BOTON.lg
  return (
    <EmptyState.Root ref={ref} css={estilos.root} data-dsdd-empty-state="" {...resto} role="status">
      <EmptyState.Content css={estilos.content}>
        {illustration ? (
          <EmptyState.Indicator aria-hidden="true" css={estilos.indicator} data-dsdd-empty-state-illustration="">
            {illustration}
          </EmptyState.Indicator>
        ) : null}
        {/* tabIndex -1: el producto puede llevar el foco al título cuando la persona quitó lo último (empty-state.web.md, teclado) */}
        {hayTitulo ? (
          <EmptyState.Title as={`h${nivel}`} tabIndex={-1} css={estilos.title} data-dsdd-empty-state-title="">{title}</EmptyState.Title>
        ) : null}
        {conTexto(description) ? (
          <EmptyState.Description css={estilos.description} data-dsdd-empty-state-description="">{description}</EmptyState.Description>
        ) : null}
        {hayPrincipal ? (
          <chakra.div css={estilos.actions} data-dsdd-empty-state-actions="">
            <DsButton type="button" variant="primary" size={talla} onClick={() => onPrimaryActionPress?.()} data-dsdd-empty-state-primary="">
              {primaryActionLabel}
            </DsButton>
            {haySecundaria ? (
              <DsButton type="button" variant="secondary" size={talla} onClick={() => onSecondaryActionPress?.()} data-dsdd-empty-state-secondary="">
                {secondaryActionLabel}
              </DsButton>
            ) : null}
          </chakra.div>
        ) : null}
      </EmptyState.Content>
    </EmptyState.Root>
  )
})
