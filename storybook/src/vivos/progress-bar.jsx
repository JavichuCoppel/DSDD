// Historias del ProgressBar vivo: DsProgressBar de @coppel/dsdd/componentes, con las props de progress-bar.web.md
import React from 'react'
import { DsProgressBar } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/progress-bar/progress-bar.contrato.json'
import { decoradores, accesibles, control, de, Rejilla } from './comun.jsx'

const size = de(contrato, 'config', 'size')
// ariaLabel sin guión: Storybook serializa el guión mal en URL args; el componente lo recibe como aria-label
const pintar = (a) => (
  <DsProgressBar
    label={a.label || undefined}
    valueText={a.valueText}
    value={a.value}
    size={a.size}
    showValue={a.showValue}
    max={a.max}
    indeterminate={a.indeterminate}
    aria-label={a.ariaLabel || undefined}
    {...accesibles(a)}
    style={{ maxWidth: 400 }}
  />
)

export const historias = {
  meta: {
    component: DsProgressBar, decorators: decoradores, render: pintar,
    argTypes: {
      size: control(size, 'Tamaño'),
      showValue: control(de(contrato, 'config', 'showValue'), 'Mostrar valor'),
      max: control(de(contrato, 'config', 'max'), 'Máximo'),
      indeterminate: control(de(contrato, 'config', 'indeterminate') || { name: 'indeterminate', type: 'boolean', description: 'Duración desconocida' }, 'Indeterminada'),
      label: control(de(contrato, 'data', 'label'), 'Etiqueta'),
      valueText: control(de(contrato, 'data', 'valueText') || { name: 'valueText', type: 'string', description: 'Valor en palabras' }, 'Valor en palabras'),
      value: control(de(contrato, 'data', 'value') || { name: 'value', type: 'number', description: 'Valor actual (0–max)' }, 'Valor'),
    },
    args: {
      size: size.default, showValue: true, max: 100, indeterminate: false,
      label: 'Cargando resultados', value: 60,
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  // Variantes: sin etiqueta visible, con aria-label. Es una variante real del componente (indicador de carga inline sin texto).
  // La clave 'Variantes' (sin acento) la exige el generador (generar.mjs detecta c.hero.length > 1); las demás claves se ignoran.
  Variantes: {
    args: { label: '', ariaLabel: 'Cargando resultados', value: 60 },
    parameters: { docs: { description: { story: 'Sin etiqueta visible: el nombre accesible lo da la prop accessibility.label (aria-label).' } } },
  },
  Tamaños: {
    render: (a) => <Rejilla items={size.values.map((s) => [s, pintar({ ...a, size: s })])} />,
    parameters: { controls: { exclude: ['size'] } },
  },
  Indeterminada: {
    args: { indeterminate: true, label: 'Enviando datos' },
    parameters: { controls: { exclude: ['value', 'max', 'showValue'] } },
  },
  Pasos: {
    args: { max: 4, value: 2, label: 'Paso', valueText: 'Paso 2 de 4', showValue: true },
    parameters: { controls: { exclude: ['indeterminate'] } },
  },
}
