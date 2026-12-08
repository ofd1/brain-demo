'use strict';
/* ================= util ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const SHOT = location.hash.startsWith('#shot/');
const SELFTEST = location.hash.startsWith('#selftest') || SHOT;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/<[^>]+>/g, ' ').replace(/[^a-z0-9 ]/g, ' ');
const el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const brl = n => 'R$ ' + Math.round(n).toLocaleString('pt-BR');
const dec = (n, d = 1) => n.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });

const C = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
const ICONS = {
  chat: 'M4 5h16v11H9l-5 4z',
  bolt: 'M13 2 4 14h7l-1 8 9-12h-7z',
  graph: C(12, 12, 2.6) + C(4.5, 5, 1.8) + C(19.5, 5, 1.8) + C(4.5, 19, 1.8) + C(19.5, 19, 1.8) + 'M6 6.4l4 3.8M18 6.4l-4 3.8M6 17.6l4-3.8M18 17.6l-4-3.8',
  chart: 'M3 21h18M6 17v-5M11 17V7M16 17v-8M20.5 17V4',
  gear: C(12, 12, 3) + 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z',
  chev: 'M9 6l6 6-6 6', chevd: 'M6 9l6 6 6-6', arrow: 'M5 12h14M13 6l6 6-6 6',
  helmet: 'M3 18h18M5 18v-3a7 7 0 0 1 14 0v3M10 8.5V5h4v3.5',
  doc: 'M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h5',
  gauge: 'M3.5 18a9 9 0 1 1 17 0M12 14l4-4',
  coin: C(12, 12, 9) + 'M14.8 9.2c-.5-.9-1.5-1.4-2.8-1.4-1.7 0-2.8.8-2.8 2s1.1 1.7 2.8 2.1 2.8.9 2.8 2.2-1.2 2.1-2.8 2.1c-1.4 0-2.4-.6-2.9-1.5M12 6v1.8M12 16.2V18',
  server: 'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01',
  db: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  check: 'M5 12.5l4.5 4.5L19 7.5', x: 'M6 6l12 12M18 6 6 18',
  alert: 'M12 3.5 2.5 20.5h19zM12 10v4.5M12 17.5h.01',
  mail: 'M3 5h18v14H3zM3.5 6l8.5 7 8.5-7',
  cart: 'M3 4h2.2l2.3 11h10.8l2-8H6.4M9 20h.01M18 20h.01',
  clock: C(12, 12, 9) + 'M12 7v5l3.2 2',
  cal: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',
  shield: 'M12 3l8 3v6c0 5-3.4 8.2-8 9-4.6-.8-8-4-8-9V6z',
  eye: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z' + C(12, 12, 3),
  lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
  plus: 'M12 5v14M5 12h14',
};
const icon = (n, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n] || ''}"/></svg>`;
const hydrate = (root = document) => $$('[data-i]', root).forEach(e => { if (!e.firstChild) e.innerHTML = icon(e.dataset.i); });
const logo = k => {
  const f = FONTES[k];
  if (!f) return `<span class="logo">${icon(k)}</span>`;
  return `<span class="logo">${f.logo ? `<img src="${f.logo}" alt="">` : icon(f.icon)}</span>`;
};
const tic = k => { const f = FONTES[k]; return f && f.logo ? `<img src="${f.logo}" alt="">` : icon(f ? f.icon : k); };

/* ================= estado e tempo ================= */
const st = { view: 'chat', area: 'eng', busy: null, ff: false, model: 'equ', prov: 'claude', teto: PAINEL.tetoInicial, step: -1, skills: SKILLS.map(s => ({ ...s })) };
const pend = new Set();
function wait(ms) {
  if (st.ff || SELFTEST) return Promise.resolve();
  return new Promise(r => { const o = { r }; o.t = setTimeout(() => { pend.delete(o); r(); }, ms); pend.add(o); });
}
function fastForward() { st.ff = true; pend.forEach(o => { clearTimeout(o.t); o.r(); }); pend.clear(); }
async function settle() { if (st.busy) { fastForward(); try { await st.busy; } catch (e) { /* ignora */ } } st.ff = false; }
async function lock(fn) {
  if (st.busy) return false;
  const p = (async () => { setBusyUI(true); await fn(); })();
  st.busy = p;
  try { await p; } finally { st.busy = null; setBusyUI(false); }
  return true;
}
function setBusyUI(b) { $$('.chip,.trow').forEach(x => { x.disabled = b; }); }
async function type(node, text) {
  node.classList.add('typing');
  for (let i = 0; i <= text.length; i += 3) {
    if (st.ff || SELFTEST) break;
    node.textContent = text.slice(0, i);
    await wait(16);
  }
  node.textContent = text; node.classList.remove('typing');
}
async function typeInput(inp, text) {
  for (let i = 0; i <= text.length; i += 2) { if (st.ff || SELFTEST) break; inp.value = text.slice(0, i); await wait(28); }
  inp.value = text;
}

