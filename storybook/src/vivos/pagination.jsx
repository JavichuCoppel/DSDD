// Historias del Pagination vivo: DsPagination de @coppel/dsdd/componentes, con las props de pagination.web.md y pagination-item.web.md.
// DsPagination.Item representa la parte pagination-item (partOf: pagination); no tiene historia web propia. Las props del hijo
// (itemTestId, itemAriaLabel) van a la página 1, que siempre se ve; itemDisabled deshabilita la página 2, con getItemProps.
import React from 'react'
import { DsPagination } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/pagination/pagination.contrato.json'
import { decoradores, accesibles, control, de, anotar } from './comun.jsx'

const variant = de(contrato, 'config', 'variant')
const size = de(contrato, 'config', 'size')

function pintar(a) {
  const { variant: v, size: s, siblingCount, fullWidth, totalPages, page, defaultPage, conEnlaces, onPageChange, itemTestId, itemAriaLabel, itemDisabled } = a
  const getItemProps = (p) => {
    if (p === 1 && (itemTestId || itemAriaLabel)) return { 'data-testid': itemTestId || undefined, 'aria-label': itemAriaLabel || undefined }
    if (p === 2 && itemDisabled) return { disabled: true }
    return undefined
  }
  return (
    // Un ancho fijo, como el de la tabla o la lista que reparte: config.fullWidth se nota sobre él
    <div style={{ width: 600, maxWidth: '100%' }}>
      <DsPagination
        variant={v}
        size={s}
        siblingCount={siblingCount}
        fullWidth={fullWidth}
        totalPages={totalPages}
        page={page}
        defaultPage={defaultPage}
        getHref={conEnlaces ? (p) => `#pagina-${p}` : undefined}
        getItemProps={getItemProps}
        {...accesibles(a)}
        onPageChange={(p) => { anotar('onPageChange', p); onPageChange?.(p) }}
      />
    </div>
  )
}

export const historias = {
  meta: {
    component: DsPagination,
    decorators: decoradores,
    render: (a) => pintar(a),
    argTypes: {
      itemTestId: { name: 'componentId del número 1', description: '`pagination-item.componentId` · data-testid de la página 1, con getItemProps', control: 'text', table: { category: 'Accesibilidad y tests' } },
      itemAriaLabel: { name: 'Nombre accesible del número 1', description: '`pagination-item.accessibility.label` · por defecto «Página 1»', control: 'text', table: { category: 'Accesibilidad y tests' } },
      itemDisabled: { name: 'Número 2 deshabilitado', description: '`pagination-item.state.disabled` · con getItemProps', control: 'boolean' },
      variant: control(variant, 'Variante'),
      size: control(size, 'Tamaño'),
      // config.siblingCount: sin valor en args (con compact, el contrato avisa si llega)
      siblingCount: control(de(contrato, 'config', 'siblingCount'), 'Páginas a cada lado'),
      fullWidth: control(de(contrato, 'config', 'fullWidth'), 'Ancho completo'),
      totalPages: control(de(contrato, 'data', 'totalPages'), 'Total de páginas'),
      // bindings.page: declarado sin valor en args (sin él, el componente no es controlado)
      page: control(de(contrato, 'bindings', 'page'), 'Página (controlado)'),
      defaultPage: { name: 'Página al empezar', description: 'Solo en web · sin controlarla', control: 'number' },
      conEnlaces: { name: 'Con dirección por página', description: 'Solo en web · getHref: cada número y cada flecha es un enlace', control: 'boolean' },
      onPageChange: { action: 'onPageChange' },
    },
    args: { variant: variant.default, size: size.default, fullWidth: false, totalPages: 10, conEnlaces: false, itemDisabled: false },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {variant.values.map((v) => (
          <div key={v}>
            <p style={{ marginBottom: 8, fontSize: 12, color: 'var(--dsdd-rotulo)' }}>{v}</p>
            {pintar({ ...a, variant: v, 'aria-label': a['aria-label'] || `Paginación ${v}` })}
          </div>
        ))}
      </div>
    ),
    parameters: { controls: { exclude: ['variant'] } },
  },
  // La primera, una del medio y la última (las flechas deshabilitadas en su sitio), y un número deshabilitado mientras carga
  Estados: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {[['Primera página', { page: 1 }], ['Página del medio', { page: 5 }], ['Última página', { page: 10 }], ['Página 2 deshabilitada', { itemDisabled: true }]].map(([t, extra]) => (
          <div key={t}>
            <p style={{ marginBottom: 8, fontSize: 12, color: 'var(--dsdd-rotulo)' }}>{t}</p>
            {pintar({ ...a, ...extra, 'aria-label': a['aria-label'] || `Paginación: ${t.toLowerCase()}` })}
          </div>
        ))}
      </div>
    ),
    parameters: { controls: { exclude: ['page', 'itemDisabled'] } },
  },
  Tamanos: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {size.values.map((s) => (
          <div key={s}>
            <p style={{ marginBottom: 8, fontSize: 12, color: 'var(--dsdd-rotulo)' }}>{s}</p>
            {pintar({ ...a, size: s, 'aria-label': a['aria-label'] || `Paginación ${s}` })}
          </div>
        ))}
      </div>
    ),
    parameters: { controls: { exclude: ['size'] } },
  },
}
