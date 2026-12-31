/* ===== Smoke, bubbles, stars and confetti ===== */
class Bits {
  constructor(geo, n, mat) {
    this.m = new THREE.InstancedMesh(geo, mat, n);
    this.m.frustumCulled = false;
    this.n = n;
    this.P = [];
    for (let i = 0; i < n; i++) this.m.setColorAt(i, new THREE.Color(1, 1, 1));
    this.m.count = 0;
    this.o = new THREE.Object3D();
    this.c = new THREE.Color();
  }
  add(x, y, z, vx, vy, vz, size, life, color, o = {}) {
    if (this.P.length >= this.n) this.P.shift();
    this.P.push({ x, y, z, vx, vy, vz, size, life, t: 0, c: col(color), g: 0, drag: 0.6, grow: 1, spin: 0, r: random() * 6, ...o });
  }
  step(dt) {
    let j = 0;
    this.P = this.P.filter(p => (p.t += dt) < p.life);
    for (const p of this.P) {
      const f = Math.exp(-p.drag * dt);
      p.vx *= f;
      p.vz *= f;
      p.vy = p.vy * f - p.g * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      if (p.y < 0.15 && p.g) {
        p.y = 0.15;
        p.vx = p.vz = p.vy = 0;
        p.spin = 0;
      }
      const u = p.t / p.life,
        s = p.size * (p.grow ? 0.45 + 0.9 * sqrt(u) : 1) * (u > 0.7 ? (1 - u) / 0.3 : 1);
      p.r += p.spin * dt;
      const o = this.o;
      o.position.set(p.x, p.y, p.z);
      o.rotation.set(p.r, p.r * 0.7, 0);
      o.scale.setScalar(max(min(s, (o.position.distanceTo(camera.position) - 1) * 0.09), 0.001));
      /* never a cloud right in front of the eye */ o.updateMatrix();
      this.m.setMatrixAt(j, o.matrix);
      this.c.setRGB(...p.c);
      this.m.setColorAt(j++, this.c);
    }
    this.m.count = j;
    this.m.instanceMatrix.needsUpdate = true;
    if (this.m.instanceColor) this.m.instanceColor.needsUpdate = true;
  }
}
const white = f => {
  const k = new Kit();
  f(k);
  return k.mesh().children[0].geometry;
};
const puffs = new Bits(
  white(k => k.ball(1, 0, 0, 0, '#ffffff', SMALL ? 12 : 16)),
  260,
  plastic('puff', { roughness: 0.95, envMapIntensity: 0.22 })
);
const chips = new Bits(
  white(k => {
    k.box(0.5, 0.2, 0.5, 0, -0.1, 0, '#ffffff', 0.04, 1);
    k.stud(0, 0.1, 0, '#ffffff', 0.16, 0.12);
  }),
  260,
  plastic('puff', { envMapIntensity: 0.4 })
);
const bubs = new Bits(
  white(k => k.ball(1, 0, 0, 0, '#ffffff', 10)),
  160,
  plastic('puff', { roughness: 0.1, transparent: true, opacity: 0.5, depthWrite: false })
);
bubs.m.renderOrder = 2;
const burst = (x, y, z, n = 26, up = 9, spread = 4) => {
  for (let i = 0; i < n; i++)
    chips.add(
      x,
      y,
      z,
      (random() - 0.5) * 2 * spread,
      up * (0.6 + random() * 0.7),
      (random() - 0.5) * 2 * spread,
      0.7 + random() * 0.6,
      2.2 + random(),
      RAINBOW[(random() * 6) | 0],
      { g: 15, drag: 0.5, grow: 0, spin: 6 + random() * 8 }
    );
};

/* ===== Trains: each one owns the track squares it stands on, so two trains never share a square ===== */
const LOCO = 4.4,
  WAG = 3.7,
  BRAKE = 13;
let SPEED = 7.2,
  rate = 1,
  running = !CALM;
const trains = [],
  own = [],
  pace = { toot: 1, quack: 1.18, chomp: 0.86, bubbles: 0.95, moo: 0.9, sprinkle: 1.06, zoom: 1.4, bolt: 1.1, puff: 0.92 },
  NOTCH = [0, 4, 8, 12.5, 18];
