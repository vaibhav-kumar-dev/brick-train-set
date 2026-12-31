/* ===== Riding: sit in the engine and drive it, sit in a coach or the roller coaster, walk, dive and fly ===== */
let ride = null,
  inside = null;
const turned = { yaw: 0, pitch: 0, gy: 0, gp: 0 },
  held = {},
  stick = { x: 0, y: 0 };
const tell = s => say(s, 2400),
  RY = new THREE.Quaternion(),
  RX = new THREE.Quaternion(),
  AX = new THREE.Vector3(1, 0, 0),
  _qa = new THREE.Quaternion(),
  _mm = new THREE.Matrix4(),
  _p1 = new THREE.Vector3();

// The driver's cab, seen from inside. z is forward, the eye is at 0, 3.05, -.6.
function cabin(k, a, c, d) {
  const T = d.b || d.k,
    c2 = d.c2 && d.c2 != 'rainbow' ? d.c2 : mix(c, 'white', 0.7),
    wood = '#b9783f',
    dk = mix(c, 'black', 0.22),
    man = () => a.tr.man || { lever: 0 };
  k.box(2.8, 0.2, 3.1, 0, 0.98, -0.72, wood, 0.03);
  for (let i = 0; i < 6; i++) k.box(0.03, 0.03, 3.05, -1.15 + i * 0.46, 1.17, -0.72, '#8a5529', 0.01);
  for (const s of [-1, 1]) {
    k.box(0.16, 1.22, 3, s * 1.38, 1.14, -0.72, c, 0.04);
    k.box(0.1, 0.8, 2.7, s * 1.27, 1.3, -0.72, dk, 0.04);
    k.box(0.34, 0.12, 3, s * 1.36, 2.34, -0.72, c2, 0.04);
    for (const z of [-2.16, -0.86]) k.box(0.17, 1.78, 0.17, s * 1.38, 2.42, z, c, 0.03);
    k.box(0.19, 0.34, 3, s * 1.38, 3.92, -0.72, c, 0.04);
    k.box(0.17, 1.9, 0.17, s * 1.38, 2.3, 0.74, c, 0.03);
  }
  k.box(3.2, 0.16, 3.4, 0, 4.24, -0.72, c2, 0.05, 1);
  for (let i = 0; i < 5; i++) k.box(2.7, 0.09, 0.16, 0, 4.16, -2 + i * 0.66, i % 2 ? 'white' : c, 0.02, 1);
  k.at(0, 4.05, -1, () => {
    k.cyl(0.26, 0.1, 0, 0, 0, 'gold', { n: 14 });
    k.on('b', () => k.blob(0.2, 0.13, 0.2, 0, -0.05, 0, '#fff0b8', { n: 12, m: 6 }));
  });
  k.box(2.8, 1.25, 0.14, 0, 1.14, -2.18, c, 0.04);
  k.box(2.8, 0.4, 0.14, 0, 3.86, -2.18, c, 0.04);
  for (const x of [-0.66, 0.66]) k.box(0.12, 1.5, 0.14, x, 2.38, -2.18, c2, 0.03);
  // front: three windows with a wiper, and the desk with dials, lever and lamps
  k.box(2.8, 1.16, 0.16, 0, 1.14, 0.76, dk, 0.04);
  k.box(2.9, 0.34, 0.2, 0, 3.92, 0.76, c, 0.04);
  for (const x of [-0.72, 0.72]) k.box(0.1, 1.66, 0.16, x, 2.3, 0.76, c2, 0.03);
  k.box(2.8, 0.1, 0.3, 0, 2.3, 0.72, c2, 0.03);
  for (const [x, w] of [
    [0, 1.34],
    [-1.05, 0.56],
    [1.05, 0.56]
  ])
    for (const s of [-1, 1])
      for (const [y, q] of [
        [2.4, 1],
        [3.92, -1]
      ])
        k.ext(
          [
            [0, 0],
            [-s * 0.2, 0],
            [0, q * 0.2]
          ],
          0.1,
          x + (s * w) / 2,
          y,
          0.76,
          c2
        );
  k.at(
    0,
    2.2,
    0.44,
    () => {
      k.box(2.66, 0.13, 0.62, 0, 0, 0, wood, 0.04);
      for (let i = 0; i < 5; i++) {
        k.ph = i * 1.6;
        k.on('t', () => k.ball(0.055, -0.24 + i * 0.12, 0.16, -0.2, RAINBOW[i], 7));
      }
    },
    0,
    0.22
  );
  const dial = (x, y, r, n, f) => {
    k.at(x, y, 0.6, () => {
      k.tube(r, 0.16, 0, 0, -0.16, 'white', { n: 24, b: 0.02 });
      k.ring(r, 0.05, 0, 0, -0.17, 'gold', { n: 24, m: 6 });
      for (let i = 0; i <= n; i++) {
        const t = PI * (1.2 - (1.4 * i) / n);
        k.at(
          cos(t) * -r * 0.78,
          sin(t) * r * 0.78,
          -0.17,
          () => k.box(0.028, r * 0.2, 0.02, 0, -r * 0.1, 0, i > n * 0.75 ? 'red' : INK, 0.004),
          0,
          0,
          -(t - PI / 2)
        );
      }
      k.rod([0, -r, 0], [0, -r - 0.2, 0.02], 0.04, 'gold', 6);
    });
    a.move(
      x,
      y,
      0.42,
      g => {
        g.box(0.03, r * 0.82, 0.02, 0, -r * 0.1, 0, 'red', 0.006, 1);
        g.ball(r * 0.2, 0, 0, 0, INK, 8);
      },
      f
    );
  };
  dial(-0.36, 2.47, 0.165, 8, (g, t, dt) => {
    const w = 2.2 - 4.4 * clamp(a.tr.v / 19, 0, 1);
    g.rotation.z = lerp(g.rotation.z, -w + sin(t * 23) * 0.012 * min(1, a.tr.v), ease(dt, 6));
  });
  dial(0.3, 2.44, 0.13, 5, (g, t) => {
    g.rotation.z = -0.6 + sin(t * 0.9) * 0.25 + a.tr.fast * 1.4;
  });
  // the lever follows the one on the screen
  k.box(0.3, 0.22, 0.62, -1, 2.2, 0.2, INK, 0.05);
  for (let i = 0; i < 5; i++) k.box(0.34, 0.03, 0.03, -1, 2.42, -0.02 + i * 0.11, i ? 'white' : 'red', 0.005);
  a.move(
    -1,
    2.34,
    0.18,
    g => {
      g.rod([0, 0, 0], [0, 0.58, 0], 0.045, 'steel', 7);
      g.ball(0.12, 0, 0.62, 0, 'red', 12);
    },
    (g, t, dt) => {
      g.rotation.x = lerp(g.rotation.x, -0.55 + (man().lever + 1) * 0.24, ease(dt, 9));
    }
  );
  a.move(
    0.92,
    4.08,
    0.1,
    g => {
      g.rod([0, 0, 0], [0, -0.62, 0], 0.02, 'cream', 4);
      g.at(0, -0.8, 0, () => g.cyl(0.055, 0.2, 0, 0, 0, '#c0392b', { n: 8 }));
    },
    (g, t) => {
      g.rotation.z = sin(t * 2.1) * 0.07;
      g.rotation.x = sin(t * 1.6) * 0.06;
      g.scale.y = 1 + max(0, a.tr.joy - 0.4) * 0.5;
    }
  );
  a.move(
    0,
    2.44,
    0.86,
    g => {
      g.rod([0, 0, 0], [0, 1.05, 0], 0.014, INK, 4);
      g.box(0.032, 0.8, 0.02, 0, 0.32, 0, INK, 0.006);
    },
    (g, t) => {
      g.rotation.z = weather.rain > 0.3 || BASES[base].fall == 'snow' ? sin(t * 4.2) * 0.75 : 1.53;
    }
  );
  a.move(
    0.98,
    2.28,
    0.42,
    g => duck(g, 'yellow', 0.34),
    (g, t) => {
      g.rotation.z = sin(t * 5.2) * 0.14 * min(1, 0.25 + a.tr.v / 6);
      g.rotation.y = 2.7 + sin(t * 0.7) * 0.3;
    }
  );
  person2(k, 0.94, 1.18, -1.3, 5, -0.35, 1.12);
  // what you see of the engine through the front window
  const eye = (s, x, y, z, r) => {
    k.ball(r, s * x, y, z, c, 14);
  };
  if (T == 'puff')
    k.at(0, 1.2, 1.7, () =>
      k.lathe(
        [
          [1.2, 0],
          [1.3, 0.5],
          [1.05, 0.95],
          [0.5, 1.16],
          [0, 1.2]
        ],
        c,
        22,
        1
      )
    );
  else if (T == 'toot') {
    k.tube(0.92, 1.7, 0, 1.36, 0.85, c, { n: 24, b: 0.12 });
    for (const z of [1.2, 1.9]) k.ring(0.93, 0.05, 0, 1.36, z, 'gold', { n: 24, m: 6 });
  } else k.blob(1.2, 0.72, 1.25, 0, 1.55, 1.45, c, { e: 0.55, f: 0.6, n: 24, m: 12 });
  (
    ({
      toot() {
        k.at(0, 2.2, 2.05, () =>
          k.lathe(
            [
              [0.13, 0],
              [0.11, 0.22],
              [0.2, 0.38],
              [0.21, 0.44],
              [0.14, 0.44]
            ],
            INK,
            14
          )
        );
        k.blob(0.2, 0.16, 0.2, 0, 2.27, 1.35, 'gold', { n: 12, m: 6 });
      },
      quack() {
        for (const [x, r, h] of [
          [0, 0, 0.5],
          [-0.1, 0.5, 0.4],
          [0.1, -0.5, 0.4]
        ])
          k.at(
            x,
            2.22,
            1.7,
            () =>
              k.lathe(
                [
                  [0.11, 0],
                  [0.1, 0.2],
                  [0, h]
                ],
                mix(c, 'orange', 0.45),
                8,
                1
              ),
            0,
            -0.2,
            r
          );
      },
      chomp() {
        for (const s of [-1, 1]) eye(s, 0.55, 2.12, 1.9, 0.3);
        for (let i = 0; i < 3; i++)
          k.at(
            0,
            2.2 - i * 0.02,
            1.15 + i * 0.3,
            () =>
              k.ext(
                [
                  [-0.14, 0],
                  [0.14, 0],
                  [0, 0.26]
                ],
                0.1,
                0,
                0,
                0,
                dk
              ),
            RIGHT
          );
      },
      bubbles() {
        k.at(0, 2.27, 1.6, () => k.ring(0.2, 0.07, 0, 0, 0, dk, { n: 14, m: 6 }), 0, PI / 2);
      },
      moo() {
        for (const s of [-1, 1]) {
          k.at(
            s * 0.5,
            2.1,
            2,
            () =>
              k.lathe(
                [
                  [0.13, 0],
                  [0.1, 0.24],
                  [0, 0.6]
                ],
                'cream',
                9,
                1
              ),
            0,
            0,
            -s * 0.5
          );
          k.blob(0.34, 0.09, 0.18, s * 0.92, 2.08, 1.9, dk, { n: 10, m: 5 });
        }
      },
      sprinkle() {
        k.at(
          0,
          2.18,
          2.1,
          () => {
            k.lathe(
              [
                [0.14, 0],
                [0, 0.8]
              ],
              'gold',
              12
            );
            for (let i = 0; i < 4; i++)
              k.at(0, 0.08 + i * 0.16, 0, () => k.ring(0.13 - i * 0.028, 0.025, 0, 0, 0, '#fff3c0', { n: 12, m: 5 }), 0, PI / 2);
          },
          0,
          0.3
        );
        for (let i = 0; i < 4; i++) k.blob(0.12, 0.16, 0.2, 0, 2.24, 1.7 - i * 0.24, RAINBOW[i], { n: 10, m: 6 });
      },
      zoom() {
        k.box(0.12, 0.08, 1.7, 0, 2.24, 1.5, 'yellow', 0.03);
      },
      bolt() {
        for (const s of [-1, 1])
          k.at(s * 0.7, 2.1, 1.3, () =>
            k.lathe(
              [
                [0.1, 0],
                [0.1, 0.55],
                [0.16, 0.6],
                [0.16, 0.72]
              ],
              'steel',
              10
            )
          );
        for (let i = 0; i < 6; i++) k.at(-1 + i * 0.4, 2.24, 2.2, () => k.box(0.2, 0.05, 0.4, 0, 0, 0, i % 2 ? INK : 'yellow', 0.01));
      },
      puff() {
        k.ball(0.17, 0, 2.5, 1.7, 'red', 10);
      }
    })[T] || (() => {})
  )();
  if (T != 'toot' && T != 'puff') for (const s of [-1, 1]) for (const z of [1.15, 1.65]) k.stud(s * 0.55, 2.24, z, c, 0.2, 0.1);
  for (const s of [-1, 1])
    a.move(
      s * 1.12,
      2.62,
      2.35,
      q => {
        for (let i = 0; i < 4; i++)
          q.box(0.03, 0.24 - i * 0.04, 0.14, 0, -0.12 + i * 0.02, -0.09 - i * 0.13, s > 0 ? 'yellow' : 'red', 0.008, 1);
      },
      (g, t) => {
        g.rotation.y = sin(t * 7 + s) * 0.16 * min(1, a.tr.v / 4) + (1 - min(1, a.tr.v / 4)) * 0.5 * s;
        g.rotation.x = -(1 - min(1, a.tr.v / 5)) * 0.9;
      }
    );
  for (const s of [-1, 1]) k.rod([s * 1.12, 1.6, 2.35], [s * 1.12, 2.75, 2.35], 0.03, 'gold', 5);
}
// A coach from inside: benches, people, big windows
function saloon(k, a, c, d, r) {
  const wood = '#c98a4b',
    c2 = mix(c, 'white', 0.75);
  k.box(2.8, 0.18, 3.5, 0, 0.92, 0, '#8a5a33', 0.02);
  k.box(0.6, 0.03, 3.4, 0, 1.1, 0, 'red', 0.01);
  for (const s of [-1, 1]) {
    k.box(0.16, 0.78, 3.5, s * 1.4, 1.08, 0, c, 0.03);
    k.box(0.1, 0.5, 3.4, s * 1.3, 1.16, 0, wood, 0.03);
    k.box(0.3, 0.1, 3.5, s * 1.38, 1.86, 0, c2, 0.03);
    k.box(0.2, 0.5, 3.5, s * 1.4, 3.34, 0, c, 0.03);
    const post = s == r.side ? [-1.7, -0.52, 0.98, 1.7] : [-1.7, -0.57, 0.57, 1.7];
    /* one wide window beside your own seat */ post.forEach((z, i) => {
      k.box(0.17, 1.5, 0.15, s * 1.4, 1.9, z, c, 0.03);
      if (!i) return;
      const m = (z + post[i - 1]) / 2,
        h = (z - post[i - 1]) / 2;
      for (const q of [-1, 1]) k.blob(0.04, 0.24, 0.1, s * 1.32, 3.16, m + q * (h - 0.13), 'red', { n: 7, m: 6 });
      k.rod([s * 1.31, 3.32, m - h + 0.07], [s * 1.31, 3.32, m + h - 0.07], 0.03, 'gold', 5);
    });
    k.box(0.5, 0.05, 3.2, s * 1.05, 3.22, 0, 'gold', 0.01);
    for (const [z, w, q] of [
      [-1.1, 0.7, 'brown'],
      [-0.2, 0.5, 'teal'],
      [1, 0.8, 'purple']
    ])
      k.box(0.42, 0.34, w, s * 1.05, 3.27, z, s > 0 ? q : mix(q, 'white', 0.3), 0.06);
  }
  k.box(3.1, 0.16, 3.7, 0, 3.86, 0, c2, 0.05, 1);
  for (let i = 0; i < 6; i++) k.box(2.7, 0.06, 0.12, 0, 3.8, -1.5 + i * 0.6, i % 2 ? 'white' : c, 0.02, 1);
  for (const z of [-0.85, 0.85])
    k.at(0, 3.72, z, () => {
      k.cyl(0.2, 0.1, 0, 0, 0, 'gold', { n: 12 });
      k.on('b', () => k.blob(0.17, 0.12, 0.17, 0, -0.04, 0, '#fff0b8', { n: 12, m: 6 }));
    });
  for (const z of [-1.76, 1.76]) {
    for (const s of [-1, 1]) {
      k.box(0.95, 2.8, 0.12, s * 0.95, 1.05, z, c, 0.03);
    }
    k.box(1, 0.5, 0.12, 0, 3.35, z, c, 0.03);
    k.box(0.95, 0.9, 0.1, 0, 1.08, z, wood, 0.04);
  }
  const seats = [
    [-1, 1.05],
    [1, 1.05],
    [-1, -0.05],
    [1, -0.05],
    [-1, -1.15],
    [1, -1.15]
  ];
  seats.forEach(([s, z], i) => {
    const x = s * 0.78;
    k.box(0.92, 0.22, 0.62, x, 1.42, z, 'blue', 0.07);
    k.box(0.92, 0.34, 0.5, x, 1.1, z, wood, 0.03);
    k.box(0.92, 1, 0.14, x, 1.5, z - 0.36, 'blue', 0.06);
    k.box(0.8, 0.16, 0.16, x, 2.42, z - 0.36, 'white', 0.05);
    if ((s == r.side && z < 0 && z > -0.5) || (i == 4 && a.c.v)) return;
    const q = i;
    a.move(
      x,
      1.6,
      z + 0.05,
      g => person2(g, 0, 0, 0, i * 3 + a.tr.id, 0, 0.84),
      (g, t) => {
        g.position.y = 1.6 + abs(sin(t * 3 + q)) * 0.02 * min(1, a.tr.v) + a.tr.joy * abs(sin(t * 14 + q)) * 0.16;
        g.rotation.y = sin(t * 0.5 + q * 2) * 0.8;
        g.rotation.z = -a.tr.turn * 0.18;
      }
    );
  });
}
function takeSeat() {
  leaveSeat();
  const r = ride;
  if (!r || !r.t) return;
  const t = r.t,
    w = t.d.w[r.j - 1],
    k = new Kit(),
    g = new THREE.Group(),
    main = r.j ? w.c || t.color : t.color,
    c = main == 'rainbow' ? RAINBOW[(r.j + 5) % 6] : main,
    a = ctx(k, g, { seed: t.id * 31 + r.j, tr: t });
  r.look = t.color + '|' + (w ? w.k + w.c : '') + JSON.stringify([t.d.b, t.d.c2]);
  r.eye = [0, 3.05, -0.62];
  r.face = 0;
  if (!r.j) cabin(k, a, c, t.d);
  else if (w.k == 'coach') {
    saloon(k, a, c, t.d, r);
    r.eye = [r.side * 0.72, 2.62, -0.02];
    r.face = r.side * 0.95;
  } else {
    r.eye = [
      0,
      { riders: 3.05, logs: 3.5, milk: 4, fish: 4.1, cake: 4.4, zoo: 3.6, disco: 4.6, rockets: 3.4 }[w.k] || 3.4,
      w.k == 'riders' ? -0.05 : -0.7
    ];
    return;
  }
  const m = k.mesh();
  while (m.children.length) g.add(m.children[0]);
  inside = g;
  inside.anim = a.anim;
}
function leaveSeat() {
  coasters.forEach(k => k.cars.forEach(c => (c.children[c.children.length - 1].visible = true)));
  if (inside) {
    if (inside.parent) inside.parent.remove(inside);
    trash(inside);
    inside = null;
  }
  trains.forEach(t => t.cars.forEach(c => (c.b.visible = true)));
}

