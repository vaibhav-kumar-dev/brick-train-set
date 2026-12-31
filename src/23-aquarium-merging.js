/* ----- Games that have a room of their own: the aquarium and the merging yard ----- */
function room(bg) {
  // an empty scene with its own light; confetti and bubbles move in while you are there
  const s = new THREE.Scene(),
    l = new THREE.DirectionalLight('#fff6e4', 0.95),
    h = new THREE.HemisphereLight('#eef6ff', '#e6cf9c', 0.55);
  s.background = new THREE.Color(bg);
  s.environment = scene.environment;
  l.position.set(-9, 26, 18);
  l.castShadow = true;
  l.shadow.mapSize.setScalar(SMALL ? 1024 : 2048);
  Object.assign(l.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 1, far: 80 });
  l.shadow.bias = -0.0008;
  l.shadow.normalBias = 0.04;
  s.add(l, l.target, h, chips.m, bubs.m, puffs.m);
  return s;
}
const roomCam = new THREE.PerspectiveCamera(34, 1, 0.5, 200);
function drawRoom() {
  const r = ride,
    K = ['uNight', 'uUnder', 'uDeep', 'uFar', 'uCave', 'uLamp'],
    was = K.map(k => U[k].value),
    h0 = U.uHead.value[0].clone(),
    d0 = U.uDir.value[0].clone(),
    haze = U.uHaze.value.clone(),
    shine = MAT.p.envMapIntensity,
    l = r.lampA;
  U.uUnder.value = U.uDeep.value = 0;
  U.uNight.value = r.dark || 0;
  U.uCave.value = l ? 1 : 0;
  U.uFar.value = r.haze || 0;
  if (r.hazeC) U.uHaze.value.set(r.hazeC).convertSRGBToLinear();
  if (r.dark) U.uLamp.value = blackTex;
  for (const v of U.uHead.value) ((v.w0 = v.w), (v.w = 0));
  if (l) {
    U.uHead.value[0].set(l.x, l.z, l.y, l.k || 1);
    U.uDir.value[0].set(l.dx, l.dz, 0, 1);
  }
  for (const k in MAT) MAT[k].envMapIntensity = r.shine || 0.42;
  renderer.shadowMap.autoUpdate = true;
  renderer.render(r.scene, roomCam);
  if (HD.on) hdDraw(r.scene, roomCam, r.lens || HD);
  K.forEach((k, i) => (U[k].value = was[i]));
  U.uHaze.value.copy(haze);
  for (const v of U.uHead.value) v.w = v.w0;
  U.uHead.value[0].copy(h0);
  U.uDir.value[0].copy(d0);
  for (const k in MAT) MAT[k].envMapIntensity = shine;
}
function leaveRoom(r) {
  $('#gauge').hidden = true;
  scene.add(chips.m, bubs.m, puffs.m);
  chips.P.length = bubs.P.length = puffs.P.length = 0;
  r.scene.traverse(o => {
    if (o.geometry && !o.geometry.keep) o.geometry.dispose();
  });
  r.scene = null;
  $('#shop').hidden = true;
  document.body.classList.remove('inside', 'yard');
}
// step back until w by h fits between the buttons, looking down by the angle el
function frameRoom(w, h, x, y, z, el, top, low) {
  const F = Math.tan((17 * PI) / 180),
    a = vw / vh,
    free = (vh - top - low) / vh,
    d = max(w / 2 / (F * a), h / 2 / (F * free));
  roomCam.aspect = a;
  roomCam.near = 0.5;
  roomCam.far = 260;
  if (roomCam.fov != 34) roomCam.fov = 34;
  roomCam.position.set(x, y + sin(el) * d, z + cos(el) * d);
  roomCam.lookAt(x, y, z);
  roomCam.setViewOffset(vw, vh, 0, -(top - low) / 2, vw, vh);
  roomCam.updateProjectionMatrix();
  roomCam.updateMatrixWorld();
  return d;
}
// a shelf at the bottom with things to buy or choose
function shop(title, L) {
  const S1 = $('#shop'),
    at0 = $('#wares').scrollLeft;
  S1.hidden = false;
  $('#shopname').textContent = title;
  $('#wares').replaceChildren(
    ...L.map(q => {
      const b = el('button', { className: 'tile', attr: { 'aria-pressed': !!q.on } });
      if (q.ic) b.append(el('span', { className: 'ic', innerHTML: icon(q.ic) }));
      else {
        const cv = el('canvas', { width: 1, height: 1 });
        b.append(cv);
        part(cv, q.key, q.pic, q.o || {});
      }
      b.append(el('span', { textContent: q.n }));
      if (q.cost != null) b.append(el('em', { textContent: q.cost ? short(q.cost) + ' coins' : 'free' }));
      if (q.cost > coins()) b.classList.add('poor');
      b.onclick = () => {
        sfx.start();
        sfx.click();
        q.f(b);
      };
      return b;
    })
  );
  $('#wares').scrollLeft = at0;
}
const screenOf = (p, cam2) => {
  _g1.copy(p).project(cam2);
  return [((_g1.x + 1) / 2) * vw, ((1 - _g1.y) / 2) * vh];
};

/* ----- My aquarium: feed the fish, earn coins, and put two of the same together to make a bigger one ----- */
const PETS = 14,
  LOOKS = [
    ['Coral reef', '#0f6fb8'],
    ['Sunken ship', '#0b4f86'],
    ['Fairy castle', '#6a4fc4'],
    ['Green lagoon', '#0f7f78']
  ];
const readPets = () => {
  const L = store.get('tank');
  return (
    L && Array.isArray(L.f)
      ? L.f
      : [
          ['goldie', 1],
          ['goldie', 1],
          ['clown', 1],
          ['tang', 1]
        ]
  )
    .filter(q => Array.isArray(q) && FISHES[q[0]])
    .slice(0, PETS)
    .map(q => [q[0], clamp(q[1] | 0, 1, 6)]);
};
const lookOf = () => {
    const L = store.get('tank');
    return L ? clamp(L.look | 0, 0, LOOKS.length - 1) : 0;
  },
  savePets = (f, look) => store.set('tank', { f, look }),
  addPet = id => {
    const f = readPets();
    if (f.length < PETS) {
      f.push([id, 1]);
      savePets(f, lookOf());
    }
  };
