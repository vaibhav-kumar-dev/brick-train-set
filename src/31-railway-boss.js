/* ===== Railway Boss: the railway on your board becomes a company. Stations order goods, trains fetch and bring them, coins buy better trains ===== */
// what stations send: n name, town the name of the place, p coins for one piece, by the things near a station that make it
const GOODS = {
    milk: {
      n: 'milk',
      town: 'Farm',
      p: 6,
      by: { barn: 6, animals: 5, mill: 3, goats: 2 },
      make(k) {
        k.lathe(
          [
            [0.46, 0],
            [0.52, 0.08],
            [0.52, 0.72],
            [0.3, 0.98],
            [0.3, 1.12]
          ],
          'white',
          16
        );
        k.lathe(
          [
            [0.53, 0.22],
            [0.54, 0.27],
            [0.54, 0.5],
            [0.53, 0.55]
          ],
          '#2f8fe5',
          16
        );
        k.cyl(0.37, 0.16, 0, 1.1, 0, '#9aa6b8', { n: 14, b: 0.04 });
      }
    },
    logs: {
      n: 'logs',
      town: 'Forest',
      p: 4,
      by: { pine: 1.2, tree: 0.6, jungle: 1, camp: 2.5, deer: 0.6 },
      make(k) {
        for (const [x, y] of [
          [-0.3, 0.3],
          [0.3, 0.3],
          [0, 0.82]
        ])
          k.tube(0.29, 1.35, x, y, -0.67, '#a5652f', { n: 11, end: '#f0c88e' });
      }
    },
    gems: {
      n: 'gems',
      town: 'Mine',
      p: 9,
      by: { HILL: 1.1, volcano: 4, falls: 2, petra: 3, machu: 2, cactus: 0.4 },
      make(k) {
        k.box(1.15, 0.5, 1.15, 0, 0, 0, '#8a5a33', 0.06);
        [
          [-0.24, -0.2, 'sky', 1],
          [0.26, -0.12, 'hot', 0.85],
          [0, 0.28, 'lime', 0.75]
        ].forEach(([x, z, c, s]) =>
          k.at(
            x,
            0.42,
            z,
            () =>
              k.lathe(
                [
                  [0.12, 0],
                  [0.3, 0.34],
                  [0.22, 0.62],
                  [0, 0.84]
                ],
                c,
                6
              ),
            x * 3,
            0,
            0,
            s
          )
        );
      }
    },
    fish: {
      n: 'fish',
      town: 'Harbour',
      p: 5,
      by: { SEA: 0.8, RIVER: 0.5, boat: 2, pier: 3, lighthouse: 2.5, duckpond: 1.5, aquarium: 3 },
      make(k) {
        k.box(1.2, 0.46, 1, 0, 0, 0, '#2f7fd6', 0.06);
        k.box(1, 0.06, 0.8, 0, 0.46, 0, '#dff4ff', 0.02);
        k.at(0, 0.78, 0, () => {
          k.blob(0.5, 0.3, 0.2, 0.06, 0, 0, 'orange', { n: 14, m: 8 });
          k.ext(
            [
              [-0.34, 0],
              [-0.78, 0.32],
              [-0.78, -0.32]
            ],
            0.12,
            0,
            0,
            0,
            'orange'
          );
          for (const s of [-1, 1]) k.ball(0.06, 0.34, 0.08, s * 0.15, INK, 6);
        });
      }
    },
    sweets: {
      n: 'sweets',
      town: 'Sweetville',
      p: 6,
      by: { lolly: 1.7, party: 3, shop: 1.4, ferris: 2, tea: 1.4, mushroom: 0.7 },
      make(k) {
        k.ball(0.46, 0, 0.5, 0, 'hot', 14);
        k.at(0, 0.5, 0, () => k.ring(0.45, 0.07, 0, 0, 0, 'white', { n: 18, m: 6 }), 0.5);
        for (const s of [-1, 1])
          k.at(
            s * 0.4,
            0.5,
            0,
            () =>
              k.lathe(
                [
                  [0.06, 0],
                  [0.36, 0.4]
                ],
                'pink',
                9
              ),
            0,
            0,
            (-s * PI) / 2
          );
      }
    },
    apples: {
      n: 'apples',
      town: 'Orchard',
      p: 4,
      by: { tree: 1.1, palm: 1, flowers: 1.3, picnic: 2, market: 3, walkers: 0.5 },
      make(k) {
        k.lathe(
          [
            [0.4, 0],
            [0.56, 0.5],
            [0.6, 0.52],
            [0.6, 0.6],
            [0.5, 0.6]
          ],
          '#c08a4a',
          14
        );
        for (const [x, y, z, c] of [
          [-0.24, 0.68, -0.14, 'red'],
          [0.24, 0.68, -0.1, 'red'],
          [0, 0.68, 0.26, 'lime'],
          [0, 0.96, 0, 'red']
        ])
          k.ball(0.25, x, y, z, c, 9);
      }
    },
    gifts: {
      n: 'presents',
      town: 'City',
      p: 8,
      by: { house: 1, school: 2, castle: 4, palace: 4, taj: 4, xmas: 3, flats: 0.7 },
      make(k) {
        k.box(1.05, 0.85, 1.05, 0, 0, 0, 'purple', 0.06);
        k.box(0.24, 0.88, 1.08, 0, 0, 0, 'yellow', 0.02);
        k.box(1.08, 0.88, 0.24, 0, 0, 0, 'yellow', 0.02);
        for (const s of [-1, 1]) k.at(s * 0.2, 1, 0, () => k.ring(0.17, 0.07, 0, 0, 0, 'yellow', { n: 12, m: 5 }), 0, 0, s * 0.5);
      }
    },
    bricks: {
      n: 'bricks',
      town: 'Brickworks',
      p: 5,
      by: { tower: 1.2, flats: 1, road: 0.25, robot: 4, rocket: 4, turbine: 2, greatwall: 2, pyramids: 4, colosseum: 4, eiffel: 4 },
      make(k) {
        k.box(1.2, 0.56, 1.2, 0, 0, 0, 'red', 0.06);
        k.box(1.2, 0.56, 0.6, 0, 0.57, 0.3, 'yellow', 0.06);
        for (const [x, z] of [
          [-0.3, -0.3],
          [0.3, -0.3]
        ])
          k.stud(x, 0.56, z, 'red', 0.19, 0.14);
        for (const x of [-0.3, 0.3]) k.stud(x, 1.13, 0.3, 'yellow', 0.19, 0.14);
      }
    },
    ice: {
      n: 'ice cream',
      town: 'Ice Bay',
      p: 7,
      by: { snowman: 5, fountain: 2, pool: 3, shop: 1, balloon: 2 },
      make(k) {
        k.lathe(
          [
            [0.05, 0],
            [0.38, 0.74]
          ],
          '#e0a458',
          12
        );
        k.ball(0.42, 0, 0.88, 0, 'pink', 12);
        k.ball(0.32, 0, 1.26, 0, 'white', 10);
        k.ball(0.1, 0.06, 1.58, 0.04, 'red', 7);
      }
    },
    balls: {
      n: 'balls',
      town: 'Playground',
      p: 6,
      by: { cricket: 4, play: 4, band: 2, fans: 1, dino: 2, elephant: 1.5, tigers: 1.5 },
      make(k) {
        k.ball(0.52, 0, 0.52, 0, 'red', 16);
        k.at(
          0,
          0.52,
          0,
          () => {
            k.lathe(
              [
                [0.525, -0.13],
                [0.535, 0],
                [0.525, 0.13]
              ],
              'white',
              18
            );
            k.lathe(
              [
                [0.22, 0.46],
                [0, 0.54]
              ],
              'yellow',
              12
            );
          },
          0.4,
          0.5
        );
      }
    }
  },
  GOOD = Object.keys(GOODS),
  goodPicture = (cv, g) => part(cv, 'G' + g, () => sample(k => GOODS[g].make(k)), { az: 0.7, el: 0.32 });
