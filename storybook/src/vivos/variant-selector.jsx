// Historias del VariantSelector vivo: DsVariantSelector y DsVariantSelector.Option de @coppel/dsdd/componentes,
// con las props de variant-selector.web.md. DsVariantSelector.Option representa la parte variant-selector-option
// (partOf: variant-selector); no tiene historia web propia.
import React from 'react'
import { DsVariantSelector } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/variant-selector/variant-selector.contrato.json'
import { decoradores, accesibles, control, de, anotar } from './comun.jsx'

const type = de(contrato, 'config', 'type')

// Opciones de texto (tallas)
const OPCIONES_TEXT = [
  { value: '25', label: '25', price: 899 },
  { value: '26', label: '26', price: 699, previousPrice: 899 },
  { value: '27', label: '27', price: 899, soldOut: true },
  { value: '28', label: '28', price: 899 },
]

// Opciones de muestra (colores)
const OPCIONES_SWATCH = [
  { value: 'azul-marino', label: 'Azul marino', swatch: '#1F2A44' },
  { value: 'rosa', label: 'Rosa', swatch: '#F4C6CC' },
  { value: 'blanco', label: 'Blanco', swatch: '#FFFFFF' },
  { value: 'negro', label: 'Negro (agotado)', swatch: '#1A1A1A', soldOut: true },
]

function pintarOpciones(opciones, conPrecio, opcionTestId, opcionAriaLabel, opcionHint) {
  return opciones.map((op, i) => (
    <DsVariantSelector.Option
      key={op.value}
      value={op.value}
      label={op.label}
      swatch={op.swatch}
      price={conPrecio && op.price != null ? op.price : undefined}
      previousPrice={conPrecio && op.previousPrice != null ? op.previousPrice : undefined}
      soldOut={op.soldOut || false}
      aria-label={i === 0 ? opcionAriaLabel || undefined : undefined}
      hint={i === 0 && opcionHint ? opcionHint : undefined}
      data-testid={i === 0 ? opcionTestId || undefined : undefined}
    />
  ))
}

function pintar(a) {
  const {
    type: t, required, invalid, disabled,
    onValueChange, helperText, errorText, ariaLabel, value,
    opcionTestId, opcionAriaLabel, opcionHint, conPrecio, itemSoldOut,
  } = a

  const esSwatch = t === 'swatch'
  const opciones = esSwatch ? OPCIONES_SWATCH : OPCIONES_TEXT.map((op) => ({
    ...op,
    soldOut: op.soldOut || (itemSoldOut && op.value === '28'),
  }))

  return (
    <form onSubmit={(e) => { e.preventDefault() }}>
      <DsVariantSelector
        type={t}
        label={esSwatch ? 'Color' : 'Talla'}
        helperText={helperText}
        errorText={errorText}
        required={required}
        invalid={invalid}
        disabled={disabled}
        aria-label={ariaLabel}
        {...accesibles(a)}
        value={value}
        onValueChange={(v) => { anotar('onValueChange', v); onValueChange?.(v) }}
      >
        {pintarOpciones(opciones, conPrecio, opcionTestId, opcionAriaLabel, opcionHint)}
      </DsVariantSelector>
      <button type="submit" style={{ marginTop: 16 }}>Agregar al carrito</button>
    </form>
  )
}

export const historias = {
  meta: {
    component: DsVariantSelector,
    decorators: decoradores,
    render: (a) => pintar(a),
    argTypes: {
      opcionTestId: { name: 'componentId de la primera opción', description: '`variant-selector-option.componentId` · data-testid de la primera opción', control: 'text', table: { category: 'Accesibilidad y tests' } },
      opcionAriaLabel: { name: 'Nombre accesible de la primera opción', description: '`variant-selector-option.accessibility.label`', control: 'text', table: { category: 'Accesibilidad y tests' } },
      opcionHint: { name: 'Pista de la primera opción', description: '`variant-selector-option.accessibility.hint`', control: 'text', table: { category: 'Accesibilidad y tests' } },
      type: control(type, 'Tipo'),
      required: control(de(contrato, 'config', 'required'), 'Requerido'),
      invalid: control(de(contrato, 'state', 'invalid'), 'Con error'),
      disabled: control(de(contrato, 'state', 'disabled'), 'Desactivado'),
      helperText: { name: 'Texto de apoyo', description: '`data.helperText` · texto bajo las opciones cuando no hay error', control: 'text', table: { type: { summary: 'string' }, defaultValue: { summary: '—' } } },
      errorText: { name: 'Texto de error', description: '`data.errorText` · texto de error bajo las opciones', control: 'text', table: { type: { summary: 'string' }, defaultValue: { summary: '—' } } },
      ariaLabel: { name: 'aria-label', description: '`accessibility.label` · etiqueta accesible alternativa a la leyenda visible', control: 'text', table: { type: { summary: 'string' }, defaultValue: { summary: '—' } } },
      conPrecio: { name: 'Con precio', description: '`data.price` y `data.previousPrice` · opciones con precio por variante (solo con type=text)', control: 'boolean', table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } } },
      itemSoldOut: { name: 'Opción 28 agotada', description: '`state.soldOut` de la opción individual', control: 'boolean', table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } } },
      value: control(de(contrato, 'bindings', 'value'), 'Valor seleccionado (controlado)'),
      onValueChange: { action: 'onValueChange' },
    },
    args: {
      type: type.default,
      required: false,
      invalid: false,
      disabled: false,
      helperText: undefined,
      errorText: 'Elige una talla para agregar al carrito',
      conPrecio: false,
      itemSoldOut: false,
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Tipos: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {type.values.map((t) => (
          <div key={t}>
            <p style={{ marginBottom: 8, fontSize: 12, color: 'var(--dsdd-rotulo)' }}>{t}</p>
            {pintar({ ...a, type: t })}
          </div>
        ))}
      </div>
    ),
    parameters: { controls: { exclude: ['type'] } },
  },
}
