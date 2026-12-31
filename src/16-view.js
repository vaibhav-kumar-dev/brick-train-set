/* ===== Camera, sunlight, day and night ===== */
const canvas = $('#view'),
  scene = new THREE.Scene(),
  camera = new THREE.PerspectiveCamera(30, 1, 0.25, 1700);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
// bright toy colours: leave dark and middle tones alone and roll off only the brightest part, so white bricks keep their shape
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace(
  'vec3 CustomToneMapping( vec3 color ) { return color; }',
  'vec3 CustomToneMapping( vec3 color ) { vec3 x = max( color, vec3( 0. ) ); return mix( x, .52 + .48 * ( 1. - exp( -( x - .52 ) / .48 ) ), step( .52, x ) ); }'
);
renderer.toneMapping = THREE.CustomToneMapping;
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.setClearColor(0, 0);
let ratio = min(devicePixelRatio || 1, SMALL ? 1.6 : 2);
const sun = new THREE.DirectionalLight('#fff', 1),
  hemi = new THREE.HemisphereLight('#eef6ff', '#e6cf9c', 0.5);
sun.castShadow = true;
sun.shadow.mapSize.setScalar(SMALL ? 1536 : 2560);
sun.shadow.bias = -0.0006;
sun.shadow.normalBias = 0.05;
sun.shadow.radius = SMALL ? 1.5 : 2.2;
const table = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), new THREE.ShadowMaterial({ color: '#5a2c00', opacity: 0.3 }));
table.rotation.x = -PI / 2;
table.position.y = -2.62;
table.receiveShadow = true;
scene.add(sun, sun.target, hemi, table, board, rim, sky3, halo, axle, puffs.m, chips.m, bubs.m);
// soft boxes of light around the set give the plastic its shine
{
  const s = new THREE.Scene(),
    add = (c, k, w, h, d, x, y, z) => {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })
      );
      m.position.set(x, y, z);
      s.add(m);
    };
  add('#cfe4f5', 0.85, 60, 60, 60, 0, 0, 0);
  add('#ffffff', 7, 16, 0.4, 14, -8, 24, 10);
  add('#ffffff', 3.4, 0.4, 18, 16, 27, 10, -4);
  add('#ffe9c4', 2.6, 24, 10, 0.4, -4, 12, 28);
  add('#c9a878', 0.5, 58, 0.4, 58, 0, -26, 0);
  const g = new THREE.PMREMGenerator(renderer);
  scene.environment = g.fromScene(s, 0.03).texture;
  g.dispose();
}
let night = 0,
  goalNight = 0,
  dim = 1;
const LIGHTING = [
  [0, '#fff0d6', 1.02, 0.3, 0.4],
  [0.5, '#ff9a55', 0.86, 0.3, 0.3],
  [1, '#8ea6ff', 0.2, 0.1, 0.13]
]; // night, sun colour, sun, sky, shine
function setNight(v) {
  goalNight = clamp(+v || 0, 0, 1);
  paintSky();
  if (wire.label) wire.label();
}
function daylight(dt) {
  if (night != goalNight) {
    night = abs(night - goalNight) < 0.004 || CALM ? goalNight : night + clamp(goalNight - night, -dt * 0.85, dt * 0.85);
    paintSky();
  }
  const j = night < 0.5 ? 0 : 1,
    a = LIGHTING[j],
    b = LIGHTING[j + 1],
    t = (night - a[0]) / (b[0] - a[0]),
    m = i => lerp(a[i], b[i], t);
  sun.color.set(a[1]).lerp(new THREE.Color(b[1]), t).convertSRGBToLinear();
  dim = lerp(dim, BASES[base].dim || 1, ease(dt, 1.5));
  sun.intensity = m(2) * dim;
  wideSky();
  hemi.intensity = m(3);
  for (const k in MAT) MAT[k].envMapIntensity = m(4) * (k == 'm' ? 0.12 : 1);
  puffs.m.material.envMapIntensity = m(4) * 0.55;
  chips.m.material.envMapIntensity = m(4);
  plaqueMat.forEach(q => (q.envMapIntensity = m(4) * 0.7));
  U.uNight.value = smooth(clamp((night - 0.28) / 0.6, 0, 1));
  BEAM.color.setScalar(U.uNight.value);
  table.material.opacity = lerp(0.34, 0.5, night);
  table.material.color.set(BASES[base].sky[1]).multiplyScalar(0.28).lerp(new THREE.Color('#0b0c30'), night);
  sunDir.set(-0.62, lerp(0.92, 0.42, sin(PI * night)), 0.58).normalize();
}
const sunDir = new THREE.Vector3(-0.5, 0.7, 0.5);
/* Shadows are sharpest where you look: near the ground the shadow picture covers only the surroundings */
let shadeR = 0;
const _sx = new THREE.Vector3(),
  _sy = new THREE.Vector3(),
  _sc = new THREE.Vector3(),
  _sd = new THREE.Vector3();
