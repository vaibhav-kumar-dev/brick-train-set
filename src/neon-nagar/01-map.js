/* ===== Neon Nagar: an open world of 8 by 8 kilometres built from bricks =====
   Everything of this world lives in one closed box, so its names never meet the names of the train set. One unit is about one metre. */
const NAGAR = (() => {
  const M = 8192,
    HM = M / 2,
    N = 2048,
    CS = M / N; // size, half of it, dots of the map in a row, size of a dot
  const sm = (a, b, x) => {
    x = (x - a) / (b - a);
    x = x < 0 ? 0 : x > 1 ? 1 : x;
    return x * x * (3 - 2 * x);
  };
  const hash2 = (x, y) => {
    let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263)) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };
  const TV = new Float32Array(65536);
  {
    const r = rng(2077);
    for (let i = 0; i < 65536; i++) TV[i] = r();
  }
  const vn = (x, y) => {
    const i = floor(x),
      j = floor(y),
      u = x - i,
      v = y - j,
      a = u * u * (3 - 2 * u),
      b = v * v * (3 - 2 * v),
      p = i & 255,
      q = (j & 255) << 8,
      p1 = (i + 1) & 255,
      q1 = ((j + 1) & 255) << 8;
    return (TV[p | q] * (1 - a) + TV[p1 | q] * a) * (1 - b) + (TV[p | q1] * (1 - a) + TV[p1 | q1] * a) * b;
  };
  const fbm = (x, y, o) => {
    let s = 0,
      a = 0.5,
      t = 0;
    for (let i = 0; i < o; i++) {
      s += vn(x, y) * a;
      t += a;
      a *= 0.5;
      x = x * 2.03 + 17.1;
      y = y * 2.03 + 9.7;
    }
    return s / t;
  };
  const rectD = (x, z, x0, z0, x1, z1) => min(min(x - x0, x1 - x), min(z - z0, z1 - z)); // inside is above 0
  const segD = (x, z, ax, az, bx, bz) => {
    const dx = bx - ax,
      dz = bz - az;
    let t = ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1);
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    return hypot(x - ax - dx * t, z - az - dz * t);
  };

  /* ----- the shape of the land ----- */
  const COAST = [
    [-3500, -3450],
    [-2400, -3620],
    [-1200, -3650],
    [900, -3600],
    [2400, -3400],
    [3050, -2700],
    [2600, -1950],
    [1750, -1600],
    [1250, -1330],
    [1000, -1000],
    [1000, 1290],
    [1320, 1400],
    [1320, 2060],
    [700, 2160],
    [60, 2000],
    [-600, 2150],
    [-1200, 2700],
    [-1800, 3200],
    [-2700, 3330],
    [-3400, 2700],
    [-3700, 1600],
    [-3480, 400],
    [-3760, -1000],
    [-3600, -2400]
  ];
  const KEYS = [
      [880, 2430, 135],
      [640, 2770, 120],
      [300, 3020, 140],
      [-90, 3200, 115],
      [-500, 3340, 150],
      [-930, 3490, 120],
      [-1360, 3630, 135]
    ],
    ISLETS = [
      [1400, -190, 128],
      [1400, 545, 128],
      [1400, 235, 84]
    ],
    EXTRA = [
      [2780, 420, 60],
      [-3850, 3300, 110],
      [2700, -900, 70]
    ],
    DINO = [3050, 2750, 540];
  const RIVER = [
    [-560, -2290],
    [-430, -2020],
    [-640, -1760],
    [-560, -1480],
    [-330, -1230],
    [-60, -1110],
    [420, -1080],
    [1080, -1080]
  ];
  const CITY = [-820, -960, 1000, 1250],
    PORT = [560, 1330, 1300, 2050],
    AIR = [-2160, 660, -880, 1560],
    LOOP = [-190, -1890, 630, -1240];
  const polyD = (x, z) => {
    let d = 1e9,
      c = false;
    for (let i = 0, j = COAST.length - 1; i < COAST.length; j = i++) {
      const a = COAST[i],
        b = COAST[j];
      d = min(d, segD(x, z, a[0], a[1], b[0], b[1]));
      if (a[1] > z != b[1] > z && x < ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) + a[0]) c = !c;
    }
    return c ? d : -d;
  };
  const lineD = (x, z, L) => {
    let d = 1e9;
    for (let i = 1; i < L.length; i++) d = min(d, segD(x, z, L[i - 1][0], L[i - 1][1], L[i][0], L[i][1]));
    return d;
  };
  const MOMO = [-2350, -2650],
    momoH = r => 408 * max(0, 1 - r / 1080) ** 1.28;

  // kinds of ground
  const GR = {
    sea: 0,
    sand: 1,
    grass: 2,
    dry: 3,
    swamp: 4,
    rock: 5,
    snow: 6,
    desert: 7,
    redrock: 8,
    pave: 9,
    jungle: 10,
    mustard: 11,
    wheat: 12,
    crop: 13,
    soil: 14,
    ash: 15,
    promo: 16,
    tar: 17,
    park: 18,
    dirt: 19,
    lava: 20,
    pine: 21
  };
  const out4 = { h: 0, g: 0 };
  function nature(x, z) {
    const n1 = fbm(x / 420 + 7, z / 420 + 3, 4) - 0.5,
      n2 = fbm(x / 128 + 31, z / 128 + 17, 3) - 0.5,
      city = sm(-150, 10, rectD(x, z, ...CITY)),
      port = sm(-60, 6, rectD(x, z, ...PORT)),
      hard = max(city, port);
    let d = polyD(x, z) + (n1 * 250 + n2 * 64) * (1 - hard),
      dS = 218 - segD(x, z, 2010, -1250, 2060, 1620) + n2 * 22,
      dK = -1e9;
    for (const k of KEYS) dK = max(dK, k[2] - hypot(x - k[0], z - k[1]));
    dK += n2 * 46;
    for (const k of ISLETS) dK = max(dK, k[2] - hypot(x - k[0], z - k[1]));
    for (const k of EXTRA) dK = max(dK, k[2] - hypot(x - k[0], z - k[1]) + n2 * 30);
    const rD = hypot(x - DINO[0], z - DINO[1]),
      dD = DINO[2] - rD + n1 * 200 + n2 * 60,
      D = max(d, dS, dK, dD);
    let g = GR.grass;
    const beach = dS > d && dS > dK ? 96 : dK > d ? 34 : 66;
    let h = D < 0 ? max(-46, -1.1 + D * (D > -60 ? 0.055 : 0.05)) : D < beach ? lerp(-1.1, 2.3, sm(0, beach, D)) : 2.3;
    if (D > 0 && D < beach * 0.82 + n2 * 20) g = GR.sand;
    if (h < -0.6) g = GR.sea;
    if (D <= 0) {
      out4.h = h;
      out4.g = g;
      return out4;
    }
    if (D == dS) {
      if (g != GR.sand) g = GR.promo;
      out4.h = h;
      out4.g = g;
      return out4;
    }
    if (D == dD) {
      // jungle island with a volcano
      const inl = sm(30, 260, dD),
        rv = hypot(x - 3140, z - 2690);
      h += inl * (6 + (n1 + 0.5) * 26);
      if (g != GR.sand) g = GR.jungle;
      const v = 172 * max(0, 1 - rv / 330) ** 1.15 + n2 * 14 * sm(330, 100, rv);
      h += v;
      if (rv < 62) {
        h = lerp(h, 118, sm(62, 40, rv));
        if (rv < 46) g = GR.lava;
      }
      if (v > 26 + n2 * 30 && g != GR.lava) g = GR.ash;
      out4.h = h;
      out4.g = g;
      return out4;
    }
    if (D == dK) {
      h += (n2 + 0.5) * 1.2;
      out4.h = h;
      out4.g = g;
      return out4;
    }
    const inl = sm(60, 420, d),
      X = x + n1 * 520 + n2 * 60,
      Z = z + (fbm(x / 390 + 91, z / 390 + 47, 3) - 0.5) * 520 + n2 * 60;
    h += inl * (3 + (n1 + 0.5) * 9 + sm(0.52, 0.7, fbm(x / 610 + 5, z / 610 + 77, 3)) * 26);
    // Tiger Plains, Mustard Fields
    const saf = sm(1150, 760, hypot((X + 2650) * 0.92, Z + 30)) * inl;
    h = lerp(h, 7 + (n1 + 0.5) * 20 + n2 * 5, saf);
    if (saf > 0.42 + n2 * 0.5 && g != GR.sand) g = GR.dry;
    const farm = sm(-40, 60, rectD(x, z, -1880, -1960, -500, -900)) * (fbm(x / 210 + 12, z / 210 + 4, 2) > 0.36 ? 1 : 0.4);
    if (farm > 0) {
      h = lerp(h, 5 + (n1 + 0.5) * 7, farm);
      if (farm > 0.5) {
        const fx = (x + 1880) / 172,
          fz = (z + 1960) / 138,
          i = floor(fx),
          j = floor(fz),
          e = min((fx - i) * 172, (fz - j) * 138, (1 - fx + i) * 172, (1 - fz + j) * 138);
        g = e < 9 ? GR.grass : [GR.mustard, GR.mustard, GR.wheat, GR.crop, GR.mustard, GR.soil][(hash2(i, j + 40) * 6) | 0];
      }
    }
    // mountains in the north west
    const rm = hypot(x - MOMO[0], z - MOMO[1]),
      rid = 1 - abs(2 * fbm(x / 470 + 3, z / 470 + 8, 5) - 1),
      m1 = momoH(rm) * (0.86 + 0.26 * rid) + sm(1150, 500, rm) * (rid - 0.5) * 46,
      m2 = 190 * sm(760, 60, hypot((x + 1500) * 0.8, z + 3060)) * (0.4 + rid * 0.8),
      m3 = 165 * sm(640, 40, hypot(x + 3120, (z + 1660) * 0.9)) * (0.4 + rid * 0.8),
      mt = max(m1, m2, m3) * inl;
    h += mt;
    if (mt > 12 + n2 * 20) g = mt > 215 + n1 * 90 ? GR.snow : GR.pine;
    // Camel Canyon: a high plain cut into tables, dunes between them
    const can = sm(-180, 60, rectD(X, Z, 760, -3380, 2860, -1920)) * inl;
    if (can > 0) {
      const t = fbm(x / 330 + 50, z / 330 + 21, 4),
        u = sm(0.49, 0.53, t) * 46 + sm(0.585, 0.61, t) * 38 + sm(0.68, 0.7, t) * 34,
        dune = (sin((x + n1 * 300) / 46) * 0.5 + 0.5) * 4 * sm(0.5, 0.42, t);
      h = lerp(h, 8 + (n1 + 0.5) * 8 + u + dune + (u > 4 ? n2 * 7 : 0), can);
      if (can > 0.45 + n2 * 0.6 && g != GR.sand) g = u > 6 ? GR.redrock : GR.desert;
    }
    // Croc Creek: half land, half water
    const sw = sm(1.06, 0.82, hypot((X + 2560) / 960, (Z - 2150) / 930)) * inl;
    if (sw > 0) {
      h = lerp(h, 0.55 + n2 * 5 + n1 * 2.4, sw);
      if (sw > 0.5 + n2 * 0.5) g = h < -0.5 ? GR.sea : GR.swamp;
    }
    // the lake and the river that runs to the bay
    const lk = 1 - hypot((x + 650) / 440, (z + 2550) / 300) + n2 * 0.16;
    if (lk > -0.5) {
      h = lerp(h, min(h, 3 + sm(0, -0.5, lk) * 60), sm(-0.5, -0.12, lk));
      if (lk > -0.1) h = lerp(min(h, 2.4), -8, sm(-0.03, 0.2, lk));
      if (lk > -0.06 && lk < 0.03) g = GR.sand;
      else if (h < -0.6) g = GR.sea;
    }
    const rv = lineD(x, z, RIVER) + n2 * 16 * (1 - city);
    if (rv < 230) {
      h = min(h, lerp(2.6, max(2.6, h), sm(70, 230, rv)));
      if (rv < 52) {
        h = lerp(-4.6, min(h, 2.4), sm(22, 44, rv));
        g = h < -0.6 ? GR.sea : rv < 46 && !city ? GR.sand : g;
      }
    }
    // flat ground for what people have built
    const flat = (R1, y, f, k) => {
      const w = sm(-f, 4, rectD(x, z, ...R1));
      if (w > 0) {
        h = lerp(h, y, w);
        if (w > 0.97) g = k;
      }
    };
    if (rv > 44) {
      flat(CITY, 3, 130, GR.pave);
      flat(PORT, 2.8, 50, GR.tar);
      flat(AIR, 3.4, 110, GR.grass);
      flat(LOOP, 4, 90, GR.park);
    }
    out4.h = h;
    out4.g = g;
    return out4;
  }

  /* ----- roads: a net of points and ways ----- */
  // kinds: 1 street, 2 highway, 3 country road, 4 dirt track, 5 runway, 6 walk, 7 race track
  const AX = Array.from({ length: 15 }, (_, i) => -740 + i * 120),
    SZ = Array.from({ length: 18 }, (_, j) => -880 + j * 120),
    BIGX = [2, 5, 7, 9, 12, 14],
    BIGZ = [2, 6, 8, 12, 15],
    hwX = i => (BIGX.includes(i) ? 11 : 7.4),
    hwZ = j => (BIGZ.includes(j) ? 11 : 7.4);
  const SX = [1890, 2020],
    SR = Array.from({ length: 20 }, (_, j) => -1180 + j * 140);
  /* What stands on every block, north to south, west to east: T giant tower, C cyber towers, L little lanes with shops, P park, Q square with a hologram,
   S stadium (two by two), G garage, U upgrade lab, R homes, I machines and halls, M station, H hotel, W wonder tower (two by two), a dot belongs to the block before it */
  const PLAN = [
    'RRPIICCMLCCRRP',
    'RLRICCCLLCCCRP',
    'RRLCCTCCCTCLRQ',
    'PLCCCCLLCCTCCR',
    'RCCTLLPPPCCCGR',
    'RCLCLCPPPTCCRQ',
    'IICCCTPPPCTCLR',
    'IGCMCCCCCCCCCH',
    'ILCCLTW.TCLCCP',
    'RLLCCC..CCLLCR',
    'RRLCCQCCCMCCRP',
    'PRCCTCCLCTCCRR',
    'RRLCCCLLCCCLHR',
    'RSSLCCUCCLLCRP',
    'RSSRLCCCLCCRRR',
    'PRRRLLCCLRRMRP',
    'RRPRRRLLRRPRRR'
  ];
  const NODE = [],
    EDGE = [],
    WAYP = {}; // a node: x, z, y, e = its ways; a way: a, b, hw half width, k kind, P = [[x, z, y]...], len
  const node = (x, z, o = {}) => {
    NODE.push({ x, z, y: 3, e: [], id: NODE.length, ...o });
    return NODE.length - 1;
  };
  function curve(P, step = 10) {
    // a soft line through the points
    const L = [];
    for (let i = 0; i + 1 < P.length; i++) {
      const a = P[max(0, i - 1)],
        b = P[i],
        c = P[i + 1],
        d = P[min(P.length - 1, i + 2)],
        n = max(1, round(hypot(c[0] - b[0], c[1] - b[1]) / step));
      for (let j = 0; j < n; j++) {
        const t = j / n,
          u = t * t,
          v = u * t,
          f = q =>
            0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * v);
        L.push([f(0), f(1), 0]);
      }
    }
    const e = P[P.length - 1];
    L.push([e[0], e[1], 0]);
    return L;
  }
  function road(a, b, hw, k, via = [], o = {}) {
    const A = NODE[a],
      C1 = NODE[b],
      e = { id: EDGE.length, a, b, hw, k, P: curve([[A.x, A.z], ...via, [C1.x, C1.z]], o.step || 10), len: 0, ...o };
    e.S = [0];
    for (let i = 1; i < e.P.length; i++) e.S.push((e.len += hypot(e.P[i][0] - e.P[i - 1][0], e.P[i][1] - e.P[i - 1][1])));
    EDGE.push(e);
    A.e.push(e.id);
    C1.e.push(e.id);
    return e;
  }
  const blockAt = (i, j) => (j < 0 || i < 0 || j >= PLAN.length || i >= 14 ? '' : PLAN[j][i]),
    joined = (a, b) => (a && a == b && 'PSW'.includes(a)) || (a == 'W' && b == '.') || (a == '.' && b == 'W') || (a == '.' && b == '.');
  let CN = null; // city crossings by column and row
  function net() {
    CN = AX.map((x, i) => SZ.map((z, j) => node(x, z, { city: 1, i, j })));
    const inside = (i, j, v) =>
      v
        ? joined(blockAt(i - 1, j), blockAt(i, j)) && (blockAt(i, j) != 'P' || i == 7 || i == 8)
        : joined(blockAt(i, j - 1), blockAt(i, j)) && (blockAt(i, j) != 'P' || j == 5 || j == 6);
    for (let i = 0; i < 15; i++)
      for (let j = 0; j < 18; j++) {
        if (j < 17 && !inside(i, j, 1)) road(CN[i][j], CN[i][j + 1], hwX(i), 1, [], { city: 1, step: 24 });
        if (i < 14 && !inside(i, j, 0)) road(CN[i][j], CN[i + 1][j], hwZ(j), 1, [], { city: 1, step: 24 });
      }
    const p = (n, x, z, o) => (WAYP[n] = node(x, z, o)),
      c = (i, j) => CN[i][j],
      w = n => WAYP[n],
      R = (a, b, k, via, o) =>
        road(typeof a == 'string' ? w(a) : a, typeof b == 'string' ? w(b) : b, k == 2 ? 12 : k == 3 ? 7.5 : k == 4 ? 5 : 9, k, via, o);
    // Coconut Beach
    const B1 = SX.map(x => SR.map(z => node(x, z, { strand: 1 })));
    for (let j = 0; j < 20; j++) {
      if (j < 19) for (const i of [0, 1]) road(B1[i][j], B1[i][j + 1], i ? 10 : 7.4, 1, [], { strand: 1, step: 28 });
      road(B1[0][j], B1[1][j], 7.4, 1, [], { strand: 1, step: 26 });
    }
    // the ways over the bay
    p('e1', 1290, -178);
    p('e2', 1512, -192);
    R(c(14, 6), 'e1', 2, [], { up: 15 });
    R('e1', 'e2', 2, [], {});
    R('e2', B1[0][7], 2, [[1700, -200]], { up: 17 });
    p('e3', 1288, 556);
    p('e4', 1512, 540);
    R(c(14, 12), 'e3', 2, [], { up: 15 });
    R('e3', 'e4', 2);
    R('e4', B1[0][12], 2, [[1700, 505]], { up: 17 });
    // west: the high road over the town begins here
    p('w0', -930, 82);
    p('a1', -1190, 130);
    R('a1', 'w0', 2);
    R('w0', c(0, 7), 2, [
      [-840, 40],
      [-800, -40]
    ]);
    road(
      w('w0'),
      B1[0][9],
      9.5,
      2,
      [
        [-760, 80],
        [-300, 80],
        [300, 80],
        [900, 80],
        [1300, 80],
        [1700, 80]
      ],
      { sky: 17 }
    );
    p('a2', -1500, 520);
    p('a3', -2300, 420);
    p('a4', -2720, -150);
    p('a5', -3060, -900);
    R('a1', 'a2', 2, [[-1380, 250]]);
    R('a2', 'a3', 2, [[-1800, 560]]);
    R('a3', 'a4', 2, [[-2600, 200]]);
    R('a4', 'a5', 3, [[-2850, -560]]);
    p('aa', -960, 640);
    R(c(0, 13), 'aa', 2, [[-850, 670]]);
    R('aa', 'a2', 2, [[-1200, 560]]);
    p('s1', -2290, 1240);
    p('s2', -2520, 2140);
    p('s3', -1950, 2720);
    p('s4', -1060, 2250);
    p('s5', -480, 1790);
    p('p1', 700, 1480);
    p('p2', 900, 1990);
    R('a3', 's1', 2, [[-2330, 800]]);
    R('s1', 's2', 3, [
      [-2150, 1600],
      [-2450, 1850]
    ]);
    R('s2', 's3', 3, [[-2350, 2520]]);
    R('s3', 's4', 3, [[-1500, 2600]]);
    R('s4', 's5', 3, [[-700, 2020]]);
    R('s5', 'p1', 3, [
      [-60, 1600],
      [360, 1560]
    ]);
    R(c(10, 17), 'p1', 2, [[480, 1330]]);
    R('p1', 'p2', 2, [[690, 1750]]);
    p('f1', -1240, -1010);
    p('f2', -1130, -1500);
    p('f3', -1010, -1990);
    p('l1', -1180, -2400);
    p('m1', -1640, -2150);
    R('a1', 'f1', 3, [
      [-1330, -300],
      [-1400, -700]
    ]);
    R(c(0, 2), 'f1', 2, [
      [-880, -690],
      [-1050, -860]
    ]);
    R('f1', 'f2', 2, [[-1130, -1260]]);
    R('f2', 'f3', 2, [[-1150, -1760]]);
    R('f3', 'l1', 2, [[-1160, -2190]]);
    R('l1', 'm1', 2, [[-1450, -2230]]);
    {
      const S1 = [];
      for (let i = 1; i < 34; i++) {
        const t = i / 34,
          a = 1.02 - t * PI * 3.25,
          r = 905 * (1 - t) ** 0.92 + 96;
        S1.push([MOMO[0] + sin(a + 0.55) * r, MOMO[1] + cos(a + 0.55) * r]);
      }
      p('m9', MOMO[0] + 58, MOMO[1] + 62);
      R('m1', 'm9', 3, S1, { climb: 1 });
    }
    R('a5', 'm1', 3, [
      [-3230, -1350],
      [-2850, -1900],
      [-2100, -1800]
    ]);
    p('l2', -120, -2700);
    p('c1', 850, -2380);
    p('c2', 1720, -2640);
    p('c3', 2480, -2380);
    p('c4', 1880, -1960);
    R('l1', 'l2', 3, [
      [-1190, -2800],
      [-900, -2990],
      [-450, -2990]
    ]);
    R('l2', 'c1', 2, [[300, -2560]]);
    R('c1', 'c2', 2, [[1250, -2380]]);
    R('c2', 'c3', 3, [[2120, -2720]]);
    R('c3', 'c4', 3, [[2330, -2070]]);
    p('o2', 860, -1560);
    R('c4', 'o2', 2, [[1360, -1740]]);
    p('r1', 100, -985);
    p('r2', 100, -1195);
    p('o1', 100, -1300);
    R(c(7, 0), 'r1', 2);
    R('r1', 'r2', 2, [], { up: 7 });
    R('r2', 'o1', 2);
    R('o1', 'o2', 2, [
      [420, -1215],
      [740, -1330]
    ]);
    p('q1', -700, -1575);
    p('q2', -495, -1540);
    R('f2', 'q1', 3, [[-900, -1590]]);
    R('q1', 'q2', 3, [], { up: 6 });
    R('q2', 'o1', 3, [
      [-340, -1560],
      [-250, -1360]
    ]);
    // from island to island
    const K = KEYS.map(k => [node(k[0] + 34, k[1] - 34, {}), node(k[0] - 34, k[1] + 34, {})]);
    R('p2', K[0][0], 2, [[930, 2200]], { up: 13 });
    K.forEach((k, i) => {
      road(k[0], k[1], 9, 2);
      if (i) road(K[i - 1][1], k[0], 9, 2, [], { up: 11 });
    });
    WAYP.k0 = K[0][0];
    WAYP.k9 = K[6][1];
    // tracks for those who like dust
    p('t1', -3180, 260);
    R('a4', 't1', 4, [
      [-3060, -120],
      [-3240, 40]
    ]);
    R('t1', 'a3', 4, [
      [-3050, 560],
      [-2700, 640]
    ]);
    p('t2', 1500, -3130);
    R('c2', 't2', 4, [[1760, -2950]]);
    R('t2', 'c1', 4, [
      [1100, -3080],
      [840, -2760]
    ]);
    p('t3', 2480, -2980);
    R('c2', 't3', 4, [[2060, -2980]]);
    R('t3', 'c3', 4, [[2700, -2720]]);
    {
      const [x, z] = DINO,
        a = [
          [-330, 60],
          [-180, 330],
          [150, 330],
          [330, 130],
          [330, -160],
          [90, -330],
          [-190, -250]
        ].map(q => node(x + q[0], z + q[1]));
      a.forEach((n, i) => R(n, a[(i + 1) % a.length], 4));
      WAYP.d0 = a[0];
    }
  }
  const H4 = new Float32Array(N * N),
    INFO = new Uint8Array(N * N * 4),
    WAYS = new Uint8Array(N * N * 4); // the height; high byte, low byte, ground, random; road: edge, middle, dash, kind
  const ix = x => clamp((x + HM) / CS, 0, N - 1.001);
  function hS(x, z) {
    const u = ix(x),
      v = ix(z),
      i = u | 0,
      j = v | 0,
      a = u - i,
      b = v - j,
      k = j * N + i;
    return (H4[k] * (1 - a) + H4[k + 1] * a) * (1 - b) + (H4[k + N] * (1 - a) + H4[k + N + 1] * a) * b;
  } // the soft height
  const kindAt = (x, z) => {
    const i = clamp(round((x + HM) / CS), 0, N - 1),
      j = clamp(round((z + HM) / CS), 0, N - 1);
    return INFO[(j * N + i) * 4 + 2];
  };
  // how far outside the nearest road (below 0 is on it)
  const offRoad = (x, z) => {
    const u = ix(x),
      v = ix(z),
      i = u | 0,
      j = v | 0,
      a = u - i,
      b = v - j,
      k = (j * N + i) * 4,
      n = N * 4,
      W2 = WAYS;
    return ((W2[k] * (1 - a) + W2[k + 4] * a) * (1 - b) + (W2[k + n] * (1 - a) + W2[k + n + 4] * a) * b) / 8 - 12;
  };
  const roadKind = (x, z) => {
    const i = clamp(round((x + HM) / CS), 0, N - 1),
      j = clamp(round((z + HM) / CS), 0, N - 1);
    return WAYS[(j * N + i) * 4 + 3] & 15;
  };

  let made = false;
  async function makeMap(tell4) {
    if (made) return;
    const rest = () => new Promise(f => setTimeout(f, 0)),
      n = 513,
      Hc = new Float32Array(n * n),
      Gc = new Uint8Array(n * n);
    net();
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        const q = nature(i * 16 - HM, j * 16 - HM);
        Hc[j * n + i] = q.h;
        Gc[j * n + i] = q.g;
      }
      if (j % 57 == 0) {
        tell4(0.03 + (0.3 * j) / n);
        await rest();
      }
    }
    // finer: soft between the coarse points, with little bumps of its own
    const W4 = [0, 0.25, 0.5, 0.75].map(t => [
        0.5 * (-t + 2 * t * t - t * t * t),
        0.5 * (2 - 5 * t * t + 3 * t * t * t),
        0.5 * (t + 4 * t * t - 3 * t * t * t),
        0.5 * (-t * t + t * t * t)
      ]),
      row = new Float32Array(N * 4),
      cl = v => (v < 0 ? 0 : v > n - 1 ? n - 1 : v);
    for (let j = 0; j < N; j++) {
      const J = j >> 2,
        w = W4[j & 3];
      for (let i = 0; i <= N >> 2; i++) {
        let s = 0;
        for (let q = 0; q < 4; q++) s += Hc[cl(J - 1 + q) * n + i] * w[q];
        row[i] = s;
      }
      for (let i = 0; i < N; i++) {
        const I = i >> 2,
          v = W4[i & 3],
          h = row[cl(I - 1)] * v[0] + row[I] * v[1] + row[cl(I + 1)] * v[2] + row[cl(I + 2)] * v[3],
          x = i * CS - HM,
          z = j * CS - HM,
          e = vn(x / 23, z / 23) - 0.5,
          f = vn(x / 9, z / 9) - 0.5,
          gi = cl(((x + HM + (hash2(i, j) - 0.5) * 15 + e * 14) / 16 + 0.5) | 0),
          gj = cl(((z + HM + (hash2(j, i) - 0.5) * 15 + e * 14) / 16 + 0.5) | 0),
          g = Gc[gj * n + gi],
          a =
            g == GR.rock || g == GR.redrock || g == GR.ash
              ? 4
              : g == GR.snow || g == GR.pine
                ? 3.4
                : g == GR.pave || g == GR.tar || g == GR.park || g == GR.promo
                  ? 0
                  : g == GR.sea
                    ? 0.5
                    : 0.9,
          k = j * N + i;
        H4[k] = h + (e * a + f * a * 0.3) * (h > 3.2 || h < -2 ? 1 : 0.35);
        INFO[k * 4 + 2] = g;
      }
      if (j % 256 == 0) {
        tell4(0.33 + (0.2 * j) / N);
        await rest();
      }
    }
    // straight quays: the town and the harbour end with a wall, not with a beach
    const wall = (R1, y, g) => {
      const a = R1.map(v => round((v + HM) / CS));
      for (let j = a[1]; j <= a[3]; j++)
        for (let i = a[0]; i <= a[2]; i++) {
          const k = j * N + i;
          if (R1 == CITY && j * CS - HM < -900 && INFO[k * 4 + 2] == GR.sea) continue;
          H4[k] = y;
          INFO[k * 4 + 2] = g;
        }
    };
    wall([-760, -900, 1000, 1236], 3, GR.pave);
    wall([600, 1340, 1300, 2050], 2.8, GR.tar);
    for (const [R1, d] of [
      [[1004, -880, 1040, 1236], -9],
      [[1304, 1360, 1344, 2030], -11]
    ]) {
      const a = R1.map(v => round((v + HM) / CS));
      for (let j = a[1]; j <= a[3]; j++)
        for (let i = a[0]; i <= a[2]; i++) {
          const k = j * N + i;
          H4[k] = min(H4[k], d);
          INFO[k * 4 + 2] = GR.sea;
        }
    }
    tell4(0.55);
    await rest();
    heights();
    tell4(0.62);
    await rest();
    // roads: press them into the land and write down how far every dot is from the nearest one
    const D4 = new Float32Array(N * N).fill(99),
      Y4 = new Float32Array(N * N);
    WAYS.fill(0);
    for (let k = 0; k < N * N * 4; k += 4) WAYS[k] = 255;
    let cnt = 0;
    for (const e of EDGE) {
      const P = e.P,
        up = e.up || e.sky,
        hw = e.hw,
        far = up ? 0 : 46;
      if (up) {
        for (let i = 1; i < P.length; i++) deckIn(e, i);
        continue;
      }
      for (let i = 1; i < P.length; i++) {
        const a = P[i - 1],
          b = P[i],
          dx = b[0] - a[0],
          dz = b[1] - a[1],
          L2 = dx * dx + dz * dz || 1,
          L = sqrt(L2),
          R1 = hw + far,
          x0 = max(0, floor((min(a[0], b[0]) - R1 + HM) / CS)),
          x1 = min(N - 1, Math.ceil((max(a[0], b[0]) + R1 + HM) / CS)),
          z0 = max(0, floor((min(a[1], b[1]) - R1 + HM) / CS)),
          z1 = min(N - 1, Math.ceil((max(a[1], b[1]) + R1 + HM) / CS)),
          s0 = e.S[i - 1];
        for (let j = z0; j <= z1; j++)
          for (let q = x0; q <= x1; q++) {
            const x = q * CS - HM - a[0],
              z = j * CS - HM - a[1];
            let t = (x * dx + z * dz) / L2;
            t = t < 0 ? 0 : t > 1 ? 1 : t;
            const px = x - dx * t,
              pz = z - dz * t,
              d = sqrt(px * px + pz * pz),
              o = d - hw,
              k = j * N + q;
            if (o >= D4[k]) continue;
            D4[k] = o;
            Y4[k] = a[2] + (b[2] - a[2]) * t;
            if (o < 19) {
              const s = s0 + L * t,
                m = min(s, e.len - s),
                side = dx * pz - dz * px < 0 ? -1 : 1,
                wv = abs(((s / 24) % 1) * 2 - 1),
                A = NODE[e.a],
                C1 = NODE[e.b],
                nA = A.e.length > 2,
                nB = C1.e.length > 2,
                near = min(nA ? s : 99, nB ? e.len - s : 99),
                W3 = k * 4;
              WAYS[W3] = clamp(round((o + 12) * 8), 0, 255);
              WAYS[W3 + 1] = clamp(round(side * d * 8 + 128), 0, 255);
              WAYS[W3 + 2] = round(wv * 255);
              WAYS[W3 + 3] =
                e.k | (near < (e.city || e.strand ? 13 : 16) ? 16 : 0) | (e.city && near >= 13 && near < 19 ? 32 : 0) | (hw > 10 ? 64 : 0);
            }
          }
      }
      if (++cnt % 200 == 0) {
        tell4(0.62 + (0.2 * cnt) / EDGE.length);
        await rest();
      }
    }
    for (let k = 0; k < N * N; k++) {
      const o = D4[k];
      if (o > 46) continue;
      const y = Y4[k],
        h = H4[k],
        w = o < 5 ? 1 : 1 - sm(5, 7 + min(38, abs(h - y) * 1.5 + 5), o);
      if (w > 0) H4[k] = h + (y - h) * w;
      const g = INFO[k * 4 + 2];
      if (o < 6 && (g == GR.sea || g == GR.lava)) INFO[k * 4 + 2] = GR.sand;
    }
    // the runway, the race track of the harbour and other flat signs
    strip5(-1980, 1230, -1010, 1230, 24, 5, 3.4);
    strip5(-1980, 1010, -1010, 1010, 9, 5, 3.4);
    for (const x of [-1950, -1500, -1040]) strip5(x, 1010, x, 1230, 9, 5, 3.4);
    strip5(2142, -1240, 2142, 1580, 5, 6, 2.3);
    tell4(0.86);
    await rest();
    // steep ground is rock; then everything is written into the bytes that the screen reads
    for (let j = 0; j < N; j++)
      for (let i = 0; i < N; i++) {
        const k = j * N + i,
          h = H4[k],
          q = k * 4;
        let g = INFO[q + 2];
        if (i && j && i < N - 1 && j < N - 1) {
          const s = hypot(H4[k + 1] - H4[k - 1], H4[k + N] - H4[k - N]) / (2 * CS);
          if (s > 0.82)
            g =
              g == GR.desert || g == GR.redrock
                ? GR.redrock
                : g == GR.ash || g == GR.lava
                  ? GR.ash
                  : g == GR.pave || g == GR.tar || g == GR.sea
                    ? g
                    : GR.rock;
          else if (g == GR.pine && s < 0.3 && h < 60) g = GR.grass;
        }
        const v = clamp(round((h + 64) * 128), 0, 65535);
        INFO[q] = v >> 8;
        INFO[q + 1] = v & 255;
        INFO[q + 2] = g;
        INFO[q + 3] = hash2(i, j) * 256;
        H4[k] = v / 128 - 64;
      }
    tell4(0.95);
    await rest();
    made = true;
  }
  function strip5(x0, z0, x1, z1, hw, k, y) {
    const a = [x0, z0, x1, z1],
      X0 = round((min(x0, x1) - hw - 16 + HM) / CS),
      X1 = round((max(x0, x1) + hw + 16 + HM) / CS),
      Z0 = round((min(z0, z1) - hw - 16 + HM) / CS),
      Z1 = round((max(z0, z1) + hw + 16 + HM) / CS),
      dx = x1 - x0,
      dz = z1 - z0,
      L = hypot(dx, dz);
    for (let j = Z0; j <= Z1; j++)
      for (let i = X0; i <= X1; i++) {
        const x = i * CS - HM,
          z = j * CS - HM,
          d = segD(x, z, ...a),
          o = d - hw,
          q = (j * N + i) * 4;
        if (o * 8 + 96 < WAYS[q]) {
          const s = ((x - x0) * dx + (z - z0) * dz) / L,
            side = dx * (z - z0) - dz * (x - x0) < 0 ? -1 : 1;
          WAYS[q] = clamp(round((o + 12) * 8), 0, 255);
          WAYS[q + 1] = clamp(round(side * d * 8 + 128), 0, 255);
          WAYS[q + 2] = round(abs(((s / 24) % 1) * 2 - 1) * 255);
          WAYS[q + 3] = k;
        }
      }
  }
  // heights along the roads: they follow the land, but never too steep; bridges bow over the water
  function heights() {
    for (const p of NODE) p.y = p.city ? 3 : max(2.4, hS(p.x, p.z));
    {
      const m = NODE[WAYP.m9];
      m.y = momoH(84);
    }
    for (const e of EDGE) {
      const P = e.P,
        n = P.length,
        a = NODE[e.a].y,
        b = NODE[e.b].y,
        S1 = e.S;
      if (e.city) {
        for (const p of P) p[2] = 3;
        continue;
      }
      if (e.up) {
        const r = min(e.up, e.len * 0.06);
        P.forEach((p, i) => {
          const t = S1[i] / e.len;
          p[2] = lerp(a, b, t) + r * sm(0, 0.34, t) * sm(1, 0.66, t);
        });
        continue;
      }
      if (e.sky) {
        P.forEach((p, i) => {
          const s = S1[i],
            t = s / e.len;
          p[2] = lerp(a, b, t) + e.sky * sm(0, 190, s) * sm(e.len, e.len - 230, s) + 9 * sm(1900, 2250, s) * sm(2700, 2350, s);
        });
        continue;
      }
      if (e.climb) {
        P.forEach((p, i) => {
          const t = S1[i] / e.len;
          p[2] = lerp(a, max(a, momoH(max(84, hypot(p[0] - MOMO[0], p[1] - MOMO[1])))), sm(0, 0.06, t));
        });
        P[n - 1][2] = b;
      } else
        P.forEach((p, i) => {
          p[2] = max(2.4, hS(p[0], p[1]));
        });
      P[0][2] = a;
      P[n - 1][2] = b;
      for (let q = 0; q < (e.climb ? 20 : 26); q++) for (let i = 1; i < n - 1; i++) P[i][2] = (P[i - 1][2] + P[i][2] * 2 + P[i + 1][2]) / 4;
      for (let q = 0; q < 3; q++) {
        for (let i = 1; i < n; i++) {
          const m = (S1[i] - S1[i - 1]) * 0.15;
          P[i][2] = clamp(P[i][2], P[i - 1][2] - m, P[i - 1][2] + m);
        }
        for (let i = n - 2; i >= 0; i--) {
          const m = (S1[i + 1] - S1[i]) * 0.15;
          P[i][2] = clamp(P[i][2], P[i + 1][2] - m, P[i + 1][2] + m);
        }
      }
      NODE[e.b].y = P[n - 1][2];
      NODE[e.a].y = P[0][2];
    }
    // ways that meet end at the same height
    for (const e of EDGE) {
      e.P[0][2] = NODE[e.a].y;
      e.P[e.P.length - 1][2] = NODE[e.b].y;
    }
  }
  /* Decks: roads in the air. They are kept in squares of 128, so that wheels and feet find them quickly */
  const DECK = new Map(),
    dkey = (i, j) => i * 4096 + j,
    deckIn = (e, i) => {
      const a = e.P[i - 1],
        b = e.P[i],
        s = { ax: a[0], az: a[1], ay: a[2], bx: b[0], bz: b[1], by: b[2], hw: e.hw, e };
      const x0 = floor((min(a[0], b[0]) - e.hw + HM) / 128),
        x1 = floor((max(a[0], b[0]) + e.hw + HM) / 128),
        z0 = floor((min(a[1], b[1]) - e.hw + HM) / 128),
        z1 = floor((max(a[1], b[1]) + e.hw + HM) / 128);
      for (let u = x0; u <= x1; u++)
        for (let v = z0; v <= z1; v++) {
          const k = dkey(u, v);
          if (!DECK.has(k)) DECK.set(k, []);
          DECK.get(k).push(s);
        }
    };
  const deck = { y: -999, s: null, d: 0 };
  function deckAt(x, z, y, tol = 1.6) {
    // the road in the air under somebody at height y
    deck.y = -999;
    deck.s = null;
    const L = DECK.get(dkey(floor((x + HM) / 128), floor((z + HM) / 128)));
    if (!L) return -999;
    for (const s of L) {
      const dx = s.bx - s.ax,
        dz = s.bz - s.az,
        l2 = dx * dx + dz * dz;
      let t = ((x - s.ax) * dx + (z - s.az) * dz) / l2;
      if (t < -0.08 || t > 1.08) continue;
      t = clamp(t, 0, 1);
      const d = ((x - s.ax) * dz - (z - s.az) * dx) / sqrt(l2);
      if (abs(d) > s.hw + 0.4) continue;
      const h = s.ay + (s.by - s.ay) * t;
      if (h <= y + tol && h > deck.y) {
        deck.y = h;
        deck.s = s;
        deck.d = d;
      }
    }
    return deck.y;
  }
