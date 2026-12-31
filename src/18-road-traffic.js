/* ===== Road traffic: autos, cars and people that wait at the fatak ===== */
const RIDES = {
  auto: {
    half: 1,
    v: 3.1,
    make(k) {
      k.box(1.55, 0.75, 2.1, 0, 0.32, -0.05, 'green', 0.16);
      k.box(1.2, 0.8, 0.5, 0, 0.4, 0.95, 'green', 0.2);
      k.box(1.6, 0.3, 1.75, 0, 1.75, -0.1, 'yellow', 0.13, 1);
      for (const s of [-1, 1]) {
        k.box(0.12, 0.8, 0.12, s * 0.7, 1, 0.68, 'yellow', 0.03);
        k.box(0.12, 0.8, 0.9, s * 0.72, 1, -0.5, 'yellow', 0.03);
        k.on('b', () => k.ball(0.12, s * 0.35, 0.95, 1.22, '#fff0b8', 7));
        k.at(s * 0.72, 0.3, -0.6, () => k.cyl(0.3, 0.18, 0, -0.09, 0, INK_, { n: 12 }), 0, 0, PI / 2);
      }
      k.on('w', () => k.box(1.3, 0.7, 0.06, 0, 1.02, 0.7, '#cfeeff', 0.02));
      k.at(0, 0.3, 0.95, () => k.cyl(0.3, 0.18, 0, -0.09, 0, INK_, { n: 12 }), 0, 0, PI / 2);
      k.box(1.1, 0.3, 0.4, 0, 0.95, -0.35, 'brown', 0.06);
    }
  },
  car: {
    half: 1.1,
    v: 3.8,
    make(k, c) {
      k.blob(0.82, 0.42, 1.12, 0, 0.62, 0, c, { e: 0.5, f: 0.5, n: 18, m: 10 });
      k.blob(0.66, 0.42, 0.62, 0, 1.08, -0.1, 'white', { e: 0.5, f: 0.5, n: 16, m: 8 });
      k.on('w', () => {
        k.blob(0.69, 0.3, 0.5, 0, 1.08, -0.1, '#cfeeff', { e: 0.4, f: 0.4, n: 16, m: 6 });
      });
      for (const s of [-1, 1]) {
        k.on('b', () => k.ball(0.12, s * 0.48, 0.68, 1.06, '#fff0b8', 7));
        for (const z of [-0.65, 0.65]) k.at(s * 0.8, 0.3, z, () => k.cyl(0.3, 0.2, 0, -0.1, 0, INK_, { n: 12 }), 0, 0, PI / 2);
      }
    }
  },
  bus: {
    half: 1.7,
    v: 2.9,
    make(k, c) {
      k.box(1.75, 1.9, 3.4, 0, 0.4, 0, c, 0.2);
      k.box(1.8, 0.22, 3.44, 0, 0.95, 0, 'white', 0.04);
      k.box(1.6, 0.16, 3, 0, 2.3, 0, 'white', 0.06);
      k.on('w', () => {
        for (const s of [-1, 1]) for (let i = 0; i < 4; i++) k.box(0.06, 0.62, 0.58, s * 0.88, 1.32, -1.12 + i * 0.75, '#ffd15a', 0.02);
        k.box(1.4, 0.72, 0.06, 0, 1.25, 1.71, '#cfeeff', 0.02);
      });
      for (const s of [-1, 1]) {
        k.on('b', () => k.ball(0.13, s * 0.6, 0.75, 1.7, '#fff0b8', 7));
        for (const z of [-1.05, 1.05]) k.at(s * 0.82, 0.34, z, () => k.cyl(0.34, 0.2, 0, -0.1, 0, INK_, { n: 12 }), 0, 0, PI / 2);
      }
    }
  },
  truck: {
    half: 1.6,
    v: 2.7,
    make(k) {
      k.box(1.6, 1.5, 1.05, 0, 0.45, 1, 'orange', 0.14);
      k.box(1.7, 0.3, 1.15, 0, 1.95, 1, 'yellow', 0.1);
      k.box(1.75, 0.9, 2.1, 0, 0.55, -0.6, 'blue', 0.08);
      for (let i = 0; i < 5; i++) for (const s of [-1, 1]) k.box(0.06, 0.3, 0.3, s * 0.89, 0.85, -1.4 + i * 0.4, RAINBOW[i], 0.02);
      for (let i = 0; i < 8; i++)
        k.ball(0.34, ((i % 3) - 1) * 0.5, 1.55 + (i % 2) * 0.15, -1.3 + ((i / 3) | 0) * 0.6, ['#f7a23b', '#ffd04a', '#6cc04a'][i % 3], 7);
      k.on('w', () => k.box(1.3, 0.6, 0.06, 0, 1.15, 1.53, '#cfeeff', 0.02));
      for (const s of [-1, 1]) {
        k.on('b', () => k.ball(0.12, s * 0.55, 0.75, 1.53, '#fff0b8', 7));
        for (const z of [-1, 0.9]) k.at(s * 0.8, 0.34, z, () => k.cyl(0.34, 0.2, 0, -0.1, 0, INK_, { n: 12 }), 0, 0, PI / 2);
      }
    }
  }
};
let movers = [],
  roads = '';
