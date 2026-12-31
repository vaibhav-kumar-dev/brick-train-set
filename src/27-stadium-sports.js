/* ----- Sports: a stadium with people in it, a power gauge and helpers that all sports share ----- */
const SKIN = ['#f3c9a0', '#e2a873', '#c98a58', '#8d5a36'],
  STILL = (r, o) => {
    o.p.set(0, 60, 0);
    o.q.identity();
    o.fov = 50;
  },
  _rc = new THREE.Raycaster(),
  _pl = new THREE.Plane();
const hitPlane = (x, y, nx, ny, nz, c) => {
  _rc.setFromCamera({ x: (x / vw) * 2 - 1, y: 1 - (y / vh) * 2 }, roomCam);
  _pl.normal.set(nx, ny, nz);
  _pl.constant = c;
  return _rc.ray.intersectPlane(_pl, new THREE.Vector3());
};
function gauge(v, a = 0, b = 0) {
  const g = $('#gauge');
  g.hidden = v == null;
  if (v != null) {
    const s = g.style;
    s.setProperty('--v', v * 100 + '%');
    s.setProperty('--a', a * 100 + '%');
    s.setProperty('--w', (b - a) * 100 + '%');
  }
}
// the camera glides to a place and looks at a point
function film(r, dt, fx, fy, fz, tx, ty, tz, k = 5, fov = 46) {
  const first = !r.fc;
  r.fc = r.fc || new THREE.Vector3(fx, fy, fz);
  r.ft = r.ft || new THREE.Vector3(tx, ty, tz);
  const e = first ? 1 : ease(dt, k);
  r.fc.lerp(_g1.set(fx, fy, fz), e);
  r.ft.lerp(_g1.set(tx, ty, tz), e);
  gaze(_po, r.fc, r.ft);
  _po.fov = vw < vh ? min(86, fov * 1.45) : fov;
  lookRoom();
}
const cut3 = r => {
  r.fc = r.ft = null;
};
// L: stands as [x, z, turn, length]
function stadium(
  r,
  {
    field = '#62c04c',
    dark = '#58b344',
    w = 60,
    d = 60,
    L = [
      [0, -34, 0, 50],
      [-34, 0, PI / 2, 44],
      [34, 0, -PI / 2, 44]
    ],
    rows = 4,
    lawn = 1,
    cls
  } = {}
) {
  r.scene = room('#bfe6ff');
  skyIn(r, '#2f8fe6', '#cdeaff', 0.002, { n: 10, d: 175, y: 56, land: field });
  document.body.classList.add('inside', 'play3');
  if (cls) document.body.classList.add(cls);
  const q = rng(77),
    P = [[], []],
    H3 = [[], []];
  addToy(r, (k, a) => {
    if (lawn) for (let i = 0; i < d / 5; i++) k.box(w, 0.02, 5, 0, 0, -d / 2 + 2.5 + i * 5, i % 2 ? field : dark, 0.005);
    L.forEach(([x, z, t, l], j) =>
      k.at(
        x,
        0,
        z,
        () => {
          for (let i = 0; i < rows; i++) {
            k.box(l, 0.8 + i * 0.9, 1.7, 0, 0, -i * 1.65, ['#e8ecf5', '#4a7fe0'][i % 2], 0.05);
            for (let s = -l / 2 + 0.9; s < l / 2 - 0.5; s += 1.35)
              if (q() < 0.86) {
                const lx = s + q() * 0.3,
                  y = 0.8 + i * 0.9,
                  lz = -i * 1.65 - 0.1,
                  u = (q() * 2) | 0;
                const X = x + lx * cos(t) + lz * sin(t),
                  Z = z - lx * sin(t) + lz * cos(t);
                P[u].push([X, y, Z, 0.95 + q() * 0.25, t, CLOTHES[(q() * CLOTHES.length) | 0]]);
                H3[u].push([X, y, Z, 1, t, SKIN[(q() * 4) | 0]]);
              }
          }
          const h = 0.8 + rows * 0.9;
          k.box(l + 0.6, h + 3.4, 0.4, 0, 0, -rows * 1.65 - 0.4, '#d9dfec', 0.05);
          k.box(l + 1, 0.3, rows * 1.65 + 1.6, 0, h + 3.4, -rows * 0.8, ['#e5322d', '#1f6fe5', '#ffb000', '#2ea043'][j % 4], 0.1);
          for (let i = 0; i < l; i += 8) k.box(0.2, h + 3.3, 0.2, -l / 2 + 0.4 + i, 0, -rows * 1.65 + 0.1, 'white', 0.03);
          for (let i = 0; i < l / 4; i++)
            k.box(3.9, 0.95, 0.2, -l / 2 + 2 + i * 4, 0, 1.4, ['#ffcf33', '#e5322d', '#1f6fe5', '#ffffff', '#2ea043'][(i + j) % 5], 0.05);
          for (const s of [-1, 1]) {
            k.rod([(s * l) / 2, h + 3.5, -2], [(s * l) / 2, h + 6.5, -2], 0.09, 'white', 6);
            a.flag((s * l) / 2, h + 5.9, -2, s > 0 ? 'yellow' : 'hot');
          }
        },
        t
      )
    );
  });
  r.fans = [0, 1].map(i => {
    const g = new THREE.Group();
    g.add(
      crowd(
        k => {
          k.lathe(
            [
              [0.34, 0],
              [0.32, 0.3],
              [0.24, 0.62],
              [0.1, 0.78]
            ],
            'white',
            8,
            1
          );
          for (const s of [-1, 1]) k.rod([s * 0.26, 0.56, 0.02], [s * 0.4, 0.95, 0.14], 0.07, 'white', 5);
        },
        P[i],
        false
      ),
      crowd(
        k => {
          k.ball(0.23, 0, 0.98, 0, 'white', 9);
          k.ball(0.045, -0.09, 1.01, 0.21, '#26232b', 5);
          k.ball(0.045, 0.09, 1.01, 0.21, '#26232b', 5);
        },
        H3[i],
        false
      )
    );
    r.scene.add(g);
    return g;
  });
  r.joy = 0;
  return r.scene;
}
function arena(r, dt) {
  for (const t of r.toys) t.tick(dt);
  r.joy = max(0, r.joy - dt * 0.45);
  if (r.fans) r.fans.forEach((f, i) => (f.position.y = abs(sin(clock * 7.5 + i * 1.5)) * 0.42 * min(1, r.joy)));
}
const cheer = (r, n = 1) => {
    r.joy = max(r.joy, n);
    sfx.cheer();
  },
  leaveSport = r => {
    gauge(null);
    document.body.classList.remove('play3', 'hall3', 'snow3');
    leaveRoom(r);
  };
// a hall for games under a roof
function hallRoom(r, w, d, floor = '#e0a85e', wall = '#3a4fa8') {
  r.scene = room('#26305f');
  r.haze = 0;
  document.body.classList.add('inside', 'play3', 'hall3');
  addToy(r, (k, a) => {
    for (let i = 0; i < w / 2; i++) k.box(1.98, 0.3, d, -w / 2 + 1 + i * 2, -0.3, 0, i % 2 ? floor : mix(floor, 'black', 0.07), 0.02);
    for (let y = 0; y < 5; y++)
      for (let i = 0; i < w / 4; i++)
        k.box(
          3.96,
          1.96,
          0.5,
          -w / 2 + 2 + i * 4,
          y * 2,
          -d / 2,
          mix(wall, (i + y) % 3 ? 'white' : 'black', ((i * 7 + y * 3) % 5) * 0.03),
          0.06
        );
    for (const s of [-1, 1])
      for (let y = 0; y < 5; y++)
        for (let i = 0; i < d / 4; i++)
          k.box(0.5, 1.96, 3.96, (s * w) / 2, y * 2, -d / 2 + 2 + i * 4, mix(wall, 'black', 0.1 + ((i * 5 + y) % 4) * 0.03), 0.06);
  });
  return r.scene;
}
// a tri-wave for the power while the button is held
const swell = (r, dt, T = 1.1) => {
  if (!r.ch) return r.pw || 0;
  r.pt += dt;
  const q = (r.pt / T) % 2;
  return (r.pw = q < 1 ? q : 2 - q);
};

