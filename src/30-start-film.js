/* ===== Fireworks: thin bright lines that fly out, bend down and fade ===== */
class Sparks {
  constructor(n) {
    this.n = n;
    this.L = [];
    this.m = new THREE.InstancedMesh(
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshBasicMaterial({
        color: '#ffffff',
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
      }),
      n
    );
    this.m.frustumCulled = false;
    this.m.renderOrder = 4;
    this.m.setColorAt(0, new THREE.Color(1, 1, 1));
    this.m.count = 0;
    this.up = [];
  }
  add(x, y, z, vx, vy, vz, c, life, w, g = 7) {
    if (this.L.length < this.n) this.L.push({ x, y, z, vx, vy, vz, c, t: 0, life, w, g });
  }
  // a rocket goes up to y and opens there
  fire(x, y0, z, y, c1, c2, R1 = 13) {
    this.up.push({ x, y: y0, z, top: y, v: (y - y0) / 1.05, c1, c2, R1 });
    sfx.near(x, z, () => {
      sfx.tone(420, 1500, 0, 0.9, 0.05, 'sine', 0.05);
    });
  }
  open(q) {
    const c1 = col(q.c1),
      c2 = col(q.c2),
      kind = (random() * 3) | 0,
      n = SMALL ? 46 : 92;
    for (let i = 0; i < n; i++) {
      let u = random() * 2 - 1,
        a = random() * 2 * PI,
        k = 1;
      if (kind == 1) {
        u = (random() - 0.5) * 0.16;
        k = 1.15;
      } else if (kind == 2) k = i % 2 ? 0.55 : 1.1;
      const w = sqrt(1 - u * u),
        v = q.R1 * 1.45 * k * (0.86 + random() * 0.24);
      this.add(q.x, q.y, q.z, cos(a) * w * v, u * v + 2, sin(a) * w * v, i % 3 ? c1 : c2, 1.6 + random() * 0.9, q.R1 * 0.016);
    }
    sfx.near(q.x, q.z, () => {
      sfx.hiss(500, 90, 0, 0.5, 0.5, 0.6);
      sfx.hiss(5200, 3000, 0.25, 0.7, 0.05, 1);
    });
  }
  step(dt) {
    for (const q of [...this.up]) {
      q.y += q.v * dt;
      q.v *= 1 - dt * 0.55;
      this.add(
        q.x + (random() - 0.5) * 0.3,
        q.y,
        q.z,
        (random() - 0.5) * 1.5,
        -4 - random() * 3,
        (random() - 0.5) * 1.5,
        [1, 0.75, 0.4],
        0.45,
        0.09,
        2
      );
      if (q.y >= q.top || q.v < 3) {
        this.up.splice(this.up.indexOf(q), 1);
        this.open(q);
      }
    }
    const M = this.m,
      A = Sparks.a,
      d = Sparks.d;
    let j = 0;
    for (const s of this.L) {
      s.t += dt;
      if (s.t > s.life) continue;
      const k = 1 - dt * 1.15;
      s.vx *= k;
      s.vy = s.vy * k - s.g * dt;
      s.vz *= k;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.z += s.vz * dt;
      const v = hypot(s.vx, s.vy, s.vz) || 1,
        f = 1 - s.t / s.life,
        l = clamp(v * 0.2, s.w * 2, 5) * (0.35 + 0.65 * f);
      d.set(s.vx / v, s.vy / v, s.vz / v);
      A.quaternion.setFromUnitVectors(UP, d);
      A.position.set(s.x - (d.x * l) / 2, s.y - (d.y * l) / 2, s.z - (d.z * l) / 2);
      A.scale.set(s.w, l, s.w);
      A.updateMatrix();
      M.setMatrixAt(j, A.matrix);
      const e = f * f * (s.life > 1 && f < 0.5 ? 0.55 + 0.45 * sin(s.t * 60 + s.x) : 1) * 1.05;
      M.setColorAt(j++, Sparks.c.setRGB(s.c[0] * e, s.c[1] * e, s.c[2] * e));
      this.L[j - 1] = s;
    }
    this.L.length = j;
    M.count = j;
    if (j) {
      M.instanceMatrix.needsUpdate = true;
      M.instanceColor.needsUpdate = true;
    }
  }
}
Sparks.a = new THREE.Object3D();
Sparks.d = new THREE.Vector3();
Sparks.c = new THREE.Color();
const FIRE = [
  ['#ff3d63', '#ffd166'],
  ['#38c8ff', '#e6fbff'],
  ['#ffb52e', '#fff0b0'],
  ['#c77dff', '#ff9de2'],
  ['#5dff8f', '#eaffd6'],
  ['#ff7ad1', '#ffffff']
];
const sparks = new Sparks(SMALL ? 420 : 900);
scene.add(sparks.m);
let showT = 0,
  showN = 0;
// a show over the board: for t seconds a new rocket every moment
function fireworks(t = 15, stay) {
  if (stay && night < 0.6) return;
  showT = t;
  showN = 0;
  if (goalNight < 0.6) {
    setNight(1);
    marks();
  }
}
function showStep(dt) {
  if (showT > 0 && night > 0.55) {
    showT -= dt;
    if ((showN -= dt) < 0) {
      showN = 0.35 + random() * 0.5;
      const c = FIRE[(random() * FIRE.length) | 0],
        X = W * R,
        Z = H * R,
        k = ride && ride.k == 'movie' ? 1.6 : 1;
      if (k > 1) showN *= 0.6;
      sparks.fire(
        (random() * 2 - 1) * X * 0.9,
        6,
        (random() * 2 - 1) * Z * 0.9,
        (24 + random() * 16 + W * 0.5) * (k > 1 ? 1.3 : 1),
        c[0],
        c[1],
        (11 + random() * 6 + W * 0.2) * k
      );
    }
  }
  if (sparks.L.length || sparks.up.length || sparks.m.count) sparks.step(dt);
}