function aimShadow() {
  const full = hypot(W * R, H * R) + 12;
  let r;
  if (blend > 0.4) {
    camera.getWorldDirection(_sd);
    _sd.y = 0;
    _sd.normalize();
    _sc.copy(camera.position).addScaledVector(_sd, 34);
    _sc.y = 0;
    r = 58;
  } else {
    _sc.set(cam.x, 0, cam.z);
    r = cam.d * 0.62 + 14;
  }
  let q = full;
  while (q / 1.35 > r) q /= 1.35;
  if (q == full) _sc.set(0, 0, 0);
  const s = sun.shadow.camera;
  if (q != shadeR) {
    shadeR = q;
    s.left = s.bottom = -q;
    s.right = s.top = q;
    s.near = 10;
    s.far = 460;
    s.updateProjectionMatrix();
  }
  const t = (2 * q) / sun.shadow.mapSize.x;
  _sx.crossVectors(UP, sunDir).normalize();
  _sy.crossVectors(sunDir, _sx);
  const a = _sc.dot(_sx),
    b = _sc.dot(_sy);
  _sc.addScaledVector(_sx, round(a / t) * t - a).addScaledVector(_sy, round(b / t) * t - b);
  sun.target.position.copy(_sc);
  sun.position.copy(_sc).addScaledVector(sunDir, 200);
  sun.target.updateMatrixWorld();
}
let skyWas = '';
function paintSky() {
  const s = base + night.toFixed(2) + goalNight;
  if (s == skyWas) return;
  skyWas = s;
  const r = document.documentElement.style,
    k = BASES[base].sky;
  r.setProperty('--sky1', k[0]);
  r.setProperty('--sky2', k[1]);
  r.setProperty('--dusk', 1 - abs(night - 0.5) * 2);
  r.setProperty('--dark', smooth(clamp(night * 2 - 1, 0, 1)));
  document.body.classList.toggle('night', night > 0.62);
}

// az turns round the board, el is the height above it, d the distance, x,y,z what it looks at
const cam = { az: 0.4, el: 0.5, d: 90, x: 0, y: 0, z: 0 };
let spin = false,
  brisk = 0,
  calm = 0,
  glide = 0;
const NEAR = 13,
  FAR = 420,
  goal = { ...cam },
  inset = { t: 60, b: 90, l: 10, r: 10 };
let over = 0,
  back = 0,
  mode = 'all',
  hero = null,
  vw = 1,
  vh = 1,
  blend = 0;
