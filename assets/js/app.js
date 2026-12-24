/* ============================================================
   IN DER NATUR — сборка выпуска
   ============================================================ */
(function () {
'use strict';

const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
};

/* ---------- тост ---------- */
const toastEl = $('#toast');
let tT;
function toast(m) {
  toastEl.textContent = m;
  toastEl.classList.add('on');
  clearTimeout(tT);
  tT = setTimeout(() => toastEl.classList.remove('on'), 3400);
}

/* ---------- озвучка ---------- */
const Speech = (function () {
  const synth = window.speechSynthesis;
  let voice = null, warned = false;
  function pick() {
    if (!synth) return;
    const vs = synth.getVoices();
    if (!vs.length) return;
    voice = vs.find(v => /de[-_]DE/i.test(v.lang) && /google|anna|petra|markus|helena|yannick/i.test(v.name))
         || vs.find(v => /de[-_]DE/i.test(v.lang))
         || vs.find(v => /^de/i.test(v.lang)) || null;
  }
  if (synth) { pick(); synth.addEventListener('voiceschanged', pick); }
  return {
    say(text, onStart, onEnd) {
      if (!synth) { if (!warned) { warned = true; toast('Этот браузер не умеет синтез речи. Попробуйте Chrome или Safari.'); } onEnd && onEnd(); return; }
      synth.cancel();
      if (!voice) pick();
      const u = new SpeechSynthesisUtterance(String(text).replace(/<[^>]+>/g, ''));
      u.lang = 'de-DE'; u.rate = 0.9;
      if (voice) u.voice = voice;
      else if (!warned) { warned = true; toast('Немецкий голос в системе не найден — произношение приблизительное.'); }
      u.onstart = () => onStart && onStart();
      u.onend = u.onerror = () => onEnd && onEnd();
      synth.speak(u);
    },
    stop() { synth && synth.cancel(); }
  };
})();

document.addEventListener('click', e => {
  const t = e.target.closest('[data-say]');
  if (!t) return;
  const v = t.getAttribute('data-say');
  if (v) Speech.say(v);
});

/* ---------- появление ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .1, rootMargin: '0px 0px -6% 0px' });
const rev = n => io.observe(n);

/* ---------- прогресс + меню ---------- */
const pf = $('#progressFill');
let tick = false;
addEventListener('scroll', () => {
  if (tick) return; tick = true;
  requestAnimationFrame(() => {
    const h = document.documentElement.scrollHeight - innerHeight;
    pf.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%';
    tick = false;
  });
}, { passive: true });

const burger = $('#burger'), drawer = $('#drawer');
burger.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') === 'true';
  burger.setAttribute('aria-expanded', String(!open));
  drawer.classList.toggle('open', !open);
  document.body.style.overflow = !open ? 'hidden' : '';
});
$$('#drawer a').forEach(a => a.addEventListener('click', () => {
  burger.setAttribute('aria-expanded', 'false');
  drawer.classList.remove('open');
  document.body.style.overflow = '';
}));

/* ---------- обложка ---------- */
Scenes.mount($('#coverCanvas'), 'hero', 4211);

/* ============================================================
   01 — СРЕДЫ
   ============================================================ */
(function habitats() {
  const host = $('#habitats');
  HABITATS.forEach((h, i) => {
    const sec = el('article', 'hab rev');

    const fig = el('figure', 'hab__fig grainy');
    fig.style.margin = '0';
    const cv = el('canvas', 'hab__canvas');
    cv.setAttribute('aria-label', 'Панорама: ' + h.ru);
    fig.appendChild(cv);
    fig.appendChild(el('div', 'cover__grain'));
    fig.appendChild(el('span', 'hab__num', String(i + 1).padStart(2, '0')));
    sec.appendChild(fig);

    const body = el('div', 'hab__body');
    body.appendChild(el('div', 'hab__top',
      '<span class="hab__art">' + h.art + '</span>' +
      '<h3 class="hab__de">' + h.de + '</h3>' +
      '<p class="hab__ru">' + h.ru + '</p>'));
    body.appendChild(el('p', 'hab__cap', h.cap));

    const model = el('div', 'hab__model',
      '<button type="button" data-say="' + h.wohin + '"><i>Wohin? — Akkusativ</i><b>' + h.wohin + '</b></button>' +
      '<button type="button" data-say="' + h.wo + '"><i>Wo? — Dativ</i><b>' + h.wo + '</b></button>');
    body.appendChild(model);

    const words = el('div', 'hab__words');
    h.words.forEach(w => {
      const b = el('button', 'hab__w');
      b.type = 'button';
      b.appendChild(Ico.el(w.ic, 'ico--sm'));
      b.appendChild(el('span', null, w.de));
      b.appendChild(el('small', null, w.art + ' · ' + w.ru));
      b.addEventListener('click', () => Speech.say(w.art + ' ' + w.de));
      words.appendChild(b);
    });
    body.appendChild(words);

    sec.appendChild(body);
    host.appendChild(sec);
    Scenes.mount(cv, h.scene, 100 + i * 733);
    rev(sec);
  });
})();

