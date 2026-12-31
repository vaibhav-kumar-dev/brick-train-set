/* ===== The board: what stands on every square ===== */
const newCell = () => ({
  t: 0,
  g: 0,
  o: '',
  l: '',
  a: '',
  r: 0,
  v: 0,
  tc: '',
  oc: '',
  gc: '',
  h: 0,
  k: 0,
  kh: 0,
  ks: 0,
  kc: '',
  f: null,
  wt: 0,
  b: null
});
// t track sides, g ground (0 land, 1 river, 2 hill, 3 mountain, 4 deep sea), o thing, l light, a add-on, r turn, v variant, tc/oc/gc paint, h height of the track
// f the heights of the 16 columns of land shaped by hand (g is 5), wt 1 when its holes are full of water, b the loose bricks on the square
// k sides of the roller coaster, kh its height, ks its special piece (see KBITS), kc its paint
let cells = [],
  base = 'summer',
  sign = 'ALL ABOARD',
  built = [],
  stops = new Set();
const points = {}; // which way the next train goes at a fork
const board = new THREE.Group();

// Which side does the thing on square i look at? Stations look at the nearest straight track.
function faces(i) {
  const c = cells[i];
  if (c.o == 'station') {
    const f = [2, 1, 3, 0].filter(d => {
      const j = nb(i, d);
      return j >= 0 && cells[j].t == (d % 2 ? 5 : 10);
    });
    if (f.length) return f[c.r % f.length];
  }
  return [2, 1, 0, 3][c.r % 4];
}
const flatAt = i => (cells[i].h || hilly[i] ? sides(cells[i].t).every(d => abs(edges[i * 4 + d] - cells[i].h * LV) < 0.01) : true),
  servedBy = i =>
    !flatAt(i)
      ? undefined
      : [0, 1, 2, 3].find(d => {
          const j = nb(i, d);
          return (
            j >= 0 && cells[j].o == 'station' && nb(j, faces(j)) == i && isStraight(cells[i].t) && abs(baseY(j) - cells[i].h * LV) < 0.01
          );
        });

/* Track heights: a train climbs one step per square, in the sea two. Forks, stations, gates and ramps stay level. */
const HIGH = 20,
  grounded = a => !!ADDONS[a].land || a == 'jump' || a == 'wash' || a == 'gatehouse',
  level0 = i => {
    const c = cells[i];
    return (
      (!!c.a && grounded(c.a)) ||
      (isStraight(c.t) &&
        [0, 1, 2, 3].some(d => {
          const j = nb(i, d);
          return j >= 0 && cells[j].o == 'station' && nb(j, faces(j)) == i && abs(baseY(j) - c.h * LV) < 0.01;
        }))
    );
  };
const stepOf = (i, j) => (fork(i) || fork(j) || level0(i) || level0(j) ? 0 : cells[i].g == 4 && cells[j].g == 4 ? 2 : 1);
const lowest = i =>
  level0(i)
    ? cells[i].h
    : shaped(cells[i])
      ? -8
      : cells[i].g == 4 &&
          !level0(i) &&
          ![0, 1, 2, 3].some(d => {
            const j = joined(i, d);
            return j >= 0 && cells[j].g != 4 && !shaped(cells[j]);
          })
        ? -4
        : 0;
// bring all heights back to something a train can climb
function settle() {
  if (!cells.some(c => c.h)) return;
  cells.forEach((c, i) => (c.h = c.t ? clamp(c.h, lowest(i), HIGH) : 0));
  for (let n = 0, more = true; more && n < 60; n++) {
    more = false;
    cells.forEach((c, i) => {
      if (!c.h) return;
      if (cells[i].a && level0(i)) {
        c.h = 0;
        more = true;
        return;
      }
      for (const d of sides(c.t)) {
        const j = joined(i, d);
        if (j < 0) continue;
        const w = stepOf(i, j),
          o = cells[j].h;
        if (c.h > 0 && c.h > max(o, 0) + w) {
          c.h = max(o, 0) + w;
          more = true;
        } else if (c.h < 0 && c.h < min(o, 0) - w) {
          c.h = min(o, 0) - w;
          more = true;
        }
      }
    });
  }
}
// steps between square i and every square it is joined to
function reach(i, w0 = stepOf) {
  const D = new Map([[i, 0]]),
    Q = [i];
  while (Q.length) {
    const a = Q.shift();
    for (const d of sides(cells[a].t)) {
      const b = joined(a, d);
      if (b < 0) continue;
      const w = D.get(a) + w0(a, b);
      if (!D.has(b) || w < D.get(b)) {
        D.set(b, w);
        Q.push(b);
      }
    }
  }
  return D;
}
// lift or lower the track on square i; its neighbours follow. Says how far it really went.
function lift(i, to) {
  const D = reach(i),
    was = cells[i].h;
  let lo = -30,
    hi = 40;
  for (const [j, d] of D) {
    lo = max(lo, lowest(j) - d);
    hi = min(hi, (level0(j) ? cells[j].h : HIGH) + d);
  }
  if (level0(i)) lo = hi = cells[i].h;
  to = clamp(to, lo, max(lo, hi));
  if (to == was) return 0;
  const done = [];
  for (const [j, d] of D) {
    const c = cells[j],
      n = clamp(c.h, to - d, to + d);
    if (n != c.h) {
      c.h = n;
      done.push(j);
    }
  }
  lift.done = done;
  return to - was;
}
// one tap: take the track over the mountain, or down to the bottom of the sea; another tap puts it back
function overUnder(i) {
  const g = cells[i].g == 4 ? 4 : 3,
    same = j => (g == 4 ? cells[j].g == 4 : isHill(cells[j])),
    run = [i],
    seen = new Set(run);
  while (run.length) {
    const a = run.pop();
    for (const d of sides(cells[a].t)) {
      const b = joined(a, d);
      if (b >= 0 && same(b) && !seen.has(b)) {
        seen.add(b);
        run.push(b);
      }
    }
  }
  const R1 = [...seen],
    up = R1.some(j => cells[j].h);
  if (up) {
    R1.forEach(j => (cells[j].h = 0));
    lift.done = R1;
    return true;
  }
  // steps to the nearest shore or foot of the mountain
  const D = new Map(),
    Q = [];
  for (const j of R1)
    if (
      fork(j) ||
      level0(j) ||
      sides(cells[j].t).some(d => {
        const b = joined(j, d);
        return b >= 0 && !same(b);
      })
    ) {
      D.set(j, 0);
      Q.push(j);
    }
  while (Q.length) {
    const a = Q.shift();
    for (const d of sides(cells[a].t)) {
      const b = joined(a, d);
      if (b >= 0 && seen.has(b) && !D.has(b)) {
        D.set(b, D.get(a) + 1);
        Q.push(b);
      }
    }
  }
  const far = max(...R1.map(j => (D.has(j) ? D.get(j) : 4))),
    w = g == 4 && far < 3 ? 2 : 1;
  R1.forEach(j => {
    const d = (D.has(j) ? D.get(j) : 4) * w,
      f = shaped(cells[j]) ? Math.ceil(max(...cells[j].f) / 2) : 6;
    cells[j].h = g == 4 ? -min(3, d) : clamp(f, 0, max(1, d));
  });
  lift.done = R1;
  settle();
  return far > 0;
}

// Everything a model may ask for while it is being built
function ctx(k, group, o) {
  const a = {
    group,
    n: 0,
    anim: [],
    glows: [],
    emit: [],
    base,
    th: BASES[base],
    c: newCell(),
    r: rng(o.seed || 1),
    ...o,
    pick: v => v[(a.r() * v.length) | 0],
    main: d => (a.c.oc == 'rainbow' ? RAINBOW[a.n++ % 6] : a.c.oc || d),
    wall: d => (a.c.oc == 'rainbow' ? j => RAINBOW[j % 6] : () => a.c.oc || d),
    move(x, y, z, f, tick, s = 1, ry = 0) {
      const g = new THREE.Group(),
        h = new THREE.Group(),
        q = new Kit();
      f(q);
      h.applyMatrix4(k.M);
      h.add(g);
      const m = q.mesh();
      while (m.children.length) g.add(m.children[0]);
      g.position.set(x, y, z);
      g.scale.setScalar(s);
      g.rotation.y = ry;
      group.add(h);
      a.anim.push({ g, tick, s: {} });
      return g;
    },
    eye: (x, y, z, r) =>
      a.move(
        x,
        y,
        z,
        q => {
          q.ball(r, 0, 0, 0, 'white', 16);
          q.ball(r * 0.58, 0, r * 0.03, r * 0.56, '#20222c', 14);
          q.ball(r * 0.22, r * 0.2, r * 0.3, r * 0.95, 'white', 8);
        },
        (g, t) => {
          const b = (t * 0.8 + a.seed * 0.37) % 3.1;
          g.scale.y = b < 0.11 ? 0.1 : 1;
          g.rotation.y = clamp(a.tr.turn, -0.55, 0.55);
          g.rotation.x = -a.tr.joy * 0.3;
        }
      ),
    beam(x, y, z, len, r0, r1, c, tick, n = 1) {
      const g = new THREE.Group(),
        h = new THREE.Group();
      h.applyMatrix4(k.M);
      h.add(g);
      for (let i = 0; i < n; i++) {
        const b = beam(len, r0, r1, c);
        b.rotation.y = i * PI;
        g.add(b);
      }
      g.position.set(x, y, z);
      group.add(h);
      a.anim.push({ g, tick, s: {} });
    },
    flag: (x, y, z, c) =>
      a.move(
        x,
        y,
        z,
        q => {
          for (let i = 0; i < 4; i++) q.box(0.4, 0.95 - i * 0.16, 0.07, 0.22 + i * 0.38, -0.45 + i * 0.08, 0, c, 0.02, 1);
        },
        (g, t) => {
          g.rotation.y = -0.5 + sin(t * 3) * 0.3;
        }
      ),
    glow(x, y, z, c, r, p = 1) {
      const v = new THREE.Vector3(x, y, z).applyMatrix4(k.M);
      a.glows.push({ x: v.x, y: v.y, z: v.z, c, r, p });
    },
    smoke(x, y, z) {
      const v = new THREE.Vector3(x, y, z).applyMatrix4(k.M);
      a.emit.push(v);
    },
    fire(g, n) {
      g.getWorldPosition(_v);
      for (let i = 0; i < n; i++)
        puffs.add(
          _v.x + (random() - 0.5) * 0.6,
          _v.y - 0.2,
          _v.z + (random() - 0.5) * 0.6,
          (random() - 0.5) * 3,
          -4 - random() * 4,
          (random() - 0.5) * 3,
          0.5 + random() * 0.5,
          0.7 + random() * 0.5,
          random() < 0.5 ? 'orange' : random() < 0.5 ? 'yellow' : 'white'
        );
    },
    // run f on the track, t of the way through the square
    rail(t, f) {
      const [p, q] = routes(a.c.t)[0],
        L = segLen(p, q),
        o = spot(p, q, t * L),
        y = u => (a.y ? a.y(p, q, clamp(u, 0, L)) : 0);
      k.at(o.x, y(t * L), o.z, f, atan2(o.dx, o.dz), a.y ? -atan2(y(t * L + 0.5) - y(t * L - 0.5), 1) : 0);
    },
    // water: one brick or stud that is drawn as a copy (kind as in SHAPE)
    copy(kind, x, y, z, c, w = 1, h = 1) {
      if (a.C) {
        const q = col(c);
        a.C[kind].push(w, 0, 0, 0, h, 0, 0, 0, w, x, y, z, q[0], q[1], q[2]);
      } else k.on('q', () => (kind == 'qb' ? k.box(0.95, 0.8, 0.95, x, y, z, c, 0.08) : k.stud(x, y, z, c, 0.3 * w, 0.2 * h)));
    }
  };
  return a;
}