function basis(az, el) {
  const f = [-sin(az) * cos(el), -sin(el), -cos(az) * cos(el)],
    r = [cos(az), 0, -sin(az)];
  return { f, r, u: [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]] };
}
// step back just far enough to see the whole board between the buttons
function fit(az, el, zoom = 1) {
  const { f, r, u } = basis(az, el),
    P = [],
    X = W * R + 1.6,
    Z = H * R + 1.6,
    F = vh / 2 / Math.tan((30 * PI) / 360),
    hw = max(80, (vw - inset.l - inset.r) / 2),
    hh = max(80, (vh - inset.t - inset.b) / 2),
    dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
  for (const x of [-X, X]) for (const z of [-Z, Z]) for (const y of [-D0, 7]) P.push([x, y, z]);
  if (hill.peak >= 0)
    P.push([((hill.peak % hill.n) + 0.5) * 2 - W * R, hill.h[hill.peak] * B * 0.8, (floor(hill.peak / hill.n) + 0.5) * 2 - H * R]);
  coasters.forEach(k => P.push(k.top));
  let c = [0, 0, 0],
    d = 100;
  for (let n = 0; n < 6; n++) {
    d = 0;
    for (const p of P) {
      const q = p.map((v, i) => v - c[i]);
      d = max(d, (abs(dot(q, r)) * F) / hw - dot(q, f), (abs(dot(q, u)) * F) / hh - dot(q, f));
    }
    let a = 1e9,
      b = -1e9,
      e = 1e9,
      g = -1e9;
    for (const p of P) {
      const q = p.map((v, i) => v - c[i]),
        z = d + dot(q, f),
        sx = dot(q, r) / z,
        sy = dot(q, u) / z;
      a = min(a, sx);
      b = max(b, sx);
      e = min(e, sy);
      g = max(g, sy);
    }
    const mx = ((a + b) / 2) * d,
      my = ((e + g) / 2) * d;
    c = c.map((v, i) => v + r[i] * mx + u[i] * my);
  }
  return { az, el, d: d * zoom, x: c[0], y: c[1], z: c[2] };
}
function wholeSet(now) {
  // pick the side from which the board fills the screen best
  if (ride) return;
  mode = 'all';
  let q = fit(0.38, 0.6);
  for (const [a, e] of [
    [1.02, 0.82],
    [1.38, 0.84]
  ]) {
    const b = fit(a, e);
    if (b.d < q.d * 0.93) q = b;
  }
  if (vw < 760) q.d *= 0.93;
  Object.assign(goal, q);
  if (now) Object.assign(cam, goal);
}
function followTrain(t, d) {
  hero = t || hero || trains[0];
  if (!hero) return wholeSet();
  mode = 'follow';
  goal.d = d || clamp(goal.d, 26, 60);
  goal.el = clamp(goal.el, 0.35, 0.8);
}
const eyeP = new THREE.Vector3(),
  eyeQ = new THREE.Quaternion(),
  _look = new THREE.Vector3(),
  pose = { p: new THREE.Vector3(), q: new THREE.Quaternion(), fov: 60 };
function moveCamera(dt) {
  if (ride && ride.scene) {
    blend = 1;
    return;
  }
  if (hero && !hero.path.length) hero = trains.find(t => t.path.length) || null;
  if (!hero && mode == 'follow') wholeSet();
  if (glide > 0 && (glide -= dt) <= 0) {
    glide = 0;
    if (mode == 'all' && !ride && !tab && hero) {
      followTrain(hero, 84);
      goal.az = 0.62;
      goal.el = 0.7;
      calm = 3.4;
    }
  }
  if (mode == 'follow') {
    // look over a mountain that stands between the eye and the train, and step back while the train is inside it
    const p = hero.cars[0].g.position,
      g = hero.path[0] && hero.point(LOCO / 2, _a),
      inside = g && hill.tun && hill.tun[hero.path[g.j].i];
    back = lerp(back, inside ? 1 : 0, ease(dt, inside ? 1.5 : 0.9));
    goal.x = p.x;
    goal.y = p.y + 1;
    goal.z = p.z;
    const w = basis(goal.az, goal.el).f;
    let shut = false;
    if (hill.peak >= 0 && !inside)
      for (let q = 3; q < 26 && !shut; q += 2.5) {
        const x = p.x - w[0] * q,
          z = p.z - w[2] * q,
          y = p.y + 1.4 - w[1] * q,
          u = floor((x + W * R) / 2),
          v = floor((z + H * R) / 2);
        if (u >= 0 && v >= 0 && u < W * 4 && v < H * 4 && hill.h[v * hill.n + u] * B > y) shut = true;
      }
    over = lerp(over, shut ? 1 : 0, ease(dt, shut ? 3 : 0.8));
  } else {
    over = lerp(over, 0, ease(dt, 2));
    back = lerp(back, 0, ease(dt, 2));
  }
  if (spin) goal.az += dt * 0.34;
  brisk = max(0, brisk - dt);
  calm = max(0, calm - dt);
  const k = CALM ? 1 : ease(dt, brisk > 0 ? 15 : calm > 0 ? 1.7 : mode == 'follow' ? 4.5 : 5);
  let da = goal.az - cam.az;
  cam.az += da * k;
  for (const q of ['el', 'd', 'x', 'y', 'z']) cam[q] += (goal[q] - cam[q]) * k;
  const { f } = basis(cam.az, lerp(cam.el, max(cam.el, 1.18), over)),
    far = cam.d * (1 + 0.9 * smooth(back));
  camera.position.set(cam.x - f[0] * far, max(cam.y - f[1] * far, 1.2), cam.z - f[2] * far);
  _look.set(cam.x, cam.y, cam.z);
  camera.up.set(0, 1, 0);
  camera.lookAt(_look);
  // riding: glide from the view of the board into the seat, and back
  blend = clamp(blend + (ride ? dt : -dt) * (CALM ? 99 : 0.95), 0, 1);
  const s = smooth(blend);
  if (ride) ridePose(dt, pose);
  if (blend > 0) {
    camera.position.lerp(pose.p, s);
    camera.quaternion.slerp(pose.q, s);
  }
  camera.fov = lerp(30, pose.fov, s);
  camera.near = blend > 0.5 ? 0.1 : clamp(cam.d * 0.02, 0.3, 4);
  camera.updateMatrixWorld();
  const c = cells[at(floor(camera.position.x / S + W / 2), floor(camera.position.z / S + H / 2))],
    under =
      c &&
      (c.g == 4 || (c.wt && landTop(gridX(camera.position.x), gridZ(camera.position.z)) * B < camera.position.y)) &&
      camera.position.y < SURFACE - 0.05
        ? 1
        : 0;
  {
    const g = ride && ride.t && ride.t.path[0] && ride.t.point(LOCO / 2, _a),
      i = g ? ride.t.path[g.j].i : -1;
    U.uCave.value = lerp(U.uCave.value, (i >= 0 && hill.tun[i]) || (tubeAt(i) && U.uNight.value > 0.3) ? 1 : 0, ease(dt, 2.5));
  }
  U.uUnder.value = clamp(U.uUnder.value + (under ? dt : -dt) * (ride && ride.cut ? 999 : 5), 0, 1);
  if (ride) ride.cut = 0;
  {
    const w = max(s, PH && PH.sky ? 1 : 0);
    wideWorld(w);
    showLand(w);
  }
  camera.setViewOffset(vw, vh, -((inset.l - inset.r) / 2) * (1 - s), -((inset.t - inset.b) / 2) * (1 - s), vw, vh);
  halo.material.uniforms.k.value = (vh * ratio) / 2 / Math.tan((camera.fov * PI) / 360);
}

