/* mini golf: seven little courses made of bricks.  # wall  S start  H hole  W water  ~ sand  ^v<> slopes  M a block that moves  X windmill */
const GOLF = [
  ['Straight ahead', 2, ['#####', '#.H.#', '#...#', '#...#', '#...#', '#.S.#', '#####']],
  ['Round the corner', 2, ['########', '#....H.#', '#......#', '#..#####', '#..#    ', '#S.#    ', '####    ']],
  ['The slider', 3, ['#####', '#.H.#', '#...#', '#.M.#', '#...#', '#...#', '#.S.#', '#####']],
  ['Over the pond', 3, ['#######', '#..H..#', '#.....#', '#.WWW.#', '#.WWW.#', '#.....#', '#..S..#', '#######']],
  ['The windmill', 3, ['#####', '#.H.#', '#...#', '##X##', '#...#', '#...#', '#.S.#', '#####']],
  ['Up the hill', 3, ['######  ', '#H..~#  ', '#...~#  ', '#...####', '#vv.~..#', '#vv.~..#', '#....S.#', '########']],
  ['Zigzag', 4, ['#########', '#H..W...#', '###.W.#.#', '  #...#.#', '  ##~##.#', '   #.M..#', '   #..###', '   #S.#  ', '   ####  ']]
];
GAMES.golf = {
  n: 'Mini golf',
  room: 1,
  pad: ['', '', 'Aim left', 'Aim right', 0],
  fire: ['boost', 'Hit'],
  unit: 'strokes',
  raw: 1,
  acts: ['far5'],
  tip: [
    'Turn with left and right, hold Space for power and let go. Or pull back with the mouse and let go.',
    'Pull back with your finger and let go, like a slingshot. The further you pull, the harder you hit.'
  ],
  ACTS: {
    far5: [
      'eye',
      'From above',
      (b, r) => {
        r.top = !r.top;
      }
    ]
  },
  start(r) {
    r.scene = room('#bfe6ff');
    skyIn(r, '#2f8fe6', '#cdeaff', 0.003, { n: 10, d: 120, y: 34, land: '#8fd36b' });
    document.body.classList.add('inside', 'play3');
    r.ball = addToy(r, k => {
      k.ball(0.23, 0, 0, 0, 'white', 18);
      k.ball(0.05, 0.12, 0.16, 0.12, '#dfe6f2', 6);
    });
    r.dots = new THREE.InstancedMesh(
      white(k => k.on('b', () => k.ball(0.11, 0, 0, 0, 'yellow', 8))),
      MAT.b || MAT.p,
      16
    );
    r.dots.frustumCulled = false;
    r.scene.add(r.dots);
    addToy(r, (k, a) => {
      const q = rng(12);
      for (let i = 0; i < 60; i++) {
        const t = q() * 6.3,
          d = 21 + q() * 46;
        (i % 3 ? tree : pine)(k, a, cos(t) * d, 0, sin(t) * d, 1.1 + q());
      }
      for (let i = 0; i < 70; i++) {
        const t = q() * 6.3,
          d = 13 + q() * 24;
        k.ball(0.2, cos(t) * d, 0.3, sin(t) * d, ['hot', 'yellow', 'white', 'purple'][i % 4], 7);
        k.rod([cos(t) * d, 0, sin(t) * d], [cos(t) * d, 0.3, sin(t) * d], 0.05, 'green', 4);
      }
    });
    r.p = new THREE.Vector3();
    r.h = -1;
    r.tot = 0;
    r.par = 0;
    r.cards = [];
    this.hole(r);
  },
  hole(r) {
    r.h++;
    const [name, par, M] = GOLF[r.h],
      w = Math.max(...M.map(s => s.length)),
      h = M.length;
    if (r.course) dropToy(r, r.course);
    r.M = M;
    r.x0 = -w;
    r.z0 = -h;
    r.str = 0;
    r.movers = [];
    r.gate = null;
    const C1 = (x, z) => [r.x0 + x * 2 + 1, r.z0 + z * 2 + 1],
      cols = [
        ['red', 'white'],
        ['blue', 'white'],
        ['orange', 'yellow'],
        ['teal', 'white'],
        ['purple', 'hot'],
        ['green', 'yellow'],
        ['blue', 'yellow']
      ][r.h];
    r.course = addToy(r, (k, a) => {
      for (let z = 0; z < h; z++)
        for (let x = 0; x < w; x++) {
          const c = M[z][x] || ' ',
            [X, Z] = C1(x, z);
          if (c == ' ') continue;
          if (c == '#') {
            k.box(1.98, 1, 1.98, X, 0, Z, cols[(x + z) % 2], 0.07);
            k.studs(2, 2, X, 1, Z, cols[(x + z) % 2]);
            continue;
          }
          if (c == 'W') {
            k.box(2, 0.1, 2, X, 0.02, Z, '#38a9ef', 0.01);
            k.box(0.7, 0.03, 0.16, X - 0.3, 0.12, Z + 0.3, 'white', 0.01);
            continue;
          }
          k.box(
            1.995,
            0.3,
            1.995,
            X,
            0,
            Z,
            c == '~' ? '#f0d79a' : '^v<>'.includes(c) ? '#a8dd6c' : (x + z) % 2 ? '#4fb545' : '#5cc152',
            0.01
          );
          if ('^v<>'.includes(c))
            k.at(
              X,
              0.31,
              Z,
              () => {
                for (const o of [-0.4, 0.3])
                  k.ext(
                    [
                      [-0.42, 0],
                      [0, 0.42],
                      [0.42, 0],
                      [0.42, -0.2],
                      [0, 0.22],
                      [-0.42, -0.2]
                    ],
                    0.02,
                    0,
                    0,
                    0,
                    'white'
                  );
              },
              { '^': PI, v: 0, '<': PI / 2, '>': -PI / 2 }[c],
              PI / 2
            );
          if (c == 'H') {
            r.hx = X;
            r.hz = Z;
            k.cyl(0.42, 0.02, X, 0.3, Z, '#14301a', { n: 22, b: 0.005 });
            k.at(X, 0.31, Z, () => k.ring(0.44, 0.035, 0, 0, 0, 'white', { n: 24, m: 5 }), 0, PI / 2);
            k.rod([X + 0.5, 0.3, Z - 0.5], [X + 0.5, 3.4, Z - 0.5], 0.05, 'white', 6);
            a.flag(X + 0.5, 2.8, Z - 0.5, 'red');
          }
          if (c == 'S') {
            r.sx = X;
            r.sz = Z;
            k.cyl(0.6, 0.02, X, 0.3, Z, '#3f9e3c', { n: 20, b: 0.005 });
          }
          if (c == 'M') {
            let l = x,
              q = x;
            while (M[z][l - 1] != '#') l--;
            while (M[z][q + 1] != '#') q++;
            const m = { z: Z, a: C1(l, z)[0] - 0.2, b: C1(q, z)[0] + 0.2 };
            r.movers.push(m);
            m.g = a.move(X, 0.3, Z, g => {
              g.box(1.5, 0.9, 1, 0, 0, 0, 'hot', 0.1);
              g.studs(1, 1, 0, 0.9, 0, 'hot');
              for (const s of [-1, 1]) {
                g.ball(0.16, s * 0.3, 0.56, 0.5, 'white', 9);
                g.ball(0.08, s * 0.3, 0.56, 0.62, INK, 6);
              }
            });
          }
          if (c == 'X') {
            r.gate = { x: X, z: Z };
            for (const s of [-1, 1]) k.box(0.5, 2.6, 2.1, X + s * 1.15, 0.3, Z, 'cream', 0.06);
            k.box(3.4, 1.4, 2.3, X, 2.5, Z, 'cream', 0.08);
            k.at(X, 3.9, Z, () =>
              k.lathe(
                [
                  [2, 0],
                  [0, 2]
                ],
                'red',
                4
              )
            );
            r.gate.g = a.move(X, 3, Z + 1.35, g => {
              g.cyl(0.3, 0.3, 0, -0.15, 0, 'yellow', { n: 12 });
              for (let i = 0; i < 4; i++)
                g.at(
                  0,
                  0,
                  0,
                  () => {
                    g.box(0.16, 2.7, 0.1, 0, 0.1, 0, 'brown', 0.03);
                    g.box(0.62, 1.9, 0.06, 0.3, 0.8, 0, i % 2 ? 'white' : 'sky', 0.03);
                  },
                  0,
                  0,
                  (i * PI) / 2
                );
            });
          }
        }
    });
    r.b = { x: r.sx, z: r.sz, vx: 0, vz: 0, y: 0.53 };
    r.sv = { x: r.sx, z: r.sz };
    r.a = atan2(-(r.hx - r.sx), -(r.hz - r.sz));
    if (r.h == 1) r.a = 0;
    if (r.h == 6) r.a = 0;
    if (r.h == 5) r.a = PI / 2;
    r.cy = r.a;
    r.st = 'aim';
    r.ch = 0;
    r.pw = 0;
    r.tm = 0;
    cut3(r);
    tell('Hole ' + (r.h + 1) + ': ' + name + ', par ' + par);
  },
  cell(r, x, z) {
    const i = floor((x - r.x0) / 2),
      j = floor((z - r.z0) / 2);
    return (r.M[j] || '')[i] || ' ';
  },
  fireDown(r) {
    if (r.st == 'aim' && !r.done && !r.pull) {
      r.ch = 1;
      r.pt = 0;
    }
  },
  fireUp(r) {
    if (r.ch) {
      r.ch = 0;
      this.hit(r, r.pw);
    }
  },
  hit(r, pw) {
    gauge(null);
    if (r.st != 'aim' || pw < 0.05) {
      r.pw = 0;
      return;
    }
    const v = 1.6 + pw * 15;
    Object.assign(r.sv, { x: r.b.x, z: r.b.z });
    r.b.vx = -sin(r.a) * v;
    r.b.vz = -cos(r.a) * v;
    r.st = 'roll';
    r.tm = 0;
    r.str++;
    r.tot++;
    r.score = r.tot;
    r.pw = 0;
    sfx.tone(900, 500, 0, 0.05, 0.5, 'square');
    sfx.hiss(1500, 700, 0, 0.05, 0.4, 1.2);
  },
  grab(r, x, y) {
    if (r.st != 'aim' || r.done) return false;
    r.pull = { x, y, a: r.a };
    return true;
  },
  move(r, x, y) {
    const q = r.pull;
    if (!q || r.st != 'aim') return;
    r.a = q.a + ((x - q.x) / vw) * 2.6;
    r.pw = clamp((y - q.y) / (vh * 0.3), 0, 1);
    r.show3 = 1;
  },
  drop(r) {
    if (r.pull) {
      r.pull = null;
      if (r.st == 'aim') this.hit(r, r.pw);
    }
  },
  step(r, dt) {
    const b = r.b,
      q = inPut(r);
    r.tm += dt;
    if (r.st == 'aim') {
      if (q.x && !r.pull) r.a -= q.x * dt * (r.ch ? 0.5 : 1.3);
      if (r.ch) swell(r, dt, 1.2);
      if (r.ch || r.pull) gauge(r.pw, 0, 0);
      else gauge(null);
    }
    for (const m of r.movers) {
      m.x = lerp(m.a, m.b, 0.5 + 0.5 * sin(clock * 1.35));
      m.g.position.x = m.x;
    }
    if (r.gate) {
      r.gate.g.rotation.z = clock * 0.95;
      const t = (clock * 0.95) % (PI / 2);
      r.gate.shut = t < 0.42 || t > PI / 2 - 0.42;
    }
    if (r.st == 'roll') {
      const n = 6;
      for (let i = 0; i < n && r.st == 'roll'; i++) {
        const h = dt / n;
        b.x += b.vx * h;
        b.z += b.vz * h;
        const c = this.cell(r, b.x, b.z),
          v = hypot(b.vx, b.vz),
          fr = c == '~' ? 9 : 2.5,
          k = max(0, 1 - (fr * h) / max(v, 0.01));
        b.vx *= k;
        b.vz *= k;
        if (c == '^') b.vz -= 7 * h;
        if (c == 'v') b.vz += 7 * h;
        if (c == '<') b.vx -= 7 * h;
        if (c == '>') b.vx += 7 * h;
        const wall = (x0, z0, x1, z1, bounce = 0.78, mv = 0) => {
          const px = clamp(b.x, x0, x1),
            pz = clamp(b.z, z0, z1),
            dx = b.x - px,
            dz = b.z - pz,
            d = hypot(dx, dz);
          if (d < 0.23) {
            let nx, nz;
            if (d > 1e-4) {
              nx = dx / d;
              nz = dz / d;
            } else {
              nx = 0;
              nz = b.z > (z0 + z1) / 2 ? 1 : -1;
            }
            b.x = px + nx * 0.231;
            b.z = pz + nz * 0.231;
            const u = (b.vx - mv) * nx + b.vz * nz;
            if (u < 0) {
              b.vx -= (1 + bounce) * u * nx;
              b.vz -= (1 + bounce) * u * nz;
              if (u < -1) sfx.tone(420, 300, 0, 0.05, min(0.35, -u * 0.05), 'triangle');
            }
          }
        };
        const ci = floor((b.x - r.x0) / 2),
          cj = floor((b.z - r.z0) / 2);
        for (let j = cj - 1; j <= cj + 1; j++)
          for (let l = ci - 1; l <= ci + 1; l++) {
            const w = (r.M[j] || '')[l];
            if (w == '#' || w == ' ' || w == null) wall(r.x0 + l * 2, r.z0 + j * 2, r.x0 + l * 2 + 2, r.z0 + j * 2 + 2);
          }
        for (const m of r.movers) wall(m.x - 0.75, m.z - 0.5, m.x + 0.75, m.z + 0.5, 0.9, cos(clock * 1.35) * (m.b - m.a) * 0.67);
        if (r.gate) {
          const g = r.gate;
          wall(g.x - 1.4, g.z - 1.05, g.x - 0.9, g.z + 1.05);
          wall(g.x + 0.9, g.z - 1.05, g.x + 1.4, g.z + 1.05);
          if (g.shut) wall(g.x - 0.9, g.z + 0.9, g.x + 0.9, g.z + 1.2, 0.5);
        }
        if (this.cell(r, b.x, b.z) == 'W') {
          r.st = 'splash';
          r.tm = 0;
          r.str++;
          r.tot++;
          r.score = r.tot;
          tell('Splash! One extra stroke');
          sfx.hiss(900, 300, 0, 0.3, 0.6, 0.8);
          for (let j = 0; j < 14; j++)
            puffs.add(b.x, 0.3, b.z, (random() - 0.5) * 4, 4 + random() * 3, (random() - 0.5) * 4, 0.22, 0.8, j % 2 ? 'white' : 'sky', {
              g: 13
            });
          break;
        }
        const hd = hypot(b.x - r.hx, b.z - r.hz),
          v2 = hypot(b.vx, b.vz);
        if (hd < 0.4 && v2 < 7.5) {
          r.st = 'in';
          r.tm = 0;
          const d = r.str - GOLF[r.h][1];
          r.par += GOLF[r.h][1];
          r.cards.push(r.str);
          tell(r.str == 1 ? 'Hole in one!' : d < 0 ? 'Below par, great!' : d == 0 ? 'Par' : 'In! ' + r.str + ' strokes');
          cheer(r);
          burst(r.hx, 1, r.hz, r.str == 1 ? 70 : 30, 7, 6);
          break;
        }
        if (hd < 1 && v2 > 0.1) {
          const u = (1 - hd) * 5 * h;
          b.vx += (r.hx - b.x) * u;
          b.vz += (r.hz - b.z) * u;
        }
        if (v2 < 0.14 && !'^v<>'.includes(this.cell(r, b.x, b.z))) {
          b.vx = b.vz = 0;
          r.st = 'aim';
          r.tm = 0;
          r.a = atan2(-(r.hx - b.x), -(r.hz - b.z));
          this.many(r);
        }
      }
      if (r.tm > 14 && r.st == 'roll') {
        b.vx *= 0.9;
        b.vz *= 0.9;
      }
    }
    if (r.st == 'splash' && r.tm > 0.9) {
      b.x = r.sv.x;
      b.z = r.sv.z;
      b.vx = b.vz = 0;
      r.st = 'aim';
      r.tm = 0;
      r.a = atan2(-(r.hx - b.x), -(r.hz - b.z));
      this.many(r);
    }
    if (r.st == 'in') {
      if (r.tm < 1.7) {
        b.x = lerp(b.x, r.hx, 0.3);
        b.z = lerp(b.z, r.hz, 0.3);
      } else if (!r.done) {
        if (r.h < GOLF.length - 1) this.hole(r);
        else {
          const d = r.tot - r.par;
          pay(max(5, 40 - r.tot));
          r.p.set(r.hx, 1, r.hz);
          showResult({
            k: 'golf',
            n: max(1, 70 - r.tot),
            title: 'Seven holes in ' + r.tot + ' strokes',
            stars: d <= 0 ? 3 : d < 6 ? 2 : 1,
            lines: [r.cards.join('  ') + '  (par ' + r.par + ')', '+' + max(5, 40 - r.tot) + ' coins'],
            unit: ' points'
          });
        }
      }
    }
    const B = r.b,
      y = r.st == 'in' ? max(-0.1, 0.53 - r.tm * 2.4) : r.st == 'splash' ? 0.53 - r.tm : 0.53;
    r.ball.g.visible = y > 0;
    r.ball.g.position.set(B.x, y, B.z);
    r.ball.g.rotation.x += B.vz * dt * 4;
    r.ball.g.rotation.z -= B.vx * dt * 4;
    const o = new THREE.Object3D();
    r.dots.visible = r.st == 'aim' && !r.done;
    const len = 0.5 + (r.ch || r.pull ? r.pw * 8 : 3);
    for (let i = 0; i < 16; i++) {
      const u = 0.7 + (i / 15) * len;
      o.position.set(B.x - sin(r.a) * u, 0.5, B.z - cos(r.a) * u);
      o.scale.setScalar(1.1 - i * 0.04);
      o.updateMatrix();
      r.dots.setMatrixAt(i, o.matrix);
    }
    r.dots.instanceMatrix.needsUpdate = true;
    for (const t of r.toys) t.tick(dt);
    const e0 = r.a - r.cy,
      e = e0 - round(e0 / 2 / PI) * 2 * PI;
    if (r.st == 'aim') r.cy += e * ease(dt, 3);
    const s = sin(r.cy),
      c = cos(r.cy),
      D = vw < vh ? 1.25 : 1;
    if (r.top) film(r, dt, 0, r.M.length * 2.6 * D + 6, 1, 0, 0, 0, 4, 40);
    else film(r, dt, B.x + s * 6.4 * D, 5.4 * D, B.z + c * 6.4 * D, B.x - s * 3.6, 0.2, B.z - c * 3.6, 4, 46);
    sunAt(r.scene, B.x, 0, B.z, 20);
  },
  many(r) {
    if (r.str < 9) return;
    r.st = 'in';
    r.tm = 0.6;
    r.par += GOLF[r.h][1];
    r.cards.push(r.str);
    tell('Nine strokes, on to the next one');
  },
  bot(r) {
    if (r.st == 'aim' && r.tm > 0.4 && !r.ch) {
      const d = hypot(r.hx - r.b.x, r.hz - r.b.z);
      if (r.h == 3 && r.b.z > 1) r.a = abs(r.b.x) > 3.4 ? 0 : -1.4;
      if (r.h == 1 && r.b.z > -2.6) r.a = 0;
      if (r.h == 6) {
        const c = r.b;
        r.a = c.z > 2 ? 0 : r.a;
      }
      r.a += (random() - 0.5) * (r.str > 2 ? 0.9 : 0.06);
      this.hit(r, clamp(((sqrt(2 * 2.6 * d) + 0.8 - 1.6) / 15) * (1 + random() * 0.25), 0.1, 1));
    }
  },
  hud(r) {
    const g = GOLF[r.h];
    return { v: r.tot, s: 'Hole ' + (r.h + 1) + ' of 7 · par ' + g[1] + ' · here ' + r.str };
  },
  pose: STILL,
  end: leaveSport
};

