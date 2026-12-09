// Button en Android: Storybook no ejecuta Jetpack Compose, así que esta es la VISTA DE REFERENCIA (el dibujo con los tokens de la fuente, como
// en el site). Las medidas son las mismas cifras, en dp. El componente nativo se ve en las herramientas de su repo (plan, CDS-T115).
import { metaComun } from './comun.js'

export default {
  title: 'Componentes/Button/Android',
  ...metaComun,
  parameters: { ...metaComun.parameters, docs: { description: { component: 'Vista de referencia: el dibujo con los tokens de la fuente, no el componente de Jetpack Compose. Las medidas, en dp.' } } },
}

export const VistaDeReferencia = { name: 'Vista de referencia' }
