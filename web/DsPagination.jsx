// DsPagination — el Pagination del DSDD en web (fuente/componentes/pagination + pagination-item). Base: Pagination de Chakra UI v3
// (Root, Item y su contexto), sin su receta: la del DS (piezas/pagination.mjs).
// - data.totalPages es el `count` de Chakra con `pageSize` 1: con una página por elemento, el total es el de páginas.
// - bindings.page es `page` (controlado) o `defaultPage` (no controlado); events.onPageChange se llama con la página nueva, y no al
//   pulsar la actual ni una flecha deshabilitada.
// - Lo que llega se sanea antes de Chakra: un total que no es un entero de 2 en adelante no pinta nada (con 1 no hay nada que
//   paginar); una página fuera de rango se lleva a la más cercana, y una que no es un número, a la 1; un siblingCount negativo, a 0.
// - Las flechas SON el DsIconButton tertiary-neutral de la talla del Pagination (regla 31), deshabilitadas y en su sitio en la primera y
//   la última página. La página actual lleva aria-current="page" (lo pone zag).
// - `getHref` (solo web): con él, cada número y cada flecha es un enlace; sin él, botones. `getItemProps` (solo web): lo que quien lo
//   usa pone en el número de una página (data-testid, aria-label, disabled).
// DsPagination.Item es el número (pagination-item, partOf: pagination): lo pinta el Pagination.
import React, { createContext, forwardRef, useContext, useEffect, useState } from 'react'
import { chakra, Pagination, usePaginationContext, useSlotRecipe } from '@chakra-ui/react'
import { DsIconButton } from './DsIconButton.jsx'
import { Icono } from './iconos.jsx'

const avisar = (msg) => { if (typeof console !== 'undefined') console.warn(`[DSDD] DsPagination: ${msg}`) }
const PagCtx = createContext(null)

// Un entero, o `si` si no lo es
const entero = (x, si) => { const n = Number(x); return x === null || x === '' || !Number.isFinite(n) ? si : Math.trunc(n) }

// ── DsPagination.Item ───────────────────────────────────────────────────────
const DsPaginationItem = forwardRef(function DsPaginationItem({ page, disabled = false, 'aria-label': ariaLabel, ...resto }, ref) {
  const ctx = useContext(PagCtx)
  if (!ctx) { avisar('DsPagination.Item solo vive dentro de un DsPagination.'); return null }
  const enlace = ctx.enlace
  return (
    <Pagination.Item
      ref={ref}
      type="page"
      value={page}
      css={ctx.estilos.item}
      aria-label={ariaLabel || `Página ${page}`}
      // Deshabilitado: un botón con disabled; un enlace, sin dirección y con aria-disabled (no recibe el foco)
      {...(disabled ? (enlace ? { href: null, 'aria-disabled': true, 'data-disabled': '' } : { disabled: true }) : {})}
      data-dsdd-pagination-item=""
      {...resto}
    >
      {String(page)}
    </Pagination.Item>
  )
})