/* skiing: gates, jumps and trees */
GAMES.ski = {
  n: 'Skiing',
  room: 1,
  pad: ['Faster', 'Brake', 'Left', 'Right', 0],
  fire: ['up', 'Jump'],
  unit: 'km/h',
  acts: [],
  ACTS: {},
  N: 26,
  tip: [
    'Steer with left and right through the gates. Up is faster, down brakes, Space jumps.',
    'Steer left and right through the gates. Up is faster, down brakes.'
  ],
  Y: s => -s * 0.3 + sin(s * 0.035) * 2.2,
  start(r) {
    const G = this,
      L = (r.len = G.N * 24 + 90),
      q = rng(floor(random() * 999));
    r.scene = room('#bfe6ff');
    skyIn(r, '#2f86e0', '#bfe0fb', 0.0034, { n: 0 });
    document.body.classList.add('inside', 'play3', 'snow3');
    r.gates = [];
    let x = 0;
    for (let i = 0; i < G.N; i++) {
      x = clamp((i % 2 ? 1 : -1) * (2.5 + q() * 5.5), -9, 9);
      r.gates.push({ s: 46 + i * 24, x, w: 2.9 });
    }
    r.ramps = [4, 10, 16, 21].map(i => ({ s: 46 + i * 24 + 11, x: r.gates[i].x * 0.5 + r.gates[min(G.N - 1, i + 1)].x * 0.5 }));
    const n = ceil((L + 60) / 4),
      W3 = 17,
      m = (r.snow = new THREE.InstancedMesh(
        white(k => k.box(3.98, 1, 4.4, 0, -1, 0, 'white', 0.05)),
        MAT.p,
        n * W3
      )),
      o = new THREE.Object3D(),
      c = new THREE.Color();
    let j = 0;
    for (let i = 0; i < n; i++) {
      const s = i * 4 - 24,
        y = G.Y(s),
        y2 = G.Y(s + 4),
        t = atan2(y2 - y, 4);
      for (let k = 0; k < W3; k++, j++) {
        const X = (k - (W3 - 1) / 2) * 4,
          e = max(0, abs(X) - 14);
        o.position.set(X, (y + y2) / 2 + e * 0.16 + (e ? q() * 0.5 : 0), -s - 2);
        o.rotation.set(t, 0, 0);
        o.updateMatrix();
        m.setMatrixAt(j, o.matrix);
        m.setColorAt(
          j,
          c.setRGB(
            ...col(
              abs(X) > 13 ? ['#f4f9ff', '#ffffff'][(i + k) % 2] : ['#e9f3ff', '#cfe3fb', '#bcd7f7'][((i + k) % 2) + (q() < 0.16 ? 1 : 0)]
            )
          )
        );
      }
    }
    m.frustumCulled = false;
    m.receiveShadow = true;
    r.scene.add(m);
    r.T3 = [];
    const P = [[], []];
    for (let i = 0; i < L / 2.1; i++) {
      const s = q() * (L - 30) - 10,
        side = q() < 0.5 ? -1 : 1,
        X = side * (15.5 + q() * 15),
        z = 1.3 + q() * 1.4;
      P[i % 2].push([X, G.Y(s) + max(0, abs(X) - 14) * 0.16, -s, z, q() * 6]);
      if (abs(X) < 19) r.T3.push({ x: X, s, r: 0.8 });
    }
    for (let i = 0; i < 16; i++) {
      const g = r.gates[2 + floor(q() * (G.N - 4))],
        s = g.s + 12,
        X = clamp(-g.x * 1.5 + (q() - 0.5) * 4, -12, 12);
      if (r.ramps.some(a => abs(a.s - s) < 11 && abs(a.x - X) < 5)) continue;
      P[0].push([X, G.Y(s), -s, 1.4, 0]);
      r.T3.push({ x: X, s, r: 1 });
    }
    r.scene.add(
      crowd((k, a) => {
        k.cyl(0.22, 0.7, 0, 0, 0, 'brown', { n: 7 });
        for (let i = 0; i < 3; i++) {
          k.at(0, 0.5 + i * 0.75, 0, () => {
            k.lathe(
              [
                [1.15 - i * 0.28, 0],
                [0.2, 1.15]
              ],
              '#2f8f5a',
              8
            );
            k.lathe(
              [
                [0.8 - i * 0.2, 0.42],
                [0.18, 1.2],
                [0, 1.22]
              ],
              'white',
              8
            );
          });
        }
      }, P[0]),
      crowd((k, a) => {
        k.cyl(0.2, 0.8, 0, 0, 0, 'brown', { n: 7 });
        k.at(0, 0.6, 0, () => {
          k.lathe(
            [
              [1, 0],
              [0, 2.7]
            ],
            '#3a9c66',
            8
          );
          k.lathe(
            [
              [0.5, 1.35],
              [0, 2.75]
            ],
            'white',
            8
          );
        });
      }, P[1])
    );
    addToy(r, (k, a) => {
      r.gates.forEach((g, i) => {
        const c = i % 2 ? 'blue' : 'red';
        for (const s of [-1, 1]) {
          const X = g.x + s * g.w,
            y = G.Y(g.s);
          k.rod([X, y - 0.3, -g.s], [X, y + 2.5, -g.s], 0.08, c, 7);
          k.box(1.1, 0.9, 0.07, X + s * 0.6, y + 1.5, -g.s, c, 0.03);
          k.box(1.1, 0.2, 0.08, X + s * 0.6, y + 1.85, -g.s, 'white', 0.02);
        }
        k.box(g.w * 2, 0.04, 0.45, g.x, G.Y(g.s) + 0.03, -g.s, c, 0.005);
      });
      for (let s = 0; s < L; s += 9)
        for (const e of [-1, 1]) {
          const X = e * 14.4,
            y = G.Y(s),
            y2 = G.Y(s + 9);
          k.rod([X, y - 0.4, -s], [X, y + 1.1, -s], 0.07, 'orange', 5);
          k.rod([X, y + 0.8, -s], [X, y2 + 0.8, -s - 9], 0.035, 'orange', 4);
        }
      for (const p of r.ramps)
        k.at(
          p.x,
          G.Y(p.s),
          -p.s,
          () => {
            k.ext(
              [
                [-3, -1.4],
                [3, 0.85],
                [3, -1.4]
              ],
              4.4,
              0,
              0,
              0,
              '#9fd4ff'
            );
            for (const s of [-1, 1]) k.box(0.2, 0.5, 6, s * 2.3, -0.3, 0, 'orange', 0.05);
          },
          (PI / 2) * 0
        );
      const E = L - 70,
        y = G.Y(E);
      k.at(0, y, -E, () => {
        arch(k, 14, 6, 1, 1.2, ['red', 'white'], 9);
        for (let i = 0; i < 12; i++)
          for (let j = 0; j < 2; j++) k.box(1.15, 0.04, 0.9, (i - 5.5) * 1.17, 0.06, j * 0.9, (i + j) % 2 ? INK : 'white', 0.01);
      });
      for (let i = 0; i < 46; i++) {
        const s = i % 2 ? 1 : -1;
        person2(k, s * (11 + (i % 3) * 1.4), G.Y(E + 4 + i * 0.7), -E - 4 - i * 0.7, i, s > 0 ? -PI / 2 : PI / 2, 1.1);
      }
      for (let i = 0; i < 4; i++) {
        const s = 90 + i * 150;
        k.at(
          i % 2 ? 13.5 : -13.5,
          G.Y(s),
          -s,
          () => {
            for (const [y, R3] of [
              [0.6, 0.8],
              [1.65, 0.55],
              [2.4, 0.38]
            ])
              k.ball(R3, 0, y, 0, 'white', 14);
            k.at(
              0,
              2.42,
              0.35,
              () =>
                k.lathe(
                  [
                    [0.08, 0],
                    [0, 0.45]
                  ],
                  'orange',
                  7
                ),
              0,
              PI / 2
            );
            for (const q of [-1, 1]) k.ball(0.05, q * 0.13, 2.5, 0.34, INK, 6);
            k.cyl(0.36, 0.06, 0, 2.7, 0, INK, { n: 14 });
            k.cyl(0.24, 0.4, 0, 2.74, 0, INK, { n: 14 });
          },
          i % 2 ? -0.9 : 0.9
        );
      }
    });
    addToy(r, k => {
      for (let i = 0; i < 26; i++) {
        const e = i % 2 ? 1 : -1,
          s = (i / 26) * (L + 500),
          h = 46 + q() * 50;
        k.at(e * (74 + q() * 60), G.Y(min(s, L)) - 26, -s, () => {
          k.lathe(
            [
              [h * 0.95, 0],
              [h * 0.55, h * 0.5],
              [h * 0.2, h * 0.92],
              [0, h]
            ],
            '#8fa6c9',
            7
          );
          k.lathe(
            [
              [h * 0.42, h * 0.64],
              [h * 0.2, h * 0.925],
              [0, h * 1.01]
            ],
            'white',
            7
          );
        });
      }
    }).g.traverse(m => {
      m.castShadow = false;
    });
    r.me = addToy(r, (k, a) => {
      mate(k, a, 'red', { hat: 'blue', leg: 'navy', shoe: 'yellow' });
      for (const s of [-1, 1]) {
        k.box(0.17, 0.05, 2, s * 0.16, -0.02, 0.1, 'yellow', 0.02);
        k.at(s * 0.16, 0.02, 1.12, () => k.box(0.17, 0.04, 0.3, 0, 0, 0, 'yellow', 0.02), 0, -0.6);
        k.rod([s * 0.5, 0.75, 0.5], [s * 0.72, 0.05, -0.5], 0.025, 'steel', 5);
      }
    });
    r.me.a.hold = 1;
    r.x = 0;
    r.s = 0;
    r.v = 4;
    r.h = 0;
    r.y = G.Y(0);
    r.vy = 0;
    r.i = 0;
    r.ok = 0;
    r.t9 = 0;
    r.pen = 0;
    r.air = 0;
    r.p = new THREE.Vector3();
    r.go = 3;
    tell('Ready...');
  },
  fireDown(r) {
    if (!r.air && r.go <= 0 && !r.bad) {
      r.vy = 5.4;
      r.air = 1;
      sfx.boing();
    }
  },
  step(r, dt) {
    const G = this,
      q = inPut(r);
    if (r.go > 0) {
      const g0 = ceil(r.go);
      r.go -= dt;
      if (ceil(r.go) != g0) {
        sfx.tone(r.go > 0 ? 440 : 880, 0, 0, 0.2, 0.3);
        tell(r.go > 0 ? String(ceil(r.go)) : 'GO!');
      }
    } else if (!r.over) r.t9 += dt;
    const run = r.go <= 0;
    r.bad = max(0, (r.bad || 0) - dt);
    if (run) {
      const lim = r.over ? 0 : r.bad ? 3 : q.y > 0 ? 25 : q.y < 0 ? 8 : 19;
      r.v += (lim - r.v) * ease(dt, r.v > lim ? (r.over ? 0.8 : 1.5) : 0.62) - abs(r.h) * r.v * dt * 0.22;
      if (!r.air) r.h += ((r.over ? 0 : q.x * 1.02) - r.h) * ease(dt, q.x ? 3.4 : 4.6);
      if (abs(r.x) > 13.5) r.v *= 1 - dt * 1.1;
      r.x = clamp(r.x + sin(r.h) * r.v * dt * 1.12, -15, 15);
      r.s += cos(r.h) * r.v * dt;
    }
    const gy = G.Y(r.s),
      ramp = r.ramps.find(p => abs(r.s - p.s) < 3 && abs(r.x - p.x) < 2.3),
      rh = ramp ? ((r.s - ramp.s + 3) / 6) * 1.7 - 0.3 : 0,
      floor3 = gy + max(0, rh) + max(0, abs(r.x) - 14) * 0.16;
    if (!r.air) {
      if (r.on3 && !ramp && r.v > 7) {
        r.air = 1;
        r.vy = r.v * 0.34;
        r.fly = 0;
        sfx.wee();
      } else r.y = floor3;
    }
    if (r.air) {
      r.vy -= 13 * dt;
      r.y += r.vy * dt - 0.3 * r.v * dt * 0.55;
      r.fly = (r.fly || 0) + dt;
      if (r.y <= floor3 && r.vy < 0) {
        r.air = 0;
        r.y = floor3;
        if (r.fly > 0.7) {
          r.best3 = max(r.best3 || 0, r.fly);
          r.score += 5;
          tell('Air time ' + r.fly.toFixed(1) + ' s!');
        }
        r.fly = 0;
        for (let i = 0; i < 12; i++)
          puffs.add(
            r.x + (random() - 0.5) * 2,
            r.y + 0.3,
            -r.s,
            (random() - 0.5) * 5,
            2 + random() * 2,
            (random() - 0.5) * 5,
            0.4,
            0.7,
            'white',
            { g: 5 }
          );
        sfx.hiss(700, 300, 0, 0.2, 0.4, 0.8);
      }
    }
    r.on3 = !!ramp && !r.air;
    while (r.i < G.N && r.s > r.gates[r.i].s) {
      const g = r.gates[r.i++];
      if (abs(r.x - g.x) < g.w) {
        r.ok++;
        r.score += 10;
        sfx.note2(r.ok % 8, 0);
        chips.add(r.x, r.y + 1, -r.s, 0, 3, 0, 0.6, 0.6, 'yellow');
      } else {
        r.pen += 2;
        tell('Missed a gate: 2 seconds more');
        sfx.oops();
      }
    }
    if (!r.air && !r.bad)
      for (const t of r.T3)
        if (abs(t.s - r.s) < 1.1 && abs(t.x - r.x) < t.r + 0.4) {
          r.bad = 1.1;
          r.v = 1.5;
          r.x += (r.x > t.x ? 1 : -1) * 0.9;
          sfx.oops();
          tell('Bump! A tree');
          for (let i = 0; i < 16; i++)
            puffs.add(r.x, r.y + 1 + random(), -r.s, (random() - 0.5) * 6, 3, (random() - 0.5) * 6, 0.4, 0.8, 'white', { g: 5 });
          break;
        }
    if (r.s > r.len - 70 && !r.over) {
      r.over = 1;
      const T1 = r.t9 + r.pen,
        t1 = T1.toFixed(1);
      r.p.set(r.x, r.y, -r.s - 6);
      cheer(r);
      pay(r.ok);
      showResult({
        k: 'ski',
        n: max(1, round(1200 - T1 * 10)),
        title: 'Down in ' + t1 + ' s',
        stars: starsFor(-T1, -200, -56, -45),
        lines: [r.ok + ' of ' + G.N + ' gates' + (r.pen ? ', ' + r.pen + ' s added' : ''), '+' + r.ok + ' coins'],
        unit: ' points'
      });
    }
    if (run && !r.air && random() < dt * r.v * (0.6 + abs(r.h) * 3))
      puffs.add(
        r.x + (random() - 0.5) * 0.6,
        r.y + 0.15,
        -r.s + 0.8,
        -sin(r.h) * 3 + random() - 0.5,
        1 + abs(r.h) * 2,
        1,
        0.26,
        0.5,
        'white',
        { g: 4 }
      );
    const g = r.me.g;
    g.position.set(r.x, r.y + 0.06, -r.s);
    g.rotation.set(r.air ? -0.12 : 0.28, PI - r.h, 0);
    g.rotateZ(r.h * -0.42 + (r.bad ? sin(r.bad * 9) * 0.8 : 0));
    r.me.a.air = 0;
    r.me.a.hold = r.air ? 0 : 1;
    r.me.a.wave = r.over;
    r.me.tick(dt);
    r.p.set(r.x, r.y, -r.s);
    r.sky.position.set(r.x, r.y, -r.s);
    const D = vw < vh ? 1.25 : 1;
    film(r, dt, r.x * 0.8, r.y + 4.4 * D, -r.s + 8.2 * D, r.x * 0.9, r.y + 0.1, -r.s - 9, 9, 58);
    sunAt(r.scene, r.x, r.y, -r.s - 8, 30);
  },
  bot(r, H) {
    const g = r.gates[r.i];
    if (!g) {
      H.left = H.right = 0;
      return;
    }
    const want = atan2(g.x - r.x, max(3, g.s - r.s));
    H.up = abs(g.x - r.x) < 2 ? 1 : 0;
    H.left = want < r.h - 0.06 ? 1 : 0;
    H.right = want > r.h + 0.06 ? 1 : 0;
  },
  hud(r) {
    return { v: r.v, s: 'Gate ' + min(this.N, r.i + 1) + ' of ' + this.N + ' · ' + (r.t9 + r.pen).toFixed(1) + ' s' };
  },
  pose: STILL,
  end: leaveSport
};

