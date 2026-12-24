'use strict';
// Modo historia: tres capítulos con escenas de diálogo entre retratos y un combate final contra
// tu propia «sombra» (versión oscura y más dura de tu personaje). Textos originales.

const STORY = {
  luis: {
    intro: [['luis', 'Viernes, 19:00. Cierre de trimestre... y alguien ha hackeado la Comic Con de Málaga.'],
            ['luis', 'Han robado el trofeo de la «Selección Arcade». Sin trofeo no hay torneo. Y sin torneo, no hay objetivos.'],
            ['luis', 'Mis principales sospechosos: los de siempre... y mi sobrino Darío, que últimamente calcula demasiado.']],
    vs: {
      dario: [['dario', 'Tito, ¿no me irás a acusar a mí? Yo estaba en el torneo de ajedrez.'], ['luis', 'Coartada perfecta. Demasiado perfecta para un chaval de matrícula.'], ['dario', 'Vale. Pero si gano, me subes la paga.']],
      jc: [['luis', 'Juan Carlos. Tu coartada tiene menos solidez que el Cádiz en defensa.'], ['jc', '¿Yo? ¡Si estaba firmando cómics! Bueno... vendiendo. Bueno... mirando.'], ['luis', 'Lo hablamos en el comité. Con los puños.']],
      sebas: [['sebas', 'Luis, esto huele a guion de los 80: el banquero es el villano.'], ['luis', 'En mi película el villano rebobina cintas ajenas sin devolverlas.'], ['sebas', 'Esa multa la recurrí. ¡Y la gané!']],
    },
    shadow: [['luis', '¿Quién eres tú? Llevas mi traje... y mi corbata.'], ['luis*', 'Soy el Luis de los lunes por la mañana. Sin café. Sin piedad.'], ['luis', 'Llevo años queriendo despedirte.']],
    end: 'Luis vence a su sombra y recupera el trofeo, que estaba escondido en su propio maletín. Lo presenta en la próxima reunión como «activo recuperado». Juan Carlos y Sebas le invitan a un espeto. Objetivo cumplido.',
  },
  jc: {
    intro: [['jc', 'La Comic Con sin trofeo es como el Carranza sin cánticos.'], ['jc', 'Alguien se lo ha llevado... y pienso encontrarlo aunque tenga que leerme todos los cómics de la feria.'], ['jc', 'Empezaré por mis amigos. Por si acaso.']],
    vs: {
      dario: [['jc', 'Darío, tú que eres listo... ¿no habrás escondido el trofeo para estudiarlo?'], ['dario', 'Tito, los trofeos se ganan, no se estudian.'], ['jc', 'Eso suena a algo que diría un culpable con buenas notas.']],
      luis: [['jc', 'Luis, ¿no habrás embargado el trofeo por impago?'], ['luis', 'Te recuerdo que el trofeo no tiene cuenta corriente. Todavía.'], ['jc', 'Eso es exactamente lo que diría un culpable.']],
      sebas: [['sebas', 'Juan Carlos, ese trofeo quedaría genial en mi estantería, entre Terminator y Robocop.'], ['jc', '¡Lo sabía! Confiesa o te hago un plano secuencia en la cara.'], ['sebas', '¡Era una broma! ...Casi.']],
    },
    shadow: [['jc', 'Anda, un calvo más guapo que yo. Eso no puede ser.'], ['jc*', 'Soy tu sombra: el Juan Carlos que vio al Cádiz bajar a Segunda.'], ['jc', 'Pues a ese lo vamos a mandar a Tercera.']],
    end: 'Juan Carlos vence a su sombra y encuentra el trofeo dentro de un cómic gigante de la feria. Lo levanta como si fuera la Copa del Rey. El público corea su nombre. El Cádiz, ese día, también gana.',
  },
  sebas: {
    intro: [['sebas', 'Esto parece el principio de una película de culto de 1987.'], ['sebas', 'Sala de recreativos, neones, un trofeo robado... y yo con un walkman sin pilas.'], ['sebas', 'Toca investigar. Primero, a mis amigos. Siempre son los amigos.']],
    vs: {
      dario: [['sebas', 'Darío, ¿sabes lo que es un VHS?'], ['dario', 'Sí, lo vi en un museo. Al lado de tus pelis.'], ['sebas', 'Esa no te la paso. ¡A rebobinar a golpes!']],
      luis: [['luis', 'Sebas, tienes cara de saber algo. Y de deberle dinero al videoclub.'], ['sebas', 'Yo solo sé que en los 80 los banqueros siempre eran los malos.'], ['luis', 'Pues hoy el malo va a ser tu ojo morado.']],
      jc: [['jc', 'Sebas, si me dices dónde está el trofeo, te dejo un cómic firmado.'], ['sebas', '¿Firmado por ti? Eso baja su valor de mercado.'], ['jc', 'Ahora sí que te ganas un ¡POW!']],
    },
    shadow: [['sebas', 'Un momento. ¿Esto es un doble? ¿Un clon? ¿Un remake?'], ['sebas*', 'Soy el remake. Con más presupuesto y peores críticas.'], ['sebas', 'Los remakes nunca superan al original. Lo dice la ley del videoclub.']],
    end: 'Sebas vence a su remake y descubre el trofeo en una caja de VHS sin rebobinar. Lo devuelve a la Comic Con... con un recargo por retraso. Esa noche organiza un maratón de pelis de los 80 para los tres.',
  },
  dario: {
    intro: [['dario', 'Sábado por la mañana. Torneo de ajedrez ganado, deberes hechos y libro terminado.'],
            ['dario', 'Y de repente: han robado el trofeo de la «Selección Arcade» en la Comic Con.'],
            ['dario', 'Los sospechosos: mi tío y sus amigos. Toca jugar esta partida con cabeza.']],
    vs: {
      luis: [['dario', 'Tito Luis, las pistas apuntan a tu maletín.'], ['luis', 'En mi maletín solo hay contratos. Y un táper.'], ['dario', 'Eso lo decidirá la partida. Blancas mueven.']],
      jc: [['jc', 'Darío, ¿qué hace un sevillista en mi feria de cómics?'], ['dario', 'Investigar, tito. Y de paso, ganar.'], ['jc', '¡Este niño me recuerda al Cádiz! Mucha fe... y luego ya veremos.']],
      sebas: [['sebas', 'Chaval, esto es como Regreso al... bueno, una peli de viajes en el tiempo.'], ['dario', 'Sebas, yo vengo del futuro: tú pierdes.'], ['sebas', '¡Me ha robado la frase! ¡Esto es un remake!']],
    },
    shadow: [['dario', '¿Otro yo? ¿Con el flequillo aún más perfecto?'], ['dario*', 'Soy el Darío que no estudió para el examen.'], ['dario', 'Pues entonces ya sé cómo acaba esto: suspendes.']],
    end: 'Darío vence a su sombra y descubre el trofeo dentro de una caja de ajedrez gigante en Gibralfaro. Se lo lleva a casa, lo pone junto a la bufanda del Sevilla y sigue leyendo. Su tío le sube la paga.',
  },
};

