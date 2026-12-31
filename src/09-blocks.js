/* ===== Building with blocks: land that you raise and dig yourself, and loose bricks of many shapes, as high and as deep as you like ===== */
const LOWEST = -20,
  HIGHEST = 90,
  DEEP0 = 40,
  slot = (x, l, z) => (l + DEEP0) * 16 + z * 4 + x; // where a brick lies inside its square: x and z from 0 to 3, l its level
const BRICKC = [
  'red',
  'orange',
  'yellow',
  'lime',
  'green',
  'teal',
  'sky',
  'blue',
  'purple',
  'pink',
  'white',
  'brown',
  'black',
  'rainbow',
  'grey',
  'slate',
  'navy',
  'hot',
  'cream',
  'tan',
  'gold',
  'steel',
  'deep',
  'dark'
];
const tint3 = (c, l) => (c == 'rainbow' ? RAINBOW[((l % 6) + 6) % 6] : c),
  valueOf = (shape, c, r = 0) => shape | (max(0, BRICKC.indexOf(c)) << 5) | ((r & 3) << 10);
const homeOf = (gx, gz) => (gz >> 2) * W + (gx >> 2),
  onMap = (gx, gz) => gx >= 0 && gz >= 0 && gx < W * 4 && gz < H * 4,
  wx = gx => gx * 2 + 1 - W * R,
  wz = gz => gz * 2 + 1 - H * R,
  gridX = x => floor((x + W * R) / 2),
  gridZ = z => floor((z + H * R) / 2);
const brickAt = (gx, l, gz) => {
  if (!onMap(gx, gz)) return -1;
  const b = cells[homeOf(gx, gz)].b,
    v = b && b[slot(gx & 3, l, gz & 3)];
  return v == null ? -1 : v;
};
// the height of the land in one column, in bricks
const landTop = (gx, gz) => {
  if (!onMap(gx, gz)) return 0;
  const c = cells[homeOf(gx, gz)];
  return c.g == 1 ? -2 : c.g == 4 ? -10 : isHill(c) ? hill.h[gz * hill.n + gx] : 0;
};
const landAt = (gx, l, gz) => {
  if (!onMap(gx, gz)) return l < 0;
  const c = cells[homeOf(gx, gz)];
  if (!isHill(c)) return l < (c.g == 1 ? -2 : c.g == 4 ? -10 : 0);
  const n = gz * hill.n + gx;
  return l < hill.h[n] && !(hill.lo[n] > NONE && l >= hill.lo[n] && l < hill.up[n]) && !(carve.size && carve.has(ckey(gx, l, gz)));
};
const baseY = i => (shaped(cells[i]) ? cells[i].f[0] * B : 0);
/* The way of a free roller coaster is cut out of land and bricks */
const carve = new Set(),
  carveAt = new Map(),
  ckey = (gx, l, gz) => ((l + DEEP0) * 512 + gz) * 512 + gx;

// short texts for saving
const packs = new WeakMap(); // the text of a square's bricks, kept until one of them changes
function packB(b) {
  let s = packs.get(b);
  if (s != null) return s;
  const K = Object.keys(b)
      .map(Number)
      .sort((p, q) => p - q),
    out = [];
  let at0 = 0,
    val = -1;
  for (let i = 0; i < K.length;) {
    let n = 1;
    const v = b[K[i]];
    while (i + n < K.length && K[i + n] == K[i] + n && b[K[i + n]] == v) n++;
    out.push(
      (K[i] - at0).toString(36) + (n > 1 || v != val ? '.' + (n > 1 ? n.toString(36) : '') : '') + (v != val ? '.' + v.toString(36) : '')
    );
    at0 = K[i] + n;
    val = v;
    i += n;
  }
  s = out.join(' ');
  packs.set(b, s);
  return s;
}
function readB(s) {
  if (typeof s != 'string' || !s || s.length > 60000) return null;
  const b = {};
  let at0 = 0,
    val = 0,
    n0 = 0;
  for (const t of s.split(' ')) {
    const [d, n, v] = t.split('.'),
      k = at0 + parseInt(d, 36),
      m = n ? parseInt(n, 36) : 1;
    if (v) val = parseInt(v, 36);
    if (
      !(k >= 0) ||
      !(m > 0) ||
      !(val >= 0) ||
      (val & 31) >= BRICK.length ||
      ((val >> 5) & 31) >= BRICKC.length ||
      k + m > (HIGHEST + DEEP0 + 2) * 16
    )
      return n0 ? b : null;
    for (let i = 0; i < m; i++, n0++) b[k + i] = val & 4095;
    at0 = k + m;
  }
  return n0 ? b : null;
}
const packF = f => (f.every(v => v == f[0]) ? f[0] : f.join(' ')),
  readF = s => {
    const a = typeof s == 'string' ? s.split(' ').map(Number) : Array(16).fill(+s || 0);
    return Array.from({ length: 16 }, (_, i) => clamp(a[i] | 0, LOWEST, HIGHEST));
  };

// one block of which only the sides that can be seen are drawn: 1 top, 2 underside, 4 8 16 32 the four sides
function cube(k, x, y, z, c, m, h = B, w = 1.98, b = 0.09) {
  c = col(c);
  const X = w / 2,
    i = X - b,
    Y = y + h,
    q = Y - b,
    sh = [0.84, 0.84, 1, 1];
  if (m & 1)
    k.poly(
      [
        [x - i, Y, z - i],
        [x + i, Y, z - i],
        [x + i, Y, z + i],
        [x - i, Y, z + i]
      ],
      [0, 1, 0],
      c
    );
  if (m & 2)
    k.poly(
      [
        [x - X, y, z - X],
        [x + X, y, z - X],
        [x + X, y, z + X],
        [x - X, y, z + X]
      ],
      [0, -1, 0],
      c,
      [0.8, 0.8, 0.8, 0.8]
    );
  for (let d = 0; d < 4; d++) {
    const u = DX[d],
      v = DZ[d],
      s = m & (4 << d);
    if (!s && !(m & 1)) continue;
    const P = (o, t, e) => [x + u * o - v * t, e, z + v * o + u * t];
    if (s) k.poly([P(X, -X, y), P(X, X, y), P(X, X, q), P(X, -X, q)], [u, 0, v], c, sh);
    const e = w > 2 ? X : i;
    k.poly([P(X, -X, q), P(X, X, q), P(i, e, Y), P(i, -e, Y)], [u, 1, v], c);
    if (w > 2 && s && !(m & 1))
      k.poly([P(i - 0.02, -X, Y), P(i - 0.02, X, Y), P(X, X, Y), P(X, -X, Y)], [0, -1, 0], c, [0.7, 0.7, 0.7, 0.7]);
  } // the lip closes the groove when you look up from inside a tunnel
}
/* The shapes. n name, c its own colour, full when nothing behind it can be seen, solid 0 when you can walk through it.
   make draws it round 0,0,0 (the middle of its underside); m says which sides show, up and down what lies above and below, r how it is turned */
