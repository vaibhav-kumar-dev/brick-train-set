/* ----- Coins: every game earns some, and the aquarium and the merging yard spend them ----- */
let purse = null;
const coins = () => (purse == null ? (purse = max(0, store.get('coins') | 0) || 40) : purse),
  pay = n => {
    purse = max(0, coins() + round(n));
    clearTimeout(pay.t);
    pay.t = setTimeout(() => store.set('coins', purse), 400);
    return purse;
  };
const short = n => (n < 1000 ? String(round(n)) : n < 1e6 ? (n / 1000).toFixed(n < 1e4 ? 1 : 0) + 'k' : (n / 1e6).toFixed(1) + 'M');
// where a ray from the finger meets the height y
const onPlane = (x, y, h, cam2 = camera) => {
  ndc.set((x / vw) * 2 - 1, 1 - (y / vh) * 2);
  caster.setFromCamera(ndc, cam2);
  const o = caster.ray.origin,
    d = caster.ray.direction,
    t = (h - o.y) / d.y;
  return t > 0 && t < 900 ? _g3.copy(o).addScaledVector(d, t) : null;
};
// things held in the hands: placed in front of the eye
const inHand = (g, x, y, z, rx = 0, ry = 0, rz = 0) => {
  g.position.set(x, y, z).applyQuaternion(pose.q).add(pose.p);
  g.quaternion.copy(pose.q).multiply(_qa.setFromEuler(_e.set(rx, ry, rz, 'YXZ')));
};