function startRide(k, o = {}) {
  hush();
  if (tab) openTab(tab);
  if (tool.k != 'look') useTool({ k: 'look' });
  hideCard();
  setSpin(false);
  const live = trains.filter(t => t.path.length);
  let r = { k, side: 1, j: 0 };
  if (GAMES[k]) {
    if (ride) leaveRide(1);
    r.score = 0;
    r.t0 = clock;
    if (GAMES[k].start(r, o) === false) return;
    r.last = o;
  } else if (ride && GAMES[ride.k]) leaveRide(1);
  if (GAMES[k]) {
  } else if (k == 'cab' || k == 'seat') {
    r.t = o.t || (live.includes(hero) && hero) || live[0];
    if (!r.t || !r.t.path.length) return say('Put a train on the track first.');
    if (k == 'seat') {
      const best = t => {
        const s = t.d.w.slice(0, t.show).map(w => (w.k == 'coach' ? 3 : w.k == 'riders' ? 2 : 1));
        return s.length ? [max(...s), s.indexOf(max(...s)) + 1] : [0, 0];
      };
      if (!o.t && best(r.t)[0] < 3) r.t = [...live].sort((a, b) => best(b)[0] - best(a)[0])[0];
      r.j = o.j || best(r.t)[1];
      if (!r.j) {
        say('This train has no wagon to sit in, so you sit with the driver.');
        r.k = 'cab';
      } else {
        const e = r.t.cars[r.j].g.matrixWorld.elements;
        r.side = e[0] * e[12] + e[2] * e[14] > 0 ? -1 : 1;
      }
    } /* the window that faces the middle of the board */
    if (r.k == 'cab') {
      r.t.man = { lever: r.t.v > 2 && running ? 2 * r.t.dir : 0, turn: '', auto: !!o.auto };
      if (r.t.man.lever < 0) r.t.man.lever = -1;
      r.t.wait = 0;
      r.t.hold = false;
    }
  } else if (k == 'coaster') {
    if (!coasters.length) {
      keep();
      const P = magicCoaster();
      if (!P) return say('There is no room for a roller coaster on this board.');
      refresh(P);
      changed();
      say('Built a roller coaster for you');
    }
    if (!coasters.length) return;
    r.c = o.c || coasters[0];
    r.q = null;
    r.n = 2;
    r.lean = 0;
    r.hand = false;
    hangStars(r);
  } else if (k == 'walk' && o.p) {
    r.p = o.p.clone();
    r.gy = o.yaw;
  } else if (k == 'walk') {
    const P = cells.map((c, i) => i).filter(i => !cells[i].g && !cells[i].t && (!cells[i].o || (TALLNESS[cells[i].o] || 4) < 3)),
      h = live[0] ? live[0].cars[0].g.position : null,
      d = i => hypot(cx(i), cz(i) - 8) + (cells[i].o ? 60 : 0);
    if (!P.length) return say('There is no free ground to walk on.');
    P.sort((a, b) => d(a) - d(b));
    r.p = new THREE.Vector3(cx(P[0]), 2, cz(P[0]) + 3);
    turned.gy = 0.3;
  } else if (k == 'fly') {
    r.p = new THREE.Vector3(
      clamp(cam.x, -W * R, W * R) + sin(cam.az) * min(cam.d * 0.6, 50),
      max(16, min(40, cam.d * 0.25)),
      clamp(cam.z, -H * R, H * R) + cos(cam.az) * min(cam.d * 0.6, 50)
    );
    turned.gy = cam.az;
    r.vel = new THREE.Vector3();
    r.roll = r.tilt = r.flip = 0;
  }
  leaveSeat();
  if (ride && ride.t && ride.t != r.t) ride.t.man = null;
  if (r.k != 'cab' && ride && ride.t) ride.t.man = null;
  ride = r;
  mode = 'ride';
  if (r.t || r.c) {
    turned.gy = turned.gp = 0;
  } else turned.gp = k == 'fly' ? -0.22 : 0;
  turned.yaw = turned.gy;
  turned.pitch = turned.gp;
  for (const q in held) delete held[q];
  stick.x = stick.y = 0;
  if (r.t) {
    hero = r.t;
    takeSeat();
    turned.gy = turned.yaw = r.face || 0;
  }
  if (r.gy != null) turned.gy = turned.yaw = r.gy;
  if (r.gp != null) turned.gp = turned.pitch = r.gp;
  hudFor();
  canvas.focus({ preventScroll: true });
  if (o.lay && r.k == 'cab') setLaying(true);
  if (o.job && r.k == 'cab') {
    r.last = o;
    r.score = 0;
    startJob(r);
  }
  const keys = matchMedia('(pointer:fine)').matches,
    T = keys
      ? {
          cab:
            'You drive ' +
            (r.t && nameOfTrain(r.t)) +
            '. Arrow keys: up is faster, down is slower, left and right pick the track. Enter is AUTO.',
          seat: 'You sit in ' + (r.t && nameOfTrain(r.t)) + '. Drag to look around.',
          coaster: 'Hold on tight! Lean with left and right to catch the stars. Up is faster, down is slower.',
          walk: 'Walk with W A S D, run with Shift, jump with Space. Drag to look.',
          fly: 'Fly with W A S D, up with E, down with Q. Drag to look.'
        }
      : {
          cab: 'You are the driver of ' + (r.t && nameOfTrain(r.t)) + '. Press Faster to go, or AUTO.',
          seat: 'You sit in ' + (r.t && nameOfTrain(r.t)) + '. Drag to look around.',
          coaster: 'Hold on tight! Lean left and right to catch the stars.',
          walk: 'Walk with the stick. Drag to look around.',
          fly: 'Fly with the stick. Drag to look around.'
        };
  const tip = GAMES[k] ? GAMES[k].tip[keys ? 0 : 1] : T[r.k];
  if (!o.lay && tip)
    setTimeout(
      () => {
        if (ride == r) say(tip, 5600);
      },
      performance.now() - say.at < 200 ? 2500 : 900
    );
}
const nameOfTrain = t => t.d.name || LOCOS[t.d.b || t.d.k].n;
function leaveRide(on) {
  if (!ride) return;
  hush();
  const r = ride,
    t = r.t;
  if (t && t.man && t.man.lay) setLaying(false);
  if (t) t.man = null;
  leaveSeat();
  if (r.job) {
    scene.remove(r.job.sign);
    trash(r.job.sign);
    r.job = null;
    showResult(null);
  }
  if (r.stars) {
    scene.remove(r.stars.m);
    r.stars.m.geometry.dispose();
    r.stars = null;
  }
  bot.on && botAt(0, 0, 0, 0, 0, false);
  if (GAMES[r.k]) {
    GAMES[r.k].end(r);
    if (r.g) {
      scene.remove(r.g);
      trash(r.g);
    }
    showResult(null);
  }
  ride = null;
  if (on) return;
  if (GAMES[r.k] && !['scuba', 'sub', 'maker', 'build', 'free'].includes(r.k)) {
    blend = GAMES[r.k].room ? 0 : blend;
    wholeSet(true);
    $('#hud').hidden = true;
    document.body.classList.remove('riding', 'wet', 'fpv', 'aimed', 'inside', 'yard');
    insets();
    hint('Drag to look around. Tap a train to drive it or sit inside.');
    return;
  }
  const p = pose.p;
  mode = t ? 'follow' : 'free';
  if (t) hero = t;
  Object.assign(goal, { x: clamp(p.x, -W * R, W * R), y: 1, z: clamp(p.z, -H * R, H * R), d: 46, el: 0.52, az: t ? cam.az : turned.yaw });
  Object.assign(cam, goal);
  $('#hud').hidden = true;
  document.body.classList.remove('riding', 'wet', 'fpv', 'aimed', 'inside');
  insets();
  hint('Drag to look around. Tap a train to drive it or sit inside.');
}

