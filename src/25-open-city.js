/* ----- Figures and cars that move, for the open city and the other new games ----- */
// somebody with arms and legs: a.gait how fast, a.ph where in the step, a.air in the air, a.climb on a wall, a.wave
function mate(k, a, c = 'red', o = {}) {
  const skin = o.skin || '#e2a873',
    hair = o.hair || '#26232b',
    leg = o.leg || 'navy',
    swing = s => sin(a.ph || 0) * s * min(1.1, a.gait || 0);
  a.move(
    0,
    0.74,
    0,
    g => {
      g.lathe(
        [
          [0.25, 0],
          [0.33, 0.1],
          [0.31, 0.48],
          [0.17, 0.64]
        ],
        c,
        14,
        1
      );
      g.lathe(
        [
          [0.33, 0.06],
          [0.345, 0.1],
          [0.33, 0.16]
        ],
        INK,
        14
      );
      g.ball(0.3, 0, 0.92, 0, skin, 16);
      for (const s of [-1, 1]) {
        g.ball(0.05, s * 0.11, 0.97, 0.268, '#26232b', 7);
        g.ball(0.05, s * 0.3, 0.92, 0, skin, 6);
      }
      g.pipe(
        [
          [-0.09, 0.84, 0.275],
          [0, 0.81, 0.29],
          [0.09, 0.84, 0.275]
        ],
        0.016,
        '#7a3b2e',
        4
      );
      if (o.hat == 'none') {
        g.at(
          0,
          0.94,
          -0.02,
          () =>
            g.lathe(
              [
                [0.325, -0.02],
                [0.335, 0.08],
                [0.26, 0.25],
                [0, 0.33]
              ],
              hair,
              18,
              1
            ),
          0,
          -0.42
        );
        for (const s of [-1, 0, 1]) g.ball(0.1, s * 0.13, 1.2, 0.1 - abs(s) * 0.03, hair, 8);
      } else {
        g.at(0, 0.98, 0, () =>
          g.lathe(
            [
              [0.32, 0],
              [0.29, 0.16],
              [0.2, 0.28],
              [0, 0.32]
            ],
            o.hat || c,
            14,
            1
          )
        );
        g.blob(0.22, 0.04, 0.2, 0, 1.02, 0.32, o.hat || c, { n: 9, m: 5 });
        g.at(0, 0.9, -0.05, () =>
          g.lathe(
            [
              [0.31, -0.06],
              [0.315, 0.08]
            ],
            hair,
            12
          )
        );
      }
      if (o.bag) g.blob(0.24, 0.3, 0.17, 0, 0.36, -0.32, o.bag, { e: 0.6, f: 0.6, n: 10, m: 7 });
    },
    (g, t) => {
      g.position.y = 0.74 + abs(cos(a.ph || 0)) * 0.05 * min(1, a.gait || 0) + (a.gait > 0.1 ? 0 : sin(t * 2.2) * 0.012);
      g.rotation.x = min(0.3, (a.gait || 0) * 0.16) * (a.climb ? 0 : 1);
      g.rotation.z = swing(0.05);
    }
  );
  for (const s of [-1, 1]) {
    a.move(
      s * 0.15,
      0.76,
      0,
      g => {
        g.at(0, -0.66, 0, () =>
          g.lathe(
            [
              [0.11, 0],
              [0.12, 0.3],
              [0.13, 0.66]
            ],
            leg,
            9
          )
        );
        g.blob(0.13, 0.09, 0.2, 0, -0.68, 0.06, o.shoe || 'white', { e: 0.7, n: 9, m: 6 });
      },
      g => {
        g.rotation.x = a.air ? (s > 0 ? -0.7 : 0.5) : a.climb ? -0.7 + sin((a.ph || 0) + s) * 0.6 : -swing(0.85) * s;
      }
    );
    if (o.arms !== false)
      a.move(
        s * 0.33,
        1.24,
        0,
        g => {
          g.at(0, -0.52, 0, () =>
            g.lathe(
              [
                [0.075, 0],
                [0.095, 0.3],
                [0.1, 0.54]
              ],
              c,
              8
            )
          );
          g.ball(0.1, 0, -0.55, 0, skin, 8);
        },
        (g, t) => {
          g.rotation.x = a.air ? -2.5 : a.climb ? -2.6 + sin((a.ph || 0) + s * 2) * 0.5 : swing(1) * s - (a.hold ? 1.2 : 0);
          g.rotation.z = s * (a.air ? 0.5 : 0.1) + (a.wave && s > 0 ? 2.4 + sin(t * 9) * 0.4 : 0);
        }
      );
  }
}
const tyres = (k, a, P, r, w, hub = 'white') => {
  a.wheels = a.wheels || [];
  for (const [x, z] of P)
    a.wheels.push(
      a.move(x, r, z, g =>
        g.at(
          0,
          0,
          0,
          () => {
            const e = r * 0.16;
            g.lathe(
              [
                [0, -w / 2],
                [r - e, -w / 2],
                [r, e - w / 2],
                [r, w / 2 - e],
                [r - e, w / 2],
                [0, w / 2]
              ],
              '#23252f',
              18
            );
            for (const s of [-1, 1]) {
              g.at(
                0,
                (s * w) / 2,
                0,
                () => {
                  g.lathe(
                    [
                      [r * 0.58, 0],
                      [r * 0.54, 0.04],
                      [0, 0.05]
                    ],
                    hub,
                    12
                  );
                  for (let i = 0; i < 5; i++)
                    g.at(
                      0,
                      0.04,
                      0,
                      () => g.box(r * 0.13, 0.03, r * 0.42, 0, 0, r * 0.27, mix(C[hub] || hub, 'black', 0.32), 0.01),
                      i * PI * 0.4
                    );
                },
                0,
                s < 0 ? PI : 0
              );
            }
          },
          0,
          0,
          PI / 2
        )
      )
    );
};
const lights4 = (k, x, y, z0, z1) => {
    for (const s of [-1, 1]) {
      k.on('b', () => {
        k.at(s * x, y, z0, () => k.blob(0.17, 0.12, 0.06, 0, 0, 0, '#fff4c8', { n: 8, m: 5 }));
        k.box(0.3, 0.13, 0.06, s * x, y - 0.05, z1, 'red', 0.02);
      });
    }
  },
  driverIn = (k, a, x, y, z, s = 0.9, c = 'red') =>
    a.move(
      x,
      y,
      z,
      g => {
        const b = { r: () => 0.5, pick: v => v[1] };
        person(g, 0, 0, 0, c, b, s, 0);
      },
      g => {
        g.visible = !!a.driver;
      }
    );