class Mover {
  constructor(kind, n, places) {
    this.kind = kind;
    const k = new Kit(),
      r = RIDES[kind],
      a = ctx(k, new THREE.Group(), { seed: n * 57 + 3 });
    if (r) r.make(k, ['red', 'sky', 'purple', 'hot', 'teal', 'white'][n % 6]);
    else person(k, 0, 0, 0, CLOTHES[n % 8], a, 0.95 + (n % 3) * 0.06, 0);
    this.g = k.mesh();
    scene.add(this.g);
    this.off = r ? 1.06 : 2.58;
    this.half = r ? r.half : 0.3;
    this.max = r ? r.v : 1.15 + (n % 4) * 0.2;
    this.v = 0;
    this.n = n;
    this.y = null;
    const dry = places.filter(p => cells[p].o == 'road'),
      P = dry.length ? dry : places,
      i = (this.i = P[(n * 7 + (r ? 0 : 3)) % P.length]),
      s = sides(roadSides(i));
    this.a = s[n % s.length];
    this.pick();
    this.u = dry.length ? (((n * 37) % 10) / 10) * segLen(this.a, this.b) : 0;
  }
  pick() {
    const o = sides(roadSides(this.i)).filter(d => d != this.a);
    this.b = o.length ? o[(random() * o.length) | 0] : -1;
  }
  step(dt) {
    if (!cells[this.i]) return; // the board just became smaller, new traffic comes in a moment
    // stop line in front of a closed fatak, seen from this square or the one before it
    let want = this.max,
      L = segLen(this.a, this.b);
    const line = 1.62 - this.half,
      shut = i => i >= 0 && cells[i] && cells[i].a == 'fatak' && built[i] && built[i].a.busy,
      j = this.b >= 0 ? nb(this.i, this.b) : -1,
      left = shut(this.i) ? line - this.u : shut(j) && roadSides(this.i) ? L - this.u + line : 99;
    if (left > -0.32 && left < 6) want = left < 0.04 ? 0 : min(want, sqrt(9 * left));
    const g = this.g.position;
    for (const q of movers)
      if (q != this && !q.kind == !this.kind && q.hx * this.hx + q.hz * this.hz > 0.3) {
        const x = q.g.position.x - g.x,
          z = q.g.position.z - g.z,
          d = hypot(x, z);
        if (d < this.half + q.half + (this.kind == 'person' ? 0.25 : 0.7) && x * this.hx + z * this.hz > d * 0.8) want = 0;
      }
    this.v += clamp(want - this.v, -dt * 12, dt * 4);
    this.u += this.v * dt;
    if (this.u >= L) {
      this.u -= L;
      if (this.b < 0) {
        this.b = this.a;
        this.a = -1;
      } else {
        const j = nb(this.i, this.b),
          e = opp(this.b);
        if (j >= 0 && (roadSides(j) >> e) & 1) {
          this.i = j;
          this.a = e;
          this.pick();
        } else {
          const t = this.a;
          this.a = this.b;
          this.b = t < 0 ? -1 : t;
        }
      }
    }
    const o = spot(this.a, this.b, this.u, _a);
    this.side = this.side == null ? this.off : this.side;
    const tx = cx(this.i) + o.x + o.dz * this.off,
      tz = cz(this.i) + o.z - o.dx * this.off,
      y = atan2(o.dx, o.dz);
    this.hx = o.dx;
    this.hz = o.dz;
    if (this.y == null) {
      g.set(tx, 0, tz);
      this.y = y;
    }
    const far = hypot(tx - g.x, tz - g.z),
      k = far > 0.35 ? ease(dt, 7) : 1;
    g.x = lerp(g.x, tx, k);
    g.z = lerp(g.z, tz, k);
    let e = y - this.y;
    if (e > PI) e -= 2 * PI;
    if (e < -PI) e += 2 * PI;
    this.y += e * ease(dt, 9);
    g.y = baseY(this.i) + (this.kind == 'person' ? 0.25 + abs(sin(clock * 6 + this.n)) * 0.09 * min(1, this.v) : 0.29);
    this.g.rotation.set(0, this.y, this.kind == 'person' ? sin(clock * 6 + this.n) * 0.09 * min(1, this.v) : 0);
  }
}
function traffic() {
  // new road plan: send out new cars and people
  const P = cells.map((c, i) => i).filter(i => roadSides(i)),
    s = P.join() + '|' + P.map(roadSides).join() + W;
  if (s == roads) return;
  roads = s;
  movers.forEach(m => {
    scene.remove(m.g);
    trash(m.g);
  });
  movers = [];
  if (!P.length) return;
  const n = P.length,
    cars = clamp(round(n * 0.75), 1, 8),
    folk = clamp(round(n * 0.9), 2, 9),
    K = ['auto', 'car', 'bus', 'auto', 'truck', 'car', 'auto', 'car'];
  for (let i = 0; i < cars; i++) movers.push(new Mover(K[i], i, P));
  for (let i = 0; i < folk; i++) movers.push(new Mover('person', i, P));
}