// Where are the eyes, and where do they look?
const drift = (q, to, dt, k) => q.slerp(to, CALM ? 1 : ease(dt, k));
function ridePose(dt, o) {
  const r = ride,
    h = turned;
  h.yaw += (h.gy - h.yaw) * ease(dt, 14);
  h.pitch += (h.gp - h.pitch) * ease(dt, 14);
  const tall = vw < vh;
  if (GAMES[r.k]) return GAMES[r.k].pose(r, o, dt, tall);
  RY.setFromAxisAngle(UP, (r.t || r.c ? PI : 0) + h.yaw);
  RX.setFromAxisAngle(AX, h.pitch);
  if (r.t) {
    const c = r.t.cars[r.j];
    if (!c) return;
    _p1.set(...r.eye);
    _p1.y += c.b.position.y * 0.6;
    o.p.copy(_p1.applyMatrix4(c.g.matrixWorld));
    _qa.setFromEuler(c.g.rotation);
    if (!r.q) r.q = _qa.clone();
    drift(r.q, _qa, dt, 13);
    o.q.copy(r.q).multiply(RY).multiply(RX);
    o.fov = tall ? 80 : r.j ? 64 : 66;
  } else if (r.c) {
    r.c.cars.forEach((c, j) => {
      c.children[c.children.length - 1].visible = j != r.j || blend < 0.4;
    });
    const a = r.c.at(r.c.s - r.j * 2.5 + 0.1, _ax);
    _mm.makeBasis(a.x, a.y, a.z);
    _qa.setFromRotationMatrix(_mm);
    if (!r.q) r.q = _qa.clone();
    drift(r.q, _qa, dt, 11);
    const l = r.c.lean || 0;
    o.p
      .copy(a.p)
      .addScaledVector(a.y, 2.5 - abs(l) * 0.25)
      .addScaledVector(a.z, -0.45)
      .addScaledVector(a.x, l * 1.15);
    o.q
      .copy(r.q)
      .multiply(RY)
      .multiply(_qa.setFromAxisAngle(_p1.set(0, 0, 1), l * 0.3))
      .multiply(RX);
    o.fov = (tall ? 84 : 72) + min(10, r.c.v * 0.35);
  } else {
    o.p.copy(r.p);
    if (r.k == 'fly') {
      _qa.setFromAxisAngle(AX, r.tilt);
      o.q
        .copy(RY)
        .multiply(RX)
        .multiply(_qa)
        .multiply(_qa.setFromAxisAngle(_p1.set(0, 0, 1), r.roll + r.flip));
      o.fov = tall ? 88 : 78;
    } else {
      o.q.copy(RY).multiply(RX);
      o.fov = tall ? 80 : 66;
    }
  }
}
// height of the ground for someone who stands about at height y
function groundAt(x, z, y = 0) {
  const u = floor(x / S + W / 2),
    v = floor(z / S + H / 2),
    i = at(u, v);
  if (i < 0) return -0.7;
  const c = cells[i],
    lx = x - cx(i),
    lz = z - cz(i);
  let g = c.g == 1 ? -0.75 : c.g == 4 ? SURFACE : 0.2;
  if (isHill(c)) {
    const gx = gridX(x),
      gz = gridZ(z),
      n = gz * hill.n + gx,
      lo = hill.lo[n];
    g = lo > NONE && y < hill.up[n] * B ? lo * B + 0.4 : hill.h[n] * B + (shaped(c) ? 0.2 : 0);
    if (carveAt.has(i)) {
      let l = min(hill.h[n], floor((y + 1.3) / B));
      while (l > LOWEST && !landAt(gx, l - 1, gz)) l--;
      g = l * B + 0.2;
    }
    if (c.wt && g < SURFACE && y > SURFACE - 1.5) g = SURFACE;
  }
  if (c.t && !tubeAt(i)) {
    const t = offTrack(c.t, lx, lz);
    if (t < 2.1) {
      const q = hilly[i]
        ? nearest(
            routes(c.t).flatMap(([p, q]) => way({ y: (p, q, u) => railY(i, p, q, u) }, p, q, 6)),
            lx,
            lz
          )[1]
        : 0;
      if (q < y + 1.4) g = max(g, q + 0.45);
    }
  }
  if (c.b) {
    const gx = gridX(x) & 3,
      gz = gridZ(z) & 3,
      t = capsOf(c.b)[gz * 4 + gx];
    if (t > -100)
      for (let l = min(t, floor((y + 1.45) / B)); l * B > g - B; l--) {
        const w = c.b[slot(gx, l, gz)];
        if (w != null && solidBrick(w)) {
          const top = l * B + tallBrick(w);
          if (top <= y + 1.5) {
            g = max(g, top);
            break;
          }
        }
      }
  }
  return g;
}
const topAt = (x, z) => {
  const u = floor(x / S + W / 2),
    v = floor(z / S + H / 2),
    i = at(u, v);
  if (i < 0) return -0.7;
  const c = cells[i];
  return max(groundAt(x, z, 199), c.o && !THINGS[c.o].deep ? (TALLNESS[c.o] || 3) + baseY(i) : 0);
};
function rideStep(dt) {
  const r = ride,
    on = q => (held[q] ? 1 : 0);
  if (GAMES[r.k]) {
    GAMES[r.k].step(r, dt);
    if (ride == r) hudTick(dt);
    return;
  }
  if (r.c) {
    r.lean = lerp(r.lean, clamp(on('left') - on('right') - stick.x, -1, 1), ease(dt, 6));
    catchStars(r, dt);
  }
  if (r.t) {
    if (r.job) jobStep(r, dt);
    if (ride != r) return;
    if (!trains.includes(r.t) || !r.t.path.length || r.j > r.t.show) return leaveRide();
    const t = r.t,
      w = t.d.w[r.j - 1],
      s = t.color + '|' + (w ? w.k + w.c : '') + JSON.stringify([t.d.b, t.d.c2]);
    if (s != r.look) takeSeat();
    const c = t.cars[r.j];
    if (inside) {
      if (inside.parent != c.g) c.g.add(inside);
      c.b.visible = blend < 0.35;
      inside.visible = !c.b.visible;
      for (const n of inside.anim) if (n.tick) n.tick(n.g, clock, dt, 0, n.s);
    }
    if (r.k == 'cab' && t.man) {
      const m = t.man,
        i = raw;
      if (m.lay && i >= 0) {
        const d = sides(cells[i].t)[0];
        botAt(cx(i), cells[i].h * LV + 0.2, cz(i), atan2(-DX[d], -DZ[d]), dt, true, -(edges[i * 4 + d] < cells[i].h * LV - 0.1 ? 0.25 : 0));
      } else if (bot.on) botAt(0, 0, 0, 0, 0, false);
    }
  } else if (r.k == 'walk' || r.k == 'fly') {
    const fwd = clamp(on('up') - on('down') - stick.y, -1, 1),
      turn = clamp(on('left') - on('right') - stick.x * 1, -1, 1),
      side = on('sideR') - on('sideL'),
      lift = on('rise') - on('sink'),
      y = turned.yaw,
      sx = -sin(y),
      sz = -cos(y);
    turned.gy += turn * dt * 1.9;
    const p = r.p;
    if (r.k == 'fly') {
      const v = on('fast') ? 32 : 19,
        k = ease(dt, 2.4),
        f = fwd * cos(turned.pitch);
      r.vel.x += (sx * f * v - sz * side * v * 0.7 - r.vel.x) * k;
      r.vel.z += (sz * f * v + sx * side * v * 0.7 - r.vel.z) * k;
      r.vel.y += (lift * 11 + sin(turned.pitch) * fwd * v - r.vel.y) * k;
      p.addScaledVector(r.vel, dt);
      const X = W * R + 70,
        Z = H * R + 70;
      p.x = clamp(p.x, -X, X);
      p.z = clamp(p.z, -Z, Z);
      const low = topAt(p.x, p.z) + 1.5;
      if (p.y < low) {
        p.y += (low - p.y) * ease(dt, 10);
        r.vel.y = max(r.vel.y, 0);
      }
      p.y = min(p.y, 85);
      r.roll += (turn * 0.42 - side * 0.3 - r.roll) * ease(dt, 4);
      r.tilt += (-fwd * 0.1 - r.tilt) * ease(dt, 4);
      if (r.flip) {
        r.flip = max(0, r.flip - dt * 8);
        if (r.flip < 0.02) r.flip = 0;
      }
      p.y += sin(clock * 2.3) * 0.004;
      if ((r.hum = (r.hum || 0) - dt) < 0) {
        r.hum = 0.16;
        sfx.tone(150 + r.vel.length() * 3, 150 + r.vel.length() * 3, 0, 0.2, 0.035, 'sawtooth', 0.05);
      }
    } else {
      const v = on('fast') ? 12 : 7,
        b = (r.b = r.b || newBody(p.x, p.y - 1.95, p.z));
      footStep(b, dt, (sx * fwd - sz * side) * v, (sz * fwd + sx * side) * v, { jump: r.hop > 0, up: lift > 0 });
      r.hop = 0;
      b.p.x = clamp(b.p.x, -W * R + 0.6, W * R - 0.6);
      b.p.z = clamp(b.p.z, -H * R + 0.6, H * R - 0.6);
      r.vx = b.vx;
      r.vz = b.vz;
      r.air = b.floor ? 0 : 0.5;
      r.y = r.y == null || abs(b.p.y - r.y) > 3 ? b.p.y : lerp(r.y, b.p.y, ease(dt, b.floor ? 13 : 30));
      const move = hypot(b.vx, b.vz),
        n = at(floor(b.p.x / S + W / 2), floor(b.p.z / S + H / 2));
      p.set(b.p.x, r.y + 1.75 + abs(sin(b.leg * 1.3)) * 0.1 * (b.floor ? min(1, move / 4) : 0), b.p.z);
      if (move > 1 && b.floor && floor((b.leg * 1.3) / PI) != r.foot) {
        r.foot = floor((b.leg * 1.3) / PI);
        sfx.hiss(700, 300, 0, 0.05, 0.12, 1.5);
      }
      if (n >= 0 && cells[n].g == 4 && !cells[n].t && b.p.y < SURFACE) {
        sfx.hiss(900, 300, 0, 0.5, 0.6, 0.7);
        sfx.bubble();
        for (let q = 0; q < 16; q++)
          puffs.add(
            p.x + (random() - 0.5) * 2,
            SURFACE,
            p.z + (random() - 0.5) * 2,
            (random() - 0.5) * 5,
            4 + random() * 4,
            (random() - 0.5) * 5,
            0.2,
            1,
            'white',
            { g: 15, grow: 0 }
          );
        p.y = -1.3;
        return startRide('scuba', { p, yaw: turned.yaw });
      }
    }
  }
  hudTick(dt);
}

