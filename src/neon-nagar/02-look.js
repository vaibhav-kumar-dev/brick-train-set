  /* ----- How the big world is drawn: ground made of plates, water, sky, houses of bricks, neon, wet streets ----- */
  const tex4 = (d, w, h, near = 1) => {
      const t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat);
      t.magFilter = t.minFilter = near ? THREE.NearestFilter : THREE.LinearFilter;
      t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
      t.needsUpdate = true;
      return t;
    },
    c3 = h => {
      const c = col(h);
      return new THREE.Color(c[0], c[1], c[2]);
    };
  const HEADS = 4,
    V = {
      // what all shaders of this world share
      tMap: { value: null },
      tWay: { value: null },
      tWayL: { value: null },
      tPal: { value: null },
      tEdit: { value: null },
      tNoise: { value: null },
      uEdit: { value: new THREE.Vector4(0, 0, 512, 0) },
      uTime: { value: 0 },
      uNite: { value: 0 },
      uWet: { value: 0 },
      uSun: { value: new THREE.Vector3(0.4, 0.5, 0.3) },
      uSunC: { value: new THREE.Color() },
      uTop: { value: new THREE.Color() },
      uLow: { value: new THREE.Color() },
      uOpp: { value: new THREE.Color() },
      uAmb: { value: new THREE.Color() },
      uGnd: { value: new THREE.Color() },
      uHz: { value: 0.0004 },
      uGlow: { value: new THREE.Color() },
      tLamp: { value: null },
      uLampAt: { value: new THREE.Vector3(0, 0, 640) },
      uGy: { value: 3 },
      uHead: { value: Array.from({ length: HEADS }, () => new THREE.Vector4(0, -999, 0, 0)) },
      uHdir: { value: Array.from({ length: HEADS }, () => new THREE.Vector3(0, 0, 1)) },
      tMir: { value: null },
      uMir: { value: new THREE.Matrix4() },
      uMirY: { value: new THREE.Vector2(0, 0) },
      tSign: { value: null },
      uCloud: { value: 0.5 },
      uFlash: { value: 0 },
      uHole: { value: new THREE.Vector4(1, 1, -1, -1) },
      uScan: { value: new THREE.Vector4(0, 0, 0, -1) }
    };
  const G_COMMON = `
uniform sampler2D tNoise,tLamp,tMir; uniform float uTime,uNite,uWet,uHz,uGy,uCloud,uFlash; uniform vec3 uSun,uSunC,uTop,uLow,uOpp,uAmb,uGnd,uGlow,uLampAt; uniform vec4 uHead[${HEADS}],uScan; uniform vec3 uHdir[${HEADS}]; uniform mat4 uMir; uniform vec2 uMirY;
float h21(vec2 p){ uint h=uint(int(floor(p.x)))*374761393u+uint(int(floor(p.y)))*668265263u; h=(h^(h>>13u))*1274126177u; return float(h^(h>>16u))/4294967296.; }
float nz(vec2 p){ return texture2D(tNoise,p/256.).r; }
vec3 skyAt(vec3 d){ float h=max(d.y,0.),s=dot(normalize(d.xz+vec2(1e-4,0.)),normalize(uSun.xz))*.5+.5; vec3 c=mix(mix(uOpp,uLow,s*s),uTop,1.-exp(-h*3.6)); float q=max(dot(d,uSun),0.); return c+uGlow*(pow(q,6.)*.16+pow(q,40.)*.3); }
vec3 hazed(vec3 c,vec3 w){ vec3 v=w-cameraPosition; float d=length(v),k=1.-exp(-d*uHz*(.35+.65*exp(-max(w.y,0.)*.006))); vec3 q=v/d; q.y=max(q.y*.6,0.); c=mix(c,skyAt(normalize(q)),k); if(uScan.w>0.){ float r=distance(w,uScan.xyz)-uScan.w; c+=vec3(.1,1.,.85)*smoothstep(3.,0.,abs(r))*.9*(1.-uScan.w/240.); } return c; }
vec3 lampsAt(vec3 w,vec3 n){ vec3 l=vec3(0.); vec2 u=(w.xz+n.xz*1.2-uLampAt.xy)/uLampAt.z+.5; if(uNite>.01&&u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){ vec3 g=texture2D(tLamp,u).rgb; l=g*g*3.2*exp(-max(w.y-uGy-3.,0.)*.09)*(.7+.3*n.y)*uNite; }
  for(int i=0;i<${HEADS};i++){ if(uHead[i].w<=0.) continue; vec3 d=w-uHead[i].xyz; float f=dot(d,uHdir[i]); if(f<0.||f>70.) continue; float s=length(d-uHdir[i]*f),r=.7+f*.36; l+=vec3(1.,.9,.68)*uHead[i].w*smoothstep(r,r*.25,s)*exp(-f*.05)*(.35+.65*max(dot(n,-uHdir[i]),n.y*.8))*2.2; } return l; }
vec3 mirror(vec3 w,vec2 wob,float blur){ vec4 m=uMir*vec4(w,1.); vec2 u=m.xy/m.w*.5+.5+wob; vec3 c=texture2D(tMir,u).rgb*.3+texture2D(tMir,u+vec2(0.,blur)).rgb*.22+texture2D(tMir,u-vec2(0.,blur)).rgb*.22+texture2D(tMir,u+vec2(blur*.3,blur*2.2)).rgb*.13+texture2D(tMir,u-vec2(blur*.3,blur*2.2)).rgb*.13; return c*c; }
`,
    G_LIT = `
vec3 lit(vec3 a,vec3 n,vec3 w,float sh,float ao,float gl){ vec3 v=normalize(cameraPosition-w); float nl=max(dot(n,uSun),0.); vec3 c=a*(uSunC*nl*sh+mix(uGnd,uAmb,n.y*.5+.5)*ao+lampsAt(w,n)+uFlash*vec3(.7,.8,1.)*(.4+.6*max(n.y,0.)));
  vec3 h=normalize(v+uSun); c+=uSunC*sh*nl*pow(max(dot(n,h),0.),42.)*.3*gl; float fr=pow(1.-max(dot(n,v),0.),5.); return c+skyAt(reflect(-v,n))*(.03+.34*fr)*gl*ao; }
`,
    G_END = `gl_FragColor=vec4(C,1.);\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n`;
  const SHADE_V = '#include <common>\n#include <shadowmap_pars_vertex>\n',
    SHADE_F =
      '#include <common>\n#include <packing>\n#include <lights_pars_begin>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\n';
  const matOf = (v, f, o = {}, lights = true) => {
    const m = new THREE.ShaderMaterial({
      uniforms: { ...(lights ? THREE.UniformsUtils.clone(THREE.UniformsLib.lights) : {}), ...V, ...(o.un || {}) },
      vertexShader: (lights ? SHADE_V : '') + v,
      fragmentShader: (lights ? SHADE_F : '') + G_COMMON + f,
      lights,
      defines: o.def || {}
    });
    delete o.un;
    delete o.def;
    return Object.assign(m, o);
  };

  /* The colours of the ground: 32 kinds, four tones each, and below them the colours that show on the sides */
  const TONES = {
    sea: ['#d8c48a', '#cdb87e', '#c2ad76', '#dccb98', '#a08a58'],
    sand: ['#f6dda2', '#efd394', '#f9e4b2', '#eacb88', '#cfa965'],
    grass: ['#63b93f', '#57ad3a', '#72c646', '#4da036', '#8a5f38'],
    dry: ['#d9c057', '#c9b04a', '#e4cd6a', '#b7a344', '#96713f'],
    swamp: ['#5b7d3c', '#4d7036', '#6b8c43', '#456532', '#4a3c28'],
    rock: ['#8b909c', '#7d828f', '#999eaa', '#70757f', '#676b76'],
    snow: ['#fbfdff', '#eef4fd', '#ffffff', '#e2ebf8', '#aeb9cc'],
    desert: ['#f0b768', '#e8aa58', '#f6c67c', '#dd9d4c', '#c07838'],
    redrock: ['#cf6a3a', '#bf5b30', '#dd7c48', '#ad4f2a', '#b45228'],
    pave: ['#5e6172', '#565969', '#666a7c', '#4f5262', '#454857'],
    jungle: ['#2f9a3c', '#268a35', '#3cab45', '#1f7a30', '#6b4a2c'],
    mustard: ['#f7cf1d', '#ffdc33', '#eec015', '#dfc82e', '#7a5a30'],
    wheat: ['#e3b95a', '#d8ab4b', '#edc66b', '#cc9f41', '#8a6432'],
    crop: ['#7cc53d', '#6cb634', '#8dd24b', '#5fa62f', '#7a5a30'],
    soil: ['#9a6a43', '#8c5e3a', '#a7764d', '#7f5433', '#5e3d25'],
    ash: ['#4c4850', '#423e47', '#57525b', '#393640', '#322f38'],
    promo: ['#f4c9b8', '#efbdab', '#f8d6c8', '#e8b19f', '#c08e80'],
    tar: ['#6c7080', '#646878', '#747888', '#5c6070', '#4c505e'],
    park: ['#54b84a', '#48aa40', '#62c455', '#3f9c3a', '#7d5a36'],
    dirt: ['#b98a58', '#ab7d4d', '#c69764', '#9d7044', '#7d5533'],
    lava: ['#ff7a1a', '#ffa12e', '#ff5a10', '#ffc04a', '#5a2a18'],
    pine: ['#3f8f4c', '#357f43', '#4a9e55', '#2d713b', '#75583a']
  };
  function palette() {
    const d = new Uint8Array(32 * 8 * 4);
    for (const k in TONES)
      TONES[k].forEach((h, r) => {
        const c = new THREE.Color(h),
          q = (r * 32 + GR[k]) * 4;
        d[q] = c.r * 255;
        d[q + 1] = c.g * 255;
        d[q + 2] = c.b * 255;
        d[q + 3] = 255;
      });
    return tex4(d, 32, 8);
  }
  const G_MAP = `uniform sampler2D tMap,tWay,tWayL,tPal,tEdit; uniform vec4 uEdit;
vec4 mapAt(ivec2 i){ return texelFetch(tMap,clamp(i,ivec2(0),ivec2(${N - 1})),0); }
float hOf(vec4 t){ return (t.r*65280.+t.g*255.)/128.-64.; }
float soft(vec2 w){ vec2 u=clamp((w+${HM}.)/${CS}.,0.,${N - 1}.001),f=fract(u); ivec2 i=ivec2(u); return mix(mix(hOf(mapAt(i)),hOf(mapAt(i+ivec2(1,0))),f.x),mix(hOf(mapAt(i+ivec2(0,1))),hOf(mapAt(i+ivec2(1,1))),f.x),f.y); }
float edge(vec2 w){ return texture2D(tWayL,(w+${HM + CS / 2}.)/${M}.).r*31.875-12.; }
int kindOf(vec2 w){ return int(mapAt(ivec2((w+${HM}.)/${CS}.+.5)).b*255.+.5); }
float h22(vec2 p){ uint h=uint(int(floor(p.x)))*374761393u+uint(int(floor(p.y)))*668265263u; h=(h^(h>>13u))*1274126177u; return float(h^(h>>16u))/4294967296.; }
bool hard(int g){ return g==${GR.pave}||g==${GR.tar}||g==${GR.promo}; }
// the top of one column of plates; what somebody has dug or piled up comes first
float colH(vec2 c,float s,out int g,out float road){ vec2 e=(c-uEdit.xy)/2.; if(uEdit.w>.5&&e.x>=0.&&e.y>=0.&&e.x<256.&&e.y<256.){ vec4 t=texelFetch(tEdit,ivec2(e),0); if(t.a>.5){ g=int(t.b*255.+.5); road=99.; return (t.r*65280.+t.g*255.)/128.-64.; } } g=kindOf(c); road=edge(c); float h=soft(c); if(road<3.||hard(g)) return h; float b=h22(floor(c/2.)); return floor((h+(b<.14&&s<3.?.4:0.))/.4+.5)*.4; }
`;
  const G_GROUND = `
vec3 tone(int g,int r){ vec3 c=texelFetch(tPal,ivec2(g,r),0).rgb; return pow(c,vec3(2.2)); }
vec3 topCol(int g,vec2 w,float far,out float gl){ gl=.5; vec2 c=floor(w/2.); float a=nz(w*.09)*.62+nz(w*.021+31.)*.38,b=h21(c); float t=a+(b-.5)*.34*(1.-far); int r=t<.4?3:t<.52?1:t<.66?0:2; vec3 q=tone(g,r); if(far>0.) q=mix(q,tone(g,0)*(.82+.36*a),far); return q; }
`;
  // how a road looks: e distance from its edge, c from its middle, d the dash, k its kind
  const G_ROAD = `
float ln(float x,float w,float a){ return 1.-smoothstep(w-a,w+a,abs(x)); }
vec3 roadCol(vec2 w,float e,vec4 ws,int kf,float px,out float em,out vec3 ec,inout float wet){ em=0.; ec=vec3(0.); int k=kf&15; bool near=(kf&16)>0,walk=(kf&32)>0,big=(kf&64)>0; float c=ws.g*31.875-16.,d=ws.b,a=max(px,.05),m=abs(c); vec3 q; float n=nz(w*1.7)*.5+nz(w*.37)*.5;
  if(k==4){ q=mix(vec3(.36,.2,.09),vec3(.52,.32,.16),n); q*=1.-.3*ln(m-1.9,.7,.3); wet*=.3; return q; }
  if(k==6){ float s=sin(w.x*1.9+sin(w.y*.8)*2.); q=mix(vec3(.75,.62,.52),vec3(.2,.22,.27),smoothstep(-a*2.,a*2.,s)); vec2 f=fract(w); q*=.94+.06*step(.04,min(f.x,f.y)); return q; }
  q=mix(vec3(.034,.036,.05),vec3(.062,.064,.082),n); if(k==3) q=mix(vec3(.075,.072,.07),vec3(.12,.115,.11),n); if(k==5) q=vec3(.05,.052,.06)*(.9+.3*n);
  vec2 sq=abs(fract(w/8.)-.5)*8.; q*=1.-.35*smoothstep(.09+a,.03,4.-max(sq.x,sq.y))*(1.-smoothstep(.1,.5,px)); vec3 wh=vec3(.72,.73,.7),ye=vec3(.85,.52,.06); float D=smoothstep(.5-a*.12,.5+a*.12,d);
  if(!near){
    if(k==1){ if(big){ q=mix(q,ye,max(ln(c-.35,.12,a),ln(c+.35,.12,a))); q=mix(q,wh,max(ln(c-5.4,.13,a),ln(c+5.4,.13,a))*D); } else q=mix(q,wh,ln(c,.13,a)*D); q=mix(q,wh*.8,ln(e+.9,.1,a)); if(walk) q=mix(q,wh,smoothstep(.5+a,.5-a,abs(fract(c/1.7)-.5)*2.)*step(e,-1.)); }
    if(k==2){ q=mix(q,ye,max(ln(c-.4,.14,a),ln(c+.4,.14,a))); q=mix(q,wh,max(ln(c-5.6,.15,a),ln(c+5.6,.15,a))*D); q=mix(q,wh,ln(e+1.3,.16,a)); }
    if(k==3) q=mix(q,wh*.9,ln(c,.12,a)*D); if(k==5){ q=mix(q,wh,ln(c,.4,a)*D); q=mix(q,wh,ln(e+1.6,.3,a)); } }
  return q; }
`;
  /* ground close by: every column is a box of plates */
  function groundNear(cells, tile, def = {}) {
    const g = new THREE.InstancedBufferGeometry(),
      P = [],
      n = [],
      x = [],
      quad = (A, nn) => {
        const i = P.length / 3;
        for (const p of A) {
          P.push(...p);
          n.push(...nn);
        }
        x.push(i, i + 1, i + 2, i, i + 2, i + 3);
      };
    quad(
      [
        [0, 1, 0],
        [0, 1, 1],
        [1, 1, 1],
        [1, 1, 0]
      ],
      [0, 1, 0]
    );
    quad(
      [
        [1, 1, 0],
        [1, 1, 1],
        [1, 0, 1],
        [1, 0, 0]
      ],
      [1, 0, 0]
    );
    quad(
      [
        [0, 1, 1],
        [0, 1, 0],
        [0, 0, 0],
        [0, 0, 1]
      ],
      [-1, 0, 0]
    );
    quad(
      [
        [1, 1, 1],
        [0, 1, 1],
        [0, 0, 1],
        [1, 0, 1]
      ],
      [0, 0, 1]
    );
    quad(
      [
        [0, 1, 0],
        [1, 1, 0],
        [1, 0, 0],
        [0, 0, 0]
      ],
      [0, 0, -1]
    );
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
    g.setIndex(x);
    const c = new Float32Array(tile * tile * 2);
    for (let i = 0; i < tile * tile; i++) {
      c[i * 2] = i % tile;
      c[i * 2 + 1] = (i / tile) | 0;
    }
    g.setAttribute('cell', new THREE.InstancedBufferAttribute(c, 2));
    g.instanceCount = tile * tile;
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e9);
    return g;
  }
  const nearMat = () =>
    matOf(
      G_MAP +
        `attribute vec2 cell; uniform vec4 uHole; varying vec3 vW; varying vec3 vN; flat varying int vG; flat varying float vR; varying float vA; flat varying float vT; flat varying vec2 vC;
void main(){ float s=modelMatrix[0][0]; vec2 c=(modelMatrix*vec4(cell.x+.5,0.,cell.y+.5,1.)).xz; int g; float r; vec3 w=vec3(0.,-9999.,0.); vA=1.; vN=normal; vG=0; vR=0.; vT=0.; vC=c;
  if(!(c.x>uHole.x&&c.x<uHole.z&&c.y>uHole.y&&c.y<uHole.w)){ float h=colH(c,s,g,r); vG=g; vR=r; vT=h; w=vec3(c.x+(position.x-.5)*s,h,c.y+(position.z-.5)*s); bool flatTop=!(r<3.||hard(g)); if(normal.y>.5){ if(!flatTop) w.y=soft(w.xz);
      #ifdef CORNER
      else { vec2 q=position.xz*2.-1.; int g1; float r1,a=0.; a+=step(h+.3,colH(c+vec2(q.x,0.)*s,s,g1,r1)); a+=step(h+.3,colH(c+vec2(0.,q.y)*s,s,g1,r1)); a+=step(h+.3,colH(c+q*s,s,g1,r1)); vA=1.-a*.17; }
      #endif
    } else { int g1; float r1,h1=colH(c+normal.xz*s,s,g1,r1); if(!flatTop&&(r1<3.||hard(g1))) w=vec3(0.,-9999.,0.); else if(position.y<.5) w.y=min(h,h1)-.25; else if(!flatTop) w.y=soft(w.xz)-.01; vA=position.y<.5?.62:.95; } }
  vW=w; vec4 worldPosition=vec4(w,1.); vec3 transformedNormal=(viewMatrix*vec4(normal,0.)).xyz; gl_Position=projectionMatrix*viewMatrix*worldPosition;
  #include <shadowmap_vertex>
}`,
      G_LIT +
        G_MAP +
        G_GROUND +
        G_ROAD +
        `varying vec3 vW; varying vec3 vN; flat varying int vG; flat varying float vR; varying float vA; flat varying float vT; flat varying vec2 vC;
void main(){ vec3 C,n=vN; float gl=.5,px=length(fwidth(vW.xz)),sh=getShadowMask(),ao=vA,em=0.,wet=uWet; vec3 ec=vec3(0.),a; int g=vG;
  if(n.y>.5){ vec2 w=vW.xz; vec2 uv=(w+${HM + CS / 2}.)/${M}.; vec4 ws=texture2D(tWayL,uv); float e=ws.r*31.875-12.; int kf=int(texelFetch(tWay,ivec2((w+${HM}.)/${CS}.+.5),0).a*255.+.5); bool rd=vR<90.&&(kf&15)>0;
    if(rd&&e<0.){ a=roadCol(w,e,ws,kf,px,em,ec,wet); gl=.35; if(wet>.01){ float pud=smoothstep(.42,.62,nz(w*.13+7.)+(uWet-1.)*.2); vec3 v=normalize(cameraPosition-vW); float fr=.05+.95*pow(1.-max(v.y,0.),4.); vec2 rp=vec2(nz(w*2.3+uTime*3.)-.5,nz(w*2.1-uTime*2.7)-.5)*(uWet>.95?.012:.0036); a*=1.-.35*wet; C=lit(a,n,vW,sh,ao,.2); if(abs(vW.y-uMirY.x)<.8&&uMirY.y>.5) C+=mirror(vW,rp,mix(.022,.004,pud))*mix(.42,1.,pud)*wet*min(1.,fr*2.1+.16); else C+=skyAt(reflect(-v,n))*fr*wet*mix(.3,.8,pud); C+=ec*em; C=hazed(C,vW); ${G_END} return; } }
    else { float t=vR>90.?0.:0.; a=topCol(g,w,smoothstep(.35,1.4,px),gl); if(rd&&e<5.&&((kf&15)==1)){ vec2 f=abs(fract(w*.5)-.5); a=mix(vec3(.3,.31,.36),vec3(.38,.39,.44),h21(floor(w*.5)))*(1.-.3*smoothstep(.46,.5,max(f.x,f.y))*(1.-smoothstep(.2,.8,px))); if(e<.6){ a=vec3(.62,.63,.66); vec3 nc=mix(vec3(1.,.12,.5),vec3(.05,.85,1.),step(.5,h21(floor(w/120.+.33)))); ec=nc; em=ln(e-.12,.11,max(px,.04))*uNite*2.6; } } else if(rd&&e<2.4){ a=mix(a,vec3(.3,.24,.17),.55*(1.-e/2.4)); }
      else if(g!=${GR.sea}&&g!=${GR.pave}&&g!=${GR.tar}&&g!=${GR.promo}){ // studs
        float k=1.-smoothstep(.12,.42,px); if(k>0.){ vec2 f=fract(w)-.5; float r=length(f),s=dot(f/max(r,.01),-normalize(uSun.xz)); a*=1.+k*(.09*(1.-smoothstep(.27,.3,r))-.34*smoothstep(.36,.31,r)*smoothstep(.25,.3,r)*s-.13*smoothstep(.44,.3,length(f-uSun.xz*-.16))*smoothstep(.29,.33,r)); vec2 q=abs(fract(w/2.)-.5)*2.; a*=1.-k*.16*smoothstep(.97,1.,max(q.x,q.y)); } }
      if(g==${GR.lava}){ ec=vec3(1.,.28,.02); em=.6+1.4*nz(w*.2+uTime*.35); } if(g==${GR.sand}||g==${GR.sea}){ float wl=smoothstep(.9,.1,vW.y); a*=1.-.36*wl; gl+=wl*.6; } } }
  else { float d=vT-vW.y; vec2 b=vec2(abs(n.x)>.5?vW.z:vW.x,vW.y); a=d<.42?tone(g,0)*.92:tone(g,4)*(.86+.28*h21(vec2(floor(b.x/2.+floor(b.y/1.2)*.5),floor(b.y/1.2)))); float k=1.-smoothstep(.1,.4,length(fwidth(b))); a*=1.-k*.3*(smoothstep(.06,.0,fract(b.y/.4)*.4)+smoothstep(.05,0.,fract(b.x/2.+floor(b.y/1.2)*.5)*2.)*.7); if(g==${GR.lava}){ ec=vec3(1.,.28,.02); em=.8; } gl=.3; }
  C=lit(a,n,vW,sh,ao,gl)+ec*em; C=hazed(C,vW); ${G_END} }`
    );
  /* ground far away: one soft skin, finer near the eye, coarser behind it */
  const farMat = () =>
    matOf(
      G_MAP +
        `uniform vec4 uHole; varying vec3 vW; varying float vK; void main(){ float s=modelMatrix[0][0]; vec2 g=position.xz; float k=smoothstep(.78,.96,max(abs(g.x-64.),abs(g.y-64.))/64.); g-=mod(g,2.)*k; vec3 w=(modelMatrix*vec4(g.x,0.,g.y,1.)).xyz; w.y=soft(w.xz)-.3-s*.02; vW=w; vK=s; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
      G_LIT +
        G_MAP +
        G_GROUND +
        G_ROAD +
        `uniform vec4 uHole; varying vec3 vW; varying float vK; void main(){ vec2 w=vW.xz; if(w.x>uHole.x+5.&&w.x<uHole.z-5.&&w.y>uHole.y+5.&&w.y<uHole.w-5.||max(abs(w.x),abs(w.y))>${HM - 8}.) discard; float px=length(fwidth(w)),q=max(8.,vK),em,gl; vec3 ec; vec3 n=normalize(vec3(soft(w-vec2(q,0.))-soft(w+vec2(q,0.)),q*2.,soft(w-vec2(0.,q))-soft(w+vec2(0.,q)))); int g=kindOf(w); vec4 ws=texture2D(tWayL,(w+${HM + CS / 2}.)/${M}.); float e=ws.r*31.875-12.,wet=0.; int kf=int(texelFetch(tWay,ivec2((w+${HM}.)/${CS}.+.5),0).a*255.+.5); vec3 a;
    if((kf&15)>0&&e<px*.4) a=mix(topCol(g,w,1.,gl),roadCol(w,e,ws,kf,px,em,ec,wet),clamp(.5-(e-px*.2)/max(px,.5),0.,1.)); else a=topCol(g,w,smoothstep(.6,3.,px),gl); float st=1.-smoothstep(.55,.8,n.y); if(g!=${GR.pave}&&g!=${GR.snow}) a=mix(a,tone(g,4)*(.8+.4*h21(vec2(floor(vW.y/2.4),floor((w.x+w.y)/9.)))),st*.8); a*=1.-.1*smoothstep(.25,.0,fract(vW.y/2.4))*smoothstep(3.,.5,px); vec3 C=lit(a,n,vW,1.,.95,.2); if((kf&15)==1&&e<0.) C+=vec3(.9,.45,.7)*.06*uNite; if(g==${GR.lava}) C+=vec3(1.6,.45,.04); C=hazed(C,vW); ${G_END} }`,
      {},
      false
    );
  const seaMat = () =>
    matOf(
      G_MAP +
        `varying vec3 vW; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,
      G_MAP +
        `varying vec3 vW; void main(){ vec2 w=vW.xz; float out4=max(abs(w.x),abs(w.y)),d=out4>${HM - 10}.?40.:-soft(w); if(d<-.12) discard; vec3 v=normalize(cameraPosition-vW); float D=distance(cameraPosition,vW),px=length(fwidth(w)),k=1./(1.+D*.006); vec2 t=vec2(uTime*.9,uTime*.7);
  vec2 g=vec2(nz(w*.55+t)-nz(w*.55+vec2(1.3,0.)+t),nz(w*.55+t)-nz(w*.55+vec2(0.,1.3)+t))*.5+vec2(nz(w*.13-t*.5)-nz(w*.13+vec2(1.,0.)-t*.5),nz(w*.13-t*.5)-nz(w*.13+vec2(0.,1.)-t*.5))*.9; g*=(.1+.5*k)*(.6+uWet*.5); vec3 n=normalize(vec3(g.x,1.,g.y)); float fr=.03+.97*pow(1.-max(dot(n,v),0.),4.5); vec3 day=mix(vec3(.02,.42,.46),vec3(.004,.07,.2),1.-exp(-d*.11)),b=day*(uAmb*.95+uSunC*.4+lampsAt(vW,n)*.5); vec3 r=reflect(-v,n); r.y=abs(r.y); vec3 s=skyAt(r); if(uMirY.y>.5&&abs(uMirY.x)<.5){ vec3 m=mirror(vW,g*.1,.004); s=m; } vec3 C=mix(b,s,fr); vec3 h=normalize(v+uSun); C+=uSunC*pow(max(dot(n,h),0.),380.)*3.;
  float wa=d+sin(uTime*.7+nz(w*.03)*12.)*.22,f=nz(w*.6+t*.4)*.6+nz(floor(w)*.9-t*.3)*.4,l1=smoothstep(.2,.04,abs(wa-.42)),l2=smoothstep(.16,.03,abs(wa-1.05)); float foam=max(max(l1*step(.42,f),l2*step(.6,f)),smoothstep(.16,.02,d))*(1.-smoothstep(120.,900.,D)*.5); C=mix(C,(uAmb*1.1+uSunC*.7+lampsAt(vW,n))*vec3(.92,.97,1.),foam*.85); float A=max(1.-exp(-max(d,0.)*.5-.16),fr); A=max(A,foam*.9); C=hazed(C,vW); gl_FragColor=vec4(C,A);
  #include <tonemapping_fragment>
  #include <encodings_fragment>
  }`,
      { transparent: true, depthWrite: false },
      false
    );
  /* The sky: blocks of cloud, a moon with studs, stars */
  const skyMat = () =>
    matOf(
      `varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`,
      `varying vec3 vD; void main(){ vec3 d=normalize(vD); vec3 C=skyAt(d); float up=max(d.y,0.),q=max(dot(d,uSun),0.); C+=uGlow*(smoothstep(.9993,.99965,q)*9.+pow(q,900.)*2.);
  if(uNite>.02){ vec3 g=floor(d*210.); float r=fract(sin(dot(g,vec3(12.99,78.23,37.72)))*43758.5); C+=step(.9974,r)*uNite*smoothstep(.03,.3,d.y)*(.6+.6*sin(uTime*2.+r*900.))*vec3(.9,.95,1.); vec3 m=normalize(vec3(-uSun.x,.55,-uSun.z)),x=normalize(cross(m,vec3(0.,1.,0.))),y=cross(x,m); vec2 p=vec2(dot(d,x),dot(d,y))/.052; if(dot(d,m)>0.){ float l=length(p); vec2 s=abs(p)-.36; float st=length(s),e=.03; vec3 mc=vec3(.95,.93,.8)*(.86+.14*p.y); mc*=1.-.3*smoothstep(.3,.26,st)*smoothstep(.2,.26,st); mc*=1.+.12*smoothstep(.26,.24,st); C=mix(C,mc*1.25,smoothstep(1.,1.-e,l)*uNite); C+=vec3(.3,.34,.5)*exp(-l*.9)*.22*uNite; } }
  if(d.y>.012){ vec2 p=d.xz/(d.y+.09)*3.; float px=length(fwidth(p)); p+=vec2(uTime*.006,uTime*.0025); vec2 c=floor(p*5.)/5.; float n=nz(c*3.1)*.55+nz(c*6.7+50.)*.3+nz(c*13.3)*.15,cv=smoothstep(1.02-uCloud*.8,1.12-uCloud*.8,n+.12); vec2 c2=floor((p+normalize(uSun.xz)*.17)*5.)/5.; float n2=nz(c2*3.1)*.55+nz(c2*6.7+50.)*.3+nz(c2*13.3)*.15; vec3 lc=mix(uAmb*1.15+uSunC*.2,uSunC*.95+uAmb*.6+uGlow*pow(q,5.)*.9,clamp(.55-(n2-n)*3.,0.,1.)); C=mix(C,lc,cv*smoothstep(.012,.14,d.y)*.9); }
  C+=uFlash*vec3(.5,.55,.8)*.7; ${G_END} }`,
      { side: THREE.BackSide, depthWrite: false },
      false
    );