/* ===== Birds ===== */
const birds = { on: true, amt: 1, n: 9 };
{
  const f = f => {
    const k = new Kit();
    f(k);
    return k.mesh().children[0].geometry;
  };
  birds.body = new THREE.InstancedMesh(
    f(k => {
      k.blob(0.34, 0.3, 0.72, 0, 0, 0, '#ffffff', { n: 12, m: 8 });
      k.ball(0.27, 0, 0.18, 0.66, '#ffffff', 10);
      k.at(
        0,
        0.14,
        0.88,
        () =>
          k.lathe(
            [
              [0.12, 0],
              [0, 0.34]
            ],
            'orange',
            6
          ),
        0,
        PI / 2
      );
      k.blob(0.22, 0.05, 0.4, 0, 0.04, -0.86, '#ffffff', { n: 8, m: 4 });
      for (const s of [-1, 1]) k.ball(0.05, s * 0.19, 0.26, 0.82, '#20222c', 5);
    }),
    MAT.p,
    birds.n
  );
  birds.wing = new THREE.InstancedMesh(
    f(k => {
      k.blob(0.72, 0.06, 0.34, 0.74, 0, 0, '#ffffff', { n: 10, m: 5 });
      k.blob(0.42, 0.05, 0.2, 1.5, 0, -0.12, '#dfe6ee', { n: 8, m: 4 });
    }),
    MAT.p,
    birds.n * 2
  );
  const c = ['white', 'sky', 'white', 'yellow', 'white', 'red', 'white', 'sky', 'hot'].map(q => new THREE.Color(...col(q)));
  for (let i = 0; i < birds.n; i++) {
    birds.body.setColorAt(i, c[i]);
    birds.wing.setColorAt(i * 2, c[i]);
    birds.wing.setColorAt(i * 2 + 1, c[i]);
  }
  for (const m of [birds.body, birds.wing]) {
    m.castShadow = true;
    m.frustumCulled = false;
    scene.add(m);
  }
}
const _o3 = new THREE.Object3D(),
  _w3 = new THREE.Object3D();
_o3.add(_w3);
_o3.rotation.order = 'YXZ';
function fly(dt) {
  birds.amt = lerp(birds.amt, birds.on ? 1 : 0, ease(dt, 2));
  const v = birds.amt > 0.02;
  birds.body.visible = birds.wing.visible = v;
  if (!v) return;
  const t = clock * 0.17,
    X = W * R + 3,
    Z = H * R + 1;
  for (let i = 0; i < birds.n; i++) {
    const row = (i + 1) >> 1,
      s = i % 2 ? 1 : -1,
      u = t - row * 0.075,
      top = max(15.5, hill.peak >= 0 ? hill.h[hill.peak] * B + 3 : 0),
      at = q => [cos(q) * X + sin(q * 2.3) * 7, top + sin(q * 1.7) * 2.6, sin(q) * Z + cos(q * 1.9) * 5],
      [x, y, z] = at(u),
      n = at(u + 0.02),
      h = atan2(n[0] - x, n[2] - z),
      w = clock * 8 + i * 1.3,
      glide = smooth(clamp(sin(clock * 0.6 + i * 0.5) * 2 + 0.6, 0, 1));
    _o3.position.set(x + cos(h) * s * row * 1.9, y + sin(clock * 1.4 + i) * 0.4, z - sin(h) * s * row * 1.9);
    _o3.rotation.set(-atan2(n[1] - y, 0.5) * 0.5, h, sin(q3(u)) * 0.2);
    _o3.scale.setScalar(birds.amt * 0.95);
    _w3.position.set(0, 0.08, 0.05);
    _w3.rotation.set(0, 0, 0);
    _o3.updateMatrixWorld(true);
    birds.body.setMatrixAt(i, _o3.matrixWorld);
    for (const q of [0, 1]) {
      const a = (0.1 + sin(w) * 0.75) * glide + 0.12;
      _w3.rotation.set(0, q ? PI : 0, q ? a : a);
      _w3.updateMatrixWorld(true);
      birds.wing.setMatrixAt(i * 2 + q, _w3.matrixWorld);
    }
  }
  birds.body.instanceMatrix.needsUpdate = birds.wing.instanceMatrix.needsUpdate = true;
}
const q3 = u => u * 2;

