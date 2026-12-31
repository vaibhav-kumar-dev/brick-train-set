/* ===== Games: each one is a kind of ride with its own rules.
   start(r) sets it up, step(r, dt) runs it, pose(r, o, dt) places the camera, hud(r) says what to show, end(r) clears up.
   tip: what to do, for keys and for fingers. pad: names of the arrow keys. fire: the big round button. ===== */
const GAMES = {},
  _g1 = new THREE.Vector3(),
  _g2 = new THREE.Vector3(),
  _g3 = new THREE.Vector3(),
  AZ = new THREE.Vector3(0, 0, 1);
const bestOf = k => (store.get('best') || {})[k] || 0,
  best = (k, n) => {
    const B = store.get('best') || {};
    if (n <= (B[k] || 0)) return false;
    B[k] = n;
    store.set('best', B);
    return true;
  };
const hasLand = () => {
    buildLand();
    return out;
  },
  inPut = r => ({
    x: clamp((held.right ? 1 : 0) - (held.left ? 1 : 0) + stick.x, -1, 1),
    y: clamp((held.up ? 1 : 0) - (held.down ? 1 : 0) - stick.y, -1, 1),
    s: (held.sideR ? 1 : 0) - (held.sideL ? 1 : 0),
    l: (held.rise ? 1 : 0) - (held.sink ? 1 : 0),
    f: !!held.fast
  });
const gaze = (o, from, to, roll) => {
  o.p.copy(from);
  _mm.lookAt(from, to, UP);
  o.q.setFromRotationMatrix(_mm);
  if (roll) o.q.multiply(_qa.setFromAxisAngle(AZ, roll));
};
const lookFree = (o, p, fov) => {
    o.p.copy(p);
    o.q.copy(RY.setFromAxisAngle(UP, turned.yaw)).multiply(RX.setFromAxisAngle(AX, turned.pitch));
    o.fov = fov;
  },
  easeLook = dt => {
    turned.yaw += (turned.gy - turned.yaw) * ease(dt, 14);
    turned.pitch += (turned.gp - turned.pitch) * ease(dt, 14);
  };
// a camera that follows something from behind; dragging looks round it, and it swings back by itself
function chase(r, o, dt, p, yaw, back, up, front, k = 5, fov = 62) {
  easeLook(dt);
  if (abs(turned.gy) > 0.01 && r.moving) turned.gy *= Math.exp(-dt * 1.3);
  if (r.moving) turned.gp *= Math.exp(-dt * 1.3);
  let e = yaw - (r.cy == null ? yaw : r.cy);
  e -= round(e / 2 / PI) * 2 * PI;
  r.cy = r.cy == null ? yaw : r.cy + e * ease(dt, k);
  const a = r.cy + turned.yaw,
    q = clamp(0.22 - turned.pitch, -0.12, 1.3),
    sx = -sin(a),
    sz = -cos(a),
    c = cos(q) * back;
  _g1.set(p.x - sx * c, p.y + up + sin(q) * back * 0.7, p.z - sz * c);
  const low = max(topAt(_g1.x, _g1.z), GY) + 1.2;
  if (_g1.y < low && !r.deep) _g1.y = low;
  r.cp = r.cp || _g1.clone();
  r.cp.lerp(_g1, ease(dt, k * 2));
  _g2.set(p.x + sx * front, p.y + up * 0.45, p.z + sz * front);
  gaze(o, r.cp, _g2);
  o.fov = vw < vh ? fov + 14 : fov;
}
// every game keeps its best stars; each ten stars together bring a present
const starBook = () => store.get('stars') || {},
  starSum = (B = starBook()) => Object.values(B).reduce((a, b) => a + (b | 0), 0),
  starsOf = k => {
    const B = starBook();
    return k == 'hero' ? Object.keys(B).reduce((a, q) => a + (q.startsWith('job ') ? B[q] : 0), 0) : B[k] | 0;
  };
function keepStars(k, n) {
  const B = starBook(),
    was = starSum(B);
  if (n <= (B[k] | 0)) return '';
  B[k] = n;
  store.set('stars', B);
  const now = starSum(B);
  if (floor(now / 10) == floor(was / 10)) return '';
  pay(100);
  return floor(now / 10) * 10 + ' stars! A present: +100 coins';
}
// result card: k the game, stars 0 to 3, lines of text
function showResult(q) {
  const R1 = $('#result');
  clearTimeout(showResult.t);
  if (!q) {
    R1.hidden = true;
    return;
  }
  const r = ride,
    on = q.k && best(q.k, q.n || 0),
    top = q.k ? bestOf(q.k) : 0,
    gift = q.k ? keepStars(q.k, q.stars) : '';
  R1.replaceChildren(
    el('b', { textContent: q.title }),
    el('div', { className: 'stars', innerHTML: [1, 2, 3].map(i => `<i class="${i <= q.stars ? 'on' : ''}">${icon('star')}</i>`).join('') }),
    ...[...q.lines, ...(gift ? [gift] : [])].map(s => el('p', { textContent: s })),
    el('p', { className: 'top', textContent: on ? 'Your best so far!' : top ? 'Best: ' + top + (q.unit || '') : '' })
  );
  const B = (n, f, c) => {
    const b = el('button', { className: 'chip', textContent: n, attr: { style: '--c:' + c } });
    b.onclick = () => {
      sfx.start();
      sfx.click();
      f();
    };
    return b;
  };
  R1.append(
    el(
      'div',
      { className: 'go' },
      B(
        'Play again',
        () => {
          const k = r.k,
            o = r.last;
          startRide(k, o);
        },
        '#2ea043'
      ),
      B(
        'More games',
        () => {
          leaveRide();
          openGames();
        },
        '#8b4fd8'
      )
    )
  );
  R1.hidden = false;
  r.done = true;
  sfx.cheer();
  if (r.p) burst(r.p.x, r.p.y + 2, r.p.z, 40, 9, 6);
}
const starsFor = (n, a, b, c) => (n >= c ? 3 : n >= b ? 2 : n >= a ? 1 : 0);
// a gate to fly or drive through
function hoop(rad, c = 'yellow') {
  return toy(k => {
    k.on('b', () => k.ring(rad, 0.34, 0, 0, 0, [c, 'white'], { n: 24, m: 7 }));
    k.ring(rad + 0.34, 0.16, 0, 0, 0, 'white', { n: 24, m: 5 });
  }).g;
}
const hoopTone = (g, on) =>
  g.traverse(m => {
    if (m.isMesh) m.scale.setScalar(on ? 1 : 0.86);
  });
// an arrow that hangs over you and shows where to go
function pointer3() {
  return toy(k => {
    k.on('b', () =>
      k.at(
        0,
        0,
        0,
        () =>
          k.ext(
            [
              [-0.35, -1],
              [0.35, -1],
              [0.35, 0.2],
              [0.95, 0.2],
              [0, 1.4],
              [-0.95, 0.2],
              [-0.35, 0.2]
            ],
            0.34,
            0,
            0,
            0,
            '#ffd640'
          ),
        0,
        PI / 2
      )
    );
  }).g;
}
function aimPointer(g, from, to, y) {
  g.position.set(from.x, from.y + y + sin(clock * 5) * 0.15, from.z);
  _g3.subVectors(to, from);
  g.rotation.order = 'YXZ';
  g.rotation.set(-atan2(_g3.y, hypot(_g3.x, _g3.z)), atan2(_g3.x, _g3.z), 0);
}

