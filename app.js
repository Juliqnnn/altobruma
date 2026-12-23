'use strict';
/* Altobruma, demo de Lugar Digital. Sin dependencias. Las vistas se eligen por el #nombre de la dirección. */

const TONOS = { cobre: ['Cobre', '#c4551c'], bosque: ['Bosque', '#2f5546'], grafito: ['Grafito', '#434d57'], musgo: ['Musgo', '#475136'], lago: ['Lago', '#264a62'] };
const TALLAS = ['S', 'M', 'L', 'XL'];
const PRODUCTOS = [
  { id: 'mochila-cumbre', img: 'cumbre', tipo: 'mochilas', n: 'Mochila Cumbre 30\u00a0L', q: 'Trekking y campamento', p: 89990, tonos: ['cobre', 'bosque', 'grafito'],
    d: 'Para una noche fuera o un día largo. El peso queda en la cadera y no en los hombros.', uso: ['portada', '76% 45%'], det: '72% 18%',
    f: [['Capacidad', '30 litros'], ['Peso', '1,1 kg'], ['Tela', 'Nylon con trama antidesgarro'], ['Lluvia', 'Resiste llovizna']],
    c: 'Cinturón acolchado con bolsillos, correas laterales para comprimir y porta bastones. Se limpia con un paño húmedo.' },
  { id: 'chaqueta-bruma', img: 'bruma', tipo: 'chaquetas', n: 'Chaqueta Bruma', q: 'Impermeable con capucha', p: 119990, tonos: ['musgo', 'cobre', 'lago'], talla: true,
    d: 'Impermeable, con capucha que se ajusta y no tapa la vista. Cabe un polar debajo.', uso: ['lluvia', '60% 40%'], det: '50% 8%',
    f: [['Lluvia', 'Impermeable, costuras selladas'], ['Peso', '420 g'], ['Bolsillos', 'Dos de pecho con cierre'], ['Puños', 'Ajustables']],
    c: 'Lávala con agua fría y poco detergente, sin suavizante. Sécala a la sombra y guárdala colgada.' },
  { id: 'polar-lenga', img: 'lenga', tipo: 'polares', n: 'Polar Lenga', q: 'Chiporro con medio cierre', p: 54990, tonos: ['cobre', 'lago', 'musgo'], talla: true,
    d: 'Chiporro grueso y suave, con medio cierre para ventilar cuando empieza la subida.', uso: ['sendero', '50% 45%'], det: '66% 34%',
    f: [['Abrigo', 'Medio, solo o como segunda capa'], ['Peso', '480 g'], ['Bolsillo', 'De pecho, con cierre'], ['Tela', 'Poliéster reciclado']],
    c: 'Lávalo al revés y con agua fría. No uses secadora ni plancha, porque apelmazan el chiporro.' },
  { id: 'mochila-ruta', img: 'ruta', tipo: 'mochilas', n: 'Mochila Ruta 18\u00a0L', q: 'Ciudad y paseos cortos', p: 64990, tonos: ['lago', 'musgo', 'cobre'],
    d: 'De la pega al cerro. Se enrolla arriba, así que crece cuando la necesitas más grande.', uso: ['sendero', '50% 38%'], det: '60% 12%',
    f: [['Capacidad', '18 litros'], ['Peso', '780 g'], ['Tela', 'Lona encerada'], ['Notebook', 'Hasta 14 pulgadas']],
    c: 'La lona encerada toma marcas con el uso. Límpiala con un paño y agua fría, nunca en lavadora.' },
];
const TIPOS = {
  tienda: ['Todo el catálogo', 'Pocas cosas, pensadas para usarse juntas.'],
  mochilas: ['Mochilas', 'Una para salir de la ciudad y otra para volver a ella.', 'campamento', 'La Cumbre lleva lo de una noche: saco, comida y abrigo.'],
  chaquetas: ['Chaquetas', 'La capa de afuera, la que recibe el agua.', 'lluvia', 'El agua forma gotas y resbala. Adentro sigues seco.'],
  polares: ['Polares', 'La capa que abriga, sola o debajo de la chaqueta.', 'sendero', 'Polar Lenga en una mañana de otoño, con la Mochila Ruta.'],
};
const GRATIS = 100000;
const REGIONES = [['Arica y Parinacota', 7990, '5 a 7'], ['Tarapacá', 7990, '5 a 7'], ['Antofagasta', 6990, '4 a 6'], ['Atacama', 6990, '4 a 6'], ['Coquimbo', 4990, '3 a 4'], ['Valparaíso', 4990, '2 a 3'], ['Metropolitana', 3990, '1 a 2'], ['O’Higgins', 4990, '2 a 3'], ['Maule', 4990, '2 a 3'], ['Ñuble', 4990, '2 a 3'], ['Biobío', 4990, '2 a 3'], ['La Araucanía', 4990, '3 a 4'], ['Los Ríos', 4990, '3 a 4'], ['Los Lagos', 5990, '3 a 5'], ['Aysén', 8990, '6 a 9'], ['Magallanes', 8990, '6 a 9']];
const PIEZAS = { mochila: 'Mochila', chaqueta: 'Chaqueta', polar: 'Polar' };
const FALLAS = { cierre: ['Cierre trabado o roto', 9990, '4 a 6', 'mochila chaqueta polar'], costura: ['Costura abierta', 9990, '3 a 5', 'mochila chaqueta polar'], rasgado: ['Tela rasgada', 14990, '5 a 7', 'mochila chaqueta polar'], hebilla: ['Hebilla o correa', 11990, '3 a 5', 'mochila'], agua: ['Ya no aguanta el agua', 16990, '4 a 6', 'mochila chaqueta'] };