/* ===== Weather: petals, rain, leaves, snow or little stars, faded in and out ===== */
const FALL = {
  petals: { c: ['#ff9cc8', '#ffd0e4', '#ffffff'], v: 2.4, sway: 2.4, size: 0.5, flat: 1, k: 0.62 },
  leaves: { c: ['#f47a2c', '#e2482b', '#ffc23c'], v: 3, sway: 3, size: 0.62, flat: 1, k: 0.55 },
  snow: { c: ['#ffffff', '#ffffff', '#e8f4ff'], v: 4.2, sway: 1.5, size: 0.46, flat: 0, k: 0.9 },
  stars: { c: ['#fff3b0', '#ffffff', '#b8a5ff'], v: 0.5, sway: 0.8, size: 0.55, flat: 2, k: 0.7 }
};
const weather = { kind: null, amt: 0, rain: 0, bow: 0 };
{
  const n = SMALL ? 420 : 800,
    p = [],
    r = [];
  for (let i = 0; i < n; i++) {
    p.push(random() - 0.5, random(), random() - 0.5);
    r.push(random());
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('rnd', new THREE.Float32BufferAttribute(r, 1));
  weather.u = {
    uTime: U.uTime,
    uAmt: { value: 0 },
    uV: { value: 1 },
    uSway: { value: 1 },
    uSize: { value: 1 },
    uFlat: { value: 0 },
    uBox: { value: new THREE.Vector3(110, 32, 90) },
    uMid: { value: new THREE.Vector3() },
    uGap: { value: 0 },
    uC: { value: [0, 1, 2].map(() => new THREE.Color()) },
    k: halo.material.uniforms.k,
    uNight: U.uNight
  };
  weather.flakes = new THREE.Points(
    g,
    new THREE.ShaderMaterial({
      uniforms: weather.u,
      transparent: true,
      depthWrite: false,
      vertexShader:
        'attribute float rnd; uniform float uTime,uAmt,uV,uSway,uSize,k,uGap; uniform vec3 uBox,uMid; varying float r; varying float a; void main(){ r=rnd; vec3 p=position*uBox; p.xz=mod(p.xz-uMid.xz+uBox.xz*.5,uBox.xz)-uBox.xz*.5+uMid.xz; float t=uTime*uV*(.7+.6*rnd); p.y=mod(p.y-t,uBox.y)-2.4+uMid.y; p.x+=sin(uTime*(.6+rnd)+rnd*40.)*uSway; p.z+=cos(uTime*(.5+rnd*.7)+rnd*70.)*uSway*.7; a=smoothstep(rnd,rnd+.08,uAmt*1.08)*step(uGap,distance(p.xz,uMid.xz)); vec4 m=modelViewMatrix*vec4(p,1.); gl_PointSize=a*uSize*(.7+.6*fract(rnd*7.))*k/-m.z*1.6; gl_Position=projectionMatrix*m; }',
      fragmentShader:
        'uniform vec3 uC[3]; uniform float uTime,uFlat,uNight; varying float r; varying float a; void main(){ vec2 p=gl_PointCoord-.5; float w=uTime*(1.+r*2.)+r*30.,c=cos(w),s=sin(w); if(uFlat>.5&&uFlat<1.5){ p=vec2(c*p.x-s*p.y,s*p.x+c*p.y); p.y*=2.+sin(uTime*2.+r*50.); } if(a<.02||length(p)>.48) discard; if(uFlat>1.5){ float q=abs(p.x*p.y)*60.; if(q>.35) discard; } vec3 q=r<.4?uC[0]:r<.75?uC[1]:uC[2]; gl_FragColor=vec4(q*(1.-uNight*.12),1.); }'
    })
  );
  const q = [],
    e = [],
    N = SMALL ? 320 : 620;
  for (let i = 0; i < N; i++) {
    const x = random() - 0.5,
      y = random(),
      z = random() - 0.5;
    q.push(x, y, z, x, y, z);
    e.push(0, i / N, 1, i / N);
  }
  const h = new THREE.BufferGeometry();
  h.setAttribute('position', new THREE.Float32BufferAttribute(q, 3));
  h.setAttribute('e', new THREE.Float32BufferAttribute(e, 2));
  weather.ur = { uTime: U.uTime, uAmt: { value: 0 }, uBox: weather.u.uBox, uMid: weather.u.uMid, uGap: weather.u.uGap };
  weather.drops = new THREE.LineSegments(
    h,
    new THREE.ShaderMaterial({
      uniforms: weather.ur,
      transparent: true,
      depthWrite: false,
      vertexShader:
        'attribute vec2 e; uniform float uTime,uAmt,uGap; uniform vec3 uBox,uMid; varying float a; void main(){ vec3 p=position*uBox; p.xz=mod(p.xz-uMid.xz+uBox.xz*.5,uBox.xz)-uBox.xz*.5+uMid.xz; p.y=mod(p.y-uTime*(34.+e.y*9.),uBox.y)-2.4+uMid.y; p.y+=e.x*1.7; p.x+=e.x*.3; a=e.y<uAmt&&distance(p.xz,uMid.xz)>uGap?1.:0.; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }',
      fragmentShader: 'varying float a; void main(){ if(a<.5) discard; gl_FragColor=vec4(vec3(.86,.95,1.)*.62,.62); }'
    })
  );
  for (const m of [weather.flakes, weather.drops]) {
    m.frustumCulled = false;
    m.renderOrder = 5;
    scene.add(m);
  }
  weather.flakes.material.premultipliedAlpha = weather.drops.material.premultipliedAlpha = true;
  const k = new Kit();
  RAINBOW.forEach((c, i) => k.ring(43 - i * 1.7, 0.85, 0, 0, 0, c, { a0: 0, a1: PI, n: 40, m: 6 }));
  weather.arc = k.mesh(false);
  scene.add(weather.arc);
}
function fall(dt) {
  const f = BASES[base].fall,
    rain = f == 'rain' ? 1 : 0,
    kind = FALL[f] ? f : null,
    w = weather,
    s = CALM ? 9 : 0.8;
  w.rain = clamp(w.rain + (rain ? dt : -dt) * s, 0, 1);
  w.ur.uAmt.value = w.rain;
  const wetEye = U.uUnder.value > 0.5;
  w.drops.visible = w.rain > 0.01 && !wetEye;
  if (w.kind != kind) {
    w.amt = max(0, w.amt - dt * s * 1.4);
    if (!w.amt) {
      w.kind = kind;
      const q = FALL[kind];
      if (q) {
        w.u.uV.value = q.v;
        w.u.uSway.value = q.sway;
        w.u.uSize.value = q.size;
        w.u.uFlat.value = q.flat;
        q.c.forEach((c, i) => w.u.uC.value[i].set(c));
      }
    }
  } else w.amt = clamp(w.amt + (kind ? dt : -dt) * s * 0.8, 0, 1);
  w.u.uAmt.value = w.amt * (w.kind ? FALL[w.kind].k : 0);
  w.flakes.visible = w.amt > 0.01 && !wetEye;
  w.u.uGap.value = ride && ride.t ? 3.4 : blend > 0.5 ? 0.8 : 0;
  if (blend > 0.5) {
    w.u.uBox.value.set(64, 34, 64);
    w.u.uMid.value.set(camera.position.x, max(0, camera.position.y - 14), camera.position.z);
  } else {
    w.u.uBox.value.set(W * S + 26, 40, H * S + 26);
    w.u.uMid.value.set(0, 0, 0);
  }
  const b = rain * (1 - U.uNight.value);
  w.bow = lerp(w.bow, b, ease(dt, 1.6));
  w.arc.visible = w.bow > 0.02 && !wetEye;
  w.arc.scale.setScalar(max(1, hypot(W, H) / 13.6));
  const q = basis(cam.az, 0).f,
    far = hypot(W * R * q[0], H * R * q[2]) + 16;
  w.arc.position.set(q[0] * far, -4 - (1 - w.bow) * 44, q[2] * far);
  w.arc.rotation.y = cam.az;
}

/* ===== Life in the sea: shoals of fish, a turtle, divers, a submarine, jellyfish, pearls and rays of light ===== */
const FISH = SMALL ? 90 : 240,
  shoal = { list: [] },
  PEARLS = 12,
  pearls = { list: [], got: 0 };
let seaWas = '',
  divers = [];
{
  const g = f => {
    const k = new Kit();
    f(k);
    const q = k.mesh().children[0].geometry;
    q.keep = 1;
    return q;
  };
  shoal.m = new THREE.InstancedMesh(
    g(k => {
      k.blob(0.15, 0.27, 0.44, 0, 0, 0, '#ffffff', { n: 9, m: 6 });
      k.at(
        0,
        0,
        -0.4,
        () =>
          k.ext(
            [
              [0, 0],
              [-0.32, 0.28],
              [-0.24, 0],
              [-0.32, -0.28]
            ],
            0.07,
            0,
            0,
            0,
            '#ffffff'
          ),
        -PI / 2 + PI
      );
      k.at(
        0,
        0.24,
        -0.02,
        () =>
          k.ext(
            [
              [-0.18, 0],
              [0.16, 0],
              [-0.12, 0.2]
            ],
            0.05,
            0,
            0,
            0,
            '#dddddd'
          ),
        -PI / 2 + PI
      );
      k.blob(0.16, 0.29, 0.07, 0, 0, 0.1, '#cfcfcf', { n: 8, m: 5 });
      for (const s of [-1, 1]) {
        k.ball(0.07, s * 0.11, 0.07, 0.27, '#ffffff', 6);
        k.ball(0.045, s * 0.15, 0.07, 0.29, '#181a22', 5);
      }
    }),
    MAT.p,
    FISH
  );
  for (let i = 0; i < FISH; i++) shoal.m.setColorAt(i, new THREE.Color(1, 1, 1));
  pearls.m = new THREE.InstancedMesh(
    g(k => {
      k.blob(0.62, 0.2, 0.5, 0, 0.16, 0, '#ff9ec4', { n: 14, m: 6 });
      k.at(0, 0.24, -0.4, () => k.blob(0.62, 0.16, 0.5, 0, 0, 0.44, '#ffb9d5', { n: 14, m: 6 }), 0, -1.05);
      for (let i = -2; i <= 2; i++) k.at(0, 0.2, -0.42, () => k.rod([i * 0.1, 0.1, 0], [i * 0.22, 0.78, 0.32], 0.035, '#ffffff', 4));
      k.ball(0.24, 0, 0.42, 0.06, '#ffffff', 12);
    }),
    MAT.p,
    PEARLS
  );
  for (let i = 0; i < PEARLS; i++) pearls.m.setColorAt(i, new THREE.Color(1, 1, 1));
  for (const m of [shoal.m, pearls.m]) {
    m.frustumCulled = false;
    m.count = 0;
    scene.add(m);
  }
}
const SHAFT = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, ...ADD }),
  shafts = new THREE.Group();
