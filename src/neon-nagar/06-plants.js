  /* ----- Trees and plants: a few shapes, thousands of times; far away they are drawn with fewer corners ----- */
  const quad4 = (k, a, b, c, d, n, cl, sh) => k.poly([a, b, c, d], n, col(cl), sh),
    leaf5 = (k, len, w, up, drop, c, c2, n = 3) => {
      let p = [0, 0];
      for (let i = 0; i < n; i++) {
        const t = (i + 1) / n,
          x = len * t,
          y = up * sin(t * 2.2) - drop * t * t,
          w0 = w * sin((i / n) * 0.8 * PI + 0.35),
          w1 = i == n - 1 ? 0.02 : w * sin(t * 0.8 * PI + 0.35);
        for (const s of [-1, 1])
          quad4(
            k,
            [p[0], p[1], 0],
            [x, y, 0],
            [x, y - w1 * 0.45, s * w1],
            [p[0], p[1] - w0 * 0.45, s * w0],
            [-0.2, 1, s * 0.3],
            i % 2 ? c2 : c
          );
        p = [x, y];
      }
    };
  const stick = (k, r0, r1, h, c, n = 6, x = 0, y = 0, z = 0) =>
      k.at(x, y, z, () =>
        k.lathe(
          [
            [r0, 0],
            [r1, h]
          ],
          c,
          n
        )
      ),
    puff5 = (k, r, h, y, c, n = 9, x = 0, z = 0) =>
      k.at(x, y, z, () =>
        k.lathe(
          [
            [r * 0.72, 0],
            [r, h * 0.28],
            [r, h * 0.62],
            [r * 0.7, h],
            [0, h]
          ],
          c,
          n
        )
      );
  const PLANTS = {
    // name: [near, far, height, sways]
    round: [
      k => {
        stick(k, 0.3, 0.2, 2.4, '#8f5631');
        puff5(k, 1.7, 1.3, 1.9, '#3fae49');
        puff5(k, 1.35, 1.2, 3.1, '#4fbb4c');
        puff5(k, 0.85, 1, 4.2, '#69c94f', 8);
        for (const [x, y, z] of [
          [1.1, 2.7, 0.6],
          [-1, 3.6, -0.5],
          [0.3, 4.6, 0.9]
        ])
          k.box(0.34, 0.34, 0.34, x, y, z, '#ff5a4a', 0);
      },
      k => {
        stick(k, 0.3, 0.25, 2.2, '#8f5631', 4);
        puff5(k, 1.6, 3.2, 1.9, '#45b14a', 5);
      },
      5.3,
      1
    ],
    street: [
      k => {
        stick(k, 0.18, 0.14, 2.6, '#5a4632');
        puff5(k, 1.15, 1.1, 2.3, '#38a55a');
        puff5(k, 0.85, 1, 3.3, '#4fbf62');
        puff5(k, 0.45, 0.6, 4.2, '#79d66a', 7);
      },
      k => {
        stick(k, 0.2, 0.2, 2.4, '#5a4632', 4);
        puff5(k, 1.1, 2.4, 2.3, '#40ab5a', 5);
      },
      4.9,
      1
    ],
    pink: [
      k => {
        stick(k, 0.3, 0.2, 2.3, '#6b4a3a');
        puff5(k, 1.9, 1.1, 2, '#ff9ccf');
        puff5(k, 1.45, 1, 3, '#ffb7dc');
        puff5(k, 0.8, 0.8, 3.9, '#ffd3ea', 8);
      },
      k => {
        stick(k, 0.3, 0.25, 2.2, '#6b4a3a', 4);
        puff5(k, 1.8, 2.6, 2, '#ffaad4', 5);
      },
      4.8,
      1
    ],
    palm: [
      k => {
        let x = 0;
        for (let i = 0; i < 6; i++) {
          stick(k, 0.3 - i * 0.02, 0.24 - i * 0.02, 1.02, i % 2 ? '#a9764a' : '#97683f', 7, x, i, 0);
          x += 0.05 + i * 0.035;
        }
        for (let i = 0; i < 8; i++) k.at(x, 5.9, 0, () => leaf5(k, 2.9, 0.5, 0.75, 1.7, '#36b14d', '#2a9a44', 4), (i * PI) / 4 + 0.2);
        for (let i = 0; i < 3; i++) k.at(x, 5.6, 0, () => k.box(0.36, 0.36, 0.36, 0.3, -0.2, 0, '#7a4a28', 0), i * 2.1);
      },
      k => {
        stick(k, 0.3, 0.2, 6, '#97683f', 4);
        for (let i = 0; i < 5; i++) k.at(0.6, 5.9, 0, () => leaf5(k, 2.8, 0.6, 0.6, 1.6, '#36b14d', '#2a9a44', 2), i * PI * 0.4);
      },
      6.8,
      1
    ],
    pine: [
      k => {
        stick(k, 0.3, 0.2, 1.4, '#7a5233');
        for (let i = 0; i < 5; i++)
          k.at(0, 1.1 + i * 1.12, 0, () =>
            k.lathe(
              [
                [1.75 - i * 0.32, 0],
                [1.6 - i * 0.32, 0.3],
                [0.5 - i * 0.06, 1.25]
              ],
              i % 2 ? '#2a7d45' : '#23703d',
              9
            )
          );
        stick(k, 0.2, 0, 0.8, '#2f8a4c', 6, 0, 6.6);
      },
      k => {
        stick(k, 1.7, 0, 6.6, '#266f3f', 5, 0, 0.9);
      },
      7.4,
      0.5
    ],
    snowpine: [
      k => {
        stick(k, 0.3, 0.2, 1.4, '#7a5233');
        for (let i = 0; i < 5; i++) {
          k.at(0, 1.1 + i * 1.12, 0, () =>
            k.lathe(
              [
                [1.75 - i * 0.32, 0],
                [1.6 - i * 0.32, 0.3],
                [0.5 - i * 0.06, 1.1]
              ],
              '#2c6e4d',
              9
            )
          );
          k.at(0, 1.62 + i * 1.12, 0, () =>
            k.lathe(
              [
                [1.36 - i * 0.28, 0],
                [0.5 - i * 0.06, 0.74]
              ],
              '#f4f9ff',
              9
            )
          );
        }
        stick(k, 0.2, 0, 0.8, '#ffffff', 6, 0, 6.6);
      },
      k => {
        stick(k, 1.7, 0.7, 3.4, '#2c6e4d', 5, 0, 0.9);
        stick(k, 1, 0, 3.4, '#f4f9ff', 5, 0, 4);
      },
      7.4,
      0.4
    ],
    acacia: [
      k => {
        stick(k, 0.28, 0.2, 3, '#8a6238');
        k.rod([0, 2.6, 0], [1.4, 4, 0.4], 0.12, '#8a6238', 5);
        k.rod([0, 2.6, 0], [-1.3, 4.1, -0.5], 0.12, '#8a6238', 5);
        for (const [x, y, z, r] of [
          [0, 4.2, 0, 2.6],
          [1.7, 3.9, 0.5, 1.5],
          [-1.6, 4, -0.6, 1.7]
        ])
          k.at(x, y, z, () =>
            k.lathe(
              [
                [r * 0.8, 0],
                [r, 0.22],
                [r * 0.9, 0.5],
                [r * 0.5, 0.72],
                [0, 0.72]
              ],
              '#8aa83a',
              10
            )
          );
      },
      k => {
        stick(k, 0.3, 0.25, 4, '#8a6238', 4);
        k.at(0, 4, 0, () =>
          k.lathe(
            [
              [2.6, 0],
              [2.2, 0.7],
              [0, 0.7]
            ],
            '#8aa83a',
            6
          )
        );
      },
      5,
      0.7
    ],
    baobab: [
      k => {
        k.lathe(
          [
            [1.5, 0],
            [1.25, 1.4],
            [1.35, 4],
            [0.9, 5.4],
            [0, 5.6]
          ],
          '#a98260',
          9
        );
        for (let i = 0; i < 6; i++) {
          const a = i * 1.05;
          k.rod([cos(a) * 0.5, 5, sin(a) * 0.5], [cos(a) * 2, 6.6 + (i % 2) * 0.5, sin(a) * 2], 0.18, '#a98260', 5);
          puff5(k, 0.8, 0.7, 6.4 + (i % 2) * 0.5, '#79a83e', 7, cos(a) * 2.1, sin(a) * 2.1);
        }
      },
      k => {
        stick(k, 1.4, 0.9, 5.4, '#a98260', 5);
        k.at(0, 6, 0, () =>
          k.lathe(
            [
              [2.4, 0],
              [1.6, 1],
              [0, 1]
            ],
            '#79a83e',
            6
          )
        );
      },
      7.4,
      0.3
    ],
    jungle: [
      k => {
        stick(k, 0.36, 0.24, 5, '#6b4a2c', 7);
        for (const [x, y, z, r, c] of [
          [0, 4.6, 0, 2.3, '#239a3c'],
          [1.4, 5.6, 0.6, 1.5, '#35b04a'],
          [-1.2, 6, -0.5, 1.6, '#1f8a36'],
          [0, 6.8, 0.3, 1.2, '#4fc257']
        ])
          k.at(x, y, z, () =>
            k.lathe(
              [
                [r * 0.7, 0],
                [r, 0.4],
                [r * 0.85, 0.95],
                [0, 1.2]
              ],
              c,
              9
            )
          );
        for (let i = 0; i < 3; i++)
          k.rod([cos(i * 2) * 1.5, 4.7, sin(i * 2) * 1.5], [cos(i * 2) * 1.6, 2.4, sin(i * 2) * 1.6], 0.05, '#2f8a3c', 4);
      },
      k => {
        stick(k, 0.35, 0.3, 4.8, '#6b4a2c', 4);
        k.at(0, 4.4, 0, () =>
          k.lathe(
            [
              [2.4, 0],
              [2, 2],
              [0, 3]
            ],
            '#259a3e',
            6
          )
        );
      },
      8,
      0.8
    ],
    mangrove: [
      k => {
        for (let i = 0; i < 6; i++) {
          const a = i * 1.05;
          k.rod([cos(a) * 1.2, -1.4, sin(a) * 1.2], [cos(a) * 0.15, 1.6, sin(a) * 0.15], 0.09, '#6b5234', 4);
        }
        stick(k, 0.24, 0.18, 2, '#6b5234', 6, 0, 1.4);
        puff5(k, 1.9, 1.1, 2.8, '#4c7f34');
        puff5(k, 1.2, 0.9, 3.8, '#5f9640', 8);
        for (let i = 0; i < 5; i++) k.box(0.08, 1.3, 0.08, cos(i * 1.3) * 1.5, 1.7, sin(i * 1.3) * 1.5, '#8aa06a', 0);
      },
      k => {
        stick(k, 0.9, 0.2, 3, '#6b5234', 5, 0, -0.8);
        puff5(k, 1.8, 2, 2.7, '#4c7f34', 5);
      },
      4.8,
      0.8
    ],
    reed: [
      k => {
        for (let i = 0; i < 9; i++) {
          const a = i * 2.4,
            r = 0.2 + i * 0.09;
          k.box(0.07, 1.5 + (i % 3) * 0.4, 0.07, cos(a) * r, 0, sin(a) * r, i % 2 ? '#7aa04a' : '#5f8a3c', 0);
          if (i % 2) k.box(0.15, 0.5, 0.15, cos(a) * r, 1.4 + (i % 3) * 0.4, sin(a) * r, '#7a4a28', 0);
        }
      },
      k => k.box(0.9, 1.6, 0.9, 0, 0, 0, '#6b943f', 0),
      2.2,
      1.4
    ],
    cactus: [
      k => {
        k.lathe(
          [
            [0.42, 0],
            [0.46, 2.4],
            [0.36, 3],
            [0, 3.1]
          ],
          '#4a9a4e',
          9
        );
        for (const s of [-1, 1]) {
          k.rod([0, 1.2 + s * 0.2, 0], [s * 1, 1.3 + s * 0.2, 0], 0.22, '#4a9a4e', 7);
          k.rod([s * 1, 1.2 + s * 0.2, 0], [s * 1, 2.4 + s * 0.2, 0], 0.24, '#4a9a4e', 7);
        }
        k.box(0.3, 0.2, 0.3, 0, 3.05, 0, '#ff5aa0', 0);
      },
      k => {
        stick(k, 0.45, 0.4, 3, '#4a9a4e', 5);
        k.box(2.2, 0.4, 0.4, 0, 1.3, 0, '#4a9a4e', 0);
      },
      3.2,
      0
    ],
    bush: [
      k => {
        puff5(k, 0.8, 0.8, 0, '#4fae49', 8);
        puff5(k, 0.5, 0.6, 0.3, '#69c457', 7, 0.6, 0.3);
      },
      k => puff5(k, 0.8, 0.8, 0, '#4fae49', 5),
      1,
      0.8
    ],
    mustard: [
      k => {
        for (let i = 0; i < 10; i++) {
          const x = ((i % 5) - 2) * 0.8 + (i % 3) * 0.1,
            z = ((i / 5) | 0) * 1.6 - 0.8 + (i % 2) * 0.4;
          k.box(0.09, 0.9, 0.09, x, 0, z, '#5f9a3a', 0);
          k.box(0.36, 0.3, 0.36, x, 0.85, z, i % 3 ? '#ffd91f' : '#ffe95a', 0);
        }
      },
      k => k.box(4, 0.9, 3, 0, 0, 0, '#f2cf22', 0),
      1.2,
      1.2
    ],
    wheat: [
      k => {
        for (let i = 0; i < 12; i++) {
          const x = ((i % 6) - 2.5) * 0.66,
            z = ((i / 6) | 0) * 1.5 - 0.75 + (i % 2) * 0.4;
          k.box(0.08, 0.9, 0.08, x, 0, z, '#d8a944', 0);
          k.box(0.17, 0.42, 0.17, x, 0.8, z, '#f0cd74', 0);
        }
      },
      k => k.box(4, 0.95, 3, 0, 0, 0, '#dcb052', 0),
      1.3,
      1.4
    ],
    crop: [
      k => {
        for (let i = 0; i < 8; i++) {
          const x = ((i % 4) - 1.5) * 1,
            z = ((i / 4) | 0) * 1.5 - 0.75;
          puff5(k, 0.34, 0.42, 0, i % 2 ? '#5fb53a' : '#7ccb4a', 6, x, z);
          k.box(0.2, 0.2, 0.2, x, 0.4, z, ['#ff5a3a', '#ff8a2a', '#c04ad0'][i % 3], 0);
        }
      },
      k => k.box(4, 0.4, 3, 0, 0, 0, '#69b93f', 0),
      0.7,
      0.3
    ],
    tuft: [
      k => {
        for (let i = 0; i < 7; i++) {
          const a = i * 2.4,
            r = 0.1 + i * 0.07;
          k.box(0.08, 0.7 + (i % 3) * 0.25, 0.08, cos(a) * r, 0, sin(a) * r, i % 2 ? '#d9c057' : '#bfa443', 0);
        }
      },
      k => k.box(0.7, 0.7, 0.7, 0, 0, 0, '#ccb24c', 0),
      1.2,
      1.6
    ],
    flower: [
      k => {
        for (let i = 0; i < 6; i++) {
          const a = i * 1.1,
            r = 0.25 + (i % 3) * 0.28;
          k.box(0.06, 0.45, 0.06, cos(a) * r, 0, sin(a) * r, '#4a9a3c', 0);
          k.box(0.26, 0.12, 0.26, cos(a) * r, 0.45, sin(a) * r, ['#ff5aa0', '#ffffff', '#ffd93a', '#9a6bff', '#ff7a3a', '#5ac8ff'][i], 0);
        }
      },
      k => k.box(0.8, 0.4, 0.8, 0, 0, 0, '#ff9ac0', 0),
      0.6,
      1
    ],
    rock: [
      k => {
        k.box(1.9, 1, 1.6, 0, 0, 0, '#8b909c', 0.12);
        k.box(1.2, 0.8, 1.1, 0.3, 0.95, -0.1, '#9aa0ac', 0.1);
        k.box(0.9, 0.6, 0.8, -1, 0, 0.6, '#7d828f', 0.1);
        k.studs(1, 1, 0.3, 1.75, -0.1, '#9aa0ac');
      },
      k => k.box(1.9, 1.4, 1.6, 0, 0, 0, '#8b909c', 0),
      1.8,
      0
    ],
    redrock: [
      k => {
        k.box(2, 1.2, 1.8, 0, 0, 0, '#cf6a3a', 0.12);
        k.box(1.4, 1.1, 1.2, -0.2, 1.15, 0.1, '#dd7c48', 0.1);
        k.box(0.9, 0.7, 0.9, 1, 0, 0.7, '#b4562c', 0.1);
      },
      k => k.box(2, 2, 1.8, 0, 0, 0, '#cf6a3a', 0),
      2.3,
      0
    ],
    fern: [
      k => {
        for (let i = 0; i < 7; i++) k.at(0, 0.1, 0, () => leaf5(k, 1.5, 0.3, 0.9, 0.7, '#2fae4a', '#249a3e', 3), i * 0.9);
      },
      k => puff5(k, 1, 0.7, 0, '#2aa445', 5),
      1,
      1
    ],
    lily: [
      k => {
        for (const [x, z, r] of [
          [0, 0, 0.7],
          [1, 0.6, 0.5],
          [-0.7, 0.9, 0.45]
        ])
          k.at(x, 0.02, z, () =>
            k.lathe(
              [
                [r, 0],
                [r, 0.08],
                [0, 0.08]
              ],
              '#4fae49',
              9
            )
          );
        k.box(0.34, 0.22, 0.34, 0.1, 0.1, 0, '#ff9ccf', 0);
      },
      k => k.box(1.8, 0.08, 1.6, 0, 0, 0, '#4fae49', 0),
      0.4,
      0
    ],
    coral: [
      k => {
        for (let i = 0; i < 6; i++) {
          const a = i * 1.05;
          k.rod([0, 0, 0], [cos(a) * 0.8, 0.9 + (i % 3) * 0.5, sin(a) * 0.8], 0.13, ['#ff6a8a', '#ff9a4a', '#c86aff'][i % 3], 5);
        }
      },
      k => k.box(1, 1.2, 1, 0, 0, 0, '#ff7a8a', 0),
      1.6,
      0.3
    ],
    kelp: [
      k => {
        for (let i = 0; i < 4; i++) {
          const a = i * 1.7,
            r = 0.25 + i * 0.16,
            h = 8 - i * 1.3;
          for (let j = 0; j < h; j++) {
            const x = cos(a) * r + sin(j * 0.9 + i) * 0.16,
              z = sin(a) * r + cos(j * 0.8 + i) * 0.16;
            k.box(0.1, 1.02, 0.07, x, j, z, '#3f8a4a', 0);
            k.at(
              x,
              j + 0.5,
              z,
              () => quad4(k, [0, -0.1, 0], [0.9, 0.34, 0], [0.9, 0.06, 0.02], [0, -0.36, 0.02], [0, 0.3, 1], j % 2 ? '#5fae52' : '#4a9a4e'),
              j * 2.1 + i
            );
          }
        }
      },
      k => k.box(0.8, 7, 0.5, 0, 0, 0, '#4a9a4e', 0),
      8.4,
      0.5
    ],
    fan: [
      k => {
        stick(k, 0.14, 0.1, 0.7, '#8a3a6a', 5);
        for (let i = 0; i < 9; i++) {
          const a = -1.25 + i * 0.3125,
            l = 2.2 - abs(i - 4) * 0.12;
          k.rod([0, 0.5, 0], [sin(a) * l, 0.5 + cos(a) * l, 0], 0.07, '#c04a9a', 4);
        }
        for (const r of [0.9, 1.5, 2])
          for (let i = 0; i < 8; i++) {
            const a = -1.25 + i * 0.3125,
              b = a + 0.3125;
            k.rod([sin(a) * r, 0.5 + cos(a) * r, 0], [sin(b) * r, 0.5 + cos(b) * r, 0], 0.05, '#ff7ab8', 4);
          }
      },
      k => k.box(3, 2.2, 0.1, 0, 0.4, 0, '#d95aa8', 0),
      2.8,
      0.7
    ],
    brain: [
      k => {
        puff5(k, 1.1, 1.2, -0.1, '#e8a03a', 11);
        for (let i = 0; i < 10; i++) {
          const a = i * 0.628;
          k.box(0.16, 0.16, 0.8, cos(a) * 0.55, 0.98 + (i % 2) * 0.06, sin(a) * 0.55, '#ffcf6a', 0);
        }
        puff5(k, 0.6, 0.7, -0.1, '#3fb8a0', 9, 1.3, 0.5);
      },
      k => puff5(k, 1.1, 1.2, -0.1, '#e8a03a', 5),
      1.2,
      0
    ],
    tube: [
      k => {
        for (let i = 0; i < 6; i++) {
          const a = i * 1.05,
            r = i ? 0.55 : 0,
            h = 1.2 + ((i * 7) % 5) * 0.34;
          k.at(cos(a) * r, -0.1, sin(a) * r, () => {
            k.lathe(
              [
                [0.2, 0],
                [0.27, h * 0.7],
                [0.31, h],
                [0.21, h],
                [0.15, h * 0.6]
              ],
              i % 2 ? '#8a5ad8' : '#b07af0',
              8
            );
          });
        }
      },
      k => k.box(1.2, 1.8, 1.2, 0, 0, 0, '#9a6ae0', 0),
      2.4,
      0
    ],
    anem: [
      k => {
        puff5(k, 0.5, 0.5, -0.1, '#c8443a', 9);
        for (let i = 0; i < 16; i++) {
          const a = i * 2.4,
            r = 0.1 + i * 0.035;
          k.rod([cos(a) * r, 0.3, sin(a) * r], [cos(a) * r * 1.9, 1.1 - r * 0.5, sin(a) * r * 1.9], 0.07, i % 3 ? '#ffb04a' : '#ff7a5a', 4);
        }
      },
      k => puff5(k, 0.6, 0.9, 0, '#ff9a4a', 5),
      1.1,
      3
    ],
    star: [
      k => {
        for (let i = 0; i < 5; i++)
          k.at(
            0,
            0,
            0,
            () => {
              k.box(0.3, 0.16, 0.7, 0, 0.02, 0.4, '#ff6a4a', 0.04);
              k.box(0.12, 0.1, 0.5, 0, 0.14, 0.36, '#ffc08a', 0);
            },
            i * 1.2566
          );
      },
      k => k.box(1.1, 0.14, 1.1, 0, 0, 0, '#ff6a4a', 0),
      0.3,
      0
    ],
    haybale: [
      k => {
        k.at(
          0,
          0.9,
          0,
          () =>
            k.lathe(
              [
                [0.9, -0.8],
                [0.95, -0.7],
                [0.95, 0.7],
                [0.9, 0.8]
              ],
              '#e8c25a',
              12
            ),
          0,
          PI / 2
        );
        for (const s of [-1, 1])
          k.at(
            0,
            0.9,
            s * 0.8,
            () =>
              k.lathe(
                [
                  [0.9, 0],
                  [0, 0.02]
                ],
                '#d9ae44',
                12
              ),
            0,
            (s * PI) / 2
          );
      },
      k => k.box(1.8, 1.8, 1.6, 0, 0, 0, '#e8c25a', 0),
      1.8,
      0
    ]
  };
  const GRO = {},
    GROM = {};
  const TREE_V = `attribute vec4 iA; attribute vec4 iE; varying vec3 vW; varying vec3 vN; varying vec3 vC; uniform float uTime; uniform float uSway;
void main(){ vec3 p=position*iE.x; float h=position.y; p.xz+=vec2(sin(uTime*1.3+iA.x*.21+iA.z*.17),cos(uTime*1.1+iA.z*.23))*h*h*.0045*uSway*iE.x; float c=cos(iA.w),q=sin(iA.w); mat3 R=mat3(c,0.,-q,0.,1.,0.,q,0.,c); vec3 w=R*p+iA.xyz; vW=w; vN=R*normal; vC=color*(.84+.32*iE.y);
  #ifdef DEPTH
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
  #else
  vec4 worldPosition=vec4(w,1.); vec3 transformedNormal=(viewMatrix*vec4(vN,0.)).xyz; gl_Position=projectionMatrix*viewMatrix*worldPosition;
  #include <shadowmap_vertex>
  #endif
}`;
  function plantOf(n) {
    if (GRO[n]) return GRO[n];
    const P = PLANTS[n],
      sw = { uSway: { value: P[3] } },
      G = [P[0], SMALL ? P[1] : P[1]].map(f => {
        const k = new Kit();
        f(k);
        const g = k.mesh().children[0].geometry;
        return g;
      });
    GROM[n] = {
      m: matOf(
        TREE_V,
        G_LIT +
          `varying vec3 vW; varying vec3 vN; varying vec3 vC; void main(){ vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; float ao=mix(.62,1.,smoothstep(-.3,.6,n.y))*mix(.75,1.,smoothstep(uGy,uGy+3.,vW.y)); vec3 C=lit(vC,n,vW,getShadowMask(),ao,.4); C+=vC*uSunC*.16*max(dot(-n,uSun),0.); C=hazed(C,vW); ${G_END} }`,
        { un: sw, vertexColors: true, side: THREE.DoubleSide }
      ),
      d: new THREE.ShaderMaterial({
        uniforms: { ...V, ...sw },
        vertexColors: true,
        defines: { DEPTH: 1 },
        side: THREE.DoubleSide,
        vertexShader: TREE_V,
        fragmentShader: '#include <packing>\nvoid main(){ gl_FragColor=packDepthToRGBA(gl_FragCoord.z); }'
      })
    };
    return (GRO[n] = G);
  }
  function growMesh(n, L, far) {
    const b = plantOf(n)[far],
      g = new THREE.InstancedBufferGeometry();
    g.index = b.index;
    for (const a of ['position', 'normal', 'color']) g.attributes[a] = b.attributes[a];
    g.setAttribute('iA', new THREE.InterleavedBufferAttribute(L.ib, 4, 0));
    g.setAttribute('iE', new THREE.InterleavedBufferAttribute(L.ib, 4, 4));
    g.instanceCount = L.n;
    g.boundingSphere = L.sp;
    const m = new THREE.Mesh(g, GROM[n].m);
    m.matrixAutoUpdate = false;
    m.receiveShadow = true;
    if (!far) {
      m.castShadow = true;
      m.customDepthMaterial = GROM[n].d;
    }
    return m;
  }

  /* ----- The world comes in squares of 128: near ones are built, far ones are given back ----- */
  const CH = 128,
    NCH = M / CH,
    CHK = new Map(),
    HASH = new Map(),
    hkey = (i, j) => i * 8192 + j;
  let chAt = -1;
  function addSolid(s) {
    const c = s[3] === null,
      x0 = c ? s[0] - s[2] : s[0],
      x1 = c ? s[0] + s[2] : s[2],
      z0 = c ? s[1] - s[2] : s[1],
      z1 = c ? s[1] + s[2] : s[3];
    for (let i = floor(x0 / 32); i <= floor(x1 / 32); i++)
      for (let j = floor(z0 / 32); j <= floor(z1 / 32); j++) {
        const k = hkey(i + 200, j + 200);
        if (!HASH.has(k)) HASH.set(k, []);
        HASH.get(k).push(s);
      }
  }
  function dropSolid(s) {
    const c = s[3] === null,
      x0 = c ? s[0] - s[2] : s[0],
      x1 = c ? s[0] + s[2] : s[2],
      z0 = c ? s[1] - s[2] : s[1],
      z1 = c ? s[1] + s[2] : s[3];
    for (let i = floor(x0 / 32); i <= floor(x1 / 32); i++)
      for (let j = floor(z0 / 32); j <= floor(z1 / 32); j++) {
        const L = HASH.get(hkey(i + 200, j + 200));
        if (L) {
          const n = L.indexOf(s);
          if (n >= 0) L.splice(n, 1);
        }
      }
  }
  const solidsAt = (x, z) => HASH.get(hkey(floor(x / 32) + 200, floor(z / 32) + 200)) || [];
  const FILL = []; // every place adds a function (lot, x0, z0, u, v) that puts its things into a square
  FILL.push((L, x0, z0) => {
    const i0 = floor((x0 - AX[0] - 60) / 120),
      j0 = floor((z0 - SZ[0] - 60) / 120);
    for (let i = i0; i <= i0 + 2; i++)
      for (let j = j0; j <= j0 + 2; j++) {
        if (!blockAt(i, j)) continue;
        const cx = AX[i] + 60,
          cz = SZ[j] + 60;
        if (cx >= x0 && cx < x0 + CH && cz >= z0 && cz < z0 + CH) cityBlock(L, i, j);
      }
    skyRoad(L, x0, z0);
  });
  const lotOf = (u, v, sky) => {
    const L = new Lot(rng(u * 73 + v * 9176 + 3));
    if (sky) L.sky = [];
    const x0 = u * CH - HM,
      z0 = v * CH - HM;
    for (const f of FILL) {
      L.r = rng(u * 73 + v * 9176 + 3);
      f(L, x0, z0, u, v);
    }
    return L;
  };
  function buildChunk(u, v) {
    const key = u * 64 + v,
      L = lotOf(u, v),
      c = { u, v, key, M: [], T: [], L, x: (u + 0.5) * CH - HM, z: (v + 0.5) * CH - HM, off: new Map() };
    for (const sh in L.S) {
      const m = meshOf(sh, L.S[sh].F, L.S[sh].K, BMAT[sh], BDEP[sh]);
      m.sh = sh;
      c.M.push(m);
      S4.add(m);
    }
    for (const n in L.grow) {
      const F = L.grow[n],
        q = { ib: new THREE.InstancedInterleavedBuffer(new Float32Array(F), 8), n: F.length / 8 };
      let y0 = 1e9,
        y1 = -1e9;
      for (let i = 1; i < F.length; i += 8) {
        y0 = min(y0, F[i]);
        y1 = max(y1, F[i]);
      }
      q.sp = new THREE.Sphere(new THREE.Vector3(c.x, (y0 + y1) / 2 + 3, c.z), 98 + (y1 - y0) / 2);
      plantOf(n);
      const a = growMesh(n, q, 0),
        b = growMesh(n, q, 1);
      b.visible = false;
      c.T.push([a, b]);
      S4.add(a, b);
    }
    for (const s of L.solid) addSolid(s);
    c.lamp = L.lamp;
    delete L.grow;
    CHK.set(key, c);
    const d = V.tLoad.value.image.data;
    d[(v * 64 + u) * 4] = 255;
    V.tLoad.value.needsUpdate = true;
    lampDirty = 1;
    chunkIn(c);
    return c;
  }
  function freeChunk(c) {
    chunkOut(c);
    for (const m of c.M) {
      S4.remove(m);
      m.geometry.dispose();
    }
    for (const t of c.T)
      for (const m of t) {
        S4.remove(m);
        m.geometry.dispose();
      }
    for (const s of c.L.solid) dropSolid(s);
    CHK.delete(c.key);
    V.tLoad.value.image.data[(c.v * 64 + c.u) * 4] = 0;
    V.tLoad.value.needsUpdate = true;
    lampDirty = 1;
  }
  function streamChunks(x, z, most = 1) {
    // build what is missing, the nearest first; give back what is far
    const u0 = floor((x + HM) / CH),
      v0 = floor((z + HM) / CH),
      R1 = Q4.radius;
    let made4 = 0;
    const want = [];
    for (let a = -R1; a <= R1; a++)
      for (let b = -R1; b <= R1; b++) {
        const u = u0 + a,
          v = v0 + b;
        if (u < 0 || v < 0 || u >= NCH || v >= NCH || CHK.has(u * 64 + v)) continue;
        const d = hypot((u + 0.5) * CH - HM - x, (v + 0.5) * CH - HM - z);
        if (d < (R1 + 0.3) * CH) want.push([d, u, v]);
      }
    want.sort((a, b) => a[0] - b[0]);
    for (const [, u, v] of want) {
      if (made4 >= most) break;
      buildChunk(u, v);
      made4++;
    }
    for (const c of [...CHK.values()]) {
      const d = hypot(c.x - x, c.z - z);
      if (d > (R1 + 1.4) * CH) {
        freeChunk(c);
        continue;
      }
      const far = d > (SMALL ? 110 : 200) ? 1 : 0;
      for (const t of c.T)
        if (t[far].visible === false || t[1 - far].visible) {
          t[far].visible = true;
          t[1 - far].visible = false;
        }
    }
    return want.length - made4;
  }
  // the towers that you see from far away
  let skyline = null;
  function makeSkyline() {
    const A = {};
    for (let u = 0; u < NCH; u++)
      for (let v = 0; v < NCH; v++) {
        const x = (u + 0.5) * CH - HM,
          z = (v + 0.5) * CH - HM;
        if (!(rectD(x, z, ...CITY) > -130 || TALLAT.some(q => rectD(x, z, ...q) > -80))) continue;
        const L = lotOf(u, v, 1);
        for (const [sh, i] of L.sky) {
          const a = A[sh] || (A[sh] = { F: [], K: [], E: [] }),
            q = L.S[sh];
          for (let j = 0; j < 8; j++) {
            a.F.push(q.F[i + j]);
            a.K.push(q.K[i + j]);
          }
          a.E.push(u, v);
        }
      }
    skyline = [];
    for (const sh in A) {
      const m = meshOf(sh, A[sh].F, A[sh].K, SKYM[sh]);
      m.geometry.setAttribute('iE', new THREE.InstancedBufferAttribute(new Float32Array(A[sh].E), 2));
      m.frustumCulled = false;
      skyline.push(m);
      S4.add(m);
    }
  }
  const TALLAT = [
    [1780, -1320, 2300, 1640],
    [560, 1330, 1460, 2060],
    [-2000, 840, -1280, 1000],
    [-2430, -2740, -2260, -2560],
    [1640, -2800, 1800, -2620],
    [-60, -1700, 380, -1300],
    [2100, -3140, 2340, -2940],
    [900, -2960, 2160, -2060],
    [2560, 2560, 3160, 3060],
    [1260, -330, 1540, 700],
    [2240, 100, 2520, 200],
    [-1460, 3620, -1320, 3760],
    [2740, 380, 2820, 460],
    [-2760, -20, -2620, 140],
    [-1880, -1960, -500, -900]
  ];
  function lampList(x, z) {
    const L = [];
    for (const c of CHK.values()) if (abs(c.x - x) < 420 && abs(c.z - z) < 420) for (const v of c.lamp) L.push(v);
    for (const E of [EXTRAL, VLAMP])
      for (let i = 0; i < E.length; i += 6)
        if (abs(E[i] - x) < 360 && abs(E[i + 1] - z) < 360) for (let j = 0; j < 6; j++) L.push(E[i + j]);
    return L;
  }