const TOWNC = ['#e5322d', '#1f6fe5', '#8b4fd8', '#0f8f95', '#c26a0a', '#2a8a3e', '#d6377f', '#3a3f9a', '#a3441f', '#067ca8'];
const RANKS = [
    'Beginner',
    'Helper',
    'Driver',
    'Guard',
    'Signal master',
    'Station master',
    'Line manager',
    'Chief',
    'Director',
    'Railway Boss'
  ],
  RANKN = [3, 4, 5, 6, 7, 8, 9, 10, 12];
// what coins can buy: n name, t what it does now, cost of the next step, pic its picture
const five = n => (n < 100 ? round(n / 5) * 5 : round(n / 10) * 10),
  UPS = {
    fast: {
      n: 'Faster engines',
      max: 6,
      cost: l => five(40 * 1.8 ** l),
      pic: ['UPfast', () => sample((k, a) => dressLoco(k, 'red', a, newTrain('bolt', { c: 'red', st: 'flames' }))), { az: 0.9, el: 0.2 }]
    },
    load: {
      n: 'Bigger loads',
      max: 4,
      cost: l => five(55 * 2 ** l),
      pic: [
        'UPload',
        () =>
          sample(k => {
            k.box(2.4, 0.5, 3.1, 0, 0.6, 0, 'blue', 0.1);
            for (let i = 0; i < 6; i++)
              k.at(
                ((i % 2) - 0.5) * 1.15,
                1.1 + 0,
                (floor(i / 2) - 1) * 1.05,
                () => GOODS[['gifts', 'milk', 'apples', 'gems', 'bricks', 'sweets'][i]].make(k),
                0,
                0,
                0,
                0.85
              );
          }),
        { az: 0.7, el: 0.4 }
      ]
    },
    long: {
      n: 'One more wagon',
      max: 99,
      cost: (l, b) => five(35 * 1.22 ** l),
      pic: [
        'UPlong',
        () =>
          sample((k, a) => {
            WAGONS.coach.make(k, 'green', a);
            k.box(1.9, 0.36, 3.1, 0, 0.55, 0, INK, 0.07, 1);
          }),
        { az: 0.8, el: 0.25 }
      ]
    },
    train: {
      n: 'New train',
      max: 99,
      cost: l => five(110 * 1.7 ** l),
      pic: ['UPtrain', () => sample((k, a) => dressLoco(k, 'yellow', a, newTrain('quack'))), { az: 0.8, el: 0.22 }]
    },
    pay: { n: 'Better stations', max: 6, cost: l => five(65 * 1.8 ** l), pic: ['station', () => partPicture({ o: 'station' })(), {}] },
    slot: {
      n: 'More orders',
      max: 2,
      cost: l => five(120 * 3 ** l),
      pic: [
        'UPslot',
        () =>
          sample(k => {
            k.box(2.3, 3, 0.2, 0, 0, 0, '#b07a45', 0.1);
            k.box(2, 2.5, 0.1, 0, 0.15, 0.12, 'white', 0.03);
            k.box(0.9, 0.3, 0.3, 0, 2.75, 0.1, 'steel', 0.06);
            for (let i = 0; i < 4; i++) {
              k.box(0.3, 0.3, 0.06, -0.68, 0.4 + i * 0.56, 0.2, ['red', 'yellow', 'sky', 'lime'][i], 0.04);
              k.box(1, 0.12, 0.04, 0.2, 0.49 + i * 0.56, 0.19, INK, 0.01);
            }
          }),
        { az: 0.35, el: 0.1 }
      ]
    },
    help: {
      n: 'Signal master',
      max: 3,
      cost: l => five(150 * 2.6 ** l),
      pic: [
        'UPhelp',
        () =>
          sample((k, a) => {
            person(k, -0.3, 0, 0, 'blue', { ...a, r: () => 0.2, pick: v => v[0] }, 1.1);
            k.rod([0.75, 0, 0], [0.75, 2.5, 0], 0.07, 'white', 7);
            k.on('b', () => k.ball(0.26, 0.75, 2.55, 0, 'lime', 12));
            k.at(0.75, 1.7, 0, () =>
              k.ext(
                [
                  [0, -0.3],
                  [1.1, 0],
                  [0, 0.3]
                ],
                0.08,
                0,
                0,
                0,
                'red'
              )
            );
          }),
        { az: 0.4, el: 0.12 }
      ]
    }
  },
  UPTEXT = {
    fast: (l, b) => (l ? 'All trains +' + l * 10 + '%' : 'All trains get faster'),
    load: (l, b) => 2 + l + ' pieces on a wagon',
    long: (l, b) => 'For your shortest train',
    train: (l, b) => trains.length + ' of ' + LAMPS + ' trains',
    pay: (l, b) => (l ? 'Orders pay +' + l * 15 + '%' : 'Orders pay more'),
    slot: (l, b) => 3 + l + ' orders at once',
    help: (l, b) => ['Sends trains for you', 'Sends one train alone', 'Sends two trains alone', 'Sends every train'][l]
  };
// many copies of one small thing, counted anew for every picture
class Heap {
  constructor(make, n) {
    const k = new Kit(),
      a = ctx(k, new THREE.Group(), { seed: 3 }),
      w = new THREE.Color(1, 1, 1);
    make(k, a);
    this.g = new THREE.Group();
    this.cap = n;
    this.n = 0;
    this.o = new THREE.Object3D();
    this.o.rotation.order = 'YXZ';
    this.m = [...k.mesh().children].map(q => {
      const m = new THREE.InstancedMesh(q.geometry, q.material, n);
      for (let i = 0; i < n; i++) m.setColorAt(i, w);
      m.castShadow = q.castShadow;
      m.receiveShadow = true;
      m.frustumCulled = false;
      m.count = 0;
      this.g.add(m);
      return m;
    });
  }
  put(x, y, z, s = 1, ry = 0, rx = 0, c) {
    if (this.n >= this.cap) return;
    const o = this.o;
    o.position.set(x, y, z);
    o.rotation.set(rx, ry, 0);
    o.scale.setScalar(s);
    o.updateMatrix();
    for (const m of this.m) {
      m.setMatrixAt(this.n, o.matrix);
      if (c) m.setColorAt(this.n, c);
    }
    this.n++;
  }
  done(c) {
    for (const m of this.m) {
      m.count = this.n;
      m.visible = this.n > 0;
      m.instanceMatrix.needsUpdate = true;
      if (c) m.instanceColor.needsUpdate = true;
    }
    this.n = 0;
  }
}
const _b1 = new THREE.Vector3(),
  _b2 = new THREE.Vector3(),
  _bo = {},
  _bc = new THREE.Color(),
  oneOf = L => L[(random() * L.length) | 0];

