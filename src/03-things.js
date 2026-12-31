/* ===== Building helpers ===== */
const FRONT = 0,
  RIGHT = PI / 2,
  BACK = PI,
  LEFT = -PI / 2;
// brick walls: n rows, joints shifted in every second row; c is a colour or a function of the row
function walls(k, w, d, n, c, y = 0, b = B) {
  for (let j = 0; j < n; j++) {
    const q = typeof c == 'function' ? c(j) : c,
      m = j % 2 ? w * 0.3 : -w * 0.22,
      l = w / 2 + m,
      r = w / 2 - m;
    k.box(l - 0.02, b, d, m - l / 2, y + j * b, 0, q, 0.06);
    k.box(r - 0.02, b, d, m + r / 2, y + j * b, 0, q, 0.06);
  }
}
function win(k, x, y, z, w, h, ry = 0, fr = 'white') {
  k.at(
    x,
    y,
    z,
    () => {
      k.box(w + 0.34, h + 0.34, 0.16, 0, -0.17, 0, fr, 0.05);
      k.on('w', () => k.box(w, h, 0.1, 0, 0, 0.08, '#ffd15a', 0.02));
      k.box(w, 0.1, 0.1, 0, h / 2 - 0.05, 0.11, fr, 0.01);
      k.box(0.1, h, 0.1, 0, 0, 0.11, fr, 0.01);
    },
    ry
  );
}
function door(k, x, y, z, w, h, c, ry = 0) {
  k.at(
    x,
    y,
    z,
    () => {
      k.box(w + 0.36, h + 0.18, 0.16, 0, 0, 0, 'white', 0.05);
      k.box(w, h, 0.16, 0, 0, 0.07, c, 0.05);
      k.ball(0.1, w * 0.3, h * 0.48, 0.2, 'gold', 8);
    },
    ry
  );
}
// pitched roof with its ridge along x
function roof(k, w, d, h, y, c, rows = 3) {
  const q = col(c);
  for (let r = 0; r < rows; r++) {
    const y0 = y + (h * r) / rows,
      y1 = y + (h * (r + 1)) / rows,
      z0 = (d / 2) * (1 - r / rows) + 0.16,
      z1 = (d / 2) * (1 - (r + 1) / rows) + 0.05,
      u = w / 2 - r * 0.02;
    for (const s of [-1, 1]) {
      k.poly(
        [
          [-u, y0 + 0.16, s * z0],
          [u, y0 + 0.16, s * z0],
          [u, y1, s * z1],
          [-u, y1, s * z1]
        ],
        [0, z0 - z1, s * (y1 - y0)],
        q
      );
      k.poly(
        [
          [-u, y0, s * z0],
          [u, y0, s * z0],
          [u, y0 + 0.16, s * z0],
          [-u, y0 + 0.16, s * z0]
        ],
        [0, 0, s],
        q,
        [0.8, 0.8, 0.9, 0.9]
      );
    }
    for (const s of [-1, 1])
      k.poly(
        [
          [s * u, y0, -z0],
          [s * u, y0, z0],
          [s * u, y0 + 0.16, z0],
          [s * u, y1, z1],
          [s * u, y1, -z1],
          [s * u, y0 + 0.16, -z0]
        ],
        [s, 0, 0],
        q,
        [0.86, 0.86, 0.9, 1, 1, 0.9]
      );
  }
  k.box(w, 0.28, 0.7, 0, y + h - 0.1, 0, c, 0.08);
  k.studs(round(w) - 1, 1, 0, y + h + 0.18, 0, c, 0.24, 0.16);
}
// peg people: round heads, many kinds of hair, hats and turbans
function person(k, x, y, z, c, a, s = 1, ry) {
  k.at(
    x,
    y,
    z,
    () => {
      const skin = a.pick(['#ffd9ae', '#e2a873', '#b67a4d', '#8d5a3a', '#f6c594']),
        hair = a.pick(['#26232b', '#4b3328', '#26232b', '#8a5a30']),
        h = a.r();
      k.lathe(
        [
          [0.34, 0],
          [0.38, 0.12],
          [0.27, 0.85],
          [0.18, 1.02]
        ],
        c,
        10,
        1
      );
      k.ball(0.29, 0, 1.24, 0, skin, 10);
      for (const q of [-1, 1]) k.ball(0.04, q * 0.1, 1.29, 0.265, '#26232b', 5);
      if (h < 0.34)
        k.at(0, 1.28, -0.02, () =>
          k.lathe(
            [
              [0.31, 0],
              [0.27, 0.2],
              [0, 0.32]
            ],
            hair,
            10,
            1
          )
        );
      else if (h < 0.52) {
        k.at(0, 1.26, -0.03, () =>
          k.lathe(
            [
              [0.31, 0],
              [0.28, 0.2],
              [0, 0.31]
            ],
            hair,
            10,
            1
          )
        );
        k.ball(0.15, 0, 1.52, -0.22, hair, 7);
      } else if (h < 0.68) {
        k.at(0, 1.32, 0, () =>
          k.lathe(
            [
              [0.3, -0.02],
              [0.37, 0.1],
              [0.33, 0.24],
              [0, 0.34]
            ],
            a.pick(['orange', 'red', 'hot', 'yellow', 'teal']),
            10,
            1
          )
        );
      } else if (h < 0.84) {
        k.at(0, 1.26, -0.05, () =>
          k.lathe(
            [
              [0.32, -0.42],
              [0.33, 0],
              [0.27, 0.22],
              [0, 0.33]
            ],
            hair,
            10,
            1
          )
        );
      } else {
        k.at(0, 1.32, 0, () =>
          k.lathe(
            [
              [0.31, 0],
              [0.27, 0.2],
              [0, 0.28]
            ],
            a.pick(['red', 'navy', 'green']),
            10,
            1
          )
        );
        k.blob(0.2, 0.04, 0.16, 0, 1.36, 0.3, 'navy', { n: 7, m: 4 });
      }
    },
    ry == null ? a.r() * 1.2 - 0.6 : ry,
    0,
    0,
    s
  );
}
const CLOTHES = ['purple', 'orange', 'teal', 'red', 'blue', 'hot', 'green', 'yellow'];
const eyes = (k, x, y, z, r, gap, p = 0.5) => {
  for (const s of [-1, 1]) {
    k.ball(r, x + s * gap, y, z, 'white', 12);
    k.ball(r * p, x + s * gap * 0.94, y + r * 0.06, z + r * 0.66, '#20222c', 10);
    k.ball(r * 0.2, x + s * gap + r * 0.16, y + r * 0.34, z + r * 1.05, 'white', 6);
  }
};

const INK_ = '#2b2e39';
/* ===== Trees and small plants ===== */
function pine(k, a, x, y, z, s, g) {
  k.at(
    x,
    y,
    z,
    () => {
      k.cyl(0.36, 1, 0, 0, 0, 'brown', { n: 8 });
      g = g || a.main(a.pick(a.th.pine));
      let h = 0.7;
      for (const [r, t] of [
        [1.95, 1.7],
        [1.55, 1.6],
        [1.12, 1.5]
      ]) {
        k.at(0, h, 0, () => {
          k.lathe(
            [
              [r * 0.45, 0],
              [r, 0.18],
              [r * 0.92, 0.44],
              [r * 0.3, t]
            ],
            g,
            9
          );
          if (a.th.snow)
            k.lathe(
              [
                [r * 0.8, 0.62],
                [r * 0.78, 0.76],
                [r * 0.32, t + 0.06]
              ],
              'white',
              9
            );
        });
        h += t * 0.62;
      }
      k.at(0, h + 0.12, 0, () =>
        k.lathe(
          [
            [0.46, 0],
            [0, 0.95]
          ],
          a.th.snow ? 'white' : g,
          9
        )
      );
    },
    a.r() * 6,
    0,
    0,
    s
  );
}
function tree(k, a, x, y, z, s) {
  k.at(
    x,
    y,
    z,
    () => {
      k.cyl(0.34, 1.6, 0, 0, 0, 'brown', { n: 8 });
      const g = a.main(a.pick(a.th.leaf));
      k.box(2.7, 0.95, 2.7, 0, 1.25, 0, g, 0.24, 1);
      k.box(3.5, 1.1, 3.5, 0, 2.15, 0, g, 0.3, 1);
      k.box(2.6, 0.95, 2.6, 0, 3.2, 0, g, 0.26);
      k.studs(2, 2, 0, 4.15, 0, g);
      for (let i = 0; i < 7; i++) {
        const t = i * 2.4 + a.r(),
          f = (floor(a.r() * 4) * PI) / 2;
        k.ball(
          0.21,
          cos(f) * 1.74 - sin(f) * (a.r() * 2.4 - 1.2),
          2.4 + a.r() * 0.6,
          sin(f) * 1.74 + cos(f) * (a.r() * 2.4 - 1.2),
          a.th.fruit,
          8
        );
      }
      if (a.th.snow) {
        k.box(2.4, 0.18, 2.4, 0, 4.14, 0, 'white', 0.08);
      }
    },
    (floor(a.r() * 4) * PI) / 2,
    0,
    0,
    s
  );
}
function palm(k, a, x, y, z, s) {
  k.at(
    x,
    y,
    z,
    () => {
      let px = 0,
        py = 0;
      for (let i = 0; i < 7; i++) {
        k.cyl(0.4 - i * 0.025, 0.72, px, py, 0, i % 2 ? '#b57b45' : '#a46c3a', { t: 0.33 - i * 0.02, n: 9 });
        py += 0.66;
        px += 0.03 + i * 0.045;
      }
      const g = a.main('#2fae52');
      for (let i = 0; i < 7; i++)
        k.at(
          px,
          py,
          0,
          () => {
            k.at(0, 0.05, 0, () => k.blob(0.42, 0.09, 1.05, 0, 0, 0.95, g, { n: 10, m: 6 }), 0, 0.1 + (i % 2) * 0.22);
            k.at(0, -0.12 - (i % 2) * 0.22, 1.75, () => k.blob(0.34, 0.08, 0.75, 0, 0, 0.5, g, { n: 10, m: 6 }), 0, 0.85);
          },
          (i / 7) * 2 * PI
        );
      for (const t of [0, 2.1, 4.2]) k.ball(0.27, px + cos(t) * 0.32, py - 0.22, sin(t) * 0.32, '#7a4a2a', 8);
    },
    a.r() * 6,
    0,
    0,
    s
  );
}
function cactus(k, a, x, y, z, s) {
  k.at(
    x,
    y,
    z,
    () => {
      const g = a.main('#2f9e57'),
        o = { e: 0.45, n: 10, m: 8 };
      k.blob(0.55, 1.75, 0.55, 0, 1.7, 0, g, o);
      k.blob(0.62, 0.3, 0.3, 0.75, 1.7, 0, g, o);
      k.blob(0.32, 0.75, 0.32, 1.2, 2.2, 0, g, o);
      k.blob(0.6, 0.28, 0.28, -0.7, 1.15, 0, g, o);
      k.blob(0.3, 0.6, 0.3, -1.12, 1.55, 0, g, o);
      k.ball(0.24, 0, 3.5, 0, 'pink', 8);
      k.ball(0.17, 1.2, 3, 0, 'pink', 8);
    },
    a.r() * 6,
    0,
    0,
    s
  );
}
function lolly(k, a, x, y, z, s) {
  k.at(
    x,
    y,
    z,
    () => {
      const c = a.main(a.pick(['red', 'purple', 'teal', 'orange', 'hot']));
      k.cyl(0.17, 3, 0, 0, 0, 'white', { n: 8 });
      k.at(
        0,
        3.9,
        0,
        () => {
          k.tube(1.35, 0.6, 0, 0, -0.3, 'white', { n: 20, b: 0.14 });
          for (const r of [1.08, 0.66, 0.26]) k.ring(r, 0.17, 0, 0, 0.3, c, { n: 18, m: 6 });
          for (const r of [1.08, 0.66, 0.26]) k.ring(r, 0.17, 0, 0, -0.3, c, { n: 18, m: 6 });
        },
        a.r() * 1.2 - 0.6
      );
    },
    0,
    0,
    0,
    s
  );
}
function flower(k, a, x, z, c) {
  const h = 0.35 + a.r() * 0.35;
  k.cyl(0.06, h, x, 0, z, 'green', { n: 5, b: 0.01 });
  k.cyl(0.27, 0.13, x, h, z, c, { n: 8, b: 0.04 });
  k.cyl(0.12, 0.1, x, h + 0.12, z, c == 'yellow' ? 'orange' : 'yellow', { n: 6, b: 0.02 });
}
// little things that keep empty ground from looking bare
function deco(k, c, a) {
  const n = c.t ? 3 : 5;
  for (let i = 0; i < n; i++) {
    const x = a.r() * 6.8 - 3.4,
      z = a.r() * 6.8 - 3.4,
      t = a.r();
    if (c.t && offTrack(c.t, x, z) < 2.6) continue;
    if (a.th.kind == 'grass')
      t < 0.6
        ? flower(k, a, x, z, a.pick(['red', 'yellow', 'white', 'pink', 'purple']))
        : t < 0.85
          ? k.blob(0.5, 0.38, 0.45, x, 0.22, z, a.pick(['#3f9e36', '#7ccb3f']), { e: 0.7, n: 9, m: 6 })
          : k.blob(0.42, 0.3, 0.36, x, 0.14, z, 'grey', { e: 0.6, f: 0.7, n: 8, m: 5 });
    else if (a.th.snow)
      t < 0.75
        ? k.blob(0.6 + a.r() * 0.4, 0.32, 0.6, x, 0.1, z, 'white', { n: 10, m: 6 })
        : k.blob(0.4, 0.3, 0.36, x, 0.14, z, '#9db1c9', { e: 0.6, f: 0.7, n: 8, m: 5 });
    else if (a.th.kind == 'sand')
      t < 0.55
        ? k.blob(0.42 + a.r() * 0.3, 0.3, 0.36, x, 0.12, z, a.pick(['#e08a4a', '#cf6a38', '#f7dca6']), { e: 0.6, f: 0.7, n: 8, m: 5 })
        : t < 0.75 && !c.t
          ? cactus(k, a, x, 0, z, 0.32)
          : 0;
    else if (a.th.kind == 'moon')
      t < 0.5
        ? k.at(
            x,
            0.02,
            z,
            () => {
              k.ring(0.55 + a.r() * 0.3, 0.16, 0, 0, 0, a.th.rock[0], { n: 14, m: 6 });
            },
            0,
            PI / 2
          )
        : t < 0.75
          ? k.at(
              x,
              0,
              z,
              () =>
                k.lathe(
                  [
                    [0.22, 0],
                    [0.3, 0.5],
                    [0, 1.1]
                  ],
                  a.pick(a.th.leaf),
                  5
                ),
              a.r() * 6,
              0.2
            )
          : k.blob(0.42, 0.3, 0.36, x, 0.14, z, a.th.rock[1], { e: 0.6, f: 0.7, n: 8, m: 5 });
    else
      t < 0.8
        ? k.at(x, 0, z, () =>
            k.lathe(
              [
                [0.42, 0],
                [0.4, 0.16],
                [0.24, 0.5],
                [0, 0.58]
              ],
              a.pick(['red', 'yellow', 'green', 'purple', 'orange', 'sky']),
              10,
              1
            )
          )
        : k.ball(0.26, x, 0.3, z, 'white', 9);
  }
}

/* ===== Scenery ===== */
// make(k, a): k collects bricks, a gives colours, random numbers, lamps, smoke and moving parts. Fronts face +z.
const cow = (k, c = 'white', p = '#2b2e39', nose = 'pink') => {
  for (const x of [-0.36, 0.36]) for (const z of [-0.62, 0.62]) k.cyl(0.16, 0.62, x, 0, z, c, { n: 8 });
  k.blob(0.64, 0.56, 1, 0, 1.05, 0, c, { e: 0.7, f: 0.7, n: 14, m: 10 });
  if (p) {
    k.blob(0.3, 0.3, 0.34, 0.42, 1.2, 0.3, p, { e: 0.8, f: 0.8, n: 10, m: 6 });
    k.blob(0.3, 0.28, 0.36, -0.42, 1.1, -0.4, p, { e: 0.8, f: 0.8, n: 10, m: 6 });
    k.blob(0.3, 0.16, 0.3, 0.1, 1.52, -0.35, p, { n: 8, m: 5 });
  }
  k.blob(0.42, 0.42, 0.42, 0, 1.62, 1.05, c, { e: 0.7, f: 0.7, n: 12, m: 8 });
  k.blob(0.36, 0.22, 0.22, 0, 1.44, 1.42, nose, { e: 0.7, f: 0.7, n: 10, m: 6 });
  for (const s of [-1, 1]) {
    k.ball(0.1, s * 0.2, 1.76, 1.43, '#20222c', 8);
    k.rod([s * 0.22, 1.95, 1], [s * 0.42, 2.25, 1.05], 0.07, 'cream', 5);
    k.blob(0.2, 0.09, 0.12, s * 0.55, 1.82, 0.95, p || c, { n: 8, m: 5 });
  }
};
const sheep = k => {
  for (const x of [-0.28, 0.28]) for (const z of [-0.4, 0.4]) k.cyl(0.11, 0.5, x, 0, z, '#3b3e4a', { n: 6 });
  k.blob(0.58, 0.5, 0.78, 0, 0.9, 0, 'white', { e: 0.8, f: 0.8, n: 12, m: 8 });
  for (const [x, y, z] of [
    [0.35, 1.15, 0.3],
    [-0.35, 1.15, 0.3],
    [0.35, 1.15, -0.35],
    [-0.35, 1.15, -0.35],
    [0, 1.3, 0]
  ])
    k.ball(0.3, x, y, z, 'white', 8);
  k.blob(0.28, 0.32, 0.32, 0, 1.15, 0.85, '#3b3e4a', { n: 10, m: 7 });
  for (const s of [-1, 1]) {
    k.ball(0.09, s * 0.13, 1.24, 1.1, 'white', 6);
    k.blob(0.18, 0.07, 0.1, s * 0.32, 1.28, 0.78, '#3b3e4a', { n: 6, m: 4 });
  }
};
const duck = (k, c = 'yellow', s = 1) =>
  k.at(
    0,
    0,
    0,
    () => {
      k.blob(0.36, 0.28, 0.46, 0, 0.34, 0, c, { n: 12, m: 8 });
      k.blob(0.14, 0.1, 0.2, 0, 0.48, -0.42, c, { n: 8, m: 5 });
      k.ball(0.24, 0, 0.78, 0.26, c, 10);
      k.blob(0.13, 0.05, 0.16, 0, 0.74, 0.52, 'orange', { n: 8, m: 5 });
      for (const t of [-1, 1]) {
        k.ball(0.045, t * 0.12, 0.85, 0.44, '#20222c', 6);
        k.box(0.12, 0.06, 0.2, t * 0.15, 0, 0.06, 'orange', 0.01);
      }
    },
    0,
    0,
    0,
    s
  );
