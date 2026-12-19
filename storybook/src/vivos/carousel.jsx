// Historias del Carousel vivo: DsCarousel de @coppel/dsdd/componentes, con las props de carousel.web.md.
// No hay hijo con historia propia: las diapositivas las pone quien usa el componente.
// La historia usa tres diapositivas de tarjetas y seis de banners (para los dos modos, single y multiple).
// autoplay usa un intervalo muy largo en la historia base para que los tests no vean cambios de página inesperados.
import React from 'react'
import { DsCarousel } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/carousel/carousel.contrato.json'
import { decoradores, accesibles, control, de, anotar, Antes } from './comun.jsx'

const variant = de(contrato, 'config', 'variant')

// Diapositivas de banner (single): imagen de fondo simulada con un div de alto fijo
function Banner({ texto, color }) {
  return (
    <div style={{ height: 200, background: color || '#e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8, fontSize: 18, fontWeight: 600, color: '#374151' }}>
      {texto}
    </div>
  )
}

// Tarjetas de producto (multiple): ancho fijo para que quepan varias
function Tarjeta({ texto, color }) {
  return (
    <div style={{ width: 180, height: 160, background: color || '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8, fontSize: 14, fontWeight: 500, color: '#374151' }}>
      {texto}
    </div>
  )
}

const BANNERS = [
  { texto: 'Oferta 1', color: '#dbeafe' }, { texto: 'Oferta 2', color: '#dcfce7' }, { texto: 'Oferta 3', color: '#fce7f3' },
  { texto: 'Oferta 4', color: '#fef9c3' }, { texto: 'Oferta 5', color: '#ede9fe' },
]
const TARJETAS = [
  { texto: 'Producto 1', color: '#f1f5f9' }, { texto: 'Producto 2', color: '#fef3c7' }, { texto: 'Producto 3', color: '#ecfdf5' },
  { texto: 'Producto 4', color: '#eff6ff' }, { texto: 'Producto 5', color: '#fdf4ff' }, { texto: 'Producto 6', color: '#fff7ed' },
]

function pintar(a) {
  const { variant: v, title, label, seeAllLabel, seeAllHref, autoplay, interval, showArrows, page, defaultPage, paused, defaultPaused, onPageChange, onPausedChange, onSeeAll, ...resto } = a
  const esSingle = (v || 'single') !== 'multiple'
  return (
    <div style={{ width: 600, maxWidth: '100%' }}>
      <DsCarousel
        variant={v}
        title={title}
        seeAllLabel={seeAllLabel}
        seeAllHref={seeAllHref || '#todos'}
        autoplay={autoplay}
        interval={interval}
        showArrows={showArrows}
        page={page}
        defaultPage={defaultPage}
        paused={paused}
        defaultPaused={defaultPaused}
        {...accesibles({ ...resto, 'aria-label': !title ? (a['aria-label'] || (esSingle ? 'Ofertas de la semana' : 'Productos recomendados')) : undefined })}
        onPageChange={(p) => { anotar('onPageChange', p); onPageChange?.(p) }}
        onPausedChange={(d) => { anotar('onPausedChange', d); onPausedChange?.(d) }}
        onSeeAll={() => { anotar('onSeeAll', ''); onSeeAll?.() }}
      >
        {esSingle
          ? BANNERS.map((b, i) => <Banner key={i} {...b} />)
          : TARJETAS.map((t, i) => <Tarjeta key={i} {...t} />)}
      </DsCarousel>
    </div>
  )
}

export const historias = {
  meta: {
    component: DsCarousel,
    decorators: decoradores,
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16 }}>
        <Antes />
        {pintar(a)}
      </div>
    ),
    argTypes: {
      variant: control(variant, 'Variante'),
      title: { name: 'Título', description: '`data.title` · el título de la selección', control: 'text' },
      seeAllLabel: { name: 'Texto «Ver todo»', description: '`data.seeAllLabel` · texto del enlace al listado', control: 'text' },
      seeAllHref: { name: 'URL «Ver todo»', description: 'Solo en web · la dirección del listado', control: 'text' },
      autoplay: control(de(contrato, 'config', 'autoplay'), 'Avance automático'),
      interval: { name: 'Intervalo (ms)', description: '`config.interval` · ms de cada diapositiva', control: { type: 'number', min: 5000, step: 500 }, table: { type: { summary: 'number' } } },
      showArrows: control(de(contrato, 'config', 'showArrows'), 'Mostrar flechas'),
      page: { name: 'Página actual (controlado)', description: '`bindings.page` · de 1 en adelante', control: { type: 'number', min: 1 }, table: { type: { summary: 'number' } } },
      defaultPage: { name: 'Página inicial', description: 'Solo en web · página al empezar sin controlarla', control: { type: 'number', min: 1 }, table: { type: { summary: 'number' } } },
      paused: { name: 'Detenido (controlado)', description: '`bindings.paused` · avance detenido (modo controlado)', control: 'boolean', table: { type: { summary: 'boolean' } } },
      defaultPaused: { name: 'Detenido al empezar', description: 'Solo en web · detenido al empezar sin controlarlo', control: 'boolean', table: { type: { summary: 'boolean' } } },
      onPageChange: { action: 'onPageChange' },
      onPausedChange: { action: 'onPausedChange' },
      onSeeAll: { action: 'onSeeAll' },
    },
    args: {
      variant: 'single', title: 'Ofertas de la semana', seeAllLabel: '', seeAllHref: '#todos',
      autoplay: false, interval: 60000, showArrows: true, defaultPaused: false,
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        <div>
          <p style={{ marginBottom: 8, fontSize: 12, color: '#666' }}>single (banners)</p>
          {pintar({ ...a, variant: 'single', title: 'Ofertas de la semana' })}
        </div>
        <div>
          <p style={{ marginBottom: 8, fontSize: 12, color: '#666' }}>multiple (tarjetas)</p>
          {pintar({ ...a, variant: 'multiple', title: 'Te puede interesar' })}
        </div>
      </div>
    ),
    parameters: { controls: { exclude: ['variant'] } },
  },
  ConAutoplay: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        <div>
          <p style={{ marginBottom: 8, fontSize: 12, color: '#666' }}>Con autoplay y botón de pausa visible</p>
          {pintar({ ...a, variant: 'single', title: 'Novedades', autoplay: true, interval: 5000 })}
        </div>
        <div>
          <p style={{ marginBottom: 8, fontSize: 12, color: '#666' }}>Autoplay detenido al empezar</p>
          {pintar({ ...a, variant: 'single', title: 'Novedades', autoplay: true, interval: 5000, defaultPaused: true })}
        </div>
      </div>
    ),
    parameters: { controls: { exclude: ['autoplay', 'paused', 'defaultPaused', 'interval'] } },
  },
  ConEnlace: {
    render: (a) => (
      <div>
        <p style={{ marginBottom: 8, fontSize: 12, color: '#666' }}>Con enlace «Ver todo»</p>
        {pintar({ ...a, variant: 'single', title: 'Más vendidos', seeAllLabel: 'Ver todo' })}
      </div>
    ),
    parameters: { controls: { exclude: ['seeAllLabel'] } },
  },
}
