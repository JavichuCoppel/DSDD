// Historias del Tabs vivo: DsTabs de @coppel/dsdd/componentes, con las props de tabs.web.md y tab.web.md.
// DsTabs.Tab representa la parte tab (partOf: tabs); no tiene historia web propia. Las props del hijo (tabTestId, tabAriaLabel,
// tabCountLabel) se aplican a la pestaña con contador, Opiniones: countLabel solo existe con contador.
import React from 'react'
import { DsTabs } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/tabs/tabs.contrato.json'
import { decoradores, accesibles, control, de, anotar } from './comun.jsx'

const fullWidth = de(contrato, 'config', 'fullWidth')

// La ficha de producto: hasta cinco vistas (el contrato pide de dos a cinco); la tercera lleva el número de opiniones
const VISTAS = [
  { value: 'descripcion', label: 'Descripción' },
  { value: 'especificaciones', label: 'Especificaciones' },
  { value: 'opiniones', label: 'Opiniones', count: true },
  { value: 'preguntas', label: 'Preguntas' },
  { value: 'envio', label: 'Envío y devoluciones' },
]

function pintar(a) {
  const { fullWidth: fw, value, defaultValue, activationMode, pestanas, sinEtiquetas, conteo, ancho, onValueChange, tabTestId, tabAriaLabel, tabCountLabel } = a
  const vistas = VISTAS.slice(0, Math.max(0, Math.min(VISTAS.length, Number(pestanas))))
  return (
    // Un ancho fijo, como el de la columna de una ficha: config.fullWidth se nota sobre él
    <div style={{ width: Number(ancho) || 600, maxWidth: '100%' }}>
      <DsTabs
        fullWidth={fw}
        activationMode={activationMode}
        value={value}
        defaultValue={defaultValue}
        aria-label="Información del producto"
        {...accesibles(a)}
        onValueChange={(v) => { anotar('onValueChange', v); onValueChange?.(v) }}
      >
        {vistas.map((t) => (
          <DsTabs.Tab
            key={t.value}
            value={t.value}
            label={sinEtiquetas ? '' : t.label}
            count={t.count ? conteo : undefined}
            countLabel={t.count ? tabCountLabel || `${conteo} opiniones` : undefined}
            aria-label={t.count ? tabAriaLabel || undefined : undefined}
            data-testid={t.count ? tabTestId || undefined : undefined}
          />
        ))}
        {vistas.map((t) => (
          <DsTabs.Panel key={t.value} value={t.value}>
            <p style={{ margin: '16px 0 0' }}>{`Vista «${t.label}»: la pone quien usa el componente.`}</p>
          </DsTabs.Panel>
        ))}
      </DsTabs>
    </div>
  )
}

export const historias = {
  meta: {
    component: DsTabs,
    decorators: decoradores,
    render: (a) => pintar(a),
    argTypes: {
      tabTestId: { name: 'componentId de la pestaña Opiniones', description: '`tab.componentId` · data-testid de la pestaña con contador', control: 'text', table: { category: 'Accesibilidad y tests' } },
      tabAriaLabel: { name: 'Nombre accesible de la pestaña Opiniones', description: '`tab.accessibility.label`', control: 'text', table: { category: 'Accesibilidad y tests' } },
      tabCountLabel: { name: 'Lo que cuenta el contador', description: '`tab.accessibility.countLabel` · por defecto «<cifra> opiniones»', control: 'text', table: { category: 'Accesibilidad y tests' } },
      fullWidth: control(fullWidth, 'Ancho completo'),
      // bindings.value: declarado sin valor en args (sin él, el componente no es controlado). Storybook descarta el arg de la URL que no declara
      value: control(de(contrato, 'bindings', 'value'), 'Pestaña elegida (controlado)'),
      defaultValue: { name: 'Pestaña elegida al empezar', description: 'Solo en web · sin controlarla', control: 'text' },
      activationMode: { name: 'Activación', description: 'Solo en web · automatic: las flechas eligen; manual: eligen Intro y Espacio', control: 'select', options: ['automatic', 'manual'] },
      pestanas: { name: 'Pestañas', description: 'Cuántas vistas (data de cada Tab)', control: { type: 'number', min: 0, max: 5 } },
      sinEtiquetas: { name: 'Sin etiquetas', description: 'Límite: todas las pestañas con `data.label` vacío', control: 'boolean' },
      conteo: { name: 'Opiniones', description: '`tab.data.count` de la pestaña Opiniones', control: 'number' },
      ancho: { name: 'Ancho del contenedor (px)', description: 'Para ver la fila desplazarse cuando no caben', control: 'number' },
      onValueChange: { action: 'onValueChange' },
    },
    args: { fullWidth: fullWidth.default, activationMode: 'automatic', pestanas: 3, sinEtiquetas: false, conteo: 128, ancho: 600 },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {[false, true].map((fw) => (
          <div key={String(fw)}>
            <p style={{ marginBottom: 8, fontSize: 12, color: 'var(--dsdd-rotulo)' }}>{fw ? 'fullWidth' : 'Por defecto'}</p>
            {pintar({ ...a, fullWidth: fw })}
          </div>
        ))}
      </div>
    ),
    parameters: { controls: { exclude: ['fullWidth'] } },
  },
  // Cada pestaña elegida, con el indicador debajo; y la fila que no cabe, con la última elegida
  Estados: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {VISTAS.slice(0, 3).map((t) => (
          <div key={t.value}>
            <p style={{ marginBottom: 8, fontSize: 12, color: 'var(--dsdd-rotulo)' }}>{`Elegida: ${t.label}`}</p>
            {pintar({ ...a, value: undefined, defaultValue: t.value })}
          </div>
        ))}
        <div>
          <p style={{ marginBottom: 8, fontSize: 12, color: 'var(--dsdd-rotulo)' }}>No caben: la fila se desplaza</p>
          {pintar({ ...a, value: undefined, defaultValue: 'envio', pestanas: 5, ancho: 280 })}
        </div>
      </div>
    ),
    parameters: { controls: { exclude: ['value', 'defaultValue'] } },
  },
}
