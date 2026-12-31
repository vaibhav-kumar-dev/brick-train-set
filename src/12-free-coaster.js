/* ===== The free roller coaster: not from square to square, but wherever you steer it in space =====
   It is a string of short pieces. Every piece is two studs long and may turn left or right, bend up or down and tilt,
   seen from the seat, so loops, corkscrews, spirals and dives into the ground all come from the same few moves. */
const FS = 2,
  FSUB = 5,
  FTURN = PI / 10,
  FROLL = PI / 6,
  FBITS = [0, 3, 4, 5, 6];
let frees = [];
const codeOf = (t, p, r, f = 0) => String.fromCharCode(40 + (t + 1) + 3 * (p + 1) + 9 * (r + 1) + 27 * f),
  readCode = c => {
    const n = c.charCodeAt(0) - 40;
    return [(n % 3) - 1, (floor(n / 3) % 3) - 1, (floor(n / 9) % 3) - 1, floor(n / 27)];
  };
const readFrees = L =>
  (Array.isArray(L) ? L : [])
    .slice(0, 8)
    .filter(
      q =>
        q &&
        [q.x, q.y, q.z, q.a].every(Number.isFinite) &&
        typeof q.s == 'string' &&
        q.s.length > 3 &&
        q.s.length <= 2400 &&
        [...q.s].every(c => {
          const n = c.charCodeAt(0) - 40;
          return n >= 0 && n < 135;
        })
    )
    .map(q => ({
      x: clamp(q.x, -400, 400),
      y: clamp(q.y, -30, 200),
      z: clamp(q.z, -400, 400),
      a: (((q.a | 0) % 16) + 16) % 16,
      s: q.s,
      shut: q.shut ? 1 : 0,
      c: BRICKC.includes(q.c) ? q.c : ''
    }));
const turn3 = (A, B, t) => {
    const c = cos(t),
      s = sin(t);
    for (let i = 0; i < 3; i++) {
      const a = A[i],
        b = B[i];
      A[i] = a * c + b * s;
      B[i] = b * c - a * s;
    }
  },
  unit3 = v => {
    const l = hypot(...v) || 1;
    v[0] /= l;
    v[1] /= l;
    v[2] /= l;
    return v;
  },
  cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