/* ============================================================
   02 — ОПРЕДЕЛИТЕЛЬ
   ============================================================ */
(function guide() {
  const tabs = $('#tabs'), host = $('#guide'), note = $('#tabnote');
  let cur = GUIDE[0].key;

  GUIDE.forEach(g => {
    const b = el('button', 'tab' + (g.key === cur ? ' on' : ''), g.tab);
    b.type = 'button';
    b.dataset.k = g.key;
    b.addEventListener('click', () => { cur = g.key; draw(); });
    tabs.appendChild(b);
  });

  function draw() {
    $$('.tab', tabs).forEach(t => t.classList.toggle('on', t.dataset.k === cur));
    const g = GUIDE.find(x => x.key === cur);
    note.innerHTML = g.note;
    host.innerHTML = '';
    g.items.forEach((it, i) => {
      const c = el('button', 'card');
      c.type = 'button';
      c.style.setProperty('--g', it.art ? 'var(--' + it.art + ')' : '#8A857B');
      c.style.transitionDelay = (i % 8) * .04 + 's';
      c.appendChild(Ico.el(it.ic));
      c.insertAdjacentHTML('beforeend',
        (it.art ? '<span class="card__art">' + it.art + '</span>' : '<span class="card__art">Verb</span>') +
        '<p class="card__de">' + it.de + '</p>' +
        '<p class="card__ru">' + it.ru + '</p>' +
        (it.pl && it.pl !== '—' ? '<p class="card__pl">' + it.pl + '</p>' : '') +
        '<p class="card__ex"><b>' + it.ex + '</b>' + it.exru + '</p>');
      c.addEventListener('click', () => {
        $$('.card.open', host).forEach(o => { if (o !== c) o.classList.remove('open'); });
        c.classList.toggle('open');
        Speech.say((it.art ? it.art + ' ' : '') + it.de);
      });
      host.appendChild(c);
      rev(c);
    });
  }
  draw();
})();

/* ============================================================
   03 — ГРАММАТИКА
   ============================================================ */
(function grammatik() {
  const host = $('#gram');
  GRAMMATIK.forEach(g => {
    const b = el('section', 'gblock rev');
    b.appendChild(el('p', 'gblock__no', g.no));
    b.appendChild(el('h3', 'gblock__t', g.title));
    b.appendChild(el('p', 'gblock__l', g.lead));

    if (g.table) {
      const t = el('table', 'gtab');
      t.innerHTML = '<thead><tr><th>' + g.table.head[0] + '</th><th>' + g.table.head[1] + '</th></tr></thead>';
      const tb = el('tbody');
      g.table.rows.forEach(r => {
        const tr = el('tr', null,
          '<td>' + r[0] + '</td><td>' + r[1] + '<span class="gtr"> — ' + r[3] + '</span></td>');
        tr.addEventListener('click', () => Speech.say(r[0] + ' ' + r[1]));
        tb.appendChild(tr);
      });
      t.appendChild(tb);
      b.appendChild(t);
    }

    if (g.chain) {
      const c = el('div', 'chain');
      g.chain.forEach(x => {
        const row = el('div', 'chainrow',
          '<em>' + x.a + '</em><span class="plus">+</span><em>' + x.b + '</em>' +
          '<span class="eq">=</span><strong>' + x.r + '</strong><small>' + x.ru + '</small>');
        row.addEventListener('click', () => Speech.say(x.r));
        c.appendChild(row);
      });
      b.appendChild(c);
    }

    b.appendChild(el('p', 'gwarn', g.warn));
    host.appendChild(b);
    rev(b);
  });

  const f = $('#fallen');
  FALLEN.forEach(x => {
    const d = el('div', 'fall rev',
      '<p class="fall__w">' + x.w + '</p>' +
      '<p class="fall__r" data-say="' + x.r.replace(/<[^>]+>/g, '') + '">' + x.r + '</p>' +
      '<p class="fall__y">' + x.y + '</p>');
    f.appendChild(d);
    rev(d);
  });
})();

/* ============================================================
   04 — ЦИФРЫ
   ============================================================ */
