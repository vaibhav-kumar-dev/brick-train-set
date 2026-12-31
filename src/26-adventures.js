/* ----- Worlds of their own for adventures: a camera that flies freely, a painted sky, haze and darkness ----- */
const _po = { p: new THREE.Vector3(), q: new THREE.Quaternion(), fov: 60 },
  blackTex = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1, THREE.RGBAFormat);
const lookRoom = (o = _po) => {
  roomCam.clearViewOffset();
  roomCam.aspect = vw / vh;
  roomCam.fov = o.fov;
  roomCam.near = 0.15;
  roomCam.far = 1200;
  roomCam.position.copy(o.p);
  roomCam.quaternion.copy(o.q);
  roomCam.updateProjectionMatrix();
  roomCam.updateMatrixWorld();
};
const domeSky = (top, low, glow) => {
  const g = new THREE.SphereGeometry(700, 24, 14),
    P = g.attributes.position,
    c = [],
    a = col(top),
    b = col(low);
  for (let i = 0; i < P.count; i++) {
    const t = smooth(clamp((P.getY(i) / 700) * 1.7 + 0.02, 0, 1));
    for (let j = 0; j < 3; j++) c.push(lerp(b[j], a[j], t));
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  const m = new THREE.Mesh(
    g,
    new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, depthWrite: false, toneMapped: false })
  );
  m.renderOrder = -9;
  m.frustumCulled = false;
  return m;
};
const sunAt = (s, x, y, z, r = 60) => {
  const l = s.children.find(q => q.isDirectionalLight);
  l.position.set(x - 24, y + 46, z + 26);
  l.target.position.set(x, y, z);
  l.target.updateMatrixWorld();
  if (l.R != r) {
    l.R = r;
    Object.assign(l.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 160 });
    l.shadow.camera.updateProjectionMatrix();
  }
};
// haze is mixed in before the tone curve, so take the colour that the curve turns into the wanted one
const hazeOf = c => {
  const q = col(c).map(v => (v < 0.52 ? v : 0.52 - 0.48 * Math.log(max(0.05, 1 - (v - 0.52) / 0.48))));
  return new THREE.Color(...q).convertLinearToSRGB();
};
function skyIn(r, top, low, haze, { n = 14, d = 150, y = 34, land } = {}) {
  r.haze = haze;
  r.hazeC = hazeOf(low);
  r.scene.add((r.sky = domeSky(top, low)));
  const g = (r.air = new THREE.Group()),
    q = rng(31);
  if (n)
    g.add(
      crowd(
        k => {
          for (let j = 0; j < 4; j++) {
            const w = 4 - abs(j - 1.4) * 1.1,
              h = 2.6 - abs(j - 1.4) * 0.7;
            k.box(w, h, 3.2, (j - 1.5) * 2.3, 0, q() * 0.8, 'white', 0.4, 1);
            k.studs(2, 2, (j - 1.5) * 2.3, h, 0, 'white', 0.36, 0.26);
          }
        },
        Array.from({ length: n }, (_, i) => {
          const a = (i / n) * 2 * PI + q() * 0.3,
            u = d * (0.7 + q() * 0.6);
          return [cos(a) * u, y * (0.7 + q() * 0.8), sin(a) * u, 3 + q() * 3, q() * 6];
        }),
        false
      )
    );
  if (land) {
    const m = new THREE.Mesh(
      white(k => k.box(1400, 0.4, 1400, 0, -0.4, 0, land, 0.01)),
      MAT.p
    );
    m.receiveShadow = true;
    m.frustumCulled = false;
    r.scene.add((r.land3 = m));
  }
  r.scene.add(g);
  return g;
}
const addToy = (r, f, o) => {
    const t = toy(f, o);
    r.scene.add(t.g);
    (r.toys = r.toys || []).push(t);
    return t;
  },
  dropToy = (r, t) => {
    if (!t) return;
    r.scene.remove(t.g);
    trash(t.g);
    r.toys = (r.toys || []).filter(q => q != t);
  };