const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const pesos = (n) => '$' + String(n).replace(/\B(?=(\d{3})+$)/g, '.');
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const prod = (id) => PRODUCTOS.find((p) => p.id === id);
const foto = (p, t) => `img/${p.img}-${t}.webp`;
const lee = (almacen, k, base) => { try { return JSON.parse(window[almacen].getItem(k)) ?? base; } catch { return base; } };
const guarda = (almacen, k, v) => { try { window[almacen].setItem(k, JSON.stringify(v)); } catch { /* sin almacenamiento la demo igual funciona */ } };
const di = (t) => { $('#dice').textContent = ''; setTimeout(() => ($('#dice').textContent = t), 60); };

/* Carro: [{ id, tono, talla, n }] */
let carro = lee('localStorage', 'altobruma-carro', []);
carro = (Array.isArray(carro) ? carro : []).filter((l) => l && prod(l.id)?.tonos.includes(l.tono) && (prod(l.id).talla ? TALLAS.includes(l.talla) : true) && Number.isInteger(l.n) && l.n > 0 && l.n <= 9);
const datos = lee('sessionStorage', 'altobruma-datos', {});
const tonoDe = Object.fromEntries(PRODUCTOS.map((p) => [p.id, p.tonos[0]]));
const subtotal = () => carro.reduce((s, l) => s + prod(l.id).p * l.n, 0);
const unidades = () => carro.reduce((s, l) => s + l.n, 0);
const variante = (l) => TONOS[l.tono][0] + (l.talla ? `, talla ${l.talla}` : '');
const envio = (r) => (subtotal() >= GRATIS ? 0 : REGIONES[r][1]);