/* The wide world: sky, land and far hills around the board. It is only there while you ride, walk, dive or fly. */
const wide = new THREE.Group(),
  WU = {
    a: { value: 0 },
    top: { value: new THREE.Color() },
    rim: { value: new THREE.Color() },
    land: { value: new THREE.Color() },
    half: { value: new THREE.Vector2() },
    sun: { value: sunDir },
    uNight: U.uNight,
    uSea: U.uSea,
    uUnder: U.uUnder,
    glow: { value: new THREE.Color() },
    hz: { value: 1 }
  };
{
  const V =
      'varying vec3 w; varying vec3 c; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; COL gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }',
    out = 'x=mix(x,uSea,uUnder); gl_FragColor=vec4(pow(x,vec3(1./2.2)),a);',
    head = 'uniform float a,uNight,uUnder,hz; uniform vec3 top,rim,land,uSea,sun,glow; uniform vec2 half_; varying vec3 w; varying vec3 c;',
    mat = (v, f, o) =>
      new THREE.ShaderMaterial({
        uniforms: { ...WU, half_: WU.half },
        vertexShader: V.replace('COL', v),
        fragmentShader: head + 'void main(){ vec3 x; ' + f + out + '}',
        transparent: true,
        depthWrite: false,
        ...o
      });
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(1200, 32, 20),
    mat(
      'c=position/1200.;',
      'float h=c.y; x=mix(rim,top,smoothstep(0.,.55,h)); float s=max(dot(normalize(c),sun),0.); x+=glow*(pow(s,900.)*4.+pow(s,24.)*.28); if(uNight>.05&&h>0.){ vec3 g=floor(c*170.); float r=fract(sin(dot(g,vec3(12.99,78.23,37.72)))*43758.5); x+=step(.9975,r)*uNight*smoothstep(.02,.3,h); }',
      { side: THREE.BackSide }
    )
  );
  dome.renderOrder = -12;
  const plain = new THREE.Mesh(
    new THREE.PlaneGeometry(2600, 2600),
    mat(
      '',
      'if(abs(w.x)<half_.x&&abs(w.z)<half_.y) discard; float d=distance(w,cameraPosition); vec2 g=floor(w.xz/8.); float q=fract(sin(dot(g,vec2(12.99,78.23)))*43758.5); x=land*(.93+.1*mod(g.x+g.y,2.)+.05*q); x*=1.-uNight*.86; x=mix(rim,x,exp(-d*.0032*hz));',
      { depthWrite: true }
    )
  );
  /* it hides the glass of the sea and the table under it */ plain.rotation.x = -PI / 2;
  plain.position.y = -0.72;
  plain.renderOrder = -11;
  const k = new Kit(),
    r = rng(91);
  for (let i = 0; i < 54; i++) {
    const t = (i / 54) * 2 * PI + r() * 0.1,
      far = i % 3,
      d = 250 + far * 95 + r() * 50,
      h = 16 + far * 15 + r() * 22,
      q = 38 + r() * 46;
    k.blob(q, h, q * 0.7, cos(t) * d, -4, sin(t) * d, r() < 0.5 ? '#ffffff' : '#e4e4e4', { n: 14, m: 9, e: 0.9 });
  }
  for (let i = 0; i < 90; i++) {
    const t = r() * 2 * PI,
      d = 128 + r() * 130,
      h = 5 + r() * 5;
    k.at(cos(t) * d, -0.7, sin(t) * d, () =>
      k.lathe(
        [
          [h * 0.42, 0],
          [h * 0.3, h * 0.5],
          [0, h]
        ],
        '#7c8f80',
        7,
        1
      )
    );
  }
  const g = k.mesh(false).children[0].geometry,
    hills = new THREE.Mesh(
      g,
      mat(
        'c=color*(.72+.28*max(dot(normal,normalize(vec3(-.6,.8,.5))),0.));',
        'float d=distance(w,cameraPosition); x=land*c*.94; x*=1.-uNight*.86; x=mix(rim,x,exp(-d*.0032*hz));',
        { vertexColors: true, depthWrite: true }
      )
    );
  hills.renderOrder = -10;
  wide.add(dome, plain, hills);
  wide.dome = dome;
  wide.plain = plain;
  wide.hills = hills;
  for (const m of wide.children) m.frustumCulled = false;
  wide.visible = false;
  scene.add(wide);
}
const _c1 = new THREE.Color(),
  lin = h => _c1.set(h).convertSRGBToLinear();
