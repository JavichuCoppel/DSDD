// Button de REFERENCIA del DSDD: lo dibuja Storybook con los tokens de la fuente, igual que el pintor del site (pintarBoton de
// apps-script/Pagina.html). No es el componente de producción (@coppel/components-library): enseña cómo debe verse y comportarse
// según el contrato (button.contrato.json). Las props son las del contrato: config (variant, size), data (label, startIcon, endIcon,
// loadingText) y state (loading, disabled). `vista` fija un estado de interacción para los ejemplos de la guía.
import React, { useState } from 'react'
import { token, color, num, useTema } from './tokens.js'

const GRUPO = (variant) => 'button.' + variant
const ESTADO_TOKEN = { hover: 'hover', press: 'active', disabled: 'disabled' }

function Icono({ forma, tam }) {
  const d = {
    mas: 'M12 5v14M5 12h14',
    flecha: 'M5 12h14M13 6l6 6-6 6',
  }[forma]
  return (
    <svg width={tam} height={tam} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={d} />
    </svg>
  )
}

function Giro({ tam }) {
  return (
    <svg width={tam} height={tam} viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="dsdd-giro">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function Button({
  variant = 'primary',
  size = 'md',
  label = 'Botón',
  startIcon = false,
  endIcon = false,
  loading = false,
  loadingText = '',
  disabled = false,
  vista,
  onPress,
}) {
  const tema = useTema()
  const [encima, setEncima] = useState(false)
  const [pulsado, setPulsado] = useState(false)
  const [foco, setFoco] = useState(false)
  const tk = (n) => token(n, tema)
  const g = GRUPO(variant)
  const bloqueado = disabled || loading

  // Estado que se pinta: el fijado por `vista` (ejemplos) o el de la interacción real.
  let estado = vista || 'default'
  if (!vista) estado = disabled ? 'disabled' : pulsado ? 'press' : encima ? 'hover' : 'default'
  if (disabled) estado = 'disabled'
  const sufijo = ESTADO_TOKEN[estado]
  const pinta = (prop) => (sufijo && color(tk(`${g}.${prop}.${sufijo}`))) || color(tk(`${g}.${prop}.default`))
  const bg = pinta('bg'), tx = pinta('text'), bd = pinta('border')

  const pre = `button.size.${size}.`
  const alto = num(tk(pre + 'height')), pad = num(tk(pre + 'padding-horizontal')), sep = num(tk(pre + 'gap'))
  const ico = num(tk(pre + 'icon-size')) || 16, letra = num(tk(pre + 'font-size'))
  const grosor = num(tk('button.border-width'))
  const conFoco = vista === 'focus' || (!vista && foco)
  const anillo = color(tk(`${g}.focus-ring`)), anchoAnillo = num(tk('button.focus-ring.width')), separacion = num(tk('button.focus-ring.offset'))
  const ms = num(tk('button.transition-duration')), curva = tk('button.transition-easing')

  const estilo = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box',
    background: bg || 'transparent', color: tx || 'inherit',
    borderStyle: 'solid', borderWidth: bd && grosor !== null ? grosor : 0, borderColor: bd || 'transparent',
    borderRadius: num(tk('button.radius')) ?? undefined,
    height: alto ?? undefined, minWidth: alto ?? undefined, padding: pad !== null ? `0 ${pad}px` : undefined, gap: sep ?? undefined,
    fontSize: letra ?? undefined, fontFamily: typeof tk('button.font-family') === 'string' ? tk('button.font-family') : undefined,
    fontWeight: num(tk('button.font-weight')) ?? undefined, lineHeight: num(tk('button.line-height')) ?? undefined,
    cursor: bloqueado ? 'not-allowed' : 'pointer',
    outline: conFoco && anillo && anchoAnillo !== null ? `${anchoAnillo}px solid ${anillo}` : 'none',
    outlineOffset: separacion ?? 0,
    transition: ms !== null && typeof curva === 'string' ? `background-color ${ms}ms ${curva}, color ${ms}ms ${curva}, border-color ${ms}ms ${curva}` : undefined,
  }

  const texto = loading ? loadingText || label : label
  return (
    <button
      type="button"
      style={estilo}
      aria-disabled={bloqueado || undefined}
      aria-busy={loading || undefined}
      data-parte="container"
      onMouseEnter={() => setEncima(true)}
      onMouseLeave={() => { setEncima(false); setPulsado(false) }}
      onMouseDown={() => !bloqueado && setPulsado(true)}
      onMouseUp={() => setPulsado(false)}
      onFocus={(e) => setFoco(e.currentTarget.matches(':focus-visible'))}
      onBlur={() => setFoco(false)}
      onClick={() => { if (!bloqueado && onPress) onPress() }}
    >
      {loading ? <span data-parte="loading-indicator" style={{ display: 'inline-flex' }}><Giro tam={ico} /></span> : startIcon ? <span data-parte="leading-icon" style={{ display: 'inline-flex' }}><Icono forma="mas" tam={ico} /></span> : null}
      <span data-parte="label">{texto}</span>
      {endIcon && !loading ? <span data-parte="trailing-icon" style={{ display: 'inline-flex' }}><Icono forma="flecha" tam={ico} /></span> : null}
    </button>
  )
}

// El build minimiza el nombre de la función: sin esto, «Mostrar código» enseña <l … /> en vez de <Button … />.
Button.displayName = 'Button'