/* ----- stations, distances, orders ----- */
// how far it is from the front and from the back end of a train to station i; 0 when the train stands on it
function bossEnds(t, i) {
  const P = t.path;
  if (!P.length) return [FARWAY, FARWAY];
  const D = wayMap(i),
    a = P[0],
    b = P[P.length - 1],
    x = a.a < 0 ? FARWAY : D[a.i * 4 + a.a],
    y = b.b < 0 ? FARWAY : D[b.i * 4 + b.b];
  return t.dir > 0 ? [y, x] : [x, y];
}
const bossFar = (t, i) => (t.path.some(g => g.i == i) ? 0 : min(...bossEnds(t, i))),
  bossReach = t => [...stops].filter(i => bossFar(t, i) < FARWAY),
  bossFit = () => max(0, ...trains.map(t => bossReach(t).length)),
  bossCap = t => max(1, t.show) * (2 + boss.up.load);
// what the stations are called and what each one makes: the goods of the things around it, every station something else as long as there is enough
function bossPlaces() {
  const b = boss,
    old = b.P,
    L = [...stops],
    A = [];
  b.key = L.join();
  b.P = new Map();
  L.forEach((i, n) => {
    const d = servedBy(i),
      j = nb(i, d),
      was = old && old.get(i),
      q = was || { i, el: null };
    Object.assign(q, { j, d: opp(d), c: TOWNC[n % 10] });
    b.P.set(i, q);
    const S1 = {};
    for (let x = -4; x <= 4; x++)
      for (let z = -4; z <= 4; z++) {
        const k = at((j % W) + x, floor(j / W) + z);
        if (k < 0) continue;
        const c = cells[k],
          w = 1 / (1 + max(abs(x), abs(z)) * 0.4),
          key = c.o && !THINGS[c.o].watch ? c.o : c.g == 4 ? 'SEA' : c.g == 1 ? 'RIVER' : isHill(c) ? 'HILL' : c.o;
        if (key) for (const g of GOOD) if (GOODS[g].by[key]) S1[g] = (S1[g] || 0) + GOODS[g].by[key] * w;
      }
    for (const g of GOOD) A.push([q, g, (S1[g] || 0) + (was && was.g == g ? 50 : 0) + ((n * 7 + g.length * 3) % 5) * 0.01]);
  });
  for (const q of b.P.values()) q.g = '';
  const used = {};
  A.sort((p, q) => q[2] - p[2]);
  for (let round1 = 0; round1 < 3; round1++)
    for (const [q, g] of A)
      if (!q.g && (used[g] || 0) <= round1) {
        q.g = g;
        used[g] = (used[g] || 0) + 1;
        q.n = GOODS[g].town + (used[g] > 1 ? ' ' + used[g] : '');
      }
  if (old) for (const [i, q] of old) if (!b.P.has(i) && q.el) q.el.remove();
  for (const q of b.P.values())
    if (!q.el) {
      q.el = el('div', { className: 'tag' });
      $('#tags').append(q.el);
    }
  for (const q of b.P.values()) {
    q.el.style.setProperty('--c', q.c);
    q.sig = null;
  }
  for (const o of [...b.O]) if (!b.P.has(o.from) || !b.P.has(o.to)) bossDrop(o);
}
const bossOn = o => o.T.reduce((n, t) => n + t.job.n, 0),
  bossRide = o => o.T.reduce((n, t) => n + (t.job.on ? t.job.n : 0), 0),
  bossLeft = o => o.n - o.got - bossOn(o),
  bossAt = o => o.n - o.got - bossRide(o);
function bossOrder(gold) {
  const b = boss,
    L = trains.filter(t => t.path.length);
  if (!L.length) return null;
  const cap = max(...L.map(bossCap));
  for (let n = 0; n < 24; n++) {
    const R = bossReach(oneOf(L));
    if (R.length < 2) continue;
    const from = oneOf(R),
      to = oneOf(R.filter(i => i != from)),
      M = wayMap(to),
      d = min(...sides(cells[from].t).map(x => M[from * 4 + x]));
    if (d >= FARWAY || (n < 16 && b.O.some(o => o.from == from || (o.to == to && random() < 0.7))) || (d < 6 && n < 10)) continue;
    const g = b.P.get(from).g,
      m = clamp(round(cap * (0.6 + random() * (0.5 + b.rank * 0.1))), 2, 24),
      time = round(75 + d * 3.4 + m * 2),
      o = {
        id: ++b.id,
        g,
        n: m,
        got: 0,
        from,
        to,
        d,
        gold: !!gold,
        pay: five(max(10, m * GOODS[g].p * (1 + d / 45) * (1 + 0.15 * b.up.pay) * (gold ? 3 : 1))),
        time,
        t: time,
        T: []
      };
    b.O.push(o);
    sfx.tone(660, 990, 0, 0.12, 0.14, 'triangle');
    return o;
  }
  return null;
}
function bossDrop(o) {
  const b = boss;
  b.O = b.O.filter(q => q != o);
  for (const t of o.T) bossFree(t);
  if (o.el) {
    const e = o.el;
    e.classList.add('gone');
    setTimeout(() => e.remove(), CALM ? 0 : 320);
  }
}
function bossFree(t) {
  t.job = t.load = null;
  t.goal = null;
  t.flip = 0;
  t.hold = false;
}
// send the nearest free train, or train t, to fetch the goods of an order
function bossSend(o, t0, quiet) {
  const left = bossLeft(o);
  if (left < 1) return false;
  let best = t0 || null,
    bd = FARWAY,
    busy = 0;
  if (!t0)
    for (const t of trains) {
      if (!t.path.length || (t.man && !t.man.auto && !(ride && ride.t == t))) continue;
      const n = bossFar(t, o.from);
      if (n >= FARWAY) continue;
      if (t.job) {
        busy++;
        continue;
      }
      const w = n - min(left, bossCap(t)) * 3;
      if (!best || w < bd) {
        bd = w;
        best = t;
      }
    }
  if (!best) {
    if (!quiet) {
      say(busy ? 'All trains are busy. Wait a moment or buy a new train.' : 'No track goes there. Join your tracks first.');
      sfx.off();
    }
    return false;
  }
  best.job = { o, n: min(left, bossCap(best)), on: 0 };
  o.T.push(best);
  bossGoal(best, o.from);
  best.joy = 0.8;
  hero = best;
  if (!quiet) {
    sfx.at(best, () => sfx.horn(best.d.horn));
    boss.eye = best;
  }
  if (boss.told < 1) boss.told = 1;
  return true;
}
// a new place to go: 1 turn round first, 2 it is standing there already
function bossGoal(t, i) {
  t.goal = i;
  const [f, r] = bossEnds(t, i);
  t.flip = t.path.some(g => g.i == i) ? 2 : r + 4 < f ? 1 : 0;
}
// a train has stopped at station i. Says true when it had something to do there
function bossStop(t, i) {
  const j = t.job,
    b = boss;
  if (!j) return false;
  if (t.goal != i) return true;
  const o = j.o,
    p = b.P.get(i);
  if (!p) return true;
  const per = 0.12;
  if (!j.on) {
    // put the goods on
    const at0 = bossAt(o);
    t.load = { g: o.g, n: 0 };
    j.on = 1;
    for (let q = 0; q < j.n; q++)
      b.fly.push({
        g: o.g,
        t: -q * per - 0.15,
        d: 0.55,
        a: bossRoof(p, at0 - 1 - q, new THREE.Vector3()).clone(),
        to: t,
        q,
        end: () => {
          if (t.load) t.load.n = max(t.load.n, q + 1);
          sfx.near(p.x, p.z, () => sfx.tone(300 + q * 25, 520 + q * 25, 0, 0.07, 0.16, 'triangle'));
        }
      });
    t.wait = 1.1 + j.n * per;
    sfx.at(t, () => sfx.bell());
    bossGoal(t, o.to);
  } else {
    // and off again
    const n = j.n,
      first = o.got;
    o.got += n;
    t.wait = 1.1 + n * per;
    const roof = Array.from({ length: n }, (_, q) => bossSlot(t, q, new THREE.Vector3()).clone());
    t.load = null;
    for (let q = 0; q < n; q++)
      b.fly.push({
        g: o.g,
        t: -(n - 1 - q) * per - 0.15,
        d: 0.55,
        a: roof[q],
        b: bossRoof(p, (first + q) % 12, new THREE.Vector3()).clone(),
        end: () => {
          chips.add(p.x, p.y + 5, p.z, (random() - 0.5) * 4, 5 + random() * 2, (random() - 0.5) * 4, 0.6, 0.9, 'gold', {
            g: 9,
            grow: 0,
            spin: 7
          });
          sfx.near(p.x, p.z, () => sfx.tone(620 + (n - q) * 30, 900 + (n - q) * 30, 0, 0.08, 0.16, 'triangle'));
        }
      });
    o.T = o.T.filter(q => q != t);
    t.job = null;
    t.goal = null;
    t.joy = 1;
    b.brought = (b.brought || 0) + n;
    if (o.got >= o.n) {
      o.over = 0.5 + n * per;
      b.O = b.O.filter(q => q != o);
      b.fin.push({ o, p, w: o.over });
    } else if (bossLeft(o) > 0) {
      const w = t.wait;
      if (bossSend(o, t, true)) t.wait = w;
    }
  }
  return true;
}
// people who get off pay for the ride
function bossFare(t, i, n) {
  const p = boss.P.get(i);
  if (!p || (t.man && !t.man.auto)) return;
  const c = n * (1 + floor(boss.up.pay / 2));
  pay(c);
  boss.sum += c;
  bossText(p.x, p.y + 6, p.z, '+' + c, 'small');
}
// an order is complete: coins, applause, perhaps a new rank
function bossDone(o, p) {
  const b = boss,
    c = o.pay;
  pay(c);
  b.sum += c;
  b.done++;
  bossText(p.x, p.y + 8, p.z, '+' + c + ' coins', o.gold ? 'gold' : '');
  burst(p.x, p.y + 6, p.z, o.gold ? 50 : 26, 11, 6);
  sfx.magic();
  sfx.cheer();
  if (o.el) {
    o.el.classList.add('gone');
    setTimeout(() => o.el.remove(), CALM ? 0 : 320);
  }
  b.next = min(b.next, 1.2);
  if (b.told < 2) {
    b.told = 2;
    setTimeout(() => boss && say('You earned ' + c + ' coins. Press Upgrades to make your railway better.', 5200), 900);
  }
  if (b.rank < 9 && b.done >= RANKN[b.rank]) {
    b.rank++;
    b.done = 0;
    const g = 40 * b.rank;
    pay(g);
    const S9 = keepStars('boss', b.rank >= 9 ? 3 : b.rank >= 5 ? 2 : b.rank >= 2 ? 1 : 0);
    best('boss', b.rank + 1);
    setTimeout(() => {
      if (!boss) return;
      say('New rank: ' + RANKS[b.rank] + '! +' + g + ' coins' + (S9 ? '. ' + S9 : ''), 4600);
      sfx.cheer();
      for (const q of b.P.values()) burst(q.x, q.y + 7, q.z, 26, 14, 6);
      if (b.rank > 8) {
        say('You are the Railway Boss! The whole country celebrates.', 8000);
        b.t = 140;
        setTimeout(() => boss && fireworks(18), 2600);
      } else fireworks(6, 1);
    }, 1300);
  }
  bossSave();
  bossHud(1);
}
const bossSave = () => {
  const b = boss;
  if (b) store.set('boss', { rank: b.rank, done: b.done, sum: b.sum, told: b.told, up: b.up });
};