function wideSky() {
  // the colours follow the season and the time of day
  const D = BASES[base].dome,
    dusk = 1 - abs(night - 0.5) * 2,
    n = smooth(clamp(night * 2 - 1, 0, 1)),
    sp = base == 'space' ? 0.3 : 1,
    set = (u, day, eve, dark) =>
      u.value
        .copy(lin(day))
        .lerp(lin(eve), dusk * 0.85 * sp)
        .lerp(lin(dark), n);
  set(WU.top, D[0], '#4a3f9e', '#0a0d30');
  set(WU.rim, D[1], '#ffa267', '#252a6e');
  set(WU.land, D[2], D[2], D[2]);
  WU.glow.value.set(dusk > 0.4 ? '#ff9a4a' : '#fff2cf').multiplyScalar(1 - n);
  U.uSea.value.copy(lin(BASES[base].sea)).multiplyScalar(1 - 0.82 * n);
  WU.half.value.set(W * R + 1.3, H * R + 1.3);
  U.uHaze.value.copy(WU.rim.value);
}
function wideWorld(s) {
  wide.visible = s > 0.01;
  WU.a.value = s;
  WU.hz.value = PH ? 0.3 : ride && ride.k == 'movie' ? 0.28 : 1;
  U.uFar.value = s * 0.0012 * WU.hz.value;
  if (wide.visible) {
    wide.dome.position.copy(camera.position);
    const k = max(1, hypot(W, H) / 15);
    wide.hills.scale.setScalar(k);
  }
}
function resizeView() {
  vw = max(1, reel ? reel.w : innerWidth);
  vh = max(1, reel ? reel.h : innerHeight);
  renderer.setPixelRatio(reel ? 1 : ratio);
  renderer.setSize(vw, vh, false);
  camera.aspect = vw / vh;
  camera.updateProjectionMatrix();
  shadeR = 0;
}

