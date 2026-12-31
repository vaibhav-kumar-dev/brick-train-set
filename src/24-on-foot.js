/* ----- Somebody on two legs, for walking, building and the city: steps over one block, climbs walls, swims and jumps ----- */
const newBody = (x, y, z) => ({ p: new THREE.Vector3(x, y, z), vx: 0, vy: 0, vz: 0, floor: true, wall: 0, wet: 0, leg: 0 });
const wetAt = (x, z) => {
  const i = at(floor(x / S + W / 2), floor(z / S + H / 2));
  if (i < 0) return false;
  const c = cells[i];
  return c.g == 1 || c.g == 4 || (!!c.wt && landTop(gridX(x), gridZ(z)) < 0);
};
const bodyHit = (x, y, z, h = 1.8, r = 0.5) => {
  for (const [u, v] of [
    [-r, -r],
    [r, -r],
    [-r, r],
    [r, r]
  ]) {
    const gx = gridX(x + u),
      gz = gridZ(z + v),
      i = onMap(gx, gz) ? homeOf(gx, gz) : -1;
    if (i < 0) {
      if (y < GY - 0.05) return true;
      continue;
    }
    for (let l = floor((y + 0.06) / B); l * B < y + h; l++) {
      const w = brickAt(gx, l, gz);
      if (w >= 0 && solidBrick(w) && l * B + tallBrick(w) > y + 0.06) return true;
      if (landAt(gx, l, gz) && (l + 1) * B > y + 0.06 && !(l == -1 && y > -0.1)) return true;
    }
  }
  return false;
};
// the highest thing that carries feet at height y
function underFeet(x, z, y, r = 0.42) {
  let g = -99;
  for (const [u, v] of [
    [0, 0],
    [-r, -r],
    [r, -r],
    [-r, r],
    [r, r]
  ]) {
    const gx = gridX(x + u),
      gz = gridZ(z + v);
    if (!onMap(gx, gz)) {
      g = max(g, GY);
      continue;
    }
    for (let l = floor((y + 0.12) / B); l > LOWEST - 2; l--) {
      const w = brickAt(gx, l, gz);
      if (w >= 0 && solidBrick(w) && l * B + tallBrick(w) <= y + 0.12) {
        g = max(g, l * B + tallBrick(w));
        break;
      }
      if (landAt(gx, l, gz) && (l + 1) * B <= y + 0.12) {
        g = max(g, (l + 1) * B + (l == -1 ? 0.15 : 0.15));
        break;
      }
    }
  }
  const q = groundAt(x, z, y - 0.6);
  if (q <= y + 0.7 && q > g && !(wetAt(x, z) && q < 0)) g = q;
  return g;
}
const thingPush = (p, y, q = 3.3) => {
  const i = at(floor(p.x / S + W / 2), floor(p.z / S + H / 2)),
    c = cells[i];
  if (
    !c ||
    !c.o ||
    THINGS[c.o].deep ||
    (TALLNESS[c.o] || 0) < 4.6 ||
    ['tea', 'palm', 'cactus', 'tree', 'pine', 'lolly', 'goats', 'party', 'ferris', 'jungle'].includes(c.o) ||
    y > baseY(i) + TALLNESS[c.o] - 1
  )
    return false;
  const x = p.x - cx(i),
    z = p.z - cz(i),
    l = hypot(x, z);
  if (l >= q) return false;
  p.x = cx(i) + (x / (l || 1)) * q;
  p.z = cz(i) + (z / (l || 1)) * q;
  return true;
};
function footStep(b, dt, vx, vz, o = {}) {
  // vx, vz where he wants to go; o.jump, o.up while climbing or swimming, o.tall his height
  const p = b.p,
    k = ease(dt, b.floor || b.wet ? 10 : 3.5),
    tall = o.tall || 1.8,
    was = b.floor;
  b.vx = lerp(b.vx, vx, k);
  b.vz = lerp(b.vz, vz, k);
  b.wet = wetAt(p.x, p.z) && p.y < SURFACE - 0.55 ? 1 : 0;
  let blocked = false,
    stepUp = 0;
  const go = (dx, dz) => {
    const x = p.x + dx,
      z = p.z + dz;
    if (!bodyHit(x, p.y, z, tall)) {
      p.x = x;
      p.z = z;
      return;
    }
    if ((was || b.wet) && !bodyHit(x, p.y + B + 0.08, z, tall) && !bodyHit(p.x, p.y + B + 0.08, p.z, tall)) {
      p.x = x;
      p.z = z;
      stepUp = 1;
      return;
    }
    blocked = true;
  };
  if (b.vx) go(b.vx * dt, 0);
  if (b.vz) go(0, b.vz * dt);
  if (stepUp) {
    p.y = underFeet(p.x, p.z, p.y + B + 0.1);
    b.vy = 0;
  }
  for (const t of trains)
    if (t.path.length)
      for (let j = 0; j <= t.show; j++) {
        const g = t.cars[j].g,
          dx = p.x - g.position.x,
          dz = p.z - g.position.z;
        if (abs(g.position.y - p.y) > 3.4 || hypot(dx, dz) > 4) continue;
        const a = g.rotation.y,
          lz = dx * sin(a) + dz * cos(a),
          lx = dx * cos(a) - dz * sin(a);
        if (abs(lz) < 2.6 && abs(lx) < 1.9) {
          const m = (lx < 0 ? -1.9 : 1.9) - lx;
          p.x += cos(a) * m;
          p.z -= sin(a) * m;
          b.bump = 1;
        }
      }
  if (!o.ghost) thingPush(p, p.y);
  const push = hypot(vx, vz) > 1,
    gx = gridX(p.x),
    gz = gridZ(p.z),
    lad = [0, 1].some(l => (brickAt(gx, floor(p.y / B) + l, gz) & 31) == 17 && brickAt(gx, floor(p.y / B) + l, gz) >= 0);
  b.wall = blocked && push ? min(1, b.wall + dt * 5) : lad && push ? 1 : max(0, b.wall - dt * 6);
  if ((lad && push) || (b.wall > 0.6 && blocked)) {
    b.vy = o.climb || 5.4;
    b.climb = 1;
    p.y += b.vy * dt;
    if (bodyHit(p.x, p.y, p.z, tall)) p.y -= b.vy * dt;
    b.floor = false;
    b.leg += dt * 5;
    return b;
  }
  if (b.climb) {
    b.climb = 0;
    b.vy = max(b.vy, 3.4);
  }
  if (b.wet) {
    const want = o.up ? 5 : o.dive ? -5 : p.y < SURFACE - 1.5 ? 0.8 : 0;
    b.vy = lerp(b.vy, want, ease(dt, 3));
    p.y = min(p.y + b.vy * dt, SURFACE - 0.9 + (o.up ? 0.5 : 0));
    const g = underFeet(p.x, p.z, p.y + 0.1);
    if (p.y < g) {
      p.y = g;
      b.vy = max(0, b.vy);
    }
    b.floor = p.y < g + 0.05;
    if (o.jump && p.y > SURFACE - 1.4) {
      b.vy = 9;
      p.y = SURFACE - 0.5;
      b.wet = 0;
      b.floor = false;
    }
    return b;
  }
  if (o.jump && was) {
    b.vy = o.power || 10.5;
    b.floor = false;
    sfx.boing();
  }
  b.vy = max(-42, b.vy - 27 * dt);
  let y = p.y + b.vy * dt;
  const g = underFeet(p.x, p.z, p.y + 0.02);
  if (b.vy <= 0 && y <= g) {
    if (b.vy < -20) sfx.hiss(420, 160, 0, 0.12, 0.4, 1);
    b.hit = b.vy;
    y = g;
    b.vy = 0;
    b.floor = true;
  } else {
    b.floor = false;
    if (b.vy > 0 && bodyHit(p.x, y, p.z, tall)) {
      y = p.y;
      b.vy = 0;
    }
    if (was && b.vy <= 0 && p.y - g < 0.6 && !o.jump) {
      y = g;
      b.vy = 0;
      b.floor = true;
    }
  }
  p.y = y;
  b.leg += hypot(b.vx, b.vz) * dt * (b.floor ? 1 : 0.3);
  return b;
}
const freeSpot = () => {
  const L = trains.filter(t => t.path.length),
    h = L[0] ? L[0].cars[0].g.position : null,
    P = cells
      .map((c, i) => i)
      .filter(i => (!cells[i].g || (shaped(cells[i]) && !cells[i].wt)) && !cells[i].t && (!cells[i].o || (TALLNESS[cells[i].o] || 4) < 3)),
    d = i => hypot(cx(i) - goal.x, cz(i) - goal.z) + (cells[i].o ? 40 : 0) + (cells[i].b ? 30 : 0);
  P.sort((a, b) => d(a) - d(b));
  if (!P.length) return null;
  const i = P[0];
  return new THREE.Vector3(cx(i), max(landTop(gridX(cx(i)), gridZ(cz(i))) * B + 0.3, 0.3), cz(i));
};

