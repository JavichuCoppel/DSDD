// DsListItem — el ListItem del DSDD en web (fuente/componentes/list-item). Una fila propia en una lista semántica: un `li` que quien lo
// usa pone dentro de un `ul` (o un `ol`). Las props salen de list-item.web.md: data.* y config.* con su nombre, bindings.checked es
// checked (controlado) o defaultChecked, accessibility.label es aria-label, events.onPress es onPress y events.onCheckedChange,
// onCheckedChange(valor).
//
// Qué es la fila según trailing: none, solo enseña (sin foco, ni cursor, ni hover); chevron, un `a` si lleva href o un `button` si no,
// que ocupa toda la fila; checkbox o switch, un bloque que se pulsa entero y cambia el control. Ese bloque NO es un `label`: la raíz del
// DsCheckbox y la del DsSwitch ya son un `label`, y uno dentro de otro no vale en HTML (y dispararía el cambio dos veces). El clic en
// cualquier punto de la fila que no sea el control lo cambia; el del control lo cambia el control.
//
// Composición (regla 31 de /dsdd): la casilla ES un DsCheckbox y el interruptor un DsSwitch, con labelHidden, el título por nombre y el
// tamaño de la fila; el inicio, un DsAvatar del tamaño de la fila o una DsImage 1-1 decorativa del lado list-item.size.<tamaño>.media; el
// separador, un DsDivider subtle. Ninguno lleva tokens propios.
import React, { cloneElement, forwardRef, isValidElement, useId, useState } from 'react'
import { chakra, useSlotRecipe } from '@chakra-ui/react'
import { DsAvatar } from './DsAvatar.jsx'
import { DsCheckbox } from './DsCheckbox.jsx'
import { DsDivider } from './DsDivider.jsx'
import { DsImage } from './DsImage.jsx'
import { DsSwitch } from './DsSwitch.jsx'
import { Icono } from './iconos.jsx'

const avisar = (msg) => { if (typeof console !== 'undefined') console.warn(`[DSDD] DsListItem: ${msg}`) }
const palabras = (t) => (typeof t === 'string' ? t.trim().split(/\s+/).filter(Boolean).length : 0)
const vacio = (t) => t === undefined || t === null || (typeof t === 'string' && t.trim() === '')

