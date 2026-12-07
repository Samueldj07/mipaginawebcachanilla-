/* La Cachanilla · utilidades comunes del sitio público */
(function () {
  const D = window.CACHANILLA;
  const N = D.negocio;
  const pagina = document.body.dataset.page || '';

  window.$ = (s, r = document) => r.querySelector(s);
  window.$$ = (s, r = document) => [...r.querySelectorAll(s)];
  window.money = n => '$' + (Math.round((n + Number.EPSILON) * 100) / 100).toFixed(2);
  window.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* Foto del producto con espacio de reemplazo si aún no existe */
  const ph = n => `<div class="ph"><img src="assets/img/marca/logo-horizontal.webp" alt="" width="520" height="292"><b>${esc(n)}</b>📷 Foto próximamente</div>`;
  window.phFoto = img => { if (!img.isConnected) return; const d = document.createElement('div'); d.innerHTML = ph(img.dataset.n); img.replaceWith(d.firstElementChild); };
  (window._phq || []).forEach(phFoto); window._phq = [];
  window.fotoProducto = p => p.img
    ? `<img src="${esc(p.img)}" alt="${esc(p.nombre)}" loading="lazy" data-n="${esc(p.nombre)}" onerror="phFoto(this)">`
    : ph(p.nombre);

  window.toast = (msg, err) => {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.toggle('err', !!err); t.classList.add('on');
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2600);
  };

  const papel = '<div class="papel" aria-hidden="true">' + '<span></span>'.repeat(40) + '</div>';
  const links = [
    ['index.html', 'Inicio', 'inicio'],
    ['menu.html', 'Menú', 'menu'],
    ['noticias.html', 'Noticias', 'noticias'],
    ['cursos.html', 'Cursos', 'cursos'],
    ['nosotros.html', 'Nosotros', 'nosotros'],
    ['instagram.html', 'Videos', 'instagram'],
    ['pedidos.html', 'Haz tu pedido', 'pedidos', 'cta'],
  ];

  const U = N.ubicacion || {};
  const PIN = '<svg class="pin" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';
  window.textoDireccion = () => [U.nombre, U.direccion, U.ciudad].filter(Boolean).join(', ');

  /* Formas de pago (se configuran en Panel → Pagos) */
  const PG = N.pagos || {};
  const usuarioDe = v => String(v || '').trim().replace(/^@/, '').replace(/^https?:\/\/(www\.)?(paypal\.me|venmo\.com)\/(u\/)?/i, '').replace(/\/.*$/, '');
  window.metodosPago = total => {
    const t = total ? (Math.round(total * 100) / 100).toFixed(2) : '';
    const m = [];
    if (PG.athmovil) m.push({ id: 'ATH Móvil', clase: 'ath', titulo: 'ATH Móvil', det: `Envía a <b>${esc(PG.athmovil)}</b>`, copiar: PG.athmovil });
    if (PG.stripe) m.push({ id: 'Tarjeta en línea', clase: 'stripe', titulo: 'Tarjeta de crédito o débito', det: 'Visa, Mastercard, Amex, Apple Pay y Google Pay (pago seguro con Stripe)', url: PG.stripe });
    if (PG.paypal) { const u = /^https?:/.test(PG.paypal) && !/paypal\.me/i.test(PG.paypal) ? PG.paypal : `https://www.paypal.com/paypalme/${encodeURIComponent(usuarioDe(PG.paypal))}${t ? '/' + t + 'USD' : ''}`; m.push({ id: 'PayPal', clase: 'paypal', titulo: 'PayPal', det: 'Con tu cuenta PayPal o tarjeta', url: u }); }
    if (PG.venmo) { const u = `https://venmo.com/${encodeURIComponent(usuarioDe(PG.venmo))}?txn=pay${t ? '&amount=' + t : ''}&note=${encodeURIComponent('Pedido La Cachanilla')}`; m.push({ id: 'Venmo', clase: 'venmo', titulo: 'Venmo', det: `@${esc(usuarioDe(PG.venmo))}`, url: u }); }
    if (PG.tarjetaEnPersona) m.push({ id: 'Tarjeta al recoger', clase: 'tarjeta', titulo: 'Tarjeta al recoger', det: 'Crédito o débito en persona' });
    if (PG.efectivo) m.push({ id: 'Efectivo', clase: 'efectivo', titulo: 'Efectivo', det: 'Al recoger' });
    return m;
  };
  window.botonesPago = total => metodosPago(total).filter(x => x.url || x.copiar).map(x => x.url
    ? `<a class="pago-btn ${x.clase}" href="${esc(x.url)}" target="_blank" rel="noopener"><b>${esc(x.titulo)}</b><span>${x.det}</span></a>`
    : `<button type="button" class="pago-btn ${x.clase}" data-copiar="${esc(x.copiar)}"><b>${esc(x.titulo)}</b><span>${x.det} · tocar para copiar</span></button>`).join('');
  document.addEventListener('click', e => { const b = e.target.closest('[data-copiar]'); if (!b) return;
    const v = b.dataset.copiar; (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(() => toast('Copiado: ' + v), () => toast(v)); });

  /* Aviso importante animado (catalogo.js → aviso: {titulo, texto, hasta, enlace, boton}) */
  const AV = D.aviso;
  const avisoVivo = () => AV && AV.titulo && (!AV.hasta || Date.now() < new Date(AV.hasta).getTime());
  function avisoHTML() {
    if (!avisoVivo()) return '';
    return `<div class="aviso-top" role="status"><div class="wrap">
      <span class="av-icono" aria-hidden="true">⏰</span>
      <span class="av-txt"><b>${esc(AV.titulo)}</b> ${esc(AV.texto || '')}</span>
      ${AV.hasta ? `<span class="av-cuenta" data-hasta="${esc(AV.hasta)}"></span>` : ''}
      ${AV.enlace ? `<a class="av-btn" href="${esc(AV.enlace)}">${esc(AV.boton || 'Haz tu pedido')}</a>` : ''}
    </div></div>`;
  }
  const cuenta = () => document.querySelectorAll('.av-cuenta').forEach(el => {
    const ms = new Date(el.dataset.hasta).getTime() - Date.now();
    if (ms <= 0) { el.closest('.aviso-top').remove(); return; }
    const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, sg = Math.floor(ms / 1e3) % 60;
    el.textContent = `Quedan ${d ? d + 'd ' : ''}${h}h ${String(m).padStart(2, '0')}m ${String(sg).padStart(2, '0')}s`;
  });
  setInterval(cuenta, 1000); setTimeout(cuenta, 0);

  const head = $('#site-header');
  if (head) {
    head.outerHTML = `
    <header class="top">
      ${papel}
      <nav class="wrap nav" aria-label="Principal">
        <a class="logo" href="index.html" aria-label="La Cachanilla, inicio"><img src="assets/img/marca/logo-nombre.webp" alt="La Cachanilla" width="480" height="146"></a>
        <button class="burger" aria-label="Abrir menú" aria-expanded="false">☰</button>
        <ul class="menu">
          ${links.map(([h, t, k, c]) => `<li><a href="${h}" class="${pagina === k ? 'on' : ''} ${c || ''}">${t}</a></li>`).join('')}
        </ul>
      </nav>
    </header>
    ${avisoHTML()}
    ${U.direccion ? `<div class="barra-dir"><div class="wrap"><a href="${esc(U.mapa)}" target="_blank" rel="noopener">${PIN}<span><b>${esc(U.nombre)}</b> · ${esc(U.direccion)}, ${esc(U.ciudad)}</span></a>${U.horario ? `<span class="bd-hora">${esc(U.horario)}</span>` : ''}</div></div>` : ''}`;
    const b = $('.burger'), m = $('.menu');
    b.addEventListener('click', () => { m.classList.toggle('open'); b.setAttribute('aria-expanded', m.classList.contains('open')); });
  }

  const foot = $('#site-footer');
  if (foot) {
    const wa = N.whatsapp ? `https://wa.me/${N.whatsapp}` : '#';
    foot.outerHTML = `
    <footer>
      <div class="wrap">
        <div class="cols">
          <div>
            <a class="logo-pie" href="index.html"><img src="assets/img/marca/logo-completo.webp" alt="La Cachanilla" width="640" height="545" loading="lazy"></a>
            <p style="max-width:380px">${esc(N.lema)}. Pan dulce, pan salado y aguas frescas con recetas de México, horneados en ${esc(N.zona)}.</p>
          </div>
          <div>
            <h4>Visítanos</h4>
            <ul>
              <li><a href="menu.html">Menú</a></li>
              <li><a href="pedidos.html">Pedidos</a></li>
              <li><a href="noticias.html">Noticias</a></li>
              <li><a href="cursos.html">Cursos</a></li>
              <li><a href="nosotros.html">Nosotros</a></li>
              <li><a href="instagram.html">Videos</a></li>
            </ul>
          </div>
          <div>
            <h4>Contacto</h4>
            <ul>
              <li><a href="${wa}" target="_blank" rel="noopener">WhatsApp</a></li>
              <li><a href="https://instagram.com/${esc(N.instagram)}" target="_blank" rel="noopener">@${esc(N.instagram)}</a></li>
              ${U.direccion ? `<li class="dir-pie"><a href="${esc(U.mapa)}" target="_blank" rel="noopener"><b>${esc(U.nombre)}</b><br>${esc(U.direccion)}<br>${esc(U.ciudad)}</a></li>${U.horario ? `<li>${esc(U.horario)}</li>` : ''}` : `<li>${esc(N.zona)}</li>`}
            </ul>
          </div>
        </div>
        ${metodosPago().length ? `<p class="pagos-pie"><b>Aceptamos:</b> ${metodosPago().map(x => `<span>${esc(x.titulo)}</span>`).join('')}</p>` : ''}
        <div class="copy">
          <span>© ${new Date().getFullYear()} ${esc(N.nombre)} · Hecho con cariño mexicano en Puerto Rico</span>
          <span><a href="acceso.html" style="opacity:.6">Acceso dueños</a> · <a href="acceso-admin.html" style="opacity:.6">Administradores</a></span>
        </div>
      </div>
    </footer>`;
  }

  /* Dónde estamos: dirección exacta, mapa y cómo llegar */
  const ubic = $('#ubicacion');
  if (ubic && U.direccion) {
    ubic.innerHTML = `
      <div class="ubic-datos rev">
        <p class="ubic-lugar">${PIN}<span>${esc(U.nombre)}</span></p>
        <address>${esc(U.direccion)}<br>${esc(U.ciudad)}</address>
        ${U.horario ? `<p class="ubic-hora"><b>Horario:</b> ${esc(U.horario)}</p>` : ''}
        <div class="ubic-btns">
          <a class="btn btn-rosa" href="${esc(U.mapa)}" target="_blank" rel="noopener">Abrir en Google Maps</a>
          ${U.waze ? `<a class="btn btn-borde" href="${esc(U.waze)}" target="_blank" rel="noopener">Ir con Waze</a>` : ''}
          <button class="btn btn-borde" type="button" id="copiarDir">Copiar dirección</button>
        </div>
      </div>
      ${U.embed ? `<div class="ubic-mapa rev"><iframe src="${esc(U.embed)}" title="Mapa: ${esc(U.nombre)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>` : ''}`;
    $('#copiarDir').addEventListener('click', () => {
      const t = textoDireccion();
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('Dirección copiada'), () => toast(t));
    });
  }

  /* Noticias y novedades */
  window.fechaLarga = f => { try { return new Date(f + 'T12:00').toLocaleDateString('es-PR', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return f; } };
  window.tarjetasNoticias = max => (D.noticias || []).slice().sort((a, b) => (b.fecha || '').localeCompare(a.fecha || '')).slice(0, max || 99).map(n => `
    <article class="noticia rev">
      ${n.img ? `<div class="n-img"><img src="${esc(n.img)}" alt="" loading="lazy" data-n="${esc(n.titulo)}" onerror="this.parentNode.remove()"></div>` : ''}
      <div class="n-body">
        <time datetime="${esc(n.fecha)}">${esc(fechaLarga(n.fecha))}</time>
        <h3>${esc(n.titulo)}</h3>
        <p>${esc(n.texto).replace(/\n/g, '<br>')}</p>
        ${n.enlace ? `<a class="btn btn-azul" href="${esc(n.enlace)}" ${/^https?:/.test(n.enlace) ? 'target="_blank" rel="noopener"' : ''}>${esc(n.boton || 'Ver más')}</a>` : ''}
      </div>
    </article>`).join('');

  /* Ver una promoción a pantalla completa */
  document.addEventListener('click', e => {
    const im = e.target.closest('.noticia .n-img img, .noticia .n-img'); if (!im) return;
    const src = (im.tagName === 'IMG' ? im : im.querySelector('img')).getAttribute('src');
    const v = document.createElement('div'); v.className = 'visor'; v.setAttribute('role', 'dialog');
    v.innerHTML = `<img src="${esc(src)}" alt=""><button type="button">Cerrar</button>`;
    const cerrar = () => { v.remove(); document.removeEventListener('keydown', tecla); };
    const tecla = k => { if (k.key === 'Escape') cerrar(); };
    v.addEventListener('click', ev => { if (ev.target !== v.querySelector('img')) cerrar(); });
    document.addEventListener('keydown', tecla); document.body.appendChild(v);
  });

  /* Animación de entrada */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12 }) : null;
  window.revelar = () => $$('.rev:not(.in)').forEach(el => io ? io.observe(el) : el.classList.add('in'));
  document.addEventListener('DOMContentLoaded', revelar);
})();

