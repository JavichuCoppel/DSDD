// DsAnnouncementBar — el AnnouncementBar (Cintillo) del DSDD en web (fuente/componentes/announcement-bar). Base: LinkBox y LinkOverlay
// de Chakra UI v3 sobre un section con nombre, con la receta del DS. Las props salen de announcement-bar.web.md: data.message,
// data.linkLabel y data.href son message, linkLabel y href; config.variant es variant; accessibility.label es aria-label («Anuncio»
// por defecto) y events.onPress, onPress.
//
// Con linkLabel, la franja entera se pulsa: el LinkOverlay es el único destino de tabulación y su ::before cubre toda la franja. Su
// nombre accesible es el mensaje sin el emoji, un punto y la etiqueta, en su aria-label: el nombre que Chrome calcula del contenido mete
// un espacio entre las partes de la fila («bebé . Ver»), así que se da hecho. La etiqueta no es un DsLink
// (su guía, decisión del 07/12/2026: el Link no tiene versión sobre un relleno de color). Sin linkLabel, la franja no se pulsa.
import React, { forwardRef } from 'react'
import { chakra, LinkBox, LinkOverlay, useSlotRecipe } from '@chakra-ui/react'
import { Icono } from './iconos.jsx'

const avisar = (msg) => { if (typeof console !== 'undefined') console.warn(`[DSDD] DsAnnouncementBar: ${msg}`) }
// Un emoji con sus modificadores de tono, su selector de variante y sus uniones con ZWJ (U+200D), con el espacio de delante
const EMOJI = /\s*(?:\p{Extended_Pictographic}|\p{Regional_Indicator})(?:\uFE0F|\p{Emoji_Modifier})*(?:\u200D(?:\p{Extended_Pictographic}|\p{Regional_Indicator})(?:\uFE0F|\p{Emoji_Modifier})*)*/gu
const palabras = (t) => (typeof t === 'string' ? t.replace(EMOJI, ' ').trim().split(/\s+/).filter(Boolean).length : 0)

// El mensaje con cada emoji fuera del nombre accesible: el lector diría su nombre en medio del anuncio
function sinEmoji(texto) {
  if (typeof texto !== 'string') return texto
  const partes = [], re = new RegExp(EMOJI.source, 'gu')
  let ultimo = 0, m
  while ((m = re.exec(texto))) {
    if (m.index > ultimo) partes.push(texto.slice(ultimo, m.index))
    partes.push(<chakra.span key={m.index} aria-hidden="true" data-dsdd-emoji="">{m[0]}</chakra.span>)
    ultimo = m.index + m[0].length
  }
  if (ultimo < texto.length) partes.push(texto.slice(ultimo))
  return partes
}

export const DsAnnouncementBar = forwardRef(function DsAnnouncementBar(props, ref) {
  const { variant = 'brand', message, linkLabel, href, onPress, 'aria-label': nombre = 'Anuncio', ...resto } = props
  const estilos = useSlotRecipe({ key: 'dsddAnnouncementBar' })({ variant })
  if (!message) avisar('falta el mensaje (data.message).')
  if (palabras(message) > 8) avisar('el mensaje pasa de ocho palabras (data.message, maxWords).')
  if (palabras(linkLabel) > 3) avisar('la etiqueta pasa de tres palabras (data.linkLabel, maxWords).')
  if (typeof message === 'string' && (message.match(new RegExp(EMOJI.source, 'gu')) || []).length > 1) avisar('más de un emoji en el mensaje: como mucho uno, al final.')
  const alPulsar = (e) => { if (!href) e.preventDefault(); onPress?.(e) }
  const mensaje = <chakra.span css={estilos.message}>{sinEmoji(message)}</chakra.span>
  const limpio = typeof message === 'string' ? message.replace(new RegExp(EMOJI.source, 'gu'), '').trim() : ''

  return (
    <LinkBox as="section" ref={ref} css={estilos.root} aria-label={nombre} data-dsdd-announcement-bar="" {...resto}>
      {linkLabel ? (
        <LinkOverlay href={href || '#'} onClick={alPulsar} css={estilos.overlay} aria-label={`${limpio}. ${linkLabel}`} data-dsdd-announcement-bar-enlace="">
          {mensaje}
          <chakra.span css={estilos.link}>{linkLabel}<Icono nombre="siguiente" /></chakra.span>
        </LinkOverlay>
      ) : mensaje}
    </LinkBox>
  )
})