const VEH = {
  jeep: { n: 'Jeep', top: 23, acc: 15, w: 1.25, make: (k, a) => jeep(k, a, 'orange') },
  sport: {
    n: 'Sports car',
    top: 31,
    acc: 22,
    w: 1.2,
    make(k, a, c = 'red') {
      k.blob(1.12, 0.4, 2.2, 0, 0.62, 0, c, { e: 0.55, f: 0.5, n: 22, m: 10 });
      k.blob(0.86, 0.4, 1, 0, 0.98, -0.25, INK, { e: 0.6, f: 0.55, n: 18, m: 8 });
      k.on('w', () => k.blob(0.8, 0.37, 0.94, 0, 1.03, -0.22, '#cfeeff', { e: 0.6, f: 0.55, n: 16, m: 7 }));
      k.box(0.5, 0.03, 4, 0, 0.99, 0, 'white', 0.01);
      for (const s of [-1, 1]) k.box(0.08, 0.36, 0.12, s * 0.8, 0.86, -1.86, INK, 0.02);
      k.box(2.1, 0.09, 0.5, 0, 1.2, -1.95, c, 0.03, 1);
      lights4(k, 0.74, 0.66, 2.02, -2.16);
      for (const s of [-1, 1]) k.at(s * 0.4, 0.38, -2.1, () => k.tube(0.1, 0.2, 0, 0, -0.1, 'steel', { n: 8 }));
      tyres(
        k,
        a,
        [
          [-1, 1.35],
          [1, 1.35],
          [-1, -1.35],
          [1, -1.35]
        ],
        0.44,
        0.34,
        'gold'
      );
    }
  },
  bike: {
    n: 'Motorbike',
    top: 28,
    acc: 26,
    w: 0.6,
    lean: 1,
    make(k, a) {
      k.blob(0.24, 0.28, 0.66, 0, 0.95, 0.15, 'blue', { e: 0.7, n: 14, m: 8 });
      k.box(0.34, 0.14, 0.9, 0, 1.02, -0.62, INK, 0.06);
      k.box(0.3, 0.4, 0.6, 0, 0.45, -0.1, 'steel', 0.08);
      k.rod([0, 0.5, 1.05], [0, 1.35, 0.62], 0.07, 'steel', 7);
      k.rod([-0.48, 1.4, 0.56], [0.48, 1.4, 0.56], 0.05, INK, 6);
      for (const s of [-1, 1]) k.ball(0.08, s * 0.5, 1.4, 0.56, 'red', 6);
      k.on('b', () => k.ball(0.15, 0, 1.18, 0.92, '#fff4c8', 9));
      k.at(0.2, 0.42, -1.2, () => k.tube(0.09, 0.9, 0, 0, 0, 'steel', { n: 8 }));
      tyres(
        k,
        a,
        [
          [0, 1.05],
          [0, -0.98]
        ],
        0.5,
        0.2,
        'steel'
      );
      driverIn(k, a, 0, 0.92, -0.4, 0.95);
    }
  },
  police: {
    n: 'Police car',
    top: 27,
    acc: 20,
    w: 1.2,
    make(k, a) {
      k.blob(1.08, 0.46, 2.15, 0, 0.72, 0, 'white', { e: 0.5, f: 0.45, n: 20, m: 10 });
      k.box(2.12, 0.34, 2, 0, 0.58, 0, 'blue', 0.1);
      k.blob(0.9, 0.48, 1.1, 0, 1.22, -0.15, 'white', { e: 0.5, f: 0.5, n: 18, m: 8 });
      k.on('w', () => k.blob(0.94, 0.32, 1, 0, 1.22, -0.15, '#cfeeff', { e: 0.4, f: 0.45, n: 16, m: 6 }));
      k.box(1.2, 0.1, 0.4, 0, 1.68, -0.15, INK, 0.03);
      k.ph = 0;
      k.on('t', () => k.box(0.5, 0.2, 0.34, -0.32, 1.76, -0.15, 'red', 0.06));
      k.ph = 3;
      k.on('t', () => k.box(0.5, 0.2, 0.34, 0.32, 1.76, -0.15, 'blue', 0.06));
      lights4(k, 0.7, 0.78, 2.02, -2.14);
      tyres(
        k,
        a,
        [
          [-0.98, 1.3],
          [0.98, 1.3],
          [-0.98, -1.3],
          [0.98, -1.3]
        ],
        0.44,
        0.32
      );
    }
  },
  fire: {
    n: 'Fire engine',
    top: 22,
    acc: 13,
    w: 1.5,
    long: 1,
    make(k, a) {
      k.box(2.3, 1.7, 1.8, 0, 0.6, 1.7, 'red', 0.2);
      k.box(2.3, 1.4, 3.4, 0, 0.6, -1, 'red', 0.12);
      k.box(2.36, 0.2, 5.3, 0, 1, 0.1, 'white', 0.04);
      k.on('w', () => {
        k.box(1.9, 0.75, 0.06, 0, 1.4, 2.6, '#cfeeff', 0.03);
        for (const s of [-1, 1]) k.box(0.06, 0.7, 1, s * 1.16, 1.4, 1.7, '#cfeeff', 0.03);
      });
      k.ph = 0;
      k.on('t', () => k.box(0.5, 0.24, 0.4, -0.55, 2.3, 1.8, 'red', 0.06));
      k.ph = 3;
      k.on('t', () => k.box(0.5, 0.24, 0.4, 0.55, 2.3, 1.8, 'blue', 0.06));
      k.at(
        0,
        2.05,
        -1,
        () => {
          for (const s of [-1, 1]) k.box(0.12, 0.12, 4.2, s * 0.4, 0.2, 0, 'steel', 0.03);
          for (let i = 0; i < 9; i++) k.box(0.8, 0.1, 0.1, 0, 0.2, -1.9 + i * 0.47, 'steel', 0.02);
        },
        0,
        -0.06
      );
      for (const s of [-1, 1]) for (let i = 0; i < 3; i++) k.box(0.05, 0.7, 0.9, s * 1.16, 0.85 + 0.45, -2.1 + i * 1.05, 'cream', 0.02);
      a.move(
        0,
        2.4,
        0.6,
        g => {
          g.cyl(0.24, 0.3, 0, 0, 0, 'steel', { n: 10 });
          g.at(
            0,
            0.36,
            0,
            () =>
              g.lathe(
                [
                  [0.16, 0],
                  [0.1, 1.1],
                  [0.14, 1.25]
                ],
                'gold',
                10
              ),
            0,
            PI / 2 - 0.25
          );
        },
        g => {
          g.rotation.y = a.aim || 0;
        }
      );
      lights4(k, 0.8, 0.85, 2.62, -2.72);
      tyres(
        k,
        a,
        [
          [-1.08, 1.7],
          [1.08, 1.7],
          [-1.08, -1.6],
          [1.08, -1.6]
        ],
        0.54,
        0.4
      );
    }
  },
  taxi: {
    n: 'Taxi',
    top: 25,
    acc: 18,
    w: 1.2,
    make(k, a) {
      k.blob(1.08, 0.46, 2.15, 0, 0.72, 0, 'yellow', { e: 0.5, f: 0.45, n: 20, m: 10 });
      k.blob(0.9, 0.48, 1.1, 0, 1.22, -0.15, 'yellow', { e: 0.5, f: 0.5, n: 18, m: 8 });
      k.on('w', () => k.blob(0.94, 0.32, 1, 0, 1.22, -0.15, '#cfeeff', { e: 0.4, f: 0.45, n: 16, m: 6 }));
      for (const s of [-1, 1])
        for (let i = 0; i < 8; i++) k.box(0.04, 0.18, 0.2, s * 1.09, 0.68 + (i % 2) * 0.18, -0.7 + i * 0.2, INK, 0.005);
      k.on('b', () => k.box(0.8, 0.3, 0.34, 0, 1.68, -0.1, 'white', 0.06));
      lights4(k, 0.7, 0.78, 2.02, -2.14);
      tyres(
        k,
        a,
        [
          [-0.98, 1.3],
          [0.98, 1.3],
          [-0.98, -1.3],
          [0.98, -1.3]
        ],
        0.44,
        0.32
      );
    }
  },
  heli: {
    n: 'Helicopter',
    top: 26,
    acc: 14,
    w: 1.6,
    fly: 1,
    make(k, a) {
      k.blob(1.15, 1.05, 1.7, 0, 1.55, 0.3, 'teal', { e: 0.85, f: 0.85, n: 22, m: 14 });
      k.on('w', () => k.blob(0.98, 0.8, 1, 0, 1.75, 1.05, '#cfeeff', { e: 0.85, n: 18, m: 10 }));
      k.at(
        0,
        1.8,
        -1.1,
        () =>
          k.lathe(
            [
              [0.5, 0],
              [0.2, 2.6],
              [0.16, 2.9]
            ],
            'teal',
            12
          ),
        0,
        -PI / 2 + 0.06
      );
      k.box(0.12, 1.1, 0.6, 0, 1.7, -4, 'yellow', 0.04);
      k.box(1.4, 0.1, 0.4, 0, 1.95, -3.6, 'yellow', 0.03, 1);
      k.cyl(0.16, 0.5, 0, 2.5, 0.1, 'steel', { n: 8 });
      for (const s of [-1, 1]) {
        k.rod([s * 0.95, 0.12, -1.2], [s * 0.95, 0.12, 1.6], 0.08, 'white', 7);
        for (const z of [-0.6, 0.9]) k.rod([s * 0.6, 0.8, z], [s * 0.95, 0.12, z], 0.06, 'white', 5);
      }
      a.move(
        0,
        3.05,
        0.1,
        g => {
          g.cyl(0.2, 0.16, 0, -0.08, 0, INK, { n: 8 });
          for (let i = 0; i < 4; i++) g.at(0, 0, 0, () => g.box(0.3, 0.05, 3.9, 0, 0, 2, '#3a3f52', 0.02, 1), (i * PI) / 2);
        },
        (g, t, dt) => {
          g.rotation.y += dt * (a.spin || 0) * 24;
        }
      );
      a.move(
        0.14,
        1.95,
        -4,
        g => {
          for (let i = 0; i < 3; i++) g.at(0, 0, 0, () => g.box(0.05, 0.62, 0.12, 0, 0, 0, 'white', 0.02), 0, i * 2.09);
        },
        (g, t, dt) => {
          g.rotation.x += dt * (a.spin || 0) * 30;
        }
      );
    }
  }
};
/* A car under your hands (or steered by itself): q.x left and right, q.y gas and brake. b has p, yaw, v and its toy */
const newCar = (k, x, z, yaw, c) => {
  const T = VEH[k],
    t = toy((q, a) => T.make(q, a, c)),
    b = { k, T, t, p: new THREE.Vector3(x, 0, z), yaw, v: 0, vy: 0, st: 0, pi: 0, ro: 0, sp: 0 };
  b.p.y = max(groundAll(x, z, 50), GY);
  placeCar(b, 0);
  return b;
};
function placeCar(b, dt) {
  const g = b.t.g;
  g.position.copy(b.p);
  if (b.v > 1 && b.p.y - (b.gr || 0) < 0.3) g.position.y += abs(sin(clock * 21 + b.yaw)) * 0.025;
  g.rotation.set(b.pi, b.yaw + PI, b.ro + b.st * clamp(b.v, -9, 14) * (b.T.lean ? -0.035 : 0.012));
  b.sp += (b.v * dt) / 0.5;
  if (b.t.a.wheels)
    b.t.a.wheels.forEach((w, n) => {
      w.rotation.order = 'YXZ';
      w.rotation.y = w.position.z > 0 ? -b.st * 0.45 : 0;
      w.rotation.x = b.sp;
    });
  if (dt) b.t.tick(dt);
}
function driveCar(b, dt, q, o = {}) {
  const T = b.T,
    p = b.p,
    wet = inLake(p.x, p.z, -1) || (wetAt(p.x, p.z) && p.y < 0),
    top = (wet ? 8 : T.top) * (o.fast ? 1.42 : 1),
    go =
      q.y > 0
        ? (b.v < 0 ? 42 : T.acc * (o.fast ? 1.8 : 1) * (1 - b.v / top)) * q.y
        : q.y < 0
          ? b.v > 0
            ? -38
            : b.v > -8
              ? -12
              : 0
          : -b.v * 0.9;
  b.hit = 0;
  b.v = clamp(b.v + go * dt, -8, T.top * 1.5);
  if (abs(b.v) < 0.15 && !q.y) b.v = 0;
  b.st = lerp(b.st, q.x, ease(dt, 6));
  const air = p.y - (b.gr || 0) > 0.5;
  b.yaw -= b.st * dt * 2.1 * clamp(b.v / 7, -1, 1) * (1 - min(0.55, abs(b.v) * 0.012)) * (air ? 0.4 : 1);
  let x = p.x - sin(b.yaw) * b.v * dt,
    z = p.z - cos(b.yaw) * b.v * dt;
  const g0 = groundAll(x, z, p.y),
    up = max(g0, o.ramp ? o.ramp(x, z) : -9) - p.y;
  if (up > 1.7 || bodyHit(x, max(p.y, g0) + 0.12, z, 1.1, min(1, T.w * 0.7))) {
    if (abs(b.v) > 7) {
      b.hit = abs(b.v);
      sfx.nearP(p, () => sfx.hiss(500, 200, 0, 0.15, 0.5, 1));
    }
    b.v *= -0.35;
    x = p.x;
    z = p.z;
  }
  p.x = x;
  p.z = z;
  if (thingPush(p, p.y, 4.3)) {
    if (abs(b.v) > 9) b.hit = abs(b.v);
    b.v *= 1 - 3 * dt;
  }
  for (const t of trains)
    if (t.path.length)
      for (let j = 0; j <= t.show; j++) {
        const g = t.cars[j].g.position;
        if (abs(g.y - p.y) < 3 && hypot(g.x - p.x, g.z - p.z) < 3.4) {
          const l = hypot(p.x - g.x, p.z - g.z) || 1;
          p.x = g.x + ((p.x - g.x) / l) * 3.5;
          p.z = g.z + ((p.z - g.z) / l) * 3.5;
          b.v *= 0.5;
          b.hit = 9;
          if (!b.bang || clock - b.bang > 1) {
            b.bang = clock;
            t.toot();
          }
        }
      }
  if (offTrees(p, T.w)) {
    if (abs(b.v) > 8) b.hit = abs(b.v);
    b.v *= 1 - 4 * dt;
  }
  const E = 330;
  p.x = clamp(p.x, -E, E);
  p.z = clamp(p.z, -E, E);
  const rp = (u, w) => max(groundAll(u, w, p.y), o.ramp ? o.ramp(u, w) : -9, GY),
    h = q => rp(p.x - sin(b.yaw + q) * 1.6, p.z - cos(b.yaw + q) * 1.6),
    gr = rp(p.x, p.z),
    was = b.gr == null ? gr : b.gr;
  b.gr = gr;
  if (p.y <= was + 0.06 && gr < p.y - 0.25 && b.v > 9 && b.rise > 2) {
    b.vy = min(17, b.rise);
  }
  b.rise = dt ? lerp(b.rise || 0, (gr - was) / dt, 0.5) : 0;
  b.vy -= 25 * dt;
  p.y += b.vy * dt;
  if (p.y <= gr) {
    if (b.vy < -9) {
      sfx.nearP(p, () => sfx.hiss(400, 160, 0, 0.16, 0.5, 1));
      b.land = 1;
    }
    p.y = gr - p.y > 0.35 ? lerp(p.y, gr, ease(dt, 16)) : gr;
    b.vy = max(b.vy, 0);
  }
  const flat = p.y - gr < 0.4;
  b.pi = lerp(b.pi, flat ? clamp(atan2(h(PI) - h(0), 3.2), -0.6, 0.6) : clamp(-b.vy * 0.03, -0.4, 0.4), ease(dt, 7));
  b.ro = lerp(b.ro, flat ? clamp(atan2(h(PI / 2) - h(-PI / 2), 3.2), -0.5, 0.5) : 0, ease(dt, 7));
  placeCar(b, dt);
}
function flyCar(b, dt, q, lift) {
  const T = b.T,
    p = b.p,
    up = p.y > (b.gr || 0) + 0.4 || lift > 0;
  b.t.a.spin = lerp(b.t.a.spin || 0, 1, ease(dt, 1.5));
  b.v = lerp(b.v, up ? q.y * T.top : 0, ease(dt, 1.4));
  b.st = lerp(b.st, q.x, ease(dt, 4));
  b.yaw -= b.st * dt * 1.5;
  b.vy = lerp(b.vy, lift * 10, ease(dt, 2.6));
  p.x -= sin(b.yaw) * b.v * dt;
  p.z -= cos(b.yaw) * b.v * dt;
  p.y = min(p.y + b.vy * dt, 110);
  const gr = (b.gr = max(topAt(p.x, p.z), GY));
  if (p.y < gr) {
    p.y = lerp(p.y, gr, ease(dt, 9));
    b.vy = max(0, b.vy);
  }
  p.x = clamp(p.x, -330, 330);
  p.z = clamp(p.z, -330, 330);
  b.pi = lerp(b.pi, up ? b.v * 0.012 : 0, ease(dt, 3));
  b.ro = lerp(b.ro, up ? b.st * 0.3 : 0, ease(dt, 3));
  const g = b.t.g;
  g.position.copy(p);
  g.rotation.set(b.pi, b.yaw + PI, b.ro);
  b.t.tick(dt);
}
const steerTo = (b, x, z) => {
  const e0 = atan2(-(x - b.p.x), -(z - b.p.z)) - b.yaw,
    e = e0 - round(e0 / 2 / PI) * 2 * PI;
  return { x: clamp(-e * 2.2, -1, 1), y: abs(e) > 1.2 ? 0.45 : 1, e };
};

