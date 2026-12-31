/* ===== Lay your own track: rails appear in front of the train that you drive, or behind the little rail robot ===== */
let raw = -1; // the open end of a new track, drawn without a buffer
// below the board only the sea and land that you dug yourself will do
const deepIn = i => (cells[i].g == 4 ? -3 : shaped(cells[i]) ? -8 : 0);
const levelRound = j =>
  sides(cells[j].t).every(d => {
    const k = joined(j, d);
    return k < 0 || cells[k].h == cells[j].h;
  });
// may new rails come into square j through side e at height h?
function canLay(j, e, h, seen) {
  if (j < 0 || own[j] || (seen && seen.has(j))) return false;
  const c = cells[j];
  if (h < deepIn(j) || h > HIGH || c.o == 'station') return false;
  if (!c.t) return true;
  return c.h == h && !c.a && !stops.has(j) && !((c.t >> e) & 1) && sides(c.t).length < 3 && levelRound(j);
}
// heights that the next square may have, the wanted one first
function nextHeights(i, k, h, want) {
  const w = cells[i].g == 4 && cells[k].g == 4 ? 2 : 1,
    deep = max(deepIn(i), deepIn(k)),
    up = h < 0 ? min(0, h + w) : min(HIGH, h + 1),
    down = h > 0 ? h - 1 : deep < 0 ? max(deep, h - w) : h,
    L = want > 0 ? [up, h, down] : want < 0 ? [down, h, up] : [h, up, down];
  return [...new Set(L)].filter(q => (q >= 0 && h >= 0) || deep < 0);
}
// is there still a way on, a few squares ahead?
function wayOn(j, e, h, depth, seen) {
  if (!depth || cells[j].t) return true;
  seen.add(j);
  let ok = false;
  for (const x of [opp(e), (e + 1) % 4, (e + 3) % 4]) {
    const k = nb(j, x);
    if (k < 0) continue;
    for (const q of nextHeights(j, k, h, h < 0 ? 1 : 0))
      if (canLay(k, opp(x), q, seen) && wayOn(k, opp(x), q, depth - 1, seen)) {
        ok = true;
        break;
      }
    if (ok) break;
  }
  seen.delete(j);
  return ok;
}
const heavy = o =>
  o &&
  !['flowers', 'road', 'mushroom', 'pine', 'tree', 'palm', 'cactus', 'lolly', 'jungle', 'coral', 'kelp', 'boat', 'duckpond'].includes(o);
// choose the way out of the open square i, entered through side e. turn: L, R or nothing; rise: 1, 0 or -1
function choose(i, e, turn, rise, auto) {
  const s = opp(e),
    l = (s + 3) % 4,
    r = (s + 1) % 4,
    h = cells[i].h,
    best = [];
  for (const x of [s, l, r]) {
    const k = nb(i, x);
    if (k < 0) continue;
    for (const [n, q] of nextHeights(i, k, h, rise).entries())
      if (canLay(k, opp(x), q) && wayOn(k, opp(x), q, 5, new Set([i]))) {
        const c = cells[k],
          want = turn == 'L' ? l : turn == 'R' ? r : s;
        best.push({
          x,
          k,
          q,
          w:
            (x == want ? 0 : auto ? 0.9 : x == s ? 4 : 5) +
            n * (auto ? 0.5 : 1.5) +
            (auto ? random() * 2.4 + (heavy(c.o) ? 5 : c.o ? 1 : 0) + (c.t ? 2.5 : 0) - (c.g == 4 ? 0.7 : 0) : 0)
        });
        if (!auto && !n) break;
      }
  }
  return best.sort((a, b) => a.w - b.w)[0];
}
function extend(i, x, h, tc) {
  const k = nb(i, x),
    c = cells[k],
    had = c.t;
  cells[i].t |= 1 << x;
  tidy(i);
  c.t |= 1 << opp(x);
  if (!had) {
    c.h = h;
    if (c.o) {
      c.o = c.oc = '';
      burst(cx(k), max(1, h * LV + 1), cz(k), 14, 7, 4);
    }
    c.l = c.l == 'signal' ? '' : c.l;
    c.tc = tc;
  }
  tidy(k);
  raw = had ? -1 : k;
  refresh(had ? [k] : [i, k], {});
  return !!had;
}
// called while a train is driven in laying mode: keeps two squares of rails in front of it
function layAhead(t) {
  const m = t.man,
    P = t.path,
    g = P[P.length - 1];
  if (!g || t.dir < 0 || m.lever < 0) return;
  let left = -t.s;
  for (const q of P) left += q.L;
  if (left > 6.8) return;
  let i = g.i,
    e = g.a;
  if (g.b >= 0) {
    i = nb(g.i, g.b);
    e = opp(g.b);
  }
  if (i < 0 || e < 0 || m.at == i * 4 + e || !((cells[i].t >> e) & 1)) return;
  const c = cells[i],
    out = sides(c.t).filter(d => d != e),
    turn = held.left ? 'L' : held.right ? 'R' : m.turn,
    rise = held.up ? 1 : held.down ? -1 : m.rise || 0,
    s = opp(e);
  if (out.length) {
    // there are rails already: leave them only when asked to
    m.at = i * 4 + e;
    let w = turn;
    if (!w && m.auto && random() < 0.3) w = random() < 0.5 ? 'L' : 'R';
    if (!w || out.length > 1 || c.a || stops.has(i) || !levelRound(i) || fork(i)) return;
    const x = w == 'L' ? (s + 3) % 4 : (s + 1) % 4;
    if (out.includes(x)) return;
    const k = nb(i, x);
    if (k < 0 || !canLay(k, opp(x), c.h) || !wayOn(k, opp(x), c.h, 5, new Set([i])))
      return m.auto ? 0 : tell('No room to leave the old track here');
    extend(i, x, c.h, c.tc);
    m.turn = w;
    m.n++;
    sfx.click();
    return;
  }
  let W1 = { turn, rise };
  if (m.auto) {
    const p = (m.plan = m.plan && m.plan.n-- > 0 ? m.plan : { n: (2 + random() * 5) | 0, rise: [0, 0, 1, 1, -1][(random() * 5) | 0] });
    W1 = {
      turn: turn || (random() < 0.3 ? (random() < 0.5 ? 'L' : 'R') : ''),
      rise: rise || (c.g == 4 && !c.h ? -1 : c.h > 4 ? -1 : p.rise)
    };
  }
  const o = choose(i, e, W1.turn, W1.rise, m.auto);
  if (!o) {
    if (m.stuck != i) {
      m.stuck = i;
      tell('No way on here. Pull the lever to Back.');
    }
    return;
  }
  if (g.b < 0) {
    if (o.x != s) return;
    g.b = o.x;
    g.L = segLen(g.a, o.x);
  }
  m.at = i * 4 + e;
  m.stuck = -1;
  m.rise = 0;
  if (turn && !m.auto) m.turn = '';
  m.n++;
  if (extend(i, o.x, o.q, m.tc == null ? c.tc : m.tc)) {
    tell('Joined the old track');
    sfx.magic();
  } else sfx.hiss(1500, 700, 0, 0.05, 0.25, 2);
}
function setLaying(on) {
  const t = ride && ride.t,
    m = t && t.man;
  if (!m) return;
  if (on) {
    keep();
    m.lay = 1;
    m.n = 0;
    m.at = -1;
    m.plan = null;
    if (m.lever < 1) setLever(2);
    tell(
      matchMedia('(pointer:fine)').matches
        ? 'Arrow keys lay the track: left, right, up and down'
        : 'The arrows lay the track: left, right, up and down'
    );
  } else {
    m.lay = 0;
    if (raw >= 0) {
      const i = raw;
      raw = -1;
      refresh([i]);
    }
    tell('Your new track has ' + m.n + ' pieces. Undo takes it away.');
    changed();
  }
  hudFor();
}