(function zahlen() {
  $('#zahlenLead').textContent = ZAHLEN.lead;
  const host = $('#figures');
  ZAHLEN.items.forEach(z => {
    const d = el('div', 'fig',
      '<p class="fig__v"><b>' + z.v + '</b><span>' + z.unit + '</span></p>' +
      '<p class="fig__de" data-say="' + z.de.replace(/&shy;|<[^>]+>/g, '') + '">' + z.de + '</p>' +
      '<p class="fig__t">' + z.t + '</p>' +
      '<p class="fig__ru">' + z.ru + '</p>' +
      '<div class="fig__bar"><b></b></div>');
    host.appendChild(d);
    new IntersectionObserver((es, obs) => es.forEach(e => {
      if (!e.isIntersecting) return;
      $('.fig__bar b', d).style.width = z.bar + '%';
      obs.disconnect();
    }), { threshold: .4 }).observe(d);
  });
  $('#zahlenSay').addEventListener('click', () => Speech.say(ZAHLEN.say));
})();

/* ============================================================
   05 — ЗАМЕТКА И ДИАЛОГ
   ============================================================ */
function player(host, lines, render, getDe) {
  const nodes = [];
  lines.forEach((l, i) => {
    const d = el('div', 'nline', render(l));
    d.addEventListener('click', () => { stop(); one(i, false); });
    host.appendChild(d);
    nodes.push(d);
  });
  let chain = false;
  function one(i, cont) {
    if (i >= lines.length) { chain = false; return; }
    nodes[i].classList.add('on');
    Speech.say(getDe(lines[i]), null, () => {
      nodes[i].classList.remove('on');
      if (cont && chain) setTimeout(() => one(i + 1, true), 300);
    });
  }
  function stop() { chain = false; Speech.stop(); nodes.forEach(n => n.classList.remove('on')); }
  return { play() { stop(); chain = true; one(0, true); }, stop };
}

(function feld() {
  $('#notizSub').textContent = NOTIZ.sub;
  const n = player($('#notizLines'), NOTIZ.lines,
    l => '<p class="nline__de">' + l.de + '</p><p class="nline__ru">' + l.ru + '</p>', l => l.de);
  $('#playNotiz').addEventListener('click', n.play);
  $('#stopNotiz').addEventListener('click', n.stop);

  const d = player($('#dlgLines'), DIALOG,
    l => '<span class="dlg__who' + (l.who === 'B' ? ' b' : '') + '">' + (l.who === 'A' ? 'Anna' : 'Ben') + '</span>' +
         '<p class="nline__de">' + l.de + '</p><p class="nline__ru">' + l.ru + '</p>', l => l.de);
  $('#playDlg').addEventListener('click', d.play);
  $('#stopDlg').addEventListener('click', d.stop);
})();

/* ============================================================
   06 — ПРОВЕРКА
   ============================================================ */
