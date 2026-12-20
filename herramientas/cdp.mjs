// cdp.mjs — cliente mínimo de Chrome DevTools (copiado de verificar.mjs del site HTML, 03/11/2026)
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

async function lanzarChrome() {
  const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'dsdd-verif-'))
  const proc = spawn(CHROME, ['--headless=new', '--disable-gpu', '--no-first-run',
    '--remote-debugging-port=0', '--disable-ipc-flooding-protection', `--user-data-dir=${perfil}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] })
  const ws = await new Promise((ok, mal) => {
    let buf = ''
    const t = setTimeout(() => mal(new Error('Chrome no arrancó')), 20000)
    proc.stderr.on('data', (d) => {
      buf += d
      const m = buf.match(/DevTools listening on (ws:\/\/\S+)/)
      if (m) { clearTimeout(t); ok(m[1]) }
    })
  })
  const sock = new WebSocket(ws)
  await new Promise((ok) => sock.addEventListener('open', ok, { once: true }))
  let id = 0
  const pend = new Map()
  const oyentes = []
  sock.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data)
    if (m.id && pend.has(m.id)) {
      const { ok, mal } = pend.get(m.id); pend.delete(m.id)
      m.error ? mal(new Error(m.error.message)) : ok(m.result)
    } else if (m.method) oyentes.forEach((f) => f(m))
  })
  // Cada orden tiene plazo (19/12/2026): sin él, un Chrome que deja de contestar colgaba la cobertura de los vivos 90 min sin fallar,
  // y con ella dsdd-publicar.py. DSDD_CDP_PLAZO (ms) lo cambia, para probarlo
  const PLAZO = Number(process.env.DSDD_CDP_PLAZO) || 120000
  const enviar = (method, params = {}, sessionId) => new Promise((ok, mal) => {
    const i = ++id
    const t = setTimeout(() => { pend.delete(i); mal(new Error(`Chrome no respondió a ${method} en ${PLAZO / 1000} s`)) }, PLAZO)
    pend.set(i, { ok: (r) => { clearTimeout(t); ok(r) }, mal: (e) => { clearTimeout(t); mal(e) } })
    sock.send(JSON.stringify({ id: i, method, params, sessionId }))
  })
  const cerrar = () => { try { sock.close() } catch {} proc.kill('SIGKILL'); try { fs.rmSync(perfil, { recursive: true, force: true, maxRetries: 5 }) } catch {} }
  return { enviar, oyentes, cerrar, PLAZO }
}

async function abrirPagina(cdp, url, ancho, alto) {
  const { targetId } = await cdp.enviar('Target.createTarget', { url: 'about:blank' })
  const { sessionId } = await cdp.enviar('Target.attachToTarget', { targetId, flatten: true })
  const s = (m, p) => cdp.enviar(m, p, sessionId)
  const avisos = []
  cdp.oyentes.push((m) => {
    if (m.sessionId !== sessionId) return
    if (m.method === 'Runtime.consoleAPICalled' && ['warning', 'error'].includes(m.params.type)) {
      avisos.push(m.params.args.map((a) => a.value ?? a.description).join(' '))
    }
    if (m.method === 'Runtime.exceptionThrown') avisos.push('EXCEPCIÓN: ' + m.params.exceptionDetails.text + ' ' + (m.params.exceptionDetails.exception?.description || ''))
  })
  await s('Runtime.enable')
  await s('Page.enable')
  await s('Emulation.setDeviceMetricsOverride', { width: ancho, height: alto, deviceScaleFactor: 1, mobile: ancho < 600 })
  // La página se trata siempre como enfocada (tanda T5, 19/12/2026): un Intro sobre un enlace en la cobertura del ListItem le quitaba el
  // foco de ventana a Chrome sin interfaz, y desde ahí `focus()` cambiaba el elemento activo sin lanzar el evento `focus`; el
  // SegmentedButton, que desplaza el segmento a la vista en su onFocus, caía en 8 comprobaciones si iba detrás del ListItem
  await s('Emulation.setFocusEmulationEnabled', { enabled: true })
  // El tema del sistema, fijo en claro (F8, 15/11/2026): Chrome sigue el del Mac, y con el Mac en oscuro las pruebas del tema
  // pasaban sin el selector. `esquema('dark')` lo cambia
  const esquema = (valor, movimiento = 'no-preference') => s('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: valor }, { name: 'prefers-reduced-motion', value: movimiento }] })
  await esquema('light')
  const cargada = new Promise((ok, mal) => {
    const t = setTimeout(() => mal(new Error(`la página no terminó de cargar en ${cdp.PLAZO / 1000} s: ${url}`)), cdp.PLAZO)
    cdp.oyentes.push((m) => { if (m.sessionId === sessionId && m.method === 'Page.loadEventFired') { clearTimeout(t); ok() } })
  })
  await s('Page.navigate', { url })
  await cargada
  const ev = async (expr) => {
    const r = await s('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text)
    return r.result.value
  }
  // Retroceso y Supr llevan su código de tecla de Windows: sin él, Chrome no ejecuta el borrado en un campo nativo (tanda T3, PinField)
  const VK = { Backspace: 8, Delete: 46 }
  const tecla = async (key, code, text) => {
    await s('Input.dispatchKeyEvent', { type: 'keyDown', key, code, text, ...(VK[key] ? { windowsVirtualKeyCode: VK[key] } : {}) })
    await s('Input.dispatchKeyEvent', { type: 'keyUp', key, code })
  }
  const captura = async (archivo) => {
    const { data } = await s('Page.captureScreenshot', { format: 'png' })
    fs.writeFileSync(archivo, Buffer.from(data, 'base64'))
  }
  // Cambia el ancho de la ventana (el alto se queda): las pruebas de móvil miden por debajo del punto de quiebre md
  const cambiarAncho = (w) => s('Emulation.setDeviceMetricsOverride', { width: w, height: alto, deviceScaleFactor: 1, mobile: w < 600 })
  // El árbol de accesibilidad que calcula Chrome: rol, nombre y descripción de cada nodo que no ignora. Es lo que oye un lector de
  // pantalla, con las reglas de nombre accesible ya aplicadas (aria-label, aria-labelledby, texto oculto a la vista, <label>…)
  const accesibilidad = async () => {
    await s('Accessibility.enable')
    const { nodes } = await s('Accessibility.getFullAXTree')
    // nivel: el `level` de un encabezado (o de un elemento de árbol), el que anuncia el lector; null si el nodo no lo tiene (tanda T4)
    const nivel = (n) => { const p = (n.properties || []).find((x) => x.name === 'level'); return p && p.value ? Number(p.value.value) : null }
    return nodes.filter((n) => !n.ignored).map((n) => ({ rol: (n.role && n.role.value) || '', nombre: String((n.name && n.name.value) || ''), descripcion: String((n.description && n.description.value) || ''), nivel: nivel(n) }))
  }
  return { ev, tecla, avisos, captura, esquema, cambiarAncho, accesibilidad }
}

export { lanzarChrome, abrirPagina }
