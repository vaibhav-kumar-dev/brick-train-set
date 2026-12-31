  /* ----- The other eleven places. A site is a spot with a function that builds something there ----- */
  const SITES = new Map(),
    SITE = (x, z, f, k) => {
      const key = floor((x + HM) / CH) * 64 + floor((z + HM) / CH);
      if (!SITES.has(key)) SITES.set(key, []);
      SITES.get(key).push({ x, z, f, k });
    };
  FILL.push((L, x0, z0, u, v) => {
    for (const s of SITES.get(u * 64 + v) || []) {
      L.r = rng((s.x * 31 + s.z * 17) | 0);
      s.f(L, s.x, hS(s.x, s.z), s.z, L.r);
    }
  });
  const FARG = []; // big things that must be seen from far away
  const PASTEL = ['#f7a8c4', '#8fd8d2', '#ffd9a0', '#b9a7ea', '#ffb59a', '#a9dcf7', '#fff0d0', '#c5e6a6'];
  // a house with a pitched roof
  function house(L, x, y, z, w, h, d, r, a, c, yaw = 0) {
    L.box(x, y - 1, z, w, h + 1, d, ST.win, a, '#ffb35a', { p: 150, solid: 1, yaw, sky: 1 });
    L.put('roof', x, y + h, z, w + 1.4, w * 0.3 + 1, d + 1.4, ST.tiles, c, c, { yaw, sky: 1 });
    const s = sin(yaw),
      k = cos(yaw),
      P = (u, v) => [x + u * k + v * s, z - u * s + v * k],
      f = P(0, d / 2 + 0.12);
    L.box(f[0], y, f[1], 1.5, 2.6, 0.2, ST.wood, '#8f5631', '#8f5631', { yaw });
    const m = P(w * 0.28, -d * 0.2);
    L.box(m[0], y + h, m[1], 1.1, w * 0.3 + 2.2, 1.1, ST.brick, '#b8563f', '#b8563f', { yaw });
  }
  const fence4 = (L, x0, z0, x1, z1, c = '#fff8ea') => {
    const n = max(1, round(hypot(x1 - x0, z1 - z0) / 4)),
      yaw = atan2(-(z1 - z0), x1 - x0),
      l = hypot(x1 - x0, z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n,
        x = lerp(x0, x1, t),
        z = lerp(z0, z1, t),
        y = hS(x, z);
      L.prop('fence', x, z, 1.4, () => {
        L.box(x, y + 0.5, z, l, 0.22, 0.16, ST.wood, c, c, { yaw });
        L.box(x, y + 1, z, l, 0.22, 0.16, ST.wood, c, c, { yaw });
        L.box(x - (cos(yaw) * l) / 2, y - 0.3, z + (sin(yaw) * l) / 2, 0.26, 1.9, 0.26, ST.wood, c, c);
      });
    }
  };
  const pole4 = (L, x, z, c = '#ffe0b0') => {
    const y = hS(x, z);
    L.prop('lamp', x, z, 0.5, () => {
      L.cyl(x, y - 0.5, z, 0.3, 5.5, 0.3, ST.plain, '#262b3b');
      L.put('ball', x, y + 4.7, z, 0.9, 0.9, 0.9, ST.neon, c, '#fff', { p: 200 });
    });
    L.light(x, z, c, 15, 0.9);
  };

  /* Coconut Beach */
  SR.forEach((z0, j) => {
    if (j > 18) return;
    const z = z0 + 70;
    for (const i of [0, 1, 2])
      SITE([1846, 1956, 2084][i], z, (L, x, y, zz, r) => {
        const w = [56, 96, 84][i],
          X0 = x - w / 2,
          n = pickR(r, NEONS),
          k = i == 0 ? 0 : r();
        L.box(x, 1.5, z, w, 1.1, 122, ST.pave, '#e9c9b6', n, { p: i ? 160 : 0, q: 60 });
        L.solid.push([X0, z - 61, X0 + w, z + 61, 0, 2.6]);
        if (i == 0) {
          for (let q = 0; q < 3; q++)
            house(
              L,
              x + 8,
              2.6,
              z - 40 + q * 40,
              15,
              6 + r() * 4,
              18,
              r,
              pickR(r, PASTEL),
              pickR(r, ['#d9604a', '#3f8fa8', '#e8a03a']),
              PI / 2
            );
          for (let q = 0; q < 5; q++) L.tree('palm', x - 14 + r() * 6, 2.6, z - 50 + q * 24, 1 + r() * 0.4);
          fence4(L, X0 + 2, z - 58, X0 + 2, z + 58);
          return;
        }
        const N1 = i == 1 ? 2 : 1;
        for (let q = 0; q < N1; q++)
          for (const s of [-1, 1]) {
            const hx1 = N1 == 2 ? x + (q ? 1 : -1) * w * 0.25 : x,
              W = N1 == 2 ? w * 0.4 : w * 0.56,
              D = 44 + r() * 8,
              h = (i == 2 ? 26 : 18) + r() * 26,
              a = pickR(r, PASTEL),
              b = pickR(r, ['#fff', '#ff6a9a', '#19b5c8', '#ffb35a']),
              zc = z + s * 29,
              c = pickR(r, NEONS),
              t = r();
            L.box(hx1, 2.6, zc, W, h, D, ST.deco, a, b, { p: 185, solid: 1, sky: 1 });
            if (t < 0.4) {
              L.cyl(hx1 + W * 0.5 - 5, 2.6, zc, 13, h + 7, 13, ST.deco, a, b, { p: 185, sky: 1 });
              for (let e = 0; e < 3; e++) L.cyl(hx1 + W * 0.5 - 5, 5 + h + e * 1.6, zc, 13.6, 0.4, 13.6, ST.neon, c, c, { p: 140 });
            } else if (t < 0.75)
              for (let e = -1; e < 2; e++) {
                L.box(hx1 + W * 0.5, 2.6, zc + e * 3, 1.4, h + 9 - abs(e) * 3, 1.1, ST.plain, '#fff8ee', '#fff');
                L.box(hx1 + W * 0.5 + 0.8, 5, zc + e * 3, 0.3, h + 5 - abs(e) * 3, 0.4, ST.neon, c, c, { p: 150 });
              }
            for (let e = 1; e < 4; e++) band(L, hx1, 2.6 + (h * e) / 3.2, zc, W, D, e % 2 ? c : n, 0.3, 0.22);
            L.box(hx1, 2.6 + h, zc, W + 1.6, 1, D + 1.6, ST.plain, '#fff8ee');
            for (const f of [1, 3]) if (r() < 0.8) blade(L, hx1, zc, W, D, f, D * 0.3 * (r() < 0.5 ? 1 : -1), 9, 10 + r() * 6, c, r);
            shops(L, hx1, zc, W, D, [1, 3], r, c);
            if (r() < 0.5) {
              L.box(hx1 - W * 0.15, 3.6 + h, zc, W * 0.5, 0.3, D * 0.4, ST.pool, '#19b5c8');
              for (let e = 0; e < 3; e++) L.tree('palm', hx1 + W * 0.25, 3.6 + h, zc - 8 + e * 8, 0.6);
            } else roofTop(L, hx1, 3.6 + h, zc, W, D, r, a, c, 0);
          }
        for (let q = 0; q < 6; q++) {
          L.tree('palm', x + w / 2 - 2.4, 2.6, z - 52 + q * 21, 1.1 + r() * 0.4);
          if (q % 2) lamp4(L, x - w / 2 + 1.2, z - 52 + q * 21, -1, 0, n);
        }
        L.spots.push({ k: 'park', x: X0 + w + (i == 1 ? 2 : 0) - (i == 1 ? 0 : 200), z, yaw: 0 });
        if (i == 2) {
          // the sand: shades, beds, watch towers, nets
          for (let q = 0; q < 26; q++) {
            const bx = 2162 + r() * 70,
              bz = z - 66 + r() * 132,
              by = hS(bx, bz),
              c1 = pickR(r, NEONS);
            if (by < 0.7 || by > 3.2) continue;
            L.prop('shade', bx, bz, 0.5, () => {
              L.cyl(bx, by - 0.3, bz, 0.16, 3.2, 0.16, ST.plain, '#fff');
              L.put('cone', bx, by + 2.3, bz, 4.2, 1.1, 4.2, ST.cloth, c1, '#fff');
            });
            for (const s of [-1, 1]) {
              L.box(bx + 0.4, by + 0.2, bz + s * 1.6, 2.4, 0.2, 0.9, ST.cloth, c1, '#fff');
              L.box(bx - 0.9, by + 0.4, bz + s * 1.6, 0.2, 0.9, 0.9, ST.cloth, c1, '#fff');
            }
          }
          if (j % 3 == 1) {
            const bx = 2204,
              by = hS(bx, z);
            for (const s of [-1, 1]) for (const t of [-1, 1]) L.cyl(bx + s * 1.8, by - 1, z + t * 1.8, 0.3, 4.4, 0.3, ST.wood, '#fff8ee');
            L.box(bx, by + 3.2, z, 5, 0.3, 5, ST.wood, '#fff8ee');
            L.box(bx, by + 3.5, z, 3.6, 2.6, 3.6, ST.win, pickR(r, PASTEL), n, { p: 120 });
            L.put('roof', bx, by + 6.1, z, 5, 1.6, 5, ST.tiles, '#ff5a6a');
            L.solid.push([bx - 2, z - 2, bx + 2, z + 2, by - 1, by + 7]);
          }
          if (j % 4 == 2) {
            const bx = 2186;
            for (const s of [-1, 1]) L.cyl(bx, hS(bx, z + s * 5) - 0.5, z + s * 5, 0.2, 3.4, 0.2, ST.plain, '#ffd93a');
            L.box(bx, hS(bx, z) + 1.6, z, 0.06, 1.2, 10, ST.lattice, '#fff');
          }
          for (let q = 0; q < 5; q++) {
            const bx = 2156 + r() * 8,
              bz = z - 60 + q * 28;
            L.tree('palm', bx, hS(bx, bz), bz, 1.2 + r() * 0.5);
          }
          if (j % 2) stall(L, 2152, z + 20, 1, r);
          if (j == 9) L.spots.push({ k: 'crowd', x: 2190, z, r: 60 });
        }
      });
  });
  // the pier with the big wheel
  for (let i = 0; i < 9; i++)
    SITE(2272 + i * 26, 150, (L, x, y, z, r) => {
      L.box(x, 3, z, 26, 0.6, 22, ST.wood, '#c98f58', '#c98f58', { solid: 1 });
      for (const s of [-1, 1]) {
        L.cyl(x, -8, z + s * 9, 1.1, 11, 1.1, ST.wood, '#8f5631');
        L.box(x, 4.5, z + s * 10.8, 26, 0.2, 0.2, ST.neon, NEONS[i % 8], '#fff', { p: 90 });
        L.box(x - 12, 3.6, z + s * 10.8, 0.25, 1, 0.25, ST.wood, '#fff8ee');
        L.light(x, z + s * 8, NEONS[i % 8], 13, 0.7);
      }
      if (i < 7 && i) {
        stall(L, x, z + (i % 2 ? 7 : -7), i % 2 ? 2 : 0, r);
      }
    });
  SITE(2234, 150, (L, x, y, z) => {
    L.put('ramp', x, 1, z, 22, 2.6, 28, ST.wood, '#c98f58', '#c98f58', { yaw: -PI / 2 });
    L.ramps.push({ x, z, w: 28, d: 22, y0: 1, y1: 3.6, yaw: 1 });
  });
  // villas on the islets
  for (const [x, z, R1] of ISLETS)
    for (let i = 0; i < 5; i++) {
      const a = i * 1.2566 + 1.1,
        d = R1 * 0.56;
      SITE(x + cos(a) * d, z + sin(a) * d, (L, X, y, Z, r) => {
        if (offRoad(X, Z) < 18) return;
        y = max(y, 2.2);
        const c = pickR(r, ['#fff8ee', '#fbe3cf', '#e6f2f5']);
        L.box(X, y - 1, Z, 20, 5.6, 13, ST.glass, c, '#ffb35a', { p: 210, solid: 1, sky: 1 });
        L.box(X, y + 4.6, Z, 22, 0.7, 15, ST.plain, c);
        L.box(X - 4, y + 5.3, Z, 10, 4, 9, ST.glass, c, '#ffb35a', { p: 210 });
        L.box(X - 4, y + 9.3, Z, 12, 0.6, 11, ST.plain, c);
        band(L, X, y + 4.4, Z, 22, 15, pickR(r, NEONS), 0.25, 0.1);
        const px = X + cos(a) * 15,
          pz = Z + sin(a) * 15;
        L.cyl(px, y + 0.05, pz, 11, 0.2, 11, ST.pool, '#19b5c8');
        L.cyl(px, y, pz, 12.4, 0.15, 12.4, ST.stone, '#e8e2d8');
        for (let q = 0; q < 5; q++) L.tree('palm', X + (r() - 0.5) * 34, y - 0.2, Z + (r() - 0.5) * 34, 0.9 + r() * 0.5);
        L.light(px, pz, '#19e3ff', 14, 0.8);
      });
    }

  /* Port Patang */
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 5; j++)
      SITE(800 + i * 62, 1610 + j * 78, (L, x, y, z, r) => {
        if (offRoad(x, z) < 24) return;
        for (let a = -1; a < 2; a++)
          for (let b = -2; b < 3; b++) {
            const n = 1 + ((r() * 4) | 0);
            for (let k = 0; k < n; k++) {
              if (r() < 0.1) break;
              const c = pickR(r, ['#d9443a', '#2f6fd0', '#f0a52a', '#2f9a5a', '#e8e4da', '#8b4d9e', '#ff7a3a', '#19a5b5']);
              L.box(x + a * 14, 2.8 + k * 5, z + b * 6, 13, 5, 5.4, ST.box, c, c, { solid: 1, sky: k == n - 1 && a == 0 && !b });
            }
          }
        if (r() < 0.5) pole4(L, x + 24, z + 22, '#ffb35a');
      });
  for (let i = 0; i < 4; i++)
    SITE(1276, 1440 + i * 150, (L, x, y, z, r) => {
      const c = i % 2 ? '#ff5a2e' : '#ffd93a';
      for (const s of [-1, 1])
        for (const t of [-1, 1]) L.box(x - 14 + s * 9, 2.8, z + t * 9, 1.8, 44, 1.8, ST.lattice, c, c, { sky: 1, solid: 1 });
      L.box(x + 8, 46, z, 92, 3.4, 4, ST.lattice, c, c, { sky: 1 });
      L.box(x - 14, 46.6, z, 12, 9, 12, ST.tech, c, '#19e3ff', { sky: 1 });
      L.box(x + 30, 41, z, 5, 5, 5, ST.glass, '#e8edf7', '#ffb35a', { p: 200 });
      L.box(x + 30, 20, z, 0.15, 21, 0.15, ST.plain, '#22242e');
      L.box(x + 30, 15, z, 13, 5, 5.4, ST.box, '#2f6fd0');
      band(L, x + 8, 49.4, z, 92, 4, c, 0.4, 0.1);
      L.light(x, z, '#ffb35a', 26, 0.7);
    });
  SITE(1385, 1690, (L, x, y, z, r) => {
    for (const [w, h, d, y0, c] of [
      [34, 11, 200, -5, '#c9302e'],
      [35, 0.8, 201, 6, '#fff'],
      [33, 1, 198, 6.8, '#5a6070']
    ])
      L.box(x, y0, z, w, h, d, ST.plain, c, c, { solid: 1, sky: 1 });
    L.put('ramp', x, -5, z - 114, 34, 12.8, 28, ST.plain, '#c9302e', '#c9302e', { yaw: PI });
    for (let j = 0; j < 9; j++)
      for (let i = 0; i < 2; i++)
        for (let k = 0; k < 2 + r() * 3; k++)
          L.box(
            x + (i ? 8 : -8),
            7.8 + k * 5,
            z - 78 + j * 14,
            14,
            5,
            12.6,
            ST.box,
            pickR(r, ['#d9443a', '#2f6fd0', '#f0a52a', '#2f9a5a', '#8b4d9e', '#19a5b5']),
            '#fff',
            { solid: 1, sky: 1 }
          );
    L.box(x, 7.8, z + 78, 28, 24, 20, ST.win, '#fff8ee', '#ffb35a', { p: 200, solid: 1, sky: 1 });
    L.box(x, 31.8, z + 76, 34, 4, 9, ST.glass, '#2a5f8f', '#19e3ff', { p: 200, sky: 1 });
    L.cyl(x, 31.8, z + 86, 7, 12, 7, ST.hazard, '#ffd93a', '#c9302e');
  });
  for (const [x, z] of [
    [640, 1420],
    [640, 1910],
    [700, 2000]
  ])
    SITE(x, z, (L, X, y, Z, r) => {
      const c = pickR(r, ['#5a7a9a', '#9a5a4a', '#6a8a5a']);
      L.box(X, 2.8, Z, 56, 11, 34, ST.box, c, c, { solid: 1, sky: 1 });
      L.put('roof', X, 13.8, Z, 58, 6, 36, ST.tiles, '#c9ced9');
      board(L, X, Z, 56, 34, 1, 0, 8, 4, '#ffd93a', r, 13);
      board(L, X, Z, 56, 34, 0, 0, 7, 5, '#19e3ff', r, 12);
    });
  SITE(1180, 2030, (L, x, y, z) => lighthouse(L, x, 2.8, z, 1));
  function lighthouse(L, x, y, z, s = 1) {
    for (let i = 0; i < 6; i++)
      L.cyl(x, y + i * 6 * s, z, (10 - i * 0.9) * s, 6 * s, (10 - i * 0.9) * s, ST.plain, i % 2 ? '#e5322d' : '#fff8ee', '#fff', {
        sky: 1
      });
    L.solid.push([x, z, 5 * s, null, y, y + 36 * s]);
    L.cyl(x, y + 36 * s, z, 7.4 * s, 0.8 * s, 7.4 * s, ST.plain, '#262b3b');
    L.cyl(x, y + 36.8 * s, z, 4 * s, 4 * s, 4 * s, ST.neon, '#fff3c0', '#fff', { p: 255, sky: 1 });
    L.put('dome', x, y + 40.8 * s, z, 5.4 * s, 3 * s, 5.4 * s, ST.plain, '#e5322d');
    L.spots.push({ k: 'beam', x, y: y + 38.8 * s, z });
    L.light(x, z, '#fff3c0', 40, 0.8);
  }

  /* The airport */
  SITE(-1500, 900, (L, x, y, z, r) => {
    L.box(x, 3.4, z, 190, 16, 44, ST.glass, '#2f7f9f', '#19e3ff', { p: 200, solid: 1, sky: 1 });
    L.box(x, 19.4, z, 200, 1.4, 54, ST.plain, '#fff8ee', '#fff', { sky: 1 });
    for (let i = 0; i < 5; i++) L.put('dome', x - 80 + i * 40, 20.8, z, 26, 7, 26, ST.glass, '#e8f4ff', '#ff2e88', { p: 180 });
    band(L, x, 19, z, 200, 54, '#ff2e88', 0.5, 0.1);
    board(L, x, z, 200, 54, 2, 0, 21, 12, '#ffd93a', () => 0.5, 42, 40);
    board(L, x, z, 200, 54, 0, 0, 21, 12, '#19e3ff', () => 0.5, 42, 40);
    for (let i = 0; i < 6; i++) lamp4(L, x - 90 + i * 36, z - 32, 0, -1, '#bfeaff');
    L.spots.push({ k: 'metro', x: x + 70, z: z - 36 }, { k: 'park', x: x - 40, z: z - 30, yaw: PI / 2 });
  });
  SITE(-1330, 940, (L, x, y, z) => {
    L.cyl(x, 3.4, z, 9, 44, 9, ST.stone, '#e8e2d8', '#fff', { sky: 1 });
    L.solid.push([x, z, 5, null, 3, 60]);
    L.cyl(x, 47.4, z, 18, 1.4, 18, ST.plain, '#fff8ee');
    L.cyl(x, 48.8, z, 16, 5.6, 16, ST.glass, '#2a7f9f', '#19e3ff', { p: 230, sky: 1 });
    L.cyl(x, 54.4, z, 19, 1.2, 19, ST.plain, '#e5322d');
    L.cyl(x, 55.6, z, 0.8, 12, 0.8, ST.neon, '#ff3030', '#ff3030', { p: 200 });
  });
  for (let i = 0; i < 4; i++)
    SITE(-1880 + i * 74, 930, (L, x, y, z, r) => {
      const c = ['#e5322d', '#2f6fd0', '#f0a52a', '#2f9a5a'][i];
      L.box(x, 3.4, z, 52, 12, 46, ST.box, c, c, { solid: 1, sky: 1 });
      L.put('roof', x, 15.4, z, 56, 8, 48, ST.tiles, '#dfe4ee');
      L.box(x, 3.5, z + 23.2, 36, 10, 0.4, ST.shop, '#1c2030', '#19e3ff');
    });
  for (let i = 0; i < 7; i++)
    SITE(-1920 + i * 150, 1080, (L, x, y, z) => {
      L.spots.push({ k: i % 3 == 1 ? 'heli' : 'plane', x, z, yaw: PI });
      L.light(x, z, '#bfeaff', 20, 0.6);
    });

  /* Lantern Keys */
  KEYS.forEach(([kx, kz, R1], q) => {
    for (let i = 0; i < 9; i++) {
      const a = i * 0.698 + q,
        d = R1 * (0.45 + (i % 3) * 0.14);
      SITE(kx + cos(a) * d, kz + sin(a) * d, (L, x, y, z, r) => {
        if (offRoad(x, z) < 12 || y < 0.6) return;
        if (i % 3 == 2) {
          for (let e = 0; e < 4; e++) L.tree('palm', x + (r() - 0.5) * 18, hS(x, z), z + (r() - 0.5) * 18, 1 + r() * 0.5);
          stall(L, x, z, i & 3, r);
          return;
        }
        const c = pickR(r, ['#ff8f6a', '#5ac8c0', '#ffd36a', '#b48aea', '#7ab8f0', '#ff9ac0']),
          w = 9,
          yaw = 0,
          h = y + 2.4;
        for (const s of [-1, 1]) for (const t of [-1, 1]) L.cyl(x + s * 4.4, y - 2, z + t * 4.4, 0.5, 4.6, 0.5, ST.wood, '#8f5631');
        L.box(x, h, z, 13, 0.4, 13, ST.wood, '#c98f58', '#c98f58', { solid: 1 });
        house(L, x, h + 1.4, z, w, 4.4, 9, r, c, pickR(r, ['#3f8fa8', '#e8604a', '#fff8ee']), yaw);
        for (let e = 0; e < 4; e++) {
          const lx = x - 6 + e * 4;
          L.put('ball', lx, h + 3.6, z + 6.4, 0.8, 0.9, 0.8, ST.neon, NEONS[(e + i) % 8], '#fff', { p: 140 });
        }
        L.put('ramp', x, y - 0.3, z + 9.6, 3, 2.8, 6, ST.wood, '#c98f58');
        L.ramps.push({ x, z: z + 9.6, w: 3, d: 6, y0: y - 0.3, y1: h + 0.4, yaw: 0 });
        L.light(x, z + 7, '#ff9a4a', 14, 0.9);
      });
    }
    SITE(kx + R1 * 0.5, kz + R1 * 0.82, (L, x, y, z, r) => {
      L.box(x, 1.2, z + 16, 4, 0.4, 46, ST.wood, '#c98f58', '#c98f58', { solid: 1 });
      for (let i = 0; i < 5; i++) for (const s of [-1, 1]) L.cyl(x + s * 1.8, -8, z - 4 + i * 10, 0.5, 9.4, 0.5, ST.wood, '#8f5631');
      for (let i = 0; i < 3; i++) {
        L.cyl(x + 1.8, 1.6, z + i * 16, 0.16, 2.6, 0.16, ST.plain, '#262b3b');
        L.put('ball', x + 1.8, 4, z + i * 16, 0.8, 0.9, 0.8, ST.neon, '#ff9a4a', '#fff', { p: 180 });
        L.light(x, z + i * 16, '#ff9a4a', 12, 0.9);
      }
      L.spots.push({ k: q % 2 ? 'jetski' : 'boat', x: x + 5, z: z + 26, yaw: PI });
    });
  });
  SITE(-1392, 3690, (L, x, y, z) => lighthouse(L, x, max(1, y) - 1, z, 1.25));
  SITE(2780, 420, (L, x, y, z) => lighthouse(L, x, max(1, y) - 1, z, 1.1));

  /* Croc Creek: houses on legs, wooden ways, lights of fireflies */
  for (let i = 0; i < 16; i++) {
    const a = i * 2.4,
      d = 130 + i * 41;
    SITE(-2500 + cos(a) * d, 2160 + sin(a) * d, (L, x, y, z, r) => {
      if (offRoad(x, z) < 14) return;
      const h = max(y, 0) + 1.8;
      L.box(x, h, z, 14, 0.4, 12, ST.wood, '#8a6a48', '#8a6a48', { solid: 1 });
      for (const s of [-1, 1]) for (const t of [-1, 1]) L.cyl(x + s * 6, -4, z + t * 5, 0.5, h + 4, 0.5, ST.wood, '#5e4630');
      if (i % 3) {
        L.box(x - 2, h + 0.4, z, 8, 4, 8, ST.wood, pickR(r, ['#7a8a5a', '#9a7a52', '#5f7f78']), '#fff', { solid: 1 });
        L.put('roof', x - 2, h + 4.4, z, 9.6, 2.6, 9.6, ST.wood, '#6b4a30');
        L.box(x + 2.1, h + 1.4, z, 0.1, 1.4, 1.8, ST.neon, '#ffb35a', '#fff', { p: 90 });
      }
      L.put('ramp', x, max(y, 0) - 0.4, z + 9, 3, 2.6, 6, ST.wood, '#8a6a48');
      L.ramps.push({ x, z: z + 9, w: 3, d: 6, y0: max(y, 0) - 0.4, y1: h + 0.4, yaw: 0 });
      L.light(x, z, '#c8ff6a', 16, 0.8);
      L.put('ball', x + 6, h + 3.4, z + 5, 0.8, 0.9, 0.8, ST.neon, '#c8ff6a', '#fff', { p: 160 });
      L.cyl(x + 6, h, z + 5, 0.16, 3.4, 0.16, ST.wood, '#5e4630');
      for (let e = 0; e < 7; e++)
        L.put('ball', x + (r() - 0.5) * 40, h + r() * 6, z + (r() - 0.5) * 40, 0.22, 0.22, 0.22, ST.neon, '#d8ff7a', '#d8ff7a', {
          p: 255,
          q: 90
        });
      if (i % 4 == 1) L.spots.push({ k: 'airboat', x: x + 12, z, yaw: 0 });
    });
  }

  /* Tiger Plains */
  SITE(-2690, 60, (L, x, y, z, r) => {
    for (let i = 0; i < 6; i++) {
      const a = i * 1.047,
        X = x + cos(a) * 26,
        Z = z + sin(a) * 26,
        Y = hS(X, Z);
      if (offRoad(X, Z) < 9) continue;
      L.cyl(X, Y - 1, Z, 11, 5, 11, ST.win, pickR(r, ['#e0b48a', '#d99a5a', '#c98a5a']), '#ffb35a', { p: 150, sky: 1 });
      L.solid.push([X, Z, 5.6, null, Y - 1, Y + 7]);
      L.put('cone', X, Y + 4, Z, 15, 7, 15, ST.wood, '#c9a050', '#c9a050', { sky: 1 });
    }
    L.cyl(x, y, z, 12, 0.4, 12, ST.stone, '#a98260');
    for (let i = 0; i < 5; i++) L.box(x + cos(i) * 1, y + 0.4, z + sin(i) * 1, 1.6, 0.5, 0.5, ST.wood, '#6b4a30', '#6b4a30', { yaw: i });
    L.put('cone', x, y + 0.8, z, 1.6, 2.4, 1.6, ST.neon, '#ff7a1f', '#ffd93a', { p: 255, q: 90 });
    L.light(x, z, '#ff9a4a', 30, 1);
    L.spots.push({ k: 'jeep', x: x + 40, z: z + 20, yaw: 0 }, { k: 'crowd', x, z, r: 18 });
  });
  SITE(-2380, 400, (L, x, y, z) => gateway(L, x, y, z, 1, '#c98a5a', 'TIGER'));
  function gateway(L, x, y, z, ax, c, s) {
    for (const q of [-1, 1]) {
      const X = ax ? x : x + q * 19,
        Z = ax ? z + q * 19 : z;
      L.box(X, y - 1, Z, 5, 17, 5, ST.stone, c, c, { solid: 1, sky: 1 });
      L.put('ball', X, y + 16, Z, 4, 4, 4, ST.neon, '#ffb35a', '#fff', { p: 160 });
      L.light(X, Z, '#ffb35a', 18, 0.8);
    }
    L.box(x, y + 13, z, ax ? 3 : 44, 6, ax ? 44 : 3, ST.wood, '#8f5631', '#8f5631', { sky: 1 });
  }
  for (let i = 0; i < 5; i++) {
    const a = i * 1.4 + 0.5;
    SITE(-2650 + cos(a) * 620, 20 + sin(a) * 560, (L, x, y, z, r) => {
      if (offRoad(x, z) < 20) return;
      L.cyl(x, y - 2.2, z, 46, 2.4, 40, ST.pool, '#2a9ab0');
      L.cyl(x, y - 2.3, z, 52, 2.4, 46, ST.stone, '#a98a58');
      for (let e = 0; e < 8; e++) L.tree('reed', x + cos(e) * 25, y, z + sin(e) * 22, 1.2);
      const X = x + 36,
        Y = hS(X, z);
      for (const s of [-1, 1]) for (const t of [-1, 1]) L.cyl(X + s * 2.4, Y - 1, z + t * 2.4, 0.5, 12, 0.5, ST.wood, '#8a6238');
      L.box(X, Y + 10.6, z, 7, 0.4, 7, ST.wood, '#a9764a', '#a9764a', { solid: 1 });
      L.put('cone', X, Y + 14, z, 9, 4, 9, ST.wood, '#c9a050');
      for (const s of [-1, 1]) L.cyl(X + s * 3, Y + 11, z, 0.3, 3.4, 0.3, ST.wood, '#8a6238');
      L.spots.push({ k: 'water', x, z });
    });
  }

  /* Mustard Fields: barns, silos, windmills, a village under a great tree */
  for (let i = 0; i < 11; i++)
    for (let j = 0; j < 7; j++) {
      const h = hash2(i * 3 + 1, j * 5 + 2);
      if (h > 0.3) continue;
      SITE(-1880 + (i + 0.12) * 172 + 20, -1960 + (j + 0.15) * 138 + 14, (L, x, y, z, r) => {
        if (offRoad(x, z) < 22 || kindAt(x, z) == GR.sea) return;
        const c = pickR(r, ['#c9302e', '#b8563f', '#3f8fa8', '#e8a03a']);
        L.box(x, y - 1, z, 18, 9, 24, ST.wood, c, c, { solid: 1, sky: 1 });
        L.put('roof', x, y + 8, z, 24, 7, 20, ST.tiles, '#e8e2d8', '#e8e2d8', { yaw: PI / 2, sky: 1 });
        L.box(x, y, z + 12.2, 8, 6, 0.3, ST.wood, '#fff8ee');
        if (h < 0.16) {
          L.cyl(x + 17, y - 1, z - 4, 8, 17, 8, ST.box, '#cfd6e2', '#cfd6e2', { sky: 1 });
          L.solid.push([x + 17, z - 4, 4, null, y - 1, y + 18]);
          L.put('dome', x + 17, y + 16, z - 4, 8.4, 4, 8.4, ST.plain, '#e5322d');
        } else L.spots.push({ k: 'mill', x: x + 22, z, y });
        for (let q = 0; q < 6; q++) L.tree('haybale', x - 16 + r() * 8, hS(x - 12, z + q * 3) - 0.1, z - 10 + q * 5, 1);
        fence4(L, x - 22, z + 18, x + 26, z + 18);
        if (h < 0.1) L.spots.push({ k: 'tractor', x: x + 6, z: z + 22, yaw: 1 });
      });
    }
  SITE(-1130, -1500, (L, x, y, z, r) => {
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * 6.28 + 0.2,
        d = 44 + (i % 3) * 17,
        X = x + cos(a) * d,
        Z = z + sin(a) * d;
      if (offRoad(X, Z) < 12) continue;
      const Y = hS(X, Z);
      house(
        L,
        X,
        Y,
        Z,
        9 + r() * 4,
        4.6 + r() * 2.6,
        9 + r() * 4,
        r,
        pickR(r, ['#e0b48a', '#f0d9a8', '#c98a8a', '#9ac0b0', '#e8a07a']),
        pickR(r, ['#b8563f', '#8b4d3e', '#3f6f8a']),
        (round((a / PI) * 2) * PI) / 2
      );
    }
    const X = x + 26,
      Z = z + 22,
      Y = hS(X, Z);
    L.cyl(X, Y, Z, 16, 0.8, 16, ST.stone, '#c9b9a0', '#c9b9a0', { solid: 0 });
    L.tree('baobab', X, Y + 0.6, Z, 1.9);
    for (let q = 0; q < 5; q++) {
      const a = q * 1.25;
      L.put('ball', X + cos(a) * 5, Y + 8.4, Z + sin(a) * 5, 0.8, 0.9, 0.8, ST.neon, NEONS[q], '#fff', { p: 150 });
    }
    L.light(X, Z, '#ffb35a', 30, 0.9);
    stall(L, X - 12, Z + 4, 3, r);
    stall(L, X + 4, Z - 12, 2, r);
    L.spots.push({ k: 'crowd', x: X, z: Z, r: 22 }, { k: 'tractor', x: x - 26, z: z + 16, yaw: 1 }, { k: 'metro', x: x + 34, z: z - 20 });
  });
  // petrol stations and small stops at the crossings
  for (const n of ['a2', 'a3', 's1', 'l1', 'c1', 'o2', 's5', 'p1', 'aa']) SITES.late = (SITES.late || []).concat(n);
  const lateSites = () => {
    for (const n of SITES.late) {
      const p = NODE[WAYP[n]];
      let bx = p.x,
        bz = p.z,
        bd = -99;
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * 6.283,
          x = p.x + cos(a) * 44,
          z = p.z + sin(a) * 44,
          d = min(offRoad(x, z), offRoad(x + 9, z), offRoad(x, z + 9), offRoad(x - 9, z), offRoad(x, z - 9)) - (hS(x, z) < 1 ? 99 : 0);
        if (d > bd) {
          bd = d;
          bx = x;
          bz = z;
        }
      }
      if (bd < 4) continue;
      SITE(bx, bz, (L, x, y, z, r) => {
        const c = pickR(r, NEONS);
        L.box(x, y - 0.6, z, 34, 0.8, 26, ST.pave, '#83879a', c, { p: 90, q: 60 });
        L.solid.push([x - 17, z - 13, x + 17, z + 13, y - 1, y + 0.2]);
        for (const s of [-1, 1]) {
          L.cyl(x + s * 8, y, z + 5, 0.8, 6, 0.8, ST.neon, c, c, { p: 90 });
          L.box(x + s * 4, y + 0.2, z + 5, 1.6, 2.6, 1.2, ST.tech, '#e8edf7', c, { solid: 1 });
        }
        L.box(x, y + 6, z + 5, 24, 1, 12, ST.plain, '#fff8ee', '#fff', { sky: 1 });
        band(L, x, y + 6.2, z + 5, 24, 12, c, 0.5, 0.1);
        L.box(x, y + 0.2, z - 8, 20, 5, 8, ST.shop, '#3a4160', c, { solid: 1 });
        L.box(x, y + 5.2, z - 8, 21, 0.5, 9, ST.plain, '#fff8ee');
        board(L, x, z - 8, 20, 8, 0, 0, y + 5.6, 3, c, r);
        L.light(x, z + 5, c, 26, 1);
        L.light(x, z - 2, '#ffe0b0', 20, 0.8);
        L.spots.push({ k: 'park', x: x - 13, z: z + 6, yaw: 0 }, { k: 'fuel', x, z });
      });
    }
  };

  /* Mount Momo: a palace of roofs on the top, cabins, flags on strings */
  SITE(MOMO[0], MOMO[1] - 14, (L, x, y, z, r) => {
    y = hS(x, z) - 1;
    L.cyl(x, y - 6, z, 78, 7, 78, ST.stone, '#c9cdd8', '#c9cdd8');
    L.solid.push([x, z, 39, null, y - 6, y + 1]);
    let h = y + 1;
    [
      [34, 9],
      [28, 8],
      [22, 8],
      [16, 7],
      [10, 7]
    ].forEach(([w, d], i) => {
      L.box(x, h, z, w, d, w, ST.deco, i % 2 ? '#fff0d8' : '#d9443a', '#ffd93a', { p: 210, solid: 1, sky: 1 });
      L.put('cone', x, h + d, z, (w + 11) * 1.3, 4.4, (w + 11) * 1.3, ST.tiles, '#2f6f8f', '#2f6f8f', { sky: 1, yaw: PI / 12 });
      L.cyl(x, h + d - 0.2, z, (w + 11) * 1.28, 0.3, (w + 11) * 1.28, ST.neon, '#ffb35a', '#ffb35a', { p: 100 });
      h += d + 2;
    });
    L.cyl(x, h + 2, z, 1.2, 12, 1.2, ST.neon, '#ffd93a', '#fff', { p: 230, sky: 1 });
    for (let i = 0; i < 6; i++) {
      const a = i * 1.047;
      for (let q = 1; q < 9; q++) {
        const t = q / 9,
          X = x + cos(a) * 38 * t,
          Z = z + sin(a) * 38 * t;
        L.box(X, lerp(y + 26, y + 3, t) - sin(t * PI) * 2.4, Z, 1.5, 1.2, 0.1, ST.cloth, NEONS[(q + i) % 8], '#fff', { yaw: a });
      }
      L.cyl(x + cos(a) * 38, y + 1, z + sin(a) * 38, 0.4, 5, 0.4, ST.wood, '#8f5631');
    }
    L.light(x, z, '#ffb35a', 50, 0.9);
    L.spots.push({ k: 'holo', x, z, y: h + 24, i: 2, big: 2.6 }, { k: 'metro', x: x + 30, z: z + 14 });
  });
  for (let i = 0; i < 12; i++) {
    const a = i * 0.83,
      d = 330 + (i % 4) * 150;
    SITE(MOMO[0] + cos(a) * d, MOMO[1] + sin(a) * d, (L, x, y, z, r) => {
      if (offRoad(x, z) < 10) return;
      house(L, x, y + 0.6, z, 10, 4.6, 9, r, '#a9764a', y > 200 ? '#f4f9ff' : '#8b4d3e', (((r() * 4) | 0) * PI) / 2);
      L.light(x, z, '#ffb35a', 16, 0.9);
    });
  }
  SITE(-1190, -2570, (L, x, y, z, r) => {
    L.box(x + 26, 0.8, z, 40, 0.4, 5, ST.wood, '#c98f58', '#c98f58', { solid: 1 });
    house(L, x, max(y, 1.6), z, 16, 6, 14, r, '#c98a5a', '#3f6f8a');
    for (let i = 0; i < 4; i++) {
      const X = x - 12 + i * 9,
        Z = z + 22,
        Y = hS(X, Z);
      L.put('cone', X, Y - 0.3, Z, 6, 4.4, 6, ST.cloth, NEONS[i], '#fff');
    }
    L.spots.push({ k: 'boat', x: x + 44, z: z + 7, yaw: -PI / 2 });
  });

  /* Camel Canyon: a fort of sandstone, tents, mirrors for the sun, ears for the stars */
  SITE(1720, -2700, (L, x, y, z, r) => {
    const c = '#d98a52',
      H1 = 13,
      S1 = 52;
    y = hS(x, z) - 2;
    for (const f of [0, 1, 2, 3]) {
      const u = f & 1;
      for (const s of f == 0 ? [-1, 1] : [0]) {
        const len = f == 0 ? 40 : S1 * 2,
          off = s * 32;
        const X = x + (u ? (f == 1 ? S1 : -S1) : off),
          Z = z + (u ? 0 : f ? -S1 : S1);
        L.box(X, y - 4, Z, u ? 5 : len, H1 + 4, u ? len : 5, ST.stone, c, c, { solid: 1, sky: 1 });
        for (let q = -len / 2 + 2; q < len / 2; q += 4) L.box(X + (u ? 0 : q), y + H1, Z + (u ? q : 0), 2.2, 1.8, 2.2, ST.stone, c);
      }
    }
    for (const s of [-1, 1])
      for (const t of [-1, 1]) {
        const X = x + s * S1,
          Z = z + t * S1;
        L.cyl(X, y - 4, Z, 15, H1 + 11, 15, ST.stone, c, c, { sky: 1 });
        L.solid.push([X, Z, 7.6, null, y - 4, y + H1 + 7]);
        L.cyl(X, y + H1 + 7, Z, 17, 1, 17, ST.plain, '#ffd9a0');
        chhatri(L, X, y + H1 + 8, Z, 6, '#f0c89a', '#ff7a1f');
      }
    for (const s of [-1, 1]) {
      L.box(x + s * 15, y - 4, z + S1, 8, H1 + 12, 9, ST.stone, c, c, { solid: 1 });
      chhatri(L, x + s * 15, y + H1 + 8, z + S1, 4.4, '#f0c89a', '#ffd93a');
    }
    L.box(x, y + 9, z + S1, 24, 6, 6, ST.stone, c);
    L.box(x, y - 3, z - 16, 44, 18, 30, ST.deco, '#e8b07a', '#ff7a1f', { p: 200, solid: 1, sky: 1 });
    L.put('dome', x, y + 15, z - 16, 24, 13, 24, ST.tiles, '#f0c89a', '#f0c89a', { sky: 1 });
    for (const s of [-1, 1]) chhatri(L, x + s * 17, y + 15, z - 16, 5, '#f0c89a', '#ff2e88');
    for (let i = 0; i < 6; i++) {
      stall(L, x - 30 + i * 12, z + 22 + (i % 2) * 8, 0, r);
      L.light(x - 30 + i * 12, z + 10, '#ff9a4a', 20, 0.9);
    }
    L.light(x, z - 2, '#ff9a4a', 50, 0.8);
    L.spots.push(
      { k: 'crowd', x, z: z + 20, r: 30 },
      { k: 'holo', x, z: z - 16, y: y + 40, i: 1, big: 2.6 },
      { k: 'metro', x: x + 6, z: z + 78 }
    );
  });
  SITE(1140, -2720, (L, x, y, z, r) => {
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 7; j++) {
        const X = x - 50 + i * 20,
          Z = z - 54 + j * 18,
          Y = hS(X, Z);
        if (offRoad(X, Z) < 10) continue;
        L.cyl(X, Y - 1, Z, 0.7, 4, 0.7, ST.plain, '#8a92a2');
        L.put('ramp', X, Y + 2, Z, 12, 5, 9, ST.solar, '#223', '#223', { yaw: PI });
      }
  });
  for (const [x, z] of [
    [2200, -3090],
    [2290, -3040],
    [2160, -2990]
  ])
    SITE(x, z, (L, X, y, Z) => {
      L.cyl(X, y - 2, Z, 8, 12, 8, ST.plain, '#e8edf7', '#fff', { solid: 0, sky: 1 });
      L.solid.push([X, Z, 4, null, y - 2, y + 10]);
      L.put('dome', X, y + 26, Z, 30, -13, 30, ST.tech, '#f4f7fc', '#19e3ff', { sky: 1 });
      L.cyl(X, y + 13, Z, 0.8, 20, 0.8, ST.neon, '#ff2e88', '#ff2e88', { p: 160 });
      L.light(X, Z, '#19e3ff', 24, 0.7);
    });
  for (const [x, z, s] of [
    [1420, -2900, 1],
    [2060, -2300, 1.3],
    [980, -2100, 0.9]
  ])
    SITE(x, z, (L, X, y, Z) => {
      for (const q of [-1, 1])
        for (let i = 0; i < 5; i++)
          L.box(
            X + q * (17 - i * 1.5) * s,
            y - 4 + i * 7 * s,
            Z,
            (12 - i) * s,
            7.2 * s,
            (13 - i) * s,
            ST.stone,
            i % 2 ? '#cf6a3a' : '#dd7c48',
            '#cf6a3a',
            { solid: 1, sky: 1 }
          );
      L.box(X, y - 4 + 34 * s, Z, 40 * s, 7 * s, 9 * s, ST.stone, '#d87440', '#d87440', { solid: 1, sky: 1 });
      L.box(X + 3 * s, y - 4 + 41 * s, Z, 26 * s, 4 * s, 7 * s, ST.stone, '#c4602f', '#c4602f', { sky: 1 });
    });
  for (let i = 0; i < 5; i++)
    SITE(1300 + i * 30, -2240 + (i % 2) * 22, (L, x, y, z, r) => {
      L.put('cone', x, y - 0.3, z, 13, 8, 13, ST.cloth, pickR(r, NEONS), '#fff6e0');
      L.solid.push([x, z, 4.4, null, y - 1, y + 5]);
      L.light(x, z + 8, '#ff9a4a', 14, 1);
    });

  /* Loopland */
  SITE(90, -1330, (L, x, y, z, r) => {
    for (const s of [-1, 1]) {
      L.box(x + s * 34, 4, z, 12, 26, 9, ST.brick, s > 0 ? '#ff2e88' : '#19b5ff', '#fff', { solid: 1, sky: 1 });
      L.put('cone', x + s * 34, 30, z, 16, 13, 16, ST.tiles, '#ffd93a', '#ffd93a', { sky: 1 });
      L.light(x + s * 34, z + 8, '#ffd93a', 24, 1);
    }
    L.box(x, 21, z, 58, 13, 3, ST.sign, '#ffd93a', '#ffd93a', { p: 61, sky: 1 });
    for (let i = 0; i < 12; i++) L.put('ball', x - 28 + i * 5.1, 34.4, z, 1.5, 1.5, 1.5, ST.neon, NEONS[i % 8], '#fff', { p: 200, q: 90 });
    L.spots.push({ k: 'metro', x: x - 60, z: z + 8 });
  });
  SITE(220, -1560, (L, x, y, z, r) => {
    L.cyl(x, 3.6, z, 250, 0.5, 230, ST.pave, '#d9a8c4', '#ffd93a', { q: 255 });
    L.box(x, 4.1, z - 74, 40, 20, 30, ST.brick, '#ffb7dc', '#ff2e88', { solid: 1, sky: 1 });
    for (const [a, b, h, c] of [
      [-22, -88, 38, '#9a6bff'],
      [22, -88, 38, '#19b5ff'],
      [-22, -60, 30, '#ff7ab8'],
      [22, -60, 30, '#ffd93a'],
      [0, -74, 52, '#ff2e88']
    ]) {
      L.cyl(x + a, 4, z + b, 11, h, 11, ST.win, '#fff0f6', c, { p: 210, sky: 1 });
      L.solid.push([x + a, z + b, 5.6, null, 3, h]);
      L.put('cone', x + a, 4 + h, z + b, 14, 15, 14, ST.tiles, c, c, { sky: 1 });
      L.cyl(x + a, 3.7 + h, z + b, 13, 0.5, 13, ST.neon, c, c, { p: 160 });
    }
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * 6.283;
      stall(L, x + cos(a) * 70, z + sin(a) * 60, round((-a / PI) * 2 + 1) & 3, r);
      lamp4(L, x + cos(a) * 100, z + sin(a) * 92, -round(cos(a)), 0, NEONS[i % 8]);
    }
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * 6.283 + 0.2;
      L.tree(i % 2 ? 'pink' : 'round', x + cos(a) * 112, 4, z + sin(a) * 104, 1.2);
    }
    L.spots.push({ k: 'crowd', x, z, r: 80 }, { k: 'funfair', x, z });
  });

  // a way of lights from the gate to the rides, and poles with coloured lamps round each of them
  const party = (L, x, y, z, c, h = 7) =>
    L.prop('lamp', x, z, 0.5, () => {
      L.cyl(x, y - 1, z, 0.3, h + 1, 0.3, ST.plain, '#262b3b');
      L.put('ball', x, y + h - 0.3, z, 1.2, 1.2, 1.2, ST.neon, c, '#fff', { p: 200 });
      L.cyl(x, y + h * 0.62, z, 1.5, 0.16, 1.5, ST.neon, c, c, { p: 130 });
    });
  for (let i = 0; i < 8; i++)
    SITE(90, -1352 - i * 20, (L, x, y, z, r) => {
      y = max(hS(x - 11, z - 9), hS(x + 11, z - 9), hS(x - 11, z + 9), hS(x + 11, z + 9));
      L.box(x, y - 1, z, 21, 1.16, 20, ST.pave, i % 2 ? '#d9a8c4' : '#c9b0e8', '#ffd93a', { q: 255 });
      for (const s of [-1, 1]) {
        party(L, x + s * 11.4, y, z, NEONS[(i + (s > 0 ? 3 : 0)) % 8]);
        L.light(x + s * 9, z, NEONS[(i + (s > 0 ? 3 : 0)) % 8], 15, 0.95);
        if (i % 2 && i < 7) stall(L, x + s * 17, z, s > 0 ? 3 : 1, r);
      }
      lanterns(L, x - 11.4, z, x + 11.4, z, y + 7.4, r, 7);
    });
  for (const [cx, cz, R1, n] of [
    [150, -1480, 13, 8],
    [330, -1390, 12, 6],
    [70, -1690, 16, 7],
    [250, -1700, 22, 8]
  ])
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283 + 0.3;
      SITE(cx + cos(a) * R1, cz + sin(a) * R1, (L, x, y, z) => {
        y = max(y, 4);
        party(L, x, y, z, NEONS[(i * 3 + n) % 8], 5.4);
        L.light(x, z, NEONS[(i * 3 + n) % 8], 16, 0.95);
      });
    }

  /* Dino Isle */
  SITE(DINO[0] - 372, DINO[1] - 20, (L, x, y, z, r) => {
    y = max(y, 1.6);
    for (const s of [-1, 1]) {
      L.box(x + 20, y - 2, z + s * 13, 6, 24, 6, ST.wood, '#8a6238', '#8a6238', { solid: 1, sky: 1 });
      L.put('cone', x + 20, y + 22, z + s * 13, 4, 5, 4, ST.neon, '#ff7a1f', '#ffd93a', { p: 255, q: 90 });
      L.light(x + 20, z + s * 13, '#ff7a1f', 24, 1);
    }
    L.box(x + 20, y + 15, z, 4, 6, 30, ST.wood, '#6b4a30', '#6b4a30', { sky: 1 });
    L.box(x - 30, 0.8, z, 60, 0.4, 7, ST.wood, '#c98f58', '#c98f58', { solid: 1 });
    L.spots.push(
      { k: 'boat', x: x - 52, z: z + 9, yaw: PI / 2 },
      { k: 'jeep', x: x + 34, z: z + 12, yaw: 0 },
      { k: 'metro', x: x + 6, z: z - 22 }
    );
  });
  for (const [a, b, s] of [
    [-210, 120, 1.2],
    [-250, -120, 0.9],
    [60, 250, 1]
  ])
    SITE(DINO[0] + a, DINO[1] + b, (L, x, y, z) => {
      L.put('dome', x, y - 0.5, z, 34 * s, 17 * s, 34 * s, ST.glass, '#c8f0ff', '#3dff9e', { p: 200, sky: 1 });
      L.solid.push([x, z, 16 * s, null, y - 1, y + 13 * s]);
      L.cyl(x, y - 1, z, 36 * s, 1.6, 36 * s, ST.neon, '#3dff9e', '#3dff9e', { p: 110 });
      L.box(x - 17 * s, y - 0.5, z, 5, 5, 6, ST.tech, '#e8edf7', '#3dff9e', { solid: 1 });
      L.light(x, z, '#3dff9e', 34, 0.9);
    });
  for (let i = 0; i < 7; i++) {
    const a = i * 0.9;
    SITE(DINO[0] + cos(a) * 250, DINO[1] + sin(a) * 240, (L, x, y, z, r) => {
      if (offRoad(x, z) < 8) return;
      for (let q = 0; q < 3; q++)
        L.put(
          'ball',
          x + (r() - 0.5) * 5,
          y - 0.2,
          z + (r() - 0.5) * 5,
          2.2,
          3,
          2.2,
          ST.plain,
          pickR(r, ['#f4ead0', '#d8f0c8', '#f7d0b8']),
          '#fff'
        );
      L.cyl(x, y - 0.4, z, 9, 0.8, 9, ST.wood, '#a9824a');
    });
  }

  /* What grows by itself: every kind of ground has its plants */
  const WILD = {
      [GR.grass]: [
        34,
        (x, z, r) => {
          const f = fbm(x / 150 + 3, z / 150 + 8, 2);
          return f > 0.54
            ? r < 0.68
              ? 'round'
              : r < 0.8
                ? 'street'
                : r < 0.88
                  ? 'pink'
                  : 'bush'
            : r < 0.1
              ? 'round'
              : r < 0.26
                ? 'bush'
                : r < 0.55
                  ? 'flower'
                  : r < 0.7
                    ? 'tuft'
                    : r < 0.74
                      ? 'rock'
                      : 0;
        }
      ],
      [GR.pine]: [44, (x, z, r, y) => (r < 0.8 ? (y > 150 ? 'snowpine' : 'pine') : r < 0.9 ? 'rock' : 'bush')],
      [GR.snow]: [16, (x, z, r) => (r < 0.5 ? 'snowpine' : r < 0.7 ? 'rock' : 0)],
      [GR.rock]: [12, (x, z, r) => (r < 0.5 ? 'rock' : r < 0.7 ? 'pine' : 0)],
      [GR.dry]: [
        30,
        (x, z, r) => (r < 0.16 ? 'acacia' : r < 0.19 ? 'baobab' : r < 0.8 ? 'tuft' : r < 0.86 ? 'rock' : r < 0.92 ? 'bush' : 0)
      ],
      [GR.swamp]: [46, (x, z, r) => (r < 0.42 ? 'mangrove' : r < 0.8 ? 'reed' : r < 0.9 ? 'fern' : 0)],
      [GR.desert]: [15, (x, z, r) => (r < 0.34 ? 'cactus' : r < 0.6 ? 'tuft' : r < 0.8 ? 'redrock' : 0)],
      [GR.redrock]: [9, (x, z, r) => (r < 0.6 ? 'redrock' : 0)],
      [GR.jungle]: [52, (x, z, r) => (r < 0.46 ? 'jungle' : r < 0.56 ? 'palm' : r < 0.9 ? 'fern' : 'flower')],
      [GR.sand]: [14, (x, z, r, y) => (y < 1.1 ? 0 : r < 0.4 ? 'palm' : r < 0.5 ? 'rock' : 0)],
      [GR.mustard]: [150, () => 'mustard'],
      [GR.wheat]: [130, () => 'wheat'],
      [GR.crop]: [110, () => 'crop'],
      [GR.soil]: [6, (x, z, r) => (r < 0.3 ? 'haybale' : 0)],
      [GR.sea]: [
        40,
        (x, z, r, y) => {
          if (y > -2.6)
            return hypot(x + 2560, z - 2150) < 1000 ? (r < 0.2 ? 'lily' : r < 0.3 ? 'reed' : 0) : y < -1.4 && r < 0.06 ? 'star' : 0;
          const reef = fbm(x / 90 + 40, z / 90 + 12, 2),
            q = (r * 5) % 1;
          if (reef > 0.5)
            return r < 0.22
              ? 'coral'
              : r < 0.36
                ? 'fan'
                : r < 0.48
                  ? 'tube'
                  : r < 0.6
                    ? 'brain'
                    : r < 0.7
                      ? 'anem'
                      : r < 0.86 && y < -7
                        ? 'kelp'
                        : r < 0.9
                          ? 'rock'
                          : 0;
          return r < 0.05 ? 'rock' : r < 0.12 && y < -7 ? 'kelp' : r < 0.17 ? 'coral' : r < 0.2 ? 'star' : 0;
        }
      ],
      [GR.park]: [22, (x, z, r) => (r < 0.5 ? 'round' : r < 0.7 ? 'pink' : 'flower')],
      [GR.ash]: [5, (x, z, r) => (r < 0.5 ? 'rock' : 0)]
    },
    BIGP = {
      round: 0.6,
      street: 0.4,
      pink: 0.6,
      palm: 0.45,
      pine: 0.5,
      snowpine: 0.5,
      acacia: 0.5,
      baobab: 1.9,
      jungle: 0.6,
      mangrove: 0.9,
      cactus: 0.6,
      rock: 1,
      redrock: 1.1,
      haybale: 1
    };
  FILL.push((L, x0, z0) => {
    const k0 = kindAt(x0 + 64, z0 + 64),
      W2 = max(
        ...[k0, kindAt(x0 + 20, z0 + 20), kindAt(x0 + 108, z0 + 20), kindAt(x0 + 20, z0 + 108), kindAt(x0 + 108, z0 + 108)].map(g =>
          WILD[g] ? WILD[g][0] : 0
        )
      );
    if (!W2 || L.sky) return;
    const n = round(W2 * (SMALL ? 1.4 : 2.6)),
      r = L.r;
    for (let i = 0; i < n; i++) {
      const x = x0 + r() * CH,
        z = z0 + r() * CH,
        a = r(),
        b = r(),
        g = kindAt(x, z),
        w = WILD[g];
      if (!w || b * W2 > w[0]) continue;
      const y = hS(x, z),
        p = w[1](x, z, a, y),
        big = p in BIGP;
      if (!p || offRoad(x, z) < (big ? 4 : 2.6) || deckAt(x, z, 99) > -99) continue;
      let hit = 0;
      for (const s of L.solid)
        if (s[3] === null ? hypot(x - s[0], z - s[1]) < s[2] + 2 : x > s[0] - 2 && x < s[2] + 2 && z > s[1] - 2 && z < s[3] + 2) {
          hit = 1;
          break;
        }
      if (hit) continue;
      const s = p == 'mustard' || p == 'wheat' || p == 'crop' ? 1.15 : 0.75 + r() * 0.75;
      L.tree(p, x, y - (p == 'lily' ? y : 0.15), z, s);
      if (big) L.solid.push([x, z, BIGP[p] * s, null, y - 1, y + 5 * s]);
    }
  });

  /* Roads in the air, drawn once for the whole map */
  let deckM = null;
  function makeDecks() {
    const P = [],
      N1 = [],
      U1 = [],
      X = [],
      v = (x, y, z, a, b, c, u, s, k) => {
        P.push(x, y, z);
        N1.push(a, b, c);
        U1.push(u, s, k);
        return P.length / 3 - 1;
      },
      q4 = (a, b, c, d) => X.push(a, b, c, a, c, d);
    const rope = (a, b, r = 0.2) => {
      const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]],
        l = hypot(...d),
        h = hypot(d[0], d[2]) || 1,
        s = [d[2] / h, 0, -d[0] / h],
        u = [(s[1] * d[2]) / l - (s[2] * d[1]) / l, (s[2] * d[0]) / l - (s[0] * d[2]) / l, (s[0] * d[1]) / l - (s[1] * d[0]) / l],
        R = [
          [1, 0],
          [0, 1],
          [-1, 0],
          [0, -1]
        ].map(([i, j]) => [s[0] * i + u[0] * j, s[1] * i + u[1] * j, s[2] * i + u[2] * j]),
        I = [a, b].map(p => R.map(n => v(p[0] + n[0] * r, p[1] + n[1] * r, p[2] + n[2] * r, n[0], n[1], n[2], 0, 0, 4)));
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) & 3;
        q4(I[0][i], I[1][i], I[1][j], I[0][j]);
      }
    };
    const L = new Lot(rng(4));
    L.ramps = [];
    for (const e of EDGE) {
      if (!e.up && !e.sky) continue;
      const Q = e.P,
        hw = e.hw;
      let I = null;
      Q.forEach((p, i) => {
        const a = Q[max(0, i - 1)],
          b = Q[min(Q.length - 1, i + 1)],
          l = hypot(b[0] - a[0], b[1] - a[1]),
          dx = (b[0] - a[0]) / l,
          dz = (b[1] - a[1]) / l,
          s = e.S[i],
          y = p[2] + 0.02,
          x = p[0],
          z = p[1],
          at4 = (u, h) => [x + dz * u, y + h, z - dx * u],
          J = [];
        for (const [u, h, nx, ny, k] of [
          [-hw, 0, 0, 1, 1],
          [hw, 0, 0, 1, 1],
          [hw, 0, -1, 0, 2],
          [hw, 0.9, -1, 0, 2],
          [hw, 0.9, 0, 1, 2],
          [hw + 0.7, 0.9, 0, 1, 2],
          [hw + 0.7, 0.9, 1, 0, 2],
          [hw + 0.7, -1.5, 1, 0, 2],
          [hw + 0.7, -1.5, 0, -1, 3],
          [-hw - 0.7, -1.5, 0, -1, 3],
          [-hw - 0.7, -1.5, -1, 0, 2],
          [-hw - 0.7, 0.9, -1, 0, 2],
          [-hw - 0.7, 0.9, 0, 1, 2],
          [-hw, 0.9, 0, 1, 2],
          [-hw, 0.9, 1, 0, 2],
          [-hw, 0, 1, 0, 2]
        ]) {
          const c = at4(u, h);
          J.push(v(c[0], c[1], c[2], dz * nx, ny, -dx * nx, u, s, k + (hw > 10 ? 10 : 0)));
        }
        if (I) for (let j = 0; j < 16; j += 2) q4(I[j], I[j + 1], J[j + 1], J[j]);
        I = J;
      });
      // towers and ropes for the long bridges
      if (e.up && e.len > 240)
        for (const t of [0.3, 0.7]) {
          const i = round(t * (Q.length - 1)),
            p = Q[i],
            a = Q[i - 1],
            b = Q[i + 1],
            l = hypot(b[0] - a[0], b[1] - a[1]),
            dx = (b[0] - a[0]) / l,
            dz = (b[1] - a[1]) / l,
            yaw = atan2(-dz, dx),
            c = e.id % 2 ? '#ff2e88' : '#19e3ff';
          for (const s of [-1, 1]) {
            const x = p[0] + dz * s * (hw + 2.4),
              z = p[1] - dx * s * (hw + 2.4);
            L.box(x, -12, z, 3.4, p[2] + 58, 3.4, ST.plain, '#fff8ee', '#fff', { yaw });
            L.box(x, p[2], z, 3.8, 46, 0.5, ST.neon, c, c, { yaw, p: 90 });
            L.wall(x, z, 3.4, 3.4, -12, p[2] + 46);
            for (let q = 1; q < 6; q++)
              for (const w of [-1, 1]) {
                const d = q * 11,
                  y0 = p[2] + 45 - q * 1.5,
                  bx = p[0] + dx * w * d + dz * s * (hw + 0.3),
                  bz = p[1] + dz * w * d - dx * s * (hw + 0.3);
                rope([x, y0, z], [bx, p[2] + 0.8, bz]);
              }
          }
          L.box(p[0], p[2] + 38, p[1], 2.6, 3, hw * 2 + 6, ST.plain, '#fff8ee', '#fff', { yaw });
        }
      if (e.up)
        for (let s = 20; s < e.len - 10; s += 34) {
          const i = clamp(round((s / e.len) * (Q.length - 1)), 0, Q.length - 1),
            p = Q[i];
          if (p[2] > 5) {
            L.box(p[0], -14, p[1], 3, p[2] + 12.6, 8, ST.stone, '#c9cdd8');
            L.wall(p[0], p[1], 3, 8, -14, p[2] - 1.5);
          }
        }
      for (let s = 14; s < e.len; s += 28) {
        const i = clamp(round((s / e.len) * (Q.length - 1)), 1, Q.length - 1),
          p = Q[i],
          a = Q[i - 1],
          l = hypot(p[0] - a[0], p[1] - a[1]),
          dx = (p[0] - a[0]) / l,
          dz = (p[1] - a[1]) / l,
          k = ((s / 28) | 0) % 2 ? 1 : -1,
          x = p[0] + dz * k * (hw + 0.4),
          z = p[1] - dx * k * (hw + 0.4),
          c = e.sky ? NEONS[((s / 28) | 0) % 2] : '#ffe0b0';
        L.cyl(x, p[2] + 0.8, z, 0.3, 7, 0.3, ST.plain, '#262b3b');
        L.box(x - dz * k * 1.6, p[2] + 7.7, z + dx * k * 1.6, 0.5, 0.22, 2.6, ST.neon, c, c, { yaw: atan2(-dz, dx), p: 255 });
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(N1, 3));
    g.setAttribute('way', new THREE.Float32BufferAttribute(U1, 3));
    g.setIndex(X);
    deckM = new THREE.Mesh(
      g,
      matOf(
        `attribute vec3 way; varying vec3 vW; varying vec3 vN; varying vec3 vY; void main(){ vW=position; vN=normal; vY=way; vec4 worldPosition=vec4(position,1.); vec3 transformedNormal=(viewMatrix*vec4(normal,0.)).xyz; gl_Position=projectionMatrix*viewMatrix*worldPosition;
  #include <shadowmap_vertex>
  }`,
        G_LIT +
          G_ROAD +
          `varying vec3 vW; varying vec3 vN; varying vec3 vY; void main(){ vec3 n=normalize(vN),a,ec=vec3(0.),E=vec3(0.); float k=mod(vY.z,10.),px=length(fwidth(vW.xz)),em=0.,wet=uWet; if(k<1.5){ float hw=vY.z>5.?12.:9.; vec4 ws=vec4(0.,(vY.x+16.)/31.875,abs(fract(vY.y/24.)*2.-1.),0.); a=roadCol(vW.xz,abs(vY.x)-(vY.z>5.?12.:9.3),ws,2+(vY.z>5.?64:0),px,em,ec,wet); } else if(k<2.5){ a=vec3(.62,.64,.7); if(n.y>.5) E=mix(vec3(1.,.12,.5),vec3(.05,.8,1.),step(.5,fract(vY.y/96.)))*uNite*1.8; } else if(k<3.5) a=vec3(.12,.13,.19); else { a=vec3(.92,.88,.78); E=vec3(1.,.72,.42)*uNite*.9; }
    vec3 C=lit(a,n,vW,getShadowMask(),1.,.35)+E; if(k<1.5&&wet>.01){ vec3 v=normalize(cameraPosition-vW); C+=skyAt(reflect(-v,n))*wet*.35*(.1+.9*pow(1.-max(v.y,0.),3.)); C+=vec3(.9,.7,.5)*.035*uNite; } C=hazed(C,vW); ${G_END} }`
      )
    );
    deckM.castShadow = deckM.receiveShadow = true;
    deckM.frustumCulled = false;
    S4.add(deckM);
    for (const sh in L.S) {
      const m = meshOf(sh, L.S[sh].F, L.S[sh].K, BMAT[sh], null);
      m.frustumCulled = false;
      m.receiveShadow = true;
      S4.add(m);
    }
    for (const s of L.solid) addSolid(s);
  }

  /* ----- Moti Nagar, the town on the floor of the sea ----- */
  const MOTI = [3060, -520],
    PEARL = { x: MOTI[0], y: 0, z: MOTI[1] };
  SITE(MOTI[0], MOTI[1], (L, x, y, z, r) => {
    // the square with the great pearl
    for (let a = 0; a < 12; a++) y = max(y, hS(x + cos(a * 0.5236) * 24, z + sin(a * 0.5236) * 24));
    y += 0.2;
    PEARL.y = y + 6.4;
    L.cyl(x, y - 8, z, 62, 8, 62, ST.deco, '#dfe9ee', '#7affff', { p: 90 });
    L.cyl(x, y, z, 58, 0.4, 58, ST.pave, '#bcd6e0');
    L.cyl(x, y, z, 60, 0.3, 60, ST.neon, '#19e3ff', '#19e3ff', { p: 110 });
    L.cyl(x, y + 0.06, z, 40, 0.38, 40, ST.stone, '#e8f2f4');
    for (let i = 0; i < 16; i++) {
      const a = (i * PI) / 8;
      L.box(x + cos(a) * 20, y + 0.4, z + sin(a) * 20, 0.5, 0.12, 5, ST.neon, i % 2 ? '#ff7ab8' : '#19e3ff', '#fff', { yaw: -a, p: 90 });
    }
    L.solid.push([x, z, 31, null, y - 8, y + 0.4]);
    L.cyl(x, y + 0.4, z, 22, 0.8, 22, ST.stone, '#fff4e4');
    L.cyl(x, y + 1.2, z, 15, 0.8, 15, ST.stone, '#ffe0ea');
    for (let i = 0; i < 10; i++) {
      const a = i * 0.6283,
        c = i % 2 ? '#ff8ac0' : '#ffb8d8';
      for (const [d, h, w, u] of i % 2
        ? [
            [4.4, 1.8, 2.8, 1.2],
            [6.2, 2.5, 3.4, 1.4],
            [8, 3.5, 3.4, 1.6],
            [9.4, 4.8, 2.6, 1.7],
            [10.2, 6.2, 1.3, 1.5]
          ]
        : [
            [4, 2.2, 2.4, 1.6],
            [5.4, 3.4, 2.8, 1.8],
            [6.4, 4.9, 2.4, 1.8],
            [7, 6.4, 1.3, 1.5]
          ])
        L.box(x + cos(a) * d, y + h, z + sin(a) * d, 1, u, w, ST.plain, c, '#fff', { yaw: -a });
    }
    L.put('ball', x, y + 2.6, z, 7, 7, 7, ST.neon, '#fff6ea', '#fff', { p: 130 });
    L.solid.push([x, z, 4, null, y, y + 10]);
    L.light(x, z, '#fff0e0', 34, 1);
    for (let i = 0; i < 8; i++) {
      const a = (i * PI) / 4 + PI / 8,
        u = x + cos(a) * 25,
        w = z + sin(a) * 25,
        c = NEONS[i % 8];
      L.cyl(u, y, w, 1.8, 11, 1.8, ST.stone, '#fff4e4');
      L.cyl(u, y + 11, w, 2.6, 0.7, 2.6, ST.plain, '#ffd22e');
      L.put('ball', u, y + 11.6, w, 2, 2, 2, ST.neon, c, c, { p: 150 });
      L.cyl(u, y + 0.4, w, 2.6, 0.8, 2.6, ST.plain, '#ffd22e');
      L.solid.push([u, w, 1, null, y, y + 13]);
      L.light(u, w, c, 15, 0.7);
    }
    for (let i = 0; i < 4; i++) {
      const a = (i * PI) / 2,
        u = x + cos(a) * 30,
        w = z + sin(a) * 30,
        c = i % 2 ? '#19e3ff' : '#ff4fd8',
        sx = -sin(a),
        sz = cos(a);
      for (const s of [-1, 1]) {
        L.box(u + sx * s * 6, y - 6, w + sz * s * 6, 2.4, 20, 2.4, ST.deco, '#dfe9ee', c, { yaw: -a, p: 90 });
        L.solid.push([u + sx * s * 6, w + sz * s * 6, 1.3, null, y - 6, y + 14]);
      }
      L.box(u, y + 13.4, w, 2.8, 2, 16, ST.deco, '#dfe9ee', c, { yaw: -a, p: 90 });
      L.box(u, y + 13, w, 3, 0.4, 16.4, ST.neon, c, c, { yaw: -a, p: 130 });
      L.put('dome', u, y + 15.4, w, 6, 3.4, 6, ST.tiles, '#3fb8c8');
    }
  });
  [
    [66, -40, 17, '#ff7ab8'],
    [-62, -44, 19, '#ffd93a'],
    [54, 58, 18, '#3dff9e'],
    [-58, 52, 16, '#b06aff'],
    [116, 16, 14, '#ffb35a'],
    [-116, 2, 15, '#19e3ff'],
    [4, -92, 21, '#7affff'],
    [-4, 100, 15, '#ff9a4a']
  ].forEach(([dx, dz, R1, c], i) =>
    SITE(MOTI[0] + dx, MOTI[1] + dz, (L, x, y, z, r) => {
      // round houses with light behind the glass
      let lo = y;
      for (let a = 0; a < 8; a++) {
        const h = hS(x + cos(a * 0.785) * R1, z + sin(a * 0.785) * R1);
        y = max(y, h);
        lo = min(lo, h);
      }
      const W = pickR(r, ['#f4ead8', '#dfe9ee', '#ffe0d0']);
      L.cyl(x, lo - 1, z, R1 * 2 + 3, y - lo + 2.4, R1 * 2 + 3, ST.stone, '#a9b8c4');
      L.cyl(x, y + 1.4, z, R1 * 2, 5, R1 * 2, ST.win, W, c, { p: 235 });
      L.cyl(x, y + 6.4, z, R1 * 2 + 1.4, 0.8, R1 * 2 + 1.4, ST.neon, c, c, { p: 130 });
      L.put('dome', x, y + 7, z, R1 * 2, R1 * 0.95, R1 * 2, ST.glass, '#bfeefa', c, { p: 235 });
      const t = y + 7 + R1 * 0.95;
      L.cyl(x, t - 0.5, z, 3.4, 1.6, 3.4, ST.plain, '#ffd22e');
      L.cyl(x, t + 1, z, 0.5, 5, 0.5, ST.neon, c, c, { p: 140 });
      L.put('ball', x, t + 5.6, z, 1.8, 1.8, 1.8, ST.neon, c, '#fff', { p: 170 });
      L.solid.push([x, z, R1 + 0.4, null, lo - 1, t]);
      const a = atan2(MOTI[0] - x, MOTI[1] - z),
        fx = x + sin(a) * R1,
        fz = z + cos(a) * R1;
      L.box(fx, y + 1.4, fz, 5, 4.4, 2, ST.plain, '#ffd22e', '#fff', { yaw: a });
      L.box(fx + sin(a) * 0.6, y + 1.5, fz + cos(a) * 0.6, 3.4, 3.6, 1.2, ST.neon, c, c, { yaw: a, p: 90 });
      L.light(fx + sin(a) * 4, fz + cos(a) * 4, c, 19, 0.9);
      L.light(x, z, c, R1 + 8, 0.5);
      for (let q = 0; q < 7; q++) {
        const b = r() * 6.3,
          d = R1 + 4 + r() * 9,
          u = x + cos(b) * d,
          w = z + sin(b) * d;
        if (hypot(u - MOTI[0], w - MOTI[1]) > 36)
          L.tree(pickR(r, ['coral', 'fan', 'tube', 'anem', 'kelp', 'brain']), u, hS(u, w) - 0.1, w, 0.9 + r() * 0.7);
      }
      const n = floor(hypot(x - MOTI[0], z - MOTI[1]) / 11);
      for (let q = 3; q < n - 1; q++) {
        const u = lerp(MOTI[0], x, q / n),
          w = lerp(MOTI[1], z, q / n),
          g = hS(u, w);
        L.cyl(u, g - 0.3, w, 7, 0.55, 7, ST.stone, '#c9d8df');
        if (q % 2) {
          const s = q % 4 == 1 ? 4.6 : -4.6,
            k = u + cos(a) * s,
            m = w - sin(a) * s,
            h = hS(k, m);
          L.cyl(k, h - 0.4, m, 0.3, 3.2, 0.3, ST.plain, '#262b3b');
          L.put('ball', k, h + 2.6, m, 1.1, 1.1, 1.1, ST.neon, c, '#fff', { p: 190 });
          L.light(k, m, c, 12, 0.7);
        }
      }
    })
  );
  SITE(MOTI[0] - 170, MOTI[1] + 96, (L, x, y, z, r) => {
    // an old toy train that went to sleep down here
    for (let i = 0; i < 4; i++) {
      const u = x + i * 13.4,
        g = hS(u, z) - 0.7 - i * 0.12,
        c = ['#e5322d', '#2f6fd0', '#ffb02a', '#2f9a5a'][i];
      for (const s of [-4, 4]) for (const t of [-1, 1]) L.put('ball', u + s, g, z + t * 2.6, 2.4, 2.4, 0.8, ST.plain, '#22242e');
      L.box(u, g + 1.2, z, 12, 1, 5, ST.plain, '#3a3f4e');
      if (!i) {
        L.box(u + 3.2, g + 2.2, z, 5, 6, 5, ST.win, c, '#7affff', { p: 200 });
        L.box(u + 3.2, g + 8.2, z, 6, 0.6, 6, ST.plain, '#ffd22e');
        L.box(u - 2.6, g + 2.2, z, 7, 3.6, 3.6, ST.plain, c);
        L.cyl(u - 4.6, g + 5.6, z, 1.4, 2.6, 1.4, ST.plain, '#ffd22e');
        L.put('ball', u - 6.4, g + 3, z, 1.6, 1.6, 1.6, ST.neon, '#fff3c0', '#fff', { p: 200 });
        L.light(u - 10, z, '#fff3c0', 20, 0.9);
      } else {
        L.box(u, g + 2.2, z, 11.4, 4.6, 4.8, ST.win, c, '#7affff', { p: 120 });
        L.box(u, g + 6.8, z, 12, 0.6, 5.6, ST.plain, '#fff8ee');
      }
      L.solid.push([u - 6, z - 2.6, u + 6, z + 2.6, g, g + 7.4]);
      for (let q = 0; q < 4; q++)
        L.tree(
          pickR(r, ['coral', 'anem', 'fan', 'tube']),
          u + (r() - 0.5) * 12,
          q < 2 ? g + 7.3 : hS(u, z + 5),
          q < 2 ? z + (r() - 0.5) * 3 : z + (r() < 0.5 ? -5 : 5),
          0.7 + r() * 0.5
        );
    }
    L.spots.push({ k: 'sub', x: MOTI[0] - 128, z: MOTI[1] + 70, y: hS(MOTI[0] - 128, MOTI[1] + 70) + 5, yaw: 1 });
  });
  SITE(MOTI[0] + 150, MOTI[1] - 110, (L, x, y, z, r) => {
    // the wreck of a sailing ship, with a chest that glows
    const g = y - 1.6;
    for (let i = -4; i < 5; i++) {
      const w = 9 - i * i * 0.34;
      L.box(x + i * 4, g + abs(i) * 0.5, z, 4.1, 5.4 + abs(i) * 0.7, w, ST.wood, i % 2 ? '#7a4a2a' : '#8a5632');
      if (i % 2) for (const s of [-1, 1]) L.box(x + i * 4, g + 5, z + (s * w) / 2, 0.5, 3.4, 0.5, ST.wood, '#6b3f22');
    }
    L.solid.push([x - 18, z - 4, x + 18, z + 4, g, g + 5.4]);
    L.cyl(x - 5, g + 4, z, 0.9, 17, 0.9, ST.wood, '#6b3f22');
    L.box(x - 5, g + 16, z, 0.5, 0.5, 13, ST.wood, '#6b3f22');
    L.box(x - 5.1, g + 9, z, 0.16, 7, 10, ST.cloth, '#f4ead8', '#e5322d');
    L.cyl(x + 8, g + 4, z, 0.8, 8, 0.8, ST.wood, '#6b3f22');
    const bx = x + 2,
      bz = z + 11,
      h = hS(bx, bz);
    L.box(bx, h, bz, 3.4, 1.8, 2.2, ST.wood, '#8f5631');
    L.box(bx, h + 1.7, bz, 2.8, 0.5, 1.6, ST.neon, '#ffd22e', '#ffd22e', { p: 170 });
    L.box(bx, h + 1.8, bz - 1.4, 3.4, 1.8, 0.5, ST.wood, '#8f5631');
    for (const s of [-1.2, 1.2]) L.box(bx + s, h, bz, 0.3, 1.9, 2.3, ST.plain, '#ffd22e');
    L.light(bx, bz, '#ffd22e', 16, 1);
    for (let q = 0; q < 12; q++) {
      const a = r() * 6.3,
        d = 9 + r() * 14,
        u = x + cos(a) * d * 1.4,
        w = z + sin(a) * d;
      L.tree(pickR(r, ['coral', 'fan', 'tube', 'anem', 'kelp']), u, hS(u, w) - 0.1, w, 0.8 + r() * 0.8);
    }
  });
  SITE(2478, 118, (L, x, y, z) => L.spots.push({ k: 'sub', x, z, yaw: PI / 2 }));
  SITE(1440, 1600, (L, x, y, z) => L.spots.push({ k: 'sub', x, z, yaw: 0 }));