function makeCell(i) {
  const c = cells[i],
    k = new Kit(),
    group = new THREE.Group(),
    a = ctx(k, group, { i, c, seed: i * 977 + 13 + c.v * 31, C: { qb: [], qs: [], sb: [], ss: [] } });
  k.I = [];
  const st = c.t ? servedBy(i) : undefined;
  a.stop = st !== undefined;
  a.clear = p => !a.stop || p[0] * DX[st] + p[1] * DZ[st] < 0;
  if (c.t) {
    const [p, q] = routes(c.t)[0];
    a.len = segLen(p, q);
    if (hilly[i] || shaped(c)) {
      a.y = (p, q, u) => railY(i, p, q, u);
      a.low = min(c.h * LV, ...sides(c.t).map(d => edges[i * 4 + d]));
    }
  }
  if (c.o && THINGS[c.o].hide) {
    const f = faces(i),
      h = THINGS[c.o].hide;
    a.cover = (x, z) => (f == 2 ? h(x, z) : f == 0 ? h(-x, -z) : f == 1 ? h(-z, x) : h(z, -x));
  }
  if (isHill(c)) mountain(k, c, a);
  else if (c.g == 1) water(k, c, a);
  else if (c.g == 4) sea(k, c, a);
  else plate(k, c, a);
  if (c.t) {
    track(k, c, a);
    if (tubeAt(i)) tube(k, c, a);
    else if (a.y) stand(k, c, a);
    else if (c.g) if (!isHill(c)) bridge(k, c, a);
  }
  if (c.t && c.a) ADDONS[c.a].make(k, a);
  if (c.o) k.at(0, THINGS[c.o].deep ? SEA : baseY(i), 0, () => THINGS[c.o].make(k, a), atan2(DX[faces(i)], DZ[faces(i)]));
  if (c.l && (!isHill(c) || (shaped(c) && !hill.tun[i]))) k.at(0, shaped(c) ? bedAt(i, -3, -3) : 0, 0, () => LIGHTS[c.l].make(k, a));
  if (c.b) bricks(k, c, a);
  if (c.g == 4) {
    if (!c.o || !THINGS[c.o].deep) reef(k, c, a);
  } else if (!c.o && !c.g && !(c.gc == 'white' || c.gc == 'black')) deco(k, c, a);
  const parts = k.pack(cx(i), cz(i), i % W, floor(i / W));
  group.position.set(cx(i), 0, cz(i));
  return { group, a, anim: a.anim, glows: a.glows, emit: a.emit, w: 0, pop: 0, y: 1, parts, studs: k.I, C: a.C };
}
// A square is only rebuilt when something that changes its look has changed.
function look(i) {
  const c = cells[i];
  let s =
    (raw == i ? 'r' : '') +
    base +
    W +
    JSON.stringify([c.t, c.g, c.o, c.l, c.a, c.r, c.v, c.tc, c.oc, c.gc, c.h, c.wt]) +
    (c.b ? packB(c.b) + (c.t ? hilly[i] : '') : '') +
    (carveAt.get(i) || '');
  for (let d = 0; d < 4; d++) {
    const j = nb(i, d);
    s +=
      j < 0
        ? 'x'
        : '|' +
          (c.g == 1
            ? (cells[j].g == 1) + (shaped(cells[j]) && cells[j].wt)
            : c.g == 4
              ? (cells[j].g == 4 ? 4 : cells[j].g == 1) + (shaped(cells[j]) && cells[j].wt)
              : shaped(c)
                ? cells[j].g
                : isHill(cells[j]));
    if (c.t && hilly[i]) s += edges[i * 4 + d].toFixed(2);
    if (c.g == 4 && c.t && j >= 0) s += tubeAt(j);
  }
  if (c.o == 'station') s += faces(i);
  if (c.o == 'road') s += 'r' + roadSides(i);
  if (c.t) s += servedBy(i);
  if (isHill(c)) {
    const X = (i % W) * 4,
      Z = floor(i / W) * 4;
    for (let z = Z - 1; z < Z + 5; z++)
      for (let x = X - 1; x < X + 5; x++) s += x < 0 || z < 0 || x >= W * 4 || z >= H * 4 ? 0 : hill.h[z * hill.n + x] + ',';
    s += shaped(c) ? hill.snow : hill.flag;
    if (c.t)
      for (const d of [-1, 0, 1, 2, 3]) {
        const j = d < 0 ? i : nb(i, d);
        s += j >= 0 && hill.tun[j] ? 't' : 'o';
      }
  }
  return s;
}

/* Drawing a big board fast: the bricks of 4 x 4 squares are merged into a few meshes, and studs and water bricks are
   copies of one shape, simpler when they are far away. */
const CH = 4,
  SHAPE = {},
  KIND = { i: ['stud', 'i'], qb: ['wave', 'q'], qs: ['stud', 'q'], sb: ['plate', 's'], ss: ['stud', 's'] };
let chunks = [];
const fresh = {},
  dirty = new Set();
{
  const geo = f => {
      const k = new Kit();
      f(k);
      const g = k.mesh().children[0].geometry;
      g.keep = 1;
      return g;
    },
    slab = (k, w, h, d, u) => {
      const c = col('#ffffff'),
        X = w / 2,
        Z = d / 2,
        q = [0.84, 0.84, 1, 1];
      k.poly(
        [
          [-X, h, -Z],
          [X, h, -Z],
          [X, h, Z],
          [-X, h, Z]
        ],
        [0, 1, 0],
        c
      );
      if (u)
        k.poly(
          [
            [-X, 0, -Z],
            [X, 0, -Z],
            [X, 0, Z],
            [-X, 0, Z]
          ],
          [0, -1, 0],
          c
        );
      for (const s of [-1, 1]) {
        k.poly(
          [
            [s * X, 0, -Z],
            [s * X, 0, Z],
            [s * X, h, Z],
            [s * X, h, -Z]
          ],
          [s, 0, 0],
          c,
          q
        );
        k.poly(
          [
            [-X, 0, s * Z],
            [X, 0, s * Z],
            [X, h, s * Z],
            [-X, h, s * Z]
          ],
          [0, 0, s],
          c,
          q
        );
      }
    };
  SHAPE.stud = [
    geo(k =>
      k.lathe(
        [
          [0.3, 0],
          [0.3, 0.2],
          [0, 0.2]
        ],
        '#ffffff',
        RND
      )
    ),
    geo(k =>
      k.lathe(
        [
          [0.3, 0.2],
          [0, 0.2]
        ],
        '#ffffff',
        6
      )
    )
  ];
  SHAPE.wave = [geo(k => k.box(0.95, 0.8, 0.95, 0, 0, 0, '#ffffff', 0.08)), geo(k => slab(k, 0.97, 0.8, 0.97))];
  SHAPE.plate = [geo(k => k.box(1.96, 0.34, 1.96, 0, 0, 0, '#ffffff', 0.06, 1)), geo(k => slab(k, 1.97, 0.34, 1.97, 1))];
}
const chunkOf = i => ((i % W) >> 2) + (floor(i / W) >> 2) * ((W + 3) >> 2);
function merge(P) {
  let n = 0,
    m = 0,
    lo = 1e9,
    hi = -1e9;
  for (const p of P) {
    n += p.n;
    m += p.x.length;
  }
  const pos = new Float32Array(n * 3),
    N = new Int8Array(n * 4),
    c = new Uint16Array(n * 4),
    q = new Uint8Array(n * 4),
    f = P[0].f ? new Float32Array(n) : null,
    x = n > 65535 ? new Uint32Array(m) : new Uint16Array(m);
  let o = 0,
    j = 0;
  for (const p of P) {
    pos.set(p.p, o * 3);
    N.set(p.N, o * 4);
    c.set(p.c, o * 4);
    q.set(p.q, o * 4);
    if (f) f.set(p.f, o);
    for (let i = 0; i < p.x.length; i++) x[j++] = p.x[i] + o;
    o += p.n;
  }
  let x0 = 1e9,
    x1 = -1e9,
    z0 = 1e9,
    z1 = -1e9;
  for (let i = 0; i < pos.length; i += 3) {
    const a = pos[i],
      b = pos[i + 1],
      e = pos[i + 2];
    if (a < x0) x0 = a;
    if (a > x1) x1 = a;
    if (b < lo) lo = b;
    if (b > hi) hi = b;
    if (e < z0) z0 = e;
    if (e > z1) z1 = e;
  }
  const g = new THREE.BufferGeometry(),
    A = (n, d, s, k) => g.setAttribute(n, new THREE.BufferAttribute(d, s, k));
  A('position', pos, 3);
  A('normal', N, 4, true);
  g.setAttribute('color', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(c, 4), 3, 0, true));
  A('cel', q, 4);
  if (f) A('ph', f, 1);
  g.setIndex(new THREE.BufferAttribute(x, 1));
  if (!window.keepArrays)
    for (const q of [...Object.values(g.attributes).map(a => a.data || a), g.index])
      q.onUpload(function () {
        this.array = null;
      }); // the graphics card has its own copy now
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3((x0 + x1) / 2, (lo + hi) / 2, (z0 + z1) / 2), hypot(x1 - x0, hi - lo, z1 - z0) / 2);
  return g;
}
// copies of one shape: L is a list of [numbers, x, z], 15 numbers for each copy
function copies(L, shape, mat) {
  let n = 0;
  for (const [a] of L) n += a.length / 15;
  if (!n) return null;
  const m = new THREE.InstancedMesh(shape, mat, n),
    M = m.instanceMatrix.array,
    K = new Float32Array(n * 3);
  let j = 0;
  for (const [a, x, z] of L)
    for (let i = 0; i < a.length; i += 15, j++) {
      const o = j * 16;
      M[o] = a[i];
      M[o + 1] = a[i + 1];
      M[o + 2] = a[i + 2];
      M[o + 4] = a[i + 3];
      M[o + 5] = a[i + 4];
      M[o + 6] = a[i + 5];
      M[o + 8] = a[i + 6];
      M[o + 9] = a[i + 7];
      M[o + 10] = a[i + 8];
      M[o + 12] = a[i + 9] + x;
      M[o + 13] = a[i + 10];
      M[o + 14] = a[i + 11] + z;
      M[o + 15] = 1;
      K[j * 3] = a[i + 12];
      K[j * 3 + 1] = a[i + 13];
      K[j * 3 + 2] = a[i + 14];
    }
  m.instanceColor = new THREE.InstancedBufferAttribute(K, 3);
  m.frustumCulled = false;
  return m;
}
const remove = b => {
  board.remove(b.group);
  trash(b.group);
};
function build(i, pop) {
  const b = (fresh[i] = makeCell(i));
  b.look = look(i);
  b.pop = pop;
  dirty.add(chunkOf(i));
}
function bake(n) {
  const cw = (W + 3) >> 2,
    X = (n % cw) * CH,
    Z = floor(n / cw) * CH,
    L = {},
    C = { i: [], qb: [], qs: [], sb: [], ss: [] },
    g = new THREE.Group(),
    was = chunks[n];
  dirty.delete(n);
  for (let z = Z; z < min(H, Z + CH); z++)
    for (let x = X; x < min(W, X + CH); x++) {
      const i = z * W + x;
      if (fresh[i]) {
        if (built[i]) remove(built[i]);
        built[i] = fresh[i];
        delete fresh[i];
        if (built[i].group.children.length) board.add(built[i].group);
      }
      const b = built[i];
      if (!b) continue;
      for (const l in b.parts) (L[l] = L[l] || []).push(b.parts[l]);
      C.i.push([b.studs, cx(i), cz(i)]);
      for (const q in b.C) C[q].push([b.C[q], cx(i), cz(i)]);
    }
  for (const l in L) g.add(dress(new THREE.Mesh(merge(L[l]), MAT[l]), l));
  const copy = [];
  for (const q in C) {
    const [s, l] = KIND[q],
      m = copies(C[q], SHAPE[s][1], MAT[l]);
    if (m) {
      m.shape = SHAPE[s];
      dress(m, l);
      m.castShadow = false;
      copy.push(m);
      g.add(m);
    }
  }
  if (was) {
    board.remove(was.g);
    trash(was.g);
  }
  board.add(g);
  const x = ((X + min(W, X + CH)) / 2) * S - W * R,
    z = ((Z + min(H, Z + CH)) / 2) * S - H * R;
  chunks[n] = { g, copy, near: null, ball: new THREE.Sphere(new THREE.Vector3(x, 3, z), 29) };
}
// near chunks get round studs with shadows, far ones flat studs; copies outside the picture are not drawn at all
const _fr = new THREE.Frustum(),
  _pm = new THREE.Matrix4();
