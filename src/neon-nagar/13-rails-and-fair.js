  /* ----- Rails and funfair: the sky train you can drive, a roller coaster, the big wheel, the drop tower; flying cars, birds and fish ----- */
  const MY = 15.2,
    LOOPR = 38,
    ML = { P: [], S: [0], len: 0, stops: [], trains: [] }; // the sky train runs over four wide streets
  function makeLoop() {
    const x0 = AX[2],
      x1 = AX[12],
      z0 = SZ[2],
      z1 = SZ[12],
      r = LOOPR,
      L = [];
    const line = (ax, az, bx, bz) => {
        const n = round(hypot(bx - ax, bz - az) / 8);
        for (let i = 0; i < n; i++) L.push([lerp(ax, bx, i / n), lerp(az, bz, i / n)]);
      },
      arc = (cx1, cz1, a0) => {
        for (let i = 0; i < 9; i++) {
          const a = a0 + ((i / 9) * PI) / 2;
          L.push([cx1 + cos(a) * r, cz1 + sin(a) * r]);
        }
      };
    line(x0 + r, z0, x1 - r, z0);
    arc(x1 - r, z0 + r, -PI / 2);
    line(x1, z0 + r, x1, z1 - r);
    arc(x1 - r, z1 - r, 0);
    line(x1 - r, z1, x0 + r, z1);
    arc(x0 + r, z1 - r, PI / 2);
    line(x0, z1 - r, x0, z0 + r);
    arc(x0 + r, z0 + r, PI);
    L.push(L[0]);
    ML.P = L;
    for (let i = 1; i < L.length; i++) ML.S.push((ML.len += hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])));
    const q = new Lot(rng(8)),
      n4 = '#19e3ff';
    for (let i = 1; i < L.length; i++) {
      const a = L[i - 1],
        b = L[i],
        l = hypot(b[0] - a[0], b[1] - a[1]),
        yaw = atan2(-(b[1] - a[1]), b[0] - a[0]),
        mx = (a[0] + b[0]) / 2,
        mz = (a[1] + b[1]) / 2;
      q.box(mx, MY - 1.7, mz, l + 0.3, 1.3, 1.5, ST.plain, '#c9ced9', '#fff', { yaw });
      for (const s of [-1, 1])
        q.box(mx + sin(yaw) * s * 0.8, MY - 1.2, mz + cos(yaw) * s * 0.8, l + 0.1, 0.16, 0.1, ST.neon, s > 0 ? n4 : '#ff2e88', '#fff', {
          yaw,
          p: 80
        });
    }
    for (let s = 20; s < ML.len; s += 40) {
      const p = loopAt(s);
      if (abs(p.x - 0) < 1e9 && (abs(p.z - 80) < 14 || CN.flat().some(n => hypot(NODE[n].x - p.x, NODE[n].z - p.z) < 15))) continue;
      q.box(p.x, 3, p.z, 1.5, MY - 4.6, 1.5, ST.tech, '#59617d', n4, { yaw: 0 });
      q.wall(p.x, p.z, 1.5, 1.5, 3, MY - 1.6);
      q.box(p.x, MY - 2.3, p.z, abs(cos(p.yaw)) > 0.7 ? 3.4 : 1.8, 0.7, abs(cos(p.yaw)) > 0.7 ? 1.8 : 3.4, ST.plain, '#8a92a2');
    }
    for (const [x, z, n] of [
      [AX[4] + 60, z0, 'North'],
      [AX[9] + 60, z0, 'Kite Street'],
      [x1, SZ[5] + 60, 'Bay Side'],
      [x1, SZ[9] + 60, 'East Gate'],
      [AX[10] + 60, z1, 'Lab'],
      [AX[5] + 60, z1, 'Bazaar'],
      [x0, SZ[9] + 60, 'West End'],
      [x0, SZ[4] + 60, 'Stadium']
    ]) {
      let b = 0,
        d = 1e9;
      for (let s = 0; s < ML.len; s += 4) {
        const p = loopAt(s),
          e = hypot(p.x - x, p.z - z);
        if (e < d) {
          d = e;
          b = s;
        }
      }
      const p = { ...loopAt(b) },
        along = abs(cos(p.yaw)) > 0.7,
        c = pickR(q.r, NEONS);
      for (const s of [-1, 1]) {
        const px = p.x + (along ? s * 3.4 : 0),
          pz = p.z + (along ? 0 : s * 3.4),
          w = along ? 3 : 44,
          h = along ? 44 : 3;
        q.box(px, MY - 1, pz, w, 0.5, h, ST.pave, '#c9cdd8', c, { q: 200, solid: 1 });
        q.box(px, MY + 4.4, pz, along ? 3.6 : 46, 0.3, along ? 46 : 3.6, ST.plain, '#2b3048');
        q.box(
          px + (along ? s * 1.5 : 0),
          MY - 0.5,
          pz + (along ? 0 : s * 1.5),
          along ? 0.12 : 44,
          1.3,
          along ? 44 : 0.12,
          ST.glass,
          '#2a7f9f',
          c
        );
        for (let i = -2; i < 3; i++)
          q.box(px + (along ? s * 1.2 : i * 9), MY - 0.5, pz + (along ? i * 9 : s * 1.2), 0.3, 5, 0.3, ST.neon, c, c, { p: 60 });
      }
      q.box(p.x, MY + 5, p.z, along ? 0.5 : 14, 3.5, along ? 14 : 0.5, ST.sign, c, c, { p: 27 });
      q.light(p.x, p.z, c, 30, 0.8);
      ML.stops.push({ x: p.x, z: p.z, s: b, n, c, along });
    }
    drawLot(q);
    const LMP = q.lamp;
    EXTRAL.push(...LMP);
    for (let i = 0; i < 3; i++)
      ML.trains.push({ s: (ML.len / 3) * i, v: 14, wait: 0, c: rgb8(['#ff2e88', '#19b5c8', '#ffb02a'][i]), n: 0 });
  }
  const EXTRAL = [],
    drawLot = L => {
      for (const sh in L.S) {
        const m = meshOf(sh, L.S[sh].F, L.S[sh].K, BMAT[sh], BDEP[sh]);
        m.frustumCulled = false;
        S4.add(m);
      }
      for (const s of L.solid) addSolid(s);
      for (const r of L.ramps) addRamp(r);
    };
  const lp = { x: 0, z: 0, yaw: 0 };
  function loopAt(s) {
    const S1 = ML.S;
    s = ((s % ML.len) + ML.len) % ML.len;
    let a = 0,
      b = S1.length - 1;
    while (b - a > 1) {
      const m = (a + b) >> 1;
      if (S1[m] <= s) a = m;
      else b = m;
    }
    const t = (s - S1[a]) / (S1[a + 1] - S1[a] || 1),
      p = ML.P[a],
      q = ML.P[a + 1];
    lp.x = lerp(p[0], q[0], t);
    lp.z = lerp(p[1], q[1], t);
    lp.yaw = atan2(q[0] - p[0], q[1] - p[1]);
    return lp;
  }
  const TLEN = 12.9;
  function skyTrains(dt) {
    for (const t of ML.trains) {
      const you = G.rail && G.rail.t == t;
      let next = 1e9,
        st = null;
      for (const s of ML.stops) {
        const d = (((s.s + 24 - t.s) % ML.len) + ML.len) % ML.len;
        if (d < next) {
          next = d;
          st = s;
        }
      }
      if (you && G.rail.drive) {
        const r = G.rail;
        t.v = clamp(t.v + (IN.y > 0.1 ? 7 : IN.y < -0.1 ? -15 : -1.2) * dt, 0, 38 + (IN.run || IN.nitro ? 12 : 0));
        if (t.v < 0.4) {
          let best = 99,
            bs = null;
          for (const s of ML.stops) {
            const d = abs(((((s.s + 24 - t.s + ML.len / 2) % ML.len) + ML.len) % ML.len) - ML.len / 2);
            if (d < best) {
              best = d;
              bs = s;
            }
          }
          if (best < 12 && r.last != bs) {
            r.last = bs;
            const c = round(30 - best * 2);
            earn4(c, best < 2.5 ? 'Perfect stop at ' + bs.n : 'Stop at ' + bs.n);
            sfx.bell();
            event4('station', best);
          }
        }
      } else if (t.wait > 0) {
        t.wait -= dt;
        t.v = 0;
      } else {
        const want = next < 4 ? 0 : min(19, 3 + next * 0.34);
        t.v += clamp(want - t.v, -9 * dt, 4 * dt);
        if (next < 1.2 && t.v < 4 && t.done != st) {
          t.wait = 5;
          t.done = st;
          if (hypot(st.x - G.p.x, st.z - G.p.z) < 90) sfx.bell();
        }
        if (next > 60) t.done = null;
      }
      t.s = (t.s + t.v * dt) % ML.len;
      const p0 = loopAt(t.s),
        d0 = hypot(p0.x - cam4.position.x, p0.z - cam4.position.z);
      if (d0 > 420) continue;
      for (let i = 0; i < 5; i++) {
        const p = loopAt(t.s - i * TLEN - 6),
          A = { x: p.x, y: MY - 0.3, z: p.z, yaw: p.yaw, A: t.c, B: rgb8(i % 2 ? '#fff' : '#ffd93a'), glow: 1 };
        show4('metro', A);
      }
      const q = loopAt(t.s + 1.5);
      show4('mnose', { x: q.x, y: MY - 0.3, z: q.z, yaw: q.yaw, A: t.c, B: rgb8('#fff'), glow: 1 });
      const e = loopAt(t.s - 5 * TLEN - 1.6);
      show4('mnose', { x: e.x, y: MY - 0.3, z: e.z, yaw: e.yaw + PI, A: t.c, B: rgb8('#fff'), glow: 0 });
      if (V.uNite.value > 0.3) FLT.put(q.x + sin(q.yaw) * 9, 3.4, q.z + cos(q.yaw) * 9, q.yaw, 3, 9, 1, 1, 0.95, 0.7, 0.25);
    }
  }
  /* the roller coaster of Loopland */
  const RC = { F: [], len: 0, s: 0, v: 0, x: 250, z: -1690, y: 4 };
  function makeCoaster() {
    const K = [],
      add = (x, y, z, b = 0) => K.push([x, y, z, b]); // big hill, drop, loop, bends, screw, home
    add(-60, 3, 40);
    add(-60, 3, 10);
    add(-60, 4, -14);
    add(-60, 20, -50);
    add(-60, 41, -88);
    add(-50, 48, -108, 0.2);
    add(-30, 46, -114, 0.5);
    add(-14, 32, -104, 0.5);
    add(-8, 12, -84, 0.2);
    add(-8, 4, -60);
    add(-8, 3, -40);
    const loop = [];
    const lx = -8,
      lz = -14,
      r = 13;
    for (let i = 0; i <= 16; i++) {
      const a = (i / 16) * 2 * PI;
      loop.push([lx + (i / 16) * 5, 3 + r - cos(a) * r, lz + sin(a) * r * 0.94]);
    }
    K.push(...loop.map(p => [...p, 'L']));
    add(-3, 4, 14);
    add(0, 9, 44, -0.3);
    add(14, 17, 66, -0.9);
    add(38, 20, 70, -1);
    add(56, 16, 52, -1);
    add(58, 8, 26, -0.5);
    add(56, 3.4, 4);
    add(56, 6, -20);
    add(56, 15, -44);
    add(56, 17, -60);
    add(52, 9, -84, 0.5);
    add(40, 4, -98, 0.9);
    add(22, 5, -96, 0.9);
    add(16, 9, -74, 0.4);
    add(20, 13, -50);
    add(24, 8, -30);
    add(26, 3.4, -10);
    add(26, 8, 12);
    add(24, 10, 32, 0.5);
    add(8, 9, 88, 0.8);
    add(-14, 7, 104, 0.9);
    add(-40, 5, 100, 0.8);
    add(-56, 3.4, 78, 0.5);
    add(-60, 3, 58);
    const n = K.length,
      P = [];
    for (let i = 0; i < n; i++) {
      const a = K[(i - 1 + n) % n],
        b = K[i],
        c = K[(i + 1) % n],
        d = K[(i + 2) % n],
        l = hypot(c[0] - b[0], c[1] - b[1], c[2] - b[2]),
        m = max(2, round(l / 1.6));
      for (let j = 0; j < m; j++) {
        const t = j / m,
          u = t * t,
          v = u * t,
          f = q =>
            0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * v),
          bk = q => (q[3] == 'L' ? 0 : q[3] || 0);
        P.push({ p: new THREE.Vector3(f(0), f(1), f(2)), b: lerp(bk(b), bk(c), t), L: b[3] == 'L' && c[3] == 'L' });
      }
    }
    const M2 = P.length,
      up = new THREE.Vector3(),
      T = new THREE.Vector3();
    for (let i = 0; i < M2; i++) {
      const a = P[(i - 1 + M2) % M2].p,
        b = P[(i + 1) % M2].p;
      T.subVectors(b, a).normalize();
      P[i].t = T.clone();
      if (P[i].L) up.set(lx + 2.5 - P[i].p.x, 3 + r - P[i].p.y, lz - P[i].p.z);
      else {
        up.set(0, 1, 0);
        const R1 = new THREE.Vector3().crossVectors(T, up).normalize();
        up.addScaledVector(R1, P[i].b);
      }
      up.addScaledVector(T, -up.dot(T)).normalize();
      P[i].u = up.clone();
    }
    for (let q = 0; q < 6; q++)
      for (let i = 0; i < M2; i++) {
        const a = P[(i - 1 + M2) % M2].u,
          b = P[(i + 1) % M2].u;
        P[i].u.multiplyScalar(2).add(a).add(b);
        P[i].u.addScaledVector(P[i].t, -P[i].u.dot(P[i].t)).normalize();
      }
    let s = 0;
    for (let i = 0; i < M2; i++) {
      P[i].s = s;
      s += P[i].p.distanceTo(P[(i + 1) % M2].p);
      P[i].r = new THREE.Vector3().crossVectors(P[i].u, P[i].t).normalize();
    }
    RC.F = P;
    RC.len = s;
    BUILD.track4 = q =>
      q.part('body', [0, 0, 0], k => {
        const at4 = (f, a, b) => [f.p.x + f.r.x * a + f.u.x * b, f.p.y + f.r.y * a + f.u.y * b, f.p.z + f.r.z * a + f.u.z * b],
          ring = [...P, P[0]];
        for (const a of [-0.7, 0.7])
          for (let i = 0; i < ring.length; i += 60)
            k.on('A', () =>
              k.pipe(
                ring.slice(i, i + 61).map(f => at4(f, a, 0)),
                0.13,
                'white',
                6
              )
            );
        for (let i = 0; i < ring.length; i += 60)
          k.pipe(
            ring.slice(i, i + 61).map(f => at4(f, 0, -0.75)),
            0.26,
            '#2b3048',
            7
          );
        for (let i = 0; i < M2; i += 2) {
          const f = P[i];
          k.rod(at4(f, -0.7, 0), at4(f, 0, -0.7), 0.06, '#dfe4ee', 4);
          k.rod(at4(f, 0.7, 0), at4(f, 0, -0.7), 0.06, '#dfe4ee', 4);
          if (i % 6 == 0) k.on('GB', () => k.box(0.2, 0.2, 0.2, ...at4(f, 0, -1.1), 'white', 0.03));
        }
        for (let i = 0; i < M2; i += 9) {
          const f = P[i];
          if (f.L || f.u.y < 0.5 || f.p.y < 5) continue;
          let hit = 0;
          for (const g of P) if (g != f && g.p.y < f.p.y - 2.4 && hypot(g.p.x - f.p.x, g.p.z - f.p.z) < 2) hit = 1;
          if (!hit) k.rod([f.p.x, -1, f.p.z], [f.p.x, f.p.y - 1, f.p.z], 0.3, '#fff8ee', 7);
        }
      });
  }
  const rcq = { p: new THREE.Vector3(), t: new THREE.Vector3(), u: new THREE.Vector3(), r: new THREE.Vector3() };
  function rcAt(s) {
    const P = RC.F,
      n = P.length;
    s = ((s % RC.len) + RC.len) % RC.len;
    let a = 0,
      b = n;
    while (b - a > 1) {
      const m = (a + b) >> 1;
      if (P[m].s <= s) a = m;
      else b = m;
    }
    const f = P[a],
      g = P[(a + 1) % n],
      t = (s - f.s) / ((a + 1 < n ? g.s : RC.len) - f.s || 1);
    rcq.p.lerpVectors(f.p, g.p, t);
    rcq.t.lerpVectors(f.t, g.t, t).normalize();
    rcq.u.lerpVectors(f.u, g.u, t).normalize();
    rcq.p.x += RC.x;
    rcq.p.y += RC.y;
    rcq.p.z += RC.z;
    return rcq;
  }
  const eulerOf = (t, u) => {
    const yaw = atan2(t.x, t.z),
      pitch = Math.asin(clamp(t.y, -1, 1)),
      c = cos(yaw),
      s = sin(yaw),
      rx = -c,
      rz = s,
      ux = -s * sin(pitch),
      uy = cos(pitch),
      uz = -c * sin(pitch);
    return [yaw, pitch, atan2(u.x * rx + u.z * rz, u.x * ux + u.y * uy + u.z * uz)];
  }; // yaw, pitch and roll of something that points along t with its top at u
  function coasterStep(dt) {
    const you = G.rail && G.rail.k == 'coaster',
      q = rcAt(RC.s),
      h = q.p.y - RC.y,
      st = RC.s < 26 || RC.s > RC.len - 8;
    const lift = RC.s > 26 && RC.s < 112;
    if (RC.wait > 0) {
      RC.wait -= dt;
      RC.v = 0;
    } else {
      let a = -q.t.y * 9.8 * 1.5 - RC.v * 0.012;
      RC.v += a * dt;
      if (lift) RC.v = max(RC.v, 9);
      RC.v = clamp(RC.v, 8, 38);
      if (st) RC.v = lerp(RC.v, 7, ease(dt, 1.4));
      if (you && IN.y > 0.2) RC.v += dt * 2.4;
    }
    const o = RC.s;
    RC.s += RC.v * dt;
    if (RC.s >= RC.len) {
      RC.s -= RC.len;
      RC.wait = 5;
      if (you) {
        earn4(40, 'Roller coaster');
        event4('coaster');
        sfx.cheer();
      }
    }
    if (you && floor(o / 60) != floor(RC.s / 60) && RC.v > 17) sfx.wee();
    const D = hypot(RC.x - cam4.position.x, RC.z - cam4.position.z);
    if (D > 900) return;
    show4('track4', { x: RC.x, y: RC.y, z: RC.z, A: rgb8('#ff2e88'), B: rgb8('#ffd93a') });
    if (D > 420) return;
    for (let i = 0; i < 5; i++) {
      const f = rcAt(RC.s - i * 2.9),
        [yaw, pitch, roll] = eulerOf(f.t, f.u),
        v = {
          n: 'loopcar',
          x: f.p.x + f.u.x * 0.1,
          y: f.p.y + f.u.y * 0.1,
          z: f.p.z + f.u.z * 0.1,
          yaw,
          pitch,
          roll,
          A: rgb8(['#ff7a1f', '#19b5ff', '#ffd22e', '#3dbb5a', '#9a6bff'][i]),
          B: rgb8('#fff')
        };
      show4('loopcar', v);
      for (const [z, x] of [
        [0.3, 0.34],
        [0.3, -0.34],
        [-0.72, 0.34],
        [-0.72, -0.34]
      ]) {
        if (i == 0 && z > 0 && x > 0 && you) continue;
        if (((i * 7 + z * 10 + x * 9) | 0) % 3 == 0) continue;
        const w = seatAt(v, x, 0.02, z);
        show4('p' + (abs((i * 5 + x * 10 + z * 7) | 0) % 9), {
          x: w.x,
          y: w.y,
          z: w.z,
          yaw,
          pitch,
          roll,
          pose: RC.v > 16 ? 16 : 1,
          s: 0.82,
          A: rgb8(NEONS[(i + (x > 0 ? 1 : 4)) % 8]),
          B: rgb8('#2b3048')
        });
      }
    }
  }
  /* wheel on the pier, wheel and tower and merry-go-round in Loopland */
  const FAIR = {
    wheels: [
      [2428, 3.6, 150, PI / 2, '#ff2e88', '#19e3ff'],
      [70, 4, -1690, 0.5, '#ffd93a', '#ff2e88']
    ],
    drop: [330, 4, -1390, 46],
    carou: [150, 4.1, -1480],
    ship: [360, 4, -1480]
  };
  function wheelSeat(w, i) {
    const [x, y, z, yaw] = w,
      a = G.time * 0.11 + (i / 16) * 2 * PI,
      u = cos(a) * 20,
      h = 24 + sin(a) * 20;
    return { x: x + cos(yaw) * u, y: y + h, z: z - sin(yaw) * u, yaw };
  }
  const dropY = () => {
    const t = G.time % 17;
    return t < 9
      ? smooth(t / 9)
      : t < 11.4
        ? 1
        : t < 13.2
          ? max(0, 1 - ((t - 11.4) / 1.55) ** 2) + (t > 12.9 ? abs(sin((t - 12.9) * 9)) * 0.03 : 0)
          : 0;
  };
  function fairStep() {
    const cx1 = cam4.position.x,
      cz1 = cam4.position.z;
    FAIR.wheels.forEach((w, q) => {
      if (hypot(w[0] - cx1, w[2] - cz1) > 1300) return;
      show4('wheel4', { x: w[0], y: w[1], z: w[2], yaw: w[3], spin: G.time * 0.11, A: rgb8(w[4]), B: rgb8(w[5]) });
      if (hypot(w[0] - cx1, w[2] - cz1) < 600)
        for (let i = 0; i < 16; i++) {
          const s = wheelSeat(w, i);
          show4('cabin4', { ...s, A: rgb8(NEONS[i % 8]), B: rgb8('#fff') });
        }
    });
    const [dx, dy, dz, H] = FAIR.drop,
      D = hypot(dx - cx1, dz - cz1);
    if (D < 700) {
      const h = dropY() * (H - 4);
      show4('drop4', { x: dx, y: dy + 1 + h, z: dz, A: rgb8('#ff2e88') });
      if (D < 200)
        for (let i = 0; i < 12; i++) {
          if (i % 3 == 1 || (G.rail && G.rail.k == 'drop' && i == 0)) continue;
          const a = (i * PI) / 6;
          show4('p' + (i % 9), {
            x: dx + cos(a) * 2.5,
            y: dy + 1 + h + 0.62,
            z: dz + sin(a) * 2.5,
            yaw: PI / 2 - a,
            pose: G.time % 17 > 10 && G.time % 17 < 13 ? 16 : 1,
            s: 0.8,
            A: rgb8(NEONS[i % 8]),
            B: rgb8('#2b3048')
          });
        }
      const [cx2, cy2, cz2] = FAIR.carou,
        r = G.time * 0.55;
      show4('carou', { x: cx2, y: cy2, z: cz2, yaw: -r });
      for (let i = 0; i < 8; i++) {
        const a = (i * PI) / 4 + r;
        show4(['horse', 'zebra', 'tiger', 'ostrich'][i % 4], {
          x: cx2 + cos(a) * 5.2,
          y: cy2 + 0.8 + sin(G.time * 2.4 + i * 2) * 0.34,
          z: cz2 + sin(a) * 5.2,
          yaw: -a,
          s: 0.72,
          amp: 0.35,
          ph: G.time * 3 + i,
          A: rgb8(NEONS[i % 8]),
          B: rgb8('#fff')
        });
      }
    }
  }
  /* sitting in one of them: the camera is yours, the way is the machine's */
  function boardRail(k, o = {}) {
    if (G.v || G.rail) return;
    G.rail = { k, t0: G.time, ...o };
    G.build = 0;
    HOOK.on = 0;
    G.p.glide = 0;
    G.cam.yaw = o.yaw || 0;
    G.cam.pitch = 0.05;
    G.cam.still = 9;
    if (k == 'coaster') {
      RC.s = 20;
      RC.wait = 1.5;
      RC.v = 0;
    }
    if (k == 'wheel') {
      let b = 0,
        d = 1e9;
      for (let i = 0; i < 16; i++) {
        const s = wheelSeat(FAIR.wheels[o.w], i);
        if (s.y < d) {
          d = s.y;
          b = i;
        }
      }
      G.rail.i = b;
    }
    hush4();
    banner4(
      { train: 'Sky train', coaster: 'Loopland Express', wheel: 'Big wheel', drop: 'Drop tower', carou: 'Merry-go-round' }[k],
      k == 'train' ? 'You are the driver' : 'Drag to look around'
    );
  }
  function leaveRail() {
    const r = G.rail,
      p = G.p;
    if (!r) return;
    G.rail = null;
    p.vx = p.vz = 0;
    p.vy = 0;
    p.ground = 0;
    if (r.k == 'train') {
      const f = loopAt(r.t.s);
      let b = null,
        d = 40;
      for (const s of ML.stops) {
        const q = hypot(s.x - f.x, s.z - f.z);
        if (q < d) {
          d = q;
          b = s;
        }
      }
      if (b) {
        p.x = b.x + (b.along ? 3.4 : 0);
        p.z = b.z + (b.along ? 0 : 3.4);
        p.y = MY - 0.4;
      } else {
        p.x = f.x;
        p.z = f.z;
        p.y = MY + 3;
        p.vy = 4;
      }
    } else {
      const q =
        { coaster: [205, 4.4, -1640], drop: [330, 4.4, -1380], carou: [150, 4.4, -1468] }[r.k] ||
        (r.w ? [70, 4.6, -1676] : [2400, 3.8, 150]);
      p.x = q[0];
      p.y = q[1];
      p.z = q[2];
    }
    G.cam.still = 1;
    G.cam.hit = 1;
    hush4();
  }
  function railCamera(dt) {
    const r = G.rail,
      c = G.cam;
    c.still = IN.lx || IN.ly ? 0 : c.still + dt;
    c.yaw -= IN.lx;
    c.pitch = clamp(c.pitch + IN.ly, -1.2, 1.2);
    IN.lx = IN.ly = 0;
    if (c.still > 2.4 && r.k != 'wheel') {
      c.yaw = lerp(c.yaw, round(c.yaw / 2 / PI) * 2 * PI, ease(dt, 1.6));
      c.pitch = lerp(c.pitch, 0.02, ease(dt, 1.6));
    }
    const p = G.p;
    let x,
      y,
      z,
      yaw = 0,
      up = null,
      fw = null;
    if (r.k == 'coaster') {
      const f = rcAt(RC.s);
      x = f.p.x + f.u.x * 1.75;
      y = f.p.y + f.u.y * 1.75;
      z = f.p.z + f.u.z * 1.75;
      up = f.u;
      fw = f.t;
    } else if (r.k == 'train') {
      const f = loopAt(r.t.s + (r.out ? 1 : 9.4));
      yaw = f.yaw;
      x = f.x;
      z = f.z;
      y = MY + 2.3;
      if (r.out) {
        const e = loopAt(r.t.s - 34);
        x = e.x;
        z = e.z;
        y = MY + 12;
      }
    } else if (r.k == 'wheel') {
      const s = wheelSeat(FAIR.wheels[r.w], r.i);
      x = s.x;
      y = s.y - 0.9;
      z = s.z;
      yaw = s.yaw + PI;
    } else if (r.k == 'drop') {
      x = FAIR.drop[0] + 2.7;
      y = FAIR.drop[1] + 2.4 + dropY() * (FAIR.drop[3] - 4);
      z = FAIR.drop[2];
      yaw = PI / 2;
    } else {
      const a = G.time * 0.55 + PI * 0.125;
      x = FAIR.carou[0] + cos(a) * 5.2;
      z = FAIR.carou[2] + sin(a) * 5.2;
      y = FAIR.carou[1] + 2.6 + sin(G.time * 2.4) * 0.3;
      yaw = -a;
    }
    p.x = x;
    p.y = y - 1.5;
    p.z = z;
    p.vx = p.vy = p.vz = 0;
    cam4.position.set(x, y, z);
    cam4.near = 0.12;
    cam4.fov = (vw < vh ? 80 : 68) + (r.k == 'coaster' ? min(16, RC.v * 0.45) : r.k == 'train' ? r.t.v * 0.3 : 0);
    if (fw) {
      const q = rcq.r.crossVectors(fw, up).normalize(),
        cy = cos(-c.yaw),
        sy = sin(-c.yaw);
      _w1
        .copy(fw)
        .multiplyScalar(cy)
        .addScaledVector(q, sy)
        .multiplyScalar(cos(c.pitch))
        .addScaledVector(up, -sin(c.pitch))
        .add(cam4.position);
      cam4.up.copy(up);
      cam4.lookAt(_w1);
    } else {
      const a = yaw + c.yaw;
      _w1.set(x + sin(a) * cos(c.pitch), y - sin(c.pitch), z + cos(a) * cos(c.pitch));
      cam4.up.set(0, 1, 0);
      cam4.lookAt(_w1);
    }
  }
  /* flying cars above the streets, birds, fish */
  const AIRL = Array.from({ length: SMALL ? 16 : 46 }, (_, i) => {
    const r = rng(i * 17 + 5),
      ax = i & 1;
    return {
      ax,
      at: ax ? AX[1 + ((r() * 13) | 0)] : SZ[1 + ((r() * 16) | 0)],
      h: 34 + ((r() * 5) | 0) * 11 + (ax ? 5 : 0),
      v: (18 + r() * 16) * (r() < 0.5 ? -1 : 1),
      o: r() * 2600,
      A: rgb8(pickR(r, CARCOL)),
      B: rgb8(pickR(r, NEONS))
    };
  });
  function airStep() {
    const cx1 = cam4.position.x,
      cz1 = cam4.position.z;
    if (hypot(cx1 - 90, cz1 - 150) > 1900) return;
    for (const c of AIRL) {
      const s = ((((G.time * c.v + c.o) % 2700) + 2700) % 2700) - 1200,
        x = c.ax ? c.at + Math.sign(c.v) * 3 : s,
        z = c.ax ? s + 150 : c.at + Math.sign(c.v) * 3;
      if (hypot(x - cx1, z - cz1) > 1000) continue;
      const y = c.h + sin(G.time * 0.5 + c.o) * 0.8,
        yaw = c.ax ? (c.v > 0 ? 0 : PI) : c.v > 0 ? PI / 2 : -PI / 2;
      show4('fly', { x, y, z, yaw, A: c.A, B: c.B, ex: 1, glow: 1, pitch: -0.05 });
      if (V.uNite.value > 0.3)
        FLT.put(
          x - sin(yaw) * 9,
          y + 0.7,
          z - cos(yaw) * 9,
          yaw,
          0.5,
          8,
          1,
          (c.B[0] / 255) ** 2,
          (c.B[1] / 255) ** 2,
          (c.B[2] / 255) ** 2,
          0.7
        );
    }
  }
  const FLOCK = Array.from({ length: 3 }, (_, i) => ({
    x: 0,
    y: 40,
    z: 0,
    a: i * 2,
    n: SMALL ? 5 : 9,
    c: ['#fff', '#22242e', '#ff9ac0'][i],
    on: 0
  }));
  function birdStep(dt) {
    const p = cam4.position;
    FLOCK.forEach((f, q) => {
      if (!f.on || hypot(f.x - p.x, f.z - p.z) > 260) {
        const a = random() * 6.3;
        f.x = p.x + cos(a) * 180;
        f.z = p.z + sin(a) * 180;
        f.y = max(hS(f.x, f.z), 0) + 24 + random() * 30;
        f.a = a + PI + (random() - 0.5);
        f.on = 1;
      }
      f.a += sin(G.time * 0.3 + q) * dt * 0.4;
      f.x += sin(f.a) * dt * 9;
      f.z += cos(f.a) * dt * 9;
      if (V.uNite.value > 0.7) return;
      for (let i = 0; i < f.n; i++) {
        const s = i & 1 ? 1 : -1,
          k = ((i + 1) >> 1) * 1.7;
        show4('bird', {
          x: f.x - sin(f.a) * k + cos(f.a) * k * s,
          y: f.y + sin(G.time * 2 + i) * 0.3,
          z: f.z - cos(f.a) * k - sin(f.a) * k * s,
          yaw: f.a,
          s: 1.6,
          ph: G.time * 11 + i,
          amp: 1,
          A: rgb8(f.c)
        });
      }
    });
  }
  const FISH4 = Array.from({ length: SMALL ? 24 : 60 }, (_, i) => ({
      g: i % 5,
      a: random() * 6.3,
      r: 1 + random() * 3.4,
      h: random() * 2 - 1,
      v: 0.5 + random() * 0.6,
      c: rgb8(['#ff7a1f', '#ffd93a', '#19b5ff', '#ff4fd8', '#3dff9e'][i % 5])
    })),
    SHOAL4 = Array.from({ length: 5 }, () => ({ x: 1e9, y: 0, z: 0, a: 0 }));
  function fishStep(dt) {
    const p = cam4.position;
    if (p.y > 26 || hS(p.x, p.z) > 3) return;
    SHOAL4.forEach((s, q) => {
      if (hypot(s.x - p.x, s.z - p.z) > 60) {
        const a = random() * 6.3,
          d = 14 + random() * 36,
          x = p.x + cos(a) * d,
          z = p.z + sin(a) * d,
          h = hS(x, z);
        if (h > -4) {
          s.x = 1e9;
          return;
        }
        s.x = x;
        s.z = z;
        s.y = lerp(h + 1.5, -1.6, random());
        s.a = random() * 6;
      }
      s.a += sin(G.time * 0.5 + q * 2) * dt * 0.6;
      const nx = s.x + sin(s.a) * dt * 2,
        nz = s.z + cos(s.a) * dt * 2;
      if (hS(nx, nz) < s.y - 1) {
        s.x = nx;
        s.z = nz;
      } else s.a += dt * 3;
    });
    for (const f of FISH4) {
      const s = SHOAL4[f.g];
      if (s.x > 1e8) continue;
      f.a += dt * f.v;
      show4('fish', {
        x: s.x + cos(f.a) * f.r,
        y: min(-0.5, s.y + f.h + sin(G.time + f.a) * 0.2),
        z: s.z + sin(f.a) * f.r,
        yaw: -f.a,
        s: 0.9 + f.v * 0.4,
        ph: G.time * 12 + f.r,
        amp: 0.8,
        A: f.c,
        B: rgb8('#fff')
      });
    }
  }
  /* dolphins that swim beside a boat; you can call one with E */
  const POD = [];
  function podStep(dt) {
    const p = G.p,
      deep = hS(p.x, p.z) < -4 && p.y < 6;
    if (deep && POD.length < 2 && random() < dt * 0.16) {
      const a = random() * 6.3;
      POD.push(
        newCar('dolphin', p.x + cos(a) * 34, -2, p.z + sin(a) * 34, a + PI, {
          a: pickR(random, ['#5a86b8', '#6a7f9e', '#ff9ac0']),
          b: '#19e3ff'
        })
      );
    }
    for (let i = POD.length - 1; i >= 0; i--) {
      const d = POD[i];
      if (d == G.v || LOOSE.includes(d)) {
        POD.splice(i, 1);
        continue;
      }
      const dx = p.x - d.x,
        dz = p.z - d.z,
        l = hypot(dx, dz);
      if (l > 120 || (!deep && l > 50)) {
        POD.splice(i, 1);
        continue;
      }
      const pv = hypot(p.vx, p.vz),
        a = l > 9 ? atan2(dx + cos(d.id) * 6, dz + sin(d.id) * 6) : pv > 2 ? atan2(p.vx, p.vz) : d.yaw + dt * 0.8;
      d.yaw = turnTo(d.yaw, a, ease(dt, 2));
      const v = clamp(l * 0.8, 3, 22) + pv * 0.3;
      let nx = d.x + sin(d.yaw) * v * dt,
        nz = d.z + cos(d.yaw) * v * dt;
      if (hS(nx, nz) < -1.8) {
        d.x = nx;
        d.z = nz;
      }
      d.jt = (d.jt == null ? 2 + random() * 5 : d.jt) - dt;
      if (d.jt < 0) {
        d.jt = 5 + random() * 6;
        d.vy = 8.5;
        d.jp = 1;
        splash(d.x, 0, d.z, 5);
      }
      if (d.jp) {
        d.vy -= 13 * dt;
        d.y += d.vy * dt;
        if (d.y < -0.7 && d.vy < 0) {
          d.jp = 0;
          splash(d.x, 0, d.z, 6);
        }
      } else d.y = lerp(d.y, G.v || p.y > -1 ? -0.45 : -1.6, ease(dt, 2));
      d.pitch = d.jp ? clamp(d.vy * 0.11, -1, 1) : lerp(d.pitch, 0, ease(dt, 3));
      d.ph += dt * 8;
      d.amp = 0.6;
      show4('dolphin', d);
    }
  }
  /* Neela, the great blue whale, swims round the town under the sea and comes up to breathe */
  const WHALE = { v: null, a: 0, t: 26 };
  function whaleStep(dt) {
    const p = G.p,
      W = WHALE;
    if (hypot(p.x - MOTI[0], p.z - MOTI[1]) > 950 && G.v != W.v) {
      W.v = null;
      return;
    }
    if (!W.v) {
      W.v = newCar('whale', MOTI[0] + cos(W.a) * 128, -9, MOTI[1] + sin(W.a) * 128, 0, { a: '#3f6fa8', b: '#19e3ff' });
      W.v.s = 2.6;
    }
    const w = W.v;
    if (w == G.v) return;
    const i = LOOSE.indexOf(w);
    if (i >= 0) LOOSE.splice(i, 1);
    W.a += dt * 0.05;
    W.t -= dt;
    const R1 = 132 + sin(W.a * 3) * 16,
      tx = MOTI[0] + cos(W.a) * R1,
      tz = MOTI[1] + sin(W.a) * R1,
      dx = tx - w.x,
      dz = tz - w.z,
      d = hypot(dx, dz),
      near = !G.v && hypot(p.x - w.x, p.z - w.z) < 20 && abs(p.y - w.y) < 10,
      up = W.t < 0,
      ty = max(up ? -1.4 : -10 + sin(G.time * 0.11) * 2.6, hS(w.x, w.z) + 6);
    w.yaw = turnTo(w.yaw, atan2(dx, dz), ease(dt, 0.7));
    w.v = lerp(w.v || 0, near ? 1.4 : clamp(d * 0.22, 2, 13), ease(dt, 0.8));
    w.vx = sin(w.yaw) * w.v;
    w.vz = cos(w.yaw) * w.v;
    w.x += w.vx * dt;
    w.z += w.vz * dt;
    const oy = w.y;
    w.y = lerp(w.y, ty, ease(dt, 0.35));
    w.pitch = lerp(w.pitch, clamp((w.y - oy) / dt / max(4, w.v), -0.5, 0.5), ease(dt, 1.4));
    w.roll = sin(G.time * 0.3) * 0.06;
    w.ph += dt * (1.3 + w.v * 0.09);
    w.amp = 0.75;
    if (up && w.y > -2.6) {
      const q = seatAt(w, 0, 1.4, 1.9);
      if (random() < dt * 40)
        for (let n = 0; n < 2; n++)
          FXB.add(q.x, q.y, q.z, (random() - 0.5) * 2.4, 9 + random() * 5, (random() - 0.5) * 2.4, 0.5, 1.5, '#f2fbff', 0, 1.6, 9);
      if (!W.blow) {
        W.blow = 1;
        if (hypot(p.x - w.x, p.z - w.z) < 160) {
          sfx.hiss(900, 300, 0, 1.4, 0.3, 0.7);
          animalVoice('whale');
        }
      }
      if (W.t < -5) {
        W.t = 30 + random() * 20;
        W.blow = 0;
      }
    }
    show4('whale', w);
  }
  function pearlStep() {
    const p = G.p;
    if (!SV.seen.pearl && hypot(p.x - PEARL.x, p.z - PEARL.z) < 10 && abs(p.y - PEARL.y) < 9) {
      SV.seen.pearl = 1;
      sparkle(PEARL.x, PEARL.y + 3, PEARL.z, '#fff0f6', 40, 9);
      sfx.magic();
      earn4(150, 'The great pearl');
      banner4('The great pearl', 'You found the heart of Moti Nagar');
      saveSoon();
    }
    const c = [MOTI[0] + 152, MOTI[1] - 99];
    if (!SV.seen.chest && hypot(p.x - c[0], p.z - c[1]) < 5 && p.y < hS(c[0], c[1]) + 6) {
      SV.seen.chest = 1;
      for (let i = 0; i < 16; i++) dropCoin(c[0], hS(c[0], c[1]) + 2.4, c[1]);
      sfx.cheer();
      tell4('A chest full of coins!');
      saveSoon();
    }
  }