const BRICK = [
  {
    n: 'Brick',
    c: 'red',
    full: 1,
    make(k, a, c, m, o) {
      cube(k, 0, 0, 0, c, m);
      if (m & 1) k.studs(2, 2, 0, B, 0, c);
    }
  },
  {
    n: 'Smooth',
    c: 'grey',
    full: 1,
    make(k, a, c, m) {
      cube(k, 0, 0, 0, c, m);
    }
  },
  {
    n: 'Roof',
    c: 'red',
    turn: 1,
    make(k, a, c, m, o) {
      k.at(
        0,
        0,
        0,
        () => {
          k.ext(
            [
              [-0.99, 0],
              [0.99, 0],
              [0.99, B],
              [0.62, B],
              [-0.99, 0.16]
            ],
            1.98,
            0,
            0,
            0,
            c
          );
          if (m & 1) k.studs(1, 2, 0.8, B, 0, c, 0.17, 0.12);
        },
        RIGHT
      );
    }
  },
  {
    n: 'Round',
    c: 'white',
    make(k, a, c, m) {
      k.lathe(
        [
          [0.97, 0],
          [0.97, B - 0.06],
          [0.91, B],
          [0, B]
        ],
        c,
        14
      );
      if (m & 1) k.studs(2, 2, 0, B, 0, c, 0.26);
    }
  },
  {
    n: 'Cone',
    c: 'blue',
    make(k, a, c) {
      k.lathe(
        [
          [0.96, 0],
          [0.2, B - 0.1],
          [0, B]
        ],
        c,
        14
      );
    }
  },
  {
    n: 'Glass',
    c: 'sky',
    clear: 1,
    make(k, a, c, m) {
      k.on('g', () => cube(k, 0, 0, 0, c, m, B, 1.99, 0.02));
      if (m & 1)
        for (const s of [-1, 1]) {
          k.box(1.98, 0.06, 0.08, 0, B - 0.06, s * 0.95, 'white', 0.01);
          k.box(0.08, 0.06, 1.98, s * 0.95, B - 0.06, 0, 'white', 0.01);
        }
    }
  },
  {
    n: 'Window',
    c: 'cream',
    full: 1,
    turn: 1,
    make(k, a, c, m) {
      cube(k, 0, 0, 0, c, m);
      if (m & 1) k.studs(2, 2, 0, B, 0, c);
      k.box(1.5, 0.92, 2.08, 0, 0.14, 0, 'white', 0.03);
      k.on('w', () => k.box(1.2, 0.66, 2.14, 0, 0.27, 0, '#ffd98a', 0.01));
      k.box(0.08, 0.66, 2.17, 0, 0.27, 0, 'white', 0.01);
    }
  },
  {
    n: 'Door',
    c: 'brown',
    turn: 1,
    solid: 0,
    make(k, a, c, m, o) {
      const up = o.up == 7,
        dn = o.down == 7;
      for (const s of [-1, 1]) k.box(0.24, B, 1.2, s * 0.87, 0, 0, 'white', 0.03);
      if (!up) k.box(1.98, 0.2, 1.2, 0, B - 0.2, 0, 'white', 0.03);
      k.box(1.5, up ? B : B - 0.2, 0.5, 0, 0, 0, c, 0.02);
      if (dn) k.on('w', () => k.box(0.8, 0.5, 0.56, 0, 0.22, 0, '#ffd98a', 0.02));
      else {
        k.box(1, 0.7, 0.56, 0, 0.25, 0, mix(C[c] || c, 'black', 0.18), 0.03);
        for (const s of [-1, 1]) k.ball(0.09, 0.55, up ? 1.05 : 0.6, s * 0.3, 'gold', 7);
      }
    }
  },
  {
    n: 'Lamp',
    c: 'yellow',
    make(k, a, c) {
      k.box(1.5, 0.2, 1.5, 0, 0, 0, INK, 0.05);
      k.on('b', () => k.box(1.3, 0.8, 1.3, 0, 0.2, 0, c, 0.12));
      k.box(1.5, 0.2, 1.5, 0, 1, 0, INK, 0.06);
      for (const x of [-0.66, 0.66]) for (const z of [-0.66, 0.66]) k.box(0.12, 0.8, 0.12, x, 0.2, z, INK, 0.02);
      if (a.glows.length < 26) a.glow(0, 0.7, 0, c, 6, 0.9);
    }
  },
  {
    n: 'Fence',
    c: 'white',
    turn: 1,
    make(k, a, c) {
      for (const x of [-0.75, 0, 0.75]) {
        k.box(0.26, 0.98, 0.2, x, 0, 0, c, 0.05);
        k.at(x, 0.98, 0, () =>
          k.lathe(
            [
              [0.17, 0],
              [0, 0.2]
            ],
            c,
            4
          )
        );
      }
      for (const y of [0.28, 0.68]) k.box(1.98, 0.16, 0.12, 0, y, 0, c, 0.03);
    }
  },
  {
    n: 'Leaves',
    c: 'green',
    full: 1,
    soft: 1,
    make(k, a, c, m, o) {
      const q = C[c] || c,
        d = mix(q, 'black', 0.1),
        e = mix(q, 'white', 0.14);
      cube(k, 0, 0, 0, o.k & 1 ? q : d, m, B, 1.9, 0.2);
      for (let i = 0; i < 3; i++) {
        const s = (o.k * 7 + i * 5) % 6;
        if (m & (s < 4 ? 4 << s : 1))
          s < 4
            ? k.box(
                0.6,
                0.5,
                0.6,
                DX[s] * 0.82 + (DX[s] ? 0 : (i - 1) * 0.55),
                0.15 + i * 0.22,
                DZ[s] * 0.82 + (DZ[s] ? 0 : (i - 1) * 0.55),
                i % 2 ? e : d,
                0.12,
                1
              )
            : k.box(0.7, 0.4, 0.7, (i - 1) * 0.5, B - 0.1, ((o.k % 3) - 1) * 0.5, e, 0.12);
      }
    }
  },
  {
    n: 'Stairs',
    c: 'grey',
    turn: 1,
    make(k, a, c) {
      for (let i = 0; i < 3; i++) k.box(1.98, (B / 3) * (i + 1), 0.66, 0, 0, 0.66 - i * 0.66, c, 0.04);
    }
  },
  {
    n: 'Pillar',
    c: 'white',
    make(k, a, c, m, o) {
      k.lathe(
        [
          [0.38, 0],
          [0.34, B]
        ],
        c,
        12
      );
      if (o.down != 12) k.box(1.2, 0.22, 1.2, 0, 0, 0, c, 0.05);
      if (o.up != 12) k.box(1.2, 0.22, 1.2, 0, B - 0.22, 0, c, 0.05, 1);
    }
  },
  {
    n: 'Flat tile',
    c: 'tan',
    make(k, a, c) {
      k.box(1.98, 0.4, 1.98, 0, 0, 0, c, 0.06, 1);
      k.studs(2, 2, 0, 0.4, 0, c);
    }
  },
  {
    n: 'Flowers',
    c: 'hot',
    solid: 0,
    make(k, a, c, m, o) {
      k.box(1.4, 0.42, 1.4, 0, 0, 0, 'brown', 0.08);
      for (let i = 0; i < 4; i++) {
        const x = i & 1 ? 0.38 : -0.38,
          z = i & 2 ? 0.38 : -0.38;
        k.rod([x, 0.4, z], [x * 1.15, 0.82, z * 1.15], 0.05, 'green', 4);
        k.ball(0.2, x * 1.15, 0.95, z * 1.15, (i + o.k) % 2 ? c : 'yellow', 7);
      }
    }
  },
  {
    n: 'Water',
    c: 'sky',
    clear: 1,
    solid: 0,
    make(k, a, c, m) {
      k.on('g', () => cube(k, 0, 0, 0, c == 'sky' ? '#2aa7f3' : c, m, B - 0.1, 2, 0.02));
    }
  },
  {
    n: 'Lava',
    c: 'orange',
    full: 1,
    make(k, a, c, m, o) {
      k.on('b', () => {
        cube(k, 0, 0, 0, c, m, B, 1.99, 0.05);
        if (m & 1)
          for (let i = 0; i < 3; i++)
            k.cyl(0.2 + ((i + o.k) % 3) * 0.1, 0.1, (i - 1) * 0.55, B - 0.03, (((i * 7 + o.k) % 5) - 2) * 0.3, i % 2 ? 'yellow' : 'red', {
              n: 8,
              b: 0.03
            });
      });
    }
  },
  {
    n: 'Ladder',
    c: 'brown',
    turn: 1,
    solid: 0,
    make(k, a, c) {
      for (const s of [-1, 1]) k.box(0.16, B, 0.16, s * 0.6, 0, -0.86, c, 0.03);
      for (const y of [0.2, 0.6, 1]) k.box(1.2, 0.13, 0.13, 0, y, -0.84, mix(C[c] || c, 'white', 0.3), 0.03);
    }
  },
  {
    n: 'Jump pad',
    c: 'hot',
    make(k, a, c) {
      k.lathe(
        [
          [0.95, 0],
          [0.95, 0.3],
          [0.8, 0.42]
        ],
        'navy',
        16
      );
      k.lathe(
        [
          [0.82, 0.36],
          [0, 0.44]
        ],
        c,
        16
      );
      k.on('b', () => {
        for (let i = 0; i < 6; i++) k.ball(0.08, cos((i * PI) / 3) * 0.87, 0.42, sin((i * PI) / 3) * 0.87, 'yellow', 5);
      });
      k.at(
        0,
        0.46,
        0,
        () =>
          k.ext(
            [
              [-0.3, -0.1],
              [0, 0.3],
              [0.3, -0.1],
              [0.3, 0.12],
              [0, 0.52],
              [-0.3, 0.12]
            ],
            0.05,
            0,
            -0.2,
            0,
            'white'
          ),
        0,
        -PI / 2
      );
    }
  },
  {
    n: 'Star',
    c: 'yellow',
    solid: 0,
    make(k, a, c, m, o) {
      k.cyl(0.5, 0.12, 0, 0, 0, 'gold', { n: 14 });
      const g = a.move(
        0,
        0.75,
        0,
        q =>
          q.on('b', () =>
            q.ext(
              shape.star.map(p => [p[0] * 1.9, p[1] * 1.9]),
              0.26,
              0,
              0,
              0,
              c
            )
          ),
        (g, t) => {
          g.rotation.y = t * 2 + o.k;
          g.position.y = 0.75 + sin(t * 2.6 + o.k) * 0.1;
        }
      );
      (a.stars = a.stars || {})[o.key] = g;
    }
  },
  {
    n: 'Treasure',
    c: 'brown',
    turn: 1,
    make(k, a, c, m, o) {
      k.box(1.6, 0.62, 1.1, 0, 0, 0, c, 0.06);
      for (const x of [-0.6, 0.6]) k.box(0.14, 0.66, 1.16, x, 0, 0, 'gold', 0.02);
      for (let i = 0; i < 7; i++) k.ball(0.16, ((i % 4) - 1.5) * 0.34, 0.66, i > 3 ? 0.2 : -0.16, i % 3 ? 'gold' : RAINBOW[i % 6], 6);
      const g = a.move(
        0,
        0.62,
        -0.5,
        q => {
          q.at(
            0,
            0,
            0.52,
            () =>
              q.ext(
                [
                  [-0.52, 0],
                  [0.52, 0],
                  [0.42, 0.3],
                  [0, 0.44],
                  [-0.42, 0.3]
                ],
                1.62,
                0,
                0,
                0,
                c
              ),
            RIGHT
          );
          for (const x of [-0.6, 0.6])
            q.at(
              x,
              0,
              0.52,
              () =>
                q.ext(
                  [
                    [-0.56, 0],
                    [0.56, 0],
                    [0.45, 0.33],
                    [0, 0.48],
                    [-0.45, 0.33]
                  ],
                  0.14,
                  0,
                  0,
                  0,
                  'gold'
                ),
              RIGHT
            );
          q.box(0.3, 0.3, 0.1, 0, -0.12, 1.06, 'gold', 0.03);
        },
        (g, t, dt) => {
          g.rotation.x = lerp(g.rotation.x, g.userData.open ? -1.5 : -0.12, ease(dt, 6));
        }
      );
      (a.chests = a.chests || {})[o.key] = g;
    }
  },
  {
    n: 'Pumpkin',
    c: 'orange',
    turn: 1,
    make(k, a, c) {
      k.blob(0.86, 0.56, 0.82, 0, 0.54, 0, c, { e: 0.8, n: 16, m: 9 });
      for (let i = 0; i < 8; i++) {
        const t = (i * PI) / 4 + 0.39;
        k.blob(0.3, 0.54, 0.3, cos(t) * 0.56, 0.54, sin(t) * 0.56, i % 2 ? c : mix(C[c] || c, 'red', 0.16), { n: 7, m: 6 });
      }
      k.rod([0, 1, 0], [0.12, 1.24, 0], 0.1, 'green', 5);
      k.on('b', () => {
        for (const s of [-1, 1])
          k.ext(
            [
              [s * 0.16, 0.62],
              [s * 0.5, 0.62],
              [s * 0.34, 0.9]
            ],
            0.1,
            0,
            0,
            0.8,
            '#ffe08a'
          );
        k.ext(
          [
            [-0.5, 0.46],
            [-0.2, 0.36],
            [0, 0.46],
            [0.2, 0.36],
            [0.5, 0.46],
            [0.3, 0.2],
            [-0.3, 0.2]
          ],
          0.1,
          0,
          0,
          0.82,
          '#ffe08a'
        );
      });
      if (a.glows.length < 26) a.glow(0, 0.6, 0.9, '#ff9a2a', 4, 0.8);
    }
  },
  {
    n: 'Flag',
    c: 'red',
    solid: 0,
    make(k, a, c, m, o) {
      k.box(0.7, 0.16, 0.7, 0, 0, 0, 'white', 0.04);
      k.rod([0, 0, 0], [0, 3.1, 0], 0.08, 'white', 6);
      k.ball(0.15, 0, 3.15, 0, 'gold', 7);
      a.flag(0, 2.5, 0, c);
    }
  },
  {
    n: 'Cannon',
    c: 'black',
    turn: 1,
    make(k, a, c) {
      k.box(1.1, 0.3, 1.3, 0, 0.24, -0.1, 'brown', 0.05);
      for (const s of [-1, 1])
        for (const z of [-0.5, 0.4]) k.at(s * 0.62, 0.3, z, () => k.cyl(0.3, 0.16, 0, -0.08, 0, 'brown', { n: 10 }), 0, 0, PI / 2);
      k.at(
        0,
        0.74,
        -0.6,
        () => {
          k.lathe(
            [
              [0.1, -0.2],
              [0.36, 0],
              [0.3, 0.9],
              [0.34, 1.5],
              [0.34, 1.62]
            ],
            c,
            14
          );
          k.lathe(
            [
              [0.34, 1.62],
              [0.2, 1.62],
              [0.2, 1.3],
              [0, 1.3]
            ],
            INK,
            14
          );
          k.lathe(
            [
              [0.37, 0.1],
              [0.39, 0.2],
              [0.37, 0.3]
            ],
            'gold',
            14
          );
        },
        0,
        PI / 2 - 0.12
      );
    }
  }
];
const solidBrick = v => v >= 0 && BRICK[v & 31].solid !== 0,
  tallBrick = v => ((v & 31) == 13 ? 0.4 : (v & 31) == 18 ? 0.45 : B);