/* ----- where goods lie: on the roof of the platform, and on top of the wagons ----- */
function bossRoof(p, q, v) {
  q = max(0, q) % 18;
  const x = ((q % 6) - 2.5) * 1.2,
    z = 3.5 + (floor(q / 6) % 2 ? -0.7 : 0.6),
    y = 4.1 + (q >= 12 ? 1.05 : 0),
    dx = DX[p.d],
    dz = DZ[p.d];
  return v.set(cx(p.j) + x * dz + z * dx, baseY(p.j) + y, cz(p.j) - x * dx + z * dz);
}
function roofOf(c) {
  if (c.top == null) {
    let y = 1.6;
    c.g.updateMatrixWorld(true);
    const m = new THREE.Matrix4().copy(c.g.matrixWorld).invert(),
      q = new THREE.Matrix4(),
      bb = new THREE.Box3();
    c.b.traverse(o => {
      if (!o.isMesh || o.material == BEAM) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      y = max(y, bb.copy(o.geometry.boundingBox).applyMatrix4(q.multiplyMatrices(m, o.matrixWorld)).max.y);
    });
    c.top = clamp(y, 1.5, 3.3);
  }
  return c.top;
}
function bossSlot(t, q, v) {
  const per = 2 + boss.up.load,
    j = t.show ? 1 + min(t.show - 1, floor(q / per)) : 0,
    r = q % per,
    c = t.cars[j];
  v.set(((r % 2) - 0.5) * 1.16, roofOf(c) + (r > 5 ? 1 : 0), per < 3 ? 0 : ((floor(r / 2) % 3) - (per < 5 ? 0.5 : 1)) * 1.12).applyMatrix4(
    c.g.matrixWorld
  );
  v.car = c;
  return v;
}

/* ----- a cow on the rails: trains wait until somebody taps it ----- */
function bossCow() {
  const L = cells.flatMap((c, i) =>
    isStraight(c.t) &&
    !c.a &&
    !c.h &&
    !c.g &&
    !hilly[i] &&
    !stops.has(i) &&
    !own[i] &&
    [0, 1, 2, 3].every(d => {
      const j = nb(i, d);
      return j < 0 || (!own[j] && !stops.has(j));
    })
      ? [i]
      : []
  );
  if (!L.length) return;
  const i = oneOf(L),
    t = toy(k => cow(k));
  t.g.scale.setScalar(1.55);
  t.g.position.set(cx(i), 0.5, cz(i));
  t.g.rotation.y = cells[i].t == 5 ? PI / 2 : 0;
  scene.add(t.g);
  cowAt = i;
  boss.cow = { i, t, w: 26, go: 0, ax: cells[i].t == 5 ? 1 : 0, el: el('div', { className: 'tag moo', textContent: 'Moo! Tap the cow' }) };
  $('#tags').append(boss.cow.el);
  sfx.near(cx(i), cz(i), () => sfx.moo());
}
function bossShoo(paid) {
  const c = boss.cow;
  if (!c || c.go) return;
  c.go = 0.01;
  cowAt = -1;
  c.el.remove();
  sfx.moo();
  if (paid) {
    pay(5);
    boss.sum += 5;
    bossText(cx(c.i), 4, cz(c.i), '+5', 'small');
    sfx.pop();
  }
}
function bossCowStep(dt) {
  const c = boss.cow;
  if (!c) return;
  if (!c.go) {
    c.t.g.position.y = 0.5;
    c.t.g.rotation.z = sin(clock * 2) * 0.03;
    if ((c.w -= dt) < 0) bossShoo();
    return;
  }
  c.go += dt;
  const g = c.t.g,
    u = c.go;
  if (c.ax) g.position.x = cx(c.i) + u * 3.4;
  else g.position.z = cz(c.i) + u * 3.4;
  g.position.y = max(0, 0.5 - u * 0.6) + abs(sin(u * 11)) * 0.35;
  g.scale.setScalar(1.55 * clamp((2.4 - u) * 1.6, 0.01, 1));
  if (u > 2.4) {
    scene.remove(g);
    trash(g);
    boss.cow = null;
  }
}