/* ===== What is under the finger? ===== */
const TALLNESS = {
  flats: 11.5,
  lighthouse: 10.5,
  castle: 10.9,
  ferris: 9.5,
  xmas: 9.5,
  mill: 10.6,
  station: 8.9,
  house: 7,
  barn: 7,
  rocket: 6.9,
  dino: 6.5,
  shop: 8.2,
  balloon: 16.3,
  party: 6.4,
  pine: 5.5,
  tree: 4.6,
  palm: 5.5,
  cactus: 4.3,
  lolly: 5.8,
  mushroom: 4.4,
  snowman: 6.4,
  boat: 5.5,
  volcano: 9.6,
  falls: 12,
  flowers: 1.4,
  road: 3,
  pond: 2.7,
  duckpond: 1.5,
  walkers: 2.2,
  cricket: 2.6,
  picnic: 4.7,
  animals: 3,
  tea: 4.6,
  goats: 6.9,
  camp: 4,
  play: 4.8,
  band: 5.4,
  fans: 4.4,
  aquarium: 8.7,
  airfield: 8.1,
  tower: 18.8,
  school: 7.2,
  fountain: 4.2,
  market: 3.4,
  palace: 8.6,
  pool: 6.4,
  robot: 8.3,
  turbine: 13.2,
  jungle: 7.6,
  deer: 3.4,
  tigers: 3.4,
  elephant: 4.4,
  pier: 2.8,
  taj: 8.4,
  pyramids: 3.7,
  greatwall: 7.4,
  colosseum: 5.6,
  petra: 9.8,
  machu: 9,
  chichen: 6.4,
  eiffel: 16.8
};
const caster = new THREE.Raycaster(),
  ndc = new THREE.Vector2();
function aim(x, y) {
  ndc.set((x / vw) * 2 - 1, 1 - (y / vh) * 2);
  caster.setFromCamera(ndc, camera);
  return caster.ray;
}
function cellAt(x, y, things, flat) {
  const r = aim(x, y),
    o = r.origin,
    d = r.direction;
  if (d.y > -0.02) return -1;
  let t = flat ? 1e9 : max(0, (o.y - 34) / -d.y);
  const end = o.y / -d.y;
  const cell = (px, pz) => {
    const u = floor(px / S + W / 2),
      v = floor(pz / S + H / 2);
    return at(u, v);
  };
  for (; t < end; t += 0.4) {
    const px = o.x + d.x * t,
      py = o.y + d.y * t,
      pz = o.z + d.z * t,
      i = cell(px, pz);
    if (i < 0) continue;
    const c = cells[i],
      lx = px - cx(i),
      lz = pz - cz(i);
    if (c.t && hilly[i] && py > 0.6 && offTrack(c.t, lx, lz) < 2.2)
      for (const [p, q] of routes(c.t)) {
        const y = nearest(way({ y: (p, q, u) => railY(i, p, q, u) }, p, q, 6), lx, lz)[1];
        if (py < y + 0.7 && py > y - 1.6) return i;
      }
    if (isHill(c)) {
      const u = floor((px + W * R) / 2),
        v = floor((pz + H * R) / 2);
      if (py < hill.h[v * hill.n + u] * B) return i;
    } else if (things && c.o && !THINGS[c.o].deep && py < (TALLNESS[c.o] || 4) + baseY(i) && hypot(lx, lz) < (py > 5 ? 2.2 : 3.4)) return i;
  }
  return cell(o.x + d.x * end, o.z + d.z * end);
}
function trainAt(x, y) {
  const r = aim(x, y);
  let best = null,
    bd = 1e9;
  for (const t of trains)
    if (t.path.length)
      for (let j = 0; j <= t.show; j++) {
        _v.copy(t.cars[j].g.position);
        _v.y += 1.7;
        const q = r.distanceSqToPoint(_v),
          d = r.origin.distanceTo(_v);
        if (q < (j ? 4.4 : 5.6) + (d * 0.012) ** 2 && q + d * 0.05 < bd) {
          bd = q + d * 0.05;
          best = { t, j };
        }
      }
  return best;
}

