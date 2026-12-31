  /* ----- Feet, hands and eyes: what is solid, how you walk, jump, climb, swim, glide and swing, and where the camera stands ----- */
  const G = {
    // the state of the game
    p: {
      x: 163,
      y: 3.3,
      z: 262,
      vx: 0,
      vy: 0,
      vz: 0,
      yaw: PI,
      ground: 1,
      ph: 0,
      amp: 0,
      pose: 0,
      jumps: 0,
      fuel: 1,
      hy: 0,
      air: 0,
      wet: 0,
      safe: [163, 262],
      hurt: 0
    },
    v: null,
    look: { m: 'hero', A: '#ff2e88', B: '#19e3ff', trail: 0 },
    cam: { yaw: 0, pitch: 0.16, d: 5.4, dy: 0, still: 9, shake: 0, fpv: 0, fov: 60, hit: 9 },
    hot: null,
    heat: 0,
    time: 0,
    stop: 0,
    up: { jet: 0, hook: 0, run: 0, pulse: 0, nitro: 0, glide: 0 },
    nitro: 0.5,
    build: 0,
    busy: 0
  };
  const IN = {
    x: 0,
    y: 0,
    lx: 0,
    ly: 0,
    run: 0,
    jump: 0,
    jumpHit: 0,
    sink: 0,
    act: 0,
    hook: 0,
    pulse: 0,
    drift: 0,
    nitro: 0,
    horn: 0,
    use: 0,
    use2: 0,
    key: {},
    tx: 0,
    ty: 0,
    walk: 0
  };
  const wrapA = a => a - round(a / 2 / PI) * 2 * PI,
    turnTo = (a, b, k) => a + wrapA(b - a) * k;
  /* the land under the feet: the same rule for plates as on the screen */
  const EDIT = { x: 0, z: 0, on: 0, m: new Map() },
    ekey = (i, j) => (i + 4096) * 8192 + j + 4096; // dug or piled columns: key -> [height, ground]
  const natural = (i, j) => {
    const x = i * 2 + 1,
      z = j * 2 + 1,
      g = kindAt(x, z);
    if (offRoad(x, z) < 3 || g == GR.pave || g == GR.tar || g == GR.promo) return null;
    return floor((hS(x, z) + (hash2(i, j) < 0.14 ? 0.4 : 0)) / 0.4 + 0.5) * 0.4;
  };
  function colTop(x, z) {
    const i = floor(x / 2),
      j = floor(z / 2),
      e = EDIT.m.size ? EDIT.m.get(ekey(i, j)) : null;
    if (e) return e[0];
    const n = natural(i, j);
    return n == null ? hS(x, z) : n;
  }
  /* slopes made by hand, blocks set by hand */
  const RAMPS = new Map(),
    addRamp = r => {
      const m = max(r.w, r.d) / 2;
      for (let i = floor((r.x - m) / 32); i <= floor((r.x + m) / 32); i++)
        for (let j = floor((r.z - m) / 32); j <= floor((r.z + m) / 32); j++) {
          const k = hkey(i + 200, j + 200);
          if (!RAMPS.has(k)) RAMPS.set(k, []);
          RAMPS.get(k).push(r);
        }
    },
    dropRamp = r => {
      for (const L of RAMPS.values()) {
        const n = L.indexOf(r);
        if (n >= 0) L.splice(n, 1);
      }
    };
  const rampAt = (x, z, y) => {
    let b = -999;
    for (const r of RAMPS.get(hkey(floor(x / 32) + 200, floor(z / 32) + 200)) || []) {
      let u = x - r.x,
        v = z - r.z;
      if (r.yaw == 1) [u, v] = [v, -u];
      else if (r.yaw == 2) [u, v] = [-u, -v];
      else if (r.yaw == 3) [u, v] = [-v, u];
      if (abs(u) > r.w / 2 || abs(v) > r.d / 2) continue;
      const h = lerp(r.y0, r.y1, 0.5 - v / r.d);
      if (h <= y && h > b) b = h;
    }
    return b;
  };
  const VOX = new Map(),
    vkey = (i, j) => (i + 4096) * 8192 + j + 4096; // columns of blocks: key -> [{ y, t, r }], y is the underside in plates of .4, a block is 5 plates high
  const voxAt = (x, z) => (VOX.size ? VOX.get(vkey(floor(x / 2), floor(z / 2))) : null);
  const voxTop = (b, x, z) => {
    const y = b.y * 0.4;
    if (b.sh == 4) return y + 1;
    if (b.sh == 1) {
      const dx = x - b.i * 2 - 1,
        dz = z - b.j * 2 - 1,
        l = b.r == 0 ? dz : b.r == 1 ? dx : b.r == 2 ? -dz : -dx;
      return y + clamp(1 - l, 0, 2);
    }
    return y + 2;
  }; // how high a block is at one place: slabs are half as high, slopes rise
  const flo = { y: 0, k: 0, s: null };
  function floorAt(x, z, y, up = 0.7) {
    // the highest thing to stand on that is not above y + up
    let h = colTop(x, z),
      k = 0,
      w = null;
    const top = y + up,
      d = deckAt(x, z, y, up);
    if (d > h) {
      h = d;
      k = 1;
    }
    for (const s of solidsAt(x, z)) {
      const t = s[5];
      if (t > top || t <= h) continue;
      if (s[3] === null ? hypot(x - s[0], z - s[1]) < s[2] : x > s[0] && x < s[2] && z > s[1] && z < s[3]) {
        h = t;
        k = 2;
        w = s;
      }
    }
    const r = rampAt(x, z, top);
    if (r > h) {
      h = r;
      k = 3;
    }
    const V4 = voxAt(x, z);
    if (V4)
      for (const b of V4) {
        const t = voxTop(b, x, z);
        if (t <= top && t > h) {
          h = t;
          k = 4;
          w = b;
        }
      }
    flo.y = h;
    flo.k = k;
    flo.s = w;
    return h;
  }
  const pushed = { x: 0, z: 0, n: 0, s: null };
  function pushOut(q, r, y0, y1) {
    // keep a round body out of the walls; q gets moved
    pushed.x = pushed.z = pushed.n = 0;
    pushed.s = null;
    for (let pass = 0; pass < 2; pass++) {
      const seen = pass ? null : 0;
      for (let a = -1; a < 2; a += 2)
        for (let b = -1; b < 2; b += 2) {
          const L = solidsAt(q.x + a * r, q.z + b * r);
          for (const s of L) {
            if (s[5] <= y0 || s[4] >= y1) continue;
            if (s[3] === null) {
              const dx = q.x - s[0],
                dz = q.z - s[1],
                d = hypot(dx, dz) || 0.01,
                m = s[2] + r;
              if (d < m) {
                q.x = s[0] + (dx / d) * m;
                q.z = s[1] + (dz / d) * m;
                pushed.x += dx / d;
                pushed.z += dz / d;
                pushed.n++;
                pushed.s = s;
              }
              continue;
            }
            boxOut(q, r, s[0], s[1], s[2], s[3], s);
          }
        }
      if (VOX.size)
        for (let a = -1; a < 2; a++)
          for (let b = -1; b < 2; b++) {
            const i = floor(q.x / 2) + a,
              j = floor(q.z / 2) + b,
              C4 = VOX.get(vkey(i, j));
            if (C4)
              for (const v of C4) {
                const y = v.y * 0.4;
                if (y >= y1 || voxTop(v, clamp(q.x, i * 2, i * 2 + 2), clamp(q.z, j * 2, j * 2 + 2)) <= y0) continue;
                boxOut(q, r, i * 2, j * 2, i * 2 + 2, j * 2 + 2, v);
              }
          }
      for (let a = -1; a < 2; a++)
        for (let b = -1; b < 2; b++) {
          if (!a && !b) continue;
          const i = floor(q.x / 2) + a,
            j = floor(q.z / 2) + b,
            x = i * 2 + 1,
            z = j * 2 + 1;
          if (abs(q.x - x) > 1 + r || abs(q.z - z) > 1 + r) continue;
          const h = colTop(x, z);
          if (
            h > y0 + 0.45 &&
            h - hS(x, z) > -3 &&
            ((EDIT.m.size && (EDIT.m.has(ekey(i, j)) || EDIT.m.has(ekey(floor(q.x / 2), floor(q.z / 2))))) || h > y0 + 1.6)
          )
            boxOut(q, r, i * 2, j * 2, i * 2 + 2, j * 2 + 2, 'land');
        }
      if (!pushed.n) break;
    }
    return pushed.n;
  }
  function boxOut(q, r, x0, z0, x1, z1, s) {
    const nx = clamp(q.x, x0, x1),
      nz = clamp(q.z, z0, z1),
      dx = q.x - nx,
      dz = q.z - nz,
      d = hypot(dx, dz);
    if (d >= r) return;
    if (d > 1e-4) {
      q.x = nx + (dx / d) * r;
      q.z = nz + (dz / d) * r;
      pushed.x += dx / d;
      pushed.z += dz / d;
    } else {
      const a = q.x - x0,
        b = x1 - q.x,
        c = q.z - z0,
        e = z1 - q.z,
        m = min(a, b, c, e);
      if (m == a) {
        q.x = x0 - r;
        pushed.x -= 1;
      } else if (m == b) {
        q.x = x1 + r;
        pushed.x += 1;
      } else if (m == c) {
        q.z = z0 - r;
        pushed.z -= 1;
      } else {
        q.z = z1 + r;
        pushed.z += 1;
      }
    }
    pushed.n++;
    pushed.s = s;
  }
  /* a straight look through the world: how far until something solid */
  const hitR = { d: 0, x: 0, y: 0, z: 0, nx: 0, ny: 0, nz: 0, k: 0, s: null },
    seenR = new Set();
  function boxRay(ox, oy, oz, dx, dy, dz, x0, y0, z0, x1, y1, z1) {
    let a = 0,
      b = hitR.d,
      nx = 0,
      ny = 0,
      nz = 0;
    for (const [o, d, lo, hi, q] of [
      [ox, dx, x0, x1, 0],
      [oy, dy, y0, y1, 1],
      [oz, dz, z0, z1, 2]
    ]) {
      if (abs(d) < 1e-7) {
        if (o < lo || o > hi) return false;
        continue;
      }
      let t0 = (lo - o) / d,
        t1 = (hi - o) / d,
        s = -1;
      if (t0 > t1) {
        const t = t0;
        t0 = t1;
        t1 = t;
        s = 1;
      }
      if (t0 > a) {
        a = t0;
        nx = q == 0 ? s : 0;
        ny = q == 1 ? s : 0;
        nz = q == 2 ? s : 0;
      }
      if (t1 < b) b = t1;
      if (a > b) return false;
    }
    if (a <= 0 || a >= hitR.d) return false;
    hitR.d = a;
    hitR.nx = nx;
    hitR.ny = ny;
    hitR.nz = nz;
    return true;
  }
  function rayAt(ox, oy, oz, dx, dy, dz, most, r = 0) {
    hitR.d = most;
    hitR.k = 0;
    hitR.s = null;
    seenR.clear();
    for (let t = 0; t <= hitR.d + 16; t += 12) {
      const x = ox + dx * min(t, most),
        z = oz + dz * min(t, most);
      for (const s of solidsAt(x, z)) {
        if (seenR.has(s)) continue;
        seenR.add(s);
        const c = s[3] === null,
          x0 = c ? s[0] - s[2] * 0.86 : s[0],
          x1 = c ? s[0] + s[2] * 0.86 : s[2],
          z0 = c ? s[1] - s[2] * 0.86 : s[1],
          z1 = c ? s[1] + s[2] * 0.86 : s[3];
        if (boxRay(ox, oy, oz, dx, dy, dz, x0 - r, s[4] - r, z0 - r, x1 + r, s[5] + r, z1 + r)) {
          hitR.k = 2;
          hitR.s = s;
        }
      }
    }
    if (VOX.size) {
      const seen = new Set();
      for (let t = 0; t < min(hitR.d, 40); t += 0.9) {
        const i = floor((ox + dx * t) / 2),
          j = floor((oz + dz * t) / 2),
          k = vkey(i, j);
        if (seen.has(k)) continue;
        seen.add(k);
        const C4 = VOX.get(k);
        if (C4)
          for (const v of C4)
            if (boxRay(ox, oy, oz, dx, dy, dz, i * 2 - r, v.y * 0.4 - r, j * 2 - r, i * 2 + 2 + r, v.y * 0.4 + 2 + r, j * 2 + 2 + r)) {
              hitR.k = 4;
              hitR.s = v;
              hitR.i = i;
              hitR.j = j;
            }
      }
    }
    const st = most > 80 ? 2 : 0.5;
    for (let t = st; t < hitR.d; t += st) {
      const x = ox + dx * t,
        y = oy + dy * t,
        z = oz + dz * t;
      if (y - r < (most > 80 ? hS(x, z) : colTop(x, z))) {
        let a = t - st,
          b = t;
        for (let q = 0; q < 5; q++) {
          const m = (a + b) / 2;
          if (oy + dy * m - r < colTop(ox + dx * m, oz + dz * m)) b = m;
          else a = m;
        }
        hitR.d = b;
        hitR.k = 1;
        hitR.nx = hitR.nz = 0;
        hitR.ny = 1;
        break;
      }
    }
    hitR.x = ox + dx * hitR.d;
    hitR.y = oy + dy * hitR.d;
    hitR.z = oz + dz * hitR.d;
    return hitR.d;
  }

  /* ----- you, on foot ----- */
  const HOOK = { on: 0, x: 0, y: 0, z: 0, t: 0 },
    runSpeed = () => 7.4 + G.up.run * 0.9,
    sprint = () => 12.5 + G.up.run * 1.6;
  let stepT = 0;
  function footStep(dt) {
    const p = G.p,
      c = G.cam,
      m = min(1, hypot(IN.x, IN.y)),
      a = m > 0.05 ? atan2(IN.x, IN.y) : 0,
      dir = c.yaw - a,
      fast = IN.run,
      want = m * (IN.walk ? 3 : fast ? sprint() : runSpeed()),
      wx = sin(dir) * want,
      wz = cos(dir) * want;
    p.t = (p.t || 0) + dt;
    p.pose = 0;
    p.ex = max(0, (p.ex || 0) - dt * 4);
    const water = hS(p.x, p.z) < -0.9 && p.y < 0.1 && !(flo.k && flo.y > -0.5);
    if (G.dance && m < 0.1) {
      p.pose = 6;
      p.ph += dt * 8;
      p.amp = 0;
      p.vx = p.vz = 0;
    } else if (m > 0.1) G.dance = 0;
    if (HOOK.on) {
      // the rope pulls
      HOOK.t += dt;
      const dx = HOOK.x - p.x,
        dy = HOOK.y - p.y - 1.2,
        dz = HOOK.z - p.z,
        d = hypot(dx, dy, dz),
        v = 30 + G.up.hook * 5;
      if (HOOK.t > 0.12) {
        const k = ease(dt, 7);
        p.vx = lerp(p.vx, (dx / d) * v, k);
        p.vy = lerp(p.vy, (dy / d) * v, k);
        p.vz = lerp(p.vz, (dz / d) * v, k);
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.yaw = turnTo(p.yaw, atan2(dx, dz), ease(dt, 10));
      p.pose = 10;
      p.ground = 0;
      p.amp = 0;
      const f = floorAt(p.x, p.z, p.y, 1);
      if (p.y < f) p.y = f;
      const n = HOOK.t > 0.2 && pushOut(p, 0.5, p.y + 0.3, p.y + 1.7);
      if (d < 2.4 || HOOK.t > 3.2 || (n && HOOK.t > 0.35) || (IN.jumpHit && HOOK.t > 0.15)) {
        HOOK.on = 0;
        p.vy = max(p.vy, HOOK.y > p.y - 1 ? 10.5 : 5);
        p.vx *= 0.55;
        p.vz *= 0.55;
        p.jumps = 1;
        IN.jumpHit = 0;
        sfx.tone(600, 1100, 0, 0.1, 0.1, 'triangle');
      }
      return;
    }
    if (water) {
      // swimming; the diver goes down with the sink key
      if (!p.wet) {
        p.wet = 1;
        splash(p.x, 0, p.z, min(18, 4 + abs(p.vy)));
        p.jumps = 0;
        p.glide = 0;
      }
      const v = fast ? 8.4 : 5.4,
        up = (IN.jump ? 1 : 0) - (IN.sink ? 1 : 0),
        dive = p.y < -1.6;
      p.vx = lerp(p.vx, wx ? sin(dir) * v * m : 0, ease(dt, 4));
      p.vz = lerp(p.vz, wz ? cos(dir) * v * m : 0, ease(dt, 4));
      p.vy = lerp(p.vy, up * 5 + (dive && !up ? -sin(c.pitch) * m * v * 0.9 : up ? 0 : (-0.95 - p.y) * 3), ease(dt, 5));
      p.x += p.vx * dt;
      p.z += p.vz * dt;
      p.y += p.vy * dt;
      const f = floorAt(p.x, p.z, p.y, 0.6);
      p.y = clamp(p.y, f + 0.25, max(f + 0.25, -0.85 + sin(G.time * 1.7) * 0.06));
      if (up > 0 && p.y > -1 && IN.jumpHit) {
        p.vy = 8.5;
        p.y = 0.15;
        p.jumps = 0;
        p.wet = 0;
        IN.jumpHit = 0;
      }
      pushOut(p, 0.42, p.y + 0.2, p.y + 1.6);
      if (m > 0.1) p.yaw = turnTo(p.yaw, dir, ease(dt, 7));
      p.pose = 8;
      p.ph += dt * (2.6 + m * 5);
      p.amp = m;
      p.pitch = lerp(p.pitch || 0, m > 0.1 ? -1.15 - clamp(p.vy * 0.08, -0.4, 0.4) : -0.25, ease(dt, 5));
      p.roll = 0;
      p.ground = 0;
      if (p.y < -1.7 && random() < dt * 5)
        FXB.add(p.x, p.y + 1.6, p.z, (random() - 0.5) * 0.4, 1.8, (random() - 0.5) * 0.4, 0.1 + random() * 0.12, 1.6, '#bff4ff', 0);
      return;
    }
    if (p.wet) {
      p.wet = 0;
      p.pitch = 0;
    }
    p.pitch = lerp(p.pitch || 0, 0, ease(dt, 8));
    const g0 = p.ground,
      acc = p.ground ? 13 : p.glide ? 2.4 : 4.2;
    if (p.glide) {
      const s = 15 + G.up.glide * 3;
      p.gy = turnTo(p.gy, c.yaw - IN.x * 0.9, ease(dt, 1.7));
      const dv = clamp((c.pitch - 0.24) * 1.25 + max(0, IN.y) * 0.3 + (IN.sink ? 0.7 : 0), 0, 1),
        slow = IN.y < -0.2 ? 1 : 0,
        sp = s + dv * 13 - slow * 6;
      p.vx = lerp(p.vx, sin(p.gy) * sp, ease(dt, 1.8));
      p.vz = lerp(p.vz, cos(p.gy) * sp, ease(dt, 1.8));
      p.vy = lerp(p.vy, updraft(p) - (2.3 + dv * 13 - slow * 1.1), ease(dt, 2.4));
      p.pitch = lerp(p.pitch || 0, -0.35 - dv * 0.7, ease(dt, 4));
      p.roll = lerp(p.roll || 0, wrapA(p.yaw - (c.yaw - IN.x * 0.9)) * 0.8, ease(dt, 4));
      p.yaw = p.gy;
      p.pose = 3;
    } else {
      p.vx = lerp(p.vx, wx, ease(dt, acc));
      p.vz = lerp(p.vz, wz, ease(dt, acc));
      p.roll = lerp(p.roll || 0, 0, ease(dt, 8));
    }
    if (IN.jumpHit) {
      IN.jumpHit = 0;
      if (p.ground || p.air < 0.12) {
        p.vy = 9.6;
        p.ground = 0;
        p.jumps = 1;
        p.air = 0.2;
        sfx.tone(260, 520, 0, 0.12, 0.1, 'triangle');
        if (g0) dust(p.x, p.y, p.z, 5);
      } else if (p.climb) {
        p.vy = 8;
        p.vx = -pushed.x * 6;
        p.climb = 0;
      } else if (p.jumps < 2) {
        p.vy = 10.4;
        p.jumps = 2;
        jetPuff(p);
        sfx.hiss(500, 2400, 0, 0.22, 0.35, 0.8);
      } else {
        p.glide = p.glide ? 0 : 1;
        p.gy = p.yaw;
        if (p.glide) {
          p.vy = max(p.vy, -4);
          sfx.hiss(300, 900, 0, 0.3, 0.4, 0.6);
        }
      }
    }
    p.jet = 0;
    if (G.up.jet && IN.jump && !p.ground && p.jumps >= 2 && !p.glide && p.fuel > 0 && p.air > 0.3) {
      p.jet = 1;
      p.fuel -= dt / (1.6 + G.up.jet * 1.3);
      p.vy = lerp(p.vy, 9 + G.up.jet, ease(dt, 4));
      if (random() < dt * 40)
        FXB.add(p.x - sin(p.yaw) * 0.35, p.y + 0.6, p.z - cos(p.yaw) * 0.35, random() - 0.5, -6, random() - 0.5, 0.22, 0.35, '#ffb84a', 1);
    } else if (!p.glide) p.vy -= 24 * dt;
    p.vy = max(p.vy, -52);
    const nx = p.x + p.vx * dt,
      nz = p.z + p.vz * dt;
    p.x = nx;
    p.z = nz;
    p.y += p.vy * dt;
    const n = pushOut(p, 0.38, p.y + (p.ground ? 0.68 : 0.5), p.y + 1.75);
    // hands on the wall: push against it to climb
    const into = n && pushed.x * p.vx + pushed.z * p.vz < -1.2,
      wall = pushed.s;
    if (n) {
      const l = hypot(pushed.x, pushed.z) || 1,
        ux = pushed.x / l,
        uz = pushed.z / l,
        d = p.vx * ux + p.vz * uz;
      if (d < 0) {
        p.vx -= ux * d;
        p.vz -= uz * d;
      }
      if (into && m > 0.4 && wall && wall != 'land' && !p.glide) {
        const top = Array.isArray(wall) ? wall[5] : wall.y * 0.4 + 2;
        if (top > p.y + 0.7) {
          p.climb = 1;
          p.vy = max(p.vy > 6 ? p.vy : 0, (fast ? 8 : 5.4) + G.up.run * 0.4);
          p.ph += dt * 11;
          p.amp = 0.8;
          p.pose = 2;
          p.yaw = turnTo(p.yaw, atan2(-ux, -uz), ease(dt, 14));
          p.jumps = 1;
          p.air = 0.3;
          p.ground = 0;
          if (top - p.y < 1.5) {
            p.vy = 7.6;
            p.x -= ux * 0.02;
            p.z -= uz * 0.02;
            p.over = [-ux, -uz, 0.3];
          }
        } else p.climb = 0;
      } else p.climb = 0;
    } else p.climb = 0;
    if (p.over) {
      p.over[2] -= dt;
      if (!n) {
        p.x += p.over[0] * dt * 5;
        p.z += p.over[1] * dt * 5;
      }
      if (p.over[2] < 0) p.over = null;
    }
    const f = floorAt(p.x, p.z, p.y, p.ground ? 0.75 : 0.45),
      fk = flo.k;
    if (p.y < f && p.vy > 0) p.y = f;
    if ((p.y <= f + 0.001 && p.vy <= 0.01) || (p.ground && p.vy <= 0 && p.y - f < 0.62)) {
      const hard = -p.vy;
      if (!p.ground) {
        p.land = min(1, hard / 20);
        if (hard > 13) {
          dust(p.x, f, p.z, 12);
          sfx.hiss(240, 90, 0, 0.2, 0.5, 0.8);
          G.cam.shake = max(G.cam.shake, min(0.4, hard * 0.012));
          if (hard > 26 && !p.wet) {
            shockRing(p.x, f, p.z, 1);
          }
        } else if (hard > 5) sfx.hiss(420, 200, 0, 0.07, 0.3, 1);
        p.glide = 0;
        p.jumps = 0;
      }
      p.sy = p.sy == null ? f : p.sy;
      p.y = p.y < f ? (f - p.y > 0.5 ? lerp(p.y, f, ease(dt, 26)) : lerp(p.y, f, ease(dt, 20))) : lerp(p.y, f, ease(dt, 20));
      if (abs(p.y - f) < 0.02) p.y = f;
      p.vy = 0;
      p.ground = 1;
      p.air = 0;
      p.fuel = min(1, p.fuel + dt * 0.7);
    } else {
      p.ground = 0;
      p.air += dt;
    }
    p.land = max(0, (p.land || 0) - dt * 4);
    const v = hypot(p.vx, p.vz);
    if (p.ground) {
      p.amp = lerp(p.amp, clamp(v / 8, 0, 1.05), ease(dt, 12));
      const o = p.ph;
      p.ph += dt * (4 + v * 1.18) * (v > 0.4 ? 1 : 0);
      if (v > 1 && floor(o / PI) != floor(p.ph / PI)) {
        sfx.hiss(fk == 1 || fk == 2 ? 1500 : 700, 300, 0, 0.045, 0.1 + min(0.14, v * 0.01), 1.2);
        if (v > 10) dust(p.x, p.y, p.z, 1);
      }
      if (v > 0.6 && !G.build) p.yaw = turnTo(p.yaw, atan2(p.vx, p.vz), ease(dt, 13));
      if (offRoad(p.x, p.z) < 30 && p.y > 0.4) {
        p.safeT = (p.safeT || 0) + dt;
        if (p.safeT > 1) {
          p.safeT = 0;
          p.safe = [p.x, p.z];
        }
      }
    } else if (!p.climb) {
      p.amp = 0;
      p.pose = p.glide ? 3 : p.jet || (p.jumps == 2 && p.vy > 0) ? 15 : p.vy < -16 ? 12 : 10;
      if (p.pose == 10) p.pose = 15;
      if (v > 1 && !p.glide) p.yaw = turnTo(p.yaw, atan2(p.vx, p.vz), ease(dt, 6));
      if (p.pose == 12) {
        p.pitch = lerp(p.pitch, -1.2, ease(dt, 3));
      }
    }
    if (G.build && (IN.aim || m < 0.1)) p.yaw = turnTo(p.yaw, c.yaw, ease(dt, 10));
    if (p.ex > 0) p.pose = 9;
    if (p.wave > 0) {
      p.wave -= dt;
      p.pose = 4;
    }
    if (p.y < -60) backToRoad();
  }
  function backToRoad() {
    const p = G.p;
    p.x = p.safe[0];
    p.z = p.safe[1];
    p.y = hS(p.x, p.z) + 2;
    p.vx = p.vy = p.vz = 0;
    p.glide = 0;
    HOOK.on = 0;
  }
  const updraft = p => {
      for (const u of LIFTS) if (hypot(p.x - u[0], p.z - u[1]) < u[2] && p.y < u[3]) return 11;
      return 0;
    },
    LIFTS = [
      [170, 140, 26, 330],
      [DINO[0] + 90, DINO[1] - 60, 60, 300],
      [1720, -2560, 30, 170],
      [220, -1460, 24, 120]
    ]; // warm air that carries a glider up
  function throwHook() {
    if (HOOK.on || G.v || G.build) return;
    const c = cam4,
      d = _cc;
    c.getWorldDirection(d);
    const o = c.position,
      far = 62 + G.up.hook * 22;
    if (
      rayAt(o.x, o.y, o.z, d.x, d.y, d.z, far + G.cam.d) < far + G.cam.d &&
      hitR.k &&
      hypot(hitR.x - G.p.x, hitR.y - G.p.y, hitR.z - G.p.z) > 4
    ) {
      let y = hitR.y;
      if (hitR.k == 2 && hitR.ny == 0) {
        const top = hitR.s[5];
        if (top - y < 9 && top - G.p.y < far) y = top + 0.4;
      }
      Object.assign(HOOK, { on: 1, x: hitR.x + hitR.nx * 0.4, y, z: hitR.z + hitR.nz * 0.4, t: 0 });
      G.p.glide = 0;
      G.p.climb = 0;
      sfx.hiss(1800, 5200, 0, 0.16, 0.3, 3);
      sfx.tone(900, 1500, 0.02, 0.12, 0.1, 'square');
      mark4('hook');
    } else {
      sfx.tone(300, 220, 0, 0.1, 0.1, 'square');
      hint4('Nothing to hold on to there. Look at a wall or a roof.');
    }
  }

  /* ----- the camera ----- */
  const eye4 = new THREE.Vector3(),
    tgt4 = new THREE.Vector3(),
    _w1 = new THREE.Vector3();
  function cameraStep(dt) {
    const c = G.cam,
      p = G.p,
      v = G.v,
      lx = IN.lx,
      ly = IN.ly;
    IN.lx = IN.ly = 0;
    if (G.shot) return shotStep(dt);
    c.still = lx || ly ? 0 : c.still + dt;
    c.yaw -= lx;
    c.pitch = clamp(c.pitch + ly, v && CARS[v.n].air ? -1.1 : -1.25, 1.35);
    const tall = vw < vh;
    if (v) {
      const S1 = CARS[v.n],
        sp = hypot(v.vx, v.vz),
        back = sp > 4 && !S1.air ? atan2(v.vx, v.vz) : v.yaw,
        rev = !S1.air && v.f < -2,
        aim = rev ? v.yaw : turnTo(v.yaw, back, S1.k == 'boat' ? 0.3 : 0.5);
      if (c.still > 0.7) {
        c.yaw = turnTo(c.yaw, aim, ease(dt, sp > 2 ? 3.4 : 1));
        c.pitch = lerp(c.pitch, S1.air ? 0.16 : 0.15, ease(dt, 1.4));
      }
      c.want = (S1.cam || 7) * (tall ? 1.12 : 1) * c.zoom;
    } else {
      if (c.still > 1.6 && hypot(p.vx, p.vz) > 3 && IN.y > 0.3 && abs(IN.x) > 0.1) c.yaw -= IN.x * dt * 0.7;
      c.want = (G.build ? (BB.stamp ? 11 : 6.4) : p.glide ? 8.5 : p.wet ? 6 : 5) * (tall ? 1.15 : 1) * c.zoom;
    }
    c.d = lerp(c.d, c.want, ease(dt, 4));
    const sp = v ? hypot(v.vx, v.vy || 0, v.vz) : hypot(p.vx, p.vy, p.vz);
    c.fov = lerp(c.fov, (tall ? 70 : 60) + min(22, max(0, sp - (v ? 10 : 9)) * 0.42) + (v && v.boost > 0 ? 8 : 0), ease(dt, 3));
    const S1 = v && CARS[v.n];
    if (v) tgt4.set(v.x, v.y + (S1.eye || 1.5), v.z);
    else tgt4.set(p.x, p.y + (p.wet ? 1.3 : 1.72), p.z);
    const cy = cos(c.yaw),
      sy = sin(c.yaw),
      cp = cos(c.pitch),
      sp4 = sin(c.pitch);
    if (!v && !p.wet) {
      const side = G.build ? 0.9 : 0.42;
      tgt4.x -= cy * side;
      tgt4.z += sy * side;
    }
    if (c.fpv) {
      if (v) {
        const q = S1.fp || [0, 1.4, 0.3],
          w = seatAt(v, q[0], q[1], q[2]);
        eye4.copy(w);
      } else {
        eye4.set(p.x + sin(p.yaw) * 0.14, p.y + (p.wet ? 1.2 : 1.76), p.z + cos(p.yaw) * 0.14);
      }
      cam4.position.copy(eye4);
      _w1.set(sy * cp, -sp4, cy * cp).add(eye4);
      cam4.up.set(0, 1, 0);
      if (v) {
        const r = v.roll * 0.5;
        cam4.up.set(-cos(v.yaw) * sin(r), cos(r), sin(v.yaw) * sin(r));
      }
      cam4.lookAt(_w1);
      cam4.near = 0.12;
      cam4.fov = c.fov + 10;
      return;
    }
    const dx = -sy * cp,
      dy = sp4,
      dz = -cy * cp;
    let d = c.d;
    if (rayAt(tgt4.x, tgt4.y, tgt4.z, dx, dy, dz, d, 0.3) < d) d = max(0.5, hitR.d - 0.12);
    c.hit = d < c.hit ? d : lerp(c.hit, d, ease(dt, 5));
    d = min(d, c.hit);
    eye4.set(tgt4.x + dx * d, tgt4.y + dy * d, tgt4.z + dz * d);
    const g = colTop(eye4.x, eye4.z) + 0.35;
    if (eye4.y < g && eye4.y > g - 6) eye4.y = g;
    if (!p.wet && hS(eye4.x, eye4.z) < -1 && eye4.y < 0.5 && tgt4.y > 0.4) eye4.y = 0.5;
    if (c.shake > 0) {
      c.shake = max(0, c.shake - dt * 1.4);
      const s = c.shake * c.shake * 1.6;
      eye4.x += sin(G.time * 47) * s;
      eye4.y += sin(G.time * 59) * s;
      eye4.z += sin(G.time * 53) * s;
    }
    if (sp > 40 && !CALM) {
      const s = (sp - 40) * 0.0009;
      eye4.y += sin(G.time * 31) * s;
    }
    cam4.position.copy(eye4);
    cam4.up.set(0, 1, 0);
    _w1.set(tgt4.x + sy * cp * 3, tgt4.y - sp4 * 3, tgt4.z + cy * cp * 3);
    cam4.lookAt(_w1);
    cam4.near = 0.3;
    cam4.fov = c.fov;
  }
  /* a prepared camera flight: list of [x, y, z, tx, ty, tz, seconds] */
  function shotStep(dt) {
    const s = G.shot;
    s.t += dt;
    let i = 0,
      t = s.t;
    while (i < s.P.length - 2 && t > s.P[i][6]) {
      t -= s.P[i][6];
      i++;
    }
    const a = s.P[i],
      b = s.P[i + 1],
      k = smooth(clamp(t / a[6], 0, 1));
    cam4.up.set(0, 1, 0);
    cam4.position.set(lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k));
    _w1.set(lerp(a[3], b[3], k), lerp(a[4], b[4], k), lerp(a[5], b[5], k));
    cam4.lookAt(_w1);
    cam4.fov = vw < vh ? 72 : 56;
    cam4.near = 0.3;
    if (i == s.P.length - 2 && t >= a[6]) {
      const f = s.f;
      G.shot = null;
      G.cam.hit = 1;
      if (f) f();
    }
  }
