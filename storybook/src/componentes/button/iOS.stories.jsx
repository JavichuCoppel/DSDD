// Button en iOS: Storybook no ejecuta SwiftUI, así que esta es la VISTA DE REFERENCIA (el dibujo con los tokens de la fuente, como
// en el site). Las medidas son las mismas cifras, en pt. El componente nativo se ve en las herramientas de su repo (plan, CDS-T115).
import { metaComun } from './comun.js'

export default {
  title: 'Componentes/Button/iOS',
  ...metaComun,
  parameters: { ...metaComun.parameters, docs: { description: { component: 'Vista de referencia: el dibujo con los tokens de la fuente, no el componente de SwiftUI. Las medidas, en pt.' } } },
}

export const VistaDeReferencia = { name: 'Vista de referencia' }