/* ----- The open city: walk about, take any car, and pick a mission ----- */
const near3 = (p, x, z, d) => hypot(p.x - x, p.z - z) < d,
  houses = () =>
    cells
      .map((c, i) => i)
      .filter(i => /house|flats|tower|shop|school|palace|castle|market|barn|station|taj|eiffel|colosseum/.test(cells[i].o)),
  doorOf = i => {
    const d = faces(i),
      x = cx(i) + DX[d] * 5.4,
      z = cz(i) + DZ[d] * 5.4;
    return { x, z, y: max(groundAll(x, z, 60), GY), i };
  };
// how much of the straight way from a to b is water
const wetWay = (a, b) => {
  let n = 0;
  for (let i = 1; i < 16; i++) {
    const x = lerp(a.x, b.x, i / 16),
      z = lerp(a.z, b.z, i / 16);
    if (wetAt(x, z) || inLake(x, z, -1)) n++;
  }
  return n / 15;
};
// the direction with the longest free way ahead
const openWay = p => {
  let b = 0,
    bd = -1;
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * 2 * PI;
    let d = 3;
    for (; d < 84; d += 3) {
      const x = p.x - sin(a) * d,
        z = p.z - cos(a) * d,
        q = cells[at(floor(x / S + W / 2), floor(z / S + H / 2))];
      if (
        wetAt(x, z) ||
        inLake(x, z, 1) ||
        (q && q.o && q.o != 'road' && (TALLNESS[q.o] || 4) > 3) ||
        bodyHit(x, max(groundAll(x, z, p.y + 3), GY) + 0.12, z, 1.2, 1) ||
        (!q && out.trees.some(t => hypot(t.x - x, t.z - z) < t.r + 1.2))
      )
        break;
    }
    if (d > bd) {
      bd = d;
      b = a;
    }
  }
  return b;
};
const dryDoors = () =>
  houses()
    .map(doorOf)
    .filter(q => !wetAt(q.x, q.z) && !bodyHit(q.x, max(q.y, 0) + 0.12, q.z, 1.1, 0.5));