// highest brick in each of the 16 columns of a square
const caps = new WeakMap(),
  capsOf = b => {
    let t = caps.get(b);
    if (!t) {
      t = new Int8Array(16).fill(-128);
      for (const q in b) {
        const n = q & 15,
          l = (q >> 4) - DEEP0;
        if (l > t[n] && solidBrick(b[q])) t[n] = l;
      }
      caps.set(b, t);
    }
    return t;
  };

// Room for trains: which levels of which columns must stay free on a square with a track
function trackGap(i, c, a) {
  const lo = new Int8Array(16).fill(127),
    hi = new Int8Array(16).fill(-128),
    F = routes(c.t).flatMap(([p, q]) => way(a, p, q, 10));
  for (let z = 0; z < 4; z++)
    for (let x = 0; x < 4; x++) {
      const px = x * 2 - 3,
        pz = z * 2 - 3;
      if (offTrack(c.t, px, pz) > (isStraight(c.t) ? 2.4 : 3.1)) continue;
      const y = nearest(F, px, pz)[1],
        n = z * 4 + x;
      lo[n] = floor((y - 0.1) / B);
      hi[n] = Math.ceil((y + 5.7) / B);
    }
  return (x, l, z) => l >= lo[z * 4 + x] && l < hi[z * 4 + x];
}
function bricks(k, c, a) {
  const b = c.b,
    gap = c.t ? trackGap(a.i, c, a) : null,
    X = (a.i % W) * 4,
    Z = floor(a.i / W) * 4,
    cut = carveAt.has(a.i),
    gone = (x, l, z) => (gap && gap(x, l, z)) || (cut && carve.has(ckey(X + x, l, Z + z))),
    at3 = (x, l, z) => {
      const v = b[slot(x, l, z)];
      return v == null || gone(x, l, z) ? -1 : v;
    };
  for (const q in b) {
    const n = +q,
      l = (n >> 4) - DEEP0,
      z = (n >> 2) & 3,
      x = n & 3;
    if (gone(x, l, z)) continue;
    const v = b[q],
      S1 = BRICK[v & 31],
      c1 = tint3(BRICKC[(v >> 5) & 31], l),
      r = (v >> 10) & 3,
      up = at3(x, l + 1, z),
      dn = at3(x, l - 1, z),
      hide = w => w >= 0 && (BRICK[w & 31].full || (S1.clear && (w & 31) == (v & 31)));
    let m = 0;
    if (S1.full || S1.clear) {
      if (!hide(up)) m |= 1;
      if (!hide(dn) && !landAt(X + x, l - 1, Z + z)) m |= 2;
      for (let d = 0; d < 4; d++) {
        const u = x + DX[d],
          w = z + DZ[d];
        if (u < 0 || w < 0 || u > 3 || w > 3 || !hide(at3(u, l, w))) m |= 4 << d;
      }
      if (!m) continue;
    } else m = up < 0 ? 1 : 0;
    k.at(
      x * 2 - 3,
      l * B,
      z * 2 - 3,
      () => S1.make(k, a, c1, m, { up: up < 0 ? -1 : up & 31, down: dn < 0 ? -1 : dn & 31, k: (x * 5 + z * 3 + l * 7) & 7, key: q }),
      S1.turn ? [PI, PI / 2, 0, -PI / 2][r] : 0
    );
  }
}