/* kabaddi: cross the line, touch them, get home before they hold you */
GAMES.kabaddi = {
  n: 'Kabaddi',
  room: 1,
  stick: 1,
  fire: ['boost', 'Dash'],
  unit: 'points',
  raw: 1,
  acts: [],
  ACTS: {},
  tip: [
    'Run over the line with the arrow keys, touch the blue players and run home before they hold you. Space is a quick dash.',
    'Run over the line, touch the blue players and run home before they hold you. Dash is a quick jump forward.'
  ],
  start(r) {
    stadium(r, {
      field: '#7cc46a',
      lawn: 0,
      L: [
        [0, -17, 0, 38],
        [-17, 0, PI / 2, 26],
        [17, 0, -PI / 2, 26]
      ],
      rows: 4
    });
    addToy(r, k => {
      k.box(18, 0.3, 24, 0, -0.2, 0, '#2563c9', 0.05);
      for (let i = 0; i < 7; i++)
        for (let j = 0; j < 10; j++)
          k.box(
            1.98,
            0.06,
            1.98,
            (i - 3) * 2,
            0.1,
            (j - 4.5) * 2,
            j < 5 ? ((i + j) % 2 ? '#f08a3c' : '#ef9348') : (i + j) % 2 ? '#e8c27a' : '#eccb8a',
            0.01
          );
      const l = (w, d, x, z, c = 'white') => k.box(w, 0.02, d, x, 0.165, z, c, 0.005);
      l(14, 0.2, 0, 0);
      l(14, 0.12, 0, -6.4, 'red');
      for (const s of [-1, 1]) {
        l(0.12, 20, s * 7, 0);
        l(14, 0.12, 0, s * 10);
      }
    });
    r.me = addToy(r, (k, a) => mate(k, a, 'red', { hat: 'none', leg: 'yellow' }));
    r.D = Array.from({ length: 6 }, (_, i) => ({
      i,
      t: addToy(r, (k, a) => mate(k, a, 'blue', { hat: 'none', leg: 'navy', skin: SKIN[(i + 1) % 4] })),
      hat: addToy(r, k => k.on('b', () => k.at(0, 0, 0, () => k.ring(0.42, 0.07, 0, 0, 0, 'yellow', { n: 20, m: 6 }), 0, PI / 2)))
    }));
    r.p = new THREE.Vector3(0, 0, 6);
    r.n9 = 0;
    r.them = 0;
    r.log = [];
    this.raid(r);
  },
  raid(r) {
    r.n9++;
    r.p.set(0, 0.13, 6);
    r.f = PI;
    r.air3 = 26;
    r.hold3 = 0;
    r.tags = 0;
    r.bonus = 0;
    r.dash = 0;
    r.cool = 0;
    r.in3 = 0;
    r.st = 'go';
    r.tm = 0;
    r.D.forEach((d, i) => {
      const t = (i - 2.5) / 2.5;
      Object.assign(d, { hx: t * 5.6, hz: -7.4 + abs(t) * 2.6, tag: 0 });
      d.x = d.hx;
      d.z = d.hz;
      d.go = 0;
    });
    tell('Raid ' + r.n9 + ' of 5');
    sfx.bell();
  },
  fireDown(r) {
    if (r.cool <= 0 && r.st == 'go') {
      r.dash = 0.24;
      r.cool = 1.7;
      sfx.whoosh();
    }
  },
  finish(r, s, n) {
    if (r.st != 'go') return;
    r.st = 'after';
    r.tm = 0;
    tell(s);
    r.log.push(n);
    if (n) {
      r.score += n;
      cheer(r, 1.2);
      burst(r.p.x, 1.5, r.p.z, 40, 8, 6);
    } else sfx.oops();
  },
  step(r, dt) {
    const q = inPut(r);
    r.tm += dt;
    r.cool = max(0, r.cool - dt);
    r.dash = max(0, r.dash - dt);
    const near = r.D.filter(d => hypot(d.x - r.p.x, d.z - r.p.z) < 1.2).length,
      l = hypot(q.x, q.y),
      lvl = r.n9 - 1;
    if (r.st == 'go' && !r.done) {
      const v = (r.dash ? 15 : 6.3) * (1 - (r.p.z < 0 && (r.tags || r.deep > 1.6) ? min(0.62, near * 0.24) : 0)),
        ux = r.dash && l < 0.2 ? sin(r.f) : l > 0.1 ? q.x / max(1, l) : 0,
        uz = r.dash && l < 0.2 ? cos(r.f) : l > 0.1 ? -q.y / max(1, l) : 0;
      r.p.x = clamp(r.p.x + ux * v * dt, -6.7, 6.7);
      r.p.z = clamp(r.p.z + uz * v * dt, -9.7, 9.5);
      if (l > 0.1) {
        const e0 = atan2(ux, uz) - r.f,
          e = e0 - round(e0 / 2 / PI) * 2 * PI;
        r.f += e * ease(dt, 14);
      }
      r.mov = l > 0.1 || r.dash;
      if (r.p.z < -0.2) {
        r.in3 = 1;
        r.air3 -= dt;
      }
      r.deep = r.p.z < -4.6 ? (r.deep || 0) + dt : 0;
      if (r.p.z < -6.5 && !r.bonus) {
        r.bonus = 1;
        tell('Bonus line! +1');
        sfx.note(2);
      }
      const hunt = r.tags > 0 || r.deep > 1.6;
      for (const d of r.D) {
        const dx = r.p.x - d.x,
          dz = r.p.z - d.z,
          e = hypot(dx, dz) || 1;
        let vx = 0,
          vz = 0;
        if (hunt && r.p.z < 0.3) {
          const sp = 4.7 + lvl * 0.16 - (d.i % 3) * 0.5,
            lead = 0.35;
          const tx = r.p.x + (d.i % 2 ? 0.7 : -0.7),
            tz = r.p.z + (d.i < 3 ? 1.3 : 0.2),
            ex = tx - d.x,
            ez = tz - d.z,
            el = hypot(ex, ez) || 1;
          vx = (ex / el) * sp;
          vz = (ez / el) * sp;
          if (el < 0.3) vx = vz = 0;
        } else {
          if (e < 3 && r.p.z < 1) {
            vx = (-dx / e) * 4;
            vz = (-dz / e) * 4;
          } else {
            const hx = d.hx + sin(clock * 0.8 + d.i) * 0.8 - d.x,
              hz = d.hz - d.z,
              h = hypot(hx, hz);
            if (h > 0.2) {
              vx = (hx / h) * 2.4;
              vz = (hz / h) * 2.4;
            }
          }
        }
        for (const o of r.D)
          if (o != d) {
            const ax = d.x - o.x,
              az = d.z - o.z,
              a = hypot(ax, az);
            if (a < 1 && a > 0.01) {
              vx += (ax / a) * 2;
              vz += (az / a) * 2;
            }
          }
        d.x = clamp(d.x + vx * dt, -6.8, 6.8);
        d.z = clamp(d.z + vz * dt, -9.8, -0.35);
        d.sp = hypot(vx, vz);
        if (d.sp > 0.5) d.f = atan2(vx, vz);
        else d.f = atan2(dx, dz);
        if (e < 1.02 && !d.tag && r.p.z < -0.2) {
          d.tag = 1;
          r.tags++;
          tell('Touched ' + r.tags + '! Run home');
          sfx.pop();
          burst(d.x, 1.6, d.z, 10, 4, 3);
        }
      }
      const c = hunt && r.p.z < -0.1 ? near : 0;
      r.hold3 = clamp(r.hold3 + (c > 1 ? (c - 1) * 0.62 + 0.12 : -0.55) * dt - (r.dash ? dt * 2.2 : 0), 0, 1);
      if (r.hold3 >= 1) {
        r.them++;
        this.finish(r, 'They hold you! No points', 0);
      } else if (r.air3 <= 0) this.finish(r, 'Out of breath!', 0);
      else if (r.in3 && r.p.z > 0.15 && (r.tags || r.bonus))
        this.finish(r, '+' + (r.tags + r.bonus) + (r.tags > 2 ? ' Super raid!' : ' Home safe!'), r.tags + r.bonus);
    } else {
      r.mov = 0;
      for (const d of r.D) d.sp = 0;
    }
    if (r.st == 'after' && r.tm > 1.7 && !r.done) {
      if (r.n9 >= 5) {
        pay(r.score * 3);
        showResult({
          k: 'kabaddi',
          n: r.score,
          title: r.score + ' points in five raids',
          stars: starsFor(r.score, 3, 8, 14),
          lines: [r.log.join('  '), '+' + r.score * 3 + ' coins'],
          unit: ' points'
        });
      } else this.raid(r);
    }
    r.breath = (r.breath || 0) - dt;
    if (r.in3 && r.st == 'go' && r.breath < 0) {
      r.breath = 0.42;
      sfx.tone(r.air3 < 7 ? 420 : 300, r.air3 < 7 ? 380 : 270, 0, 0.06, 0.1, 'triangle');
    }
    const A = r.me.a;
    A.gait = r.mov ? 1.3 : 0;
    A.ph = (A.ph || 0) + dt * (r.mov ? 13 : 0);
    A.air = r.dash > 0;
    A.wave = r.st == 'after' && r.log[r.log.length - 1] > 0;
    r.me.g.position.set(r.p.x, 0.13 + (r.dash ? 0.3 : 0), r.p.z);
    r.me.g.rotation.set(r.dash ? 0.5 : 0, r.f, 0);
    for (const d of r.D) {
      d.t.a.gait = d.sp > 0.5 ? 1.2 : 0;
      d.t.a.ph = (d.t.a.ph || 0) + dt * 12;
      d.t.a.hold = r.tags > 0;
      d.t.g.position.set(d.x, 0.13, d.z);
      d.t.g.rotation.y = d.f || 0;
      d.hat.g.visible = !!d.tag;
      d.hat.g.position.set(d.x, 2.45 + sin(clock * 5) * 0.08, d.z);
    }
    arena(r, dt);
    const D = vw < vh ? 1.35 : 1;
    film(r, dt, r.p.x * 0.55, 8.2 * D, r.p.z * 0.7 + 8.6 * D, r.p.x * 0.75, 0.4, r.p.z * 0.8 - 2.6, 5, 46);
    sunAt(r.scene, 0, 0, 0, 18);
  },
  bot(r, H) {
    if (r.st != 'go') return;
    let g = null,
      bd = 99;
    for (const d of r.D)
      if (!d.tag) {
        const e = hypot(d.x - r.p.x, d.z - r.p.z);
        if (e < bd) {
          bd = e;
          g = d;
        }
      }
    const home = r.tags >= 1 || r.air3 < 6,
      tx = home ? r.p.x * 1.1 : g.x,
      tz = home ? 3 : g.z;
    H.left = tx < r.p.x - 0.2 ? 1 : 0;
    H.right = tx > r.p.x + 0.2 ? 1 : 0;
    H.up = tz < r.p.z - 0.2 ? 1 : 0;
    H.down = tz > r.p.z + 0.2 ? 1 : 0;
    if (((home && r.hold3 > 0.1) || (!home && bd < 3)) && r.cool <= 0) this.fireDown(r);
  },
  hud(r) {
    return {
      v: r.score,
      s: 'Raid ' + r.n9 + ' of 5 · touched ' + r.tags,
      bars: [
        { n: 'Breath', v: r.air3 / 26, c: r.air3 < 7 ? '#e5322d' : '#4fc0f7' },
        { n: 'Held', v: r.hold3, c: '#ff8a1f' }
      ]
    };
  },
  pose: STILL,
  end: leaveSport
};