const spread3 = (L, n, p) => {
  const out = [];
  let at0 = p;
  L = [...L];
  while (L.length && out.length < n) {
    const far = new Map(L.map(q => [q, abs(hypot(q.x - at0.x, q.z - at0.z) - 48) + wetWay(at0, q) * 90]));
    L.sort((a, b) => far.get(a) - far.get(b));
    const q = L.splice((random() * min(3, L.length)) | 0, 1)[0];
    out.push(q);
    at0 = q;
  }
  return out;
};
const outside = n => {
  const X = W * R,
    Z = H * R,
    P = [
      [X + 13, Z + 12],
      [X + 13, 0],
      [X + 13, -Z - 4.5],
      [0, -Z - 4.5],
      [-X - 12, -Z - 4.5],
      [-X - 12, 0],
      [-X - 12, Z + 12],
      [0, Z + 12]
    ];
  return P.map(([x, z]) => ({ x, z, y: GY })).slice(0, n || 8);
};
const MISSIONS = {
  pizza: {
    n: 'Pizza time',
    say: 'Bring six hot pizzas to the doors',
    ic: 'go',
    time: 110,
    car: 'bike',
    begin(r, m) {
      const L = dryDoors();
      m.P = spread3(L.length ? L : outside(), 6, r.p);
      m.i = 0;
    },
    step(r, m) {
      const q = m.P[m.i];
      m.goal = q;
      if (near3(r.p, q.x, q.z, 5)) {
        m.i++;
        const o = m.P[m.i];
        m.left += o ? 7 + hypot(o.x - q.x, o.z - q.z) / 8 : 0;
        pop3(q, 'Delicious!');
        if (m.i == m.P.length) return 1;
      }
    },
    title: () => 'All pizzas delivered!',
    note: m => 'Pizza ' + (m.i + 1) + ' of ' + m.P.length
  },
  taxi: {
    n: 'Taxi driver',
    say: 'Take three people where they want to go',
    ic: 'seat',
    time: 150,
    car: 'taxi',
    begin(r, m) {
      m.L = dryDoors();
      if (m.L.length < 4) m.L = outside();
      m.i = 0;
      this.next(r, m);
    },
    next(r, m) {
      const [a, b] = spread3(m.L, 2, r.p);
      m.a = a;
      m.b = b;
      m.in = 0;
      m.man = r.man(a, CLOTHES[m.i % 8]);
    },
    step(r, m, dt) {
      const q = m.in ? m.b : m.a;
      m.goal = q;
      if (near3(r.p, q.x, q.z, 5.5) && abs(r.car ? r.car.v : 0) < 7) {
        if (!m.in) {
          m.in = 1;
          m.left += 8;
          r.gone(m.man);
          pop3(q, 'Please drive me home!');
        } else {
          m.i++;
          m.left += 14;
          pop3(q, 'Thank you!');
          const w = r.man(q, CLOTHES[(m.i - 1) % 8]);
          setTimeout(() => ride == r && r.gone(w), 4000);
          if (m.i == 3) return 1;
          this.next(r, m);
        }
      }
    },
    title: () => 'Three happy people!',
    note: m => (m.in ? 'Drive them to the light' : 'Pick up a passenger') + ' · ' + (m.i + 1) + ' of 3'
  },
  race: {
    n: 'Street race',
    say: 'Two laps round the whole world against three cars',
    ic: 'rails',
    time: 0,
    car: 'sport',
    begin(r, m) {
      const P = outside();
      m.P = P;
      m.i = 0;
      m.lap = 0;
      const q = P[7];
      r.car.p.set(q.x + 4, GY, q.z + 1.5);
      r.car.yaw = -PI / 2;
      r.car.v = 0;
      m.foes = [
        ['sport', 'blue', 24],
        ['sport', 'yellow', 26],
        ['sport', 'purple', 28]
      ].map(([k, c, v], n) => {
        const b = newCar(k, q.x - 1 - n * 5, q.z - 2 + (n % 2) * 4.6, -PI / 2, c);
        b.T = { ...b.T, top: v };
        b.i = 0;
        b.n = n;
        r.g.add(b.t.g);
        return b;
      });
      m.go = 3.4;
    },
    step(r, m, dt) {
      m.go -= dt;
      const s = Math.ceil(m.go);
      if (m.go > 0) {
        if (s != m.s) {
          m.s = s;
          if (s < 4) {
            tell(String(s));
            sfx.tone(440, 440, 0, 0.2, 0.3);
          }
        }
        r.car.v = 0;
        return;
      }
      if (m.s) {
        m.s = 0;
        tell('GO!');
        sfx.tone(880, 880, 0, 0.4, 0.3);
      }
      const N = m.P.length * 2,
        order = b => b.i + 1 - min(1, hypot(b.p.x - m.P[b.i % 8].x, b.p.z - m.P[b.i % 8].z) / 300);
      for (const b of m.foes) {
        const q = m.P[b.i % 8],
          w = steerTo(b, q.x + sin(b.n * 2 + b.i) * 3, q.z + cos(b.n * 3 + b.i) * 3);
        if (b.i < N) driveCar(b, dt, w);
        if (near3(b.p, q.x, q.z, 12) && b.i < N) b.i++;
      }
      r.car.i = m.i;
      const q = m.P[m.i % 8];
      m.goal = q;
      if (near3(r.p, q.x, q.z, 13)) {
        m.i++;
        sfx.note2(m.i % 10, 0);
      }
      m.place = 1 + m.foes.filter(b => order(b) > order({ i: m.i, p: r.p })).length;
      if (m.i >= N) {
        m.stars = 4 - m.place;
        return m.place < 4 ? 1 : 1;
      }
    },
    end(r, m) {
      m.foes.forEach(b => {
        r.g.remove(b.t.g);
        trash(b.t.g);
      });
    },
    note: m => 'Place ' + (m.place || 4) + ' of 4 · gate ' + min(16, m.i + 1) + ' of 16',
    bonus: m => [0, 40, 25, 12, 5][m.place],
    title: m => (m.place == 1 ? 'You won the race!' : 'Place ' + m.place + ' of 4')
  },
  police: {
    n: 'Police chase',
    say: 'Three police cars want to catch you. Get away for 60 seconds!',
    ic: 'boost',
    time: 60,
    car: 'sport',
    win: 1,
    begin(r, m) {
      r.heat = 3;
      r.caught = 0;
    },
    step(r, m) {
      if (r.busted) {
        m.lost = 'They got you!';
        return -1;
      }
      m.worst = max(m.worst || 0, r.caught);
      m.stars = m.worst < 0.3 ? 3 : m.worst < 0.7 ? 2 : 1;
      m.goal = null;
    },
    end(r) {
      r.heat = 0;
    },
    title: () => 'You got away!',
    note: () => 'Keep moving! Hold Turbo to get away'
  },
  robot: {
    n: 'Runaway robot',
    say: 'A silly robot ran away. Touch it three times',
    ic: 'jump',
    time: 80,
    begin(r, m) {
      r.out();
      m.i = 0;
      m.t = toy((k, a) => {
        k.box(0.9, 0.9, 0.7, 0, 0.5, 0, 'sky', 0.14);
        k.box(0.7, 0.55, 0.6, 0, 1.45, 0, 'white', 0.14);
        for (const s of [-1, 1]) {
          k.on('b', () => k.ball(0.11, s * 0.17, 1.75, 0.3, 'hot', 9));
          k.cyl(0.14, 0.5, s * 0.24, 0, 0, INK, { n: 8 });
          a.move(
            s * 0.56,
            1.2,
            0,
            g => {
              g.rod([0, 0, 0], [s * 0.2, -0.6, 0], 0.08, 'steel', 6);
              g.ball(0.13, s * 0.2, -0.62, 0, 'yellow', 7);
            },
            (g, t) => {
              g.rotation.z = s * (1.6 + sin(t * 13 + s) * 0.7);
            }
          );
        }
        k.rod([0, 2, 0], [0, 2.4, 0], 0.03, 'steel', 4);
        k.on('t', () => k.ball(0.12, 0, 2.45, 0, 'red', 8));
      });
      r.g.add(m.t.g);
      m.b = newBody(r.p.x + 12, r.p.y + 0.3, r.p.z + 8);
      m.yaw = 0;
    },
    step(r, m, dt) {
      const b = m.b,
        d = hypot(b.p.x - r.p.x, b.p.z - r.p.z);
      if ((m.turn = (m.turn || 0) - dt) < 0 || b.wall > 0.3) {
        m.turn = 0.5 + random() * 0.7;
        const away = atan2(b.p.x - r.p.x, b.p.z - r.p.z),
          X = W * R - 8,
          Z = H * R - 8;
        m.dir =
          abs(b.p.x) > X || abs(b.p.z) > Z
            ? atan2(-b.p.x, -b.p.z) + random() - 0.5
            : d < 20
              ? away + (random() - 0.5) * 1.8
              : random() * 6.3;
      }
      const v = d < 26 ? 8.6 : 3;
      footStep(b, dt, sin(m.dir) * v, cos(m.dir) * v, { climb: 8 });
      m.yaw += (m.dir - m.yaw - round((m.dir - m.yaw) / 2 / PI) * 2 * PI) * ease(dt, 8);
      m.t.g.position.copy(b.p);
      m.t.g.position.y += abs(sin(clock * 11)) * 0.22;
      m.t.g.rotation.y = m.yaw;
      m.t.tick(dt);
      m.goal = b.p;
      if (d < 2.3 && abs(b.p.y - r.p.y) < 3) {
        m.i++;
        pop3(b.p, m.i < 3 ? 'Got it! It ran off again' : 'Beep, you win');
        if (m.i == 3) return 1;
        b.p.y += 0.4;
        const a = random() * 6.3;
        b.p.x = clamp(b.p.x + cos(a) * 15, -W * R + 4, W * R - 4);
        b.p.z = clamp(b.p.z + sin(a) * 15, -H * R + 4, H * R - 4);
        b.p.y = max(topAt(b.p.x, b.p.z), 0) + 0.3;
      }
    },
    end(r, m) {
      r.g.remove(m.t.g);
      trash(m.t.g);
    },
    title: () => 'You caught the robot!',
    note: m => 'Touched ' + m.i + ' of 3 times'
  },
  fire: {
    n: 'Fire!',
    say: 'Put out four fires with the fire engine',
    ic: 'horn',
    time: 130,
    car: 'fire',
    begin(r, m) {
      let L = houses().map(i => ({ i, x: cx(i), z: cz(i), y: baseY(i) + (TALLNESS[cells[i].o] || 5) * 0.72, r: 9 }));
      if (L.length < 4) L = outside().map(q => ({ ...q, y: 1 }));
      m.P = spread3(L, 4, r.p).map(q => ({ ...q, hp: 1 }));
    },
    step(r, m, dt) {
      let n = null,
        nd = 1e9;
      for (const q of m.P) {
        if (q.hp <= 0) {
          if (random() < dt * 5) puffs.add(q.x, q.y + 1, q.z, 0, 2, 0, 1, 2, 'white', { drag: 0.3 });
          continue;
        }
        if (random() < dt * 34 * (0.4 + q.hp))
          puffs.add(
            q.x + (random() - 0.5) * 4,
            q.y + random() * 1.5,
            q.z + (random() - 0.5) * 4,
            0,
            5 + random() * 4,
            0,
            0.9 + random() * q.hp,
            0.8 + random() * 0.5,
            random() < 0.4 ? 'yellow' : random() < 0.6 ? 'orange' : 'red',
            { drag: 0.3 }
          );
        if (random() < dt * 5) puffs.add(q.x, q.y + 4, q.z, random() - 0.5, 5, random() - 0.5, 1.5, 2.4, 'slate', { drag: 0.2 });
        const d = hypot(q.x - r.p.x, q.z - r.p.z);
        if (d < nd) {
          nd = d;
          n = q;
        }
      }
      m.goal = n;
      m.near = nd;
      if (!n) return 1;
      r.aimAt = nd < 26 ? n : null;
      if (r.wet3 && nd < 26) {
        n.hp -= dt * 0.42;
        if (n.hp <= 0) {
          pop3({ x: n.x, y: n.y, z: n.z }, 'The fire is out!');
          m.left += 12;
        }
      }
    },
    title: () => 'All fires are out!',
    note: m => 'Fires left: ' + m.P.filter(q => q.hp > 0).length + (m.near < 26 ? ' · hold Water!' : ' · drive to the smoke')
  },
  rescue: {
    n: 'Helicopter rescue',
    say: 'Fly up and pick up four people from the roofs',
    ic: 'drone',
    time: 170,
    car: 'heli',
    begin(r, m) {
      const L = cells
        .map((c, i) => i)
        .filter(
          i =>
            ((TALLNESS[cells[i].o] || 0) > 8.5 && !THINGS[cells[i].o].deep) ||
            (isHill(cells[i]) && landTop((i % W) * 4 + 1, floor(i / W) * 4 + 1) > 9)
        )
        .map(i => {
          const x = isHill(cells[i]) ? wx((i % W) * 4 + 1) : cx(i),
            z = isHill(cells[i]) ? wz(floor(i / W) * 4 + 1) : cz(i);
          return { x, z, y: isHill(cells[i]) ? landTop(gridX(x), gridZ(z)) * B : baseY(i) + TALLNESS[cells[i].o] - 0.4 };
        });
      m.P = spread3(L.length > 3 ? L : outside(), 4, r.p);
      m.M = m.P.map((q, n) => {
        const w = r.man(q, CLOTHES[n]);
        w.a.wave = 1;
        return w;
      });
      m.i = 0;
      m.home = { x: r.p.x, z: r.p.z, y: r.p.y };
    },
    step(r, m) {
      const left = m.P.filter(q => !q.got);
      let n = null,
        nd = 1e9;
      for (const q of left) {
        const d = hypot(q.x - r.p.x, q.z - r.p.z);
        if (d < nd) {
          nd = d;
          n = q;
        }
      }
      if (n) {
        m.goal = n;
        if (nd < 5 && abs(r.p.y - n.y - 1) < 6) {
          n.got = 1;
          m.i++;
          r.gone(m.M[m.P.indexOf(n)]);
          m.left += 8;
          pop3(n, 'Saved!');
        }
      } else {
        m.goal = m.home;
        if (near3(r.p, m.home.x, m.home.z, 8) && r.p.y < m.home.y + 4) return 1;
      }
    },
    end(r, m) {
      m.M.forEach(w => r.gone(w));
    },
    title: () => 'Everybody is safe!',
    note: m => (m.i < 4 ? 'Saved ' + m.i + ' of 4 · hover close to them' : 'All on board: land at the light')
  },
  jump: {
    n: 'Big jump',
    say: 'Race up the ramp and fly as far as you can. Three tries',
    ic: 'up',
    time: 0,
    car: 'sport',
    begin(r, m) {
      m.i = 0;
      m.far = 0;
      this.put(r);
    },
    put(r) {
      const q = r.ramps[0],
        c = r.car;
      c.p.set(q.x - cos(0) * 62, GY, q.z);
      c.yaw = -PI / 2;
      c.v = 0;
      c.vy = 0;
      r.cy = c.yaw;
    },
    step(r, m, dt) {
      const c = r.car,
        q = r.ramps[0];
      m.goal = { x: q.x, z: q.z, y: q.h };
      const air = c.p.y - c.gr > 1;
      if (air && !m.up && c.p.x > q.x + 4) {
        m.up = 1;
        m.x0 = c.p.x;
      }
      if (m.up && !air) {
        m.up = 0;
        const d = max(0, round((c.p.x - m.x0) * 1));
        m.i++;
        m.far = max(m.far, d);
        pop3(c.p, d + ' metres!');
        m.wait = 1.6;
      }
      if (m.wait && (m.wait -= dt) <= 0) {
        m.wait = 0;
        if (m.i >= 3) {
          m.stars = starsFor(m.far, 18, 32, 46);
          return 1;
        }
        this.put(r);
      }
      if (c.p.x > q.x + 90 && !m.up && !m.wait) this.put(r);
    },
    note: m => 'Try ' + min(3, m.i + 1) + ' of 3 · best ' + m.far + ' m',
    bonus: m => round(m.far * 0.8),
    title: m => m.far + ' metres through the air!'
  }
};
const pop3 = (q, s) => {
  burst(q.x, (q.y || 0) + 2, q.z, 26, 8, 4);
  sfx.magic();
  tell(s);
};
let mapPic = null,
  mapKey = '';
