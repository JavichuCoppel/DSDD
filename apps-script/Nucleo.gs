// ============================================================
// Nucleo.gs — el núcleo del site de consulta del DSDD (03/11/2026)
//
// Se pega TAL CUAL en Apps Script, y el validador local (herramientas/validar.mjs) ejecuta este mismo
// fichero en Node: una sola copia de la lógica. No depende de nada de Google: recibe los ficheros ya
// leídos ({ ruta: { texto, modificado, bytes } }) y devuelve el modelo, la validación y el HTML.
//
//   Nucleo.cargar(ficheros)            → modelo (tokens resueltos, componentes, avisos)
//   Nucleo.pagina(lectura, plantilla)  → la página completa
//
// Qué lee (las rutas son relativas a la carpeta «fuente»):
//   tokens/primitivos.tokens.json · tokens/semanticos.tokens.json · tokens/componentes/<id>.tokens.json
//   tokens/dsdd.resolver.json (orden de lectura y tema, para otras herramientas)
//   componentes/_norma-contrato.md · componentes/<id>/<id>.contrato.json · componentes/<id>/<id>.guia.md
//   componentes/<id>/<id>.{web,android,ios}.md
//
// Tokens: formato DTCG 2025.10 (designtokens.org/TR/2025.10). Contrato: JSON, con la norma de fuente/schemas/contrato.schema.json
// (desde el 11/11/2026; antes, cabecera YAML de <id>.contrato.md, que aún se lee con un aviso). Guía: Markdown sin cabecera.
// Implementaciones de plataforma y páginas: Markdown con cabecera YAML SENCILLA (ver yaml() más abajo).
// Todo texto que viene de los ficheros se ESCAPA: varias personas los editan y son entrada no confiable.
// ============================================================

var Nucleo = (function () {
  'use strict';

  // ---------------------------------------------------------------- utilidades
  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function esObjeto(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); }
  var PLATAFORMAS = ['web', 'android', 'ios'];
  var NOMBRE_PLATAFORMA = { web: 'Web', android: 'Android', ios: 'iOS' };
  var UNIDAD_PLATAFORMA = { web: 'px', android: 'dp', ios: 'pt' };
  // «not-applicable» (norma 1.1.0, 15/11/2026): el componente no existirá en esa plataforma, con su motivo en notApplicable y sin
  // documento de plataforma. Una tecnología no puede «no aplicar»: si no aplica, no hay fichero
  var ESTADOS = ['planned', 'beta', 'stable', 'deprecated', 'not-applicable'];
  var ESTADOS_TECNOLOGIA = ['planned', 'beta', 'stable', 'deprecated'];
  // Las tecnologías de cada plataforma, solo para redirigir las direcciones de antes de una plataforma que no aplica
  var TECNOLOGIAS_DE = { web: ['chakra-ui'], android: ['xml', 'jetpack-compose'], ios: ['uikit', 'swiftui'] };
  var NOMBRE_ESTADO = { planned: 'Planificado', beta: 'Beta', stable: 'Estable', deprecated: 'Obsoleto', 'not-applicable': 'No aplica' };

  // ---------------------------------------------------------------- YAML sencillo
  // Subconjunto de YAML para las cabeceras de los contratos. Admite: mapas «clave: valor», listas con
  // «- », listas en línea «[a, b]», textos con o sin comillas, números, true/false, null y comentarios
  // «#» (al empezar la línea o tras un espacio, como en YAML). Sangría con espacios, nunca tabuladores.
  // Lo que no entiende lo rechaza con el número de línea: no adivina.
  function yaml(texto) {
    var lineas = [];
    String(texto).split(/\r?\n/).forEach(function (l, i) {
      if (/^\t| \t/.test(l.replace(/[^\t ].*$/, '')) && l.trim()) throw new Error('línea ' + (i + 1) + ': sangría con tabulador');
      var limpio = quitarComentario(l);
      if (!limpio.trim()) return;
      lineas.push({ n: i + 1, sangria: limpio.match(/^ */)[0].length, texto: limpio.trim() });
    });
    var pos = 0;
    function bloque(sangria) {
      if (pos >= lineas.length) return null;
      var l = lineas[pos];
      if (l.sangria !== sangria) throw new Error('línea ' + l.n + ': sangría inesperada');
      return (l.texto === '-' || l.texto.indexOf('- ') === 0) ? lista(sangria) : mapa(sangria);
    }
    function lista(sangria) {
      var res = [];
      while (pos < lineas.length && lineas[pos].sangria === sangria && (lineas[pos].texto === '-' || lineas[pos].texto.indexOf('- ') === 0)) {
        var l = lineas[pos];
        var resto = l.texto === '-' ? '' : l.texto.slice(2).trim();
        if (!resto) { pos++; res.push(pos < lineas.length && lineas[pos].sangria > sangria ? bloque(lineas[pos].sangria) : null); continue; }
        if (claveValor(resto)) {
          lineas[pos] = { n: l.n, sangria: sangria + 2, texto: resto }; // la primera clave del elemento
          res.push(mapa(sangria + 2));
        } else { pos++; res.push(escalar(resto, l.n)); }
      }
      if (pos < lineas.length && lineas[pos].sangria > sangria) throw new Error('línea ' + lineas[pos].n + ': sangría inesperada en la lista');
      return res;
    }
    function mapa(sangria) {
      var res = {};
      while (pos < lineas.length && lineas[pos].sangria === sangria) {
        var l = lineas[pos];
        if (l.texto.indexOf('- ') === 0 || l.texto === '-') throw new Error('línea ' + l.n + ': elemento de lista donde se esperaba «clave: valor»');
        var kv = claveValor(l.texto);
        if (!kv) throw new Error('línea ' + l.n + ': se esperaba «clave: valor» y hay «' + l.texto + '»');
        if (Object.prototype.hasOwnProperty.call(res, kv.clave)) throw new Error('línea ' + l.n + ': la clave «' + kv.clave + '» está repetida');
        pos++;
        if (kv.valor === '') {
          res[kv.clave] = (pos < lineas.length && lineas[pos].sangria > sangria) ? bloque(lineas[pos].sangria) : null;
        } else res[kv.clave] = escalar(kv.valor, l.n);
      }
      if (pos < lineas.length && lineas[pos].sangria > sangria) throw new Error('línea ' + lineas[pos].n + ': sangría inesperada');
      return res;
    }
    var raiz = lineas.length ? bloque(lineas[0].sangria) : {};
    if (pos < lineas.length) throw new Error('línea ' + lineas[pos].n + ': no se esperaba nada más');
    return raiz;
  }
  function quitarComentario(l) {
    var comilla = null;
    for (var i = 0; i < l.length; i++) {
      var c = l[i];
      if (comilla) { if (c === comilla && l[i - 1] !== '\\') comilla = null; continue; }
      if ((c === '"' || c === "'") && (i === 0 || /[\s:\[,-]/.test(l[i - 1]))) { comilla = c; continue; }
      if (c === '#' && (i === 0 || /\s/.test(l[i - 1]))) return l.slice(0, i);
    }
    return l;
  }
  function claveValor(t) {
    var m = t.match(/^([A-Za-z0-9_$][A-Za-z0-9_$.\-]*)\s*:(?:\s+(.*)|\s*)$/);
    return m ? { clave: m[1], valor: (m[2] || '').trim() } : null;
  }
  function escalar(v, n) {
    if (v === '[]') return [];
    if (v === '{}') return {};
    if (v[0] === '[') {
      if (v[v.length - 1] !== ']') throw new Error('línea ' + n + ': lista en línea sin cerrar');
      return v.slice(1, -1).split(',').map(function (x) { return escalar(x.trim(), n); }).filter(function (x) { return x !== ''; });
    }
    if (v[0] === '"') { try { return JSON.parse(v); } catch (e) { throw new Error('línea ' + n + ': texto entre comillas mal cerrado'); } }
    if (v[0] === "'") {
      if (v[v.length - 1] !== "'") throw new Error('línea ' + n + ': texto entre comillas mal cerrado');
      return v.slice(1, -1).replace(/''/g, "'");
    }
    if (v === 'true') return true;
    if (v === 'false') return false;
    if (v === 'null' || v === '~') return null;
    if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v);
    return v;
  }
  function frontmatter(md) {
    var m = String(md).match(/^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/);
    if (!m) return { error: 'falta la cabecera entre «---»', cuerpo: String(md) };
    try { return { meta: yaml(m[1]), cuerpo: String(md).slice(m[0].length) }; }
    catch (e) { return { error: 'cabecera YAML: ' + e.message, cuerpo: String(md).slice(m[0].length) }; }
  }

  // ---------------------------------------------------------------- Markdown sencillo
  // Escapa TODO y solo genera el marcado que define aquí: títulos, párrafos, listas, tablas, citas,
  // bloques de código, `código`, **negrita** y enlaces http(s) o internos (#/…). Nada de HTML crudo.
  function inline(t) {
    var guardados = [];
    var s = String(t).replace(/`([^`]+)`/g, function (_, c) { guardados.push('<code>' + esc(c) + '</code>'); return '\u0000' + (guardados.length - 1) + '\u0000'; });
    s = esc(s);
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, txt, url) {
      var u = url.replace(/&amp;/g, '&');
      if (/^https?:\/\//.test(u)) return '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + txt + '</a>';
      if (/^#\//.test(u)) return '<a href="' + esc(u) + '">' + txt + '</a>';
      return txt; // rutas a ficheros: en el site no navegan
    });
    return s.replace(/\u0000(\d+)\u0000/g, function (_, i) { return guardados[Number(i)]; });
  }
  function markdown(md) {
    var lineas = String(md).replace(/<!--[\s\S]*?-->/g, '').split(/\r?\n/);
    var html = [], i = 0;
    function esTabla(j) { return /^\s*\|/.test(lineas[j] || '') && /^\s*\|?\s*:?-{2,}/.test(lineas[j + 1] || ''); }
    function celdas(l) { return l.trim().replace(/^\|/, '').replace(/\|$/, '').replace(/\\\|/g, '\u0001').split('|').map(function (c) { return c.trim().replace(/\u0001/g, '|'); }); }
    while (i < lineas.length) {
      var l = lineas[i];
      if (!l.trim()) { i++; continue; }
      if (/^```/.test(l)) {
        var codigo = []; i++;
        while (i < lineas.length && !/^```/.test(lineas[i])) codigo.push(lineas[i++]);
        i++; html.push('<pre tabindex="0"><code>' + esc(codigo.join('\n')) + '</code></pre>'); continue;
      }
      var h = l.match(/^(#{1,4})\s+(.*)$/);
      if (h) { var n = Math.min(h[1].length + 1, 5); html.push('<h' + n + '>' + inline(h[2]) + '</h' + n + '>'); i++; continue; }
      if (esTabla(i)) {
        var cab = celdas(lineas[i]); i += 2;
        var filas = [];
        while (i < lineas.length && /^\s*\|/.test(lineas[i])) filas.push(celdas(lineas[i++]));
        html.push('<div class="tabla"><table><thead><tr>' + cab.map(function (c) { return String(c).trim() ? '<th>' + inline(c) + '</th>' : '<td></td>'; }).join('') +
          '</tr></thead><tbody>' + filas.map(function (f) { return '<tr>' + f.map(function (c) { return '<td>' + inline(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>');
        continue;
      }
      if (/^>\s?/.test(l)) {
        var cita = [];
        while (i < lineas.length && /^>\s?/.test(lineas[i])) cita.push(lineas[i++].replace(/^>\s?/, ''));
        html.push('<blockquote>' + markdown(cita.join('\n')) + '</blockquote>'); continue;
      }
      if (/^\s*([-*]|\d+\.)\s+/.test(l)) {
        var items = [];
        while (i < lineas.length && (/^\s*([-*]|\d+\.)\s+/.test(lineas[i]) || (/^\s{2,}\S/.test(lineas[i]) && items.length))) {
          var m = lineas[i].match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);
          if (m) items.push({ nivel: Math.floor(m[1].length / 2), ord: /\d/.test(m[2]), texto: m[3] });
          else items[items.length - 1].texto += ' ' + lineas[i].trim();
          i++;
        }
        html.push(listaHtml(items, 0, { i: 0 })); continue;
      }
      var parrafo = [];
      while (i < lineas.length && lineas[i].trim() && !/^(#{1,4}\s|```|>|\s*([-*]|\d+\.)\s+)/.test(lineas[i]) && !esTabla(i)) parrafo.push(lineas[i++].trim());
      html.push('<p>' + inline(parrafo.join(' ')) + '</p>');
    }
    return html.join('\n');
  }
  function listaHtml(items, nivel, c) {
    var etiqueta = items[c.i] && items[c.i].ord ? 'ol' : 'ul', out = '<' + etiqueta + '>';
    while (c.i < items.length && items[c.i].nivel >= nivel) {
      if (items[c.i].nivel > nivel) { out = out.replace(/<\/li>$/, '') + listaHtml(items, items[c.i].nivel, c) + '</li>'; continue; }
      out += '<li>' + inline(items[c.i].texto) + '</li>'; c.i++;
    }
    return out + '</' + etiqueta + '>';
  }

  // ---------------------------------------------------------------- tokens DTCG 2025.10
  var TIPOS = ['color', 'dimension', 'fontFamily', 'fontWeight', 'duration', 'cubicBezier', 'number', 'strokeStyle', 'border', 'transition', 'shadow', 'gradient', 'typography'];
  var PROPS_TOKEN = ['$value', '$type', '$description', '$extensions', '$deprecated'];
  var PROPS_GRUPO = ['$type', '$description', '$extensions', '$deprecated', '$extends'];
  var PESOS = { thin: 100, hairline: 100, 'extra-light': 200, 'ultra-light': 200, light: 300, normal: 400, regular: 400, book: 400, medium: 500, 'semi-bold': 600, 'demi-bold': 600, bold: 700, 'extra-bold': 800, 'ultra-bold': 800, black: 900, heavy: 900, 'extra-black': 950, 'ultra-black': 950 };
  function esReferencia(v) { return typeof v === 'string' && /^\{[^{}]+\}$/.test(v); }
  function nivelDe(ruta) {
    if (/^tokens\/primitivos\.tokens\.json$/.test(ruta)) return 'primitivo';
    if (/^tokens\/semanticos\.tokens\.json$/.test(ruta)) return 'semantico';
    if (/^tokens\/componentes\/[^/]+\.tokens\.json$/.test(ruta)) return 'componente';
    if (/^tokens\/temas\/[a-z0-9-]+\.tokens\.json$/.test(ruta)) return 'tema';
    return null;
  }
  // La descripción de un token de primitivos o de semánticos sale tal cual en la spec de tokens de Foundations, que no admite historia:
  // fechas, reglas R1-R9 ni rutas del site viejo (lo mismo que HISTORIA de PLANIFICADOR/scripts/dsdd-figma-spec-tokens.mjs; 17/11/2026)
  var HISTORIA_TOKEN = /(\b\d{2}\/\d{2}\/\d{4}\b|\bR[1-9]\b|v1\.43|lib\/tokens|GRID_BREAKPOINTS|_nomenclatura)/;
  function aplanar(arbol, archivo, nivel, tokens, grupos, avisos) {
    function recorrer(nodo, camino, tipoHeredado) {
      var tipoGrupo = nodo.$type !== undefined ? nodo.$type : tipoHeredado;
      if (nodo.$type !== undefined && TIPOS.indexOf(nodo.$type) < 0) avisos.push(aviso('error', 'E-TIPO', archivo, camino.join('.') || '(raíz)', 'Tipo «' + nodo.$type + '» desconocido en DTCG 2025.10'));
      var hijos = 0;
      Object.keys(nodo).forEach(function (k) {
        var v = nodo[k];
        if (k[0] === '$' && k !== '$root') {
          if (PROPS_GRUPO.indexOf(k) < 0) avisos.push(aviso('error', 'E-PROPIEDAD', archivo, camino.join('.') || '(raíz)', 'Propiedad «' + k + '» desconocida en un grupo'));
          return;
        }
        if (k !== '$root' && /[{}.]/.test(k)) { avisos.push(aviso('error', 'E-NOMBRE', archivo, camino.concat(k).join('.'), 'Un nombre no puede contener «.», «{» ni «}» (DTCG 5.1.1)')); return; }
        if (!esObjeto(v)) { avisos.push(aviso('error', 'E-FORMA', archivo, camino.concat(k).join('.'), 'Se esperaba un grupo o un token (un objeto)')); return; }
        hijos++;
        var ruta = camino.concat(k);
        if (Object.prototype.hasOwnProperty.call(v, '$value')) {
          var clave = ruta.join('.');
          Object.keys(v).forEach(function (p) {
            if (p[0] !== '$') avisos.push(aviso('error', 'E-FORMA', archivo, clave, 'Un token no puede tener hijos («' + p + '»)'));
            else if (PROPS_TOKEN.indexOf(p) < 0) avisos.push(aviso('error', 'E-PROPIEDAD', archivo, clave, 'Propiedad «' + p + '» desconocida en un token'));
          });
          if (tokens[clave]) { avisos.push(aviso('error', 'E-DUPLICADO', archivo, clave, 'El token ya está definido en ' + tokens[clave].archivo)); return; }
          if (v.$type !== undefined && TIPOS.indexOf(v.$type) < 0) avisos.push(aviso('error', 'E-TIPO', archivo, clave, 'Tipo «' + v.$type + '» desconocido en DTCG 2025.10'));
          if (v.$description !== undefined && typeof v.$description !== 'string') avisos.push(aviso('error', 'E-FORMA', archivo, clave, '$description debe ser un texto'));
          // Las descripciones viajan a las variables de Figma (dsdd-figma-tokens.py), cuya plantilla rompen | ` \ ${ y los saltos de línea. Se
          // veía solo al generar las variables, después de publicar (carousel.screen-margin, v6.33.0, 30/11/2026)
          if (typeof v.$description === 'string' && /[|`\n\\]|\$\{/.test(v.$description)) avisos.push(aviso('error', 'E-DESC-FIGMA', archivo, clave, '$description con un carácter que rompe las variables de Figma (|, `, \\, ${ o un salto de línea): se reescribe sin él'));
          if (nivel === 'primitivo' || nivel === 'semantico') ['$description', '$deprecated'].forEach(function (p) {
            var h = typeof v[p] === 'string' && v[p].match(HISTORIA_TOKEN);
            if (h) avisos.push(aviso('error', 'E-HISTORIA', archivo, clave, p + ' lleva historia («' + h[1] + '»): sale en la spec de Foundations, que no la admite. La fecha va en el journal o en la descripción del fichero'));
          });
          tokens[clave] = { ruta: clave, archivo: archivo, nivel: nivel, valor: v.$value, tipoDeclarado: v.$type !== undefined ? v.$type : tipoGrupo, descripcion: v.$description || '', obsoleto: v.$deprecated, extensiones: v.$extensions };
        } else {
          grupos[ruta.join('.')] = true;
          if (recorrer(v, ruta, tipoGrupo) === 0) avisos.push(aviso('error', 'E-GRUPO-VACIO', archivo, ruta.join('.'), 'Grupo sin tokens: ¿falta «$value»?'));
        }
      });
      return hijos;
    }
    recorrer(arbol, [], undefined);
  }
  function validarValor(tipo, v) {
    if (tipo === 'color') {
      if (!esObjeto(v)) return 'El color debe ser un objeto { colorSpace, components, hex } (módulo de color DTCG)';
      if (typeof v.colorSpace !== 'string') return 'Falta colorSpace';
      if (!Array.isArray(v.components) || !v.components.every(function (c) { return c === 'none' || typeof c === 'number'; })) return 'components debe ser una lista de números';
      if (v.colorSpace === 'srgb') {
        if (v.components.length !== 3 || !v.components.every(function (c) { return c === 'none' || (c >= 0 && c <= 1); })) return 'En srgb, components son tres números entre 0 y 1';
      }
      if (v.alpha !== undefined && !(typeof v.alpha === 'number' && v.alpha >= 0 && v.alpha <= 1)) return 'alpha debe estar entre 0 y 1';
      if (v.hex !== undefined) {
        if (!/^#[0-9a-fA-F]{6}$/.test(v.hex)) return 'hex debe tener 6 dígitos (#RRGGBB)';
        if (v.colorSpace === 'srgb') {
          var dif = [0, 2, 4].map(function (k, j) { return Math.abs(parseInt(v.hex.substr(1 + k, 2), 16) - Math.round(v.components[j] * 255)); });
          if (Math.max.apply(null, dif) > 1) return 'hex ' + v.hex + ' no coincide con components [' + v.components.join(', ') + ']';
        }
      }
      return null;
    }
    if (tipo === 'dimension') {
      if (!esObjeto(v) || typeof v.value !== 'number' || (v.unit !== 'px' && v.unit !== 'rem')) return 'La dimensión debe ser { value: número, unit: "px" | "rem" } (DTCG 8.2)';
      return null;
    }
    if (tipo === 'fontWeight') {
      if (typeof v === 'number') return v >= 1 && v <= 1000 ? null : 'El peso debe estar entre 1 y 1000';
      return PESOS[v] ? null : 'Peso «' + v + '» no válido (DTCG 8.4)';
    }
    if (tipo === 'fontFamily') return (typeof v === 'string' || (Array.isArray(v) && v.length && v.every(function (x) { return typeof x === 'string'; }))) ? null : 'La familia debe ser un texto o una lista de textos';
    if (tipo === 'number') return typeof v === 'number' ? null : 'Debe ser un número';
    if (tipo === 'boolean') return typeof v === 'boolean' ? null : 'Debe ser true o false';
    if (tipo === 'duration') return (esObjeto(v) && typeof v.value === 'number' && (v.unit === 'ms' || v.unit === 's')) ? null : 'La duración debe ser { value: número, unit: "ms" | "s" } (DTCG 8.5)';
    if (tipo === 'strokeStyle') return (typeof v === 'string' || esObjeto(v)) ? null : 'strokeStyle debe ser un texto o un objeto (DTCG 9.2)';
    if (tipo === 'cubicBezier') {
      if (!(Array.isArray(v) && v.length === 4 && v.every(function (x) { return typeof x === 'number'; }))) return 'cubicBezier debe ser una lista de cuatro números (DTCG 8.6)';
      // Solo las x (posiciones 0 y 2) están acotadas: las y pueden salir de 0 a 1, y así se hace un rebote
      return (v[0] >= 0 && v[0] <= 1 && v[2] >= 0 && v[2] <= 1) ? null : 'Las x de cubicBezier (primer y tercer número) deben estar entre 0 y 1 (DTCG 8.6)';
    }
    return null; // gradient: sin comprobación por ahora
  }
  // Tipos compuestos (DTCG 9): qué subvalores lleva cada uno y de qué tipo es cada subvalor. Cada subvalor puede ser
  // un valor o una referencia a un token de ese tipo.
  var SUBTIPOS = {
    typography: { fontFamily: 'fontFamily', fontSize: 'dimension', fontWeight: 'fontWeight', letterSpacing: 'dimension', lineHeight: 'number' },
    shadow: { color: 'color', offsetX: 'dimension', offsetY: 'dimension', blur: 'dimension', spread: 'dimension' },
    border: { color: 'color', width: 'dimension', style: 'strokeStyle' },
    transition: { duration: 'duration', delay: 'duration', timingFunction: 'cubicBezier' }
  };
  var OPCIONALES = { shadow: { inset: 'boolean' } };
  function resolverTokens(tokens, grupos, avisos) {
    function resolver(clave, pila) {
      var t = tokens[clave];
      if (t.resuelto) return t;
      if (pila.indexOf(clave) >= 0) { t.error = 'ciclo'; avisos.push(aviso('error', 'E-CICLO', t.archivo, clave, 'Referencia circular: ' + pila.concat(clave).join(' → '))); return t; }
      if (esReferencia(t.valor)) {
        var destino = t.valor.slice(1, -1);
        if (!tokens[destino]) {
          t.error = 'rota';
          avisos.push(aviso('error', grupos[destino] ? 'E-REF-GRUPO' : 'E-REF-ROTA', t.archivo, clave, grupos[destino]
            ? 'Referencia a un grupo («' + t.valor + '»): solo se puede referenciar un token; para el grupo, use $root (DTCG 6.2)'
            : 'Referencia rota: no existe el token «' + t.valor + '»'));
        } else {
          var d = resolver(destino, pila.concat(clave));
          if (!d.error) {
            if (t.tipoDeclarado && d.tipo && t.tipoDeclarado !== d.tipo) avisos.push(aviso('error', 'E-REF-TIPO', t.archivo, clave, 'Es de tipo «' + t.tipoDeclarado + '» y apunta a un «' + d.tipo + '»'));
            t.tipo = t.tipoDeclarado || d.tipo; t.final = d.final; t.cadena = [destino].concat(d.cadena); t.referencia = destino;
          } else t.error = 'heredado';
        }
      } else {
        t.tipo = t.tipoDeclarado; t.final = t.valor; t.cadena = [];
        if (!t.tipo) { t.error = 'sin-tipo'; avisos.push(aviso('error', 'E-TIPO', t.archivo, clave, 'No se puede saber el tipo: declare $type en el token o en su grupo (DTCG 5.2.2)')); }
        else if (SUBTIPOS[t.tipo]) compuesto(t, clave, pila);
        else { var e = validarValor(t.tipo, t.valor); if (e) { t.error = 'valor'; avisos.push(aviso('error', 'E-VALOR', t.archivo, clave, e)); } }
      }
      t.resuelto = true;
      return t;
    }
    // Un compuesto se resuelve subvalor a subvalor: t.final queda con los valores finales, t.subrefs con los tokens a los
    // que apunta y t.literales con los subvalores escritos a mano (para la regla de niveles).
    function compuesto(t, clave, pila) {
      var forma = SUBTIPOS[t.tipo], extra = OPCIONALES[t.tipo] || {};
      var lista = (t.tipo === 'shadow' && Array.isArray(t.valor)) ? t.valor : [t.valor];
      var finales = [];
      t.subrefs = []; t.literales = [];
      function mal(msg, codigo) { if (!t.error) t.error = 'valor'; avisos.push(aviso('error', codigo || 'E-VALOR', t.archivo, clave, msg)); }
      if (!lista.length) mal('Una sombra en lista necesita al menos una capa');
      lista.forEach(function (capa, j) {
        var donde = lista.length > 1 ? ' (capa ' + (j + 1) + ')' : '';
        if (!esObjeto(capa)) { mal('Un «' + t.tipo + '» es un objeto con ' + Object.keys(forma).join(', ') + donde + ' (DTCG 9)'); return; }
        var fin = {};
        Object.keys(capa).forEach(function (k) { if (!forma[k] && !extra[k]) mal('Subvalor «' + k + '» desconocido en un «' + t.tipo + '»' + donde); });
        Object.keys(forma).concat(Object.keys(extra)).forEach(function (k) {
          var v = capa[k], sub = forma[k] || extra[k];
          if (v === undefined) { if (forma[k]) mal('Falta el subvalor «' + k + '»' + donde); return; }
          if (esReferencia(v)) {
            var destino = v.slice(1, -1);
            if (!tokens[destino]) { mal((grupos[destino] ? 'Referencia a un grupo' : 'Referencia rota') + ' en «' + k + '»: ' + v + donde, grupos[destino] ? 'E-REF-GRUPO' : 'E-REF-ROTA'); return; }
            var d = resolver(destino, pila.concat(clave));
            if (d.error) { t.error = t.error || 'heredado'; return; }
            if (d.tipo !== sub) { mal('«' + k + '» debe ser un «' + sub + '» y apunta a un «' + d.tipo + '»' + donde, 'E-REF-TIPO'); return; }
            fin[k] = d.final; t.subrefs.push(destino);
          } else {
            var e = validarValor(sub, v);
            if (e) { mal('«' + k + '»' + donde + ': ' + e); return; }
            fin[k] = v; if (t.literales.indexOf(k) < 0) t.literales.push(k);
          }
        });
        finales.push(fin);
      });
      t.final = (t.tipo === 'shadow' && Array.isArray(t.valor)) ? finales : finales[0];
    }
    Object.keys(tokens).forEach(function (k) { resolver(k, []); });
    // Reglas de niveles del DSDD: componente → semántico → primitivo
    Object.keys(tokens).forEach(function (k) {
      var t = tokens[k], ref = t.referencia ? tokens[t.referencia] : null;
      if (t.error) return;
      if (t.nivel === 'primitivo' && ref) avisos.push(aviso('aviso', 'W-PRIM-REF', t.archivo, k, 'Un primitivo debería ser un valor, no una referencia'));
      var subs = (t.subrefs || []).map(function (r) { return tokens[r]; });
      if (t.nivel === 'semantico') {
        if (ref && ref.nivel === 'componente') avisos.push(aviso('error', 'E-NIVEL', t.archivo, k, 'Un semántico no puede apuntar a un token de componente'));
        else if (subs.some(function (r) { return r.nivel === 'componente'; })) avisos.push(aviso('error', 'E-NIVEL', t.archivo, k, 'Un semántico no puede apuntar a un token de componente'));
        else if (!ref && !subs.length) avisos.push(aviso('aviso', 'W-SEM-VALOR', t.archivo, k, 'Semántico con valor suelto: no hay un primitivo para él'));
        else if (!ref && t.literales.length) avisos.push(aviso('aviso', 'W-SEM-PARCIAL', t.archivo, k, 'Compuesto con subvalores escritos a mano (' + t.literales.join(', ') + '): no salen de un primitivo'));
      }
      if (t.nivel === 'componente') {
        if (!ref) avisos.push(aviso('aviso', 'W-COMP-VALOR', t.archivo, k, 'Valor suelto en un token de componente: no existe en las escalas'));
        else if (ref.nivel === 'primitivo') avisos.push(aviso('aviso', 'W-COMP-PRIM', t.archivo, k, 'Apunta a un primitivo («' + t.referencia + '»): según la regla de tres niveles, debería apuntar a un semántico'));
      }
    });
  }

  // ---------------------------------------------------------------- contratos
  // Las listas de propiedades del contrato. En el contrato, accessibility es { role, keyboard, properties }: su lista es properties
  var PARTES = ['data', 'config', 'state', 'accessibility', 'events'];
  function listaDe(m, parte) { var v = m ? m[parte] : undefined; return parte === 'accessibility' && esObjeto(v) ? v.properties : v; }
  // Vista previa del site, una entrada por componente (11/11/2026). Las dos son JSON en una línea: probar-site.mjs las lee de aquí.
  // COMPLETA: lo que lleva encendido la versión completa, la de la cabecera de Uso (regla 25 de /dsdd: todo lo que no compite;
  // loading se queda fuera). INTERACCIONES: cada parte que responde al cursor y al pulsar, con la propiedad CSS y la raíz
  // de su token, a la que se añade .hover o .active ({g}, el grupo de la variante); «salvo», los estados en que no responde.
  // Un componente sin las dos da W-VISTA, y probar-site.mjs exige que todo token .hover o .active del componente esté aquí.
  // «en»: la parte donde se escucha el cursor, si no es la que cambia (en el Checkbox, toda la fila mueve la casilla y el halo).
  // Un RadioGroup no responde él mismo (13/11/2026): responden sus opciones, y las pinta pintarGrupoRadio con las del Radio.
  // GRUPOS_VISTA (13/11/2026): para un componente sin config.variant, las situaciones que pinta la vista previa y su grupo de tokens.
  // Hacen de variante en los ejemplos, los controles y la cabecera de Uso; no son del contrato.
  var COMPLETA = {"alert": {"icon": true, "title": true, "link": true, "close": true}, "button": {"startIcon": true, "endIcon": true}, "checkbox": {"helper": true}, "checkbox-group": {"helper": true}, "radio": {"helper": true}, "radio-group": {"helper": true}, "text": {"link": true}, "heading": {}, "display": {}, "text-field": {"required": true, "icon": true, "clearable": true, "helper": true, "counter": true}, "text-area": {"required": true, "helper": true, "counter": true}, "select": {"required": true, "helper": true}, "select-option": {}, "number-field": {"helper": true}, "divider": {}, "switch": {"helper": true}, "pin-field": {"helper": true}, "accordion": {}, "accordion-item": {}, "spinner": {}, "tooltip": {}, "toast": {"icon": true, "title": true, "action": true, "close": true}, "tag": {"icon": true, "count": true}, "badge": {"icon": true}, "progress-bar": {"showValue": true}, "skeleton": {}, "link": {"startIcon": true, "endIcon": true}, "breadcrumb": {}, "icon-button": {}, "modal": {"icon": true, "title": true, "close": true}, "stepper": {"description": true, "progress": true}, "stepper-step": {}, "image": {}, "avatar": {"status": true}, "card": {"header": true, "actions": true}, "coachmark": {"align-start": true, "description": true}, "search-field": {"label": true, "submit": true}, "selection-card": {"icon": true, "description": true, "helper": true}, "selection-card-option": {"icon": true, "description": true}, "date-picker": {"required": true, "helper": true}, "counter-badge": {}, "price": {"discount": true}, "list-item": {"icon": true, "overline": true, "description": true, "trailingText": true, "checked": true, "divider": true}, "bottom-sheet": {"title": true, "close": true, "actions": true}, "bottom-nav": {"count": true}, "bottom-nav-item": {}, "pagination": {}, "pagination-item": {}, "table": {"description": true, "selection": true, "link": true, "actions": true, "pagination": true}, "table-header-cell": {}, "table-row": {}, "description-list": {"title": true, "link": true, "action": true, "divider": true}, "description-list-item": {}, "empty-state": {"icon": true, "description": true, "actions": true}, "tabs": {"count": true}, "tab": {}, "slider": {"showValue": true, "showMarks": true, "showLimits": true}, "variant-selector": {"price": true, "soldOut": true, "helper": true}, "variant-selector-option": {"price": true, "sale": true}, "drawer": {"title": true, "close": true, "actions": true}, "top-bar": {"search": true, "location": true}, "carousel": {"title": true, "seeAll": true, "arrows": true, "autoplay": true}, "countdown": {"pausable": true}, "announcement-bar": {"link": true}, "stories": {"pin": true, "countdown": true, "title": true}, "story-item": {"pin": true, "countdown": true, "title": true}, "floating-action-button": {}, "segmented-button": {"leading": true}, "segmented-button-item": {}};
  var INTERACCIONES = {"alert": [{"parte": "close", "css": {"background": "icon-button.tertiary-neutral.bg"}}, {"parte": "link", "css": {"color": "link.text"}}], "button": [{"parte": "container", "css": {"background": "{g}.bg", "color": "{g}.text", "borderColor": "{g}.border"}, "salvo": ["disabled", "loading"]}], "checkbox": [{"parte": "box", "en": "container", "css": {"background": "{g}.bg", "borderColor": "{g}.border"}, "salvo": ["disabled"]}, {"parte": "checkmark", "en": "container", "css": {"color": "{g}.icon"}, "salvo": ["disabled"]}, {"parte": "indeterminate-mark", "en": "container", "css": {"color": "{g}.icon"}, "salvo": ["disabled"]}, {"parte": "state-layer", "en": "container", "css": {"background": "checkbox.halo.bg"}, "salvo": ["disabled"]}], "radio": [{"parte": "control", "en": "container", "css": {"background": "{g}.bg", "borderColor": "{g}.border"}, "salvo": ["disabled"]}, {"parte": "dot", "en": "container", "css": {"background": "{g}.dot"}, "salvo": ["disabled"]}, {"parte": "state-layer", "en": "container", "css": {"background": "radio.halo.bg"}, "salvo": ["disabled"]}], "checkbox-group": [], "radio-group": [], "text": [{"parte": "link", "css": {"color": "text.link"}}], "heading": [], "display": [], "text-field": [{"parte": "box", "css": {"background": "{g}.bg", "borderColor": "{g}.border"}, "salvo": ["disabled", "focus", "invalid", "read-only"]}, {"parte": "clear-button", "css": {"background": "text-field.action.halo", "color": "text-field.action.icon"}, "salvo": ["disabled"]}, {"parte": "password-toggle", "css": {"background": "text-field.action.halo", "color": "text-field.action.icon"}, "salvo": ["disabled"]}], "text-area": [{"parte": "box", "css": {"background": "{g}.bg", "borderColor": "{g}.border"}, "salvo": ["disabled", "focus", "invalid", "read-only"]}], "select": [{"parte": "box", "css": {"background": "{g}.bg", "borderColor": "{g}.border"}, "salvo": ["disabled", "focus", "invalid", "read-only", "open"]}], "select-option": [{"parte": "container", "css": {"background": "{g}.bg", "color": "{g}.text"}, "salvo": ["disabled"]}], "number-field": [{"parte": "box", "css": {"background": "{g}.bg", "borderColor": "{g}.border"}, "salvo": ["disabled", "focus", "warning", "invalid", "read-only"]}, {"parte": "decrement-button", "css": {"background": "number-field.action.halo", "color": "number-field.action.icon"}, "salvo": ["disabled", "read-only", "min"]}, {"parte": "increment-button", "css": {"background": "number-field.action.halo", "color": "number-field.action.icon"}, "salvo": ["disabled", "read-only", "max"]}], "divider": [], "switch": [{"parte": "track", "en": "container", "css": {"background": "{g}.bg", "borderColor": "{g}.border"}, "salvo": ["disabled"]}, {"parte": "thumb", "en": "container", "css": {"background": "{g}.thumb"}, "salvo": ["disabled"]}], "pin-field": [{"parte": "cell", "en": "cells", "todas": true, "css": {"background": "{g}.bg", "borderColor": "{g}.border"}, "salvo": ["disabled", "focus", "invalid", "read-only"]}], "accordion": [], "accordion-item": [{"parte": "header", "css": {"background": "{g}.bg", "color": "{g}.text", "borderColor": "{g}.border"}, "salvo": ["disabled"]}, {"parte": "expand-icon", "en": "header", "css": {"color": "{g}.icon"}, "salvo": ["disabled"]}], "spinner": [], "tooltip": [], "toast": [{"parte": "action", "css": {"background": "button.secondary-inverse.bg", "color": "button.secondary-inverse.text", "borderColor": "button.secondary-inverse.border"}}, {"parte": "close", "css": {"background": "icon-button.tertiary-inverse.bg", "color": "icon-button.tertiary-inverse.icon"}}], "tag": [{"parte": "container", "css": {"background": "{g}.bg", "color": "{g}.text", "borderColor": "{g}.border"}, "salvo": ["disabled"]}], "badge": [], "progress-bar": [], "skeleton": [], "link": [{"parte": "container", "css": {"color": "{g}.text"}, "salvo": ["disabled"]}], "breadcrumb": [], "icon-button": [{"parte": "container", "css": {"background": "{g}.bg", "color": "{g}.icon", "borderColor": "{g}.border"}, "salvo": ["disabled", "loading", "selected"]}, {"parte": "container", "css": {"background": "{g}.selected.bg", "color": "{g}.selected.icon"}, "salvo": ["disabled", "loading"], "si": "selected"}], "modal": [{"parte": "close", "css": {"background": "icon-button.tertiary-neutral.bg"}}], "stepper": [], "stepper-step": [], "image": [], "avatar": [], "card": [{"parte": "container", "css": {"background": "{g}.bg", "borderColor": "{g}.border"}, "salvo": ["disabled"]}], "coachmark": [{"parte": "close", "css": {"background": "icon-button.tertiary-neutral.bg"}}, {"parte": "previous", "css": {"background": "button.secondary-neutral.bg", "color": "button.secondary-neutral.text", "borderColor": "button.secondary-neutral.border"}}, {"parte": "next", "css": {"background": "button.primary.bg", "color": "button.primary.text"}}], "search-field": [{"parte": "box", "css": {"background": "{g}.bg", "borderColor": "{g}.border"}, "salvo": ["disabled", "focus"]}, {"parte": "clear-button", "css": {"background": "search-field.action.halo", "color": "search-field.action.icon"}, "salvo": ["disabled"]}, {"parte": "submit-button", "css": {"background": "button.primary.bg", "color": "button.primary.text", "borderColor": "button.primary.border"}, "salvo": ["disabled"]}, {"parte": "cancel-button", "css": {"color": "search-field.cancel.text"}, "salvo": ["disabled"]}], "selection-card": [], "selection-card-option": [{"parte": "container", "css": {"background": "{g}.bg", "borderColor": "{g}.border"}, "salvo": ["disabled"]}, {"parte": "title", "en": "container", "css": {"color": "{g}.text"}, "salvo": ["disabled"]}, {"parte": "icon", "en": "container", "css": {"color": "{g}.text"}, "salvo": ["disabled"]}, {"parte": "indicator", "en": "container", "css": {"borderColor": "{g}.indicator"}, "salvo": ["disabled"]}, {"parte": "dot", "en": "container", "css": {"background": "{g}.dot"}, "salvo": ["disabled"]}], "date-picker": [{"parte": "box", "css": {"background": "{g}.bg", "borderColor": "{g}.border"}, "salvo": ["disabled", "focus", "invalid", "read-only", "open"]}, {"parte": "calendar-button", "css": {"background": "date-picker.action.halo", "color": "date-picker.action.icon"}, "salvo": ["disabled"]}, {"parte": "previous", "css": {"background": "date-picker.nav.halo", "color": "date-picker.nav.icon"}, "salvo": ["disabled"]}, {"parte": "next", "css": {"background": "date-picker.nav.halo", "color": "date-picker.nav.icon"}, "salvo": ["disabled"]}, {"parte": "day", "cada": true, "css": {"background": "date-picker.day.bg", "color": "date-picker.day.text"}, "salvo": ["disabled"]}, {"parte": "today", "css": {"background": "date-picker.day.bg", "color": "date-picker.day.text"}, "salvo": ["disabled"]}, {"parte": "selected-day", "css": {"background": "date-picker.selected.bg", "color": "date-picker.selected.text"}, "salvo": ["disabled"]}], "counter-badge": [], "price": [], "list-item": [{"parte": "container", "css": {"background": "{g}.bg"}, "salvo": ["disabled", "none"]}, {"parte": "title", "en": "container", "css": {"color": "{g}.text"}, "salvo": ["disabled", "none"]}, {"parte": "overline", "en": "container", "css": {"color": "{g}.secondary.text"}, "salvo": ["disabled", "none"]}, {"parte": "description", "en": "container", "css": {"color": "{g}.secondary.text"}, "salvo": ["disabled", "none"]}, {"parte": "trailing-text", "en": "container", "css": {"color": "{g}.secondary.text"}, "salvo": ["disabled", "none"]}], "bottom-sheet": [{"parte": "close", "css": {"background": "icon-button.tertiary-neutral.bg"}}], "bottom-nav": [], "bottom-nav-item": [{"parte": "indicator", "en": "container", "css": {"background": "{g}.indicator.bg", "color": "{g}.indicator.icon"}}, {"parte": "label", "en": "container", "css": {"color": "{g}.label.text"}}], "pagination": [], "pagination-item": [{"parte": "container", "css": {"background": "{g}.bg", "color": "{g}.text", "borderColor": "{g}.border"}, "salvo": ["disabled"]}], "table": [], "table-header-cell": [{"parte": "container", "css": {"background": "{g}.bg", "color": "{g}.text", "borderColor": "{g}.border"}, "salvo": ["disabled"]}, {"parte": "sort-indicator", "en": "container", "css": {"color": "{g}.icon"}, "salvo": ["disabled"]}], "table-row": [{"parte": "container", "css": {"background": "{g}.bg", "color": "{g}.text", "borderColor": "{g}.border"}, "salvo": ["striped", "selected"]}], "description-list": [{"parte": "link", "css": {"color": "link.text"}, "cada": true}, {"parte": "action", "css": {"background": "icon-button.tertiary-neutral.bg"}, "cada": true}], "description-list-item": [{"parte": "link", "css": {"color": "link.text"}, "cada": true}, {"parte": "action", "css": {"background": "icon-button.tertiary-neutral.bg"}, "cada": true}], "empty-state": [{"parte": "primary-action", "css": {"background": "button.primary.bg", "color": "button.primary.text", "borderColor": "button.primary.border"}}, {"parte": "secondary-action", "css": {"background": "button.secondary.bg", "color": "button.secondary.text", "borderColor": "button.secondary.border"}}], "tabs": [], "tab": [{"parte": "container", "css": {"background": "{g}.bg"}}, {"parte": "label", "en": "container", "css": {"color": "{g}.text"}}, {"parte": "indicator", "en": "container", "css": {"background": "{g}.indicator"}}], "slider": [{"parte": "thumb", "css": {"background": "{g}.bg"}, "salvo": ["disabled"]}, {"parte": "end-thumb", "css": {"background": "{g}.bg"}, "salvo": ["disabled"]}], "variant-selector": [], "variant-selector-option": [{"parte": "container", "css": {"background": "{g}.bg", "borderColor": "{g}.border"}, "salvo": ["disabled", "sold-out", "swatch-sold-out"]}, {"parte": "label", "en": "container", "css": {"color": "{g}.text"}, "salvo": ["disabled", "sold-out", "swatch-sold-out"]}, {"parte": "color-swatch", "en": "container", "css": {"borderColor": "{g}.ring"}, "salvo": ["disabled", "sold-out", "swatch-sold-out"]}, {"parte": "image-swatch", "en": "container", "css": {"borderColor": "{g}.ring"}, "salvo": ["disabled", "sold-out", "swatch-sold-out"]}], "drawer": [{"parte": "close", "css": {"background": "icon-button.tertiary-neutral.bg"}}], "top-bar": [{"parte": "back", "css": {"background": "icon-button.tertiary-neutral.bg"}}, {"parte": "action", "cada": true, "css": {"background": "icon-button.tertiary-neutral.bg"}}, {"parte": "location", "css": {"background": "{g}.location.bg"}}, {"parte": "leading-icon", "en": "location", "css": {"color": "{g}.location.icon"}}, {"parte": "expand-icon", "en": "location", "css": {"color": "{g}.location.icon"}}, {"parte": "label", "en": "location", "css": {"color": "{g}.location.label.text"}}, {"parte": "value", "en": "location", "css": {"color": "{g}.location.value.text"}}], "carousel": [{"parte": "see-all", "css": {"color": "link.text"}}, {"parte": "previous", "css": {"background": "icon-button.elevated.bg"}}, {"parte": "next", "css": {"background": "icon-button.elevated.bg"}}, {"parte": "pause", "css": {"background": "icon-button.tertiary-neutral.bg"}}], "countdown": [{"parte": "pause", "css": {"background": "icon-button.tertiary-neutral.bg"}}], "announcement-bar": [{"parte": "container", "css": {"background": "{g}.bg", "color": "{g}.text"}, "salvo": ["sin-enlace"]}], "stories": [], "story-item": [], "floating-action-button": [{"parte": "container", "css": {"background": "{g}.bg", "borderColor": "{g}.border"}}, {"parte": "icon", "css": {"color": "{g}.icon"}}, {"parte": "label", "css": {"color": "{g}.text"}}], "segmented-button": [], "segmented-button-item": [{"parte": "container", "css": {"background": "{g}.bg", "borderColor": "{g}.border"}, "salvo": ["disabled"]}, {"parte": "label", "en": "container", "css": {"color": "{g}.text"}, "salvo": ["disabled"]}, {"parte": "detail", "en": "container", "css": {"color": "{g}.text"}, "salvo": ["disabled"]}, {"parte": "icon", "en": "container", "css": {"color": "{g}.icon"}, "salvo": ["disabled"]}]};
  var GRUPOS_VISTA = {"checkbox": {"unchecked": "checkbox.unchecked", "checked": "checkbox.checked", "indeterminate": "checkbox.checked", "invalid": "checkbox.unchecked-invalid", "checked-invalid": "checkbox.checked-invalid"}, "radio": {"unchecked": "radio.unchecked", "checked": "radio.checked", "invalid": "radio.unchecked-invalid", "checked-invalid": "radio.checked-invalid"}, "radio-group": {"vertical": "radio.checked", "horizontal": "radio.checked", "invalid": "radio.checked-invalid"}, "checkbox-group": {"vertical": "checkbox.checked", "madre": "checkbox.checked", "horizontal": "checkbox.checked", "invalid": "checkbox.checked-invalid"}, "text": {"lg": "typography.body.lg", "md": "typography.body.md", "sm": "typography.body.sm"}, "heading": {"header-1": "typography.header.1", "header-2": "typography.header.2", "header-3": "typography.header.3", "subheader-1": "typography.subheader.1", "subheader-2": "typography.subheader.2"}, "display": {"display": "typography.display"}, "text-field": {"empty": "text-field.box", "filled": "text-field.box", "invalid": "text-field.box", "read-only": "text-field.box", "password": "text-field.box", "currency": "text-field.box"}, "text-area": {"empty": "text-area.box", "filled": "text-area.box", "invalid": "text-area.box", "read-only": "text-area.box"}, "select": {"empty": "select.box", "filled": "select.box", "open": "select.box", "invalid": "select.box", "read-only": "select.box"}, "select-option": {"unselected": "select-option", "selected": "select-option"}, "number-field": {"default": "number-field.box", "min": "number-field.box", "max": "number-field.box", "removable": "number-field.box", "warning": "number-field.box", "invalid": "number-field.box", "read-only": "number-field.box"}, "switch": {"unchecked": "switch.unchecked", "checked": "switch.checked"}, "pin-field": {"empty": "pin-field.cell", "partial": "pin-field.cell", "filled": "pin-field.cell", "masked": "pin-field.cell", "invalid": "pin-field.cell", "read-only": "pin-field.cell"}, "accordion": {"single": "accordion-item.header", "multiple": "accordion-item.header"}, "accordion-item": {"closed": "accordion-item.header", "open": "accordion-item.header"}, "spinner": {"labeled": "spinner", "unlabeled": "spinner"}, "tag": {"unselected": "tag.unselected", "selected": "tag.selected", "removable": "tag.unselected"}, "progress-bar": {"empty": "progress-bar", "partial": "progress-bar", "steps": "progress-bar", "complete": "progress-bar", "indeterminate": "progress-bar"}, "link": {"default": "link"}, "breadcrumb": {"three-levels": "breadcrumb", "two-levels": "breadcrumb", "four-levels": "breadcrumb", "narrow": "breadcrumb"}, "stepper": {"inicio": "stepper-step.current", "medio": "stepper-step.current", "final": "stepper-step.current"}, "image": {"loaded": "image.placeholder", "loading": "image.placeholder", "fallback": "image.placeholder"}, "avatar": {"image": "avatar", "initials": "avatar", "icon": "avatar"}, "tooltip": {"top": "tooltip", "bottom": "tooltip", "start": "tooltip", "end": "tooltip"}, "coachmark": {"top": "coachmark", "bottom": "coachmark", "start": "coachmark", "end": "coachmark"}, "search-field": {"empty": "search-field.box", "filled": "search-field.box"}, "selection-card": {"vertical": "selection-card-option.selected", "horizontal": "selection-card-option.selected", "invalid": "selection-card-option.unselected-invalid"}, "selection-card-option": {"unselected": "selection-card-option.unselected", "selected": "selection-card-option.selected", "invalid": "selection-card-option.unselected-invalid", "selected-invalid": "selection-card-option.selected-invalid"}, "date-picker": {"empty": "date-picker.box", "filled": "date-picker.box", "open": "date-picker.box", "invalid": "date-picker.box", "read-only": "date-picker.box"}, "list-item": {"chevron": "list-item", "none": "list-item", "checkbox": "list-item", "switch": "list-item"}, "bottom-sheet": {"default": "bottom-sheet"}, "bottom-nav": {"five-destinations": "bottom-nav-item.selected", "four-destinations": "bottom-nav-item.selected", "three-destinations": "bottom-nav-item.selected"}, "bottom-nav-item": {"unselected": "bottom-nav-item.unselected", "selected": "bottom-nav-item.selected"}, "pagination-item": {"unselected": "pagination-item.unselected", "selected": "pagination-item.selected"}, "table": {"simple": "table", "striped": "table", "loading": "table", "empty": "table", "comparison": "table", "long-text": "table", "rates": "table"}, "table-header-cell": {"none": "table-header-cell", "ascending": "table-header-cell", "descending": "table-header-cell"}, "table-row": {"default": "table-row.default", "striped": "table-row.striped", "selected": "table-row.selected"}, "description-list": {"specs": "description-list", "order": "description-list", "summary": "description-list"}, "description-list-item": {"text": "description-list-item", "price": "description-list-item", "link": "description-list-item", "icon-button": "description-list-item"}, "empty-state": {"default": "empty-state"}, "tabs": {"three-tabs": "tab.selected", "five-tabs": "tab.selected"}, "tab": {"unselected": "tab.unselected", "selected": "tab.selected"}, "variant-selector": {"text": "variant-selector-option.selected", "swatch": "variant-selector-option.swatch-selected", "invalid": "variant-selector-option.unselected-invalid"}, "variant-selector-option": {"unselected": "variant-selector-option.unselected", "selected": "variant-selector-option.selected", "invalid": "variant-selector-option.unselected-invalid", "sold-out": "variant-selector-option.unselected", "swatch": "variant-selector-option.swatch-unselected", "swatch-selected": "variant-selector-option.swatch-selected", "swatch-invalid": "variant-selector-option.swatch-unselected-invalid", "swatch-sold-out": "variant-selector-option.swatch-unselected"}, "drawer": {"side": "drawer", "bottom": "drawer"}, "carousel": {"single": "carousel", "multiple": "carousel"}, "stories": {"mobile": "stories", "desktop": "stories"}, "story-item": {"unviewed": "story-item", "viewed": "story-item"}, "floating-action-button": {"standard": "floating-action-button", "extended": "floating-action-button"}, "segmented-button": {"text": "segmented-button-item.selected", "detail": "segmented-button-item.selected", "icon": "segmented-button-item.selected", "image": "segmented-button-item.selected", "emphasized": "segmented-button-item.emphasized"}, "segmented-button-item": {"unselected": "segmented-button-item.unselected", "selected": "segmented-button-item.selected", "emphasized": "segmented-button-item.emphasized"}};
  // La API del contrato (12/11/2026), en su orden y con quién controla cada parte: la pestaña Contrato las enseña todas
  var PARTES_API = [['anatomy', 'Cómo está hecho: las partes con nombre', 'el diseño'], ['componentId', 'El identificador de cada instancia, para los tests', 'quien lo usa'],
    ['data', 'Lo que muestra o lleva: textos, iconos y el valor de una opción', 'quien lo usa'], ['bindings', 'Lo que cambia la persona, con el evento que avisa del cambio', 'la persona; lo guarda quien lo usa'],
    ['config', 'Cómo es: variante, tamaño y opciones fijas', 'quien lo usa'], ['state', 'En qué situación está, y qué anula mientras dura', 'quien lo usa'],
    ['interactions', 'Lo que pone la plataforma al tocarlo, por parte', 'la plataforma'], ['accessibility', 'El rol, las intenciones de teclado y lo que se añade a las tecnologías de apoyo', 'quien lo usa'],
    ['events', 'Qué avisa a quien lo usa, y con qué dato', 'el componente'], ['validation', 'Cómo se valida, solo en campos', 'quien lo usa'],
    ['constraints', 'Reglas entre propiedades que comprueba una máquina', 'la norma']];
  var NOMBRE_PARTE = { data: 'data · lo que muestra o lleva', config: 'config · cómo es', state: 'state · en qué situación está', accessibility: 'accessibility · lo que se anuncia', events: 'events · qué avisa' };
  var TIPOS_PROP = ['string', 'boolean', 'number', 'enum', 'icon', 'event'];
  var VERSION_ESQUEMA = '1.6.0', VERSIONES_ESQUEMA = ['1.0.0', '1.1.0', '1.2.0', '1.3.0', '1.4.0', '1.5.0', '1.6.0'];   // 1.6.0 (09/12/2026, CDS-T118) añade vendorRendered: lo pinta un proveedor externo   // 1.5.0 (23/11/2026) añade listas de números en config   // 1.4.0 (23/11/2026) añade systemRendered: lo pinta el sistema   // 1.3.0 (17/11/2026) añade las convenciones de navegación de las apps   // 1.2.0 (15/11/2026) añade listas en config   // 1.1.0 añade not-applicable: lo que se escribió con 1.0.0 sigue valiendo
  // «Norma X o posterior» (CDS-T23, 17/11/2026): por la posición en VERSIONES_ESQUEMA, sin listas que ampliar en cada versión
  function desdeNorma(m, v) { var i = VERSIONES_ESQUEMA.indexOf(String(m && m.schemaVersion)); return i >= 0 && i >= VERSIONES_ESQUEMA.indexOf(v); }
  var INTERACCIONES_VALIDAS = ['hover', 'press', 'focus', 'keyboard-focus'], TECLADO = ['activate', 'dismiss', 'navigate', 'toggle', 'select', 'adjust'];
  var CLASES_PARTE = ['container', 'text', 'icon', 'control', 'indicator', 'slot'], COMPROBACIONES = ['required', 'minLength', 'maxLength', 'pattern', 'min', 'max'];
  var CARGAS = ['none', 'string', 'boolean', 'number', 'list'], RUTA = /^(data|bindings|config|state|accessibility|events)\.([a-z][A-Za-z0-9]*)$/;
  // Lo que el esquema fuente/schemas/contrato.schema.json admite. herramientas/validar-esquema.mjs comprueba que esto y el esquema
  // rechazan lo mismo: si se cambia uno, se cambia el otro.
  var CAMPOS_CONTRATO = ['$schema', 'schemaVersion', 'id', 'name', 'version', 'category', 'description', 'partOf', 'owner', 'platforms', 'anatomy', 'componentId',
    'data', 'bindings', 'config', 'state', 'interactions', 'accessibility', 'events', 'validation', 'constraints', 'content', 'rules', 'openQuestions', 'notApplicable', 'systemRendered', 'vendorRendered'];
  var CAMPOS_PROP = ['name', 'type', 'values', 'default', 'required', 'description', 'part', 'maxWords', 'overrides', 'payload', 'tokens', 'tokenGroups', 'deprecated', 'items'];
  var CATEGORIAS = ['actions', 'containers', 'data-visualization', 'feedback', 'inputs', 'navigation', 'status', 'typography'];
  var SEMVER = /^\d+\.\d+\.\d+$/;
  // Las secciones de la guía, en su orden (la norma: «Toda guía lleva estas secciones»)
  var SECCIONES_GUIA = ['Definición', 'Casos de uso', 'Cuándo usarlo', 'Cuándo no usarlo', 'Variantes y jerarquías', 'Anatomía', 'Estados', 'Accesibilidad', 'Decisiones'];
  function listaDeTextos(v) { return Array.isArray(v) && v.every(function (x) { return typeof x === 'string' && x.length > 0; }); }
  function validarCamposJson(m, f, avisos) {
    Object.keys(m).forEach(function (k) { if (CAMPOS_CONTRATO.indexOf(k) < 0) avisos.push(aviso('error', 'C-CAMPO', f, k, 'Campo que la norma no prevé')); });
    ['schemaVersion', 'category', 'owner', 'anatomy', 'bindings', 'interactions', 'accessibility', 'constraints', 'rules'].forEach(function (k) {
      if (m[k] === undefined || m[k] === null || m[k] === '') avisos.push(aviso('error', 'C-CAMPO', f, k, 'Falta «' + k + '»'));
    });
    if (m.schemaVersion && VERSIONES_ESQUEMA.indexOf(String(m.schemaVersion)) < 0) avisos.push(aviso('error', 'C-CAMPO', f, 'schemaVersion', 'schemaVersion es ' + VERSIONES_ESQUEMA.join(' o ') + ': el contrato tiene que escribirse con una versión de la norma que exista'));
    // Norma 1.2.0 (15/11/2026): una list en config pide la 1.2.0
    if (Array.isArray(m.config) && m.config.some(function (p) { return esObjeto(p) && p.type === 'list'; }) && !desdeNorma(m, '1.2.0')) avisos.push(aviso('error', 'C-CAMPO', f, 'schemaVersion', 'Una list en config pide la norma 1.2.0 o posterior: schemaVersion «1.2.0» o una posterior'));
    // Norma 1.5.0 (23/11/2026, CDS-T55): una list de números en config pide la 1.5.0
    if (Array.isArray(m.config) && m.config.some(function (p) { return esObjeto(p) && p.type === 'list' && p.items === 'number'; }) && !desdeNorma(m, '1.5.0')) avisos.push(aviso('error', 'C-CAMPO', f, 'schemaVersion', 'Una list de números (items number) pide la norma 1.5.0 o posterior: schemaVersion «1.5.0» o una posterior'));
    if (m.id && !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(m.id)) avisos.push(aviso('error', 'C-CAMPO', f, 'id', 'id en minúsculas y con guiones'));
    if (m.partOf !== undefined && (typeof m.partOf !== 'string' || !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(m.partOf))) avisos.push(aviso('error', 'C-CAMPO', f, 'partOf', 'partOf es el id del componente padre, en minúsculas y con guiones'));
    if (m.name && !/^[A-Z][A-Za-z0-9]*$/.test(m.name)) avisos.push(aviso('error', 'C-CAMPO', f, 'name', 'name en PascalCase (por ejemplo, TextField)'));
    if (m.category !== undefined && CATEGORIAS.indexOf(m.category) < 0) avisos.push(aviso('error', 'C-CAMPO', f, 'category', 'category debe ser ' + CATEGORIAS.join(', ')));
    if (esObjeto(m.platforms)) Object.keys(m.platforms).forEach(function (p) { if (PLATAFORMAS.indexOf(p) < 0) avisos.push(aviso('error', 'C-ESTADO', f, 'platforms.' + p, 'Plataforma que la norma no prevé')); });
    if (m.componentId !== undefined && (!esObjeto(m.componentId) || m.componentId.required !== true || !m.componentId.description)) avisos.push(aviso('error', 'C-CAMPO', f, 'componentId', 'componentId lleva required: true y description'));
    if (m.interactions !== undefined && !(esObjeto(m.interactions) && Object.keys(m.interactions).every(function (k) {
      var v = m.interactions[k]; return /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(k) && Array.isArray(v) && v.length && v.every(function (x) { return INTERACCIONES_VALIDAS.indexOf(x) >= 0; }) && v.length === v.filter(function (x, i) { return v.indexOf(x) === i; }).length;
    }))) avisos.push(aviso('error', 'C-CAMPO', f, 'interactions', 'interactions es un mapa «parte: [' + INTERACCIONES_VALIDAS.join(', ') + ']»'));
    if (m.accessibility !== undefined) {
      var ac = m.accessibility;
      if (!esObjeto(ac) || Object.keys(ac).some(function (k) { return ['role', 'keyboard', 'properties'].indexOf(k) < 0; }) || !/^[a-z]+$/.test(String(ac.role || '')) ||
        !Array.isArray(ac.keyboard) || ac.keyboard.some(function (x) { return TECLADO.indexOf(x) < 0; }) || !Array.isArray(ac.properties))
        avisos.push(aviso('error', 'C-CAMPO', f, 'accessibility', 'accessibility lleva role (rol de ARIA), keyboard (' + TECLADO.join(', ') + ') y properties (una lista)'));
    }
    if (m.anatomy !== undefined && !(Array.isArray(m.anatomy) && m.anatomy.length)) avisos.push(aviso('error', 'C-CAMPO', f, 'anatomy', 'anatomy es una lista con al menos una parte'));
    if (m.bindings !== undefined && !Array.isArray(m.bindings)) avisos.push(aviso('error', 'C-CAMPO', f, 'bindings', 'bindings es una lista (vacía si la persona no cambia ningún valor)'));
    if (m.constraints !== undefined && !Array.isArray(m.constraints)) avisos.push(aviso('error', 'C-CAMPO', f, 'constraints', 'constraints es una lista (vacía si no hay reglas entre propiedades)'));
    if (m.validation !== undefined) {
      var va = m.validation;
      if (!esObjeto(va) || Object.keys(va).some(function (k) { return ['checks', 'showOn', 'sets', 'message'].indexOf(k) < 0; }) || !Array.isArray(va.checks) || !va.checks.length ||
        va.checks.some(function (x) { return COMPROBACIONES.indexOf(x) < 0; }) || ['blur', 'change', 'submit'].indexOf(va.showOn) < 0 || !/^state\.[a-z][A-Za-z0-9]*$/.test(String(va.sets || '')) || !/^data\.[a-z][A-Za-z0-9]*$/.test(String(va.message || '')))
        avisos.push(aviso('error', 'C-CAMPO', f, 'validation', 'validation lleva checks (' + COMPROBACIONES.join(', ') + '), showOn (blur, change, submit), sets (state.<x>) y message (data.<x>)'));
      if (m.category !== 'inputs') avisos.push(aviso('error', 'C-CAMPO', f, 'validation', 'validation solo va en campos (category: inputs)'));
    }
    if (m.rules !== undefined && !(esObjeto(m.rules) && listaDeTextos(m.rules.always) && listaDeTextos(m.rules.never) && Object.keys(m.rules).length === 2)) avisos.push(aviso('error', 'C-CAMPO', f, 'rules', 'rules lleva always y never, dos listas de frases'));
    if (m.openQuestions !== undefined && !listaDeTextos(m.openQuestions)) avisos.push(aviso('error', 'C-CAMPO', f, 'openQuestions', 'openQuestions es una lista de preguntas'));
    if (m.content !== undefined) {
      var cv = m.content;
      if (!esObjeto(cv) || Object.keys(cv).some(function (k) { return k !== 'guideline'; }) || !cv.guideline)
        avisos.push(aviso('error', 'C-CAMPO', f, 'content', 'content lleva solo guideline (texto); el límite de palabras va en cada texto, con maxWords'));
    }
  }
  function validarPropJson(p, parte, donde, f, avisos) {
    Object.keys(p).forEach(function (k) { if (CAMPOS_PROP.indexOf(k) < 0) avisos.push(aviso('error', 'C-PROP', f, donde, 'Campo «' + k + '» que la norma no prevé')); });
    if (p.type !== 'enum' && (p.values !== undefined || p.tokenGroups !== undefined)) avisos.push(aviso('error', 'C-PROP', f, donde, 'values y tokenGroups solo van en un enum'));
    if (Array.isArray(p.values) && !p.values.every(function (v) { return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(v); })) avisos.push(aviso('error', 'C-PROP', f, donde, 'Cada valor de un enum en minúsculas y con guiones'));
    if (p.default !== undefined && p.type !== 'list' && ['string', 'boolean', 'number'].indexOf(typeof p.default) < 0) avisos.push(aviso('error', 'C-PROP', f, donde, 'default es un texto, un número o true/false'));
    // Una list de config (norma 1.2.0, 15/11/2026): textos que da quien usa el componente, con "items": "string"; su default, una lista
    // Desde la norma 1.5.0, también de números: "items": "number" (la versión la comprueba validarContrato)
    if (p.type === 'list' && p.items !== 'string' && p.items !== 'number') avisos.push(aviso('error', 'C-PROP', f, donde, 'Una list lleva "items": "string" o "number"'));
    if (p.type !== 'list' && p.items !== undefined) avisos.push(aviso('error', 'C-PROP', f, donde, 'items solo va en una list'));
    if (p.type === 'list' && p.default !== undefined && !(Array.isArray(p.default) && p.default.every(function (x) { return typeof x === (p.items === 'number' ? 'number' : 'string'); }))) avisos.push(aviso('error', 'C-PROP', f, donde, p.items === 'number' ? 'El default de una list de números es una lista de números: [] o [6, 12]' : 'El default de una list es una lista de textos: []'));
    if (p.required !== undefined && typeof p.required !== 'boolean') avisos.push(aviso('error', 'C-PROP', f, donde, 'required es true o false'));
    if (p.deprecated !== undefined && !(esObjeto(p.deprecated) && SEMVER.test(String(p.deprecated.since)) && typeof p.deprecated.replacedBy === 'string')) avisos.push(aviso('error', 'C-PROP', f, donde, 'deprecated lleva since (X.Y.Z) y replacedBy'));
    if (parte === 'events' && p.name && !/^on[A-Z][A-Za-z0-9]*$/.test(p.name)) avisos.push(aviso('error', 'C-EVENTO', f, donde, 'Un evento se llama onAlgo (onPress, onValueChange)'));
    if (parte === 'events' && CARGAS.indexOf(p.payload) < 0) avisos.push(aviso('error', 'C-EVENTO', f, donde, 'Un evento dice qué dato lleva: payload ' + CARGAS.join(', ')));
    if (parte !== 'events' && p.payload !== undefined) avisos.push(aviso('error', 'C-PROP', f, donde, 'payload solo va en events'));
    if (p.overrides !== undefined && (parte !== 'state' || !Array.isArray(p.overrides) || !p.overrides.length || p.overrides.some(function (x) { return !/^(interactions|events\.on[A-Z][A-Za-z0-9]*|state\.[a-z][A-Za-z0-9]*)$/.test(x); })))
      avisos.push(aviso('error', 'C-PROP', f, donde, 'overrides solo va en state: una lista de interactions, events.<nombre> o state.<nombre>'));
    if (p.maxWords !== undefined && (p.type !== 'string' || !(p.maxWords === Math.floor(p.maxWords) && p.maxWords >= 1))) avisos.push(aviso('error', 'C-PROP', f, donde, 'maxWords solo va en un texto: un entero desde 1'));
    if (p.part !== undefined && typeof p.part !== 'string') avisos.push(aviso('error', 'C-PROP', f, donde, 'part es el nombre de una parte de anatomy'));
  }
  // Las referencias del contrato (12/11/2026): cada parte, evento y propiedad que se nombra tiene que existir
  function validarReferencias(m, f, avisos) {
    var partes = {}, nombres = {};
    (Array.isArray(m.anatomy) ? m.anatomy : []).forEach(function (a, j) {
      var donde = 'anatomy[' + j + ']' + (a && a.name ? ' ' + a.name : '');
      if (!esObjeto(a) || !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(String(a.name || '')) || CLASES_PARTE.indexOf(a.kind) < 0 || !a.description ||
        Object.keys(a).some(function (k) { return ['name', 'kind', 'required', 'interactive', 'presentWhen', 'description'].indexOf(k) < 0; }))
        avisos.push(aviso('error', 'C-PARTE', f, donde, 'Cada parte lleva name (con guiones), kind (' + CLASES_PARTE.join(', ') + ') y description'));
      if (esObjeto(a) && a.name) { if (partes[a.name]) avisos.push(aviso('error', 'C-PARTE', f, donde, 'Parte repetida')); partes[a.name] = a; }
    });
    PARTES.concat(['bindings']).forEach(function (parte) {
      var l = parte === 'bindings' ? m.bindings : listaDe(m, parte);
      (Array.isArray(l) ? l : []).forEach(function (p) { if (esObjeto(p) && p.name) (nombres[parte] = nombres[parte] || {})[p.name] = p; });
    });
    var existe = function (ruta) { var r = String(ruta).match(RUTA); return !!(r && nombres[r[1]] && nombres[r[1]][r[2]]); };
    (Array.isArray(m.anatomy) ? m.anatomy : []).forEach(function (a) {
      if (esObjeto(a) && a.presentWhen !== undefined && !existe(a.presentWhen)) avisos.push(aviso('error', 'C-REF', f, 'anatomy ' + a.name, 'presentWhen apunta a «' + a.presentWhen + '», que no existe'));
    });
    PARTES.concat(['bindings']).forEach(function (parte) {
      Object.keys(nombres[parte] || {}).forEach(function (n) {
        var p = nombres[parte][n];
        if (p.part !== undefined && !partes[p.part]) avisos.push(aviso('error', 'C-REF', f, parte + '.' + n, 'part «' + p.part + '» no es una parte de anatomy'));
        PARTES.concat(['bindings']).forEach(function (otra) { if (otra < parte && nombres[otra] && nombres[otra][n] && !(otra === 'accessibility' || parte === 'accessibility')) avisos.push(aviso('error', 'C-PROP', f, parte + '.' + n, '«' + n + '» está también en ' + otra + ': cada valor vive en una sola parte')); });
        (p.overrides || []).forEach(function (o) { if (o !== 'interactions' && !existe(o)) avisos.push(aviso('error', 'C-REF', f, parte + '.' + n, 'overrides nombra «' + o + '», que no existe')); });
      });
    });
    // El orden de data es el de lectura (responsable del DSDD, 13/11/2026): lo que no se pinta (sin part) primero, y después por su parte de anatomy
    var ordenPartes = (Array.isArray(m.anatomy) ? m.anatomy : []).map(function (a) { return a && a.name; }), ultimaD = -2;
    (Array.isArray(listaDe(m, 'data')) ? listaDe(m, 'data') : []).forEach(function (p) {
      if (!esObjeto(p) || !p.name) return;
      var i = p.part === undefined ? -1 : ordenPartes.indexOf(p.part); if (p.part !== undefined && i < 0) return;
      if (i < ultimaD) avisos.push(aviso('error', 'C-ORDEN', f, 'data.' + p.name, 'data va en el orden de la anatomía: «' + p.name + '» (' + (p.part || 'sin parte') + ') va más arriba'));
      else ultimaD = i;
    });
    // config y state, por grupos (norma, 13/11/2026): config = tipo, tamaño, forma, interruptores (booleanos con part, en el orden de la
    // anatomía), validación y autocompletado; state = valor, aviso o error (warning, invalid), readOnly y disabled. Lo que no está en una lista es forma o valor
    var TIPO_C = ['variant', 'type', 'level', 'textStyle'], VALIDA_C = ['required', 'minLength', 'maxLength', 'min', 'max', 'step', 'pattern'];
    var GRUPOS_C = ['tipo', 'tamaño', 'forma', 'interruptores', 'validación', 'autocompletado'];
    var rangoC = function (p) {
      if (TIPO_C.indexOf(p.name) >= 0) return [0, 0];
      if (p.name === 'size') return [1, 0];
      if (VALIDA_C.indexOf(p.name) >= 0) return [4, 0];
      if (p.name === 'autocomplete') return [5, 0];
      if (p.type === 'boolean' && p.part !== undefined && p.name !== 'labelHidden') return [3, ordenPartes.indexOf(p.part)];
      return [2, 0];
    };
    var ultimaC = [-1, -1];
    (Array.isArray(listaDe(m, 'config')) ? listaDe(m, 'config') : []).forEach(function (p) {
      if (!esObjeto(p) || !p.name) return;
      var r = rangoC(p);
      if (r[0] < ultimaC[0] || (r[0] === ultimaC[0] && r[1] < ultimaC[1])) avisos.push(aviso('error', 'C-ORDEN', f, 'config.' + p.name, 'config va por grupos (tipo, tamaño, forma, interruptores en el orden de la anatomía, validación, autocompletado): «' + p.name + '» (' + GRUPOS_C[r[0]] + ') va más arriba'));
      else ultimaC = r;
    });
    var GRUPOS_S = ['valor', 'aviso o error', 'readOnly', 'disabled'], ultimaS = -1;
    (Array.isArray(listaDe(m, 'state')) ? listaDe(m, 'state') : []).forEach(function (p) {
      if (!esObjeto(p) || !p.name) return;
      var r = p.name === 'invalid' || p.name === 'warning' ? 1 : p.name === 'readOnly' ? 2 : p.name === 'disabled' ? 3 : 0;
      if (r < ultimaS) avisos.push(aviso('error', 'C-ORDEN', f, 'state.' + p.name, 'state va por grupos (valor, aviso o error, readOnly, disabled): «' + p.name + '» (' + GRUPOS_S[r] + ') va más arriba'));
      else ultimaS = r;
    });
    (Array.isArray(m.bindings) ? m.bindings : []).forEach(function (b, j) {
      var donde = 'bindings[' + j + ']' + (b && b.name ? ' ' + b.name : '');
      if (!esObjeto(b) || !b.name || ['string', 'boolean', 'number', 'enum', 'list'].indexOf(b.type) < 0 || !b.description || !/^on[A-Z][A-Za-z0-9]*$/.test(String(b.changeEvent || '')) ||
        Object.keys(b).some(function (k) { return ['name', 'type', 'values', 'items', 'default', 'changeEvent', 'part', 'description'].indexOf(k) < 0; })) {
        avisos.push(aviso('error', 'C-BINDING', f, donde, 'Cada binding lleva name, type, changeEvent (onAlgo) y description')); return;
      }
      if (b.type === 'enum' && (!Array.isArray(b.values) || !b.values.length)) avisos.push(aviso('error', 'C-BINDING', f, donde, 'Un enum necesita values'));
      // Una lista de textos: lo que la persona elige varias veces, como las casillas de un CheckboxGroup (13/11/2026)
      if (b.type === 'list' && b.items !== 'string') avisos.push(aviso('error', 'C-BINDING', f, donde, 'Una list lleva "items": "string"'));
      if (b.type !== 'list' && b.items !== undefined) avisos.push(aviso('error', 'C-BINDING', f, donde, 'items solo va en una list'));
      if (b.default !== undefined && (b.type === 'list') !== (Array.isArray(b.default) && b.default.every(function (x) { return typeof x === 'string'; }))) avisos.push(aviso('error', 'C-BINDING', f, donde, b.type === 'list' ? 'El default de una list es una lista de textos' : 'Solo una list tiene una lista por default'));
      if (!existe('events.' + b.changeEvent)) avisos.push(aviso('error', 'C-BINDING', f, donde, 'changeEvent «' + b.changeEvent + '» no está en events'));
    });
    if (esObjeto(m.interactions)) Object.keys(m.interactions).forEach(function (k) {
      if (!partes[k]) avisos.push(aviso('error', 'C-INTERACCION', f, 'interactions.' + k, '«' + k + '» no es una parte de anatomy'));
      else if (partes[k].interactive !== true) avisos.push(aviso('error', 'C-INTERACCION', f, 'interactions.' + k, 'La parte «' + k + '» no es interactive: no puede reaccionar al cursor ni al pulsar'));
    });
    (Array.isArray(m.constraints) ? m.constraints : []).forEach(function (c, j) {
      var donde = 'constraints[' + j + ']', r = esObjeto(c) ? c.require : null, claves = esObjeto(r) ? Object.keys(r) : [];
      if (!esObjeto(c) || !esObjeto(c.when) || !Object.keys(c.when).length || claves.length !== 1 || ['present', 'absent', 'anyOf'].indexOf(claves[0]) < 0 ||
        ['error', 'warning'].indexOf(c.severity) < 0 || !c.message || Object.keys(c).some(function (k) { return ['when', 'require', 'severity', 'message'].indexOf(k) < 0; })) {
        avisos.push(aviso('error', 'C-RESTRICCION', f, donde, 'Cada constraint lleva when, require (present, absent o anyOf), severity (error, warning) y message')); return;
      }
      var rutas = Object.keys(c.when).concat(claves[0] === 'anyOf' ? (Array.isArray(r.anyOf) ? r.anyOf : []) : [r[claves[0]]]);
      if (claves[0] === 'anyOf' && !(Array.isArray(r.anyOf) && r.anyOf.length >= 2)) avisos.push(aviso('error', 'C-RESTRICCION', f, donde, 'anyOf nombra al menos dos propiedades'));
      rutas.forEach(function (x) { if (!existe(x)) avisos.push(aviso('error', 'C-REF', f, donde, '«' + x + '» no es una propiedad del contrato')); });
      // El valor de when, uno que la propiedad admite: con una errata («imagen» por «image»), la constraint no saltaría nunca (15/12/2026)
      Object.keys(c.when).forEach(function (x) {
        var q = String(x).match(RUTA), p = q && nombres[q[1]] && nombres[q[1]][q[2]], v = c.when[x];
        if (!p) return;
        if (p.type === 'boolean' && typeof v !== 'boolean') avisos.push(aviso('error', 'C-VALOR', f, donde, '«' + x + '» es boolean: when lo compara con true o false, no con «' + v + '»'));
        else if (Array.isArray(p.values) && p.values.indexOf(v) < 0) avisos.push(aviso('error', 'C-VALOR', f, donde, '«' + v + '» no es un valor de «' + x + '» (' + p.values.join(', ') + ')'));
      });
    });
    if (esObjeto(m.validation)) ['sets', 'message'].forEach(function (k) { if (m.validation[k] && !existe(m.validation[k])) avisos.push(aviso('error', 'C-REF', f, 'validation.' + k, '«' + m.validation[k] + '» no es una propiedad del contrato')); });
  }
  // Las secciones de la guía: las nueve de la norma, en su orden. Un hijo (partOf) no lleva las tres de Uso: las da su padre (13/11/2026)
  var SECCIONES_USO = ['Casos de uso', 'Cuándo usarlo', 'Cuándo no usarlo'];
  function validarSeccionesGuia(fg, cuerpo, avisos, hijo) {
    var claves = secciones(cuerpo).lista.map(function (s) { return claveSeccion(s.titulo); }), orden = SECCIONES_GUIA.map(claveSeccion), ultima = -1;
    SECCIONES_GUIA.forEach(function (s) {
      var uso = SECCIONES_USO.indexOf(s) >= 0, esta = claves.indexOf(claveSeccion(s)) >= 0;
      if (hijo && uso && esta) avisos.push(aviso('error', 'C-SECCION', fg, s, 'Un hijo (partOf) no lleva «' + s + '»: cuándo se usa lo dice la guía de su padre'));
      else if (!esta && !(hijo && uso)) avisos.push(aviso('error', 'C-SECCION', fg, s, 'Falta la sección obligatoria «' + s + '»'));
    });
    claves.forEach(function (k) {
      var i = orden.indexOf(k);
      if (i < 0) avisos.push(aviso('aviso', 'W-SECCION', fg, k, 'Sección que la norma no prevé: «' + k + '»'));
      else if (i < ultima) avisos.push(aviso('aviso', 'W-SECCION', fg, k, 'Sección fuera del orden de la norma: «' + k + '»'));
      else ultima = i;
    });
  }
  // Una plataforma que no aplica (norma 1.1.0, 15/11/2026): su motivo en notApplicable, uno por cada una y solo para ellas; la
  // norma 1.1.0 declarada; y al menos una plataforma en la que sí exista
  // Lo pinta el sistema (norma 1.4.0, CDS-T72, 23/11/2026): en esa plataforma el componente aplica, pero es el control nativo, con el
  // aspecto del sistema y sin tokens de componente (hoy no lo usa ningún componente: el Tabs de iOS es de marca desde el 29/11/2026). Su motivo, uno por plataforma y solo para
  // las que aplican; el generador de variables no crea las suyas en ese archivo
  function validarSistema(m, f, avisos) {
    var sr = m.systemRendered, plats = esObjeto(m.platforms) ? m.platforms : {};
    if (sr === undefined) return;
    if (!esObjeto(sr) || !Object.keys(sr).length) { avisos.push(aviso('error', 'C-SISTEMA', f, 'systemRendered', 'systemRendered es un objeto con al menos una plataforma: { "<plataforma>": "<motivo>" }')); return; }
    if (!desdeNorma(m, '1.4.0')) avisos.push(aviso('error', 'C-SISTEMA', f, 'schemaVersion', 'Lo que pinta el sistema pide la norma 1.4.0 o posterior'));
    Object.keys(sr).forEach(function (p) {
      if (PLATAFORMAS.indexOf(p) < 0) { avisos.push(aviso('error', 'C-SISTEMA', f, 'systemRendered.' + p, 'Plataforma que la norma no prevé')); return; }
      if (typeof sr[p] !== 'string' || !sr[p].trim()) avisos.push(aviso('error', 'C-SISTEMA', f, 'systemRendered.' + p, 'Falta el motivo: qué control nativo lo pinta, en una frase'));
      if (plats[p] === 'not-applicable') avisos.push(aviso('error', 'C-SISTEMA', f, 'systemRendered.' + p, 'No aplica en ' + NOMBRE_PLATAFORMA[p] + ': si no existe, tampoco lo pinta el sistema (eso va en notApplicable)'));
    });
  }
  // Lo pinta un proveedor externo (norma 1.6.0, CDS-T118, 09/12/2026): en esa plataforma el componente aplica, pero es el widget de un
  // proveedor (Stories, el de Storyly), con el aspecto que se fija en el panel del proveedor. Su motivo, uno por plataforma y solo para las
  // que aplican, y nunca a la vez que systemRendered. La sección «Configuración del proveedor» de cada documento la mira validarPlataforma;
  // los tokens de componente, el bloque de C-TIPOGRAFIA
  function validarProveedor(m, f, avisos) {
    var vr = m.vendorRendered, plats = esObjeto(m.platforms) ? m.platforms : {}, sr = esObjeto(m.systemRendered) ? m.systemRendered : {};
    if (vr === undefined) return;
    if (!esObjeto(vr) || !Object.keys(vr).length) { avisos.push(aviso('error', 'C-PROVEEDOR', f, 'vendorRendered', 'vendorRendered es un objeto con al menos una plataforma: { "<plataforma>": "<motivo>" }')); return; }
    if (!desdeNorma(m, '1.6.0')) avisos.push(aviso('error', 'C-PROVEEDOR', f, 'schemaVersion', 'Lo que pinta un proveedor externo pide la norma 1.6.0 o posterior'));
    Object.keys(vr).forEach(function (p) {
      if (PLATAFORMAS.indexOf(p) < 0) { avisos.push(aviso('error', 'C-PROVEEDOR', f, 'vendorRendered.' + p, 'Plataforma que la norma no prevé')); return; }
      if (typeof vr[p] !== 'string' || !vr[p].trim()) avisos.push(aviso('error', 'C-PROVEEDOR', f, 'vendorRendered.' + p, 'Falta el motivo: qué proveedor lo pinta y con qué SDK, en una frase'));
      if (plats[p] === 'not-applicable') avisos.push(aviso('error', 'C-PROVEEDOR', f, 'vendorRendered.' + p, 'No aplica en ' + NOMBRE_PLATAFORMA[p] + ': si no existe, tampoco lo pinta un proveedor (eso va en notApplicable)'));
      if (sr[p]) avisos.push(aviso('error', 'C-PROVEEDOR', f, 'vendorRendered.' + p, 'En ' + NOMBRE_PLATAFORMA[p] + ' no lo pueden pintar a la vez el sistema (systemRendered) y un proveedor'));
    });
  }
  // Lo pinta un proveedor en todas las plataformas en que aplica: entonces no lleva tokens de componente (norma 1.6.0)
  function deProveedorEnTodas(m) {
    var vr = esObjeto(m) && esObjeto(m.vendorRendered) ? m.vendorRendered : null, plats = esObjeto(m && m.platforms) ? m.platforms : {};
    if (!vr) return false;
    var aplica = PLATAFORMAS.filter(function (p) { return plats[p] && plats[p] !== 'not-applicable'; });
    return aplica.length > 0 && aplica.every(function (p) { return typeof vr[p] === 'string' && !!vr[p].trim(); });
  }
  function validarNoAplica(m, f, avisos) {
    var plats = esObjeto(m.platforms) ? m.platforms : {}, na = m.notApplicable, usa = PLATAFORMAS.some(function (p) { return plats[p] === 'not-applicable'; });
    if (na !== undefined && !esObjeto(na)) { avisos.push(aviso('error', 'C-NOAPLICA', f, 'notApplicable', 'notApplicable es un objeto: { "<plataforma>": "<motivo>" }')); return; }
    if (!usa && na === undefined) return;
    if (!desdeNorma(m, '1.1.0')) avisos.push(aviso('error', 'C-NOAPLICA', f, 'schemaVersion', 'Una plataforma que no aplica pide la norma 1.1.0 o posterior: cualquier schemaVersion menos "1.0.0"'));
    PLATAFORMAS.forEach(function (p) {
      var motivo = na ? na[p] : undefined;
      if (plats[p] === 'not-applicable' && (typeof motivo !== 'string' || !motivo.trim())) avisos.push(aviso('error', 'C-NOAPLICA', f, 'notApplicable.' + p, 'No aplica en ' + NOMBRE_PLATAFORMA[p] + ' y falta el motivo, en una frase'));
      if (plats[p] !== 'not-applicable' && motivo !== undefined) avisos.push(aviso('error', 'C-NOAPLICA', f, 'notApplicable.' + p, 'Hay motivo para ' + NOMBRE_PLATAFORMA[p] + ', pero su estado es «' + plats[p] + '», no not-applicable'));
    });
    if (na) Object.keys(na).forEach(function (k) { if (PLATAFORMAS.indexOf(k) < 0) avisos.push(aviso('error', 'C-NOAPLICA', f, 'notApplicable.' + k, 'Plataforma que la norma no prevé')); });
    if (PLATAFORMAS.every(function (p) { return plats[p] === 'not-applicable'; })) avisos.push(aviso('error', 'C-NOAPLICA', f, 'platforms', 'No aplica en ninguna plataforma: entonces no es un componente del DSDD'));
  }
  function validarContrato(id, c, tokens, avisos) {
    var json = c.formato === 'json';
    var f = c.archivo || 'componentes/' + id + '/' + id + '.contrato.json', fg = c.archivoGuia || f;
    var codigoForma = json ? 'C-JSON' : 'C-YAML';
    if (!COMPLETA[id] || !INTERACCIONES[id]) avisos.push(aviso('aviso', 'W-VISTA', f, '', 'La vista previa del site no sabe pintar este componente completo ni hacerlo responder al cursor: falta su entrada en COMPLETA o en INTERACCIONES de Nucleo.gs'));
    if (c.error) { avisos.push(aviso('error', codigoForma, f, '', c.error)); return; }
    var m = c.meta;
    if (!esObjeto(m)) { avisos.push(aviso('error', codigoForma, f, '', json ? 'El contrato debe ser un objeto JSON' : 'La cabecera debe ser un mapa «clave: valor»')); return; }
    if (json) validarCamposJson(m, f, avisos);
    ['id', 'name', 'version', 'description', 'platforms', 'componentId'].forEach(function (k) {
      if (m[k] === undefined || m[k] === null || m[k] === '') avisos.push(aviso('error', 'C-CAMPO', f, k, 'Falta «' + k + '»'));
    });
    if (m.id && m.id !== id) avisos.push(aviso('error', 'C-CAMPO', f, 'id', 'id «' + m.id + '» no coincide con la carpeta «' + id + '»'));
    if (m.version && !/^\d+\.\d+\.\d+$/.test(String(m.version))) avisos.push(aviso('error', 'C-CAMPO', f, 'version', 'La versión debe ser X.Y.Z'));
    if (esObjeto(m.platforms)) PLATAFORMAS.forEach(function (p) {
      if (ESTADOS.indexOf(m.platforms[p]) < 0) avisos.push(aviso('error', 'C-ESTADO', f, 'platforms.' + p, 'Estado «' + m.platforms[p] + '»: debe ser ' + ESTADOS.join(', ')));
    });
    validarNoAplica(m, f, avisos);
    validarSistema(m, f, avisos);
    validarProveedor(m, f, avisos);
    PARTES.forEach(function (parte) {
      var lista = listaDe(m, parte);
      // El tema es contexto: lo pone la aplicación y lo heredan los tokens, nunca una propiedad del componente
      if (Array.isArray(lista)) lista.forEach(function (p) { if (esObjeto(p) && /^(theme|tema|colorMode|colorScheme|darkMode)$/i.test(String(p.name))) avisos.push(aviso('error', 'C-TEMA', f, parte + '.' + p.name, 'Un componente no lleva propiedad de tema: el tema vive en los semánticos')); });
      if (lista === undefined) { if (!(json && parte === 'accessibility' && m.accessibility !== undefined)) avisos.push(aviso('error', 'C-CAMPO', f, parte, 'Falta la parte «' + parte + '» (aunque esté vacía: «' + parte + ': []»)')); return; }
      if (!Array.isArray(lista)) { avisos.push(aviso('error', 'C-CAMPO', f, parte, '«' + parte + '» debe ser una lista')); return; }
      var vistos = {};
      lista.forEach(function (p, j) {
        var donde = parte + '[' + j + ']' + (p && p.name ? ' ' + p.name : '');
        if (!esObjeto(p)) { avisos.push(aviso('error', 'C-PROP', f, donde, 'Cada propiedad es un mapa con name, type y description')); return; }
        if (json) validarPropJson(p, parte, donde, f, avisos);
        if (!p.name) avisos.push(aviso('error', 'C-PROP', f, donde, 'Falta name'));
        else if (!/^[a-z][A-Za-z0-9]*$/.test(p.name)) avisos.push(aviso('error', 'C-PROP', f, donde, 'name en camelCase y en inglés (por ejemplo, loadingText)'));
        if (vistos[p.name]) avisos.push(aviso('error', 'C-PROP', f, donde, 'name repetido en «' + parte + '»'));
        vistos[p.name] = true;
        if (TIPOS_PROP.indexOf(p.type) < 0 && !(p.type === 'list' && parte === 'config')) avisos.push(aviso('error', 'C-PROP', f, donde, p.type === 'list' ? 'Una list solo va en config (o en bindings): en ' + parte + ', no' : 'type debe ser ' + TIPOS_PROP.join(', ') + (parte === 'config' ? ' o list' : '')));
        if (!p.description) avisos.push(aviso('error', 'C-PROP', f, donde, 'Falta description'));
        if (p.type === 'enum') {
          if (!Array.isArray(p.values) || !p.values.length) avisos.push(aviso('error', 'C-PROP', f, donde, 'Un enum necesita values'));
          else if (p.default !== undefined && p.values.indexOf(p.default) < 0) avisos.push(aviso('error', 'C-PROP', f, donde, 'default «' + p.default + '» no está en values'));
        }
        if (p.type === 'boolean' && p.default !== undefined && typeof p.default !== 'boolean') avisos.push(aviso('error', 'C-PROP', f, donde, 'default de un boolean: true o false'));
        if (parte === 'events' && p.type !== 'event') avisos.push(aviso('error', 'C-EVENTO', f, donde, 'En events solo hay eventos (type: event)'));
        if (parte !== 'events' && (p.type === 'event' || /^on[A-Z]/.test(p.name || ''))) avisos.push(aviso('error', 'C-EVENTO', f, donde, 'Ningún callback vive dentro de ' + parte + ': va en events (anatomía, diapositiva 28)'));
        if (parte === 'state' && p.name === 'value') avisos.push(aviso('error', 'C-VALUE', f, donde, '«value» no va en state: lo cambia la persona, y va en bindings con su evento de cambio'));
        if (p.tokenGroups !== undefined) {
          if (!esObjeto(p.tokenGroups)) avisos.push(aviso('error', 'C-PROP', f, donde, 'tokenGroups es un mapa «valor: grupo de tokens»'));
          else {
            Object.keys(p.tokenGroups).forEach(function (v) {
              if (!Array.isArray(p.values) || p.values.indexOf(v) < 0) avisos.push(aviso('error', 'C-PROP', f, donde, 'tokenGroups nombra «' + v + '», que no está en values'));
              if (!tokensQueCasan(p.tokenGroups[v] + '.*', tokens).length) avisos.push(aviso('error', 'C-TOKEN', f, donde, 'tokenGroups: no hay tokens bajo «' + p.tokenGroups[v] + '»'));
            });
            (p.values || []).forEach(function (v) { if (!p.tokenGroups[v]) avisos.push(aviso('error', 'C-PROP', f, donde, 'tokenGroups no dice qué tokens pinta «' + v + '»')); });
          }
        }
        (p.tokens || []).forEach(function (patron) {
          if (!tokensQueCasan(patron, tokens).length) avisos.push(aviso('error', 'C-TOKEN', f, donde, 'Ningún token casa con «' + patron + '»'));
        });
      });
    });
    if (json) validarReferencias(m, f, avisos);
    if (json && !c.hayGuia) avisos.push(aviso('error', 'C-SECCION', fg, '', 'Falta la guía del componente'));
    else validarSeccionesGuia(fg, c.cuerpo, avisos, json && !!m.partOf);
    // rules.always y rules.never repiten, como dato, las viñetas de «Cuándo usarlo» y «Cuándo no usarlo»: si se separan, se avisa
    if (json && c.hayGuia && esObjeto(m.rules) && !m.partOf) [['always', 'cuando usarlo'], ['never', 'cuando no usarlo']].forEach(function (par) {
      var s = secciones(c.cuerpo).lista.filter(function (x) { return claveSeccion(x.titulo) === par[1]; })[0];
      var vinetas = s ? s.cuerpo.split(/\r?\n/).filter(function (l) { return /^- /.test(l); }).map(function (l) { return l.slice(2).replace(/`/g, '').trim(); }) : [];
      if ((m.rules[par[0]] || []).join('\n') !== vinetas.join('\n')) avisos.push(aviso('aviso', 'W-REGLAS', f, 'rules.' + par[0], 'No dice lo mismo que las viñetas de la guía: una de las dos está desactualizada'));
    });
    validarCuerpoContrato(fg, c.cuerpo, m, avisos);
    if (/[áÁ]rea[^\n]*\b\d+(?: × \d+)? (?:px|dp|pt)\b/.test(String(c.cuerpo || ''))) avisos.push(aviso('error', 'C-AREA', fg, 'área', 'El valor del área va en la implementación de plataforma, no en el contrato ni en la guía'));
  }
  function tokensQueCasan(patron, tokens) {
    var p = String(patron);
    return Object.keys(tokens).filter(function (k) { return /\*$/.test(p) ? k.indexOf(p.slice(0, -1)) === 0 : k === p; });
  }
  var SECCIONES_PLATAFORMA = [['Cómo se llama cada parte del contrato', true], ['Solo en esta plataforma', false], ['Configuración del proveedor', false], ['Convenciones de navegación', false], ['Variantes', false], ['Estados', false], ['Área táctil y texto', false], ['Temas', false],
    ['Reglas de la plataforma', true], ['Accesibilidad', true], ['Código', true], ['Ciclo de vida', true]].map(function (s) { return { titulo: s[0], obligatoria: s[1], clave: claveSeccion(s[0]) }; });
  // La sección del documento de plataforma con los ajustes del panel del proveedor (norma 1.6.0), hasta la sección siguiente
  var SECCION_PROVEEDOR = /^## Configuración del proveedor[ \t]*\n[\s\S]*?(?=^## |(?![\s\S]))/m;
  // El área pulsable es una regla de cada plataforma: se escribe en su fichero y nunca en el contrato
  var AREA_MINIMA = { web: { valor: 24, unidad: 'px' }, android: { valor: 48, unidad: 'dp' }, ios: { valor: 44, unidad: 'pt' } };
  function validarArea(f, plat, cuerpo, avisos) {
    var min = AREA_MINIMA[plat], partes = String(cuerpo || '').split(/^## Área táctil y texto[ \t]*$/m);
    if (partes.length < 2) { avisos.push(aviso('error', 'C-AREA', f, 'Área táctil y texto', 'El componente tiene events y falta la sección «Área táctil y texto»')); return; }
    var patron = new RegExp('[áÁ]rea[^\\n]*?(\\d+)(?: × \\d+)? ' + min.unidad + '\\b'), valores = [];
    partes[1].split(/^## /m)[0].split('\n').forEach(function (l) { var m = l.match(patron); if (m) valores.push(Number(m[1])); });
    if (!valores.length) avisos.push(aviso('error', 'C-AREA', f, 'Área táctil y texto', 'La sección no da el valor del área en ' + min.unidad));
    valores.forEach(function (v) { if (v < min.valor) avisos.push(aviso('error', 'C-AREA', f, 'Área táctil y texto', 'Área de ' + v + ' ' + min.unidad + ': el mínimo es ' + min.valor)); });
  }
  // Una barra de navegación de las apps (norma 1.3.0, CDS-T33, 17/11/2026): category navigation, sin partOf y sin Web. Cada documento de
  // plataforma declara sus convenciones de navegación, una línea por cada una, aunque sea para decir que no la tiene
  var CONVENCIONES_NAVEGACION = ['Alineación del título', 'Volver', 'Título grande', 'Menú de acciones'];
  function esBarraNavegacion(m) { return esObjeto(m) && m.category === 'navigation' && !m.partOf && esObjeto(m.platforms) && m.platforms.web === 'not-applicable' && desdeNorma(m, '1.3.0'); }
  function validarNavegacion(f, cuerpo, avisos) {
    var partes = String(cuerpo || '').split(/^## Convenciones de navegación[ \t]*$/m);
    if (partes.length < 2) { avisos.push(aviso('error', 'C-NAVEGACION', f, 'Convenciones de navegación', 'Una barra de navegación de las apps (norma 1.3.0) declara sus convenciones en la sección «Convenciones de navegación»')); return; }
    var sec = partes[1].split(/^## /m)[0];
    CONVENCIONES_NAVEGACION.forEach(function (c) { if (sec.indexOf('- **' + c + ':**') < 0) avisos.push(aviso('error', 'C-NAVEGACION', f, c, 'Falta la convención «' + c + '»: una línea «- **' + c + ':** …», aunque sea para decir que no la tiene')); });
  }
  function validarPlataforma(id, plat, fp, contrato, avisos) {
    var f = 'componentes/' + id + '/' + id + '.' + plat + '.md';
    if (fp.error) { avisos.push(aviso('error', 'C-YAML', f, '', fp.error)); return; }
    var m = fp.meta || {};
    if (m.component !== id) avisos.push(aviso('error', 'C-PLATAFORMA', f, 'component', 'component «' + m.component + '» no coincide con «' + id + '»'));
    if (m.platform !== plat) avisos.push(aviso('error', 'C-PLATAFORMA', f, 'platform', 'platform «' + m.platform + '» no coincide con el nombre del fichero'));
    if (!esObjeto(m.technologies) || !Object.keys(m.technologies).length) { avisos.push(aviso('error', 'C-PLATAFORMA', f, 'technologies', 'Falta technologies (al menos una, con su status)')); return; }
    var estados = Object.keys(m.technologies).map(function (t) {
      var tec = m.technologies[t] || {};
      if (ESTADOS_TECNOLOGIA.indexOf(tec.status) < 0) avisos.push(aviso('error', 'C-ESTADO', f, 'technologies.' + t, 'Estado «' + tec.status + '»: debe ser ' + ESTADOS_TECNOLOGIA.join(', ') + (tec.status === 'not-applicable' ? ' (una plataforma que no aplica no lleva documento)' : '')));
      return tec.status;
    });
    var claves = (String(fp.cuerpo || '').match(/^## .+$/gm) || []).map(function (l) { return claveSeccion(l.slice(3)); });
    SECCIONES_PLATAFORMA.forEach(function (s) {
      if (s.obligatoria && claves.indexOf(s.clave) < 0) avisos.push(aviso('error', 'C-SECCION', f, s.titulo, 'Falta la sección obligatoria «' + s.titulo + '»'));
    });
    // Una medida escrita a mano deja de seguir a su token. Solo el valor del área va escrito, y va solo en su línea
    // Salvo en «Configuración del proveedor» (norma 1.6.0): ahí van los valores del panel del proveedor, que no son tokens del DSDD
    String(fp.cuerpo || '').replace(/^```[\s\S]*?^```/gm, '').replace(SECCION_PROVEEDOR, '').split('\n').forEach(function (l) {
      var n = (l.match(/\b\d+(?: × \d+)? ?(?:px|dp|pt|sp)\b/g) || []).length;
      if (n > (/[áÁ]rea/.test(l) ? 1 : 0)) avisos.push(aviso('error', 'C-MEDIDA', f, l.trim().slice(0, 60), 'Medida escrita a mano: se nombra por su token'));
    });
    // La sección del proveedor va donde lo pinta un proveedor (vendorRendered), con su tabla, y en ningún otro documento (norma 1.6.0):
    // así no sirve para escribir medidas a mano en un componente del DSDD
    var vrP = contrato && contrato.meta && esObjeto(contrato.meta.vendorRendered) ? contrato.meta.vendorRendered[plat] : '', secP = String(fp.cuerpo || '').match(SECCION_PROVEEDOR);
    if (vrP && !secP) avisos.push(aviso('error', 'C-PROVEEDOR', f, 'Configuración del proveedor', 'Lo pinta un proveedor en ' + NOMBRE_PLATAFORMA[plat] + ' (vendorRendered): falta la sección «Configuración del proveedor», con la tabla de sus ajustes'));
    else if (vrP && secP[0].split('\n').filter(function (l) { return /^\|/.test(l); }).length < 3) avisos.push(aviso('error', 'C-PROVEEDOR', f, 'Configuración del proveedor', 'La sección no tiene la tabla de ajustes del proveedor: cabecera, separador y al menos una fila'));
    if (!vrP && secP) avisos.push(aviso('error', 'C-PROVEEDOR', f, 'Configuración del proveedor', 'Esta sección solo va donde lo pinta un proveedor: el contrato no lleva vendorRendered en ' + NOMBRE_PLATAFORMA[plat]));
    var eventos = contrato && contrato.meta ? contrato.meta.events : null;
    if (Array.isArray(eventos) && eventos.length) validarArea(f, plat, fp.cuerpo, avisos);
    if (plat !== 'web' && esBarraNavegacion(contrato && contrato.meta)) validarNavegacion(f, fp.cuerpo, avisos);
    // La tabla «Cómo se llama cada parte del contrato» va en el orden del contrato (responsable del DSDD, 13/11/2026)
    var cm = contrato && contrato.meta;
    if (esObjeto(cm)) {
      var canon = ['componentId'];
      ['data', 'bindings', 'config', 'state', 'events'].forEach(function (s) { var l = s === 'bindings' ? cm.bindings : listaDe(cm, s); (Array.isArray(l) ? l : []).forEach(function (p) { if (p && p.name) canon.push(s + '.' + p.name); }); });
      ((esObjeto(cm.accessibility) && Array.isArray(cm.accessibility.properties)) ? cm.accessibility.properties : []).forEach(function (p) { if (p && p.name) canon.splice(canon.length - (Array.isArray(cm.events) ? cm.events.length : 0), 0, 'accessibility.' + p.name); });
      var tabla = String(fp.cuerpo || '').split(/^## /m).filter(function (b) { return claveSeccion(b.split('\n')[0]) === claveSeccion('Cómo se llama cada parte del contrato'); })[0] || '', ultimaT = -1;
      tabla.split('\n').forEach(function (l) {
        var r = l.match(/^\|\s*`([A-Za-z]+(?:\.[A-Za-z0-9]+)?)`/); if (!r) return;
        var i = canon.indexOf(r[1]); if (i < 0) return;
        if (i < ultimaT) avisos.push(aviso('error', 'C-ORDEN-TABLA', f, r[1], 'La tabla «Cómo se llama cada parte del contrato» va en el orden del contrato: «' + r[1] + '» va más arriba'));
        else ultimaT = i;
      });
    }
    var orden = SECCIONES_PLATAFORMA.map(function (s) { return s.clave; }), ultima = -1;
    claves.forEach(function (k) {
      var i = orden.indexOf(k);
      if (i < 0) avisos.push(aviso('aviso', 'W-SECCION', f, k, 'Sección que la norma no prevé: «' + k + '»'));
      else if (i < ultima) avisos.push(aviso('aviso', 'W-SECCION', f, k, 'Sección fuera del orden de la norma: «' + k + '»'));
      else ultima = i;
    });
    var declarado = contrato && contrato.meta && contrato.meta.platforms ? contrato.meta.platforms[plat] : null;
    if (declarado && estados.indexOf(declarado) < 0) avisos.push(aviso('aviso', 'W-ESTADO', f, 'technologies', 'El contrato dice «' + declarado + '» para ' + NOMBRE_PLATAFORMA[plat] + ' y ninguna tecnología tiene ese estado'));
  }

  // ---------------------------------------------------------------- páginas (fuente/paginas/**/*.md)
  // Texto de la documentación (Get Started, Foundations…). Los valores NO se escriben en la página: un bloque
  // ```tokens con «vista» y «prefijo» los pinta desde los ficheros de tokens.
  // En español desde la F3 del rediseño (15/11/2026): el responsable del DSDD eligió «todo en español». La sección de cada .md es su «section:».
  // «Patterns» (CDS-T29, 17/11/2026): composiciones, plantillas y guías (norma de patterns 1.2.0, CDS-T99), con su ficha; en inglés, como sus archivos de Figma (responsable del DSDD)
  // «Contenido» (CDS-T44, 17/11/2026): voz y tono, escritura, mensajes de error y lenguaje inclusivo; guía transversal, junto a Accesibilidad
  var SECCIONES = ['Inicio', 'Empezar', 'Fundamentos', 'Componentes', 'Patterns', 'Contenido', 'Accesibilidad', 'Fuente de verdad'];
  // Las páginas que pinta el propio site, sin .md (F3): su sección, su grupo del menú y su tarjeta en la portada. Una sola tabla
  // para el menú, las migas, las portadas y las rutas reservadas.
  var PROPIAS = [
    { ruta: '/fundamentos/tokens/todos', titulo: 'Todos los tokens', seccion: 'Fundamentos', grupo: 'Tokens', frase: 'Primitivos, semánticos y de componente, con su valor en cada tema.' },
    { ruta: '/fundamentos/tokens/nomenclatura', titulo: 'Nomenclatura de tokens', seccion: 'Fundamentos', grupo: 'Tokens', frase: 'Cómo se nombra un token en cada nivel.' },
    { ruta: '/accesibilidad/por-componente', titulo: 'Por componente', seccion: 'Accesibilidad', frase: 'El rol, el teclado y las propiedades de accesibilidad de cada componente, sacados de su contrato.' },
    { ruta: '/fuente-de-verdad/norma-contrato', titulo: 'Norma del contrato', seccion: 'Fuente de verdad', frase: 'Las reglas que cumple el contrato de todos los componentes.' },
    { ruta: '/fuente-de-verdad/norma-pattern', titulo: 'Norma de los patterns', seccion: 'Fuente de verdad', frase: 'Qué es un pattern y qué comprueba el validador de su composición.' },
    { ruta: '/fuente-de-verdad/validacion', titulo: 'Validación', seccion: 'Fuente de verdad', frase: 'Errores y avisos de los ficheros leídos en esta carga.' },
    { ruta: '/fuente-de-verdad/ficheros', titulo: 'Ficheros leídos', seccion: 'Fuente de verdad', frase: 'Qué lee el site de la carpeta de Drive, con su fecha.' }
  ];
  function propia(r) { return PROPIAS.filter(function (p) { return p.ruta === r; })[0] || null; }
  // Las migas de una página propia: Inicio, su sección y su título
  function migasPropia(modelo, r) { var p = propia(r); return migas([['/', 'Inicio'], [rutaSeccion(modelo, p.seccion), p.seccion], ['', p.titulo]]); }
  // Una página .md no puede pisar una ruta del site: las de PROPIAS, exactas (las de «Tokens» que traiga la F5 sí caben en
  // /fundamentos/tokens/), y todo lo de componentes, plataformas y 404
  function esRutaPropia(r) { return !!propia(r) || /^\/(components|componentes|patterns|plataformas|404)(\/|$)/.test(r); }
  // Las direcciones de antes de la F3 llevan a las de ahora: un marcador, un enlace en un documento o en una conversación siguen
  // funcionando. Las de los tokens de cada componente, a su ficha (datosCliente). probar-site lo comprueba contra la lista entera
  // de la v2.11.0 (herramientas/rutas-v2.11.0.json).
  var RUTAS_VIEJAS = {
    '/get-started': '/empezar', '/get-started/introduction': '/empezar/introduccion', '/get-started/for-designers': '/empezar/para-disenar',
    '/get-started/for-developers': '/empezar/para-desarrollar', '/get-started/contributing': '/empezar/contribuir', '/changelog': '/empezar/novedades',
    '/get-started/specs-y-contratos': '/fuente-de-verdad/specs-y-contratos',
    '/foundations': '/fundamentos', '/foundations/color': '/fundamentos/color', '/foundations/typography': '/fundamentos/tipografia',
    '/foundations/spacing': '/fundamentos/espaciado', '/foundations/layout': '/fundamentos/layout', '/foundations/elevation': '/fundamentos/elevacion',
    '/foundations/border-radius': '/fundamentos/bordes-y-radios', '/foundations/iconography': '/fundamentos/iconografia', '/foundations/spots': '/fundamentos/spots',
    '/foundations/motion': '/fundamentos/movimiento', '/foundations/themes': '/fundamentos/temas',
    '/accessibility': '/accesibilidad', '/accessibility/overview': '/accesibilidad/pautas', '/accessibility/checklist': '/accesibilidad/checklist',
    '/accessibility/testing': '/accesibilidad/como-se-prueba',
    '/tokens/primitivos': '/fundamentos/tokens/todos', '/tokens/semanticos': '/fundamentos/tokens/todos', '/nomenclatura': '/fundamentos/tokens/nomenclatura',
    '/norma-contrato': '/fuente-de-verdad/norma-contrato', '/anatomia': '/fuente-de-verdad/norma-contrato', '/validacion': '/fuente-de-verdad/validacion',
    '/ficheros': '/fuente-de-verdad/ficheros', '/components': '/componentes'
  };
  var VISTAS = ['paleta', 'muestras', 'tipografia', 'escala', 'sombra', 'radio', 'tabla', 'rejilla', 'exportar'];
  // ```esquema con «tipo» (15/11/2026): un esquema visual que se genera desde la norma y la plantilla, no se dibuja a mano.
  var ESQUEMAS = ['spec', 'contrato'];
  function trocear(md) {
    var trozos = [], actual = [], lineas = String(md || '').split(/\r?\n/), i = 0;
    while (i < lineas.length) {
      var ab = lineas[i].match(/^```(tokens|esquema)\s*$/);
      if (ab) {
        trozos.push({ md: actual.join('\n') }); actual = [];
        var conf = [], inicio = i + 1; i++;
        while (i < lineas.length && !/^```\s*$/.test(lineas[i])) conf.push(lineas[i++]);
        var c; try { c = yaml(conf.join('\n')); } catch (e) { c = { error: e.message }; }
        trozos.push({ bloque: esObjeto(c) ? c : { error: 'El bloque debe ser «clave: valor»' }, clase: ab[1], linea: inicio, cerrado: i < lineas.length });
        i++; continue;
      }
      actual.push(lineas[i++]);
    }
    trozos.push({ md: actual.join('\n') });
    return trozos;
  }
  function prefijos(b) { return (Array.isArray(b.prefijo) ? b.prefijo : [b.prefijo]).filter(function (x) { return typeof x === 'string' && x; }); }
  function clavesDe(b, tokens) {
    var ps = prefijos(b);
    // «color.» o «spacing-» (acaba en . o -) es un prefijo; cualquier otro nombra un token o un grupo exacto:
    // «text.link» no recoge «text.link-x», y «button.primary.bg» recoge su grupo (bg.default, bg.hover…).
    return Object.keys(tokens).filter(function (k) { return ps.some(function (p) { return /[.-]$/.test(p) ? k.indexOf(p) === 0 : (k === p || k.indexOf(p + '.') === 0); }); });
    // Sin ordenar: salen en el orden de los ficheros, que es el de la escala (50 → 900, xs → display). Ordenar por
    // nombre ponía Brown antes que Blue y font.size.16 antes que 11 (03/11/2026).
  }
  function validarPagina(ruta, pg, tokens, avisos) {
    var f = pg.archivo, d = pg.doc;
    if (d.error) { avisos.push(aviso('error', 'P-YAML', f, '', d.error)); return; }
    var m = d.meta || {};
    ['title', 'section'].forEach(function (k) { if (!m[k]) avisos.push(aviso('error', 'P-CAMPO', f, k, 'Falta «' + k + '»')); });
    if (m.portada === true && !m.description) avisos.push(aviso('error', 'P-CAMPO', f, 'description', 'Una portada necesita «description»: es la frase de su banner'));
    if (m.section && SECCIONES.indexOf(m.section) < 0) avisos.push(aviso('aviso', 'W-SECCION', f, 'section', 'Sección «' + m.section + '» fuera del menú (' + SECCIONES.join(', ') + '): la página va al final'));
    if (esRutaPropia(ruta) || RUTAS_VIEJAS[ruta]) avisos.push(aviso('error', 'P-RUTA', f, '', 'La ruta ' + ruta + ' la usa el propio site: cambie el nombre del fichero'));
    trocear(d.cuerpo).forEach(function (t) {
      if (!t.bloque) return;
      var b = t.bloque, donde = 'línea ' + t.linea;
      if (!t.cerrado) avisos.push(aviso('error', 'P-BLOQUE', f, donde, 'Bloque ```' + t.clase + ' sin cerrar'));
      if (b.error) { avisos.push(aviso('error', 'P-BLOQUE', f, donde, b.error)); return; }
      if (t.clase === 'esquema') { if (ESQUEMAS.indexOf(b.tipo) < 0) avisos.push(aviso('error', 'P-BLOQUE', f, donde, 'Esquema «' + b.tipo + '» desconocido: ' + ESQUEMAS.join(', '))); return; }
      if (VISTAS.indexOf(b.vista) < 0) avisos.push(aviso('error', 'P-BLOQUE', f, donde, 'Vista «' + b.vista + '» desconocida: ' + VISTAS.join(', ')));
      if (!prefijos(b).length) { avisos.push(aviso('error', 'P-BLOQUE', f, donde, 'Falta «prefijo»')); return; }
      prefijos(b).forEach(function (p) { if (!clavesDe({ prefijo: p }, tokens).length) avisos.push(aviso('error', 'P-TOKENS', f, donde, 'Ningún token empieza por «' + p + '»')); });
    });
  }

  function aviso(gravedad, codigo, archivo, donde, mensaje) { return { gravedad: gravedad, codigo: codigo, archivo: archivo, donde: donde, mensaje: mensaje }; }

  // ---------------------------------------------------------------- carga completa
  // Un tema sobrescribe por nombre los semánticos de color y de sombra. Lo demás se hereda: los primitivos son la paleta
  // y los tokens de componente apuntan a semánticos, así que resolver otra vez les da su valor en ese tema.
  var TIPOS_DE_TEMA = ['color', 'shadow'];
  function cargarTemas(crudos, arboles, base, avisos) {
    var temas = {};
    Object.keys(crudos).sort().forEach(function (id) {
      var archivo = crudos[id].archivo, propios = {}, copia = {}, gruposCopia = {}, ignorados = [];
      aplanar(crudos[id].arbol, archivo, 'tema', propios, {}, avisos);
      arboles.forEach(function (a) { aplanar(a[0], a[1], a[2], copia, gruposCopia, ignorados); });
      var esperados = Object.keys(base).filter(function (k) { return base[k].nivel === 'semantico' && TIPOS_DE_TEMA.indexOf(base[k].tipo) >= 0; });
      esperados.forEach(function (k) { if (!propios[k]) avisos.push(aviso('error', 'E-TEMA-FALTA', archivo, k, 'El tema no da valor a este semántico')); });
      var aplicados = 0;
      Object.keys(propios).forEach(function (k) {
        var v = propios[k].valor, destino = esReferencia(v) ? v.slice(1, -1) : null;
        if (!base[k] || base[k].nivel !== 'semantico') { avisos.push(aviso('error', 'E-TEMA-SOBRA', archivo, k, 'Un tema solo sobrescribe semánticos que existen')); return; }
        if (TIPOS_DE_TEMA.indexOf(base[k].tipo) < 0) { avisos.push(aviso('error', 'E-TEMA-TIPO', archivo, k, 'Un tema solo cambia color y sombra: «' + base[k].tipo + '» vale igual en todos')); return; }
        if (!destino) { avisos.push(aviso('error', 'E-TEMA-VALOR', archivo, k, 'Un tema apunta a un primitivo o a un semántico: nunca un valor suelto')); return; }
        if (!base[destino]) { avisos.push(aviso('error', 'E-REF-ROTA', archivo, k, 'Referencia rota: no existe el token «' + v + '»')); return; }
        if (base[destino].nivel === 'componente') { avisos.push(aviso('error', 'E-TEMA-VALOR', archivo, k, 'Un tema no apunta a un token de componente')); return; }
        copia[k].valor = v; copia[k].archivo = archivo; aplicados++;
      });
      resolverTokens(copia, gruposCopia, ignorados);
      Object.keys(copia).forEach(function (k) { if (copia[k].error) avisos.push(aviso('error', 'E-TEMA-REF', archivo, k, 'No resuelve en este tema (' + copia[k].error + ')')); });
      temas[id] = { nombre: id.split('-').map(function (p) { return p[0].toUpperCase() + p.slice(1); }).join(' '), archivo: archivo, tokens: copia, esperados: esperados.length, aplicados: aplicados };
    });
    return temas;
  }
  // El documento de resolución (módulo Resolver de DTCG 2025.10) dice a otras herramientas en qué orden se leen los tokens y
  // cómo se aplica el tema. Se escribe a mano, así que caduca: todo fichero de tokens tiene que estar en él, y al revés.
  var RESOLVER = 'tokens/dsdd.resolver.json';
  function validarResolver(ficheros, avisos) {
    function mal(donde, msg) { avisos.push(aviso('error', 'E-RESOLVER', RESOLVER, donde, msg)); }
    if (!ficheros[RESOLVER]) { avisos.push(aviso('error', 'E-FALTA', RESOLVER, '', 'Falta el fichero')); return; }
    var doc;
    try { doc = JSON.parse(ficheros[RESOLVER].texto); } catch (e) { avisos.push(aviso('error', 'E-JSON', RESOLVER, '', 'No es JSON válido: ' + e.message)); return; }
    if (!esObjeto(doc)) { avisos.push(aviso('error', 'E-JSON', RESOLVER, '', 'El fichero debe ser un objeto JSON')); return; }
    if (doc.version !== '2025.10') mal('version', 'La versión debe ser «2025.10» (Resolver 4.1.2)');
    var sets = esObjeto(doc.sets) ? doc.sets : {}, mods = esObjeto(doc.modifiers) ? doc.modifiers : {}, enSets = [], enTemas = {};
    function fuentes(lista, donde, destino) {
      if (!Array.isArray(lista)) { mal(donde, 'Debe ser una lista de fuentes (Resolver 4.1.4)'); return; }
      lista.forEach(function (f) {
        var ref = esObjeto(f) ? f.$ref : null;
        if (typeof ref !== 'string') { mal(donde, 'Cada fuente es un { "$ref": "<fichero>" }: aquí los tokens no se escriben a mano'); return; }
        var ruta = 'tokens/' + ref;
        if (!ficheros[ruta]) { mal(donde, 'Apunta a un fichero que no existe: ' + ref); return; }
        destino.push(ruta);
      });
    }
    Object.keys(sets).forEach(function (n) { fuentes(esObjeto(sets[n]) ? sets[n].sources : null, 'sets.' + n, enSets); });
    Object.keys(mods).forEach(function (n) {
      var ctx = esObjeto(mods[n]) && esObjeto(mods[n].contexts) ? mods[n].contexts : {}, claves = Object.keys(ctx);
      if (claves.length < 2) mal('modifiers.' + n, 'Un modificador necesita al menos dos contextos (Resolver 4.1.5.1)');
      var defecto = esObjeto(mods[n]) ? mods[n].default : undefined;
      if (defecto !== undefined && claves.indexOf(defecto) < 0) mal('modifiers.' + n, 'El «default» «' + defecto + '» no es ninguno de sus contextos (Resolver 4.1.5.3)');
      claves.forEach(function (c) {
        var rutas = [];
        fuentes(ctx[c], 'modifiers.' + n + '.' + c, rutas);
        rutas.forEach(function (r) { (enTemas[r] = enTemas[r] || []).push(c); });
      });
    });
    Object.keys(ficheros).forEach(function (ruta) {
      var nivel = nivelDe(ruta);
      if (!nivel) return;
      if (nivel === 'tema') {
        var id = ruta.match(/([a-z0-9-]+)\.tokens\.json$/)[1];
        if (!enTemas[ruta] || enTemas[ruta].indexOf(id) < 0) mal(ruta, 'Este tema no tiene su contexto «' + id + '» en el resolver');
      } else if (enSets.indexOf(ruta) < 0) mal(ruta, 'Este fichero de tokens no está en el resolver');
    });
    Object.keys(enTemas).forEach(function (r) { if (nivelDe(r) !== 'tema') mal(r, 'Un contexto solo apunta a ficheros de temas/'); });
    enSets.forEach(function (r) { if (nivelDe(r) === 'tema') mal(r, 'Un tema va en un contexto del modificador, no en un set'); });
    // El orden: primitivos, semánticos y componentes antes que los temas, porque en caso de conflicto gana el último
    var orden = Array.isArray(doc.resolutionOrder) ? doc.resolutionOrder.map(function (x) { return esObjeto(x) ? x.$ref : null; }) : [];
    var esperado = Object.keys(sets).map(function (n) { return '#/sets/' + n; }).concat(Object.keys(mods).map(function (n) { return '#/modifiers/' + n; }));
    if (orden.join('|') !== esperado.join('|')) mal('resolutionOrder', 'Deben ir todos los sets y después los modificadores, una vez cada uno: ' + esperado.join(', '));
    var rango = { primitivo: 0, semantico: 1, componente: 2 };
    var niveles = enSets.map(function (r) { return rango[nivelDe(r)]; }).filter(function (x) { return x !== undefined; });
    if (niveles.some(function (x, i) { return i && x < niveles[i - 1]; })) mal('sets', 'El orden de lectura es primitivos, semánticos y componentes');
  }
  // Construye c.contrato = { meta, cuerpo } desde <id>.contrato.json y <id>.guia.md: el mismo objeto que antes salía de la cabecera y
  // el cuerpo de <id>.contrato.md, así que la ficha, las listas y las herramientas no cambian. Si conviven el JSON y el .md, gana el JSON.
  // ---------------------------------------------------------------- patterns (CDS-T29, 17/11/2026; norma patterns/_norma-pattern.md)
  // Un pattern es una composición: sus piezas son componentes de la fuente (o recursos de Icons, Spots & Assets), con valores de config
  // que su contrato admite, y una pieza dentro de otra va en un slot de su anatomía. No tiene tokens ni spec propios.
  var SECCIONES_GUIA_PATTERN = ['Definición', 'Cuándo usarlo', 'Cuándo no usarlo', 'Anatomía', 'Accesibilidad', 'Decisiones'];
  // Norma de patterns 1.2.0 (CDS-T99, 06/12/2026): tres tipos. Una composición es un bloque fijo que se usa como instancia; una plantilla,
  // una pantalla con su estructura; una guía, cómo se resuelve una tarea con varias formas válidas (Carbon, GOV.UK). La guía no tiene
  // piezas fijas: dice qué usa (`uses`) y su guía cambia Anatomía por «Cómo se resuelve». Solo una composición es pieza de otro pattern
  var TIPOS_PATTERN = ['composition', 'template', 'guideline'];
  var NOMBRE_TIPO_PATTERN = { composition: 'Composición', template: 'Plantilla', guideline: 'Guía' };
  var PLURAL_TIPO_PATTERN = { composition: 'Composiciones', template: 'Plantillas', guideline: 'Guías' };
  var SECCIONES_GUIA_GUIDELINE = ['Definición', 'Cuándo usarlo', 'Cuándo no usarlo', 'Cómo se resuelve', 'Accesibilidad', 'Decisiones'];
  var CAMPOS_PATTERN = ['schemaVersion', 'id', 'name', 'version', 'status', 'description', 'owner', 'platforms', 'rules'];
  // Antes de la 1.2.0 todo pattern era una composición
  function tipoPattern(m) { return esObjeto(m) && m.kind ? m.kind : 'composition'; }
  function rutaPattern(id) { return '/patterns/' + id; }
  function metaDe(componentes, id) { var c = componentes[id]; return c && c.contrato && c.contrato.meta; }
  // Norma de patterns 1.1.0 (CDS-T67, 29/11/2026): una pieza puede ser otro pattern (`pattern`), como la ProductCard dentro de los
  // recomendados de una EmptyPage. Sin config ni slots propios; obligatoria, tiene que aplicar donde aplica el que la contiene
  var VERSIONES_PATTERN = ['1.0.0', '1.1.0', '1.2.0'];
  function cicloPattern(patterns, desde) {
    var visto = {}, pila = [[desde, [desde]]];
    while (pila.length) {
      var e = pila.pop(), t = patterns[e[0]], partes = t && t.meta && Array.isArray(t.meta.parts) ? t.meta.parts : [];
      for (var i = 0; i < partes.length; i++) { var q = esObjeto(partes[i]) && partes[i].pattern; if (!q) continue;
        if (q === desde) return e[1].concat(q); if (!visto[q] && patterns[q]) { visto[q] = true; pila.push([q, e[1].concat(q)]); } }
    }
    return null;
  }
  function validarPattern(id, pt, componentes, avisos, patterns) {
    patterns = patterns || {};
    var f = 'patterns/' + id + '/' + id + '.pattern.json', fg = 'patterns/' + id + '/' + id + '.guia.md', m = pt.meta;
    var mal = function (cod, donde, txt) { avisos.push(aviso('error', cod, f, donde, txt)); };
    if (!pt.json) { mal('P-CAMPO', '', 'Falta la composición ' + id + '.pattern.json'); return; }
    if (pt.error || !esObjeto(m)) { mal('P-CAMPO', '', pt.error || 'Debe ser un objeto JSON'); return; }
    CAMPOS_PATTERN.forEach(function (k) { if (m[k] === undefined) mal('P-CAMPO', k, 'Falta «' + k + '»'); });
    if (m.id !== undefined && m.id !== id) mal('P-CAMPO', 'id', 'El id «' + m.id + '» no es el de su carpeta, «' + id + '»');
    if (m.version !== undefined && !/^\d+\.\d+\.\d+$/.test(String(m.version))) mal('P-CAMPO', 'version', 'La versión no es SemVer');
    if (m.schemaVersion !== undefined && VERSIONES_PATTERN.indexOf(String(m.schemaVersion)) < 0) mal('P-CAMPO', 'schemaVersion', 'schemaVersion es ' + VERSIONES_PATTERN.join(' o '));
    if (m.status !== undefined && ['planned', 'beta', 'stable', 'deprecated'].indexOf(m.status) < 0) mal('P-CAMPO', 'status', 'Estado desconocido: ' + m.status);
    if (m.platforms !== undefined && !esObjeto(m.platforms)) mal('P-CAMPO', 'platforms', 'Debe ser un objeto');
    PLATAFORMAS.forEach(function (p) {
      var e = esObjeto(m.platforms) ? m.platforms[p] : undefined;
      if (esObjeto(m.platforms) && !NOMBRE_ESTADO[e]) mal('P-CAMPO', 'platforms.' + p, 'Falta el estado en ' + NOMBRE_PLATAFORMA[p] + ' o es desconocido');
      if (e === 'not-applicable' && !(esObjeto(m.notApplicable) && typeof m.notApplicable[p] === 'string' && m.notApplicable[p].trim())) mal('P-PLATAFORMA', 'notApplicable.' + p, 'No aplica en ' + NOMBRE_PLATAFORMA[p] + ' y falta el motivo');
    });
    var tipo = tipoPattern(m), sv = String(m.schemaVersion);
    if (m.kind !== undefined && TIPOS_PATTERN.indexOf(m.kind) < 0) mal('P-TIPO', 'kind', 'El tipo es ' + TIPOS_PATTERN.join(', ') + ': «' + m.kind + '» no lo es');
    if (sv === '1.2.0' && m.kind === undefined) mal('P-TIPO', 'kind', 'La norma 1.2.0 pide el tipo: ' + TIPOS_PATTERN.join(', '));
    if (m.kind !== undefined && (sv === '1.0.0' || sv === '1.1.0')) mal('P-TIPO', 'kind', 'El tipo pide la norma 1.2.0 (schemaVersion)');
    if (tipo === 'guideline') {
      if (m.parts !== undefined) mal('P-TIPO', 'parts', 'Una guía no tiene piezas fijas: lo que usa va en «uses»');
      if (!Array.isArray(m.uses) || !m.uses.length) mal('P-TIPO', 'uses', 'Una guía dice qué usa: «uses», con al menos un componente o pattern');
      (Array.isArray(m.uses) ? m.uses : []).forEach(function (u, i) {
        var d = 'uses[' + i + ']';
        if (!esObjeto(u) || [u.component, u.pattern].filter(Boolean).length !== 1) { mal('P-PIEZA', d, 'Cada uso nombra un componente o un pattern, uno solo'); return; }
        if (u.component && !metaDe(componentes, u.component)) mal('P-PIEZA', d + '.component', '«' + u.component + '» no es un componente de la fuente');
        if (u.pattern && !(patterns[u.pattern] && patterns[u.pattern].meta)) mal('P-PIEZA', d + '.pattern', '«' + u.pattern + '» no es un pattern de la fuente');
        if (typeof u.description !== 'string' || !u.description.trim()) mal('P-CAMPO', d + '.description', 'Cada uso dice para qué sirve');
      });
    } else {
      if (m.parts === undefined) mal('P-CAMPO', 'parts', 'Falta «parts»: ' + (tipo === 'template' ? 'una plantilla' : 'una composición') + ' tiene piezas');
      if (m.uses !== undefined) mal('P-TIPO', 'uses', '«uses» es de las guías: ' + (tipo === 'template' ? 'una plantilla' : 'una composición') + ' tiene piezas («parts»)');
    }
    var partes = Array.isArray(m.parts) ? m.parts : [], nombres = {};
    if (m.parts !== undefined && (!Array.isArray(m.parts) || !m.parts.length)) mal('P-CAMPO', 'parts', 'Debe ser una lista con al menos una pieza');
    partes.forEach(function (x, i) {
      var d = 'parts[' + i + ']';
      if (!esObjeto(x) || typeof x.name !== 'string' || !x.name) { mal('P-CAMPO', d, 'Cada pieza lleva «name»'); return; }
      d = 'parts.' + x.name;
      if (nombres[x.name]) mal('P-CAMPO', d, 'Pieza repetida'); nombres[x.name] = x;
      if (typeof x.required !== 'boolean') mal('P-CAMPO', d + '.required', 'Debe ser true o false');
      if (typeof x.order !== 'number' || x.order < 1 || Math.floor(x.order) !== x.order) mal('P-CAMPO', d + '.order', 'Debe ser un entero desde 1');
      if (!x.component && !x.asset && !x.pattern) { mal('P-PIEZA', d, 'No nombra ni un componente, ni un recurso, ni un pattern'); return; }
      if ([x.component, x.asset, x.pattern].filter(Boolean).length > 1) { mal('P-PIEZA', d, 'Nombra a la vez más de uno de component, asset y pattern'); return; }
      if (x.pattern) {
        var pm = patterns[x.pattern] && patterns[x.pattern].meta;
        if (String(m.schemaVersion) === '1.0.0') mal('P-PIEZA', d + '.pattern', 'Una pieza que es otro pattern pide la norma 1.1.0 (schemaVersion)');
        if (x.pattern === id) { mal('P-PIEZA', d + '.pattern', 'Un pattern no puede contenerse a sí mismo'); return; }
        if (!pm) { mal('P-PIEZA', d + '.pattern', '«' + x.pattern + '» no es un pattern de la fuente'); return; }
        if (tipoPattern(pm) !== 'composition') mal('P-TIPO', d + '.pattern', 'Solo una composición es pieza de otro pattern: ' + x.pattern + ' es ' + (NOMBRE_TIPO_PATTERN[tipoPattern(pm)] ? 'una ' + NOMBRE_TIPO_PATTERN[tipoPattern(pm)].toLowerCase() : 'de tipo «' + tipoPattern(pm) + '»'));
        var ciclo = cicloPattern(patterns, id); if (ciclo) mal('P-PIEZA', d + '.pattern', 'Ciclo de patterns: ' + ciclo.join(' → '));
        if (esObjeto(x.config) && Object.keys(x.config).length) mal('P-CONFIG', d + '.config', 'Una pieza que es otro pattern no lleva config: la fija su composición');
        if (x.required === true) PLATAFORMAS.forEach(function (p) {
          var e = esObjeto(m.platforms) && m.platforms[p];
          if (e && e !== 'not-applicable' && pm.platforms && pm.platforms[p] === 'not-applicable') mal('P-PLATAFORMA', d, 'Pieza obligatoria (el pattern ' + x.pattern + ') que no aplica en ' + NOMBRE_PLATAFORMA[p] + ', y el pattern dice que está en ' + NOMBRE_PLATAFORMA[p]);
        });
        return;
      }
      if (!x.component) return;
      var cm = metaDe(componentes, x.component);
      if (!cm) { mal('P-PIEZA', d + '.component', '«' + x.component + '» no es un componente de la fuente'); return; }
      Object.keys(esObjeto(x.config) ? x.config : {}).forEach(function (k) {
        var v = x.config[k], def = (cm.config || []).filter(function (p) { return p && p.name === k; })[0];
        if (!def) mal('P-CONFIG', d + '.config.' + k, '«' + k + '» no es una propiedad de config de ' + x.component);
        else if (Array.isArray(def.values) && def.values.indexOf(v) < 0) mal('P-CONFIG', d + '.config.' + k, '«' + v + '» no es un valor de ' + x.component + '.' + k + ' (' + def.values.join(', ') + ')');
        else if (!Array.isArray(def.values) && def.type && ['boolean', 'number', 'string'].indexOf(def.type) >= 0 && typeof v !== def.type) mal('P-CONFIG', d + '.config.' + k, x.component + '.' + k + ' es ' + def.type);
      });
      if (x.required === true) PLATAFORMAS.forEach(function (p) {
        var e = esObjeto(m.platforms) && m.platforms[p];
        if (e && e !== 'not-applicable' && cm.platforms && cm.platforms[p] === 'not-applicable') mal('P-PLATAFORMA', d, 'Pieza obligatoria que no aplica en ' + NOMBRE_PLATAFORMA[p] + ', y el pattern dice que está en ' + NOMBRE_PLATAFORMA[p]);
      });
    });
    partes.forEach(function (x) {
      if (!esObjeto(x) || x.in === undefined) return;
      var d = 'parts.' + x.name + '.in', tr = String(x.in).split('.'), host = nombres[tr[0]], hm = host && host.component && metaDe(componentes, host.component);
      if (tr.length !== 2 || !host) { mal('P-SLOT', d, '«' + x.in + '» no nombra una pieza del pattern'); return; }
      if (!hm) mal('P-SLOT', d, '«' + tr[0] + '» no es una pieza con un componente de la fuente: no tiene slots' + (host.pattern ? ' (es un pattern)' : ''));
      else if (!(hm.anatomy || []).some(function (a) { return a && a.name === tr[1] && a.kind === 'slot'; })) mal('P-SLOT', d, host.component + ' no tiene el slot «' + tr[1] + '» en su anatomía');
    });
    if (m.rules !== undefined && !(esObjeto(m.rules) && ['always', 'never'].every(function (k) { return Array.isArray(m.rules[k]) && m.rules[k].every(function (s) { return typeof s === 'string'; }); })))
      mal('P-CAMPO', 'rules', 'Lleva «always» y «never», listas de frases');
    if (!pt.guia) { avisos.push(aviso('error', 'P-SECCION', fg, '', 'Falta la guía')); return; }
    var claves = secciones(pt.guia).lista.map(function (s) { return claveSeccion(s.titulo); }), ultima = -1;
    var debidas = tipo === 'guideline' ? SECCIONES_GUIA_GUIDELINE : SECCIONES_GUIA_PATTERN;
    debidas.forEach(function (s) {
      var i = claves.indexOf(claveSeccion(s));
      if (i < 0) avisos.push(aviso('error', 'P-SECCION', fg, s, 'Falta la sección «' + s + '»'));
      else if (i < ultima) avisos.push(aviso('error', 'P-SECCION', fg, s, 'La sección «' + s + '» va fuera de orden (' + debidas.join(', ') + ')'));
      else ultima = i;
    });
  }
  function conPatterns(modelo) { return Object.keys(modelo.patterns || {}).filter(function (id) { var t = modelo.patterns[id]; return t.meta && esObjeto(t.meta) && !t.error; }).sort(); }
  function paginaPatterns(modelo) {
    var ids = conPatterns(modelo);
    // Por tipo (norma 1.2.0, CDS-T99): un grupo por tipo con patterns, en el orden de TIPOS_PATTERN
    var QUE_ES = { composition: 'Bloques fijos que se usan como instancia, como la ProductCard o el OTP.', template: 'Pantallas con su estructura, para empezar a diseñar desde ellas.', guideline: 'Cómo se resuelve una tarea que tiene varias soluciones válidas, con los componentes que usa.' };
    var tarjeta = function (id) {
      var m = modelo.patterns[id].meta;
      return '<a class="tarjeta" href="#' + esc(rutaPattern(id)) + '" data-pattern="' + esc(id) + '"><span class="cifra-nombre">' + esc(m.name || id) + '</span><small>' + esc(m.description || '') + '</small><span class="chips">' +
        PLATAFORMAS.map(function (p) { return '<span class="mini">' + esc(NOMBRE_PLATAFORMA[p]) + '</span> ' + estadoHtml(m.platforms && m.platforms[p]); }).join(' ') + '</span></a>';
    };
    var h = banner('Patterns', 'Todos los patterns', 'Soluciones que se repiten, hechas con los componentes del DSDD: composiciones, plantillas y guías.', 'patterns') +
      '<p class="nota" id="patterns-tipos">Qué diferencia un componente de cada tipo de pattern, y dónde vive cada uno: <a href="#/empezar/introduccion">Introducción › Cómo se organiza</a>.</p>' +
      '<div id="patterns-lista">' + TIPOS_PATTERN.map(function (k) {
        var deK = ids.filter(function (id) { return tipoPattern(modelo.patterns[id].meta) === k; });
        return deK.length ? '<section class="grupo-patterns" data-tipo="' + k + '"><h2>' + esc(PLURAL_TIPO_PATTERN[k]) + '</h2><p class="nota">' + esc(QUE_ES[k]) + '</p><div class="tarjetas">' + deK.map(tarjeta).join('') + '</div></section>' : '';
      }).join('') + '</div>';
    return seccion('/patterns', 'Todos los patterns', migas([['/', 'Inicio'], ['', 'Patterns']]), h);
  }
  function fichaPattern(modelo, id) {
    var t = modelo.patterns[id], m = t.meta, partes = (Array.isArray(m.parts) ? m.parts.slice() : []).sort(function (a, b) { return num(a.order) - num(b.order); });
    var pieza = function (x) {
      if (x.pattern) { var pp = modelo.patterns[x.pattern] && modelo.patterns[x.pattern].meta; return (pp ? '<a href="#' + esc(rutaPattern(x.pattern)) + '" data-pieza-pattern="' + esc(x.pattern) + '">' + esc(pp.name || x.pattern) + '</a>' : '<code>' + esc(x.pattern) + '</code>') + ' <span class="mini">pattern</span>'; }
      if (!x.component) return esc(x.asset || '') + ' <span class="mini">recurso</span>';
      var cm = modelo.componentes[x.component] && modelo.componentes[x.component].contrato && modelo.componentes[x.component].contrato.meta;
      // Una fila con partOf (el .DescriptionListItem del PaymentSummary, CDS-T85) no tiene ficha: enlaza a la de su padre, donde está su API
      return cm ? '<a href="#' + esc(rutaComponente(cm.partOf || x.component)) + '" data-pieza="' + esc(x.component) + '">' + esc(cm.name || x.component) + '</a>' : '<code>' + esc(x.component) + '</code>';
    };
    var cfg = function (c) { return esObjeto(c) ? Object.keys(c).map(function (k) { return '<code>' + esc(k) + ': ' + esc(String(c[k])) + '</code>'; }).join(' ') : ''; };
    var plats = '<p class="chips">' + PLATAFORMAS.map(function (p) { return '<span class="mini">' + esc(NOMBRE_PLATAFORMA[p]) + '</span> ' + estadoHtml(m.platforms && m.platforms[p]); }).join(' ') + '</p>' +
      PLATAFORMAS.filter(function (p) { return m.platforms && m.platforms[p] === 'not-applicable' && m.notApplicable && m.notApplicable[p]; }).map(function (p) { return '<p class="nota"><strong>' + esc(NOMBRE_PLATAFORMA[p]) + ':</strong> ' + inline(m.notApplicable[p]) + '</p>'; }).join('');
    var tabla = '<h2>Composición</h2><p class="nota">Sale de <code>' + esc(t.json) + '</code>. Cada pieza se pinta con los tokens de su componente.</p><div class="tabla"><table class="composicion"><thead><tr><th>#</th><th>Pieza</th><th>Componente</th><th>Configuración</th><th>Dentro de</th><th>Obligatoria</th><th>Qué es</th></tr></thead><tbody>' +
      partes.map(function (x) { return '<tr><td>' + esc(String(x.order)) + '</td><td><code>' + esc(x.name) + '</code></td><td>' + pieza(x) + '</td><td>' + cfg(x.config) + '</td><td>' + (x.in ? '<code>' + esc(x.in) + '</code>' : '') + '</td><td>' + (x.required ? 'Sí' : 'No') + '</td><td>' + inline(x.description || '') + '</td></tr>'; }).join('') + '</tbody></table></div>';
    var reglas = esObjeto(m.rules) ? '<h2>Siempre y nunca</h2><h3>Siempre</h3><ul>' + (m.rules.always || []).map(function (s) { return '<li>' + inline(s) + '</li>'; }).join('') + '</ul><h3>Nunca</h3><ul>' + (m.rules.never || []).map(function (s) { return '<li>' + inline(s) + '</li>'; }).join('') + '</ul>' : '';
    // Las secciones de la guía son h2, como Composición: entran en «En esta página»
    var guia = t.guia ? subirTitulos(markdown(t.guia.replace(/^\s*#\s+.*\n/, ''))) : '';
    var tipo = tipoPattern(m);
    if (tipo === 'guideline') tabla = '<h2>Qué usa</h2><p class="nota">Sale de <code>' + esc(t.json) + '</code>. Una guía no tiene piezas fijas: estos son los componentes y patterns con los que se resuelve.</p><div class="tabla"><table class="composicion"><thead><tr><th>Usa</th><th>Para qué</th></tr></thead><tbody>' +
      (Array.isArray(m.uses) ? m.uses : []).map(function (u) { return '<tr><td>' + pieza(u) + '</td><td>' + inline(u.description || '') + '</td></tr>'; }).join('') + '</tbody></table></div>';
    var h = titulo(m.name || id) + '<p class="intro">' + inline(m.description || '') + '</p><p class="chips"><span class="mini">Tipo</span> <span class="tipo-pattern" data-tipo="' + tipo + '">' + esc(NOMBRE_TIPO_PATTERN[tipo]) + '</span></p>' + plats +
      '<div class="md">' + conIndice('ppat-' + id, guia + tabla + reglas) + '</div>';
    return seccion(rutaPattern(id), m.name || id, migas([['/', 'Inicio'], ['/patterns', 'Patterns'], ['', m.name || id]]), h, 'ruta-pattern');
  }
  function componerContrato(id, c, avisos) {
    var guia = c._guia, md = c._md, js = c._json;
    if (js) {
      var meta = null, error = null;
      try { meta = JSON.parse(js.texto); } catch (e) { error = 'No es JSON válido: ' + e.message; }
      c.contrato = { formato: 'json', texto: js.texto, archivo: js.ruta, archivoGuia: guia ? guia.ruta : 'componentes/' + id + '/' + id + '.guia.md', hayGuia: !!guia, cuerpo: guia ? guia.texto : '' };
      if (error) c.contrato.error = error; else c.contrato.meta = meta;
      if (md) avisos.push(aviso('aviso', 'W-DUPLICADO', md.ruta, '', 'Convive con ' + js.ruta + ': el site usa el JSON. Borre este fichero de Drive'));
    } else if (md) {
      c.contrato = { formato: 'yaml', archivo: md.ruta, archivoGuia: md.ruta, cuerpo: md.doc.cuerpo, meta: md.doc.meta, error: md.doc.error };
      avisos.push(aviso('aviso', 'W-FORMATO', md.ruta, '', 'Contrato en el formato anterior: páselo a ' + id + '.contrato.json y ' + id + '.guia.md'));
      if (guia) avisos.push(aviso('aviso', 'W-FICHERO', guia.ruta, '', 'Guía sin contrato JSON: el site usa el cuerpo de ' + md.ruta));
    } else if (guia) avisos.push(aviso('aviso', 'W-FICHERO', guia.ruta, '', 'Guía sin contrato'));
    delete c._json; delete c._md; delete c._guia;
  }
  // Lo que fijan las páginas de Contenido (CDS-T45, 23/11/2026), en la documentación de los componentes, los patterns y las páginas.
  // En todo el texto, también en «Decisiones»: sin masculino genérico (lenguaje inclusivo) ni trato de usted (escritura, «Dos registros»).
  // En los ejemplos de interfaz (entre comillas angulares), fuera de las entradas de «Decisiones», que citan lo que había: el límite en
  // positivo (mensajes de error), la confirmación sin pasiva y el porcentaje sin espacio (escritura). Las páginas de Contenido, no: lo enseñan como antiejemplo.
  var CONTENIDO_TODO = [
    [/\blos desarrolladores\b/, 'masculino genérico: «el equipo de desarrollo» (Lenguaje inclusivo)'],
    [/\b(al|el) usuario\b/, 'masculino genérico: «la persona», «quien usa la pantalla» (Lenguaje inclusivo)'],
    [/\b(dígalo|Copie|rellénela|Borre|Revise|Consulte|Utilice)\b/, 'trato de usted: la documentación va en impersonal o en «ustedes» (Guía de escritura)']
  ];
  var CONTENIDO_EJEMPLO = [
    [/^Solo puedes\b/, 'el límite, en positivo: «Puedes agregar hasta 50 piezas» (Mensajes de error)'],
    [/^Se [a-záéíóúñ]+ó /, 'una confirmación no va en pasiva: dice quién lo hizo (Guía de escritura)'],
    [/\d[   ]%/, 'el porcentaje de la interfaz va sin espacio: «50%» (Guía de escritura, Formatos)']
  ];
  function validarContenido(ficheros, avisos) {
    Object.keys(ficheros).sort().forEach(function (ruta) {
      if (!/^(componentes|patterns|paginas)\/.+\.(md|json)$/.test(ruta) || /^paginas\/contenido\//.test(ruta)) return;
      var enDecisiones = false;
      String(ficheros[ruta].texto).split('\n').forEach(function (l, i) {
        if (/^## /.test(l)) enDecisiones = /^## Decisiones\s*$/.test(l);
        var donde = 'línea ' + (i + 1);
        CONTENIDO_TODO.forEach(function (r) { if (r[0].test(l)) avisos.push(aviso('error', 'C-CONTENIDO', ruta, donde, r[1])); });
        if (enDecisiones) return;
        var m, re = /«([^»]{1,200})»/g;
        while ((m = re.exec(l))) CONTENIDO_EJEMPLO.forEach(function (r) { if (r[0].test(m[1])) avisos.push(aviso('error', 'C-CONTENIDO', ruta, donde, r[1] + ': «' + m[1] + '»')); });
      });
    });
  }
  function cargar(ficheros) {
    var avisos = [], tokens = {}, grupos = {}, componentes = {}, patterns = {}, paginas = {}, norma = null, normaPattern = null, nomenclatura = null, plantillaSpec = null, arboles = [], crudos = {};
    Object.keys(ficheros).sort().forEach(function (ruta) {
      var texto = ficheros[ruta].texto;
      var nivel = nivelDe(ruta);
      if (nivel) {
        var arbol;
        try { arbol = JSON.parse(texto); } catch (e) { avisos.push(aviso('error', 'E-JSON', ruta, '', 'No es JSON válido: ' + e.message)); return; }
        if (!esObjeto(arbol)) { avisos.push(aviso('error', 'E-JSON', ruta, '', 'El fichero debe ser un objeto JSON')); return; }
        if (nivel === 'tema') { crudos[ruta.match(/([a-z0-9-]+)\.tokens\.json$/)[1]] = { archivo: ruta, arbol: arbol }; return; }
        arboles.push([arbol, ruta, nivel]);
        aplanar(arbol, ruta, nivel, tokens, grupos, avisos);
        return;
      }
      if (ruta === 'componentes/_norma-contrato.md') { norma = texto; return; }
      if (ruta === 'patterns/_norma-pattern.md') { normaPattern = texto; return; }
      // Un pattern (CDS-T29): su composición en JSON y su guía
      var mt = ruta.match(/^patterns\/([a-z0-9-]+)\/\1\.(pattern\.json|guia\.md)$/);
      if (mt) { var t0 = patterns[mt[1]] = patterns[mt[1]] || {}; if (mt[2] === 'guia.md') t0.guia = texto; else { t0.json = ruta; try { t0.meta = JSON.parse(texto); } catch (e) { t0.error = 'No es JSON válido: ' + e.message; } } return; }
      if (ruta === 'tokens/_nomenclatura.md') { nomenclatura = texto; return; }
      if (ruta === 'componentes/_plantilla-spec.md') { plantillaSpec = texto; return; } // el esquema de la spec (```esquema, 15/11/2026)
      if (ruta === RESOLVER) return; // lo juzga validarResolver
      // Contrato (JSON), guía y plataformas. El contrato en .md es el formato anterior: se lee y se avisa
      var mc = ruta.match(/^componentes\/([a-z0-9-]+)\/\1\.(contrato\.json|contrato\.md|guia\.md|web\.md|android\.md|ios\.md)$/);
      if (mc) {
        var c0 = componentes[mc[1]] = componentes[mc[1]] || {}, rol = mc[2];
        if (rol === 'contrato.json') c0._json = { texto: texto, ruta: ruta };
        else if (rol === 'contrato.md') c0._md = { doc: frontmatter(texto), ruta: ruta };
        else if (rol === 'guia.md') c0._guia = { texto: texto, ruta: ruta };
        else c0[rol.replace(/\.md$/, '')] = frontmatter(texto);
        return;
      }
      if (/^schemas\/[^/]+\.json$/.test(ruta) || /^componentes\/_[^/]+\.json$/.test(ruta)) return; // la norma como esquema y la plantilla del contrato
      var mp = ruta.match(/^paginas\/((?:[a-z0-9-]+\/)*[a-z0-9-]+)\.md$/);
      if (mp && !/(^|\/)_/.test(mp[1])) { paginas[mp[1] === 'inicio' ? '/' : '/' + mp[1]] = { archivo: ruta, doc: frontmatter(texto) }; return; }
      if (/^(componentes|paginas|patterns)\/(.*\/)?_[^/]+\.md$/.test(ruta) || /(^|\/)(README|AGENTS)\.md$/.test(ruta)) return;
      avisos.push(aviso('aviso', 'W-FICHERO', ruta, '', 'Fichero que el site no sabe leer: revise el nombre o la carpeta'));
    });
    ['tokens/primitivos.tokens.json', 'tokens/semanticos.tokens.json'].forEach(function (r) { if (!ficheros[r]) avisos.push(aviso('error', 'E-FALTA', r, '', 'Falta el fichero')); });
    if (!norma) avisos.push(aviso('aviso', 'W-FICHERO', 'componentes/_norma-contrato.md', '', 'Falta la norma del contrato'));
    resolverTokens(tokens, grupos, avisos);
    var temas = cargarTemas(crudos, arboles, tokens, avisos);
    validarResolver(ficheros, avisos);
    validarContenido(ficheros, avisos);
    Object.keys(componentes).sort().forEach(function (id) {
      var c = componentes[id];
      componerContrato(id, c, avisos);
      if (!c.contrato) { avisos.push(aviso('error', 'C-CAMPO', 'componentes/' + id + '/' + id + '.contrato.json', '', 'Falta el contrato')); return; }
      validarContrato(id, c.contrato, tokens, avisos);
      PLATAFORMAS.forEach(function (p) {
        var estado = c.contrato.meta && c.contrato.meta.platforms ? c.contrato.meta.platforms[p] : null;
        if (c[p] && estado === 'not-applicable') avisos.push(aviso('error', 'C-PLATAFORMA', 'componentes/' + id + '/' + id + '.' + p + '.md', '', 'El contrato dice que el componente no aplica en ' + NOMBRE_PLATAFORMA[p] + ': este fichero sobra'));
        else if (c[p]) validarPlataforma(id, p, c[p], c.contrato, avisos);
        else if (estado && estado !== 'planned' && estado !== 'not-applicable') avisos.push(aviso('error', 'C-PLATAFORMA', 'componentes/' + id + '/' + id + '.' + p + '.md', '', 'El contrato dice «' + estado + '» para ' + NOMBRE_PLATAFORMA[p] + ' y falta su fichero'));
      });
    });
    // Un hijo (partOf): su padre existe y no es a su vez hijo de otro. Un solo nivel (13/11/2026)
    Object.keys(componentes).sort().forEach(function (id) {
      var m = componentes[id].contrato && componentes[id].contrato.meta, f = 'componentes/' + id + '/' + id + '.contrato.json';
      if (!m || !m.partOf || typeof m.partOf !== 'string') return;
      var padre = componentes[m.partOf], mp = padre && padre.contrato && padre.contrato.meta;
      if (m.partOf === id) avisos.push(aviso('error', 'C-PADRE', f, 'partOf', 'Un componente no puede ser parte de sí mismo'));
      else if (!mp) avisos.push(aviso('error', 'C-PADRE', f, 'partOf', 'partOf nombra «' + m.partOf + '», que no es un componente de la fuente'));
      else if (mp.partOf) avisos.push(aviso('error', 'C-PADRE', f, 'partOf', '«' + m.partOf + '» es a su vez parte de «' + mp.partOf + '»: un solo nivel'));
    });
    // Un componente tipográfico (category typography) no lleva tokens de componente: su aspecto es un estilo typography.*. Todo otro
    // componente, sí. Excepción C del plan del texto, 13/11/2026; ver «Un componente tipográfico» en la norma
    Object.keys(componentes).sort().forEach(function (id) {
      var m = componentes[id].contrato && componentes[id].contrato.meta; if (!m) return;
      var f = 'componentes/' + id + '/' + id + '.contrato.json', conTokens = !!ficheros['tokens/componentes/' + id + '.tokens.json'];
      if (m.category === 'typography' && conTokens) avisos.push(aviso('error', 'C-TIPOGRAFIA', f, 'category', 'Un componente tipográfico no lleva tokens de componente: su aspecto es un estilo typography.*'));
      // Lo que pinta un proveedor en todas sus plataformas (norma 1.6.0) tampoco: sus valores van en «Configuración del proveedor»
      if (deProveedorEnTodas(m) && conTokens) avisos.push(aviso('error', 'C-PROVEEDOR', 'tokens/componentes/' + id + '.tokens.json', '', 'Lo pinta un proveedor en todas sus plataformas (vendorRendered): no lleva tokens de componente; sus valores van en «Configuración del proveedor»'));
      if (m.category !== 'typography' && !conTokens && !deProveedorEnTodas(m)) avisos.push(aviso('error', 'C-TIPOGRAFIA', f, 'category', 'Falta tokens/componentes/' + id + '.tokens.json: solo un componente tipográfico va sin tokens de componente'));
    });
    Object.keys(patterns).sort().forEach(function (id) { validarPattern(id, patterns[id], componentes, avisos, patterns); });
    Object.keys(paginas).sort().forEach(function (r) { validarPagina(r, paginas[r], tokens, avisos); });
    return { tokens: tokens, temas: temas, componentes: componentes, patterns: patterns, normaPattern: normaPattern, paginas: paginas, norma: norma, nomenclatura: nomenclatura, plantillaSpec: plantillaSpec, avisos: avisos,
      errores: avisos.filter(function (a) { return a.gravedad === 'error'; }).length,
      advertencias: avisos.filter(function (a) { return a.gravedad === 'aviso'; }).length };
  }

  // ---------------------------------------------------------------- HTML
  // Estructura igual a la documentación anterior (cabecera, menú, ficha con vista previa y pestañas), pero
  // con todo lo que se ve leído de los ficheros. La vista previa la pinta Pagina.html con los tokens que
  // van en el bloque de datos (#datos), nunca con valores escritos en el site.
  function valorHtml(t, unidad) {
    if (t.error) return '<span class="malo">' + esc(t.error === 'rota' ? 'referencia rota' : 'sin resolver') + '</span>';
    var v = t.final;
    if (t.tipo === 'color') {
      var hex = v.hex || '';
      return '<span class="muestra" style="background:' + esc(rgbaDe(v)) + '"></span><code>' + esc(hex) + (v.alpha !== undefined && v.alpha < 1 ? ' · ' + esc(v.alpha) : '') + '</code>';
    }
    if (t.tipo === 'dimension') return '<code>' + esc(v.value) + ' ' + esc(unidad && v.unit === 'px' ? unidad : v.unit) + '</code>';
    if (t.tipo === 'fontFamily') return '<code>' + esc(Array.isArray(v) ? v.join(', ') : v) + '</code>';
    if (t.tipo === 'duration' || t.tipo === 'cubicBezier') return '<code>' + esc(valorCss(t)) + '</code>';
    if (t.tipo === 'shadow') return '<code>' + esc(sombraCss(v)) + '</code>';
    if (t.tipo === 'typography' && esObjeto(v)) return '<code>' + esc(pxDe(v.fontSize) + ' px · ' + pesoDe(v.fontWeight) + ' · ' + v.lineHeight) + '</code>';
    return '<code>' + esc(typeof v === 'object' ? JSON.stringify(v) : v) + '</code>';
  }
  // Valores para pintar con CSS en línea: solo salen números y hex validados, nunca texto tal cual de los ficheros.
  function num(v) { return typeof v === 'number' && isFinite(v) ? v : 0; }
  function pxDe(d) { return esObjeto(d) ? num(d.value) * (d.unit === 'rem' ? 16 : 1) : 0; }
  function pesoDe(w) { return typeof w === 'number' ? num(w) : (PESOS[w] || 400); }
  function hexDe(c) { return esObjeto(c) && /^#[0-9a-fA-F]{6}$/.test(c.hex || '') ? c.hex : null; }
  function rgbaDe(c) {
    var hx = hexDe(c); if (!hx) return 'transparent';
    var a = typeof c.alpha === 'number' && c.alpha >= 0 && c.alpha < 1 ? c.alpha : null;
    if (a === null) return hx;
    return 'rgba(' + [1, 3, 5].map(function (i) { return parseInt(hx.substr(i, 2), 16); }).join(', ') + ', ' + a + ')';
  }
  function familiaCss(f) {
    return (Array.isArray(f) ? f : [f]).map(function (x) { var n = String(x).replace(/[^A-Za-z0-9 .\-_]/g, '').trim(); return /^(serif|sans-serif|monospace|system-ui)$/.test(n) ? n : "'" + n + "'"; }).join(', ');
  }
  function sombraCss(v) {
    return (Array.isArray(v) ? v : [v]).filter(esObjeto).map(function (c) {
      return (c.inset === true ? 'inset ' : '') + [c.offsetX, c.offsetY, c.blur, c.spread].map(function (d) { return pxDe(d) + 'px'; }).join(' ') + ' ' + rgbaDe(c.color);
    }).join(', ');
  }
  function valorCss(t) {
    var v = t.final;
    if (t.tipo === 'color') return rgbaDe(v);
    if (t.tipo === 'dimension') return num(v.value) + (v.unit === 'rem' ? 'rem' : 'px');
    if (t.tipo === 'number') return String(num(v));
    if (t.tipo === 'fontWeight') return String(pesoDe(v));
    if (t.tipo === 'fontFamily') return familiaCss(v);
    if (t.tipo === 'shadow') return sombraCss(v);
    if (t.tipo === 'duration') return num(v.value) + (v.unit === 's' ? 's' : 'ms');
    if (t.tipo === 'cubicBezier') return 'cubic-bezier(' + v.map(num).join(', ') + ')';
    return null;
  }
  function avisosDe(modelo, filtro) { return modelo.avisos.filter(filtro); }
  function marcas(lista) {
    return lista.map(function (a) { return '<span class="marca ' + (a.gravedad === 'error' ? 'm-error' : 'm-aviso') + '" title="' + esc(a.mensaje) + '">' + esc(a.codigo) + '</span>'; }).join(' ');
  }
  // Los primitivos no cambian con el tema: una tabla solo de primitivos no lleva columna de tema
  function temasDe(modelo, claves) {
    var alguno = claves.some(function (k) { return modelo.tokens[k] && modelo.tokens[k].nivel !== 'primitivo'; });
    return alguno ? Object.keys(modelo.temas || {}).sort().map(function (id) { return modelo.temas[id]; }) : [];
  }
  function cabeceraTemas(temas) { return temas.map(function (t) { return '<th>' + esc(t.nombre) + '</th>'; }).join(''); }
  function celdasTema(temas, k) { return temas.map(function (t) { return '<td>' + (t.tokens[k] ? valorHtml(t.tokens[k]) : '—') + '</td>'; }).join(''); }
  function tablaTokens(modelo, claves) {
    if (!claves.length) return '<p class="vacio">No hay tokens.</p>';
    var temas = temasDe(modelo, claves);
    return '<div class="tabla"><table><thead><tr><th>Token</th><th>Tipo</th><th>Valor</th>' + cabeceraTemas(temas) + '<th>Referencia</th><th>Descripción</th><th>Avisos</th></tr></thead><tbody>' +
      claves.map(function (k) {
        var t = modelo.tokens[k];
        return '<tr><td><code>' + esc(k) + '</code></td><td>' + esc(t.tipo || '—') + '</td><td>' + valorHtml(t) + '</td>' + celdasTema(temas, k) + '<td>' +
          (t.cadena && t.cadena.length ? t.cadena.map(function (c) { return '<code>' + esc(c) + '</code>'; }).join(' → ') : '—') + '</td><td>' + esc(t.descripcion) + '</td><td>' +
          marcas(avisosDe(modelo, function (a) { return a.donde === k && a.archivo === t.archivo; })) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }
  function seccion(ruta, titulo, migas, cuerpo, clase) {
    return '<section class="ruta' + (clase ? ' ' + clase : '') + '" data-ruta="' + esc(ruta) + '" data-titulo="' + esc(titulo) + '" hidden>' +
      (migas ? '<nav class="migas">' + migas + '</nav>' : '') + cuerpo + '</section>';
  }
  function titulo(t) { return '<h1>' + esc(t) + '</h1>'; }
  function enlace(ruta, txt) { return '<a href="#' + esc(ruta) + '">' + esc(txt) + '</a>'; }
  // Una miga sin ruta es texto, no un enlace a «#» (que llevaba a Inicio; F1 del rediseño, 15/11/2026)
  function migas(lista) { return lista.map(function (x, i) { return i === lista.length - 1 || !x[0] ? '<span>' + esc(x[1]) + '</span>' : enlace(x[0], x[1]); }).join('<span class="sep">›</span>'); }
  // El motivo de una plataforma que no aplica (norma 1.1.0)
  function motivoSistema(m, p) { return m && esObjeto(m.systemRendered) && m.systemRendered[p] ? String(m.systemRendered[p]) : ''; }
  function motivoProveedor(m, p) { return m && esObjeto(m.vendorRendered) && m.vendorRendered[p] ? String(m.vendorRendered[p]) : ''; }
  // Los ajustes del panel del proveedor (norma 1.6.0), de la tabla «Configuración del proveedor» de cada plataforma: { android: { ajuste:
  // valor } }, sin las comillas invertidas. La vista previa de un componente que pinta un proveedor los lee de aquí: no tiene tokens
  function ajustesProveedor(c) {
    var r = {};
    PLATAFORMAS.forEach(function (p) {
      var s = String((c && c[p] && c[p].cuerpo) || '').match(SECCION_PROVEEDOR); if (!s) return;
      var a = {};
      s[0].split('\n').filter(function (l) { return /^\|/.test(l); }).slice(2).forEach(function (l) {
        var cs = l.replace(/\\\|/g, '¦').split('|').slice(1, -1).map(function (x) { return x.trim().replace(/`/g, ''); });
        if (cs.length >= 2 && cs[0]) a[cs[0]] = cs[1];
      });
      r[p] = a;
    });
    return r;
  }
  function motivoNoAplica(m, p) { return m && m.platforms && m.platforms[p] === 'not-applicable' && esObjeto(m.notApplicable) && m.notApplicable[p] ? String(m.notApplicable[p]) : ''; }
  function estadoHtml(e) { return '<span class="estado e-' + esc(e) + '">' + esc(NOMBRE_ESTADO[e] || e || '—') + '</span>'; }

  // Rutas de la ficha, como en la documentación anterior: #/components/web/<tec>/<id> y #/components/app/<plat>/<tec>/<id>
  function rutaFicha(id, plat, tec) { return plat === 'web' ? '/components/web/' + tec + '/' + id : '/components/app/' + plat + '/' + tec + '/' + id; }
  function tecnologias(c, plat) { var m = c[plat] && c[plat].meta; return m && esObjeto(m.technologies) ? m.technologies : {}; }
  function nombreTec(tec, x) { return (x && x.name) || tec; }

  // Un .md en secciones «## …» (los ### quedan dentro de su sección). Lo que va antes del primer ## es la introducción.
  function secciones(md) {
    var res = { intro: '', lista: [] }, actual = null, enCodigo = false;
    String(md || '').replace(/^\s*#\s+[^\n]*\n/, '').split(/\r?\n/).forEach(function (l) {
      if (/^```/.test(l)) enCodigo = !enCodigo;
      var m = !enCodigo && l.match(/^##\s+(.*)$/);
      if (m) { actual = { titulo: m[1].trim(), cuerpo: [] }; res.lista.push(actual); return; }
      if (actual) actual.cuerpo.push(l); else res.intro += l + '\n';
    });
    res.lista.forEach(function (s) { s.cuerpo = s.cuerpo.join('\n'); });
    return res;
  }
  function claveSeccion(t) { return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim(); }
  function bloque(t, md) { return '<h3>' + inline(t) + '</h3><div class="md">' + markdown(md) + '</div>'; }

  function tablaMedidas(modelo, id, plat) {
    var pref = id + '.size.', tams = {}, props = [];
    Object.keys(modelo.tokens).forEach(function (k) {
      if (k.indexOf(pref) !== 0) return;
      var partes = k.slice(pref.length).split('.');
      if (partes.length !== 2) return;
      (tams[partes[0]] = tams[partes[0]] || {})[partes[1]] = modelo.tokens[k];
      if (props.indexOf(partes[1]) < 0) props.push(partes[1]);
    });
    var nombres = Object.keys(tams);
    if (!nombres.length) return '';
    return '<p class="nota">Generadas de los tokens <code>' + esc(pref) + '*</code>. En ' + esc(NOMBRE_PLATAFORMA[plat]) +
      ', 1 px del token equivale a 1 ' + esc(UNIDAD_PLATAFORMA[plat]) + ' (DTCG 8.2.1)' + (plat === 'android' ? '; los tamaños de letra, en sp, para que respeten el tamaño de letra del usuario' : '') + '.</p><div class="tabla"><table><thead><tr><th>Tamaño</th>' +
      props.map(function (p) { return '<th>' + esc(p) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      nombres.map(function (n) { return '<tr><td><code>' + esc(n) + '</code></td>' + props.map(function (p) { var t = tams[n][p]; return '<td>' + (t ? valorHtml(t, unidadDe(plat, p)) : '—') + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table></div>';
  }
  // En Android el texto va en sp (escala con el tamaño de letra del usuario); el resto, en dp.
  function unidadDe(plat, prop) { return plat === 'android' && /font/.test(prop) ? 'sp' : UNIDAD_PLATAFORMA[plat]; }

  function tablaParte(lista) {
    if (!lista.length) return '<p class="vacio">Sin propiedades.</p>';
    return '<div class="tabla"><table><thead><tr><th>Propiedad</th><th>Tipo</th><th>Por defecto</th><th>Obligatoria</th><th>Descripción</th></tr></thead><tbody>' +
      lista.map(function (p) {
        p = esObjeto(p) ? p : {};
        var tipo = p.type === 'enum' && Array.isArray(p.values) ? p.values.map(function (v) { return '<code>' + esc(v) + '</code>'; }).join(' · ') : '<code>' + esc(p.type) + '</code>' + (p.type === 'event' && p.payload ? ' · lleva <code>' + esc(p.payload) + '</code>' : '') + (p.type === 'list' ? ' de <code>' + esc(p.items) + '</code>' : '');
        return '<tr><td><code>' + esc(p.name) + '</code></td><td>' + tipo + '</td><td>' + (p.default !== undefined ? '<code>' + esc(Array.isArray(p.default) ? JSON.stringify(p.default) : p.default) + '</code>' : '—') + '</td><td>' + (p.required ? 'Sí' : 'No') + '</td><td>' + esc(p.description) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }
  // ---------------------------------------------------------------- ficha (03/11/2026)
  // Cabecera (migas, nombre, plataforma, descripción, versión) y siete pestañas en este orden en web y en app:
  // Uso · Anatomía · Props · Contrato · Accesibilidad · Código · Ciclo de vida. Cada pestaña tiene a la derecha una columna fija
  // «En esta página» con sus secciones; sus botones desplazan la página (no usan «#»: el site enruta por el hash).
  //
  // Bloques ```ejemplo dentro de una sección del contrato: una línea por botón, «<variante> [opciones]: <texto>».
  // Opciones: un tamaño de config.size, un estado (hover, press, focus, disabled) y loading, startIcon, endIcon.
  var ESTADOS_EJEMPLO = ['hover', 'press', 'focus', 'disabled'], BANDERAS_EJEMPLO = ['loading', 'brand', 'brand-navy', 'startIcon', 'endIcon', 'icon', 'title', 'close', 'link', 'helper', 'required', 'clearable', 'counter', 'vertical', 'inset-start', 'inset-both', 'action', 'arrows', 'swatch', 'count', 'showValue', 'selected', 'description', 'status', 'header', 'actions', 'pressable', 'progress', 'align-start', 'align-end', 'no-arrow', 'label', 'submit', 'stacked', 'swatchImage', 'plain', 'discount', 'avatar', 'image', 'overline', 'trailingText', 'divider', 'checked', 'selection', 'pagination', 'showMarks', 'showLimits', 'price', 'sale', 'soldOut', 'search', 'location', 'seeAll', 'autoplay', 'pausable', 'ended', 'pin', 'countdown', 'three-actions', 'filled'];
  // Las partes que la vista previa sabe señalar en «## Anatomía» («1. **Nombre** (`clave`): …»)
  var PARTES_VISTA = ['text', 'container', 'leading-icon', 'label', 'trailing-icon', 'loading-indicator', 'status-icon', 'title', 'message', 'link', 'close', 'box', 'checkmark', 'indeterminate-mark', 'helper-text', 'error-text', 'control', 'dot', 'legend', 'options', 'parent-checkbox', 'required-indicator', 'prefix', 'value', 'suffix', 'clear-button', 'password-toggle', 'counter', 'expand-icon', 'list', 'check-icon', 'decrement-button', 'increment-button', 'warning-text', 'items', 'separator', 'header', 'panel', 'line', 'track', 'thumb', 'cells', 'cell', 'arrow', 'action', 'color-swatch', 'image-swatch', 'remove-icon', 'fill', 'stop-indicator', 'shape', 'links', 'current-page', 'icon', 'scrim', 'description', 'content', 'actions', 'steps', 'indicator', 'number', 'connector', 'image', 'placeholder-icon', 'initials', 'status-indicator', 'body', 'progress', 'submit-button', 'previous', 'next', 'calendar-button', 'calendar', 'month', 'weekdays', 'day', 'today', 'selected-day', 'anchor', 'price', 'max-price', 'previous-price', 'discount', 'leading', 'overline', 'trailing-text', 'trailing-control', 'handle', 'destinations', 'ellipsis', 'caption', 'select-all', 'empty-message', 'footer', 'range', 'pagination', 'sort-indicator', 'select-row', 'row-header', 'term', 'illustration', 'primary-action', 'secondary-action', 'end-thumb', 'tick-marks', 'min-label', 'max-label', 'sold-out-text', 'sold-out-line', 'back', 'logo', 'search', 'location', 'see-all', 'slides', 'pause', 'page-indicator', 'unit', 'unit-label', 'ended-text', 'ring', 'cover', 'pin', 'countdown', 'detail'];
  function valoresConfig(meta, nombre) { var p = ((meta && meta.config) || []).filter(function (x) { return x && x.name === nombre; })[0]; return (p && p.values) || []; }
  // Las variantes de la vista previa: las de config.variant o, si no tiene, las situaciones de GRUPOS_VISTA
  function variantesVista(meta) { var v = valoresConfig(meta, 'variant'); return v.length ? v : Object.keys(GRUPOS_VISTA[meta && meta.id] || {}); }
  // Separa los bloques ```ejemplo del resto del Markdown de una sección
  function ejemplosDe(md) {
    var bloques = [], resto = [], actual = null;
    String(md || '').split(/\r?\n/).forEach(function (l) {
      if (actual === null && /^```ejemplo\s*$/.test(l)) { actual = []; return; }
      if (actual !== null && /^```\s*$/.test(l)) { bloques.push(actual); actual = null; return; }
      if (actual !== null) { if (l.trim()) actual.push(l.trim()); } else resto.push(l);
    });
    if (actual !== null) bloques.push(actual);
    return { bloques: bloques, texto: resto.join('\n') };
  }
  // «primary sm startIcon: Guardar» → { variant, size, estado, loading, startIcon, endIcon, texto } o { error }
  function lineaEjemplo(l, meta) {
    var m = l.match(/^([A-Za-z0-9-]+(?:\s+[A-Za-z0-9-]+)*)\s*:\s*(.+)$/);
    if (!m) return { error: '«' + l + '»: cada línea es «variante [opciones]: texto»' };
    var pal = m[1].split(/\s+/), vars = variantesVista(meta), tams = valoresConfig(meta, 'size');
    var f = { variant: pal[0], texto: m[2].trim() };
    if (vars.indexOf(pal[0]) < 0) return { error: '«' + pal[0] + '» no es una variante de config.variant' + (valoresConfig(meta, 'variant').length ? '' : ' ni una situación de GRUPOS_VISTA') + ' (' + vars.join(', ') + ')' };
    for (var i = 1; i < pal.length; i++) {
      var o = pal[i];
      if (tams.indexOf(o) >= 0) f.size = o;
      else if (ESTADOS_EJEMPLO.indexOf(o) >= 0) f.estado = o;
      else if (BANDERAS_EJEMPLO.indexOf(o) >= 0) f[o] = true;
      else return { error: '«' + o + '» no es un tamaño, un estado (' + ESTADOS_EJEMPLO.join(', ') + ') ni ' + BANDERAS_EJEMPLO.join(', ') };
    }
    return f;
  }
  // «## Anatomía»: los elementos numerados de la lista
  function partesAnatomia(md) {
    var items = [], resto = [], ultimaFueItem = false;
    String(md || '').split(/\r?\n/).forEach(function (l) {
      var era = ultimaFueItem; ultimaFueItem = false;
      var m = l.match(/^\s*\d+\.\s+\*\*(.+?)\*\*\s*(?:\(`([^`]+)`\))?\s*[:—–-]?\s*(.*)$/);
      if (m) { items.push({ nombre: m[1], clave: m[2] || '', texto: m[3] }); ultimaFueItem = true; return; }
      // Una línea sangrada justo después de un elemento lo continúa
      if (items.length && /^\s+\S/.test(l) && era) { items[items.length - 1].texto += ' ' + l.trim(); ultimaFueItem = true; return; }
      resto.push(l);
    });
    return { items: items, texto: resto.join('\n') };
  }
  function validarCuerpoContrato(f, cuerpo, meta, avisos) {
    secciones(cuerpo).lista.forEach(function (s) {
      ejemplosDe(s.cuerpo).bloques.forEach(function (b) {
        if (!b.length) avisos.push(aviso('error', 'C-EJEMPLO', f, '## ' + s.titulo, 'Bloque ```ejemplo vacío'));
        // El texto de un ejemplo es la etiqueta que se pinta: no pasa del maxWords de data.label (Select, 13/11/2026: «Motivo de la
        // devolución», 4 palabras con maxWords 3, pasó sin aviso). «Cuándo no usarlo» enseña a propósito lo que no se hace
        var maxW = (meta && Array.isArray(meta.data) ? meta.data : []).filter(function (d) { return d && d.name === 'label' && d.maxWords; }).map(function (d) { return d.maxWords; })[0];
        var anti = /^cu[aá]ndo no/i.test(String(s.titulo || ''));
        b.forEach(function (l) { var x = lineaEjemplo(l, meta); if (x.error) avisos.push(aviso('error', 'C-EJEMPLO', f, '## ' + s.titulo, x.error));
          else if (maxW && !anti && String(x.texto).split(/\s+/).filter(Boolean).length > maxW) avisos.push(aviso('error', 'C-EJEMPLO', f, '## ' + s.titulo, '«' + x.texto + '» pasa de ' + maxW + ' palabras: es la etiqueta, y data.label admite como mucho ' + maxW)); });
      });
      if (claveSeccion(s.titulo) === 'anatomia') {
        var itemsA = partesAnatomia(s.cuerpo).items, delContrato = Array.isArray(meta && meta.anatomy) ? meta.anatomy.map(function (a) { return a && a.name; }) : null;
        itemsA.forEach(function (it) {
          if (it.clave && PARTES_VISTA.indexOf(it.clave) < 0) avisos.push(aviso('error', 'C-ANATOMIA', f, '## Anatomía · ' + it.nombre, 'La parte «' + it.clave + '» no la sabe señalar la vista previa: ' + PARTES_VISTA.join(', ')));
          if (delContrato && it.clave && delContrato.indexOf(it.clave) < 0) avisos.push(aviso('error', 'C-ANATOMIA', f, '## Anatomía · ' + it.nombre, 'La parte «' + it.clave + '» no está en anatomy del contrato'));
        });
        if (delContrato) delContrato.forEach(function (n) { if (n && !itemsA.some(function (it) { return it.clave === n; })) avisos.push(aviso('error', 'C-ANATOMIA', f, '## Anatomía', 'La parte «' + n + '» de anatomy no está en la guía')); });
      }
    });
  }

  function slug(t) { return claveSeccion(t).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  // Un lienzo que pinta botones con los tokens (lo hace Pagina.html). marcas: claves de partes, en el orden de la anatomía.
  function lienzo(id, plat, items, opc) {
    opc = opc || {};
    var div = '<div class="vp-fijo' + (opc.clase ? ' ' + opc.clase : '') + '" data-vp-fijo="' + esc(id) + '" data-plat="' + esc(plat) + '" data-items="' + esc(JSON.stringify(items)) + '"' +
      (opc.marcas ? ' data-marcas="' + esc(JSON.stringify(opc.marcas)) + '"' : '') + '></div>';
    // Con «movil», el cliente lo enmarca en el móvil cuando quien lee elige Android o iOS (Pagina.html, enmarcar; F4, 15/11/2026)
    return opc.movil ? '<div class="vp-plat">' + div + '</div>' : div;
  }
  function itemsDe(bloques, meta) { return [].concat.apply([], bloques).map(function (l) { return lineaEjemplo(l, meta); }).filter(function (x) { return !x.error; }); }
  // «En esta página» (F1 del rediseño, 15/11/2026): el mismo índice en las fichas y en las páginas. En pantalla ancha va a la
  // derecha y resalta la sección en la que se está (Pagina.html, espiarIndice); en estrecha, desplegable encima del texto.
  function navIndice(items) {
    return '<nav class="en-pagina" aria-label="En esta página"><details class="ep" open><summary>En esta página</summary>' + items.map(function (x) {
      return '<button type="button" data-ir="' + esc(x.id) + '"' + (x.solo ? ' data-solo-' + x.solo[0] + '="' + esc(x.solo[1].join(' ')) + '"' : '') + '>' + esc(x.texto) + '</button>';
    }).join('') + '</details></nav>';
  }
  function sinEtiquetas(h) { return String(h).replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'"); }
  // A los h2 y h3 de un HTML les pone id (únicos, con el prefijo de la ruta) y, si hay dos o más h2, monta la rejilla con el índice.
  function conIndice(pref, html) {
    var usados = {}, items = [];
    var con = String(html).replace(/<h([23])>([\s\S]*?)<\/h\1>/g, function (_, n, dentro) {
      var base = pref + '-' + (slug(sinEtiquetas(dentro)) || 'seccion'), id = base, k = 2;
      while (usados[id]) id = base + '-' + (k++);
      usados[id] = true;
      if (n === '2') items.push({ id: id, texto: sinEtiquetas(dentro) });
      return '<h' + n + ' id="' + esc(id) + '" tabindex="-1">' + dentro + '</h' + n + '>';
    });
    return items.length < 2 ? con : '<div class="pag-rejilla"><div class="pag-cuerpo">' + con + '</div>' + navIndice(items) + '</div>';
  }
  function subirTitulos(html) { return html.replace(/<(\/?)h([3-5])>/g, function (_, c, n) { return '<' + c + 'h' + (Number(n) - 1) + '>'; }); }
  function panelHtml(pref, clave, nombre, secs, i) {
    secs = secs.filter(function (s) { return s && (s.html || s.titulo); });
    var cuerpo = secs.map(function (s) {
      var x = (s.titulo ? '<h2 id="' + esc(pref + '-' + clave + '-' + slug(s.titulo)) + '" tabindex="-1">' + esc(s.titulo) + '</h2>' : '') + (s.html || '');
      return s.solo ? solo(s.solo[0], s.solo[1], x) : x;
    }).join('');
    var indice = secs.filter(function (s) { return s.titulo; });
    return '<div class="panel" role="tabpanel" id="' + esc(pref + '-panel-' + clave) + '" aria-labelledby="' + esc(pref + '-tab-' + clave) + '" data-panel="' + esc(clave) + '"' + (i ? ' hidden' : '') + '>' +
      '<div class="panel-rejilla"><div class="panel-cuerpo">' + (cuerpo || '<p class="vacio">Sin contenido.</p>') + '</div>' +
      (indice.length ? navIndice(indice.map(function (s) { return { id: pref + '-' + clave + '-' + slug(s.titulo), texto: s.titulo, solo: s.solo }; })) : '') + '</div></div>';
  }
  function tokensYExportar(modelo, id) {
    var claves = Object.keys(modelo.tokens).filter(function (k) { return k.indexOf(id + '.') === 0; });
    var h = '<ul class="tokens-lista">' + claves.map(function (k) {
      var t = modelo.tokens[k];
      return '<li><code class="tk">' + esc(k) + '</code><span class="tv">' + valorHtml(t) + (t.cadena || []).map(function (c) { return '<span class="cad">→ ' + esc(c) + '</span>'; }).join('') + '</span></li>';
    }).join('') + '</ul>';
    // valorCss: con el alfa, las duraciones, las curvas, la familia y el peso (antes solo hex y medidas)
    var css = ':root {\n' + claves.map(function (k) {
      var t = modelo.tokens[k], v = t.error ? null : valorCss(t);
      return v === null ? null : '  --' + k.replace(/\./g, '-') + ': ' + v + ';' + (t.cadena && t.cadena.length ? ' /* ' + t.cadena.join(' → ') + ' */' : '');
    }).filter(function (x) { return x !== null; }).join('\n') + '\n}';
    return h + '<div class="exportar"><div class="exp-cab"><h3>Exportar como CSS</h3><button type="button" class="copiar" data-copiar>Copiar</button></div><pre tabindex="0"><code>' + esc(css) + '</code></pre></div>';
  }
  // Código de una plataforma con varias tecnologías: «### <Tecnología> · <tema>» se queda solo en la ficha de esa tecnología
  function codigoDeTec(md, tec, x) {
    var partes = String(md || '').split(/^(?=### )/m), cab = [], subs = [];
    partes.forEach(function (p) { if (/^### /.test(p)) subs.push(p); else cab.push(p); });
    var nombres = [claveSeccion(nombreTec(tec, x)), claveSeccion(tec)];
    var deTec = function (p) { var t = claveSeccion(p.split('\n')[0].replace(/^###\s+/, '')); return nombres.some(function (n) { return t === n || t.indexOf(n + ' · ') === 0; }); };
    var mias = subs.filter(deTec), conPrefijo = subs.filter(function (p) { return /^###\s+[^\n]* · /.test(p); });
    var elegidas = conPrefijo.length ? mias : subs;
    return { intro: cab.join(''), subs: elegidas.map(function (p) {
      var l = p.split('\n'), t = l[0].replace(/^###\s+/, '');
      return { titulo: conPrefijo.length ? t.replace(/^[^·]*·\s*/, '') : t, md: l.slice(1).join('\n') };
    }) };
  }

  // La API de un contrato, parte a parte, para la pestaña Props. La usa también la ficha del padre con cada hijo (partOf, 13/11/2026)
  function apiHtml(m) {
    var codigos = function (l) { return l && l.length ? l.map(function (x) { return '<code>' + esc(x) + '</code>'; }).join(' · ') : '—'; };
    var anatM = Array.isArray(m.anatomy) ? m.anatomy : [], acM = esObjeto(m.accessibility) ? m.accessibility : {};
    var tablaAnat = anatM.length ? '<div class="tabla"><table><thead><tr><th>Parte</th><th>Clase</th><th>Está</th><th>Interactiva</th><th>Descripción</th></tr></thead><tbody>' + anatM.map(function (a) {
      a = esObjeto(a) ? a : {};
      return '<tr><td><code>' + esc(a.name) + '</code></td><td><code>' + esc(a.kind) + '</code></td><td>' + (a.required ? 'Siempre' : a.presentWhen ? 'Con <code>' + esc(a.presentWhen) + '</code>' : 'Opcional') + '</td><td>' + (a.interactive ? 'Sí' : 'No') + '</td><td>' + esc(a.description) + '</td></tr>';
    }).join('') + '</tbody></table></div>' : '<p class="vacio">Sin anatomía.</p>';
    var tablaBind = Array.isArray(m.bindings) && m.bindings.length ? '<div class="tabla"><table><thead><tr><th>Valor</th><th>Tipo</th><th>Por defecto</th><th>Evento de cambio</th><th>Descripción</th></tr></thead><tbody>' + m.bindings.map(function (b) {
      b = esObjeto(b) ? b : {};
      return '<tr><td><code>' + esc(b.name) + '</code></td><td><code>' + esc(b.type) + '</code>' + (b.type === 'list' ? ' de <code>' + esc(b.items) + '</code>' : '') + '</td><td>' + (b.default !== undefined ? '<code>' + esc(Array.isArray(b.default) ? JSON.stringify(b.default) : b.default) + '</code>' : '—') + '</td><td><code>' + esc(b.changeEvent) + '</code></td><td>' + esc(b.description) + '</td></tr>';
    }).join('') + '</tbody></table></div>' : '<p class="vacio">Ninguno: la persona no cambia ningún valor que guarde quien lo usa.</p>';
    var interM = esObjeto(m.interactions) ? m.interactions : {};
    var tablaInter = Object.keys(interM).length ? '<div class="tabla"><table><thead><tr><th>Parte</th><th>Interacciones</th></tr></thead><tbody>' + Object.keys(interM).map(function (k) {
      return '<tr><td><code>' + esc(k) + '</code></td><td>' + codigos(interM[k]) + '</td></tr>';
    }).join('') + '</tbody></table></div>' : '<p class="vacio">Ninguna.</p>';
    var anula = (Array.isArray(m.state) ? m.state : []).filter(function (p) { return esObjeto(p) && Array.isArray(p.overrides); });
    var restr = Array.isArray(m.constraints) && m.constraints.length ? '<ul>' + m.constraints.map(function (c) { return '<li><strong>' + esc(c.severity) + '</strong> · ' + esc(c.message) + '</li>'; }).join('') + '</ul>' : '<p class="vacio">Ninguna.</p>';
    return '<h3>anatomy · cómo está hecho</h3>' + tablaAnat +
      '<h3>componentId · el identificador de la instancia</h3><p>' + esc(m.componentId && m.componentId.description) + (m.componentId && m.componentId.required ? ' <strong>Obligatorio.</strong>' : '') + '</p>' +
      '<h3>' + esc(NOMBRE_PARTE.data) + '</h3>' + tablaParte(listaDe(m, 'data') || []) +
      '<h3>bindings · lo que cambia la persona</h3>' + tablaBind +
      '<h3>' + esc(NOMBRE_PARTE.config) + '</h3>' + tablaParte(listaDe(m, 'config') || []) +
      '<h3>' + esc(NOMBRE_PARTE.state) + '</h3>' + tablaParte(listaDe(m, 'state') || []) +
      (anula.length ? '<p class="nota">Qué anula cada estado: ' + anula.map(function (p) { return '<code>' + esc(p.name) + '</code> → ' + codigos(p.overrides); }).join(' · ') + '</p>' : '') +
      '<h3>interactions · lo que pone la plataforma</h3>' + tablaInter +
      '<h3>' + esc(NOMBRE_PARTE.accessibility) + '</h3><p>Rol: ' + (acM.role ? '<code>' + esc(acM.role) + '</code>' : '—') + ' · Teclado: ' + codigos(acM.keyboard) + '</p>' + tablaParte(listaDe(m, 'accessibility') || []) +
      '<h3>' + esc(NOMBRE_PARTE.events) + '</h3>' + tablaParte(listaDe(m, 'events') || []) +
      (esObjeto(m.validation) ? '<h3>validation · cómo se valida</h3><p>Comprueba ' + codigos(m.validation.checks) + ' · al ' + esc(m.validation.showOn) + ' · activa <code>' + esc(m.validation.sets) + '</code> · explica <code>' + esc(m.validation.message) + '</code></p>' : '') +
      '<h3>constraints · reglas que comprueba una máquina</h3>' + restr;
  }
  // La ficha de un componente (F4 del rediseño, 15/11/2026): UNA por componente, con Web, Android e iOS dentro. El responsable del DSDD eligió «una
  // ficha, plataformas dentro». Lo común (guía, contrato, tokens y vistas previas) se pinta una vez; lo de una plataforma o una
  // tecnología va en un bloque data-solo-plat / data-solo-tec que Pagina.html enseña según lo que elija quien lee (y recuerda en
  // su navegador). Las vistas previas no dependen de la plataforma: el marco del móvil lo pone Pagina.html (enmarcar).
  var PESTANAS_FICHA = [['uso', 'Uso'], ['anatomia', 'Anatomía'], ['api', 'API'], ['accesibilidad', 'Accesibilidad'], ['codigo', 'Código'], ['historial', 'Historial']];
  // Las pestañas de antes de la F4 (direcciones guardadas con /pestaña): Props y Contrato son ahora API; Ciclo de vida, Historial
  var PESTANA_VIEJA = { props: 'api', contrato: 'api', ciclo: 'historial' };
  var NOMBRE_CATEGORIA = { actions: 'Acciones', inputs: 'Entradas', navigation: 'Navegación', feedback: 'Feedback', status: 'Estado', containers: 'Contenedores', typography: 'Tipografía' };
  function rutaComponente(id) { return '/componentes/' + id; }
  function combosDe(c) { var l = []; PLATAFORMAS.forEach(function (p) { Object.keys(tecnologias(c, p)).forEach(function (t) { l.push([p, t]); }); }); return l; }
  // Un bloque que solo se ve con esa plataforma ('plat': 'android') o tecnología ('tec': 'android/xml') elegida
  function solo(attr, valores, html) { return html ? '<div data-solo-' + attr + '="' + esc(valores.join(' ')) + '">' + html + '</div>' : ''; }
  // Las secciones de varias plataformas o tecnologías con el mismo título, juntas: un solo h2 y, dentro, el bloque de cada una.
  // Si no la tienen todas, la sección entera solo se ve con las que la tienen
  function juntar(attr, lista, todas) {
    var orden = [], por = {};
    lista.forEach(function (x) { if (!x || !x.html) return; if (!por[x.titulo]) { por[x.titulo] = []; orden.push(x.titulo); } por[x.titulo].push(x); });
    return orden.map(function (t) {
      var l = por[t], claves = l.map(function (x) { return x.clave; });
      return { titulo: t, html: l.map(function (x) { return solo(attr, [x.clave], x.html); }).join(''), solo: claves.length < todas.length ? [attr, claves] : null };
    });
  }
  function fichaHtml(modelo, id, lectura) {
    var c = modelo.componentes[id], m = (c.contrato && c.contrato.meta) || {};
    // Las vistas previas se generan una vez, como en web: el marco de cada app lo pone el cliente
    var plat = 'web', esWeb = true;
    var nombre = m.name || id, ruta = rutaComponente(id), pref = 'f' + slug(ruta), combos = combosDe(c);
    var platsCon = PLATAFORMAS.filter(function (p) { return Object.keys(tecnologias(c, p)).length; });
    var SP = {}; PLATAFORMAS.forEach(function (p) { SP[p] = secciones(c[p] ? c[p].cuerpo : ''); });
    var sp = SP.web, sc = secciones(c.contrato ? c.contrato.cuerpo : '');
    var de = function (s, clave) { return s.lista.filter(function (x) { return claveSeccion(x.titulo) === clave; })[0]; };
    var CONTRATO_SABIDAS = ['definicion', 'casos de uso', 'cuando usarlo', 'cuando no usarlo', 'variantes y jerarquias', 'anatomia', 'estados', 'accesibilidad', 'decisiones'];
    var PLATAFORMA_SABIDAS = ['estados', 'accesibilidad', 'codigo', 'ciclo de vida'];
    var variantes = variantesVista(m), tamano = ((m.config || []).filter(function (p) { return p && p.name === 'size'; })[0]) || {};

    // ---- Cabecera: categoría, nombre, versión del contrato, estado en cada plataforma, lo que se elige ver y el contrato descargable
    var fc = lectura && lectura.ficheros && c.contrato && lectura.ficheros[c.contrato.archivo];
    var h = '<div class="ficha-banda"><p class="ceja">' + esc(NOMBRE_CATEGORIA[m.category] || 'Otros') + '</p><div class="ficha-cab"><h1>' + esc(nombre) + '</h1></div>' +
      '<p class="intro">' + esc(m.description || '') + '</p><p class="meta-ficha">Contrato v' + esc(m.version || '—') + (fc && fc.modificado ? ' <span>Actualizado: ' + esc(fc.modificado) + '</span>' : '') +
      ' <button type="button" class="descargar" data-descargar="' + esc(String(c.contrato.archivo || id + '.contrato.json').split('/').pop()) + '">Descargar el contrato (JSON)</button>' +
      // El fichero en Drive (F8): por si el marco de Apps Script no deja descargar, y para verlo con su historial de versiones
      (fc && fc.id ? ' <a class="descargar" href="https://drive.google.com/file/d/' + esc(fc.id) + '/view" target="_blank" rel="noopener">Ver en Drive</a>' : '') + '</p>' +
      '<div class="estados-plat">' + PLATAFORMAS.map(function (p) {
        var t = tecnologias(c, p);
        var motivo = motivoNoAplica(m, p), sistema = motivoSistema(m, p), proveedor = motivoProveedor(m, p);
        return '<span class="ep-plat"><strong>' + esc(NOMBRE_PLATAFORMA[p]) + '</strong> ' + estadoHtml(m.platforms && m.platforms[p]) + (Object.keys(t).length ? ' <small>' + Object.keys(t).map(function (k) { return esc(nombreTec(k, t[k])); }).join(' · ') + '</small>' : '') +
          (motivo ? ' <small class="motivo-no-aplica">' + esc(motivo) + '</small>' : '') + (sistema ? ' <small class="motivo-no-aplica">Lo pinta el sistema: ' + esc(sistema) + '</small>' : '') +
          (proveedor ? ' <small class="motivo-no-aplica">Lo pinta el proveedor: ' + esc(proveedor) + '</small>' : '') + '</span>';
      }).join('') + '</div>';
    if (combos.length) h += '<div class="selector" role="group" aria-label="Plataforma y tecnología que se enseña"><span class="sel-rot">Ver en</span>' + combos.map(function (k) {
      var x = tecnologias(c, k[0])[k[1]] || {};
      return '<button type="button" class="sel-tec" data-elegir="' + esc(k[0] + '/' + k[1]) + '" aria-pressed="false">' + esc(NOMBRE_PLATAFORMA[k[0]] + ' · ' + nombreTec(k[1], x)) + '</button>';
    }).join('') + '</div>';
    var av = avisosDe(modelo, function (a) { return a.archivo.indexOf('componentes/' + id + '/') === 0 || a.archivo === 'tokens/componentes/' + id + '.tokens.json'; });
    if (av.length) h += '<p class="alerta">' + av.length + ' aviso(s) en los ficheros de este componente: ' + enlace('/fuente-de-verdad/validacion', 'ver la validación') + '</p>';

    // ---- Uso
    var def = de(sc, 'definicion'), defE = ejemplosDe(def ? def.cuerpo : '');
    var defItems = itemsDe(defE.bloques, m);
    // La cabecera enseña cada variante en su versión completa (COMPLETA)
    var uso = [{ html: lienzo(id, plat, variantes.map(function (v) { var it = { variant: v, texto: v }; Object.keys(COMPLETA[id] || {}).forEach(function (k) { it[k] = COMPLETA[id][k]; }); return it; }), { clase: 'vp-hero', movil: true }) },
      { titulo: 'Definición y propósito principal', html: '<div class="def-rejilla' + (defItems.length ? '' : ' sola') + '"><div class="md">' + markdown(defE.texto.trim() ? defE.texto : m.description || '') + '</div>' + (defItems.length ? lienzo(id, plat, defItems) : '') + '</div>' }];
    var casos = de(sc, 'casos de uso'), si = de(sc, 'cuando usarlo'), no = de(sc, 'cuando no usarlo');
    if (casos || si || no) {
      var tarjeta = function (s, clase, rotulo) {
        if (!s) return '';
        var e = ejemplosDe(s.cuerpo), it = itemsDe(e.bloques, m);
        return '<div class="caso ' + clase + '">' + (it.length ? lienzo(id, plat, it, { clase: 'vp-caso' }) : '') + '<p class="barra-caso">' + esc(rotulo) + '</p><div class="md">' + markdown(e.texto) + '</div></div>';
      };
      uso.push({ titulo: 'Casos de uso', html: (casos ? '<div class="md">' + markdown(casos.cuerpo) + '</div>' : '') + '<div class="casos">' + tarjeta(si, 'caso-si', 'Usar') + tarjeta(no, 'caso-no', 'No usar') + '</div>' });
    }
    var vj = de(sc, 'variantes y jerarquias');
    if (vj) { var vjE = ejemplosDe(vj.cuerpo), vjI = itemsDe(vjE.bloques, m); uso.push({ titulo: 'Variantes y jerarquías', html: (vjI.length ? lienzo(id, plat, vjI) : '') + '<div class="md">' + markdown(vjE.texto) + '</div>' }); }
    sc.lista.forEach(function (s) { if (CONTRATO_SABIDAS.indexOf(claveSeccion(s.titulo)) < 0) uso.push({ titulo: s.titulo, html: '<div class="md">' + markdown(s.cuerpo) + '</div>' }); });

    // ---- Anatomía: anatomía, propiedades (el área interactiva), estados y tokens
    var anat = de(sc, 'anatomia'), anatE = ejemplosDe(anat ? anat.cuerpo : ''), partes = partesAnatomia(anatE.texto);
    var anatomia = [];
    if (anat) {
      var marcas = partes.items.map(function (it) { return PARTES_VISTA.indexOf(it.clave) >= 0 ? it.clave : null; });
      var anI = itemsDe(anatE.bloques, m).slice(0, 1);
      anatomia.push({ titulo: 'Anatomía', html: (anI.length ? lienzo(id, plat, anI, { clase: 'vp-anatomia', marcas: marcas }) : '') +
        (partes.texto.trim() ? '<div class="md">' + markdown(partes.texto) + '</div>' : '') +
        (partes.items.length ? '<div class="tabla tabla-anat"><table><thead><tr><th>Elemento</th><th>Qué es</th></tr></thead><tbody>' + partes.items.map(function (it, i) {
          return '<tr><td>' + (i + 1) + '. ' + inline(it.nombre) + '</td><td>' + inline(it.texto) + '</td></tr>';
        }).join('') + '</tbody></table></div>' : '') });
    }
    var opts = function (lista, def) { return (lista || []).map(function (v) { return '<option' + (v === def ? ' selected' : '') + '>' + esc(v) + '</option>'; }).join(''); };
    var varCfg = (m.config || []).filter(function (p) { return p && p.name === 'variant'; })[0] || {};
    var juego = '<div class="vp vp-juego' + (esWeb ? '' : ' vp-app vp-' + plat) + '" data-vp="' + esc(id) + '" data-plat="' + esc(plat) + '">' +
      (esWeb ? '<div class="vp-lienzo"></div>' :
        '<div class="movil"><div class="movil-barra"><span>9:41</span></div><div class="movil-titulo">Pantalla de ejemplo</div><div class="vp-lienzo"></div><div class="movil-nav"><span>Inicio</span><span>Buscar</span><span>Perfil</span></div></div>' +
        '<p class="nota">Representación en HTML de cómo se ve en la app; las medidas son las ' + (deProveedorEnTodas(m) ? 'de la configuración del proveedor' : 'de sus tokens') + ', en ' + esc(UNIDAD_PLATAFORMA[plat]) + '.</p>') + '</div>' +
      '<form class="controles" data-controles="' + esc(id) + '">' +
      (varCfg.values ? '<label>Variante <select name="variant">' + opts(varCfg.values, varCfg.default) + '</select></label>' : '<label>' + (id === 'tooltip' || id === 'coachmark' ? 'Lado' : 'Situación') + ' <select name="variant">' + opts(variantes, variantes[0]) + '</select></label>') +
      (Object.keys(modelo.temas || {}).length ? '<label>Tema <select name="tema"><option value="">Coppel Light</option>' + Object.keys(modelo.temas).sort().map(function (t) { return '<option value="' + esc(t) + '">' + esc(modelo.temas[t].nombre) + '</option>'; }).join('') + '</select></label>' : '') +
      (m.category === 'typography' ? '</form>' :
      id === 'date-picker' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Estado <select name="estado">' + opts(['default', 'hover', 'focus', 'disabled'], 'default') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="required" checked><span></span> Obligatorio</label>' +
        '<label class="interruptor"><input type="checkbox" name="helper" checked><span></span> Texto de ayuda</label></form>' :
      id === 'selection-card' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Estado <select name="estado">' + opts(['default', 'hover', 'press', 'disabled', 'focus'], 'default') + '</select></label>' +
        '<label>Colocación <select name="layout">' + opts(valoresConfig(m, 'layout'), 'inline') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="icon" checked><span></span> Icono</label>' +
        '<label class="interruptor"><input type="checkbox" name="description" checked><span></span> Descripción</label>' +
        '<label class="interruptor"><input type="checkbox" name="helper" checked><span></span> Texto de ayuda</label></form>' :
      id === 'checkbox' || id === 'checkbox-group' || id === 'radio' || id === 'radio-group' || id === 'switch' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Estado <select name="estado">' + opts(['default', 'hover', 'press', 'disabled', 'focus'], 'default') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="helper" checked><span></span> Texto de ayuda</label></form>' :
      id === 'select' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Estado <select name="estado">' + opts(['default', 'hover', 'focus', 'disabled'], 'default') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="required" checked><span></span> Obligatorio</label>' +
        '<label class="interruptor"><input type="checkbox" name="helper" checked><span></span> Texto de ayuda</label></form>' :
      id === 'select-option' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Estado <select name="estado">' + opts(['default', 'hover', 'press', 'disabled'], 'default') + '</select></label></form>' :
      id === 'pin-field' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Estado <select name="estado">' + opts(['default', 'hover', 'focus', 'disabled'], 'default') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="helper" checked><span></span> Texto de ayuda</label></form>' :
      id === 'number-field' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Estado <select name="estado">' + opts(['default', 'hover', 'focus', 'disabled'], 'default') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="helper" checked><span></span> Texto de ayuda</label>' +
        '<label class="interruptor"><input type="checkbox" name="arrows"><span></span> Flechas a la derecha</label></form>' :
      id === 'search-field' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Estado <select name="estado">' + opts(['default', 'hover', 'focus', 'disabled'], 'default') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="label" checked><span></span> Etiqueta visible</label>' +
        '<label class="interruptor"><input type="checkbox" name="submitButton" checked><span></span> Botón de buscar</label></form>' :
      id === 'text-area' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Estado <select name="estado">' + opts(['default', 'hover', 'focus', 'disabled'], 'default') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="required" checked><span></span> Obligatorio</label>' +
        '<label class="interruptor"><input type="checkbox" name="helper" checked><span></span> Texto de ayuda</label>' +
        '<label class="interruptor"><input type="checkbox" name="counter" checked><span></span> Contador</label></form>' :
      id === 'text-field' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Estado <select name="estado">' + opts(['default', 'hover', 'focus', 'disabled'], 'default') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="required" checked><span></span> Obligatorio</label>' +
        '<label class="interruptor"><input type="checkbox" name="icon" checked><span></span> Icono</label>' +
        '<label class="interruptor"><input type="checkbox" name="clearable" checked><span></span> Borrar</label>' +
        '<label class="interruptor"><input type="checkbox" name="helper" checked><span></span> Texto de ayuda</label>' +
        '<label class="interruptor"><input type="checkbox" name="counter" checked><span></span> Contador</label></form>' :
      id === 'spinner' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label></form>' :
      id === 'accordion' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Estado <select name="estado">' + opts(['default', 'hover', 'press', 'focus', 'disabled'], 'default') + '</select></label></form>' :
      id === 'tooltip' ?
        '<label>Alineación <select name="align">' + opts(valoresConfig(m, 'align'), 'center') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="showArrow" checked><span></span> Flecha</label></form>' :
      id === 'coachmark' ?
        '<label>Alineación <select name="align">' + opts(valoresConfig(m, 'align'), 'start') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="description" checked><span></span> Descripción</label></form>' :
      id === 'card' ?
        '<label>Relleno <select name="size">' + opts(valoresConfig(m, 'padding'), 'md') + '</select></label>' +
        '<label>Estado <select name="estado">' + opts(['default', 'hover', 'press', 'focus', 'disabled'], 'default') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="header" checked><span></span> Cabecera</label>' +
        '<label class="interruptor"><input type="checkbox" name="actions" checked><span></span> Acciones</label>' +
        '<label class="interruptor"><input type="checkbox" name="pressable"><span></span> Se pulsa entera</label></form>' :
      id === 'avatar' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Disponibilidad <select name="status">' + opts(((m.state || []).filter(function (x) { return x && x.name === 'status'; })[0] || {}).values || [], 'available') + '</select></label></form>' :
      id === 'counter-badge' ?
        '<label>Colocación <select name="placement">' + opts(['anchored', 'inline'], 'anchored') + '</select></label>' +
        '<label>Cifra <select name="count">' + opts(['0', '1', '3', '12', '150'], '3') + '</select></label></form>' :
      id === 'price' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="discount" checked><span></span> Porcentaje de descuento</label>' +
        '<label class="interruptor"><input type="checkbox" name="negative"><span></span> Importe que resta (solo en regular)</label></form>' :
      id === 'list-item' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Estado <select name="estado">' + opts(['default', 'hover', 'press', 'focus', 'disabled'], 'default') + '</select></label>' +
        '<label>Inicio <select name="leading">' + opts(valoresConfig(m, 'leading'), 'icon') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="overline" checked><span></span> Texto superior</label>' +
        '<label class="interruptor"><input type="checkbox" name="description" checked><span></span> Descripción</label>' +
        '<label class="interruptor"><input type="checkbox" name="trailingText" checked><span></span> Texto final</label>' +
        '<label class="interruptor"><input type="checkbox" name="checked" checked><span></span> Marcada o encendida</label>' +
        '<label class="interruptor"><input type="checkbox" name="divider" checked><span></span> Separador</label></form>' :
      id === 'announcement-bar' ?
        '<label>Estado <select name="estado">' + opts(['default', 'hover', 'press', 'focus'], 'default') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="link" checked><span></span> Enlace (la franja se pulsa)</label></form>' :
      id === 'countdown' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Falta <select name="resta">' + opts(['2 días', '5 horas', '24 minutos', '45 segundos', '0'], '2 días') + '</select></label>' +
        '<label>Segundos <select name="seconds">' + opts(valoresConfig(m, 'seconds'), 'last-hour') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="pausable" checked><span></span> Pausa</label>' +
        '<label class="interruptor"><input type="checkbox" name="ended" checked><span></span> Texto del final (con 0)</label></form>' :
      id === 'carousel' ?
        '<label>Página actual <select name="pagina">' + opts(['1', '2', '3', '5'], '1') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="title" checked><span></span> Título</label>' +
        '<label class="interruptor"><input type="checkbox" name="seeAll" checked><span></span> Ver todo</label>' +
        '<label class="interruptor"><input type="checkbox" name="arrows" checked><span></span> Flechas</label>' +
        '<label class="interruptor"><input type="checkbox" name="autoplay" checked><span></span> Avance automático (solo single)</label>' +
        '<label class="interruptor"><input type="checkbox" name="paused"><span></span> Detenido por la persona</label></form>' :
      id === 'stories' ?
        '<label>Grupos vistos <select name="vistos">' + opts(['0', '2', '4'], '2') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="pin" checked><span></span> Estrella (grupos fijados)</label>' +
        '<label class="interruptor"><input type="checkbox" name="countdown"><span></span> Contador en el primer grupo</label>' +
        '<label class="interruptor"><input type="checkbox" name="title" checked><span></span> Título</label></form>' :
      id === 'floating-action-button' ?
        '<label>Estado <select name="estado">' + opts(['default', 'hover', 'press', 'focus'], 'default') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="collapsed"><span></span> Plegado (solo el extendido)</label></form>' :
      id === 'segmented-button' ?
        '<label>Segmento elegido <select name="elegido">' + opts(['1', '2', '3', '4'], '1') + '</select></label>' +
        '<label>Estado de un segmento sin elegir <select name="estado">' + opts(['default', 'hover', 'press', 'focus', 'disabled'], 'default') + '</select></label>' +
        '<label>Estado del elegido <select name="estadoElegido">' + opts(['default', 'hover', 'press', 'focus'], 'default') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="leading" checked><span></span> Icono delante (texto, detalle y énfasis)</label>' +
        '<label class="interruptor"><input type="checkbox" name="fullWidth"><span></span> Ancho completo</label>' +
        '<label class="interruptor"><input type="checkbox" name="telefono"><span></span> Ancho de teléfono (360: la etiqueta que no cabe va en dos líneas)</label></form>' :
      id === 'drawer' ?
        '<label class="interruptor"><input type="checkbox" name="title" checked><span></span> Título</label>' +
        '<label class="interruptor"><input type="checkbox" name="close" checked><span></span> Se puede cerrar</label>' +
        '<label class="interruptor"><input type="checkbox" name="actions" checked><span></span> Acciones</label></form>' :
      id === 'bottom-sheet' ?
        '<label class="interruptor"><input type="checkbox" name="title" checked><span></span> Título</label>' +
        '<label class="interruptor"><input type="checkbox" name="close" checked><span></span> Se puede cerrar</label>' +
        '<label class="interruptor"><input type="checkbox" name="actions" checked><span></span> Acciones</label></form>' :
      id === 'tabs' ?
        '<label>Pestaña elegida <select name="elegido">' + opts(['1', '2', '3'], '1') + '</select></label>' +
        '<label>Estado de una pestaña sin elegir <select name="estado">' + opts(['default', 'hover', 'press', 'focus'], 'default') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="count" checked><span></span> Contador en línea</label>' +
        '<label class="interruptor"><input type="checkbox" name="fullWidth"><span></span> Ancho completo</label></form>' :
      id === 'top-bar' ?
        '<label>Estado de la ciudad <select name="estado">' + opts(['default', 'hover', 'press', 'focus'], 'default') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="back" checked><span></span> Volver</label>' +
        '<label class="interruptor"><input type="checkbox" name="search" checked><span></span> Buscador en la segunda fila</label>' +
        '<label class="interruptor"><input type="checkbox" name="filled"><span></span> Buscador con texto</label>' +
        '<label class="interruptor"><input type="checkbox" name="three-actions"><span></span> Tercera acción</label>' +
        '<label class="interruptor"><input type="checkbox" name="location" checked><span></span> Ciudad de entrega</label></form>' :
      id === 'bottom-nav' ?
        '<label>Destino elegido <select name="elegido">' + opts(['1', '2', '3'], '1') + '</select></label>' +
        '<label>Estado de un destino sin elegir <select name="estado">' + opts(['default', 'hover', 'press', 'focus'], 'default') + '</select></label>' +
        '<label>Contador en Mi cuenta <select name="contador">' + opts(['none', 'dot', 'number'], 'dot') + '</select></label></form>' :
      id === 'pagination' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Página actual <select name="pagina">' + opts(['1', '4', '5', '17', '20'], '5') + '</select></label>' +
        '<label>Total de páginas <select name="total">' + opts(['5', '7', '20', '100'], '20') + '</select></label>' +
        '<label>Estado de un número <select name="estado">' + opts(['default', 'hover', 'press', 'focus', 'disabled'], 'default') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="fullWidth"><span></span> Ancho completo</label></form>' :
      id === 'table' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Orden de la fecha <select name="orden">' + opts(['descending', 'ascending', 'none'], 'descending') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="description" checked><span></span> Descripción</label>' +
        '<label class="interruptor"><input type="checkbox" name="selection" checked><span></span> Selección</label>' +
        '<label class="interruptor"><input type="checkbox" name="link" checked><span></span> Folio como enlace</label>' +
        '<label class="interruptor"><input type="checkbox" name="actions" checked><span></span> Acciones</label>' +
        '<label class="interruptor"><input type="checkbox" name="pagination" checked><span></span> Paginación</label>' +
        '<label class="interruptor"><input type="checkbox" name="stacked"><span></span> Vista del teléfono (apilada)</label></form>' :
      id === 'empty-state' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Caso <select name="caso">' + opts(['Tu carrito está vacío', 'No encontramos resultados para “tenis rojos”', 'No pudimos cargar tus pedidos', 'Aún no tienes notificaciones'], 'Tu carrito está vacío') + '</select></label>' +
        '<label>Acciones <select name="acciones">' + opts(['0', '1', '2'], '2') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="icon" checked><span></span> Ilustración</label>' +
        '<label class="interruptor"><input type="checkbox" name="description" checked><span></span> Descripción</label></form>' :
      id === 'description-list' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Orientación <select name="orientation">' + opts(valoresConfig(m, 'orientation'), 'horizontal') + '</select></label>' +
        '<label>Alineación del valor <select name="valueAlign">' + opts(valoresConfig(m, 'valueAlign'), 'start') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="title" checked><span></span> Título</label>' +
        '<label class="interruptor"><input type="checkbox" name="divider" checked><span></span> Separador</label>' +
        '<label class="interruptor"><input type="checkbox" name="link" checked><span></span> Enlace al final de una fila</label>' +
        '<label class="interruptor"><input type="checkbox" name="action" checked><span></span> IconButton al final de una fila</label></form>' :
      id === 'slider' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Estado <select name="estado">' + opts(['default', 'hover', 'press', 'focus', 'disabled'], 'default') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="showValue" checked><span></span> Valor</label>' +
        '<label class="interruptor"><input type="checkbox" name="showMarks" checked><span></span> Marcas de paso</label>' +
        '<label class="interruptor"><input type="checkbox" name="showLimits" checked><span></span> Límites</label></form>' :
      id === 'variant-selector' ?
        '<label>Estado <select name="estado">' + opts(['default', 'hover', 'press', 'disabled', 'focus'], 'default') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="price" checked><span></span> Precio por opción</label>' +
        '<label class="interruptor"><input type="checkbox" name="soldOut" checked><span></span> Con una agotada</label>' +
        '<label class="interruptor"><input type="checkbox" name="helper" checked><span></span> Texto de ayuda</label></form>' :
      id === 'badge' ?
        '<label>Apariencia <select name="appearance">' + opts(valoresConfig(m, 'appearance'), 'subtle') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="icon" checked><span></span> Icono</label></form>' :
      id === 'tag' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Estado <select name="estado">' + opts(['default', 'hover', 'press', 'disabled', 'focus'], 'default') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="icon" checked><span></span> Icono</label>' +
        '<label class="interruptor"><input type="checkbox" name="swatch"><span></span> Muestra de color</label>' +
        '<label class="interruptor"><input type="checkbox" name="swatchImage"><span></span> Muestra con imagen</label>' +
        '<label class="interruptor"><input type="checkbox" name="count" checked><span></span> Contador</label></form>' :
      id === 'stepper' ?
        '<label>Pasos <select name="pasos">' + opts(['2', '3', '4', '5', '6'], '3') + '</select></label>' +
        '<label>Avance del paso actual <select name="avance">' + opts(['sin avance', '25 %', '50 %', '75 %'], '50 %') + '</select></label>' +
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Orientación <select name="orientation">' + opts(valoresConfig(m, 'orientation'), ((m.config || []).filter(function (x) { return x && x.name === 'orientation'; })[0] || {}).default) + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="description" checked><span></span> Descripción</label>' +
        '<label class="interruptor"><input type="checkbox" name="icon"><span></span> Iconos</label></form>' :
      id === 'divider' ?
        '<label>Orientación <select name="orientation">' + opts(valoresConfig(m, 'orientation'), ((m.config || []).filter(function (x) { return x && x.name === 'orientation'; })[0] || {}).default) + '</select></label>' +
        '<label>Margen <select name="inset">' + opts(valoresConfig(m, 'inset'), ((m.config || []).filter(function (x) { return x && x.name === 'inset'; })[0] || {}).default) + '</select></label></form>' :
      id === 'toast' ?
        '<label class="interruptor"><input type="checkbox" name="icon" checked><span></span> Icono</label>' +
        '<label class="interruptor"><input type="checkbox" name="title" checked><span></span> Título</label>' +
        '<label class="interruptor"><input type="checkbox" name="action" checked><span></span> Acción</label>' +
        '<label class="interruptor"><input type="checkbox" name="close" checked><span></span> Cerrar</label></form>' :
      id === 'image' ?
        '<label>Proporción <select name="aspectRatio">' + opts(valoresConfig(m, 'aspectRatio'), (((m.config || []).filter(function (x) { return x && x.name === 'aspectRatio'; })[0] || {}).default) || '1-1') + '</select></label>' +
        '<label>Ajuste <select name="fit">' + opts(valoresConfig(m, 'fit'), (((m.config || []).filter(function (x) { return x && x.name === 'fit'; })[0] || {}).default) || 'cover') + '</select></label></form>' :
      id === 'skeleton' ?
        '<label>Líneas <select name="lines">' + opts(['1', '2', '3', '4', '5'], String(((m.config || []).filter(function (x) { return x && x.name === 'lines'; })[0] || {}).default || 3)) + '</select></label></form>' :
      id === 'progress-bar' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="showValue" checked><span></span> Valor</label></form>' :
      id === 'modal' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="icon" checked><span></span> Icono</label>' +
        '<label class="interruptor"><input type="checkbox" name="title" checked><span></span> Título</label>' +
        '<label class="interruptor"><input type="checkbox" name="close" checked><span></span> Cerrar</label></form>' :
      id === 'icon-button' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Estado <select name="estado">' + opts(['default', 'hover', 'press', 'disabled', 'focus'], 'default') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="loading"><span></span> Cargando</label>' +
        '<label class="interruptor"><input type="checkbox" name="selected"><span></span> Activado</label></form>' :
      id === 'breadcrumb' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label></form>' :
      id === 'link' ?
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Estado <select name="estado">' + opts(['default', 'hover', 'press', 'disabled', 'focus'], 'default') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="startIcon" checked><span></span> Icono inicio</label>' +
        '<label class="interruptor"><input type="checkbox" name="endIcon" checked><span></span> Icono fin</label></form>' :
      id === 'alert' ?
        '<label class="interruptor"><input type="checkbox" name="icon" checked><span></span> Icono</label>' +
        '<label class="interruptor"><input type="checkbox" name="title" checked><span></span> Título</label>' +
        '<label class="interruptor"><input type="checkbox" name="link"><span></span> Enlace</label>' +
        '<label class="interruptor"><input type="checkbox" name="close" checked><span></span> Cerrar</label></form>' :
        '<label>Tamaño <select name="size">' + opts(tamano.values, tamano.default) + '</select></label>' +
        '<label>Estado <select name="estado">' + opts(['default', 'hover', 'press', 'disabled', 'focus'], 'default') + '</select></label>' +
        '<label class="interruptor"><input type="checkbox" name="loading"><span></span> Cargando</label>' +
        '<label class="interruptor"><input type="checkbox" name="startIcon"><span></span> Icono inicio</label>' +
        '<label class="interruptor"><input type="checkbox" name="endIcon"><span></span> Icono fin</label></form>');
    anatomia.push({ titulo: 'Propiedades', html: '<p class="nota">' + (id === 'checkbox' ? 'Cambien la situación, el tamaño, el estado y el texto de ayuda: la casilla se pinta con sus tokens.' : id === 'variant-selector' ? 'Cambien la forma de las opciones (texto o muestra de color) o el error, el estado y lo opcional: el grupo y sus opciones se pintan con sus tokens, y el precio de cada talla es un Price sm, con los suyos. La segunda opción es la elegida, y su nombre sale junto a la leyenda; el estado de cursor, pulsado o foco se ve en la primera. La agotada va tachada y apagada en su sitio, y no responde. Con el cursor y al pulsar cambian el borde o el anillo, no el fondo.' : id === 'slider' ? 'Cambien la variante, el tamaño, el estado, el valor, las marcas y los límites: el Slider se pinta con sus tokens y escribe las cifras con el formato de México. Cada pulgar toma su color de cursor y de pulsado; tocar en la pista mueve el más cercano, y eso no cambia ningún color. El foco y el deshabilitado se eligen en Estado.' : id === 'tabs' ? 'Cambien cuántas pestañas hay, cuál es la elegida, el estado de una sin elegir y el contador: cada pestaña es un Tab y se pinta con sus tokens (tab.*); el contador es un CounterBadge en línea, con los suyos (counter-badge.inline.*). Cada pestaña responde al cursor y al pulsar. Con cinco, si no caben, la fila se desplaza en horizontal y ninguna etiqueta se recorta.' : id === 'empty-state' ? 'Cambien el tamaño, el caso, las acciones, la ilustración y la descripción: el EmptyState se pinta con sus tokens y las acciones son Button primary y secondary, con los suyos, que responden al cursor y al pulsar. La vista previa pinta el icono del caso; el spot de lg está en el máster de Figma.' : id === 'description-list' ? 'Cambien la situación (especificaciones, detalle de pedido o resumen de compra), el tamaño, la orientación, la alineación del valor y lo que lleva: cada fila se pinta con sus tokens (description-list-item.*), y el Price, el Link, el IconButton y el Divider que lleva, con los suyos. El enlace y el IconButton solo salen en las filas que los usan (la dirección y la forma de pago del pedido, el envío del resumen). Ni la lista ni la fila se pulsan: responden el Link y el IconButton.' : id === 'table' ? 'Cambien la situación (simple, con bandas, cargando o vacía), el tamaño, el orden y lo que lleva: cada cabecera se pinta con sus tokens (table-header-cell.*) y cada fila con los suyos (table-row.*); las casillas son Checkbox, el folio un Link, las acciones IconButton tertiary-neutral, la carga Skeleton y el pie un Pagination, con los suyos. Responden la cabecera que ordena, cada fila sin seleccionar de una tabla sin bandas (un gris, como ayuda para seguirla) y cada parte compuesta; mientras carga, nada. La primera fila va seleccionada para enseñar su fondo, su franja y su casilla.' : id === 'pagination' ? 'Cambien la variante, el tamaño, la página actual, el total y el estado de un número: cada número se pinta con sus tokens (pagination-item.*) y las flechas son IconButton tertiary-neutral, con los suyos. Cada número y cada flecha habilitada responden al cursor y al pulsar; en la primera y en la última página, la flecha del límite va deshabilitada y en su sitio.' : id === 'top-bar' ? 'Cambien la variante, volver, el buscador de la segunda fila y la ciudad de entrega: la barra y la ciudad se pintan con sus tokens, volver y las acciones con los del IconButton tertiary-neutral lg, el contador con los del CounterBadge y el buscador con los del SearchField lg. La ciudad solo sale con el buscador en la segunda fila; en home no hay volver, y en search el buscador ocupa la barra. Volver, las acciones y la ciudad responden al cursor. El logo es un marcador: en la app es la instancia del logo de [DSDD] Icons, Spots & Assets. El volver que se pinta es el de Android; en iOS lo pone el sistema.' : id === 'bottom-nav' ? 'Cambien el número de destinos, el elegido, el estado de un destino sin elegir y el contador: la barra se pinta con los tokens de cada destino (bottom-nav-item.*) y el contador es un CounterBadge, con los suyos. Cada destino responde al cursor y al pulsar. Los nombres de los destinos son de ejemplo: los definitivos son una pregunta abierta.' : id === 'announcement-bar' ? 'Cambien el tono (brand, el azul de marca; promotion, el rojo de las ofertas), el estado y el enlace. La franja se pinta con sus tokens (announcement-bar.*) a todo el ancho. Con enlace, se pulsa entera: responde al cursor y al pulsar, y el foco es un anillo por dentro del color del texto. Sin enlace, no se pulsa. El emoji del mensaje no entra en el nombre accesible.' : id === 'countdown' ? 'Cambien la variante (boxed, cada unidad en su caja; inline, una línea de texto), el tamaño, cuánto falta, cuándo se ven los segundos, la pausa y el texto del final, que sale con 0. Las unidades que se ven salen del tiempo que falta. La cuenta se pinta con sus tokens (countdown.*) y la pausa, un IconButton tertiary-neutral sm, con los suyos: es lo único que se pulsa y responde al cursor y al pulsar. Aquí la cuenta está quieta, para poder mirarla.' : id === 'carousel' ? 'Cambien la variante (single, una diapositiva con el indicador de página; multiple, una fila de tarjetas sin él), la página actual, el título, «Ver todo», las flechas y el avance automático. El título y los puntos se pintan con sus tokens (carousel.*); las flechas son IconButton elevated, la pausa un IconButton tertiary-neutral y «Ver todo» un Link, con los suyos. Las diapositivas son contenido de quien lo usa y aquí son huecos. Las flechas, la pausa y «Ver todo» responden al cursor y al pulsar; los puntos no se pulsan. En multiple, en la primera página la flecha anterior va deshabilitada. La pausa no es un botón de alternar: con «Detenido por la persona» cambia a play y a «Reanudar».' : id === 'stories' ? 'Cambien la vista (mobile, la de Android e iOS, con portadas circulares; desktop, la de Web, con cuadrados de esquinas redondeadas), cuántos grupos se han visto, la estrella, el contador y el título. Lo pinta Storyly: no hay tokens, y cada valor sale de la tabla «Configuración del proveedor» del documento de cada plataforma, la de Android en mobile y la de Web en desktop. Las portadas son contenido del equipo de contenido y aquí son huecos, y el visor que se abre al pulsar un grupo es de Storyly: no se pinta.' : id === 'floating-action-button' ? 'Cambien la forma (standard, solo el icono; extended, con la etiqueta), el estado y el plegado del extendido: el botón se pinta con sus tokens (floating-action-button.*), con el relleno de marca, la sombra de lo que flota y las esquinas redondeadas. Responde al cursor y al pulsar; el foco es un anillo por fuera. Plegado, el extendido enseña solo el icono y conserva su nombre. Es solo de Android: en la app flota abajo a la derecha, sobre el contenido; en la pantalla de ejemplo va en el centro para verlo.' : id === 'segmented-button' ? 'Cambien el estilo (texto, texto con detalle, solo icono o énfasis primario), el segmento elegido, el estado de uno sin elegir y el del elegido, y el ancho: cada segmento es un SegmentedButtonItem y se pinta con sus tokens (segmented-button-item.*); el carril, con los del SegmentedButton (segmented-button.*). El elegido es una caja de superficie con borde, o rellena del color de marca con el énfasis primario; los demás responden al cursor y al pulsar. Si el estilo tiene menos segmentos que el número elegido, se elige el último. Todos los segmentos miden lo mismo; con ancho completo se reparten la fila.' : id === 'drawer' ? 'Cambien la forma (side, el panel lateral de una pantalla ancha; bottom, la hoja inferior de una estrecha), el título, si se puede cerrar y las acciones: el panel se pinta con sus tokens, cerrar con los del IconButton tertiary-neutral y las acciones con los del Button. En la página real la forma no se elige: la decide el ancho de la pantalla. Sin «Se puede cerrar» desaparecen cerrar y, en la hoja, el asa. Cerrar responde al cursor; el panel no se pulsa.' : id === 'bottom-sheet' ? 'Cambien el título, si se puede cerrar y las acciones: la hoja se pinta con sus tokens, cerrar con los del IconButton tertiary-neutral y las acciones con los del Button. Sin «Se puede cerrar» desaparecen el asa y cerrar. Cerrar responde al cursor; la hoja no se pulsa.' : id === 'list-item' ? 'Cambien la situación (lo que va al final), el tamaño, el estado, el inicio y los textos: la fila se pinta con sus tokens, y el Avatar, la Image, el Checkbox, el Switch y el Divider que lleva, con los suyos. Sin nada al final, la fila no se pulsa: no tiene cursor, pulsado ni foco. El texto final no sale al lado de la casilla ni del interruptor.' : id === 'price' ? 'Cambien la variante, el tamaño, el porcentaje y el importe que resta: el Price se pinta con sus tokens y escribe las cifras con el formato de México, sin centavos. El porcentaje solo sale en la oferta, y el menos del importe que resta, solo en el precio normal, en el mismo color. No se pulsa: no tiene estados de interacción.' : id === 'counter-badge' ? 'Cambien la variante, la colocación y la cifra: el CounterBadge se pinta con sus tokens sobre un icono de ejemplo, el carrito con el número y la campana con el punto; en línea (inline), detrás de la etiqueta «Opiniones», en la píldora neutra counter-badge.inline.*, con la cifra hasta 999 como en el Tab. Con 0 no se enseña, y por encima de 99, «99+». No se pulsa: lo que se pulsa es el ancla, y no tiene estados de interacción.' : id === 'card' ? 'Cambien la variante, el relleno, el estado y lo que lleva: la Card se pinta con sus tokens, y su contenido de muestra (título, texto y botón), con los del sistema, porque lo pone quien la usa. Solo responde al cursor si se pulsa entera, y entonces no lleva acciones; elevated no se pulsa.' : id === 'avatar' ? 'Cambien lo que enseña (foto, iniciales o icono), el tamaño y la disponibilidad: el Avatar se pinta con sus tokens. No se pulsa: no tiene estados de interacción. La foto de muestra son dos colores de marca, porque el site no carga imágenes.' : id === 'badge' ? 'Cambien el tono, la apariencia y el icono: el Badge se pinta con sus tokens. Sin caja, la promoción se queda con caja, como manda el contrato. No se pulsa: no tiene estados.' : id === 'tag' ? 'Cambien la situación (sin marcar, marcado o para quitar), el tamaño, el estado, el icono, las dos muestras y el contador: el Tag se pinta con sus tokens. El icono y las muestras compiten: con la de color, se ve la de color; si no, la de imagen. La imagen es un estampado de ejemplo: el site no carga imágenes.' : id === 'switch' ? 'Cambien la situación, el tamaño, el estado y el texto de ayuda: el interruptor se pinta con sus tokens.' : id === 'radio' ? 'Cambien la situación, el tamaño, el estado y el texto de ayuda: el radio se pinta con sus tokens. Nunca se usa suelto: va dentro de un RadioGroup.' : id === 'select' ? 'Cambien la situación (abierto incluido), el tamaño, el estado, la marca de obligatorio y el texto de ayuda: la caja y su lista se pintan con sus tokens.' : id === 'select-option' ? 'Cambien la situación, el tamaño y el estado: la opción se pinta con sus tokens. Nunca se usa suelta: va dentro de la lista de un Select.' : id === 'date-picker' ? 'Cambien la situación (abierto incluido), el tamaño, el estado, la marca de obligatorio y el texto de ayuda: el campo y el calendario se pintan con sus tokens. En el calendario de muestra (agosto de 2026, de lunes a domingo) hoy es el 15, con su anillo; el elegido, el 17; antes del 13 queda fuera de config.min, y los domingos están en config.unavailableDates, tachados. Cada día que se puede elegir responde al cursor.' : id === 'selection-card' ? 'Cambien la orientación o el error, el tamaño, el estado, la colocación y lo opcional: el grupo y sus tarjetas se pintan con sus tokens. La primera tarjeta es la elegida, y el estado de cursor, pulsado o foco se ve en la segunda. Con el cursor y al pulsar cambian el borde y el indicador, no el fondo.' : id === 'radio-group' ? 'Cambien la orientación o el error, el tamaño, el estado y el texto de ayuda: el grupo y sus radios se pintan con sus tokens.' : id === 'checkbox-group' ? 'Cambien la orientación, la casilla madre o el error, el tamaño, el estado y el texto de ayuda: el grupo y sus casillas se pintan con sus tokens.' : id === 'spinner' ? 'Cambien la situación (con la etiqueta a la vista u oculta) y el tamaño: el indicador gira con sus tokens, y con «reducir movimiento» se queda quieto y enseña la etiqueta.' : id === 'accordion' ? 'Cambien la situación (una sección abierta o varias), el tamaño y el estado de la segunda cabecera: las secciones se pintan con sus tokens.' : id === 'stepper' ? 'Cambien la situación (el paso actual), el número de pasos (de 2 a 6), el avance del paso actual, el tamaño, la orientación, la descripción y los iconos: los pasos se pintan con sus tokens. El avance rellena el conector del paso actual hasta su punto y se dice para el lector de pantalla. No responde al cursor: no se pulsa.' : id === 'divider' ? 'Cambien la variante, la orientación y el margen: el divisor se pinta con sus tokens.' : id === 'toast' ? 'Cambien la variante y lo opcional: el toast se pinta con sus tokens, la acción con los del Button secondary y cerrar con los del IconButton tertiary-neutral. Las dos responden al cursor.' : id === 'coachmark' ? 'Cambien el lado, la alineación de la flecha y la descripción: el coachmark se pinta con sus tokens, en el paso 2 de 3; cerrar es un IconButton tertiary-neutral, y anterior y siguiente, Button secondary-neutral y primary, con los suyos. Los tres responden al cursor y al pulsar.' : id === 'tooltip' ? 'Cambien el lado: el tooltip se pinta con sus tokens y la flecha apunta al control. No responde al cursor: no tiene nada que se pulse.' : id === 'image' ? 'Cambien la situación (cargada, cargando o sin imagen), la proporción y el ajuste: el marco y el respaldo se pintan con sus tokens. No se pulsa: no responde al cursor.' : id === 'skeleton' ? 'Cambien la forma y, en text, el número de líneas: el Skeleton se pinta con sus tokens y pulsa, salvo con «reducir movimiento».' : id === 'progress-bar' ? 'Cambien la situación (sin empezar, a medias, por pasos, completada o indeterminada), el tamaño y el valor: la barra se pinta con sus tokens. La indeterminada respeta «reducir movimiento».' : id === 'modal' ? 'Cambien la variante, el tamaño y lo opcional: el velo y la caja se pintan con sus tokens, y las acciones son Button. El ancho de la caja es el máximo de su tamaño, o el del lienzo si es menor.' : id === 'icon-button' ? 'Cambien variante, tamaño y estado, y actívenlo: el botón se pinta con sus tokens, y el icono cambia al activarlo.' : id === 'alert' ? 'Cambien la variante y lo opcional: la alerta se pinta con sus tokens, el enlace con los del Link y cerrar con los del IconButton tertiary-neutral.' : id === 'number-field' ? 'Cambien la situación (en el mínimo, en el máximo, con eliminar, con aviso o con error), el tamaño, el estado y el texto de ayuda: el campo se pinta con sus tokens.' : id === 'text-field' || id === 'search-field' ? 'Cambien la situación, el tamaño, el estado, la etiqueta y el botón de buscar: el campo se pinta con sus tokens. La lupa siempre se ve, y el botón de borrar, en cuanto hay texto.' : id === 'text-area' ? 'Cambien la situación, el tamaño, el estado y lo opcional: el campo se pinta con sus tokens.' : id === 'pin-field' ? 'Cambien la situación (con la máscara de un NIP), el tamaño, el estado y el texto de ayuda: las celdas se pintan con sus tokens. El foco marca la celda que recibe el siguiente carácter.' : id === 'breadcrumb' ? 'Cambien la situación (la pantalla estrecha incluida) y el tamaño: cada nivel es un Link pintado con sus tokens.' : id === 'link' ? 'Cambien el tamaño, el estado y los iconos: el enlace se pinta con sus tokens, siempre subrayado.' : 'Cambien variante, tamaño, estado e iconos: el botón se pinta con sus tokens.') + '</p>' + juego });
    var est = de(sc, 'estados'), estP = de(sp, 'estados');
    var estPs = platsCon.map(function (p) { var e = de(SP[p], 'estados'); return e ? solo('plat', [p], '<h3>En ' + esc(NOMBRE_PLATAFORMA[p]) + '</h3><div class="md">' + markdown(e.cuerpo) + '</div>') : ''; }).join('');
    if (est || estPs) {
      var estE = ejemplosDe(est ? est.cuerpo : ''), estI = itemsDe(estE.bloques, m);
      anatomia.push({ titulo: 'Estados', html: (estI.length ? lienzo(id, plat, estI, { clase: 'vp-estados' }) : '') + (est ? '<div class="md">' + markdown(estE.texto) + '</div>' : '') + estPs });
    }
    if (deProveedorEnTodas(m)) {
      var conf = [id].concat(Object.keys(modelo.componentes).sort().filter(function (x) { var mx = modelo.componentes[x].contrato && modelo.componentes[x].contrato.meta; return mx && mx.partOf === id; })).map(function (x) {
        var cx = modelo.componentes[x], nx = (cx.contrato && cx.contrato.meta && cx.contrato.meta.name) || x;
        return platsCon.map(function (p) { var s = String((cx[p] && cx[p].cuerpo) || '').match(SECCION_PROVEEDOR); return s ? solo('plat', [p], '<h3>' + esc(nx) + ' en ' + esc(NOMBRE_PLATAFORMA[p]) + '</h3><div class="md">' + markdown(s[0].replace(/^## .*\n/, '')) + '</div>') : ''; }).join('');
      }).join('');
      anatomia.push({ titulo: 'Configuración del proveedor', html: '<p class="nota">Lo pinta un proveedor: no tiene tokens del DSDD. Sus valores son los del panel del proveedor en cada plataforma (norma 1.6.0).</p>' + conf });
    }
    anatomia.push({ titulo: 'Tokens', html: tokensYExportar(modelo, id) });

    // ---- API (F4): Props y Contrato juntos. Qué promete el contrato y quién controla cada valor, sus reglas, cómo se llama en cada
    // plataforma, sus medidas y el JSON tal cual
    var codigos = function (l) { return l && l.length ? l.map(function (x) { return '<code>' + esc(x) + '</code>'; }).join(' · ') : '—'; };
    var restr = Array.isArray(m.constraints) && m.constraints.length ? '<ul>' + m.constraints.map(function (c) { return '<li><strong>' + esc(c.severity) + '</strong> · ' + esc(c.message) + '</li>'; }).join('') + '</ul>' : '<p class="vacio">Ninguna.</p>';
    var nombresDe = function (parte) {
      if (parte === 'componentId') return m.componentId ? (m.componentId.required ? 'Obligatorio' : 'Opcional') : '—';
      if (parte === 'interactions') return esObjeto(m.interactions) && Object.keys(m.interactions).length ? Object.keys(m.interactions).map(function (k) { return '<code>' + esc(k) + '</code>: ' + esc((m.interactions[k] || []).join(', ')); }).join(' · ') : '—';
      if (parte === 'validation') return esObjeto(m.validation) ? codigos(m.validation.checks) : '—';
      if (parte === 'constraints') return Array.isArray(m.constraints) && m.constraints.length ? m.constraints.length + (m.constraints.length === 1 ? ' regla' : ' reglas') : '—';
      var v = parte === 'accessibility' ? listaDe(m, parte) : m[parte];
      var rol = parte === 'accessibility' && esObjeto(m.accessibility) && m.accessibility.role ? 'rol <code>' + esc(m.accessibility.role) + '</code>' : '';
      if (!Array.isArray(v) || !v.length) return rol || '—';
      return (rol ? rol + ' · ' : '') + v.map(function (x) { return '<code>' + esc(typeof x === 'string' ? x : x && x.name) + '</code>'; }).join(' · ');
    };
    var reglas = m.rules || {}, listaR = function (l) { return Array.isArray(l) && l.length ? '<ul>' + l.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '<p class="vacio">Ninguna.</p>'; };
    var crudo = c.contrato.texto || JSON.stringify(m, null, 2);
    // Un hijo (partOf) no tiene ficha: su API va aquí, detrás de la del padre, y su JSON al final
    var hijos = Object.keys(modelo.componentes).sort().filter(function (hh) { var hm = modelo.componentes[hh].contrato && modelo.componentes[hh].contrato.meta; return hm && hm.partOf === id; });
    var api = [
      { titulo: 'Qué es', html: '<p>El contrato es lo que este componente <strong>promete</strong>, igual en web, Android e iOS. Lo lee una máquina, y con él se valida cada implementación; el resto de la ficha lo explica. Más en ' +
        enlace('/fuente-de-verdad/specs-y-contratos', 'Specs y contratos') + ', y las reglas que cumplen todos en la ' + enlace('/fuente-de-verdad/norma-contrato', 'Norma del contrato') + '.</p>' },
      { titulo: 'Partes del contrato', html: '<p class="nota">Ordenadas por quién controla cada valor.</p><div class="tabla"><table><thead><tr><th>Parte</th><th>Qué recoge</th><th>Lo controla</th><th>En este componente</th></tr></thead><tbody>' +
        PARTES_API.map(function (pa) { return '<tr><td><code>' + pa[0] + '</code></td><td>' + esc(pa[1]) + '</td><td>' + esc(pa[2]) + '</td><td>' + nombresDe(pa[0]) + '</td></tr>'; }).join('') + '</tbody></table></div>' },
      { titulo: 'Propiedades del contrato', html: '<p class="nota">La misma norma para todos los componentes: ' + enlace('/fuente-de-verdad/norma-contrato', 'ver las reglas') + '. La API se ordena por quién controla cada valor.</p>' + apiHtml(m) }];
    hijos.forEach(function (hh) {
      var hc = modelo.componentes[hh], hm = hc.contrato.meta;
      api.push({ titulo: hm.name + ' · parte de ' + (m.name || id), html: '<p class="nota">Parte de este componente (<code>partOf</code>): no tiene ficha propia. ' + esc(hm.description) + '</p>' + apiHtml(hm) +
        platsCon.map(function (p) {
          // Un hijo que no aplica en esta plataforma (CDS-T33, 17/11/2026): su motivo, no un hueco. Hoy no hay ninguno donde el padre exista:
          // el .SelectOption de iOS, para el que nació, es de marca desde el 29/11/2026. Lo prueba probar-site.mjs con una copia del Radio
          if (hm.platforms && hm.platforms[p] === 'not-applicable') return solo('plat', [p], '<p class="nota"><strong>No aplica en ' + NOMBRE_PLATAFORMA[p] + ':</strong> ' + esc((hm.notApplicable || {})[p] || '') + '</p>');
          var hsp = secciones(hc[p] ? hc[p].cuerpo : '');
          return solo('plat', [p], hsp.lista.filter(function (s) { return PLATAFORMA_SABIDAS.indexOf(claveSeccion(s.titulo)) < 0; }).map(function (s) { return '<h3>' + esc(s.titulo) + '</h3><div class="md">' + markdown(s.cuerpo) + '</div>'; }).join(''));
        }).join('') });
    });
    api.push({ titulo: 'Reglas', html: '<h3>Siempre</h3>' + listaR(reglas.always) + '<h3>Nunca</h3>' + listaR(reglas.never) + '<h3>Restricciones que comprueba una máquina</h3>' + restr });
    // Lo propio de cada plataforma (cómo se llama cada parte, lo que solo tiene ella…) y sus medidas, cada una en su bloque
    api = api.concat(juntar('plat', [].concat.apply([], platsCon.map(function (p) {
      return SP[p].lista.filter(function (s) { return PLATAFORMA_SABIDAS.indexOf(claveSeccion(s.titulo)) < 0; }).map(function (s) { return { clave: p, titulo: s.titulo, html: '<div class="md">' + markdown(s.cuerpo) + '</div>' }; });
    })), platsCon));
    api = api.concat(juntar('plat', platsCon.map(function (p) { var t = tablaMedidas(modelo, id, p); return t ? { clave: p, titulo: 'Medidas (' + UNIDAD_PLATAFORMA[p] + ')', html: t } : null; }), platsCon));
    api.push({ titulo: 'Contrato completo · JSON', html: '<div class="exportar" data-contrato-json><div class="exp-cab"><h3>' + esc(c.contrato.archivo || id + '.contrato.json') + (m.version ? ' · v' + esc(m.version) : '') +
      '</h3><button type="button" class="copiar" data-copiar>Copiar</button></div><pre tabindex="0"><code>' + esc(crudo) + '</code></pre></div>' });
    hijos.forEach(function (hh) {
      var hc = modelo.componentes[hh], hm = hc.contrato.meta;
      api.push({ titulo: 'Contrato de ' + hm.name + ' · JSON', html: '<p class="nota">' + esc(hm.name) + ' es parte de este componente: su contrato es la API de cada una de sus piezas.</p><div class="exportar"><div class="exp-cab"><h3>' + esc(hc.contrato.archivo || hh + '.contrato.json') + (hm.version ? ' · v' + esc(hm.version) : '') +
        '</h3><button type="button" class="copiar" data-copiar>Copiar</button></div><pre tabindex="0"><code>' + esc(hc.contrato.texto || JSON.stringify(hm, null, 2)) + '</code></pre></div>' });
    });

    // ---- Accesibilidad: la del contrato, y la de cada plataforma en su bloque
    var accC = de(sc, 'accesibilidad'), acc = [];
    if (accC) acc.push({ titulo: 'Del contrato', html: '<div class="md">' + markdown(accC.cuerpo) + '</div>' });
    platsCon.forEach(function (p) { var a = de(SP[p], 'accesibilidad'); if (a) acc.push({ titulo: 'En ' + NOMBRE_PLATAFORMA[p], html: '<div class="md">' + markdown(a.cuerpo) + '</div>', solo: ['plat', [p]] }); });
    if (!acc.length) acc.push({ html: '<p class="vacio">Falta la sección «## Accesibilidad».</p>' });

    // ---- Código: el de cada tecnología, en su bloque
    var cods = [];
    combos.forEach(function (k) {
      var x = tecnologias(c, k[0])[k[1]] || {}, cod = de(SP[k[0]], 'codigo'), clave = k[0] + '/' + k[1];
      if (!cod) { cods.push({ clave: clave, titulo: '', html: '<p class="vacio">Falta la sección «## Código».</p>' }); return; }
      var ct = codigoDeTec(cod.cuerpo, k[1], x);
      if (ct.intro.trim()) cods.push({ clave: clave, titulo: '', html: '<div class="md">' + markdown(ct.intro) + '</div>' });
      ct.subs.forEach(function (s) { cods.push({ clave: clave, titulo: s.titulo, html: '<div class="md">' + markdown(s.md) + '</div>' }); });
    });
    var codigo = juntar('tec', cods, combos.map(function (k) { return k[0] + '/' + k[1]; }));
    if (!codigo.length) codigo.push({ html: '<p class="vacio">Ninguna tecnología declarada.</p>' });

    // ---- Historial (antes, Ciclo de vida): el estado de cada tecnología, las versiones de cada plataforma, las decisiones y lo abierto
    var dec = de(sc, 'decisiones');
    var historial = [{ titulo: 'Estado', html: combos.map(function (k) {
        var x = tecnologias(c, k[0])[k[1]] || {};
        return solo('tec', [k[0] + '/' + k[1]], '<div class="estado-ficha">' + estadoHtml(x.status) + ' <span>v' + esc(x.version || '—') + '</span> <span>' + esc(NOMBRE_PLATAFORMA[k[0]] + ' · ' + nombreTec(k[1], x)) + '</span>' +
          (x.updated ? '<span>Actualizado: ' + esc(x.updated) + '</span>' : '') + '<p><strong>Construido sobre:</strong> ' + esc(x.base || '—') + '</p></div>');
      }).join('') || '<p class="vacio">Ninguna tecnología declarada.</p>' },
      { titulo: 'Versiones', html: platsCon.map(function (p) { var cc = de(SP[p], 'ciclo de vida'); return solo('plat', [p], cc ? '<div class="md">' + markdown(cc.cuerpo) + '</div>' : '<p class="vacio">Falta la sección «## Ciclo de vida».</p>'); }).join('') || '<p class="vacio">Ninguna tecnología declarada.</p>' }];
    if (dec) historial.push({ titulo: 'Decisiones del contrato', html: '<div class="md">' + markdown(dec.cuerpo) + '</div>' });
    // Lo que el contrato deja abierto y quién responde de él (owner y openQuestions del contrato JSON)
    var abiertas = Array.isArray(m.openQuestions) ? m.openQuestions : [];
    if (m.owner || abiertas.length) historial.push({ titulo: 'Preguntas abiertas', html: (m.owner ? '<p><strong>Responsable del contrato:</strong> ' + esc(m.owner) + '</p>' : '') +
      (abiertas.length ? '<ul>' + abiertas.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ul>' : '<p class="vacio">Ninguna.</p>') });

    var cont = { uso: uso, anatomia: anatomia, api: api, accesibilidad: acc, codigo: codigo, historial: historial };
    h += '<div class="pestanas" role="tablist" aria-label="Secciones de la ficha">' + PESTANAS_FICHA.map(function (pe, i) {
      return '<button type="button" role="tab" id="' + esc(pref + '-tab-' + pe[0]) + '" aria-controls="' + esc(pref + '-panel-' + pe[0]) + '" data-pestana="' + pe[0] + '" aria-selected="' + (i === 0) + '">' + esc(pe[1]) + '</button>';
    }).join('') + '</div></div>';
    h += PESTANAS_FICHA.map(function (pe, i) { return panelHtml(pref, pe[0], pe[1], cont[pe[0]], i); }).join('');
    return seccion(ruta, nombre, migas([['/', 'Inicio'], ['/componentes', 'Componentes'], ['', nombre]]), h, 'ruta-ficha');
  }
  // Accesibilidad › Por componente (F6 del rediseño, 15/11/2026): un índice que sale de los contratos, no se escribe a mano. Un hijo
  // (partOf) sale con su padre, porque su accesibilidad está en la ficha de él
  var NOMBRE_TECLA = { activate: 'activar', dismiss: 'cerrar', navigate: 'moverse', toggle: 'alternar', select: 'elegir', adjust: 'ajustar' };
  function paginaAccPorComponente(modelo) {
    var meta = function (id) { return (modelo.componentes[id].contrato && modelo.componentes[id].contrato.meta) || {}; };
    var fila = function (id, padre) {
      var m = meta(id), ac = esObjeto(m.accessibility) ? m.accessibility : {}, props = (listaDe(m, 'accessibility') || []).map(function (x) { return typeof x === 'string' ? x : x && x.name; }).filter(Boolean);
      var destino = rutaComponente(padre || id) + '/accesibilidad';
      return '<tr><td>' + enlace(destino, m.name || id) + (padre ? ' <small>parte de ' + esc(meta(padre).name || padre) + '</small>' : '') + '</td><td>' + (ac.role ? '<code>' + esc(ac.role) + '</code>' : '—') + '</td><td>' +
        ((ac.keyboard || []).map(function (k) { return esc(NOMBRE_TECLA[k] || k); }).join(', ') || '—') + '</td><td>' + (props.length ? props.map(function (x) { return '<code>' + esc(x) + '</code>'; }).join(' · ') : '—') + '</td></tr>';
    };
    var hijosDe = function (id) { return Object.keys(modelo.componentes).sort().filter(function (h) { return meta(h).partOf === id; }); };
    var h = titulo('Por componente') + '<p class="intro">El rol, lo que se puede hacer con el teclado y las propiedades que leen las tecnologías de apoyo, de cada componente. Sale de su contrato: nadie la mantiene a mano. Qué tecla hace cada cosa, en cada plataforma, y lo que está comprobado, en la pestaña Accesibilidad de su ficha.</p>' +
      '<div class="tabla"><table class="tabla-acc"><thead><tr><th>Componente</th><th>Rol</th><th>Teclado</th><th>Propiedades de accesibilidad</th></tr></thead><tbody>' +
      conPagina(modelo).filter(function (id) { return modelo.componentes[id].contrato && modelo.componentes[id].contrato.meta; }).map(function (id) { return fila(id) + hijosDe(id).map(function (hh) { return fila(hh, id); }).join(''); }).join('') +
      '</tbody></table></div><p class="nota">El rol es el de ARIA; en Android e iOS, su equivalente lo dice el documento de cada plataforma. Teclado: activar, cerrar, moverse, alternar, elegir y ajustar (subir o bajar un valor) son las intenciones de la norma del contrato.</p>';
    return seccion('/accesibilidad/por-componente', 'Por componente', migasPropia(modelo, '/accesibilidad/por-componente'), h);
  }
  function paginaValidacion(modelo) {
    var h = titulo('Validación') + '<p class="intro"><strong>' + modelo.errores + '</strong> error(es) y <strong>' + modelo.advertencias + '</strong> aviso(s). Los errores impiden fiarse de un dato; los avisos son reglas del DSDD que conviene corregir.</p>';
    if (!modelo.avisos.length) return seccion('/fuente-de-verdad/validacion', 'Validación', migasPropia(modelo, '/fuente-de-verdad/validacion'), h + '<p>Todo encaja.</p>');
    var porCodigo = {};
    modelo.avisos.forEach(function (a) { porCodigo[a.codigo] = (porCodigo[a.codigo] || 0) + 1; });
    h += '<p class="chips">' + Object.keys(porCodigo).sort().map(function (k) { return '<span class="marca ' + (k[0] === 'W' ? 'm-aviso' : 'm-error') + '">' + esc(k) + ' × ' + porCodigo[k] + '</span>'; }).join(' ') + '</p>';
    var orden = modelo.avisos.slice().sort(function (a, b) { return (a.gravedad === b.gravedad ? 0 : a.gravedad === 'error' ? -1 : 1) || a.archivo.localeCompare(b.archivo); });
    h += '<div class="tabla"><table><thead><tr><th>Gravedad</th><th>Código</th><th>Fichero</th><th>Dónde</th><th>Mensaje</th></tr></thead><tbody>' +
      orden.map(function (a) { return '<tr class="' + (a.gravedad === 'error' ? 'f-error' : 'f-aviso') + '"><td>' + (a.gravedad === 'error' ? 'Error' : 'Aviso') + '</td><td><code>' + esc(a.codigo) + '</code></td><td><code>' + esc(a.archivo) + '</code></td><td><code>' + esc(a.donde) + '</code></td><td>' + esc(a.mensaje) + '</td></tr>'; }).join('') +
      '</tbody></table></div>';
    return seccion('/fuente-de-verdad/validacion', 'Validación', migasPropia(modelo, '/fuente-de-verdad/validacion'), h);
  }
  function paginaFicheros(modelo, lectura) {
    var rutas = Object.keys(lectura.ficheros).sort();
    var h = titulo('Ficheros leídos') + '<p class="intro">Lo que el site leyó de la carpeta de Drive en esta carga.</p><div class="tabla"><table><thead><tr><th>Fichero</th><th>Modificado</th><th>Tamaño</th></tr></thead><tbody>' +
      rutas.map(function (r) { var f = lectura.ficheros[r]; return '<tr><td><code>' + esc(r) + '</code></td><td>' + esc(f.modificado || '—') + '</td><td>' + esc(f.bytes) + ' bytes</td></tr>'; }).join('') + '</tbody></table></div>';
    return seccion('/fuente-de-verdad/ficheros', 'Ficheros leídos', migasPropia(modelo, '/fuente-de-verdad/ficheros'), h);
  }
  // ---- vistas de los bloques ```tokens
  function cadenaHtml(t) { return t.cadena && t.cadena.length ? t.cadena.map(function (c) { return '<code>' + esc(c) + '</code>'; }).join(' → ') : '—'; }
  function ultimo(k) { return k.split('.').pop(); }
  function vista(modelo, b) {
    var claves = clavesDe(b, modelo.tokens).filter(function (k) { return !modelo.tokens[k].error; });
    var T = function (k) { return modelo.tokens[k]; };
    var h = b.titulo ? '<h4>' + esc(b.titulo) + '</h4>' : '';
    if (!claves.length) return h + '<p class="vacio">Sin tokens para ' + esc(prefijos(b).join(', ')) + '.</p>';
    if (b.vista === 'paleta') {
      var fams = {}, orden = [];
      claves.forEach(function (k) { var f = k.split('.').slice(0, -1).join('.'); if (!fams[f]) { fams[f] = []; orden.push(f); } fams[f].push(k); });
      return h + orden.map(function (f) {
        return '<div class="paleta"><h4>' + esc(ultimo(f)) + '</h4><div class="pasos">' + fams[f].map(function (k) {
          var c = T(k).final, hx = hexDe(c) || 'transparent', a = c && typeof c.alpha === 'number' && c.alpha < 1 ? ' · ' + c.alpha : '';
          return '<div class="paso"><span class="pm" style="background:' + rgbaDe(c) + '"></span><code>' + esc(ultimo(k)) + '</code><small>' + esc(hx + a) + '</small></div>';
        }).join('') + '</div></div>';
      }).join('');
    }
    if (b.vista === 'muestras') return h + '<ul class="muestras">' + claves.map(function (k) {
      var t = T(k);
      return '<li><span class="pm" style="background:' + rgbaDe(t.final) + '"></span><span><code>' + esc(k) + '</code><small>' + esc((hexDe(t.final) || '') + (t.final && typeof t.final.alpha === 'number' && t.final.alpha < 1 ? ' · ' + t.final.alpha : '')) + (t.cadena && t.cadena.length ? ' · → ' + esc(t.cadena.join(' → ')) : '') + '</small>' + (t.descripcion ? '<em>' + esc(t.descripcion) + '</em>' : '') + '</span></li>';
    }).join('') + '</ul>';
    if (b.vista === 'escala') return h + '<div class="escala">' + claves.map(function (k) {
      var t = T(k), px = pxDe(t.final);
      return '<div class="fila-escala"><code>' + esc(k) + '</code><span class="ev">' + esc(px) + ' px</span><span class="barra-fondo"><span class="barra" style="width:' + Math.min(px, 400) + 'px"></span></span><span class="cad">' + (t.cadena && t.cadena.length ? '→ ' + esc(t.cadena.join(' → ')) : '') + '</span></div>';
    }).join('') + '</div>';
    if (b.vista === 'radio') return h + '<div class="cajas">' + claves.map(function (k) {
      var t = T(k), px = pxDe(t.final);
      return '<div class="caja"><span class="caja-radio" style="border-radius:' + Math.min(px, 9999) + 'px"></span><code>' + esc(k) + '</code><small>' + esc(px) + ' px' + (t.cadena && t.cadena.length ? ' · → ' + esc(t.cadena.join(' → ')) : '') + '</small></div>';
    }).join('') + '</div>';
    if (b.vista === 'sombra') return h + '<div class="cajas">' + claves.map(function (k) {
      var t = T(k);
      return '<div class="caja"><span class="caja-sombra" style="box-shadow:' + esc(sombraCss(t.final)) + '"></span><code>' + esc(k) + '</code><small>' + esc(t.cadena && t.cadena.length ? '→ ' + t.cadena.join(' → ') : sombraCss(t.final)) + '</small></div>';
    }).join('') + '</div>';
    if (b.vista === 'tipografia') return h + claves.filter(function (k) { return T(k).tipo === 'typography'; }).map(function (k) {
      var t = T(k), v = t.final, ext = (t.extensiones && t.extensiones['mx.coppel.dsdd']) || {};
      var movil = b.tamano === 'movil' && esObjeto(ext.mobileFontSize), fs = movil ? pxDe(ext.mobileFontSize) : pxDe(v.fontSize);
      var estilo = 'font-family:' + familiaCss(v.fontFamily) + ';font-size:' + fs + 'px;font-weight:' + pesoDe(v.fontWeight) + ';line-height:' + num(v.lineHeight) + ';letter-spacing:' + pxDe(v.letterSpacing) + 'px';
      return '<div class="especimen"><p class="esp-texto" style="' + esc(estilo) + '">' + esc(ultimo(k) === k ? k : k.replace(/^typography\./, '')) + '</p><p class="esp-meta"><code>' + esc(k) + '</code> · ' +
        esc(fs) + ' px' + (movil ? ' en móvil (escritorio ' + esc(pxDe(v.fontSize)) + ' px)' : esObjeto(ext.mobileFontSize) ? ' (móvil ' + esc(pxDe(ext.mobileFontSize)) + ' px)' : '') + ' · peso ' + esc(pesoDe(v.fontWeight)) + ' · interlineado ' + esc(num(v.lineHeight)) + ' · ' + esc(Array.isArray(v.fontFamily) ? v.fontFamily[0] : v.fontFamily) + '</p></div>';
    }).join('');
    if (b.vista === 'rejilla') {
      var bps = {}, ordenBp = [];
      claves.forEach(function (k) { var partes = k.split('.'); if (partes.length < 3) return; var bp = partes[partes.length - 2]; if (!bps[bp]) { bps[bp] = {}; ordenBp.push(bp); } bps[bp][ultimo(k)] = T(k); });
      // Rango de pantalla: de su breakpoint al siguiente menos 1 px; el mayor, «o más»; el que no tiene breakpoint, desde 0.
      var bpsOrden = Object.keys(modelo.tokens).filter(function (k) { return /^breakpoint\.[^.]+$/.test(k) && !modelo.tokens[k].error; }).map(function (k) { return [ultimo(k), pxDe(modelo.tokens[k].final)]; }).sort(function (a, b) { return a[1] - b[1]; });
      var rango = function (bp) {
        var i = bpsOrden.map(function (x) { return x[0]; }).indexOf(bp);
        if (i < 0) return bpsOrden.length ? '0 – ' + (bpsOrden[0][1] - 1) + ' px' : '—';
        return i === bpsOrden.length - 1 ? bpsOrden[i][1] + ' px o más' : bpsOrden[i][1] + ' – ' + (bpsOrden[i + 1][1] - 1) + ' px';
      };
      return h + '<div class="tabla"><table><thead><tr><th>Breakpoint</th><th>Rango de pantalla</th><th>Contenedor</th><th>Columnas</th><th>Margen</th><th>Separación</th></tr></thead><tbody>' + ordenBp.map(function (bp) {
        var x = bps[bp], d = function (n) { return x[n] ? esc(x[n].tipo === 'dimension' ? pxDe(x[n].final) + ' px' : num(x[n].final)) : '—'; };
        return '<tr><td><code>' + esc(bp) + '</code></td><td>' + esc(rango(bp)) + '</td><td>' + d('container') + '</td><td>' + d('columns') + '</td><td>' + d('margin') + '</td><td>' + d('gutter') + '</td></tr>';
      }).join('') + '</tbody></table></div>';
    }
    if (b.vista === 'exportar') {
      var css = ':root {\n' + claves.map(function (k) { var t = T(k), v = valorCss(t); return v === null ? null : '  --' + k.replace(/\./g, '-') + ': ' + v + ';' + (t.cadena && t.cadena.length ? ' /* ' + t.cadena.join(' → ') + ' */' : ''); }).filter(Boolean).join('\n') + '\n}';
      return '<div class="exportar"><div class="exp-cab"><h3>' + esc(b.titulo || 'Exportar como CSS') + '</h3><button type="button" class="copiar" data-copiar>Copiar</button></div><pre tabindex="0"><code>' + esc(css) + '</code></pre></div>';
    }
    // tabla (y cualquier vista desconocida, que la validación ya acusa)
    var temasB = temasDe(modelo, claves);
    return h + '<div class="tabla"><table><thead><tr><th>Token</th><th>Valor</th>' + cabeceraTemas(temasB) + '<th>Referencia</th><th>Descripción</th></tr></thead><tbody>' + claves.map(function (k) {
      var t = T(k); return '<tr><td><code>' + esc(k) + '</code></td><td>' + valorHtml(t) + '</td>' + celdasTema(temasB, k) + '<td>' + cadenaHtml(t) + '</td><td>' + esc(t.descripcion) + '</td></tr>';
    }).join('') + '</tbody></table></div>';
  }
  // ---------------------------------------------------------------- esquemas (```esquema, 15/11/2026)
  // el responsable del DSDD: «que se entienda visualmente qué es la especificación y el contrato está dentro», como los procesos 4 y 4.1 del FigJam
  // «Procesos Design System». No se dibujan: salen de la plantilla de la spec (qué secciones tiene y de qué archivo sale cada una,
  // en sus comentarios) y de las tablas de la norma (las partes del contrato y quién controla cada una). Si cambian, cambia el esquema.
  var LETRAS = ['C', 'G', 'P', 'T', 'Gen'];
  var FUENTES_SPEC = [
    { l: 'C', a: '<id>.contrato.json', q: 'Obliga', t: 'Lo que promete el componente, igual en web, Android e iOS. Lo lee una máquina para validar.' },
    { l: 'G', a: '<id>.guia.md', q: 'Explica', t: 'Para qué sirve, cuándo se usa, su anatomía y por qué se decidió así. Lo lee una persona.' },
    { l: 'P', a: '<id>.web.md · .android.md · .ios.md', q: 'Cómo se cumple', t: 'La tecnología de cada plataforma y cómo se llama allí cada parte del contrato.' },
    { l: 'T', a: '<id>.tokens.json', q: 'Los valores', t: 'Colores, tamaños y radios del componente, que apuntan a los semánticos.' }];
  function letrasDe(txt) { var m = String(txt).match(/^\s*((?:Gen|C|G|P|T)(?:\s*,\s*(?:Gen|C|G|P|T))*)(?![a-zñ])/); return m ? m[1].split(/\s*,\s*/) : []; }
  function seccionesSpec(texto) {
    var secs = [{ titulo: 'Cabecera', letras: [], aparte: false }], actual = secs[0];
    String(texto || '').split(/\r?\n/).forEach(function (l, i) {
      var h = l.match(/^##\s+(.*)$/);
      if (h) { actual = { titulo: h[1].trim(), letras: [], aparte: false }; secs.push(actual); return; }
      var cs = l.match(/<!--([\s\S]*?)(-->|$)/g) || [];
      cs.forEach(function (c) {
        var t = c.replace(/^<!--/, '').replace(/-->$/, ''), cab = t.match(/·\s*(.*)$/);
        if (i < 6 && actual === secs[0] && !cab) return; // el comentario general de la plantilla
        (letrasDe(cab && actual === secs[0] ? cab[1] : t)).forEach(function (x) { if (actual.letras.indexOf(x) < 0) actual.letras.push(x); });
        if (/solo si/.test(t)) actual.aparte = true;
      });
    });
    return secs;
  }
  // Las filas de la primera tabla de la norma cuya cabecera empieza por «cabecera».
  function tablaNorma(norma, cabecera) {
    var ls = String(norma || '').split(/\r?\n/), i = ls.findIndex(function (l) { return l.indexOf('| ' + cabecera + ' |') === 0; });
    if (i < 0) return [];
    var filas = [];
    for (var j = i + 2; j < ls.length && /^\|/.test(ls[j]); j++) filas.push(ls[j].replace(/^\|/, '').replace(/\|\s*$/, '').split(' | ').map(function (c) { return c.trim(); }));
    return filas;
  }
  function chip(l) { return '<span class="esq-l esq-l-' + l.toLowerCase() + '">' + esc(l) + '</span>'; }
  var CONTROLA = { 'el diseño': 'dis', 'quien lo usa': 'uso', 'la persona; lo guarda quien lo usa': 'per', 'la plataforma': 'pla', 'el componente': 'com', 'la norma': 'nor' };
  function esquema(modelo, b) {
    if (b.tipo === 'spec') {
      var secs = seccionesSpec(modelo.plantillaSpec);
      if (secs.length < 2) return '<p class="vacio">Falta <code>componentes/_plantilla-spec.md</code>: sin ella no hay esquema de la spec.</p>';
      var EN_CONTRATO = ['api', 'contrato completo · json'];
      return '<div class="esq esq-spec" id="esq-spec">' +
        '<div class="esq-col"><p class="esq-cab">Se escribe a mano · la fuente</p>' + FUENTES_SPEC.map(function (x) {
          return '<div class="esq-fu esq-fu-' + x.l.toLowerCase() + '"' + (x.l === 'C' ? ' id="esq-contrato"' : '') + '><p class="esq-fu-a">' + chip(x.l) + '<code>' + esc(x.a) + '</code></p><p><b>' + esc(x.q) + '.</b> ' + esc(x.t) + '</p></div>';
        }).join('') + '</div>' +
        '<div class="esq-flecha" aria-hidden="true">lo lee →</div>' +
        '<div class="esq-gen"><strong>Generador</strong><code>dsdd-figma-spec-componente.mjs</code><span>Junta los cuatro y escribe la spec. Nadie la escribe a mano.</span></div>' +
        '<div class="esq-flecha" aria-hidden="true">genera →</div>' +
        '<div class="esq-col"><p class="esq-cab">Se genera · nunca se edita a mano</p><div class="esq-spec-doc"><strong>La spec de un componente</strong><small>' + secs.length + ' secciones · una por plataforma: web, Android e iOS</small><ol start="0">' +
          secs.map(function (x) {
            var dentro = EN_CONTRATO.indexOf(x.titulo.toLowerCase()) >= 0;
            return '<li' + (dentro ? ' class="esq-dentro" data-contrato="1"' : '') + '><span>' + esc(x.titulo) + (x.aparte ? ' <em>(solo si tiene hijos)</em>' : '') + '</span><span class="esq-ls">' + x.letras.map(chip).join('') + '</span></li>';
          }).join('') + '</ol></div>' +
          '<div class="esq-vive"><p><b>Vive en el repositorio:</b> <code>generado/specs/&lt;id&gt;.&lt;plataforma&gt;.md</code>, en Markdown.</p><p><b>Y en Figma:</b> la spec nativa junto al máster de cada plataforma. Es la misma spec.</p></div></div>' +
        '<div class="esq-nota"><p><b>¿Uno va dentro del otro?</b> La spec lleva una <b>copia</b> del contrato en las dos secciones resaltadas: «Contrato completo · JSON», literal y con su huella, y «API», que la explica en tablas. El original es el archivo del contrato, y es el que manda.</p></div>' +
        '<p class="esq-ley">' + LETRAS.map(function (l) { return chip(l) + ' ' + ({ C: 'contrato', G: 'guía', P: 'plataformas', T: 'tokens', Gen: 'lo calcula el generador' })[l]; }).join(' · ') + '</p></div>';
    }
    // tipo: contrato
    var partes = tablaNorma(modelo.norma, 'Parte'), campos = tablaNorma(modelo.norma, 'Campo');
    if (!partes.length || !campos.length) return '<p class="vacio">Faltan las tablas de la norma del contrato: sin ellas no hay esquema.</p>';
    var nombre = function (c) { return (c.match(/`([^`]+)`/g) || []).map(function (x) { return x.replace(/`/g, ''); }); };
    var iApi = campos.findIndex(function (f) { return /^La API/.test(f[0]); });
    var identidad = campos.slice(0, iApi).filter(function (f) { return nombre(f[0])[0] !== '$schema'; });
    var reglas = campos.slice(iApi + 1);
    var api = partes.filter(function (f) { return nombre(f[0])[0] !== 'constraints'; }), cons = partes.filter(function (f) { return nombre(f[0])[0] === 'constraints'; });
    var tarjeta = function (f) {
      var n = nombre(f[0])[0], k = CONTROLA[f[1]] || 'otro';
      return '<div class="esq-parte" data-parte="' + esc(n) + '"><code class="esq-pn">' + esc(n) + '</code><span class="esq-ctl esq-ctl-' + k + '">' + esc(f[1]) + '</span><p>' + inline(f[2]) + '</p>' + (f[3] ? '<p class="esq-ej"><b>Ejemplo:</b> ' + inline(f[3]) + '</p>' : '') + '</div>';
    };
    var campo = function (f) { return '<div class="esq-campo"><span>' + inline(f[0]) + (f[1] === 'sí' ? '' : ' <em>(opcional)</em>') + '</span><p>' + inline(f[2]) + '</p></div>'; };
    return '<div class="esq esq-contrato" id="esq-contrato-dentro"><p class="esq-cab esq-cab-c">' + chip('C') + ' <code>&lt;id&gt;.contrato.json</code> por dentro</p><div class="esq-tres">' +
      '<div class="esq-bloque"><h4>1 · Identidad</h4><p class="esq-sub">Quién es el componente.</p>' + identidad.map(campo).join('') + '</div>' +
      '<div class="esq-bloque esq-api"><h4>2 · API, ordenada por quién controla cada valor</h4><p class="esq-sub">' + api.length + ' partes, en este orden en todo contrato.</p><div class="esq-partes">' + api.map(tarjeta).join('') + '</div></div>' +
      '<div class="esq-bloque"><h4>3 · Reglas y verificación</h4><p class="esq-sub">Lo que comprueba una máquina y lo que queda por decidir.</p>' + cons.map(tarjeta).join('') + reglas.map(campo).join('') + '</div>' +
      '</div><p class="esq-ley">Sale de las tablas de la <a href="#/fuente-de-verdad/norma-contrato">norma del contrato</a>: si cambian, cambia este esquema.</p></div>';
  }
  function cuerpoPagina(modelo, md) {
    // En una página, «##» es un título de sección (h2); markdown() los da un nivel más abajo porque en la ficha van
    // dentro de una pestaña. Se suben aquí, solo en el texto, antes de juntarlo con las vistas.
    var subir = subirTitulos;
    var h = trocear(md).map(function (t) { return t.bloque ? (t.bloque.error ? '' : t.clase === 'esquema' ? esquema(modelo, t.bloque) : vista(modelo, t.bloque)) : subir(markdown(t.md)); }).join('\n');
    // «### Correcto» / «### Incorrecto» (o «### DO» / «### DON'T») + lista → la misma pareja que la ficha
    return h.replace(/<h3>(Correcto|DO)<\/h3>\s*(<[uo]l>[\s\S]*?<\/[uo]l>)\s*<h3>(Incorrecto|DON(?:&#39;|')T)<\/h3>\s*(<[uo]l>[\s\S]*?<\/[uo]l>)/g, function (_, t1, a, t2, b) {
      return '<div class="dodont"><div class="do"><h3>' + t1 + '</h3>' + a + '</div><div class="dont"><h3>' + t2 + '</h3>' + b + '</div></div>';
    });
  }
  function paginasPorSeccion(modelo) {
    var res = {};
    Object.keys(modelo.paginas || {}).forEach(function (r) {
      // «menu: false» (F7): la página existe y se enlaza, pero no sale en el menú, en las portadas ni en anterior/siguiente
      var pg = modelo.paginas[r]; if (r === '/' || !pg.doc.meta || pg.doc.meta.menu === false) return;
      var sec = pg.doc.meta.section || 'Otras'; (res[sec] = res[sec] || []).push(r);
    });
    Object.keys(res).forEach(function (sec) { res[sec].sort(function (a, b) { return (num(modelo.paginas[a].doc.meta.order) - num(modelo.paginas[b].doc.meta.order)) || a.localeCompare(b); }); });
    return res;
  }
  // ---------------------------------------------------------------- banners y portadas (F2 del rediseño, 15/11/2026)
  // el responsable del DSDD: «me gustan esos banners de arriba de cada sección, implementa algo similar» (Backbase). La ilustración es un SVG
  // que se genera aquí: una rejilla diagonal, una loseta en perspectiva con el glifo de la sección y una curva. Sus colores
  // son clases (Pagina.html) con las variables del chasis, nunca un valor de token; el tema oscuro del chasis (F8) las cambia.
  // Por el nombre de la sección (SECCIONES)
  var MOTIVO = { 'Inicio': 'inicio', 'Empezar': 'empezar', 'Fundamentos': 'fundamentos', 'Componentes': 'componentes', 'Patterns': 'patterns', 'Contenido': 'contenido', 'Accesibilidad': 'accesibilidad', 'Fuente de verdad': 'fuente' };
  var GLIFOS = {
    inicio: '<circle class="bi-glifo-acento" cx="-24" cy="0" r="10"/><circle class="bi-glifo" cx="0" cy="0" r="10"/><circle class="bi-glifo" cx="24" cy="0" r="10"/>',
    empezar: '<path class="bi-glifo" d="M-26 -9 L8 -9 L8 -24 L30 0 L8 24 L8 9 L-26 9 Z"/>',
    fundamentos: '<rect class="bi-glifo" x="-24" y="-24" width="20" height="20" rx="3"/><rect class="bi-glifo-acento" x="4" y="-24" width="20" height="20" rx="3"/><rect class="bi-glifo" x="-24" y="4" width="20" height="20" rx="3" opacity=".7"/><rect class="bi-glifo" x="4" y="4" width="20" height="20" rx="3" opacity=".45"/>',
    componentes: '<rect class="bi-glifo" x="-26" y="-24" width="52" height="12" rx="6"/><rect class="bi-glifo-acento" x="-26" y="-6" width="36" height="12" rx="6"/><rect class="bi-glifo" x="-26" y="12" width="44" height="12" rx="6" opacity=".7"/>',
    fuente: '<path class="bi-glifo" d="M-20 -26 L10 -26 L22 -14 L22 26 L-20 26 Z"/><rect class="bi-glifo-acento" x="-12" y="-8" width="26" height="5" rx="2"/><rect class="bi-glifo-acento" x="-12" y="2" width="26" height="5" rx="2"/><rect class="bi-glifo-acento" x="-12" y="12" width="18" height="5" rx="2"/>',
    // patterns: una tarjeta con sus piezas dentro (CDS-T29)
    patterns: '<rect class="bi-glifo" x="-26" y="-26" width="52" height="52" rx="6" opacity=".55"/><rect class="bi-glifo-acento" x="-18" y="-18" width="36" height="16" rx="3"/><rect class="bi-glifo" x="-18" y="4" width="22" height="6" rx="3"/><rect class="bi-glifo" x="-18" y="14" width="36" height="6" rx="3"/>',
    // contenido: un bocadillo con dos líneas de texto (CDS-T44)
    contenido: '<path class="bi-glifo" d="M-26 -22 L26 -22 L26 12 L-4 12 L-16 26 L-14 12 L-26 12 Z"/><rect class="bi-glifo-acento" x="-16" y="-12" width="32" height="6" rx="3"/><rect class="bi-glifo-acento" x="-16" y="0" width="20" height="6" rx="3"/>',
    accesibilidad: '<circle class="bi-glifo" cx="0" cy="-17" r="7"/><path class="bi-glifo" d="M-24 -5 L24 -5 L24 3 L7 3 L12 26 L4 26 L0 10 L-4 26 L-12 26 L-7 3 L-24 3 Z"/>'
  };
  function ilustracion(motivo) {
    var rej = '';
    for (var x = -220; x <= 380; x += 26) rej += 'M' + x + ' 0 L' + (x + 220) + ' 220 M' + (x + 220) + ' 0 L' + x + ' 220 ';
    return '<svg class="banner-ilus" viewBox="0 0 360 220" aria-hidden="true" focusable="false"><path class="bi-rej" d="' + rej + '"/>' +
      '<path class="bi-curva" d="M0 178 C 80 130, 150 214, 228 160 S 330 112, 360 132"/>' +
      '<polygon class="bi-izq" points="160,92 230,132 230,154 160,114"/><polygon class="bi-der" points="230,132 300,92 300,114 230,154"/>' +
      '<polygon class="bi-tapa" points="230,52 300,92 230,132 160,92"/>' +
      // el glifo va pintado sobre la tapa, en perspectiva; la figura de accesibilidad, de pie encima (tumbada no se leía)
      (motivo === 'accesibilidad' ? '<g transform="translate(230 70) scale(1.05)">' : '<g transform="translate(230 92) scale(1 0.5714) rotate(45)">') + (GLIFOS[motivo] || GLIFOS.inicio) + '</g></svg>';
  }
  function banner(ceja, tit, frase, motivo) {
    return '<header class="banner banner-' + esc(motivo || 'inicio') + '"><div class="banner-txt">' + (ceja ? '<p class="banner-ceja">' + esc(ceja) + '</p>' : '') +
      '<h1>' + esc(tit) + '</h1>' + (frase ? '<p class="banner-frase">' + esc(frase) + '</p>' : '') + '</div>' + ilustracion(motivo) + '</header>';
  }
  // Las tarjetas de unas páginas: su título y su descripción
  function tarjetasPaginas(modelo, rutas, clase) {
    return '<div class="tarjetas' + (clase ? ' ' + clase : '') + '">' + rutas.map(function (x) {
      var pp = propia(x); if (pp) return '<a class="tarjeta" href="#' + esc(x) + '"><span class="cifra-nombre">' + esc(pp.titulo) + '</span><small>' + esc(pp.frase) + '</small></a>';
      var mm = modelo.paginas[x].doc.meta || {};
      return '<a class="tarjeta" href="#' + esc(x) + '"><span class="cifra-nombre">' + esc(mm.portada ? mm.section : mm.title || x) + '</span>' + (mm.description ? '<small>' + esc(mm.description) + '</small>' : '') + '</a>';
    }).join('') + '</div>';
  }
  function portadaDe(modelo, sec) { return (paginasPorSeccion(modelo)[sec] || []).filter(function (x) { return (modelo.paginas[x].doc.meta || {}).portada === true; })[0] || null; }
  // La primera página de una sección: a donde lleva su miga (desde F2, su portada, que va la primera por order: 0).
  function rutaSeccion(modelo, sec) { var l = paginasPorSeccion(modelo)[sec]; return l && l.length ? l[0] : ''; }
  // Pie de página (F1, 15/11/2026): anterior y siguiente dentro de la sección, última actualización y cómo mejorarla.
  function piePagina(modelo, r, lectura) {
    var pg = modelo.paginas[r], sec = (pg.doc.meta || {}).section, l = sec ? (paginasPorSeccion(modelo)[sec] || []) : [], i = l.indexOf(r);
    var tit = function (x) { return (modelo.paginas[x].doc.meta || {}).title || x; };
    var ant = i > 0 ? l[i - 1] : null, sig = i >= 0 && i < l.length - 1 ? l[i + 1] : null;
    var f = lectura && lectura.ficheros && lectura.ficheros[pg.archivo];
    return (ant || sig ? '<nav class="pag-sig" aria-label="Páginas de ' + esc(sec) + '">' +
        (ant ? '<a class="ps-ant" href="#' + esc(ant) + '"><small>Anterior</small>' + esc(tit(ant)) + '</a>' : '<span></span>') +
        (sig ? '<a class="ps-sig" href="#' + esc(sig) + '"><small>Siguiente</small>' + esc(tit(sig)) + '</a>' : '<span></span>') + '</nav>' : '') +
      '<p class="nota fuente-pag">' + (f && f.modificado ? 'Última actualización: ' + esc(f.modificado) + ' · ' : '') + 'Fuente: <code>' + esc(pg.archivo) + '</code>' +
      (modelo.paginas['/empezar/contribuir'] && r !== '/empezar/contribuir' ? ' · ' + enlace('/empezar/contribuir', 'Ayuda a mejorar esta página') : '') + '</p>';
  }
  function paginaMd(modelo, r, lectura) {
    var pg = modelo.paginas[r], m = pg.doc.meta || {};
    var t = m.title || r, sec = m.section || '';
    // Portada de sección (F2): banner con el nombre de la sección y su frase, el texto de la página y sus páginas en tarjetas
    if (m.portada === true && sec) {
      var hijas = (paginasPorSeccion(modelo)[sec] || []).filter(function (x) { return x !== r; }).concat(PROPIAS.filter(function (x) { return x.seccion === sec; }).map(function (x) { return x.ruta; }));
      var cuerpo = String(pg.doc.cuerpo || '').trim() ? '<div class="md">' + cuerpoPagina(modelo, pg.doc.cuerpo) + '</div>' : '';
      return seccion(r, sec, migas([['/', 'Inicio'], ['', sec]]), banner('Sección', sec, m.description, MOTIVO[sec]) + cuerpo +
        '<h2 class="sec-tarjetas">En esta sección</h2>' + tarjetasPaginas(modelo, hijas, 'tarjetas-sec') + piePagina(modelo, r, lectura), 'portada');
    }
    var h = (sec ? '<p class="ceja">' + esc(sec) + '</p>' : '') + titulo(t) + (m.description ? '<p class="intro">' + esc(m.description) + '</p>' : '') +
      '<div class="md">' + conIndice('p' + slug(r), cuerpoPagina(modelo, pg.doc.cuerpo)) + '</div>' + piePagina(modelo, r, lectura);
    return seccion(r, t, migas([['/', 'Inicio']].concat(sec && sec !== t ? [[rutaSeccion(modelo, sec), sec]] : []).concat([['', t]])), h);
  }
  // Los componentes con página: un hijo (partOf) no sale en el menú, en el índice ni en las listas, y no tiene ficha (13/11/2026)
  function padreDe(modelo, id) { var m = modelo.componentes[id] && modelo.componentes[id].contrato && modelo.componentes[id].contrato.meta; return m && m.partOf ? m.partOf : null; }
  function conPagina(modelo) { return Object.keys(modelo.componentes).filter(function (id) { return !padreDe(modelo, id); }).sort(); }
  function paginaInicio(modelo, lectura) {
    var ids = conPagina(modelo);
    var pi = modelo.paginas && modelo.paginas['/'] && modelo.paginas['/'].doc.meta ? modelo.paginas['/'] : null;
    // Inicio (F2 del rediseño, 15/11/2026): banner, qué es, accesos por perfil, las secciones y el estado de la fuente
    var hay = function (x) { return modelo.paginas[x] ? x : null; };
    var PERFILES = [['Diseñar', 'Bibliotecas de Figma, variables y cómo se trabaja con ellas.', hay('/empezar/para-disenar')],
      ['Desarrollar', 'Tokens en código, convenciones y cómo usar los componentes.', hay('/empezar/para-desarrollar')],
      ['Trabajar con IA', 'Contratos y specs que leen las personas y los agentes.', hay('/empezar/trabajar-con-ia')]].filter(function (x) { return x[2]; });
    var tarjetaSec = function (ruta, nombre, frase) { return '<a class="tarjeta" href="#' + esc(ruta) + '"><span class="cifra-nombre">' + esc(nombre) + '</span><small>' + esc(frase) + '</small></a>'; };
    // Las secciones, en el orden del menú: la portada de cada una, y Componentes
    var tarjetasSecciones = SECCIONES.filter(function (x) { return x !== 'Inicio'; }).map(function (x) {
      if (x === 'Componentes') return tarjetaSec('/componentes', 'Componentes', 'Los ' + ids.length + ' componentes, cada uno con su contrato y una ficha con Web, Android e iOS.');
      if (x === 'Patterns') return conPatterns(modelo).length ? tarjetaSec('/patterns', 'Patterns', 'Los ' + conPatterns(modelo).length + ' patterns: composiciones, plantillas y guías hechas con los componentes del DSDD.') : '';
      var pt = portadaDe(modelo, x); return pt ? tarjetaSec(pt, x, (modelo.paginas[pt].doc.meta || {}).description || '') : '';
    }).join('');
    var cab = (pi ? banner('Gerencia de Diseño de Producto', pi.doc.meta.title || 'Design System Dirección Digital', pi.doc.meta.description, 'inicio') + (String(pi.doc.cuerpo || '').trim() ? '<div class="md">' + cuerpoPagina(modelo, pi.doc.cuerpo) + '</div>' : '')
      : banner('Gerencia de Diseño de Producto', 'Design System Dirección Digital', '', 'inicio')) +
      (PERFILES.length ? '<h2>Empieza por tu perfil</h2><div class="tarjetas tarjetas-perfil" id="inicio-perfiles">' + PERFILES.map(function (x) { return tarjetaSec(x[2], x[0], x[1]); }).join('') + '</div>' : '') +
      '<h2>Secciones</h2><div class="tarjetas" id="inicio-secciones">' + tarjetasSecciones + '</div>' + novedadesInicio(modelo) +
      '<h2>Estado de la fuente de verdad</h2>';
    var h = cab + '<p class="intro">Este site es <strong>solo de consulta</strong>: no guarda ningún valor. Todo lo que ve sale, en cada carga, de los ficheros <code>.json</code> (tokens en formato DTCG 2025.10 y contratos) y <code>.md</code> (guías, implementaciones de plataforma y páginas) de la carpeta de Drive. Para cambiar algo se cambia el fichero y se recarga la página.</p>' +
      '<div class="tarjetas">' +
      '<a class="tarjeta" href="#/fuente-de-verdad/validacion"><span class="cifra ' + (modelo.errores ? 'malo' : 'bueno') + '">' + modelo.errores + '</span><span>errores</span><small>' + modelo.advertencias + ' avisos</small></a>' +
      '<a class="tarjeta" href="#/fundamentos/tokens/todos"><span class="cifra">' + Object.keys(modelo.tokens).length + '</span><span>tokens</span><small>primitivos, semánticos y de componente</small></a>' +
      '<a class="tarjeta" href="#/componentes"><span class="cifra">' + ids.length + '</span><span>componente(s)</span><small>' + ids.map(esc).join(', ') + '</small></a>' +
      '<a class="tarjeta" href="#/fuente-de-verdad/ficheros"><span class="cifra">' + Object.keys(lectura.ficheros).length + '</span><span>ficheros leídos</span><small>de la carpeta de Drive</small></a>' +
      '</div>';
    if (lectura.duplicados && lectura.duplicados.length) h += '<p class="alerta">Hay ficheros con el mismo nombre en Drive; se usó el más reciente: ' + lectura.duplicados.map(function (d) { return '<code>' + esc(d) + '</code>'; }).join(', ') + '</p>';
    return seccion('/', 'Inicio', '', h);
  }
  // Los componentes por función (la «category» del contrato), en el orden de NOMBRE_CATEGORIA; sin una conocida, en «Otros»
  function porCategoria(modelo) {
    var g = {};
    conPagina(modelo).forEach(function (id) { var m = (modelo.componentes[id].contrato && modelo.componentes[id].contrato.meta) || {}, k = NOMBRE_CATEGORIA[m.category] ? m.category : 'otros'; (g[k] = g[k] || []).push(id); });
    return Object.keys(NOMBRE_CATEGORIA).concat(['otros']).filter(function (k) { return g[k]; }).map(function (k) { return { clave: k, nombre: NOMBRE_CATEGORIA[k] || 'Otros', ids: g[k] }; });
  }
  // Para el filtro por plataforma: un componente «está» en una plataforma si declara alguna tecnología en ella, sea cual sea su
  // estado (uno «Planificado» se ve, con ese estado). Y su estado en cada una, para el filtro por estado
  function platsDe(modelo, id) { return PLATAFORMAS.filter(function (p) { return Object.keys(tecnologias(modelo.componentes[id], p)).length; }); }
  function estadosDe(m) { return PLATAFORMAS.map(function (p) { return p + ':' + ((m.platforms || {})[p] || ''); }).join(' '); }
  function filtrable(modelo, id, m) { return ' data-comp="' + esc(id) + '" data-plats="' + esc(platsDe(modelo, id).join(' ')) + '" data-estados="' + esc(estadosDe(m)) + '"'; }
  // Las tres últimas versiones, de la página Novedades (que se genera de las etiquetas: herramientas/generar-novedades.mjs)
  function novedadesInicio(modelo) {
    var pn = modelo.paginas['/empezar/novedades'];
    if (!pn || !pn.doc.meta) return '';
    var ult = String(pn.doc.cuerpo || '').split('\n').filter(function (l) { return /^- \*\*v\d+\.\d+\.\d+\*\* · /.test(l); }).slice(0, 3);
    if (!ult.length) return '';
    return '<h2>Novedades</h2><ul class="novedades-inicio" id="inicio-novedades">' + ult.map(function (l) { var m = l.match(/^- \*\*(v[\d.]+)\*\* · (.*)$/); return '<li><strong>' + esc(m[1]) + '</strong> ' + inline(m[2]) + '</li>'; }).join('') +
      '</ul><p>' + enlace('/empezar/novedades', 'Todas las novedades') + '</p>';
  }
  function paginaComponentes(modelo) {
    var ids = conPagina(modelo), meta = function (id) { return (modelo.componentes[id].contrato && modelo.componentes[id].contrato.meta) || {}; };
    var h = banner('Componentes', 'Todos los componentes', 'Un contrato común para Web, Android e iOS, y una ficha por componente con las tres plataformas dentro.', 'componentes') +
      '<form class="filtro-comp" data-filtro-comp><label>Plataforma <select name="plat"><option value="">Todas</option>' + PLATAFORMAS.map(function (p) { return '<option value="' + p + '">' + esc(NOMBRE_PLATAFORMA[p]) + '</option>'; }).join('') +
      '</select></label><label>Estado <select name="estado"><option value="">Todos</option>' + Object.keys(NOMBRE_ESTADO).map(function (e) { return '<option value="' + e + '">' + esc(NOMBRE_ESTADO[e]) + '</option>'; }).join('') +
      '</select></label><p class="nota" aria-live="polite" data-filtro-cuenta>' + ids.length + ' componentes</p></form>' +
      porCategoria(modelo).map(function (g) {
        return '<h2 class="grupo-comp">' + esc(g.nombre) + ' <span class="cuenta">' + g.ids.length + '</span></h2><div class="tarjetas">' + g.ids.map(function (id) {
          var m = meta(id);
          return '<a class="tarjeta" href="#' + esc(rutaComponente(id)) + '"' + filtrable(modelo, id, m) + '><span class="cifra-nombre">' + esc(m.name || id) + '</span><small>' + esc(m.description || '') + '</small><span class="chips">' +
            PLATAFORMAS.map(function (p) { return '<span class="mini">' + esc(NOMBRE_PLATAFORMA[p]) + '</span> ' + estadoHtml(m.platforms && m.platforms[p]); }).join(' ') + '</span></a>';
        }).join('') + '</div>';
      }).join('') +
      // La matriz de estados (antes, una página por plataforma en /plataformas/*): cada tecnología lleva a la ficha con ella elegida
      '<h2 class="grupo-comp">Matriz de estados</h2><p class="nota">El estado de cada componente en cada plataforma y sus tecnologías. Sale de los contratos y de los documentos de cada plataforma: nadie la mantiene a mano.</p>' +
      '<div class="tabla"><table class="matriz"><thead><tr><th>Componente</th>' + PLATAFORMAS.map(function (p) { return '<th>' + esc(NOMBRE_PLATAFORMA[p]) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      ids.map(function (id) {
        var m = meta(id);
        return '<tr' + filtrable(modelo, id, m) + '><td>' + enlace(rutaComponente(id), m.name || id) + '</td>' + PLATAFORMAS.map(function (p) {
          var t = tecnologias(modelo.componentes[id], p);
          return '<td>' + estadoHtml(m.platforms && m.platforms[p]) + Object.keys(t).map(function (k) { return ' <a href="#' + esc(rutaComponente(id)) + '" data-elegir-ir="' + esc(p + '/' + k) + '">' + esc(nombreTec(k, t[k])) + '</a>'; }).join(' ·') + '</td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
    return seccion('/componentes', 'Todos los componentes', migas([['/', 'Inicio'], ['', 'Componentes']]), h);
  }
  function navegacion(modelo) {
    var ids = conPagina(modelo);
    var grupo = function (nombre, abierto, cuerpo) { return '<details class="nav-grupo"' + (abierto ? ' open' : '') + '><summary>' + esc(nombre) + '</summary><div class="nav-cuerpo">' + cuerpo + '</div></details>'; };
    // Por función (F4, 15/11/2026), con su recuento; cada grupo plegado, y se abre solo el que contiene la ficha activa (Pagina.html).
    // Cada componente lleva sus plataformas y su estado en cada una: el menú enseña el de la plataforma elegida y esconde los que no
    // la tienen. Hasta la F4 eran dos grupos, Web y App, con una entrada por plataforma.
    var comp = '<a href="#/componentes">Todos los componentes</a>' + porCategoria(modelo).map(function (g) {
      return '<details class="nav-subgrupo" data-grupo="' + esc(g.nombre) + '"><summary>' + esc(g.nombre) + ' <span class="cuenta">' + g.ids.length + '</span></summary><div class="nav-subcuerpo">' +
        g.ids.map(function (id) {
          var m = (modelo.componentes[id].contrato && modelo.componentes[id].contrato.meta) || {};
          return '<a href="#' + esc(rutaComponente(id)) + '" data-componente="' + esc(id) + '"' + filtrable(modelo, id, m) + '>' + esc(m.name || id) + ' ' +
            PLATAFORMAS.map(function (p) { return '<span data-solo-plat="' + p + '">' + estadoHtml(m.platforms && m.platforms[p]) + '</span>'; }).join('') + '</a>';
        }).join('') + '</div></details>';
    }).join('');
    var porSec = paginasPorSeccion(modelo);
    // Los enlaces de una sección (F3): su portada y sus páginas sueltas, y las que llevan «grupo:» (o una propia con grupo), en su
    // subgrupo plegado, que Pagina.html abre solo si contiene la página activa
    var enlacesDe = function (sec) {
      var sueltos = '', grupos = {}, orden = [];
      var meter = function (g, html) { if (!g) { sueltos += html; return; } if (grupos[g] === undefined) { grupos[g] = ''; orden.push(g); } grupos[g] += html; };
      (porSec[sec] || []).forEach(function (r) { var m = modelo.paginas[r].doc.meta; meter(m.grupo, enlace(r, m.title || r)); });
      PROPIAS.forEach(function (x) {
        if (x.seccion !== sec) return;
        meter(x.grupo, x.ruta === '/fuente-de-verdad/validacion' ? '<a href="#' + esc(x.ruta) + '">' + esc(x.titulo) + ' <span class="cuenta' + (modelo.errores ? ' c-error' : '') + '">' + (modelo.errores + modelo.advertencias) + '</span></a>' : enlace(x.ruta, x.titulo));
      });
      return sueltos + orden.map(function (g) { return '<details class="nav-subgrupo" data-grupo="' + esc(g) + '"><summary>' + esc(g) + '</summary><div class="nav-subcuerpo">' + grupos[g] + '</div></details>'; }).join('');
    };
    var conAlgo = function (sec) { return sec === 'Componentes' || (sec === 'Patterns' && conPatterns(modelo).length) || porSec[sec] || PROPIAS.some(function (x) { return x.seccion === sec; }); };
    var pat = '<a href="#/patterns">Todos los patterns</a>' + conPatterns(modelo).map(function (id) { var m = modelo.patterns[id].meta; return '<a href="#' + esc(rutaPattern(id)) + '" data-pattern="' + esc(id) + '">' + esc(m.name || id) + '</a>'; }).join('');
    var h = '<a class="nav-inicio" href="#/">Inicio</a>';
    SECCIONES.filter(function (sec) { return sec !== 'Inicio' && conAlgo(sec); }).concat(Object.keys(porSec).filter(function (sec) { return SECCIONES.indexOf(sec) < 0; }).sort()).forEach(function (sec) {
      if (sec === 'Componentes') { h += grupo('Componentes', false, comp); return; }
      if (sec === 'Patterns') { h += grupo('Patterns', false, pat); return; }
      var lista = porSec[sec] || [];
      if (lista.length === 1 && !PROPIAS.some(function (x) { return x.seccion === sec; }) && modelo.paginas[lista[0]].doc.meta.title === sec) h += '<a class="nav-inicio" href="#' + esc(lista[0]) + '">' + esc(sec) + '</a>';
      else h += grupo(sec, false, enlacesDe(sec));   // plegados: Pagina.html abre solo el de la página activa
    });
    return h;
  }
  function planos(mapa) {
    var tokens = {};
    Object.keys(mapa).forEach(function (k) {
      var t = mapa[k]; if (t.error) return;
      // El alfa viaja con el color: un fondo transparente no puede llegar a la vista previa como negro opaco
      if (t.tipo === 'color' && t.final && /^#[0-9a-fA-F]{6}$/.test(t.final.hex || '')) tokens[k] = rgbaDe(t.final);
      else if (t.tipo === 'number' && typeof t.final === 'number') tokens[k] = t.final;
      // Una sombra viaja ya en CSS, para la vista previa de lo que flota (14/11/2026, el Toast)
      else if (t.tipo === 'shadow' && t.final) tokens[k] = sombraCss(t.final);
      else if (t.tipo === 'dimension' && t.final && typeof t.final.value === 'number') tokens[k] = t.final.unit === 'rem' ? t.final.value * 16 : t.final.value;
      else if (t.tipo === 'fontWeight') tokens[k] = typeof t.final === 'number' ? t.final : PESOS[t.final];
      else if (t.tipo === 'fontFamily') tokens[k] = Array.isArray(t.final) ? t.final.join(', ') : String(t.final);
      // Duración en ms y curva como cubic-bezier(…), un texto que no cambia de un tema a otro (14/11/2026): el giro del Spinner sale de sus tokens
      else if (t.tipo === 'duration' && t.final && typeof t.final.value === 'number') tokens[k] = t.final.unit === 's' ? t.final.value * 1000 : t.final.value;
      else if (t.tipo === 'cubicBezier' && Array.isArray(t.final) && t.final.length === 4 && t.final.every(function (x) { return typeof x === 'number' && isFinite(x); })) tokens[k] = 'cubic-bezier(' + t.final.join(', ') + ')';
      // Un estilo de texto viaja desglosado, para la vista previa de los componentes tipográficos (13/11/2026)
      else if (t.tipo === 'typography' && esObjeto(t.final)) {
        var v = t.final;
        if (v.fontFamily) tokens[k + '.font-family'] = Array.isArray(v.fontFamily) ? v.fontFamily.join(', ') : String(v.fontFamily);
        if (esObjeto(v.fontSize)) tokens[k + '.font-size'] = pxDe(v.fontSize);
        if (v.fontWeight !== undefined) tokens[k + '.font-weight'] = typeof v.fontWeight === 'number' ? v.fontWeight : PESOS[v.fontWeight];
        if (typeof v.lineHeight === 'number') tokens[k + '.line-height'] = v.lineHeight;
      }
    });
    return tokens;
  }
  // CDS-T71v2: lectura opcional para incluir _vf (versión de caché de fichas) en D.
  function datosCliente(modelo, lectura) {
    // Lo que necesita la vista previa: tokens resueltos (solo hex, números y textos) y la forma de cada componente.
    // alias: dirección de antes → la de ahora; plataformaDe: la plataforma (y tecnología) que una dirección de antes deja elegida
    var comps = {}, alias = {}, plataformaDe = {};
    Object.keys(RUTAS_VIEJAS).forEach(function (k) { alias[k] = RUTAS_VIEJAS[k]; });
    // Los tokens de un componente: a su ficha, pestaña Anatomía (la de un hijo, a la de su padre)
    Object.keys(modelo.tokens).forEach(function (k) {
      var t = modelo.tokens[k]; if (t.nivel !== 'componente') return;
      var c = t.archivo.replace(/^tokens\/componentes\/|\.tokens\.json$/g, ''), f = padreDe(modelo, c) || c;
      alias['/tokens/componentes/' + c] = modelo.componentes[f] && modelo.componentes[f].contrato && modelo.componentes[f].contrato.meta ? rutaComponente(f) + '/anatomia' : '/fundamentos/tokens/todos';
    });
    var tokens = planos(modelo.tokens), temas = {};
    // De cada tema solo viaja el color que cambia: lo demás es igual que en Coppel Light
    Object.keys(modelo.temas || {}).forEach(function (id) {
      var todos = planos(modelo.temas[id].tokens), propios = {};
      Object.keys(todos).forEach(function (k) { if (todos[k] !== tokens[k]) propios[k] = todos[k]; });
      temas[id] = { nombre: modelo.temas[id].nombre, tokens: propios };
    });
    Object.keys(modelo.componentes).forEach(function (id) {
      var m = modelo.componentes[id].contrato && modelo.componentes[id].contrato.meta || {};
      var variante = (m.config || []).filter(function (p) { return p && p.name === 'variant'; })[0] || {};
      var talla = (m.config || []).filter(function (p) { return p && p.name === 'size'; })[0] || {};
      // Un componente tipográfico se pinta con su estilo y con el primer rol de config.color (13/11/2026)
      var colorTipo = (m.config || []).filter(function (x) { return x && x.name === 'color' && Array.isArray(x.tokens); })[0];
      comps[id] = { grupos: esObjeto(variante.tokenGroups) ? variante.tokenGroups : (GRUPOS_VISTA[id] || {}), etiqueta: m.name || id, talla: talla.default || '', interacciones: INTERACCIONES[id] || [],
        tipografico: m.category === 'typography', color: colorTipo ? colorTipo.tokens[0] : '',
        // Lo que pinta un proveedor (norma 1.6.0, CDS-T118) no tiene tokens: la vista previa lee los ajustes de su tabla
        proveedor: esObjeto(m.vendorRendered) ? ajustesProveedor(modelo.componentes[id]) : null };
      // Las rutas de un hijo llevan a la ficha de su padre: no tiene la suya
      // Las fichas de antes de la F4 (una por plataforma y tecnología) llevan a la ficha única con esa tecnología elegida; las de un
      // hijo, a la de su padre. También las direcciones cortas de antes (/components/web/<id>, /componentes/<id>/android…)
      var f = padreDe(modelo, id) || id, destino = rutaComponente(f);
      if (f !== id) alias[rutaComponente(id)] = destino;
      PLATAFORMAS.forEach(function (p) {
        var tecs = Object.keys(tecnologias(modelo.componentes[id], p)), corta = p === 'web' ? '/components/web/' + id : '/components/app/' + p + '/' + id;
        tecs.forEach(function (t) { alias[rutaFicha(id, p, t)] = destino; plataformaDe[rutaFicha(id, p, t)] = p + '/' + t; });
        [corta, rutaComponente(id) + '/' + p].forEach(function (k) { alias[k] = destino; plataformaDe[k] = tecs.length ? p + '/' + tecs[0] : p; });
        // Una plataforma que no aplica (norma 1.1.0) no tiene documento ni tecnologías: sus direcciones de antes por tecnología
        // siguen llevando a la ficha, sin dejar elegida una plataforma en la que el componente no existe
        if (m.platforms && m.platforms[p] === 'not-applicable') (TECNOLOGIAS_DE[p] || []).forEach(function (t) { alias[rutaFicha(id, p, t)] = destino; });
      });
    });
    // Las listas por plataforma de antes (/plataformas/*) son ahora la matriz de Todos los componentes, con esa plataforma elegida
    PLATAFORMAS.forEach(function (p) { alias['/plataformas/' + p] = '/componentes'; plataformaDe['/plataformas/' + p] = p; });
    // CDS-T70 (20/11/2026): indiceTokens = nombres reales de la tabla «Todos los tokens» (modelo.tokens, 2371 sin desgranar).
    // D.tokens usa planos() y desglosa tipografía en sufijos (.font-family…), por lo que no coincide con la tabla.
    var indiceTokens = Object.keys(modelo.tokens);
    // CDS-T71 (22/11/2026): indiceComponentes = índice ligero para el buscador al arrancar, antes de cargar ninguna ficha.
    // Cada entrada: { id, t: nombre, r: ruta, b: descripción, tecs: [[elegir, texto], …] }
    var indiceComponentes = conPagina(modelo)
      .filter(function (id) { return modelo.componentes[id].contrato && modelo.componentes[id].contrato.meta; })
      .map(function (id) {
        var m = modelo.componentes[id].contrato.meta, c = modelo.componentes[id], r = rutaComponente(id);
        var tecs = [];
        PLATAFORMAS.forEach(function (p) {
          var ts = Object.keys(tecnologias(c, p));
          ts.forEach(function (t) { tecs.push([p + '/' + t, NOMBRE_PLATAFORMA[p] + ' · ' + nombreTec(t, tecnologias(c, p)[t])]); });
        });
        return { id: id, t: m.name || id, r: r, b: m.description || '', tecs: tecs };
      });
    // CDS-T71v2: _vf = versión de caché de fichas (código:fuente). El cliente la pasa a datosFicha().
    // Disponible tanto en el camino cosido (@@DATOS@@) como en la carcasa (datos()).
    var _vf = lectura ? fichaVersion(lectura) : '';
    return JSON.stringify({ tokens: tokens, temas: temas, componentes: comps, alias: alias, plataformaDe: plataformaDe, pestanaVieja: PESTANA_VIEJA, indiceTokens: indiceTokens, indiceComponentes: indiceComponentes, _vf: _vf }).replace(/</g, '\\u003c');
  }
  // Construye el cuerpo completo de «Todos los tokens»: filtro + tablas.
  // Separado de contenido() para que datosTokens() (Código.gs) lo llame sin montar el site entero.
  // CDS-T70, 20/11/2026.
  function cuerpoTodosTok_(modelo) {
    function porNivel(nivel, filtroArchivo) {
      return Object.keys(modelo.tokens).filter(function (k) { var t = modelo.tokens[k]; return t.nivel === nivel && (!filtroArchivo || t.archivo === filtroArchivo); }).sort();
    }
    var archivosComp = {};
    Object.keys(modelo.tokens).forEach(function (k) { var t = modelo.tokens[k]; if (t.nivel === 'componente') archivosComp[t.archivo] = true; });
    var todos = '<h2>Primitivos</h2><p class="nota">Qué valores existen. Fichero <code>tokens/primitivos.tokens.json</code>.</p>' + tablaTokens(modelo, porNivel('primitivo')) +
      '<h2>Semánticos</h2><p class="nota">Para qué se usa cada valor: referencias a primitivos. Fichero <code>tokens/semanticos.tokens.json</code>.</p>' + tablaTokens(modelo, porNivel('semantico')) +
      '<h2>De componente</h2><p class="nota">Ajuste fino de cada componente: referencias a semánticos. Uno por componente, en <code>tokens/componentes/</code>.</p>' +
      Object.keys(archivosComp).sort().map(function (a) { return '<h3>' + esc(a.replace(/^tokens\/componentes\/|\.tokens\.json$/g, '')) + '</h3>' + tablaTokens(modelo, porNivel('componente', a)); }).join('');
    return '<div class="filtro-tokens"><label for="filtro-tokens">Filtrar por nombre</label><input id="filtro-tokens" type="search" autocomplete="off" placeholder="Por ejemplo, action.primary"><p class="nota" aria-live="polite" id="filtro-tokens-cuenta"></p></div>' +
      '<div class="md">' + conIndice('ptok', todos) + '</div>';
  }

  function contenido(modelo, lectura) {
    var secs = [paginaInicio(modelo, lectura), paginaValidacion(modelo)];
    function porNivel(nivel, filtroArchivo) {
      return Object.keys(modelo.tokens).filter(function (k) { var t = modelo.tokens[k]; return t.nivel === nivel && (!filtroArchivo || t.archivo === filtroArchivo); }).sort();
    }
    // Todos los tokens (F3): los tres niveles en una página, con un filtro; antes eran 34 páginas, una por fichero. Los de cada
    // componente viven también en su ficha (Anatomía › Tokens).
    // CDS-T70, 20/11/2026: sección cargada a demanda. El cuerpo lo sirve datosTokens() en Código.gs.
    secs.push(seccion('/fundamentos/tokens/todos', 'Todos los tokens', migasPropia(modelo, '/fundamentos/tokens/todos'), titulo('Todos los tokens') +
      '<p class="intro">' + Object.keys(modelo.tokens).length + ' tokens, con su valor en cada tema. Los de un componente están también en su ficha, en Anatomía.</p>' +
      '<div class="tok-dif-carga" role="status" aria-busy="true" aria-label="Cargando tokens\u2026">Cargando tokens\u2026</div>'));
    Object.keys(modelo.paginas || {}).sort().forEach(function (r) { if (r !== '/' && modelo.paginas[r].doc.meta && !esRutaPropia(r)) secs.push(paginaMd(modelo, r, lectura)); });
    secs.push(paginaComponentes(modelo));
    if (conPatterns(modelo).length) { secs.push(paginaPatterns(modelo)); conPatterns(modelo).forEach(function (id) { secs.push(fichaPattern(modelo, id)); }); }
    secs.push(seccion('/fuente-de-verdad/norma-pattern', 'Norma de los patterns', migasPropia(modelo, '/fuente-de-verdad/norma-pattern'), titulo('Norma de los patterns') + (modelo.normaPattern ? '<div class="md">' + conIndice('pnpat', subirTitulos(markdown(modelo.normaPattern.replace(/^\s*#\s+.*\n/, '')))) + '</div>' : '<p class="alerta">Falta <code>patterns/_norma-pattern.md</code>.</p>')));
    // CDS-T71 (22/11/2026): fichas de componente a demanda. Cada sección es un placeholder ligero;
    // el navegador pide el cuerpo real con datosFicha() de Código.gs al abrir por primera vez.
    var CLAVES_PESTANAS = PESTANAS_FICHA.map(function (pe) { return pe[0]; }).join(' ');
    conPagina(modelo).forEach(function (id) {
      var c = modelo.componentes[id];
      if (!c.contrato || !c.contrato.meta) return;
      var nombre = c.contrato.meta.name || id, ruta = rutaComponente(id);
      secs.push('<section class="ruta ruta-ficha fic-dif-carga" data-ruta="' + esc(ruta) + '" data-titulo="' + esc(nombre) + '" data-ficha="' + esc(id) + '" data-pestanas="' + CLAVES_PESTANAS + '" hidden>' +
        '<nav class="migas">' + migas([['/', 'Inicio'], ['/componentes', 'Componentes'], ['', nombre]]) + '</nav>' +
        '<div class="fic-cargando" role="status" aria-busy="true" aria-label="' + esc('Cargando ' + nombre + '…') + '"><p>Cargando ' + esc(nombre) + '…</p></div>' +
        '</section>');
    });
    secs.push(seccion('/fuente-de-verdad/norma-contrato', 'Norma del contrato', migasPropia(modelo, '/fuente-de-verdad/norma-contrato'), titulo('Norma del contrato') + (modelo.norma ? '<div class="md">' + conIndice('pnorma', subirTitulos(markdown(modelo.norma.replace(/^\s*#\s+.*\n/, '')))) + '</div>' : '<p class="vacio">Falta <code>componentes/_norma-contrato.md</code>.</p>')));
    secs.push(seccion('/fundamentos/tokens/nomenclatura', 'Nomenclatura de tokens', migasPropia(modelo, '/fundamentos/tokens/nomenclatura'), titulo('Nomenclatura de tokens') + (modelo.nomenclatura ? '<div class="md">' + conIndice('pnomen', subirTitulos(markdown(modelo.nomenclatura.replace(/^\s*#\s+.*\n/, '')))) + '</div><p class="nota fuente-pag">Fuente: <code>tokens/_nomenclatura.md</code></p>' : '<p class="vacio">Falta <code>tokens/_nomenclatura.md</code>.</p>')));
    secs.push(paginaFicheros(modelo, lectura));
    secs.push(paginaAccPorComponente(modelo));
    secs.push('<section class="ruta" data-ruta="/404" data-titulo="No existe" hidden><h1>Esta página no existe</h1><p>Puede que el componente o el fichero se haya renombrado. ' + enlace('/', 'Volver al inicio') + '</p></section>');
    return secs.join('\n');
  }
  function aviso404(titulo, cuerpo) {
    return '<section class="ruta" data-ruta="/" data-titulo="' + esc(titulo) + '"><h1>' + esc(titulo) + '</h1>' + cuerpo + '</section>';
  }

  // lectura = { estado: 'ok' | 'sin-carpeta' | 'error', ficheros, duplicados, leido, mensaje }
  // Carga en dos tiempos (CDS-T51, 19/11/2026): partes() da lo que depende de Drive (menú, contenido y datos del cliente); pagina() lo
  // pone en la plantilla (la página entera, la que queda en el navegador cuando llegan los datos) y carcasa() pone en su lugar el
  // esqueleto que se ve mientras tanto. carcasa_() la sirve (doGet hasta el 20/12/2026) y datos() devuelve las partes.
  var MARCAS = ['@@NAV@@', '@@CONTENIDO@@', '@@DATOS@@'];
  function comprobarMarcas(plantilla) {
    // Las marcas son TEXTO, no comentarios: HtmlService quita los comentarios HTML de Pagina.html (03/11/2026).
    MARCAS.forEach(function (marca) {
      if (plantilla.indexOf(marca) < 0) throw new Error('Pagina.html no tiene la marca ' + marca + ': ¿se pegó entera y como fichero HTML?');
    });
  }
  function rellenar(plantilla, nav, cuerpo, datos) {
    comprobarMarcas(plantilla);
    return plantilla.replace('@@NAV@@', function () { return nav; }).replace('@@CONTENIDO@@', function () { return cuerpo; }).replace('@@DATOS@@', function () { return datos; });
  }
  var CARGA_NAV = '<div class="carga-nav" aria-hidden="true">' + [70, 52, 84, 60, 76, 48, 66].map(function (w) { return '<span class="carga-hueso" style="width:' + w + '%"></span>'; }).join('') + '</div>';
  var CARGA_CONTENIDO = '<div class="carga" id="carga"><div class="carga-tarjeta"><p class="carga-sobre">Cargando la documentación</p><p class="carga-estado" id="carga-estado" role="status">Leyendo los archivos de Drive…</p><div class="carga-barra" role="progressbar" aria-label="Carga de la documentación"><span></span></div><ol class="carga-pasos"><li data-paso="pagina" class="hecho">Página lista<span class="vh"> (hecho)</span></li><li data-paso="drive" class="actual" aria-current="step">Leyendo Drive</li><li data-paso="montar">Montando las páginas</li></ol></div>' +
    '<div class="carga-esq" aria-hidden="true"><span class="carga-hueso carga-hueso-t" style="width:42%"></span><span class="carga-hueso" style="width:76%"></span><span class="carga-hueso" style="width:68%"></span><span class="carga-hueso" style="width:34%"></span>' +
    '<div class="carga-hueso-tarjetas"><span class="carga-hueso carga-hueso-r"></span><span class="carga-hueso carga-hueso-r"></span><span class="carga-hueso carga-hueso-r"></span></div><span class="carga-hueso" style="width:82%"></span><span class="carga-hueso" style="width:58%"></span></div></div>';
  function carcasa(plantilla) { return rellenar(plantilla, CARGA_NAV, CARGA_CONTENIDO, ''); }
  function partes(lectura) {
    var nav = '', cuerpo, datos = '{}';
    if (lectura.estado === 'sin-carpeta') {
      cuerpo = aviso404('Falta configurar la carpeta de Drive', '<p>Abra <code>Código.gs</code> en el editor de Apps Script y pegue en <code>CARPETA_ID</code> el identificador de la carpeta de Drive con los ficheros: es la parte final de su dirección, tras <code>/folders/</code>. Guarde y vuelva a implementar.</p>');
    } else if (lectura.estado === 'error') {
      cuerpo = aviso404('No se pudo leer la carpeta de Drive', '<p>' + esc(lectura.mensaje) + '</p><p>Compruebe que el ID de <code>CARPETA_ID</code> es el de la carpeta y que la cuenta que implementó el site puede abrirla. En el editor, <strong>Ejecutar → probarLectura</strong> muestra el detalle en el registro.</p>');
    } else {
      var modelo = cargar(lectura.ficheros);
      nav = navegacion(modelo);
      cuerpo = contenido(modelo, lectura);
      datos = datosCliente(modelo, lectura);  // CDS-T71v2: pasa lectura para que _vf llegue a D
    }
    return { nav: nav, contenido: cuerpo, datos: datos };
  }
  function pagina(lectura, plantilla) {
    comprobarMarcas(plantilla);
    var p = partes(lectura);
    return rellenar(plantilla, p.nav, p.contenido, p.datos);
  }

  // CDS-T70, 20/11/2026: sirve el cuerpo de «Todos los tokens» a datosTokens() de Código.gs.
  function tokensPartes(lectura) {
    if (lectura.estado !== 'ok') return { error: lectura.estado === 'sin-carpeta' ? 'sin-carpeta' : (lectura.mensaje || 'error') };
    return { cuerpo: cuerpoTodosTok_(cargar(lectura.ficheros)) };
  }

  // CDS-T71v2 (22/11/2026): versión del site. Cambia con cada deploy de Nucleo.gs o Pagina.html;
  // se combina con huellaFuente(lectura) para formar la clave de caché de cada ficha.
  var VERSION_SITE = '2.21.0';

  // CDS-T71v2: huella barata de la fuente: N ficheros + djb2 de sus id:timestamp (ms desde epoch),
  // ordenados por ruta. Pura (no usa Utilities), determinista. Cambia si un fichero se edita en Drive.
  function huellaFuente(lectura) {
    if (!lectura || lectura.estado !== 'ok') return '0';
    var s = Object.keys(lectura.ficheros).sort().map(function (r) {
      var f = lectura.ficheros[r]; return f.id + ':' + (f.fecha || 0);
    }).join('|');
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    return Object.keys(lectura.ficheros).length + '-' + h.toString(16);
  }

  // CDS-T71v2: versión completa para la clave de caché de fichas: «<código>:<fuente>».
  // «código» cambia con cada deploy; «fuente» cambia con cada edición en Drive.
  function fichaVersion(lectura) { return VERSION_SITE + ':' + huellaFuente(lectura); }

  // CDS-T71v2: guardas compartidas entre fichaPartes (demanda) y fichasPartes (precarga).
  // Recibe el modelo ya cargado; devuelve { cuerpo } o { error }.
  function fichaDe_(modelo, id, lectura) {
    if (!Object.prototype.hasOwnProperty.call(modelo.componentes, id)) return { error: 'no encontrado' };
    if (conPagina(modelo).indexOf(id) < 0) return { error: 'no encontrado' };
    var c = modelo.componentes[id];
    if (!c.contrato || !c.contrato.meta) return { error: 'sin contrato' };
    return { cuerpo: fichaHtml(modelo, id, lectura), pintor: construirPintor_(obtenerPintores_(), id) };
  }


  // CDS-T73 (23/11/2026): pintores en demanda — cada ficha lleva su propio código de pintor.
  // construirPintor_ ensambla el código de las dependencias + el del propio componente, que
  // el navegador eval()úa en cargarFichaDif para registrar PINTORES[id].

  var DEPS_PINTOR_ = {
    'text-field':            ['select-option', 'campo-flota', 'campo'],
    'text-area':             ['select-option', 'campo-flota', 'campo'],
    'select':                ['select-option', 'campo-flota', 'campo'],
    'search-field':          ['select-option', 'campo-flota', 'campo'],
    'date-picker':           ['campo-flota'],
    'list-item':             ['avatar', 'checkbox', 'divider', 'image', 'switch'],
    'radio-group':           ['radio'],
    'checkbox-group':        ['checkbox'],
    'accordion':             ['accordion-item'],
    'tabs':                  ['tab'],
    'bottom-nav':            ['bottom-nav-item'],
    'top-bar':               ['icon-button', 'search-field'],
    'selection-card':        ['selection-card-option'],
    'alert':                 ['icon-button', 'link'],
    'modal':                 ['icon-button', 'link', 'alert'],
    'bottom-sheet':          ['icon-button'],
    'drawer':                ['icon-button'],
    'coachmark':             ['icon-button'],
    'toast':                 ['icon-button', 'link', 'alert'],
    'breadcrumb':            ['link'],
    'pagination':            ['pagination-item', 'icon-button'],
    'helpers-tabla':         ['checkbox'],
    'table-header-cell':     ['helpers-tabla'],
    'table-row':             ['checkbox', 'link', 'icon-button', 'helpers-tabla'],
    'table':                 ['checkbox', 'link', 'icon-button', 'helpers-tabla', 'table-header-cell', 'skeleton', 'pagination-item', 'pagination', 'table-row'],
    'description-list-item': ['price', 'link', 'icon-button'],
    'description-list':      ['price', 'link', 'icon-button', 'description-list-item'],
    'variant-selector-option': ['price'],
    'variant-selector':        ['price', 'variant-selector-option'],
    'carousel':                ['icon-button', 'link'],
    'countdown':               ['icon-button'],
    'story-item':              [],
    'stories':                 ['story-item'],
    'segmented-button':        ['segmented-button-item'],
  };

  var pintoresHtml_ = null;

  function obtenerPintores_() {
    if (!pintoresHtml_) pintoresHtml_ = HtmlService.createHtmlOutputFromFile('Pintores').getContent();
    return pintoresHtml_;
  }

  function extractPintor_(pintoresHtml, id) {
    var start = '// @pintor:' + id + '\n';
    var end   = '// @pintor:' + id + ':fin\n';
    var i = pintoresHtml.indexOf(start);
    if (i < 0) return '';
    var j = pintoresHtml.indexOf(end, i);
    if (j < 0) return pintoresHtml.slice(i + start.length);
    return pintoresHtml.slice(i + start.length, j);
  }

  // CDS-T73: DFS recursivo — expande DEPS_PINTOR_ de forma transitiva con 'seen' para no repetir.
  function construirPintor_(pintoresHtml, id) {
    var seen = {}, codigo = '';
    function add(cid) {
      if (seen[cid]) return;
      seen[cid] = true;
      (DEPS_PINTOR_[cid] || []).forEach(function (dep) { add(dep); });
      var sec = extractPintor_(pintoresHtml, cid);
      if (sec) codigo += sec + '\n';
    }
    (DEPS_PINTOR_[id] || []).forEach(function (dep) { add(dep); });
    if (!seen[id]) codigo += extractPintor_(pintoresHtml, id);
    return codigo;
  }

  // CDS-T71 (22/11/2026): sirve el HTML de una ficha de componente a datosFicha() de Código.gs.
  // id llega del navegador: se valida antes de usarlo como clave del modelo.
  function fichaPartes(lectura, id) {
    if (lectura.estado !== 'ok') return { error: lectura.estado === 'sin-carpeta' ? 'sin-carpeta' : (lectura.mensaje || 'error') };
    if (!id || typeof id !== 'string') return { error: 'id inválido' };
    var modelo = cargar(lectura.ficheros);
    return fichaDe_(modelo, id, lectura);
  }

  // CDS-T71v2 (22/11/2026): genera todas las fichas con un solo cargar(). La usa precargarCache().
  // Devuelve { ids: [id], fichas: { id: jsonString } }.
  function fichasPartes(lectura) {
    if (lectura.estado !== 'ok') return { ids: [], fichas: {} };
    var modelo = cargar(lectura.ficheros);
    var ids = conPagina(modelo);
    var fichas = {};
    ids.forEach(function (id) { fichas[id] = JSON.stringify(fichaDe_(modelo, id, lectura)); });
    return { ids: ids, fichas: fichas };
  }

  return { yaml: yaml, frontmatter: frontmatter, markdown: markdown, cargar: cargar, pagina: pagina, partes: partes, carcasa: carcasa, esc: esc, tokensQueCasan: tokensQueCasan, PROPIAS: PROPIAS, RUTAS_VIEJAS: RUTAS_VIEJAS, trocear: trocear, clavesDe: clavesDe, tokensPartes: tokensPartes, fichaPartes: fichaPartes, fichasPartes: fichasPartes, fichaVersion: fichaVersion, huellaFuente: huellaFuente, VERSION_SITE: VERSION_SITE };
})();

if (typeof module !== 'undefined') module.exports = Nucleo;