function detail() {
  _fr.setFromProjectionMatrix(_pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  const f = vh / 2 / Math.tan((camera.fov * PI) / 360),
    reach = (f * 0.6) / (lean ? 22 : SMALL ? 9 : blend > 0.5 ? 6.5 : 4.6);
  for (const c of chunks)
    if (c) {
      const d = camera.position.distanceTo(c.ball.center),
        near = d - 20 < reach * (c.near ? 1.08 : 1),
        on = (c.seen = _fr.intersectsSphere(c.ball));
      if (near != c.near) {
        c.near = near;
        for (const m of c.copy) {
          m.geometry = m.shape[near ? 0 : 1];
          m.castShadow = near && !SMALL && m.material == MAT.i && d < reach * 0.6;
        }
      }
      for (const m of c.copy) m.visible = on;
    }
  const m = rim.studs;
  if (m) m.geometry = m.shape[max(0, camera.position.length() - hypot(W, H) * R) < reach ? 0 : 1];
}
// finish a sweep at once
function flushNow() {
  while (todo.length || later.length) {
    if (todo.length) {
      while (todo.length) build(todo.shift(), 0);
      bakeAll();
      const d = sweepDone;
      sweepDone = null;
      later.push(frame, lamps, traffic, seaLife);
      if (d && d.then) d.then(later);
    } else later.shift()();
  }
}
const bakeAll = () => [...dirty].forEach(bake);
// Small changes show at once. Big ones (a new season, another set) sweep over the board, one block after the other.
let todo = [],
  sweepDone = null,
  sweepSize = 0;
function refresh(popped = [], sweep) {
  ways.clear();
  settle();
  heights();
  carvePlan();
  hillGrid();
  U.uDeep.value = cells.some(c => c.g == 4 || c.wt) ? 1 : 0;
  stops = new Set(cells.flatMap((c, i) => (c.t && servedBy(i) !== undefined ? [i] : [])));
  coasterPlan();
  const now = i => fresh[i] || built[i],
    old = cells.map((c, i) => i).filter(i => !now(i) || now(i).look != look(i));
  popped.forEach(i => {
    if (!old.includes(i) && cells[i]) old.push(i);
  });
  if (sweep && !CALM && old.length > 12) {
    const w = i => {
      const n = chunkOf(i),
        q = (W + 3) >> 2;
      return ((n % q) + floor(n / q) * 1.2) * 1e4 + n * 20;
    };
    todo = old.sort((p, q) => w(p) - w(q) || p - q);
    sweepSize = todo.length;
    sweepDone = sweep;
    return;
  }
  todo = todo.filter(i => !popped.includes(i));
  old.filter(i => !todo.includes(i)).forEach(i => build(i, popped.includes(i) ? 1 : 0));
  bakeAll();
  if (!todo.length) finish();
  trains.forEach(t => t.check());
  if (sweep && sweep.then) {
    const q = [];
    sweep.then(q);
    q.forEach(f => f());
  }
}
function finish() {
  frame();
  lamps();
  traffic();
  seaLife();
}
const later = []; // heavier jobs, done one per picture so that nothing stutters
function sweepOn() {
  if (!todo.length) {
    const job = later.shift();
    if (job) job();
    return;
  }
  const t0 = performance.now();
  let n = 0;
  while (todo.length && n < 12 && (n < 1 || performance.now() - t0 < 7)) {
    const i = todo.shift(),
      q = chunkOf(i);
    build(i, 0.42 + (n % 4) * 0.03);
    n++;
    if (!todo.length || chunkOf(todo[0]) != q) {
      bake(q);
      if (todo.length < sweepSize >> 1 && !sweepOn.half) {
        sweepOn.half = 1;
        frame();
      }
      break;
    }
  }
  if (!todo.length) {
    bakeAll();
    sweepOn.half = 0;
    const d = sweepDone;
    sweepDone = null;
    trains.forEach(t => t.check());
    later.push(frame, lamps, traffic, seaLife);
    if (d && d.then) d.then(later);
  }
}
// squares that bounce tell the drawing code how tall they are right now
let popSize = 0;
function bounce(dt) {
  let change = false;
  if (popSize != W * 1000 + H) {
    popSize = W * 1000 + H;
    pops.image = { data: new Uint8Array(W * H * 4).fill(127), width: W, height: H };
    U.uGrid.value.set(W, H);
    change = true;
  }
  const D = pops.image.data;
  for (let i = 0; i < built.length; i++) {
    const b = built[i];
    if (!b) continue;
    if (b.w > 0) b.w = max(0, b.w - dt * 1.1);
    if (b.pop > 0) b.pop = max(0, b.pop - dt * 1.7);
    const t = 1 - b.pop,
      y =
        cells[i] && cells[i].g == 4
          ? 1
          : b.pop > 0 && !CALM
            ? max(0.04, 1 - cos(t * PI * 2.3) * Math.exp(-t * 4.6))
            : 1 + sin(b.w * 20) * b.w * 0.1;
    if (b.y !== y) {
      b.y = y;
      b.group.scale.set(1, y, 1);
    }
    const v = clamp(round(y * 127), 1, 255);
    if (D[i * 4] != v) {
      D[i * 4] = v;
      change = true;
    }
  }
  if (change) pops.needsUpdate = true;
}

/* ===== Lamp light: every lamp paints a soft spot into one small picture that the plastic reads at night ===== */
const lampPic = document.createElement('canvas'),
  lampTex = new THREE.CanvasTexture(lampPic);
lampTex.flipY = false;
U.uLamp.value = lampTex;
const ADD = {
  blending: THREE.CustomBlending,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneFactor,
  blendSrcAlpha: THREE.ZeroFactor,
  blendDstAlpha: THREE.OneFactor,
  transparent: true,
  depthWrite: false
};
Object.assign(BEAM, ADD);
const halo = new THREE.Points(
  new THREE.BufferGeometry(),
  new THREE.ShaderMaterial({
    uniforms: { uNight: U.uNight, k: { value: 600 } },
    ...ADD,
    vertexShader:
      'attribute float size; attribute vec3 tint; varying vec3 v; uniform float k; void main(){ v=tint; vec4 m=modelViewMatrix*vec4(position,1.); gl_PointSize=min(size*k/-m.z,420.); gl_Position=projectionMatrix*m; }',
    fragmentShader:
      'varying vec3 v; uniform float uNight; void main(){ float a=max(0.,1.-length(gl_PointCoord-.5)*2.); gl_FragColor=vec4(v*(a*a*.55+a*a*a*a*.6)*uNight,0.); }'
  })
);
halo.frustumCulled = false;
halo.renderOrder = 4;
function lamps() {
  const M = 8,
    k = 4,
    w = (W * S + M * 2) * k,
    h = (H * S + M * 2) * k,
    g = lampPic.getContext('2d'),
    P = [],
    T = [],
    Z = [];
  if (lampPic.width != w || lampPic.height != h) {
    lampPic.width = w;
    lampPic.height = h;
    lampTex.dispose();
  }
  U.uSize.value.set(W * S + M * 2, H * S + M * 2);
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = '#000';
  g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'lighter';
  built.forEach((b, i) =>
    b.glows.forEach(q => {
      const wx = cx(i) + q.x,
        wz = cz(i) + q.z,
        x = (wx + W * R + M) * k,
        y = (wz + H * R + M) * k,
        r = q.r * k,
        c = new THREE.Color(C[q.c] || q.c),
        s = a => `rgba(${(c.r * 255) | 0},${(c.g * 255) | 0},${(c.b * 255) | 0},${a})`;
      if (q.y > -3) {
        const f = g.createRadialGradient(x, y, 0, x, y, r),
          p = min(1, q.p * 0.8);
        f.addColorStop(0, s(p));
        f.addColorStop(0.35, s(p * 0.62));
        f.addColorStop(0.7, s(p * 0.2));
        f.addColorStop(1, s(0));
        g.fillStyle = f;
        g.fillRect(x - r, y - r, r * 2, r * 2);
      }
      P.push(wx, q.y > -3 ? max(q.y, 0.8) : q.y, wz);
      T.push(...col(q.c).map(v => v * min(1, q.p) * 0.8));
      Z.push(q.r * (q.y > 1.5 ? 0.62 : 0.4));
    })
  );
  lampTex.needsUpdate = true;
  const G = halo.geometry;
  G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  G.setAttribute('tint', new THREE.Float32BufferAttribute(T, 3));
  G.setAttribute('size', new THREE.Float32BufferAttribute(Z, 1));
}

/* ===== The tray around the board, its name plate, the table and the clouds ===== */
const rim = new THREE.Group(),
  plaque = document.createElement('canvas'),
  plaqueTex = new THREE.CanvasTexture(plaque);
let rimLook = '';
plaqueTex.encoding = THREE.sRGBEncoding;
plaqueTex.anisotropy = 8;
let D0 = 2.6; // how far the tray reaches down: a deep sea needs a deep tray
function frame() {
  const deep = cells.some(c => c.g == 4),
    edge = [];
  for (let d = 0; d < 4; d++) for (let i = 0; i < W * H; i++) if (nb(i, d) < 0) edge.push([i, d, cells[i].g]);
  const pit = min(freeLow(), min(0, ...cells.filter(shaped).map(c => min(...c.f))) * B),
    rows = max(deep ? 6 : 0, Math.ceil((-pit - 1.4) / 1.9));
  D0 = 2.6 + 1.9 * rows;
  const s = [base, W, H, sign, deep, rows, edge.map(e => (e[2] == 1 ? cells[e[0]].gc || 1 : e[2] == 4 ? 4 : 0)).join()].join();
  if (s == rimLook) return;
  rimLook = s;
  table.position.y = -D0 - 0.02;
  while (rim.children.length) {
    trash(rim.children[0]);
    rim.remove(rim.children[0]);
  }
  const k = new Kit(),
    th = BASES[base],
    c = th.frame,
    X = W * R,
    Z = H * R,
    r = rng(5),
    layer = j =>
      r() < 0.035
        ? ['gold', 'teal', 'hot', 'white'][(r() * 4) | 0]
        : j > 3
          ? mix(th.soil, 'black', r() * 0.16)
          : th.rock[(r() * th.rock.length) | 0];
  k.use('d');
  k.I = [];
  for (const [i, d, g] of edge)
    k.at(
      cx(i) + DX[d] * 4.75,
      0,
      cz(i) + DZ[d] * 4.75,
      () => {
        if (g == 4) {
          // you can look into the sea from the side
          k.box(S, 0.95, 1.5, 0, -0.6, 0, c, 0.12);
          k.studs(8, 1, 0, 0.35, 0, c);
          k.box(S, 1.45, 1.5, 0, -14, 0, c, 0.12);
          k.box(0.5, 12.2, 0.8, -4, SEA, -0.3, c, 0.08);
          k.on('v', () => k.box(S, 12.1, 0.2, 0, SEA, -0.35, '#5cc8ff', 0.02));
          for (let j = 0; j < rows - 6; j++)
            for (const [x, w] of j % 2
              ? [
                  [-3, 2],
                  [0, 4],
                  [3, 2]
                ]
              : [
                  [-2, 4],
                  [2, 4]
                ])
              k.box(w - 0.03, 1.87, 1.1, x, -D0 + j * 1.9, -0.2, layer(j), 0.08);
          return;
        }
        for (let j = 0; j < rows; j++)
          for (const [x, w] of j % 2
            ? [
                [-3, 2],
                [0, 4],
                [3, 2]
              ]
            : [
                [-2, 4],
                [2, 4]
              ])
            k.box(w - 0.03, 1.87, 1.1, x, -D0 + j * 1.9, -0.2, layer(j - rows + 6), 0.08);
        k.box(S, g == 1 ? 1.75 : 2.95, 1.5, 0, -2.6, 0, c, 0.12);
        if (g != 1) return k.studs(8, 1, 0, 0.35, 0, c);
        const w = cells[i].gc ? [cells[i].gc, cells[i].gc, mix(cells[i].gc, 'white', 0.3)] : th.water,
          end = rows;
        k.on('q', () => {
          for (let x = 0; x < 8; x++) {
            k.box(0.96, 0.8, 1.7, x - 3.5, -1.55, -0.05, w[x % 3], 0.08);
            k.box(0.8, 1.6, 0.3, x - 3.5, -2.5, 0.95, w[(x + 1) % 3], 0.1);
            for (let j = 0; j < end; j++)
              k.box(0.84, 1.88, 0.3, x - 3.5, -4.4 - j * 1.9, 0.75 + (x % 2) * 0.1, (x + j) % 5 ? w[(x + j) % 3] : 'white', 0.1);
            if (x % 2) k.blob(0.5, 0.28, 0.4, x - 3.5, rows ? 0.2 - D0 : -2.45, 1.25, 'white', { n: 8, m: 5 });
          }
        });
      },
      atan2(DX[d], DZ[d])
    );
  for (const x of [-1, 1])
    for (const z of [-1, 1]) {
      k.cyl(1.5, D0 + 0.35, x * X, -D0, z * Z, c, { n: 24, b: 0.12 });
      k.stud(x * (X + 0.55), 0.35, z * (Z + 0.55), c, 0.42);
    }
  // loose bricks lying on the table
  const L = [
    [-X - 9, Z - 6, 0.5, 'red', 4],
    [-X - 7, Z + 8, -0.4, 'white', 2],
    [-X + 8, Z + 9, 0.9, 'sky', 4],
    [X + 8, Z + 3, -0.7, 'red', 4],
    [X - 12, Z + 10, 0.25, 'white', 3],
    [X + 11, -4, 1.2, 'purple', 3],
    [-X - 12, -10, 1.9, 'sky', 4],
    [2, Z + 13, -0.2, 'green', 2],
    [X + 6, Z + 12, 1, 'sky', 2]
  ];
  for (const [x, z, r, q, n] of L)
    k.at(
      x,
      -D0,
      z,
      () => {
        k.box(n * 1.6, 1.9, 3.2, 0, 0, 0, q, 0.12);
        for (let i = 0; i < n; i++) for (const j of [-0.8, 0.8]) k.stud((i - (n - 1) / 2) * 1.6, 1.9, j, q, 0.5, 0.34);
      },
      r
    );
  const g = k.mesh();
  while (g.children.length) rim.add(g.children[0]);
  const m = copies([[k.I, 0, 0]], SHAPE.stud[0], MAT.d);
  m.receiveShadow = true;
  m.shape = SHAPE.stud;
  rim.add(m);
  rim.studs = m;
  // name plate on the longest dry stretch of the front
  let best = [0, 0],
    n = 0;
  for (let x = 0; x <= W; x++) {
    if (x < W && cells[(H - 1) * W + x].g != 1 && cells[(H - 1) * W + x].g != 4) n++;
    else {
      if (n > best[1]) best = [x - n, n];
      n = 0;
    }
  }
  if (best[1] > 1 && sign.trim()) {
    const h = rows ? 3.4 : 2.4,
      px = 48,
      g = plaque.getContext('2d');
    g.font = plaqueFont(h * px * 0.8);
    const w = min(best[1] * S - 3, g.measureText(sign).width / px + 2);
    plaque.width = w * px;
    plaque.height = h * px;
    paintPlaque();
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, 0.22),
      [0, 0, 0, 0, 1, 0].map(f => plaqueMat[f])
    );
    plaqueTex.dispose();
    m.position.set((best[0] + best[1] / 2) * S - X, rows ? -1.7 : -1.12, Z + 1.58);
    m.castShadow = m.receiveShadow = true;
    rim.add(m);
  }
}
const plaqueMat = [
  new THREE.MeshStandardMaterial({ color: '#fff', roughness: 0.4, envMapIntensity: 0.3 }),
  new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.35, envMapIntensity: 0.3 })
];
const plaqueFont = z => `${z}px "Titan One", "Baloo 2", sans-serif`;
function paintPlaque() {
  const g = plaque.getContext('2d'),
    w = plaque.width,
    h = plaque.height,
    ch = [...sign];
  g.fillStyle = '#fdfcf7';
  g.fillRect(0, 0, w, h);
  g.strokeStyle = '#25357a';
  g.lineWidth = 7;
  g.strokeRect(8, 8, w - 16, h - 16);
  let z = h * 0.8;
  g.font = plaqueFont(z);
  const full = g.measureText(sign).width;
  if (full > w - 52) {
    z *= (w - 52) / full;
    g.font = plaqueFont(z);
  }
  g.textBaseline = 'middle';
  let x = (w - g.measureText(sign).width) / 2,
    j = 0;
  for (const q of ch) {
    g.fillStyle = C[['red', 'blue', 'green', 'orange', 'purple'][j % 5]];
    g.fillText(q, x, h * 0.54);
    x += g.measureText(q).width;
    if (q != ' ') j++;
  }
  plaqueTex.needsUpdate = true;
}
const sky3 = new THREE.Group(),
  clouds = [];