// Land shaped by hand (and any mountain that the free coaster runs through). Below the grass come earth and rock, with a little gold in it.
const oreAt = (gx, l, gz) => {
  if (l > -4) return '';
  const q = rng(gx * 7919 + gz * 104729 + l * 1299709)();
  return q < 0.02 ? 'gold' : q < 0.034 ? 'teal' : q < 0.044 ? 'hot' : '';
};
function terrain(k, c, a) {
  const th = a.th,
    X = (a.i % W) * 4,
    Z = floor(a.i / W) * 4,
    big = c.g != 2,
    paint = c.gc && c.gc != 'rainbow' ? c.gc : '',
    wild = c.gc == 'rainbow',
    snow = shaped(c) ? hill.snow : hill.flag >= 0 ? max(8, hill.h[hill.flag] * 0.62) : 99,
    cut = carveAt.has(a.i),
    odd = th.kind == 'sand' || th.kind == 'candy',
    F = c.t && tubeAt(a.i) ? routes(c.t).map(([p, q]) => way(a, p, q, 10)) : [],
    w = c.gc && !wild ? [c.gc, mix(c.gc, 'white', 0.25)] : [th.water[0], th.water[2] || th.water[0], th.water[1]];
  for (let z = 0; z < 4; z++)
    for (let x = 0; x < 4; x++) {
      const gx = X + x,
        gz = Z + z,
        top = landTop(gx, gz),
        px = x * 2 - 3,
        pz = z * 2 - 3,
        N = [0, 1, 2, 3].map(d => landTop(gx + DX[d], gz + DZ[d])),
        t = c.t ? offTrack(c.t, px, pz) : 9,
        r = rng(gx * 31 + gz * 517 + 3),
        flat = N.filter(v => v == top).length > 2;
      let low = min(...N, top - 1);
      if (cut) {
        const q = carveLo.get(gz * W * 4 + gx);
        if (q != null) low = min(low, q - 1);
      }
      const tone = (l, face) => {
        const q = r();
        if (wild) return RAINBOW[((l % 6) + 6) % 6];
        if (paint) return mix(paint, l % 2 ? 'white' : 'black', 0.04 + q * 0.09);
        const o = oreAt(gx, l, gz);
        if (o) return o;
        if ((l < top - 1 && l < 0) || (top <= 0 && l < top))
          return l > -3 ? mix(th.soil, 'black', q * 0.14) : mix(th.rock[(q * th.rock.length) | 0], 'black', min(0.34, 0.04 - l * 0.015));
        if (th.kind != 'sand' && l >= snow + q * 2.4 - 1) return th.cap;
        if ((l == top - 1 && (flat || top < 5)) || l < 2) return th.hill[(q * th.hill.length) | 0];
        return odd ? th.rock[((l % 4) + 4) % 4] : th.rock[(q * th.rock.length) | 0];
      };
      for (let l = max(low, LOWEST - 1); l < top; l++) {
        if (!landAt(gx, l, gz)) continue;
        let m = 0;
        if (!landAt(gx, l + 1, gz) && !(brickAt(gx, l + 1, gz) >= 0 && BRICK[brickAt(gx, l + 1, gz) & 31].full)) m |= 1;
        if (!landAt(gx, l - 1, gz)) m |= 2;
        for (let d = 0; d < 4; d++) if (l >= N[d] || !landAt(gx + DX[d], l, gz + DZ[d])) m |= 4 << d;
        if (!m) continue;
        const cc =
          l == top - 1 && top <= 0 && !paint && !wild
            ? top == 0
              ? th.g[(gx + gz) % 2]
              : top > -4
                ? mix(th.soil, 'white', r() * 0.1)
                : th.kind == 'grass'
                  ? '#e0c58e'
                  : th.rock[0]
            : tone(l);
        cube(k, px, l * B, pz, cc, m, B, cut ? 2.004 : 1.98);
        if (m & 1 && l == top - 1 && t > 1.9) k.studs(2, 2, px, top * B, pz, cc);
      }
      // the sides of a hole beside flat land or a river
      for (let d = 0; d < 4; d++) {
        const u = x + DX[d],
          v = z + DZ[d];
        if (u >= 0 && v >= 0 && u < 4 && v < 4) continue;
        const j = nb(a.i, d),
          g = j < 0 ? 0 : cells[j].g,
          to = g == 1 ? -2 : 0;
        if (j < 0 || isHill(cells[j]) || (g == 4 && !c.wt) || top >= to) continue;
        if (g == 4) continue;
        for (let l = max(top, LOWEST); l < to; l++)
          k.at(
            px + DX[d] * 0.86,
            l * B,
            pz + DZ[d] * 0.86,
            () =>
              k.box(
                1.98,
                B,
                0.26,
                0,
                0,
                0,
                oreAt(gx + DX[d], l, gz + DZ[d]) ||
                  (l == -1
                    ? mix(th.soil, 'white', 0.1)
                    : l > -4
                      ? mix(th.soil, 'black', r() * 0.16)
                      : mix(th.rock[(r() * th.rock.length) | 0], 'black', min(0.34, -l * 0.015))),
                0.05
              ),
            atan2(DX[d], DZ[d])
          );
      }
      // water stands in the holes of a flooded square
      if (c.wt && top < 0 && brickAt(gx, -1, gz) < 0) {
        const q = w[(r() * w.length) | 0],
          h = nearestTube(F, px, pz);
        if (!h) {
          a.copy('sb', px, SURFACE - 0.34, pz, q);
          for (const u of [-0.5, 0.5]) for (const v of [-0.5, 0.5]) a.copy('ss', px + u, SURFACE, pz + v, q, 0.97, 0.7);
        }
        if (top < -5 && r() < 0.16) kelp3(k, a, px, top * B, pz);
      }
      if (!paint && !wild && !c.wt && top > 0 && top < snow - 1 && flat && t > 3 && brickAt(gx, top, gz) < 0 && !c.o && r() < 0.09)
        r() < 0.35 && top < 30
          ? (th.kind == 'sand' ? cactus : th.kind == 'candy' ? lolly : pine)(k, a, px, top * B, pz, 0.5)
          : k.at(px, top * B, pz, () => flower(k, a, 0.4, 0.4, ['red', 'yellow', 'white', 'pink'][(r() * 4) | 0]));
    }
}
const nearestTube = (F, x, z) =>
  F.some(f => {
    const [b, y] = nearest(f, x, z),
      v = SURFACE - 0.2 - y - AXIS;
    return abs(v) < TUBE + 0.1 && b < sqrt((TUBE + 0.1) ** 2 - v * v) + 0.9;
  });
