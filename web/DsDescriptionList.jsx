// DsDescriptionList — la DescriptionList del DSDD en web (fuente/componentes/description-list), con su fila DsDescriptionList.Item
// (description-list-item, partOf: description-list). Base: DataList de Chakra UI v3, el `dl` nativo: cada fila es un `div` con su `dt`
// (el término) y sus `dd` (el valor y, si la hay, la acción), sin `role` añadido. Las props salen de description-list.web.md y de
// description-list-item.web.md. size, orientation y valueAlign los pone la lista, igual en todas sus filas.
//
// Composición (regla 31 de /dsdd): el separador ES un DsDivider subtle, horizontal y sin sangría; el importe, un DsPrice regular (sm, md
// en la fila destacada); el enlace, un DsLink md; la acción de icono, un DsIconButton tertiary-neutral sm. Ninguno lleva tokens propios.
// El DsDivider va dentro del último `dd` de la fila, pegado a su borde inferior y con aria-hidden: un separador no puede ser hijo de un
// `dl` ni del `div` de la fila, y la línea es decorativa (la separación ya la dicen el término y el valor).
import React, { createContext, forwardRef, useContext, useId, Children, isValidElement } from 'react'
import { DataList, VisuallyHidden, chakra, useSlotRecipe } from '@chakra-ui/react'
import { DsDivider } from './DsDivider.jsx'
import { DsPrice } from './DsPrice.jsx'
import { DsLink } from './DsLink.jsx'
import { DsIconButton } from './DsIconButton.jsx'

const avisar = (msg) => { if (typeof console !== 'undefined') console.warn(`[DSDD] DsDescriptionList: ${msg}`) }
const palabras = (t) => (typeof t === 'string' ? t.trim().split(/\s+/).filter(Boolean).length : 0)
const vacio = (t) => t === undefined || t === null || (typeof t === 'string' && t.trim() === '')
// El término dentro de una frase: «Cambiar» + «dirección de entrega». Solo baja la inicial si la segunda letra ya es minúscula (no toca «RFC»)
const enFrase = (t) => (typeof t === 'string' && /^\p{Lu}\p{Ll}/u.test(t) ? t[0].toLocaleLowerCase('es') + t.slice(1) : t)

const Lista = createContext(null)
const Posicion = createContext({ ultima: true })

export const DsDescriptionList = forwardRef(function DsDescriptionList(props, ref) {
  const { title, titleAs = 'h3', size = 'md', orientation = 'horizontal', valueAlign = 'start', divider = true, children, ...resto } = props
  // Restricción del contrato (warning): en vertical, valueAlign no hace nada
  if (orientation === 'vertical' && props.valueAlign !== undefined) avisar('en vertical el valor va debajo del término, al principio: valueAlign no hace nada.')
  if (palabras(title) > 5) avisar('el título pasa de cinco palabras (data.title, maxWords).')
  const alinear = orientation === 'vertical' ? 'start' : valueAlign
  const receta = useSlotRecipe({ key: 'dsddDescriptionList' }), estilos = receta({ size, orientation, valueAlign: alinear })
  const uid = useId(), idTitulo = `dsdd-dl-${uid.replace(/[^a-zA-Z0-9_-]/g, '')}-titulo`
  const filas = Children.toArray(children).filter(isValidElement)
  const conTitulo = !vacio(title)
  return (
    <chakra.div css={estilos.root} className={receta.classNameMap && receta.classNameMap.root} data-dsdd-description-list="">
      {conTitulo ? <chakra.h3 as={titleAs} id={idTitulo} css={estilos.title}>{title}</chakra.h3> : null}
      <DataList.Root ref={ref} unstyled css={estilos.list} orientation={orientation} aria-labelledby={conTitulo ? idTitulo : undefined} {...resto}>
        <Lista.Provider value={{ size, orientation, valueAlign: alinear, divider }}>
          {filas.map((f, i) => <Posicion.Provider key={f.key ?? i} value={{ ultima: i === filas.length - 1 }}>{f}</Posicion.Provider>)}
        </Lista.Provider>
      </DataList.Root>
    </chakra.div>
  )
})

