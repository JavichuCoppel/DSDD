// El sistema de Chakra UI v3 del DSDD: los tokens (`@coppel/dsdd/tokens/chakra`) y las recetas de los componentes, que salen del
// contrato y de los tokens (herramientas/componentes/recetas.mjs). Se parte de `defaultBaseConfig`, sin las recetas ni los estilos
// globales de Chakra: con `defaultConfig` las variantes `solid`, `outline`, `ghost`… seguirían vivas junto a las del contrato, y el
// reset (`preflight`) cambiaría la página entera. Si el producto quiere un reset, pone el suyo.
import React from 'react'
import { ChakraProvider, createSystem, defaultBaseConfig, defineConfig } from '@chakra-ui/react'
import { dsddConfig } from '@coppel/dsdd/tokens/chakra'
import { recetas, TEMA } from '../generado/componentes/recetas.mjs'

// Las recetas se registran con la clave que dice cada pieza (herramientas/componentes/piezas/<id>.mjs, `tema`): un componente nuevo
// entra sin tocar este fichero
const registro = (tipo) => Object.fromEntries(Object.entries(TEMA[tipo]).map(([clave, id]) => [clave, recetas[id]]))

export const dsddSystem = createSystem(defaultBaseConfig, dsddConfig, defineConfig({
  preflight: false,
  theme: {
    recipes: registro('recipes'),
    slotRecipes: registro('slotRecipes'),
    keyframes: {
      // Existente: giro para el indicador de carga del Button y el Spinner default
      dsddGiro: { from: { transform: 'rotate(0deg)' }, to: { transform: 'rotate(360deg)' } },
      // Pulso de opacidad: Skeleton (alternate infinite) y Spinner indeterminado con «reducir movimiento»
      dsddPulso: { from: { opacity: 1 }, to: { opacity: 'var(--ds-pulse-opacity, 0.5)' } },
      // Deslizamiento horizontal: ProgressBar indeterminada (en modo estándar)
      dsddDeslizar: { from: { transform: 'translateX(-100%)' }, to: { transform: 'translateX(250%)' } },
      // Ola de puntos: Spinner con appearance brand y brand-navy; los puntos usan --x1/--d1/--x2/--d2 inline
      dsddOla: {
        '0%, 100%': {
          left: 'var(--x1)', top: 'calc((var(--ds-spin-box) - var(--d1)) / 2)',
          width: 'var(--d1)', height: 'var(--d1)',
        },
        '50%': {
          left: 'var(--x2)', top: 'calc((var(--ds-spin-box) - var(--d2)) / 2)',
          width: 'var(--d2)', height: 'var(--d2)',
          animationTimingFunction: 'step-start',
        },
      },
    },
  },
}))

/** El proveedor del DSDD. El tema oscuro (Coppel Dark) se activa con la clase `dark` en un antepasado, como en Chakra. */
export function DsProvider({ children }) {
  return <ChakraProvider value={dsddSystem}>{children}</ChakraProvider>
}
