/* ===== Small helpers, colours and the board grid ===== */
const $ = s => document.querySelector(s);
const { PI, min, max, abs, sin, cos, hypot, atan2, floor, round, sqrt, random } = Math;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (dt, k) => 1 - Math.exp(-dt * k);
const smooth = t => t * t * (3 - 2 * t);
const rng = s => () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const SMALL = matchMedia('(pointer:coarse)').matches || innerWidth < 700; // phones and tablets get lighter shapes
const CALM = matchMedia('(prefers-reduced-motion:reduce)').matches;

// The board is a grid of squares. Every square is 8 studs wide and holds one track piece or one object.
const S = 8,
  R = S / 2,
  B = 1.2,
  LV = 2.4; // square size, curve radius, brick height, one step up for a track
const DX = [0, 1, 0, -1],
  DZ = [-1, 0, 1, 0]; // sides: 0 north, 1 east, 2 south, 3 west
const opp = d => (d + 2) % 4;
let W = 20,
  H = 14;
const at = (x, z) => (x < 0 || z < 0 || x >= W || z >= H ? -1 : z * W + x);
const nb = (i, d) => at((i % W) + DX[d], floor(i / W) + DZ[d]);
const cx = i => ((i % W) - (W - 1) / 2) * S;
const cz = i => (floor(i / W) - (H - 1) / 2) * S;

const C = {
  red: '#e5322d',
  orange: '#ff8a1f',
  yellow: '#ffc91f',
  lime: '#a4d42f',
  green: '#3fae49',
  deep: '#1f8040',
  teal: '#14b3ad',
  sky: '#4fc0f7',
  blue: '#1f6fe5',
  navy: '#25357a',
  purple: '#8b4fd8',
  pink: '#ff82b8',
  hot: '#f2408f',
  white: '#fdfcf7',
  cream: '#ffefc9',
  tan: '#e8c68d',
  brown: '#8f5631',
  dark: '#4b3328',
  grey: '#b3bbc6',
  slate: '#6f7a88',
  black: '#2b2e39',
  gold: '#f4b52f',
  steel: '#94a0b0',
  skin: '#ffd3a6'
};
const RAINBOW = ['red', 'orange', 'yellow', 'green', 'sky', 'purple'];
const PAINTS = ['red', 'orange', 'yellow', 'lime', 'green', 'teal', 'sky', 'blue', 'purple', 'pink', 'white', 'brown', 'black', 'rainbow'];
const linear = {};
const col = h => linear[h] || (linear[h] = (c => [c.r, c.g, c.b])(new THREE.Color(C[h] || h).convertSRGBToLinear()));
const mix = (a, b, t) => '#' + new THREE.Color(C[a] || a).lerp(new THREE.Color(C[b] || b), t).getHexString();

/* ===== The brick kit: every model on the page is put together from these shapes ===== */
const _m = new THREE.Matrix4(),
  _e = new THREE.Euler(),
  _q = new THREE.Quaternion(),
  _v = new THREE.Vector3(),
  _s = new THREE.Vector3(),
  UP = new THREE.Vector3(0, 1, 0);
const RND = SMALL ? 8 : 12; // how round a stud is

