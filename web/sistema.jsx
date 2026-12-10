// El sistema de Chakra UI v3 del DSDD: los tokens (`@coppel/dsdd/tokens/chakra`) y las recetas de los componentes, que salen del
// contrato y de los tokens (herramientas/componentes/recetas.mjs). Se parte de `defaultBaseConfig`, sin las recetas ni los estilos
// globales de Chakra: con `defaultConfig` las variantes `solid`, `outline`, `ghost`… seguirían vivas junto a las del contrato, y el
// reset (`preflight`) cambiaría la página entera. Si el producto quiere un reset, pone el suyo.
import React from 'react'
import { ChakraProvider, createSystem, defaultBaseConfig, defineConfig } from '@chakra-ui/react'
import { dsddConfig } from '@coppel/dsdd/tokens/chakra'
import { recetas } from '../generado/componentes/recetas.mjs'

export const dsddSystem = createSystem(defaultBaseConfig, dsddConfig, defineConfig({
  preflight: false,
  theme: {
    recipes: { button: recetas.button, dsddIconButton: recetas['icon-button'] },
    slotRecipes: { dsddTextField: recetas['text-field'], dsddTooltip: recetas.tooltip },
    keyframes: { dsddGiro: { from: { transform: 'rotate(0deg)' }, to: { transform: 'rotate(360deg)' } } },
  },
}))

/** El proveedor del DSDD. El tema oscuro (Coppel Dark) se activa con la clase `dark` en un antepasado, como en Chakra. */
export function DsProvider({ children }) {
  return <ChakraProvider value={dsddSystem}>{children}</ChakraProvider>
}