function agrega(id, tono, talla = null, n = 1) {
  const l = carro.find((x) => x.id === id && x.tono === tono && x.talla === talla);
  if (l) l.n = Math.min(9, l.n + n); else carro.push({ id, tono, talla, n });
}
function cambio() {
  guarda('localStorage', 'altobruma-carro', carro);
  pintaCarro();
  if (vista === 'pago') pintaResumen();
}
function pintaCarro() {
  const n = unidades(), s = subtotal();
  $('[data-n]').textContent = n;
  $('.abre').setAttribute('aria-label', `Abrir el carro, ${n} ${n === 1 ? 'artículo' : 'artículos'}`);
  $('.lineas').innerHTML = carro.map((l, i) => {
    const p = prod(l.id);
    return `<li><a href="#${p.id}" data-tono-ir="${l.tono}" tabindex="-1" aria-hidden="true"><img src="${foto(p, l.tono)}" alt="" width="92" height="112"></a><div>
      <p class="a"><a href="#${p.id}" data-tono-ir="${l.tono}">${p.n}</a><span>${pesos(p.p * l.n)}</span></p>
      <p class="v">${TONOS[l.tono][0]}${p.talla ? `, talla <select data-talla="${i}" aria-label="Talla de ${p.n}">${TALLAS.map((t) => `<option${t === l.talla ? ' selected' : ''}>${t}</option>`).join('')}</select>` : ''}</p>
      <div class="b"><div class="cant"><button type="button" data-mas="${i}" data-d="-1" aria-label="Quitar uno de ${p.n}">−</button><b>${l.n}</b><button type="button" data-mas="${i}" data-d="1" aria-label="Sumar uno de ${p.n}"${l.n > 8 ? ' disabled' : ''}>+</button></div><button class="quita" type="button" data-quita="${i}" aria-label="Quitar ${p.n} del carro">Quitar</button></div>
    </div></li>`;
  }).join('') || '<li class="vacio"><p>Todavía no agregas nada.</p><a class="btn" href="#tienda">Ver el catálogo</a></li>';
  $('.cuenta').innerHTML = n ? `<p class="gratis" style="--p:${Math.min(100, (s / GRATIS) * 100)}%">${s >= GRATIS ? 'Tu envío sale gratis.' : `Te faltan ${pesos(GRATIS - s)} para el envío gratis.`}<i></i></p><p class="t"><span>Subtotal</span><span>${pesos(s)}</span></p><a class="btn" href="#pago">Continuar con el pedido</a>` : '';
}
const dlg = $('#carro');
const abreCarro = () => { if (!dlg.open) { dlg.showModal(); $('.lineas').scrollTop = 0; } };
function sumado(t) {
  cambio(); di(t);
  const b = $('.abre'); b.classList.remove('sube'); void b.offsetWidth; b.classList.add('sube');
  abreCarro();
}

/* Piezas que se repiten */
const tonos = (p, grupo) => `<div class="tonos" role="radiogroup" aria-label="Color de ${p.n}">${p.tonos.map((t) => `<label style="--c:${TONOS[t][1]}" title="${TONOS[t][0]}"><input type="radio" name="${grupo}-${p.id}" value="${t}" data-tono="${p.id}" aria-label="${TONOS[t][0]}"${tonoDe[p.id] === t ? ' checked' : ''}><i></i></label>`).join('')}</div>`;
const tarjeta = (p, g) => `<li class="card" data-p="${p.id}"><a class="foto" href="#${p.id}" tabindex="-1" aria-hidden="true"><img src="${foto(p, tonoDe[p.id])}" alt="" width="1024" height="1280"></a>
  <h3><a href="#${p.id}">${p.n}</a></h3><p class="q">${p.q}</p><div class="pie-c"><span>${pesos(p.p)}</span>${tonos(p, g)}</div>
  ${p.talla ? `<button class="agrega" type="button" data-ir="${p.id}" aria-label="Elegir talla de ${p.n}">Elegir talla</button>` : `<button class="agrega" type="button" data-agrega="${p.id}" aria-label="Agregar ${p.n} al carro">Agregar al carro</button>`}</li>`;