/* ----- Scuba diving and the submarine ----- */
const CREATURES = { turtle: 'Turtle', diver: 'Diver', sub: 'Submarine', whale: 'Whale' };
// swimming: keeps out of cliffs, tunnels and houses. Gives back true when you reach the shore at the surface.
function swimStep(r, dt, v, size) {
  const i0 = inPut(r),
    y = turned.yaw,
    sx = -sin(y),
    sz = -cos(y),
    p = r.p,
    k = ease(dt, r.sub ? 1.7 : 3),
    fwd = i0.y,
    side = i0.s,
    c = cos(turned.pitch);
  turned.gy -= i0.x * dt * 1.8;
  r.vx = lerp(r.vx || 0, (sx * fwd * c - sz * side) * v, k);
  r.vz = lerp(r.vz || 0, (sz * fwd * c + sx * side) * v, k);
  r.vy = lerp(r.vy || 0, (sin(turned.pitch) * fwd + i0.l) * v * 0.9, k);
  const wall = (x, z) => {
    const i = at(floor(x / S + W / 2), floor(z / S + H / 2));
    if (i < 0) return 1;
    if (cells[i].g != 4) return p.y > -1.6 && !r.sub ? 2 : 1;
    const lx = x - cx(i),
      lz = z - cz(i);
    for (let d = 0; d < 4; d++) {
      const j = nb(i, d),
        q = lx * DX[d] + lz * DZ[d];
      if (q > 4 - size && (j < 0 || (cells[j].g != 4 && (p.y < -1.5 || r.sub)))) return 1;
    }
    return 0;
  };
  const a = wall(p.x + r.vx * dt, p.z);
  if (a == 2) return true;
  if (!a) p.x += r.vx * dt;
  else r.vx = 0;
  const b = wall(p.x, p.z + r.vz * dt);
  if (b == 2) return true;
  if (!b) p.z += r.vz * dt;
  else r.vz = 0;
  p.y = clamp(p.y + r.vy * dt, SEA + size + 0.5, SURFACE + (r.sub ? -1.6 : 0.8));
  const i = at(floor(p.x / S + W / 2), floor(p.z / S + H / 2)),
    n = cells[i],
    lx = p.x - cx(i),
    lz = p.z - cz(i);
  if (tubeAt(i)) {
    const [d, h] = nearest(
        routes(n.t).flatMap(([a, b]) => way({ y: (a, b, u) => railY(i, a, b, u) }, a, b, 10)),
        lx,
        lz
      ),
      e = p.y - h - AXIS,
      l = hypot(d, e),
      m = TUBE + size;
    if (l < m && l > 0.01) {
      const up = e >= 0 ? 1 : -1,
        need = sqrt(max(0, m * m - d * d));
      p.y = clamp(h + AXIS + up * need, SEA + size + 0.5, SURFACE + 0.8);
      if (abs(p.y - h - AXIS) < need - 0.1) {
        p.x -= r.vx * dt * 1.2;
        p.z -= r.vz * dt * 1.2;
      }
    }
  }
  const T = n.o && THINGS[n.o];
  if (T && T.deep && T.tall > 3.5 && p.y < SEA + T.tall + size * 0.6) {
    const l = hypot(lx, lz),
      q = 3.3 + size * 0.7;
    if (l < q) {
      if (p.y > SEA + T.tall - 0.8) p.y = lerp(p.y, SEA + T.tall + size * 0.6, ease(dt, 8));
      else {
        p.x = cx(i) + (lx / (l || 1)) * q;
        p.z = cz(i) + (lz / (l || 1)) * q;
      }
    }
  }
  return false;
}
const seaCells = () => cells.flatMap((c, i) => (c.g == 4 && !tubeAt(i) ? [i] : []));
function intoSea(r, o) {
  let P = seaCells();
  if (!P.length) {
    keep();
    if (!magicSea()) {
      say('There is no room for a sea on this board. Pick the set Underwater city.');
      return false;
    }
    changed();
    P = seaCells();
    say('Made a sea for you');
  }
  if (!P.length) return false;
  if (o.p) {
    r.p = o.p.clone();
    r.gy = o.yaw;
    return true;
  }
  const mx = P.reduce((s, i) => s + cx(i), 0) / P.length,
    mz = P.reduce((s, i) => s + cz(i), 0) / P.length,
    tall = i => cells[i].o && THINGS[cells[i].o].deep && THINGS[cells[i].o].tall > 3.5,
    q = i =>
      hypot(cx(i) - mx, cz(i) - mz) +
      (tall(i) ? 60 : 0) +
      [0, 1, 2, 3].filter(d => {
        const j = nb(i, d);
        return j < 0 || cells[j].g != 4;
      }).length *
        5;
  P.sort((a, b) => q(a) - q(b));
  r.p = new THREE.Vector3(cx(P[0]), -4.6, cz(P[0]));
  let bx = mx,
    bz = mz,
    d = 0;
  for (const i of P) {
    const e = hypot(cx(i) - r.p.x, cz(i) - r.p.z),
      w = tall(i) && e < 26 ? 30 - e : 0;
    if (w > d) {
      d = w;
      bx = cx(i);
      bz = cz(i);
    }
  }
  r.gy = d ? atan2(-(bx - r.p.x), -(bz - r.p.z)) : 0.6;
  r.gp = -0.14;
  return true;
}
const breathe = (r, p) => {
  const y = turned.yaw,
    sx = -sin(y),
    sz = -cos(y);
  for (let n = 0; n < 9; n++)
    bubs.add(
      p.x + sx * 1.5 + (random() - 0.5) * 1.4,
      p.y - 0.7 + random() * 0.3,
      p.z + sz * 1.5 + (random() - 0.5) * 1.4,
      (random() - 0.5) * 0.8,
      1.7 + random(),
      (random() - 0.5) * 0.8,
      0.02 + random() * 0.05,
      1.7,
      'white',
      { drag: 0.2, grow: 0 }
    );
  sfx.bubble();
};
// treasures: chests, shells, wrecks and temples on the sea floor, each with a light above it
function treasure(r) {
  r.T = seaCells()
    .filter(i => ['chest', 'clam', 'wreck', 'ruins', 'statue', 'seacastle'].includes(cells[i].o))
    .slice(0, 10)
    .map(i => ({ i, x: cx(i), z: cz(i), y: SEA + min(4, THINGS[cells[i].o].tall || 3), got: 0 }));
  r.g = r.g || new THREE.Group();
  r.B = r.T.map(t => {
    const b = beam(9, 0.3, 1.5, '#ffe08a');
    b.material = SHAFT;
    b.rotation.x = -PI / 2;
    b.position.set(t.x, t.y, t.z);
    r.g.add(b);
    return b;
  });
  scene.add(r.g);
}
function takeTreasure(r, reach) {
  r.T.forEach((t, n) => {
    if (t.got || hypot(t.x - r.p.x, t.z - r.p.z) > reach || abs(r.p.y - t.y) > reach) return;
    t.got = 1;
    r.B[n].visible = false;
    r.score += 50;
    const m = r.T.filter(t => t.got).length;
    burst(t.x, t.y + 1, t.z, 26, 7, 3);
    for (let j = 0; j < 14; j++)
      chips.add(t.x, t.y + 1, t.z, (random() - 0.5) * 6, 4 + random() * 4, (random() - 0.5) * 6, 0.5, 1.6, 'gold', {
        g: 7,
        grow: 0,
        spin: 8
      });
    sfx.magic();
    built[t.i].w = 1;
    tell('Treasure ' + m + ' of ' + r.T.length + '!');
  });
}
function takePearls(r, reach) {
  pearls.list.forEach(q => {
    if (q.got || hypot(q.x - r.p.x, q.z - r.p.z) > reach || r.p.y > SEA + 3.6) return;
    q.got = 1;
    placePearls();
    r.score += 10;
    const m = pearls.list.filter(q => q.got).length;
    burst(q.x, q.y + 0.6, q.z, 14, 5, 2);
    sfx.magic();
    tell(m == pearls.list.length ? 'You found all ' + m + ' pearls!' : 'Pearl ' + m + ' of ' + pearls.list.length);
  });
}
const freshSea = () => {
  pearls.list.forEach(q => (q.got = 0));
  placePearls();
};
GAMES.scuba = {
  n: 'Scuba diving',
  stick: 1,
  updown: 1,
  unit: 'm deep',
  raw: 1,
  acts: ['snap2', 'light2', 'takesub'],
  tip: [
    'Swim with the arrow keys, up with E, down with Q. Find pearls and treasure. Press P to take a photo of an animal.',
    'Swim with the stick. Find pearls and treasure, and take photos of the animals.'
  ],
  ACTS: {
    snap2: ['camera', 'Photo', (b, r) => fishPhoto(r)],
    light2: [
      'bulb',
      'Torch',
      (b, r) => {
        r.lamp = !r.lamp;
        b.setAttribute('aria-pressed', r.lamp);
      }
    ],
    takesub: [
      'down',
      'Submarine',
      (b, r) => {
        const p = r.p.clone(),
          y = turned.yaw;
        startRide('sub', { p, yaw: y });
      }
    ]
  },
  start(r, o) {
    if (!intoSea(r, o)) return false;
    r.air = 1;
    r.album = new Set();
    freshSea();
    treasure(r);
    r.torch = toy(k => {}).g;
    const b = beam(15, 0.15, 5, '#fff6cf');
    b.material = SHAFT;
    r.torch.add(b);
    r.g.add(r.torch);
  },
  step(r, dt) {
    const p = r.p;
    if (swimStep(r, dt, inPut(r).f ? 8 : 5.6, 0.75)) {
      const q = p.clone(),
        y = turned.yaw;
      q.y = 2;
      const v = { x: -sin(y), z: -cos(y) };
      q.x += v.x * 2.2;
      q.z += v.z * 2.2;
      return startRide('walk', { p: q, yaw: y });
    }
    if ((r.breath = (r.breath || 1) - dt) < 0 && p.y < -1.4) {
      r.breath = 2.6 + random() * 1.5;
      breathe(r, p);
    }
    const vent = cells[at(floor(p.x / S + W / 2), floor(p.z / S + H / 2))],
      fill = p.y > -1.2 || (vent && vent.o == 'vent');
    r.air = clamp(r.air + (fill ? dt * 0.5 : -dt / 150), 0, 1);
    if (r.air < 0.22 && !r.warned) {
      r.warned = 1;
      tell('Little air left: swim up, or into the bubbles of a bubble hill');
    }
    if (r.air > 0.5) r.warned = 0;
    if (!r.air) r.vy = 4.5;
    takePearls(r, 1.9);
    takeTreasure(r, 4.6);
    r.torch.visible = !!r.lamp;
    if (r.lamp) {
      r.torch.position.set(p.x, p.y - 0.5, p.z);
      r.torch.rotation.set(-turned.pitch, turned.yaw + PI, 0);
    }
    document.body.classList.toggle('wet', U.uUnder.value > 0.5);
    if (!r.done && pearls.list.length && pearls.list.every(q => q.got) && r.T.every(t => t.got) && r.album.size > 2)
      showResult({
        k: 'scuba',
        n: r.score,
        title: 'Master diver!',
        stars: 3,
        lines: [pearls.list.length + ' pearls, ' + r.T.length + ' treasures, ' + r.album.size + ' photos', r.score + ' points']
      });
  },
  pose(r, o, dt, tall) {
    easeLook(dt);
    lookFree(o, r.p, tall ? 80 : 66);
    o.p.y += sin(clock * 1.1) * 0.08;
    o.q.multiply(_qa.setFromAxisAngle(AZ, sin(clock * 0.7) * 0.025));
  },
  hud(r) {
    const n = pearls.list.filter(q => q.got).length;
    return {
      v: max(0, -r.p.y - 0.4),
      s:
        'Pearls ' +
        n +
        ' of ' +
        pearls.list.length +
        (r.T.length ? ' · Treasure ' + r.T.filter(t => t.got).length + ' of ' + r.T.length : '') +
        ' · Photos ' +
        r.album.size,
      bars: [{ n: 'Air', v: r.air, c: r.air < 0.25 ? '#e5322d' : '#4fc0f7' }]
    };
  },
  tap(r, x, y) {
    fishPhoto(r, x, y);
  },
  keys(r, k) {
    if (k == 'p') {
      fishPhoto(r);
      return true;
    }
  },
  end(r) {
    document.body.classList.remove('wet');
  }
};
// take a photo of the animal that is nearest to the middle of the picture (or to the finger)
function fishPhoto(r, x = vw / 2, y = vh / 2) {
  const L = divers
    .map(d => [d.g.position, CREATURES[d.kind]])
    .concat(
      shoal.list.length
        ? shoal.list
            .filter((f, i) => i % 7 == 0)
            .map(f => [
              new THREE.Vector3(f.x, f.y, f.z),
              {
                orange: 'Orange fish',
                yellow: 'Yellow fish',
                hot: 'Pink fish',
                sky: 'Blue fish',
                lime: 'Green fish',
                white: 'White fish',
                purple: 'Purple fish'
              }[f.c]
            ])
        : []
    );
  let b = null,
    bd = 1e9;
  for (const [p, n] of L) {
    const d = p.distanceTo(camera.position);
    if (d > 24) continue;
    _g1.copy(p).project(camera);
    if (_g1.z > 1) continue;
    const e = hypot(((_g1.x + 1) / 2) * vw - x, ((1 - _g1.y) / 2) * vh - y) + d * 4;
    if (e < bd) {
      bd = e;
      b = n;
    }
  }
  const f = $('#flash');
  f.classList.remove('go');
  void f.offsetWidth;
  f.classList.add('go');
  sfx.hiss(3000, 1200, 0, 0.08, 0.5, 2);
  if (!b || bd > min(vw, vh) * 0.42) return tell('No animal in the picture. Swim closer.');
  if (r.album.has(b)) return tell('You have a photo of this one already: ' + b);
  r.album.add(b);
  r.score += 20;
  tell('New photo: ' + b + '!');
  sfx.magic();
}
GAMES.sub = {
  n: 'Submarine',
  stick: 1,
  updown: 1,
  acts: ['ping', 'light2', 'getout'],
  tip: [
    'Steer with the arrow keys, up with E, down with Q. Find the treasure of the deep.',
    'Steer with the stick, up and down with the arrows. Find the treasure of the deep.'
  ],
  ACTS: {
    ping: [
      'horn',
      'Sonar',
      (b, r) => {
        sfx.tone(980, 940, 0, 1.2, 0.25, 'sine', 0.01);
        sfx.tone(980, 940, 0.5, 1, 0.08, 'sine', 0.01);
        r.ping = 5;
      }
    ],
    light2: GAMES.scuba.ACTS.light2,
    getout: [
      'up',
      'Swim out',
      (b, r) => {
        const p = r.p.clone(),
          y = r.yaw;
        startRide('scuba', { p, yaw: y });
      }
    ]
  },
  start(r, o) {
    if (!intoSea(r, o)) return false;
    r.sub = 1;
    r.deep = 1;
    r.lamp = true;
    r.yaw = r.gy;
    r.gp = 0;
    freshSea();
    treasure(r);
    r.toy = toy((k, a) => SWIM.sub.make(k, a));
    r.g.add(r.toy.g);
    const b = beam(17, 0.4, 4.6, '#fff6cf');
    b.material = SHAFT;
    b.position.set(0, -0.5, 2);
    r.toy.g.add(b);
    r.beam = b;
    r.arrow = pointer3();
    r.g.add(r.arrow);
    r.gy = 0;
    if (!r.T.length) tell('There is no treasure in this sea yet. Collect the pearls.');
  },
  step(r, dt) {
    const p = r.p,
      i0 = inPut(r),
      t0 = turned.yaw,
      p0 = turned.pitch,
      g0 = turned.gy;
    r.yaw -= i0.x * dt * 1.5;
    turned.yaw = r.yaw;
    turned.pitch = 0;
    const sx = stick.x,
      hl = held.left,
      hr = held.right;
    stick.x = 0;
    held.left = held.right = 0;
    swimStep(r, dt, i0.f ? 12 : 8.5, 1.7);
    stick.x = sx;
    held.left = hl;
    held.right = hr;
    turned.yaw = t0;
    turned.pitch = p0;
    turned.gy = g0;
    const v = hypot(r.vx, r.vz);
    r.moving = v > 1;
    r.v = v;
    r.ping = max(0, (r.ping || 0) - dt);
    const g = r.toy.g;
    g.position.copy(p);
    g.rotation.set(clamp(-r.vy * 0.05, -0.4, 0.4), r.yaw + PI, clamp(i0.x * 0.3, -0.3, 0.3));
    r.toy.tick(dt);
    r.beam.visible = !!r.lamp;
    if (random() < dt * 9)
      bubs.add(p.x + sin(r.yaw) * 2.6, p.y, p.z + cos(r.yaw) * 2.6, 0, 1.6, 0, 0.12, 2, '#dff6ff', { drag: 0.1, grow: 0 });
    takePearls(r, 3);
    takeTreasure(r, 5.4);
    document.body.classList.toggle('wet', false);
    const left = r.T.filter(t => !t.got).concat(r.T.length ? [] : pearls.list.filter(q => !q.got)),
      n = left.sort((a, b) => hypot(a.x - p.x, a.z - p.z) - hypot(b.x - p.x, b.z - p.z))[0];
    r.arrow.visible = !!n && !r.done;
    if (n) aimPointer(r.arrow, p, _g2.set(n.x, n.y, n.z), 3);
    r.near = n ? hypot(n.x - p.x, n.z - p.z) : 0;
    if (!n && !r.done && (r.T.length || pearls.list.length)) {
      const T1 = round(clock - r.t0);
      showResult({
        k: 'sub',
        n: max(1, 600 - T1),
        title: 'All treasure found!',
        stars: starsFor(600 - T1, 1, 380, 480),
        lines: ['Time: ' + T1 + ' seconds'],
        unit: ' points'
      });
    }
  },
  pose(r, o, dt) {
    chase(r, o, dt, r.p, r.yaw, 9.5, 1.6, 6, 4, 60);
    const e = r.cp;
    e.y = min(e.y, SURFACE - 0.6);
    o.p.y = min(o.p.y, SURFACE - 0.6);
  },
  hud(r) {
    return {
      v: r.v || 0,
      s: r.T.length
        ? 'Treasure ' + r.T.filter(t => t.got).length + ' of ' + r.T.length + (r.near ? ' · next one ' + round(r.near) + ' m' : '')
        : 'Pearls ' + pearls.list.filter(q => q.got).length + ' of ' + pearls.list.length
    };
  },
  end(r) {}
};