const kelp3 = (k, a, x, y, z) =>
  a.move(
    x,
    y,
    z,
    g => {
      const h = 2.5 + a.r() * 2,
        Q = [];
      for (let j = 0; j <= 6; j++) Q.push([sin(j * 0.9 + x) * 0.22, (j / 6) * h, 0]);
      g.pipe(Q, 0.1, '#3fa35c', 5);
      for (let j = 1; j < 7; j++)
        for (const s of [-1, 1]) g.blob(0.4, 0.09, 0.18, s * 0.38 + Q[j][0], Q[j][1], 0, j % 2 ? '#3fa35c' : '#5fbf4a', { n: 7, m: 4 });
    },
    (g, t) => {
      g.rotation.z = sin(t * 0.8 + x) * 0.09;
    }
  );

/* ----- Changing land and bricks ----- */
const dirtyB = new Set();
let dirtyLand = false; // squares to be drawn again before the next picture
function forget(b) {
  packs.delete(b);
  caps.delete(b);
}
function setBrick(gx, l, gz, v) {
  // v below 0 takes the brick away; says whether anything changed
  if (!onMap(gx, gz) || l < LOWEST || l > HIGHEST) return false;
  const i = homeOf(gx, gz),
    c = cells[i],
    k = slot(gx & 3, l, gz & 3);
  if (v < 0) {
    if (!c.b || c.b[k] == null) return false;
    delete c.b[k];
    if (!Object.keys(c.b).length) c.b = null;
  } else {
    if (!c.b) c.b = {};
    if (c.b[k] === v) return false;
    c.b[k] = v;
  }
  if (c.b) forget(c.b);
  dirtyB.add(i);
  return true;
}
// turn a square into land that can be shaped, as it looks now
function makeOwn(i) {
  const c = cells[i];
  if (shaped(c)) return c;
  const X = (i % W) * 4,
    Z = floor(i / W) * 4;
  c.f = Array.from({ length: 16 }, (_, n) =>
    isHill(c) ? clamp(hill.h[(Z + (n >> 2)) * hill.n + X + (n & 3)], 0, HIGHEST) : c.g == 1 ? -2 : c.g == 4 ? -10 : 0
  );
  c.wt = c.g == 1 || c.g == 4 ? 1 : 0;
  c.g = 5;
  if (c.o && (THINGS[c.o].deep || (THINGS[c.o].water && !c.wt))) c.o = c.oc = '';
  if (c.a && ADDONS[c.a].land) c.a = '';
  dirtyB.add(i);
  dirtyLand = true;
  return c;
}
const heightAt = (gx, gz) => {
  const c = cells[homeOf(gx, gz)];
  return shaped(c) ? c.f[(gz & 3) * 4 + (gx & 3)] : landTop(gx, gz);
};
function setLandAt(gx, gz, h) {
  if (!onMap(gx, gz)) return;
  h = clamp(round(h), LOWEST, HIGHEST);
  if (heightAt(gx, gz) == h) return;
  const i = homeOf(gx, gz),
    c = makeOwn(i);
  c.f[(gz & 3) * 4 + (gx & 3)] = h;
  dirtyB.add(i);
  dirtyLand = true;
  setLandAt.n++;
}
setLandAt.n = 0;
// things stand on level ground: the whole square takes one height
function levelSquare(i, h) {
  const c = cells[i];
  if (!shaped(c)) return;
  if (h == null) {
    const s = [...c.f].sort((p, q) => p - q);
    h = s[8];
  }
  if (c.o == 'station') h = 2 * round(h / 2);
  if (c.f.some(v => v != h)) {
    c.f.fill(h);
    dirtyB.add(i);
    dirtyLand = true;
  }
}
// the brush: r 1 one column, 2 one square, 3 a hill, 4 a mountain. dir 1 raises, -1 digs. from is the height that the first touch started at.
function sculpt(gx, gz, dir, r, step, drag) {
  const done = new Set();
  if (r < 3) {
    const x0 = r == 1 ? gx : gx & ~3,
      z0 = r == 1 ? gz : gz & ~3,
      n = r == 1 ? 1 : 4;
    for (let z = z0; z < z0 + n; z++)
      for (let x = x0; x < x0 + n; x++)
        if (onMap(x, z)) {
          const i = homeOf(x, z);
          done.add(i);
          if (cells[i].o && r == 1) continue;
          setLandAt(x, z, heightAt(x, z) + dir * step);
        }
    if (r == 1)
      for (const i of done)
        if (cells[i].o) {
          makeOwn(i);
          levelSquare(i, cells[i].f[0] + dir * step);
        }
    return done;
  }
  const Q = r == 3 ? 7 : 15,
    here = heightAt(gx, gz),
    rise = (r == 3 ? 3 : 6) * step,
    peak = here + dir * (drag ? 1 : rise);
  let base0 = here;
  for (const [x, z] of [
    [Q, 0],
    [-Q, 0],
    [0, Q],
    [0, -Q]
  ])
    if (onMap(gx + x, gz + z))
      base0 = dir > 0 ? min(base0, max(heightAt(gx + x, gz + z), 0)) : max(base0, min(heightAt(gx + x, gz + z), 0));
  const drop = max(Q * 0.7, abs(peak - base0));
  for (let z = -Q; z <= Q; z++)
    for (let x = -Q; x <= Q; x++) {
      const d = hypot(x, z) / Q;
      if (d > 1 || !onMap(gx + x, gz + z)) continue;
      const n = bumps((gx + x) / 4.5, (gz + z) / 4.5) - 0.5,
        w = 1 - d ** 1.25,
        h = peak - dir * drop * (1 - w) + dir * n * min(6, drop * 0.3) * min(1, d * 2.2) * (d < 0.97 ? 1 : 0),
        was = heightAt(gx + x, gz + z);
      if (dir > 0 ? h > was : h < was) {
        setLandAt(gx + x, gz + z, h);
        done.add(homeOf(gx + x, gz + z));
      }
    }
  for (const i of done) if (cells[i].o) levelSquare(i);
  return done;
}
function flatten3(gx, gz, r, h) {
  const n = r == 1 ? 1 : r == 2 ? 4 : r == 3 ? 8 : 16,
    x0 = r == 1 ? gx : (gx & ~3) - (n - 4) / 2,
    z0 = r == 1 ? gz : (gz & ~3) - (n - 4) / 2;
  for (let z = z0; z < z0 + n; z++) for (let x = x0; x < x0 + n; x++) if (onMap(x, z)) setLandAt(x, z, h);
}
function smooth3(gx, gz, r) {
  const Q = [0, 1, 2, 5, 9][r],
    N = [];
  for (let z = -Q; z <= Q; z++)
    for (let x = -Q; x <= Q; x++) {
      const u = gx + x,
        v = gz + z;
      if (hypot(x, z) > Q + 0.5 || !onMap(u, v)) continue;
      let s = 0,
        n = 0;
      for (let q = -1; q < 2; q++)
        for (let p = -1; p < 2; p++)
          if (onMap(u + p, v + q)) {
            s += heightAt(u + p, v + q);
            n++;
          }
      N.push([u, v, s / n]);
    }
  N.forEach(([u, v, h]) => {
    if (!cells[homeOf(u, v)].o) setLandAt(u, v, h);
  });
}
// let water into a hole, or out of it
function flood(i) {
  const c = cells[i];
  if (!shaped(c) || !c.f.some(v => v < 0)) return 0;
  const to = c.wt ? 0 : 1,
    Q = [i],
    seen = new Set(Q);
  while (Q.length) {
    const a = Q.pop();
    cells[a].wt = to;
    dirtyB.add(a);
    for (let d = 0; d < 4; d++) {
      const j = nb(a, d);
      if (j >= 0 && !seen.has(j) && shaped(cells[j]) && cells[j].f.some(v => v < 0) && !!cells[j].wt != !!to) {
        seen.add(j);
        Q.push(j);
      }
    }
  }
  dirtyLand = true;
  return seen.size * (to ? 1 : -1);
}
// draw the changed squares again; land also changes the look of the squares around it
function blockFlush() {
  if (!dirtyB.size || todo.length) return;
  const L = new Set(dirtyB);
  dirtyB.clear();
  if (dirtyLand) {
    dirtyLand = false;
    const deepWas = U.uDeep.value;
    settle();
    heights();
    hillGrid();
    U.uDeep.value = cells.some(c => c.g == 4 || c.wt) ? 1 : 0;
    for (const i of [...L])
      for (let z = -1; z < 2; z++)
        for (let x = -1; x < 2; x++) {
          const j = at((i % W) + x, floor(i / W) + z);
          if (j >= 0) L.add(j);
        }
    cells.forEach((c, i) => {
      if (shaped(c) && !L.has(i) && built[i] && built[i].look != look(i)) L.add(i);
    });
  }
  for (const i of L)
    if (cells[i]) {
      const b = built[i];
      if (!b || b.look != look(i)) build(i, 0);
    }
  bakeAll();
}