let serial = 0;
const axle = new THREE.InstancedMesh(
  white(k => {
    for (const s of [-1, 1])
      k.at(
        s * 0.84,
        0,
        0,
        () => {
          k.lathe(
            [
              [0.14, -0.16],
              [WR - 0.05, -0.16],
              [WR, -0.1],
              [WR, 0.1],
              [WR - 0.05, 0.16]
            ],
            '#3d414f',
            18
          );
          k.lathe(
            [
              [WR - 0.06, 0.16],
              [WR - 0.08, 0.2],
              [0.12, 0.2]
            ],
            '#ffffff',
            18
          );
          k.lathe(
            [
              [0.12, 0.2],
              [0.12, 0.26],
              [0, 0.28]
            ],
            '#fff',
            8
          );
          for (let i = 0; i < 4; i++) k.at(0, 0.2, 0, () => k.box(0.1, 0.05, 0.3, 0, 0, 0.2, '#4a4f60', 0.01), (i * PI) / 2);
        },
        0,
        0,
        (-s * PI) / 2
      );
    k.rod([-0.7, 0, 0], [0.7, 0, 0], 0.1, '#555b6e', 6);
  }),
  MAT.p,
  160
);
axle.castShadow = true;
axle.frustumCulled = false;
for (let i = 0; i < 160; i++) axle.setColorAt(i, new THREE.Color(1, 1, 1));

// Railway Boss is running, and the square where a cow stands on the rails
let boss = null,
  cowAt = -1;
// how many squares it is to square `goal`, for every square and the side it is left by; worked out once from the goal backwards
const ways = new Map(),
  FARWAY = 9999;
function wayMap(goal) {
  let D = ways.get(goal);
  if (D) return D;
  D = new Int16Array(W * H * 4).fill(FARWAY);
  const Q = [];
  const into = (k, y, n) => {
    const o = sides(cells[k].t);
    for (const e of o) {
      if (e == y || (y >= 0 && o.length == 4 && y != opp(e))) continue;
      const j = nb(k, e),
        x = opp(e);
      if (j < 0 || !((cells[j].t >> x) & 1)) continue;
      const s = j * 4 + x;
      if (D[s] > n) {
        D[s] = n;
        Q.push(s);
      }
    }
  };
  into(goal, -1, 1);
  for (let q = 0; q < Q.length; q++) into(Q[q] >> 2, Q[q] & 3, D[Q[q]] + 1);
  ways.set(goal, D);
  return D;
}
// a train that has to go somewhere takes the shorter way at a fork, but not into the back of another train when there is a way round
function goalWay(j, o, t) {
  const D = wayMap(t.goal),
    a = D[j * 4 + o[0]],
    b = D[j * 4 + o[1]];
  if (a >= FARWAY && b >= FARWAY) return clearWay(j, o, (points[j] || 0) % 2, t);
  const p = a <= b ? o[0] : o[1],
    q = p == o[0] ? o[1] : o[0];
  return abs(a - b) < 14 && freeWay(j, p, t) < 2 && freeWay(j, q, t) > 3 ? q : p;
}
// next square when leaving square i by side d; a driver chooses the way at a fork, other trains take turns
function follow(i, d, t) {
  const j = d < 0 ? -1 : nb(i, d);
  if (j < 0) return null;
  const m = cells[j].t,
    e = opp(d);
  if (!((m >> e) & 1)) return null;
  const o = sides(m).filter(x => x != e),
    fork = o.length == 2;
  return {
    i: j,
    e,
    x:
      o.length == 0
        ? -1
        : o.length == 3
          ? opp(e)
          : fork
            ? t && t.man && (t.man.turn || !t.man.auto)
              ? turnTo(o, opp(e), t.man.turn)
              : t && t.goal != null
                ? goalWay(j, o, t)
                : clearWay(j, o, (points[j] || 0) % 2, t)
            : o[0],
    fork
  };
}
// how many squares are free behind side x of square j?
function freeWay(j, x, t) {
  for (let n = 0; n < 12; n++) {
    const k = nb(j, x),
      e = opp(x);
    if (k < 0 || !((cells[k].t >> e) & 1) || (own[k] && own[k] != t)) return n;
    const o = sides(cells[k].t).filter(q => q != e);
    if (!o.length) return n;
    j = k;
    x = o.length == 3 ? opp(e) : o[0];
  }
  return 99;
}
// trains take turns at a fork, but rather go where no other train is near
function clearWay(j, o, p, t) {
  if (!t) return o[p];
  const a = freeWay(j, o[p], t),
    b = a < 99 ? freeWay(j, o[1 - p], t) : 0;
  return b > a + 2 ? o[1 - p] : o[p];
}
// of the ways o, the one that goes L left, R right or straight on when rolling towards side d
const turnTo = (o, d, w) => {
  const want = w == 'L' ? (d + 3) % 4 : w == 'R' ? (d + 1) % 4 : d;
  return o.includes(want) ? want : o.includes(d) ? d : o[0];
};
const ahead = (g, t) => {
  const f = follow(g.i, g.b, t);
  return f && { i: f.i, a: f.e, b: f.x, L: segLen(f.e, f.x), fork: f.fork };
};
const behind = (g, t) => {
  const f = follow(g.i, g.a, t);
  return f && { i: f.i, a: f.x, b: f.e, L: segLen(f.x, f.e), fork: f.fork };
};
const _a = {},
  _b = {},
  _c = {};