/* cricket: twelve balls, three wickets */
GAMES.cricket = {
  n: 'Cricket',
  room: 1,
  pad: ['Hit high', 'Hit low', 'Aim left', 'Aim right', 0],
  fire: ['boost', 'Hit!'],
  unit: 'runs',
  raw: 1,
  acts: [],
  ACTS: {},
  tip: [
    'Press Space when the yellow ring closes round the ball. Early goes left, late goes right. Hold up to hit it high, down to keep it on the grass.',
    'Press Hit! when the yellow ring closes round the ball. Early goes left, late goes right. Hold up to hit it high.'
  ],
  R: 56,
  start(r) {
    const G = this,
      n = 11;
    stadium(r, {
      w: 1,
      d: 1,
      lawn: 0,
      rows: 4,
      L: Array.from({ length: n }, (_, i) => {
        const t = ((i + 0.5) / n) * 2 * PI * 0.86 + 0.07 * 2 * PI;
        return [sin(t) * (G.R + 5), -10 + cos(t) * (G.R + 5), t + PI, 27];
      })
    });
    addToy(r, (k, a) => {
      for (let i = 0; i < 14; i++) {
        const z = -10 - G.R + i * 8 + 4,
          w = sqrt(max(0, G.R * G.R - (z + 10) ** 2)) * 2;
        if (w > 4) k.box(w, 0.02, 8, 0, 0, z, i % 2 ? '#6bc954' : '#5eb948', 0.005);
      }
      k.box(3.2, 0.05, 23, 0, 0.02, -9, '#dcbf8c', 0.02);
      for (const z of [-0.2, -17.8]) k.box(3, 0.06, 0.1, 0, 0.04, z, 'white', 0.01);
      for (const z of [1.1, -19.1]) k.box(3, 0.06, 0.1, 0, 0.04, z, 'white', 0.01);
      k.at(0, 0.1, -10, () => k.ring(G.R, 0.16, 0, 0, 0, 'white', { n: 90, m: 5 }), 0, PI / 2);
      for (let i = 0; i < 40; i++) k.box(0.5, 0.03, 0.5, cos(i * 0.157) * 28, 0.02, -10 + sin(i * 0.157) * 28, 'white', 0.01);
      for (let i = -1; i < 2; i++) k.cyl(0.05, 1.05, i * 0.17, 0, -19.1, '#f2d9a0', { n: 7, b: 0.02 });
      k.at(0, 0, -10 - G.R - 1, () => {
        k.box(11, 5.4, 0.5, 0, 9.4, -7, INK, 0.1);
        k.at(0, 13.4, -6.7, () => plateOn(k, 'CRICKET'), 0, 0, 0, 4.6);
      });
    });
    r.st3 = addToy(r, (k, a) => {
      for (let i = -1; i < 2; i++)
        a.move(
          i * 0.17,
          0,
          1.1,
          g => g.cyl(0.05, 1.05, 0, 0, 0, '#f2d9a0', { n: 7, b: 0.02 }),
          g => {
            g.rotation.x = (a.fall || 0) * (0.9 + i * 0.3);
            g.rotation.z = (a.fall || 0) * i * 0.8;
            g.position.z = 1.1 + (a.fall || 0) * 0.8;
          }
        );
    });
    r.bat = addToy(r, (k, a) => {
      mate(k, a, 'blue', { hat: 'navy', arms: false, leg: 'white' });
      a.move(
        0,
        1.24,
        0.1,
        g => {
          for (const s of [-1, 1]) {
            g.rod([s * 0.3, 0, -0.05], [s * 0.06, -0.5, 0.34], 0.09, 'blue', 8);
            g.ball(0.11, s * 0.06, -0.54, 0.36, 'white', 8);
          }
          g.rod([0, -0.42, 0.36], [0, -0.7, 0.4], 0.05, 'red', 6);
          g.at(0, -1.28, 0.46, () => g.box(0.3, 0.68, 0.1, 0, 0, 0, '#e8c07a', 0.04), 0, -0.08);
        },
        g => {
          const s = a.sw || 0;
          g.rotation.z = s <= 0 ? -0.55 : s < 0.25 ? lerp(-1.7, 0.25, s / 0.25) : lerp(0.25, 2.4, smooth(min(1, (s - 0.25) / 0.45)));
          g.rotation.y = s > 0.25 ? 0.3 : 0;
        }
      );
    });
    r.bat.g.position.set(-0.95, 0, 0);
    r.bat.g.rotation.y = PI / 2;
    r.bow = addToy(r, (k, a) => mate(k, a, 'yellow', { hat: 'green', leg: 'green' }));
    r.F = [
      [1.6, 5.2],
      [-21, -5],
      [23, -3],
      [-31, -33],
      [31, -36],
      [13, -44],
      [-43, -15],
      [43, -17],
      [-15, -26],
      [17, -27]
    ].map(([x, z], i) => {
      const t = addToy(r, (k, a) => mate(k, a, 'yellow', { hat: i % 3 ? 'green' : 'none', leg: 'green', skin: SKIN[i % 4] }));
      return { x, z, hx: x, hz: z, t };
    });
    r.ball = addToy(r, k => {
      k.ball(0.17, 0, 0, 0, '#d8232a', 14);
      k.ring(0.172, 0.02, 0, 0, 0, 'white', { n: 16, m: 4 });
    });
    r.ring3 = addToy(r, k => k.on('b', () => k.ring(0.5, 0.05, 0, 0, 0, 'yellow', { n: 28, m: 6 })));
    r.spot = addToy(r, k => k.on('b', () => k.at(0, 0, 0, () => k.ring(0.34, 0.05, 0, 0, 0, 'white', { n: 20, m: 5 }), 0, PI / 2)));
    r.p = new THREE.Vector3(0, 1, -4);
    r.nb = 0;
    r.w = 0;
    r.log = [];
    r.st = 'wait';
    r.tm = -0.8;
    r.b = null;
    r.sw = 0;
  },
  bowl(r) {
    const h = min(1, r.nb / 12),
      kind = (random() * 4) | 0,
      vz = [19, 22, 15.5, 20][kind] + h * 3,
      x0 = -0.7,
      z0 = -18.4,
      zb = [-5.5, -4, -6.5, -1.9][kind],
      xe = (random() - 0.5) * 0.62,
      xb = kind == 2 ? xe + (random() < 0.5 ? -1 : 1) * 0.7 : xe * 0.8,
      t1 = (zb - z0) / vz,
      t2 = -zb / vz,
      ye = [0.8, 0.95, 0.7, 0.32][kind];
    r.b = {
      x0,
      z0,
      zb,
      xb,
      vz,
      t1,
      vy: (5 * t1 * t1 - 2.15) / t1,
      vy2: (ye + 5 * t2 * t2) / t2,
      vx2: (xe - xb) / t2,
      t: 0,
      x: x0,
      y: 2.15,
      z: z0,
      n: ['Straight ball', 'Fast ball', 'Spin!', 'Yorker!'][kind]
    };
    r.st = 'fly';
    tell(r.b.n);
    sfx.hiss(900, 500, 0, 0.12, 0.3, 2);
  },
  fireDown(r) {
    if ((r.sw > 0 && r.sw < 0.55) || r.done) return;
    r.sw = 0.001;
    sfx.hiss(700, 1500, 0, 0.12, 0.3, 1.5);
    const b = r.b;
    if (r.st != 'fly' || !b || b.hit) return;
    const e = (-0.4 - b.z) / b.vz;
    if (abs(e) > 0.15) {
      if (e > 0) tell('Too early!');
      return;
    }
    const q = inPut(r),
      g = 1 - abs(e) / 0.15,
      a = (-e / 0.15) * 0.95 + q.x * 0.5 + (random() - 0.5) * 0.16,
      up = q.y > 0.3 ? 0.66 : q.y < -0.3 ? 0.06 : 0.14 + random() * 0.22,
      sp = 13.5 + 17.5 * Math.pow(g, 0.75);
    Object.assign(b, { hit: 1, t: 0, bn: 0, vx: sin(a) * cos(up) * sp, vz: -cos(a) * cos(up) * sp, vy: sin(up) * sp, y: max(0.4, b.y) });
    r.st = 'hit';
    r.g3 = g;
    sfx.tone(1500, 700, 0, 0.06, 0.5, 'square');
    sfx.hiss(1800, 600, 0, 0.06, 0.7, 1);
    if (g > 0.8) tell('What a shot!');
    r.F.forEach(f => {
      f.drop = 0;
    });
  },
  end1(r, s, n) {
    r.st = 'after';
    r.tm = 0;
    tell(s);
    r.log.push(n);
    if (n == 'W') {
      r.w++;
      sfx.oops();
    } else {
      r.score += n;
      if (n > 3) {
        cheer(r, n / 4);
        burst(r.b.x, 2, r.b.z, 40, 12, 7);
      } else if (n) sfx.bell();
    }
  },
  step(r, dt) {
    const G = this,
      B = r.bow;
    let b = r.b;
    r.tm += dt;
    r.sw = r.sw > 0 ? r.sw + dt * 2.6 : 0;
    if (r.sw > 1.1) r.sw = 0;
    r.bat.a.sw = r.sw;
    B.a.gait = 0;
    if (r.st == 'wait') {
      r.st3.a.fall = 0;
      B.g.position.set(-0.7, 0, -31);
      r.ball.g.visible = r.spot.g.visible = r.ring3.g.visible = false;
      if (r.tm > 1.2 && !r.done) {
        r.st = 'run';
        r.tm = 0;
      }
    } else if (r.st == 'run') {
      const u = min(1, r.tm / 1.35);
      B.g.position.z = lerp(-31, -19.2, u);
      B.a.gait = 1.4;
      B.a.ph = (B.a.ph || 0) + dt * 14;
      B.a.air = u > 0.86;
      if (u >= 1) {
        G.bowl(r);
        b = r.b;
      }
    }
    if (r.st != 'run') B.a.air = 0;
    if (r.st == 'fly') {
      b.t += dt;
      const u = b.t - b.t1;
      if (u < 0) {
        b.z = b.z0 + b.vz * b.t;
        b.y = 2.15 + b.vy * b.t - 5 * b.t * b.t;
        b.x = lerp(b.x0, b.xb, b.t / b.t1);
      } else {
        if (!b.bang) {
          b.bang = 1;
          puffs.add(b.xb, 0.15, b.zb, 0, 1, 0, 0.3, 0.5, '#e6cf9c');
          sfx.tone(180, 90, 0, 0.06, 0.25);
        }
        b.z = b.zb + b.vz * u;
        b.y = max(0.17, b.vy2 * u - 5 * u * u);
        b.x = b.xb + b.vx2 * u;
      }
      r.spot.g.visible = u < 0;
      r.spot.g.position.set(b.xb, 0.1, b.zb);
      const e = (-0.4 - b.z) / b.vz;
      r.ring3.g.visible = e > -0.1 && e < 0.75;
      r.ring3.g.position.set(b.x, b.y, b.z);
      r.ring3.g.scale.setScalar(0.55 + max(0, e) * 6);
      if (b.z > 1.05 && !b.past) {
        b.past = 1;
        if (abs(b.x) < 0.3 && b.y < 1.05) {
          r.st3.a.fall = 0.01;
          G.end1(r, 'Bowled! Out', 'W');
        }
      }
      if (b.z > 5 && r.st == 'fly') G.end1(r, 'No run', 0);
    }
    if (r.st3.a.fall) r.st3.a.fall = min(1, r.st3.a.fall + dt * 4);
    if (r.st == 'after' && r.log[r.log.length - 1] == 'W' && b && !b.hit) {
      b.z = min(6, b.z + b.vz * 0.5 * dt);
      b.y = max(0.17, b.y - dt * 2);
    }
    if (b && b.hit && (r.st == 'hit' || (r.st == 'after' && !b.held))) {
      b.t += dt;
      b.vy -= 10 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.z += b.vz * dt;
      if (b.y < 0.17) {
        b.y = 0.17;
        if (b.vy < -1.6) {
          const k = 1 - min(0.26, -b.vy * 0.024);
          b.vy *= -0.42;
          b.vx *= k;
          b.vz *= k;
          b.bn++;
        } else {
          b.vy = 0;
          b.bn = b.bn || 1;
          const v = hypot(b.vx, b.vz),
            k = max(0, 1 - (4.6 * dt) / max(v, 0.1));
          b.vx *= k;
          b.vz *= k;
        }
      }
      const tl = b.bn ? 0.6 : (b.vy + sqrt(max(0, b.vy * b.vy + 20 * b.y))) / 10,
        tx = b.x + b.vx * tl,
        tz = b.z + b.vz * tl;
      for (const f of r.F) {
        const d = hypot(tx - f.x, tz - f.z),
          run = d < 30 && r.st == 'hit';
        f.go = run;
        if (run && d > 0.4) {
          const v = min(d / dt, 5.8) * dt;
          f.x += ((tx - f.x) / d) * v;
          f.z += ((tz - f.z) / d) * v;
          f.ry = atan2(tx - f.x, tz - f.z);
        }
        const e = hypot(b.x - f.x, b.z - f.z);
        if (r.st == 'hit' && b.t > 0.25 && !f.drop) {
          if (!b.bn && e < 1.5 && b.y < 2.8) {
            f.drop = 1;
            if (random() < 0.38) {
              b.held = f;
              f.t.a.wave = 1;
              G.end1(r, 'Caught! Out', 'W');
            } else {
              tell('Dropped it!');
              b.vx *= 0.15;
              b.vz *= 0.15;
              b.vy = 1;
              b.bn = 1;
            }
          } else if (b.bn && e < 1.35 && b.y < 1.6) {
            b.held = f;
            const n = clamp(max(floor((b.t - 0.35) / 1.55), hypot(b.x, b.z) > 26 ? 1 : 0), 0, 3);
            G.end1(r, n ? n + (n > 1 ? ' runs' : ' run') : 'No run', n);
          }
        }
      }
      if (r.st == 'hit') {
        if (hypot(b.x, b.z + 10) > G.R) G.end1(r, b.bn ? 'Four runs!' : 'SIX!', b.bn ? 4 : 6);
        else if (b.t > 8) G.end1(r, '3 runs', 3);
      }
    }
    if (b && b.held) {
      b.x = b.held.x;
      b.y = 1.7;
      b.z = b.held.z;
    }
    for (const f of r.F) {
      if (r.st == 'wait') {
        const d = hypot(f.hx - f.x, f.hz - f.z);
        f.t.a.wave = 0;
        f.go = d > 0.3;
        if (f.go) {
          const v = min(d, dt * 14);
          f.x += ((f.hx - f.x) / d) * v;
          f.z += ((f.hz - f.z) / d) * v;
          f.ry = atan2(f.hx - f.x, f.hz - f.z);
        } else f.ry = atan2(-f.x, -f.z);
      }
      if (r.st == 'after') f.go = 0;
      f.t.a.gait = f.go ? 1.3 : 0;
      f.t.a.ph = (f.t.a.ph || 0) + dt * 13;
      f.t.g.position.set(f.x, 0, f.z);
      f.t.g.rotation.y = f.ry == null ? atan2(-f.x, -f.z) : f.ry;
    }
    if (b) {
      r.ball.g.visible = r.st != 'wait';
      r.ball.g.position.set(b.x, b.y, b.z);
      r.ball.g.rotation.x += dt * 12;
      if (r.st != 'fly') r.spot.g.visible = r.ring3.g.visible = false;
    }
    if (r.st == 'after' && r.tm > 1.9 && !r.done) {
      r.nb++;
      r.b = null;
      if (r.nb >= 12 || r.w >= 3) {
        pay(r.score);
        r.p.set(r.ft.x, 1, r.ft.z);
        showResult({
          k: 'cricket',
          n: r.score,
          title: r.score + ' runs!',
          stars: starsFor(r.score, 8, 20, 34),
          lines: [r.log.map(q => (q == 'W' ? 'W' : q)).join('  '), '+' + r.score + ' coins'],
          unit: ' runs'
        });
      } else {
        r.st = 'wait';
        r.tm = 0;
      }
    }
    arena(r, dt);
    const far = b && b.hit && (r.st == 'hit' || r.st == 'after');
    if (far) film(r, dt, b.x * 0.3, 6.5 + min(15, b.y * 0.55) + hypot(b.x, b.z) * 0.1, 10 + b.z * 0.3, b.x, b.y * 0.8 + 0.5, b.z, 4.5, 42);
    else if (vw < vh) film(r, dt, 0.5, 3.5, 9.6, -0.3, 1.3, -10, 6, 38);
    else film(r, dt, 1.2, 3.1, 7.4, 0.1, 1.15, -11, 6, 38);
    sunAt(r.scene, r.ft.x, 0, lerp(r.ft.z, r.fc.z, 0.3), 44);
  },
  hud(r) {
    return { v: r.score, s: 'Ball ' + min(12, r.nb + 1) + ' of 12 · wickets ' + r.w + ' of 3' };
  },
  pose: STILL,
  end: leaveSport
};