// where a coaster starts: F forward, L left, U up, roll how often it was tilted
const freeStart = q => {
  const h = (q.a * PI) / 8;
  return { p: [q.x, q.y, q.z], F: [sin(h), 0, cos(h)], L: [cos(h), 0, -sin(h)], U: [0, 1, 0], roll: 0 };
};
// go on by one piece; put(point, left, up, turn) is called for every place on the way
function freeMove(e, code, put) {
  const [t, p, r] = readCode(code),
    n = FSUB,
    d = FS / n,
    upright = !e.roll && e.U[1] > 0.3,
    a = (t * FTURN) / n / 2,
    b = (p * FTURN) / n / 2,
    g = (r * FROLL) / n / 2,
    bend = () => {
      if (a) {
        if (upright) {
          const c = cos(a),
            s = sin(a);
          for (const v of [e.F, e.L, e.U]) {
            const x = v[0],
              z = v[2];
            v[0] = x * c + z * s;
            v[2] = z * c - x * s;
          }
        } else turn3(e.F, e.L, a);
      }
      if (b) turn3(e.F, e.U, b);
      if (g) turn3(e.U, e.L, g);
    };
  for (let i = 0; i < n; i++) {
    if (put) put([...e.p], [...e.L], [...e.U], upright ? t : 0);
    bend();
    for (let j = 0; j < 3; j++) e.p[j] += e.F[j] * d;
    bend();
  }
  unit3(e.F);
  const h = dot3(e.U, e.F);
  e.U = unit3(e.U.map((v, i) => v - e.F[i] * h));
  e.L = cross3(e.U, e.F);
  if (r) e.roll = (e.roll + r + 120) % 12;
  return e;
}
// the curve that brings the end back to the start
function freeRing(E, S0) {
  const d = [0, 1, 2].map(i => S0.p[i] - E.p[i]),
    dist = hypot(...d),
    at = (k, t) => {
      const t2 = t * t,
        t3 = t2 * t,
        a = 2 * t3 - 3 * t2 + 1,
        b = t3 - 2 * t2 + t,
        c = 3 * t2 - 2 * t3,
        e = t3 - t2;
      return [0, 1, 2].map(i => a * E.p[i] + b * E.F[i] * k + c * S0.p[i] + e * S0.F[i] * k);
    };
  let best = null;
  for (const m of [0.8, 1.1, 1.5, 2, 2.7, 3.6]) {
    const k = max(6, dist * m),
      n = 48,
      Q = Array.from({ length: n + 1 }, (_, i) => at(k, i / n));
    let sharp = 0,
      low = 99,
      len = 0;
    for (let i = 1; i < n; i++) {
      const u = [0, 1, 2].map(j => Q[i][j] - Q[i - 1][j]),
        v = [0, 1, 2].map(j => Q[i + 1][j] - Q[i][j]),
        a = hypot(...u),
        b = hypot(...v);
      len += a;
      sharp = max(sharp, Math.acos(clamp(dot3(u, v) / (a * b || 1), -1, 1)) / ((a + b) / 2 || 1));
      low = min(low, Q[i][1]);
    }
    const cost = sharp * 30 + len * 0.05 + max(0, 1.4 - low) * 9;
    if (!best || cost < best.cost) best = { cost, k, len };
  }
  const n = max(4, round(best.len / 0.4)),
    Q = Array.from({ length: n + 1 }, (_, i) => at(best.k, i / n)),
    out = [];
  let U = [...E.U],
    F = [...E.F];
  for (let i = 0; i < n; i++) {
    const G = unit3([0, 1, 2].map(j => Q[i + 1][j] - Q[max(0, i - 1)][j])),
      h = dot3(U, G);
    U = unit3(U.map((v, j) => v - G[j] * h));
    F = G;
    out.push([Q[i], U, F]);
  }
  const w = cross3(U, F),
    end = S0.U,
    twist = atan2(dot3(end, w), dot3(end, U));
  return out.map(([p, u, f], i) => {
    const L = cross3(u, f),
      V = [...u];
    turn3(V, L, twist * smooth(i / n));
    return [p, L, V];
  });
}
function freePath(q) {
  const e = freeStart(q),
    P = [],
    T = [],
    list = [];
  for (const c of q.s) {
    const f = readCode(c)[3],
      ks = FBITS[f];
    if (!list.length || list[list.length - 1].c.ks != ks) list.push({ i: -1, c: { ...newCell(), ks, kc: q.c || '' } });
    const n = list.length - 1;
    freeMove(e, c, (p, l, u, t) => {
      P.push([p, l, u, n]);
      T.push(t);
    });
  }
  const end = { p: [...e.p], F: [...e.F], L: [...e.L], U: [...e.U], roll: e.roll };
  if (q.shut) {
    const s0 = freeStart(q),
      n = list.push({ i: -1, c: { ...newCell(), kc: q.c || '' } }) - 1;
    for (const [p, l, u] of freeRing(e, s0)) {
      P.push([p, l, u, n]);
      T.push(0);
    }
  } else {
    P.push([[...e.p], [...e.L], [...e.U], list.length - 1]);
    T.push(0);
  }
  const lean = P.length > 30 ? blur(T, 6, !!q.shut) : T;
  return {
    list,
    end,
    P: P.map(([p, l, u, n], i) => {
      const b = lean[i] * 0.72;
      if (b) {
        l = [...l];
        u = [...u];
        turn3(u, l, b);
      }
      return [...p, ...l, ...u, n];
    })
  };
}
class FreeCoaster extends Coaster {
  constructor(q) {
    FreeCoaster.now = q;
    super([{ i: -1, c: newCell() }], !!q.shut);
  }
  lay() {
    this.q = this.q || FreeCoaster.now;
    this.free = true;
    this.pace = { calm: 0.68, wild: 1.32 }[kstyle.pace] || 1;
    const w = freePath(this.q);
    this.list = w.list;
    this.trace(w.P);
  }
}
// a stretch of rails while it is being built
function freeRails(P, list) {
  const C1 = Object.create(Coaster.prototype),
    n = P.length - 1,
    D = new Float32Array((n + 1) * 13);
  if (n < 1) return null;
  P.forEach((p, i) => {
    for (let j = 0; j < 9; j++) D[i * 13 + j] = p[j];
    const a = P[max(0, i - 1)],
      b = P[min(n, i + 1)],
      f = unit3([0, 1, 2].map(j => b[j] - a[j]));
    D[i * 13 + 9] = f[0];
    D[i * 13 + 10] = f[1];
    D[i * 13 + 11] = f[2];
    D[i * 13 + 12] = p[9];
  });
  const k = new Kit();
  Object.assign(C1, { list, shut: false, n, d: 0.4, len: n * 0.4, D });
  C1.build(k);
  return k.mesh();
}

