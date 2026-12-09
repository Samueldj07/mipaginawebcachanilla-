/**
 * La Cachanilla · Recibe los pedidos de lacachanillamx.com en la hoja "Pedidos".
 *
 * Cómo instalarlo (una sola vez, ~5 minutos):
 * 1. Abre script.google.com → Nuevo proyecto (o, en computadora, la hoja → Extensiones → Apps Script).
 * 2. Borra lo que haya en Código.gs y pega TODO este archivo. Guarda (ícono del disquete).
 * 3. Implementar → Nueva implementación → tipo "Aplicación web".
 *      Ejecutar como: Yo   ·   Quién tiene acceso: Cualquier persona
 * 4. Autoriza los permisos (tu cuenta de Google) y copia la "URL de la aplicación web"
 *    (termina en /exec). Pégala en Panel → Pagos → "Pedidos en Google Sheets".
 */
const HOJA_ID = '1cPro86JHEc-ctul8ISdY0KlSF-QxnJZhkJfOe4Ri1s4';   // hoja "Pedidos La Cachanilla"
const CLAVE = 'cachanilla-pedidos-2026';          // debe ser igual a la de la página
const AVISAR_A = 'lacachanillamx@outlook.com';    // correo que recibe aviso de cada pedido ('' para no avisar)

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    if (d.clave !== CLAVE) return salida({ ok: false, error: 'clave' });
    lock.waitLock(15000);
    const hoja = SpreadsheetApp.openById(HOJA_ID).getSheetByName('Pedidos');
    const ultima = hoja.getLastRow();
    if (ultima > 1) {
      const codigos = hoja.getRange(2, 14, ultima - 1, 1).getValues().flat().map(String);
      if (codigos.includes(String(d.codigo))) return salida({ ok: true, repetido: true });
    }
    const txt = v => { const s = String(v == null ? '' : v).slice(0, 3000); return /^[=+\-@]/.test(s) ? "'" + s : s; };
    const num = v => Math.round((Number(v) || 0) * 100) / 100;
    hoja.appendRow([new Date(), txt(d.dia), txt(d.nombre), txt(d.telefono), txt(d.productos),
      num(d.subtotal), num(d.ivu), num(d.total), num(d.deposito), txt(d.pago), txt(d.notas), 'Nuevo', false, txt(d.codigo)]);
    hoja.getRange(hoja.getLastRow(), 13).insertCheckboxes();   // casilla "Pagado" solo en filas con pedido
    if (AVISAR_A) {
      MailApp.sendEmail(AVISAR_A, `Nuevo pedido ${d.codigo} · ${d.nombre} · $${num(d.total)}`,
        `Recoge: ${d.dia}\nCliente: ${d.nombre} (${d.telefono})\n\n${d.productos}\n\nTotal: $${num(d.total)}` +
        (num(d.deposito) ? `\nDepósito: $${num(d.deposito)}` : '') + `\nPago: ${d.pago}\nNotas: ${d.notas || '-'}\n\n` +
        SpreadsheetApp.openById(HOJA_ID).getUrl());
    }
    return salida({ ok: true });
  } catch (err) {
    return salida({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (e) {}
  }
}

function doGet() { return salida({ ok: true, servicio: 'Pedidos La Cachanilla' }); }
function salida(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