GAMES.tank = {
  n: 'My aquarium',
  room: 1,
  unit: 'coins',
  raw: 1,
  acts: ['feed', 'look4', 'music4'],
  tip: [
    'Click the water to feed the fish. Drag a fish onto one of the same kind to merge them.',
    'Tap the water to feed the fish. Drag a fish onto one of the same kind to merge them.'
  ],
  ACTS: {
    feed: [
      'down',
      'Feed all',
      (b, r) => {
        for (let i = 0; i < 9; i++) r.food.push({ x: -9 + i * 2.2 + random(), y: 10.6 + random(), z: (random() - 0.5) * 5, t: 0 });
        sfx.bubble();
      }
    ],
    look4: [
      'paint',
      'New look',
      (b, r) => {
        r.look = (r.look + 1) % LOOKS.length;
        GAMES.tank.furnish(r);
        GAMES.tank.save(r);
        tell(LOOKS[r.look][0]);
      }
    ],
    music4: [
      'ring',
      'Bubbles',
      (b, r) => {
        r.jet = 3;
        sfx.bubble();
      }
    ]
  },
  start(r) {
    const s = (r.scene = room('#25306b'));
    r.pets = [];
    r.food = [];
    r.look = lookOf();
    r.drag = null;
    r.eaten = 0;
    document.body.classList.add('inside');
    r.fl = new THREE.InstancedMesh(
      white(k => k.box(0.22, 0.06, 0.22, 0, 0, 0, '#ffffff', 0.02)),
      MAT.p,
      40
    );
    r.fl.frustumCulled = false;
    for (let i = 0; i < 40; i++) r.fl.setColorAt(i, new THREE.Color(...col(i % 2 ? 'orange' : 'red')));
    s.add(r.fl);
    this.furnish(r);
    readPets().forEach(([id, lv]) => this.add(r, id, lv));
    this.wares(r);
  },
  add(r, id, lv, at3) {
    const t = toy((k, a) => fishy(k, a, id, lv), { seed: (random() * 99) | 0 }),
      q = FISHES[id],
      p = {
        id,
        lv,
        t,
        s: 0.92 * 1.17 ** (lv - 1),
        p: at3 ? at3.clone() : new THREE.Vector3(random() * 16 - 8, 2.5 + random() * 6, random() * 4 - 2),
        v: new THREE.Vector3(),
        to: new THREE.Vector3(),
        w: 0,
        a: random() < 0.5 ? PI / 2 : -PI / 2,
        full: 0,
        pop: 1
      };
    t.g.position.copy(p.p);
    r.scene.add(t.g);
    r.pets.push(p);
    return p;
  },
  save(r) {
    savePets(
      r.pets.map(p => [p.id, p.lv]),
      r.look
    );
  },
  furnish(r) {
    if (r.fur) {
      r.scene.remove(r.fur.g);
      trash(r.fur.g);
    }
    const L = LOOKS[r.look],
      X = 12.4,
      Z = 4.6,
      H1 = 11.6;
    r.scene.background.set(['#25306b', '#1d3a63', '#3a2a72', '#123f4a'][r.look]);
    r.fur = toy(
      (k, a) => {
        k.box(27.4, 0.9, 11, 0, -1, 0, '#8f5631', 0.16);
        k.box(26.4, 9, 10, 0, -10, 0, '#a9693c', 0.1);
        for (const x of [-8.8, 0, 8.8]) {
          k.box(8, 6.6, 0.3, x, -8.8, 5.05, '#b9783f', 0.1);
          k.ball(0.3, x + 3, -5.4, 5.35, 'gold', 9);
        }
        k.box(80, 0.4, 40, 0, -10.4, 6, '#c9824c', 0.02);
        for (let i = -9; i < 10; i++) k.box(0.06, 0.02, 40, i * 4, -9.99, 6, '#a5653a', 0.005);
        k.box(26, 0.5, 10, 0, -0.1, 0, 'navy', 0.1);
        for (const [y, h] of [
          [0.4, 0.5],
          [H1, 0.7]
        ]) {
          for (const s of [-1, 1]) {
            k.box(26, h, 0.4, 0, y, s * 4.95, 'navy', 0.08);
            k.box(0.4, h, 10, s * 12.9, y, 0, 'navy', 0.08);
          }
        }
        k.on('b', () => k.box(23, 0.2, 1, 0, H1 + 0.62, -1, '#fff6cf', 0.05));
        k.box(24, 0.5, 2, 0, H1 + 0.72, -1, 'slate', 0.1);
        const c0 = col(mix(L[1], 'white', 0.5)),
          c1 = col(mix(L[1], 'black', 0.1));
        for (let i = 0; i < 12; i++) {
          const t = i / 12,
            u = (i + 1) / 12,
            m = q => c1.map((v, j) => lerp(v, c0[j], q));
          k.on('m', () => {
            k.poly(
              [
                [-12.7, 0.4 + t * H1, -4.7],
                [12.7, 0.4 + t * H1, -4.7],
                [12.7, 0.4 + u * H1, -4.7],
                [-12.7, 0.4 + u * H1, -4.7]
              ],
              [0, 0, 1],
              m((t + u) / 2)
            );
            for (const s of [-1, 1])
              k.poly(
                [
                  [s * 12.7, 0.4 + t * H1, -4.7],
                  [s * 12.7, 0.4 + t * H1, 4.7],
                  [s * 12.7, 0.4 + u * H1, 4.7],
                  [s * 12.7, 0.4 + u * H1, -4.7]
                ],
                [-s, 0, 0],
                m(((t + u) / 2) * 0.8)
              );
          });
        }
        k.box(25.2, 0.8, 9.4, 0, 0.1, 0, '#f4dba0', 0.02);
        for (let i = 0; i < 60; i++) k.stud(floor(a.r() * 24) - 11.5, 0.9, floor(a.r() * 9) - 4, i % 3 ? '#f4dba0' : '#f0c67e');
        const P = [
          [-10.6, -2.6],
          [-8.4, -3.2],
          [-6, -2],
          [6.4, -3],
          [8.6, -1.8],
          [10.8, -3],
          [-11, 1.6],
          [11, 1.2],
          [-3.4, -3.4],
          [3.2, -3.4]
        ];
        P.forEach(([x, z], i) => k.at(x, 0.9, z, () => coralAt(k, a, 0, 0, (i * 3 + r.look) % 5, 1.3 + a.r() * 0.9, '')));
        for (const [x, z, h] of [
          [-11.6, -3.6, 8],
          [-9.6, -3.9, 6],
          [9.8, -3.9, 7],
          [11.7, -3.4, 8.6],
          [4.8, -4, 5]
        ])
          a.move(
            x,
            0.9,
            z,
            g => {
              const Q = [];
              for (let j = 0; j <= 8; j++) Q.push([sin(j * 0.9 + x) * 0.25, (j / 8) * h, 0]);
              g.pipe(Q, 0.1, '#3fa35c', 5);
              for (let j = 1; j < 9; j++)
                for (const s of [-1, 1])
                  g.blob(0.5, 0.1, 0.2, s * 0.45 + Q[j][0], Q[j][1], 0, j % 2 ? '#3fa35c' : '#5fbf4a', { n: 8, m: 4 });
            },
            (g, t) => {
              g.rotation.z = sin(t * 0.8 + x) * 0.09;
            }
          );
        k.at(1.2, 0.85, -2.2, () => {
          if (r.look == 0) {
            THINGS.clam.make(k, a);
          } else if (r.look == 1) k.at(0, -0.4, 0, () => THINGS.wreck.make(k, a), 0.9);
          else if (r.look == 2) k.at(0, 0, 0, () => THINGS.seacastle.make(k, a), 0, 0, 0, 0.78);
          else k.at(0, 0, 0, () => THINGS.ruins.make(k, a), 0, 0, 0, 0.9);
        });
        k.at(-5.4, 0.9, 0.8, () => {
          k.lathe(
            [
              [0.9, 0],
              [0.6, 0.9],
              [0.34, 1.2]
            ],
            'slate',
            10
          );
          k.on('b', () =>
            k.lathe(
              [
                [0.32, 1.18],
                [0, 1.1]
              ],
              'orange',
              9
            )
          );
        });
        for (let i = 0; i < 10; i++)
          k.blob(0.4 + a.r() * 0.4, 0.3, 0.4, a.r() * 22 - 11, 0.95, 1.5 + a.r() * 2.6, a.pick(['#c9ccd4', '#9aa3b2', '#e9d6ae']), {
            e: 0.6,
            f: 0.7,
            n: 8,
            m: 5
          });
        k.on('v', () => {
          k.box(25.4, H1 - 0.5, 0.12, 0, 0.8, 4.8, '#d9f6ff', 0.01);
          for (const [x, w] of [
            [-8, 1.2],
            [-6.2, 0.4],
            [5, 0.8]
          ])
            k.poly(
              [
                [x, 1.4, 4.9],
                [x + w, 1.4, 4.9],
                [x + w + 3.4, 11.2, 4.9],
                [x + 3.4, 11.2, 4.9]
              ],
              [0, 0, 1],
              col('#ffffff')
            );
        });
        k.on('g', () => k.box(25.2, 0.1, 9.4, 0, H1 - 0.3, 0, '#bfeaff', 0.02));
      },
      { seed: 5 }
    );
    r.scene.add(r.fur.g);
  },
  wares(r) {
    const A = store.get('fish') || {},
      price = q => [0, 12, 40, 140, 900][q.rare];
    shop(
      'Buy a fish (' + r.pets.length + ' of ' + PETS + ')',
      Object.keys(FISHES).map(id => ({
        key: 'F' + id,
        pic: () => sample((k, a) => fishy(k, a, id)),
        o: { az: 1.1, el: 0.12 },
        n: FISHES[id].n,
        cost: price(FISHES[id]),
        f: () => {
          const c = price(FISHES[id]);
          if (r.pets.length >= PETS) return tell('The tank is full. Merge two fish first.');
          if (coins() < c) return tell('You need ' + c + ' coins. Feed your fish or go fishing.');
          pay(-c);
          const p = this.add(r, id, 1, new THREE.Vector3(random() * 8 - 4, 10.4, 1));
          p.v.y = -3;
          for (let i = 0; i < 9; i++) bubs.add(p.p.x + random() - 0.5, 10, 1 + random(), 0, -1, 0, 0.14, 1, '#dff6ff');
          sfx.bubble();
          this.save(r);
          this.wares(r);
        }
      }))
    );
  },
  // fingers: a fish under the finger is picked up, the water is fed
  grab(r, x, y) {
    let b = null,
      bd = 74;
    for (const p of r.pets) {
      const [u, v] = screenOf(p.p, roomCam),
        d = hypot(u - x, v - y) - p.s * 14;
      if (d < bd) {
        bd = d;
        b = p;
      }
    }
    if (!b) return false;
    r.drag = b;
    b.pop = 1;
    sfx.tone(500, 700, 0, 0.08, 0.15, 'triangle');
    return true;
  },
  move(r, x, y) {
    const p = r.drag;
    if (!p) return;
    ndc.set((x / vw) * 2 - 1, 1 - (y / vh) * 2);
    caster.setFromCamera(ndc, roomCam);
    const o = caster.ray.origin,
      d = caster.ray.direction,
      t = (3 - o.z) / d.z;
    p.to.set(clamp(o.x + d.x * t, -11, 11), clamp(o.y + d.y * t, 1.6, 10.6), 3);
    r.mate = this.mate(r, p, x, y);
  },
  mate(r, p, x, y) {
    let b = null,
      bd = 95;
    for (const q of r.pets)
      if (q != p && q.id == p.id && q.lv == p.lv && q.lv < 6) {
        const [u, v] = screenOf(q.p, roomCam),
          d = hypot(u - x, v - y);
        if (d < bd) {
          bd = d;
          b = q;
        }
      }
    return b;
  },
  drop(r, x, y, far) {
    const p = r.drag,
      q = r.mate;
    r.drag = r.mate = null;
    if (!p) return;
    if (far < 8) {
      this.tap(r, x, y);
      return;
    }
    if (!q) {
      const same = r.pets.some(o => o != p && o.id == p.id && o.lv == p.lv);
      if (!same) tell('No second ' + FISHES[p.id].n + ' of this size. Buy or catch one more.');
      return;
    }
    for (const o of [p, q]) {
      r.scene.remove(o.t.g);
      trash(o.t.g);
      r.pets.splice(r.pets.indexOf(o), 1);
    }
    const n = this.add(r, p.id, p.lv + 1, q.p);
    n.big = 1;
    burst(q.p.x, q.p.y, q.p.z, 30, 5, 4);
    sfx.magic();
    sfx.cheer();
    const c = 6 * 3 ** p.lv;
    pay(c);
    r.score += c;
    tell(FISHES[p.id].n + ' grew to level ' + n.lv + '! +' + c + ' coins');
    this.save(r);
    this.wares(r);
  },
  tap(r, x, y) {
    ndc.set((x / vw) * 2 - 1, 1 - (y / vh) * 2);
    caster.setFromCamera(ndc, roomCam);
    const o = caster.ray.origin,
      d = caster.ray.direction,
      t = (1 - o.z) / d.z,
      px = o.x + d.x * t,
      py = o.y + d.y * t;
    if (abs(px) > 12 || py < 1 || py > 12) return;
    for (let i = 0; i < 4; i++)
      r.food.push({ x: px + random() - 0.5, y: min(10.6, py + 1 + random() * 0.6), z: 1 + random() * 1.4 - 0.7, t: 0 });
    if (r.food.length > 40) r.food.splice(0, r.food.length - 40);
    sfx.tone(900, 700, 0, 0.05, 0.12);
  },
  step(r, dt) {
    r.fur.tick(dt);
    for (const f of r.food) {
      f.t += dt;
      f.y -= dt * (0.9 + ((f.x * 7) % 1) * 0.3);
      f.x += sin(f.t * 2.4 + f.z) * dt * 0.25;
    }
    r.food = r.food.filter(f => f.y > 1 && !f.gone);
    for (const p of r.pets) {
      const q = FISHES[p.id],
        held2 = r.drag == p;
      p.full = max(0, p.full - dt);
      let v = q.v * 1.7;
      if (!held2) {
        let b = null,
          bd = 1e9;
        if (p.full < 6)
          for (const f of r.food) {
            const d = hypot(f.x - p.p.x, f.y - p.p.y, f.z - p.p.z) + p.full;
            if (d < bd) {
              bd = d;
              b = f;
            }
          }
        if (b && bd < 13) {
          p.to.set(b.x, b.y, b.z);
          v *= 2.4;
          if (hypot(b.x - p.p.x, b.y - p.p.y, b.z - p.p.z) < 0.5 + q.L * p.s) {
            b.gone = 1;
            p.full += 2.2;
            p.pop = 1;
            pay(p.lv);
            r.eaten++;
            r.score += p.lv;
            sfx.tone(520 + p.lv * 60, 760, 0, 0.06, 0.12, 'triangle');
            chips.add(p.p.x, p.p.y + 0.8, p.p.z, 0, 2.2, 0, 0.4, 0.9, 'hot', { g: 0, grow: 0 });
          }
        } else if ((p.w -= dt) < 0) {
          p.w = 2.5 + random() * 5;
          const low = p.id == 'octo' || p.id == 'horse';
          p.to.set(random() * 21 - 10.5, low ? 1.8 + random() * 3.5 : 2.2 + random() * 8, random() * 6 - 3.4);
        }
      }
      const dx = p.to.x - p.p.x,
        dy = p.to.y - p.p.y,
        dz = p.to.z - p.p.z,
        d = hypot(dx, dy, dz) || 1;
      if (held2) {
        p.p.lerp(p.to, ease(dt, 16));
        p.v.set(dx, 0, 0);
      } else {
        const g = min(1, d / 1.5);
        p.v.lerp(_g1.set((dx / d) * v * g, (dy / d) * v * g * 0.7, (dz / d) * v * g), ease(dt, 1.8));
        for (const o of r.pets)
          if (o != p) {
            const ex = p.p.x - o.p.x,
              ey = p.p.y - o.p.y,
              ez = p.p.z - o.p.z,
              l = hypot(ex, ey, ez),
              m = (q.L * p.s + FISHES[o.id].L * o.s) * 0.8;
            if (l < m && l > 0.01) {
              p.v.x += (ex / l) * dt * 5;
              p.v.y += (ey / l) * dt * 4;
              p.v.z += (ez / l) * dt * 5;
            }
          }
        p.p.addScaledVector(p.v, dt);
      }
      const m = q.L * p.s * 0.6;
      p.p.x = clamp(p.p.x, -12 + m, 12 - m);
      p.p.y = clamp(p.p.y, 1.2 + q.H * p.s, 11.2 - q.H * p.s);
      p.p.z = clamp(p.p.z, -4 + m * 0.4, 4 - m * 0.3);
      const w = abs(p.v.x) > 0.12 || abs(p.v.z) > 0.3 ? atan2(p.v.x, p.v.z * 0.55) : p.a;
      let e = w - p.a;
      e -= round(e / 2 / PI) * 2 * PI;
      if (abs(abs(e) - PI) < 0.05) e = PI;
      p.a += e * ease(dt, held2 ? 9 : 3.2);
      p.pop = max(0, p.pop - dt * 1.6);
      const g = p.t.g,
        s = p.s * (held2 ? 1.18 : r.mate == p ? 1.16 + sin(clock * 12) * 0.06 : 1) * (1 + sin(p.pop * PI * 3) * p.pop * 0.14);
      g.position.copy(p.p);
      g.rotation.set(clamp(-p.v.y * 0.16, -0.5, 0.5), p.a, 0);
      g.scale.setScalar(s);
      p.t.a.gait = clamp(p.v.length() / 2.2, 0.55, 1.6);
      p.t.tick(dt);
      if (p.lv > 3 && random() < dt * p.lv * 0.7)
        chips.add(p.p.x + (random() - 0.5) * 2, p.p.y + (random() - 0.5), p.p.z, 0, 0.4, 0, 0.24, 0.9, 'gold', { g: 0, grow: 0, spin: 4 });
    }
    const m = new THREE.Matrix4();
    r.food.forEach((f, i) => {
      m.makeRotationY(f.t * 2 + i);
      m.setPosition(f.x, f.y, f.z);
      r.fl.setMatrixAt(i, m);
    });
    r.fl.count = r.food.length;
    r.fl.instanceMatrix.needsUpdate = true;
    r.jet = max(0, (r.jet || 0) - dt);
    if (random() < dt * (r.jet ? 40 : 5))
      bubs.add(
        -5.4 + (random() - 0.5) * (r.jet ? 14 : 0.4),
        2,
        0.8 + (random() - 0.5) * (r.jet ? 5 : 0.3),
        (random() - 0.5) * 0.3,
        2.6,
        0,
        0.08 + random() * 0.13,
        3.4,
        '#dff6ff',
        { drag: 0, grow: 0 }
      );
    const top = max($('#info').getBoundingClientRect().bottom, vw < 900 ? $('#left').getBoundingClientRect().bottom : 0) + 12,
      low = vh - $('#shop').getBoundingClientRect().top + 14;
    frameRoom(27.6, 13.6, 0, 6.1, 0, 0.07, top, low);
  },
  pose(r, o) {
    o.p.set(0, 60, 0);
    o.q.identity();
    o.fov = 50;
  },
  hud(r) {
    return { v: coins(), s: r.pets.length + ' fish · best one level ' + max(1, ...r.pets.map(p => p.lv)) };
  },
  end(r) {
    this.save(r);
    leaveRoom(r);
  }
};

