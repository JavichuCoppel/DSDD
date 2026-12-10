// Terrazzo lee la fuente por su resolver (DTCG 2025.10) y escribe el CSS y el JSON resuelto de cada tema.
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from '@terrazzo/cli'
import css from '@terrazzo/plugin-css'
import plano from './plano.mjs'
import { esTrazo, rem } from './nombres.mjs'

const AQUI = path.dirname(fileURLToPath(import.meta.url))
const RAIZ = path.resolve(AQUI, '..', '..')
export const TEMAS = ['coppel-light', 'coppel-dark']

// Medidas en rem con base 16 px; los trazos, en px. Si el token apunta a otro de su misma clase, se deja el var() de Terrazzo
// y la unidad la pone el destino; si cambia de clase, se escribe el valor para no heredar la unidad del otro.
function unidad(token) {
  if (token.$type !== 'dimension' || token.$value?.unit !== 'px') return undefined
  const trazo = esTrazo(token.id)
  if (token.aliasOf && esTrazo(token.aliasOf) === trazo) return undefined
  return trazo ? `${token.$value.value}px` : rem(token.$value.value)
}

export default defineConfig({
  tokens: [path.join(RAIZ, 'fuente', 'tokens', 'dsdd.resolver.json')],
  outDir: path.join(RAIZ, 'generado', 'tokens') + path.sep,
  plugins: [
    plano({ temas: TEMAS }),
    css({
      filename: 'css/tokens.css',
      legacyHex: true,
      transform: unidad,
      permutations: [
        { input: { tema: 'coppel-light' }, prepare: (c) => `:root, [data-tema="coppel-light"] {\n${c}\n}`, transform: unidad },
        { input: { tema: 'coppel-dark' }, prepare: (c) => `[data-tema="coppel-dark"], .dark {\n${c}\n}`, transform: unidad },
      ],
    }),
  ],
})