// will a train reach square i within the next n squares?
function coming(i, n) {
  for (const t of trains) {
    if (!t.path.length) continue;
    if (t.path.some(g => g.i == i)) return true;
    const f = t.dir > 0;
    let g = f ? t.path[t.path.length - 1] : t.path[0];
    for (let k = n + (t.boost > 0 ? 2 : 0); k > 0; k--) {
      g = f ? ahead(g, t) : behind(g, t);
      if (!g) break;
      if (g.i == i) return true;
    }
  }
  return false;
}
const carOnTrack = i => movers.some(m => m.i == i && m.u > 2 - m.half && m.u < 6 + m.half);

class Train {
  constructor(d) {
    this.d = d;
    this.id = serial++;
    this.g = new THREE.Group();
    scene.add(this.g);
    this.cars = [];
    this.path = [];
    this.s = 0;
    this.dir = 1;
    this.v = this.roll = this.turn = this.joy = this.fast = this.boost = this.slow = this.wait = this.stuck = this.puff = this.pax = 0;
    this.man = null;
    this.hold = false;
    this.show = d.w.length;
    this.build();
  }
  get def() {
    return LOCOS[this.d.b || this.d.k];
  }
  get color() {
    return this.d.c || this.def.c;
  }
  build() {
    this.cars.forEach(c => {
      this.g.remove(c.g);
      trash(c.g);
    });
    this.cars = [];
    this.show = min(this.show, this.d.w.length);
    for (let j = 0; j <= this.d.w.length; j++) this.car(j);
    this.place(0);
  }
  car(j) {
    const old = this.cars[j],
      g = new THREE.Group(),
      b = new THREE.Group(),
      k = new Kit(),
      w = this.d.w[j - 1];
    g.add(b);
    g.rotation.order = 'YXZ';
    if (old) {
      this.g.remove(old.g);
      trash(old.g);
    }
    const main = (w && w.c) || (j && !w.c && this.d.k == 'moo' && this.color == 'white' && w.k != 'milk' ? 'pink' : this.color),
      c = main == 'rainbow' ? RAINBOW[(j + 5) % 6] : main,
      a = ctx(k, b, { seed: this.id * 31 + 7 + (j ? j : 0), tr: this });
    if (j) {
      k.box(1.9, 0.36, 3.1, 0, 0.55, 0, INK, 0.07, 1);
      k.tube(0.13, 3.8, 0, 0.72, -1.9, 'steel', { n: 8, b: 0.02 });
      WAGONS[w.k].make(k, c, a);
    } else dressLoco(k, c, a, this.d);
    const m = k.mesh();
    while (m.children.length) b.add(m.children[0]);
    this.g.add(g);
    this.cars[j] = {
      g,
      b,
      anim: a.anim,
      off: j ? LOCO + 0.5 + 1.6 + (j - 1) * WAG : LOCO / 2,
      r: j ? 0.95 : 1.25,
      ax: j ? [-0.95, 0.95] : this.def.ax,
      wc: j ? c : this.d.wc || this.def.wc,
      on: old && old.on,
      half: old && old.half
    };
    g.visible = j <= this.show && this.path.length > 0;
    if (old) {
      g.position.copy(old.g.position);
      g.rotation.copy(old.g.rotation);
    }
  }
  get len() {
    return LOCO + this.show * WAG;
  }
  // the spot d behind the nose
  point(d, o) {
    let u = this.s - d,
      j = 0;
    const P = this.path;
    while (j < P.length - 1 && u > P[j].L) {
      u -= P[j].L;
      j++;
    }
    const g = P[j];
    spot(g.a, g.b, u, o);
    o.x += cx(g.i);
    o.z += cz(g.i);
    o.j = j;
    o.u = u;
    o.y = cells[g.i] ? (cells[g.i].a == 'jump' && g.a >= 0 && g.b >= 0 ? hopY(u) : railY(g.i, g.a, g.b, u)) : 0;
    return o;
  }
  // stand on square i with the nose towards side b; leaves off wagons that do not fit
  seat(i, b, need = this.d.w.length) {
    const c = cells[i];
    if (!c || !((c.t >> b) & 1) || (own[i] && own[i] != this)) return -1;
    const o = sides(c.t).filter(d => d != b),
      a = o.length ? (o.includes(opp(b)) ? opp(b) : o[0]) : -1;
    const P = [{ i, a, b, L: segLen(a, b) }];
    let L = P[0].L;
    const want = LOCO + need * WAG + 0.9;
    while (L < want) {
      const p = behind(P[0]);
      if (!p || (own[p.i] && own[p.i] != this) || (P.some(g => g.i == p.i) && cells[p.i].t != 15)) break;
      P.unshift(p);
      L += p.L;
    }
    const n = min(need, floor((L - 0.5 - LOCO) / WAG));
    if (n < 0) return -1;
    this.trial = { P, s: L - 0.35, n };
    return n;
  }
  settle() {
    const t = this.trial;
    this.path = t.P;
    this.s = t.s;
    this.show = t.n;
    this.dir = 1;
    this.v = this.stuck = this.wait = 0;
    this.path.forEach(g => (own[g.i] = this));
    this.cars.forEach((c, j) => {
      c.g.visible = j <= this.show;
      c.on = null;
    });
    this.place(0);
  }
  find(i, b) {
    // a good free place, near square i when given
    claim();
    if (i >= 0 && this.seat(i, b) == this.d.w.length) return (this.settle(), true);
    let best = -1,
      keep = null;
    const order = cells
      .map((c, j) => j)
      .filter(j => cells[j].t)
      .sort((p, q) =>
        i >= 0
          ? hypot(cx(p) - cx(i), cz(p) - cz(i)) - hypot(cx(q) - cx(i), cz(q) - cz(i))
          : ((p * 37 + this.id * 11) % 101) - ((q * 37 + this.id * 11) % 101)
      );
    for (const j of order) {
      for (const d of sides(cells[j].t)) {
        let n = this.seat(j, d);
        if (n < 0) continue;
        n -= this.headOn(j, d);
        if (n > best) {
          best = n;
          keep = this.trial;
        }
      }
      if (best >= this.d.w.length) break;
    }
    if (keep) {
      this.trial = keep;
      this.settle();
      return true;
    }
    this.path = [];
    this.cars.forEach(c => (c.g.visible = false));
    return false;
  }
  // would a train that starts at i through side d meet another one nose to nose?
  headOn(i, d) {
    let g = { i, b: d };
    for (let n = 0; n < 130; n++) {
      g = ahead(g);
      if (!g) return 0;
      const o = own[g.i];
      if (o && o != this) {
        const q = o.path.find(p => p.i == g.i);
        if (!q || (q.a >= 0 && bend(q.a, q.b) != bend(g.a, g.b)) || abs(q.a - g.a) == 1 || (abs(q.a - g.a) == 3 && !bend(g.a, g.b)))
          continue;
        return (q.a == g.a) == o.dir > 0 ? 0 : 0.5;
      }
    }
    return 0;
  }
  // after building work: is the track under this train still there?
  check() {
    const ok =
      this.path.length &&
      this.path.every(g => {
        const t = cells[g.i] ? cells[g.i].t : 0,
          n = sides(t).length;
        return t && (g.a < 0 || (t >> g.a) & 1) && (g.b < 0 || (t >> g.b) & 1) && ((g.a >= 0 && g.b >= 0) || n == 1);
      }) &&
      this.show == this.d.w.length;
    if (!ok) {
      const i = this.path.length ? this.path[this.path.length - 1].i : -1,
        b = this.path.length ? this.path[this.path.length - 1].b : 0;
      own.forEach((o, j) => {
        if (o == this) own[j] = undefined;
      });
      this.path = [];
      this.find(i, b);
    }
  }
  back(oops) {
    this.dir *= -1;
    this.v = 0;
    this.stuck = 0;
    if (oops) {
      this.joy = 0.7;
      sfx.at(this, () => sfx.oops());
    }
  }
  toot() {
    this.joy = 1;
    sfx.horn(this.d.horn);
    if (this.path.length) {
      const p = this.cars[0].g.position;
      for (let i = 0; i < 6; i++) this.smoke(p, 1.5);
    }
  }
  smoke(p, f = 1) {
    const k = this.d.smoke;
    if (k == 'none' || !this.cars[0]) return;
    const [x, y, z] = this.def.stack;
    _v.set(x, y, z).applyMatrix4(this.cars[0].g.matrixWorld);
    const r = () => random() - 0.5;
    if (k == 'bubbles')
      puffs.add(
        _v.x,
        _v.y,
        _v.z,
        r() * 2.4,
        3.4 * f + random() * 2,
        r() * 2.4,
        0.2 + random() * 0.2,
        1.5 + random() * 0.6,
        random() < 0.5 ? '#9fe3ff' : 'white',
        { g: 5, drag: 0.3 }
      );
    else if (k == 'stars')
      chips.add(_v.x, _v.y, _v.z, r() * 2, 3 * f + random(), r() * 2, 0.7, 1.6, random() < 0.6 ? 'yellow' : 'orange', {
        g: 1,
        spin: 5,
        grow: 0
      });
    else
      puffs.add(
        _v.x,
        _v.y,
        _v.z,
        r() * 0.9,
        2.6 * f + random(),
        r() * 0.9,
        0.36 + random() * 0.2,
        1.6 + random() * 0.7,
        k == 'rainbow' ? RAINBOW[(this.hue = ((this.hue || 0) + 1) % 6)] : 'white',
        { drag: 0.9 }
      );
  }
  step(dt) {
    const P = this.path,
      T = this.def,
      man = this.man && !this.man.auto ? this.man : null;
    if (!P.length) return;
    if (this.man && this.man.lay) layAhead(this);
    if (man && man.lever && Math.sign(man.lever) != this.dir && this.v < 0.2) {
      this.dir = Math.sign(man.lever);
      this.v = 0;
    }
    const f = this.dir > 0,
      head = this.cars[0].g.rotation.x,
      grade = -head * this.dir,
      go = man ? true : (running || !!this.man) && !this.hold,
      power = { calm: 0.75, turbo: 1.35 }[this.d.pow] || 1;
    let tot = 0,
      block = null,
      end = false;
    for (const g of P) tot += g.L;
    let want = !go
      ? 0
      : man
        ? Math.sign(man.lever) == this.dir
          ? min(NOTCH[abs(man.lever)], man.lay ? 9 : 99) * power
          : 0
        : SPEED * rate * (this.man ? 1.2 : 1) * (pace[this.d.b || this.d.k] || 1) * power;
    if (boss && !man) want = min(24, want * (this.job ? 1.35 : 1) * (1 + boss.up.fast * 0.1));
    want *= (this.boost > 0 ? (man ? 1.5 : boss ? 1.6 : 2.3) : 1) * (this.slow > 0 ? 0.4 : 1) * clamp(1 - grade * 0.8, 0.6, 1.25);
    let hard = false;
    this.boost = max(0, this.boost - dt);
    this.slow = max(0, this.slow - dt);
    this.fast = lerp(this.fast, this.boost > 0 ? 1 : 0, ease(dt, 6));
    this.joy = max(0, this.joy - dt * 0.9);
    this.note = '';
    const room = () => (f ? tot - this.s : this.s - this.len),
      need = (this.v * this.v) / (2 * BRAKE) + 2.2;
    for (let n = 0; n < 6 && room() < need; n++) {
      const g = f ? ahead(P[P.length - 1], this) : behind(P[0], this);
      if (!g) {
        end = true;
        break;
      }
      if (own[g.i] && own[g.i] != this) {
        block = own[g.i];
        break;
      }
      if (g.i == cowAt || (cells[g.i].a == 'fatak' && carOnTrack(g.i))) {
        block = { wait: 1 };
        break;
      }
      own[g.i] = this;
      if (g.fork) {
        if (this.man) this.man.turn = '';
        if (!man) points[g.i] = (points[g.i] || 0) + 1;
      }
      if (f) P.push(g);
      else {
        P.unshift(g);
        this.s += g.L;
      }
      tot += g.L;
    }
    const cap = r => {
      const w = sqrt(2 * BRAKE * max(r, 0));
      if (w < want) {
        want = w;
        hard = true;
      }
    };
    if (end) {
      cap(room() - 0.1);
      if (room() < 0.3 && go) {
        if (!man) return this.back(true);
        this.note = 'end';
      }
    }
    if (block) {
      cap(room() - 1);
      this.note = 'red';
      if (!man && this.v < 0.3 && go && !(block.wait > 0)) {
        this.stuck += dt;
        if (
          this.stuck > (boss ? (this.job ? (block.job ? 2 + (this.id % 5) * 0.7 : 4) : 0.3) : 1.5 + (this.id % 5) * 0.5) &&
          block.v < 0.4 &&
          !(block.wait > 0)
        )
          return this.back(true);
      }
    } else this.stuck = 0;
    // stations and stop signs
    const q = this.point(f ? 0 : this.len, _a),
      g = P[q.j],
      u = f ? q.u : g.L - q.u,
      c = cells[g.i];
    if (g != this.on) {
      this.on = g;
      this.done = false;
    }
    if (man) {
      // the driver slows down for bends by itself, and passengers get on where the train stands at a platform
      let far = g.L - u;
      if (bend(g.a, g.b)) want = min(want, 10.5);
      for (let j = q.j + this.dir; P[j] && far < 24; j += this.dir) {
        if (bend(P[j].a, P[j].b)) want = min(want, sqrt(110 + 16 * far));
        far += P[j].L;
      }
      this.halt =
        this.v < 0.05
          ? this.cars
              .slice(0, this.show + 1)
              .map(k => P[this.point(k.off, _b).j].i)
              .find(i => stops.has(i))
          : undefined;
      if (this.halt !== undefined) {
        this.stood = (this.stood || 0) + dt;
        if (this.stood > 0.5 && this.took != this.halt) {
          this.took = this.halt;
          this.board(this.halt);
        }
      } else {
        this.stood = 0;
        if (this.v > 3) this.took = null;
      }
    } else if (this.wait > 0) {
      this.wait -= go ? dt : 0;
      want = 0;
      if (this.wait <= 0 && c.a != 'stop') sfx.at(this, () => sfx.bell());
    } else if (!this.done && ((stops.has(g.i) && (!this.job || g.i == this.goal)) || c.a == 'stop')) {
      const rest = (c.a == 'stop' ? g.L * 0.5 + 0.4 : g.L - 0.8) - u;
      if (rest < 0.16) {
        if (rest > -1.5) {
          this.wait = c.a == 'stop' ? 2 : 3.2;
          if (c.a != 'stop') this.board(g.i);
        }
        this.done = true;
      } else cap(rest);
    }
    this.v += clamp(want - this.v, -dt * (want < this.v ? (man && !hard ? 8 : 18) : 0), dt * (this.boost > 0 ? 22 : man ? 5 : 7));
    if (this.v < 0.02 && !want) this.v = 0;
    const ds = this.v * dt * this.dir;
    this.s += ds;
    this.roll += ds / WR;
    if (f) while (P.length > 1 && this.s - this.len - P[0].L > 0.5) this.s -= P.shift().L;
    else while (P.length > 1 && tot - P[P.length - 1].L - this.s > 0.5) tot -= P.pop().L;
    if (this == hero && (mode == 'follow' || (ride && ride.t == this)) && (this.chuff = (this.chuff || 0) + this.v * dt) > 2.6) {
      this.chuff = 0;
      sfx.hiss(520, 260, 0, 0.1, 0.1 + (ride ? 0.12 : 0), 0.9);
      if (ride) for (const t of [0, 0.11]) sfx.hiss(1500, 700, t + 0.02, 0.03, 0.2, 3);
    }
    this.puff -= dt * (this.v * 0.9 + (go ? 0.5 : 0)) * (this.boost > 0 ? 1.6 : 1);
    if (this.puff < 0) {
      this.puff = 1.5;
      this.smoke(null);
    }
    if (this.boost > 0 && random() < dt * 40) {
      const e = this.cars[f ? this.show : 0].g.position;
      puffs.add(
        e.x + (random() - 0.5),
        e.y + 1.2,
        e.z + (random() - 0.5),
        (random() - 0.5) * 2,
        1,
        (random() - 0.5) * 2,
        0.35,
        0.5,
        random() < 0.5 ? 'orange' : 'yellow'
      );
    }
    this.place(dt);
    for (let j = 0; j <= this.show; j++) {
      const k = this.cars[j],
        p = this.point(k.off, _a),
        g = this.path[p.j],
        h = p.u > g.L / 2;
      if (k.on == g && k.half != h) pass(this, j, g.i);
      k.on = g;
      k.half = h;
    }
  }
  // people get off and on
  board(i) {
    if (boss && bossStop(this, i)) return;
    const room = 4 + this.show * 6,
      off = min(this.pax, (random() * 4) | 0),
      on = min(room - this.pax + off, 2 + ((random() * 4) | 0));
    this.pax += on - off;
    this.last = [on, off];
    if (boss && off) bossFare(this, i, off);
    this.joy = max(this.joy, 0.25);
    sfx.at(this, () => sfx.bell());
    if (this.man) {
      tell(on ? on + ' people got on' + (off ? ', ' + off + ' got off' : '') : off + ' people got off');
      sfx.magic();
    }
  }
  place(dt) {
    if (!this.path.length) return;
    for (let j = 0; j <= this.show; j++) {
      const c = this.cars[j];
      this.point(c.off - c.r, _b);
      this.point(c.off + c.r, _c);
      const dx = _b.x - _c.x,
        dy = _b.y - _c.y,
        dz = _b.z - _c.z,
        y = atan2(dx, dz),
        t = this.s * 1.3 + j * 1.9;
      if (!j) {
        let e = y - c.g.rotation.y;
        if (e > PI) e -= 2 * PI;
        if (e < -PI) e += 2 * PI;
        if (dt) this.turn = lerp(this.turn, clamp((e / dt) * 0.28 * this.dir, -0.55, 0.55), ease(dt, 7));
      }
      c.g.position.set((_b.x + _c.x) / 2, RAILY + (_b.y + _c.y) / 2, (_b.z + _c.z) / 2);
      c.g.rotation.set(-atan2(dy, hypot(dx, dz)), y, 0);
      const hop = this.joy > 0 ? abs(sin(clamp(this.joy * 1.25 + j * 0.12, 0, 1.2) * PI * 2)) * this.joy * 0.55 : 0,
        w = min(this.v / 9, 1.4);
      c.b.position.y = hop + abs(sin(t)) * 0.03 * w;
      c.b.rotation.z = sin(t * 0.7) * 0.013 * w;
      const sq = 1 + sin(t * 2) * 0.008 * w + hop * 0.1;
      c.b.scale.set(2 - sq, sq, 2 - sq);
    }
  }
}
function claim() {
  own.length = 0;
  for (const t of trains) for (const g of t.path) own[g.i] = t;
}
function addTrain(d, i = -1, b = 0) {
  if (trains.length >= LAMPS) return null;
  const t = new Train(d);
  trains.push(t);
  t.find(i, b);
  return t;
}
function dropTrain(t) {
  const i = trains.indexOf(t);
  if (i < 0) return;
  trains.splice(i, 1);
  if (t.sign) t.sign.remove();
  t.cars.forEach(c => trash(c.g));
  scene.remove(t.g);
  claim();
  if (hero == t) hero = trains[0] || null;
}
function dropTrains() {
  while (trains.length) dropTrain(trains[0]);
}

