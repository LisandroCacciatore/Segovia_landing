/**
 * Apps Script — recibe las consultas del formulario del sitio.
 *
 * Que hace: guarda una fila en la hoja y manda un aviso por mail al estudio.
 * Reemplaza al webhook de n8n: no hay servidor, no hay costo, no hay OAuth.
 *
 * Como se despliega (una vez, 5 minutos):
 *   1. sheet.google.com -> hoja nueva con dos pestañas: "Consultas" y "Config".
 *   2. Extensiones -> Apps Script -> pegar este archivo.
 *   3. En la hoja "Config": A1 = correo que recibe el aviso, A2 = nombre del
 *      estudio (opcional). La fila de encabezados en "Consultas" la crea el
 *      script si no esta.
 *   4. Implementar -> Nueva implementacion -> Aplicacion web ->
 *        Ejecutar como: yo
 *        Quien puede acceder: cualquiera
 *      Copiar la URL /exec. Esa es la que va en el formulario.
 *
 * IMPORTANTE (CORS): Apps Script no responde el preflight OPTIONS. El
 * formulario tiene que mandar Content-Type: text/plain;charset=utf-8 (abajo
 * esta el ejemplo). Con application/json el navegador hace preflight y falla.
 */

var HOJA = 'Consultas';
var HOJA_CONFIG = 'Config';

function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) || '';
    var d = JSON.parse(raw);

    // Validacion minima: solo lo indispensable. El formulario ya valida.
    if (!d || d.consent !== true) {
      return _json({ ok: false, error: 'sin consentimiento' });
    }
    var nombre = _limpio(d.name, 120);
    var telefono = _limpio(d.phone, 40);
    var email = _limpio(d.email, 160);
    var motivo = _limpio(d.service, 40);
    var mensaje = _limpio(d.message, 2000);
    if (!nombre || (!telefono && !email)) {
      return _json({ ok: false, error: 'faltan datos de contacto' });
    }

    var libro = SpreadsheetApp.getActive();
    var hoja = libro.getSheetByName(HOJA);
    if (!hoja) {
      hoja = libro.insertSheet(HOJA);
      hoja.appendRow(['Fecha', 'Estado', 'Prioridad', 'Nombre', 'Telefono',
                      'Email', 'Motivo', 'Situacion', 'Origen']);
    }
    hoja.appendRow([new Date(), 'Nueva', '', nombre, telefono, email,
                    motivo, mensaje, _limpio(d.origen, 60)]);

    _avisar(nombre, telefono, email, motivo, mensaje, _limpio(d.origen, 60));

    return _json({ ok: true });
  } catch (err) {
    return _json({ ok: false, error: String(err) });
  }
}

/** Aviso por mail al estudio (la casilla sale de la hoja Config, A1). */
function _avisar(nombre, telefono, email, motivo, mensaje, origen) {
  var cfg = SpreadsheetApp.getActive().getSheetByName(HOJA_CONFIG);
  var para = cfg ? String(cfg.getRange('A1').getValue() || '').trim() : '';
  if (!para) return;   // si no hay casilla, se guarda igual la fila

  var asunto = 'Consulta web: ' + nombre + (motivo ? ' (' + motivo + ')' : '');
  var cuerpo = [
    'Nombre: ' + nombre,
    'Telefono: ' + telefono,
    'Email: ' + email,
    'Motivo: ' + motivo,
    'Origen: ' + origen,
    '',
    mensaje,
  ].join('\n');

  MailApp.sendEmail({ to: para, subject: asunto, body: cuerpo });
}

function _limpio(v, max) {
  return String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);
}

function _json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/*
 * El formulario (lado navegador) tiene que mandar text/plain:
 *
 *   fetch(URL_DEL_SCRIPT, {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'text/plain;charset=utf-8' },
 *     body: JSON.stringify({ name, phone, email, service, message, consent: true, origen: 'landing' }),
 *   })
 *
 * No usar application/json: dispara preflight y Apps Script no lo contesta.
 */
