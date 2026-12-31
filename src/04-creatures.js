// a model with moving parts of its own, inside a group that moves as a whole
const sub = (a, g, f) => {
  const k = new Kit(),
    b = ctx(k, g, { seed: a.seed, tr: a.tr, anim: a.anim, c: a.c, gait: a.gait });
  f(k, b);
  const m = k.mesh();
  while (m.children.length) g.add(m.children[0]);
  return b;
};
/* ===== Fish and wild animals. The sea, the aquarium, the fishing lake and the forest all use the same ones ===== */
// L, H, T: half length, height and thickness. rare: 1 often, 4 hardly ever. kg: how heavy they get. coins: what they earn.
const FISHES = {
  goldie: { n: 'Goldfish', c: 'orange', c2: '#ffd9a0', L: 0.62, H: 0.4, T: 0.3, tail: 'soft', rare: 1, kg: [0.2, 1.2], v: 1 },
  clown: {
    n: 'Clownfish',
    c: '#ff7a1f',
    c2: '#ff7a1f',
    bands: ['white', [-0.42, 0.08, 0.5], 0.13],
    edge: INK_,
    L: 0.58,
    H: 0.36,
    T: 0.24,
    tail: 'round',
    rare: 1,
    kg: [0.2, 0.9],
    v: 1.1
  },
  tang: {
    n: 'Blue tang',
    c: '#1f6fe5',
    c2: '#1f6fe5',
    bands: [INK_, [-0.2, 0.15], 0.22],
    tailc: 'yellow',
    L: 0.68,
    H: 0.46,
    T: 0.2,
    tail: 'fork',
    rare: 1,
    kg: [0.4, 1.8],
    v: 1.2
  },
  rohu: {
    n: 'Rohu',
    c: '#b9c6cf',
    c2: '#ffd8cf',
    tailc: '#e2705f',
    scales: 1,
    L: 1.05,
    H: 0.42,
    T: 0.3,
    tail: 'fork',
    rare: 1,
    kg: [1, 9],
    v: 1
  },
  zebra: {
    n: 'Zebra fish',
    c: 'white',
    c2: 'white',
    bands: [INK_, [-0.5, -0.14, 0.22, 0.55], 0.11],
    tailc: 'yellow',
    L: 0.6,
    H: 0.56,
    T: 0.2,
    tail: 'round',
    rare: 2,
    kg: [0.3, 1.5],
    v: 1.1
  },
  puffer: { n: 'Pufferfish', c: 'yellow', c2: 'white', spikes: 1, L: 0.6, H: 0.56, T: 0.54, tail: 'round', rare: 2, kg: [0.5, 3], v: 0.7 },
  angel: {
    n: 'Angelfish',
    c: 'purple',
    c2: 'purple',
    bands: ['yellow', [-0.3, 0.12, 0.48], 0.1],
    sail: 1,
    L: 0.55,
    H: 0.62,
    T: 0.18,
    tail: 'soft',
    rare: 2,
    kg: [0.3, 2],
    v: 0.8
  },
  parrot: {
    n: 'Parrotfish',
    c: 'teal',
    c2: 'pink',
    beak: 'yellow',
    tailc: 'hot',
    L: 0.95,
    H: 0.48,
    T: 0.32,
    tail: 'fork',
    rare: 2,
    kg: [1, 7],
    v: 1
  },
  sword: {
    n: 'Swordfish',
    c: '#2b5fb8',
    c2: 'white',
    nose: 1,
    sail: 1,
    L: 1.35,
    H: 0.4,
    T: 0.3,
    tail: 'moon',
    rare: 3,
    kg: [12, 60],
    v: 1.7
  },
  shark: { n: 'Little shark', c: '#7f93a8', c2: 'white', fin: 1, L: 1.4, H: 0.46, T: 0.42, tail: 'shark', rare: 3, kg: [10, 80], v: 1.4 },
  horse: { n: 'Seahorse', c: 'yellow', c2: 'orange', kind: 'horse', L: 0.4, H: 0.8, T: 0.2, rare: 3, kg: [0.1, 0.4], v: 0.35 },
  octo: { n: 'Octopus', c: '#e0567a', c2: '#ffb3c6', kind: 'octo', L: 0.7, H: 0.7, T: 0.6, rare: 3, kg: [2, 15], v: 0.5 },
  ray: { n: 'Manta ray', c: '#3d5a80', c2: 'white', kind: 'ray', L: 1, H: 0.22, T: 1.3, rare: 3, kg: [8, 70], v: 0.9 },
  gold: {
    n: 'Golden fish',
    c: 'gold',
    c2: '#fff0a8',
    crown: 1,
    glow: 1,
    L: 0.8,
    H: 0.5,
    T: 0.34,
    tail: 'soft',
    rare: 4,
    kg: [1, 5],
    v: 1.2
  }
};
// a fish that looks along z; lv is how often it was merged: it gets bigger and is dressed up
function fishy(k, a, id, lv = 1) {
  const q = FISHES[id],
    { L, H, T } = q,
    c = q.c,
    fin = q.tailc || mix(c, 'black', 0.12),
    at2 = z => sqrt(max(0, 1 - (z / L) ** 2)),
    wag = (x, y, z, f, amp = 0.45, sp = 7) =>
      a.move(x, y, z, f, (g, t) => {
        g.rotation.y = sin(t * sp * (a.gait || 1) + a.seed) * amp;
      }),
    look = (x, y, z, r) => {
      for (const s of [-1, 1]) {
        k.ball(r, s * x, y, z, 'white', 10);
        k.ball(r * 0.58, s * (x + r * 0.62), y, z + r * 0.2, '#181a22', 8);
        k.ball(r * 0.2, s * (x + r * 1.05), y + r * 0.3, z + r * 0.42, 'white', 5);
      }
    };
  if (q.kind == 'octo') {
    k.blob(0.62, 0.7, 0.66, 0, 0.5, -0.05, c, { n: 18, m: 12 });
    k.blob(0.5, 0.28, 0.5, 0, 0, 0.05, c, { n: 14, m: 8 });
    look(0.42, 0.42, 0.42, 0.17);
    k.ring(0.16, 0.035, 0, 0.16, 0.54, INK_, { a0: PI * 1.1, a1: PI * 1.9, n: 10, m: 5 });
    for (let i = 0; i < 8; i++) {
      const t = (i / 8) * 2 * PI + 0.39;
      a.move(
        cos(t) * 0.34,
        -0.08,
        sin(t) * 0.34,
        g => {
          const P = [];
          for (let j = 0; j <= 7; j++) P.push([0, -j * 0.1 - (j > 4 ? -(j - 4) * 0.07 : 0), j * 0.13]);
          g.pipe(P, 0.1, c, 6);
          for (let j = 1; j < 7; j += 2) g.ball(0.05, 0, P[j][1] - 0.08, P[j][2], q.c2, 5);
          g.ball(0.1, ...P[7], c, 6);
        },
        (g, u) => {
          g.rotation.y = PI / 2 - t;
          g.rotation.x = sin(u * 2.4 + i * 1.3) * 0.32;
        }
      );
    }
  } else if (q.kind == 'ray') {
    k.blob(0.55, 0.2, 0.95, 0, 0, 0, c, { n: 18, m: 8, cut: [-0.05, q.c2] });
    for (const s of [-1, 1])
      a.move(
        s * 0.4,
        0,
        0.05,
        g => {
          g.blob(0.75, 0.1, 0.62, s * 0.55, 0, -0.05, c, { n: 14, m: 6, cut: [-0.05, q.c2] });
          g.blob(0.3, 0.05, 0.24, s * 1.25, 0.02, -0.28, c, { n: 10, m: 5 });
        },
        (g, t) => {
          g.rotation.z = s * sin(t * 2.6) * 0.38;
        }
      );
    look(0.3, 0.14, 0.72, 0.1);
    for (const s of [-1, 1]) k.rod([s * 0.24, 0, 0.85], [s * 0.16, -0.02, 1.15], 0.06, c, 5);
    wag(
      0,
      0,
      -0.85,
      g => {
        g.rod([0, 0, 0], [0, 0.05, -1.3], 0.04, fin, 5);
      },
      0.25,
      2.4
    );
    for (let i = 0; i < 5; i++) k.blob(0.07, 0.03, 0.07, (i % 2 ? 1 : -1) * 0.22, 0.19, 0.3 - i * 0.22, 'white', { n: 6, m: 4 });
  } else if (q.kind == 'horse') {
    const P = [
      [0, 0.62, 0.05],
      [0, 0.4, -0.1],
      [0, 0.1, -0.14],
      [0, -0.2, -0.02],
      [0, -0.5, 0.06],
      [0, -0.75, 0.02],
      [0, -0.9, 0.16],
      [0, -0.8, 0.3],
      [0, -0.68, 0.24]
    ];
    for (let i = 0; i + 1 < P.length; i++) {
      const r = [0.17, 0.24, 0.27, 0.22, 0.16, 0.12, 0.09, 0.07][i];
      k.rod(P[i], P[i + 1], r, i % 2 ? q.c2 : c, 9);
      k.ball(r, ...P[i], c, 8);
    }
    k.ball(0.27, 0, 0.82, 0.08, c, 12);
    k.at(
      0,
      0.76,
      0.26,
      () =>
        k.lathe(
          [
            [0.1, 0],
            [0.07, 0.34],
            [0.1, 0.42],
            [0, 0.42]
          ],
          c,
          8
        ),
      0,
      PI / 2
    );
    look(0.2, 0.88, 0.2, 0.09);
    for (let i = 0; i < 4; i++)
      k.at(
        0,
        1.02 - i * 0.13,
        -0.12 - i * 0.07,
        () =>
          k.lathe(
            [
              [0.07, 0],
              [0, 0.2]
            ],
            q.c2,
            5
          ),
        0,
        -0.9
      );
    wag(0, 0.1, -0.34, g => g.blob(0.04, 0.22, 0.16, 0, 0, -0.1, q.c2, { n: 8, m: 5 }), 0.7, 14);
  } else {
    k.blob(T, H, L, 0, 0, 0, c, { e: 0.95, f: 0.95, n: 20, m: 14, cut: [-0.32, q.c2] });
    if (q.bands)
      for (const z of q.bands[1]) {
        const s = at2(z * L);
        if (q.edge)
          k.blob(T * s * 1.03 + 0.01, H * s * 1.03, L * (q.bands[2] + 0.05), 0, 0, z * L, q.edge, { e: 0.5, f: 0.6, n: 16, m: 10 });
        k.blob(T * s * 1.05 + 0.015, H * s * 1.05, L * q.bands[2], 0, 0, z * L, q.bands[0], { e: 0.5, f: 0.6, n: 16, m: 10 });
      }
    if (q.scales)
      for (const s of [-1, 1])
        for (let i = 0; i < 4; i++)
          k.at(
            s * T * 0.93,
            H * 0.1,
            L * (0.28 - i * 0.24),
            () => k.ring(0.14, 0.018, 0, 0, 0, '#8fa1ad', { a0: PI * 0.55, a1: PI * 1.45, n: 8, m: 4 }),
            s * RIGHT
          );
    const E = (P, x, y, z, w = 0.06, col2 = fin) => k.at(x, y, z, () => k.ext(P, w, 0, 0, 0, col2), -RIGHT); // outline: x to the front
    if (q.sail)
      E(
        [
          [-L * 0.55, 0],
          [L * 0.3, 0],
          [-L * 0.1, H * (q.nose ? 1 : 1.25)],
          [-L * 0.55, H * (q.nose ? 0.55 : 0.9)]
        ],
        0,
        H * 0.78,
        0
      );
    else if (q.fin)
      E(
        [
          [-0.3, 0],
          [0.28, 0],
          [-0.3, 0.52]
        ],
        0,
        H * 0.8,
        0.05
      );
    else
      E(
        [
          [-L * 0.6, 0],
          [L * 0.35, 0],
          [L * 0.1, H * 0.5],
          [-L * 0.6, H * 0.36]
        ],
        0,
        H * 0.8,
        0
      );
    E(
      [
        [-L * 0.45, 0],
        [L * 0.1, 0],
        [-L * 0.35, -H * (q.sail && !q.nose ? 1.3 : 0.5)]
      ],
      0,
      -H * 0.78,
      0
    );
    for (const s of [-1, 1])
      a.move(
        s * T * 0.88,
        -H * 0.22,
        L * 0.22,
        g => g.blob(0.05, H * 0.3, L * 0.3, s * 0.04, 0, -L * 0.2, fin, { n: 8, m: 5 }),
        (g, t) => {
          g.rotation.y = s * (-0.55 + sin(t * 5 + s) * 0.35);
          g.rotation.x = 0.4;
        }
      );
    look(T * 0.72, H * 0.16, L * 0.6, H * (q.nose || q.fin ? 0.24 : 0.3));
    if (q.beak) k.blob(T * 0.5, H * 0.34, L * 0.16, 0, -0.03, L * 0.93, q.beak, { n: 10, m: 7 });
    else if (q.nose)
      k.at(
        0,
        0,
        L * 0.9,
        () =>
          k.lathe(
            [
              [0.1, 0],
              [0.05, 0.5],
              [0, 1.15]
            ],
            '#25406f',
            7
          ),
        0,
        PI / 2
      );
    else if (q.fin) {
      k.ring(T * 0.5, 0.03, 0, -H * 0.3, L * 0.78, INK_, { a0: PI * 1.05, a1: PI * 1.95, n: 10, m: 4 });
      for (let i = -2; i <= 2; i++)
        k.at(i * 0.08, -H * 0.42 - (2 - abs(i)) * 0.02, L * 0.83, () =>
          k.lathe(
            [
              [0.04, 0],
              [0, 0.1]
            ],
            'white',
            4
          )
        );
    } else k.ring(T * 0.26, 0.035, 0, -H * 0.1, L * 0.97, mix(c, 'black', 0.3), { n: 9, m: 5 });
    if (q.spikes)
      for (let i = 0; i < 22; i++) {
        const u = i * 2.4,
          y = 1 - (i + 0.5) / 11,
          r = sqrt(max(0, 1 - y * y));
        _v.set(cos(u) * r, y, sin(u) * r);
        if (_v.z > 0.72) continue;
        k.rod(
          [_v.x * T * 0.96, _v.y * H * 0.96, _v.z * L * 0.96],
          [_v.x * (T + 0.16), _v.y * (H + 0.16), _v.z * (L + 0.16)],
          0.03,
          '#d98f1a',
          4
        );
      }
    const S1 = {
      fork: [
        [0, 0.06],
        [-0.6, 0.5],
        [-0.42, 0],
        [-0.6, -0.5],
        [0, -0.06]
      ],
      soft: [
        [0, 0.08],
        [-0.45, 0.5],
        [-0.95, 0.42],
        [-0.6, 0.06],
        [-1, -0.35],
        [-0.42, -0.5],
        [0, -0.08]
      ],
      round: [
        [0, 0.1],
        [-0.36, 0.36],
        [-0.55, 0.2],
        [-0.55, -0.2],
        [-0.36, -0.36],
        [0, -0.1]
      ],
      moon: [
        [0, 0.06],
        [-0.5, 0.75],
        [-0.28, 0],
        [-0.5, -0.75],
        [0, -0.06]
      ],
      shark: [
        [0, 0.08],
        [-0.65, 0.75],
        [-0.32, 0.02],
        [-0.5, -0.4],
        [0, -0.08]
      ]
    }[q.tail];
    wag(0, 0, -L * 0.92, g =>
      g.at(
        0,
        0,
        0,
        () =>
          g.ext(
            S1.map(p => [p[0] * (0.7 + L * 0.3), p[1] * (0.6 + H)]),
            0.07,
            0,
            0,
            0,
            fin
          ),
        -RIGHT
      )
    );
    if (q.glow)
      for (let i = 0; i < 6; i++) {
        k.ph = i;
        k.on('t', () => k.ball(0.05, (i % 2 ? 1 : -1) * T * 0.9, H * (0.4 - (i >> 1) * 0.35), L * (0.3 - (i % 3) * 0.3), '#fff3b0', 6));
      }
  }
  const top = q.kind == 'octo' ? 1.18 : q.kind == 'horse' ? 1.06 : q.kind == 'ray' ? 0.2 : H * 0.93,
    z = q.kind == 'octo' ? -0.05 : q.kind ? 0.1 : L * 0.38,
    s = q.kind == 'octo' ? 0.5 : 0.2 + H * 0.42;
  if (lv == 3)
    k.at(0, q.kind ? 0.1 : -H * 0.72, z + 0.05, () => {
      for (const e of [-1, 1]) k.blob(0.16, 0.11, 0.06, e * 0.15, 0, 0, 'hot', { n: 8, m: 5 });
      k.ball(0.07, 0, 0, 0.03, 'white', 6);
    });
  if (lv == 4) k.at(0, top, z, () => HATS.party.make(k, a), 0, 0, 0, s);
  if (lv == 5) k.at(0, top, z, () => HATS.propeller.make(k, a), 0, 0, 0, s);
  if (lv > 5 || q.crown) k.at(0, top, z, () => HATS.crown.make(k, a), 0, 0, 0, s * 0.9);
}