function makeClouds() {
  for (let i = 0; i < 9; i++) {
    const k = new Kit(),
      r = rng(i * 41 + 5),
      n = 3 + ((r() * 2) | 0);
    for (let j = 0; j < n; j++) {
      const w = 4 - abs(j - (n - 1) / 2) * 1.1,
        h = 2.6 - abs(j - (n - 1) / 2) * 0.8;
      k.box(w, h, 3.2, (j - (n - 1) / 2) * 2.3, 0, r() * 0.8, 'white', 0.4, 1);
      k.studs(2, 2, (j - (n - 1) / 2) * 2.3, h, 0, 'white', 0.36, 0.26);
    }
    const g = k.mesh(false);
    Object.assign(g.userData, { a: (i / 9) * 2 * PI + r() * 0.4, y: 17 + r() * 9, v: 0.5 + r() * 0.6, k: 0.85 + r() * 0.5, s: 0 });
    sky3.add(g);
    clouds.push(g);
  }
}

/* ===== Laying track, ready-made sets, saving and loading ===== */
function clearBoard(w = W, h = H) {
  if (w != W || h != H) {
    built.forEach(remove);
    chunks.forEach(c => {
      if (c) {
        board.remove(c.g);
        trash(c.g);
      }
    });
    built = [];
    chunks = [];
    dirty.clear();
    for (const i in fresh) delete fresh[i];
    rimLook = '';
    W = w;
    H = h;
    resizeView();
  }
  todo = [];
  frees = [];
  cells = Array.from({ length: w * h }, newCell);
  for (const k in points) delete points[k];
}
// a road joins every road square and every fatak next to it
function roadSides(i) {
  const c = cells[i];
  if (c.a == 'fatak') return c.t == 10 ? 5 : 10;
  if (c.o != 'road') return 0;
  let m = 0;
  for (let d = 0; d < 4; d++) {
    const j = nb(i, d);
    if (j >= 0 && baseY(j) == baseY(i) && (cells[j].o == 'road' || (cells[j].a == 'fatak' && cells[j].t == (d % 2 ? 5 : 10)))) m |= 1 << d;
  }
  return m;
}
const fits = (i, a) =>
  cells[i].t &&
  (!ADDONS[a].straight || isStraight(cells[i].t)) &&
  !(ADDONS[a].land && cells[i].g) &&
  !(isHill(cells[i]) && !(shaped(cells[i]) && !hill.tun[i])) &&
  cells[i].h >= 0 &&
  !(grounded(a) && cells[i].h) &&
  ![7, 11, 13, 14, 15].includes(cells[i].t) &&
  sides(cells[i].t).length == 2;
// after a track change: throw out add-ons that no longer fit
function tidy(i) {
  const c = cells[i];
  if (c.a && !fits(i, c.a)) c.a = '';
  if (c.t && c.o) c.o = '';
  if (!c.t) {
    c.a = '';
    c.h = 0;
  }
  if (!shaped(c)) {
    c.f = null;
    c.wt = 0;
  } else if (!c.f) c.f = Array(16).fill(0);
}
// join square i to its neighbour j with a piece of track
function join(i, j) {
  const d = [0, 1, 2, 3].find(d => nb(i, d) == j);
  if (d === undefined) return false;
  for (const [p, q] of [
    [i, d],
    [j, opp(d)]
  ]) {
    cells[p].t |= 1 << q;
    cells[p].o = '';
    tidy(p);
  }
  return true;
}
function unlay(i) {
  for (let d = 0; d < 4; d++) {
    const j = nb(i, d);
    if (j >= 0) {
      cells[j].t &= ~(1 << opp(d));
      tidy(j);
    }
  }
  cells[i].t = 0;
  tidy(i);
}
const rect = (a, b, c, d) => {
  const P = [];
  for (let x = a; x < c; x++) P.push([x, b]);
  for (let z = b; z < d; z++) P.push([c, z]);
  for (let x = c; x > a; x--) P.push([x, d]);
  for (let z = d; z > b; z--) P.push([a, z]);
  return P;
};
const lay = (P, tc = '') =>
  P.forEach(([x, z], i) => {
    const [u, w] = P[(i + 1) % P.length];
    join(at(x, z), at(u, w));
    if (tc) cells[at(x, z)].tc = tc;
  });
