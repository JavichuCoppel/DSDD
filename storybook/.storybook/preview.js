import React from 'react'
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/600.css'
import '@fontsource/poppins/700.css'
import '../src/estilos.css'
import temaCoppel from './temaCoppel.js'
import { ContextoTema, temas, fondo, TEMA_CLARO } from '../src/referencia/tokens.js'

/** @type { import('@storybook/react-vite').Preview } */
export default {
  // El tema del DSDD (claro y los de la fuente, como el selector del site), en la barra de arriba.
  globalTypes: {
    tema: {
      description: 'Tema del DSDD',
      toolbar: { title: 'Tema', icon: 'contrast', items: temas.map((t) => ({ value: t.id, title: t.nombre })), dynamicTitle: true },
    },
  },
  initialGlobals: { tema: TEMA_CLARO },
  decorators: [
    (Historia, ctx) => {
      const tema = ctx.globals.tema || TEMA_CLARO
      const enDocs = ctx.viewMode === 'docs'
      return (
        React.createElement(ContextoTema.Provider, { value: tema },
          React.createElement('div', { style: enDocs ? { background: fondo(tema), padding: 24, borderRadius: 8 } : { background: fondo(tema), padding: 24, minHeight: '100vh', boxSizing: 'border-box' } },
            React.createElement(Historia)))
      )
    },
  ],
  parameters: {
    layout: 'fullscreen',
    // Accesibilidad: en el esqueleto, los fallos se avisan en el panel. En F2 pasan a 'error' y bloquean (plan, F4 «verify»).
    a11y: { test: 'todo' },
    controls: { expanded: true, sort: 'none' },
    docs: { theme: temaCoppel },
  },
}
