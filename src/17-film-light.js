/* ===== Film light: soft shade in every corner, a glow round lamps and a real lens =====
   The picture is drawn as before. Then the depth of everything is drawn once more at half size, the shade is worked out from it,
   and one last pass puts picture, shade, glow and lens together. Slow devices never see any of this: they keep the plain picture. */
const HD = {
  on: false,
  can: false,
  want: null,
  t: 0,
  n: 0,
  ao: 0.85,
  glow: 0.35,
  sat: 1.1,
  con: 0.3,
  vig: 0.1,
  blur: 0,
  focus: 60,
  taps: 0
};
const FX = {};
{
  const V = 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }';
  const DEEP = `uniform sampler2D tD; uniform vec4 uP; uniform vec2 uN,uPx;
    float Z(vec2 q){ return uN.x*uN.y/(uN.y-texture2D(tD,q).x*(uN.y-uN.x)); }
    vec3 P3(vec2 q){ float z=Z(q); return vec3((q*2.-1.+uP.zw)*uP.xy*z,-z); }`;
  const make = (f, un, d) =>
    new THREE.ShaderMaterial({
      uniforms: Object.fromEntries(Object.entries(un).map(([k, v]) => [k, { value: v }])),
      vertexShader: V,
      fragmentShader: 'varying vec2 u;' + f,
      defines: d || {},
      depthTest: false,
      depthWrite: false,
      blending: THREE.NoBlending,
      toneMapped: false
    });
  const v2 = () => new THREE.Vector2(1, 1),
    eye = () => ({ tD: null, uP: new THREE.Vector4(), uN: v2(), uPx: v2() });
  // how much of the sky does a point see? Fourteen looks round about, turned a little for every dot
  FX.shade = make(
    DEEP +
      `uniform float uR,uPix,uTop; void main(){ float d0=texture2D(tD,u).x; if(d0>.99999){ gl_FragColor=vec4(1.); return; }
    vec3 p=P3(u),l=p-P3(u-vec2(uPx.x,0.)),r=P3(u+vec2(uPx.x,0.))-p,b=p-P3(u-vec2(0.,uPx.y)),t=P3(u+vec2(0.,uPx.y))-p; vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t));
    float rp=clamp(uR*uPix/-p.z,1.5,uTop),R=rp*-p.z/uPix,R2=R*R,g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),s=0.;
    for(int i=0;i<14;i++){ float q=(float(i)+g)/14.,a=(g+q*5.)*6.2831853; vec3 v=P3(u+vec2(cos(a),sin(a))*(rp*q+1.)*uPx)-p; float vv=dot(v,v),vn=dot(v,n)+p.z*.0012-.012,f=max(R2-vv,0.); s+=f*f*f*max(vn,0.)/(.02*R2+vv); }
    float z=-p.z/uN.y*255.; gl_FragColor=vec4(max(0.,1.-4.75*s*R/(R2*R2*R2*14.)),floor(z)/255.,fract(z),1.); }`,
    { ...eye(), uR: 2.2, uPix: 1, uTop: 40 }
  );
  // smooth the shade, but not across an edge
  FX.soft = make(
    `uniform sampler2D tA; uniform vec2 uD; float z9(vec4 c){ return c.g*255.+c.b; } void main(){ vec4 c=texture2D(tA,u); float z=z9(c),s=c.r,w=1.; for(int i=-3;i<=3;i++){ if(i==0) continue; vec4 q=texture2D(tA,u+uD*float(i)); float k=step(abs(z9(q)-z),.012+z*.012)*(1.-abs(float(i))*.2); s+=q.r*k; w+=k; } gl_FragColor=vec4(s/w,c.gba); }`,
    { tA: null, uD: v2() }
  );
  // only the brightest parts glow
  FX.bright = make(
    `uniform sampler2D tC; uniform vec2 uD; uniform float uCut; void main(){ vec3 s=vec3(0.); for(int x=0;x<2;x++)for(int y=0;y<2;y++){ vec3 c=texture2D(tC,u+uD*(vec2(float(x),float(y))-.5)).rgb; float m=max(c.r,max(c.g,c.b)); s+=c*smoothstep(uCut,1.02,m); } gl_FragColor=vec4(s*.25,1.); }`,
    { tC: null, uD: v2(), uCut: 0.8 }
  );
  FX.spread = make(
    `uniform sampler2D tA; uniform vec2 uD; void main(){ vec3 s=texture2D(tA,u).rgb*.2; for(int i=1;i<6;i++){ float k=float(i),w=.16*exp(-k*k*.1); s+=(texture2D(tA,u+uD*k).rgb+texture2D(tA,u-uD*k).rgb)*w; } gl_FragColor=vec4(s,1.); }`,
    { tA: null, uD: v2() }
  );
  // everything together
  const last = `uniform sampler2D tC,tA,tB,tB2; uniform float uAo,uGlow,uSat,uCon,uVig,uBlur,uFocus,uAsp,uMax,uWarm,uAge,uEx;
    float size(float z){ return abs(clamp((1./uFocus-1./z)*uBlur*uFocus,-1.,1.))*uMax; }
    vec4 pic(vec2 q){ vec4 c=texture2D(tC,q); float a=texture2D(tA,q).r,m=min(c.r,min(c.g,c.b)),s=1.-uAo*(1.-.62*clamp((m-.55)/.4,0.,1.))*(1.-a); c.rgb*=s*(1.-(1.-s)*vec3(.1,.07,0.)); return c; }
    void main(){ vec4 c=pic(u);
      #if TAPS > 0
        float z0=Z(u),s0=size(z0),g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831853,t=1.; vec4 sum=c; for(int i=1;i<=TAPS;i++){ float r=sqrt(float(i)/float(TAPS))*uMax,a=float(i)*2.39996323+g; vec2 q=u+vec2(cos(a)/uAsp,sin(a))*r; float z=Z(q),s=size(z); if(z>z0) s=min(s,s0*2.); sum+=mix(sum/t,pic(q),smoothstep(r-uMax*.09,r+uMax*.09,s)); t+=1.; } c=sum/t;
      #endif
      c.rgb+=(texture2D(tB,u).rgb+texture2D(tB2,u).rgb)*uGlow*(1.-c.rgb*.55);
      c.rgb=1.-pow(1.-min(c.rgb,1.),vec3(uEx)); float L=dot(c.rgb,vec3(.299,.587,.114)); c.rgb=mix(vec3(L),c.rgb,uSat); c.rgb+=uCon*(c.rgb-.5)*c.rgb*(1.-c.rgb)*1.6; c.rgb*=mix(vec3(1.),vec3(1.07,1.,.86),uWarm); c.rgb=mix(c.rgb,vec3(L*1.05+.03,L*.88+.02,L*.66+.02)*max(c.a,.0001),uAge);
      vec2 e=(u-.5)*vec2(1.9,1.7); c.rgb*=1.-uVig*pow(clamp(length(e)-.55,0.,1.),1.6)*2.; gl_FragColor=vec4(max(c.rgb,0.),c.a); }`;
  const L1 = () => ({
    ...eye(),
    tC: null,
    tA: null,
    tB: null,
    tB2: null,
    uAo: 0,
    uGlow: 0,
    uSat: 1,
    uCon: 0,
    uVig: 0,
    uBlur: 0,
    uFocus: 50,
    uAsp: 1,
    uMax: 0.012,
    uWarm: 0,
    uAge: 0,
    uEx: 1
  });
  FX.last = {
    0: make(DEEP + last, L1(), { TAPS: 0 }),
    26: make(DEEP + last, L1(), { TAPS: 26 }),
    90: make(DEEP + last, L1(), { TAPS: 90 })
  };
  FX.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), FX.soft);
  FX.quad.frustumCulled = false;
  FX.s = new THREE.Scene();
  FX.s.add(FX.quad);
  FX.c = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  // draws nothing but depth; squares that bounce are bounced here too
  FX.deep = new THREE.MeshBasicMaterial({ colorWrite: false });
  FX.deep.onBeforeCompile = s => {
    s.uniforms.uPop = U.uPop;
    s.uniforms.uGrid = U.uGrid;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nuniform sampler2D uPop; uniform vec2 uGrid; attribute vec4 cel;')
      .replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n#ifndef USE_INSTANCING\nif (cel.w < .5) transformed.y *= texture2D(uPop, (cel.xy + .5) / uGrid).r * 2.00787;\n#endif'
      );
  };
  FX.deep.customProgramCacheKey = () => 'brick-deep';
  FX.solid = new Set('pwbtidmqsl'.split('').map(k => MAT[k]));
  for (const b of [puffs, chips]) FX.solid.add(b.m.material);
  FX.solid.add(wide.plain.material);
}
const fxDraw = (m, to) => {
  FX.quad.material = m;
  renderer.setRenderTarget(to || null);
  renderer.render(FX.s, FX.c);
};
function fxSize(w, h) {
  // pictures in between, in the right size for the screen
  if (FX.w == w && FX.h == h) return;
  FX.w = w;
  FX.h = h;
  const q = (d, o) =>
    new THREE.WebGLRenderTarget(max(1, ceil(w / d)), max(1, ceil(h / d)), {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
      stencilBuffer: false,
      generateMipmaps: false,
      ...o
    });
  fxFree(1);
  FX.d = q(2, { depthBuffer: true, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  FX.d.depthTexture = new THREE.DepthTexture(FX.d.width, FX.d.height, THREE.UnsignedIntType);
  FX.d.depthTexture.minFilter = FX.d.depthTexture.magFilter = THREE.NearestFilter;
  FX.a = [q(2), q(2)];
  FX.b = [q(4), q(4)];
  FX.b2 = [q(10), q(10)];
  FX.pic = new THREE.DataTexture(null, w, h, THREE.RGBAFormat);
  FX.pic.minFilter = FX.pic.magFilter = THREE.LinearFilter;
  FX.pic.generateMipmaps = false;
  FX.pic.flipY = false;
  FX.pic.unpackAlignment = 1;
}
function fxFree(keep) {
  for (const k of ['d', 'a', 'b', 'b2'])
    for (const t of [].concat(FX[k] || [])) {
      if (t.depthTexture) t.depthTexture.dispose();
      t.dispose();
    }
  if (FX.pic) FX.pic.dispose();
  FX.d = FX.a = FX.b = FX.b2 = FX.pic = null;
  if (!keep) FX.w = 0;
}
const _hide = [],
  _from = new THREE.Vector2();
// s is the scene that was just drawn with the camera c; o may change the lens and the colours for a photo or a film
function hdDraw(s, c, o = HD) {
  const cv = renderer.domElement,
    w = cv.width,
    h = cv.height;
  fxSize(w, h);
  const auto = renderer.shadowMap.autoUpdate,
    need = renderer.shadowMap.needsUpdate,
    clear = renderer.autoClear,
    bg = s.background,
    taps = o.blur > 0 ? o.taps || 26 : 0,
    P = c.projectionMatrix.elements,
    under = U.uUnder.value > 0.5;
  renderer.copyFramebufferToTexture(_from.set(0, 0), FX.pic);
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = false;
  // the depth of all solid things
  _hide.length = 0;
  s.traverseVisible(q => {
    if ((q.isMesh || q.isPoints || q.isSprite || q.isLine) && (!FX.solid.has(q.material) || (under && q.material == MAT.s))) _hide.push(q);
  });
  for (const q of _hide) q.visible = false;
  s.overrideMaterial = FX.deep;
  s.background = null;
  renderer.setRenderTarget(FX.d);
  renderer.clear();
  renderer.render(s, c);
  s.overrideMaterial = null;
  s.background = bg;
  for (const q of _hide) q.visible = true;
  const eye = m => {
    const q = m.uniforms;
    q.tD.value = FX.d.depthTexture;
    q.uP.value.set(1 / P[0], 1 / P[5], P[8], P[9]);
    q.uN.value.set(c.near, c.far);
    q.uPx.value.set(1 / FX.d.width, 1 / FX.d.height);
    return q;
  };
  {
    const q = eye(FX.shade);
    q.uR.value = clamp((o.far || c.position.length()) * 0.027, 1.3, 4.2);
    q.uPix.value = (FX.d.height * P[5]) / 2;
    q.uTop.value = FX.d.height * 0.11;
    /* close things get a small shade */ fxDraw(FX.shade, FX.a[0]);
  }
  for (const i of [0, 1, 0, 1]) {
    FX.soft.uniforms.tA.value = FX.a[i].texture;
    FX.soft.uniforms.uD.value.set(i ? 0 : 1 / FX.d.width, i ? 1 / FX.d.height : 0);
    fxDraw(FX.soft, FX.a[1 - i]);
  }
  // glow: twice, a tight one and a wide one
  {
    const q = FX.bright.uniforms;
    q.tC.value = FX.pic;
    q.uD.value.set(2 / w, 2 / h);
    q.uCut.value = lerp(0.92, 0.74, U.uNight.value);
    fxDraw(FX.bright, FX.b[0]);
    const S1 = FX.spread.uniforms;
    for (const [B2, src] of [
      [FX.b, FX.b[0]],
      [FX.b2, FX.b[0]]
    ]) {
      S1.tA.value = src.texture;
      S1.uD.value.set(1 / B2[0].width, 0);
      fxDraw(FX.spread, B2[1]);
      S1.tA.value = B2[1].texture;
      S1.uD.value.set(0, 1 / B2[0].height);
      if (B2 == FX.b) {
        fxDraw(FX.spread, FX.b[0]);
      } else fxDraw(FX.spread, B2[0]);
    }
  }
  const m = FX.last[taps],
    q = eye(m);
  q.tC.value = FX.pic;
  q.tA.value = FX.a[0].texture;
  q.tB.value = FX.b[0].texture;
  q.tB2.value = FX.b2[0].texture;
  q.uAo.value = o.ao * (1 - U.uUnder.value * 0.6);
  q.uGlow.value = o.glow * lerp(0.55, 1.7, U.uNight.value);
  q.uSat.value = o.sat;
  q.uCon.value = o.con;
  q.uVig.value = o.vig;
  q.uBlur.value = o.blur;
  q.uFocus.value = o.focus;
  q.uAsp.value = w / h;
  q.uMax.value = o.most || 0.014;
  q.uWarm.value = o.warm || 0;
  q.uAge.value = o.age || 0;
  q.uEx.value = o.ex || 1;
  renderer.autoClear = false;
  fxDraw(m, null);
  renderer.autoClear = clear;
  renderer.shadowMap.autoUpdate = auto;
  renderer.shadowMap.needsUpdate = need;
}
// may this device have it? Try it for a second and look at the clock
function hdTry(raw) {
  if (!HD.can || HD.want === false) return;
  if ((HD.on && HD.want == null) || HD.trial) {
    if (!HD.trial) return;
    HD.t += raw;
    if (++HD.n < 50) return;
    const slow = HD.t / HD.n > 1 / 40;
    HD.trial = 0;
    if (slow) {
      HD.on = false;
      HD.want = HD.want || undefined;
      HD.no = 1;
      fxFree();
    }
    return;
  }
  if (HD.no || HD.on) return;
  HD.t += raw;
  if (++HD.n < 90) return;
  const fast = HD.t / HD.n < 1 / 46;
  HD.t = HD.n = 0;
  if (fast || HD.want) {
    HD.on = true;
    HD.trial = HD.want ? 0 : 1;
  } else HD.no = 1;
}
function setHD(v) {
  HD.want = !!v;
  HD.on = HD.can && !!v;
  HD.no = 0;
  HD.trial = 0;
  if (!v) fxFree();
  store.set('hd', v ? 1 : 0);
}
