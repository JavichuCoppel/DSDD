// ============================================================
// recetas.mjs — Recetas de Chakra UI v3 de los componentes React del DSDD, desde el contrato y los tokens (CDS-T116 F5, 09/12/2026)
//
// No se ejecuta solo: lo usa compilar.mjs, que escribe generado/componentes/recetas.mjs.
//
// Cada receta solo nombra tokens, y siempre con la referencia completa de Chakra (`{colors.button.primary.bg.default}`): un nombre
// corto solo se resuelve en la categoría de esa propiedad, y `minHeight: 'button.size.md.height'` salía tal cual en el CSS (medido el
// 09/12/2026). Si un token que la receta pide no existe en el tema, la compilación para con su nombre: no hay valores sueltos.
//
// Las variantes salen de `config.variant.tokenGroups` del contrato y los tamaños de `config.size.values`: un valor nuevo en el
// contrato entra en la receta al compilar, y uno sin tokens para la compilación.
// ============================================================

import { rutaChakra } from '../tokens/nombres.mjs'

// La referencia de Chakra de un token: `{categoría.ruta}`. Para con el id si no está en el tema.
export function referencias(config) {
  const ramas = [config.theme.tokens, config.theme.semanticTokens]
  const buscar = (o, r) => r.reduce((x, p) => (x ? x[p] : undefined), o)
  const usados = new Set()
  const encontrar = (id) => {
    const ruta = rutaChakra(id.split('.'))
    for (const rama of ramas) for (const cat of Object.keys(rama)) {
      const hoja = buscar(rama[cat], ruta)
      if (hoja && 'value' in hoja) return `{${cat}.${ruta.join('.')}}`
    }
    return null
  }
  const ref = (id) => {
    const r = encontrar(id)
    if (!r) throw new Error(`la receta pide el token ${id}, que no está en el tema de Chakra`)
    usados.add(id); return r
  }
  ref.existe = (id) => encontrar(id) !== null
  return { ref, usados }
}

const contrato = (c, nombre) => c.config.find((x) => x.name === nombre)

// Los colores de una variante en un estado: fondo, texto (o icono) y borde
function colores(ref, g, estado, texto = 'text') {
  return { bg: ref(`${g}.bg.${estado}`), color: ref(`${g}.${texto}.${estado}`), borderColor: ref(`${g}.border.${estado}`) }
}

// Hover y pulsado solo sobre un botón que se puede usar; deshabilitado; y cargando con los colores de reposo (button.web.md, «Reglas»)
const HOVER = '&:is(:hover, [data-hover]):not(:disabled, [data-disabled], [data-loading])'
const PULSADO = '&:is(:active, [data-active]):not(:disabled, [data-disabled], [data-loading])'
const APAGADO = '&:is(:disabled, [disabled], [data-disabled]):not([data-loading])'
const CARGANDO = '&[data-loading], &[data-loading]:is(:disabled, [disabled], [data-disabled])'

// El IconButton no tiene texto, ni tokens de letra: `conTexto` falso no los pide
function botonComun(ref, id, conTexto = true) {
  return {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, position: 'relative',
    ...(conTexto ? { fontFamily: ref(`${id}.font-family`), fontWeight: ref(`${id}.font-weight`), lineHeight: ref(`${id}.line-height`) } : {}),
    borderRadius: ref(`${id}.radius`), borderWidth: ref(`${id}.border-width`), borderStyle: 'solid',
    cursor: 'pointer', userSelect: 'none', textAlign: 'center', textDecoration: 'none', appearance: 'none', outline: 'none',
    transitionProperty: 'background-color, color, border-color, box-shadow',
    transitionDuration: ref(`${id}.transition-duration`), transitionTimingFunction: ref(`${id}.transition-easing`),
    _focusVisible: { outlineStyle: 'solid', outlineWidth: ref(`${id}.focus-ring.width`), outlineOffset: ref(`${id}.focus-ring.offset`) },
    [APAGADO]: { cursor: 'not-allowed' },
    '&[data-loading]': { cursor: 'progress' },
    '& svg': { flexShrink: 0 },
  }
}

export function recetaButton(c, ref) {
  const id = 'button', variante = contrato(c, 'variant'), talla = contrato(c, 'size')
  const variant = {}
  for (const v of variante.values) {
    const g = variante.tokenGroups[v]
    variant[v] = {
      ...colores(ref, g, 'default'), outlineColor: ref(`${g}.focus-ring`),
      [HOVER]: colores(ref, g, 'hover'), [PULSADO]: colores(ref, g, 'active'), [APAGADO]: colores(ref, g, 'disabled'),
      [CARGANDO]: colores(ref, g, 'default'),
    }
  }
  const size = {}
  for (const s of talla.values) {
    const p = `${id}.size.${s}`, icono = ref(`${p}.icon-size`)
    // El alto es mínimo, no fijo: con la letra al 200 % el texto baja de línea y el botón crece (button.web.md, «Área táctil y texto»)
    size[s] = { minHeight: ref(`${p}.height`), paddingInline: ref(`${p}.padding-horizontal`), gap: ref(`${p}.gap`), fontSize: ref(`${p}.font-size`),
      '& svg': { width: icono, height: icono } }
  }
  return { className: 'dsdd-button', base: botonComun(ref, id), variants: { variant, size },
    defaultVariants: { variant: variante.default, size: talla.default } }
}

