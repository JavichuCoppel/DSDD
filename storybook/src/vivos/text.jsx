// Historias del Text vivo: DsText de @coppel/dsdd/componentes, con las props de text.web.md
import React from 'react'
import { DsText } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/text/text.contrato.json'
import { decoradores, control, de, Rejilla, anotar } from './comun.jsx'

const estiloConf = de(contrato, 'config', 'textStyle')
const colorConf = de(contrato, 'config', 'color')
const alinear = de(contrato, 'config', 'align')
const maxLines = de(contrato, 'config', 'maxLines')
const TEXTO_LARGO = 'El envío gratis aplica en pedidos seleccionados. Consulta los términos y condiciones en nuestra página de ayuda.'
const TEXTO_ENLACE = <>Al continuar aceptas los <a href="/terminos">términos y condiciones</a> de Coppel.</>
const pintar = ({ text, withLink, maxLines: ml, onLinkPress: olp, ...a }) => (
  <DsText maxLines={ml || undefined} onLinkPress={olp} {...a}>
    {withLink ? TEXTO_ENLACE : text}
  </DsText>
)

export const historias = {
  meta: {
    component: DsText, decorators: decoradores, render: pintar,
    argTypes: {
      textStyle: control(estiloConf, 'Estilo'),
      color: control(colorConf, 'Color'),
      align: control(alinear, 'Alineación'),
      maxLines: control(maxLines, 'Máx. líneas'),
      text: control(de(contrato, 'data', 'text'), 'Texto'),
      withLink: { name: 'Con enlace', description: '`data.text` con un `<a>` hijo para probar `events.onLinkPress`', control: 'boolean', table: { type: { summary: 'sí / no' }, defaultValue: { summary: 'no' } } },
      onLinkPress: { name: 'events.onLinkPress', description: 'Se llama al pulsar un enlace con su href', action: 'onLinkPress' },
    },
    args: {
      textStyle: estiloConf.default, color: colorConf.default, align: alinear.default,
      text: 'El envío gratis aplica en pedidos seleccionados.',
      withLink: false,
      onLinkPress: (href) => anotar('onLinkPress', href),
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Estilos: {
    render: (a) => (
      <Rejilla items={estiloConf.values.map((v) => [v, pintar({ ...a, textStyle: v, text: `${v} — ${a.text}` })])} />
    ),
    parameters: { controls: { exclude: ['textStyle'] } },
  },
  Corte: {
    render: (a) => <DsText textStyle={a.textStyle} color={a.color} maxLines={2}>{TEXTO_LARGO}</DsText>,
    parameters: { controls: { exclude: ['maxLines', 'withLink'] } },
  },
  Enlace: {
    render: (a) => (
      <DsText textStyle={a.textStyle} color={a.color} onLinkPress={(href) => anotar('onLinkPress', href)}>
        {TEXTO_ENLACE}
      </DsText>
    ),
    parameters: { controls: { exclude: ['withLink', 'maxLines'] } },
  },
}