/* ===== Small pictures of the models for the buttons ===== */
const album = [],
  studio = new THREE.Scene(),
  lens = new THREE.PerspectiveCamera(22, 1, 0.1, 400);
{
  const l = new THREE.DirectionalLight('#fff4de', 0.95);
  l.position.set(-4, 8, 7);
  studio.add(l, new THREE.HemisphereLight('#ffffff', '#cbb58c', 0.62));
}
const picture = (cv, make, o = {}) => album.push({ cv, make, o });
function takePictures(n) {
  if (!album.length) return;
  const px = min(200, floor(min(canvas.width, canvas.height))),
    was = U.uNight.value,
    shine = MAT.p.envMapIntensity;
  U.uNight.value = 0;
  studio.environment = scene.environment;
  for (const k in MAT) MAT[k].envMapIntensity = 0.5;
  renderer.shadowMap.autoUpdate = false;
  while (n-- && album.length) {
    const { cv, make, o } = album.shift(),
      g = make();
    studio.add(g);
    g.updateMatrixWorld(true);
    const b = new THREE.Box3().setFromObject(g),
      c = b.getCenter(new THREE.Vector3()),
      az = o.az == null ? 0.62 : o.az,
      el = o.el == null ? 0.42 : o.el,
      { f, r, u } = basis(az, el);
    let m = 0;
    const s = b.getSize(new THREE.Vector3()).multiplyScalar(0.5);
    for (const q of [r, u]) m = max(m, abs(q[0]) * s.x + abs(q[1]) * s.y + abs(q[2]) * s.z);
    const d = (m / Math.tan((11 * PI) / 180)) * (o.zoom || 0.94) + s.length() * 0.4;
    lens.position.set(c.x - f[0] * d, c.y - f[1] * d, c.z - f[2] * d);
    lens.lookAt(c);
    lens.updateProjectionMatrix();
    renderer.setViewport(0, 0, px / ratio, px / ratio);
    renderer.setScissor(0, 0, px / ratio, px / ratio);
    renderer.setScissorTest(true);
    renderer.clear();
    renderer.render(studio, lens);
    cv.width = cv.height = px;
    cv.getContext('2d').drawImage(canvas, 0, canvas.height - px, px, px, 0, 0, px, px);
    studio.remove(g);
    trash(g);
  }
  renderer.setScissorTest(false);
  renderer.setViewport(0, 0, vw, vh);
  renderer.shadowMap.autoUpdate = true;
  renderer.shadowMap.needsUpdate = true;
  U.uNight.value = was;
  for (const k in MAT) MAT[k].envMapIntensity = shine;
}
// one model on its own, for its picture
function sample(f, o = {}) {
  const k = new Kit(),
    g = new THREE.Group(),
    a = ctx(k, g, {
      i: 0,
      seed: 5,
      len: S,
      clear: () => 1,
      c: { ...newCell(), ...o.c },
      tr: { turn: 0.25, joy: 0, roll: 0.6, fast: 0, v: 0 },
      ...o
    });
  a.beam = () => {};
  f(k, a);
  const m = k.mesh();
  while (m.children.length) g.add(m.children[0]);
  a.anim.forEach(n => n.tick && n.tick(n.g, 1.2, 0.016, 0, n.s));
  return g;
}

/* ===== The clockwork: called for every picture on the screen ===== */
let clock = 0,
  last = 0,
  slowFrames = 0,
  frames = 0,
  paused = false;
