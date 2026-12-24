'use strict';
// Pantallas con los retratos grandes (assets/fx/retratos): título, selección y VS al estilo de los arcades de los 90.
// Si no hay retrato generado, se usa la cara del sprite.

const Screens = {
  // retrato de un personaje con alto h, anclado por abajo en (x, y); flip = mirando a la izquierda
  portrait(ctx, ch, x, y, h, flip, opts = {}) {
    const art = FxArt.portraits[ch.id];
    ctx.save();
    if (opts.alpha !== undefined) ctx.globalAlpha *= opts.alpha;
    if (art) {
      const w = art.width * h / art.height;
      ctx.translate(x, y); if (flip) ctx.scale(-1, 1);
      if (opts.silhouette) ctx.filter = 'brightness(0)';
      else if (opts.alt) ctx.filter = 'hue-rotate(160deg) saturate(1.2)';
      ctx.drawImage(art, -w / 2, -h, w, h);
    } else drawPortrait(ctx, ch.look, x, y - h / 2, h, flip ? -1 : 1, 0, 'win');
    ctx.restore();
  },
  speedLines(ctx, x0, y0, x1, y1, t, dir, col = 'rgba(255,255,255,0.25)') {
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
    ctx.fillStyle = col;
    for (let i = 0; i < 30; i++) {
      const yy = y0 + ((i * 47) % (y1 - y0)), len = 40 + (i * 61) % 160, sp = 9 + (i % 5) * 3;
      const xx = ((i * 97 + t * sp) % (x1 - x0 + len)) - len;
      ctx.fillRect(dir > 0 ? x0 + xx : x1 - xx - len, yy, len, 1 + (i % 3));
    }
    ctx.restore();
  },
  lightning(ctx, x, y0, y1, t, col) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const [lw, c, a] of [[9, col, 0.5], [3, '#ffffff', 1]]) {
      ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(x, y0);
      for (let yy = y0; yy < y1; yy += 18) ctx.lineTo(x + Math.sin(yy * 0.21 + Math.floor(t / 3) * 1.7) * 14, yy + 18);
      ctx.stroke();
    }
    ctx.restore();
  },

  // ── TÍTULO ──
  title(g, ctx) {
    const t = g.st;
    Stage.draw(ctx, t);
    ctx.fillStyle = 'rgba(10,5,25,0.55)'; ctx.fillRect(0, 0, W, H);
    // rayos de fondo
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI / 8 + t * 0.004;
      ctx.fillStyle = i % 2 ? 'rgba(232,66,58,0.10)' : 'rgba(244,194,13,0.08)';
      ctx.beginPath(); ctx.moveTo(W / 2, 90); ctx.lineTo(W / 2 + Math.cos(a) * 800, 90 + Math.sin(a) * 800); ctx.lineTo(W / 2 + Math.cos(a + 0.2) * 800, 90 + Math.sin(a + 0.2) * 800); ctx.fill();
    }
    ctx.restore();
    // los tres retratos entrando en paneles inclinados
    const order = [1, 0, 3, 2]; // JC, Luis, Darío, Sebas
    const n = order.length, step = W / n, hw = step * 0.55;
    order.forEach((ci, k) => {
      const ch = CHARS[ci], k0 = Math.min(1, Math.max(0, (t - k * 10) / 30)), e = 1 - Math.pow(1 - k0, 3);
      const mid = k > 0 && k < n - 1, cx = step / 2 + k * step, off = (1 - e) * (mid ? 0 : k === 0 ? -260 : 260), drop = mid ? (1 - e) * 200 : 0;
      ctx.save();
      ctx.beginPath(); ctx.moveTo(cx - hw + off + 30, 150 + drop); ctx.lineTo(cx + hw + off + 30, 150 + drop); ctx.lineTo(cx + hw + off - 30, H); ctx.lineTo(cx - hw + off - 30, H); ctx.closePath();
      const gr = ctx.createLinearGradient(0, 150, 0, H); gr.addColorStop(0, ch.color); gr.addColorStop(1, '#0c0718');
      ctx.globalAlpha = 0.85; ctx.fillStyle = gr; ctx.fill(); ctx.globalAlpha = 1; ctx.clip();
      this.speedLines(ctx, cx - 160 + off, 150, cx + 160 + off, H, t, k >= n / 2 ? -1 : 1);
      this.portrait(ctx, ch, cx + off, H + drop, 215, k >= n / 2, {});
      ctx.restore();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.globalAlpha = e;
      ctx.beginPath(); ctx.moveTo(cx - hw + off + 30, 150 + drop); ctx.lineTo(cx + hw + off + 30, 150 + drop); ctx.stroke(); ctx.globalAlpha = 1;
      if (e >= 1) txt(ctx, ch.name.split(' ')[0], cx, H - 16, 9, '#fff');
    });
    // logo
    const bob = Math.sin(t * 0.05) * 3, s = 1 + Math.max(0, (40 - t) / 20);
    ctx.save(); ctx.translate(W / 2, 62 + bob); ctx.scale(s, s);
    comicText(ctx, 'SELECCIÓN', 0, -16, 34, '#f4c20d');
    comicText(ctx, 'ARCADE', 0, 26, 40, '#e8423a');
    ctx.restore();
    if (t > 40) {
      txt(ctx, 'COMBATE EN MÁLAGA · EDICIÓN ESPECIAL', W / 2, 118, 8, '#ffffff');
      if (Math.floor(t / 30) % 2 === 0) txt(ctx, 'PULSA ENTER / J / TOCA', W / 2, 136, 9, '#9bf0ff');
    }
    if (t < 6) { ctx.fillStyle = `rgba(255,255,255,${1 - t / 6})`; ctx.fillRect(0, 0, W, H); }
    txt(ctx, 'Fan game original · sin marcas oficiales', W / 2, 352, 6, '#bbb', 'center', false);
  },

  // ── fondo de la selección: retratos grandes de quien está eligiendo ──
  selectBackdrop(g, ctx) {
    const solo = g.mode !== 'versus';
    g.sel.forEach((s, side) => {
      if (solo && side !== g.selStep && !s.done) return;
      if ((g.mode === 'arcade' || g.mode === 'calle' || g.mode === 'historia') && side === 1) return;
      const ch = CHARS[s.idx], left = side === 0;
      if (s.last !== s.idx) { s.last = s.idx; s.chg = g.frame; }
      const k = Math.min(1, (g.frame - (s.chg || 0)) / 10), e = 1 - Math.pow(1 - k, 3);
      const x = left ? 120 - (1 - e) * 140 : W - 120 + (1 - e) * 140;
      ctx.save();
      ctx.beginPath(); ctx.moveTo(left ? 0 : W, 56); ctx.lineTo(left ? 240 : W - 240, 56); ctx.lineTo(left ? 200 : W - 200, 300); ctx.lineTo(left ? 0 : W, 300); ctx.closePath();
      const gr = ctx.createLinearGradient(0, 56, 0, 300); gr.addColorStop(0, ch.color); gr.addColorStop(1, 'rgba(12,7,24,0)');
      ctx.globalAlpha = 0.55; ctx.fillStyle = gr; ctx.fill(); ctx.globalAlpha = 1; ctx.clip();
      this.speedLines(ctx, left ? 0 : W - 240, 56, left ? 240 : W, 300, g.frame, left ? 1 : -1);
      this.portrait(ctx, ch, x, 300, 230, !left, { alpha: 0.9, alt: side === 1 && g.sel[0].idx === s.idx });
      ctx.restore();
    });
  },

  // ── VS ──
  vs(g, ctx) {
    const st = g.st, f1 = g.f1, f2 = g.f2;
    const k = Math.min(1, st / 14), e = 1 - Math.pow(1 - k, 3);
    ctx.fillStyle = '#0c0718'; ctx.fillRect(0, 0, W, H);
    // mitades inclinadas del color de cada uno
    const split = (side) => {
      ctx.beginPath();
      if (side === 0) { ctx.moveTo(0, 0); ctx.lineTo(W * 0.56 * e, 0); ctx.lineTo(W * 0.44 * e, H); ctx.lineTo(0, H); }
      else { ctx.moveTo(W, 0); ctx.lineTo(W - W * 0.44 * e, 0); ctx.lineTo(W - W * 0.56 * e, H); ctx.lineTo(W, H); }
      ctx.closePath();
    };
    [[f1, 0], [f2, 1]].forEach(([f, side]) => {
      ctx.save(); split(side);
      const gr = ctx.createLinearGradient(side ? W : 0, 0, W / 2, H);
      gr.addColorStop(0, f.ch.color); gr.addColorStop(1, '#0c0718');
      ctx.fillStyle = gr; ctx.fill(); ctx.clip();
      this.speedLines(ctx, side ? W / 2 : 0, 0, side ? W : W / 2, H, g.frame, side ? -1 : 1);
      const x = side ? W - 150 + (1 - e) * 300 : 150 - (1 - e) * 300;
      this.portrait(ctx, f.ch, x, H, 330, side === 1, { alt: f.look.isAlt });
      ctx.restore();
    });
    // rayo en el centro
    if (st > 12) this.lightning(ctx, W / 2, 0, H, g.frame, '#f4c20d');
    // VS que entra con golpe
    const s = st < 16 ? 0 : 1 + Math.max(0, (26 - st) / 6);
    if (s) { ctx.save(); ctx.translate(W / 2, H / 2 - 10); ctx.scale(s, s); ctx.rotate(-0.08); comicText(ctx, 'VS', 0, 0, 58, '#f4c20d'); ctx.restore(); }
    if (st === 18) { g.flashT = 8; g.shake(6); }
    // nombres y títulos
    const nk = Math.min(1, Math.max(0, (st - 10) / 10));
    ctx.save(); ctx.globalAlpha = nk;
    comicText(ctx, f1.ch.name, 30 + (1 - nk) * -60, 300, 20, '#fff', 'left');
    txt(ctx, f1.ch.title, 32, 324, 8, f1.ch.color, 'left');
    comicText(ctx, f2.ch.name, W - 30 + (1 - nk) * 60, 300, 20, '#fff', 'right');
    txt(ctx, f2.ch.title, W - 32, 324, 8, f2.ch.color, 'right');
    ctx.restore();
    if (st > 34) {
      [[g.vsQuote[0], 24, 'left', 44], [g.vsQuote[1], W - 24, 'right', 238]].forEach(([q, x, al, y]) => {
        const lines = wrap(ctx, '"' + q + '"', 230, 7);
        ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(al === 'left' ? 14 : W - 254, y - 10, 240, lines.length * 12 + 10);
        lines.forEach((l, j) => txt(ctx, l, x, y + j * 12, 7, '#fff', al, false));
      });
    }
    if (g.mode === 'arcade') txt(ctx, `COMBATE ${g.ladder.stage + 1}/${g.ladder.opps.length}`, W / 2, 20, 9, '#9bf0ff');
    if (g.mode === 'historia') txt(ctx, `CAPÍTULO ${g.ladder.stage + 1}/${g.ladder.opps.length}`, W / 2, 20, 9, '#9bf0ff');
  },
};