/* What the driver needs to know: the next stop, the next fork, the speed */
function scout(t, n, f) {
  const P = t.path,
    go = t.dir > 0,
    q = t.point(go ? 0 : t.len, _a);
  let j = q.j,
    g = P[j],
    d = go ? g.L - q.u : q.u;
  if (!g) return;
  for (let k = 0; k < n; k++) {
    const x = P[j + t.dir] ? P[(j += t.dir)] : ((j = -9), go ? ahead(g, t) : behind(g, t));
    if (!x) return;
    if (f(x, d, P.includes(x))) return;
    d += x.L;
    g = x;
  }
}
let hudT = 0;
const put = (q, s) => {
  const e = $(q);
  if (e.textContent != s) e.textContent = s;
};
/* The keys: the same five for trains, the roller coaster and everything that you steer */
const LEVER = ['Back', 'Stop', 'Slow', 'Normal', 'Fast', 'Very fast'],
  PADS = {
    cab: ['Faster', 'Slower', 'Left', 'Right'],
    lay: ['Up', 'Down', 'Left', 'Right'],
    coaster: ['Faster', 'Slower', 'Lean left', 'Lean right']
  };
const padKind = () =>
    !ride ? '' : ride.k == 'cab' ? (ride.t.man.lay ? 'lay' : 'cab') : ride.c ? 'coaster' : GAMES[ride.k] && GAMES[ride.k].pad ? ride.k : '',
  isAuto = () => (ride.t ? !!(ride.t.man && ride.t.man.auto) : ride.c ? !ride.hand : !!ride.auto);