const Story = {
  begin(g, me) {
    const others = CHARS.map((c, i) => i).filter(i => i !== me);
    g.ladder = { me, opps: [...others, me], stage: 0, continues: 0, story: true };
    this.scene(g, STORY[CHARS[me].id].intro, () => this.fight(g));
  },
  fight(g) {
    const L = g.ladder, me = CHARS[L.me].id, opp = L.opps[L.stage], final = L.stage === L.opps.length - 1;
    const lines = final ? STORY[me].shadow : STORY[me].vs[CHARS[opp].id];
    this.scene(g, lines, () => {
      g.beginMatch(L.me, opp);
      if (final) { // la sombra: más vida, IA difícil y aspecto oscuro
        const s = g.f2; s.shadow = true; s.maxHp = s.hp = Math.round(s.maxHp * 1.25); s.meter = 100;
        g.ai[1] = new AI(s, 'hard', RNG); Audio8.music('boss'); g.vsQuote[1] = 'Soy lo peor de ti. Y hoy vengo con ganas.';
        g.rival = [lines[0][1], lines[1][1]];
      }
    });
  },
  // escena: lista de [quién, texto]; quién terminado en * = la sombra
  scene(g, lines, then) { g.story = { lines, i: 0, then, t: 0 }; Audio8.music('menu'); g.go('story'); },
  upd(g) {
    const s = g.story, i = g.menuInput();
    s.t++;
    if ((i.ok || i.p1.k) && s.t > 12) {
      const full = s.t >= this.len(s.lines[s.i][1]);
      if (!full) s.t = 999; // primero muestra la frase entera
      else if (++s.i >= s.lines.length) { const then = s.then; g.story = null; then(); }
      else { s.t = 0; Audio8.play('select'); }
    }
    if (i.esc) { Audio8.music('menu'); g.go('menu'); }
  },
  len: t => t.length * 1.2 + 10,
  draw(g, ctx) {
    const s = g.story, [who, text] = s.lines[s.i], shadow = who.endsWith('*'), cid = who.replace('*', '');
    const ch = CHARS.find(c => c.id === cid), me = CHARS[g.ladder.me];
    const left = cid === me.id && !shadow;
    g.drawDimStage(ctx, 0.75);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const gr = ctx.createRadialGradient(left ? 150 : W - 150, 200, 0, left ? 150 : W - 150, 200, 260);
    gr.addColorStop(0, shadow ? 'rgba(140,40,200,0.45)' : hexA(ch.color, 0.4)); gr.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore();
    // los dos interlocutores; el que habla, delante e iluminado
    const pair = [...new Set(s.lines.map(l => l[0]))];
    pair.forEach(w => {
      const sh = w.endsWith('*'), c = CHARS.find(x => x.id === w.replace('*', '')), isL = c.id === me.id && !sh;
      const talking = w === who;
      ctx.save();
      if (sh) ctx.filter = 'brightness(0.5) saturate(1.6) hue-rotate(240deg)';
      Screens.portrait(ctx, c, isL ? 150 : W - 150, H - 70, talking ? 290 : 260, !isL, { alpha: talking ? 1 : 0.45 });
      ctx.restore();
    });
    // cuadro de texto
    const shown = text.slice(0, Math.max(0, Math.floor(s.t / 1.2)));
    ctx.fillStyle = 'rgba(12,7,24,0.92)'; ctx.fillRect(20, H - 92, W - 40, 80);
    ctx.strokeStyle = shadow ? '#b37bff' : ch.color; ctx.lineWidth = 3; ctx.strokeRect(20, H - 92, W - 40, 80);
    txt(ctx, shadow ? 'SOMBRA DE ' + ch.name : ch.name, 36, H - 80, 9, shadow ? '#b37bff' : ch.color, 'left');
    wrap(ctx, shown, W - 80, 8).forEach((l, j) => txt(ctx, l, 36, H - 60 + j * 14, 8, '#fff', 'left', false));
    if (s.t >= this.len(text) && Math.floor(g.frame / 20) % 2) txt(ctx, '▶', W - 36, H - 24, 8, '#f4c20d');
    if (g.ladder) txt(ctx, `MODO HISTORIA · CAPÍTULO ${g.ladder.stage + 1}/${g.ladder.opps.length}`, W / 2, 16, 7, '#9bf0ff');
    txt(ctx, 'ENTER/J: SEGUIR · ESC: SALIR', W - 24, 16, 6, '#bbb', 'right', false);
  },
};
