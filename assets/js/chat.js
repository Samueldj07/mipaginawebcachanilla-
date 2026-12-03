/* =====================================================================
   La Cachanilla · Chat de preguntas para clientes
   ---------------------------------------------------------------------
   Responde al instante SOLO con información aprobada por los dueños:
   · lo publicado en catalogo.js (menú, precios, días, dirección, pagos)
   · las preguntas frecuentes de Panel → Chat (negocio.chat.preguntas)
   Lo que no sabe, lo pasa al WhatsApp de la panadería con la pregunta
   ya escrita. No usa inteligencia artificial ni guarda conversaciones.
   ===================================================================== */
(() => {
  const D = window.CACHANILLA; if (!D || document.getElementById('chatCach')) return;
  const N = D.negocio, U = N.ubicacion || {}, PG = N.pagos || {};
  const FAQ = ((N.chat || {}).preguntas || []).filter(p => p.r && p.activa !== false);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ$ ]/g, ' ').replace(/\s+/g, ' ').trim();
  const money = n => '$' + Number(n).toFixed(2).replace(/\.00$/, '');
  const disp = (D.productos || []).filter(p => p.disponible !== false && p.precio > 0);
  const wa = t => `https://wa.me/${N.whatsapp}?text=${encodeURIComponent(t)}`;
  const dia = (D.diasPedido || [])[0];
  const hor = String(U.horario || '').replace(/\.$/, '');
  const lugar = U.direccion ? `${U.nombre}, ${U.direccion}, ${U.ciudad}` : N.zona;

  /* ---------- respuestas ---------- */
  const R = {
    menu: () => `Esto es lo que tenemos${dia ? ' para el <b>' + esc(dia.etiqueta.split(' · ')[0]) + '</b>' : ''}:<ul>${disp.map(p => `<li>${esc(p.nombre)} — <b>${money(p.precio)}</b>${p.opciones ? ` <small>(${esc(p.opciones.join(', '))})</small>` : ''}</li>`).join('')}</ul><a class="chat-btn" href="pedidos.html">Hacer mi pedido</a>`,
    lugar: () => `Estamos en <b>${esc(lugar)}</b>.${hor ? '<br>' + esc(hor) + '.' : ''}${U.mapa ? `<br><a class="chat-btn" href="${esc(U.mapa)}" target="_blank" rel="noopener">Abrir en Google Maps</a>` : ''}`,
    horario: () => `${dia ? `La próxima fecha es el <b>${esc(dia.etiqueta)}</b>.` : ''}${hor ? `<br>Horario: ${esc(hor)}.` : ''}${(N.eventos || []).length ? `<br>También estaremos en: ${N.eventos.map(e => `${esc(e.fecha)} · ${esc(e.lugar)}`).join('; ')}.` : ''}`,
    pago: () => {
      const m = [];
      if (PG.athmovil) m.push(`ATH Móvil (${esc(PG.athmovil)})`); if (PG.stripe) m.push('tarjeta en línea'); if (PG.paypal) m.push('PayPal'); if (PG.venmo) m.push('Venmo');
      if (PG.tarjetaEnPersona) m.push('tarjeta al recoger'); if (PG.efectivo) m.push('efectivo');
      return m.length ? `Aceptamos: <b>${m.join(', ')}</b>. Los precios llevan IVU (${PG.ivu ?? 11.5}%).` : null;
    },
    pedido: () => `Puedes encargar en <a href="pedidos.html"><b>Haz tu pedido</b></a>: escoges el pan, el día para recoger y nos llega por WhatsApp para confirmarlo.${dia ? ` Próximo día: <b>${esc(dia.etiqueta)}</b>.` : ''}`,
    cursos: () => (D.cursos || []).length ? `Tenemos cursos de repostería mexicana. Míralos en <a href="cursos.html"><b>Cursos</b></a>.` : null,
    contacto: () => `Puedes escribirnos por WhatsApp${N.correo ? ` o a <b>${esc(N.correo)}</b>` : ''}.<br><a class="chat-btn" href="${wa('Hola, tengo una pregunta:')}" target="_blank" rel="noopener">Escribir por WhatsApp</a>`
  };
  const INTENCIONES = [
    ['lugar', ['donde', 'direccion', 'ubicacion', 'ubicados', 'llegar', 'mapa', 'localizacion', 'queda', 'local']],
    ['horario', ['horario', 'hora', 'cuando', 'abren', 'abierto', 'cierran', 'dia', 'dias', 'sabado', 'domingo', 'fecha', 'hoy', 'manana']],
    ['pago', ['pago', 'pagar', 'ath', 'tarjeta', 'paypal', 'venmo', 'efectivo', 'cash', 'ivu']],
    ['pedido', ['pedido', 'pedir', 'encargar', 'encargo', 'ordenar', 'orden', 'apartar', 'reservar', 'separar']],
    ['menu', ['menu', 'tienen', 'venden', 'precio', 'precios', 'cuesta', 'cuanto', 'vale', 'lista', 'productos', 'pan']],
    ['cursos', ['curso', 'cursos', 'clase', 'clases', 'taller', 'aprender']],
    ['contacto', ['telefono', 'whatsapp', 'numero', 'llamar', 'correo', 'email', 'contacto', 'karen', 'persona', 'humano']]
  ];
  const palabras = t => norm(t).split(' ').map(w => w.replace(/s$/, ''));
  function buscarProducto(t) {
    const w = new Set(palabras(t)); let mejor = null, pts = 0;
    (D.productos || []).forEach(p => {
      const claves = palabras(p.nombre + ' ' + (p.opciones || []).join(' ')).filter(x => x.length >= 4 && !['pan', 'fino', 'con', 'queso', 'cantidad', 'limitada', 'pieza'].includes(x));
      const n = claves.filter(c => w.has(c)).length;
      if (n > pts || (n === pts && n && p.disponible !== false && mejor && mejor.disponible === false)) { mejor = p; pts = n; }
    });
    return pts ? mejor : null;
  }
  function responder(t) {
    const n = norm(t), w = new Set(palabras(t));
    // 1) preguntas frecuentes aprobadas
    let faq = null, fp = 0;
    FAQ.forEach(f => { const c = String(f.claves || '').split(',').map(norm).filter(Boolean); const k = c.filter(x => x.includes(' ') ? n.includes(x) : w.has(x.replace(/s$/, ''))).length; if (k > fp) { faq = f; fp = k; } });
    if (faq) return esc(faq.r).replace(/\n/g, '<br>');
    // 2) un producto en particular
    const p = buscarProducto(t);
    if (p) return p.disponible !== false && p.precio > 0
      ? `Sí 😊 Tenemos <b>${esc(p.nombre)}</b> a <b>${money(p.precio)}</b>${p.opciones ? ` (${esc(p.opciones.join(', '))})` : ''}${dia ? ` para el ${esc(dia.etiqueta.split(' · ')[0])}` : ''}.${p.desc ? '<br><small>' + esc(p.desc) + '</small>' : ''}<br><a class="chat-btn" href="pedidos.html">Encargar</a>`
      : `Esta semana no tenemos <b>${esc(p.nombre)}</b> en el menú. Si quieres encargarlo, pregúntale a Karen:<br><a class="chat-btn" href="${wa('Hola, ¿cuándo van a tener ' + p.nombre + '?')}" target="_blank" rel="noopener">Preguntar por WhatsApp</a>`;
    // 3) temas generales
    const tema = INTENCIONES.map(([k, c]) => [k, c.filter(x => w.has(x)).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1])[0];
    if (tema) { const r = R[tema[0]](); if (r) return r; }
    // 4) no hay respuesta aprobada
    return `Esa pregunta todavía no tiene una respuesta aprobada. Te paso con Karen por WhatsApp para que te conteste ella:<br><a class="chat-btn" href="${wa('Hola, tengo una pregunta: ' + t)}" target="_blank" rel="noopener">Enviar mi pregunta por WhatsApp</a>`;
  }

  /* ---------- interfaz ---------- */
  const css = document.createElement('style');
  css.textContent = `
  #chatCach{position:fixed;right:18px;bottom:18px;z-index:900;font-family:Poppins,system-ui,sans-serif}
  #chatCach .burbuja{display:flex;align-items:center;gap:8px;background:var(--rosa-marca,#ee5876);color:#fff;border:0;border-radius:999px;padding:13px 18px;font:700 15px Poppins,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25);cursor:pointer}
  #chatCach .burbuja svg{width:22px;height:22px;fill:#fff}
  #chatCach .ventana{position:absolute;right:0;bottom:64px;width:min(370px,calc(100vw - 24px));height:min(560px,calc(100vh - 110px));background:#fffdf7;border-radius:18px;box-shadow:0 14px 40px rgba(0,0,0,.3);display:none;flex-direction:column;overflow:hidden}
  #chatCach.abierto .ventana{display:flex}
  #chatCach .cab{background:var(--verde-marca,#006b50);color:#fff;padding:12px 14px;display:flex;align-items:center;gap:10px}
  #chatCach .cab img{height:30px;background:#fff;border-radius:8px;padding:3px 6px}
  #chatCach .cab b{display:block;font-size:15px}#chatCach .cab small{opacity:.85;font-size:12px}
  #chatCach .cab button{margin-left:auto;background:none;border:0;color:#fff;font-size:24px;cursor:pointer;line-height:1}
  #chatCach .msgs{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:10px;font-size:14px;line-height:1.45}
  #chatCach .m{max-width:88%;padding:9px 12px;border-radius:14px}
  #chatCach .m.bot{background:#fff;border:1px solid #eadfcf;align-self:flex-start;border-bottom-left-radius:4px}
  #chatCach .m.yo{background:var(--verde-marca,#006b50);color:#fff;align-self:flex-end;border-bottom-right-radius:4px}
  #chatCach .m ul{margin:6px 0;padding-left:18px}#chatCach .m li{margin:2px 0}
  #chatCach .chat-btn{display:inline-block;margin-top:8px;background:var(--rosa-marca,#ee5876);color:#fff!important;text-decoration:none;padding:7px 12px;border-radius:999px;font-weight:700;font-size:13px}
  #chatCach .chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 10px}
  #chatCach .chips button{border:1.5px solid var(--verde-marca,#006b50);background:#fff;color:var(--verde-marca,#006b50);border-radius:999px;padding:5px 10px;font:600 12.5px Poppins,sans-serif;cursor:pointer}
  #chatCach form{display:flex;gap:6px;padding:10px;border-top:1px solid #eadfcf;background:#fff}
  #chatCach input{flex:1;min-width:0;border:1.5px solid #e2d6c4;border-radius:999px;padding:10px 14px;font:inherit;font-size:15px}
  #chatCach form button{border:0;background:var(--verde-marca,#006b50);color:#fff;border-radius:999px;padding:0 16px;font-weight:700;cursor:pointer}
  #chatCach .nota{font-size:11px;color:#8a7d6b;text-align:center;padding:0 12px 8px}
  @media (max-width:560px){#chatCach .burbuja span{display:none}#chatCach .burbuja{padding:14px}}
  @media print{#chatCach{display:none}}`;
  document.head.appendChild(css);
  const el = document.createElement('div'); el.id = 'chatCach';
  el.innerHTML = `
    <div class="ventana" role="dialog" aria-label="Preguntas a La Cachanilla">
      <div class="cab"><img src="assets/img/marca/logo-nombre.webp" alt=""><div><b>¿Tienes preguntas?</b><small>Respuestas al instante</small></div><button type="button" aria-label="Cerrar">×</button></div>
      <div class="msgs" aria-live="polite"></div>
      <div class="chips">${['Menú y precios', '¿Dónde están?', '¿Qué días abren?', '¿Cómo pago?', '¿Cómo encargo?', 'Hablar con Karen'].map(c => `<button type="button">${c}</button>`).join('')}</div>
      <form><input placeholder="Escribe tu pregunta…" aria-label="Tu pregunta" maxlength="300" autocomplete="off"><button>Enviar</button></form>
      <p class="nota">Respuestas aprobadas por La Cachanilla. Para algo especial, te pasamos con Karen.</p>
    </div>
    <button class="burbuja" type="button" aria-label="Abrir chat de preguntas"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/></svg><span>Preguntas</span></button>`;
  document.body.appendChild(el);
  const msgs = el.querySelector('.msgs'), input = el.querySelector('input');
  const decir = (html, quien) => { const d = document.createElement('div'); d.className = 'm ' + quien; d.innerHTML = html; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; };
  let saludado = false;
  const abrir = () => {
    el.classList.add('abierto');
    if (!saludado) { saludado = true; decir(`¡Hola! 👋 Soy el asistente de <b>${esc(N.nombre)}</b>. Pregúntame por el menú, precios, días, dirección o cómo pagar.`, 'bot'); }
    setTimeout(() => input.focus(), 50);
  };
  const preguntar = t => { t = t.trim(); if (!t) return; decir(esc(t), 'yo'); setTimeout(() => decir(responder(t), 'bot'), 250); };
  el.querySelector('.burbuja').onclick = () => el.classList.contains('abierto') ? el.classList.remove('abierto') : abrir();
  el.querySelector('.cab button').onclick = () => el.classList.remove('abierto');
  el.querySelector('form').onsubmit = e => { e.preventDefault(); preguntar(input.value); input.value = ''; };
  el.querySelectorAll('.chips button').forEach(b => b.onclick = () => b.textContent === 'Hablar con Karen' ? (decir(esc(b.textContent), 'yo'), decir(R.contacto(), 'bot')) : preguntar(b.textContent));
  window.chatResponder = responder;   // para probar desde el Panel
})();
