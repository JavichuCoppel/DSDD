// Historias del SegmentedButton vivo: DsSegmentedButton de @coppel/dsdd/componentes.
// DsSegmentedButton.Item representa el SegmentedButtonItem (partOf: segmented-button); no tiene historia web propia.
import React from 'react'
import { DsSegmentedButton } from '@coppel/dsdd/componentes'
import contratoSB from '@fuente/componentes/segmented-button/segmented-button.contrato.json'
import contratoItem from '@fuente/componentes/segmented-button-item/segmented-button-item.contrato.json'
import { decoradores, control, de, Rejilla, anotar, Icono } from './comun.jsx'

const type = de(contratoSB, 'config', 'type')

// Opciones de ejemplo: plazos de crédito, tres como en el site (con texto, tres segmentos en un teléfono: con cuatro no cabe «meses» y
// ninguna palabra se parte, contrato 0.3.0)
const OPCIONES_TEXT = [
  { value: '6',  label: '6 meses' },
  { value: '12', label: '12 meses' },
  { value: '18', label: '18 meses' },
]

const OPCIONES_DETAIL = [
  { value: '6',  label: '6 meses',  detail: '$2,400 al mes' },
  { value: '12', label: '12 meses', detail: '$1,250 al mes' },
  { value: '18', label: '18 meses', detail: '$870 al mes' },
]

// Solo para la cobertura: el primer segmento con una palabra que no cabe en su segmento, para ver que se sale pero no se parte
const PALABRA_LARGA = 'Transferencias'
const etiqueta = (op, i, larga) => (larga && i === 0 ? PALABRA_LARGA : op.label)

const OPCIONES_ICON = [
  { value: 'anterior', label: 'Anterior',  icon: 'chevron-left' },
  { value: 'siguiente', label: 'Siguiente', icon: 'chevron-right' },
  { value: 'subir',    label: 'Subir',     icon: 'chevron-up' },
]

// Delante de la etiqueta (contrato 0.2.0): un icono con type text o detail, como mucho dos segmentos. El ejemplo del equipo; en 328,
// «Coppel Collect» no cabe en una línea con su icono delante
const OPCIONES_DELANTE = [
  { value: 'domicilio', label: 'Domicilio', detail: 'Llega mañana', icon: 'home' },
  { value: 'collect',   label: 'Coppel Collect', detail: 'Recoge en tienda', icon: 'cart' },
]

// config.type image (contrato 0.3.0): la imagen sola, sin teñir, con su versión para fondo oscuro en Coppel Dark, en todos los segmentos, y
// sin énfasis primario (15/12/2026: con «Énfasis primario» encendido, el componente lo ignora y avisa). Storybook no lleva los logotipos de
// la librería: dos imágenes de muestra con la proporción de las del site (el logotipo de Coppel, 232 × 48, y la de métodos de pago,
// 58 × 40) y, con «Imagen más ancha que el segmento», dos de 10 × 1 para ver que se reducen enteras sin salirse
const LogoMuestra = ({ oscuro, ancho, w: w0 = 232, h: h0 = 48 }) => {
  const w = ancho ? 400 : w0, h = ancho ? 40 : h0
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-hidden="true" focusable="false" data-logo-muestra={oscuro ? 'oscuro' : 'claro'}>
      <rect x="2" y="2" width={w - 4} height={h - 4} rx="8" fill="none" stroke={oscuro ? '#FFFFFF' : '#1A2C8E'} strokeWidth="3" strokeDasharray="10 6" />
      <circle cx={h / 2} cy={h / 2} r={h / 4} fill="#FFCD00" /><circle cx={h * 1.1} cy={h / 2} r={h / 7} fill="#FFCD00" />
    </svg>
  )
}
const opcionesImagen = (ancho) => [
  { value: 'credito', label: 'Crédito Coppel', image: <LogoMuestra ancho={ancho} />, imageOnDark: <LogoMuestra ancho={ancho} oscuro /> },
  { value: 'tarjeta', label: 'Tarjeta', image: <LogoMuestra ancho={ancho} w={58} h={40} />, imageOnDark: <LogoMuestra ancho={ancho} w={58} h={40} oscuro /> },
]