/* ----- Sky jump ----- */
const jumper = (k, a, up) => {
  // a sky diver: belly down, or hanging under the parachute
  const suit = 'orange',
    dark = '#25357a';
  const body = () => {
      k.lathe(
        [
          [0.34, -0.5],
          [0.4, 0],
          [0.36, 0.55],
          [0.18, 0.8]
        ],
        suit,
        12,
        1
      );
      k.box(0.62, 0.8, 0.3, 0, -0.3, -0.42, 'hot', 0.1);
    },
    head = () => {
      k.ball(0.34, 0, 1.1, 0, 'white', 14);
      k.on('w', () => k.blob(0.28, 0.16, 0.14, 0, 1.12, 0.24, '#9fe8ff', { n: 12, m: 6 }));
      k.ball(0.08, 0, 1.46, 0, 'red', 6);
    };
  if (up) {
    body();
    head();
    for (const s of [-1, 1]) {
      k.rod([s * 0.32, 0.5, 0], [s * 0.62, 1.35, 0.05], 0.12, suit, 7);
      k.ball(0.13, s * 0.62, 1.4, 0.05, 'skin', 7);
      a.move(
        s * 0.18,
        -0.5,
        0,
        g => {
          g.rod([0, 0, 0], [0, -0.85, 0.1], 0.15, dark, 7);
          g.blob(0.16, 0.12, 0.26, 0, -0.9, 0.18, INK_, { n: 8, m: 5 });
        },
        (g, t) => {
          g.rotation.x = sin(t * 2.4 + s) * 0.22;
        }
      );
    }
  } else
    k.at(
      0,
      0,
      0,
      () => {
        body();
        head();
        for (const s of [-1, 1]) {
          a.move(
            s * 0.3,
            0.5,
            0,
            g => {
              g.rod([0, 0, 0], [s * 0.55, 0.1, 0.1], 0.12, suit, 7);
              g.rod([s * 0.55, 0.1, 0.1], [s * 0.7, 0.6, 0.2], 0.1, suit, 7);
              g.ball(0.13, s * 0.7, 0.65, 0.2, 'skin', 7);
            },
            (g, t) => {
              g.rotation.x = sin(t * 17 + s) * 0.08;
            }
          );
          a.move(
            s * 0.18,
            -0.5,
            0,
            g => {
              g.rod([0, 0, 0], [s * 0.28, -0.6, 0], 0.15, dark, 7);
              g.rod([s * 0.28, -0.6, 0], [s * 0.34, -0.95, -0.4], 0.12, dark, 7);
              g.ball(0.16, s * 0.34, -1, -0.48, INK_, 7);
            },
            (g, t) => {
              g.rotation.x = sin(t * 15 + s * 2) * 0.07;
            }
          );
        }
      },
      0,
      PI / 2 - 0.15
    );
};
const canopy = k => {
  const n = 9;
  for (let i = 0; i < n; i++) {
    const a = -1 + (i / n) * 2,
      b = -1 + ((i + 1) / n) * 2,
      y = q => 6.6 - q * q * 1.7,
      x = q => q * 4.4,
      c = col(RAINBOW[i % 6]);
    for (const [z0, z1, d0, d1] of [
      [-1.5, -0.2, -0.25, 0.05],
      [-0.2, 1.4, 0.05, 0.1]
    ])
      k.poly(
        [
          [x(a), y(a) + d0 + 0.3, z0],
          [x(b), y(b) + d0 + 0.3, z0],
          [x(b), y(b) + d1 + 0.3, z1],
          [x(a), y(a) + d1 + 0.3, z1]
        ],
        [(a + b) * 0.4, 1, 0],
        c
      );
    k.poly(
      [
        [x(a), y(a) - 0.1, -1.5],
        [x(b), y(b) - 0.1, -1.5],
        [x(b), y(b), 1.4],
        [x(a), y(a), 1.4]
      ],
      [-(a + b) * 0.4, -1, 0],
      c
    );
    k.poly(
      [
        [x(a), y(a), 1.4],
        [x(b), y(b), 1.4],
        [x(b), y(b) + 0.4, 1.4],
        [x(a), y(a) + 0.4, 1.4]
      ],
      [0, 0, 1],
      col('white')
    );
    if (i % 2 == 0) for (const z of [-1.2, 1]) k.rod([x(a), y(a), z], [a > 0 ? 0.62 : -0.62, 1.4, 0.05], 0.022, 'white', 3);
  }
  for (const s of [-1, 1]) {
    const y = 4.9,
      x = s * 4.4;
    k.poly(
      [
        [x, y - 0.1, -1.5],
        [x, y, 1.4],
        [x, y + 0.4, 1.4],
        [x, y + 0.05, -1.5]
      ],
      [s, 0, 0],
      col('hot')
    );
  }
};
GAMES.jump = {
  n: 'Sky jump',
  stick: 1,
  fire: ['down', 'Jump'],
  acts: ['view'],
  tip: [
    'Press Space to jump. Steer with the arrow keys through the rings, then Space again for the parachute.',
    'Tap Jump. Steer with the stick through the rings, then tap for the parachute.'
  ],
  ACTS: {
    view: [
      'eye',
      'Other view',
      (b, r) => {
        r.fpv = !r.fpv;
      }
    ]
  },
  start(r) {
    const A = hasLand().A;
    r.goal = new THREE.Vector3(A.x, GY, A.z + 14);
    r.g = new THREE.Group();
    scene.add(r.g);
    r.plane = toy((k, a) => plane3(k, a, 'red'));
    r.plane.g.scale.setScalar(1.5);
    r.free = toy((k, a) => jumper(k, a));
    r.hang = toy((k, a) => jumper(k, a, 1));
    r.can = toy(k => canopy(k));
    r.g.add(r.plane.g, r.free.g, r.hang.g, r.can.g);
    r.hang.g.visible = r.can.g.visible = false;
    r.p = new THREE.Vector3(r.goal.x - 118, 236, r.goal.z);
    r.v = new THREE.Vector3(20, 0, 0);
    r.ph = 0;
    r.yaw = 0;
    r.rings = [];
    r.hit = 0;
    r.gy = 0;
    r.gp = 0;
    r.open = 0;
    const lines = new THREE.InstancedMesh(
      white(k => k.box(0.05, 2.4, 0.05, 0, -1.2, 0, '#ffffff', 0.01)),
      new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.4 }),
      46
    );
    lines.frustumCulled = false;
    r.wind = Array.from({ length: 46 }, () => [random() * 24 - 12, random() * 30 - 15, random() * 24 - 12]);
    r.lines = lines;
    r.g.add(lines);
    lines.visible = false;
  },
  fireDown(r) {
    if (r.ph == 0) this.leap(r);
    else if (r.ph == 1) this.pull(r);
  },
  tap(r) {
    if (r.ph < 2) this.fireDown(r);
  },
  press() {},
  leap(r) {
    r.ph = 1;
    r.v.set(9, 2, 0);
    r.p.y -= 2;
    sfx.whoosh();
    fireLabel(['up', 'Parachute']);
    r.lines.visible = true;
    let x = r.p.x + 6,
      z = r.p.z,
      y = r.p.y - 24;
    for (let i = 0; i < 9; i++) {
      x += clamp((r.goal.x - x) * 0.22, -8, 8) + (random() - 0.5) * 11;
      z += clamp((r.goal.z - z) * 0.22, -8, 8) + (random() - 0.5) * 11;
      const g = hoop(5.4, RAINBOW[i % 6]);
      g.position.set(x, y, z);
      g.rotation.x = PI / 2;
      r.g.add(g);
      r.rings.push({ g, x, y, z });
      y -= 18.5;
    }
  },
  pull(r) {
    if (r.ph != 1) return;
    if (r.p.y > 175) return tell('Too high for the parachute. Fly through the rings first.');
    r.ph = 2;
    r.bonus = clamp(round((100 - r.p.y) * 1.2), 0, 70);
    r.score += r.bonus;
    r.hang.g.visible = r.can.g.visible = true;
    r.free.g.visible = false;
    r.lines.visible = false;
    r.yaw = atan2(-(r.goal.x - r.p.x), -(r.goal.z - r.p.z));
    r.cy = null;
    turned.gy = turned.yaw = 0;
    sfx.hiss(300, 1400, 0, 0.5, 0.9, 0.7);
    sfx.tone(90, 60, 0.1, 0.3, 0.3, 'sine');
    $('#fire').hidden = true;
    tell('Steer to the red and white target');
  },
  step(r, dt) {
    const p = r.p,
      v = r.v,
      q = inPut(r);
    r.plane.tick(dt);
    if (r.ph == 0) {
      p.addScaledVector(v, dt);
      r.plane.g.position.copy(p);
      r.plane.g.rotation.set(0, PI / 2, sin(clock) * 0.03);
      r.free.g.position.set(p.x - 1, p.y + 2.2, p.z + 1.9);
      r.free.g.rotation.set(-1.1, 0, 0);
      if (p.x > r.goal.x + 40) this.leap(r);
      if ((r.hum = (r.hum || 0) - dt) < 0) {
        r.hum = 0.18;
        sfx.tone(92, 90, 0, 0.22, 0.06, 'sawtooth', 0.05);
      }
      return;
    }
    r.plane.g.position.x += 26 * dt;
    r.plane.g.position.y += 3 * dt;
    r.plane.g.visible = r.ph == 1 && r.plane.g.position.distanceTo(p) < 170;
    const s = sin(turned.yaw),
      c = cos(turned.yaw);
    if (r.ph == 1) {
      const fx = (q.x * c - q.y * s) * 17,
        fz = (-q.x * s - q.y * c) * 17,
        vy = q.f || held.fire ? -37 : -25;
      v.x = lerp(v.x, fx, ease(dt, 2.4));
      v.z = lerp(v.z, fz, ease(dt, 2.4));
      v.y = lerp(v.y, vy, ease(dt, 1.1));
      const was = p.y;
      p.addScaledVector(v, dt);
      r.free.tick(dt);
      const g = r.free.g;
      g.position.copy(p);
      g.rotation.set(clamp(-v.z * 0.018, -0.4, 0.4), turned.yaw + PI, clamp(-v.x * 0.025, -0.5, 0.5));
      for (const h of r.rings) {
        h.g.rotation.z += dt * 0.8;
        if (!h.done && was >= h.y && p.y < h.y) {
          h.done = 1;
          if (hypot(p.x - h.x, p.z - h.z) < 5.6) {
            r.hit++;
            r.score += 30;
            sfx.note2(min(9, r.hit), 0);
            burst(h.x, h.y, h.z, 16, 8, 6);
            tell('Ring ' + r.hit + '!');
            h.g.visible = false;
          } else hoopTone(h.g, 0);
        }
      }
      const m = new THREE.Matrix4();
      r.wind.forEach((w, i) => {
        w[1] += -v.y * dt;
        if (w[1] > 15) {
          w[1] = -15;
          w[0] = random() * 24 - 12;
          w[2] = random() * 24 - 12;
        }
        m.makeTranslation(p.x + w[0], p.y + w[1], p.z + w[2]);
        r.lines.setMatrixAt(i, m);
      });
      r.lines.instanceMatrix.needsUpdate = true;
      if ((r.hum = (r.hum || 0) - dt) < 0) {
        r.hum = 0.2;
        sfx.hiss(500, 700, 0, 0.32, 0.3, 0.6);
      }
      if (p.y < 105 && !r.said) {
        r.said = 1;
        tell('Open the parachute!');
      }
      if (p.y < 42) this.pull(r);
      return;
    }
    if (r.ph == 2) {
      r.open = min(1, r.open + dt * 1.5);
      r.yaw -= q.x * dt * 1.25;
      r.tilt = lerp(r.tilt || 0, q.x * 0.42, ease(dt, 3));
      const go = 8 + q.y * 4.5,
        fx = -sin(r.yaw) * go,
        fz = -cos(r.yaw) * go,
        k = ease(dt, 1.8);
      v.x = lerp(v.x, fx, k);
      v.z = lerp(v.z, fz, k);
      v.y = lerp(v.y, -6.4 - max(0, q.y) * 3 + max(0, -q.y) * 1.8, ease(dt, 2.6));
      p.addScaledVector(v, dt);
      r.moving = true;
      const e = smooth(r.open),
        g = r.hang.g,
        u = r.can.g;
      g.position.copy(p);
      g.rotation.set(sin(clock * 1.4) * 0.06, r.yaw + PI, r.tilt);
      u.position.copy(p);
      u.rotation.copy(g.rotation);
      u.scale.set(max(0.05, e), 0.4 + e * 0.6, max(0.1, e));
      r.hang.tick(dt);
      const gr = max(GY, topAt(p.x, p.z));
      if (p.y - 1.9 <= gr) {
        p.y = gr + 1.9;
        r.ph = 3;
        r.t3 = 0;
        v.set(0, 0, 0);
        const d = hypot(p.x - r.goal.x, p.z - r.goal.z),
          pts = d < 1.6 ? 300 : d < 4 ? 220 : d < 6.5 ? 160 : d < 9 ? 120 : d < 11.4 ? 90 : d < 25 ? 40 : 15;
        r.score += pts;
        r.d = d;
        sfx.cheer();
        sfx.pop();
        burst(p.x, p.y, p.z, 40, 11, 5);
        tell(d < 1.6 ? 'Bullseye!' : d < 11.4 ? 'On the target!' : round(d) + ' m from the middle');
      }
      return;
    }
    r.t3 += dt;
    const e = min(1, r.t3 * 1.1),
      u = r.can.g;
    u.position.set(p.x + sin(r.yaw) * e * 5, p.y - e * 1.6, p.z + cos(r.yaw) * e * 5);
    u.rotation.x = -e * 1.4;
    u.scale.set(1, max(0.08, 1 - e * 0.9), 1);
    r.hang.g.position.y = p.y + abs(sin(r.t3 * 7)) * 0.5 * max(0, 2 - r.t3);
    r.hang.tick(dt);
    r.moving = false;
    if (r.t3 > 2 && !r.done)
      showResult({
        k: 'jump',
        n: r.score,
        title: r.d < 4 ? 'Perfect landing!' : r.d < 11.4 ? 'Great jump!' : 'Safe on the ground',
        stars: starsFor(r.score, 120, 280, 430),
        lines: ['Rings ' + r.hit + ' of 9', round(r.d * 10) / 10 + ' m from the middle', r.score + ' points']
      });
  },
  pose(r, o, dt, tall) {
    easeLook(dt);
    const p = r.p,
      y = turned.yaw,
      s = sin(y),
      c = cos(y);
    o.fov = tall ? 78 : 64;
    if (r.ph == 0) {
      const a = 2.5 + turned.yaw;
      _g1.set(p.x + sin(a) * 15, p.y + 5 - turned.pitch * 8, p.z - cos(a) * -15);
      _g2.set(p.x, p.y, p.z + 1);
      gaze(o, _g1, _g2);
      return;
    }
    if (r.fpv && r.ph < 3) {
      lookFree(o, _g1.set(p.x, p.y + 0.5, p.z), o.fov + 8);
      if (r.ph == 1) o.q.copy(RY.setFromAxisAngle(UP, y)).multiply(RX.setFromAxisAngle(AX, clamp(turned.pitch - 0.95, -1.5, 0.6)));
      else o.q.copy(RY.setFromAxisAngle(UP, r.yaw + y)).multiply(RX.setFromAxisAngle(AX, clamp(turned.pitch - 0.35, -1.5, 1)));
      r.free.g.visible = r.hang.g.visible = false;
      return;
    }
    if (r.ph == 1) r.free.g.visible = true;
    else r.hang.g.visible = true;
    if (r.ph == 1) {
      _g1.set(p.x + s * 8.5, p.y + 10.5 - turned.pitch * 4, p.z + c * 8.5);
      r.cp = r.cp || _g1.clone();
      r.cp.lerp(_g1, ease(dt, 9));
      r.cp.y = _g1.y;
      _g2.set(p.x - s * 4, p.y - 13, p.z - c * 4);
      gaze(o, r.cp, _g2);
      o.fov += min(12, -r.v.y * 0.35);
    } else chase(r, o, dt, _g3.set(p.x, p.y + (r.ph == 2 ? 1.2 : 0.4), p.z), r.yaw, r.ph == 2 ? 17 : 9, 2.4, r.ph == 2 ? 9 : 2, 3.4, 60);
  },
  hud(r) {
    return {
      v: r.ph ? r.v.length() : 20,
      s:
        [
          'Jump when you are ready',
          'Height ' + round(r.p.y) + ' m · Rings ' + r.hit + ' of 9',
          'Height ' + max(0, round(r.p.y - 1)) + ' m · Target ' + round(hypot(r.p.x - r.goal.x, r.p.z - r.goal.z)) + ' m',
          ''
        ][r.ph] + (r.score ? ' · ' + r.score + ' points' : '')
    };
  },
  end() {}
};