/* hurdles: run with left and right, jump with the big button */
GAMES.hurdles = {
  n: 'Hurdles',
  room: 1,
  pad: ['', '', 'Left foot', 'Right foot', 0],
  fire: ['up', 'Jump'],
  unit: 'km/h',
  acts: [],
  ACTS: {},
  X0: 16,
  DX: 10.6,
  NH: 10,
  tip: [
    'Press left and right in turn to run faster, Space to jump over the hurdles.',
    'Tap Left foot and Right foot in turn to run faster, Jump to fly over the hurdles.'
  ],
  start(r) {
    const G = this,
      len = (r.len = G.X0 + G.NH * G.DX + 9);
    stadium(r, { field: '#5fbb48', lawn: 0, L: [[len / 2, -13, 0, len + 26]], rows: 5 });
    addToy(r, (k, a) => {
      for (let j = 0; j < 4; j++) {
        k.box(len + 34, 0.06, 2.36, len / 2, 0, 1.6 - j * 2.4, j % 2 ? '#d9603a' : '#e0683f', 0.01);
        k.box(len + 34, 0.03, 0.1, len / 2, 0.06, 2.8 - j * 2.4, 'white', 0.005);
        k.at(-1.4, 0.09, 1.6 - j * 2.4, () => plateOn(k, String(j + 1)), -PI / 2, -PI / 2, 0, 1.6);
      }
      k.box(len + 34, 0.03, 0.1, len / 2, 0.06, -6.8, 'white', 0.005);
      for (const x of [0, len])
        for (let j = 0; j < 16; j++)
          for (let i = 0; i < 2; i++) k.box(0.3, 0.02, 0.6, x + i * 0.3, 0.07, 2.5 - j * 0.6, (i + j) % 2 ? INK : 'white', 0.005);
      k.at(len, 0, -2, () => {
        for (const z of [-5.4, 5.4]) k.cyl(0.2, 5, 0, 0, z, 'white', { n: 10 });
        k.box(0.3, 1.2, 11, 0, 4.6, 0, 'red', 0.1);
      });
    });
    r.H3 = [];
    for (let i = 0; i < G.NH; i++)
      for (let j = 0; j < 4; j++) {
        const t = addToy(r, k => {
          for (const s of [-1, 1]) {
            k.rod([0, 0, s * 0.95], [0, 0.8, s * 0.95], 0.045, 'white', 5);
            k.rod([0, 0.03, s * 0.95], [-0.5, 0.03, s * 0.95], 0.045, 'white', 5);
          }
          for (let q = 0; q < 6; q++)
            k.box(0.07, 0.2, 0.34, 0, 0.66, (q - 2.5) * 0.34, q % 2 ? 'white' : ['red', 'blue', 'green', 'orange'][j], 0.02);
        });
        t.g.position.set(G.X0 + i * G.DX, 0.06, 1.6 - j * 2.4);
        r.H3.push({ i, j, t, f: 0 });
      }
    r.R3 = Array.from({ length: 4 }, (_, j) => ({
      j,
      x: 0,
      y: 0,
      vy: 0,
      v: 0,
      top: [0, 7.5, 8, 8.4][j],
      next: 0,
      t: addToy(r, (k, a) => mate(k, a, ['red', 'blue', 'green', 'orange'][j], { hat: 'none', leg: 'white', skin: SKIN[j] }))
    }));
    r.p = new THREE.Vector3();
    r.go = 3.2;
    r.t9 = 0;
    r.last = '';
    r.nice = 0;
    r.fall = 0;
    tell('Ready...');
  },
  press(r, k) {
    if ((k != 'left' && k != 'right') || r.go > 0 || r.done) return;
    const m = r.R3[0];
    if (k != r.foot) {
      m.v = min(10.4, m.v + 0.55);
      r.foot = k;
    }
  },
  fireDown(r) {
    const m = r.R3[0];
    if (m.y > 0.02 || r.go > 0 || r.done) return;
    m.vy = 5.3;
    m.y = 0.03;
    const n = r.H3.find(h => !h.j && h.t.g.position.x > m.x),
      d = n ? n.t.g.position.x - m.x : 99,
      w = m.v * 0.35;
    sfx.boing();
    if (abs(d - w) < 0.55) {
      m.v = min(11, m.v + 1.3);
      r.nice++;
      tell('Perfect!');
      burst(m.x, 0.4, 1.6, 8, 3, 2);
    }
  },
  step(r, dt) {
    const G = this;
    if (r.go > 0) {
      const g0 = ceil(r.go);
      r.go -= dt;
      if (ceil(r.go) != g0) {
        sfx.tone(r.go > 0 ? 440 : 880, 0, 0, 0.2, 0.3);
        tell(r.go > 0 ? String(ceil(r.go)) : 'GO!');
      }
    } else if (!r.done) r.t9 += dt;
    const run = r.go <= 0;
    for (const m of r.R3) {
      const me = !m.j;
      if (run) {
        if (m.x > r.len) m.v = max(0, m.v - dt * 5);
        else if (me) m.v += (6.3 - m.v) * ease(dt, m.v > 6.3 ? 0.5 : 1.6);
        else m.v += (m.top + sin(clock * 0.7 + m.j * 2) * 0.7 - m.v) * ease(dt, 1.1);
        m.x += m.v * dt;
        const n = r.H3.find(h => h.j == m.j && !h.f && !h.past && h.t.g.position.x > m.x - 0.3);
        if (!me && n && m.y <= 0 && n.t.g.position.x - m.x < m.v * 0.36) {
          m.vy = 5.3;
          m.y = 0.01;
        }
        if (n && m.x > n.t.g.position.x - 0.25) {
          n.past = 1;
          if (m.y < 0.52) {
            n.f = 0.01;
            m.v *= 0.42;
            if (me) {
              sfx.oops();
              tell('Ouch!');
              sfx.hiss(1200, 500, 0, 0.08, 0.5, 1);
            }
          } else if (me) sfx.note2(n.i % 8, 0);
        }
      }
      if (m.y > 0) {
        m.vy -= 15 * dt;
        m.y = max(0, m.y + m.vy * dt);
      }
      const a = m.t.a;
      a.air = m.y > 0.05;
      a.gait = m.v > 0.4 ? min(1.4, m.v * 0.17) : 0;
      a.ph = (a.ph || 0) + m.v * dt * 1.9;
      m.t.g.position.set(m.x, 0.06 + m.y, 1.6 - m.j * 2.4);
      m.t.g.rotation.y = PI / 2;
      if (m.x > r.len && !m.end) {
        m.end = r.t9;
        m.place = r.R3.filter(o => o.end).length;
        if (me) {
          r.score = m.place;
          const T1 = m.end.toFixed(1);
          pay([0, 40, 25, 15, 5][m.place]);
          r.p.set(m.x, 1, 1.6);
          cheer(r);
          a.wave = 1;
          showResult({
            k: 'hurdles',
            n: max(1, round(500 - m.end * 10)),
            title: ['', 'First place!', 'Second place!', 'Third place', 'Fourth place'][m.place],
            stars: 4 - m.place,
            lines: [T1 + ' seconds, ' + r.nice + ' perfect jumps', '+' + [0, 40, 25, 15, 5][m.place] + ' coins'],
            unit: ' points'
          });
        }
      }
    }
    for (const h of r.H3)
      if (h.f) {
        h.f = min(1, h.f + dt * 4);
        h.t.g.rotation.z = (-smooth(h.f) * PI) / 2;
      }
    const m = r.R3[0];
    r.p.set(m.x, 1, 1.6);
    arena(r, dt);
    const D = vw < vh ? 1.5 : 1;
    film(r, dt, m.x - 2.2, 3.5 * D, 10.6 * D, m.x + 2.6, 1, -1, 7, 42);
    sunAt(r.scene, m.x, 0, -2, 22);
  },
  bot(r, H) {
    const m = r.R3[0];
    if (r.go > 0) return;
    r.bt = (r.bt || 0) + 1;
    if (r.bt % 5 == 0) this.press(r, r.foot == 'left' ? 'right' : 'left');
    const n = r.H3.find(h => !h.j && h.t.g.position.x > m.x);
    if (n && m.y <= 0 && n.t.g.position.x - m.x < m.v * 0.37) this.fireDown(r);
  },
  hud(r) {
    const m = r.R3[0],
      place = 1 + r.R3.filter(o => o.x > m.x).length;
    return { v: m.v * 0.8, s: 'Place ' + (m.place || place) + ' of 4 · ' + r.t9.toFixed(1) + ' s' };
  },
  pose: STILL,
  end: leaveSport
};