/* ----- Fishing ----- */
const WATERY = -0.32;
GAMES.fishing = {
  n: 'Fishing',
  fire: ['down', 'Cast'],
  unit: 'coins',
  raw: 1,
  acts: ['album'],
  tip: [
    'Click the water to cast there. When the float goes under, press Space. Then hold Space to reel in, but not too hard.',
    'Tap the water to cast there. When the float goes under, tap Hook. Then hold Reel, but not too hard.'
  ],
  ACTS: {
    album: [
      'wand',
      'My fish',
      (b, r) => {
        const A = store.get('fish') || {},
          k = Object.keys(A);
        tell(
          k.length
            ? 'You have caught ' +
                k.length +
                ' of ' +
                Object.keys(FISHES).length +
                ' kinds: ' +
                k
                  .map(i => (FISHES[i] ? FISHES[i].n : ''))
                  .filter(Boolean)
                  .slice(-4)
                  .join(', ')
            : 'No fish yet. Cast your line!'
        );
      }
    ]
  },
  start(r) {
    const L = hasLand().L;
    r.g = new THREE.Group();
    scene.add(r.g);
    r.p = new THREE.Vector3(L.x - L.rx + 27.2, GY + 2.45, L.z);
    r.gy = -PI / 2;
    r.gp = -0.16;
    r.ph = 0;
    r.bag = [];
    r.pull = 0;
    r.far = 0;
    const rod = (r.rod = new THREE.Group());
    let at2 = rod;
    r.joints = [];
    for (let i = 0; i < 7; i++) {
      const g = new THREE.Group(),
        l = 0.44,
        k = new Kit();
      k.rod([0, 0, 0], [0, l, 0], 0.032 - i * 0.0035, i ? (i % 2 ? '#8a5a33' : '#a9743f') : INK, 7);
      if (i) k.at(0, 0.02, -0.03, () => k.ring(0.03, 0.008, 0, 0, 0, 'gold', { n: 8, m: 4 }), 0, PI / 2);
      if (!i) {
        k.at(0.07, 0.22, 0, () => k.tube(0.1, 0.09, 0, 0, -0.04, 'red', { n: 14, b: 0.02 }), PI / 2);
        k.rod([0, -0.3, 0], [0, 0.1, 0], 0.05, INK, 8);
        k.ball(0.085, 0, 0.02, 0.03, 'skin', 9);
        k.ball(0.08, 0.02, -0.22, 0.03, 'skin', 9);
        k.rod([0.02, -0.22, 0.03], [0.2, -0.7, 0.5], 0.09, 'orange', 8);
      }
      const m = k.mesh(false);
      while (m.children.length) g.add(m.children[0]);
      if (i) g.position.y = l;
      at2.add(g);
      at2 = g;
      r.joints.push(g);
    }
    r.tip = new THREE.Object3D();
    r.tip.position.y = 0.44;
    at2.add(r.tip);
    r.g.add(rod);
    r.bob = toy(k => {
      k.ball(0.2, 0, 0, 0, 'red', 12);
      k.blob(0.2, 0.12, 0.2, 0, -0.08, 0, 'white', { n: 12, m: 6 });
      k.rod([0, 0.15, 0], [0, 0.42, 0], 0.03, 'white', 5);
    }).g;
    r.bob.visible = false;
    r.g.add(r.bob);
    r.line = new THREE.Line(
      new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(54), 3)),
      new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.8 })
    );
    r.line.frustumCulled = false;
    r.g.add(r.line);
    r.mark = toy(k =>
      k.on('b', () => {
        k.box(0.34, 1.1, 0.3, 0, 0.6, 0, 'red', 0.08);
        k.ball(0.24, 0, 0.1, 0, 'red', 10);
      })
    ).g;
    r.mark.visible = false;
    r.g.add(r.mark);
    r.sh = Array.from({ length: 8 }, (_, i) => {
      const g = toy(k =>
        k.on('g', () => {
          k.blob(0.35, 0.02, 0.8, 0, 0, 0, '#06243f', { n: 12, m: 4 });
          k.blob(0.3, 0.02, 0.22, 0, 0, -0.9, '#06243f', { n: 8, m: 4 });
        })
      ).g;
      r.g.add(g);
      return { g, a: i * 2.1, x: L.x - 6 + cos(i * 2.4) * 16, z: L.z + sin(i * 2.4) * 17, s: 0.7 + (i % 3) * 0.4 };
    });
    r.b = new THREE.Vector3();
    r.from = new THREE.Vector3();
  },
  // throw the float to x, z
  cast(r, x, z) {
    const L = out.L,
      dx = x - r.p.x,
      dz = z - r.p.z,
      d = hypot(dx, dz),
      q = clamp(d, 5.5, 34) / (d || 1);
    x = r.p.x + dx * q;
    z = r.p.z + dz * q;
    for (let i = 0; i < 30 && !inLake(x, z, -2.5); i++) {
      x = lerp(x, L.x, 0.1);
      z = lerp(z, L.z, 0.1);
    }
    if (abs(z - L.z) < 4.4 && x < r.p.x + 2.6) return tell('Cast out over the water, not on the pier');
    r.to = new THREE.Vector3(x, WATERY, z);
    r.far = hypot(x - r.p.x, z - r.p.z);
    r.ph = 2;
    r.ti = 0;
    r.swing = 1;
    r.tip.getWorldPosition(r.from);
    r.bob.visible = true;
    sfx.hiss(900, 2600, 0, 0.4, 0.5, 1.4);
    fireLabel(['up', 'Reel in']);
  },
  tap(r, x, y) {
    if (r.ph == 0) {
      const q = onPlane(x, y, WATERY);
      if (q) this.cast(r, q.x, q.z);
      else tell('Tap the water');
    } else if (r.ph == 4) this.hook(r);
  },
  fireDown(r) {
    if (r.done) return;
    if (r.ph == 0) {
      r.ph = 1;
      r.ti = 0;
      fireLabel(['down', 'Let go']);
    } else if (r.ph == 4) this.hook(r);
    else if (r.ph == 3) {
      r.ph = 0;
      r.bob.visible = false;
      fireLabel(['down', 'Cast']);
    } else if (r.ph == 6 && r.ti > 0.8) this.keepIt(r);
  },
  fireUp(r) {
    if (r.ph == 1) {
      const d = 6 + r.pw * 27;
      this.cast(r, r.p.x - sin(turned.yaw) * d, r.p.z - cos(turned.yaw) * d);
    }
  },
  hook(r) {
    const D = r.far / 34,
      pool = Object.entries(FISHES).flatMap(([k, q]) => Array(max(0, round([0, 7, 4 + D * 2, 1 + D * 4, D * 1.8][q.rare]))).fill(k)),
      id = pool[(random() * pool.length) | 0],
      q = FISHES[id];
    r.id = id;
    r.kg = lerp(q.kg[0], q.kg[1], random() ** 1.7);
    r.hard = [0, 0.5, 0.75, 1, 1.15][q.rare];
    r.ph = 5;
    r.ti = 0;
    r.pull = 0.4;
    r.run = 0;
    r.turn = 1.2;
    r.slack = r.tight = 0;
    r.mark.visible = false;
    r.D = r.far;
    r.side = 0;
    sfx.magic();
    fireLabel(['up', 'Reel']);
    tell('Hooked! Hold Reel, and let go when the bar turns red');
    splash(r.b, 16);
  },
  lose(r, s) {
    tell(s);
    sfx.oops();
    r.ph = 0;
    r.bob.visible = false;
    r.mark.visible = false;
    r.pull = 0;
    fireLabel(['down', 'Cast']);
  },
  keepIt(r) {
    if (r.show) {
      r.g.remove(r.show.g);
      trash(r.show.g);
      r.show = null;
    }
    r.ph = 0;
    r.pull = 0;
    fireLabel(['down', 'Cast']);
    if (r.bag.length >= 5) {
      const kg = r.bag.reduce((s, q) => s + q.kg, 0);
      showResult({
        k: 'fishing',
        n: r.score,
        title: 'What a catch!',
        stars: starsFor(r.score, 30, 90, 170),
        lines: [
          '5 fish, together ' + kg.toFixed(1) + ' kg',
          r.bag.map(q => FISHES[q.id].n).join(', '),
          '+' + r.score + ' coins. They all swim in your aquarium now.'
        ]
      });
    }
  },
  step(r, dt) {
    const j = held.fire || held.rise,
      L = out.L;
    r.ti += dt;
    if (r.ph == 1) {
      r.pw = 0.5 - 0.5 * cos(r.ti * 2.3);
      if (!j && r.ti > 0.1) this.fireUp(r);
    }
    if (r.ph == 2) {
      const u = min(1, r.ti / (0.55 + r.far * 0.018));
      r.b.lerpVectors(r.from, r.to, u);
      r.b.y += sin(u * PI) * (3 + r.far * 0.16);
      if (u >= 1) {
        r.ph = 3;
        r.ti = 0;
        r.wait = 2.2 + random() * 4.5;
        r.nib = 0;
        splash(r.b, 9);
        sfx.bubble();
      }
    }
    if (r.ph == 3) {
      r.b.y = WATERY + sin(clock * 2) * 0.05 - (r.nib > 0 ? 0.13 * abs(sin(r.nib * 14)) : 0);
      r.nib = max(0, r.nib - dt);
      if (r.wait - r.ti < 1.6 && r.wait - r.ti > 1.5) {
        r.nib = 0.5;
        sfx.tone(700, 520, 0, 0.06, 0.12);
      }
      if (r.ti > r.wait) {
        r.ph = 4;
        r.ti = 0;
        r.mark.visible = true;
        splash(r.b, 12);
        sfx.horn('beep');
        fireLabel(['up', 'Hook!']);
      }
    }
    if (r.ph == 4) {
      r.b.y = WATERY - 0.35 - abs(sin(r.ti * 11)) * 0.15;
      r.mark.position.set(r.b.x, 1.1 + abs(sin(r.ti * 8)) * 0.4, r.b.z);
      r.mark.scale.setScalar(max(1, r.far / 11));
      if (r.ti > 2.1) {
        r.ph = 3;
        r.ti = 0;
        r.wait = 2 + random() * 4;
        r.mark.visible = false;
        tell('It got away. Be quicker next time!');
        fireLabel(['up', 'Reel in']);
      }
    }
    if (r.ph == 5) {
      r.turn -= dt;
      if (r.turn < 0) {
        r.run = r.run ? 0 : 1;
        r.turn = r.run ? 0.6 + random() * 1.1 * r.hard : 0.8 + random() * 1.3;
        if (r.run) {
          splash(r.b, 14);
          sfx.hiss(900, 400, 0, 0.3, 0.4, 0.8);
        }
      }
      const P = r.run * r.hard;
      r.pull = clamp(r.pull + (j ? 0.42 + P * 0.62 : -0.62 + P * 0.25) * dt, 0, 1.04);
      r.D += (j ? -(3.4 - P * 2.2) : P * 2.6 + 0.25) * dt * (r.pull > 0.96 ? 0.2 : 1);
      r.tight = r.pull > 0.97 ? r.tight + dt : 0;
      r.slack = r.pull < 0.04 ? r.slack + dt : 0;
      if (j && (r.clk = (r.clk || 0) - dt) < 0) {
        r.clk = 0.09;
        sfx.hiss(2600, 2000, 0, 0.025, 0.22, 4);
      }
      if (r.tight > 0.75) return this.lose(r, 'Snap! The line broke. Let go sooner.');
      if (r.slack > 2.4) return this.lose(r, 'It slipped off. Keep some pull on the line.');
      if (r.D > 40) return this.lose(r, 'It swam too far away.');
      r.side = lerp(r.side, sin(clock * 1.3) * 3.4 * (0.4 + P), ease(dt, 1.6));
      const dx = r.to.x - r.p.x,
        dz = r.to.z - r.p.z,
        l = hypot(dx, dz) || 1,
        q = max(2.6, r.D);
      r.b.set(r.p.x + (dx / l) * q - (dz / l) * r.side, WATERY - 0.12 + sin(clock * 9) * 0.06, r.p.z + (dz / l) * q + (dx / l) * r.side);
      if (random() < dt * (4 + P * 22)) splash(r.b, 2);
      if (r.D < 3.4) {
        r.ph = 6;
        r.ti = 0;
        r.bob.visible = false;
        const q = FISHES[r.id];
        r.show = toy((k, a) => fishy(k, a, r.id));
        r.g.add(r.show.g);
        r.bag.push({ id: r.id, kg: r.kg });
        const pts = round([0, 4, 9, 20, 60][q.rare] + r.kg * 0.5);
        r.score += pts;
        pay(pts);
        splash(r.b, 30);
        sfx.cheer();
        const A = store.get('fish') || {},
          o = A[r.id];
        A[r.id] = { n: (o ? o.n : 0) + 1, kg: max(o ? o.kg : 0, round(r.kg * 10) / 10) };
        store.set('fish', A);
        addPet(r.id);
        tell((o ? '' : 'New! ') + q.n + ', ' + r.kg.toFixed(1) + ' kg');
        fireLabel(['go', 'Next']);
      }
    }
    if (r.ph == 6) {
      const g = r.show.g,
        u = smooth(min(1, r.ti * 1.5));
      g.position
        .set(0, -0.12 + sin(clock * 2) * 0.04, -3.1)
        .applyQuaternion(pose.q)
        .add(pose.p);
      g.position.lerpVectors(r.b, g.position.clone(), u);
      g.position.y += sin(u * PI) * 1.4;
      g.quaternion.copy(pose.q).multiply(_qa.setFromEuler(_e.set(0, PI / 2 + sin(clock * 0.8) * 0.7, 0)));
      g.scale.setScalar(clamp(0.95 / FISHES[r.id].L, 0.55, 1.25));
      r.show.tick(dt);
      if (r.ti > 6) this.keepIt(r);
    }
    r.sh.forEach((s, i) => {
      let tx = L.x - 4 + cos(clock * 0.13 * (i % 2 ? 1 : -1) + i * 2) * (13 + i * 1.6),
        tz = L.z + sin(clock * 0.13 * (i % 2 ? 1 : -1) + i * 2) * (11 + i * 1.7);
      if (!i && (r.ph == 3 || r.ph == 4)) {
        const q = 5 * (1 - min(1, r.ti / r.wait)) + 0.5;
        tx = r.b.x + cos(clock * 1.6) * q;
        tz = r.b.z + sin(clock * 1.6) * q;
      }
      const dx = tx - s.x,
        dz = tz - s.z,
        d = hypot(dx, dz) || 1,
        v = min(d, (i ? 2.4 : 5) * dt);
      s.x += (dx / d) * v;
      s.z += (dz / d) * v;
      let e = atan2(dx, dz) - s.a;
      e -= round(e / 2 / PI) * 2 * PI;
      s.a += e * ease(dt, 3);
      s.g.position.set(s.x, -0.17, s.z);
      s.g.rotation.y = s.a;
      s.g.scale.setScalar(s.s);
      s.g.visible = !(r.ph == 5 && !i);
    });
    r.swing = max(0, (r.swing || 0) - dt * 1.8);
    const bend2 = r.ph == 5 ? 0.05 + r.pull * 0.2 : r.ph == 1 ? -0.05 : 0.015;
    r.joints.forEach((g, i) => {
      if (i) g.rotation.x = lerp(g.rotation.x, -bend2 * (0.5 + i * 0.17), ease(dt, 9));
    });
    const back2 = r.ph == 1 ? 0.7 : r.ph == 5 ? 0.1 + r.pull * 0.3 : 0;
    r.lean = lerp(r.lean || 0, back2 - sin(r.swing * PI) * 0.5, ease(dt, 10));
    inHand(r.rod, vw < vh ? 0.24 : 0.5, -0.52, -0.95, -0.72 + r.lean, 0, -0.12);
    r.rod.updateMatrixWorld(true);
    const A = r.line.geometry.attributes.position,
      tip = r.tip.getWorldPosition(_g1),
      fly2 = r.ph > 1 && r.ph < 6,
      end = fly2 ? _g2.copy(r.b).setY(r.b.y + 0.2) : _g2.copy(tip).setY(tip.y - 0.8);
    const sag = r.ph == 5 ? 0.1 * (1 - r.pull) : r.ph == 2 ? 0.3 : 0.75;
    for (let i = 0; i < 18; i++) {
      const u = i / 17;
      A.setXYZ(i, lerp(tip.x, end.x, u), lerp(tip.y, end.y, u) - sin(u * PI) * sag * (fly2 ? 1.2 : 0), lerp(tip.z, end.z, u));
    }
    A.needsUpdate = true;
    r.bob.position.copy(r.b);
  },
  pose(r, o, dt, tall) {
    easeLook(dt);
    turned.gp = clamp(turned.gp, -0.9, 0.6);
    lookFree(o, r.p, tall ? 78 : 62);
    o.p.y += sin(clock * 1.2) * 0.02;
    if (r.ph == 5) o.p.y -= r.pull * 0.05;
  },
  hud(r) {
    return {
      v: coins(),
      s:
        [
          'Tap the water, or hold Cast',
          'Let go to throw',
          '',
          'Wait for a bite',
          'A bite! Hook it now!',
          r.run ? 'It is pulling hard!' : 'Reel it in',
          r.show ? FISHES[r.id].n + ', ' + r.kg.toFixed(1) + ' kg' : ''
        ][r.ph] +
        ' · Fish ' +
        r.bag.length +
        ' of 5',
      bars:
        r.ph == 1
          ? [{ n: 'Power', v: r.pw, c: '#ff7a1a' }]
          : r.ph == 5
            ? [
                { n: 'Pull', v: r.pull, c: r.pull > 0.85 ? '#e5322d' : r.pull < 0.2 ? '#8fa1ad' : '#2ea043', lo: 0.2, hi: 0.85 },
                { n: 'Fish', v: 1 - r.D / 36, c: '#4fc0f7' }
              ]
            : null
    };
  },
  end() {}
};
const splash = (p, n) => {
  for (let i = 0; i < n; i++)
    puffs.add(
      p.x + (random() - 0.5) * 0.8,
      max(p.y, WATERY) + 0.1,
      p.z + (random() - 0.5) * 0.8,
      (random() - 0.5) * 3,
      2 + random() * 3.5,
      (random() - 0.5) * 3,
      0.1 + random() * 0.14,
      0.8,
      random() < 0.6 ? 'white' : '#9fe3ff',
      { g: 11, grow: 0 }
    );
};