/* ----- Fly a plane ----- */
GAMES.plane = {
  n: 'Plane',
  pad: ['Up', 'Down', 'Left', 'Right'],
  fire: ['boost', 'Turbo'],
  acts: ['loop3', 'smoke3', 'view'],
  tip: [
    'Arrow keys fly the plane: up, down, left and right. Hold Space for turbo. Enter is AUTO.',
    'The arrows fly the plane. Hold Turbo to go faster. AUTO flies by itself.'
  ],
  ACTS: {
    loop3: [
      'spin',
      'Loop',
      (b, r) => {
        if (!r.loop) {
          r.loop = 0.001;
          sfx.whoosh();
        }
      }
    ],
    smoke3: [
      'wand',
      'Smoke',
      (b, r) => {
        r.smoke = !r.smoke;
        b.setAttribute('aria-pressed', r.smoke);
      }
    ],
    view: [
      'eye',
      'Other view',
      (b, r) => {
        r.fpv = !r.fpv;
      }
    ]
  },
  start(r) {
    hasLand();
    const X = W * R,
      Z = H * R;
    r.g = new THREE.Group();
    scene.add(r.g);
    r.toy = toy((k, a) => plane3(k, a, 'red'));
    r.g.add(r.toy.g);
    r.p = new THREE.Vector3(out.A.x - 60, 9, out.A.z - 20);
    r.yaw = -PI / 2;
    r.pitch = 0;
    r.roll = 0;
    r.v = 22;
    r.smoke = true;
    r.gy = r.gp = 0;
    r.moving = true;
    const P = [
      [X * 0.55, 20, Z + 40],
      [X + 45, 26, Z * 0.4],
      [out.L.x, 14, 0],
      [X + 40, 30, -Z * 0.9],
      [X * 0.35, 40, -Z - 25],
      [-X * 0.1, 44, -Z * 0.2],
      [-X * 0.55, 34, -Z - 40],
      [-X - 40, 22, -Z * 0.5],
      [out.T.x, 13, 0],
      [-X - 30, 24, Z * 0.7],
      [-X * 0.3, 30, Z * 0.2],
      [out.A.x, 16, out.A.z]
    ];
    r.rings = P.map(([x, y, z], i) => {
      const g = hoop(7, i % 2 ? 'orange' : 'yellow');
      y = max(y, topAt(x, z) + 10);
      g.position.set(x, y, z);
      r.g.add(g);
      return { g, x, y, z };
    });
    r.rings.forEach((h, i) => {
      const a = i ? r.rings[i - 1] : r.p,
        b = r.rings[i + 1] || h;
      h.g.rotation.y = atan2(b.x - a.x, b.z - a.z);
    });
    r.n = 0;
    r.arrow = pointer3();
    r.g.add(r.arrow);
  },
  fireDown() {},
  step(r, dt) {
    const q = inPut(r),
      p = r.p,
      h = r.rings[r.n];
    let x = q.x,
      y = q.y;
    if (r.auto && h) {
      const e0 = atan2(-(h.x - p.x), -(h.z - p.z)) - r.yaw,
        e = e0 - round(e0 / 2 / PI) * 2 * PI,
        d0 = hypot(h.x - p.x, h.z - p.z);
      if (abs(e) > 0.6 && d0 < 44) r.away = 1;
      else if (d0 > 66) r.away = 0;
      x = r.away ? 0 : clamp(-e * 2, -1, 1);
      y = clamp(((h.y - p.y) / max(9, d0)) * 2.4 - r.pitch * 0.8, -1, 1);
    }
    const turbo = q.f || held.fire || held.rise;
    r.v = lerp(r.v, turbo ? 40 : 23, ease(dt, 1.2));
    r.roll = lerp(r.roll, x * 1.05, ease(dt, 3.4));
    r.yaw -= r.roll * dt * 1.15;
    r.pitch = lerp(r.pitch, y * 0.62, ease(dt, 2.6));
    if (r.loop) {
      r.loop += dt * 3.4;
      if (r.loop > 2 * PI) r.loop = 0;
    }
    const c = cos(r.pitch);
    p.x -= sin(r.yaw) * c * r.v * dt;
    p.z -= cos(r.yaw) * c * r.v * dt;
    p.y += sin(r.pitch) * r.v * dt + (r.loop ? sin(r.loop) * 14 * dt : 0);
    const low = max(GY, topAt(p.x, p.z)) + 2.4;
    if (p.y < low) {
      p.y += (low - p.y) * ease(dt, 9);
      r.pitch = max(r.pitch, 0.12);
    }
    p.y = min(p.y, 105);
    const lim = 340;
    if (hypot(p.x, p.z) > lim) {
      const e0 = atan2(p.x, p.z) - r.yaw,
        e = e0 - round(e0 / 2 / PI) * 2 * PI;
      r.yaw += e * dt * 1.6;
    }
    const g = r.toy.g;
    g.position.copy(p);
    g.rotation.set(-r.pitch - (r.loop || 0), r.yaw + PI, r.roll);
    r.toy.tick(dt);
    if (r.smoke && (r.puff = (r.puff || 0) - dt) < 0) {
      r.puff = 0.05;
      puffs.add(
        p.x + sin(r.yaw) * 3,
        p.y + 0.8,
        p.z + cos(r.yaw) * 3,
        0,
        0.3,
        0,
        0.5,
        2.4,
        turbo ? RAINBOW[(r.hue = (r.hue || 0) + 1) % 6] : 'white',
        { drag: 0.4 }
      );
    }
    if ((r.hum = (r.hum || 0) - dt) < 0) {
      r.hum = 0.15;
      sfx.tone(80 + r.v * 2.4, 80 + r.v * 2.4, 0, 0.19, 0.06, 'sawtooth', 0.04);
    }
    r.rings.forEach((q, i) => {
      q.g.visible = i >= r.n;
      const s = i == r.n ? 1 + sin(clock * 5) * 0.05 : 0.8;
      q.g.scale.setScalar(s);
    });
    if (h) {
      aimPointer(r.arrow, p, _g2.set(h.x, h.y, h.z), 4.2);
      if (hypot(p.x - h.x, p.y + 0.9 - h.y, p.z - h.z) < 7.6) {
        r.n++;
        sfx.note2(r.n % 10, 0);
        burst(h.x, h.y, h.z, 26, 9, 8);
        tell(r.n < r.rings.length ? 'Ring ' + r.n + ' of ' + r.rings.length : 'All rings!');
        if (r.n == r.rings.length) {
          r.arrow.visible = false;
          const T1 = round(clock - r.t0);
          setTimeout(() => {
            if (ride == r)
              showResult({
                k: 'plane',
                n: max(1, 300 - T1),
                title: 'Top pilot!',
                stars: starsFor(300 - T1, 1, 190, 225),
                lines: ['12 rings in ' + T1 + ' seconds'],
                unit: ' points'
              });
          }, 700);
        }
      }
    }
  },
  pose(r, o, dt) {
    const p = r.p;
    if (r.fpv) {
      easeLook(dt);
      o.p.set(p.x - sin(r.yaw) * 0.4, p.y + 2.35, p.z - cos(r.yaw) * 0.4);
      o.q
        .copy(RY.setFromAxisAngle(UP, r.yaw + turned.yaw))
        .multiply(RX.setFromAxisAngle(AX, r.pitch * 0.8 + turned.pitch))
        .multiply(_qa.setFromAxisAngle(AZ, -r.roll * 0.55));
      o.fov = vw < vh ? 82 : 70;
      return;
    }
    chase(r, o, dt, p, r.yaw, 13, 3.6, 8, 3.4, 62);
    o.q.multiply(_qa.setFromAxisAngle(AZ, -r.roll * 0.18));
    o.fov += (r.v - 23) * 0.5;
  },
  hud(r) {
    return {
      v: r.v,
      s:
        'Ring ' +
        min(r.n + 1, r.rings.length) +
        ' of ' +
        r.rings.length +
        ' · Height ' +
        max(0, round(r.p.y - GY)) +
        ' m · ' +
        round(clock - r.t0) +
        ' s'
    };
  },
  end() {}
};

