/* =====================================================================
   La Cachanilla · Panel: respuestas del chat y publicaciones de Instagram
   (usa funciones del Panel: store, toast, publicarCatalogo, NEG, $, $$)
   ===================================================================== */

/* ---------------- Chat: respuestas aprobadas ---------------- */
const chatDraft = () => JSON.parse(JSON.stringify(Object.assign({ preguntas: [] }, (store.get('negocio_borrador', {}).chat) || NEG.chat || {})));
let CH = null;
function guardarChat() { store.set('negocio_borrador', Object.assign(store.get('negocio_borrador', {}), { chat: CH })); }
function pintarChat() {
  if (!CH) CH = chatDraft();
  $('#chatLista').innerHTML = CH.preguntas.map((q, i) => `
    <div class="caja" style="margin-bottom:12px;${q.activa === false ? 'opacity:.75;border-left:5px solid #c9b8a0' : 'border-left:5px solid var(--verde)'}" data-i="${i}">
      <label class="campo">Pregunta (ejemplo)<input data-k="pregunta" value="${esc(q.pregunta || '')}"></label>
      <label class="campo">Palabras clave (separadas por coma)<input data-k="claves" value="${esc(q.claves || '')}" placeholder="entrega, delivery, domicilio"></label>
      <label class="campo">Respuesta aprobada<textarea data-k="r" rows="3" style="width:100%;padding:9px;border:1.5px solid var(--linea);border-radius:10px;font:inherit">${esc(q.r || '')}</textarea></label>
      <div class="fila"><label class="chk"><input type="checkbox" data-k="activa" ${q.activa === false ? '' : 'checked'}> Activa (se muestra a clientes)</label><span style="flex:1"></span><button class="b b-rojo mini" data-quitar="${i}">Borrar</button></div>
    </div>`).join('') || '<p class="vacio">Aún no hay respuestas propias. El chat igual contesta menú, precios, días, dirección y pagos.</p>';
}
document.addEventListener('input', e => {
  const c = e.target.closest('#chatLista [data-i]'); if (!c || !e.target.dataset.k) return;
  const q = CH.preguntas[c.dataset.i], k = e.target.dataset.k;
  q[k] = k === 'activa' ? e.target.checked : e.target.value; guardarChat();
});
document.addEventListener('change', e => { if (e.target.closest('#chatLista') && e.target.dataset.k === 'activa') pintarChat(); });
document.addEventListener('click', e => {
  const b = e.target.closest('#chatLista [data-quitar]'); if (!b || !confirm('¿Borrar esta respuesta?')) return;
  CH.preguntas.splice(Number(b.dataset.quitar), 1); guardarChat(); pintarChat();
});
document.addEventListener('DOMContentLoaded', () => {
  if (!$('#chatNueva')) return;
  $('#chatNueva').onclick = () => { CH.preguntas.unshift({ id: 'q' + Date.now().toString(36), pregunta: '', claves: '', r: '', activa: false }); guardarChat(); pintarChat(); };
  $('#chatPublicar').onclick = () => {
    const mal = CH.preguntas.find(q => q.activa !== false && (!q.r.trim() || !q.claves.trim() || /^\[/.test(q.r.trim())));
    if (mal) return toast('Hay una respuesta activa sin palabras clave o sin texto final: ' + (mal.pregunta || 'sin título'), true);
    guardarChat(); publicarCatalogo($('#chatPublicar'), 'Actualizar respuestas del chat');
  };
  $('#chatProbar').onclick = () => {
    const t = $('#chatPrueba').value.trim(); if (!t) return;
    window.CACHANILLA.negocio.chat = CH;                 // prueba con lo que está en pantalla
    document.getElementById('chatCach')?.remove();
    const s = document.createElement('script'); s.src = 'assets/js/chat.js?t=' + Date.now();
    s.onload = () => { $('#chatRes').innerHTML = window.chatResponder(t); };
    document.body.appendChild(s);
  };
  const st = document.createElement('style'); st.textContent = '#chatCach{display:none!important}'; document.head.appendChild(st);
  ['pubFormato', 'pubTitulo', 'pubEspecial'].forEach(id => $('#' + id).addEventListener('change', crearPublicacion));
  $('#pubCrear').onclick = crearPublicacion;
  $('#pubBajar').onclick = () => $('#pubCanvas').toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nombrePub(); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }, 'image/jpeg', .92);
  $('#pubCompartir').onclick = () => $('#pubCanvas').toBlob(async b => {
    const f = new File([b], nombrePub(), { type: 'image/jpeg' });
    try { await copiarSilencioso($('#pubTexto').value); if (navigator.canShare && navigator.canShare({ files: [f] })) await navigator.share({ files: [f], text: $('#pubTexto').value }); else toast('Este equipo no permite compartir: usa Descargar', true); }
    catch (e) { if (e.name !== 'AbortError') toast(e.message, true); }
  }, 'image/jpeg', .92);
  $('#pubCopiar').onclick = () => copiar($('#pubTexto').value);
});
const copiarSilencioso = t => navigator.clipboard ? navigator.clipboard.writeText(t).catch(() => {}) : Promise.resolve();

