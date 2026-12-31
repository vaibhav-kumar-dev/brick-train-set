/* ===== The eight wonders of the world as toy models ===== */
const onion = (k, x, y, z, r, c, tip = 'gold') =>
  k.at(x, y, z, () => {
    k.lathe(
      [
        [r * 0.8, 0],
        [r * 0.8, r * 0.32],
        [r, r * 0.72],
        [r * 0.95, r * 1.05],
        [r * 0.62, r * 1.55],
        [r * 0.2, r * 1.95],
        [0, r * 2.2]
      ],
      c,
      r > 1 ? 24 : 14,
      1
    );
    k.rod([0, r * 2.1, 0], [0, r * 2.85, 0], max(0.03, r * 0.05), tip, 5);
    k.ball(max(0.06, r * 0.11), 0, r * 2.45, 0, tip, 7);
  });
Object.assign(THINGS, {
  taj: {
    n: 'Taj Mahal',
    snd: 'magic',
    about: ['Agra, India', 'An emperor built it for his queen, all in white marble. It took about twenty years.'],
    make(k, a) {
      const c = a.main('#fdfbf5'),
        d = mix(c, '#d8c3a0', 0.45),
        e = '#3b4157';
      k.box(7.9, 0.3, 7.9, 0, 0, 0, '#d9b98a', 0.05);
      k.box(7.3, 0.55, 5.6, 0, 0.3, -0.95, d, 0.06);
      k.box(7.1, 0.08, 5.4, 0, 0.85, -0.95, c, 0.02);
      k.at(0, 0.92, -1.05, () => {
        // the main house with its four big arches
        k.ext(
          [
            [-2.1, -1.5],
            [-1.5, -2.1],
            [1.5, -2.1],
            [2.1, -1.5],
            [2.1, 1.5],
            [1.5, 2.1],
            [-1.5, 2.1],
            [-2.1, 1.5]
          ].map(p => [p[0], p[1]]),
          0.01,
          0,
          0,
          0,
          c
        );
        k.at(
          0,
          1.5,
          0,
          () =>
            k.ext(
              [
                [-2.1, -1.5],
                [-1.5, -2.1],
                [1.5, -2.1],
                [2.1, -1.5],
                [2.1, 1.5],
                [1.5, 2.1],
                [-1.5, 2.1],
                [-2.1, 1.5]
              ],
              3,
              0,
              0,
              0,
              c
            ),
          0,
          PI / 2
        );
        for (let s = 0; s < 4; s++)
          k.at(
            0,
            0,
            0,
            () => {
              k.box(1.9, 3.5, 0.3, 0, 0, 2.08, c, 0.04);
              k.at(0, 0, 2.26, () => {
                k.ext(
                  [
                    [-0.6, 0],
                    [0.6, 0],
                    [0.6, 1.7],
                    [0.42, 2.2],
                    [0, 2.65],
                    [-0.42, 2.2],
                    [-0.6, 1.7]
                  ],
                  0.06,
                  0,
                  0.1,
                  0,
                  d
                );
                k.on('w', () =>
                  k.ext(
                    [
                      [-0.45, 0],
                      [0.45, 0],
                      [0.45, 1.6],
                      [0.3, 2],
                      [0, 2.36],
                      [-0.3, 2],
                      [-0.45, 1.6]
                    ],
                    0.1,
                    0,
                    0.1,
                    0,
                    '#ffd9a0'
                  )
                );
                k.box(0.4, 0.8, 0.14, 0, 0.1, 0.03, e, 0.02);
              });
              for (const x of [-1.5, 1.5])
                for (const y of [0.2, 1.6]) {
                  k.ext(
                    [
                      [-0.26, 0],
                      [0.26, 0],
                      [0.26, 0.7],
                      [0, 1.08],
                      [-0.26, 0.7]
                    ],
                    0.06,
                    x,
                    y,
                    2.12,
                    d
                  );
                  k.on('w', () =>
                    k.ext(
                      [
                        [-0.16, 0],
                        [0.16, 0],
                        [0.16, 0.62],
                        [0, 0.9],
                        [-0.16, 0.62]
                      ],
                      0.1,
                      x,
                      y + 0.05,
                      2.12,
                      '#ffd9a0'
                    )
                  );
                }
            },
            (s * PI) / 2
          );
        k.box(3.6, 0.16, 3.6, 0, 3, 0, d, 0.04);
        k.cyl(1.3, 0.5, 0, 3.1, 0, c, { n: 24 });
        onion(k, 0, 3.55, 0, 1.42, c);
        for (const x of [-1, 1])
          for (const z of [-1, 1])
            k.at(x * 1.45, 3.12, z * 1.45, () => {
              k.cyl(0.44, 0.12, 0, 0, 0, d, { n: 12 });
              for (let i = 0; i < 6; i++)
                k.rod(
                  [cos(i * 1.047) * 0.34, 0.1, sin(i * 1.047) * 0.34],
                  [cos(i * 1.047) * 0.34, 0.62, sin(i * 1.047) * 0.34],
                  0.05,
                  c,
                  5
                );
              onion(k, 0, 0.6, 0, 0.44, c);
            });
      });
      for (const x of [-3.3, 3.3])
        for (const z of [-3.4, 1.5])
          k.at(x, 0.85, z, () => {
            k.lathe(
              [
                [0.36, 0],
                [0.24, 6]
              ],
              c,
              12
            );
            for (const y of [2, 4, 5.9])
              k.lathe(
                [
                  [0.28, y],
                  [0.46, y + 0.12],
                  [0.46, y + 0.24],
                  [0.26, y + 0.3]
                ],
                d,
                12
              );
            for (let i = 0; i < 5; i++)
              k.rod([cos(i * 1.257) * 0.2, 6.15, sin(i * 1.257) * 0.2], [cos(i * 1.257) * 0.2, 6.6, sin(i * 1.257) * 0.2], 0.04, c, 4);
            onion(k, 0, 6.55, 0, 0.3, c);
          });
      k.box(1.1, 0.1, 1.7, 0, 0.3, 3.02, 'white', 0.03);
      k.on('w', () => k.box(0.8, 0.08, 1.5, 0, 0.35, 3.02, '#5cc4f5', 0.02));
      for (const x of [-1.2, 1.2])
        for (const z of [2.4, 3.1, 3.7]) {
          k.cyl(0.07, 0.25, x, 0.28, z, 'brown', { n: 5 });
          k.at(x, 0.5, z, () =>
            k.lathe(
              [
                [0.18, 0],
                [0.2, 0.3],
                [0, 1.1]
              ],
              '#2c8a42',
              8,
              1
            )
          );
        }
      a.glow(0, 2, 3, '#fff0cf', 8, 1);
    }
  },
  pyramids: {
    n: 'Pyramids',
    snd: 'magic',
    about: ['Giza, Egypt', 'More than 4,500 years old. For thousands of years no building on earth was taller than the biggest one.'],
    make(k, a) {
      const c = a.main('#e8c06a'),
        P = (x, z, w, n) => {
          for (let i = 0; i < n; i++) {
            const q = w * (1 - i / n);
            k.box(
              q,
              (w * 0.62) / n,
              q,
              x,
              0.16 + (i * w * 0.62) / n,
              z,
              i > n - 3 && w > 4 ? '#fff3d0' : mix(c, i % 2 ? 'white' : 'orange', 0.08 + (i % 3) * 0.03),
              0.03
            );
          }
          k.box(w * 0.12, w * 0.2, 0.1, x, 0.16, z + w / 2, '#6b4a2a', 0.02);
        };
      k.box(7.9, 0.16, 7.9, 0, 0, 0, '#f3d493', 0.04);
      P(-1.2, -1.2, 5, 11);
      P(2.4, 0.5, 2.7, 7);
      P(2.9, -2.6, 1.7, 5);
      k.at(
        0.1,
        0.16,
        2.75,
        () => {
          const s = mix(c, 'white', 0.15),
            b = '#3f7fd0';
          k.box(2.6, 0.55, 1, 0, 0, 0, s, 0.12);
          k.box(1.5, 0.5, 0.24, 1.7, 0, 0.34, s, 0.08);
          k.box(1.5, 0.5, 0.24, 1.7, 0, -0.34, s, 0.08);
          k.blob(0.42, 0.5, 0.5, -1.2, 0.5, 0, s, { e: 0.7, n: 10, m: 7 });
          k.at(1.05, 0.5, 0, () => {
            k.box(0.5, 0.5, 0.5, 0, 0, 0, s, 0.1);
            k.blob(0.34, 0.4, 0.32, 0.05, 0.72, 0, '#f0cf8c', { e: 0.7, n: 12, m: 8 });
            for (let i = 0; i < 4; i++) k.box(0.4, 0.15, 0.94 - i * 0.06, -0.16, 0.32 + i * 0.19, 0, i % 2 ? b : 'gold', 0.04);
            k.box(0.12, 0.12, 0.06, 0.36, 0.78, 0.13, INK, 0.02);
            k.box(0.12, 0.12, 0.06, 0.36, 0.78, -0.13, INK, 0.02);
          });
        },
        -0.12
      );
      palm(k, a, -3.2, 0.1, 2.9, 0.72);
      for (const [x, z] of [
        [-2.2, 3.3],
        [3.2, 3]
      ])
        k.blob(0.3, 0.2, 0.24, x, 0.2, z, '#d9a552', { n: 8, m: 5 });
      a.glow(0, 1, 3, '#ffcf7a', 7, 0.8);
    }
  },
  greatwall: {
    n: 'Great Wall',
    snd: 'boing',
    about: ['China', 'It runs over mountains for thousands of kilometres. Put several beside each other and yours grows longer too.'],
    make(k, a) {
      const c = a.main('#c9b18a'),
        d = mix(c, 'white', 0.3),
        g = a.th.hill[0];
      k.blob(3.9, 1.7, 3.6, 0, 0, 0, g, { e: 0.8, f: 0.5, n: 18, m: 8 });
      for (let i = 0; i < 7; i++)
        k.box(1.16, 0.5 + a.r() * 0.6, 1.2, -3.4 + i * 1.13, 0, i % 2 ? 2.9 : -2.9, a.th.hill[i % a.th.hill.length], 0.1);
      const H1 = x => 1.5 + sin(x * 0.39) * 0.5 * (1 - (x / 4) ** 2) + 0.1,
        n = 9;
      for (let i = 0; i < n; i++) {
        const x = -4 + ((i + 0.5) * 8) / n,
          h = H1(x);
        k.box(8 / n + 0.02, h, 1.7, x, 0.5, 0, i % 2 ? c : mix(c, 'white', 0.08), 0.03);
        k.box(8 / n, 0.1, 1.3, x, 0.5 + h, 0, d, 0.01);
        for (const s of [-1, 1]) {
          k.box(8 / n + 0.02, 0.3, 0.24, x, 0.5 + h, s * 0.84, c, 0.03);
          k.box(0.46, 0.3, 0.24, x, 0.8 + h, s * 0.84, d, 0.03);
        }
        for (const s of [-1, 1]) k.box(0.2, 0.3, 0.04, x, 0.5 + h * 0.5, s * 0.86, '#5b4a38', 0.01);
      }
      k.at(0, 0.4, 0, () => {
        k.box(2.5, 3.6, 2.5, 0, 0, 0, d, 0.08);
        k.box(2.9, 0.25, 2.9, 0, 3.6, 0, c, 0.05);
        for (let s = 0; s < 4; s++)
          k.at(
            0,
            0,
            0,
            () => {
              for (const x of [-1.15, 0, 1.15]) k.box(0.5, 0.45, 0.3, x, 3.85, 1.28, c, 0.04);
              for (const x of [-0.6, 0.6]) k.on('w', () => k.box(0.4, 0.7, 0.06, x, 2.2, 1.26, '#ffcf7a', 0.02));
            },
            (s * PI) / 2
          );
        k.box(1.5, 0.9, 1.5, 0, 3.85, 0, '#b5392c', 0.05);
        k.at(0, 4.7, 0, () => {
          k.ext(
            [
              [-1.45, 0],
              [1.45, 0],
              [1.1, 0.3],
              [0.3, 0.8],
              [0, 0.9],
              [-0.3, 0.8],
              [-1.1, 0.3]
            ],
            2,
            0,
            0,
            0,
            '#5d6a7a'
          );
        });
        k.rod([0, 5.5, 0], [0, 6.7, 0], 0.05, 'white', 5);
        a.flag(0, 6.3, 0, 'red');
      });
      for (const [x, z] of [
        [-3, 2.3],
        [3.1, 2.1],
        [2.8, -2.4]
      ])
        pine(k, a, x, 0.5, z, 0.5);
    }
  },
  colosseum: {
    n: 'Colosseum',
    snd: 'boing',
    about: ['Rome, Italy', 'Nearly 2,000 years old. Fifty thousand people could sit inside and watch the shows.'],
    make(k, a) {
      const c = a.main('#e6cfa2'),
        d = mix(c, '#a07b4a', 0.3),
        N = 26,
        rx = 3.75,
        rz = 3.35,
        P = (t, q) => [cos(t) * (rx - q), sin(t) * (rz - q)];
      k.lathe(
        [
          [3.95, 0],
          [3.95, 0.12],
          [0, 0.12]
        ],
        '#d8c9a6',
        30
      );
      k.at(0, 0.1, 0, () =>
        k.lathe(
          [
            [1.75, 0.02],
            [1.75, 0.1],
            [0, 0.1]
          ],
          '#f0dfb4',
          24
        )
      );
      for (let i = 0; i < 3; i++) k.box(0.12, 0.06, 2.4, -0.6 + i * 0.6, 0.18, 0, '#a07b4a', 0.01);
      for (let i = 0; i < N; i++) {
        const t = (i / N) * 2 * PI,
          u = ((i + 0.5) / N) * 2 * PI,
          tall = cos(t - 3.6) > -0.25 ? 3 : 2;
        for (let l = 0; l < tall; l++) {
          const y = 0.1 + l * 1.45;
          const [x, z] = P(t, 0);
          k.at(
            x,
            y,
            z,
            () => {
              k.box(0.34, 1.2, 0.5, 0, 0, 0, (i + l) % 2 ? c : mix(c, 'white', 0.12), 0.04);
              k.cyl(0.1, 1.1, 0, 0, 0.28, 'white', { n: 7 });
            },
            atan2(x, z)
          );
          const [p, q] = P(u, 0.05);
          k.at(
            p,
            y,
            q,
            () => {
              arch(k, 0.5, 1.1, 0.12, 0.34, c, 5);
              k.on('m', () => k.box(0.56, 1.1, 0.04, 0, 0, -0.22, '#5a4630', 0.01));
            },
            atan2(p, q)
          );
        }
        const [x, z] = P(u, 0.02);
        if (tall > 2) {
          k.at(
            x,
            4.45,
            z,
            () => {
              k.box(0.98, 1, 0.42, 0, 0, 0, c, 0.04);
              k.on('w', () => k.box(0.24, 0.3, 0.46, 0, 0.35, 0, '#ffcf7a', 0.02));
            },
            atan2(x, z)
          );
        }
        for (let l = 0; l < tall; l++) k.at(x, 1.3 + l * 1.45, z, () => k.box(1, 0.27, 0.62, 0, 0, 0, d, 0.03), atan2(x, z));
      }
      for (let l = 0; l < 5; l++)
        for (let i = 0; i < 22; i++) {
          const u = ((i + 0.5) / 22) * 2 * PI,
            q = 0.7 + l * 0.33,
            x = cos(u) * (rx - q),
            z = sin(u) * (rz - q);
          if (l < 2 && cos(u - 3.6) < -0.25) continue;
          k.at(x, 0.1, z, () => k.box(((2 * PI * (3.4 - q)) / 22) * 1.03, 3 - l * 0.55, 0.36, 0, 0, 0, l % 2 ? c : d, 0.02), atan2(x, z));
        }
      a.glow(0, 1, 0, '#ffcf7a', 7, 1);
      for (const [x, z, q] of [
        [0.4, 0.3, 'red'],
        [-0.5, -0.4, 'blue']
      ])
        person(k, x, 0.15, z, q, a, 0.6);
    }
  },
  petra: {
    n: 'Petra',
    snd: 'magic',
    about: ['Jordan', 'A whole city cut into pink rock. This is its Treasury, as high as a house of thirteen floors.'],
    make(k, a) {
      const c = a.main('#e58d6a'),
        d = mix(c, 'white', 0.22),
        e = mix(c, 'black', 0.22);
      k.box(7.9, 0.16, 7.9, 0, 0, 0, '#f0c48f', 0.04);
      for (let i = 0; i < 9; i++) {
        const x = -3.6 + i * 0.9,
          h = 8.4 + sin(i * 2.3) * 1.3;
        for (let l = 0; l < 6; l++)
          k.box(
            1,
            h / 6 + 0.02,
            3 + sin(i * 1.7 + l) * 0.5,
            x,
            (l * h) / 6,
            -2.2,
            [c, mix(c, 'orange', 0.2), e, mix(c, '#c85a4a', 0.3), c, d][(l + i) % 6],
            0.12
          );
      }
      for (const s of [-1, 1])
        for (let l = 0; l < 5; l++)
          k.box(1.3, 1.5, 3 - l * 0.3, s * 3.3, l * 1.4, 0.4 - l * 0.2, [e, c, mix(c, 'orange', 0.2)][l % 3], 0.16);
      k.at(0, 0.16, -0.62, () => {
        const col6 = (x, y, h, r = 0.17) =>
          k.at(x, y, 0, () => {
            k.lathe(
              [
                [r * 1.4, 0],
                [r * 1.4, 0.1],
                [r, 0.16],
                [r * 0.9, h - 0.2],
                [r * 1.4, h - 0.1],
                [r * 1.4, h]
              ],
              d,
              10
            );
          });
        k.box(5.2, 0.3, 0.9, 0, 0, 0.2, d, 0.04);
        k.on('m', () => {
          k.box(1.05, 2.3, 0.1, 0, 0.3, -0.12, '#4a2a22', 0.01);
          for (const x of [-1.6, 1.6]) k.box(0.8, 1.5, 0.1, x, 0.3, -0.12, '#6b3a2c', 0.01);
        });
        for (const x of [-2.25, -1.05, -0.62, 0.62, 1.05, 2.25]) col6(x, 0.3, 2.7);
        k.box(5.1, 0.34, 0.75, 0, 3, 0.02, d, 0.04);
        k.ext(
          [
            [-1.6, 0],
            [1.6, 0],
            [0, 0.8]
          ],
          0.6,
          0,
          3.34,
          0.02,
          d
        );
        for (const x of [-1.95, 1.95]) {
          col6(x - 0.3, 3.5, 1.9, 0.13);
          col6(x + 0.3, 3.5, 1.9, 0.13);
          k.box(1.1, 0.24, 0.6, x, 5.4, 0, d, 0.03);
          k.ext(
            [
              [-0.55, 0],
              [0.55, 0],
              [x > 0 ? 0.55 : -0.55, 0.6]
            ],
            0.5,
            x,
            5.64,
            0,
            d
          );
        }
        k.at(0, 4.1, -0.05, () => {
          k.lathe(
            [
              [0.72, 0],
              [0.72, 0.12],
              [0.5, 0.14],
              [0.5, 1.5]
            ],
            c,
            16
          );
          for (let i = 0; i < 6; i++)
            k.rod([cos(i * 1.047) * 0.58, 0.12, sin(i * 1.047) * 0.58], [cos(i * 1.047) * 0.58, 1.5, sin(i * 1.047) * 0.58], 0.08, d, 6);
          k.lathe(
            [
              [0.78, 1.5],
              [0.78, 1.7],
              [0.6, 1.9],
              [0, 2.5]
            ],
            d,
            16,
            1
          );
          k.lathe(
            [
              [0.1, 2.4],
              [0.22, 2.65],
              [0.1, 2.9],
              [0, 3]
            ],
            'gold',
            10,
            1
          );
        });
      });
      for (const [x, z, q] of [
        [-1.3, 2, 'white'],
        [1.2, 2.6, 'teal']
      ])
        person(k, x, 0.16, z, q, a, 0.8);
      k.at(
        2.4,
        0.16,
        1.9,
        () => {
          k.blob(0.6, 0.4, 0.32, 0, 1, 0, '#c9965a', { n: 12, m: 8 });
          k.blob(0.2, 0.26, 0.2, 0.02, 1.4, 0, '#c9965a', { n: 8, m: 6 });
          k.rod([0.5, 1, 0], [0.8, 1.6, 0], 0.11, '#c9965a', 7);
          k.blob(0.22, 0.14, 0.13, 0.92, 1.68, 0, '#c9965a', { n: 8, m: 6 });
          for (const x of [-0.38, 0.36]) for (const z of [-0.16, 0.16]) k.rod([x, 0.8, z], [x, 0, z], 0.07, '#c9965a', 5);
          k.box(0.5, 0.08, 0.7, 0, 1.36, 0, 'red', 0.03);
        },
        -0.6
      );
      a.glow(0, 1.5, 1, '#ffb27a', 8, 1);
    }
  },
  machu: {
    n: 'Machu Picchu',
    snd: 'magic',
    about: ['Peru', 'A city in the clouds, about 2,400 metres up in the Andes. Llamas still walk between its walls.'],
    make(k, a) {
      const g = a.main('#58a844'),
        s = '#b9b3a6',
        d = '#a39c8e';
      const T = [
        [7.8, 7.8, 0.7, 0, 0],
        [6.9, 6.7, 0.7, -0.1, -0.3],
        [5.9, 5.6, 0.7, -0.1, -0.6],
        [4.8, 4.5, 0.7, -0.2, -0.9]
      ];
      let y = 0;
      T.forEach(([w, q, h, x, z], i) => {
        k.box(w, h, q, x, y, z, s, 0.06);
        k.box(w - 0.3, 0.1, q - 0.3, x, y + h, z, i % 2 ? g : mix(g, 'yellow', 0.18), 0.03);
        y += h;
      });
      for (let i = 0; i < 9; i++) {
        const h = 6.6 - abs(i - 4) * 1.1 + a.r() * 0.5;
        k.at(-0.9 + (i - 4) * 0.55, y - 0.4, -2.9 + (i % 2) * 0.5, () =>
          k.lathe(
            [
              [0.8, 0],
              [0.62, h * 0.45],
              [0.3, h * 0.82],
              [0, h]
            ],
            i % 3 ? mix(g, 'black', 0.18) : '#7d8a6a',
            7,
            1
          )
        );
      }
      const hut = (x, y, z, w, r, roof) =>
        k.at(
          x,
          y,
          z,
          () => {
            for (const q of [-1, 1]) {
              k.box(w, 0.7, 0.14, 0, 0, q * 0.42, d, 0.02);
              k.box(0.14, 0.7, 0.84, q * (w / 2 - 0.07), 0, 0, d, 0.02);
              k.ext(
                [
                  [-0.42, 0],
                  [0.42, 0],
                  [0, 0.5]
                ],
                0.14,
                0,
                0.7,
                0,
                d
              );
            }
            k.box(0.26, 0.45, 0.16, 0, 0, 0.43, '#5a4c3a', 0.01);
            if (roof)
              for (const q of [-1, 1]) k.at(0, 0.98, q * 0.26, () => k.box(w + 0.2, 0.1, 0.72, 0, 0, 0, '#c9a04f', 0.02, 1), 0, q * 0.72);
          },
          r
        );
      hut(-1.6, 2.9, 0.3, 1.2, 0, 1);
      hut(0.2, 2.9, 0.2, 1, 0);
      hut(1.4, 2.9, -0.5, 1.2, PI / 2, 1);
      hut(-2.2, 2.2, 1.7, 1, 0);
      hut(0.6, 2.2, 1.8, 1.3, 0, 1);
      hut(-1, 1.5, 2.65, 1.1, 0, 1);
      hut(2.5, 1.5, 2.4, 1, PI / 2);
      for (let i = 0; i < 7; i++) k.box(0.6, 0.1 + i * 0.4, 0.4, 3.2, 0.7, 3.4 - i * 0.42, s, 0.02);
      const llama = (x, y, z, c, r) =>
        k.at(
          x,
          y,
          z,
          () => {
            k.blob(0.34, 0.22, 0.2, 0, 0.5, 0, c, { e: 0.8, n: 10, m: 7 });
            k.rod([0.24, 0.5, 0], [0.34, 1, 0], 0.09, c, 6);
            k.blob(0.15, 0.1, 0.1, 0.42, 1.05, 0, c, { n: 7, m: 5 });
            for (const q of [-0.05, 0.05])
              k.at(0.34, 1.1, q, () =>
                k.lathe(
                  [
                    [0.03, 0],
                    [0, 0.16]
                  ],
                  c,
                  4
                )
              );
            for (const q of [-0.2, 0.2]) for (const w of [-0.1, 0.1]) k.rod([q, 0.4, w], [q, 0, w], 0.05, c, 5);
            k.box(0.26, 0.05, 0.42, 0, 0.68, 0, 'hot', 0.02);
          },
          r
        );
      llama(1.6, 1.52, 3.2, '#fff6e6', 0.5);
      llama(-2.7, 0.82, 3.5, '#c9905a', -0.4);
      llama(-0.4, 2.92, 1.15, '#fff6e6', 2.4);
      a.glow(0, 3, 1, '#ffe0a0', 6, 0.8);
    }
  },
  chichen: {
    n: 'Chichen Itza',
    snd: 'boing',
    about: ['Mexico', 'A Maya pyramid with 365 steps, one for every day of the year. Clap your hands and it answers like a bird.'],
    make(k, a) {
      const c = a.main('#d9d3bf'),
        d = mix(c, 'black', 0.16);
      k.box(7.9, 0.14, 7.9, 0, 0, 0, a.th.g[0], 0.04);
      const n = 9,
        w0 = 6.4;
      for (let i = 0; i < n; i++) {
        const w = w0 - i * 0.5;
        k.box(w, 0.5, w, 0, 0.14 + i * 0.5, 0, i % 2 ? c : mix(c, 'white', 0.2), 0.05);
        for (let s = 0; s < 4; s++)
          k.at(
            0,
            0,
            0,
            () => {
              for (const x of [-1, 1])
                k.box(((w - 1.8) / 2) * 0.8, 0.26, 0.06, x * ((w - 1.8) / 4 + 0.85), 0.26 + i * 0.5, w / 2 + 0.01, d, 0.02);
            },
            (s * PI) / 2
          );
      }
      for (let s = 0; s < 4; s++)
        k.at(
          0,
          0,
          0,
          () => {
            for (let i = 0; i < 18; i++) k.box(1.2, 0.27, 0.4, 0, 0.14 + i * 0.25, 3.35 - i * 0.125, i % 2 ? '#efeadb' : c, 0.02);
            for (const x of [-0.72, 0.72]) {
              for (let i = 0; i < 9; i++) k.box(0.22, 0.56, 0.5, x, 0.14 + i * 0.5, 3.4 - i * 0.25, d, 0.03);
              if (!s)
                k.at(x, 0.14, 3.62, () => {
                  k.blob(0.2, 0.2, 0.32, 0, 0.2, 0.1, '#7fae5a', { n: 9, m: 6 });
                  k.ball(0.05, 0.1, 0.34, 0.24, 'white', 5);
                  k.ball(0.05, -0.1, 0.34, 0.24, 'white', 5);
                });
            }
          },
          (s * PI) / 2
        );
      k.at(0, 4.64, 0, () => {
        k.box(1.9, 1.2, 1.9, 0, 0, 0, c, 0.05);
        for (let s = 0; s < 4; s++)
          k.at(0, 0, 0, () => k.on('m', () => k.box(0.56, 0.85, 0.08, 0, 0, 0.96, '#4b4033', 0.01)), (s * PI) / 2);
        k.box(2.1, 0.22, 2.1, 0, 1.2, 0, d, 0.04);
        for (let i = 0; i < 5; i++) k.box(0.2, 0.3, 0.2, -0.8 + i * 0.4, 1.42, 0.9, c, 0.03);
      });
      for (const [x, z] of [
        [-3.3, 3.3],
        [3.3, -3.3]
      ])
        palm(k, a, x, 0.1, z, 0.7);
      a.glow(0, 5, 1, '#ffd98a', 7, 1);
    }
  },
  eiffel: {
    n: 'Eiffel Tower',
    snd: 'magic',
    about: ['Paris, France', 'Built in 1889 from iron, about 330 metres high. On a cold day it is a little shorter.'],
    make(k, a) {
      const c = a.main('#9a7452'),
        d = mix(c, 'white', 0.22),
        W1 = y =>
          y < 3.2 ? lerp(3.1, 1.95, y / 3.2) : y < 6 ? lerp(1.95, 1.05, (y - 3.2) / 2.8) : lerp(1.05, 0.16, ((y - 6) / 9.4) ** 0.62),
        N = 15,
        H1 = 15.4;
      k.box(7.9, 0.14, 7.9, 0, 0, 0, a.th.g[0], 0.04);
      for (const x of [-1, 1])
        for (const z of [-1, 1]) {
          k.box(1.5, 0.4, 1.5, x * 3.05, 0.12, z * 3.05, '#d9d3c4', 0.06);
          let p = null;
          for (let i = 0; i <= N; i++) {
            const y = 0.4 + (i / N) * (H1 - 0.4),
              w = W1(y),
              t = y < 3.2 ? 0.42 : y < 6 ? 0.3 : 0.16,
              q = [x * w, y, z * w];
            if (p) {
              k.rod(p, q, t * 0.5, c, 5);
              if (y < 6.2) {
                const v = W1(p[1]),
                  g = y < 3.4 ? 1.05 : 0.8,
                  b = [x * (v - g), p[1], z * v],
                  e = [x * (w - g * 0.9), y, z * w],
                  b2 = [x * v, p[1], z * (v - g)],
                  e2 = [x * w, y, z * (w - g * 0.9)];
                k.rod(b, e, t * 0.4, c, 4);
                k.rod(b2, e2, t * 0.4, c, 4);
                k.rod(p, e, 0.06, d, 4);
                k.rod(b, q, 0.06, d, 4);
                k.rod(p, e2, 0.06, d, 4);
                k.rod(b2, q, 0.06, d, 4);
              }
            }
            p = q;
          }
        }
      for (let i = 7; i < N; i++) {
        const y = 0.4 + (i / N) * (H1 - 0.4),
          y2 = 0.4 + ((i + 1) / N) * (H1 - 0.4),
          w = W1(y),
          v = W1(y2);
        for (let s = 0; s < 4; s++)
          k.at(
            0,
            0,
            0,
            () => {
              k.rod([-w, y, w], [v, y2, v], 0.055, d, 4);
              k.rod([w, y, w], [-v, y2, v], 0.055, d, 4);
              k.rod([-v, y2, v], [v, y2, v], 0.06, c, 4);
            },
            (s * PI) / 2
          );
      }
      for (const [y, w, h] of [
        [3.1, 2.35, 0.42],
        [6, 1.35, 0.36],
        [13.6, 0.5, 0.4]
      ]) {
        k.box(w * 2, h, w * 2, 0, y, 0, d, 0.06);
        k.box(w * 2 + 0.16, 0.1, w * 2 + 0.16, 0, y + h, 0, c, 0.02);
        if (y < 7)
          for (let s = 0; s < 4; s++)
            k.at(
              0,
              0,
              0,
              () =>
                k.on('w', () => {
                  for (let i = -2; i < 3; i++) k.box(w * 0.24, h * 0.5, 0.05, i * w * 0.36, y + h * 0.2, w + 0.01, '#ffcf6a', 0.01);
                }),
              (s * PI) / 2
            );
      }
      for (let s = 0; s < 4; s++)
        k.at(
          0,
          0,
          0,
          () => {
            const Q = [];
            for (let i = 0; i <= 12; i++) {
              const t = (PI * i) / 12;
              Q.push([cos(t) * 1.75, 0.9 + sin(t) * 2, 2.55 - sin(t) * 0.5]);
            }
            k.pipe(Q, 0.1, c, 5);
          },
          (s * PI) / 2
        );
      k.at(0, H1 - 0.1, 0, () => {
        k.lathe(
          [
            [0.3, 0],
            [0.34, 0.3],
            [0.1, 0.6]
          ],
          c,
          10
        );
        k.rod([0, 0.5, 0], [0, 1.7, 0], 0.05, 'steel', 5);
        k.on('b', () => k.ball(0.16, 0, 0.7, 0, '#fff0b8', 8));
      });
      for (let i = 0; i < 26; i++) {
        const y = 1 + i * 0.54,
          w = W1(y),
          s = i % 4;
        k.ph = i * 1.3;
        k.on('t', () => k.at(0, 0, 0, () => k.ball(0.07, (i % 2 ? 1 : -1) * w, y, w + 0.06, '#fff0b8', 5), (s * PI) / 2));
      }
      a.beam(0, H1 + 0.6, 0, 26, 0.2, 2.6, '#fff3c0', (g, t) => {
        g.rotation.y = t * 0.5;
      });
      for (const [x, z] of [
        [-3.4, 0],
        [3.4, 0.4]
      ])
        tree(k, a, x, 0.1, z, 0.5);
      a.glow(0, 1, 0, '#ffcf6a', 8, 1);
    }
  }
});