const fence = (k, x0, z0, x1, z1, n = 4) => {
  for (let i = 0; i <= n; i++) k.box(0.22, 0.95, 0.22, lerp(x0, x1, i / n), 0, lerp(z0, z1, i / n), 'white', 0.06);
  for (const y of [0.4, 0.72]) k.rod([x0, y, z0], [x1, y, z1], 0.07, 'white', 5);
};

const THINGS = {
  pine: {
    n: 'Pine trees',
    make(k, a) {
      [
        [-1.9, -1.4, 1.08],
        [1.9, -2, 1],
        [0.6, 1.5, 0.8],
        [2.9, 1.7, 0.55],
        [-2.7, 2.3, 0.6]
      ].forEach(p => pine(k, a, p[0], 0, p[1], p[2] * (0.92 + a.r() * 0.16)));
    }
  },
  tree: {
    n: 'Apple trees',
    make(k, a) {
      [
        [-1.7, -1.4, 1],
        [1.8, 1.3, 0.88],
        [2.4, -2.5, 0.55],
        [-2.4, 2.5, 0.5]
      ].forEach(p => tree(k, a, p[0], 0, p[1], p[2] * (0.94 + a.r() * 0.12)));
    }
  },
  palm: {
    n: 'Palm trees',
    make(k, a) {
      palm(k, a, -1.3, 0, -1, 1.05);
      palm(k, a, 1.9, 0, 1.2, 0.82);
      k.blob(1, 0.3, 0.7, 1.2, 0.05, -2, '#e0a35a', { n: 12, m: 6 });
      k.ball(0.3, -2.2, 0.3, 2, '#7a4a2a', 8);
    }
  },
  cactus: {
    n: 'Cactus',
    make(k, a) {
      cactus(k, a, -1.2, 0, -1, 1.15);
      cactus(k, a, 1.8, 0, 0.9, 0.85);
      cactus(k, a, -1.9, 0, 2.3, 0.5);
      k.blob(0.9, 0.6, 0.7, 2.2, 0.3, -2, '#cf6a38', { e: 0.6, f: 0.7, n: 10, m: 6 });
    }
  },
  lolly: {
    n: 'Lollipops',
    make(k, a) {
      lolly(k, a, -1.7, 0, -1.2, 1.1);
      lolly(k, a, 1.7, 0, -0.4, 0.9);
      lolly(k, a, -0.1, 0, 2, 0.7);
      for (const [x, z, c] of [
        [2.6, 2.2, 'red'],
        [-2.8, 2.4, 'yellow'],
        [1.4, 2.8, 'green'],
        [2.6, -2.8, 'orange']
      ])
        k.at(x, 0, z, () =>
          k.lathe(
            [
              [0.6, 0],
              [0.58, 0.2],
              [0.36, 0.75],
              [0, 0.86]
            ],
            c,
            12,
            1
          )
        );
    }
  },
  flowers: {
    n: 'Flower bed',
    make(k, a) {
      k.box(6.4, 0.35, 6.4, 0, 0, 0, '#9a6238', 0.1);
      for (let i = 0; i < 6; i++) {
        const c = a.c.oc ? a.main('red') : RAINBOW[i];
        for (let j = 0; j < 7; j++) {
          const x = i * 1.05 - 2.62,
            z = j * 0.9 - 2.7;
          k.at(0, 0.3, 0, () => flower(k, a, x + (a.r() - 0.5) * 0.2, z, c));
        }
      }
      fence(k, -3.6, 3.6, 3.6, 3.6, 5);
      fence(k, -3.6, -3.6, 3.6, -3.6, 5);
    }
  },
  mushroom: {
    n: 'Mushrooms',
    make(k, a) {
      for (const [x, z, s] of [
        [-1.1, -0.9, 1.25],
        [1.9, 0.5, 0.85],
        [-1.2, 2.3, 0.6],
        [2, -2.5, 0.55]
      ])
        k.at(
          x,
          0,
          z,
          () => {
            k.lathe(
              [
                [0.75, 0],
                [0.55, 0.5],
                [0.5, 1.7]
              ],
              'cream',
              14,
              1
            );
            k.at(0, 1.55, 0, () => {
              k.lathe(
                [
                  [0, 0.1],
                  [1.65, 0]
                ],
                '#f7dfb8',
                18
              );
              k.lathe(
                [
                  [1.65, 0],
                  [1.75, 0.3],
                  [1.45, 0.95],
                  [0.85, 1.4],
                  [0, 1.58]
                ],
                a.main('red'),
                18,
                1
              );
              for (let i = 0; i < 7; i++) {
                const t = i * 2.4,
                  r = i ? 0.6 + (i % 3) * 0.42 : 0,
                  y = 1.55 - r * r * 0.42;
                k.blob(0.26, 0.1, 0.26, cos(t) * r, y, sin(t) * r, 'white', { n: 9, m: 5 });
              }
            });
            k.box(0.36, 0.62, 0.1, 0, 0, 0.7, 'brown', 0.04);
            k.on('w', () => k.ball(0.17, 0, 1.05, 0.46, '#ffd15a', 8));
          },
          0,
          0,
          0,
          s
        );
      a.glow(0, 1, 1, '#ff9a8a', 5, 0.55);
    }
  },
  house: {
    n: 'House',
    make(k, a) {
      const c = a.wall(a.pick(['#ff7d5c', '#4fb8f2', '#ffd24f', '#b08cf0', '#7fd28c', '#ff9ec6'])),
        rf = a.pick(['#c43a35', '#2459b8', '#8a4b2c', '#12968f', '#6d3fb8']);
      k.at(-0.2, 0, -0.7, () => {
        walls(k, 5, 4, 3, c);
        roof(k, 5.5, 4.4, 2.7, 3.6, rf);
        k.box(0.85, 1.9, 0.85, 1.5, 4.5, -0.9, '#b5543c');
        k.box(1.05, 0.3, 1.05, 1.5, 6.4, -0.9, 'white');
        door(k, -1.25, 0, 2, 1.1, 2.1, '#8b4a2b');
        win(k, 1.15, 1.2, 2, 1.5, 1.3);
        win(k, -2.5, 1.2, 0, 1.4, 1.3, LEFT);
        win(k, 2.5, 1.2, 0, 1.4, 1.3, RIGHT);
        k.box(1.9, 0.3, 0.9, -1.25, 0, 2.5, 'grey');
        k.box(1.9, 0.4, 0.5, 1.15, 0.75, 2.2, 'brown', 0.06);
        for (const x of [0.5, 1.15, 1.8]) k.ball(0.24, x, 1.2, 2.25, a.pick(['red', 'yellow', 'pink']), 8);
        a.smoke(1.5, 6.9, -0.9);
      });
      fence(k, -3.6, 3.5, -2.5, 3.5, 1);
      fence(k, -0.4, 3.5, 3.6, 3.5, 4);
      k.blob(0.7, 0.6, 0.6, 3, 0.4, 2.3, '#3f9e36', { e: 0.7, n: 10, m: 6 });
      k.box(1.5, 0.12, 1.4, -1.45, 0, 3, 'grey', 0.05);
      a.glow(0, 1, 2.8, '#ffc45c', 6, 0.8);
    }
  },
  shop: {
    n: 'Donut shop',
    make(k, a) {
      const c = a.main('teal');
      k.at(0, 0, -0.8, () => {
        walls(k, 6, 4.2, 3, j => (j ? 'cream' : c));
        k.box(6.4, 0.45, 4.6, 0, 3.6, 0, c, 0.08);
        k.studs(6, 4, 0, 4.05, 0, c);
        win(k, 1.05, 0.9, 2.1, 2.9, 1.7);
        door(k, -1.75, 0, 2.1, 1.1, 2.2, c);
        for (let i = 0; i < 8; i++)
          k.at(-2.62 + i * 0.75, 3.35, 2.1, () => k.box(0.74, 0.12, 1.5, 0, 0, 0.7, i % 2 ? 'white' : 'red', 0.04, 1), 0, 0.5);
        k.at(0, 6.2, 0.5, () => {
          k.ring(1.3, 0.66, 0, 0, 0, '#e2a055', { n: 24, m: 12 });
          k.ring(1.3, 0.6, 0, 0, 0.2, 'pink', { n: 24, m: 12 });
          for (let i = 0; i < 16; i++) {
            const t = i * 2.4,
              r = 1.3 + sin(i * 5) * 0.3;
            k.at(cos(t) * r, sin(t) * r, 0.76, () => k.box(0.1, 0.34, 0.1, 0, -0.17, 0, RAINBOW[i % 6], 0.03), 0, 0, i * 1.7);
          }
        });
      });
      k.cyl(0.8, 0.12, 2.4, 0.95, 2.7, 'white');
      k.cyl(0.1, 1, 2.4, 0, 2.7, 'steel');
      person(k, 1.2, 0, 2.9, 'purple', a);
      person(k, -2.6, 0, 2.7, 'orange', a);
      a.glow(0.5, 1, 2.4, '#ffd08a', 6.5, 0.9);
    }
  },
  flats: {
    n: 'Tall flats',
    make(k, a) {
      const c = a.wall(a.pick(['#ffb43d', '#58b7f0', '#f77f9b', '#8fd16a']));
      k.at(-0.6, 0, -0.6, () => {
        walls(k, 4.4, 4, 7, j => (j % 2 ? c(j) : mix(c(j), 'white', 0.38)));
        k.box(4.8, 0.4, 4.4, 0, 8.4, 0, 'white', 0.08);
        k.studs(4, 4, 0, 8.8, 0, 'white');
        for (let f = 0; f < 3; f++)
          for (const s of [-1, 1]) {
            const y = 2.6 + f * 2;
            win(k, s * 1.05, y - 0.9 + (f ? 0 : 0.1), 2, 1, 1.1);
            win(k, 2.2, y - 0.9, s * 0.95, 1, 1.1, RIGHT);
            win(k, -2.2, y - 0.9, s * 0.95, 1, 1.1, LEFT);
          }
        door(k, 0, 0, 2.02, 1, 1.45, 'navy');
        k.cyl(0.8, 1.3, -1, 9.4, -0.8, '#b0703c', { n: 12 });
        k.at(-1, 10.7, -0.8, () =>
          k.lathe(
            [
              [0.95, 0],
              [0, 0.7]
            ],
            'red',
            12
          )
        );
        for (const x of [-1.5, -0.5]) for (const z of [-1.3, -0.3]) k.box(0.14, 0.7, 0.14, x, 8.75, z, 'dark', 0.02);
        k.rod([1.4, 8.8, 0.8], [1.4, 11.2, 0.8], 0.07, 'steel');
        k.on('b', () => k.ball(0.16, 1.4, 11.3, 0.8, 'red', 8));
      });
      k.blob(0.8, 0.7, 0.7, 2.9, 0.4, 2.4, '#3f9e36', { e: 0.7, n: 10, m: 6 });
      k.box(0.5, 1.5, 0.5, 2.9, 0, -0.2, 'red', 0.1);
      a.glow(0, 1, 2.6, '#ffc45c', 6, 0.7);
    }
  },
  station: {
    n: 'Station',
    snd: 'bell',
    watch: 1,
    make(k, a) {
      const c = a.main('orange');
      k.box(7.9, 0.85, 5, 0, 0, 3.7, '#dfe3e9', 0.1);
      k.box(7.9, 0.1, 0.4, 0, 0.85, 5.85, 'yellow', 0.03);
      for (let x = -3.5; x < 4; x++) k.stud(x, 0.85, 5.3, '#dfe3e9');
      k.at(0, 0, -1.2, () => {
        walls(k, 7, 3.6, 3, j => (j ? 'cream' : c));
        roof(k, 7.5, 4.4, 2.3, 3.6, '#2459b8');
        door(k, 0, 0.85, 1.85, 1.3, 2, '#8b4a2b');
        win(k, -2.2, 1.3, 1.82, 1.5, 1.3);
        win(k, 2.2, 1.3, 1.82, 1.5, 1.3);
        win(k, 3.5, 1.3, 0, 1.4, 1.3, RIGHT);
        win(k, -3.5, 1.3, 0, 1.4, 1.3, LEFT);
        k.at(0, 0, 0.9, () => {
          walls(k, 2, 2, 2, c, 4.6);
          k.at(0, 7, 0, () =>
            k.lathe(
              [
                [1.75, 0],
                [1.6, 0.2],
                [0, 1.9]
              ],
              '#2459b8',
              4
            )
          );
          k.at(0, 5.85, 1.02, () => {
            k.tube(0.78, 0.16, 0, 0, 0, 'white', { n: 20, b: 0.05 });
            k.ring(0.78, 0.1, 0, 0, 0.12, 'navy', { n: 20, m: 6 });
            k.box(0.1, 0.55, 0.06, 0, 0, 0.2, 'navy', 0.02);
            k.at(0, 0, 0, () => k.box(0.1, 0.4, 0.06, 0, 0, 0.2, 'red', 0.02), 0, 0, -1.9);
          });
        });
      });
      for (const x of [-3.2, 3.2]) {
        k.cyl(0.14, 3.1, x, 0.85, 4.4, 'navy', { n: 8 });
        k.on('b', () => k.ball(0.2, x, 3.55, 4.7, '#ffe08a', 8));
      }
      k.at(
        0,
        3.95,
        3.5,
        () => {
          for (let i = 0; i < 8; i++) k.box(0.96, 0.14, 3, -3.36 + i * 0.96, 0, 0, i % 2 ? 'white' : c, 0.04, 1);
        },
        0,
        0.1
      );
      k.box(1.8, 0.16, 0.6, -2.2, 1.45, 3, 'brown', 0.04);
      k.box(1.8, 0.6, 0.12, -2.2, 1.6, 2.7, 'brown', 0.04);
      for (const x of [-2.9, -1.5]) k.box(0.14, 0.62, 0.5, x, 0.85, 3, 'navy', 0.03);
      [
        [1.2, 4.7, 'purple', 1],
        [2.1, 4.5, 'red', 0.75],
        [-0.9, 4.6, 'teal', 1],
        [2.9, 4.9, 'yellow', 0.95],
        [-3.4, 4.9, 'hot', 1]
      ].forEach(([x, z, c, s], i) =>
        a.move(
          x,
          0.85,
          z,
          g => person(g, 0, 0, 0, c, a, s),
          (g, t, dt) => {
            // people wait, walk into a train that has stopped, and come back out of the station later
            const q = g.userData,
              go = (A, B, y) => {
                q.u = min(1, q.u + dt * 0.8);
                g.position.set(lerp(A[0], B[0], q.u), y + abs(sin(t * 9 + i)) * 0.12, lerp(A[1], B[1], q.u));
                g.rotation.y = atan2(B[0] - A[0], B[1] - A[1]);
              };
            q.m = q.m || 0;
            if (!q.m) {
              g.position.set(x, 0.85 + (a.busy ? abs(sin(t * 6 + i)) * 0.35 : 0), z);
              g.rotation.y = sin(t * 0.7 + i * 2) * 0.5;
              if (a.open && (i + (a.trip || 0)) % 5 < 3 && !a.shut) {
                q.m = 1;
                q.u = 0;
              }
            } else if (q.m == 1) {
              go([x, z], [x * 0.7, 6.6], 0.85);
              if (q.u >= 1) {
                q.m = 2;
                q.t = 4 + i * 1.7;
                g.visible = false;
              }
            } else if (q.m == 2) {
              q.t -= dt;
              if (q.t < 0 && !a.open) {
                q.m = 3;
                q.u = 0;
                g.visible = true;
              }
            } else {
              go([0, 0.9], [x, z], 0.85);
              if (q.u >= 1) q.m = 0;
            }
            if (!i) {
              if (a.open && !a.was) a.trip = (a.trip || 0) + 1;
              a.was = a.open;
            }
          }
        )
      );
      k.box(0.5, 0.6, 0.8, 0.4, 0.85, 4.6, 'brown', 0.08);
      a.glow(0, 3, 4, '#ffd27a', 8.5, 1);
    }
  },
  barn: {
    n: 'Barn',
    snd: 'moo',
    make(k, a) {
      const c = a.wall('red');
      k.at(-0.9, 0, -0.8, () => {
        walls(k, 4.6, 4.6, 3, c);
        k.at(0, 3.6, 0, () => {
          for (let r = 0; r < 4; r++) {
            const w = [5, 4.2, 3, 1.5][r];
            k.box(w, 0.75, 5, 0, r * 0.72, 0, r < 3 ? '#8d95a3' : 'grey', 0.12);
          }
        });
        k.box(2.2, 2.5, 0.14, 0, 0, 2.32, 'white', 0.04);
        k.box(1.9, 2.3, 0.14, 0, 0, 2.38, '#a3221f', 0.03);
        for (const s of [-1, 1]) k.at(0, 1.15, 2.48, () => k.box(0.18, 2.7, 0.08, 0, -1.35, 0, 'white', 0.02), 0, 0, s * 0.69);
        win(k, 0, 3.75, 2.5, 0.9, 0.8);
      });
      k.cyl(1.05, 5.2, 2.6, 0, -1.6, '#cfd6e0', { n: 14 });
      for (const y of [1.2, 2.6, 4])
        k.at(2.6, y, -1.6, () =>
          k.lathe(
            [
              [1.1, 0],
              [1.1, 0.16]
            ],
            'steel',
            14
          )
        );
      k.at(2.6, 5.2, -1.6, () =>
        k.lathe(
          [
            [1.1, 0],
            [0.9, 0.6],
            [0.5, 0.95],
            [0, 1.05]
          ],
          'red',
          14,
          1
        )
      );
      for (const [x, z, y] of [
        [2.2, 2.3, 0],
        [3.1, 1.6, 0],
        [2.7, 2, 1]
      ])
        k.at(x, y + 0.5, z, () => k.tube(0.5, 0.9, 0, 0, -0.45, 'gold', { n: 12, end: '#e09a1c' }), 0.8);
      a.move(
        -1.6,
        0,
        2.7,
        k2 => cow(k2),
        (g, t) => {
          g.position.y = max(0, sin(t * 2 + a.i)) * 0.12;
        },
        1.2
      );
    }
  },
  mill: {
    n: 'Windmill',
    make(k, a) {
      const c = a.main('orange');
      k.at(0, 0, -0.6, () => {
        k.lathe(
          [
            [2.2, 0],
            [2.2, 0.6],
            [2, 0.7]
          ],
          'grey',
          8
        );
        k.lathe(
          [
            [2, 0.7],
            [1.35, 6.4],
            [0, 6.4]
          ],
          'cream',
          8
        );
        k.at(0, 6.3, 0, () =>
          k.lathe(
            [
              [1.65, 0],
              [1.6, 0.35],
              [1.2, 1.2],
              [0, 1.9]
            ],
            c,
            12,
            1
          )
        );
        door(k, 0, 0.6, 1.72, 1, 1.8, c);
        win(k, 0, 3.4, 1.5, 0.8, 0.9);
        k.tube(0.3, 1, 0, 6.5, 1.1, 'brown', { n: 10 });
        a.move(
          0,
          6.5,
          2.2,
          g => {
            g.ball(0.42, 0, 0, 0.1, c, 10);
            for (let i = 0; i < 4; i++)
              g.at(
                0,
                0,
                0,
                () => {
                  g.box(0.16, 4.1, 0.14, 0, 0, 0, 'brown', 0.03, 1);
                  g.box(1.05, 3, 0.08, 0.45, 0.95, 0, 'white', 0.03, 1);
                  for (let j = 0; j < 4; j++) g.box(1.05, 0.1, 0.14, 0.45, 1.1 + j * 0.85, 0.02, c, 0.02, 1);
                },
                0,
                0,
                (i * PI) / 2 + 0.3
              );
          },
          (g, t, dt, w) => {
            g.rotation.z -= dt * (0.9 + w * 9);
          }
        );
      });
      for (const [x, z] of [
        [-2.8, 2.4],
        [2.8, 2.6],
        [3, -2.8]
      ])
        k.at(x, 0.5, z, () => k.tube(0.5, 0.9, 0, 0, -0.45, 'gold', { n: 12, end: '#e09a1c' }), x);
      k.blob(0.7, 0.6, 0.6, -2.9, 0.4, -2.6, '#3f9e36', { e: 0.7, n: 10, m: 6 });
      a.glow(0, 1, 2, '#ffc45c', 5, 0.6);
    }
  },
  ferris: {
    n: 'Big wheel',
    snd: 'magic',
    make(k, a) {
      const c = a.main('hot'),
        Y = 5.5,
        Q = 3.75;
      k.box(6.4, 0.5, 3.6, 0, 0, 0, 'purple', 0.1);
      k.studs(6, 1, 0, 0.5, 1.3, 'purple');
      for (const z of [-1.15, 1.15]) {
        for (const s of [-1, 1]) k.rod([s * 2.5, 0.4, z * 1.2], [0, Y, z], 0.19, 'white', 8);
        k.ball(0.42, 0, Y, z * 1.08, 'yellow', 10);
      }
      k.rod([0, Y, -1.2], [0, Y, 1.2], 0.2, 'steel', 8);
      k.box(1.3, 1.7, 1.2, -2.2, 0.5, 1.6, 'yellow', 0.08);
      k.at(-2.2, 2.2, 1.6, () =>
        k.lathe(
          [
            [1, 0],
            [0, 0.8]
          ],
          ['red', 'white'],
          8
        )
      );
      person(k, 0.4, 0.5, 1.6, 'blue', a);
      person(k, 1.3, 0.5, 1.5, 'orange', a, 0.8);
      const wheel = a.move(
        0,
        Y,
        0,
        g => {
          for (const z of [-0.62, 0.62]) {
            g.ring(Q, 0.13, 0, 0, z, c, { n: 32, m: 6 });
            g.ring(Q * 0.55, 0.08, 0, 0, z, 'white', { n: 24, m: 5 });
            for (let i = 0; i < 8; i++) {
              const t = (i * PI) / 4;
              g.rod([0, 0, z], [cos(t) * Q, sin(t) * Q, z], 0.07, 'white', 5);
            }
          }
          g.on('t', () => {
            for (let i = 0; i < 32; i++) {
              const t = (i / 32) * 2 * PI;
              g.ph = i * 0.8;
              for (const z of [-0.78, 0.78]) g.ball(0.14, cos(t) * Q, sin(t) * Q, z, RAINBOW[i % 6], 6);
            }
          });
        },
        (g, t, dt, w) => {
          g.rotation.z += dt * (0.28 + w * 3);
        }
      );
      for (let i = 0; i < 8; i++)
        a.move(
          0,
          0,
          0,
          g => {
            g.box(1.15, 0.75, 1, 0, -1.05, 0, RAINBOW[i % 6], 0.16, 1);
            g.box(1.3, 0.16, 1.15, 0, 0.02, 0, 'white', 0.06, 1);
            for (const s of [-0.45, 0.45]) g.rod([s, -0.4, 0], [s, 0.1, 0], 0.05, 'steel', 5);
          },
          g => {
            const t = wheel.rotation.z + (i * PI) / 4;
            g.position.set(cos(t) * Q, Y + sin(t) * Q, 0);
          }
        );
      a.glow(0, 2, 1.5, '#ff7ad0', 8, 1);
    }
  },
  castle: {
    n: 'Castle',
    snd: 'magic',
    make(k, a) {
      const c = a.main('blue'),
        s0 = '#dde3ee',
        s1 = '#c7cfde';
      for (const x of [-2.6, 2.6])
        for (const z of [-2.6, 2.2])
          k.at(x, 0, z, () => {
            k.lathe(
              [
                [1.05, 0],
                [0.92, 4.4],
                [1.2, 4.7],
                [1.2, 5.3],
                [0, 5.3]
              ],
              s0,
              12
            );
            for (let i = 0; i < 6; i++) {
              const t = (i * PI) / 3;
              k.box(0.36, 0.4, 0.36, cos(t) * 0.98, 5.25, sin(t) * 0.98, s0, 0.06);
            }
            k.at(0, 5.3, 0, () =>
              k.lathe(
                [
                  [0.85, 0],
                  [0, 2.3]
                ],
                c,
                12
              )
            );
            k.on('w', () => k.box(0.34, 0.8, 0.1, 0, 2.6, 0.95, '#ffd15a', 0.03));
          });
      for (const z of [-2.6, 2.2]) {
        k.box(4.2, 3, 0.8, 0, 0, z, s1);
        for (let i = 0; i < 5; i++) k.box(0.5, 0.5, 0.8, -1.7 + i * 0.85, 3, z, s1, 0.06);
      }
      for (const x of [-2.6, 2.6]) {
        k.box(0.8, 3, 4, x, 0, -0.2, s1);
        for (let i = 0; i < 4; i++) k.box(0.8, 0.5, 0.5, x, 3, -1.6 + i * 0.9, s1, 0.06);
      }
      k.at(0, 0, 2.66, () => {
        arch(k, 1.5, 2.2, 0.3, 0.2, 'white', 7);
        k.ext(
          [
            [-0.75, 0],
            [0.75, 0],
            [0.75, 1.45],
            [0.5, 1.95],
            [0, 2.2],
            [-0.5, 1.95],
            [-0.75, 1.45]
          ],
          0.12,
          0,
          0,
          0,
          '#7a4a2a'
        );
      });
      k.at(0, 0, -0.6, () => {
        walls(k, 2.4, 2.4, 5, s0);
        k.box(2.8, 0.4, 2.8, 0, 6, 0, s0);
        k.at(
          0,
          6.4,
          0,
          () =>
            k.lathe(
              [
                [1.8, 0],
                [0, 2.9]
              ],
              c,
              4
            ),
          PI / 4
        );
        win(k, 0, 4.1, 1.2, 0.8, 1.1);
        k.rod([0, 9.1, 0], [0, 10.9, 0], 0.08, 'gold');
        a.flag(0, 10, 0, 'red');
      });
      a.glow(0, 1, 3, '#ffc45c', 7, 0.8);
    }
  },
  animals: {
    n: 'Farm animals',
    snd: 'moo',
    make(k, a) {
      fence(k, -3.6, 3.6, 3.6, 3.6, 6);
      fence(k, -3.6, -3.6, 3.6, -3.6, 6);
      fence(k, -3.6, -3.6, -3.6, 3.6, 6);
      fence(k, 3.6, -3.6, 3.6, 3.6, 6);
      k.box(2.2, 0.5, 0.8, 2, 0, -2.6, 'brown', 0.06);
      k.box(1.9, 0.1, 0.55, 2, 0.48, -2.6, 'sky', 0.03);
      const hop = (f, h) => (g, t, dt, w) => {
        g.position.y = max(0, sin(t * f + g.id)) ** 2 * (h + w * 1.6);
      };
      a.move(-1.5, 0, -1.2, g => cow(g), hop(1.6, 0.1), 1.25, 0.5);
      a.move(1.3, 0, 0.9, g => cow(g, '#c98a4d', null, '#f3d2ab'), hop(1.3, 0.1), 1.15, -1);
      a.move(-1.9, 0, 1.7, g => sheep(g), hop(2.2, 0.3), 1.15, 2);
      a.move(0.2, 0, 2.3, g => duck(g), hop(3, 0.2), 1.2, 1);
    }
  },
  dino: {
    n: 'Dinosaur',
    snd: 'roar',
    make(k, a) {
      const c = a.main('#5cc26a'),
        c2 = mix(c, 'black', 0.22),
        be = mix(c, 'white', 0.55);
      k.at(0, 0, -0.4, () => {
        for (const x of [-0.75, 0.75])
          for (const z of [-1, 1.1]) {
            k.cyl(0.48, 1.3, x, 0, z, c, { n: 10, t: 0.42 });
            for (const s of [-0.2, 0.2]) k.ball(0.13, x + s, 0.12, z + 0.44, 'white', 6);
          }
        k.blob(1.35, 1.2, 2, 0, 2.1, 0, c, { cut: [-0.42, be] });
        for (let i = 0; i < 6; i++) {
          const t = i / 5;
          k.ball(0.78 * (1 - t) + 0.12, -t * t * 1.4, 1.9 - t * 0.9 + t * t * 0.5, -1.8 - t * 1.6, c, 12);
        }
        for (const [x, y, z] of [
          [0.7, 2.95, 0.3],
          [-0.6, 3, -0.5],
          [0.2, 3.2, -1],
          [-0.5, 2.95, 0.9]
        ])
          k.blob(0.36, 0.16, 0.36, x, y, z, c2, { n: 9, m: 5 });
        a.move(
          0,
          2.6,
          1.3,
          g => {
            for (let i = 0; i < 7; i++) {
              const t = i / 6;
              g.ball(0.72 - t * 0.24, 0, t * 3, t * 1 - t * t * 0.3, c, 12);
            }
            g.at(0, 3.3, 1, () => {
              g.blob(0.66, 0.56, 0.85, 0, 0, 0.2, c, { e: 0.8, f: 0.8, cut: [-0.35, be] });
              eyes(g, 0, 0.42, 0.42, 0.27, 0.38);
              for (const s of [-1, 1]) {
                g.ball(0.06, s * 0.16, 0.08, 1.05, c2, 6);
                g.ball(0.14, s * 0.56, -0.1, 0.62, 'pink', 8);
              }
              g.ring(0.3, 0.045, 0, -0.1, 0.95, '#2b2e39', { a0: PI * 1.15, a1: PI * 1.85, n: 8, m: 5 });
            });
          },
          (g, t, dt, w) => {
            g.rotation.z = sin(t * 0.9) * 0.1;
            g.rotation.x = sin(t * 0.7) * 0.07 - w * 0.4;
            g.rotation.y = sin(t * 0.5) * 0.35;
          }
        );
      });
      for (const [x, z] of [
        [-2.8, 2.6],
        [2.9, 1.9],
        [2.8, -2.6]
      ])
        k.blob(0.7, 0.6, 0.7, x, 0.35, z, '#3f9e36', { e: 0.7, n: 10, m: 6 });
    }
  },
  balloon: {
    n: 'Hot-air balloon',
    make(k, a) {
      const c = a.main('red'),
        cs = a.c.oc && a.c.oc != 'rainbow' ? [c, c, 'white', 'white'] : ['red', 'red', 'yellow', 'yellow', 'sky', 'sky', 'white', 'white'];
      k.cyl(1.5, 0.3, 0, 0, 0, 'tan', { n: 14 });
      k.cyl(0.2, 0.5, 0, 0.3, 0, 'dark', { n: 8 });
      a.move(
        0,
        0,
        0,
        g => {
          g.rod([0, -8, 0], [0, 0, 0], 0.05, 'cream', 4);
          g.box(1.5, 1, 1.5, 0, 0, 0, '#b0703c', 0.14, 1);
          g.box(1.7, 0.22, 1.7, 0, 0.92, 0, 'brown', 0.08);
          for (const x of [-0.7, 0.7]) for (const z of [-0.7, 0.7]) g.rod([x, 1, z], [x * 0.9, 2.7, z * 0.9], 0.05, 'cream', 4);
          g.at(0, 2.6, 0, () =>
            g.lathe(
              [
                [0.75, 0],
                [1.5, 0.9],
                [2.3, 2.2],
                [2.55, 3.4],
                [2.2, 4.7],
                [1.2, 5.6],
                [0, 5.9]
              ],
              cs,
              16,
              1
            )
          );
          person(g, 0, 0.3, 0, 'purple', a);
          g.on('b', () => g.ball(0.22, 0, 2.2, 0, 'orange', 8));
        },
        (g, t, dt, w) => {
          g.position.y = 7.4 + sin(t * 0.8 + a.i) * 0.5 + w * 3;
          g.rotation.y += dt * 0.25;
        }
      );
      a.glow(0, 0, 0, '#ff9a4d', 5, 0.5);
    }
  },
  rocket: {
    n: 'Space rocket',
    snd: 'launch',
    make(k, a) {
      const c = a.main('red');
      k.cyl(2.9, 0.45, 0, 0, 0, '#aeb6c2', { n: 20 });
      for (let i = 0; i < 8; i++) {
        const t = (i * PI) / 4;
        k.at(cos(t) * 2.4, 0.45, sin(t) * 2.4, () => k.box(0.8, 0.08, 0.36, 0, 0, 0, i % 2 ? 'black' : 'yellow', 0.02), -t + PI / 2);
      }
      for (let y = 0; y < 5; y++) {
        for (const x of [-2.9, -2.2]) k.box(0.16, 1.3, 0.16, x, 0.4 + y * 1.3, -1, 'orange', 0.02);
        k.rod([-2.9, 0.5 + y * 1.3, -1], [-2.2, 1.7 + y * 1.3, -1], 0.06, 'orange', 5);
        k.rod([-2.9, 1.7 + y * 1.3, -1], [-2.2, 1.7 + y * 1.3, -1], 0.06, 'orange', 5);
      }
      k.box(1.4, 0.2, 0.5, -1.7, 5, -0.8, 'orange', 0.04);
      a.move(
        0,
        0.5,
        0,
        g => {
          g.at(0, 0.5, 0, () => {
            g.lathe(
              [
                [0.55, 0],
                [1, 0.5],
                [1.2, 1.7],
                [1.1, 3.2]
              ],
              'white',
              18,
              1
            );
            g.lathe(
              [
                [1.1, 3.2],
                [0.75, 4.5],
                [0, 5.6]
              ],
              c,
              18,
              1
            );
            g.lathe(
              [
                [1.24, 1.1],
                [1.27, 1.25],
                [1.24, 1.4]
              ],
              c,
              18
            );
          });
          for (let i = 0; i < 4; i++)
            g.at(
              0,
              0.3,
              0,
              () =>
                g.ext(
                  [
                    [0.8, 0],
                    [2, -0.3],
                    [2, 0.7],
                    [1.05, 2]
                  ],
                  0.2,
                  0,
                  0,
                  0,
                  c
                ),
              (i * PI) / 2 + PI / 4
            );
          g.ring(0.42, 0.13, 0, 3, 1.13, 'gold', { n: 16, m: 6 });
          g.on('w', () => g.ball(0.4, 0, 3, 0.86, '#ffe08a', 12));
          g.at(0, 0.1, 0, () =>
            g.lathe(
              [
                [0.7, 0],
                [0.5, 0.45]
              ],
              'steel',
              14
            )
          );
        },
        (g, t, dt, w, s) => {
          // tap: lift off, fly out of sight, come back down
          if (s.go) {
            s.t = (s.t || 0) + dt;
            const u = s.t;
            g.position.y = u < 3 ? 0.5 + u * u * 5 : u < 4 ? 80 : 0.5 + max(0, 7 - u) ** 2 * 5;
            if (u < 3 || u > 4) a.fire(g, u < 3 ? 3 : 1);
            if (u > 7) {
              s.go = 0;
              s.t = 0;
              g.position.y = 0.5;
            }
          }
        }
      );
    }
  },
  snowman: {
    n: 'Snowman',
    make(k, a) {
      const c = a.main('red');
      k.blob(2.6, 0.35, 2.4, 0, 0.05, 0, 'white', { n: 18, m: 6 });
      k.ball(1.45, 0, 1.4, 0, 'white', 18);
      k.ball(1.08, 0, 3.3, 0, 'white', 16);
      k.ball(0.82, 0, 4.85, 0, 'white', 16);
      k.at(0, 4.15, 0, () => k.ring(0.78, 0.22, 0, 0, 0, c, { n: 18, m: 8 }), 0, PI / 2);
      k.box(0.36, 1.1, 0.16, 0.5, 3.1, 0.92, c, 0.06);
      for (const s of [-1, 1]) {
        k.ball(0.12, s * 0.28, 5.05, 0.74, '#20222c', 8);
        k.rod([s * 0.9, 3.5, 0], [s * 2.3, 4.4, 0.2], 0.09, 'brown', 6);
        k.rod([s * 1.9, 4.15, 0.15], [s * 2.1, 4.75, 0.1], 0.06, 'brown', 5);
      }
      k.at(
        0,
        4.82,
        0.75,
        () =>
          k.lathe(
            [
              [0.17, 0],
              [0, 0.8]
            ],
            'orange',
            8
          ),
        0,
        PI / 2
      );
      for (const y of [2.9, 3.4, 3.8]) k.ball(0.11, 0, y, 1.02 - (y - 3.3) ** 2 * 0.4, '#20222c', 7);
      k.ring(0.36, 0.05, 0, 4.72, 0.74, '#20222c', { a0: PI * 1.2, a1: PI * 1.8, n: 8, m: 5 });
      k.cyl(1.05, 0.16, 0, 5.4, 0, '#20222c', { n: 16 });
      k.cyl(0.68, 0.95, 0, 5.5, 0, '#20222c', { n: 16 });
      k.cyl(0.71, 0.24, 0, 5.6, 0, c, { n: 16 });
      person(k, 2.5, 0, 2, 'blue', a, 0.9);
      person(k, -2.4, 0, 2.3, 'green', a, 0.8);
    }
  },
  camp: {
    n: 'Campsite',
    snd: 'pop',
    make(k, a) {
      const c = a.main('orange');
      k.at(
        -1.4,
        0,
        -1.3,
        () => {
          k.ext(
            [
              [-1.7, 0],
              [1.7, 0],
              [0, 2.9]
            ],
            3.4,
            0,
            0,
            0,
            c,
            mix(c, 'white', 0.25)
          );
          k.ext(
            [
              [-0.8, 0],
              [0.8, 0],
              [0, 2]
            ],
            0.06,
            0,
            0,
            1.73,
            '#4b3328'
          );
          k.rod([0, 2.7, 1.75], [0, 3.3, 1.75], 0.06, 'white');
        },
        0.5
      );
      k.at(1.6, 0, 1.4, () => {
        for (let i = 0; i < 7; i++) {
          const t = (i / 7) * 2 * PI;
          k.blob(0.26, 0.2, 0.22, cos(t) * 0.85, 0.12, sin(t) * 0.85, 'grey', { n: 7, m: 5 });
        }
        for (const t of [0, 1.05, 2.1]) k.at(0, 0.24, 0, () => k.tube(0.15, 1.4, 0, 0, -0.7, 'brown', { n: 7 }), t);
        a.move(
          0,
          0.25,
          0,
          g =>
            g.on('b', () => {
              g.lathe(
                [
                  [0.42, 0],
                  [0.5, 0.3],
                  [0.28, 1],
                  [0, 1.6]
                ],
                'orange',
                8,
                1
              );
              g.at(0.1, 0.1, 0.16, () =>
                g.lathe(
                  [
                    [0.28, 0],
                    [0.32, 0.25],
                    [0, 1]
                  ],
                  'yellow',
                  8,
                  1
                )
              );
            }),
          (g, t) => {
            g.scale.set(1 + sin(t * 9) * 0.08, 1 + sin(t * 13) * 0.16 + sin(t * 7) * 0.1, 1);
            g.rotation.y = t;
          }
        );
        a.glow(0, 0.5, 0, '#ff8a2e', 8, 1.2);
      });
      for (const [x, z, r] of [
        [3.1, 2.5, 0.5],
        [0.2, 2.9, -0.6]
      ])
        k.at(x, 0.36, z, () => k.tube(0.36, 1.7, 0, 0, -0.85, '#a46c3a', { n: 10, end: 'tan' }), r);
      person(k, 0.2, 0.55, 2.7, 'purple', a, 0.85);
      person(k, 3, 0.55, 2.4, 'red', a, 0.85);
      pine(k, a, 2.7, 0, -2.4, 0.7);
    }
  },
  boat: {
    n: 'Sail boat',
    water: 1,
    snd: 'bell',
    make(k, a) {
      const c = a.main('red');
      a.move(
        0,
        -0.75,
        0,
        g => {
          g.at(
            0,
            0.35,
            0,
            () => {
              const P = [
                [-1.1, -2.2],
                [1.1, -2.2],
                [1.25, 0.4],
                [0.8, 1.8],
                [0, 2.7],
                [-0.8, 1.8],
                [-1.25, 0.4]
              ];
              g.ext(P, 0.9, 0, 0, 0, c);
              g.ext(
                P.map(p => [p[0] * 1.1, p[1] * 1.06]),
                0.2,
                0,
                0,
                0.5,
                'white'
              );
            },
            0,
            -PI / 2
          );
          g.at(
            0,
            0,
            0,
            () => {
              g.rod([0, 0.8, 0], [0, 6.2, 0], 0.11, 'brown', 7);
              g.ext(
                [
                  [0.2, 1.6],
                  [2.1, 1.7],
                  [0.2, 5.8]
                ],
                0.1,
                0,
                0,
                0,
                'white'
              );
              g.ext(
                [
                  [0.2, 3.2],
                  [1.45, 3.1],
                  [0.95, 4.2],
                  [0.2, 4.3]
                ],
                0.14,
                0,
                0,
                0,
                c
              );
              g.ext(
                [
                  [-0.2, 1.6],
                  [-1.5, 1.7],
                  [-0.2, 4.9]
                ],
                0.1,
                0,
                0,
                0,
                'yellow'
              );
            },
            PI / 2 + 0.25
          );
          person(g, 0, 0.85, -1.3, 'blue', a, 0.9);
        },
        (g, t, dt, w) => {
          g.position.y = -0.75 + sin(t * 1.4) * 0.12;
          g.rotation.z = sin(t * 1.1) * 0.06;
          g.rotation.x = sin(t * 0.9) * 0.05;
          g.rotation.y = 0.6 + sin(t * 0.22) * 0.5 + w * 6;
        }
      );
    }
  },
  duckpond: {
    n: 'Ducks',
    water: 1,
    snd: 'quack',
    make(k, a) {
      const c = a.main('yellow');
      [
        [0, 0, 1.7, 'white'],
        [-1, -0.9, 1, c],
        [0.2, -1.5, 1, c],
        [1.3, -1, 1, c]
      ].forEach(([x, z, s, q], i) =>
        a.move(
          x,
          -0.7,
          z,
          g => duck(g, q, s),
          (g, t, dt, w) => {
            const u = t * 0.35;
            g.position.set(cos(u - i * 0.45) * 2.2, -0.72 + sin(t * 2 + i) * 0.06 + w * max(0, sin(t * 9 + i)), sin(u - i * 0.45) * 2.2);
            g.rotation.y = -u + i * 0.45;
          }
        )
      );
      for (const [x, z] of [
        [3, 2.8],
        [-3, -2.7],
        [2.7, -3]
      ]) {
        k.cyl(0.75, 0.1, x, -0.62, z, 'green', { n: 12 });
        k.ball(0.24, x + 0.1, -0.45, z, 'pink', 8);
      }
    }
  },
  pond: {
    n: 'Pond',
    snd: 'quack',
    make(k, a) {
      const w = a.c.oc && a.c.oc != 'rainbow' ? a.c.oc : a.th.water[0];
      k.at(0, 0.02, 0, () => {
        k.lathe(
          [
            [3.75, 0],
            [3.7, 0.3],
            [3.2, 0.34],
            [3.1, 0.1]
          ],
          a.th.soil,
          26
        );
        k.lathe(
          [
            [3.15, 0.16],
            [0, 0.16]
          ],
          w,
          26
        );
      });
      for (let i = 0; i < 15; i++) {
        const t = (i / 15) * 2 * PI;
        k.blob(0.42 + a.r() * 0.16, 0.3, 0.36, cos(t) * 3.45, 0.34, sin(t) * 3.45, a.pick(a.th.rock), { e: 0.6, f: 0.7, n: 8, m: 5 });
      }
      for (const [x, z, r] of [
        [-1.7, 1.4, 0.62],
        [-0.9, 2.1, 0.46],
        [1.9, -1.3, 0.55]
      ]) {
        k.cyl(r, 0.06, x, 0.2, z, 'green', { n: 12, b: 0.02 });
        k.ball(0.2, x, 0.36, z, 'pink', 8);
      }
      for (let i = 0; i < 6; i++) {
        const x = 2.2 + a.r() * 0.9,
          z = 1.4 + a.r() * 1.2;
        k.rod([x, 0.1, z], [x + 0.1, 1.6 + a.r() * 0.8, z], 0.05, 'green', 4);
        k.blob(0.11, 0.3, 0.11, x + 0.1, 1.7 + a.r() * 0.7, z, 'brown', { n: 6, m: 5 });
      }
      k.blob(0.36, 0.24, 0.4, -2.9, 0.75, -1.9, 'lime', { n: 10, m: 6 });
      for (const s of [-1, 1]) {
        k.ball(0.13, -2.9 + s * 0.17, 1.02, -1.72, 'lime', 7);
        k.ball(0.06, -2.9 + s * 0.17, 1.06, -1.6, '#20222c', 5);
      }
      for (let i = 0; i < 3; i++)
        a.move(
          0,
          0.16,
          0,
          g => duck(g, i ? 'yellow' : 'white', i ? 0.8 : 1.25),
          (g, t) => {
            const u = t * 0.4 - i * 0.62;
            g.position.set(cos(u) * 1.7, 0.06 + sin(t * 2 + i) * 0.03, sin(u) * 1.7);
            g.rotation.y = -u;
          }
        );
      a.move(
        0,
        0,
        0,
        g => {
          g.blob(0.18, 0.26, 0.46, 0, 0, 0, 'orange', { n: 10, m: 6 });
          g.at(
            0,
            0,
            -0.42,
            () =>
              g.ext(
                [
                  [0, 0],
                  [-0.3, 0.28],
                  [-0.3, -0.28]
                ],
                0.08,
                0,
                0,
                0,
                'orange'
              ),
            -PI / 2
          );
        },
        (g, t, dt, w) => {
          const u = ((t * 0.32 + a.i * 0.3) % 1.6) / 0.5,
            h = u < 1 ? u : w > 0.02 ? 1 - w : -1;
          g.visible = h >= 0;
          if (h >= 0) {
            g.position.set(0.4, 0.1 + sin(h * PI) * 2, lerp(-1.1, 1.1, h));
            g.rotation.x = lerp(-1.1, 1.1, h);
          }
        }
      );
    }
  },
  road: {
    n: 'Road',
    snd: 'beep',
    make(k, a) {
      const m = a.sides || roadSides(a.i) || 10,
        g = '#5d6474',
        p = '#cdd3dc',
        arm = (w, h, c, y = 0) => {
          k.box(w, h, w, 0, y, 0, c, 0.03);
          for (const d of sides(m))
            k.box(d % 2 ? 4.02 - w / 2 : w, h, d % 2 ? w : 4.02 - w / 2, DX[d] * (2 + w / 4), y, DZ[d] * (2 + w / 4), c, 0.02);
        };
      arm(6.4, 0.24, a.main(p));
      arm(4.3, 0.29, g);
      for (const d of sides(m))
        for (const t of [1.1, 2.9])
          k.at(DX[d] * t, 0.28, DZ[d] * t, () => k.box(0.2, 0.04, 0.85, 0, 0, 0, 'white', 0.01), d % 2 ? RIGHT : 0);
      if (sides(m).length > 2)
        for (const d of sides(m))
          for (let i = -3; i <= 3; i++)
            k.at(DX[d] * 3.45, 0.28, DZ[d] * 3.45, () => k.box(0.34, 0.04, 0.8, i * 0.58, 0, 0, 'white', 0.01), d % 2 ? RIGHT : 0);
    }
  },
  // people
  walkers: {
    who: 1,
    hide: (x, z) => hypot(x, z) < 3.75,
    n: 'People walking',
    snd: 'hello',
    make(k, a) {
      k.lathe(
        [
          [3.6, 0],
          [3.55, 0.14],
          [1.9, 0.14],
          [1.85, 0]
        ],
        a.th.bed,
        28
      );
      k.lathe(
        [
          [1.2, 0],
          [1.2, 0.6],
          [1, 0.65],
          [1, 0.5]
        ],
        'grey',
        18
      );
      k.lathe(
        [
          [1.02, 0.5],
          [0, 0.5]
        ],
        'sky',
        18
      );
      k.lathe(
        [
          [0.22, 0.5],
          [0.16, 1.6],
          [0.6, 1.75],
          [0.55, 1.85],
          [0, 1.8]
        ],
        'white',
        14
      );
      k.on('p', () => k.ball(0.2, 0, 2, 0, 'sky', 8));
      for (let i = 0; i < 6; i++) {
        const c = CLOTHES[(i + a.i) % 8],
          r = i % 2 ? 3.05 : 2.4,
          v = (i % 2 ? 1 : -1) * (0.24 + (i % 3) * 0.05);
        a.move(
          0,
          0.14,
          0,
          g => {
            person(g, 0, 0, 0, c, a, i == 4 ? 0.7 : 1, 0);
            if (i == 1)
              g.at(0.5, 0, 0.1, () => {
                g.blob(0.16, 0.18, 0.34, 0, 0.32, 0, 'brown', { n: 8, m: 5 });
                g.ball(0.16, 0, 0.52, 0.3, 'brown', 8);
                g.rod([0, 0.3, -0.3], [0, 0.6, -0.45], 0.04, 'brown', 4);
                for (const x of [-0.1, 0.1]) for (const z of [-0.2, 0.2]) g.rod([x, 0, z], [x, 0.3, z], 0.04, 'dark', 4);
              });
          },
          (g, t, dt, w) => {
            const u = t * v + i * 1.05;
            g.position.set(cos(u) * r, 0.14 + abs(sin(t * 6 + i)) * (0.07 + w * 0.6), sin(u) * r);
            g.rotation.set(0, v > 0 ? -u : PI - u, sin(t * 6 + i) * 0.09);
          }
        );
      }
    }
  },
  cricket: {
    who: 1,
    hide: (x, z) => abs(x) < 1.2 && abs(z) < 3.4,
    n: 'Cricket match',
    snd: 'cheer',
    make(k, a) {
      k.box(2.2, 0.1, 6.6, 0, 0, 0, '#dcb878', 0.04);
      for (const s of [-1, 1]) {
        for (const x of [-0.24, 0, 0.24]) k.cyl(0.06, 1, x, 0.1, s * 2.7, 'cream', { n: 6, b: 0.02 });
        k.box(0.62, 0.07, 0.12, 0, 1.1, s * 2.7, 'red', 0.02);
        k.box(1.9, 0.03, 0.1, 0, 0.1, s * 2.2, 'white', 0.01);
      }
      a.move(
        0.45,
        0.1,
        2.1,
        g => {
          person(g, 0, 0, 0, 'blue', a, 1, PI);
          g.rod([-0.22, 0.7, -0.15], [-0.5, 0.75, -0.3], 0.07, 'blue', 5);
        },
        () => {}
      );
      a.move(
        0.05,
        0.85,
        1.9,
        g => {
          g.box(0.24, 0.85, 0.1, 0, -0.95, 0, 'tan', 0.04, 1);
          g.rod([0, -0.15, 0], [0, 0.15, 0], 0.05, 'dark', 5);
        },
        (g, t) => {
          const u = (t * 0.42 + a.i * 0.2) % 1;
          g.rotation.x = u > 0.55 && u < 0.8 ? -sin(((u - 0.55) / 0.25) * PI) * 1.9 : 0.25;
        }
      );
      a.move(
        -0.4,
        0.1,
        -2.3,
        g => {
          person(g, 0, 0, 0, 'red', a, 1, 0);
          g.rod([0.25, 0.75, 0], [0.42, 1.5, 0.1], 0.07, 'red', 5);
        },
        (g, t) => {
          const u = (t * 0.42 + a.i * 0.2) % 1;
          g.position.z = -2.9 + min(1, u / 0.35) * 0.9;
          g.position.y = 0.1 + (u < 0.35 ? abs(sin(u * 40)) * 0.16 : 0);
        }
      );
      for (const [x, z, c] of [
        [2.9, 0.8, 'red'],
        [-2.8, -0.6, 'red'],
        [2.6, -2.6, 'red'],
        [-2.7, 2.4, 'red']
      ])
        a.move(
          x,
          0,
          z,
          g => person(g, 0, 0, 0, c, a, 0.95, atan2(-x, -z)),
          (g, t, dt, w) => {
            const u = (t * 0.42 + a.i * 0.2) % 1;
            g.position.y = u > 0.66 || w > 0.1 ? abs(sin(t * 8 + x)) * 0.5 : 0;
          }
        );
      a.move(
        0,
        1,
        0,
        g => g.ball(0.15, 0, 0, 0, '#c21f2b', 9),
        (g, t) => {
          const u = (t * 0.42 + a.i * 0.2) % 1,
            n = floor(t * 0.42 + a.i * 0.2) * 2.4;
          if (u < 0.35) g.position.set(0, 1.5, -2.2);
          else if (u < 0.62) {
            const q = (u - 0.35) / 0.27;
            g.position.set(0.1, 0.25 + abs(cos(q * PI * 1.3)) * 1.2, lerp(-2.1, 1.7, q));
          } else {
            const q = (u - 0.62) / 0.38;
            g.position.set(0.1 + cos(n) * q * 3, 0.7 + sin(q * PI) * 3.6, 1.7 - abs(sin(n)) * q * 4);
          }
        }
      );
    }
  },
  tea: {
    who: 1,
    n: 'Tea stall',
    snd: 'bell',
    make(k, a) {
      const c = a.main('orange');
      k.at(0, 0, -1.5, () => {
        k.box(4.6, 1.5, 1.8, 0, 0, 0, '#a9662f', 0.08);
        k.box(4.9, 0.22, 2.1, 0, 1.5, 0, 'cream', 0.06);
        for (const x of [-2.2, 2.2]) for (const z of [-0.8, 0.8]) k.box(0.2, 4, 0.2, x, 0, z, 'brown', 0.04);
        k.box(4.6, 2.4, 0.14, 0, 1.6, -0.85, c, 0.04);
        k.box(3.4, 0.12, 0.5, 0, 2.7, -0.6, 'cream', 0.03);
        for (let i = 0; i < 6; i++) k.cyl(0.17, 0.4, -1.4 + i * 0.56, 2.82, -0.6, RAINBOW[i], { n: 9 });
        for (let i = 0; i < 8; i++)
          k.at(-2.3 + i * 0.657, 4, 0, () => k.box(0.64, 0.12, 3.2, 0, 0, 0.3, i % 2 ? 'white' : c, 0.04, 1), 0, 0.16);
        k.at(-1.2, 1.72, 0.2, () => {
          k.lathe(
            [
              [0.42, 0],
              [0.5, 0.25],
              [0.4, 0.6],
              [0.18, 0.72],
              [0.1, 0.85],
              [0, 0.85]
            ],
            'steel',
            14,
            1
          );
          k.rod([0.4, 0.3, 0], [0.78, 0.62, 0], 0.08, 'steel', 6);
          k.ring(0.36, 0.05, 0, 0.72, 0, 'dark', { a0: 0, a1: PI, n: 10, m: 5 });
        });
        for (let i = 0; i < 4; i++) k.cyl(0.11, 0.26, 0.1 + i * 0.4, 1.72, 0.5, 'white', { n: 8, t: 0.14 });
        person(k, 0.9, 0.7, -0.35, 'white', a, 1, 0);
      });
      a.smoke(-1.2, 2.7, -1.3);
      for (const [x, z, r] of [
        [-2, 1.6, 0.2],
        [1.9, 1.7, -0.2]
      ])
        k.at(
          x,
          0,
          z,
          () => {
            k.box(2, 0.16, 0.62, 0, 0.62, 0, 'brown', 0.04);
            for (const q of [-0.8, 0.8]) k.box(0.14, 0.62, 0.5, q, 0, 0, 'dark', 0.03);
          },
          r
        );
      [
        [-2.4, 1.6, 'purple'],
        [-1.5, 1.7, 'teal'],
        [2, 1.7, 'red'],
        [0.1, 0.5, 'yellow']
      ].forEach(([x, z, q], i) =>
        a.move(
          x,
          i < 3 ? 0.62 : 0,
          z,
          g => {
            person(g, 0, 0, 0, q, a, 1, i < 3 ? 0 : PI);
            g.cyl(0.09, 0.2, 0.3, 0.72, i < 3 ? 0.3 : -0.3, 'white', { n: 7 });
          },
          (g, t, dt, w) => {
            g.rotation.z = sin(t * 1.7 + i * 2) * 0.06;
            g.position.y = (i < 3 ? 0.62 : 0) + w * abs(sin(t * 9 + i)) * 0.5;
          }
        )
      );
      a.glow(0, 3, 0, '#ffc45c', 7, 1);
    }
  },
  play: {
    who: 1,
    hide: () => true,
    n: 'Playground',
    snd: 'cheer',
    make(k, a) {
      const c = a.main('red');
      k.box(7.2, 0.12, 7.2, 0, 0, 0, '#f3d9a0', 0.05);
      k.at(-1.9, 0.1, -1.2, () => {
        for (const x of [-0.5, 0.5]) for (const z of [-0.5, 0.5]) k.box(0.2, 3.7, 0.2, x, 0, z, 'blue', 0.04);
        k.box(1.3, 0.2, 1.3, 0, 2.2, 0, 'yellow', 0.04);
        k.at(
          0,
          3.7,
          0,
          () =>
            k.lathe(
              [
                [1.1, 0],
                [0, 1]
              ],
              c,
              4
            ),
          PI / 4
        );
        for (let i = 0; i < 6; i++)
          k.rod(
            [-0.45, 0.35 + i * 0.33, -0.75 - 0.12 * (5 - i) * 0.4],
            [0.45, 0.35 + i * 0.33, -0.75 - 0.12 * (5 - i) * 0.4],
            0.06,
            'white',
            5
          );
        for (let i = 0; i < 7; i++) {
          const t = i / 7;
          k.at(
            0,
            2.2 - t * 2.05,
            0.75 + t * 2.7,
            () => {
              k.box(1.05, 0.12, 0.5, 0, 0, 0, c, 0.03);
              for (const s of [-1, 1]) k.box(0.12, 0.4, 0.5, s * 0.52, 0, 0, 'yellow', 0.03);
            },
            0,
            0.6
          );
        }
      });
      a.move(
        -1.9,
        0,
        0,
        g => person(g, 0, 0, 0, 'purple', a, 0.72, 0),
        (g, t) => {
          const u = (t * 0.32) % 1;
          if (u < 0.45) {
            const q = u / 0.45;
            g.position.set(-1.9, 0.1 + 2.3 * (1 - q), -0.4 + q * 2.8);
          } else {
            const q = (u - 0.45) / 0.55;
            g.position.set(-1.9 - sin(q * PI) * 1.3, 0.12 + (q > 0.8 ? (q - 0.8) * 11.4 : 0), lerp(2.4, -0.9, q));
          }
        }
      );
      k.at(1.9, 0.1, -1.6, () => {
        for (const x of [-1.5, 1.5]) for (const s of [-1, 1]) k.rod([x, 0, s * 0.8], [x, 3.4, 0], 0.11, 'green', 6);
        k.rod([-1.6, 3.4, 0], [1.6, 3.4, 0], 0.12, 'green', 6);
        for (const s of [-1, 1])
          a.move(
            s * 0.7,
            3.35,
            0,
            g => {
              for (const x of [-0.28, 0.28]) g.rod([x, 0, 0], [x, -2.4, 0], 0.035, 'dark', 4);
              g.box(0.72, 0.1, 0.4, 0, -2.48, 0, 'yellow', 0.03, 1);
              person(g, 0, -2.4, 0, s > 0 ? 'hot' : 'teal', a, 0.7, 0);
            },
            (g, t, dt, w) => {
              g.rotation.x = sin(t * 2.1 + s) * (0.55 + w * 0.5);
            }
          );
      });
      k.at(
        1.7,
        0.1,
        2,
        () => {
          k.at(0, 0, 0, () =>
            k.lathe(
              [
                [0.5, 0],
                [0.15, 0.75],
                [0, 0.75]
              ],
              'purple',
              8
            )
          );
          a.move(
            0,
            0.75,
            0,
            g => {
              g.box(3.6, 0.14, 0.42, 0, 0, 0, 'orange', 0.04, 1);
              person(g, -1.5, 0.1, 0, 'blue', a, 0.7, PI / 2);
              person(g, 1.5, 0.1, 0, 'red', a, 0.7, -PI / 2);
            },
            (g, t) => {
              g.rotation.z = sin(t * 1.9) * 0.26;
            }
          );
        },
        0.3
      );
    }
  },
  picnic: {
    who: 1,
    hide: (x, z) => abs(x + 0.3) < 2.4 && abs(z - 0.5) < 2.1,
    n: 'Picnic',
    snd: 'pop',
    make(k, a) {
      const c = a.main('red');
      k.at(
        -0.3,
        0,
        0.5,
        () => {
          for (let x = 0; x < 6; x++)
            for (let z = 0; z < 5; z++) k.box(0.7, 0.08, 0.7, (x - 2.5) * 0.7, 0.02, (z - 2) * 0.7, (x + z) % 2 ? 'white' : c, 0.01);
          k.box(0.9, 0.55, 0.65, -1, 0.1, -0.5, 'brown', 0.1);
          k.ring(0.36, 0.06, -1, 0.62, -0.5, 'brown', { a0: 0, a1: PI, n: 10, m: 5 });
          k.cyl(0.5, 0.1, 0.5, 0.1, 0.1, 'white', { n: 16 });
          k.at(0.5, 0.2, 0.1, () =>
            k.lathe(
              [
                [0.4, 0],
                [0.36, 0.16],
                [0, 0.2]
              ],
              '#ffcf6b',
              14
            )
          );
          for (const [x, z, q] of [
            [1.2, -0.6, 'red'],
            [-0.3, 0.7, 'orange'],
            [1, 0.8, 'green']
          ])
            k.ball(0.17, x, 0.25, z, q, 8);
          [
            [-1.7, 0.6, 'blue', 1],
            [1.8, 0.3, 'purple', -1],
            [0.3, -1.3, 'yellow', 0],
            [0.2, 1.6, 'teal', 2]
          ].forEach(([x, z, q, r], i) =>
            a.move(
              x,
              0.08,
              z,
              g => {
                person(g, 0, 0, 0, q, a, i > 1 ? 0.75 : 1, (r * PI) / 2);
              },
              (g, t, dt, w) => {
                g.rotation.z = sin(t * 1.6 + i) * 0.07;
                g.position.y = 0.08 + w * abs(sin(t * 9 + i)) * 0.6;
              }
            )
          );
        },
        0.25
      );
      k.at(
        -2.4,
        0,
        -2.2,
        () => {
          k.cyl(0.09, 4, 0, 0, 0, 'white', { n: 7 });
          k.at(0, 3.7, 0, () =>
            k.lathe(
              [
                [2, 0],
                [1.4, 0.55],
                [0, 1]
              ],
              [c, 'white'],
              12,
              1
            )
          );
        },
        0,
        0,
        0.1
      );
      tree(k, a, 2.5, 0, -2.4, 0.7);
      a.move(
        2.6,
        0,
        2.7,
        g => {
          g.blob(0.2, 0.22, 0.42, 0, 0.42, 0, 'tan', { n: 9, m: 6 });
          g.ball(0.2, 0, 0.68, 0.38, 'tan', 9);
          for (const s of [-1, 1]) {
            g.blob(0.06, 0.14, 0.08, s * 0.17, 0.7, 0.34, 'brown', { n: 6, m: 4 });
            g.rod([s * 0.1, 0, 0.2], [s * 0.1, 0.35, 0.2], 0.05, 'tan', 4);
            g.rod([s * 0.1, 0, -0.2], [s * 0.1, 0.35, -0.2], 0.05, 'tan', 4);
          }
          g.ball(0.05, 0, 0.68, 0.58, 'black', 5);
          g.rod([0, 0.5, -0.38], [0, 0.85, -0.55], 0.05, 'tan', 4);
        },
        (g, t) => {
          const u = t * 0.8;
          g.position.set(cos(u) * 2.9, abs(sin(t * 7)) * 0.14, 1.4 + sin(u) * 1.6);
          g.rotation.y = -u;
        }
      );
    }
  },
  band: {
    who: 1,
    n: 'Music band',
    snd: 'magic',
    watch: 1,
    make(k, a) {
      const c = a.main('purple');
      k.box(6.8, 0.6, 4.6, 0, 0, -0.6, c, 0.1);
      for (const x of [-3.1, 3.1]) {
        k.box(0.24, 4.6, 0.24, x, 0.6, -2.6, 'white', 0.04);
        k.box(0.9, 1.6, 0.8, x * 0.93, 0.6, 0.9, INK_, 0.08);
        k.at(x * 0.93, 1.5, 1.32, () => k.ring(0.24, 0.07, 0, 0, 0, 'steel', { n: 12, m: 5 }));
      }
      k.box(6.6, 1.1, 0.2, 0, 4.3, -2.6, 'hot', 0.06);
      for (let i = 0; i < 9; i++) {
        k.ph = i * 1.4;
        k.on('t', () => k.ball(0.16, -2.9 + i * 0.725, 4.85, -2.45, RAINBOW[i % 6], 7));
      }
      const dance = (i, f) => (g, t, dt, w) => {
        g.position.y = 0.6 + abs(sin(t * f + i)) * (0.16 + w * 0.5);
        g.rotation.z = sin(t * f + i) * 0.1;
      };
      a.move(
        -1.9,
        0.6,
        -0.2,
        g => {
          person(g, 0, 0, 0, 'red', a, 1.15, 0);
          g.at(
            0,
            0.75,
            0.42,
            () => {
              g.blob(0.3, 0.36, 0.12, 0, 0, 0, 'orange', { n: 12, m: 7 });
              g.box(0.1, 0.95, 0.08, 0.1, 0.2, 0, 'brown', 0.02);
            },
            0,
            0,
            -1
          );
        },
        dance(0, 5)
      );
      a.move(
        0,
        0.6,
        -1.3,
        g => {
          person(g, 0, 0.5, -0.3, 'teal', a, 1.15, 0);
          g.at(0, 0.75, 0.5, () => {
            g.tube(0.62, 0.6, 0, 0, -0.3, c == 'red' ? 'blue' : 'red', { n: 18, end: 'white' });
          });
          for (const s of [-1, 1]) {
            g.cyl(0.36, 0.4, s * 0.85, 0.7, 0.2, 'yellow', { n: 12 });
            g.cyl(0.45, 0.05, s * 1.2, 1.6, -0.2, 'gold', { n: 14 });
            g.rod([s * 1.2, 0, -0.2], [s * 1.2, 1.6, -0.2], 0.04, 'steel', 4);
          }
        },
        dance(1, 6)
      );
      a.move(
        1.9,
        0.6,
        -0.2,
        g => {
          person(g, 0, 0, 0, 'yellow', a, 1.15, 0);
          g.at(
            0.1,
            1.05,
            0.3,
            () => {
              g.tube(0.06, 0.8, 0, 0, 0, 'gold', { n: 8, b: 0.02 });
              g.at(
                0,
                0,
                0.75,
                () =>
                  g.lathe(
                    [
                      [0.06, 0],
                      [0.12, 0.15],
                      [0.34, 0.4]
                    ],
                    'gold',
                    12,
                    1
                  ),
                0,
                PI / 2
              );
            },
            0.3,
            -0.3
          );
        },
        dance(2, 5)
      );
      for (const [x, z, q, i] of [
        [-1.5, 2.8, 'green', 0],
        [0, 3.1, 'hot', 1],
        [1.5, 2.8, 'blue', 2],
        [2.8, 3, 'orange', 3]
      ])
        a.move(
          x,
          0,
          z,
          g => {
            person(g, 0, 0, 0, q, a, 0.9, PI);
            for (const s of [-1, 1]) g.rod([s * 0.25, 0.7, 0], [s * 0.45, 1.4, 0], 0.07, q, 4);
          },
          (g, t) => {
            g.position.y = abs(sin(t * 5 + i * 1.3)) * 0.3;
          }
        );
      a.glow(0, 2, 0.5, '#ff8ad8', 8, 1);
      a.glow(-2, 1, 2, '#6ad0ff', 5, 0.6);
    }
  },
  fans: {
    who: 1,
    n: 'Train fans',
    snd: 'cheer',
    watch: 1,
    make(k, a) {
      const c = a.main('orange');
      for (let r = 0; r < 3; r++) k.box(6.6, 0.7 + r * 0.7, 1.3, 0, 0, 1.3 - r * 1.3, r % 2 ? 'white' : c, 0.08);
      for (let i = 0; i < 12; i++) {
        const r = (i / 4) | 0,
          x = ((i % 4) - 1.5) * 1.55 + (r % 2 ? 0.3 : 0),
          y = 0.7 + r * 0.7,
          z = 1.3 - r * 1.3,
          q = CLOTHES[(i * 3 + a.i) % 8];
        a.move(
          x,
          y,
          z,
          g => {
            person(g, 0, 0, 0, q, a, 0.95, 0);
            if (i % 3 == 0) {
              g.rod([0.3, 0.7, 0.1], [0.55, 1.9, 0.1], 0.04, 'white', 4);
              g.box(0.7, 0.45, 0.05, 0.9, 1.45, 0.1, RAINBOW[i % 6], 0.02, 1);
            } else for (const s of [-1, 1]) g.rod([s * 0.25, 0.7, 0], [s * 0.45, 1.35, 0], 0.07, q, 4);
          },
          (g, t, dt, w) => {
            const e = a.busy ? 1 : w;
            g.position.y = y + abs(sin(t * 7 + i * 1.7)) * (0.04 + e * 0.5);
            g.rotation.z = sin(t * 4 + i) * (0.04 + e * 0.12);
          }
        );
      }
      for (const x of [-3.5, 3.5]) {
        k.rod([x, 0, -1.8], [x, 4.4, -1.8], 0.09, 'white');
        a.flag(x, 3.6, -1.8, x > 0 ? 'red' : 'yellow');
      }
    }
  },
  // things that light up
  lighthouse: {
    light: 1,
    n: 'Lighthouse',
    snd: 'horn',
    make(k, a) {
      const c = a.main('red');
      k.blob(2.9, 0.9, 2.7, 0, 0.1, 0, '#9aa3b2', { e: 0.6, f: 0.8, n: 14, m: 8 });
      let r = 1.6;
      for (let i = 0; i < 5; i++) {
        k.at(0, 0.7 + i * 1.35, 0, () =>
          k.lathe(
            [
              [r, 0],
              [r - 0.13, 1.35]
            ],
            i % 2 ? 'white' : c,
            16
          )
        );
        r -= 0.13;
      }
      k.cyl(1.4, 0.35, 0, 7.45, 0, 'navy', { n: 16 });
      for (let i = 0; i < 8; i++) {
        const t = (i * PI) / 4;
        k.rod([cos(t) * 1.25, 7.8, sin(t) * 1.25], [cos(t) * 1.25, 8.35, sin(t) * 1.25], 0.05, 'white', 4);
      }
      k.at(0, 8.35, 0, () => k.ring(1.25, 0.05, 0, 0, 0, 'white', { n: 16, m: 4 }), 0, PI / 2);
      k.on('b', () => k.cyl(0.62, 1.2, 0, 7.8, 0, '#ffe58a', { n: 12 }));
      k.at(0, 9, 0, () =>
        k.lathe(
          [
            [1.15, 0],
            [1.1, 0.18],
            [0.5, 0.9],
            [0, 1.2]
          ],
          c,
          14,
          1
        )
      );
      k.ball(0.18, 0, 10.25, 0, 'gold', 8);
      door(k, 0, 0.8, 1.5, 0.9, 1.6, 'navy');
      win(k, 0, 4.6, 1.2, 0.6, 0.8);
      a.beam(
        0,
        8.4,
        0,
        30,
        0.35,
        2.8,
        '#fff0b0',
        (g, t) => {
          g.rotation.y = t * 0.8;
        },
        2
      );
      a.glow(0, 8.4, 0, '#ffe08a', 9, 0.9);
    }
  },
  xmas: {
    light: 1,
    n: 'Sparkle tree',
    snd: 'magic',
    make(k, a) {
      const g = a.main('#1f8a43');
      k.cyl(0.6, 1.2, 0, 0, 0, 'brown', { n: 10 });
      let h = 0.8;
      const tiers = [
        [3.1, 2.3],
        [2.6, 2.2],
        [2, 2.1],
        [1.4, 1.9]
      ];
      for (const [r, t] of tiers) {
        k.at(0, h, 0, () => {
          k.lathe(
            [
              [r * 0.5, 0],
              [r, 0.24],
              [r * 0.94, 0.55],
              [r * 0.34, t]
            ],
            g,
            12
          );
          if (a.th.snow)
            k.lathe(
              [
                [r * 0.8, 0.8],
                [r * 0.78, 0.95],
                [r * 0.4, t]
              ],
              'white',
              12
            );
        });
        k.on('t', () => {
          for (let i = 0; i < 12; i++) {
            const u = ((i + 0.5) / 12) * 2 * PI;
            k.ph = i * 1.7 + r * 3;
            k.ball(0.17, cos(u) * r * 0.97, h + 0.4, sin(u) * r * 0.97, RAINBOW[i % 6], 7);
          }
        });
        h += t * 0.66;
      }
      k.on('b', () => {
        const P = [];
        for (let i = 0; i < 10; i++) {
          const u = (i * PI) / 5 + PI / 2,
            r = i % 2 ? 0.42 : 1;
          P.push([cos(u) * r, sin(u) * r]);
        }
        k.ext(P, 0.35, 0, h + 1.3, 0, '#ffd23d');
      });
      for (const [x, z, s, c, d] of [
        [-2.4, 2.4, 1.1, 'red', 'white'],
        [2.5, 2.3, 0.9, 'blue', 'yellow'],
        [1.4, 3.1, 0.7, 'purple', 'pink'],
        [-3, -2.2, 0.9, 'orange', 'white']
      ]) {
        k.box(s, s * 0.85, s, x, 0, z, c, 0.06);
        k.box(s * 0.22, s * 0.87, s * 1.02, x, 0, z, d, 0.02);
        k.box(s * 1.02, s * 0.87, s * 0.22, x, 0, z, d, 0.02);
        for (const q of [-1, 1]) k.ball(s * 0.16, x + q * s * 0.15, s * 0.95, z, d, 7);
      }
      a.glow(0, 4, 0, '#ffd27a', 8, 1);
      a.glow(2, 1, 2, '#ff6ab0', 4, 0.5);
      a.glow(-2, 1, 2, '#6ad0ff', 4, 0.5);
    }
  },
  party: {
    light: 1,
    n: 'Party lights',
    snd: 'magic',
    make(k, a) {
      const c = a.main('purple');
      k.box(6.6, 0.7, 5, 0, 0, 0, c, 0.12);
      for (let x = 0; x < 6; x++)
        for (let z = 0; z < 4; z++) {
          k.ph = x * 1.3 + z * 2.1;
          k.on('t', () => k.box(0.96, 0.1, 0.96, x - 2.5, 0.7, z - 1.4, RAINBOW[(x + z * 2) % 6], 0.03));
        }
      for (const s of [-1, 1]) {
        k.box(1.1, 2.4, 1, s * 2.6, 0.7, -1.9, '#2b2e39', 0.08);
        for (const y of [1.3, 2.3])
          k.at(s * 2.6, y, -1.42, () => {
            k.ring(0.32, 0.08, 0, 0, 0, 'steel', { n: 14, m: 5 });
            k.ball(0.2, 0, 0, 0, 'grey', 8);
          });
        k.rod([s * 3, 0.6, 2.2], [s * 3, 4.6, 2.2], 0.1, 'steel');
        a.beam(s * 3, 4.7, 2.2, 22, 0.3, 3, s > 0 ? '#ff5ab8' : '#4fd0ff', (g, t) => {
          g.rotation.set(-1.05 + sin(t * 1.3 + s) * 0.3, s * -0.5 + sin(t * 0.9 + s * 2) * 0.8, 0, 'YXZ');
        });
      }
      a.move(
        0,
        4.9,
        -0.6,
        g => {
          g.on('t', () => {
            for (let j = 0; j < 7; j++)
              for (let i = 0; i < 12; i++) {
                const p = (((j - 3) / 3.6) * PI) / 2,
                  u = (i / 12) * 2 * PI;
                g.ph = i * 2 + j * 3;
                g.at(
                  cos(p) * cos(u) * 0.95,
                  sin(p) * 0.95,
                  cos(p) * sin(u) * 0.95,
                  () => g.box(0.4 * max(0.4, cos(p)), 0.4, 0.08, 0, -0.2, 0, i % 3 ? 'white' : '#bfe6ff', 0.02),
                  PI / 2 - u,
                  -p
                );
              }
          });
          g.ball(0.9, 0, 0, 0, 'steel', 12);
          g.rod([0, 0.9, 0], [0, 1.5, 0], 0.05, 'white');
        },
        (g, t) => {
          g.rotation.y = t * 0.9;
        }
      );
      k.rod([-3, 6.2, -0.6], [3, 6.2, -0.6], 0.1, 'steel');
      for (const s of [-1, 1]) k.rod([s * 3, 0.6, -0.6], [s * 3, 6.2, -0.6], 0.1, 'steel');
      person(k, -0.8, 0.8, 0.6, 'yellow', a);
      person(k, 0.9, 0.8, 0.9, 'red', a);
      person(k, 0, 0.8, -0.4, 'teal', a, 0.85);
      a.glow(0, 2, 0, '#ff6ad0', 8, 1);
      a.glow(2.5, 1, 1.5, '#5ad0ff', 6, 0.8);
    }
  },
  // for the mountains
  volcano: {
    n: 'Volcano',
    snd: 'roar',
    make(k, a) {
      const c = a.main('#7a4a3c'),
        r = [3.95, 3.5, 3, 2.55, 2.15, 1.8, 1.5];
      r.forEach((q, i) => {
        const n = max(8, round(q * 5));
        for (let j = 0; j < n; j++) {
          const t = ((j + i * 0.5) / n) * 2 * PI;
          k.at(
            cos(t) * (q - 0.45),
            i * 1.3,
            sin(t) * (q - 0.45),
            () => k.box(((q * 2 * PI) / n) * 1.02, 1.3, 1, 0, 0, 0, mix(c, a.r() < 0.5 ? 'black' : 'white', a.r() * 0.16), 0.1),
            PI / 2 - t
          );
        }
        if (i < 6)
          k.at(0, i * 1.3, 0, () =>
            k.lathe(
              [
                [q - 0.7, 1.28],
                [0, 1.28]
              ],
              mix(c, 'black', 0.3),
              14
            )
          );
      });
      k.on('b', () => {
        k.at(0, 8.4, 0, () =>
          k.lathe(
            [
              [1.15, 0],
              [1, 0.2],
              [0, 0.28]
            ],
            '#ff7a1a',
            16,
            1
          )
        );
        for (const [t, n] of [
          [0.5, 5],
          [2.4, 3],
          [4.3, 4]
        ])
          for (let i = 0; i < n; i++) {
            const q = r[6 - i] + 0.12;
            k.at(
              cos(t + i * 0.1) * q,
              7.9 - i * 1.3,
              sin(t + i * 0.1) * q,
              () => k.box(0.75, 1.35, 0.4, 0, 0, 0, i % 2 ? '#ff9a2e' : '#ff5a1e', 0.12),
              PI / 2 - t
            );
          }
      });
      a.glow(0, 9, 0, '#ff8a3a', 8, 1.2);
      a.smoke(0, 9.4, 0);
      a.smoke(0.4, 9.2, 0.3);
      a.move(
        0,
        9,
        0,
        () => {},
        (g, t, dt, w) => {
          if (w > 0.15 && random() < 0.9) {
            g.getWorldPosition(_v);
            for (let i = 0; i < 2; i++)
              chips.add(
                _v.x,
                _v.y,
                _v.z,
                (random() - 0.5) * 9,
                9 + random() * 9,
                (random() - 0.5) * 9,
                0.8 + random() * 0.6,
                2,
                random() < 0.5 ? 'orange' : random() < 0.5 ? 'red' : 'yellow',
                { g: 15, spin: 8, grow: 0 }
              );
          }
        }
      );
    }
  },
  falls: {
    n: 'Waterfall',
    snd: 'bubble',
    make(k, a) {
      const R0 = a.th.rock,
        w = a.c.oc ? [a.main('sky'), mix(a.main('sky'), 'white', 0.4)] : [a.th.water[0], a.th.water[2]];
      for (let x = 0; x < 4; x++)
        for (let z = 0; z < 2; z++) {
          const h = [7, 8, 8, 6][x] + (z ? -1 : 1) - (z && (x == 1 || x == 2) ? 1 : 0);
          for (let l = 0; l < h; l++)
            k.box(1.98, B, 1.98, x * 2 - 3, l * B, z * 2 - 3, l == h - 1 && a.th.kind != 'sand' ? a.th.hill[0] : a.pick(R0), 0.1);
          k.studs(2, 2, x * 2 - 3, h * B, z * 2 - 3, a.th.kind != 'sand' ? a.th.hill[0] : R0[0]);
        }
      for (let i = 0; i < 4; i++)
        a.move(
          0,
          0,
          0,
          g =>
            g.on('q', () => {
              for (let j = 0; j < 9; j++) g.box(0.94, 0.9, 0.4, 0, 7.4 - j * 0.92, 0, (j + i) % 3 ? w[0] : 'white', 0.1);
            }),
          (g, t) => {
            const u = (t * 2.2 + i * 0.25) % 0.92;
            g.position.set(i * 0.98 - 1.47, -u, 0.28 + (i % 2) * 0.12);
          }
        );
      k.at(0, 0.02, 1.9, () => {
        k.lathe(
          [
            [2.9, 0],
            [2.85, 0.3],
            [2.4, 0.34],
            [2.35, 0.1]
          ],
          a.th.soil,
          24
        );
        k.lathe(
          [
            [2.4, 0.16],
            [0, 0.16]
          ],
          w[0],
          24
        );
      });
      for (let i = 0; i < 9; i++) {
        const t = (i / 9) * PI;
        k.blob(0.5, 0.36, 0.42, cos(t) * 2.7, 0.3, 1.9 + sin(t) * 1.9, a.pick(R0), { e: 0.6, f: 0.7, n: 8, m: 5 });
      }
      a.move(
        0,
        0.3,
        0.8,
        () => {},
        (g, t, dt) => {
          if (random() < dt * 9) {
            g.getWorldPosition(_v);
            puffs.add(
              _v.x + (random() - 0.5) * 3.4,
              _v.y,
              _v.z + random() * 0.6,
              (random() - 0.5) * 1.5,
              1.6 + random(),
              0.8,
              0.22 + random() * 0.2,
              0.9,
              'white',
              { g: 2 }
            );
          }
        }
      );
      pine(k, a, 3, 0, 2.6, 0.6);
      pine(k, a, -3.1, 0, 2.2, 0.5);
    }
  },
  goats: {
    n: 'Mountain goats',
    snd: 'moo',
    make(k, a) {
      for (const [x, z, h] of [
        [-2.6, -2.2, 3],
        [-0.6, -2.4, 4],
        [1.4, -2.2, 3],
        [2.8, -0.6, 2],
        [-2.8, 0, 2],
        [0, -0.3, 2],
        [1.6, 1.4, 1]
      ]) {
        for (let l = 0; l < h; l++) k.box(1.98, B, 1.98, x, l * B, z, a.pick(a.th.rock), 0.12);
        k.box(1.98, 0.3, 1.98, x, h * B, z, a.th.hill[0], 0.08);
      }
      const goat = q => {
        for (const x of [-0.2, 0.2]) for (const z of [-0.32, 0.32]) q.cyl(0.09, 0.5, x, 0, z, '#4b4640', { n: 6 });
        q.blob(0.38, 0.36, 0.58, 0, 0.8, 0, a.main('white'), { e: 0.7, f: 0.7, n: 12, m: 8 });
        q.blob(0.2, 0.26, 0.28, 0, 1.28, 0.56, a.main('white'), { n: 10, m: 7 });
        for (const s of [-1, 1]) {
          q.pipe(
            [
              [s * 0.1, 1.46, 0.5],
              [s * 0.16, 1.75, 0.36],
              [s * 0.22, 1.8, 0.12],
              [s * 0.24, 1.62, -0.02]
            ],
            0.055,
            '#6b5a48',
            5
          );
          q.ball(0.045, s * 0.13, 1.34, 0.78, INK, 5);
          q.blob(0.13, 0.05, 0.07, s * 0.26, 1.32, 0.5, '#d9d2c6', { n: 6, m: 4 });
        }
        q.at(
          0,
          1.04,
          0.72,
          () =>
            q.lathe(
              [
                [0.08, 0],
                [0, 0.24]
              ],
              '#d9d2c6',
              6
            ),
          0,
          PI
        );
      };
      [
        [-0.6, 5.1, -2.4, 0.4],
        [-2.6, 3.9, -2.2, 2],
        [0, 2.7, -0.3, -0.5],
        [1.6, 1.5, 1.4, 0.2]
      ].forEach(([x, y, z, r], i) =>
        a.move(
          x,
          y,
          z,
          goat,
          (g, t, dt, w) => {
            g.position.y = y + abs(sin(t * 5 + i * 2)) * w * 1.4 + max(0, sin(t * 0.7 + i * 1.7) - 0.93) * 6;
            g.rotation.y = r + sin(t * 0.5 + i) * 0.35;
          },
          i == 3 ? 0.7 : 1
        )
      );
    }
  },
  // for the sea floor
  coral: {
    n: 'Coral garden',
    deep: 1,
    snd: 'bubble',
    make(k, a) {
      for (let i = 0; i < 9; i++) {
        const t = i * 2.4,
          r = 1 + (i % 3) * 1.05;
        coralAt(k, a, cos(t) * r, sin(t) * r, i % 5, 1.15 + a.r() * 0.6, a.c.oc ? a.main('hot') : '');
      }
    }
  },
  kelp: {
    n: 'Sea forest',
    deep: 1,
    snd: 'bubble',
    make(k, a) {
      for (let i = 0; i < 9; i++) {
        const x = ((i % 3) - 1) * 2.3 + a.r() - 0.5,
          z = (floor(i / 3) - 1) * 2.3 + a.r() - 0.5,
          h = 4 + a.r() * 5,
          c = a.c.oc ? a.main('green') : a.pick(['#2f9147', '#5fb03a', '#3fa35c']);
        a.move(
          x,
          0,
          z,
          g => {
            const P = [];
            for (let j = 0; j <= 8; j++) P.push([sin(j * 0.9 + i) * 0.22, (j / 8) * h, 0]);
            g.pipe(P, 0.1, c, 5);
            for (let j = 1; j < 9; j++) for (const s of [-1, 1]) g.blob(0.5, 0.1, 0.18, s * 0.45 + P[j][0], P[j][1], 0, c, { n: 8, m: 4 });
          },
          (g, t) => {
            g.rotation.z = sin(t * 0.8 + i) * 0.12;
            g.rotation.x = cos(t * 0.6 + i * 2) * 0.1;
          }
        );
      }
    }
  },
  wreck: {
    n: 'Sunken ship',
    deep: 1,
    snd: 'bell',
    make(k, a) {
      const c = a.main('#8f5631'),
        d = mix(c, 'black', 0.3);
      k.at(
        0.2,
        1,
        0,
        () => {
          const P = [
            [-1.3, -3.4],
            [1.3, -3.4],
            [1.5, 0.6],
            [1, 2.4],
            [0, 3.6],
            [-1, 2.4],
            [-1.5, 0.6]
          ];
          for (let i = 0; i < 4; i++)
            k.at(
              0,
              i * 0.55,
              0,
              () =>
                k.ext(
                  P.map(p => [p[0] * (0.72 + i * 0.1), p[1] * (0.86 + i * 0.05)]),
                  0.52,
                  0,
                  0,
                  0,
                  i % 2 ? c : mix(c, 'white', 0.12)
                ),
              0,
              -PI / 2
            );
          k.box(2.1, 0.16, 5, 0, 2.05, -0.4, d, 0.03);
          k.box(2.4, 1.3, 1.5, 0, 2.1, -2.5, c, 0.08);
          k.box(2.6, 0.2, 1.8, 0, 3.4, -2.5, d, 0.05);
          k.on('w', () => {
            for (const x of [-0.6, 0.6]) k.box(0.5, 0.5, 0.08, x, 2.5, -1.72, '#ffd15a', 0.02);
          });
          k.rod([0, 2, 0.4], [0.3, 6.4, 0.7], 0.15, d, 7);
          k.rod([-1.5, 5, 0.5], [1.9, 5.3, 0.7], 0.1, d, 6);
          k.ext(
            [
              [-1.3, 3.2],
              [0.2, 2.9],
              [1.5, 3.4],
              [1.7, 5.2],
              [-1.4, 4.95]
            ],
            0.08,
            0,
            0,
            0.75,
            'cream'
          );
          k.ball(0.3, 0.3, 6.6, 0.7, 'gold', 9);
        },
        0.5,
        0.08,
        0.28
      );
      for (let i = 0; i < 6; i++) coralAt(k, a, cos(i * 1.1) * 3.1, sin(i * 1.1) * 3.1, i, 0.7, '');
      a.glow(0, 3, 0, '#ffd27a', 4, 0.7);
    }
  },
  chest: {
    n: 'Treasure',
    deep: 1,
    snd: 'magic',
    make(k, a) {
      const c = a.main('#a5602f');
      k.at(
        0,
        0,
        0,
        () => {
          k.box(3, 1.5, 2, 0, 0, 0, c, 0.1);
          for (const x of [-1.2, 0, 1.2]) k.box(0.24, 1.56, 2.08, x, 0, 0, 'gold', 0.04);
          k.box(2.7, 0.1, 1.7, 0, 1.46, 0, INK, 0.02);
          k.at(
            0,
            1.5,
            -1,
            () => {
              for (const x of [-1.2, 0, 1.2]) k.at(x, 0, 0, () => k.box(0.26, 0.2, 2.06, 0, 0.5, 0, 'gold', 0.04));
              k.box(3, 0.55, 2, 0, 0, 0, c, 0.2, 1);
            },
            0,
            -1.15
          );
          for (let i = 0; i < 26; i++) {
            const t = i * 2.4,
              r = sqrt(i / 26);
            k.at(
              cos(t) * r * 1.2,
              1.5 + (1 - r) * 0.7,
              sin(t) * r * 0.75,
              () =>
                i % 4
                  ? k.cyl(0.2, 0.08, 0, 0, 0, 'gold', { n: 9, b: 0.02 })
                  : k.lathe(
                      [
                        [0, -0.2],
                        [0.2, 0.05],
                        [0.13, 0.18],
                        [0, 0.18]
                      ],
                      ['red', 'teal', 'purple', 'sky'][(i % 4) + ((i >> 2) % 3)],
                      6
                    ),
              a.r() * 6,
              a.r() * 0.9
            );
          }
        },
        0.35
      );
      for (let i = 0; i < 5; i++) k.cyl(0.2, 0.08, 1.8 + a.r() * 1.2, 0, a.r() * 3 - 1, 'gold', { n: 9, b: 0.02 });
      for (let i = 0; i < 5; i++) coralAt(k, a, -2.8 + a.r() * 1.2, -2.8 + i * 1.3, i, 0.7, '');
      a.glow(0, 2, 0, '#ffd75a', 5, 1);
    }
  },
  ruins: {
    n: 'Lost temple',
    deep: 1,
    snd: 'magic',
    make(k, a) {
      const c = a.main('#d6dde3'),
        d = mix(c, '#5f8f8a', 0.35);
      for (let i = 0; i < 3; i++) k.box(7 - i * 0.8, 0.5, 6 - i * 0.8, 0, i * 0.5, 0, i % 2 ? c : d, 0.06);
      for (const [x, z, h] of [
        [-2.2, 1.6, 4],
        [-0.75, 1.6, 4],
        [0.75, 1.6, 4],
        [2.2, 1.6, 2.2],
        [-2.2, -1.6, 4],
        [2.2, -1.6, 1.4],
        [0, -1.6, 3]
      ])
        k.at(x, 1.5, z, () => {
          k.lathe(
            [
              [0.42, 0],
              [0.34, 0.2],
              [0.32, h - 0.2],
              [0.44, h]
            ],
            c,
            10
          );
          for (let i = 0; i < 5; i++)
            k.rod([cos(i * 1.26) * 0.33, 0.2, sin(i * 1.26) * 0.33], [cos(i * 1.26) * 0.33, h - 0.2, sin(i * 1.26) * 0.33], 0.05, d, 4);
        });
      k.box(4.6, 0.5, 1, -0.7, 5.5, 1.6, c, 0.06);
      k.ext(
        [
          [-2.3, 0],
          [2.3, 0],
          [0, 1.3]
        ],
        0.9,
        -0.7,
        6,
        1.6,
        d
      );
      k.at(2.6, 1.1, -0.4, () => k.tube(0.33, 2.4, 0, 0, -1.2, c, { n: 10 }), 0.7);
      k.at(0, 1.5, -0.1, () => {
        k.ball(0.55, 0, 0.9, 0, 'gold', 14);
        k.cyl(0.5, 0.4, 0, 0, 0, d, { n: 10 });
      });
      for (let i = 0; i < 6; i++) coralAt(k, a, cos(i) * 3.4, sin(i) * 3.3, i, 0.6, '');
      a.glow(0, 3, 0, '#ffe08a', 4, 0.8);
    }
  }
};
// corals, weeds and shells for the sea floor
function coralAt(k, a, x, z, n, s, paint) {
  const c = paint || a.pick(['hot', 'orange', 'purple', 'yellow', 'red', 'pink', 'teal']);
  k.at(
    x,
    0,
    z,
    () => {
      if (n == 0)
        for (let i = 0; i < 5; i++) {
          const t = i * 1.26,
            l = 0.5 + a.r() * 0.5;
          k.pipe(
            [
              [0, 0, 0],
              [cos(t) * 0.3, 0.6, sin(t) * 0.3],
              [cos(t) * 0.55, 1 + l, sin(t) * 0.55]
            ],
            0.13,
            c,
            6
          );
          k.ball(0.18, cos(t) * 0.55, 1 + l, sin(t) * 0.55, mix(c, 'white', 0.3), 7);
        }
      else if (n == 1) {
        k.blob(0.75, 0.6, 0.7, 0, 0.35, 0, c, { e: 0.8, n: 12, m: 8 });
        for (let i = 0; i < 7; i++) k.ball(0.1, cos(i) * 0.5, 0.75 + (i % 2) * 0.12, sin(i) * 0.45, mix(c, 'white', 0.4), 6);
      } else if (n == 2) {
        k.cyl(0.14, 0.5, 0, 0, 0, c, { n: 7 });
        k.at(0, 0.5, 0, () =>
          k.lathe(
            [
              [0.14, 0],
              [0.9, 0.5],
              [0.95, 0.66],
              [0.2, 0.42]
            ],
            c,
            14,
            1
          )
        );
      } else if (n == 3)
        for (let i = 0; i < 4; i++)
          k.at((i - 1.5) * 0.3, 0, (i % 2) * 0.3, () =>
            k.lathe(
              [
                [0.2, 0],
                [0.26, 0.7 + i * 0.2],
                [0.2, 0.8 + i * 0.2],
                [0.12, 0.7 + i * 0.2]
              ],
              i % 2 ? c : mix(c, 'white', 0.25),
              9
            )
          );
      else
        for (let i = 0; i < 4; i++) {
          const h = 1.4 + a.r() * 1.6,
            g = a.pick(['#3fae49', '#7ccb3f', '#2f9e6b']);
          k.pipe(
            [
              [i * 0.25 - 0.4, 0, 0],
              [i * 0.3 - 0.3, h * 0.4, 0.15],
              [i * 0.25 - 0.55, h * 0.75, -0.1],
              [i * 0.32 - 0.3, h, 0.1]
            ],
            0.07,
            g,
            4
          );
        }
    },
    a.r() * 6,
    0,
    0,
    s
  );
}
function reef(k, c, a) {
  k.at(0, SEA, 0, () => {
    const n = c.t ? 5 : 7;
    for (let i = 0; i < n; i++) {
      const x = a.r() * 7 - 3.5,
        z = a.r() * 7 - 3.5,
        q = a.r(),
        h = a.r();
      if (hypot(x, z) < 1.9 && c.t) continue;
      if (q < 0.5) coralAt(k, a, x, z, (a.r() * 5) | 0, 0.7 + h * 0.8, '');
      else if (q < 0.72) k.blob(0.6 + h * 0.7, 0.5 + h * 0.4, 0.6, x, 0.2, z, a.pick(a.th.rock), { e: 0.6, f: 0.7, n: 9, m: 6 });
      else if (q < 0.86)
        k.at(
          x,
          0.06,
          z,
          () =>
            k.at(
              0,
              0,
              0,
              () =>
                k.ext(
                  shape.star.map(p => [p[0] * 1.7, p[1] * 1.7]),
                  0.16,
                  0,
                  0,
                  0,
                  a.pick(['orange', 'red', 'hot'])
                ),
              0,
              PI / 2
            ),
          h * 6
        );
      else k.blob(0.28, 0.16, 0.34, x, 0.1, z, a.pick(['pink', 'cream', 'white']), { n: 10, m: 6 });
    }
  });
}