/* ----- start and stop ----- */
function bossStart() {
  if (boss || ride) return;
  if (tab) openTab(tab);
  useTool({ k: 'look' });
  hideCard();
  const s = store.get('boss') || {},
    u = s.up || {},
    g = new THREE.Group();
  scene.add(g);
  trains.forEach(bossFree);
  boss = {
    rank: clamp(s.rank | 0, 0, 9),
    done: max(0, s.done | 0),
    sum: max(0, s.sum | 0),
    told: s.told | 0,
    up: Object.fromEntries(Object.keys(UPS).map(k => [k, clamp(u[k] | 0, 0, UPS[k].max)])),
    g,
    O: [],
    P: null,
    fly: [],
    fin: [],
    heap: {},
    id: 0,
    next: 0.4,
    cowT: 45 + random() * 30,
    hud: 0,
    hw: 2,
    t: 0,
    sig: '',
    light: 0,
    was: goalNight
  };
  setNight(0);
  for (const k of GOOD) {
    boss.heap[k] = new Heap(GOODS[k].make, 150);
    g.add(boss.heap[k].g);
  }
  boss.arrow = new Heap(
    k =>
      k.on('b', () =>
        k.at(
          0,
          0,
          0,
          () =>
            k.ext(
              [
                [-0.95, -0.5],
                [0, 0.45],
                [0.95, -0.5],
                [0.95, 0.1],
                [0, 1.05],
                [-0.95, 0.1]
              ],
              0.16,
              0,
              0,
              0,
              'white'
            ),
          0,
          PI / 2
        )
      ),
    260
  );
  for (const m of boss.arrow.m) m.castShadow = false;
  g.add(boss.arrow.g);
  document.body.classList.add('boss');
  $('#boss').hidden = false;
  $('#orders').replaceChildren();
  $('#tags').replaceChildren();
  $('#fleet').replaceChildren();
  $('#fleet').dataset.s = '';
  $('#upg').hidden = true;
  bossPlaces();
  setGo(true);
  store.set('bossat', sign + W + H);
  bossHud(1);
  insets();
  wholeSet();
  if (!boss.told) say('Tap an order. A train fetches the goods and brings them.', 6500);
  else say('Welcome back, ' + RANKS[boss.rank] + '!');
  sfx.horn('choo');
}
function bossEnd(quiet) {
  const b = boss;
  if (!b) return;
  bossSave();
  if (b.cow) {
    scene.remove(b.cow.t.g);
    trash(b.cow.t.g);
  }
  cowAt = -1;
  trains.forEach(t => {
    bossFree(t);
    t.sign = null;
  });
  setNight(b.was);
  wire.label();
  scene.remove(b.g);
  b.g.traverse(o => {
    if (o.geometry) o.geometry.dispose();
  });
  boss = null;
  document.body.classList.remove('boss', 'bossbuild');
  $('#boss').hidden = true;
  $('#tags').replaceChildren();
  $('#orders').replaceChildren();
  hideCard();
  insets();
  if (!ride) wholeSet();
  if (!quiet) say('Your railway is saved. Come back any time.');
  changed();
}
// put stations beside free pieces of straight track, far from each other
function bossStations(n) {
  const T = trains.find(t => t.path.length),
    seen = new Set(),
    Q = [T ? T.path[0].i : cells.findIndex(c => c.t)];
  if (Q[0] < 0) return 0;
  seen.add(Q[0]);
  while (Q.length) {
    const i = Q.shift();
    for (const d of sides(cells[i].t)) {
      const j = nb(i, d);
      if (j >= 0 && cells[j].t && !seen.has(j)) {
        seen.add(j);
        Q.push(j);
      }
    }
  }
  const soft = ['', 'pine', 'tree', 'palm', 'cactus', 'lolly', 'flowers', 'mushroom', 'jungle', 'picnic', 'walkers'],
    C1 = [];
  for (const i of seen) {
    const c = cells[i];
    if (!isStraight(c.t) || c.a || c.h || c.g || hilly[i] || stops.has(i)) continue;
    for (const d of c.t == 5 ? [1, 3] : [0, 2]) {
      const j = nb(i, d),
        q = j >= 0 && cells[j];
      if (!q || q.t || q.g || q.b || q.k || !soft.includes(q.o)) continue;
      const f = [2, 1, 3, 0].filter(e => {
          const m = nb(j, e);
          return m >= 0 && cells[m].t == (e % 2 ? 5 : 10);
        }),
        r = f.indexOf(opp(d));
      if (r >= 0) C1.push({ i, j, r });
    }
  }
  let made = 0;
  const P = [...stops].map(i => [i % W, floor(i / W)]),
    put = [];
  keep();
  while (made < n && C1.length) {
    let b1 = null,
      bd = -1;
    for (const q of C1) {
      const x = q.i % W,
        z = floor(q.i / W),
        d = P.length ? min(...P.map(p => abs(p[0] - x) + abs(p[1] - z))) : 50;
      if (d > bd) {
        bd = d;
        b1 = q;
      }
    }
    if (bd < 3) break;
    Object.assign(cells[b1.j], { o: 'station', r: b1.r, oc: '', v: 0, l: '' });
    put.push(b1.j);
    P.push([b1.i % W, floor(b1.i / W)]);
    C1.splice(C1.indexOf(b1), 1);
    made++;
  }
  if (made) {
    refresh(put, {});
    changed();
  } else hist.pop();
  return made;
}
function bossAsk() {
  // which railway shall it be?
  if (store.get('bossat') == sign + W + H && bossFit() >= 3) return bossStart();
  const D = $('#bossask'),
    n = bossFit(),
    tile = (key, pic, o, n, t, c, f) => {
      const cv = el('canvas', { width: 1, height: 1 }),
        b = el('button', { attr: { style: '--c:' + c } }, cv, el('b', { textContent: n }), el('span', { textContent: t }));
      part(cv, key, pic, o);
      b.onclick = () => {
        D.close();
        sfx.start();
        sfx.click();
        f();
      };
      return b;
    };
  $('#bossgrid').replaceChildren(
    tile(
      'Ybossland',
      () =>
        sample(
          (k, a) => {
            k.box(8, 0.5, 9.4, 0, -0.5, 1.4, '#5cb846', 0.06);
            THINGS.station.make(k, a);
            [
              ['gifts', -2.6],
              ['milk', -1.3],
              ['gems', 0],
              ['sweets', 1.3],
              ['bricks', 2.6]
            ].forEach(([g, x]) => k.at(x, 4.15, 3.5, () => GOODS[g].make(k)));
          },
          { clear: () => 1 }
        ),
      { az: 0.5, el: 0.3 },
      'Boss country',
      '8 towns, 3 trains. Made for this game',
      '#c2410c',
      () => {
        store.set('old', pack());
        keep();
        openSet('boss');
        wholeSet();
        wire.label();
        changed();
        bossDue = 1;
      }
    ),
    tile(
      'Ttoot',
      () => sample((k, a) => dressLoco(k, 'red', a, newTrain('toot'))),
      { az: 0.8, el: 0.22 },
      'My own railway',
      n >= 3
        ? n + ' stations, ' + trains.length + (trains.length == 1 ? ' train' : ' trains')
        : (n ? n + (n == 1 ? ' station' : ' stations') : 'No station') + ' yet. I add more for you',
      '#1f6fe5',
      () => {
        if (!trains.length) addTrain(newTrain('toot'));
        if (bossFit() < 3) bossStations(5 - bossFit());
        if (bossFit() < 2) return say('Your track is too short for stations. Make it longer or pick Boss country.', 5000);
        bossStart();
      }
    )
  );
  D.showModal();
}
// wait until the new board has been put together and its trains stand on the rails
let bossDue = 0;
function bossSoon() {
  if (boss || ride || PH) bossDue = 0;
  else if (!todo.length && !later.length && !waiting.length && trains.length) {
    bossDue = 0;
    bossStart();
  }
}