class Kit {
  // Layers: p plastic, w windows, b bulbs, t twinkling bulbs, g glass, q water
  constructor() {
    this.L = {};
    this.M = new THREE.Matrix4();
    this.ph = 0;
    this.use('p');
  }
  use(l) {
    this.l = l;
    this.a = this.L[l] || (this.L[l] = { p: [], n: [], c: [], f: [], x: [] });
    return this;
  }
  on(l, f) {
    const o = this.l;
    this.use(l);
    f();
    return this.use(o);
  }
  // run f with everything moved to x,y,z, turned by ry,rx,rz and scaled by s
  at(x, y, z, f, ry = 0, rx = 0, rz = 0, s = 1) {
    const m = this.M.clone();
    _m.compose(_v.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')), _s.set(s, s, s));
    this.M.multiply(_m);
    f();
    this.M.copy(m);
    return this;
  }
  v(x, y, z, a, b, c, k, sh = 1) {
    const e = this.M.elements,
      A = this.a,
      i = A.p.length / 3;
    A.p.push(e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]);
    const p = e[0] * a + e[4] * b + e[8] * c,
      q = e[1] * a + e[5] * b + e[9] * c,
      r = e[2] * a + e[6] * b + e[10] * c,
      l = hypot(p, q, r) || 1;
    A.n.push(p / l, q / l, r / l);
    A.c.push(k[0] * sh, k[1] * sh, k[2] * sh);
    A.f.push(this.ph);
    return i;
  }
  // flat polygon that faces n; k is an optional shade for each corner
  poly(P, n, c, k) {
    const [a, b, d] = P,
      ux = b[0] - a[0],
      uy = b[1] - a[1],
      uz = b[2] - a[2],
      wx = d[0] - a[0],
      wy = d[1] - a[1],
      wz = d[2] - a[2];
    const f = (uy * wz - uz * wy) * n[0] + (uz * wx - ux * wz) * n[1] + (ux * wy - uy * wx) * n[2] > 0;
    const s = P.map((q, i) => this.v(q[0], q[1], q[2], n[0], n[1], n[2], c, k ? k[i] : 1));
    for (let i = 1; i < s.length - 1; i++) this.a.x.push(s[0], f ? s[i] : s[i + 1], f ? s[i + 1] : s[i]);
  }
  // brick with soft edges: x,z is its middle, y its underside
  box(w, h, d, x, y, z, c, b = 0.07, under = 0) {
    c = col(c);
    b = min(b, w * 0.45, h * 0.8, d * 0.45);
    const X = w / 2,
      Z = d / 2,
      Y = h,
      i = X - b,
      j = Z - b,
      q = Y - b,
      lo = 0.84,
      sh = [lo, lo, 1, 1],
      P = (a, e, f) => [x + a, y + e, z + f];
    this.poly([P(-i, Y, -j), P(i, Y, -j), P(i, Y, j), P(-i, Y, j)], [0, 1, 0], c);
    if (SMALL)
      for (const s of [-1, 1]) {
        // lighter for phones: only the upper edges are soft
        this.poly([P(s * X, 0, -Z), P(s * X, 0, Z), P(s * X, q, Z), P(s * X, q, -Z)], [s, 0, 0], c, sh);
        this.poly([P(-X, 0, s * Z), P(X, 0, s * Z), P(X, q, s * Z), P(-X, q, s * Z)], [0, 0, s], c, sh);
        this.poly([P(s * X, q, -Z), P(s * X, q, Z), P(s * i, Y, j), P(s * i, Y, -j)], [s, 1, 0], c);
        this.poly([P(-X, q, s * Z), P(X, q, s * Z), P(i, Y, s * j), P(-i, Y, s * j)], [0, 1, s], c);
      }
    else {
      // every corner point belongs to one flat side only; the soft edges lie between them, so light runs round them like round real plastic
      const id = {},
        I = this.a.x,
        V = (s, a, t, up) => {
          const k = s + ',' + a + ',' + t + ',' + up;
          if (id[k] == null)
            id[k] =
              a == 1
                ? this.v(x + s * i, y + Y, z + t * j, 0, 1, 0, c)
                : a == 0
                  ? this.v(x + s * X, y + (up ? q : 0), z + t * j, s, 0, 0, c, up ? 1 : lo)
                  : this.v(x + s * i, y + (up ? q : 0), z + t * Z, 0, 0, t, c, up ? 1 : lo);
          return id[k];
        },
        quad = (a, b, d, e, f) => (f ? I.push(a, b, d, a, d, e) : I.push(a, d, b, a, e, d));
      quad(V(-1, 1, -1), V(1, 1, -1), V(1, 1, 1), V(-1, 1, 1), 0);
      for (const s of [-1, 1]) {
        quad(V(s, 0, -1), V(s, 0, 1), V(s, 0, 1, 1), V(s, 0, -1, 1), s < 0);
        quad(V(-1, 2, s), V(1, 2, s), V(1, 2, s, 1), V(-1, 2, s, 1), s > 0);
        quad(V(s, 0, -1, 1), V(s, 0, 1, 1), V(s, 1, 1), V(s, 1, -1), s < 0);
        quad(V(-1, 2, s, 1), V(1, 2, s, 1), V(1, 1, s), V(-1, 1, s), s > 0);
        for (const t of [-1, 1]) {
          quad(V(s, 0, t), V(s, 2, t), V(s, 2, t, 1), V(s, 0, t, 1), s * t < 0);
          if (s * t < 0) I.push(V(s, 0, t, 1), V(s, 2, t, 1), V(s, 1, t));
          else I.push(V(s, 0, t, 1), V(s, 1, t), V(s, 2, t, 1));
        }
      }
    }
    if (under) this.poly([P(-X, 0, -Z), P(X, 0, -Z), P(X, 0, Z), P(-X, 0, Z)], [0, -1, 0], c);
    return this;
  }
  // round shape turned on the y axis: P lists [radius, height] from bottom to top; c may be a list of colours to go round
  lathe(P, c, n = 14, soft = 0) {
    const cs = Array.isArray(c) ? c.map(col) : null,
      c0 = cs ? 0 : col(c),
      N = [],
      A = this.a;
    for (let j = 0; j < P.length - 1; j++) {
      const a = P[j + 1][1] - P[j][1],
        b = P[j][0] - P[j + 1][0],
        l = hypot(a, b) || 1;
      N.push([a / l, b / l]);
    }
    const nm = (j, e) => {
      const m = soft && N[j + (e ? 1 : -1)];
      if (!m) return N[j];
      const a = N[j][0] + m[0],
        b = N[j][1] + m[1],
        l = hypot(a, b) || 1;
      return [a / l, b / l];
    };
    for (let j = 0; j < P.length - 1; j++) {
      const [r0, y0] = P[j],
        [r1, y1] = P[j + 1],
        a = nm(j, 0),
        b = nm(j, 1);
      let o = 0;
      for (let i = 0; i <= n; i++) {
        const t = (i / n) * 2 * PI,
          s = sin(t),
          k = cos(t);
        if (cs) {
          if (i == n) break;
          const t2 = ((i + 1) / n) * 2 * PI,
            s2 = sin(t2),
            k2 = cos(t2),
            q = cs[i % cs.length];
          const g = this.v(r0 * k, y0, r0 * s, a[0] * k, a[1], a[0] * s, q),
            h = this.v(r0 * k2, y0, r0 * s2, a[0] * k2, a[1], a[0] * s2, q);
          const u = this.v(r1 * k2, y1, r1 * s2, b[0] * k2, b[1], b[0] * s2, q),
            w = this.v(r1 * k, y1, r1 * s, b[0] * k, b[1], b[0] * s, q);
          if (r0) A.x.push(g, w, h);
          if (r1) A.x.push(h, w, u);
        } else {
          const g = this.v(r0 * k, y0, r0 * s, a[0] * k, a[1], a[0] * s, c0),
            w = this.v(r1 * k, y1, r1 * s, b[0] * k, b[1], b[0] * s, c0);
          if (i) {
            if (r0) A.x.push(o, o + 1, g);
            if (r1) A.x.push(g, o + 1, w);
          }
          o = g;
        }
      }
    }
    return this;
  }
  cyl(r, h, x, y, z, c, { t = r, n = 14, b = 0.06 } = {}) {
    return this.at(x, y, z, () =>
      this.lathe(
        [
          [r, 0],
          [t, h - b],
          [max(t - b, 0), h],
          [0, h]
        ],
        c,
        n
      )
    );
  }
  // the same, lying along z (boilers, tanks, logs)
  tube(r, l, x, y, z, c, { t = r, n = 18, b = 0.1, end } = {}) {
    return this.at(
      x,
      y,
      z,
      () => {
        this.lathe(
          [
            [r - b, 0],
            [r, b],
            [t, l - b],
            [t - b, l]
          ],
          c,
          n
        );
        this.lathe(
          [
            [t - b, l],
            [0, l]
          ],
          end || c,
          n
        );
        this.lathe(
          [
            [0, 0],
            [r - b, 0]
          ],
          end || c,
          n
        );
      },
      0,
      PI / 2
    );
  }
  stud(x, y, z, c, r = 0.3, h = 0.2) {
    if (this.I && (this.l == 'p' || this.l == 'd')) {
      const e = this.M.elements,
        a = r / 0.3,
        b = h / 0.2,
        k = col(c);
      this.I.push(
        e[0] * a,
        e[1] * a,
        e[2] * a,
        e[4] * b,
        e[5] * b,
        e[6] * b,
        e[8] * a,
        e[9] * a,
        e[10] * a,
        e[0] * x + e[4] * y + e[8] * z + e[12],
        e[1] * x + e[5] * y + e[9] * z + e[13],
        e[2] * x + e[6] * y + e[10] * z + e[14],
        k[0],
        k[1],
        k[2]
      );
      return this;
    }
    return this.at(x, y, z, () =>
      this.lathe(
        [
          [r, 0],
          [r, h],
          [0, h]
        ],
        c,
        RND
      )
    );
  }
  studs(nx, nz, x, y, z, c, r, h) {
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) this.stud(x + i - (nx - 1) / 2, y, z + j - (nz - 1) / 2, c, r, h);
    return this;
  }
  // soft body with half sizes a,b,d: e and f go from 1 (egg) to .3 (rounded box); cut paints everything below a height
  blob(a, b, d, x, y, z, c, { e = 1, f = 1, n = SMALL ? 16 : 22, m = SMALL ? 10 : 14, cut } = {}) {
    const g = (v, p) => Math.sign(v) * abs(v) ** p,
      c0 = col(c),
      c1 = cut && col(cut[1]),
      A = this.a;
    for (let j = 0; j < m; j++) {
      const p = -PI / 2 + (PI * j) / m,
        q = p + PI / m,
        k = cut && sin((p + q) / 2) < cut[0] ? c1 : c0;
      let o;
      for (let i = 0; i <= n; i++) {
        const t = (i / n) * 2 * PI,
          ct = cos(t),
          st = sin(t);
        const V = w => {
          const cp = max(cos(w), 0),
            sp = sin(w),
            r = g(cp, e),
            rn = g(cp, 2 - e);
          return this.v(
            x + a * r * g(ct, f),
            y + b * g(sp, e),
            z + d * r * g(st, f),
            (rn * g(ct, 2 - f)) / a,
            g(sp, 2 - e) / b || 1e-6,
            (rn * g(st, 2 - f)) / d,
            k
          );
        };
        const u = V(p),
          w = V(q);
        if (i) {
          if (j) A.x.push(o, o + 1, u);
          if (j < m - 1) A.x.push(u, o + 1, w);
        }
        o = u;
      }
    }
    return this;
  }
  ball(r, x, y, z, c, n = 14) {
    return this.blob(r, r, r, x, y, z, c, { n, m: max(6, (n * 0.6) | 0) });
  }
  // slab bent round a circle on the ground, from angle a0 to a1
  arc(r0, r1, a0, a1, y0, y1, c, n = 12) {
    c = col(c);
    const P = (r, a, y) => [r * cos(a), y, r * sin(a)],
      lo = 0.84;
    for (let i = 0; i < n; i++) {
      const a = lerp(a0, a1, i / n),
        b = lerp(a0, a1, (i + 1) / n),
        m = (a + b) / 2,
        u = [cos(m), 0, sin(m)];
      this.poly([P(r0, a, y1), P(r1, a, y1), P(r1, b, y1), P(r0, b, y1)], [0, 1, 0], c);
      this.poly([P(r1, a, y0), P(r1, b, y0), P(r1, b, y1), P(r1, a, y1)], u, c, [lo, lo, 1, 1]);
      this.poly([P(r0, a, y0), P(r0, b, y0), P(r0, b, y1), P(r0, a, y1)], [-u[0], 0, -u[2]], c, [lo, lo, 1, 1]);
    }
    return this;
  }
  // outline drawn in x,y and pushed out by d along z
  ext(P, d, x, y, z, c, side) {
    let ar = 0;
    P.forEach((p, i) => {
      const q = P[(i + 1) % P.length];
      ar += p[0] * q[1] - q[0] * p[1];
    });
    if (ar < 0) P = [...P].reverse();
    const k = col(c),
      k2 = col(side || c),
      F = THREE.ShapeUtils.triangulateShape(
        P.map(p => new THREE.Vector2(p[0], p[1])),
        []
      );
    for (const s of [1, -1])
      for (const f of F)
        this.poly(
          f.map(i => [x + P[i][0], y + P[i][1], z + (s * d) / 2]),
          [0, 0, s],
          k
        );
    P.forEach((p, i) => {
      const q = P[(i + 1) % P.length];
      this.poly(
        [
          [x + p[0], y + p[1], z - d / 2],
          [x + q[0], y + q[1], z - d / 2],
          [x + q[0], y + q[1], z + d / 2],
          [x + p[0], y + p[1], z + d / 2]
        ],
        [q[1] - p[1], p[0] - q[0], 0],
        k2
      );
    });
    return this;
  }
  // ring that faces z
  ring(r, t, x, y, z, c, { a0 = 0, a1 = 2 * PI, n = 20, m = 8 } = {}) {
    const cs = Array.isArray(c) ? c.map(col) : [col(c)],
      A = this.a;
    for (let i = 0; i < n; i++) {
      const k = cs[i % cs.length],
        I = [];
      for (const u of [a0 + ((a1 - a0) * i) / n, a0 + ((a1 - a0) * (i + 1)) / n])
        for (let j = 0; j <= m; j++) {
          const w = (j / m) * 2 * PI,
            q = r + t * cos(w);
          I.push(this.v(x + q * cos(u), y + q * sin(u), z + t * sin(w), cos(w) * cos(u), cos(w) * sin(u), sin(w), k));
        }
      for (let j = 0; j < m; j++) {
        const a = I[j],
          b = I[j + 1],
          d = I[j + m + 1],
          e = I[j + m + 2];
        A.x.push(a, d, b, b, d, e);
      }
    }
    return this;
  }
  // straight stick between two points
  rod(p, q, r, c, n = 6) {
    const m = this.M.clone(),
      d = new THREE.Vector3(q[0] - p[0], q[1] - p[1], q[2] - p[2]),
      l = d.length() || 1e-3;
    _m.compose(_v.set(...p), _q.setFromUnitVectors(UP, d.multiplyScalar(1 / l)), _s.set(1, 1, 1));
    this.M.multiply(_m);
    this.lathe(
      [
        [r, 0],
        [r, l]
      ],
      c,
      n
    );
    this.M.copy(m);
    return this;
  }
  // strip along a way F (see way()), from s0 to s1 sideways and from y0 to y1 above it; y0 may be a function of the place
  strip(F, s0, s1, y0, y1, c, under) {
    c = col(c);
    const lo = 0.84,
      P = (o, s, y) => [o.x + o.dz * s, o.y + y, o.z - o.dx * s],
      Y = o => (typeof y0 == 'function' ? y0(o) - o.y : y0);
    for (let j = 0; j + 1 < F.length; j++) {
      const a = F[j],
        b = F[j + 1],
        g = (b.y - a.y) / (hypot(b.x - a.x, b.z - a.z) || 1),
        n = [-a.dx * g, 1, -a.dz * g],
        u = Y(a),
        w = Y(b);
      this.poly([P(a, s0, y1), P(a, s1, y1), P(b, s1, y1), P(b, s0, y1)], n, c);
      if (under)
        this.poly(
          [P(a, s0, u), P(a, s1, u), P(b, s1, w), P(b, s0, w)],
          n.map(v => -v),
          c
        );
      for (const [s, q] of [
        [s0, -1],
        [s1, 1]
      ])
        this.poly([P(a, s, u), P(b, s, w), P(b, s, y1), P(a, s, y1)], [a.dz * q, 0, -a.dx * q], c, [lo, lo, 1, 1]);
    }
    for (const [o, q] of [
      [F[0], -1],
      [F[F.length - 1], 1]
    ])
      this.poly([P(o, s0, Y(o)), P(o, s1, Y(o)), P(o, s1, y1), P(o, s0, y1)], [o.dx * q, 0, o.dz * q], c, [lo, lo, 1, 1]);
    return this;
  }
  // pipe through the points P ([x,y,z]) with radius r
  pipe(P, r, c, n = 6, shut) {
    const cs = Array.isArray(c) ? c.map(col) : [col(c)],
      N = P.length,
      A = this.a;
    let u = [0, 1, 0],
      I0 = null,
      F0;
    for (let i = 0; i < N; i++) {
      const p = P[i],
        a = P[shut ? (i + N - 1) % N : max(0, i - 1)],
        b = P[shut ? (i + 1) % N : min(N - 1, i + 1)];
      let t = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      const l = hypot(...t) || 1;
      t = t.map(v => v / l);
      if (!i && abs(t[1]) > 0.9) u = [1, 0, 0];
      const d = u[0] * t[0] + u[1] * t[1] + u[2] * t[2];
      u = u.map((v, j) => v - t[j] * d);
      const m = hypot(...u) || 1;
      u = u.map(v => v / m);
      const w = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]],
        k = cs[i % cs.length],
        I = [];
      for (let j = 0; j <= n; j++) {
        const q = (j / n) * 2 * PI,
          e = [0, 1, 2].map(h => u[h] * cos(q) + w[h] * sin(q));
        I.push(this.v(p[0] + e[0] * r, p[1] + e[1] * r, p[2] + e[2] * r, e[0], e[1], e[2], k));
      }
      const link = (X, Y) => {
        for (let j = 0; j < n; j++) A.x.push(X[j], X[j + 1], Y[j], Y[j], X[j + 1], Y[j + 1]);
      };
      if (I0) link(I0, I);
      else F0 = I;
      I0 = I;
      if (shut && i == N - 1) link(I, F0);
    }
    return this;
  }
  // the finished shapes as small arrays, moved to x,z; u,w is the square they belong to
  pack(x, z, u, w) {
    const out = {};
    for (const l in this.L) {
      const a = this.L[l],
        n = a.p.length / 3;
      if (!a.x.length) continue;
      const p = new Float32Array(a.p),
        N = new Int8Array(n * 4),
        c = new Uint16Array(n * 4),
        q = new Uint8Array(n * 4);
      for (let i = 0, j = 0, h = 0; i < n; i++, j += 3, h += 4) {
        p[j] += x;
        p[j + 2] += z;
        N[h] = a.n[j] * 127;
        N[h + 1] = a.n[j + 1] * 127;
        N[h + 2] = a.n[j + 2] * 127;
        c[h] = min(65535, a.c[j] * 65535);
        c[h + 1] = min(65535, a.c[j + 1] * 65535);
        c[h + 2] = min(65535, a.c[j + 2] * 65535);
        q[h] = u;
        q[h + 1] = w;
      }
      out[l] = { n, p, N, c, q, f: l == 't' ? new Float32Array(a.f) : null, x: n > 65535 ? new Uint32Array(a.x) : new Uint16Array(a.x) };
    }
    return out;
  }
  // turn the collected shapes into something the screen can draw
  mesh(shadow = true) {
    const g = new THREE.Group();
    for (const l in this.L) {
      const a = this.L[l];
      if (!a.x.length) continue;
      const b = new THREE.BufferGeometry(),
        F = (d, n) => new THREE.Float32BufferAttribute(d, n);
      b.setAttribute('position', F(a.p, 3));
      b.setAttribute('normal', F(a.n, 3));
      b.setAttribute('color', F(a.c, 3));
      if (l == 't') b.setAttribute('ph', F(a.f, 1));
      b.setIndex(a.x);
      const m = new THREE.Mesh(b, MAT[l]);
      dress(m, l, shadow);
      g.add(m);
    }
    return g;
  }
}
const CLEAR = 'gqsv',
  dress = (m, l, shadow = true) => {
    m.castShadow = shadow && !CLEAR.includes(l);
    m.receiveShadow = l != 'g' && l != 'v';
    if (l == 's') m.renderOrder = 1;
    if (l == 'g') m.renderOrder = 2;
    if (l == 'v') m.renderOrder = 3;
    return m;
  };
