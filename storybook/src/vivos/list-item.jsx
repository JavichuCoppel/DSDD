// Historias del ListItem vivo: DsListItem de @coppel/dsdd/componentes, con las props de list-item.web.md. La fila va en un ul con
// nombre, como la pone quien la usa, con una segunda fila fija del mismo inicio, final y tamaño (todas las filas de una lista iguales).
// Delante va el botón de partida del teclado (Antes): la cobertura llega a la fila con Tab. «enlace» pone un href: la fila con flecha
// pasa de button a a.
import React from 'react'
import { DsListItem, DsAvatar, DsImage } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/list-item/list-item.contrato.json'
import { decoradores, accesibles, control, de, anotar, Icono, Antes } from './comun.jsx'

const size = de(contrato, 'config', 'size'), leading = de(contrato, 'config', 'leading'), trailing = de(contrato, 'config', 'trailing')
const divider = de(contrato, 'config', 'divider'), disabled = de(contrato, 'state', 'disabled')
const FOTO = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><rect width="96" height="96" fill="#8FA7E8"/><rect x="16" y="40" width="64" height="32" rx="8" fill="#3F4A6B"/></svg>')
const INICIO = { avatar: <DsAvatar name="Ana López" />, image: <DsImage src={FOTO} decorative /> }

function fila(a, extra = {}) {
  const p = { ...a, ...extra }
  return (
    <DsListItem size={p.size} leading={p.leading} leadingIcon={<Icono nombre="cart" />} leadingContent={INICIO[p.leading]}
      overline={p.overline} label={p.label} description={p.description} trailingText={p.trailingText} trailing={p.trailing}
      checked={p.checked} divider={p.divider} disabled={p.disabled} href={p.enlace ? '#mis-pedidos' : undefined}
      onPress={(e) => { if (p.enlace) e.preventDefault(); anotar('onPress'); a.onPress?.() }}
      onCheckedChange={(v) => { anotar('onCheckedChange', v); a.onCheckedChange?.(v) }} {...(extra.label ? {} : accesibles(a))} />
  )
}
function pintar(a) {
  return (
    <ul aria-label="Mi cuenta" style={{ width: 360, margin: 0, padding: 0 }}>
      {fila(a)}
      {fila(a, { label: 'Direcciones', overline: undefined, description: 'Tus domicilios de entrega', trailingText: undefined, divider: false, disabled: false, checked: undefined })}
    </ul>
  )
}

export const historias = {
  meta: {
    component: DsListItem, decorators: decoradores, render: (a) => <><Antes />{pintar(a)}</>,
    argTypes: {
      size: control(size, 'Tamaño'), leading: control(leading, 'Inicio'), trailing: control(trailing, 'Final'),
      divider: control(divider, 'Separador'), disabled: control(disabled, 'Deshabilitada'),
      overline: control(de(contrato, 'data', 'overline'), 'Línea de contexto'), label: control(de(contrato, 'data', 'label'), 'Título'),
      description: control(de(contrato, 'data', 'description'), 'Descripción'), trailingText: control(de(contrato, 'data', 'trailingText'), 'Dato final'),
      // bindings.checked: declarado sin valor en args (sin él, la fila no es controlada). Storybook descarta el arg de la URL que no declara
      checked: control(de(contrato, 'bindings', 'checked'), 'Marcada (controlado)'),
      enlace: { name: 'Con href', description: 'Solo en web · con trailing chevron, la fila es un enlace (a) a #mis-pedidos en vez de un botón', control: 'boolean' },
      onPress: { action: 'onPress' }, onCheckedChange: { action: 'onCheckedChange' },
    },
    args: {
      size: size.default, leading: 'icon', trailing: 'chevron', divider: true, disabled: disabled.default, enlace: false,
      overline: 'Pedido 4521', label: 'Mis pedidos', description: 'Revisa el estado de tus compras', trailingText: '2 en camino',
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {[['icon', 'chevron'], ['avatar', 'none'], ['image', 'chevron'], ['none', 'checkbox'], ['icon', 'switch']].map(([l, t]) => (
          <ul key={l + t} aria-label={`${l} y ${t}`} style={{ width: 360, margin: 0, padding: 0 }}>
            {fila(a, { leading: l, trailing: t, label: 'Mis pedidos', trailingText: t === 'checkbox' || t === 'switch' ? undefined : a.trailingText })}
          </ul>
        ))}
      </div>
    ),
    parameters: { controls: { exclude: ['leading', 'trailing'] } },
  },
  Tamanos: {
    render: (a) => <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>{size.values.map((s) => <ul key={s} aria-label={`Tamaño ${s}`} style={{ width: 360, margin: 0, padding: 0 }}>{fila(a, { size: s, label: 'Mis pedidos' })}</ul>)}</div>,
    parameters: { controls: { exclude: ['size'] } },
  },
  Estados: {
    render: (a) => <ul aria-label="Estados" style={{ width: 360, margin: 0, padding: 0 }}>{fila(a, { label: 'Mis pedidos' })}{fila(a, { label: 'Mis pedidos', disabled: true, divider: false })}</ul>,
    parameters: { controls: { exclude: ['disabled'] } },
  },
}