/* ================= navegação ================= */
const VIEWS = ['chat', 'skills', 'brain', 'painel'];
function show(view, area) {
  if (!VIEWS.includes(view)) view = 'chat';
  if (area && AREAS[area] && area !== st.area) setArea(area);
  st.view = view;
  $$('.view').forEach(v => v.classList.toggle('on', v.id === 'v-' + view));
  $$('#nav .it, #tabbar button[data-v]').forEach(b => b.classList.toggle('on', b.dataset.v === view));
  markAreas();
  const h = view === 'chat' ? '#chat/' + st.area : '#' + view;
  if (!SELFTEST && location.hash !== h) history.replaceState(null, '', h);
  view === 'brain' ? brainStart() : brainStop();
  if (view === 'painel') renderPainel();
  closePop();
}
function route() { const [v, a] = location.hash.replace(/^#/, '').split('/'); show(v || 'chat', a); }

function markAreas() {
  $$('#areas button, #areaTabs button').forEach(b => b.classList.toggle('on', st.view === 'chat' && b.dataset.a === st.area));
}
function saud() { const h = new Date().getHours(); return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; }

function setArea(a) {
  st.area = a; const A = AREAS[a];
  $('#helloArea').textContent = A.nome;
  $('#helloDate').textContent = HOJE.dia;
  $('#helloName').textContent = `${saud()}, ${A.pessoa}.`;
  $('#conn').innerHTML = `<span class="lab"><i></i>Conectada a</span>` + A.fontes.map(k => `<span class="src">${logo(k)}<span>${FONTES[k].nome}</span></span>`).join('');
  $('#q').placeholder = `Pergunte à IA · ${A.nome}`;
  renderToday(); renderChips();
  $$('#threads>div').forEach(d => d.classList.toggle('on', d.dataset.a === a));
  markAreas();
  const s = $('#chatScroll'); if (s) s.scrollTop = 0;
}

/* ================= chat ================= */
function renderToday() {
  const A = AREAS[st.area];
  $('#today').innerHTML = `<div class="th">Hoje <span class="n">${A.hoje.length}</span><span class="r">lido às 7h</span></div>` +
    A.hoje.map(h => `<button type="button" class="trow${h.urg ? ' urg' : ''}" data-ans="${h.ans}" data-id="${h.id}">
      <span class="tic">${tic(h.fonte)}</span>
      <span class="tt"><b>${h.titulo}</b><span>${h.meta}</span></span>
      <span class="go">${icon('chev')}</span></button>`).join('');
  $$('#today .trow').forEach(b => b.onclick = () => ask(st.area, b.dataset.ans, null, b.dataset.id));
}
function renderChips() {
  $('#chips').innerHTML = AREAS[st.area].perguntas.map(id => `<button type="button" class="chip" data-q="${id}">${RESPOSTAS[id].q}</button>`).join('');
  $$('#chips .chip').forEach(b => b.onclick = () => ask(st.area, b.dataset.q));
}
const thread = a => $(`#threads>div[data-a="${a}"]`);
function resetThread(a) { thread(a).innerHTML = ''; }
function scrollEnd() { const s = $('#chatScroll'); requestAnimationFrame(() => { s.scrollTop = s.scrollHeight; }); }
function aiShell(th, q) {
  th.append(el(`<div class="msg user"><div>${esc(q)}</div></div>`));
  const m = el(`<div class="msg ai"><div class="av"><img src="assets/csym.png" alt=""></div><div class="body"><div class="trail"></div></div></div>`);
  th.append(m); scrollEnd();
  return $('.body', m);
}
async function runTrail(body, keys) {
  const trail = $('.trail', body);
  trail.innerHTML = keys.map((k, i) => (i ? '<span class="sep"></span>' : '') + `<span class="src">${logo(k)}<span>${FONTES[k].nome}</span>${icon('check', 'i ck')}</span>`).join('');
  await wait(250);
  for (const s of $$('.src', trail)) { s.classList.add('lit'); await wait(380); }
  trail.insertAdjacentHTML('beforeend', `<span class="sum">${keys.length} fontes · ${dec(0.6 + keys.length * 0.35)} s</span>`);
  await wait(180);
}

function ask(area, id, qText, rowId) {
  const R = RESPOSTAS[id];
  if (!R || st.busy) return Promise.resolve(false);
  if (st.view !== 'chat' || st.area !== area) show('chat', area);
  return lock(async () => {
    const body = aiShell(thread(area), qText || R.q);
    await runTrail(body, R.trail);
    body.insertAdjacentHTML('beforeend', `<div class="ahead fade">${R.head}</div>`); scrollEnd();
    await wait(280);
    if (R.chart) { const c = chart(R.chart); body.append(c); animateChart(c); scrollEnd(); await wait(550); }
    if (R.fatos) {
      body.insertAdjacentHTML('beforeend', `<div class="facts fade">` + R.fatos.map(([k, l, t]) => `<div class="fact">${logo(k)}<b>${l}</b><span>${t}</span></div>`).join('') + `</div>`);
      scrollEnd(); await wait(350);
    }
    if (R.lista) {
      body.insertAdjacentHTML('beforeend', `<div class="alist fade">` + R.lista.map(([ic, b, s]) => `<div class="arow"><span class="ai2 ${ic}">${icon(ic)}</span><div><b>${b}</b><span>${s}</span></div></div>`).join('') + `</div>`);
      scrollEnd(); await wait(350);
    }
    if (R.draft) {
      const d = el(`<div class="draft fade"><div class="dl">Rascunho da resposta</div><p></p></div>`);
      body.append(d); scrollEnd(); await type($('p', d), R.draft);
    }
    const acts = el(`<div class="acts fade"><button type="button" class="btn pri">${R.acao}</button>${R.fatos || R.draft ? '<button type="button" class="btn src-open">Abrir fontes</button>' : ''}<span class="note">${icon('eye')}A IA não envia nada sozinha</span></div>`);
    body.append(acts); scrollEnd();
    $('.btn.pri', acts).onclick = e => {
      if (R.next) return ask(area, R.next);
      e.currentTarget.className = 'btn okd'; e.currentTarget.innerHTML = icon('check') + 'Pronto para você revisar';
    };
    const so = $('.src-open', acts); if (so) so.onclick = () => toast('Na versão real, abre o documento original.');
    if (rowId) { const r = $(`#today .trow[data-id="${rowId}"]`); if (r) { r.classList.add('done'); $('.go', r).innerHTML = icon('check'); } }
  });
}

function owner(id) { return Object.keys(AREAS).find(a => AREAS[a].perguntas.includes(id) || AREAS[a].hoje.some(h => h.ans === id)); }
function match(t) {
  const words = norm(t).split(/\s+/).filter(w => w.length > 3);
  let best = null, bs = 0;
  for (const [id, R] of Object.entries(RESPOSTAS)) {
    const qn = norm(R.q + ' ' + R.head);
    let s = words.filter(w => qn.includes(w)).length;
    if (owner(id) === st.area) s += 0.5;
    if (s > bs) { bs = s; best = id; }
  }
  return bs >= 1 ? best : null;
}
function freeAsk(text) {
  const t = text.trim(); if (!t || st.busy) return;
  const id = match(t), a = st.area, own = id && owner(id);
  if (id && own === a) return ask(a, id, t);
  return lock(async () => {
    const body = aiShell(thread(a), t);
    if (id) {
      $('.trail', body).innerHTML = `<span class="src lit">${logo('lock')}<span>Permissão da área</span></span>`;
      await wait(400);
      body.insertAdjacentHTML('beforeend', `<div class="ahead fade">Essa informação é da área <b>${AREAS[own].nome}</b>. Aqui você vê só os dados de ${AREAS[a].nome}.</div><div class="acts fade"><span class="note">${icon('shield')}Cada área enxerga só o que a diretoria liberou</span></div>`);
    } else {
      await wait(400);
      body.insertAdjacentHTML('beforeend', `<div class="ahead fade">Nesta demonstração, experimente:</div><div class="chips fade">${AREAS[a].perguntas.map(q => `<button type="button" class="chip" data-q="${q}">${RESPOSTAS[q].q}</button>`).join('')}</div>`);
      $$('.chip', body).forEach(b => b.onclick = () => ask(a, b.dataset.q));
    }
    scrollEnd();
  });
}

/* ================= gráficos das respostas ================= */
function chart(c) {
  const d = el('<div class="chart fade"></div>');
  const leg = items => `<div class="cl">${items.map(([cor, t]) => `<span><i style="background:${cor}"></i>${t}</span>`).join('')}</div>`;
  switch (c.tipo) {
    case 'avanco':
      d.innerHTML = leg([['var(--blue)', 'Realizado'], ['var(--navy)', 'Previsto']]) + c.itens.map(([n, prev, real]) => {
        const w = prev - real >= 10;
        return `<div class="hb"><span>${n}</span><div class="tr"><div class="fl${w ? ' w' : ''}" data-w="${real}"></div><div class="mk" style="left:${prev}%"></div></div><span class="v${w ? ' w' : ''}">${real}% / ${prev}%</span></div>`;
      }).join('');
      break;
    case 'orcado': {
      const mx = Math.max(...c.itens.flatMap(i => [i[1], i[2]]));
      d.innerHTML = leg([['#c7d3ee', 'Orçado'], ['var(--blue)', 'Realizado'], ['var(--warn)', 'Acima do orçado']]) +
        `<div class="vb">${c.itens.map(([n, o, r]) => `<div class="g" title="${n}: orçado R$ ${dec(o)} mi, realizado R$ ${dec(r)} mi"><div class="b" data-bh="${o / mx * 100}"></div><div class="b ${r > o * 1.05 ? 'w' : 'a'}" data-bh="${r / mx * 100}"></div></div>`).join('')}</div>` +
        `<div class="vbl">${c.itens.map(([n, o, r]) => `<span class="${r > o * 1.05 ? 'w' : ''}">${n}${r > o * 1.05 ? ` · +${Math.round((r / o - 1) * 100)}%` : ''}</span>`).join('')}</div>`;
      break;
    }
    case 'barras': {
      const mx = Math.max(...c.itens.map(i => i[1])), tot = c.itens.reduce((s, i) => s + i[1], 0);
      d.innerHTML = c.itens.map(([n, v]) => `<div class="hb"><span>${n} · ${CONTRATOS[n] ? CONTRATOS[n].nome : ''}</span><div class="tr"><div class="fl${v === mx ? ' w' : ''}" data-w="${v / mx * 100}"></div></div><span class="v">R$ ${v} mil</span></div>`).join('') +
        `<div class="hb" style="border-top:1px solid var(--line);margin-top:6px;padding-top:9px"><b>Total</b><span></span><b class="v" style="color:var(--ink)">R$ ${tot} mil</b></div>`;
      break;
    }
    case 'margem':
      d.innerHTML = leg([['var(--blue)', 'Margem'], ['var(--navy)', `Meta ${c.meta}%`]]) + c.itens.map(([n, v]) => {
        const w = v < c.meta - 2;
        return `<div class="hb"><span>${n} · ${CONTRATOS[n].nome}</span><div class="tr"><div class="fl${w ? ' w' : ''}" data-w="${v / 20 * 100}"></div><div class="mk" style="left:${c.meta / 20 * 100}%"></div></div><span class="v${w ? ' w' : ''}">${dec(v)}%</span></div>`;
      }).join('');
      break;
    case 'caixa': {
      const mx = Math.max(...c.itens.flatMap(i => [i[1], i[2]]));
      d.innerHTML = leg([['var(--blue)', 'Entra'], ['#9aa6bd', 'Sai']]) +
        `<div class="vb">${c.itens.map(([n, e, s]) => `<div class="g" title="${n}: entra R$ ${dec(e)} mi, sai R$ ${dec(s)} mi"><div class="b a" data-bh="${e / mx * 100}"></div><div class="b ${s > e + 1.5 ? 'w' : 's'}" data-bh="${s / mx * 100}"></div></div>`).join('')}</div>` +
        `<div class="vbl">${c.itens.map(([n, e, s]) => `<span class="${s > e + 1.5 ? 'w' : ''}">${n}</span>`).join('')}</div>`;
      break;
    }
    case 'prazo':
      d.innerHTML = `<div class="cl"><span>Dias até o último dia para pedir</span></div>` + c.itens.map(([n, dias, u]) =>
        `<div class="hb"><span>${n}</span><div class="tr"><div class="fl${u ? ' w' : ''}" data-w="${(1 - dias / 16) * 100}"></div></div><span class="v${u ? ' w' : ''}">${dias} dias</span></div>`).join('');
      break;
    case 'certidoes':
      d.innerHTML = `<div class="certs">${c.itens.map(([n, dt, s]) => `<div class="cert${s === 'vence' ? ' v' : ''}"><b>${n}</b>${s === 'vence' ? 'vence ' : 'válida até '}${dt}</div>`).join('')}</div>`;
      break;
    case 'checklist':
      d.innerHTML = c.itens.map(([n, src, ok]) => `<div class="ck2"><span class="s${ok ? '' : ' n'}">${icon(ok ? 'check' : 'x')}</span><div>${n}</div><span>${src}</span></div>`).join('');
      break;
  }
  return d;
}
function animateChart(root) {
  const go = () => {
    $$('[data-w]', root).forEach(e => { e.style.width = Math.max(0, Math.min(100, +e.dataset.w)) + '%'; });
    $$('[data-bh]', root).forEach(e => { e.style.height = Math.max(0, Math.min(100, +e.dataset.bh)) + '%'; });
  };
  if (SELFTEST) return go();
  requestAnimationFrame(() => requestAnimationFrame(go));
}

/* ================= skills ================= */
function renderSkills(newFirst) {
  $('#skList').innerHTML = st.skills.map((s, i) => `<div class="sk${newFirst && i === 0 ? ' new' : ''}">
    <span class="tic">${tic(s.origem)}</span>
    <div><b>${esc(s.nome)}</b><span>${esc(s.gat)} ${icon('arrow')} ${esc(s.saida)}</span></div>
    <span class="tag">${AREAS[s.area].nome}</span>
    <button type="button" class="tog${s.on ? ' on' : ''}" data-i2="${i}" aria-label="Ligar ou desligar"></button></div>`).join('');
  $$('#skList .tog').forEach(b => b.onclick = () => { const s = st.skills[+b.dataset.i2]; s.on = !s.on; b.classList.toggle('on', s.on); });
}
function renderAlerts() {
  $('#alList').innerHTML = ALERTAS.map((a, i) => `<button type="button" class="al" data-k="${i}">
    <span class="tic">${tic(a.fonte)}</span>
    <div><b>${a.txt}</b><small>${AREAS[a.area].nome} · ${a.quando}<em>Perguntar à IA</em></small></div></button>`).join('');
  $$('#alList .al').forEach(b => b.onclick = () => { const a = ALERTAS[+b.dataset.k]; ask(a.area, a.ans); });
  $('#skBadge').textContent = ALERTAS.length;
}
function createSkill(text, typed) {
  return lock(async () => {
    const inp = $('#skIn');
    const t = (text || inp.value || '').trim() || NOVA_SKILL_EX;
    if (typed) await typeInput(inp, t); else inp.value = t;
    const S = { ...NOVA_SKILL_RES };
    if (norm(t).trim() !== norm(NOVA_SKILL_EX).trim()) {
      Object.assign(S, { nome: t.charAt(0).toUpperCase() + t.slice(1, 40) + (t.length > 40 ? '…' : ''), gat: 'Conforme a frase', saida: 'resumo no seu e-mail', area: st.area, origem: 'clock' });
    }
    const b = $('#skBuild');
    b.innerHTML = `<div><div class="flow">
      <div class="st"><small>Quando</small><b>${icon('clock')}${esc(S.gat)}</b></div>
      <div class="st"><small>Lê</small><b>${logo('erp')}${logo('sharepoint')}${logo('outlook')}</b></div>
      <div class="st"><small>Entrega</small><b>${icon('mail')}${esc(S.saida)}</b></div></div></div>`;
    b.classList.add('on');
    for (const s of $$('.st', b)) { await wait(420); s.classList.add('lit'); }
    await wait(450);
    st.skills.unshift(S); renderSkills(true);
    inp.value = '';
    await wait(1400); b.classList.remove('on');
  });
}

/* ================= brain ================= */
const BR = { built: false, mode: null, timer: null, lockC: null, count: BRAIN.docs };
const narrow = () => innerWidth <= 760;
const HUBS = ['outlook', 'servidor', 'erp', 'excel', 'sharepoint', 'teams'];
const FEED = {
  outlook: ['Ofício 019 do órgão', 'E-mail do fiscal · Medição 06'],
  servidor: ['RDO de hoje · Frente 2', 'Fotos da concretagem'],
  erp: ['NF 4488 lançada', 'Pedido de compra 2231'],
  excel: ['Controle de custo atualizado', 'Curva S de dezembro'],
  sharepoint: ['Aditivo 03 assinado', 'Projeto executivo rev. 4'],
  teams: ['Ata da reunião de obra', 'Transcrição do comitê'],
};
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function brainBuild() {
  const mode = narrow() ? 'm' : 'd';
  if (BR.built && BR.mode === mode) return; BR.built = true; BR.mode = mode;
  const svg = $('#brainSvg'), r = rng(11), cks = Object.keys(CONTRATOS);
  const R = mode === 'm' ? 265 : 255, RX = mode === 'm' ? .68 : 1.45;
  svg.setAttribute('viewBox', mode === 'm' ? '-300 -390 600 780' : '-560 -360 1120 720');
  const hubs = HUBS.map((k, i) => { const a = -Math.PI / 2 + i * Math.PI / 3; return { k, a, x: Math.cos(a) * R * RX, y: Math.sin(a) * R }; });
  const docs = [];
  hubs.forEach((h, hi) => {
    for (let j = 0; j < 11; j++) {
      const ang = h.a + (r() - .5) * 2.6, rr = mode === 'm' ? 40 + r() * 48 : 52 + r() * 72;
      docs.push({ h: hi, c: j < cks.length ? cks[(j + hi) % cks.length] : cks[Math.floor(r() * cks.length)], x: h.x + Math.cos(ang) * rr, y: h.y + Math.sin(ang) * rr * .85, s: 2.4 + r() * 2.6 });
    }
  });
  BR.hubs = hubs; BR.docs = docs;
  let x = '', e = '', d = '', hl = '', hb = '';
  cks.forEach(c => {
    const per = hubs.map((_, hi) => docs.find(o => o.h === hi && o.c === c)).filter(Boolean);
    per.forEach((o, i) => {
      const p = per[(i + 1) % per.length]; if (p === o) return;
      const mx = (o.x + p.x) / 2 * .3, my = (o.y + p.y) / 2 * .3;
      x += `<path class="x" data-c="${c}" data-h1="${o.h}" data-h2="${p.h}" d="M${o.x.toFixed(1)} ${o.y.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)}"/>`;
    });
  });
  docs.forEach((o, i) => {
    const h = hubs[o.h];
    e += `<line class="e" data-h="${o.h}" data-c="${o.c}" x1="${h.x.toFixed(1)}" y1="${h.y.toFixed(1)}" x2="${o.x.toFixed(1)}" y2="${o.y.toFixed(1)}"/>`;
    d += `<circle class="d" data-h="${o.h}" data-c="${o.c}" data-k="${i}" cx="${o.x.toFixed(1)}" cy="${o.y.toFixed(1)}" r="${o.s.toFixed(1)}"/>`;
  });
  hubs.forEach((h, i) => {
    const f = FONTES[h.k];
    hl += `<line class="hubline" data-h="${i}" x1="0" y1="0" x2="${h.x.toFixed(1)}" y2="${h.y.toFixed(1)}"/>`;
    const inner = f.logo ? `<image href="${f.logo}" x="-14" y="-14" width="28" height="28"/>` : `<svg x="-13" y="-13" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1f3c88" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${ICONS[f.icon]}"/></svg>`;
    hb += `<g class="hub" data-h="${i}" transform="translate(${h.x.toFixed(1)} ${h.y.toFixed(1)})"><rect x="-25" y="-25" width="50" height="50" rx="3"/>${inner}<text y="45">${f.nome}</text></g>`;
  });
  svg.innerHTML = `<defs><radialGradient id="cg"><stop offset="0" stop-color="#3563d8"/><stop offset="1" stop-color="#0f2a66"/></radialGradient></defs>
    <ellipse cx="0" cy="0" rx="${R * RX}" ry="${R}" fill="none" stroke="rgba(156,182,242,.10)" stroke-dasharray="2 6"/>
    <ellipse cx="0" cy="0" rx="${R * RX * .5}" ry="${R * .5}" fill="none" stroke="rgba(156,182,242,.07)"/>
    <g id="bX">${x}</g><g>${hl}</g><g>${e}</g><g>${d}</g>
    <g class="ctr"><circle r="62" fill="none" stroke="rgba(120,160,255,.35)"><animate attributeName="r" values="58;86" dur="2.6s" repeatCount="indefinite"/><animate attributeName="opacity" values=".8;0" dur="2.6s" repeatCount="indefinite"/></circle>
      <circle id="bCore" r="58" fill="url(#cg)" stroke="rgba(170,195,255,.5)"/>
      <image href="assets/csym.png" x="-19" y="-30" width="38" height="38" style="filter:brightness(0) invert(1)"/>
      <text y="30" style="fill:#fff;font-weight:600;font-size:14px">Conata</text></g>
    <g>${hb}</g><g id="bPk"></g>`;
  $$('.hub', svg).forEach(g => {
    g.onmouseenter = () => focusHub(+g.dataset.h);
    g.onmouseleave = () => clearFocus();
    g.onclick = () => focusHub(+g.dataset.h);
  });
  $$('.d', svg).forEach(c => { c.onmouseenter = () => focusContract(c.dataset.c); c.onmouseleave = () => clearFocus(); });
  $('#bLegend').innerHTML = `<div class="sect">Contratos</div>` + cks.map(c => `<button type="button" data-c="${c}"><i></i>${c} · ${CONTRATOS[c].nome}</button>`).join('');
  $$('#bLegend button').forEach(b => {
    b.onmouseenter = () => focusContract(b.dataset.c);
    b.onmouseleave = () => clearFocus();
    b.onclick = () => { BR.lockC = BR.lockC === b.dataset.c ? null : b.dataset.c; BR.lockC ? focusContract(BR.lockC) : clearFocus(true); };
  });
  $('#bFeed').innerHTML = `<div class="sect">Entrando na memória</div>`;
}
function setOn(sel) { const svg = $('#brainSvg'); svg.classList.add('focus'); $$('.on', svg).forEach(n => n.classList.remove('on')); $$(sel, svg).forEach(n => n.classList.add('on')); }
function focusHub(i) {
  setOn(`.d[data-h="${i}"],.e[data-h="${i}"],.hubline[data-h="${i}"],.x[data-h1="${i}"],.x[data-h2="${i}"]`);
  $$('#brainSvg .hub').forEach(g => g.classList.toggle('dim', +g.dataset.h !== i));
}
function focusContract(c) {
  const hs = [...new Set(BR.docs.filter(o => o.c === c).map(o => o.h))];
  setOn(`.d[data-c="${c}"],.e[data-c="${c}"],.x[data-c="${c}"],` + hs.map(h => `.hubline[data-h="${h}"]`).join(','));
  $$('#brainSvg .hub').forEach(g => g.classList.remove('dim'));
  $$('#bLegend button').forEach(b => b.classList.toggle('on', b.dataset.c === c));
}
function clearFocus(force) {
  if (BR.lockC && !force) return focusContract(BR.lockC);
  const svg = $('#brainSvg'); svg.classList.remove('focus');
  $$('.on', svg).forEach(n => n.classList.remove('on'));
  $$('.hub', svg).forEach(g => g.classList.remove('dim'));
  $$('#bLegend button').forEach(b => b.classList.remove('on'));
}
function brainPulse() {
  const o = BR.docs[Math.floor(Math.random() * BR.docs.length)], h = BR.hubs[o.h];
  const pk = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  pk.setAttribute('class', 'pk'); pk.setAttribute('r', '3.5'); $('#bPk').append(pk);
  const pts = [[h.x, h.y], [0, 0]], t0 = performance.now(), dur = 1100;
  const step = now => {
    const t = Math.min(1, (now - t0) / dur), ease = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    pk.setAttribute('cx', pts[0][0] + (pts[1][0] - pts[0][0]) * ease);
    pk.setAttribute('cy', pts[0][1] + (pts[1][1] - pts[0][1]) * ease);
    if (t < 1) requestAnimationFrame(step);
    else {
      pk.remove();
      BR.count += 1 + Math.floor(Math.random() * 3);
      $('#bDocs').textContent = BR.count.toLocaleString('pt-BR');
      const core = $('#bCore'); core.setAttribute('stroke', '#fff'); setTimeout(() => core.setAttribute('stroke', 'rgba(170,195,255,.5)'), 250);
    }
  };
  requestAnimationFrame(step);
  const f = FONTES[h.k], t = FEED[h.k][Math.floor(Math.random() * 2)];
  const item = el(`<div class="fi"><span class="lg">${f.logo ? `<img src="${f.logo}" alt="">` : icon(f.icon)}</span><div><b>${t}</b><span>${o.c} · ${CONTRATOS[o.c].nome}</span></div></div>`);
  const feed = $('#bFeed'); feed.insertBefore(item, feed.children[1] || null);
  while (feed.children.length > 4) feed.lastElementChild.remove();
}
function brainStart() {
  brainBuild();
  if (BR.timer || SELFTEST) return;
  brainPulse(); BR.timer = setInterval(brainPulse, 1500);
}
function brainStop() { clearInterval(BR.timer); BR.timer = null; }

/* ================= painel ================= */
function custo() {
  const M = PAINEL.modelos[st.model];
  const proj = Math.round(PAINEL.custoBase * M.mult / 10) * 10;
  const ate = Math.round(proj * PAINEL.diaMes / PAINEL.diasMes / 10) * 10;
  return { M, proj, ate, pct: proj / st.teto };
}
function renderPainel() {
  const P = PAINEL, w = P.horasSemanas, mx = Math.max(...w), mn = Math.min(...w);
  const pts = w.map((v, i) => [i / (w.length - 1) * 300, 38 - (v - mn) / (mx - mn || 1) * 32]);
  const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
  $('#kHoras').innerHTML = `<div class="ct">Horas poupadas no mês</div><div class="big">${P.horas}<small>h</small></div><div class="ksub">≈ ${Math.round(P.horas / 8)} dias de trabalho</div>
    <svg class="spark" viewBox="0 0 300 44" preserveAspectRatio="none"><defs><linearGradient id="sg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2f5bd3" stop-opacity=".25"/><stop offset="1" stop-color="#2f5bd3" stop-opacity="0"/></linearGradient></defs>
    <path d="${line}L300 44L0 44z" fill="url(#sg)"/><path d="${line}" fill="none" stroke="#1f3c88" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
  const pr = P.prazos.avisados / P.prazos.total, circ = 2 * Math.PI * 40;
  $('#kPrazos').innerHTML = `<div class="ct">Prazos avisados a tempo</div><div class="ring">
    <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#eef1f7" stroke-width="10"/><circle cx="50" cy="50" r="40" fill="none" stroke="#1f3c88" stroke-width="10" stroke-dasharray="${circ}" stroke-dashoffset="${circ}" transform="rotate(-90 50 50)" id="ringFg" style="transition:stroke-dashoffset 1s cubic-bezier(.2,.7,.2,1)"/>
    <text x="50" y="56" text-anchor="middle" style="font:600 19px var(--fontd);fill:#0b1324">${Math.round(pr * 100)}%</text></svg>
    <div><div class="big" style="margin-top:0">${P.prazos.avisados}<small>de ${P.prazos.total}</small></div><div class="ksub">nenhum prazo perdido</div></div></div>`;
  $('#kUso').innerHTML = `<div class="ct">Quem usa</div><div class="big">${P.pessoas}<small>pessoas</small></div><div class="uso">` +
    P.usoArea.map(([a, v]) => `<div class="hb"><span>${AREAS[a].nome}</span><div class="tr"><div class="fl" data-w="${v / 45 * 100}"></div></div><span class="v">${v}%</span></div>`).join('') + `</div>`;
  const ring = $('#ringFg'), go = () => { ring.style.strokeDashoffset = circ * (1 - pr); animateChart($('#kUso')); };
  SELFTEST ? go() : requestAnimationFrame(() => requestAnimationFrame(go));
  $('#modSeg').innerHTML = Object.entries(P.modelos).map(([k, m]) => `<button type="button" data-m="${k}" class="${st.model === k ? 'on' : ''}"><b>${m.nome}</b><span>${m.sub}</span></button>`).join('');
  $$('#modSeg button').forEach(b => b.onclick = () => setModel(b.dataset.m));
  const t = $('#teto'); t.min = P.tetoMin; t.max = P.tetoMax; t.step = P.tetoPasso; t.value = st.teto;
  t.oninput = () => { st.teto = +t.value; updateGasto(); };
  updateGasto();
}
function setModel(k) { if (!PAINEL.modelos[k]) return; st.model = k; $$('#modSeg button').forEach(b => b.classList.toggle('on', b.dataset.m === k)); updateGasto(); }
function updateGasto() {
  const { proj, ate, pct } = custo(), P = PAINEL;
  const t = $('#teto'); t.value = st.teto;
  t.style.setProperty('--p', ((st.teto - P.tetoMin) / (P.tetoMax - P.tetoMin) * 100) + '%');
  $('#tetoV').textContent = brl(st.teto);
  const r = 96, cx = 120, cy = 120, len = Math.PI * r, f = Math.min(pct, 1);
  const warn = pct >= .8;
  const a80 = Math.PI * (1 - .8), tx = cx + Math.cos(a80) * r, ty = cy - Math.sin(a80) * r;
  const g = $('#gauge');
  if (!g.firstChild) {
    g.innerHTML = `<path d="M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="#eef1f7" stroke-width="16"/>
      <path id="gFg" d="M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="#1f3c88" stroke-width="16" stroke-dasharray="${len}" stroke-dashoffset="${len}" style="transition:stroke-dashoffset .6s cubic-bezier(.2,.7,.2,1),stroke .3s"/>
      <line x1="${(cx + Math.cos(a80) * (r - 12)).toFixed(1)}" y1="${(cy - Math.sin(a80) * (r - 12)).toFixed(1)}" x2="${(cx + Math.cos(a80) * (r + 12)).toFixed(1)}" y2="${(cy - Math.sin(a80) * (r + 12)).toFixed(1)}" stroke="#0b1324" stroke-width="2"/>
      <text x="${(tx + 16).toFixed(1)}" y="${(ty - 10).toFixed(1)}" style="font:600 10.5px var(--font);fill:#566074">80%</text>
`;
  }
  const fg = $('#gFg');
  const setG = () => { fg.style.strokeDashoffset = len * (1 - f); fg.setAttribute('stroke', warn ? '#c2410c' : '#1f3c88'); };
  SELFTEST ? setG() : requestAnimationFrame(setG);
  $('#gProj').textContent = brl(proj);
  $('#gSub').textContent = `projetado no mês · ${brl(ate)} até hoje`;
  const s = $('#gStatus'), p100 = Math.round(pct * 100);
  s.classList.toggle('w', warn);
  s.innerHTML = pct > 1
    ? `${icon('alert')}<span>Passaria do teto. Ao chegar nele, a IA muda sozinha para o Econômico.</span>`
    : warn ? `${icon('alert')}<span>${p100}% do teto. A diretoria recebe aviso aos 80%.</span>`
      : `${icon('check')}<span>Dentro do teto · ${p100}% projetado</span>`;
  if (!$('#pop').hidden) renderPop();
}
async function animTeto(target) {
  const P = PAINEL, dir = target > st.teto ? 1 : -1;
  while (st.teto !== target) { st.teto += dir * P.tetoPasso; updateGasto(); await wait(170); if (st.ff) { st.teto = target; updateGasto(); break; } }
}

/* ================= configurações (⚙) ================= */
function renderPop() {
  const { M, ate } = custo();
  const tok = ate / 240;
  $('#pop').innerHTML = `<h4>Modelo de IA</h4>
    <div class="mods">${['claude', 'chatgpt', 'gemini'].map(p => `<button type="button" data-p="${p}" class="${st.prov === p ? 'on' : ''}" aria-label="${p}"><img src="assets/${p}.svg" alt=""></button>`).join('')}</div>
    <div class="tier">Nível <b>${M.nome}</b> para todos · trocável sem refazer a base</div>
    <h4>Gasto do mês</h4>
    <div class="spend"><div class="sl"><span>${dec(tok)} mi tokens · <b>${brl(ate)}</b></span><span>teto ${brl(st.teto)}</span></div><div class="bar"><i style="width:${Math.min(ate / st.teto * 100, 100)}%"></i></div></div>
    <h4>Segurança</h4>
    <div class="row"><span class="ri">${icon('eye')}</span><div><b>Somente leitura</b><span>Nunca altera os sistemas</span></div></div>
    <div class="row"><span class="ri">${icon('shield')}</span><div><b>Retenção zero</b><span>Fornecedores não guardam nem treinam</span></div></div>
    <div class="row"><span class="ri">${icon('lock')}</span><div><b>Tudo em nome da Conata</b><span>Nuvem, contas e registros</span></div></div>
    <div class="pf"><span>Dados fictícios</span><span>${HOJE.iso}</span></div>`;
  $$('#pop .mods button').forEach(b => b.onclick = () => { st.prov = b.dataset.p; renderPop(); });
}
function openPop() { renderPop(); $('#pop').hidden = false; $('#scrim').hidden = false; $('#gear').classList.add('on'); }
function closePop() { $('#pop').hidden = true; $('#scrim').hidden = true; $('#gear').classList.remove('on'); }
function togglePop() { $('#pop').hidden ? openPop() : closePop(); }

let toastT;
function toast(msg) {
  let t = $('#toast'); if (!t) { t = el('<div id="toast" class="toast"></div>'); document.body.append(t); }
  t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200);
}

/* ================= modo roteiro (→ ← Esc) ================= */
const STEPS = [
  async () => { resetThread('eng'); show('chat', 'eng'); setArea('eng'); },
  async () => { resetThread('eng'); setArea('eng'); show('chat', 'eng'); await ask('eng', 'e1', null, 'e-of'); },
  async () => { resetThread('cc'); show('chat', 'cc'); await ask('cc', 'c1'); },
  async () => { st.skills = SKILLS.map(s => ({ ...s })); renderSkills(); show('skills'); await createSkill(NOVA_SKILL_EX, true); },
  async () => { show('brain'); BR.lockC = 'C052'; focusContract('C052'); },
  async () => { BR.lockC = null; clearFocus(true); st.model = 'equ'; st.teto = PAINEL.tetoInicial; show('painel'); await wait(500); await animTeto(3000); },
  async () => { show('painel'); setModel('max'); },
  async () => { show('painel'); setModel('eco'); },
];
async function stepTo(i) {
  i = Math.max(0, Math.min(STEPS.length - 1, i));
  await settle();
  st.step = i;
  await STEPS[i]();
}
addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!$('#pop').hidden) return closePop(); st.step = -1; settle(); return; }
  const tag = document.activeElement && document.activeElement.tagName;
  if (tag === 'INPUT' && document.activeElement.type === 'text') return;
  if (['ArrowRight', 'PageDown'].includes(e.key)) { e.preventDefault(); stepTo(st.step + 1); }
  if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); if (st.step > 0) stepTo(st.step - 1); }
});

/* ================= início ================= */
function init() {
  if (SELFTEST) document.documentElement.classList.add('noanim');
  hydrate();
  $('#threads').innerHTML = Object.keys(AREAS).map(a => `<div data-a="${a}"></div>`).join('');
  $('#areas').innerHTML = '<div>' + Object.entries(AREAS).map(([k, a]) => `<button type="button" data-a="${k}">${icon(a.icon)}${a.nome}</button>`).join('') + '</div>';
  $('#areaTabs').innerHTML = `<img class="alogo" src="assets/csym.png" alt="">` + Object.entries(AREAS).map(([k, a]) => `<button type="button" data-a="${k}">${icon(a.icon)}${a.nome}</button>`).join('');
  $$('#areas button, #areaTabs button').forEach(b => b.onclick = () => show('chat', b.dataset.a));
  $$('#nav .it').forEach(b => b.onclick = () => {
    const v = b.dataset.v;
    if (v === 'chat') {
      if (st.view === 'chat') { $('#areas').classList.toggle('closed'); b.classList.toggle('collapsed'); return; }
      $('#areas').classList.remove('closed'); b.classList.remove('collapsed');
    }
    show(v);
  });
  $$('#tabbar button[data-v]').forEach(b => b.onclick = () => show(b.dataset.v));
  $('#gear').onclick = togglePop; $('.tgear').onclick = togglePop; $('#scrim').onclick = closePop;
  $('#composer').onsubmit = e => { e.preventDefault(); const v = $('#q').value; $('#q').value = ''; freeAsk(v); };
  $('#newSk').onsubmit = e => { e.preventDefault(); createSkill($('#skIn').value); };
  renderSkills(); renderAlerts();
  setArea('eng');
  addEventListener('hashchange', route);
  addEventListener('resize', () => { if (st.view === 'brain' && BR.mode !== (narrow() ? 'm' : 'd')) { brainStop(); brainStart(); } });
  if (SHOT) shot(+location.hash.split('/')[1]); else if (SELFTEST) selftest(); else route();
}

/* ================= captura (#shot/N): estado final do passo N do roteiro ================= */
async function shot(n) {
  for (let i = 0; i <= n; i++) await stepTo(i);
  if (st.view === 'brain') { for (let i = 0; i < 3; i++) brainPulse(); }
  if (n === 99) { show('chat', 'eng'); openPop(); }
  document.body.dataset.shot = 'ok';
}

/* ================= autoteste (#selftest) ================= */
async function selftest() {
  const fails = [], ok = (c, m) => { if (!c) fails.push(m); };
  addEventListener('error', e => fails.push('erro: ' + e.message));
  const bad = s => /undefined|NaN|\[object/.test(s);
  try {
    show('xyz'); ok(st.view === 'chat' && st.area === 'eng', 'rota inválida não caiu no chat eng');
    resetThread('eng');
    const p1 = ask('eng', 'e1'); const r2 = await ask('eng', 'e1'); await p1;
    ok(r2 === false && $$('#threads [data-a="eng"] .msg.ai').length === 1, 'clique duplo duplicou resposta');
    for (const [k, A] of Object.entries(AREAS)) for (const id of new Set([...A.perguntas, ...A.hoje.map(h => h.ans)])) await ask(k, id);
    ok(!bad($('#threads').textContent), 'resposta com undefined/NaN');
    show('chat', 'eng'); await freeAsk('qual a margem do resultado do mês?');
    ok(/Custo e controle/.test(thread('eng').lastElementChild.textContent), 'pergunta de outra área não foi recusada');
    await freeAsk('blablabla xyzw'); ok(/experimente/.test(thread('eng').lastElementChild.textContent), 'fallback ausente');
    show('skills'); const n0 = st.skills.length; await createSkill(); ok(st.skills.length === n0 + 1 && $$('#skList .sk').length === n0 + 1, 'nova skill não entrou');
    show('brain'); ok($$('#brainSvg .hub').length === 6, 'brain sem 6 fontes'); focusContract('C052'); ok($$('#brainSvg .x.on').length > 0, 'foco de contrato sem ligações'); clearFocus(true);
    show('painel'); st.teto = PAINEL.tetoMin; setModel('max');
    ok(!bad($('#v-painel').textContent), 'painel com NaN'); ok($('#gStatus').classList.contains('w'), 'teto mínimo sem alerta');
    setModel('equ'); st.teto = PAINEL.tetoInicial; updateGasto();
    openPop(); ok(!bad($('#pop').textContent), 'popover com NaN'); closePop();
    for (let i = 0; i < 12; i++) await stepTo(st.step + 1);
    ok(st.step === STEPS.length - 1, 'roteiro não chegou ao fim');
    for (let i = 0; i < 3; i++) await stepTo(st.step - 1);
    for (const v of VIEWS) {
      show(v); await new Promise(r => requestAnimationFrame(r));
      ok(document.documentElement.scrollWidth <= innerWidth + 1, 'estouro horizontal em ' + v);
      $$('.cscroll,.page', $('#v-' + v)).forEach(s => ok(s.scrollWidth <= s.clientWidth + 1, 'estouro interno em ' + v));
    }
  } catch (e) { fails.push('exceção: ' + e.message); }
  document.body.dataset.selftest = fails.length ? 'FAIL: ' + fails.join(' | ') : 'PASS';
}

init();