const trash = g =>
  g.traverse(o => {
    if (o.geometry && !o.geometry.keep) o.geometry.dispose();
  });

/* ===== Materials: shiny plastic that also knows about lamps at night, water and squares that bounce ===== */
const LAMPS = 8; // one headlight for each train
const popData = new Uint8Array(4),
  pops = new THREE.DataTexture(popData, 1, 1, THREE.RGBAFormat);
const U = {
  uNight: { value: 0 },
  uTime: { value: 0 },
  uLamp: { value: null },
  uSize: { value: new THREE.Vector2(104, 80) },
  uPop: { value: pops },
  uGrid: { value: new THREE.Vector2(1, 1) },
  uSea: { value: new THREE.Color('#0b6fb4') },
  uUnder: { value: 0 },
  uDeep: { value: 0 },
  uHaze: { value: new THREE.Color('#cfe8ff') },
  uFar: { value: 0 },
  uCave: { value: 0 },
  uHead: { value: Array.from({ length: LAMPS }, () => new THREE.Vector4()) },
  uDir: { value: Array.from({ length: LAMPS }, () => new THREE.Vector4()) }
};
// Kinds: p plastic, w windows, b bulbs, t twinkling bulbs, q river bricks, s sea plates, i studs on the board, d the tray (water never tints it)
function plastic(kind, o = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0, ...o }),
    copies = 'iqs'.includes(kind);
  m.shadowSide = THREE.FrontSide;
  m.index0AttributeName = 'position';
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
      uniform float uTime; uniform sampler2D uPop; uniform vec2 uGrid; attribute vec4 cel; varying vec3 vWp; varying vec3 vWn;${kind == 't' ? 'attribute float ph; varying float vPh;' : ''}`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
      vec4 wp = vec4(transformed, 1.); vec3 wn = objectNormal;
      #ifdef USE_INSTANCING
        wp = instanceMatrix * wp; wn = mat3(instanceMatrix) * wn;
      #endif
      wp = modelMatrix * wp; vWn = normalize(mat3(modelMatrix) * wn);
      #ifdef USE_INSTANCING
        ${copies ? 'transformed.y += (texture2D(uPop, (floor(instanceMatrix[3].xz / 8. + uGrid * .5) + .5) / uGrid).r * 2.00787 - 1.) * wp.y / instanceMatrix[1][1];' : ''}
        vec2 cl = floor(instanceMatrix[3].xz);
      #else
        if (cel.w < .5) transformed.y *= texture2D(uPop, (cel.xy + .5) / uGrid).r * 2.00787;
        vec2 cl = floor(wp.xz);
      #endif
      ${kind == 'q' || kind == 's' ? 'transformed.y += sin(uTime * 1.7 + cl.x * .55 + cl.y * .4) * .1 + sin(uTime * 1.1 - cl.x * .3 + cl.y * .8) * .06;' : ''}
      ${kind == 't' ? 'vPh = ph;' : ''} vWp = wp.xyz;`
      );
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
      uniform float uNight, uTime, uUnder, uDeep, uFar, uCave; uniform vec3 uSea, uHaze; uniform sampler2D uLamp; uniform vec2 uSize; uniform vec4 uHead[${LAMPS}]; uniform vec4 uDir[${LAMPS}];
      varying vec3 vWp; varying vec3 vWn;${kind == 't' ? 'varying float vPh;' : ''}
      vec3 lampLight() {
        float dark = max(uNight, uCave); if (dark < .01) return vec3(0.);
        vec3 l = texture2D(uLamp, vWp.xz / uSize + .5).rgb;
        l *= l * (1.5 - 1.49 * smoothstep(3., 9.5, vWp.y)) * (.66 + .34 * vWn.y) * smoothstep(-7., -2., vWp.y) * uNight;
        for (int i = 0; i < ${LAMPS}; i++) {
          vec2 d = vWp.xz - uHead[i].xy; float f = dot(d, uDir[i].xy), s = abs(d.x * uDir[i].y - d.y * uDir[i].x), w = .8 + f * .42;
          l += dark * uDir[i].w * vec3(1., .88, .58) * uHead[i].w * smoothstep(w, w * .2, s) * smoothstep(-.3, 1.4, f) * smoothstep(19., 3., f) * smoothstep(5.5, 1.5, abs(vWp.y - uHead[i].z - 1.));
        }
        return l;
      }
      // light that ripples over everything below the sea
      float ripple(vec2 p) { p += sin(p.yx * .7 + uTime * vec2(.5, -.6)) * .9; return pow(1. - abs(sin(p.x * .9 + sin(p.y * 1.1 + uTime * .8)) + sin(p.y * .8 + sin(p.x * 1.2 - uTime * .7))) * .5, 6.); }`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
      ${
        kind == 'w'
          ? 'diffuseColor.rgb = mix(vec3(.34, .66, .9), diffuseColor.rgb, uNight); totalEmissiveRadiance += vColor * uNight * 1.15;'
          : kind == 'l'
            ? 'totalEmissiveRadiance += vColor * uNight * .8;'
            : kind == 'b'
              ? 'totalEmissiveRadiance += vColor * (.3 + uNight * .85);'
              : kind == 't'
                ? 'totalEmissiveRadiance += vColor * (.25 + uNight) * (.62 + .55 * sin(uTime * 5. - vPh));'
                : kind == 's'
                  ? 'totalEmissiveRadiance += diffuseColor.rgb * (lampLight() + uUnder * (1. - uNight * .8) * (.35 + .9 * ripple(vWp.xz * .5)));'
                  : 'totalEmissiveRadiance += diffuseColor.rgb * lampLight();'
      }
      ${kind == 'd' || kind == 's' || kind == 'q' ? '' : 'if (uDeep > .5 && vWp.y < -1.2) totalEmissiveRadiance += diffuseColor.rgb * ripple(vWp.xz * .55) * (.25 + .75 * max(vWn.y, 0.)) * (1. - uNight * .9) * .9 * smoothstep(-1.2, -3., vWp.y);'}`
      );
    if (kind != 'd')
      s.fragmentShader = s.fragmentShader.replace(
        '#include <tonemapping_fragment>',
        `
      ${kind == 's' || kind == 'q' ? '' : 'if (uDeep > .5 && vWp.y < -.9 && uUnder < .5) { vec3 v = normalize(cameraPosition - vWp); vec2 hf = uSize * .5 - 8., e = (sign(v.xz) * hf - vWp.xz) / (abs(v.xz) + 1e-4) * sign(v.xz); float l = 3. + min(min(max(e.x, 0.), max(e.y, 0.)), v.y > .02 ? -(vWp.y + .9) / v.y : 1e3); gl_FragColor.rgb = mix(gl_FragColor.rgb, uSea * .8, .88 * (1. - exp(-l * .062))); }'}
      if (uFar > 0.) gl_FragColor.rgb = mix(uHaze, gl_FragColor.rgb, exp(-distance(cameraPosition, vWp) * uFar * (1. - uUnder)));
      if (uUnder > .01) { float fg = 1. - exp(-distance(cameraPosition, vWp) * .034); gl_FragColor.rgb = mix(gl_FragColor.rgb, uSea * (1.15 + .05 * clamp(vWp.y, -13., 0.)), fg * uUnder); }
      #include <tonemapping_fragment>`
      );
  };
  m.customProgramCacheKey = () => 'brick-' + kind;
  return m;
}
const MAT = {
  p: plastic('p'),
  w: plastic('w', { roughness: 0.15 }),
  b: plastic('b', { roughness: 0.3 }),
  t: plastic('t', { roughness: 0.3 }),
  i: plastic('i'),
  d: plastic('d'),
  l: plastic('l'),
  m: plastic('p', { roughness: 1 }),
  g: plastic('p', { transparent: true, opacity: 0.34, roughness: 0.06, depthWrite: false }),
  v: plastic('p', { transparent: true, opacity: 0.16, roughness: 0.04, depthWrite: false, side: THREE.DoubleSide }),
  q: plastic('q', { roughness: 0.12 }),
  s: plastic('s', { transparent: true, opacity: 0.62, roughness: 0.08 })
};
// soft light beams (lighthouse, party lights): add light, never cover anything
const BEAM = new THREE.MeshBasicMaterial({
  vertexColors: true,
  transparent: true,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
  side: THREE.DoubleSide
});
function beam(len, r0, r1, c) {
  const n = 16,
    p = [],
    k = [],
    x = [],
    a = col(c);
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * 2 * PI;
    p.push(cos(t) * r0, sin(t) * r0, 0, cos(t) * r1, sin(t) * r1, len);
    k.push(a[0] * 0.036, a[1] * 0.036, a[2] * 0.036, 0, 0, 0);
    if (i) {
      const j = i * 2;
      x.push(j - 2, j - 1, j, j, j - 1, j + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(k, 3));
  g.setIndex(x);
  const m = new THREE.Mesh(g, BEAM);
  m.renderOrder = 3;
  return m;
}