/* ===== Small lights that can stand on any square, also beside a track ===== */
// the corners of a square that are furthest from its track
const corners = m =>
  [
    [3.25, 3.25],
    [-3.25, -3.25],
    [3.25, -3.25],
    [-3.25, 3.25]
  ].sort((p, q) => round(offTrack(m, q[0], q[1]) * 10) - round(offTrack(m, p[0], p[1]) * 10));
const LIGHTS = {
  lamp: {
    n: 'Street lamps',
    make(k, a) {
      for (const [x, z] of (a.c.o ? [[3.4, 3.4]] : a.stop ? corners(a.c.t).filter(p => a.clear(p)) : corners(a.c.t)).slice(0, 2)) {
        k.at(x, 0, z, () => {
          k.cyl(0.36, 0.4, 0, 0, 0, 'navy', { n: 10 });
          k.cyl(0.13, 4.2, 0, 0.3, 0, 'navy', { n: 8 });
          k.cyl(0.3, 0.2, 0, 4.4, 0, 'gold', { n: 10 });
          k.on('b', () => k.ball(0.48, 0, 5, 0, '#ffe9a6', 12));
          k.at(0, 5.3, 0, () =>
            k.lathe(
              [
                [0.5, 0],
                [0.42, 0.2],
                [0, 0.48]
              ],
              'navy',
              10,
              1
            )
          );
        });
        a.glow(x, 5, z, '#ffcf6e', 9.5, 1.15);
      }
    }
  },
  signal: {
    n: 'Signal',
    make(k, a) {
      const [x, z] = (a.stop ? corners(a.c.t).filter(p => a.clear(p)) : corners(a.c.t))[0];
      k.at(
        x,
        0,
        z,
        () => {
          k.cyl(0.4, 0.35, 0, 0, 0, 'white', { n: 10 });
          for (let i = 0; i < 4; i++) k.cyl(0.15, 0.95, 0, 0.3 + i * 0.93, 0, i % 2 ? 'white' : 'red', { n: 8, b: 0.01 });
          k.box(1, 2, 0.7, 0, 4, 0, '#2b2e39', 0.1);
          for (const y of [4.5, 5.4]) k.at(0, y + 0.12, 0.36, () => k.box(0.66, 0.1, 0.4, 0, 0.22, 0.12, '#2b2e39', 0.02));
          const mk = (y, c) => {
            const r = new Kit();
            r.ball(0.3, 0, 0, 0, 'white', 10);
            const m = r.mesh(false).children[0];
            m.material = new THREE.MeshBasicMaterial({ color: c });
            m.geometry.deleteAttribute('color');
            const g = new THREE.Group();
            g.applyMatrix4(k.M);
            m.position.set(0, y, 0.3);
            g.add(m);
            a.group.add(g);
            return m;
          };
          const g = mk(4.5, '#1bd760'),
            r = mk(5.45, '#ff3b30');
          a.sig = busy => {
            g.material.color.set(busy ? '#10351f' : '#2bff7a');
            r.material.color.set(busy ? '#ff4136' : '#451411');
          };
          a.sig(0);
        },
        a.c.t == 10 ? 0.5 : -0.4
      );
      a.glow(x, 4.5, z + 0.6, '#7dffb0', 3.5, 0.5);
    }
  },
  fairy: {
    n: 'Fairy lights',
    make(k, a) {
      const P = [
          [-3.7, -3.7],
          [3.7, -3.7],
          [3.7, 3.7],
          [-3.7, 3.7]
        ],
        h = 7;
      P.forEach(([x, z]) => {
        for (let i = 0; i < 4; i++) k.cyl(0.12, h / 4, x, (i * h) / 4, z, i % 2 ? 'white' : 'red', { n: 7, b: 0.01 });
        k.ball(0.2, x, h, z, 'gold', 8);
      });
      P.forEach(([x, z], j) => {
        const [u, w] = P[(j + 1) % 4];
        let o;
        for (let i = 0; i <= 8; i++) {
          const t = i / 8,
            p = [lerp(x, u, t), h - 0.1 - sin(PI * t) * 0.85, lerp(z, w, t)];
          if (o) k.rod(o, p, 0.035, 'dark', 4);
          if (i % 8) {
            k.ph = i * 1.9 + j * 2.7;
            k.on('t', () => k.blob(0.17, 0.23, 0.17, p[0], p[1] - 0.22, p[2], RAINBOW[(i + j * 2) % 6], { n: 8, m: 6 }));
          }
          o = p;
        }
        a.glow((x + u) / 2, 4, (z + w) / 2, RAINBOW[(j * 2) % 6], 5.5, 0.75);
      });
    }
  }
};

