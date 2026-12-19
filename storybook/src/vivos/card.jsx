// Historias de la Card viva: DsCard de @coppel/dsdd/componentes, con las props de card.web.md. La tarjeta de un pedido: título en la
// cabecera, un texto en el cuerpo y, si no se pulsa, un botón en las acciones. «lista» pone en el cuerpo una lista de filas ListItem del
// tamaño del relleno (va a sangre); «enlace» pone un href (el enlace del título pasa de button a a). Delante va el botón de partida del
// teclado (Antes), y la tarjeta va en una caja de ancho fijo, como en una rejilla de tarjetas.
import React from 'react'
import { DsCard, DsButton, DsListItem } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/card/card.contrato.json'
import { decoradores, accesibles, control, de, anotar, Antes } from './comun.jsx'

const variant = de(contrato, 'config', 'variant'), padding = de(contrato, 'config', 'padding'), pressable = de(contrato, 'config', 'pressable')
const disabled = de(contrato, 'state', 'disabled')

function tarjeta(a, extra = {}) {
  const p = { ...a, ...extra }
  return (
    <DsCard variant={p.variant} padding={p.padding} pressable={p.pressable} disabled={p.disabled} href={p.enlace ? '#pedido-4521' : undefined}
      onPress={(e) => { if (p.enlace) e.preventDefault(); anotar('onPress'); a.onPress?.() }} {...accesibles(a)}>
      {p.titulo ? <DsCard.Header><DsCard.Title>{p.titulo}</DsCard.Title></DsCard.Header> : null}
      <DsCard.Body>
        <span data-dsdd-card-texto="">{p.texto}</span>
        {p.lista ? (
          <ul aria-label="Seguimiento" style={{ marginBlock: 0 }}>
            <DsListItem size={p.padding} label="Ver seguimiento" trailing="chevron" divider />
            <DsListItem size={p.padding} label="Descargar factura" trailing="chevron" />
          </ul>
        ) : null}
      </DsCard.Body>
      {p.acciones ? <DsCard.Footer><DsButton variant="secondary" size="sm">Ver detalle</DsButton></DsCard.Footer> : null}
    </DsCard>
  )
}

export const historias = {
  meta: {
    component: DsCard, decorators: decoradores, render: (a) => <><Antes /><div style={{ width: 320, paddingBlock: 8 }} data-dsdd-caja="">{tarjeta(a)}</div></>,
    argTypes: {
      variant: control(variant, 'Variante'), padding: control(padding, 'Relleno'), pressable: control(pressable, 'Se pulsa entera'),
      disabled: control(disabled, 'Deshabilitada'),
      enlace: { name: 'Con href', description: 'Solo en web · con pressable, el enlace del título es un a a #pedido-4521 en vez de un button', control: 'boolean' },
      titulo: { name: 'Título', description: 'Solo en la historia · el DsCard.Title de la cabecera; vacío, sin cabecera', control: 'text' },
      texto: { name: 'Texto del cuerpo', description: 'Solo en la historia · lo que pone quien la usa en DsCard.Body', control: 'text' },
      acciones: { name: 'Con acciones', description: 'Solo en la historia · un DsButton en DsCard.Footer', control: 'boolean' },
      lista: { name: 'Con lista', description: 'Solo en la historia · una lista de filas DsListItem en el cuerpo, del tamaño del relleno', control: 'boolean' },
      onPress: { action: 'onPress' },
    },
    args: {
      variant: variant.default, padding: padding.default, pressable: pressable.default, disabled: disabled.default, enlace: false,
      titulo: 'Pedido 4521', texto: 'Llega el jueves 20 de agosto', acciones: true, lista: false,
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: {
    render: (a) => (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 280px)', gap: 24 }}>
        {variant.values.map((v) => <div key={v}>{tarjeta(a, { variant: v, pressable: false })}</div>)}
        <div>{tarjeta(a, { variant: 'outline', pressable: true, acciones: false })}</div>
      </div>
    ),
    parameters: { controls: { exclude: ['variant'] } },
  },
  Tamanos: {
    render: (a) => <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: 320 }}>{padding.values.map((s) => <div key={s}>{tarjeta(a, { padding: s, lista: true })}</div>)}</div>,
    parameters: { controls: { exclude: ['padding'] } },
  },
  Estados: {
    render: (a) => (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 280px)', gap: 24 }}>
        <div>{tarjeta(a, { pressable: true, acciones: false })}</div>
        <div>{tarjeta(a, { pressable: true, disabled: true, acciones: false, texto: 'Pedido cancelado: ya no se puede consultar' })}</div>
      </div>
    ),
    parameters: { controls: { exclude: ['disabled'] } },
  },
}
