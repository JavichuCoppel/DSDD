// Historias del Accordion vivo: DsAccordion de @coppel/dsdd/componentes, con las props de accordion.web.md y accordion-item.web.md.
// DsAccordion.Item representa la sección (accordion-item, partOf: accordion); no tiene historia web propia. Las props del hijo
// (itemTestId, itemDisabled) se aplican a una sección: el componentId a la primera y el deshabilitado a la tercera.
import React from 'react'
import { DsAccordion } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/accordion/accordion.contrato.json'
import { decoradores, accesibles, control, de, anotar, Antes } from './comun.jsx'

const size = de(contrato, 'config', 'size')

// Las preguntas frecuentes de Coppel Pay: una pregunta por sección, con la respuesta en el panel. La primera lleva un enlace en el
// panel (los controles van dentro del panel, nunca en la cabecera): es lo enfocable que hay tras las cabeceras
const SECCIONES = [
  { value: 'what-is', title: '¿Qué es Coppel Pay?', texto: 'Coppel Pay es la forma de pagar a plazos en tiendas en línea con tu crédito Coppel.', enlace: 'Conoce Coppel Pay' },
  { value: 'who', title: '¿Quién puede comprar con Coppel Pay?', texto: 'Cualquier persona con un crédito Coppel activo y su aplicación instalada.' },
  { value: 'where', title: '¿En qué tiendas en línea puedo pagar con Coppel Pay y cómo sé si una tienda lo acepta antes de comprar?', texto: 'En las tiendas que muestran Coppel Pay como forma de pago al terminar la compra.' },
  { value: 'limit', title: '¿Cuál es mi límite de compra?', texto: 'El límite es el disponible de tu crédito Coppel en el momento de pagar.' },
]

function pintar(a) {
  const { size: s, multiple, disabled, value, defaultValue, headingLevel, secciones, sinTitulo, itemDisabled, itemTestId, onValueChange } = a
  const vistas = SECCIONES.slice(0, Math.max(0, Math.min(SECCIONES.length, Number(secciones ?? SECCIONES.length))))
  return (
    <div style={{ width: 560, maxWidth: '100%' }}>
      <DsAccordion
        size={s}
        multiple={multiple}
        disabled={disabled}
        value={value}
        defaultValue={defaultValue}
        headingLevel={headingLevel}
        {...accesibles(a)}
        onValueChange={(v) => { anotar('onValueChange', v.join('|')); onValueChange?.(v) }}
      >
        {vistas.map((x, i) => (
          <DsAccordion.Item
            key={x.value}
            value={x.value}
            title={sinTitulo ? '' : x.title}
            disabled={itemDisabled && x.value === 'where'}
            data-testid={i === 0 ? itemTestId || undefined : undefined}
          >
            <p style={{ margin: 0 }}>{x.texto}{x.enlace ? <> <a href="#coppel-pay">{x.enlace}</a></> : null}</p>
          </DsAccordion.Item>
        ))}
      </DsAccordion>
    </div>
  )
}

export const historias = {
  meta: {
    component: DsAccordion,
    decorators: decoradores,
    // El punto de partida del teclado va delante: la cobertura llega a la primera cabecera con Tab
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16 }}>
        <Antes />
        {pintar(a)}
      </div>
    ),
    argTypes: {
      itemTestId: { name: 'componentId de la primera sección', description: '`accordion-item.componentId` · data-testid de «¿Qué es Coppel Pay?»', control: 'text', table: { category: 'Accesibilidad y tests' } },
      size: control(size, 'Tamaño'),
      multiple: control(de(contrato, 'config', 'multiple'), 'Varias abiertas'),
      disabled: control(de(contrato, 'state', 'disabled'), 'Deshabilitado'),
      // bindings.value: declarado sin valor en args (sin él, el componente no es controlado). Storybook descarta el arg de la URL que no declara
      value: { name: 'Abiertas (controlado)', description: '`bindings.value` · los value de las secciones abiertas', control: 'object', table: { type: { summary: 'string[]' } } },
      defaultValue: { name: 'Abiertas al empezar', description: 'Solo en web · sin controlarlas', control: 'object', table: { type: { summary: 'string[]' } } },
      headingLevel: { name: 'Nivel de encabezado', description: '`accessibility.headingLevel` · de 2 a 6', control: { type: 'number', min: 2, max: 6 }, table: { category: 'Accesibilidad y tests' } },
      itemDisabled: { name: 'Tercera sección deshabilitada', description: '`accordion-item.state.disabled`', control: 'boolean' },
      secciones: { name: 'Secciones', description: 'Cuántas secciones (límite: una sola)', control: { type: 'number', min: 0, max: 4 } },
      sinTitulo: { name: 'Sin títulos', description: 'Límite: todas las secciones con `data.title` vacío', control: 'boolean' },
      onValueChange: { action: 'onValueChange' },
    },
    args: { size: size.default, multiple: false, disabled: false, headingLevel: 3, itemDisabled: false, secciones: 4, sinTitulo: false },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Tamanos: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {size.values.map((s) => (
          <div key={s}>
            <p style={{ marginBottom: 8, fontSize: 12, color: '#666' }}>{s}</p>
            {pintar({ ...a, size: s, defaultValue: ['what-is'] })}
          </div>
        ))}
      </div>
    ),
    parameters: { controls: { exclude: ['size'] } },
  },
  Estados: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        <div><p style={{ marginBottom: 8, fontSize: 12, color: '#666' }}>Una abierta</p>{pintar({ ...a, defaultValue: ['who'] })}</div>
        <div><p style={{ marginBottom: 8, fontSize: 12, color: '#666' }}>Varias abiertas (multiple)</p>{pintar({ ...a, multiple: true, defaultValue: ['what-is', 'who'] })}</div>
        <div><p style={{ marginBottom: 8, fontSize: 12, color: '#666' }}>Una sección deshabilitada</p>{pintar({ ...a, itemDisabled: true })}</div>
        <div><p style={{ marginBottom: 8, fontSize: 12, color: '#666' }}>Todo deshabilitado, con una abierta</p>{pintar({ ...a, disabled: true, defaultValue: ['what-is'] })}</div>
      </div>
    ),
    parameters: { controls: { exclude: ['value', 'defaultValue'] } },
  },
}