/* ----- Hunting, with arrows that stick like suction cups: the animals are only tagged and run on ----- */
GAMES.hunt = {
  n: 'Hunting',
  stick: 1,
  aim: 1,
  fire: ['up', 'Shoot'],
  unit: 'points',
  raw: 1,
  acts: ['zoom2', 'call'],
  tip: [
    'Click an animal to shoot an arrow at it, and aim ahead of it when it runs. Walk with W A S D, drag to look.',
    'Tap an animal to shoot an arrow at it. Walk with the stick, drag to look around.'
  ],
  ACTS: {
    zoom2: [
      'eye',
      'Binoculars',
      (b, r) => {
        r.zoom = !r.zoom;
        b.setAttribute('aria-pressed', r.zoom);
      }
    ],
    call: [
      'horn',
      'Whistle',
      (b, r) => {
        if (clock < (r.quiet || 0)) return tell('Wait a little before you whistle again');
        r.quiet = clock + 9;
        sfx.tone(1500, 2300, 0, 0.35, 0.2);
        sfx.tone(2200, 1500, 0.4, 0.35, 0.2);
        r.A.forEach(a => {
          if (a.m != 'gone' && !a.hit) {
            const u = random() * 2 * PI;
            a.tx = r.p.x + cos(u) * 24;
            a.tz = r.p.z + sin(u) * 20;
            a.m = 'walk';
          }
        });
        tell('The animals are coming to look');
      }
    ]
  },
  start(r) {
    const F = hasLand().F;
    r.g = new THREE.Group();
    scene.add(r.g);
    r.p = new THREE.Vector3(F.x, GY + 2, F.z + 11);
    r.gy = 0.3;
    r.gp = -0.05;
    r.time = 90;
    r.n = 0;
    r.A = [];
    ['deer', 'deer', 'deer', 'rabbit', 'rabbit', 'fox', 'boar', 'bear', 'tiger', 'duck', 'duck'].forEach((k, i) => this.wake(r, k, i));
    r.arrows = [];
    r.bow = toy(k => {
      const P = [];
      for (let i = 0; i <= 14; i++) {
        const t = -1.15 + (i / 14) * 2.3;
        P.push([0, sin(t) * 0.62, -cos(t) * 0.34 + 0.12]);
      }
      k.pipe(P, 0.028, '#a5602f', 6);
      k.rod([0, -0.12, -0.22], [0, 0.12, -0.22], 0.04, INK, 7);
      k.ball(0.075, 0, 0, -0.2, 'skin', 9);
      k.rod([0, 0, -0.18], [-0.16, -0.36, 0.5], 0.07, 'green', 8);
      for (const s of [-1, 1]) k.rod([0, s * 0.56, -0.02], [0, 0, 0.16], 0.006, 'white', 3);
    }).g;
    r.nock = arrow3().g;
    r.g.add(r.bow, r.nock);
    r.next = 0;
  },
  wake(r, k, i) {
    const F = out.F,
      u = i * 2.4 + random(),
      d = 22 + random() * (F.r - 26),
      t = toy((q, a) => (k == 'duck' ? flyer(q, a, '#8a6a4a') : beast(q, a, k)), { seed: i * 7 + 3 }),
      a = {
        k,
        t,
        x: F.x + cos(u) * d,
        z: F.z + sin(u) * d,
        y: k == 'duck' ? 9 + random() * 5 : GY,
        a: random() * 6,
        m: 'graze',
        w: random() * 3,
        v: 0,
        s: k == 'duck' ? 1.5 : 1.25,
        hit: 0,
        ph: random() * 6
      };
    a.z = min(a.z, -H * R - 10);
    a.t.g.scale.setScalar(a.s);
    r.g.add(t.g);
    r.A.push(a);
    return a;
  },
  tap(r, x, y) {
    this.shoot(r, x, y);
  },
  fireDown(r) {
    this.shoot(r, vw / 2, vh / 2);
  },
  keys(r, k) {
    if (k == ' ' || k == 'enter') {
      this.shoot(r, vw / 2, vh / 2);
      return true;
    }
  },
  shoot(r, x, y) {
    if (r.done || clock < r.next) return;
    r.next = clock + 0.5;
    r.kick = 1;
    ndc.set((x / vw) * 2 - 1, 1 - (y / vh) * 2);
    caster.setFromCamera(ndc, camera);
    const d = caster.ray.direction,
      from = new THREE.Vector3(0.12, -0.14, -0.6).applyQuaternion(pose.q).add(pose.p),
      to = _g1.copy(caster.ray.origin).addScaledVector(d, 34),
      v = to.sub(from).normalize().multiplyScalar(64);
    v.y += 3.4;
    const q = arrow3();
    q.g.position.copy(from);
    r.g.add(q.g);
    r.arrows.push({ g: q.g, p: from.clone(), v: v.clone(), t: 0 });
    if (r.arrows.length > 14) {
      const o = r.arrows.shift();
      r.g.remove(o.g);
      trash(o.g);
    }
    sfx.hiss(1400, 3000, 0, 0.16, 0.4, 2);
    sfx.tone(240, 120, 0, 0.1, 0.2, 'triangle', 0.003);
  },
  step(r, dt) {
    const F = out.F,
      q = inPut(r),
      p = r.p,
      y = turned.yaw,
      sx = -sin(y),
      sz = -cos(y),
      v = q.f ? 11 : 6.5,
      k = ease(dt, 8);
    turned.gy -= q.x * dt * 1.8;
    r.vx = lerp(r.vx || 0, (sx * q.y - sz * q.s) * v, k);
    r.vz = lerp(r.vz || 0, (sz * q.y + sx * q.s) * v, k);
    p.x += r.vx * dt;
    p.z += r.vz * dt;
    const dx = (p.x - F.x) / 1.25,
      dz = p.z - F.z,
      l = hypot(dx, dz);
    if (l > F.r) {
      p.x = F.x + (dx / l) * F.r * 1.25;
      p.z = F.z + (dz / l) * F.r;
    }
    p.z = min(p.z, -H * R - 7);
    offTrees(p, 0.8);
    const mv = hypot(r.vx, r.vz);
    r.leg = (r.leg || 0) + mv * dt;
    p.y = GY + 2.1 + abs(sin(r.leg * 1.2)) * 0.09 * min(1, mv / 4);
    if (mv > 1 && floor((r.leg * 1.2) / PI) != r.foot) {
      r.foot = floor((r.leg * 1.2) / PI);
      sfx.hiss(900, 400, 0, 0.06, 0.1, 1.5);
    }
    if (!r.done) {
      r.time -= dt;
      if (r.time <= 10 && ceil(r.time) != r.beep) {
        r.beep = ceil(r.time);
        sfx.tone(700, 700, 0, 0.07, 0.12);
      }
      if (r.time < 40 && !r.gold) {
        r.gold = 1;
        this.wake(r, 'gold', 21);
        tell('A golden deer has come out!');
      }
      if (r.time <= 0) {
        r.time = 0;
        const c = round(r.score / 5);
        pay(c);
        showResult({
          k: 'hunt',
          n: r.score,
          title: r.score ? 'Good hunting!' : 'Time is up',
          stars: starsFor(r.score, 60, 180, 340),
          lines: [r.n + ' animals tagged', '+' + c + ' coins'],
          unit: ' points'
        });
      }
    }
    for (const a of r.A) this.live(r, a, dt);
    for (const w of r.arrows) {
      w.t += dt;
      if (w.stuck) {
        if (w.on) {
          if (!w.on.hit) {
            w.g.visible = false;
            w.on = null;
          } else {
            w.g.position.copy(w.off).applyMatrix4(w.on.t.g.matrixWorld);
          }
        } else if (w.t > 4) w.g.visible = false;
        continue;
      }
      const s = w.v.length() * dt,
        n = _g2.copy(w.v).normalize();
      let hit = null,
        hd = s + 0.4;
      for (const a of r.A) {
        if (a.hit) continue;
        const b = a.k == 'duck' ? null : BEASTS[a.k],
          h = a.y + (b ? (b.leg[1] + b.body[1]) * a.s : 0),
          R1 = (b ? max(b.body[2] * 0.82, b.body[1] * 1.25) : 0.85) * a.s,
          ox = a.x - w.p.x,
          oy = h - w.p.y,
          oz = a.z - w.p.z,
          t = clamp(ox * n.x + oy * n.y + oz * n.z, 0, s),
          e = hypot(ox - n.x * t, oy - n.y * t, oz - n.z * t);
        if (e < R1 && t < hd) {
          hd = t;
          hit = a;
        }
      }
      if (hit) {
        w.stuck = 1;
        w.t = 0;
        this.got(r, hit, w);
      } else {
        w.p.addScaledVector(w.v, dt);
        w.v.y -= 13 * dt;
        const tree = out.trees.find(t => hypot(t.x - w.p.x, t.z - w.p.z) < t.r + 0.1 && w.p.y < 6);
        if (w.p.y < GY + 0.1 || tree) {
          w.stuck = 1;
          w.t = 0;
          w.p.y = max(w.p.y, GY + 0.1);
          sfx.nearP(w.p, () => sfx.pop());
          for (const a of r.A) if (!a.hit && hypot(a.x - w.p.x, a.z - w.p.z) < 10) this.scare(r, a);
        }
      }
      if (!w.on) {
        w.g.position.copy(w.p);
        w.g.quaternion.setFromUnitVectors(AZ, n);
      }
    }
    r.kick = max(0, (r.kick || 0) - dt * 2.6);
    const z = r.zoom ? 9 : 0,
      a = r.kick;
    inHand(r.bow, vw < vh ? 0.16 : 0.34, -0.3 - z, -0.78 - (a > 0.7 ? 0.05 : 0), 0, 0.1, -0.3);
    inHand(r.nock, vw < vh ? 0.16 : 0.34, -0.3 - z, -0.62, 0, PI + 0.05, 0);
    r.nock.visible = clock > r.next - 0.12 && !r.zoom;
  },
  scare(r, a) {
    if (a.hit || a.k == 'duck') return;
    const u = atan2(a.z - r.p.z, a.x - r.p.x) + (random() - 0.5) * 1.1;
    a.m = 'flee';
    a.w = 2.2 + random() * 1.6;
    a.tx = a.x + cos(u) * 40;
    a.tz = a.z + sin(u) * 40;
  },
  got(r, a, w) {
    const d = hypot(a.x - r.p.x, a.z - r.p.z),
      b = BEASTS[a.k],
      fast = a.v > 3,
      n = round((b ? b.pts : 40) * (1 + d / 40) * (fast ? 1.5 : 1));
    r.score += n;
    r.n++;
    a.hit = 0.001;
    w.on = a;
    w.g.position.copy(w.p);
    a.t.g.updateMatrixWorld();
    w.off = w.p
      .clone()
      .addScaledVector(_g3.set(a.x - w.p.x, a.y + 1 - w.p.y, a.z - w.p.z), 0.3)
      .applyMatrix4(new THREE.Matrix4().copy(a.t.g.matrixWorld).invert());
    burst(a.x, a.y + 2, a.z, 24, 8, 3);
    sfx.magic();
    sfx.boing();
    tell('+' + n + '  ' + (b ? b.n : 'Wild duck') + ', ' + round(d) + ' m' + (fast ? ', running!' : ''));
  },
  live(r, a, dt) {
    const F = out.F,
      b = BEASTS[a.k],
      g = a.t.g,
      dp = hypot(a.x - r.p.x, a.z - r.p.z);
    if (a.hit) {
      a.hit += dt;
      const u = a.hit;
      g.position.set(a.x, a.y + abs(sin(u * 6)) * max(0, 1.6 - u) * 1.6, a.z);
      g.rotation.y = a.a + u * u * 7 * (u < 1.3 ? 1 : 1);
      a.t.a.gait = 0;
      a.t.tick(dt);
      const s = u > 1.2 ? max(0.01, 1 - (u - 1.2) * 2.6) : 1;
      g.scale.setScalar(a.s * s);
      if (u > 1.65) {
        for (let i = 0; i < 8; i++)
          puffs.add(
            a.x + (random() - 0.5) * 2,
            a.y + 1 + random(),
            a.z + (random() - 0.5) * 2,
            (random() - 0.5) * 2,
            1.5,
            (random() - 0.5) * 2,
            0.5,
            0.8,
            'white'
          );
        a.hit = 0;
        const v = random() * 2 * PI,
          d = F.r * (0.6 + random() * 0.35);
        a.x = F.x + cos(v) * d;
        a.z = min(-H * R - 10, F.z + sin(v) * d);
        g.scale.setScalar(a.s);
        a.m = 'walk';
        a.tx = F.x;
        a.tz = F.z;
        a.w = 5;
        if (a.k == 'gold') {
          a.hit = 0;
          a.x = 999;
          a.m = 'gone';
          g.visible = false;
        }
      }
      return;
    }
    if (a.m == 'gone') return;
    a.w -= dt;
    if (a.k == 'duck') {
      a.ph += dt * 0.5;
      const u = a.ph,
        R1 = 26 + ((a.s * 10) | 0);
      const x = F.x + cos(u) * R1,
        z = F.z + sin(u) * R1 * 0.8;
      a.a = atan2(x - a.x, z - a.z);
      a.v = hypot(x - a.x, z - a.z) / max(dt, 0.001);
      a.x = x;
      a.z = z;
      a.y = 10 + sin(u * 3) * 3;
      g.position.set(x, a.y, z);
      g.rotation.set(0, a.a, -0.25);
      a.t.tick(dt);
      return;
    }
    if (a.m != 'flee' && dp < b.fear * (hypot(r.vx || 0, r.vz || 0) > 8 ? 1.3 : 1) && !(r.quiet > clock + 4)) this.scare(r, a);
    if (a.w < 0) {
      if (a.m == 'graze') {
        const u = random() * 2 * PI,
          d = 12 + random() * (F.r - 16);
        a.m = 'walk';
        a.tx = F.x + cos(u) * d;
        a.tz = F.z + sin(u) * d;
        a.w = 5 + random() * 5;
      } else {
        a.m = 'graze';
        a.w = 2 + random() * 5;
      }
    }
    const want = a.m == 'flee' ? b.v : a.m == 'walk' ? b.v * 0.28 : 0;
    a.v = lerp(a.v, want, ease(dt, 3));
    if (want) {
      let e = atan2(a.tx - a.x, a.tz - a.z) - a.a;
      e -= round(e / 2 / PI) * 2 * PI;
      a.a += clamp(e, -3.4 * dt, 3.4 * dt);
      if (hypot(a.tx - a.x, a.tz - a.z) < 2) {
        a.m = 'graze';
        a.w = 2 + random() * 4;
      }
    }
    a.x += sin(a.a) * a.v * dt;
    a.z += cos(a.a) * a.v * dt;
    const c = { x: a.x, z: a.z };
    if (offTrees(c, 0.7 * a.s)) {
      a.a += dt * 2.6 * (a.ph > 3 ? 1 : -1);
    }
    a.x = c.x;
    a.z = min(c.z, -H * R - 8);
    const ex = (a.x - F.x) / 1.25,
      ez = a.z - F.z,
      l = hypot(ex, ez);
    if (l > F.r + 5) {
      a.tx = F.x;
      a.tz = F.z;
      a.x = F.x + (ex / l) * (F.r + 5) * 1.25;
      a.z = F.z + (ez / l) * (F.r + 5);
    }
    a.t.a.gait = lerp(a.t.a.gait || 0, clamp(a.v / b.v, 0, 1) ** 0.6, ease(dt, 6));
    a.t.a.phase = (a.t.a.phase || a.ph) + a.v * dt * (b.hop ? 2.2 : 1.7);
    a.t.a.graze = a.m == 'graze';
    g.position.set(a.x, GY + (b.hop ? abs(sin(a.t.a.phase)) * 0.55 * a.t.a.gait : abs(sin(a.t.a.phase)) * 0.12 * a.t.a.gait), a.z);
    g.rotation.y = a.a;
    if (dp < 80) a.t.tick(dt);
  },
  pose(r, o, dt, tall) {
    easeLook(dt);
    lookFree(o, r.p, r.zoom ? 24 : tall ? 80 : 66);
  },
  hud(r) {
    let b = null,
      d = 1e9;
    for (const a of r.A)
      if (!a.hit && a.m != 'gone') {
        const e = hypot(a.x - r.p.x, a.z - r.p.z);
        if (e < d) {
          d = e;
          b = a;
        }
      }
    let w = '';
    if (b) {
      let e = atan2(-(b.x - r.p.x), -(b.z - r.p.z)) - turned.yaw;
      e -= round(e / 2 / PI) * 2 * PI;
      w =
        (b.k == 'duck' ? 'Duck' : BEASTS[b.k].n) +
        (abs(e) < 0.45 ? ' ahead' : abs(e) > 2.4 ? ' behind you' : e > 0 ? ' to the left' : ' to the right') +
        ', ' +
        round(d) +
        ' m';
    }
    return { v: r.score, s: ceil(r.time) + ' s · ' + w };
  },
  end() {}
};
const arrow3 = () =>
  toy(k => {
    k.rod([0, 0, -1], [0, 0, 0], 0.025, '#f3dcb8', 5);
    k.at(
      0,
      0,
      0,
      () =>
        k.lathe(
          [
            [0.02, 0],
            [0.1, 0.1],
            [0.06, 0.06],
            [0, 0.05]
          ],
          'red',
          9,
          1
        ),
      0,
      PI / 2
    );
    for (let i = 0; i < 3; i++) k.at(0, 0, -0.86, () => k.box(0.012, 0.13, 0.22, 0, 0.02, 0, i ? 'yellow' : 'hot', 0.003), 0, 0, i * 2.1);
  });