export function recetaIconButton(c, ref) {
  const id = 'icon-button', variante = contrato(c, 'variant'), talla = contrato(c, 'size')
  // Las variantes que se pueden activar son las que tienen tokens `selected` (el contrato lo dice en prosa: «Solo en tertiary-neutral
  // y elevated»; la comprobación de cobertura cruza las dos cosas)
  const conmutables = recetaIconButton.conmutables = variante.values.filter((v) => ref.existe(`${variante.tokenGroups[v]}.selected.bg.default`))
  const variant = {}
  for (const v of variante.values) {
    const g = variante.tokenGroups[v]
    const r = {
      ...colores(ref, g, 'default', 'icon'), outlineColor: ref(`${g}.focus-ring`),
      [HOVER]: colores(ref, g, 'hover', 'icon'), [PULSADO]: colores(ref, g, 'active', 'icon'), [APAGADO]: colores(ref, g, 'disabled', 'icon'),
      [CARGANDO]: colores(ref, g, 'default', 'icon'),
    }
    // Activado (config.toggleable): solo las variantes que el contrato permite, que son las que tienen tokens `selected`
    if (conmutables.includes(v)) {
      const s = `${g}.selected`
      r['&[aria-pressed=true]'] = { bg: ref(`${s}.bg.default`), color: ref(`${s}.icon.default`), borderColor: ref(`${s}.border.default`) }
      r[`&[aria-pressed=true]${HOVER.slice(1)}`] = { bg: ref(`${s}.bg.hover`), color: ref(`${s}.icon.hover`) }
      r[`&[aria-pressed=true]${PULSADO.slice(1)}`] = { bg: ref(`${s}.bg.active`), color: ref(`${s}.icon.active`) }
    }
    // elevated va sobre una imagen: sombra y sin borde; con colores forzados la sombra desaparece y queda el contorno (icon-button.web.md)
    if (v === 'elevated') r.boxShadow = ref(`${g}.shadow`)
    variant[v] = r
  }
  const size = {}
  for (const s of talla.values) {
    const p = `${id}.size.${s}`, lado = ref(`${p}.height`), icono = ref(`${p}.icon-size`)
    size[s] = { width: lado, height: lado, '& svg': { width: icono, height: icono } }
  }
  return { className: 'dsdd-icon-button', base: { ...botonComun(ref, id, false), padding: 0 }, variants: { variant, size },
    defaultVariants: { variant: variante.default, size: talla.default } }
}

// El TextField es un componente con partes: una receta por slot. Los estados vienen de los atributos de Field.Root de Chakra
// (data-invalid, data-readonly, data-disabled), que también llevan las partes.
export const PARTES_TEXT_FIELD = ['root', 'label', 'indicador', 'box', 'input', 'afijo', 'icono', 'accion', 'ayuda', 'error', 'contador']