/* football: five shots at goal, and five to keep out */
const goalFrame = (k, w = 8.4, h = 3) => {
  for (const s of [-1, 1]) {
    k.cyl(0.12, h, (s * w) / 2, 0, 0, 'white', { n: 10, b: 0.03 });
    k.rod([(s * w) / 2, h, 0], [(s * w) / 2, 0, -2.2], 0.05, 'white', 5);
  }
  k.rod([-w / 2, h, 0], [w / 2, h, 0], 0.12, 'white', 10);
  for (let i = 0; i <= 14; i++) {
    const x = -w / 2 + (i * w) / 14;
    k.rod([x, h, 0], [x, 0, -2.2], 0.018, '#f4f7ff', 3);
  }
  for (let i = 1; i < 7; i++)
    k.rod([-w / 2, h * (1 - i / 7), (-2.2 * i) / 7], [w / 2, h * (1 - i / 7), (-2.2 * i) / 7], 0.018, '#f4f7ff', 3);
};
const footballBall = k => {
  k.ball(0.24, 0, 0, 0, 'white', 18);
  for (const [x, y, z] of [
    [0, 1, 0],
    [0, -1, 0],
    [0.9, 0.45, 0],
    [-0.9, 0.45, 0],
    [0.28, 0.45, 0.85],
    [0.28, 0.45, -0.85],
    [-0.72, -0.45, 0.52],
    [0.72, -0.45, -0.52],
    [-0.28, -0.45, -0.85],
    [0.28, -0.45, 0.85]
  ])
    k.ball(0.085, x * 0.19, y * 0.19, z * 0.19, '#23252f', 7);
};
GAMES.football = {
  n: 'Football',
  room: 1,
  pad: ['Higher', 'Lower', 'Left', 'Right', 0],
  fire: ['boost', 'Shoot'],
  unit: 'goals',
  raw: 1,
  acts: [],
  ACTS: {},
  GZ: -13,
  tip: [
    'Aim with the arrow keys, hold Space for power and let go to shoot. Or click where the ball should go. Then you are the keeper: move your gloves in the way.',
    'Tap the goal where the ball should go. Then you are the keeper: tap or drag your gloves in the way.'
  ],
  start(r) {
    stadium(r, {
      w: 62,
      d: 84,
      L: [
        [0, -30, 0, 58],
        [-36, 0, PI / 2, 60],
        [36, 0, -PI / 2, 60],
        [0, 30, PI, 58]
      ]
    });
    const Z = this.GZ;
    addToy(r, k => {
      const line = (w, d, x, z) => k.box(w, 0.03, d, x, 0.02, z, 'white', 0.005);
      line(50, 0.14, 0, Z);
      line(22, 0.14, 0, Z + 13.5);
      for (const s of [-1, 1]) {
        line(0.14, 13.5, s * 11, Z + 6.75);
        line(0.14, 6, s * 6.4, Z + 3);
        line(0.14, 60, s * 25, Z + 30);
      }
      line(12.8, 0.14, 0, Z + 6);
      k.cyl(0.16, 0.04, 0, 0.02, 0, 'white', { n: 14 });
      k.at(0, 0, Z, () => goalFrame(k));
    });
    r.kp = addToy(r, (k, a) => mate(k, a, 'yellow', { hat: 'none', leg: 'black', skin: SKIN[2] }));
    r.me = addToy(r, (k, a) => mate(k, a, 'red', { hat: 'none', leg: 'white' }));
    r.foe = addToy(r, (k, a) => mate(k, a, 'blue', { hat: 'none', leg: 'navy', skin: SKIN[0] }));
    r.ball = addToy(r, footballBall);
    r.mark = addToy(r, k =>
      k.on('b', () => {
        k.ring(0.42, 0.06, 0, 0, 0, 'yellow', { n: 24, m: 6 });
        k.ball(0.08, 0, 0, 0, 'yellow', 8);
      })
    );
    r.gl = addToy(r, k => {
      for (const s of [-1, 1])
        k.at(s * 0.42, 0, 0, () => {
          k.blob(0.3, 0.36, 0.16, 0, 0, 0, 'orange', { e: 0.8, n: 14, m: 9 });
          for (let i = 0; i < 4; i++) k.blob(0.085, 0.2, 0.1, (i - 1.5) * 0.15, 0.42, 0, 'white', { n: 8, m: 6 });
          k.blob(0.09, 0.18, 0.1, -s * 0.33, 0.1, 0, 'white', { n: 8, m: 6 });
          k.cyl(0.18, 0.24, 0, -0.56, 0, 'red', { n: 10 });
        });
    });
    r.p = new THREE.Vector3(0, 1.5, Z + 3);
    r.us = r.them = r.saves = 0;
    r.rd = 0;
    r.keep = 0;
    r.log = [];
    this.next(r);
  },
  next(r) {
    r.st = 'aim';
    r.tm = 0;
    r.ch = 0;
    r.pw = 0;
    r.b = { x: 0, y: 0.24, z: 0 };
    r.mx = 0;
    r.my = 1.4;
    r.gx = 0;
    r.gy3 = 1.2;
    r.gt = null;
    r.dv = null;
    cut3(r);
    if (r.keep) {
      r.T = max(0.86, 1.35 - r.rd * 0.09);
      const s = random() < 0.5 ? -1 : 1;
      r.tx = s * (1.1 + random() * 2.7);
      r.ty = 0.5 + random() * 1.9;
      tell('You are the keeper!');
      fireLabel(['up', 'Jump']);
    } else {
      tell('Your shot, ' + (r.rd + 1) + ' of 5');
      fireLabel(['boost', 'Shoot']);
    }
  },
  shoot(r, pw) {
    if (r.st != 'aim' || r.keep || r.done) return;
    gauge(null);
    r.st = 'fly';
    r.tm = 0;
    const w = (random() - 0.5) * 0.3 * (1 + pw);
    r.tx = r.mx + w;
    r.ty = max(0.24, r.my + (pw > 0.9 ? (pw - 0.9) * 16 : 0) + (random() - 0.5) * 0.25);
    r.T = lerp(1.2, 0.56, min(1, pw));
    const right = random() < 0.4 + r.rd * 0.05;
    r.dv = right ? { x: clamp(r.tx, -2.55, 2.55), y: clamp(r.ty, 0.3, 1.9) } : { x: (random() - 0.5) * 7, y: random() * 2 };
    r.kick = 1;
    sfx.tone(160, 60, 0, 0.1, 0.7);
    sfx.hiss(500, 200, 0, 0.08, 0.5, 1);
  },
  fireDown(r) {
    if (r.done) return;
    if (r.keep) {
      r.gt = { x: r.gx, y: 2.4 };
      return;
    }
    if (r.st == 'aim') {
      r.ch = 1;
      r.pt = 0;
    }
  },
  fireUp(r) {
    if (r.ch) {
      r.ch = 0;
      this.shoot(r, r.pw);
    }
  },
  tap(r, x, y) {
    if (r.done) return;
    const Z = this.GZ,
      h = hitPlane(x, y, 0, 0, 1, -(r.keep ? Z + 0.4 : Z));
    if (!h) return;
    if (r.keep) {
      r.gt = { x: clamp(h.x, -4, 4), y: clamp(h.y, 0.4, 2.7) };
      return;
    }
    if (r.st != 'aim' || r.tm < 0.3) return;
    r.mx = clamp(h.x, -4.6, 4.6);
    r.my = clamp(h.y, 0.24, 3.4);
    this.shoot(r, 0.72 + random() * 0.14);
  },
  grab(r, x, y) {
    if (!r.keep) return false;
    this.tap(r, x, y);
    return true;
  },
  move(r, x, y) {
    this.tap(r, x, y);
  },
  drop() {},
  done1(r, s, n) {
    r.st = 'after';
    r.tm = 0;
    tell(s);
    r.log.push(n);
    if (r.keep) {
      if (n) r.them++;
      else {
        r.saves++;
        cheer(r);
        burst(0, 2, this.GZ + 3, 24, 8, 6);
      }
      n && sfx.oops();
    } else if (n) {
      r.us++;
      r.score++;
      cheer(r, 1.4);
      burst(0, 3, this.GZ + 2, 50, 12, 7);
    } else sfx.oops();
  },
  step(r, dt) {
    const q = inPut(r),
      Z = this.GZ,
      b = r.b;
    r.tm += dt;
    if (r.keep) {
      // you are the keeper
      if (q.x || q.y) {
        r.gx = clamp(r.gx - q.x * dt * 9.5, -4, 4);
        r.gy3 = clamp(r.gy3 + q.y * dt * 8, 0.4, 2.7);
        r.gt = null;
      } else if (r.gt) {
        const dx = r.gt.x - r.gx,
          dy = r.gt.y - r.gy3,
          d = hypot(dx, dy),
          v = min(d, dt * 15);
        if (d > 0.01) {
          r.gx += (dx / d) * v;
          r.gy3 += (dy / d) * v;
        }
        if (held.fire && !q.x) r.gt = { x: r.gx, y: 2.4 };
      } else r.gy3 = lerp(r.gy3, 1.2, ease(dt, 2));
      r.foe.a.gait = 0;
      if (r.st == 'aim') {
        r.foe.g.position.set(-1.2, 0, 4.6 - max(0, r.tm - 1.1) * 7);
        if (r.tm > 1.1) {
          r.foe.a.gait = 1.3;
          r.foe.a.ph = (r.foe.a.ph || 0) + dt * 14;
        }
        if (r.tm > 1.68) {
          r.st = 'fly';
          r.tm = 0;
          sfx.tone(160, 60, 0, 0.1, 0.7);
          sfx.hiss(500, 200, 0, 0.08, 0.5, 1);
        }
      }
      if (r.st == 'fly') {
        const u = r.tm / r.T;
        b.x = r.tx * u;
        b.z = lerp(0, Z, u);
        b.y = lerp(0.24, r.ty, u) + sin(min(1, u) * PI) * 0.5;
        if (u >= 1)
          this.done1(
            r,
            abs(r.gx - r.tx) < 1.1 && abs(r.gy3 - r.ty) < 1.05 ? 'Saved!' : 'Goal for them',
            abs(r.gx - r.tx) < 1.1 && abs(r.gy3 - r.ty) < 1.05 ? 0 : 1
          );
      }
      if (r.st == 'after') {
        if (r.log[r.log.length - 1]) ((b.z = max(Z - 1.6, b.z - dt * 9)), (b.y = max(0.24, b.y - dt * 3)));
        else {
          b.z = min(2, b.z + dt * 9);
          b.y = max(0.24, b.y - dt * 2);
        }
      }
      r.mark.g.visible = r.st == 'fly' && r.tm > r.T * 0.3;
      r.mark.g.position.set(r.tx, r.ty, Z + 0.1);
      r.gl.g.visible = true;
      r.gl.g.position.set(r.gx, r.gy3, Z + 0.5);
      r.gl.g.rotation.z = r.gx * 0.12;
      r.kp.g.visible = r.me.g.visible = false;
      r.foe.g.visible = true;
    } else {
      if (r.st == 'aim') {
        r.mx = clamp(r.mx + q.x * dt * 4.6, -4.6, 4.6);
        r.my = clamp(r.my + q.y * dt * 3.2, 0.24, 3.4);
        if (r.ch) {
          swell(r, dt, 0.95);
          gauge(r.pw, 0.6, 0.88);
        }
        r.me.g.position.set(-0.9, 0, 2.2 + (r.ch ? 0.4 : 0));
        r.me.g.rotation.y = PI - 0.3;
        r.kp.g.position.set(sin(clock * 1.7) * 0.7, 0, Z + 0.5);
        r.kp.g.rotation.set(0, 0, 0);
      }
      if (r.st == 'fly') {
        const u = r.tm / r.T,
          s = smooth(clamp((r.tm - 0.16) / 0.42, 0, 1));
        b.x = r.tx * u;
        b.z = lerp(0, Z, u);
        b.y = lerp(0.24, r.ty, u) + sin(min(1, u) * PI) * (r.T * 0.7);
        r.me.g.position.z = lerp(2.2, 0.5, min(1, r.tm * 6));
        r.kx = r.dv.x * s;
        r.ky = max(0, r.dv.y - 0.9) * s;
        r.kp.g.position.set(r.kx, r.ky, Z + 0.5);
        r.kp.g.rotation.z = -Math.sign(r.dv.x) * s * min(1.35, abs(r.dv.x) * 0.5);
        if (u >= 1) {
          const post = (abs(abs(r.tx) - 4.2) < 0.16 && r.ty < 3.1) || (abs(r.ty - 3) < 0.13 && abs(r.tx) < 4.3),
            inn = abs(r.tx) < 4.1 && r.ty < 2.9,
            sav = inn && abs(r.tx - r.kx) < 1.05 && abs(r.ty - r.ky - 0.9) < 1.15;
          r.held3 = sav;
          this.done1(
            r,
            sav ? 'The keeper has it!' : post ? 'The post!' : inn ? 'GOAL!' : r.ty >= 2.9 ? 'Over the bar!' : 'Just wide!',
            inn && !sav && !post ? 1 : 0
          );
          r.in3 = inn && !sav && !post;
        }
      }
      if (r.st == 'after') {
        if (r.held3) {
          b.z = min(Z + 2, b.z + dt * 5);
          b.y = max(0.24, b.y - dt * 3);
        } else if (r.in3) {
          b.z = max(Z - 1.7, b.z - dt * 8);
          b.y = max(0.24, b.y - dt * 4);
        } else {
          b.z -= dt * 8;
          b.x += Math.sign(b.x) * dt;
        }
      }
      r.mark.g.visible = r.st == 'aim';
      r.mark.g.position.set(r.mx, r.my, Z + 0.15);
      r.gl.g.visible = r.foe.g.visible = false;
      r.kp.g.visible = r.me.g.visible = true;
      r.me.a.gait = r.kick ? 1 : 0;
      r.me.a.ph = r.kick ? 1.4 : 0;
      r.kick = max(0, (r.kick || 0) - dt * 2);
    }
    r.ball.g.position.set(b.x, b.y, b.z);
    if (r.st == 'fly') r.ball.g.rotation.x -= dt * 14;
    if (r.st == 'after' && r.tm > 1.7 && !r.done) {
      if (r.keep) {
        r.rd++;
        r.keep = 0;
      } else r.keep = 1;
      if (r.rd >= 5) {
        const d = r.us - r.them;
        pay(r.us * 5 + r.saves * 5);
        showResult({
          k: 'football',
          n: r.us + r.saves,
          title:
            d > 0 ? 'You won ' + r.us + ' : ' + r.them + '!' : d ? 'They won ' + r.them + ' : ' + r.us : r.us + ' : ' + r.them + ', a draw',
          stars: d > 2 ? 3 : d > 0 ? 2 : d == 0 ? 1 : 0,
          lines: [r.us + ' goals, ' + r.saves + ' saves', '+' + (r.us * 5 + r.saves * 5) + ' coins'],
          unit: ' goals and saves'
        });
      } else this.next(r);
    }
    arena(r, dt);
    if (r.keep) film(r, dt, r.gx * 0.35, 2.1, Z - 3.6, r.gx * 0.1, 1.35, 2, 6, 50);
    else film(r, dt, r.st == 'aim' ? 0.7 : 0, 2.5, 6.6, r.mx * 0.12, 1.5, Z, 4, 36);
    sunAt(r.scene, 0, 0, Z * 0.5, 26);
  },
  hud(r) {
    return { v: r.us, s: 'They have ' + r.them + ' · ' + (r.keep ? 'you are the keeper' : 'shot ' + min(5, r.rd + 1) + ' of 5') };
  },
  pose: STILL,
  end: leaveSport
};

