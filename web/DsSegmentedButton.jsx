// DsSegmentedButton — el SegmentedButton del DSDD en web (fuente/componentes/segmented-button).
// Base: SegmentGroup de Chakra UI v3 (Root, Indicator, Item, ItemText, ItemHiddenInput).
// DsSegmentedButton.Item es el SegmentedButtonItem (partOf: segmented-button): vive siempre dentro del padre.
// config.type determina qué se pinta en cada Item: text (etiqueta), detail (etiqueta + detalle), icon (solo icono) o image (solo la
// imagen, contrato 0.3.0). Con text o detail, el Item puede llevar un icono delante de la etiqueta. Con image, la imagen (image) va sola,
// sin teñir, con su versión para fondo oscuro (imageOnDark) en .dark, en todos los segmentos; el label es el nombre accesible. type image
// no admite emphasized (constraint del contrato, 15/12/2026): si llega, se pinta sin énfasis y se avisa en la consola.
// El Indicator (caja de superficie deslizante) lo gestiona Chakra: position absolute + transición.
// Roving tabindex nativo de Ark: Tab entra en el elegido, flechas navegan y eligen.
import React, { forwardRef, createContext, useContext, useId, useRef, useCallback, useEffect, useLayoutEffect } from 'react'
import { chakra, useSlotRecipe, SegmentGroup, VisuallyHidden } from '@chakra-ui/react'

// useLayoutEffect en el navegador (mide antes de pintar) y useEffect en el servidor, donde React 18 avisa del primero
const useEfectoDeMaquetacion = typeof window !== 'undefined' ? useLayoutEffect : useEffect

// Contexto para pasar config del padre a los items
const SBCtx = createContext({ type: 'text', emphasized: false })

// ── DsSegmentedButtonItem ─────────────────────────────────────────────────
const DsSegmentedButtonItem = forwardRef(function DsSegmentedButtonItem(props, ref) {
  const {
    value,
    icon,
    image,
    imageOnDark,
    label,
    detail,
    disabled = false,
    hint,
    'data-testid': testId,
    ...resto
  } = props

  const { type, estilos } = useContext(SBCtx)
  const hintId = useId()
  // data.image solo con type image, y entonces va sola (sin icono ni detalle: restricciones del contrato 0.3.0)
  const soloImagen = type === 'image' && Boolean(image)
  const delante = type !== 'icon' && type !== 'image' && icon
    ? <chakra.span aria-hidden="true" css={estilos.leading} data-dsdd-sb-leading="">{icon}</chakra.span>
    : null

  return (
    <SegmentGroup.Item
      ref={ref}
      value={value}
      disabled={disabled}
      aria-describedby={hint ? hintId : undefined}
      css={estilos.item}
      data-testid={testId}
      data-dsdd-segmented-button-item=""
      {...resto}
      // Con el foco (teclado), el segmento entero a la vista: si el carril se desplaza, no queda ninguno tapado
      onFocus={(e) => { resto.onFocus?.(e); e.currentTarget.scrollIntoView?.({ block: 'nearest', inline: 'nearest' }) }}
    >
      <SegmentGroup.ItemText css={estilos.itemText}>
        {soloImagen ? (
          <>
            {/* La imagen no se tiñe: con imageOnDark, la versión clara y la oscura, y la receta enseña la que toca */}
            <chakra.span aria-hidden="true" css={estilos.image} data-dsdd-sb-image={imageOnDark ? 'light' : 'unica'}>{image}</chakra.span>
            {imageOnDark && <chakra.span aria-hidden="true" css={estilos.image} data-dsdd-sb-image="dark">{imageOnDark}</chakra.span>}
            <VisuallyHidden>{label}</VisuallyHidden>
          </>
        ) : type === 'icon' && icon ? (
          <>
            {/* Con icono, el label va oculto como nombre accesible */}
            <chakra.span aria-hidden="true" css={{ display: 'inline-flex', flexShrink: 0, '& svg': { width: '1em', height: '1em' } }}>{icon}</chakra.span>
            <VisuallyHidden>{label}</VisuallyHidden>
          </>
        ) : (
          <>
            {delante
              ? <chakra.span css={estilos.row} data-dsdd-sb-row="">{delante}<chakra.span>{label}</chakra.span></chakra.span>
              : <chakra.span>{label}</chakra.span>}
            {type === 'detail' && detail && (
              <chakra.span css={estilos.detail} data-dsdd-sb-detail="">{detail}</chakra.span>
            )}
          </>
        )}
      </SegmentGroup.ItemText>
      {/* Input oculto para accesibilidad nativa (roving tabindex gestionado por Ark) */}
      <SegmentGroup.ItemHiddenInput aria-label={soloImagen ? label : undefined} />
      {/* Pista accesible para el elemento deshabilitado */}
      {hint && (
        <chakra.span id={hintId} hidden>{hint}</chakra.span>
      )}
    </SegmentGroup.Item>
  )
})

