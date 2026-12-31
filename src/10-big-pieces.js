/* ----- Big pieces: whole buildings made of loose bricks, so that you can change every brick afterwards -----
   size(s) gives width, height and depth for the sizes 1 to 4; make(put, s, c, r) builds it with put(x, level, z, shape, colour, turn) */
const TONES = ['red', 'orange', 'yellow', 'teal', 'sky', 'blue', 'purple', 'pink', 'white', 'cream', 'tan', 'grey', 'lime'],
  other = (c, r) => {
    let q;
    do q = TONES[(r() * TONES.length) | 0];
    while (q == c);
    return q;
  };
const STAMPS = {
  house: {
    n: 'House',
    size: s => [2 + 2 * s, 2 + s + (s > 2) + 1 + s, 2 + 2 * s],
    make(put, s, c, r) {
      const n = 2 + 2 * s,
        h = 2 + (s > 1) + (s > 2) * (s - 1),
        w = c || other('', r),
        roof = other(w, r);
      for (let l = 0; l < h; l++)
        for (let x = 0; x < n; x++)
          for (let z = 0; z < n; z++) {
            if (x && z && x < n - 1 && z < n - 1) continue;
            const door = z == n - 1 && x == n >> 1 && l < 2,
              win = l % 3 == 1 && !((x + z) % 2) && ((x > 0 && x < n - 1) || (z > 0 && z < n - 1));
            put(x, l, z, door ? 7 : win ? 6 : 0, door ? 'brown' : w, z == n - 1 ? 2 : z == 0 ? 0 : x == 0 ? 3 : 1);
          }
      for (let j = 0; j < n / 2; j++)
        for (let x = 0; x < n; x++) {
          put(x, h + j, n - 1 - j, 2, roof, 2);
          put(x, h + j, j, 2, roof, 0);
          if (x == 0 || x == n - 1) for (let z = j + 1; z < n - 1 - j; z++) put(x, h + j, z, j == 0 && z == n >> 1 ? 6 : 0, w, 1);
        }
      put(1, h + (n >> 1), n >> 1, 3, 'grey');
      if (s > 1) for (const x of [0, n - 1]) put(x, 0, n, 14, 'hot');
    }
  },
  tower: {
    n: 'Skyscraper',
    size: s => [[4, 4, 6, 8][s - 1], [9, 18, 32, 54][s - 1] + 3, [4, 4, 6, 8][s - 1]],
    make(put, s, c, r) {
      const n = [4, 4, 6, 8][s - 1],
        h = [9, 18, 32, 54][s - 1],
        w = c || other('', r),
        e = other(w, r),
        kind = (r() * 3) | 0,
        step = s > 2 && r() < 0.6 ? round(h * 0.62) : 99;
      for (let l = 0; l < h; l++) {
        const q = l >= step ? 1 : 0;
        for (let x = q; x < n - q; x++)
          for (let z = q; z < n - q; z++) {
            const side = x == q || z == q || x == n - 1 - q || z == n - 1 - q,
              edge = (x == q || x == n - 1 - q) && (z == q || z == n - 1 - q);
            if (!side && l < h - 1 && l != step - 1) continue;
            const door = !l && z == n - 1 && (x == n / 2 || x == n / 2 - 1);
            put(
              x,
              l,
              z,
              door ? 7 : !side || edge || l % 4 == 3 || l == h - 1 || l == step - 1 ? 0 : kind == 1 ? 5 : 6,
              door ? 'brown' : !side ? 'grey' : l % 4 == 3 || (edge && kind == 2) ? e : kind == 1 && !edge ? 'sky' : w,
              z == n - 1 - q ? 2 : z == q ? 0 : x == q ? 3 : 1
            );
            if (door) put(x, l + 1, z, 7, 'brown', 2);
          }
      }
      const q = step < 99 ? 1 : 0;
      put(n >> 1, h, n >> 1, 12, 'white');
      put(n >> 1, h + 1, n >> 1, 8, 'red');
      put(q, h, q, 8, 'yellow');
      put(n - 1 - q, h, n - 1 - q, 22, e);
    }
  },
  castle: {
    n: 'Castle',
    size: s => [6 + 2 * s, 7 + 2 * s, 6 + 2 * s],
    make(put, s, c, r) {
      const n = 6 + 2 * s,
        h = 3 + s,
        w = c || 'grey',
        e = other(w, r);
      for (let l = 0; l < h; l++)
        for (let x = 0; x < n; x++)
          for (let z = 0; z < n; z++) {
            if (x && z && x < n - 1 && z < n - 1) continue;
            const gate = z == n - 1 && abs(x - (n - 1) / 2) < 1 && l < 3;
            if (gate) {
              if (l < 2) put(x, l, z, 7, 'brown', 2);
              continue;
            }
            if (l == h - 1 && (x + z) % 2) continue;
            put(x, l, z, l == 2 && (x + z) % 3 == 0 ? 6 : 0, w, z == n - 1 ? 2 : z == 0 ? 0 : x == 0 ? 3 : 1);
          }
      for (const x of [0, n - 2])
        for (const z of [0, n - 2]) {
          for (let l = 0; l < h + 3; l++)
            for (const [u, v] of [
              [0, 0],
              [1, 0],
              [0, 1],
              [1, 1]
            ])
              put(x + u, l, z + v, 3, w);
          for (const [u, v] of [
            [0, 0],
            [1, 0],
            [0, 1],
            [1, 1]
          ])
            put(x + u, h + 3, z + v, 4, e);
          put(x, h + 4, z, 22, e);
        }
      for (let l = 0; l < h + 1; l++)
        for (let x = 2; x < n - 2; x++)
          for (let z = 1; z < 4; z++)
            if (x == 2 || x == n - 3 || z == 1 || z == 3 || l == h)
              put(x, l, z, l > 0 && l < h && (x + z + l) % 3 == 0 ? 6 : 0, l == h ? e : w, 2);
    }
  },
  pyramid: {
    n: 'Pyramid',
    size: s => [[8, 14, 22, 36][s - 1], [4, 7, 11, 18][s - 1] + 1, [8, 14, 22, 36][s - 1]],
    make(put, s, c, r) {
      const n = [8, 14, 22, 36][s - 1];
      for (let l = 0; l < n / 2; l++)
        for (let x = l; x < n - l; x++)
          for (let z = l; z < n - l; z++)
            if (x == l || z == l || x == n - 1 - l || z == n - 1 - l) put(x, l, z, 0, l > n / 2 - 3 ? 'gold' : c || 'tan');
      put(n >> 1, n / 2, n >> 1, 8, 'yellow');
    }
  },
  ball: {
    n: 'Ball',
    size: s => [[5, 9, 13, 21][s - 1], [8, 15, 22, 35][s - 1], [5, 9, 13, 21][s - 1]],
    make(put, s, c, r) {
      const n = [5, 9, 13, 21][s - 1],
        h = [8, 15, 22, 35][s - 1],
        R1 = n / 2,
        inn = (x, l, z) => hypot((x + 0.5 - R1) * 2, (l + 0.5 - h / 2) * B, (z + 0.5 - R1) * 2) < R1 * 2;
      for (let l = 0; l < h; l++)
        for (let x = 0; x < n; x++)
          for (let z = 0; z < n; z++)
            if (
              inn(x, l, z) &&
              !(inn(x + 1, l, z) && inn(x - 1, l, z) && inn(x, l, z + 1) && inn(x, l, z - 1) && inn(x, l + 1, z) && inn(x, l - 1, z))
            )
              put(x, l, z, 0, c || RAINBOW[floor((l / h) * 6)]);
    }
  },
  gate: {
    n: 'Big gate',
    size: s => [6 + 2 * s, 7 + 3 * s, 2],
    make(put, s, c, r) {
      const n = 6 + 2 * s,
        h = 6 + 3 * s,
        w = c || other('', r),
        e = other(w, r);
      for (let z = 0; z < 2; z++) {
        for (let l = 0; l < h; l++) for (const x of [0, n - 1]) put(x, l, z, 0, l % 3 == 2 ? e : w);
        for (let x = 1; x < n - 1; x++)
          for (let l = h - 3; l < h; l++) if (l > h - 3 || x == 1 || x == n - 2) put(x, l, z, 0, l == h - 1 ? e : w);
        for (let x = 0; x < n; x += 2) put(x, h, z, 3, w);
      }
      put(n >> 1, h, 0, 22, e);
    }
  },
  wall: {
    n: 'Great wall',
    size: s => [[8, 16, 28, 48][s - 1], 5 + s, 3],
    make(put, s, c, r) {
      const n = [8, 16, 28, 48][s - 1],
        h = 3 + s,
        w = c || 'tan';
      for (let x = 0; x < n; x++) {
        for (let l = 0; l < h; l++) for (const z of l == h - 1 ? [0, 1, 2] : [0, 2]) put(x, l, z, 0, l % 2 ? w : mixName(w));
        for (const z of [0, 2]) if (x % 2 == 0) put(x, h, z, 0, w);
        if (x % 12 == 0 && x) {
          for (const z of [0, 2]) for (let l = h; l < h + 2; l++) put(x, l, z, 0, w);
          put(x, h + 1, 1, 0, w);
        }
      }
    }
  },
  bridge: {
    n: 'Long bridge',
    size: s => [[12, 20, 32, 52][s - 1], 4 + 2 * s, 4],
    make(put, s, c, r) {
      const n = [12, 20, 32, 52][s - 1],
        h = 3 + 2 * s,
        w = c || 'red';
      for (let x = 0; x < n; x++) {
        for (let z = 0; z < 4; z++) put(x, h, z, 1, 'grey');
        for (const z of [0, 3]) put(x, h + 1, z, 9, w, 2);
        if (x % 5 == 0 || x == n - 1) for (let l = 0; l < h; l++) for (const z of [0, 3]) put(x, l, z, 0, w);
        else if ((x + 1) % 5 < 2) for (const z of [0, 3]) put(x, h - 1, z, 0, w);
      }
    }
  },
  steps: {
    n: 'Stairs up',
    size: s => [2 + s, [6, 12, 22, 40][s - 1], [6, 12, 22, 40][s - 1]],
    make(put, s, c, r) {
      const n = [6, 12, 22, 40][s - 1];
      for (let i = 0; i < n; i++)
        for (let x = 0; x < 2 + s; x++) {
          put(x, i, n - 1 - i, 11, c || RAINBOW[i % 6], 2);
          if (i && (x == 0 || x == 1 + s)) put(x, i - 1, n - 1 - i, 0, 'white');
          if (i % 4 == 0) for (let l = 0; l < i - 1; l++) if (x == 0 || x == 1 + s) put(x, l, n - 1 - i, 12, 'white');
        }
    }
  },
  bigtree: {
    n: 'Giant tree',
    size: s => [3 + 4 * s, 6 + 6 * s, 3 + 4 * s],
    make(put, s, c, r) {
      const n = 3 + 4 * s,
        h = 6 + 6 * s,
        m = n >> 1,
        q = n / 2,
        t = s > 2 ? 1 : 0;
      for (let l = 0; l < h * 0.6; l++) for (let x = -t; x <= t; x++) for (let z = -t; z <= t; z++) put(m + x, l, m + z, 0, 'brown');
      const inn = (x, l, z) =>
        hypot((x - m) * 2, (l - h * 0.66) * B, (z - m) * 2) < q * 2 * (0.86 + 0.2 * bumps(x / 1.7 + 9, z / 1.7 + l / 2.2)) && l > h * 0.34;
      for (let l = 0; l < h; l++)
        for (let x = 0; x < n; x++)
          for (let z = 0; z < n; z++)
            if (
              inn(x, l, z) &&
              !(inn(x + 1, l, z) && inn(x - 1, l, z) && inn(x, l, z + 1) && inn(x, l, z - 1) && inn(x, l + 1, z) && inn(x, l - 1, z))
            )
              put(x, l, z, 10, c || (r() < 0.1 ? 'lime' : 'green'));
    }
  },
  volcano3: {
    n: 'Lava mountain',
    size: s => [[9, 13, 21, 31][s - 1], [6, 10, 17, 28][s - 1], [9, 13, 21, 31][s - 1]],
    make(put, s, c, r) {
      const n = [9, 13, 21, 31][s - 1],
        h = [6, 10, 17, 28][s - 1],
        m = (n - 1) / 2,
        top = (x, z) => {
          const d = hypot(x - m, z - m) / (m + 0.5);
          return d > 1 ? 0 : d < 0.24 ? h * 0.72 : h * (1 - (d - 0.24) / 0.76) ** 1.15 + r2(x, z) * 1.6;
        },
        r2 = (x, z) => rng(x * 97 + z * 41)(),
        H1 = (x, z) => (x < 0 || z < 0 || x >= n || z >= n ? 0 : floor(top(x, z)));
      for (let x = 0; x < n; x++)
        for (let z = 0; z < n; z++) {
          const t = H1(x, z),
            low = min(H1(x + 1, z), H1(x - 1, z), H1(x, z + 1), H1(x, z - 1)),
            d = hypot(x - m, z - m) / (m + 0.5),
            river = abs(x - m - sin(z * 0.7) * 1.2) < 0.8 && z > m;
          for (let l = max(0, min(low, t - 1)); l < t; l++)
            put(
              x,
              l,
              z,
              (d < 0.24 && l == t - 1) || river ? 16 : 0,
              d < 0.24 || river ? 'orange' : c || (r2(x + l, z) < 0.3 ? 'dark' : 'slate')
            );
        }
    }
  },
  heart: {
    n: 'Heart',
    size: s => [[9, 9, 15, 25][s - 1], [10, 10, 18, 32][s - 1], s > 1 ? 2 : 1],
    make(put, s, c, r) {
      const n = [9, 9, 15, 25][s - 1],
        h = [10, 10, 18, 32][s - 1];
      for (let x = 0; x < n; x++)
        for (let l = 0; l < h; l++) {
          const u = ((x + 0.5 - n / 2) / (n / 2)) * 1.2,
            v = ((l + 0.5) / h) * 2.35 - 1.05,
            q = u * u + v * v - 1;
          if (q * q * q - u * u * v * v * v < 0) for (let z = 0; z < (s > 1 ? 2 : 1); z++) put(x, l, z, 0, c || 'hot');
        }
    }
  },
  ringo: {
    n: 'Big ring',
    size: s => [[7, 11, 17, 27][s - 1], [12, 19, 29, 45][s - 1], 2],
    make(put, s, c, r) {
      const n = [7, 11, 17, 27][s - 1],
        h = [12, 19, 29, 45][s - 1];
      for (let x = 0; x < n; x++)
        for (let l = 0; l < h; l++) {
          const d = hypot((x + 0.5 - n / 2) * 2, (l + 0.5 - h / 2) * B) / n;
          if (d < 1 && d > 1 - 3.2 / n)
            for (let z = 0; z < 2; z++) put(x, l, z, 0, c || RAINBOW[floor((atan2(l - h / 2, x - n / 2) / PI + 1) * 6) % 6]);
        }
    }
  },
  name: {
    n: 'Name in bricks',
    size: s => {
      const b = letters(sign, [9, 11, 15, 21][s - 1]);
      return [max(1, b.w), max(1, b.h), s > 2 ? 2 : 1];
    },
    make(put, s, c, r) {
      const b = letters(sign, [9, 11, 15, 21][s - 1]);
      for (let y = 0; y < b.h; y++)
        for (let x = 0; x < b.w; x++)
          if (b.on[y * b.w + x]) for (let z = 0; z < (s > 2 ? 2 : 1); z++) put(x, b.h - 1 - y, z, 0, c || RAINBOW[b.no[x] % 6]);
    }
  }
};
const mixName = c => ({ tan: 'cream', white: 'grey', red: 'orange', grey: 'slate', blue: 'sky', brown: 'tan' })[c] || c;
// a word as a grid of little squares, read from letters that are painted very small
function letters(s, h) {
  s = (s.trim() || 'HELLO').slice(0, 14);
  const key = s + h;
  if (letters.k == key) return letters.v;
  const cv = document.createElement('canvas'),
    g = cv.getContext('2d'),
    F = `800 ${h + 3}px "Baloo 2", Arial, sans-serif`;
  g.font = F;
  const L = [...s],
    X = [];
  let w = 1;
  for (const q of L) {
    X.push(w);
    w += Math.ceil(g.measureText(q).width) + 1;
  }
  cv.width = w + 2;
  cv.height = h * 2;
  g.font = F;
  g.textBaseline = 'middle';
  g.fillStyle = '#000';
  L.forEach((q, i) => g.fillText(q, X[i], h));
  const D = g.getImageData(0, 0, cv.width, cv.height).data,
    on = (x, y) => D[(y * cv.width + x) * 4 + 3] > 120;
  let y0 = h * 2,
    y1 = 0;
  for (let y = 0; y < h * 2; y++)
    for (let x = 0; x < cv.width; x++)
      if (on(x, y)) {
        y0 = min(y0, y);
        y1 = max(y1, y);
      }
  if (y1 < y0) return { w: 1, h: 1, on: [0], no: [0] };
  const v = { w: cv.width, h: y1 - y0 + 1, on: [], no: [] };
  for (let y = y0; y <= y1; y++) for (let x = 0; x < cv.width; x++) v.on.push(on(x, y) ? 1 : 0);
  for (let x = 0; x < cv.width; x++) v.no.push(X.filter(q => q <= x).length);
  letters.k = key;
  letters.v = v;
  return v;
}
// put a big piece on the place that was touched, with its front to you; gaps under it are filled
function stamp3(id, s, c, gx, l0, gz, turn, seed) {
  const T = STAMPS[id],
    [w, , d] = T.size(s),
    x0 = gx - ((turn % 2 ? d : w) >> 1),
    z0 = gz - ((turn % 2 ? w : d) >> 1),
    r = rng(seed);
  let n = 0;
  const foot = new Set(),
    at4 = (x, z) => (turn == 2 ? [x, z] : turn == 0 ? [w - 1 - x, d - 1 - z] : turn == 1 ? [z, w - 1 - x] : [d - 1 - z, x]);
  T.make(
    (x, l, z, shape, q, t = 2) => {
      const [u, v] = at4(x, z),
        X = x0 + u,
        Z = z0 + v;
      if (!onMap(X, Z) || landAt(X, l0 + l, Z)) return;
      if (setBrick(X, l0 + l, Z, valueOf(shape, q, (t + turn + 2) & 3))) n++;
      if (!l) foot.add(X + Z * 4096);
    },
    s,
    c,
    r
  );
  for (const f of foot) {
    const X = f & 4095,
      Z = f >> 12;
    for (let l = l0 - 1; l > l0 - 16 && !landAt(X, l, Z) && brickAt(X, l, Z) < 0; l--) setBrick(X, l, Z, valueOf(0, 'grey'));
    const c1 = cells[homeOf(X, Z)];
    if (c1.o && l0 * B < baseY(homeOf(X, Z)) + (TALLNESS[c1.o] || 3)) {
      c1.o = c1.oc = '';
      dirtyB.add(homeOf(X, Z));
    }
  }
  return n;
}
function stampHere(q) {
  const l = q.ny > 0 || q.nx || q.nz ? q.l + (q.ny > 0 ? 1 : 0) : q.l;
  let id = BT.stamp;
  if (id == 'random') id = ['house', 'tower', 'tower', 'castle', 'ball', 'bigtree', 'pyramid', 'heart', 'gate'][(random() * 9) | 0];
  const n = stamp3(id, BT.big, BT.col, q.gx, l, q.gz, [2, 1, 0, 3][facing()], (random() * 1e9) | 0);
  if (!n) say('There is no room here');
  return n;
}

