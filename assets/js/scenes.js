/* ============================================================
   IN DER NATUR — генеративные пейзажные развороты.
   Слои гребней с фрактальным шумом + воздушная перспектива.
   Ничего не грузится извне: каждая «фотография» считается в canvas.
   ============================================================ */
(function (root) {
'use strict';

/* ---------- детерминированный шум ---------- */
function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
function noise1(seed) {
  const r = rng(seed), tbl = new Float32Array(512);
  for (let i = 0; i < 512; i++) tbl[i] = r();
  return x => {
    const i = Math.floor(x), f = x - i;
    const a = tbl[i & 511], b = tbl[(i + 1) & 511];
    const t = f * f * (3 - 2 * f);
    return a + (b - a) * t;
  };
}
function fbm(seed, oct) {
  const ns = [];
  for (let i = 0; i < oct; i++) ns.push(noise1(seed + i * 977));
  return x => {
    let v = 0, amp = 1, fr = 1, norm = 0;
    for (let i = 0; i < oct; i++) { v += ns[i](x * fr) * amp; norm += amp; amp *= .5; fr *= 2.1; }
    return v / norm;
  };
}
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const rgb = c => 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')';

/* ---------- палитры ---------- */
const PAL = {
  hero: {
    sky: [[250, 214, 160], [216, 172, 150], [140, 150, 168], [70, 92, 118]],
    sun: [255, 236, 190], sunX: .72, sunY: .40, sunR: .34,
    layers: [[104, 122, 140], [76, 94, 112], [52, 68, 86], [32, 44, 60], [18, 26, 38]],
    ground: [14, 20, 28], kind: 'ridges'
  },
  wald: {
    sky: [[226, 232, 214], [196, 210, 186], [150, 172, 142], [96, 122, 92]],
    sun: [255, 250, 220], sunX: .3, sunY: .18, sunR: .30,
    layers: [[150, 172, 142], [112, 140, 108], [80, 108, 78], [52, 78, 54], [30, 52, 36]],
    ground: [22, 40, 28], kind: 'forest'
  },
  berge: {
    sky: [[214, 230, 240], [178, 202, 220], [136, 166, 190], [86, 116, 146]],
    sun: [255, 252, 246], sunX: .22, sunY: .22, sunR: .26,
    layers: [[168, 190, 208], [136, 160, 180], [102, 126, 148], [70, 90, 112], [44, 58, 76]],
    ground: [34, 44, 58], kind: 'peaks'
  },
  see: {
    sky: [[252, 206, 148], [240, 168, 128], [180, 138, 138], [96, 102, 128]],
    sun: [255, 232, 176], sunX: .5, sunY: .42, sunR: .30,
    layers: [[132, 128, 140], [98, 100, 116], [66, 74, 92], [42, 50, 66]],
    ground: [30, 40, 56], kind: 'lake'
  },
  wiese: {
    sky: [[212, 232, 244], [186, 214, 234], [206, 224, 214], [186, 206, 160]],
    sun: [255, 250, 224], sunX: .78, sunY: .2, sunR: .28,
    layers: [[172, 196, 156], [146, 176, 124], [118, 152, 96], [92, 128, 72]],
    ground: [74, 108, 58], kind: 'meadow'
  },
  fluss: {
    sky: [[224, 226, 210], [196, 206, 194], [156, 176, 158], [110, 136, 112]],
    sun: [255, 250, 226], sunX: .58, sunY: .16, sunR: .26,
    layers: [[142, 164, 138], [108, 134, 106], [78, 104, 78], [50, 74, 54]],
    ground: [34, 54, 40], kind: 'river'
  },
  kueste: {
    sky: [[206, 226, 236], [176, 204, 220], [146, 182, 200], [108, 152, 176]],
    sun: [255, 248, 226], sunX: .18, sunY: .24, sunR: .28,
    layers: [[152, 178, 194], [118, 148, 168], [86, 118, 140]],
    ground: [196, 178, 142], kind: 'coast'
  }
};

/* ---------- рисование ---------- */
function paint(cv, kind, seedBase) {
  const p = PAL[kind] || PAL.hero;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const rect = cv.getBoundingClientRect();
  const W = Math.max(320, Math.round(rect.width * dpr));
  const H = Math.max(200, Math.round(rect.height * dpr));
  if (!rect.width || !rect.height) return;
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  const seed = seedBase || (kind.length * 7919 + 13);
  const R = rng(seed);

  /* небо */
  const g = ctx.createLinearGradient(0, 0, 0, H);
  const st = p.sky;
  st.forEach((c, i) => g.addColorStop(i / (st.length - 1), rgb(c)));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  /* солнце и гало */
  const sx = W * p.sunX, sy = H * p.sunY, sr = Math.min(W, H) * p.sunR;
  const halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr);
  halo.addColorStop(0, 'rgba(' + p.sun.join(',') + ',.95)');
  halo.addColorStop(.28, 'rgba(' + p.sun.join(',') + ',.45)');
  halo.addColorStop(1, 'rgba(' + p.sun.join(',') + ',0)');
  ctx.fillStyle = halo; ctx.fillRect(0, 0, W, H);
  ctx.beginPath();
  ctx.arc(sx, sy, Math.min(W, H) * .045, 0, 7);
  ctx.fillStyle = 'rgba(' + p.sun.join(',') + ',.9)';
  ctx.fill();

  /* тонкие облачные полосы */
  ctx.save();
  for (let i = 0; i < 7; i++) {
    const y = H * (.06 + i * .055) + R() * 8;
    const w = W * (.45 + R() * .6), x = R() * W - w * .4;
    const a = .035 + R() * .06;
    const cg = ctx.createLinearGradient(x, 0, x + w, 0);
    cg.addColorStop(0, 'rgba(255,255,255,0)');
    cg.addColorStop(.5, 'rgba(255,255,255,' + a + ')');
    cg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y, w / 2, H * (.008 + R() * .012), 0, 0, 7);
    ctx.fill();
  }
  ctx.restore();

  const horizon = H * (p.kind === 'lake' || p.kind === 'coast' ? .58 : .68);
  const n = p.layers.length;

  /* дальние гребни: низкочастотный fbm + «хребтовый» шум для острых вершин */
  const sharp = p.kind === 'peaks' ? 1.25 : (p.kind === 'ridges' ? .75 : .25);
  p.layers.forEach((col, i) => {
    const t = i / Math.max(1, n - 1);
    const base = horizon - (n - i) * H * .048 + H * .06;
    const amp = H * (.145 - t * .07) * (p.kind === 'peaks' ? 1.5 : p.kind === 'meadow' ? .3 : 1);
    const f = fbm(seed + i * 131, 4);
    const freq = 2.1 + i * 1.25;
    const shade = mix(p.sky[Math.min(2, i)], col, .5 + t * .5);
    const yAt = u => {
      const soft = base - (f(u * freq + i * 7.3) - .5) * amp * 1.6;
      const rg = 1 - Math.abs(f(u * freq * .75 + 11.5 + i) * 2 - 1);
      return soft - Math.pow(rg, 1.7) * amp * sharp;
    };

    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 2) ctx.lineTo(x, yAt(x / W));
    ctx.lineTo(W, H); ctx.closePath();
    ctx.fillStyle = rgb(shade);
    ctx.fill();

    /* снег остаётся только там, где вершина выше линии снега */
    if (p.kind === 'peaks' && i < 3) {
      ctx.save();
      ctx.clip();
      ctx.fillStyle = 'rgba(255,255,255,' + (.62 - i * .16) + ')';
      ctx.fillRect(0, 0, W, base - amp * .55);
      ctx.restore();
    }
  });

  /* вода */
  if (p.kind === 'lake' || p.kind === 'coast' || p.kind === 'river') {
    const wy = p.kind === 'river' ? H * .74 : horizon + H * .02;
    const wg = ctx.createLinearGradient(0, wy, 0, H);
    const top = mix(p.sky[1], p.layers[p.layers.length - 1], .35);
    const bot = p.kind === 'coast' ? [70, 110, 132] : mix(p.layers[p.layers.length - 1], [10, 16, 24], .5);
    wg.addColorStop(0, rgb(top)); wg.addColorStop(1, rgb(bot));
    ctx.fillStyle = wg; ctx.fillRect(0, wy, W, H - wy);

    /* блики */
    for (let i = 0; i < 90; i++) {
      const y = wy + Math.pow(R(), 1.6) * (H - wy);
      const w = (R() * .18 + .02) * W * (1 - (y - wy) / (H - wy) * .6);
      const x = p.kind === 'lake' ? sx - w / 2 + (R() - .5) * W * .35 : R() * W;
      ctx.fillStyle = 'rgba(255,255,255,' + (.05 + R() * .16) + ')';
      ctx.fillRect(x, y, w, Math.max(1, dpr));
    }
    if (p.kind === 'coast') {
      for (let i = 0; i < 6; i++) {
        const y = H * (.72 + i * .05);
        ctx.strokeStyle = 'rgba(255,255,255,.5)';
        ctx.lineWidth = dpr * 1.4;
        ctx.beginPath();
        for (let x = 0; x <= W; x += 6) ctx.lineTo(x, y + Math.sin(x * .02 + i) * H * .012);
        ctx.stroke();
      }
      /* песок */
      ctx.fillStyle = rgb(p.ground);
      ctx.beginPath(); ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 6) ctx.lineTo(x, H * .93 + Math.sin(x * .012) * H * .02);
      ctx.lineTo(W, H); ctx.fill();
    }
  }

  /* передний план */
  const fgY = p.kind === 'coast' ? H : H * .84;
  if (p.kind !== 'coast') {
    ctx.fillStyle = rgb(p.ground);
    const f = fbm(seed + 909, 3);
    ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 3) ctx.lineTo(x, fgY - (f(x / W * 2.4) - .5) * H * .07);
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  }

  /* силуэты деревьев */
  if (p.kind === 'forest' || p.kind === 'river' || p.kind === 'lake' || p.kind === 'ridges') {
    const count = p.kind === 'forest' ? 26 : 12;
    ctx.fillStyle = 'rgba(' + p.ground.join(',') + ',.95)';
    for (let i = 0; i < count; i++) {
      const x = (i / count) * W + (R() - .5) * W / count;
      const h = H * (.10 + R() * .16) * (p.kind === 'forest' ? 1.3 : .8);
      const w = h * .32;
      const base = (p.kind === 'lake' ? horizon + H * .01 : fgY + H * .02);
      ctx.beginPath();
      ctx.moveTo(x, base - h);
      ctx.lineTo(x - w, base);
      ctx.lineTo(x + w, base);
      ctx.closePath(); ctx.fill();
      ctx.fillRect(x - w * .09, base - 2, w * .18, h * .12);
    }
  }
  if (p.kind === 'meadow') {
    ctx.strokeStyle = 'rgba(' + p.ground.join(',') + ',.9)';
    for (let i = 0; i < 260; i++) {
      const x = R() * W, base = H * (.86 + R() * .16), h = H * (.03 + R() * .07);
      ctx.lineWidth = dpr * (.8 + R());
      ctx.beginPath();
      ctx.moveTo(x, base);
      ctx.quadraticCurveTo(x + (R() - .5) * h, base - h * .6, x + (R() - .5) * h * 2, base - h);
      ctx.stroke();
    }
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = ['rgba(255,255,255,.75)', 'rgba(255,214,120,.8)'][i % 2];
      ctx.beginPath();
      ctx.arc(R() * W, H * (.82 + R() * .14), dpr * 2.2, 0, 7);
      ctx.fill();
    }
  }

  /* лёгкая дымка снизу для глубины */
  const mist = ctx.createLinearGradient(0, horizon - H * .08, 0, horizon + H * .12);
  mist.addColorStop(0, 'rgba(255,255,255,0)');
  mist.addColorStop(.5, 'rgba(255,255,255,.22)');
  mist.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = mist; ctx.fillRect(0, horizon - H * .08, W, H * .2);
}

/* ---------- публичный интерфейс ---------- */
const painted = new WeakMap();
function mount(cv, kind, seed) {
  const draw = () => paint(cv, kind, seed);
  const ro = new ResizeObserver(() => {
    const w = cv.getBoundingClientRect().width | 0;
    if (painted.get(cv) === w) return;
    painted.set(cv, w);
    draw();
  });
  ro.observe(cv);
  draw();
  return { redraw: draw };
}

root.Scenes = { mount, paint, kinds: Object.keys(PAL) };

})(window);
