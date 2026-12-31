/* ===== Sound: everything is made on the spot, there are no sound files ===== */
const sfx = {
  on: true,
  ac: null,
  vol: 1,
  soft: 1, // vol: how loud the next sounds are, 0 to 1; soft: everything quieter, for a film with music
  start() {
    if (!this.ac)
      try {
        this.ac = new (window.AudioContext || window.webkitAudioContext)();
        this.out = this.ac.createGain();
        this.out.gain.value = 0.5;
        const c = this.ac.createDynamicsCompressor();
        this.out.connect(c);
        c.connect(this.ac.destination);
        this.comp = c;
        const n = this.ac.sampleRate,
          b = this.ac.createBuffer(1, n, n),
          d = b.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = random() * 2 - 1;
        this.noise = b;
      } catch (e) {
        this.ac = null;
      }
    if (this.ac && this.ac.state == 'suspended') this.ac.resume().catch(() => {});
  },
  get ok() {
    return this.on && this.ac && this.ac.state == 'running';
  },
  // a tone that slides from f to g
  tone(f, g, t, d, v = 0.3, type = 'sine', a = 0.01) {
    if (!this.ok) return;
    v = max(v * this.vol * this.soft, 0.0002);
    const n = this.ac.currentTime + t,
      o = this.ac.createOscillator(),
      e = this.ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, n);
    if (g != f) o.frequency.exponentialRampToValueAtTime(max(g, 20), n + d);
    e.gain.setValueAtTime(0.0001, n);
    e.gain.exponentialRampToValueAtTime(v, n + a);
    e.gain.setValueAtTime(v, n + max(a, d * 0.6));
    e.gain.exponentialRampToValueAtTime(0.0001, n + d);
    o.connect(e);
    e.connect(this.out);
    o.start(n);
    o.stop(n + d + 0.03);
  },
  hiss(f, g, t, d, v = 0.3, q = 1) {
    if (!this.ok) return;
    v = max(v * this.vol * this.soft, 0.0002);
    const n = this.ac.currentTime + t,
      s = this.ac.createBufferSource(),
      b = this.ac.createBiquadFilter(),
      e = this.ac.createGain();
    s.buffer = this.noise;
    b.type = 'bandpass';
    b.Q.value = q;
    b.frequency.setValueAtTime(f, n);
    b.frequency.exponentialRampToValueAtTime(g, n + d);
    e.gain.setValueAtTime(v, n);
    e.gain.exponentialRampToValueAtTime(0.0001, n + d);
    s.connect(b);
    b.connect(e);
    e.connect(this.out);
    s.start(n, random() * 0.3);
    s.stop(n + d);
  },
  // sounds made by a train on its own are softer when it is far from the camera
  at(t, f, loud) {
    if (!this.ok || !t.path.length) return;
    const d = t.cars[0].g.position.distanceTo(camera.position);
    this.vol = clamp(1.25 - d / 130, 0.1, 1) * (loud ? 0.9 : 0.6);
    f();
    this.vol = 1;
  },
  near(x, z, f) {
    const d = hypot(x - camera.position.x, z - camera.position.z);
    if (!this.ok || d > 150) return;
    this.vol = clamp(1.1 - d / 140, 0.08, 1);
    f();
    this.vol = 1;
  },
  nearP(p, f) {
    const d = p.distanceTo(camera.position);
    if (!this.ok || d > 170) return;
    this.vol = clamp(1.15 - d / 120, 0.05, 1);
    f();
    this.vol = 1;
  },
  wee() {
    for (const [f, g, t] of [
      [620, 980, 0],
      [700, 1080, 0.07],
      [560, 900, 0.15]
    ])
      this.tone(f, g, t, 0.75, 0.07, 'triangle', 0.08);
    this.hiss(600, 2600, 0, 1, 0.25, 0.7);
  },
  hello() {
    for (const [t, f] of [
      [0, 520],
      [0.13, 660],
      [0.26, 590]
    ])
      this.tone(f, f * 1.12, t, 0.11, 0.16, 'triangle');
  },
  beep() {
    this.horn('beep');
  },
  cheer() {
    this.hiss(900, 1500, 0, 0.9, 0.5, 0.9);
    for (let i = 0; i < 6; i++) this.tone(500 + random() * 500, 800 + random() * 500, i * 0.07, 0.22, 0.06, 'triangle');
  },
  click() {
    this.hiss(2600, 900, 0, 0.05, 0.5, 2);
    this.tone(420, 210, 0, 0.06, 0.22, 'triangle', 0.003);
  },
  off() {
    this.tone(300, 120, 0, 0.12, 0.25, 'triangle', 0.003);
  },
  note(i) {
    const f = [261.6, 293.7, 329.6, 349.2, 392, 440, 493.9, 523.3][i];
    this.tone(f * 2, f * 2, 0, 0.5, 0.3, 'sine', 0.004);
    this.tone(f * 8, f * 8, 0, 0.12, 0.06, 'sine', 0.002);
  },
  boing() {
    this.tone(180, 620, 0, 0.28, 0.3, 'triangle');
  },
  oops() {
    this.tone(420, 300, 0, 0.14, 0.2, 'square');
    this.tone(300, 190, 0.16, 0.22, 0.2, 'square');
  },
  whoosh() {
    this.hiss(300, 3200, 0, 0.7, 0.8, 0.8);
    this.tone(120, 520, 0, 0.6, 0.16, 'sawtooth');
  },
  slide() {
    this.tone(520, 150, 0, 0.6, 0.22, 'triangle');
  },
  pop() {
    this.hiss(900, 200, 0, 0.16, 1, 0.7);
    for (let i = 0; i < 5; i++) this.tone(900 + random() * 900, 1400, 0.1 + i * 0.05, 0.08, 0.12);
  },
  bubble() {
    for (let i = 0; i < 3; i++) this.tone(300 + random() * 300, 900 + random() * 500, i * 0.06, 0.08, 0.18);
  },
  bell() {
    for (const t of [0, 0.22]) {
      this.tone(1180, 1180, t, 0.5, 0.16, 'sine', 0.003);
      this.tone(2360, 2360, t, 0.25, 0.07, 'sine', 0.003);
    }
  },
  magic() {
    [0, 2, 4, 7, 9].forEach((n, i) => this.note2(n, i * 0.08));
  },
  note2(n, t) {
    const f = 523.3 * 2 ** ([0, 2, 4, 5, 7, 9, 11, 12, 14, 16][n] / 12);
    this.tone(f, f, t, 0.4, 0.2, 'sine', 0.004);
  },
  moo() {
    this.tone(165, 150, 0, 0.25, 0.3, 'sawtooth', 0.08);
    this.tone(150, 118, 0.2, 0.75, 0.34, 'sawtooth', 0.05);
  },
  roar() {
    this.tone(110, 60, 0, 0.8, 0.4, 'sawtooth', 0.06);
    this.hiss(300, 120, 0, 0.8, 0.7, 1);
  },
  quack() {
    for (const t of [0, 0.2]) {
      this.tone(560, 380, t, 0.14, 0.28, 'sawtooth');
      this.hiss(1200, 800, t, 0.1, 0.3, 4);
    }
  },
  launch() {
    this.hiss(180, 900, 0, 2.6, 1, 0.5);
    this.tone(60, 240, 0, 2.6, 0.3, 'sawtooth', 0.3);
  },
  horn1() {
    this.horn('beep');
  },
  horn(k) {
    if (k == 'choo')
      for (const [t, d] of [
        [0, 0.28],
        [0.36, 0.7]
      ]) {
        for (const f of [523, 659, 784]) this.tone(f * 0.97, f, t, d, 0.13, 'triangle', 0.04);
        this.hiss(2400, 2000, t, d, 0.14, 2);
      }
    else if (k == 'whistle') {
      for (const f of [1320, 1650, 1980]) this.tone(f * 0.92, f, 0, 0.9, 0.08, 'sine', 0.1);
      this.hiss(3200, 3600, 0, 0.9, 0.2, 3);
    } else if (k == 'quack') this.quack();
    else if (k == 'growl') {
      this.tone(95, 70, 0, 0.6, 0.4, 'sawtooth', 0.04);
      this.tone(142, 96, 0.05, 0.5, 0.2, 'square', 0.04);
      for (const t of [0.62, 0.8]) this.hiss(700, 300, t, 0.07, 1, 1);
    } else if (k == 'whale') {
      this.tone(210, 520, 0, 0.7, 0.3, 'sine', 0.12);
      this.tone(520, 260, 0.7, 0.9, 0.3, 'sine', 0.05);
      this.bubble();
    } else if (k == 'moo') this.moo();
    else if (k == 'magic') [0, 2, 4, 7, 9, 7].forEach((n, i) => this.note2(n, i * 0.1));
    else
      for (const t of [0, 0.22]) {
        this.tone(440, 440, t, 0.16, 0.16, 'square');
        this.tone(554, 554, t, 0.16, 0.12, 'square');
      }
  }
};
