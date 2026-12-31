  /* ----- The town of Neon Nagar: towers, lanes, shops, squares. Every block is made by dice that always fall the same way ----- */
  const NEONS = ['#ff2e88', '#19e3ff', '#ffd93a', '#ff7a1f', '#3dff9e', '#9a6bff', '#ff4fd8', '#35a7ff'],
    WALLS = [
      '#3d4f96',
      '#7d3f72',
      '#2f7f88',
      '#b8563f',
      '#d8893b',
      '#4a557f',
      '#8b4d9e',
      '#c9a07a',
      '#dfb08a',
      '#566182',
      '#2f3d6e',
      '#a8405a',
      '#3a7a5c'
    ],
    DARKS = ['#262a44', '#312743', '#1f3345', '#3b2738', '#2b2f3a'],
    pickR = (r, L) => L[(r() * L.length) | 0];
  const face4 = f => f & 1; // 0 south, 1 east, 2 north, 3 west
  // a flat thing on side f of a body of w by d: u along the wall, y its underside, len by h, t thick
  const slab = (L, x, z, w, d, f, u, y, len, h, t, st, a, b, o) =>
    f & 1
      ? L.box(x + (f == 1 ? 1 : -1) * (w / 2 + t / 2), y, z + u, t, h, len, st, a, b, o)
      : L.box(x + u, y, z + (f ? -1 : 1) * (d / 2 + t / 2), len, h, t, st, a, b, o);
  const band = (L, x, y, z, w, d, c, h = 0.4, o = 0.3) => L.box(x, y, z, w + o * 2, h, d + o * 2, ST.neon, c, c, { p: 150 });
  const nCol = (r, th) => (th && r() < 0.62 ? th : pickR(r, NEONS));
  function chhatri(L, x, y, z, s, c, n) {
    L.box(x, y, z, s * 1.3, 0.3, s * 1.3, ST.plain, c);
    for (const i of [-1, 1])
      for (const j of [-1, 1]) L.box(x + i * s * 0.48, y + 0.3, z + j * s * 0.48, s * 0.12, s * 0.9, s * 0.12, ST.plain, c);
    L.box(x, y + 0.3 + s * 0.9, z, s * 1.36, s * 0.14, s * 1.36, ST.neon, n, n, { p: 120 });
    L.put('dome', x, y + 0.3 + s * 1.04, z, s * 1.12, s * 0.62, s * 1.12, ST.plain, c);
    L.cyl(x, y + s * 1.9, z, s * 0.1, s * 0.4, s * 0.1, ST.neon, n, n, { p: 200 });
  }
  function blade(L, x, z, w, d, f, u, y, h, c, r) {
    const id = 64 + ((r() * 32) | 0),
      t = h * 0.25,
      off = t / 2 + 0.5,
      o = { p: id, q: r() < 0.1 ? 200 : 0 };
    if (f & 1) L.box(x + (f == 1 ? 1 : -1) * (w / 2 + off), y, z + u, t, h, 0.5, ST.sign, c, c, o);
    else L.box(x + u, y, z + (f ? -1 : 1) * (d / 2 + off), 0.5, h, t, ST.sign, c, c, o);
    for (const q of [0.2, 0.8])
      if (f & 1) L.box(x + (f == 1 ? 1 : -1) * (w / 2 + 0.3), y + h * q, z + u, 0.8, 0.18, 0.18, ST.plain, '#20232f');
      else L.box(x + u, y + h * q, z + (f ? -1 : 1) * (d / 2 + 0.3), 0.18, 0.18, 0.8, ST.plain, '#20232f');
    const p = f & 1 ? [x + (f == 1 ? 1 : -1) * (w / 2 + 3), z + u] : [x + u, z + (f ? -1 : 1) * (d / 2 + 3)];
    if (y < 24) L.light(p[0], p[1], c, 13, 0.75);
  }
  const pickWord = r => {
    const i = (r() * 64) | 0;
    return i == 42 || i == 38 || i == 61 ? 0 : i;
  };
  const board = (L, x, z, w, d, f, u, y, h, c, r, id = pickWord(r), len = h * 2) =>
    slab(L, x, z, w, d, f, u, y, len, h, 0.35, ST.sign, c, c, { p: id, q: r() < 0.08 ? 200 : 0 });
  function roofTop(L, x, y, z, w, d, r, a, n, tall) {
    for (const f of [0, 1, 2, 3]) slab(L, x, z, w - (f & 1 ? 0 : 0), d, f, 0, y, f & 1 ? d : w, 1, -0.5, ST.plain, a);
    const m = min(w, d),
      P = () => [x + (r() - 0.5) * (w - 5), z + (r() - 0.5) * (d - 5)];
    for (let i = 0; i < 2 + r() * 3; i++) {
      const [u, v] = P();
      L.box(u, y, v, 1.8 + r() * 1.6, 1.2 + r(), 1.6 + r(), ST.box, '#aeb6c4', '#8a92a2');
    }
    const q = r();
    if (q < 0.3) {
      const [u, v] = P();
      L.cyl(u, y, v, 2.6, 2.8, 2.6, ST.plain, r() < 0.5 ? '#20242e' : '#2d6fd0');
      L.cyl(u, y + 2.8, v, 1, 0.4, 1, ST.plain, '#20242e');
    } else if (q < 0.5 && m > 11) {
      L.cyl(x, y, z, m * 0.72, 0.5, m * 0.72, ST.plain, '#3a4054');
      L.cyl(x, y + 0.5, z, m * 0.56, 0.06, m * 0.56, ST.neon, n, n, { p: 60 });
      L.cyl(x, y + 0.56, z, m * 0.5, 0.06, m * 0.5, ST.plain, '#3a4054');
    } else if (q < 0.72)
      for (let i = 0; i < 3; i++)
        chhatri(
          L,
          x + (i - 1) * m * 0.3,
          y,
          z + (i == 1 ? -1 : 1) * m * 0.18,
          m * 0.16 + 0.6,
          pickR(r, ['#e8b48a', '#d9785a', '#f0e3cf']),
          n
        );
    else if (q < 0.86) L.box(x, y, z, w * 0.6, 0.5, d * 0.6, ST.leaf, '#3fae49');
    if (tall) {
      const h = 5 + r() * 13;
      L.cyl(x + w * 0.2, y, z - d * 0.2, 0.5, h, 0.5, ST.plain, '#8a92a2');
      L.put('ball', x + w * 0.2, y + h - 0.3, z - d * 0.2, 0.9, 0.9, 0.9, ST.neon, '#ff3030', '#ff3030', { p: 255, q: 90 });
    }
  }
  const TOWER = {
    step(L, x, z, w, d, h, r, a, n, S) {
      let y = 3.3;
      const k = h > 110 ? 4 : h > 60 ? 3 : 2,
        st = r() < 0.45 ? ST.glass : ST.win,
        n2 = pickR(r, NEONS);
      for (let i = 0; i < k; i++) {
        const q = h * [0, 0.7, 0.5, 0.42][k - 1] ** (i ? 1 : 1) * (i ? 0.62 ** i * 1.25 : 1) * (k == 4 ? 0.92 : 1),
          s = 1 - i * 0.2,
          W = w * s,
          D = d * s;
        L.box(x, y, z, W, q, D, st, a, i % 2 ? n2 : n, { p: 110 + r() * 60, solid: 1, sky: 1 });
        band(L, x, y + q - 0.2, z, W, D, i % 2 ? n2 : n, 0.5);
        if (!i && r() < 0.7)
          for (const u of [-1, 1])
            for (const v of [-1, 1]) L.box(x + u * W * 0.5, y, z + v * D * 0.5, 0.7, q, 0.7, ST.neon, n, n, { p: 90 });
        y += q;
      }
      roofTop(L, x, y, z, w * (1 - (k - 1) * 0.2), d * (1 - (k - 1) * 0.2), r, a, n, 1);
      S.top = y;
    },
    slab(L, x, z, w, d, h, r, a, n, S) {
      const wide = r() < 0.5,
        W = wide ? w : w * 0.56,
        D = wide ? d * 0.56 : d;
      L.box(x, 3.3, z, w, 9, d, ST.shop, a, n, { p: 128, solid: 1 });
      L.box(x, 12.3, z, W, h, D, ST.glass, pickR(r, ['#1f5f8a', '#234a7a', '#5a2f6e', '#1c6a62', '#7a3a3f']), n, {
        p: 130,
        solid: 1,
        sky: 1
      });
      for (let i = 0; i < 4; i++)
        L.box(
          x + (wide ? (i - 1.5) * W * 0.3 : W * 0.5 * (i % 2 ? 1 : -1)),
          12.3,
          z + (wide ? D * 0.5 * (i % 2 ? 1 : -1) : (i - 1.5) * D * 0.3),
          0.55,
          h + 3,
          0.9,
          ST.neon,
          n,
          n,
          { p: 100 }
        );
      band(L, x, 11.8, z, w, d, n, 0.5);
      band(L, x, 12.3 + h, z, W, D, n, 0.7);
      roofTop(L, x, 12.3 + h, z, W, D, r, a, n, 1);
      S.top = 12.3 + h;
    },
    round(L, x, z, w, d, h, r, a, n, S) {
      const m = min(w, d);
      L.cyl(x, 3.3, z, m, h, m, r() < 0.5 ? ST.glass : ST.win, r() < 0.5 ? a : '#2a5f8f', n, { p: 130, sky: 1 });
      L.solid.push([x, z, m / 2, null, 3, 3.3 + h]);
      for (let y = 14; y < h; y += 13) L.cyl(x, 3.3 + y, z, m + 1.2, 0.6, m + 1.2, ST.neon, n, n, { p: 110 });
      L.cyl(x, 3.3 + h, z, m + 2, 1.2, m + 2, ST.plain, a);
      L.put('dome', x, 4.5 + h, z, m * 0.86, m * 0.5, m * 0.86, ST.glass, '#2a5f8f', n, { p: 200 });
      L.cyl(x, 4.5 + h + m * 0.5, z, 0.5, 9, 0.5, ST.neon, n, n, { p: 160 });
      S.top = 4.5 + h;
    },
    haveli(L, x, z, w, d, h, r, a, n, S) {
      // an old palace that never stopped growing
      const c = pickR(r, ['#e2a582', '#d9785a', '#e9c49a', '#c98a8a']),
        H1 = min(h, 96);
      L.box(x, 3.3, z, w, H1, d, ST.deco, c, n, { p: 130, solid: 1, sky: 1 });
      for (let y = 9; y < H1 - 5; y += 10.8) {
        band(L, x, 3.3 + y, z, w, d, c == '#e2a582' ? '#ffd9b0' : c, 0.5, 0.8);
        if (((y / 10.8) | 0) % 2 == 0)
          for (const f of [0, 1, 2, 3]) {
            slab(L, x, z, w, d, f, 0, 3.6 + y, (f & 1 ? d : w) * 0.34, 3.4, 1.6, ST.win, mix(c, 'white', 0.25), n, { p: 190 });
            slab(L, x, z, w, d, f, 0, 7 + y, (f & 1 ? d : w) * 0.4, 0.4, 2.2, ST.neon, n, n, { p: 90 });
          }
      }
      const y = 3.3 + H1;
      L.box(x, y, z, w + 2, 1, d + 2, ST.plain, mix(c, 'white', 0.3));
      for (const u of [-1, 1]) for (const v of [-1, 1]) chhatri(L, x + u * w * 0.4, y + 1, z + v * d * 0.4, 3.4, mix(c, 'white', 0.2), n);
      L.box(x, y + 1, z, w * 0.5, 5, d * 0.5, ST.deco, c, n, { p: 180 });
      L.put('dome', x, y + 6, z, w * 0.46, w * 0.34, d * 0.46, ST.tiles, mix(c, 'white', 0.3), c);
      L.cyl(x, y + 6 + w * 0.33, z, 0.6, 5, 0.6, ST.neon, n, n, { p: 200 });
      S.top = y;
    },
    pods(L, x, z, w, d, h, r, a, n, S) {
      const H1 = min(h, 88),
        s = 5.4,
        nx = max(2, (w / s) | 0),
        nz = max(2, (d / s) | 0);
      L.box(x, 3.3, z, w * 0.5, H1, d * 0.5, ST.tech, '#565d74', n, { solid: 1, sky: 1 });
      for (let y = 0; y < H1 - s; y += s)
        for (let i = 0; i < nx; i++)
          for (let j = 0; j < nz; j++) {
            if ((i && j && i < nx - 1 && j < nz - 1) || r() < 0.13) continue;
            const q = pickR(r, ['#f1ede2', '#e8e0d0', a, '#d3d8e4', a]);
            L.box(
              x + (i - (nx - 1) / 2) * s + (r() - 0.5),
              3.6 + y + (r() < 0.3 ? 1 : 0),
              z + (j - (nz - 1) / 2) * s + (r() - 0.5),
              s * 0.9,
              s * 0.84,
              s * 0.9,
              ST.win,
              q,
              r() < 0.5 ? n : '#ffd9a0',
              { p: 170 }
            );
          }
      L.wall(x, z, w, d, 3, 3 + H1);
      roofTop(L, x, 3.3 + H1, z, w * 0.6, d * 0.6, r, a, n, 1);
      S.top = 3.3 + H1;
    },
    gate(L, x, z, w, d, h, r, a, n, S) {
      const g = w * 0.3;
      for (const s of [-1, 1]) L.box(x + (s * (w - g)) / 2, 3.3, z, g, h, d, ST.win, a, n, { p: 140, solid: 1, sky: 1 });
      for (let y = h * 0.42; y < h; y += h * 0.3) {
        L.box(x, 3.3 + y, z, w - g * 2 + 1, h * 0.13, d * 0.8, ST.glass, '#28618f', n, { p: 170, solid: 1 });
        band(L, x, 3.3 + y, z, w - g * 2, d * 0.8, n, 0.5);
        L.box(x, 3.18 + y, z, w - g * 2 + 0.3, 0.14, d * 0.8 + 0.3, ST.plain, '#20243a');
      }
      L.box(x, 3.3 + h, z, w + 1.5, 4, d + 1.5, ST.tech, '#4c5470', n, { solid: 1 });
      band(L, x, 3.3 + h + 4, z, w + 1.5, d + 1.5, n, 0.6);
      roofTop(L, x, 7.3 + h, z, w, d, r, a, n, 1);
      S.top = 7 + h;
    },
    brick(L, x, z, w, d, h, r, a, n, S) {
      // homes with balconies, washing on lines and water tanks
      const H1 = min(h, 34),
        c = pickR(r, ['#b8563f', '#d8893b', '#c9a07a', '#a8405a', '#5f86a8', '#7fa36a', '#e0b48a']);
      L.box(x, 3.3, z, w, H1, d, ST.win, c, '#ffb35a', { p: 175, solid: 1, sky: 1 });
      for (const f of [0, 1, 2, 3])
        for (let y = 7; y < H1 - 3; y += 3.6)
          for (let u = -1; u < 2; u++) {
            if (r() < 0.52) continue;
            const U1 = u * (f & 1 ? d : w) * 0.3;
            slab(L, x, z, w, d, f, U1, 3.3 + y, 3.4, 0.3, 1.4, ST.plain, '#c8c2b8');
            slab(L, x, z, w + 2.4, d + 2.4, f, U1, 3.6 + y, 3.4, 1, 0.12, ST.lattice, '#3a3f52');
            const q = r();
            if (q < 0.3)
              slab(
                L,
                x,
                z,
                w + 2.7,
                d + 2.7,
                f,
                U1,
                3.2 + y,
                2.2,
                1.7,
                0.08,
                ST.cloth,
                pickR(r, NEONS),
                pickR(r, ['#fff', '#ffd93a', '#19b5ff'])
              );
            else if (q < 0.55) slab(L, x, z, w, d, f, U1 + 2.6, 4.2 + y, 1.3, 0.9, 0.8, ST.box, '#cfd6e2');
          }
      roofTop(L, x, 3.3 + H1, z, w, d, r, c, n, 0);
      for (let i = 0; i < 2; i++) L.cyl(x + (r() - 0.5) * w * 0.6, 3.3 + H1, z + (r() - 0.5) * d * 0.6, 2, 2.2, 2, ST.plain, '#1f232d');
      if (r() < 0.5) {
        L.box(x - w * 0.3, 3.3 + H1, z, 0.1, 2.2, 0.1, ST.plain, '#8a92a2');
        L.box(x + w * 0.3, 3.3 + H1, z, 0.1, 2.2, 0.1, ST.plain, '#8a92a2');
        for (let i = 0; i < 5; i++) L.box(x - w * 0.24 + i * w * 0.12, 4 + H1, z, w * 0.09, 1.3, 0.06, ST.cloth, pickR(r, NEONS), '#fff');
      }
      S.top = 3.3 + H1;
    }
  };
  // shops round the foot of a house, with awnings, words and light
  function shops(L, x, z, w, d, sides, r, n) {
    L.box(x, 3.3, z, w + 0.8, 5.2, d + 0.8, ST.shop, pickR(r, DARKS), n, { p: 128 });
    for (const f of sides) {
      const len = f & 1 ? d : w,
        k = max(1, (len / 7) | 0);
      for (let i = 0; i < k; i++) {
        const u = ((i - (k - 1) / 2) * len) / k,
          c = pickR(r, NEONS);
        if (r() < 0.62) slab(L, x, z, w + 0.8, d + 0.8, f, u, 6.9, len / k - 1, 0.22, 1.7, ST.cloth, c, r() < 0.5 ? '#fff6e0' : '#2a2440');
        if (r() < 0.8) board(L, x, z, w + 0.8, d + 0.8, f, u, 8.7, 2, r() < 0.5 ? n : c, r);
      }
      const p = f & 1 ? [x + (f == 1 ? 1 : -1) * (w / 2 + 4), z] : [x, z + (f ? -1 : 1) * (d / 2 + 4)];
      for (let q = -len / 2 + 5; q < len / 2; q += 11)
        L.light(f & 1 ? p[0] : x + q, f & 1 ? z + q : p[1], r() < 0.5 ? n : '#ffb35a', 11, 0.6);
    }
  }
  function tower(L, x, z, w, d, sides, r, th, hot) {
    const n = nCol(r, th),
      a = pickR(r, WALLS),
      h = hot * (0.55 + r() * 0.8),
      S = { top: 0 },
      k =
        h < 36
          ? 'brick'
          : pickR(
              r,
              h > 120
                ? ['step', 'step', 'slab', 'slab', 'round', 'gate']
                : ['step', 'slab', 'round', 'haveli', 'haveli', 'pods', 'gate', 'step']
            );
    TOWER[k](L, x, z, w, d, h, r, a, n, S);
    if (k != 'round' && k != 'gate') shops(L, x, z, w, d, sides, r, n);
    for (const f of sides) {
      const len = f & 1 ? d : w,
        H1 = S.top - 3;
      if (k == 'round' || k == 'gate') continue;
      if (H1 > 30 && r() < 0.55) {
        const sw = min(len * 0.7, 15),
          sh = sw * (r() < 0.4 ? 1.6 : 0.8),
          y = 13 + r() * min(40, H1 * 0.4);
        if (y + sh < H1 * 0.62 && k != 'slab') {
          slab(L, x, z, w, d, f, 0, y, sw, sh, 0.8, ST.screen, '#000', '#000', { p: (r() * 8) | 0 });
          const c = pickR(r, NEONS);
          L.light(f & 1 ? x + (f == 1 ? 1 : -1) * (w / 2 + 9) : x, f & 1 ? z : z + (f ? -1 : 1) * (d / 2 + 9), c, 24, 0.7);
        }
      }
      for (const u of [-0.42, 0.42])
        if (r() < 0.62 && k != 'slab') blade(L, x, z, w, d, f, u * len, 10 + r() * 6, 9 + r() * 9, pickR(r, NEONS), r);
    }
    return S.top;
  }
  const lamp4 = (L, x, z, dx, dz, c) => {
    L.prop('lamp', x, z, 0.5, () => {
      L.cyl(x, 3.3, z, 0.32, 7, 0.32, ST.plain, '#262b3b');
      L.box(x + dx * 1.2, 10.1, z + dz * 1.2, 0.25 + abs(dx) * 2.6, 0.25, 0.25 + abs(dz) * 2.6, ST.plain, '#262b3b');
      L.box(x + dx * 2, 9.86, z + dz * 2, 0.5 + abs(dx) * 1.5, 0.22, 0.5 + abs(dz) * 1.5, ST.neon, c, c, { p: 255 });
    });
    L.light(x + dx * 3, z + dz * 3, c, 16, 1);
  };
  // what stands at the kerb: lamps, trees, bins, machines, benches
  function kerb(L, x0, z0, x1, z1, r, th, open) {
    const c = r() < 0.5 ? '#ffe0b0' : th || '#bfeaff';
    for (const [f, len] of [
      [0, x1 - x0],
      [1, z1 - z0],
      [2, x1 - x0],
      [3, z1 - z0]
    ]) {
      if (open && !open[f]) continue;
      const k = max(1, round(len / 27));
      for (let i = 0; i < k; i++) {
        const u = ((i + 0.5) / k) * len,
          X = f & 1 ? (f == 1 ? x1 - 1.1 : x0 + 1.1) : x0 + u,
          Z = f & 1 ? z0 + u : f ? z0 + 1.1 : z1 - 1.1,
          dx = f & 1 ? (f == 1 ? 1 : -1) : 0,
          dz = f & 1 ? 0 : f ? -1 : 1;
        lamp4(L, X, Z, dx, dz, c);
        const t = (len / k) * 0.5,
          X2 = f & 1 ? X : X + t,
          Z2 = f & 1 ? Z + t : Z,
          q = r();
        if (i < k - 1 || k == 1) {
          if (q < 0.34) {
            L.box(X2, 3.3, Z2, 1.8, 0.7, 1.8, ST.plain, '#565d74');
            L.tree('street', X2, 4, Z2, 0.8 + r() * 0.35);
            L.solid.push([X2, Z2, 0.5, null, 3, 8]);
          } else if (q < 0.5)
            L.prop('bin', X2, Z2, 0.5, () => {
              L.cyl(X2, 3.3, Z2, 0.9, 1.2, 0.9, ST.hazard, '#2f8f5a', '#1f6a42');
              L.cyl(X2, 4.5, Z2, 1, 0.2, 1, ST.plain, '#262b3b');
            });
          else if (q < 0.66)
            L.prop('snack', X2, Z2, 0.8, () => {
              const g = pickR(r, NEONS);
              L.box(X2, 3.3, Z2, 1.5, 2.6, 1.5, ST.plain, g);
              L.box(X2 - dx * 0.72, 3.9, Z2 - dz * 0.72, 1.2 - abs(dx) * 1.1, 1.6, 1.2 - abs(dz) * 1.1, ST.neon, '#fff0d0', '#fff', {
                p: 90
              });
            });
          else if (q < 0.8)
            L.prop('bench', X2, Z2, 0.9, () => {
              L.box(X2, 3.7, Z2, 2.6 - abs(dx) * 1.7, 0.16, 2.6 - abs(dz) * 1.7, ST.wood, '#b9783f');
              L.box(X2, 3.3, Z2, 1.8 - abs(dx) * 1.2, 0.4, 1.8 - abs(dz) * 1.2, ST.plain, '#262b3b');
            });
        }
      }
    }
  }
  // a stall on wheels: tea, snacks, juice
  function stall(L, x, z, f, r) {
    const a = pickR(r, NEONS),
      b = pickR(r, ['#fff6e0', '#ffd93a', '#2a2440']),
      dx = f & 1,
      w = dx ? 2 : 3.4,
      d = dx ? 3.4 : 2;
    L.box(x, 3.7, z, w, 1.1, d, ST.wood, '#b9783f', '#b9783f', { solid: 1 });
    L.box(x, 4.8, z, w + 0.2, 0.1, d + 0.2, ST.plain, '#e8edf5');
    for (const i of [-1, 1]) for (const j of [-1, 1]) L.box(x + i * w * 0.46, 4.8, z + j * d * 0.46, 0.12, 1.9, 0.12, ST.plain, '#8a92a2');
    L.put('roof', x, 6.6, z, w + 1.1, 0.8, d + 1.1, ST.cloth, a, b);
    for (let i = 0; i < 3; i++)
      L.cyl(
        x + (dx ? 0 : i - 1),
        4.9,
        z + (dx ? i - 1 : 0),
        0.5,
        0.55,
        0.5,
        ST.plain,
        pickR(r, ['#d9e2ee', '#ffb35a', '#ff7a1f', '#3dbb5a'])
      );
    L.box(
      x + (dx ? (f == 1 ? 1 : -1) * (w / 2 + 0.1) : 0),
      5.9,
      z + (dx ? 0 : (f ? -1 : 1) * (d / 2 + 0.1)),
      dx ? 0.12 : 2,
      1,
      dx ? 2 : 0.12,
      ST.sign,
      a,
      a,
      { p: pickR(r, [0, 1, 3, 5, 6, 15, 33, 34, 51, 52]) }
    );
    L.light(x, z, '#ffb35a', 8, 0.9);
    L.spots.push({ k: 'stall', x: x + (dx ? (f == 1 ? 1 : -1) * 1.8 : 0), z: z + (dx ? 0 : (f ? -1 : 1) * 1.8) });
  }
  function lanterns(L, x0, z0, x1, z1, y, r, n = 7) {
    for (let i = 0; i <= n; i++) {
      const t = i / n,
        s = sin(t * PI) * 1.6,
        x = lerp(x0, x1, t),
        z = lerp(z0, z1, t);
      if (i && i < n)
        L.put('ball', x, y - s - 0.55, z, 0.8, 0.9, 0.8, ST.neon, pickR(r, ['#ff7a1f', '#ff2e55', '#ffd93a', '#ff4fd8']), '#fff', {
          p: 120
        });
    }
    L.box((x0 + x1) / 2, y - 0.9, (z0 + z1) / 2, max(0.05, abs(x1 - x0)), 0.05, max(0.05, abs(z1 - z0)), ST.plain, '#14161f');
    L.light((x0 + x1) / 2, (z0 + z1) / 2, '#ff9a4a', 10, 0.5);
  }

  const THEMES = ['#ff2e88', '#19e3ff', '#ffd93a', '#ff7a1f', '#9a6bff', '#3dff9e'];
  const BLOCKS = {
    C(L, b, r) {
      const { x0, x1, z0, z1, hot, th } = b,
        w = x1 - x0,
        d = z1 - z0,
        q = r(),
        S = 1.5;
      if (q < 0.28) tower(L, (x0 + x1) / 2, (z0 + z1) / 2, w * 0.72, d * 0.72, [0, 1, 2, 3], r, th, hot * 1.2);
      else if (q < 0.62) {
        const v = r() < 0.5;
        for (const s of [0, 1])
          tower(
            L,
            v ? (x0 + x1) / 2 : lerp(x0, x1, 0.25 + s * 0.5),
            v ? lerp(z0, z1, 0.25 + s * 0.5) : (z0 + z1) / 2,
            v ? w - S * 2 : w / 2 - 5,
            v ? d / 2 - 5 : d - S * 2,
            v ? [s ? 0 : 2, 1, 3] : [0, s ? 1 : 3, 2],
            r,
            th,
            hot
          );
        if (v) lanterns(L, x0 + 6, (z0 + z1) / 2, x1 - 6, (z0 + z1) / 2, 11, r, 12);
        else lanterns(L, (x0 + x1) / 2, z0 + 6, (x0 + x1) / 2, z1 - 6, 11, r, 12);
      } else
        for (const i of [0, 1])
          for (const j of [0, 1]) {
            if (r() < 0.1) {
              L.tree('street', lerp(x0, x1, 0.25 + i * 0.5), 3.3, lerp(z0, z1, 0.25 + j * 0.5), 1.3);
              continue;
            }
            tower(
              L,
              lerp(x0, x1, 0.24 + i * 0.52),
              lerp(z0, z1, 0.24 + j * 0.52),
              w * 0.4,
              d * 0.4,
              [j ? 0 : 2, i ? 1 : 3],
              r,
              th,
              hot * 0.85
            );
          }
    },
    T(L, b, r) {
      tower(L, (b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2, (b.x1 - b.x0) * 0.8, (b.z1 - b.z0) * 0.8, [0, 1, 2, 3], r, b.th, b.hot * 2.1);
    },
    R(L, b, r) {
      const { x0, x1, z0, z1, th } = b,
        w = x1 - x0,
        d = z1 - z0;
      for (const i of [0, 1, 2])
        for (const j of [0, 1, 2]) {
          const x = lerp(x0, x1, 0.17 + i * 0.33),
            z = lerp(z0, z1, 0.17 + j * 0.33);
          if (i == 1 && j == 1) {
            L.box(x, 3.3, z, w * 0.3, 0.12, d * 0.3, ST.leaf, '#4fae49');
            for (let q = 0; q < 4; q++) L.tree('round', x + (r() - 0.5) * 18, 3.4, z + (r() - 0.5) * 18, 0.8 + r() * 0.5);
            continue;
          }
          if (r() < 0.16) {
            L.tree('round', x, 3.3, z, 1.2);
            continue;
          }
          const h = 12 + r() * 20,
            S = {},
            W = w * (0.24 + r() * 0.05),
            D = d * (0.24 + r() * 0.05);
          TOWER.brick(L, x, z, W, D, h, r, pickR(r, WALLS), nCol(r, th), S);
          if (r() < 0.4) shops(L, x, z, W, D, [j == 2 ? 0 : j == 0 ? 2 : i ? 1 : 3], r, nCol(r, th));
        }
    },
    L(L, b, r) {
      // two narrow lanes cross; small shops wall to wall, lanterns above
      const { x0, x1, z0, z1, th } = b,
        mx = (x0 + x1) / 2,
        mz = (z0 + z1) / 2,
        g = 4.2;
      for (const sx of [-1, 1])
        for (const sz of [-1, 1]) {
          const ax = mx + sx * g,
            bx = sx < 0 ? x0 : x1,
            az = mz + sz * g,
            bz = sz < 0 ? z0 : z1,
            W = abs(bx - ax),
            D = abs(bz - az);
          for (let i = 0; i < 3; i++)
            for (let j = 0; j < 3; j++) {
              if (i == 1 && j == 1) {
                L.tree('round', ax + (sx * W) / 2, 3.3, az + (sz * D) / 2, 1);
                continue;
              }
              const w = W / 3 - 0.3,
                d = D / 3 - 0.3,
                x = ax + (sx * (i + 0.5) * W) / 3,
                z = az + (sz * (j + 0.5) * D) / 3,
                h = 7 + r() * 11,
                c = pickR(r, ['#b8563f', '#d8893b', '#c9a07a', '#a8405a', '#3f8fa8', '#7fa36a', '#e0b48a', '#8b4d9e', '#e8c23a']),
                n = nCol(r, th),
                F = [
                  i == 0 ? (sx < 0 ? 1 : 3) : i == 2 ? (sx < 0 ? 3 : 1) : -1,
                  j == 0 ? (sz < 0 ? 0 : 2) : j == 2 ? (sz < 0 ? 2 : 0) : -1
                ].filter(q => q >= 0);
              L.box(x, 3.3, z, w, h, d, r() < 0.5 ? ST.win : ST.deco, c, r() < 0.5 ? n : '#ffb35a', { p: 180, solid: 1, sky: h > 14 });
              shops(L, x, z, w - 0.5, d - 0.5, F, r, n);
              if (r() < 0.5)
                L.put('roof', x, 3.3 + h, z, w + 0.6, 2.4, d + 0.6, ST.tiles, pickR(r, ['#a8405a', '#c2542f', '#35628f']), '#fff');
              else roofTop(L, x, 3.3 + h, z, w, d, r, c, n, 0);
              for (const f of F) if (r() < 0.5) blade(L, x, z, w, d, f, (r() - 0.5) * 4, 9.5, 6 + r() * 4, pickR(r, NEONS), r);
            }
        }
      for (let i = -3; i < 4; i++)
        if (i) {
          lanterns(L, mx + i * 11, mz - g, mx + i * 11, mz + g, 10, r, 5);
          lanterns(L, mx - g, mz + i * 11, mx + g, mz + i * 11, 10, r, 5);
        }
      for (let i = 0; i < 5; i++) {
        const s = r() < 0.5 ? -1 : 1,
          u = (10 + r() * 26) * (r() < 0.5 ? -1 : 1);
        if (r() < 0.5) stall(L, mx + u, mz + s * 2.9, s < 0 ? 0 : 2, r);
        else stall(L, mx + s * 2.9, mz + u, s < 0 ? 1 : 3, r);
      }
      L.spots.push({ k: 'crowd', x: mx, z: mz, r: 34 });
    },
    P(L, b, r) {
      const { X0, X1, Z0, Z1 } = b,
        w = X1 - X0,
        d = Z1 - Z0,
        cx = (X0 + X1) / 2,
        cz = (Z0 + Z1) / 2;
      L.box(cx, 3.3, cz, w - 9, 0.12, d - 9, ST.leaf, '#4fae49', '#4fae49');
      L.box(cx, 3.42, cz, w - 9, 0.06, 5, ST.pave, '#d9b48a', '#c9a27a');
      L.box(cx, 3.42, cz, 5, 0.06, d - 9, ST.pave, '#d9b48a', '#c9a27a');
      for (let i = 0; i < 26; i++) {
        const x = lerp(X0 + 8, X1 - 8, r()),
          z = lerp(Z0 + 8, Z1 - 8, r());
        if (abs(x - cx) < 5 || abs(z - cz) < 5) continue;
        L.tree(r() < 0.3 ? 'pink' : r() < 0.3 ? 'palm' : 'round', x, 3.4, z, 0.9 + r() * 0.7);
        L.solid.push([x, z, 0.5, null, 3, 8]);
      }
      const q = r();
      if (q < 0.4) {
        L.cyl(cx + 22, 3.42, cz + 22, 26, 0.1, 26, ST.pool, '#19b5c8');
        L.cyl(cx + 22, 3.4, cz + 22, 28, 0.1, 28, ST.stone, '#c9cdd8');
      } else {
        for (const s of [-1, 1]) {
          L.box(cx + 20 + s * 2.4, 3.4, cz - 20, 0.2, 3.4, 0.2, ST.plain, '#ff2e55');
        }
        L.box(cx + 20, 6.7, cz - 20, 5, 0.2, 0.2, ST.plain, '#ff2e55');
        L.put('ramp', cx + 28, 3.4, cz - 20, 2, 3, 5, ST.plain, '#ffd93a');
      }
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * 6.28;
        L.light(cx + cos(a) * 24, cz + sin(a) * 24, '#ffe0b0', 14, 0.6);
        L.cyl(cx + cos(a) * 24, 3.4, cz + sin(a) * 24, 0.25, 3.4, 0.25, ST.plain, '#262b3b');
        L.put('ball', cx + cos(a) * 24, 6.7, cz + sin(a) * 24, 0.9, 0.9, 0.9, ST.neon, '#ffe0b0', '#fff', { p: 200 });
      }
      stall(L, cx + 5, cz + 5, 0, r);
      L.spots.push({ k: 'crowd', x: cx, z: cz, r: 40 });
    },
    Q(L, b, r) {
      const cx = (b.x0 + b.x1) / 2,
        cz = (b.z0 + b.z1) / 2,
        n = b.th;
      for (const [q, h, c] of [
        [44, 0.4, '#59607a'],
        [36, 0.8, '#6a7290'],
        [22, 1.3, '#59607a']
      ]) {
        L.cyl(cx, 3.3, cz, q, h, q, ST.pave, c, n, { p: 160 });
        L.cyl(cx, 3.3 + h - 0.22, cz, q + 0.3, 0.14, q + 0.3, ST.neon, n, n, { p: 90 });
      }
      L.cyl(cx, 4.6, cz, 8, 1.6, 8, ST.tech, '#30364c', n);
      L.cyl(cx, 6.2, cz, 6.6, 0.2, 6.6, ST.neon, n, n, { p: 200 });
      L.solid.push([cx, cz, 4, null, 3, 6.4]);
      L.light(cx, cz, n, 40, 0.9);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * 6.28 + 0.39;
        L.tree(i % 2 ? 'palm' : 'pink', cx + cos(a) * 34, 3.3, cz + sin(a) * 34, 1.1);
      }
      for (let i = 0; i < 4; i++) stall(L, cx + (i & 1 ? 28 : -28), cz + (i & 2 ? 28 : -28), i & 2 ? 2 : 0, r);
      L.spots.push({ k: 'holo', x: cx, z: cz, y: 7, i: b.i * 7 + b.j }, { k: 'crowd', x: cx, z: cz, r: 32 });
    },
    I(L, b, r) {
      const { x0, x1, z0, z1, th } = b,
        w = x1 - x0,
        d = z1 - z0;
      for (const i of [0, 1]) {
        const x = lerp(x0, x1, 0.27 + i * 0.46),
          a = pickR(r, ['#6a7690', '#8a6a4a', '#4f7a84', '#9a5a4a']);
        L.box(x, 3.3, (z0 + z1) / 2, w * 0.4, 12, d * 0.84, ST.box, a, a, { solid: 1, sky: 1 });
        for (let q = 0; q < 4; q++) L.put('roof', x, 15.3, lerp(z0, z1, 0.19 + q * 0.205), w * 0.4, 3.4, d * 0.2, ST.solar, '#223', '#223');
        board(L, x, (z0 + z1) / 2, w * 0.4, d * 0.84, i ? 1 : 3, 0, 8, 4, nCol(r, th), r, pickR(r, [17, 46, 53, 38, 36, 19]));
        slab(L, x, (z0 + z1) / 2, w * 0.4, d * 0.84, 0, 0, 3.3, 8, 6, 0.3, ST.hazard, '#ffd93a', '#22242e');
      }
      for (let i = 0; i < 3; i++) {
        const x = lerp(x0, x1, 0.5),
          z = lerp(z0, z1, 0.2 + i * 0.3),
          h = 24 + r() * 16;
        L.cyl(x, 3.3, z, 4, h, 4, ST.stone, '#a8adb8', '#a8adb8', { sky: 1 });
        L.solid.push([x, z, 2, null, 3, h]);
        L.cyl(x, 3.3 + h * 0.86, z, 4.3, 1.4, 4.3, ST.hazard, '#ff2e55', '#fff');
        L.cyl(x, 3.3 + h, z, 4.4, 0.5, 4.4, ST.neon, '#ff7a1f', '#ff7a1f', { p: 120 });
      }
    },
    H(L, b, r) {
      const x = (b.x0 + b.x1) / 2,
        z = (b.z0 + b.z1) / 2,
        n = '#ff4fd8';
      for (let i = 0; i < 3; i++)
        L.box(x, 3.3 + i * 22, z, 60 - i * 12, 22, 34 - i * 6, ST.deco, ['#f7b7c5', '#bfe9e4', '#ffe0a8'][i], n, {
          p: 190,
          solid: 1,
          sky: 1
        });
      for (let i = 0; i < 3; i++) {
        band(L, x, 25 + i * 22, z, 60 - i * 12, 34 - i * 6, NEONS[i], 0.7, 0.5);
      }
      board(L, x, z, 36, 22, 0, 0, 72, 9, n, () => 0.5, 8, 18);
      L.cyl(x, 3.42, z + 33, 24, 0.1, 14, ST.pool, '#19b5c8');
      for (let i = 0; i < 6; i++) L.tree('palm', x - 30 + i * 12, 3.3, z + 43, 1.1);
      shops(L, x, z, 60, 34, [0, 2], r, n);
    },
    S(L, b, r) {
      if (!b.first) return;
      const { X0, X1, Z0, Z1 } = b,
        x = (X0 + X1) / 2,
        z = (Z0 + Z1) / 2,
        w = X1 - X0 - 30,
        d = Z1 - Z0 - 60;
      L.box(x, 3.3, z, w * 0.62, 0.1, d * 0.62, ST.leaf, '#3f9f43');
      L.box(x, 3.42, z, 0.5, 0.04, d * 0.6, ST.plain, '#fff');
      L.cyl(x, 3.41, z, 22, 0.04, 22, ST.plain, '#5fc05a');
      for (let q = 0; q < 6; q++) {
        const k = 0.64 + q * 0.065,
          h = 2 + q * 2.6,
          c = q % 2 ? '#ff7a1f' : '#19b5ff';
        for (const s of [-1, 1]) {
          L.box(x + (s * w * k) / 2, 3.3, z, w * 0.035, h, d * k, ST.brick, c, c, { solid: 1 });
          L.box(x, 3.3, z + (s * d * k) / 2, w * k, h, d * 0.05, ST.brick, c, c, { solid: 1 });
        }
      }
      band(L, x, 21, z, w, d, '#ffd93a', 0.6);
      for (const i of [-1, 1])
        for (const j of [-1, 1]) {
          const px = x + i * w * 0.52,
            pz = z + j * d * 0.54;
          L.cyl(px, 3.3, pz, 1.6, 44, 1.6, ST.lattice, '#c9d0dd');
          L.box(px - i, 45, pz - j, 9, 6, 1.4, ST.neon, '#fff6e0', '#fff', { p: 255, yaw: atan2(i, j), sky: 1 });
        }
      board(L, x, z, w, d + 4, 0, 0, 21.5, 9, '#ffd93a', () => 0.5, 22, 18);
      L.light(x, z, '#fff6e0', 80, 0.7);
    },
    G(L, b, r) {
      const x = (b.x0 + b.x1) / 2,
        z = (b.z0 + b.z1) / 2 - 12,
        n = '#ff7a1f';
      L.box(x, 3.3, z, 62, 13, 38, ST.tech, '#3a4160', n, { solid: 1, sky: 1 });
      L.box(x, 16.3, z, 66, 1.2, 42, ST.hazard, '#ffd93a', '#22242e');
      for (const i of [-1, 0, 1]) {
        slab(L, x, z, 62, 38, 0, i * 18, 3.3, 13, 9, 0.4, ST.shop, '#1c2030', '#19e3ff');
        band(L, x + i * 18, 12.4, z + 19, 13, 0.6, n, 0.4);
      }
      board(L, x, z, 62, 42, 0, 0, 17.5, 8, n, () => 0.5, 23, 16);
      board(L, x, z, 62, 42, 2, 0, 17.5, 8, n, () => 0.5, 24, 16);
      for (let i = 0; i < 4; i++) {
        const px = x - 28 + i * 18;
        L.cyl(px, 3.3, z + 34, 7, 0.5, 7, ST.hazard, '#ffd93a', '#22242e');
      }
      L.light(x, z + 28, n, 34, 1);
      L.spots.push({ k: 'garage', x, z: z + 27 });
    },
    U(L, b, r) {
      const x = (b.x0 + b.x1) / 2,
        z = (b.z0 + b.z1) / 2 - 8,
        n = '#19e3ff';
      L.cyl(x, 3.3, z, 46, 16, 46, ST.glass, '#2a7f9f', n, { p: 230, sky: 1 });
      L.solid.push([x, z, 23, null, 3, 19]);
      for (const y of [8, 13, 19]) L.cyl(x, y, z, 47.5, 0.5, 47.5, ST.neon, y == 13 ? '#ff2e88' : n, n, { p: 160 });
      L.put('dome', x, 19.3, z, 40, 15, 40, ST.glass, '#e8f4ff', n, { p: 200, sky: 1 });
      L.cyl(x, 34, z, 1.4, 20, 1.4, ST.neon, n, n, { p: 200, sky: 1 });
      L.box(x, 3.3, z + 24, 12, 7, 4, ST.tech, '#e8edf7', n);
      L.box(x, 3.4, z + 26.1, 6, 5.6, 0.2, ST.neon, n, n, { p: 160 });
      L.box(x, 10.6, z + 26, 18, 4.5, 0.5, ST.sign, '#ff2e88', '#ff2e88', { p: 57 });
      L.light(x, z + 33, n, 34, 1);
      L.spots.push({ k: 'lab', x, z: z + 31 });
    },
    M(L, b, r) {
      const x = (b.x0 + b.x1) / 2,
        z = (b.z0 + b.z1) / 2;
      for (const s of [-1, 1]) tower(L, x + s * 26, z - 18, 34, 34, [2, s > 0 ? 1 : 3], r, b.th, b.hot * 0.7);
      L.box(x, 3.3, z + 24, 74, 0.5, 24, ST.pave, '#c9cdd8', '#ffd93a', { q: 255 });
      L.box(x, 11, z + 24, 78, 0.7, 26, ST.plain, '#ffd93a');
      L.box(x, 11.7, z + 24, 74, 0.3, 22, ST.solar, '#223', '#223');
      for (let i = 0; i < 7; i++)
        L.box(x - 36 + i * 12, 3.8, z + 24, 0.8, 7.3, 0.8, ST.neon, i % 2 ? '#19e3ff' : '#ff2e88', '#fff', { p: 60, solid: 1 });
      L.box(x, 12, z + 37, 20, 5, 0.5, ST.sign, '#ffd93a', '#ffd93a', { p: 27 });
      L.light(x, z + 24, '#ffe0b0', 34, 1);
      L.spots.push({ k: 'metro', x, z: z + 26 });
    },
    W(L, b, r) {
      if (!b.first) return;
      const x = (b.X0 + b.X1) / 2,
        z = (b.Z0 + b.Z1) / 2,
        n = '#ffd93a',
        m = '#ff2e88',
        c = '#19e3ff'; // the tower of the firefly
      for (const [q, h, k] of [
        [120, 0.6, '#59607a'],
        [104, 1.2, '#6a7290'],
        [88, 2, '#59607a']
      ]) {
        L.cyl(x, 3.3, z, q, h, q, ST.pave, k, n, { p: 160 });
        L.cyl(x, 3.3 + h - 0.24, z, q + 0.3, 0.16, q + 0.3, ST.neon, c, c, { p: 90 });
      }
      let y = 5.3;
      [
        [46, 60, ST.glass],
        [40, 70, ST.win],
        [33, 80, ST.glass],
        [26, 80, ST.win],
        [18, 60, ST.glass]
      ].forEach(([w, h, st], i) => {
        L.box(x, y, z, w, h, w, st, ['#2b4f8f', '#5b3f8a', '#24708a', '#7a3f76', '#2b4f8f'][i], [n, m, c, n, m][i], {
          p: 190,
          solid: 1,
          sky: 1
        });
        L.box(x, y, z, w * 0.84, h, w * 0.84, st, ['#2b4f8f', '#5b3f8a', '#24708a', '#7a3f76', '#2b4f8f'][i], [m, c, n, m, c][i], {
          p: 190,
          yaw: PI / 4,
          sky: 1
        });
        for (const s of [-1, 1])
          for (const t of [-1, 1]) L.box(x + (s * w) / 2, y, z + (t * w) / 2, 1, h, 1, ST.neon, [n, c, m, n, c][i], n, { p: 110, sky: 1 });
        y += h;
        L.box(x, y - 0.6, z, w + 5, 1.2, w + 5, ST.neon, [m, n, c, m, n][i], n, { p: 170, sky: 1 });
        L.box(x, y - 2, z, w + 7, 1.4, w + 7, ST.plain, '#2a2f48');
        if (i < 4)
          for (let q = 0; q < 4; q++) chhatri(L, x + (q & 1 ? 1 : -1) * w * 0.52, y, z + (q & 2 ? 1 : -1) * w * 0.52, 4.2, '#e8b48a', n);
      });
      L.put('dome', x, y, z, 20, 15, 20, ST.tiles, '#ffd93a', '#ffd93a', { sky: 1 });
      L.cyl(x, y + 14, z, 2, 42, 2, ST.neon, n, n, { p: 230, sky: 1 });
      for (let f = 0; f < 4; f++) {
        slab(L, x, z, 56, 56, f, 0, 26, 30, 30, 1, ST.screen, '#000', '#000', { p: f * 2, sky: 1 });
        slab(L, x, z, 55, 55, f, 0, 25.2, 31.6, 31.6, 0.8, ST.neon, [m, c, n, c][f], n, { p: 90 });
        slab(L, x, z, 56, 56, f, 0, 12, 36, 9, 0.8, ST.sign, f & 1 ? c : m, m, { p: f & 1 ? 2 : 38 });
      }
      L.light(x, z, n, 80, 0.8);
      for (let f = 0; f < 4; f++) {
        // four ways to the tower: water, palms, a gate, golden engines
        const a = (f * PI) / 2,
          sx = sin(a),
          cz = cos(a),
          at = (u, v) => [x + cz * u + sx * v, z - sx * u + cz * v],
          bx = (sh, u, v, y, w, h, d, st, c1, c2, o = {}) => {
            const p = at(u, v);
            L.put(sh, p[0], y, p[1], f & 1 && sh == 'box' ? d : w, h, f & 1 && sh == 'box' ? w : d, st, c1, c2, o);
          },
          q = [m, c, n, '#3dff9e'][f];
        bx('box', 0, 86, 3.3, 11, 0.07, 50, ST.pave, '#8c93b5', q, { p: 200, q: 90 });
        for (const s of [-1, 1]) {
          bx('box', s * 5.9, 86, 3.3, 0.3, 0.14, 50, ST.neon, q, q, { p: 110 });
          bx('box', s * 15, 86, 3.3, 13.2, 0.3, 41.2, ST.stone, '#59607a', q);
          bx('box', s * 15, 86, 3.32, 12, 0.36, 40, ST.pool, '#19b5c8');
          for (const e of [-1, 0, 1]) {
            const p = at(s * 15, 86 + e * 13);
            L.cyl(p[0], 3.5, p[1], 1.6, 0.8, 1.6, ST.stone, '#8c93b5');
            L.put('cone', p[0], 4.2, p[1], 0.7, 3.4, 0.7, ST.neon, '#bff6ff', '#fff', { p: 60 });
            L.light(p[0], p[1], q, 13, 0.55);
          }
          for (let e = 0; e < 4; e++) {
            const p = at(s * 25.5, 67 + e * 13);
            if (e & 1) {
              L.cyl(p[0], 3.3, p[1], 0.34, 5.4, 0.34, ST.plain, '#262b3b');
              L.put('ball', p[0], 8.4, p[1], 1.3, 1.3, 1.3, ST.neon, q, '#fff', { p: 190 });
              L.light(p[0], p[1], q, 15, 0.8);
            } else {
              L.tree('palm', p[0], 3.3, p[1], 1.35);
              L.solid.push([p[0], p[1], 0.5, null, 3, 9]);
            }
          }
          const g = at(s * 9.4, 82);
          L.box(g[0], 3.3, g[1], 2.4, 13, 2.4, ST.tech, '#3a3f66', q, { solid: 1 });
          L.box(g[0], 3.3, g[1], 2.9, 1.4, 2.9, ST.stone, '#8c93b5');
          chhatri(L, g[0], 16.6, g[1], 3, '#ffd9a0', q);
          const t = at(s * 56, 60),
            ty = (-s * PI) / 2 + a;
          L.box(t[0], 3.3, t[1], f & 1 ? 7 : 15, 2.2, f & 1 ? 15 : 7, ST.stone, '#6a7290', q, { solid: 1 });
          L.box(t[0], 5.1, t[1], f & 1 ? 7.3 : 15.3, 0.24, f & 1 ? 15.3 : 7.3, ST.neon, n, n, { p: 110 });
          toyLoco(L, t[0], 5.5, t[1], ty);
          L.light(t[0], t[1], '#ffd58a', 15, 1);
        }
        bx('box', 0, 82, 16, 23.6, 1.2, 2.8, ST.tech, '#3a3f66', q);
        bx('box', 0, 82, 12.4, 15, 3.8, 0.7, ST.sign, q, q, { p: f & 1 ? 38 : 2 });
        for (const s of [-1, 1])
          for (const [u, v] of [
            [84, 84],
            [60, 92]
          ]) {
            const p = at(s * u, v);
            L.box(p[0], 3.3, p[1], 16, 0.5, 16, ST.stone, '#6a7290');
            L.box(p[0], 3.4, p[1], 15, 0.55, 15, ST.leaf, '#4fae49');
            L.tree('pink', p[0] - 3, 3.9, p[1] + 2, 1.3);
            L.tree('round', p[0] + 3.4, 3.9, p[1] - 3, 1.1);
            for (let e = 0; e < 5; e++) L.tree('flower', p[0] + (r() - 0.5) * 13, 3.9, p[1] + (r() - 0.5) * 13, 1.3);
          }
        const k = at(38, 96);
        stall(L, k[0], k[1], f, r);
      }
      L.spots.push({ k: 'holo', x, z, y: y + 40, i: 0, big: 2.6 }, { k: 'crowd', x, z, r: 48 });
    }
  };
  // a golden engine on its stand: this town began with a toy train
  function toyLoco(L, x, y, z, yaw) {
    const s = sin(yaw),
      k = cos(yaw),
      P = (u, v) => [x + k * u + s * v, z - s * u + k * v],
      side = abs(s) > 0.7,
      B = (u, v, h0, w, h, d, st, c1, o = {}) => {
        const p = P(u, v);
        L.box(p[0], y + h0, p[1], side ? d : w, h, side ? w : d, st, c1, '#fff0b0', o);
      };
    const g = '#ffc21f',
      g2 = '#e8950f';
    B(0, 0, 0.8, 3.4, 0.5, 11, ST.plain, g2);
    B(0, 1.4, 1.3, 2.5, 2.5, 6.4, ST.plain, g);
    B(0, -3.2, 1.3, 3.2, 4, 3.4, ST.plain, g);
    B(0, -3.2, 5.3, 3.9, 0.4, 4.2, ST.plain, g2);
    for (const e of [-1, 1]) {
      B(e * 1.62, -3.2, 3.2, 0.1, 1.4, 2, ST.neon, '#19e3ff', { p: 90 });
      for (const v of [-3.4, -0.6, 2.2, 4.4]) {
        const p = P(e * 1.6, v);
        L.put('ball', p[0], y + 0.1, p[1], side ? 1.9 : 0.5, 1.9, side ? 0.5 : 1.9, ST.plain, g2);
      }
    }
    const c = P(0, 3.3);
    L.cyl(c[0], y + 3.7, c[1], 0.9, 1.7, 0.9, ST.plain, g2);
    L.cyl(c[0], y + 5.2, c[1], 1.4, 0.5, 1.4, ST.plain, g);
    const d = P(0, 0.8);
    L.put('dome', d[0], y + 3.7, d[1], 1.3, 0.9, 1.3, ST.plain, g2);
    const h = P(0, 4.8);
    L.put('ball', h[0], y + 2, h[1], 1, 1, 1, ST.neon, '#fff3c0', '#fff', { p: 200 });
    B(0, 5.6, 0.3, 3, 1, 0.8, ST.plain, g2);
  }
  // one block with its number i, j
  function cityBlock(L, i, j) {
    const t = blockAt(i, j);
    if (!t) return;
    const r = (L.r = rng(i * 911 + j * 7919 + 5)),
      joinE = joined(t, blockAt(i + 1, j)) && !(t == 'P' && i != 6 && i != 7),
      joinS = joined(t, blockAt(i, j + 1)) && !(t == 'P' && j != 4 && j != 5),
      joinW = joined(blockAt(i - 1, j), t) && !(t == 'P' && i != 7 && i != 8),
      joinN = joined(blockAt(i, j - 1), t) && !(t == 'P' && j != 5 && j != 6),
      X0 = joinW ? AX[i] : AX[i] + hwX(i),
      X1 = joinE ? AX[i + 1] : AX[i + 1] - hwX(i + 1),
      Z0 = joinN ? SZ[j] : SZ[j] + hwZ(j),
      Z1 = joinS ? SZ[j + 1] : SZ[j + 1] - hwZ(j + 1),
      cx = (X0 + X1) / 2,
      cz = (Z0 + Z1) / 2,
      dist = hypot(cx - 170, (cz - 60) * 0.82),
      hot = 26 + 118 * Math.exp((-dist * dist) / 200000),
      th = THEMES[(hash2(i >> 1, (j >> 1) + 9) * 6) | 0];
    L.box(cx, 2.4, cz, X1 - X0, 0.9, Z1 - Z0, ST.pave, '#83879a', th, {
      p: 'PSW.'.includes(t) ? 0 : 200,
      q: 'PSW.'.includes(t) ? 0 : t == 'Q' ? 255 : 90
    });
    L.solid.push([X0, Z0, X1, Z1, 0, 3.3]);
    const big = 'SW'.includes(t) || t == '.',
      B4 = { i, j, th, hot, x0: X0 + 6, x1: X1 - 6, z0: Z0 + 6, z1: Z1 - 6, X0, X1, Z0, Z1, first: !joinW && !joinN };
    if (big && t != '.') {
      B4.X1 = AX[i + 2] - hwX(i + 2);
      B4.Z1 = SZ[j + 2] - hwZ(j + 2);
    }
    if (t != '.') BLOCKS[t](L, B4, r);
    kerb(L, X0, Z0, X1, Z1, r, th, [!joinS, !joinE, !joinN, !joinW]);
    if (t != 'S' && t != 'W' && t != '.')
      for (const s of [0, 1]) L.spots.push({ k: 'park', x: s ? X1 + 1.6 : X0 - 1.6, z: lerp(Z0, Z1, 0.3 + r() * 0.4), yaw: s ? 0 : PI });
  }
  // steam from the drains and the pillars of the high road
  function skyRoad(L, x0, z0) {
    const e = EDGE.find(e => e.sky);
    for (let x = Math.ceil((x0 + 5) / 30) * 30 - 5; x < x0 + 128; x += 30) {
      if (80 < z0 || 80 >= z0 + 128 || x < -760 || x > 1760) continue;
      const i = clamp(round(((x - e.P[0][0]) / (e.P[e.P.length - 1][0] - e.P[0][0])) * (e.P.length - 1)), 0, e.P.length - 1),
        y = e.P[i][2];
      if (y < 9) continue;
      const g = min(3, hS(x, 80)) - (hS(x, 80) < 0 ? 0 : 0.2);
      L.box(x, g, 80, 2.4, y - 1.5 - g, 2.4, ST.tech, '#4c5470', '#19e3ff', { solid: 1 });
      L.box(x, y - 2.4, 80, 3, 1, 16, ST.plain, '#59617d');
      L.box(x, y - 2.5, 80, 2, 0.12, 14, ST.neon, '#ff2e88', '#ff2e88', { p: 100 });
    }
  }