/* ----- the clockwork ----- */
function bossStep(dt) {
  const b = boss;
  b.t += dt;
  if (b.key != [...stops].join()) bossPlaces();
  for (const p of b.P.values()) {
    p.x = cx(p.j) + DX[p.d] * 1.4;
    p.z = cz(p.j) + DZ[p.d] * 1.4;
    p.y = baseY(p.j);
  }
  if (b.O.length + b.fin.length < 3 + b.up.slot && (b.next -= dt) < 0) {
    b.next = b.O.length ? 3 + random() * 6 : 0.7;
    if (!bossOrder(b.rank > 0 && random() < 0.15)) b.next = 4;
  }
  for (const o of b.O) {
    if (o.t > 0 && (o.t -= dt * (o.T.length ? 0.55 : 1)) <= 0) {
      o.t = 0;
      o.late = 1;
      o.pay = max(5, five(o.pay / 2));
    }
    o.T = o.T.filter(t => trains.includes(t) && t.job && t.job.o == o);
  }
  for (const f of [...b.fin])
    if ((f.w -= dt) < 0) {
      b.fin.splice(b.fin.indexOf(f), 1);
      bossDone(f.o, f.p);
    }
  if (b.up.help && (b.hw -= dt) < 0) {
    b.hw = 2.2;
    const busy = trains.filter(t => t.job).length;
    if (busy < [0, 1, 2, 99][b.up.help]) for (const o of b.O) if (bossLeft(o) > 0 && !o.T.length && bossSend(o, null, true)) break;
  }
  {
    const u = (b.t + 20) % 240,
      n = u < 130 ? 0 : u < 160 ? 0.5 : u < 215 ? 1 : 0.5;
    if (n != b.light) {
      b.light = n;
      setNight(n);
    }
  }
  if ((b.cowT -= dt) < 0 && !b.cow) {
    b.cowT = 55 + random() * 60;
    if (!ride) bossCow();
  }
  bossCowStep(dt);
  for (const t of trains) {
    // turning round, and trains that cannot get there any more
    if (!t.job) continue;
    if (t.man && !t.man.auto) {
      t.flip = 0;
      t.hold = false;
      continue;
    }
    if (t.flip && !(t.wait > 0.12)) {
      if (t.v > 0.15) t.hold = true;
      else {
        const f = t.flip;
        t.hold = false;
        t.flip = 0;
        t.wait = 0;
        if (f == 1) t.back();
        else {
          bossStop(t, t.goal);
          t.done = true;
        }
      }
    }
    if ((t.look = (t.look || 0) - dt) < 0) {
      t.look = 0.35;
      if (!t.path.length || bossFar(t, t.goal) >= FARWAY) {
        const o = t.job.o;
        bossFree(t);
        o.T = o.T.filter(q => q != t);
        say('The way to ' + b.P.get(o.to).n + ' is cut. Join the tracks again.');
      } else t.way = bossPath(t);
    }
  }
  /* draw: goods that wait, ride and fly, and the way of every train */
  for (const o of b.O) {
    const p = b.P.get(o.from),
      n = min(18, bossAt(o));
    for (let q = 0; q < n; q++) {
      bossRoof(p, q, _b1);
      b.heap[o.g].put(_b1.x, _b1.y, _b1.z, 1.05, atan2(DX[p.d], DZ[p.d]) + (((q * 7) % 5) - 2) * 0.06);
    }
  }
  for (const t of trains)
    if (t.load && t.path.length)
      for (let q = 0; q < t.load.n; q++) {
        const v = bossSlot(t, q, _b1),
          g = v.car.g;
        b.heap[t.load.g].put(v.x, v.y + v.car.b.position.y, v.z, 0.98, g.rotation.y, g.rotation.x);
      }
  for (const f of [...b.fly]) {
    f.t += dt;
    const u = clamp(f.t / f.d, 0, 1),
      e = f.to ? (trains.includes(f.to) && f.to.path.length ? bossSlot(f.to, f.q, _b2) : f.a) : f.b;
    _b1.copy(f.a).lerp(e, smooth(u));
    _b1.y += sin(u * PI) * 3.4;
    b.heap[f.g].put(_b1.x, _b1.y, _b1.z, 1.05 * (f.b && u > 0.85 ? (1 - u) / 0.15 : 1) + 0.001, u * 6, 0);
    if (f.t >= f.d) {
      b.fly.splice(b.fly.indexOf(f), 1);
      f.end();
    }
  }
  for (const t of trains)
    if (t.job && t.way && !(ride && ride.t == t && ride.k != 'cab')) {
      const c = _bc.setRGB(...col(t.color == 'rainbow' ? 'yellow' : t.color));
      t.way.forEach(([x, y, z, r], i) => {
        const k = (clock * 2.6 - i * 0.22) % 1;
        b.arrow.put(x, y, z, 0.8 + 0.55 * max(0, 1 - (k < 0 ? k + 1 : k) * 2.2), r, 0, c);
      });
    }
  for (const k of GOOD) b.heap[k].done();
  b.arrow.done(1);
  if (!ride) {
    bossTags();
    if ((b.hud -= dt) < 0) {
      b.hud = 0.2;
      bossHud();
    }
  }
}
// the squares in front of a train as far as the station it drives to
function bossPath(t) {
  const L = [],
    P = t.path,
    f = t.dir > 0,
    g = f ? P[P.length - 1] : P[0],
    D = wayMap(t.goal);
  let i = g.i,
    x = f ? g.b : g.a;
  if (t.flip) return L;
  for (let n = 0; n < 60 && x >= 0; n++) {
    const j = nb(i, x),
      e = opp(x);
    if (j < 0 || !((cells[j].t >> e) & 1)) break;
    const o = sides(cells[j].t).filter(q => q != e),
      y = !o.length ? -1 : o.length == 3 ? opp(e) : o.length == 2 ? (D[j * 4 + o[0]] <= D[j * 4 + o[1]] ? o[0] : o[1]) : o[0],
      l = segLen(e, y);
    if (!hill.tun || !hill.tun[j])
      for (const u of [0.25, 0.75]) {
        spot(e, y, l * u, _bo);
        L.push([cx(j) + _bo.x, railY(j, e, y, l * u) + RAILY + 0.3, cz(j) + _bo.z, atan2(_bo.dx, _bo.dz)]);
      }
    if (j == t.goal) break;
    i = j;
    x = y;
  }
  return L;
}