/* ----- Walk through your own world and build with your own hands ----- */
const starList = () => {
  const L = [];
  cells.forEach((c, i) => {
    if (c.b)
      for (const q in c.b) {
        const s = c.b[q] & 31;
        if (s == 19 || s == 20) {
          const l = (q >> 4) - DEEP0,
            z = (q >> 2) & 3,
            x = q & 3;
          L.push({ i, key: q, chest: s == 20, x: wx((i % W) * 4 + x), y: l * B + 0.7, z: wz(floor(i / W) * 4 + z) });
        }
      }
  });
  return L;
};
GAMES.build = {
  n: 'Walk and build',
  stick: 1,
  aim: 1,
  unit: 'stars',
  raw: 1,
  fire: ['plus', 'Place'],
  acts: ['take3', 'hop3', 'fly3', 'kit3', 'hue3', 'big3'],
  updown: 1,
  tip: [
    'Walk with the arrow keys or W A S D, jump with Space. Click to put a brick, right click to break. Keep walking against a wall and you climb it.',
    'Walk with the stick and look with your finger. Tap to put a brick. Keep walking against a wall and you climb it.'
  ],
  ACTS: {
    take3: ['erase', 'Break', (b, r) => GAMES.build.hit(r, 1)],
    hop3: [
      'jump',
      'Jump',
      (b, r) => {
        r.jump = 1;
      }
    ],
    fly3: [
      'drone',
      'Fly',
      (b, r) => {
        r.fly = !r.fly;
        b.setAttribute('aria-pressed', !!r.fly);
        $('#updown').hidden = !r.fly;
        r.b.vy = 0;
        tell(r.fly ? 'You fly now: the arrows go up and down' : 'Back on your feet');
      }
    ],
    kit3: ['star', 'Bricks', (b, r) => GAMES.build.shelf(r)],
    hue3: [
      'paint',
      'Colour',
      (b, r) => {
        const n = (BRICKC.indexOf(brickPaint()) + 1) % BRICKC.length;
        BT.col = BRICKC[n];
        tell('Colour: ' + BT.col);
      }
    ],
    big3: [
      'ring',
      'Size',
      (b, r) => {
        BT.size = BT.size == 1 ? 2 : BT.size == 2 ? 4 : 1;
        tell(BT.size == 1 ? 'One brick' : BT.size + ' x ' + BT.size + ' bricks');
      }
    ]
  },
  start(r, o) {
    const p = o.p ? o.p.clone() : freeSpot();
    if (!p) {
      say('There is no free ground to stand on.');
      return false;
    }
    keep();
    r.b = newBody(p.x, p.y, p.z);
    r.p = p.clone();
    r.gy = o.yaw != null ? o.yaw : cam.az;
    r.gp = -0.15;
    r.eye = p.y;
    r.wait = 0;
    r.S = starList();
    r.n = 0;
    r.made = 0;
    BT.tall = 1;
    if (!o.keep) {
      r.t1 = 0;
    }
    this.show = null;
    setTimeout(() => {
      if (ride == r) $('#updown').hidden = !r.fly;
    }, 0);
  },
  shelf(r) {
    if (!$('#shop').hidden) {
      $('#shop').hidden = true;
      return;
    }
    shop(
      'Pick a brick',
      BRICK.map((q, i) => ({
        key: 'B' + i,
        pic: partPicture({ brick: i }),
        o: SHOTS.brick,
        n: q.n,
        on: BT.shape == i,
        f: () => {
          BT.shape = i;
          BT.col = '';
          $('#shop').hidden = true;
          tell(q.n);
        }
      }))
    );
  },
  target(r, reach = 15) {
    const d = _g1.set(0, 0, -1).applyQuaternion(pose.q);
    return rayBlock({ origin: pose.p, direction: d }, reach, false);
  },
  hit(r, take, q) {
    q = q || this.target(r);
    if (!q) return;
    const s = { n: 0, q: { ...q }, kind: take ? 'break' : 'brick', last: '', from: 0, dig: 1 };
    if (!take) {
      const g = region(q),
        p = r.b.p;
      if (
        solidBrick(BT.shape) &&
        p.x > wx(g.x) - 1.45 &&
        p.x < wx(g.x + g.n - 1) + 1.45 &&
        p.z > wz(g.z) - 1.45 &&
        p.z < wz(g.z + g.n - 1) + 1.45 &&
        p.y < (g.l + g.h) * B &&
        p.y + 1.8 > g.l * B
      ) {
        if (q.ny > 0 && r.b.floor && BT.size == 1) {
          p.y = (g.l + g.h) * B + 0.02;
        } else return;
      }
    }
    const ore = take && q.brick < 0 ? oreAt(q.gx, q.l, q.gz) : '';
    bstroke = s;
    blockWork(q);
    bstroke = null;
    if (s.n) {
      r.made += s.n;
      r.swing = 1;
      for (let i = 0; i < (take ? 9 : 3); i++)
        chips.add(
          q.x,
          q.y,
          q.z,
          (random() - 0.5) * 6,
          2 + random() * 4,
          (random() - 0.5) * 6,
          0.3,
          0.7,
          ore || (take ? 'tan' : brickPaint() == 'rainbow' ? 'red' : brickPaint()),
          { g: 12, grow: 0, spin: 6 }
        );
      if (ore) {
        const c = { gold: 5, teal: 8, hot: 12 }[ore];
        pay(c);
        sfx.magic();
        tell({ gold: 'Gold', teal: 'An emerald', hot: 'A ruby' }[ore] + '! +' + c + ' coins');
      }
      blockFlush();
      changed();
      if (!take || q.brick >= 0)
        r.S = starList().map(s => {
          const o = r.S.find(q => q.i == s.i && q.key == s.key);
          return o || s;
        });
    }
  },
  step(r, dt) {
    const i = inPut(r),
      y = turned.yaw,
      sx = -sin(y),
      sz = -cos(y),
      run = i.f ? 1.7 : 1,
      b = r.b;
    turned.gy -= (held.left && !held.sideL ? -1 : 0) * dt * 2 + (held.right && !held.sideR ? 1 : 0) * dt * 2;
    const side = i.s + stick.x,
      f = clamp((held.up ? 1 : 0) - (held.down ? 1 : 0) - stick.y, -1, 1),
      v = (r.fly ? 15 : 7.4) * run;
    if (r.fly) {
      const c = cos(turned.pitch),
        k = ease(dt, 4);
      b.vx = lerp(b.vx, (sx * f * c - sz * side) * v, k);
      b.vz = lerp(b.vz, (sz * f * c + sx * side) * v, k);
      b.vy = lerp(b.vy, (sin(turned.pitch) * f + i.l) * v * 0.8, k);
      const try3 = (x, y, z) => !bodyHit(x, y, z) && (b.p.set(x, y, z), 1);
      try3(b.p.x + b.vx * dt, b.p.y, b.p.z);
      try3(b.p.x, b.p.y + b.vy * dt, b.p.z);
      try3(b.p.x, b.p.y, b.p.z + b.vz * dt);
      b.p.y = clamp(b.p.y, (LOWEST - 1) * B, 125);
    } else
      footStep(b, dt, (sx * f - sz * side) * v, (sz * f + sx * side) * v, {
        jump: r.jump || (i.l > 0 && !r.space),
        up: i.l > 0,
        dive: i.l < 0
      });
    r.space = i.l > 0;
    r.jump = 0;
    const X = W * R + 60,
      Z = H * R + 60;
    b.p.x = clamp(b.p.x, -X, X);
    b.p.z = clamp(b.p.z, -Z, Z);
    const gx = gridX(b.p.x),
      gz = gridZ(b.p.z),
      low = brickAt(gx, floor((b.p.y - 0.1) / B), gz),
      s = low >= 0 ? low & 31 : -1;
    if (b.floor && s == 18) {
      b.vy = 19;
      b.floor = false;
      b.p.y += 0.1;
      sfx.boing();
      burst(b.p.x, b.p.y, b.p.z, 10, 5, 2);
    } else if (b.floor && s == 16) {
      b.vy = 11;
      b.floor = false;
      b.p.y += 0.1;
      sfx.hiss(1200, 300, 0, 0.3, 0.5, 1);
      tell('Ouch, hot lava!');
    }
    r.eye = abs(b.p.y - r.eye) > 3 ? b.p.y : lerp(r.eye, b.p.y, ease(dt, b.floor ? 14 : 30));
    r.p.set(b.p.x, r.eye + 1.62 + abs(sin(b.leg * 1.25)) * 0.09 * (b.floor ? 1 : 0), b.p.z);
    r.moving = hypot(b.vx, b.vz) > 1;
    if (r.moving && b.floor && floor((b.leg * 1.25) / PI) != r.foot) {
      r.foot = floor((b.leg * 1.25) / PI);
      sfx.hiss(700, 300, 0, 0.05, 0.12, 1.5);
    }
    r.wait -= dt;
    if (held.fire && r.wait <= 0) {
      this.hit(r, 0);
      r.wait = 0.24;
    }
    if (held.take && r.wait <= 0) {
      this.hit(r, 1);
      r.wait = 0.2;
    }
    r.swing = max(0, (r.swing || 0) - dt * 5);
    const q = this.target(r);
    showGhost(q && !$('#fire').hidden ? q : null);
    for (const t of r.S) {
      if (t.got || hypot(t.x - b.p.x, t.z - b.p.z) > 1.9 || abs(t.y - b.p.y - 0.8) > 2) continue;
      t.got = 1;
      const A = built[t.i] && built[t.i].a;
      if (t.chest) {
        const g = A && A.chests && A.chests[t.key];
        if (g) g.userData.open = 1;
        pay(15);
        burst(t.x, t.y + 1, t.z, 24, 6, 3);
        sfx.magic();
        tell('A treasure! +15 coins');
      } else {
        const g = A && A.stars && A.stars[t.key];
        if (g) g.visible = false;
        r.n++;
        if (!r.t1) r.t1 = clock;
        const all = r.S.filter(q => !q.chest).length;
        burst(t.x, t.y, t.z, 16, 6, 3);
        sfx.note2(r.n % 10, 0);
        if (r.n == all && all > 2 && !r.done) {
          const T1 = max(1, round(clock - r.t1));
          pay(all);
          showResult({
            k: 'build',
            n: max(1, all * 20 - T1),
            title: 'All stars found!',
            stars: starsFor(all * 20 - T1, 1, all * 8, all * 13),
            lines: [all + ' stars in ' + T1 + ' seconds', '+' + all + ' coins'],
            unit: ' points'
          });
        } else tell('Star ' + r.n + ' of ' + all);
      }
    }
  },
  tap(r, x, y, right) {
    const q = rayBlock(aim(x, y), 46, false);
    if (!q) return;
    this.hit(r, right, q);
  },
  fireDown(r) {
    r.wait = 0;
  },
  keys(r, k) {
    if (k == ' ') {
      r.jump = 1;
      held.rise = 1;
      return true;
    }
    if (k == 'f') {
      this.hit(r, 0);
      return true;
    }
    if (k == 'r' || k == 'x' || k == 'backspace') {
      this.hit(r, 1);
      return true;
    }
    if (k == 'v') {
      $('#acts [data-a=fly3]').click();
      return true;
    }
    if (k == 'b') {
      this.shelf(r);
      return true;
    }
    if (k == 'c') {
      $('#acts [data-a=hue3]').click();
      return true;
    }
    if (k >= '1' && k <= '9') {
      BT.shape = +k - 1;
      BT.col = '';
      tell(BRICK[BT.shape].n);
      return true;
    }
  },
  pose(r, o, dt, tall) {
    easeLook(dt);
    lookFree(o, r.p, tall ? 80 : 68);
  },
  hud(r) {
    const n = r.S.filter(q => !q.chest).length;
    return {
      v: r.n,
      s: (n ? 'Stars ' + r.n + ' of ' + n + ' · ' : '') + BRICK[BT.shape].n + ', ' + brickPaint() + ' · Height ' + round(r.b.p.y / B)
    };
  },
  end(r) {
    showGhost(null);
    $('#shop').hidden = true;
    r.S.forEach(t => {
      const A = built[t.i] && built[t.i].a;
      if (!A) return;
      if (A.stars && A.stars[t.key]) A.stars[t.key].visible = true;
      if (A.chests && A.chests[t.key]) A.chests[t.key].userData.open = 0;
    });
    if (!r.made) hist.pop();
    refresh();
    changed();
  }
};