// connect loose ends by the shortest way round
function magicJoin() {
  const ends = () => cells.flatMap((c, i) => (sides(c.t).length == 1 ? [i] : [])),
    done = [];
  for (let guard = 0; guard < 12; guard++) {
    const E = ends();
    if (E.length < 2) break;
    let best = null;
    for (const s of E) {
      const D = Array(W * H).fill(1e9),
        from = Array(W * H).fill(-1),
        open = new Set([s]);
      D[s] = 0;
      while (open.size) {
        let i = -1;
        for (const j of open) if (i < 0 || D[j] < D[i]) i = j;
        open.delete(i);
        if (i != s && E.includes(i)) {
          if (!best || D[i] < best.d) {
            const P = [i];
            let j = i;
            while (from[j] >= 0) P.push((j = from[j]));
            best = { d: D[i], P };
          }
          break;
        }
        for (let d = 0; d < 4; d++) {
          const j = nb(i, d);
          if (j < 0 || ((cells[i].t >> d) & 1 && i == s)) continue;
          const c = cells[j];
          if (c.t && !E.includes(j)) continue;
          const w = D[i] + 1 + (c.o ? 3 : 0) + (c.g > 2 ? 1 : 0);
          if (w < D[j]) {
            D[j] = w;
            from[j] = i;
            open.add(j);
          }
        }
      }
    }
    if (!best || best.P.length < 2) break;
    for (let i = 0; i + 1 < best.P.length; i++) join(best.P[i], best.P[i + 1]);
    done.push(...best.P);
  }
  return done;
}
const KEY = {
  p: 'pine',
  t: 'tree',
  P: 'palm',
  c: 'cactus',
  L: 'lolly',
  f: 'flowers',
  m: 'mushroom',
  h: 'house',
  s: 'shop',
  F: 'flats',
  S: 'station',
  b: 'barn',
  w: 'mill',
  W: 'ferris',
  C: 'castle',
  a: 'animals',
  d: 'dino',
  B: 'balloon',
  r: 'rocket',
  n: 'snowman',
  k: 'camp',
  l: 'lighthouse',
  x: 'xmas',
  y: 'party',
  O: 'pond',
  '+': 'road',
  G: 'walkers',
  K: 'cricket',
  T: 'tea',
  g: 'play',
  N: 'picnic',
  u: 'band',
  v: 'fans',
  V: 'volcano',
  J: 'falls',
  A: 'goats',
  1: 'coral',
  2: 'kelp',
  3: 'wreck',
  4: 'chest',
  5: 'ruins',
  6: 'boat',
  Q: 'aquarium',
  R: 'airfield',
  Y: 'tower',
  e: 'school',
  i: 'fountain',
  j: 'market',
  q: 'palace',
  U: 'pool',
  E: 'robot',
  X: 'turbine',
  Z: 'jungle',
  H: 'deer',
  z: 'tigers',
  I: 'elephant',
  '|': 'pier',
  7: 'bubble',
  8: 'seatower',
  9: 'seapark',
  0: 'seacastle',
  '&': 'seafarm',
  '%': 'seadock',
  '@': 'clam',
  '!': 'statue',
  '*': 'vent',
  $: 'jelly',
  '(': 'taj',
  ')': 'pyramids',
  '[': 'colosseum',
  ']': 'petra',
  '{': 'machu',
  '}': 'chichen',
  '<': 'greatwall',
  '>': 'eiffel'
};
// Maps: ~ river, o boat, D ducks, M mountain, ^ hill, = deep sea, letters and numbers as in KEY (numbers and signs lie in the sea). Tracks and add-ons are laid on top.
const SETS = {
  world: {
    n: 'Adventure world',
    base: 'summer',
    sign: 'ALL ABOARD',
    tracks: [
      [rect(0, 8, 8, 12)],
      [rect(12, 7, 18, 12)],
      [rect(11, 0, 19, 6)],
      [rect(20, 1, 25, 6)],
      [rect(9, 14, 22, 16)],
      [
        [
          [9, 7],
          [8, 7],
          [8, 6],
          [7, 6],
          [6, 6],
          [5, 6],
          [4, 6],
          [3, 6],
          [2, 6],
          [1, 6],
          [1, 5],
          [1, 4],
          [2, 4],
          [3, 4],
          [4, 4],
          [5, 4],
          [6, 4],
          [7, 4],
          [8, 4],
          [9, 4],
          [10, 4],
          [10, 5],
          [10, 6],
          [10, 7]
        ]
      ]
    ],
    links: [
      [8, 7, 8, 8],
      [10, 6, 11, 6],
      [15, 6, 15, 7],
      [19, 6, 20, 6],
      [8, 12, 8, 13],
      [8, 13, 8, 14],
      [8, 14, 9, 14]
    ],
    map: [
      'MMMMMMMMJpA.........XpIzHX',
      'MMMMMMMM~pV...............',
      'MMMMMMMM~tp..LftmL...Y+YF.',
      'MMMMMMMM~kt..y.W.B...++++.',
      'MMMMMMMM~....vsuvT...i+jY.',
      'MMMMMMMM~~....S......F+eU.',
      'MMMMMMMM.~................',
      'pt+pNtph...G.......lPQSqER',
      '.........SGP..P.SP.PfPGTPP',
      '.h+Fhsth.tk======|==6=|==6',
      '.t++++++.++=====1===8=0=9=',
      '.C+OSGNg.ba2=$1=5==@=7=&=7',
      '.........wK=========0=8=!=',
      'pt+tfpat.pt174839728=$7*82',
      'Zz++kZ~p...============7=1',
      'IZH+t~~AP.k2789&087%8*==@8',
      'Z.Z+V~ZTt..============8=7',
      'XZzpI~ZHXpl17%394858!70$82'
    ],
    up: [
      [7, 6, 1],
      [6, 6, 1],
      [5, 6, 2],
      [4, 6, 2],
      [3, 6, 3],
      [2, 6, 3],
      [1, 6, 4],
      [1, 5, 5],
      [1, 4, 6],
      [2, 4, 6],
      [3, 4, 6],
      [4, 4, 6],
      [5, 4, 6],
      [6, 4, 5],
      [7, 4, 4],
      [8, 4, 3],
      [9, 4, 2],
      [10, 4, 1],
      [18, 10, -1],
      [18, 11, -2],
      [18, 12, -3],
      [17, 12, -3],
      [16, 12, -3],
      [15, 12, -3],
      [14, 12, -3],
      [13, 12, -3],
      [12, 12, -3],
      [12, 11, -2],
      [12, 10, -1],
      [24, 6, 1],
      [25, 6, 2],
      ...[5, 4, 3, 2, 1].map(z => [25, z, 3]),
      ...[24, 23, 22, 21, 20].map(x => [x, 1, 3]),
      [20, 2, 3],
      [20, 3, 2],
      [20, 4, 1],
      ...[14, 16].flatMap(z => [[12, z, -2], ...[13, 14, 15, 16, 17, 18, 19, 20, 21, 22].map(x => [x, z, -3])]),
      [22, 15, -3]
    ],
    coaster: [
      [16, 5, 1],
      [17, 5, 1],
      [18, 5, 3],
      [18, 4, 6],
      [18, 3, 8],
      [18, 2, 11],
      [18, 1, 10],
      [17, 1, 6],
      [16, 1, 1],
      [15, 1, 1, 1],
      [14, 1, 1],
      [13, 1, 5],
      [12, 1, 6],
      [12, 2, 5],
      [12, 3, 4, 2],
      [12, 4, 4],
      [12, 5, 4],
      [13, 5, 4],
      [13, 6, 4],
      [13, 7, 4],
      [13, 8, 2],
      [13, 9, -1],
      [13, 10, -3],
      [14, 10, -3],
      [15, 10, -3],
      [15, 9, -1],
      [15, 8, 2],
      [15, 7, 4],
      [15, 6, 4],
      [15, 5, 3]
    ],
    light: [
      [3, 12, 'lamp'],
      [7, 12, 'lamp'],
      [0, 11, 'lamp'],
      [3, 8, 'lamp'],
      [8, 11, 'lamp'],
      [10, 7, 'lamp'],
      [11, 3, 'lamp'],
      [19, 1, 'lamp'],
      [19, 5, 'lamp'],
      [13, 3, 'fairy'],
      [16, 3, 'fairy'],
      [14, 7, 'lamp'],
      [17, 7, 'signal'],
      [11, 6, 'signal'],
      [8, 8, 'signal'],
      [6, 9, 'lamp'],
      [1, 10, 'lamp'],
      [5, 11, 'fairy'],
      [9, 9, 'lamp'],
      [11, 7, 'lamp'],
      [14, 0, 'lamp'],
      [17, 0, 'lamp'],
      [23, 3, 'lamp'],
      [21, 6, 'lamp'],
      [20, 8, 'lamp'],
      [24, 8, 'fairy'],
      [9, 15, 'signal'],
      [2, 14, 'lamp'],
      [10, 15, 'lamp'],
      [7, 14, 'lamp']
    ],
    add: [
      [2, 12, 'fatak'],
      [2, 8, 'fatak'],
      [8, 10, 'fatak'],
      [19, 3, 'boost'],
      [6, 12, 'jump'],
      [5, 8, 'music', 0],
      [6, 8, 'music', 4],
      [16, 0, 'rainbow'],
      [13, 0, 'sparkle'],
      [0, 10, 'gatehouse']
    ],
    trains: [
      ['toot', 5, 6, 3],
      ['quack', 4, 12, 3],
      ['bubbles', 15, 12, 3],
      ['chomp', 14, 0, 3],
      ['zoom', 19, 4, 0],
      ['sprinkle', 16, 14, 1],
      ['moo', 23, 1, 3]
    ],
    bridge: [
      [8, 4, 1],
      [9, 4, 1],
      [10, 4, 1]
    ]
  },
  atlantis: {
    n: 'Underwater city',
    base: 'summer',
    sign: 'CITY UNDER THE SEA',
    tracks: [[rect(1, 1, 18, 9)], [rect(5, 2, 13, 6), 'yellow'], [rect(1, 11, 18, 13), 'rainbow']],
    links: [
      [10, 9, 10, 10],
      [10, 10, 10, 11]
    ],
    magic: 1,
    car: 'shark',
    look: { k: 'neon' },
    map: [
      'pYFjhsQlqiYFetRPNtUp',
      'p..................P',
      'P.GSh.........TsSf.N',
      'P.PNu.PSkPvUP.KPgP.P',
      '===|===6=|=6===6|===',
      '7=817=7@=9=27=18=7=1',
      '2=70===========&72=8',
      '1=$=8=9=7=!=87=0=$=1',
      '8=7&18273847%28157=7',
      '2==================1',
      '78=97*807&=87!9=8718',
      '1==================7',
      '8=78%7298@70$8&785=1',
      '7==================2'
    ],
    up: [
      ...[1, 18].flatMap(x => [
        [x, 5, -2],
        [x, 6, -3],
        [x, 7, -3],
        [x, 8, -3]
      ]),
      ...[5, 13].flatMap(x => [
        [x, 5, -2],
        [x, 6, -3]
      ]),
      ...[6, 7, 8, 9, 10, 11, 12].map(x => [x, 6, -3]),
      ...Array.from({ length: 18 }, (_, i) => [
        [i + 1, 9, -3],
        [i + 1, 11, -3],
        [i + 1, 13, -3]
      ]).flat(),
      [1, 12, -3],
      [18, 12, -3],
      [10, 10, -3]
    ],
    light: [
      [1, 3, 'lamp'],
      [18, 3, 'lamp'],
      [5, 3, 'lamp'],
      [13, 3, 'lamp'],
      [9, 1, 'fairy'],
      [4, 0, 'lamp'],
      [12, 1, 'signal'],
      [15, 3, 'lamp'],
      [8, 2, 'lamp'],
      [2, 1, 'signal']
    ],
    add: [
      [14, 1, 'rainbow'],
      [6, 1, 'music', 2],
      [7, 1, 'music', 4],
      [11, 2, 'sparkle']
    ],
    trains: [
      ['bubbles', 9, 9, 1],
      ['zoom', 7, 1, 3],
      ['quack', 9, 6, 1],
      ['sprinkle', 7, 13, 1],
      ['toot', 14, 11, 3]
    ]
  },
  metro: {
    n: 'Mega city',
    base: 'summer',
    sign: 'CITY METRO',
    tracks: [[rect(0, 0, 19, 13)], [rect(4, 3, 15, 10), 'red']],
    car: 'rocket',
    map: [
      '....................',
      '.YFSjYeYYiqYFSYiYFX.',
      '.h++++++++++++++++Y.',
      '.Y+F............Y+F.',
      '.F+Y.YS+QTYFEUY.h+Y.',
      '.Y+h.++++++++++.F+i.',
      '.F+Y.jY+Fq+Yi+F.Y+F.',
      '.e+G.YN+Yf+FG+Y.g+Y.',
      '.Y+F.++++++++++.Y+h.',
      '.F+Y.FY+KYWTYFY.F+Y.',
      '.Y+j............Y+R.',
      '.h++++++++++++++++F.',
      '.QYFSYvYFhYFiYSFYeX.',
      '....................'
    ],
    up: [
      [9, 3, 1],
      [10, 3, 2],
      ...[11, 12, 13, 14, 15].map(x => [x, 3, 3]),
      ...[4, 5, 6, 7, 8, 9, 10].map(z => [15, z, 3]),
      ...[11, 12, 13, 14].map(x => [x, 10, 3]),
      [10, 10, 2],
      [9, 10, 1]
    ],
    light: [
      [1, 0, 'lamp'],
      [6, 0, 'lamp'],
      [12, 0, 'lamp'],
      [19, 4, 'lamp'],
      [19, 9, 'lamp'],
      [0, 5, 'lamp'],
      [0, 9, 'lamp'],
      [4, 13, 'lamp'],
      [10, 13, 'lamp'],
      [16, 13, 'lamp'],
      [4, 6, 'signal'],
      [10, 6, 'lamp'],
      [13, 7, 'lamp'],
      [7, 5, 'lamp'],
      [2, 4, 'lamp'],
      [2, 9, 'lamp'],
      [17, 4, 'lamp'],
      [17, 9, 'lamp'],
      [9, 11, 'lamp'],
      [13, 2, 'lamp']
    ],
    add: [
      [7, 3, 'fatak'],
      [7, 10, 'fatak'],
      [19, 6, 'boost'],
      [9, 0, 'rainbow'],
      [0, 7, 'gatehouse'],
      [12, 13, 'sparkle']
    ],
    trains: [
      ['zoom', 8, 0, 3],
      ['toot', 12, 13, 1],
      ['bolt', 6, 10, 1],
      ['bubbles', 13, 3, 3],
      ['quack', 0, 6, 2]
    ]
  },
  wonders: {
    n: '8 wonders',
    base: 'summer',
    sign: 'WORLD EXPRESS',
    tracks: [[rect(1, 1, 20, 12)], [rect(5, 4, 16, 9), 'orange']],
    links: [
      [10, 1, 10, 2],
      [10, 2, 10, 3],
      [10, 3, 10, 4],
      [11, 9, 11, 10],
      [11, 10, 11, 11],
      [11, 11, 11, 12]
    ],
    car: 'unicorn',
    look: { k: 'rainbow' },
    map: [
      'pZtpfpZptpfmpZtpfpZtpp',
      't....................p',
      'p.(f)pSh>t.t[fSh]p{f.t',
      'p.++++++++.+++++++++.p',
      't.ghF............FhK.Z',
      'p.hUt.~~~~~~~~~~.tih.p',
      'Z.tWm.~~o~~D~~~~.mBt.H',
      'H.fRk.~~~~~~o~~~.kxf.p',
      'p.tNu.~~~~~~~~~~.vTt.Z',
      't.FhY............YhF.p',
      'p.+++++++++.++++++++.t',
      'p.<<<<<Sp}t.taShlydr.p',
      't....................p',
      'pZtpfpZptpfmpZtpfpZtpX'
    ],
    light: [
      [1, 3, 'lamp'],
      [1, 9, 'lamp'],
      [4, 1, 'lamp'],
      [17, 1, 'lamp'],
      [20, 4, 'lamp'],
      [20, 9, 'lamp'],
      [5, 12, 'lamp'],
      [17, 12, 'lamp'],
      [5, 6, 'signal'],
      [16, 7, 'signal'],
      [12, 4, 'fairy'],
      [8, 9, 'fairy']
    ],
    add: [
      [10, 3, 'fatak'],
      [11, 10, 'fatak'],
      [18, 1, 'sparkle'],
      [1, 6, 'rainbow'],
      [16, 12, 'boost'],
      [14, 9, 'music', 2],
      [13, 9, 'music', 4],
      [4, 12, 'confetti']
    ],
    trains: [
      ['toot', 9, 12, 1],
      ['zoom', 13, 1, 3],
      ['quack', 7, 4, 3],
      ['moo', 9, 9, 1],
      ['bubbles', 1, 5, 2]
    ],
    hats: ['crown', 'none', 'party', 'flower', 'none']
  },
  boss: {
    n: 'Boss country',
    base: 'summer',
    sign: 'BOSS COUNTRY',
    tracks: [[rect(1, 1, 20, 13)], [rect(6, 4, 15, 10), 'yellow']],
    links: [
      ...[1, 2, 3, 4, 5].map(x => [x, 7, x + 1, 7]),
      ...[15, 16, 17, 18, 19].map(x => [x, 7, x + 1, 7]),
      ...[1, 2, 3].map(z => [10, z, 10, z + 1]),
      ...[10, 11, 12].map(z => [11, z, 11, z + 1])
    ],
    map: [
      'XppZppZptptppptppZpfZX',
      'f....................p',
      'p.ZpSppSkp.tptptaSba.t',
      'p.MMMMpZpH.fptkpwabw.p',
      'f.MMMM..........aaNf.t',
      'p.MMMM.SFYhjFYh.hbat.f',
      't.pMMk.++++++++.+afa.t',
      'p......YFiqeQFY......t',
      'p.LyL+.++++++++.==l=.t',
      'f.WLm+.hYFsFYSF.=6=S.p',
      'f.SLyT..........==6|.m',
      'p.LsLLttfNt.KghNt6==.p',
      'm.fLmLtfSft.tfGtp===.m',
      'p....................p',
      'BpmptmttZZftttmppZpppX'
    ],
    light: [
      [4, 1, 'lamp'],
      [14, 1, 'lamp'],
      [20, 4, 'lamp'],
      [20, 11, 'lamp'],
      [1, 5, 'lamp'],
      [1, 9, 'lamp'],
      [6, 13, 'lamp'],
      [15, 13, 'lamp'],
      [9, 4, 'signal'],
      [13, 10, 'lamp'],
      [6, 9, 'lamp'],
      [15, 9, 'lamp'],
      [3, 7, 'signal'],
      [18, 7, 'lamp'],
      [7, 6, 'lamp'],
      [12, 8, 'lamp']
    ],
    add: [
      [15, 6, 'fatak'],
      [6, 8, 'fatak'],
      [5, 13, 'rainbow'],
      [20, 3, 'gatehouse']
    ],
    trains: [
      ['toot', 13, 13, 1],
      ['quack', 9, 4, 3],
      ['moo', 15, 1, 1]
    ]
  },
  safari: {
    n: 'Jungle safari',
    base: 'summer',
    sign: 'JUNGLE EXPRESS',
    tracks: [
      [rect(3, 1, 17, 11)],
      [rect(7, 4, 13, 8), 'orange'],
      [
        [
          [13, 8],
          [14, 8],
          [15, 8],
          [16, 8],
          [17, 8]
        ]
      ]
    ],
    over: [[3, 3]],
    map: [
      'MMMMMMMZzJZHpIZZzpXt',
      'MMMMMMM..~........Zp',
      'MMMMMMMZH~ZIpzZkZ.ZH',
      'MMMMMMMpZ~HZPZAZp.IZ',
      'MMMMMMM..~....ZzZ.Zp',
      'MMMMMMM.k~~TH.HZV.zZ',
      'pZZ.ZIZ.ZO~~k.ZIZ.Hp',
      'ZHp.HZz.HSN~Z.ZGZ.ZZ',
      'IZZ.ZpZ....~......zZ',
      'Zpz.kZHZIZp~ZHZkZ.pZ',
      'HZZ.ZHZpZSD~hZzZH.ZI',
      'ZIp........~......HZ',
      'ZZHZpZzZkPZ~o~ZHZpZX',
      'XHZIZHZpZTf~~ZzpZHZZ'
    ],
    light: [
      [3, 8, 'lamp'],
      [17, 5, 'lamp'],
      [10, 11, 'lamp'],
      [7, 6, 'lamp'],
      [13, 6, 'signal'],
      [8, 5, 'fairy'],
      [4, 9, 'lamp'],
      [15, 9, 'lamp'],
      [8, 12, 'lamp'],
      [12, 1, 'lamp']
    ],
    add: [
      [15, 11, 'gatehouse'],
      [17, 3, 'jump'],
      [5, 11, 'rainbow'],
      [15, 1, 'boost']
    ],
    trains: [
      ['chomp', 5, 11, 1],
      ['toot', 14, 1, 3],
      ['moo', 10, 8, 1],
      ['puff', 17, 9, 0]
    ],
    hats: ['cowboy', 'cowboy', 'flower', 'none'],
    bridge: [
      [9, 1, 2],
      [9, 4, 2],
      [11, 8, 2],
      [11, 11, 2]
    ]
  },
  valley: {
    n: 'Green valley',
    base: 'summer',
    sign: 'ALL ABOARD',
    tracks: [[rect(2, 1, 8, 5)], [rect(5, 3, 10, 7)], [rect(0, 4, 3, 7)]],
    map: ['pMMM+Fh~ptp', 'tMMM...~.WB', 'wMMM+s~o.th', 'ba.h+.~....', '....+.DS.g.', '.K....~..N.', '.OT.+.~~lk.', '....+..~...'],
    light: [
      [2, 3, 'lamp'],
      [8, 2, 'signal'],
      [3, 6, 'lamp'],
      [10, 4, 'lamp'],
      [5, 6, 'signal'],
      [9, 1, 'fairy'],
      [0, 7, 'lamp'],
      [6, 7, 'lamp'],
      [4, 2, 'lamp'],
      [9, 4, 'lamp'],
      [4, 6, 'lamp'],
      [7, 5, 'lamp'],
      [4, 0, 'lamp']
    ],
    add: [
      [4, 5, 'fatak'],
      [4, 1, 'fatak'],
      [9, 7, 'boost'],
      [0, 5, 'rainbow'],
      [10, 5, 'jump'],
      [8, 4, 'music', 2]
    ],
    trains: [
      ['toot', 2, 3, 2],
      ['quack', 7, 7, 3],
      ['chomp', 2, 7, 1]
    ],
    bridge: [
      [7, 1, 1],
      [6, 3, 2],
      [6, 5, 0],
      [7, 7, 0]
    ]
  },
  snow: {
    n: 'Snow town',
    base: 'winter',
    sign: 'SNOW EXPRESS',
    tracks: [[rect(0, 0, 10, 7)], [rect(2, 2, 6, 5)], [rect(4, 3, 8, 6)]],
    map: ['........MMM', '.phhxFhpMMM', '.O.....sMMM', '.n.C.....~.', '.+.+.u.h.o.', '.v.....S.~.', '.kpl.....~.', '.........~.'],
    light: [
      [3, 2, 'lamp'],
      [5, 5, 'signal'],
      [7, 6, 'lamp'],
      [4, 0, 'lamp'],
      [10, 4, 'lamp'],
      [2, 7, 'fairy'],
      [7, 7, 'fairy'],
      [0, 6, 'lamp'],
      [7, 4, 'lamp'],
      [1, 4, 'lamp'],
      [6, 0, 'lamp']
    ],
    add: [
      [0, 4, 'fatak'],
      [2, 4, 'fatak'],
      [4, 7, 'boost'],
      [0, 2, 'sparkle'],
      [6, 7, 'sparkle'],
      [3, 7, 'gate'],
      [5, 6, 'wash']
    ],
    trains: [
      ['bubbles', 5, 7, 1],
      ['moo', 4, 5, 1],
      ['sprinkle', 6, 6, 3]
    ],
    hats: ['santa', 'santa', 'santa'],
    bridge: [[9, 7, 2]]
  },
  desert: {
    n: 'Desert canyon',
    base: 'desert',
    sign: 'DESERT QUEEN',
    tracks: [
      [
        [...Array(11).keys()]
          .map(x => [x, 1])
          .concat(
            [
              [10, 2],
              [10, 3],
              [9, 3],
              [8, 3],
              [7, 3],
              [6, 3],
              [5, 3],
              [4, 3],
              [4, 4],
              [4, 5],
              [5, 5],
              [6, 5],
              [7, 5],
              [8, 5],
              [9, 5],
              [10, 5],
              [10, 6],
              [10, 7]
            ],
            [9, 8, 7, 6, 5, 4, 3, 2, 1, 0].map(x => [x, 7]),
            [
              [0, 6],
              [0, 5],
              [0, 4],
              [0, 3],
              [0, 2]
            ]
          )
      ],
      [rect(2, 4, 7, 6), 'teal']
    ],
    map: ['cPc.rcMMMcP', '......MMM..', '.dPT^cMMMh.', '.c.S..MMM..', '.k......+~.', '.K.s.......', '.a......+~.', '...........'],
    light: [
      [3, 4, 'lamp'],
      [5, 5, 'lamp'],
      [10, 6, 'lamp'],
      [2, 7, 'lamp'],
      [0, 3, 'lamp'],
      [6, 7, 'lamp'],
      [9, 5, 'signal'],
      [2, 1, 'lamp'],
      [8, 6, 'lamp']
    ],
    add: [
      [8, 5, 'fatak'],
      [8, 7, 'fatak'],
      [4, 7, 'jump'],
      [6, 7, 'boost'],
      [3, 1, 'rainbow'],
      [0, 5, 'gatehouse'],
      [5, 6, 'music', 0],
      [4, 6, 'music', 2],
      [3, 6, 'music', 4]
    ],
    trains: [
      ['chomp', 5, 7, 3],
      ['toot', 2, 1, 1],
      ['moo', 5, 6, 3]
    ],
    hats: ['cowboy', 'cowboy', 'none']
  },
  candy: {
    n: 'Candy land',
    base: 'candy',
    sign: 'SWEET EXPRESS',
    tracks: [[rect(0, 0, 5, 4), 'rainbow'], [rect(3, 2, 10, 7)], [rect(6, 4, 9, 6), 'sky']],
    map: ['......LMMML', '.LCmL.xMMMB', '.fG....MMM.', '.mL.d.sLhL.', '...........', 'L~L.LW.Sy..', 'h~D.uL.....', 'L~L........'],
    light: [
      [4, 7, 'fairy'],
      [8, 7, 'fairy'],
      [10, 5, 'lamp'],
      [2, 4, 'lamp'],
      [0, 2, 'lamp'],
      [7, 6, 'lamp'],
      [3, 5, 'lamp'],
      [6, 3, 'lamp']
    ],
    add: [
      [6, 7, 'rainbow'],
      [10, 4, 'boost'],
      [3, 6, 'music', 0],
      [0, 1, 'sparkle'],
      [2, 0, 'jump'],
      [8, 7, 'confetti']
    ],
    trains: [
      ['sprinkle', 5, 7, 1],
      ['quack', 1, 4, 3],
      ['bubbles', 8, 6, 3]
    ],
    hats: ['crown', 'party', 'propeller']
  }
};
const newTrain = (k, o = {}) => ({
  k,
  b: k,
  c: '',
  c2: '',
  wc: '',
  hat: 'none',
  eye: '',
  face: '',
  front: '',
  st: '',
  name: '',
  pow: '',
  smoke: LOCOS[k].smoke,
  horn: LOCOS[k].horn,
  w: LOCOS[k].wag.map(w => ({ k: w, c: '' })),
  ...o
});
// trains come when the board is ready; until then they are kept in a list, so that saving does not lose them
let waiting = [];
function sendTrains(q, L) {
  waiting = L.map(l => l[0]);
  L.forEach(l =>
    q.push(() => {
      waiting = waiting.filter(d => d != l[0]);
      addTrain(...l);
    })
  );
}
function openSet(id, sweep = 1) {
  const s = SETS[id];
  waiting = [];
  dropTrains();
  clearBoard(s.map[0].length, s.map.length);
  base = s.base;
  sign = s.sign;
  coasterCar = s.car || 'dragon';
  kstyle = { ...KPLAIN, ...s.look };
  s.map.forEach((row, z) =>
    [...row].forEach((q, x) => {
      const c = cells[at(x, z)];
      if (q == '~' || q == 'o' || q == 'D') {
        c.g = 1;
        c.o = q == 'o' ? 'boat' : q == 'D' ? 'duckpond' : '';
      } else if (/[0-9=|&%@!*$]/.test(q)) {
        c.g = 4;
        c.o = KEY[q] || '';
      } else if (q == 'M') c.g = 3;
      else if (q == '^') c.g = 2;
      else if (KEY[q]) c.o = KEY[q];
      c.v = c.o ? (x * 7 + z * 3) % 5 : 0;
    })
  );
  s.tracks.forEach(t => lay(...t));
  (s.links || []).forEach(([x, z, u, w]) => join(at(x, z), at(u, w)));
  (s.up || []).forEach(([x, z, h]) => (cells[at(x, z)].h = h));
  (s.over || []).forEach(([x, z]) => overUnder(at(x, z)));
  heights();
  s.light.forEach(([x, z, l]) => (cells[at(x, z)].l = l));
  s.add.forEach(([x, z, a, v = 0]) => {
    const i = at(x, z);
    if (fits(i, a)) {
      cells[i].a = a;
      cells[i].v = v;
    }
  });
  (s.bridge || []).forEach(([x, z, v]) => (cells[at(x, z)].v = v));
  const K = s.coaster || [];
  K.forEach(([x, z, h, q = 0], n) => {
    const [u, w] = K[(n + 1) % K.length];
    kjoin(at(x, z), at(u, w));
    Object.assign(cells[at(x, z)], { kh: h, ks: q });
  });
  if (s.magic) {
    hillGrid();
    magicCoaster();
  }
  const go = q =>
    sendTrains(
      q,
      s.trains.map(([k, x, z, d], i) => [newTrain(k, { hat: (s.hats || [])[i] || 'none' }), at(x, z), d])
    );
  later.length = 0;
  waiting = s.trains.map(([k], i) => newTrain(k, { hat: (s.hats || [])[i] || 'none' }));
  refresh([], { then: go });
  if (!sweep) flushNow();
  setLand(base, 1);
}
function openEmpty() {
  const keep = trains.map(t => t.d).concat(waiting);
  dropTrains();
  clearBoard(max(W, 26), max(H, 18));
  later.length = 0;
  refresh([], {
    then: q =>
      sendTrains(
        q,
        keep.map(d => [d])
      )
  });
  waiting = keep;
}
// another season or land under the same railway
function setLand(b, only) {
  base = b;
  paintSky();
  if (!only) refresh([], {});
}
// A different set every time. WISH says what it should have: a sea with a city and trains under water, a big city, mountains, a river, a roller coaster
const WISH = { sea: 1, city: 1, hill: 1, coaster: 1, river: 1, wild: 1, trains: 5 };
function openRandom(o = WISH) {
  const pick = v => v[(random() * v.length) | 0],
    num = (a, b) => a + ((random() * (b - a + 1)) | 0),
    ids = Object.keys(BASES),
    w = max(W, o.sea || o.city ? 20 : 14),
    h = max(H, o.sea || o.city ? 14 : 10);
  dropTrains();
  clearBoard(w, h);
  base = pick(ids);
  if (o.sea && ['candy', 'space'].includes(base) && random() < 0.5) base = 'summer';
  sign = pick(
    o.sea
      ? ['SEA EXPRESS', 'CITY UNDER THE SEA', 'DEEP BLUE LINE', 'WHALE RAILWAY']
      : o.city
        ? ['CITY METRO', 'BIG CITY LINE', 'ALL ABOARD']
        : ['ALL ABOARD', 'HAPPY RAILWAY', 'SUPER EXPRESS', 'FUN TRAINS', 'CHUK CHUK RAIL']
  );
  coasterCar = pick(Object.keys(CARS));
  kstyle = { ...KPLAIN, k: pick(Object.keys(KSTYLES)), legs: pick(['', '', 'wood', 'air']) };
  const L = [],
    G = (x, z) => {
      const i = at(x, z);
      return i < 0 ? -1 : cells[i].g;
    },
    P0 = rect(0, 0, 1, 1),
    isSea = i => i >= 0 && cells[i].g == 4;
  // the sea lies at the front, so that you can look into it
  let sea = null;
  if (o.sea) {
    const sw = round(w * (0.5 + random() * 0.3)),
      sh = round(h * (0.46 + random() * 0.12)),
      x0 = pick([0, w - sw, (w - sw) >> 1]);
    sea = [x0, h - sh, x0 + sw - 1, h - 1];
    for (let z = sea[1]; z <= sea[3]; z++) for (let x = sea[0]; x <= sea[2]; x++) cells[at(x, z)].g = 4;
    for (let x = sea[0]; x <= sea[2]; x++) if (random() < 0.3 && z2(x)) cells[at(x, sea[1])].g = 0;
  }
  function z2(x) {
    return x > sea[0] && x < sea[2];
  }
  const put = (r, tc, h0) => {
      const P = rect(...r);
      lay(P, tc);
      if (h0) P.forEach(q => (cells[at(...q)].h = h0));
      L.push(r);
    },
    tint = () => (random() < 0.25 ? pick(['rainbow', 'sky', 'orange', 'purple', 'lime']) : '');
  if (sea) {
    // one line dives from the shore, and one runs round on the sea floor
    const [a, b, c, d] = sea,
      zTop = max(0, b - num(2, 3));
    if (c - a > 8) {
      const x0 = a + num(1, 2),
        x1 = c - num(1, 2),
        z1 = d - (d - b > 6 ? 4 : d - b > 4 ? 3 : 1),
        P = rect(x0, zTop, x1, z1);
      put([x0, zTop, x1, z1], tint());
      P.forEach(q => {
        const i = at(...q),
          n = q[1] - b;
        if (isSea(i)) cells[i].h = n < 1 ? 0 : n == 1 ? -2 : -3;
      });
      for (let g = 0; g < 9; g++)
        P.forEach(q => {
          const i = at(...q);
          if (cells[i].h < lowest(i)) cells[i].h = lowest(i);
        });
      settle();
      if (d - z1 > 1) put([a + 1, z1 + 2, c - 1, d], pick(['rainbow', 'yellow', '']), -3);
    }
  }
  const n = round((w * h - (sea ? (sea[2] - sea[0] + 1) * (sea[3] - sea[1] + 1) : 0)) / 38) + L.length;
  for (let tries = 0; tries < 900 && L.length < n; tries++) {
    const x = (random() * (w - 3)) | 0,
      z = (random() * (h - 3)) | 0,
      r = [x, z, min(w - 1, x + 3 + ((random() * 6) | 0)), min(h - 1, z + 2 + ((random() * 5) | 0))];
    if (r[2] - r[0] < 3 || r[3] - r[1] < 2) continue;
    const P = rect(...r),
      corner = q => (q[0] == r[0] || q[0] == r[2]) && (q[1] == r[1] || q[1] == r[3]);
    if (
      P.some(q => {
        const c = cells[at(...q)];
        return c.g == 4 || c.h;
      })
    )
      continue;
    const ok = P.every(q => {
      const c = cells[at(...q)];
      return !c.t || (!corner(q) && isStraight(c.t) && c.t != (q[1] == r[1] || q[1] == r[3] ? 10 : 5));
    });
    const hits = P.filter(q => cells[at(...q)].t).length;
    if (!ok || hits > 4 || (L.length && !hits && random() < 0.7)) continue;
    put(r, tint());
  }
  if (o.hill) {
    const m = L.find(r => !sea || (r[1] < sea[1] && G(r[0], r[1]) == 0)) || L[0],
      big = w > 24 ? 4 : w > 16 ? 3 : 2;
    for (let z = m[1] - 1; z <= m[1] + big; z++)
      for (let x = m[0] - 1; x <= m[0] + big; x++) {
        const i = at(x, z);
        if (i >= 0 && cells[i].g != 4 && !cells[i].h) cells[i].g = 3;
      }
    const inside = cells.findIndex(c => isHill(c) && isStraight(c.t));
    if (inside >= 0 && random() < 0.7) overUnder(inside);
  }
  if (o.river) {
    let x = 3 + ((random() * (w - 6)) | 0);
    for (let z = 0; z < h; z++) {
      const c = cells[at(x, z)];
      if (c.g == 4) break;
      if (c.g < 2 && c.t != 15) c.g = 1;
      if (random() < 0.35 && z < h - 1) {
        const y = clamp(x + (random() < 0.5 ? -1 : 1), 0, w - 1);
        if (cells[at(y, z)].g < 2) {
          cells[at(y, z)].g = 1;
          x = y;
        }
      }
    }
  }
  heights();
  const T = {
      grass:
        'pine,pine,tree,tree,house,house,flats,barn,mill,animals,flowers,mushroom,shop,castle,balloon,camp,pond,cricket,picnic,play,tea,walkers,fans,falls,goats,fountain,pool,robot,school,turbine,aquarium',
      snow: 'pine,pine,pine,house,house,snowman,xmas,castle,camp,shop,lighthouse,band,walkers,pond,goats,turbine,aquarium,palace',
      sand: 'cactus,cactus,palm,palm,dino,rocket,camp,house,shop,balloon,tea,cricket,pond,volcano,palace,market,elephant,airfield',
      candy: 'lolly,lolly,lolly,mushroom,castle,shop,house,dino,flowers,ferris,band,play,fountain,pool,robot,palace',
      moon: 'rocket,mushroom,dino,party,balloon,lolly,band,flats,cactus,pond,volcano,robot,tower,airfield'
    }[BASES[base].kind].split(','),
    WILD = 'jungle,jungle,deer,tigers,elephant,jungle,camp,goats,pond'.split(','),
    once = {};
  let st = 0;
  // a block of streets with towers
  let town = null;
  if (o.city) {
    let best = null;
    for (let k = 0; k < 60; k++) {
      const a = num(6, 9),
        b = num(5, 7),
        x = (random() * (w - a)) | 0,
        z = (random() * (h - b)) | 0;
      let f = 0;
      for (let v = z; v < z + b; v++)
        for (let u = x; u < x + a; u++) {
          const c = cells[at(u, v)];
          f += c.g ? -3 : c.t ? -0.4 : 1;
        }
      if (!best || f > best.f) best = { f, x, z, a, b };
    }
    town = best;
    const { x, z, a, b } = best;
    for (let v = z; v < z + b; v++)
      for (let u = x; u < x + a; u++) {
        const i = at(u, v),
          c = cells[i],
          road = (u - x) % 3 == 1 || (v - z) % 3 == 1;
        if (c.g || c.t) {
          if (road && c.t && fits(i, 'fatak') && servedBy(i) === undefined) c.want = 1;
          continue;
        }
        c.o = road
          ? 'road'
          : pick(['tower', 'tower', 'flats', 'flats', 'shop', 'school', 'market', 'fountain', 'house', 'pool', 'palace', 'aquarium']);
        if (/school|market|fountain|pool|palace|aquarium/.test(c.o)) {
          if (once[c.o]) c.o = pick(['tower', 'flats']);
          else once[c.o] = 1;
        }
        c.v = (random() * 8) | 0;
        if (road && random() < 0.16) c.l = 'lamp';
      }
    cells.forEach((c, i) => {
      if (!c.want) return;
      delete c.want;
      const n = (c.t == 10 ? [0, 2] : [1, 3]).map(q => nb(i, q));
      if (n.every(j => j >= 0 && cells[j].o == 'road')) c.a = 'fatak';
    });
  }
  // a city on the sea floor
  const D = [
    'bubble',
    'bubble',
    'seatower',
    'seatower',
    'seapark',
    'seacastle',
    'seafarm',
    'seadock',
    'clam',
    'statue',
    'vent',
    'jelly',
    'coral',
    'kelp',
    'ruins',
    'wreck',
    'chest'
  ];
  const wildX = random() < 0.5 ? 0 : w - 1;
  cells.forEach((c, i) => {
    if (!c.t && !c.o) c.v = (random() * 8) | 0;
    if (c.g == 4) {
      if (c.t) return;
      const shore = [0, 1, 2, 3].some(d => {
        const j = nb(i, d);
        return j >= 0 && cells[j].g != 4;
      });
      c.o = shore ? (random() < 0.3 ? pick(['pier', 'boat', 'boat']) : '') : random() < (o.city ? 0.66 : 0.4) ? pick(D) : '';
      if (c.o == 'pier' && (nb(i, 0) < 0 || cells[nb(i, 0)].g == 4)) c.o = 'boat';
      return;
    }
    if (c.g == 1 && !c.t && random() < 0.4) c.o = pick(['boat', 'duckpond']);
    if (c.t) {
      if (random() < 0.24 && !isHill(c)) c.l = pick(['lamp', 'lamp', 'signal']);
      const a = pick(Object.keys(ADDONS));
      if (!c.a && random() < 0.14 && a != 'turn' && a != 'stop' && a != 'whistle' && a != 'fatak' && fits(i, a)) {
        c.a = a;
        c.v = (random() * 8) | 0;
      }
      return;
    }
    if (c.g || c.o) return;
    if (
      st < (w * h) / 110 &&
      [0, 1, 2, 3].some(d => {
        const j = nb(i, d);
        return j >= 0 && cells[j].t == (d % 2 ? 5 : 10) && !cells[j].g && !cells[j].h && !hilly[j] && !cells[j].a;
      }) &&
      random() < 0.2
    ) {
      c.o = 'station';
      st++;
      return;
    }
    let q = pick(o.wild && BASES[base].kind == 'grass' && abs((i % w) - wildX) < w * 0.3 ? WILD : T);
    if (
      /castle|dino|rocket|ferris|mill|xmas|lighthouse|balloon|cricket|band|play|tea|fans|walkers|volcano|falls|goats|fountain|pool|robot|school|turbine|aquarium|palace|market|airfield|tower|elephant|tigers/.test(
        q
      )
    ) {
      if (once[q]) q = T[0];
      once[q] = 1;
    }
    c.o = q;
    if (random() < 0.16) c.l = 'lamp';
  });
  // now and then a road with a fatak
  if (!cells.some(c => c.a == 'fatak'))
    for (const i of cells.map((c, i) => i).sort(() => random() - 0.5)) {
      const c = cells[i];
      if (!fits(i, 'fatak') || c.a || servedBy(i) !== undefined) continue;
      const d = c.t == 10 ? [0, 2] : [1, 3],
        n = d.map(q => nb(i, q));
      if (n.every(j => j >= 0 && !cells[j].t && !cells[j].g && cells[j].o != 'station')) {
        c.a = 'fatak';
        c.l = '';
        n.forEach(j => {
          cells[j].o = 'road';
          cells[j].l = '';
        });
        break;
      }
    }
  settle();
  heights();
  hillGrid();
  if (o.coaster) magicCoaster();
  const K = Object.keys(LOCOS).sort(() => random() - 0.5);
  paintSky();
  later.length = 0;
  const N = L.slice(0, clamp(o.trains, 1, LAMPS)).map((r, i) => [
    newTrain(K[i % K.length], { hat: random() < 0.4 ? pick(Object.keys(HATS)) : 'none' }),
    at(r[0] + 1, r[3]),
    1
  ]);
  waiting = N.map(n => n[0]);
  refresh([], { then: q => sendTrains(q, N) });
}
// saved games and shared codes: only known values get in
const FIELDS = ['t', 'g', 'o', 'l', 'a', 'r', 'v', 'tc', 'oc', 'gc', 'h', 'k', 'kh', 'ks', 'kc'];
const pack = () => ({
  v: 4,
  w: W,
  h: H,
  base,
  sign,
  night: goalNight,
  cc: coasterCar,
  cs: kstyle,
  c: cells.map(c => {
    const q = FIELDS.map(f => c[f] || 0);
    while (q.length && !q[q.length - 1]) q.pop();
    if (c.f || c.b) {
      while (q.length < FIELDS.length) q.push(0);
      q.push(c.f ? packF(c.f) : 0, c.wt | 0, c.b ? packB(c.b) : 0);
    }
    return q;
  }),
  fc: frees.length ? frees : undefined,
  t: trains.map(t => t.d).concat(waiting)
});
const paintOk = p => (PAINTS.includes(p) ? p : '');
function readCells(s) {
  const a = s.c.map(q => {
    const c = newCell();
    if (!Array.isArray(q)) return c;
    c.t = q[0] & 15;
    c.g = clamp(q[1] | 0, 0, 5);
    if (c.g == 5) {
      c.f = readF(q[15]);
      c.wt = q[16] ? 1 : 0;
    }
    c.b = readB(q[17]);
    c.o = Object.hasOwn(THINGS, q[2]) ? q[2] : '';
    c.l = Object.hasOwn(LIGHTS, q[3]) ? q[3] : '';
    c.a = Object.hasOwn(ADDONS, q[4]) ? q[4] : '';
    c.r = q[5] & 3;
    c.v = q[6] & 31;
    c.tc = paintOk(q[7]);
    c.oc = paintOk(q[8]);
    c.gc = paintOk(q[9]);
    c.h = clamp(q[10] | 0, -8, HIGH);
    c.k = q[11] & 15;
    c.kh = clamp(q[12] | 0, KLOW, KHIGH);
    c.ks = clamp(q[13] | 0, 0, KBITS.length - 1);
    c.kc = paintOk(q[14]);
    return c;
  });
  return a;
}
function tidyAll() {
  cells.forEach((c, i) => {
    for (const d of sides(c.t)) {
      const j = nb(i, d);
      if (j < 0 || !((cells[j].t >> opp(d)) & 1)) c.t &= ~(1 << d);
    }
    for (const d of sides(c.k)) {
      const j = nb(i, d);
      if (j < 0 || !((cells[j].k >> opp(d)) & 1)) c.k &= ~(1 << d);
    }
  });
  cells.forEach((c, i) => tidy(i));
}
const one = (T, v, d = '') => (Object.hasOwn(T, v) ? v : d);
const readTrain = d =>
  d && Object.hasOwn(LOCOS, d.k)
    ? newTrain(d.k, {
        b: one(LOCOS, d.b, d.k),
        c: paintOk(d.c),
        c2: paintOk(d.c2),
        wc: paintOk(d.wc),
        hat: one(HATS, d.hat, 'none'),
        eye: one(GLASSES, d.eye),
        face: one(FACES, d.face),
        front: one(FRONTS, d.front),
        st: one(STICKERS, d.st),
        name: plateText(d.name),
        pow: one(POWERS, d.pow),
        smoke: one(SMOKES, d.smoke, 'cloud'),
        horn: one(HORNS, d.horn, LOCOS[d.k].horn),
        w: (Array.isArray(d.w) ? d.w : [])
          .slice(0, 5)
          .filter(w => w && Object.hasOwn(WAGONS, w.k))
          .map(w => ({ k: w.k, c: paintOk(w.c) }))
      })
    : null;