/* ----- One tap: mountains, a canyon with a lake, or a whole town of bricks ----- */
// how far every square is from something that should stay where it is
function farFrom(bad) {
  const D = cells.map((c, i) => (bad(c, i) ? 0 : 99));
  for (let n = 0; n < 2; n++) {
    for (let i = 0; i < D.length; i++)
      for (const d of [0, 3]) {
        const j = nb(i, d);
        D[i] = min(D[i], (j < 0 ? 1.5 : D[j]) + 1);
      }
    for (let i = D.length - 1; i >= 0; i--)
      for (const d of [1, 2]) {
        const j = nb(i, d);
        D[i] = min(D[i], (j < 0 ? 1.5 : D[j]) + 1);
      }
  }
  return D;
}
function rangeOf(up) {
  // up: peaks to climb; down: a canyon full of water
  const wild = c =>
      !c.o ||
      [
        'tree',
        'pine',
        'flowers',
        'mushroom',
        'jungle',
        'palm',
        'cactus',
        'lolly',
        'pond',
        'camp',
        'deer',
        'goats',
        'tigers',
        'animals'
      ].includes(c.o),
    near = i =>
      [0, 1, 2, 3].some(d => {
        const j = nb(i, d);
        return j >= 0 && (cells[j].o == 'station' || cells[j].a);
      }),
    D = farFrom((c, i) => !wild(c) || c.g == 1 || c.g == 4 || c.a || c.k || near(i) || (!up && (c.t || isHill(c)))),
    best = D.map((d, i) => [d, i])
      .filter(q => q[0] < 90)
      .sort((a, b) => b[0] - a[0]);
  if (!best.length || best[0][0] < 1.5) return 0;
  const P = [];
  for (const [d, i] of best) {
    if (P.length > (W * H > 400 ? 4 : 2) || d < 1.5) break;
    if (P.some(p => hypot((i % W) - (p[0] % W), floor(i / W) - floor(p[0] / W)) < 2.6)) continue;
    P.push([i, d]);
  }
  const n0 = setLandAt.n,
    R1 = P.map(([i, d], n) => ({
      x: (i % W) * 4 + 1 + random() * 2,
      z: floor(i / W) * 4 + 1 + random() * 2,
      r: min(22, 5 + d * 4.4),
      h: up ? min(52, 9 + d * 7.5) * (n ? 0.55 + random() * 0.4 : 1) : -min(15, 4 + d * 3)
    }));
  for (let gz = 0; gz < H * 4; gz++)
    for (let gx = 0; gx < W * 4; gx++) {
      const i = homeOf(gx, gz);
      if (!D[i] || !wild(cells[i])) continue;
      const edge = min(1, (D[i] - 0.4) / 1.6);
      let h = 0;
      for (const p of R1) {
        const d = hypot(gx - p.x, gz - p.z) / p.r;
        if (d >= 1) continue;
        const v = p.h * (1 - d ** 1.2) * (0.8 + 0.45 * bumps(gx / 3.7, gz / 3.7));
        h = up ? max(h, v) : min(h, v);
      }
      h *= edge;
      if (abs(h) < 1) continue;
      const c = cells[i];
      if (c.o) c.o = c.oc = '';
      const was = heightAt(gx, gz);
      setLandAt(gx, gz, up ? max(was, h) : min(was, h));
    }
  if (!up)
    cells.forEach((c, i) => {
      if (shaped(c) && dirtyB.has(i) && c.f.some(v => v < -1)) c.wt = 1;
    });
  return setLandAt.n - n0;
}
function blockTown() {
  const free = cells
    .map((c, i) => i)
    .filter(i => {
      const c = cells[i];
      return (
        !c.t &&
        !c.b &&
        (!c.g || (shaped(c) && c.f.every(v => v == c.f[0]) && c.f[0] >= 0)) &&
        (!c.o || ['tree', 'pine', 'flowers', 'mushroom', 'jungle', 'pond', 'deer'].includes(c.o))
      );
    })
    .sort(() => random() - 0.5)
    .slice(0, 30);
  let n = 0;
  for (const i of free) {
    const c = cells[i],
      l = shaped(c) ? c.f[0] : 0;
    c.o = c.oc = '';
    dirtyB.add(i);
    const q = random(),
      id = q < 0.5 ? 'tower' : q < 0.8 ? 'house' : q < 0.9 ? 'bigtree' : 'pyramid',
      s = id == 'tower' ? 1 + (random() < 0.4) : 1,
      x = (i % W) * 4 + 2,
      z = floor(i / W) * 4 + 2;
    n += stamp3(id == 'bigtree' || id == 'pyramid' ? 'house' : id, s, '', x, l, z, (random() * 4) | 0, (random() * 1e9) | 0);
  }
  return n;
}