/* basketball: sixty seconds, hold for power */
GAMES.hoops = {
  n: 'Basketball',
  room: 1,
  pad: null,
  fire: ['up', 'Throw'],
  unit: 'points',
  raw: 1,
  acts: [],
  ACTS: {},
  H: [0, 3.5, -7],
  tip: [
    'Hold Space and let go when the marker is in the green. Three in a row and the ball catches fire.',
    'Hold Throw and let go when the marker is in the green. Three in a row and the ball catches fire.'
  ],
  S: [
    [0, 5.6],
    [-0.45, 6],
    [0.5, 6.2],
    [-0.95, 5.8],
    [0.95, 6],
    [0, 7.8],
    [-0.6, 8.6],
    [0.62, 8.6],
    [0, 9.6]
  ],
  start(r) {
    stadium(r, {
      field: '#5fbb48',
      lawn: 0,
      L: [
        [0, -17, 0, 34],
        [-17, 0, PI / 2, 30],
        [17, 0, -PI / 2, 30]
      ],
      rows: 4
    });
    const [hx, hy, hz] = this.H;
    addToy(r, (k, a) => {
      for (let i = 0; i < 15; i++) k.box(1.98, 0.06, 26, -14 + i * 2, 0, 0, i % 2 ? '#e3ad64' : '#dba257', 0.01);
      k.box(5, 0.02, 7, 0, 0.06, hz + 3, '#d9603a', 0.005);
      for (const s of [-1, 1]) k.box(0.1, 0.03, 7, s * 2.5, 0.07, hz + 3, 'white', 0.005);
      k.box(5, 0.03, 0.1, 0, 0.07, hz + 6.5, 'white', 0.005);
      for (let i = 0; i <= 26; i++) {
        const t = (i / 26) * PI;
        k.at(cos(t) * 7.4, 0.07, hz + sin(t) * 7.4, () => k.box(0.1, 0.03, 0.92, 0, 0, 0, 'white', 0.005), -t);
      }
      k.rod([0, 0, hz - 2.4], [0, 3.8, hz - 2.4], 0.16, 'navy', 10);
      k.rod([0, 3.8, hz - 2.4], [0, 4.1, hz - 0.7], 0.12, 'navy', 8);
      k.box(2.7, 1.8, 0.1, 0, 3.3, hz - 0.64, 'white', 0.04);
      k.box(1, 0.08, 0.04, 0, 4.4, hz - 0.57, 'red', 0.01);
      for (const s of [-1, 1]) k.box(0.08, 0.7, 0.04, s * 0.46, 3.74, hz - 0.57, 'red', 0.01);
      k.box(1, 0.08, 0.04, 0, 3.7, hz - 0.57, 'red', 0.01);
      k.at(0, hy, hz, () => {
        k.at(0, 0, 0, () => k.ring(0.46, 0.045, 0, 0, 0, 'orange', { n: 26, m: 7 }), 0, PI / 2);
        for (let i = 0; i < 12; i++) {
          const t = (i / 12) * 2 * PI,
            u = t + 0.5;
          k.rod([cos(t) * 0.46, 0, sin(t) * 0.46], [cos(u) * 0.27, -0.62, sin(u) * 0.27], 0.013, 'white', 3);
          k.rod([cos(u) * 0.46, 0, sin(u) * 0.46], [cos(t) * 0.27, -0.62, sin(t) * 0.27], 0.013, 'white', 3);
        }
      });
    });
    r.ball = addToy(r, k => {
      k.ball(0.27, 0, 0, 0, '#e8761f', 20);
      for (const t of [0, PI / 2]) k.at(0, 0, 0, () => k.ring(0.272, 0.012, 0, 0, 0, '#23252f', { n: 24, m: 4 }), t);
      k.at(0, 0, 0, () => k.ring(0.272, 0.012, 0, 0, 0, '#23252f', { n: 24, m: 4 }), 0, PI / 2);
    });
    r.me = addToy(r, (k, a) => mate(k, a, 'purple', { hat: 'none', leg: 'white', skin: SKIN[3] }));
    r.time = 60;
    r.i = 0;
    r.run = 0;
    r.nt = 0;
    r.nin = 0;
    r.p = new THREE.Vector3(0, 3, hz);
    this.spot(r);
  },
  spot(r) {
    const [a, d] = this.S[r.nt < 2 ? r.nt : (random() * this.S.length) | 0],
      [hx, hy, hz] = this.H;
    r.d = d;
    r.sx = sin(a) * d;
    r.sz = hz + cos(a) * d;
    r.st = 'aim';
    r.b = null;
    r.pw = 0;
    r.ch = held.fire ? 1 : 0;
    r.pt = 0;
    r.want = clamp(0.28 + d * 0.058, 0.5, 0.86);
    r.tol = d > 7 ? 0.062 : 0.08;
  },
  fireDown(r) {
    if (r.st == 'aim' && !r.done) {
      r.ch = 1;
      r.pt = 0;
    }
  },
  fireUp(r) {
    if (!r.ch || r.st != 'aim' || r.done) return;
    r.ch = 0;
    const [hx, hy, hz] = this.H,
      e = r.pw - r.want,
      ok = abs(e) < r.tol,
      T = 0.95 + r.d * 0.045,
      y0 = 2.35,
      k = ok ? 1 : 1 + clamp(e, -0.5, 0.5) * 0.5;
    r.b = {
      x: r.sx,
      y: y0,
      z: r.sz,
      vx: ((hx - r.sx) / T) * k + (ok ? 0 : (random() - 0.5) * 0.3),
      vz: ((hz - r.sz) / T) * k,
      vy: ((hy - y0 + 5.5 * T * T) / T) * (ok ? 1 : 1 + clamp(e, -0.4, 0.4) * 0.16),
      t: 0
    };
    r.st = 'fly';
    r.nt++;
    sfx.hiss(600, 1100, 0, 0.1, 0.25, 1.5);
  },
  step(r, dt) {
    const [hx, hy, hz] = this.H;
    if (!r.done) r.time -= dt;
    if (r.ch) {
      swell(r, dt, 0.85);
      gauge(r.pw, r.want - r.tol, r.want + r.tol);
    } else if (r.st == 'aim' && !r.done) gauge(0, r.want - r.tol, r.want + r.tol);
    const b = r.b;
    if (b)
      for (let i = 0; i < 4; i++) {
        const h = dt / 4,
          y0 = b.y;
        b.t += h;
        b.vy -= 11 * h;
        b.x += b.vx * h;
        b.y += b.vy * h;
        b.z += b.vz * h;
        if (b.z < hz - 0.3 && b.z > hz - 0.75 && b.vz < 0 && abs(b.x) < 1.4 && b.y > 3.2 && b.y < 5.2) {
          b.vz *= -0.55;
          b.z = hz - 0.29;
          sfx.tone(140, 90, 0, 0.07, 0.4);
        }
        const d = hypot(b.x - hx, b.z - hz),
          u = d - 0.46,
          w = b.y - hy,
          l = hypot(u, w);
        if (l < 0.24 && !b.in && l > 0.001 && d > 0.2) {
          const nx = (((b.x - hx) / d) * u) / l,
            nz = (((b.z - hz) / d) * u) / l,
            ny = w / l,
            v = b.vx * nx + b.vy * ny + b.vz * nz;
          if (v < 0) {
            b.vx -= 1.5 * v * nx;
            b.vy -= 1.5 * v * ny;
            b.vz -= 1.5 * v * nz;
            sfx.tone(500, 420, 0, 0.08, 0.25, 'triangle');
          }
        }
        if (!b.in && y0 > hy && b.y <= hy && d < 0.4) {
          b.in = 1;
          b.vx *= 0.15;
          b.vz *= 0.15;
          b.vy *= 0.5;
          r.run++;
          r.nin++;
          const n = (r.d > 7.3 ? 3 : 2) + (r.run > 2 ? 1 : 0);
          r.score += n;
          tell((r.run > 2 ? 'On fire! ' : '') + '+' + n);
          sfx.hiss(2500, 900, 0, 0.2, 0.4, 1.2);
          cheer(r, 0.7 + r.run * 0.15);
          burst(hx, hy, hz, 16, 5, 3);
        }
        if (b.y < 0.33) {
          b.y = 0.33;
          b.vy *= -0.6;
          if (abs(b.vy) > 1) sfx.tone(120, 70, 0, 0.07, 0.3);
        }
      }
    if (b && (b.t > 2.6 || (b.in && b.y < 1.2) || (b.y < 0.5 && b.t > 1.2)) && !r.done) {
      if (!b.in) {
        r.run = 0;
        tell(r.pw < r.want ? 'Too short' : 'Too far');
      }
      this.spot(r);
    }
    if (r.time <= 0 && !r.done && r.st == 'aim') {
      gauge(null);
      pay(r.score);
      showResult({
        k: 'hoops',
        n: r.score,
        title: r.score + ' points!',
        stars: starsFor(r.score, 6, 16, 28),
        lines: [r.nin + ' of ' + r.nt + ' throws went in', '+' + r.score + ' coins'],
        unit: ' points'
      });
    }
    const A = atan2(hx - r.sx, hz - r.sz),
      sx = sin(A),
      sz = cos(A);
    r.me.g.position.set(r.sx, r.st == 'fly' && b && b.t < 0.3 ? sin((b.t / 0.3) * PI) * 0.4 : 0, r.sz);
    r.me.g.rotation.y = A;
    r.me.a.air = r.st == 'fly' && b && b.t < 0.5;
    r.me.a.hold = r.st == 'aim';
    r.ball.g.position.set(b ? b.x : r.sx + sx * 0.5, b ? b.y : 1.35 + (r.ch ? r.pw * 0.4 : 0), b ? b.z : r.sz + sz * 0.5);
    r.ball.g.rotation.x += dt * (b ? 7 : 0);
    if (r.run > 2 && b) puffs.add(b.x, b.y, b.z, 0, 1, 0, 0.22, 0.5, random() < 0.5 ? 'orange' : 'yellow');
    arena(r, dt);
    film(r, dt, r.sx - sx * 4.2 + sz * 1.7, 3, r.sz - sz * 4.2 - sx * 1.7, hx * 0.7 + r.sx * 0.3, 2.7, hz * 0.72 + r.sz * 0.28, 4, 48);
    sunAt(r.scene, 0, 0, 0, 22);
  },
  hud(r) {
    return { v: r.score, s: max(0, ceil(r.time)) + ' s left' + (r.run > 1 ? ' · ' + r.run + ' in a row' : '') };
  },
  pose: STILL,
  end: leaveSport
};

