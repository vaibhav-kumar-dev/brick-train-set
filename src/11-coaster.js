/* ===== The roller coaster. It is drawn on the squares like a track, but runs high above them on its own rails:
   the corners are rounded, the heights smoothed, and loops and twists are put in where they were asked for. ===== */
const KLOW = -4,
  KHIGH = 12,
  KSTEP = 3,
  KD = 0.4; // lowest and highest step, most steps from square to square, distance of the points of a path
let coasters = [],
  coasterLook = '',
  coasterCar = 'dragon';
// special pieces: the number of a piece is what a square keeps in ks
const KBITS = [
    null,
    { k: 'loop', n: 'Loop' },
    { k: 'twist', n: 'Twist' },
    { k: 'launch', n: 'Rocket start' },
    { k: 'brake', n: 'Slow down' },
    { k: 'hoops', n: 'Light rings' },
    { k: 'pipe', n: 'Dark tunnel' },
    { k: 'photo', n: 'Photo gate' }
  ],
  KBIT = k => KBITS.findIndex(b => b && b.k == k);
// how the rails are made: rail, spine and leg are the colours when nothing else is chosen
const KSTYLES = {
  steel: { n: 'Steel', rail: 'yellow', spine: 'blue', leg: 'white' },
  wood: { n: 'Wooden', rail: '#c8ccd6', spine: '#9a6438', leg: '#c08a50', legs: 'wood' },
  neon: { n: 'Neon', rail: '#39f0ff', spine: '#2a2f78', leg: '#454b9c' },
  rainbow: { n: 'Rainbow road', rail: 'white', spine: 'white', leg: 'white' },
  candy: { n: 'Candy stick', rail: 'red', spine: 'pink', leg: 'white' },
  slide: { n: 'Water slide', rail: 'sky', spine: '#4fd0e8', leg: 'white' }
};
const KLEGS = { '': 'As the track', pole: 'Poles', wood: 'Wooden frame', air: 'Balloons' },
  KPACE = { calm: 'Gentle', '': 'Normal', wild: 'Super fast' },
  KPLAIN = { k: 'steel', rail: '', spine: '', leg: '', legs: '', pace: '', car: '', n: 0 };
let kstyle = { ...KPLAIN };
const readStyle = q => {
  q = q && typeof q == 'object' ? q : {};
  return {
    k: one(KSTYLES, q.k, 'steel'),
    rail: paintOk(q.rail),
    spine: paintOk(q.spine),
    leg: paintOk(q.leg),
    legs: one(KLEGS, q.legs),
    pace: one(KPACE, q.pace),
    car: paintOk(q.car),
    n: clamp(q.n | 0, 0, 6)
  };
};
const kjoined = (i, d) => {
  const j = nb(i, d);
  return j >= 0 && (cells[i].k >> d) & 1 && (cells[j].k >> opp(d)) & 1 ? j : -1;
};
function kjoin(i, j) {
  const d = [0, 1, 2, 3].find(d => nb(i, d) == j);
  if (d === undefined || (!((cells[i].k >> d) & 1) && (sides(cells[i].k).length > 1 || sides(cells[j].k).length > 1))) return false;
  cells[i].k |= 1 << d;
  cells[j].k |= 1 << opp(d);
  return true;
}
function kunlay(i) {
  for (let d = 0; d < 4; d++) {
    const j = nb(i, d);
    if (j >= 0) cells[j].k &= ~(1 << opp(d));
  }
  Object.assign(cells[i], { k: 0, kh: 0, ks: 0, kc: '' });
}
// raise or lower one square of the coaster; the next ones follow where the drop would get too steep
function klift(i, to) {
  to = clamp(to, cells[i].g == 4 ? KLOW : 0, KHIGH);
  if (to == cells[i].kh) return false;
  const D = new Map([[i, 0]]),
    Q = [i];
  while (Q.length) {
    const a = Q.shift(),
      n = D.get(a) + KSTEP;
    for (const d of sides(cells[a].k)) {
      const b = kjoined(a, d);
      if (b >= 0 && !D.has(b)) {
        D.set(b, n);
        Q.push(b);
      }
    }
  }
  for (const [j, d] of D) cells[j].kh = clamp(cells[j].kh, max(to - d, cells[j].g == 4 ? KLOW : 0), to + d);
  return true;
}
// how high must the rails be at x,z to clear what is there?
function clearance(x, z) {
  const u = floor(x / S + W / 2),
    v = floor(z / S + H / 2),
    i = at(u, v);
  if (i < 0) return 1;
  const c = cells[i],
    px = x - cx(i),
    pz = z - cz(i);
  let y = c.g == 4 ? SEA + 2 : c.g == 1 ? -0.2 : 1;
  if (isHill(c)) {
    const a = floor((x + W * R) / 2),
      b = floor((z + H * R) / 2);
    for (const [p, q] of [
      [0, 0],
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1]
    ]) {
      const e = hill.h[(b + q) * hill.n + a + p];
      if (e && a + p >= 0 && a + p < W * 4) y = max(y, e * B + 1.5);
    }
  }
  if (c.t && offTrack(c.t, px, pz) < 3.4) y = max(y, max(...sides(c.t).map(d => edges[i * 4 + d]), c.h * LV) + (tubeAt(i) ? 7.4 : 7));
  else if (c.o)
    y = THINGS[c.o].deep
      ? max(y, SEA + (THINGS[c.o].tall == null ? 3 : THINGS[c.o].tall) + 1.5)
      : max(y, c.o == 'road' ? 4.2 : (TALLNESS[c.o] || 4) + 1.3 + baseY(i));
  if (c.b) {
    const t = capsOf(c.b);
    for (let q = -1; q < 2; q++)
      for (let p = -1; p < 2; p++) {
        const u = gridX(x) + p,
          v = gridZ(z) + q;
        if (onMap(u, v) && homeOf(u, v) == i) y = max(y, (t[(v & 3) * 4 + (u & 3)] + 1) * B + 1.2);
      }
  }
  if (c.a == 'fatak') y = max(y, 7.6);
  if (c.l) y = max(y, c.l == 'fairy' ? 8.6 : 7.4);
  return y;
}
const blur = (A, n, shut) => {
  const N = A.length,
    K = [];
  let t = 0;
  for (let j = -n * 2; j <= n * 2; j++) {
    const w = Math.exp((-j * j) / (n * n));
    K.push(w);
    t += w;
  }
  return A.map((_, i) => {
    let s = 0;
    for (let j = -n * 2; j <= n * 2; j++) s += K[j + n * 2] * A[shut ? (i + j + N * 4) % N : clamp(i + j, 0, N - 1)];
    return s / t;
  });
};

