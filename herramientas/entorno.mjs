// ============================================================
// entorno.mjs — Apps Script imitado en Node, para ejecutar el código REAL que se pega (03/11/2026)
//
// Carga apps-script/Código.gs y apps-script/Nucleo.gs en un mismo contexto, como hace Apps Script, con
// DriveApp, HtmlService, Utilities y Logger imitados. DriveApp se comporta como el de Google: iteradores
// con hasNext()/next() (no listas), getBlob().getDataAsString(charset), getLastUpdated() y carpetas
// anidadas, y getFolderById lanza un error si el ID no existe. Si la imitación fuera más cómoda que la
// real, las sondas darían verde a código que falla en Google.
// ============================================================

import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
export const FUENTE = path.join(RAIZ, 'fuente')
export const APPS = path.join(RAIZ, 'apps-script')

function iterador(lista) {
  let i = 0
  return { hasNext: () => i < lista.length, next: () => { if (i >= lista.length) throw new Error('Exception: no hay más elementos'); return lista[i++] } }
}

// Una carpeta de Drive imitada a partir de una carpeta del disco. `extra` añade ficheros virtuales
// ({ ruta, texto, fecha, papelera }) para probar duplicados, la papelera o contenido malicioso sin tocar la fuente.
// `contador` (F8): cuenta las descargas (getBlob), para probar la caché. El id es el de la ruta: estable, como el de Drive.
export function carpetaDesdeDisco(dir, extra = [], contador = null) {
  function carpeta(abs, rel) {
    const entradas = fs.existsSync(abs) ? fs.readdirSync(abs, { withFileTypes: true }) : []
    const ficheros = entradas.filter((e) => e.isFile()).map((e) => fichero(e.name, fs.readFileSync(path.join(abs, e.name)), fs.statSync(path.join(abs, e.name)).mtime, false, (rel ? rel + '/' : '') + e.name))
    for (const x of extra) if (path.posix.dirname(x.ruta) === (rel || '.')) ficheros.push(fichero(path.posix.basename(x.ruta), Buffer.from(x.texto, 'utf8'), x.fecha || new Date(), x.papelera, 'extra/' + x.ruta))
    const subNombres = new Set(entradas.filter((e) => e.isDirectory()).map((e) => e.name))
    for (const x of extra) { const d = path.posix.dirname(x.ruta); const pref = rel ? rel + '/' : ''; if (d !== '.' && d.startsWith(pref) && d !== rel) subNombres.add(d.slice(pref.length).split('/')[0]) }
    const subs = [...subNombres].sort().map((n) => carpeta(path.join(abs, n), rel ? rel + '/' + n : n))
    return { getName: () => path.basename(abs), isTrashed: () => false, getFiles: () => iterador(ficheros), getFolders: () => iterador(subs) }
  }
  function fichero(nombre, bytes, fecha, papelera = false, ruta = nombre) {
    return {
      getName: () => nombre,
      getId: () => 'id' + crypto.createHash('sha1').update(ruta).digest('hex').slice(0, 24),
      isTrashed: () => papelera,
      getLastUpdated: () => new Date(fecha),
      getSize: () => bytes.length,
      getBlob: () => { if (contador) contador.blobs = (contador.blobs || 0) + 1; return { getDataAsString: (cs) => { if (cs && cs !== 'UTF-8') throw new Error('charset no imitado: ' + cs); return bytes.toString('utf8') } } },
    }
  }
  return carpeta(dir, '')
}

// El servicio avanzado de Drive (v3), imitado sobre las mismas carpetas (v2.20.1). Como el de Google: solo entiende la
// consulta que usa Código.gs («'<id>' in parents or …» y «trashed = false»), pagina con pageSize y nextPageToken, y
// devuelve modifiedTime como texto RFC 3339 y size como texto. `avanzado.pagina` fuerza páginas pequeñas; `avanzado.llamadas`
// cuenta las llamadas; `avanzado.incompleto` simula incompleteSearch.
function driveImitado(carpetas, avanzado, contador) {
  const idCarpeta = new Map(), hijos = new Map(), porIdFichero = new Map()
  const registrar = (c, id) => {
    idCarpeta.set(c, id); const lista = []
    for (const it = c.getFiles(); it.hasNext();) { const f = it.next(); porIdFichero.set(f.getId(), f); lista.push({ f, carpeta: false }) }
    for (const it = c.getFolders(); it.hasNext();) { const s = it.next(); const sid = id + '/' + s.getName(); registrar(s, sid); lista.push({ f: s, carpeta: true, id: sid }) }
    hijos.set(id, lista)
  }
  for (const [id, c] of Object.entries(carpetas)) registrar(c, id)
  const Files = {
    list: (o) => {
      avanzado.llamadas = (avanzado.llamadas || 0) + 1
      const m = /^\((.+)\) and trashed = false$/.exec(o.q || '')
      if (!m) throw new Error('consulta no imitada: ' + o.q)
      const padres = m[1].split(' or ').map((t) => { const x = /^'([^']+)' in parents$/.exec(t); if (!x) throw new Error('consulta no imitada: ' + t); return x[1] })
      const todos = []
      for (const p of padres) for (const h of hijos.get(p) || []) {
        if (h.carpeta) todos.push({ id: h.id, name: h.f.getName(), mimeType: 'application/vnd.google-apps.folder', parents: [p] })
        else if (!h.f.isTrashed()) todos.push({ id: h.f.getId(), name: h.f.getName(), mimeType: 'text/plain', modifiedTime: h.f.getLastUpdated().toISOString(), size: String(h.f.getSize()), parents: [p] })
      }
      const tam = Math.min(o.pageSize || 100, 1000, avanzado.pagina || 1000), desde = Number(o.pageToken || 0)
      const r = { files: todos.slice(desde, desde + tam) }
      if (desde + tam < todos.length) r.nextPageToken = String(desde + tam)
      if (avanzado.incompleto) r.incompleteSearch = true
      return r
    },
  }
  const getFileById = (id) => { const f = porIdFichero.get(id); if (!f) throw new Error('Exception: No item with the given ID could be found.'); return f }
  return { Drive: { Files }, getFileById }
}