/* ---------------- Publicaciones para Instagram ---------------- */
const nombrePub = () => `cachanilla-${$('#pubFormato').value}-${((window.CACHANILLA.diasPedido || [])[0] || {}).fecha || hoyKey()}.jpg`;
let logoImg = null;
function cargarLogo() {
  if (logoImg) return Promise.resolve(logoImg);
  return new Promise(ok => { const i = new Image(); i.onload = () => ok(logoImg = i); i.onerror = () => ok(null); i.src = 'assets/img/marca/logo-nombre.webp'; });
}
async function crearPublicacion() {
  const C = window.CACHANILLA, N = C.negocio, U = N.ubicacion || {};
  const prods = (typeof catalogoActivo === 'function' ? catalogoActivo() : C.productos).filter(p => p.disponible !== false && p.precio > 0);
  const dia = (C.diasPedido || [])[0];
  const hist = $('#pubFormato').value === 'historia';
  const W = 1080, H = hist ? 1920 : 1350, cv = $('#pubCanvas'); cv.width = W; cv.height = H;
  const x = cv.getContext('2d');
  try { await Promise.all(['800 60px Fraunces', '700 30px Poppins', '400 30px Poppins', '60px Lobster'].map(f => document.fonts.load(f))); } catch (e) {}
  const logo = await cargarLogo();
  const verde = '#006b50', rosa = '#ee5876', crema = '#fff8ec', tinta = '#3b2314', cobalto = '#1f3b8f';
  // fondo y marco
  x.fillStyle = rosa; x.fillRect(0, 0, W, H);
  const m = 40; x.fillStyle = crema; redondo(x, m, m, W - 2 * m, H - 2 * m, 46); x.fill();
  // papel picado
  const cols = [rosa, '#f2b705', verde, cobalto, '#e8622c'];
  for (let i = 0, w = (W - 2 * m) / 12; i < 12; i++) { x.fillStyle = cols[i % 5]; x.beginPath(); const px = m + i * w; x.moveTo(px, m + 6); x.lineTo(px + w, m + 6); x.lineTo(px + w, m + 54); x.lineTo(px + w / 2, m + 74); x.lineTo(px, m + 54); x.closePath(); x.fill(); }
  let y = m + 110;
  if (logo) { const lw = 470, lh = lw * logo.height / logo.width; x.drawImage(logo, (W - lw) / 2, y, lw, lh); y += lh + 26; }
  x.textAlign = 'center'; x.fillStyle = rosa; x.font = '64px Lobster'; x.fillText($('#pubTitulo').value || '¡Este sábado!', W / 2, y + 50); y += 86;
  if (dia) { x.fillStyle = cobalto; x.font = '700 32px Poppins'; x.fillText(dia.etiqueta.split(' · ').slice(0, 2).join(' · '), W / 2, y + 20); y += 58; }
  // lista en dos columnas
  const n = prods.length, porCol = Math.ceil(n / 2), espacioFin = hist ? 520 : 300;
  const alto = Math.min(hist ? 76 : 62, (H - y - espacioFin) / Math.max(porCol, 1));
  const fs = Math.max(22, Math.min(32, alto * .48));
  const cx = [m + 45, W / 2 + 18], cw = W / 2 - m - 63;
  x.textAlign = 'left';
  const limpio = p => p.nombre.replace(/\s*\((cantidad limitada|pan fino)\)/i, '').replace(/ 12 oz$/, ' (12 oz)');
  let fN = fs;
  const cabe = f => prods.every(p => { x.font = `700 ${fs}px Poppins`; const pw = x.measureText('$' + Number(p.precio).toFixed(2).replace(/\.00$/, '')).width; x.font = `400 ${f}px Poppins`; return x.measureText('• ' + limpio(p)).width <= cw - pw - 40; });
  while (!cabe(fN) && fN > fs * .8) fN -= 1;
  prods.forEach((p, i) => {
    const col = i < porCol ? 0 : 1, fila = i < porCol ? i : i - porCol, py = y + 30 + fila * alto;
    const pr = '$' + Number(p.precio).toFixed(2).replace(/\.00$/, '');
    x.font = `700 ${fs}px Poppins`; const pw = x.measureText(pr).width;
    const base = limpio(p);
    x.font = `400 ${fN}px Poppins`;
    let nom = base;
    while (x.measureText('• ' + nom).width > cw - pw - 40 && nom.length > 8) nom = nom.slice(0, -2);
    if (nom !== base) nom = nom.trim() + '…';
    x.fillStyle = tinta; x.fillText('• ' + nom, cx[col], py);
    x.font = `700 ${fs}px Poppins`;
    x.fillStyle = '#ffd6df'; redondo(x, cx[col] + cw - pw - 26, py - fs * .95, pw + 26, fs * 1.35, fs * .67); x.fill();
    x.fillStyle = verde; x.fillText(pr, cx[col] + cw - pw - 13, py);
  });
  y += 30 + porCol * alto + 10;
  x.strokeStyle = '#c9a77c'; x.setLineDash([3, 9]); x.lineWidth = 4; x.beginPath(); x.moveTo(W / 2, y - porCol * alto - 40); x.lineTo(W / 2, y - 30); x.stroke(); x.setLineDash([]);
  // destacado
  const esp = $('#pubEspecial').value.trim();
  x.textAlign = 'center';
  if (esp) { x.fillStyle = verde; redondo(x, m + 60, y, W - 2 * m - 120, 96, 48); x.fill(); x.fillStyle = '#fff'; x.font = `700 ${esp.length > 45 ? 28 : 34}px Poppins`; x.fillText(esp, W / 2, y + 60); y += 120; }
  // pie
  const pie = H - m - (hist ? 330 : 150);
  x.fillStyle = tinta; x.font = '700 30px Poppins'; x.fillText(`📍 ${U.nombre || ''}`, W / 2, pie);
  x.font = '400 27px Poppins'; x.fillText(`${U.direccion || ''}, ${(U.ciudad || '').replace('Urb. Santa Rita, ', '')}`, W / 2, pie + 40);
  x.fillStyle = rosa; x.font = '700 30px Poppins'; x.fillText('Encarga en lacachanillamx.com · WhatsApp ' + String(N.whatsapp).replace(/^1?(\d{3})(\d{3})(\d{4})$/, '$1-$2-$3'), W / 2, pie + 88);
  // texto
  const lista = prods.map(p => `• ${p.nombre}${p.opciones ? ' (' + p.opciones.join(', ') + ')' : ''} — $${Number(p.precio).toFixed(2).replace(/\.00$/, '')}`).join('\n');
  $('#pubTexto').value = `${$('#pubTitulo').value || '¡Este sábado!'} 🇲🇽🥐\n${dia ? dia.etiqueta + '\n' : ''}${esp ? '\n✨ ' + esp + '\n' : ''}\nEl menú de esta semana:\n${lista}\n\n📍 ${U.nombre}, ${U.direccion}, ${U.ciudad}\n🕛 ${U.horario || ''}\n🛒 Encarga en lacachanillamx.com o por WhatsApp ${String(N.whatsapp).replace(/^1?(\d{3})(\d{3})(\d{4})$/, '$1-$2-$3')}\n\n#LaCachanilla #PanMexicano #PanDulce #RioPiedras #SanJuanPR #PuertoRico #Conchas #ReposteriaMexicana`;
}
function redondo(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