/* ----- what is on the screen ----- */
function bossText(x, y, z, s, cls) {
  if (ride) return tell(s);
  _b1.set(x, y, z).project(camera);
  if (_b1.z > 1) return;
  const e = el('div', { className: 'gain ' + (cls || ''), textContent: s });
  e.style.left = clamp(((_b1.x + 1) / 2) * vw, 84, vw - 84) + 'px';
  e.style.top = clamp(((1 - _b1.y) / 2) * vh, 110, vh - 90) + 'px';
  $('#boss').append(e);
  setTimeout(() => e.remove(), 1700);
}
function bossTags() {
  const b = boss,
    show = (e, x, y, z) => {
      _b1.set(x, y, z).project(camera);
      const u = ((_b1.x + 1) / 2) * vw,
        v = ((1 - _b1.y) / 2) * vh,
        ok = _b1.z < 1 && u > -60 && u < vw + 60 && v > 30 && v < vh + 20;
      e.style.visibility = ok ? 'visible' : 'hidden';
      if (ok) e.style.transform = `translate(${u.toFixed(1)}px,${v.toFixed(1)}px) translate(-50%,-100%)`;
    };
  for (const p of b.P.values()) {
    const F = b.O.filter(o => o.from == p.i && bossAt(o) > 0),
      T = b.O.filter(o => o.to == p.i),
      s = p.n + F.map(o => o.g + bossAt(o)).join() + '|' + T.map(o => o.g + (o.n - o.got)).join();
    if (s != p.sig) {
      p.sig = s;
      const chip = (g, n, c) => {
        const cv = el('canvas', { width: 1, height: 1 }),
          e = el('i', { className: c }, cv, el('span', { textContent: n }));
        goodPicture(cv, g);
        return e;
      };
      p.el.replaceChildren(
        el('b', { textContent: p.n }),
        ...F.map(o => chip(o.g, bossAt(o), 'from')),
        ...T.map(o => chip(o.g, o.n - o.got, 'to'))
      );
    }
    show(p.el, cx(p.j), p.y + 10.5, cz(p.j));
  }
  for (const t of trains) {
    const j = t.job,
      e = t.sign;
    if (!j || !t.path.length) {
      if (e) {
        e.remove();
        t.sign = null;
      }
      continue;
    }
    const s = j.o.g + j.n + j.on;
    if (!e || e.sig != s) {
      if (e) e.remove();
      const cv = el('canvas', { width: 1, height: 1 });
      goodPicture(cv, j.o.g);
      t.sign = el(
        'div',
        { className: 'tag cargo' + (j.on ? ' full' : ''), attr: { style: '--c:' + (C[t.color] || t.color) } },
        cv,
        el('span', { textContent: j.n })
      );
      t.sign.sig = s;
      $('#tags').append(t.sign);
    }
    const p = t.cars[0].g.position;
    show(t.sign, p.x, p.y + 5.6, p.z);
  }
  if (b.cow && !b.cow.go) show(b.cow.el, cx(b.cow.i), 4.6, cz(b.cow.i));
}
function bossHud(now) {
  const b = boss,
    need = RANKN[b.rank],
    c = coins(),
    s = [b.rank, b.done, c].join();
  if (s != b.sig || now) {
    b.sig = s;
    $('#rankn').textContent = RANKS[b.rank];
    $('#rankbar').style.width = (b.rank > 8 ? 100 : min(100, (b.done / need) * 100)) + '%';
    $('#ranks').textContent = b.rank > 8 ? b.done + ' orders done' : b.done + ' of ' + need + ' orders';
    const e = $('#bcoins span');
    if (e.textContent != short(c)) {
      e.textContent = short(c);
      $('#bcoins').classList.remove('hop');
      void $('#bcoins').offsetWidth;
      $('#bcoins').classList.add('hop');
    }
    if (!$('#upg').hidden) bossShop();
    const can = Object.keys(UPS).some(k => bossCan(k) && bossCost(k) <= c);
    $('#bossup').classList.toggle('ready', can);
  }
  const box = $('#orders');
  for (const o of b.O) {
    if (!o.el) {
      const cv = el('canvas', { width: 1, height: 1 }),
        A = b.P.get(o.from),
        B1 = b.P.get(o.to);
      goodPicture(cv, o.g);
      o.el = el(
        'button',
        { className: 'order' + (o.gold ? ' gold' : '') },
        cv,
        el('b', { textContent: o.n + ' ' + GOODS[o.g].n }),
        el('span', { className: 'ow', innerHTML: `<i style="--c:${A.c}">${A.n}</i>${icon('go')}<i style="--c:${B1.c}">${B1.n}</i>` }),
        el('em'),
        el('u', {}, el('u')),
        el('small')
      );
      o.el.onclick = () => bossTapOrder(o);
      box.append(o.el);
      if (o.gold) say('A golden order! It pays three times as much.', 3600);
    }
    const t = o.T[0],
      on = o.T.some(t => t.job.on),
      txt = !t ? 'Send a train' : on ? 'On the way' : 'Fetching',
      x = [o.pay, txt, o.late, o.got, round((o.t / o.time) * 40)].join();
    if (x == o.x) continue;
    o.x = x;
    o.el.querySelector('em').textContent = '+' + o.pay;
    o.el.querySelector('small').textContent = (o.got ? o.got + ' there. ' : '') + txt;
    o.el.classList.toggle('sent', !!t);
    o.el.classList.toggle('late', !!o.late);
    o.el.querySelector('u u').style.width = (o.t / o.time) * 100 + '%';
    o.el.setAttribute('aria-label', `${o.n} ${GOODS[o.g].n} from ${b.P.get(o.from).n} to ${b.P.get(o.to).n}, ${o.pay} coins. ${txt}`);
  }
  $('#orders').classList.toggle('first', b.told < 1);
  bossFleet();
}
// all trains in a row: green is free, blue is at work
function bossFleet() {
  const L = trains.filter(t => t.path.length),
    F = $('#fleet'),
    s = L.map(t =>
      [
        t.id,
        JSON.stringify([t.d.k, t.d.b, t.d.c, t.d.c2, t.d.hat, t.d.eye, t.d.face]),
        t.job ? t.job.o.g + t.job.n + t.job.on : '',
        boss.eye == t
      ].join()
    ).join('|');
  if (F.dataset.s == s) return;
  F.dataset.s = s;
  F.replaceChildren(
    ...L.map(t => {
      const cv = el('canvas', { width: 1, height: 1 }),
        j = t.job,
        b = el(
          'button',
          {
            className: 'ft' + (j ? (j.on ? ' full' : ' busy') : ''),
            attr: { 'aria-label': nameOfTrain(t) + ': ' + bossJob(t), 'aria-pressed': boss.eye == t }
          },
          cv
        );
      trainPicture(cv, t.d, 'F' + JSON.stringify([t.d.k, t.d.b, t.d.c, t.d.c2, t.d.wc, t.d.hat, t.d.eye, t.d.face, t.d.front, t.d.st]));
      if (j) {
        const g = el('canvas', { width: 1, height: 1, className: 'fg' });
        goodPicture(g, j.o.g);
        b.append(g);
      }
      b.onclick = () => {
        if (!trains.includes(t)) return;
        sfx.start();
        sfx.click();
        hero = boss.eye = t;
        followTrain(t, vw < 760 ? 60 : 46);
        bossCard(t);
        bossFleet();
      };
      return b;
    })
  );
}
function bossTapOrder(o) {
  if (!boss || !boss.O.includes(o)) return;
  sfx.start();
  sfx.click();
  if (!o.T.length) {
    if (bossSend(o)) {
      bossHud(1);
      say(nameOfTrain(o.T[0]) + ' fetches ' + o.T[0].job.n + ' ' + GOODS[o.g].n + ' at ' + boss.P.get(o.from).n, 2600);
    }
  } else {
    const t = o.T[0];
    hero = t;
    followTrain(t, vw < 760 ? 60 : 46);
    bossCard(t);
  }
}
// what can still be bought
const bossCan = k =>
    k == 'long' ? trains.some(t => t.path.length && t.d.w.length < 5) : k == 'train' ? trains.length < LAMPS : boss.up[k] < UPS[k].max,
  bossCost = k => UPS[k].cost(k == 'train' ? max(0, trains.length - 3) : boss.up[k]);