scene.add(shafts);
const SWIM = {
  turtle: {
    v: 1.5,
    make(k, a) {
      k.blob(0.95, 0.42, 1.15, 0, 0.1, 0, '#3f9e4d', { n: 16, m: 8, cut: [-0.1, '#f0dc9a'] });
      for (const [x, z] of [
        [0, 0],
        [-0.45, 0.45],
        [0.45, 0.45],
        [-0.45, -0.45],
        [0.45, -0.45]
      ])
        k.blob(0.26, 0.1, 0.26, x, 0.47 - abs(x) * 0.2, z, '#2c7a3c', { n: 6, m: 4 });
      k.blob(0.3, 0.28, 0.36, 0, 0.2, 1.35, '#8fcf6a', { n: 10, m: 7 });
      for (const s of [-1, 1]) {
        k.ball(0.08, s * 0.2, 0.32, 1.56, INK, 6);
        a.move(
          s * 0.85,
          0.05,
          0.55,
          g => g.blob(0.75, 0.08, 0.3, s * 0.6, 0, -0.1, '#8fcf6a', { n: 10, m: 5 }),
          (g, t) => {
            g.rotation.z = s * sin(t * 2.4) * 0.5;
            g.rotation.y = -s * 0.25;
          }
        );
        a.move(
          s * 0.7,
          0.02,
          -0.8,
          g => g.blob(0.36, 0.07, 0.2, s * 0.28, 0, -0.1, '#8fcf6a', { n: 8, m: 4 }),
          (g, t) => {
            g.rotation.z = s * sin(t * 2.4 + 1) * 0.4;
          }
        );
      }
    }
  },
  diver: {
    v: 1.9,
    air: 1,
    make(k, a) {
      k.at(
        0,
        0,
        0,
        () => {
          k.lathe(
            [
              [0.3, -0.5],
              [0.36, 0],
              [0.3, 0.55],
              [0.16, 0.75]
            ],
            'orange',
            10,
            1
          );
          for (const s of [-1, 1]) {
            k.cyl(0.16, 0.95, s * 0.17, -0.45, -0.36, 'yellow', { n: 9 });
            k.rod([s * 0.16, -0.45, 0], [s * 0.2, -1.3, 0.05], 0.11, '#25357a', 6);
          }
        },
        0,
        PI / 2
      );
      k.ball(0.3, 0, 0.06, 0.98, '#e2a873', 12);
      k.blob(0.27, 0.17, 0.12, 0, 0.1, 1.22, '#25357a', { n: 10, m: 6 });
      k.on('w', () => k.blob(0.21, 0.12, 0.1, 0, 0.1, 1.28, '#9fe8ff', { n: 10, m: 5 }));
      k.rod([-0.28, -0.05, 1.05], [-0.3, 0.5, 0.85], 0.05, 'red', 5);
      for (const s of [-1, 1]) {
        k.rod([s * 0.3, 0, 0.5], [s * 0.55, -0.25, 1.05], 0.09, 'orange', 6);
        a.move(
          s * 0.2,
          0,
          -1.25,
          g => {
            g.rod([0, 0, 0.1], [0, 0, -0.25], 0.1, '#25357a', 6);
            g.box(0.34, 0.06, 0.75, 0, -0.03, -0.6, 'lime', 0.02, 1);
          },
          (g, t) => {
            g.rotation.x = sin(t * 5 + (s > 0 ? PI : 0)) * 0.5;
          }
        );
      }
    }
  },
  sub: {
    v: 2.2,
    air: 1,
    make(k, a) {
      k.blob(1.25, 1.15, 2.3, 0, 0, 0, 'red', { e: 0.7, f: 0.8, n: 22, m: 14, cut: [-0.4, 'white'] });
      k.box(1.1, 0.9, 1.3, 0, 0.9, -0.1, 'red', 0.2);
      k.pipe(
        [
          [0, 1.7, -0.2],
          [0, 2.4, -0.2],
          [0, 2.5, 0.25]
        ],
        0.1,
        'yellow',
        7
      );
      k.on('w', () => {
        for (const s of [-1, 1])
          for (const z of [-0.9, 0, 0.9])
            k.at(s * 1.16, 0.15, z, () => k.tube(0.27, 0.14, 0, 0, 0, '#9fe8ff', { n: 14, b: 0.03 }), s * RIGHT);
        k.blob(0.62, 0.5, 0.3, 0, 0.1, 2.06, '#9fe8ff', { n: 16, m: 8 });
      });
      for (const s of [-1, 1]) {
        for (const z of [-0.9, 0, 0.9]) k.at(s * 1.2, 0.15, z, () => k.ring(0.3, 0.07, 0, 0, 0.06, 'yellow', { n: 14, m: 5 }), s * RIGHT);
        k.on('b', () => k.ball(0.2, s * 0.55, -0.55, 2, '#fff6cf', 9));
        k.box(1, 0.12, 0.6, s * 1.4, -0.2, -1.4, 'yellow', 0.05, 1);
      }
      a.move(
        0,
        0,
        -2.35,
        g => {
          for (let i = 0; i < 3; i++) g.at(0, 0, 0, () => g.box(0.26, 0.8, 0.08, 0, 0.05, 0, 'yellow', 0.03, 1), 0, 0, i * 2.1);
          g.ball(0.16, 0, 0, 0, 'white', 8);
        },
        (g, t) => {
          g.rotation.z = t * 9;
        }
      );
    }
  },
  whale: {
    v: 1.3,
    make(k, a) {
      k.blob(1.7, 1.35, 3, 0, 0, 0, '#3f7fc4', { e: 0.8, f: 0.8, n: 24, m: 16, cut: [-0.3, '#eef6fb'] });
      for (const s of [-1, 1]) {
        k.ball(0.17, s * 1.42, 0.1, 1.75, 'white', 9);
        k.ball(0.1, s * 1.52, 0.1, 1.82, INK, 7);
        a.move(
          s * 1.45,
          -0.5,
          0.7,
          g => g.blob(1, 0.12, 0.5, s * 0.8, 0, -0.2, '#2f68a6', { n: 12, m: 5 }),
          (g, t) => {
            g.rotation.z = s * (-0.25 + sin(t * 1.6) * 0.3);
          }
        );
      }
      k.ring(1.1, 0.06, 0, -0.25, 2.4, '#25557f', { a0: PI * 1.2, a1: PI * 1.8, n: 14, m: 5 });
      a.move(
        0,
        0.1,
        -2.7,
        g => {
          g.blob(0.45, 0.4, 0.9, 0, 0, -0.4, '#3f7fc4', { n: 12, m: 8 });
          for (const s of [-1, 1]) g.blob(0.95, 0.1, 0.5, s * 0.7, 0, -1.4, '#2f68a6', { n: 12, m: 5 });
        },
        (g, t) => {
          g.rotation.x = sin(t * 1.6) * 0.35;
        }
      );
    }
  }
};
class Swimmer {
  constructor(kind, n, free) {
    this.kind = kind;
    this.n = n;
    this.free = free;
    this.g = new THREE.Group();
    const k = new Kit(),
      a = ctx(k, this.g, { seed: n * 31 + 7 });
    SWIM[kind].make(k, a);
    const m = k.mesh();
    while (m.children.length) this.g.add(m.children[0]);
    this.anim = a.anim;
    this.g.rotation.order = 'YXZ';
    scene.add(this.g);
    const F = [...free];
    this.i = F[(n * 13 + 3) % F.length];
    this.a = -1;
    this.pick();
    this.u = 0;
    this.ry = null;
  }
  pick() {
    const o = [0, 1, 2, 3].filter(d => d != this.a && this.free.has(nb(this.i, d)));
    this.b = o.length ? o[(random() * o.length) | 0] : -1;
  }
  step(dt) {
    const v = SWIM[this.kind].v;
    this.u += v * dt;
    let L = segLen(this.a, this.b);
    if (this.u >= L) {
      this.u -= L;
      if (this.b < 0) {
        this.b = this.a;
        this.a = -1;
        if (this.b < 0) this.pick();
      } else {
        this.i = nb(this.i, this.b);
        this.a = opp(this.b);
        this.pick();
      }
    }
    const o = spot(this.a, this.b, this.u, _a),
      t = clock * 0.3 + this.n * 2.1,
      y = clamp(-7 + sin(t) * 3.4 + (this.n % 3) - 1, SEA + 1.6, this.kind == 'whale' ? -3.4 : -2.6),
      r = atan2(o.dx, o.dz);
    if (this.ry == null) {
      this.ry = r;
      this.g.position.set(cx(this.i) + o.x, y, cz(this.i) + o.z);
    }
    let e = r - this.ry;
    if (e > PI) e -= 2 * PI;
    if (e < -PI) e += 2 * PI;
    this.ry += e * ease(dt, 2.2);
    const p = this.g.position,
      q = ease(dt, 3);
    p.x = lerp(p.x, cx(this.i) + o.x, q);
    p.z = lerp(p.z, cz(this.i) + o.z, q);
    this.g.rotation.set(-(y - p.y) * 0.3, this.ry, clamp(-e * 0.5, -0.4, 0.4));
    p.y = lerp(p.y, y, q);
    for (const n of this.anim) if (n.tick) n.tick(n.g, clock + this.n, dt, 0, n.s);
    if (SWIM[this.kind].air && random() < dt * 5)
      bubs.add(
        p.x + sin(this.ry) * 1.1,
        p.y + 0.4,
        p.z + cos(this.ry) * 1.1,
        (random() - 0.5) * 0.5,
        1.8,
        (random() - 0.5) * 0.5,
        0.1 + random() * 0.1,
        min(3, (-1 - p.y) / 2.2),
        '#dff6ff',
        { drag: 0.1, grow: 0 }
      );
  }
}
function seaLife() {
  const P = cells.flatMap((c, i) => (c.g == 4 ? [i] : [])),
    s = P.length ? W + '|' + P.map(i => [i, tubeAt(i) ? cells[i].h : 9, cells[i].o]).join() : '';
  if (s == seaWas) return;
  seaWas = s;
  divers.forEach(d => {
    scene.remove(d.g);
    trash(d.g);
  });
  divers = [];
  shoal.list = [];
  pearls.list = [];
  while (shafts.children.length) {
    trash(shafts.children[0]);
    shafts.remove(shafts.children[0]);
  }
  if (!P.length) {
    shoal.m.count = pearls.m.count = 0;
    return;
  }
  const free = new Set(
      P.filter(i => !tubeAt(i) && !(cells[i].o && THINGS[cells[i].o].deep && cells[i].o != 'chest' && cells[i].o != 'coral'))
    ),
    r = rng(77);
  const n = min(FISH, P.length * 7),
    S1 = max(1, ceil(n / 7));
  for (let q = 0; q < S1; q++) {
    const i = P[(q * 7 + 2) % P.length],
      t = tubeAt(i),
      c = ['orange', 'yellow', 'hot', 'sky', 'lime', 'white', 'purple'][q % 7];
    let y = -3 - r() * 8;
    const by = [0, 1, 2, 3].map(d => nb(i, d)).find(j => j >= 0 && tubeAt(j));
    if (!t && by !== undefined) y = clamp(cells[by].h * LV + AXIS + (r() - 0.5) * 4, SEA + 1.5, -2.4);
    if (t) {
      const top = cells[i].h * LV + AXIS + TUBE + 1;
      if (top < -2.6) y = lerp(top, -1.9, r());
      else continue;
    }
    const R1 = 1.4 + r() * 2.1,
      v = (r() < 0.5 ? -1 : 1) * (0.35 + r() * 0.45),
      ox = (r() - 0.5) * 1.4,
      oz = (r() - 0.5) * 1.4;
    for (let j = 0; j < 7 && shoal.list.length < n; j++)
      shoal.list.push({
        x: cx(i) + ox,
        z: cz(i) + oz,
        y: clamp(y + (r() - 0.5) * 1.6, SEA + 0.8, -1.9),
        r: R1 * (0.75 + r() * 0.5),
        t: -j * 0.3 + r() * 0.2,
        v,
        s: 0.75 + r() * 0.7,
        c
      });
  }
  shoal.list.forEach((f, i) => shoal.m.setColorAt(i, new THREE.Color(...col(f.c))));
  shoal.m.count = shoal.list.length;
  if (shoal.m.instanceColor) shoal.m.instanceColor.needsUpdate = true;
  if (free.size) {
    const K = ['turtle', 'diver', 'sub', 'diver', 'whale', 'turtle'].slice(0, clamp(floor(free.size / 3), 1, 6));
    K.forEach((k, i) => divers.push(new Swimmer(k, i, free)));
    const F = [...free];
    for (let i = 0; i < min(PEARLS, F.length); i++) {
      const j = F[(i * 5 + 1) % F.length];
      pearls.list.push({ x: cx(j) + r() * 5 - 2.5, z: cz(j) + r() * 5 - 2.5, y: SEA + 0.02, ry: r() * 6, got: 0 });
    }
    for (let i = 0; i < F.length; i += 3) {
      const b = beam(11.4, 0.5, 2.4, '#ffffff');
      b.material = SHAFT;
      b.rotation.set(PI / 2 + 0.14, 0, 0);
      b.position.set(cx(F[i]) + r() * 4 - 2, -1, cz(F[i]) + r() * 4 - 2);
      shafts.add(b);
    }
  }
  placePearls();
}
function placePearls() {
  pearls.list.forEach((p, i) => {
    _o3.position.set(p.x, p.got ? -99 : p.y, p.z);
    _o3.rotation.set(0, p.ry, 0);
    _o3.scale.setScalar(1.15);
    _o3.updateMatrix();
    pearls.m.setMatrixAt(i, _o3.matrix);
  });
  pearls.m.count = pearls.list.length;
  pearls.m.instanceMatrix.needsUpdate = true;
}
function swim(dt) {
  if (!shoal.list.length && !divers.length) return;
  for (const d of divers) d.step(dt);
  const under = U.uUnder.value * (1 - U.uNight.value * 0.85);
  shafts.visible = under > 0.02;
  SHAFT.color.setScalar(under * 0.42);
  shoal.list.forEach((f, i) => {
    const u = clock * f.v + f.t * Math.sign(f.v),
      w = f.r + sin(u * 1.7 + f.t) * 0.4,
      h = -Math.sign(f.v) * u;
    _o3.position.set(f.x + cos(u) * w, f.y + sin(u * 2.1 + f.t * 3) * 0.35, f.z + sin(u) * w);
    _o3.rotation.set(0, atan2(-sin(u) * Math.sign(f.v), cos(u) * Math.sign(f.v)) + sin(clock * 9 + i) * 0.16, 0);
    _o3.scale.setScalar(f.s);
    _o3.updateMatrix();
    shoal.m.setMatrixAt(i, _o3.matrix);
  });
  shoal.m.instanceMatrix.needsUpdate = true;
  if (random() < dt * 9) {
    const f = shoal.list[(random() * shoal.list.length) | 0];
    if (f) bubs.add(f.x, SEA + 0.4, f.z, 0, 2.6, 0, 0.08 + random() * 0.12, 4, '#dff6ff', { drag: 0, grow: 0 });
  }
}