/* ----- Which block is under the finger? ----- */
const _pick = {};
function pickBlock(x, y) {
  return rayBlock(aim(x, y));
}
function rayBlock(ray, reach = 1e9, wetToo = true) {
  // walks from block to block along the line of sight
  const o = ray.origin,
    d = ray.direction,
    X = W * 4,
    Z = H * 4,
    p = [(o.x + W * R) / 2, o.y / B, (o.z + H * R) / 2],
    v = [d.x / 2, d.y / B, d.z / 2],
    lo = [0, LOWEST - 1, 0],
    hi = [X, HIGHEST + 1, Z];
  let t0 = 0,
    t1 = reach,
    side = 1;
  for (let i = 0; i < 3; i++) {
    if (abs(v[i]) < 1e-9) {
      if (p[i] < lo[i] || p[i] > hi[i]) return null;
      continue;
    }
    let a = (lo[i] - p[i]) / v[i],
      b = (hi[i] - p[i]) / v[i];
    if (a > b) [a, b] = [b, a];
    if (a > t0) {
      t0 = a;
      side = i;
    }
    t1 = min(t1, b);
  }
  if (t0 > t1) return null;
  const g = [0, 1, 2].map(i => clamp(floor(p[i] + v[i] * (t0 + 1e-5)), lo[i], hi[i] - 1)),
    s = v.map(q => Math.sign(q) || 1),
    dt = v.map(q => abs(1 / (q || 1e-12))),
    nx = [0, 1, 2].map(i => ((s[i] > 0 ? g[i] + 1 : g[i]) - p[i]) / (v[i] || 1e-12));
  let t = t0;
  for (let n = 0; n < 900; n++) {
    const [gx, l, gz] = g,
      b = brickAt(gx, l, gz),
      wetHere =
        wetToo && l == -1 && onMap(gx, gz) && (cells[homeOf(gx, gz)].g == 1 || cells[homeOf(gx, gz)].g == 4 || cells[homeOf(gx, gz)].wt);
    if (b >= 0 || wetHere || landAt(gx, l, gz)) {
      const m = [0, 0, 0];
      m[side] = n || t0 > 0 ? -s[side] : 0;
      if (!m[0] && !m[1] && !m[2]) m[1] = 1;
      return Object.assign(_pick, {
        gx,
        l,
        gz,
        nx: m[0],
        ny: m[1],
        nz: m[2],
        t,
        brick: b,
        x: o.x + d.x * t,
        y: o.y + d.y * t,
        z: o.z + d.z * t
      });
    }
    side = nx[0] < nx[1] ? (nx[0] < nx[2] ? 0 : 2) : nx[1] < nx[2] ? 1 : 2;
    t = nx[side];
    if (t > t1) return null;
    nx[side] += dt[side];
    g[side] += s[side];
    if (g[side] < lo[side] || g[side] >= hi[side]) return null;
  }
  return null;
}

