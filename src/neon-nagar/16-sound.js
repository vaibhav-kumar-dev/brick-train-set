  /* ----- The sound of the big world: engines, wind, rain, water, and four radio stations that are played live ----- */
  const SND = { on: 0, nodes: {}, vol: 1, radio: 1, music: 0.5, st: 0, bar: 0, step: 0, t: 0 };
  function sndStart() {
    const ac = sfx.ac;
    if (!ac || SND.on) return;
    SND.on = 1;
    const out = (SND.out = ac.createGain());
    out.gain.value = 0;
    out.connect(sfx.out);
    const loop = (f, q, type = 'bandpass') => {
        const s = ac.createBufferSource(),
          b = ac.createBiquadFilter(),
          g = ac.createGain();
        s.buffer = sfx.noise;
        s.loop = true;
        b.type = type;
        b.frequency.value = f;
        b.Q.value = q;
        g.gain.value = 0;
        s.connect(b);
        b.connect(g);
        g.connect(out);
        s.start(0, random());
        return { b, g };
      },
      osc = (type, f) => {
        const o = ac.createOscillator(),
          g = ac.createGain();
        o.type = type;
        o.frequency.value = f;
        g.gain.value = 0;
        o.connect(g);
        o.start();
        return { o, g };
      };
    const N1 = SND.nodes;
    N1.wind = loop(500, 0.6);
    N1.rain = loop(2600, 0.4);
    N1.sea = loop(420, 0.5, 'lowpass');
    N1.tyre = loop(1500, 3);
    const lp = ac.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 500;
    lp.Q.value = 2;
    const g = ac.createGain();
    g.gain.value = 0;
    lp.connect(g);
    g.connect(out);
    N1.e1 = osc('sawtooth', 50);
    N1.e2 = osc('square', 25);
    N1.e3 = osc('triangle', 100);
    for (const e of [N1.e1, N1.e2, N1.e3]) e.g.connect(lp);
    N1.e1.g.gain.value = 0.5;
    N1.e2.g.gain.value = 0.3;
    N1.e3.g.gain.value = 0.3;
    N1.lp = lp;
    N1.eg = g;
    const m = (SND.m = ac.createGain());
    m.gain.value = 0;
    const f = (SND.f = ac.createBiquadFilter());
    f.type = 'lowpass';
    f.frequency.value = 9000;
    m.connect(f);
    f.connect(sfx.out);
    const d = ac.createDelay(1),
      fb = ac.createGain(),
      dg = ac.createGain();
    d.delayTime.value = 0.33;
    fb.gain.value = 0.34;
    dg.gain.value = 0.3;
    m.connect(dg);
    dg.connect(d);
    d.connect(fb);
    fb.connect(d);
    d.connect(f);
  }
  const go4 = (p, v, t = 0.08) => {
    try {
      p.setTargetAtTime(v, sfx.ac.currentTime, t);
    } catch (e) {
      p.value = v;
    }
  };
  function hush4() {}
  const horn4 = (n, v = 1) => {
    const f = {
      truck: [180, 226],
      bus: [200, 252],
      auto: [620, 740],
      scoot: [780, 780],
      bike: [540, 680],
      tractor: [240, 300],
      police: [700, 900],
      boat: [150, 190],
      van: [320, 400]
    }[n] || [400, 505];
    for (const q of f) sfx.tone(q, q, 0, n == 'truck' ? 0.7 : 0.28, 0.13 * v, 'sawtooth', 0.02);
    if (n == 'truck')
      [0, 3, 7, 3].forEach((k, i) => sfx.tone(360 * 2 ** (k / 12), 360 * 2 ** (k / 12), 0.7 + i * 0.12, 0.12, 0.11 * v, 'sawtooth'));
  };
  /* a small orchestra: chords, bass, arpeggio, lead and drums, bar by bar */
  const STN = [
    {
      n: 'Neon FM',
      l: 'Synthwave',
      bpm: 104,
      c: '#ff2e88',
      ch: [
        [57, 60, 64],
        [53, 57, 60],
        [48, 52, 55],
        [55, 59, 62]
      ],
      bass: 'x.x.x.x.x.x.x.x.',
      kick: 'x...x...x...x...',
      sn: '....x.......x...',
      hat: '..x...x...x...x.',
      arp: [0, 1, 2, 3, 2, 1, 0, 1, 2, 3, 4, 3, 2, 1, 2, 3],
      lead: [
        [76, 0, 6],
        [79, 6, 4],
        [81, 10, 6],
        [79, 16, 8],
        [76, 24, 8],
        [74, 32, 6],
        [72, 38, 4],
        [74, 42, 6],
        [76, 48, 16]
      ]
    },
    {
      n: 'Dhol Radio',
      l: 'Bhangra beats',
      bpm: 96,
      c: '#ffb02a',
      sw: 0.1,
      ch: [
        [50, 57, 62],
        [50, 57, 62],
        [55, 59, 62],
        [57, 61, 64]
      ],
      bass: 'x..x..x.x..x..x.',
      kick: 'x..x..x.x..x..x.',
      sn: '..x..x....x..x..',
      hat: 'x.xxx.xxx.xxx.xx',
      dhol: 1,
      arp: null,
      lead: [
        [74, 0, 2],
        [74, 2, 2],
        [76, 4, 2],
        [78, 6, 4],
        [76, 10, 2],
        [74, 12, 4],
        [71, 16, 2],
        [74, 18, 2],
        [76, 20, 6],
        [78, 28, 4],
        [79, 32, 3],
        [78, 35, 3],
        [76, 38, 4],
        [74, 42, 6],
        [76, 50, 2],
        [73, 52, 4],
        [74, 56, 8]
      ]
    },
    {
      n: 'Cloud 9',
      l: 'Slow and soft',
      bpm: 74,
      c: '#7ad7ff',
      sw: 0.16,
      ch: [
        [53, 57, 60, 64],
        [52, 55, 59, 62],
        [50, 53, 57, 60],
        [48, 52, 55, 59]
      ],
      bass: 'x.....x...x.....',
      kick: 'x.....x...x.....',
      sn: '....x.......x...',
      hat: 'x.x.x.x.x.x.x.x.',
      soft: 1,
      arp: null,
      lead: [
        [76, 4, 4],
        [72, 10, 6],
        [71, 20, 4],
        [74, 26, 6],
        [72, 36, 4],
        [69, 42, 8],
        [67, 52, 10]
      ]
    },
    {
      n: 'Pixel 8',
      l: 'Game music',
      bpm: 140,
      c: '#3dff9e',
      chip: 1,
      ch: [
        [60, 64, 67],
        [57, 60, 64],
        [53, 57, 60],
        [55, 59, 62]
      ],
      bass: 'x.x.x.x.x.x.x.x.',
      kick: 'x...x...x...x...',
      sn: '....x.......x...',
      hat: 'x.x.x.x.x.x.x.x.',
      arp: [0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 3],
      lead: [
        [84, 0, 2],
        [83, 2, 2],
        [84, 4, 2],
        [79, 6, 4],
        [76, 12, 4],
        [81, 16, 2],
        [79, 18, 2],
        [81, 20, 2],
        [76, 22, 4],
        [72, 28, 4],
        [77, 32, 3],
        [79, 35, 3],
        [81, 38, 4],
        [84, 44, 4],
        [83, 48, 4],
        [79, 52, 4],
        [81, 56, 2],
        [83, 58, 6]
      ]
    }
  ];
  const mf = n => 440 * 2 ** ((n - 69) / 12);
  function nt(f, t, d, v, type, cut, a = 0.008) {
    const ac = sfx.ac,
      o = ac.createOscillator(),
      g = ac.createGain();
    o.type = type;
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(v, t + a);
    g.gain.exponentialRampToValueAtTime(0.0004, t + d);
    if (cut) {
      const b = ac.createBiquadFilter();
      b.type = 'lowpass';
      b.frequency.setValueAtTime(cut, t);
      b.frequency.exponentialRampToValueAtTime(max(120, cut * 0.3), t + d);
      b.Q.value = 4;
      o.connect(b);
      b.connect(g);
    } else o.connect(g);
    g.connect(SND.m);
    o.start(t);
    o.stop(t + d + 0.02);
  }
  function drum(t, k, v) {
    const ac = sfx.ac,
      g = ac.createGain();
    g.connect(SND.m);
    if (k == 'k' || k == 'd' || k == 't') {
      const o = ac.createOscillator(),
        f = k == 'k' ? 150 : k == 'd' ? 120 : 320;
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(k == 't' ? 210 : 44, t + (k == 't' ? 0.06 : 0.13));
      g.gain.setValueAtTime(v, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + (k == 't' ? 0.11 : 0.26));
      o.connect(g);
      o.start(t);
      o.stop(t + 0.3);
    } else {
      const s = ac.createBufferSource(),
        b = ac.createBiquadFilter();
      s.buffer = sfx.noise;
      b.type = k == 'h' ? 'highpass' : 'bandpass';
      b.frequency.value = k == 'h' ? 8000 : 1800;
      b.Q.value = 0.7;
      g.gain.setValueAtTime(v, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + (k == 'h' ? 0.045 : 0.16));
      s.connect(b);
      b.connect(g);
      s.start(t, random() * 0.5);
      s.stop(t + 0.2);
    }
  }
  function radioStep() {
    if (!SND.on || !sfx.ok) return;
    const ac = sfx.ac,
      S1 = STN[SND.st],
      play = SND.radio && !G.shotMute;
    go4(SND.m.gain, play ? SND.music * 0.5 * (G.v || G.rail ? 1 : 0.55) * (Q && Q.S[Q.n] && Q.S[Q.n].k == 'talk' ? 0.4 : 1) : 0, 0.3);
    go4(SND.f.frequency, G.under > 0.4 ? 420 : 9000, 0.2);
    if (!play) {
      SND.t = 0;
      return;
    }
    if (!SND.t || SND.t < ac.currentTime - 0.4) {
      SND.t = ac.currentTime + 0.08;
      SND.step = 0;
    }
    const q = 15 / S1.bpm;
    while (SND.t < ac.currentTime + 0.22) {
      const i = SND.step,
        s = i % 16,
        bar = (i >> 4) % 4,
        ch = S1.ch[bar],
        part = (i >> 6) % 4,
        sw = s % 2 ? (S1.sw || 0) * q : 0,
        t = SND.t + sw,
        full = part > 0 || i > 1e4;
      if (S1.kick[s] == 'x' && (full || s % 8 == 0)) {
        drum(t, S1.dhol ? 'd' : 'k', S1.soft ? 0.3 : 0.5);
      }
      if (S1.sn[s] == 'x' && full) drum(t, S1.dhol ? 't' : 's', S1.soft ? 0.12 : 0.26);
      if (S1.hat[s] == 'x') drum(t, 'h', S1.soft ? 0.05 : 0.09);
      if (S1.dhol && s % 4 == 2 && full) drum(t + q * 0.5, 't', 0.16);
      if (S1.bass[s] == 'x') nt(mf(ch[0] - (S1.chip ? 24 : 24)), t, q * 1.8, 0.22, S1.chip ? 'square' : 'sawtooth', S1.soft ? 260 : 520);
      if (S1.arp && part != 1) {
        const a = S1.arp[s];
        nt(mf(ch[a % ch.length] + 12 * (1 + ((a / ch.length) | 0))), t, q * 1.4, 0.055, S1.chip ? 'square' : 'sawtooth', 2600);
      }
      if (s == 0)
        for (const n of ch) {
          nt(mf(n), t, q * 15, S1.soft ? 0.06 : 0.035, S1.chip ? 'triangle' : 'sawtooth', S1.soft ? 900 : 1100, 0.12);
          if (!S1.chip) nt(mf(n) * 1.006, t, q * 15, 0.03, 'sawtooth', 900, 0.16);
        }
      if (part >= 1)
        for (const [n, at4, len] of S1.lead)
          if (at4 == i % 64)
            nt(
              mf(n),
              t,
              q * len * 1.1,
              S1.soft ? 0.06 : 0.075,
              S1.chip ? 'square' : S1.dhol ? 'sawtooth' : S1.soft ? 'sine' : 'square',
              S1.chip ? 0 : S1.dhol ? 3200 : 2400,
              0.02
            );
      SND.step++;
      SND.t += q;
    }
  }
  function nextRadio() {
    if (!SND.radio) {
      SND.radio = 1;
    } else if (SND.st == STN.length - 1) {
      SND.radio = 0;
      SND.st = 0;
      return tell4('Radio off');
    } else SND.st++;
    SND.t = 0;
    const S1 = STN[SND.st];
    radio4(S1);
  }
  function soundStep(dt) {
    if (!sfx.ok) return;
    if (!SND.on) sndStart();
    const N1 = SND.nodes,
      v = G.v,
      p = G.p,
      sp = hypot(p.vx, p.vy, p.vz);
    go4(SND.out.gain, SND.vol * (G.busy ? 0 : 1), 0.2);
    go4(N1.wind.g.gain, clamp((sp - 9) / 60, 0, 1) * 0.5 + (p.y > 90 ? 0.05 : 0), 0.15);
    go4(N1.wind.b.frequency, 300 + sp * 16, 0.2);
    go4(N1.rain.g.gain, sky5.rain * 0.16 * (G.under > 0.4 ? 0.2 : 1), 0.5);
    const sea = clamp(1 - abs(hS(p.x, p.z)) / 9, 0, 1) * (p.y < 30 ? 1 : 0) * (hS(p.x, p.z) < 3 && city5 < 0.3 ? 1 : 0);
    go4(N1.sea.g.gain, sea * (0.05 + 0.035 * sin(G.time * 0.7)), 0.3);
    const S1 = v && CARS[v.n],
      k = S1 && !S1.animal ? S1.s : null;
    if (k != null) {
      const f = abs(v.f),
        top = S1.v,
        gas = abs(IN.y);
      let fr, g, cut;
      if (k > 0) {
        const gear = min(4, ((f / top) * 5) | 0),
          r = ((f / top) * 5 - gear) * 0.6 + 0.4 + gear * 0.06;
        fr = (38 + r * 78) * k;
        g = 0.05 + 0.06 * gas + r * 0.02;
        cut = 300 + r * 900 + gas * 700;
      } else if (k == 0) {
        fr = 120 + f * 7;
        g = 0.035 + gas * 0.03;
        cut = 900 + f * 30;
      } else if (k == -1) {
        fr = 26;
        g = 0.12;
        cut = 420;
      } else {
        fr = 60 + (v.thr || gas) * 60 + f * 0.4;
        g = 0.09;
        cut = 700;
      }
      go4(N1.e1.o.frequency, fr, 0.06);
      go4(N1.e2.o.frequency, fr * 0.5, 0.06);
      go4(N1.e3.o.frequency, k == 0 ? fr * 2.02 : fr * 1.5, 0.06);
      go4(N1.lp.frequency, cut, 0.08);
      go4(N1.eg.gain, g * (k == -1 ? 0.7 + 0.5 * sin(G.time * 34) : 1), k == -1 ? 0.01 : 0.08);
      go4(N1.tyre.g.gain, S1.k == 'car' && v.ground && v.slip > 4 ? min(0.2, v.slip * 0.014) : 0, 0.05);
      go4(N1.tyre.b.frequency, 1100 + v.slip * 40, 0.05);
    } else {
      go4(N1.eg.gain, G.rail && G.rail.k == 'train' ? 0.03 + G.rail.t.v * 0.002 : 0, 0.1);
      if (G.rail && G.rail.k == 'train') {
        go4(N1.e1.o.frequency, 60 + G.rail.t.v * 9, 0.1);
        go4(N1.e3.o.frequency, 120 + G.rail.t.v * 18, 0.1);
        go4(N1.lp.frequency, 900, 0.1);
      }
      go4(N1.tyre.g.gain, 0, 0.05);
    }
    radioStep();
  }
  function sndStop() {
    if (!SND.on) return;
    go4(SND.out.gain, 0, 0.05);
    go4(SND.m.gain, 0, 0.05);
    SND.t = 0;
  }