/* table tennis: first to seven */
GAMES.ttennis = {
  n: 'Table tennis',
  room: 1,
  pad: ['', '', 'Left', 'Right', 0],
  fire: ['boost', 'Smash'],
  unit: 'points',
  raw: 1,
  acts: [],
  ACTS: {},
  tip: [
    'Move the bat with the mouse or left and right. Hit the ball with the edge of the bat to send it to the side, hold Space to smash. First to seven.',
    'Move the bat with your finger. Hit the ball with the edge of the bat to send it to the side, hold Smash for a hard shot. First to seven.'
  ],
  start(r) {
    hallRoom(r, 28, 32, '#7a5fb8', '#2f6f8f');
    addToy(r, (k, a) => {
      k.box(5, 0.18, 8.9, 0, -0.18, 0, '#1f6fb5', 0.04);
      k.box(0.06, 0.02, 8.9, 0, 0, 0, 'white', 0.004);
      for (const s of [-1, 1]) {
        k.box(0.08, 0.02, 8.9, s * 2.46, 0, 0, 'white', 0.004);
        k.box(5, 0.02, 0.08, 0, 0, s * 4.41, 'white', 0.004);
        for (const z of [-3.2, 3.2]) k.box(0.2, 1.7, 0.2, s * 2, -1.9, z, INK, 0.04);
        k.box(0.08, 0.62, 0.08, s * 2.72, -0.06, 0, INK, 0.02);
      }
      k.box(5.5, 0.05, 0.04, 0, 0.5, 0, 'white', 0.01);
      for (let i = 0; i < 28; i++) k.box(0.02, 0.5, 0.02, -2.7 + i * 0.2, 0, 0, '#dfe6f5', 0.002);
      for (let i = 1; i < 5; i++) k.box(5.4, 0.015, 0.02, 0, i * 0.1, 0, '#dfe6f5', 0.002);
      for (let i = 0; i < 12; i++) person2(k, -9 + (i % 6) * 3.6, -1.9 + ((i / 6) | 0) * 0.9, -12 - ((i / 6) | 0) * 1.3, i, 0, 1.3);
      k.box(22, 0.9, 1.4, 0, -1.9, -13.3, '#4a7fe0', 0.05);
    });
    r.toys[0].g.position.y = -1.6;
    const bat = (c, h) =>
      addToy(r, k => {
        k.at(
          0,
          0,
          0,
          () => {
            k.cyl(0.44, 0.07, 0, 0, 0, c, { n: 24, b: 0.02 });
            k.cyl(0.45, 0.035, 0, -0.035, 0, '#e8c07a', { n: 24, b: 0.01 });
          },
          0,
          PI / 2
        );
        k.box(0.15, 0.42, 0.1, 0, -0.8, 0, '#e8c07a', 0.04);
      });
    r.b1 = bat('red');
    r.b2 = bat(INK);
    r.ball = addToy(r, k => k.ball(0.13, 0, 0, 0, 'orange', 14));
    r.foe = addToy(r, (k, a) => mate(k, a, 'green', { hat: 'yellow', leg: 'navy' }));
    r.x = 0;
    r.ax = 0;
    r.us = r.them = 0;
    r.sv = 1;
    r.p = new THREE.Vector3(0, 0, -1);
    r.rally = 0;
    this.serve(r);
  },
  serve(r) {
    r.st = 'wait';
    r.tm = 0;
    r.b = null;
    r.rally = 0;
  },
  send(r, x, y, z, tx, tz, T) {
    const g = 13;
    r.b = { x, y, z, vx: (tx - x) / T, vz: (tz - z) / T, vy: (-y + 0.5 * g * T * T) / T, bn: 0, mine: z > 0 };
    sfx.tone(820, 640, 0, 0.04, 0.35, 'square');
  },
  grab(r, x, y) {
    this.move(r, x, y);
    return true;
  },
  move(r, x, y) {
    const h = hitPlane(x, y, 0, 1, 0, -0.4);
    if (h) r.mx = clamp(h.x * 1.08, -3.6, 3.6);
  },
  drop(r) {
    r.mx = null;
  },
  point(r, me, s) {
    if (r.st != 'play') return;
    r.st = 'after';
    r.tm = 0;
    if (me) {
      r.us++;
      r.score = r.us;
      cheer(r);
      burst(r.p.x, 1, -3, 20, 5, 4);
    } else {
      r.them++;
      sfx.oops();
    }
    tell(s);
  },
  step(r, dt) {
    const q = inPut(r),
      x0 = r.x;
    r.tm += dt;
    if (r.mx != null) r.x = lerp(r.x, r.mx, ease(dt, 22));
    else r.x = clamp(r.x + q.x * dt * 8.6, -3.6, 3.6);
    r.vx = lerp(r.vx || 0, (r.x - x0) / dt, 0.3);
    const G = 13;
    if (r.st == 'wait' && r.tm > 0.9 && !r.done) {
      r.st = 'play';
      const n = r.us + r.them,
        mine = floor(n / 2) % 2 == 0;
      if (mine) this.send(r, r.x, 0.7, 4.7, (random() - 0.5) * 2.4, -2.6, 0.8);
      else this.send(r, r.ax, 0.7, -4.7, (random() - 0.5) * 3, 2.6, 0.85);
    }
    const b = r.b;
    if (b && r.st != 'wait')
      for (let i = 0; i < 3; i++) {
        const h = dt / 3,
          z0 = b.z;
        b.vy -= G * h;
        b.x += b.vx * h;
        b.y += b.vy * h;
        b.z += b.vz * h;
        if (b.y < 0.13 && b.vy < 0 && abs(b.x) < 2.56 && abs(b.z) < 4.5) {
          b.y = 0.13;
          b.vy *= -0.84;
          b.bn++;
          sfx.tone(520, 460, 0, 0.03, 0.3, 'triangle');
          if (r.st == 'play') {
            if (b.bn == 1 && b.z > 0 == b.mine) this.point(r, !b.mine, b.mine ? 'Too short' : 'They missed!');
            if (b.bn == 2) this.point(r, b.mine, b.mine ? 'Point for you!' : 'Point for them');
          }
        }
        if (r.st == 'play' && b.z > 4.75 && !b.mine) {
          const o = b.x - r.x;
          if (abs(o) < 0.86 && b.bn) {
            const sm = held.fire && abs(o) < 0.6;
            r.rally++;
            r.sw1 = 1;
            this.send(
              r,
              b.x,
              clamp(b.y, 0.3, 1.3),
              4.7,
              clamp(b.x * 0.25 + o * 3.1 + clamp(r.vx, -8, 8) * 0.12, -2.25, 2.25),
              -2 - random() * 1.9,
              sm ? 0.5 : 0.74 - min(0.12, r.rally * 0.012)
            );
            if (sm) {
              sfx.hiss(900, 1800, 0, 0.1, 0.4, 1.5);
              tell('Smash!');
            }
          } else if (b.z > 5.4) this.point(r, !b.bn, b.bn ? 'Missed it' : 'Out! Point for you');
        }
        if (r.st == 'play' && b.z < -4.75 && b.mine) {
          const o = b.x - r.ax;
          if (abs(o) < 0.74 && b.bn) {
            r.sw2 = 1;
            const bad = random() < 0.05 + r.rally * 0.022 + abs(o) * 0.16;
            this.send(
              r,
              b.x,
              clamp(b.y, 0.3, 1.3),
              -4.7,
              bad ? (random() < 0.5 ? -1 : 1) * (3 + random()) : clamp((random() - 0.5) * 5 - r.x * 0.25, -2.25, 2.25),
              2 + random() * 1.8,
              0.84 - min(0.2, r.rally * 0.014) - (r.us > 4 ? 0.05 : 0)
            );
          } else if (b.z < -5.4) this.point(r, !!b.bn, b.bn ? 'Point for you!' : 'Out! Point for them');
        }
        if (b.y < -1.6) {
          b.y = -1.6;
          b.vy *= -0.6;
        }
      }
    {
      const t = b && b.mine && r.st == 'play' ? b.x + b.vx * max(0, (-4.7 - b.z) / b.vz) : 0,
        v = 3.1 + min(1.6, r.them > r.us ? 0 : (r.us - r.them) * 0.4);
      r.ax += clamp(clamp(t, -3.4, 3.4) - r.ax, -v * dt, v * dt);
    }
    if (r.st == 'after' && r.tm > 1.2 && !r.done) {
      if (r.us >= 7 || r.them >= 7) {
        const w = r.us > r.them;
        pay(r.us * 4);
        showResult({
          k: 'ttennis',
          n: max(1, 10 + r.us - r.them),
          title: w ? 'You won ' + r.us + ' : ' + r.them + '!' : 'They won ' + r.them + ' : ' + r.us,
          stars: w ? (r.us - r.them > 3 ? 3 : 2) : r.us > 3 ? 1 : 0,
          lines: ['+' + r.us * 4 + ' coins'],
          unit: ' points'
        });
      } else this.serve(r);
    }
    r.sw1 = max(0, (r.sw1 || 0) - dt * 5);
    r.sw2 = max(0, (r.sw2 || 0) - dt * 5);
    const y1 = b && !b.mine ? clamp(b.y, 0.25, 1.2) : 0.5;
    r.by = lerp(r.by || 0.5, y1, ease(dt, 9));
    r.b1.g.position.set(r.x, r.by, 4.95 - r.sw1 * 0.7);
    r.b1.g.rotation.set(-0.25 - r.sw1 * 0.7, 0, -r.x * 0.13);
    r.b2.g.position.set(r.ax, 0.6, -4.95 + r.sw2 * 0.7);
    r.b2.g.rotation.set(0.2 + r.sw2 * 0.7, 0, r.ax * 0.1);
    r.foe.g.position.set(r.ax + 0.55, -1.6, -6);
    r.foe.a.gait = b && b.mine ? 0.5 : 0;
    r.foe.a.ph = clock * 9;
    r.foe.a.hold = 1;
    r.foe.g.scale.setScalar(1.35);
    r.ball.g.visible = !!b;
    if (b) r.ball.g.position.set(b.x, b.y, b.z);
    arena(r, dt);
    const D = vw < vh ? 1.35 : 1;
    film(r, dt, r.x * 0.2, 4.4 * D, 5 + 4.4 * D, r.x * 0.06, -0.3, -0.6, 6, 46);
    sunAt(r.scene, 0, 0, 0, 12);
  },
  bot(r) {
    const b = r.b;
    if (b && !b.mine) {
      const t = b.x + b.vx * max(0, (4.7 - b.z) / b.vz);
      r.mx = clamp(t + (r.rally % 2 ? 0.45 : -0.45), -3.6, 3.6);
    }
  },
  hud(r) {
    return { v: r.us, s: 'They have ' + r.them + ' · first to seven' };
  },
  pose: STILL,
  end: leaveSport
};

