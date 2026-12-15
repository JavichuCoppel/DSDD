// Historias del SegmentedButton vivo: DsSegmentedButton de @coppel/dsdd/componentes.
// DsSegmentedButton.Item representa el SegmentedButtonItem (partOf: segmented-button); no tiene historia web propia.
import React from 'react'
import { DsSegmentedButton } from '@coppel/dsdd/componentes'
import contratoSB from '@fuente/componentes/segmented-button/segmented-button.contrato.json'
import contratoItem from '@fuente/componentes/segmented-button-item/segmented-button-item.contrato.json'
import { decoradores, control, de, Rejilla, anotar, Icono } from './comun.jsx'

const type = de(contratoSB, 'config', 'type')

// Opciones de ejemplo: plazos de crédito
const OPCIONES_TEXT = [
  { value: '6',  label: '6 meses' },
  { value: '12', label: '12 meses' },
  { value: '18', label: '18 meses' },
  { value: '24', label: '24 meses' },
]

const OPCIONES_DETAIL = [
  { value: '6',  label: '6 meses',  detail: '$1,250/mes' },
  { value: '12', label: '12 meses', detail: '$685/mes' },
  { value: '18', label: '18 meses', detail: '$480/mes' },
  { value: '24', label: '24 meses', detail: '$375/mes' },
]

const OPCIONES_ICON = [
  { value: 'anterior', label: 'Anterior',  icon: 'chevron-left' },
  { value: 'siguiente', label: 'Siguiente', icon: 'chevron-right' },
  { value: 'subir',    label: 'Subir',     icon: 'chevron-up' },
]

// Delante de la etiqueta (contrato 0.2.0): como mucho dos segmentos. El ejemplo del equipo, «Domicilio» con icono y «Coppel Collect»
// con logotipo. Storybook no lleva los logotipos de la librería: un logotipo de muestra, con su versión clara y su versión oscura.
const LogoMuestra = ({ oscuro }) => (
  <svg viewBox="0 0 36 16" role="img" aria-hidden="true" focusable="false" data-logo-muestra={oscuro ? 'oscuro' : 'claro'}>
    <rect x="0.5" y="0.5" width="35" height="15" rx="3" fill="none" stroke={oscuro ? '#FFFFFF' : '#1A2C8E'} strokeDasharray="3 2" />
    <circle cx="8" cy="8" r="3.5" fill="#FFCD00" /><circle cx="15" cy="8" r="2" fill="#FFCD00" /><circle cx="20" cy="8" r="1.4" fill="#FFCD00" />
  </svg>
)
const LOGO = { onLight: <LogoMuestra />, onDark: <LogoMuestra oscuro /> }
const OPCIONES_DELANTE = [
  { value: 'domicilio', label: 'Domicilio', detail: 'Llega mañana', icon: 'home' },
  { value: 'collect',   label: 'Coppel Collect', detail: 'Recoge en tienda', logo: LOGO },
]

function pintarOpciones(tipoReal, opcionesText, opcionesDetail, opcionesIcon, { itemTestId, itemHint, itemDisabled, delante }) {
  if (delante && delante !== 'ninguno' && tipoReal !== 'icon') {
    return OPCIONES_DELANTE.map((op, i) => (
      <DsSegmentedButton.Item
        key={op.value}
        value={op.value}
        label={op.label}
        detail={tipoReal === 'detail' ? op.detail : undefined}
        icon={delante === 'icono' || !op.logo ? <Icono nombre={op.icon || 'home'} /> : undefined}
        logo={delante === 'logotipo' && op.logo ? op.logo : undefined}
        disabled={itemDisabled && i === 1}
        hint={i === 0 ? itemHint : undefined}
        data-testid={i === 0 ? itemTestId || undefined : undefined}
      />
    ))
  }
  if (tipoReal === 'detail') {
    return opcionesDetail.map((op, i) => (
      <DsSegmentedButton.Item
        key={op.value}
        value={op.value}
        label={op.label}
        detail={op.detail}
        disabled={itemDisabled && i === 1}
        hint={i === 0 ? itemHint : undefined}
        data-testid={i === 0 ? itemTestId || undefined : undefined}
      />
    ))
  }
  if (tipoReal === 'icon') {
    return opcionesIcon.map((op, i) => (
      <DsSegmentedButton.Item
        key={op.value}
        value={op.value}
        icon={<Icono nombre={op.icon} />}
        label={op.label}
        disabled={itemDisabled && i === 1}
        hint={i === 0 ? itemHint : undefined}
        data-testid={i === 0 ? itemTestId || undefined : undefined}
      />
    ))
  }
  return opcionesText.map((op, i) => (
    <DsSegmentedButton.Item
      key={op.value}
      value={op.value}
      label={op.label}
      disabled={itemDisabled && i === 1}
      hint={i === 0 ? itemHint : undefined}
      data-testid={i === 0 ? itemTestId || undefined : undefined}
    />
  ))
}