const showBox = $('#cineshow');
function advance(dt) {
  if (ride && ride.scene) {
    clock += dt;
    U.uTime.value = clock;
    rideStep(dt);
    puffs.step(dt);
    chips.step(dt);
    bubs.step(dt);
    return;
  }
  const live = !CALM || running || ride;
  if (live) clock += dt;
  U.uTime.value = clock;
  daylight(dt);
  sweepOn();
  runAll(dt);
  if (boss) bossStep(dt);
  else if (bossDue) bossSoon();
  bounce(dt);
  if (ride) rideStep(dt);
  for (let i = 0; i < built.length; i++) {
    const b = built[i];
    if (!b) continue;
    const a = b.a,
      c = cells[i],
      k = chunks[chunkOf(i)],
      seen = !k || k.seen !== false;
    if (c.a == 'gate' || c.a == 'fatak' || c.l == 'signal' || c.a == 'wash') {
      let n = own[i];
      if (c.a != 'wash')
        for (const d of sides(c.t)) {
          const j = nb(i, d);
          if (j >= 0) n = n || own[j];
        }
      if (c.a == 'fatak' || c.a == 'gate') n = coming(i, 3);
      if (c.a == 'fatak' && n && !a.busy)
        sfx.near(cx(i), cz(i), () => {
          for (let q = 0; q < 4; q++) sfx.tone(1650, 1650, q * 0.28, 0.2, 0.1, 'sine', 0.003);
        });
      a.busy = !!n;
      if (a.sig) a.sig(!!n);
      if (a.lampTick) a.lampTick(clock);
    } else if (c.o && THINGS[c.o].watch) {
      let n = 0;
      a.open = false;
      for (let d = 0; d < 4; d++) {
        const j = nb(i, d),
          t = j >= 0 && own[j];
        if (t) {
          n = 1;
          if (stops.has(j) && t.v < 0.06 && (t.wait > 0 || t.man || t.hold)) a.open = true;
        }
      }
      a.busy = !!n;
    }
    if (live && seen) for (const n of b.anim) if (n.tick) n.tick(n.g, clock, dt, b.w, n.s);
    if (live && seen && b.emit.length && random() < dt * 1.1)
      for (const e of b.emit) puffs.add(cx(i) + e.x, e.y, cz(i) + e.z, 0.3, 1.1, 0.1, 0.3, 2.6, 'white', { drag: 0.3 });
  }
  // clouds drift round the table; those between the eye and the board shrink away
  {
    const { f } = basis(cam.az, 0.2),
      up = blend > 0.5 ? 16 : W > 14 ? 9 : 0;
    for (const g of clouds) {
      const q = g.userData;
      if (live) q.a += dt * q.v * 0.012;
      g.position.set(sin(q.a) * (W * R + 21), q.y + up, cos(q.a) * (H * R + 21));
      g.rotation.y = blend > 0.5 ? q.a : cam.az;
      q.s = lerp(q.s, blend > 0.5 || g.position.x * f[0] + g.position.z * f[2] > 14 ? 1 : 0, CALM ? 1 : ease(dt, 3));
      g.visible = q.s > 0.02 && U.uUnder.value < 0.5 && !(ride && ride.k == 'movie' && g.position.distanceTo(camera.position) < 70);
      g.scale.setScalar(max(0.01, q.s * q.k * (W > 14 ? 1.5 : 1)));
    }
  }
  if (live) {
    puffs.step(dt);
    chips.step(dt);
    bubs.step(dt);
    for (const m of movers) m.step(dt);
    fly(dt);
    swim(dt);
  }
  fall(dt);
  showStep(dt);
}
let pace9 = 1 / 60; // seconds for one picture, on average
let lean = false; // a slow device: fewer round studs, shadows not in every picture
function paint3d() {
  if (ride && ride.k == 'nagar') {
    NAGAR.paint(ride);
    if (reel) reelFrame();
    return;
  }
  if (ride && ride.scene) return drawRoom();
  takeRidePhoto();
  if (SMALL || lean) {
    renderer.shadowMap.autoUpdate = false;
    if ((reel && reel.cut) || frames % (lean ? 4 : 2) == 0) renderer.shadowMap.needsUpdate = true;
  }
  renderer.render(scene, camera);
  if (HD.on) hdDraw(scene, camera, PH ? photoLens() : (ride && ride.lens) || HD);
  if (reel) reelFrame();
}
function loop(now) {
  if (!paused) requestAnimationFrame(loop);
  if (reel && reel.cut) {
    last = now;
    return cutTick();
  }
  if (showBox.open) return (last = now);
  /* nothing moves behind the finished film, so it plays smoothly */ const raw = (now - last) / 1000,
    dt = clamp(raw, 0, 0.05);
  last = now;
  pace9 = lerp(pace9, min(raw, 0.5), 0.06);
  advance(dt);
  moveCamera(dt);
  detail();
  aimShadow();
  marker(dt);
  takePictures(2);
  paint3d();
  if (!paused && raw < 0.5) hdTry(raw);
  // slow device: draw fewer pixels
  if (++frames > 40 && raw < 0.5) {
    slowFrames += raw > 0.042 ? 1 : raw < 0.03 ? -0.35 : 0;
    slowFrames = max(0, slowFrames);
    if (slowFrames > 24 && HD.on) {
      HD.on = false;
      HD.no = 1;
      fxFree();
      slowFrames = 0;
    }
    if (slowFrames > 45 && !(ratio > (SMALL ? 1.05 : 0.85))) {
      lean = true;
      slowFrames = 0;
    }
    if (slowFrames > 45 && ratio > 0.85) {
      ratio = max(SMALL ? 1 : 0.8, ratio * 0.8);
      slowFrames = 0;
      resizeView();
      if (ratio < 1.2 && sun.shadow.mapSize.x > 1100) {
        sun.shadow.mapSize.setScalar(1024);
        if (sun.shadow.map) {
          sun.shadow.map.dispose();
          sun.shadow.map = null;
        }
      }
    }
  }
}