// Devuelve el contexto con todo cargado. `carpetas` = { ID: carpeta imitada }. `fallo` simula que Drive lanza.
// «nucleo» (F4, 15/11/2026): otro Nucleo.gs en vez del de apps-script/, para comparar el render de antes con el de ahora
// «cache» (F8): un Map que hace de CacheService, con sus topes reales (100 KB por valor, en bytes; 250 caracteres por clave).
// Pasando el mismo Map a dos entornos, la segunda carga encuentra lo que guardó la primera.
// «avanzado» (v2.20.1): el servicio avanzado de Drive, activo por defecto como en el site publicado; `false` lo quita
export function crearEntorno({ carpetas = {}, fallo = null, nucleo = null, cache = new Map(), avanzado = {} } = {}) {
  const registro = []
  const drive = avanzado && !fallo ? driveImitado(carpetas, avanzado) : null
  const comprobar = (k, v) => { if (String(k).length > 250) throw new Error('Exception: Argument too large: key'); if (v !== undefined && Buffer.byteLength(String(v), 'utf8') > 100 * 1024) throw new Error('Exception: Argument too large: value') }
  const cacheImitada = { getAll: (ks) => { const o = {}; for (const k of ks) { comprobar(k); if (cache.has(k)) o[k] = cache.get(k) } return o },
    putAll: (o) => { for (const [k, v] of Object.entries(o)) { comprobar(k, v); cache.set(k, String(v)) } }, get: (k) => (cache.has(k) ? cache.get(k) : null), put: (k, v) => { comprobar(k, v); cache.set(k, String(v)) } }
  const ctx = vm.createContext({
    Logger: { log: (x) => registro.push(String(x)) },
    CacheService: { getScriptCache: () => cacheImitada },
    ...(drive ? { Drive: drive.Drive } : {}),
    Utilities: {
      formatDate: (d, tz, patron) => {
        const p = Object.fromEntries(new Intl.DateTimeFormat('es-MX', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d).map((x) => [x.type, x.value]))
        if (patron !== 'dd/MM/yyyy HH:mm') throw new Error('patrón no imitado: ' + patron)
        return `${p.day}/${p.month}/${p.year} ${p.hour}:${p.minute}`
      },
    },
    DriveApp: {
      getFolderById: (id) => {
        if (fallo) throw new Error(fallo)
        if (!carpetas[id]) throw new Error('Exception: No item with the given ID could be found. Possibly because you have not edited this item or you do not have permission to access it.')
        return carpetas[id]
      },
      getFileById: (id) => { if (!drive) throw new Error('getFileById sin el servicio avanzado imitado'); return drive.getFileById(id) },
    },
    HtmlService: {
      createHtmlOutputFromFile: (nombre) => {
        const f = path.join(APPS, nombre + '.html')
        if (!fs.existsSync(f)) throw new Error('Exception: No HTML file named ' + nombre + ' was found.')
        // Como Google: HtmlService quita los comentarios HTML del fichero (03/11/2026, el site salió en blanco por eso).
        const contenido = fs.readFileSync(f, 'utf8').replace(/<!--[\s\S]*?-->/g, '')
        return { getContent: () => contenido }
      },
      createHtmlOutput: (html) => {
        const o = { contenido: html, getContent: () => html, setTitle: (t) => { o.titulo = t; return o }, addMetaTag: (n, v) => { o.meta = [n, v]; return o } }
        return o
      },
    },
  })
  for (const f of ['Nucleo.gs', 'Código.gs']) vm.runInContext(fs.readFileSync(f === 'Nucleo.gs' && nucleo ? nucleo : path.join(APPS, f), 'utf8'), ctx, { filename: f })
  return { ctx, registro, ejecutar: (codigo) => vm.runInContext(codigo, ctx) }
}

// Los ficheros de la fuente tal como los entrega el lector de Código.gs (para el validador).
export function leerFuenteLocal(dir = FUENTE) {
  const { ctx } = crearEntorno({ carpetas: { LOCAL: carpetaDesdeDisco(dir) } })
  vm.runInContext("CARPETA_ID = 'LOCAL'", ctx)
  return { ctx, lectura: vm.runInContext('leerFuente_()', ctx) }
}
