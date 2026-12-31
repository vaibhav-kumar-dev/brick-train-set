  /* ----- Houses, signs and things: thousands of brick shapes drawn in a few strokes. One shader knows bricks, windows, shops, neon, screens ----- */
  const ST = {
    brick: 0,
    plain: 1,
    win: 2,
    glass: 3,
    neon: 4,
    shop: 5,
    screen: 6,
    sign: 7,
    pave: 8,
    box: 9,
    wood: 10,
    tiles: 11,
    deco: 12,
    hazard: 13,
    leaf: 14,
    tech: 15,
    solar: 16,
    stone: 17,
    pool: 18,
    cloth: 19,
    lattice: 20
  };
  const SHAPES4 = { box: 0, cyl: 1, cone: 2, ball: 3, roof: 4, ramp: 5, dome: 6 };
  function shapeGeo(n) {
    const P = [],
      M1 = [],
      X = [],
      v = (a, m) => {
        P.push(...a);
        M1.push(...m);
        return P.length / 3 - 1;
      },
      quad = (a, b, c, d, m) => {
        const i = v(a, m);
        v(b, m);
        v(c, m);
        v(d, m);
        X.push(i, i + 1, i + 2, i, i + 2, i + 3);
      },
      tri = (a, b, c, m) => {
        const i = v(a, m);
        v(b, m);
        v(c, m);
        X.push(i, i + 1, i + 2);
      },
      h = 0.5;
    if (n == 'box') {
      quad([-h, 1, -h], [-h, 1, h], [h, 1, h], [h, 1, -h], [0, 1, 0]);
      quad([-h, 0, -h], [h, 0, -h], [h, 0, h], [-h, 0, h], [0, -1, 0]);
      quad([h, 0, h], [h, 0, -h], [h, 1, -h], [h, 1, h], [1, 0, 0]);
      quad([-h, 0, -h], [-h, 0, h], [-h, 1, h], [-h, 1, -h], [-1, 0, 0]);
      quad([-h, 0, h], [h, 0, h], [h, 1, h], [-h, 1, h], [0, 0, 1]);
      quad([h, 0, -h], [-h, 0, -h], [-h, 1, -h], [h, 1, -h], [0, 0, -1]);
    }
    if (n == 'roof') {
      const s = Math.SQRT1_2;
      quad([-h, 0, h], [h, 0, h], [h, 1, 0], [-h, 1, 0], [0, s, s]);
      quad([h, 0, -h], [-h, 0, -h], [-h, 1, 0], [h, 1, 0], [0, s, -s]);
      tri([h, 0, h], [h, 0, -h], [h, 1, 0], [1, 0, 0]);
      tri([-h, 0, -h], [-h, 0, h], [-h, 1, 0], [-1, 0, 0]);
      quad([-h, 0, -h], [h, 0, -h], [h, 0, h], [-h, 0, h], [0, -1, 0]);
    }
    if (n == 'ramp') {
      const s = Math.SQRT1_2;
      quad([-h, 0, h], [h, 0, h], [h, 1, -h], [-h, 1, -h], [0, s, s]);
      quad([h, 0, -h], [-h, 0, -h], [-h, 1, -h], [h, 1, -h], [0, 0, -1]);
      tri([h, 0, h], [h, 0, -h], [h, 1, -h], [1, 0, 0]);
      tri([-h, 0, -h], [-h, 0, h], [-h, 1, -h], [-1, 0, 0]);
    }
    if (n == 'cyl' || n == 'cone') {
      const K = n == 'cyl' ? 16 : 12,
        r1 = n == 'cyl' ? h : 0;
      for (let i = 0; i < K; i++) {
        const a = (i / K) * 2 * PI,
          b = ((i + 1) / K) * 2 * PI,
          A = [cos(a), sin(a)],
          C1 = [cos(b), sin(b)],
          ny = n == 'cyl' ? 0 : 0.45,
          s = i * 0 + P.length / 3;
        v([A[0] * h, 0, A[1] * h], [A[0], ny, A[1]]);
        v([C1[0] * h, 0, C1[1] * h], [C1[0], ny, C1[1]]);
        v([C1[0] * r1, 1, C1[1] * r1], [C1[0], ny, C1[1]]);
        v([A[0] * r1, 1, A[1] * r1], [A[0], ny, A[1]]);
        X.push(s, s + 2, s + 1, s, s + 3, s + 2);
        if (r1) tri([0, 1, 0], [C1[0] * h, 1, C1[1] * h], [A[0] * h, 1, A[1] * h], [0, 1, 0]);
        tri([0, 0, 0], [A[0] * h, 0, A[1] * h], [C1[0] * h, 0, C1[1] * h], [0, -1, 0]);
      }
    }
    if (n == 'ball' || n == 'dome') {
      const K = 12,
        J = n == 'ball' ? 8 : 5,
        lo = n == 'ball' ? -PI / 2 : 0;
      for (let j = 0; j <= J; j++)
        for (let i = 0; i <= K; i++) {
          const p = lo + ((PI / 2 - lo) * j) / J,
            a = (i / K) * 2 * PI,
            m = [cos(p) * cos(a), sin(p), cos(p) * sin(a)];
          v([m[0] * h, n == 'ball' ? 0.5 + m[1] * h : m[1], m[2] * h], m);
        }
      for (let j = 0; j < J; j++)
        for (let i = 0; i < K; i++) {
          const a = j * (K + 1) + i,
            b = a + K + 1;
          X.push(a, b, a + 1, a + 1, b, b + 1);
        }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(M1, 3));
    g.setIndex(X);
    return g;
  }
  const BLK_V = `attribute vec4 iA; attribute vec4 iB; attribute vec4 iC; attribute vec4 iD; varying vec3 vL; varying vec3 vM; varying vec3 vN; varying vec3 vW; flat varying vec4 vS; flat varying vec4 vA; flat varying vec4 vB; uniform float uTime;
#ifdef SKYLINE
attribute vec2 iE; uniform sampler2D tLoad;
#endif
void main(){ vec3 s=iB.xyz,p=position*s; int st=int(iB.w);
  #ifdef SKYLINE
  if(texelFetch(tLoad,ivec2(iE),0).r>.5) s=p=vec3(0.);
  #endif
  if(st==${ST.leaf}||st==${ST.cloth}) p.xz+=sin(uTime*1.7+iA.x*.4+iA.z*.3+position.y*2.)*(st==${ST.cloth}?.12:.07)*position.y*min(1.,s.y*.4);
  float c=cos(iA.w),q=sin(iA.w); mat3 R=mat3(c,0.,-q,0.,1.,0.,q,0.,c); vec3 w=R*p+iA.xyz; vec3 m=normal/max(s,vec3(.001)); m=normalize(m); vL=p; vM=normal; vN=R*m; vW=w; vS=iB; vA=iC; vB=iD;
  #ifdef DEPTH
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
  #else
  vec4 worldPosition=vec4(w,1.); vec3 transformedNormal=(viewMatrix*vec4(vN,0.)).xyz; gl_Position=projectionMatrix*viewMatrix*worldPosition;
  #ifndef FARAWAY
  #include <shadowmap_vertex>
  #endif
  #endif
}`;
  const BLK_F =
    `uniform sampler2D tSign,tAds; varying vec3 vL; varying vec3 vM; varying vec3 vN; varying vec3 vW; flat varying vec4 vS; flat varying vec4 vA; flat varying vec4 vB;
float bricks(vec2 u,vec2 b,float k,float seed,inout vec3 a){ vec2 q=u/b; float r=floor(q.y); q.x+=mod(r,2.)*.5; vec2 i=vec2(floor(q.x),r),f=fract(q)*b; float e=min(min(f.x,b.x-f.x),min(f.y,b.y-f.y)); a*=1.+k*((h21(i+seed*91.)-.5)*.2-.42*smoothstep(.075,.0,e)+.16*smoothstep(.2,.08,b.y-f.y)*step(.075,e)); return e; }
void main(){ int st=int(vS.w); float seed=fract(vS.w),px=length(fwidth(vW))*.75; vec3 n=normalize(vN),a=pow(vA.rgb,vec3(2.2)),b=pow(vB.rgb,vec3(2.2)),E=vec3(0.),v=normalize(cameraPosition-vW); bool top=vM.y>.6,side=abs(vM.y)<=.6; vec2 u,s;
  if(!side){ u=vL.xz+vS.xz*.5; s=vS.xz; }
  #if SHAPE==1
  else { float r=vS.x*.5; u=vec2((atan(vL.z,-vL.x)/6.2831853+.5)*6.2831853*r,vL.y); s=vec2(6.2831853*r,vS.y); }
  #else
  else if(abs(vM.x)>abs(vM.z)){ u=vec2(-sign(vM.x)*vL.z+vS.z*.5,vL.y); s=vS.zy; } else { u=vec2(sign(vM.z)*vL.x+vS.x*.5,vL.y); s=vS.xy; }
  #endif
  float k=1.-smoothstep(.09,.34,px),ao=mix(.58,1.,smoothstep(uGy-.5,uGy+8.,vW.y)),gl=.5,sh=1.;
  #ifndef FARAWAY
  sh=getShadowMask();
  #endif
  if(top&&st!=${ST.neon}&&st!=${ST.pave}&&st!=${ST.pool}&&st!=${ST.solar}&&st!=${ST.cloth}&&st!=${ST.screen}&&st!=${ST.tiles}){ if(st==${ST.win}||st==${ST.glass}||st==${ST.deco}||st==${ST.shop}) a*=.8; float kk=1.-smoothstep(.12,.4,px); if(kk>0.&&st!=${ST.plain}&&min(s.x,s.y)>1.4){ vec2 f=fract(u)-.5; float r=length(f),q=dot(f/max(r,.01),-normalize(uSun.xz)); a*=1.+kk*(.1*(1.-smoothstep(.27,.3,r))-.36*smoothstep(.36,.31,r)*smoothstep(.25,.3,r)*q); vec2 c=abs(fract(u/4.)-.5)*4.; a*=1.-kk*.2*smoothstep(1.95,2.,max(c.x,c.y)); } if(st==${ST.leaf}) a*=.8+.4*h21(floor(u)+seed*37.); }
  else if(st==${ST.brick}){ bricks(u,vec2(4.,1.2),k,seed,a); }
  else if(st==${ST.stone}){ bricks(u,vec2(3.,2.4),k,seed,a); a*=.86+.28*nz(u*1.3+seed*99.); }
  else if(st==${ST.win}||st==${ST.glass}||st==${ST.deco}){
    vec2 c0=st==${ST.win}?vec2(3.4,3.6):st==${ST.glass}?vec2(3.,3.6):vec2(5.,3.6); vec2 N2=max(vec2(1.),floor(s/c0+.35)),c=s/N2,q=u/c,i=floor(q),f=fract(q),fw=fwidth(q); float far=smoothstep(.22,.62,max(fw.x,fw.y)); vec4 R=st==${ST.win}?vec4(.22,.24,.78,.82):st==${ST.glass}?vec4(.03,.05,.97,.95):vec4(.12,.26,.88,.8); vec2 aa=max(fw,vec2(.004)); vec2 lo=smoothstep(R.xy-aa,R.xy+aa,f),hi=1.-smoothstep(R.zw-aa,R.zw+aa,f); float w=lo.x*lo.y*hi.x*hi.y,cov=(R.z-R.x)*(R.w-R.y); w=mix(w,cov,far);
    float r1=h21(i+seed*517.),r2=h21(i*1.7+seed*211.+9.),p=vA.a*mix(.16,1.,uNite),on=step(r1,p); vec3 warm=mix(vec3(1.,.62,.26),vec3(1.,.82,.52),r2),lc=mix(warm,b,step(.68,r2)*.85+step(.9,r2)*.15); vec3 wall=a; if(st==${ST.win}) bricks(u,vec2(4.,1.2),k,seed,wall); if(st==${ST.deco}){ wall*=1.-.3*k*smoothstep(.1,.02,abs(f.y-.08))+0.; wall=mix(wall,b,smoothstep(.02,.0,abs(f.y-.93)-.035)*.9); }
    // a room behind the glass
    vec3 vl=vec3(dot(v,normalize(cross(vec3(0.,1.,0.),n))),v.y,max(dot(v,n),.12)); vec2 g=(f-.5)*c-vl.xy/vl.z*1.5; vec2 rm=abs(g)/(c*.5+.35); float back=step(max(rm.x,rm.y),1.),up=clamp(g.y/c.y+.5,0.,1.),fu=step(g.y,-c.y*.5+.5+1.1*h21(i+seed*33.))*back; vec3 room=lc*(.32+.68*up)*mix(.6,1.,back)*(1.-.55*fu)*(1.-.75*step(.86,h21(i+3.))*step(abs(g.x+c.x*(r2-.5)*.6),.32)*step(g.y,.2)*back);
    vec3 rf=reflect(-v,n); rf.y=abs(rf.y)*.8+.05; vec3 sk=skyAt(rf); float fr=.16+.84*pow(1.-max(dot(v,n),0.),4.); vec3 gt=st==${ST.glass}?a*.5:vec3(.02,.03,.05); float I=on*(.12+1.15*uNite)*(.55+.6*r2); vec3 gc=gt*(uAmb*.6+.1)+sk*fr*(st==${ST.glass}?.95:.7);
    vec3 A2=lit(wall,n,vW,sh,ao,.4); vec3 avgE=lc*vA.a*mix(.1,.62,uNite)*(.8+.4*r1); vec3 W2=gc*(1.-.5*on*uNite)+mix(room*I,mix(warm,b,.28)*vA.a*mix(.08,.66,uNite),far); if(st==${ST.glass}){ float bd=abs(mod(i.y,9.)-4.); W2+=b*step(bd,.1)*smoothstep(.3,.0,abs(f.y-.5)-.1)*(1.-far*.6)*mix(.25,1.7,uNite)*step(.35,h21(vec2(floor(i.y/9.),seed*77.))); }
    vec3 C=mix(A2,W2,w); C=hazed(C,vW); ${G_END} return; }
  else if(st==${ST.neon}){
    #if SHAPE<2
    if(top&&min(s.x,s.y)>5.&&vS.y<2.5){ // a wide flat top is a dark roof with a line of light round it
      #if SHAPE==1
      float ed=vS.x*.5-length(vL.xz);
      #else
      vec2 e4=min(u,s-u); float ed=min(e4.x,e4.y);
      #endif
      if(ed>.5){ vec3 R=vec3(.05,.056,.1)*(.85+.3*h21(floor(u*.5)+seed*7.)); float kk=1.-smoothstep(.12,.4,px); if(kk>0.){ float r=length(fract(u*.5)-.5); R*=1.+kk*(.3*(1.-smoothstep(.27,.3,r))-.4*smoothstep(.36,.3,r)*step(.3,r)); } vec3 C=lit(R,n,vW,sh,1.,.5)+a*exp(-ed*.7)*mix(.12,.7,uNite); C=hazed(C,vW); ${G_END} return; } }
    #endif
    float fl=1.; if(vB.a>.5) fl=step(.12,fract(sin(floor(uTime*(9.+seed*8.))*12.9+seed*78.)*43758.5)); else if(vB.a>.2) fl=.55+.45*sin(uTime*(1.5+seed*3.)+vW.x*.3+vW.y*.4); vec3 C=a*mix(.9,2.3,uNite)*fl*(.55+vA.a)+a*.12; float d=max(dot(v,n),0.); C+=vec3(.35)*smoothstep(.5,1.,d)*fl*vA.a*mix(.2,.6,uNite); C=hazed(C,vW); ${G_END} return; }
  else if(st==${ST.shop}){ float nn=max(1.,floor(s.x/5.+.4)),cw=s.x/nn; vec2 q=vec2(u.x/cw,u.y); float i=floor(q.x),f=fract(q.x),door=step(.72,h21(vec2(i,seed*99.))),x0=.06,w=step(x0,f)*step(f,1.-x0)*step(door>.5?.0:.7,u.y)*step(u.y,s.y-1.25); vec3 lc=mix(vec3(1.,.8,.5),b,.55); vec3 vl=vec3(dot(v,normalize(cross(vec3(0.,1.,0.),n))),v.y,max(dot(v,n),.15)); vec2 g=vec2((f-.5)*cw,u.y)-vl.xy/vl.z*1.8; float sf=step(.5,fract(g.y*.75))*step(g.y,3.1)*step(.25,h21(floor(vec2(g.x*1.6,g.y*.75))+seed*9.)); vec3 pr=.5+.5*cos(6.28*(h21(floor(vec2(g.x*1.6,g.y*.75))+seed*5.)+vec3(0.,.33,.67))); vec3 room=mix(lc*.75,pr*lc,sf*.8)*(.55+.45*smoothstep(0.,3.6,g.y)); bricks(u,vec2(4.,1.2),k,seed,a); a=mix(a,b*.5+.1,smoothstep(.05,.0,abs(u.y-s.y+1.)-.12)); vec3 C=mix(lit(a,n,vW,sh,ao,.4),room*mix(.42,1.25,uNite)+skyAt(reflect(-v,n))*.12,w); C+=b*mix(.0,1.4,uNite)*smoothstep(.12,.0,abs(u.y-s.y+.35)); C=hazed(C,vW); ${G_END} return; }
  else if(st==${ST.sign}||st==${ST.screen}){ vec2 q=u/s; if(!side){ C_DARK } if(st==${ST.sign}){ float id=floor(vA.a*255.+.5); vec2 t=id<64.?vec2((mod(id,8.)+q.x)/8.,1.-(floor(id/8.)+1.-q.y)/16.):vec2((mod(id-64.,16.)+q.x)/16.,.5-(floor((id-64.)/16.)+1.-q.y)/4.); vec4 m=texture2D(tSign,t); vec2 e=min(u,s-u); float bd=smoothstep(.26,.2,abs(min(e.x,e.y)-.32)+.1),fl=vB.a>.5?step(.1,fract(sin(floor(uTime*11.+seed*50.)*17.3)*43758.5)):1.; vec3 C=lit(b*.22,n,vW,sh,ao,.5); C+=(a*max(m.r,bd*.8)*mix(1.05,2.2,uNite)+m.g*a*mix(.12,.5,uNite)+m.r*.35)*fl; C=hazed(C,vW); ${G_END} return; }
      float t=uTime*.12+seed*9.,ad=mod(floor(vA.a*255.+.5)+floor(t),8.),sl=smoothstep(.0,.07,fract(t)); vec2 z=q; float asp=s.x/s.y; if(asp>1.) z.x=(q.x-.5)*min(asp,1.6)+.5; else z.y=(q.y-.5)/max(asp,.55)+.5; z.x+=(1.-sl)*.6*(h21(vec2(floor(q.y*24.),floor(uTime*20.)))-.5); vec2 cl=clamp(z,0.,1.); vec3 c=texture2D(tAds,vec2((mod(ad,4.)+cl.x*.98+.01)/4.,1.-(floor(ad/4.)+1.-(cl.y*.98+.01))/2.)).rgb; c*=c; float px2=px*2.2,dt=1.-smoothstep(.1,.5,px2); vec2 led=abs(fract(u*2.2)-.5); c*=1.-.5*dt*smoothstep(.28,.5,max(led.x,led.y)); c*=.88+.12*sin(q.y*s.y*5.-uTime*7.); vec2 e=min(u,s-u); float fr=step(min(e.x,e.y),.35); vec3 C=mix(c*mix(1.15,1.9,uNite),vec3(.01,.01,.02),fr); C=hazed(C,vW); ${G_END} return; }
  else if(st==${ST.pave}){ if(top){ vec2 e=min(u,s-u); float d=min(e.x,e.y); vec2 f=abs(fract(u*.5)-.5); a*=(.9+.2*h21(floor(u*.5)+seed))*(1.-.3*k*smoothstep(.45,.5,max(f.x,f.y))); if(d<.5) a=mix(a,vec3(.5,.51,.55),.8); a=mix(a,b,smoothstep(.09,.0,abs(d-1.4)-.1)*vB.a); if(d<.3){ E=mix(vec3(1.,.1,.45),vec3(.05,.8,1.),step(.5,seed))*uNite*vA.a*1.5*smoothstep(.22,.1,abs(d-.14)); } gl=.3+uWet*.5; } }
  else if(st==${ST.box}){ float r=sin(u.x*5.2); a*=1.+k*.17*r-.25*smoothstep(.5,.2,min(u.y,s.y-u.y)); a=mix(a,vec3(.8),step(abs(u.y-s.y*.62),.32)*step(abs(u.x-s.x*.22),s.x*.11)*.7*step(3.,s.x)); }
  else if(st==${ST.wood}){ float i=floor(u.y/.7); a*=(.82+.36*h21(vec2(i,seed*70.)))*(1.-.4*k*smoothstep(.08,.0,fract(u.y/.7)*.7))*(.93+.14*nz(vec2(u.x*.5+i*7.,u.y*6.))); }
  else if(st==${ST.tiles}){ vec2 q=vec2(u.x/1.1+mod(floor(u.y/.9),2.)*.5,u.y/.9),f=fract(q); a*=(.84+.3*h21(floor(q)+seed*20.))*(1.-.42*k*smoothstep(.3,.0,f.y)); }
  else if(st==${ST.hazard}){ a=mix(a,b,step(.5,fract((u.x+u.y)/2.4))); }
  else if(st==${ST.leaf}){ a*=.72+.5*h21(floor(u*vec2(1.,.84))+seed*41.); bricks(u,vec2(2.,1.2),k*.7,seed,a); }
  else if(st==${ST.tech}){ vec2 q=u/vec2(3.2,2.4),i=floor(q),f=fract(q); float r=h21(i+seed*61.),d=min(min(f.x,1.-f.x)*3.2,min(f.y,1.-f.y)*2.4); a*=(.7+.5*r)*(1.-.4*k*smoothstep(.12,.03,d)); vec2 l=floor(u*2.); float o=h21(l+seed*13.); if(o>.955){ vec2 g=abs(fract(u*2.)-.5); float bl=step(.35,fract(uTime*(.3+o)+o*17.)); E=mix(b,vec3(1.,.35,.1),step(.985,o))*step(max(g.x,g.y),.26)*bl*mix(.5,2.,uNite)*(1.-smoothstep(.3,1.2,px)); } if(fract(r*7.)>.82) a*=1.-.5*k*step(.5,fract(u.y*2.5)); }
  else if(st==${ST.solar}){ vec2 f=abs(fract(u/vec2(1.6,2.4))-.5); a=mix(vec3(.01,.03,.12),vec3(.25,.3,.4),smoothstep(.44,.5,max(f.x,f.y))*k); gl=1.8; }
  else if(st==${ST.pool}){ float q=nz(u*.6+uTime*.7)+nz(u*.9-uTime*.6); a=mix(vec3(.02,.4,.55),vec3(.12,.75,.8),smoothstep(.8,1.3,q)); gl=1.6; E=vec3(.02,.35,.45)*uNite*.8; }
  else if(st==${ST.cloth}){ a=mix(a,b,step(.5,fract(u.x*.42+seed))); a*=.9+.1*sin(u.x*3.+uTime*2.); }
  else if(st==${ST.lattice}){ vec2 q=abs(fract(u/1.8)-.5); float d=min(min(q.x,q.y)*1.8,abs(abs(q.x)-abs(q.y))*1.27); if(d>.16&&min(u.y,s.y-u.y)>.3&&min(u.x,s.x-u.x)>.3) discard; }
  vec3 C=lit(a,n,vW,sh,ao,gl)+E; C=hazed(C,vW); ${G_END} }`.replace(
      'C_DARK',
      `vec3 C=lit(b*.3,n,vW,sh,ao,.4); C=hazed(C,vW); ${G_END} return;`
    );
  const BGEO = {},
    BMAT = {},
    BDEP = {},
    SKYM = {};
  function openBricks() {
    if (BGEO.box) return;
    V.tLoad = { value: tex4(new Uint8Array(64 * 64 * 4), 64, 64) };
    V.tSign = { value: signTex() };
    V.tAds = { value: adsTex() };
    for (const n in SHAPES4) {
      BGEO[n] = shapeGeo(n);
      const D = { SHAPE: SHAPES4[n] };
      BMAT[n] = matOf(BLK_V, G_LIT + BLK_F, { def: { ...D } });
      BDEP[n] = new THREE.ShaderMaterial({
        uniforms: V,
        defines: { DEPTH: 1, SHAPE: SHAPES4[n] },
        vertexShader: BLK_V,
        fragmentShader: '#include <packing>\nvarying vec3 vL; void main(){ gl_FragColor=packDepthToRGBA(gl_FragCoord.z); }'
      });
      SKYM[n] = matOf(BLK_V, G_LIT + BLK_F, { def: { ...D, SKYLINE: 1, FARAWAY: 1 } }, false);
    }
  }
  const hx = {},
    rgb8 = h => hx[h] || (hx[h] = (c => [round(c.r * 255), round(c.g * 255), round(c.b * 255)])(new THREE.Color(C[h] || h)));
  /* What one chunk is made of. put() writes one shape; what is solid, what shines and where things grow is kept beside it */
  class Lot {
    constructor(r) {
      this.r = r;
      this.S = {};
      this.solid = [];
      this.lamp = [];
      this.grow = {};
      this.spots = [];
      this.ramps = [];
      this.props = [];
      this.n = 0;
      this.sky = null;
    }
    put(sh, x, y, z, w, h, d, st, a, b = a, o = {}) {
      const q = this.S[sh] || (this.S[sh] = { F: [], K: [] }),
        A = rgb8(a),
        B1 = rgb8(b);
      q.F.push(x, y, z, o.yaw || 0, w, h, d, st + (o.seed == null ? this.r() * 0.98 : o.seed));
      q.K.push(A[0], A[1], A[2], o.p == null ? 128 : o.p, B1[0], B1[1], B1[2], o.q || 0);
      this.n++;
      if (o.solid) this.wall(x, z, w, d, y, y + h, o.yaw);
      if (o.sky && this.sky) this.sky.push([sh, q.F.length - 8]);
      return this;
    }
    box(...a) {
      return this.put('box', ...a);
    }
    cyl(...a) {
      return this.put('cyl', ...a);
    }
    wall(x, z, w, d, y0, y1, yaw = 0) {
      if (yaw && abs(sin(yaw)) > 0.7) [w, d] = [d, w];
      this.solid.push([x - w / 2, z - d / 2, x + w / 2, z + d / 2, y0, y1]);
    }
    // something that a car can knock over: remember which shapes belong to it
    prop(k, x, z, r, f) {
      const a = {};
      for (const s in this.S) a[s] = this.S[s].F.length / 8;
      f();
      const q = { k, x, z, r, parts: [] };
      for (const s in this.S) {
        const n0 = a[s] || 0,
          n1 = this.S[s].F.length / 8;
        if (n1 > n0) q.parts.push([s, n0, n1]);
      }
      this.props.push(q);
    }
    light(x, z, c, rad = 13, k = 1) {
      const q = col(c);
      this.lamp.push(x, z, q[0] * k, q[1] * k, q[2] * k, rad);
    }
    tree(k, x, y, z, s = 1, yaw = this.r() * 6.3) {
      (this.grow[k] = this.grow[k] || []).push(x, y, z, yaw, s, this.r(), 0, 0);
    }
  }
  function meshOf(sh, F, K, mat, dep) {
    // turns the lists into something the screen can draw
    const g = new THREE.InstancedBufferGeometry(),
      b = BGEO[sh],
      n = F.length / 8;
    g.index = b.index;
    g.attributes.position = b.attributes.position;
    g.attributes.normal = b.attributes.normal;
    const ib = new THREE.InstancedInterleavedBuffer(new Float32Array(F), 8),
      kb = new THREE.InstancedInterleavedBuffer(new Uint8Array(K), 8);
    g.setAttribute('iA', new THREE.InterleavedBufferAttribute(ib, 4, 0));
    g.setAttribute('iB', new THREE.InterleavedBufferAttribute(ib, 4, 4));
    g.setAttribute('iC', new THREE.InterleavedBufferAttribute(kb, 4, 0, true));
    g.setAttribute('iD', new THREE.InterleavedBufferAttribute(kb, 4, 4, true));
    g.instanceCount = n;
    let x0 = 1e9,
      x1 = -1e9,
      y0 = 1e9,
      y1 = -1e9,
      z0 = 1e9,
      z1 = -1e9;
    for (let i = 0; i < F.length; i += 8) {
      const m = max(F[i + 4], F[i + 6]) * 0.72;
      x0 = min(x0, F[i] - m);
      x1 = max(x1, F[i] + m);
      z0 = min(z0, F[i + 2] - m);
      z1 = max(z1, F[i + 2] + m);
      y0 = min(y0, F[i + 1]);
      y1 = max(y1, F[i + 1] + F[i + 5]);
    }
    g.boundingSphere = new THREE.Sphere(
      new THREE.Vector3((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2),
      hypot(x1 - x0, y1 - y0, z1 - z0) / 2 + 0.5
    );
    const m = new THREE.Mesh(g, mat);
    m.matrixAutoUpdate = false;
    if (dep) {
      m.customDepthMaterial = dep;
      m.castShadow = m.receiveShadow = true;
    }
    return m;
  }
  /* The words on the signs and the pictures on the screens are painted once, when the world opens */
  const WORDS = [
    'CHAI',
    'चाय',
    'नमस्ते',
    'DOSA',
    'ROBO BAR',
    'NOODLES',
    'समोसा',
    'TURBO',
    'HOTEL',
    'होटल',
    'ARCADE',
    'PIXEL',
    'KITE CO',
    'पतंग',
    'MOMO',
    'जलेबी',
    'MEGA MART',
    'BAZAAR',
    'बाज़ार',
    '24 HOURS',
    'HOVER',
    'JUGNU',
    'जुगनू',
    'GARAGE',
    'गैराज',
    'CINEMA',
    'सिनेमा',
    'METRO',
    'मेट्रो',
    'BOOKS',
    'किताब',
    'TOYS',
    'खिलौने',
    'LASSI',
    'लस्सी',
    'PARATHA',
    'BOTS',
    'ZAP!',
    'NEON NAGAR',
    'DISCO',
    'डिस्को',
    'KARAOKE',
    'AIRPORT',
    'AUTO',
    'ऑटो',
    'PHOTO',
    'FLOWERS',
    'फूल',
    'BAKERY',
    'RADIO',
    'रेडियो',
    'GOLGAPPA',
    'गोलगप्पा',
    'VOLT',
    'वोल्ट',
    'SKY BAR',
    'BEACH',
    'UPGRADE LAB',
    'ICE',
    'कुल्फी',
    'OPEN',
    'LOOPLAND',
    'WOW',
    'वाह'
  ];
  const TALL = [
      ...[
        'HOTEL',
        'NOODLE',
        'ARCADE',
        'ROBOT',
        'NEON',
        'CHAI',
        'BAZAAR',
        'KARAOKE',
        'DISCO',
        'MOMO',
        'TURBO',
        'JUGNU',
        'CINEMA',
        'TOYS',
        'VOLT',
        'HOVER'
      ].map(s => [...s]),
      ['चा', 'य'],
      ['हो', 'ट', 'ल'],
      ['बा', 'ज़ा', 'र'],
      ['न', 'म', 'स्ते'],
      ['सि', 'ने', 'मा'],
      ['जु', 'ग', 'नू'],
      ['मे', 'ट्रो'],
      ['म', 'स्ती'],
      ['धू', 'म'],
      ['ढो', 'ल'],
      ['प', 'तं', 'ग'],
      ['रो', 'बो'],
      ['बि', 'ज', 'ली'],
      ['ता', 'रे'],
      ['चाँ', 'द'],
      ['दि', 'ल']
    ],
    wordId = s => WORDS.indexOf(s);
  const FONT4 = s => (/[\u0900-\u097f]/.test(s) ? '800 {}px "Baloo 2",sans-serif' : '400 {}px Bungee,"Titan One",sans-serif');
  function signTex() {
    const c = el('canvas', { width: 2048, height: 2048 }),
      g = c.getContext('2d');
    g.fillStyle = '#000';
    g.fillRect(0, 0, 2048, 2048);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const word = (s, x, y, w, h) => {
      const f = FONT4(s);
      let z = h * 0.74;
      g.font = f.replace('{}', z);
      const m = g.measureText(s).width;
      if (m > w * 0.84) {
        z *= (w * 0.84) / m;
        g.font = f.replace('{}', z);
      }
      const dy = /[\u0900-\u097f]/.test(s) ? z * 0.1 : z * 0.04;
      g.shadowColor = '#0f0';
      g.shadowBlur = 26;
      g.fillStyle = '#0f0';
      g.globalAlpha = 0.55;
      g.fillText(s, x, y + dy);
      g.shadowBlur = 0;
      g.globalAlpha = 1;
      g.fillStyle = '#ff0';
      g.fillText(s, x, y + dy);
    };
    WORDS.forEach((s, i) => word(s, ((i % 8) + 0.5) * 256, (((i / 8) | 0) + 0.5) * 128, 256, 128));
    TALL.forEach((L, i) => {
      const x = ((i % 16) + 0.5) * 128,
        y = 1024 + ((i / 16) | 0) * 512,
        h = 470 / L.length;
      L.forEach((s, j) => word(s, x, y + 21 + (j + 0.5) * h, 126, min(h * 1.16, 130)));
    });
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = 4;
    return t;
  }
  function adsTex() {
    const c = el('canvas', { width: 2048, height: 1024 }),
      g = c.getContext('2d'),
      P = [
        [
          '#2a0a4a',
          '#ff2e88',
          () => {
            g.fillStyle = '#ffd23a';
            g.fillRect(216, 150, 80, 210);
            g.fillRect(236, 90, 40, 70);
            g.fillStyle = '#fff';
            g.fillRect(216, 220, 80, 60);
            for (let i = 0; i < 26; i++) {
              g.fillStyle = i % 2 ? '#19e3ff' : '#ff7ab8';
              g.fillRect(90 + ((i * 131) % 330), 90 + ((i * 77) % 290), 12, 12);
            }
          },
          'JUGNU COLA'
        ],
        [
          '#ff7a1f',
          '#2a1450',
          () => {
            g.fillStyle = '#e8edf7';
            g.fillRect(156, 110, 200, 170);
            g.fillStyle = '#1c2340';
            g.fillRect(186, 150, 50, 50);
            g.fillRect(276, 150, 50, 50);
            g.fillRect(196, 230, 120, 16);
            g.fillStyle = '#ffe14d';
            g.fillRect(196, 160, 24, 24);
            g.fillRect(286, 160, 24, 24);
            g.fillStyle = '#c8772a';
            g.save();
            g.translate(256, 330);
            g.rotate(-0.12);
            g.fillRect(-170, -26, 340, 52);
            g.fillStyle = '#e8a04c';
            g.fillRect(-170, -26, 340, 20);
            g.restore();
          },
          'ROBO DOSA'
        ],
        [
          '#7ad7ff',
          '#1b3a8a',
          () => {
            g.fillStyle = '#5a6f9e';
            g.beginPath();
            g.moveTo(40, 390);
            g.lineTo(256, 90);
            g.lineTo(472, 390);
            g.fill();
            g.fillStyle = '#fff';
            g.beginPath();
            g.moveTo(170, 210);
            g.lineTo(256, 90);
            g.lineTo(342, 210);
            g.lineTo(300, 190);
            g.lineTo(256, 230);
            g.lineTo(214, 190);
            g.fill();
            g.fillStyle = '#ffeccf';
            g.beginPath();
            g.arc(380, 350, 54, PI, 0);
            g.fill();
            g.strokeStyle = '#c99';
            g.lineWidth = 6;
            for (let i = 0; i < 5; i++) {
              g.beginPath();
              g.moveTo(380, 300);
              g.lineTo(336 + i * 22, 350);
              g.stroke();
            }
          },
          'MOUNT MOMO'
        ],
        [
          '#ffd23a',
          '#c21f6a',
          () => {
            [
              [150, 150, '#ff2e88'],
              [330, 130, '#19b5ff'],
              [250, 280, '#2fbf5a']
            ].forEach(([x, y, k]) => {
              g.fillStyle = k;
              g.beginPath();
              g.moveTo(x, y - 80);
              g.lineTo(x + 62, y);
              g.lineTo(x, y + 80);
              g.lineTo(x - 62, y);
              g.fill();
              g.strokeStyle = '#fff';
              g.lineWidth = 6;
              g.beginPath();
              g.moveTo(x, y - 80);
              g.lineTo(x, y + 80);
              g.moveTo(x - 62, y);
              g.lineTo(x + 62, y);
              g.stroke();
              g.beginPath();
              g.moveTo(x, y + 80);
              g.quadraticCurveTo(x + 40, y + 130, x - 10, y + 170);
              g.stroke();
            });
          },
          'KITE FEST'
        ],
        [
          '#0a1030',
          '#19e3ff',
          () => {
            for (const x of [160, 352]) {
              g.fillStyle = '#fff';
              g.beginPath();
              g.ellipse(x, 220, 82, 100, 0, 0, 7);
              g.fill();
              g.fillStyle = '#ff2e88';
              g.beginPath();
              g.arc(x + 14, 220, 48, 0, 7);
              g.fill();
              g.fillStyle = '#0a1030';
              g.beginPath();
              g.arc(x + 18, 220, 24, 0, 7);
              g.fill();
              g.fillStyle = '#fff';
              g.fillRect(x + 20, 190, 18, 18);
            }
          },
          'LOOK UP'
        ],
        [
          '#ff8a5c',
          '#5b1d7a',
          () => {
            g.fillStyle = '#ffe14d';
            g.beginPath();
            g.arc(256, 250, 130, 0, 7);
            g.fill();
            for (let i = 0; i < 6; i++) {
              g.fillStyle = '#ff8a5c';
              g.fillRect(110, 250 + i * 22, 292, 4 + i * 2);
            }
            g.fillStyle = '#2a0a4a';
            g.fillRect(130, 190, 14, 210);
            for (let i = 0; i < 6; i++) {
              g.save();
              g.translate(137, 190);
              g.rotate(i * 1.05 + 0.4);
              g.fillRect(0, -9, 92, 18);
              g.restore();
            }
            g.fillStyle = '#19b5c8';
            g.fillRect(0, 384, 512, 40);
          },
          'COCONUT BEACH'
        ],
        [
          '#1a2a8a',
          '#ffd23a',
          () => {
            g.strokeStyle = '#ff2e88';
            g.lineWidth = 22;
            g.beginPath();
            g.moveTo(0, 380);
            g.quadraticCurveTo(150, 390, 200, 300);
            g.arc(256, 220, 110, 2.6, 2.6 + 6.1);
            g.quadraticCurveTo(340, 390, 512, 380);
            g.stroke();
            g.fillStyle = '#ffe14d';
            for (let i = 0; i < 3; i++) g.fillRect(200 + i * 44, 92 - (i == 1 ? 8 : 0), 36, 30);
          },
          'LOOPLAND'
        ],
        [
          '#ff9d2e',
          '#141414',
          () => {
            g.fillStyle = '#ff9d2e';
            g.fillRect(126, 100, 260, 260);
            g.fillStyle = '#fff';
            g.fillRect(176, 250, 160, 110);
            g.fillStyle = '#141414';
            for (const s of [-1, 1]) {
              g.fillRect(256 + s * 80 - 18, 180, 36, 46);
              for (let i = 0; i < 3; i++) g.fillRect(256 + s * 130 - (s > 0 ? 60 : 0), 130 + i * 70, 60, 20);
            }
            g.fillRect(236, 255, 40, 26);
            g.fillRect(246, 110, 20, 50);
            for (const s of [-1, 1]) {
              g.fillStyle = '#ff9d2e';
              g.fillRect(256 + s * 110 - 30, 60, 60, 60);
            }
          },
          'TIGER PLAINS'
        ]
      ];
    P.forEach(([a, b, f, s], i) => {
      g.save();
      g.translate((i % 4) * 512, ((i / 4) | 0) * 512);
      g.beginPath();
      g.rect(0, 0, 512, 512);
      g.clip();
      const q = g.createLinearGradient(0, 0, 0, 512);
      q.addColorStop(0, a);
      q.addColorStop(1, b);
      g.fillStyle = q;
      g.fillRect(0, 0, 512, 512);
      f();
      g.fillStyle = '#0b0d2a';
      g.fillRect(0, 412, 512, 100);
      g.fillStyle = '#fff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      let z = 62;
      g.font = FONT4(s).replace('{}', z);
      const m = g.measureText(s).width;
      if (m > 460) g.font = FONT4(s).replace('{}', (z * 460) / m);
      g.fillText(s, 256, 466);
      g.restore();
    });
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = 4;
    return t;
  }