/* ----- Drive a jeep ----- */
const jeep = (k, a, c = 'orange') => {
  k.box(2.1, 0.5, 3.7, 0, 0.62, 0, c, 0.14, 1);
  k.box(2, 0.5, 1.25, 0, 1.08, 1.15, c, 0.16);
  k.box(2.05, 0.62, 0.3, 0, 1.05, -1.7, c, 0.1);
  for (const s of [-1, 1]) k.box(0.16, 0.5, 1.9, s * 0.97, 1.08, -0.45, c, 0.06);
  k.box(1.7, 0.24, 0.7, 0, 1.1, -0.35, INK, 0.08);
  k.box(1.7, 0.7, 0.2, 0, 1.2, -0.75, INK, 0.08);
  k.at(
    0,
    1.55,
    0.5,
    () => {
      k.on('g', () => k.box(1.85, 0.75, 0.06, 0, 0, 0, '#bfeaff', 0.02));
      for (const s of [-1, 1]) k.rod([s * 0.95, 0, 0], [s * 0.95, 0.8, 0], 0.06, 'white', 5);
      k.rod([-0.95, 0.8, 0], [0.95, 0.8, 0], 0.06, 'white', 5);
    },
    0,
    -0.25
  );
  k.pipe(
    [
      [-0.95, 1.1, -1.3],
      [-0.95, 2.55, -1.2],
      [0.95, 2.55, -1.2],
      [0.95, 1.1, -1.3]
    ],
    0.1,
    'white',
    6
  );
  k.at(0, 1.1, -2, () => {
    k.tube(0.55, 0.3, 0, 0, -0.1, INK_, { n: 16 });
    k.tube(0.26, 0.1, 0, 0, -0.2, 'steel', { n: 12 });
  });
  k.box(2.2, 0.26, 0.3, 0, 0.62, 1.9, 'steel', 0.06, 1);
  for (const s of [-1, 1]) k.on('b', () => k.at(s * 0.7, 1.2, 1.8, () => k.tube(0.22, 0.1, 0, 0, 0, '#fff0b8', { n: 12, b: 0.02 })));
  for (let i = -2; i <= 2; i++) k.box(0.1, 0.36, 0.08, i * 0.19, 1.02, 1.78, INK, 0.01);
  person2(k, -0.45, 1.1, -0.3, 2, 0, 0.95);
  person2(k, 0.5, 1.1, -0.35, 6, 0, 0.85);
  a.wheels = [];
  for (const s of [-1, 1])
    for (const z of [-1.2, 1.2])
      a.wheels.push(
        a.move(
          s * 1.08,
          0.52,
          z,
          g =>
            g.at(
              0,
              0,
              0,
              () => {
                g.lathe(
                  [
                    [0, -0.21],
                    [0.46, -0.21],
                    [0.54, -0.13],
                    [0.54, 0.13],
                    [0.46, 0.21],
                    [0, 0.21]
                  ],
                  '#23252f',
                  16
                );
                g.lathe(
                  [
                    [0, -0.24],
                    [0.28, -0.23],
                    [0.28, 0.23],
                    [0, 0.24]
                  ],
                  'white',
                  10
                );
                for (let i = 0; i < 8; i++) g.at(0, -0.18, 0, () => g.box(0.12, 0.36, 0.12, 0, 0, 0.5, '#23252f', 0.02), (i * PI) / 4);
              },
              0,
              0,
              PI / 2
            ),
          () => {}
        )
      );
};
GAMES.car = {
  n: 'Jeep',
  pad: ['Go', 'Brake', 'Left', 'Right', 0],
  acts: ['honk', 'hop', 'view'],
  tip: [
    'Arrow keys drive the jeep. Space jumps, H is the horn. Collect the stars, also on the board.',
    'The arrows drive the jeep. Collect the stars, also on the board.'
  ],
  ACTS: {
    honk: ['horn', 'Horn', () => sfx.beep()],
    hop: [
      'jump',
      'Jump',
      (b, r) => {
        if (r.p.y - r.y0 < 0.3) {
          r.vy = 11;
          sfx.boing();
        }
      }
    ],
    view: [
      'eye',
      'Other view',
      (b, r) => {
        r.fpv = !r.fpv;
      }
    ]
  },
  start(r) {
    hasLand();
    const T = out.T,
      X = W * R,
      Z = H * R;
    r.g = new THREE.Group();
    scene.add(r.g);
    r.toy = toy((k, a) => jeep(k, a));
    r.g.add(r.toy.g);
    r.p = new THREE.Vector3(T.x - 9, GY, T.z + T.rz);
    r.yaw = -PI / 2;
    r.v = r.vy = 0;
    r.gy = r.gp = 0;
    r.y0 = GY;
    const P = [
      [T.x + T.rx * 0.7, T.z + T.rz * 0.714],
      [T.x + T.rx, T.z],
      [T.x + T.rx * 0.5, T.z - T.rz * 0.866],
      [T.x - T.rx * 0.87, T.z - T.rz * 0.5],
      [T.x, T.z + 8],
      [-X * 0.6, -Z - 9],
      [0, out.F.z + 14],
      [out.F.x + 26, out.F.z + 20],
      [X + 14, -Z * 0.5],
      [X + 14, Z * 0.6],
      [out.A.x + 40, out.A.z - 20],
      [out.A.x, out.A.z + 14],
      [out.A.x - 50, out.A.z - 20],
      [-X - 9, Z * 0.8]
    ];
    const free = cells
        .map((c, i) => i)
        .filter(i => !cells[i].g && !cells[i].t && (!cells[i].o || ['road', 'flowers', 'pond'].includes(cells[i].o))),
      rr = rng(7);
    for (let i = 0; i < 4 && free.length; i++) {
      const j = free[(rr() * free.length) | 0];
      P.push([cx(j), cz(j)]);
    }
    r.S = P.map(([x, z]) => {
      const g = toy(k =>
          k.on('b', () =>
            k.ext(
              shape.star.map(p => [p[0] * 4.4, p[1] * 4.4]),
              0.5,
              0,
              0,
              0,
              'yellow'
            )
          )
        ).g,
        y = max(GY, topAt(x, z)) + 1.9;
      g.position.set(x, y, z);
      r.g.add(g);
      return { g, x, y, z };
    });
    r.n = 0;
    r.arrow = pointer3();
    r.g.add(r.arrow);
  },
  step(r, dt) {
    const q = inPut(r),
      p = r.p,
      y = r.yaw,
      wet = inLake(p.x, p.z, -1) || cells[at(floor(p.x / S + W / 2), floor(p.z / S + H / 2))]?.g == 4,
      top = wet ? 8 : 24;
    const go = q.y > 0 ? (r.v < 0 ? 40 : 15 * (1 - r.v / top)) : q.y < 0 ? (r.v > 0 ? -38 : r.v > -8 ? -10 : 0) : -r.v * 0.9;
    r.v = clamp(r.v + go * dt, -8, 30);
    if (abs(r.v) < 0.15 && !q.y) r.v = 0;
    r.st = lerp(r.st || 0, q.x, ease(dt, 6));
    r.yaw -= r.st * dt * 2.1 * clamp(r.v / 7, -1, 1) * (1 - abs(r.v) * 0.012);
    let x = p.x - sin(r.yaw) * r.v * dt,
      z = p.z - cos(r.yaw) * r.v * dt;
    const g0 = groundAll(x, z, p.y),
      step2 = g0 - p.y;
    if (step2 > 1.7) {
      r.v *= -0.35;
      sfx.hiss(500, 200, 0, 0.15, 0.5, 1);
      x = p.x;
      z = p.z;
    }
    const i = at(floor(x / S + W / 2), floor(z / S + H / 2)),
      c = cells[i];
    if (c && c.o && !THINGS[c.o].deep && (TALLNESS[c.o] || 0) >= 3.3 && !['tea', 'palm', 'cactus', 'lolly'].includes(c.o)) {
      const lx = x - cx(i),
        lz = z - cz(i),
        l = hypot(lx, lz);
      if (l < 4.4) {
        x = cx(i) + (lx / (l || 1)) * 4.4;
        z = cz(i) + (lz / (l || 1)) * 4.4;
        r.v *= 1 - 3 * dt;
      }
    }
    for (const t of trains)
      if (t.path.length)
        for (let j = 0; j <= t.show; j++) {
          const g = t.cars[j].g.position;
          if (abs(g.y - p.y) < 3 && hypot(g.x - x, g.z - z) < 3.4) {
            const l = hypot(x - g.x, z - g.z) || 1;
            x = g.x + ((x - g.x) / l) * 3.5;
            z = g.z + ((z - g.z) / l) * 3.5;
            r.v *= 0.5;
            if (!r.bang || clock - r.bang > 1) {
              r.bang = clock;
              t.toot();
              sfx.pop();
            }
          }
        }
    p.x = x;
    p.z = z;
    if (offTrees(p, 1.3)) {
      if (abs(r.v) > 6 && (!r.bang || clock - r.bang > 0.6)) {
        r.bang = clock;
        sfx.hiss(500, 200, 0, 0.12, 0.5, 1);
        for (let n = 0; n < 6; n++) chips.add(p.x, 3, p.z, (random() - 0.5) * 5, 3, (random() - 0.5) * 5, 0.6, 1.4, 'green', { g: 8 });
      }
      r.v *= 1 - 4 * dt;
    }
    const E = 330;
    p.x = clamp(p.x, -E, E);
    p.z = clamp(p.z, -E, E);
    const h = q => groundAll(p.x - sin(r.yaw + q) * 1.7, p.z - cos(r.yaw + q) * 1.7, p.y),
      gr = max(groundAll(p.x, p.z, p.y), GY);
    r.y0 = gr;
    r.vy -= 26 * dt;
    p.y += r.vy * dt;
    if (p.y <= gr) {
      if (r.vy < -9) sfx.hiss(400, 160, 0, 0.16, 0.5, 1);
      p.y = gr - p.y > 0.35 ? lerp(p.y, gr, ease(dt, 16)) : gr;
      r.vy = max(r.vy, 0);
    }
    const flat = p.y - gr < 0.4,
      pi2 = flat ? atan2(h(PI) - h(0), 3.4) : r.pi || 0,
      ro = flat ? atan2(h(PI / 2) - h(-PI / 2), 3.4) : r.ro || 0;
    r.pi = lerp(r.pi || 0, clamp(pi2, -0.6, 0.6), ease(dt, 7));
    r.ro = lerp(r.ro || 0, clamp(ro, -0.5, 0.5), ease(dt, 7));
    const g = r.toy.g;
    g.position.set(p.x, p.y + abs(sin(clock * 21)) * 0.025 * min(1, abs(r.v) / 8), p.z);
    g.rotation.set(r.pi, r.yaw + PI, r.ro + r.st * clamp(r.v, -9, 14) * 0.012);
    r.sp = (r.sp || 0) + (r.v * dt) / 0.54;
    r.toy.a.wheels.forEach((w, n) => {
      w.rotation.order = 'YXZ';
      w.rotation.y = n % 2 ? -r.st * 0.45 : 0;
      w.rotation.x = r.sp;
    });
    r.moving = abs(r.v) > 1.5;
    if (wet && abs(r.v) > 1 && random() < dt * 26)
      puffs.add(
        p.x + (random() - 0.5) * 2,
        p.y + 0.3,
        p.z + (random() - 0.5) * 2,
        (random() - 0.5) * 4,
        3 + random() * 2,
        (random() - 0.5) * 4,
        0.25,
        0.8,
        '#cfeeff',
        { g: 12, grow: 0 }
      );
    else if (abs(r.v) > 9 && random() < dt * 14)
      puffs.add(p.x + sin(r.yaw) * 2, p.y + 0.3, p.z + cos(r.yaw) * 2, 0, 0.8, 0, 0.3, 0.9, '#e8dcc0', { drag: 1 });
    if ((r.hum = (r.hum || 0) - dt) < 0) {
      r.hum = 0.13;
      const f = 62 + abs(r.v) * 5 + (abs(r.v) % 8) * 5;
      sfx.tone(f, f, 0, 0.16, 0.06, 'sawtooth', 0.03);
    }
    let n = null,
      nd = 1e9;
    r.S.forEach(s => {
      if (s.got) return;
      s.g.rotation.y += dt * 2.4;
      const d = hypot(s.x - p.x, s.z - p.z);
      if (d < 3.4 && abs(s.y - p.y) < 6) {
        s.got = 1;
        s.g.visible = false;
        r.n++;
        sfx.note2(r.n % 10, 0);
        burst(s.x, s.y, s.z, 16, 8, 4);
        tell('Star ' + r.n + ' of ' + r.S.length);
        return;
      }
      if (d < nd) {
        nd = d;
        n = s;
      }
    });
    r.near = n ? nd : 0;
    r.arrow.visible = !!n;
    if (n) aimPointer(r.arrow, p, _g2.set(n.x, n.y, n.z), 4.6);
    else if (!r.done) {
      const T1 = round(clock - r.t0);
      showResult({
        k: 'car',
        n: max(1, 900 - T1),
        title: 'All stars collected!',
        stars: starsFor(900 - T1, 1, 600, 720),
        lines: [r.S.length + ' stars in ' + T1 + ' seconds'],
        unit: ' points'
      });
    }
  },
  keys(r, k) {
    if (k == ' ') {
      this.ACTS.hop[2](0, r);
      return true;
    }
    if (k == 'h') {
      sfx.beep();
      return true;
    }
  },
  pose(r, o, dt) {
    if (r.fpv) {
      easeLook(dt);
      const g = r.toy.g;
      g.updateMatrixWorld();
      o.p.set(-0.02, 2.35, -0.15).applyMatrix4(g.matrixWorld);
      o.q.copy(RY.setFromAxisAngle(UP, r.yaw + turned.yaw)).multiply(RX.setFromAxisAngle(AX, turned.pitch - r.pi * 0.7));
      o.fov = vw < vh ? 82 : 70;
      return;
    }
    chase(r, o, dt, r.p, r.yaw, 9.5, 3, 5, 4.6, 60);
  },
  hud(r) {
    return {
      v: abs(r.v),
      s: 'Stars ' + r.n + ' of ' + r.S.length + (r.near ? ' · next one ' + round(r.near) + ' m' : '') + ' · ' + round(clock - r.t0) + ' s'
    };
  },
  end() {}
};
