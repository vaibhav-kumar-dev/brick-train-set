  /* ----- The story of the seven Sparks, races, fares, towers, album and everything that is saved ----- */
  const SV = {
    v: 1,
    sparks: [],
    chips: [],
    album: {},
    cars: ['hatch', 'scoot'],
    done: {},
    races: {},
    towers: [],
    up: {},
    tokens: 0,
    rockets: 3,
    look: null,
    bag: null,
    built: null,
    dug: null,
    at: null,
    seen: {},
    best: {}
  };
  let saveT = 0;
  const saveSoon = () => {
    if (!saveT) saveT = 2.5;
  };
  function save4() {
    saveT = 0;
    SV.up = { ...G.up };
    SV.look = { ...G.look };
    SV.bag = { ...BAG };
    const b = [];
    for (const C4 of VOX.values()) for (const q of C4) b.push(q.i, q.j, q.y, q.t, q.r, q.sh);
    SV.built = b.slice(0, 24000);
    const d = [];
    for (const [k, e] of EDIT.m) d.push(k, round(e[0] * 5), e[1], e[2]);
    SV.dug = d.slice(0, 16000);
    if (!G.v || !CARS[G.v.n].air) SV.at = [round(G.p.x), round(G.p.z), +G.cam.yaw.toFixed(2), +sky5.t.toFixed(1)];
    store.set('nagar', JSON.stringify(SV));
  }
  function load4() {
    let o = null;
    try {
      o = JSON.parse(store.get('nagar') || 'null');
    } catch (e) {}
    if (!o || o.v != 1) return;
    Object.assign(SV, o);
    Object.assign(G.up, o.up || {});
    if (o.look) Object.assign(G.look, o.look);
    if (o.bag) Object.assign(BAG, o.bag);
    const b = o.built || [];
    for (let i = 0; i + 5 < b.length; i += 6) voxPut(b[i], b[i + 1], b[i + 2], b[i + 3], b[i + 4], b[i + 5]);
    const d = o.dug || [];
    for (let i = 0; i + 3 < d.length; i += 4) EDIT.m.set(d[i], [d[i + 1] / 5, d[i + 2], d[i + 3]]);
    editDirty = 1;
  }
  const earn4 = (n, why) => {
      n = round(n * (1 + (SV.sparks.length || 0) * 0.05));
      if (n > 0) pay(n);
      G.money = (G.money || 0) + n;
      pop4('+' + n, why);
    },
    own4 = n => {
      if (!SV.cars.includes(n)) SV.cars.push(n);
      tell4(CARS[n].t + ' stands in your garage. Call it with the phone.');
      saveSoon();
    };
  /* who is who */
  const WHO = {
    jugnu: ['Jugnu', '#ffe14d'],
    dadi: ['Dadi Volt', '#ff7a1f'],
    captain: ['Captain Patang', '#19b5ff'],
    mika: ['Mika Turbo', '#ff2e88'],
    prof: ['Professor Momo', '#9a6bff'],
    tara: ['Ranger Tara', '#3dff9e'],
    static: ['Mister Static', '#c9ced9'],
    cop: ['Rakshak 7', '#2a8cff'],
    p4: ['Kisan Chacha', '#ffd22e'],
    p1: ['Dolly didi', '#ff9ac0']
  };
  const STAND = [
    // the helpers stand at their places: who, x, z, look, colours
    { m: 'dadi', x: 0, z: 0, at: 'lab', A: '#ff7a1f', B: '#ffd22e' },
    { m: 'mika', x: 0, z: 0, at: 'garage', A: '#ff2e88', B: '#19e3ff' },
    { m: 'captain', x: -1560, z: 868, A: '#ff7a1f', B: '#3a3f4e' },
    { m: 'p1', x: 2168, z: 128, A: '#ff9ac0', B: '#19e3ff' },
    { m: 'tara', x: -2676, z: 104, A: '#3dbb5a', B: '#c98a4a' },
    { m: 'prof', x: MOMO[0] + 34, z: MOMO[1] + 30, A: '#f4f4f0', B: '#9a6bff' },
    { m: 'p4', x: -1096, z: -1470, A: '#fff', B: '#ff7a1f' }
  ];
  const blockSpot = t => {
    for (let j = 0; j < PLAN.length; j++) {
      const i = PLAN[j].indexOf(t);
      if (i >= 0) return [AX[i] + 60, SZ[j] + 60, i, j];
    }
    return [160, 140, 7, 8];
  };
  const HERE = {};
  function makeHere() {
    const g = blockSpot('G'),
      u = blockSpot('U');
    HERE.garage = [g[0], g[1] + 33];
    HERE.lab = [u[0], u[1] + 36];
    STAND[0].x = HERE.lab[0] + 7;
    STAND[0].z = HERE.lab[1] - 2;
    STAND[1].x = HERE.garage[0] - 9;
    STAND[1].z = HERE.garage[1] - 3;
    HERE.tower = [100, 262];
    for (const s of STAND) s.yaw = s.at ? 0 : 0;
  }
  /* places on the map, for the names and for travelling */
  const PLACES = [
    ['Neon Nagar', 100, 262, 'tower', '#ff2e88'],
    ['Coconut Beach', 2142, 60, 'palm', '#19e3ff'],
    ['Big wheel pier', 2250, 150, 'wheel', '#ff4fd8'],
    ['Port Patang', 706, 1560, 'ship', '#ffb02a'],
    ['Airport', -1480, 852, 'plane', '#bfeaff'],
    ['Lantern Keys', -92, 3172, 'sun', '#ff9a4a'],
    ['Croc Creek', -2500, 2110, 'croc', '#c8ff6a'],
    ['Tiger Plains', -2660, 100, 'paw', '#ff9a2e'],
    ['Mustard Fields', -1112, -1466, 'leaf', '#ffd93a'],
    ['Mount Momo', MOMO[0] + 40, MOMO[1] + 44, 'peak', '#dfeaff'],
    ['Camel Canyon', 1722, -2628, 'sun', '#ffb35a'],
    ['Loopland', 90, -1296, 'wheel', '#ff7ab8'],
    ['Dino Isle', DINO[0] - 336, DINO[1] - 6, 'paw', '#3dff9e'],
    ['Blue Lake', -1188, -2540, 'wave', '#7ad7ff'],
    ['Moti Nagar', MOTI[0], MOTI[1] + 40, 'pearl', '#ffc2dc']
  ];

  /* ----- what a mission can ask for ----- */
  let Q = null;
  const near4p = (x, z, r, y) => hypot(G.p.x - x, G.p.z - z) < r && (y == null || abs(G.p.y - y) < r + 3);
  const gy4 = (x, z) => max(0, colTop(x, z));
  const STEP = {
    talk: {
      start(s) {
        talk4(s.who, WHO[s.who] ? WHO[s.who][0] : s.who, s.say, () => (s.ok = 1));
      },
      step: s => s.ok
    },
    go: {
      step(s) {
        const y = s.y == null ? null : s.y;
        if (s.need == 'foot' && G.v) return false;
        if (
          s.need &&
          s.need != 'foot' &&
          (!G.v ||
            (s.need != G.v.n &&
              s.need != CARS[G.v.n].k &&
              !(s.need == 'animal' && CARS[G.v.n].animal) &&
              !(s.need == 'air' && CARS[G.v.n].air)))
        )
          return false;
        return near4p(s.x, s.z, s.r || 9, y);
      },
      at: s => [s.x, s.z, s.y]
    },
    get: {
      start(s) {
        if (!s.x && s.x !== 0) {
          s.x = G.p.x + 9;
          s.z = G.p.z + 4;
        }
        const w = CARS[s.n].k == 'boat' ? 0 : gy4(s.x, s.z),
          v = (s.v = newCar(s.n, s.x, w, s.z, s.yaw || 0, { a: s.a || '#ff2e88', b: s.b || '#19e3ff' }));
        v.stay = 1;
        v.mine = 1;
        if (CARS[s.n].animal) {
          v.tame = 1;
        }
        LOOSE.push(v);
      },
      step: s => G.v && G.v.n == s.n,
      at: s => (s.v ? [s.v.x, s.v.z, s.v.y + 1] : null)
    },
    rings: {
      start(s) {
        s.i = 0;
        s.t = s.time;
        s.L = s.L.map(q => [q[0], s.rel ? max(hS(q[0], q[2]), 0) + s.rel : q[1], q[2], 0]);
        for (let i = 0; i < s.L.length; i++) {
          const a = s.L[max(0, i - 1)],
            b = s.L[min(s.L.length - 1, i + 1)];
          s.L[i][3] = atan2(b[0] - a[0], b[2] - a[2]);
        }
      },
      step(s, dt) {
        if (s.i) s.t -= dt;
        const p = G.p,
          q = s.L[s.i],
          y = q[1] < 0 ? gy4(q[0], q[2]) : q[1];
        s.L.forEach((r, i) => {
          if (i < s.i || i > s.i + 3) return;
          const Y = r[1] < 0 ? max(gy4(r[0], r[2]), deckAt(r[0], r[2], 99, 0)) + 2.6 : r[1];
          show4(s.gate ? 'gate4' : 'ring4', {
            x: r[0],
            y: s.gate ? Y - 2.6 : Y,
            z: r[2],
            yaw: r[3],
            s: (s.gate ? 1 : s.rel || r[1] > 9 ? 2.1 : 1.25) * (i == s.i ? 1 + sin(G.time * 5) * 0.05 : 0.8),
            A: rgb8(i == s.i ? '#ffd93a' : '#19e3ff'),
            B: rgb8('#ff2e88')
          });
        });
        if (
          hypot(p.x - q[0], p.z - q[2]) < (s.gate ? 7.5 : s.rel || q[1] > 9 ? 9 : 5.6) &&
          (s.gate || abs(p.y + 1 - y) < (s.rel ? 12 : q[1] > 9 ? 9 : 7))
        ) {
          s.i++;
          s.t += s.gate ? 0 : 0;
          sfx.tone(700 + s.i * 60, 1300 + s.i * 60, 0, 0.16, 0.16, 'triangle');
          sparkle(q[0], max(y, p.y) + 1, q[2], '#ffd93a', 18, 9);
          G.nitro = min(1, G.nitro + 0.12);
          if (s.i >= s.L.length) return true;
        }
        if (s.t < 0) {
          fail4('Time is up. Try again!');
          return false;
        }
      },
      at: s => s.L[s.i] && [s.L[s.i][0], s.L[s.i][2], s.L[s.i][1] < 0 ? null : s.L[s.i][1]],
      hud: s => (s.time < 900 ? clock4(s.t) + '  ' : '') + s.i + ' / ' + s.L.length
    },
    collect: {
      start(s) {
        s.L = s.L || [];
        const r = rng(s.seed || 5);
        for (let t = 0; s.L.length < s.n && t < 400; t++) {
          const a = r() * 6.3,
            d = (s.r0 || 6) + r() * s.r,
            x = s.x + cos(a) * d,
            z = s.z + sin(a) * d;
          if (
            offRoad(x, z) < (s.road ? -9 : 3) ||
            (!s.sea && hS(x, z) < 0.3) ||
            (s.sea && hS(x, z) > -3) ||
            s.L.some(q => hypot(q.x - x, q.z - z) < 7)
          )
            continue;
          s.L.push({ x, z, y: null });
        }
        s.k0 = 0;
      },
      step(s) {
        let left = 0;
        for (const q of s.L) {
          if (q.got) continue;
          left++;
          if (hypot(q.x - G.p.x, q.z - G.p.z) > 260) continue;
          if (q.y == null) {
            if (!CHK.has(floor((q.x + HM) / CH) * 64 + floor((q.z + HM) / CH))) continue;
            q.y = s.sea ? hS(q.x, q.z) + 1.2 : floorAt(q.x, q.z, s.top || 400, 1) + 1.1;
          }
          show4(s.item || 'spark4', {
            x: q.x,
            y: q.y + sin(G.time * 2 + q.x) * 0.2,
            z: q.z,
            yaw: G.time * 1.4,
            s: s.size || 0.8,
            A: rgb8(s.c || '#ffe14d'),
            B: rgb8('#19e3ff')
          });
          FLT.put(q.x, q.y + 11, q.z, G.time * 0.2, 0.9, 0, 4, 0.9, 0.8, 0.25, 0.5, 12);
          if (hypot(q.x - G.p.x, q.z - G.p.z) < 3.2 + (G.v ? 2 : 0) && abs(q.y - G.p.y - 0.8) < 4.4) {
            q.got = 1;
            left--;
            sparkle(q.x, q.y, q.z, s.c || '#ffe14d', 20, 7);
            sfx.magic();
          }
        }
        s.left = left;
        return !left;
      },
      at(s) {
        let b = null,
          d = 1e9;
        for (const q of s.L)
          if (!q.got) {
            const e = hypot(q.x - G.p.x, q.z - G.p.z);
            if (e < d) {
              d = e;
              b = q;
            }
          }
        return b && [b.x, b.z, b.y];
      },
      hud: s => s.n - (s.left == null ? s.n : s.left) + ' / ' + s.n
    },
    jam: {
      start(s) {
        s.L = s.L.map(q => ({ x: q[0], z: q[1], y: q[2] == null ? null : q[2], off: 0 }));
      },
      step(s) {
        let left = 0;
        for (const q of s.L) {
          if (q.y == null && CHK.has(floor((q.x + HM) / CH) * 64 + floor((q.z + HM) / CH))) q.y = floorAt(q.x, q.z, s.top || 400, 1);
          const y = q.y == null ? 3 : q.y;
          show4('jam4', { x: q.x, y, z: q.z, yaw: G.time * (q.off ? 0.2 : 1.4), A: rgb8(q.off ? '#3dff9e' : '#ff2e55') });
          if (!q.off) {
            left++;
            if (random() < 0.2)
              FXB.add(q.x + (random() - 0.5) * 2, y + random() * 3, q.z + (random() - 0.5) * 2, 0, 1, 0, 0.12, 0.4, '#ff5a7a', 1);
          }
        }
        s.left = left;
        return !left;
      },
      on(s, k, x, z) {
        if (k == 'pulse')
          for (const q of s.L)
            if (!q.off && hypot(q.x - x, q.z - z) < 24 + G.up.pulse * 6) {
              q.off = 1;
              sparkle(q.x, (q.y || 3) + 2, q.z, '#3dff9e', 26, 8);
              sfx.pop();
            }
      },
      at: s => STEP.collect.at({ L: s.L.map(q => ({ x: q.x, z: q.z, y: q.y, got: q.off })) }),
      hud: s => s.L.filter(q => q.off).length + ' / ' + s.L.length + '   Q: pulse'
    },
    herd: {
      start(s) {
        s.L = s.L.map(([x, z]) => {
          const a = newBeast(s.n, x, z);
          a.s = 0.55;
          a.stay = 1;
          a.home = [x, z];
          ANIM.push(a);
          return a;
        });
        s.home = 0;
      },
      step(s) {
        s.home = 0;
        let prev = G.p;
        for (const a of s.L) {
          if (a.in) {
            s.home++;
            continue;
          }
          FLT.put(a.x, a.y + 9, a.z, 0, 0.8, 0, 4, 1, 0.8, 0.2, 0.5, 10);
          if (!a.follow && hypot(a.x - G.p.x, a.z - G.p.z) < 7) {
            a.follow = prev;
            hearts(a.x, a.y + 1.4, a.z);
            animalVoice(a.n);
            a.gapp = 1;
          }
          if (a.follow) {
            prev = a;
            if (hypot(a.x - s.x, a.z - s.z) < 16) {
              a.in = 1;
              a.follow = null;
              a.home = [s.x, s.z];
              hearts(a.x, a.y + 1.4, a.z);
              sfx.magic();
              earn4(15, 'Home again');
            }
          }
        }
        return s.home >= s.L.length;
      },
      at(s) {
        const f = s.L.filter(a => a.follow).length,
          w = s.L.filter(a => !a.follow && !a.in);
        if (!w.length || f >= 3) return [s.x, s.z];
        let b = null,
          d = 1e9;
        for (const a of w) {
          const e = hypot(a.x - G.p.x, a.z - G.p.z);
          if (e < d) {
            d = e;
            b = a;
          }
        }
        return [b.x, b.z, b.y];
      },
      hud: s => s.home + ' / ' + s.L.length + ' home',
      end(s) {
        for (const a of s.L) a.stay = 0;
      }
    },
    chase: {
      start(s) {
        const a = nearNode(G.p.x + sin(G.cam.yaw) * 90, G.p.z + cos(G.cam.yaw) * 90),
          L = NODE[a].e.map(i => EDGE[i]).filter(e => e.k != 4);
        const e = L[0],
          c = (s.c = putCar(e, min(20, e.len / 3), e.a == a ? 1 : -1, { n: 'van', a: '#3a3f52', b: '#c9ced9' }));
        c.keep = 1;
        c.tv = s.v || 19;
        s.hp = 1;
        s.t = 0;
      },
      step(s, dt) {
        const c = s.c,
          d = hypot(c.x - G.p.x, c.z - G.p.z);
        s.t += dt;
        c.tv = (s.v || 19) * (d > 130 ? 0.45 : d > 60 ? 0.8 : 1);
        c.wait = 0;
        if (!TRAF.includes(c) && !LOOSE.includes(c)) {
          fail4('Mister Static got away. Try again!');
          return false;
        }
        if (LOOSE.includes(c)) {
          s.hp -= 0.34;
          c.loose = 0;
          const i = LOOSE.indexOf(c);
          backOnRoad(c, i);
          if (LOOSE.includes(c)) {
            c.loose = 0.4;
          }
          tell4('Got him! Again!');
        }
        if (d < 12 && G.v) s.hp -= dt * 0.16;
        if (random() < dt * 8) FXB.add(c.x, c.y + 2.4, c.z, 0, 1.4, 0, 0.3, 0.7, s.hp < 0.5 ? '#ff7a4a' : '#c9ced9', s.hp < 0.5 ? 1 : 0, 1);
        FLT.put(c.x, c.y + 14, c.z, 0, 1.2, 0, 4, 1, 0.2, 0.3, 0.6, 12);
        if (s.hp <= 0) {
          c.keep = 0;
          c.off = 9;
          sparkle(c.x, c.y + 1, c.z, '#ffe14d', 40, 10);
          return true;
        }
      },
      at: s => [s.c.x, s.c.z],
      hud: s => 'Van ' + round(max(0, s.hp) * 100) + ' %'
    },
    race: {
      start(s) {
        raceUp(s);
      },
      step: (s, dt) => raceStep(s, dt),
      at: s => s.G[s.i] && [s.G[s.i][0], s.G[s.i][1]],
      hud: s => (s.cd > 0 ? 'Ready?' : 'Place ' + s.place + ' / ' + (s.R.length + 1) + '   ' + clock4(s.t)),
      end(s) {
        G.stop = 0;
      }
    },
    count: {
      start(s) {
        s.k0 = 0;
      },
      step: s => s.k0 >= s.n,
      on(s, k, a) {
        if (k == s.ev && (s.a == null || s.a == a)) s.k0++;
      },
      at: s => (s.x == null ? null : [s.x, s.z]),
      hud: s => min(s.k0, s.n) + ' / ' + s.n
    },
    high: {
      step: s => G.p.y > s.y && near4p(s.x, s.z, s.r),
      at: s => [s.x, s.z, s.y],
      hud: s => round(max(0, G.p.y)) + ' / ' + s.y + ' m'
    },
    show: {
      start(s) {
        s.f && s.f();
        if (s.P) s.sh = G.shot = { P: s.P, t: 0, f: () => (s.ok = 1) };
        else s.ok = 1;
      },
      step: s => s.ok || G.shot != s.sh
    },
    drop: {
      start(s) {
        s.t = s.time;
        if (s.who) {
          const w = seatAt(G.v || G.p, 0, 0, 0);
        }
      },
      step(s, dt) {
        s.t -= dt;
        if (s.t < 0) {
          fail4('Too late. Try another one!');
          return false;
        }
        const sp = G.v ? hypot(G.v.vx, G.v.vz) : 0;
        FLT.put(s.x, gy4(s.x, s.z) + 0.1, s.z, 0, 6, 6, 6, 1, 0.85, 0.2, 1);
        return near4p(s.x, s.z, 9) && sp < 4;
      },
      at: s => [s.x, s.z],
      hud: s => clock4(s.t)
    }
  };
  BUILD.jam4 = q =>
    q.part('body', [0, 0, 0], k => {
      k.box(1.4, 0.4, 1.4, 0, 0, 0, '#22242e', 0.08);
      k.box(0.9, 1.6, 0.9, 0, 0.4, 0, '#3a3f52', 0.12);
      k.on('T', () => k.box(0.7, 0.6, 0.04, 0, 1.1, 0.45, 'white', 0.02));
      k.on('GA', () => {
        k.box(1, 0.1, 1, 0, 0.6, 0, 'white', 0.02);
        k.ball(0.2, 0, 3.1, 0, 'white', 9);
      });
      k.rod([0, 2, 0], [0, 3, 0], 0.06, 'steel', 6);
      for (const s of [-1, 1]) k.rod([0, 2.6, 0], [s * 0.6, 3, 0], 0.04, 'steel', 5);
    });
  const clock4 = t => {
    t = max(0, t);
    return floor(t / 60) + ':' + String(floor(t % 60)).padStart(2, '0');
  };
  function startQ(M2, from = 0) {
    if (Q) endQ(0);
    Q = { M: M2, n: from - 1, S: JSON.parse(JSON.stringify(M2.steps, (k, v) => (typeof v == 'function' ? undefined : v))) };
    M2.steps.forEach((s, i) => {
      if (s.f) Q.S[i].f = s.f;
      Q.S[i].txt = s.t;
    });
    G.fail = 0;
    nextQ();
  }
  function nextQ() {
    const o = Q.S[Q.n];
    if (o && STEP[o.k].end) STEP[o.k].end(o);
    Q.n++;
    if (o && Q.n > 0 && o.k != 'talk' && o.k != 'show') sfx.tone(660, 990, 0, 0.2, 0.14, 'triangle');
    const s = Q.S[Q.n];
    if (!s) return doneQ();
    if (STEP[s.k].start) STEP[s.k].start(s);
    Q.way = null;
    if (s.k != 'talk' && s.k != 'show') Q.save = Q.n;
    card4();
  }
  function doneQ() {
    const M2 = Q.M;
    Q = null;
    SV.done[M2.id] = (SV.done[M2.id] || 0) + 1;
    if (M2.end) M2.end();
    if (M2.spark != null && !SV.sparks.includes(M2.spark)) {
      SV.sparks.push(M2.spark);
      sparkCome(M2.spark);
    } else if (!M2.quiet) banner4('Mission done', M2.t);
    if (M2.pay) earn4(M2.pay, M2.t);
    sfx.cheer();
    fireworks(G.p.x, G.p.y, G.p.z, 4);
    saveSoon();
    card4();
    marks4();
  }
  function endQ(say) {
    if (!Q) return;
    const s = Q.S[Q.n];
    if (s && STEP[s.k].end) STEP[s.k].end(s);
    G.stop = 0;
    const M2 = Q.M;
    Q = null;
    if (say) banner4('Mission left', M2.t + '. You can start it again on the map.');
    card4();
    marks4();
  }
  function fail4(why) {
    if (!Q || Q.bad) return;
    const M2 = Q.M,
      n = Q.save || 0;
    Q.bad = 1;
    const s = Q.S[Q.n];
    if (s && STEP[s.k].end) STEP[s.k].end(s);
    G.stop = 0;
    sfx.oops();
    ask4(why, [
      ['Try again', () => startQ(M2, n)],
      [
        'Later',
        () => {
          Q = null;
          card4();
          marks4();
        }
      ]
    ]);
  }
  const event4 = (k, a, b) => {
    if (Q) {
      const s = Q.S[Q.n];
      if (s && STEP[s.k].on) STEP[s.k].on(s, k, a, b);
    }
    if (k == 'enter') {
      if (CARS[a] && CARS[a].animal) scan4(a);
    }
  };
  function questStep(dt) {
    if (saveT > 0 && (saveT -= dt) <= 0) save4();
    if (!Q || Q.bad) return;
    const s = Q.S[Q.n];
    if (s && STEP[s.k].step(s, dt) && Q && !Q.bad) nextQ();
  }

  /* races: other drivers run along the same roads */
  const cnr = (i, j) => CN[i][j];
  function pathOf(L) {
    const P = [],
      add = (x, z, y) => {
        const a = P[P.length - 1];
        if (a && hypot(a[0] - x, a[1] - z) < 2) return;
        P.push([x, z, y]);
      };
    for (let i = 1; i < L.length; i++) {
      const R1 = route(L[i - 1], L[i]) || [];
      for (const [e, d] of R1) {
        const q = d > 0 ? e.P : [...e.P].reverse();
        for (const p of q) add(p[0], p[1], p[2]);
      }
    }
    const S1 = [0];
    for (let i = 1; i < P.length; i++) S1.push(S1[i - 1] + hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    return { P, S: S1, len: S1[S1.length - 1] };
  }
  function alongP(T, s, off) {
    const S1 = T.S;
    s = clamp(s, 0, T.len - 0.1);
    let a = 0,
      b = S1.length - 1;
    while (b - a > 1) {
      const m = (a + b) >> 1;
      if (S1[m] <= s) a = m;
      else b = m;
    }
    const t = (s - S1[a]) / (S1[a + 1] - S1[a] || 1),
      p = T.P[a],
      q = T.P[a + 1],
      dx = q[0] - p[0],
      dz = q[1] - p[1],
      l = hypot(dx, dz) || 1;
    return { x: p[0] + dx * t + (dz / l) * off, z: p[1] + dz * t - (dx / l) * off, y: p[2] + (q[2] - p[2]) * t, yaw: atan2(dx, dz) };
  }
  const RACES = [
    {
      id: 'r0',
      t: 'Neon Sprint',
      c: '#ff2e88',
      v: 25,
      cars: ['taxi', 'sport', 'hatch'],
      pay: 80,
      L: () => [cnr(7, 10), cnr(12, 10), cnr(12, 6), cnr(9, 6), cnr(9, 2), cnr(5, 2), cnr(5, 7), cnr(7, 7)]
    },
    {
      id: 'r1',
      t: 'Beach Run',
      c: '#19e3ff',
      v: 30,
      cars: ['sport', 'suv', 'bike'],
      pay: 100,
      L: () => [WAYP.e2, nearNode(2020, 640), nearNode(2020, -900), nearNode(1890, -900), nearNode(1890, -200)]
    },
    { id: 'r2', t: 'Island Hop', c: '#ff9a4a', v: 33, cars: ['sport', 'sport', 'bike'], pay: 130, L: () => [WAYP.p2, WAYP.k9] },
    { id: 'r3', t: 'Momo Climb', c: '#dfeaff', v: 27, cars: ['suv', 'sport', 'bike'], pay: 150, L: () => [WAYP.m1, WAYP.m9] },
    {
      id: 'r4',
      t: 'Canyon Dust',
      c: '#ffb35a',
      v: 26,
      cars: ['suv', 'monster', 'bike'],
      pay: 130,
      L: () => [WAYP.c2, WAYP.t2, WAYP.c1, WAYP.c2]
    },
    {
      id: 'r5',
      t: 'Grand Tour',
      c: '#ffd93a',
      v: 34,
      cars: ['sport', 'bike', 'sport'],
      pay: 240,
      L: () => [WAYP.w0, WAYP.a2, WAYP.a3, WAYP.a4, WAYP.a5, WAYP.m1, WAYP.f3, WAYP.f1, WAYP.w0]
    }
  ];
  function raceUp(s) {
    const D = RACES.find(r => r.id == s.id) || s,
      T = (s.T = pathOf(D.L()));
    s.G = [];
    const n = clamp(round(T.len / 210), 5, 26);
    for (let i = 1; i <= n; i++) {
      const p = alongP(T, (T.len * i) / n - (i == n ? 6 : 0), 0);
      s.G.push([p.x, p.z, p.yaw, p.y]);
    }
    s.i = 0;
    s.t = 0;
    s.cd = 3.8;
    s.v = D.v;
    s.R = D.cars.map((n, i) => {
      const c = newCar(n, 0, 0, 0, 0, { a: NEONS[(i * 2) % 8], b: NEONS[(i * 3 + 1) % 8] });
      return { c, s: 9 + i * 7, off: i % 2 ? 2.6 : -2.6, v: 0, k: 0.94 + i * 0.05, who: 'p' + ((i * 2 + 5) % 9) };
    });
    const a = alongP(T, 4, 0);
    if (G.v) {
      const v = G.v;
      v.x = a.x + cos(a.yaw) * 5.4 * -1;
      v.z = a.z + sin(a.yaw) * 5.4;
      v.y = max(a.y, floorAt(v.x, v.z, a.y, 2));
      v.yaw = a.yaw;
      v.vx = v.vz = v.f = v.yr = 0;
      v.ground = 1;
      G.cam.yaw = a.yaw;
      G.cam.still = 9;
    }
    G.stop = 9;
    s.place = 1;
    for (let i = TRAF.length - 1; i >= 0; i--) if (hypot(TRAF[i].x - a.x, TRAF[i].z - a.z) < 60) TRAF.splice(i, 1);
  }
  function raceStep(s, dt) {
    const o = s.cd;
    if (s.cd > 0) {
      s.cd -= dt;
      G.stop = 9;
      if (Math.ceil(o - 0.8) != Math.ceil(s.cd - 0.8) && s.cd > 0.7) {
        big4(Math.ceil(s.cd - 0.8) + '');
        sfx.tone(440, 440, 0, 0.18, 0.2, 'square');
      }
      if (s.cd <= 0.8 && o > 0.8) {
        big4('GO!');
        sfx.tone(880, 880, 0, 0.5, 0.2, 'square');
        s.cd = 0;
        G.stop = 0;
      }
    } else s.t += dt;
    if (!G.v) {
      s.out = (s.out || 0) + dt;
      if (s.out > 8) {
        fail4('You left the race.');
        return false;
      }
    } else s.out = 0;
    const p = G.p,
      g = s.G[s.i],
      me = ((s.i + (g ? 1 - min(1, hypot(p.x - g[0], p.z - g[1]) / (s.T.len / s.G.length)) : 0)) / s.G.length) * s.T.len;
    let place = 1;
    s.R.forEach((r, i) => {
      if (s.cd <= 0) {
        const gap = r.s - me,
          k = gap > 60 ? 0.8 : gap < -60 ? 1.22 : 1,
          a = alongP(s.T, r.s + 12, 0),
          b = alongP(s.T, r.s, 0),
          bend = abs(wrapA(a.yaw - b.yaw));
        r.v = lerp(r.v, s.v * r.k * k * (1 - min(0.5, bend * 0.55)), ease(dt, 0.9));
        r.s += r.v * dt;
      }
      const w = alongP(s.T, r.s, r.off + sin(s.t * 0.5 + i * 2) * 1.2),
        c = r.c;
      const oy = c.yaw;
      c.x = w.x;
      c.z = w.z;
      c.y = lerp(c.y || w.y, max(w.y, colTop(w.x, w.z)), 1);
      c.yaw = s.t < 0.1 ? w.yaw : turnTo(c.yaw, w.yaw, ease(dt, 6));
      c.spin += (r.v * dt) / 0.38;
      c.steer = clamp(wrapA(w.yaw - oy) * 2, -0.4, 0.4);
      c.roll = CARS[c.n].two ? clamp(-wrapA(w.yaw - oy) * 2, -0.4, 0.4) : 0;
      c.glow = V.uNite.value > 0.3 ? 1 : 0;
      c.vx = sin(c.yaw) * r.v;
      c.vz = cos(c.yaw) * r.v;
      if ((r.s > me && r.s < s.T.len) || r.s >= s.T.len) place++;
      if (hypot(c.x - cam4.position.x, c.z - cam4.position.z) < 420) {
        show4(c.n, c);
        if (CARS[c.n].seat) rider5(c, r.who, c.A, rgb8('#22242e'));
      }
      if (G.v && s.cd <= 0) {
        const dx = G.v.x - c.x,
          dz = G.v.z - c.z,
          d = hypot(dx, dz);
        if (d < 2.6 && d > 0.01) {
          G.v.x += (dx / d) * (2.6 - d);
          G.v.z += (dz / d) * (2.6 - d);
          r.off = clamp(r.off - Math.sign(dx * cos(c.yaw) - dz * sin(c.yaw)) * dt * 6, -7, 7);
        }
      }
    });
    s.place = place;
    if (!g) return true;
    for (let i = s.i; i < min(s.G.length, s.i + 2); i++) {
      const q = s.G[i],
        y = max(q[3], colTop(q[0], q[1]));
      show4('gate4', { x: q[0], y, z: q[1], yaw: q[2], A: rgb8(i == s.i ? '#ffd93a' : '#19e3ff') });
    }
    if (hypot(p.x - g[0], p.z - g[1]) < 13) {
      s.i++;
      G.nitro = min(1, G.nitro + 0.16);
      sfx.tone(700, 1200, 0, 0.14, 0.14, 'triangle');
      if (s.i >= s.G.length) {
        const k = s.place,
          id = s.id || Q.M.id,
          b = SV.races[id];
        if (!b || s.t < b.t) SV.races[id] = { t: +s.t.toFixed(1), k: min(k, b ? b.k : 9) };
        banner4(k == 1 ? 'You won!' : k == 2 ? 'Second place' : 'Place ' + k, 'Time ' + clock4(s.t));
        earn4(k == 1 ? 60 : k == 2 ? 35 : 15, 'Race');
        s.won = k;
        if (s.need && k > s.need) {
          fail4('You need place ' + s.need + ' or better.');
          return false;
        }
        return true;
      }
    }
  }

  /* ----- the story ----- */
  const STORY = [
    {
      id: 'm0',
      t: 'A light in the dark',
      who: 'jugnu',
      spark: 0,
      pay: 60,
      at: () => HERE.tower,
      steps: () => {
        const [x, z] = HERE.tower;
        return [
          {
            k: 'talk',
            who: 'jugnu',
            say: [
              'Namaste! I am Jugnu, the firefly of the great tower.',
              'Mister Static stole our seven Sparks. Without them the giant light animals sleep.',
              'You have a cyber suit. Help me bring the Sparks back!'
            ]
          },
          { k: 'count', ev: 'pulse', n: 1, t: 'Press Q for your pulse. It wakes up machines.', tt: 'Tap PULSE. It wakes up machines.' },
          { k: 'get', n: 'sport', x: x + 26, z: z + 12, yaw: PI / 2, t: 'Get into the pink car', a: '#ff2e88', b: '#ffd93a' },
          {
            k: 'rings',
            gate: 1,
            time: 95,
            t: 'Drive through the gates',
            L: [
              [220, -1, 280],
              [340, -1, 320],
              [460, -1, 320],
              [460, -1, 200],
              [460, -1, 90],
              [340, -1, 80],
              [340, -1, -40]
            ]
          },
          {
            k: 'talk',
            who: 'jugnu',
            say: [
              'Look up! Static dropped power cells on the roofs of the little lanes.',
              'Run at a wall to climb it. Jump twice. Press G to throw your rope.'
            ]
          },
          {
            k: 'collect',
            n: 4,
            x: AX[7] + 60,
            z: SZ[3] + 60,
            r: 40,
            r0: 8,
            road: 1,
            top: 30,
            item: 'spark4',
            c: '#19e3ff',
            t: 'Collect 4 power cells on the roofs',
            seed: 9
          },
          { k: 'talk', who: 'jugnu', say: ['The first Spark! Watch the sky!'] }
        ];
      }
    },
    {
      id: 'm1',
      t: 'Turbo in the night',
      who: 'mika',
      spark: 1,
      pay: 100,
      need: 1,
      at: () => HERE.garage,
      steps: () => [
        {
          k: 'talk',
          who: 'mika',
          say: [
            'Hey! I am Mika Turbo. You want the fast Spark?',
            'Static hides it in his grey van. Show me first that you can drive. Second place is enough.'
          ]
        },
        { k: 'get', n: 'sport', x: HERE.garage[0] + 6, z: HERE.garage[1] + 4, yaw: PI / 2, t: 'Take my car', a: '#19e3ff', b: '#ff2e88' },
        { k: 'race', id: 'r0', need: 3, t: 'Race through the town' },
        { k: 'talk', who: 'mika', say: ['Not bad! There is the van! Bump it or stay close until it stops!'] },
        { k: 'chase', v: 18, t: 'Stop the grey van' },
        { k: 'talk', who: 'mika', say: ['Ha! He ran away and left the Spark. Keep the car, dost.'] }
      ],
      end: () => own4('sport')
    },
    {
      id: 'm2',
      t: 'Wind under the wings',
      who: 'captain',
      spark: 2,
      pay: 120,
      need: 1,
      at: () => [STAND[2].x, STAND[2].z],
      steps: () => [
        {
          k: 'talk',
          who: 'captain',
          say: [
            'Captain Patang, at your service!',
            'The wind Spark flies round the great tower, tied to a kite. Only a pilot can reach it.',
            'Take my plane. W for speed, Space to climb, A and D to turn.'
          ]
        },
        { k: 'get', n: 'plane', x: -1850, z: 1230, yaw: PI / 2, t: 'Get into the plane on the runway', a: '#ff7a1f', b: '#19b5ff' },
        {
          k: 'rings',
          time: 200,
          t: 'Fly through the rings',
          L: [
            [-1300, 26, 1230],
            [-1060, 60, 1160],
            [-860, 95, 960],
            [-640, 130, 700],
            [-420, 160, 440],
            [-120, 190, 330],
            [220, 215, 300],
            [420, 230, 100],
            [300, 245, -120],
            [20, 250, -80],
            [-60, 255, 120],
            [60, 262, 300]
          ]
        },
        {
          k: 'talk',
          who: 'captain',
          say: ['Shabash! What a flight! The Spark is yours.', 'Jump out and open your glider, or bring my plane home. As you like!']
        }
      ],
      end: () => own4('plane')
    },
    {
      id: 'm3',
      t: 'Deep blue',
      who: 'p1',
      spark: 3,
      pay: 120,
      need: 1,
      at: () => [STAND[3].x, STAND[3].z],
      steps: () => [
        {
          k: 'talk',
          who: 'p1',
          say: ['Hi, I am Dolly didi. My dolphins saw a light under the sea.', 'Take the jet ski and follow the rings. Then dive down.']
        },
        { k: 'get', n: 'jetski', x: 2290, z: 190, yaw: PI / 2, t: 'Get on the jet ski by the pier', a: '#ff4fd8', b: '#19e3ff' },
        {
          k: 'rings',
          time: 110,
          t: 'Follow the rings on the water',
          L: [
            [2380, 1.4, 230],
            [2470, 1.4, 160],
            [2520, 1.4, 40],
            [2450, 1.4, -80],
            [2540, 1.4, -200],
            [2440, 1.4, -320],
            [2520, 1.4, -440]
          ]
        },
        {
          k: 'collect',
          n: 5,
          sea: 1,
          x: 2520,
          z: -470,
          r: 46,
          r0: 6,
          item: 'spark4',
          c: '#7affff',
          t: 'Jump into the water and dive for 5 lights',
          seed: 3
        },
        { k: 'talk', who: 'p1', say: ['Wah! The sea Spark! The dolphins will dance tonight.'] }
      ],
      end: () => own4('jetski')
    },
    {
      id: 'm4',
      t: 'The little herd',
      who: 'tara',
      spark: 4,
      pay: 120,
      need: 2,
      at: () => [STAND[4].x, STAND[4].z],
      steps: () => {
        const [x, z] = [STAND[4].x, STAND[4].z];
        return [
          {
            k: 'talk',
            who: 'tara',
            say: ['Ranger Tara here. The noise of Static scared my baby elephants.', 'Ride Gajju, the big one. The little ones follow him.']
          },
          { k: 'get', n: 'eleph', x: x + 14, z: z + 16, t: 'Climb on Gajju the elephant' },
          {
            k: 'herd',
            n: 'eleph',
            x,
            z,
            L: [
              [x - 190, z - 120],
              [x - 130, z + 190],
              [x + 170, z - 170],
              [x - 260, z + 40]
            ],
            t: 'Find 4 babies and bring them home'
          },
          {
            k: 'jam',
            L: [
              [x + 90, z - 60],
              [x - 70, z - 90],
              [x + 40, z + 130]
            ],
            t: 'Switch off the 3 noise boxes'
          },
          { k: 'talk', who: 'tara', say: ['Listen, how quiet! A Spark was in the last box. It belongs to the tiger of light.'] }
        ];
      }
    },
    {
      id: 'm5',
      t: 'Bells of Mount Momo',
      who: 'prof',
      spark: 5,
      pay: 140,
      need: 2,
      at: () => [STAND[5].x, STAND[5].z],
      steps: () => {
        const [x, z] = MOMO;
        return [
          {
            k: 'talk',
            who: 'prof',
            say: [
              'Ah, a visitor on top of the world! I am Professor Momo.',
              'Three weather machines are broken. They hold the snow Spark in a cloud.',
              'Wake them with your pulse. Then fly down with your glider: jump, jump, jump!'
            ]
          },
          {
            k: 'jam',
            L: [
              [x + 120, z + 60],
              [x - 110, z + 90],
              [x + 20, z - 150]
            ],
            t: 'Pulse at the 3 weather machines'
          },
          {
            k: 'rings',
            time: 120,
            t: 'Glide down through the rings',
            rel: 12,
            L: [
              [x, 0, z - 96],
              [x - 10, 0, z - 200],
              [x - 25, 0, z - 310],
              [x - 40, 0, z - 430],
              [x - 55, 0, z - 550],
              [x - 70, 0, z - 680],
              [x - 80, 0, z - 800]
            ]
          },
          { k: 'talk', who: 'prof', say: ['Marvellous! I saw it all through my telescope. The snow Spark is free!'] }
        ];
      }
    },
    {
      id: 'm6',
      t: 'Dino Raja',
      who: 'jugnu',
      spark: 6,
      pay: 160,
      need: 4,
      at: () => [DINO[0] - 330, DINO[1] + 6],
      steps: () => {
        const [x, z] = DINO;
        return [
          {
            k: 'talk',
            who: 'jugnu',
            say: [
              'Dino Isle! They say that machines grow like plants here.',
              'The last Spark sleeps in the volcano. Only Dino Raja knows the way.'
            ]
          },
          {
            k: 'collect',
            n: 5,
            x: x - 200,
            z: z + 40,
            r: 120,
            r0: 10,
            item: 'egg4',
            c: '#ffd9a0',
            size: 1,
            t: 'Collect 5 lost dino eggs',
            seed: 21
          },
          { k: 'get', n: 'rex', x: x - 196, z: z + 22, t: 'Dino Raja thanks you. Climb on his back!', a: '#4fae49', b: '#ff7a1f' },
          {
            k: 'jam',
            L: [
              [x - 120, z - 150],
              [x + 120, z + 170],
              [x + 230, z - 60],
              [x - 60, z + 200]
            ],
            t: 'Smash the 4 jammers with Dino Raja (Q)'
          },
          { k: 'go', x: x + 90, z: z - 60, r: 74, y: null, t: 'Run up to the volcano' },
          {
            k: 'talk',
            who: 'jugnu',
            say: ['ROAR! The fire Spark! Now we have all seven.', 'But look at the town: a storm! Mister Static is there with his airship!']
          }
        ];
      },
      end: () => own4('rex')
    },
    {
      id: 'm7',
      t: 'The storm of Mister Static',
      who: 'static',
      pay: 400,
      need: 7,
      at: () => HERE.tower,
      steps: () => [
        {
          k: 'show',
          f: () => {
            G.storm = 1;
            sky5.t = 20.4;
            G.ship = { x: 160, y: 190, z: 60 };
          },
          P: [
            [-160, 60, 420, 160, 190, 60, 4],
            [420, 120, 260, 160, 200, 60, 3],
            [420, 120, 260, 160, 200, 60, 1]
          ]
        },
        {
          k: 'talk',
          who: 'static',
          say: [
            'Krrrzzz! Look at me! Everybody look at ME!',
            'My storm will switch off every light in town. Then you must watch MY channel!'
          ]
        },
        {
          k: 'get',
          n: 'fly',
          x: HERE.tower[0] + 20,
          z: HERE.tower[1] + 14,
          yaw: PI / 2,
          t: 'Take the flying car',
          a: '#ff2e88',
          b: '#ffd93a'
        },
        { k: 'orbs', n: 6, t: 'Fly round the airship and pulse the 6 antennas (Q)' },
        {
          k: 'show',
          f: () => {
            G.storm = 0;
            sky5.wantRain = 0;
            sky5.wantCloud = 0.35;
            G.shipFall = 1;
            fireworks(160, 60, 60, 14);
          },
          P: [
            [40, 70, 330, 160, 170, 60, 4],
            [0, 24, 330, 100, 60, 200, 4],
            [0, 24, 330, 100, 60, 200, 1]
          ]
        },
        {
          k: 'talk',
          who: 'static',
          say: ['Kzzt... you win. I only wanted somebody to watch me.', 'Nobody turns on an old television any more...']
        },
        {
          k: 'talk',
          who: 'jugnu',
          say: ['Then come to our light festival! You can run the big screens!', 'Look up, everybody! The lights are back!']
        }
      ],
      end: () => {
        G.fest = 90;
        own4('fly');
        own4('monster');
        SV.tokens += 3;
        HOLOSP.push({ k: 'holo', x: 160, z: 140, y: 372, i: 2, n: 'jugnu', stay: 1 });
        banner4('Neon Nagar shines again', 'You brought all the light back', 0, 1);
      }
    }
  ];
  STEP.orbs = {
    start(s) {
      s.L = Array.from({ length: s.n }, (_, i) => ({ a: (i / s.n) * 6.283, off: 0 }));
    },
    step(s, dt) {
      const S1 = G.ship || { x: 160, y: 190, z: 60 };
      s.w = (s.w || 0) + dt * 0.13;
      let left = 0;
      s.L.forEach((q, i) => {
        const a = q.a + s.w;
        q.x = S1.x + cos(a) * 30;
        q.y = S1.y + 6 + sin(i * 2.1) * 12;
        q.z = S1.z + sin(a) * 40;
        if (!q.off) {
          left++;
          show4('jam4', { x: q.x, y: q.y, z: q.z, yaw: G.time * 2, s: 2.2, A: rgb8('#ff2e55') });
          if (random() < dt * 5)
            FXB.add(q.x, q.y + 4, q.z, (random() - 0.5) * 8, (random() - 0.5) * 8, (random() - 0.5) * 8, 0.4, 0.5, '#ff5a7a', 1);
        }
      });
      s.left = left;
      if (random() < dt * 0.5) {
        sky5.flash = 0.8;
        sfx.hiss(200, 60, 0, 1, 0.4, 0.6);
      }
      return !left;
    },
    on(s, k) {
      if (k == 'pulse')
        for (const q of s.L)
          if (!q.off && hypot(q.x - G.p.x, q.y - G.p.y, q.z - G.p.z) < 34 + G.up.pulse * 6) {
            q.off = 1;
            sparkle(q.x, q.y, q.z, '#ffe14d', 50, 16);
            sfx.pop();
            sfx.magic();
            G.cam.shake = 0.5;
            if (G.ship) G.ship.hit = 0.6;
          }
    },
    at(s) {
      let b = null,
        d = 1e9;
      for (const q of s.L)
        if (!q.off) {
          const e = hypot(q.x - G.p.x, q.y - G.p.y, q.z - G.p.z);
          if (e < d) {
            d = e;
            b = q;
          }
        }
      return b && [b.x, b.z, b.y];
    },
    hud: s => s.L.filter(q => q.off).length + ' / ' + s.n + '   Q: pulse'
  };
  BUILD.egg4 = q =>
    q.part('body', [0, 0, 0], k => {
      k.lathe(
        [
          [0, -0.5],
          [0.4, -0.3],
          [0.46, 0],
          [0.34, 0.4],
          [0, 0.66]
        ],
        '#fff0d0',
        14,
        1
      );
      for (let i = 0; i < 9; i++)
        k.on('GA', () => k.box(0.14, 0.14, 0.1, cos(i * 2.4) * 0.42, -0.3 + i * 0.08, sin(i * 2.4) * 0.42, 'white', 0.03));
    });
  const SPARKN = [
      ['Butterfly', 'butterfly', '#ff4fd8'],
      ['Horse', 'horse', '#ff2e88'],
      ['Eagle', 'eagle', '#19e3ff'],
      ['Whale', 'whale', '#35a7ff'],
      ['Tiger', 'tiger', '#ff9a2e'],
      ['Peacock', 'peacock', '#3dff9e'],
      ['Dino', 'rex', '#ffd93a']
    ],
    SKYH = SPARKN.map(([, n], i) => {
      const a = (i / 7) * 6.283 + 0.4;
      return {
        k: 'holo',
        n,
        i: i * 3 + 1,
        c: SPARKN[i][2],
        big: 5,
        x: 160 + cos(a) * 400,
        z: 140 + sin(a) * 400,
        y: 170 + (i % 3) * 34,
        stay: 1
      };
    });
  function sparkCome(i) {
    const h = SKYH[i];
    HOLOSP.push(h);
    G.lightUp = 6;
    const a = atan2(h.x - 160, h.z - 140),
      show = () => {
        if (!ride || ride.k != 'nagar') return;
        if (G.shot || G.busy || talk) return setTimeout(show, 300);
        G.shot = {
          t: 0,
          P: [
            [h.x - sin(a) * 250, h.y - 60, h.z - cos(a) * 250, h.x, h.y + 14, h.z, 4.5],
            [h.x - sin(a + 0.5) * 220, h.y - 30, h.z - cos(a + 0.5) * 220, h.x, h.y + 18, h.z, 1.4],
            [h.x - sin(a + 0.5) * 220, h.y - 30, h.z - cos(a + 0.5) * 220, h.x, h.y + 18, h.z, 1]
          ],
          f: () => {}
        };
        sfx.magic();
        banner4('Spark ' + SV.sparks.length + ' of 7', 'The giant ' + SPARKN[i][0].toLowerCase() + ' of light is awake', 0, 1);
        fireworks(h.x, 20, h.z, 7);
      };
    setTimeout(show, 400);
  }
  const storyNext = () => STORY.find(m => !SV.done[m.id] && SV.sparks.length >= (m.need || 0)),
    missionOf = m => ({ ...m, steps: m.steps() });
  /* ----- small jobs ----- */
  function fareJob() {
    const P = G.p;
    if (!G.v || !['taxi', 'auto', 'van', 'bus', 'hatch', 'sport', 'suv', 'fly'].includes(G.v.n))
      return hint4('Get into a taxi or a tuk-tuk first.');
    const n = pickR(
        random,
        NODE.filter(n => n.e.length > 1 && hypot(n.x - P.x, n.z - P.z) < 260 && hypot(n.x - P.x, n.z - P.z) > 50)
      ),
      pick = (a, r0, r1) => {
        const L = NODE.filter(q => q.e.length > 1 && hypot(q.x - a.x, q.z - a.z) > r0 && hypot(q.x - a.x, q.z - a.z) < r1);
        return L.length ? pickR(random, L) : n;
      };
    if (!n) return hint4('No passengers here. Drive to a town.');
    const to = pick(n, 300, 900),
      len = hypot(to.x - n.x, to.z - n.z),
      side = q => {
        const e = EDGE[q.e[0]],
          w = onWay(e, min(24, e.len / 2), e.a == q.id ? 1 : -1, e.hw + 1.4);
        return [w.x, w.z];
      },
      a = side(n),
      b = side(to),
      who = 'p' + ((random() * 9) | 0),
      run = G.fares || 0;
    startQ({
      id: 'fare',
      t: 'Taxi fare',
      quiet: 1,
      pay: round(18 + len * 0.07),
      steps: [
        { k: 'drop', x: a[0], z: a[1], time: 90, t: 'Pick up the passenger' },
        {
          k: 'talk',
          who,
          say: [
            pickR(random, [
              'Bhaiya, jaldi chalo!',
              'To the next corner, please. The far one!',
              'Follow the arrows, dost!',
              'I am late for my dance class!'
            ])
          ]
        },
        { k: 'drop', x: b[0], z: b[1], time: 26 + len / 11, t: 'Bring the passenger there' }
      ],
      end: () => {
        G.fares = run + 1;
        hearts(G.p.x, G.p.y + 2, G.p.z);
        tell4('Thank you! That was fare number ' + G.fares);
        if (G.v)
          setTimeout(() => {
            if (!Q && G.v)
              ask4('Another fare?', [
                ['Yes', fareJob],
                ['Not now', () => {}]
              ]);
          }, 1400);
      }
    });
    const np = newPed(a[0], a[1], { m: who, y: gy4(a[0], a[1]), w: 0, pose: 4, stay: 1 });
    PEDS.push(np);
    const tid = setInterval(() => {
      if (!Q || Q.M.id != 'fare' || Q.n > 0) {
        clearInterval(tid);
        const i = PEDS.indexOf(np);
        if (i >= 0) PEDS.splice(i, 1);
      }
    }, 200);
  }
  function foodJob() {
    const L = [];
    let a = nearNode(G.p.x, G.p.z);
    for (let i = 0; i < 5; i++) {
      const c = NODE.filter(
        q => q.city && q.e.length > 2 && hypot(q.x - NODE[a].x, q.z - NODE[a].z) > 150 && hypot(q.x - NODE[a].x, q.z - NODE[a].z) < 380
      );
      if (!c.length) break;
      const n = pickR(random, c);
      L.push([n.x, -1, n.z]);
      a = n.id;
    }
    if (L.length < 3) return hint4('Robo Dosa is in the town. Go there first.');
    startQ({
      id: 'food',
      t: 'Robo Dosa delivery',
      pay: 90,
      steps: [
        { k: 'talk', who: 'cop', say: ['ROBO DOSA HERE. FIVE HOT DOSAS. FIVE HUNGRY PEOPLE. GO GO GO.'] },
        { k: 'get', n: 'scoot', t: 'Take the scooter' },
        { k: 'rings', gate: 1, time: 40 + L.length * 19, L, t: 'Deliver the dosas' }
      ]
    });
  }
  const raceJob = r => startQ({ id: r.id, t: r.t, quiet: 1, pay: r.pay, steps: [{ k: 'race', id: r.id, t: 'Race: ' + r.t }] });
  /* signal towers show the land around them */
  const TOWERS4 = [
    ['Bay tower', 700, -400],
    ['West tower', -620, 700],
    ['Harbour light', 1180, 2030],
    ['Airport tower', -1330, 940],
    ['Beach tower', 2204, -40],
    ['Key light', -1392, 3690],
    ['Canyon ears', 2200, -3090],
    ['Loopland gate', 124, -1330]
  ];
  /* album */
  const ALBUM = [
      'horse',
      'cow',
      'dog',
      'cat',
      'deer',
      'peacock',
      'tiger',
      'eleph',
      'zebra',
      'giraffe',
      'ostrich',
      'monkey',
      'camel',
      'croc',
      'flamingo',
      'eagle',
      'dolphin',
      'fish',
      'raptor',
      'tri',
      'rex',
      'bronto',
      'ptera',
      'gloop'
    ],
    ALN = {
      horse: 'Horse',
      cow: 'Cow',
      dog: 'Dog',
      cat: 'Cat',
      deer: 'Deer',
      peacock: 'Peacock',
      tiger: 'Tiger',
      eleph: 'Elephant',
      zebra: 'Zebra',
      giraffe: 'Giraffe',
      ostrich: 'Ostrich',
      monkey: 'Monkey',
      camel: 'Camel',
      croc: 'Crocodile',
      flamingo: 'Flamingo',
      eagle: 'Eagle',
      dolphin: 'Dolphin',
      fish: 'Fish',
      raptor: 'Raptor',
      tri: 'Three-horn',
      rex: 'Dino king',
      bronto: 'Long-neck',
      ptera: 'Sky lizard',
      gloop: 'Glitch blob'
    };
  function scan4(n) {
    if (!ALBUM.includes(n) || SV.album[n]) return;
    SV.album[n] = 1;
    const k = Object.keys(SV.album).length;
    earn4(15, 'Album: ' + ALN[n]);
    banner4('New in your album', ALN[n] + '  ' + k + ' / ' + ALBUM.length);
    sfx.magic();
    event4('scan', n);
    saveSoon();
  }
  /* upgrades */
  const LAB = [
    ['jet', 'Jet boots', 'Hold jump in the air to rise', 3, 200],
    ['hook', 'Long rope', 'Reaches further and pulls faster', 3, 120],
    ['run', 'Quick legs', 'Run and climb faster', 3, 120],
    ['pulse', 'Strong pulse', 'Reaches further', 3, 150],
    ['nitro', 'Big nitro', 'The boost lasts longer', 3, 150],
    ['glide', 'Light wings', 'Glide faster', 3, 120]
  ];
  function buyUp(k) {
    const L = LAB.find(l => l[0] == k),
      n = G.up[k];
    if (n >= L[3]) return;
    const c = L[4] * (n + 1);
    if (SV.tokens > 0) SV.tokens--;
    else if (coins() >= c) pay(-c);
    else return hint4('You need ' + c + ' coins.');
    G.up[k]++;
    sfx.magic();
    tell4(L[1] + ' is now level ' + G.up[k]);
    sparkle(G.p.x, G.p.y + 1, G.p.z, '#19e3ff', 30, 6);
    saveSoon();
    return true;
  }
  function buyCar(n) {
    const c = CARS[n].cost;
    if (SV.cars.includes(n)) return callCar(n);
    if (coins() < c) return hint4('You need ' + c + ' coins. You have ' + coins() + '.');
    pay(-c);
    own4(n);
    callCar(n);
  }
  function callCar(n) {
    const p = G.p,
      S1 = CARS[n];
    if (G.v) leave4(1);
    if (G.rail) return;
    let x, z, y, yaw;
    if (S1.k == 'boat' || S1.k == 'fin') {
      let b = null;
      for (let d = 6; d < 90 && !b; d += 6)
        for (let a = 0; a < 12; a++) {
          const q = a * 0.5236,
            u = p.x + cos(q) * d,
            w = p.z + sin(q) * d;
          if (hS(u, w) < -2.2) {
            b = [u, w];
            break;
          }
        }
      if (!b) return hint4('Go to the water first. Then call your boat.');
      [x, z] = b;
      y = S1.k == 'fin' ? min(-0.3, p.y) : 0;
      yaw = G.cam.yaw;
    } else {
      let b = null,
        bd = 1e9;
      for (const e of EDGE) {
        if (e.up || e.sky || e.k == 5) continue;
        const m = e.P[e.P.length >> 1];
        if (hypot(m[0] - p.x, m[1] - p.z) > e.len / 2 + 70) continue;
        for (let s = 6; s < e.len - 4; s += 5) {
          const w = onWay(e, s, 1, e.hw - 1.6),
            d = hypot(w.x - p.x, w.z - p.z);
          if (d > 3.5 && d < bd) {
            bd = d;
            b = { ...w };
          }
        }
      }
      if (b && bd < 60) {
        x = b.x;
        z = b.z;
        yaw = b.yaw;
      } else {
        x = p.x + sin(G.cam.yaw) * (4 + S1.l / 2);
        z = p.z + cos(G.cam.yaw) * (4 + S1.l / 2);
        yaw = G.cam.yaw + PI / 2;
      }
      y = floorAt(x, z, p.y + 3, 3);
    }
    for (let i = LOOSE.length - 1; i >= 0; i--) if (LOOSE[i].own && LOOSE[i] != G.v) LOOSE.splice(i, 1);
    for (let i = LOOSE.length - 1; i >= 0; i--) if (LOOSE[i] != G.v && hypot(LOOSE[i].x - x, LOOSE[i].z - z) < 3.4) LOOSE.splice(i, 1);
    const v = newCar(n, x, y, z, yaw, {
      a: (SV.paint || {})[n] || (n == 'rex' ? '#4fae49' : S1.animal ? '#8f5631' : '#ff2e88'),
      b: '#19e3ff'
    });
    v.own = v.mine = 1;
    v.keep = 1;
    LOOSE.push(v);
    sparkle(x, y + 1, z, '#19e3ff', 30, 7);
    shockRing(x, y, z, 1);
    sfx.magic();
    tell4(S1.t + ' is here');
    phone4(0);
  }
  /* go somewhere at once */
  function travel4(x, z, name, y) {
    if (G.v) leave4(1);
    if (G.rail) leaveRail();
    const p = G.p;
    G.busy = 1;
    fade4(() => {
      let bx = x,
        bz = z;
      if (solidIn(x, z))
        for (let d = 3; d < 30; d += 3) {
          let ok = 0;
          for (let a = 0; a < 8; a++) {
            const u = x + cos(a * 0.785) * d,
              w = z + sin(a * 0.785) * d;
            if (!solidIn(u, w) && hS(u, w) > 0.3) {
              bx = u;
              bz = w;
              ok = 1;
              break;
            }
          }
          if (ok) break;
        }
      p.x = bx;
      p.z = bz;
      p.y = y == null ? (name == 'Moti Nagar' ? PEARL.y + 6 : max(gy4(bx, bz), 0) + 0.4) : y;
      p.vx = p.vy = p.vz = 0;
      p.ground = 0;
      p.glide = 0;
      p.wet = 0;
      p.climb = 0;
      HOOK.on = 0;
      p.safe = [bx, bz];
      cam4.position.set(bx, p.y + 3, bz + 5);
      G.fresh = 1;
      TRAF.length = 0;
      PEDS.length = 0;
      ANIM.length = 0;
      COPS.length = 0;
      GLOOPS.length = 0;
      G.heat = 0;
      G.cam.hit = 9;
      for (let i = LOOSE.length - 1; i >= 0; i--) if (!LOOSE[i].stay && !LOOSE[i].ch) LOOSE.splice(i, 1);
      let n = 99;
      const go = () => {
        n = streamIn(2);
        if (n > 0) return setTimeout(go, 0);
        p.y = y == null ? (name == 'Moti Nagar' ? PEARL.y + 6 : max(floorAt(bx, bz, 60, 1), hS(bx, bz) < -0.5 ? 0 : -99)) : y;
        if (p.y < -1) p.wet = 1;
        for (let i = 0; i < 30; i++) spawnCars();
        for (let i = 0; i < 20; i++) spawnPeds();
        for (let i = 0; i < 26; i++) spawnBeasts();
        G.fresh = 0;
        G.busy = 0;
        fade4(null);
        if (name) banner4(name, placeLine(x, z));
      };
      go();
    });
  }
  const placeLine = (x, z) =>
      ({
        'Neon Nagar': 'The town that never sleeps',
        'Coconut Beach': 'Sand, sun and pink hotels',
        'Port Patang': 'Cranes, ships and kites',
        Airport: 'Planes and flying cars',
        'Lantern Keys': 'Seven islands, seven bridges',
        'Croc Creek': 'Slow water, long teeth',
        'Tiger Plains': 'Ride an elephant or a tiger',
        'Mustard Fields': 'Yellow as far as you can see',
        'Mount Momo': 'Snow and a palace on top',
        'Camel Canyon': 'Red rocks and a fort',
        Loopland: 'Sit in the coaster and the wheel',
        'Dino Isle': 'They are real. And friendly',
        'Blue Lake': 'A quiet place to build',
        'Big wheel pier': 'Lights over the water',
        'Moti Nagar': 'A town on the floor of the sea'
      })[placeAt(x, z)] || '',
    placeAt = (x, z) => {
      let b = '',
        d = 1e9;
      for (const p of PLACES) {
        const q = hypot(p[1] - x, p[2] - z);
        if (q < d) {
          d = q;
          b = p[0];
        }
      }
      return d < 900 ? b : '';
    };
