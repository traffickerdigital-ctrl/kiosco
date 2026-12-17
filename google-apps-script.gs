/**
 * Calificaciones del kiosco de Secretaría Académica → Google Sheets
 *
 * 1. Cree una hoja de cálculo nueva en Google Sheets (ej.: "Calificaciones kiosco").
 * 2. Menú Extensiones → Apps Script. Borre lo que haya y pegue TODO este archivo. Guarde.
 * 3. Botón Implementar → Nueva implementación → tipo "Aplicación web".
 *      Ejecutar como: Yo      ·      Quién tiene acceso: Cualquier usuario
 *    Toque Implementar, autorice los permisos y copie la URL que termina en /exec.
 * 4. Pegue esa URL en config.js → CALIFICACIONES_URL = 'https://script.google.com/.../exec';
 */
const HOJA = 'Calificaciones';

function hoja_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(HOJA);
  if (!sh) {
    sh = ss.insertSheet(HOJA);
    sh.appendRow(['Fecha', 'Tipo', 'Valor', 'Pregunta', 'Tema', 'Pantalla', 'ID']);
    sh.setFrozenRows(1);
    sh.getRange('A1:G1').setFontWeight('bold').setBackground('#0055a3').setFontColor('#ffffff');
  }
  return sh;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const datos = JSON.parse(e.postData.contents);
    const sh = hoja_();
    const ultima = sh.getLastRow();
    const ids = new Set(ultima > 1 ? sh.getRange(2, 7, ultima - 1, 1).getValues().map(r => String(r[0])) : []);
    const filas = (datos.items || [])
      .filter(r => r && r.id && !ids.has(String(r.id)))
      .map(r => [new Date(r.t), r.tipo, r.valor, r.pregunta || '', r.tema || '', r.pantalla || '', r.id]);
    if (filas.length) sh.getRange(sh.getLastRow() + 1, 1, filas.length, 7).setValues(filas);
    return json_({ ok: true, guardadas: filas.length });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  const sh = hoja_();
  const v = sh.getDataRange().getValues();
  v.shift();
  return json_({ ok: true, rows: v.map(r => ({ t: r[0], tipo: r[1], valor: r[2], pregunta: r[3], tema: r[4], pantalla: r[5], id: r[6] })) });
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
