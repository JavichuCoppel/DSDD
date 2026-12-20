// ============================================================
// verify.mjs — la puerta de publicación (CDS-T116 F4, 09/12/2026): lo que no la pasa no se publica.
//
//   npm run verify                 → todos los pasos, aunque falle uno; sale con 1 si falla alguno
//   npm run verify -- --solo <id>  → un paso (para probarlo o repetirlo); <id>: esquema, cobertura, tokens, al-dia,
//                                    uso, semver, a11y, vivos
//
// La corre dsdd-publicar-github.py sobre un worktree de la tag que va a publicar, con `npm ci` hecho en esta carpeta y en
// storybook/. Pasos:
//   esquema    los contratos cumplen schemas/contrato.schema.json          (validar-esquema.mjs)
//   cobertura  cada opción del contrato está en las guías de plataforma    (cobertura-contrato.mjs)
//   tokens     lint de tokens y contraste, con 0 errores Y 0 avisos       (validar.mjs --estricto)
//   al-dia     generado/ es lo que sale de la fuente: tokens y componentes (tokens/comprobar.mjs --al-dia y componentes/compilar.mjs --comprobar)
//   uso        el escáner de uso (F5 bis) acierta en sus casos fijos: escanear-uso.mjs --autoprueba, sin navegador
//   semver     si HEAD es una tag: la subida basta y CHANGELOG.md la recoge (semver.mjs --comprobar); si no, informa.
//              Con DSDD_TAG_PREVISTA=vX.Y.Z (lo pone dsdd-publicar.py, F6) comprueba lo mismo para la tag que HEAD va a ser
//   a11y       build del Storybook y la sonda: axe sobre todas las historias y páginas de docs (storybook/scripts/sonda.mjs).
//              Decisión del responsable del DSDD (09/12/2026): la sonda y no addon-vitest, que solo ve las historias (447 de 766).
//   vivos      los componentes React del paquete hacen lo que dicen su contrato y sus tokens, pintados en Chrome sobre el mismo
//              build (storybook/scripts/cobertura-vivos.mjs; CDS-T116 F5). Va después de a11y, que hace el build.
// ============================================================
import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const SB = path.join(RAIZ, 'storybook')
const node = (f, ...a) => [process.execPath, [path.join(RAIZ, f), ...a], RAIZ]
const tag = () => { const r = spawnSync('git', ['describe', '--exact-match', '--tags', 'HEAD'], { cwd: RAIZ, encoding: 'utf8' }); return r.status === 0 ? r.stdout.trim() : null }

const PASOS = [
  ['esquema', () => [node('herramientas/validar-esquema.mjs')]],
  ['cobertura', () => [node('herramientas/cobertura-contrato.mjs')]],
  ['tokens', () => [node('herramientas/validar.mjs', '--estricto')]],
  ['al-dia', () => [node('herramientas/tokens/comprobar.mjs', '--al-dia'), node('herramientas/componentes/compilar.mjs', '--comprobar')]],
  ['uso', () => [node('herramientas/escanear-uso.mjs', '--autoprueba')]],
  ['semver', () => {
    const t = tag(), { env } = process, prevista = env['DSDD_TAG_PREVISTA']
    if (t) return [node('herramientas/semver.mjs', '--comprobar', t)]
    return prevista ? [node('herramientas/semver.mjs', '--comprobar', prevista, '--en', 'HEAD')] : [node('herramientas/semver.mjs')]
  }],
  ['a11y', () => [['npm', ['run', 'build-storybook'], SB], [process.execPath, [path.join(SB, 'scripts/sonda.mjs')], SB]]],
  ['vivos', () => [[process.execPath, [path.join(SB, 'scripts/cobertura-vivos.mjs')], SB]]],
]

const solo = process.argv.includes('--solo') ? process.argv[process.argv.indexOf('--solo') + 1] : null
if (solo && !PASOS.some(([id]) => id === solo)) { console.error(`✗ no hay un paso «${solo}»: ${PASOS.map(([id]) => id).join(', ')}`); process.exit(1) }
const fallidos = []
for (const [id, cmds] of PASOS) {
  if (solo && id !== solo) continue
  const t0 = Date.now()
  let ok = true, salida = ''
  for (const [bin, args, cwd] of cmds()) {
    const r = spawnSync(bin, args, { cwd, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 })
    salida += (r.stdout || '') + (r.stderr || '') + (r.error ? String(r.error) : '')
    if (r.status !== 0) { ok = false; break }   // el código de salida de cada comando, nunca el de un `| tail`
  }
  const s = ((Date.now() - t0) / 1000).toFixed(0)
  if (ok) console.log(`✓ ${id} (${s} s)`)
  else {
    fallidos.push(id)
    console.log(`✗ ${id} (${s} s) — salida:\n` + salida.trimEnd().split('\n').slice(-40).map((l) => '    ' + l).join('\n'))
  }
}
if (semverSoloInforma()) console.log('  (HEAD no es una tag: semver solo informa; al publicar, la tag tiene que tener su entrada en CHANGELOG.md)')
console.log(fallidos.length ? `✗ verify: falla ${fallidos.join(', ')} — no se publica` : '✓ verify: la puerta está abierta')
process.exit(fallidos.length ? 1 : 0)

function semverSoloInforma() { const { env } = process; return (!solo || solo === 'semver') && !tag() && !env['DSDD_TAG_PREVISTA'] }