/* Chat de preguntas (respuestas aprobadas) en las páginas públicas */
(() => {
  if (!window.CACHANILLA || document.querySelector('script[src*="chat.js"]')) return;
  const s = document.createElement('script'); s.src = 'assets/js/chat.js?v=' + encodeURIComponent(window.CACHANILLA.actualizado || ''); s.defer = true;
  document.head.appendChild(s);
})();


/* Carrusel de fotos de productos (solo productos con foto real) */
(() => {
  const pista = document.getElementById('carPista'); if (!pista || !window.CACHANILLA) return;
  const D = window.CACHANILLA, esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = n => '$' + Number(n).toFixed(2).replace(/\.00$/, '');
  const vistos = new Set();
  const prods = (D.productos || []).filter(p => p.img && !p.ilustracion && !vistos.has(p.img) && vistos.add(p.img))
    .sort((a, b) => (b.disponible !== false) - (a.disponible !== false));
  const sec = pista.closest('section'); sec.hidden = true;
  const existe = p => new Promise(ok => { const im = new Image(); im.onload = () => ok(p); im.onerror = () => ok(null); im.src = p.img; });
  Promise.all(prods.map(existe)).then(r => { const ok = r.filter(Boolean); if (!ok.length) return; sec.hidden = false; armar(ok); });
  function armar(prods) {
  pista.innerHTML = prods.map(p => `
    <figure class="car-slide">
      <img src="${esc(p.img)}" alt="${esc(p.nombre)}">
      <figcaption><b>${esc(p.nombre.replace(/\s*\(cantidad limitada\)/i, ''))}</b>
        ${p.disponible !== false && p.precio > 0 ? `<span>${money(p.precio)}</span><a href="pedidos.html">Encargar</a>` : '<span class="pronto">Pregunta cuándo vuelve</span>'}</figcaption>
    </figure>`).join('');
  const puntos = document.getElementById('carPuntos');
  let i = 0, timer = null;
  const slides = () => [...pista.querySelectorAll('.car-slide')];
  const porVista = () => window.innerWidth < 640 ? 1 : window.innerWidth < 980 ? 2 : 3;
  const maxI = () => Math.max(0, slides().length - porVista());
  function ir(n) {
    const ss = slides(); if (!ss.length) { sec.hidden = true; return; }
    i = n > maxI() ? 0 : n < 0 ? maxI() : n;
    pista.style.transform = `translateX(${-ss[0].offsetWidth * i - 18 * i}px)`;
    [...puntos.children].forEach((d, k) => d.classList.toggle('on', k === i));
  }
  window.carRehacer = () => { puntos.innerHTML = Array.from({ length: maxI() + 1 }, (_, k) => `<button type="button" aria-label="Foto ${k + 1}"></button>`).join(''); [...puntos.children].forEach((d, k) => d.onclick = () => { ir(k); reiniciar(); }); ir(Math.min(i, maxI())); };
  const reiniciar = () => { clearInterval(timer); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => ir(i + 1), 4000); };
  document.querySelector('.car-fl.izq').onclick = () => { ir(i - 1); reiniciar(); };
  document.querySelector('.car-fl.der').onclick = () => { ir(i + 1); reiniciar(); };
  let x0 = null;
  pista.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; clearInterval(timer); }, { passive: true });
  pista.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) ir(i + (dx < 0 ? 1 : -1)); x0 = null; reiniciar(); });
  const car = document.getElementById('carrusel');
  car.addEventListener('mouseenter', () => clearInterval(timer)); car.addEventListener('mouseleave', reiniciar);
  window.addEventListener('resize', () => carRehacer());
  carRehacer(); reiniciar();
  }
})();