/* ----- The block tools ----- */
const BT = { shape: 0, col: '', size: 1, tall: 1, r: 3, step: 1, land: '', stamp: 'house', big: 2 },
  blockTool = () => ['brick', 'break', 'raise', 'dig', 'level', 'soft', 'fill', 'stamp'].includes(tool.k),
  brickPaint = () => BT.col || BRICK[BT.shape].c;
let bstroke = null;
const facing = () => {
  const a = ride ? turned.yaw : cam.az;
  return ((round(a / (PI / 2)) % 4) + 4) % 4;
}; // the side that looks at you: 0 is towards +z
// the region that one touch fills: size by size bricks, tall bricks high, growing away from the face that was touched
function region(q) {
  const n = BT.size,
    t = [q.gx + q.nx, q.l + q.ny, q.gz + q.nz],
    X0 = q.nx ? (q.nx > 0 ? t[0] : t[0] - n + 1) : floor(t[0] / n) * n,
    Z0 = q.nz ? (q.nz > 0 ? t[2] : t[2] - n + 1) : floor(t[2] / n) * n;
  return { x: X0, z: Z0, n, l: q.ny < 0 ? t[1] - BT.tall + 1 : t[1], h: BT.tall };
}
function fillRegion(r, v) {
  let n = 0;
  for (let l = r.l; l < r.l + r.h; l++)
    for (let z = r.z; z < r.z + r.n; z++)
      for (let x = r.x; x < r.x + r.n; x++)
        if (onMap(x, z) && brickAt(x, l, z) < 0 && !landAt(x, l, z)) {
          if (setBrick(x, l, z, v)) n++;
        }
  return n;
}
const turnFor = (q, shape) => {
  const f = [2, 1, 0, 3][facing()];
  if (shape == 17) return q.nx > 0 ? 1 : q.nx < 0 ? 3 : q.nz < 0 ? 0 : q.nz > 0 ? 2 : f;
  return f;
};
function blockBegin(q, kind) {
  keep();
  bstroke = { n: 0, q: { ...q }, kind, last: '', level: 0, from: heightAt(q.gx, q.gz) };
  blockWork(q);
}
function blockWork(q, drag) {
  const s = bstroke,
    k = s.kind,
    here = [q.gx, q.l, q.gz].join();
  if (drag && here == s.last) return;
  s.last = here;
  const n0 = s.n;
  if (k == 'brick') {
    const v = valueOf(BT.shape, brickPaint(), turnFor(s.q, BT.shape)),
      T = BRICK[BT.shape];
    if (!drag && q.brick >= 0 && (q.brick & 31) == BT.shape && T.turn && BT.size == 1 && BT.tall == 1) {
      setBrick(q.gx, q.l, q.gz, (q.brick & ~3072) | ((((q.brick >> 10) + 1) & 3) << 10));
      s.n++;
    } else {
      const r = region(q);
      if (BT.shape == 7 && BT.tall == 1) r.h = 2;
      s.n += fillRegion(r, v);
    }
    if (s.n > n0) sfx.tone(260 + clamp(q.l, 0, 40) * 14, 420 + clamp(q.l, 0, 40) * 14, 0, 0.05, 0.16, 'triangle');
  } else if (k == 'break') {
    const n = BT.size,
      x0 = floor(q.gx / n) * n,
      z0 = floor(q.gz / n) * n;
    for (let l = q.l; l > q.l - (BT.tall > 1 ? BT.tall : 1); l--)
      for (let z = z0; z < z0 + n; z++)
        for (let x = x0; x < x0 + n; x++) {
          if (setBrick(x, l, z, -1)) s.n++;
          else if (s.dig && onMap(x, z) && heightAt(x, z) == l + 1 && !cells[homeOf(x, z)].o) {
            setLandAt(x, z, l);
            s.n++;
          }
        }
    if (s.n > n0) sfx.hiss(700, 260, 0, 0.09, 0.4, 1);
  } else if (k == 'tint') {
    if (q.brick >= 0) {
      const v = (q.brick & ~992) | (max(0, BRICKC.indexOf(colour || BRICK[q.brick & 31].c)) << 5);
      if (setBrick(q.gx, q.l, q.gz, v)) s.n++;
    }
  } else if (k == 'raise' || k == 'dig') {
    const was = setLandAt.n;
    sculpt(q.gx, q.gz, k == 'raise' ? 1 : -1, BT.r, BT.step, drag);
    s.n += setLandAt.n - was;
    if (BT.land || s.n > was) for (const i of dirtyB) if (shaped(cells[i]) && BT.land) cells[i].gc = BT.land;
    if (s.n > n0) k == 'raise' ? sfx.tone(150, 260, 0, 0.1, 0.25, 'triangle') : sfx.hiss(420, 160, 0, 0.12, 0.5, 0.9);
  } else if (k == 'level') {
    const was = setLandAt.n;
    flatten3(q.gx, q.gz, BT.r, s.from);
    s.n += setLandAt.n - was;
    if (s.n > n0) sfx.click();
  } else if (k == 'soft') {
    const was = setLandAt.n;
    smooth3(q.gx, q.gz, BT.r);
    s.n += setLandAt.n - was;
    if (s.n > n0) sfx.click();
  } else if (k == 'fill') {
    if (drag) return;
    const f = flood(homeOf(q.gx, q.gz));
    if (f) {
      s.n++;
      sfx.bubble();
      say(f > 0 ? 'Water in! Dive in, or put a boat on it.' : 'The hole is dry again');
    } else {
      say('First dig a hole with Dig deeper. Then tap it here.');
      sfx.off();
    }
  } else if (k == 'stamp') {
    if (drag) return;
    const n = stampHere(q);
    s.n += n;
    if (n) sfx.pop();
  }
  dirtyB.size && blockFlushSoon();
}
let flushWait = 0;
const blockFlushSoon = () => {
  flushWait = 1;
};
function blockEnd() {
  const s = bstroke;
  bstroke = null;
  if (!s) return;
  if (!s.n) hist.pop();
  else {
    blockFlush();
    refresh();
    changed();
  }
}
// while dragging, bricks stay on the plane of the face that was touched first
function dragPick(x, y) {
  const s = bstroke,
    q0 = s.q;
  if (s.kind != 'brick') {
    const q = pickBlock(x, y);
    return q && ((s.kind != 'break' && s.kind != 'tint') || q.brick >= 0 || s.dig) ? q : null;
  }
  const r = aim(x, y),
    n = [q0.nx, q0.ny, q0.nz],
    f = q0.nx ? wx(q0.gx) + q0.nx : q0.ny ? (q0.ny > 0 ? (q0.l + 1) * B : q0.l * B) : wz(q0.gz) + q0.nz,
    o = q0.nx ? r.origin.x : q0.ny ? r.origin.y : r.origin.z,
    d = q0.nx ? r.direction.x : q0.ny ? r.direction.y : r.direction.z;
  if (abs(d) < 1e-5) return null;
  const t = (f - o) / d;
  if (t < 0 || t > 1500) return null;
  const px = r.origin.x + r.direction.x * t,
    py = r.origin.y + r.direction.y * t,
    pz = r.origin.z + r.direction.z * t,
    q = {
      gx: q0.nx ? q0.gx : gridX(px),
      l: q0.ny ? q0.l : floor(py / B),
      gz: q0.nz ? q0.gz : gridZ(pz),
      nx: n[0],
      ny: n[1],
      nz: n[2],
      brick: -1
    };
  return onMap(q.gx, q.gz) && q.l >= LOWEST && q.l < HIGHEST ? q : null;
}
function blockDrag(x, y) {
  const q = dragPick(x, y);
  if (!q) return;
  const s = bstroke,
    p = s.at || s.q,
    n = max(abs(q.gx - p.gx), abs(q.l - p.l), abs(q.gz - p.gz));
  if (s.kind == 'brick' || s.kind == 'level')
    for (let i = 1; i < min(n, 60); i++) {
      const t = i / n;
      blockWork({ ...q, gx: round(lerp(p.gx, q.gx, t)), l: round(lerp(p.l, q.l, t)), gz: round(lerp(p.gz, q.gz, t)) }, true);
    }
  blockWork(q, true);
  s.at = { ...q };
}

