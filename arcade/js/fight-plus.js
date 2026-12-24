'use strict';
// Modo lucha: interacciones entre personajes y técnicas de juego de lucha "serio".
// - Agarre (adelante/atrás + P de cerca), con escape pulsando P a tiempo.
// - Parada perfecta: tocar atrás justo antes del golpe anula el daño y deja al rival aturdido.
// - Contraataque de guardia: SP durante el bloqueo, con media barra.
// - Carga de energía: mantener P+K llena la barra de super (vulnerable mientras carga).
// - Rebote en la pared, choque de proyectiles e intercambio de golpes.
// - Diálogos de rivalidad antes del primer asalto.

// Frases de rivalidad por pareja (orden alfabético de ids: jc, luis, sebas); [lo que dice el 1.º, respuesta del 2.º]
const RIVALRY = {
  'dario-jc': [['Tito Juan Carlos, en ajedrez eso se llama dejar la defensa colgada.', '¡Niño! Que yo te regalé tu primer cómic.'],
               ['Un sevillista contra un cadista. Esto acaba en goleada.', 'Ojú, el chiquillo viene crecido.']],
  'dario-luis': [['Tito, he calculado tu jugada. Y no te va a gustar.', 'Darío, cuidado: tu tío controla la hipoteca de tu flequillo.'],
                 ['Te voy a poner un suspenso en defensa.', '¡Respeta a tus mayores! Y a su comité de riesgos.']],
  'dario-sebas': [['Sebas, eso de los VHS lo estudié en Historia.', '¿En Historia? ¡Si fue antes de ayer!'],
                  ['Mientras rebobinas, yo ya he leído el libro.', 'El libro nunca supera a la peli de los 80, chaval.']],
  'jc-luis': [['Luis, hoy no te salva ni el comité de riesgos.', 'Juan Carlos, te hago una tasación: tu calva vale menos que tu defensa.'],
              ['¿Otra vez con traje? Vas a sudar la hipoteca.', 'Tranquilo, te ofrezco una carencia de dos asaltos.']],
  'jc-sebas': [['Sebas, esta peli ya la he visto y pierdes tú.', 'Spoiler: el calvo cae en el segundo acto.'],
               ['Te voy a dar más golpes que el Cádiz en Primera.', 'Tranquilo, que te rebobino hasta el descenso.']],
  'luis-sebas': [['Sebas, tus cintas VHS no tienen valor de mercado.', 'Pues tu IA no distingue a Rocky de Rambo.'],
                 ['Te propongo un plan de pensiones: jubílate ya.', 'Y yo un solo de guitarra en tu cuenta corriente.']],
  'mirror': [['¿Un clon? Esto no estaba en el plan de negocio.', 'Solo puede quedar uno. Y el bueno soy yo.']],
};
function rivalLines(c1, c2) {
  if (c1.id === c2.id) return pickR(RIVALRY.mirror);
  const k = [c1.id, c2.id].sort().join('-'), l = pickR(RIVALRY[k]);
  return c1.id < c2.id ? l : [l[1], l[0]];
}