/* ----- Pirates: sail, fire the cannons, collect the map and dig for the treasure ----- */
function galleon(k, a, o = {}) {
  const hull = o.hull || '#8f5631',
    trim = o.trim || 'gold',
    sail = o.sail || '#fbf3df',
    P = [
      [-1.75, -5.2],
      [1.75, -5.2],
      [2.15, -2.4],
      [2.1, 1.6],
      [1.35, 4.2],
      [0, 6],
      [-1.35, 4.2],
      [-2.1, 1.6],
      [-2.15, -2.4]
    ],
    lay = (s, y, h, c) =>
      k.at(
        0,
        y,
        0,
        () =>
          k.ext(
            P.map(p => [p[0] * s, p[1] * (0.9 + s * 0.1)]),
            h,
            0,
            0,
            0,
            c
          ),
        0,
        PI / 2
      );
  lay(0.66, -0.5, 0.7, mix(hull, 'black', 0.25));
  lay(0.84, 0.15, 0.7, hull);
  lay(0.97, 0.8, 0.7, mix(hull, 'white', 0.1));
  lay(1.03, 1.22, 0.18, trim);
  lay(0.94, 1.3, 0.12, '#d9a964');
  for (const s of [-1, 1])
    for (let i = 0; i < 8; i++) {
      const z = -4.6 + i * 0.95,
        x = z < -2.4 ? lerp(1.8, 2.15, (z + 5.2) / 2.8) : z < 1.6 ? 2.12 : lerp(2.1, 1.35, (z - 1.6) / 2.6);
      k.box(0.16, 0.5, 0.6, s * x, 1.3, z, i % 2 ? hull : mix(hull, 'white', 0.14), 0.04);
    }
  k.box(3.3, 1.5, 2.2, 0, 1.3, -4, mix(hull, 'white', 0.06), 0.08);
  k.box(3.5, 0.16, 2.4, 0, 2.8, -4, trim, 0.04);
  for (const s of [-1, 1]) {
    k.on('w', () => {
      k.box(0.5, 0.5, 0.06, s * 0.8, 1.8, -5.12, '#ffd36b', 0.02);
      k.box(0.06, 0.5, 0.5, s * 1.67, 1.8, -4, '#ffd36b', 0.02);
    });
    k.box(0.14, 0.5, 2.3, s * 1.65, 2.9, -4, hull, 0.04);
    k.on('b', () => k.ball(0.2, s * 1.5, 3.6, -5, '#ffe08a', 8));
  }
  k.at(0, 3.3, -3.4, () => {
    k.ring(0.5, 0.07, 0, 0.3, 0, 'brown', { n: 16, m: 6 });
    for (let i = 0; i < 4; i++) k.at(0, 0.3, 0, () => k.rod([0, -0.62, 0], [0, 0.62, 0], 0.04, 'brown', 5), 0, 0, (i * PI) / 4);
  });
  for (const s of [-1, 1])
    for (const z of [-1.6, 0.1, 1.8])
      k.at(s * (z > 1 ? 1.75 : 2), 1.55, z, () =>
        k.at(
          0,
          0,
          0,
          () =>
            k.lathe(
              [
                [0.17, -0.4],
                [0.24, -0.3],
                [0.18, 0.5],
                [0.22, 0.62],
                [0.14, 0.62],
                [0.12, 0.2]
              ],
              '#2b2e39',
              10
            ),
          0,
          0,
          (-s * PI) / 2
        )
      );
  const sheet = (y, z, w, h) => {
    k.rod([-w / 2 - 0.2, y + h / 2, z], [w / 2 + 0.2, y + h / 2, z], 0.09, 'brown', 6);
    k.at(0, y, z + 0.35, () => k.blob(w / 2, h / 2, 0.34, 0, 0, 0, sail, { e: 0.35, f: 0.4, n: 18, m: 9 }));
    if (o.stripe)
      for (let i = -1; i < 2; i += 2)
        k.at(0, y + i * h * 0.22, z + 0.4, () =>
          k.blob((w / 2) * 0.98, h * 0.09, 0.34, 0, 0, 0, o.stripe, { e: 0.4, f: 0.4, n: 16, m: 6 })
        );
  };
  for (const [z, h, w] of [
    [2.6, 7.2, 3.2],
    [-0.6, 9, 4.2],
    [-3.9, 7.6, 2.8]
  ]) {
    k.rod([0, 1.2, z], [0, h, z], 0.16, 'brown', 8);
    sheet(h * 0.42 + 0.9, z, w, h * 0.34);
    sheet(h * 0.78 + 0.3, z, w * 0.76, h * 0.26);
    k.ball(0.16, 0, h, z, trim, 7);
  }
  k.cyl(0.5, 0.5, 0, 7.4, -0.6, 'brown', { n: 10 });
  k.rod([0, 1.6, 5.2], [0, 2.9, 8], 0.12, 'brown', 7);
  a.flag(0, 8.8, -0.6, 'black');
  a.move(
    0,
    0,
    0,
    g => {
      g.ball(0.15, 0.55, 8.95, -0.62, 'white', 8);
      g.rod([0.4, 8.68, -0.6], [0.72, 8.84, -0.6], 0.03, 'white', 4);
      g.rod([0.4, 8.84, -0.6], [0.72, 8.68, -0.6], 0.03, 'white', 4);
    },
    (g, t) => {
      g.rotation.y = -0.5 + sin(t * 3) * 0.25;
    }
  );
  if (!o.ghost) {
    person2(k, 0, 3, -4.2, 3, 0, 1.1);
    person2(k, -0.9, 1.36, 1, 5, 0.6, 1);
    person2(k, 0.9, 1.36, 2.4, 6, -0.8, 1);
  } else
    for (const [x, y, z] of [
      [0, 3.2, -4.2],
      [0.7, 1.6, 1]
    ])
      k.on('g', () => {
        k.blob(0.4, 0.65, 0.4, x, y + 0.6, z, '#d9fff2', { n: 12, m: 8 });
      });
}
const isle3 = (k, a, i, R1) => {
  const r = rng(i * 77 + 9),
    th = BASES.summer;
  k.blob(R1 * 1.12, 1.5, R1 * 1.02, 0, -0.5, 0, '#f0d79a', { e: 0.8, f: 0.9, n: 26, m: 8 });
  k.blob(R1 * 0.8, 2.6, R1 * 0.74, 0, -0.2, 0, '#6cc255', { e: 0.75, f: 0.9, n: 22, m: 8 });
  for (let j = 0; j < 9; j++) {
    const t = r() * 6.3,
      d = R1 * (0.2 + r() * 0.55);
    palm(k, a, cos(t) * d, 1.4, sin(t) * d, 1.1 + r() * 0.6);
  }
  for (let j = 0; j < 7; j++) {
    const t = r() * 6.3,
      d = R1 * (0.85 + r() * 0.3);
    k.blob(0.9 + r() * 1.4, 0.8 + r(), 0.9 + r(), cos(t) * d, 0, sin(t) * d, th.rock[j % 3], { e: 0.6, f: 0.7, n: 9, m: 6 });
  }
  if (i % 3 == 0)
    k.at(1, 1.9, 0, () => {
      k.lathe(
        [
          [3.4, 0],
          [2.6, 4],
          [1.8, 6.4],
          [1.2, 7.2]
        ],
        ['#7d8593', '#8d95a3', '#717988'],
        9,
        0
      );
      k.on('b', () =>
        k.lathe(
          [
            [1.15, 7.1],
            [0, 7]
          ],
          'orange',
          9
        )
      );
    });
  else if (i % 3 == 1)
    k.at(-1, 2, 1, () => {
      for (const [x, z, q] of [
        [0, 0, 1],
        [4, 2, 0.8]
      ])
        k.at(
          x,
          0,
          z,
          () => {
            k.cyl(1.5, 1.6, 0, 0, 0, '#d9a964', { n: 10 });
            k.at(0, 1.5, 0, () =>
              k.lathe(
                [
                  [2.3, 0],
                  [0, 2.2]
                ],
                '#b98a3e',
                10
              )
            );
            k.box(0.8, 1.1, 0.2, 0, 0, 1.45, 'brown', 0.03);
          },
          0.6,
          0,
          0,
          q
        );
    });
  else
    k.at(0, 1.8, 0, () => {
      k.blob(3.2, 3.6, 2.8, 0, 2, 0, '#d9dbe2', { e: 0.8, n: 16, m: 10 });
      for (const s of [-1, 1]) k.blob(0.8, 0.9, 0.5, s * 1.2, 2.8, 2.3, '#2b2e39', { n: 12, m: 8 });
      k.ext(
        [
          [-0.35, 0],
          [0.35, 0],
          [0, 0.7]
        ],
        0.4,
        0,
        1.6,
        2.7,
        '#2b2e39'
      );
      for (let j = -2; j < 3; j++) k.box(0.5, 0.8, 0.5, j * 0.62, 0.1, 2.3 - abs(j) * 0.16, '#fdfcf7', 0.1);
    });
};
GAMES.pirate = {
  n: 'Pirates',
  room: 1,
  look: 1,
  pad: ['Sails up', 'Sails down', 'Left', 'Right', 0],
  fire: ['boost', 'Fire!'],
  unit: 'knots',
  raw: 1,
  acts: ['far4'],
  tip: [
    'Arrow keys steer the ship and set the sails, Space fires the cannons at the ghost ships. Find the four pieces of the map.',
    'The arrows steer the ship and set the sails. Fire! shoots at the ghost ships. Find the four pieces of the map.'
  ],
  ACTS: {
    far4: [
      'eye',
      'Other view',
      (b, r) => {
        r.zoom = ((r.zoom || 0) + 1) % 3;
      }
    ]
  },
  start(r) {
    const s = (r.scene = room('#bfe6ff'));
    skyIn(r, '#2f8fe6', '#c4e9ff', 0.0042, { n: 16, d: 170, y: 42 });
    document.body.classList.add('inside', 'sea3');
    const N = SMALL ? 44 : 62,
      Q = (r.Q = 5),
      M = N * N,
      sea2 = (r.sea = new THREE.InstancedMesh(SHAPE.wave[1], MAT.q, M)),
      c = new THREE.Color(),
      rr = rng(8);
    r.N = N;
    for (let i = 0; i < M; i++) sea2.setColorAt(i, c.setRGB(...col(rr() < 0.012 ? '#c9f1ff' : BLUES[(rr() * 3) | 0])));
    sea2.frustumCulled = false;
    sea2.receiveShadow = true;
    s.add(sea2);
    const deep = new THREE.Mesh(
      white(k => k.box(1400, 0.4, 1400, 0, -0.4, 0, '#2ba2ee', 0.01)),
      MAT.p
    );
    deep.frustumCulled = false;
    deep.position.y = -0.75;
    r.deep3 = deep;
    s.add(deep);
    r.I = Array.from({ length: 7 }, (_, i) => {
      const t = (i / 7) * 2 * PI + 0.3,
        d = 105 + (i % 3) * 42,
        R1 = 11 + (i % 3) * 3;
      const g = addToy(r, (k, a) => isle3(k, a, i, R1), { seed: i + 1 });
      g.g.position.set(cos(t) * d, 0, sin(t) * d);
      return { x: cos(t) * d, z: sin(t) * d, R: R1, g };
    });
    r.X = r.I[(random() * 7) | 0];
    r.b = { p: new THREE.Vector3(0, 0, 0), yaw: 0, v: 6, st: 0, t: addToy(r, (k, a) => galleon(k, a, { stripe: 'red' })) };
    r.p = r.b.p;
    r.sail = 2;
    r.hp = 8;
    r.E = [];
    r.B = [];
    r.L = [];
    r.map = 0;
    r.load = 1;
    r.cy = 0;
    r.gy = r.gp = 0;
    r.sunk = 0;
    r.dig = 0;
    r.nf = 0;
    for (let i = 0; i < 2; i++) this.foe(r);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * 6.28 + 0.4,
        d = 34 + ((i * 37) % 70);
      this.float(r, cos(a) * d, sin(a) * d);
    }
    r.arrow = pointer3();
    s.add(r.arrow);
    r.balls = new THREE.InstancedMesh(
      white(k => k.ball(0.42, 0, 0, 0, '#ffffff', 9)),
      MAT.p,
      40
    );
    r.balls.frustumCulled = false;
    for (let i = 0; i < 40; i++) r.balls.setColorAt(i, c.setRGB(...col('black')));
    s.add(r.balls);
  },
  float(r, x, z, map) {
    const mend = !map && ++r.nf % 3 == 0;
    r.L.push({
      x,
      z,
      map,
      mend,
      t: 0,
      g: addToy(r, (k, a) =>
        mend
          ? k.at(0, 0.2, 0, () => {
              for (let i = 0; i < 3; i++) k.box(2, 0.22, 0.5, 0, i * 0.24, (i % 2) * 0.2 - 0.1, ['#d9a964', '#c99650', '#e3b97a'][i], 0.04);
              k.on('b', () => {
                k.box(0.24, 0.08, 0.9, 0, 0.74, 0, '#3fc45a', 0.02);
                k.box(0.9, 0.08, 0.24, 0, 0.74, 0, '#3fc45a', 0.02);
              });
            })
          : map
            ? (k.box(1.7, 0.1, 1.3, 0, 0.8, 0, '#f0d79a', 0.03),
              k.rod([-0.85, 0.85, -0.65], [-0.85, 0.85, 0.65], 0.12, '#d9b875', 6),
              k.rod([0.85, 0.85, -0.65], [0.85, 0.85, 0.65], 0.12, '#d9b875', 6),
              k.box(0.5, 0.04, 0.1, 0.2, 0.9, 0, 'red', 0.01),
              k.on('b', () => k.ring(1.3, 0.07, 0, 0.5, 0, 'yellow', { n: 18, m: 5 })))
            : k.at(
                0,
                0.5,
                0,
                () => {
                  k.tube(0.55, 1.4, 0, 0, -0.7, '#a9743f', { n: 12 });
                  for (const z of [-0.4, 0.4]) k.ring(0.57, 0.05, 0, 0, z, 'gold', { n: 14, m: 5 });
                  k.stud(0, 0.5, 0, 'gold', 0.3, 0.2);
                },
                1
              )
      )
    });
  },
  foe(r) {
    const a = random() * 6.3,
      d = 75 + random() * 25,
      p = new THREE.Vector3(r.p.x + cos(a) * d, 0, r.p.z + sin(a) * d);
    r.E.push({
      p,
      yaw: random() * 6,
      v: 6,
      st: 0,
      hp: 3,
      wait: 3 + random() * 2,
      side: random() < 0.5 ? 1 : -1,
      t: addToy(r, (k, a) => galleon(k, a, { ghost: 1, hull: '#3f6f6a', trim: '#8ff0c8', sail: '#bfeedd' }))
    });
  },
  boat(b, dt, x, v) {
    b.st = lerp(b.st, x, ease(dt, 1.6));
    b.v = lerp(b.v, v, ease(dt, 0.7));
    b.yaw -= b.st * dt * 0.55 * clamp(b.v / 6, 0.25, 1.2);
    b.p.x -= sin(b.yaw) * b.v * dt;
    b.p.z -= cos(b.yaw) * b.v * dt;
    const g = b.t.g;
    g.position.set(b.p.x, 0.15 + sin(clock * 1.3 + b.p.x * 0.06) * 0.3 - (b.sink || 0), b.p.z);
    g.rotation.set(
      sin(clock * 1.1 + b.p.z * 0.05) * 0.045 + (b.sink || 0) * 0.06,
      b.yaw + PI,
      b.st * 0.12 + sin(clock * 0.9 + b.p.x * 0.04) * 0.05 + (b.sink || 0) * 0.09
    );
    b.t.tick(dt);
    if (b.v > 2 && random() < dt * b.v * 3) {
      const q = random() < 0.5 ? 1 : -1,
        c = cos(b.yaw),
        s = sin(b.yaw),
        f = random() < 0.5 ? 4.6 : -5;
      puffs.add(b.p.x - s * f + c * q * 1.6, 0.35, b.p.z - c * f - s * q * 1.6, c * q * 3, 1.6, -s * q * 3, 0.42, 1, 'white', { g: 3 });
    }
  },
  shot(r, b, tx, tz, mine) {
    const s = sin(b.yaw),
      c = cos(b.yaw),
      dx = tx - b.p.x,
      dz = tz - b.p.z,
      side = dx * c - dz * s > 0 ? 1 : -1,
      T1 = clamp(hypot(dx, dz) / 34, 0.7, 2.2);
    for (let i = -1; i < 2; i++) {
      const o = i * 1.7,
        x = b.p.x + c * side * 2.4 - s * o,
        z = b.p.z - s * side * 2.4 - c * o,
        e = mine ? 1.6 : 6;
      r.B.push({
        x,
        y: 1.9,
        z,
        vx: (tx - x + (random() - 0.5) * e) / T1,
        vz: (tz - z + (random() - 0.5) * e) / T1,
        vy: 9.5 * T1 - 1 / T1,
        mine
      });
      for (let j = 0; j < 4; j++)
        puffs.add(x, 2, z, c * side * 6 + random() - 0.5, 1 + random(), -s * side * 6 + random() - 0.5, 0.7, 0.8, 'white');
    }
    sfx.vol = mine ? 1 : clamp(1 - hypot(dx, dz) / 90, 0.15, 0.7);
    sfx.hiss(260, 80, 0, 0.4, 1, 0.6);
    sfx.tone(110, 46, 0, 0.3, 0.5, 'sine', 0.004);
    sfx.vol = 1;
  },
  fireDown(r) {
    if (r.done) return;
    const near = r.X && r.map >= 4 && hypot(r.X.x - r.p.x, r.X.z - r.p.z) < r.X.R + 13;
    if (near) return;
    if (r.load < 1) return;
    r.load = 0;
    let b = null,
      bd = 62;
    for (const e of r.E)
      if (!e.sink) {
        const d = hypot(e.p.x - r.p.x, e.p.z - r.p.z);
        if (d < bd) {
          bd = d;
          b = e;
        }
      }
    const y = r.b.yaw;
    if (b) {
      const T1 = clamp(bd / 34, 0.7, 2.2);
      this.shot(r, r.b, b.p.x - sin(b.yaw) * b.v * T1, b.p.z - cos(b.yaw) * b.v * T1, 1);
    } else for (const q of [1, -1]) this.shot(r, r.b, r.p.x + cos(y) * 34 * q, r.p.z - sin(y) * 34 * q, 1);
  },
  step(r, dt) {
    const q = inPut(r);
    if (!r.done) {
      if (q.y) r.sail = clamp(r.sail + q.y * dt * 2.4, 0, 3);
    }
    this.boat(r.b, dt, r.done ? 0 : q.x, r.done ? 2 : r.sail * 4.2);
    r.moving = true;
    r.load = min(1, r.load + dt / 1.15);
    for (const i of r.I) {
      for (const b of [r.b, ...r.E]) {
        const d = hypot(b.p.x - i.x, b.p.z - i.z),
          m = i.R + 5;
        if (d < m && d > 0.1) {
          b.p.x = i.x + ((b.p.x - i.x) / d) * m;
          b.p.z = i.z + ((b.p.z - i.z) / d) * m;
          if (b == r.b && b.v > 5) {
            sfx.hiss(300, 120, 0, 0.3, 0.6, 1);
          }
          b.v *= 1 - dt * 1.4;
        }
      }
      i.g.g.visible = hypot(i.x - r.p.x, i.z - r.p.z) < 330;
    }
    // the ghost ships
    for (const e of r.E) {
      if (e.sink) {
        e.sink += dt * 1.5;
        this.boat(e, dt, 0, 0);
        if (random() < dt * 18) puffs.add(e.p.x + (random() - 0.5) * 6, 0.5, e.p.z + (random() - 0.5) * 6, 0, 3, 0, 0.8, 1.2, 'white');
        if (e.sink > 9) e.gone = 1;
        continue;
      }
      const dx = r.p.x - e.p.x,
        dz = r.p.z - e.p.z,
        d = hypot(dx, dz),
        a0 = atan2(-dx, -dz),
        want = d > 46 ? a0 : a0 + ((e.side * PI) / 2) * clamp(1.3 - (d - 24) / 60, 0.6, 1.25),
        w = want - e.yaw,
        t = w - round(w / 2 / PI) * 2 * PI;
      this.boat(e, dt, clamp(-t * 1.6, -1, 1), d > 60 ? 9 : 6.4);
      if ((e.wait -= dt) < 0 && d < 52 && !r.done) {
        e.wait = 5 + random() * 2.6;
        const T1 = clamp(d / 34, 0.7, 2.2);
        this.shot(
          r,
          e,
          r.p.x - sin(r.b.yaw) * r.b.v * T1 * 0.8 + (random() - 0.5) * 7,
          r.p.z - cos(r.b.yaw) * r.b.v * T1 * 0.8 + (random() - 0.5) * 7
        );
      }
      if (d > 210) {
        const a = random() * 6.3;
        e.p.set(r.p.x + cos(a) * 90, 0, r.p.z + sin(a) * 90);
      }
    }
    for (const e of r.E.filter(e => e.gone)) {
      dropToy(r, e.t);
      r.E.splice(r.E.indexOf(e), 1);
      if (r.map < 4 || r.E.length < 1) this.foe(r);
    }
    const o = new THREE.Object3D();
    let n = 0;
    r.B = r.B.filter(b => {
      b.vy -= 19 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.z += b.vz * dt;
      if (b.mine)
        for (const e of r.E)
          if (!e.sink && b.y < 6 && hypot(b.x - e.p.x, b.z - e.p.z) < 4) {
            e.hp--;
            for (let j = 0; j < 12; j++)
              chips.add(
                b.x,
                2.5,
                b.z,
                (random() - 0.5) * 12,
                5 + random() * 5,
                (random() - 0.5) * 12,
                0.8,
                1.3,
                j % 2 ? 'brown' : '#8ff0c8',
                { g: 16, grow: 0, spin: 8 }
              );
            sfx.pop();
            if (e.hp <= 0) {
              e.sink = 0.01;
              r.sunk++;
              r.score += 100;
              const map = r.map + r.L.filter(l => l.map).length < 4;
              for (let j = 0; j < 4; j++) this.float(r, e.p.x + (j - 1.5) * 3.4, e.p.z + (j % 2) * 3, map && j == 1);
              tell('Ghost ship sunk! Pick up what floats');
              sfx.cheer();
            }
            return false;
          }
      if (!b.mine && b.y < 5 && hypot(b.x - r.p.x, b.z - r.p.z) < 3.4 && !r.done) {
        r.hp--;
        r.hurt = 0.5;
        sfx.pop();
        sfx.oops();
        for (let j = 0; j < 9; j++)
          chips.add(b.x, 2.5, b.z, (random() - 0.5) * 10, 5 + random() * 4, (random() - 0.5) * 10, 0.7, 1.2, 'brown', {
            g: 16,
            grow: 0,
            spin: 8
          });
        if (r.hp <= 0)
          showResult({
            k: 'pirate',
            n: r.score,
            title: 'Your ship needs a new hull',
            stars: r.map > 2 ? 1 : 0,
            lines: [r.sunk + ' ghost ships sunk', r.map + ' of 4 map pieces'],
            unit: ' points'
          });
        return false;
      }
      if (b.y < 0) {
        for (let j = 0; j < 7; j++)
          puffs.add(b.x, 0.3, b.z, (random() - 0.5) * 3, 5 + random() * 4, (random() - 0.5) * 3, 0.3, 0.9, 'white', { g: 14 });
        return false;
      }
      o.position.set(b.x, b.y, b.z);
      o.updateMatrix();
      if (n < 40) r.balls.setMatrixAt(n++, o.matrix);
      return true;
    });
    r.balls.count = n;
    r.balls.instanceMatrix.needsUpdate = true;
    r.hurt = max(0, (r.hurt || 0) - dt);
    r.L = r.L.filter(l => {
      l.t += dt;
      l.g.g.position.set(l.x, sin(clock * 1.8 + l.x) * 0.3, l.z);
      l.g.g.rotation.y += dt * 0.5;
      const d = hypot(l.x - r.p.x, l.z - r.p.z);
      if (d < 6.5) {
        dropToy(r, l.g);
        burst(l.x, 1.5, l.z, 14, 6, 3);
        if (l.map) {
          r.map++;
          sfx.magic();
          tell(r.map < 4 ? 'Map piece ' + r.map + ' of 4!' : 'The map is complete! Sail to the light');
          if (r.map == 4) {
            r.ray = beam(90, 2.4, 3.4, '#ffd640');
            r.ray.material = SHAFT;
            r.ray.rotation.x = -PI / 2;
            r.ray.position.set(r.X.x, 1, r.X.z);
            r.scene.add(r.ray);
          }
        } else if (l.mend) {
          r.hp = min(8, r.hp + 2);
          r.score += 10;
          tell('Planks! The ship is mended');
          sfx.bell();
        } else {
          pay(4);
          r.score += 10;
          sfx.note2((random() * 9) | 0, 0);
        }
        return false;
      }
      if (l.map && d > 120) {
        l.x = r.p.x + 40;
        l.z = r.p.z;
      }
      return true;
    });
    const X = r.X,
      dx = X.x - r.p.x,
      dz = X.z - r.p.z,
      dd = hypot(dx, dz),
      shore = r.map >= 4 && dd < X.R + 13;
    if (shore && !r.done) {
      fireLabel(['down', 'Dig!']);
      if (held.fire) {
        r.dig += dt / 3;
        if (random() < dt * 16)
          chips.add(X.x + (random() - 0.5) * 3, 3, X.z + 6, (random() - 0.5) * 6, 7, 3, 0.6, 1, 'tan', { g: 14, grow: 0 });
        if (random() < dt * 5) sfx.hiss(500, 200, 0, 0.1, 0.5, 1);
        if (r.dig >= 1) {
          const c = addToy(r, (k, a) => BRICK[20].make(k, a, 'brown', 63, { key: 'x' }));
          c.g.position.set(r.p.x + dx * 0.5, 1.5, r.p.z + dz * 0.5);
          c.g.scale.setScalar(3);
          if (c.a.chests) c.a.chests.x.userData.open = 1;
          pay(60);
          r.score += 400;
          burst(c.g.position.x, 5, c.g.position.z, 60, 14, 8);
          showResult({
            k: 'pirate',
            n: r.score,
            title: 'You found the treasure!',
            stars: r.hp > 5 ? 3 : r.hp > 2 ? 2 : 1,
            lines: ['+60 coins', r.sunk + ' ghost ships sunk, ' + r.hp + ' of 8 planks left'],
            unit: ' points'
          });
        }
      }
    } else fireLabel(['boost', 'Fire!']);
    let goal = null;
    if (r.map >= 4) goal = X;
    else {
      const m = r.L.find(l => l.map);
      if (m) goal = m;
      else {
        let bd = 1e9;
        for (const e of r.E)
          if (!e.sink) {
            const d = hypot(e.p.x - r.p.x, e.p.z - r.p.z);
            if (d < bd) {
              bd = d;
              goal = { x: e.p.x, z: e.p.z };
            }
          }
      }
    }
    r.goalD = goal ? hypot(goal.x - r.p.x, goal.z - r.p.z) : 0;
    r.arrow.visible = !!goal && !r.done;
    if (goal) {
      aimPointer(r.arrow, _g3.set(r.p.x, 0, r.p.z).clone(), _g2.set(goal.x, 11, goal.z), 12.4);
      r.arrow.rotateX(0.62);
      r.arrow.scale.setScalar(1.9);
    }
    // the sea moves along with the ship
    const L = r.N * r.Q,
      M = r.sea.instanceMatrix.array;
    for (let i = 0, z = 0; z < r.N; z++)
      for (let x = 0; x < r.N; x++, i++) {
        const px = x * r.Q + L * round((r.p.x - x * r.Q) / L),
          pz = z * r.Q + L * round((r.p.z - z * r.Q) / L),
          j = i * 16;
        M[j] = M[j + 10] = r.Q;
        M[j + 5] = 2.6;
        M[j + 12] = px;
        M[j + 13] = -1.9;
        M[j + 14] = pz;
        M[j + 15] = 1;
      }
    r.sea.instanceMatrix.needsUpdate = true;
    for (const m of [r.deep3, r.sky, r.air]) {
      m.position.x = r.p.x;
      m.position.z = r.p.z;
    }
    sunAt(r.scene, r.p.x, 0, r.p.z, 46);
    const f = [1, 1.55, 0.62][r.zoom || 0];
    r.deep = 1;
    chase(r, _po, dt, r.p, r.b.yaw, 21 * f, 8.5 * f, 9, 2.4, 58);
    if (r.hurt) {
      _po.p.x += (random() - 0.5) * r.hurt;
      _po.p.y += (random() - 0.5) * r.hurt;
    }
    lookRoom();
  },
  hud(r) {
    return {
      v: r.b.v,
      s:
        r.map < 4
          ? 'Map ' + r.map + ' of 4 · next ' + round(r.goalD) + ' m'
          : r.goalD < r.X.R + 13
            ? 'Hold Dig!'
            : 'Sail to the treasure, ' + round(r.goalD) + ' m',
      bars: [
        { n: 'Hull', v: r.hp / 8, c: r.hp < 4 ? '#e5322d' : '#3fae49' },
        r.dig ? { n: 'Dig', v: r.dig, c: '#ffd640' } : { n: 'Cannons', v: r.load, c: '#4fc0f7' }
      ]
    };
  },
  pose(r, o) {
    o.p.set(0, 60, 0);
    o.q.identity();
    o.fov = 50;
  },
  end(r) {
    document.body.classList.remove('sea3');
    leaveRoom(r);
  }
};