/* The see-through box that shows where the next brick goes */
const ghost = new THREE.Group();
{
  const g = new THREE.BoxGeometry(1, 1, 1),
    a = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.3, depthWrite: false })),
    b = new THREE.LineSegments(
      new THREE.EdgesGeometry(g),
      new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.95 })
    );
  a.renderOrder = b.renderOrder = 6;
  ghost.add(a, b);
  ghost.visible = false;
}
function showGhost(q) {
  ghost.visible = !!q;
  if (!q) return;
  const k = tool.k,
    c = ghost.children[0].material.color,
    box = (x0, l0, z0, nx, nl, nz) => {
      ghost.position.set(x0 * 2 + nx - W * R, l0 * B + (nl * B) / 2, z0 * 2 + nz - H * R);
      ghost.scale.set(nx * 2 + 0.06, nl * B + 0.06, nz * 2 + 0.06);
    };
  if (k == 'brick' || (ride && ride.k == 'build')) {
    const r = region(q);
    if (BT.shape == 7 && BT.tall == 1) r.h = 2;
    box(r.x, r.l, r.z, r.n, r.h, r.n);
    c.set(C[tint3(brickPaint(), 0)] || '#ffffff');
  } else if (k == 'break' || k == 'erase') {
    const n = k == 'erase' ? 1 : BT.size;
    box(floor(q.gx / n) * n, q.l, floor(q.gz / n) * n, n, 1, n);
    c.set('#ff5a4d');
  } else if (k == 'paint') {
    box(q.gx, q.l, q.gz, 1, 1, 1);
    c.set(C[colour] || '#ffffff');
  } else if (k == 'stamp') {
    const s = STAMPS[BT.stamp].size(BT.big);
    box(q.gx - (s[0] >> 1), q.l + 1, q.gz - (s[2] >> 1), s[0], s[1], s[2]);
    c.set(C[tint3(BT.col || 'white', 0)] || '#ffffff');
  } else {
    const n = k == 'soft' ? [0, 1, 3, 9, 17][BT.r] : [0, 1, 4, 13, 27][BT.r],
      sq = BT.r == 2,
      x0 = sq ? q.gx & ~3 : q.gx - (n >> 1),
      z0 = sq ? q.gz & ~3 : q.gz - (n >> 1);
    box(x0, k == 'dig' ? q.l : q.l + 1, z0, n, k == 'dig' ? 1 : BT.r > 2 ? 2 : 1, n);
    c.set(k == 'dig' ? '#ff9a3c' : k == 'fill' ? '#4fc0f7' : '#a6f07a');
  }
  ghost.children[1].material.color.copy(c).lerp(_c1.set('#ffffff'), 0.6);
}