/* a car race: three laps against five others */
const LAP = [
  [0, 62, 0],
  [46, 63, 0],
  [80, 44, 2],
  [83, 8, 5],
  [56, -10, 6],
  [66, -44, 4],
  [38, -68, 1],
  [6, -52, 0],
  [-2, -22, 0],
  [-34, -12, 1],
  [-44, -46, 3],
  [-80, -48, 4],
  [-94, -12, 2],
  [-68, 14, 0],
  [-80, 48, 0],
  [-42, 64, 0]
];
GAMES.race = {
  n: 'Car race',
  room: 1,
  pad: ['Go', 'Brake', 'Left', 'Right', 0],
  fire: ['boost', 'Turbo'],
  unit: 'km/h',
  acts: ['far6'],
  tip: [
    'Up is go, down is brake, left and right steer. Space is turbo: yellow arrows on the road fill it up. Three laps!',
    'Hold Go and steer. Turbo makes you faster: the yellow arrows on the road fill it up. Three laps!'
  ],
  ACTS: {
    far6: [
      'eye',
      'Other view',
      (b, r) => {
        r.zoom = ((r.zoom || 0) + 1) % 3;
      }
    ]
  },
  start(r) {
    r.scene = room('#bfe6ff');
    skyIn(r, '#2f8fe6', '#cdeaff', 0.0028, { n: 14, d: 190, y: 50, land: '#7fce60' });
    document.body.classList.add('inside', 'play3');
    const cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t),
      N = LAP.length,
      F = [];
    for (let i = 0; i < N; i++)
      for (let j = 0; j < 22; j++) {
        const q = o => LAP[(i + o + N) % N],
          t = j / 22;
        F.push([0, 1, 2].map(n => cr(q(-1)[n], q(0)[n], q(1)[n], q(2)[n], t)));
      }
    const P = [];
    let L = 0;
    for (let i = 0; i < F.length; i++) {
      const a = F[i],
        b = F[(i + 1) % F.length],
        l = hypot(b[0] - a[0], b[1] - a[1]);
      P.push({ x: a[0], z: a[1], y: max(0, a[2]) + 0.25, dx: (b[0] - a[0]) / l, dz: (b[1] - a[1]) / l, u: L, l });
      L += l;
    }
    r.P3 = P;
    r.L = L;
    const at = (r.at = (u, i0 = 0) => {
      u = ((u % L) + L) % L;
      let lo = 0,
        hi = P.length - 1;
      while (lo < hi) {
        const m = (lo + hi + 1) >> 1;
        if (P[m].u <= u) lo = m;
        else hi = m - 1;
      }
      const a = P[lo],
        b = P[(lo + 1) % P.length],
        t = (u - a.u) / a.l;
      let dx = lerp(a.dx, b.dx, t),
        dz = lerp(a.dz, b.dz, t);
      const n = hypot(dx, dz);
      return { x: lerp(a.x, b.x, t), z: lerp(a.z, b.z, t), y: lerp(a.y, b.y, t), dx: dx / n, dz: dz / n, i: lo, k: (b.y - a.y) / a.l };
    });
    const Q = [...P, P[0]],
      q = rng(5);
    addToy(r, (k, a) => {
      for (let i = 0; i + 1 < Q.length; i++) {
        const S2 = [Q[i], Q[i + 1]];
        k.strip(S2, -8.6, 8.6, -8, -0.12, i % 2 ? '#d9b27c' : '#cfa56c');
        k.strip(S2, -7, 7, -0.12, 0, i % 2 ? '#5d6474' : '#626a7b');
        for (const s of [-1, 1]) k.strip(S2, s * 7 - 0.45, s * 7 + 0.45, -0.1, 0.1, i % 2 ? 'red' : 'white');
        if (i % 3 == 0) k.strip(S2, -0.14, 0.14, 0, 0.03, 'white');
      }
    }).g.traverse(m => {
      m.frustumCulled = false;
    });
    r.pads = [0.09, 0.24, 0.37, 0.52, 0.66, 0.83].map((f, i) => ({ u: f * L, s: [-3, 3, 0, -3.4, 3.2, 0][i] }));
    r.coins3 = [];
    for (let i = 0; i < 40; i++) {
      const u = (L * (i + 0.5)) / 40,
        s = sin(i * 1.9) * 4.4;
      if (r.pads.some(p => abs(p.u - u) < 9)) continue;
      const o = at(u),
        g = addToy(r, k =>
          k.on('b', () => {
            k.at(0, 0, 0, () => k.cyl(0.55, 0.16, 0, -0.08, 0, 'gold', { n: 18 }), 0, PI / 2);
          })
        );
      g.g.position.set(o.x - o.dz * s, o.y + 1, o.z + o.dx * s);
      r.coins3.push({ u, s, g });
    }
    addToy(r, (k, a) => {
      for (const p of r.pads) {
        const o = at(p.u);
        k.at(
          o.x - o.dz * p.s,
          o.y + 0.02,
          o.z + o.dx * p.s,
          () =>
            k.on('b', () => {
              for (let j = -1; j < 2; j++)
                k.at(
                  0,
                  0,
                  j * 1.5,
                  () =>
                    k.ext(
                      [
                        [-1.5, 0],
                        [0, 1.2],
                        [1.5, 0],
                        [1.5, -0.6],
                        [0, 0.6],
                        [-1.5, -0.6]
                      ],
                      0.04,
                      0,
                      0,
                      0,
                      'yellow'
                    ),
                  0,
                  PI / 2
                );
            }),
          atan2(o.dx, o.dz)
        );
      }
      const s0 = at(0);
      k.at(
        s0.x,
        s0.y,
        s0.z,
        () => {
          for (let i = 0; i < 14; i++)
            for (let j = 0; j < 3; j++) k.box(0.98, 0.03, 0.98, i - 6.5, 0.01, j - 1, (i + j) % 2 ? INK : 'white', 0.005);
          arch(k, 17, 8, 1, 1.4, ['red', 'white'], 11);
          k.at(0, 9.3, -0.9, () => plateOn(k, 'GO GO GO'), PI, 0, 0, 5);
        },
        atan2(s0.dx, s0.dz)
      );
    });
    const T9 = [[], [], [], []],
      far = (x, z, d) => P.every(p => hypot(p.x - x, p.z - z) > d);
    for (let i = 0; i < 340; i++) {
      const x = (q() - 0.5) * 300,
        z = (q() - 0.5) * 250;
      if (far(x, z, 13)) T9[i % 4].push([x, 0, z, 1.5 + q() * 1.7, q() * 6]);
    }
    r.scene.add(
      crowd((k, a) => tree(k, a, 0, 0, 0, 1), T9[0]),
      crowd((k, a) => pine(k, a, 0, 0, 0, 1), T9[1]),
      crowd((k, a) => tree(k, a, 0, 0, 0, 1), T9[2]),
      crowd(k => {
        k.blob(1, 0.85, 0.85, 0, 0.45, 0, '#aab1be', { e: 0.6, f: 0.7, n: 10, m: 7 });
        k.blob(0.6, 0.5, 0.6, 0.7, 0.2, 0.4, '#9aa3b2', { e: 0.6, f: 0.7, n: 9, m: 6 });
      }, T9[3])
    );
    addToy(r, (k, a) => {
      k.at(18, 0, 82, () => {
        for (let i = 0; i < 4; i++) k.box(58, 1, 1.8, 0, i * 0.95, i * 1.75, ['#4a7fe0', '#e8ecf5'][i % 2], 0.05);
        for (let i = 0; i < 112; i++)
          if (i % 7) person2(k, -27 + (i % 28) * 2, 1 + ((i / 28) | 0) * 0.95, ((i / 28) | 0) * 1.75, i, PI, 1.2);
      });
      for (const [x, z, c] of [
        [20, 14, 'hot'],
        [-20, 36, 'yellow'],
        [-62, -26, 'sky'],
        [30, -34, 'lime']
      ])
        a.move(
          x,
          22,
          z,
          g => {
            g.blob(5, 5.6, 5, 0, 5, 0, c, { n: 20, m: 14 });
            g.lathe(
              [
                [1.1, -3.4],
                [1.3, -1.8]
              ],
              'brown',
              10
            );
            for (const s of [-1, 1]) for (const t of [-1, 1]) g.rod([s, -1.8, t], [s * 2.6, 0.6, t * 2.6], 0.06, 'white', 4);
          },
          (g, t) => {
            g.position.y = 22 + sin(t * 0.5 + x) * 1.6;
          }
        );
    });
    r.K = ['blue', 'yellow', 'green', 'purple', 'orange'].map((c, i) => ({
      u: 6 + i * 5.5,
      s: i % 2 ? 3 : -3,
      base: 25.2 + i * 0.85,
      ph: i * 1.7,
      v: 0,
      t: addToy(r, (k, a) => {
        a.driver = 1;
        VEH.sport.make(k, a, c);
      })
    }));
    const o = at(-3);
    r.b = {
      x: o.x - o.dz * 2.4,
      z: o.z + o.dx * 2.4,
      y: o.y,
      yaw: atan2(-o.dx, -o.dz),
      v: 0,
      st: 0,
      u: -3,
      s: 0,
      t: addToy(r, (k, a) => {
        a.driver = 1;
        VEH.sport.make(k, a, 'red');
      })
    };
    r.p = new THREE.Vector3(o.x, 0, o.z);
    r.go = 3.4;
    r.t9 = 0;
    r.tur = 1;
    r.got = 0;
    r.cy = r.b.yaw;
    tell('Ready...');
  },
  fireDown(r) {
    if (r.tur > 0.1) sfx.whoosh();
  },
  step(r, dt) {
    const b = r.b,
      q = inPut(r);
    if (r.go > 0) {
      const g0 = ceil(r.go);
      r.go -= dt;
      if (ceil(r.go) != g0) {
        sfx.tone(r.go > 0 ? 440 : 880, 0, 0, 0.25, 0.3);
        tell(r.go > 0 ? String(ceil(r.go)) : 'GO!');
      }
    } else if (!r.done) r.t9 += dt;
    const run = r.go <= 0,
      fast = held.fire && r.tur > 0 && run && !r.done;
    r.tur = clamp(r.tur - (fast ? dt * 0.42 : 0), 0, 1);
    r.bst = max(0, (r.bst || 0) - dt);
    const off = abs(b.s) > 7.6,
      top = (off ? 13 : 29.5) * (fast || r.bst ? 1.38 : 1);
    const y = run && !r.done ? q.y : 0;
    if (run) b.v += (y > 0 ? (top - b.v) * (fast || r.bst ? 1.5 : 0.72) : y < 0 ? (b.v > 0 ? -34 : -12) : -b.v * (r.done ? 0.8 : 0.4)) * dt;
    if (b.v > top) b.v -= (b.v - top) * dt * 2.4;
    b.v = max(b.v, -7);
    b.st = lerp(b.st, r.done ? 0 : q.x, ease(dt, 7));
    b.yaw -= b.st * dt * 2.05 * clamp(b.v / 9, -1, 1) * (1 - min(0.42, abs(b.v) * 0.011));
    b.x -= sin(b.yaw) * b.v * dt;
    b.z -= cos(b.yaw) * b.v * dt;
    {
      const P = r.P3;
      let bi = b.i || 0,
        bd = 1e9;
      if (b.i == null)
        P.forEach((p, i) => {
          const d = hypot(p.x - b.x, p.z - b.z);
          if (d < bd) {
            bd = d;
            bi = i;
          }
        });
      else
        for (let j = -14; j <= 14; j++) {
          const i = (b.i + j + P.length) % P.length,
            d = hypot(P[i].x - b.x, P[i].z - b.z);
          if (d < bd) {
            bd = d;
            bi = i;
          }
        }
      b.i = bi;
      const p = P[bi],
        ax = b.x - p.x,
        az = b.z - p.z,
        f = ax * p.dx + az * p.dz,
        u = p.u + f;
      b.s = -ax * p.dz + az * p.dx;
      let du = u - (((b.u % r.L) + r.L) % r.L);
      du -= round(du / r.L) * r.L;
      if (abs(du) < 30) b.u += du;
      if (abs(b.s) > 11.5) {
        const k = (abs(b.s) - 11.5) * Math.sign(b.s);
        b.x += p.dz * k;
        b.z -= p.dx * k;
        b.v *= 1 - dt * 2;
      }
      const o = r.at(b.u);
      b.y = abs(b.s) > 8.4 ? lerp(b.y, 0, ease(dt, 6)) : lerp(b.y, o.y, ease(dt, 14));
      b.pi = lerp(b.pi || 0, atan2(o.k * (-sin(b.yaw) * o.dx - cos(b.yaw) * o.dz > 0 ? 1 : -1), 1), ease(dt, 6));
    }
    if (off && b.v > 6 && random() < dt * 20)
      puffs.add(b.x, b.y + 0.3, b.z, (random() - 0.5) * 3, 2, (random() - 0.5) * 3, 0.5, 0.7, '#d9b27c');
    for (const p of r.pads) {
      let d = (((b.u - p.u) % r.L) + r.L) % r.L;
      if (d < 3 && abs(b.s - p.s) < 2.2 && run && !r.bst) {
        r.bst = 1.1;
        r.tur = min(1, r.tur + 0.35);
        sfx.whoosh();
        burst(b.x, b.y + 1, b.z, 10, 5, 3);
      }
    }
    for (const c of r.coins3) {
      c.g.g.rotation.y += dt * 3;
      if (c.off) {
        c.off -= dt;
        c.g.g.visible = c.off <= 0;
        if (c.off <= 0) c.off = 0;
        continue;
      }
      const d = (((b.u - c.u) % r.L) + r.L) % r.L;
      if ((d < 2 || d > r.L - 2) && abs(b.s - c.s) < 1.7) {
        c.off = 14;
        c.g.g.visible = false;
        r.got++;
        pay(1);
        r.tur = min(1, r.tur + 0.06);
        sfx.note2(r.got % 9, 0);
      }
    }
    for (const k of r.K) {
      const o = r.at(k.u + 9),
        a = r.at(k.u),
        bend = 1 - (a.dx * o.dx + a.dz * o.dz),
        want = run ? k.base * (1 - min(0.3, bend * 2.4)) * (1 + clamp((b.u - k.u) * 0.0032, -0.14, 0.13)) : 0;
      k.v += (want - k.v) * ease(dt, k.end ? 0.8 : 1.1);
      k.u += k.v * dt;
      let s = k.s + sin(k.u * 0.022 + k.ph) * 2;
      if (abs(b.u - k.u) < 5 && abs(b.s - s) < 2.2) {
        const w = b.s > s ? 1 : -1;
        k.s -= w * dt * 3;
        if (abs(b.u - k.u) < 3.4 && abs(b.s - s) < 1.9) {
          const g = r.at(b.u);
          b.x += -g.dz * w * dt * 5;
          b.z += g.dx * w * dt * 5;
          if (b.u < k.u && b.v > k.v) b.v = lerp(b.v, k.v, 0.2);
          if (!r.bump || clock - r.bump > 0.6) {
            r.bump = clock;
            sfx.hiss(500, 250, 0, 0.1, 0.4, 1);
          }
        }
      }
      k.s = clamp(k.s, -4.4, 4.4);
      s = clamp(s, -5.8, 5.8);
      const g = k.t.g;
      g.position.set(a.x - a.dz * s, a.y, a.z + a.dx * s);
      g.rotation.set(-atan2(a.k, 1), atan2(a.dx, a.dz), 0);
      if (k.t.a.wheels) for (const w of k.t.a.wheels) w.rotation.x += k.v * dt * 2;
      k.t.tick(dt);
      if (k.u > r.L * 3 && !k.end) k.end = r.t9;
    }
    const place = 1 + r.K.filter(k => k.u > b.u).length;
    r.place = place;
    const lap = clamp(floor(b.u / r.L) + 1, 1, 3);
    if (lap != r.lap) {
      if (r.lap) {
        tell(lap == 3 ? 'Last lap!' : 'Lap ' + lap);
        sfx.bell();
      }
      r.lap = lap;
    }
    if (b.u > r.L * 3 && !r.done) {
      const n = 1 + r.K.filter(k => k.end).length;
      pay([0, 60, 40, 25, 15, 10, 5][n]);
      r.score = n;
      r.p.set(b.x, b.y, b.z);
      sfx.cheer();
      showResult({
        k: 'race',
        n: max(1, round(3000 - r.t9 * 10)),
        title: ['', 'First place!', 'Second place!', 'Third place!', 'Fourth place', 'Fifth place', 'Sixth place'][n],
        stars: n == 1 ? 3 : n < 4 ? 2 : n < 6 ? 1 : 0,
        lines: [r.t9.toFixed(1) + ' seconds, ' + r.got + ' coins on the road', '+' + [0, 60, 40, 25, 15, 10, 5][n] + ' coins'],
        unit: ' points'
      });
    }
    const g = b.t.g;
    g.position.set(b.x, b.y, b.z);
    g.rotation.set(-(b.pi || 0), b.yaw + PI, b.st * clamp(b.v, 0, 20) * 0.008);
    if (b.t.a.wheels)
      for (const w of b.t.a.wheels) {
        w.rotation.order = 'YXZ';
        w.rotation.y = w.position.z > 0 ? -b.st * 0.4 : 0;
        w.rotation.x += b.v * dt * 2;
      }
    if (fast || r.bst)
      for (const s of [-1, 1])
        puffs.add(
          b.x + sin(b.yaw) * 2.3 + cos(b.yaw) * s * 0.4,
          b.y + 0.5,
          b.z + cos(b.yaw) * 2.3 - sin(b.yaw) * s * 0.4,
          0,
          0.6,
          0,
          0.26,
          0.25,
          random() < 0.5 ? 'orange' : 'yellow'
        );
    for (const t of r.toys) if (t != b.t && !r.K.some(k => k.t == t)) t.tick(dt);
    r.p.set(b.x, b.y, b.z);
    const e0 = b.yaw - r.cy,
      e = e0 - round(e0 / 2 / PI) * 2 * PI;
    r.cy += e * ease(dt, 6);
    const z = [1, 1.6, 0.02][r.zoom || 0],
      D = 7.6 * z * (vw < vh ? 1.2 : 1),
      sx = -sin(r.cy),
      sz = -cos(r.cy);
    g.visible = z > 0.1;
    if (z > 0.1)
      film(
        r,
        dt,
        b.x - sx * D,
        b.y + 2 + D * 0.21,
        b.z - sz * D,
        b.x + sx * 6,
        b.y + 1.1,
        b.z + sz * 6,
        16,
        58 + clamp(b.v - 24, 0, 16) * 0.8
      );
    else film(r, dt, b.x + sx * 0.6, b.y + 1.35, b.z + sz * 0.6, b.x + sx * 12, b.y + 1.1, b.z + sz * 12, 40, 66);
    sunAt(r.scene, b.x + sx * 14, b.y, b.z + sz * 14, 34);
  },
  bot(r, H) {
    const b = r.b,
      o = r.at(b.u + 8 + b.v * 0.35),
      e0 = atan2(-(o.x - b.x), -(o.z - b.z)) - b.yaw,
      e = e0 - round(e0 / 2 / PI) * 2 * PI;
    H.up = 1;
    H.left = e > 0.05 ? 1 : 0;
    H.right = e < -0.05 ? 1 : 0;
    H.fire = abs(e) < 0.1 && r.tur > 0.2 ? 1 : 0;
  },
  hud(r) {
    return {
      v: r.b.v,
      s: 'Place ' + (r.place || 6) + ' of 6 · lap ' + (r.lap || 1) + ' of 3',
      bars: [{ n: 'Turbo', v: r.tur, c: '#ff8a1f' }]
    };
  },
  pose: STILL,
  end: leaveSport
};
