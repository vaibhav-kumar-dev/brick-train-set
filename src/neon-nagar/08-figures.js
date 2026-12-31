  /* ----- Everything that moves: people, animals and vehicles. One model is one stroke for the screen, however many of it are about.
   Limbs turn round their own joints inside the shader. Forward is +z, left is +x, the ground is y = 0 ----- */
  const LB = {
    body: 0,
    legL: 1,
    legR: 2,
    armL: 3,
    armR: 4,
    head: 5,
    wheelF: 6,
    wheelB: 7,
    tail: 8,
    wingL: 9,
    wingR: 10,
    rotor: 11,
    prop: 12,
    fl: 13,
    fr: 14,
    bl: 15,
    br: 16,
    neck: 17,
    jaw: 18,
    fluke: 19,
    trunk: 20,
    fork: 21,
    cape: 22,
    jet: 23,
    skirt: 24
  };
  const KIND4 = { p: 0, A: 1, B: 2, G: 3, H: 4, R: 5, W: 6, M: 7, GA: 8, GB: 9, T: 10 }; // plain, tint A, tint B, glows, headlamp, brake light, window, metal, glows in tint A, in tint B, television
  class Rig {
    constructor() {
      this.P = [];
      this.N = [];
      this.C = [];
      this.L = [];
      this.X = [];
    }
    part(l, o, f) {
      const k = new Kit(),
        id = LB[l];
      f(k);
      for (const n in k.L) {
        const a = k.L[n],
          b = this.P.length / 3,
          kd = KIND4[n] || 0;
        for (let i = 0; i < a.p.length; i++) {
          this.P.push(a.p[i]);
          this.N.push(a.n[i]);
        }
        for (let i = 0; i < a.p.length / 3; i++) {
          this.C.push(a.c[i * 3], a.c[i * 3 + 1], a.c[i * 3 + 2], kd);
          this.L.push(o[0], o[1], o[2], id);
        }
        for (const x of a.x) this.X.push(x + b);
      }
      return this;
    }
    geo() {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(this.N, 3));
      g.setAttribute('hue', new THREE.Float32BufferAttribute(this.C, 4));
      g.setAttribute('aL', new THREE.Float32BufferAttribute(this.L, 4));
      g.setIndex(this.X);
      return g;
    }
  }
  const RIG_V = `attribute vec4 hue; attribute vec4 aL; attribute vec4 iA; attribute vec4 iQ; attribute vec4 iR; attribute vec4 iT; attribute vec4 iC; attribute vec4 iD; varying vec3 vW; varying vec3 vN; varying vec4 vC; varying vec3 vP; flat varying vec4 vR; flat varying vec3 vA; flat varying vec3 vB; uniform float uTime;
vec3 rX(vec3 v,float a){ float c=cos(a),s=sin(a); return vec3(v.x,c*v.y-s*v.z,s*v.y+c*v.z); }
vec3 rY(vec3 v,float a){ float c=cos(a),s=sin(a); return vec3(c*v.x+s*v.z,v.y,-s*v.x+c*v.z); }
vec3 rZ(vec3 v,float a){ float c=cos(a),s=sin(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
void main(){ vec3 p=position,n=normal,o=aL.xyz; int l=int(aL.w+.5),ps=int(iR.y+.5); float ph=iQ.w,am=iR.x,ax=0.,ay=0.,az=0.,ex=iT.w;
  if(l==1||l==2){ float s=l==1?1.:-1.,lm=o.z>.0005?min(am,.55):am,kn=max(0.,s*cos(ph))*lm*1.25+.05; ax=-s*sin(ph)*lm*.92; if(ps==1||ps==16){ ax=-1.42; kn=1.35; az=s*.1; } else if(ps==13){ ax=-.62; az=s*1.12; } else if(ps==17){ ax=-1.4; kn=.34; ay=s*.3; } else if(ps==14){ ax=-1.12; kn=1.55; az=s*.16; } else if(ps==3||ps==10||ps==15){ ax=s>0.?-.75:.42; kn=s>0.?1.15:.55; } else if(ps==8){ ax=.12+s*sin(ph*2.6)*.38; kn=.25; } else if(ps==12){ ax=.1+s*sin(uTime*6.)*.09; kn=.1; } else if(ps==6){ ax=-s*max(0.,s*sin(ph))*.8; kn=max(0.,s*sin(ph))*1.1; az=s*.12; }
    float ky=o.y*.5; if(p.y<ky+.02){ vec3 q=vec3(o.x,ky,o.z); if(ps==13){ p=q+rX(rZ(p-q,-s*1.06),.78); n=rX(rZ(n,-s*1.06),.78); } else { p=q+rX(p-q,kn); n=rX(n,kn); } } }
  else if(l==3||l==4){ float s=l==3?1.:-1.,el=-.25-am*.75; ax=s*sin(ph)*am*.85; az=s*.07; if(ps==1){ ax=-1.18; el=-.3; } else if(ps==13||ps==14||ps==17){ ax=-1.05; el=-.25; az=s*.12; } else if(ps==2||ps==16){ ax=-2.75+sin(uTime*9.+s)*.22; el=-.2; az=-s*.36; } else if(ps==3){ az=s*1.5; ax=0.; el=0.; } else if(ps==4&&s<0.){ ax=-2.7; az=.5+sin(uTime*9.)*.28; el=-.25; } else if(ps==5&&s<0.){ ax=-1.5; el=0.; } else if(ps==6){ ax=-1.4-sin(ph+s)*1.1; el=-.9; az=s*.32*cos(ax); } else if(ps==7){ ax=-.95; el=-.55; } else if(ps==8){ ax=-ph*.9+(s>0.?0.:3.1416); el=0.; az=s*.17*cos(ax); } else if(ps==9&&s<0.){ ax=-2.5+2.1*ex; el=-.35+.3*ex; az=s*.17*cos(ax); } else if(ps==10&&s<0.){ ax=-3.05; el=0.; az=.06; } else if(ps==11){ ax=-.5+.35*sin(uTime*3.1+s*1.4); el=-1.1; } else if(ps==12){ ax=-3.; el=0.; az=-s*.12; } else if(ps==15){ ax=-.7; az=s*.8; el=-.3; }
    float ky=o.y-.31; if(p.y<ky+.02){ vec3 q=vec3(p.x,ky,o.z); p=q+rX(p-q,el); n=rX(n,el); } }
  else if(l==5){ ax=iT.x; ay=iT.z; if(ps==6) az=sin(ph)*.18; } else if(l==6||l==7){ ax=iT.y; if(l==6) ay=iR.z; } else if(l==21) ay=iR.z;
  else if(l==8){ float d=max(0.,o.z-p.z); ay=sin(ph*.5+uTime*2.2+iC.x*40.-d*.35)*(.12+.12*am)*min(1.5,.4+d*.22); } else if(l==19){ float d=max(0.,o.z-p.z); ax=sin(ph-d*.6)*(.12+.26*am)*min(1.4,.3+d*.3); }
  else if(l==9||l==10){ float s=l==9?1.:-1.,d=abs(p.x-o.x); az=s*(sin(ph-d*.35)*am*(.55+.16*min(d,3.))+iR.z*s*.2); } else if(l==11) ay=iT.y; else if(l==12) az=iT.y;
  else if(l>=13&&l<=16){ bool g=am>.72; float of=l==13?0.:l==14?(g?.7:3.1416):l==15?(g?3.3:3.1416):(g?4.:0.),q=ph+of; ax=-sin(q)*am*.8; float kn=max(0.,cos(q))*am*1.2,ky=o.y*.52; if(p.y<ky+.02){ vec3 u=vec3(p.x,ky,o.z); p=u+rX(p-u,kn); n=rX(n,kn); } }
  else if(l==24){ if(ps==1||ps==16||ps==14||ps==13){ vec3 u=p-o; u.y*=.8; u.z=u.z>0.?min(u.z,.165):u.z*.62; if(ps==13) u.x*=1.25; p=o+u; ax=ps==13?-.62:ps==14?-1.12:-1.42; } else ax=sin(ph)*min(am,.55)*.05; }
  else if(l==17) ax=iT.x+sin(ph*2.)*.05*am; else if(l==18) ax=ex; else if(l==20){ float d=max(0.,o.y-p.y); ax=-d*(.16*sin(uTime*1.4+iC.x*30.)+.1+ex*.8); az=d*.09*sin(uTime*1.1+iC.y*30.); } else if(l==22){ float d=max(0.,o.y-p.y); ax=d*(.25+am*.7+.12*sin(uTime*7.+d*3.)); } else if(l==23) p=o+(p-o)*vec3(1.,1.,1.)*max(ex,0.)*(.8+.35*sin(uTime*61.+iC.z*50.+p.y*9.));
  p-=o; p=rX(p,ax); n=rX(n,ax); p=rZ(p,az); n=rZ(n,az); p=rY(p,ay); n=rY(n,ay); p+=o; if((l<=5||l>=22)&&ps==0) p.y+=abs(sin(ph))*am*.06; if(ps==6) p.y+=abs(sin(ph))*.09;
  p=rZ(p,-iQ.y); n=rZ(n,-iQ.y); p=rX(p,-iQ.x); n=rX(n,-iQ.x); p=rY(p*iQ.z,iA.w); n=rY(n,iA.w); vec3 w=p+iA.xyz; vP=position; vW=w; vN=n; vC=hue; vR=iR; vA=pow(iC.rgb,vec3(2.2)); vB=pow(iD.rgb,vec3(2.2));
  #ifdef DEPTH
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
  #else
  vec4 worldPosition=vec4(w,1.); vec3 transformedNormal=(viewMatrix*vec4(n,0.)).xyz; gl_Position=projectionMatrix*viewMatrix*worldPosition;
  #ifndef HOLO
  #include <shadowmap_vertex>
  #endif
  #endif
}`;
  const RIG_F = `varying vec3 vW; varying vec3 vN; varying vec4 vC; varying vec3 vP; flat varying vec4 vR; flat varying vec3 vA; flat varying vec3 vB;
void main(){ int k=int(vC.a+.5); vec3 a=vC.rgb,n=normalize(vN),E=vec3(0.),v=normalize(cameraPosition-vW); float gl=.5; if(k==1||k==8) a*=vA; if(k==2||k==9) a*=vB; float br=step(1.5,mod(vR.w,4.)),on=step(.5,mod(vR.w,2.));
  if(k==3||k==8||k==9){ E=a*mix(.75,2.3,uNite); a*=.4; } else if(k==4){ E=vec3(1.,.95,.8)*(.35+on*2.4); } else if(k==5){ E=vec3(1.,.03,.02)*(.12+on*.5*uNite+br*1.8); a*=.5; } else if(k==6){ a=vec3(.012,.016,.03); gl=2.2; } else if(k==7){ gl=1.5; a*=.8; }
  else if(k==10){ vec2 g=floor(vP.xy*34.); float t=floor(uTime*14.),r=h21(g+vec2(t*7.,t*3.)); E=mix(vec3(r),vec3(.1,.9,1.)*step(.5,r),.5)*(.7+.5*sin(vP.y*60.-uTime*20.))*1.1; a=vec3(.02); }
  vec3 C=lit(a,n,vW,getShadowMask(),mix(.7,1.,n.y*.5+.5),gl)+E; float rim=pow(1.-max(dot(n,v),0.),3.); C+=(lampsAt(vW+n,n)*.5+skyAt(reflect(-v,n))*.25)*rim*a*2.; C+=a*vec3(.24,.22,.27)*uNite*(.3+.7*max(dot(n,v),0.))*exp(-distance(cameraPosition,vW)*.07); C=hazed(C,vW); ${G_END} }`;
  const HOLO_F = `varying vec3 vW; varying vec3 vN; varying vec4 vC; varying vec3 vP; flat varying vec4 vR; flat varying vec3 vA; flat varying vec3 vB; void main(){ vec3 n=normalize(vN),v=normalize(cameraPosition-vW); float f=pow(1.-abs(dot(n,v)),1.6),s=.55+.45*sin(vW.y*5.5-uTime*5.),b=step(.93,h21(vec2(floor(vW.y*1.3),floor(uTime*9.)))),lu=dot(vC.rgb,vec3(.3,.5,.2)); vec3 c=mix(vA,vB,smoothstep(.2,.9,lu+.25*sin(vW.y*.2+uTime*.6)))*(f*1.5+.16+lu*.34)*(.6+.4*s)+b*vec3(.2,.3,.4)*vA; float d=distance(cameraPosition,vW); c*=vR.w*mix(.42,1.,uNite)*exp(-d*uHz*1.1); gl_FragColor=vec4(c,1.);\n#include <encodings_fragment>\n}`;
  const BUILD = {},
    MOD = {},
    HOLOS = {}; // the recipes, the finished models, their ghosts made of light
  let rigM = null,
    rigD = null,
    holoM = null;
  function modelOf(n, holo) {
    const T = holo ? HOLOS : MOD;
    if (T[n]) return T[n];
    if (!rigM) {
      rigM = matOf(RIG_V, G_LIT + RIG_F, { side: THREE.DoubleSide });
      rigD = new THREE.ShaderMaterial({
        uniforms: V,
        defines: { DEPTH: 1 },
        vertexShader: RIG_V,
        fragmentShader: '#include <packing>\nvarying vec3 vW; void main(){ gl_FragColor=packDepthToRGBA(gl_FragCoord.z); }'
      });
      holoM = matOf(RIG_V, HOLO_F, { def: { HOLO: 1 }, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }, false);
    }
    const G =
        holo && MOD[n]
          ? MOD[n].base
          : (() => {
              const q = new Rig();
              (BUILD[n] || BUILD.crate)(q);
              return q.geo();
            })(),
      t = { n: 0, max: 0, base: G, name: n, holo };
    T[n] = t;
    roomFor(t, holo ? 2 : 8);
    return t;
  }
  function roomFor(t, m) {
    // make the list longer
    const F = new Float32Array(m * 16),
      K = new Uint8Array(m * 8);
    if (t.F) {
      F.set(t.F);
      K.set(t.K);
    }
    t.F = F;
    t.K = K;
    t.max = m;
    const g = new THREE.InstancedBufferGeometry(),
      b = t.base;
    g.index = b.index;
    for (const a in b.attributes) g.attributes[a] = b.attributes[a];
    t.ib = new THREE.InstancedInterleavedBuffer(F, 16);
    t.kb = new THREE.InstancedInterleavedBuffer(K, 8);
    t.ib.setUsage(THREE.DynamicDrawUsage);
    t.kb.setUsage(THREE.DynamicDrawUsage);
    ['iA', 'iQ', 'iR', 'iT'].forEach((a, i) => g.setAttribute(a, new THREE.InterleavedBufferAttribute(t.ib, 4, i * 4)));
    g.setAttribute('iC', new THREE.InterleavedBufferAttribute(t.kb, 4, 0, true));
    g.setAttribute('iD', new THREE.InterleavedBufferAttribute(t.kb, 4, 4, true));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e9);
    if (t.m) {
      S4.remove(t.m);
      t.m.geometry.dispose();
    }
    t.m = new THREE.Mesh(g, t.holo ? holoM : rigM);
    t.m.frustumCulled = false;
    t.m.matrixAutoUpdate = false;
    if (t.holo) t.m.renderOrder = 5;
    else {
      t.m.castShadow = t.m.receiveShadow = true;
      t.m.customDepthMaterial = rigD;
    }
    S4.add(t.m);
  }
  const WHITE4 = [255, 255, 255];
  /* show one: u = { x, y, z, yaw, pitch, roll, s, ph, amp, pose, steer, glow, hp, spin, hy, ex, A, B } */
  function show4(n, u, holo) {
    const t = modelOf(n, holo);
    if (t.n >= t.max) roomFor(t, t.max * 2);
    const i = t.n++ * 16,
      F = t.F,
      k = i / 2,
      K = t.K,
      A = u.A || WHITE4,
      B1 = u.B || A;
    F[i] = u.x;
    F[i + 1] = u.y;
    F[i + 2] = u.z;
    F[i + 3] = u.yaw || 0;
    F[i + 4] = u.pitch || 0;
    F[i + 5] = u.roll || 0;
    F[i + 6] = u.s || 1;
    F[i + 7] = u.ph || 0;
    F[i + 8] = u.amp || 0;
    F[i + 9] = u.pose || 0;
    F[i + 10] = u.steer || 0;
    F[i + 11] = u.glow || 0;
    F[i + 12] = u.hp || 0;
    F[i + 13] = u.spin || 0;
    F[i + 14] = u.hy || 0;
    F[i + 15] = u.ex || 0;
    K[k] = A[0];
    K[k + 1] = A[1];
    K[k + 2] = A[2];
    K[k + 4] = B1[0];
    K[k + 5] = B1[1];
    K[k + 6] = B1[2];
  }
  const clear4 = () => {
      for (const T of [MOD, HOLOS]) for (const n in T) T[n].n = 0;
    },
    send4 = () => {
      for (const T of [MOD, HOLOS])
        for (const n in T) {
          const t = T[n];
          t.m.visible = t.n > 0;
          if (t.n) {
            t.m.geometry.instanceCount = t.n;
            t.ib.updateRange = { offset: 0, count: t.n * 16 };
            t.kb.updateRange = { offset: 0, count: t.n * 8 };
            t.ib.needsUpdate = t.kb.needsUpdate = true;
          }
        }
    };

  /* ----- people: own toy folk with cube heads, big eyes and hinged knees ----- */
  function folk(q, o = {}) {
    const S1 = o.skin || '#e0a878',
      hair = o.hair || '#2a1a16',
      sh = o.shoe || '#f4f4f0',
      leg = o.legC || 'B',
      top = o.top || 'A',
      w = o.w || 0.6,
      on = (k, l, f) => k.on(l, f),
      wt = 'white';
    const hip = min(0.16, w / 2 - 0.14);
    for (const [l, s] of [
      ['legL', 1],
      ['legR', -1]
    ])
      q.part(l, [s * hip, 0.86, o.dress || o.long ? 0.001 : 0], k => {
        const x = s * hip;
        on(k, leg, () => {
          k.box(0.25, 0.46, 0.29, x, 0.42, 0, wt, 0.05);
          k.box(0.22, 0.32, 0.25, x, 0.13, 0.005, wt, 0.04);
        });
        if (o.robot) k.on('M', () => k.box(0.27, 0.12, 0.3, x, 0.38, 0, 'steel', 0.04));
        k.box(0.27, 0.14, 0.42, x, 0, 0.05, sh, 0.05);
        if (o.boots) {
          k.on('GB', () => {
            k.box(0.29, 0.05, 0.44, x, -0.02, 0.05, wt, 0.01);
            k.box(0.06, 0.16, 0.02, x, 0.18, 0.135, wt, 0.01);
          });
        }
      });
    if (o.dress || o.long)
      q.part('skirt', [0, 0.86, 0], k => {
        // cloth that hangs from the waist
        const [z0, z1, y0] = o.dress ? [0.5, 0.2, 0.3] : [0.43, 0.195, 0.46];
        side4(
          k,
          [
            [-z0, y0],
            [z0, y0],
            [z1, 0.95],
            [-z1, 0.95]
          ],
          0.625,
          wt,
          0,
          o.dress ? 'A' : top
        );
        side4(
          k,
          [
            [-z0 - 0.015, y0],
            [z0 + 0.015, y0],
            [z0 - 0.015, y0 + 0.07],
            [-z0 + 0.015, y0 + 0.07]
          ],
          0.655,
          o.sash ? wt : mix('white', 'black', 0.16),
          0,
          o.sash ? 'B' : o.dress ? 'A' : top
        );
      });
    q.part('body', [0, 0.9, 0], k => {
      on(k, top, () => k.box(w, 0.62, 0.36, 0, 0.84, 0, wt, 0.08));
      on(k, leg, () => k.box(w * 0.94, 0.12, 0.34, 0, 0.78, 0, o.belt ? 'black' : wt, 0.03));
      if (o.sash)
        on(k, 'B', () => {
          k.at(0, 1.14, 0, () => k.box(0.16, 0.84, 0.4, 0, -0.4, 0, wt, 0.03), 0, 0, 0.62);
          k.box(0.18, 0.7, 0.06, 0.2, 0.6, -0.21, wt, 0.02);
        });
      if (o.vest) {
        on(k, 'B', () => {
          for (const s of [-1, 1]) k.box(w * 0.3, 0.56, 0.04, s * w * 0.33, 0.88, 0.185, wt, 0.02);
        });
      }
      if (o.tie) k.box(0.08, 0.3, 0.03, 0, 1.08, 0.19, 'red', 0.01);
      if (o.coat) {
        k.box(w * 1.06, 0.56, 0.02, 0, 0.5, -0.19, wt, 0.01);
        for (const s of [-1, 1]) k.box(w * 0.34, 0.92, 0.06, s * w * 0.36, 0.48, 0.18, wt, 0.02);
      }
      if (o.glowS)
        on(k, 'GB', () => {
          for (const s of [-1, 1]) {
            k.box(0.035, 0.5, 0.02, s * w * 0.36, 0.9, 0.185, wt, 0.005);
            k.box(0.035, 0.5, 0.02, s * w * 0.36, 0.9, -0.185, wt, 0.005);
          }
          k.box(w * 0.72, 0.035, 0.02, 0, 1.33, -0.185, wt, 0.005);
          k.at(0, 1.18, 0.19, () => k.box(0.13, 0.13, 0.03, 0, -0.065, 0, wt, 0.01), 0, 0, PI / 4);
        });
      if (o.scarf) {
        k.box(0.42, 0.14, 0.4, 0, 1.4, 0, o.scarf, 0.05);
        k.box(0.14, 0.5, 0.08, 0.14, 0.98, -0.22, o.scarf, 0.03);
      }
      if (o.pack) {
        k.box(0.42, 0.46, 0.2, 0, 0.92, -0.28, '#2b3048', 0.06);
        for (const s of [-1, 1]) {
          k.cyl(0.085, 0.5, s * 0.15, 0.82, -0.34, '#59617d', { n: 10 });
          on(k, 'GB', () => k.cyl(0.06, 0.03, s * 0.15, 0.8, -0.34, wt, { n: 8 }));
        }
        on(k, 'GB', () => k.box(0.2, 0.06, 0.02, 0, 1.2, -0.385, wt, 0.01));
      }
      if (o.bag) {
        k.box(0.32, 0.3, 0.15, -0.1, 0.66, -0.27, o.bag, 0.04);
        k.box(0.32, 0.12, 0.03, -0.1, 0.84, -0.35, mix(o.bag, 'white', 0.16), 0.01);
        k.at(0, 1.14, 0, () => k.box(0.05, 0.86, 0.385, 0, -0.42, 0, o.bag, 0.01), 0, 0, 0.5);
      }
      if (o.robot) {
        on(k, 'GB', () => {
          k.box(0.26, 0.18, 0.02, 0, 1.12, 0.185, wt, 0.01);
        });
        on(k, 'M', () => {
          for (let i = 0; i < 3; i++) k.box(0.3, 0.04, 0.02, 0, 0.92 + i * 0.06, 0.185, 'steel', 0.005);
        });
      }
      k.box(0.18, 0.1, 0.18, 0, 1.44, 0, o.robot ? '#4a5066' : S1, 0.02);
    });
    for (const [l, s] of [
      ['armL', 1],
      ['armR', -1]
    ])
      q.part(l, [s * (w / 2 + 0.1), 1.36, 0], k => {
        const x = s * (w / 2 + 0.1);
        on(k, o.arms || top, () => {
          k.box(0.18, 0.36, 0.22, x, 1.05, 0, wt, 0.05);
          k.box(0.16, 0.22, 0.19, x, 0.82, 0, wt, 0.04);
        });
        if (o.bare) k.box(0.15, 0.28, 0.18, x, 0.8, 0, S1, 0.04);
        if (o.glowS) on(k, 'GB', () => k.box(0.195, 0.035, 0.235, x, 1.2, 0, wt, 0.005));
        k.box(0.15, 0.15, 0.17, x, 0.69, 0, o.glove || S1, 0.05);
      });
    q.part('head', [0, 1.5, 0], k => {
      if (o.robot) {
        on(k, 'A', () => {
          k.box(0.44, 0.4, 0.4, 0, 1.52, 0, wt, 0.1);
        });
        on(k, 'W', () => k.box(0.38, 0.2, 0.03, 0, 1.62, 0.195, INK, 0.02));
        on(k, 'GB', () => {
          for (const s of [-1, 1]) k.box(0.08, 0.09, 0.02, s * 0.09, 1.68, 0.215, wt, 0.01);
        });
        k.rod([0.1, 1.9, 0], [0.1, 2.1, 0], 0.015, 'steel', 5);
        on(k, 'GB', () => k.ball(0.04, 0.1, 2.12, 0, wt, 7));
        for (const s of [-1, 1]) on(k, 'M', () => k.box(0.06, 0.16, 0.16, s * 0.24, 1.64, 0, 'steel', 0.02));
        return;
      }
      if (o.tv) {
        k.box(0.62, 0.5, 0.42, 0, 1.5, 0, '#3a3f52', 0.06);
        on(k, 'T', () => k.box(0.52, 0.4, 0.03, 0, 1.55, 0.2, wt, 0.02));
        for (const s of [-1, 1]) k.rod([0, 2, 0], [s * 0.22, 2.32, 0], 0.015, 'steel', 5);
        return;
      }
      k.box(0.46, 0.44, 0.42, 0, 1.5, 0, S1, 0.1);
      for (const s of [-1, 1]) {
        k.box(0.07, 0.115, 0.02, s * 0.105, 1.68, 0.205, '#1c1a24', 0.015);
        k.box(0.026, 0.035, 0.012, s * 0.105 + 0.014, 1.745, 0.216, wt, 0.003);
        k.box(0.075, 0.03, 0.015, s * 0.13, 1.605, 0.207, mix(S1, '#ff5a6a', 0.35), 0.005);
        k.box(0.05, 0.1, 0.1, s * 0.235, 1.65, 0, S1, 0.02);
        if (o.brow) k.box(0.1, 0.025, 0.02, s * 0.105, 1.83, 0.207, hair, 0.004);
      }
      k.box(0.05, 0.05, 0.04, 0, 1.63, 0.21, mix(S1, 'black', 0.06), 0.015);
      k.box(0.1, 0.022, 0.015, 0, 1.558, 0.207, '#7a2f2f', 0.005);
      for (const s of [-1, 1]) k.box(0.022, 0.036, 0.015, s * 0.058, 1.564, 0.207, '#7a2f2f', 0.005);
      const H = o.h;
      if (H == 'short' || H == 'long' || H == 'bun' || H == 'pony' || H == 'girl') {
        k.box(0.5, 0.17, 0.46, 0, 1.86, -0.01, hair, 0.07);
        k.box(0.5, 0.3, 0.13, 0, 1.62, -0.19, hair, 0.05);
        k.box(0.44, 0.08, 0.06, 0.03, 1.88, 0.2, hair, 0.03);
      }
      if (H == 'long') {
        k.box(0.48, 0.56, 0.12, 0, 1.2, -0.22, hair, 0.05);
        for (const s of [-1, 1]) k.box(0.08, 0.5, 0.2, s * 0.24, 1.3, -0.08, hair, 0.03);
      }
      if (H == 'bun') {
        k.ball(0.13, 0, 1.96, -0.24, hair, 9);
        k.on('GB', () => k.box(0.08, 0.08, 0.05, 0.09, 1.96, -0.34, wt, 0.01));
      }
      if (H == 'pony') {
        k.box(0.12, 0.12, 0.1, 0, 1.86, -0.27, 'hot', 0.02);
        k.box(0.14, 0.46, 0.14, 0, 1.42, -0.33, hair, 0.05);
      }
      if (H == 'girl')
        for (const s of [-1, 1]) {
          k.ball(0.11, s * 0.27, 1.86, -0.08, hair, 8);
          k.box(0.09, 0.24, 0.09, s * 0.3, 1.58, -0.08, hair, 0.03);
        }
      if (H == 'turban') {
        on(k, 'B', () => {
          k.lathe(
            [
              [0.27, 1.82],
              [0.32, 1.9],
              [0.31, 2],
              [0.22, 2.1],
              [0, 2.12]
            ],
            wt,
            12
          );
          k.at(0, 1.98, 0.24, () => k.box(0.12, 0.16, 0.08, 0, -0.08, 0, wt, 0.02), 0, 0, PI / 4);
        });
      }
      if (H == 'cap') {
        on(k, 'B', () => {
          k.box(0.48, 0.16, 0.46, 0, 1.86, 0, wt, 0.07);
          k.box(0.4, 0.04, 0.24, 0, 1.86, 0.3, wt, 0.02);
        });
        k.box(0.48, 0.14, 0.1, 0, 1.72, -0.2, hair, 0.03);
      }
      if (H == 'hat') {
        k.lathe(
          [
            [0.46, 1.86],
            [0.46, 1.89],
            [0.27, 1.9],
            [0.24, 2.1],
            [0, 2.12]
          ],
          o.hatC || '#b98a4a',
          14
        );
        k.box(0.5, 0.14, 0.1, 0, 1.72, -0.18, hair, 0.03);
      }
      if (H == 'mohawk') {
        on(k, 'GB', () => {
          for (let i = 0; i < 5; i++) k.box(0.08, 0.2 - abs(i - 2) * 0.03, 0.1, 0, 1.92, 0.16 - i * 0.09, wt, 0.02);
        });
        k.box(0.47, 0.06, 0.44, 0, 1.88, 0, hair, 0.02);
      }
      if (H == 'hood') {
        k.box(0.5, 0.12, 0.46, 0, 1.88, -0.02, hair, 0.05);
        on(k, 'A', () => {
          k.box(0.56, 0.24, 0.16, 0, 1.44, -0.24, wt, 0.06);
        });
        k.box(0.46, 0.1, 0.08, 0.04, 1.86, 0.2, hair, 0.03);
        k.box(0.12, 0.09, 0.06, -0.14, 1.8, 0.215, hair, 0.02);
      }
      if (H == 'helmet') {
        on(k, 'A', () => {
          k.box(0.56, 0.5, 0.54, 0, 1.52, -0.02, wt, 0.16);
        });
        on(k, 'W', () => k.box(0.46, 0.2, 0.06, 0, 1.64, 0.235, INK, 0.03));
        on(k, 'GB', () => k.box(0.05, 0.03, 0.5, 0, 2.02, -0.02, wt, 0.01));
      }
      if (o.visor) {
        on(k, 'GB', () => k.box(0.48, 0.09, 0.05, 0, 1.69, 0.205, wt, 0.02));
        for (const s of [-1, 1]) k.box(0.04, 0.1, 0.24, s * 0.245, 1.69, 0.1, '#2b3048', 0.01);
      }
      if (o.goggles) {
        for (const s of [-1, 1]) {
          k.at(s * 0.11, 1.72, 0.22, () => k.ring(0.075, 0.022, 0, 0, 0, 'gold', { n: 12, m: 5 }));
          on(k, 'GB', () => k.box(0.1, 0.1, 0.01, s * 0.11, 1.67, 0.215, wt, 0.02));
        }
        k.box(0.49, 0.05, 0.02, 0, 1.7, -0.215, 'brown', 0.005);
      }
      if (o.tash) {
        k.box(0.2, 0.05, 0.04, 0, 1.585, 0.215, o.tash, 0.015);
        for (const s of [-1, 1]) k.box(0.05, 0.08, 0.03, s * 0.115, 1.59, 0.21, o.tash, 0.01);
      }
      if (o.beard) k.box(0.44, 0.2, 0.1, 0, 1.44, 0.17, o.beard, 0.05);
      if (o.bindi) k.box(0.03, 0.03, 0.01, 0, 1.82, 0.212, 'red', 0.005);
      if (o.specs) for (const s of [-1, 1]) k.ring(0.07, 0.012, s * 0.11, 1.735, 0.222, INK, { n: 10, m: 4 });
      if (o.ears)
        for (const s of [-1, 1])
          on(k, 'GB', () => {
            k.box(0.1, 0.16, 0.06, s * 0.16, 2, 0, wt, 0.02);
          });
      if (o.phones) {
        for (const s of [-1, 1]) {
          on(k, 'B', () => k.box(0.07, 0.18, 0.18, s * 0.26, 1.6, 0, wt, 0.03));
          on(k, 'GB', () => k.box(0.02, 0.08, 0.08, s * 0.3, 1.65, 0, wt, 0.01));
        }
        k.box(0.56, 0.05, 0.08, 0, 1.97, 0, '#2b3048', 0.02);
      }
    });
    if (o.cape)
      q.part('cape', [0, 1.42, -0.2], k =>
        on(k, 'B', () => {
          for (let i = 0; i < 4; i++) k.box(0.62 + i * 0.05, 0.3, 0.04, 0, 1.12 - i * 0.28, -0.23, wt, 0.01);
        })
      );
    if (o.pack)
      q.part('jet', [0, 0.8, -0.34], k =>
        k.on('G', () => {
          for (const s of [-1, 1])
            k.at(s * 0.15, 0.8, -0.34, () =>
              k.lathe(
                [
                  [0.07, 0],
                  [0.09, -0.16],
                  [0.05, -0.5],
                  [0, -0.8]
                ].reverse(),
                '#ffb84a',
                7
              )
            );
        })
      );
    return q;
  }
  Object.assign(BUILD, {
    hero: q => folk(q, { h: 'hood', hair: '#38205a', visor: 1, glowS: 1, boots: 1, pack: 1, glove: '#2b3048', shoe: '#2b3048', brow: 1 }),
    hera: q =>
      folk(q, {
        skin: '#c98a5c',
        h: 'pony',
        hair: '#1c1426',
        visor: 1,
        glowS: 1,
        boots: 1,
        pack: 1,
        glove: '#2b3048',
        shoe: '#2b3048',
        w: 0.56
      }),
    herob: q => folk(q, { robot: 1, glowS: 1, boots: 1, pack: 1, legC: 'B', shoe: '#2b3048', glove: '#59617d' }),
    herot: q =>
      folk(q, { skin: '#b87848', h: 'turban', visor: 1, glowS: 1, boots: 1, pack: 1, glove: '#2b3048', shoe: '#2b3048', brow: 1 }),
    p0: q => folk(q, { h: 'short', long: 1, skin: '#c98a5c', shoe: '#8f5631', brow: 1 }),
    p1: q => folk(q, { h: 'long', dress: 1, skin: '#e8b48a', bare: 1, legC: 'p', shoe: '#ff5a8a', w: 0.54 }),
    p2: q => folk(q, { h: 'cap', skin: '#f0c09a', bare: 1 }),
    p3: q => folk(q, { h: 'girl', skin: '#a86c40', dress: 1, bare: 1, legC: 'p', shoe: '#ffd93a', w: 0.52 }),
    p4: q => folk(q, { h: 'turban', skin: '#b87848', long: 1, beard: '#e8e8ea', tash: '#e8e8ea', shoe: '#6b4a2c' }),
    p5: q => folk(q, { h: 'bun', skin: '#c08050', dress: 1, sash: 1, bindi: 1, legC: 'A', shoe: '#ffb35a', w: 0.54, bare: 1 }),
    p6: q => folk(q, { h: 'mohawk', skin: '#e0a878', visor: 1, vest: 1, glowS: 1, shoe: '#22242e' }),
    p7: q => folk(q, { h: 'short', skin: '#8f5a34', tie: 1, specs: 1, bag: '#5a3a22', shoe: '#22242e', brow: 1 }),
    p8: q => folk(q, { h: 'pony', skin: '#f2c8a4', phones: 1, vest: 1, shoe: '#19e3ff', w: 0.55 }),
    bot: q => folk(q, { robot: 1, arms: 'p', shoe: '#59617d', glove: '#59617d' }),
    cop: q => {
      folk(q, { robot: 1, shoe: '#22242e', glove: '#22242e' });
      q.part('head', [0, 1.5, 0], k => {
        k.box(0.5, 0.08, 0.46, 0, 1.9, 0, '#22305a', 0.03);
        k.on('G', () => {
          k.box(0.12, 0.1, 0.12, 0.12, 1.98, 0, '#ff2020', 0.02);
          k.box(0.12, 0.1, 0.12, -0.12, 1.98, 0, '#2060ff', 0.02);
        });
      });
    },
    dadi: q => folk(q, { h: 'bun', hair: '#dfe3ec', skin: '#b87848', goggles: 1, sash: 1, long: 1, w: 0.6, glowS: 1, shoe: '#8f5631' }),
    captain: q =>
      folk(q, { h: 'hat', hatC: '#25357a', hair: '#3a2a20', skin: '#c98a5c', tash: '#3a2a20', scarf: '#ff7a1f', coat: 1, shoe: '#4b3328' }),
    mika: q => folk(q, { h: 'pony', hair: '#ff2e88', skin: '#e8b48a', goggles: 1, glowS: 1, vest: 1, shoe: '#22242e', w: 0.55 }),
    prof: q => folk(q, { h: 'mohawk', hair: '#f4f4f0', skin: '#f0c8a4', goggles: 1, coat: 1, beard: '#f4f4f0', shoe: '#59617d' }),
    tara: q => folk(q, { h: 'hat', hair: '#2a1a16', skin: '#8f5a34', vest: 1, scarf: '#ffd93a', shoe: '#6b4a2c', bare: 1 }),
    static: q => folk(q, { tv: 1, cape: 1, tie: 1, glove: '#f4f4f0', shoe: '#22242e', w: 0.64 }),
    jugnu(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('M', () => {
          k.blob(0.26, 0.3, 0.24, 0, 0.42, 0, '#e8edf7', { n: 14, m: 9 });
        });
        k.box(0.4, 0.22, 0.06, 0, 0.44, 0.2, '#141a30', 0.05);
        k.on('G', () => {
          for (const s of [-1, 1]) k.box(0.09, 0.12, 0.03, s * 0.1, 0.49, 0.23, '#7affff', 0.02);
          k.box(0.1, 0.025, 0.02, 0, 0.46, 0.235, '#7affff', 0.005);
        });
        for (const s of [-1, 1]) {
          k.rod([s * 0.1, 0.68, 0], [s * 0.2, 0.95, 0.05], 0.015, 'steel', 5);
          k.on('G', () => k.ball(0.045, s * 0.2, 0.97, 0.05, '#ffe14d', 7));
          k.on('M', () => k.box(0.1, 0.12, 0.1, s * 0.3, 0.32, 0.04, '#59617d', 0.03));
        }
        k.on('GA', () => {
          k.blob(0.2, 0.22, 0.2, 0, 0.1, -0.12, 'white', { n: 12, m: 8 });
        });
        k.on('M', () =>
          k.lathe(
            [
              [0.21, 0.22],
              [0.24, 0.28]
            ],
            '#59617d',
            12
          )
        );
      });
      for (const [l, s] of [
        ['wingL', 1],
        ['wingR', -1]
      ])
        q.part(l, [s * 0.18, 0.6, -0.12], k =>
          k.on('GB', () => {
            k.at(
              s * 0.18,
              0.6,
              -0.12,
              () => {
                k.box(0.42, 0.015, 0.2, s * 0.24, 0, -0.04, 'white', 0.005);
                k.box(0.3, 0.015, 0.14, s * 0.18, -0.06, -0.16, mix('white', 'black', 0.3), 0.005);
              },
              s * 0.3
            );
          })
        );
    }
  });

  /* ----- vehicles ----- */
  const tyre4 = (q, l, x, y, z, r, w, rim = '#cfd6e2', n = 14) =>
    q.part(l, [x, y, z], k =>
      k.at(
        x,
        y,
        z,
        () => {
          k.lathe(
            [
              [r * 0.62, -w / 2],
              [r * 0.9, -w / 2],
              [r, -w * 0.3],
              [r, w * 0.3],
              [r * 0.9, w / 2],
              [r * 0.62, w / 2]
            ],
            '#17181f',
            n
          );
          k.on('M', () => {
            k.lathe(
              [
                [0, -w * 0.36],
                [r * 0.64, -w * 0.36]
              ].reverse(),
              rim,
              n
            );
            k.lathe(
              [
                [r * 0.64, w * 0.36],
                [0, w * 0.36]
              ],
              rim,
              n
            );
          });
          for (let i = 0; i < 5; i++)
            for (const s of [-1, 1])
              k.at(
                0,
                s * w * 0.37,
                0,
                () => k.box(r * 0.16, 0.02, r * 0.56, 0, -0.01, r * 0.34, mix(rim, 'black', 0.35), 0.005),
                i * PI * 0.4
              );
          k.on('GB', () => {
            for (const s of [-1, 1])
              k.lathe(
                [
                  [r * 0.6, s * w * 0.4],
                  [r * 0.66, s * w * 0.4]
                ],
                'white',
                n
              );
          });
        },
        0,
        0,
        PI / 2
      )
    );
  const side4 = (k, P, w, c, y = 0, l = 'A', x = 0) => k.on(l, () => k.at(x, y, 0, () => k.ext(P, w, 0, 0, 0, c), -PI / 2)); // a shape seen from the side: [z, y] points, w wide
  function car4(q, o) {
    // o: L length, W width, h body height, hood, cab [z0, z1, front slope, back slope, height], r wheel radius
    const { L, W, h, y = 0.28, r = 0.38, cab } = o,
      z0 = -L / 2,
      z1 = L / 2,
      wx = W / 2 + 0.02,
      wz = L * (o.wz || 0.31);
    q.part('body', [0, 0, 0], k => {
      const nose = o.nose || 0.22,
        tail = o.tail || 0.16;
      side4(
        k,
        [
          [z0, y],
          [z1 - 0.1, y],
          [z1, y + h * 0.3],
          [z1 - 0.06, y + h * (1 - nose)],
          [z1 - L * 0.3, y + h],
          [z0 + 0.06, y + h],
          [z0, y + h * (1 - tail)]
        ],
        W,
        'white'
      );
      k.box(W * 1.01, 0.1, L * 0.96, 0, y - 0.02, 0, '#15161d', 0.02);
      const [a, b, f, g, H] = cab,
        T = y + h;
      side4(
        k,
        [
          [a, T - 0.02],
          [b, T - 0.02],
          [b - f, T + H],
          [a + g, T + H]
        ],
        W * 0.86,
        '#0c0d14',
        0,
        'W'
      );
      side4(
        k,
        [
          [a + g * 0.8, T + H - 0.05],
          [b - f * 0.86, T + H - 0.05],
          [b - f, T + H + 0.05],
          [a + g, T + H + 0.05]
        ],
        W * 0.84,
        'white'
      );
      for (const s of [-1, 1]) {
        side4(
          k,
          [
            [b, T - 0.02],
            [b - 0.12, T - 0.02],
            [b - f - 0.1, T + H],
            [b - f, T + H]
          ],
          0.06,
          'white',
          0,
          'A',
          s * W * 0.41
        );
        side4(
          k,
          [
            [a, T - 0.02],
            [a + 0.16, T - 0.02],
            [a + g + 0.14, T + H],
            [a + g, T + H]
          ],
          0.06,
          'white',
          0,
          'A',
          s * W * 0.41
        );
        k.on('A', () => k.box(0.06, H, 0.09, s * W * 0.41, T, (a + b) / 2 - 0.05, 'white', 0.01)); // lamps, mirrors, handles
        k.on('H', () => k.box(W * 0.24, 0.1, 0.06, s * W * 0.34, y + h * 0.5, z1 - 0.035, 'white', 0.02));
        k.on('R', () => k.box(W * 0.26, 0.09, 0.05, s * W * 0.34, y + h * 0.62, z0, 'white', 0.02));
        k.on('A', () => k.box(0.2, 0.11, 0.1, s * (W / 2 + 0.02), T + 0.04, b - 0.2, 'white', 0.03));
        k.on('M', () => k.box(0.02, 0.04, 0.16, s * (W / 2 + 0.005), y + h * 0.78, (a + b) / 2 - 0.4, 'steel', 0.005));
        k.on('GB', () => {
          k.box(0.05, 0.04, L * 0.52, s * (W / 2 - 0.04), y - 0.05, 0, 'white', 0.01);
        });
        for (const z of [wz, -wz]) {
          const P = [],
            n = 9,
            R1 = r + 0.035,
            R2 = r + (o.flare || 0.1);
          for (let i = 0; i <= n; i++) {
            const t = (PI * i) / n;
            P.push([z + cos(t) * R2, r - 0.02 + sin(t) * R2]);
          }
          for (let i = n; i >= 0; i--) {
            const t = (PI * i) / n;
            P.push([z + cos(t) * R1, r - 0.02 + sin(t) * R1]);
          }
          side4(k, P, 0.34, o.dark ? '#22242e' : 'white', 0, o.dark ? 'p' : 'A', s * (W / 2 + 0.01));
        }
      }
      k.on('M', () => {
        k.box(W * 0.5, 0.12, 0.05, 0, y + h * 0.24, z1 - 0.03, '#3a3f4e', 0.01);
      });
      k.box(0.46, 0.13, 0.03, 0, y + h * 0.3, z0 - 0.01, '#fff3c0', 0.01);
      if (o.extra) o.extra(k, { y, T, H, z0, z1, W, L, a, b });
    });
    for (const s of [-1, 1]) {
      tyre4(q, 'wheelF', s * wx, r, wz, r, 0.24, o.rim);
      tyre4(q, 'wheelB', s * wx, r, -wz, r, 0.24, o.rim);
    }
    return q;
  }
  const rider4 = [0, 0.55, 0],
    sky4c = '#19e3ff';
  Object.assign(BUILD, {
    sport: q =>
      car4(q, {
        L: 4.4,
        W: 2,
        h: 0.52,
        y: 0.2,
        r: 0.37,
        nose: 0.55,
        tail: 0.1,
        cab: [-1.35, 0.75, 1.1, 0.75, 0.5],
        rim: '#f4b52f',
        extra(k, c) {
          k.on('A', () => {
            k.box(1.9, 0.06, 0.34, 0, c.T + 0.34, c.z0 + 0.14, 'white', 0.02);
            for (const s of [-1, 1]) {
              k.box(0.06, 0.34, 0.2, s * 0.7, c.T, c.z0 + 0.16, 'white', 0.01);
              k.box(0.34, 0.12, 0.8, s * 0.82, c.T - 0.06, -1.1, 'white', 0.05);
            }
          });
          k.on('B', () => {
            for (const s of [-1, 1]) k.box(0.16, 0.012, 1.3, s * 0.22, c.T - 0.1, 1.36, 'white', 0.002);
          });
          for (const s of [-1, 1]) k.on('G', () => k.tube(0.08, 0.1, s * 0.4, 0.3, c.z0 - 0.06, '#ff8a2a', { n: 10 }));
          k.on('GB', () => k.box(1.5, 0.035, 0.03, 0, c.y + 0.3, c.z1 - 0.04, 'white', 0.005));
        }
      }),
    hatch: q =>
      car4(q, {
        L: 3.7,
        W: 1.76,
        h: 0.62,
        y: 0.26,
        r: 0.34,
        cab: [-1.55, 0.86, 0.62, 0.34, 0.62],
        extra(k, c) {
          k.on('M', () => {
            for (const s of [-1, 1]) k.box(0.05, 0.05, 1.7, s * 0.6, c.T + c.H + 0.04, -0.4, 'steel', 0.01);
          });
        }
      }),
    suv: q =>
      car4(q, {
        dark: 1,
        flare: 0.13,
        L: 4.5,
        W: 2.1,
        h: 0.8,
        y: 0.46,
        r: 0.5,
        cab: [-2, 0.95, 0.5, 0.16, 0.72],
        wz: 0.32,
        extra(k, c) {
          k.on('M', () => {
            k.box(1.7, 0.1, 2, 0, c.T + c.H + 0.04, -0.6, '#3a3f4e', 0.02);
            for (const s of [-1, 1]) k.box(0.08, 0.1, 2, s * 0.84, c.T + c.H + 0.1, -0.6, 'steel', 0.02);
            k.box(1.6, 0.26, 0.12, 0, c.y + 0.02, c.z1 + 0.06, '#3a3f4e', 0.04);
          });
          k.on('H', () => {
            for (let i = -1; i < 2; i++) k.box(0.24, 0.14, 0.08, i * 0.42, c.T + c.H + 0.06, 0.42, 'white', 0.02);
          });
          k.at(0, c.y + 0.66, c.z0 - 0.1, () => k.tube(0.42, 0.2, 0, 0, -0.1, '#17181f', { n: 14 }));
        }
      }),
    taxi: q =>
      car4(q, {
        L: 4.1,
        W: 1.86,
        h: 0.66,
        y: 0.26,
        r: 0.35,
        cab: [-1.5, 0.8, 0.5, 0.42, 0.6],
        extra(k, c) {
          k.on('p', () => {
            k.at(
              0,
              0,
              0,
              () =>
                k.ext(
                  [
                    [-1.08, c.T + c.H - 0.02],
                    [0.3, c.T + c.H - 0.02],
                    [0.28, c.T + c.H + 0.08],
                    [-1.06, c.T + c.H + 0.08]
                  ],
                  1.62,
                  0,
                  0,
                  0,
                  '#ffd22e'
                ),
              -PI / 2
            );
          });
          k.on('G', () => k.box(0.62, 0.2, 0.22, 0, c.T + c.H + 0.08, -0.3, '#ffe14d', 0.04));
          for (let i = 0; i < 9; i++)
            for (const s of [-1, 1])
              k.box(0.012, 0.11, 0.2, s * 0.936, c.y + 0.3 + (i % 2) * 0.11, -1.6 + i * 0.4, i % 2 ? '#ffd22e' : '#fff', 0.001);
        }
      }),
    police: q =>
      car4(q, {
        L: 4.4,
        W: 1.96,
        h: 0.62,
        y: 0.28,
        r: 0.38,
        cab: [-1.5, 0.8, 0.68, 0.5, 0.58],
        rim: '#e8edf7',
        extra(k, c) {
          for (const s of [-1, 1]) {
            k.box(0.014, 0.3, 1.7, s * 0.986, c.y + 0.2, -0.3, '#f4f6fb', 0.001);
            k.on('GB', () => k.box(0.016, 0.05, 3.2, s * 0.988, c.y + 0.54, 0, 'white', 0.001));
          }
          k.on('G', () => {
            k.box(0.5, 0.16, 0.28, 0.34, c.T + c.H + 0.05, -0.35, '#ff2030', 0.05);
            k.box(0.5, 0.16, 0.28, -0.34, c.T + c.H + 0.05, -0.35, '#2a5cff', 0.05);
          });
          k.box(1.5, 0.3, 0.14, 0, c.y, c.z1 + 0.08, '#22242e', 0.04);
        }
      }),
    van(q) {
      q.part('body', [0, 0, 0], k => {
        side4(
          k,
          [
            [-2.4, 0.4],
            [2.3, 0.4],
            [2.4, 0.9],
            [2.1, 1.5],
            [1.6, 2.4],
            [-2.4, 2.4]
          ],
          2.1,
          'white'
        );
        side4(
          k,
          [
            [2.12, 1.52],
            [1.66, 2.3],
            [1.5, 2.3],
            [1.96, 1.5]
          ],
          1.86,
          INK,
          0,
          'W'
        );
        for (const s of [-1, 1]) {
          side4(
            k,
            [
              [0.9, 1.5],
              [1.9, 1.5],
              [1.5, 2.2],
              [0.9, 2.2]
            ],
            0.03,
            INK,
            0,
            'W',
            s * 1.05
          );
          k.on('H', () => k.box(0.44, 0.22, 0.06, s * 0.74, 0.8, 2.36, 'white', 0.04));
          k.on('R', () => k.box(0.2, 0.5, 0.05, s * 0.9, 0.9, -2.4, 'white', 0.03));
          k.on('B', () => k.box(0.02, 0.4, 2.9, s * 1.055, 1.1, -0.8, 'white', 0.002));
        }
        k.box(2.12, 0.16, 4.7, 0, 0.3, 0, '#15161d', 0.02);
      });
      for (const s of [-1, 1]) {
        tyre4(q, 'wheelF', s * 1, 0.42, 1.5, 0.42, 0.26);
        tyre4(q, 'wheelB', s * 1, 0.42, -1.5, 0.42, 0.26);
      }
    },
    auto(q) {
      // three wheels, a black roof, a big heart
      q.part('body', [0, 0, 0], k => {
        side4(
          k,
          [
            [-1.3, 0.3],
            [1.05, 0.3],
            [1.3, 0.62],
            [1.24, 1.02],
            [0.98, 1.12],
            [0.86, 0.5],
            [-0.1, 0.46],
            [-0.12, 0.72],
            [-0.98, 0.74],
            [-1, 1.1],
            [-1.3, 1.1]
          ],
          1.42,
          'white'
        );
        side4(
          k,
          [
            [1.18, 1.06],
            [0.86, 2.12],
            [0.78, 2.12],
            [1.06, 1.06]
          ],
          1.24,
          INK,
          0,
          'W'
        );
        side4(
          k,
          [
            [-1.34, 1.1],
            [-1.26, 1.1],
            [-1.2, 2.1],
            [0.86, 2.1],
            [0.92, 2.2],
            [-1.24, 2.25],
            [-1.34, 2.05]
          ],
          1.5,
          '#16171e',
          0,
          'p'
        );
        for (const s of [-1, 1]) {
          k.rod([s * 0.66, 1.1, 1.16], [s * 0.7, 2.12, 0.84], 0.035, 'black', 6);
          k.rod([s * 0.68, 0.7, -0.1], [s * 0.7, 2.12, -0.1], 0.03, 'black', 6);
          k.on('GB', () => {
            k.box(0.04, 0.04, 2.2, s * 0.73, 2.12, -0.2, 'white', 0.01);
            k.box(0.04, 0.035, 2.3, s * 0.71, 0.28, 0, 'white', 0.01);
          });
          k.on('H', () => k.at(s * 0.42, 0.8, 1.29, () => k.tube(0.11, 0.06, 0, 0, 0, 'white', { n: 10, b: 0.01 })));
          k.on('R', () => k.box(0.16, 0.14, 0.04, s * 0.5, 0.66, -1.31, 'white', 0.02));
          k.on('B', () => {
            for (let i = 0; i < 5; i++) k.box(0.02, 0.1, 0.12, s * 0.72, 0.44 + (i % 2) * 0.1, -1.1 + i * 0.22, 'white', 0.002);
          });
        }
        k.box(1.2, 0.14, 0.5, 0, 0.7, -0.7, '#7a2f2f', 0.05);
        k.box(1.2, 0.6, 0.12, 0, 0.8, -0.94, '#7a2f2f', 0.05);
        k.box(0.6, 0.12, 0.36, 0, 0.66, 0.1, '#3a3f4e', 0.04);
        k.on('M', () => k.rod([-0.34, 1.06, 0.74], [0.34, 1.06, 0.74], 0.025, 'steel', 6));
        k.on('G', () => {
          for (let i = 0; i < 7; i++) k.ball(0.04, -0.6 + i * 0.2, 2.24, 0.9, NEONS[i], 6);
        });
        k.box(0.7, 0.16, 0.03, 0, 1.24, -1.35, '#ffd22e', 0.01);
      });
      tyre4(q, 'wheelF', 0, 0.25, 0.98, 0.25, 0.13, '#ffd22e', 12);
      for (const s of [-1, 1]) tyre4(q, 'wheelB', s * 0.62, 0.25, -0.86, 0.25, 0.14, '#ffd22e', 12);
    },
    bus(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => k.box(2.5, 1.1, 10, 0, 0.5, 0, 'white', 0.12));
        k.on('W', () => k.box(2.44, 1, 9.86, 0, 1.6, 0, INK, 0.06));
        k.on('A', () => {
          k.box(2.5, 0.34, 10, 0, 2.6, 0, 'white', 0.12);
          for (let i = 0; i < 9; i++) for (const s of [-1, 1]) k.box(0.06, 1, 0.14, s * 1.22, 1.6, -4.6 + i * 1.15, 'white', 0.01);
        });
        k.on('B', () => {
          for (const s of [-1, 1]) k.box(0.02, 0.26, 9.8, s * 1.256, 1.02, 0, 'white', 0.002);
        });
        k.on('G', () => {
          k.box(1.8, 0.26, 0.05, 0, 2.62, 5, '#ffb02a', 0.01);
        });
        for (const s of [-1, 1]) {
          k.on('H', () => k.box(0.4, 0.2, 0.06, s * 0.9, 0.8, 4.98, 'white', 0.04));
          k.on('R', () => k.box(0.24, 0.5, 0.05, s * 1, 0.9, -5, 'white', 0.03));
          k.on('GB', () => k.box(0.04, 0.04, 9.4, s * 1.24, 0.48, 0, 'white', 0.01));
        }
        k.box(1.4, 0.3, 2.4, 0, 2.94, -1.6, '#c9ced9', 0.06);
      });
      for (const s of [-1, 1]) {
        tyre4(q, 'wheelF', s * 1.08, 0.5, 3.2, 0.5, 0.3);
        tyre4(q, 'wheelB', s * 1.08, 0.5, -2.9, 0.5, 0.3);
      }
    },
    truck(q) {
      // painted all over, with tassels and lights
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => {
          k.box(2.4, 1.5, 1.9, 0, 0.8, 2.7, 'white', 0.12);
          k.box(2.5, 0.5, 1.7, 0, 2.86, 2.66, 'white', 0.1);
        });
        k.on('W', () => k.box(2.3, 0.66, 1.8, 0, 2.24, 2.68, INK, 0.06));
        k.on('A', () => {
          for (const s of [-1, 1]) for (const z of [1.84, 3.56]) k.box(0.12, 0.66, 0.12, s * 1.13, 2.24, z, 'white', 0.02);
        });
        k.box(2.5, 0.34, 7.4, 0, 0.6, 0, '#22242e', 0.03);
        k.on('B', () => k.box(2.6, 2.1, 5.2, 0, 0.94, -1.1, 'white', 0.06));
        k.box(2.3, 0.2, 4.9, 0, 3, -1.1, '#8f5631', 0.02);
        for (const s of [-1, 1]) {
          for (let i = 0; i < 6; i++) {
            const z = -3.2 + i * 0.84;
            k.box(0.05, 1.8, 0.1, s * 1.31, 1.08, z - 0.42, '#ffd22e', 0.01);
            k.at(s * 1.32, 1.96, z, () => k.on('p', () => k.box(0.03, 0.4, 0.4, 0, -0.2, 0, RAINBOW[i % 6], 0.02)), 0, PI / 4);
            k.on('G', () => k.ball(0.06, s * 1.34, 3.08, z, NEONS[i], 6));
          }
          k.on('H', () => k.box(0.36, 0.3, 0.06, s * 0.84, 1.06, 3.66, 'white', 0.06));
          k.on('R', () => k.box(0.3, 0.2, 0.05, s * 0.9, 0.72, -3.72, 'white', 0.03));
          k.box(0.1, 0.4, 0.1, s * 1.2, 0.5, 3.7, '#ff5a2e', 0.02);
        }
        for (let i = 0; i < 9; i++) k.box(0.2, 0.3, 0.04, -1 + i * 0.25, 2.86, 3.54, RAINBOW[i % 6], 0.02);
        k.box(1.2, 0.3, 0.05, 0, 0.66, 3.68, '#ffd22e', 0.02);
        k.on('G', () => {
          for (let i = 0; i < 5; i++) k.ball(0.08, -0.9 + i * 0.45, 3.44, 3.4, NEONS[i], 7);
        });
        k.box(1.1, 0.5, 0.04, 0, 1.6, -3.72, '#ffd22e', 0.02);
      });
      for (const s of [-1, 1]) {
        tyre4(q, 'wheelF', s * 1.02, 0.52, 2.5, 0.52, 0.34, '#ff5a2e');
        for (const z of [-1.5, -2.7]) tyre4(q, 'wheelB', s * 1.02, 0.52, z, 0.52, 0.42, '#ff5a2e');
      }
    },
    monster: q => {
      car4(q, {
        L: 4.5,
        W: 2,
        h: 0.8,
        y: 1.5,
        r: 0.4,
        cab: [-0.9, 1, 0.5, 0.3, 0.72],
        wz: 0.33,
        extra(k, c) {
          k.on('M', () => {
            for (const z of [1.5, -1.5]) k.box(2.4, 0.16, 0.2, 0, 0.95, z, 'steel', 0.03);
            for (const s of [-1, 1]) for (const z of [1.5, -1.5]) k.rod([s * 0.6, 0.95, z], [s * 0.7, 1.6, z * 0.7], 0.07, '#ffd22e', 7);
          });
          k.on('B', () => {
            for (const s of [-1, 1])
              for (let i = 0; i < 4; i++)
                k.at(s * 1.01, c.y + 0.42, 1.5 - i * 0.5, () => k.box(0.02, 0.4, 0.22, 0, -0.2, 0, 'white', 0.01), 0, 0.5);
          });
          k.box(1.8, 0.5, 1.3, 0, c.y + 0.5, -1.5, '#22242e', 0.05);
        }
      });
      for (const s of [-1, 1]) {
        tyre4(q, 'wheelF', s * 1.45, 1, 1.5, 1, 0.8, '#ffd22e');
        tyre4(q, 'wheelB', s * 1.45, 1, -1.5, 1, 0.8, '#ffd22e');
      }
    },
    tractor(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => {
          k.box(0.8, 0.7, 1.7, 0, 0.8, 0.9, 'white', 0.1);
          k.box(1.5, 0.5, 1.2, 0, 0.8, -0.7, 'white', 0.1);
          for (const s of [-1, 1]) k.box(0.4, 0.12, 1.4, s * 0.82, 1.36, -0.8, 'white', 0.05);
          k.box(1.5, 0.14, 1.4, 0, 2.86, -0.6, 'white', 0.05);
        });
        for (const s of [-1, 1]) for (const z of [-1.2, 0]) k.rod([s * 0.66, 1.3, z], [s * 0.66, 2.86, z], 0.04, 'black', 5);
        k.cyl(0.07, 0.8, 0.24, 1.5, 1.3, 'black', { n: 8 });
        k.box(0.6, 0.3, 0.5, 0, 1.3, -0.8, 'black', 0.06);
        for (const s of [-1, 1]) k.on('H', () => k.box(0.2, 0.16, 0.05, s * 0.26, 1.24, 1.75, 'white', 0.03));
      });
      for (const s of [-1, 1]) {
        tyre4(q, 'wheelF', s * 0.66, 0.4, 1.3, 0.4, 0.22, '#ffd22e');
        tyre4(q, 'wheelB', s * 0.95, 0.78, -0.75, 0.78, 0.42, '#ffd22e');
      }
    },
    bike(q) {
      // light rings instead of spokes
      q.part('body', [0, 0, 0], k => {
        side4(
          k,
          [
            [-0.75, 0.62],
            [-0.3, 0.4],
            [0.32, 0.4],
            [0.62, 0.74],
            [0.44, 1.02],
            [0.02, 0.86],
            [-0.5, 0.84],
            [-1, 1]
          ],
          0.3,
          'white'
        );
        side4(
          k,
          [
            [-0.62, 0.84],
            [-0.02, 0.84],
            [-0.06, 0.94],
            [-0.6, 0.94]
          ],
          0.34,
          '#17181f',
          0,
          'p'
        );
        k.on('M', () => {
          k.box(0.36, 0.3, 0.44, 0, 0.34, -0.02, '#3a3f4e', 0.05);
          for (const s of [-1, 1]) {
            k.rod([s * 0.14, 0.36, -0.78], [s * 0.12, 0.5, -0.1], 0.035, 'steel', 6);
            k.rod([s * 0.22, 0.36, -0.1], [s * 0.26, 0.46, -1], 0.05, 'steel', 7);
          }
        });
        k.on('GB', () => {
          for (const s of [-1, 1])
            side4(
              k,
              [
                [-0.9, 0.93],
                [-0.3, 0.72],
                [0.34, 0.78],
                [0.3, 0.72],
                [-0.3, 0.66],
                [-0.86, 0.87]
              ],
              0.02,
              'white',
              0,
              'GB',
              s * 0.16
            );
        });
        k.on('R', () => k.box(0.2, 0.06, 0.05, 0, 0.94, -1.0, 'white', 0.02));
      });
      q.part('fork', [0, 0.7, 0.62], k => {
        k.on('M', () => {
          for (const s of [-1, 1]) k.rod([s * 0.11, 0.36, 0.86], [s * 0.1, 1.08, 0.5], 0.035, 'steel', 6);
          k.rod([-0.36, 1.12, 0.44], [0.36, 1.12, 0.44], 0.03, 'steel', 6);
        });
        k.on('A', () => k.box(0.26, 0.3, 0.16, 0, 0.84, 0.66, 'white', 0.06));
        k.on('H', () => k.box(0.18, 0.12, 0.04, 0, 0.94, 0.745, 'white', 0.03));
      });
      tyre4(q, 'wheelF', 0, 0.36, 0.86, 0.36, 0.16, '#17181f');
      tyre4(q, 'wheelB', 0, 0.36, -0.78, 0.36, 0.2, '#17181f');
    },
    scoot(q) {
      q.part('body', [0, 0, 0], k => {
        side4(
          k,
          [
            [-0.75, 0.3],
            [-0.1, 0.24],
            [0.4, 0.24],
            [0.4, 0.32],
            [-0.02, 0.36],
            [-0.1, 0.74],
            [-0.8, 0.78],
            [-0.86, 0.5]
          ],
          0.36,
          'white'
        );
        k.box(0.32, 0.1, 0.62, 0, 0.76, -0.44, '#5a3a22', 0.04);
        k.on('R', () => k.box(0.16, 0.08, 0.04, 0, 0.6, -0.86, 'white', 0.02));
      });
      q.part('fork', [0, 0.7, 0.56], k => {
        side4(
          k,
          [
            [0.4, 0.3],
            [0.5, 0.3],
            [0.42, 1.0],
            [0.34, 1.0]
          ],
          0.42,
          'white'
        );
        k.on('M', () => {
          k.rod([-0.3, 1.06, 0.34], [0.3, 1.06, 0.34], 0.03, 'steel', 6);
          k.rod([0, 0.28, 0.62], [0, 1.04, 0.36], 0.04, 'steel', 6);
        });
        k.on('H', () => k.box(0.16, 0.14, 0.05, 0, 0.98, 0.42, 'white', 0.04));
      });
      tyre4(q, 'wheelF', 0, 0.25, 0.64, 0.25, 0.12, '#e8edf7', 12);
      tyre4(q, 'wheelB', 0, 0.25, -0.55, 0.25, 0.13, '#e8edf7', 12);
    },
    hover(q) {
      q.part('body', [0, 0, 0], k => {
        side4(
          k,
          [
            [-1.3, 0.46],
            [-0.4, 0.34],
            [0.7, 0.36],
            [1.5, 0.5],
            [1.42, 0.62],
            [0.6, 0.78],
            [0.2, 0.7],
            [-0.5, 0.7],
            [-1.2, 0.8]
          ],
          0.4,
          'white'
        );
        k.box(0.36, 0.12, 0.8, 0, 0.7, -0.36, '#17181f', 0.05);
        k.on('M', () => {
          k.rod([-0.38, 1, 0.46], [0.38, 1, 0.46], 0.03, 'steel', 6);
          k.rod([0, 0.7, 0.66], [0, 1, 0.46], 0.04, 'steel', 6);
          for (const s of [-1, 1])
            for (const z of [0.8, -0.9])
              k.at(s * 0.5, 0.3, z, () =>
                k.lathe(
                  [
                    [0.26, 0],
                    [0.32, 0.06],
                    [0.32, 0.2],
                    [0.24, 0.24]
                  ],
                  '#3a3f4e',
                  12
                )
              );
        });
        k.on('GB', () => {
          for (const s of [-1, 1]) {
            for (const z of [0.8, -0.9])
              k.at(s * 0.5, 0.29, z, () =>
                k.lathe(
                  [
                    [0, 0.01],
                    [0.25, 0]
                  ].reverse(),
                  'white',
                  12
                )
              );
            k.box(0.02, 0.05, 1.5, s * 0.205, 0.56, 0.1, 'white', 0.005);
          }
        });
        for (const s of [-1, 1]) k.on('A', () => k.box(0.4, 0.08, 0.3, s * 0.34, 0.4, 0.8, 'white', 0.03));
        k.on('H', () => k.box(0.24, 0.08, 0.04, 0, 0.56, 1.47, 'white', 0.02));
        k.on('R', () => k.box(0.24, 0.08, 0.04, 0, 0.6, -1.28, 'white', 0.02));
      });
      q.part('jet', [0, 0.55, -1.3], k =>
        k.on('GB', () =>
          k.at(
            0,
            0.55,
            -1.3,
            () =>
              k.lathe(
                [
                  [0.14, 0],
                  [0.1, 0.5],
                  [0, 1]
                ],
                'white',
                8
              ),
            0,
            -PI / 2
          )
        )
      );
    },
    fly(q) {
      // a car without wheels that swims through the air
      q.part('body', [0, 0, 0], k => {
        side4(
          k,
          [
            [-2.1, 0.5],
            [-1.6, 0.3],
            [1.4, 0.3],
            [2.3, 0.52],
            [2.24, 0.66],
            [1.1, 0.94],
            [-1.9, 0.98],
            [-2.2, 0.84]
          ],
          1.9,
          'white'
        );
        side4(
          k,
          [
            [-1.4, 0.95],
            [1, 0.93],
            [0.1, 1.5],
            [-0.8, 1.5]
          ],
          1.56,
          INK,
          0,
          'W'
        );
        side4(
          k,
          [
            [-0.86, 1.46],
            [0.14, 1.46],
            [0.08, 1.54],
            [-0.8, 1.54]
          ],
          1.4,
          'white'
        );
        for (const s of [-1, 1]) {
          side4(
            k,
            [
              [1, 0.92],
              [0.88, 0.94],
              [0.02, 1.5],
              [0.12, 1.5]
            ],
            0.07,
            'white',
            0,
            'A',
            s * 0.74
          );
          side4(
            k,
            [
              [-1.4, 0.95],
              [-1.26, 0.95],
              [-0.7, 1.5],
              [-0.82, 1.5]
            ],
            0.07,
            'white',
            0,
            'A',
            s * 0.74
          );
          k.on('A', () => {
            k.box(0.5, 0.1, 1.1, s * 1.1, 0.62, -1.1, 'white', 0.04);
            k.box(0.36, 0.1, 0.7, s * 1.05, 0.56, 1, 'white', 0.04);
            k.box(0.07, 0.5, 0.6, s * 0.84, 0.94, -1.8, 'white', 0.02);
          });
          k.on('M', () => {
            for (const z of [1, -1.1])
              k.at(s * 1.28, 0.34, z, () =>
                k.lathe(
                  [
                    [0.34, 0],
                    [0.4, 0.08],
                    [0.4, 0.3],
                    [0.3, 0.34]
                  ],
                  '#3a3f4e',
                  14
                )
              );
          });
          k.on('GB', () => {
            for (const z of [1, -1.1])
              k.at(s * 1.28, 0.33, z, () =>
                k.lathe(
                  [
                    [0, 0.01],
                    [0.33, 0]
                  ].reverse(),
                  'white',
                  14
                )
              );
            k.box(0.02, 0.05, 3, s * 0.955, 0.7, -0.2, 'white', 0.005);
          });
          k.on('H', () => k.box(0.5, 0.07, 0.05, s * 0.6, 0.62, 2.2, 'white', 0.02));
          k.on('R', () => k.box(0.6, 0.06, 0.05, s * 0.56, 0.82, -2.2, 'white', 0.02));
        }
        k.on('B', () => k.box(0.5, 0.012, 1.1, 0, 0.87, 1.5, 'white', 0.002));
      });
      q.part('jet', [0, 0.66, -2.2], k =>
        k.on('GB', () => {
          for (const s of [-1, 1])
            k.at(
              s * 0.5,
              0.66,
              -2.2,
              () =>
                k.lathe(
                  [
                    [0.16, 0],
                    [0.13, 0.6],
                    [0, 1.5]
                  ],
                  'white',
                  8
                ),
              0,
              -PI / 2
            );
        })
      );
    },
    heli(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => {
          k.blob(1.1, 1.05, 1.9, 0, 1.6, 0.5, 'white', { e: 0.7, f: 0.8, n: 18, m: 12 });
          side4(
            k,
            [
              [-1, 1.4],
              [-1, 2.2],
              [-5, 2.1],
              [-5.2, 1.86]
            ],
            0.36,
            'white'
          );
          side4(
            k,
            [
              [-4.7, 2],
              [-5.4, 3.2],
              [-5.8, 3.2],
              [-5.4, 1.9]
            ],
            0.12,
            'white'
          );
        });
        k.on('W', () => k.blob(1.02, 0.86, 1.3, 0, 1.78, 1.3, INK, { e: 0.7, f: 0.8, n: 16, m: 10 }));
        k.on('B', () => {
          for (const s of [-1, 1]) k.box(0.04, 0.26, 3.2, s * 1.09, 1.3, 0.1, 'white', 0.01);
        });
        k.on('M', () => {
          for (const s of [-1, 1]) {
            k.rod([s * 0.95, 0.1, 1.9], [s * 0.95, 0.1, -1.1], 0.07, 'steel', 7);
            for (const z of [1.1, -0.4]) k.rod([s * 0.95, 0.1, z], [s * 0.6, 0.8, z], 0.05, 'steel', 6);
          }
          k.cyl(0.14, 0.5, 0, 2.6, 0.1, 'steel', { n: 10 });
        });
        k.on('H', () => k.box(0.3, 0.14, 0.06, 0, 0.86, 2.2, 'white', 0.04));
        k.on('G', () => {
          k.ball(0.1, 0, 2.3, -5.3, '#ff2020', 8);
          k.ball(0.08, 1.1, 1.5, 0.4, '#20ff60', 7);
          k.ball(0.08, -1.1, 1.5, 0.4, '#ff2020', 7);
        });
      });
      q.part('rotor', [0, 3.1, 0.1], k => {
        for (let i = 0; i < 4; i++) k.at(0, 3.08, 0.1, () => k.box(0.26, 0.05, 4.6, 0, 0, 2.4, '#3a3f4e', 0.02), (i * PI) / 2);
        k.on('GB', () => {
          for (let i = 0; i < 4; i++) k.at(0, 3.08, 0.1, () => k.box(0.26, 0.06, 0.24, 0, 0, 4.6, 'white', 0.02), (i * PI) / 2);
        });
        k.on('M', () => k.cyl(0.2, 0.2, 0, 3, 0.1, 'steel', { n: 10 }));
      });
    },
    plane(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => {
          k.blob(0.72, 0.78, 3.3, 0, 1.4, 0, 'white', { e: 0.7, f: 0.8, n: 16, m: 12 });
          k.box(9.4, 0.14, 1.5, 0, 2.5, 0.5, 'white', 0.05);
          k.box(9, 0.12, 1.4, 0, 0.92, 0.4, 'white', 0.05);
          k.box(3.2, 0.1, 0.9, 0, 1.6, -2.9, 'white', 0.04);
          side4(
            k,
            [
              [-2.5, 1.7],
              [-3.1, 2.9],
              [-3.5, 2.9],
              [-3.4, 1.6]
            ],
            0.12,
            'white'
          );
        });
        k.on('B', () => {
          for (const s of [-1, 1]) for (const x of [2.4, 3.6]) k.box(0.5, 0.15, 1.52, s * x, 2.495, 0.5, 'white', 0.02);
          k.lathe(
            [
              [0.01, 0],
              [0.01, 0]
            ],
            'white',
            4
          );
        });
        for (const s of [-1, 1])
          for (const x of [1.5, 3.9]) {
            k.rod([s * x, 1, 0.8], [s * x, 2.5, 0.9], 0.04, 'steel', 5);
            k.rod([s * x, 1, 0], [s * x, 2.5, 0.1], 0.04, 'steel', 5);
          }
        k.box(0.8, 0.3, 1, 0, 2, -0.5, '#4b3328', 0.08);
        k.on('W', () => k.box(0.7, 0.36, 0.05, 0, 2.05, 0.16, INK, 0.02));
        k.on('G', () => {
          k.ball(0.1, 4.7, 2.56, 0.5, '#20ff60', 7);
          k.ball(0.1, -4.7, 2.56, 0.5, '#ff2020', 7);
        });
        k.on('M', () => {
          for (const s of [-1, 1]) k.rod([s * 0.3, 1, 0.9], [s * 0.8, 0.4, 1], 0.05, 'steel', 6);
        });
        k.at(
          0,
          1.4,
          3.2,
          () =>
            k.on('M', () =>
              k.lathe(
                [
                  [0.3, 0],
                  [0.22, 0.2],
                  [0, 0.4]
                ],
                '#ffd22e',
                12
              )
            ),
          0,
          PI / 2
        );
      });
      q.part('prop', [0, 1.4, 3.4], k => {
        k.box(0.2, 1.3, 0.06, 0, 1.4, 3.4, '#8f5631', 0.03);
        k.box(0.2, 1.3, 0.06, 0, 0.1, 3.4, '#8f5631', 0.03);
        k.on('B', () => {
          k.box(0.21, 0.2, 0.07, 0, 2.52, 3.4, 'white', 0.02);
          k.box(0.21, 0.2, 0.07, 0, 0.08, 3.4, 'white', 0.02);
        });
      });
      for (const s of [-1, 1]) tyre4(q, 'wheelB', s * 0.8, 0.34, 1, 0.34, 0.2, '#ffd22e', 12);
      tyre4(q, 'wheelB', 0, 0.16, -3, 0.16, 0.1, '#ffd22e', 10);
    },
    boat(q) {
      q.part('body', [0, 0, 0], k => {
        const hull = (w, y0, y1, z0, z1, c, l) =>
          k.on(l, () => {
            const P = [
                [-w, z0],
                [w, z0],
                [w, z1 * 0.3],
                [w * 0.62, z1 * 0.72],
                [0, z1],
                [-w * 0.62, z1 * 0.72],
                [-w, z1 * 0.3]
              ],
              n = P.length,
              cen = [0, (z0 + z1) / 2];
            k.poly(
              P.map(p => [p[0], y1, p[1]]),
              [0, 1, 0],
              col(c)
            );
            P.forEach((p, i) => {
              const r = P[(i + 1) % n],
                nx = r[1] - p[1],
                nz = p[0] - r[0],
                s = nx * (p[0] - cen[0]) + nz * (p[1] - cen[1]) > 0 ? 1 : -1;
              k.poly(
                [
                  [p[0] * 0.72, y0, p[1] * 0.94],
                  [r[0] * 0.72, y0, r[1] * 0.94],
                  [r[0], y1, r[1]],
                  [p[0], y1, p[1]]
                ],
                [nx * s, -0.3, nz * s],
                col(c)
              );
            });
          });
        hull(1.15, -0.5, 0.5, -2.8, 3.4, 'white', 'A');
        hull(1.17, 0.34, 0.52, -2.82, 3.44, 'white', 'B');
        k.box(1.8, 0.06, 3, 0, 0.52, -1.1, '#8f5631', 0.01);
        side4(
          k,
          [
            [0.5, 0.5],
            [1.1, 0.5],
            [0.2, 1.2],
            [0.1, 1.2]
          ],
          1.7,
          INK,
          0,
          'W'
        );
        for (const z of [-0.6, -1.8]) {
          k.box(1.5, 0.3, 0.6, 0, 0.56, z, '#f4ead8', 0.08);
          k.box(1.5, 0.5, 0.16, 0, 0.7, z - 0.34, '#f4ead8', 0.06);
        }
        k.on('M', () => {
          k.box(0.5, 0.8, 0.5, 0, 0.1, -2.9, '#3a3f4e', 0.08);
          for (const s of [-1, 1]) k.rod([s * 1, 0.5, 2], [s * 0.4, 0.8, 3], 0.03, 'steel', 5);
        });
        k.on('GB', () => {
          for (const s of [-1, 1]) k.box(0.04, 0.06, 4, s * 1.14, 0.26, -0.7, 'white', 0.01);
        });
        k.on('H', () => k.box(0.3, 0.1, 0.05, 0, 0.56, 3.1, 'white', 0.02));
      });
    },
    jetski(q) {
      q.part('body', [0, 0, 0], k => {
        side4(
          k,
          [
            [-1.4, 0],
            [1, -0.1],
            [1.6, 0.4],
            [0.9, 0.64],
            [0.3, 0.6],
            [-0.2, 0.52],
            [-1.3, 0.56]
          ],
          0.86,
          'white'
        );
        side4(
          k,
          [
            [0.8, 0.6],
            [0.4, 0.96],
            [0.26, 0.96],
            [0.2, 0.56]
          ],
          0.4,
          'white',
          0,
          'B'
        );
        k.box(0.36, 0.2, 1.1, 0, 0.54, -0.6, '#17181f', 0.08);
        k.on('M', () => k.rod([-0.36, 1.02, 0.3], [0.36, 1.02, 0.3], 0.03, 'steel', 6));
        k.on('GB', () => {
          for (const s of [-1, 1]) k.box(0.03, 0.06, 2, s * 0.44, 0.3, -0.2, 'white', 0.01);
        });
      });
    },
    airboat(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => k.box(2.2, 0.5, 4.6, 0, -0.1, 0, 'white', 0.14));
        k.at(0, 0, 2.3, () => k.on('A', () => k.box(2.2, 0.5, 0.8, 0, 0, 0.2, 'white', 0.1)), 0, -0.35);
        k.box(1, 0.16, 0.8, 0, 1.1, 0.2, '#7a2f2f', 0.06);
        k.box(1, 0.7, 0.14, 0, 1.2, -0.2, '#7a2f2f', 0.06);
        k.on('M', () => {
          for (const s of [-1, 1]) for (const z of [0.5, -0.1]) k.rod([s * 0.4, 0.4, z], [s * 0.4, 1.1, z], 0.04, 'steel', 5);
          k.ring(1.15, 0.05, 0, 1.75, -1.7, 'steel', { n: 22, m: 6 });
          for (let i = 0; i < 6; i++) k.rod([0, 1.75, -1.75], [cos(i) * 1.15, 1.75 + sin(i) * 1.15, -1.7], 0.015, 'steel', 4);
          k.rod([0.8, 0.4, -1.7], [0, 1.75, -1.7], 0.06, 'steel', 6);
          k.rod([-0.8, 0.4, -1.7], [0, 1.75, -1.7], 0.06, 'steel', 6);
        });
        k.on('B', () => {
          for (const s of [-1, 1]) k.box(0.06, 1.7, 0.5, s * 0.42, 0.9, -2.2, 'white', 0.02);
        });
        k.on('H', () => k.box(0.4, 0.14, 0.06, 0, 0.44, 2.2, 'white', 0.04));
      });
      q.part('prop', [0, 1.75, -1.5], k => {
        k.box(0.16, 1, 0.06, 0, 1.75, -1.5, '#8f5631', 0.03);
        k.box(0.16, 1, 0.06, 0, 0.75, -1.5, '#8f5631', 0.03);
      });
    },
    drone(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => k.blob(0.5, 0.24, 0.5, 0, 0, 0, 'white', { n: 14, m: 8 }));
        k.on('G', () => {
          k.box(0.24, 0.1, 0.1, 0.2, 0.2, 0, '#ff2030', 0.03);
          k.box(0.24, 0.1, 0.1, -0.2, 0.2, 0, '#2a5cff', 0.03);
        });
        k.on('GB', () => k.ball(0.12, 0, -0.18, 0.2, 'white', 9));
        k.on('M', () => {
          for (const s of [-1, 1])
            for (const t of [-1, 1]) {
              k.rod([0, 0, 0], [s * 0.7, 0.08, t * 0.7], 0.035, 'steel', 5);
              k.ring(0.3, 0.025, 0, 0, 0, 'steel', { n: 4, m: 3 });
            }
        });
      });
      for (const s of [-1, 1])
        for (const t of [-1, 1])
          q.part('rotor', [s * 0.7, 0.14, t * 0.7], k => k.box(0.5, 0.02, 0.07, s * 0.7, 0.13, t * 0.7, '#3a3f4e', 0.005));
    },
    metro(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => {
          side4(
            k,
            [
              [-6, 0.2],
              [6, 0.2],
              [6, 2.8],
              [-6, 2.8]
            ],
            2.6,
            'white'
          );
          k.box(2.3, 0.3, 11.6, 0, 2.76, 0, 'white', 0.1);
        });
        k.on('W', () => {
          k.box(2.64, 0.9, 11, 0, 1.4, 0, INK, 0.02);
        });
        k.on('A', () => {
          for (let i = 0; i < 6; i++) for (const s of [-1, 1]) k.box(0.05, 0.9, 0.5, s * 1.32, 1.4, -5 + i * 2, 'white', 0.01);
        });
        k.on('GB', () => {
          for (const s of [-1, 1]) {
            k.box(0.04, 0.1, 11.8, s * 1.32, 1.1, 0, 'white', 0.01);
            k.box(0.04, 0.06, 11.8, s * 1.32, 2.5, 0, 'white', 0.01);
          }
        });
        k.box(1.4, 0.6, 11, 0, -0.3, 0, '#22242e', 0.05);
      });
    },
    mnose(q) {
      q.part('body', [0, 0, 0], k => {
        side4(
          k,
          [
            [-2, 0.2],
            [1.2, 0.2],
            [2.2, 0.8],
            [1.6, 1.7],
            [-0.4, 2.8],
            [-2, 2.8]
          ],
          2.6,
          'white'
        );
        side4(
          k,
          [
            [1.5, 1.78],
            [-0.2, 2.74],
            [-0.7, 2.74],
            [0.9, 1.7]
          ],
          2.3,
          INK,
          0,
          'W'
        );
        for (const s of [-1, 1]) {
          k.on('H', () => k.box(0.5, 0.16, 0.08, s * 0.8, 0.9, 2.02, 'white', 0.04));
          k.on('GB', () => k.box(0.04, 0.1, 3.2, s * 1.32, 1.1, -0.4, 'white', 0.01));
        }
        k.box(1.4, 0.6, 3, 0, -0.3, -0.4, '#22242e', 0.05);
      });
    },
    loopcar(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => {
          k.box(1.6, 0.5, 2.4, 0, 0.2, 0, 'white', 0.14);
          k.box(1.6, 0.5, 0.2, 0, 0.6, 0.95, 'white', 0.06);
          for (const s of [-1, 1]) k.box(0.14, 0.4, 2, s * 0.74, 0.6, 0, 'white', 0.05);
        });
        k.on('GB', () => {
          for (const s of [-1, 1]) k.box(0.03, 0.08, 2.2, s * 0.82, 0.4, 0, 'white', 0.01);
        });
        for (const z of [0.3, -0.7]) {
          k.box(1.3, 0.2, 0.5, 0, 0.6, z, '#22242e', 0.05);
          k.box(1.3, 0.7, 0.14, 0, 0.7, z - 0.32, '#22242e', 0.05);
        }
      });
    }
  });

  /* ----- animals ----- */
  function beast4(q, o) {
    // L, W, H of the body, leg height and thickness, neck [length, lean], head [w, h, l], and what makes it special
    const { L, W, H, leg, lt = 0.2, c = 'A' } = o,
      y0 = leg,
      zF = L * 0.36,
      zB = -L * 0.36,
      on = (k, l, f) => (l in KIND4 ? k.on(l, () => f('white')) : f(l)),
      c2 = o.c2 || c;
    for (const [l, x, z] of [
      ['fl', 1, zF],
      ['fr', -1, zF],
      ['bl', 1, zB],
      ['br', -1, zB]
    ])
      q.part(l, [x * (W / 2 - lt * 0.55), y0 + H * 0.2, z], k => {
        const X = x * (W / 2 - lt * 0.55),
          t = lt;
        on(k, o.legC || c, w => {
          k.box(t * 1.25, y0 * 0.5 + H * 0.2, t * 1.4, X, y0 * 0.52, z, w, 0.04);
          k.box(t, y0 * 0.44, t * 1.05, X, y0 * 0.1, z, w, 0.03);
        });
        k.box(t * 1.2, y0 * 0.13, t * 1.4, X, 0, z + t * 0.1, o.hoof || '#3a2f2a', 0.03);
      });
    q.part('body', [0, y0, 0], k => {
      on(k, c, w => k.box(W, H, L, 0, y0, 0, w, min(W, H) * 0.22));
      if (o.belly) k.box(W * 0.8, H * 0.2, L * 0.8, 0, y0 - 0.01, 0, o.belly, 0.05);
      if (o.stripes)
        for (let i = 0; i < 6; i++) {
          const z = -L * 0.4 + i * L * 0.16;
          k.box(W * 1.015, H * 0.62, L * 0.045, 0, y0 + H * 0.38, z, o.stripes, 0.01);
        }
      if (o.spots)
        for (let i = 0; i < 14; i++) {
          const r = rng(i * 7 + 3),
            s = i % 2 ? 1 : -1;
          k.box(
            0.02,
            H * (0.16 + r() * 0.16),
            L * 0.11,
            s * W * 0.503,
            y0 + H * (0.2 + r() * 0.55),
            (r() - 0.5) * L * 0.85,
            o.spots,
            0.005
          );
        }
      if (o.hump) for (const z of o.hump) on(k, c, w => k.blob(W * 0.42, H * 0.5, L * 0.13, 0, y0 + H, z * L, w, { n: 10, m: 7 }));
      if (o.saddle) {
        k.on('B', () => {
          k.box(W * 1.05, H * 0.5, L * 0.32, 0, y0 + H * 0.56, o.saddle * L, 'white', 0.04);
        });
        k.box(W * 0.7, 0.14, L * 0.26, 0, y0 + H, o.saddle * L, '#6b3a22', 0.05);
        k.on('GB', () => {
          for (const s of [-1, 1]) k.box(0.03, 0.05, L * 0.32, s * W * 0.53, y0 + H * 0.54, o.saddle * L, 'white', 0.01);
        });
      }
      if (o.back) o.back(k, y0 + H);
    });
    const N = o.neck || [0, 0],
      hd = o.head,
      b = [0, y0 + H * 0.8, L * 0.44],
      nx = sin(N[1]) * N[0],
      ny = cos(N[1]) * N[0];
    q.part('neck', b, k => {
      if (N[0])
        k.at(
          b[0],
          b[1] - H * 0.15,
          b[2] - W * 0.2,
          () =>
            on(k, c, w => {
              k.box(W * (o.nw || 0.5), N[0] + H * 0.2, W * (o.nw || 0.5) * 1.2, 0, 0, 0, w, 0.06);
            }),
          0,
          N[1]
        );
      if (o.mane)
        k.at(
          b[0],
          b[1] - H * 0.05,
          b[2] - W * 0.2,
          () => on(k, o.mane, w => k.box(W * 0.16, N[0] + H * 0.3, W * 0.24, 0, 0, -W * 0.36, w, 0.03)),
          0,
          N[1]
        );
      const [hw, hh, hl] = hd;
      k.at(0, b[1] + ny, b[2] + nx, () => {
        on(k, o.headC || c, w => k.box(hw, hh, hl * 0.6, 0, -hh * 0.3, hl * 0.1, w, hw * 0.2));
        on(k, o.snout || c, w => k.box(hw * 0.74, hh * 0.62, hl * 0.5, 0, -hh * 0.3, hl * 0.5, w, hw * 0.16));
        for (const s of [-1, 1]) {
          k.box(0.02 + hw * 0.06, hh * 0.22, hh * 0.16, s * hw * 0.5, hh * 0.18, hl * 0.3, '#15131a', 0.01);
          k.box(0.03, hh * 0.08, hh * 0.06, s * hw * 0.52, hh * 0.3, hl * 0.33, 'white', 0.004);
          if (!o.noEar)
            on(k, o.earC || c, w =>
              k.at(
                s * hw * 0.42,
                hh * 0.6,
                -hl * 0.04,
                () => k.box(hw * (o.ear || 0.26), hh * (o.earH || 0.4), hw * 0.12, 0, 0, 0, w, 0.02),
                0,
                0,
                -s * (o.earA || 0.3)
              )
            );
        }
        k.box(hw * 0.5, hh * 0.14, 0.03, 0, hh * 0.12, hl * 0.755, o.nose || '#2a2226', 0.01);
        if (o.face) o.face(k, hw, hh, hl);
      });
    });
    if (o.tail)
      q.part('tail', [0, y0 + H * 0.8, -L * 0.48], k => {
        const [l, t, a, cc] = o.tail;
        k.at(
          0,
          y0 + H * 0.8,
          -L * 0.48,
          () => {
            on(k, cc || c, w => k.box(t, l * 0.75, t, 0, 0, 0, w, t * 0.3));
            on(k, o.tuft || cc || c, w => k.box(t * 1.5, l * 0.3, t * 1.5, 0, l * 0.72, 0, w, t * 0.4));
          },
          0,
          -PI + a
        );
      });
    return q;
  }
  Object.assign(BUILD, {
    horse: q =>
      beast4(q, {
        L: 1.9,
        W: 0.62,
        H: 0.72,
        leg: 1,
        lt: 0.2,
        neck: [0.95, 0.55],
        head: [0.34, 0.38, 0.74],
        mane: 'B',
        saddle: -0.02,
        tail: [0.9, 0.12, 0.35, 'B'],
        tuft: 'B',
        earH: 0.5
      }),
    cow: q =>
      beast4(q, {
        L: 1.9,
        W: 0.8,
        H: 0.85,
        leg: 0.72,
        lt: 0.22,
        neck: [0.36, 0.8],
        head: [0.42, 0.44, 0.72],
        c: '#f4ead8',
        spots: '#8f5631',
        snout: '#f0b8a8',
        earA: 1.2,
        ear: 0.5,
        earH: 0.22,
        tail: [0.9, 0.07, 0.15],
        tuft: '#8f5631',
        face(k, w, h) {
          for (const s of [-1, 1])
            k.on('GA', () =>
              k.at(
                s * w * 0.4,
                h * 0.55,
                0,
                () =>
                  k.lathe(
                    [
                      [0.06, 0],
                      [0.05, 0.16],
                      [0, 0.34]
                    ],
                    'white',
                    7
                  ),
                0,
                0,
                -s * 0.5
              )
            );
          k.box(w * 0.3, 0.2, 0.1, 0, -0.42, 0.1, '#ffd22e', 0.03);
        }
      }),
    eleph: q => {
      beast4(q, {
        L: 3.2,
        W: 1.7,
        H: 1.7,
        leg: 1.35,
        lt: 0.56,
        c: '#8d95a8',
        neck: [0.5, 1.1],
        nw: 0.7,
        head: [1.05, 1.1, 1],
        noEar: 1,
        snout: '#8d95a8',
        hoof: '#e8e0d0',
        tail: [1.2, 0.09, 0.1],
        saddle: -0.02,
        face(k, w, h) {
          for (const s of [-1, 1]) {
            k.at(
              s * w * 0.5,
              h * 0.5,
              -0.1,
              () => {
                k.box(0.9, 1.1, 0.1, s * 0.42, -1, 0, '#7d859a', 0.05);
                k.box(0.6, 0.8, 0.11, s * 0.4, -0.84, 0.01, '#e8a8a8', 0.04);
              },
              -s * 0.35
            );
            k.at(
              s * 0.32,
              -0.36,
              0.5,
              () =>
                k.lathe(
                  [
                    [0.09, 0],
                    [0.08, 0.4],
                    [0, 0.8]
                  ],
                  '#fff8e8',
                  8
                ),
              0,
              1.2
            );
          }
          k.on('B', () => {
            k.box(w * 0.7, 0.3, 0.06, 0, h * 0.4, 0.42, 'white', 0.03);
          });
          k.on('GB', () => {
            for (let i = -2; i < 3; i++) k.ball(0.05, i * 0.15, h * 0.36, 0.46, 'white', 6);
          });
        }
      });
      q.part('trunk', [0, 2.7, 2.8], k => {
        for (let i = 0; i < 7; i++)
          k.box(0.42 - i * 0.035, 0.32, 0.42 - i * 0.035, 0, 2.5 - i * 0.3, 2.8, i % 2 ? '#8089a0' : '#8d95a8', 0.08);
      });
    },
    camel: q =>
      beast4(q, {
        L: 1.9,
        W: 0.66,
        H: 0.75,
        leg: 1.35,
        lt: 0.19,
        c: '#d9a860',
        neck: [1.15, 0.6],
        head: [0.32, 0.34, 0.66],
        hump: [0.21, -0.37],
        saddle: -0.07,
        tail: [0.7, 0.08, 0.2],
        earH: 0.3,
        snout: '#e8c088'
      }),
    tiger: q =>
      beast4(q, {
        L: 2,
        W: 0.66,
        H: 0.62,
        leg: 0.62,
        lt: 0.22,
        c: '#ff9a2e',
        neck: [0.3, 0.9],
        head: [0.56, 0.5, 0.54],
        belly: '#fff4e0',
        stripes: '#1c1820',
        snout: '#fff4e0',
        hoof: '#fff4e0',
        earH: 0.36,
        tail: [1.2, 0.11, 0.6],
        tuft: '#1c1820',
        saddle: 0,
        face(k, w, h) {
          for (const s of [-1, 1])
            for (let i = 0; i < 2; i++) k.box(0.02, h * 0.1, 0.2, s * w * 0.505, h * 0.1 + i * h * 0.24, -0.02, '#1c1820', 0.005);
          k.box(w * 0.5, 0.03, 0.16, 0, h * 0.66, 0.02, '#1c1820', 0.01);
        }
      }),
    dog: q =>
      beast4(q, {
        L: 0.8,
        W: 0.32,
        H: 0.32,
        leg: 0.32,
        lt: 0.11,
        neck: [0.16, 0.6],
        head: [0.3, 0.28, 0.42],
        snout: 'B',
        earA: 0.7,
        ear: 0.34,
        earH: 0.5,
        tail: [0.36, 0.08, 1.1]
      }),
    cat: q =>
      beast4(q, {
        L: 0.56,
        W: 0.22,
        H: 0.22,
        leg: 0.22,
        lt: 0.07,
        neck: [0.1, 0.5],
        head: [0.26, 0.23, 0.24],
        snout: 'B',
        earH: 0.5,
        earA: 0.15,
        tail: [0.5, 0.06, 1.6]
      }),
    deer: q =>
      beast4(q, {
        L: 1.3,
        W: 0.42,
        H: 0.5,
        leg: 0.85,
        lt: 0.11,
        c: '#c98a4a',
        belly: '#f4ead8',
        neck: [0.7, 0.4],
        head: [0.26, 0.28, 0.5],
        earA: 0.9,
        earH: 0.5,
        spots: '#f4ead8',
        tail: [0.2, 0.12, 0.6, '#f4ead8'],
        face(k, w, h) {
          for (const s of [-1, 1]) {
            k.rod([s * 0.07, h * 0.5, 0], [s * 0.3, h * 0.5 + 0.6, -0.12], 0.025, '#e8dcc0', 5);
            k.rod([s * 0.18, h * 0.5 + 0.3, -0.05], [s * 0.36, h * 0.5 + 0.36, 0.16], 0.02, '#e8dcc0', 5);
          }
        }
      }),
    giraffe: q =>
      beast4(q, {
        L: 1.9,
        W: 0.7,
        H: 0.9,
        leg: 2,
        lt: 0.2,
        c: '#f0c060',
        spots: '#b8703a',
        neck: [2.7, 0.22],
        head: [0.34, 0.36, 0.7],
        tail: [1, 0.07, 0.1],
        tuft: '#4b3328',
        earA: 1,
        face(k, w, h) {
          for (const s of [-1, 1]) {
            k.rod([s * 0.09, h * 0.5, 0], [s * 0.09, h * 0.5 + 0.3, 0], 0.03, '#b8703a', 5);
            k.ball(0.05, s * 0.09, h * 0.5 + 0.32, 0, '#4b3328', 6);
          }
        }
      }),
    zebra: q =>
      beast4(q, {
        L: 1.7,
        W: 0.6,
        H: 0.68,
        leg: 0.85,
        lt: 0.19,
        c: '#f8f6f0',
        stripes: '#1c1820',
        neck: [0.8, 0.55],
        head: [0.32, 0.36, 0.7],
        mane: '#1c1820',
        snout: '#3a3438',
        tail: [0.8, 0.1, 0.2],
        tuft: '#1c1820'
      }),
    monkey: q => {
      folk(q, { skin: '#c98a5a', hair: '#6b4226', h: 'short', top: 'p', legC: 'p', shoe: '#6b4226' });
    },
    croc(q) {
      q.part('body', [0, 0, 0], k => {
        k.box(0.9, 0.42, 2.2, 0, 0.16, 0, '#4a8a3c', 0.12);
        k.box(0.7, 0.12, 2.1, 0, 0.12, 0, '#e8e0a8', 0.04);
        for (let i = 0; i < 6; i++) for (const s of [-1, 1]) k.box(0.12, 0.14, 0.16, s * 0.24, 0.56, 0.8 - i * 0.32, '#2f6a2a', 0.03);
        k.box(0.66, 0.26, 1.2, 0, 0.22, 1.6, '#4a8a3c', 0.08);
        for (const s of [-1, 1]) {
          k.box(0.18, 0.18, 0.2, s * 0.2, 0.46, 1.24, '#4a8a3c', 0.05);
          k.on('G', () => k.box(0.05, 0.08, 0.05, s * 0.28, 0.52, 1.32, '#ffe14d', 0.01));
        }
      });
      q.part('jaw', [0, 0.24, 1.05], k => {
        k.box(0.6, 0.14, 1.15, 0, 0.1, 1.6, '#e8e0a8', 0.04);
        for (let i = 0; i < 5; i++) for (const s of [-1, 1]) k.box(0.05, 0.1, 0.05, s * 0.25, 0.23, 1.2 + i * 0.2, 'white', 0.01);
      });
      q.part('tail', [0, 0.3, -1], k => {
        for (let i = 0; i < 6; i++)
          k.box(0.7 - i * 0.1, 0.36 - i * 0.045, 0.42, 0, 0.18, -1.25 - i * 0.38, i % 2 ? '#4a8a3c' : '#427f35', 0.06);
      });
      for (const [l, s, z] of [
        ['fl', 1, 0.7],
        ['fr', -1, 0.7],
        ['bl', 1, -0.7],
        ['br', -1, -0.7]
      ])
        q.part(l, [s * 0.5, 0.36, z], k => k.box(0.24, 0.36, 0.3, s * 0.56, 0, z, '#427f35', 0.06));
    },
    ostrich(q) {
      q.part('body', [0, 1.2, 0], k => {
        k.on('A', () => k.blob(0.5, 0.46, 0.75, 0, 1.55, 0, 'white', { n: 14, m: 9 }));
        k.box(0.4, 0.1, 0.4, 0, 1.96, -0.02, '#6b3a22', 0.04);
        k.on('B', () => k.box(0.56, 0.24, 0.44, 0, 1.78, -0.02, 'white', 0.05));
      });
      q.part('neck', [0, 1.7, 0.55], k => {
        k.at(0, 1.6, 0.55, () => k.box(0.16, 1.2, 0.16, 0, 0, 0, '#f0b8a8', 0.05), 0, 0.2);
        k.box(0.26, 0.24, 0.3, 0, 2.72, 0.82, '#f0b8a8', 0.08);
        k.box(0.2, 0.08, 0.24, 0, 2.76, 1.04, '#ff9a2e', 0.03);
        for (const s of [-1, 1]) k.box(0.03, 0.1, 0.08, s * 0.135, 2.82, 0.86, '#15131a', 0.01);
      });
      for (const [l, s] of [
        ['legL', 1],
        ['legR', -1]
      ])
        q.part(l, [s * 0.2, 1.3, 0], k => {
          k.box(0.16, 0.7, 0.18, s * 0.2, 0.64, 0, '#f0b8a8', 0.04);
          k.box(0.1, 0.66, 0.1, s * 0.2, 0.06, 0, '#f0b8a8', 0.03);
          k.box(0.2, 0.08, 0.36, s * 0.2, 0, 0.08, '#c98a7a', 0.02);
        });
      q.part('tail', [0, 1.7, -0.6], k => k.box(0.4, 0.4, 0.3, 0, 1.6, -0.8, 'white', 0.12));
    },
    flamingo(q) {
      q.part('body', [0, 1, 0], k => {
        k.blob(0.24, 0.22, 0.4, 0, 1.05, 0, '#ff8ab0', { n: 12, m: 8 });
        k.box(0.12, 0.1, 0.3, 0, 1.06, -0.42, '#ff5a8a', 0.04);
      });
      q.part('neck', [0, 1.1, 0.3], k => {
        k.at(0, 1.05, 0.3, () => k.box(0.08, 0.7, 0.08, 0, 0, 0, '#ff8ab0', 0.03), 0, 0.3);
        k.box(0.14, 0.16, 0.2, 0, 1.68, 0.52, '#ff9ac0', 0.05);
        k.box(0.08, 0.14, 0.1, 0, 1.6, 0.65, '#22242e', 0.03);
      });
      for (const [l, s] of [
        ['legL', 1],
        ['legR', -1]
      ])
        q.part(l, [s * 0.08, 0.9, 0], k => k.box(0.05, 0.92, 0.05, s * 0.08, 0, 0, '#ff6a9a', 0.01));
    },
    peacock(q) {
      q.part('body', [0, 0.5, 0], k => {
        k.blob(0.24, 0.26, 0.42, 0, 0.62, 0, '#1f6fe5', { n: 12, m: 8 });
        k.at(
          0,
          0.7,
          -0.3,
          () => {
            for (let i = -4; i < 5; i++)
              k.at(
                0,
                0,
                0,
                () => {
                  k.box(0.16, 1.5, 0.03, 0, 0, 0, i % 2 ? '#1f9a6a' : '#19b58a', 0.03);
                  k.on('G', () => k.box(0.13, 0.13, 0.04, 0, 1.3, 0.01, '#19e3ff', 0.04));
                  k.box(0.07, 0.07, 0.05, 0, 1.33, 0.015, '#25357a', 0.02);
                },
                0,
                0,
                i * 0.24
              );
          },
          0,
          -0.25
        );
      });
      q.part('neck', [0, 0.7, 0.3], k => {
        k.box(0.13, 0.56, 0.14, 0, 0.7, 0.34, '#1f6fe5', 0.04);
        k.box(0.16, 0.18, 0.2, 0, 1.22, 0.38, '#1f6fe5', 0.05);
        k.box(0.07, 0.06, 0.12, 0, 1.28, 0.52, '#ffd22e', 0.02);
        for (let i = -1; i < 2; i++) k.box(0.02, 0.14, 0.02, i * 0.05, 1.4, 0.36, '#19e3ff', 0.004);
      });
      for (const [l, s] of [
        ['legL', 1],
        ['legR', -1]
      ])
        q.part(l, [s * 0.09, 0.5, 0], k => k.box(0.05, 0.5, 0.05, s * 0.09, 0, 0, '#c98a4a', 0.01));
    },
    eagle(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => k.blob(0.5, 0.46, 1.2, 0, 0, 0, 'white', { n: 14, m: 9 }));
        k.box(0.5, 0.1, 0.5, 0, 0.42, -0.1, '#6b3a22', 0.04);
        k.on('A', () => k.box(0.9, 0.08, 1, 0, 0, -1.4, 'white', 0.03));
        k.box(0.44, 0.42, 0.5, 0, 0.16, 1.2, '#fff8ee', 0.12);
        k.box(0.2, 0.18, 0.34, 0, 0.2, 1.56, '#ffb02a', 0.06);
        for (const s of [-1, 1]) {
          k.box(0.03, 0.12, 0.1, s * 0.225, 0.36, 1.3, '#15131a', 0.01);
          k.box(0.14, 0.4, 0.14, s * 0.22, -0.66, -0.1, '#ffb02a', 0.04);
        }
      });
      for (const [l, s] of [
        ['wingL', 1],
        ['wingR', -1]
      ])
        q.part(l, [s * 0.36, 0.16, 0], k => {
          k.on('A', () => {
            k.box(1.5, 0.1, 1.1, s * 1.1, 0.12, 0.1, 'white', 0.04);
            k.box(1.3, 0.08, 0.86, s * 2.4, 0.13, 0, 'white', 0.03);
          });
          k.on('B', () => {
            for (let i = 0; i < 5; i++) k.box(0.9, 0.06, 0.16, s * 3.3, 0.13, 0.34 - i * 0.19, 'white', 0.02);
            k.box(2.8, 0.06, 0.2, s * 1.7, 0.11, -0.5, 'white', 0.02);
          });
        });
    },
    bird(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => k.blob(0.1, 0.09, 0.26, 0, 0, 0, 'white', { n: 8, m: 6 }));
        k.box(0.05, 0.04, 0.1, 0, 0, 0.28, '#ffb02a', 0.01);
      });
      for (const [l, s] of [
        ['wingL', 1],
        ['wingR', -1]
      ])
        q.part(l, [s * 0.06, 0.04, 0], k => k.on('A', () => k.box(0.52, 0.025, 0.18, s * 0.32, 0.03, 0, 'white', 0.01)));
    },
    butterfly(q) {
      q.part('body', [0, 0, 0], k => k.box(0.08, 0.1, 0.5, 0, 0, 0, '#22242e', 0.03));
      for (const [l, s] of [
        ['wingL', 1],
        ['wingR', -1]
      ])
        q.part(l, [s * 0.03, 0.06, 0], k => {
          k.on('A', () => {
            k.box(0.5, 0.02, 0.42, s * 0.3, 0.06, 0.18, 'white', 0.01);
            k.box(0.36, 0.02, 0.3, s * 0.22, 0.06, -0.2, 'white', 0.01);
          });
          k.on('B', () => k.box(0.2, 0.025, 0.2, s * 0.36, 0.06, 0.2, 'white', 0.01));
        });
    },
    dolphin(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => k.blob(0.46, 0.46, 1.35, 0, 0, 0.1, 'white', { n: 16, m: 10 }));
        k.blob(0.38, 0.3, 1.1, 0, -0.18, 0.16, '#e8f2fa', { n: 14, m: 8 });
        k.on('A', () => {
          k.box(0.24, 0.16, 0.5, 0, -0.08, 1.4, 'white', 0.07);
          side4(
            k,
            [
              [0.1, 0.4],
              [-0.4, 0.4],
              [-0.42, 0.86]
            ],
            0.1,
            'white'
          );
        });
        for (const s of [-1, 1]) {
          k.box(0.03, 0.09, 0.09, s * 0.37, 0.08, 0.95, '#15131a', 0.01);
          k.on('A', () => k.at(s * 0.4, -0.2, 0.4, () => k.box(0.7, 0.08, 0.3, s * 0.3, 0, 0, 'white', 0.03), -s * 0.5, 0, -s * 0.4));
        }
        k.on('GB', () => k.box(0.7, 0.06, 0.4, 0, 0.42, 0.25, 'white', 0.02));
      });
      q.part('fluke', [0, 0, -1], k =>
        k.on('A', () => {
          k.box(0.4, 0.4, 0.7, 0, -0.2, -1.35, 'white', 0.12);
          k.box(0.24, 0.22, 0.5, 0, -0.1, -1.8, 'white', 0.06);
          k.box(1.2, 0.08, 0.42, 0, 0, -2.1, 'white', 0.03);
        })
      );
    },
    sub(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => {
          k.blob(1.25, 1.2, 2.7, 0, 0, -0.2, 'white', { e: 0.75, f: 0.85, n: 20, m: 12 });
          k.cyl(0.62, 0.8, 0, 1, -0.5, 'white', { n: 14 });
          side4(
            k,
            [
              [-2.2, 0.5],
              [-2.9, 1.5],
              [-3.4, 1.5],
              [-3.1, 0.1]
            ],
            0.16,
            'white'
          );
          k.box(3.2, 0.14, 0.8, 0, -0.1, -2.5, 'white', 0.05);
        });
        k.on('B', () => {
          k.cyl(0.68, 0.14, 0, 1.72, -0.5, 'white', { n: 14 });
          for (const s of [-1, 1]) k.box(0.1, 0.3, 3.2, s * 1.22, -0.24, -0.3, 'white', 0.03);
        });
        k.on('W', () => {
          k.blob(1.02, 0.98, 1.1, 0, 0.1, 1.85, INK, { e: 0.8, f: 0.9, n: 18, m: 10 });
        });
        k.on('M', () => {
          k.ring(1.08, 0.1, 0, 0.1, 1.72, 'steel', { n: 24, m: 6 });
          for (const s of [-1, 1])
            for (const z of [-1.3, -0.2])
              k.at(
                s * 1.2,
                0.3,
                z,
                () =>
                  k.lathe(
                    [
                      [0.34, -0.04],
                      [0.36, 0.06],
                      [0.24, 0.08]
                    ],
                    'steel',
                    14
                  ),
                0,
                0,
                (-s * PI) / 2
              );
          k.rod([0.24, 1.8, -0.5], [0.24, 2.7, -0.5], 0.06, 'steel', 6);
          k.rod([0.24, 2.66, -0.5], [0.24, 2.66, -0.1], 0.07, 'steel', 6);
        });
        k.on('GB', () => {
          for (const s of [-1, 1]) for (const z of [-1.3, -0.2]) k.box(0.08, 0.4, 0.4, s * 1.2, 0.1, z, 'white', 0.06);
        });
        for (const s of [-1, 1]) {
          k.on('M', () => k.rod([s * 0.9, -0.7, 1], [s * 1.02, -0.8, 2], 0.07, 'steel', 6));
          k.on('H', () => k.ball(0.22, s * 1.02, -0.78, 2.05, 'white', 10));
        }
      });
      q.part('prop', [0, 0, -3.1], k => {
        k.on('M', () => {
          for (let i = 0; i < 4; i++) k.box(i & 1 ? 0.22 : 1.5, i & 1 ? 1.5 : 0.22, 0.08, 0, i & 1 ? -0.75 : -0.11, -3.1, '#ffd22e', 0.04);
        });
      });
    },
    whale(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => k.blob(1.5, 1.35, 3.9, 0, 0, 0, 'white', { e: 0.8, f: 0.85, n: 20, m: 12 }));
        k.blob(1.3, 0.8, 3.3, 0, -0.6, 0.3, '#e8f2fa', { e: 0.8, f: 0.85, n: 18, m: 9 });
        for (let i = -2; i < 3; i++) k.box(0.05, 0.04, 2.6, i * 0.28, -1.36 + i * i * 0.04, 1.5, '#b8cfe0', 0);
        for (const s of [-1, 1]) {
          k.box(0.1, 0.3, 0.3, s * 1.27, 0.02, 2.25, '#ffffff', 0.05);
          k.box(0.12, 0.19, 0.19, s * 1.29, 0.06, 2.3, '#15131a', 0.03);
          k.box(0.08, 0.05, 1.5, s * 1.16, -0.34, 2.5, '#22304a', 0.01);
          k.on('A', () => k.at(s * 1.2, -0.6, 0.9, () => k.box(2, 0.16, 0.8, s * 0.9, 0, 0, 'white', 0.06), -s * 0.4, 0, -s * 0.35));
        }
      });
      q.part('fluke', [0, 0, -2.8], k =>
        k.on('A', () => {
          k.box(1.2, 1, 1.8, 0, -0.5, -3.6, 'white', 0.3);
          k.box(0.7, 0.56, 1.4, 0, -0.28, -4.9, 'white', 0.2);
          k.box(3.8, 0.2, 1.2, 0, 0, -5.8, 'white', 0.08);
        })
      );
    },
    fish(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => k.blob(0.12, 0.2, 0.34, 0, 0, 0, 'white', { n: 9, m: 7 }));
        k.on('B', () => k.box(0.26, 0.3, 0.07, 0, -0.15, 0.06, 'white', 0.02));
        for (const s of [-1, 1]) k.box(0.02, 0.06, 0.06, s * 0.11, 0.02, 0.2, '#15131a', 0.01);
      });
      q.part('tail', [0, 0, -0.25], k => k.on('B', () => k.box(0.04, 0.3, 0.22, 0, -0.15, -0.42, 'white', 0.02)));
    },
    rex(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => {
          k.box(1.7, 1.9, 3, 0, 2.2, 0, 'white', 0.4);
          k.box(1.2, 1.5, 1.3, 0, 3.4, 1.4, 'white', 0.3);
          k.box(1.35, 0.8, 1, 0, 4.5, 2, 'white', 0.22);
          k.box(1.1, 0.5, 1.5, 0, 4.7, 2.9, 'white', 0.16);
        });
        k.box(1.3, 0.3, 2.6, 0, 2.18, 0.1, '#f4ead0', 0.1);
        k.on('B', () => {
          for (let i = 0; i < 8; i++)
            k.box(0.18, 0.34, 0.3, 0, 4 - (i > 2 ? (i - 2) * 0.02 : -0.4 + i * 0.1), 1.4 - i * 0.42, 'white', 0.06);
        });
        for (const s of [-1, 1]) {
          k.box(0.2, 0.26, 0.3, s * 0.64, 5.0, 2.2, '#f4f4e0', 0.06);
          k.box(0.06, 0.16, 0.14, s * 0.75, 5.05, 2.28, '#15131a', 0.02);
          k.on('A', () => k.box(0.2, 0.7, 0.24, s * 0.8, 3, 1.7, 'white', 0.06));
          k.box(0.24, 0.16, 0.24, s * 0.8, 2.9, 1.82, '#f4ead0', 0.03);
          for (let i = 0; i < 5; i++) k.box(0.1, 0.2, 0.1, s * 0.46, 4.54, 2.5 + i * 0.26, 'white', 0.02);
        }
        k.box(1, 0.16, 1.1, 0, 4.1, -0.1, '#6b3a22', 0.06);
      });
      q.part('jaw', [0, 4.6, 1.9], k => {
        k.on('A', () => k.box(0.96, 0.3, 1.7, 0, 4.2, 2.7, 'white', 0.1));
        k.box(0.7, 0.08, 1.3, 0, 4.48, 2.7, '#ff7a8a', 0.02);
        for (const s of [-1, 1]) for (let i = 0; i < 4; i++) k.box(0.09, 0.18, 0.09, s * 0.4, 4.48, 2.5 + i * 0.28, 'white', 0.02);
      });
      for (const [l, s] of [
        ['legL', 1],
        ['legR', -1]
      ])
        q.part(l, [s * 0.8, 2.8, -0.3], k => {
          k.on('A', () => {
            k.box(0.7, 1.6, 1.2, s * 0.8, 1.4, -0.3, 'white', 0.2);
            k.box(0.44, 1.3, 0.5, s * 0.8, 0.3, -0.4, 'white', 0.12);
          });
          k.box(0.6, 0.3, 1, s * 0.8, 0, 0, '#f4ead0', 0.08);
        });
      q.part('tail', [0, 3, -1.3], k =>
        k.on('A', () => {
          for (let i = 0; i < 6; i++) k.box(1.3 - i * 0.19, 1.3 - i * 0.19, 0.9, 0, 2.5 + i * 0.12, -1.8 - i * 0.75, 'white', 0.2);
        })
      );
    },
    tri: q =>
      beast4(q, {
        L: 2.8,
        W: 1.4,
        H: 1.3,
        leg: 0.85,
        lt: 0.42,
        neck: [0.3, 1.2],
        nw: 0.6,
        head: [0.9, 0.8, 1.3],
        snout: 'A',
        headC: 'A',
        noEar: 1,
        belly: '#f4ead0',
        hoof: '#f4ead0',
        saddle: -0.05,
        tail: [1.6, 0.4, 1],
        face(k, w, h) {
          k.on('B', () => {
            for (let i = -3; i < 4; i++) k.at(0, 0.1, -0.4, () => k.box(0.4, 1, 0.12, 0, 0.1, 0, 'white', 0.06), 0, -0.3, i * 0.36);
          });
          for (const s of [-1, 1])
            k.at(
              s * 0.26,
              h * 0.5,
              0.1,
              () =>
                k.lathe(
                  [
                    [0.09, 0],
                    [0.07, 0.4],
                    [0, 0.9]
                  ],
                  '#fff8e8',
                  7
                ),
              0,
              0.9
            );
          k.at(
            0,
            h * 0.2,
            0.85,
            () =>
              k.lathe(
                [
                  [0.08, 0],
                  [0, 0.4]
                ],
                '#fff8e8',
                7
              ),
            0,
            0.5
          );
        }
      }),
    bronto: q =>
      beast4(q, {
        L: 5,
        W: 2,
        H: 2,
        leg: 2.2,
        lt: 0.7,
        neck: [6, 0.75],
        nw: 0.34,
        head: [0.8, 0.7, 1.3],
        snout: 'A',
        noEar: 1,
        hoof: '#f4ead0',
        belly: '#f4ead0',
        tail: [5.5, 0.5, 1.1],
        spots: '#5aa08a'
      }),
    raptor(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => {
          k.box(0.5, 0.55, 1.3, 0, 1, 0, 'white', 0.14);
        });
        k.on('B', () => {
          for (let i = 0; i < 5; i++) k.box(0.52, 0.3, 0.1, 0, 1.28, 0.5 - i * 0.24, 'white', 0.02);
        });
        k.box(0.4, 0.1, 0.42, 0, 1.54, -0.08, '#6b3a22', 0.04);
        for (const s of [-1, 1]) k.on('A', () => k.box(0.1, 0.4, 0.12, s * 0.28, 0.86, 0.6, 'white', 0.03));
      });
      q.part('neck', [0, 1.4, 0.55], k => {
        k.on('A', () => {
          k.at(0, 1.3, 0.55, () => k.box(0.26, 0.8, 0.3, 0, 0, 0, 'white', 0.08), 0, 0.45);
          k.box(0.34, 0.34, 0.42, 0, 1.98, 0.92, 'white', 0.08);
          k.box(0.26, 0.2, 0.44, 0, 1.98, 1.28, 'white', 0.06);
        });
        for (const s of [-1, 1]) k.on('G', () => k.box(0.03, 0.1, 0.1, s * 0.175, 2.16, 1, '#ffe14d', 0.01));
        k.on('B', () => k.box(0.08, 0.24, 0.4, 0, 2.3, 0.82, 'white', 0.03));
      });
      for (const [l, s] of [
        ['legL', 1],
        ['legR', -1]
      ])
        q.part(l, [s * 0.24, 1.2, -0.1], k => {
          k.on('A', () => {
            k.box(0.24, 0.66, 0.4, s * 0.24, 0.56, -0.1, 'white', 0.07);
            k.box(0.14, 0.5, 0.16, s * 0.24, 0.1, -0.14, 'white', 0.04);
          });
          k.box(0.2, 0.1, 0.4, s * 0.24, 0, 0.02, '#f4ead0', 0.03);
        });
      q.part('tail', [0, 1.3, -0.6], k =>
        k.on('A', () => {
          for (let i = 0; i < 5; i++) k.box(0.34 - i * 0.06, 0.32 - i * 0.055, 0.5, 0, 1.12 + i * 0.03, -0.85 - i * 0.42, 'white', 0.06);
        })
      );
    },
    ptera(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => k.blob(0.4, 0.36, 0.9, 0, 0, 0, 'white', { n: 12, m: 8 }));
        k.at(0, 0.1, 0.9, () =>
          k.on('A', () => {
            k.box(0.3, 0.3, 0.5, 0, -0.1, 0.1, 'white', 0.08);
            k.box(0.14, 0.12, 1, 0, -0.04, 0.8, 'white', 0.04);
            k.box(0.1, 0.24, 0.7, 0, 0.16, -0.3, 'white', 0.04);
          })
        );
        for (const s of [-1, 1]) k.box(0.03, 0.1, 0.1, s * 0.16, 0.12, 1.12, '#15131a', 0.01);
      });
      for (const [l, s] of [
        ['wingL', 1],
        ['wingR', -1]
      ])
        q.part(l, [s * 0.3, 0.1, 0], k => {
          k.on('A', () => {
            k.box(2, 0.08, 1.2, s * 1.3, 0.1, 0, 'white', 0.03);
            k.box(1.8, 0.06, 0.7, s * 3.1, 0.1, 0.16, 'white', 0.03);
          });
          k.on('B', () => k.box(3.6, 0.1, 0.14, s * 2.1, 0.1, 0.56, 'white', 0.04));
        });
    },
    gloop(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => k.box(1, 0.9, 1, 0, 0, 0, 'white', 0.26));
        k.on('GA', () => k.box(0.5, 0.4, 0.5, 0, 0.86, 0, 'white', 0.12));
        k.box(0.8, 0.36, 0.05, 0, 0.4, 0.49, '#0c0d18', 0.04);
        k.on('GB', () => {
          for (const s of [-1, 1]) k.box(0.16, 0.2, 0.04, s * 0.2, 0.47, 0.51, 'white', 0.02);
          for (let i = -2; i < 3; i++) k.box(0.08, 0.07, 0.04, i * 0.11, 0.43 - (i & 1) * 0.03, 0.51, 'white', 0.01);
        });
      });
    },
    // small things
    coin(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('G', () => k.tube(0.42, 0.12, 0, 0, -0.06, '#ffc21f', { n: 18, b: 0.03 }));
        k.on('p', () => {
          for (const s of [-1, 1]) k.box(0.12, 0.4, 0.03, 0, -0.2, s * 0.065, '#fff0a8', 0.01);
        });
      });
    },
    chip(q) {
      q.part('body', [0, 0, 0], k => {
        k.box(0.7, 0.7, 0.12, 0, -0.35, 0, '#1c2a44', 0.05);
        k.on('GA', () => {
          k.box(0.36, 0.36, 0.16, 0, -0.18, 0, 'white', 0.04);
          for (let i = -2; i < 3; i++)
            for (const s of [-1, 1]) {
              k.box(0.05, 0.16, 0.05, i * 0.13, s > 0 ? 0.33 : -0.49, 0, 'white', 0.01);
              k.box(0.16, 0.05, 0.05, s * 0.41, i * 0.13 - 0.025, 0, 'white', 0.01);
            }
        });
      });
    },
    spark4(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('GA', () => {
          k.lathe(
            [
              [0, -0.9],
              [0.5, 0],
              [0, 0.9]
            ],
            'white',
            6
          );
        });
        k.on('GB', () => {
          for (let i = 0; i < 3; i++) k.at(0, 0, 0, () => k.ring(0.95, 0.03, 0, 0, 0, 'white', { n: 22, m: 5 }), i * 1.05, 0.5);
        });
      });
    },
    ring4(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('GA', () => k.ring(3.4, 0.16, 0, 0, 0, 'white', { n: 28, m: 6 }));
        k.on('GB', () => {
          for (let i = 0; i < 8; i++)
            k.at(
              cos((i * PI) / 4) * 3.9,
              sin((i * PI) / 4) * 3.9,
              0,
              () => k.box(0.3, 0.3, 0.3, 0, -0.15, 0, 'white', 0.06),
              0,
              0,
              (i * PI) / 4
            );
        });
      });
    },
    crate(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => k.box(1, 1, 1, 0, 0, 0, 'white', 0.06));
        for (const s of [-1, 1]) {
          k.box(1.03, 0.12, 1.03, 0, s > 0 ? 0.86 : 0.02, 0, '#22242e', 0.02);
        }
        k.on('GB', () => k.box(0.4, 0.4, 1.04, 0, 0.3, 0, 'white', 0.02));
      });
    },
    gate4(q) {
      q.part('body', [0, 0, 0], k => {
        for (const s of [-1, 1]) {
          k.box(0.5, 6, 0.5, s * 6, 0, 0, '#22242e', 0.05);
          k.on('GA', () => k.box(0.2, 6, 0.54, s * 6, 0, 0, 'white', 0.02));
        }
        k.on('GA', () => k.box(12.4, 0.3, 0.4, 0, 6.6, 0, 'white', 0.05));
        k.box(12.6, 0.8, 0.5, 0, 5.9, 0, '#22242e', 0.05);
        for (let i = 0; i < 12; i++)
          for (let j = 0; j < 2; j++) k.box(0.5, 0.36, 0.54, -5.5 + i, 5.94 + j * 0.36, 0, (i + j) % 2 ? 'white' : INK, 0.01);
      });
    },
    glider(q) {
      q.part('body', [0, 0, 0], k => {
        for (const s of [-1, 1]) {
          k.on('A', () => k.at(0, 2.5, 0, () => k.box(1.8, 0.05, 1.3, s * 0.9, 0, 0, 'white', 0.02), 0, 0, s * 0.12));
          k.on('B', () => k.at(0, 2.5, 0, () => k.box(1.2, 0.05, 0.9, s * 2.3, 0, -0.14, 'white', 0.02), 0, 0, s * 0.16));
          k.on('GB', () => k.at(0, 2.5, 0, () => k.box(2.8, 0.07, 0.06, s * 1.45, 0, 0.64, 'white', 0.01), 0, 0, s * 0.14));
          k.rod([s * 0.32, 1.4, 0.1], [s * 1.2, 2.6, 0.1], 0.02, INK, 4);
          k.rod([s * 0.32, 1.4, 0.1], [0, 2.5, 0.5], 0.02, INK, 4);
        }
      });
    },
    board4(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => k.box(0.5, 0.08, 1.7, 0, 0.08, 0, 'white', 0.04));
        k.on('GB', () => {
          k.box(0.4, 0.04, 1.4, 0, 0.04, 0, 'white', 0.01);
        });
      });
    },
    hook(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('GB', () => k.box(0.05, 0.05, 1, 0, -0.025, 0.5, 'white', 0.005));
      });
    },
    pick(q) {
      q.part('armR', [-0.4, 1.36, 0], k => {
        k.box(0.06, 0.06, 0.9, -0.4, 0.74, 0.4, '#8f5631', 0.02);
        k.on('GB', () => {
          k.box(0.08, 0.5, 0.1, -0.4, 0.52, 0.82, 'white', 0.03);
        });
        k.on('M', () => k.box(0.1, 0.2, 0.14, -0.4, 0.67, 0.82, 'steel', 0.03));
      });
    },
    cube4(q) {
      q.part('body', [0, 0, 0], k =>
        k.on('GA', () => {
          for (const s of [-1, 1])
            for (const t of [-1, 1]) {
              k.box(0.03, 1, 0.03, s * 0.5, 0, t * 0.5, 'white', 0);
              k.box(1.03, 0.03, 0.03, 0, s > 0 ? 0.985 : -0.015, t * 0.5, 'white', 0);
              k.box(0.03, 0.03, 1.03, t * 0.5, s > 0 ? 0.985 : -0.015, 0, 'white', 0);
            }
        })
      );
    },
    bit4(q) {
      q.part('body', [0, 0, 0], k => {
        k.on('A', () => {
          k.box(0.5, 0.4, 0.5, 0, -0.25, 0, 'white', 0.06);
          k.cyl(0.15, 0.1, 0, 0.15, 0, 'white', { n: 8 });
        });
      });
    }
  });
  BUILD.mill4 = q => {
    q.part('body', [0, 0, 0], k => {
      k.lathe(
        [
          [3, 0],
          [2.3, 9],
          [2.4, 9.3]
        ],
        '#f4ead8',
        10
      );
      k.lathe(
        [
          [2.7, 9.3],
          [0, 12]
        ],
        '#c9302e',
        10
      );
      k.box(1.3, 2.4, 0.2, 0, 0, 2.7, '#8f5631', 0.04);
    });
    q.part('prop', [0, 9.6, 2.9], k => {
      for (let i = 0; i < 4; i++)
        k.at(
          0,
          9.6,
          2.9,
          () => {
            k.box(0.2, 5.6, 0.16, 0, 0, 0, '#8f5631', 0.03);
            k.on('A', () => k.box(1.2, 4.2, 0.06, 0.6, 1.2, 0, 'white', 0.02));
          },
          0,
          0,
          (i * PI) / 2
        );
      k.ball(0.4, 0, 9.6, 3, '#ffd22e', 10);
    });
  };
  BUILD.wheel4 = q => {
    q.part('prop', [0, 24, 0], k => {
      for (const z of [-1.6, 1.6]) {
        k.on('GA', () => k.ring(20, 0.22, 0, 24, z, 'white', { n: 40, m: 5 }));
        k.on('GB', () => k.ring(13, 0.14, 0, 24, z, 'white', { n: 32, m: 5 }));
        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * 2 * PI;
          k.rod([0, 24, z], [cos(a) * 20, 24 + sin(a) * 20, z], 0.1, '#dfe4ee', 5);
        }
      }
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * 2 * PI;
        k.rod([cos(a) * 20, 24 + sin(a) * 20, -1.8], [cos(a) * 20, 24 + sin(a) * 20, 1.8], 0.14, '#dfe4ee', 5);
      }
    });
    q.part('body', [0, 0, 0], k => {
      for (const z of [-3, 3]) for (const s of [-1, 1]) k.rod([s * 11, 0, z * 1.3], [0, 24, z], 0.5, '#fff8ee', 8);
      k.on('G', () => k.tube(1.6, 7, 0, 24, -3.5, '#ff2e88', { n: 14 }));
    });
  };
  BUILD.cabin4 = q =>
    q.part('body', [0, 0, 0], k => {
      k.on('A', () => {
        k.box(2.2, 0.9, 2.2, 0, -2.6, 0, 'white', 0.16);
        k.box(2.3, 0.3, 2.3, 0, -0.6, 0, 'white', 0.12);
      });
      for (const s of [-1, 1]) for (const t of [-1, 1]) k.box(0.12, 1.2, 0.12, s * 0.95, -1.8, t * 0.95, 'white', 0.02);
      k.on('GB', () => k.box(2.24, 0.08, 2.24, 0, -1.76, 0, 'white', 0.01));
    });
  BUILD.carou = q => {
    q.part('body', [0, 0, 0], k => {
      k.lathe(
        [
          [7, 0],
          [7, 0.5],
          [0, 0.5]
        ],
        '#ffd9a0',
        20
      );
      k.cyl(1.2, 5, 0, 0.5, 0, '#ff7ab8', { n: 12 });
      for (let i = 0; i < 12; i++)
        k.at(
          0,
          5,
          0,
          () =>
            k.poly(
              [
                [0, 2.4, 0],
                [cos(0.262) * 7.4, 0, sin(0.262) * 7.4],
                [cos(0.262) * 7.4, 0, -sin(0.262) * 7.4]
              ],
              [0.3, 1, 0],
              col(i % 2 ? '#ff2e88' : '#fff8ee')
            ),
          (i * PI) / 6
        );
      k.on('G', () => {
        for (let i = 0; i < 24; i++) k.ball(0.16, cos((i * PI) / 12) * 7.3, 5, sin((i * PI) / 12) * 7.3, NEONS[i % 8], 6);
      });
      for (let i = 0; i < 8; i++)
        k.rod(
          [cos((i * PI) / 4) * 5.2, 0.5, sin((i * PI) / 4) * 5.2],
          [cos((i * PI) / 4) * 5.2, 5.2, sin((i * PI) / 4) * 5.2],
          0.06,
          'gold',
          6
        );
    });
  };
  BUILD.drop4 = q =>
    q.part('body', [0, 0, 0], k => {
      k.on('A', () =>
        k.lathe(
          [
            [2.6, 0],
            [2.6, 1],
            [1.2, 1]
          ],
          'white',
          16
        )
      );
      for (let i = 0; i < 12; i++)
        k.at(
          cos((i * PI) / 6) * 2.4,
          0.9,
          sin((i * PI) / 6) * 2.4,
          () => {
            k.box(0.7, 0.2, 0.6, 0, 0, 0, '#22242e', 0.05);
            k.box(0.7, 0.9, 0.14, 0, 0.1, -0.3, '#ffd22e', 0.05);
          },
          PI / 2 - (i * PI) / 6
        );
    });
  BUILD.ship4 = q => {
    q.part('body', [0, 0, 0], k => {
      k.on('A', () => k.blob(9, 9, 26, 0, 14, 0, 'white', { e: 0.85, f: 0.9, n: 22, m: 14 }));
      k.on('B', () => {
        for (let i = 0; i < 4; i++) k.at(0, 14, -21, () => k.box(0.6, 9, 8, 0, 4, 0, 'white', 0.2), 0, 0, (i * PI) / 2 + PI / 4);
      });
      k.box(6, 3, 14, 0, 2.4, 2, '#3a3f52', 0.4);
      k.on('W', () => k.box(6.1, 1, 12, 0, 3.8, 2.4, INK, 0.1));
      k.on('T', () => {
        for (const s of [-1, 1]) k.box(0.3, 8, 14, s * 8.9, 10, 0, 'white', 0.1);
      });
      k.on('GB', () => {
        for (const s of [-1, 1]) k.box(0.4, 0.5, 40, s * 6.4, 7.4, 0, 'white', 0.1);
      });
      k.on('G', () => {
        for (let i = 0; i < 5; i++) k.ball(0.6, 0, 2, -3 + i * 2.6, '#ff2030', 8);
      });
    });
  };