/* ----- The ghost train: a ride through a dark house. Shine your lamp at whatever jumps out ----- */
const SCARE = {
  ghost(k, a) {
    const c = '#f4f6ff';
    a.move(
      0,
      0,
      0,
      g => {
        g.lathe(
          [
            [0.95, -0.5],
            [0.9, 0.4],
            [0.78, 1.3],
            [0.5, 1.95],
            [0, 2.2]
          ],
          c,
          16,
          1
        );
        for (let i = 0; i < 7; i++) g.ball(0.3, cos(i * 0.9) * 0.75, -0.55, sin(i * 0.9) * 0.75, c, 7);
        for (const s of [-1, 1]) {
          g.blob(0.17, 0.26, 0.1, s * 0.3, 1.35, 0.68, '#20222c', { n: 10, m: 7 });
          g.at(
            s * 0.95,
            0.9,
            0.25,
            () =>
              g.lathe(
                [
                  [0.24, 0],
                  [0.1, 0.6],
                  [0, 0.7]
                ],
                c,
                8,
                1
              ),
            0,
            0.4,
            -s * 0.9
          );
        }
        g.blob(0.2, 0.3, 0.1, 0, 0.82, 0.82, '#20222c', { n: 10, m: 7 });
        for (const s of [-1, 1]) g.blob(0.13, 0.07, 0.05, s * 0.5, 1.05, 0.74, 'pink', { n: 8, m: 5 });
      },
      (g, t) => {
        g.position.y = sin(t * 3) * 0.18;
        g.rotation.z = sin(t * 2.3) * 0.1;
      }
    );
  },
  spider(k, a) {
    a.move(
      0,
      0,
      0,
      g => {
        g.rod([0, 0.8, 0], [0, 9, 0], 0.03, 'white', 4);
        g.ball(0.8, 0, 0, -0.2, '#4b2f7a', 14);
        g.ball(0.5, 0, -0.05, 0.7, '#5d3a96', 12);
        for (const s of [-1, 1]) {
          g.ball(0.2, s * 0.2, 0.15, 1.08, 'white', 10);
          g.ball(0.1, s * 0.22, 0.15, 1.24, '#20222c', 7);
          for (let i = 0; i < 4; i++)
            g.pipe(
              [
                [s * 0.5, 0, 0.3 - i * 0.28],
                [s * 1.3, 0.7, 0.6 - i * 0.5],
                [s * 1.7, -0.7, 0.8 - i * 0.62]
              ],
              0.07,
              '#3b2560',
              5
            );
        }
        g.pipe(
          [
            [-0.16, -0.2, 1.12],
            [0, -0.28, 1.18],
            [0.16, -0.2, 1.12]
          ],
          0.03,
          'red',
          4
        );
      },
      (g, t) => {
        g.position.y = sin(t * 2) * 0.5;
        g.rotation.y = sin(t * 1.4) * 0.5;
      }
    );
  },
  bones(k, a) {
    const c = '#fbf6e6';
    a.move(
      0,
      0,
      0,
      g => {
        g.ball(0.42, 0, 2.55, 0, c, 14);
        g.box(0.44, 0.26, 0.34, 0, 2.02, 0.08, c, 0.08);
        for (const s of [-1, 1]) g.ball(0.12, s * 0.16, 2.56, 0.34, '#20222c', 8);
        g.rod([0, 0.95, 0], [0, 2.1, 0], 0.08, c, 6);
        for (let i = 0; i < 4; i++) g.ring(0.36 - i * 0.03, 0.05, 0, 0, 0, c, { n: 1 });
        for (let i = 0; i < 4; i++) g.at(0, 1.3 + i * 0.2, 0, () => g.ring(0.3 + i * 0.03, 0.05, 0, 0, 0, c, { n: 14, m: 5 }), 0, PI / 2);
        g.box(0.6, 0.16, 0.24, 0, 0.86, 0, c, 0.06);
        k.on('p', () => {});
      },
      (g, t) => {
        g.position.y = abs(sin(t * 5)) * 0.16;
        g.rotation.y = sin(t * 2.5) * 0.5;
      }
    );
    for (const s of [-1, 1]) {
      a.move(
        s * 0.42,
        2,
        0,
        g => {
          g.rod([0, 0, 0], [s * 0.35, -0.45, 0], 0.07, c, 6);
          g.rod([s * 0.35, -0.45, 0], [s * 0.5, 0.15, 0.1], 0.06, c, 6);
          g.ball(0.12, s * 0.5, 0.22, 0.1, c, 7);
        },
        (g, t) => {
          g.rotation.z = s * (0.6 + sin(t * 5) * 0.7);
        }
      );
      a.move(
        s * 0.2,
        0.86,
        0,
        g => {
          g.rod([0, 0, 0], [s * 0.06, -0.8, 0], 0.07, c, 6);
          g.ball(0.12, s * 0.08, -0.82, 0.08, c, 7);
        },
        (g, t) => {
          g.rotation.x = sin(t * 5 + s) * 0.5;
        }
      );
    }
  },
  mummy(k, a) {
    k.box(1.7, 3.2, 0.3, 0, 0, -0.5, '#8a5a33', 0.06);
    a.move(
      -0.85,
      0,
      -0.3,
      g => g.box(1.7, 3.2, 0.18, 0.85, 0, 0, '#a9743f', 0.06),
      (g, t) => {
        g.rotation.y = -1.9 + sin(t * 1.4) * 0.15;
      }
    );
    a.move(
      0,
      0,
      0.1,
      g => {
        for (let i = 0; i < 9; i++)
          g.at(0, 0.12 + i * 0.28, 0, () =>
            g.lathe(
              [
                [0.46 - (i > 6 ? 0.1 : 0), 0],
                [0.5 - (i > 6 ? 0.1 : 0), 0.14],
                [0.46 - (i > 6 ? 0.1 : 0), 0.28]
              ],
              i % 2 ? '#e9dcc0' : '#d9c8a4',
              12
            )
          );
        g.on('b', () => {
          for (const s of [-1, 1]) g.ball(0.09, s * 0.15, 2.3, 0.36, '#8ff06a', 7);
        });
        for (const s of [-1, 1]) g.rod([s * 0.4, 1.8, 0.1], [s * 0.35, 1.7, 1.1], 0.13, '#e9dcc0', 7);
      },
      (g, t) => {
        g.rotation.z = sin(t * 2.2) * 0.13;
        g.position.z = 0.1 + sin(t * 1.1) * 0.12;
      }
    );
  },
  bats(k, a) {
    for (let i = 0; i < 5; i++)
      a.move(
        0,
        0,
        0,
        g => {
          g.ball(0.24, 0, 0, 0, '#2b2140', 8);
          for (const s of [-1, 1]) {
            g.on('b', () => g.ball(0.05, s * 0.09, 0.05, 0.22, 'red', 5));
            g.at(s * 0.1, 0.2, 0, () =>
              g.lathe(
                [
                  [0.07, 0],
                  [0, 0.16]
                ],
                '#2b2140',
                4
              )
            );
            g.ext(
              [
                [s * 0.15, 0],
                [s * 1, 0.3],
                [s * 0.85, -0.1],
                [s * 0.55, -0.02],
                [s * 0.4, -0.22]
              ],
              0.05,
              0,
              0,
              0,
              '#3b2d5c'
            );
          }
        },
        (g, t) => {
          const q = t * 1.7 + i * 1.26;
          g.position.set(cos(q) * 1.5, sin(q * 2.1) * 0.7 + (i % 3) * 0.5, sin(q) * 1.3);
          g.rotation.y = -q;
          g.scale.x = 1 - abs(sin(t * 14 + i)) * 0.55;
        }
      );
  },
  witch(k, a) {
    k.at(0.9, 0, 0.5, () => {
      k.lathe(
        [
          [0.5, 0.1],
          [0.8, 0.4],
          [0.85, 0.8],
          [0.66, 1.1],
          [0.76, 1.2]
        ],
        '#2b2e39',
        16,
        1
      );
      k.on('b', () => {
        k.lathe(
          [
            [0.66, 1.1],
            [0, 1.12]
          ],
          '#7dff5a',
          14
        );
        for (let i = 0; i < 5; i++) k.ball(0.1 + (i % 3) * 0.04, cos(i * 1.3) * 0.35, 1.18, sin(i * 1.3) * 0.35, '#b9ff8a', 7);
        k.lathe(
          [
            [0.4, -0.05],
            [0.2, 0.3],
            [0, 0.4]
          ],
          'orange',
          7,
          1
        );
      });
    });
    a.move(
      -0.4,
      0,
      0,
      g => {
        g.lathe(
          [
            [0.62, 0],
            [0.5, 0.9],
            [0.26, 1.6]
          ],
          '#4a2f7a',
          12,
          1
        );
        g.ball(0.34, 0, 1.85, 0, '#9fd07a', 12);
        g.at(
          0,
          1.82,
          0.3,
          () =>
            g.lathe(
              [
                [0.08, 0],
                [0, 0.34]
              ],
              '#8abf66',
              6
            ),
          0,
          PI / 2
        );
        for (const s of [-1, 1]) g.ball(0.06, s * 0.13, 1.95, 0.29, 'yellow', 6);
        g.at(0, 2.05, 0, () => {
          g.lathe(
            [
              [0.72, 0],
              [0.7, 0.06],
              [0.34, 0.1],
              [0.2, 0.6],
              [0, 1.15]
            ],
            '#2b2140',
            14,
            1
          );
        });
        g.rod([0.3, 1.3, 0.1], [1.1, 1.4, 0.5], 0.1, '#4a2f7a', 6);
        g.rod([1.1, 2, 0.5], [1.35, 0.9, 0.55], 0.05, 'brown', 5);
      },
      (g, t) => {
        g.rotation.y = 0.5 + sin(t * 2) * 0.35;
        g.position.y = abs(sin(t * 4)) * 0.06;
      }
    );
  },
  eyes3(k, a) {
    for (let i = 0; i < 6; i++)
      a.move(
        (((i * 7) % 5) - 2) * 0.62,
        0.5 + ((i * 3) % 6) * 0.44,
        0,
        g => {
          for (const s of [-1, 1]) {
            g.on('b', () => g.ball(0.13, s * 0.19, 0, 0, i % 2 ? 'yellow' : '#ff8a5a', 8));
            g.ball(0.06, s * 0.19, 0, 0.1, '#20222c', 6);
          }
        },
        (g, t) => {
          g.scale.y = (t * 0.7 + i * 0.37) % 1 < 0.12 ? 0.05 : 1;
          g.rotation.y = sin(t + i) * 0.5;
        }
      );
  },
  jack(k, a) {
    k.box(1.5, 1.2, 1.5, 0, 0, 0, 'purple', 0.08);
    for (let i = 0; i < 4; i++)
      k.at(
        0,
        0,
        0,
        () =>
          k.ext(
            shape.star.map(p => [p[0] * 1.3, p[1] * 1.3]),
            0.06,
            0,
            0.6,
            0.76,
            'yellow'
          ),
        (i * PI) / 2
      );
    a.move(
      0,
      1.2,
      0,
      g => {
        g.pipe(
          Array.from({ length: 26 }, (_, i) => [cos(i * 0.9) * 0.3, i * 0.055, sin(i * 0.9) * 0.3]),
          0.06,
          'steel',
          5
        );
        g.ball(0.55, 0, 1.9, 0, '#ffe6d0', 14);
        g.ball(0.15, 0, 1.9, 0.55, 'red', 9);
        for (const s of [-1, 1]) {
          g.ball(0.13, s * 0.22, 2.08, 0.43, 'white', 8);
          g.ball(0.07, s * 0.22, 2.08, 0.54, '#20222c', 6);
          g.at(
            s * 0.4,
            2.2,
            0,
            () => {
              g.lathe(
                [
                  [0.2, 0],
                  [0.1, 0.5],
                  [0, 0.7]
                ],
                s > 0 ? 'green' : 'hot',
                8,
                1
              );
              g.ball(0.1, 0, 0.74, 0, 'gold', 7);
            },
            0,
            0,
            -s * 0.7
          );
        }
        g.pipe(
          [
            [-0.25, 1.68, 0.48],
            [0, 1.55, 0.54],
            [0.25, 1.68, 0.48]
          ],
          0.05,
          'red',
          5
        );
      },
      (g, t) => {
        g.scale.y = 1 + sin(t * 6) * 0.22;
        g.rotation.z = sin(t * 4) * 0.2;
      }
    );
  }
};
GAMES.ghost = {
  n: 'Ghost train',
  room: 1,
  look: 1,
  aim: 1,
  unit: 'points',
  raw: 1,
  fire: ['bulb', 'Flash'],
  acts: ['ahead4', 'scream'],
  tip: [
    'Drag to look round. Point your lamp at the ghosts and press Space, or click them, before they reach you. They are all friendly, promise!',
    'Look round with your finger. Tap the ghosts, or point at them and press Flash, before they reach you. They are all friendly, promise!'
  ],
  ACTS: {
    ahead4: [
      'eye',
      'Look ahead',
      (b, r) => {
        turned.gy = turned.gp = 0;
      }
    ],
    scream: [
      'horn',
      'Scream',
      () => {
        sfx.wee();
      }
    ]
  },
  start(r) {
    const s = (r.scene = room('#0b0818'));
    r.dark = 1;
    r.shine = 0.14;
    r.haze = 0.024;
    r.hazeC = '#0b0818';
    for (const l of s.children)
      if (l.isDirectionalLight) l.intensity = 0.2;
      else if (l.isHemisphereLight) {
        l.intensity = 0.5;
        l.color.set('#8f7ad6');
        l.groundColor.set('#2b1c4a');
      }
    document.body.classList.add('inside', 'dark3');
    const C1 = [
        [0, 0],
        [0, 26],
        [10, 46],
        [34, 52],
        [56, 42],
        [64, 20],
        [56, -4],
        [36, -14],
        [22, -32],
        [30, -56],
        [56, -66],
        [84, -58],
        [98, -34],
        [96, -4],
        [104, 24],
        [126, 40],
        [152, 34],
        [166, 10],
        [160, -18],
        [140, -38],
        [136, -66],
        [156, -88],
        [184, -92]
      ],
      cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t),
      P = [];
    for (let i = 0; i + 1 < C1.length; i++) {
      const q = j => C1[clamp(j, 0, C1.length - 1)];
      for (let j = 0; j < 12; j++) {
        const t = j / 12;
        P.push([cr(q(i - 1)[0], q(i)[0], q(i + 1)[0], q(i + 2)[0], t), cr(q(i - 1)[1], q(i)[1], q(i + 1)[1], q(i + 2)[1], t)]);
      }
    }
    let L = [0];
    for (let i = 1; i < P.length; i++) L.push(L[i - 1] + hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    r.len = L[L.length - 1] - 3;
    r.at = (u, o) => {
      u = clamp(u, 0, r.len);
      let i = r.at.i || 0;
      while (i > 0 && L[i] > u) i--;
      while (L[i + 1] < u) i++;
      r.at.i = i;
      const t = (u - L[i]) / (L[i + 1] - L[i]),
        a = P[i],
        b = P[i + 1],
        c = P[min(P.length - 1, i + 2)],
        l = hypot(b[0] - a[0], b[1] - a[1]) || 1,
        m = hypot(c[0] - b[0], c[1] - b[1]) || 1,
        dx = lerp((b[0] - a[0]) / l, (c[0] - b[0]) / m, t),
        dz = lerp((b[1] - a[1]) / l, (c[1] - b[1]) / m, t),
        n = hypot(dx, dz) || 1;
      o.x = lerp(a[0], b[0], t);
      o.z = lerp(a[1], b[1], t);
      o.y = sin(u * 0.055) * 1.1 + 1.1;
      o.dx = dx / n;
      o.dz = dz / n;
      return o;
    };
    const F = [];
    for (let u = 0; u <= r.len; u += 1.6) F.push({ ...r.at(u, {}) });
    const rr = rng(66),
      W2 = 4.6,
      tone = ['#4a3b78', '#3f3368', '#55458a'],
      wall = addToy(r, (k, a) => {
        for (let i = 0; i + 1 < F.length; i++) {
          const S2 = F.slice(i, i + 2),
            c = tone[i % 3],
            room3 = floor(i / 26) % 4;
          k.on('m', () => {
            k.strip(S2, -W2, W2, -0.6, -0.3, room3 == 2 ? '#3f4a3a' : '#3a2f52');
            for (const s of [-1, 1]) {
              k.strip(S2, s * W2 - 0.2, s * W2 + 0.2, -0.4, 1.7, mix(c, 'black', 0.25));
              k.strip(S2, s * W2 - 0.12, s * W2 + 0.12, 1.7, 5.6, room3 == 1 ? '#5a2f4a' : room3 == 3 ? '#2f4a55' : c);
            }
            k.strip(S2, -W2, W2, 5.6, 5.8, '#2a2142', 1);
          });
          for (const s of [-0.8, 0.8]) k.strip(S2, s - 0.08, s + 0.08, -0.2, 0.02, 'steel');
          const o = F[i];
          if (i % 1 == 0)
            k.at(
              o.x,
              o.y - 0.3,
              o.z,
              () => {
                k.box(2.4, 0.14, 0.5, 0, 0, 0, '#5b3a26', 0.03);
              },
              atan2(o.dx, o.dz)
            );
          for (const s of [-1, 1]) {
            k.at(
              o.x,
              o.y,
              o.z,
              () => {
                for (let j = 0; j < 3; j++) {
                  const y = [-0.2, 1.9, 3.8][j] + floor(rr() * 3) * 0.5;
                  k.box(
                    0.16,
                    0.46,
                    0.7 + rr() * 0.7,
                    s * (W2 - 0.14),
                    y,
                    (rr() - 0.5) * 0.8,
                    mix(j ? tone[(i + j) % 3] : '#3a2f52', 'white', 0.06 + rr() * 0.1),
                    0.05
                  );
                }
                if (i % 13 == (s > 0 ? 4 : 10))
                  k.at(s * (W2 - 0.2), 0, 0, () => {
                    k.on('b', () => k.box(0.08, 2.3, 1.7, 0, 2, 0, '#6f86ff', 0.03));
                    k.on('b', () => k.blob(0.05, 0.42, 0.42, -s * 0.05, 3.6, 0.3, '#fff6d0', { n: 14, m: 9 }));
                    for (const z of [-0.9, 0, 0.9]) k.box(0.2, 2.5, 0.16, 0, 1.9, z, '#2b2140', 0.03);
                    for (const y of [1.85, 3, 4.3]) k.box(0.22, 0.16, 2, 0, y, 0, '#2b2140', 0.03);
                    for (const z of [-1.2, 1.2])
                      k.at(-s * 0.1, 1.7, z, () =>
                        k.lathe(
                          [
                            [0.3, 0],
                            [0.22, 1.2],
                            [0.34, 2.8],
                            [0, 2.85]
                          ],
                          '#8a2f4a',
                          8,
                          1
                        )
                      );
                  });
              },
              atan2(o.dx, o.dz)
            );
          }
          for (const s of [-1, 1])
            if (i % 5 == (s > 0 ? 0 : 2) && i % 13 != (s > 0 ? 4 : 10))
              k.at(
                o.x,
                o.y,
                o.z,
                () =>
                  k.at(s * (W2 - 0.3), 0, 0, () => {
                    const q = floor(rr() * 5);
                    if (q == 0) {
                      const u = -s;
                      k.box(0.16, 1.9, 1.5, 0, 1.9, 0, 'gold', 0.05);
                      k.box(0.2, 1.6, 1.2, u * 0.02, 2.05, 0, '#5a2f4a', 0.02);
                      k.blob(0.05, 0.42, 0.5, u * 0.13, 2.35, 0, '#2f7a6a', { n: 12, m: 8 });
                      k.blob(0.07, 0.34, 0.28, u * 0.13, 2.95, 0, '#d9f0c4', { n: 14, m: 9 });
                      k.box(0.12, 0.2, 0.66, u * 0.12, 3.2, 0, '#2b2140', 0.03);
                      k.box(0.1, 0.3, 0.4, u * 0.12, 3.36, 0, '#2b2140', 0.03);
                      k.on('b', () => {
                        for (const z of [-0.11, 0.11]) k.ball(0.06, u * 0.2, 2.99, z, 'red', 6);
                      });
                    } else if (q == 1) {
                      k.box(0.3, 0.3, 0.3, 0, 2, 0, 'steel', 0.05);
                      for (const z of [-0.3, 0, 0.3]) {
                        k.cyl(0.07, 0.5, -s * 0.25, 2.2, z, 'cream', { n: 6 });
                        k.on('b', () =>
                          k.at(-s * 0.25, 2.7, z, () =>
                            k.lathe(
                              [
                                [0.07, 0],
                                [0.05, 0.14],
                                [0, 0.28]
                              ],
                              'orange',
                              6,
                              1
                            )
                          )
                        );
                      }
                    } else if (q == 2)
                      k.at(-s * 0.4, -0.2, 0, () => BRICK[21].make(k, { glows: Array(99) }, 'orange', 1, {}), (-s * PI) / 2);
                    else if (q == 3) {
                      for (let j = 0; j < 5; j++) k.rod([0, 5.4, 0], [-s * 0.3 * j, 5.4 - (4 - j) * 0.5, (j - 2) * 0.5], 0.02, 'white', 3);
                      for (const w of [0.7, 1.2])
                        k.pipe(
                          [
                            [0, 5.4 - w * 1.4, -w * 0.3],
                            [-s * w * 0.7, 5.4 - w * 0.8, 0],
                            [-s * w * 1.1, 5.35, w * 0.3]
                          ],
                          0.02,
                          'white',
                          3
                        );
                    } else {
                      k.lathe(
                        [
                          [0.6, -0.2],
                          [0.55, 0.9],
                          [0.4, 1.2],
                          [0, 1.3]
                        ],
                        '#8d95a3',
                        9
                      );
                      k.box(0.1, 0.5, 0.5, -s * 0.5, 0.4, 0, '#6f7a88', 0.02);
                    }
                  }),
                atan2(o.dx, o.dz)
              );
        }
        const e = F[F.length - 2];
        k.at(
          e.x,
          e.y,
          e.z,
          () => {
            k.on('b', () => k.box(9, 6, 0.2, 0, -0.4, 2, '#dff2ff', 0.02));
            arch(k, 5.4, 5, 0.8, 1, ['purple', 'hot'], 9);
          },
          atan2(e.dx, e.dz)
        );
        const b0 = F[2];
        k.at(
          b0.x,
          b0.y,
          b0.z,
          () => {
            arch(k, 6, 5, 0.9, 1, ['purple', 'orange'], 9);
            k.at(0, 5.7, 0.4, () => {
              k.blob(1.1, 1, 0.6, 0, 0, 0, '#fbf6e6', { n: 16, m: 10 });
              k.on('b', () => {
                for (const s of [-1, 1]) k.ball(0.26, s * 0.4, 0.1, 0.45, 'red', 9);
              });
              for (let j = -1; j < 2; j++) k.box(0.24, 0.4, 0.2, j * 0.32, -1, 0.3, '#fbf6e6', 0.04);
            });
          },
          atan2(b0.dx, b0.dz) + PI
        );
      });
    wall.g.traverse(m => {
      m.frustumCulled = false;
      m.castShadow = false;
    });
    r.cart = addToy(r, k => {
      k.box(1.7, 0.12, 2.9, 0, 0.28, 0, '#3b2560', 0.04);
      for (const s of [-1, 1]) {
        k.box(0.16, 0.92, 3, s * 0.84, 0.34, 0, '#7a45b0', 0.06);
        k.box(0.2, 0.1, 3.16, s * 0.84, 1.24, 0, 'gold', 0.04);
        for (const z of [-0.95, 0.95])
          k.at(s * 0.9, 0.1, z, () =>
            k.at(
              0,
              0,
              0,
              () =>
                k.lathe(
                  [
                    [0, -0.1],
                    [0.36, -0.08],
                    [0.36, 0.08],
                    [0, 0.1]
                  ],
                  '#2b2e39',
                  14
                ),
              0,
              0,
              PI / 2
            )
          );
        k.rod([s * 0.8, 1.24, 1.55], [s * 0.8, 1.5, 1.62], 0.035, 'gold', 6);
        k.on('b', () => k.ball(0.09, s * 0.8, 1.57, 1.64, '#ffe08a', 16));
      }
      k.box(1.84, 1.02, 0.18, 0, 0.34, 1.5, '#8a52c4', 0.08);
      k.box(1.94, 0.1, 0.2, 0, 1.3, 1.52, 'gold', 0.04);
      k.ext(
        shape.star.map(p => [p[0] * 1.2, p[1] * 1.2]),
        0.08,
        0,
        0.8,
        1.62,
        'yellow'
      );
      k.rod([-0.8, 1.12, 0.7], [0.8, 1.12, 0.7], 0.07, 'steel', 8);
    });
    r.u = 5;
    r.v = 0;
    r.M = [];
    const kinds = ['ghost', 'eyes3', 'spider', 'bones', 'ghost', 'jack', 'bats', 'mummy', 'ghost', 'witch', 'spider', 'bones'];
    let u = 24,
      i = 0;
    while (u < r.len - 22) {
      const kind = kinds[i % kinds.length],
        s = kind == 'spider' || kind == 'bats' ? 0 : i % 2 ? 1 : -1,
        o = r.at(u, {}),
        g = addToy(r, (k, a) => SCARE[kind](k, a), { seed: i + 3 }),
        y = kind == 'spider' ? 2.7 : kind == 'bats' ? 2.8 : kind == 'ghost' ? 0.9 : -0.3;
      g.g.position.set(o.x + o.dz * s * 3.1, o.y + y, o.z - o.dx * s * 3.1);
      g.g.rotation.y = atan2(-o.dx, -o.dz) + s * -0.5;
      g.g.visible = false;
      r.M.push({ u, s, kind, g, o: { ...o }, y, st: 0, t: 0 });
      u += 11 + (i % 3) * 2.4;
      i++;
    }
    r.p = new THREE.Vector3();
    r.hit = 0;
    r.combo = 0;
    r.gy = r.gp = 0;
    r.boo = 0;
    sfx.hiss(200, 90, 0, 2.4, 0.3, 0.5);
  },
  zap(r, m) {
    m.st = 3;
    m.t = 0;
    r.hit++;
    r.combo++;
    const c = 10 + min(5, r.combo) * 2;
    r.score += c;
    const p = m.g.g.position;
    burst(p.x, p.y + 1, p.z, 22, 6, 3);
    for (let i = 0; i < 10; i++)
      puffs.add(p.x + random() - 0.5, p.y + random() * 2, p.z + random() - 0.5, 0, 2, 0, 0.5, 0.9, i % 2 ? 'white' : 'purple');
    sfx.tone(900, 1500, 0, 0.16, 0.25, 'triangle');
    sfx.hello();
    tell(['Hihi!', 'Got it!', 'Bye bye, ghost!', 'Brave!'][r.hit % 4] + ' +' + c);
  },
  fireDown(r) {
    r.flash = 1;
    sfx.hiss(3000, 1500, 0, 0.07, 0.3, 2);
    const d = _g1.set(0, 0, -1).applyQuaternion(_po.q);
    let b = null,
      bd = 0.93;
    for (const m of r.M)
      if (m.st == 1 || m.st == 2) {
        _g2.copy(m.g.g.position);
        _g2.y += m.kind == 'spider' || m.kind == 'bats' ? 0 : 1.2;
        _g2.sub(_po.p);
        const l = _g2.length(),
          q = _g2.dot(d) / l;
        if (l < 19 && q > bd) {
          bd = q;
          b = m;
        }
      }
    if (b) this.zap(r, b);
  },
  tap(r, x, y) {
    let b = null,
      bd = 90;
    for (const m of r.M)
      if (m.st == 1 || m.st == 2) {
        _g2.copy(m.g.g.position);
        _g2.y += m.kind == 'spider' || m.kind == 'bats' ? 0 : 1.2;
        _g3.copy(_g2).sub(_po.p);
        if (_g3.length() > 21 || _g3.dot(_g1.set(0, 0, -1).applyQuaternion(_po.q)) < 0) continue;
        const [u, v] = screenOf(_g2.clone(), roomCam),
          e = hypot(u - x, v - y);
        if (e < bd) {
          bd = e;
          b = m;
        }
      }
    r.flash = 1;
    if (b) this.zap(r, b);
    else sfx.hiss(3000, 1500, 0, 0.07, 0.3, 2);
  },
  step(r, dt) {
    const o = r.at(r.u, _o2),
      top = r.done ? 0 : 5.6 + sin(r.u * 0.06) * 1.2;
    r.v = lerp(r.v, top, ease(dt, 0.8));
    r.u = min(r.len - 2, r.u + r.v * dt);
    r.p.set(o.x, o.y, o.z);
    const yaw = atan2(-o.dx, -o.dz);
    r.cart.g.position.set(o.x, o.y - 0.18, o.z);
    r.cart.g.rotation.y = yaw + PI;
    r.clack = (r.clack || 0) + r.v * dt;
    if (r.clack > 1.7) {
      r.clack = 0;
      sfx.hiss(900, 500, 0, 0.04, 0.22, 2);
    }
    for (const m of r.M) {
      const d = m.u - r.u,
        g = m.g.g;
      if (!m.st && d < 17) {
        m.st = 1;
        g.visible = true;
        g.scale.setScalar(0.01);
        ({
          ghost: () => sfx.tone(420, 260, 0, 0.7, 0.2, 'sine', 0.1),
          spider: () => sfx.slide(),
          bones: () => {
            for (let i = 0; i < 5; i++) sfx.tone(1400 + i * 140, 1300, i * 0.07, 0.05, 0.16, 'square');
          },
          mummy: () => sfx.tone(120, 80, 0, 0.9, 0.3, 'sawtooth', 0.1),
          bats: () => {
            for (let i = 0; i < 6; i++) sfx.tone(2400, 3000, i * 0.06, 0.04, 0.06);
          },
          witch: () => {
            for (let i = 0; i < 5; i++) sfx.tone(900 - i * 60, 700 - i * 60, i * 0.12, 0.1, 0.14, 'sawtooth');
          },
          jack: () => sfx.boing(),
          eyes3: () => sfx.tone(180, 140, 0, 0.5, 0.2)
        })[m.kind]();
      }
      if (m.st == 1 || m.st == 2) {
        m.t += dt;
        g.scale.setScalar(min(1.12, m.t * 3.4) - max(0, min(0.12, (m.t - 0.33) * 0.6)));
        m.g.tick(dt);
        if (m.kind == 'ghost' || m.kind == 'spider' || m.kind == 'bats') {
          const k = clamp(1 - (d - 3) / 12, 0, 1),
            side = m.s * lerp(3.1, 0.9, k);
          g.position.x = m.o.x + m.o.dz * side;
          g.position.z = m.o.z - m.o.dx * side;
          g.rotation.y = yaw + PI + PI + m.s * 0.3;
          g.rotation.y = atan2(r.p.x - g.position.x, r.p.z - g.position.z);
        }
        if (d < 1.6 && m.st == 1) {
          m.st = 2;
          r.boo = 1;
          r.combo = 0;
          r.missed = (r.missed || 0) + 1;
          sfx.roar();
          tell('BOO!');
        }
        if (d < -4) {
          m.st = 4;
          g.visible = false;
        }
      } else if (m.st == 3) {
        m.t += dt;
        g.scale.setScalar(max(0.01, 1 - m.t * 3));
        g.rotation.y += dt * 14;
        g.position.y += dt * 5;
        if (m.t > 0.35) {
          m.st = 4;
          g.visible = false;
        }
      }
    }
    if (r.u >= r.len - 2.2 && !r.done) {
      pay(r.hit);
      showResult({
        k: 'ghost',
        n: r.score,
        title: r.hit > r.M.length * 0.7 ? 'You are very brave!' : 'You made it out!',
        stars: starsFor(r.hit, 1, r.M.length * 0.45, r.M.length * 0.75),
        lines: [r.hit + ' of ' + r.M.length + ' ghosts sent home', '+' + r.hit + ' coins'],
        unit: ' points'
      });
    }
    easeLook(dt);
    r.boo = max(0, r.boo - dt * 1.6);
    r.flash = max(0, (r.flash || 0) - dt * 3);
    const y = yaw + turned.yaw,
      n = r.boo * 0.28;
    _po.p.set(o.x + (random() - 0.5) * n, o.y + 1.95 + sin(clock * 9) * 0.012 + (random() - 0.5) * n, o.z + (random() - 0.5) * n);
    _po.q
      .copy(RY.setFromAxisAngle(UP, y))
      .multiply(RX.setFromAxisAngle(AX, turned.pitch - 0.02))
      .multiply(_qa.setFromAxisAngle(AZ, sin(clock * 1.7) * 0.012 + (random() - 0.5) * n * 0.2));
    _po.fov = vw < vh ? 84 : 72;
    lookRoom();
    r.lampA = { x: o.x, z: o.z, y: o.y + 0.6, dx: -sin(y), dz: -cos(y), k: 2.6 + r.flash * 3.4 };
  },
  pose(r, o) {
    o.p.set(0, 60, 0);
    o.q.identity();
    o.fov = 50;
  },
  hud(r) {
    return { v: r.score, s: 'Ghosts ' + r.hit + ' of ' + r.M.length + (r.combo > 1 ? ' · ' + r.combo + ' in a row' : '') };
  },
  keys(r, k) {
    if (k == 'arrowleft' || k == 'a') {
      turned.gy += 0.5;
      return true;
    }
    if (k == 'arrowright' || k == 'd') {
      turned.gy -= 0.5;
      return true;
    }
    if (k == 'arrowup' || k == 'w') {
      turned.gp = min(1, turned.gp + 0.25);
      return true;
    }
    if (k == 'arrowdown' || k == 's') {
      turned.gy = turned.gp = 0;
      return true;
    }
  },
  end(r) {
    document.body.classList.remove('dark3');
    leaveRoom(r);
  }
};
const _o2 = {};