/* ----- Build a roller coaster: you steer the little rail robot ----- */
GAMES.maker = {
  n: 'Coaster builder',
  pad: ['Up', 'Down', 'Left', 'Right'],
  acts: ['mloop', 'mtwist', 'mfin'],
  fire: ['tick', 'Finish'],
  unit: 'pieces',
  raw: 1,
  tip: [
    'The robot lays the rails where you steer: arrow keys for left, right, up and down. Press Finish to close the ring and ride it.',
    'The arrows steer the robot: left, right, up and down. Press Finish to close the ring and ride it.'
  ],
  ACTS: {
    mloop: [
      'ring',
      'Loop',
      (b, r) => {
        r.want = 1;
        tell('A loop comes at the next straight piece');
      }
    ],
    mtwist: [
      'spin',
      'Twist',
      (b, r) => {
        r.want = 2;
        tell('A twist comes at the next straight piece');
      }
    ],
    mfin: [
      'erase',
      'Start again',
      (b, r) => {
        r.L.forEach(i => kunlay(i));
        refresh();
        startRide('maker');
      }
    ]
  },
  start(r) {
    keep();
    const free = i => i >= 0 && !cells[i].k && !cells[i].t && !cells[i].o && !cells[i].g,
      any = i => i >= 0 && !cells[i].k && !((TALLNESS[cells[i].o] || 0) > 12);
    let bestI = null;
    for (let i = 0; i < W * H; i++)
      for (let d = 0; d < 4; d++) {
        const a = nb(i, d),
          b = a < 0 ? -1 : nb(a, d);
        if (!any(i) || !any(a) || !any(b)) continue;
        const s = [i, a, b].filter(free).length * 3 - hypot(cx(i), cz(i)) / 60 + random();
        if (!bestI || s > bestI.s) bestI = { s, i, d };
      }
    if (!bestI) {
      hist.pop();
      say('There is no room for a roller coaster here.');
      return false;
    }
    const { i, d } = bestI,
      j = nb(i, d);
    kjoin(i, j);
    cells[i].kh = cells[j].kh = 1;
    r.L = [i, j];
    r.e = opp(d);
    r.i = j;
    r.x = -1;
    r.u = 0;
    r.h = 1;
    r.p = new THREE.Vector3(cx(j), 4, cz(j));
    r.yaw = atan2(-DX[d], -DZ[d]);
    r.moving = true;
    r.gy = r.gp = 0;
    r.dh = 0;
    refresh();
    r.i0 = i;
    r.wait = 1.4;
    r.near = -1;
  },
  press(r, k) {
    if (k == 'left') r.turn = 'L';
    else if (k == 'right') r.turn = 'R';
    else r.dh = k == 'up' ? 1 : -1;
    sfx.click();
  },
  fireDown(r) {
    this.finish(r);
  },
  // which squares may the rails enter?
  ok(r, k, x) {
    return k >= 0 && !((TALLNESS[cells[k].o] || 0) > 12) && (!cells[k].k || (k == r.i0 && sides(cells[k].k).length == 1 && r.L.length > 5));
  },
  lay(r) {
    const i = r.i,
      s = opp(r.e),
      l = (s + 3) % 4,
      q = (s + 1) % 4,
      c = cells[i];
    let turn = held.left ? 'L' : held.right ? 'R' : r.turn,
      dh = held.up ? 1 : held.down ? -1 : r.dh;
    if (r.auto) {
      if (r.L.length > 22) return this.finish(r);
      r.plan = r.plan && r.plan.n-- > 0 ? r.plan : { n: (2 + random() * 4) | 0, dh: c.kh > 6 ? -1 : random() < 0.6 ? 1 : -1 };
      turn = turn || (random() < 0.34 ? (random() < 0.5 ? 'L' : 'R') : '');
      dh = dh || r.plan.dh;
    }
    if (r.want && !turn && !c.ks && r.L.length > 3) {
      turn = '-';
    }
    const order = turn == 'L' ? [l, s, q] : turn == 'R' ? [q, s, l] : random() < 0.5 ? [s, l, q] : [s, q, l],
      room = k => {
        const seen = new Set([k, i]),
          Q = [k];
        while (Q.length && seen.size < 30) {
          const a = Q.shift();
          for (let d = 0; d < 4; d++) {
            const b = nb(a, d);
            if (b >= 0 && !seen.has(b) && this.ok(r, b)) {
              seen.add(b);
              Q.push(b);
            }
          }
        }
        return seen.size;
      };
    let x = order
      .map(d => [d, nb(i, d)])
      .filter(([d, k]) => this.ok(r, k))
      .map(([d, k], n) => ({ d, k, w: (room(k) < 9 ? 6 : 0) + n * (r.auto ? 0.6 : 2) + (k == r.i0 ? -9 : 0) }))
      .sort((a, b) => a.w - b.w)[0];
    if (!x) {
      if (!r.stop) {
        r.stop = 1;
        tell('No way on here. Press Finish.');
      }
      return;
    }
    r.stop = 0;
    if (r.want && x.d == s) {
      const ds = [0, 1, 2, 3].map(d => kjoined(i, d)).filter(j => j >= 0);
      if (!ds.some(j => cells[j].ks)) {
        c.ks = r.want;
        r.want = 0;
        sfx.whoosh();
      }
    }
    kjoin(i, x.k);
    r.x = x.d;
    r.turn = '';
    r.dh = 0;
    if (x.k == r.i0) {
      refresh();
      tell('The ring is closed. Get in!');
      sfx.magic();
      r.shut = 1.5;
      return;
    }
    cells[x.k].kh = clamp(c.kh + dh * (dh > 0 ? 2 : 3), cells[x.k].g == 4 ? KLOW : 1, KHIGH);
    r.L.push(x.k);
    refresh();
    sfx.hiss(1500, 700, 0, 0.05, 0.25, 2);
  },
  finish(r) {
    if (r.done2) return;
    const P = closeRing();
    if (P) {
      r.done2 = 1;
      refresh(P);
      changed();
      sfx.magic();
      tell('The ring is closed. Get in!');
      r.shut = 1.5;
    } else tell('There is no way back to the start from here');
  },
  step(r, dt) {
    if (r.shut) {
      r.shut -= dt;
      if (r.shut <= 0) {
        r.shut = 0;
        const k = coasters.find(k => k.list.some(q => q.i == r.i0));
        changed();
        return startRide('coaster', { c: k });
      }
      return;
    }
    if (r.wait > 0) {
      r.wait -= dt;
      if (r.wait <= 0) this.lay(r);
    } else if (r.x >= 0) {
      const L = segLen(r.e, r.x);
      r.u += dt * (held.fast ? 13 : 8.4);
      if (r.u >= L) {
        r.u -= L;
        const k = nb(r.i, r.x);
        r.e = opp(r.x);
        r.i = k;
        r.x = -1;
        this.lay(r);
      }
    } else if ((r.again = (r.again || 0) - dt) < 0) {
      r.again = 0.4;
      this.lay(r);
    }
    const i = r.i,
      x = r.x < 0 ? opp(r.e) : r.x,
      a = spot(r.e, x, r.x < 0 ? min(r.u, 3.9) : r.u, _a),
      next = r.x < 0 ? cells[i].kh : cells[nb(i, r.x)].kh,
      back2 = nb(i, r.e),
      h0 = (cells[i].kh + (back2 >= 0 ? cells[back2].kh : cells[i].kh)) / 2,
      h1 = (cells[i].kh + next) / 2,
      t = r.u / segLen(r.e, x),
      px = cx(i) + a.x,
      pz = cz(i) + a.z,
      y = max(LV * lerp(h0, h1, t), clearance(px, pz), 1);
    r.p.set(px, lerp(r.p.y, y + 0.3, ease(dt, 4)), pz);
    const want = atan2(-a.dx, -a.dz);
    let e = want - r.yaw;
    e -= round(e / 2 / PI) * 2 * PI;
    r.yaw += e * ease(dt, 7);
    botAt(px, r.p.y, pz, atan2(a.dx, a.dz), dt, true, clamp((h0 - h1) * 0.25, -0.6, 0.6));
    if (random() < dt * 14)
      chips.add(
        px - a.dx * 1.6,
        r.p.y + 0.4,
        pz - a.dz * 1.6,
        (random() - 0.5) * 3,
        2.5,
        (random() - 0.5) * 3,
        0.35,
        0.7,
        random() < 0.5 ? 'yellow' : 'orange',
        { g: 9, grow: 0 }
      );
  },
  pose(r, o, dt) {
    chase(r, o, dt, r.p, r.yaw, 15, 6.5, 7, 3, 60);
  },
  hud(r) {
    return {
      v: r.L.length,
      s:
        r.turn == 'L'
          ? 'Next: left'
          : r.turn == 'R'
            ? 'Next: right'
            : r.want
              ? 'Next: ' + (r.want == 1 ? 'a loop' : 'a twist')
              : 'Height ' + round(max(0, r.p.y)) + ' m'
    };
  },
  end(r) {
    if (!r.shut) changed();
  }
};