/* ----- The merging yard: two engines of the same kind make the next one ----- */
const YARD = [
  ['puff', 'Kettle', {}],
  ['toot', 'Toot', {}],
  ['quack', 'Quack', {}],
  ['moo', 'Moo', {}],
  ['chomp', 'Chomp', {}],
  ['bubbles', 'Bubbles', {}],
  ['sprinkle', 'Sprinkle', {}],
  ['zoom', 'Zoom', {}],
  ['bolt', 'Bolt', {}],
  ['toot', 'Party Toot', { c: 'purple', c2: 'yellow', hat: 'party', st: 'stars', face: 'grin' }],
  ['zoom', 'Star racer', { c: 'black', c2: 'yellow', eye: 'star', st: 'bolts', wc: 'yellow', front: 'lamps' }],
  ['chomp', 'Dragon king', { c: 'red', c2: 'yellow', hat: 'crown', st: 'flames', front: 'drill', wc: 'yellow' }],
  ['sprinkle', 'Rainbow star', { c: 'rainbow', c2: 'white', hat: 'propeller', eye: 'star', smoke: 'rainbow' }],
  [
    'bolt',
    'Golden giant',
    { c: 'yellow', c2: 'white', hat: 'crown', eye: 'sun', st: 'stars', front: 'grille', wc: 'white', smoke: 'stars' }
  ]
];
const yardTrain = n => newTrain(YARD[n - 1][0], { ...YARD[n - 1][2], name: '' });
GAMES.merge = {
  n: 'Merge trains',
  room: 1,
  unit: 'coins',
  raw: 1,
  acts: ['buy', 'auto5', 'send'],
  tip: [
    'Drag an engine onto one that looks the same: they merge into a better one. Engines earn coins.',
    'Drag an engine onto one that looks the same: they merge into a better one. Engines earn coins.'
  ],
  ACTS: {
    buy: ['plus', 'New engine', (b, r) => GAMES.merge.buy(r)],
    auto5: [
      'spin',
      'Auto merge',
      (b, r) => {
        r.auto = !r.auto;
        b.setAttribute('aria-pressed', r.auto);
        tell(r.auto ? 'Engines now merge by themselves' : 'You merge by hand now');
      }
    ],
    send: [
      'go',
      'Best to railway',
      (b, r) => {
        const n = max(...r.slots.map(q => (q ? q.lv : 0)));
        if (n < 1) return;
        if (trains.length >= LAMPS) return tell('Eight trains is the most on your railway. Put one away there first.');
        keep();
        const t = addTrain(yardTrain(n));
        changed();
        sfx.horn(t.d.horn);
        tell(YARD[n - 1][1] + ' is on your railway now!');
      }
    ]
  },
  start(r) {
    const s = (r.scene = room('#7cc46a')),
      D = store.get('yard') || {};
    document.body.classList.add('inside', 'yard');
    r.tall = vw < vh;
    r.cols = r.tall ? 3 : 4;
    r.rows = r.tall ? 4 : 3;
    r.top = clamp(D.top | 0, 1, YARD.length);
    r.n = max(0, D.n | 0);
    r.gift = 6;
    r.slots = Array(12).fill(null);
    const L = Array.isArray(D.s) ? D.s : [1, 1, 0, 1, 1, 2];
    r.pads = Array.from({ length: 12 }, (_, i) => {
      const x = ((i % r.cols) - (r.cols - 1) / 2) * 6.1,
        z = (floor(i / r.cols) - (r.rows - 1) / 2) * 6.4;
      return { x, z };
    });
    this.ground(r);
    L.slice(0, 12).forEach((lv, i) => {
      if (lv > 0) this.put(r, i, clamp(lv | 0, 1, YARD.length));
    });
    r.sum = 0;
    $('#shop').hidden = true;
    this.tour(r);
  },
  ground(r) {
    const w = r.cols * 6.1 + 8.5,
      d = r.rows * 6.4 + 8.5;
    r.w = w;
    r.d = d;
    const t = toy(
      (k, a) => {
        k.box(w + 90, 0.5, d + 90, 0, -1.7, 0, '#6bb556', 0.02);
        k.box(w, 1.2, d, 0, -1.2, 0, '#5cb846', 0.2);
        k.studs(floor(w) - 1, floor(d) - 1, 0, 0, 0, '#66c24e');
        r.pads.forEach(({ x, z }, i) => {
          k.box(4.6, 0.26, 5.6, x, 0.02, z, '#6f7a88', 0.1);
          k.box(3, 0.1, 5.2, x, 0.28, z, '#c9b48a', 0.03);
          for (let j = 0; j < 5; j++) k.box(2.7, 0.12, 0.5, x, 0.36, z - 2 + j, '#8f5631', 0.03);
          for (const s of [-1, 1]) k.box(0.2, 0.16, 5.2, x + s * 0.76, 0.46, z, 'steel', 0.03);
          k.box(2.6, 0.7, 0.3, x, 0.3, z - 2.7, 'red', 0.06);
        });
        const T = [...Array(96)].map((_, i) => this.loop(r, i / 96));
        for (let i = 0; i < 96; i++) {
          const p = T[i];
          if (i % 2 == 0) k.at(p.x, 0.16, p.z, () => k.box(2.6, 0.14, 0.5, 0, 0, 0, '#8f5631', 0.03), p.a);
        }
        for (const s of [-1, 1])
          k.pipe(
            T.map(p => [p.x + cos(p.a) * s * 0.76, 0.42, p.z - sin(p.a) * s * 0.76]),
            0.1,
            'steel',
            5,
            1
          );
        for (const [x, z, f] of [
          [-w / 2 - 4, -d / 2 + 3, pine],
          [w / 2 + 4, -d / 2 + 5, tree],
          [-w / 2 - 5, d / 2 - 6, tree],
          [w / 2 + 5, d / 2 - 4, pine],
          [-w / 2 - 7, -2, pine],
          [w / 2 + 8, 1, tree]
        ])
          f(k, a, x, -1.2, z, 1.4);
      },
      { seed: 4 }
    );
    r.scene.add(t.g);
    r.box = Array.from({ length: 1 }, () => 0);
  },
  // a rounded loop round the yard; u from 0 to 1
  loop(r, u) {
    const X = r.w / 2 - 2,
      Z = r.d / 2 - 2,
      q = 3.4,
      a = 2 * (X - q),
      b = 2 * (Z - q),
      c = (PI * q) / 2,
      L = 2 * a + 2 * b + 4 * c;
    let s = (((u % 1) + 1) % 1) * L;
    const P = [
      [a, -X + q, -Z, 1, 0],
      [c, X - q, -Z + q, -PI / 2],
      [b, X, -Z + q, 0, 1],
      [c, X - q, Z - q, 0],
      [a, X - q, Z, -1, 0],
      [c, -X + q, Z - q, PI / 2],
      [b, -X, Z - q, 0, -1],
      [c, -X + q, -Z + q, PI]
    ];
    for (const [l, x, z, m, n] of P) {
      if (s > l) {
        s -= l;
        continue;
      }
      if (n != null) return { x: x + m * s, z: z + n * s, a: atan2(m, n), L };
      const t = m + s / q;
      return { x: x + cos(t) * q, z: z + sin(t) * q, a: atan2(-sin(t), cos(t)), L };
    }
    return { x: -X + q, z: -Z, a: PI / 2, L };
  },
  engine(n) {
    const d = yardTrain(n),
      T = LOCOS[d.b];
    return toy(
      (k, a) => {
        dressLoco(k, d.c && d.c != 'rainbow' ? d.c : d.c ? 'hot' : T.c, a, d);
        for (const z of T.ax)
          for (const s of [-1, 1])
            k.at(
              s * 0.84,
              WR,
              z,
              () => {
                k.lathe(
                  [
                    [WR, 0],
                    [WR, 0.16],
                    [0.1, 0.2]
                  ],
                  '#3d414f',
                  14
                );
                k.lathe(
                  [
                    [WR - 0.08, 0.19],
                    [0.1, 0.24]
                  ],
                  d.wc || T.wc,
                  12
                );
              },
              0,
              0,
              (-s * PI) / 2
            );
      },
      { seed: n * 5 + ((random() * 9) | 0) }
    );
  },
  // the best engine drives round the yard
  tour(r) {
    if (r.show) {
      r.scene.remove(r.show.g);
      trash(r.show.g);
    }
    r.show = this.engine(r.top);
    r.scene.add(r.show.g);
    if (!r.car) {
      r.car = [0, 1].map(i => {
        const t = toy((k, a) => {
          WAGONS.coach.make(k, i ? 'yellow' : 'sky', a);
          k.box(1.9, 0.36, 3.1, 0, 0.55, 0, INK, 0.07, 1);
        });
        r.scene.add(t.g);
        return t;
      });
    }
    r.u = r.u || 0;
  },
  put(r, i, lv, how) {
    const q = { lv, t: this.engine(lv), i, pop: how ? 1 : 0, y: 0, x: r.pads[i].x, z: r.pads[i].z, w: random() * 2 };
    r.scene.add(q.t.g);
    r.slots[i] = q;
    return q;
  },
  cost(r) {
    return round(8 * 1.13 ** r.n);
  },
  free(r) {
    const F = r.slots.map((q, i) => (q ? -1 : i)).filter(i => i >= 0);
    return F.length ? F[(random() * F.length) | 0] : -1;
  },
  buy(r) {
    const c = this.cost(r),
      i = this.free(r);
    if (i < 0) return tell('The yard is full. Merge two engines first.');
    if (coins() < c) return tell('A new engine costs ' + short(c) + ' coins');
    pay(-c);
    r.n++;
    this.put(r, i, max(1, min(r.top - 5, 1 + floor(r.n / 14))), 1);
    sfx.pop();
    this.save(r);
  },
  save(r) {
    store.set('yard', { s: r.slots.map(q => (q ? q.lv : 0)), top: r.top, n: r.n });
  },
  spot(r, x, y) {
    ndc.set((x / vw) * 2 - 1, 1 - (y / vh) * 2);
    caster.setFromCamera(ndc, roomCam);
    const o = caster.ray.origin,
      d = caster.ray.direction,
      t = (1.4 - o.y) / d.y;
    return { x: o.x + d.x * t, z: o.z + d.z * t };
  },
  near(r, p) {
    let b = -1,
      bd = 3.9;
    r.pads.forEach((q, i) => {
      const d = hypot(q.x - p.x, q.z - p.z);
      if (d < bd) {
        bd = d;
        b = i;
      }
    });
    return b;
  },
  grab(r, x, y) {
    const i = this.near(r, this.spot(r, x, y));
    if (i < 0 || !r.slots[i]) return false;
    r.drag = r.slots[i];
    sfx.tone(420, 620, 0, 0.08, 0.15, 'triangle');
    return true;
  },
  move(r, x, y) {
    if (r.drag) r.at = this.spot(r, x, y);
  },
  drop(r, x, y, far) {
    const q = r.drag;
    r.drag = null;
    r.at = null;
    if (!q) return;
    if (far < 8) {
      q.pop = 1;
      const d = yardTrain(q.lv);
      sfx.horn(d.horn);
      return tell(YARD[q.lv - 1][1] + ', level ' + q.lv + ' of ' + YARD.length);
    }
    const j = this.near(r, this.spot(r, x, y)),
      o = j < 0 ? null : r.slots[j];
    if (j < 0 || o == q) return;
    if (o && o.lv == q.lv && q.lv < YARD.length) return this.join(r, q, o);
    r.slots[q.i] = o;
    if (o) o.i = q.i;
    r.slots[j] = q;
    q.i = j;
    sfx.click();
    this.save(r);
  },
  join(r, a, b) {
    const i = b.i,
      lv = a.lv + 1;
    for (const q of [a, b]) {
      r.scene.remove(q.t.g);
      trash(q.t.g);
      r.slots[q.i] = null;
    }
    const n = this.put(r, i, lv, 1),
      p = r.pads[i];
    burst(p.x, 2, p.z, 26, 9, 4);
    sfx.magic();
    const c = lv * lv * 3;
    pay(c);
    r.score += c;
    if (lv > r.top) {
      r.top = lv;
      this.tour(r);
      tell('New engine: ' + YARD[lv - 1][1] + '!');
      sfx.cheer();
      setTimeout(() => sfx.horn(yardTrain(lv).horn), 400);
      burst(p.x, 3, p.z, 40, 13, 7);
      best('merge', lv);
    }
    this.save(r);
    return n;
  },
  step(r, dt) {
    r.sum += dt;
    if (r.sum > 1.6) {
      r.sum = 0;
      for (const q of r.slots)
        if (q) {
          const c = 2 ** (q.lv - 1);
          pay(c);
          q.hop = 1;
          chips.add(q.x, 3.4, q.z, (random() - 0.5) * 1.5, 4, 0, 0.5, 0.8, 'gold', { g: 6, grow: 0, spin: 7 });
        }
    }
    r.gift -= dt;
    if (r.gift < 0) {
      r.gift = 13;
      const i = this.free(r);
      if (i >= 0) {
        this.put(r, i, max(1, r.top - 4 - ((random() * 2) | 0)), 1);
        sfx.pop();
        if (!r.told) {
          r.told = 1;
          tell('A present: a new engine!');
        }
        this.save(r);
      }
    }
    if (r.auto && !r.drag && (r.wait = (r.wait || 0) - dt) < 0) {
      r.wait = 1;
      const L = r.slots.filter(Boolean).sort((a, b) => a.lv - b.lv);
      for (let i = 0; i + 1 < L.length; i++)
        if (L[i].lv == L[i + 1].lv && L[i].lv < YARD.length) {
          this.join(r, L[i], L[i + 1]);
          break;
        }
      if (coins() > this.cost(r) * 3 && this.free(r) >= 0 && random() < 0.5) this.buy(r);
    }
    for (const q of r.slots)
      if (q) {
        const h = r.drag == q,
          p = r.pads[q.i],
          tx = h && r.at ? r.at.x : p.x,
          tz = h && r.at ? r.at.z + 0.6 : p.z,
          k = ease(dt, h ? 22 : 11);
        q.x = lerp(q.x, tx, k);
        q.z = lerp(q.z, tz, k);
        q.y = lerp(q.y, h ? 1.7 : 0, ease(dt, 13));
        q.pop = max(0, q.pop - dt * 1.5);
        q.hop = max(0, (q.hop || 0) - dt * 2.6);
        const mate = r.drag && r.drag != q && r.drag.lv == q.lv,
          u = 1 - q.pop,
          s = (q.pop > 0 ? max(0.05, 1 - cos(u * PI * 2.3) * Math.exp(-u * 4.6)) : 1) * (mate ? 1.06 + sin(clock * 10) * 0.05 : 1) * 0.98;
        q.t.g.position.set(q.x, 0.56 + q.y + abs(sin(q.hop * PI)) * 0.35, q.z);
        q.t.g.rotation.y = h ? sin(clock * 6) * 0.06 : 0;
        q.t.g.scale.setScalar(s);
        q.t.a.tr.joy = q.hop * 0.6;
        q.t.tick(dt, 0);
      }
    r.u += dt * 0.034;
    const L = this.loop(r, 0).L;
    [r.show, ...r.car].forEach((t, i) => {
      const p = this.loop(r, r.u - (i * 4.4) / L);
      t.g.position.set(p.x, 0.5, p.z);
      t.g.rotation.y = p.a;
      t.a.tr.v = 5;
      t.a.tr.roll = r.u * 260;
      t.tick(dt);
    });
    if ((r.puff = (r.puff || 0) - dt) < 0) {
      r.puff = 0.3;
      const g = r.show.g,
        T = LOCOS[YARD[r.top - 1][0]].stack;
      _v.set(...T).applyMatrix4(g.matrixWorld);
      puffs.add(_v.x, _v.y, _v.z, 0, 2, 0, 0.4, 1.3, 'white', { drag: 0.9 });
    }
    const top = $('#info').getBoundingClientRect().bottom + 6,
      B = $('#left').getBoundingClientRect(),
      low = vw < 900 ? vh - B.top + 8 : 26;
    frameRoom(r.w + 1.5, r.d * 0.86 + 3, 0, 0.6, r.tall ? 0.6 : 0.9, r.tall ? 1.02 : 0.98, top, low);
    const b = $('#acts [data-a=buy] span'),
      c = 'New · ' + short(this.cost(r));
    if (b && b.textContent != c) b.textContent = c;
  },
  pose(r, o) {
    o.p.set(0, 60, 0);
    o.q.identity();
    o.fov = 50;
  },
  hud(r) {
    return {
      v: coins(),
      s:
        'Best engine: ' +
        YARD[r.top - 1][1] +
        ' (' +
        r.top +
        ' of ' +
        YARD.length +
        ') · +' +
        short(r.slots.reduce((s, q) => s + (q ? 2 ** (q.lv - 1) : 0), 0)) +
        ' every beat'
    };
  },
  end(r) {
    this.save(r);
    leaveRoom(r);
  }
};