const DsDescriptionListItem = forwardRef(function DsDescriptionListItem(props, ref) {
  const {
    term, value, amount, valueType = 'text', action = 'none', linkLabel, linkHref, actionIcon, actionLabel,
    emphasized = false, negative = false, onActionPress, ...resto
  } = props
  const lista = useContext(Lista), { ultima } = useContext(Posicion)
  const receta = useSlotRecipe({ key: 'dsddDescriptionList' })
  if (!lista) { avisar('DsDescriptionList.Item va dentro de una DsDescriptionList: suelta no se pinta.'); return null }
  const estilos = receta({ size: lista.size, orientation: lista.orientation, valueAlign: lista.valueAlign, emphasized })
  const precio = valueType === 'price'
  // Restricciones del contrato: cada tipo de valor y cada acción con su dato; negative solo con price
  if (vacio(term)) avisar('falta el término (data.term).')
  if (palabras(term) > 6) avisar('el término pasa de seis palabras (data.term, maxWords).')
  if (!precio && vacio(value)) avisar('una fila de texto necesita su valor (data.value).')
  if (precio && typeof amount !== 'number') avisar('una fila de importe necesita su cifra (data.amount): la escribe el DsPrice.')
  if (!precio && negative) avisar('negative solo vale con valueType price: es el signo del DsPrice.')
  if (action === 'link' && vacio(linkLabel)) avisar('un enlace necesita su texto (data.linkLabel).')
  if (palabras(linkLabel) > 2) avisar('el texto del enlace pasa de dos palabras (data.linkLabel, maxWords).')
  if (action === 'icon-button' && !actionIcon) avisar('un IconButton necesita su icono (data.actionIcon).')
  if (action === 'icon-button' && vacio(actionLabel)) avisar('un IconButton solo lleva icono: necesita su nombre accesible (accessibility.actionLabel).')
  const enlace = action === 'link' && !vacio(linkLabel)
  const boton = action === 'icon-button' && !!actionIcon && !vacio(actionLabel)
  const linea = lista.divider && !ultima
    ? <chakra.span css={estilos.separator} aria-hidden="true" data-dsdd-dl-linea=""><DsDivider variant="subtle" orientation="horizontal" inset="none" /></chakra.span>
    : null
  const contenido = precio
    ? <>{typeof amount === 'number' ? <DsPrice value={amount} negative={negative} size={emphasized ? 'md' : 'sm'} /> : null}{vacio(value) ? null : <> {value}</>}</>
    : value
  const alEnlace = (destino, e) => { if (!linkHref) e.preventDefault(); onActionPress?.() }
  return (
    <DataList.Item ref={ref} unstyled css={estilos.item} className={receta.classNameMap && receta.classNameMap.item}
      data-con-accion={enlace || boton ? '' : undefined} data-dsdd-description-list-item="" {...resto}>
      <DataList.ItemLabel unstyled css={estilos.term}>{term}</DataList.ItemLabel>
      <DataList.ItemValue unstyled css={estilos.value}>{contenido}{enlace || boton ? null : linea}</DataList.ItemValue>
      {enlace || boton ? (
        <DataList.ItemValue unstyled css={estilos.action}>
          {enlace
            ? <DsLink size="md" href={linkHref || '#'} onPress={alEnlace}>{linkLabel}<VisuallyHidden> {enFrase(term)}</VisuallyHidden></DsLink>
            : <DsIconButton variant="tertiary-neutral" size="sm" aria-label={actionLabel} onClick={() => onActionPress?.()}>{actionIcon}</DsIconButton>}
          {linea}
        </DataList.ItemValue>
      ) : null}
    </DataList.Item>
  )
})

DsDescriptionList.Item = DsDescriptionListItem
