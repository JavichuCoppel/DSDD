// Comprobaciones en Chrome del componente vivo «date-picker» (CDS-T116 F5; tanda T3). Las llama
// cobertura-vivos.mjs con sus utilidades; cada campo comprobado se declara con `cubre`.
// Selector correcto para los días: data-part="table-cell-trigger" (anatomía de Zag: tableCellTrigger).
// El Portal de Ark usa container={contenedorPortal} dentro de Field.Root; tras el primer render, el
// useEffect de Ark mueve el Portal al div. Para robustez, las lecturas usan document.querySelector.
// El content de Ark (DatePicker.Positioner) SIEMPRE está en el DOM, oculto con hidden=true cuando el
// calendario está cerrado. Para comprobar si el calendario está abierto se verifica !el.hidden.
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, PISTA, ESTILO, ESCRIBIR, porBooleano, porBinding, porAccesible, porValor, tecla, movimiento }) {
  const c = contrato('date-picker'), h = 'componentes-entradas-datepicker-web--principal'
  // Usar la historia CalendarioAbierto (que tiene defaultOpen: true como arg de JS, no de URL) para
  // garantizar que el calendario esté abierto cuando se necesite examinar días del mes.
  const hCal = 'componentes-entradas-datepicker-web--calendario-abierto'

  // ——————————————————————————————
  // Helpers de lectura
  // ——————————————————————————————

  // Lee la caja del DatePicker (dentro del vivo v). Devuelve null solo si la caja no existe.
  // Para state.invalid y la validación por blur se usa aria-invalid en el input, que DsDatePicker
  // pone directamente (data-invalid en Field.Root también se propaga pero depende de Ark).
  const leer = `function(v){
    var caja = v.querySelector('[data-part="control"]'),
        input = v.querySelector('input'),
        root = v.querySelector('[data-dsdd-dp]'),
        boton = v.querySelector('[data-part="trigger"]');
    if (!caja) return null;
    return {
      caja: (${ESTILO})(caja),
      invalido: input ? input.getAttribute('aria-invalid') === 'true' : false,
      invalido_root: root ? root.hasAttribute('data-invalid') : false,
      readonly: root ? root.hasAttribute('data-readonly') : false,
      apagado: input ? input.disabled : false,
      hayBoton: !!boton,
      valorInput: input ? input.value : '',
      ariaRequerido: input ? input.getAttribute('aria-required') : null
    }
  }`

  // Lee si el calendario está visualmente abierto (no hidden). Usa document.querySelector para
  // robustez con el Portal. !el.hidden distingue abierto/cerrado aunque el elemento siempre esté en DOM.
  const leerCalAbierto = `function(v){
    var el = document.querySelector('[data-scope="date-picker"][data-part="content"]');
    return el && !el.hidden ? 'abierto' : 'cerrado'
  }`

  // Lee si el calendario está abierto y cuántos días desactivados tiene. Null → retry de medir.
  const leerCalConDias = `function(v){
    var el = document.querySelector('[data-scope="date-picker"][data-part="content"]');
    if (!el || el.hidden) return null;
    var d = document.querySelectorAll('[data-part="table-cell-trigger"][data-disabled], [data-part="table-cell-trigger"][data-unavailable]');
    return { desactivados: d.length }
  }`

  // Lee el texto del mes visible en el calendario (solo con calendario abierto).
  const leerMes = `function(v){
    var r = document.querySelector('[data-part="range-text"]');
    var el = document.querySelector('[data-scope="date-picker"][data-part="content"]');
    if (!el || el.hidden) return null;
    return r ? r.textContent.trim() : null
  }`

  // Lee el día enfocado actualmente (solo si es un table-cell-trigger).
  const leerDiaEnfocado = `function(v){
    var a = document.activeElement;
    return a && a.dataset && a.dataset.part === 'table-cell-trigger' ? a.textContent.trim() : null
  }`

  // ——————————————————————————————
  // config.size: cada tamaño tiene la altura mínima del token
  // ——————————————————————————————
  for (const s of de(c, 'config', 'size').values) {
    const r = await medir(h, { size: s }, '', leer)
    comprobar(`DatePicker size=${s}: alto mínimo de la caja`, r && r.caja && r.caja.minAlto === px(token(`date-picker.size.${s}.height`)), r && r.caja && r.caja.minAlto)
  }
  // Dark mode de la caja (fondo del input)
  for (const tema of ['', 'coppel-dark']) {
    const r = await medir(h, { size: 'md' }, tema, leer)
    comprobar(`DatePicker [${tema || 'claro'}] caja: fondo`, r && igualColor(r.caja.bg, token('date-picker.box.bg.default', tema)), r && r.caja.bg)
  }

  // ——————————————————————————————
  // config.displayFormat: con un valor ISO, el texto cambia según el formato
  // ——————————————————————————————
  const leerDisplay = `function(v){ var i = v.querySelector('input'); return i ? i.value : '' }`
  const rLargo = await medir(h, { value: '2026-08-17', displayFormat: 'long' }, '', leerDisplay)
  const rCorto = await medir(h, { value: '2026-08-17', displayFormat: 'short' }, '', leerDisplay)
  comprobar('DatePicker displayFormat=long: muestra el mes en largo', rLargo && rLargo.indexOf('agosto') >= 0, rLargo)
  comprobar('DatePicker displayFormat=short: muestra abreviatura y difiere del largo', rCorto && rCorto !== rLargo, rCorto)

  // config.unavailableDates: el calendario marca días con data-unavailable.
  // open:true es binding controlado y mantiene el calendario visible durante la lectura.
  // ——————————————————————————————
  const rUnavail = await medir(h, { open: true, unavailableDates: ['2026-12-25'] }, '', leerCalConDias)
  comprobar('DatePicker unavailableDates: calendario con días data-unavailable o disabled', rUnavail && rUnavail.desactivados > 0, rUnavail && rUnavail.desactivados)

  // ——————————————————————————————
  // config.min y config.max: días fuera de rango se deshabilitan en el calendario
  // ——————————————————————————————
  const rMin = await medir(h, { open: true, min: '2026-12-15', max: '2026-12-25' }, '', leerCalConDias)
  comprobar('DatePicker min/max: días fuera de rango desactivados', rMin && rMin.desactivados > 0, rMin && rMin.desactivados)

  // Validación al salir: fecha antes del min con required → state.invalid.
  // Usa ESCRIBIR para teclear dígito a dígito (sin slashes; la máscara los inserta). El blur
  // posterior activa alSalir con inputMascara ya actualizado por los eventos de teclado reales.
  await medir(h, { min: '2026-12-15', required: true }, '', leer)
  const escFuera = `function(v){ ${ESCRIBIR('05122026').slice('function(v){ '.length, -1)}; v.querySelector('input').blur() }`
  const fuera = await tras(escFuera, leer)
  comprobar('DatePicker validacion: fecha antes del min da state.invalid al salir', fuera && fuera.invalido === true, fuera && JSON.stringify({ invalido: fuera && fuera.invalido, invalido_root: fuera && fuera.invalido_root }))

  // ——————————————————————————————
  // Entrada límite: fecha inválida escrita («31/02/2026»)
  // ——————————————————————————————
  await medir(h, { required: true }, '', leer)
  const escInvalida = `function(v){ ${ESCRIBIR('31022026').slice('function(v){ '.length, -1)}; v.querySelector('input').blur() }`
  const rFechaInvalida = await tras(escInvalida, leer)
  comprobar('DatePicker entrada inválida: «31/02/2026» con required activa state.invalid', rFechaInvalida && rFechaInvalida.invalido === true, rFechaInvalida && JSON.stringify({ invalido: rFechaInvalida && rFechaInvalida.invalido }))

  // Entrada límite: fecha fuera de max escrita
  await medir(h, { max: '2026-12-20', required: true }, '', leer)
  const escFueraMax = `function(v){ ${ESCRIBIR('25122026').slice('function(v){ '.length, -1)}; v.querySelector('input').blur() }`
  const rFueraMax = await tras(escFueraMax, leer)
  comprobar('DatePicker entrada inválida: fecha después del max activa state.invalid', rFueraMax && rFueraMax.invalido === true, rFueraMax && JSON.stringify({ invalido: rFueraMax && rFueraMax.invalido }))

  // ——————————————————————————————
  // Entrada límite: label vacío — el componente renderiza sin error visible
  // ——————————————————————————————
  const rLabelVacio = await medir(h, { label: '' }, '', `function(v){ var r = v.querySelector('[data-dsdd-dp]'); return r ? 'ok' : null }`)
  comprobar('DatePicker label vacío: el componente renderiza sin error', rLabelVacio === 'ok', rLabelVacio)

  // ——————————————————————————————
  // config.required (porBooleano: obligatorio para los booleanos del config)
  // ——————————————————————————————
  await porBooleano('date-picker', h, de(c, 'config', 'required'), {})

  // ——————————————————————————————
  // state.invalid: Field.Root lleva data-invalid; aria-invalid en el input
  // ——————————————————————————————
  const rInvalid = await medir(h, { invalid: true }, '', leer)
  comprobar('DatePicker state.invalid=true: aria-invalid en input', rInvalid && rInvalid.invalido === true, rInvalid && rInvalid.invalido)
  const rInvalidOk = await medir(h, {}, '', leer)
  comprobar('DatePicker state.invalid=false: sin aria-invalid', rInvalidOk && rInvalidOk.invalido === false, rInvalidOk && rInvalidOk.invalido)
  // Dark mode con invalid
  for (const tema of ['', 'coppel-dark']) {
    const ri = await medir(h, { invalid: true }, tema, leer)
    comprobar(`DatePicker [${tema || 'claro'}] invalid: borde de error`, ri && igualColor(ri.caja.borde, token('date-picker.box.border.invalid', tema)), ri && ri.caja.borde)
  }

  // ——————————————————————————————
  // state.readOnly: data-readonly, sin botón de calendario, invalido anulado
  // ——————————————————————————————
  const rRO = await medir(h, { readOnly: true, value: '2026-08-17', invalid: true }, '', leer)
  comprobar('DatePicker state.readOnly=true: data-readonly, sin botón y anula invalid', rRO && rRO.readonly === true && rRO.hayBoton === false && rRO.invalido === false, rRO && `${rRO.readonly} hayBoton:${rRO.hayBoton} invalido:${rRO.invalido}`)

  // ——————————————————————————————
  // state.disabled: input deshabilitado, invalido anulado
  // ——————————————————————————————
  const rDis = await medir(h, { disabled: true, invalid: true }, '', leer)
  comprobar('DatePicker state.disabled=true: apagado y anula invalid', rDis && rDis.apagado === true && rDis.invalido === false, rDis && `apagado:${rDis.apagado} invalido:${rDis.invalido}`)

  // ——————————————————————————————
  // bindings.value y bindings.open (porBinding)
  // ——————————————————————————————
  await porBinding('date-picker', h, de(c, 'bindings', 'value'), '2026-12-25')
  await porBinding('date-picker', h, de(c, 'bindings', 'open'), true)

  // ——————————————————————————————
  // events.onValueChange: se dispara al hacer clic en un día del calendario
  // ——————————————————————————————
  await medir(h, {}, '', `function(v){ return v.querySelector('[data-dsdd-dp]') ? true : null }`)
  await tras(`function(v){ var b = v.querySelector('[data-part="trigger"]'); if (b) b.click() }`, `function(){ return true }`)
  const valorCambiado = await tras(
    `function(v){ var d = document.querySelector('[data-part="table-cell-trigger"]:not([data-disabled]):not([data-unavailable])'); if (d) d.click() }`,
    EVENTOS
  )
  comprobar('DatePicker events.onValueChange: disparado al elegir fecha en calendario', valorCambiado && valorCambiado.indexOf('onValueChange:') >= 0, valorCambiado)

  // ——————————————————————————————
  // events.onOpenChange: se dispara al abrir y al cerrar el calendario
  // ——————————————————————————————
  await medir(h, {}, '', leer)
  const abrirEvento = await tras(
    `function(v){ var b = v.querySelector('[data-part="trigger"]'); if (b) b.click() }`,
    EVENTOS
  )
  comprobar('DatePicker events.onOpenChange: disparado al hacer clic en botón de calendario', abrirEvento && abrirEvento.indexOf('onOpenChange:') >= 0, abrirEvento)

  // ——————————————————————————————
  // Teclado: Intro y Espacio en el botón abren el calendario
  // ——————————————————————————————
  await medir(h, {}, '', `function(v){ var b = v.querySelector('[data-part="trigger"]'); if (b) b.focus(); return true }`)
  await tecla('Enter', 'Enter', '\r')
  const calAbrioIntro = await tras('function(){}', leerCalAbierto)
  comprobar('DatePicker teclado: Intro en botón abre el calendario', calAbrioIntro === 'abierto', calAbrioIntro)

  await medir(h, {}, '', `function(v){ var b = v.querySelector('[data-part="trigger"]'); if (b) b.focus(); return true }`)
  await tecla(' ', 'Space', ' ')
  const calAbrioEspacio = await tras('function(){}', leerCalAbierto)
  comprobar('DatePicker teclado: Espacio en botón abre el calendario', calAbrioEspacio === 'abierto', calAbrioEspacio)

  // ——————————————————————————————
  // Teclado: flechas mueven el día enfocado; Re Pág / Av Pág cambian de mes; Intro elige el día
  // Se usa tecla('Enter') en el trigger para abrir el calendario por teclado → Zag mueve el foco
  // al día activo/hoy automáticamente. Desde ahí, ArrowRight/PageUp/PageDown/Enter son nativos de Zag.
  // ——————————————————————————————
  await medir(h, {}, '', `function(v){ var b = v.querySelector('[data-part="trigger"]'); if (b) b.focus(); return true }`)
  await tecla('Enter', 'Enter', '\r')
  // Zag mueve el foco a hoy tras abrir por teclado; esperar a que el día tenga foco
  const diaHoy = await tras('function(){}', leerDiaEnfocado)
  await tecla('ArrowRight', 'ArrowRight', '')
  const diaDespues = await tras('function(){}', leerDiaEnfocado)
  comprobar('DatePicker teclado: ArrowRight mueve el foco al día siguiente', diaHoy && diaDespues && diaHoy !== diaDespues, `antes:${diaHoy} después:${diaDespues}`)

  // Re Pág → mes anterior
  const mesActual = await tras('function(){}', leerMes)
  await tecla('PageUp', 'PageUp', '')
  const mesAnterior = await tras('function(){}', leerMes)
  comprobar('DatePicker teclado: Re Pág cambia al mes anterior', mesActual && mesAnterior && mesActual !== mesAnterior, `antes:${mesActual} después:${mesAnterior}`)

  // Av Pág → vuelve al mes original
  await tecla('PageDown', 'PageDown', '')
  const mesVuelto = await tras('function(){}', leerMes)
  comprobar('DatePicker teclado: Av Pág vuelve al mes siguiente', mesActual && mesVuelto && mesVuelto === mesActual, `orig:${mesActual} actual:${mesVuelto}`)

  // ——————————————————————————————
  // Teclado: Intro elige el día enfocado y emite onValueChange
  // El calendario sigue abierto desde las pruebas anteriores; el foco debe estar en un día.
  // ——————————————————————————————
  await tecla('Enter', 'Enter', '\r')
  const calCerradoTrasIntro = await tras('function(){}', leerCalAbierto)
  const evIntro = await tras('function(){}', EVENTOS)
  comprobar('DatePicker teclado: Intro elige el día y cierra el calendario (closeOnSelect)', calCerradoTrasIntro === 'cerrado', calCerradoTrasIntro)
  comprobar('DatePicker teclado: Intro emite onValueChange', evIntro && evIntro.indexOf('onValueChange:') >= 0, evIntro)

  // ——————————————————————————————
  // Teclado: Escape cierra el calendario sin elegir
  // ——————————————————————————————
  await medir(h, {}, '', `function(v){ var b = v.querySelector('[data-part="trigger"]'); if (b) b.focus(); return true }`)
  await tecla('Enter', 'Enter', '\r')
  const eventoAntesEsc = await tras('function(){}', EVENTOS)
  await tecla('Escape', 'Escape', '')
  const calCerrado = await tras('function(){}', leerCalAbierto)
  const evTrasEsc = await tras('function(){}', EVENTOS)
  comprobar('DatePicker teclado: Escape cierra el calendario', calCerrado === 'cerrado', calCerrado)
  // Escape no emite onValueChange (el evento registrado antes y después no incluye onValueChange nuevo)
  const nuevoEv = evTrasEsc && eventoAntesEsc ? evTrasEsc.slice(eventoAntesEsc.length) : evTrasEsc
  comprobar('DatePicker teclado: Escape no emite onValueChange', !nuevoEv || !nuevoEv.includes('onValueChange:'), nuevoEv)

  // ——————————————————————————————
  // Tema oscuro en un día del calendario: porValor con temas=['', 'coppel-dark']
  // Itera los tamaños con el calendario abierto (defaultOpen en args) y comprueba el color del día
  // ——————————————————————————————
  const leerDiaCalendario = `function(v){
    var el = document.querySelector('[data-scope="date-picker"][data-part="content"]');
    if (!el || el.hidden) return null;
    var d = document.querySelector('[data-part="table-cell-trigger"]:not([data-disabled]):not([data-unavailable]):not([data-selected])');
    if (!d) return null;
    var s = getComputedStyle(d);
    return { color: s.color }
  }`
  // open:true es binding controlado y mantiene el calendario visible durante la lectura.
  // La iteración de tamaños añade size=X como URL arg extra junto a open:true.
  await porValor('DatePicker día del calendario', h, de(c, 'config', 'size'), {
    temas: ['', 'coppel-dark'],
    args: { open: true },
    leer: leerDiaCalendario,
    esperado: (s, tema) => ({ color: token('date-picker.day.text.default', tema) })
  })

  // ——————————————————————————————
  // accessibility (porAccesible auto-chequea hint; los que dependen de estado se hacen a mano)
  // ——————————————————————————————
  // hint: siempre visible con los args por defecto — se chequea automáticamente; también a mano para confirmar
  await medir(h, { hint: 'pista-dp' }, '', leer)
  const pista = await tras('function(){}', PISTA)
  comprobar('DatePicker accessibility.hint: presente en aria-describedby', pista.split('|').includes('pista-dp'), pista)

  // calendarButtonLabel: solo existe cuando no es readOnly (botón visible)
  await porAccesible('DatePicker', h, 'calendarButtonLabel', {})

  // previousMonthLabel y nextMonthLabel: solo cuando el calendario está abierto
  await porAccesible('DatePicker', h, 'previousMonthLabel', { args: { open: true } })
  await porAccesible('DatePicker', h, 'nextMonthLabel', { args: { open: true } })

  // Reducir movimiento: la caja no anima el borde ni el fondo. Hay animación si alguna propiedad tiene duración > 0
  // (transition-property «none» o duración 0 la quitan: las dos valen; leer solo la duración daba un falso rojo)
  const animaCaja = `function(v){ var c = v.querySelector('[data-part="control"]'); if (!c) return null; var s = getComputedStyle(c); return s.transitionProperty + ' / ' + s.transitionDuration }`
  const anima = (x) => typeof x === 'string' && !/^none \//.test(x) && x.split(' / ')[1].split(',').some((d) => parseFloat(d) > 0)
  const conMov = await medir(h, {}, '', animaCaja)
  await movimiento('reduce')
  const sinMov = await medir(h, {}, '', animaCaja)
  await movimiento()
  comprobar('DatePicker reducir movimiento: la caja anima sin reducir y no anima con reduce', anima(conMov) && typeof sinMov === 'string' && !anima(sinMov), `sin reducir=${conMov} · reduce=${sinMov}`)

  // Un value que no es una fecha válida no rompe el componente: se pinta vacío (parseDate lanzaba y se caía la historia entera)
  // devuelve un objeto: un '' suelto es falsy y medir lo toma por «aún no pintado»
  const leerCampo = `function(v){ var i = v.querySelector('input:not([type=hidden])'); return i ? { valor: i.value } : null }`
  for (const malo of ['2026-02-31', 'hola']) {
    const r = await medir(h, { value: malo }, '', leerCampo)
    comprobar(`DatePicker value «${malo}», que no es una fecha: se pinta vacío, sin romperse`, !!r && r.valor === '', r ? r.valor : 'no se pintó')
  }

  // ——————————————————————————————
  // Declarar cobertura de todos los campos del contrato
  // ——————————————————————————————
  // Solo lectura y vacío (CDS-T76): el placeholder, con su token propio
  for (const tema of ['', 'coppel-dark']) {
    for (const [args, clave] of [[{}, 'placeholder'], [{ readOnly: true }, 'placeholder-read-only'], [{ disabled: true }, 'disabled']]) {
      const rv = await medir(h, { value: '', ...args }, tema, `function(v){ var i = v.querySelector('input'); return i && i.placeholder ? getComputedStyle(i, '::placeholder').color : null }`)
      comprobar(`date-picker vacío ${JSON.stringify(args)} [${tema || 'claro'}]: ${clave}`, !!rv && igualColor(rv, token('date-picker.value.text.' + clave, tema)), rv)
    }
  }
  cubre('date-picker',
    'config.size',
    'config.displayFormat',
    'config.unavailableDates',
    'config.required',
    'config.min',
    'config.max',
    'state.invalid',
    'state.readOnly',
    'state.disabled',
    'events.onValueChange',
    'events.onOpenChange'
  )
  // accessibility.* y componentId se cubren automáticamente por porAccesible; los bindings, por porBinding
}