const sound_ = s =>
  s &&
  [1, 2, 3, 4].includes(s.v) &&
  Array.isArray(s.c) &&
  s.c.length == (s.w | 0) * (s.h | 0) &&
  s.w >= 5 &&
  s.w <= 36 &&
  s.h >= 5 &&
  s.h <= 26;
function unpack(s, sweep) {
  if (!sound_(s)) return false;
  dropTrains();
  clearBoard(s.w | 0, s.h | 0);
  base = Object.hasOwn(BASES, s.base) ? s.base : 'summer';
  sign = String(s.sign || '').slice(0, 22);
  cells = readCells(s);
  coasterCar = one(CARS, s.cc, 'dragon');
  kstyle = readStyle(s.cs);
  frees = readFrees(s.fc);
  tidyAll();
  paintSky();
  setNight(s.night || 0);
  const T = (Array.isArray(s.t) ? s.t : []).slice(0, LAMPS).map(readTrain).filter(Boolean),
    go = q =>
      sendTrains(
        q,
        T.map(d => [d])
      );
  later.length = 0;
  waiting = T;
  refresh([], { then: go });
  if (!sweep) flushNow();
  return true;
}
// undo and redo: put the board back but leave the trains where they are if they did not change
function putBack(s) {
  if (s.w != W || s.h != H) return unpack(s);
  later.length = 0;
  cells = readCells(s);
  base = s.base;
  sign = s.sign;
  const newCar = coasterCar != s.cc;
  coasterCar = one(CARS, s.cc, 'dragon');
  kstyle = readStyle(s.cs);
  frees = readFrees(s.fc);
  paintSky();
  const T = s.t.map(readTrain).filter(Boolean);
  [...trains].forEach(t => {
    if (!T.some(d => d.k == t.d.k)) dropTrain(t);
  });
  refresh([], {});
  T.forEach(d => {
    const t = trains.find(t => t.d.k == d.k);
    if (!t) addTrain(d);
    else if (JSON.stringify(t.d) != JSON.stringify(d)) {
      t.d = d;
      t.show = min(t.show, d.w.length);
      t.build();
      t.check();
    }
  });
  if (newCar) coasters.forEach(c => c.makeCars());
  return true;
}
function resize(w, h) {
  // keep what is on the board, in the middle
  const old = cells,
    ow = W,
    oh = H,
    dx = floor((w - ow) / 2),
    dz = floor((h - oh) / 2),
    fc = frees,
    keep = trains.map(t => t.d).concat(waiting);
  dropTrains();
  clearBoard(w, h);
  later.length = 0;
  waiting = keep;
  old.forEach((c, i) => {
    const j = at((i % ow) + dx, floor(i / ow) + dz);
    if (j >= 0) cells[j] = c;
  });
  frees = fc.map(q => ({ ...q, x: q.x + (dx - (w - ow) / 2) * S, z: q.z + (dz - (h - oh) / 2) * S }));
  tidyAll();
  refresh([], {
    then: q =>
      sendTrains(
        q,
        keep.map(d => [d])
      )
  });
}
