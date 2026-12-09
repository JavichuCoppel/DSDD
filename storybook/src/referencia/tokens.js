// Los tokens resueltos de la fuente (generado/tokens.json, ver scripts/generar-tokens.mjs) y el tema activo.
import { createContext, useContext } from 'react'
import datos from '../../generado/tokens.json'

export const TEMA_CLARO = 'claro'
export const temas = [{ id: TEMA_CLARO, nombre: 'Coppel Light' }, ...Object.entries(datos.temas).map(([id, t]) => ({ id, nombre: t.nombre }))]

export const ContextoTema = createContext(TEMA_CLARO)
export const useTema = () => useContext(ContextoTema)

// Un tema solo trae los tokens que cambia; el resto es el del tema claro (como en el site).
export function token(nombre, tema = TEMA_CLARO) {
  const propio = datos.temas[tema] && datos.temas[tema].tokens[nombre]
  return propio !== undefined ? propio : datos.tokens[nombre]
}

const COLOR = /^(#[0-9a-fA-F]{6}|transparent|rgba\(\d{1,3}, \d{1,3}, \d{1,3}, (0|1|0?\.\d+)\))$/
export const color = (v) => (typeof v === 'string' && COLOR.test(v) ? v : null)
export const num = (v) => (typeof v === 'number' && isFinite(v) ? v : null)

// El fondo sobre el que se enseña un componente: blanco en Coppel Light, como el máster en Figma y el fondo de la web y
// de la app (responsable del DSDD, 09/12/2026). Es surface.raised, no surface.background.default: ese es gris (#E3E3E3) y lo usan
// 12 tokens de componente como relleno sutil (campos de solo lectura, filas alternas), así que no se toca aquí.
export const fondo = (tema) => color(token('surface.raised', tema)) || (tema === TEMA_CLARO ? '#FFFFFF' : '#2E2E2E')