export function recetaTextField(c, ref) {
  const id = 'text-field', talla = contrato(c, 'size')
  const enRoot = (estado) => `[data-dsdd-campo][data-${estado}] &`
  const base = {
    root: { display: 'flex', flexDirection: 'column', alignItems: 'stretch', width: '100%', fontFamily: ref(`${id}.font-family`), lineHeight: ref(`${id}.line-height`) },
    label: { display: 'inline-flex', gap: '0.25em', marginBottom: ref(`${id}.label-gap`), fontSize: ref(`${id}.label-font-size`),
      fontWeight: ref(`${id}.label-font-weight`), color: ref(`${id}.label.text.default`), [enRoot('disabled')]: { color: ref(`${id}.label.text.disabled`) } },
    indicador: { color: 'inherit' },
    box: {
      display: 'flex', alignItems: 'center', cursor: 'text', borderStyle: 'solid', borderRadius: ref(`${id}.radius`),
      borderWidth: ref(`${id}.box.border-width.default`), borderColor: ref(`${id}.box.border.default`), bg: ref(`${id}.box.bg.default`),
      transitionProperty: 'background-color, border-color', transitionDuration: ref(`${id}.transition-duration`), transitionTimingFunction: ref(`${id}.transition-easing`),
      '&:hover': { borderColor: ref(`${id}.box.border.hover`), bg: ref(`${id}.box.bg.hover`) },
      // El foco se pinta en la caja: pulsar un botón interno no lo quita del campo (text-field.web.md, «Estados»)
      '&:focus-within': { borderColor: ref(`${id}.box.border.focus`), borderWidth: ref(`${id}.box.border-width.focus`), bg: ref(`${id}.box.bg.focus`) },
      [enRoot('invalid')]: { borderColor: ref(`${id}.box.border.invalid`) },
      [`${enRoot('invalid')}:focus-within`]: { borderWidth: ref(`${id}.box.border-width.focus`) },
      [enRoot('readonly')]: { borderColor: ref(`${id}.box.border.read-only`), bg: ref(`${id}.box.bg.read-only`) },
      [enRoot('disabled')]: { borderColor: ref(`${id}.box.border.disabled`), bg: ref(`${id}.box.bg.disabled`), cursor: 'not-allowed' },
    },
    input: {
      flex: '1', minWidth: 0, alignSelf: 'stretch', bg: 'transparent', border: 'none', outline: 'none', padding: 0, margin: 0,
      font: 'inherit', fontFamily: ref(`${id}.font-family`), fontWeight: ref(`${id}.font-weight`), color: ref(`${id}.value.text.default`),
      '&::placeholder': { color: ref(`${id}.value.text.placeholder`), opacity: 1 },
      _disabled: { color: ref(`${id}.value.text.disabled`), cursor: 'not-allowed' },
    },
    afijo: { flexShrink: 0, color: ref(`${id}.affix.text.default`), [enRoot('disabled')]: { color: ref(`${id}.affix.text.disabled`) } },
    icono: { display: 'inline-flex', flexShrink: 0, color: ref(`${id}.icon.default`), [enRoot('disabled')]: { color: ref(`${id}.icon.disabled`) } },
    accion: {
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, padding: 0, border: 'none', borderRadius: '9999px',
      bg: 'transparent', color: ref(`${id}.action.icon.default`), cursor: 'pointer', outline: 'none',
      '&:hover': { bg: ref(`${id}.action.halo.hover`), color: ref(`${id}.action.icon.hover`) },
      '&:active': { bg: ref(`${id}.action.halo.active`), color: ref(`${id}.action.icon.active`) },
      _focusVisible: { outlineStyle: 'solid', outlineColor: ref(`${id}.action.focus-ring`), outlineWidth: ref(`${id}.focus-ring.width`), outlineOffset: ref(`${id}.focus-ring.offset`) },
    },
    ayuda: { display: 'flex', alignItems: 'flex-start', gap: '0.25em', marginTop: ref(`${id}.helper-gap`), fontSize: ref(`${id}.helper-font-size`),
      color: ref(`${id}.helper.text.default`), [enRoot('disabled')]: { color: ref(`${id}.helper.text.disabled`) } },
    error: { display: 'flex', alignItems: 'flex-start', gap: '0.25em', marginTop: ref(`${id}.helper-gap`), fontSize: ref(`${id}.helper-font-size`),
      color: ref(`${id}.error.text`), '& svg': { color: ref(`${id}.error.icon`), flexShrink: 0, width: ref(`${id}.helper-icon`), height: ref(`${id}.helper-icon`) } },
    contador: { marginTop: ref(`${id}.helper-gap`), marginInlineStart: 'auto', fontSize: ref(`${id}.helper-font-size`), color: ref(`${id}.helper.text.default`),
      fontVariantNumeric: 'tabular-nums' },
  }
  const size = {}
  for (const s of talla.values) {
    const p = `${id}.size.${s}`, icono = ref(`${p}.icon`), accion = ref(`${p}.action`)
    size[s] = {
      box: { minHeight: ref(`${p}.height`), paddingInline: ref(`${p}.padding-horizontal`), gap: ref(`${p}.gap`) },
      input: { fontSize: ref(`${p}.font-size`) },
      afijo: { fontSize: ref(`${p}.font-size`) },
      icono: { '& svg': { width: icono, height: icono } },
      accion: { width: accion, height: accion, '& svg': { width: icono, height: icono } },
    }
  }
  return { className: 'dsdd-text-field', slots: PARTES_TEXT_FIELD, base, variants: { size }, defaultVariants: { size: talla.default } }
}

// El tooltip del IconButton (icon-button.web.md, «Solo en esta plataforma»: `tooltip`) es el Tooltip del DSDD: una parte que es otro
// componente se pinta con los tokens de ese componente (regla 31 de /dsdd). Por eso es una receta con partes propia.
export function recetaTooltip(ref) {
  const id = 'tooltip'
  return {
    className: 'dsdd-tooltip', slots: ['contenido', 'flecha'],
    base: {
      contenido: {
        bg: ref(`${id}.bg.default`), color: ref(`${id}.text.default`), fontFamily: ref(`${id}.font-family`), fontSize: ref(`${id}.font-size`),
        fontWeight: ref(`${id}.font-weight`), lineHeight: ref(`${id}.line-height`), borderRadius: ref(`${id}.radius`), maxWidth: ref(`${id}.max-width`),
        paddingInline: ref(`${id}.padding-horizontal`), paddingBlock: ref(`${id}.padding-vertical`), zIndex: ref(`${id}.layer`),
        '--arrow-size': ref(`${id}.arrow-size`), '--arrow-background': ref(`${id}.bg.default`),
      },
      flecha: { '--arrow-size': ref(`${id}.arrow-size`), '--arrow-background': ref(`${id}.bg.default`) },
    },
  }
}

export const PILOTO = { button: recetaButton, 'icon-button': recetaIconButton, 'text-field': recetaTextField }
