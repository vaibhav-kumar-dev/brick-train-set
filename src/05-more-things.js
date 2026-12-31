/* ===== More to build: town, nature, fun and a city under the sea ===== */
const palmTree = (k, a, x, z, s) => palm(k, a, x, 0, z, s),
  awning = (k, x, y, z, w, c, n = 6) => {
    for (let i = 0; i < n; i++)
      k.at(x - w / 2 + ((i + 0.5) * w) / n, y, z, () => k.box(w / n - 0.01, 0.12, 1.5, 0, 0, 0.7, i % 2 ? 'white' : c, 0.04, 1), 0, 0.45);
  };
Object.assign(THINGS, {
  aquarium: {
    n: 'Aquarium',
    snd: 'bubble',
    open: 'tank',
    make(k, a) {
      const c = a.main('#1f8fd6');
      k.box(7.6, 0.4, 7.4, 0, 0, 0, '#dfe3e9', 0.08);
      k.at(0, 0.4, -2.1, () => {
        walls(k, 6.8, 2.7, 4, j => (j % 2 ? 'white' : c));
        k.box(7.2, 0.4, 3.1, 0, 4.8, 0, c, 0.08);
        k.studs(7, 3, 0, 5.2, 0, c);
        for (const s of [-1, 1]) win(k, s * 3.4, 1.6, 0, 1.4, 1.6, s * RIGHT);
      });
      k.at(0, 5.7, -1.9, () => {
        k.blob(1.9, 0.95, 0.85, 0, 0.95, 0, 'blue', { e: 0.85, f: 0.85, n: 20, m: 12, cut: [-0.25, 'white'] });
        k.at(
          -1.75,
          1.1,
          0,
          () => {
            k.blob(0.6, 0.28, 0.3, -0.3, 0.2, 0, 'blue', { n: 10, m: 6 });
            for (const s of [-1, 1]) k.blob(0.32, 0.1, 0.5, -0.75, 0.55, s * 0.42, 'blue', { n: 10, m: 5 });
          },
          0,
          0,
          -0.35
        );
        k.ball(0.14, 1.15, 1.1, 0.74, 'white', 8);
        k.ball(0.09, 1.17, 1.1, 0.84, INK_, 7);
        for (let i = 0; i < 3; i++) k.ball(0.13 - i * 0.02, 0.5 + (i - 1) * 0.32, 2.3 + (i % 2) * 0.3, 0, 'sky', 7);
      });
      k.at(0, 0.4, 1.45, () => {
        k.lathe(
          [
            [2.55, 0],
            [2.55, 0.5],
            [2.35, 0.55],
            [2.35, 0.4]
          ],
          'navy',
          24
        );
        k.lathe(
          [
            [2.32, 0.5],
            [1.4, 0.62],
            [0, 0.5]
          ],
          '#f4dba0',
          18
        );
        for (let i = 0; i < 5; i++) k.at(0, 0.5, 0, () => coralAt(k, a, cos(i * 1.3) * 1.45, sin(i * 1.3) * 1.45, i, 0.55, ''));
        k.lathe(
          [
            [2.5, 4],
            [2.6, 4.15],
            [2.6, 4.5],
            [2.2, 4.65],
            [0, 4.65]
          ],
          c,
          26
        );
        k.lathe(
          [
            [2.62, 4.2],
            [2.64, 4.32],
            [2.62, 4.42]
          ],
          'white',
          26
        );
        ['orange', 'yellow', 'hot', 'sky', 'purple'].forEach((q, i) =>
          a.move(
            0,
            1.2 + i * 0.52,
            0,
            g => {
              g.blob(0.12, 0.22, 0.36, 0, 0, 0, q, { n: 9, m: 6 });
              g.at(
                0,
                0,
                -0.3,
                () =>
                  g.ext(
                    [
                      [0, 0],
                      [-0.26, 0.22],
                      [-0.26, -0.22]
                    ],
                    0.06,
                    0,
                    0,
                    0,
                    q
                  ),
                -RIGHT
              );
            },
            (g, t, dt, w) => {
              const u = t * (0.5 + i * 0.09) * (i % 2 ? 1 : -1) + i * 1.3 + w * 4,
                r = 1.25 + (i % 3) * 0.3;
              g.position.set(cos(u) * r, 1.2 + i * 0.52 + sin(t + i) * 0.15, sin(u) * r);
              g.rotation.y = i % 2 ? -u : PI - u;
            }
          )
        );
        k.on('g', () =>
          k.lathe(
            [
              [2.36, 0.5],
              [2.36, 4.05]
            ],
            '#4cc0fa',
            26
          )
        );
      });
      for (const [x, z, q] of [
        [-3.1, 2.9, 'purple'],
        [3.1, 2.5, 'orange'],
        [2.8, 3.3, 'teal']
      ])
        person(k, x, 0.4, z, q, a);
      door(k, -2.5, 0.4, -0.72, 1, 2, 'navy');
      a.glow(0, 2, 2, '#6fd8ff', 8, 1);
    }
  },
  airfield: {
    n: 'Airfield',
    snd: 'whoosh',
    open: 'jump',
    make(k, a) {
      const c = a.main('red');
      k.box(7.8, 0.16, 7.8, 0, 0, 0, '#6b7383', 0.04);
      for (let i = 0; i < 4; i++) k.box(0.4, 0.05, 1.1, 1, 0.15, -3 + i * 2, 'white', 0.01);
      for (const s of [-1, 1]) k.box(0.14, 0.05, 7.4, 1 + s * 2.4, 0.15, 0, 'yellow', 0.01);
      k.at(-2.5, 0.1, -2.1, () => {
        k.lathe(
          [
            [0.95, 0],
            [0.75, 4.6]
          ],
          'white',
          12
        );
        for (const y of [1, 2.4, 3.8])
          k.lathe(
            [
              [0.95 - y * 0.043, y],
              [0.93 - y * 0.043, y + 0.5]
            ],
            c,
            12
          );
        k.lathe(
          [
            [0.75, 4.5],
            [1.35, 5.1],
            [1.35, 5.3]
          ],
          'grey',
          12
        );
        k.on('w', () =>
          k.lathe(
            [
              [1.22, 5.3],
              [1.36, 6.2]
            ],
            '#ffd15a',
            12
          )
        );
        k.lathe(
          [
            [1.5, 6.2],
            [1.45, 6.45],
            [0, 7]
          ],
          c,
          12
        );
        k.rod([0, 6.9, 0], [0, 7.8, 0], 0.05, 'steel', 5);
        k.on('b', () => k.ball(0.12, 0, 7.85, 0, 'red', 7));
      });
      k.at(1.1, 0.2, 0.3, () => plane3(k, a, c, 1), -0.35);
      k.rod([-3.2, 0, 3], [-3.2, 3.2, 3], 0.08, 'white', 6);
      a.move(
        -3.2,
        3.1,
        3,
        g => {
          for (let i = 0; i < 4; i++)
            g.at(
              0,
              0,
              i * 0.42,
              () =>
                g.lathe(
                  [
                    [0.3 - i * 0.05, 0],
                    [0.26 - i * 0.05, 0.43]
                  ],
                  i % 2 ? 'white' : 'orange',
                  9
                ),
              0,
              RIGHT
            );
        },
        (g, t) => {
          g.rotation.y = 0.7 + sin(t * 0.7) * 0.3;
          g.rotation.x = 0.1 + sin(t * 2) * 0.06;
        }
      );
      person(k, -1.6, 0.16, 2.4, 'orange', a);
      a.glow(1, 1, 0, '#cfe8ff', 6, 0.7);
    }
  },
  tower: {
    n: 'Skyscraper',
    make(k, a) {
      const c = a.main(a.pick(['#3f8fd8', '#7f7fd6', '#2fa79b', '#e07a5f'])),
        w = mix(c, 'white', 0.55);
      k.box(6.8, 0.5, 6.8, 0, 0, 0, '#cfd6e0', 0.08);
      let y = 0.5;
      [
        [5, 6.2],
        [4, 4.8],
        [2.9, 3.6]
      ].forEach(([s, h], n) => {
        k.box(s, h, s, 0, y, 0, n % 2 ? w : c, 0.14);
        const f = floor(h / 1.15);
        k.on('w', () => {
          for (let j = 0; j < f; j++)
            for (let d = 0; d < 4; d++)
              if ((j * 7 + d * 3 + n * 5 + a.i) % 6)
                k.at(0, y + 0.45 + j * 1.15, 0, () => k.box(s - 0.9, 0.62, 0.1, 0, 0, s / 2 + 0.01, '#ffd15a', 0.03), (d * PI) / 2);
        });
        k.box(s + 0.3, 0.3, s + 0.3, 0, y + h, 0, 'white', 0.08);
        y += h + 0.3;
      });
      k.studs(2, 2, 0, y, 0, 'white');
      k.cyl(0.5, 0.5, 0, y, 0, 'grey', { n: 12 });
      k.rod([0, y, 0], [0, y + 2.6, 0], 0.09, 'steel', 6);
      k.on('b', () => k.ball(0.2, 0, y + 2.7, 0, 'red', 8));
      door(k, 0, 0.5, 2.52, 1.5, 1.9, 'navy');
      for (const s of [-1, 1]) k.blob(0.5, 0.5, 0.5, s * 2.6, 0.9, 2.9, '#3f9e36', { e: 0.7, n: 9, m: 6 });
      a.glow(0, 1, 3, '#ffc45c', 7, 0.9);
    }
  },
  school: {
    n: 'School',
    snd: 'bell',
    make(k, a) {
      const c = a.main('yellow');
      k.at(0, 0, -1.4, () => {
        walls(k, 7, 3.4, 3, j => (j ? c : 'red'));
        roof(k, 7.5, 4, 1.6, 3.6, 'red', 2);
        for (const x of [-2.5, -1.2, 1.2, 2.5]) win(k, x, 1.4, 1.72, 0.9, 1.4);
        door(k, 0, 0, 1.72, 1.3, 2.1, 'blue');
        k.at(0, 3.6, 1.1, () => {
          k.box(1.9, 2, 1.5, 0, 0, 0, c, 0.08);
          k.at(
            0,
            2,
            0,
            () =>
              k.lathe(
                [
                  [1.5, 0],
                  [0, 1.5]
                ],
                'red',
                4
              ),
            PI / 4
          );
          k.tube(0.55, 0.1, 0, 1.15, 0.72, 'white', { n: 16, b: 0.03 });
          k.box(0.07, 0.4, 0.05, 0, 1.15, 0.84, 'navy', 0.01);
          k.box(0.3, 0.07, 0.05, 0.13, 1.12, 0.84, 'navy', 0.01);
        });
      });
      k.rod([3.3, 0, 1.4], [3.3, 5, 1.4], 0.07, 'white', 6);
      a.flag(3.3, 4.6, 1.4, 'orange');
      k.at(-2.3, 0, 2.4, () => {
        k.box(3, 1.3, 1.5, 0, 0.35, 0, 'orange', 0.16);
        k.on('w', () => {
          for (let i = 0; i < 4; i++) k.box(0.5, 0.5, 1.54, -1 + i * 0.66, 1, 0, '#cfeeff', 0.02);
        });
        k.box(2.9, 0.14, 1.4, 0, 1.65, 0, 'white', 0.05);
        for (const x of [-0.9, 0.9])
          for (const s of [-1, 1]) k.at(x, 0.34, s * 0.72, () => k.cyl(0.33, 0.18, 0, -0.09, 0, INK_, { n: 12 }), 0, PI / 2);
      });
      for (let i = 0; i < 4; i++)
        a.move(
          0.6 + i * 0.8,
          0,
          2.7,
          g => person(g, 0, 0, 0, CLOTHES[(i * 3 + 1) % 8], a, 0.72, 0),
          (g, t, dt, w) => {
            g.position.y = abs(sin(t * (3 + i * 0.4) + i)) * (0.22 + w * 0.6);
            g.rotation.y = sin(t + i);
          }
        );
      a.glow(0, 1, 2, '#ffd27a', 6, 0.8);
    }
  },
  fountain: {
    n: 'Fountain',
    snd: 'bubble',
    make(k, a) {
      const c = a.main('#e9e3d3');
      k.lathe(
        [
          [3.5, 0],
          [3.5, 0.75],
          [3.15, 0.8],
          [3.1, 0.4]
        ],
        c,
        26
      );
      k.lathe(
        [
          [3.12, 0.5],
          [0, 0.5]
        ],
        'sky',
        24
      );
      k.lathe(
        [
          [0.6, 0.4],
          [0.45, 1.6],
          [0.5, 1.9],
          [1.7, 2.2],
          [1.75, 2.45],
          [1.5, 2.4],
          [1.4, 2.2]
        ],
        c,
        18
      );
      k.lathe(
        [
          [1.5, 2.3],
          [0, 2.3]
        ],
        'sky',
        18
      );
      k.lathe(
        [
          [0.35, 2.2],
          [0.26, 3.3],
          [0.85, 3.5],
          [0.88, 3.7],
          [0.7, 3.6]
        ],
        c,
        14
      );
      k.on('g', () => {
        k.lathe(
          [
            [0.5, 3.7],
            [0.9, 4],
            [1.35, 3.5],
            [1.6, 2.4]
          ],
          '#9fe3ff',
          18,
          1
        );
        k.lathe(
          [
            [1.7, 2.4],
            [2.3, 2.3],
            [2.6, 1.5],
            [2.7, 0.5]
          ],
          '#9fe3ff',
          20,
          1
        );
      });
      a.move(
        0,
        0,
        0,
        g => {
          for (let i = 0; i < 10; i++) {
            const t = i * 0.628;
            g.ball(0.15, cos(t) * 2.3, 2.2, sin(t) * 2.3, 'white', 7);
            g.ball(0.12, cos(t + 0.3) * 1.25, 3.9, sin(t + 0.3) * 1.25, '#bfeaff', 6);
          }
        },
        (g, t, dt, w) => {
          g.position.y = -((t * 1.4) % 1) * 1.3 + w;
          g.rotation.y = t * 0.5;
          const s = 1 + ((t * 1.4) % 1) * 0.16;
          g.scale.set(s, 1, s);
        }
      );
      for (const [x, z, q] of [
        [-3.3, 3.3, 'hot'],
        [3.4, 3, 'blue'],
        [3.2, -3.3, 'orange']
      ])
        person(k, x, 0, z, q, a);
      a.glow(0, 1, 0, '#8fe0ff', 6, 0.9);
    }
  },
  market: {
    n: 'Market',
    snd: 'hello',
    make(k, a) {
      const F = [
        ['#f7a23b', '#e5322d'],
        ['#6cc04a', '#a4d42f'],
        ['#ffd04a', '#ff8a1f'],
        ['#e2542f', '#8b4fd8']
      ];
      [
        [-1.95, -1.7, 'red'],
        [1.95, -1.7, 'blue'],
        [-1.95, 1.9, 'green'],
        [1.95, 1.9, 'purple']
      ].forEach(([x, z, q], i) =>
        k.at(x, 0, z, () => {
          const c = a.main(q);
          k.box(3, 1, 1.3, 0, 0, 0, '#a9743f', 0.06);
          for (let j = 0; j < 12; j++) k.ball(0.24, -1.2 + (j % 6) * 0.48, 1.12 + (j > 5 ? 0.1 : 0), j > 5 ? -0.28 : 0.24, F[i][j % 2], 7);
          for (const s of [-1, 1]) for (const t of [-0.6, 0.7]) k.rod([s * 1.45, 0, t], [s * 1.45, 2.7, t], 0.07, 'white', 5);
          awning(k, 0, 2.9, -0.75, 3.2, c);
          person(k, 0, 0, -1, CLOTHES[(i * 2 + 1) % 8], a, 1, 0);
        })
      );
      for (const [x, z] of [
        [0, 0.3],
        [0.4, -3.2],
        [-0.2, 3.4]
      ])
        person(k, x, 0, z, a.pick(CLOTHES), a);
      k.box(0.6, 0.5, 0.6, 3.4, 0, 0, '#b0703c', 0.05);
      a.glow(0, 1, 0, '#ffcf7a', 6, 0.9);
    }
  },
  palace: {
    n: 'White palace',
    snd: 'magic',
    make(k, a) {
      const c = a.main('#fbf8f0'),
        d = mix(c, '#d9b98a', 0.35),
        dome = (x, y, z, r) =>
          k.at(x, y, z, () => {
            k.lathe(
              [
                [r * 0.82, 0],
                [r * 0.82, r * 0.3],
                [r, r * 0.7],
                [r * 0.86, r * 1.25],
                [r * 0.4, r * 1.7],
                [0, r * 2]
              ],
              c,
              18,
              1
            );
            k.rod([0, r * 1.95, 0], [0, r * 2.6, 0], 0.05, 'gold', 5);
            k.ball(0.1, 0, r * 2.35, 0, 'gold', 7);
          });
      k.box(7.6, 0.7, 7.6, 0, 0, 0, d, 0.08);
      k.box(4.6, 3.4, 4.6, 0, 0.7, 0, c, 0.12);
      k.box(4.9, 0.3, 4.9, 0, 4.1, 0, d, 0.06);
      for (let s = 0; s < 4; s++)
        k.at(
          0,
          0,
          0,
          () =>
            k.at(0, 0.7, 2.32, () => {
              arch(k, 1.5, 2.7, 0.3, 0.24, [d, 'white'], 7);
              k.on('w', () => k.box(1.42, 2, 0.05, 0, 0, -0.02, '#ffd9a0', 0.01));
              for (const x of [-1.65, 1.65]) k.on('w', () => k.box(0.6, 1.2, 0.06, x, 0.9, 0, '#ffd9a0', 0.02));
            }),
          (s * PI) / 2
        );
      dome(0, 4.4, 0, 1.45);
      for (const x of [-1, 1])
        for (const z of [-1, 1]) {
          dome(x * 1.75, 4.4, z * 1.75, 0.5);
          k.at(x * 3.35, 0.7, z * 3.35, () => {
            k.lathe(
              [
                [0.36, 0],
                [0.26, 5]
              ],
              c,
              10
            );
            for (const y of [1.6, 3.2, 4.8])
              k.lathe(
                [
                  [0.3, y],
                  [0.44, y + 0.12],
                  [0.44, y + 0.22],
                  [0.28, y + 0.3]
                ],
                d,
                10
              );
          });
          dome(x * 3.35, 5.75, z * 3.35, 0.34);
        }
      k.box(1.6, 0.08, 1.2, 0, 0.02, 3.95, d, 0.02);
      a.glow(0, 2, 3, '#ffe0a8', 7, 1);
    }
  },
  pool: {
    n: 'Swimming pool',
    snd: 'bubble',
    make(k, a) {
      const c = a.main('hot');
      k.box(7.6, 0.5, 7.6, 0, 0, 0, '#efe6d2', 0.08);
      k.box(5.6, 0.1, 4.6, -0.4, 0.47, 0.7, '#1e93e8', 0.02);
      k.on('g', () => k.box(5.5, 0.1, 4.5, -0.4, 0.6, 0.7, '#8fe3ff', 0.02));
      for (const [w, d, x, z] of [
        [6, 0.3, -0.4, -1.7],
        [6, 0.3, -0.4, 3.1],
        [0.3, 5, -3.3, 0.7],
        [0.3, 5, 2.5, 0.7]
      ])
        k.box(w, 0.32, d, x, 0.45, z, 'white', 0.06);
      for (let i = 0; i < 5; i++) k.ball(0.13, -2.8 + i * 1.2, 0.72, 1.6, i % 2 ? 'white' : 'red', 7);
      k.at(2.9, 0.4, -2.6, () => {
        for (const x of [-0.6, 0.6]) for (const z of [-0.6, 0.6]) k.rod([x, 0, z], [x, 3.4, z], 0.09, 'white', 6);
        k.box(1.6, 0.2, 1.6, 0, 3.3, 0, c, 0.05);
        k.at(0, 4.9, 0, () =>
          k.lathe(
            [
              [1.2, 0],
              [0, 0.9]
            ],
            ['red', 'yellow'],
            12
          )
        );
        for (let i = 0; i < 6; i++) k.rod([0.5, 0.4 + i * 0.5, -0.75], [-0.5, 0.4 + i * 0.5, -0.75], 0.05, 'steel', 4);
      });
      const P = [];
      for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        P.push([2.9 - 3.6 * t, 3.6 * (1 - t) ** 1.3 + 0.75, -2.6 + sin(t * PI) * 1.2 + t * 1.6]);
      }
      k.pipe(P, 0.42, c, 8);
      k.pipe(
        P.map(p => [p[0], p[1] + 0.16, p[2]]),
        0.34,
        'sky',
        8
      );
      [
        ['yellow', -1.8, 0.2],
        ['lime', 0.2, 1.9],
        ['purple', 1.3, 0.4]
      ].forEach(([q, x, z], i) =>
        a.move(
          x,
          0.62,
          z,
          g => {
            g.at(0, 0.06, 0, () => g.ring(0.42, 0.16, 0, 0, 0, [q, 'white'], { n: 12, m: 7 }), 0, RIGHT);
            person(g, 0, -0.35, 0, CLOTHES[i * 2], a, 0.8, 0);
          },
          (g, t, dt, w) => {
            g.position.y = 0.62 + sin(t * 1.6 + i * 2) * 0.06 + w * abs(sin(t * 8 + i));
            g.rotation.y = t * 0.3 * (i % 2 ? 1 : -1);
            g.position.x = x + sin(t * 0.4 + i) * 0.4;
          }
        )
      );
      k.at(-3, 0.5, -2.9, () => {
        k.rod([0, 0, 0], [0, 2.4, 0], 0.06, 'white', 5);
        k.at(0, 2.2, 0, () =>
          k.lathe(
            [
              [1.4, 0],
              [0, 0.7]
            ],
            ['red', 'white'],
            12
          )
        );
      });
      a.glow(-0.4, 1, 0.7, '#7fe3ff', 6, 1);
    }
  },
  robot: {
    n: 'Giant robot',
    snd: 'beep',
    make(k, a) {
      const c = a.main('#4a78d8'),
        d = mix(c, 'black', 0.25),
        w = 'white';
      k.lathe(
        [
          [3.3, 0],
          [3.2, 0.3],
          [0, 0.3]
        ],
        '#cfd6e0',
        24
      );
      for (const s of [-1, 1]) {
        k.box(1.35, 0.7, 1.9, s * 1, 0.3, 0.2, d, 0.14);
        k.box(0.9, 1.7, 1, s * 1, 1, 0, w, 0.12);
        k.box(1.15, 0.5, 1.25, s * 1, 1.7, 0, c, 0.1);
      }
      k.box(3.4, 2.6, 2, 0, 2.7, 0, c, 0.3);
      k.box(2.2, 1.3, 0.3, 0, 3.4, 0.95, w, 0.1);
      k.on('t', () => {
        for (let i = 0; i < 6; i++) {
          k.ph = i * 1.3;
          k.ball(0.16, -0.75 + (i % 3) * 0.75, 3.72 + (i > 2 ? 0.55 : 0), 1.14, RAINBOW[i], 7);
        }
      });
      k.box(1, 0.3, 1, 0, 5.3, 0, 'grey', 0.06);
      a.move(
        0,
        5.6,
        0,
        g => {
          g.box(2.3, 1.7, 1.8, 0, 0, 0, w, 0.32);
          g.box(1.9, 0.8, 0.2, 0, 0.6, 0.86, INK_, 0.1);
          g.on('b', () => {
            for (const s of [-1, 1]) g.ball(0.26, s * 0.45, 1, 0.95, '#7ff0ff', 9);
          });
          g.ring(0.36, 0.05, 0, 0.42, 0.93, 'red', { a0: PI * 1.1, a1: PI * 1.9, n: 10, m: 5 });
          for (const s of [-1, 1]) {
            g.at(s * 1.2, 0.85, 0, () => g.tube(0.32, 0.3, 0, 0, -0.1, c, { n: 12 }), s * RIGHT);
            g.rod([s * 0.6, 1.7, 0], [s * 0.8, 2.4, 0], 0.07, 'steel', 5);
            g.on('b', () => g.ball(0.15, s * 0.8, 2.45, 0, 'yellow', 7));
          }
        },
        (g, t, dt, w2) => {
          g.rotation.y = sin(t * 0.6) * 0.5 + w2 * 6;
          g.position.y = 5.6 + abs(sin(t * 1.2)) * 0.06;
        }
      );
      for (const s of [-1, 1])
        a.move(
          s * 2,
          4.9,
          0,
          g => {
            g.ball(0.6, 0, 0, 0, w, 12);
            g.box(0.75, 1.7, 0.8, s * 0.3, -1.9, 0, c, 0.14);
            g.box(0.95, 0.8, 1, s * 0.3, -2.7, 0, d, 0.16);
          },
          (g, t) => {
            g.rotation.z = s > 0 ? 2.3 + sin(t * 4) * 0.3 : -0.12 + sin(t * 1.2) * 0.06;
          }
        );
      a.glow(0, 2, 1.5, '#7ff0ff', 6, 0.9);
    }
  },
  turbine: {
    n: 'Wind power',
    snd: 'whoosh',
    make(k, a) {
      [
        [-1.8, -1.5, 1],
        [1.9, 1.4, 0.82]
      ].forEach(([x, z, s], n) =>
        k.at(
          x,
          0,
          z,
          () => {
            k.lathe(
              [
                [0.9, 0],
                [0.9, 0.3],
                [0.42, 0.35],
                [0.24, 9]
              ],
              a.main('white'),
              12
            );
            k.box(0.6, 0.6, 1.5, 0, 8.8, 0.1, 'white', 0.14);
            a.move(
              0,
              9.1,
              1,
              g => {
                g.ball(0.32, 0, 0, 0, 'red', 10);
                for (let i = 0; i < 3; i++)
                  g.at(
                    0,
                    0,
                    0,
                    () => {
                      g.ext(
                        [
                          [-0.14, 0.2],
                          [0.2, 0.2],
                          [0.26, 1.2],
                          [0.06, 3.8],
                          [-0.06, 3.8]
                        ],
                        0.1,
                        0,
                        0,
                        0,
                        'white'
                      );
                      g.box(0.2, 0.5, 0.12, 0.02, 3, 0, 'red', 0.02);
                    },
                    0,
                    0,
                    (i * 2 * PI) / 3
                  );
              },
              (g, t, dt, w) => {
                g.rotation.z += dt * (1.5 + n * 0.5 + w * 14);
              }
            );
          },
          0,
          0,
          0,
          s
        )
      );
      for (let i = 0; i < 4; i++) k.blob(0.45, 0.35, 0.42, a.r() * 6 - 3, 0.18, a.r() * 6 - 3, '#5fb03a', { e: 0.7, n: 8, m: 5 });
    }
  },
  jungle: {
    n: 'Jungle',
    snd: 'roar',
    make(k, a) {
      const g1 = a.main('#1f8a45');
      for (const [x, z, h, r] of [
        [-1.9, -1.9, 5.4, 2.1],
        [2, -0.8, 4.5, 1.9],
        [-0.6, 2, 3.7, 1.6]
      ])
        k.at(x, 0, z, () => {
          k.lathe(
            [
              [0.7, 0],
              [0.38, 0.8],
              [0.32, h]
            ],
            '#7a5232',
            9
          );
          for (let i = 0; i < 4; i++)
            k.at(
              0,
              0.1,
              0,
              () =>
                k.ext(
                  [
                    [0, 0],
                    [1, 0],
                    [0.2, 1.1]
                  ],
                  0.16,
                  0,
                  0,
                  0,
                  '#7a5232'
                ),
              i * 1.6
            );
          for (let i = 0; i < 5; i++) {
            const t = i * 1.26;
            k.blob(
              r * 0.62,
              r * 0.36,
              r * 0.62,
              cos(t) * r * 0.5,
              h + (i % 2) * 0.5,
              sin(t) * r * 0.5,
              i % 2 ? g1 : mix(g1, 'lime', 0.35),
              { e: 0.8, n: 12, m: 7 }
            );
          }
          k.blob(r * 0.7, r * 0.42, r * 0.7, 0, h + 0.9, 0, mix(g1, 'lime', 0.2), { e: 0.8, n: 12, m: 7 });
          for (let i = 0; i < 3; i++) {
            const t = i * 2.1 + x;
            k.rod([cos(t) * r * 0.7, h, sin(t) * r * 0.7], [cos(t) * r * 0.72, h - 1.6 - i * 0.5, sin(t) * r * 0.72], 0.05, '#6cae3a', 4);
          }
        });
      palmTree(k, a, 2.6, 2.6, 0.8);
      for (let i = 0; i < 9; i++) {
        const x = a.r() * 7 - 3.5,
          z = a.r() * 7 - 3.5;
        for (let j = 0; j < 5; j++)
          k.at(
            x,
            0.05,
            z,
            () => k.at(0, 0, 0, () => k.blob(0.13, 0.04, 0.55, 0, 0, 0.5, j % 2 ? '#2fae52' : '#59c23f', { n: 7, m: 4 }), 0, -0.7),
            j * 1.26 + i
          );
      }
      sub(
        a,
        a.move(
          0,
          6,
          0,
          () => {},
          (g, t) => {
            const u = t * 0.5;
            g.position.set(cos(u) * 2.6, 6.6 + sin(t) * 0.4, sin(u) * 2.6);
            g.rotation.y = -u;
          }
        ),
        (k, b) => flyer(k, b, 'red', 'yellow')
      );
    }
  },
  deer: {
    n: 'Deer',
    make(k, a) {
      k.blob(1.4, 0.3, 1.1, 2.2, 0.05, -2.2, '#5fb03a', { n: 12, m: 6 });
      [
        ['deer', -1.6, -1, 0.6, 1],
        ['deer', 1.5, 0.9, -2, 0.9],
        ['rabbit', -2.2, 2.4, 1.2, 1],
        ['rabbit', 0.1, 2.9, -0.7, 0.85]
      ].forEach(([b, x, z, r, s], i) =>
        a.move(
          x,
          0,
          z,
          g => beast(g, { ...a, seed: i }, b, 1),
          (g, t, dt, w) => {
            g.position.y = b == 'rabbit' ? max(0, sin(t * 3 + i * 2)) * 0.3 : w * abs(sin(t * 9 + i));
            g.rotation.y = r + sin(t * 0.5 + i) * 0.4;
          },
          s,
          r
        )
      );
      for (let i = 0; i < 4; i++) flower(k, a, a.r() * 6 - 3, a.r() * 6 - 3, a.pick(['red', 'white', 'yellow']));
    }
  },
  tigers: {
    n: 'Tiger rock',
    snd: 'roar',
    make(k, a) {
      const q = a.th.rock;
      for (const [x, z, w, h, d] of [
        [-1, -1.4, 4.4, 1.5, 3.4],
        [-1.7, -2, 2.8, 1.4, 2],
        [2.1, 1.8, 1.8, 0.9, 1.5]
      ])
        k.blob(w / 2, h, d / 2, x, x < -1.5 ? 1.2 : 0, z, a.pick(q), { e: 0.5, f: 0.6, n: 12, m: 8 });
      a.move(
        -0.8,
        1.36,
        -0.7,
        g => beast(g, { ...a, seed: 2 }, 'tiger', 1),
        (g, t, dt, w) => {
          g.rotation.y = 0.7 + sin(t * 0.4) * 0.25;
          g.position.y = 1.36 + w * abs(sin(t * 8)) * 0.8;
        }
      );
      a.move(
        1.4,
        0,
        2.6,
        g => beast(g, { ...a, seed: 5 }, 'tiger', 1),
        (g, t) => {
          g.rotation.y = -2.2 + sin(t * 0.5 + 1) * 0.3;
        },
        0.6
      );
      palmTree(k, a, 2.6, -2.4, 0.85);
      for (let i = 0; i < 6; i++)
        k.at(a.r() * 6 - 3, 0, 1 + a.r() * 2.4, () => {
          for (let j = 0; j < 4; j++) k.rod([0, 0, 0], [cos(j * 1.6) * 0.25, 0.9 + a.r() * 0.5, sin(j * 1.6) * 0.25], 0.05, '#8fbf3f', 4);
        });
    }
  },
  elephant: {
    n: 'Elephants',
    make(k, a) {
      const c = a.main('#93a1b3'),
        d = mix(c, 'white', 0.25),
        one = g => {
          for (const x of [-0.62, 0.62])
            for (const z of [-0.95, 0.95]) {
              g.cyl(0.36, 1.5, x, 0, z, c, { n: 10 });
              for (const s of [-1, 0, 1]) g.ball(0.09, x + s * 0.15, 0.1, z + 0.33, 'white', 5);
            }
          g.blob(1.15, 1.1, 1.65, 0, 2.2, 0, c, { e: 0.85, f: 0.85, n: 18, m: 12 });
          g.blob(0.82, 0.82, 0.75, 0, 2.9, 1.6, c, { e: 0.9, n: 16, m: 10 });
          for (const s of [-1, 1]) {
            g.blob(0.14, 0.78, 0.68, s * 0.95, 2.9, 1.25, d, { n: 14, m: 9 });
            g.ball(0.1, s * 0.42, 3.15, 2.2, '#181a22', 7);
            g.at(
              s * 0.35,
              2.4,
              2.1,
              () =>
                g.lathe(
                  [
                    [0.1, 0],
                    [0.08, 0.4],
                    [0, 0.75]
                  ],
                  'cream',
                  7,
                  1
                ),
              0,
              1.25
            );
          }
          g.rod([0, 2.4, -1.55], [0, 1.5, -1.8], 0.06, c, 5);
        };
      sub(
        a,
        a.move(
          -1,
          0,
          -0.7,
          g => {
            one(g);
          },
          (g, t, dt, w) => {
            g.rotation.y = 0.5 + sin(t * 0.4) * 0.15;
            g.position.y = w * abs(sin(t * 7)) * 0.5;
          }
        ),
        (k, b) =>
          b.move(
            0,
            2.7,
            2.1,
            g => {
              g.pipe(
                [
                  [0, 0, 0],
                  [0, -0.5, 0.3],
                  [0, -1.1, 0.35],
                  [0, -1.6, 0.55],
                  [0, -1.7, 0.85]
                ],
                0.2,
                c,
                8
              );
            },
            (g, t) => {
              g.rotation.x = -0.3 - max(0, sin(t * 0.8)) * 0.9;
            }
          )
      );
      a.move(
        2,
        0,
        1.7,
        g => {
          one(g);
          g.pipe(
            [
              [0, 2.7, 2.2],
              [0, 2, 2.5],
              [0, 1.4, 2.4],
              [0, 1.1, 2.7]
            ],
            0.18,
            c,
            7
          );
        },
        (g, t) => {
          g.rotation.y = -1.9 + sin(t * 0.7) * 0.25;
        },
        0.5
      );
      palmTree(k, a, -2.8, 2.7, 0.7);
    }
  },
  pier: {
    n: 'Fishing pier',
    water: 1,
    snd: 'bubble',
    open: 'fishing',
    make(k, a) {
      const c = a.main('#b9824c');
      for (let i = 0; i < 9; i++) k.box(2.6, 0.22, 0.8, 0, 0.1, -3.6 + i * 0.86, i % 2 ? c : mix(c, 'white', 0.12), 0.04, 1);
      k.box(5.4, 0.22, 2.4, 0, 0.1, 2.6, mix(c, 'black', 0.08), 0.05, 1);
      for (const [x, z] of [
        [-1.1, -3],
        [1.1, -3],
        [-1.1, 0],
        [1.1, 0],
        [-2.5, 1.6],
        [2.5, 1.6],
        [-2.5, 3.6],
        [2.5, 3.6]
      ])
        k.cyl(0.18, 3, x, -2.4, z, '#7a5232', { n: 8 });
      for (const x of [-2.5, 2.5]) {
        k.cyl(0.1, 1.2, x, 0.3, 3.6, 'white', { n: 6 });
        k.on('b', () => k.ball(0.16, x, 1.55, 3.6, '#ffe08a', 7));
      }
      person(k, -1.4, 0.32, 2.9, 'orange', a, 1, 0);
      person(k, 1.4, 0.32, 2.7, 'teal', a, 0.8, 0.2);
      for (const [x, l] of [
        [-1.4, 3],
        [1.4, 2.2]
      ]) {
        k.rod([x + 0.25, 1.1, 3.1], [x + 0.3, 2.5, 3.1 + l * 0.6], 0.05, 'brown', 5);
        a.move(
          x + 0.3,
          2.5,
          3.1 + l * 0.6,
          g => {
            g.rod([0, 0, 0], [0, -3, 0.2], 0.018, 'white', 3);
            g.ball(0.14, 0, -3.05, 0.2, 'red', 8);
          },
          (g, t) => {
            g.rotation.x = sin(t * 1.5 + x) * 0.06;
          }
        );
      }
      k.cyl(0.34, 0.5, 0, 0.32, 3, 'blue', { n: 10 });
      k.blob(0.1, 0.18, 0.3, 0.05, 0.9, 3, 'orange', { n: 7, m: 5 });
      a.glow(0, 1, 3, '#ffe08a', 5, 0.8);
    }
  },

  /* the city under the sea */
  bubble: {
    n: 'Bubble house',
    deep: 1,
    tall: 6.6,
    snd: 'bubble',
    make(k, a) {
      const c = a.main(a.pick(['hot', 'orange', 'teal', 'yellow', 'purple']));
      k.cyl(2.9, 0.4, 0, 0, 0, 'slate', { n: 22 });
      for (let i = 0; i < 4; i++) k.at(0, 0.4, 0, () => k.rod([2, 0, 0], [2.3, 1, 0], 0.22, 'white', 7), (i * PI) / 2 + 0.8);
      k.lathe(
        [
          [2.4, 1.3],
          [3, 1.4],
          [3, 1.9],
          [2.7, 2]
        ],
        c,
        26
      );
      k.lathe(
        [
          [2.75, 1.95],
          [0, 1.95]
        ],
        '#e9d6ae',
        20
      );
      k.at(-0.2, 1.95, -0.5, () => {
        k.box(2.2, 1.6, 1.8, 0, 0, 0, 'cream', 0.08);
        roof(k, 2.5, 2, 1.1, 1.6, c, 2);
        door(k, 0.5, 0, 0.9, 0.6, 1.1, 'blue');
        k.on('w', () => k.box(0.6, 0.6, 0.08, -0.5, 0.6, 0.92, '#ffd15a', 0.02));
      });
      person(k, 1.5, 1.95, 1, 'red', a, 0.85);
      k.at(-1.7, 1.95, 1.1, () => {
        k.cyl(0.1, 0.6, 0, 0, 0, 'brown', { n: 6 });
        k.ball(0.42, 0, 0.95, 0, 'green', 9);
      });
      k.on('v', () =>
        k.lathe(
          [
            [2.8, 1.95],
            [2.85, 3],
            [2.5, 4.4],
            [1.5, 5.5],
            [0, 5.9]
          ],
          '#d9f6ff',
          26,
          1
        )
      );
      k.lathe(
        [
          [0.4, 5.75],
          [0.45, 6],
          [0.2, 6.3],
          [0, 6.3]
        ],
        c,
        12
      );
      k.at(0, 0.4, 2.6, () => {
        k.tube(0.75, 0.9, 0, 0.9, 0, 'white', { n: 16 });
        k.on('b', () => k.at(0, 0.9, 0.92, () => k.ring(0.6, 0.08, 0, 0, 0, '#8fe9ff', { n: 14, m: 5 })));
        k.tube(0.5, 0.1, 0, 0.9, 0.86, 'navy', { n: 14, b: 0.03 });
      });
      for (let i = 0; i < 4; i++) coralAt(k, a, cos(i * 1.7 + 0.9) * 3.4, sin(i * 1.7 + 0.9) * 3.4, i, 0.6, '');
      a.glow(0, 3, 0, '#ffd27a', 5, 1);
    }
  },
  seatower: {
    n: 'Sea tower',
    deep: 1,
    tall: 10,
    snd: 'bubble',
    make(k, a) {
      const c = a.main(a.pick(['#2fb3c9', '#8b6fe0', '#ff8f6b', '#4fbf8a'])),
        d = mix(c, 'white', 0.5);
      k.cyl(3, 0.4, 0, 0, 0, 'slate', { n: 22 });
      let y = 0.4;
      [
        [2.5, 2.2],
        [2.15, 2.1],
        [1.8, 1.9],
        [1.35, 1.6]
      ].forEach(([r, h], n) => {
        k.at(0, y, 0, () =>
          k.lathe(
            [
              [r * 0.82, 0],
              [r, h * 0.3],
              [r * 0.95, h * 0.75],
              [r * 0.72, h]
            ],
            n % 2 ? d : c,
            20,
            1
          )
        );
        k.at(0, y + h - 0.1, 0, () => k.ring(r * 0.78, 0.13, 0, 0, 0, 'white', { n: 20, m: 6 }), 0, RIGHT);
        k.on('w', () => {
          const m = n < 2 ? 8 : 6;
          for (let i = 0; i < m; i++)
            k.at(0, y + h * 0.5, 0, () => k.tube(0.29, 0.12, 0, 0, r * 0.92, '#ffd15a', { n: 12, b: 0.03 }), (i / m) * 2 * PI + n);
        });
        y += h - 0.05;
      });
      k.at(0, y, 0, () => {
        k.lathe(
          [
            [0.5, 0],
            [0.3, 0.7],
            [0, 1.2]
          ],
          'gold',
          12,
          1
        );
      });
      k.on('b', () => k.ball(0.24, 0, y + 1.25, 0, '#8fe9ff', 9));
      door(k, 0, 0.4, 2.35, 1, 1.3, 'navy');
      for (const s of [-1, 1])
        k.at(s * 2.1, 0.4, 2.4, () => {
          k.cyl(0.1, 1.2, 0, 0, 0, 'white', { n: 6 });
          k.on('b', () => k.ball(0.22, 0, 1.35, 0, '#8fe9ff', 8));
        });
      for (let i = 0; i < 4; i++) coralAt(k, a, cos(i * 1.4 + 2.2) * 3.3, sin(i * 1.4 + 2.2) * 3.3, i + 1, 0.7, '');
      a.glow(0, 4, 0, '#8fe9ff', 5, 1);
    }
  },
  seapark: {
    n: 'Glass park',
    deep: 1,
    tall: 7.4,
    snd: 'magic',
    make(k, a) {
      const c = a.main('#1f6fe5');
      k.lathe(
        [
          [3.6, 0],
          [3.7, 0.3],
          [3.6, 0.8],
          [3.3, 0.9]
        ],
        c,
        30
      );
      k.lathe(
        [
          [3.35, 0.8],
          [0, 0.8]
        ],
        '#6cc24e',
        24
      );
      k.lathe(
        [
          [1, 0.84],
          [0, 0.9]
        ],
        'sky',
        16
      );
      for (let i = 0; i < 5; i++) {
        const t = i * 1.26 + 0.4;
        k.at(cos(t) * 2.3, 0.8, sin(t) * 2.3, () => {
          k.cyl(0.12, 0.9, 0, 0, 0, 'brown', { n: 6 });
          k.ball(0.62, 0, 1.4, 0, i % 2 ? '#4db53d' : '#ff97c1', 10);
        });
      }
      for (let i = 0; i < 4; i++)
        a.move(
          0,
          0.8,
          0,
          g => person(g, 0, 0, 0, CLOTHES[i * 2 + 1], a, 0.8, 0),
          (g, t) => {
            const u = t * 0.3 * (i % 2 ? 1 : -1) + i * 1.57;
            g.position.set(cos(u) * 1.55, 0.8 + abs(sin(t * 6 + i)) * 0.06, sin(u) * 1.55);
            g.rotation.y = i % 2 ? -u : PI - u;
          }
        );
      a.move(
        0,
        0.9,
        0,
        g => duck(g, 'white', 0.7),
        (g, t) => {
          g.rotation.y = -t * 0.6;
          g.position.set(cos(t * 0.6) * 0.5, 0.88, sin(t * 0.6) * 0.5);
        }
      );
      k.on('v', () =>
        k.lathe(
          [
            [3.4, 0.85],
            [3.45, 2],
            [3.1, 3.8],
            [2.2, 5.5],
            [1, 6.5],
            [0, 6.8]
          ],
          '#d9f6ff',
          30,
          1
        )
      );
      for (let i = 0; i < 6; i++)
        k.at(
          0,
          0,
          0,
          () =>
            k.pipe(
              [
                [3.42, 0.85, 0],
                [3.47, 2, 0],
                [3.12, 3.8, 0],
                [2.22, 5.5, 0],
                [1, 6.5, 0],
                [0, 6.82, 0]
              ],
              0.07,
              'white',
              5
            ),
          (i * PI) / 3
        );
      k.cyl(0.5, 0.5, 0, 6.7, 0, c, { n: 12 });
      a.glow(0, 3, 0, '#c9ffd0', 6, 1);
    }
  },
  seacastle: {
    n: 'Coral castle',
    deep: 1,
    tall: 9.4,
    snd: 'magic',
    make(k, a) {
      const c = a.main('#ff8fb8'),
        d = mix(c, 'white', 0.45),
        T = (x, z, h, r) =>
          k.at(x, 0, z, () => {
            k.lathe(
              [
                [r * 1.15, 0],
                [r, 0.5],
                [r * 0.9, h],
                [r * 1.15, h + 0.25],
                [r * 1.15, h + 0.55]
              ],
              c,
              14
            );
            k.at(0, h + 0.5, 0, () => {
              k.lathe(
                [
                  [r * 1.2, 0],
                  [r * 0.9, 0.9],
                  [r * 0.4, 1.8],
                  [0, 2.6]
                ],
                ['hot', 'white'],
                14
              );
              k.ball(0.2, 0, 2.7, 0, 'white', 8);
            });
            k.on('w', () => {
              for (let i = 0; i < 3; i++) k.at(0, h * 0.62, 0, () => k.box(0.34, 0.7, 0.1, 0, 0, r * 0.93, '#ffd9f0', 0.05), i * 2.1);
            });
          });
      k.box(6.8, 0.5, 6.4, 0, 0, 0, '#e9d6ae', 0.1);
      k.box(4, 3, 3.4, 0, 0.5, 0, d, 0.16);
      T(-2.3, -1.7, 4.6, 0.85);
      T(2.3, -1.7, 5.4, 0.9);
      T(-2.3, 1.8, 3.4, 0.75);
      T(2.3, 1.8, 3.6, 0.75);
      T(0, -0.4, 5.6, 1.1);
      k.at(0, 0.5, 1.75, () => {
        arch(k, 1.3, 2, 0.35, 0.4, ['white', 'hot'], 7);
        k.box(1.25, 1.9, 0.06, 0, 0, -0.1, '#7a3b63', 0.01);
      });
      for (let i = 0; i < 5; i++)
        k.at(
          0,
          3.5,
          1.75,
          () =>
            k.lathe(
              [
                [0.2, 0],
                [0.75, 0.55],
                [0.6, 0.75],
                [0, 0.5]
              ],
              d,
              8,
              1
            ),
          0,
          PI / 2 - 0.2 + (i - 2) * 0,
          (i - 2) * 0.5
        );
      for (let i = 0; i < 5; i++) coralAt(k, a, cos(i * 1.26) * 3.5, sin(i * 1.26) * 3.4, i, 0.6, '');
      a.glow(0, 3, 1, '#ff9fd0', 6, 1);
    }
  },
  seafarm: {
    n: 'Sea farm',
    deep: 1,
    tall: 4,
    snd: 'bubble',
    make(k, a) {
      k.box(7, 0.4, 7, 0, 0, 0, '#b98a52', 0.1);
      for (let r = 0; r < 4; r++) {
        const x = -2.6 + r * 1.75,
          c = a.main(['#2f9147', '#e0567a', '#5fb03a', '#f2a13a'][r]);
        for (let i = 0; i < 6; i++)
          a.move(
            x,
            0.4,
            -2.6 + i * 1.05,
            g => {
              if (r % 2) {
                g.cyl(0.08, 0.9, 0, 0, 0, '#3fa35c', { n: 5 });
                g.ball(0.34, 0, 1.1, 0, c, 8);
              } else {
                g.pipe(
                  [
                    [0, 0, 0],
                    [0.12, 0.7, 0],
                    [-0.1, 1.4, 0],
                    [0.08, 2.1, 0]
                  ],
                  0.08,
                  c,
                  5
                );
                for (let j = 1; j < 4; j++) for (const s of [-1, 1]) g.blob(0.3, 0.07, 0.13, s * 0.28, j * 0.55, 0, c, { n: 7, m: 4 });
              }
            },
            (g, t) => {
              g.rotation.z = sin(t * 1.1 + i + r) * 0.14;
            }
          );
      }
      a.move(
        -0.9,
        1.6,
        0,
        g => {
          g.blob(0.55, 0.5, 0.7, 0, 0, 0, 'yellow', { e: 0.6, n: 12, m: 8 });
          g.on('w', () => g.blob(0.36, 0.28, 0.14, 0, 0.06, 0.62, '#9fe8ff', { n: 10, m: 6 }));
          for (const s of [-1, 1]) {
            g.rod([s * 0.4, -0.3, 0.3], [s * 0.45, -0.9, 0.6], 0.07, 'steel', 5);
            g.ball(0.12, s * 0.45, -0.95, 0.62, 'red', 7);
          }
          g.box(0.9, 0.06, 0.16, 0, 0.56, 0, 'steel', 0.02);
        },
        (g, t) => {
          g.position.set([-0.9, 0.85, 2.6][((t / 9) | 0) % 3], 2.4 + sin(t * 1.4) * 0.12, sin(t * 0.7) * 2.6);
          g.rotation.y = cos(t * 0.7) > 0 ? 0 : PI;
        }
      );
      k.box(1, 0.7, 0.9, 3, 0.4, 3, '#a9743f', 0.06);
      for (let i = 0; i < 4; i++) k.ball(0.2, 2.8 + (i % 2) * 0.4, 1.2, 2.8 + (i >> 1) * 0.35, 'orange', 7);
    }
  },
  seadock: {
    n: 'Submarine dock',
    deep: 1,
    tall: 5.6,
    snd: 'bell',
    open: 'sub',
    make(k, a) {
      const c = a.main('#5d6f8a');
      k.box(7, 0.5, 7, 0, 0, 0, 'slate', 0.1);
      for (const s of [-1, 1]) k.box(1, 0.1, 6.6, s * 2.6, 0.5, 0, 'yellow', 0.02);
      k.at(0, 0.5, -0.8, () => {
        const n = 9;
        for (let i = 0; i < n; i++) {
          const p = (PI * i) / n,
            q = (PI * (i + 1)) / n;
          k.ext(
            [
              [3.2 * cos(p), 4.4 * sin(p)],
              [3.45 * cos(p), 4.65 * sin(p)],
              [3.45 * cos(q), 4.65 * sin(q)],
              [3.2 * cos(q), 4.4 * sin(q)]
            ],
            4.6,
            0,
            0,
            0,
            i % 2 ? c : mix(c, 'white', 0.25)
          );
        }
        k.box(6.4, 3, 0.2, 0, 0, -2.2, mix(c, 'black', 0.3), 0.02);
      });
      k.on('b', () => {
        for (let i = 0; i < 4; i++) for (const s of [-1, 1]) k.box(0.24, 0.1, 0.5, s * 1.9, 0.52, -2.6 + i * 1.8, '#8fe9ff', 0.03);
      });
      a.move(
        0,
        2.2,
        0,
        g => {
          g.blob(0.95, 0.9, 1.9, 0, 0, 0, 'yellow', { e: 0.75, f: 0.8, n: 18, m: 12, cut: [-0.4, 'white'] });
          g.box(0.8, 0.8, 1, 0, 0.7, -0.1, 'yellow', 0.18);
          g.pipe(
            [
              [0, 1.4, -0.1],
              [0, 1.95, -0.1],
              [0, 2, 0.25]
            ],
            0.08,
            'red',
            6
          );
          g.on('w', () => {
            for (const s of [-1, 1])
              for (const z of [-0.7, 0, 0.7])
                g.at(s * 0.9, 0.1, z, () => g.tube(0.2, 0.1, 0, 0, 0, '#9fe8ff', { n: 12, b: 0.02 }), s * RIGHT);
            g.blob(0.5, 0.42, 0.24, 0, 0.08, 1.72, '#9fe8ff', { n: 14, m: 7 });
          });
          g.box(0.8, 0.1, 0.5, 0, -0.1, -1.8, 'red', 0.04, 1);
          g.box(0.1, 0.8, 0.5, 0, -0.4, -1.8, 'red', 0.04, 1);
        },
        (g, t, dt, w) => {
          g.position.y = 2.1 + sin(t * 0.9) * 0.28 + w * 2;
          g.position.z = 0.9 + sin(t * 0.35) * 0.9;
        }
      );
      a.glow(0, 2, 1, '#8fe9ff', 6, 1);
    }
  },
  clam: {
    n: 'Pearl shell',
    deep: 1,
    tall: 3,
    snd: 'magic',
    make(k, a) {
      const c = a.main('#9b6fe0'),
        d = mix(c, 'white', 0.45),
        half = g => {
          for (let i = -3; i <= 3; i++)
            g.at(0, 0, 0, () => g.blob(0.42, 0.34, 1.55 - abs(i) * 0.12, 0, 0, 1.35, i % 2 ? c : d, { n: 10, m: 7 }), i * 0.3);
        };
      k.blob(2.2, 0.5, 1.9, 0, 0.1, 0, '#8d94a8', { e: 0.6, n: 14, m: 6 });
      k.at(0, 0.75, -1.3, () => {
        half(k);
        k.blob(1.5, 0.16, 1.2, 0, 0.32, 1.3, '#ffb9d5', { n: 14, m: 6 });
      });
      a.move(
        0,
        1,
        -1.35,
        g => {
          g.at(0, 0, 0, () => half(g), 0, 0, PI);
        },
        (g, t, dt, w) => {
          g.rotation.x = -0.55 - (sin(t * 0.7) * 0.5 + 0.5) * 0.45 - w;
        }
      );
      a.move(
        0,
        1.4,
        0.1,
        g => {
          g.ball(0.58, 0, 0.15, 0, 'white', 16);
        },
        (g, t) => {
          g.position.y = 1.38 + sin(t * 2) * 0.03;
        }
      );
      for (let i = 0; i < 6; i++) coralAt(k, a, cos(i) * 3.1, sin(i) * 3.1, i, 0.7, '');
      a.glow(0, 2, 0.3, '#ffe0f5', 5, 1.1);
    }
  },
  statue: {
    n: 'Sea king',
    deep: 1,
    tall: 8,
    snd: 'magic',
    make(k, a) {
      const c = a.main('#a9c2bd'),
        d = mix(c, '#4d7f77', 0.35);
      k.box(4.6, 0.6, 4.6, 0, 0, 0, d, 0.1);
      k.box(3.4, 0.9, 3.4, 0, 0.6, 0, c, 0.1);
      k.at(0, 1.5, 0, () => {
        k.lathe(
          [
            [1.1, 0],
            [0.95, 1.2],
            [0.8, 2.2],
            [1.05, 3.2],
            [0.5, 3.8]
          ],
          c,
          14,
          1
        );
        for (const s of [-1, 1]) k.rod([s * 0.95, 3.1, 0], [s * 1.5, 1.9, 0.5], 0.28, c, 8);
        k.ball(0.68, 0, 4.4, 0, c, 14);
        k.at(0, 4.15, 0.42, () =>
          k.lathe(
            [
              [0.5, 0],
              [0.4, -0.7],
              [0, -1.3]
            ],
            d,
            10,
            1
          )
        );
        for (const s of [-1, 1]) k.ball(0.1, s * 0.24, 4.55, 0.6, INK_, 6);
        k.at(0, 4.85, 0, () => {
          k.lathe(
            [
              [0.62, 0],
              [0.66, 0.35]
            ],
            'gold',
            12
          );
          for (let i = 0; i < 6; i++)
            k.at(cos(i * 1.05) * 0.62, 0.3, sin(i * 1.05) * 0.62, () =>
              k.lathe(
                [
                  [0.13, 0],
                  [0, 0.4]
                ],
                'gold',
                5
              )
            );
        });
        k.rod([1.55, 0.1, 0.55], [1.55, 5.6, 0.55], 0.11, 'gold', 7);
        for (const x of [-0.45, 0, 0.45]) k.rod([1.55 + x, 5.2, 0.55], [1.55 + x, 6.4, 0.55], 0.09, 'gold', 6);
        k.rod([1.1, 5.2, 0.55], [2, 5.2, 0.55], 0.09, 'gold', 6);
      });
      for (let i = 0; i < 5; i++) coralAt(k, a, cos(i * 1.26 + 0.4) * 3, sin(i * 1.26 + 0.4) * 3, i, 0.8, '');
      a.glow(0, 3, 1, '#ffe08a', 4, 0.8);
    }
  },
  vent: {
    n: 'Bubble hill',
    deep: 1,
    tall: 4,
    snd: 'bubble',
    make(k, a) {
      for (const [x, z, s] of [
        [0, 0, 1.2],
        [-1.9, 1.5, 0.7],
        [1.8, 1.4, 0.8]
      ])
        k.at(
          x,
          0,
          z,
          () => {
            k.lathe(
              [
                [1.5, 0],
                [1.1, 1],
                [0.7, 2.2],
                [0.8, 2.5],
                [0.5, 2.4]
              ],
              a.pick(a.th.rock),
              12,
              1
            );
            k.on('b', () =>
              k.lathe(
                [
                  [0.55, 2.42],
                  [0, 2.3]
                ],
                'orange',
                10
              )
            );
          },
          0,
          0,
          0,
          s
        );
      for (let j = 0; j < 3; j++)
        a.move(
          0,
          3,
          0,
          g => {
            for (let i = 0; i < 6; i++)
              g.on('g', () => g.ball(0.2 + (i % 3) * 0.1, sin(i * 2.3 + j) * 0.5, i * 0.5, cos(i * 1.7 + j) * 0.5, '#dff6ff', 9));
          },
          (g, t, dt, w) => {
            const u = (t * 0.35 + j / 3) % 1;
            g.position.y = 2.6 + u * 6.4;
            const s = (u < 0.1 ? u * 10 : u > 0.85 ? (1 - u) / 0.15 : 1) * (0.8 + w);
            g.scale.setScalar(max(0.01, s));
            g.position.x = sin(u * 6 + j) * 0.4;
          }
        );
      for (let i = 0; i < 4; i++) coralAt(k, a, cos(i * 1.5 + 4) * 3.2, sin(i * 1.5 + 4) * 3, i, 0.7, '');
      a.glow(0, 2, 0, '#ff9a4a', 5, 0.9);
    }
  },
  jelly: {
    n: 'Jelly lamps',
    deep: 1,
    tall: 0,
    snd: 'bubble',
    make(k, a) {
      for (let i = 0; i < 5; i++) {
        const c = a.c.oc ? a.main('hot') : ['#ff8fd0', '#8fe9ff', '#c9a7ff', '#ffe08a', '#9ff0c0'][i],
          x = cos(i * 1.26) * 2.1,
          z = sin(i * 1.26) * 2.1,
          y = 3.4 + (i % 3) * 1.7;
        a.move(
          x,
          y,
          z,
          g => {
            g.on('b', () =>
              g.lathe(
                [
                  [0.9, 0],
                  [0.85, 0.35],
                  [0.5, 0.8],
                  [0, 0.98]
                ],
                c,
                14,
                1
              )
            );
            g.lathe(
              [
                [0.88, 0.02],
                [0, 0.12]
              ],
              mix(c, 'white', 0.5),
              12
            );
            for (let j = 0; j < 6; j++) {
              const t = j * 1.05;
              g.pipe(
                [
                  [cos(t) * 0.55, 0, sin(t) * 0.55],
                  [cos(t) * 0.6, -0.7, sin(t + 0.3) * 0.55],
                  [cos(t) * 0.45, -1.4, sin(t) * 0.5]
                ],
                0.05,
                mix(c, 'white', 0.3),
                4
              );
            }
          },
          (g, t) => {
            const u = sin(t * 1.5 + i * 1.3);
            g.scale.set(1 - u * 0.1, 1 + u * 0.14, 1 - u * 0.1);
            g.position.y = y + sin(t * 0.6 + i * 2) * 0.7;
          }
        );
        a.glow(x, y, z, c, 4, 0.9);
      }
      for (let i = 0; i < 6; i++) coralAt(k, a, cos(i + 0.5) * 2.7, sin(i + 0.5) * 2.7, i, 0.8, '');
    }
  }
});
// a small propeller plane; it looks along z
function plane3(k, a, c = 'red', still) {
  const w = mix(c, 'white', 0.8);
  k.blob(0.7, 0.72, 2.1, 0, 1, 0, c, { e: 0.7, f: 0.75, n: 20, m: 12, cut: [-0.35, w] });
  k.box(6.4, 0.16, 1.25, 0, 1.05, 0.35, w, 0.06, 1);
  for (const s of [-1, 1]) {
    k.box(0.9, 0.18, 1.26, s * 2.75, 1.04, 0.35, c, 0.05, 1);
    k.at(s * 0.62, 0.22, 0.9, () => k.cyl(0.3, 0.2, 0, -0.1, 0, INK_, { n: 12 }), 0, 0, PI / 2);
    k.rod([s * 0.4, 0.8, 0.8], [s * 0.62, 0.24, 0.9], 0.08, 'steel', 5);
  }
  k.box(6, 0.14, 1.1, 0, 2.5, 0.3, c, 0.06, 1);
  for (const s of [-1, 1]) for (const z of [0, 0.7]) k.rod([s * 1.9, 1.1, z], [s * 1.9, 2.5, z], 0.06, 'steel', 5);
  for (const s of [-1, 1]) k.rod([s * 0.4, 1.5, 0.4], [s * 0.4, 2.5, 0.3], 0.06, 'steel', 5);
  k.at(0, 1.62, -0.55, () => {
    k.on('w', () => k.blob(0.4, 0.3, 0.5, 0, 0, 0, '#9fe8ff', { n: 12, m: 7 }));
  });
  k.box(2.2, 0.12, 0.7, 0, 1.2, -1.85, c, 0.05, 1);
  k.at(
    0,
    1.2,
    -1.9,
    () =>
      k.ext(
        [
          [-0.45, 0],
          [0.4, 0],
          [-0.4, 1.1],
          [-0.7, 1.1]
        ],
        0.12,
        0,
        0,
        0,
        c
      ),
    -RIGHT
  );
  k.cyl(0.12, 0.3, 0, 0.1, -1.9, INK_, { n: 8 });
  k.tube(0.5, 0.3, 0, 1, 1.85, 'yellow', { n: 16 });
  const blade = g => {
    g.box(0.2, 2.3, 0.07, 0, -1.15, 0, '#8a5a33', 0.03, 1);
    g.ball(0.2, 0, 0, 0.06, 'red', 9);
  };
  if (still) k.at(0, 1, 2.25, () => blade(k), 0, 0, 0.6);
  else
    a.move(0, 1, 2.25, blade, (g, t, dt) => {
      g.rotation.z += dt * 38;
    });
}