function pintar(a) {
  const {
    value, defaultValue, onValueChange,
    type: tipoProp = 'text', fullWidth, emphasized, disabled,
    'aria-label': ariaLabel,
    'data-testid': testId,
    itemTestId, itemHint, itemDisabled, delante, anchoTelefono,
  } = a
  const conDelante = delante && delante !== 'ninguno' && tipoProp !== 'icon'
  return (
    <div style={{ padding: '16px', width: anchoTelefono ? 328 : fullWidth ? 320 : 'auto', maxWidth: '100%', boxSizing: anchoTelefono ? 'content-box' : undefined }}>
      <DsSegmentedButton
        value={value}
        // Con iconos, las opciones son otras: si el valor inicial no es una de ellas, se elige la primera (sin elegido no hay indicador)
        defaultValue={value !== undefined ? undefined : conDelante ? OPCIONES_DELANTE[0].value : tipoProp === 'icon' && !OPCIONES_ICON.some((o) => o.value === defaultValue) ? OPCIONES_ICON[0].value : defaultValue}
        type={tipoProp}
        fullWidth={fullWidth || anchoTelefono}
        emphasized={emphasized}
        disabled={disabled}
        aria-label={ariaLabel || 'Plazo'}
        data-testid={testId}
        onValueChange={(v) => { anotar('onValueChange', v); onValueChange?.(v) }}
      >
        {pintarOpciones(tipoProp, OPCIONES_TEXT, OPCIONES_DETAIL, OPCIONES_ICON, { itemTestId, itemHint, itemDisabled, delante })}
      </DsSegmentedButton>
    </div>
  )
}

export const historias = {
  meta: {
    component: DsSegmentedButton,
    decorators: decoradores,
    render: (a) => pintar(a),
    argTypes: {
      type:          control(type, 'Tipo'),
      fullWidth:     control(de(contratoSB, 'config', 'fullWidth'), 'Ancho completo'),
      emphasized:    control(de(contratoSB, 'config', 'emphasized'), 'Énfasis primario'),
      value:         { name: 'Valor elegido (controlado)', description: '`bindings.value` · string', control: 'text', table: { category: 'datos' } },
      'aria-label':  { name: 'Nombre accesible del grupo', description: '`accessibility.label`', control: 'text', table: { category: 'accesibilidad' } },
      onValueChange: { name: 'Al elegir', description: '`events.onValueChange`', action: 'onValueChange', table: { category: 'eventos' } },
      delante:       { name: 'Delante de la etiqueta', description: '`segmented-button-item.data.icon` o `data.logo` con `type` text o detail: icono o logotipo (como mucho dos segmentos)', control: 'select', options: ['ninguno', 'icono', 'logotipo'], table: { category: 'datos' } },
      anchoTelefono: { name: 'Ancho de teléfono (328)', description: 'Solo para ver la etiqueta partida en dos líneas', control: 'boolean', table: { category: 'vista' } },
      disabled:      { name: 'Deshabilitado', description: '`state.disabled` del grupo', control: 'boolean', table: { category: 'estado' } },
      // Props del Item para tests
      itemTestId:  { name: 'componentId del primer ítem', description: '`segmented-button-item.componentId`', control: 'text', table: { category: 'ítem de prueba' } },
      itemHint:    { name: 'Pista del primer ítem', description: '`segmented-button-item.accessibility.hint`', control: 'text', table: { category: 'ítem de prueba' } },
      itemDisabled: { name: 'Deshabilitar segundo ítem', description: '`segmented-button-item.state.disabled`', control: 'boolean', table: { category: 'ítem de prueba' } },
    },
    args: {
      type: type.default,
      defaultValue: '6',
      fullWidth: false,
      emphasized: false,
      disabled: false,
      itemDisabled: false,
      delante: 'ninguno',
      anchoTelefono: false,
    },
    parameters: { docs: { description: { component: contratoSB.description } } },
  },
  Principal: {},
  Tipos: {
    render: (a) => (
      <Rejilla items={type.values.map((v) => [v, pintar({ ...a, type: v })])} />
    ),
    parameters: { controls: { exclude: ['type'] } },
  },
  Enfasis: {
    args: { emphasized: true },
    parameters: { controls: { exclude: ['emphasized'] } },
  },
  AnchoCompleto: {
    args: { fullWidth: true },
    parameters: { controls: { exclude: ['fullWidth'] } },
  },
}
