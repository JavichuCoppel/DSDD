// Historias de la DescriptionList viva: DsDescriptionList de @coppel/dsdd/componentes, con sus filas DsDescriptionList.Item
// (description-list-item, partOf: description-list, sin historia web propia). La primera fila toma sus props de los controles (las de la
// fila llevan nombre propio: itemLinkLabel, itemActionLabel, itemTestId); las demás son fijas: un texto y el total destacado.
// Delante va el botón de partida del teclado (Antes): la cobertura llega con Tab al enlace o al botón de la fila.
import React from 'react'
import { DsDescriptionList } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/description-list/description-list.contrato.json'
import fila from '@fuente/componentes/description-list-item/description-list-item.contrato.json'
import { decoradores, accesibles, control, de, anotar, Icono, Antes } from './comun.jsx'

const size = de(contrato, 'config', 'size'), orientation = de(contrato, 'config', 'orientation'), valueAlign = de(contrato, 'config', 'valueAlign'), divider = de(contrato, 'config', 'divider')
const valueType = de(fila, 'config', 'valueType'), action = de(fila, 'config', 'action'), emphasized = de(fila, 'config', 'emphasized'), negative = de(fila, 'config', 'negative')
const deHijo = (nombre, descripcion) => ({ name: nombre, description: descripcion, control: 'text', table: { category: 'Accesibilidad y tests' } })

function pintar(a) {
  return (
    <div style={{ width: 420 }}>
      <DsDescriptionList title={a.title} size={a.size} orientation={a.orientation} divider={a.divider}
        // valueAlign solo si cambia del valor por defecto: así la restricción del contrato (vertical sin valueAlign) se puede probar
        valueAlign={a.valueAlign === valueAlign.default ? undefined : a.valueAlign} {...accesibles(a)}>
        <DsDescriptionList.Item term={a.term} value={a.value} amount={a.amount} valueType={a.valueType} action={a.action}
          linkLabel={a.itemLinkLabel} actionLabel={a.itemActionLabel} actionIcon={<Icono nombre="info" />}
          emphasized={a.emphasized} negative={a.negative} data-testid={a.itemTestId || undefined}
          onActionPress={() => { anotar('onActionPress'); a.onActionPress?.() }} />
        <DsDescriptionList.Item term="Envío" value="Gratis" />
        <DsDescriptionList.Item term="Total" valueType="price" amount={4800} emphasized />
      </DsDescriptionList>
    </div>
  )
}

export const historias = {
  meta: {
    component: DsDescriptionList, decorators: decoradores, render: (a) => <><Antes />{pintar(a)}</>,
    argTypes: {
      title: control(de(contrato, 'data', 'title'), 'Título'),
      size: control(size, 'Tamaño'), orientation: control(orientation, 'Orientación'), valueAlign: control(valueAlign, 'Alineación del valor'), divider: control(divider, 'Separador'),
      term: control(de(fila, 'data', 'term'), 'Término (primera fila)'), value: control(de(fila, 'data', 'value'), 'Valor (primera fila)'),
      amount: control(de(fila, 'data', 'amount'), 'Importe (primera fila)'),
      valueType: control(valueType, 'Tipo de valor (primera fila)'), action: control(action, 'Acción (primera fila)'),
      itemLinkLabel: control({ ...de(fila, 'data', 'linkLabel'), name: 'data.linkLabel' }, 'Texto del enlace (primera fila)'),
      emphasized: control(emphasized, 'Destacada (primera fila)'), negative: control(negative, 'Resta (primera fila)'),
      itemActionLabel: deHijo('Nombre accesible del botón (primera fila)', '`description-list-item.accessibility.actionLabel`'),
      itemTestId: deHijo('componentId de la primera fila', '`description-list-item.componentId` · data-testid del div de la fila'),
      onActionPress: { action: 'onActionPress' },
    },
    args: {
      title: 'Resumen de compra', size: size.default, orientation: orientation.default, valueAlign: valueAlign.default, divider: divider.default,
      term: 'Fecha de entrega', value: '17 de agosto de 2026', amount: 5300, valueType: valueType.default, action: action.default,
      itemLinkLabel: 'Cambiar', itemActionLabel: 'Más información sobre la fecha de entrega', emphasized: emphasized.default, negative: negative.default,
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {pintar({ ...a, term: 'Subtotal', valueType: 'price', value: '', valueAlign: 'end', title: 'Resumen de compra' })}
        {pintar({ ...a, term: 'Dirección de entrega', value: 'Av. Constitución 2050, Col. Centro, Monterrey, N. L.', orientation: 'vertical', action: 'link', title: 'Datos de entrega' })}
        {pintar({ ...a, term: 'Número de pedido', value: '4521-889', action: 'icon-button', title: 'Pedido' })}
      </div>
    ),
    parameters: { controls: { exclude: ['orientation', 'valueAlign'] } },
  },
  Tamanos: {
    render: (a) => <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>{size.values.map((s) => <div key={s}>{pintar({ ...a, size: s, title: `Tamaño ${s}` })}</div>)}</div>,
    parameters: { controls: { exclude: ['size'] } },
  },
}