function pintarOpciones(tipoReal, opcionesText, opcionesDetail, opcionesIcon, { itemTestId, itemHint, itemDisabled, delante, imagenAncha, etiquetaLarga }) {
  if (tipoReal === 'image') {
    return opcionesImagen(imagenAncha).map((op, i) => (
      <DsSegmentedButton.Item
        key={op.value}
        value={op.value}
        label={etiqueta(op, i, etiquetaLarga)}
        image={op.image}
        imageOnDark={op.imageOnDark}
        disabled={itemDisabled && i === 1}
        hint={i === 0 ? itemHint : undefined}
        data-testid={i === 0 ? itemTestId || undefined : undefined}
      />
    ))
  }
  if (delante === 'icono' && tipoReal !== 'icon') {
    return OPCIONES_DELANTE.map((op, i) => (
      <DsSegmentedButton.Item
        key={op.value}
        value={op.value}
        label={etiqueta(op, i, etiquetaLarga)}
        detail={tipoReal === 'detail' ? op.detail : undefined}
        icon={<Icono nombre={op.icon} />}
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
        label={etiqueta(op, i, etiquetaLarga)}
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
        label={etiqueta(op, i, etiquetaLarga)}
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
      label={etiqueta(op, i, etiquetaLarga)}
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
    itemTestId, itemHint, itemDisabled, delante, anchoTelefono, imagenAncha, etiquetaLarga,
  } = a
  const conDelante = delante === 'icono' && tipoProp !== 'icon' && tipoProp !== 'image'
  const OPCIONES_IMAGE = opcionesImagen(false)
  return (
    <div style={{ padding: '16px', width: anchoTelefono ? 328 : fullWidth ? 320 : 'auto', maxWidth: '100%', boxSizing: anchoTelefono ? 'content-box' : undefined }}>
      <DsSegmentedButton
        value={value}
        // Con iconos, las opciones son otras: si el valor inicial no es una de ellas, se elige la primera (sin elegido no hay indicador)
        defaultValue={value !== undefined ? undefined : conDelante ? OPCIONES_DELANTE[0].value : tipoProp === 'icon' && !OPCIONES_ICON.some((o) => o.value === defaultValue) ? OPCIONES_ICON[0].value : tipoProp === 'image' && !OPCIONES_IMAGE.some((o) => o.value === defaultValue) ? OPCIONES_IMAGE[0].value : defaultValue}
        type={tipoProp}
        fullWidth={fullWidth || anchoTelefono}
        emphasized={emphasized}
        disabled={disabled}
        aria-label={ariaLabel || 'Plazo'}
        data-testid={testId}
        onValueChange={(v) => { anotar('onValueChange', v); onValueChange?.(v) }}
      >
        {pintarOpciones(tipoProp, OPCIONES_TEXT, OPCIONES_DETAIL, OPCIONES_ICON, { itemTestId, itemHint, itemDisabled, delante, imagenAncha, etiquetaLarga })}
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
      delante:       { name: 'Delante de la etiqueta', description: '`segmented-button-item.data.icon` con `type` text o detail (como mucho dos segmentos). Un logotipo no va delante: va solo, con `type` image', control: 'select', options: ['ninguno', 'icono'], table: { category: 'datos' } },
      imagenAncha:   { name: 'Imagen más ancha que el segmento', description: 'Con `type` image: una imagen de 10 × 1, para ver que se reduce entera sin salirse del segmento', control: 'boolean', table: { category: 'vista' } },
      anchoTelefono: { name: 'Ancho de teléfono (328)', description: 'Solo para ver la etiqueta partida en dos líneas', control: 'boolean', table: { category: 'vista' } },
      disabled:      { name: 'Deshabilitado', description: '`state.disabled` del grupo', control: 'boolean', table: { category: 'estado' } },
      // Props del Item para tests
      itemTestId:  { name: 'componentId del primer ítem', description: '`segmented-button-item.componentId`', control: 'text', table: { category: 'ítem de prueba' } },
      itemHint:    { name: 'Pista del primer ítem', description: '`segmented-button-item.accessibility.hint`', control: 'text', table: { category: 'ítem de prueba' } },
      itemDisabled: { name: 'Deshabilitar segundo ítem', description: '`segmented-button-item.state.disabled`', control: 'boolean', table: { category: 'ítem de prueba' } },
      etiquetaLarga: { name: 'Primera etiqueta con una palabra que no cabe', description: 'Solo para la cobertura: «Transferencias» en el primer segmento, que no cabe en su parte del carril y no se parte (nunca se parte una palabra): todos los segmentos crecen hasta ella y el carril se desplaza', control: 'boolean', table: { category: 'ítem de prueba' } },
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
      imagenAncha: false,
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
