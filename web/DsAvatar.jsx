// DsAvatar — el Avatar del DSDD en web (fuente/componentes/avatar). Props de avatar.web.md («Cómo se llama cada parte del contrato»):
// - data.src       → src (si no hay o no carga, cae a las iniciales o al icono)
// - data.name      → name (da las iniciales y es el nombre accesible por defecto)
// - config.size    → size (sm | md | lg, por defecto md)
// - state.status   → status (none | available | unavailable | inactive)
// - accessibility.label     → label (nombre accesible alternativo; si está, sustituye a name en el aria-label)
// - accessibility.decorative → decorative (aria-hidden, sin anunciar en el lector)
import React, { forwardRef, useState } from 'react'
import { chakra, Float, useSlotRecipe, VisuallyHidden } from '@chakra-ui/react'
import { Icono } from './iconos.jsx'

// Estado → cadena legible para el anuncio accesible
const ESTADO = { available: 'disponible', unavailable: 'no disponible', inactive: 'sin actividad' }

// Genera las iniciales a partir del nombre: «Laura Pérez» → «LP», «Laura» → «L»
function iniciales(nombre) {
  if (!nombre) return null
  const partes = nombre.trim().split(/\s+/)
  const letras = partes.length === 1 ? nombre.trim().slice(0, 2) : partes.map((p) => p[0]).join('').slice(0, 2)
  return letras.toUpperCase()
}

export const DsAvatar = forwardRef(function DsAvatar(props, ref) {
  const { size = 'md', src, name, status = 'none', label, decorative = false, ...resto } = props
  const [imgError, setImgError] = useState(false)
  const receta = useSlotRecipe({ key: 'dsddAvatar' })
  const estilos = receta({ size })

  // Texto accesible: nombre + estado (si lo hay)
  const nombreAccesible = [label || name, ESTADO[status]].filter(Boolean).join(', ')

  // Decide qué se muestra en el fallback
  const ins = iniciales(name)
  const mostrarImagen = src && !imgError

  return (
    <chakra.span
      ref={ref}
      data-dsdd-avatar=""
      css={estilos.container}
      role="img"
      aria-label={decorative ? undefined : nombreAccesible || undefined}
      aria-hidden={decorative ? 'true' : undefined}
      {...resto}
    >
      {/* Imagen: ocupa toda la caja y se recorta con su propio border-radius */}
      {mostrarImagen && (
        <chakra.img
          css={estilos.image}
          src={src}
          alt=""
          onError={() => setImgError(true)}
        />
      )}

      {/* Fallback: iniciales o icono de perfil si no hay imagen ni error */}
      {!mostrarImagen && (
        ins
          ? <chakra.span css={estilos.initials} aria-hidden="true">{ins}</chakra.span>
          : <chakra.span css={estilos.icon} aria-hidden="true"><Icono nombre="userProfile" /></chakra.span>
      )}

      {/* Indicador de disponibilidad: punto de color con aro blanco, posicionado en la esquina inferior derecha */}
      {status !== 'none' && (
        <Float placement="bottom-end">
          <chakra.span
            css={estilos.statusIndicator}
            data-status={status}
            data-dsdd-status=""
          />
        </Float>
      )}
    </chakra.span>
  )
})