/* ===== Add-ons that are fixed onto a track piece ===== */
const ringOf = (k, r, t, y, z, cs, n) => k.ring(r, t, 0, y, z, cs, { n, m: 8 });
const ADDONS = {
  fatak: {
    n: 'Fatak (gate)',
    tab: 'tracks',
    straight: 1,
    land: 1,
    snd: 'bell',
    make(k, a) {
      a.rail(0.5, () => {
        const g = '#5d6474';
        for (const s of [-1, 1]) {
          k.box(2.3, 0.22, 6.4, s * 2.88, 0, 0, '#cdd3dc', 0.03);
          k.box(2.32, 0.29, 4.3, s * 2.87, 0, 0, g, 0.03);
          k.box(0.3, 0.33, 4.3, s * 2, 0, 0, 'white', 0.02);
        }
        for (const x of [-1.25, 0, 1.25]) k.box(x ? 0.72 : 1.1, 0.5, 4.3, x, 0.02, 0, g, 0.03);
        for (const s of [-1, 1]) {
          const z = s * 2.75,
            x = s * 2.4;
          k.box(0.7, 1.5, 0.7, x, 0, z, 'white', 0.08);
          k.box(0.74, 0.3, 0.74, x, 0.6, z, 'red', 0.05);
          k.at(x + s * 0.1, 0, z + s * 0.55, () => {
            k.cyl(0.11, 3.6, 0, 0, 0, 'white', { n: 7 });
            for (const q of [-1, 1])
              k.at(0, 3.5, 0, () => k.box(0.3, 2, 0.12, 0, -1, 0, q > 0 ? 'white' : 'red', 0.03), PI / 2, 0, q * 0.8);
            k.box(0.24, 0.55, 1.5, 0, 2.1, 0, INK_, 0.06);
          });
          const mk = q => {
            const r = new Kit();
            r.ball(0.24, 0, 0, 0, 'white', 9);
            const m = r.mesh(false).children[0];
            m.geometry.deleteAttribute('color');
            m.material = new THREE.MeshBasicMaterial({ color: '#451411' });
            const G = new THREE.Group();
            G.applyMatrix4(k.M);
            m.position.set(x + s * 0.1 + s * 0.16, 2.37, z + s * 0.55 + q * 0.42);
            G.add(m);
            a.group.add(G);
            return m;
          };
          a.red = [...(a.red || []), mk(-1), mk(1)];
          a.move(
            x,
            1.45,
            z,
            q => {
              for (let i = 0; i < 8; i++) q.box(0.22, 0.24, 0.66, 0, -0.1, -s * (0.2 + i * 0.66), i % 2 ? 'white' : 'red', 0.03, 1);
              q.box(0.4, 0.5, 0.8, 0, -0.25, s * 0.5, 'slate', 0.08, 1);
              q.at(0, 0.02, -s * 2.6, () => q.tube(0.42, 0.1, 0, 0, -0.05, 'red', { n: 14, b: 0.03, end: 'white' }), PI / 2);
            },
            (g, t, dt) => {
              const w = a.busy ? 0 : 1.32;
              g.rotation.x += (s * w - g.rotation.x) * ease(dt, 4.5);
            }
          );
          a.glow(x, 2.4, z + s * 0.5, '#ff5a4a', 3.4, 0.5);
        }
        a.lampTick = t => a.red.forEach((m, i) => m.material.color.set(a.busy && (floor(t * 3.4) + i) % 2 ? '#ff3b30' : '#451411'));
        // the gatekeeper and his cabin
        k.at(3.05, 0, -3.05, () => {
          walls(k, 1.5, 1.5, 2, 'yellow');
          k.at(
            0,
            2.4,
            0,
            () =>
              k.lathe(
                [
                  [1.35, 0],
                  [1.25, 0.12],
                  [0, 1]
                ],
                'red',
                4
              ),
            PI / 4
          );
          win(k, 0, 1, 0.74, 0.7, 0.7);
          door(k, -0.74, 0, 0, 0.7, 1.5, 'blue', LEFT);
        });
        a.move(
          -3.3,
          0.1,
          3.2,
          g => {
            person(g, 0, 0, 0, 'navy', a, 1.05, 0.6);
          },
          () => {}
        );
        a.move(
          -3.05,
          0.85,
          3.4,
          g => {
            g.rod([0, 0, 0], [0, 1, 0], 0.04, 'white', 4);
            g.box(0.7, 0.45, 0.05, 0.36, 0.55, 0, 'green', 0.02, 1);
          },
          (g, t) => {
            g.rotation.z = a.busy ? -0.6 + sin(t * 7) * 0.5 : -1.7;
            g.rotation.y = -0.5;
          }
        );
      });
    }
  },
  // tunnels
  rainbow: {
    n: 'Rainbow tunnel',
    tab: 'tunnels',
    make(k, a) {
      const m = a.len > 7 ? 7 : 6;
      for (let i = 0; i < m; i++)
        a.rail((i + 0.5) / m, () => {
          arch(
            k,
            4.2,
            5.9,
            0.55,
            (a.len / m) * 0.82,
            a.c.oc && a.c.oc != 'rainbow' ? mix(a.c.oc, 'white', (i % 2) * 0.35) : TIEC[i % 6],
            9
          );
          if (i % 2) k.on('b', () => k.ball(0.2, 0, 5.75, 0, '#fff0b8', 8));
        });
      a.rail(0.5, () => a.glow(0, 2, 0, '#ffb0e0', 7, 0.9));
    }
  },
  sparkle: {
    n: 'Light tunnel',
    tab: 'tunnels',
    make(k, a) {
      const m = a.len > 7 ? 6 : 5;
      for (let i = 0; i < m; i++)
        a.rail((i + 0.5) / m, () => {
          arch(k, 4.3, 6, 0.2, 0.24, a.main('navy'), 11);
          for (let j = 0; j <= 12; j++) {
            const t = (PI * j) / 12,
              y = 3.85;
            k.ph = j * 0.9 + i * 1.4;
            k.on('t', () => {
              k.ball(0.16, cos(t) * 2.38, y + sin(t) * 2.38, 0.16, RAINBOW[(i + j) % 6], 6);
              if (j < 3) for (const s of [-1, 1]) k.ball(0.16, s * 2.34, 0.6 + j * 1.15, 0.16, RAINBOW[(i + j + 3) % 6], 6);
            });
          }
        });
      a.rail(0.3, () => a.glow(0, 2, 0, '#7ad0ff', 6, 1));
      a.rail(0.75, () => a.glow(0, 2, 0, '#ff8ad0', 6, 1));
    }
  },
  gatehouse: {
    n: 'Castle tunnel',
    tab: 'tunnels',
    straight: 1,
    make(k, a) {
      a.rail(0.5, () => {
        const c = a.main('purple'),
          s0 = '#dde3ee';
        for (const s of [-1, 1])
          for (const z of [-2.2, 2.2])
            k.at(s * 3.1, 0, z, () => {
              k.lathe(
                [
                  [0.98, 0],
                  [0.86, 6.6],
                  [1.08, 6.9],
                  [1.08, 7.4],
                  [0, 7.4]
                ],
                s0,
                12
              );
              for (let i = 0; i < 6; i++) {
                const t = (i * PI) / 3;
                k.box(0.32, 0.36, 0.32, cos(t) * 0.88, 7.35, sin(t) * 0.88, s0, 0.05);
              }
              k.at(0, 7.4, 0, () =>
                k.lathe(
                  [
                    [0.8, 0],
                    [0, 2.1]
                  ],
                  c,
                  12
                )
              );
              k.on('w', () => k.box(0.3, 0.8, 0.12, 0, 3.4, 0.86 * Math.sign(z), '#ffd15a', 0.03));
            });
        for (const z of [-2.2, 0, 2.2]) k.at(0, 0, z, () => arch(k, 4.2, 5.9, 0.7, z ? 1.2 : 2.6, z ? s0 : '#c7cfde', 9));
        k.box(5.2, 0.8, 5.6, 0, 6.4, 0, s0, 0.06, 1);
        for (const z of [-2.6, 2.6]) for (let i = 0; i < 4; i++) k.box(0.6, 0.55, 0.5, -1.65 + i * 1.1, 7.2, z, s0, 0.05);
        k.rod([0, 7.2, 0], [0, 9.6, 0], 0.08, 'gold');
        a.flag(0, 8.7, 0, 'yellow');
        a.glow(0, 2, 0, '#ffc45c', 6, 0.9);
      });
    }
  },
  // boosters and other add-ons
  boost: {
    n: 'Booster',
    tab: 'addons',
    make(k, a) {
      a.rail(0.5, () => {
        for (const s of [-1, 1])
          k.at(s * 2.75, 0, 0, () => {
            k.cyl(0.62, 0.4, 0, 0, 0, '#3a3f52', { n: 12 });
            k.lathe(
              [
                [0.42, 0.4],
                [0.52, 1],
                [0.5, 1.9],
                [0.3, 2.7],
                [0, 3.1]
              ],
              'orange',
              14,
              1
            );
            k.lathe(
              [
                [0.54, 0.95],
                [0.56, 1.05],
                [0.54, 1.15]
              ],
              'white',
              14
            );
            for (let i = 0; i < 3; i++)
              k.at(
                0,
                0.4,
                0,
                () =>
                  k.ext(
                    [
                      [0.4, 0],
                      [0.95, -0.1],
                      [0.95, 0.35],
                      [0.45, 1]
                    ],
                    0.12,
                    0,
                    0,
                    0,
                    'red'
                  ),
                i * 2.1 + 0.5
              );
            k.on('b', () =>
              k.ext(
                [
                  [-0.08, 1.45],
                  [0.2, 1.45],
                  [0.08, 1.72],
                  [0.26, 1.72],
                  [-0.1, 2.3],
                  [0, 1.88],
                  [-0.2, 1.88]
                ],
                0.1,
                0,
                -0.05,
                0.5,
                'yellow'
              )
            );
          });
        a.glow(0, 0.5, 0, '#ff9a2e', 5.5, 1.1);
      });
    }
  },
  slow: {
    n: 'Snail track',
    tab: 'addons',
    make(k, a) {
      const [x, z] = corners(a.c.t)[0];
      k.at(
        x * 0.92,
        0,
        z * 0.92,
        () => {
          const c = a.main('purple');
          k.blob(0.42, 0.3, 1.15, 0, 0.28, 0.1, 'lime', { e: 0.8, f: 0.8, n: 14, m: 8 });
          k.at(
            0,
            0.95,
            -0.2,
            () => {
              k.tube(0.78, 0.62, 0, 0, -0.31, c, { n: 18 });
              for (const s of [-1, 1]) {
                k.ring(0.52, 0.11, 0, 0, s * 0.32, mix(c, 'white', 0.45), { n: 16, m: 6 });
                k.ring(0.2, 0.1, 0, 0, s * 0.32, mix(c, 'white', 0.45), { n: 10, m: 6 });
              }
            },
            PI / 2
          );
          k.blob(0.32, 0.42, 0.34, 0, 0.62, 1.02, 'lime', { n: 12, m: 8 });
          for (const s of [-1, 1]) {
            k.rod([s * 0.15, 0.9, 1.05], [s * 0.26, 1.35, 1.15], 0.06, 'lime', 5);
            k.ball(0.17, s * 0.27, 1.45, 1.16, 'white', 8);
            k.ball(0.09, s * 0.27, 1.47, 1.28, '#20222c', 6);
          }
        },
        atan2(-x, -z) + 0.5,
        0,
        0,
        1.15
      );
    }
  },
  jump: {
    n: 'Jump ramp',
    tab: 'addons',
    straight: 1,
    make(k, a) {
      a.rail(0.5, () => {
        const c = a.main('red');
        for (const s of [-1, 1])
          for (let i = 0; i < 7; i++) {
            const u = (i + 0.5) * 0.32,
              y = hopY(u);
            k.box(2.9, max(0.2, y + 0.3), 0.32, 0, 0.12, s * (4 - u), i % 2 ? 'white' : c, 0.03);
          }
        for (let i = 0; i < 5; i++) k.at(0, 0.16, (i - 2) * 0.75, () => k.box(2.6, 0.3, 0.5, 0, 0, 0, RAINBOW[i], 0.1));
        ringOf(k, 3.45, 0.24, 3.9, 0, TIEC, 24);
        k.on('t', () => {
          for (let i = 0; i < 16; i++) {
            const t = (i / 16) * 2 * PI;
            k.ph = i;
            k.ball(0.17, cos(t) * 3.45, 3.9 + sin(t) * 3.45, 0.26, 'yellow', 6);
          }
        });
        for (const s of [-1, 1]) k.box(0.7, 1.6, 0.8, s * 3.2, 0, 0, 'navy', 0.1);
        a.glow(0, 3, 0, '#ffe08a', 5, 0.7);
      });
    }
  },
  wash: {
    n: 'Colour wash',
    tab: 'addons',
    straight: 1,
    make(k, a) {
      a.rail(0.5, () => {
        for (const z of [-1.7, 1.7]) k.at(0, 0, z, () => arch(k, 4.9, 6.3, 0.6, 0.7, ['white', 'sky'], 9));
        k.box(6, 0.4, 4.2, 0, 6.6, 0, 'sky', 0.1, 1);
        k.studs(5, 3, 0, 7, 0, 'sky');
        for (const [x, c] of [
          [-1.6, 'red'],
          [0, 'yellow'],
          [1.6, 'blue']
        ])
          for (const s of [-1, 1])
            k.at(x, 7.9, s * 1.2, () =>
              k.lathe(
                [
                  [0, -0.8],
                  [0.42, -0.45],
                  [0.5, -0.1],
                  [0.28, 0.4],
                  [0, 0.95]
                ],
                c,
                12,
                1
              )
            );
        for (const s of [-1, 1])
          a.move(
            s * 2.02,
            0.5,
            0,
            g => {
              g.lathe(
                [
                  [0.16, 0],
                  [0.16, 4.8]
                ],
                'steel',
                6
              );
              for (let j = 0; j < 9; j++)
                for (let i = 0; i < 6; i++)
                  g.at(
                    0,
                    0.3 + j * 0.52,
                    0,
                    () => g.box(0.14, 0.34, 0.62, 0, 0, 0.34, j % 3 == 0 ? 'hot' : j % 3 == 1 ? 'yellow' : 'white', 0.04),
                    (i * PI) / 3 + j * 0.3
                  );
            },
            (g, t, dt, w) => {
              g.rotation.y += s * dt * (a.busy ? 9 : 0.7);
            }
          );
        a.glow(0, 2, 0, '#8ae0ff', 6, 0.9);
      });
    }
  },
  music: {
    n: 'Music track',
    tab: 'addons',
    make(k, a) {
      const c = NOTEC[(a.c.v || 0) % 8],
        [x, z] = corners(a.c.t)[0];
      k.at(
        x,
        0,
        z,
        () => {
          k.cyl(0.4, 0.3, 0, 0, 0, 'white', { n: 10 });
          k.cyl(0.1, 1.6, 0, 0.3, 0, 'white', { n: 6 });
          k.at(0, 2.1, 0, () => {
            k.blob(0.5, 0.36, 0.3, 0, 0, 0, c, { n: 14, m: 8 });
            k.box(0.17, 1.9, 0.2, 0.42, 0.05, 0, c, 0.05);
            k.at(0.45, 1.9, 0, () => k.box(0.85, 0.28, 0.2, 0.4, -0.2, 0, c, 0.08), 0, 0, -0.5);
          });
        },
        0.3
      );
      a.glow(x, 2, z, c, 4, 0.6);
    }
  },
  confetti: {
    n: 'Confetti cannons',
    tab: 'addons',
    make(k, a) {
      a.rail(0.5, () => {
        for (const s of [-1, 1])
          k.at(s * 2.9, 0, 0, () => {
            k.box(1.2, 0.5, 1.2, 0, 0, 0, 'navy', 0.1);
            k.at(
              0,
              0.55,
              0,
              () => {
                for (let i = 0; i < 5; i++)
                  k.at(0, i * 0.42, 0, () =>
                    k.lathe(
                      [
                        [0.3 + i * 0.09, 0],
                        [0.39 + i * 0.09, 0.42]
                      ],
                      i % 2 ? 'white' : a.main('hot'),
                      14
                    )
                  );
                k.at(0, 2.1, 0, () => {
                  k.lathe(
                    [
                      [0.75, 0],
                      [0.84, 0.12],
                      [0.62, 0.14],
                      [0.3, -0.6]
                    ],
                    'yellow',
                    14
                  );
                  for (let i = 0; i < 6; i++) k.ball(0.2, cos(i) * 0.34, 0.05 + (i % 2) * 0.12, sin(i) * 0.34, RAINBOW[i], 7);
                });
              },
              0,
              0,
              -s * 0.22
            );
          });
      });
    }
  },
  gate: {
    n: 'Duck crossing',
    tab: 'addons',
    straight: 1,
    land: 1,
    snd: 'quack',
    make(k, a) {
      a.rail(0.5, () => {
        for (const s of [-1, 1]) k.box(2.4, 0.3, 3, s * 2.75, 0, 0, '#c99a5e', 0.05);
        for (let i = 0; i < 3; i++) k.box(0.36, 0.5, 3, (i - 1) * 0.4, 0.02, 0, '#c99a5e', 0.04);
        const st = [];
        for (const s of [-1, 1]) {
          const z = s * 1.95;
          k.box(0.55, 1.3, 0.55, s * 2.15, 0, z, 'white', 0.06);
          k.box(1, 0.5, 0.3, s * 2.15, 1.5, z, '#2b2e39', 0.06);
          k.box(0.2, 0.5, 0.2, s * 2.15, 1.2, z, 'white', 0.02);
          const mk = q => {
            const r = new Kit();
            r.ball(0.19, 0, 0, 0, 'white', 8);
            const m = r.mesh(false).children[0];
            m.geometry.deleteAttribute('color');
            m.material = new THREE.MeshBasicMaterial({ color: '#451411' });
            const g = new THREE.Group();
            g.applyMatrix4(k.M);
            m.position.set(s * 2.15 + q * 0.26, 1.76, z + s * 0.16);
            g.add(m);
            a.group.add(g);
            return m;
          };
          st.push(mk(-1), mk(1));
          a.move(
            s * 2.15,
            1,
            z,
            g => {
              for (let i = 0; i < 5; i++) g.box(0.2, 0.2, 0.74, 0, 0, -s * (0.35 + i * 0.74), i % 2 ? 'white' : 'red', 0.03, 1);
            },
            (g, t, dt) => {
              const q = a.busy ? 0 : 1.35;
              g.rotation.x += (s * q - g.rotation.x) * ease(dt, 6);
            }
          );
        }
        a.lampTick = t => st.forEach((m, i) => m.material.color.set(a.busy && (floor(t * 4) + i) % 2 ? '#ff3b30' : '#451411'));
        // the ducks wait for a train, then walk across
        const fam = a.move(
          0,
          0.3,
          0,
          () => {},
          (g, t, dt) => {
            const s = g.userData;
            s.x = s.x == null ? -3.1 : s.x;
            s.d = s.d || 1;
            const side = abs(s.x) > 2.4,
              go = !a.busy || !side;
            if (s.w > 0) s.w -= dt;
            else if (go) {
              s.x += s.d * dt * (a.busy ? 3.4 : 1.3);
              if (s.x * s.d > 3.1) {
                s.d *= -1;
                s.w = 1.6 + random() * 2;
              }
            }
            s.moving = go && !(s.w > 0);
            s.f = lerp(s.f || 1, s.d, ease(dt, 7));
          }
        );
        for (let i = 0; i < 4; i++)
          a.move(
            0,
            0.3,
            0,
            g => duck(g, i ? 'yellow' : 'white', i ? 0.85 : 1.35),
            (g, t) => {
              const s = fam.userData;
              g.position.set(
                clamp((s.x || 0) - (s.d || 1) * i * 0.62, -3.5, 3.5),
                0.32 + (s.moving ? abs(sin(t * 9 + i)) * 0.12 : 0),
                ((i % 2) - 0.5) * 0.7 * (i ? 1 : 0)
              );
              g.rotation.y = ((s.f || 1) * PI) / 2;
              g.rotation.z = s.moving ? sin(t * 9 + i) * 0.13 : 0;
            }
          );
        a.glow(2, 1, 2, '#ff6a5a', 3, 0.5);
      });
    }
  },
  whistle: {
    n: 'Whistle post',
    tab: 'addons',
    make(k, a) {
      const [x, z] = corners(a.c.t)[0];
      k.at(
        x,
        0,
        z,
        () => {
          k.cyl(0.4, 0.3, 0, 0, 0, 'navy', { n: 10 });
          for (let i = 0; i < 4; i++) k.cyl(0.14, 0.7, 0, 0.3 + i * 0.7, 0, i % 2 ? 'white' : 'blue', { n: 8, b: 0.01 });
          k.at(
            0,
            3.5,
            0,
            () => {
              k.tube(0.2, 0.9, 0, 0, -0.9, 'gold', { t: 0.3, n: 14 });
              k.at(
                0,
                0,
                -0.05,
                () =>
                  k.lathe(
                    [
                      [0.3, 0],
                      [0.5, 0.6],
                      [1, 1],
                      [0.92, 1.02],
                      [0.2, 0.4]
                    ],
                    'gold',
                    16,
                    1
                  ),
                0,
                PI / 2
              );
              k.ball(0.3, 0, 0, -0.9, 'red', 10);
            },
            0,
            -0.15
          );
        },
        atan2(-x, -z)
      );
    }
  },
  stop: {
    n: 'Stop sign',
    tab: 'addons',
    make(k, a) {
      const [x, z] = corners(a.c.t)[0];
      k.at(
        x,
        0,
        z,
        () => {
          k.cyl(0.4, 0.3, 0, 0, 0, 'slate', { n: 10 });
          k.cyl(0.12, 3, 0, 0.3, 0, 'grey', { n: 8 });
          const o = r => Array.from({ length: 8 }, (_, i) => [cos((i * PI) / 4 + PI / 8) * r, sin((i * PI) / 4 + PI / 8) * r]);
          k.ext(o(1.15), 0.16, 0, 4.1, 0, 'white');
          k.ext(o(0.98), 0.2, 0, 4.1, 0.03, 'red');
          k.at(0, 4.1, 0.16, () => {
            k.box(0.62, 0.5, 0.08, 0, -0.55, 0, 'white', 0.08);
            for (let i = 0; i < 4; i++) k.box(0.13, 0.62 - (i % 3 ? 0 : 0.12), 0.08, -0.24 + i * 0.16, -0.1, 0, 'white', 0.04);
            k.at(0.33, -0.32, 0, () => k.box(0.13, 0.4, 0.08, 0, 0, 0, 'white', 0.04), 0, 0, -0.7);
          });
        },
        0.35
      );
    }
  },
  turn: {
    n: 'Turn-back',
    tab: 'addons',
    make(k, a) {
      const c = a.main('blue');
      a.rail(0.5, () => {
        for (const s of [-1, 1])
          k.at(
            0,
            0.36,
            s * 1.1,
            () =>
              k.on('b', () =>
                k.at(
                  0,
                  0,
                  0,
                  () =>
                    k.ext(
                      [
                        [-0.95, -0.1],
                        [0, 0.85],
                        [0.95, -0.1],
                        [0.36, -0.1],
                        [0.36, -0.75],
                        [-0.36, -0.75],
                        [-0.36, -0.1]
                      ],
                      0.1,
                      0,
                      0,
                      0,
                      'sky'
                    ),
                  0,
                  -PI / 2
                )
              ),
            s > 0 ? PI : 0
          );
      });
      const [x, z] = corners(a.c.t)[0];
      k.at(
        x,
        0,
        z,
        () => {
          k.cyl(0.4, 0.3, 0, 0, 0, 'slate', { n: 10 });
          k.cyl(0.12, 3, 0, 0.3, 0, 'grey', { n: 8 });
          k.at(0, 4, 0, () => {
            k.tube(1.1, 0.18, 0, 0, -0.05, c, { n: 24, b: 0.05 });
            k.ring(0.42, 0.11, 0, 0.16, 0.2, 'white', { a0: 0, a1: PI, n: 10, m: 6 });
            for (const s of [-1, 1]) k.box(0.22, 0.6, 0.2, s * 0.42, -0.45, 0.2, 'white', 0.04);
            k.ext(
              [
                [-0.42 - 0.32, -0.38],
                [-0.42 + 0.32, -0.38],
                [-0.42, -0.8]
              ],
              0.2,
              0,
              0,
              0.2,
              'white'
            );
          });
        },
        0.35
      );
      a.glow(x, 3, z, '#5ab0ff', 3.5, 0.5);
    }
  }
};
const hopY = u => 1.75 * sin((PI * clamp(u, 0, S)) / S) ** 1.15; // height of the jump at distance u into the square
