  /* ----- The view: which plates are drawn, time of day, weather, mirror pictures, light of lamps ----- */
  const Q4 = { n: SMALL ? 24 : 32, tiles: 4, far: 128, mirror: !SMALL, shadow: 1, corner: !SMALL, post: !SMALL, radius: SMALL ? 3 : 4 }; // how much this device draws
  let S4 = null,
    cam4 = null,
    sun4 = null,
    hemi4 = null;
  const near4 = [],
    far4 = [];
  let sea4 = null,
    sky4 = null,
    mirRT = null,
    lampRT = null;
  const frus = new THREE.Frustum(),
    _pm = new THREE.Matrix4(),
    _sp = new THREE.Sphere();
  function noiseTex() {
    const d = new Uint8Array(65536 * 4);
    for (let i = 0; i < 65536; i++) d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = TV[i] * 255;
    const t = tex4(d, 256, 256, 0);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }
  function openView() {
    if (S4) return;
    S4 = new THREE.Scene();
    cam4 = new THREE.PerspectiveCamera(60, 1, 0.3, 9000);
    V.tMap.value = tex4(INFO, N, N);
    V.tWay.value = V.tWayL.value = tex4(WAYS, N, N, 0);
    V.tPal.value = palette();
    V.tNoise.value = noiseTex();
    V.tEdit.value = tex4(new Uint8Array(256 * 256 * 4), 256, 256);
    sun4 = new THREE.DirectionalLight('#fff', 1);
    hemi4 = new THREE.HemisphereLight('#fff', '#fff', 0.5);
    sun4.castShadow = true;
    sun4.shadow.mapSize.setScalar(SMALL ? 1024 : 2048);
    sun4.shadow.bias = -0.0007;
    sun4.shadow.normalBias = 0.06;
    sun4.shadow.radius = SMALL ? 1.2 : 2;
    Object.assign(sun4.shadow.camera, { left: -80, right: 80, top: 80, bottom: -80, near: 1, far: 420 });
    S4.add(sun4, sun4.target, hemi4);
    S4.environment = scene.environment;
    // two rings of plates: 2 wide close by, 4 wide behind
    const T = Q4.n,
      G = groundNear(0, T);
    for (let l = 0; l < 2; l++) {
      const m = nearMat();
      m.uniforms.uHole = { value: new THREE.Vector4(1, 1, -1, -1) };
      if (!l && Q4.corner) m.defines.CORNER = 1;
      const s = 2 << l,
        L = { s, m, T: [], w: T * s, n: Q4.tiles, hole: m.uniforms.uHole.value, r: [0, 0, 0, 0] };
      for (let i = 0; i < L.n * L.n; i++) {
        const q = new THREE.Mesh(G, m);
        q.scale.set(s, 1, s);
        q.frustumCulled = false;
        q.receiveShadow = true;
        q.matrixAutoUpdate = false;
        S4.add(q);
        L.T.push(q);
      }
      near4.push(L);
    }
    // the soft skin: four rings
    const K = Q4.far,
      p = [],
      x = [];
    for (let j = 0; j <= K; j++) for (let i = 0; i <= K; i++) p.push(i, 0, j);
    for (let j = 0; j < K; j++)
      for (let i = 0; i < K; i++) {
        const a = j * (K + 1) + i;
        x.push(a, a + K + 1, a + 1, a + 1, a + K + 1, a + K + 2);
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setIndex(x);
    for (let l = 0; l < 4; l++) {
      const m = farMat();
      m.uniforms.uHole = { value: new THREE.Vector4() };
      const s = 8 << l,
        q = new THREE.Mesh(g, m);
      q.scale.set(s, 1, s);
      q.frustumCulled = false;
      q.matrixAutoUpdate = false;
      S4.add(q);
      far4.push({ q, s, w: K * s, hole: m.uniforms.uHole.value, r: [0, 0, 0, 0] });
    }
    sea4 = new THREE.Mesh(new THREE.PlaneGeometry(24000, 24000, 1, 1), seaMat());
    sea4.rotation.x = -PI / 2;
    sea4.frustumCulled = false;
    sea4.renderOrder = 2;
    S4.add(sea4);
    sky4 = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), skyMat());
    sky4.frustumCulled = false;
    sky4.renderOrder = 1;
    S4.add(sky4);
    mirRT = new THREE.WebGLRenderTarget(8, 8, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    mirRT.texture.encoding = THREE.sRGBEncoding;
    V.tMir.value = mirRT.texture;
    lampRT = new THREE.WebGLRenderTarget(512, 512, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });
    V.tLamp.value = lampRT.texture;
  }
  function layGround() {
    // move the rings along with the eye and leave out what is behind it
    const x = cam4.position.x,
      z = cam4.position.z;
    _pm.multiplyMatrices(cam4.projectionMatrix, cam4.matrixWorldInverse);
    frus.setFromProjectionMatrix(_pm);
    let hole = null;
    const high = cam4.position.y - max(0, hS(x, z)) > 420;
    for (const L of near4) {
      const half = (L.n * L.w) / 2,
        st = L.s * 2,
        ox = floor(x / st) * st - half,
        oz = floor(z / st) * st - half;
      L.r = [ox, oz, ox + half * 2, oz + half * 2];
      if (hole) L.hole.set(...hole);
      L.T.forEach((q, i) => {
        const tx = ox + (i % L.n) * L.w,
          tz = oz + ((i / L.n) | 0) * L.w,
          c = L.w / 2;
        let v = !high && !(hole && tx >= hole[0] && tz >= hole[1] && tx + L.w <= hole[2] && tz + L.w <= hole[3]);
        if (v) {
          _sp.center.set(tx + c, hS(tx + c, tz + c), tz + c);
          _sp.radius = c * 1.42 + 46;
          v = frus.intersectsSphere(_sp);
        }
        q.visible = v;
        if (v) {
          q.matrix.makeScale(L.s, 1, L.s).setPosition(tx, 0, tz);
          q.matrixWorldNeedsUpdate = true;
        }
      });
      hole = L.r;
    }
    if (high) hole = [1, 1, -1, -1];
    for (const L of far4) {
      const st = L.s * 2,
        half = L.w / 2,
        ox = floor(x / st) * st - half,
        oz = floor(z / st) * st - half;
      L.hole.set(...hole);
      L.q.matrix.makeScale(L.s, 1, L.s).setPosition(ox, 0, oz);
      L.q.matrixWorldNeedsUpdate = true;
      const e = L.s * 4;
      hole = [ox + e, oz + e, ox + L.w - e, oz + L.w - e];
    }
    sea4.position.set(x, 0, z);
    sky4.position.copy(cam4.position);
  }
  /* The day: hour, colour and strength of the sun, sky above, sky low near the sun and across, light from the sky and from the ground, haze, glow */
  const DAY4 = [
    [0, '#8ea4ff', 0.34, '#080c34', '#221f62', '#121849', '#3a4a9e', '#232552', 0.0005, '#000000'],
    [4.6, '#8ea4ff', 0.32, '#0b0f38', '#3a2a6a', '#141a4c', '#3f4ea0', '#242452', 0.0005, '#000000'],
    [5.8, '#ff9a6a', 0.55, '#3a4f9e', '#ff9d6e', '#6a62a8', '#6f7fc4', '#4a3a52', 0.00046, '#ff8a4a'],
    [7.2, '#ffd9a0', 1.5, '#3f86dd', '#ffd7a8', '#a8c8f0', '#8fb2e6', '#6a6558', 0.00034, '#ffc070'],
    [12, '#fff3da', 2.1, '#1f6fd8', '#bfe2ff', '#a9d4fa', '#9cc4f2', '#7d7664', 0.00026, '#fff2c8'],
    [16.2, '#ffe6b4', 1.95, '#2b74d4', '#ffe2b0', '#a8cdf4', '#98b9ea', '#7d6f5a', 0.0003, '#ffdc9a'],
    [17.8, '#ffb163', 1.6, '#3b5fc0', '#ffb070', '#c58fb8', '#8f8fd6', '#7a5a56', 0.00038, '#ff9a46'],
    [18.7, '#ff7a4a', 0.95, '#33409c', '#ff7d5a', '#8a4f9e', '#6f63bd', '#5c3d58', 0.00046, '#ff6a3a'],
    [19.5, '#c86ac0', 0.3, '#1a1f66', '#c2487e', '#3c2f80', '#45459c', '#33274e', 0.0005, '#d0407a'],
    [20.6, '#8ea4ff', 0.32, '#0a0f3a', '#382873', '#151a50', '#3c4aa0', '#252553', 0.0005, '#000000'],
    [24, '#8ea4ff', 0.34, '#080c34', '#221f62', '#121849', '#3a4a9e', '#232552', 0.0005, '#000000']
  ];
  const sky5 = { t: 18.5, rate: 1 / 50, rain: 0, wantRain: 0, cloud: 0.45, wantCloud: 0.45, flash: 0, next: 60, kind: 'clear' },
    _ca = new THREE.Color(),
    _cb = new THREE.Color();
  function dayLight(dt) {
    const K = sky5;
    K.t = (K.t + dt * K.rate) % 24;
    let i = 0;
    while (i < DAY4.length - 2 && DAY4[i + 1][0] <= K.t) i++;
    const a = DAY4[i],
      b = DAY4[i + 1],
      t = smooth((K.t - a[0]) / (b[0] - a[0])),
      mixC = (u, n, k = 1) => u.copy(_ca.set(a[n]).convertSRGBToLinear()).lerp(_cb.set(b[n]).convertSRGBToLinear(), t).multiplyScalar(k),
      num = n => lerp(a[n], b[n], t);
    K.rain = lerp(K.rain, K.wantRain, ease(dt, 0.4));
    K.cloud = lerp(K.cloud, K.wantCloud, ease(dt, 0.3));
    const over = clamp((K.cloud - 0.55) * 2, 0, 1),
      up = ((K.t - 6) / 12.4) * PI,
      day = K.t > 5.3 && K.t < 19.7,
      h = day ? max(0.05, sin(clamp((K.t - 5.4) / 14.2, 0, 1) * PI)) : max(0.35, sin(((K.t + (K.t < 12 ? 24 : 0) - 19.7) / 9.6) * PI)),
      az = day ? lerp(-1.25, 4.05, (K.t - 5.4) / 14.2) : 1.2 + (K.t < 12 ? K.t + 24 : K.t) * 0.12;
    V.uSun.value.set(cos(az) * sqrt(max(0.02, 1 - (h * 0.9) ** 2)), h * 0.9, sin(az) * sqrt(max(0.02, 1 - (h * 0.9) ** 2))).normalize();
    V.uNite.value = sm(17.9, 19.6, K.t) + sm(6.6, 5.2, K.t);
    mixC(V.uSunC.value, 1, num(2) * (1 - over * 0.8));
    mixC(V.uTop.value, 3);
    mixC(V.uLow.value, 4);
    mixC(V.uOpp.value, 5);
    mixC(V.uAmb.value, 6);
    mixC(V.uGnd.value, 7);
    mixC(V.uGlow.value, 9, 1 - over);
    if (over > 0) {
      const g = lerp(0.36, 0.035, V.uNite.value);
      _ca.setRGB(g * 0.9, g, g * 1.16);
      for (const u of [V.uTop, V.uLow, V.uOpp]) u.value.lerp(_ca, over * 0.78);
    }
    V.uHz.value = num(8) * (1 + K.rain * 1.7 + over * 0.5);
    V.uCloud.value = K.cloud;
    K.flash = max(0, K.flash - dt * 3.4);
    V.uFlash.value = K.flash;
    V.uWet.value = max(K.rain, V.uNite.value * city5 * 0.92);
    // the toys get the same light
    sun4.color.copy(V.uSunC.value);
    const q = max(sun4.color.r, sun4.color.g, sun4.color.b, 0.001);
    sun4.color.multiplyScalar(1 / q);
    sun4.intensity = q * 0.62;
    hemi4.color.copy(V.uAmb.value);
    hemi4.groundColor.copy(V.uGnd.value);
    hemi4.intensity = 1.05;
  }
  let city5 = 0; // how deep in the town is the eye? wet streets and mirrors belong to it
  const _cc = new THREE.Vector3(),
    _cd = new THREE.Vector3(),
    _ce = new THREE.Vector3();
  function aimSun4(p, r = 80) {
    const c = sun4.shadow.camera;
    if (c.right != r) {
      Object.assign(c, { left: -r, right: r, top: r, bottom: -r });
      c.updateProjectionMatrix();
    }
    const s = V.uSun.value,
      t = (2 * r) / sun4.shadow.mapSize.x;
    _cd.crossVectors(UP, s).normalize();
    _ce.crossVectors(s, _cd);
    _cc.copy(p);
    const a = _cc.dot(_cd),
      b = _cc.dot(_ce);
    _cc.addScaledVector(_cd, round(a / t) * t - a).addScaledVector(_ce, round(b / t) * t - b);
    sun4.target.position.copy(_cc);
    sun4.position.copy(_cc).addScaledVector(s, 210);
    sun4.target.updateMatrixWorld();
    sun4.updateMatrixWorld();
  }
  /* A second eye below the ground sees what a wet street or the water mirrors */
  const camM = new THREE.PerspectiveCamera(),
    _mr = new THREE.Vector3(),
    _mt = new THREE.Vector3(),
    _mp = new THREE.Plane(),
    _m4 = new THREE.Vector4(),
    _mq = new THREE.Vector4();
  let hideM = [];
  function mirrorPass(y) {
    const w = max(64, (vw * ratio * 0.5) | 0),
      h = max(64, (vh * ratio * 0.5) | 0);
    if (mirRT.width != w || mirRT.height != h) mirRT.setSize(w, h);
    if (cam4.position.y < y + 0.2) {
      V.uMirY.value.set(y, 0);
      return;
    }
    camM.position.set(cam4.position.x, 2 * y - cam4.position.y, cam4.position.z);
    cam4.getWorldDirection(_mr);
    _mt.copy(cam4.position).add(_mr);
    _mt.y = 2 * y - _mt.y;
    _mr.set(0, 1, 0).applyQuaternion(cam4.quaternion);
    camM.up.set(_mr.x, -_mr.y, _mr.z);
    camM.lookAt(_mt);
    camM.projectionMatrix.copy(cam4.projectionMatrix);
    camM.near = cam4.near;
    camM.far = cam4.far;
    camM.updateMatrixWorld();
    camM.matrixWorldInverse.copy(camM.matrixWorld).invert();
    // cut away everything below the mirror
    _mp.setFromNormalAndCoplanarPoint(UP, _mt.set(0, y - 0.02, 0)).applyMatrix4(camM.matrixWorldInverse);
    _m4.set(_mp.normal.x, _mp.normal.y, _mp.normal.z, _mp.constant);
    const P = camM.projectionMatrix.elements;
    _mq.set((Math.sign(_m4.x) + P[8]) / P[0], (Math.sign(_m4.y) + P[9]) / P[5], -1, (1 + P[10]) / P[14]);
    _m4.multiplyScalar(2 / _m4.dot(_mq));
    P[2] = _m4.x;
    P[6] = _m4.y;
    P[10] = _m4.z + 1 - 0.003;
    P[14] = _m4.w;
    camM.projectionMatrixInverse.copy(camM.projectionMatrix).invert();
    V.uMir.value.multiplyMatrices(cam4.projectionMatrix, camM.matrixWorldInverse);
    hideM.length = 0;
    for (const q of [sea4, ...S4.children.filter(q => q.noMirror)])
      if (q.visible) {
        q.visible = false;
        hideM.push(q);
      }
    for (const L of near4)
      for (const q of L.T)
        if (q.visible) {
          q.visible = false;
          hideM.push(q);
        }
    const on = V.uMirY.value.y;
    V.uMirY.value.set(y, 0);
    const au = renderer.shadowMap.autoUpdate;
    renderer.shadowMap.autoUpdate = false;
    renderer.setRenderTarget(mirRT);
    renderer.clear();
    renderer.render(S4, camM);
    renderer.setRenderTarget(null);
    renderer.shadowMap.autoUpdate = au;
    for (const q of hideM) q.visible = true;
    V.uMirY.value.set(y, 1);
  }
  /* The light of all lamps, seen from above: soft round spots added up in one picture that follows the eye */
  const lampS = new THREE.Scene(),
    lampC = new THREE.OrthographicCamera(-320, 320, 320, -320, 0, 10);
  let lampM = null,
    lampDirty = 1;
  function lampPicture(L) {
    // L: x, z, r, g, b, radius of every lamp
    if (!lampM) {
      const g = new THREE.InstancedBufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, -1, -1, 0, 1, 1, 0, 1, 1, 0, -1], 3));
      g.setIndex([0, 1, 2, 0, 2, 3]);
      g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e9);
      lampM = new THREE.Mesh(
        g,
        new THREE.ShaderMaterial({
          vertexShader:
            'attribute vec3 at; attribute vec3 hue; varying vec2 u; varying vec3 h; void main(){ u=position.xz; h=hue; gl_Position=projectionMatrix*viewMatrix*vec4(at.x+position.x*at.z,0.,at.y+position.z*at.z,1.); }',
          fragmentShader:
            'varying vec2 u; varying vec3 h; void main(){ float d=max(0.,1.-length(u)); gl_FragColor=vec4(h*d*d*(1.4-.4*d),1.); }',
          blending: THREE.AdditiveBlending,
          depthTest: false,
          depthWrite: false,
          transparent: true,
          toneMapped: false
        })
      );
      lampM.frustumCulled = false;
      lampS.add(lampM);
      lampC.up.set(0, 0, -1);
    }
    const n = L.length / 6,
      a = new Float32Array(n * 3),
      h = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      a[i * 3] = L[i * 6];
      a[i * 3 + 1] = L[i * 6 + 1];
      a[i * 3 + 2] = L[i * 6 + 5];
      h[i * 3] = L[i * 6 + 2];
      h[i * 3 + 1] = L[i * 6 + 3];
      h[i * 3 + 2] = L[i * 6 + 4];
    }
    const g = lampM.geometry;
    g.setAttribute('at', new THREE.InstancedBufferAttribute(a, 3));
    g.setAttribute('hue', new THREE.InstancedBufferAttribute(h, 3));
    g.instanceCount = n;
    const at = V.uLampAt.value;
    lampC.left = lampC.bottom = -at.z / 2;
    lampC.right = lampC.top = at.z / 2;
    lampC.position.set(at.x, 5, at.y);
    lampC.lookAt(at.x, 0, at.y);
    lampC.updateProjectionMatrix();
    lampC.updateMatrixWorld();
    renderer.setRenderTarget(lampRT);
    renderer.setClearColor(0, 1);
    renderer.clear();
    if (n) renderer.render(lampS, lampC);
    renderer.setRenderTarget(null);
    renderer.setClearColor(0, 0);
  }
