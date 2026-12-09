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

// El fondo sobre el que se enseña un componente: el de la página, surface.background.default (blanco en Coppel Light desde la
// fuente v9.4.0, como el fondo de la web y de la app; el responsable del DSDD, 09/12/2026). Es el mismo que pone el site en su área interactiva.
export const fondo = (tema) => color(token('surface.background.default', tema)) || (tema === TEMA_CLARO ? '#FFFFFF' : '#1A1A1A')