/* ----- Climbing: from hold to hold up a cliff of bricks ----- */
GAMES.climb = {
  n: 'Climbing',
  room: 1,
  look: 1,
  pad: ['Up', 'Down', 'Left', 'Right', 0],
  fire: ['jump', 'Big jump'],
  unit: 'm high',
  raw: 1,
  acts: [],
  tip: [
    'Arrow keys climb from hold to hold, two at once go sideways up. Space jumps further. Rest on the green ledges and watch out for stones!',
    'The arrows climb from hold to hold. Big jump reaches further. Rest on the green ledges and watch out for stones!'
  ],
  ACTS: {},
  H: 62,
  C: 9,
  DX: 2.3,
  DY: 2.05,
  start(r) {
    const G = this,
      s = (r.scene = room('#bfe6ff'));
    skyIn(r, '#2f8fe6', '#cdeaff', 0.0032, { n: 0 });
    document.body.classList.add('inside', 'cliff3');
    const rr = rng(floor(random() * 1e6)),
      hold3 = (r.H3 = Array.from({ length: G.H }, () => Array(G.C).fill(0)));
    let c = G.C >> 1;
    for (let y = 0; y < G.H; y++) {
      if (y % 10 == 0) {
        for (let x = 0; x < G.C; x++) hold3[y][x] = 3;
        continue;
      }
      c = clamp(c + ((rr() * 3) | 0) - 1, 0, G.C - 1);
      hold3[y][c] = 1;
      for (let x = 0; x < G.C; x++) if (!hold3[y][x] && rr() < 0.3 - y * 0.0016) hold3[y][x] = rr() < 0.16 + y * 0.004 ? 2 : 1;
    }
    hold3[G.H - 1].fill(3);
    r.X = x => (x - (G.C - 1) / 2) * G.DX;
    r.Y = y => y * G.DY + 0.6;
    const T = G.H * G.DY,
      band = [
        ['#d79a68', '#c98a5b', '#b97a4c', '#e0a878'],
        ['#c4a98c', '#b3977a', '#d0b79c', '#a58a6e'],
        ['#9aa6bc', '#8b97b0', '#aab6cb', '#7f8ba6']
      ];
    for (let part = 0; part < 7; part++)
      addToy(r, (k, a) => {
        const y0 = (part * T) / 7,
          y1 = ((part + 1) * T) / 7;
        k.box(44, T / 7 + 2, 0.5, 0, y0 - 1, -3.6, band[part < 3 ? 0 : part < 5 ? 1 : 2][2], 0.02);
        for (let y = floor(y0 / 1.5); y < y1 / 1.5; y++)
          for (let x = -10; x < 10; x++) {
            const q = rr(),
              h = (y * 1.5) / T + (rr() - 0.5) * 0.08,
              edge = abs(x + 0.5) > 6 ? (abs(x + 0.5) - 6) * 0.75 : 0,
              sn = h > 0.8 && q < (h - 0.74) * 3.2,
              moss = h < 0.3 && q < 0.16 - h * 0.4,
              C1 = band[h < 0.4 ? 0 : h < 0.7 ? 1 : 2],
              wide2 = q > 0.7 && x % 2 == 0;
            k.box(
              wide2 ? 2.4 : 2.06,
              1.56,
              2.8,
              x * 2 + 1,
              y * 1.5,
              -1.62 - edge - q * 0.55,
              sn ? 'white' : moss ? '#6cae57' : C1[((q * 97) | 0) % 4],
              0.1
            );
            if (rr() < 0.07)
              k.at(x * 2 + 1 + rr() - 0.5, y * 1.5 + 1.46, -0.3 - edge, () => {
                if (h < 0.7) {
                  const c = rr() < 0.5 ? '#4fa544' : '#6cc255';
                  for (let j = 0; j < 5; j++)
                    k.at(
                      0,
                      0,
                      0,
                      () =>
                        k.lathe(
                          [
                            [0.09, 0],
                            [0.05, 0.34],
                            [0, 0.62]
                          ],
                          c,
                          5
                        ),
                      0,
                      0.25,
                      (j - 2) * 0.5
                    );
                  if (rr() < 0.6)
                    for (let j = 0; j < 3; j++) k.ball(0.12, (j - 1) * 0.3, 0.5 + (j % 2) * 0.16, 0.16, ['hot', 'yellow', 'white'][j], 6);
                } else
                  for (let j = 0; j < 4; j++)
                    k.at((j - 1.5) * 0.3, -0.1, 0.1, () =>
                      k.lathe(
                        [
                          [0, -0.5 - (j % 2) * 0.4],
                          [0.12, 0],
                          [0, 0.02]
                        ],
                        '#dff4ff',
                        6
                      )
                    );
              });
            if (abs(x + 0.5) > 7 && rr() < 0.06)
              k.at(x * 2 + 1, y * 1.5 + 0.7, -0.2 - edge, () => {
                k.blob(1, 0.95, 0.3, 0, 0.4, 0, '#33241c', { n: 14, m: 9 });
                k.on('b', () => {
                  for (const s of [-1, 1]) k.ball(0.13, s * 0.24, 0.5, 0.3, 'yellow', 8);
                });
              });
          }
      });
    addToy(r, (k, a) => {
      for (let i = 0; i < 26; i++)
        k.box(
          2.6,
          T / 26 + 0.1,
          0.5,
          13.6 + sin(i * 1.7) * 0.3,
          (i * T * 0.8) / 26,
          -2.2 - (i % 2) * 0.12,
          i % 2 ? '#7fd4ff' : '#a5e4ff',
          0.05
        );
      for (let i = 0; i < 22; i++)
        a.move(
          13.6 + sin(i * 2.4) * 0.9,
          0,
          -1.75,
          g => g.box(0.5, 1.7, 0.2, 0, 0, 0, 'white', 0.08),
          (g, t) => {
            g.position.y = T * 0.8 - ((t * 11 + (i * T * 0.8) / 22) % (T * 0.8));
          }
        );
      for (let i = 0; i < 9; i++) k.blob(1 + (i % 3) * 0.3, 0.7, 1, 11.6 + i * 0.5, 0.1, -1 + (i % 2) * 0.8, 'white', { n: 9, m: 6 });
    });
    addToy(r, (k, a) => {
      for (let y = 0; y < G.H; y++) {
        if (y % 10 == 0 || y == G.H - 1) {
          k.box(G.C * G.DX + 1.5, 0.5, 2, 0, r.Y(y) - 0.75, 0.2, y == G.H - 1 ? 'white' : '#5fbb48', 0.08);
          k.studs(floor(G.C * G.DX), 1, 0, r.Y(y) - 0.25, 0.75, y == G.H - 1 ? 'white' : '#5fbb48');
          if (y && y < G.H - 1) {
            const X = (-G.C * G.DX) / 2 + 0.9;
            k.rod([X, r.Y(y) - 0.3, 0.3], [X, r.Y(y) + 1.2, 0.3], 0.08, 'brown', 6);
            k.at(X, r.Y(y) + 1.5, 0.44, () => plateOn(k, round(y * G.DY) + 'M'), 0, 0, 0, 1.5);
            k.at(-X, r.Y(y) - 0.3, 0.2, () => {
              if (y % 20) {
                k.ext(
                  [
                    [-1.1, 0],
                    [1.1, 0],
                    [0, 1.5]
                  ],
                  1.4,
                  0,
                  0,
                  0,
                  y % 30 ? 'orange' : 'teal'
                );
                k.ext(
                  [
                    [-0.5, 0],
                    [0.5, 0],
                    [0, 0.9]
                  ],
                  1.46,
                  0,
                  0,
                  0,
                  INK
                );
              } else {
                for (let j = 0; j < 4; j++) k.rod([cos(j * 1.57) * 0.5, 0.1, sin(j * 1.57) * 0.5], [0, 0.6, 0], 0.1, 'brown', 5);
                k.on('b', () =>
                  k.lathe(
                    [
                      [0.3, 0.15],
                      [0.2, 0.6],
                      [0, 1.1]
                    ],
                    'orange',
                    7,
                    1
                  )
                );
              }
            });
          }
          continue;
        }
        for (let x = 0; x < G.C; x++) {
          const h = hold3[y][x];
          if (!h) continue;
          const q = (x * 7 + y * 3) % 5;
          k.blob(
            0.44 + (q % 3) * 0.05,
            0.26,
            0.36,
            r.X(x),
            r.Y(y) + 0.05,
            -0.12,
            h == 2 ? 'red' : ['yellow', 'sky', 'orange', 'purple', 'lime'][q],
            { e: 0.7, f: 0.7, n: 10, m: 6 }
          );
        }
      }
      k.at(0, r.Y(G.H - 1) - 0.3, -1.4, () => {
        k.rod([0, 0, 0], [0, 6, 0], 0.13, 'white', 7);
        a.flag(0, 5, 0, 'red');
        k.at(4.5, 0.1, 0, () => {
          k.ext(
            [
              [-1.8, 0],
              [1.8, 0],
              [0, 2.3]
            ],
            2.4,
            0,
            0,
            0,
            'orange'
          );
        });
      });
    });
    addToy(r, (k, a) => {
      k.box(300, 1, 240, 0, -1.2, 60, '#6cc255', 0.02);
      k.box(9, 0.3, 60, 16, -0.3, 30, '#4cc0fa', 0.05);
      k.box(10.4, 0.22, 60.8, 16, -0.35, 30, '#f0d79a', 0.05);
      for (let i = 0; i < 26; i++) {
        const x = (rr() - 0.5) * 130,
          z = 9 + rr() * 60;
        if (abs(x) < 12 && z < 26) continue;
        (i % 2 ? pine : tree)(k, a, x, -0.2, z, 1.6 + rr());
      }
      for (const s of [-1, 1])
        for (let i = 0; i < 6; i++)
          k.blob(9 + rr() * 9, 14 + rr() * 26, 9, s * (24 + i * 12), -2, -12 - rr() * 22, i % 2 ? '#c98a5b' : '#d79a68', {
            n: 12,
            m: 8,
            e: 0.7
          });
    });
    r.gems = [];
    for (let y = 4; y < G.H - 2; y += 5) {
      const x = (rr() * G.C) | 0,
        g = addToy(r, k =>
          k.on('b', () =>
            k.lathe(
              [
                [0, -0.35],
                [0.32, 0.05],
                [0.2, 0.28],
                [0, 0.3]
              ],
              ['teal', 'hot', 'yellow'][y % 3],
              6
            )
          )
        );
      g.g.position.set(r.X(x), r.Y(y) + 0.9, 0.7);
      r.gems.push({ x, y, g });
    }
    r.me = addToy(r, (k, a) => mate(k, a, 'red', { hat: 'yellow', bag: 'blue', leg: 'navy' }));
    r.col = G.C >> 1;
    r.y = 0;
    r.at3 = { x: r.X(r.col), y: r.Y(0) };
    r.p = new THREE.Vector3(r.at3.x, r.at3.y, 1);
    r.grip = 1;
    r.rocks = [];
    r.cam3 = r.p.y;
    r.gy = r.gp = 0;
    r.next = 6;
    r.top = 0;
  },
  // the best hold in the direction that was asked for
  go(r, dx, dy, far) {
    const G = this;
    let b = null;
    for (let y = max(0, r.y - 3); y <= min(G.H - 1, r.y + 4); y++)
      for (let x = 0; x < G.C; x++) {
        if (!r.H3[y][x] || (x == r.col && y == r.y)) continue;
        const u = x - r.col,
          v = y - r.y,
          l = hypot(u, v),
          m = far ? 3.7 : 2.3;
        if (l > m) continue;
        const q = (u * dx + v * dy) / l / hypot(dx, dy);
        if (q < 0.62) continue;
        const cost = l - q * 2.4 + (r.H3[y][x] == 2 ? 0.5 : 0) - (far ? v * 0.9 : 0);
        if (!b || cost < b.cost) b = { x, y, cost, l };
      }
    if (!b) {
      if (!r.no || clock - r.no > 0.5) {
        r.no = clock;
        sfx.off();
      }
      return false;
    }
    r.from = { x: r.at3.x, y: r.at3.y };
    r.col = b.x;
    r.y = b.y;
    r.hop = 0.001;
    r.dur = 0.2 + b.l * 0.055;
    r.grip -= far ? 0.09 : 0.012;
    r.since = 0;
    sfx.tone(300 + r.y * 6, 420 + r.y * 6, 0, 0.06, 0.14, 'triangle');
    return true;
  },
  fireDown(r) {
    if (r.hop || r.fall || r.done) return;
    const q = inPut(r);
    this.go(r, q.x || 0, q.y < 0 ? -1 : 1, 1);
    sfx.boing();
  },
  press(r) {
    r.rep = 0;
  },
  step(r, dt) {
    const G = this,
      q = inPut(r);
    r.since = (r.since || 0) + dt;
    r.rep = (r.rep || 0) - dt;
    if (!r.hop && !r.fall && !r.done && (q.x || q.y) && r.rep <= 0) {
      r.rep = 0.07;
      this.go(r, Math.sign(round(q.x * 1.4)), Math.sign(round(q.y * 1.4))) || (r.rep = 0.25);
    }
    const h = r.H3[r.y][r.col],
      tx = r.X(r.col),
      ty = r.Y(r.y);
    if (r.hop) {
      r.hop = min(1, r.hop + dt / r.dur);
      const t = smooth(r.hop);
      r.at3.x = lerp(r.from.x, tx, t);
      r.at3.y = lerp(r.from.y, ty, t) + sin(t * PI) * 0.35;
      if (r.hop >= 1) {
        r.hop = 0;
        r.at3.x = tx;
        r.at3.y = ty;
        if (h == 3 && r.y > r.top) {
          r.top = r.y;
          if (r.y < G.H - 1) {
            tell('A ledge: take a rest');
            sfx.bell();
          }
        }
        if (r.y == G.H - 1 && !r.done) {
          const T1 = round(clock - r.t0);
          pay(30);
          showResult({
            k: 'climb',
            n: max(1, 400 - T1 + (r.got || 0) * 5),
            title: 'You reached the top!',
            stars: starsFor(150 - T1, -200, 0, 55),
            lines: [round(r.at3.y) + ' metres in ' + T1 + ' seconds', (r.got || 0) + ' gems, +30 coins'],
            unit: ' points'
          });
        }
      }
    } else if (!r.fall && !r.done) {
      r.grip = clamp(r.grip + (h == 3 ? dt * 0.5 : h == 2 ? -dt * (0.12 + r.since * 0.1) : -dt * 0.034), 0, 1);
      if (r.grip <= 0) {
        r.fall = 1;
        r.vy = 0;
        sfx.slide();
        tell('You slipped! The rope catches you');
      }
    }
    if (r.fall) {
      r.vy -= 24 * dt;
      r.at3.y += r.vy * dt;
      const y = floor(r.y / 10) * 10;
      if (r.at3.y <= r.Y(y)) {
        r.at3.y = r.Y(y);
        r.y = y;
        r.fall = 0;
        r.grip = 0.6;
        sfx.boing();
      }
    }
    for (const g of r.gems) {
      g.g.g.rotation.y += dt * 2;
      if (!g.got && abs(r.X(g.x) - r.at3.x) < 1.3 && abs(r.Y(g.y) - r.at3.y) < 1.6) {
        g.got = 1;
        g.g.g.visible = false;
        r.got = (r.got || 0) + 1;
        pay(2);
        r.grip = min(1, r.grip + 0.15);
        burst(r.at3.x, r.at3.y + 1, 1, 14, 5, 3);
        sfx.magic();
        tell('A gem! +2 coins');
      }
    }
    if ((r.next -= dt) < 0 && !r.done) {
      r.next = 3.4 + random() * 3 - r.y * 0.025;
      const x = random() < 0.6 ? r.col : (random() * G.C) | 0;
      r.rocks.push({
        x,
        y: r.at3.y + 17,
        v: 0,
        wait: 1.1,
        g: addToy(r, k => k.blob(0.8, 0.7, 0.75, 0, 0, 0, '#7f8896', { e: 0.5, f: 0.6, n: 9, m: 7 })),
        m: addToy(r, k =>
          k.on('b', () => {
            k.box(0.26, 0.8, 0.2, 0, 0.3, 0, 'red', 0.05);
            k.box(0.26, 0.24, 0.2, 0, 0, 0, 'red', 0.05);
          })
        )
      });
      sfx.tone(1200, 1200, 0, 0.08, 0.2, 'square');
      sfx.tone(1200, 1200, 0.14, 0.08, 0.2, 'square');
    }
    r.rocks = r.rocks.filter(k => {
      k.wait -= dt;
      const X = r.X(k.x);
      k.m.g.position.set(X, r.at3.y + 6.4, 1.2);
      k.m.g.visible = k.wait > 0 && sin(clock * 18) > -0.3;
      if (k.wait < 0) {
        k.v -= 16 * dt;
        k.y += k.v * dt;
      }
      k.g.g.position.set(X, k.y, 1);
      k.g.g.rotation.x += dt * 4;
      k.g.g.visible = k.wait < 0.2;
      if (!k.hit && k.wait < 0 && abs(k.y - r.at3.y - 0.8) < 1.1 && abs(X - r.at3.x) < 1.2 && !r.fall && !r.done) {
        k.hit = 1;
        r.grip = max(0, r.grip - 0.34);
        r.shake = 1;
        sfx.oops();
        tell('Ouch! A stone');
      }
      if (k.y < r.at3.y - 14) {
        dropToy(r, k.g);
        dropToy(r, k.m);
        return false;
      }
      return true;
    });
    const A = r.me.a,
      ledge = h == 3 && !r.hop && !r.fall;
    A.climb = !ledge && !r.done;
    A.air = r.fall;
    A.gait = r.hop ? 1.4 : 0;
    A.ph = (A.ph || 0) + dt * (r.hop ? 14 : 1.4);
    r.me.g.position.set(r.at3.x, r.at3.y - (ledge ? 0.3 : 1.5), ledge ? 0.5 : 0.42);
    r.me.g.rotation.y = ledge ? (r.done ? 0 : 0.4) : PI;
    if (r.done) A.wave = 1;
    for (const t of r.toys) t.tick(dt);
    r.p.set(r.at3.x, r.at3.y, 1);
    easeLook(dt);
    r.shake = max(0, (r.shake || 0) - dt * 3);
    r.cam3 = lerp(r.cam3, r.at3.y, ease(dt, 4));
    const tall = vw < vh,
      D = tall ? 21 : 16;
    _g1.set(
      r.at3.x * 0.55 + sin(turned.yaw) * -D * 0.7 + (random() - 0.5) * r.shake * 0.3,
      r.cam3 + 3 - sin(turned.pitch) * D * 0.8,
      1 + cos(turned.yaw) * D
    );
    gaze(_po, _g1, _g2.set(r.at3.x * 0.7, r.cam3 + 3.2, 0));
    _po.fov = 52;
    r.sky.position.y = r.cam3;
    sunAt(r.scene, 0, r.cam3, 0, 26);
    lookRoom();
  },
  hud(r) {
    return {
      v: max(0, r.at3.y - 0.6),
      s: 'of ' + round(this.H * this.DY) + ' m · ' + round(clock - r.t0) + ' s',
      bars: [{ n: 'Grip', v: r.grip, c: r.grip < 0.3 ? '#e5322d' : '#3fae49' }]
    };
  },
  pose(r, o) {
    o.p.set(0, 60, 0);
    o.q.identity();
    o.fov = 50;
  },
  end(r) {
    document.body.classList.remove('cliff3');
    leaveRoom(r);
  }
};