const notch = () =>
  ride.t
    ? ride.t.man.auto
      ? clamp(round(ride.t.v / 4), 0, 4) * ride.t.dir
      : ride.t.man.lever
    : ride.hand
      ? ride.n
      : clamp(round(ride.c.v / 6), 0, 4);
function setAuto(on, quiet) {
  const r = ride;
  if (on == isAuto()) return;
  if (r.t) {
    const m = r.t.man;
    if (!on) m.lever = clamp(notch(), -1, 4);
    m.auto = on;
    r.t.wait = 0;
    r.t.hold = false;
    if (on && m.lever < 0) r.t.dir = 1;
  } else if (r.c) {
    if (!on) r.n = clamp(notch(), -1, 4);
    r.hand = !on;
  } else r.auto = on;
  hudT = 0;
  sfx.bell();
  if (!quiet) tell(on ? 'AUTO is on: it drives by itself' : 'You are driving now');
}
function setLever(n) {
  const r = ride,
    t = r && r.t;
  if (t ? !t.man : !(r && r.c)) return;
  if (isAuto()) setAuto(false, 1);
  n = clamp(n, -1, 4);
  if (t) {
    if (n == t.man.lever) return;
    t.man.lever = n;
  } else {
    if (n == r.n && r.hand) return;
    r.hand = true;
    r.n = n;
  }
  hudT = 0;
  sfx.tone(n ? 220 + n * 60 : 160, n ? 260 + n * 60 : 120, 0, 0.07, 0.2, 'triangle', 0.003);
}
function padPress(k, again) {
  const r = ride,
    g = GAMES[r.k],
    b = $(`#pad [data-k=${k}]`);
  if (b) b.classList.add('on');
  if (k == 'auto') {
    if (!again && padKind()) setAuto(!isAuto());
    return;
  }
  if (g) {
    held[k] = 1;
    if (!again && g.press) g.press(r, k);
    return;
  }
  if (r.k == 'cab') {
    const m = r.t.man;
    if (m.lay) {
      held[k] = 1;
      if (again) return;
      if (k == 'left' || k == 'right') m.turn = k == 'left' ? 'L' : 'R';
      else m.rise = k == 'up' ? 1 : -1;
      sfx.click();
    } else if (!again) {
      if (k == 'up' || k == 'down') setLever(notch() + (k == 'up' ? 1 : -1));
      else {
        const w = k == 'left' ? 'L' : 'R';
        m.turn = m.turn == w ? '' : w;
        sfx.click();
      }
    }
  } else if (r.c) {
    if (k == 'left' || k == 'right') held[k] = 1;
    else if (!again) setLever(notch() + (k == 'up' ? 1 : -1));
  }
  hudT = 0;
}
function padLift(k) {
  held[k] = 0;
  const b = $(`#pad [data-k=${k}]`);
  if (b) b.classList.remove('on');
}
function hudTick(dt) {
  if ((hudT -= dt) > 0) return;
  hudT = 0.12;
  const r = ride;
  if (!r) return;
  let v = 0,
    s = '';
  const G = GAMES[r.k],
    P = $('#pad'),
    mark = (k, on, hint) => {
      const b = P.querySelector(`[data-k=${k}]`);
      b.setAttribute('aria-pressed', !!on);
      b.classList.toggle('ask', !!hint);
    };
  let way = null,
    f = 0,
    o = [];
  if (G) {
    const h = G.hud(r);
    v = h.v;
    s = h.s || '';
    bars(h.bars);
    if (h.who) put('#who', h.who);
    if (h.unit != null) put('#unit', h.unit);
  } else if (r.t) {
    const t = r.t;
    v = t.v;
    let stop = 0;
    scout(t, 14, (g, d) => {
      if (stops.has(g.i)) {
        stop = d;
        return true;
      }
    });
    if (r.k == 'cab')
      scout(t, 6, (g, d, own) => {
        if (own) return false;
        const c = cells[g.i];
        if (sides(c.t).length == 3) {
          way = g;
          return true;
        }
      });
    if (r.job) s = jobNote(r);
    else if (boss && r.k == 'cab' && r.t.job) s = bossNote(r);
    else if (r.k == 'cab') {
      const m = t.man;
      s = m.lay
        ? m.n + ' pieces of track laid'
        : t.halt !== undefined
          ? t.took == t.halt
            ? 'At the station. Off you go!'
            : 'Doors open'
          : t.note == 'red'
            ? 'Red signal: wait for the other train'
            : t.note == 'end'
              ? 'End of the line. Pull the lever down.'
              : !m.lever && !m.auto
                ? 'Press Faster to go'
                : stop && stop < 14 && !m.auto
                  ? 'Station! Stop here for people'
                  : way
                    ? 'Fork ahead: left or right?'
                    : stop
                      ? 'Station in ' + round(stop / 5) * 10 + ' m'
                      : '';
      const go = t.dir > 0,
        e = way && (go ? way.a : way.b);
      o = way ? sides(cells[way.i].t).filter(d => d != e) : [];
      f = way && opp(e);
    } else s = t.wait > 0 ? 'At the station' : t.hold ? 'Stopped' : stop ? 'Next station in ' + round(stop / 5) * 10 + ' m' : '';
    if (r.job && r.k == 'cab') {
      const go = t.dir > 0,
        e = way && (go ? way.a : way.b);
      o = way ? sides(cells[way.i].t).filter(d => d != e) : [];
      f = way && opp(e);
    } else if (t.pax) s += (s ? ' · ' : '') + t.pax + ' people on board';
  } else if (r.c) {
    v = r.c.v;
    s = r.c.wait > 0 && !r.hand ? 'Get ready' : v > 15 ? 'Wheee!' : r.c.at(r.c.s, _ax).z.y > 0.15 ? 'Up we go' : '';
    if (r.stars) s += (s ? ' · ' : '') + 'Stars ' + r.stars.n + ' of ' + r.stars.L.length;
  } else if (r.k == 'fly') {
    v = r.vel.length();
    s = 'Height ' + max(0, round(r.p.y)) + ' m';
  } else {
    v = hypot(r.vx || 0, r.vz || 0) * 0.55;
    const t = nearTrain();
    s = t ? nameOfTrain(t) + ' is here: press Get on' : '';
    const b = $('#acts [data-a=board]');
    if (b) b.disabled = !t;
  }
  if (!P.hidden) {
    const kind = padKind();
    mark('auto', isAuto());
    if (kind == 'cab') {
      const T = r.t.man.turn;
      mark('left', way ? turnTo(o, f, T) == (f + 3) % 4 && T == 'L' : T == 'L', way && o.includes((f + 3) % 4) && !T);
      mark('right', way ? turnTo(o, f, T) == (f + 1) % 4 && T == 'R' : T == 'R', way && o.includes((f + 1) % 4) && !T);
    } else if (kind == 'lay') {
      mark('left', r.t.man.turn == 'L');
      mark('right', r.t.man.turn == 'R');
    }
  }
  if (r.k == 'cab' || r.c) {
    const L = notch();
    if (hudTick.l !== L) {
      hudTick.l = L;
      const V = $('#lever');
      V.style.setProperty('--at', (L + 1) / 5);
      V.setAttribute('aria-valuenow', L);
      V.setAttribute('aria-valuetext', LEVER[L + 1]);
    }
  }
  put('#speed', String(round(G && G.raw ? v : v * 4.5)));
  put('#note', s);
  $('#note').hidden = !s;
}
// small bars under the speed: air, pull, power. Each is { n name, v 0 to 1, c colour, lo and hi a good zone }
function bars(L) {
  const B = $('#bars');
  B.hidden = !L || !L.length;
  if (B.hidden) return;
  while (B.children.length < L.length) B.append(el('div', { className: 'bar', innerHTML: '<b></b><span><i></i><u></u></span>' }));
  [...B.children].forEach((e, i) => {
    const q = L[i];
    e.hidden = !q;
    if (!q) return;
    if (e.firstChild.textContent != q.n) e.firstChild.textContent = q.n;
    const u = e.querySelector('u');
    e.querySelector('i').style.cssText = `width:${round(clamp(q.v, 0, 1) * 100)}%;background:${q.c}`;
    u.hidden = q.lo == null;
    if (q.lo != null) u.style.cssText = `left:${q.lo * 100}%;width:${(q.hi - q.lo) * 100}%`;
  });
}
const nearTrain = () => {
  const p = ride.p;
  let b = null,
    d = 11;
  for (const t of trains)
    if (t.path.length)
      for (let j = 0; j <= t.show; j++) {
        const e = t.cars[j].g.position.distanceTo(p);
        if (e < d) {
          d = e;
          b = t;
        }
      }
  return b;
};
const ACTS = {
  horn: ['horn', 'Horn', () => ride.t.toot()],
  lamp: [
    'bulb',
    'Lights',
    b => {
      ride.t.dark = !ride.t.dark;
      b.setAttribute('aria-pressed', !ride.t.dark);
    }
  ],
  ahead: [
    'eye',
    'Look ahead',
    () => {
      turned.gy = round(turned.yaw / 2 / PI) * 2 * PI;
      turned.gp = 0;
    }
  ],
  sit: ['seat', 'Sit in a coach', () => startRide('seat', { t: ride.t.show ? ride.t : undefined })],
  drive: ['wheel', 'Drive', () => startRide('cab', { t: ride.t })],
  lay: ['rails', 'Lay track', () => setLaying(!ride.t.man.lay)],
  other: [
    'swap',
    'Other train',
    () => {
      const L = trains.filter(t => t.path.length && (ride.k == 'cab' || t.show));
      if (L.length < 2) return tell('There is only one train to sit in.');
      startRide(ride.k, { t: L[(L.indexOf(ride.t) + 1) % L.length] });
    }
  ],
  move: [
    'seat',
    'Other seat',
    () => {
      const r = ride;
      if (r.side > 0 && r.t.d.w[r.j - 1].k == 'coach') r.side = -1;
      else {
        r.side = 1;
        r.j = (r.j % r.t.show) + 1;
      }
      r.q = null;
      takeSeat();
      turned.gy = turned.yaw = r.face || 0;
      turned.gp = 0;
    }
  ],
  halt: [
    'stop',
    'Stop or go',
    () => {
      ride.t.hold = !ride.t.hold;
      sfx.bell();
    }
  ],
  cseat: [
    'seat',
    'Other seat',
    () => {
      ride.j = (ride.j + 1) % ride.c.cars.length;
      ride.q = null;
    }
  ],
  cahead: ['eye', 'Look ahead', () => ACTS.ahead[2]()],
  snap: ['camera', 'Photo', () => ridePhoto()],
  jump: [
    'jump',
    'Jump',
    () => {
      if (!ride.air) {
        ride.hop = 9;
        ride.air = 0.01;
        sfx.boing();
      }
    }
  ],
  board: [
    'seat',
    'Get on',
    () => {
      const t = nearTrain();
      if (t) startRide('seat', { t });
    }
  ],
  handmade: [
    'plus',
    'Build',
    () => {
      const p = ride.p.clone();
      p.y -= 1.7;
      startRide('build', { p, yaw: turned.yaw });
    }
  ],
  flip: [
    'spin',
    'Flip',
    () => {
      ride.flip = 2 * PI;
      sfx.whoosh();
    }
  ]
};
function hudFor() {
  const r = ride,
    G = GAMES[r.k],
    A = G
      ? G.acts || []
      : {
          cab: r.t && r.t.man && r.t.man.lay ? ['lay', 'horn', 'lamp', 'ahead'] : ['lay', 'horn', 'lamp', 'ahead', 'sit', 'other'],
          seat: ['horn', 'halt', 'move', 'drive', 'other'],
          coaster: ['cseat', 'cahead', 'snap'],
          walk: ['jump', 'board', 'handmade'],
          fly: ['flip']
        }[r.k],
    hud = $('#hud'),
    kind = padKind(),
    names = PADS[kind] || (G && G.pad),
    B = document.body.classList;
  hud.hidden = false;
  B.add('riding');
  B.toggle('fpv', r.k == 'fly');
  B.toggle('aimed', !!(G && G.aim));
  hudTick.l = null;
  $('#bars').hidden = true;
  put('#unit', G && G.unit != null ? G.unit : 'km/h');
  $('#acts').replaceChildren(
    ...A.map(n => {
      const [ic, name, f] = (G && G.ACTS && G.ACTS[n]) || ACTS[n],
        b = el('button', { className: 'act', innerHTML: icon(ic), attr: { 'data-a': n } });
      b.append(el('span', { textContent: name, className: name.split(' ').some(w => w.length > 8) ? 'long' : '' }));
      if (n == 'lamp') b.setAttribute('aria-pressed', !r.t.dark);
      if (n == 'lay') b.setAttribute('aria-pressed', !!r.t.man.lay);
      b.onclick = () => {
        sfx.start();
        f(b, r);
        hudT = 0;
        canvas.focus({ preventScroll: true });
      };
      return b;
    })
  );
  $('#lever').hidden = !(r.k == 'cab' || r.c);
  $('#pad').hidden = !names;
  if (names) {
    ['up', 'down', 'left', 'right'].forEach((k, i) => {
      const b = $(`#pad [data-k=${k}]`),
        n = names[i];
      b.querySelector('span').textContent = n || '';
      b.style.visibility = n ? '' : 'hidden';
    });
    $('#pad [data-k=auto]').style.visibility = names[4] === 0 ? 'hidden' : '';
  }
  $('#stick').hidden = !(r.k == 'walk' || r.k == 'fly' || (G && G.stick));
  $('#updown').hidden = !(r.k == 'fly' || (G && G.updown));
  {
    const U1 = $('#updown'),
      m = G && G.tilt ? ['left', 'right'] : ['up', 'down'];
    if (U1.dataset.m != m[0] && U1.children.length == 2) {
      U1.dataset.m = m[0];
      [...U1.children].forEach((b, i) => (b.innerHTML = icon(m[i])));
    }
  }
  const F = $('#fire'),
    q = G && G.fire;
  F.hidden = !q;
  if (q) fireLabel(q);
  put(
    '#who',
    r.t ? nameOfTrain(r.t) + (r.j ? ', wagon ' + r.j : '') : r.c ? 'Roller coaster' : r.k == 'fly' ? 'Drone camera' : G ? G.n : 'Walking'
  );
  hudT = 0;
}
function fireLabel([ic, name]) {
  const F = $('#fire');
  if (F.dataset.n == name) return;
  F.dataset.n = name;
  F.innerHTML = icon(ic);
  F.append(el('span', { textContent: name }));
}