/* ===== The opening film: the train brings the name of the game over a bridge, through the loop of a roller coaster ===== */
// letters of real bricks, seven rows high
const GLYPH7 = {
  B: ['#####.', '##..##', '##..##', '#####.', '##..##', '##..##', '#####.'],
  R: ['#####.', '##..##', '##..##', '#####.', '####..', '##.##.', '##..##'],
  I: ['####', '.##.', '.##.', '.##.', '.##.', '.##.', '####'],
  C: ['.####.', '##..##', '##....', '##....', '##....', '##..##', '.####.'],
  K: ['##..##', '##.##.', '####..', '###...', '####..', '##.##.', '##..##'],
  T: ['######', '######', '..##..', '..##..', '..##..', '..##..', '..##..'],
  A: ['.####.', '##..##', '##..##', '######', '######', '##..##', '##..##'],
  N: ['##..##', '###.##', '######', '######', '##.###', '##..##', '##..##'],
  S: ['.#####', '##....', '##....', '.####.', '....##', '....##', '#####.'],
  E: ['######', '##....', '##....', '#####.', '##....', '##....', '######'],
  ' ': ['..']
};
// one letter: x is its middle, y its foot, u the size of a brick stud, d how deep
function brickLetter(k, ch, x, y, u, d, c, seed, c2) {
  const G = GLYPH7[ch],
    w = G[0].length,
    r = rng(seed * 91 + 7),
    nz = max(1, round(d / u));
  G.forEach((s, j) => {
    const Y = y + (6 - j) * u;
    let i = 0;
    while (i < w) {
      if (s[i] != '#') {
        i++;
        continue;
      }
      let e = i;
      while (e < w && s[e] == '#') e++;
      let a = i,
        first = 1;
      while (a < e) {
        let n = first && j % 2 ? 1 + (e - i > 3 ? 1 : 0) : 2 + (r() < 0.35 ? 1 : 0);
        first = 0;
        n = min(n, e - a);
        if (e - a - n == 1) n = min(n + 1, e - a);
        const t = (r() - 0.5) * 0.14;
        k.box(
          n * u - 0.035,
          u - 0.03,
          d * 0.55,
          x + (a + n / 2 - w / 2) * u,
          Y,
          d * 0.225,
          mix(c, t > 0 ? 'white' : 'black', abs(t)),
          0.075 * u
        );
        k.box(
          n * u - 0.035,
          u - 0.03,
          d * 0.44,
          x + (a + n / 2 - w / 2) * u,
          Y,
          -d * 0.28,
          mix(c2, t > 0 ? 'white' : 'black', abs(t) * 0.7),
          0.05 * u
        );
        a += n;
      }
      i = e;
    }
    for (let q = 0; q < w; q++)
      if (s[q] == '#' && (!j || G[j - 1][q] != '#'))
        for (let z = 0; z < nz; z++)
          k.stud(x + (q + 0.5 - w / 2) * u, Y + u - 0.03, ((z - (nz - 1) / 2) * d) / nz, z == nz - 1 ? c : c2, 0.3 * u, 0.2 * u);
  });
}
GAMES.title = {
  n: 'Brick train set',
  room: 1,
  unit: '',
  tip: ['', ''],
  keys: (r, k) => (k == ' ' || k == 'enter') && ($('#opcity').click(), true),
  hud: () => ({ v: 0 }),
  pose() {},
  start(r, o) {
    const s = (r.scene = room('#bfe6ff')),
      few = SMALL,
      V = (x, y, z) => new THREE.Vector3(x, y, z),
      q = rng(5);
    document.body.classList.add('inside', 'title3');
    $('#opening').hidden = false;
    r.time = 0;
    r.day = 0.5;
    r.haze = 0.0011;
    r.sp = new Sparks(few ? 200 : 620);
    s.add(r.sp.m);
    r.next = 1;
    // the sky knows the time of day: sun, glow, stars
    r.S = {
      top: { value: new THREE.Color() },
      low: { value: new THREE.Color() },
      glow: { value: new THREE.Color() },
      sun: { value: V(-0.62, 0.06, -0.78).normalize() },
      n: { value: 0 }
    };
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(900, 32, 18),
      new THREE.ShaderMaterial({
        uniforms: r.S,
        side: THREE.BackSide,
        depthWrite: false,
        toneMapped: false,
        vertexShader: 'varying vec3 c; void main(){ c=position/900.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
        fragmentShader:
          'uniform vec3 top,low,glow,sun; uniform float n; varying vec3 c; void main(){ float h=max(c.y,0.); vec3 x=mix(low,top,smoothstep(0.,.52,h)); float s=max(dot(normalize(c),sun),0.); x+=glow*(smoothstep(.9994,.9997,s)*.9+pow(s,60.)*.45+pow(s,9.)*.3); vec3 g=floor(normalize(c)*190.); float q=fract(sin(dot(g,vec3(12.99,78.23,37.72)))*43758.5); x+=step(.9972,q)*n*smoothstep(.03,.25,h); gl_FragColor=vec4(pow(x,vec3(1./2.2)),1.); }'
      })
    );
    dome.renderOrder = -9;
    dome.frustumCulled = false;
    s.add(dome);
    r.sky = dome;
    const add = (f, o) => addToy(r, f, o),
      l = (r.sun = s.children.find(q => q.isDirectionalLight));
    r.hemi = s.children.find(q => q.isHemisphereLight);
    l.shadow.mapSize.setScalar(few ? 1280 : 2560);
    Object.assign(l.shadow.camera, { left: -62, right: 62, top: 62, bottom: -62, near: 1, far: 230 });
    l.shadow.camera.updateProjectionMatrix();
    l.shadow.normalBias = 0.07;
    // the way of the track: straight over the letters, then a bend towards the viewer
    const YR = 8.35,
      X1 = 17,
      RB = 26,
      M1 = 0.74,
      way3 = (r.way = s => {
        if (s <= X1) return { x: s, z: 0, dx: 1, dz: 0, y: YR };
        const f = (s - X1) / RB;
        if (f <= M1) return { x: X1 + sin(f) * RB, z: RB - cos(f) * RB, dx: cos(f), dz: sin(f), y: YR };
        const t = (f - M1) * RB,
          a = way3(X1 + M1 * RB);
        return { x: a.x + a.dx * t, z: a.z + a.dz * t, dx: a.dx, dz: a.dz, y: YR };
      }),
      run3 = (a, b, st) => {
        const L = [];
        for (let s = a; s < b + 1e-6; s += st) L.push(way3(s));
        return L;
      },
      S0 = -78,
      S1 = 96,
      HW = 3.05,
      RG = 1.86;
    add(k => {
      const A = run3(S0, S1, 2);
      k.strip(A, -HW, HW, -1.5, -0.62, '#fffaf0', 1);
      k.strip(A, -HW - 0.2, HW + 0.2, -1.02, -0.62, 'red', 1);
      for (let i = 0; i < S1 - S0; i++) {
        const o = way3(S0 + i + 0.5),
          t = atan2(o.dx, o.dz);
        for (const e of few ? [-1] : [-1, 1])
          k.at(
            o.x + o.dz * e * (HW + 0.03),
            YR - 0.62,
            o.z - o.dx * e * (HW + 0.03),
            () => k.box(0.36, i % 2 ? 0.5 : 0.78, 0.97, 0, 0, 0, i % 2 ? 'white' : 'red', 0.06),
            t
          );
        if (i % 2 == 0) k.on('b', () => k.ball(0.19, o.x - o.dz * 3.32, YR - 0.32, o.z + o.dx * 3.32, '#ffd27a', 8));
      }
      for (let s = S0; s < S1; s += few ? 1.6 : 1.1) {
        const o = way3(s);
        k.at(o.x, YR - 0.62, o.z, () => k.box(4.7, 0.26, 0.5, 0, 0, 0, '#8a5a36', 0.05), atan2(o.dx, o.dz));
      }
      for (const e of [-1, 1]) {
        k.strip(run3(S0, S1, 1), e * RG - 0.15, e * RG + 0.15, -0.36, -0.06, '#9aa6b8');
        k.strip(run3(S0, S1, 1), e * RG - 0.19, e * RG + 0.19, -0.1, 0, '#d5dde9');
      }
    });
    // second row of the name: it carries the track
    const U2 = 0.93,
      G2 = 1.6,
      word = 'TRAIN SET',
      wide2 = c => GLYPH7[c][0].length,
      w2 = [...word].reduce((n, c) => n + wide2(c) + G2, -G2) * U2;
    let x = X1 - 0.2 - w2;
    const xT = x;
    r.up = [];
    [...word].forEach((c, i) => {
      const w = wide2(c) * U2;
      if (c != ' ') {
        const t = add(k => k.on('l', () => brickLetter(k, c, 0, 0, U2, 1.7, '#ffcb0d', i + 3, '#ee8a0c')));
        t.g.position.set(x + w / 2, 0.3, 2.2);
      }
      x += w + U2 * G2;
    });
    add(k => {
      const r = rng(15);
      for (let y = 0; y < 7; y++)
        for (let X = xT - 0.2 + (y % 2) * 0.9; X < X1 + 0.3; X += 1.86)
          k.box(
            1.83,
            0.92,
            2.4,
            X + 0.93,
            y * 0.95 + 0.02,
            -1.6 - (6 - y) * 0.12,
            ['#1d6f8f', '#207a9c', '#1a6684', '#2585a8'][(r() * 4) | 0],
            0.06
          );
    });
    const AR = [],
      span = (s0, s1) =>
        add(k => {
          const a = way3(s0),
            b = way3(s1),
            L = hypot(b.x - a.x, b.z - a.z) + 0.12,
            Hh = YR - 1.5,
            r = L / 2 - 0.83,
            top = Hh - 0.9,
            P = [
              [-L / 2, -2.2],
              [-L / 2, Hh],
              [L / 2, Hh],
              [L / 2, -2.2],
              [r, -2.2]
            ];
          for (let i = 0; i <= 14; i++) {
            const t = (PI * i) / 14;
            P.push([cos(t) * r, top - r + sin(t) * r]);
          }
          P.push([-r, -2.2]);
          k.at(
            (a.x + b.x) / 2,
            0,
            (a.z + b.z) / 2,
            () => {
              k.ext(P, 4.9, 0, 0, 0, '#f4ead6');
              for (let i = 0; i < 11; i++) {
                const p = (PI * i) / 11 + 0.02,
                  w = (PI * (i + 1)) / 11 - 0.02,
                  m = (p + w) / 2,
                  len = (w - p) * (r + 0.28);
                k.at(
                  cos(m) * (r + 0.275),
                  top - r + sin(m) * (r + 0.275),
                  2.5,
                  () => k.box(0.55, len * 0.98, 0.26, 0, -len / 2, 0, i % 2 ? 'white' : 'red', 0.05),
                  0,
                  0,
                  m
                );
              }
              for (let y = 0; y < 5; y++)
                for (const t of [-1, 1]) {
                  k.box(0.56, 0.84, 0.26, t * (r + 0.28), y * 0.86 + 0.02, 2.5, (y + (t > 0)) % 2 ? 'white' : 'red', 0.05);
                  if (!few)
                    for (let z = 0; z < 3; z++)
                      k.box(
                        0.16,
                        0.84,
                        1.6,
                        t * (r - 0.04),
                        y * 0.88 + 0.02,
                        (z - 1) * 1.63,
                        ['#f7eedb', '#e9dabb', '#f1e4c8'][(y * 2 + z + (t > 0)) % 3],
                        0.04
                      );
                }
              k.on('b', () => k.ball(0.2, 0, top - 0.35, 0, '#ffb45c', 8));
            },
            -atan2(b.z - a.z, b.x - a.x)
          );
        });
    for (let s = X1 + 0.2; s < 80; s += 5.1) span(s, s + 5.1);
    for (let s = xT - 0.45; s > -66; s -= 5.1) {
      span(s - 5.1, s);
      AR.push(s - 2.55);
    }
    /* the train: r.cars holds every part and how far it stands behind the engine */
    const Z = 1.95,
      ZE = 2.42,
      U1 = 1.1,
      tr = { turn: -0.25, joy: 0, roll: 0.9, fast: 0, v: 0, id: 1 },
      C1 = (r.cars = []),
      put = (t, d, z, c) => {
        t.g.scale.setScalar(z);
        C1.push({ t, d, c, hop: 0 });
        return t;
      },
      wheels = (k, a, zs, c, r1 = WR) => {
        for (const z of zs)
          for (const s of [-1, 1])
            a.move(
              s * 0.84,
              r1,
              z,
              g =>
                g.at(
                  0,
                  0,
                  0,
                  () => {
                    g.lathe(
                      [
                        [0.14, -0.16],
                        [r1 - 0.05, -0.16],
                        [r1, -0.1],
                        [r1, 0.1],
                        [r1 - 0.05, 0.16]
                      ],
                      '#3a3e4b',
                      18
                    );
                    g.lathe(
                      [
                        [r1 - 0.06, 0.16],
                        [r1 - 0.08, 0.21],
                        [0.12, 0.21]
                      ],
                      c,
                      18
                    );
                    g.lathe(
                      [
                        [0.12, 0.2],
                        [0.12, 0.28],
                        [0, 0.3]
                      ],
                      'gold',
                      8
                    );
                    for (let i = 0; i < 5; i++)
                      g.at(0, 0.19, 0, () => g.box(0.075, 0.06, r1 - 0.16, 0, 0, r1 * 0.5, '#3a3e4b', 0.015), i * PI * 0.4);
                  },
                  0,
                  0,
                  (-s * PI) / 2
                ),
              (g, t, dt) => {
                g.rotation.x += (tr.v * dt) / (r1 * Z);
              }
            );
      };
    r.tr = tr;
    put(
      add(
        (k, a) => {
          dressLoco(k, 'red', a, { k: 'toot', face: 'grin', hat: 'none', eye: '', front: '', st: '', c2: 'blue', name: '' });
          wheels(k, a, LOCOS.toot.ax, 'yellow');
        },
        { tr, seed: 5 }
      ),
      0,
      ZE
    );
    put(
      add((k, a) => {
        k.box(1.9, 0.36, 2.5, 0, 0.55, 0, INK, 0.07, 1);
        k.box(2.3, 1.05, 2.5, 0, 0.9, 0, 'blue', 0.12);
        k.box(2.36, 0.16, 2.56, 0, 1.5, 0, 'yellow', 0.05);
        k.tube(0.12, 3.2, 0, 0.72, -1.6, 'steel', { n: 8, b: 0.02 });
        const r = rng(3);
        for (let i = 0; i < 26; i++)
          k.at(
            (r() - 0.5) * 1.8,
            1.9 + r() * 0.4,
            (r() - 0.5) * 2,
            () => k.box(0.44, 0.36, 0.44, 0, -0.15, 0, ['#2b2e39', '#363a48', '#23262f'][i % 3], 0.08),
            r() * 6,
            r(),
            r()
          );
        wheels(k, a, [-0.7, 0.7], 'yellow');
      }),
      7.9,
      2.1
    );
    const INKS = { B: '#f0241c', R: '#ff7a10', I: '#16a83e', C: '#1268ee', K: '#dc2390' };
    let d = 12;
    for (const ch of ['K', 'C', 'I', 'R', 'B']) {
      const w = wide2(ch) * U1,
        L = w / Z + 0.5;
      d += (L * Z) / 2 + 0.1;
      put(
        add((k, a) => {
          k.box(2.3, 0.34, L, 0, 0.62, 0, INK, 0.07, 1);
          k.box(2.4, 0.26, L + 0.06, 0, 0.94, 0, '#fff7e8', 0.06);
          k.tube(0.1, L + 0.7, 0, 0.74, -L / 2 - 0.35, 'steel', { n: 8, b: 0.02 });
          wheels(k, a, L > 3 ? [-L / 2 + 0.75, L / 2 - 0.75] : [-L / 2 + 0.62, L / 2 - 0.62], INKS[ch]);
        }),
        d,
        Z
      );
      const t = add(k => k.on('l', () => brickLetter(k, ch, 0, 0, U1, 2.2, INKS[ch], ch.charCodeAt(0), mix(INKS[ch], 'black', 0.25))));
      t.g.rotation.order = 'YXZ';
      C1.push({ t, d, c: ch, hop: 0, up: 1.2 * Z, ry: -PI / 2 + 0.2 });
      d += (L * Z) / 2 + 0.55;
    }
    const wag = (f, L = 3.1) => {
      d += (L * Z) / 2 + 0.1;
      put(
        add(
          (k, a) => {
            k.box(1.9, 0.36, L, 0, 0.55, 0, INK, 0.07, 1);
            k.tube(0.12, L + 0.7, 0, 0.72, -L / 2 - 0.35, 'steel', { n: 8, b: 0.02 });
            wheels(k, a, [-0.95, 0.95], 'yellow');
            f(k, a);
          },
          { seed: 9, tr }
        ),
        d,
        Z
      );
      d += (L * Z) / 2 + 0.55;
    };
    wag((k, a) => {
      cart(k, 'sky', 0.95);
      for (const [x, y, z, n] of [
        [-0.42, 1.62, -0.98, 1],
        [-0.42, 1.62, 0, 4],
        [-0.42, 1.62, 0.98, 6],
        [0.45, 2.05, -0.5, 7],
        [0.45, 2.05, 0.5, 2]
      ])
        a.move(
          x,
          y,
          z,
          g => {
            person2(g, 0, 0, 0, n, 0, 1);
            for (const e of [-1, 1]) g.rod([e * 0.3, 0.72, 0], [e * 0.56, 1.34, 0.12], 0.085, CLOTHES[n % 8], 6);
          },
          (g, t) => {
            g.rotation.y = -PI / 2 + 0.6;
            g.position.y = y + max(0, sin(t * 6 + n * 2)) * 0.16;
          }
        );
    });
    wag((k, a) => WAGONS.candy.make(k, 'hot', a));
    wag((k, a) => WAGONS.coach.make(k, 'green', a));
    wag((k, a) => WAGONS.coach.make(k, 'yellow', a));
    /* land, beach and brick water that moves */
    const GR = ['#5cbf47', '#54b340'],
      shore = x => 11 + sin(x * 0.13) * 1.6 + sin(x * 0.31 + 1) * 0.8 + (x < -40 ? (-40 - x) * 0.35 : 0) - (x > 24 ? (x - 24) * 0.5 : 0),
      land = (x, z) => z < shore(x),
      P0 = [],
      P1 = [],
      P2 = [],
      BIG = [];
    for (let X = -24; X < 14; X++) for (let j = -30; j < -2; j++) BIG.push([X * 8, -1, j * 8, 1, 0, GR[(X + j) & 1]]);
    for (let X = -104; X < 84; X += 2)
      for (let z = -19; z < 60; z += 2) {
        if (!land(X, z)) continue;
        const e = !land(X, z + 5.4) || !land(X + 2.4, z + 3.6) || !land(X - 2.4, z + 3.6);
        (z > -7 && X > -62 && X < 46 && !(few && z < 2) ? P0 : P2).push([
          X + 1,
          e ? -1.3 : -1,
          z + 1,
          1,
          0,
          e ? ['#f3d998', '#f7e0a6', '#efd38d'][(q() * 3) | 0] : GR[(floor(X / 8) + floor(z / 8)) & 1]
        ]);
      }
    const sw = few ? 4 : 2,
      tall = vw < vh * 1.1;
    for (let X = tall ? -72 : -120; X < (tall ? 72 : 100); X += sw)
      for (let z = 0; z < (tall ? 118 : 60); z += sw / 2) {
        if (land(X, z - 0.5) && land(X, z + 2)) continue;
        P1.push([X + ((floor((z / sw) * 2) % 2) * sw) / 2, -1.7, z + sw / 4, 1, 0, q() < 0.02 ? '#7fdcff' : BLUES[(q() * 3) | 0]]);
      }
    s.add(
      crowd(k => k.box(7.98, 1, 7.98, 0, 0, 0, 'white', 0.06), BIG, false),
      crowd(
        k => {
          k.box(1.985, 1, 1.985, 0, 0, 0, 'white', 0.06);
          k.studs(2, 2, 0, 1, 0, 'white', 0.3, 0.18);
        },
        P0,
        false
      ),
      crowd(k => k.box(1.985, 1, 1.985, 0, 0, 0, 'white', 0.06), P2, false),
      crowd(
        k =>
          k.on('q', () => {
            const a = sw * 0.49,
              b = sw * 0.24,
              e = 0.1,
              h = 0.6,
              c = col('white');
            k.poly(
              [
                [-a + e, h, -b + e],
                [a - e, h, -b + e],
                [a - e, h, b - e],
                [-a + e, h, b - e]
              ],
              [0, 1, 0],
              c
            );
            for (const s of [-1, 1]) {
              k.poly(
                [
                  [s * a, h - e, -b],
                  [s * a, h - e, b],
                  [s * (a - e), h, b - e],
                  [s * (a - e), h, -b + e]
                ],
                [s, 1, 0],
                c
              );
              k.poly(
                [
                  [-a, h - e, s * b],
                  [a, h - e, s * b],
                  [a - e, h, s * (b - e)],
                  [-a + e, h, s * (b - e)]
                ],
                [0, 1, s],
                c
              );
              k.poly(
                [
                  [s * a, 0, -b],
                  [s * a, 0, b],
                  [s * a, h - e, b],
                  [s * a, h - e, -b]
                ],
                [s, 0, 0],
                c
              );
              k.poly(
                [
                  [-a, 0, s * b],
                  [a, 0, s * b],
                  [a, h - e, s * b],
                  [-a, h - e, s * b]
                ],
                [0, 0, s],
                c
              );
            }
          }),
        P1,
        false
      )
    );
    add(k => k.box(440, 0.3, tall ? 420 : 90, -10, -2.4, tall ? 207 : 42, '#0f7fd0', 0.02));
    if (tall) add(k => k.on('q', () => k.box(440, 0.3, 320, 0, -1.45, 274, BLUES[0], 0.02)));
    /* the mountain with the tunnel */
    const MX = -84,
      MZ = 4;
    add(k => {
      const r = rng(8),
        top = (x, z) => 46 - hypot((x - MX) * 0.8, (z - MZ) * 0.95) * 1.62 + sin(x * 0.5) * 1.4 + sin(z * 0.7 + x * 0.2) * 1.3;
      for (let X = MX - 20; X < MX + 32; X += 2)
        for (let z = MZ - 30; z < MZ + 26; z += 2) {
          let h = top(X, z);
          if (h < 1 || (X > MX + 21 && abs(z + 1) < 5)) continue;
          h = floor(h / 1.2) * 1.2;
          const low = min(top(X + 2, z), top(X, z + 2)) - 2.4,
            hole = X > MX + 12 && abs(z + 1) < 4.1;
          for (let y = max(0, floor(low / 1.2) * 1.2); y < h - 0.1; y += 1.2) {
            if (hole && y < YR + 8.6 && y > YR - 3) continue;
            const u = y / 46 + (r() - 0.5) * 0.06,
              c =
                u > 0.7
                  ? ['#ffffff', '#eef5ff']
                  : u > 0.42
                    ? ['#9aa3b4', '#8b95a8', '#a9b2c2']
                    : u > 0.16
                      ? ['#b98757', '#a97849', '#c79766']
                      : GR;
            k.box(1.985, 1.18, 1.985, X + 1, y, z + 1, c[(r() * c.length) | 0], 0.08);
          }
          const u = h / 46;
          if (!few && X > MX - 6 && (X + z) % 4 == 0)
            k.studs(2, 2, X + 1, h - 0.02, z + 1, u > 0.7 ? 'white' : u > 0.42 ? '#a9b2c2' : u > 0.16 ? '#c79766' : GR[0], 0.3, 0.18);
        }
      k.at(
        MX + 26.5,
        YR - 0.7,
        0,
        () => {
          arch(k, 7.6, 9.4, 1.4, 1.8, ['#e4e9f3', '#b4bdd0'], 11);
          k.on('m', () => k.box(7.4, 8.2, 0.2, 0, 0, -0.7, '#101626', 0.02));
        },
        PI / 2
      );
    });
    /* the roller coaster: under the bridge, once right round it over the train, under it again and away */
    {
      const xa = AR[2],
        xb = AR[1],
        R0 = 12.2,
        y0 = 2.1,
        P = [],
        F = 40,
        NL = 64;
      for (let i = 0; i < F; i++) {
        const u = i / F,
          R = 26,
          d = (1 - u) * ((R * PI) / 2 + 54),
          y = y0 + smooth(clamp((d - 4) / 60, 0, 1)) * 26;
        if (d < 14) P.push([xa, y, -d]);
        else if (d < 14 + (R * PI) / 2) {
          const t = (d - 14) / R;
          P.push([xa - (1 - cos(t)) * R, y, -14 - sin(t) * R]);
        } else P.push([xa - R - (d - 14 - (R * PI) / 2), y, -14 - R]);
      }
      for (let i = 0; i <= NL; i++) {
        const t = (i / NL) * 2 * PI;
        P.push([xa + ((xb - xa) * i) / NL, y0 + R0 - cos(t) * R0, sin(t) * R0]);
      }
      for (let i = 1; i <= 16; i++) {
        const t = (i / 16) * 1.5;
        P.push([xb - (1 - cos(t)) * 15, y0 + i * 0.16, sin(t) * 15]);
      }
      {
        const e = P[P.length - 1];
        for (let i = 1; i < 24; i++) P.push([e[0] - i * 2, e[1] + smooth(i / 24) * 9, e[2] + i * 0.1]);
      }
      const N = P.length,
        T = P.map((p, i) => {
          const a = P[max(0, i - 1)],
            b = P[min(N - 1, i + 1)];
          return V(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
        }),
        S9 = P.map((p, i) => {
          const g = i - F,
            up = g >= 0 && g <= NL ? V(0, y0 + R0 - p[1], -p[2]).normalize() : V(0, 1, 0),
            side = V().crossVectors(T[i], up).normalize();
          up.crossVectors(side, T[i]).normalize();
          return { up, side };
        }),
        D = [0];
      for (let i = 1; i < N; i++) D.push(D[i - 1] + hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]));
      add(k => {
        const at0 = (i, s, h) => [0, 1, 2].map(j => P[i][j] + S9[i].side.getComponent(j) * s + S9[i].up.getComponent(j) * h);
        k.on('l', () => {
          for (const s of [-0.95, 0.95])
            k.pipe(
              P.map((_, i) => at0(i, s, 0)),
              0.24,
              '#e0208f',
              few ? 5 : 8
            );
        });
        k.pipe(
          P.map((_, i) => at0(i, 0, -1.05)),
          0.42,
          '#ffffff',
          few ? 6 : 9
        );
        for (let i = 0; i < N; i++) for (const s of [-0.95, 0.95]) k.rod(at0(i, s, 0), at0(i, 0, -1.05), 0.12, '#ffffff', 4);
        for (let i = 2; i < N; i += 6) {
          if (i > F - 3 && i <= F + NL + 2) continue;
          const [x, y, z] = at0(i, 0, -1.1);
          if (y > 1.5) k.rod([x, -2, z], [x, y, z], 0.32, '#e8edf6', 7);
        }
        const xm = (xa + xb) / 2;
        for (const z of [-1, 1])
          for (const e of [-1, 1]) k.rod([xm + e * 4.4, -1, z * (R0 + 5)], [xm + e * 0.4, y0 + R0 + 3, z * (R0 + 1.5)], 0.42, '#ffffff', 9);
      });
      r.co = [0, 1].slice(0, few ? 1 : 2).map(u => ({
        P,
        T,
        S: S9,
        D,
        len: D[N - 1],
        s: u ? D[F] - 128 : D[F] - 26,
        v: 20,
        c: Array.from({ length: few ? 4 : 6 }, (_, j) => {
          const t = add(k => {
            CARS[u ? 'unicorn' : 'dragon'].make(k, j, few ? 4 : 6, u ? 'purple' : 'green');
            riders(k, j);
          });
          t.g.scale.setScalar(1.5);
          return t;
        })
      }));
    }
    /* far away: hills, trees, wonders; balloons and clouds in the sky */
    add(k => {
      const r = rng(12);
      for (let i = 0; i < 26; i++) {
        const x = -190 + i * 14 + r() * 8,
          z = -95 - r() * 70,
          h = 12 + r() * 16;
        k.blob(16 + r() * 14, h, 12, x, -2, z, ['#6cc45a', '#5cb54c', '#7bcf68'][i % 3], { e: 0.85, f: 0.9, n: 18, m: 9 });
      }
    });
    {
      const L = [[], []];
      for (let i = 0; i < (few ? 40 : 110); i++) {
        const x = -150 + q() * 230,
          z = -24 - q() * q() * 70;
        if (x < -60 && x > -112 && z > -34) continue;
        L[i % 3 ? 0 : 1].push([x, 0, z, 1.5 + q(), q() * 6]);
      }
      s.add(
        crowd((k, a) => pine(k, a, 0, 0, 0, 1), L[0]),
        crowd((k, a) => tree(k, a, 0, 0, 0, 1), L[1])
      );
    }
    const thing = (n, x, y, z, s, ry = 0) => {
      const t = add((k, a) => THINGS[n].make(k, a));
      t.g.position.set(x, y, z);
      t.g.scale.setScalar(s);
      t.g.rotation.y = ry;
      return t;
    };
    thing('taj', -78, 9, -72, 2.7, 0.75);
    add(k => k.blob(26, 12, 22, -78, -2, -72, '#6cc45a', { e: 0.5, f: 0.6, n: 24, m: 10 }));
    thing('ferris', -8, 5, -58, 2.3, 0.8);
    if (!few) {
      thing('eiffel', 22, 0, -58, 2.1, 0.3).g.traverse(o => {
        if (o.material == BEAM) o.visible = false;
      });
      thing('castle', -14, 6, -96, 3, 0.5);
    }
    r.bal = [
      [-22, 22, -30, 1.05, 'red', 'yellow'],
      [-3, 34, -74, 1, 'purple', 'orange'],
      [22, 26, -34, 0.9, '#1fa8f0', 'white'],
      [-74, 40, -58, 1, 'green', 'yellow'],
      [4, 47, -50, 0.9, 'hot', 'white']
    ]
      .slice(0, few ? 3 : 5)
      .map(([x, y, z, s, c1, c2], i) => {
        const t = add(k => {
          k.at(0, 5.4, 0, () =>
            k.lathe(
              [
                [0.7, -4.4],
                [1.9, -3.1],
                [3.3, -1.1],
                [3.78, 0.9],
                [3.1, 2.9],
                [1.8, 3.9],
                [0, 4.3]
              ],
              Array.from({ length: 24 }, (_, i) => (floor(i / 2) % 2 ? c1 : c2)),
              24,
              1
            )
          );
          k.box(1.5, 1.1, 1.5, 0, -1.4, 0, '#b07a45', 0.12, 1);
          for (const a of [-1, 1]) for (const b of [-1, 1]) k.rod([a * 0.65, -0.3, b * 0.65], [a * 0.5, 1.05, b * 0.5], 0.04, '#6b4a2c', 4);
          person2(k, 0, -1, 0, i + 2, 0, 0.9);
        });
        t.g.position.set(x, y, z);
        t.g.scale.setScalar(s);
        return { g: t.g, y, i };
      });
    s.add(
      crowd(
        k => {
          for (let y = 0; y < 3; y++)
            for (let i = -[3, 2, 1][y]; i < [4, 2, 1][y]; i++) {
              k.box(1.97, 1.18, 3.4, i * 2 + y * 0.6, y * 1.2, 0, 'white', 0.12, 1);
              if (!few) k.studs(2, 2, i * 2 + y * 0.6, y * 1.2 + 1.18, 0.4, 'white', 0.32, 0.2);
            }
        },
        [
          [-60, 52, -120, 2.4, 0.7],
          [-6, 62, -120, 2.2, 0.5],
          [40, 50, -110, 2, 0.3],
          [-130, 60, -90, 2.4, 1],
          [-90, 78, -120, 2, 0.8],
          [16, 84, -130, 2.2, 0.4]
        ],
        false
      )
    );
    r.pl = add((k, a) => plane3(k, a, 'red'));
    r.pl.g.scale.setScalar(1.5);
    r.pl.g.rotation.order = 'YXZ';
    /* ship, whale, ducks and people who wave */
    const swim = (f, x, z, s, ry, y) => {
      const t = add(f);
      t.g.position.set(x, y, z);
      t.g.scale.setScalar(s);
      t.g.rotation.order = 'YXZ';
      t.g.rotation.y = ry;
      const b = { g: t.g, y, x, z, rx: 0 };
      (r.sw = r.sw || []).push(b);
      return b;
    };
    swim((k, a) => galleon(k, a, { stripe: 'red' }), -20, 22.5, 0.8, 1.8, -1.2);
    r.whale = swim((k, a) => SWIM.whale.make(k, a), 5, 20.5, 1, -0.25, -0.25);
    r.whale.rx = -0.16;
    if (!few) swim((k, a) => SWIM.sub.make(k, a), -7, 26.5, 0.95, -0.4, -0.35);
    for (const [x, z, a] of [
      [-8, 16.8, 0.5],
      [-5.6, 18, 0.2],
      [-4.6, 16.2, 0.9]
    ])
      swim(k => duck(k, 'yellow', 1), x, z, 1.15, a, -1.08);
    if (tall) {
      swim((k, a) => SWIM.sub.make(k, a), -3, 47, 1.7, 0.5, -0.2);
      swim((k, a) => galleon(k, a, { stripe: 'blue' }), 25, 60, 1.5, -0.7, -1.2);
      for (const [x, z, a] of [
        [13, 41, 2.4],
        [17, 44, 2.1],
        [15.5, 38.5, 2.8]
      ])
        swim(k => duck(k, 'yellow', 1), x, z, 2.1, a, -1.08);
      r.whale.g.scale.setScalar(1.5);
    }
    add((k, a) => {
      [
        [-31, 2],
        [-26.5, 5],
        [-23.6, 3],
        [-11.5, 1],
        [-8.4, 6],
        [-5.6, 4],
        [5.6, 7],
        [8.6, 2],
        [18.6, 3],
        [21.4, 8]
      ].forEach(([x, n], i) => {
        const z = shore(x) - 1.8 - (i % 3) * 0.5;
        a.move(
          x,
          -0.12,
          z,
          g =>
            g.at(
              0,
              0,
              0,
              () => {
                person2(g, 0, 0, 0, n, 0, 1);
                if (i % 3 != 1)
                  for (const e of i % 3 ? [1] : [-1, 1]) g.rod([e * 0.3, 0.72, 0], [e * 0.58, 1.32, 0.1], 0.085, CLOTHES[n % 8], 6);
              },
              0,
              0,
              0,
              1.75
            ),
          (g, t) => {
            g.rotation.y = 0.75 + (i % 2 ? -0.35 : 0.25) + sin(t * 2 + i) * 0.1;
            g.position.y = -0.12 + max(0, sin(t * 5 + i * 1.7)) * (i % 3 ? 0.1 : 0.32);
          }
        );
      });
      palm(k, a, -41.5, -0.3, shore(-41.5) - 2.4, 1.2);
      palm(k, a, 25.4, -0.3, shore(25) - 1.4, 1.02);
      for (let i = 0; i < (few ? 24 : 60); i++) {
        const x = -42 + q() * 68,
          z = 4.6 + q() * 2.6;
        if (!land(x, z + 5.6)) continue;
        k.rod([x, 0, z], [x, 0.5, z], 0.05, 'deep', 4);
        k.ball(0.22, x, 0.6, z, ['hot', 'yellow', 'white', 'purple', 'red'][i % 5], 6);
      }
    });
    s.traverse(o => {
      if (o.isMesh) {
        o.frustumCulled = o.isInstancedMesh ? false : o.frustumCulled;
      }
    });
    r.lens = { ...HD, ao: 0.8, sat: 1.12, con: 0.35, vig: 0.16, glow: 0.28, blur: 0.7, taps: 26, focus: 60, most: 0.007, far: 60 };
    if (CALM || o.short) r.time = 5.4;
    this.step(r, 0);
  },
  // where the camera ends up: beside the bridge on wide screens, further away and more from the front on tall ones
  // the cards of the start screen lie below: lift the scene so that the whole name stays above them
  eye(r) {
    const V = this.eye0(r),
      key = vw + 'x' + vh;
    if (r.shK != key) {
      const q = $('#opening');
      r.shK = key;
      r.sh = q.hidden ? 0 : clamp(1 - q.offsetTop / vh, 0, 0.62);
      r.eye2 = null;
    }
    if (r.eye2 && r.eyeOf == V.fov + V.p[0]) return r.eye2;
    r.eyeOf = V.fov + V.p[0];
    const A = vw / vh,
      S1 = r.sh,
      k = 1 + S1 * (A > 1.5 ? 0.42 : 0.12),
      d = hypot(V.p[0] - V.l[0], V.p[1] - V.l[1], V.p[2] - V.l[2]) * k,
      up = Math.tan((S1 * V.fov * PI) / 360) * d * (A > 1.5 ? 0.98 : 0.8),
      q = V.l;
    return (r.eye2 = {
      fov: V.fov,
      l: [q[0], q[1] - up, q[2]],
      p: [q[0] + (V.p[0] - q[0]) * k, q[1] + (V.p[1] - q[1]) * k, q[2] + (V.p[2] - q[2]) * k]
    });
  },
  eye0(r) {
    const A = vw / vh,
      w = clamp((A - 0.7) / 0.95, 0, 1),
      W1 = smooth(w);
    if (A > 1.62) return { p: [39, 13.6, 50], l: [4.9, 10.6, 0], fov: 41.5 };
    const key = A.toFixed(3);
    if (r.eyeK == key) return r.eyeV;
    r.eyeK = key;
    const yaw = lerp(0.24, 0.62, W1),
      up = lerp(0.13, 0.045, W1),
      fov = lerp(48, 41.5, W1),
      F = Math.tan((fov * PI) / 360),
      P = [
        [-39, 2, 3],
        [-39, 16, 0],
        [38, 9, 10],
        [34, 20, 7],
        [31, 8, 11]
      ].map(p => new THREE.Vector3(...p)),
      f = new THREE.Vector3(-sin(yaw) * cos(up), -sin(up), -cos(yaw) * cos(up)),
      R1 = new THREE.Vector3(cos(yaw), 0, -sin(yaw)),
      l = new THREE.Vector3(0, 10, 0),
      e = new THREE.Vector3();
    let d = 120;
    for (let n = 0; n < 14; n++) {
      e.copy(l).addScaledVector(f, -d);
      let a = 9,
        b = -9;
      for (const p of P) {
        _t1.subVectors(p, e);
        const q = _t1.dot(R1) / _t1.dot(f) / (F * A);
        a = min(a, q);
        b = max(b, q);
      }
      l.addScaledVector(R1, ((a + b) / 2) * d * F * A);
      d *= 1 + ((b - a) / 1.9 - 1) * 0.8;
    }
    l.y = lerp(lerp(4, 7, w), 10.2, W1);
    e.copy(l).addScaledVector(f, -d);
    e.y = max(e.y, 9);
    return (r.eyeV = { p: e.toArray(), l: l.toArray(), fov });
  },
  step(r, dt) {
    r.time += dt;
    const t = r.time,
      S2 = r.sun,
      w = r.way,
      B1 = 31.2;
    r.sky.position.copy(roomCam.position);
    /* the time of day goes round: evening, night with fireworks, morning, day */
    {
      const D = (r.day = 0.5 + max(0, t - 9) / 13);
      const u = D % 4,
        i = floor(u),
        f = smooth(clamp((u - i - 0.55) / 0.45, 0, 1)),
        K = [
          ['#3d62c8', '#ff9f63', '#ff9a4a', '#ffd9a8', 0.98, 0.34, 0.14, 0.4],
          ['#090e38', '#6f3c95', '#000000', '#9db2ff', 0.4, 0.22, 1, 0.16],
          ['#2f7fe0', '#ffd9b0', '#ffc98a', '#ffe6c0', 0.95, 0.42, 0.12, 0.4],
          ['#1f78e6', '#c9ecff', '#fff2cf', '#fff4e0', 1.05, 0.4, 0, 0.42]
        ],
        a = K[i],
        b = K[(i + 1) % 4],
        c = (j, o) => o.copy(lin(a[j])).lerp(lin(b[j]).clone(), f),
        n = j => lerp(a[j], b[j], f);
      c(0, r.S.top.value);
      c(1, r.S.low.value);
      c(2, r.S.glow.value);
      c(3, S2.color);
      S2.intensity = n(4);
      r.hemi.intensity = n(5);
      r.dark = n(6);
      r.shine = n(7);
      r.S.n.value = clamp(r.dark * 1.4 - 0.4, 0, 1);
      BEAM.color.setScalar(r.S.n.value * 0.7);
      r.hazeC = '#' + r.S.low.value.clone().convertLinearToSRGB().getHexString();
      S2.position.set(30, 62, 66);
      S2.target.position.set(-6, 0, -2);
      S2.target.updateMatrixWorld();
      if (r.dark > 0.75 && (r.next -= dt) < 0) {
        r.next = 0.32 + random() * 0.5;
        const q = FIRE[(random() * FIRE.length) | 0];
        r.sp.fire(-96 + random() * 128, 4, -52 - random() * 34, 38 + random() * 24, q[0], q[1], 21 + random() * 10);
      }
      r.sp.step(dt);
    }
    /* the train comes in, slows down and stops with its engine in front */
    const go = r.go ? (r.go += dt) : 0,
      u = clamp(t / 5.4, 0, 1),
      s0 = B1 - 80 * (1 - u) ** 2.2 + go * go * 9,
      v = dt > 0 ? (s0 - (r.s0 == null ? s0 : r.s0)) / dt : 0;
    r.s0 = s0;
    r.tr.v = v;
    r.tr.roll = (r.tr.roll || 0) + v * dt;
    r.tr.fast = clamp(v / 12, 0, 1);
    for (const c of r.cars) {
      const o = w(s0 - c.d),
        g = c.t.g;
      if (c.up) {
        const ph = t - 5.6 - 'BRICK'.indexOf(c.c) * 0.16,
          h =
            ph > 0 && ph < 0.62
              ? sin((ph / 0.62) * PI)
              : t % 7 > 6.2 && t > 8
                ? max(0, sin((((t % 7) - 6.2 - 'BRICK'.indexOf(c.c) * 0.06) / 0.5) * PI)) * 0.35
                : 0;
        g.position.set(o.x, o.y + c.up + max(0, h) * 1.5, o.z);
        g.rotation.y = atan2(o.dx, o.dz) + c.ry;
        g.rotation.z = max(0, h) * 0.08;
      } else {
        g.position.set(o.x, o.y, o.z);
        g.rotation.y = atan2(o.dx, o.dz);
      }
    }
    {
      const o = w(s0 + 2.3),
        rate = v > 2 ? 18 : 11;
      if (random() < dt * rate) {
        const k = 0.8 + random() * 0.8;
        puffs.add(
          o.x,
          o.y + 11.2,
          o.z,
          -1.5 + random(),
          3.4 + random(),
          (random() - 0.5) * 1.4,
          k,
          2.4 + random(),
          r.dark > 0.6 ? '#b4bae0' : 'white',
          { drag: 0.5 }
        );
      }
    }
    /* the coaster: fast below, slow above */
    for (const c of r.co) {
      const D = c.D,
        y = i => c.P[i][1];
      let i = 0,
        m = c.s - c.c.length * 2.3;
      while (i < D.length - 2 && D[i + 1] < m) i++;
      c.v = lerp(c.v, sqrt(max(90, 1050 - 27 * y(i))), ease(dt, 4));
      c.s += c.v * dt;
      if (c.s > c.len + 60) c.s = 6;
      c.c.forEach((t, j) => {
        let s = c.s - j * 4.6,
          i = 0;
        t.g.visible = s > 1 && s < c.len - 1;
        if (!t.g.visible) return;
        while (i < D.length - 2 && D[i + 1] < s) i++;
        const f = (s - D[i]) / (D[i + 1] - D[i]),
          up = _t1
            .copy(c.S[i].up)
            .lerp(c.S[i + 1].up, f)
            .normalize(),
          T1 = _t2
            .copy(c.T[i])
            .lerp(c.T[i + 1], f)
            .normalize(),
          side = _t3.crossVectors(up, T1).normalize();
        up.crossVectors(T1, side);
        _mm.makeBasis(side, up, T1);
        t.g.quaternion.setFromRotationMatrix(_mm);
        t.g.position
          .set(...c.P[i])
          .lerp(_t4.set(...c.P[i + 1]), f)
          .addScaledVector(up, 0.2);
      });
    }
    for (const b of r.bal) {
      b.g.position.y = b.y + sin(t * 0.5 + b.i * 2) * 1.2;
      b.g.rotation.y = sin(t * 0.2 + b.i) * 0.3;
    }
    for (const b of r.sw) {
      b.g.position.y = b.y + sin(t * 1.4 + b.x) * 0.14;
      b.g.rotation.x = b.rx + sin(t * 1.1 + b.z) * 0.035;
      b.g.rotation.z = sin(t * 0.9 + b.x) * 0.05;
    }
    if (random() < dt * 9 && !few3(t)) {
      const p = r.whale.g.position;
      puffs.add(p.x + 0.1, 1.2, p.z + 0.3, (random() - 0.5) * 2.4, 5.5 + random() * 2, (random() - 0.5) * 2.4, 0.14, 0.8, '#dff4ff', {
        g: 11,
        grow: 0
      });
    }
    {
      const a = t * 0.16 + 2.2,
        g = r.pl.g;
      g.position.set(-22 + sin(a) * 40, 31 + sin(a * 2) * 3, -34 + cos(a) * 22);
      g.rotation.set(0, atan2(cos(a) * 40, -sin(a) * 22), -0.32);
    }
    for (const q of r.toys) q.tick(dt);
    /* the camera: beside the engine at first, then back to where the whole name can be read */
    {
      const E = this.eye(r),
        k = smooth(clamp((t - 1) / 4.5, 0, 1)),
        o = w(s0),
        e = t - 5.5,
        P = _po.p,
        L = _t1;
      P.set(o.x + 16, o.y + 4.5, o.z + 22).lerp(_t2.set(...E.p), k);
      L.set(o.x + 1, o.y + 5, o.z).lerp(_t3.set(...E.l), k);
      if (e > 0 && !CALM) {
        P.x += sin(e * 0.22) * 1.9;
        P.y += sin(e * 0.31) * 0.7;
        P.z += (1 - cos(e * 0.22)) * 1.2;
      }
      P.x += ((r.mx || 0) - (r.ox || 0)) * 0;
      r.ox = lerp(r.ox || 0, r.mx || 0, ease(dt, 3));
      r.oy = lerp(r.oy || 0, r.my || 0, ease(dt, 3));
      P.x += r.ox * 2.4;
      P.y -= r.oy * 1.6;
      if (go) {
        P.lerp(_t2.set(o.x + 9, o.y + 5, o.z + 17), smooth(clamp(go / 1.3, 0, 1)));
        L.lerp(_t3.set(o.x, o.y + 4, o.z), smooth(clamp(go / 1.1, 0, 1)));
      }
      _mm.lookAt(P, L, UP);
      _po.q.setFromRotationMatrix(_mm);
      _po.fov = lerp(48, E.fov, k);
      lookRoom();
      r.lens.focus = max(20, P.distanceTo(_t4.set(lerp(o.x, 10, k * 0.5), 12, 4)));
      r.lens.far = 60;
    }
    if (go > 1.35) {
      r.go = 0;
      leaveRide();
    }
  },
  end(r) {
    for (const t of r.toys) trash(t.g);
    r.toys = [];
    leaveRoom(r);
    document.body.classList.remove('title3');
    $('#opening').hidden = true;
    if (openTitle.news) openTitle.news();
  },
  // the big button: the train whistles and pulls out of the picture
  play(r, then) {
    if (r.go) return;
    r.then = then;
    sfx.start();
    if (CALM) {
      leaveRide();
      then && then();
      return;
    }
    sfx.horn('choo');
    r.go = 0.001;
    const F = $('#wipe');
    F.classList.remove('go');
    void F.offsetWidth;
    F.classList.add('go');
    setTimeout(() => then && then(), 1500);
  }
};
const _t1 = new THREE.Vector3(),
  _t2 = new THREE.Vector3(),
  _t3 = new THREE.Vector3(),
  _t4 = new THREE.Vector3(),
  few3 = t => t % 9 > 3.4;
function openTitle(short) {
  if (ride) return;
  startRide('title', { short });
}