// something happens when wagon j rolls over the middle of square i
function pass(t, j, i) {
  const c = cells[i],
    b = built[i],
    first = j == (t.dir > 0 ? 0 : t.show),
    p = t.cars[j].g.position;
  if (!c.a || !b) return;
  if (c.a == 'music') {
    b.w = max(b.w, 0.5);
    sfx.at(t, () => sfx.note(c.v % 8), 1);
    chips.add(p.x, p.y + 4, p.z, (random() - 0.5) * 2, 5, (random() - 0.5) * 2, 0.8, 1.1, NOTEC[c.v % 8], { g: 6, spin: 5, grow: 0 });
  }
  if (c.a == 'wash') {
    if (first) {
      const now = PAINTS.indexOf(t.color);
      t.next = PAINTS[(now + 3) % 10];
      t.d.w.forEach(w => (w.c = ''));
    }
    if (t.next) {
      const n = t.next;
      if (j == 0 || j == t.show) t.d.c = n;
      const keep = t.d.c;
      t.d.c = n;
      t.car(j);
      t.d.c = keep;
      if (j == (t.dir > 0 ? t.show : 0)) {
        t.d.c = n;
        for (let q = t.show + 1; q < t.cars.length; q++) t.car(q);
      }
    }
    for (let n = 0; n < 7; n++)
      puffs.add(
        p.x + (random() - 0.5) * 4,
        p.y + 1 + random() * 4,
        p.z + (random() - 0.5) * 4,
        (random() - 0.5) * 3,
        2 + random() * 2,
        (random() - 0.5) * 3,
        0.25 + random() * 0.25,
        1.3,
        random() < 0.5 ? 'white' : '#9fe3ff',
        { g: 3 }
      );
    sfx.at(t, () => sfx.bubble());
  }
  if (!first) return;
  b.w = 1;
  if (c.a == 'boost') {
    t.boost = 3.2;
    t.slow = 0;
    sfx.at(t, () => sfx.whoosh());
    burst(p.x, p.y + 1.5, p.z, 12, 5, 5);
  }
  if (c.a == 'slow') {
    t.slow = 3;
    t.boost = 0;
    sfx.at(t, () => sfx.slide());
  }
  if (c.a == 'jump') {
    t.joy = 0.5;
    sfx.at(t, () => sfx.boing());
    burst(p.x, 5, p.z, 10, 4, 4);
  }
  if (c.a == 'confetti') {
    const [q] = routes(c.t)[0],
      sx = abs(DZ[q]),
      sz = abs(DX[q]);
    for (const s of [-1, 1]) burst(cx(i) + s * sx * 3.2, p.y + 3.2, cz(i) + s * sz * 3.2, 34, 13, 3.4);
    sfx.at(t, () => sfx.pop());
  }
  if (c.a == 'whistle') t.toot();
  if (c.a == 'turn' && !t.man && !t.job) t.back(true);
}
function runAll(dt) {
  claim();
  trains.forEach(t => t.step(dt));
  let n = 0;
  const m = new THREE.Matrix4(),
    q = new THREE.Matrix4(),
    w = new THREE.Color();
  trains.forEach((t, i) => {
    t.g.updateMatrixWorld(true);
    if (t.path.length)
      for (let j = 0; j <= t.show; j++) {
        const c = t.cars[j];
        w.setRGB(...col(c.wc));
        for (const z of c.ax) {
          m.makeRotationX(t.roll);
          m.setPosition(0, WR, z);
          q.multiplyMatrices(c.g.matrixWorld, m);
          axle.setMatrixAt(n, q);
          axle.setColorAt(n++, w);
        }
      }
    const L = t.cars[0].g,
      h = U.uHead.value[i],
      d = U.uDir.value[i],
      y = L.rotation.y;
    h.set(L.position.x + sin(y) * 2, L.position.z + cos(y) * 2, L.position.y, t.path.length ? 1.5 : 0);
    d.set(sin(y), cos(y), 0, t.dark ? 0 : 1);
  });
  for (let i = trains.length; i < LAMPS; i++) U.uHead.value[i].w = 0;
  axle.count = n;
  axle.instanceMatrix.needsUpdate = true;
  axle.instanceColor.needsUpdate = true;
  greet(dt);
  coasters.forEach(c => c.step(dt));
}
// trains that pass each other say hello
let hello = 0;
function greet(dt) {
  hello -= dt;
  if (hello > 0) return;
  hello = 0.3;
  for (let i = 0; i < trains.length; i++)
    for (let j = 0; j < i; j++) {
      const a = trains[i],
        b = trains[j];
      if (!a.path.length || !b.path.length || (a.v < 1 && b.v < 1) || a.met > clock || b.met > clock) continue;
      const p = a.cars[0].g.position,
        q = b.cars[0].g.position;
      if (p.distanceTo(q) < 10) {
        a.met = b.met = clock + 16;
        for (const t of [a, b]) t.joy = max(t.joy, 0.8);
        sfx.at(a, () => sfx.horn(a.d.horn));
        setTimeout(() => sfx.at(b, () => sfx.horn(b.d.horn)), 520);
        for (const o of [p, q])
          for (let n = 0; n < 4; n++)
            chips.add(o.x, o.y + 4, o.z, (random() - 0.5) * 3, 5, (random() - 0.5) * 3, 0.7, 1.2, 'hot', { g: 7, spin: 4, grow: 0 });
        return;
      }
    }
}