/* Vistas */
const JUEGO = [['polar-lenga', 'cobre', 'M'], ['mochila-ruta', 'lago', null]];
$('.juego').innerHTML = JUEGO.map(([id, t]) => { const p = prod(id); return `<li><a href="#${id}" data-tono-ir="${t}"><img src="${foto(p, t)}" alt="" width="84" height="96" loading="lazy"><b>${p.n}</b><span>${pesos(p.p)}</span></a></li>`; }).join('');
$('[data-juego] span').textContent = pesos(JUEGO.reduce((s, [id]) => s + prod(id).p, 0));

const pinta = {
  inicio() { $('[data-lista]').innerHTML = PRODUCTOS.map((p) => tarjeta(p, 'i')).join(''); },
  tienda(r) {
    const [t, b, im, pie] = TIPOS[r];
    const l = PRODUCTOS.filter((p) => r === 'tienda' || p.tipo === r);
    $('[data-vista=tienda]').innerHTML = `<section class="w sec"><div class="tienda-c"><div><h1>${t}</h1><p class="baja">${b}</p></div>
      <nav class="filtros" aria-label="Filtrar el catálogo">${Object.keys(TIPOS).map((k) => `<a href="#${k}"${k === r ? ' aria-current="page"' : ''}>${k === 'tienda' ? 'Todo' : TIPOS[k][0]}</a>`).join('')}</nav></div>
      <ul class="grilla${l.length === 1 ? ' uno' : ''}">${l.map((p) => tarjeta(p, 't')).join('')}${im ? `<li class="esc x${4 - l.length}"><img src="img/${im}.webp" alt=""${im === 'lluvia' ? ' style="object-position:50% 38%"' : ''}><p>${pie}</p></li>` : ''}</ul></section>`;
  },
  producto(id) {
    const p = prod(id), t = tonoDe[id];
    const otros = PRODUCTOS.filter((x) => x.id !== id);
    $('[data-vista=producto]').innerHTML = `<section class="w ficha" data-p="${id}">
      <div class="vistas"><div class="lente"><img class="gran" src="${foto(p, t)}" alt="${p.n}, color ${TONOS[t][0].toLowerCase()}" width="1024" height="1280"></div>
        <button type="button" data-ver="todo" aria-pressed="true" aria-label="Ver el producto completo"><img src="${foto(p, t)}" alt=""></button>
        <button type="button" data-ver="det" aria-pressed="false" aria-label="Ver de cerca"><img class="det" style="object-position:${p.det};transform-origin:${p.det}" src="${foto(p, t)}" alt=""></button>
        <button type="button" data-ver="uso" aria-pressed="false" aria-label="Ver en uso"><img style="object-position:${p.uso[1]}" src="img/${p.uso[0]}.webp" alt=""></button></div>
      <div class="compra"><p class="ruta"><a href="#tienda">Catálogo</a><span aria-hidden="true">/</span><a href="#${p.tipo}">${TIPOS[p.tipo][0]}</a></p>
        <h1>${p.n}</h1><p class="precio">${pesos(p.p)}</p><p class="desc">${p.d}</p>
        <form id="compra"><fieldset><legend>Color <span data-nt>${TONOS[t][0]}</span></legend>${tonos(p, 'f')}</fieldset>
        ${p.talla ? `<fieldset><legend>Talla</legend><div class="tallas">${TALLAS.map((x) => `<label><input type="radio" name="talla" value="${x}"${x === 'M' ? ' checked' : ''}><span>${x}</span></label>`).join('')}</div></fieldset>` : ''}
        <div class="lleva"><div class="cant"><button type="button" data-c="-1" aria-label="Uno menos">−</button><b data-cant aria-live="polite">1</b><button type="button" data-c="1" aria-label="Uno más">+</button></div><button class="btn">Agregar al carro</button></div></form>
        <dl>${p.f.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
        ${p.talla ? '<details><summary>Tabla de tallas</summary><table><thead><tr><th>Talla</th><th>Pecho</th><th>Largo</th></tr></thead><tbody><tr><td>S</td><td>88 a 96 cm</td><td>68 cm</td></tr><tr><td>M</td><td>96 a 104 cm</td><td>70 cm</td></tr><tr><td>L</td><td>104 a 112 cm</td><td>73 cm</td></tr><tr><td>XL</td><td>112 a 120 cm</td><td>76 cm</td></tr></tbody></table></details>' : ''}
        <details><summary>Detalles y cuidado</summary><p>${p.c}</p></details>
        <details><summary>Envíos y cambios</summary><p>Despachamos a todo Chile, gratis desde ${pesos(GRATIS)}. Tienes 30 días para cambiarlo sin uso. <a href="#envios">Ver valores por región</a></p></details></div></section>
      <section class="w sec"><div class="cab"><h2>Va bien con</h2></div><ul class="grilla">${otros.map((x) => tarjeta(x, 'r')).join('')}<li class="esc"><img src="img/campamento.webp" alt="" loading="lazy"><p>Todo se repara. <a href="#reparaciones">Ver cómo</a></p></li></ul></section>`;
  },
  reparaciones() { pintaRep(); },
  envios() { pintaEnvio(); },
  pago() {
    const v = $('[data-vista=pago]');
    if (!carro.length) { v.innerHTML = '<section class="w sec"><h1>Tu carro está vacío</h1><p class="baja">Agrega algo y vuelve para completar el pedido.</p><p style="margin-top:28px"><a class="btn" href="#tienda">Ver el catálogo</a></p></section>'; return; }
    const c = (id, t, extra = '') => `<label class="campo" for="${id}">${t}<input id="${id}" value="${esc(datos[id] ?? '')}" ${extra}><em hidden></em></label>`;
    v.innerHTML = `<section class="w sec dos"><div><h1>¿Dónde te lo enviamos?</h1><p class="baja">Es una demo: puedes escribir datos inventados. No se envían a ninguna parte ni se cobra nada.</p>
      <form id="pagar" novalidate>${c('p-nombre', 'Nombre', 'autocomplete="off" maxlength="60" placeholder="Ej: Camila Rojas"')}
      <div class="par"><label class="campo" for="p-region">Región<select id="p-region">${REGIONES.map((r, i) => `<option value="${i}"${i === +(datos['p-region'] ?? 6) ? ' selected' : ''}>${r[0]}</option>`).join('')}</select></label>${c('p-comuna', 'Comuna', 'autocomplete="off" maxlength="40"')}</div>
      ${c('p-dir', 'Dirección', 'autocomplete="off" maxlength="90" placeholder="Calle, número y departamento"')}
      <fieldset class="ops"><legend>¿Cómo prefieres pagar?</legend><div>${['Transferencia', 'Tarjeta'].map((x) => `<label><input type="radio" name="medio" id="p-${x}" value="${x}"${(datos.medio ?? 'Transferencia') === x ? ' checked' : ''}><span>${x}</span></label>`).join('')}</div></fieldset></form></div>
      <aside class="ticket" id="resumen" aria-label="Resumen del pedido"></aside></section>`;
    pintaResumen();
  },
  listo() {
    const u = ultimo;
    $('[data-vista=listo]').innerHTML = `<section class="listo"><img src="img/campamento.webp" alt="Carpa iluminada junto a un lago al anochecer"><div><h1>${u ? `Listo, ${esc(u.nombre)}` : 'No hay un pedido reciente'}</h1>
      <p>${u ? `Así se vería la confirmación: ${u.n} ${u.n === 1 ? 'artículo' : 'artículos'} por ${pesos(u.total)}, con despacho a ${esc(u.comuna)} en ${u.dias} días hábiles.` : 'Cuando completes un pedido, aquí verás el resumen.'}</p>${u ? '<p>Este pedido es de ejemplo. No se cobró ni se envió nada.</p>' : ''}<a class="btn" href="#tienda">Volver al catálogo</a></div></section>`;
  },
};
let ultimo = null;