/* ----- The free roller coaster builder: hold a key and the rails grow that way ----- */
const UP3 = codeOf(0, 1, 0),
  CIRCLE = UP3.repeat(5) + codeOf(1, 1, 0) + UP3.repeat(9) + codeOf(-1, 1, 0) + UP3.repeat(4);
GAMES.free = {
  n: 'Free coaster',
  unit: 'm long',
  raw: 1,
  pad: ['Up', 'Down', 'Left', 'Right'],
  updown: 1,
  tilt: 1,
  fire: ['up', 'Straight'],
  acts: ['loopy', 'screw', 'even', 'rocket3', 'extra3', 'back3', 'ring3', 'ride3'],
  tip: [
    'Hold an arrow key and the rails grow that way. Q and E tilt them, Space goes straight. Then press Close or Ride.',
    'Hold an arrow and the rails grow that way. The round arrows tilt them. Then press Close or Ride.'
  ],
  ACTS: {
    loopy: [
      'loop',
      'Loop',
      (b, r) => {
        r.todo += CIRCLE;
      }
    ],
    screw: [
      'spin',
      'Corkscrew',
      (b, r) => {
        r.todo += codeOf(0, 0, 1).repeat(12);
      }
    ],
    even: [
      'minus',
      'Level',
      (b, r) => {
        r.todo = '';
        r.even = 24;
      }
    ],
    rocket3: [
      'boost',
      'Rocket',
      (b, r) => {
        r.todo += codeOf(0, 0, 0, 1).repeat(3);
      }
    ],
    extra3: [
      'star',
      'Plain',
      (b, r) => {
        r.bit = [0, 3, 4, 2][([0, 3, 4, 2].indexOf(r.bit) + 1) % 4];
        b.lastChild.textContent = { 0: 'Plain', 3: 'Rings', 4: 'Tunnel', 2: 'Brakes' }[r.bit];
        b.setAttribute('aria-pressed', !!r.bit);
      }
    ],
    back3: ['undo', 'Take back', (b, r) => GAMES.free.cut(r, 3)],
    ring3: ['ring', 'Close', (b, r) => GAMES.free.shut(r)],
    ride3: ['seat', 'Ride', (b, r) => GAMES.free.go(r)]
  },
  start(r, o) {
    keep();
    r.q = o.q && frees.includes(o.q) ? o.q : null;
    if (!r.q) {
      if (frees.length >= 8) {
        hist.pop();
        say('Eight free coasters is the most. Rub one out first.');
        return false;
      }
      const c = freeSpot(),
        i = c ? at(floor(c.x / S + W / 2), floor(c.z / S + H / 2)) : -1,
        x = c ? c.x : 0,
        z = c ? c.z : 0,
        a = abs(x) / W > abs(z) / H ? (x > 0 ? 12 : 4) : z > 0 ? 8 : 0;
      r.q = { x, y: (c ? c.y : 1) + 2.4, z, a, s: '', shut: 0, c: '' };
      frees.push(r.q);
      r.fresh = 1;
    }
    r.was = r.q.s;
    r.wasShut = r.q.shut;
    r.q.wip = 1;
    r.q.shut = 0;
    if (!r.fresh) coasterPlan();
    r.todo = r.fresh ? codeOf(0, 0, 0).repeat(4) : '';
    r.bit = 0;
    r.wait = 0;
    r.g = new THREE.Group();
    scene.add(r.g);
    r.parts = [];
    r.cart = toy((k, a) => {
      CARS.mine.make(k, 0, 1, 'teal');
      person2(k, 0, 0.4, -0.2, 3, 0, 1);
      k.on('b', () =>
        k.at(
          0,
          1.1,
          2.7,
          () =>
            k.ext(
              [
                [-0.5, -0.9],
                [0.5, -0.9],
                [0.5, 0.1],
                [1.1, 0.1],
                [0, 1.5],
                [-1.1, 0.1],
                [-0.5, 0.1]
              ],
              0.24,
              0,
              0,
              0,
              '#ffd640'
            ),
          0,
          PI / 2
        )
      );
    });
    r.g.add(r.cart.g);
    r.cart.g.matrixAutoUpdate = false;
    r.gy = r.gp = 0;
    r.cf = new THREE.Vector3();
    this.redo(r);
    const F = r.e.F;
    r.cf.set(...F);
    r.p = new THREE.Vector3(...r.e.p);
  },
  // work out the whole path again after something was taken away
  redo(r) {
    const w = this.walk(r.q.s, freeStart(r.q));
    r.raw = w.raw;
    r.list = w.list;
    r.e = w.e;
    r.parts.forEach(p => {
      r.g.remove(p.m);
      trash(p.m);
    });
    r.parts = [];
    r.sealed = 0;
    this.draw(r);
  },
  walk(s, e, raw = [], list = []) {
    for (const c of s) {
      const f = readCode(c)[3],
        ks = FBITS[f];
      if (!list.length || list[list.length - 1].c.ks != ks) list.push({ i: -1, c: { ...newCell(), ks, kc: '' } });
      const n = list.length - 1;
      freeMove(e, c, (p, l, u, t) => raw.push([p, l, u, n, t]));
    }
    return { e, raw, list };
  },
  // the points between a and b with the lean in the bends
  lean(r, a, b) {
    const T = [];
    for (let i = max(0, a - 14); i < min(r.raw.length, b + 14); i++) T.push(r.raw[i][4]);
    const L = blur(T, 6, false),
      o = max(0, a - 14),
      out = [];
    for (let i = a; i < b; i++) {
      let [p, l, u, n] = r.raw[i];
      const q = L[i - o] * 0.72;
      if (q) {
        l = [...l];
        u = [...u];
        turn3(u, l, q);
      }
      out.push([...p, ...l, ...u, n]);
    }
    return out;
  },
  draw(r) {
    const N = r.raw.length;
    while (N - r.sealed > 62) {
      const m = freeRails(this.lean(r, r.sealed, r.sealed + 41), r.list);
      if (m) {
        r.g.add(m);
        r.parts.push({ m, a: r.sealed, b: r.sealed + 40 });
      }
      r.sealed += 40;
    }
    if (r.tail) {
      r.g.remove(r.tail);
      trash(r.tail);
    }
    r.tail =
      N - r.sealed > 1 ? freeRails(this.lean(r, r.sealed, N).concat([[...r.e.p, ...r.e.L, ...r.e.U, r.list.length - 1]]), r.list) : null;
    if (r.tail) r.g.add(r.tail);
  },
  grow(r, code) {
    // one more piece; says whether there was room
    const e = { p: [...r.e.p], F: [...r.e.F], L: [...r.e.L], U: [...r.e.U], roll: r.e.roll };
    freeMove(e, code);
    const X = W * R + 36,
      Z = H * R + 36;
    if (
      abs(e.p[0]) > X ||
      abs(e.p[2]) > Z ||
      e.p[1] > 128 ||
      e.p[1] < -21 ||
      r.q.s.length > 2300 ||
      (!onMap(gridX(e.p[0]), gridZ(e.p[2])) && e.p[1] < 1.6)
    ) {
      if (!r.told || clock - r.told > 3) {
        r.told = clock;
        tell(r.q.s.length > 2300 ? 'That is the longest coaster. Close it or ride it.' : 'The world ends here. Turn round.');
        sfx.off();
      }
      return false;
    }
    const n0 = r.raw.length;
    this.walk(code, r.e, r.raw, r.list);
    r.q.s += code;
    carveAlong(
      r.raw.map((q, i) => (i < n0 ? null : [...q[0], ...q[1], ...q[2]])),
      n0,
      j => {
        dirtyB.add(j);
        dirtyLand = true;
      }
    );
    if (dirtyB.size) blockFlushSoon();
    this.draw(r);
    r.click = (r.click || 0) + 1;
    if (r.click % 2) sfx.tone(300 + clamp(e.p[1], 0, 60) * 9, 380 + clamp(e.p[1], 0, 60) * 9, 0, 0.04, 0.1, 'triangle');
    return true;
  },
  cut(r, n) {
    if (r.q.s.length < 5) return;
    r.todo = '';
    r.even = 0;
    const old = new Set(carveAt.keys());
    r.q.s = r.q.s.slice(0, max(4, r.q.s.length - n));
    const N = r.q.s.length * FSUB;
    r.raw.length = min(r.raw.length, N);
    const w = this.walk(r.q.s, freeStart(r.q));
    r.e = w.e;
    r.list = w.list;
    r.raw = w.raw;
    while (r.parts.length && r.parts[r.parts.length - 1].b > N - 22) {
      const p = r.parts.pop();
      r.g.remove(p.m);
      trash(p.m);
      r.sealed = p.a;
    }
    this.draw(r);
    carvePlan();
    for (const j of old) dirtyB.add(j);
    for (const j of carveAt.keys()) dirtyB.add(j);
    if (dirtyB.size) {
      dirtyLand = true;
      blockFlushSoon();
    }
    sfx.off();
  },
  // the piece that brings the rails back to level, upright and straight
  evenStep(r) {
    let best = null;
    const cost = e =>
        abs(Math.asin(clamp(e.F[1], -1, 1))) +
        Math.acos(clamp(dot3(e.U, unit3([-e.F[0] * e.F[1], 1 - e.F[1] * e.F[1], -e.F[2] * e.F[1]])), -1, 1)) * 0.7,
      now = cost(r.e);
    for (const p of [0, -1, 1])
      for (const t of [0, -1, 1]) {
        const c = codeOf(0, p, t),
          e = { p: [...r.e.p], F: [...r.e.F], L: [...r.e.L], U: [...r.e.U], roll: r.e.roll };
        freeMove(e, c);
        const q = cost(e);
        if (!best || q < best.q - 0.001) best = { q, c };
      }
    if (now < 0.17 || best.q > now - 0.01) {
      r.even = 0;
      r.e.roll = 0;
      return '';
    }
    return best.c;
  },
  // AUTO: wild ideas one after the other, always back towards the middle
  idea(r) {
    const e = r.e,
      far = hypot(e.p[0] / (W * R), e.p[2] / (H * R)),
      away = e.F[0] * e.p[0] + e.F[2] * e.p[2] > 0,
      y = e.p[1],
      C1 = (t, p, n, q = 0, f = 0) => codeOf(t, p, q, f).repeat(n),
      left = e.F[2] * -e.p[0] - e.F[0] * -e.p[2] > 0 ? 1 : -1;
    if (abs(e.F[1]) > 0.2 || e.U[1] < 0.9) {
      r.even = 20;
      return '';
    }
    if (far > 0.6 && away) return C1(left, 0, (8 + random() * 4) | 0);
    const L = [
      () => C1(0, 1, 2) + C1(0, 0, (6 + random() * 8) | 0) + C1(0, -1, 2),
      () => C1(random() < 0.5 ? 1 : -1, 0, (5 + random() * 10) | 0),
      () => C1(0, 0, 3)
    ];
    if (y > 12)
      L.push(
        () => C1(0, -1, 3) + C1(0, 0, floor((y - 7) / 1.7)) + C1(0, 1, 3),
        () => C1(left, -1, 3) + C1(left, 0, 14) + C1(left, 1, 3),
        () => C1(0, -1, 2) + C1(0, 0, floor((y - 6) / 1.3)) + C1(0, 1, 2)
      );
    if (y < 26 && r.q.s.length > 30)
      L.push(
        () => C1(0, 0, 2) + CIRCLE + C1(0, 0, 2),
        () => C1(0, 0, 12, random() < 0.5 ? 1 : -1)
      );
    if (y < 9) L.push(() => C1(0, 0, 3, 0, 1) + C1(0, 1, 3) + C1(0, 0, 9) + C1(0, -1, 3));
    return L[(random() * L.length) | 0]();
  },
  step(r, dt) {
    const h = held,
      t = (h.left ? 1 : 0) - (h.right ? 1 : 0),
      p = (h.up ? 1 : 0) - (h.down ? 1 : 0),
      q = (h.rise ? 1 : 0) - (h.sink ? 1 : 0),
      key = t || p || q || h.fire;
    if (key) {
      r.even = 0;
      if (r.auto) setAuto(false, 1);
      r.todo = '';
    }
    if (r.auto && !r.todo && !r.even) {
      if (r.q.s.length > 130 + W * 4) {
        r.auto = false;
        r.even = 24;
        r.closeSoon = 1;
      } else r.todo = this.idea(r);
    }
    if (r.closeSoon && !r.even && !r.todo) {
      r.closeSoon = 0;
      return this.shut(r);
    }
    r.wait -= dt;
    let n = 0;
    while (r.wait <= 0 && n++ < 3) {
      let c = '';
      if (key) {
        c = codeOf(t, p, q, r.bit);
        r.wait += r.first ? 0.2 : 0.075;
        r.first = 0;
      } else if (r.todo) {
        c = r.todo[0];
        r.todo = r.todo.slice(1);
        r.wait += 0.04;
      } else if (r.even > 0) {
        r.even--;
        c = this.evenStep(r);
        r.wait += 0.04;
      } else {
        r.wait = 0;
        r.first = 1;
        break;
      }
      if (c && !this.grow(r, c)) {
        r.todo = '';
        r.even = 0;
        if (r.auto) {
          this.cut(r, 6);
          r.even = 20;
        }
      }
    }
    if (!key && !r.todo && !r.even) r.first = 1;
    const e = r.e,
      m = r.cart.g.matrix;
    _mm.makeBasis(_g1.set(...e.L), _g2.set(...e.U), _g3.set(...e.F));
    m.copy(_mm);
    m.setPosition(e.p[0] + e.U[0] * 0.13, e.p[1] + e.U[1] * 0.13, e.p[2] + e.U[2] * 0.13);
    r.cart.g.matrixWorldNeedsUpdate = true;
    r.cart.tick(dt);
    r.p.set(...e.p);
    r.cf.lerp(_g3, ease(dt, 3.2));
    if (r.cf.lengthSq() < 0.05) r.cf.copy(_g3);
  },
  press(r) {
    r.first = 1;
    r.wait = min(r.wait, 0);
  },
  fireDown(r) {
    r.first = 1;
    r.wait = min(r.wait, 0);
  },
  shut(r) {
    if (r.q.s.length < 12) return tell('Build a little more first');
    if (r.closing) return;
    r.closing = 1;
    r.q.shut = 1;
    r.auto = false;
    const w = freePath(r.q),
      a = r.raw.length,
      P = w.P.slice(a - 1);
    r.todo = '';
    const m = freeRails(P.concat([w.P[0]]), w.list);
    if (m) r.g.add(m);
    carveAlong(w.P, a, j => {
      dirtyB.add(j);
      dirtyLand = true;
    });
    if (dirtyB.size) blockFlushSoon();
    sfx.magic();
    burst(r.q.x, r.q.y, r.q.z, 40, 9, 6);
    tell('The ring is closed!');
    setTimeout(() => {
      if (ride == r) this.go(r);
    }, 1300);
  },
  go(r) {
    if (r.q.s.length < 12) return tell('Build a little more first');
    const q = r.q;
    leaveRide(1);
    const c = coasters.find(c => c.q == q);
    if (c) startRide('coaster', { c });
  },
  pose(r, o, dt, tall) {
    easeLook(dt);
    const e = r.e,
      p = r.p,
      f = r.cf,
      land = onMap(gridX(p.x), gridZ(p.z)) ? landTop(gridX(p.x), gridZ(p.z)) * B : 0,
      deep = p.y < land - 0.5,
      a = r.raw[max(0, r.raw.length - 34)];
    if (deep && a) {
      _g1.set(a[0][0] + a[2][0] * 2, a[0][1] + a[2][1] * 2, a[0][2] + a[2][2] * 2);
      gaze(o, _g1, _g2.copy(p).addScaledVector(f, 2));
      o.fov = tall ? 84 : 72;
      r.cp = _g1.clone();
      return;
    }
    const y = atan2(f.x, f.z) + turned.yaw,
      h = clamp(hypot(f.x, f.z), 0.35, 1),
      up = clamp(0.36 - turned.pitch - f.y * 0.35, -0.2, 1.35),
      d = tall ? 19 : 15;
    _g1.set(p.x - sin(y) * cos(up) * d * h, p.y + sin(up) * d + 1.5, p.z - cos(y) * cos(up) * d * h);
    const low = max(topAt(_g1.x, _g1.z), GY) + 1;
    if (_g1.y < low) _g1.y = low;
    r.cp = r.cp || _g1.clone();
    r.cp.lerp(_g1, ease(dt, 5));
    gaze(o, r.cp, _g2.set(p.x + f.x * 6, p.y + f.y * 6 + 0.6, p.z + f.z * 6));
    o.fov = tall ? 72 : 60;
  },
  hud(r) {
    let top = 0;
    for (let i = 0; i < r.raw.length; i += 9) top = max(top, r.raw[i][0][1]);
    return {
      v: r.q.s.length * FS,
      s: 'Height ' + round(r.e.p[1]) + ' m · highest ' + round(top) + ' m' + (r.auto ? ' · AUTO is building' : '')
    };
  },
  keys(r, k) {
    const A = { l: 'loopy', t: 'screw', f: 'even', b: 'rocket3', backspace: 'back3', z: 'back3', c: 'ring3', p: 'ride3' }[k];
    if (A) {
      $('#acts [data-a=' + A + ']').click();
      return true;
    }
  },
  end(r) {
    const q = r.q;
    delete q.wip;
    r.parts = [];
    if (q.s.length < 12) {
      if (r.fresh || r.was.length < 12) frees = frees.filter(f => f != q);
      else {
        q.s = r.was;
        q.shut = r.wasShut;
      }
    }
    if (r.fresh && q.s.length < 12) hist.pop();
    refresh();
    changed();
  }
};