/* Wild animals. z is forward. body, head: half sizes; leg: thickness and length. pts: points in the hunting game. */
const BEASTS = {
  rabbit: {
    n: 'Rabbit',
    c: '#b98a5e',
    b: 'white',
    body: [0.36, 0.36, 0.55],
    leg: [0.11, 0.22],
    neck: 0.1,
    head: [0.27, 0.27, 0.3],
    ear: 'long',
    tail: 'puff',
    hop: 1,
    v: 6.5,
    pts: 30,
    fear: 15
  },
  fox: {
    n: 'Fox',
    c: '#e8762c',
    b: 'white',
    body: [0.36, 0.38, 0.82],
    leg: [0.11, 0.6],
    sock: INK_,
    neck: 0.22,
    head: [0.32, 0.29, 0.34],
    snout: [0.13, 0.12, 0.34, 'white'],
    ear: 'point',
    tail: 'bush',
    v: 7.5,
    pts: 25,
    fear: 17
  },
  deer: {
    n: 'Spotted deer',
    c: '#c98a4a',
    b: '#f3dcb8',
    body: [0.46, 0.5, 0.98],
    leg: [0.12, 1.15],
    neck: 0.78,
    head: [0.27, 0.27, 0.38],
    snout: [0.18, 0.15, 0.28, '#8a5a34'],
    ear: 'leaf',
    horn: 1,
    tail: 'short',
    spots: 1,
    v: 8.5,
    pts: 20,
    fear: 20
  },
  boar: {
    n: 'Wild boar',
    c: '#6b5344',
    b: '#6b5344',
    body: [0.58, 0.6, 0.98],
    leg: [0.15, 0.5],
    neck: -0.05,
    head: [0.42, 0.42, 0.55],
    snout: [0.24, 0.22, 0.3, '#c98d78'],
    ear: 'point',
    tusk: 1,
    mane: 1,
    tail: 'thin',
    v: 6.5,
    pts: 15,
    fear: 12
  },
  bear: {
    n: 'Bear',
    c: '#7a4a2c',
    b: '#96633f',
    body: [0.88, 0.86, 1.2],
    leg: [0.28, 0.6],
    neck: 0.15,
    head: [0.56, 0.5, 0.5],
    snout: [0.28, 0.22, 0.28, '#d9a878'],
    ear: 'round',
    tail: 'puff',
    v: 4.2,
    pts: 15,
    fear: 9
  },
  tiger: {
    n: 'Tiger',
    c: '#f5962a',
    b: 'white',
    body: [0.56, 0.6, 1.25],
    leg: [0.2, 0.72],
    neck: 0.2,
    head: [0.48, 0.44, 0.42],
    snout: [0.27, 0.19, 0.2, 'white'],
    ear: 'round',
    tail: 'long',
    stripes: 1,
    v: 6.5,
    pts: 35,
    fear: 14
  },
  gold: {
    n: 'Golden deer',
    c: 'gold',
    b: '#fff0b0',
    body: [0.46, 0.5, 0.98],
    leg: [0.12, 1.15],
    neck: 0.78,
    head: [0.27, 0.27, 0.38],
    snout: [0.18, 0.15, 0.28, '#d99512'],
    ear: 'leaf',
    horn: 1,
    tail: 'short',
    spots: 1,
    v: 10.5,
    pts: 100,
    fear: 24
  }
};
// still: one solid model for the board; otherwise the legs, the head and the tail move with a.gait (0 stands, 1 runs)
function beast(k, a, id, still) {
  const q = BEASTS[id],
    { c, b } = q,
    [bw, bh, bl] = q.body,
    [lr, ll] = q.leg,
    y = ll + bh * 0.72,
    part = (x, py, z, f, tick) => (still ? k.at(x, py, z, () => f(k)) : a.move(x, py, z, f, tick)),
    G = () => a.gait || 0,
    P = t => (a.phase == null ? t * 9 : a.phase);
  for (const s of [-1, 1])
    for (const f of [-1, 1])
      part(
        s * (bw - lr * 0.9),
        ll + bh * 0.35,
        f * bl * 0.66,
        g => {
          g.rod([0, 0, 0], [0, -ll - bh * 0.35 + 0.1, 0], lr, c, 8);
          g.blob(lr * 1.15, 0.12, lr * 1.35, 0, -ll - bh * 0.35 + 0.1, lr * 0.2, q.sock || mix(c, 'black', 0.45), { n: 8, m: 5 });
          g.ball(lr * 1.5, 0, 0, 0, c, 8);
        },
        (g, t) => {
          g.rotation.x = q.hop ? sin(P(t)) * 0.8 * G() * f : sin(P(t) + (s * f > 0 ? 0 : PI)) * 0.62 * G();
        }
      );
  k.blob(bw, bh, bl, 0, y, 0, c, { e: 0.82, f: 0.82, n: 18, m: 12, cut: [-0.38, b] });
  if (q.stripes)
    for (let i = 0; i < 5; i++) {
      const z = bl * (-0.62 + i * 0.3),
        s = sqrt(1 - (z / bl) ** 2);
      k.at(0, y, z, () =>
        k.blob(bw * s * 1.02 + 0.02, bh * s * 1.03, 0.055, 0, 0.03, 0, INK_, { e: 0.8, f: 0.5, n: 14, m: 10, cut: [-0.2, c] })
      );
    }
  if (q.spots)
    for (const s of [-1, 1])
      for (let i = 0; i < 7; i++)
        k.blob(0.05, 0.07, 0.08, s * bw * (0.93 - (i % 2) * 0.16), y + 0.1 + (i % 2) * 0.2, bl * (-0.62 + i * 0.2), 'white', {
          n: 6,
          m: 4
        });
  if (q.mane)
    for (let i = 0; i < 6; i++)
      k.at(
        0,
        y + bh * 0.9,
        bl * (0.7 - i * 0.24),
        () =>
          k.ext(
            [
              [-0.12, 0],
              [0.12, 0],
              [-0.02, 0.3]
            ],
            0.1,
            0,
            0,
            0,
            INK_
          ),
        RIGHT
      );
  const hy = y + bh * 0.35 + max(0, q.neck) * 0.95,
    hz = bl * 0.86 + (q.neck > 0.4 ? 0.3 : q.head[2] * 0.5);
  if (q.neck > 0.3) k.rod([0, y + bh * 0.1, bl * 0.62], [0, hy, hz], bw * 0.5, c, 10);
  part(
    0,
    hy,
    hz,
    g => {
      const [x, h, l] = q.head;
      g.blob(x, h, l, 0, 0.08, 0.08, c, { e: 0.85, f: 0.85, n: 16, m: 10 });
      if (q.snout) {
        const [sx, sy, sl, sc] = q.snout;
        g.blob(sx, sy, sl, 0, -0.03, l + sl * 0.35, sc, { e: 0.8, f: 0.8, n: 12, m: 8 });
        g.ball(min(0.11, sx * 0.5), 0, 0.03, l + sl * 1.3, INK_, 8);
      } else g.ball(0.06, 0, 0.02, l + 0.09, 'pink', 6);
      for (const s of [-1, 1]) {
        g.ball(0.085 + x * 0.06, s * x * 0.62, 0.2, l * 0.78, 'white', 8);
        g.ball(0.06 + x * 0.05, s * x * 0.64, 0.21, l * 0.78 + 0.07, '#181a22', 7);
        g.ball(0.022, s * x * 0.6, 0.25, l * 0.78 + 0.15, 'white', 4);
        if (q.ear == 'long')
          g.at(
            s * 0.12,
            h * 0.8,
            -0.02,
            () => {
              g.blob(0.09, 0.34, 0.06, 0, 0.32, 0, c, { n: 8, m: 7 });
              g.blob(0.05, 0.25, 0.03, 0, 0.32, 0.045, 'pink', { n: 7, m: 6 });
            },
            0,
            -0.15,
            -s * 0.16
          );
        else if (q.ear == 'point')
          g.at(
            s * x * 0.6,
            h * 0.8,
            0,
            () => {
              g.ext(
                [
                  [-0.15, 0],
                  [0.15, 0],
                  [0, 0.36]
                ],
                0.1,
                0,
                0,
                0,
                c
              );
              g.ext(
                [
                  [-0.08, 0.03],
                  [0.08, 0.03],
                  [0, 0.24]
                ],
                0.03,
                0,
                0,
                0.06,
                'cream'
              );
            },
            0,
            0,
            -s * 0.2
          );
        else if (q.ear == 'round') {
          g.ball(0.16, s * x * 0.74, h * 0.92, -0.03, c, 9);
          g.ball(0.09, s * x * 0.74, h * 0.94, 0.08, b == c ? 'pink' : b, 7);
        } else g.blob(0.24, 0.09, 0.05, s * (x + 0.14), h * 0.72, -0.04, c, { n: 8, m: 5 });
        if (q.horn) {
          const H = id == 'gold' ? '#fff3c0' : '#e9d3a4';
          g.pipe(
            [
              [s * 0.1, h * 0.85, 0],
              [s * 0.28, h + 0.45, -0.14],
              [s * 0.4, h + 0.95, 0.05]
            ],
            0.05,
            H,
            5
          );
          g.rod([s * 0.25, h + 0.38, -0.12], [s * 0.32, h + 0.62, 0.2], 0.04, H, 5);
          g.rod([s * 0.33, h + 0.66, -0.06], [s * 0.56, h + 0.92, -0.14], 0.04, H, 5);
        }
        if (q.tusk)
          g.at(
            s * 0.22,
            -0.08,
            l + 0.2,
            () =>
              g.lathe(
                [
                  [0.06, 0],
                  [0, 0.28]
                ],
                'white',
                6
              ),
            0,
            0.3,
            -s * 0.5
          );
      }
      if (q.stripes) for (const s of [-1, 0, 1]) g.box(0.05, 0.04, 0.2, s * 0.14, h + 0.02, 0.12, INK_, 0.01);
    },
    (g, t) => {
      g.rotation.x = a.graze && G() < 0.1 ? lerp(g.rotation.x, 0.85, 0.05) : lerp(g.rotation.x, sin(P(t) * 2) * 0.06 * G(), 0.1);
      g.rotation.y = G() < 0.1 && !a.graze ? sin(t * 0.9 + a.seed) * 0.6 : 0;
    }
  );
  const tz = -bl * 0.95;
  if (q.tail == 'puff') k.ball(bw * 0.32, 0, y + 0.06, tz, q.hop ? 'white' : c, 9);
  else if (q.tail == 'short') k.at(0, y + 0.12, tz, () => k.blob(0.09, 0.2, 0.07, 0, -0.08, 0, 'white', { n: 7, m: 5 }), 0, 0.4);
  else
    part(
      0,
      y + 0.1,
      tz,
      g => {
        if (q.tail == 'bush') {
          g.blob(0.17, 0.17, 0.5, 0, 0, -0.42, c, { n: 10, m: 7 });
          g.ball(0.13, 0, 0, -0.86, 'white', 8);
        } else if (q.tail == 'long') {
          g.pipe(
            [
              [0, 0, 0],
              [0, -0.15, -0.45],
              [0, -0.05, -0.9],
              [0, 0.25, -1.15]
            ],
            0.08,
            c,
            6
          );
          g.ball(0.1, 0, 0.28, -1.17, INK_, 7);
        } else {
          g.rod([0, 0, 0], [0, -0.05, -0.35], 0.04, c, 4);
          g.ball(0.07, 0, -0.05, -0.4, INK_, 5);
        }
      },
      (g, t) => {
        g.rotation.y = sin(t * 3 + a.seed) * 0.35;
        g.rotation.x = -G() * 0.35;
      }
    );
}
// a bird on the wing
function flyer(k, a, c, wc) {
  k.blob(0.3, 0.28, 0.62, 0, 0, 0, c, { n: 12, m: 8, cut: [-0.3, 'white'] });
  k.ball(0.22, 0, 0.16, 0.62, wc || 'green', 10);
  k.blob(0.1, 0.05, 0.2, 0, 0.12, 0.88, 'orange', { n: 8, m: 5 });
  for (const s of [-1, 1]) {
    k.ball(0.045, s * 0.17, 0.24, 0.74, '#181a22', 5);
    a.move(
      s * 0.2,
      0.08,
      0.02,
      g => {
        g.blob(0.6, 0.05, 0.3, s * 0.55, 0, -0.05, c, { n: 10, m: 5 });
        g.blob(0.3, 0.04, 0.18, s * 1.15, 0, -0.14, mix(c, 'black', 0.25), { n: 8, m: 4 });
      },
      (g, t) => {
        g.rotation.z = s * sin(t * 13 + a.seed) * 0.75;
      }
    );
  }
  k.blob(0.2, 0.05, 0.28, 0, 0.02, -0.7, mix(c, 'black', 0.2), { n: 8, m: 4 });
}
