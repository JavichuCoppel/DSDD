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

function pintarOpciones(tipoReal, opcionesText, opcionesDetail, opcionesIcon, { itemTestId, itemHint, itemDisabled }) {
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
    itemTestId, itemHint, itemDisabled,
  } = a
  return (
    <div style={{ padding: '16px', width: fullWidth ? 320 : 'auto', maxWidth: '100%' }}>
      <DsSegmentedButton
        value={value}
        // Con iconos, las opciones son otras: si el valor inicial no es una de ellas, se elige la primera (sin elegido no hay indicador)
        defaultValue={value !== undefined ? undefined : tipoProp === 'icon' && !OPCIONES_ICON.some((o) => o.value === defaultValue) ? OPCIONES_ICON[0].value : defaultValue}
        type={tipoProp}
        fullWidth={fullWidth}
        emphasized={emphasized}
        disabled={disabled}
        aria-label={ariaLabel || 'Plazo'}
        data-testid={testId}
        onValueChange={(v) => { anotar('onValueChange', v); onValueChange?.(v) }}
      >
        {pintarOpciones(tipoProp, OPCIONES_TEXT, OPCIONES_DETAIL, OPCIONES_ICON, { itemTestId, itemHint, itemDisabled })}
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