/* bowling: five frames with real pins */
GAMES.bowl = {
  n: 'Bowling',
  room: 1,
  pad: ['', '', 'Left', 'Right', 0],
  fire: ['boost', 'Roll'],
  unit: 'points',
  raw: 1,
  acts: [],
  ACTS: {},
  W: 1.15,
  PZ: -15.4,
  tip: [
    'Move with left and right, hold Space for power and let go. While the ball rolls, left and right still bend its way a little.',
    'Move with left and right, hold Roll for power and let go. While the ball rolls, left and right still bend its way a little.'
  ],
  start(r) {
    hallRoom(r, 28, 44, '#c98f55', '#3b3f8f');
    const W2 = this.W,
      pin = k => {
        k.lathe(
          [
            [0.12, 0],
            [0.19, 0.3],
            [0.16, 0.58],
            [0.085, 0.82],
            [0.11, 0.98],
            [0, 1.1]
          ],
          'white',
          14,
          1
        );
        k.lathe(
          [
            [0.1, 0.78],
            [0.105, 0.82],
            [0.1, 0.86]
          ],
          'red',
          14
        );
      };
    addToy(r, (k, a) => {
      for (const x0 of [-9, -4.5, 0, 4.5, 9]) {
        for (let i = 0; i < 6; i++)
          k.box(W2 / 3 - 0.01, 0.12, 23, x0 - W2 + W2 / 6 + (i * W2) / 3, 0, -6.5, i % 2 ? '#f0c88e' : '#e8bc7e', 0.01);
        for (const s of [-1, 1]) {
          k.box(0.5, 0.05, 23, x0 + s * (W2 + 0.28), 0, -6.5, '#4a5068', 0.01);
          k.box(0.2, 0.3, 23, x0 + s * (W2 + 0.64), 0, -6.5, x0 ? '#8a5a33' : 'hot', 0.04);
        }
        for (let i = -2; i < 3; i++)
          k.ext(
            [
              [-0.07, 0],
              [0.07, 0],
              [0, 0.3]
            ],
            0.02,
            x0 + i * 0.38,
            0.13,
            -3.6 + abs(i) * 0.5,
            '#a9743f',
            1
          );
        if (x0)
          for (let i = 0; i < 10; i++) {
            const u = i < 1 ? 0 : i < 3 ? 1 : i < 6 ? 2 : 3,
              n = i - [0, 1, 3, 6][u];
            k.at(x0 + (n - u / 2) * 0.62, 0.12, this.PZ - u * 0.54, () => pin(k));
          }
      }
      for (let i = 0; i < 9; i++)
        k.box(2.9, 2.2, 0.4, -11.6 + i * 2.9, 2.6, -18.2, ['#e5322d', '#ffb000', '#2ea043', '#1f6fe5', '#8b4fd8'][i % 5], 0.1);
      k.box(27, 0.3, 3.4, 0, 2.4, -17, '#2b2f55', 0.05);
      k.at(0, 4.2, -17.8, () => plateOn(k, 'STRIKE'), 0, 0, 0, 4);
      k.on('b', () => {
        for (let i = 0; i < 24; i++) k.ball(0.13, -11.5 + i, 5, -17.85, ['yellow', 'hot', 'sky'][i % 3], 8);
      });
      k.box(3.2, 0.5, 1.1, 3.4, 0, 3.4, '#4a5068', 0.1);
      for (let i = 0; i < 4; i++) k.ball(0.32, 2.4 + i * 0.7, 0.8, 3.4, ['red', 'blue', 'green', 'orange'][i], 14);
    });
    r.pins = Array.from({ length: 10 }, () => addToy(r, pin));
    r.ball = addToy(r, k => {
      k.ball(0.32, 0, 0, 0, 'purple', 20);
      for (const [x, y] of [
        [-0.06, 0.28],
        [0.06, 0.28],
        [0, 0.2]
      ])
        k.ball(0.035, x, y, 0.15 + (y < 0.25 ? 0.1 : 0), '#23252f', 6);
    });
    r.arrow3 = addToy(r, k =>
      k.on('b', () => {
        k.ext(
          [
            [-0.08, 0],
            [0.08, 0],
            [0.08, 1.2],
            [0.24, 1.2],
            [0, 1.7],
            [-0.24, 1.2],
            [-0.08, 1.2]
          ],
          0.03,
          0,
          0,
          0,
          'yellow'
        );
      })
    );
    r.rolls = [];
    r.fr = 0;
    r.p = new THREE.Vector3(0, 1, this.PZ);
    this.rack(r);
    this.ready(r);
  },
  rack(r) {
    r.P = r.pins.map((t, i) => {
      const u = i < 1 ? 0 : i < 3 ? 1 : i < 6 ? 2 : 3,
        n = i - [0, 1, 3, 6][u];
      return { x: (n - u / 2) * 0.62, z: this.PZ - u * 0.54, vx: 0, vz: 0, y: 0, f: 0, t, on: 1 };
    });
    r.first = 1;
  },
  ready(r) {
    r.st = 'aim';
    r.bx = clamp(r.bx || 0, -0.8, 0.8);
    r.aa = 0;
    r.tm = 0;
    r.ch = 0;
    r.pw = 0;
    r.b = null;
    tell('Frame ' + (r.fr + 1) + ' of 5');
  },
  fireDown(r) {
    if (r.st == 'aim' && r.tm > 0.3 && !r.done) {
      r.ch = 1;
      r.pt = 0;
    }
  },
  fireUp(r) {
    if (!r.ch) return;
    r.ch = 0;
    gauge(null);
    const v = 8 + 9 * r.pw;
    r.b = { x: r.bx, z: 2.4, vx: sin(r.aa) * v, vz: -cos(r.aa) * v, y: 0.44 };
    r.st = 'roll';
    r.tm = 0;
    r.hit = 0;
    sfx.tone(80, 60, 0, 0.3, 0.4);
  },
  // the usual count, with bonus balls for a strike or a spare
  total(R1) {
    let s = 0,
      i = 0;
    for (let f = 0; f < 5 && i < R1.length; f++) {
      if (R1[i] == 10) {
        s += 10 + (R1[i + 1] || 0) + (R1[i + 2] || 0);
        i++;
      } else {
        const t = R1[i] + (R1[i + 1] || 0);
        s += t == 10 ? 10 + (R1[i + 2] || 0) : t;
        i += 2;
      }
    }
    return s;
  },
  step(r, dt) {
    const W2 = this.W,
      q = inPut(r);
    r.tm += dt;
    if (r.st == 'aim') {
      if (r.ch) {
        r.aa = clamp(r.aa + q.x * dt * 0.16, -0.12, 0.12);
        swell(r, dt, 0.9);
        gauge(r.pw, 0.55, 0.9);
      } else r.bx = clamp(r.bx + q.x * dt * 1.3, -0.84, 0.84);
    }
    const b = r.b;
    if (b && r.st == 'roll')
      for (let i = 0; i < 4; i++) {
        const h = dt / 4;
        if (b.gut) {
          b.x = b.gut * (W2 + 0.28);
          b.y = lerp(b.y, 0.3, 0.1);
          b.vx = 0;
        } else {
          if (b.z > this.PZ + 1) b.vx += q.x * h * 2.3;
          if (abs(b.x) > W2 + 0.06) {
            b.gut = Math.sign(b.x);
            tell('In the gutter');
            sfx.oops();
          }
        }
        b.x += b.vx * h;
        b.z += b.vz * h;
        if (!b.gut)
          for (const p of r.P)
            if (p.on) {
              const dx = p.x - b.x,
                dz = p.z - b.z,
                d = hypot(dx, dz);
              if (d < 0.47 && d > 0.01) {
                const nx = dx / d,
                  nz = dz / d,
                  v = (b.vx - p.vx) * nx + (b.vz - p.vz) * nz;
                if (v > 0) {
                  p.vx += nx * v * 0.9;
                  p.vz += nz * v * 0.9;
                  b.vx -= nx * v * 0.3;
                  b.vz -= nz * v * 0.22;
                  if (!p.f) p.f = 0.01;
                  if (!r.hit) r.hit = r.tm;
                  sfx.hiss(1800, 700, 0, 0.05, 0.6, 1.5);
                  sfx.tone(700 + random() * 500, 500, 0, 0.05, 0.25, 'triangle');
                }
              }
            }
        for (const p of r.P)
          if (p.on && p.f) {
            p.x += p.vx * h;
            p.z += p.vz * h;
            const v = hypot(p.vx, p.vz),
              k = max(0, 1 - (7 * h) / max(v, 0.1));
            p.vx *= k;
            p.vz *= k;
            if (v > 0.5)
              for (const o of r.P)
                if (o != p && o.on && !o.f) {
                  const dx = o.x - p.x,
                    dz = o.z - p.z,
                    d = hypot(dx, dz);
                  if (d < 0.35 + min(0.2, p.f * 0.3) && d > 0.01) {
                    const u = (p.vx * dx + p.vz * dz) / d;
                    if (u > 0.9) {
                      o.vx += (dx / d) * u * 0.8 + (random() - 0.5) * 1.2;
                      o.vz += (dz / d) * u * 0.8 + (random() - 0.5) * 0.6;
                      p.vx *= 0.5;
                      p.vz *= 0.5;
                      o.f = 0.01;
                      sfx.tone(800 + random() * 600, 500, 0, 0.05, 0.2, 'triangle');
                    }
                  }
                }
          }
      }
    for (const p of r.P) {
      if (p.f) p.f = min(1, p.f + dt * 2.6);
      const g = p.t.g;
      g.visible = p.on;
      g.position.set(p.x, 0.12 + (p.f ? sin(min(1, p.f) * PI) * 0.16 + p.f * 0.12 : 0), p.z);
      const a = p.f ? atan2(p.vx || p.lx || 0.1, p.vz || p.lz || -1) : 0;
      if (p.f && (p.vx || p.vz)) {
        p.lx = p.vx;
        p.lz = p.vz;
      }
      g.rotation.y = a;
      g.rotation.x = (smooth(p.f || 0) * PI) / 2;
    }
    if (r.st == 'roll' && (b.z < this.PZ - 4 || (r.hit && r.tm > r.hit + 2.2) || r.tm > 7)) {
      const n = r.P.filter(p => p.on && p.f).length;
      for (const p of r.P) if (p.f) p.on = 0;
      r.rolls.push(n);
      const left = r.P.filter(p => p.on).length,
        tot = this.total(r.rolls);
      r.st = 'after';
      r.tm = 0;
      r.score = tot;
      if (!left) {
        tell(r.first ? 'STRIKE!' : 'Spare!');
        cheer(r);
        burst(0, 2, this.PZ + 1, 60, 9, 8);
      } else {
        tell(n ? n + (n > 1 ? ' pins' : ' pin') : 'Nothing');
        if (n) sfx.bell();
      }
      if (r.fr == 4) {
        const L5 = (r.l5 = r.l5 || []);
        L5.push(n);
        r.go = L5.length < 2 || (L5.length == 2 && L5[0] + L5[1] >= 10);
        r.re = !left;
      } else {
        r.go = r.first && left;
        r.re = 0;
        r.nextF = !r.go;
      }
    }
    if (r.st == 'after' && r.tm > 1.6 && !r.done) {
      if (r.fr == 4 && !r.go) {
        pay(r.score >> 1);
        showResult({
          k: 'bowl',
          n: r.score,
          title: r.score + ' points!',
          stars: starsFor(r.score, 25, 50, 85),
          lines: ['Pins: ' + r.rolls.join('  '), '+' + (r.score >> 1) + ' coins'],
          unit: ' points'
        });
      } else {
        if (r.nextF) {
          r.fr++;
          r.nextF = 0;
          this.rack(r);
        } else if (r.re) this.rack(r);
        else r.first = 0;
        this.ready(r);
      }
    }
    r.ball.g.position.set(b ? b.x : r.bx, b ? max(0.44, b.y) : 0.44, b ? max(b.z, this.PZ - 4) : 2.4);
    if (b) {
      if (b.gut) r.ball.g.position.y = 0.36;
      r.ball.g.rotation.x -= dt * 14;
    }
    r.arrow3.g.visible = r.st == 'aim';
    r.arrow3.g.position.set(r.bx + sin(r.aa) * 0.5, 0.16, 1.9);
    r.arrow3.g.rotation.set(-PI / 2, 0, 0);
    r.arrow3.g.rotation.order = 'YXZ';
    r.arrow3.g.rotation.y = -r.aa;
    arena(r, dt);
    const z = b ? max(b.z, -9.5) : 2.4;
    film(r, dt, r.bx * 0.5, 2.1, z + 4.4, r.bx * 0.3, 0.75, z - 9, 5, 44);
    sunAt(r.scene, 0, 0, -7, 18);
  },
  hud(r) {
    const R1 = r.rolls;
    return { v: r.score, s: 'Frame ' + (r.fr + 1) + ' of 5' + (R1.length ? ' · ' + R1.slice(-6).join(' ') : '') };
  },
  pose: STILL,
  end: leaveSport
};
