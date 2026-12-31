/* ----- My farm: plough, sow, water, harvest, look after the animals, drive the tractor. It is saved and grows on while you are away ----- */
const CROPS = {
  wheat: ['Wheat', 2, 16, 5],
  carrot: ['Carrots', 3, 26, 8],
  corn: ['Corn', 5, 40, 13],
  sun: ['Sunflowers', 6, 55, 17],
  tomato: ['Tomatoes', 8, 75, 23],
  berry: ['Strawberries', 10, 100, 30],
  pumpkin: ['Pumpkins', 14, 140, 43],
  melon: ['Melons', 20, 200, 66]
};
const PETS3 = {
  hen: ['Hen', 25, 14, 4, 'egg', 8],
  duck: ['Duck', 30, 20, 6, 'egg', 6],
  sheep: ['Sheep', 60, 32, 12, 'wool', 5],
  cow: ['Cow', 90, 40, 18, 'milk', 4]
};
function cropAt(k, id, g) {
  // nine plants in one bed; g is how grown they are
  const G1 = '#5fbf4a',
    G2 = '#3f9e36',
    big = id == 'pumpkin' || id == 'melon',
    n = big ? 2 : 3,
    d = big ? 1 : 0.64,
    h = 0.25 + g * 0.75;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const q = ((i * 7 + j * 5) % 4) * 0.06,
        s = h * (1 + q);
      k.at((i - (n - 1) / 2) * d, 0.34, (j - (n - 1) / 2) * d, () => {
        if (g < 0.12) {
          for (const t of [-1, 1]) k.blob(0.1, 0.05, 0.06, t * 0.08, 0.1, 0, '#8fdc5a', { n: 7, m: 4 });
          return;
        }
        if (id == 'wheat') {
          const c = g > 0.95 ? '#f2c33d' : mix(G1, '#f2c33d', g * 0.6);
          for (const t of [-0.12, 0, 0.12]) {
            k.rod([t, 0, 0], [t * 1.4, 0.85 * s, 0.04], 0.025, c, 4);
            k.blob(0.055, 0.17 * s, 0.055, t * 1.4, 0.95 * s, 0.04, c, { n: 6, m: 5 });
          }
        } else if (id == 'carrot') {
          k.at(0, -0.05, 0, () =>
            k.lathe(
              [
                [0.02, -0.1],
                [0.12 * s, 0.06],
                [0.1 * s, 0.12],
                [0, 0.15]
              ],
              'orange',
              8
            )
          );
          for (let t = 0; t < 5; t++)
            k.at(
              0,
              0.08,
              0,
              () =>
                k.lathe(
                  [
                    [0.045, 0],
                    [0.02, 0.3 * s],
                    [0, 0.5 * s]
                  ],
                  t % 2 ? G1 : G2,
                  5
                ),
              t * 1.26,
              0.5
            );
        } else if (id == 'corn') {
          k.rod([0, 0, 0], [0, 1.7 * s, 0], 0.05, G2, 5);
          for (let t = 0; t < 4; t++)
            k.at(0, 0.4 * s + t * 0.28 * s, 0, () => k.blob(0.05, 0.05, 0.36 * s, 0, 0.1, 0.26 * s, G1, { n: 7, m: 4 }), t * 1.9, -0.5);
          if (g > 0.6)
            for (const t of [0, 2.4])
              k.at(
                0,
                0.85 * s,
                0,
                () => {
                  k.blob(0.1, 0.24, 0.1, 0, 0.1, 0.15, '#ffd23b', { n: 9, m: 7 });
                  k.blob(0.1, 0.15, 0.1, 0, -0.02, 0.15, '#8fdc5a', { n: 8, m: 5 });
                },
                t
              );
        } else if (id == 'sun') {
          k.rod([0, 0, 0], [0, 1.5 * s, 0], 0.05, G2, 5);
          for (const t of [-1, 1]) k.blob(0.24, 0.05, 0.13, t * 0.2, 0.7 * s, 0, G1, { n: 8, m: 4 });
          if (g > 0.5)
            k.at(
              0,
              1.55 * s,
              0.06,
              () => {
                k.lathe(
                  [
                    [0.34 * s, 0],
                    [0.3 * s, 0.05],
                    [0, 0.06]
                  ],
                  '#ffc928',
                  12
                );
                k.lathe(
                  [
                    [0.17 * s, 0.05],
                    [0.14 * s, 0.1],
                    [0, 0.11]
                  ],
                  '#7a4a22',
                  10
                );
              },
              0,
              1.15
            );
        } else if (id == 'tomato') {
          k.rod([0, 0, 0], [0, 1.15 * s, 0], 0.03, '#a9743f', 4);
          k.blob(0.26 * s, 0.46 * s, 0.26 * s, 0, 0.56 * s, 0, G2, { e: 0.8, n: 9, m: 7 });
          if (g > 0.55)
            for (let t = 0; t < 5; t++)
              k.ball(0.1, cos(t * 1.26 + i) * 0.24, 0.3 + t * 0.13, sin(t * 1.26 + i) * 0.24, g > 0.95 ? 'red' : '#c9d64a', 8);
        } else if (id == 'berry') {
          k.blob(0.28 * s, 0.2 * s, 0.28 * s, 0, 0.18 * s, 0, G1, { e: 0.8, n: 9, m: 6 });
          if (g > 0.55)
            for (let t = 0; t < 4; t++)
              k.at(cos(t * 1.57 + j) * 0.24, 0.2, sin(t * 1.57 + j) * 0.24, () => {
                k.lathe(
                  [
                    [0, -0.13],
                    [0.09, 0.02],
                    [0.07, 0.08],
                    [0, 0.1]
                  ],
                  g > 0.95 ? '#ee2b4a' : '#f3d9a0',
                  8,
                  1
                );
                k.ball(0.04, 0, 0.1, 0, G2, 5);
              });
        } else if (id == 'pumpkin') {
          const u = 0.42 * (0.3 + g * 0.7);
          k.pipe(
            [
              [-0.4, 0.05, 0.1],
              [0, 0.16, -0.1],
              [0.36, 0.06, 0.2]
            ],
            0.03,
            G2,
            4
          );
          for (let t = 0; t < 6; t++)
            k.blob(
              u * 0.42,
              u * 0.7,
              u * 0.5,
              cos(t * 1.05) * u * 0.5,
              u * 0.66,
              sin(t * 1.05) * u * 0.5,
              g > 0.95 ? '#f28a1f' : '#9dbb3f',
              { n: 8, m: 6 }
            );
          k.rod([0, u * 1.2, 0], [0.05, u * 1.6, 0.03], 0.05, G2, 5);
        } else {
          const u = 0.46 * (0.3 + g * 0.7);
          k.pipe(
            [
              [-0.4, 0.05, -0.2],
              [0, 0.14, 0.1],
              [0.4, 0.06, 0]
            ],
            0.03,
            G2,
            4
          );
          k.blob(u * 1.15, u * 0.8, u * 0.85, 0, u * 0.76, 0, g > 0.95 ? '#2f9a45' : '#7fc45a', { n: 14, m: 9 });
          for (const t of [-0.5, 0, 0.5])
            k.at(u * t, u * 0.76, 0, () => k.ring(u * (0.84 - abs(t) * 0.25), 0.02, 0, 0, 0, '#cdeb8a', { n: 14, m: 4 }), PI / 2);
        }
      });
    }
}
const hen3 = (k, c = 'white') => {
  k.blob(0.3, 0.3, 0.4, 0, 0.5, 0, c, { n: 12, m: 8 });
  k.blob(0.2, 0.28, 0.14, 0, 0.72, -0.4, c, { n: 9, m: 6 });
  k.ball(0.2, 0, 0.92, 0.26, c, 10);
  k.at(
    0,
    0.9,
    0.44,
    () =>
      k.lathe(
        [
          [0.06, 0],
          [0, 0.16]
        ],
        'orange',
        6
      ),
    0,
    PI / 2
  );
  for (let i = 0; i < 3; i++) k.ball(0.07, 0, 1.12 - i * 0.02, 0.32 - i * 0.1, 'red', 6);
  k.ball(0.055, 0, 0.78, 0.42, 'red', 6);
  for (const s of [-1, 1]) {
    k.ball(0.035, s * 0.11, 0.98, 0.4, INK, 6);
    k.blob(0.08, 0.18, 0.24, s * 0.29, 0.54, -0.04, mix(C[c] || c, 'black', 0.08), { n: 8, m: 5 });
    k.rod([s * 0.11, 0.25, 0], [s * 0.11, 0, 0.03], 0.03, 'orange', 4);
  }
};
const tractor3 = (k, a) => {
  k.box(1.1, 0.8, 1.9, 0, 0.8, 0.75, 'red', 0.12);
  k.box(0.8, 0.5, 0.1, 0, 0.95, 1.7, INK, 0.03);
  k.box(1.5, 0.3, 1.5, 0, 0.7, -0.7, 'red', 0.08);
  for (const s of [-1, 1]) {
    k.on('b', () => k.ball(0.13, s * 0.36, 1.35, 1.72, '#fff4c8', 8));
    k.box(0.4, 0.14, 1.3, s * 0.95, 1.62, -0.85, 'red', 0.05);
    for (const z of [-1.3, -0.1]) k.rod([s * 0.62, 0.9, z], [s * 0.56, 2.5, z], 0.06, INK, 6);
  }
  k.box(1.5, 0.14, 1.6, 0, 2.5, -0.7, 'yellow', 0.05);
  k.at(0.4, 1.6, 1.1, () => k.cyl(0.07, 0.8, 0, 0, 0, INK, { n: 8 }));
  person2(k, 0, 1, -0.75, 2, 0, 0.95);
  a.wheels = [];
  for (const [x, z, r, w] of [
    [-0.95, -0.85, 0.82, 0.5],
    [0.95, -0.85, 0.82, 0.5],
    [-0.66, 1.15, 0.46, 0.34],
    [0.66, 1.15, 0.46, 0.34]
  ])
    a.wheels.push(
      a.move(x, r, z, g => {
        g.at(
          0,
          0,
          0,
          () => {
            g.lathe(
              [
                [0, -w / 2],
                [r - 0.1, -w / 2],
                [r, -w / 2 + 0.1],
                [r, w / 2 - 0.1],
                [r - 0.1, w / 2],
                [0, w / 2]
              ],
              '#23252f',
              18
            );
            for (const s of [-1, 1])
              g.at(
                0,
                (s * w) / 2,
                0,
                () =>
                  g.lathe(
                    [
                      [r * 0.56, 0],
                      [r * 0.5, 0.05],
                      [0, 0.06]
                    ],
                    'yellow',
                    12
                  ),
                0,
                s < 0 ? PI : 0
              );
          },
          0,
          0,
          PI / 2
        );
        for (let i = 0; i < 12; i++) g.at(0, 0, 0, () => g.box(w + 0.02, 0.1, 0.16, 0, r - 0.06, 0, '#33363f', 0.02), 0, (i * PI) / 6);
      })
    );
  k.box(1.9, 0.12, 0.2, 0, 0.42, -1.9, 'steel', 0.03);
  for (let i = 0; i < 5; i++)
    k.at(
      (i - 2) * 0.42,
      0.42,
      -1.95,
      () =>
        k.lathe(
          [
            [0.07, 0],
            [0, 0.42]
          ],
          'steel',
          6
        ),
      0,
      PI
    );
};
GAMES.farm = {
  n: 'My farm',
  room: 1,
  unit: 'coins',
  raw: 1,
  get pad() {
    return ride && ride.drive ? ['Go', 'Back', 'Left', 'Right', 0] : undefined;
  },
  acts: ['tract', 'rain', 'cutall'],
  tip: [
    'Click a bed: plough, sow, water, harvest, one after the other. Hold and drag over many beds. Click the animals to feed them.',
    'Tap a bed: plough, sow, water, harvest, one after the other. Drag over many beds at once. Tap the animals to feed them.'
  ],
  ACTS: {
    tract: [
      'wheel',
      'Tractor',
      (b, r) => {
        r.drive = !r.drive;
        r.T.v = 0;
        if (r.drive) tell('Drive over the beds, the tractor does the work');
        $('#shop').hidden = r.drive;
        document.body.classList.toggle('yard', !r.drive);
        hudFor();
      }
    ],
    rain: [
      'down',
      'Rain',
      (b, r) => {
        if (r.wet > 0) return;
        if (r.lastR && clock - r.lastR < 20) return tell('The cloud needs a rest');
        r.lastR = clock;
        r.wet = 4;
        sfx.hiss(1800, 1400, 0, 3.4, 0.25, 0.4);
        tell('Rain!');
      }
    ],
    cutall: [
      'tick',
      'Harvest all',
      (b, r) => {
        let n = 0;
        for (const p of r.B)
          if (GAMES.farm.next(r, p) == 'cut') {
            GAMES.farm.act(r, p, 'cut');
            n++;
          }
        for (const a of r.A)
          if (a.st == 'ready') {
            GAMES.farm.pet(r, a);
            n++;
          }
        if (!n) tell('Nothing is ripe yet');
      }
    ]
  },
  start(r) {
    r.scene = room('#bfe6ff');
    document.body.classList.add('inside', 'yard');
    skyIn(r, '#2f8fe6', '#cdeaff', 0.0014, { n: 12, d: 130, y: 40, land: '#79c957' });
    const F = store.get('farm') || {},
      now = Date.now();
    r.B = Array.from({ length: 24 }, (_, i) => {
      const q = (F.b || [])[i];
      return {
        i,
        on: q ? q[0] : i < 12 ? 1 : 0,
        s: q ? q[1] : i < 3 ? 1 : 0,
        c: q && CROPS[q[2]] ? q[2] : '',
        t0: q ? q[3] || 0 : 0,
        key: ''
      };
    });
    if (!F.b) {
      for (const i of [6, 7, 8]) Object.assign(r.B[i], { s: 2, c: 'wheat', t0: now - 14e3 });
      Object.assign(r.B[9], { s: 2, c: 'sun', t0: now - 90e3 });
    }
    r.A = (Array.isArray(F.a) ? F.a : ['hen', 'hen', 'sheep', 'cow'])
      .filter(k => PETS3[k])
      .slice(0, 23)
      .map(k => this.beast(r, k));
    r.seed = CROPS[F.seed] ? F.seed : 'wheat';
    r.sold = F.sold | 0;
    r.p = new THREE.Vector3(0, 1, 0);
    r.T = { t: addToy(r, tractor3), x: 0, z: 0, yaw: 0, v: 0, st: 0 };
    r.wet = 0;
    r.drops = new THREE.InstancedMesh(
      white(k => k.box(0.05, 0.5, 0.05, 0, 0, 0, '#8fd6ff', 0.01)),
      MAT.p,
      160
    );
    r.drops.frustumCulled = false;
    r.scene.add(r.drops);
    r.cloud = addToy(r, k => {
      for (let j = 0; j < 4; j++) {
        const w = 4 - abs(j - 1.4) * 1.1,
          h = 2.4 - abs(j - 1.4) * 0.7;
        k.box(w, h, 3.4, (j - 1.5) * 2.4, 0, (j % 2) * 0.5, '#c5d3e6', 0.4, 1);
        k.studs(2, 2, (j - 1.5) * 2.4, h, 0, '#c5d3e6', 0.36, 0.26);
      }
    });
    this.order(r);
    this.place(r);
    this.wares(r);
  },
  beast(r, k) {
    const c = ['white', 'white', 'tan', 'orange'][(random() * 4) | 0],
      a = {
        k,
        t: addToy(r, q =>
          ({
            hen: () => hen3(q, c),
            duck: () => duck(q, 'yellow', 1.05),
            sheep: () => sheep(q),
            cow: () => cow(q, 'white', ['#2b2e39', '#8a5a33'][(random() * 2) | 0])
          })[k]()
        ),
        x: null,
        st: random() < 0.5 ? 'hungry' : 'busy',
        tm: random() * PETS3[k][2],
        w: 0,
        a: random() * 6,
        v: 0
      };
    return a;
  },
  save(r) {
    store.set('farm', { b: r.B.map(p => [p.on, p.s, p.c, p.t0]), a: r.A.map(a => a.k), seed: r.seed, sold: r.sold });
  },
  order(r) {
    const L = Object.keys(CROPS),
      id = L[(random() * min(L.length, 3 + ((r.sold / 4) | 0))) | 0],
      n = (2 + random() * 3) | 0;
    r.or = { id, n, got: 0, pay: round(CROPS[id][3] * n * 0.8 + 10) };
  },
  // where everything stands; on a tall screen the animals live in front of the beds
  place(r) {
    const tall = (r.tall = vw < vh);
    r.fx = tall ? 0 : -4.6;
    r.fz = tall ? -5 : 0;
    r.pen = tall ? { x: 0, z: 6.4, w: 12.6, d: 6.4 } : { x: 9.4, z: 0, w: 9.6, d: 10.4 };
    for (const p of r.B) {
      p.x = r.fx + ((p.i % 6) - 2.5) * 2.2;
      p.z = r.fz + (((p.i / 6) | 0) - 1.5) * 2.2;
      p.key = '';
    }
    for (const a of r.A) {
      a.x = r.pen.x + (random() - 0.5) * (r.pen.w - 2);
      a.z = r.pen.z + (random() - 0.5) * (r.pen.d - 2);
    }
    r.T.x = tall ? -5.6 : r.fx + 1;
    r.T.z = r.fz + 6.7;
    r.T.yaw = -PI / 2;
    if (r.base) dropToy(r, r.base);
    r.base = addToy(r, (k, a) => {
      k.box(15.4, 0.16, 10.6, r.fx, 0, r.fz, '#dcb880', 0.05);
      const P = r.pen;
      k.box(P.w, 0.1, P.d, P.x, 0, P.z, '#93d66a', 0.04);
      const x0 = P.x - P.w / 2,
        x1 = P.x + P.w / 2,
        z0 = P.z - P.d / 2,
        z1 = P.z + P.d / 2;
      fence(k, x0, z0, x1, z0, 6);
      fence(k, x0, z1, x1, z1, 6);
      fence(k, x0, z0, x0, z1, 6);
      fence(k, x1, z0, x1, z1, 6);
      k.box(2.4, 0.5, 0.8, x1 - 2, 0.05, z0 + 0.9, 'brown', 0.08);
      k.box(2.1, 0.1, 0.5, x1 - 2, 0.5, z0 + 0.9, '#f2c33d', 0.03);
      k.cyl(1.2, 0.16, x0 + 1.8, 0.06, z1 - 1.6, 'grey', { n: 18 });
      k.on('w', () => k.cyl(1, 0.06, x0 + 1.8, 0.2, z1 - 1.6, '#4cc0fa', { n: 18 }));
      const zb = r.fz - 9.8;
      k.at(r.fx + (tall ? -2.5 : 0), 0, zb, () => k.at(0, 0, 0, () => THINGS.barn.make(k, a), 0, 0, 0, 1.15));
      k.at(tall ? 5 : 8, 0, zb - 0.6, () => {
        k.lathe(
          [
            [1.7, 0],
            [1.2, 5]
          ],
          'cream',
          10
        );
        k.lathe(
          [
            [1.35, 5],
            [0, 6.4]
          ],
          'red',
          10
        );
        k.box(0.8, 1.5, 0.2, 0, 0, 1.6, 'brown', 0.04);
        a.move(
          0,
          4.6,
          1.55,
          g => {
            g.cyl(0.24, 0.3, 0, -0.15, 0, 'yellow', { n: 10 });
            for (let i = 0; i < 4; i++)
              g.at(
                0,
                0,
                0,
                () => {
                  g.box(0.12, 3, 0.08, 0, 0.1, 0, 'brown', 0.02);
                  g.box(0.7, 2.3, 0.05, 0.34, 0.7, 0, i % 2 ? 'white' : 'sky', 0.02);
                },
                0,
                0,
                (i * PI) / 2
              );
          },
          (g, t) => {
            g.rotation.z = t * 0.7;
          }
        );
      });
      const q = rng(3);
      for (let i = 0; i < 46; i++) {
        const t = q() * 6.28,
          d = (tall ? 19 : 20) + q() * 26,
          x = cos(t) * d * (tall ? 0.9 : 1.15),
          z = sin(t) * d;
        if (z > 4 && abs(x) < 17) continue;
        (i % 3 ? tree : pine)(k, a, x, 0, z, 1.2 + q() * 0.9);
      }
      for (let i = 0; i < 5; i++)
        k.at(r.fx + 6.5 + (i % 3) * 1.4 - (i > 2 ? -0.7 : 0) - (tall ? 3 : 0), i > 2 ? 1.2 : 0, zb + 1.8, () =>
          k.at(
            0,
            0.62,
            0,
            () => {
              k.lathe(
                [
                  [0, -0.6],
                  [0.6, -0.6],
                  [0.6, 0.6],
                  [0, 0.6]
                ],
                '#f2c33d',
                16
              );
              k.lathe(
                [
                  [0.62, -0.2],
                  [0.62, -0.12]
                ],
                '#d9a52a',
                16
              );
            },
            0,
            PI / 2
          )
        );
      k.at(r.fx - 7.4, 0, r.fz - 4.2, () => {
        k.rod([0, 0, 0], [0, 2, 0], 0.08, 'brown', 6);
        k.rod([-0.8, 1.5, 0], [0.8, 1.5, 0], 0.07, 'brown', 6);
        k.lathe(
          [
            [0.4, 0.75],
            [0.32, 1.5],
            [0.14, 1.7]
          ],
          'blue',
          10
        );
        k.ball(0.28, 0, 2, 0, '#f2dfae', 12);
        k.lathe(
          [
            [0.56, 2.14],
            [0.24, 2.2],
            [0, 2.7]
          ],
          '#c98a3a',
          12
        );
        for (const s of [-1, 1]) k.ball(0.04, s * 0.1, 2.04, 0.26, INK, 5);
      });
    });
    this.tag(r);
  },
  tag(r) {
    for (const p of r.B) {
      const g = this.grown(p),
        st = p.s == 2 ? (p.t0 ? min(4, 1 + floor(g * 3.99)) + (g >= 1 ? 1 : 0) : 0) : -1,
        key = [p.on, p.s, p.c, st].join();
      if (key == p.key) continue;
      p.key = key;
      if (p.t) dropToy(r, p.t);
      p.t = addToy(r, (k, a) => {
        if (!p.on) {
          k.box(2.1, 0.2, 2.1, 0, 0.1, 0, '#6bbf4b', 0.05);
          k.studs(2, 2, 0, 0.3, 0, '#6bbf4b');
          k.rod([0, 0.2, 0], [0, 0.9, 0], 0.07, 'brown', 5);
          k.box(1, 0.6, 0.1, 0, 0.8, 0, 'yellow', 0.04);
          k.at(0, 1.4, 0.06, () => plateOn(k, String(this.land(r))), 0, 0, 0, 0.9);
          return;
        }
        const soil = p.s == 0 ? '#7cc95c' : p.s == 2 && p.t0 ? '#7a4e2d' : '#b27a45';
        k.box(2.12, 0.26, 2.12, 0, 0.1, 0, soil, 0.06);
        if (!p.s) k.studs(2, 2, 0, 0.36, 0, soil, 0.3, 0.14);
        else for (let i = 0; i < 3; i++) k.box(1.96, 0.1, 0.34, 0, 0.33, (i - 1) * 0.64, mix(soil, 'white', 0.09), 0.04);
        if (p.s == 2) k.at(0, 0.06, 0, () => cropAt(k, p.c, p.t0 ? [0, 0.15, 0.4, 0.62, 0.8, 1][st] : 0.05));
        if (p.s == 2 && !p.t0)
          k.at(0.7, 1.2, 0, () =>
            k.on('b', () =>
              k.lathe(
                [
                  [0, -0.2],
                  [0.17, 0.02],
                  [0.1, 0.22],
                  [0, 0.42]
                ],
                'sky',
                9,
                1
              )
            )
          );
      });
      p.t.g.position.set(p.x, 0, p.z);
      p.t.g.scale.setScalar(p.pop ? 0.9 : 1);
    }
  },
  grown(p) {
    return p.s == 2 && p.t0 ? clamp((Date.now() - p.t0) / 1000 / CROPS[p.c][2], 0, 1) : 0;
  },
  land(r) {
    return 15 + 5 * (r.B.filter(p => p.on).length - 12);
  },
  next(r, p) {
    return !p.on ? 'buy' : p.s == 0 ? 'plough' : p.s == 1 ? 'sow' : !p.t0 ? 'water' : this.grown(p) >= 1 ? 'cut' : 'wait';
  },
  act(r, p, a, quiet) {
    const q = CROPS[p.c];
    if (a == 'buy') {
      const c = this.land(r);
      if (coins() < c) return (tell('This land costs ' + c + ' coins'), false);
      pay(-c);
      p.on = 1;
      burst(p.x, 1, p.z, 20, 5, 4);
      sfx.magic();
      tell('New land!');
    } else if (a == 'plough') {
      p.s = 1;
      for (let i = 0; i < 8; i++)
        chips.add(p.x + random() - 0.5, 0.6, p.z + random() - 0.5, (random() - 0.5) * 3, 3, (random() - 0.5) * 3, 0.5, 0.8, '#8a5a33', {
          g: 14,
          grow: 0,
          spin: 5
        });
      sfx.hiss(500, 250, 0, 0.12, 0.4, 1);
    } else if (a == 'sow') {
      const s = CROPS[r.seed];
      if (coins() < s[1]) {
        if (!quiet) tell('You need ' + s[1] + ' coins for these seeds');
        return false;
      }
      pay(-s[1]);
      p.s = 2;
      p.c = r.seed;
      p.t0 = 0;
      sfx.tone(600, 900, 0, 0.06, 0.18, 'triangle');
    } else if (a == 'water') {
      p.t0 = Date.now();
      for (let i = 0; i < 10; i++)
        puffs.add(p.x + (random() - 0.5) * 1.6, 1.6 + random(), p.z + (random() - 0.5) * 1.6, 0, -2, 0, 0.1, 0.5, '#8fd6ff', {
          g: 9,
          grow: 0
        });
      sfx.hiss(1600, 900, 0, 0.16, 0.3, 0.8);
    } else if (a == 'cut') {
      pay(q[3]);
      r.score += q[3];
      r.sold++;
      p.s = 1;
      const c = p.c;
      p.c = '';
      p.t0 = 0;
      burst(p.x, 1.2, p.z, 12, 5, 4);
      sfx.note2(r.sold % 9, 0);
      if (!quiet) tell('+' + q[3] + ' coins');
      this.gave(r, c);
    } else {
      if (!quiet && a == 'wait') tell(q[0] + ': ripe in ' + ceil(q[2] * (1 - this.grown(p))) + ' s');
      return false;
    }
    p.pop = 0.4;
    this.tag(r);
    this.save(r);
    return true;
  },
  gave(r, id) {
    const o = r.or;
    if (o.id != id) return;
    o.got++;
    if (o.got >= o.n) {
      pay(o.pay);
      r.score += o.pay;
      tell('Order done! +' + o.pay + ' coins');
      sfx.cheer();
      burst(0, 4, 0, 60, 10, 8);
      this.order(r);
    }
  },
  pet(r, a) {
    const q = PETS3[a.k];
    if (a.st == 'hungry') {
      a.st = 'busy';
      a.tm = 0;
      a.hop = 1;
      sfx.pop();
      if (a.k == 'cow') sfx.moo();
      else if (a.k == 'duck') sfx.quack();
      else sfx.tone(900, 1200, 0, 0.1, 0.2, 'triangle');
      for (let i = 0; i < 6; i++)
        chips.add(a.x, 1.4, a.z, (random() - 0.5) * 2, 2, (random() - 0.5) * 2, 0.3, 0.8, 'hot', { g: 2, grow: 0 });
    } else if (a.st == 'ready') {
      a.st = 'hungry';
      a.hop = 1;
      pay(q[3]);
      r.score += q[3];
      sfx.bell();
      burst(a.x, 1.8, a.z, 10, 4, 4);
      tell({ egg: 'An egg', wool: 'Soft wool', milk: 'Fresh milk' }[q[4]] + '! +' + q[3] + ' coins');
    } else {
      a.hop = 1;
      tell(q[0] + ' is happy. Come back soon');
    }
    this.bub(r, a);
  },
  bub(r, a) {
    const k3 = a.st == 'busy' ? '' : a.st == 'hungry' ? 'food' : PETS3[a.k][4];
    if (a.bk == k3) return;
    a.bk = k3;
    if (a.b) dropToy(r, a.b);
    a.b = k3
      ? addToy(r, k => {
          k.on('b', () => k.blob(0.44, 0.44, 0.12, 0, 0, -0.14, 'white', { n: 18, m: 9 }));
          if (k3 == 'food')
            for (const t of [-0.1, 0.1]) {
              k.rod([t, -0.24, 0], [t * 1.4, 0.1, 0], 0.025, '#d9a52a', 4);
              k.blob(0.07, 0.16, 0.06, t * 1.4, 0.14, 0, '#f2c33d', { n: 7, m: 5 });
            }
          else if (k3 == 'egg') k.blob(0.17, 0.22, 0.12, 0, 0, 0, '#f6d9b0', { n: 12, m: 8 });
          else if (k3 == 'milk') {
            k.cyl(0.13, 0.3, 0, -0.24, 0, '#e8f4ff', { n: 10 });
            k.cyl(0.07, 0.14, 0, 0.06, 0, 'sky', { n: 9 });
          } else
            for (const [x, y] of [
              [-0.1, 0],
              [0.1, 0],
              [0, 0.1],
              [0, -0.08]
            ])
              k.ball(0.13, x, y, 0, '#e9e2f7', 8);
        })
      : null;
  },
  wares(r) {
    shop('Seeds and animals', [
      ...Object.entries(CROPS).map(([id, q]) => ({
        key: 'Q' + id,
        pic: () =>
          sample(k => {
            k.box(2.1, 0.3, 2.1, 0, 0.05, 0, '#7a4e2d', 0.06);
            cropAt(k, id, 1);
          }),
        o: { az: 0.6, el: 0.5 },
        n: q[0],
        cost: q[1],
        on: r.seed == id,
        f: () => {
          r.seed = id;
          this.save(r);
          this.wares(r);
          tell('Now tap the brown beds to sow ' + q[0].toLowerCase());
        }
      })),
      ...Object.entries(PETS3).map(([id, q]) => ({
        key: 'Z' + id,
        pic: () =>
          sample(k => ({ hen: () => hen3(k), duck: () => duck(k, 'yellow', 1.05), sheep: () => sheep(k), cow: () => cow(k) })[id]()),
        o: { az: 0.8, el: 0.2 },
        n: q[0],
        cost: q[1],
        f: () => {
          if (r.A.filter(a => a.k == id).length >= q[5]) return tell('The meadow is full');
          if (coins() < q[1]) return tell('You need ' + q[1] + ' coins');
          pay(-q[1]);
          const a = this.beast(r, id);
          a.x = r.pen.x;
          a.z = r.pen.z;
          a.hop = 1;
          r.A.push(a);
          sfx.magic();
          burst(a.x, 1, a.z, 20, 5, 4);
          this.save(r);
          this.wares(r);
        }
      }))
    ]);
  },
  at4(r, x, y) {
    const h = hitPlane(x, y, 0, 1, 0, -0.3);
    return h && r.B.find(p => abs(p.x - h.x) < 1.1 && abs(p.z - h.z) < 1.1);
  },
  beastAt(r, x, y) {
    let b = null,
      bd = 46;
    for (const a of r.A) {
      for (const up of [0.7, 2.2]) {
        const [u, v] = screenOf(_g1.set(a.x, up, a.z).clone(), roomCam),
          d = hypot(u - x, v - y);
        if (d < bd) {
          bd = d;
          b = a;
        }
      }
    }
    return b;
  },
  grab(r, x, y) {
    if (r.drive) return false;
    const a = this.beastAt(r, x, y);
    if (a) {
      this.pet(r, a);
      return true;
    }
    const p = this.at4(r, x, y);
    if (!p) return false;
    r.job3 = this.next(r, p);
    r.over3 = p;
    this.act(r, p, r.job3);
    return true;
  },
  move(r, x, y) {
    const p = this.at4(r, x, y);
    if (!p || p == r.over3 || !r.job3) return;
    r.over3 = p;
    if (r.job3 != 'buy' && r.job3 != 'wait' && this.next(r, p) == r.job3) this.act(r, p, r.job3, 1);
  },
  drop(r) {
    r.job3 = r.over3 = null;
  },
  step(r, dt) {
    if (vw < vh != r.tall) this.place(r);
    if ((r.tg = (r.tg || 0) - dt) < 0) {
      r.tg = 0.5;
      this.tag(r);
    }
    for (const p of r.B)
      if (p.pop) {
        p.pop = max(0, p.pop - dt);
        const u = p.pop / 0.4;
        p.t.g.scale.set(1 + sin(u * PI) * 0.08, 1 + sin(u * PI * 2) * 0.22, 1 + sin(u * PI) * 0.08);
      } else if (p.t && p.s == 2 && this.grown(p) >= 1) p.t.g.scale.y = 1 + sin(clock * 3 + p.i) * 0.035;
    const T = r.T,
      q = r.drive ? inPut(r) : { x: 0, y: 0 };
    T.v += ((q.y > 0 ? 6.4 : q.y < 0 ? -3 : 0) - T.v) * ease(dt, 2.4);
    T.st = lerp(T.st, q.x, ease(dt, 6));
    T.yaw -= T.st * dt * 1.7 * clamp(T.v / 3, -1, 1);
    T.x = clamp(T.x - sin(T.yaw) * T.v * dt, -21, 21);
    T.z = clamp(T.z - cos(T.yaw) * T.v * dt, r.fz - 7.4, 17);
    {
      const P = r.pen,
        ax = P.w / 2 + 1.2,
        az = P.d / 2 + 1.2,
        dx = T.x - P.x,
        dz = T.z - P.z;
      if (abs(dx) < ax && abs(dz) < az) {
        if (ax - abs(dx) < az - abs(dz)) T.x = P.x + Math.sign(dx) * ax;
        else T.z = P.z + Math.sign(dz) * az;
        T.v *= 0.8;
      }
    }
    const over = r.drive && r.B.find(p => p.on && abs(p.x - T.x) < 1.1 && abs(p.z - T.z) < 1.1);
    if (over && abs(T.v) > 0.5 && clock > (over.cd || 0)) {
      over.cd = clock + 2.6;
      const n = this.next(r, over);
      if (n != 'wait' && n != 'buy') this.act(r, over, n, 1);
    }
    T.t.g.position.set(T.x, over ? 0.32 : 0.05 + (abs(T.v) > 0.5 ? abs(sin(clock * 16)) * 0.03 : 0), T.z);
    T.t.g.rotation.y = T.yaw + PI;
    T.t.a.wheels.forEach((w, i) => {
      w.rotation.order = 'YXZ';
      w.rotation.x += (T.v * dt) / (i < 2 ? 0.82 : 0.46);
      w.rotation.y = i > 1 ? -T.st * 0.4 : 0;
    });
    if (r.drive && random() < dt * 9)
      puffs.add(T.x - sin(T.yaw) * 1.1 + cos(T.yaw) * 0.4, 2.6, T.z - cos(T.yaw) * 1.1 - sin(T.yaw) * 0.4, 0, 1.6, 0, 0.24, 1, '#8d95a3');
    for (const a of r.A) {
      const P = r.pen,
        big = a.k == 'cow' ? 1.3 : 0.8;
      a.w -= dt;
      if (a.w < 0) {
        a.w = 2 + random() * 5;
        a.to = random() < 0.6 ? { x: P.x + (random() - 0.5) * (P.w - 2.4), z: P.z + (random() - 0.5) * (P.d - 2.4) } : null;
      }
      let v = 0;
      if (a.to) {
        const dx = a.to.x - a.x,
          dz = a.to.z - a.z,
          d = hypot(dx, dz);
        if (d < 0.3) a.to = null;
        else {
          v = a.k == 'cow' ? 0.8 : 1.1;
          a.x += (dx / d) * v * dt;
          a.z += (dz / d) * v * dt;
          const e0 = atan2(dx, dz) - a.a,
            e = e0 - round(e0 / 2 / PI) * 2 * PI;
          a.a += e * ease(dt, 4);
        }
      }
      for (const o of r.A)
        if (o != a) {
          const dx = a.x - o.x,
            dz = a.z - o.z,
            d = hypot(dx, dz);
          if (d < big && d > 0.01) {
            a.x += (dx / d) * dt;
            a.z += (dz / d) * dt;
          }
        }
      a.x = clamp(a.x, P.x - P.w / 2 + 0.8, P.x + P.w / 2 - 0.8);
      a.z = clamp(a.z, P.z - P.d / 2 + 0.8, P.z + P.d / 2 - 0.8);
      if (a.st == 'busy' && (a.tm += dt) > PETS3[a.k][2]) {
        a.st = 'ready';
        a.hop = 1;
      }
      this.bub(r, a);
      a.hop = max(0, (a.hop || 0) - dt * 1.6);
      const g = a.t.g;
      g.position.set(a.x, 0.1 + abs(sin(a.hop * PI * 2)) * 0.7 + (v ? abs(sin(clock * 9 + a.a)) * 0.07 : 0), a.z);
      g.rotation.set(v ? 0 : max(0, sin(clock * 0.7 + a.w)) * 0.12, a.a, 0);
      if (a.b) {
        a.b.g.position.set(a.x, (a.k == 'cow' ? 2.9 : a.k == 'sheep' ? 2.3 : 1.9) + sin(clock * 3 + a.a) * 0.08, a.z + 0.1);
        a.b.g.rotation.x = -0.6;
      }
    }
    r.wet = max(0, r.wet - dt);
    r.cloud.g.visible = r.wet > 0;
    r.cloud.g.position.set(r.fx + (1.6 - r.wet) * 2.4, 7.4, r.fz - 1);
    if (r.wet > 0 && r.wet < 3.2) for (const p of r.B) if (this.next(r, p) == 'water') this.act(r, p, 'water', 1);
    const m = new THREE.Matrix4();
    let n = 0;
    if (r.wet > 0.3)
      for (; n < 160; n++) {
        const s = n * 7.13,
          y = 7 - ((clock * 13 + s) % 7);
        m.makeTranslation(r.fx + ((s * 1.7) % 14) - 7, y, r.fz + ((s * 2.3) % 10) - 5);
        r.drops.setMatrixAt(n, m);
      }
    r.drops.count = n;
    r.drops.instanceMatrix.needsUpdate = true;
    r.base.tick(dt);
    if (r.drive) {
      const s = sin(T.yaw),
        c = cos(T.yaw),
        D = vw < vh ? 1.3 : 1;
      film(r, dt, T.x + s * 8.5 * D, 7 * D, T.z + c * 8.5 * D, T.x - s * 3, 0.6, T.z - c * 3, 4, 50);
    } else {
      cut3(r);
      const top = max($('#info').getBoundingClientRect().bottom, vw < 900 ? $('#left').getBoundingClientRect().bottom : 0) + 6,
        low = max(20, vh - $('#shop').getBoundingClientRect().top + 8);
      if (r.tall) frameRoom(15.2, 19.5, 0, 0, -0.6, 0.95, top, low);
      else frameRoom(vw < 900 ? 31 : 35, 14.5, 0.6, 0.4, -0.6, 0.8, top, low);
    }
    sunAt(r.scene, 0, 0, 0, 26);
  },
  bot(r) {
    r.bt = (r.bt || 0) + 1;
    if (r.bt % 3) return;
    for (const p of r.B) {
      const n = this.next(r, p);
      if (p.t0) p.t0 -= 900;
      if (n != 'wait' && n != 'buy') {
        this.act(r, p, n, 1);
        return;
      }
    }
    for (const a of r.A) if (a.st != 'busy') this.pet(r, a);
    if (r.sold > 40) r.done = 1;
  },
  hud(r) {
    const o = r.or;
    return { v: coins(), s: 'Order: ' + o.n + ' × ' + CROPS[o.id][0].toLowerCase() + ' (' + o.got + ') · pays ' + o.pay };
  },
  pose: STILL,
  end(r) {
    this.save(r);
    leaveSport(r);
  }
};