function pintaResumen() {
  if (!carro.length) { pinta.pago(); return; }
  const e = $('#resumen'); if (!e) { pinta.pago(); return; }
  const r = +$('#p-region').value, s = subtotal(), v = envio(r);
  e.innerHTML = `<h2>Tu pedido</h2><ul class="res">${carro.map((l) => `<li><img src="${foto(prod(l.id), l.tono)}" alt=""><div>${prod(l.id).n}<small>${variante(l)}${l.n > 1 ? `, ${l.n} unidades` : ''}</small></div><span>${pesos(prod(l.id).p * l.n)}</span></li>`).join('')}</ul>
    <dl style="margin:0"><div><dt>Envío a ${REGIONES[r][0]}</dt><dd>${v ? pesos(v) : 'Gratis'}</dd></div><div><dt>Llega en</dt><dd>${REGIONES[r][2]} días hábiles</dd></div></dl><p class="total">${pesos(s + v)}</p>
    <button class="btn" type="submit" form="pagar" style="margin-top:16px">Confirmar pedido de ejemplo</button>`;
}
function pintaEnvio() {
  const [n, v, d] = REGIONES[+$('#env-region').value];
  $('.env-r').innerHTML = `<b>${pesos(v)}</b>Llega a ${n} en ${d} días hábiles.`;
}
$('#env-region').innerHTML = REGIONES.map((r, i) => `<option value="${i}"${i === 6 ? ' selected' : ''}>${r[0]}</option>`).join('');