class Coaster {
  constructor(list, shut) {
    this.list = list;
    this.shut = shut;
    this.dir = 1;
    this.v = 0;
    this.wait = 1;
    this.g = new THREE.Group();
    this.lay();
    this.makeCars();
    scene.add(this.g);
  }
  lay() {
    this.pace = { calm: 0.68, wild: 1.32 }[kstyle.pace] || 1;
    const { list, shut } = this,
      X = [],
      Y = [],
      Z = [],
      O = [],
      need = [];
    list.forEach(({ i, a, b }, n) => {
      // points along the squares
      const c = cells[i],
        N = list.length,
        L = segLen(a, b),
        m = round(L / 0.5),
        hp = n || shut ? cells[list[(n + N - 1) % N].i].kh : c.kh,
        hn = n < N - 1 || shut ? cells[list[(n + 1) % N].i].kh : c.kh,
        by = [c, n || shut ? cells[list[(n + N - 1) % N].i] : c, n < N - 1 || shut ? cells[list[(n + 1) % N].i] : c].find(q => q.ks == 1);
      for (let q = 0; q < m; q++) {
        const u = q / m,
          o = spot(a, b, u * L),
          m0 = by ? by.kh : c.kh,
          e0 = by ? m0 : (hp + c.kh) / 2,
          e1 = by ? m0 : (hn + c.kh) / 2;
        X.push(cx(i) + o.x);
        Z.push(cz(i) + o.z);
        Y.push(max(c.g == 4 ? SEA + 2 : 1, LV * (u < 0.5 ? lerp(e0, m0, u * 2) : lerp(m0, e1, u * 2 - 1))));
        O.push(n);
      }
    });
    const x = blur(X, 5, shut),
      z = blur(Z, 5, shut),
      N = x.length;
    for (let i = 0; i < N; i++) need.push(clearance(x[i], z[i]));
    let raw = Y,
      y = blur(raw, 6, shut);
    for (let k = 0; k < 9; k++) {
      const lack = y.map((v, i) => max(0, need[i] - v));
      if (max(...lack) < 0.05) break;
      const more = blur(
        lack.map(v => v * 1.5),
        5,
        shut
      );
      raw = raw.map((v, i) => v + max(more[i], lack[i]));
      y = blur(raw, 6, shut);
    }
    // direction, how sharp the bend is, and how far the train leans into it
    const idx = i => (shut ? (i + N) % N : clamp(i, 0, N - 1)),
      T = [],
      P = [];
    let turn = [];
    for (let i = 0; i < N; i++) {
      const a = idx(i - 1),
        b = idx(i + 1),
        d = [x[b] - x[a], y[b] - y[a], z[b] - z[a]],
        l = hypot(...d) || 1;
      T.push(d.map(v => v / l));
    }
    for (let i = 0; i < N; i++) {
      const a = T[idx(i - 1)],
        b = T[idx(i + 1)];
      let e = atan2(b[0], b[2]) - atan2(a[0], a[2]);
      if (e > PI) e -= 2 * PI;
      if (e < -PI) e += 2 * PI;
      const j = idx(i + 1),
        h = idx(i - 1);
      turn.push(e / (hypot(x[j] - x[h], z[j] - z[h]) || 1));
    }
    turn = blur(turn, 4, shut);
    const mid = n => {
        let a = -1,
          b = 0;
        O.forEach((o, i) => {
          if (o == n) {
            if (a < 0) a = i;
            b = i;
          }
        });
        return (a + b) >> 1;
      },
      off = new Float32Array(N),
      roll = new Float32Array(N),
      loops = [];
    list.forEach(({ i }, n) => {
      const m = mid(n),
        s = cells[i].ks;
      if (s == 2)
        for (let q = -11; q <= 11; q++) {
          const j = m + q;
          if (shut || (j >= 0 && j < N)) roll[idx(j)] = 2 * PI * smooth((q + 11) / 22);
        }
      if (s == 1) {
        loops.push(m);
        for (let q = 0; q < 22; q++) {
          const w = smooth(1 - q / 22) * 1.35;
          for (const e of [-1, 1]) {
            const j = m + e * (q + 9);
            if (shut || (j >= 0 && j < N)) off[idx(j)] += e * w;
          }
        }
      }
    });
    const put = (p, l, u, n) => P.push([...p, ...l, ...u, n]);
    for (let i = 0; i < N; i++) {
      const f = T[i],
        h = hypot(f[0], f[2]) || 1,
        l = [f[2] / h, 0, -f[0] / h],
        up = [(-f[1] * f[0]) / h, h, (-f[1] * f[2]) / h],
        q = 1.05 * Math.tanh(turn[i] * 6);
      const t = q + roll[i],
        c = cos(t),
        s = sin(t),
        U = up.map((v, j) => v * c + l[j] * s),
        Lf = l.map((v, j) => v * c - up[j] * s),
        hr = roll[i] ? 1.3 : 0,
        p = [x[i] + l[0] * off[i] + (up[0] - U[0]) * hr, y[i] + (up[1] - U[1]) * hr, z[i] + l[2] * off[i] + (up[2] - U[2]) * hr];
      const a = loops.find(m => abs(i - m) <= 9);
      if (a === undefined) {
        put(p, Lf, U, O[i]);
        continue;
      }
      if (i != a) continue;
      // a loop: tight at the top, wide at the bottom, one side step wide
      const A = idx(a - 9),
        Bq = idx(a + 9),
        F = [T[a][0], 0, T[a][2]],
        g = hypot(F[0], F[2]);
      F[0] /= g;
      F[2] /= g;
      const S1 = [F[2], 0, -F[0]],
        b0 = [x[A] - S1[0] * 1.35, y[A], z[A] - S1[2] * 1.35],
        b1 = [x[Bq] + S1[0] * 1.35, y[Bq], z[Bq] + S1[2] * 1.35],
        K = 60,
        far = (b1[0] - b0[0]) * F[0] + (b1[2] - b0[2]) * F[2],
        rt = 2.9,
        rb = rt + (2 * far) / PI,
        Q = [];
      let u = 0,
        v = 0;
      for (let j = 0; j <= K; j++) {
        const w = (j / K) * 2 * PI,
          r = (rb + rt) / 2 + ((rb - rt) / 2) * cos(w);
        Q.push([u, v, w]);
        const w2 = w + PI / K,
          r2 = (rb + rt) / 2 + ((rb - rt) / 2) * cos(w2);
        u += (cos(w2) * r2 * 2 * PI) / K;
        v += (sin(w2) * r2 * 2 * PI) / K;
      }
      const e = [0, 1, 2].map(j => b1[j] - b0[j] - F[j] * far);
      for (const [u, v, w] of Q) {
        const t = w / 2 / PI;
        put(
          [b0[0] + F[0] * u + e[0] * t, b0[1] + v + e[1] * t, b0[2] + F[2] * u + e[2] * t],
          S1,
          [-sin(w) * F[0], cos(w), -sin(w) * F[2]],
          O[i]
        );
      }
    }
    this.trace(P);
  }
  // the same path again with points at equal distances. P: place, left, up and the number of the piece
  trace(P) {
    const shut = this.shut,
      len = [0],
      M = P.length,
      lim = shut ? M : M - 1;
    for (let i = 0; i < lim; i++) {
      const a = P[i],
        b = P[(i + 1) % M];
      len.push(len[i] + hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]));
    }
    this.len = len[lim];
    const n = (this.n = max(8, round(this.len / KD)));
    this.d = this.len / n;
    const D = (this.D = new Float32Array((n + 1) * 13));
    let j = 0;
    for (let i = 0; i <= n; i++) {
      const s = min(i * this.d, this.len - 1e-4);
      while (len[j + 1] < s) j++;
      const t = (s - len[j]) / (len[j + 1] - len[j] || 1),
        a = P[j % M],
        b = P[(j + 1) % M];
      for (let q = 0; q < 9; q++) D[i * 13 + q] = lerp(a[q], b[q], t);
      D[i * 13 + 12] = a[9];
    }
    for (let i = 0; i <= n; i++) {
      const a = shut ? (i + n - 1) % n : max(0, i - 1),
        b = shut ? (i + 1) % n : min(n, i + 1),
        f = [0, 1, 2].map(q => D[b * 13 + q] - D[a * 13 + q]),
        l = hypot(...f) || 1;
      for (let q = 0; q < 3; q++) D[i * 13 + 9 + q] = f[q] / l;
    }
    let hi = 0;
    for (let i = 0; i <= n; i++) if (D[i * 13 + 1] > D[hi * 13 + 1]) hi = i;
    this.top = [D[hi * 13], D[hi * 13 + 1], D[hi * 13 + 2]];
    // the highest speed at every point: slower in tight bends and loops, and braking in good time before them
    const cap = (this.cap = new Float32Array(n + 1)),
      F = i => [0, 1, 2].map(q => D[(shut ? (i + n) % n : clamp(i, 0, n)) * 13 + 9 + q]);
    for (let i = 0; i <= n; i++) {
      const a = F(i - 3),
        b = F(i + 3),
        t = Math.acos(clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1)) / (6 * this.d);
      cap[i] = lerp(25, 12.5, clamp((t - 0.05) / 0.24, 0, 1)) * this.pace;
    }
    for (let k = 0; k < 2; k++)
      for (let i = n - 1; i >= 0; i--) {
        const q = cap[i + 1 == n && shut ? 0 : i + 1];
        cap[i] = min(cap[i], sqrt(q * q + 20 * this.d));
      }
    if (shut) cap[n] = cap[0];
    this.build();
  }
  // place, left, up and forward at distance s
  at(s, o) {
    s = this.shut ? ((s % this.len) + this.len) % this.len : clamp(s, 0, this.len);
    const f = s / this.d,
      i = min(floor(f), this.n - 1),
      t = f - i,
      D = this.D,
      a = i * 13,
      b = a + 13,
      g = q => lerp(D[a + q], D[b + q], t);
    o.p.set(g(0), g(1), g(2));
    o.z.set(g(9), g(10), g(11)).normalize();
    o.y.set(g(6), g(7), g(8));
    o.x.crossVectors(o.y, o.z).normalize();
    o.y.crossVectors(o.z, o.x);
    o.k = this.cell(D[a + 12]);
    o.c = this.list[D[a + 12]].i;
    if (o.c < 0) o.c = at(floor(o.p.x / S + W / 2), floor(o.p.z / S + H / 2));
    return o;
  }
  // is there another stretch of the same rails between the ground and this place?
  blocked(x, z, g, y, i) {
    const D = this.D;
    for (let j = 0; j <= this.n; j += 2)
      if (abs(j - i) > 8 && D[j * 13 + 1] > g - 1 && D[j * 13 + 1] < y - 0.6 && hypot(D[j * 13] - x, D[j * 13 + 2] - z) < 2) return true;
    return false;
  }
  cell(q) {
    return cells[this.list[q].i] || this.list[q].c;
  }
  build(pic) {
    if (this.m) {
      this.g.remove(this.m);
      trash(this.m);
    }
    const k = pic || new Kit(),
      D = this.D,
      n = this.n,
      A = i => (this.shut ? i % n : i) * 13,
      tone = (i, d) => {
        const c = this.cell(D[A(i) + 12]).kc;
        return c == 'rainbow' ? RAINBOW[(i >> 2) % 6] : c || d;
      };
    const rail = (dx, dy, r, color, m = 6) => {
      let I0 = null;
      for (let i = 0; i <= n; i++) {
        const a = A(i),
          I = [],
          c = col(color(i));
        for (let j = 0; j <= m; j++) {
          const w = (j / m) * 2 * PI,
            u = cos(w),
            v = sin(w),
            e = [0, 1, 2].map(q => D[a + 3 + q] * u + D[a + 6 + q] * v);
          I.push(
            k.v(
              D[a] + D[a + 3] * dx + D[a + 6] * dy + e[0] * r,
              D[a + 1] + D[a + 4] * dx + D[a + 7] * dy + e[1] * r,
              D[a + 2] + D[a + 5] * dx + D[a + 8] * dy + e[2] * r,
              e[0],
              e[1],
              e[2],
              c
            )
          );
        }
        if (I0) for (let j = 0; j < m; j++) k.a.x.push(I0[j], I[j], I0[j + 1], I0[j + 1], I[j], I[j + 1]);
        I0 = I;
      }
    };
    const T = KSTYLES[kstyle.k],
      many = c => c == 'rainbow',
      railC = kstyle.rail || T.rail,
      spineC = kstyle.spine || T.spine,
      legC = kstyle.leg && !many(kstyle.leg) ? kstyle.leg : many(kstyle.leg) ? '' : T.leg,
      rc = i => (many(railC) ? RAINBOW[(i >> 2) % 6] : railC),
      sc = i => tone(i, many(spineC) ? RAINBOW[(i >> 2) % 6] : spineC),
      P = (i, x, y) => [0, 1, 2].map(q => D[A(i) + q] + D[A(i) + 3 + q] * x + D[A(i) + 6 + q] * y),
      dir = (i, x, y) => [0, 1, 2].map(q => D[A(i) + 3 + q] * x + D[A(i) + 6 + q] * y);
    // a flat band along the rails, x0 to x1 sideways and y0 to y1 upwards
    const band = (x0, x1, y0, y1, color, from = 0, to = n) => {
      for (let i = from; i < to; i++) {
        const c = col(color(i)),
          j = i + 1;
        k.poly([P(i, x0, y1), P(i, x1, y1), P(j, x1, y1), P(j, x0, y1)], dir(i, 0, 1), c);
        k.poly([P(i, x0, y0), P(i, x1, y0), P(j, x1, y0), P(j, x0, y0)], dir(i, 0, -1), c);
        for (const [x, q] of [
          [x0, -1],
          [x1, 1]
        ])
          k.poly([P(i, x, y0), P(j, x, y0), P(j, x, y1), P(i, x, y1)], dir(i, q, 0), c, [0.84, 0.84, 1, 1]);
      }
    };
    // a tube round the track, from angle a0 to a1 (0 is to the left, half a turn is to the right, a quarter is up), seen from outside or inside
    const shell = (cy, r, a0, a1, m, color, inner, from = 0, to = n) => {
      for (let i = from; i < to; i++)
        for (let j = 0; j < m; j++) {
          const u = lerp(a0, a1, j / m),
            w = lerp(a0, a1, (j + 1) / m),
            h = (u + w) / 2,
            q = inner ? -1 : 1,
            p = (e, t) => P(e, cos(t) * r, cy + sin(t) * r);
          k.poly([p(i, u), p(i, w), p(i + 1, w), p(i + 1, u)], dir(i, cos(h) * q, sin(h) * q), col(color(i, j)));
        }
    };
    if (kstyle.k == 'steel' || kstyle.k == 'candy') {
      const cane = kstyle.k == 'candy';
      for (const s of [-0.56, 0.56]) rail(s, 0, 0.13, i => (cane && (i >> 1) % 2 ? 'white' : rc(i)), 5);
      rail(0, -0.62, 0.25, i => (cane && (i >> 2) % 2 ? mix(C[sc(i)] || sc(i), 'white', 0.75) : sc(i)));
      for (let i = 1; i < n; i += 3) {
        const c = sc(i);
        k.rod(P(i, -0.56, -0.05), P(i, 0, -0.55), 0.085, c, 4);
        k.rod(P(i, 0.56, -0.05), P(i, 0, -0.55), 0.085, c, 4);
        if (i % 2 && D[A(i) + 10] > 0.16) k.rod(P(i, -0.5, 0.02), P(i, 0.5, 0.02), 0.07, '#3a3f52', 4);
      }
    } else if (kstyle.k == 'wood') {
      for (const s of [-1, 1]) {
        band(s * 0.56 - 0.08, s * 0.56 + 0.08, -0.06, 0.12, rc);
        band(s * 0.62 - 0.13, s * 0.62 + 0.13, -0.62, -0.3, sc);
      }
      for (let i = 0; i < n; i += 2) {
        const c = col(i % 4 ? sc(i) : mix(C[sc(i)] || sc(i), 'white', 0.16)),
          q = [P(i, -1.05, -0.08), P(i, 1.05, -0.08), P(i + 1, 1.05, -0.08), P(i + 1, -1.05, -0.08)],
          w = [P(i, -1.05, -0.3), P(i, 1.05, -0.3), P(i + 1, 1.05, -0.3), P(i + 1, -1.05, -0.3)],
          f = [0, 1, 2].map(q => D[A(i) + 9 + q]);
        k.poly(q, dir(i, 0, 1), c);
        k.poly(w, dir(i, 0, -1), c);
        k.poly(
          [w[0], w[1], q[1], q[0]],
          f.map(v => -v),
          c,
          [0.84, 0.84, 1, 1]
        );
        k.poly([w[3], w[2], q[2], q[3]], f, c, [0.84, 0.84, 1, 1]);
        for (const [a, b, s] of [
          [0, 3, -1],
          [1, 2, 1]
        ])
          k.poly([w[a], w[b], q[b], q[a]], dir(i, s, 0), c);
      }
    } else if (kstyle.k == 'neon') {
      k.on('b', () => {
        for (const s of [-0.56, 0.56]) rail(s, 0, 0.15, i => (s < 0 ? rc(i) : kstyle.rail ? rc(i) : 'hot'), 6);
      });
      rail(0, -0.62, 0.22, sc);
      for (let i = 1; i < n; i += 4) {
        const c = sc(i);
        k.rod(P(i, -0.56, -0.05), P(i, 0, -0.55), 0.08, c, 4);
        k.rod(P(i, 0.56, -0.05), P(i, 0, -0.55), 0.08, c, 4);
        k.ph = i * 0.35;
        k.on('t', () => k.ball(0.12, ...P(i, 0, -0.32), i % 8 == 1 ? 'yellow' : '#c9a7ff', 6));
      }
    } else if (kstyle.k == 'rainbow') {
      for (let j = 0; j < 6; j++)
        band(-1.05 + j * 0.35, -0.7 + j * 0.35, -0.2, 0, i =>
          kstyle.spine || this.cell(D[A(i) + 12]).kc ? mix(C[sc(i)] || sc(i), 'white', j * 0.13) : RAINBOW[j]
        );
      for (const s of [-1, 1]) band(s * 1.12 - 0.1, s * 1.12 + 0.1, -0.26, 0.34, rc);
      rail(0, -0.42, 0.2, i => 'white', 5);
      for (let i = 2; i < n; i += 9)
        for (const s of [-1, 1]) {
          k.ph = i;
          k.on('t', () => k.ball(0.11, ...P(i, s * 1.12, 0.42), 'yellow', 6));
        }
    } else {
      // water slide: an open half pipe with water in it
      const U0 = -PI - 0.16,
        U1 = 0.16;
      shell(0.75, 1.17, U0, U1, 8, (i, j) => ((i >> 3) % 2 ? rc(i) : mix(C[rc(i)] || rc(i), 'white', 0.22)), 1);
      shell(0.75, 1.29, U0, U1, 8, i => sc(i));
      for (const s of [-1, 1]) rail(s * 1.2, 0.96, 0.13, () => 'white', 5);
      band(-0.62, 0.62, -0.4, -0.26, i => ['#bfeaff', '#eafaff', '#9fdcf7'][(i >> 1) % 3]);
      rail(0, -0.66, 0.2, () => 'white', 5);
    }
    // special pieces
    this.gates = [];
    list0: for (let q = 0; q < this.list.length; q++) {
      const t = this.cell(q).ks;
      if (t < 3) continue;
      let a = -1,
        b = -1;
      for (let i = 0; i < n; i++)
        if (D[A(i) + 12] == q) {
          if (a < 0) a = i;
          b = i;
        }
      if (a < 0) continue list0;
      const m = (a + b) >> 1;
      if (t == 3)
        for (let i = a; i < b - 1; i += 3) {
          k.ph = i * 0.8;
          k.on('t', () => {
            const c = col(i % 2 ? 'yellow' : 'orange');
            for (const s of [-1, 1])
              k.poly(
                [
                  P(i, 0, 0.06).map((v, h) => v + D[A(i) + 9 + h] * 0.75),
                  P(i, s * 0.42, 0.06),
                  P(i, s * 0.42, 0.06).map((v, h) => v - D[A(i) + 9 + h] * 0.3),
                  P(i, 0, 0.06).map((v, h) => v + D[A(i) + 9 + h] * 0.4)
                ],
                dir(i, 0, 1),
                c
              );
          });
        }
      else if (t == 4)
        for (let i = a; i < b; i += 2)
          for (const s of [-1, 1]) k.rod(P(i, s * 0.2, -0.3), P(i, s * 0.2, 0.2), 0.06, i % 4 < 2 ? 'red' : 'white', 4);
      else if (t == 5)
        for (let j = 0; j < 4; j++) {
          const i = round(lerp(a + 2, b - 2, j / 3)),
            R1 = Array.from({ length: 20 }, (_, h) => P(i, cos((h / 20) * 2 * PI) * 2.75, 1.45 + sin((h / 20) * 2 * PI) * 2.75));
          k.on('b', () => k.pipe(R1, 0.17, RAINBOW[(j + q) % 6], 6, 1));
          k.rod(P(i, 0, -1.3), P(i, 0, -0.6), 0.16, 'white', 6);
        }
      else if (t == 6) {
        const c = sc(m),
          d = mix(C[c] || c, 'white', 0.25);
        shell(1.45, 2.85, 0, 2 * PI, 12, i => ((i >> 2) % 2 ? c : d), 0, a, b);
        k.on('m', () => shell(1.45, 2.72, 0, 2 * PI, 12, () => '#3b4157', 1, a, b));
        for (const i of [a, b])
          k.pipe(
            Array.from({ length: 18 }, (_, h) => P(i, cos((h / 18) * 2 * PI) * 2.8, 1.45 + sin((h / 18) * 2 * PI) * 2.8)),
            0.22,
            'white',
            6,
            1
          );
        for (let i = a + 3; i < b - 1; i += 4)
          k.on('b', () => {
            for (const s of [-1, 1]) k.ball(0.16, ...P(i, s * 2.1, 3), RAINBOW[(i >> 2) % 6], 6);
          });
      } else if (t == 7) {
        for (const s of [-1, 1]) {
          k.rod(P(m, s * 2.1, -0.4), P(m, s * 2.1, 4.3), 0.16, 'white', 7);
          k.on('b', () => k.ball(0.26, ...P(m, s * 2.1, 4.4), '#fff6cf', 9));
        }
        k.rod(P(m, -2.1, 4.2), P(m, 2.1, 4.2), 0.16, 'white', 7);
        const o = this.at(m * this.d, axes());
        k.at(
          o.p.x + o.y.x * 4.2,
          o.p.y + o.y.y * 4.2,
          o.p.z + o.y.z * 4.2,
          () => {
            k.box(1.5, 1, 0.8, 0, -0.5, 0, INK, 0.12, 1);
            k.tube(0.34, 0.5, 0, 0, -0.8, 'steel', { n: 14 });
            k.on('b', () => k.box(0.4, 0.24, 0.1, 0.42, 0.2, -0.44, '#fff6cf', 0.03));
            k.box(0.5, 0.24, 0.4, -0.3, 0.5, 0, 'hot', 0.05);
          },
          atan2(o.z.x, o.z.z)
        );
      }
      this.gates.push({ t, s: m * this.d });
    }
    if (pic) return;
    // legs, wherever there is room for them
    const LG = kstyle.legs || T.legs || 'pole',
      lc = q => legC || RAINBOW[q % 6],
      cane = kstyle.k == 'candy' && !kstyle.leg;
    let last = -99,
      num = 0;
    for (let i = 0; i < n; i++) {
      const a = A(i),
        s = i * this.d;
      if (s - last < (LG == 'wood' ? 4.2 : this.free ? 9 : 6.4) || D[a + 7] < 0.45) continue;
      const px = D[a] - D[a + 6] * 0.8,
        py = D[a + 1] - D[a + 7] * 0.8,
        pz = D[a + 2] - D[a + 8] * 0.8,
        u = floor(px / S + W / 2),
        v = floor(pz / S + H / 2),
        q = at(u, v);
      if (q < 0) continue;
      if (LG == 'air') {
        if (D[a + 1] < 4) continue;
        last = s;
        num++;
        for (const t of [-1, 1]) {
          const p = P(i, t * 0.7, -0.2),
            b = [p[0] + D[a + 3] * t * 1.9, p[1] + 3.2 + (num % 2) * 0.8, p[2] + D[a + 5] * t * 1.9],
            c = RAINBOW[(num * 2 + (t > 0)) % 6];
          k.rod(p, b, 0.035, 'white', 4);
          k.blob(0.85, 1, 0.85, b[0], b[1] + 0.9, b[2], c, { n: 12, m: 9 });
          k.at(b[0], b[1] - 0.1, b[2], () =>
            k.lathe(
              [
                [0.16, -0.1],
                [0, 0.15]
              ],
              c,
              6
            )
          );
        }
        continue;
      }
      const c = cells[q],
        lx = px - cx(q),
        lz = pz - cz(q);
      if (this.free && k.legs && k.legs.some(p => hypot(p[0] - px, p[1] - pz) < 1.6)) continue;
      if ((c.t && offTrack(c.t, lx, lz) < 2.9) || (c.o && max(abs(lx), abs(lz)) < (c.o == 'road' ? 3.4 : 3.1))) continue;
      let g = GROUND(c);
      if (isHill(c)) g = hill.h[floor((pz + H * R) / 2) * hill.n + floor((px + W * R) / 2)] * B;
      if (c.b) {
        const t = capsOf(c.b)[(gridZ(pz) & 3) * 4 + (gridX(px) & 3)];
        if (t > -100 && (t + 1) * B < py) g = max(g, (t + 1) * B);
      }
      if (py - g < 0.8 || (this.free && this.blocked(px, pz, g, py, i))) continue;
      last = s;
      num++;
      const l = [D[a + 3], D[a + 5]],
        lh = py - g,
        hue = lc(num);
      if (LG == 'wood') {
        const X = (t, e) => [px + l[0] * e * (1.05 + lh * 0.07 * (1 - t)), g + lh * t, pz + l[1] * e * (1.05 + lh * 0.07 * (1 - t))],
          m = max(1, round(lh / 3));
        for (const e of [-1, 1]) k.rod(X(0, e), X(1, e), 0.17, hue, 5);
        for (let j = 0; j < m; j++) {
          const t = j / m,
            w = (j + 1) / m;
          k.rod(X(w, -1), X(w, 1), 0.13, hue, 4);
          if (lh > 1.6) {
            k.rod(X(t, -1), X(w, 1), 0.09, hue, 4);
            k.rod(X(t, 1), X(w, -1), 0.09, hue, 4);
          }
        }
        continue;
      }
      if (cane) {
        const m = max(2, round(lh / 1.4));
        for (let j = 0; j < m; j++) k.rod([px, g + (lh * j) / m, pz], [px, g + (lh * (j + 1)) / m, pz], 0.26, j % 2 ? 'red' : 'white', 8);
      } else k.rod([px, g, pz], [px, py, pz], lh > 14 ? 0.34 : 0.24, hue, 8);
      k.cyl(0.62, 0.3, px, g, pz, hue, { n: 10 });
      if (lh > 7) {
        const w = lh * 0.16;
        for (const t of [-1, 1])
          if (at(floor((px + l[0] * w * t) / S + W / 2), v) >= 0)
            k.rod([px + l[0] * w * t, g, pz + l[1] * w * t], [px, py - 2, pz], 0.15, hue, 6);
      }
    }
    // where the train waits: the longest level stretch near the ground, with a platform if there is room
    let run = 0,
      best = [0, 0, 99];
    for (let i = 0; i < n; i++) {
      const a = A(i),
        low = abs(D[a + 10]) < 0.09 && D[a + 7] > 0.96 && D[a + 1] < 6;
      run = low ? run + 1 : 0;
      if (run > best[1] + 2 && D[a + 1] < best[2] + 1) best = [(i - run / 2) | 0, run, D[a + 1]];
    }
    this.home = best[1] ? best[0] * this.d + 3 : 0;
    {
      const o = this.at(this.home - 1, axes()),
        c = cells[o.c],
        l = [o.x.x, o.x.z],
        free = s =>
          [-3, 0, 3].every(f => {
            const x = o.p.x + l[0] * s * 2.4 + o.z.x * f,
              z = o.p.z + l[1] * s * 2.4 + o.z.z * f,
              q = at(floor(x / S + W / 2), floor(z / S + H / 2));
            return q >= 0 && !cells[q].t && !cells[q].o && !cells[q].g;
          }),
        s = free(1) ? 1 : free(-1) ? -1 : 0;
      this.quay = s;
      if (s && best[1])
        k.at(
          o.p.x,
          0,
          o.p.z,
          () => {
            const h = o.p.y + 0.1;
            k.box(2.4, h, 6.4, s * 2.3, 0, 0, '#dfe3e9', 0.1);
            k.box(0.3, 0.12, 6.4, s * 1.25, h, 0, 'yellow', 0.03);
            for (const z of [-2.8, 2.8]) k.cyl(0.13, 3.6, s * 3.1, h, z, 'white', { n: 8 });
            for (let i = 0; i < 6; i++)
              k.at(
                s * 2.2,
                h + 3.7,
                -2.7 + i * 1.08,
                () => k.box(3.4, 0.2, 1.06, 0, 0, 0, i % 2 ? 'white' : 'hot', 0.05, 1),
                0,
                0,
                s * 0.12
              );
            for (let i = 0; i < 4; i++) person2(k, s * 2.4, h, -2.1 + i * 1.3, i, (-s * PI) / 2);
            k.at(s * 3.1, h + 4, 0, () => {
              k.box(0.3, 1.1, 4.4, 0, 0, 0, 'navy', 0.08);
              for (let i = 0; i < 6; i++) {
                k.ph = i;
                k.on('t', () => k.ball(0.17, -s * 0.2, 0.55, -1.8 + i * 0.72, RAINBOW[i], 7));
              }
            });
            for (let i = 0; i < ceil(h / 0.6); i++) k.box(1.4, h - i * 0.6, 0.6, s * 2.6, 0, 3.5 + i * 0.6, '#c4cad4', 0.04);
          },
          atan2(o.z.x, o.z.z)
        );
    }
    this.m = k.mesh();
    this.g.add(this.m);
  }
  makeCars() {
    if (this.cars)
      this.cars.forEach(c => {
        this.g.remove(c);
        trash(c);
      });
    const n = kstyle.n ? min(kstyle.n, max(1, floor(this.len / 9))) : clamp(floor(this.len / 14), 1, 4);
    this.cars = [];
    for (let j = 0; j < n; j++) {
      const k = new Kit();
      CARS[coasterCar].make(k, j, n, kstyle.car == 'rainbow' ? RAINBOW[j % 6] : kstyle.car || undefined);
      const g = k.mesh(),
        folk = new Kit();
      riders(folk, j);
      g.add(folk.mesh());
      g.matrixAutoUpdate = false;
      g.visible = false;
      this.g.add(g);
      this.cars.push(g);
    }
    this.s = this.home || 0;
    this.place();
  }
  place() {
    const m = new THREE.Matrix4(),
      tilt = new THREE.Matrix4().makeRotationZ(-(this.lean || 0) * 0.42);
    this.cars.forEach((c, j) => {
      const o = this.at(this.s - j * 2.5, _ax);
      m.makeBasis(o.x, o.y, o.z);
      if (this.lean) m.multiply(tilt);
      m.setPosition(o.p.x + o.y.x * 0.13, o.p.y + o.y.y * 0.13, o.p.z + o.y.z * 0.13);
      c.matrix.copy(m);
      c.matrixWorldNeedsUpdate = true;
      c.visible = true;
    });
  }
  step(dt) {
    const n = this.cars.length;
    let slope = 0,
      over = 1;
    for (let j = 0; j < n; j++) {
      const o = this.at(this.s - j * 2.5, _ax);
      slope += o.z.y / n;
      over = min(over, o.y.y);
    }
    slope *= this.dir;
    if (!running && !(ride && ride.k == 'coaster')) {
      this.v = max(0, this.v - dt * 14);
      this.s += this.v * dt * this.dir;
      return this.place();
    }
    const seated = ride && ride.k == 'coaster' && ride.c == this,
      top = clamp(floor(this.s / this.d), 0, this.n);
    this.lean = seated ? lerp(this.lean || 0, ride.lean || 0, ease(dt, 7)) : 0;
    if (abs(this.lean) < 0.002) this.lean = 0;
    if (seated && ride.hand) {
      // the lever sets the speed, also backwards
      let u = this.v * this.dir;
      const goal = [-6, 0, 7, 12, 18, 25][ride.n + 1] * this.pace,
        q = clamp(goal, -99, this.cap[top] * 1.15);
      u += clamp(q - u, -dt * 15, dt * 11);
      if (!goal && abs(u) < 0.05) u = 0;
      this.dir = u < 0 ? -1 : 1;
      this.v = abs(u);
      this.wait = 0;
      this.away = true;
      this.s += u * dt;
      if (this.shut) this.s = ((this.s % this.len) + this.len) % this.len;
      else {
        const a = (n - 1) * 2.5 + 1,
          b = max(a, this.len - 1);
        if (this.s < a || this.s > b) {
          this.s = clamp(this.s, a, b);
          this.v = 0;
        }
      }
      this.pass(dt);
      return this.place();
    }
    if (this.dir < 0 && this.shut) this.dir = 1;
    if (this.wait > 0) {
      this.wait -= dt;
      this.v = 0;
      if (this.wait <= 0) sfx.nearP(this.at(this.s, _ax).p, () => sfx.bell());
      return this.place();
    }
    this.v += (-slope * 15 - 0.25 - this.v * 0.012) * dt;
    if (this.push > 0) {
      this.push -= dt;
      this.v += dt * 16;
    }
    const low = (over < 0.2 ? 8 : slope > 0.06 ? 6.2 : 5.5) * min(1, this.pace),
      q = clamp(this.s / this.d, 0, this.n - 0.001),
      i = floor(q);
    if (this.v < low) this.v = min(low, this.v + 22 * dt);
    this.v = min(this.v, lerp(this.cap[i], this.cap[i + 1], q - i) * (this.push > 0 || this.boost > 0 ? 1.15 : 1));
    const was = this.s,
      far = this.shut ? (((this.home - this.s) % this.len) + this.len) % this.len : 1e9;
    if (this.shut && far < 40 && this.away) {
      this.v = min(this.v, sqrt(18 * far) + 0.12);
      if (far < 0.03) {
        this.v = 0;
        this.wait = seated ? 3.2 : 4;
        this.away = false;
        sfx.nearP(this.at(this.s, _ax).p, () => sfx.bell());
        return this.place();
      }
    }
    this.s += this.v * dt * this.dir;
    if (this.shut) {
      this.s = ((this.s % this.len) + this.len) % this.len;
      if (far > 45 || (far < this.len / 2 && far > 12)) this.away = true;
    } else if (this.s > this.len - 1 || this.s < (n - 1) * 2.5 + 1) {
      this.s = clamp(this.s, (n - 1) * 2.5 + 1, max((n - 1) * 2.5 + 1, this.len - 1));
      this.dir *= -1;
      this.v = 0;
      this.wait = 1;
    }
    this.pass(dt);
    this.place();
  }
  // sounds, splashes and special pieces at the place where the first car is
  pass(dt) {
    const o = this.at(this.s, _ax),
      c = o.k,
      slope = o.z.y * this.dir,
      land = cells[o.c];
    if (c.ks != this.bit) {
      this.bit = c.ks;
      const p = o.p;
      if (c.ks == 3) {
        this.boost = 1.1;
        sfx.nearP(p, () => sfx.whoosh());
        burst(p.x, p.y + 1, p.z, 12, 5, 4);
      } else if (c.ks == 4) sfx.nearP(p, () => sfx.slide());
      else if (c.ks == 5) sfx.nearP(p, () => sfx.magic());
      else if (c.ks == 7 && ride && ride.c == this) ridePhoto();
    }
    if (this.boost > 0) {
      this.boost -= dt;
      this.v = min(27 * this.pace, this.v + 34 * dt);
    }
    if (c.ks == 4) this.v = max(6.5, this.v - 30 * dt);
    const wetNow =
      !!land &&
      (land.g == 4 || land.g == 1 || (!!land.wt && !(carveAt.has(o.c) && landTop(gridX(o.p.x), gridZ(o.p.z)) * B > o.p.y))) &&
      o.p.y < SURFACE + 0.4;
    if (wetNow != this.wet) {
      this.wet = wetNow;
      for (let i = 0; i < 34; i++)
        puffs.add(
          o.p.x + (random() - 0.5) * 2,
          SURFACE + 0.4,
          o.p.z + (random() - 0.5) * 2,
          (random() - 0.5) * 8 + o.z.x * 5,
          6 + random() * 9,
          (random() - 0.5) * 8 + o.z.z * 5,
          0.25 + random() * 0.3,
          1.2,
          random() < 0.6 ? 'white' : '#9fe3ff',
          { g: 20, grow: 0 }
        );
      sfx.nearP(o.p, () => {
        sfx.hiss(900, 300, 0, 0.8, 1, 0.6);
        sfx.bubble();
      });
    }
    if (slope > 0.1) {
      this.clack = (this.clack || 0) + this.v * dt;
      if (this.clack > 1.1) {
        this.clack = 0;
        sfx.nearP(o.p, () => sfx.hiss(1900, 1200, 0, 0.04, 0.35, 3));
      }
      this.crest = o.p.y;
    } else if (this.crest > o.p.y + 3) {
      this.crest = -99;
      sfx.nearP(o.p, () => sfx.wee());
    }
  }
  drop() {
    scene.remove(this.g);
    trash(this.g);
  }
}
const axes = () => ({ p: new THREE.Vector3(), x: new THREE.Vector3(), y: new THREE.Vector3(), z: new THREE.Vector3() }),
  _ax = axes(),
  _ax2 = axes(),
  ceil = Math.ceil;
