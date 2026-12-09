// Del contrato a los controles de Storybook: cada config, dato y estado del contrato es un control, con su descripción y su valor
// por defecto. Así el panel de controles enseña SOLO lo que el contrato declara (plan, F5: «los controles salen del contrato»).
const CATEGORIA = { config: 'Configuración', data: 'Datos', state: 'Estado' }

function control(campo) {
  if (campo.type === 'enum') return { control: 'select', options: campo.values }
  if (campo.type === 'boolean' || campo.type === 'icon') return { control: 'boolean' }
  if (campo.type === 'string') return { control: 'text' }
  return { control: false }
}

export function argTypesDesdeContrato(contrato) {
  const argTypes = {}
  const args = {}
  for (const grupo of ['config', 'data', 'state']) {
    for (const campo of contrato[grupo] || []) {
      const tipo = campo.type === 'enum' ? (campo.values || []).map((v) => `"${v}"`).join(' | ') : campo.type === 'icon' ? 'icono (aquí: sí / no)' : campo.type
      argTypes[campo.name] = {
        ...control(campo),
        description: campo.description,
        table: { category: CATEGORIA[grupo], type: { summary: tipo }, defaultValue: campo.default !== undefined ? { summary: String(campo.default) } : undefined },
      }
      if (campo.default !== undefined) args[campo.name] = campo.default
      else if (campo.type === 'icon') args[campo.name] = false
    }
  }
  return { argTypes, args }
}

// Una línea de un bloque ```ejemplo``` de la guía: «primary sm startIcon: Pequeño» → props del componente.
// Primera palabra: la variante; las demás, una talla, un estado de interacción (vista) o una bandera; tras «:», la etiqueta.
export function propsDeEjemplo(linea, contrato) {
  const [antes, ...resto] = linea.split(':')
  const palabras = antes.trim().split(/\s+/)
  const tallas = ((contrato.config || []).find((c) => c.name === 'size') || {}).values || []
  const props = { variant: palabras[0], label: resto.join(':').trim() || 'Botón' }
  for (const p of palabras.slice(1)) {
    if (tallas.includes(p)) props.size = p
    else if (['hover', 'press', 'focus'].includes(p)) props.vista = p
    else props[p] = true // disabled, loading, startIcon, endIcon
  }
  return props
}