/* ----- Rocket: start, drop the stages, land on the moon ----- */
const rocketStage = [
  (k, a) => {
    k.lathe(
      [
        [1.05, 0],
        [1.05, 5]
      ],
      'white',
      18
    );
    k.lathe(
      [
        [1.07, 1],
        [1.07, 1.7]
      ],
      'red',
      18
    );
    k.lathe(
      [
        [1.07, 3.6],
        [1.07, 4]
      ],
      INK,
      18
    );
    for (let i = 0; i < 4; i++)
      k.at(
        0,
        0,
        0,
        () =>
          k.ext(
            [
              [1, 0],
              [2.1, -0.5],
              [2.1, 0.5],
              [1, 2.2]
            ],
            0.16,
            0,
            0,
            0,
            'red'
          ),
        (i * PI) / 2
      );
    for (let i = 0; i < 3; i++)
      k.at(cos(i * 2.09) * 0.45, 0, sin(i * 2.09) * 0.45, () =>
        k.lathe(
          [
            [0.4, -0.6],
            [0.24, 0]
          ],
          'slate',
          12
        )
      );
  },
  (k, a) => {
    k.lathe(
      [
        [1.05, 0],
        [1, 0.3],
        [0.9, 0.4],
        [0.9, 3.2]
      ],
      'white',
      18
    );
    k.lathe(
      [
        [0.92, 0.9],
        [0.92, 1.5]
      ],
      'blue',
      18
    );
    k.at(0, 0, 0, () =>
      k.lathe(
        [
          [0.5, -0.5],
          [0.26, 0]
        ],
        'slate',
        12
      )
    );
    k.at(0, 2.3, 0.91, () =>
      k.ext(
        shape.star.map(p => [p[0] * 1.1, p[1] * 1.1]),
        0.05,
        0,
        0,
        0,
        'yellow'
      )
    );
  },
  (k, a) => {
    k.lathe(
      [
        [0.9, 0],
        [0.9, 1.2],
        [0.76, 2.1],
        [0.4, 3],
        [0, 3.5]
      ],
      'white',
      18,
      1
    );
    k.lathe(
      [
        [0.92, 0.05],
        [0.92, 0.35]
      ],
      'orange',
      18
    );
    k.on('w', () => k.at(0, 1.3, 0.86, () => k.blob(0.34, 0.34, 0.1, 0, 0, 0, '#9fdcff', { n: 14, m: 9 })));
    k.at(0, 1.3, 0.88, () => k.ring(0.36, 0.07, 0, 0, 0, 'yellow', { n: 18, m: 6 }));
    k.at(0, 0, 0, () =>
      k.lathe(
        [
          [0.42, -0.42],
          [0.22, 0]
        ],
        'slate',
        12
      )
    );
  }
];
const lander3 = (k, a) => {
  k.at(0, 0, 0, () => rocketStage[2](k, a), 0, 0, 0, 0.8);
  for (let i = 0; i < 4; i++)
    k.at(
      0,
      0,
      0,
      () => {
        k.rod([0.5, 0.5, 0], [1.25, -0.75, 0], 0.07, 'gold', 6);
        k.rod([0.7, -0.05, 0], [1.25, -0.75, 0], 0.05, 'gold', 5);
        k.cyl(0.26, 0.08, 1.25, -0.82, 0, 'gold', { n: 10 });
      },
      (i * PI) / 2 + PI / 4
    );
};
GAMES.rocket = {
  n: 'Moon rocket',
  room: 1,
  get pad() {
    return ride && ride.st == 'moon' ? ['Engine', '', 'Left', 'Right', 0] : ['', '', 'Left', 'Right', 0];
  },
  fire: ['up', 'Launch'],
  unit: 'km high',
  raw: 1,
  acts: [],
  ACTS: {},
  tip: [
    'Space starts the rocket. Collect the stars with left and right, and drop each empty stage with Space. Then land gently on the moon: up is the engine.',
    'Press Launch. Collect the stars with left and right, and drop each empty stage. Then land gently on the moon.'
  ],
  start(r) {
    const s = (r.scene = room('#8fd0ff'));
    document.body.classList.add('inside', 'play3');
    r.haze = 0;
    r.hazeC = '#cdeaff';
    r.st = 'pad';
    r.h = 0;
    r.v = 0;
    r.x = 0;
    r.vx = 0;
    r.tm = 0;
    r.sg = 0;
    r.fuel = 1;
    r.p = new THREE.Vector3(0, 3, 0);
    r.hit = 0;
    r.got = 0;
    r.nice = 0;
    r.hp = 3;
    r.stage = rocketStage.map((f, i) => addToy(r, f));
    r.old = [];
    r.gnd = addToy(r, (k, a) => {
      k.box(400, 1, 400, 0, -1.9, 0, '#7cc95c', 0.02);
      k.cyl(9, 0.7, 0, -0.9, 0, '#aab1be', { n: 28 });
      for (let i = 0; i < 8; i++) k.on('b', () => k.ball(0.2, cos(i * 0.785) * 8, 0, sin(i * 0.785) * 8, 'yellow', 7));
      k.at(-4, -0.2, 0, () => {
        for (const x of [-0.7, 0.7]) for (const z of [-0.7, 0.7]) k.rod([x, 0, z], [x, 13, z], 0.12, 'red', 6);
        for (let i = 0; i < 9; i++) {
          k.box(1.6, 0.12, 1.6, 0, i * 1.45, 0, 'red', 0.02);
          k.rod([-0.7, i * 1.45, 0.7], [0.7, i * 1.45 + 1.45, 0.7], 0.06, 'white', 4);
        }
        for (const y of [4.4, 8.4]) k.box(2.4, 0.3, 0.7, 1.6, y, 0, 'steel', 0.05);
      });
      for (let i = 0; i < 26; i++) {
        const t = i * 2.4,
          d = 15 + ((i * 7) % 40);
        const x = cos(t) * d,
          z = sin(t) * d - 6;
        if (z > -4 && abs(x) < 40) continue;
        (i % 2 ? tree : pine)(k, a, x, -1.4, z, 1.5 + (i % 4) * 0.3);
      }
      k.at(13, -1.4, -5, () => {
        k.box(7, 3, 4, 0, 0, 0, 'cream', 0.1);
        k.box(7.4, 0.4, 4.4, 0, 3, 0, 'blue', 0.08);
        k.on('w', () => {
          for (let i = -2; i < 3; i++) k.box(0.9, 1, 0.1, i * 1.3, 1.2, 2.02, '#cfeeff', 0.03);
        });
        k.at(2.4, 3.4, 0, () => {
          k.rod([0, 0, 0], [0, 1.6, 0], 0.1, 'steel', 6);
          k.at(
            0,
            1.9,
            0,
            () =>
              k.lathe(
                [
                  [0, 0],
                  [0.7, 0.2],
                  [1, 0.55]
                ],
                'white',
                14
              ),
            0,
            0.7
          );
        });
      });
      for (let i = 0; i < 12; i++) person2(k, 9 + (i % 6) * 1.5, -1.4, 4 + ((i / 6) | 0) * 1.6, i, -1.2, 1.2);
    });
    r.cl = Array.from({ length: 14 }, (_, i) => {
      const t = addToy(r, k => {
        for (let j = 0; j < 4; j++) {
          const w = 4 - abs(j - 1.4) * 1.1,
            h = 2.4 - abs(j - 1.4) * 0.7;
          k.box(w, h, 3, (j - 1.5) * 2.2, 0, (j % 2) * 0.5, 'white', 0.4, 1);
          k.studs(2, 2, (j - 1.5) * 2.2, h, 0, 'white', 0.36, 0.26);
        }
      });
      return { t, x: (random() - 0.5) * 46, y: 40 + i * 13, z: i % 2 ? -14 - random() * 20 : 7 + random() * 3 };
    });
    const P = [],
      q = rng(4);
    for (let i = 0; i < 700; i++) {
      const a = q() * 6.28,
        b = Math.acos(2 * q() - 1);
      P.push(400 * sin(b) * cos(a), 400 * cos(b), 400 * sin(b) * sin(a));
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    r.stars3 = new THREE.Points(
      g,
      new THREE.PointsMaterial({ color: '#ffffff', size: 2.6, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false })
    );
    r.stars3.frustumCulled = false;
    s.add(r.stars3);
    r.moon = addToy(r, k => {
      k.ball(9, 0, 0, 0, '#d9dbe3', 26);
      for (let i = 0; i < 12; i++) {
        const a = i * 2.4,
          b = 0.4 + (i % 5) * 0.5;
        k.ball(1.2 + (i % 3) * 0.5, 8.3 * sin(b) * cos(a), 8.3 * cos(b), 8.3 * sin(b) * sin(a), '#c2c5d1', 10);
      }
    });
    r.L3 = [];
    r.bgA = new THREE.Color('#8fd0ff').convertSRGBToLinear();
    r.bgB = new THREE.Color('#0a0b22').convertSRGBToLinear();
  },
  fireDown(r) {
    if (r.st == 'pad') {
      r.st = 'count';
      r.tm = 3.2;
      tell('3');
    } else if (r.st == 'fly' && r.sg < 2 && r.fuel < 0.22) {
      const t = r.stage[r.sg];
      r.old.push({ t, y: 0, v: 2, x: r.x, a: 0 });
      const nice = r.fuel < 0.1;
      if (nice) {
        r.nice++;
        r.score += 20;
      }
      tell(nice ? 'Perfect timing!' : 'Stage away!');
      r.sg++;
      r.fuel = 1;
      sfx.hiss(900, 200, 0, 0.4, 0.6, 0.7);
      sfx.pop();
      r.v += nice ? 5 : 2;
    } else if (r.st == 'fly' && r.sg < 2) tell('The tank is not empty yet');
  },
  toMoon(r) {
    // the second half: a landing on the moon
    r.st = 'moon';
    r.tm = 0;
    for (const c of [...r.stage, ...r.cl.map(c => c.t), r.gnd, r.moon, ...r.L3.map(l => l.t), ...r.old.map(o => o.t)]) dropToy(r, c);
    r.cl = [];
    r.L3 = [];
    r.old = [];
    r.scene.background.set('#0a0b22');
    r.stars3.material.opacity = 1;
    const q = rng(floor(random() * 999)),
      H = (r.H9 = []),
      N = 61;
    let y = 4;
    const pads = (r.pads9 = [
      { i: 12 + ((q() * 6) | 0), w: 3, m: 1 },
      { i: 29 + ((q() * 5) | 0), w: 2, m: 2 },
      { i: 46 + ((q() * 6) | 0), w: 1, m: 3 }
    ]);
    for (let i = 0; i < N; i++) {
      y = clamp(y + (q() - 0.5) * 5.4, 0, 13);
      H.push(y);
    }
    for (const p of pads) {
      const h = H[p.i];
      for (let j = -p.w; j <= p.w; j++) H[p.i + j] = h;
      p.x = (p.i - 30) * 3;
      p.y = h;
      p.r = p.w * 1.5 + 1.3;
    }
    r.lx = -62 + q() * 20;
    r.ly = 46;
    r.lvx = 7;
    r.lvy = -1;
    r.la = 0;
    r.lf = 1;
    r.gr9 = addToy(r, (k, a) => {
      for (let i = 0; i < N; i++)
        for (let z = -4; z < 3; z++) {
          const h = H[i] + (z ? (q() - 0.5) * 1.8 - (z > 0 ? z * 2.4 : 0) : 0),
            c = ['#c9ccd8', '#bcc0ce', '#d4d6e0'][(i * 3 + z + 9) % 3];
          k.box(2.98, h + 14, 2.98, (i - 30) * 3, -14, z * 3, c, 0.06);
          if (q() < 0.12) k.at((i - 30) * 3, h + 0.04, z * 3, () => k.ring(0.9, 0.2, 0, 0, 0, '#aeb2c2', { n: 14, m: 5 }), 0, PI / 2);
        }
      for (const p of pads) {
        k.box(p.r * 2, 0.3, 4.4, p.x, p.y - 0.08, 0, ['green', 'blue', 'hot'][p.m - 1], 0.06);
        for (const s of [-1, 1]) {
          k.on('b', () => k.ball(0.3, p.x + s * (p.r - 0.3), p.y + 0.4, 2, 'yellow', 8));
          k.rod([p.x + s * (p.r - 0.3), p.y, -2], [p.x + s * (p.r - 0.3), p.y + 2, -2], 0.06, 'white', 5);
        }
        k.at(p.x, p.y + 3.4, -2.2, () => plateOn(k, p.m + ' STAR'), 0, 0, 0, 2);
      }
    });
    r.earth = addToy(r, k => {
      k.ball(8, 0, 0, 0, '#2f86e0', 24);
      for (let i = 0; i < 9; i++) {
        const a = i * 1.9,
          b = 0.7 + (i % 4) * 0.5;
        k.blob(2.6, 2.2, 2.4, 6.4 * sin(b) * cos(a), 6.4 * cos(b), 6.4 * sin(b) * sin(a), i % 3 ? '#5fbb48' : 'white', { n: 10, m: 7 });
      }
    });
    r.earth.g.position.set(30, 48, -90);
    r.la3 = addToy(r, lander3);
    cut3(r);
    hudFor();
    fireLabel(['up', 'Engine']);
    tell('Land gently on a coloured pad');
    r.fuel = 1;
  },
  step(r, dt) {
    r.tm += r.st == 'count' ? -dt : dt;
    const q = inPut(r),
      s = r.scene;
    if (r.st == 'count') {
      const n = ceil(r.tm);
      if (n != r.cn) {
        r.cn = n;
        sfx.tone(n ? 440 : 220, 0, 0, 0.2, 0.3);
        tell(n > 0 ? String(n) : 'Lift off!');
      }
      if (r.tm < 1.6) {
        r.shk = 1 - r.tm / 1.6;
        for (let i = 0; i < 4; i++)
          puffs.add((random() - 0.5) * 2, 0.2, (random() - 0.5) * 2, (random() - 0.5) * 16, 2, (random() - 0.5) * 16, 1.1, 1.4, 'white');
      }
      if (r.tm <= 0) {
        r.st = 'fly';
        r.v = 1;
        sfx.launch();
        fireLabel(['down', 'Drop stage']);
      }
    }
    if (r.st == 'pad' || r.st == 'count' || r.st == 'fly') {
      if (r.st == 'fly') {
        const empty = r.fuel <= 0;
        r.fuel = max(0, r.fuel - dt / [11, 12, 14][r.sg]);
        r.v += (empty ? -3 : 7.5) * dt;
        r.v = clamp(r.v, 6, 26 + r.sg * 12);
        r.h += r.v * dt;
        r.vx = lerp(r.vx, q.x * 13, ease(dt, 4));
        r.x = clamp(r.x + r.vx * dt + sin(clock * 0.8) * dt * 0.8, -9.5, 9.5);
        r.shk = max(0.15, (r.shk || 0) - dt * 0.4);
        if (empty && r.sg < 2 && !r.warn) {
          r.warn = 1;
          tell('Empty! Drop the stage');
        }
        if (!empty) r.warn = 0;
        if (r.sg == 2 && r.fuel < 0.12) {
          r.score += r.got * 5;
          this.toMoon(r);
          return;
        }
        r.nx = (r.nx || 0) - r.v * dt;
        if (r.nx < 0) {
          r.nx = 9 + random() * 6;
          const bad = r.h > 120 && random() < 0.38,
            x = clamp(r.x * 0.4 + (random() - 0.5) * 17, -9, 9);
          r.L3.push({
            bad,
            x,
            y: r.h + 34,
            t: addToy(r, k =>
              bad
                ? k.blob(1.3, 1.1, 1.2, 0, 0, 0, '#8a7f78', { e: 0.6, f: 0.6, n: 9, m: 7 })
                : k.on('b', () =>
                    k.ext(
                      shape.star.map(p => [p[0] * 2.6, p[1] * 2.6 - 0.4]),
                      0.4,
                      0,
                      0,
                      -0.2,
                      'yellow'
                    )
                  )
            )
          });
        }
      }
      for (const l of r.L3) {
        l.t.g.position.set(l.x, l.y - r.h + 4, 0);
        l.t.g.rotation.y += dt * 2;
        if (l.bad) l.t.g.rotation.x += dt;
        const d = hypot(l.x - r.x, l.y - r.h - (r.sg < 1 ? 5 : 2));
        if (!l.gone && d < (l.bad ? 2.2 : 2.9) + (r.sg < 1 ? 2.2 : 0) && abs(l.x - r.x) < 2.6) {
          l.gone = 1;
          if (l.bad) {
            r.shk = 1.4;
            r.fuel = max(0.02, r.fuel - 0.16);
            r.v *= 0.7;
            sfx.oops();
            tell('Bump! Some fuel is lost');
          } else {
            r.got++;
            r.score += 5;
            sfx.note2(r.got % 9, 0);
            burst(l.x, l.y - r.h + 4, 0, 10, 4, 3);
          }
        }
      }
      r.L3 = r.L3.filter(l => {
        if (l.gone || l.y < r.h - 26) {
          dropToy(r, l.t);
          return false;
        }
        return true;
      });
      const up = r.h,
        sh = (r.shk || 0) * 0.16,
        base3 = [0, 5, 8.2];
      r.stage.forEach((t, i) => {
        if (i < r.sg) return;
        t.g.position.set(r.x + (random() - 0.5) * sh, base3[i] - base3[r.sg] + (r.st == 'fly' ? 1.2 : 0) + (random() - 0.5) * sh, 0);
        t.g.rotation.z = -r.vx * 0.022;
        if (r.sg < i) t.g.position.x -= sin(-r.vx * 0.022) * (base3[i] - base3[r.sg]);
        t.tick(dt);
      });
      for (const o of r.old) {
        o.v -= 13 * dt;
        o.y += (o.v - 5) * dt;
        o.a += dt;
        o.t.g.position.set(o.x + o.a * 2, o.y, 0);
        o.t.g.rotation.z = o.a * 0.9;
        if (o.y < -40) {
          dropToy(r, o.t);
          o.gone = 1;
        }
      }
      r.old = r.old.filter(o => !o.gone);
      if (r.st == 'fly' && r.fuel > 0)
        for (let i = 0; i < 3; i++)
          puffs.add(
            r.x + (random() - 0.5) * 0.8,
            0.4,
            (random() - 0.5) * 0.8,
            (random() - 0.5) * 2,
            -11 - random() * 6,
            (random() - 0.5) * 2,
            0.8 + random() * 0.4,
            0.45,
            random() < 0.4 ? 'yellow' : random() < 0.6 ? 'orange' : 'white'
          );
      r.gnd.g.position.y = -up;
      r.gnd.g.visible = up < 260;
      r.gnd.tick(dt);
      for (const c of r.cl) {
        c.t.g.position.set(c.x, c.y - up, c.z);
        c.t.g.visible = abs(c.y - up) < 90;
        if (c.y < up - 30 && up < 200) {
          c.y += 180;
          c.x = (random() - 0.5) * 46;
        }
      }
      const k = smooth(clamp((up - 90) / 330, 0, 1));
      s.background.copy(r.bgA).lerp(r.bgB, k);
      r.stars3.material.opacity = k;
      r.moon.g.position.set(-15, 62 - k * 14, -110);
      r.moon.g.visible = k > 0.02;
      const D = vw < vh ? 1.55 : 1,
        y = r.st == 'fly' ? 6.5 : 5.4;
      film(r, dt, r.x * 0.35 + 4, y + (r.st == 'fly' ? 1 : 0), 27 * D, r.x * 0.35, y + 2.2, 0, 3, 44);
      sunAt(s, 0, 4, 0, 24);
      r.p.set(r.x, 5, 0);
      return;
    }
    // the moon
    const M = r.la3,
      gy = x => {
        const i = clamp(x / 3 + 30, 0, 59.99),
          a = floor(i);
        return r.H9[round(i)];
      };
    if (r.st == 'moon') {
      const on = (q.y > 0 || held.fire) && r.fuel > 0;
      r.lvy -= 2.1 * dt;
      if (on) {
        r.lvy += 5.6 * dt;
        r.fuel = max(0, r.fuel - dt * 0.052);
        for (let i = 0; i < 2; i++)
          puffs.add(
            r.lx + (random() - 0.5) * 0.4,
            r.ly - 0.3,
            (random() - 0.5) * 0.4,
            (random() - 0.5) * 2,
            -8,
            0,
            0.5,
            0.4,
            random() < 0.5 ? 'yellow' : 'orange'
          );
      }
      if (q.x && r.fuel > 0) {
        r.lvx += q.x * 4.6 * dt;
        r.fuel = max(0, r.fuel - dt * 0.02);
      }
      r.la = lerp(r.la, -q.x * 0.22, ease(dt, 5));
      r.lx = clamp(r.lx + r.lvx * dt, -86, 86);
      if (abs(r.lx) > 85.9) r.lvx = 0;
      r.ly += r.lvy * dt;
      if (r.ly > 62) {
        r.ly = 62;
        r.lvy = min(0, r.lvy);
      }
      if ((r.snd = (r.snd || 0) - dt) < 0 && on) {
        r.snd = 0.13;
        sfx.hiss(300, 160, 0, 0.14, 0.22, 0.6);
      }
      const g = gy(r.lx) + 0.82 * 1;
      if (r.ly <= g) {
        r.ly = g;
        const p = r.pads9.find(p => abs(p.x - r.lx) < p.r),
          sp = -r.lvy,
          hs = abs(r.lvx);
        r.st = 'down';
        r.tm = 0;
        r.ok3 = !!p && sp < 5.4 && hs < 3.6;
        r.soft = sp;
        const n = r.score + (p && r.ok3 ? p.m * 60 : 0) + (r.ok3 ? round(r.fuel * 80) + round(max(0, 5 - sp) * 12) : 0);
        r.n3 = n;
        r.m3 = p ? p.m : 0;
        if (r.ok3) {
          tell(sp < 2 ? 'Soft as a feather!' : 'Landed!');
          sfx.cheer();
          r.man = addToy(r, (k, a) => {
            mate(k, a, 'white', { hat: 'none', leg: 'white', shoe: 'grey' });
            k.on('g', () => k.ball(0.42, 0, 1.68, 0, '#cfeeff', 18));
            k.box(0.5, 0.6, 0.26, 0, 1, -0.36, 'steel', 0.06);
          });
          r.flag3 = addToy(r, (k, a) => {
            k.rod([0, 0, 0], [0, 3, 0], 0.06, 'white', 6);
            a.flag(0, 2.3, 0, 'hot');
          });
          r.flag3.g.visible = false;
        } else {
          sfx.oops();
          r.fall = 1;
          for (let i = 0; i < 30; i++)
            puffs.add(r.lx, r.ly, 0, (random() - 0.5) * 12, 5 * random(), (random() - 0.5) * 8, 0.8, 1.4, '#c9ccd8');
          tell(p ? 'Too fast!' : 'That was not a pad');
        }
        r.lvx = r.lvy = 0;
      }
    }
    if (r.st == 'down') {
      if (r.fall) r.fall = min(1.7, r.fall + dt * 1.6);
      if (r.man) {
        const u = min(1, r.tm / 2.4),
          x = r.lx + 1.2 + u * 2.6,
          y = gy(r.lx) + 0.1;
        r.man.g.position.set(x, y + abs(sin(r.tm * 3.2)) * (u < 1 ? 0.8 : r.tm > 3 ? 1.1 : 0), 1.4);
        r.man.g.rotation.y = u < 1 ? PI / 2 : 0;
        r.man.a.gait = u < 1 ? 0.8 : 0;
        r.man.a.ph = r.tm * 7;
        r.man.a.wave = u >= 1;
        r.flag3.g.visible = r.tm > 2.3;
        r.flag3.g.position.set(r.lx + 5, y, 1.2);
        r.man.tick(dt);
        r.flag3.tick(dt);
      }
      if (r.tm > (r.ok3 ? 4 : 2) && !r.done) {
        const c = r.ok3 ? 20 + r.m3 * 10 + r.got : r.got;
        pay(c);
        r.p.set(r.lx, r.ly + 2, 0);
        showResult({
          k: 'rocket',
          n: max(1, r.n3),
          title: r.ok3 ? 'You are on the moon!' : 'The rocket fell over',
          stars: r.ok3 ? (r.m3 > 1 && r.soft < 3.4 ? 3 : r.m3 > 1 || r.soft < 3.4 ? 2 : 1) : 0,
          lines: [r.got + ' stars, ' + r.nice + ' perfect stage drops', '+' + c + ' coins'],
          unit: ' points'
        });
      }
    }
    M.g.position.set(r.lx, r.ly, 0);
    M.g.rotation.z = r.fall ? (r.fall - 1) * 2.1 : r.la;
    const D = vw < vh ? 1.5 : 1,
      hh = max(8, r.ly - gy(r.lx));
    film(r, dt, r.lx + 2, lerp(gy(r.lx), r.ly, 0.6) + 5, (18 + min(26, hh * 0.85)) * D, r.lx + 1, lerp(gy(r.lx), r.ly, 0.52) + 1, 0, 3, 46);
    r.earth.g.position.x = r.lx * 0.8 + 30;
    r.stars3.position.set(r.lx, 0, 0);
    sunAt(r.scene, r.lx, gy(r.lx) + 4, 0, 30);
  },
  bot(r, H) {
    if (r.st == 'pad') this.fireDown(r);
    if (r.st == 'fly') {
      if (r.fuel < 0.06 && r.sg < 2) this.fireDown(r);
      const l = r.L3.find(l => l.y > r.h + 1);
      if (l) {
        const e = l.x - r.x,
          w = l.bad ? (abs(e) < 3.4 ? -Math.sign(e || 1) : 0) : abs(e) > 0.5 ? Math.sign(e) : 0;
        H.left = w < 0 ? 1 : 0;
        H.right = w > 0 ? 1 : 0;
      }
    }
    if (r.st == 'moon') {
      const p = r.pads9[1],
        dx = p.x - r.lx,
        want = clamp(dx * 0.28, -7, 7),
        hi = r.ly - p.y;
      H.left = r.lvx > want + 0.3 ? 1 : 0;
      H.right = r.lvx < want - 0.3 ? 1 : 0;
      const lim = abs(dx) > 5 ? (hi < 16 ? 1 : -2) : -clamp(hi * 0.16, 1.4, 4);
      H.up = r.lvy < lim ? 1 : 0;
    }
  },
  hud(r) {
    const m = r.st == 'moon' || r.st == 'down';
    return m
      ? {
          v: max(0, r.ly - r.H9[round(clamp(r.lx / 3 + 30, 0, 60))] - 0.8),
          unit: 'm up',
          s: 'Falling ' + max(0, -r.lvy).toFixed(1) + ' · sideways ' + abs(r.lvx).toFixed(1),
          bars: [{ n: 'Fuel', v: r.fuel, c: r.fuel < 0.25 ? '#e5322d' : '#ff8a1f' }]
        }
      : {
          v: r.h * 0.4,
          unit: 'km high',
          s: r.st == 'fly' ? 'Stage ' + (r.sg + 1) + ' of 3 · ' + r.got + ' stars' : 'Ready to go',
          bars:
            r.st == 'fly' ? [{ n: 'Fuel', v: r.fuel, c: r.fuel < 0.22 ? '#e5322d' : '#ff8a1f', lo: r.sg < 2 ? 0 : null, hi: 0.1 }] : null
        };
  },
  pose: STILL,
  end: leaveSport
};

/* ----- Harbour crane: load the train from the ship ----- */
const box3 = (k, c) => {
  k.box(5.9, 2.3, 2.3, 0, 0, 0, c, 0.06);
  for (let i = 0; i < 11; i++)
    for (const s of [-1, 1]) k.box(0.2, 1.9, 0.08, -2.6 + i * 0.52, 0.2, s * 1.15, mix(C[c] || c, 'black', 0.12), 0.02);
  for (const s of [-1, 1]) {
    k.box(0.08, 1.9, 0.9, s * 2.95, 0.2, -0.48, mix(C[c] || c, 'white', 0.16), 0.02);
    k.box(0.08, 1.9, 0.9, s * 2.95, 0.2, 0.48, mix(C[c] || c, 'white', 0.16), 0.02);
  }
  k.studs(5, 2, 0, 2.3, 0, c, 0.28, 0.16);
};
GAMES.crane = {
  n: 'Harbour crane',
  room: 1,
  pad: ['Forward', 'Back', 'Left', 'Right', 0],
  fire: ['down', 'Grab'],
  unit: 'loaded',
  raw: 1,
  acts: ['far7'],
  ACTS: {
    far7: [
      'eye',
      'Other view',
      (b, r) => {
        r.zoom = ((r.zoom || 0) + 1) % 3;
      }
    ]
  },
  tip: [
    'Move the hook with the arrow keys and press Space over a box: it goes down, grabs it and comes up. Put it on the wagon with the same colour.',
    'Move the hook with the arrows and press Grab over a box: it goes down, takes it and comes up. Put it on the wagon with the same colour.'
  ],
  TZ: 8.4,
  SZ: -8,
  start(r) {
    const COL = ['red', 'blue', 'yellow', 'green'];
    r.scene = room('#bfe6ff');
    skyIn(r, '#2f8fe6', '#cdeaff', 0.002, { n: 12, d: 150, y: 46 });
    document.body.classList.add('inside', 'play3');
    r.B = [];
    const q = () => COL[(random() * 4) | 0];
    for (let x = 0; x < 4; x++)
      for (let z = 0; z < 2; z++)
        for (let y = 0; y < 2; y++) r.B.push({ x: -10.8 + x * 7.2, y: 1.4 + y * 2.46, z: this.SZ - 1.5 + z * 3, c: q(), at: 'ship' });
    r.W = [-14.4, -7.2, 0, 7.2, 14.4].map((x, i) => ({ x, i }));
    const want = r.B.map(b => b.c).sort(() => random() - 0.5);
    r.W.forEach((w, i) => {
      w.c = want[i];
    });
    for (const b of r.B) {
      b.t = addToy(r, k => box3(k, b.c));
      b.t.g.position.set(b.x, b.y, b.z);
    }
    r.sea3 = addToy(r, (k, a) => {
      k.box(360, 1, 160, 0, -3.6, -86, '#2ba2ee', 0.02);
      for (let i = 0; i < 90; i++) {
        const x = ((i * 37) % 180) - 90,
          z = -14 - ((i * 23) % 80);
        k.box(3 + (i % 3), 0.1, 0.4, x, -2.6, z, i % 3 ? '#6fd0ff' : 'white', 0.02);
      }
      k.box(360, 4, 60, 0, -4, 24, '#b9c0cc', 0.05);
      for (let i = -9; i < 10; i++) k.box(1, 0.5, 0.9, i * 8, 0, -4.6, 'yellow', 0.06);
      for (const s of [-1, 1]) k.box(90, 0.12, 0.22, 0, 0.02, this.TZ + s * 0.82, 'steel', 0.02);
      for (let i = -36; i < 37; i++) k.box(0.5, 0.1, 2.6, i * 1.2, 0.01, this.TZ, '#7a5232', 0.02);
      for (const [x, c] of [
        [-26, 'hot'],
        [24, 'teal'],
        [33, 'orange']
      ])
        k.at(x, 0, 21, () => {
          k.box(9, 5, 7, 0, 0, 0, c, 0.1);
          k.box(9.6, 0.5, 7.6, 0, 5, 0, 'white', 0.08);
          k.box(3, 3.4, 0.1, 0, 0, -3.55, INK, 0.03);
        });
    });
    r.ship = addToy(r, (k, a) => {
      const P = [
        [-20, -5],
        [15, -5],
        [21, 0],
        [15, 5],
        [-20, 5]
      ];
      k.at(0, 0, this.SZ, () => {
        k.at(
          0,
          -3.4,
          0,
          () =>
            k.ext(
              P.map(([x, y]) => [x * 0.96, y * 0.9]),
              2.2,
              0,
              0,
              0,
              'red'
            ),
          0,
          -PI / 2
        );
        k.at(0, -1.2, 0, () => k.ext(P, 2.6, 0, 0, 0, 'navy'), 0, -PI / 2);
        k.box(34, 0.2, 9.4, -2, 1.2, 0, '#8d95a3', 0.03);
        k.at(-17.4, 1.4, 0, () => {
          k.box(4, 5.4, 8, 0, 0, 0, 'white', 0.12);
          k.box(4.6, 0.4, 9.4, 0, 5.4, 0, 'orange', 0.08);
          k.on('w', () => {
            for (let i = -2; i < 3; i++) k.box(0.08, 1.1, 1.1, 2.02, 3.6, i * 1.45, '#cfeeff', 0.03);
          });
          k.cyl(0.8, 2.4, -0.6, 5.8, 0, 'red', { n: 14 });
        });
        k.rod([18, 1.4, 0], [18, 5, 0], 0.1, 'white', 6);
        a.flag(18, 4.2, 0, 'yellow');
      });
    });
    r.train = addToy(r, (k, a) => {
      r.W.forEach(w =>
        k.at(w.x, 0, 0, () => {
          k.box(6.6, 0.4, 2.3, 0, 0.95, 0, 'slate', 0.06);
          k.box(6, 0.1, 1.9, 0, 1.33, 0, w.c, 0.02);
          for (const s of [-1, 1]) {
            k.box(0.2, 0.9, 2.3, s * 3.15, 1.3, 0, w.c, 0.05);
            for (const z of [-0.82, 0.82])
              for (const x of [-0.55, 0.55])
                k.at(s * 2.1 + x, 0.5, z, () =>
                  k.at(
                    0,
                    0,
                    0,
                    () =>
                      k.lathe(
                        [
                          [0, -0.1],
                          [0.44, -0.1],
                          [0.44, 0.1],
                          [0, 0.1]
                        ],
                        INK,
                        14
                      ),
                    0,
                    PI / 2
                  )
                );
          }
          k.box(0.7, 0.16, 0.3, 3.6, 0.9, 0, INK, 0.03);
        })
      );
      k.at(21, 0, 0, () => {
        k.at(
          0,
          0,
          0,
          () => {
            k.box(2.4, 0.5, 5.8, 0, 0.7, 0, 'red', 0.1);
            k.at(0, 1.2, 0, () => {
              k.box(2.3, 2.6, 2.4, 0, 0, -1.6, 'red', 0.12);
              k.box(2.7, 0.3, 2.9, 0, 2.6, -1.6, 'yellow', 0.08);
              k.at(
                0,
                1.1,
                -0.4,
                () =>
                  k.lathe(
                    [
                      [0, 0],
                      [1, 0],
                      [1, 3],
                      [0.7, 3.2],
                      [0, 3.2]
                    ],
                    'blue',
                    18
                  ),
                0,
                PI / 2
              );
              k.cyl(0.34, 1.2, 0, 2, 2, INK, { n: 12, t: 0.44 });
              k.on('w', () => {
                for (const s of [-1, 1]) k.box(0.06, 1, 1.2, s * 1.16, 1.2, -1.6, '#cfeeff', 0.02);
              });
            });
            for (const s of [-1, 1])
              for (const z of [-1.8, 0, 1.8])
                k.at(s * 1.1, 0.6, z, () =>
                  k.at(
                    0,
                    0,
                    0,
                    () =>
                      k.lathe(
                        [
                          [0, -0.12],
                          [0.6, -0.12],
                          [0.6, 0.12],
                          [0, 0.12]
                        ],
                        'gold',
                        16
                      ),
                    0,
                    0,
                    PI / 2
                  )
                );
          },
          PI / 2
        );
      });
    });
    r.train.g.position.z = this.TZ;
    r.leg = addToy(r, k => {
      for (const z of [-2.8, 4.2])
        for (const s of [-1, 1]) {
          k.box(0.5, 15, 0.5, s * 5.2, 0, z, 'orange', 0.06);
          k.box(1.2, 0.7, 1.4, s * 5.2, 0, z, INK, 0.08);
        }
      for (const z of [-2.8, 4.2]) {
        k.box(10.9, 0.7, 0.6, 0, 13.6, z, 'orange', 0.08);
      }
      for (const s of [-1, 1]) {
        k.box(0.4, 0.4, 7.4, s * 5.2, 7, 0.7, 'orange', 0.05);
        k.box(0.6, 0.8, 31, s * 1.7, 15, -0.4, 'orange', 0.06);
        for (let i = 0; i < 11; i++) k.rod([s * 1.7, 15.8, -15 + i * 2.6], [s * 1.7, 17, -13.7 + i * 2.6], 0.08, 'orange', 4);
      }
      k.box(2.6, 2.2, 2.4, 4, 12.6, 6.2, 'yellow', 0.1);
      k.on('w', () => k.box(2.2, 1.2, 0.1, 4, 13.1, 7.42, '#cfeeff', 0.03));
    });
    r.leg.g.traverse(m => {
      m.castShadow = false;
    });
    r.trol = addToy(r, k => {
      k.box(4, 0.5, 2.4, 0, 14.4, 0, INK, 0.06);
      for (const s of [-1, 1]) k.cyl(0.3, 0.5, s * 1.2, 14, 0, 'yellow', { n: 10 });
    });
    r.hook = addToy(r, k => {
      k.box(5.6, 0.36, 2, 0, 0, 0, 'yellow', 0.06);
      k.box(1.4, 0.6, 1.2, 0, 0.36, 0, INK, 0.06);
      for (const x of [-1, 1]) for (const z of [-1, 1]) k.box(0.2, 0.5, 0.2, x * 2.7, -0.3, z * 0.95, INK, 0.03);
    });
    r.rope = addToy(r, k => {
      for (const x of [-1, 1]) for (const z of [-1, 1]) k.rod([x * 0.6, 0, z * 0.5], [x * 0.6, 1, z * 0.5], 0.045, INK, 4);
    });
    r.mark = addToy(r, k =>
      k.on('b', () => {
        for (const s of [-1, 1]) {
          k.box(6.1, 0.05, 0.16, 0, 0, s * 1.2, 'yellow', 0.01);
          k.box(0.16, 0.05, 2.4, s * 3, 0, 0, 'yellow', 0.01);
        }
      })
    );
    r.x = 0;
    r.z = 1;
    r.vx = r.vz = 0;
    r.y = 11.4;
    r.sw = r.sv = 0;
    r.has = null;
    r.st = 'move';
    r.t9 = 0;
    r.n9 = 0;
    r.miss = 0;
    r.p = new THREE.Vector3(0, 2, this.TZ);
  },
  // what is under the hook: the top box of a stack, a wagon, the deck or the ground
  below(r, me) {
    let y = r.z > -4.6 ? 0 : -2.6,
      hit = null;
    const over = (x, z, tx = 2, tz = 1.25) => abs(r.x - x) < tx && abs(r.z - z) < tz;
    for (const b of r.B)
      if (b != me && b.at != 'gone' && over(b.x, b.z, me ? 5.6 : 2.4, me ? 2.1 : 1.4) && b.y + 2.3 > y) {
        y = b.y + 2.3;
        hit = { b };
      }
    for (const w of r.W)
      if (!w.b && over(w.x, this.TZ, 3.4, 1.7) && 1.42 > y) {
        y = 1.42;
        hit = { w };
      }
    if (r.z < -3.4 && r.z > -12.6 && abs(r.x) < 15 && y < 1.4) {
      y = 1.4;
      hit = { deck: 1 };
    }
    return { y, hit };
  },
  fireDown(r) {
    if (r.st == 'move' && !r.done) {
      r.st = 'down';
      r.vx = r.vz = 0;
      sfx.hiss(300, 200, 0, 0.5, 0.25, 2);
    }
  },
  step(r, dt) {
    const q = inPut(r),
      T = this.TZ;
    if (!r.done) r.t9 += dt;
    if (r.st == 'move' && !r.done) {
      r.vx = lerp(r.vx, q.x * 9.5, ease(dt, 2.6));
      r.vz = lerp(r.vz, -q.y * 8, ease(dt, 2.6));
    } else {
      r.vx = lerp(r.vx, 0, ease(dt, 6));
      r.vz = lerp(r.vz, 0, ease(dt, 6));
    }
    const vx0 = r.vx;
    r.x = clamp(r.x + r.vx * dt, -17, 17);
    r.z = clamp(r.z + r.vz * dt, -11.4, 11.4);
    r.sv += (-r.sw * 9 - r.sv * 1.6 - ((r.vx - (r.ox || 0)) / max(dt, 0.001)) * 0.02) * dt;
    r.ox = vx0;
    r.sw = clamp(r.sw + r.sv * dt * 2, -0.2, 0.2);
    if ((q.x || q.y) && r.st == 'move' && (r.snd = (r.snd || 0) - dt) < 0) {
      r.snd = 0.2;
      sfx.tone(90, 84, 0, 0.18, 0.06, 'sawtooth', 0.03);
    }
    const low = this.below(r, r.has),
      foot = r.has ? 2.3 : 0;
    if (r.st == 'down') {
      r.y -= dt * 8.5;
      if (r.y - foot <= low.y + 0.02) {
        r.y = low.y + foot;
        const h = low.hit;
        if (!r.has) {
          if (h && h.b && h.b.at == 'ship') {
            const top = !r.B.some(b => b != h.b && b.at != 'gone' && abs(b.x - h.b.x) < 1 && abs(b.z - h.b.z) < 1 && b.y > h.b.y);
            if (top) {
              r.has = h.b;
              h.b.at = 'hook';
              r.dx = h.b.x - r.x;
              r.dz = h.b.z - r.z;
              r.home = { x: h.b.x, y: h.b.y, z: h.b.z };
              sfx.bell();
              sfx.tone(200, 150, 0, 0.08, 0.4, 'square');
              fireLabel(['down', 'Put down']);
            }
          } else tell('Nothing to grab here');
        } else {
          const b = r.has;
          if (h && h.w && h.w.c == b.c && abs(r.x - h.w.x) < 1.9) {
            const e = hypot(r.x - h.w.x, r.z - T);
            b.at = 'train';
            b.x = h.w.x;
            b.y = 1.42;
            b.z = T;
            h.w.b = b;
            r.has = null;
            r.n9++;
            const n = e < 0.5 ? 30 : e < 1.1 ? 20 : 10;
            r.score += n;
            tell(e < 0.5 ? 'Perfect! +30' : 'Loaded! +' + n);
            sfx.cheer();
            burst(b.x, 5, T, 24, 7, 5);
            fireLabel(['down', 'Grab']);
          } else if (h && h.w) {
            tell(h.w.c == b.c ? 'A little more to the middle' : 'This wagon wants a ' + h.w.c + ' box');
            sfx.off();
            r.miss++;
          } else if (h && ((h.b && h.b.at == 'ship') || h.deck)) {
            b.at = 'ship';
            b.x = r.home.x;
            b.y = r.home.y;
            b.z = r.home.z;
            r.has = null;
            sfx.tone(160, 120, 0, 0.08, 0.3, 'square');
            fireLabel(['down', 'Grab']);
          } else {
            tell('Put it on a wagon');
            sfx.off();
          }
        }
        r.st = 'up';
      }
    } else if (r.st == 'up') {
      r.y += dt * 9.5;
      if (r.y >= 11.4) {
        r.y = 11.4;
        r.st = 'move';
      }
    }
    if (r.has) {
      r.dx = lerp(r.dx, 0, ease(dt, 5));
      r.dz = lerp(r.dz, 0, ease(dt, 5));
      Object.assign(r.has, { x: r.x + r.dx, z: r.z + r.dz, y: r.y - 2.3 });
    }
    const sx = sin(r.sw) * (14.4 - r.y);
    for (const b of r.B) {
      b.t.g.position.set(b.x + (b == r.has ? sx : 0), b.y, b.z);
      b.t.g.rotation.z = b == r.has ? r.sw : 0;
      if (b.at == 'train' && r.away) b.t.g.position.x += r.away;
    }
    r.leg.g.position.x = r.x;
    r.trol.g.position.set(r.x, 0, r.z);
    r.hook.g.position.set(r.x + sx, r.y, r.z);
    r.hook.g.rotation.z = r.sw;
    r.rope.g.position.set(r.x + sx, r.y + 0.8, r.z);
    r.rope.g.rotation.z = -r.sw;
    r.rope.g.scale.y = 13.6 - r.y;
    r.mark.g.position.set(r.x, low.y + 0.1, r.z);
    r.mark.g.visible = r.st == 'move' && !r.done;
    r.ship.g.position.y = sin(clock * 0.8) * 0.04;
    r.ship.tick(dt);
    if (r.n9 >= 5 && !r.away) {
      r.away = 0.01;
      r.av = 0;
      sfx.horn('choo');
      tell('All loaded, off it goes!');
    }
    if (r.away) {
      r.av = min(16, r.av + dt * 3);
      r.away += r.av * dt;
      r.train.g.position.x = r.away;
      if (random() < dt * 16) puffs.add(r.away + 23, 5.6, T, -3, 3, 0, 0.7, 1.6, 'white');
      if (r.away > 24 && !r.done) {
        const c = round(r.score / 4) + 15;
        pay(c);
        const T1 = round(r.t9);
        r.p.set(6, 3, T);
        showResult({
          k: 'crane',
          n: max(1, r.score + max(0, 200 - T1)),
          title: 'The train is loaded!',
          stars: T1 < 75 ? 3 : T1 < 130 ? 2 : 1,
          lines: ['Five boxes in ' + T1 + ' seconds', '+' + c + ' coins'],
          unit: ' points'
        });
      }
    }
    const z = r.zoom || 0,
      D = vw < vh ? 1.5 : 1;
    if (z == 1) film(r, dt, r.x * 0.8 + 3.4, 11.6, r.z * 0.3 + 13.5, r.x * 0.9, 1, r.z * 0.7 - 2.4, 4, 56);
    else if (z == 2) film(r, dt, r.x + 0.1, 30 * D, r.z + 3, r.x, 0, r.z - 0.6, 5, 46);
    else film(r, dt, r.x * 0.7 + 5 * (D > 1 ? 0.4 : 1), 14.5 * D, 24.5 * D, r.x * 0.85, 2.2, r.z * 0.3 - 1, 3, 46);
    sunAt(r.scene, r.x * 0.6, 0, 0, 28);
  },
  bot(r, H) {
    H.left = H.right = H.up = H.down = 0;
    if (r.st != 'move' || r.done || r.n9 >= 5) return;
    let g;
    if (r.has) {
      const w = r.W.find(w => !w.b && w.c == r.has.c);
      g = w ? { x: w.x, z: this.TZ } : r.home;
    } else {
      const top = r.B.filter(
        b => b.at == 'ship' && !r.B.some(o => o != b && o.at == 'ship' && abs(o.x - b.x) < 1 && abs(o.z - b.z) < 1 && o.y > b.y)
      );
      g = top.find(b => r.W.some(w => !w.b && w.c == b.c));
      if (!g) {
        g = top[0];
        if (g) {
          g.at = 'gone';
          g.t.g.visible = false;
          g.y = -99;
        }
        return;
      }
    }
    const dx = g.x - r.x,
      dz = g.z - r.z;
    H.right = dx > 0.25 ? 1 : 0;
    H.left = dx < -0.25 ? 1 : 0;
    H.up = dz < -0.25 ? 1 : 0;
    H.down = dz > 0.25 ? 1 : 0;
    if (abs(dx) < 0.4 && abs(dz) < 0.4 && abs(r.vx) < 1.5 && abs(r.vz) < 1.5) this.fireDown(r);
  },
  hud(r) {
    const L = r.W.filter(w => !w.b).map(w => w.c);
    return { v: r.n9, s: 'of 5 · still to load: ' + (L.length ? L.join(', ') : 'nothing') };
  },
  pose: STILL,
  end: leaveSport
};
