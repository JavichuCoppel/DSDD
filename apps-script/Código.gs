// ============================================================
// Código.gs — site de consulta del DSDD (03/11/2026; retirado el 20/12/2026: doGet solo da el aviso que lleva al Storybook)
//
// Lee en cada carga los ficheros de la carpeta «fuente» de Drive y los pinta con Nucleo.gs.
// El site no guarda ningún valor: para cambiar algo se cambia el fichero en Drive y se recarga.
//
// ÚNICO AJUSTE: pegue en CARPETA_ID el identificador de la carpeta «fuente» de Drive. Es la parte final
// de su dirección: https://drive.google.com/drive/folders/<ESTO>
// ============================================================

var CARPETA_ID = ''; // carpeta «fuente» en Drive: 04 Herramientas › Fuente de verdad DSDD › fuente

// Site retirado (20/12/2026, F7 de CDS-T115, decisión del responsable del DSDD): la documentación del DSDD está en el Storybook, que tiene todas
// las rutas del site. doGet enseña solo el aviso, sin leer Drive: con el código congelado, pintar la fuente de versiones futuras
// podría salir roto. La carcasa sigue en carcasa_(), que prueban probar-site y capturas: el núcleo genera las páginas del Storybook.
var STORYBOOK = 'https://javichucoppel.github.io/DSDD/';
function doGet() {
  return HtmlService.createHtmlOutput(avisoRetirado_())
    .setTitle('Design System Dirección Digital')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// El aviso: el enlace va primero tras el título y abre en la pestaña entera (_top): HtmlService sirve la página en un iframe. Sin
// colores de marca: son tokens, y probar-site prohíbe un valor de token escrito en el código del site.
function avisoRetirado_() {
  return '<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><base target="_top">' +
    '<style>body{font-family:Arial,sans-serif;color:#202124;margin:0;padding:48px 24px;line-height:1.5}' +
    'main{max-width:40rem;margin:0 auto}h1{font-size:1.75rem;margin:0 0 16px}' +
    'a{font-weight:bold}a:focus-visible{outline:3px solid currentColor;outline-offset:2px}</style></head>' +
    '<body><main><h1>La documentación del DSDD está en el Storybook</h1>' +
    '<p><a href="' + STORYBOOK + '">Ir al Storybook del DSDD</a></p>' +
    '<p>Este site de consulta se retiró el 20 de diciembre de 2026. El Storybook tiene todas sus páginas, los componentes en ' +
    'React y su contrato, y se publica con cada versión de la fuente de verdad. Conviene actualizar los marcadores que apunten aquí.</p>' +
    '</main></body></html>';
}

// La carcasa del site (CDS-T51, 19/11/2026): la cabecera, el menú y el contenido en esqueleto, sin leer Drive; la página pide a
// datos() el menú, el contenido y los datos del cliente con google.script.run. Hasta el 20/12/2026 la servía doGet.
function carcasa_() {
  var plantilla = HtmlService.createHtmlOutputFromFile('Pagina').getContent();
  return HtmlService.createHtmlOutput(Nucleo.carcasa(plantilla))
    .setTitle('Design System Dirección Digital')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// Lo pide la carcasa: { nav, contenido, datos } de Nucleo.partes, como texto JSON (lo lee JSON.parse en el navegador).
function datos() {
  return JSON.stringify(Nucleo.partes(leerFuente_()));
}

// Lo piden los tokens en demanda (CDS-T70, 20/11/2026): devuelve el cuerpo HTML de la sección «Todos los tokens»
// con sus tablas. No lleva guión bajo: es pública (google.script.run la llama desde el navegador).
// Reutiliza la misma caché que datos() — leerFuente_() la gestiona por fichero.
function datosTokens() {
  return JSON.stringify(Nucleo.tokensPartes(leerFuente_()));
}

// Lo pide una ficha de componente en demanda (CDS-T71, 22/11/2026): devuelve el HTML completo de la sección.
// CDS-T71v2: si se pasa version (calculada en el cliente desde D._vf), primero busca en la caché de fichas.
// Si la encuentra, la devuelve sin recorrer Drive. Si no, sigue el camino completo y la guarda para la siguiente vez.
function datosFicha(id, version) {
  // Validación estricta del id antes de tocar la caché (y antes de pasarlo a Nucleo)
  if (!id || typeof id !== 'string' || id.length > 100 || !/^[a-z0-9-]+$/.test(id)) return JSON.stringify({ error: 'id inválido' });

  // La versión es confianza del servidor (no del cliente): solo se usa como clave de búsqueda.
  // Si falta o tiene formato incorrecto, se omite la caché pero NO se devuelve error.
  var versionOk = version && typeof version === 'string' && /^[0-9a-zA-Z._:-]+$/.test(version) && version.length <= 100;
  var cache = null;
  if (versionOk) {
    try { cache = CacheService.getScriptCache(); } catch (e) {}
    if (cache) {
      var claveBase = 'ficha:' + version + ':' + id;
      var desdecache = leerFichaDeCache_(cache, claveBase);
      if (desdecache !== null) return desdecache;
    }
  }

  // Camino completo: recorre Drive (con su caché de ficheros) y genera la ficha
  var l = leerFuente_();
  var r = JSON.stringify(Nucleo.fichaPartes(l, id));

  // Guardar en caché solo respuestas con cuerpo (no errores), bajo la versión real del servidor
  var parsed; try { parsed = JSON.parse(r); } catch (e) {}
  if (parsed && parsed.cuerpo) {
    if (!cache) { try { cache = CacheService.getScriptCache(); } catch (e) {} }
    if (cache) {
      var vReal = Nucleo.fichaVersion(l);
      guardarFichaEnCache_(cache, 'ficha:' + vReal + ':' + id, r);
    }
  }

  return r;
}

// CDS-T71v2: guarda una ficha (json string) en caché bajo claveBase.
// Si supera TOPE_VALOR bytes, la trocea: guarda «claveBase:0», «claveBase:1»… y el índice «claveBase:n».
// Devuelve el número de claves escritas.
function guardarFichaEnCache_(cache, claveBase, json) {
  var lote = {}, claves = 0;
  if (bytesDe_(json) <= TOPE_VALOR) {
    lote[claveBase] = json; claves = 1;
  } else {
    var trozos = [], resto = json;
    while (resto.length > 0) {
      // Cortar por caracteres hasta que el trozo quepa en bytes (UTF-8: una tilde = 2 bytes)
      var corte = Math.floor(TOPE_VALOR * 0.95);   // margen para tildes y emojis
      while (corte > 0 && bytesDe_(resto.slice(0, corte)) > TOPE_VALOR) corte = Math.floor(corte * 0.95);
      if (corte <= 0) corte = 1;   // guardia extrema
      trozos.push(resto.slice(0, corte)); resto = resto.slice(corte);
    }
    trozos.forEach(function (t, i) { lote[claveBase + ':' + i] = t; });
    lote[claveBase + ':n'] = String(trozos.length);
    claves = trozos.length + 1;
  }
  // Escribir en lotes de LOTE_CACHE con la misma caducidad que los ficheros
  var claveArr = Object.keys(lote);
  for (var j = 0; j < claveArr.length; j += LOTE_CACHE) {
    var parte = {};
    claveArr.slice(j, j + LOTE_CACHE).forEach(function (k) { parte[k] = lote[k]; });
    try { cache.putAll(parte, MINUTOS_CACHE * 60); } catch (e) { /* si falla, la siguiente visita lo reintenta */ }
  }
  return claves;
}

// CDS-T71v2: lee una ficha desde caché (simple o troceada). Devuelve el json string o null.
// Si falta algún trozo (CacheService expulsa claves individualmente), devuelve null en vez de una ficha cortada.
function leerFichaDeCache_(cache, claveBase) {
  var n = cache.get(claveBase + ':n');
  if (n !== null) {
    // Ficha troceada: leer todos los trozos de una vez con getAll y verificar recuento
    var nInt = parseInt(n, 10);
    if (isNaN(nInt) || nInt < 1) return null;
    var claves = [];
    for (var i = 0; i < nInt; i++) claves.push(claveBase + ':' + i);
    var lote = cache.getAll(claves);
    for (var i = 0; i < nInt; i++) { if (!(claveBase + ':' + i in lote)) return null; }   // trozo faltante
    return claves.map(function (k) { return lote[k]; }).join('');
  }
  return cache.get(claveBase);   // simple o null si no existe
}

// Ejecútela desde el editor (Ejecutar → probarLectura) ANTES de implementar: pide el permiso de Drive
// (solo lectura) y escribe en el registro qué ficheros encuentra y si todo encaja.
// Precarga (v2.20.6). La ejecuta un ACTIVADOR de tiempo, cada 10 minutos (Activadores › Añadir activador › precargarCache ›
// Según tiempo › Cada 10 minutos). Lee Drive como una visita: descarga lo que cambió y vuelve a guardar lo demás, que así no caduca
// (la caché guarda 6 horas). La espera tras un cambio en Drive la paga el activador, no quien abre el site.
// CDS-T71v2 (22/11/2026): genera las fichas de componente y las guarda en caché bajo «ficha:<versión>:<id>».
// La siguiente llamada a datosFicha() con la misma versión no recorre Drive: sirve la ficha en < 1 s.
function precargarCache() {
  var t0 = Date.now(), l = leerFuente_(true);
  if (l.estado !== 'ok') { Logger.log('✗ Precarga: ' + (l.estado === 'sin-carpeta' ? 'falta CARPETA_ID' : l.mensaje)); return; }
  Logger.log('Lectura: ' + l.deDrive + ' de Drive y ' + l.deCache + ' de la caché, en ' + (Date.now() - t0) + ' ms');
  datosTokens(); // CDS-T70 (20/11/2026): pre-construir «Todos los tokens». ⚠ Llama a leerFuente_() de nuevo.
  var t1 = Date.now();
  var fp = Nucleo.fichasPartes(l);   // un solo cargar() para las fichas de todos los componentes
  var cache = null; try { cache = CacheService.getScriptCache(); } catch (e) {}
  var version = Nucleo.fichaVersion(l), claves = 0, bytes = 0;
  if (cache) {
    fp.ids.forEach(function (id) {
      var claveBase = 'ficha:' + version + ':' + id;
      var json = fp.fichas[id];
      if (!json) return;
      bytes += json.length;
      var escritas = guardarFichaEnCache_(cache, claveBase, json);
      claves += escritas;
    });
  }
  Logger.log('Fichas: ' + fp.ids.length + ' componentes · ' + claves + ' claves · ' + Math.round(bytes / 1024) + ' KB · ' + (Date.now() - t1) + ' ms (montaje + guardado)');
  Logger.log('Precarga total: ' + (Date.now() - t0) + ' ms. Recorrido: ' + l.recorrido);
}

function probarLectura() {
  var t0 = Date.now(), l = leerFuente_(), ms = Date.now() - t0;
  if (l.estado === 'ok') Logger.log('Lectura: ' + l.deDrive + ' de Drive y ' + l.deCache + ' de la caché, en ' + ms + ' ms (ejecútela dos veces: la segunda, todo de la caché). Recorrido: ' + l.recorrido);
  if (l.estado !== 'ok') { Logger.log('✗ ' + (l.estado === 'sin-carpeta' ? 'Falta CARPETA_ID' : l.mensaje)); return; }
  Object.keys(l.ficheros).sort().forEach(function (r) { Logger.log(r + ' · ' + l.ficheros[r].bytes + ' bytes · ' + l.ficheros[r].modificado); });
  if (l.duplicados.length) Logger.log('⚠ Nombres repetidos (se usó el más reciente): ' + l.duplicados.join(', '));
  var t1 = Date.now(), m = Nucleo.cargar(l.ficheros), msModelo = Date.now() - t1;
  Logger.log((m.errores ? '✗ ' : '✓ ') + Object.keys(l.ficheros).length + ' ficheros · ' + Object.keys(m.tokens).length + ' tokens · ' + m.errores + ' errores · ' + m.advertencias + ' avisos');
  // El montaje (v2.20.3): lo mismo que hace datos() después de leer (hasta la v2.20.x lo hacía doGet), cronometrado por partes. Lectura + montaje es lo que tarda el
  // servidor en cada visita; lo que tarda el navegador en descargar y pintar la página va aparte
  var t2 = Date.now(), plantilla = HtmlService.createHtmlOutputFromFile('Pagina').getContent(), msPlantilla = Date.now() - t2;
  var t3 = Date.now(), html = Nucleo.pagina(l, plantilla), msPagina = Date.now() - t3;
  Logger.log('Montaje: ' + msPagina + ' ms la página (el modelo solo, ' + msModelo + ' ms; la plantilla, ' + msPlantilla + ' ms) · ' +
    (html.length / 1e6).toFixed(2) + ' millones de caracteres. En cada visita, el servidor tarda unos ' + (ms + msPlantilla + msPagina) + ' ms (lectura + plantilla + página)');
}

// ---------------------------------------------------------------- el lector de Drive
// La única pieza que conoce Drive. Si Drive no estuviera disponible, se sustituye esta función por otra
// que devuelva lo mismo: { estado, ficheros: { 'ruta/relativa': { texto, modificado, bytes, id } }, duplicados, leido }.
//
// Caché POR FICHERO (F8 del rediseño, 15/11/2026). Antes se descargaba cada fichero en cada visita; la lectura entera (1,79 millones
// de caracteres en JSON, medido el 15/11/2026) no cabe en la caché, que guarda 100 KB por clave. Cada fichero va en su clave, hecha con su id y su fecha de
// modificación: se recorre Drive igual (qué hay y cuándo cambió), pero solo se descarga lo que cambió. Un fichero editado tiene otra
// fecha, otra clave, y se vuelve a leer: el site sigue al día en cada visita, sin «?fresco=1». Si la caché falla, se lee Drive.
var MINUTOS_CACHE = 360;   // el máximo de CacheService: 6 horas
var TOPE_VALOR = 90000;    // bytes por clave: el tope es 100 KB, y una tilde ocupa dos
var LOTE_CACHE = 50;       // claves por llamada a getAll y putAll
function leerFuente_(renovar) {
  if (!CARPETA_ID) return { estado: 'sin-carpeta' };
  try {
    var ficheros = {}, duplicados = [], pendientes = {}, recorrido = null;
    // El listado, con el servicio avanzado de Drive si está activo (v2.20.1): unas pocas llamadas para todo el árbol. Si no está,
    // o el listado no es completo, el recorrido de siempre con DriveApp, que pide cada dato de cada fichero por separado
    try { recorrido = listarConApi_(CARPETA_ID, ficheros, duplicados, pendientes); } catch (e) { recorrido = null; }
    if (recorrido === null) {
      ficheros = {}; duplicados = []; pendientes = {};
      recorrer_(DriveApp.getFolderById(CARPETA_ID), '', ficheros, duplicados, pendientes);
      recorrido = 'DriveApp, fichero a fichero (sin el servicio avanzado de Drive)';
    }
    var cuenta = leerTextos_(pendientes, ficheros, renovar);
    return { estado: 'ok', ficheros: ficheros, duplicados: duplicados, leido: Utilities.formatDate(new Date(), 'America/Monterrey', 'dd/MM/yyyy HH:mm'),
      deDrive: cuenta.drive, deCache: cuenta.cache, recorrido: recorrido };
  } catch (e) {
    return { estado: 'error', mensaje: String(e && e.message ? e.message : e) };
  }
}

// Anota un fichero del listado (lo usan los dos recorridos). Con dos en la misma ruta, se queda el más reciente
function anotar_(ficheros, duplicados, pendientes, ruta, id, fecha, bytes, fichero) {
  if (!/\.(md|json)$/i.test(ruta)) return;
  if (ficheros[ruta]) {
    if (duplicados.indexOf(ruta) < 0) duplicados.push(ruta);
    if (ficheros[ruta].fecha >= fecha.getTime()) return;
  }
  ficheros[ruta] = {
    texto: '',
    fecha: fecha.getTime(),
    modificado: Utilities.formatDate(fecha, 'America/Monterrey', 'dd/MM/yyyy HH:mm'),
    bytes: bytes,
    id: id
  };
  pendientes[ruta] = { fichero: fichero, id: id, clave: 'f-' + id + '-' + fecha.getTime() };   // el texto, de la caché o de Drive (leerTextos_)
}

// El árbol con la API de Drive (servicio avanzado, v3), por niveles: cada llamada lista los hijos de hasta 25 carpetas a la vez,
// con su id, nombre, fecha y tamaño. Devuelve la descripción del recorrido, o null si hay que usar DriveApp
var CARPETA_MIME = 'application/vnd.google-apps.folder';
function listarConApi_(raiz, ficheros, duplicados, pendientes) {
  if (typeof Drive === 'undefined' || !Drive.Files || !Drive.Files.list) return null;
  // Un id que no existe da un listado VACÍO en la API, sin error: se comprueba la carpeta antes, para que el site enseñe el error
  // de Google y no salga vacío (si lanza, leerFuente_ pasa a DriveApp, que lanza el mismo error)
  DriveApp.getFolderById(raiz);
  var nivel = [{ id: raiz, prefijo: '' }], llamadas = 0;
  while (nivel.length) {
    var siguiente = [];
    for (var i = 0; i < nivel.length; i += 25) {
      var grupo = nivel.slice(i, i + 25), prefijos = {};
      grupo.forEach(function (c) { prefijos[c.id] = c.prefijo; });
      var q = '(' + grupo.map(function (c) { return "'" + c.id + "' in parents"; }).join(' or ') + ') and trashed = false', token = null;
      do {
        var r = Drive.Files.list({ q: q, pageSize: 1000, pageToken: token || undefined, corpora: 'allDrives', supportsAllDrives: true, includeItemsFromAllDrives: true,
          fields: 'nextPageToken, incompleteSearch, files(id, name, mimeType, modifiedTime, size, parents)' });
        llamadas++;
        if (r.incompleteSearch) return null;   // Drive avisa de que el listado puede faltar: mejor el recorrido lento que un site incompleto
        (r.files || []).forEach(function (f) {
          var padre = (f.parents || []).filter(function (p) { return prefijos.hasOwnProperty(p); })[0];
          if (padre === undefined) return;
          if (f.mimeType === CARPETA_MIME) siguiente.push({ id: f.id, prefijo: prefijos[padre] + f.name + '/' });
          else anotar_(ficheros, duplicados, pendientes, prefijos[padre] + f.name, f.id, new Date(f.modifiedTime), Number(f.size || 0), null);
        });
        token = r.nextPageToken;
      } while (token);
    }
    nivel = siguiente;
  }
  return 'API de Drive, ' + llamadas + (llamadas === 1 ? ' llamada' : ' llamadas');
}

function recorrer_(carpeta, prefijo, ficheros, duplicados, pendientes) {
  var it = carpeta.getFiles();
  while (it.hasNext()) {
    var f = it.next();
    if (f.isTrashed()) continue; // la referencia de Folder.getFiles() no dice si excluye la papelera
    var nombre = f.getName();
    if (!/\.(md|json)$/i.test(nombre)) continue;
    anotar_(ficheros, duplicados, pendientes, prefijo + nombre, f.getId(), f.getLastUpdated(), f.getSize(), f);
  }
  var sub = carpeta.getFolders();
  while (sub.hasNext()) {
    var c = sub.next();
    if (c.isTrashed()) continue;
    recorrer_(c, prefijo + c.getName() + '/', ficheros, duplicados, pendientes);
  }
}

// El texto de cada fichero: el de la caché si su clave (id + fecha) está, y si no, de Drive, y se guarda
function leerTextos_(pendientes, ficheros, renovar) {
  var cache = null, rutas = Object.keys(pendientes), guardado = {}, nuevos = {}, cuenta = { drive: 0, cache: 0 };
  try { cache = CacheService.getScriptCache(); } catch (e) { cache = null; }
  for (var i = 0; cache && i < rutas.length; i += LOTE_CACHE) {
    try {
      var lote = cache.getAll(rutas.slice(i, i + LOTE_CACHE).map(function (r) { return pendientes[r].clave; }));
      Object.keys(lote).forEach(function (k) { guardado[k] = lote[k]; });
    } catch (e) { /* sin caché: se lee de Drive */ }
  }
  rutas.forEach(function (r) {
    var p = pendientes[r], t = guardado[p.clave];
    if (typeof t === 'string') { ficheros[r].texto = t; cuenta.cache++; if (renovar) nuevos[p.clave] = t; return; }   // la precarga lo vuelve a guardar: 6 horas más
    t = (p.fichero || DriveApp.getFileById(p.id)).getBlob().getDataAsString('UTF-8');
    ficheros[r].texto = t; cuenta.drive++;
    if (bytesDe_(t) <= TOPE_VALOR) nuevos[p.clave] = t;
  });
  var claves = Object.keys(nuevos);
  for (var j = 0; cache && j < claves.length; j += LOTE_CACHE) {
    var parte = {};
    claves.slice(j, j + LOTE_CACHE).forEach(function (k) { parte[k] = nuevos[k]; });
    try { cache.putAll(parte, MINUTOS_CACHE * 60); } catch (e) { /* la próxima visita lo vuelve a intentar */ }
  }
  return cuenta;
}
function bytesDe_(t) { return encodeURIComponent(t).replace(/%[0-9A-F]{2}/g, 'x').length; }