// ── DsSegmentedButton ─────────────────────────────────────────────────────
export const DsSegmentedButton = forwardRef(function DsSegmentedButton(props, ref) {
  const {
    value: valueProp,
    defaultValue,
    onValueChange,
    type = 'text',
    fullWidth = false,
    emphasized = false,
    'aria-label': ariaLabel,
    'data-testid': testId,
    children,
    ...resto
  } = props

  // type image no admite énfasis (constraint del contrato): en Coppel Dark, sobre el relleno de marca del elegido, ningún logotipo llega
  // a 3:1 en todos los estados. Si llega, se pinta sin énfasis, como el resto del grupo, y se avisa
  const enfasis = emphasized && type !== 'image'
  useEffect(() => {
    if (emphasized && type === 'image' && typeof console !== 'undefined') {
      console.warn('[DSDD] DsSegmentedButton: type image no admite emphasized (constraint del contrato); se pinta sin énfasis.')
    }
  }, [emphasized, type])
  const estilos = useSlotRecipe({ key: 'dsddSegmentedButton' })({ type, fullWidth, emphasized: enfasis })

  const handleValueChange = ({ value }) => {
    onValueChange?.(value)
  }

  // Todos los segmentos, del ancho del más ancho, también con letra grande (14/12/2026). La rejilla de pistas 1fr ya los iguala cuando
  // caben; cuando no caben, cada pista se queda en el ancho mínimo de su segmento (con un icono delante al 200 %: 245,1 y 214,4). Aquí
  // se mide el ancho mínimo de cada segmento y el mayor pasa a ser el suelo de todas las pistas (--dsdd-sb-col-min, en la receta del
  // root). Sin JavaScript, o antes de medir, la pista es 1fr como siempre. Con type image no: ahí la imagen encoge al segmento
  const raizRef = useRef(null)
  const refRaiz = useCallback((nodo) => {
    raizRef.current = nodo
    if (typeof ref === 'function') ref(nodo)
    else if (ref) ref.current = nodo
  }, [ref])

  useEfectoDeMaquetacion(() => {
    const raiz = raizRef.current
    if (!raiz || type === 'image') return undefined
    let suelo = -1
    const igualar = () => {
      const items = raiz.querySelectorAll('[data-dsdd-segmented-button-item]')
      // Ancho mínimo de cada segmento: un momento con pistas min-content, se lee y se restaura (sin pintar entre medias)
      const previo = raiz.style.gridAutoColumns
      raiz.style.gridAutoColumns = 'min-content'
      let mayor = 0
      items.forEach((item) => { mayor = Math.max(mayor, item.getBoundingClientRect().width) })
      raiz.style.gridAutoColumns = previo
      // A la unidad de maquetación (1/64 px), no a 1 px: con 1 px de más, un carril que cabía justo se desplazaría
      const nuevo = Math.round(mayor * 64) / 64
      if (Math.abs(nuevo - suelo) < 0.5 / 64) return
      suelo = nuevo
      raiz.style.setProperty('--dsdd-sb-col-min', `${nuevo}px`)
    }
    igualar()
    if (typeof ResizeObserver === 'undefined') return () => raiz.style.removeProperty('--dsdd-sb-col-min')
    // Cambia el ancho mínimo cuando cambia la letra (su tamaño o la fuente al cargar): eso mueve el contenido de cada segmento.
    // Desde el observador, en el fotograma siguiente: escribir el suelo dentro de su aviso cambia el tamaño de lo observado, y el
    // navegador lanza «ResizeObserver loop completed with undelivered notifications» (llega a la consola y a los avisos de errores)
    let fotograma = 0
    const observador = new ResizeObserver(() => {
      cancelAnimationFrame(fotograma)
      fotograma = requestAnimationFrame(igualar)
    })
    observador.observe(raiz)
    raiz.querySelectorAll('[data-dsdd-segmented-button-item] > *').forEach((hijo) => observador.observe(hijo))
    document.fonts?.ready?.then(igualar)
    return () => {
      cancelAnimationFrame(fotograma)
      observador.disconnect()
      raiz.style.removeProperty('--dsdd-sb-col-min')
    }
  }, [type, children])

  return (
    <SBCtx.Provider value={{ type, emphasized: enfasis, estilos }}>
      {/* El contenedor propio del carril: si no cabe (texto grande), se desplaza aquí dentro y nunca la página */}
      <chakra.div css={estilos.scroller} data-dsdd-sb-desplaza="">
      <SegmentGroup.Root
        ref={refRaiz}
        value={valueProp !== undefined ? String(valueProp) : undefined}
        defaultValue={defaultValue !== undefined ? String(defaultValue) : undefined}
        onValueChange={handleValueChange}
        aria-label={ariaLabel}
        // accessibility.label manda sobre la etiqueta visible: sin quitar el aria-labelledby de Ark, el lector no lo oye (tanda T3)
        aria-labelledby={ariaLabel ? null : undefined}
        css={estilos.root}
        data-testid={testId}
        data-dsdd-segmented-button=""
        {...resto}
      >
        {/* El Indicator es la caja de superficie que se desliza al elemento elegido */}
        <SegmentGroup.Indicator css={estilos.indicator} data-dsdd-sb-indicator="" />
        {children}
      </SegmentGroup.Root>
      </chakra.div>
    </SBCtx.Provider>
  )
})

DsSegmentedButton.Item = DsSegmentedButtonItem