/* ----- People express: bring people from station to station with a real train ----- */
const STOPS = ['Rose', 'Sun', 'Moon', 'Lake', 'Hill', 'Star', 'River', 'Garden', 'Market', 'Sea'];
// the way over the rails to square i: how far it is, and which way to turn at the first fork
function wayBy(t, goal) {
  const P = t.path,
    g = t.dir > 0 ? P[P.length - 1] : P[0],
    b = t.dir > 0 ? g.b : g.a,
    i0 = g.i;
  if (P.some(q => q.i == goal) && t.v < 2) return { n: 0 };
  const Q = [[i0, b, null, 0]],
    seen = new Set([i0 * 4 + b]);
  while (Q.length) {
    const [i, d, first, n] = Q.shift();
    if (d < 0 || n > 400) continue;
    const j = nb(i, d),
      e = opp(d);
    if (j < 0 || !((cells[j].t >> e) & 1)) continue;
    if (j == goal) return { n: n + 1, turn: first, d: first && first.d };
    const o = sides(cells[j].t).filter(x => x != e),
      L = o.length == 3 ? [d] : o;
    for (const x of L) {
      const k = j * 4 + x;
      if (seen.has(k)) continue;
      seen.add(k);
      Q.push([j, x, first || (o.length == 2 ? { i: j, x, w: x == (d + 3) % 4 ? 'L' : x == (d + 1) % 4 ? 'R' : '' } : null), n + 1]);
    }
  }
  return null;
}
function startJob(r) {
  const L = [...stops];
  if (!L.length) {
    tell('There is no station beside a track yet. Put one there first.');
    return;
  }
  r.job = { L, n: 0, got: 0, left: 210, people: 4 + ((random() * 5) | 0), sign: pointer3() };
  r.job.sign.scale.setScalar(2.4);
  scene.add(r.job.sign);
  nextJob(r);
  r.t.man.auto = false;
}
function nextJob(r) {
  const j = r.job,
    t = r.t;
  let L = j.L.filter(i => i != j.at)
    .map(i => [i, wayBy(t, i)])
    .filter(q => q[1]);
  if (!L.length) L = j.L.map(i => [i, wayBy(t, i)]).filter(q => q[1]);
  if (!L.length) {
    j.at = j.L[0];
  } else j.at = L[(random() * L.length) | 0][0];
  j.people = 3 + ((random() * 7) | 0);
  tell('Bring ' + j.people + ' people to ' + STOPS[j.L.indexOf(j.at) % 10] + ' station');
}
function jobStep(r, dt) {
  const j = r.job,
    t = r.t,
    m = t.man;
  if (r.done || !m) return;
  j.left -= dt;
  j.sign.position.set(cx(j.at), 12 + sin(clock * 4) * 0.5, cz(j.at));
  j.sign.rotation.set(PI / 2, clock * 1.4, 0);
  if ((j.look = (j.look || 0) - dt) < 0) {
    j.look = 0.4;
    j.way = wayBy(t, j.at);
    if (m.auto && j.way && j.way.turn && !m.turn) m.turn = j.way.turn.w || '-';
  }
  const here = t.halt === j.at || (t.wait > 0 && t.path.some(g => g.i == j.at));
  if (here && !j.on) {
    j.on = 1;
    j.n++;
    j.got += j.people;
    r.score += j.people * 10;
    const p = t.cars[0].g.position;
    burst(p.x, p.y + 4, p.z, 30, 9, 5);
    sfx.cheer();
    pay(j.people);
    if (j.n >= 5) return finishJob(r);
    j.left += 25;
    setTimeout(() => {
      if (ride == r) nextJob(r);
    }, 900);
  } else if (!here) j.on = 0;
  if (j.left <= 0) finishJob(r);
}
function finishJob(r) {
  const j = r.job;
  r.p = r.t.cars[0].g.position;
  showResult({
    k: 'express',
    n: r.score + max(0, round(j.left)),
    title: j.n >= 5 ? 'Everybody is home!' : 'Time is up',
    stars: j.n >= 5 ? starsFor(j.left, -1, 60, 120) : starsFor(j.n, 1, 3, 9),
    lines: [j.got + ' people at ' + j.n + ' stations', '+' + j.got + ' coins'],
    unit: ' points'
  });
}
const jobNote = r => {
  const j = r.job,
    w = j.way,
    n = STOPS[j.L.indexOf(j.at) % 10] + ' station';
  return (
    j.people +
    ' people to ' +
    n +
    (w
      ? w.n
        ? ' · ' +
          w.n * 8 +
          ' m' +
          (w.turn && w.n ? (w.turn.w == 'L' ? ' · fork: left' : w.turn.w == 'R' ? ' · fork: right' : ' · fork: straight') : '')
        : ' · stop here'
      : ' · no way there') +
    ' · ' +
    max(0, ceil(j.left)) +
    ' s'
  );
};
