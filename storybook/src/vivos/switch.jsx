// Historias del Switch vivo: DsSwitch de @coppel/dsdd/componentes, con las props de switch.web.md
import React from 'react'
import { DsSwitch } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/switch/switch.contrato.json'
import { decoradores, control, de, Rejilla, anotar } from './comun.jsx'

const size = de(contrato, 'config', 'size')

// Renderizado con captura de eventos para cobertura
const pintar = ({ onCheckedChange, ...a }) => (
  <DsSwitch {...a} onCheckedChange={(v) => { anotar('onCheckedChange', v); onCheckedChange?.(v) }} />
)

export const historias = {
  meta: {
    component: DsSwitch,
    decorators: decoradores,
    argTypes: {
      label: control('data.label', 'Etiqueta'),
      helperText: control('data.helperText', 'Texto de ayuda'),
      checked: de(contrato, 'bindings', 'checked'),
      size,
      labelHidden: de(contrato, 'config', 'labelHidden'),
      disabled: de(contrato, 'state', 'disabled'),
      hint: control({ ...de(contrato.accessibility, 'properties', 'hint'), name: 'accessibility.hint' }, 'Pista (lector de pantalla)'),
    },
    args: {
      label: 'Notificaciones push',
      helperText: '',
      // checked no está en los defaults: la historia Principal es no controlada (el usuario puede alternarla)
      size: 'md',
      labelHidden: false,
      disabled: false,
    },
  },
  Principal: { render: (a) => pintar(a) },
  Tamanos: {
    render: (a) => <Rejilla items={size.values.map((s) => [s, pintar({ ...a, size: s, label: `Tamaño ${s}` })])} />,
    parameters: { controls: { exclude: ['size'] } },
  },
  Estados: {
    render: (a) => <Rejilla items={[
      ['desactivado', pintar({ ...a, label: 'Desactivado', checked: false })],
      ['activado', pintar({ ...a, label: 'Activado', checked: true })],
      ['con-ayuda', pintar({ ...a, label: 'Con ayuda', helperText: 'Se envían alertas de pedidos', checked: false })],
      ['bloqueado-off', pintar({ ...a, label: 'Bloqueado desactivado', disabled: true, checked: false })],
      ['bloqueado-on', pintar({ ...a, label: 'Bloqueado activado', disabled: true, checked: true })],
      ['oculto', pintar({ ...a, label: 'Oculto (SR-only)', labelHidden: true, checked: false })],
    ]} />,
    parameters: { controls: { exclude: ['checked', 'labelHidden', 'disabled'] } },
  },
}