/* Where a free coaster runs through land or bricks, its way is cut out. Flat land opens when the rails go below it. */
const carveLo = new Map(),
  carveHi = new Map(); // the lowest and highest level that is cut in or beside a column
function carveAlong(P, from = 0, cb) {
  const sign3 = (j, key) => {
      carveAt.set(j, ((carveAt.get(j) || 0) * 31 + (key % 9973)) | 0);
      if (cb) cb(j);
    },
    near = (gx, gz, l) => {
      const n = gz * W * 4 + gx,
        a = carveLo.get(n),
        b = carveHi.get(n);
      if (a == null || l < a) carveLo.set(n, l);
      if (b == null || l > b) carveHi.set(n, l);
    };
  for (let i = from; i < P.length; i += 2) {
    const p = P[i];
    for (const a of [-1.75, -0.6, 0.6, 1.75])
      for (const b of [-1.1, 0, 1.2, 2.4, 3.5]) {
        const x = p[0] + p[3] * a + p[6] * b,
          y = p[1] + p[4] * a + p[7] * b,
          z = p[2] + p[5] * a + p[8] * b,
          gx = gridX(x),
          gz = gridZ(z),
          l = floor(y / B);
        if (!onMap(gx, gz) || l < LOWEST - 2 || l > HIGHEST) continue;
        const j = homeOf(gx, gz),
          c = cells[j];
        if (!c.g && l < 0) makeOwn(j);
        if (!isHill(c) && !c.b) continue;
        const key = ckey(gx, l, gz);
        if (carve.has(key)) continue;
        carve.add(key);
        sign3(j, key);
        near(gx, gz, l);
        for (let d = 0; d < 4; d++) {
          const u = gx + DX[d],
            v = gz + DZ[d];
          if (!onMap(u, v)) continue;
          near(u, v, l);
          const k = homeOf(u, v);
          if (k != j) {
            if (!cells[k].g && l < 1) makeOwn(k);
            sign3(k, key);
          }
        }
      }
  }
}
function carvePlan() {
  const had = carve.size;
  carve.clear();
  carveAt.clear();
  carveLo.clear();
  carveHi.clear();
  if (frees.length)
    for (const q of frees) {
      const w = freePath(q);
      carveAlong(w.P);
    }
  return had || carve.size;
}
const freeLow = () => {
  let y = 0;
  for (const q of frees) for (const p of freePath(q).P) y = min(y, p[1] - 2.4);
  return y;
};
function freeAt(x, y) {
  const r = aim(x, y);
  let best = null,
    bd = 1.7;
  for (const c of coasters)
    if (c.free)
      for (let i = 0; i <= c.n; i += 2) {
        _v.set(c.D[i * 13], c.D[i * 13 + 1], c.D[i * 13 + 2]);
        const d = sqrt(r.distanceSqToPoint(_v)) - r.origin.distanceTo(_v) * 0.004;
        if (d < bd) {
          bd = d;
          best = c;
        }
      }
  return best;
}