// the little robot that lays the rails
const railBot = (k, a) => {
  k.box(2.1, 0.5, 2.6, 0, 0.55, 0, 'yellow', 0.14, 1);
  for (const s of [-1, 1]) {
    k.box(0.5, 0.62, 2.9, s * 1.2, 0.12, 0, INK, 0.2, 1);
    for (let i = 0; i < 4; i++)
      k.at(s * 1.47, 0.43, -1.05 + i * 0.7, () => k.cyl(0.24, 0.1, 0, -0.05, 0, 'steel', { n: 10 }), 0, 0, PI / 2);
  }
  k.box(1.5, 1, 1.3, 0, 1.05, -0.5, 'orange', 0.16);
  for (let i = 0; i < 4; i++) k.box(0.3, 0.1, 2.62, -0.75 + i * 0.5, 1.02, 0, i % 2 ? INK : 'yellow', 0.02);
  k.at(0, 2.05, -0.4, () => {
    k.blob(0.72, 0.55, 0.6, 0, 0.35, 0, 'white', { e: 0.7, f: 0.7, n: 16, m: 10 });
    eyes(k, 0, 0.42, 0.44, 0.2, 0.3);
    k.at(0, 0.75, 0, () =>
      k.lathe(
        [
          [0.86, 0],
          [0.7, 0.12],
          [0.62, 0.4],
          [0, 0.62]
        ],
        'yellow',
        16,
        1
      )
    );
    k.on('b', () => k.ball(0.17, 0, 1.05, 0.5, '#fff0b8', 8));
  });
  for (const s of [-1, 1])
    a.move(
      s * 0.95,
      1.7,
      0.5,
      g => {
        g.rod([0, 0, 0], [s * 0.1, -0.3, 1.2], 0.13, 'steel', 7);
        g.ball(0.2, 0, 0, 0, 'orange', 8);
        g.box(0.3, 0.3, 0.3, s * 0.1, -0.5, 1.25, INK, 0.06);
      },
      (g, t) => {
        g.rotation.x = sin(t * 9 + s) * 0.28;
      }
    );
  for (const s of [-0.45, 0.45]) k.box(0.14, 0.16, 2, s, 1.35, 1.5, 'steel', 0.03, 1);
};
const bot = { g: null, on: false };
function botAt(x, y, z, ry, dt, on, rx = 0) {
  if (!on) {
    if (bot.g) bot.g.visible = false;
    bot.on = false;
    return;
  }
  if (!bot.g) {
    const k = new Kit(),
      g = (bot.g = new THREE.Group()),
      a = ctx(k, g, { seed: 3 });
    railBot(k, a);
    const m = k.mesh();
    while (m.children.length) g.add(m.children[0]);
    bot.anim = a.anim;
    g.rotation.order = 'YXZ';
    scene.add(g);
  }
  const g = bot.g,
    q = bot.on ? ease(dt, 5) : 1;
  let e = ry - g.rotation.y;
  e -= round(e / 2 / PI) * 2 * PI;
  g.position.set(lerp(g.position.x, x, q), lerp(g.position.y, y, q), lerp(g.position.z, z, q));
  g.rotation.y += e * q;
  g.rotation.x = lerp(g.rotation.x, rx, q);
  g.visible = true;
  bot.on = true;
  for (const n of bot.anim) n.tick(n.g, clock, dt, 0, n.s);
}