function radar(r) {
  // a round map of the surroundings; you are in the middle
  const cv = $('#radar'),
    g = cv.getContext('2d'),
    z = 5,
    key = W + ',' + H + cells.map(c => c.g + (c.t ? 't' : '') + (c.o ? (c.o == 'road' ? 'r' : 'o') : '')).join('');
  if (key != mapKey) {
    mapKey = key;
    mapPic = document.createElement('canvas');
    mapPic.width = W * z * 2;
    mapPic.height = H * z * 2;
    const m = mapPic.getContext('2d');
    cells.forEach((c, i) => {
      const x = (i % W) * z * 2,
        y = floor(i / W) * z * 2;
      m.fillStyle = c.g == 1 || c.g == 4 || c.wt ? '#4aa9ea' : isHill(c) ? '#a7adb8' : '#79c65f';
      m.fillRect(x, y, z * 2, z * 2);
      if (c.o == 'road') {
        m.fillStyle = '#5d6474';
        m.fillRect(x, y, z * 2, z * 2);
      } else if (c.o) {
        m.fillStyle = /tree|pine|jungle|palm|flowers/.test(c.o) ? '#4c9b3f' : '#e8a25a';
        m.fillRect(x + 2, y + 2, z * 2 - 4, z * 2 - 4);
      }
      if (c.t) {
        m.strokeStyle = '#8f5631';
        m.lineWidth = 3;
        for (const d of sides(c.t)) {
          m.beginPath();
          m.moveTo(x + z, y + z);
          m.lineTo(x + z + DX[d] * z, y + z + DZ[d] * z);
          m.stroke();
        }
      }
    });
  }
  const s = cv.width,
    k = s / 150,
    c = s / 2,
    yaw = r.car ? r.car.yaw : r.cy || 0;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, s, s);
  g.save();
  g.beginPath();
  g.arc(c, c, c - 3, 0, 2 * PI);
  g.clip();
  g.fillStyle = '#9ad081';
  g.fillRect(0, 0, s, s);
  g.translate(c, c);
  g.rotate(yaw);
  g.scale(k, k);
  g.translate(-r.p.x, -r.p.z);
  g.fillStyle = '#4aa9ea';
  g.beginPath();
  g.ellipse(out.L.x, out.L.z, out.L.rx, out.L.rz, 0, 0, 7);
  g.fill();
  g.strokeStyle = '#5d6474';
  g.lineWidth = 12;
  g.beginPath();
  g.ellipse(out.T.x, out.T.z, out.T.rx, out.T.rz, 0, 0, 7);
  g.stroke();
  g.drawImage(mapPic, -W * R, -H * R, W * S, H * S);
  const dot = (x, zz, q, col) => {
    g.fillStyle = col;
    g.strokeStyle = '#fff';
    g.lineWidth = 1.5 / k;
    g.beginPath();
    g.arc(x, zz, q / k, 0, 7);
    g.fill();
    g.stroke();
  };
  for (const v of r.cars) if (v != r.car) dot(v.p.x, v.p.z, 4, '#ffb52c');
  for (const v of r.cops) dot(v.p.x, v.p.z, 6, sin(clock * 12) > 0 ? '#e5322d' : '#1f6fe5');
  if (r.m && r.m.foes) for (const v of r.m.foes) dot(v.p.x, v.p.z, 5, '#8b4fd8');
  const q = r.m && r.m.goal;
  if (q) {
    const dx = q.x - r.p.x,
      dz = q.z - r.p.z,
      l = hypot(dx, dz),
      m = min(l, 66);
    dot(r.p.x + (dx / (l || 1)) * m, r.p.z + (dz / (l || 1)) * m, 7 + sin(clock * 6) * 1.5, '#ffd640');
  }
  g.restore();
  g.save();
  g.translate(c, c);
  g.fillStyle = '#fff';
  g.strokeStyle = '#1f2a5c';
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(0, -13);
  g.lineTo(9, 10);
  g.lineTo(0, 5);
  g.lineTo(-9, 10);
  g.closePath();
  g.fill();
  g.stroke();
  g.restore();
  g.lineWidth = 5;
  g.strokeStyle = '#1f2a5c';
  g.beginPath();
  g.arc(c, c, c - 3, 0, 7);
  g.stroke();
}
// the side from which nothing stands between the camera and you: roofs and trees, lamp posts, the roller coaster. Says how good it is, too
function clearView(p) {
  const L = built.flatMap((b, i) =>
      b && b.glows && hypot(cx(i) - p.x, cz(i) - p.z) < 24
        ? b.glows.filter(q => q.y > 1.6).map(q => [cx(i) + q.x - p.x, cz(i) + q.z - p.z])
        : []
    ),
    sq = (x, z) => at(floor(x / S + W / 2), floor(z / S + H / 2));
  let b = 1e9,
    y = cam.az;
  for (let k = 0; k < 16; k++) {
    const a = cam.az + (k * PI) / 8,
      X = sin(a),
      Z = cos(a);
    let n = min(k, 16 - k) * 0.1;
    for (const [q, w] of [
      [2, 1],
      [4.5, 1],
      [7.4, 1.3],
      [9, 0.6],
      [-5, 0.4],
      [-10, 0.3],
      [-15, 0.2]
    ])
      n += w * max(0, topAt(p.x + X * q, p.z + Z * q) - 2);
    for (const [x, z] of L) {
      const u = x * X + z * Z,
        v = abs(x * Z - z * X);
      if (u > 0.5 && u < 10 && v < 1.6) n += 6;
      else if (u < 0 && u > -12 && v < 0.8) n += 1;
    }
    for (const q of [0, 2.5, 5, 7.5, 9.5, -3, -6]) {
      const i = sq(p.x + X * q, p.z + Z * q);
      if (i >= 0 && (cells[i].k || cells[i].a)) n += q > 0 ? 4 : 1.6;
    }
    if (n < b) {
      b = n;
      y = a;
    }
  }
  return [y, b];
}
// where the open city begins: beside a street or on free ground, with a clear view
function streetSpot() {
  const L = cells
    .map((c, i) => i)
    .filter(i => {
      const c = cells[i];
      return !c.g && !c.t && !c.b && !c.k && (!c.o || c.o == 'road');
    })
    .sort((a, b) => hypot(cx(a) - goal.x, cz(a) - goal.z) - hypot(cx(b) - goal.x, cz(b) - goal.z))
    .slice(0, 30);
  let best = null,
    bd = 1e9;
  for (const i of L) {
    const e = cells[i].o ? 2.9 : 0,
      p = new THREE.Vector3(cx(i) - e, 0.3, cz(i) - e),
      [y, n] = clearView(p),
      q = n + hypot(cx(i) - goal.x, cz(i) - goal.z) * 0.03;
    if (q < bd) {
      bd = q;
      best = [p, y];
    }
  }
  if (best) return best;
  const p = freeSpot() || new THREE.Vector3(0, GY, H * R + 10);
  return [p, clearView(p)[0]];
}
GAMES.hero = {
  n: 'Open city',
  get pad() {
    return ride && ride.car ? (ride.car.T.fly ? ['Forward', 'Back', 'Left', 'Right', 0] : ['Go', 'Brake', 'Left', 'Right', 0]) : undefined;
  },
  get stick() {
    return !(ride && ride.car);
  },
  get updown() {
    return !!(ride && ride.car && ride.car.T.fly);
  },
  fire: ['jump', 'Jump'],
  radar: 1,
  acts: ['inout', 'jobs', 'toot3', 'view3'],
  tip: [
    'Walk with the arrow keys, F gets into the nearest car and out again, M opens the missions. Drag to look round.',
    'Walk with the stick. Get in takes the nearest car, Missions has jobs for you.'
  ],
  ACTS: {
    inout: ['seat', 'Get in', (b, r) => GAMES.hero.swap(r)],
    jobs: ['star', 'Missions', (b, r) => GAMES.hero.list(r)],
    toot3: [
      'horn',
      'Horn',
      (b, r) => {
        sfx.beep();
        r.me.a.wave = 1;
        setTimeout(() => (r.me.a.wave = 0), 1200);
      }
    ],
    view3: [
      'eye',
      'Other view',
      (b, r) => {
        r.far = ((r.far || 0) + 1) % 3;
      }
    ]
  },
  // a car that is stuck hops to the nearest free place, rather towards the goal
  unjam(r, c) {
    const g = r.m && r.m.goal,
      p = c.p;
    let b = null,
      bd = 1e9;
    for (let d = 5; d < 50; d += 4)
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * 2 * PI,
          x = p.x + cos(a) * d,
          z = p.z + sin(a) * d,
          q = cells[at(floor(x / S + W / 2), floor(z / S + H / 2))];
        if (abs(x) > 320 || abs(z) > 320 || wetAt(x, z) || inLake(x, z, 2)) continue;
        const y = max(groundAll(x, z, p.y + 3), GY);
        if (
          abs(y - p.y) > 9 ||
          (q && (q.t || (q.o && q.o != 'road' && (TALLNESS[q.o] || 4) > 3))) ||
          bodyHit(x, y + 0.12, z, 1.3, 1.1) ||
          (!q && out.trees.some(t => hypot(t.x - x, t.z - z) < t.r + 1.4))
        )
          continue;
        const e = d + (g ? hypot(g.x - x, g.z - z) * 0.8 : 0) - (q && q.o == 'road' ? 8 : 0);
        if (e < bd) {
          bd = e;
          b = { x, y, z };
        }
      }
    if (!b) return;
    for (let i = 0; i < 12; i++)
      puffs.add(
        p.x + random() - 0.5,
        p.y + random() * 2,
        p.z + random() - 0.5,
        (random() - 0.5) * 5,
        2,
        (random() - 0.5) * 5,
        0.7,
        0.8,
        'white'
      );
    p.set(b.x, b.y + 1.4, b.z);
    c.v = c.vy = 0;
    if (g) c.yaw = atan2(-(g.x - b.x), -(g.z - b.z));
    sfx.boing();
    tell('Hop, back on the road');
  },
  start(r, o) {
    hasLand();
    const [p, yaw0] = streetSpot();
    r.g = new THREE.Group();
    scene.add(r.g);
    r.b = newBody(p.x, p.y, p.z);
    r.p = r.b.p;
    r.me = toy((k, a) => mate(k, a, 'red', { hat: 'yellow', bag: 'sky' }));
    r.g.add(r.me.g);
    r.yaw = yaw0 + PI;
    r.gy = r.gp = 0;
    r.cars = [];
    r.cops = [];
    r.men = [];
    r.heat = 0;
    r.caught = 0;
    r.turbo = 1;
    r.cy = yaw0;
    r.man = (q, c) => {
      const w = toy((k, a) => mate(k, a, c, { hat: 'none', skin: ['#ffd9ae', '#b67a4d', '#8d5a3a'][(random() * 3) | 0] }));
      w.g.position.set(q.x, q.y != null ? q.y : GY, q.z);
      w.g.rotation.y = random() * 6;
      w.a.wave = 1;
      r.g.add(w.g);
      r.men.push(w);
      return w;
    };
    r.gone = w => {
      if (!r.men.includes(w)) return;
      r.men.splice(r.men.indexOf(w), 1);
      r.g.remove(w.g);
      trash(w.g);
    };
    r.out = () => {
      if (r.car) this.swap(r);
    };
    const roads = cells
        .map((c, i) => i)
        .filter(i => cells[i].o == 'road')
        .sort(() => random() - 0.5),
      lots = cells
        .map((c, i) => i)
        .filter(i => !cells[i].g && !cells[i].t && !cells[i].o && !cells[i].b)
        .sort((a, b) => hypot(cx(a) - p.x, cz(a) - p.z) - hypot(cx(b) - p.x, cz(b) - p.z)),
      put = (k, i, c) => {
        const v = newCar(k, i.x, i.z, i.a || 0, c);
        r.g.add(v.t.g);
        r.cars.push(v);
      },
      X = W * R,
      Z = H * R;
    ['jeep', 'sport', 'bike', 'taxi', 'police', 'fire'].forEach((k, n) => {
      const i = n < 3 && lots.length > n * 2 + 1 ? lots[n * 2 + 1] : roads.length > n ? roads[n] : null;
      put(
        k,
        i != null ? { x: cx(i) + 2.1, z: cz(i) + 1.6, a: random() * 6 } : { x: -X * 0.7 + n * 9, z: Z + 9, a: PI / 2 },
        k == 'sport' ? 'red' : undefined
      );
    });
    put('heli', { x: 14, z: Z + 12, a: 0 });
    put('sport', { x: X + 9, z: 20, a: 0 }, 'blue');
    r.ramps = [{ x: 10, z: Z + 66, len: 15, w: 9, h: 5.6 }];
    const q = r.ramps[0],
      ra = toy(k => {
        k.ext(
          [
            [-q.len / 2, 0],
            [q.len / 2, 0],
            [q.len / 2, q.h],
            [-q.len / 2, 0.05]
          ],
          q.w,
          0,
          0,
          0,
          'orange'
        );
        for (let i = 0; i < 7; i++)
          k.at(
            -q.len / 2 + ((i + 0.5) * q.len) / 7,
            ((i + 0.5) / 7) * q.h + 0.04,
            0,
            () => k.box(0.7, 0.05, q.w * 0.96, 0, 0, 0, 'white', 0.01),
            0,
            0,
            atan2(q.h, q.len)
          );
        for (const s of [-1, 1]) k.rod([q.len / 2, 0, (s * q.w) / 2], [q.len / 2, q.h + 3, (s * q.w) / 2], 0.14, 'white', 6);
        k.box(0.2, 1, q.w + 1, q.len / 2, q.h + 2.6, 0, 'red', 0.06);
      });
    ra.g.position.set(q.x, GY, q.z);
    r.g.add(ra.g);
    r.ramp = (x, z) => {
      for (const q of r.ramps) {
        const u = (x - q.x) / q.len + 0.5;
        if (u >= 0 && u <= 1 && abs(z - q.z) < q.w / 2) return GY + u * q.h;
      }
      return -9;
    };
    const C1 = cells
        .map((c, i) => i)
        .filter(i => cells[i].o == 'road' || (!cells[i].o && !cells[i].t && !cells[i].g))
        .sort(() => random() - 0.5)
        .slice(0, 26),
      cg = new Kit();
    cg.at(
      0,
      0,
      0,
      () => {
        cg.cyl(0.62, 0.18, 0, -0.09, 0, 'gold', { n: 16, b: 0.04 });
        cg.cyl(0.4, 0.24, 0, -0.12, 0, 'yellow', { n: 14, b: 0.03 });
      },
      0,
      PI / 2
    );
    r.coins = C1.map((i, n) => ({
      x: cx(i) + ((n % 3) - 1) * 1.7,
      z: cz(i) + (((n * 7) % 3) - 1) * 1.7,
      y: max(groundAll(cx(i), cz(i), 60), 0) + 1.2
    }));
    r.cm = new THREE.InstancedMesh(cg.mesh().children[0].geometry, MAT.p, max(1, r.coins.length));
    r.cm.frustumCulled = false;
    r.cm.castShadow = true;
    r.g.add(r.cm);
    r.beam = beam(60, 1.6, 1.9, '#ffe08a');
    r.beam.material = SHAFT;
    r.beam.rotation.x = -PI / 2;
    r.beam.visible = false;
    r.g.add(r.beam);
    r.arrow = pointer3();
    r.g.add(r.arrow);
    r.arrow.visible = false;
    $('#radar').hidden = false;
    if (o.m) setTimeout(() => ride == r && this.take(r, o.m), 60);
    else setTimeout(() => ride == r && !r.m && !r.car && tell('Press Missions for a job, or just drive around'), 7000);
  },
  nearCar(r) {
    let b = null,
      bd = 5.2;
    for (const v of r.cars) {
      const d = hypot(v.p.x - r.p.x, v.p.z - r.p.z) + abs(v.p.y - r.p.y) * 0.4;
      if (d < bd) {
        bd = d;
        b = v;
      }
    }
    return b;
  },
  swap(r, v) {
    // in or out
    if (r.car && !v) {
      const c = r.car;
      if (c.T.fly && c.p.y > c.gr + 3) return tell('Land first');
      c.v = 0;
      c.t.a.driver = 0;
      c.t.a.spin = 0;
      r.car = null;
      const s = 2.6;
      r.b.p.set(
        c.p.x - cos(c.yaw) * s,
        max(groundAll(c.p.x - cos(c.yaw) * s, c.p.z + sin(c.yaw) * s, c.p.y + 1), GY) + 0.1,
        c.p.z + sin(c.yaw) * s
      );
      r.b.vx = r.b.vy = r.b.vz = 0;
      r.p = r.b.p;
      r.yaw = c.yaw + PI;
      r.cy = c.yaw;
    } else {
      const c = v || this.nearCar(r);
      if (!c) return tell('Walk to a car first');
      if (r.car) {
        r.car.t.a.driver = 0;
      }
      r.car = c;
      c.t.a.driver = 1;
      r.p = c.p;
      r.cy = c.yaw;
      sfx.click();
      sfx.tone(70, 130, 0, 0.5, 0.2, 'sawtooth');
      tell(c.T.n + (c.T.fly ? ': the arrows on the right go up and down' : ''));
    }
    r.me.g.visible = !r.car;
    r.cp = null;
    for (const q in held) held[q] = 0;
    stick.x = stick.y = 0;
    hudFor();
    $('#radar').hidden = false;
    this.label(r);
  },
  label(r) {
    const b = $('#acts [data-a=inout] span');
    if (b) b.textContent = r.car ? 'Get out' : 'Get in';
  },
  list(r) {
    if (!$('#shop').hidden) {
      $('#shop').hidden = true;
      return;
    }
    if (r.m) {
      this.stop(r, -1, 'Mission stopped');
      return;
    }
    shop(
      'Pick a mission',
      Object.keys(MISSIONS).map(k => ({
        ic: MISSIONS[k].ic,
        n: MISSIONS[k].n,
        f: () => {
          $('#shop').hidden = true;
          this.take(r, k);
        }
      }))
    );
  },
  take(r, k) {
    const D = MISSIONS[k];
    if (r.m) this.stop(r, 0);
    r.heat = 0;
    r.busted = false;
    const m = (r.m = { k, D, left: D.time || 0, t0: clock });
    if (D.car) {
      let c =
        r.car && r.car.k == D.car
          ? r.car
          : r.cars.filter(v => v.k == D.car && v != r.car).sort((a, b) => a.p.distanceTo(r.p) - b.p.distanceTo(r.p))[0];
      if (!c) {
        c = newCar(D.car, r.p.x + 3, r.p.z, 0);
        r.g.add(c.t.g);
        r.cars.push(c);
      }
      if (c != r.car) {
        if (c.p.distanceTo(r.p) > 14) {
          const q = r.p;
          c.p.set(q.x + 3, q.y, q.z);
          c.gr = null;
        }
        this.swap(r, c);
      }
      if (!D.fly3 && !c.T.fly) {
        c.yaw = openWay(c.p);
        c.v = 0;
        r.cy = c.yaw;
      }
    }
    D.begin(r, m);
    sfx.bell();
    say(D.n + ': ' + D.say, 5200);
    r.last = { m: k };
    $('#acts [data-a=jobs] span').textContent = 'Stop job';
  },
  stop(r, won, why) {
    const m = r.m;
    if (!m) return;
    r.m = null;
    r.aimAt = null;
    if (m.D.end) m.D.end(r, m);
    r.heat = 0;
    r.beam.visible = r.arrow.visible = false;
    const b = $('#acts [data-a=jobs] span');
    if (b) b.textContent = 'Missions';
    if (won > 0) {
      const s = m.stars || (m.D.time ? starsFor(m.left / m.D.time, -9, 0.15, 0.4) : 3),
        c = m.D.bonus ? m.D.bonus(m) : 15 + s * 10;
      pay(c);
      const done = store.get('jobs') || {};
      done[m.k] = max(done[m.k] || 0, s);
      store.set('jobs', done);
      showResult({
        k: 'job ' + m.k,
        n: s,
        title: m.D.title ? m.D.title(m) : m.D.n + ' done!',
        stars: s,
        lines: ['+' + c + ' coins', Object.keys(done).length + ' of ' + Object.keys(MISSIONS).length + ' missions done'],
        unit: ' stars'
      });
    } else if (won < 0) {
      tell(why || 'Time is up. Try again!');
      sfx.oops();
    }
  },
  law(r, dt) {
    // the police: they come when you bump into things too hard
    const want = r.heat;
    while (r.cops.length < want) {
      const a = random() * 6.3,
        x = clamp(r.p.x + cos(a) * 84, -300, 300),
        z = clamp(r.p.z + sin(a) * 84, -300, 300),
        c = newCar('police', x, z, a);
      r.g.add(c.t.g);
      r.cops.push(c);
      if (r.cops.length == 1) tell('The police is after you!');
    }
    if (!want && r.cops.length) {
      for (const c of r.cops) {
        r.g.remove(c.t.g);
        trash(c.t.g);
      }
      r.cops = [];
      r.caught = 0;
    }
    if (!r.cops.length) return;
    let close = 0,
      nd = 1e9;
    r.cops.forEach((c, n) => {
      const lead = r.car ? min(1.1, hypot(c.p.x - r.p.x, c.p.z - r.p.z) / 40) : 0,
        v = r.car ? r.car.v : 0,
        y = r.car ? r.car.yaw : 0,
        q = steerTo(c, r.p.x - sin(y) * v * lead + cos(n * 2.1) * 3, r.p.z - cos(y) * v * lead + sin(n * 2.1) * 3),
        d = hypot(c.p.x - r.p.x, c.p.z - r.p.z);
      if (c.stuck > 1) {
        q.y = -1;
        q.x = -q.x;
        c.stuck -= dt * 1.4;
      } else if (abs(c.v) < 1.5) c.stuck = (c.stuck || 0) + dt;
      else c.stuck = max(0, (c.stuck || 0) - dt);
      if (d < 5) q.y = -0.2;
      driveCar(c, dt, q);
      for (const e of r.cops)
        if (e != c) {
          const l = hypot(e.p.x - c.p.x, e.p.z - c.p.z);
          if (l < 3.4 && l > 0.01) {
            c.p.x += ((c.p.x - e.p.x) / l) * dt * 6;
            c.p.z += ((c.p.z - e.p.z) / l) * dt * 6;
          }
        }
      nd = min(nd, d);
      if (d < 5.4) close = 1;
      if (d > 130) {
        const a = random() * 6.3;
        c.p.set(clamp(r.p.x + cos(a) * 60, -300, 300), 20, clamp(r.p.z + sin(a) * 60, -300, 300));
        c.gr = null;
      }
    });
    if ((r.sir = (r.sir || 0) - dt) < 0) {
      r.sir = 0.55;
      r.hi = !r.hi;
      sfx.vol = clamp(1.1 - nd / 90, 0.1, 0.7);
      sfx.tone(r.hi ? 760 : 560, r.hi ? 760 : 560, 0, 0.5, 0.12, 'triangle', 0.04);
      sfx.vol = 1;
    }
    const slow = abs(r.car ? r.car.v : hypot(r.b.vx, r.b.vz)) < 7;
    r.caught = clamp(r.caught + (close && slow ? dt / 3.4 : -dt * 0.3), 0, 1);
    if (r.caught >= 1) {
      r.busted = true;
      r.heat = 0;
      r.caught = 0;
      if (!r.m) {
        const f = min(10, coins());
        pay(-f);
        tell('Caught! You pay ' + f + ' coins');
        sfx.oops();
        r.busted = false;
      }
    }
    if (!r.m) {
      r.calm = nd > 45 ? (r.calm || 0) + dt : 0;
      if (r.calm > 7) {
        r.heat = 0;
        r.calm = 0;
        tell('You got away!');
        sfx.magic();
      }
    }
  },
  step(r, dt) {
    const q = inPut(r),
      c = r.car;
    if (c) {
      r.moving = abs(c.v) > 1.5;
      const boost = held.fire && c.k != 'fire' && r.turbo > 0.04 && !c.T.fly;
      r.turbo = clamp(r.turbo + (boost ? -dt * 0.3 : dt * 0.14), 0, 1);
      if (c.T.fly) flyCar(c, dt, { x: q.x, y: q.y }, q.l + (held.fire ? 1 : 0));
      else {
        driveCar(c, dt, q, { fast: boost, ramp: r.ramp });
        r.jm = (r.jm || 0) + dt;
        r.push = (r.push || 0) + (q.y ? dt : 0);
        r.vm = max(r.vm || 0, abs(c.v));
        if (r.jm > 2.4) {
          if (r.push > 1.5 && r.vm < 7 && r.at0 && hypot(c.p.x - r.at0.x, c.p.z - r.at0.z) < 3.4) this.unjam(r, c);
          r.at0 = { x: c.p.x, z: c.p.z };
          r.jm = r.push = r.vm = 0;
        }
      }
      if (boost && random() < dt * 30)
        puffs.add(
          c.p.x + sin(c.yaw) * 2.2,
          c.p.y + 0.5,
          c.p.z + cos(c.yaw) * 2.2,
          0,
          0.5,
          0,
          0.35,
          0.5,
          random() < 0.5 ? 'orange' : 'sky',
          { drag: 1 }
        );
      if (c.hit > 13 && !r.m && (r.last3 || 0) < clock) {
        r.last3 = clock + 4;
        r.bumps = (r.bumps || 0) + 1;
        if (r.bumps % 3 == 0 && r.heat < 3) r.heat++;
      }
      if (c.p.y - (c.gr || 0) > 1.2 && !c.T.fly) {
        r.sky = (r.sky || 0) + dt;
        r.from = r.from || c.p.clone();
      } else if (r.sky) {
        if (r.sky > 0.75 && (!r.m || r.m.k != 'jump')) {
          const d = round(hypot(c.p.x - r.from.x, c.p.z - r.from.z));
          if (d > 9) {
            pay(round(d / 5));
            tell('Stunt! ' + d + ' m, +' + round(d / 5) + ' coins');
            sfx.wee();
          }
        }
        r.sky = 0;
        r.from = null;
      }
      if ((r.hum = (r.hum || 0) - dt) < 0) {
        r.hum = 0.13;
        const f = (c.T.fly ? 90 : 58) + abs(c.v) * 4.6 + (abs(c.v) % 9) * 5;
        sfx.tone(f, f, 0, 0.16, 0.055, 'sawtooth', 0.03);
      }
      if (abs(c.v) > 10 && !c.T.fly && c.p.y - c.gr < 0.3 && random() < dt * 12)
        puffs.add(c.p.x + sin(c.yaw) * 2, c.p.y + 0.3, c.p.z + cos(c.yaw) * 2, 0, 0.8, 0, 0.3, 0.9, '#e8dcc0', { drag: 1 });
      r.wet3 = false;
      if (c.k == 'fire') {
        const g = r.aimAt,
          a = g ? atan2(g.x - c.p.x, g.z - c.p.z) - (c.yaw + PI) : 0;
        c.t.a.aim = lerp(c.t.a.aim || 0, a - round((a - (c.t.a.aim || 0)) / 2 / PI) * 2 * PI, ease(dt, 6));
        if (held.fire) {
          r.wet3 = true;
          const y = c.yaw + PI + c.t.a.aim,
            d = g ? hypot(g.x - c.p.x, g.z - c.p.z) : 16,
            T1 = max(0.45, d / 22),
            up = ((g ? g.y : 1) - c.p.y - 2.8) / T1 + 9 * T1;
          for (let i = 0; i < 3; i++)
            puffs.add(
              c.p.x + sin(y) * 1.4,
              c.p.y + 3,
              c.p.z + cos(y) * 1.4,
              (sin(y) * d) / T1 + random() - 0.5,
              up + random() - 0.5,
              (cos(y) * d) / T1 + random() - 0.5,
              0.24,
              T1 * 1.05,
              i ? '#9fe3ff' : 'white',
              { g: 18, drag: 0, grow: 1 }
            );
          if (random() < dt * 9) sfx.hiss(1800, 900, 0, 0.16, 0.2, 0.8);
        }
      }
    } else {
      const run = q.f || (hypot(q.x, q.y) > 0.95 && !held.left && !held.right && abs(stick.y) > 0.9) ? 1.55 : 1,
        v = 7.6 * run,
        a = r.cy + turned.yaw,
        sx = -sin(a),
        sz = -cos(a),
        mx = (sx * q.y - sz * q.x) * v,
        mz = (sz * q.y + sx * q.x) * v,
        b = r.b;
      footStep(b, dt, mx, mz, { jump: r.jump, up: held.rise, power: 11 });
      r.jump = 0;
      const m = hypot(mx, mz);
      if (m > 0.5) {
        const w = atan2(mx, mz);
        r.yaw += (w - r.yaw - round((w - r.yaw) / 2 / PI) * 2 * PI) * ease(dt, 11);
        if (!turned.held)
          r.cy += clamp(w + PI - r.cy - round((w + PI - r.cy) / 2 / PI) * 2 * PI, -1.4, 1.4) * dt * (abs(q.x) > 0.3 ? 1.2 : 0.25);
      }
      r.moving = false;
      const g = r.me.g,
        A = r.me.a;
      g.position.copy(b.p);
      g.rotation.y = r.yaw;
      A.gait = hypot(b.vx, b.vz) / 7;
      A.ph = b.leg * 1.35;
      A.air = !b.floor && !b.climb && !b.wet;
      A.climb = b.climb || b.wet;
      r.me.tick(dt);
      const X = 325;
      b.p.x = clamp(b.p.x, -X, X);
      b.p.z = clamp(b.p.z, -X, X);
      if (offTrees(b.p, 0.5)) {
      }
      const n = this.nearCar(r),
        F = $('#fire');
      fireLabel(n ? ['seat', 'Get in'] : ['jump', 'Jump']);
      r.close = n;
    }
    if (c) fireLabel(c.k == 'fire' ? ['down', 'Water'] : c.T.fly ? ['up', 'Higher'] : ['boost', 'Turbo']);
    for (const v of r.cars) if (v != c && (v.p.y > (v.gr || 0) + 0.1 || abs(v.v) > 0.1)) v.T.fly ? 0 : driveCar(v, dt, { x: 0, y: 0 });
    for (const v of r.cars)
      if (v != c) {
        const l = hypot(v.p.x - r.p.x, v.p.z - r.p.z);
        if (l < (c ? 3.2 : 1.9) && abs(v.p.y - r.p.y) < 2 && l > 0.01) {
          const k = c ? 3.2 : 1.9;
          if (c && !c.T.fly) {
            v.v = 0;
            v.p.x = r.p.x + ((v.p.x - r.p.x) / l) * k;
            v.p.z = r.p.z + ((v.p.z - r.p.z) / l) * k;
            v.gr = null;
            placeCar(v, 0);
            if (abs(c.v) > 8) {
              c.hit = abs(c.v);
              sfx.pop();
            }
            c.v *= 1 - 2 * dt;
          } else if (!c) {
            r.b.p.x = v.p.x + ((r.b.p.x - v.p.x) / l) * k;
            r.b.p.z = v.p.z + ((r.b.p.z - v.p.z) / l) * k;
          }
        }
      }
    for (const w of r.men) w.tick(dt);
    const o = new THREE.Object3D();
    let n = 0;
    r.coins.forEach(k => {
      if (k.got) return;
      if (hypot(k.x - r.p.x, k.z - r.p.z) < (c ? 2.8 : 1.6) && abs(k.y - r.p.y - 0.8) < 3) {
        k.got = 1;
        pay(1);
        r.got = (r.got || 0) + 1;
        sfx.note2(r.got % 10, 0);
        burst(k.x, k.y, k.z, 7, 5, 2);
        return;
      }
      o.position.set(k.x, k.y + sin(clock * 3 + k.x) * 0.15, k.z);
      o.rotation.set(0, clock * 2.6 + k.x, 0);
      o.updateMatrix();
      r.cm.setMatrixAt(n++, o.matrix);
    });
    r.cm.count = n;
    r.cm.instanceMatrix.needsUpdate = true;
    this.law(r, dt);
    const m = r.m;
    if (m && !r.done) {
      if (m.D.time) {
        m.left -= dt;
        if (m.left <= 0) {
          if (m.D.win) this.stop(r, 1);
          else this.stop(r, -1);
        }
      }
      if (r.m) {
        const e = m.D.step(r, m, dt);
        if (e > 0) this.stop(r, 1);
        else if (e < 0) this.stop(r, -1, m.lost);
      }
    }
    const g = r.m && r.m.goal;
    r.beam.visible = r.arrow.visible = !!g;
    if (g) {
      r.beam.position.set(g.x, g.y || 0, g.z);
      aimPointer(r.arrow, r.p, _g2.set(g.x, (g.y || 0) + 1, g.z), c ? 4.8 : 3.4);
    }
    if ((r.rd = (r.rd || 0) - dt) < 0) {
      r.rd = 0.1;
      radar(r);
    }
  },
  fireDown(r) {
    if (!r.car) {
      if (r.close) this.swap(r);
      else r.jump = 1;
    }
  },
  keys(r, k) {
    if (k == 'f') {
      this.swap(r);
      return true;
    }
    if (k == 'm') {
      this.list(r);
      return true;
    }
    if (k == 'h') {
      sfx.beep();
      return true;
    }
    if (k == 'v' || k == 'c') {
      r.far = ((r.far || 0) + 1) % 3;
      return true;
    }
    if (k == ' ' && !r.car) {
      r.jump = 1;
      held.rise = 1;
      return true;
    }
  },
  pose(r, o, dt) {
    const c = r.car,
      f = [1, 1.6, 0.66][r.far || 0];
    if (c) chase(r, o, dt, c.p, c.yaw, (c.T.fly ? 15 : 10) * f, (c.T.fly ? 4.4 : 3.2) * f, c.T.fly ? 7 : 5, 4.4, 60);
    else {
      easeLook(dt);
      const a = r.cy + turned.yaw,
        q = clamp(0.24 - turned.pitch, -0.3, 1.3),
        d = 7.4 * f,
        sx = -sin(a),
        sz = -cos(a);
      _g1.set(r.p.x - sx * cos(q) * d, r.p.y + 1.7 + sin(q) * d, r.p.z - sz * cos(q) * d);
      let t = 1;
      for (let i = 1; i <= 8; i++) {
        const u = i / 8,
          x = lerp(r.p.x, _g1.x, u),
          y = lerp(r.p.y + 1.7, _g1.y, u),
          z = lerp(r.p.z, _g1.z, u);
        if (bodyHit(x, y - 0.3, z, 0.5, 0.25)) {
          t = max(0.2, u - 0.15);
          break;
        }
      }
      _g3.set(r.p.x, r.p.y + 1.7, r.p.z);
      _g1.lerpVectors(_g3, _g1, t);
      const low = max(groundAll(_g1.x, _g1.z, _g1.y), GY) + 0.4;
      if (_g1.y < low) _g1.y = low;
      r.cp = r.cp || _g1.clone();
      r.cp.lerp(_g1, ease(dt, 12));
      gaze(o, r.cp, _g2.set(r.p.x + sx * 2, r.p.y + 1.6, r.p.z + sz * 2));
      o.fov = vw < vh ? 76 : 62;
    }
  },
  hud(r) {
    const m = r.m,
      B1 = [];
    if (r.car && !r.car.T.fly && r.car.k != 'fire') B1.push({ n: 'Turbo', v: r.turbo, c: '#ff9a3c' });
    if (r.cops.length) B1.push({ n: 'Police', v: r.caught, c: sin(clock * 9) > 0 ? '#e5322d' : '#1f6fe5' });
    return {
      v: r.car ? abs(r.car.v) : hypot(r.b.vx, r.b.vz) * 0.55,
      who: m ? m.D.n : r.car ? r.car.T.n : 'Open city',
      s: m
        ? m.D.note(m) + (m.D.time ? ' · ' + max(0, ceil(m.left)) + ' s' : '')
        : coins() + ' coins · ' + (r.car ? 'F or Get out to leave the car' : r.close ? r.close.T.n + ' is here' : 'cars wait all around'),
      bars: B1
    };
  },
  end(r) {
    if (r.m && r.m.D.end) r.m.D.end(r, r.m);
    $('#radar').hidden = true;
    $('#shop').hidden = true;
  }
};
