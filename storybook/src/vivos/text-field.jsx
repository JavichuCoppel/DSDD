// Historias del TextField vivo: DsTextField de @coppel/dsdd/componentes, con las props de text-field.web.md
import React from 'react'
import { DsTextField } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/text-field/text-field.contrato.json'
import { decoradores, Icono, control, de, Rejilla, anotar } from './comun.jsx'

const type = de(contrato, 'config', 'type'), size = de(contrato, 'config', 'size')
const pintar = ({ leadingIcon, onValueChange, ...a }) => (
  <div style={{ width: 320, maxWidth: '100%' }}>
    <DsTextField {...a} leadingIcon={leadingIcon ? <Icono nombre="mail" /> : undefined} onValueChange={(v) => { anotar('onValueChange', v); onValueChange?.(v) }} />
  </div>
)

export const historias = {
  meta: {
    component: DsTextField, decorators: decoradores, render: pintar,
    argTypes: {
      label: control(de(contrato, 'data', 'label'), 'Etiqueta'), type: control(type, 'Tipo'), size: control(size, 'Tamaño'),
      // bindings.value: declarado sin valor en args (sin él, el campo no es controlado). Storybook descarta el arg de la URL que no declara
      value: control(de(contrato, 'bindings', 'value'), 'Valor (controlado)'),
      placeholder: control(de(contrato, 'data', 'placeholder'), 'Ejemplo'), helperText: control(de(contrato, 'data', 'helperText'), 'Ayuda'),
      errorText: control(de(contrato, 'data', 'errorText'), 'Error'),
      leadingIcon: { name: 'Icono', description: '`data.leadingIcon` · un icono de la biblioteca del DSDD', control: 'boolean' },
      required: control(de(contrato, 'config', 'required'), 'Obligatorio'), clearable: control(de(contrato, 'config', 'clearable'), 'Borrar'),
      showCounter: control(de(contrato, 'config', 'showCounter'), 'Contador'), maxLength: control(de(contrato, 'config', 'maxLength'), 'Máximo'),
      minLength: control(de(contrato, 'config', 'minLength'), 'Mínimo'), pattern: control(de(contrato, 'config', 'pattern'), 'Patrón'),
      autoComplete: control(de(contrato, 'config', 'autocomplete'), 'Autocompletar'),
      invalid: control(de(contrato, 'state', 'invalid'), 'Con error'), readOnly: control(de(contrato, 'state', 'readOnly'), 'Solo lectura'),
      disabled: control(de(contrato, 'state', 'disabled'), 'Deshabilitado'),
      hint: control({ ...de(contrato.accessibility, 'properties', 'hint'), name: 'accessibility.hint' }, 'Pista (lector de pantalla)'),
      onValueChange: { name: 'Al cambiar', description: '`events.onValueChange`', action: 'onValueChange', table: { category: 'eventos' } },
    },
    args: { label: 'Correo electrónico', type: type.default, size: size.default, placeholder: 'nombre@correo.com', helperText: 'Te enviamos aquí la confirmación',
      errorText: 'Escribe un correo con @', leadingIcon: true, required: true, clearable: true, showCounter: false, maxLength: 60, readOnly: false, disabled: false },
    // Sin `invalid` en los args: con él a false, la validación del contrato (al salir del campo) no actuaría nunca
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: { render: (a) => <Rejilla items={type.values.map((v) => [v, pintar({ ...a, type: v, label: v === 'currency' ? 'Monto' : v === 'password' ? 'Contraseña' : a.label, leadingIcon: v === 'text' || v === 'email' ? a.leadingIcon : false, defaultValue: v === 'currency' ? '1234.5' : undefined })])} />, parameters: { controls: { exclude: ['type'] } } },
  Tamanos: { render: (a) => <Rejilla items={size.values.map((v) => [v, pintar({ ...a, size: v })])} />, parameters: { controls: { exclude: ['size'] } } },
  Estados: {
    render: (a) => <Rejilla items={[['reposo', pintar(a)], ['invalid', pintar({ ...a, invalid: true })], ['readOnly', pintar({ ...a, readOnly: true, defaultValue: 'ana@correo.com' })],
      ['disabled', pintar({ ...a, disabled: true })]]} />,
    parameters: { controls: { exclude: ['invalid', 'readOnly', 'disabled'] } },
  },
}