const FightPlus = {
  backKey: f => (f.facing > 0 ? 'left' : 'right'),

  // ── antes de actualizar a los luchadores ──
  pre(g, f1, f2) {
    for (const [f, o] of [[f1, f2], [f2, f1]]) {
      const c = f.ctrl;
      if (f.parryT > 0) f.parryT--;
      if (f.parryCD > 0) f.parryCD--;
      if (f.state !== 'land') f.threw = false;
      if (g.phase !== 'fight') continue;
      // parada perfecta: ventana de 7 fotogramas al tocar atrás (con espera para no abusar)
      if (c.pressed[this.backKey(f)] && !(f.parryCD > 0) && (GROUND_FREE.includes(f.state) || f.state === 'blockstun')) { f.parryT = 7; f.parryCD = 26; }
      // contraataque de guardia
      if (f.state === 'blockstun' && f.meter >= 50 && c.buffered('s', 4)) {
        c.consume('s'); f.meter -= 50; f.state = 'idle'; f.move = null; f.invuln = 14;
        f.startMove('dp'); g.callout(f, '¡CONTRAATAQUE!'); g.flashT = 4; Audio8.play('superStart');
        continue;
      }
      // agarre
      if (GROUND_FREE.includes(f.state) && !f.airborne && c.buffered('p', 3) && (c.fwd(f.facing) || c.back(f.facing)) && this.canGrab(f, o)) {
        c.consume('p'); this.startThrow(g, f, o, c.back(f.facing)); continue;
      }
      // carga de energía (P+K mantenidos)
      const both = c.held.p && c.held.k;
      if (both && (f.state === 'idle' || f.state === 'charge') && f.meter < 200) {
        f.chargeT = (f.chargeT || 0) + 1;
        if (f.chargeT > 12) {
          if (f.state !== 'charge') { f.state = 'charge'; f.vx = 0; Audio8.play('superStart'); }
          f.meter = Math.min(200, f.meter + 0.9);
          if (g.frame % 6 === 0) g.fx.icons(f.x + (RNG() - 0.5) * 40, GROUND - 20, 'star', 1);
        }
      } else {
        f.chargeT = 0;
        if (f.state === 'charge') { f.state = 'idle'; f.t = 0; }
      }
    }
    this.updThrows(g, f1, f2);
  },

  canGrab(f, o) {
    return Math.abs(o.x - f.x) < 58 * f.s && !o.airborne && o.invuln <= 0 && o.hp > 0
      && ['idle', 'walk', 'crouch', 'charge'].includes(o.state) && !(o.grabCD > 0);
  },
  startThrow(g, f, o, back) {
    Object.assign(f, { state: 'grab', grabT: 0, kneeT: 0, vx: 0, held: o, throwBack: back, move: null });
    Object.assign(o, { state: 'grabbed', move: null, vx: 0, t: 0 });
    Audio8.play('block'); g.fx.word((f.x + o.x) / 2, GROUND - 130 * f.s, '¡AGARRE!', '#f4c20d', 10);
  },
  updThrows(g, f1, f2) {
    for (const [f, o] of [[f1, f2], [f2, f1]]) {
      if (o.grabCD > 0) o.grabCD--;
      if (f.state !== 'grab' || f.held !== o) continue;
      f.grabT++;
      o.x = f.x + f.facing * 44 * f.s; o.facing = -f.facing;
      // escape: P en los primeros 10 fotogramas (la IA difícil a veces lo consigue)
      const ai = g.ai[o.idx], tech = o.ctrl.pressed.p || (ai && ai.level === 'hard' && f.grabT === 6 && RNG() < 0.35);
      if (f.grabT < 10 && tech) {
        f.state = 'blockstun'; f.stun = 14; f.pushV = -f.facing * 4; f.held = null;
        o.state = 'blockstun'; o.stun = 14; o.pushV = f.facing * 4; o.grabCD = 40;
        g.fx.word((f.x + o.x) / 2, GROUND - 130 * f.s, '¡ESCAPE!', '#5effa0', 10); Audio8.play('block');
        continue;
      }
      if (f.grabT === 4) { f.kneeT = 12; Audio8.play('hitLight'); g.fx.spark(o.x, GROUND - 70 * o.s, '#fff', 6); g.hitstop = 3; }
      if (f.grabT >= 16) {
        const dir = f.throwBack ? -f.facing : f.facing;
        if (f.throwBack) { o.x = f.x - f.facing * 30 * f.s; f.facing = -f.facing; }
        f.state = 'land'; f.landT = 20; f.t = 0; f.threw = true; f.held = null; o.grabCD = 60;
        g.applyHit(f, o, { id: 'throw', kind: 'normal', dmg: 110, hitstun: 30, guard: 'mid', push: 2, knockdown: true, launch: { vx: 4.2, vy: 7.5 } }, { x: o.x, y: 70 * o.s, dir });
        o.bounce = true; // rebota contra el suelo al caer
        g.shake(6); g.callout(f, f.throwBack ? '¡AL OTRO LADO!' : '¡FUERA!');
      }
    }
  },

  // ── parada perfecta (antes de calcular el golpe) ──
  parry(g, a, d, m, info) {
    if (!(d.parryT > 0) || d.airborne || m.kind === 'ultra' || m.id === 'throw') return false;
    if (!(GROUND_FREE.includes(d.state) || d.state === 'blockstun')) return false;
    const sx = info.x, sy = GROUND - info.y;
    d.parryT = 0; d.parryCD = 8; d.state = 'idle'; d.move = null; d.invuln = 6; d.meter = Math.min(200, d.meter + 18);
    d.flash = 6; d.facing = Math.sign(a.x - d.x) || d.facing;
    if (!info.proj && a.state === 'attack') { a.state = 'hitstun'; a.stun = 18; a.move = null; a.pushV = (Math.sign(a.x - d.x) || 1) * 2; }
    g.hitstop = 14; g.flashT = Math.max(g.flashT, 3);
    g.fx.add({ type: 'ring', x: sx, y: sy, life: 18, col: '#9bf0ff', r: 16 });
    if (FxArt.has('impacto', 'guard')) g.fx.add({ type: 'art', id: 'impacto', an: 'guard', x: sx, y: sy, k: 0.6, life: 15, rot: 0 });
    g.fx.word(sx, sy - 40, '¡PARADA!', '#9bf0ff', 13);
    Audio8.play('counter'); d.stats.parries = (d.stats.parries || 0) + 1;
    return true;
  },

  // ── después de las físicas: rebotes ──
  post(g, f1, f2) {
    for (const f of [f1, f2]) {
      // rebote en la pared: alarga el combo una vez por caída
      if (f.state === 'launched' && f.atWall && Math.abs(f.vx) > 2.2 && !f.wallBounced) {
        f.wallBounced = true; f.vx = -f.vx * 0.55; f.vy = Math.max(f.vy, 4.5);
        g.shake(5); g.hitstop = Math.max(g.hitstop, 4); Audio8.play('land');
        g.fx.dust(f.x, GROUND - f.y - 40); g.fx.word(f.x, GROUND - f.y - 80, '¡REBOTE!', '#ff9b3b', 10);
      }
      if (f.state === 'knockdown' && f.bounce) { // rebote contra el suelo tras un lanzamiento
        f.bounce = false; f.state = 'launched'; f.vy = 3.6; f.y = 0.5; f.vx = f.vx || f.pushV * 0.6;
        g.fx.dust(f.x, GROUND); g.shake(4);
      }
      if (!['launched', 'hitstun'].includes(f.state)) f.wallBounced = false;
    }
  },

  // ── choque de dos golpes a la vez ──
  trade(g, hits) {
    if (hits.length !== 2) return;
    const [h1, h2] = hits, x = (h1[3].x + h2[3].x) / 2, y = GROUND - (h1[3].y + h2[3].y) / 2;
    g.fx.word(x, y - 50, '¡INTERCAMBIO!', '#f4c20d', 12); FxPro.burst(g.fx, x, y, false, '#ffffff'); g.shake(6);
  },
  clash(g, a, b) {
    const x = (a.x + b.x) / 2, y = GROUND - (a.y + b.y) / 2 - (a.kind === 'ground' ? 60 : 0);
    FxPro.burst(g.fx, x, y, a.isSuper || b.isSuper, '#ffffff'); g.shake(a.isSuper || b.isSuper ? 9 : 5);
    g.fx.word(x, y - 40, '¡CHOQUE!', '#fff', 12); g.flashT = Math.max(g.flashT, 3); Audio8.play('hitHeavy');
  },

  // ── dibujo ──
  drawBehind(ctx, g, f) {
    if (f.state === 'charge') {
      FxPro.aura(ctx, f.x, GROUND - f.y, 115 * f.s, f.ch.color, g.frame, 0.9);
      if (Math.floor(g.frame / 8) % 2) txt(ctx, 'CARGANDO', f.x, GROUND - 140 * f.s, 7, '#fff');
    }
  },
  // bocadillos de rivalidad antes del primer asalto
  drawIntro(ctx, g) {
    if (g.phase !== 'ready' || g.round !== 1 || !g.rival || g.pt > 96) return;
    const lines = g.rival;
    [[g.f1, lines[0], 4, 46], [g.f2, lines[1], 50, 96]].forEach(([f, line, t0, t1]) => {
      if (g.pt < t0 || g.pt > t1) return;
      const k = Math.min(1, (g.pt - t0) / 5);
      const ls = wrap(ctx, line, 190, 7), w = 200, h = ls.length * 11 + 12;
      const x = Math.max(8, Math.min(W - w - 8, f.x - w / 2)), y = GROUND - 150 * f.s - h;
      ctx.save(); ctx.globalAlpha = k;
      ctx.fillStyle = '#fff'; ctx.strokeStyle = OUT; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, 8) : ctx.rect(x, y, w, h); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(f.x - 6, y + h - 1); ctx.lineTo(f.x + 6, y + h - 1); ctx.lineTo(f.x, y + h + 10); ctx.closePath(); ctx.fill();
      ls.forEach((l, j) => txt(ctx, l, x + w / 2, y + 12 + j * 11, 7, '#170f22', 'center', false));
      ctx.restore();
    });
  },
};