/* Stars along the roller coaster: lean to the side where they hang and you catch them */
function hangStars(r) {
  const c = r.c,
    L = [],
    n = clamp(floor(c.len / 13), 4, 40);
  for (let i = 0; i < n; i++) {
    const s = (c.home + 12 + (i * (c.len - 18)) / n) % c.len,
      o = c.at(s, _ax);
    if (o.y.y < 0.3) continue;
    L.push({ s, side: [1, -1, 0, -1, 1, 0, 1][i % 7], got: 0 });
  }
  const P = shape.star.map(p => [p[0] * 1.9, p[1] * 1.9]),
    k = new Kit();
  k.ext(P, 0.22, 0, 0, 0, '#ffffff');
  const m = new THREE.InstancedMesh(k.mesh().children[0].geometry, MAT.b, L.length);
  m.frustumCulled = false;
  for (let i = 0; i < L.length; i++) m.setColorAt(i, new THREE.Color(1, 0.78, 0.08));
  scene.add(m);
  r.stars = { L, m, n: 0, lap: 0 };
}
function catchStars(r, dt) {
  const q = r.stars,
    c = r.c,
    o = _ax2;
  if (!q) return;
  if (c != q.c) {
    if (q.c) {
      scene.remove(q.m);
      r.stars = null;
      hangStars(r);
      r.stars.c = c;
      return;
    }
    q.c = c;
  }
  const d0 = _o3;
  q.L.forEach((t, i) => {
    c.at(t.s, o);
    if (t.got > 0) t.got = max(0, t.got - dt);
    const near = abs(t.s - c.s + r.j * 2.5) < 1.3;
    if (!t.got && !t.done && near && abs((c.lean || 0) - t.side) < 0.5) {
      t.done = 1;
      t.got = 0.35;
      q.n++;
      sfx.note2(min(9, q.n % 10), 0);
      for (let j = 0; j < 7; j++)
        chips.add(
          o.p.x + o.x.x * t.side * 1.6 + o.y.x * 2.4,
          o.p.y + 2.4,
          o.p.z + o.x.z * t.side * 1.6,
          (random() - 0.5) * 6,
          3 + random() * 4,
          (random() - 0.5) * 6,
          0.5,
          0.8,
          'yellow',
          { g: 9, grow: 0, spin: 7 }
        );
    }
    const s = t.done ? (t.got / 0.35) * 1.6 : 1;
    d0.position
      .copy(o.p)
      .addScaledVector(o.x, t.side * 1.75)
      .addScaledVector(o.y, t.side ? 2.35 : 3.1);
    d0.rotation.set(0, atan2(o.z.x, o.z.z) + sin(clock * 2.4 + i) * 0.7, 0);
    d0.scale.setScalar(max(0.001, s));
    d0.updateMatrix();
    q.m.setMatrixAt(i, d0.matrix);
  });
  q.m.instanceMatrix.needsUpdate = true;
  if (c.wait > 0 && c.v == 0 && q.n && !q.shown && q.lap) {
    q.shown = 1;
    tell('You caught ' + q.n + ' of ' + q.L.length + ' stars' + (best('coaster', q.n) ? '. Your best so far!' : '!'));
    sfx.cheer();
    setTimeout(() => {
      if (ride == r && r.stars == q) {
        q.L.forEach(t => (t.done = t.got = 0));
        q.n = 0;
        q.shown = 0;
        q.lap = 0;
      }
    }, 3000);
  }
  if (c.v > 3) q.lap = 1;
}
/* A picture of the ride, as from the camera beside the track */
let photoAt = 0;
function ridePhoto() {
  if (ride && ride.c && !photoAt) {
    photoAt = 1;
    sfx.hiss(3000, 1200, 0, 0.08, 0.5, 2);
    const f = $('#flash');
    f.classList.remove('go');
    void f.offsetWidth;
    f.classList.add('go');
  }
}
function takeRidePhoto() {
  if (photoAt != 1 || !ride || !ride.c) return;
  photoAt = 2;
  const c = ride.c,
    o = c.at(c.s + 1, _ax2),
    w = 420,
    h = 320,
    cam2 = new THREE.PerspectiveCamera(46, w / h, 0.1, 900);
  _v.copy(o.p).addScaledVector(o.z, 5.4).addScaledVector(o.y, 3.4).addScaledVector(o.x, 2.2);
  cam2.position.copy(_v);
  cam2.up.copy(o.y);
  _p1.copy(o.p).addScaledVector(o.z, -0.8).addScaledVector(o.y, 1.5);
  cam2.lookAt(_p1);
  const pw = min(canvas.width, (w * 1.5) | 0),
    ph = min(canvas.height, (h * 1.5) | 0),
    hid = c.cars.map(q => q.children[q.children.length - 1]);
  const was = hid.map(q => q.visible);
  hid.forEach(q => (q.visible = true));
  if (ride.stars) ride.stars.m.visible = false;
  renderer.setViewport(0, 0, pw / ratio, ph / ratio);
  renderer.setScissor(0, 0, pw / ratio, ph / ratio);
  renderer.setScissorTest(true);
  renderer.render(scene, cam2);
  const cv = $('#photo canvas');
  cv.width = pw;
  cv.height = ph;
  cv.getContext('2d').drawImage(canvas, 0, canvas.height - ph, pw, ph, 0, 0, pw, ph);
  renderer.setScissorTest(false);
  renderer.setViewport(0, 0, vw, vh);
  hid.forEach((q, i) => (q.visible = was[i]));
  if (ride.stars) ride.stars.m.visible = true;
  const P = $('#photo');
  P.hidden = false;
  P.classList.remove('go');
  void P.offsetWidth;
  P.classList.add('go');
  clearTimeout(takeRidePhoto.t);
  takeRidePhoto.t = setTimeout(() => {
    P.hidden = true;
    photoAt = 0;
  }, 4200);
}
// a sea where there is the least in the way
function magicSea() {
  let best = null;
  const w = min(6, W - 2),
    h = min(5, H - 1);
  if (w < 4 || h < 4) return false;
  for (let z = 0; z + h <= H; z++)
    for (let x = 0; x + w <= W; x++) {
      let s = 0;
      for (let v = z; v < z + h; v++)
        for (let u = x; u < x + w; u++) {
          const c = cells[at(u, v)];
          s += (c.t ? 4 : 0) + (c.o ? 1 : 0) + (c.o == 'station' || c.a == 'fatak' ? 20 : 0) + (isHill(c) ? 3 : 0) + (c.h ? 9 : 0);
        }
      s -= z + h == H ? 3 : 0;
      if (!best || s < best.s) best = { s, x, z };
    }
  if (!best || best.s > w * h * 3) return false;
  const P = [];
  for (let v = best.z; v < best.z + h; v++)
    for (let u = best.x; u < best.x + w; u++) {
      const i = at(u, v),
        c = cells[i];
      c.g = 4;
      c.o = '';
      c.l = '';
      c.gc = '';
      tidy(i);
      P.push(i);
    }
  const free = P.filter(i => !cells[i].t);
  ['coral', 'wreck', 'chest', 'kelp', 'coral', 'ruins'].forEach((o, n) => {
    const i = free.splice((n * 5 + 2) % free.length, 1)[0];
    if (i !== undefined && free.length > 5) cells[i].o = o;
  });
  refresh([], {});
  flushNow();
  return true;
}
