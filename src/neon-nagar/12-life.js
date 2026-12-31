  /* ----- The world is alive: traffic with lights, people on the pavement, animals, robot police, night blobs ----- */
  const TRAF = [],
    LOOSE = [],
    PEDS = [],
    ANIM = [],
    COPS = [],
    DRONES = [],
    GLOOPS = [],
    NUM = SMALL ? { cars: 20, peds: 26, anim: 9, park: 0.4 } : { cars: 46, peds: 64, anim: 18, park: 0.72 };
  const wayPos = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0 };
  function onWay(e, s, dir, off) {
    // a place on a road: s from the end where you came in, off to the left
    const S1 = e.S,
      P = e.P,
      d = clamp(dir > 0 ? s : e.len - s, 0, e.len);
    let a = 0,
      b = S1.length - 1;
    while (b - a > 1) {
      const m = (a + b) >> 1;
      if (S1[m] <= d) a = m;
      else b = m;
    }
    const t = (d - S1[a]) / (S1[a + 1] - S1[a] || 1),
      p = P[a],
      q = P[a + 1],
      dx = (q[0] - p[0]) * dir,
      dz = (q[1] - p[1]) * dir,
      l = hypot(dx, dz) || 1,
      y0 = p[2] + (q[2] - p[2]) * t;
    wayPos.yaw = atan2(dx, dz);
    wayPos.x = p[0] + (q[0] - p[0]) * t + (dz / l) * off;
    wayPos.z = p[1] + (q[1] - p[1]) * t - (dx / l) * off;
    wayPos.y = y0;
    wayPos.pitch = atan2((q[2] - p[2]) * dir, l);
    return wayPos;
  }
  const laneOf = (e, r) => (e.hw > 9 ? (r < 0.5 ? 3.3 : 8) : e.hw > 7 ? 3.6 : 1.7),
    WAYV = [0, 11, 23, 16, 9, 20],
    CARMIX = {
      city: 'auto auto auto taxi taxi hatch hatch hatch sport suv van bus scoot scoot bike police truck fly'
        .split(' ')
        .filter(s => s != 'fly'),
      strand: 'sport sport suv taxi hatch scoot scoot auto bike van'.split(' '),
      land: 'truck truck suv suv hatch bus van bike tractor sport monster'.split(' ')
    };
  const wayEnd = (e, dir) => (dir > 0 ? e.b : e.a),
    lightAt = (n, axis) => {
      const t = (G.time + (n.i || 0) * 1.6 + (n.j || 0) * 2.3) % 20,
        on = axis ? t >= 10 : t < 10,
        u = t % 10;
      return on ? (u > 8.4 ? 1 : 2) : 0;
    }; // 0 red, 1 yellow, 2 green
  function putCar(e, s, dir, o = {}) {
    const r = random,
      mixK = e.city ? 'city' : e.strand ? 'strand' : 'land',
      n = o.n || pickR(r, CARMIX[mixK]),
      c = newCar(n, 0, 0, 0, 0, o);
    c.e = e;
    c.dir = dir;
    c.ws = s;
    c.lane = laneOf(e, r());
    c.tv = WAYV[e.k] * (0.82 + r() * 0.4) * (n == 'bus' || n == 'truck' || n == 'tractor' ? 0.75 : 1);
    c.v = c.tv * 0.7;
    c.wait = 0;
    c.ox = c.oz = 0;
    if (n == 'taxi') c.A = rgb8('#22242e');
    if (n == 'auto') {
      c.A = rgb8(r() < 0.6 ? '#2f9a5a' : '#ffd22e');
      c.B = rgb8('#ffd22e');
    }
    if (n == 'police') {
      c.A = rgb8('#22305a');
      c.B = rgb8('#19e3ff');
    }
    if (CARS[n].seat) c.who = ['p' + ((r() * 9) | 0), rgb8(pickR(r, NEONS)), rgb8(pickR(r, WALLS))];
    const w = onWay(e, s, dir, c.lane);
    c.x = w.x;
    c.y = w.y;
    c.z = w.z;
    c.yaw = w.yaw;
    TRAF.push(c);
    return c;
  }
  let spawnT = 0;
  function spawnCars() {
    const x = cam4.position.x,
      z = cam4.position.z;
    for (let i = TRAF.length - 1; i >= 0; i--) {
      const c = TRAF[i];
      if (hypot(c.x - x, c.z - z) > 330 && !c.keep) TRAF.splice(i, 1);
    }
    const near = EDGE.filter(e => {
      const p = e.P[e.P.length >> 1],
        d = hypot(p[0] - x, p[1] - z);
      return d < 260 + e.len / 2 && e.k != 5;
    });
    if (!near.length) return;
    const len = near.reduce((a, e) => a + min(e.len, 500), 0),
      want = min(NUM.cars, len / 34);
    for (let t = 0; t < 5 && TRAF.length < want; t++) {
      const e = pickR(random, near),
        dir = random() < 0.5 ? 1 : -1,
        s = 16 + random() * max(0, e.len - 32),
        w = onWay(e, s, dir, 0),
        d = hypot(w.x - x, w.z - z);
      if (d > 290 || d < 60) continue;
      cam4.getWorldDirection(_w1);
      if (d < 150 && (w.x - x) * _w1.x + (w.z - z) * _w1.z > 0 && !G.fresh) continue;
      if (TRAF.some(c => hypot(c.x - w.x, c.z - w.z) < 13)) continue;
      putCar(e, s, dir);
    }
  }
  function nextWay(c) {
    const n = NODE[wayEnd(c.e, c.dir)],
      L = n.e.map(i => EDGE[i]).filter(e => e != c.e && !(c.n == 'tractor' && e.k == 2) && !(e.k == 4 && random() < 0.8));
    const e = L.length ? pickR(random, L) : c.e;
    return [e, wayEnd(e, 1) == n.id && e != c.e ? -1 : e == c.e ? -c.dir : e.a == n.id ? 1 : -1];
  }
  function trafficStep(dt) {
    if ((spawnT -= dt) < 0) {
      spawnT = 0.24;
      spawnCars();
    }
    const P = G.p,
      pv = G.v;
    for (const c of TRAF) {
      const e = c.e,
        S1 = CARS[c.n];
      let want = c.tv,
        stop = 0;
      if (c.turn) {
        want = min(want, 8.5);
      } else {
        const left = e.len - c.ws,
          N1 = NODE[wayEnd(e, c.dir)],
          R1 = e.city || e.strand ? 14 : 11;
        if (left < R1 + 30 && N1.e.length > 2) want = min(want, 9 + max(0, left - R1) * 0.4);
        if (N1.city && N1.e.length > 2 && left > R1 - 2) {
          const ax = abs(sin(c.yaw)) > 0.7 ? 1 : 0,
            g = lightAt(N1, ax);
          if (g < 2 && left - R1 < (c.v * c.v) / 16 + 3 && !(g == 1 && left - R1 < 3)) {
            want = min(want, max(0, (left - R1 - 0.6) * 1.4));
            stop = 1;
          }
        }
        if (left < R1 && N1.e.length) {
          const [q, d2] = nextWay(c),
            l2 = laneOf(q, c.lane > 5 ? 0.9 : 0.1),
            a = { ...onWay(e, c.ws, c.dir, c.lane) },
            R2 = min(R1, q.len * 0.4),
            b = { ...onWay(q, R2, d2, l2) },
            ax = sin(a.yaw),
            az = cos(a.yaw),
            bx = sin(b.yaw),
            bz = cos(b.yaw),
            D = ax * bz - az * bx;
          let mx, mz;
          if (abs(D) < 0.2) {
            mx = (a.x + b.x) / 2;
            mz = (a.z + b.z) / 2;
          } else {
            const t = ((b.x - a.x) * bz - (b.z - a.z) * bx) / D;
            mx = a.x + ax * clamp(t, 0, 40);
            mz = a.z + az * clamp(t, 0, 40);
          }
          c.turn = { t: 0, a, b, mx, mz, L: hypot(mx - a.x, mz - a.z) + hypot(b.x - mx, b.z - mz) + 0.1, e: q, d: d2, l: l2, s: R2 };
        }
      }
      const f0 = sin(c.yaw),
        f1 = cos(c.yaw);
      for (const L of [TRAF, LOOSE])
        for (const o of L) {
          if (o == c) continue;
          const dx = o.x - c.x,
            dz = o.z - c.z;
          if (abs(dx) > 26 || abs(dz) > 26) continue;
          const a = dx * f0 + dz * f1,
            b = dx * f1 - dz * f0,
            gap = a - (S1.l + CARS[o.n].l) / 2;
          if (a > 0 && gap < 5 + c.v * 0.8 && abs(b) < 1.9 && abs(o.y - c.y) < 3 && (L == LOOSE || cos(o.yaw - c.yaw) > 0.3 || gap < 1.2)) {
            want = min(want, max(0, (gap - 2.2) * 1.3));
            stop = 1;
            if (o == pv) c.shy = 1;
          }
        }
      if (!pv) {
        const dx = P.x - c.x,
          dz = P.z - c.z,
          a = dx * f0 + dz * f1,
          b = dx * f1 - dz * f0;
        if (a > 0 && a < S1.l / 2 + 3 + c.v * 0.7 && abs(b) < 1.7 && abs(P.y - c.y) < 2) {
          want = min(want, max(0, (a - S1.l / 2 - 1.8) * 1.4));
          stop = 1;
          c.shy = 1;
        }
      }
      for (const q of PEDS) {
        const dx = q.x - c.x,
          dz = q.z - c.z;
        if (abs(dx) > 14 || abs(dz) > 14) continue;
        const a = dx * f0 + dz * f1,
          b = dx * f1 - dz * f0;
        if (a > 0 && a < S1.l / 2 + 2 + c.v * 0.5 && abs(b) < 1.4) {
          want = 0;
          stop = 1;
        }
      }
      if (c.off > 0) {
        c.off -= dt;
        want = 0;
      }
      c.brake = want < c.v - 1;
      c.v += clamp(want - c.v, -26 * dt, 7 * dt);
      if (c.v < 0.3 && stop) {
        c.wait += dt;
        if (c.wait > 2.5 && c.shy && random() < dt * 0.7 && hypot(c.x - P.x, c.z - P.z) < 30) {
          horn4(c.n, 0.5);
          c.shy = 0;
          if (random() < 0.5) bubble4(c, pickR(random, ['Chalo chalo!', 'Side please!', 'Horn OK please!', 'Hato bhai!']));
        }
      } else {
        c.wait = 0;
        c.shy = 0;
      }
      const st = c.v * dt;
      let w;
      if (c.turn) {
        const T = c.turn;
        T.t += st / T.L;
        const t = min(1, T.t),
          u = 1 - t;
        w = wayPos;
        const dx = 2 * u * (T.mx - T.a.x) + 2 * t * (T.b.x - T.mx),
          dz = 2 * u * (T.mz - T.a.z) + 2 * t * (T.b.z - T.mz);
        w.x = u * u * T.a.x + 2 * u * t * T.mx + t * t * T.b.x;
        w.z = u * u * T.a.z + 2 * u * t * T.mz + t * t * T.b.z;
        w.y = lerp(T.a.y, T.b.y, t);
        w.yaw = hypot(dx, dz) > 0.5 ? atan2(dx, dz) : c.yaw;
        w.pitch = 0;
        if (T.t >= 1) {
          c.e = T.e;
          c.dir = T.d;
          c.ws = T.s;
          c.lane = T.l;
          c.tv = WAYV[c.e.k] * (0.82 + random() * 0.4);
          c.turn = null;
        }
      } else {
        c.ws += st;
        w = onWay(e, c.ws, c.dir, c.lane);
      }
      const k = Math.exp(-dt * 2);
      c.ox *= k;
      c.oz *= k;
      const oy = c.yaw;
      c.x = w.x + c.ox;
      c.z = w.z + c.oz;
      const up = c.e.up || c.e.sky || (c.turn && (c.turn.e.up || c.turn.e.sky));
      c.y = up ? w.y : lerp(c.y, floorAt(c.x, c.z, w.y, 1), ease(dt, 16));
      c.yaw = turnTo(c.yaw, w.yaw, ease(dt, 9));
      c.pitch = lerp(c.pitch, w.pitch, ease(dt, 8));
      c.steer = clamp(wrapA(w.yaw - oy) * 3, -0.5, 0.5);
      c.roll = CARS[c.n].two ? clamp(-wrapA(w.yaw - oy) * c.v * 0.16, -0.4, 0.4) : 0;
      c.vx = sin(c.yaw) * c.v;
      c.vz = cos(c.yaw) * c.v;
      c.f = c.v;
      c.spin = (c.spin + st / 0.38) % 628.3;
      c.glow = (V.uNite.value > 0.3 ? 1 : 0) + (c.brake || c.v < 0.3 ? 2 : 0);
    }
    // cars that nobody steers: pushed, parked, left behind
    for (let i = LOOSE.length - 1; i >= 0; i--) {
      const c = LOOSE[i];
      if (c == pv) continue;
      const S1 = CARS[c.n],
        sp = hypot(c.vx, c.vz);
      if (S1.animal) continue;
      if (c.loose > 0) {
        c.loose -= dt;
        if (S1.k == 'car') drive(c, dt, 0, 0, sp > 3);
        else if (S1.k == 'boat') sail(c, dt, 0, 0);
        if (c.loose <= 0 && c.e && !c.mine) backOnRoad(c, i);
      } else if (S1.k == 'boat') {
        c.y = sin(G.time * 1.1 + c.id) * 0.12;
        c.roll = sin(G.time * 0.9 + c.id) * 0.03;
      } else if (S1.k == 'fin') {
        c.vx *= Math.exp(-dt * 1.6);
        c.vz *= Math.exp(-dt * 1.6);
        c.x += c.vx * dt;
        c.z += c.vz * dt;
        c.pitch = lerp(c.pitch, 0, ease(dt, 2));
        c.roll = sin(G.time * 0.8 + c.id) * 0.03;
        c.spin -= dt * sp;
        c.y += sin(G.time * 1.2 + c.id) * dt * 0.09;
      } else if (!c.ground || sp > 0.2) {
        if (S1.k == 'car') drive(c, dt, 0, 0, 1);
        else flyStep(c, dt, 0, 0, -0.6);
      }
      c.glow = 0;
      const d = hypot(c.x - cam4.position.x, c.z - cam4.position.z);
      if (d > (c.mine ? 700 : 340) && !c.ch) LOOSE.splice(i, 1);
    }
  }
  function backOnRoad(c, i) {
    let b = 1e9,
      s = 0;
    for (let q = 2; q < c.e.len; q += 4) {
      const w = onWay(c.e, q, c.dir, c.lane),
        d = hypot(w.x - c.x, w.z - c.z);
      if (d < b) {
        b = d;
        s = q;
      }
    }
    if (b > 9) return;
    const w = onWay(c.e, s, c.dir, c.lane);
    c.ws = s;
    c.turn = null;
    c.ox = c.x - w.x;
    c.oz = c.z - w.z;
    c.v = 0;
    c.off = 1;
    LOOSE.splice(i, 1);
    TRAF.push(c);
  }
  /* what stands parked comes and goes with its square */
  const SPOTCAR = {
      sub: ['sub'],
      boat: ['boat'],
      jetski: ['jetski'],
      airboat: ['airboat'],
      plane: ['plane'],
      heli: ['heli'],
      jeep: ['suv'],
      tractor: ['tractor']
    },
    SPOTS = new Set(),
    HOLOSP = [];
  function chunkIn(c) {
    const r = rng(c.key * 7 + 11);
    for (const s of c.L.spots) {
      s.ch = c.key;
      if (s.k == 'park' && r() < NUM.park) {
        const n = pickR(r, ['hatch', 'hatch', 'sport', 'suv', 'taxi', 'scoot', 'bike', 'auto', 'van', 'hover']);
        parkCar(n, s, r, c.key);
      } else if (SPOTCAR[s.k]) parkCar(SPOTCAR[s.k][0], s, r, c.key);
      else if (s.k == 'holo') HOLOSP.push(s);
      else SPOTS.add(s);
    }
    for (const q of c.L.ramps) addRamp(q);
  }
  function parkCar(n, s, r, ch) {
    const wet = CARS[n].k == 'fin',
      y = CARS[n].k == 'boat' ? 0 : wet ? (s.y == null ? -0.3 : s.y) : floorAt(s.x, s.z, 99, 1),
      v = newCar(n, s.x, wet ? y : max(y, 0), s.z, s.yaw || 0, { a: pickR(r, CARCOL), b: pickR(r, NEONS) });
    v.ch = ch;
    if (LOOSE.some(o => o.mine && hypot(o.x - s.x, o.z - s.z) < 4)) return;
    LOOSE.push(v);
  }
  function chunkOut(c) {
    for (let i = LOOSE.length - 1; i >= 0; i--) {
      const v = LOOSE[i];
      if (v.ch == c.key) {
        if (v == G.v || v.mine) v.ch = 0;
        else LOOSE.splice(i, 1);
      }
    }
    for (const s of c.L.spots) SPOTS.delete(s);
    for (let i = HOLOSP.length - 1; i >= 0; i--) if (HOLOSP[i].ch == c.key && !HOLOSP[i].stay) HOLOSP.splice(i, 1);
    for (const q of c.L.ramps) dropRamp(q);
  }

  /* ----- people ----- */
  const blockRect = (i, j) => {
      const t = blockAt(i, j);
      if (!t) return null;
      return [AX[i] + hwX(i) + 2.7, SZ[j] + hwZ(j) + 2.7, AX[i + 1] - hwX(i + 1) - 2.7, SZ[j + 1] - hwZ(j + 1) - 2.7];
    },
    cornerAt = (R1, k) => [k == 0 || k == 3 ? R1[0] : R1[2], k < 2 ? R1[1] : R1[3]];
  const newPed = (x, z, o = {}) => {
    const r = random;
    return {
      m: 'p' + ((r() * 9) | 0),
      x,
      y: 3.3,
      z,
      yaw: r() * 6,
      ph: r() * 6,
      amp: 0,
      pose: 0,
      s: 0.92 + r() * 0.14,
      sp: 1.5 + r() * 0.9,
      A: rgb8(pickR(r, [...NEONS, '#f4f4f0', '#e5322d', '#ffd22e'])),
      B: rgb8(pickR(r, ['#2b3048', '#25357a', '#5a3a22', '#3a3f4e', '#e8e4da', '#7a2f5a'])),
      t: 0,
      id: ++carId,
      ...o
    };
  };
  let pedT = 0;
  function spawnPeds() {
    const x = cam4.position.x,
      z = cam4.position.z;
    for (let i = PEDS.length - 1; i >= 0; i--) {
      const p = PEDS[i];
      if (p.stay) continue;
      if (hypot(p.x - x, p.z - z) > 135) PEDS.splice(i, 1);
    }
    const quiet = sky5.t > 1 && sky5.t < 5 ? 0.4 : 1,
      want = NUM.peds * quiet;
    if (PEDS.length >= want) return;
    cam4.getWorldDirection(_w1);
    const seen = (a, b) => {
      const d = hypot(a - x, b - z);
      return d < 34 || (d < 80 && !G.fresh && (a - x) * _w1.x + (b - z) * _w1.z > 0);
    };
    if (city5 > 0.02)
      for (let n = 0; n < 4; n++) {
        const i = floor((x + (random() - 0.5) * 200 - AX[0]) / 120),
          j = floor((z + (random() - 0.5) * 200 - SZ[0]) / 120),
          R1 = blockRect(i, j);
        if (!R1 || 'SW.'.includes(blockAt(i, j))) continue;
        const k = (random() * 4) | 0,
          a = cornerAt(R1, k),
          b = cornerAt(R1, (k + 1) & 3),
          t = random(),
          px = lerp(a[0], b[0], t),
          pz = lerp(a[1], b[1], t);
        if (hypot(px - x, pz - z) > 120 || seen(px, pz)) continue;
        const d = random() < 0.5 ? 1 : 0;
        PEDS.push(
          newPed(px, pz, {
            bi: i,
            bj: j,
            k: d ? (k + 1) & 3 : k,
            d: d ? 1 : -1,
            w: 1,
            off: (random() - 0.5) * 1.8,
            m: random() < 0.13 ? 'bot' : 'p' + ((random() * 9) | 0)
          })
        );
      }
    for (const s of SPOTS) {
      if (s.k != 'crowd') continue;
      const d = hypot(s.x - x, s.z - z);
      if (d > 105 + s.r || (s.n || 0) > (SMALL ? 5 : 11)) continue;
      const a = random() * 6.3,
        q = sqrt(random()) * s.r,
        px = s.x + cos(a) * q,
        pz = s.z + sin(a) * q;
      if (seen(px, pz) || solidIn(px, pz)) continue;
      s.n = (s.n || 0) + 1;
      const m = random();
      PEDS.push(
        newPed(px, pz, {
          spot: s,
          w: m < 0.4 ? 2 : 0,
          pose: m < 0.4 ? 0 : m < 0.7 ? 6 : m < 0.9 ? 11 : 2,
          y: floorAt(px, pz, hS(px, pz) + 3, 2)
        })
      );
    }
    for (const s of SPOTS)
      if (s.k == 'crowd') {
        s.n = 0;
        for (const p of PEDS) if (p.spot == s) s.n++;
      }
    if (x > 1840 && x < 2300 && z > -1250 && z < 1600)
      for (let n = 0; n < 2; n++) {
        const pz = z + (random() - 0.5) * 200,
          px = random() < 0.7 ? 2137 + random() * 10 : 2008;
        if (hypot(px - x, pz - z) > 118 || seen(px, pz)) continue;
        PEDS.push(newPed(px, pz, { w: 3, d: random() < 0.5 ? 1 : -1, y: hS(px, pz) }));
      }
  }
  const solidIn = (x, z) => {
    for (const s of solidsAt(x, z))
      if (
        s[5] > 5 &&
        (s[3] === null ? hypot(x - s[0], z - s[1]) < s[2] + 0.5 : x > s[0] - 0.5 && x < s[2] + 0.5 && z > s[1] - 0.5 && z < s[3] + 0.5)
      )
        return s;
    return null;
  };
  const LINES = [
    'Namaste!',
    'Kya baat hai!',
    'Nice boots!',
    'Chai piyoge?',
    'Aaj hologram dekha?',
    'Have you seen the tiger hologram?',
    'Mount Momo is so high!',
    'Mausam mast hai!',
    'My robot makes the best dosa.',
    'Mister Static took our lights!',
    'Try the big wheel on the pier!',
    'Dino Isle? Ek dum real!',
    'Zindabad, Nagar!',
    'Arre wah!',
    'Race karoge?',
    'Hold E next to an elephant!',
    'The metro goes all round the town.'
  ];
  function pedStep(dt) {
    if ((pedT -= dt) < 0) {
      pedT = 0.2;
      spawnPeds();
    }
    const P = G.p,
      v = G.v,
      pv = hypot(P.vx, P.vz),
      rain = sky5.rain > 0.3;
    for (const q of PEDS) {
      q.t += dt;
      const dx = P.x - q.x,
        dz = P.z - q.z,
        d = hypot(dx, dz);
      if (v && pv > 6 && d < 5 + pv * 0.42 && abs(P.y - q.y) < 3 && !(q.jump > 0)) {
        const f = -(dx * P.vx + dz * P.vz) / pv;
        if (f > -1.5) {
          const s = dx * P.vz - dz * P.vx > 0 ? -1 : 1;
          q.jump = 0.75;
          q.jx = (-P.vz / pv) * s * 7.5 * -1;
          q.jz = (P.vx / pv) * s * 7.5 * -1;
          if (abs(q.jx * dx + q.jz * dz) > 0 && q.jx * -dx + q.jz * -dz < 0) {
            q.jx *= -1;
            q.jz *= -1;
          }
          q.vy = 4.4;
          if (random() < 0.5) bubble4(q, pickR(random, ['Arre!', 'Oye!', 'Dekh ke!', 'Bach gaye!', 'Whoa!']));
          if (pv > 14) event4('near', pv);
        }
      }
      if (q.jump > 0) {
        q.jump -= dt;
        q.x += q.jx * dt;
        q.z += q.jz * dt;
        q.vy -= 14 * dt;
        q.y += q.vy * dt;
        const f = floorAt(q.x, q.z, q.y, 0.6);
        if (q.y < f) q.y = f;
        q.pose = 2;
        q.amp = 0;
        q.yaw = atan2(q.jx, q.jz);
        if (q.jump <= 0) {
          q.pose = 0;
          q.back = 2.5;
        }
        continue;
      }
      if (q.back > 0) {
        q.back -= dt;
        q.pose = 11;
        q.yaw = turnTo(q.yaw, atan2(dx, dz), ease(dt, 6));
        q.amp = 0;
        continue;
      }
      if (q.hi > 0) {
        q.hi -= dt;
        q.yaw = turnTo(q.yaw, atan2(dx, dz), ease(dt, 8));
        q.amp = lerp(q.amp, 0, ease(dt, 9));
        q.pose = q.hi > 1.2 ? 4 : 11;
        if (q.hi <= 0) q.pose = 0;
        continue;
      }
      let gx = null,
        gz,
        sp = q.sp * (rain ? 1.9 : 1);
      if (q.w == 1) {
        const R1 = blockRect(q.bi, q.bj);
        if (!R1) {
          q.w = 0;
          continue;
        }
        const c = cornerAt(R1, q.k);
        gx = c[0] + (q.over ? 0 : q.off * (abs(c[0] - q.x) < 2 ? 1 : 0));
        gz = c[1] + (q.over ? 0 : q.off * (abs(c[1] - q.z) < 2 ? 1 : 0));
        if (hypot(gx - q.x, gz - q.z) < 1.2) {
          q.over = 0;
          if (random() < 0.3) {
            // over the street to the next block
            const k = q.k,
              L = [
                [k == 1 || k == 2 ? 1 : -1, 0, k ^ 1],
                [0, k > 1 ? 1 : -1, 3 - k]
              ],
              [a, b, nk] = pickR(random, L),
              R2 = blockRect(q.bi + a, q.bj + b);
            if (R2 && !joined(blockAt(q.bi, q.bj), blockAt(q.bi + a, q.bj + b)) && !'SW.'.includes(blockAt(q.bi + a, q.bj + b))) {
              q.bi += a;
              q.bj += b;
              q.k = nk;
              q.over = 1;
            } else q.k = (q.k + q.d + 4) & 3;
          } else q.k = (q.k + q.d + 4) & 3;
        }
      } else if (q.w == 2) {
        if (!q.g || hypot(q.g[0] - q.x, q.g[1] - q.z) < 1 || q.t > 14) {
          q.t = 0;
          const a = random() * 6.3,
            l = random() * q.spot.r;
          q.g = [q.spot.x + cos(a) * l, q.spot.z + sin(a) * l];
          if (solidIn(...q.g)) q.g = null;
        }
        if (q.g) {
          gx = q.g[0];
          gz = q.g[1];
        }
      } else if (q.w == 3) {
        gx = q.x;
        gz = q.z + q.d * 9;
        if (gz > 1570 || gz < -1230) q.d *= -1;
      }
      if (gx != null) {
        const a = atan2(gx - q.x, gz - q.z);
        q.yaw = turnTo(q.yaw, a, ease(dt, 7));
        q.x += sin(q.yaw) * sp * dt;
        q.z += cos(q.yaw) * sp * dt;
        q.amp = lerp(q.amp, clamp(sp / 4.4, 0.32, 0.9), ease(dt, 6));
        q.ph += dt * (3.2 + sp * 1.7);
        if (q.w != 1 || q.over) {
          qv.x = q.x;
          qv.z = q.z;
          if (pushOut(qv, 0.3, q.y + 0.7, q.y + 1.6)) {
            q.x = qv.x;
            q.z = qv.z;
            if (q.w == 2) q.g = null;
          }
        }
        q.y = lerp(q.y, floorAt(q.x, q.z, q.y, 1.2), ease(dt, 14));
      } else {
        q.amp = 0;
        q.ph += dt * 6;
        if (q.y == 3.3) q.y = floorAt(q.x, q.z, 9, 1);
      }
      if (d < 9 && !v) q.hy = clamp(wrapA(atan2(dx, dz) - q.yaw), -0.9, 0.9);
      else q.hy = 0;
      if (!v && d < 1.1) {
        q.x -= (dx / (d || 1)) * dt * 2;
        q.z -= (dz / (d || 1)) * dt * 2;
      }
    }
  }
  const greet4 = q => {
    q.hi = 2.6;
    G.p.wave = 1;
    bubble4(q, pickR(random, LINES), 3);
    sfx.hello();
    event4('greet');
    if (random() < 0.24) {
      earn4(5, 'New friend');
      hearts(q.x, q.y + 2, q.z);
    }
  };
  function hopOut(v) {
    const a = v.who ? v.who[0] : 'p' + ((random() * 9) | 0),
      q = newPed(v.x + cos(v.yaw) * 2, v.z - sin(v.yaw) * 2, { m: a, y: v.y, w: 0, hi: 4 });
    if (v.who) {
      q.A = v.who[1];
      q.B = v.who[2];
      v.who = null;
    }
    PEDS.push(q);
    setTimeout(
      () => bubble4(q, pickR(random, ['Share karo! Le jao!', 'Nagar Share: it is yours!', 'Haan, chalao!', 'Drive carefully, dost!']), 3),
      250
    );
  }

  /* ----- animals ----- */
  const HERDS = {
    [GR.dry]: ['zebra', 'zebra', 'giraffe', 'eleph', 'tiger', 'ostrich', 'deer', 'deer'],
    [GR.grass]: ['horse', 'cow', 'cow', 'deer', 'dog', 'horse'],
    [GR.mustard]: ['cow', 'peacock', 'horse', 'dog'],
    [GR.wheat]: ['cow', 'peacock', 'dog'],
    [GR.crop]: ['cow', 'peacock', 'dog'],
    [GR.pine]: ['deer', 'deer', 'tiger', 'eagle'],
    [GR.snow]: ['deer', 'eagle'],
    [GR.rock]: ['eagle'],
    [GR.swamp]: ['croc', 'flamingo', 'flamingo', 'flamingo', 'croc'],
    [GR.desert]: ['camel', 'camel', 'ostrich'],
    [GR.redrock]: ['eagle', 'camel'],
    [GR.jungle]: ['raptor', 'raptor', 'tri', 'tri', 'rex', 'bronto', 'monkey', 'ptera'],
    [GR.ash]: ['ptera', 'rex'],
    [GR.sand]: ['dog', 'flamingo'],
    [GR.pave]: ['dog', 'cat', 'cow', 'cat'],
    [GR.park]: ['horse', 'dog', 'peacock', 'dog'],
    [GR.promo]: ['dog', 'cat']
  };
  const BEASTI = {
      cow: [1.4, 1, 5],
      dog: [2.6, 0.5, 0],
      cat: [1.6, 0.35, 0],
      deer: [3, 0.6, 1],
      croc: [1, 0.8, 0],
      flamingo: [0.8, 0.3, 5],
      peacock: [1, 0.4, 0],
      monkey: [2, 0.4, 0],
      bronto: [1.6, 2.6, 0]
    },
    isBird = n => n == 'eagle' || n == 'ptera',
    COATS = {
      horse: [
        ['#8f5631', '#2a1a16'],
        ['#f4f0e8', '#d9c8a8'],
        ['#4b3328', '#17120f'],
        ['#c98a4a', '#fff0d0']
      ],
      dog: [
        ['#c98a4a', '#fff4e0'],
        ['#f4f0e8', '#3a2a20'],
        ['#3a2a20', '#c98a4a']
      ],
      cat: [
        ['#ff9a3a', '#fff'],
        ['#8a92a2', '#fff'],
        ['#22242e', '#fff']
      ],
      ostrich: [
        ['#22242e', '#ff2e88'],
        ['#6a5a4a', '#19e3ff']
      ],
      eagle: [
        ['#7a4a26', '#fff0d0'],
        ['#b8703a', '#ffd22e']
      ],
      rex: [
        ['#4fae49', '#ff7a1f'],
        ['#b8563f', '#ffd22e'],
        ['#8b4d9e', '#3dff9e']
      ],
      tri: [
        ['#3f8fa8', '#ff7a1f'],
        ['#d98a4a', '#e5322d']
      ],
      raptor: [
        ['#2f9a5a', '#ffd22e'],
        ['#d9604a', '#22242e'],
        ['#3f6fd0', '#ff7a1f']
      ],
      bronto: [
        ['#4a9a8a', '#ffd22e'],
        ['#7a8fd0', '#ff9ac0']
      ],
      ptera: [
        ['#d9845a', '#ffd22e'],
        ['#7a5ab0', '#ff7ab8']
      ],
      eleph: [
        ['#8d95a8', '#ff2e88'],
        ['#8d95a8', '#ff7a1f']
      ],
      tiger: [['#ff9a2e', '#e5322d']],
      camel: [
        ['#d9a860', '#c21f6a'],
        ['#d9a860', '#19b5c8']
      ],
      zebra: [['#fff', '#ff2e88']],
      giraffe: [['#fff', '#19b5c8']]
    };
  const newBeast = (n, x, z, o = {}) => {
    const c = pickR(random, COATS[n] || [['#fff', '#ffd22e']]),
      y = max(floorAt(x, z, hS(x, z) + 2, 2), n == 'croc' ? -0.3 : 0),
      v = newCar(n, x, y, z, random() * 6.3, { a: c[0], b: c[1] });
    v.wt = random() * 4;
    v.go = null;
    v.home = [x, z];
    Object.assign(v, o);
    if (isBird(n)) {
      v.y = y + 14 + random() * 16;
      v.sky = 1;
    }
    return v;
  };
  let anT = 0;
  function spawnBeasts() {
    const x = cam4.position.x,
      z = cam4.position.z;
    for (let i = ANIM.length - 1; i >= 0; i--) {
      const a = ANIM[i];
      if (!a.stay && hypot(a.x - x, a.z - z) > 230) ANIM.splice(i, 1);
    }
    for (let i = LOOSE.length - 1; i >= 0; i--) {
      const a = LOOSE[i];
      if (CARS[a.n].animal && a != G.v && !a.stay) {
        LOOSE.splice(i, 1);
        a.home = [a.x, a.z];
        a.go = null;
        a.wt = 6;
        if (CARS[a.n].k != 'fin') ANIM.push(a);
      }
    }
    if (ANIM.length >= NUM.anim || cam4.position.y - hS(x, z) > 160) return;
    const a = random() * 6.3,
      d = 60 + random() * 110,
      px = x + cos(a) * d,
      pz = z + sin(a) * d,
      g = kindAt(px, pz),
      L = HERDS[g];
    if (!L || offRoad(px, pz) < 9 || solidIn(px, pz)) return;
    const n = pickR(random, L),
      one = 'rex bronto tiger eagle ptera cat dog peacock croc'.includes(n) || g == GR.pave,
      num = one ? 1 : (2 + random() * 3) | 0;
    if (n == 'bronto' && ANIM.filter(a => a.n == n).length > 1) return;
    for (let i = 0; i < num; i++) {
      const qx = px + (random() - 0.5) * 18,
        qz = pz + (random() - 0.5) * 18;
      if (offRoad(qx, qz) < 5 || solidIn(qx, qz) || (hS(qx, qz) < -0.6 && n != 'croc')) continue;
      const b = newBeast(n, qx, qz);
      if (num > 2 && i == num - 1) {
        b.s = 0.6;
      }
      ANIM.push(b);
    }
  }
  function beastStep(dt) {
    if ((anT -= dt) < 0) {
      anT = 0.35;
      spawnBeasts();
    }
    const P = G.p,
      pv = hypot(P.vx, P.vz);
    for (const a of ANIM) {
      const I = CARS[a.n],
        sp = I ? I.v * 0.16 : BEASTI[a.n][0],
        r = I ? I.r || 1 : BEASTI[a.n][1],
        dx = P.x - a.x,
        dz = P.z - a.z,
        d = hypot(dx, dz);
      a.wt -= dt;
      if (a.sky && !a.tame) {
        a.ca = (a.ca || random() * 6) + dt * 0.22;
        const R1 = 26 + (a.id % 14),
          tx = a.home[0] + cos(a.ca) * R1,
          tz = a.home[1] + sin(a.ca) * R1,
          near = !G.v && d < 26 && abs(P.y - a.y) < 40 && G.call > 0;
        if (near) {
          a.x = lerp(a.x, P.x + 2.4, ease(dt, 1.6));
          a.z = lerp(a.z, P.z + 1, ease(dt, 1.6));
          a.y = lerp(a.y, P.y + 0.8, ease(dt, 1.4));
          a.amp = 0.9;
          a.ph += dt * 9;
        } else {
          a.x = lerp(a.x, tx, ease(dt, 0.8));
          a.z = lerp(a.z, tz, ease(dt, 0.8));
          a.y = lerp(a.y, max(hS(a.x, a.z), 0) + 13 + (a.id % 9), ease(dt, 0.7));
          a.yaw = turnTo(a.yaw, a.ca + PI + (PI / 2) * -1 + PI, ease(dt, 2));
          a.amp = sin(G.time * 0.5 + a.id) > 0 ? 0.8 : 0.15;
          a.ph += dt * 6;
        }
        a.pitch = 0;
        a.roll = lerp(a.roll, near ? 0 : -0.3, ease(dt, 2));
        continue;
      }
      if (a.follow) {
        const e = a.follow,
          fx = e.x - a.x,
          fz = e.z - a.z,
          l = hypot(fx, fz);
        if (l > (e.gap || 4)) {
          a.yaw = turnTo(a.yaw, atan2(fx, fz), ease(dt, 5));
          a.v = lerp(a.v || 0, min((I ? I.v : 14) * 0.9, l * 1.3), ease(dt, 3));
        } else a.v = lerp(a.v || 0, 0, ease(dt, 5));
      } else if (d < 16 && pv > 11 && G.v && !CARS[G.v.n].animal && I != 0) {
        a.yaw = turnTo(a.yaw, atan2(-dx, -dz), ease(dt, 5));
        a.v = lerp(a.v || 0, (I ? I.v : 9) * 0.7, ease(dt, 4));
        a.go = null;
        a.wt = 2;
      } else if (a.pet > 0) {
        a.pet -= dt;
        a.v = 0;
        a.yaw = turnTo(a.yaw, atan2(dx, dz), ease(dt, 4));
      } else if (a.go) {
        const gx = a.go[0] - a.x,
          gz = a.go[1] - a.z;
        a.v = lerp(a.v || 0, sp, ease(dt, 2));
        a.yaw = turnTo(a.yaw, atan2(gx, gz), ease(dt, 2.4));
        if (hypot(gx, gz) < 2 || a.wt < -14) {
          a.go = null;
          a.wt = 2 + random() * 7;
        }
      } else {
        a.v = lerp(a.v || 0, 0, ease(dt, 4));
        if (a.wt < 0) {
          const q = random() * 6.3,
            l = 6 + random() * 18,
            x = a.home[0] + cos(q) * l,
            z = a.home[1] + sin(q) * l;
          if (offRoad(x, z) > 3 && !solidIn(x, z) && (hS(x, z) > 0.2 || a.n == 'croc')) {
            a.go = [x, z];
            a.wt = 4;
          } else a.wt = 1;
        }
      }
      if (a.v > 0.05) {
        a.x += sin(a.yaw) * a.v * dt;
        a.z += cos(a.yaw) * a.v * dt;
        qv.x = a.x;
        qv.z = a.z;
        if (pushOut(qv, r, a.y + 1, a.y + 2)) {
          a.x = qv.x;
          a.z = qv.z;
          a.go = null;
        }
      }
      const L2 = I ? I.l * 0.4 : 0.4,
        hF = floorAt(a.x + sin(a.yaw) * L2, a.z + cos(a.yaw) * L2, a.y, 1.6),
        hB = floorAt(a.x - sin(a.yaw) * L2, a.z - cos(a.yaw) * L2, a.y, 1.6),
        f = max((hF + hB) / 2, a.n == 'croc' ? -0.35 : -0.5);
      a.y = lerp(a.y, f, ease(dt, 9));
      a.pitch = lerp(a.pitch, atan2(hF - hB, L2 * 2) * 0.7, ease(dt, 5));
      const top = I ? I.v : 9;
      a.amp = lerp(a.amp, a.v > 0.1 ? clamp(0.28 + a.v / top, 0, 0.95) : 0, ease(dt, 5));
      a.ph += dt * (a.v > 0.1 ? 3 + a.v * (r > 1 ? 0.55 : 1) : 0);
      a.hp = lerp(
        a.hp || 0,
        !a.go && a.v < 0.1 && a.pet <= 0 && 'cow horse deer zebra camel'.includes(a.n) && sin(G.time * 0.4 + a.id) > 0 ? 0.9 : 0,
        ease(dt, 2)
      );
      a.ex = a.n == 'croc' ? max(0, sin(G.time * 0.6 + a.id)) * -0.5 : a.n == 'rex' ? max(0, sin(G.time * 0.5 + a.id) - 0.6) * 1.6 : 0;
      if (!G.v && d < r + 0.5) {
        a.x -= (dx / d) * dt * 1.5;
        a.z -= (dz / d) * dt * 1.5;
      }
    }
  }
  const animalVoice = n =>
    (
      ({
        horse() {
          for (let i = 0; i < 4; i++) sfx.tone(900 - i * 120, 700 - i * 110, i * 0.1, 0.1, 0.16, 'sawtooth');
        },
        eleph() {
          sfx.tone(340, 620, 0, 0.3, 0.24, 'sawtooth', 0.04);
          sfx.tone(620, 420, 0.28, 0.6, 0.22, 'sawtooth');
        },
        tiger() {
          sfx.roar();
        },
        rex() {
          sfx.roar();
          sfx.tone(70, 38, 0, 1.3, 0.5, 'sawtooth', 0.1);
        },
        cow() {
          sfx.moo();
        },
        dog() {
          for (const t of [0, 0.2]) sfx.tone(420, 220, t, 0.1, 0.26, 'square');
        },
        cat() {
          sfx.tone(620, 900, 0, 0.2, 0.12, 'triangle', 0.05);
          sfx.tone(900, 600, 0.2, 0.24, 0.12, 'triangle');
        },
        dolphin() {
          for (let i = 0; i < 6; i++) sfx.tone(1800 + random() * 900, 2600, i * 0.06, 0.06, 0.1);
        },
        whale() {
          sfx.tone(180, 320, 0, 1.1, 0.3, 'sine', 0.3);
          sfx.tone(320, 140, 1, 1.5, 0.3, 'sine', 0.2);
          sfx.tone(240, 420, 2.3, 0.9, 0.2, 'triangle', 0.3);
        },
        eagle() {
          sfx.tone(1900, 1300, 0, 0.5, 0.12, 'sawtooth', 0.02);
        },
        ptera() {
          sfx.tone(1200, 700, 0, 0.5, 0.16, 'sawtooth', 0.02);
        }
      })[n] ||
      (() => {
        sfx.tone(300, 460, 0, 0.16, 0.18, 'sawtooth');
        sfx.tone(460, 260, 0.16, 0.3, 0.16, 'sawtooth');
      })
    )();
  const pet4 = a => {
    a.pet = 3;
    hearts(a.x, a.y + (CARS[a.n] ? CARS[a.n].h : 1.2) + 0.3, a.z);
    animalVoice(a.n);
    scan4(a.n);
    event4('pet', a.n);
  };

  /* ----- stars and robot police ----- */
  let heatT = 0;
  function heatUp(n, why) {
    if (G.free) return;
    const o = Math.ceil(G.heat);
    G.heat = min(5, G.heat + n);
    heatT = 13;
    if (Math.ceil(G.heat) > o && G.heat > 0.99) {
      G.heat = max(G.heat, Math.ceil(G.heat) - 0.2);
      if (o < 1) {
        banner4('Rakshak robots are coming', 'Get away or stop for the fine', 1);
        sfx.tone(700, 1000, 0, 0.3, 0.16, 'square');
        sfx.tone(1000, 700, 0.3, 0.3, 0.16, 'square');
      }
    }
  }
  const stars4 = () => (G.heat >= 0.95 ? min(5, Math.ceil(G.heat - 0.05)) : 0);
  /* the shortest way through the net of roads */
  function nearNode(x, z) {
    let b = 0,
      d = 1e9;
    for (const n of NODE) {
      if (!n.e.length) continue;
      const q = hypot(n.x - x, n.z - z);
      if (q < d) {
        d = q;
        b = n.id;
      }
    }
    return b;
  }
  function route(a, b, most = 1e9) {
    const D = new Float32Array(NODE.length).fill(1e9),
      from = new Int32Array(NODE.length).fill(-1),
      Q = [[0, a]];
    D[a] = 0;
    while (Q.length) {
      let m = 0;
      for (let i = 1; i < Q.length; i++) if (Q[i][0] < Q[m][0]) m = i;
      const [d, n] = Q.splice(m, 1)[0];
      if (n == b || d > most) break;
      if (d > D[n]) continue;
      for (const i of NODE[n].e) {
        const e = EDGE[i],
          o = e.a == n ? e.b : e.a,
          q = d + e.len * (e.k == 4 ? 1.8 : e.k == 1 ? 1.15 : 1);
        if (q < D[o]) {
          D[o] = q;
          from[o] = i;
          Q.push([q, o]);
        }
      }
    }
    if (from[b] < 0 && a != b) return null;
    const L = [];
    let n = b;
    while (n != a) {
      const e = EDGE[from[n]];
      L.unshift([e, e.b == n ? 1 : -1]);
      n = e.b == n ? e.a : e.b;
    }
    return L;
  }
  function copStep(dt) {
    const n = stars4(),
      P = G.p,
      pv = hypot(P.vx, P.vz);
    if (G.heat > 0) {
      let near = 1e9;
      for (const c of COPS) near = min(near, c.off > 0 ? 1e9 : hypot(c.x - P.x, c.z - P.z));
      G.copD = near;
      heatT -= dt * (near > 90 ? 1.7 : near > 45 ? 0.8 : 0);
      if (heatT < 0) {
        G.heat = max(0, G.heat - dt * 0.5);
        if (!stars4() && n) {
          banner4('Lost them!', 'The robots gave up');
          earn4(15 * n, 'Got away');
          G.heat = 0;
          event4('escape', n);
        }
      }
    }
    const want = n ? min(SMALL ? 2 : 4, 1 + (n > 1) + (n > 3) + (n > 4)) : 0;
    if (COPS.length < want && (G.copT = (G.copT || 0) - dt) < 0) {
      G.copT = 2.4;
      for (let t = 0; t < 14; t++) {
        const e = pickR(random, EDGE);
        const s = random() * e.len,
          w = onWay(e, s, 1, 3),
          d = hypot(w.x - P.x, w.z - P.z);
        if (d < 75 || d > 190) continue;
        const c = newCar('police', w.x, w.y, w.z, w.yaw, { a: '#22305a', b: '#19e3ff', x: { bot: 1 } });
        COPS.push(c);
        LOOSE.push(c);
        c.loose = 1e9;
        c.think = 0;
        break;
      }
    }
    let hold = 0;
    for (let i = COPS.length - 1; i >= 0; i--) {
      const c = COPS[i],
        dx = P.x - c.x,
        dz = P.z - c.z,
        d = hypot(dx, dz);
      if (c == G.v || (!n && d > 60) || d > 380 || !LOOSE.includes(c)) {
        COPS.splice(i, 1);
        if (c != G.v) {
          const k = LOOSE.indexOf(c);
          if (k >= 0) LOOSE.splice(k, 1);
        }
        continue;
      }
      c.loose = 0;
      c.glow = 1;
      if (c.off > 0) {
        c.off -= dt;
        drive(c, dt, 0, 0, 1);
        if (random() < dt * 20)
          FXB.add(c.x + (random() - 0.5) * 2, c.y + 1 + random(), c.z + (random() - 0.5) * 2, 0, 2, 0, 0.1, 0.4, '#7affff', 1);
        continue;
      }
      if (!n) {
        drive(c, dt, 0, 0, 0);
        continue;
      }
      c.think -= dt;
      let gx = P.x + P.vx * 0.5,
        gz = P.z + P.vz * 0.5;
      if (d > 34) {
        if (c.think < 0 || !c.path) {
          c.think = 1.4 + random();
          const a = nearNode(c.x + sin(c.yaw) * 20, c.z + cos(c.yaw) * 20),
            b = nearNode(P.x, P.z),
            L = route(a, b, 900);
          c.path = [NODE[a], ...(L || []).map(([e, q]) => NODE[q > 0 ? e.b : e.a])];
          if (hypot(c.path[0].x - c.x, c.path[0].z - c.z) < 14) c.path.shift();
        }
        while (c.path && c.path.length && hypot(c.path[0].x - c.x, c.path[0].z - c.z) < 12) c.path.shift();
        if (c.path && c.path.length) {
          gx = c.path[0].x;
          gz = c.path[0].z;
        }
      }
      const a = wrapA(atan2(gx - c.x, gz - c.z) - c.yaw),
        slow = d < 14 && pv < 6;
      if (c.f < 1.2 && !slow) c.stuck = (c.stuck || 0) + dt;
      else c.stuck = 0;
      if (c.stuck > 1.4) {
        c.rev = 1.1;
        c.stuck = 0;
      }
      if (c.rev > 0) {
        c.rev -= dt;
        drive(c, dt, -0.9, clamp(a * 2, -1, 1), 0);
      } else
        drive(c, dt, slow ? -0.3 : abs(a) > 1.1 && c.f > 12 ? -0.4 : 0.72 + n * 0.05, clamp(-a * 2.2, -1, 1), abs(a) > 0.9 && c.f > 10);
      if (d < 9 && pv < 4 && abs(P.y - c.y) < 4) hold = 1;
      if ((c.sir = (c.sir || 0) - dt) < 0 && d < 120) {
        c.sir = 0.64;
        const v = clamp(0.12 - d * 0.001, 0.01, 0.12);
        sfx.tone(c.sk ? 660 : 880, c.sk ? 660 : 880, 0, 0.6, v, 'triangle', 0.05);
        c.sk = !c.sk;
      }
    }
    const wd = n > 1 ? min(2, n - 1) : 0;
    while (DRONES.length < wd) DRONES.push({ x: P.x + 40, y: P.y + 40, z: P.z + 40, vx: 0, vz: 0, off: 0, a: random() * 6 });
    for (let i = DRONES.length - 1; i >= 0; i--) {
      const d = DRONES[i];
      if (d.off > 0) {
        d.off -= dt;
        d.y -= dt * 5;
        d.y = max(d.y, colTop(d.x, d.z) + 0.5);
        show4('drone', { ...d, yaw: d.a, A: rgb8('#3a3f52'), roll: 0.4 });
        continue;
      }
      if (!n) {
        d.y += dt * 20;
        if (d.y > P.y + 130) {
          DRONES.splice(i, 1);
          continue;
        }
      }
      d.a += dt * 0.7;
      const tx = P.x + cos(d.a + i * 3) * 9,
        tz = P.z + sin(d.a + i * 3) * 9,
        k = ease(dt, 1.8);
      d.x = lerp(d.x, tx, k);
      d.z = lerp(d.z, tz, k);
      if (n) d.y = lerp(d.y, P.y + 11 + i * 2, k);
      show4('drone', { x: d.x, y: d.y, z: d.z, yaw: d.a, spin: G.time * 40, A: rgb8('#22305a'), B: rgb8('#fff') });
      if (n) {
        FLT.put(
          P.x + sin(G.time * 2 + i) * 1.4,
          floorAt(P.x, P.z, P.y, 1) + 0.06,
          P.z + cos(G.time * 1.7 + i) * 1.4,
          0,
          3.4,
          3.4,
          1,
          0.9,
          1,
          1.2,
          0.8
        );
        if (!G.v && hypot(P.x - d.x, P.z - d.z) < 13 && pv < 3) hold = 1;
      }
    }
    G.hold = clamp((G.hold || 0) + (hold && n ? dt / 2.6 : -dt * 1.5), 0, 1);
    if (G.hold >= 1) {
      G.hold = 0;
      const f = min(coins(), 20 * n);
      pay(-f);
      G.heat = 0;
      heatT = 0;
      talk4('cop', 'Rakshak 7', ['Stop! Challan: ' + f + ' coins.', 'Dheere chalo, dost. Have a safe day!']);
      for (const c of COPS) c.off = 0;
      event4('caught');
    }
  }
  /* the pulse of your suit: robots nap, blobs pop, broken machines wake up */
  function pulse4() {
    if (G.pulseT > 0) return;
    const p = G.p,
      R1 = 20 + G.up.pulse * 8;
    G.pulseT = 2.4 - G.up.pulse * 0.3;
    RINGS.push({ x: p.x, y: p.y, z: p.z, k: 3, t: 0 });
    V.uScan.value.set(p.x, p.y + 1, p.z, 0.1);
    G.scan = 0.1;
    sfx.tone(180, 1400, 0, 0.4, 0.2, 'sawtooth', 0.01);
    sfx.hiss(300, 4000, 0, 0.5, 0.3, 1);
    let n = 0;
    for (const c of [...COPS])
      if (hypot(c.x - p.x, c.z - p.z) < R1) {
        c.off = 7 + G.up.pulse * 2;
        n++;
      }
    for (const d of DRONES)
      if (hypot(d.x - p.x, d.y - p.y, d.z - p.z) < R1 + 6) {
        d.off = 6;
        n++;
      }
    for (const g of GLOOPS) if (hypot(g.x - p.x, g.z - p.z) < R1) popGloop(g);
    for (const a of ANIM) if (hypot(a.x - p.x, a.z - p.z) < 42) scan4(a.n);
    if (n) {
      G.heat = max(0, G.heat - 0.5 * n);
      tell4(n > 1 ? n + ' robots take a nap' : 'One robot takes a nap');
    }
    event4('pulse', p.x, p.z);
  }

  /* ----- night blobs: out in the wild after dark ----- */
  function popGloop(g) {
    if (g.dead) return;
    g.dead = 1;
    sparkle(g.x, g.y + 0.5, g.z, '#9a6bff', 20, 7);
    sfx.pop();
    for (let i = 0; i < 3; i++) dropBit(g.x, g.y + 0.6, g.z, 'glitch');
    if (random() < 0.6) dropCoin(g.x, g.y + 1, g.z);
    event4('gloop');
  }
  function gloopStep(dt) {
    const p = G.p,
      x = p.x,
      z = p.z,
      dark = V.uNite.value > 0.8 && city5 < 0.05 && !G.busy,
      want = dark ? (SMALL ? 3 : 6) : 0;
    if (GLOOPS.length < want && random() < dt * 0.8) {
      const a = random() * 6.3,
        d = 26 + random() * 20,
        gx = x + cos(a) * d,
        gz = z + sin(a) * d;
      if (hS(gx, gz) > 0.4 && offRoad(gx, gz) > 6 && !solidIn(gx, gz))
        GLOOPS.push({
          x: gx,
          y: colTop(gx, gz),
          z: gz,
          vx: 0,
          vy: 0,
          vz: 0,
          yaw: 0,
          t: random(),
          s: 0.8 + random() * 0.7,
          c: pickR(random, ['#5b2a9a', '#2a3a9a', '#1f6a5a']),
          g: 1
        });
    }
    for (let i = GLOOPS.length - 1; i >= 0; i--) {
      const g = GLOOPS[i],
        dx = p.x - g.x,
        dz = p.z - g.z,
        d = hypot(dx, dz);
      if (g.dead || d > 90 || (!dark && random() < dt)) {
        if (!g.dead) sparkle(g.x, g.y + 0.5, g.z, '#9a6bff', 8, 3);
        GLOOPS.splice(i, 1);
        continue;
      }
      g.t -= dt;
      if (g.g && g.t < 0) {
        g.g = 0;
        g.vy = 6.4;
        const s = d < 30 ? 4.4 : 2,
          a = d < 30 ? atan2(dx, dz) : random() * 6.3;
        g.vx = sin(a) * s;
        g.vz = cos(a) * s;
        g.yaw = a;
        if (d < 20) sfx.nearP(_w1.set(g.x, g.y, g.z), () => sfx.tone(160, 300, 0, 0.12, 0.1, 'triangle'));
      }
      if (!g.g) {
        g.vy -= 18 * dt;
        g.x += g.vx * dt;
        g.y += g.vy * dt;
        g.z += g.vz * dt;
        const f = floorAt(g.x, g.z, g.y, 0.8);
        if (g.y < f && g.vy < 0) {
          g.y = f;
          g.g = 1;
          g.t = 0.35 + random() * 0.7;
          dust(g.x, g.y, g.z, 2);
        }
      }
      const sq = g.g ? 1 - max(0, 0.15 - g.t) * 1.5 : 1.08;
      show4('gloop', { x: g.x, y: g.y, z: g.z, yaw: g.yaw, s: g.s * sq, A: rgb8(g.c), B: rgb8('#7affff') });
      if (!G.v && d < 0.9 * g.s + 0.4 && abs(p.y - g.y) < 1.6) {
        if (p.vy < -2 && p.y > g.y + 0.4) {
          popGloop(g);
          p.vy = 10;
          p.jumps = 1;
        } else if (!(p.hurt > 0)) {
          p.hurt = 1.2;
          p.vx = (-dx / (d || 1)) * -9;
          p.vz = (-dz / (d || 1)) * -9;
          p.vy = 6;
          p.ground = 0;
          const c = min(coins(), 3);
          if (c) pay(-c);
          sfx.oops();
          G.cam.shake = 0.4;
          tell4(c ? 'The blob nibbled ' + c + ' coins. Pulse with Q!' : 'Boing! Pulse with Q!');
        }
      } else if (G.v && d < CARS[G.v.n].w && G.v.f > 4) popGloop(g);
    }
    p.hurt = max(0, (p.hurt || 0) - dt);
  }
  /* draw all of them */
  function showLife() {
    const cx1 = cam4.position.x,
      cz1 = cam4.position.z;
    cam4.getWorldDirection(_w1);
    const fx = _w1.x,
      fz = _w1.z,
      vis = (x, z, r) => {
        const dx = x - cx1,
          dz = z - cz1;
        return dx * fx + dz * fz > -r - 24 && dx * dx + dz * dz < 330 * 330;
      },
      night = V.uNite.value;
    for (const L of [TRAF, LOOSE])
      for (const c of L) {
        if (!vis(c.x, c.z, 12)) continue;
        const S1 = CARS[c.n];
        if (S1.animal) {
          if (c != G.v) show4(c.n, c);
          else show4(c.n, c);
          continue;
        }
        if (c.n == 'police' && COPS.includes(c)) {
          const b = floor(G.time * 6) & 1;
          FLT.put(c.x, c.y + 0.08, c.z, 0, 9, 9, 1, b ? 1.4 : 0.05, 0.05, b ? 0.05 : 1.6, c.off > 0 ? 0 : 0.7 + night);
        }
        show4(c.n, c);
        if (c.who && S1.seat) rider5(c, c.who[0], c.who[1], c.who[2]);
        if (night > 0.3 && c.glow & 1 && S1.k == 'car') {
          const f0 = sin(c.yaw),
            f1 = cos(c.yaw),
            l = S1.l / 2;
          if (c != G.v)
            FLT.put(
              c.x + f0 * (l + 5.4),
              c.y + 0.07 + (c.pitch || 0) * 5,
              c.z + f1 * (l + 5.4),
              c.yaw,
              S1.w * 0.95,
              6.4,
              1,
              1,
              0.9,
              0.62,
              0.62 * night
            );
          FLT.put(
            c.x - f0 * (l + 0.5),
            c.y + 0.06,
            c.z - f1 * (l + 0.5),
            c.yaw,
            S1.w * 0.7,
            1.5,
            1,
            1,
            0.05,
            0.03,
            (c.brake ? 0.8 : 0.35) * night
          );
        }
        if (night > 0.3 && c.ground)
          FLT.put(
            c.x,
            c.y + 0.05,
            c.z,
            c.yaw,
            S1.w * 0.95,
            S1.l * 0.72,
            1,
            (c.B[0] / 255) ** 2.2,
            (c.B[1] / 255) ** 2.2,
            (c.B[2] / 255) ** 2.2,
            0.55 * night
          );
      }
    for (const q of PEDS) if (vis(q.x, q.z, 1)) show4(q.m, q);
    for (const a of ANIM) if (vis(a.x, a.z, 6)) show4(a.n, a);
    if (city5 > 0.02) {
      const i0 = round((cx1 - AX[0]) / 120),
        j0 = round((cz1 - SZ[0]) / 120);
      for (let i = i0 - 1; i <= i0 + 1; i++)
        for (let j = j0 - 1; j <= j0 + 1; j++) {
          const n = CN[i] && CN[i][j] !== undefined ? NODE[CN[i][j]] : null;
          if (!n || n.e.length < 3) continue;
          const a = hwX(i) + 0.9,
            b = hwZ(j) + 0.9;
          for (let q = 0; q < 4; q++) {
            const ax = q & 1,
              g = lightAt(n, ax),
              c = rgb8(['#ff2030', '#ffb02a', '#2dff8a'][g]);
            show4('tlight', {
              x: n.x + [-a, a, a, -a][q],
              y: 3.3,
              z: n.z + [b, b, -b, -b][q],
              yaw: [PI, PI / 2, 0, -PI / 2][q] + PI,
              A: c,
              ex: 0
            });
          }
        }
    }
  }
  function rider5(v, m, A, B1, o = {}) {
    const s = CARS[v.n].seat,
      w = seatAt(v, s[0], s[1], s[2]),
      u = {
        x: w.x,
        y: w.y,
        z: w.z,
        yaw: v.yaw,
        pitch: (v.pitch || 0) - (s[4] || 0),
        roll: v.roll,
        pose: s[3],
        A,
        B: B1,
        ph: v.ph,
        s: 1,
        ...o
      };
    show4(m, u);
  }
  BUILD.tlight = q =>
    q.part('body', [0, 0, 0], k => {
      k.cyl(0.1, 5.6, 0, 0, 0, '#262b3b', { n: 7 });
      k.box(0.1, 0.1, 2.6, 0, 5.4, 1.2, '#262b3b', 0.02);
      k.box(0.34, 0.95, 0.3, 0, 4.7, 2.4, '#15161d', 0.05);
      k.on('GA', () => {
        k.box(0.24, 0.24, 0.04, 0, 5.02, 2.56, 'white', 0.05);
        k.box(0.24, 0.24, 0.04, 0, 5.02, 2.24, 'white', 0.05);
        k.box(0.03, 5, 0.03, 0.1, 0.3, 0, mix('white', 'black', 0.5), 0.005);
      });
    });
