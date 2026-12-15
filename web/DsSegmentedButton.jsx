// DsSegmentedButton — el SegmentedButton del DSDD en web (fuente/componentes/segmented-button).
// Base: SegmentGroup de Chakra UI v3 (Root, Indicator, Item, ItemText, ItemHiddenInput).
// DsSegmentedButton.Item es el SegmentedButtonItem (partOf: segmented-button): vive siempre dentro del padre.
// config.type determina qué se pinta en cada Item: text (etiqueta), detail (etiqueta + detalle), icon (solo icono). Con text o detail,
// el Item puede llevar delante de la etiqueta un icono (icon) o un logotipo (logo: { onLight, onDark }), nunca los dos (contrato 0.2.0).
// El Indicator (caja de superficie deslizante) lo gestiona Chakra: position absolute + transición.
// Roving tabindex nativo de Ark: Tab entra en el elegido, flechas navegan y eligen.
import React, { forwardRef, createContext, useContext, useId } from 'react'
import { chakra, useSlotRecipe, SegmentGroup, VisuallyHidden } from '@chakra-ui/react'

// Contexto para pasar config del padre a los items
const SBCtx = createContext({ type: 'text', emphasized: false })

// ── DsSegmentedButtonItem ─────────────────────────────────────────────────
const DsSegmentedButtonItem = forwardRef(function DsSegmentedButtonItem(props, ref) {
  const {
    value,
    icon,
    logo,
    label,
    detail,
    disabled = false,
    hint,
    'data-testid': testId,
    ...resto
  } = props

  const { type, estilos } = useContext(SBCtx)
  const hintId = useId()
  // data.logo es excluyente con data.icon y no vale con type icon (un logotipo no es un nombre accesible): en esos casos no se pinta
  const logoValido = Boolean(logo) && !icon && type !== 'icon'
  const delante = type !== 'icon' && icon
    ? <chakra.span aria-hidden="true" css={estilos.leading} data-dsdd-sb-leading="">{icon}</chakra.span>
    : logoValido
      ? (
        <>
          <chakra.span aria-hidden="true" css={estilos.logo} data-dsdd-sb-logo="light">{logo.onLight}</chakra.span>
          <chakra.span aria-hidden="true" css={estilos.logo} data-dsdd-sb-logo="dark">{logo.onDark ?? logo.onLight}</chakra.span>
        </>
      )
      : null

  return (
    <SegmentGroup.Item
      ref={ref}
      value={value}
      disabled={disabled}
      aria-describedby={hint ? hintId : undefined}
      css={estilos.item}
      data-testid={testId}
      data-dsdd-segmented-button-item=""
      {...resto}
    >
      <SegmentGroup.ItemText css={estilos.itemText}>
        {type === 'icon' && icon ? (
          <>
            {/* Con icono, el label va oculto como nombre accesible */}
            <chakra.span aria-hidden="true" css={{ display: 'inline-flex', flexShrink: 0, '& svg': { width: '1em', height: '1em' } }}>{icon}</chakra.span>
            <VisuallyHidden>{label}</VisuallyHidden>
          </>
        ) : (
          <>
            {delante
              ? <chakra.span css={estilos.row} data-dsdd-sb-row="">{delante}<chakra.span>{label}</chakra.span></chakra.span>
              : <chakra.span>{label}</chakra.span>}
            {type === 'detail' && detail && (
              <chakra.span css={estilos.detail} data-dsdd-sb-detail="">{detail}</chakra.span>
            )}
          </>
        )}
      </SegmentGroup.ItemText>
      {/* Input oculto para accesibilidad nativa (roving tabindex gestionado por Ark) */}
      <SegmentGroup.ItemHiddenInput />
      {/* Pista accesible para el elemento deshabilitado */}
      {hint && (
        <chakra.span id={hintId} hidden>{hint}</chakra.span>
      )}
    </SegmentGroup.Item>
  )
})

// ── DsSegmentedButton ─────────────────────────────────────────────────────
export const DsSegmentedButton = forwardRef(function DsSegmentedButton(props, ref) {
  const {
    value: valueProp,
    defaultValue,
    onValueChange,
    type = 'text',
    fullWidth = false,
    emphasized = false,
    'aria-label': ariaLabel,
    'data-testid': testId,
    children,
    ...resto
  } = props

  const estilos = useSlotRecipe({ key: 'dsddSegmentedButton' })({ type, fullWidth, emphasized })

  const handleValueChange = ({ value }) => {
    onValueChange?.(value)
  }

  return (
    <SBCtx.Provider value={{ type, emphasized, estilos }}>
      <SegmentGroup.Root
        ref={ref}
        value={valueProp !== undefined ? String(valueProp) : undefined}
        defaultValue={defaultValue !== undefined ? String(defaultValue) : undefined}
        onValueChange={handleValueChange}
        aria-label={ariaLabel}
        // accessibility.label manda sobre la etiqueta visible: sin quitar el aria-labelledby de Ark, el lector no lo oye (tanda T3)
        aria-labelledby={ariaLabel ? null : undefined}
        css={estilos.root}
        data-testid={testId}
        data-dsdd-segmented-button=""
        {...resto}
      >
        {/* El Indicator es la caja de superficie que se desliza al elemento elegido */}
        <SegmentGroup.Indicator css={estilos.indicator} data-dsdd-sb-indicator="" />
        {children}
      </SegmentGroup.Root>
    </SBCtx.Provider>
  )
})

DsSegmentedButton.Item = DsSegmentedButtonItem
