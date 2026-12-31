/* ===== The land around the board: a forest in the north, a lake in the east, an airfield in the south and a race track in the west.
   It is built when you first go out there, and only drawn while you ride, walk, fly or play. ===== */
const GY = -0.7,
  out = {
    key: '',
    g: null,
    trees: [],
    F: { x: 0, z: 0, r: 58 },
    L: { x: 0, z: 0, rx: 44, rz: 34 },
    A: { x: 0, z: 0 },
    T: { x: 0, z: 0, rx: 46, rz: 27 }
  };
// a model with moving parts for the games: { g, a, tick }
const toy = (f, o = {}) => {
  const g = new THREE.Group(),
    k = new Kit(),
    a = ctx(k, g, { seed: 1, tr: { turn: 0, joy: 0, roll: 0, fast: 0, v: 0 }, ...o });
  f(k, a);
  const m = k.mesh();
  while (m.children.length) g.add(m.children[0]);
  g.rotation.order = 'YXZ';
  return {
    g,
    a,
    tick(dt, w = 0) {
      for (const n of a.anim) if (n.tick) n.tick(n.g, clock, dt, w, n.s);
    }
  };
};
// many copies of one model: P is a list of [x, y, z, size, turn, colour]
function crowd(make, P, shade = true) {
  if (!P.length) return new THREE.Group();
  const k = new Kit(),
    a = ctx(k, new THREE.Group(), { seed: 11 });
  make(k, a);
  const g = k.mesh(),
    o = new THREE.Object3D(),
    all = new THREE.Group(),
    c = new THREE.Color();
  for (const q of g.children) {
    const m = new THREE.InstancedMesh(q.geometry, q.material, P.length);
    P.forEach(([x, y, z, s = 1, r = 0, t = '#ffffff'], i) => {
      o.position.set(x, y, z);
      o.rotation.set(0, r, 0);
      o.scale.setScalar(s);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      m.setColorAt(i, c.setRGB(...col(t)));
    });
    m.castShadow = shade && q.castShadow;
    m.receiveShadow = true;
    m.frustumCulled = false;
    all.add(m);
  }
  return all;
}
function buildLand() {
  const key = [base, W, H].join();
  if (out.key == key) return;
  out.key = key;
  if (out.g) {
    scene.remove(out.g);
    trash(out.g);
  }
  const g = (out.g = new THREE.Group()),
    th = BASES[base],
    r = rng(404),
    F = out.F,
    L = out.L,
    A = out.A,
    T = out.T,
    few = SMALL ? 0.6 : 1;
  out.trees = [];
  F.x = 0;
  F.z = -(H * R + F.r + 14);
  L.x = W * R + L.rx + 26;
  L.z = 0;
  A.x = 0;
  A.z = H * R + 48;
  T.x = -(W * R + T.rx + 24);
  T.z = 0;
  const pick = v => v[(r() * v.length) | 0],
    leafy = th.kind == 'grass',
    spot3 = (cx0, cz0, f) => {
      for (let i = 0; i < 40; i++) {
        const x = cx0 + (r() * 2 - 1),
          z = cz0 + (r() * 2 - 1);
        if (f(x, z)) return [x, z];
      }
    };
  // the forest
  const kinds =
      { sand: [palm, cactus, palm], candy: [lolly, lolly, lolly], moon: [pine, pine, pine] }[th.kind] ||
      (th.snow ? [pine, pine, pine] : [pine, tree, pine]),
    trees = [[], [], []],
    near = (x, z, d) => out.trees.some(t => hypot(t.x - x, t.z - z) < d);
  for (let i = 0; i < 190 * few + 40; i++) {
    const a = r() * 2 * PI,
      rim = i < 70,
      d = rim ? F.r + 2 + r() * 13 : 13 + sqrt(r()) * (F.r - 12),
      x = F.x + cos(a) * d * 1.25,
      z = F.z + sin(a) * d;
    if (z > -H * R - 7 || near(x, z, rim ? 4.5 : 6.6)) continue;
    const s = 1.25 + r() * 1.15;
    trees[(r() * 3) | 0].push([x, GY, z, s, r() * 6]);
    out.trees.push({ x, z, r: 0.55 * s });
  }
  kinds.forEach((f, i) => g.add(crowd((k, a) => f(k, a, 0, 0, 0, 1), trees[i])));
  const rocks = [],
    bush = [],
    tuft = [];
  for (let i = 0; i < 26; i++) {
    const a = r() * 2 * PI,
      d = 10 + r() * (F.r - 8),
      x = F.x + cos(a) * d * 1.2,
      z = F.z + sin(a) * d,
      s = 0.8 + r() * 1.5;
    if (z > -H * R - 8 || near(x, z, 3)) continue;
    rocks.push([x, GY, z, s, r() * 6]);
    out.trees.push({ x, z, r: s * 1.1 });
  }
  for (let i = 0; i < 80 * few; i++) {
    const a = r() * 2 * PI,
      d = 6 + r() * F.r;
    bush.push([F.x + cos(a) * d * 1.25, GY, min(-H * R - 8, F.z + sin(a) * d), 0.6 + r() * 0.9, r() * 6]);
  }
  for (let i = 0; i < 420 * few; i++) {
    const a = r() * 2 * PI,
      d = 3 + sqrt(r()) * F.r;
    tuft.push([F.x + cos(a) * d * 1.25, GY, min(-H * R - 6, F.z + sin(a) * d), 0.7 + r() * 0.9, r() * 6]);
  }
  g.add(
    crowd(k => {
      k.blob(1, 0.85, 0.85, 0, 0.45, 0, th.rock[0], { e: 0.6, f: 0.7, n: 10, m: 7 });
      k.blob(0.6, 0.5, 0.6, 0.7, 0.2, 0.4, th.rock[1], { e: 0.6, f: 0.7, n: 9, m: 6 });
    }, rocks)
  );
  g.add(
    crowd(
      k => {
        const c = leafy ? '#3f9e36' : th.pine[0];
        k.blob(0.9, 0.7, 0.8, 0, 0.45, 0, c, { e: 0.8, n: 10, m: 7 });
        k.blob(0.6, 0.5, 0.55, 0.75, 0.35, 0.25, mix(c, 'white', 0.15), { e: 0.8, n: 9, m: 6 });
        if (leafy) for (let i = 0; i < 4; i++) k.ball(0.1, cos(i * 1.7) * 0.8, 0.7 + (i % 2) * 0.2, sin(i * 1.7) * 0.7, 'red', 5);
      },
      bush,
      false
    )
  );
  g.add(
    crowd(
      k => {
        for (let i = 0; i < 5; i++)
          k.at(
            0,
            0,
            0,
            () =>
              k.lathe(
                [
                  [0.08, 0],
                  [0, 0.75 + (i % 2) * 0.3]
                ],
                leafy ? (i % 2 ? '#4fae3c' : '#7ccb3f') : th.hill[i % th.hill.length],
                4
              ),
            i * 1.26,
            0.32
          );
      },
      tuft,
      false
    )
  );
  const k = new Kit(),
    a = ctx(k, g, { seed: 9 });
  a.th = th;
  // the camp in the middle of the forest: a small tower to climb, a fire and a tent
  k.at(F.x, GY, F.z, () => {
    for (const [x, z, r2] of [
      [5.2, 1, 0.5],
      [-5, 2.4, -0.7]
    ])
      k.at(
        x,
        0,
        z,
        () => {
          k.ext(
            [
              [-2.2, 0],
              [2.2, 0],
              [0, 2.7]
            ],
            3.6,
            0,
            0,
            0,
            x > 0 ? 'orange' : 'teal'
          );
          k.ext(
            [
              [-1, 0],
              [1, 0],
              [0, 1.6]
            ],
            3.7,
            0,
            0,
            0,
            INK
          );
        },
        r2
      );
    k.at(0, 0, 4.4, () => {
      for (let i = 0; i < 8; i++) k.ball(0.3, cos(i * 0.785) * 1.05, 0.1, sin(i * 0.785) * 1.05, 'grey', 7);
      for (let i = 0; i < 4; i++) k.rod([cos(i * 1.57) * 0.7, 0.1, sin(i * 1.57) * 0.7], [0, 0.8, 0], 0.14, 'brown', 6);
      k.on('b', () => {
        k.lathe(
          [
            [0.45, 0.2],
            [0.3, 0.8],
            [0, 1.4]
          ],
          'orange',
          8,
          1
        );
        k.lathe(
          [
            [0.25, 0.3],
            [0, 1]
          ],
          'yellow',
          7,
          1
        );
      });
    });
    for (const [x, z] of [
      [-2.4, 5.6],
      [2.5, 5.4]
    ])
      k.tube(0.36, 2.4, x, 0.36, z - 1.2, '#8f5631', { n: 10, end: '#eec48c' });
  });
  // the lake
  {
    const w = th.water,
      P = { a: [], b: [] },
      C1 = [];
    for (let x = -L.rx; x <= L.rx; x++)
      for (let z = -L.rz; z <= L.rz; z++) {
        if ((x / L.rx) ** 2 + (z / L.rz) ** 2 > 1) continue;
        const q = r(),
          c = r() < 0.02 ? 'white' : w[q < 0.5 ? 0 : q < 0.8 ? 1 : 2 % w.length];
        C1.push([L.x + x, z + L.z, c]);
      }
    const M = (shape, mat, y) => {
      const m = new THREE.InstancedMesh(shape, mat, C1.length),
        o = new THREE.Matrix4(),
        c = new THREE.Color();
      C1.forEach(([x, z, t], i) => {
        o.makeTranslation(x, y, z);
        m.setMatrixAt(i, o);
        m.setColorAt(i, c.setRGB(...col(t)));
      });
      m.frustumCulled = false;
      m.receiveShadow = true;
      g.add(m);
    };
    M(SHAPE.wave[1], MAT.q, -1.22);
    if (!SMALL) M(SHAPE.stud[1], MAT.q, -0.42);
    const shore = [],
      reeds = [],
      lily = [];
    for (let i = 0; i < 130; i++) {
      const t = (i / 130) * 2 * PI;
      if (abs(t - PI) < 0.1) continue;
      shore.push([
        L.x + cos(t) * (L.rx + 0.8 + r()),
        GY,
        L.z + sin(t) * (L.rz + 0.8 + r()),
        0.8 + r() * 0.9,
        r() * 6,
        pick(['#ffffff', '#e8e2d4', '#d9dde6'])
      ]);
    }
    for (let i = 0; i < 60; i++) {
      const t = r() * 2 * PI;
      if (abs(t - PI) < 0.35) continue;
      reeds.push([L.x + cos(t) * (L.rx - 1 - r() * 3), GY, L.z + sin(t) * (L.rz - 1 - r() * 3), 0.9 + r() * 0.7, r() * 6]);
    }
    for (let i = 0; i < 34; i++) {
      const t = r() * 2 * PI,
        d = 0.72 + r() * 0.2;
      if (abs(t - PI) < 0.5) continue;
      lily.push([L.x + cos(t) * L.rx * d, -0.24, L.z + sin(t) * L.rz * d, 0.8 + r() * 0.6, r() * 6]);
    }
    g.add(crowd(k => k.blob(1.1, 0.55, 0.95, 0, 0.1, 0, '#c9ccd4', { e: 0.6, f: 0.7, n: 9, m: 6 }), shore, false));
    g.add(
      crowd(
        k => {
          for (let i = 0; i < 5; i++) {
            const x = cos(i * 1.3) * 0.4,
              z = sin(i * 1.3) * 0.4;
            k.rod([x, 0, z], [x * 1.3, 2.4 + i * 0.3, z * 1.3], 0.06, '#4f9e3c', 4);
            k.blob(0.12, 0.4, 0.12, x * 1.3, 2.5 + i * 0.3, z * 1.3, '#7a4a2a', { n: 6, m: 5 });
          }
        },
        reeds,
        false
      )
    );
    g.add(
      crowd(
        k => {
          k.cyl(0.9, 0.08, 0, 0, 0, '#2f9e4a', { n: 14, b: 0.02 });
          for (let i = 0; i < 6; i++)
            k.at(0, 0.1, 0, () => k.blob(0.13, 0.1, 0.3, 0, 0.1, 0.2, i % 2 ? 'pink' : 'white', { n: 6, m: 5 }), i, -0.5);
          k.ball(0.1, 0, 0.22, 0, 'yellow', 6);
        },
        lily,
        false
      )
    );
    const T2 = [];
    for (let i = 0; i < 44 * few; i++) {
      const t = r() * 2 * PI,
        d = 1.16 + r() * 0.3;
      if (abs(t - PI) < 0.3) continue;
      T2.push([L.x + cos(t) * L.rx * d, GY, L.z + sin(t) * L.rz * d, 1.3 + r(), r() * 6]);
      out.trees.push({ x: T2[T2.length - 1][0], z: T2[T2.length - 1][2], r: 1 });
    }
    g.add(crowd((k, a) => kinds[1](k, a, 0, 0, 0, 1), T2));
    const px = L.x - L.rx;
    k.at(px, 0, L.z, () => {
      for (let i = 0; i < 27; i++) k.box(0.92, 0.2, 3.4, -3 + i, 0.34, 0, i % 2 ? '#b9824c' : '#c79458', 0.04, 1);
      k.box(5, 0.22, 7.4, 26, 0.34, 0, '#a9743f', 0.05, 1);
      for (const [x, z] of [
        [0, -1.5],
        [0, 1.5],
        [8, -1.5],
        [8, 1.5],
        [16, -1.5],
        [16, 1.5],
        [24, -3.4],
        [24, 3.4],
        [28.2, -3.4],
        [28.2, 3.4]
      ])
        k.cyl(0.22, 3, x, -1.7, z, '#7a5232', { n: 8 });
      for (const z of [-3.4, 3.4]) {
        k.cyl(0.12, 1.5, 28.2, 1.2, z, 'white', { n: 6 });
        k.on('b', () => k.ball(0.24, 28.2, 2.85, z, '#ffe08a', 8));
      }
      k.cyl(0.42, 0.6, 27.4, 0.54, -2.4, 'blue', { n: 12 });
      k.box(1.2, 0.6, 0.8, 24.6, 0.54, 2.7, 'red', 0.1);
      k.box(1.24, 0.14, 0.84, 24.6, 1.12, 2.7, 'white', 0.04);
      k.box(1.4, 0.12, 1.4, 25.4, 0.98, -2.5, 'orange', 0.04);
      for (const x of [-0.5, 0.5]) for (const z of [-0.5, 0.5]) k.rod([25.4 + x, 0.5, -2.5 + z], [25.4 + x, 1, -2.5 + z], 0.05, 'steel', 4);
    });
  }
  // the airfield, with a big target for sky jumpers
  k.at(A.x, GY, A.z, () => {
    k.box(150, 0.12, 11, 0, 0, -20, '#6b7383', 0.03);
    for (let i = 0; i < 14; i++) k.box(5, 0.05, 0.5, -66 + i * 10, 0.12, -20, 'white', 0.01);
    for (const x of [-71, 71]) for (let j = 0; j < 5; j++) k.box(5, 0.05, 0.9, x, 0.12, -23.6 + j * 1.8, 'white', 0.01);
    for (const s of [-1, 1]) for (let i = 0; i < 16; i++) k.on('b', () => k.ball(0.2, -73 + i * 9.7, 0.25, -20 + s * 6.4, '#fff0b8', 6));
    k.at(0, 0.02, 14, () => {
      [11, 8.6, 6.2, 3.8, 1.5].forEach((q, i) =>
        k.at(0, i * 0.035, 0, () =>
          k.lathe(
            [
              [q, 0],
              [q, 0.1],
              [0, 0.1]
            ],
            i % 2 ? 'white' : 'red',
            40
          )
        )
      );
      k.at(0, 0.2, 0, () =>
        k.lathe(
          [
            [0.5, 0],
            [0, 0.1]
          ],
          'yellow',
          12
        )
      );
    });
    k.at(
      -62,
      0,
      -3,
      () => {
        const n = 9;
        for (let i = 0; i < n; i++) {
          const p = (PI * i) / n,
            q = (PI * (i + 1)) / n;
          k.ext(
            [
              [7 * cos(p), 7.4 * sin(p)],
              [7.4 * cos(p), 7.8 * sin(p)],
              [7.4 * cos(q), 7.8 * sin(q)],
              [7 * cos(q), 7.4 * sin(q)]
            ],
            12,
            0,
            0,
            0,
            i % 2 ? 'sky' : 'white'
          );
        }
        k.box(13.4, 6, 0.3, 0, 0, 5.8, 'slate', 0.02);
        k.at(0, 0, -2, () => plane3(k, a, 'yellow', 1), PI, 0, 0, 1.3);
      },
      0
    );
    for (let i = 0; i < 34; i++) {
      const t = (i / 34) * 2 * PI;
      if (abs(sin(t)) > 0.93 && cos(t) < 0) continue;
      person(k, cos(t) * 14.5, 0, 14 + sin(t) * 14.5, CLOTHES[i % 8], a, 1.25, atan2(-cos(t), -sin(t)));
    }
    for (const [x, z, c] of [
      [-24, 8, 'hot'],
      [25, 20, 'yellow'],
      [-20, 30, 'teal'],
      [40, 4, 'purple']
    ])
      k.at(x, 0, z, () => {
        k.rod([0, 0, 0], [0, 6, 0], 0.05, 'white', 4);
        k.at(0, 6, 0, () =>
          k.lathe(
            [
              [0.5, 0],
              [2, 1.7],
              [2.7, 3.6],
              [2.2, 5.4],
              [0, 6.6]
            ],
            [c, 'white'],
            14,
            1
          )
        );
      });
  });
  // the race track
  {
    const N = 72,
      ring = (d0, d1, y, c) => {
        for (let i = 0; i < N; i++) {
          const u = (i / N) * 2 * PI,
            v = ((i + 1) / N) * 2 * PI,
            p = (t, d) => [T.x + cos(t) * (T.rx + d), GY + y, T.z + sin(t) * (T.rz + d)];
          k.poly([p(u, d0), p(u, d1), p(v, d1), p(v, d0)], [0, 1, 0], col(typeof c == 'function' ? c(i) : c));
        }
      };
    ring(-6, 6, 0.05, '#5d6474');
    ring(-6.9, -6, 0.1, i => (i % 2 ? 'red' : 'white'));
    ring(6, 6.9, 0.1, i => (i % 2 ? 'red' : 'white'));
    ring(-0.2, 0.2, 0.07, i => (i % 2 ? 'white' : '#5d6474'));
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 12; j++)
        k.box(0.98, 0.03, 0.98, T.x + i - 2.5, GY + 0.07, T.z + T.rz - 5.5 + j, (i + j) % 2 ? 'white' : INK, 0.005);
    k.at(T.x, GY, T.z + T.rz + 11, () => {
      for (let i = 0; i < 4; i++) k.box(26, 1, 1.6, 0, i * 0.9, i * 1.6, i % 2 ? 'blue' : 'sky', 0.06);
      for (let i = 0; i < 40; i++)
        person(
          k,
          -12 + (i % 14) * 1.8 + ((i / 14) | 0) * 0.6,
          0.95 + ((i / 14) | 0) * 0.9,
          ((i / 14) | 0) * 1.6 + 0.1,
          CLOTHES[(i * 5) % 8],
          a,
          1.05,
          PI
        );
    });
    for (let i = 0; i < 26; i++) {
      const t = (i / 26) * 2 * PI + 0.06,
        x = T.x + cos(t) * (T.rx - 9),
        z = T.z + sin(t) * (T.rz - 9);
      k.at(x, GY, z, () => {
        for (let j = 0; j < 2; j++)
          k.at(0, j * 0.5, 0, () => k.ring(0.5, 0.24, 0, 0.25, 0, j ? 'white' : INK_, { n: 12, m: 6 }), 0, PI / 2);
      });
    }
    k.at(T.x, GY, T.z, () => {
      for (const [x, z, q] of [
        [-14, 0, 1.6],
        [14, 3, 1.8],
        [0, -4, 2]
      ])
        tree(k, a, x, 0, z, q);
      k.lathe(
        [
          [5, 0.02],
          [0, 0.06]
        ],
        'sky',
        20
      );
    });
  }
  const m = k.mesh();
  while (m.children.length) {
    m.children[0].frustumCulled = false;
    g.add(m.children[0]);
  }
  scene.add(g);
  g.visible = false;
}
// the land opens like a pop-up book while you climb into a seat
function showLand(s) {
  const g = out.g;
  if (!g) return;
  const on = s > 0.35 && !(ride && ride.scene);
  g.visible = on;
  if (on) {
    const q = smooth(clamp((s - 0.35) / 0.6, 0, 1));
    g.scale.set(1, max(0.01, q), 1);
    g.position.y = GY * (1 - q);
  }
}
// push something round at x, z with radius r out of the trees; says whether it touched one
function offTrees(p, r) {
  let hit = false;
  for (const t of out.trees) {
    const dx = p.x - t.x,
      dz = p.z - t.z,
      q = t.r + r;
    if (abs(dx) > q || abs(dz) > q) continue;
    const l = hypot(dx, dz);
    if (l < q) {
      p.x = t.x + (dx / (l || 1)) * q;
      p.z = t.z + (dz / (l || 1)) * q;
      hit = true;
    }
  }
  return hit;
}
const inLake = (x, z, m = 0) => ((x - out.L.x) / (out.L.rx + m)) ** 2 + ((z - out.L.z) / (out.L.rz + m)) ** 2 < 1;
// ground under a wheel or a foot anywhere, on the board or outside
const groundAll = (x, z, y) => (at(floor(x / S + W / 2), floor(z / S + H / 2)) >= 0 ? groundAt(x, z, y) : GY);
