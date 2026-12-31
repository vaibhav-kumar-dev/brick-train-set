  /* ----- Sparks, dust, rain, light pools, tracks, holograms, fireworks and the glow over bright things ----- */
  const PMAX = SMALL ? 280 : 800;
  class Dots {
    // soft or glowing bits that always face the eye
    constructor() {
      this.L = [];
      this.F = new Float32Array(PMAX * 4);
      this.K = new Float32Array(PMAX * 4);
    }
    make() {
      const g = (this.g = new THREE.InstancedBufferGeometry());
      g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
      g.setIndex([0, 1, 2, 0, 2, 3]);
      this.a = new THREE.InstancedBufferAttribute(this.F, 4);
      this.b = new THREE.InstancedBufferAttribute(this.K, 4);
      this.a.setUsage(THREE.DynamicDrawUsage);
      this.b.setUsage(THREE.DynamicDrawUsage);
      g.setAttribute('iA', this.a);
      g.setAttribute('iC', this.b);
      g.instanceCount = 0;
      this.m = new THREE.Mesh(
        g,
        matOf(
          `attribute vec4 iA; attribute vec4 iC; varying vec2 vP; varying vec4 vC; varying vec3 vW; void main(){ vP=position.xy; vC=iC; vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),u=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); vec3 w=iA.xyz+(r*position.x+u*position.y)*iA.w; vW=w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
          `varying vec2 vP; varying vec4 vC; varying vec3 vW; void main(){ bool gl=vC.a<0.; float a=abs(vC.a),d=length(vP),s=max(abs(vP.x),abs(vP.y)); if(gl){ float k=smoothstep(1.,.0,d); vec3 c=vC.rgb*(k*k*1.4+smoothstep(.4,.1,s)*1.2)*a; gl_FragColor=vec4(c,0.); } else { float k=smoothstep(1.,.3,mix(d,s,.55))*a; vec3 c=vC.rgb*min(vec3(.96),uAmb*1.05+uSunC*.36+lampsAt(vW,vec3(0.,1.,0.))*.55+uFlash*.4); c=hazed(c,vW); gl_FragColor=vec4(c*k,k); }\n#include <encodings_fragment>\n}`,
          {
            transparent: true,
            depthWrite: false,
            blending: THREE.CustomBlending,
            blendSrc: THREE.OneFactor,
            blendDst: THREE.OneMinusSrcAlphaFactor,
            blendSrcAlpha: THREE.ZeroFactor,
            blendDstAlpha: THREE.OneFactor
          },
          false
        )
      );
      this.m.frustumCulled = false;
      this.m.renderOrder = 6;
      S4.add(this.m);
    }
    add(x, y, z, vx, vy, vz, size, life, c, glow = 0, grow = 0, g = 0) {
      if (this.L.length >= PMAX) this.L.shift();
      if (!glow) y += size * 0.95;
      const q = col(c);
      this.L.push({ x, y, z, vx, vy, vz, size, life, t: 0, r: q[0], g1: q[1], b: q[2], glow, grow, g });
    }
    step(dt) {
      let n = 0;
      const F = this.F,
        K = this.K,
        L = this.L;
      for (let i = L.length - 1; i >= 0; i--) {
        const q = L[i];
        q.t += dt;
        if (q.t >= q.life) {
          L.splice(i, 1);
          continue;
        }
        q.vy -= q.g * dt;
        const k = Math.exp(-dt * (q.glow ? 0.8 : 1.8));
        if (!q.g) {
          q.vx *= k;
          q.vy *= k;
          q.vz *= k;
        }
        q.x += q.vx * dt;
        q.y += q.vy * dt;
        q.z += q.vz * dt;
      }
      for (const q of L) {
        const u = q.t / q.life,
          i = n++ * 4;
        F[i] = q.x;
        F[i + 1] = q.y + (q.glow || q.g ? 0 : q.size * q.grow * u * 1.95);
        F[i + 2] = q.z;
        F[i + 3] = q.size * (1 + q.grow * u * 2);
        K[i] = q.r;
        K[i + 1] = q.g1;
        K[i + 2] = q.b;
        K[i + 3] = (q.glow ? -1 : 0.4) * (1 - u) * min(1, u * 12 + 0.3);
      }
      this.g.instanceCount = n;
      this.m.visible = n > 0;
      if (n) {
        this.a.needsUpdate = this.b.needsUpdate = true;
        this.a.updateRange.count = this.b.updateRange.count = n * 4;
      }
    }
  }
  const FXB = new Dots(),
    dust = (x, y, z, n) => {
      for (let i = 0; i < n * 2; i++)
        FXB.add(
          x + (random() - 0.5) * 0.7,
          y + 0.06,
          z + (random() - 0.5) * 0.7,
          (random() - 0.5) * 2,
          0.3 + random() * 0.8,
          (random() - 0.5) * 2,
          0.09 + random() * 0.09,
          0.45 + random() * 0.25,
          dustCol(x, z),
          0,
          1
        );
    };
  const splash = (x, y, z, n) => {
    for (let i = 0; i < n * 2; i++) {
      const a = random() * 6.3,
        s = 1 + random() * n * 0.28;
      FXB.add(
        x + cos(a) * 0.5,
        y + 0.1,
        z + sin(a) * 0.5,
        cos(a) * s,
        2 + random() * n * 0.5,
        sin(a) * s,
        0.16 + random() * 0.16,
        0.9,
        '#e6f7ff',
        0,
        0.8,
        11
      );
    }
    shockRing(x, y + 0.06, z, 2);
    if (hypot(x - G.p.x, z - G.p.z) < 60) sfx.hiss(700, 240, 0, 0.4, min(0.8, n * 0.05), 0.7);
  };
  const jetPuff = p => {
      for (let i = 0; i < 12; i++)
        FXB.add(
          p.x + (random() - 0.5) * 0.4,
          p.y + 0.1,
          p.z + (random() - 0.5) * 0.4,
          (random() - 0.5) * 3,
          -3 - random() * 4,
          (random() - 0.5) * 3,
          0.2,
          0.4,
          i % 3 ? '#7affff' : '#fff',
          1
        );
    },
    sparkle = (x, y, z, c, n = 14, s = 6) => {
      for (let i = 0; i < n; i++) {
        const a = random() * 6.3,
          b = random() * 3.14 - 1.2,
          v = s * (0.4 + random());
        FXB.add(x, y, z, cos(a) * cos(b) * v, sin(b) * v + 2, sin(a) * cos(b) * v, 0.14, 0.7, i % 3 ? c : '#fff', 1, 0, 5);
      }
    };
  const hearts = (x, y, z) => {
    for (let i = 0; i < 9; i++)
      FXB.add(
        x + (random() - 0.5),
        y + random() * 0.6,
        z + (random() - 0.5),
        (random() - 0.5) * 1.4,
        1.6 + random(),
        (random() - 0.5) * 1.4,
        0.2,
        1.1,
        '#ff5a8a',
        1
      );
  };
  /* flat things on the ground: pools of light, skid marks, foam, rings, arrows. kind: 0 mark, 1 light, 2 foam, 3 ring, 4 beam of a lamp, 5 arrow, 6 pointer */
  const FMAX = 640;
  class Flats {
    constructor() {
      this.F = new Float32Array(FMAX * 8);
      this.K = new Float32Array(FMAX * 4);
      this.n = 0;
    }
    make() {
      const g = (this.g = new THREE.InstancedBufferGeometry());
      g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, -1, -1, 0, 1, 1, 0, 1, 1, 0, -1], 3));
      g.setIndex([0, 1, 2, 0, 2, 3]);
      this.a = new THREE.InstancedInterleavedBuffer(this.F, 8);
      this.b = new THREE.InstancedBufferAttribute(this.K, 4);
      this.a.setUsage(THREE.DynamicDrawUsage);
      this.b.setUsage(THREE.DynamicDrawUsage);
      g.setAttribute('iA', new THREE.InterleavedBufferAttribute(this.a, 4, 0));
      g.setAttribute('iB', new THREE.InterleavedBufferAttribute(this.a, 4, 4));
      g.setAttribute('iC', this.b);
      this.m = new THREE.Mesh(
        g,
        matOf(
          `attribute vec4 iA; attribute vec4 iB; attribute vec4 iC; varying vec2 vP; varying vec4 vC; varying vec3 vW; flat varying float vK; void main(){ vP=position.xz; vC=iC; vK=iB.z; float c=cos(iA.w),s=sin(iA.w); vec2 p=position.xz*iB.xy; vec3 w=iA.xyz+vec3(c*p.x+s*p.y,0.,-s*p.x+c*p.y); w.y+=iB.w*position.z; vW=w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); gl_Position.z-=.0006*gl_Position.w; }`,
          `varying vec2 vP; varying vec4 vC; varying vec3 vW; flat varying float vK; void main(){ int k=int(vK+.5); float d=length(vP),a=vC.a; vec4 o; if(k==0){ a*=smoothstep(1.,.7,abs(vP.x))*smoothstep(1.,.8,abs(vP.y)); o=vec4(vC.rgb*a,a); } else if(k==1){ float g=max(0.,1.-d); o=vec4(vC.rgb*g*g*a,0.); } else if(k==2){ float n=nz(vW.xz*1.4+uTime*.6),e=smoothstep(1.,.5,d)*smoothstep(.34,.6,n+.1); a*=e; o=vec4(vec3(.9,.96,1.)*(uAmb+uSunC*.5+lampsAt(vW,vec3(0.,1.,0.))*.4)*a,a); } else if(k==3){ float r=smoothstep(.16,.0,abs(d-.84)); o=vec4(vC.rgb*r*a,0.); } else if(k==4){ float y=vP.y*.5+.5,w=.1+.9*y; float g=smoothstep(w,.0,abs(vP.x))*(1.-y)*(1.-y); o=vec4(vC.rgb*g*a,0.); } else if(k==5){ vec2 q=vec2(abs(vP.x),fract(vP.y*2.-uTime*1.4)*1.-.5); float s=smoothstep(.12,.05,abs(q.y+q.x*.7-.2))*step(q.x,.9); o=vec4(vC.rgb*s*a,0.)*smoothstep(1.,.7,abs(vP.y)); } else { float r=smoothstep(.08,.02,abs(d-.8))+smoothstep(.3,.0,d)*.4; o=vec4(vC.rgb*r*a,0.); } o.rgb*=exp(-distance(cameraPosition,vW)*uHz*.8); gl_FragColor=o;\n#include <encodings_fragment>\n}`,
          {
            transparent: true,
            depthWrite: false,
            side: THREE.DoubleSide,
            blending: THREE.CustomBlending,
            blendSrc: THREE.OneFactor,
            blendDst: THREE.OneMinusSrcAlphaFactor,
            blendSrcAlpha: THREE.ZeroFactor,
            blendDstAlpha: THREE.OneFactor
          },
          false
        )
      );
      this.m.frustumCulled = false;
      this.m.renderOrder = 4;
      S4.add(this.m);
    }
    put(x, y, z, yaw, sx, sz, k, r, g, b, a, rise = 0) {
      if (this.n >= FMAX) return;
      if (k == 4 && rise) a *= clamp((hypot(x - cam4.position.x, z - cam4.position.z) - 3) / 7, 0, 1);
      /* no wall of light right in front of the eye */ const i = this.n * 8,
        j = this.n++ * 4,
        F = this.F,
        K = this.K;
      F[i] = x;
      F[i + 1] = y;
      F[i + 2] = z;
      F[i + 3] = yaw;
      F[i + 4] = sx;
      F[i + 5] = sz;
      F[i + 6] = k;
      F[i + 7] = rise;
      K[j] = r;
      K[j + 1] = g;
      K[j + 2] = b;
      K[j + 3] = a;
    }
    send() {
      this.g.instanceCount = this.n;
      this.m.visible = this.n > 0;
      if (this.n) {
        this.a.updateRange.count = this.n * 8;
        this.b.updateRange.count = this.n * 4;
        this.a.needsUpdate = this.b.needsUpdate = true;
      }
    }
  }
  const FLT = new Flats(),
    TRACKS = {
      L: [],
      add(x, y, z, yaw) {
        if (this.L.length > (SMALL ? 60 : 200)) this.L.shift();
        this.L.push([x, y, z, yaw, 0]);
      }
    },
    WAKE = {
      L: [],
      add(x, y, z, yaw, s) {
        if (this.L.length > (SMALL ? 40 : 110)) this.L.shift();
        this.L.push([x, y, z, yaw, 0, s]);
      }
    },
    RINGS = [];
  function shockRing(x, y, z, k) {
    RINGS.push({ x, y, z, k, t: 0 });
  }
  /* bricks that fly off */
  const DEB = [];
  function debris(x, y, z, A, s = 6) {
    if (DEB.length > 60) DEB.shift();
    DEB.push({
      x,
      y,
      z,
      vx: (random() - 0.5) * s * 2,
      vy: 3 + random() * s,
      vz: (random() - 0.5) * s * 2,
      yaw: random() * 6,
      pitch: 0,
      roll: 0,
      s: 0.5 + random() * 0.6,
      A,
      t: 0,
      w: (random() - 0.5) * 14
    });
  }
  /* fireworks */
  const FIRE = [];
  function fireworks(x, y, z, n = 6) {
    for (let i = 0; i < n; i++)
      FIRE.push({
        t: -i * 0.42 - random() * 0.3,
        x: x + (random() - 0.5) * 60,
        y,
        z: z + (random() - 0.5) * 60,
        h: 60 + random() * 50,
        c: pickR(random, NEONS),
        c2: pickR(random, NEONS)
      });
  }
  function fireStep(dt) {
    for (let i = FIRE.length - 1; i >= 0; i--) {
      const f = FIRE[i];
      f.t += dt;
      if (f.t < 0) continue;
      if (!f.s) {
        f.s = 1;
        sfx.hiss(600, 2600, 0, 0.9, 0.14, 2);
      }
      const u = f.t / 1.1;
      if (u < 1) FXB.add(f.x, f.y + f.h * (1 - (1 - u) ** 2), f.z, 0, -2, 0, 0.5, 0.5, '#ffe0a0', 1);
      else {
        const y = f.y + f.h,
          n = SMALL ? 26 : 54;
        for (let q = 0; q < n; q++) {
          const a = random() * 6.283,
            b = Math.acos(2 * random() - 1),
            v = 17 + random() * 5;
          FXB.add(f.x, y, f.z, sin(b) * cos(a) * v, cos(b) * v, sin(b) * sin(a) * v, 0.75, 1.7, q % 4 ? f.c : f.c2, 1, 0, 7);
        }
        sfx.hiss(300, 70, 0, 0.7, 0.34, 0.6);
        FIRE.splice(i, 1);
      }
    }
  }
  /* rain: short lines that fall in a box round the eye */
  let rainM = null;
  function makeRain() {
    const n = SMALL ? 500 : 1500,
      g = new THREE.InstancedBufferGeometry(),
      a = new Float32Array(n * 4);
    for (let i = 0; i < n * 4; i++) a[i] = random();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.setAttribute('seed', new THREE.InstancedBufferAttribute(a, 4));
    g.instanceCount = n;
    rainM = new THREE.Mesh(
      g,
      matOf(
        `attribute vec4 seed; varying float vA; varying vec3 vW; uniform float uK,uTime; void main(){ vec3 B=vec3(46.,34.,46.),v=vec3(3.,-34.-seed.w*8.,1.5),o=seed.xyz*B+v*uTime; o=mod(o-cameraPosition,B)-B*.5+cameraPosition; vec3 d=normalize(v),s=normalize(cross(d,cameraPosition-o)); float D=distance(o,cameraPosition); vec3 w=o+s*position.x*.014*clamp(D*.16,.25,1.3)-d*position.y*(.7+seed.w*.5); vW=w; vA=(1.-position.y*.8)*smoothstep(1.5,6.,D)*step(seed.w*.0+fract(seed.x*7.3+seed.y*3.1),uK); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
        `varying float vA; varying vec3 vW; void main(){ vec3 c=(uAmb*.9+uTop*.6+lampsAt(vW,vec3(0.,1.,0.))*1.6+uFlash*.4+.1)*vA*.55; gl_FragColor=vec4(c,1.);\n#include <encodings_fragment>\n}`,
        { un: { uK: { value: 0 } }, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending },
        false
      )
    );
    rainM.frustumCulled = false;
    rainM.renderOrder = 7;
    rainM.noMirror = 1;
    S4.add(rainM);
  }
  function weather4(dt) {
    const K = sky5;
    K.next -= dt;
    if (K.next < 0) {
      K.next = 70 + random() * 110;
      const r = random();
      K.kind = G.storm ? 'storm' : r < 0.56 ? 'clear' : r < 0.74 ? 'cloud' : r < 0.92 ? 'rain' : 'storm';
      K.wantRain = K.kind == 'rain' ? 0.75 : K.kind == 'storm' ? 1 : 0;
      K.wantCloud = { clear: 0.42, cloud: 0.72, rain: 0.84, storm: 0.95 }[K.kind];
    }
    if (G.storm) {
      K.wantRain = 1;
      K.wantCloud = 0.95;
    }
    if (K.kind == 'storm' && K.rain > 0.5 && random() < dt * 0.16) {
      K.flash = 1;
      setTimeout(() => {
        sfx.hiss(190, 50, 0.4, 1.8, 0.7, 0.5);
        sfx.tone(62, 30, 0.4, 1.5, 0.24, 'sawtooth', 0.1);
      }, 200);
    }
    const wet = G.p.y < -1.2 && G.under > 0.4;
    rainM.visible = K.rain > 0.03 && !wet;
    rainM.material.uniforms.uK.value = K.rain;
  }

  /* ----- the glow: copy the finished picture, keep what is bright, blur it twice, lay it over again ----- */
  const GLOW = {
    on: 0,
    tex: null,
    w: 0,
    h: 0,
    a: null,
    b: null,
    c: null,
    d: null,
    scene: new THREE.Scene(),
    cam: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1),
    k: 0.8
  };
  const _dz = new THREE.Vector2(),
    _z0 = new THREE.Vector2(0, 0);
  function glowInit() {
    const M1 = (f, u, o = {}) =>
      new THREE.ShaderMaterial({
        uniforms: u,
        vertexShader: 'varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }',
        fragmentShader: 'varying vec2 u; ' + f,
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
        ...o
      });
    GLOW.pick = M1(
      'uniform sampler2D t; uniform vec2 p; void main(){ vec3 c=vec3(0.),m=vec3(0.); for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++){ vec3 q=texture2D(t,u+vec2(float(i),float(j))*p*1.4).rgb; c+=q; m=max(m,q); } c=mix(c/9.,m,.25); float l=max(c.r,max(c.g,c.b)),s=l-min(c.r,min(c.g,c.b)); float k=smoothstep(.62,1.05,l*.82+s*.32); gl_FragColor=vec4(c*c*k,1.); }',
      { t: { value: null }, p: { value: new THREE.Vector2() } }
    );
    GLOW.blur = M1(
      'uniform sampler2D t; uniform vec2 p; void main(){ vec3 c=texture2D(t,u).rgb*.227; c+=(texture2D(t,u+p*1.385).rgb+texture2D(t,u-p*1.385).rgb)*.316; c+=(texture2D(t,u+p*3.231).rgb+texture2D(t,u-p*3.231).rgb)*.07; gl_FragColor=vec4(c,1.); }',
      { t: { value: null }, p: { value: new THREE.Vector2() } }
    );
    GLOW.add = M1(
      'uniform sampler2D t,s; uniform float k; void main(){ vec3 c=texture2D(t,u).rgb*.55+texture2D(s,u).rgb*.95; gl_FragColor=vec4(sqrt(max(c,0.))*sqrt(max(c,0.))*k*1.25,0.); }',
      { t: { value: null }, s: { value: null }, k: { value: 0.8 } },
      { blending: THREE.AdditiveBlending, transparent: true }
    );
    GLOW.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), GLOW.pick);
    GLOW.q.frustumCulled = false;
    GLOW.scene.add(GLOW.q);
    GLOW.on = 1;
  }
  function glowPass() {
    // needs WebGL 2
    if (!GLOW.on) return;
    renderer.getDrawingBufferSize(_dz);
    const w = _dz.x,
      h = _dz.y;
    if (GLOW.w != w || GLOW.h != h) {
      GLOW.w = w;
      GLOW.h = h;
      for (const k of ['a', 'b', 'c', 'd']) if (GLOW[k]) GLOW[k].dispose();
      if (GLOW.tex) GLOW.tex.dispose();
      const t = (GLOW.tex = new THREE.DataTexture(null, w, h, THREE.RGBAFormat));
      t.minFilter = t.magFilter = THREE.LinearFilter;
      t.generateMipmaps = false;
      const o = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false },
        R1 = s => new THREE.WebGLRenderTarget(max(8, (w / s) | 0), max(8, (h / s) | 0), o);
      GLOW.a = R1(4);
      GLOW.b = R1(4);
      GLOW.c = R1(12);
      GLOW.d = R1(12);
      GLOW.tex.needsUpdate = false;
    }
    renderer.copyFramebufferToTexture(_z0, GLOW.tex);
    const au = renderer.autoClear;
    renderer.autoClear = false;
    const pass = (m, to, t, px, py) => {
        GLOW.q.material = m;
        m.uniforms.t.value = t;
        if (m.uniforms.p) m.uniforms.p.value.set(px, py);
        renderer.setRenderTarget(to);
        renderer.render(GLOW.scene, GLOW.cam);
      },
      { a, b, c, d } = GLOW;
    pass(GLOW.pick, a, GLOW.tex, 1.5 / w, 1.5 / h);
    pass(GLOW.blur, b, a.texture, 1 / a.width, 0);
    pass(GLOW.blur, a, b.texture, 0, 1 / a.height);
    pass(GLOW.blur, c, a.texture, 1.6 / a.width, 1.6 / a.height);
    pass(GLOW.blur, d, c.texture, 1.2 / c.width, 0);
    pass(GLOW.blur, c, d.texture, 0, 1.2 / c.height);
    pass(GLOW.blur, d, c.texture, 2 / c.width, 0);
    pass(GLOW.blur, c, d.texture, 0, 2 / c.height);
    GLOW.add.uniforms.s.value = c.texture;
    GLOW.add.uniforms.k.value = GLOW.k * lerp(0.34, 1, V.uNite.value);
    pass(GLOW.add, null, a.texture);
    renderer.autoClear = au;
  }
  /* giant animals made of light, over the squares and roofs */
  const HOLOK = ['butterfly', 'eleph', 'peacock', 'dolphin', 'deer', 'tiger', 'eagle', 'horse', 'whale', 'rex', 'giraffe'],
    HOLOS4 = {
      butterfly: [9, 14, 1, 1.1],
      eleph: [4.4, 0, 0.5, 1.4],
      peacock: [6, 0, 0.1, 0.6],
      dolphin: [6, 9, 0.6, 3],
      deer: [6, 0, 0.5, 3],
      tiger: [6.4, 0, 0.6, 3],
      eagle: [5, 14, 0.8, 2.4],
      horse: [5.4, 0, 0.75, 5],
      whale: [3.4, 12, 0.6, 1.2],
      rex: [2.8, 0, 0.4, 2],
      giraffe: [3.6, 0, 0.4, 2],
      jugnu: [22, 4, 1, 9]
    };
  function holoStep(L) {
    const T = G.time;
    for (const s of L) {
      const big = s.big || 1,
        n = s.n || HOLOK[(s.i * 7 + 3) % HOLOK.length],
        K = HOLOS4[n];
      if (!K) continue;
      const d = hypot(s.x - cam4.position.x, s.z - cam4.position.z);
      if (d > (s.big ? 4200 : 700)) continue;
      const a = T * 0.16 + s.i,
        S1 = K[0] * big,
        orbit = K[1] ? 5 * big : 0;
      show4(
        n,
        {
          x: s.x + sin(a) * orbit,
          y: s.y + K[1] * big * 0.6 + sin(T * 0.7 + s.i) * 1.2,
          z: s.z + cos(a) * orbit,
          yaw: a + (orbit ? PI / 2 : 0),
          s: S1,
          ph: T * K[3],
          amp: K[2],
          glow: s.big > 2 ? 1.5 : 0.9,
          A: rgb8(s.c || NEONS[s.i % 8]),
          B: rgb8(NEONS[(s.i + 3) % 8]),
          ex: 0.1
        },
        1
      );
      if (d < 420) FLT.put(s.x, s.y + 0.1, s.z, 0, 8 * big, 8 * big, 1, 0.3, 0.5, 0.7, 0.5);
    }
  }
  function fxStep(dt) {
    FXB.step(dt);
    fireStep(dt);
    for (const q of TRACKS.L) {
      q[4] += dt;
      const a = 0.5 * clamp(1.6 - q[4] / 6, 0, 1);
      if (a > 0.01) FLT.put(q[0], q[1] + 0.02, q[2], q[3], 0.13, 0.46, 0, 0.012, 0.012, 0.018, a);
    }
    while (TRACKS.L.length && TRACKS.L[0][4] > 10) TRACKS.L.shift();
    for (const q of WAKE.L) {
      q[4] += dt;
      const u = q[4] / 3.4;
      if (u < 1) FLT.put(q[0], q[1], q[2], q[3], q[5] * (1 + u * 3.4), q[5] * (0.9 + u), 2, 1, 1, 1, (1 - u) * 0.34);
    }
    while (WAKE.L.length && WAKE.L[0][4] > 3.4) WAKE.L.shift();
    for (let i = RINGS.length - 1; i >= 0; i--) {
      const r = RINGS[i];
      r.t += dt;
      const u = r.t / (r.k == 2 ? 1.1 : 0.7);
      if (u >= 1) {
        RINGS.splice(i, 1);
        continue;
      }
      const s = r.k == 2 ? 1 + u * 4 : r.k == 3 ? 2 + u * 26 : 1 + u * 7,
        c = r.k == 2 ? [0.8, 0.95, 1] : r.k == 3 ? [0.1, 1, 0.9] : [1, 0.9, 0.6];
      FLT.put(r.x, r.y + 0.08, r.z, 0, s, s, 3, c[0], c[1], c[2], (1 - u) * (r.k == 3 ? 1.6 : 0.4));
    }
    for (let i = DEB.length - 1; i >= 0; i--) {
      const d = DEB[i];
      d.t += dt;
      if (d.t > 3) {
        DEB.splice(i, 1);
        continue;
      }
      d.vy -= 20 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.z += d.vz * dt;
      d.yaw += d.w * dt;
      d.pitch += d.w * 0.7 * dt;
      const f = colTop(d.x, d.z) + 0.16;
      if (d.y < f && d.vy < 0) {
        d.y = f;
        d.vy *= -0.4;
        d.vx *= 0.6;
        d.vz *= 0.6;
        d.w *= 0.5;
      }
      show4('bit4', { x: d.x, y: d.y, z: d.z, yaw: d.yaw, pitch: d.pitch, s: d.s * min(1, (3 - d.t) * 2), A: d.A });
    }
  }
  /* things at the kerb fall over when somebody drives through */
  function smash(v, S1, dt) {
    const sp = hypot(v.vx, v.vz);
    if (sp < 3.5) return;
    const u = floor((v.x + HM) / CH),
      w = floor((v.z + HM) / CH),
      f0 = sin(v.yaw),
      f1 = cos(v.yaw);
    for (let a = -1; a < 2; a++)
      for (let b = -1; b < 2; b++) {
        const c = CHK.get((u + a) * 64 + w + b);
        if (!c) continue;
        for (const q of c.L.props) {
          if (q.off) continue;
          const dx = q.x - v.x,
            dz = q.z - v.z;
          if (abs(dx) > 7 || abs(dz) > 7) continue;
          const along = dx * f0 + dz * f1,
            side = dx * f1 - dz * f0;
          if (abs(along) > S1.l / 2 + q.r + 0.2 || abs(side) > S1.w / 2 + q.r) continue;
          const y = floorAt(q.x, q.z, v.y, 1);
          if (abs(y - v.y) > 2.4) continue;
          knock(c, q, y, v, sp);
        }
      }
  }
  function knock(c, q, y, v, sp) {
    q.off = 1;
    for (const [sh, n0, n1] of q.parts) {
      const m = c.M.find(m => m.sh == sh);
      if (!m) continue;
      const d = m.geometry.attributes.iA.data;
      for (let i = n0; i < n1; i++) d.array[i * 8 + 4] = d.array[i * 8 + 5] = d.array[i * 8 + 6] = 0;
      d.updateRange = { offset: n0 * 8, count: (n1 - n0) * 8 };
      d.needsUpdate = true;
    }
    const C4 = {
      lamp: ['#262b3b', '#ffe0b0'],
      bin: ['#2f8f5a', '#dfe4ee'],
      snack: ['#ff5a8a', '#19e3ff'],
      bench: ['#b9783f', '#262b3b'],
      shade: ['#ff7a1f', '#fff'],
      fence: ['#fff8ea', '#e8dcc8']
    }[q.k] || ['#c9ced9', '#8a92a2'];
    for (let i = 0; i < 7; i++) {
      debris(q.x + (random() - 0.5), y + 0.4 + random() * 1.8, q.z + (random() - 0.5), rgb8(C4[i & 1]), 4 + sp * 0.12);
      const d = DEB[DEB.length - 1];
      d.vx += v.vx * 0.5;
      d.vz += v.vz * 0.5;
    }
    sfx.hiss(1200, 260, 0, 0.16, 0.4, 1.4);
    if (q.k == 'snack') {
      sfx.tone(700, 1200, 0.05, 0.2, 0.12, 'square');
      for (let i = 0; i < 3; i++) dropCoin(q.x, y + 1, q.z);
    } else if (random() < 0.4) dropCoin(q.x, y + 1, q.z);
    v.vx *= 0.96;
    v.vz *= 0.96;
    event4('smash', q.k);
  }
