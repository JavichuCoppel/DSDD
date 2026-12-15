// DsBreadcrumb — el Breadcrumb del DSDD en web (fuente/componentes/breadcrumb). Base: Breadcrumb de Chakra UI v3 (Root, List, Item y
// Separator), sin su receta y con la del DS. Las props salen de breadcrumb.web.md: data.currentLabel es currentLabel, config.size es
// size y accessibility.label, aria-label («Ruta de navegación» por defecto).
//
// Los niveles superiores (la parte `links` de la anatomía) llegan como una lista, `items` ({ label, href }), y el componente pinta cada
// uno con DsLink del mismo tamaño (regla 31 de /dsdd): así ningún nivel puede ser otra cosa que un Link ni ir en otra talla, y la
// versión estrecha sabe cuál es la página madre. La página actual es un span con aria-current="page", no un enlace: el CurrentLink
// de Chakra lleva role="link", que la guía prohíbe. El separador es el icono siguiente (chevron-right), decorativo.
//
// Pantalla estrecha (por debajo del punto de corte sm del sistema): solo el DsLink a la página madre, con el icono anterior. No se
// oculta la lista con CSS: no se pinta, así que el lector de pantalla no lee niveles que no se ven (breadcrumb.web.md).
import React, { forwardRef, Fragment, useCallback, useSyncExternalStore } from 'react'
import { Breadcrumb, chakra, useChakraContext, useSlotRecipe } from '@chakra-ui/react'
import { DsLink } from './DsLink.jsx'
import { Icono } from './iconos.jsx'

const avisar = (msg) => { if (typeof console !== 'undefined') console.warn(`[DSDD] DsBreadcrumb: ${msg}`) }

// ¿Por debajo del punto de corte sm del sistema? Se lee al pintar: useBreakpointValue de Chakra lee la pantalla en un efecto, después
// de la primera pintura, que en escritorio saldría estrecha. En el servidor, estrecha (primero el móvil)
function useEstrecho() {
  const sm = useChakraContext().breakpoints.values.find((b) => b.name === 'sm')
  const consulta = `(min-width: ${sm.min})`
  const suscribir = useCallback((avisa) => {
    const m = window.matchMedia(consulta)
    m.addEventListener('change', avisa)
    return () => m.removeEventListener('change', avisa)
  }, [consulta])
  return !useSyncExternalStore(suscribir, () => window.matchMedia(consulta).matches, () => false)
}

export const DsBreadcrumb = forwardRef(function DsBreadcrumb(props, ref) {
  const { items, currentLabel, size, 'aria-label': nombre = 'Ruta de navegación', onLinkPress, ...resto } = props
  const estilos = useSlotRecipe({ key: 'dsddBreadcrumb' })({ size })
  const niveles = Array.isArray(items) ? items : []
  const actual = typeof currentLabel === 'string' ? currentLabel.trim() : ''
  if (!niveles.length) avisar('sin niveles superiores (items): no hay nada encima de esta página y el Breadcrumb no lleva a ningún sitio.')
  if (!actual) avisar('falta la página actual (data.currentLabel): se pinta sin ella.')
  const estrecho = useEstrecho()
  const madre = niveles[niveles.length - 1]
  const enlace = (n, extra) => <DsLink size={size} href={n.href} onPress={onLinkPress} {...extra}>{n.label}</DsLink>

  return (
    <Breadcrumb.Root ref={ref} unstyled css={estilos.root} aria-label={nombre} data-dsdd-breadcrumb="" {...resto}>
      {estrecho && madre ? enlace(madre, { startIcon: <Icono nombre="anterior" /> }) : (
        <Breadcrumb.List unstyled css={estilos.list}>
          {niveles.map((n, i) => (
            <Fragment key={i}>
              <Breadcrumb.Item unstyled css={estilos.item}>{enlace(n)}</Breadcrumb.Item>
              {i < niveles.length - 1 || actual ? <Breadcrumb.Separator unstyled css={estilos.separator}><Icono nombre="siguiente" /></Breadcrumb.Separator> : null}
            </Fragment>
          ))}
          {actual ? <Breadcrumb.Item unstyled css={estilos.item}><chakra.span css={estilos.current} aria-current="page">{actual}</chakra.span></Breadcrumb.Item> : null}
        </Breadcrumb.List>
      )}
    </Breadcrumb.Root>
  )
})