// people without random looks, for places that are built often
const person2 = (k, x, y, z, n, ry, s = 1) => {
  const q = rng(n * 77 + 5);
  person(k, x, y, z, CLOTHES[n % 8], { r: q, pick: v => v[(q() * v.length) | 0] }, s, ry);
};
const riders = (k, j, z = -0.1, y = 0.5) => {
  for (const s of [-1, 1]) {
    person2(k, s * 0.42, y, z, j * 2 + (s > 0) + 1, 0, 0.82);
    for (const t of [-1, 1])
      k.rod([s * 0.42 + t * 0.24, y + 0.7, z], [s * 0.42 + t * 0.38, y + 1.55, z + 0.12], 0.07, CLOTHES[(j * 2 + (s > 0) + 1) % 8], 5);
  }
};
const tub = (k, c, d) => {
  k.box(1.75, 0.22, 2.25, 0, 0.02, 0, INK, 0.05, 1);
  for (const s of [-1, 1]) k.box(0.2, 0.85, 2.2, s * 0.82, 0.14, 0, c, 0.08);
  k.box(1.6, 1.15, 0.22, 0, 0.14, -1, c, 0.08);
  k.box(1.6, 0.7, 0.24, 0, 0.14, 1, c, 0.1);
  k.box(1.4, 0.3, 0.7, 0, 0.2, -0.35, d, 0.08);
  k.rod([-0.7, 0.98, 0.5], [0.7, 0.98, 0.5], 0.08, 'gold', 6);
  for (const s of [-1, 1])
    for (const z of [-0.8, 0.8]) k.at(s * 0.62, 0.1, z, () => k.cyl(0.2, 0.16, 0, -0.08, 0, '#3a3f52', { n: 10 }), 0, 0, PI / 2);
};
const CARS = {
  dragon: {
    n: 'Dragon',
    make(k, j, n, G = 'green') {
      tub(k, G, 'yellow');
      for (const s of [-1, 1])
        for (let i = 0; i < 3; i++)
          k.at(
            s * 0.93,
            0.3,
            -0.7 + i * 0.7,
            () =>
              k.ext(
                [
                  [-0.28, 0],
                  [0.28, 0],
                  [0, 0.5]
                ],
                0.1,
                0,
                0,
                0,
                i % 2 ? 'lime' : 'yellow'
              ),
            RIGHT
          );
      if (j == n - 1) {
        k.at(
          0,
          0.4,
          -1.2,
          () => {
            k.lathe(
              [
                [0.5, 0],
                [0.32, 0.8],
                [0.12, 1.7],
                [0, 1.9]
              ],
              G,
              10,
              1
            );
            k.at(0, 1.8, 0, () =>
              k.ext(
                [
                  [-0.55, 0],
                  [0, 0.8],
                  [0.55, 0],
                  [0, -0.2]
                ],
                0.14,
                0,
                0,
                0,
                'red'
              )
            );
          },
          0,
          -PI / 2 + 0.35
        );
      }
      if (!j)
        k.at(0, 0.55, 1.15, () => {
          k.blob(0.72, 0.62, 0.75, 0, 0.25, 0.3, G, { e: 0.7, f: 0.7, n: 18, m: 12 });
          k.blob(0.55, 0.34, 0.62, 0, 0.12, 1.05, G, { e: 0.7, f: 0.7, n: 16, m: 10 });
          k.blob(0.5, 0.14, 0.6, 0, -0.2, 0.95, 'lime', { e: 0.7, f: 0.7, n: 14, m: 6 });
          for (const s of [-1, 1]) {
            k.ball(0.12, s * 0.26, 0.4, 1.52, 'lime', 8);
            k.ball(0.25, s * 0.38, 0.78, 0.5, 'white', 12);
            k.ball(0.13, s * 0.4, 0.8, 0.68, '#20222c', 8);
            k.at(
              s * 0.42,
              0.85,
              -0.05,
              () =>
                k.lathe(
                  [
                    [0.15, 0],
                    [0.09, 0.28],
                    [0, 0.58]
                  ],
                  'cream',
                  8,
                  1
                ),
              0,
              -0.55,
              -s * 0.35
            );
            for (let i = 0; i < 3; i++)
              k.at(
                s * (0.4 - i * 0.06),
                -0.05,
                0.8 + i * 0.28,
                () =>
                  k.lathe(
                    [
                      [0.07, 0],
                      [0, 0.2]
                    ],
                    'white',
                    5
                  ),
                0,
                PI
              );
          }
          for (let i = 0; i < 3; i++)
            k.at(
              0,
              0.82 - i * 0.06,
              0.2 - i * 0.32,
              () =>
                k.ext(
                  [
                    [-0.18, 0],
                    [0.18, 0],
                    [0, 0.42]
                  ],
                  0.12,
                  0,
                  0,
                  0,
                  'red'
                ),
              RIGHT
            );
        });
    }
  },
  shark: {
    n: 'Shark',
    make(k, j, n, G = 'blue') {
      tub(k, G, 'white');
      if (j == n - 1)
        k.at(
          0,
          0.7,
          -1.5,
          () =>
            k.ext(
              [
                [0, -0.2],
                [-0.75, 1.2],
                [-0.2, 0.7],
                [-0.6, -0.8]
              ],
              0.16,
              0,
              0,
              0,
              G
            ),
          RIGHT
        );
      if (!j)
        k.at(0, 0.5, 1.1, () => {
          k.blob(0.85, 0.6, 1.25, 0, 0.15, 0.35, G, { e: 0.8, f: 0.75, n: 20, m: 12, cut: [-0.15, 'white'] });
          k.at(
            0,
            0.62,
            -0.1,
            () =>
              k.ext(
                [
                  [-0.4, 0],
                  [0.45, 0],
                  [-0.35, 0.85]
                ],
                0.16,
                0,
                0,
                0,
                G
              ),
            RIGHT
          );
          for (const s of [-1, 1]) {
            k.ball(0.17, s * 0.6, 0.32, 0.95, 'white', 10);
            k.ball(0.1, s * 0.67, 0.33, 1.05, '#20222c', 7);
          }
          for (let i = 0; i < 5; i++)
            k.at(
              -0.4 + i * 0.2,
              -0.08,
              1.28 - abs(i - 2) * 0.09,
              () =>
                k.lathe(
                  [
                    [0.08, 0],
                    [0, 0.2]
                  ],
                  'white',
                  4
                ),
              0,
              PI
            );
        });
    }
  },
  rocket: {
    n: 'Rocket',
    make(k, j, n, G = 'red') {
      tub(k, 'white', G);
      k.box(1.8, 0.2, 2.24, 0, 0.5, 0, G, 0.05);
      if (j == n - 1)
        for (const s of [-1, 1])
          k.at(
            s * 0.5,
            0.5,
            -1.1,
            () => {
              k.lathe(
                [
                  [0.3, 0],
                  [0.4, 0.4]
                ],
                'steel',
                12
              );
              k.on('b', () =>
                k.lathe(
                  [
                    [0.3, 0.3],
                    [0.18, 0.8],
                    [0, 1.2]
                  ],
                  'orange',
                  8,
                  1
                )
              );
            },
            0,
            -PI / 2
          );
      if (!j)
        k.at(
          0,
          0.55,
          1.1,
          () => {
            k.lathe(
              [
                [0.78, 0],
                [0.7, 0.7],
                [0.4, 1.4],
                [0, 1.85]
              ],
              G,
              18,
              1
            );
            k.lathe(
              [
                [0.8, 0.1],
                [0.82, 0.2],
                [0.8, 0.3]
              ],
              'yellow',
              18
            );
          },
          0,
          PI / 2
        );
    }
  },
  mine: {
    n: 'Mine cart',
    make(k, j, n, G = '#8a5a33') {
      k.box(1.75, 0.22, 2.25, 0, 0.02, 0, INK, 0.05, 1);
      for (const s of [-1, 1]) {
        k.at(
          s * 0.8,
          0.16,
          0,
          () => {
            for (let i = 0; i < 3; i++) k.box(0.16, 0.3, 2.2, 0, i * 0.32, 0, i % 2 ? G : mix(G, 'white', 0.15), 0.04);
          },
          0,
          0,
          -s * 0.1
        );
        for (const z of [-0.95, 0.95]) k.box(0.2, 1.1, 0.16, s * 0.86, 0.1, z, 'steel', 0.03);
      }
      for (const z of [-1.06, 1.06])
        for (let i = 0; i < 3; i++) k.box(1.6, 0.3, 0.16, 0, 0.16 + i * 0.32, z, i % 2 ? G : mix(G, 'white', 0.15), 0.04);
      if (!j) {
        k.at(0, 1.1, 1.25, () => {
          k.box(0.3, 0.4, 0.3, 0, 0, 0, 'gold', 0.05);
          k.on('b', () => k.ball(0.17, 0, 0.2, 0.16, '#fff0b8', 8));
        });
      }
      if (j == n - 1)
        for (let i = 0; i < 9; i++)
          k.at(-0.5 + (i % 3) * 0.5, 1, -0.95 + ((i / 3) | 0) * 0.22, () =>
            k.lathe(
              [
                [0, -0.16],
                [0.2, 0.04],
                [0.12, 0.2],
                [0, 0.2]
              ],
              ['gold', 'teal', 'red', 'purple'][i % 4],
              6
            )
          );
      for (const s of [-1, 1])
        for (const z of [-0.7, 0.7]) k.at(s * 0.92, 0.16, z, () => k.cyl(0.28, 0.14, 0, -0.07, 0, '#3a3f52', { n: 12 }), 0, 0, PI / 2);
    }
  },
  boat: {
    n: 'Duck boat',
    make(k, j, n, G = 'yellow') {
      k.at(0, 0.42, 0, () => k.ring(0.92, 0.34, 0, 0, 0, [G, G, 'white'], { n: 24, m: 9 }), 0, PI / 2);
      k.lathe(
        [
          [0.9, 0.12],
          [0.9, 0.24],
          [0, 0.24]
        ],
        mix(G, 'white', 0.5),
        20
      );
      k.box(1.2, 0.3, 0.6, 0, 0.24, -0.5, 'white', 0.08);
      if (!j)
        k.at(0, 0.7, 1.1, () => {
          k.lathe(
            [
              [0.34, 0],
              [0.26, 0.6]
            ],
            G,
            12
          );
          k.ball(0.46, 0, 0.95, 0, G, 14);
          k.blob(0.26, 0.1, 0.3, 0, 0.86, 0.48, 'orange', { n: 10, m: 6 });
          eyes(k, 0, 1.12, 0.3, 0.13, 0.22);
          k.at(0, 1.38, 0, () =>
            k.lathe(
              [
                [0.08, 0],
                [0, 0.34]
              ],
              'orange',
              6
            )
          );
        });
    }
  },
  unicorn: {
    n: 'Unicorn',
    make(k, j, n, G = 'white') {
      tub(k, mix(G, 'pink', 0.35), 'purple');
      if (j == n - 1)
        for (let i = 0; i < 6; i++)
          k.pipe(
            [
              [(i - 2.5) * 0.14, 0.9, -1.1],
              [(i - 2.5) * 0.18, 1.05, -1.7],
              [(i - 2.5) * 0.24, 0.55, -2.3]
            ],
            0.1,
            RAINBOW[i],
            5
          );
      if (!j)
        k.at(0, 0.6, 1.1, () => {
          k.rod([0, 0, 0], [0, 0.9, 0.35], 0.4, G, 12);
          k.blob(0.42, 0.42, 0.62, 0, 1.15, 0.6, G, { e: 0.85, f: 0.85, n: 16, m: 10 });
          k.blob(0.3, 0.26, 0.3, 0, 1, 1.12, 'pink', { n: 12, m: 7 });
          eyes(k, 0, 1.3, 0.82, 0.12, 0.3);
          k.at(
            0,
            1.5,
            0.62,
            () =>
              k.lathe(
                [
                  [0.12, 0],
                  [0, 0.85]
                ],
                'gold',
                9
              ),
            0,
            0.4
          );
          for (const s of [-1, 1])
            k.at(
              s * 0.25,
              1.45,
              0.35,
              () =>
                k.lathe(
                  [
                    [0.12, 0],
                    [0, 0.35]
                  ],
                  G,
                  6
                ),
              0,
              0,
              -s * 0.3
            );
          for (let i = 0; i < 6; i++) k.blob(0.14, 0.24, 0.16, 0, 1.55 - i * 0.2, 0.22 - i * 0.1, RAINBOW[i], { n: 9, m: 6 });
        });
    }
  },
  racer: {
    n: 'Race car',
    make(k, j, n, G = 'orange') {
      k.box(1.7, 0.3, 2.3, 0, 0.06, 0, INK, 0.08, 1);
      k.box(1.5, 0.45, 2.2, 0, 0.3, 0, G, 0.14);
      for (const s of [-1, 1]) {
        k.box(0.24, 0.6, 1.5, s * 0.8, 0.3, -0.1, G, 0.1);
        k.box(0.1, 0.1, 2, s * 0.5, 0.76, 0, 'white', 0.02);
        for (const z of [-0.8, 0.8])
          k.at(
            s * 0.92,
            0.26,
            z,
            () => {
              k.cyl(0.36, 0.26, 0, -0.13, 0, '#23252f', { n: 14 });
              k.cyl(0.18, 0.3, 0, -0.15, 0, 'steel', { n: 10 });
            },
            0,
            0,
            PI / 2
          );
      }
      if (!j) {
        k.at(
          0,
          0.3,
          1.1,
          () =>
            k.lathe(
              [
                [0.74, 0],
                [0.6, 0.5],
                [0.2, 1]
              ],
              G,
              4
            ),
          PI / 4,
          PI / 2
        );
        k.box(1.9, 0.12, 0.5, 0, 0.18, 1.9, 'white', 0.04, 1);
        k.on('b', () => {
          for (const s of [-1, 1]) k.ball(0.13, s * 0.45, 0.5, 1.62, '#fff0b8', 7);
        });
      }
      if (j == n - 1) {
        for (const s of [-1, 1]) k.box(0.1, 0.6, 0.12, s * 0.55, 0.7, -1.05, INK, 0.02);
        k.box(1.8, 0.12, 0.5, 0, 1.28, -1.1, 'white', 0.04, 1);
      }
    }
  }
};
// a short piece of rails for the pictures on the buttons
function railSample(k, style, bit = 0) {
  const was = kstyle,
    C1 = Object.create(Coaster.prototype),
    n = 24,
    D = new Float32Array((n + 1) * 13);
  kstyle = { ...KPLAIN, ...style };
  for (let i = 0; i <= n; i++) {
    const x = (i - n / 2) * 0.4,
      y = bit ? 1.6 : 2 + cos(x * 1.05) * 0.8,
      m = bit ? 0 : -sin(x * 1.05) * 0.84,
      l = hypot(1, m);
    D.set([x, y, 0, 0, 0, -1, -m / l, 1 / l, 0, 1 / l, m / l, 0, 0], i * 13);
  }
  Object.assign(C1, { list: [{ i: -1, c: { ...newCell(), ks: bit } }], shut: false, n, d: 0.4, len: n * 0.4, D });
  C1.build(k);
  kstyle = was;
}
// find the lines drawn on the squares and build a coaster for each
function coasterPlan() {
  const P = cells.flatMap((c, i) => (c.k ? [i] : [])),
    FQ = frees.filter(q => !q.wip),
    s =
      (FQ.length ? JSON.stringify([FQ, kstyle, coasterCar, base, W]) + cells.map((c, i) => (shaped(c) || c.b ? i : '')).join('') : '') +
      (P.length
        ? base +
          W +
          JSON.stringify([kstyle, coasterCar]) +
          '|' +
          P.map(i => {
            const c = cells[i];
            let h = 0;
            if (isHill(c))
              for (let z = 0; z < 4; z++)
                for (let x = 0; x < 4; x++) h = h * 1.01 + hill.h[(floor(i / W) * 4 + z) * hill.n + (i % W) * 4 + x];
            return [i, c.k, c.kh, c.ks, c.kc, c.t, c.h, c.o, c.l, c.a, c.g, h];
          }).join(';')
        : '');
  if (s == coasterLook) return;
  coasterLook = s;
  const old = coasters;
  coasters = [];
  const seen = new Set(),
    ends = P.filter(i => sides(cells[i].k).length == 1);
  for (const i0 of ends.concat(P)) {
    if (seen.has(i0) || !sides(cells[i0].k).length) continue;
    const L = [];
    let i = i0,
      a = sides(cells[i].k).length == 1 ? -1 : sides(cells[i].k)[0],
      shut = false;
    while (i >= 0 && !seen.has(i)) {
      seen.add(i);
      const b = sides(cells[i].k).find(d => d != a);
      L.push({ i, a, b: b === undefined ? -1 : b });
      if (b === undefined) {
        i = -1;
        break;
      }
      const j = kjoined(i, b);
      if (j == i0) {
        shut = true;
        break;
      }
      a = opp(b);
      i = j;
    }
    if (L.length < 3) continue;
    const c = new Coaster(L, shut),
      w = old.find(o => !o.free && o.list.some(q => q.i == i0));
    if (w) {
      c.s = (w.s / w.len) * c.len;
      c.v = w.v;
      c.wait = 0;
      c.away = true;
      if (ride && ride.c == w) ride.c = c;
      c.place();
    }
    coasters.push(c);
  }
  FQ.forEach((q, n) => {
    const c = new FreeCoaster(q),
      w = old.filter(o => o.free)[n];
    if (w) {
      c.s = (w.s / w.len) * c.len;
      c.v = w.v;
      c.wait = 0;
      c.away = true;
      if (ride && ride.c == w) ride.c = c;
      c.place();
    }
    coasters.push(c);
  });
  old.forEach(o => o.drop());
  if (ride && ride.k == 'coaster' && !coasters.includes(ride.c)) leaveRide();
}
// which square of a coaster is under the finger?
function coasterAt(x, y) {
  const r = aim(x, y);
  let best = -1,
    bd = 1.5;
  for (const c of coasters)
    if (!c.free)
      for (let i = 0; i <= c.n; i += 2) {
        _v.set(c.D[i * 13], c.D[i * 13 + 1], c.D[i * 13 + 2]);
        const d = sqrt(r.distanceSqToPoint(_v)) - r.origin.distanceTo(_v) * 0.004;
        if (d < bd) {
          bd = d;
          best = c.list[c.D[i * 13 + 12]].i;
        }
      }
  return best;
}
// one tap builds a whole coaster: a winding ring with a long straight for a loop and a twist, and a big first drop
function magicCoaster() {
  const bad = i =>
      i < 0 ||
      cells[i].k ||
      (TALLNESS[cells[i].o] || 0) > 12 ||
      (isHill(cells[i]) && hill.h[(floor(i / W) * 4 + 2) * hill.n + (i % W) * 4 + 2] > 16),
    free = i => !cells[i].t && !cells[i].o && !cells[i].g;
  let best = null;
  for (let go = 0; go < 90; go++) {
    const w = min(W, go < 60 ? 6 + ((random() * 3) | 0) : 5),
      h = min(H, 3 + ((random() * 2) | 0)),
      x0 = (random() * (W - w + 1)) | 0,
      z0 = (random() * (H - h + 1)) | 0;
    let P = rect(x0, z0, x0 + w - 1, z0 + h - 1).map(p => at(...p));
    if (P.some(bad)) continue;
    const N0 = P.length,
      up = random() < 0.5,
      run = up ? P.slice(0, w) : P.slice(w + h - 2, w + h - 2 + w),
      quay = up ? P.slice(w + h - 2 + 1, w + h - 2 + 4) : P.slice(1, 4),
      hold = (a, b) => (run.includes(a) && run.includes(b)) || (quay.includes(a) && quay.includes(b)),
      aim = min(36, W * H * 0.24) + random() * 8;
    for (let n = 0; n < 600 && P.length < aim; n++) {
      const k = (random() * P.length) | 0,
        a = P[k],
        b = P[(k + 1) % P.length],
        d = (random() * 4) | 0,
        p = nb(a, d),
        q = nb(b, d);
      if (hold(a, b) || bad(p) || bad(q) || P.includes(p) || P.includes(q)) continue;
      P.splice(k + 1, 0, p, q);
    }
    const cost =
      P.reduce((s, i) => s + (cells[i].t ? 1 : 0) + (cells[i].o ? 0.7 : 0) + (cells[i].g ? 0.5 : 0), 0) -
      P.length * 0.8 +
      quay.filter(i => !free(i)).length * 1.5 +
      run.filter(i => cells[i].t || isHill(cells[i])).length;
    if (!best || cost < best.cost) best = { P, cost, run, quay };
  }
  if (!best) return false;
  let { P, run, quay } = best;
  const N = P.length,
    s0 = P.indexOf(quay[0]);
  P = P.map((_, n) => P[(n + s0) % N]);
  P.forEach((i, n) => kjoin(i, P[(n + 1) % N]));
  const at0 = P.indexOf(run[2]),
    l = isStraight(cells[run[2]].k) && isStraight(cells[run[1]].k) && isStraight(cells[run[3]].k) ? at0 : -1,
    L1 = l < 0 ? round(N * 0.45) : l,
    pk = clamp(L1 - 4, 3, max(3, L1 - 2)),
    top = min(11, round(2 + (pk - 1) * 2.3)),
    M = [
      [0, 1],
      [1, 1],
      [pk, top],
      [L1 - 1, 1],
      [L1 + 1, 1],
      [L1 + 2, 2]
    ];
  let low = false;
  for (let n = L1 + 5, y = 6.5; n < N - 3; n += 3, low = !low) {
    M.push([n, low ? 1.6 : y]);
    if (!low) y *= 0.72;
  }
  M.push([N - 2, 1], [N, 1]);
  P.forEach((i, n) => {
    let j = 0;
    while (j < M.length - 2 && M[j + 1][0] < n) j++;
    const [a, p] = M[j],
      [b, q] = M[j + 1];
    cells[i].kh = clamp(round(lerp(p, q, clamp((n - a) / (b - a || 1), 0, 1))), 0, KHIGH);
  });
  if (l >= 0) cells[P[l]].ks = 1;
  const T = P.map((i, n) => n)
    .filter(n => n > 2 && n < N - 2 && abs(n - l) > 1 && isStraight(cells[P[n]].k) && !P.some((q, m) => abs(m - n) == 1 && cells[q].ks))
    .sort((a, b) => cells[P[a]].kh - cells[P[b]].kh);
  if (T.length) cells[P[T[0]]].ks = 2;
  // where it crosses a sea, part of it runs under water
  let run2 = 0,
    dip = [0, 0];
  for (let n = 3; n <= N - 2; n++) {
    const i = P[n % N],
      ok = n < N - 2 && cells[i].g == 4 && !cells[i].ks && abs(n - l) > 2 && !tubeAt(i);
    run2 = ok ? run2 + 1 : 0;
    if (run2 > dip[1]) dip = [n - run2 + 1, run2];
  }
  if (dip[1] > 3) {
    for (let q = 0; q < dip[1]; q++) cells[P[dip[0] + q]].kh = [1, -1, -3][min(2, q, dip[1] - 1 - q)];
    for (let g = 0; g < 12; g++)
      P.forEach((i, n) => {
        for (const j of [P[(n + 1) % N], P[(n + N - 1) % N]]) cells[i].kh = min(cells[i].kh, cells[j].kh + KSTEP);
      });
  }
  return P;
}
