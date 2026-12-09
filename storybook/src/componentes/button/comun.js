// Lo común a las historias del Button en las tres tecnologías: el componente de referencia y los controles, que salen del contrato.
// Una tecnología solo tiene carpeta si el contrato dice que el componente existe en ella (platforms.<p>.status ≠ not-applicable).
import { Button } from '../../referencia/Button.jsx'
import { argTypesDesdeContrato } from '../../referencia/contrato.js'
import contrato from '@fuente/componentes/button/button.contrato.json'

export { Button, contrato }
const { argTypes, args } = argTypesDesdeContrato(contrato)
export const variantes = contrato.config.find((c) => c.name === 'variant').values
export const tallas = contrato.config.find((c) => c.name === 'size').values

export const metaComun = {
  component: Button,
  argTypes: { ...argTypes, vista: { table: { disable: true } }, onPress: { table: { disable: true } } },
  args: { ...args, label: 'Guardar dirección' },
  parameters: { docs: { description: { component: contrato.description } } },
}
