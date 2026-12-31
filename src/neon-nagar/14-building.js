  /* ----- Dig, pile up, build and make things, anywhere in the big world ----- */
  const MATS = {
    soil: ['Soil', '#a7764d'],
    sand: ['Sand', '#f0d8a0'],
    stone: ['Stone', '#99a0ae'],
    wood: ['Wood', '#c98f58'],
    snow: ['Snow', '#ffffff'],
    crystal: ['Crystal', '#7affff'],
    glitch: ['Glitch bits', '#b06aff']
  };
  const BAG0 = { soil: 100, sand: 100, stone: 100, wood: 80, snow: 40, crystal: 10, glitch: 20 },
    BAG = { ...BAG0 };
  // name, style, colour, second colour, what it costs, more
  const BLK = [
    ['Grass', ST.leaf, '#5cb846', '#5cb846', 'soil'],
    ['Soil', ST.stone, '#a7764d', '#a7764d', 'soil'],
    ['Bricks', ST.brick, '#c25a40', '#c25a40', 'soil'],
    ['Stone', ST.stone, '#99a0ae', '#99a0ae', 'stone'],
    ['Wood', ST.wood, '#c98f58', '#c98f58', 'wood'],
    ['Planks', ST.wood, '#8f5631', '#8f5631', 'wood'],
    ['Sand', ST.stone, '#f0d29a', '#f0d29a', 'sand'],
    ['Glass', ST.glass, '#7fd0f0', '#19e3ff', 'sand', { p: 60 }],
    ['Window', ST.win, '#e8b48a', '#ffb35a', 'soil', { p: 255 }],
    ['Neon pink', ST.neon, '#ff2e88', '#ff2e88', 'glitch', { p: 120, lamp: 1 }],
    ['Neon blue', ST.neon, '#19e3ff', '#19e3ff', 'glitch', { p: 120, lamp: 1 }],
    ['Neon gold', ST.neon, '#ffc21f', '#ffc21f', 'glitch', { p: 120, lamp: 1 }],
    ['Roof', ST.tiles, '#d9443a', '#d9443a', 'soil'],
    ['Blue roof', ST.tiles, '#2f6f9f', '#2f6f9f', 'soil'],
    ['White', ST.plain, '#f8f6f0', '#fff', 'sand'],
    ['Palace', ST.deco, '#e8a880', '#ffd22e', 'sand', { p: 200 }],
    ['Machine', ST.tech, '#59617d', '#19e3ff', 'stone'],
    ['Screen', ST.screen, '#000000', '#000000', 'glitch', { p: 3, lamp: 1 }],
    ['Cloth', ST.cloth, '#ff7a1f', '#fff6e0', 'wood'],
    ['Snow', ST.plain, '#ffffff', '#fff', 'snow'],
    ['Gold', ST.brick, '#ffc21f', '#ffc21f', 'crystal'],
    ['Lantern', ST.neon, '#ffb35a', '#fff', 'wood', { p: 200, lamp: 1, sh: 5 }],
    ['Jump pad', ST.hazard, '#3dff9e', '#22242e', 'crystal', { pad: 1 }],
    ['Water', ST.pool, '#19b5c8', '#19b5c8', 'snow']
  ];
  const SHP = ['Cube', 'Slope', 'Roof', 'Pillar', 'Slab', 'Ball', 'Dome'],
    SHG = ['box', 'ramp', 'roof', 'cyl', 'box', 'ball', 'dome'];
  const BB = { b: 2, sh: 0, r: 0, stamp: null, hot: [2, 4, 3, 7, 9, 10, 12, 21, 22], t: 0, at: null, n: 0 },
    VLAMP = [],
    VSQ = new Map(),
    vsq = (i, j) => (i >> 5) * 4096 + (j >> 5);
  function voxPut(i, j, y, t, r = 0, sh = 0, quiet) {
    const k = vkey(i, j);
    let C4 = VOX.get(k);
    if (!C4) VOX.set(k, (C4 = []));
    if (C4.some(b => b.y == y)) return false;
    C4.push({ y, t, r, sh, i, j });
    const q = vsq(i, j);
    if (!VSQ.has(q)) VSQ.set(q, { L: new Set(), M: [], dirty: 1 });
    const S1 = VSQ.get(q);
    S1.L.add(C4[C4.length - 1]);
    S1.dirty = 1;
    BB.n++;
    return true;
  }
  function voxTake(i, j, b) {
    const k = vkey(i, j),
      C4 = VOX.get(k);
    if (!C4) return;
    C4.splice(C4.indexOf(b), 1);
    if (!C4.length) VOX.delete(k);
    const S1 = VSQ.get(vsq(i, j));
    if (S1) {
      S1.L.delete(b);
      S1.dirty = 1;
    }
    BB.n--;
  }
  function voxMeshes() {
    for (const S1 of VSQ.values()) {
      if (!S1.dirty) continue;
      S1.dirty = 0;
      for (const m of S1.M) {
        S4.remove(m);
        m.geometry.dispose();
      }
      S1.M = [];
      S1.lamp = [];
      const L = new Lot(rng(3)),
        near = new Set();
      for (const b of S1.L) {
        const [, st, a, c, , o = {}] = BLK[b.t],
          x = b.i * 2 + 1,
          z = b.j * 2 + 1,
          y = b.y * 0.4,
          sh = o.sh && !b.sh ? o.sh : b.sh,
          seed = hash2(b.i * 7 + b.y, b.j);
        if (b.t == 21 && sh == 5) {
          L.put('box', x, y, z, 1.1, 0.2, 1.1, ST.plain, '#2a2438', '#2a2438', { p: 40 });
          L.put('box', x, y + 0.2, z, 0.82, 1.1, 0.82, st, a, c, { p: 200 });
          for (const [u, v] of [
            [-1, -1],
            [1, -1],
            [1, 1],
            [-1, 1]
          ])
            L.put('box', x + u * 0.44, y + 0.2, z + v * 0.44, 0.1, 1.1, 0.1, ST.plain, '#2a2438', '#2a2438', { p: 40 });
          L.put('roof', x, y + 1.3, z, 1.3, 0.44, 1.3, ST.plain, '#d9443a', '#d9443a', { p: 40 });
        } else
          L.put(SHG[sh], x, y, z, sh == 3 ? 1.5 : 2, sh == 4 ? 1 : 2, sh == 3 ? 1.5 : 2, st, a, c, {
            p: o.p == null ? 128 : o.p,
            q: o.q || 0,
            yaw: (b.r * PI) / 2,
            seed: seed * 0.98
          });
        if (o.lamp) {
          const q = col(a),
            w = (b.i >> 1) * 8192 + (b.j >> 1);
          if (!near.has(w)) {
            near.add(w);
            S1.lamp.push(x, z, q[0] * 0.42, q[1] * 0.42, q[2] * 0.42, 10);
          }
        }
      }
      for (const sh in L.S) {
        const m = meshOf(sh, L.S[sh].F, L.S[sh].K, BMAT[sh], BDEP[sh]);
        S1.M.push(m);
        S4.add(m);
      }
      VLAMP.length = 0;
      for (const q of VSQ.values()) if (q.lamp) VLAMP.push(...q.lamp);
      lampDirty = 1;
    }
  }
  /* the dug land goes to the screen as a small picture that moves along with you */
  let editDirty = 1;
  function editPicture() {
    const x = floor(G.p.x / 2) * 2,
      z = floor(G.p.z / 2) * 2,
      E = V.uEdit.value;
    if (!EDIT.m.size) {
      E.w = 0;
      return;
    }
    if (!editDirty && abs(E.x + 256 - x) < 110 && abs(E.y + 256 - z) < 110) return;
    editDirty = 0;
    const d = V.tEdit.value.image.data;
    d.fill(0);
    const i0 = x / 2 - 128,
      j0 = z / 2 - 128;
    for (const [k, e] of EDIT.m) {
      const i = floor(k / 8192) - 4096,
        j = (k % 8192) - 4096,
        a = i - i0,
        b = j - j0;
      if (a < 0 || b < 0 || a > 255 || b > 255) continue;
      const v = clamp(round((e[0] + 64) * 128), 0, 65535),
        q = (b * 256 + a) * 4;
      d[q] = v >> 8;
      d[q + 1] = v & 255;
      d[q + 2] = e[1];
      d[q + 3] = 255;
    }
    E.set(i0 * 2, j0 * 2, 512, 1);
    V.tEdit.value.needsUpdate = true;
  }
  const matOfGround = (g, dep) =>
    dep > 3
      ? 'stone'
      : g == GR.sand || g == GR.desert || g == GR.sea
        ? 'sand'
        : g == GR.rock || g == GR.redrock || g == GR.ash || g == GR.lava
          ? 'stone'
          : g == GR.snow
            ? 'snow'
            : 'soil';
  function aimBuild() {
    // what is under the cross in the middle of the screen
    const d = _cc;
    cam4.getWorldDirection(d);
    const o = cam4.position,
      off = G.cam.fpv ? 0 : G.cam.hit,
      far = BB.stamp ? 30 : 9.5,
      t = rayAt(o.x, o.y, o.z, d.x, d.y, d.z, off + far);
    if (BB.stamp) {
      const R = sizeOf(BB.stamp) + 4,
        p = G.p,
        sx = sin(G.cam.yaw),
        cz = cos(G.cam.yaw);
      let x = o.x + d.x * t,
        z = o.z + d.z * t;
      const w = (x - p.x) * sx + (z - p.z) * cz;
      if (w < R || t >= off + far - 0.1) {
        const q = w < R ? R : R + 6;
        x = p.x + sx * q;
        z = p.z + cz * q;
      }
      const i = floor(x / 2),
        j = floor(z / 2);
      return (BB.at = { k: 1, i, j, pi: i, pj: j, y: round(colTop(i * 2 + 1, j * 2 + 1) / 0.4), n: [0, 1, 0] });
    }
    if (t >= off + far - 0.1) return (BB.at = null);
    const h = hitR,
      a = { k: h.k, i: floor(h.x / 2), j: floor(h.z / 2), y: 0, s: h.s };
    if (h.k == 4) {
      a.i = h.i;
      a.j = h.j;
      a.b = h.s;
      a.pi = h.i + h.nx;
      a.pj = h.j + h.nz;
      a.y = h.s.y + h.ny * 5;
    } else if (h.k == 1) {
      a.i = floor((h.x + d.x * 0.05) / 2);
      a.j = floor((h.z + d.z * 0.05) / 2);
      a.pi = a.i;
      a.pj = a.j;
      a.y = round(colTop(a.i * 2 + 1, a.j * 2 + 1) / 0.4);
    } else {
      a.pi = floor((h.x + h.nx * 0.1) / 2);
      a.pj = floor((h.z + h.nz * 0.1) / 2);
      a.y = h.ny > 0 ? floor(h.y / 0.4 + 0.01) : floor(h.y / 2) * 5;
      const g = round(colTop(a.pi * 2 + 1, a.pj * 2 + 1) / 0.4);
      if (a.y < g) a.y = g;
    }
    a.n = [h.nx, h.ny, h.nz];
    return (BB.at = a);
  }
  const noBuild = (x, z) => (offRoad(x, z) < 0.4 && deckAt(x, z, 99) < -99) || NOB.some(q => hypot(x - q[0], z - q[1]) < q[2]),
    NOB = [[250, -1690, 0]];
  function placeBlock() {
    if (BB.stamp) return placeStamp();
    const a = BB.at;
    if (!a) return;
    const x = a.pi * 2 + 1,
      z = a.pj * 2 + 1,
      B1 = BLK[BB.b],
      c = B1[4],
      p = G.p;
    if (offRoad(x, z) < 0.4) return hint4('Not on the road, please. Cars drive here.');
    if (!G.free && BAG[c] < 1) {
      hint4('No more ' + MATS[c][0].toLowerCase() + '. Dig for some: hold the right mouse button.');
      return sfx.off();
    }
    const y0 = a.y * 0.4;
    if (abs(p.x - x) < 1.36 && abs(p.z - z) < 1.36 && p.y < y0 + 1.95 && p.y + 1.7 > y0) {
      if (p.y + 0.9 < y0) return;
      p.y = y0 + 2.02;
      p.vy = max(0, p.vy);
    }
    if (!voxPut(a.pi, a.pj, a.y, BB.b, BB.r, BB.sh)) return;
    if (!G.free) BAG[c]--;
    p.ex = 1;
    sfx.tone(520 + random() * 60, 700, 0, 0.06, 0.16, 'triangle', 0.003);
    sfx.hiss(1600, 700, 0, 0.04, 0.3, 2);
    for (let i = 0; i < 4; i++)
      FXB.add(
        x + (random() - 0.5) * 2,
        y0 + 0.1,
        z + (random() - 0.5) * 2,
        (random() - 0.5) * 2,
        0.6,
        (random() - 0.5) * 2,
        0.16,
        0.4,
        '#e8e4da',
        0,
        1.2
      );
    event4('build', BB.b);
    saveSoon();
    bag4();
  }
  function breakBlock() {
    const a = BB.at,
      p = G.p;
    if (!a) return;
    p.ex = 1;
    if (a.k == 4) {
      const b = a.b,
        q = BLK[b.t];
      voxTake(a.i, a.j, b);
      BAG[q[4]]++;
      const x = a.i * 2 + 1,
        z = a.j * 2 + 1;
      for (let i = 0; i < 5; i++) debris(x, b.y * 0.4 + 1, z, rgb8(q[2]), 3);
      sfx.hiss(900, 200, 0, 0.1, 0.4, 1.2);
      event4('break');
      saveSoon();
      bag4();
      return;
    }
    if (a.k == 2) {
      const s = a.s;
      if (s && s[3] === null && chop(s)) return;
      hint4('This is too strong. Dig in the ground or take blocks away.');
      sfx.tone(240, 180, 0, 0.06, 0.12, 'square');
      return;
    }
    const x = a.i * 2 + 1,
      z = a.j * 2 + 1,
      k = ekey(a.i, a.j);
    if (!EDIT.m.has(k) && natural(a.i, a.j) == null) {
      hint4('The street is too hard. Dig in the grass, the sand or the hills.');
      return sfx.tone(240, 180, 0, 0.06, 0.12, 'square');
    }
    if (offRoad(x, z) < 4) return hint4('Too close to the road.');
    const h0 = natural(a.i, a.j) || 0,
      e = EDIT.m.get(k),
      h = e ? e[0] : h0;
    if (h0 - h > 27) return hint4('That is deep enough. Dig next to it.');
    const dep = round((h0 - h) / 2),
      g0 = e ? e[2] : kindAt(x, z),
      m = matOfGround(g0, dep),
      nh = h - 2,
      dp = dep + 1,
      ng =
        dp > 5
          ? GR.ash
          : dp > 2
            ? GR.rock
            : g0 == GR.grass ||
                g0 == GR.park ||
                g0 == GR.pine ||
                g0 == GR.jungle ||
                g0 == GR.dry ||
                g0 == GR.mustard ||
                g0 == GR.wheat ||
                g0 == GR.crop
              ? GR.soil
              : g0 == GR.snow
                ? GR.rock
                : g0;
    EDIT.m.set(k, [nh, ng, g0]);
    editDirty = 1;
    BAG[m]++;
    if (dp > 3 && random() < 0.16) {
      BAG.crystal += 1;
      sparkle(x, h, z, '#7affff', 14, 5);
      sfx.magic();
      tell4('You found a crystal!');
      event4('crystal');
    }
    const c = rgb8(
      TONES[Object.keys(GR).find(n => GR[n] == (dep ? ng : g0))] ? TONES[Object.keys(GR).find(n => GR[n] == (dep ? ng : g0))][0] : '#a7764d'
    );
    for (let i = 0; i < 5; i++) debris(x + (random() - 0.5), h, z + (random() - 0.5), c, 3.4);
    sfx.hiss(420, 120, 0, 0.12, 0.5, 0.9);
    event4('dig', dp);
    saveSoon();
    bag4();
  }
  function chop(s) {
    for (const c of CHK.values()) {
      if (abs(c.x - s[0]) > 70 || abs(c.z - s[1]) > 70) continue;
      for (const [a] of c.T) {
        const d = a.geometry.attributes.iA.data,
          F = d.array;
        for (let i = 0; i < F.length; i += 8)
          if (abs(F[i] - s[0]) < 0.01 && abs(F[i + 2] - s[1]) < 0.01 && F[i + 4] > 0) {
            s.hp = (s.hp || 3) - 1;
            for (let q = 0; q < 4; q++) debris(s[0], F[i + 1] + 1.4, s[1], rgb8(q % 2 ? '#8f5631' : '#4fae49'), 3.4);
            sfx.hiss(700, 260, 0, 0.08, 0.4, 1.6);
            if (s.hp > 0) return true;
            for (let q = 0; q < 9; q++) debris(s[0], F[i + 1] + 1 + q * 0.5, s[1], rgb8(q % 2 ? '#8f5631' : '#4fae49'), 4);
            F[i + 4] = 0;
            d.updateRange = { offset: i, count: 8 };
            d.needsUpdate = true;
            dropSolid(s);
            const n = c.L.solid.indexOf(s);
            if (n >= 0) c.L.solid.splice(n, 1);
            BAG.wood += 4;
            tell4('+4 wood');
            event4('wood');
            bag4();
            return true;
          }
      }
    }
    return false;
  }
  /* whole things in one go */
  const STAMPS = {
    House(P) {
      for (let x = -2; x < 3; x++)
        for (let z = -2; z < 3; z++)
          for (let y = 0; y < 3; y++) {
            const e = abs(x) == 2 || abs(z) == 2;
            if (y == 0 && !e) continue;
            if (e && !(x == 0 && z == 2 && y < 2))
              P(x, y, z, y == 1 && (abs(x) == 2) != (abs(z) == 2) ? 8 : abs(x) == 2 && abs(z) == 2 ? 4 : 2);
          }
      for (let l = 0; l < 3; l++)
        for (let x = -3 + l; x < 4 - l; x++)
          for (let z = -3; z < 4; z++) if (abs(x) == 3 - l) P(x, 3 + l, z, 12, l == 3 ? 0 : 1, x < 0 ? 3 : 1);
      for (let z = -3; z < 4; z++) P(0, 5, z, 12);
      for (let l = 0; l < 2; l++) for (const z of [-2, 2]) for (let x = l - 2; x < 3 - l; x++) P(x, 3 + l, z, 14);
      P(1, 1, 3, 21);
    },
    'Watch tower'(P) {
      for (let y = 0; y < 8; y++)
        for (const [x, z] of [
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1]
        ])
          P(x, y, z, 5, 3);
      for (let x = -2; x < 3; x++)
        for (let z = -2; z < 3; z++) {
          P(x, 8, z, 4, 4);
          if (abs(x) == 2 || abs(z) == 2) {
            if ((x + z) % 2 == 0) P(x, 9, z, 5);
          }
        }
      for (let i = 0; i < 8; i++) P(0, i, 2 - (i % 2 ? 1 : 0), 22, 4);
      P(0, 11, 0, 11, 6);
    },
    Bridge(P) {
      for (let z = 0; z < 16; z++)
        for (let x = -1; x < 2; x++) {
          P(x, 0, -z, 4, 4);
          if (x && z % 3 == 0) P(x, 1, -z, 9 + (x > 0), 3);
        }
    },
    Stairs(P) {
      for (let i = 0; i < 10; i++) for (let x = 0; x < 2; x++) P(x, i, -i, 3, 1, 0);
    },
    'Big ramp'(P) {
      for (let i = 0; i < 5; i++)
        for (let x = -1; x < 2; x++) {
          P(x, i, -i, 16, 1, 0);
          for (let y = 0; y < i; y++) P(x, y, -i, 16);
        }
    },
    'Neon arch'(P) {
      for (let y = 0; y < 5; y++) for (const x of [-3, 3]) P(x, y, 0, x > 0 ? 9 : 10);
      for (let x = -3; x < 4; x++) P(x, 5, 0, x % 2 ? 11 : 9);
    },
    Pyramid(P) {
      for (let y = 0; y < 5; y++)
        for (let x = -4 + y; x < 5 - y; x++)
          for (let z = -4 + y; z < 5 - y; z++) if (abs(x) == 4 - y || abs(z) == 4 - y || y == 4) P(x, y, z, y == 4 ? 20 : 6);
    },
    Castle(P) {
      for (let x = -5; x < 6; x++)
        for (let z = -5; z < 6; z++) {
          const e = abs(x) == 5 || abs(z) == 5,
            c = abs(x) == 5 && abs(z) == 5;
          if (!e) continue;
          const h = c ? 6 : 4;
          for (let y = 0; y < h; y++) if (!(abs(x) < 2 && z == 5 && y < 3)) P(x, y, z, 3);
          if (c) P(x, h, z, 13, 6);
          else if ((x + z) % 2 == 0) P(x, h, z, 3, 4);
        }
      P(0, 0, 0, 20);
      P(0, 1, 0, 9, 5);
    }
  };
  const SIZE5 = {};
  function sizeOf(n) {
    if (SIZE5[n]) return SIZE5[n];
    let r = 0;
    STAMPS[n]((x, y, z) => {
      r = max(r, abs(x), abs(z));
    });
    return (SIZE5[n] = r * 2 + 1);
  }
  function planOf(a, name) {
    // turned to you, on the highest ground below it, with stones under every open edge
    const r = round(G.cam.yaw / (PI / 2)) & 3,
      key = [a.pi, a.pj, a.y, r, name].join();
    if (BB.plan && BB.plan.key == key) return BB.plan;
    const L = [],
      low = new Map();
    STAMPS[name]((x, y, z, t, sh = 0, rr = 0) => {
      const X = [-x, -z, x, z][r],
        Z = [-z, x, z, -x][r],
        i = a.pi + X,
        j = a.pj + Z,
        k = i * 8192 + j;
      L.push([i, j, a.y + y * 5, t, (rr + [0, 1, 2, 3][r] + 2) & 3, sh]);
      low.set(k, min(low.has(k) ? low.get(k) : 1e9, a.y + y * 5));
    });
    let up = 0;
    const top = new Map();
    for (const [k, y] of low) {
      const g = round(colTop(floor(k / 8192) * 2 + 1, (k - floor(k / 8192) * 8192) * 2 + 1) / 0.4);
      top.set(k, g);
      if (y <= a.y + 5) up = max(up, g - y);
    }
    up = min(up, 12);
    for (const q of L) q[2] += up;
    const base = [];
    for (const [k, y] of low)
      if (y <= a.y + 5)
        for (let v = y + up - 5, n = 0; v > top.get(k) - 5 && n < 8; v -= 5, n++)
          base.push([floor(k / 8192), k - floor(k / 8192) * 8192, v, 3, 0, 0]);
    let x0 = 1e9,
      x1 = -1e9,
      z0 = 1e9,
      z1 = -1e9,
      y0 = 1e9,
      y1 = -1e9;
    for (const q of L) {
      x0 = min(x0, q[0]);
      x1 = max(x1, q[0]);
      z0 = min(z0, q[1]);
      z1 = max(z1, q[1]);
      y0 = min(y0, q[2]);
      y1 = max(y1, q[2]);
    }
    const edge = [];
    for (let i = x0; i <= x1; i++)
      for (let j = z0; j <= z1; j++)
        for (let y = y0; y <= y1; y += 5) {
          const n = (i == x0 || i == x1) + (j == z0 || j == z1) + (y == y0 || y >= y1);
          if (n > 1) edge.push([i, j, y]);
        }
    return (BB.plan = { key, L, base, edge });
  }
  function placeStamp() {
    const a = BB.at;
    if (!a) return;
    const w = {},
      { L, base } = planOf(a, BB.stamp);
    for (const q of L) w[BLK[q[3]][4]] = (w[BLK[q[3]][4]] || 0) + 1;
    if (L.some(q => offRoad(q[0] * 2 + 1, q[1] * 2 + 1) < 0.4)) return hint4('A road is in the way. Go a little further.');
    if (!G.free)
      for (const c in w)
        if (BAG[c] < w[c]) return hint4('You need ' + w[c] + ' ' + MATS[c][0].toLowerCase() + ', you have ' + BAG[c] + '.');
    if (!G.free) for (const c in w) BAG[c] -= w[c];
    const all = [...base, ...L].sort((p, q) => p[2] - q[2]);
    G.pile = all;
    tell4(BB.stamp + ' is coming up');
    event4('stamp', BB.stamp);
    BB.stamp = null;
    BB.plan = null;
    bag4();
    hot4();
  }
  function buildStep(dt) {
    if (G.pile) {
      for (let n = 0; n < 3 && G.pile.length; n++) {
        const q = G.pile.shift();
        if (voxPut(...q) && n == 0) sfx.tone(380 + (G.pile.length % 24) * 14, 520, 0, 0.05, 0.09, 'triangle', 0.003);
      }
      if (!G.pile.length) {
        G.pile = null;
        saveSoon();
        sfx.magic();
      }
    }
    voxMeshes();
    editPicture();
    if (!G.build || G.v) return (BB.at = null);
    aimBuild();
    BB.t -= dt;
    if (IN.use && BB.t < 0) {
      BB.t = IN.use == 1 ? 0.34 : 0.17;
      IN.use = 2;
      placeBlock();
    } else if (IN.use2 && BB.t < 0) {
      BB.t = IN.use2 == 1 ? 0.34 : 0.17;
      IN.use2 = 2;
      breakBlock();
    }
    if (!IN.use && !IN.use2) BB.t = 0;
    const a = BB.at;
    if (!a) return;
    if (BB.stamp) {
      let n = 0;
      for (const [i, j, y] of planOf(a, BB.stamp).edge) {
        if (n++ > 420) break;
        show4('cube4', { x: i * 2 + 1, y: y * 0.4, z: j * 2 + 1, s: 2, A: rgb8('#19e3ff') });
      }
    } else show4('cube4', { x: a.pi * 2 + 1, y: a.y * 0.4, z: a.pj * 2 + 1, s: 2.01, A: rgb8(IN.use2 ? '#ff5a5a' : '#ffffff') });
  }
  /* jump pads and other blocks that do something */
  function blockFeel(p) {
    const C4 = voxAt(p.x, p.z);
    if (!C4) return;
    for (const b of C4)
      if (BLK[b.t][5] && BLK[b.t][5].pad && abs(p.y - (b.y * 0.4 + (b.sh == 4 ? 1 : 2))) < 0.3 && p.vy <= 0.1) {
        p.vy = 21;
        p.ground = 0;
        p.jumps = 1;
        p.air = 0.2;
        sfx.boing();
        sparkle(p.x, p.y, p.z, '#3dff9e', 12, 6);
      }
  }

  /* ----- things to pick up ----- */
  const PICKS = [],
    CHIPS = [];
  const dropCoin = (x, y, z) =>
      PICKS.push({ k: 'coin', x, y, z, vx: (random() - 0.5) * 5, vy: 6 + random() * 3, vz: (random() - 0.5) * 5, t: 0 }),
    dropBit = (x, y, z, m) =>
      PICKS.push({ k: 'bit', m, x, y, z, vx: (random() - 0.5) * 5, vy: 5 + random() * 3, vz: (random() - 0.5) * 5, t: 0 });
  function makeChips() {
    const r = rng(4242),
      add = (n, x0, z0, x1, z1, ok) => {
        for (let i = 0, t = 0; i < n && t < 900; t++) {
          const x = lerp(x0, x1, r()),
            z = lerp(z0, z1, r());
          if (offRoad(x, z) < 4 || CHIPS.some(c => hypot(c.x - x, c.z - z) < 60) || (ok && !ok(x, z))) continue;
          CHIPS.push({ id: CHIPS.length, x, z, y: null });
          i++;
        }
      },
      land = (x, z) => hS(x, z) > 1.2;
    add(36, -720, -860, 960, 1200);
    add(4, MOTI[0] - 130, MOTI[1] - 100, MOTI[0] + 130, MOTI[1] + 100);
    add(8, 1860, -1150, 2240, 1550, land);
    add(6, 560, 1340, 1440, 2040);
    add(6, -1500, 2400, 1000, 3700, (x, z) => hS(x, z) > 0.8 && KEYS.some(k => hypot(x - k[0], z - k[1]) < k[2] - 20));
    add(8, -3100, -3300, -1500, -1900, land);
    add(8, 900, -3200, 2500, -2000, land);
    add(6, 2700, 2400, 3400, 3100, land);
    add(6, -1900, -1950, -520, -920, land);
    add(5, -3000, 1600, -2000, 2700);
    add(5, -3200, -700, -2200, 700, land);
    add(2, -60, -1700, 380, -1300);
  }
  function chipStep() {
    const p = G.p;
    for (const c of CHIPS) {
      if (SV.chips[c.id]) continue;
      const d = hypot(c.x - p.x, c.z - p.z);
      if (d > 170) continue;
      if (c.y == null) {
        if (!CHK.has(floor((c.x + HM) / CH) * 64 + floor((c.z + HM) / CH))) continue;
        c.y = floorAt(c.x, c.z, 700, 1) + 1.2;
      }
      show4('chip', { x: c.x, y: c.y + sin(G.time * 2 + c.id) * 0.16, z: c.z, yaw: G.time * 1.8, s: 1.2, A: rgb8('#3dff9e') });
      if (d < 40) FLT.put(c.x, c.y - 1.1, c.z, 0, 1.6, 1.6, 6, 0.1, 1, 0.5, 0.6);
      if (d < 2.6 && abs(c.y - p.y - 0.9) < 2.6) {
        SV.chips[c.id] = 1;
        const n = SV.chips.filter(Boolean).length;
        sparkle(c.x, c.y, c.z, '#3dff9e', 24, 7);
        sfx.magic();
        earn4(20, 'Chip ' + n + ' of 100');
        event4('chip', n);
        if (n % 10 == 0) {
          SV.tokens = (SV.tokens || 0) + 1;
          banner4(n + ' chips!', 'You get one free upgrade at the Lab');
        }
        saveSoon();
      }
    }
  }
  function pickStep(dt) {
    const p = G.p;
    for (let i = PICKS.length - 1; i >= 0; i--) {
      const c = PICKS[i];
      c.t += dt;
      const dx = p.x - c.x,
        dy = p.y + 1 - c.y,
        dz = p.z - c.z,
        d = hypot(dx, dy, dz);
      if (c.t > 0.5 && d < 6.5) {
        const k = (((7 - d) * 5 * dt) / (d || 1)) * 1.6;
        c.x += dx * k;
        c.y += dy * k;
        c.z += dz * k;
        c.vy = 0;
      } else {
        c.vy -= 18 * dt;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.z += c.vz * dt;
        const f = colTop(c.x, c.z) + 0.5;
        if (c.y < f) {
          c.y = f;
          c.vy = abs(c.vy) > 2 ? -c.vy * 0.4 : 0;
          c.vx *= 0.6;
          c.vz *= 0.6;
        }
      }
      if ((c.t > 0.4 && d < 1.5) || c.t > 24) {
        PICKS.splice(i, 1);
        if (c.t > 24) continue;
        if (c.k == 'coin') {
          pay(1);
          G.got = (G.got || 0) + 1;
          sfx.tone(1240, 1860, 0, 0.1, 0.08, 'triangle', 0.003);
        } else {
          BAG[c.m]++;
          sfx.tone(700, 1100, 0, 0.08, 0.08, 'triangle');
          bag4();
        }
        continue;
      }
      if (c.k == 'coin') show4('coin', { x: c.x, y: c.y, z: c.z, yaw: G.time * 4 + i, s: 0.8 });
      else show4('bit4', { x: c.x, y: c.y, z: c.z, yaw: G.time * 3 + i, s: 0.7, A: rgb8(MATS[c.m][1]) });
    }
  }
  /* recipes */
  const CRAFT = [
    [
      'Lanterns',
      'Eight warm lights to put up',
      { wood: 6, glitch: 2 },
      () => {
        BB.b = 21;
        setHot(21);
      }
    ],
    [
      'Jump pads',
      'Blocks that throw you high',
      { crystal: 2, stone: 6 },
      () => {
        BAG.crystal += 1;
        setHot(22);
      }
    ],
    [
      'Rockets',
      'Six fireworks. Press J to light one',
      { sand: 8, glitch: 2 },
      () => {
        SV.rockets = (SV.rockets || 0) + 6;
      }
    ],
    ['Garuda hover bike', 'Runs over land and water', { crystal: 12, glitch: 20, stone: 40 }, () => own4('hover')],
    ['Haathi Truck', 'Climbs nearly everything', { stone: 80, wood: 40, crystal: 6 }, () => own4('monster')],
    [
      'Magic snacks',
      'Call the nearest animal to you',
      { wood: 4, soil: 10 },
      () => {
        G.call = 60;
        callBeast();
      }
    ],
    [
      'Crystal from glitches',
      'Turn ten glitch bits into three crystals',
      { glitch: 10 },
      () => {
        BAG.crystal += 3;
      }
    ],
    [
      'Glitch lamp',
      'Turn two crystals into six glitch bits',
      { crystal: 2 },
      () => {
        BAG.glitch += 6;
      }
    ]
  ];
  function setHot(b) {
    if (!BB.hot.includes(b)) BB.hot[8] = b;
    BB.b = b;
    hot4();
  }
  function callBeast() {
    let b = null,
      d = 1e9;
    for (const a of ANIM) {
      const q = hypot(a.x - G.p.x, a.z - G.p.z);
      if (CARS[a.n] && q < d) {
        d = q;
        b = a;
      }
    }
    if (!b) {
      const x = G.p.x + 20,
        z = G.p.z + 14;
      b = newBeast(pickR(random, HERDS[kindAt(x, z)] || ['horse']), x, z);
      ANIM.push(b);
    }
    b.follow = G.p;
    b.sky = 0;
    b.stay = 1;
    b.tame = 1;
    hearts(b.x, b.y + 2, b.z);
    tell4('A friend is on the way');
  }