(function quiz() {
  const TOTAL = 10;
  const ALL = [], NOUNS = [], PLURALS = [];
  GUIDE.forEach(g => g.items.forEach(it => {
    ALL.push(it);
    if (it.art) {
      NOUNS.push(it);
      if (it.pl && it.pl !== '—') PLURALS.push(it);
    }
  }));

  const CASES = [
    { q:'Wir gehen ___ Wald.',    right:'in den',  opts:['in den','im','in der','an den'],   why:'Есть движение внутрь → Akkusativ.' },
    { q:'Wir sind ___ Wald.',     right:'im',      opts:['im','in den','in die','an den'],   why:'После sein движения нет → Dativ (in + dem = im).' },
    { q:'Wir fahren ___ See.',    right:'an den',  opts:['an den','am','an dem','auf den'],  why:'Едем к озеру → Akkusativ.' },
    { q:'Wir sitzen ___ See.',    right:'am',      opts:['am','an den','auf den','in den'],  why:'Сидим на месте → Dativ (an + dem = am).' },
    { q:'Sie läuft ___ Wiese.',   right:'auf die', opts:['auf die','auf der','in der','am'], why:'Выбегает на луг → Akkusativ.' },
    { q:'Sie liegt ___ Wiese.',   right:'auf der', opts:['auf der','auf die','in die','an die'], why:'Лежит на лугу → Dativ.' },
    { q:'Wir klettern ___ Berg.', right:'auf den', opts:['auf den','auf dem','im','am'],     why:'Лезем наверх → Akkusativ.' },
    { q:'Wir stehen ___ Berg.',   right:'auf dem', opts:['auf dem','auf den','in den','an den'], why:'Стоим на вершине → Dativ.' }
  ];

  const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
  const LABEL = { icon:'По иллюстрации', ru:'Перевод', art:'Артикль', pl:'Множественное', kasus:'Падеж' };

  function build() {
    const nouns = shuffle(NOUNS.slice());
    const plur = shuffle(PLURALS.slice());
    const cs = shuffle(CASES.slice());
    const any = shuffle(ALL.slice());
    const out = [];
    for (let i = 0; i < TOTAL; i++) {
      const k = i % 5;
      if (k === 0) {
        const w = nouns[i % nouns.length];
        const wrong = shuffle(ALL.filter(x => x.de !== w.de && x.ic !== w.ic)).slice(0, 3);
        out.push({ type:'icon', ico:w.ic, q:'Что изображено?', right:w.de,
          opts:shuffle([w].concat(wrong)).map(x => ({ l:x.de, s:x.art })),
          say:(w.art ? w.art + ' ' : '') + w.de, why:'' });
      } else if (k === 1) {
        const w = any[i % any.length];
        const wrong = shuffle(ALL.filter(x => x.ru !== w.ru)).slice(0, 3);
        out.push({ type:'ru', ico:null, q:'Что значит <em>' + (w.art ? w.art + ' ' : '') + w.de + '</em>?',
          right:w.ru, opts:shuffle([w].concat(wrong)).map(x => ({ l:x.ru })),
          say:(w.art ? w.art + ' ' : '') + w.de, why:'' });
      } else if (k === 2) {
        const w = nouns[(i * 3 + 1) % nouns.length];
        out.push({ type:'art', ico:w.ic, q:'Какой артикль? <em>___ ' + w.de + '</em>', right:w.art,
          opts:shuffle(['der','die','das']).map(l => ({ l })), say:w.art + ' ' + w.de, why:'' });
      } else if (k === 3) {
        const w = plur[(i * 2) % plur.length];
        const wrong = shuffle(PLURALS.filter(x => x.pl !== w.pl)).slice(0, 3);
        out.push({ type:'pl', ico:w.ic, q:'Множественное число от <em>' + w.art + ' ' + w.de + '</em>?',
          right:w.pl, opts:shuffle([w].concat(wrong)).map(x => ({ l:x.pl })), say:w.pl, why:'' });
      } else {
        const c = cs[i % cs.length];
        out.push({ type:'kasus', ico:null, q:c.q.replace('___', '<em>___</em>'), right:c.right,
          opts:shuffle(c.opts).map(l => ({ l })), say:c.q.replace('___', c.right), why:c.why });
      }
    }
    return out;
  }

  let qs = [], i = 0, score = 0;
  const S = $('#quizStart'), P = $('#quizPlay'), E = $('#quizEnd');

  function render() {
    const q = qs[i];
    $('#quizNo').textContent = (i + 1) + ' / ' + TOTAL;
    $('#quizType').textContent = LABEL[q.type] || '';
    $('#quizBar').style.width = (i / TOTAL * 100) + '%';
    $('#quizQ').innerHTML = q.q;
    $('#quizFb').textContent = '';
    const ic = $('#quizIco');
    if (q.ico) { ic.innerHTML = Ico.svg(q.ico); ic.hidden = false; } else { ic.hidden = true; ic.innerHTML = ''; }
    const box = $('#quizOpts');
    box.innerHTML = '';
    q.opts.forEach(o => {
      const b = el('button', 'opt', '<span>' + o.l + '</span>' + (o.s ? '<small>' + o.s + '</small>' : ''));
      b.type = 'button';
      b.addEventListener('click', () => answer(b, o.l, q));
      box.appendChild(b);
    });
  }

  function answer(btn, val, q) {
    const opts = $$('.opt', $('#quizOpts'));
    opts.forEach(b => b.disabled = true);
    const ok = val === q.right;
    btn.classList.add(ok ? 'ok' : 'no');
    if (ok) { score++; $('#quizFb').textContent = q.why || 'Richtig.'; }
    else {
      opts.forEach(b => { if ($('span', b).textContent === q.right) b.classList.add('ok'); });
      $('#quizFb').innerHTML = 'Правильно: <b>' + q.right + '</b>' + (q.why ? ' — ' + q.why : '');
    }
    Speech.say(q.say);
    setTimeout(() => { i++; if (i >= TOTAL) finish(); else render(); }, ok ? (q.why ? 2200 : 1300) : 3200);
  }

  function finish() {
    $('#quizBar').style.width = '100%';
    P.hidden = true; E.hidden = false;
    $('#quizScore').textContent = score + '/' + TOTAL;
    $('#quizVerdict').textContent = (VERDICTS.filter(v => score >= v.min).pop() || VERDICTS[0]).t;
  }

  function start() {
    qs = build(); i = 0; score = 0;
    S.hidden = true; E.hidden = true; P.hidden = false;
    render();
  }
  $('#quizGo').addEventListener('click', start);
  $('#quizAgain').addEventListener('click', start);
})();

$$('.rev').forEach(rev);
addEventListener('beforeunload', () => Speech.stop());

})();