function bossShop() {
  const c = coins(),
    W1 = $('#upgs'),
    at0 = W1.scrollLeft;
  W1.replaceChildren(
    ...Object.keys(UPS).map(k => {
      const U1 = UPS[k],
        can = bossCan(k),
        cost = bossCost(k),
        cv = el('canvas', { width: 1, height: 1 }),
        b = el(
          'button',
          { className: 'up' + (!can ? ' full' : cost > c ? ' poor' : '') },
          cv,
          el('b', { textContent: U1.n }),
          el('span', { textContent: UPTEXT[k](boss.up[k]) }),
          el('em', { textContent: can ? short(cost) + ' coins' : 'Full' })
        );
      if (U1.max < 20)
        b.append(
          el('u', { innerHTML: Array.from({ length: U1.max }, (_, i) => `<i class="${i < boss.up[k] ? 'on' : ''}"></i>`).join('') })
        );
      part(cv, ...U1.pic);
      b.onclick = () => bossBuy(k);
      return b;
    })
  );
  W1.scrollLeft = at0;
}
function bossBuy(k) {
  sfx.start();
  if (!bossCan(k)) {
    sfx.off();
    return say(k == 'train' ? 'Eight trains is the most.' : 'This is as good as it gets.');
  }
  const c = bossCost(k);
  if (coins() < c) {
    sfx.off();
    return say('You need ' + short(c) + ' coins. Finish more orders.');
  }
  if (k == 'long') {
    const t = trains.filter(t => t.path.length && t.d.w.length < 5).sort((p, q) => p.d.w.length - q.d.w.length)[0];
    t.d.w.push({ k: oneOf(['coach', 'logs', 'candy', 'riders', 'milk']), c: '' });
    t.show = t.d.w.length;
    t.build();
    t.check();
    if (t.show < t.d.w.length) {
      t.d.w.pop();
      t.build();
      t.check();
      return say('There is no room for a longer train just now. Try again in a moment.');
    }
    boss.eye = t;
    t.joy = 1;
    changed();
  }
  if (k == 'train') {
    const have = trains.map(t => t.d.k),
      n = Object.keys(LOCOS).find(q => !have.includes(q)) || oneOf(Object.keys(LOCOS)),
      t = addTrain(newTrain(n));
    if (!t || !t.path.length) {
      if (t) dropTrain(t);
      return say('There is no room on the track. Build a longer one first.');
    }
    hero = t;
    t.toot();
    changed();
  }
  pay(-c);
  boss.up[k]++;
  sfx.magic();
  const s = {
    fast: 'All trains are faster now',
    load: 'Every wagon takes ' + (2 + boss.up.load) + ' pieces now',
    long: 'One more wagon',
    train: 'A new train is on the rails',
    pay: 'Orders pay more now',
    slot: 'More orders at once',
    help: 'He sends trains by himself now'
  }[k];
  say(s + '!');
  if (k == 'pay') for (const p of boss.P.values()) burst(p.x, p.y + 7, p.z, 10, 8, 4);
  if (k == 'fast') trains.forEach(t => (t.boost = max(t.boost, 1.6)));
  bossSave();
  bossShop();
  bossHud(1);
}
const bossJob = t => {
  const j = t.job,
    P = boss.P;
  return j
    ? (j.on ? 'Brings ' : 'Fetches ') + j.n + ' ' + GOODS[j.o.g].n + (j.on ? ' to ' : ' at ') + P.get(t.goal).n
    : 'Free. Tap an order to send it.';
};
function bossCard(t) {
  const c = $('#card'),
    B = (ic, n, f, col1) => {
      const b = el('button', { className: 'act', innerHTML: icon(ic), attr: { style: '--c:' + col1 } });
      b.append(el('span', { textContent: n }));
      b.onclick = () => {
        sfx.start();
        f();
      };
      return b;
    },
    stay = () => {
      clearTimeout(showCard.t);
      showCard.t = setTimeout(hideCard, 9000);
    };
  c.replaceChildren(
    el('b', { textContent: nameOfTrain(t) }),
    el('p', { textContent: bossJob(t) }),
    el(
      'div',
      {},
      B(
        'boost',
        'Boost',
        () => {
          if (t.boost > 0) return;
          t.boost = 3.4;
          sfx.whoosh();
          stay();
        },
        '#ff7a1a'
      ),
      B(
        'eye',
        'Follow',
        () => {
          followTrain(t, vw < 760 ? 60 : 40);
          stay();
        },
        '#4a3fc0'
      ),
      B(
        'wheel',
        'Drive',
        () => {
          hideCard();
          startRide('cab', { t });
        },
        '#2ea043'
      ),
      B(
        'seat',
        'Sit inside',
        () => {
          hideCard();
          startRide('seat', { t });
        },
        '#1f6fe5'
      )
    )
  );
  c.hidden = false;
  stay();
}
function bossTown(p) {
  const c = $('#card'),
    F = boss.O.filter(o => o.from == p.i && !o.T.length),
    cv = el('canvas', { width: 1, height: 1, className: 'pic' });
  goodPicture(cv, p.g);
  const L = F.map(o => {
    const b = el('button', {
      className: 'chip',
      textContent: 'Send a train for ' + o.n + ' ' + GOODS[o.g].n,
      attr: { style: '--c:#2ea043' }
    });
    b.onclick = () => {
      hideCard();
      bossTapOrder(o);
    };
    return b;
  });
  c.replaceChildren(
    el('b', { textContent: p.n }),
    cv,
    el('p', { textContent: 'This town makes ' + GOODS[p.g].n + '.' }),
    el('div', {}, ...L)
  );
  c.hidden = false;
  clearTimeout(showCard.t);
  showCard.t = setTimeout(hideCard, 8000);
}
// a tap while you are the boss; true when it was for the game
function bossTap(x, y) {
  const b = boss,
    c = b.cow;
  if (c && !c.go) {
    _b1.set(cx(c.i), 2, cz(c.i)).project(camera);
    if (hypot(((_b1.x + 1) / 2) * vw - x, ((1 - _b1.y) / 2) * vh - y) < 56) {
      bossShoo(true);
      return true;
    }
  }
  const h = trainAt(x, y);
  if (h) {
    hero = b.eye = h.t;
    h.t.toot();
    bossCard(h.t);
    return true;
  }
  const i = cellAt(x, y, true);
  for (const p of b.P.values())
    if (p.j == i) {
      sfx.bell();
      if (built[i]) built[i].w = 1;
      bossTown(p);
      return true;
    }
  hideCard();
  return false;
}
// for somebody who drives the train himself
function bossNote(r) {
  const t = r.t,
    j = t.job;
  if (!j) return 'No order for this train';
  if ((r.nw = (r.nw || 0) - 1) < 0) {
    r.nw = 20;
    r.way = wayBy(t, t.goal);
  }
  const w = r.way;
  return (
    (j.on ? 'Bring ' : 'Fetch ') +
    j.n +
    ' ' +
    GOODS[j.o.g].n +
    (j.on ? ' to ' : ' at ') +
    boss.P.get(t.goal).n +
    (w
      ? w.n
        ? ' · ' +
          w.n * 8 +
          ' m' +
          (w.turn ? (w.turn.w == 'L' ? ' · fork: left' : w.turn.w == 'R' ? ' · fork: right' : ' · fork: straight') : '')
        : ' · stop here'
      : ' · drive back')
  );
}