/* Reparaciones */
const rep = { pieza: 'mochila', falla: 'cierre', listo: false };
const pintaRep = () => {
  if (!FALLAS[rep.falla][3].includes(rep.pieza)) rep.falla = 'cierre';
  const op = (g, k, t) => `<label><input type="radio" name="${g}" id="r-${k}" value="${k}"${rep[g] === k ? ' checked' : ''}><span>${t}</span></label>`;
  $('[data-rep=pieza]').innerHTML = Object.entries(PIEZAS).map(([k, t]) => op('pieza', k, t)).join('');
  $('[data-rep=falla]').innerHTML = Object.entries(FALLAS).filter(([, f]) => f[3].includes(rep.pieza)).map(([k, f]) => op('falla', k, f[0])).join('');
  const [t, v, d] = FALLAS[rep.falla];
  $('#rep-r').innerHTML = rep.listo
    ? `<h2>Solicitud de ejemplo lista</h2><p class="nota">En una tienda real, aquí te llegarían las instrucciones para enviar tu ${PIEZAS[rep.pieza].toLowerCase()}. En esta demo no se envió nada.</p><dl><div><dt>Trabajo</dt><dd>${t}</dd></div><div><dt>Valor</dt><dd>Desde ${pesos(v)}</dd></div></dl><button class="btn claro" type="button" data-rep-otra>Calcular otra</button>`
    : `<h2>${PIEZAS[rep.pieza]}: ${t.toLowerCase()}</h2><p class="total">${pesos(v)}</p><p>Valor desde. Lo confirmamos al ver la foto.</p><dl><div><dt>En el taller</dt><dd>${d} días hábiles</dd></div><div><dt>Garantía del arreglo</dt><dd>6 meses</dd></div></dl><button class="btn" type="button" data-rep-va>Pedir la reparación</button>`;
};
$('#rep').addEventListener('submit', (e) => e.preventDefault());
$('#rep').addEventListener('change', (e) => {
  if (!(e.target.name in rep)) return;
  rep[e.target.name] = e.target.value; rep.listo = false; const id = e.target.id; pintaRep(); document.getElementById(id)?.focus();
});

