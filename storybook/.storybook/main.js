// Storybook del DSDD (CDS-T115). Esqueleto del 09/12/2026: lee la fuente (../fuente) sin copiarla.
// Plan: PLANIFICADOR/projects/WORK/coppel/coppel-design-system/planes/2026-12-09-cds-t115-t116-storybook-y-paquete.md (F2).
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const aqui = path.dirname(fileURLToPath(import.meta.url))
const FUENTE = path.resolve(aqui, '../../fuente')
const GENERADO = path.resolve(aqui, '../../generado')

// El orden de Fundamentos es el del menú del site (grupo y order del frontmatter), que el generador deja en generado/modelo.json.
const leerModelo = () => {
  const f = path.resolve(aqui, '../generado/modelo.json')
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : { paginas: [], ordenComponentes: [], ordenPatterns: [] }
}
const s = (sec) => (leerModelo().ordenSitio || {})[sec] || []
function ordenFundamentos() {
  const paginas = leerModelo().paginas
  const orden = []
  for (const p of paginas) {
    if (!p.grupo) { orden.push(p.titulo); continue }
    let i = orden.indexOf(p.grupo)
    if (i < 0) { orden.push(p.grupo, []); i = orden.length - 2 }
    orden[i + 1].push(p.titulo)
  }
  return orden
}

/** @type { import('@storybook/react-vite').StorybookConfig } */
export default {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: { name: '@storybook/react-vite', options: {} },
  core: { disableTelemetry: true },
  // En Storybook 11 el orden de la barra lateral vive aquí: `parameters.options.storySort` de preview.js ya no manda.
  // Componentes y patterns: el orden lo escribe el generador (el del menú del site: componentes por categoría y patterns por tipo; dentro, Documentación, Contrato y una carpeta por tecnología).
  // El resto, en el orden del menú del site (Inicio y sus secciones). «Acerca de este Storybook», debajo de Inicio: Storybook pone
  // las páginas sueltas por encima de los grupos, así que al final del orden no se quedaría al final de la barra.
  storySorts: [{ order: ['Inicio', 'Acerca de este Storybook', 'Empezar', s('Empezar'), 'Fundamentos', ordenFundamentos(), 'Componentes', leerModelo().ordenComponentes,
    'Patterns', leerModelo().ordenPatterns, 'Contenido', s('Contenido'), 'Accesibilidad', s('Accesibilidad'), 'Fuente de verdad', s('Fuente de verdad'),
  ], includeNames: true }],
  // Las props de los componentes vivos salen del contrato (src/vivos), no de los tipos: el docgen no aporta nada.
  typescript: { reactDocgen: false },
  async viteFinal(config) {
    // La fuente está fuera de la carpeta de Storybook: Vite solo sirve lo que se le permite.
    config.server = config.server || {}
    config.server.fs = { ...(config.server.fs || {}), allow: [...((config.server.fs || {}).allow || []), aqui + '/..', FUENTE, GENERADO] }
    config.resolve = config.resolve || {}
    // Los componentes vivos (CDS-T116 F5) se importan como los importa un producto, del paquete ya compilado (generado/componentes),
    // que pide los tokens por su nombre. Una sola copia de React, Chakra y Emotion: la de esta carpeta.
    config.resolve.alias = { ...(config.resolve.alias || {}), '@fuente': FUENTE,
      '@coppel/dsdd/componentes': path.join(GENERADO, 'componentes', 'index.mjs'),
      '@coppel/dsdd/tokens/chakra': path.join(GENERADO, 'tokens', 'chakra', 'dsdd-chakra.mjs') }
    config.resolve.dedupe = [...(config.resolve.dedupe || []), 'react', 'react-dom', '@chakra-ui/react', '@emotion/react']
    return config
  },
}