export const DsListItem = forwardRef(function DsListItem(props, ref) {
  const {
    size = 'md', leading = 'none', leadingIcon, leadingContent, overline, label, description, trailingText, trailing = 'none',
    checked, defaultChecked = false, onCheckedChange, onPress, href, divider = false, disabled = false, 'aria-label': ariaLabel, className, ...resto
  } = props
  const receta = useSlotRecipe({ key: 'dsddListItem' }), estilos = receta({ size })
  const uid = useId(), base = `dsdd-li-${uid.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const [interno, setInterno] = useState(defaultChecked)
  const controlado = checked !== undefined
  const valor = controlado ? checked : interno
  const conControl = trailing === 'checkbox' || trailing === 'switch'
  const navega = trailing === 'chevron'

  // Restricciones y límites del contrato
  if (vacio(label)) avisar('falta el título (data.label): es el nombre de la fila.')
  if (palabras(label) > 5) avisar('el título pasa de cinco palabras (data.label, maxWords): el detalle va en la descripción.')
  if (palabras(overline) > 4) avisar('la línea de contexto pasa de cuatro palabras (data.overline, maxWords).')
  if (palabras(trailingText) > 3) avisar('el dato final pasa de tres palabras (data.trailingText, maxWords).')
  if (leading === 'icon' && !leadingIcon) avisar('con leading icon, la fila necesita su icono (data.leadingIcon).')
  if (conControl && !vacio(trailingText)) avisar(`un dato al final ${trailing === 'checkbox' ? 'al lado de la casilla parece su etiqueta' : 'al lado del interruptor parece su estado'}: va en data.description, y no se pinta.`)
  const esperado = leading === 'avatar' ? DsAvatar : leading === 'image' ? DsImage : null
  if (esperado && (!isValidElement(leadingContent) || leadingContent.type !== esperado)) avisar(`con leading ${leading}, leadingContent es un ${esperado === DsAvatar ? 'DsAvatar' : 'DsImage'} del paquete.`)

  const cambiar = (v) => { if (disabled) return; if (!controlado) setInterno(v); onCheckedChange?.(v) }
  // El clic en la fila (fuera del control) cambia el control; el del propio control, y el clic que el navegador le pasa desde su label,
  // ya los cambia el control
  const alPulsarFila = (e) => { if (!conControl || disabled || e.target.closest('[data-scope=checkbox], [data-scope=switch]')) return; cambiar(!valor) }

  // El inicio: un icono, un DsAvatar del tamaño de la fila o una DsImage 1-1 decorativa en su hueco
  let inicio = null
  if (leading === 'icon' && leadingIcon) inicio = <chakra.span css={estilos.inicio} aria-hidden="true" data-dsdd-list-item-inicio="">{leadingIcon}</chakra.span>
  else if (leading === 'avatar' && isValidElement(leadingContent)) inicio = <chakra.span css={estilos.inicio} data-dsdd-list-item-inicio="">{cloneElement(leadingContent, { size, decorative: leadingContent.props.decorative ?? true })}</chakra.span>
  else if (leading === 'image' && isValidElement(leadingContent)) inicio = <chakra.span css={[estilos.inicio, estilos.medio]} data-dsdd-list-item-inicio="">{cloneElement(leadingContent, { aspectRatio: '1-1', decorative: true, alt: undefined })}</chakra.span>

  const ids = { titulo: `${base}-titulo`, texto: `${base}-texto`, descripcion: `${base}-descripcion`, final: `${base}-final` }
  const describe = [overline ? ids.texto : null, description ? ids.descripcion : null, !conControl && trailingText ? ids.final : null].filter(Boolean).join(' ') || undefined
  const control = trailing === 'checkbox'
    ? <DsCheckbox size={size} labelHidden label={label} checked={valor} onCheckedChange={cambiar} disabled={disabled} aria-label={ariaLabel} hint={description || undefined} />
    : trailing === 'switch'
      ? <DsSwitch size={size} labelHidden label={label} checked={valor} onCheckedChange={cambiar} disabled={disabled} aria-label={ariaLabel} hint={description || undefined} />
      : null
  const contenido = (
    <>
      {inicio}
      <chakra.span css={estilos.textos}>
        {vacio(overline) ? null : <chakra.span id={ids.texto} css={estilos.overline}>{overline}</chakra.span>}
        <chakra.span id={ids.titulo} css={estilos.titulo}>{label}</chakra.span>
        {vacio(description) ? null : <chakra.span id={ids.descripcion} css={estilos.descripcion}>{description}</chakra.span>}
      </chakra.span>
      {!conControl && !vacio(trailingText) ? <chakra.span id={ids.final} css={estilos.final}>{trailingText}</chakra.span> : null}
      {navega ? <chakra.span css={estilos.icono} aria-hidden="true" data-dsdd-list-item-flecha=""><Icono nombre="siguiente" /></chakra.span> : null}
      {control}
    </>
  )
  const marcas = { 'data-pulsable': navega || conControl ? '' : undefined, 'data-disabled': disabled ? '' : undefined, 'data-dsdd-list-item-fila': '' }
  // El nombre de la fila es el título (o accessibility.label); la línea de contexto, la descripción y el dato final, su descripción
  const nombre = ariaLabel ? { 'aria-label': ariaLabel } : { 'aria-labelledby': ids.titulo }
  let fila
  if (navega && href) {
    fila = <chakra.a css={estilos.fila} href={disabled ? undefined : href} role={disabled ? 'link' : undefined} aria-disabled={disabled || undefined}
      onClick={disabled ? (e) => e.preventDefault() : onPress} {...nombre} aria-describedby={describe} {...marcas}>{contenido}</chakra.a>
  } else if (navega) {
    fila = <chakra.button type="button" css={estilos.fila} disabled={disabled} onClick={disabled ? undefined : onPress} {...nombre} aria-describedby={describe} {...marcas}>{contenido}</chakra.button>
  } else {
    fila = <chakra.div css={estilos.fila} onClick={alPulsarFila} data-con-control={conControl ? '' : undefined} {...marcas}>{contenido}</chakra.div>
  }
  return (
    <chakra.li ref={ref} css={estilos.root} className={[receta.classNameMap && receta.classNameMap.root, className].filter(Boolean).join(' ')}
      aria-label={!navega && !conControl ? ariaLabel : undefined} data-dsdd-list-item="" {...resto}>
      {fila}
      {divider ? <DsDivider variant="subtle" orientation="horizontal" inset="none" /> : null}
    </chakra.li>
  )
})