/* Navegación */
let vista = '', ruta = '', porClic = false;
const alturas = {};
const TITULOS = { reparaciones: 'Reparaciones', envios: 'Envíos y cambios', pago: 'Tu pedido', listo: 'Pedido listo' };
function navega(primera) {
  let r = location.hash.slice(1) || 'inicio';
  let v = prod(r) ? 'producto' : TIPOS[r] ? 'tienda' : r;
  if (!pinta[v] || v === 'tienda' && !TIPOS[r] || v === 'producto' && !prod(r)) { r = 'inicio'; v = 'inicio'; }
  const clic = porClic; porClic = false;
  const hacer = () => {
    vista = v; ruta = r;
    pinta[v](r);
    $$('[data-vista]').forEach((e) => (e.hidden = e.dataset.vista !== v));
    document.body.classList.toggle('en-inicio', v === 'inicio');
    $$('.nav nav a').forEach((a) => (a.hash === '#' + r || a.hash === '#' + prod(r)?.tipo ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    const t = prod(r)?.n || TIPOS[r]?.[0] || TITULOS[r];
    document.title = t ? `${t} · Altobruma (demo)` : 'Altobruma, ropa y mochilas outdoor (demo)';
    if (dlg.open) dlg.close();
    if (!primera) { scrollTo({ top: clic ? 0 : alturas[r] || 0, behavior: 'instant' }); $('#contenido').focus({ preventScroll: true }); if (t) di(t); }
    barra();
  };
  if (!primera && document.startViewTransition && !matchMedia('(prefers-reduced-motion:reduce)').matches) document.startViewTransition(hacer).finished.catch(() => {}); else hacer();
}
const barra = () => $('.nav').classList.toggle('lleno', scrollY > 90);
addEventListener('scroll', () => { alturas[ruta] = scrollY; barra(); }, { passive: true });
addEventListener('hashchange', () => navega());
const ve = (r) => { porClic = true; if (location.hash === '#' + r) navega(); else location.hash = r; };

/* Cambia la foto cuando la nueva ya está lista, para que no parpadee. */
function cambiaFoto(img, src) {
  const n = new Image(); img.dataset.va = src; n.src = src;
  const pon = () => { if (img.dataset.va === src) img.src = src; };
  n.decode().then(pon, pon);
}
/* Trae los otros colores cuando el puntero se acerca a la tarjeta. */
document.addEventListener('pointerover', (e) => {
  const c = e.target.closest('[data-p]'); if (!c || c.dataset.lista) return;
  c.dataset.lista = 1; const p = prod(c.dataset.p); p.tonos.forEach((t) => { new Image().src = foto(p, t); });
});

/* Eventos */
document.addEventListener('click', (e) => {
  const q = (s) => e.target.closest(s);
  let b;
  if ((b = q('a[href^="#"]'))) { if (b.dataset.tonoIr) tonoDe[b.hash.slice(1)] = b.dataset.tonoIr; if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); return ve(b.hash.slice(1)); }
  if (q('.saltar')) return $('#contenido').focus();
  if (q('.abre')) return abreCarro();
  if (q('.cierra') || e.target === dlg) return dlg.close();
  if ((b = q('[data-ir]'))) return ve(b.dataset.ir);
  if ((b = q('[data-agrega]'))) { const p = prod(b.dataset.agrega); agrega(p.id, tonoDe[p.id]); return sumado(`${p.n} agregada al carro`); }
  if (q('[data-juego]')) { JUEGO.forEach((j) => agrega(...j)); return sumado('Polar Lenga y Mochila Ruta agregados al carro'); }
  if ((b = q('[data-mas]'))) {
    const i = +b.dataset.mas, d = +b.dataset.d, l = carro[i];
    l.n = Math.min(9, l.n + d); if (l.n < 1) carro.splice(i, 1);
    cambio(); di(`Subtotal ${pesos(subtotal())}`);
    return ($(`[data-mas="${i}"][data-d="${d}"]:not(:disabled)`) || $('.cierra')).focus();
  }
  if ((b = q('[data-quita]'))) { const [l] = carro.splice(+b.dataset.quita, 1); cambio(); di(`${prod(l.id).n} fuera del carro`); return $('.cierra').focus(); }
  if ((b = q('[data-c]'))) { const c = $('[data-cant]'); c.textContent = Math.max(1, Math.min(9, +c.textContent + +b.dataset.c)); return; }
  if ((b = q('[data-ver]'))) return ver(b.dataset.ver);
  if (q('[data-rep-va]')) { rep.listo = true; pintaRep(); return $('[data-rep-otra]').focus(); }
  if (q('[data-rep-otra]')) { rep.listo = false; pintaRep(); return $('[data-rep-va]').focus(); }
});
function ver(m) {
  const p = prod(ruta), g = $('.gran'), t = tonoDe[p.id];
  cambiaFoto(g, m === 'uso' ? `img/${p.uso[0]}.webp` : foto(p, t));
  g.alt = m === 'uso' ? `${p.n} en uso` : `${p.n}${m === 'det' ? ' de cerca' : ''}, color ${TONOS[t][0].toLowerCase()}`;
  g.style.cssText = m === 'uso' ? `object-position:${p.uso[1]}` : m === 'det' ? `object-position:${p.det};transform:scale(2.1);transform-origin:${p.det}` : '';
  $$('[data-ver]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.ver === m));
}
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.dataset.tono) {
    const p = prod(t.dataset.tono); tonoDe[p.id] = t.value;
    const caja = t.closest('[data-p]');
    if (caja.matches('.ficha')) { $$('.vistas [data-ver=todo] img,.vistas [data-ver=det] img').forEach((i) => (i.src = foto(p, t.value))); $('[data-nt]').textContent = TONOS[t.value][0]; ver($('[data-ver][aria-pressed=true]').dataset.ver === 'det' ? 'det' : 'todo'); }
    else cambiaFoto($('.foto img', caja), foto(p, t.value));
  }
  if (t.dataset.talla) {
    const [l] = carro.splice(+t.dataset.talla, 1), igual = carro.find((x) => x.id === l.id && x.tono === l.tono && x.talla === t.value);
    if (igual) igual.n = Math.min(9, igual.n + l.n); else carro.splice(+t.dataset.talla, 0, { ...l, talla: t.value });
    cambio(); di(`Talla ${t.value}`);
  }
  if (t.id === 'env-region') pintaEnvio();
  if (t.id === 'p-region') pintaResumen();
});
document.addEventListener('input', (e) => {
  const t = e.target; if (!t.closest('#pagar')) return;
  datos[t.name || t.id] = t.value; guarda('sessionStorage', 'altobruma-datos', datos);
  if (t.getAttribute('aria-invalid')) falta(t, false);
});
const falta = (i, si) => { const m = i.parentNode.querySelector('em'); si ? i.setAttribute('aria-invalid', 'true') : i.removeAttribute('aria-invalid'); m.hidden = !si; m.textContent = si ? 'Falta completar este dato.' : ''; };
document.addEventListener('submit', (e) => {
  e.preventDefault();
  if (e.target.id === 'compra') {
    const p = prod(ruta);
    agrega(p.id, tonoDe[p.id], p.talla ? $('[name=talla]:checked').value : null, +$('[data-cant]').textContent);
    sumado(`${p.n} en el carro`);
  }
  if (e.target.id === 'pagar') {
    const cs = $$('#pagar .campo input'), malos = cs.filter((i) => !i.value.trim());
    cs.forEach((i) => falta(i, malos.includes(i)));
    if (malos.length) return malos[0].focus();
    const r = +$('#p-region').value;
    ultimo = { nombre: $('#p-nombre').value.trim().split(/\s+/)[0], comuna: $('#p-comuna').value.trim(), n: unidades(), total: subtotal() + envio(r), dias: REGIONES[r][2] };
    carro = []; guarda('localStorage', 'altobruma-carro', carro); pintaCarro();
    ve('listo');
  }
});

history.scrollRestoration = 'manual';
pintaCarro();
navega(true);
