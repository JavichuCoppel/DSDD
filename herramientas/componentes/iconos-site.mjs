// Los iconos que el site ya pinta (apps-script/Pagina.html), copiados de la biblioteca [DSDD] Icons, Spots & Assets: { nombre: { d,
// desplazamiento? } }. Los usan compilar.mjs (los internos del paquete) y el Storybook (los de los ejemplos), para que nadie copie un
// trazado a mano. Cuando la biblioteca llegue al código (CDS-T16), esto se sustituye por ella.
import fs from 'node:fs'
import path from 'node:path'

export function iconosDelSite(raiz) {
  const html = fs.readFileSync(path.join(raiz, 'apps-script', 'Pagina.html'), 'utf8')
  const json = html.match(/var ICONOS_ALERT = (\{.*?\});\n/s)
  if (!json) throw new Error('no encuentro ICONOS_ALERT en Pagina.html')
  const iconos = {}
  for (const [nombre, [x, y, d]] of Object.entries(JSON.parse(json[1]))) iconos[nombre] = x || y ? { d, desplazamiento: [x, y] } : { d }
  // Los añadidos después con ICONOS_ALERT['x'] = [x, y, 'd'] o con «if (!ICONOS_ALERT.x) ICONOS_ALERT.x = …»
  for (const m of html.matchAll(/ICONOS_ALERT(?:\['([a-z-]+)'\]|\.([a-z-]+)) = \[([0-9.]+), ([0-9.]+), '([^']+)'\]/g)) {
    const nombre = m[1] || m[2], x = Number(m[3]), y = Number(m[4])
    if (!iconos[nombre]) iconos[nombre] = x || y ? { d: m[5], desplazamiento: [x, y] } : { d: m[5] }
  }
  // Los tres de icono(): mas (add), flecha (arrow-right) y, por defecto, el que gira al cargar
  const f = html.slice(html.indexOf('function icono(tipo, tam)'))
  const t = f.match(/p\.setAttribute\('d', tipo === 'mas' \? '([^']+)' : tipo === 'flecha' \? '([^']+)' : '([^']+)'\);/)
  if (!t) throw new Error('no encuentro los trazados de icono() en Pagina.html')
  iconos.add = { d: t[1] }; iconos['arrow-right'] = { d: t[2] }; iconos.loader = { d: t[3] }
  return iconos
}
