// DsImage — la Image del DSDD en web (fuente/componentes/image). Base: AspectRatio e Image de Chakra UI v3, con la receta del DS. Las
// props salen de image.web.md: data.src y data.alt son src y alt; config.aspectRatio, fit y decorative van con su nombre.
//
// Tres fases: cargando (el marco con su fondo y la imagen transparente), cargada (la imagen entra con un fundido) y sin imagen (src
// vacío o el error nativo: el icono image de la librería, centrado). El marco reserva el alto con la proporción, así que la página no
// salta cuando llega la foto. onLoad y onError son los del img, internos: no son eventos del contrato.
//
// Accesibilidad: el nombre es alt. Con decorative, alt="" y, sin imagen, el marco con aria-hidden. Sin imagen y sin decorative, el marco
// lleva role="img" y aria-label con el mismo texto alternativo, y el icono, aria-hidden.
import React, { forwardRef, useState } from 'react'
import { AspectRatio, Image, chakra, useSlotRecipe } from '@chakra-ui/react'
import { Icono } from './iconos.jsx'

const avisar = (msg) => { if (typeof console !== 'undefined') console.warn(`[DSDD] DsImage: ${msg}`) }
// La proporción del marco, del propio valor del contrato: «3-2» es 3 de ancho por 2 de alto
const ratio = (v) => { const [a, b] = String(v).split('-').map(Number); return a > 0 && b > 0 ? a / b : 1 }
const vacio = (t) => typeof t !== 'string' || t.trim() === ''

export const DsImage = forwardRef(function DsImage(props, ref) {
  const {
    src, alt, aspectRatio = '1-1', fit = 'cover', decorative = false,
    loading, fetchPriority, srcSet, sizes, onLoad, onError, className, ...resto
  } = props
  const receta = useSlotRecipe({ key: 'dsddImage' }), estilos = receta()
  // La fase va con su src: si cambia la dirección, vuelve a cargar (no se queda en la fase de la anterior)
  const [estado, setEstado] = useState({ src, fase: vacio(src) ? 'sin-imagen' : 'cargando' })
  const fase = estado.src === src ? estado.fase : vacio(src) ? 'sin-imagen' : 'cargando'
  if (estado.src !== src) setEstado({ src, fase })
  // Restricciones del contrato: sin decorative, el texto alternativo es obligatorio (WCAG 1.1.1); con decorative, no lleva
  if (!decorative && vacio(alt)) avisar('falta el texto alternativo (data.alt): sin él la imagen se oculta al lector de pantalla, con alt="". Si solo adorna, decorative.')
  if (decorative && !vacio(alt)) avisar('una imagen decorativa no lleva texto alternativo (data.alt): se ignora y se oculta al lector de pantalla.')
  const nombre = decorative || vacio(alt) ? '' : alt
  const clase = [receta.classNameMap && receta.classNameMap.root, className].filter(Boolean).join(' ')
  const sinImagen = fase === 'sin-imagen'
  return (
    <AspectRatio ref={ref} ratio={ratio(aspectRatio)}
      // config.fit, con el mismo selector con el que el AspectRatio fija cover a su img, y fuera de la capa de recetas para ganarle
      css={{ ...estilos.root, '& > img, & > video': { objectFit: fit } }} className={clase} data-dsdd-image="" data-estado={fase}
      role={sinImagen && nombre ? 'img' : undefined} aria-label={sinImagen && nombre ? nombre : undefined}
      aria-hidden={sinImagen && !nombre ? true : undefined} {...resto}>
      {sinImagen
        ? <chakra.span css={estilos.respaldo} data-dsdd-image-respaldo=""><Icono nombre="imagen" /></chakra.span>
        : <Image src={src} alt={nombre} fit={fit} srcSet={srcSet} sizes={sizes} loading={loading} fetchPriority={fetchPriority} css={estilos.img} data-estado={fase}
            onLoad={(e) => { setEstado({ src, fase: 'cargada' }); onLoad?.(e) }}
            onError={(e) => { setEstado({ src, fase: 'sin-imagen' }); onError?.(e) }} />}
    </AspectRatio>
  )
})