// Lo de dentro del nav: necesita el contexto de zag (las páginas que se ven y las acciones)
function Contenido({ variant, size, getItemProps, getHref, alPedir }) {
  const api = usePaginationContext()
  const { estilos } = useContext(PagCtx)
  const { page, totalPages } = api
  const flecha = (cual) => {
    const anterior = cual === 'anterior', destino = anterior ? page - 1 : page + 1
    const apagada = anterior ? page <= 1 : page >= totalPages
    const comun = {
      variant: "tertiary-neutral", size, 'aria-label': anterior ? 'Página anterior' : 'Página siguiente',
      [anterior ? 'data-dsdd-pagination-prev-button' : 'data-dsdd-pagination-next-button']: '',
      onClick: () => alPedir(destino),
    }
    const enlace = getHref
      ? (apagada ? { as: 'a', 'aria-disabled': true, 'data-disabled': '' } : { as: 'a', href: getHref(destino) })
      : { disabled: apagada }
    return (
      <chakra.li css={estilos.cell} {...{ [anterior ? 'data-dsdd-pagination-prev' : 'data-dsdd-pagination-next']: '' }}>
        <DsIconButton {...comun} {...enlace}><Icono nombre={anterior ? 'anterior' : 'siguiente'} /></DsIconButton>
      </chakra.li>
    )
  }
  return (
    <chakra.ul css={estilos.list} data-dsdd-pagination-list="">
      {flecha('anterior')}
      {variant === 'compact' ? (
        <chakra.li css={estilos.cell}>
          <chakra.span css={estilos.pageText} data-dsdd-pagination-page-text="">{`Página ${page} de ${totalPages}`}</chakra.span>
        </chakra.li>
      ) : api.pages.map((p, i) => (p.type === 'ellipsis' ? (
        <chakra.li key={`e${i}`} css={estilos.cell} aria-hidden="true">
          <chakra.span css={estilos.ellipsis} data-dsdd-pagination-ellipsis="">…</chakra.span>
        </chakra.li>
      ) : (
        <chakra.li key={p.value} css={estilos.cell}>
          <DsPaginationItem page={p.value} {...(getItemProps?.(p.value) || {})} />
        </chakra.li>
      )))}
      {flecha('siguiente')}
    </chakra.ul>
  )
}

// ── DsPagination ────────────────────────────────────────────────────────────
export const DsPagination = forwardRef(function DsPagination(props, ref) {
  const {
    totalPages, page: pageProp, defaultPage, onPageChange,
    variant = 'numbered', size = 'md', siblingCount = 1, fullWidth = false,
    'aria-label': ariaLabel, getHref, getItemProps, 'data-testid': testId, ...resto
  } = props

  const total = entero(totalPages, 0)
  const vecinas = Math.max(0, entero(siblingCount, 1))
  const [interno, setInterno] = useState(() => entero(defaultPage, 1))
  const controlado = pageProp !== undefined && pageProp !== null
  const actual = Math.min(Math.max(entero(controlado ? pageProp : interno, 1), 1), Math.max(total, 1))

  const estilos = useSlotRecipe({ key: 'dsddPagination' })({ variant, size, fullWidth: !!fullWidth })

  useEffect(() => {
    // Constraint del contrato (warning): compact no enseña números, y siblingCount no hace nada en ella
    if (variant === 'compact' && props.siblingCount !== undefined) avisar('compact no enseña números: siblingCount no hace nada en ella.')
  }, [variant, props.siblingCount])

  // Con una página no hay nada que paginar (contrato); con menos, o sin un número, tampoco
  if (total < 2) return null

  // Una petición de página (una flecha, o un número a través de zag): se emite solo si cambia y está dentro del total
  const alPedir = (p) => {
    if (!Number.isInteger(p) || p < 1 || p > total || p === actual) return
    if (!controlado) setInterno(p)
    onPageChange?.(p)
  }
  // Un número deshabilitado no lleva a ninguna parte: un botón deshabilitado no recibe el clic, pero un enlace sí, y zag lo pasa
  const alPulsarNumero = (p) => { if (!getItemProps?.(p)?.disabled) alPedir(p) }

  return (
    <PagCtx.Provider value={{ estilos, enlace: !!getHref }}>
      <Pagination.Root
        ref={ref}
        count={total}
        pageSize={1}
        page={actual}
        siblingCount={vecinas}
        type={getHref ? 'link' : 'button'}
        getPageUrl={getHref ? ({ page: p }) => getHref(p) : undefined}
        onPageChange={({ page: p }) => alPulsarNumero(p)}
        translations={{ rootLabel: ariaLabel || 'Paginación', itemLabel: ({ page: p }) => `Página ${p}`, prevTriggerLabel: 'Página anterior', nextTriggerLabel: 'Página siguiente' }}
        aria-label={ariaLabel || 'Paginación'}
        css={estilos.root}
        data-testid={testId}
        data-dsdd-pagination=""
        {...resto}
      >
        <Contenido variant={variant} size={size} getItemProps={getItemProps} getHref={getHref} alPedir={alPedir} />
      </Pagination.Root>
    </PagCtx.Provider>
  )
})

DsPagination.Item = DsPaginationItem
