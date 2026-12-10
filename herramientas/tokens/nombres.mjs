// Reglas compartidas por el generador de tokens por plataforma y su comprobación.
//
// Nombres: los fijan las guías de plataforma (`fuente/componentes/<id>/<id>.android.md` y `.ios.md`), no la herramienta.
//   Compose      DsTokens.ButtonPrimaryBgDefault     PascalCase del id
//   XML Android  @color/button_primary_bg_default    snake_case del id
//   Swift        DsTokens.buttonPrimaryBgDefault     camelCase del id
//   Catálogo iOS Color("button.primary.bg.active")   el id tal cual
// Las duraciones llevan además el sufijo de su unidad en Kotlin (`…DurationMs`), porque Compose las pide en milisegundos.
//
// Unidades: 1 px del token = 1 dp en Android = 1 pt en iOS (DTCG 8.2.1, la misma regla que `UNIDAD_PLATAFORMA` del núcleo);
// los tamaños de letra y el interletrado, en sp. En CSS, rem con base 16 px salvo los trazos (decisión del responsable del DSDD, 09/12/2026).

export const BASE_REM = 16

const partes = (id) => id.split(/[.-]/).filter(Boolean)
const mayus = (p) => p.charAt(0).toUpperCase() + p.slice(1)

export const nombreKotlin = (id, tipo) => partes(id).map(mayus).join('') + (tipo === 'duration' ? 'Ms' : '')
export const nombreXml = (id) => partes(id).join('_')
export const nombreSwift = (id) => { const p = partes(id); return p[0] + p.slice(1).map(mayus).join('') }

// Trazos: grosores de borde, de anillo de foco y de línea, y su separación. Se quedan en px en CSS para que una línea de 1 px
// no se vuelva borrosa al cambiar el tamaño de letra. Los puntos de corte también, porque una variable CSS no entra en una
// media query y quien los copie los quiere en la misma unidad que el diseño.
const TRAZO = /border-width|ring-width|ring-offset|focus-ring[.-](width|offset)|line-width|halo-width|connector-width|underline\.(width|offset)|^(stroke|focus|border-width)\.|^breakpoint\./
export const esTrazo = (id) => TRAZO.test(id)

// Tamaños de letra e interletrado: sp en Android.
const LETRA = /font-size|font\.size|letter-spacing/
export const esLetra = (id) => LETRA.test(id)

export const rem = (px) => `${Math.round((px / BASE_REM) * 10000) / 10000}rem`

// Color DTCG (srgb) → enteros. El generador falla con cualquier otro espacio de color.
export function rgba(c) {
  if (!c || c.colorSpace !== 'srgb' || !/^#[0-9A-Fa-f]{6}$/.test(c.hex || '')) throw new Error('Color no srgb o sin hex: ' + JSON.stringify(c))
  const a = c.alpha === undefined ? 1 : c.alpha
  return { hex: c.hex.toUpperCase(), r: parseInt(c.hex.slice(1, 3), 16), g: parseInt(c.hex.slice(3, 5), 16), b: parseInt(c.hex.slice(5, 7), 16), a, a255: Math.round(a * 255) }
}

// Chakra toma por token cualquier nodo que tenga la clave `value`: un grupo llamado `value` (`text-field.value.text.default`) convierte
// en token a su padre y deja sin resolver el componente entero (lo mide la comprobación 5 de comprobar.mjs con el Chakra real). En Chakra, ese segmento se escribe `value_`.
export const RESERVADOS_CHAKRA = ['value']
export const rutaChakra = (ruta) => ruta.map((p) => (RESERVADOS_CHAKRA.includes(p) ? p + '_' : p))
