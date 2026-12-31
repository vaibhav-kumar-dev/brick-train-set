  /* ----- What you see on the glass: small map, big map, phone, talk, buttons ----- */
  const IC4 = {
    pearl:
      'M12 3a4.500 4.500 0 1 0 .01 0zm-1.200 1.800a1.100 1.100 0 1 1-.01 0zM1.500 12c2 7 6 9 10.500 9s8.500-2 10.500-9l-4 2-2.200-1.600L12 15l-4.300-2.600L5.500 14z',
    phone: 'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm1 3v12h8V5zm3 13.500h2v1.500h-2z',
    map: 'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zm6.700.600v11.200l4.600 1.500V7.100z',
    star: 'M12 2l3 6.500 7 .900-5.200 4.900 1.400 7L12 17.800 5.800 21.300l1.400-7L2 9.400l7-.900z',
    car: 'M4 11l2-5.500A2 2 0 0 1 8 4h8a2 2 0 0 1 2 1.500L20 11l1 1v6h-3v2h-3v-2H9v2H6v-2H3v-6zm3-.500h10L15.600 6.500H8.400zM6.500 15a1.300 1.300 0 1 0 .01 0zm11 0a1.300 1.300 0 1 0 .01 0z',
    radio: 'M17 3l.700 1.800L9 8h11v13H4V8.500zM8.500 11a3.500 3.500 0 1 0 .01 0zM14 11v2h4v-2zm0 4v1.500h4V15z',
    lab: 'M9 2h6v2h-1v5l5.500 9.500A2.300 2.300 0 0 1 17.500 22h-11a2.300 2.300 0 0 1-2-3.500L10 9V4H9zm2.300 8L8.500 15h7l-2.800-5z',
    craft: 'M14 3l7 7-3 3-2.500-2.500L6 20l-3-3 9.500-9.500L11 6z',
    album: 'M4 3h13a2 2 0 0 1 2 2v16H6a2 2 0 0 1-2-2zm3 13h9V6l-2.500 2L11 6v7z',
    cam: 'M9 4h6l1.500 2.500H21V19H3V6.500h4.500zM12 8.500a4.200 4.200 0 1 0 .01 0zm0 2a2.200 2.200 0 1 1-.01 0z',
    shirt: 'M8 3l4 2 4-2 6 4-2.500 4L17 10v11H7V10l-2.500 1L2 7z',
    gear: 'M10.500 2h3l.500 2.600 2 .900 2.300-1.500 2.100 2.100L18.900 8.400l.900 2 2.700.500v3l-2.700.500-.900 2 1.500 2.300-2.100 2.100-2.300-1.500-2 .900-.500 2.700h-3l-.500-2.700-2-.900-2.300 1.500-2.100-2.100L5 16.400l-.900-2L1.500 14v-3l2.600-.500.900-2L3.600 6.100 5.700 4 8 5.500l2-.900zM12 8.500a3.700 3.700 0 1 0 .01 0z',
    bolt: 'M13 2L4 14h6l-1 8 9-12h-6z',
    rope: 'M4 20L15 9l-2-2 8-4-4 8-2-2L6 21z',
    pulse: 'M12 3a9 9 0 1 0 .01 0zm0 3a6 6 0 1 1-.01 0zm0 3a3 3 0 1 0 .01 0z',
    cube: 'M12 2l9 5v10l-9 5-9-5V7zm0 2.600L6.500 7.700 12 10.800l5.500-3.100zM5 9.500v6.300l6 3.300v-6.300zm14 0l-6 3.300v6.300l6-3.300z',
    pick: 'M3 9c5-6 13-6 18 0-3-1.500-5-2-7-2v14h-4V7c-2 0-4 .500-7 2z',
    exit: 'M4 3h9v4h-2V5H6v14h5v-2h2v4H4zm12 4l5 5-5 5v-3.500H9v-3h7z',
    wheel:
      'M12 2a10 10 0 1 0 .01 0zm0 2.500a7.500 7.500 0 0 1 7.200 5.500H4.800A7.500 7.500 0 0 1 12 4.500zM4.600 13H9l1.200 6.200A7.500 7.500 0 0 1 4.600 13zm9.200 6.200L15 13h4.400a7.500 7.500 0 0 1-5.600 6.200z',
    plane: 'M11 2h2l1 7 8 5v2l-8-2.500-.500 5 2.500 2v1.500L12 21l-4 1v-1.500l2.500-2-.500-5L2 16v-2l8-5z',
    palm: 'M13 8c2-3 5-3.500 8-1-3 0-4 .600-5 2 2.500 0 4 1.500 4 4.500-1.500-2-3-2.700-5-2.700L15.500 21h-3L13 11c-2 0-3.500 1-4.500 3.500C7.500 11 9 9 11.500 8.700 9 7 6.500 7 4 9c.500-4 5-5.500 9-1z',
    paw: 'M12 11c3 0 6 4 6 7a3 3 0 0 1-3 3c-1.200 0-2-.600-3-.600S10 21 9 21a3 3 0 0 1-3-3c0-3 3-7 6-7zM5 8.500a2 2.500 0 1 0 .01 0zM9.500 4a2 2.700 0 1 0 .01 0zm5 0a2 2.700 0 1 0 .01 0zM19 8.500a2 2.500 0 1 0 .01 0z',
    peak: 'M2 20L9 6l3.500 6L15 9l7 11zM9 9.500L7.300 13l1.700 1 1.700-1z',
    ship: 'M11 2h2v3h4v5l4 1.500L18.500 19c-1 1-2 1-3 0-1 1.300-2.500 1.300-3.500 0-1 1.300-2.500 1.300-3.500 0-1 1-2 1-3 0L3 11.500 7 10V5h4zM9 7v2.300l3-1.100 3 1.100V7z',
    croc: 'M2 14c0-3 2-4 4-4l1-2 2 2h4l1-2 2 2h6v3l-2 2 2 1v2H2zm4-2v1.500h1.500V12z',
    leaf: 'M20 3c1 9-3 15-10 15-1.500 0-2.500-.300-3.500-.800L4 21H2l4-6C4 8 11 4 20 3z',
    sun: 'M12 7a5 5 0 1 0 .01 0zM11 1h2v4h-2zm0 18h2v4h-2zM1 11h4v2H1zm18 0h4v2h-4zM4 5.400L5.400 4l2.800 2.800-1.400 1.400zm12.800 12.800l1.400-1.400L21 19.600 19.600 21zM4 18.600l2.800-2.800 1.400 1.400L5.400 20zM16.800 6.800L19.600 4 21 5.400l-2.800 2.800z',
    wave: 'M2 9c3-3 5-3 7 0s4 3 6 0 4-3 7 0v3c-3-3-5-3-7 0s-4 3-6 0-4-3-7 0zm0 7c3-3 5-3 7 0s4 3 6 0 4-3 7 0v3c-3-3-5-3-7 0s-4 3-6 0-4-3-7 0z',
    tower: 'M11 1h2v4l2 3v5l2 3v6H7v-6l2-3V8l2-3zm-1 16v3h4v-3z',
    flag: 'M5 2h2v2h12l-3 4 3 4H7v10H5z',
    taxi: 'M9 3h6v2h1a2 2 0 0 1 2 1.500L20 11l1 1v6h-3v2h-3v-2H9v2H6v-2H3v-6l1-1 2-4.500A2 2 0 0 1 8 5h1zM7 10.500h10L15.600 7H8.400z',
    dosa: 'M2 15c4 5 16 5 20 0l-1-2C17 8 7 8 3 13zm4-6c2-1.500 4-2 6-2s4 .500 6 2l2-3c-5-4-11-4-16 0z',
    coin: 'M12 2a10 10 0 1 0 .01 0zm-3 5h6v2h-1.700c.400.400.600 1 .700 1.500h1v1.800h-1c-.400 1.700-1.700 2.700-3.400 2.900L14 19h-2.700L8.500 15.500V13.600h1.200c1 0 1.700-.500 2-1.300H8.900v-1.800h2.700c-.300-.900-1-1.300-2-1.300H9z',
    up: 'M12 4l8 9h-5v7H9v-7H4z',
    down: 'M12 20l-8-9h5V4h6v7h5z',
    run: 'M14 2a2 2 0 1 0 .01 0zM9 8l4-1 3 2 1 3h3v2h-4.500L14 11.500l-1.500 3 3 3-1 5h-2.300l.800-4-3.500-3-1.500 3.500H3v-2h3.500L9 10l-2 .600V14H5V9.500z',
    swap: 'M7 4l-4 4 4 4V9h9V7H7zm10 8v3H8v2h9v3l4-4z',
    horn: 'M3 9v6h4l8 5V4L7 9zm14-1c2 1 2 7 0 8zm2-3c4 3 4 11 0 14z',
    stop: 'M6 6h12v12H6z',
    gift: 'M3 8h18v4H3zm1 5h7v8H4zm9 0h7v8h-7zM12 8C9 8 6 6 7.500 4S12 5 12 8c0-3 3-6 4.500-4S15 8 12 8z',
    close: 'M5 7l2-2 5 5 5-5 2 2-5 5 5 5-2 2-5-5-5 5-2-2 5-5z',
    chai: 'M4 6h13v2h3a2 2 0 0 1 2 2v2a4 4 0 0 1-4 4h-1.500A6 6 0 0 1 11 20H10a6 6 0 0 1-6-6zm13 4v4h1a2 2 0 0 0 2-2v-2zM8 1h1.500v3H8zm4 0h1.500v3H12z'
  };
  const ic4 = n => `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${IC4[n] || SHAPES[n] || IC4.star}"/></svg>`;
  let ng = null,
    U4 = {},
    keys4 = matchMedia('(pointer:fine)').matches;
  const btn4 = (cls, ic, txt, f, c) => {
    const b = el('button', {
      className: cls,
      innerHTML: (ic ? ic4(ic) : '') + (txt ? `<span>${txt}</span>` : ''),
      attr: { type: 'button', 'aria-label': txt || ic }
    });
    if (c) b.style.setProperty('--c', c);
    b.onclick = e => {
      e.stopPropagation();
      sfx.start();
      sfx.click();
      f(b);
    };
    return b;
  };
  function makeScreen() {
    if (ng) {
      ng.hidden = false;
      return;
    }
    const D = (c, ...k) => el('div', { className: c }, ...k);
    ng = D('ng');
    U4 = {
      pad: D('n-pad'),
      map: el('canvas', { className: 'n-mapc', width: 260, height: 260 }),
      place: D('n-place'),
      money: D('n-money'),
      stars: D('n-stars'),
      clock: D('n-clock'),
      job: D('n-job'),
      prompt: D('n-prompt'),
      speed: D('n-speed'),
      bar: D('n-bar'),
      pops: D('n-pops'),
      banner: D('n-banner'),
      talk: D('n-talk'),
      mark: D('n-mark'),
      cross: D('n-cross'),
      touch: D('n-touch'),
      phone: D('n-phone'),
      big: D('n-big'),
      ask: D('n-ask'),
      fade: D('n-fade'),
      hint: D('n-hint'),
      bubs: D('n-bubs'),
      huge: D('n-huge'),
      radio: D('n-radio'),
      hold: D('n-hold'),
      snap: D('n-snap')
    };
    const mapbox = D('n-map', U4.map, D('n-mapring'));
    mapbox.onclick = () => bigMap4(1);
    U4.mapbox = mapbox;
    const right = D('n-right', U4.money, U4.stars, U4.clock);
    const tools = D(
      'n-tools',
      btn4('n-dot', 'phone', '', () => phone4(1)),
      btn4('n-dot', 'map', '', () => bigMap4(1)),
      (U4.camb = btn4('n-dot', 'cam', '', () => {
        G.cam.fpv = G.cam.fpv ? 0 : 1;
        tell4(G.cam.fpv ? 'Through your own eyes' : 'Camera behind you');
      }))
    );
    U4.tools = tools;
    ng.append(
      U4.pad,
      U4.cross,
      U4.bubs,
      U4.mark,
      mapbox,
      U4.place,
      right,
      tools,
      U4.job,
      U4.radio,
      U4.speed,
      U4.bar,
      U4.prompt,
      U4.hint,
      U4.pops,
      U4.hold,
      U4.banner,
      U4.huge,
      U4.touch,
      U4.snap,
      U4.talk,
      U4.phone,
      U4.big,
      U4.fade,
      U4.ask
    );
    document.body.append(ng);
    for (const k of ['talk', 'phone', 'big', 'ask', 'job', 'prompt', 'speed', 'bar', 'mark', 'hold', 'snap', 'radio', 'place'])
      U4[k].hidden = true;
    U4.prompt.onclick = () => {
      IN.act = 1;
    };
    touch4();
    padInput();
    ng.classList.toggle('n-keys', keys4);
  }
  /* ----- fingers, mouse and keys ----- */
  const PADS = new Map();
  let locked4 = 0,
    noLock = 0,
    wasLock = 0;
  const LOOKK = 0.0042;
  function padInput() {
    const P = U4.pad;
    P.oncontextmenu = e => e.preventDefault();
    const mouseUse = (e, v) => {
      if (e.button == 2) IN.use2 = v;
      else if (e.button == 0) IN.use = v;
    };
    P.addEventListener('pointerdown', e => {
      e.preventDefault();
      sfx.start();
      canvas.focus({ preventScroll: true });
      if (G.shot && !G.shot.hard) {
        G.shot.t = 1e3;
        return;
      }
      if (e.pointerType == 'mouse') {
        if (keys4 && !document.pointerLockElement && !noLock) {
          try {
            const q = P.requestPointerLock();
            if (q && q.catch)
              q.catch(() => {
                noLock = wasLock ? 0 : 1;
              });
          } catch (x) {
            noLock = wasLock ? 0 : 1;
          }
        }
        if (document.pointerLockElement == P || e.button == 2) mouseUse(e, 1);
      }
      try {
        P.setPointerCapture(e.pointerId);
      } catch (x) {}
      const left = e.pointerType != 'mouse' && e.clientX < vw * 0.44 && ![...PADS.values()].some(q => q.k == 'move');
      PADS.set(e.pointerId, {
        k: left ? 'move' : 'look',
        x: e.clientX,
        y: e.clientY,
        ox: e.clientX,
        oy: e.clientY,
        t: performance.now(),
        far: 0,
        m: e.pointerType == 'mouse'
      });
      if (left) {
        U4.joy.hidden = false;
        U4.joy.style.left = e.clientX + 'px';
        U4.joy.style.top = e.clientY + 'px';
        U4.nub.style.transform = '';
      }
    });
    P.addEventListener('pointermove', e => {
      if (document.pointerLockElement == P) {
        if (abs(e.movementX) > 340 || abs(e.movementY) > 340) return;
        IN.lx += e.movementX * LOOKK * 0.62;
        IN.ly += e.movementY * LOOKK * 0.5;
        return;
      }
      /* some browsers send one wild jump now and then */ const q = PADS.get(e.pointerId);
      if (!q) return;
      const dx = e.clientX - q.x,
        dy = e.clientY - q.y;
      q.x = e.clientX;
      q.y = e.clientY;
      q.far += abs(dx) + abs(dy);
      if (q.k == 'move') {
        let x = (q.x - q.ox) / 52,
          y = (q.y - q.oy) / 52;
        const l = hypot(x, y);
        if (l > 1) {
          x /= l;
          y /= l;
        }
        if (l > 1.5) {
          q.ox += (q.x - q.ox) * 0.08;
          q.oy += (q.y - q.oy) * 0.08;
        }
        IN.tx = abs(x) < 0.12 ? 0 : x;
        IN.ty = abs(y) < 0.12 ? 0 : -y;
        U4.nub.style.transform = `translate(${x * 40}px,${y * 40}px)`;
      } else {
        const k = q.m ? 1 : 1.5;
        IN.lx += dx * LOOKK * k;
        IN.ly += dy * LOOKK * k * 0.8;
      }
    });
    const up = e => {
      const q = PADS.get(e.pointerId);
      PADS.delete(e.pointerId);
      if (e.pointerType == 'mouse') {
        mouseUse(e, 0);
      }
      if (!q) return;
      if (q.k == 'move') {
        IN.tx = IN.ty = 0;
        U4.joy.hidden = true;
      } else if (q.far < 9 && performance.now() - q.t < 320 && document.pointerLockElement != P && e.button != 2) {
        if (G.build) {
          IN.use = 1;
          setTimeout(() => (IN.use = 0), 60);
        } else if (keys4 && !G.v) tapWorld();
      }
    };
    P.addEventListener('pointerup', up);
    P.addEventListener('pointercancel', up);
    document.addEventListener('pointerlockerror', () => {
      noLock = wasLock ? 0 : 1;
    });
    document.addEventListener('pointerlockchange', () => {
      if (document.pointerLockElement == P) wasLock = 1;
    });
    P.addEventListener(
      'wheel',
      e => {
        e.preventDefault();
        if (G.build) {
          const n = BB.hot.length,
            i = BB.hot.indexOf(BB.b);
          BB.b = BB.hot[(i + (e.deltaY > 0 ? 1 : -1) + n) % n];
          BB.stamp = null;
          hot4();
        } else G.cam.zoom = clamp(G.cam.zoom * Math.exp(clamp(e.deltaY, -90, 90) * 0.0016), 0.6, 2.6);
      },
      { passive: false }
    );
    addEventListener(
      'keydown',
      e => {
        if (!ride || ride.k != 'nagar' || !ride.ready) return;
        if (/INPUT|TEXTAREA/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
        const k = e.key.toLowerCase();
        e.stopImmediatePropagation();
        if (
          [' ', 'tab', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'enter', "'", '/'].includes(k) &&
          !(k == 'enter' && e.target.tagName == 'BUTTON')
        )
          e.preventDefault();
        if (e.repeat) return;
        IN.key[k] = 1;
        IN.touch = 0;
        sfx.start();
        key4(k);
      },
      true
    );
    addEventListener(
      'keyup',
      e => {
        const k = e.key.toLowerCase();
        IN.key[k] = 0;
        if (!ride || ride.k != 'nagar') return;
        if (k.length == 1) IN.key[k.toUpperCase()] = 0;
        e.stopImmediatePropagation();
        if (k == 'z') IN.use = 0;
        if (k == 'x') IN.use2 = 0;
        if (k == ' ' || k == 'enter') {
        }
      },
      true
    );
    addEventListener('blur', () => {
      IN.key = {};
      IN.use = IN.use2 = 0;
    });
  }
  const tapWorld = () => {
    if (G.hot && G.hot.d < 4) IN.act = 1;
  };
  function key4(k) {
    if (!U4.ask.hidden) {
      if (k == 'escape') U4.ask.lastChild.lastChild.click();
      return;
    }
    if (!U4.talk.hidden) {
      if (k == ' ' || k == 'e' || k == 'enter' || k == 'escape' || k == 'f') talkOn();
      return;
    }
    if (!U4.big.hidden) {
      if (k == 'escape' || k == 'm') bigMap4(0);
      return;
    }
    if (!U4.phone.hidden) {
      if (k == 'escape' || k == 'p' || k == 'tab') phone4(0);
      return;
    }
    if (G.shot) {
      if (k == 'escape' || k == ' ' || k == 'enter') G.shot.t = 1e3;
      return;
    }
    if (G.photo) {
      if (k == 'escape') photo4(0);
      if (k == ' ' || k == 'enter') snapNow();
      return;
    }
    if (k == ' ') {
      IN.jumpHit = 1;
      if (G.v && CARS[G.v.n].k == 'mount') {
      }
    }
    if (k == 'e' || k == 'f' || k == 'enter') IN.act = 1;
    if (k == 'q') {
      if (G.build) BB.r = (BB.r + 3) & 3;
      else pulse4();
    }
    if (k == 'g') throwHook();
    if (k == 'h') {
      IN.horn = 1;
      if (!G.v) {
        G.p.wave = 1.6;
        sfx.hello();
      }
    }
    if (k == 'c' || k == 'v') {
      if (G.rail && G.rail.k == 'train') G.rail.out = !G.rail.out;
      else G.cam.fpv = G.cam.fpv ? 0 : 1;
    }
    if (k == 'm') bigMap4(1);
    if (k == 'p' || k == 'tab') phone4(1);
    if (k == 'escape') {
      if (document.pointerLockElement) return document.exitPointerLock();
      if (G.build) return build4(0);
      phone4(1, 'set');
    }
    if (k == 'b') build4(!G.build);
    if (k == 'r') {
      if (G.build) BB.r = (BB.r + 1) & 3;
      else nextRadio();
    }
    if (k == 't') {
      if (G.build) {
        BB.sh = (BB.sh + 1) % SHP.length;
        hot4();
      } else fareJob();
    }
    if (k == 'j') rocket4();
    if (k == 'k') photo4(1);
    if (k == 'l') {
      G.dance = G.dance ? 0 : 1;
    }
    if (k == 'z') IN.use = 1;
    if (k == 'x') IN.use2 = 1;
    if (k == 'o' && G.v) {
      G.v.pitch = G.v.roll = 0;
      G.v.y += 1.5;
      G.v.ground = 0;
      G.v.vy = 2;
    }
    if (/^[1-9]$/.test(k) && (G.build || !G.v)) {
      if (!G.build) build4(1);
      BB.b = BB.hot[+k - 1];
      BB.stamp = null;
      hot4();
    }
    if (k == 'backspace' && G.v) leave4();
  }
  const held4 = {};
  function readInput(dt) {
    const K = IN.key,
      U1 = U4.phone.hidden && U4.big.hidden && U4.talk.hidden && U4.ask.hidden && !G.busy ? 1 : 0;
    let x = (K.d || K.arrowright ? 1 : 0) - (K.a || K.arrowleft ? 1 : 0) + IN.tx,
      y = (K.w || K.arrowup ? 1 : 0) - (K.s || K.arrowdown ? 1 : 0) + IN.ty;
    IN.run = K.shift || held4.run || (abs(IN.tx) + abs(IN.ty) > 0.1 && hypot(IN.tx, IN.ty) > 0.97 && !G.v) ? 1 : 0;
    IN.jump = K[' '] || held4.jump ? 1 : 0;
    IN.sink = ((K.x || K.z) && !G.build) || held4.sink ? 1 : 0;
    IN.drift = held4.drift ? 1 : 0;
    IN.nitro = held4.nitro ? 1 : 0;
    if (held4.gas) y = max(y, 1);
    if (held4.brake) y = min(y, -1);
    const gp = navigator.getGamepads && [...navigator.getGamepads()].find(g => g && g.connected && g.axes.length > 3);
    if (gp) {
      const a = gp.axes,
        b = gp.buttons,
        dz = v => (abs(v) < 0.16 ? 0 : v);
      x += dz(a[0]);
      y -= dz(a[1]);
      IN.lx += dz(a[2]) * dt * 2.6;
      IN.ly += dz(a[3]) * dt * 1.8;
      if (G.v) {
        y += (b[7] ? b[7].value : 0) - (b[6] ? b[6].value : 0);
      }
      const hit = i => {
        const v = b[i] && b[i].pressed,
          o = held4['g' + i];
        held4['g' + i] = v;
        return v && !o;
      };
      if (b[0].pressed) IN.jump = 1;
      if (hit(0)) IN.jumpHit = 1;
      if (hit(2) || hit(3)) IN.act = 1;
      if (b[1].pressed) {
        IN.drift = 1;
        IN.sink = 1;
      }
      if (hit(5)) G.v ? 0 : throwHook();
      if (b[5].pressed && G.v) IN.nitro = 1;
      if (hit(4)) pulse4();
      if (b[10] && b[10].pressed) IN.run = 1;
      if (hit(8)) bigMap4(1);
      if (hit(9)) phone4(1);
      if (hit(12)) nextRadio();
    }
    IN.x = clamp(x, -1, 1) * U1;
    IN.y = clamp(y, -1, 1) * U1;
    if (!U1) {
      IN.jump = IN.jumpHit = IN.act = IN.run = IN.nitro = 0;
      IN.use = IN.use2 = 0;
    }
  }
  /* buttons for fingers */
  function touch4() {
    const T = U4.touch,
      B1 = (id, ic, txt, c) => {
        const b = el('button', {
          className: 'n-tb ' + id,
          innerHTML: ic4(ic) + `<span>${txt}</span>`,
          attr: { type: 'button', 'aria-label': txt }
        });
        b.style.setProperty('--c', c);
        b.oncontextmenu = e => e.preventDefault();
        return b;
      },
      hold = (b, k, f) => {
        b.onpointerdown = e => {
          e.preventDefault();
          e.stopPropagation();
          sfx.start();
          try {
            b.setPointerCapture(e.pointerId);
          } catch (x) {}
          held4[k] = 1;
          b.classList.add('on');
          IN.touch = 1;
          if (f) f();
        };
        b.onpointerup = b.onpointercancel = () => {
          held4[k] = 0;
          b.classList.remove('on');
        };
      },
      tap = (b, f) => {
        b.onpointerdown = e => {
          e.preventDefault();
          e.stopPropagation();
          sfx.start();
          b.classList.add('on');
          f();
          setTimeout(() => b.classList.remove('on'), 130);
        };
      };
    const L = (U4.tb = {
      jump: B1('t-jump', 'up', 'Jump', '#ff2e88'),
      act: B1('t-act', 'star', 'Use', '#ffb02a'),
      hook: B1('t-hook', 'rope', 'Rope', '#19b5ff'),
      pulse: B1('t-pulse', 'pulse', 'Pulse', '#8a5bff'),
      build: B1('t-build', 'cube', 'Build', '#2fbf6a'),
      exit: B1('t-exit', 'exit', 'Get out', '#ffb02a'),
      drift: B1('t-drift', 'swap', 'Drift', '#ff2e88'),
      nitro: B1('t-nitro', 'bolt', 'Nitro', '#19b5ff'),
      horn: B1('t-horn', 'horn', 'Horn', '#8a5bff'),
      up: B1('t-up', 'up', 'Up', '#ff2e88'),
      down: B1('t-down', 'down', 'Down', '#8a5bff'),
      put: B1('t-put', 'cube', 'Put', '#2fbf6a'),
      dig: B1('t-dig', 'pick', 'Dig', '#ff7a1f'),
      turn: B1('t-turn', 'swap', 'Turn', '#19b5ff'),
      shape: B1('t-shape', 'cube', 'Shape', '#8a5bff'),
      done: B1('t-done', 'close', 'Done', '#ffb02a')
    });
    hold(L.jump, 'jump', () => (IN.jumpHit = 1));
    tap(L.act, () => (IN.act = 1));
    tap(L.hook, throwHook);
    tap(L.pulse, pulse4);
    tap(L.build, () => build4(1));
    tap(L.exit, () => (IN.act = 1));
    hold(L.drift, 'drift');
    hold(L.nitro, 'nitro');
    tap(L.horn, () => (IN.horn = 1));
    hold(L.up, 'jump');
    hold(L.down, 'sink');
    L.put.onpointerdown = e => {
      e.preventDefault();
      IN.use = 1;
    };
    L.put.onpointerup = L.put.onpointercancel = () => (IN.use = 0);
    L.dig.onpointerdown = e => {
      e.preventDefault();
      IN.use2 = 1;
    };
    L.dig.onpointerup = L.dig.onpointercancel = () => (IN.use2 = 0);
    tap(L.turn, () => (BB.r = (BB.r + 1) & 3));
    tap(L.shape, () => {
      BB.sh = (BB.sh + 1) % SHP.length;
      hot4();
    });
    tap(L.done, () => build4(0));
    U4.nub = el('i');
    U4.joy = el('div', { className: 'n-joy', hidden: true }, U4.nub);
    T.append(U4.joy, el('div', { className: 'n-joyhint', innerHTML: ic4('wheel') }), ...Object.values(L));
  }
  let tbNow = '';
  function touchMode() {
    if (keys4) return;
    const v = G.v,
      S1 = v && CARS[v.n],
      m = G.rail
        ? 'exit'
        : G.build
          ? 'put dig turn shape done'
          : !v
            ? 'jump act hook pulse build'
            : S1.k == 'fly' || S1.k == 'plane'
              ? 'up down nitro exit horn pulse'
              : S1.k == 'fin'
                ? 'up down nitro exit'
                : S1.k == 'mount'
                  ? 'jump nitro exit horn pulse'
                  : 'drift nitro exit horn';
    if (m == tbNow) return;
    tbNow = m;
    const A = m.split(' ');
    for (const k in U4.tb) U4.tb[k].hidden = !A.includes(k);
  }

  /* ----- small signs ----- */
  const tell4 = s => {
      U4.hint.textContent = s;
      U4.hint.classList.add('on');
      clearTimeout(tell4.t);
      tell4.t = setTimeout(() => U4.hint.classList.remove('on'), 3000 + s.length * 26);
    },
    hint4 = tell4;
  function mark4() {}
  function pop4(a, b) {
    const d = el('div', { className: 'n-pop' }, el('b', { textContent: a }), el('span', { textContent: b || '' }));
    U4.pops.append(d);
    while (U4.pops.children.length > 4) U4.pops.firstChild.remove();
    setTimeout(() => d.remove(), 2300);
    sfx.tone(880, 1320, 0, 0.12, 0.12, 'triangle', 0.003);
    sfx.tone(1320, 1760, 0.08, 0.14, 0.1, 'triangle', 0.003);
  }
  function banner4(a, b = '', bad = 0, big = 0) {
    const d = U4.banner;
    d.innerHTML = '';
    d.className = 'n-banner' + (bad ? ' bad' : '') + (big ? ' huge' : '');
    d.append(el('b', { textContent: a }), el('span', { textContent: b }));
    void d.offsetWidth;
    d.classList.add('on');
    clearTimeout(banner4.t);
    banner4.t = setTimeout(() => d.classList.remove('on'), big ? 5200 : 2900);
  }
  function big4(s) {
    const d = U4.huge;
    d.textContent = s;
    d.classList.remove('on');
    void d.offsetWidth;
    d.classList.add('on');
  }
  function radio4(S1) {
    const d = U4.radio;
    d.hidden = false;
    d.innerHTML = ic4('radio');
    d.style.setProperty('--c', S1.c);
    d.append(el('b', { textContent: S1.n }), el('span', { textContent: S1.l }));
    d.classList.remove('on');
    void d.offsetWidth;
    d.classList.add('on');
    clearTimeout(radio4.t);
    radio4.t = setTimeout(() => d.classList.remove('on'), 2600);
  }
  const BUB = [];
  function bubble4(q, s, t = 2) {
    const old = BUB.find(b => b.q == q);
    if (old) {
      old.d.textContent = s;
      old.t = t;
      return;
    }
    if (BUB.length > 3) {
      BUB[0].d.remove();
      BUB.shift();
    }
    const d = el('div', { className: 'n-bub', textContent: s });
    U4.bubs.append(d);
    BUB.push({ q, d, t });
  }
  const _pv = new THREE.Vector3();
  function onGlass(x, y, z) {
    _pv.set(x, y, z).project(cam4);
    return { x: ((_pv.x + 1) / 2) * innerWidth, y: ((1 - _pv.y) / 2) * innerHeight, in: _pv.z < 1 };
  }
  function bubStep(dt) {
    for (let i = BUB.length - 1; i >= 0; i--) {
      const b = BUB[i];
      b.t -= dt;
      if (b.t < 0) {
        b.d.remove();
        BUB.splice(i, 1);
        continue;
      }
      const h = b.q.n && CARS[b.q.n] ? CARS[b.q.n].h + 0.5 : 2.25,
        p = onGlass(b.q.x, b.q.y + h, b.q.z),
        far = hypot(b.q.x - cam4.position.x, b.q.z - cam4.position.z);
      b.d.style.opacity = p.in && far < 60 ? min(1, b.t * 3) : 0;
      b.d.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,-100%) scale(${clamp(9 / far, 0.6, 1)})`;
    }
  }
  /* talk: a face, a name, lines that type themselves */
  let talk = null;
  function talk4(who, name, lines, f) {
    talk = { who, name, lines, i: 0, n: 0, f };
    const d = U4.talk;
    d.hidden = false;
    d.innerHTML = '';
    const cv = el('canvas', { width: 240, height: 240 }),
      c = (WHO[who] || [0, '#19e3ff'])[1];
    d.style.setProperty('--c', c);
    face4p(cv, who);
    d.append(
      el('div', { className: 'n-face' }, cv),
      el(
        'div',
        { className: 'n-say' },
        el('b', { textContent: name }),
        (talk.p = el('p')),
        el('i', { innerHTML: keys4 ? '<kbd>Space</kbd>' : 'Tap' })
      )
    );
    d.onclick = talkOn;
    talk.d = d;
    if (document.pointerLockElement) document.exitPointerLock();
    sfx.hello();
  }
  function talkOn() {
    const t = talk;
    if (!t) return;
    if (t.n < t.lines[t.i].length) {
      t.n = 1e4;
      return;
    }
    t.i++;
    t.n = 0;
    sfx.click();
    if (t.i >= t.lines.length) {
      talk = null;
      U4.talk.hidden = true;
      canvas.focus({ preventScroll: true });
      if (t.f) t.f();
    }
  }
  function talkStep(dt) {
    const t = talk;
    if (!t) return;
    const o = floor(t.n);
    t.n += dt * 46;
    const L = t.lines[t.i],
      n = floor(t.n);
    if (o != n && n < L.length && n % 3 == 0)
      sfx.tone(300 + ((t.who.charCodeAt(0) * 7) % 200) + random() * 60, 330, 0, 0.04, 0.05, 'triangle', 0.003);
    t.p.textContent = L.slice(0, n);
  }
  function ask4(s, L) {
    const d = U4.ask;
    d.hidden = false;
    d.innerHTML = '';
    if (document.pointerLockElement) document.exitPointerLock();
    const bx = el('div', { className: 'n-box' }, el('p', { textContent: s })),
      r = el('div');
    L.forEach(([t, f], i) =>
      r.append(
        btn4('n-btn' + (i ? ' two' : ''), '', t, () => {
          d.hidden = true;
          canvas.focus({ preventScroll: true });
          f();
        })
      )
    );
    bx.append(r);
    d.append(bx);
    Object.defineProperty(d, 'lastChild', { get: () => bx, configurable: true });
  }
  function fade4(f) {
    U4.fade.classList.toggle('on', !!f);
    if (f) setTimeout(f, 330);
  }
  /* the mission card */
  function card4() {
    const d = U4.job;
    if (!Q || !Q.S[Q.n] || Q.S[Q.n].k == 'talk' || Q.S[Q.n].k == 'show') {
      d.hidden = true;
      return;
    }
    const s = Q.S[Q.n];
    d.hidden = false;
    d.innerHTML = '';
    d.append(el('b', { textContent: Q.M.t }), el('span', { textContent: (!keys4 && s.tt) || s.txt || '' }), (U4.jobn = el('em')));
    d.onclick = () =>
      ask4('Leave the mission "' + Q.M.t + '"?', [
        ['Stay', () => {}],
        ['Leave it', () => endQ(1)]
      ]);
  }
  /* pictures of people, cars and animals for the phone */
  let picS = null;
  const PICC = {};
  function snap4(n, w, h, o = {}) {
    if (!picS) {
      const S1 = new THREE.Scene(),
        c = new THREE.PerspectiveCamera(28, 1, 0.1, 200),
        m = matOf(
          RIG_V,
          `varying vec3 vW; varying vec3 vN; varying vec4 vC; varying vec3 vP; flat varying vec4 vR; flat varying vec3 vA; flat varying vec3 vB; void main(){ int k=int(vC.a+.5); vec3 a=vC.rgb,n=normalize(vN),v=normalize(cameraPosition-vW); if(k==1||k==8) a*=vA; if(k==2||k==9) a*=vB; float d=max(dot(n,normalize(vec3(.5,.8,.6))),0.),f=pow(1.-max(dot(n,v),0.),3.); vec3 c=a*(vec3(.44,.46,.62)+vec3(1.,.95,.86)*d)+vec3(.35,.5,1.)*f*.35; if(k==3||k==8||k==9||k==4) c=a*1.5+.05; if(k==6) c=vec3(.03,.05,.12)+vec3(.4,.6,.9)*f+.25*pow(max(dot(reflect(-v,n),normalize(vec3(.5,.8,.6))),0.),8.); if(k==10) c=vec3(.5+.5*h21(floor(vP.xy*26.)))*vec3(.6,.9,1.); gl_FragColor=vec4(pow(min(c,1.),vec3(.4545)),1.); }`,
          { def: { HOLO: 1 }, side: THREE.DoubleSide },
          false
        );
      picS = { S1, c, m, rt: null };
    }
    const t = modelOf(n),
      g = new THREE.InstancedBufferGeometry(),
      b = t.base;
    g.index = b.index;
    for (const a in b.attributes) g.attributes[a] = b.attributes[a];
    const A = o.A || rgb8('#ff2e88'),
      B1 = o.B || rgb8('#19e3ff'),
      F = new Float32Array(16);
    F.set([0, 0, 0, o.yaw == null ? 0.7 : o.yaw, 0, 0, 1, o.ph || 0, o.amp || 0, o.pose || 0, 0, 1, 0, 0, 0, 0]);
    const ib = new THREE.InstancedInterleavedBuffer(F, 16),
      kb = new THREE.InstancedInterleavedBuffer(new Uint8Array([...A, 255, ...B1, 255]), 8);
    ['iA', 'iQ', 'iR', 'iT'].forEach((a, i) => g.setAttribute(a, new THREE.InterleavedBufferAttribute(ib, 4, i * 4)));
    g.setAttribute('iC', new THREE.InterleavedBufferAttribute(kb, 4, 0, true));
    g.setAttribute('iD', new THREE.InterleavedBufferAttribute(kb, 4, 4, true));
    g.instanceCount = 1;
    const m = new THREE.Mesh(g, picS.m);
    m.frustumCulled = false;
    picS.S1.add(m);
    const c = picS.c;
    b.computeBoundingBox();
    const bb = b.boundingBox,
      cx1 = 0,
      cy1 = o.cy == null ? (bb.min.y + bb.max.y) / 2 : o.cy,
      r = o.r || max(bb.max.y - bb.min.y, (bb.max.x - bb.min.x) * 0.8, (bb.max.z - bb.min.z) * 0.8) * 0.56;
    c.aspect = w / h;
    c.fov = 28;
    const d = (r / Math.tan((14 * PI) / 180)) * (w < h ? h / w : 1) * (o.k || 1);
    c.position.set(cx1, cy1 + d * (o.el == null ? 0.2 : o.el), d);
    c.lookAt(cx1, cy1, 0);
    c.updateProjectionMatrix();
    const rt = new THREE.WebGLRenderTarget(w * 2, h * 2);
    renderer.setRenderTarget(rt);
    renderer.setClearColor(0, 0);
    renderer.clear();
    renderer.render(picS.S1, c);
    const px = new Uint8Array(w * h * 16);
    renderer.readRenderTargetPixels(rt, 0, 0, w * 2, h * 2, px);
    renderer.setRenderTarget(null);
    rt.dispose();
    picS.S1.remove(m);
    g.dispose();
    const c1 = el('canvas', { width: w * 2, height: h * 2 }),
      g1 = c1.getContext('2d'),
      im = g1.createImageData(w * 2, h * 2);
    for (let y = 0; y < h * 2; y++) im.data.set(px.subarray((h * 2 - 1 - y) * w * 8, (h * 2 - y) * w * 8), y * w * 8);
    g1.putImageData(im, 0, 0);
    return c1;
  }
  const pic4 = (cv, key, f) => {
    const p = PICC[key] || (PICC[key] = f()),
      g = cv.getContext('2d');
    g.imageSmoothingQuality = 'high';
    g.clearRect(0, 0, cv.width, cv.height);
    g.drawImage(p, 0, 0, cv.width, cv.height);
  };
  function face4p(cv, who) {
    const s = STAND.find(s => s.m == who),
      A = s
        ? rgb8(s.A)
        : who == 'static'
          ? rgb8('#3a2f6a')
          : who == 'cop'
            ? rgb8('#22305a')
            : who == 'jugnu'
              ? rgb8('#ffd93a')
              : rgb8('#ff7a1f'),
      B1 = s ? rgb8(s.B) : who == 'static' ? rgb8('#c21f3a') : who == 'jugnu' ? rgb8('#7affff') : rgb8('#19e3ff');
    pic4(cv, 'f' + who, () =>
      snap4(who, 120, 120, who == 'jugnu' ? { A, B: B1, yaw: 0.3, cy: 0.42, r: 0.56 } : { A, B: B1, yaw: 0.32, cy: 1.6, r: 0.52, el: 0.04 })
    );
  }

  /* ----- the chart of the land ----- */
  let chart = null;
  function makeChart() {
    const n = 1024,
      c = (chart = el('canvas', { width: n, height: n })),
      g = c.getContext('2d'),
      im = g.createImageData(n, n),
      d = im.data,
      KC = {
        sand: '#f3d998',
        grass: '#58ad48',
        dry: '#d2b955',
        swamp: '#5f7f46',
        rock: '#8f95a2',
        snow: '#f6faff',
        desert: '#eab268',
        redrock: '#c9683d',
        pave: '#4b3f7e',
        jungle: '#2f9145',
        mustard: '#f4cd2a',
        wheat: '#e0ba62',
        crop: '#7dc046',
        soil: '#9c7048',
        ash: '#5a5560',
        promo: '#eebfb2',
        tar: '#7a7e90',
        park: '#5cb85a',
        dirt: '#b98a58',
        lava: '#ff6a1f',
        pine: '#448a50'
      },
      T = {};
    for (const k in KC) {
      const q = new THREE.Color(KC[k]);
      T[GR[k]] = [q.r * 255, q.g * 255, q.b * 255];
    }
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const k = j * 2 * N + i * 2,
          h = H4[k],
          q = (j * n + i) * 4;
        if (h < -0.5) {
          const s = clamp(-h / 26, 0, 1);
          d[q] = lerp(48, 18, s);
          d[q + 1] = lerp(170, 62, s);
          d[q + 2] = lerp(214, 138, s);
        } else {
          const c1 = T[INFO[k * 4 + 2]] || T[GR.sand],
            s = clamp(1 + (H4[k] - H4[min(k + 2 * N + 2, N * N - 1)]) * 0.05, 0.66, 1.34);
          d[q] = c1[0] * s;
          d[q + 1] = c1[1] * s;
          d[q + 2] = c1[2] * s;
        }
        d[q + 3] = 255;
      }
    g.putImageData(im, 0, 0);
    g.lineCap = g.lineJoin = 'round';
    const X = v => (v + HM) / 8;
    for (let j = 0; j < PLAN.length; j++)
      for (let i = 0; i < 14; i++) {
        const t = blockAt(i, j);
        g.fillStyle =
          {
            P: '#57b858',
            S: '#4fae5f',
            Q: '#c65ab0',
            W: '#7d62ff',
            '.': blockAt(i - 1, j) == 'W' || blockAt(i, j - 1) == 'W' || blockAt(i - 1, j - 1) == 'W' ? '#7d62ff' : '#4fae5f',
            L: '#7a3f7a',
            R: '#6b4a86',
            I: '#5a5f86',
            G: '#ff7a1f',
            U: '#12b8d4',
            M: '#4b4aa0',
            H: '#d96aa8'
          }[t] || (hash2(i, j) < 0.5 ? '#53459a' : '#4a3d86');
        g.fillRect(X(AX[i]), X(SZ[j]), 15.2, 15.2);
      }
    for (const [w, f] of [
      [1.3, 0],
      [0, 1]
    ])
      for (const e of EDGE) {
        g.strokeStyle = f ? (e.k == 2 ? '#ffc53d' : e.k == 4 ? '#c79a66' : '#fbf7ff') : '#1a1640';
        g.lineWidth = (e.city || e.strand ? (e.hw > 9 ? 2.2 : 1.5) : e.k == 2 ? 3 : 2) + w * (e.city ? 0.3 : 1);
        if (!f && e.city) continue;
        g.beginPath();
        e.P.forEach((p, i) => (i ? g.lineTo(X(p[0]), X(p[1])) : g.moveTo(X(p[0]), X(p[1]))));
        g.stroke();
      }
    g.strokeStyle = '#19e3ff';
    g.lineWidth = 1.2;
    g.setLineDash([3, 2]);
    g.beginPath();
    ML.P.forEach((p, i) => (i ? g.lineTo(X(p[0]), X(p[1])) : g.moveTo(X(p[0]), X(p[1]))));
    g.stroke();
  }
  /* icons that both maps show */
  const MARKS = [];
  function marks4() {
    MARKS.length = 0;
    const st = storyNext();
    if (st && !Q) {
      const a = st.at();
      MARKS.push({ x: a[0], z: a[1], i: 'star', c: '#ffd93a', n: st.t, f: () => startQ(missionOf(st)), big: 1, m: st });
    }
    MARKS.push(
      { x: HERE.garage[0], z: HERE.garage[1], i: 'car', c: '#ff7a1f', n: 'Garage' },
      { x: HERE.lab[0], z: HERE.lab[1], i: 'lab', c: '#19e3ff', n: 'Upgrade Lab' }
    );
    if (!Q)
      for (const r of RACES) {
        const n = NODE[r.L()[0]];
        MARKS.push({ x: n.x, z: n.z, i: 'flag', c: r.c, n: 'Race: ' + r.t, race: r });
      }
    TOWERS4.forEach(([n, x, z], i) => {
      if (!SV.towers.includes(i)) MARKS.push({ x, z, i: 'tower', c: '#ff5a7a', n, tw: i });
    });
  }
  let GPS = { at: null, L: [], t: 0 };
  function gpsStep(dt) {
    const s = Q && !Q.bad && Q.S[Q.n],
      a = s && STEP[s.k].at ? STEP[s.k].at(s) : null,
      t =
        a ||
        G.way ||
        (() => {
          const m = MARKS.find(m => m.big);
          return m && !Q ? [m.x, m.z] : null;
        })();
    GPS.at = t;
    GPS.col = a ? '#ffd93a' : G.way ? '#ff4fd8' : '#ffd93a';
    if (G.way && !a && hypot(G.p.x - G.way[0], G.p.z - G.way[1]) < 14) {
      G.way = null;
      tell4('You are there.');
    }
    if ((GPS.t -= dt) < 0) {
      GPS.t = 1.1;
      GPS.L = [];
      if (t && hypot(t[0] - G.p.x, t[1] - G.p.z) > 60) {
        const na = nearNode(G.p.x, G.p.z),
          nb = nearNode(t[0], t[1]),
          R1 = route(na, nb);
        if (R1) {
          const L = [[G.p.x, G.p.z]];
          for (const [e, d] of R1) {
            const q = d > 0 ? e.P : [...e.P].reverse();
            for (const p of q) L.push([p[0], p[1], p[2]]);
          }
          L.push([t[0], t[1]]);
          if (L.length > 3) {
            let b = 1,
              bd = 1e9;
            for (let i = 1; i < min(L.length, 40); i++) {
              const q = hypot(L[i][0] - G.p.x, L[i][1] - G.p.z);
              if (q < bd) {
                bd = q;
                b = i;
              }
            }
            L.splice(1, b - 1);
          }
          GPS.L = L;
        }
      }
    }
    if (GPS.L.length > 2 && G.v && !CARS[G.v.n].air) {
      let left = 90;
      for (let i = 1; i < GPS.L.length - 1 && left > 0; i++) {
        const a1 = GPS.L[i],
          b = GPS.L[i + 1];
        if (a1[2] == null || b[2] == null) break;
        const l = hypot(b[0] - a1[0], b[1] - a1[1]),
          yaw = atan2(b[0] - a1[0], b[1] - a1[1]);
        for (let q = 0; q < l && left > 0; q += 9) {
          const x = lerp(a1[0], b[0], q / l),
            z = lerp(a1[1], b[1], q / l);
          left -= 9;
          if (hypot(x - G.p.x, z - G.p.z) < 7) continue;
          FLT.put(x, lerp(a1[2], b[2], q / l) + 0.12, z, yaw + PI, 1.1, 4.4, 5, 1, 0.8, 0.15, 0.75 * min(1, left / 40));
        }
      }
    }
  }
  let mapT = 0;
  function smallMap() {
    if ((mapT ^= 1)) return;
    const c = U4.map,
      g = c.getContext('2d'),
      w = c.width,
      p = G.p,
      v = G.v,
      sp = v ? hypot(v.vx, v.vz) : 0,
      k = (v ? (CARS[v.n].air ? 0.3 : 0.62) : 0.86) / (1 + sp * 0.009),
      yaw = G.rail ? p.yaw : G.cam.yaw,
      cy1 = w * (v ? 0.66 : 0.56),
      a0 = yaw - PI,
      R1 = w / k,
      r = R1 / 8,
      mx = (p.x + HM) / 8,
      my = (p.z + HM) / 8; // k: dots for one metre
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = '#123e8a';
    g.fillRect(0, 0, w, w);
    g.translate(w / 2, cy1);
    g.rotate(a0);
    g.scale(k, k);
    g.drawImage(chart, mx - r, my - r, r * 2, r * 2, -R1, -R1, R1 * 2, R1 * 2);
    g.lineCap = g.lineJoin = 'round';
    for (const pass of [0, 1])
      for (const e of EDGE) {
        const m = e.P[e.P.length >> 1];
        if (hypot(m[0] - p.x, m[1] - p.z) > e.len / 2 + R1) continue;
        g.strokeStyle = pass ? (e.k == 2 ? '#ffc53d' : e.k == 4 ? '#c79a66' : e.sky ? '#b9a6ff' : '#f4f1ff') : '#201a4a';
        g.lineWidth = e.hw * 1.7 + (pass ? 0 : 6);
        g.beginPath();
        e.P.forEach((q, i) => (i ? g.lineTo(q[0] - p.x, q[1] - p.z) : g.moveTo(q[0] - p.x, q[1] - p.z)));
        g.stroke();
      }
    if (GPS.L.length > 1) {
      g.strokeStyle = GPS.col;
      g.lineWidth = 11;
      g.beginPath();
      GPS.L.forEach((q, i) => (i ? g.lineTo(q[0] - p.x, q[1] - p.z) : g.moveTo(0, 0)));
      g.stroke();
    }
    for (const q of COPS) {
      g.fillStyle = '#2a8cff';
      g.beginPath();
      g.arc(q.x - p.x, q.z - p.z, 13, 0, 7);
      g.fill();
    }
    g.setTransform(1, 0, 0, 1, 0, 0);
    const put = (x, z, ic, col1, s, edge) => {
      const dx = x - p.x,
        dz = z - p.z,
        u = (dx * cos(a0) - dz * sin(a0)) * k,
        q = (dx * sin(a0) + dz * cos(a0)) * k,
        m = 22;
      let X1 = w / 2 + u,
        Y1 = cy1 + q;
      if (X1 < m || X1 > w - m || Y1 < m || Y1 > w - m) {
        if (!edge) return;
        const f = min((w / 2 - m) / (abs(u) || 1), (q < 0 ? cy1 - m : w - m - cy1) / (abs(q) || 1));
        X1 = w / 2 + u * f;
        Y1 = cy1 + q * f;
      }
      dotIcon(g, X1, Y1, ic, col1, s);
    };
    for (const m of MARKS) put(m.x, m.z, m.i, m.c, m.big ? 16 : 13, m.big && !Q);
    if (GPS.at) put(GPS.at[0], GPS.at[1], G.way && !Q ? 'flag' : 'star', GPS.col, 16, 1);
    g.translate(w / 2, cy1);
    g.rotate(yaw - (v ? v.yaw : p.yaw));
    g.fillStyle = '#fff';
    g.strokeStyle = '#ff2e88';
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(0, -17);
    g.lineTo(12, 13);
    g.lineTo(0, 6);
    g.lineTo(-12, 13);
    g.closePath();
    g.stroke();
    g.fill();
  }
  const PIC2 = {};
  function dotIcon(g, x, y, n, c, s) {
    g.save();
    g.translate(x, y);
    g.fillStyle = '#120f33';
    g.beginPath();
    g.arc(0, 0, s + 2.5, 0, 7);
    g.fill();
    g.fillStyle = c;
    g.beginPath();
    g.arc(0, 0, s, 0, 7);
    g.fill();
    g.fillStyle = '#120f33';
    const k = s / 16;
    g.scale(k * 1.15, k * 1.15);
    g.translate(-12, -12);
    g.fill(PIC2[n] || (PIC2[n] = new Path2D(IC4[n] || IC4.star)), 'evenodd');
    g.restore();
  }
  /* the big map: drag, pinch, tap */
  const BM = { x: 0, z: 0, k: 0.16, on: 0, sel: null };
  function bigMap4(on, travel) {
    const d = U4.big;
    if (!on) {
      d.hidden = true;
      BM.on = 0;
      canvas.focus({ preventScroll: true });
      return;
    }
    if (document.pointerLockElement) document.exitPointerLock();
    BM.on = 1;
    d.hidden = false;
    BM.x = G.p.x;
    BM.z = G.p.z;
    BM.k = max(innerWidth, innerHeight) / 3400;
    BM.sel = null;
    if (!BM.c) {
      BM.c = el('canvas');
      BM.info = el('div', { className: 'n-minfo' });
      d.append(
        BM.c,
        el(
          'div',
          { className: 'n-mtop' },
          el('b', { textContent: 'Neon Nagar' }),
          el('span', { textContent: 'Tap a place to travel there or to set the route' })
        ),
        BM.info,
        btn4('n-dot n-x', 'close', '', () => bigMap4(0))
      );
      const F = new Map();
      let far = 0,
        d0 = 0;
      const c = BM.c;
      c.onpointerdown = e => {
        c.setPointerCapture(e.pointerId);
        F.set(e.pointerId, [e.clientX, e.clientY]);
        far = F.size > 1 ? 99 : 0;
        d0 = 0;
      };
      c.onpointermove = e => {
        const q = F.get(e.pointerId);
        if (!q) return;
        const dx = e.clientX - q[0],
          dy = e.clientY - q[1];
        F.set(e.pointerId, [e.clientX, e.clientY]);
        far += abs(dx) + abs(dy);
        if (F.size > 1) {
          const [a, b] = [...F.values()],
            l = hypot(a[0] - b[0], a[1] - b[1]);
          if (d0) BM.k = clamp((BM.k * l) / d0, 0.07, 1.2);
          d0 = l;
        }
        BM.x -= dx / BM.k / F.size;
        BM.z -= dy / BM.k / F.size;
        drawBig();
      };
      c.onpointerup = c.onpointercancel = e => {
        F.delete(e.pointerId);
        d0 = 0;
        if (far < 9 && e.type == 'pointerup') pickBig(e.clientX, e.clientY);
      };
      c.addEventListener(
        'wheel',
        e => {
          e.preventDefault();
          const o = BM.k,
            wx = BM.x + (e.clientX - innerWidth / 2) / o,
            wz = BM.z + (e.clientY - innerHeight / 2) / o;
          BM.k = clamp(o * Math.exp(-clamp(e.deltaY, -90, 90) * 0.002), 0.07, 1.2);
          BM.x = wx - (e.clientX - innerWidth / 2) / BM.k;
          BM.z = wz - (e.clientY - innerHeight / 2) / BM.k;
          drawBig();
        },
        { passive: false }
      );
    }
    BM.info.hidden = true;
    drawBig();
  }
  const bigL = () => [
    ...PLACES.map(p => ({ x: p[1], z: p[2], n: p[0], i: p[3], c: p[4], place: 1 })),
    ...MARKS,
    ...TOWERS4.map((t, i) => (SV.towers.includes(i) ? { x: t[1], z: t[2], n: t[0], i: 'tower', c: '#3dff9e' } : null)).filter(Boolean),
    { x: 196, z: -1650, n: 'Roller coaster', i: 'wheel', c: '#ff7ab8' },
    { x: 330, z: -1378, n: 'Drop tower', i: 'up', c: '#ff7ab8' }
  ];
  function drawBig() {
    const c = BM.c,
      q = min(2, devicePixelRatio || 1),
      w = innerWidth,
      h = innerHeight;
    if (c.width != round(w * q) || c.height != round(h * q)) {
      c.width = round(w * q);
      c.height = round(h * q);
    }
    BM.x = clamp(BM.x, -HM, HM);
    BM.z = clamp(BM.z, -HM, HM);
    const g = c.getContext('2d'),
      k = BM.k,
      X = x => (x - BM.x) * k + w / 2,
      Y = z => (z - BM.z) * k + h / 2;
    g.setTransform(q, 0, 0, q, 0, 0);
    g.fillStyle = '#123e8a';
    g.fillRect(0, 0, w, h);
    g.imageSmoothingQuality = 'high';
    g.drawImage(chart, X(-HM), Y(-HM), M * k, M * k);
    for (let i = 0; i < 4; i++) {
      const l = HM * k + 1,
        f = 380 * k;
      g.save();
      g.translate(X(0), Y(0));
      g.rotate((i * PI) / 2);
      const s4 = g.createLinearGradient(-l, 0, f - l, 0);
      s4.addColorStop(0, '#123e8a');
      s4.addColorStop(1, '#123e8a00');
      g.fillStyle = s4;
      g.fillRect(-l, -l, f, l * 2);
      g.restore();
    }
    g.lineCap = g.lineJoin = 'round';
    if (k > 0.2)
      for (const pass of [0, 1])
        for (const e of EDGE) {
          g.strokeStyle = pass ? (e.k == 2 ? '#ffc53d' : e.k == 4 ? '#c79a66' : '#f8f5ff') : '#201a4a';
          g.lineWidth = max(1.2, e.hw * 1.5 * k) + (pass ? 0 : 2.4);
          g.beginPath();
          e.P.forEach((p, i) => (i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1]))));
          g.stroke();
        }
    if (GPS.L.length > 1) {
      g.strokeStyle = GPS.col;
      g.lineWidth = 5;
      g.beginPath();
      GPS.L.forEach((p, i) => (i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1]))));
      g.stroke();
    }
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    for (const m of bigL()) {
      const s = m.place ? 15 : m.big ? 16 : 11;
      if (!m.place && !m.big && k < 0.13) continue;
      dotIcon(g, X(m.x), Y(m.z), m.i, m.c, s);
      if (m.place || k > 0.3 || m.big) {
        g.font = `${m.place ? 700 : 600} ${m.place ? 14 : 12}px "Chakra Petch","Baloo 2",sans-serif`;
        g.lineWidth = 4;
        g.strokeStyle = '#120f33';
        g.strokeText(m.n, X(m.x), Y(m.z) + s + 13);
        g.fillStyle = '#fff';
        g.fillText(m.n, X(m.x), Y(m.z) + s + 13);
      }
    }
    if (G.way) dotIcon(g, X(G.way[0]), Y(G.way[1]), 'flag', '#ff4fd8', 14);
    g.save();
    g.translate(X(G.p.x), Y(G.p.z));
    g.rotate(PI - G.p.yaw);
    g.fillStyle = '#fff';
    g.strokeStyle = '#ff2e88';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(0, -14);
    g.lineTo(10, 11);
    g.lineTo(0, 5);
    g.lineTo(-10, 11);
    g.closePath();
    g.stroke();
    g.fill();
    g.restore();
  }
  function pickBig(px, py) {
    const x = BM.x + (px - innerWidth / 2) / BM.k,
      z = BM.z + (py - innerHeight / 2) / BM.k;
    let b = null,
      d = 24 / BM.k;
    for (const m of bigL()) {
      if (!m.place && !m.big && BM.k < 0.13) continue;
      const q = hypot(m.x - x, m.z - z) - (m.big ? 4 / BM.k : 0);
      if (q < d) {
        d = q;
        b = m;
      }
    }
    const I = BM.info;
    I.hidden = false;
    I.innerHTML = '';
    const t = b || { x, z, n: 'This spot' };
    I.append(
      el('b', { textContent: t.n }),
      el('span', { textContent: round(hypot(t.x - G.p.x, t.z - G.p.z) / 100) / 10 + ' km away' }),
      btn4('n-btn', 'flag', 'Show the way', () => {
        G.way = [t.x, t.z];
        GPS.t = 0;
        bigMap4(0);
      })
    );
    if (b || hS(x, z) > 0.5)
      I.append(
        btn4('n-btn two', 'bolt', 'Travel now', () => {
          bigMap4(0);
          travel4(t.x + (b && b.big ? 5 : 0), t.z + (b && !b.place ? 6 : 0), t.n == 'This spot' ? placeAt(x, z) || 'Here you are' : t.n);
        })
      );
  }

  /* ----- the phone ----- */
  const APPS = [
    ['map', 'Map', 'map', '#2f9bff'],
    ['story', 'Story', 'star', '#ffb02a'],
    ['fun', 'Fun', 'wheel', '#ff4fd8'],
    ['garage', 'Garage', 'car', '#ff6a2a'],
    ['lab', 'Lab', 'lab', '#12b8d4'],
    ['craft', 'Craft', 'craft', '#2fae5a'],
    ['radio', 'Radio', 'radio', '#8a5bff'],
    ['album', 'Album', 'album', '#e5484d'],
    ['wear', 'Outfit', 'shirt', '#e85aa0'],
    ['photo', 'Camera', 'cam', '#3f6fe0'],
    ['help', 'Help', 'chai', '#7a8a2f'],
    ['set', 'Settings', 'gear', '#5b6484']
  ];
  function phone4(on, page) {
    const d = U4.phone;
    if (!on) {
      if (d.hidden) return;
      d.hidden = true;
      canvas.focus({ preventScroll: true });
      return;
    }
    if (document.pointerLockElement) document.exitPointerLock();
    d.hidden = false;
    phonePage(page || 'home');
    sfx.tone(520, 780, 0, 0.1, 0.1, 'triangle');
  }
  function phonePage(k) {
    const d = U4.phone;
    d.innerHTML = '';
    const body = el('div', { className: 'n-pbody' }),
      t = APPS.find(a => a[0] == k),
      top = el(
        'div',
        { className: 'n-ptop' },
        k == 'home' ? el('b', { textContent: hour4() }) : btn4('n-back', 'back', '', () => phonePage('home')),
        el('span', { textContent: t ? t[1] : 'Nagar Phone' }),
        el('em', { innerHTML: ic4('coin') + coins() }),
        btn4('n-back', 'close', '', () => phone4(0))
      );
    if (t) d.style.setProperty('--c', t[3]);
    else d.style.setProperty('--c', '#ff2e88');
    d.append(el('div', { className: 'n-studs', innerHTML: '<i></i><i></i><i></i><i></i>' }), el('div', { className: 'n-pbox' }, top, body));
    const row = (pic, a, b, ...btns) => {
        const r = el('div', { className: 'n-row' });
        if (pic) r.append(pic);
        r.append(el('div', { className: 'n-rt' }, el('b', { textContent: a }), el('span', { textContent: b })), ...btns);
        body.append(r);
        return r;
      },
      cvs = (key, f, w = 84, h = 60) => {
        const c = el('canvas', { width: w * 2, height: h * 2 });
        c.style.width = w + 'px';
        c.style.height = h + 'px';
        try {
          pic4(c, key, f);
        } catch (e) {}
        return c;
      },
      chips = (L, now, f) => {
        const r = el('div', { className: 'n-chips' });
        L.forEach((q, i) => {
          const b = btn4('n-chip', '', q[0], () => {
            f(q, i);
            [...r.children].forEach(c => c.setAttribute('aria-pressed', c == b));
          });
          b.setAttribute('aria-pressed', now(q, i));
          r.append(b);
        });
        body.append(r);
        return r;
      },
      swatch = (L, now, f) => {
        const r = el('div', { className: 'n-sw' });
        L.forEach(c => {
          const b = el('button', { attr: { type: 'button', 'aria-label': 'Colour ' + c, 'aria-pressed': now == c } });
          b.style.setProperty('--c', c);
          b.onclick = () => {
            sfx.click();
            f(c);
            [...r.children].forEach(q => q.setAttribute('aria-pressed', q == b));
          };
          r.append(b);
        });
        body.append(r);
      },
      head = s => body.append(el('h4', { textContent: s }));
    if (k == 'home') {
      const g = el('div', { className: 'n-apps' });
      for (const [id, n, i, c] of APPS)
        g.append(
          btn4('n-app', i, n, () => (id == 'map' ? (phone4(0), bigMap4(1)) : id == 'photo' ? (phone4(0), photo4(1)) : phonePage(id)), c)
        );
      body.append(g);
      const n = SV.sparks.length;
      body.append(
        el('div', {
          className: 'n-sparks',
          attr: { 'aria-label': n + ' of 7 Sparks' },
          innerHTML: SPARKN.map(([, , c], i) => `<i style="--c:${c}" class="${SV.sparks.includes(i) ? 'on' : ''}"></i>`).join('')
        }),
        el('p', { className: 'n-note', textContent: n < 7 ? n + ' of 7 Sparks are home' : 'All seven Sparks shine' })
      );
    }
    if (k == 'story') {
      const nx = storyNext();
      for (const m of STORY) {
        const done = SV.done[m.id],
          open = m == nx,
          lock = !done && !open,
          c = el('canvas', { width: 120, height: 120 });
        c.style.width = c.style.height = '60px';
        if (!lock) face4p(c, m.who);
        row(
          c,
          lock ? 'Not yet' : m.t,
          done ? 'Done' : lock ? 'Bring more Sparks home' : WHO[m.who][0] + ' waits for you',
          ...(lock
            ? []
            : [
                btn4('n-btn', '', done ? 'Again' : 'Start', () => {
                  phone4(0);
                  const a = m.at(),
                    go = () => startQ(missionOf(m));
                  if (hypot(a[0] - G.p.x, a[1] - G.p.z) > 60) {
                    travel4(a[0] + 3, a[1] + 3, placeAt(...a));
                    const w = setInterval(() => {
                      if (!G.busy) {
                        clearInterval(w);
                        go();
                      }
                    }, 200);
                  } else go();
                })
              ])
        );
      }
    }
    if (k == 'fun') {
      const go = (x, z, n, f) => () => {
          phone4(0);
          travel4(x, z, n);
          if (f) {
            const w = setInterval(() => {
              if (!G.busy) {
                clearInterval(w);
                f();
              }
            }, 200);
          }
        },
        I = (i, c) => {
          const s = el('i', { className: 'n-ri', innerHTML: ic4(i) });
          s.style.setProperty('--c', c);
          return s;
        };
      head('Rides');
      row(
        I('wheel', '#ff4fd8'),
        'Loopland Express',
        'A roller coaster with a loop',
        btn4(
          'n-btn',
          '',
          'Ride',
          go(205, -1640, 'Loopland', () => boardRail('coaster'))
        )
      );
      row(
        I('swap', '#19e3ff'),
        'Sky train',
        'Drive it round the town',
        btn4(
          'n-btn',
          '',
          'Drive',
          go(ML.stops[0].x, ML.stops[0].z + 14, 'Neon Nagar', () => trainRide())
        )
      );
      row(
        I('sun', '#ffb02a'),
        'Big wheel',
        'On the pier over the sea',
        btn4(
          'n-btn',
          '',
          'Ride',
          go(2404, 150, 'Big wheel pier', () => boardRail('wheel', { w: 0 }))
        )
      );
      row(
        I('up', '#ff5a5a'),
        'Drop tower',
        'Slowly up, quickly down',
        btn4(
          'n-btn',
          '',
          'Ride',
          go(330, -1378, 'Loopland', () => boardRail('drop'))
        )
      );
      row(
        I('star', '#8a5bff'),
        'Merry-go-round',
        'Animals that go up and down',
        btn4(
          'n-btn',
          '',
          'Ride',
          go(150, -1466, 'Loopland', () => boardRail('carou'))
        )
      );
      row(
        I('pearl', '#ff9ac8'),
        'Submarine',
        'Dive to Moti Nagar, the town under the sea',
        btn4(
          'n-btn',
          '',
          'Dive',
          go(MOTI[0] - 96, MOTI[1] + 34, 'Moti Nagar', () => {
            const v = newCar('sub', MOTI[0] - 90, PEARL.y + 7, MOTI[1] + 34, 1.9, { a: '#ff5a2e', b: '#ffd93a' });
            LOOSE.push(v);
            enter4(v);
            G.cam.yaw = 1.9;
          })
        )
      );
      head('Ride an animal');
      for (const [n, x, z, at, say] of [
        ['tiger', -2650, 150, 'Tiger Plains', 'Fast, soft and friendly'],
        ['eleph', -2620, 60, 'Tiger Plains', 'Big feet, big heart'],
        ['rex', DINO[0] - 190, DINO[1] + 30, 'Dino Isle', 'The king of the island'],
        ['raptor', DINO[0] - 210, DINO[1] - 40, 'Dino Isle', 'Small, quick and clever'],
        ['ptera', DINO[0] - 150, DINO[1] + 60, 'Dino Isle', 'Over the volcano on wings'],
        ['eagle', MOMO[0] + 60, MOMO[1] + 90, 'Mount Momo', 'High above the snow'],
        ['dolphin', 2456, 40, 'Coconut Beach', 'Jump out of the waves'],
        ['whale', MOTI[0] + 96, MOTI[1] + 70, 'Moti Nagar', 'Twenty metres of kindness'],
        ['horse', -1080, -1430, 'Mustard Fields', 'Through the yellow fields'],
        ['ostrich', -2560, -60, 'Tiger Plains', 'Long legs, very quick'],
        ['camel', 1700, -2590, 'Camel Canyon', 'Slowly through the red rocks']
      ])
        row(
          cvs('a' + n, () => snap4(n, 84, 60, coat(n))),
          CARS[n].t,
          say,
          btn4(
            'n-btn',
            '',
            'Ride',
            go(x, z, at, () => {
              const p = G.p,
                sea = CARS[n].k == 'fin';
              let v = n == 'whale' && WHALE.v;
              if (!v) {
                const c = (COATS[n] || [['#5a86b8', '#19e3ff']])[0],
                  u = p.x + (sea ? 5 : 3),
                  w = p.z + 2;
                v = newCar(n, u, sea ? -0.8 : floorAt(u, w, p.y + 3, 3), w, G.cam.yaw, { a: c[0], b: c[1] });
                LOOSE.push(v);
              }
              enter4(v);
            })
          )
        );
      head('Jobs');
      row(
        I('taxi', '#ffd22e'),
        'Taxi driver',
        'Bring people where they want to go',
        btn4('n-btn', '', 'Start', () => {
          phone4(0);
          if (!G.v) callCar('taxi');
          setTimeout(() => {
            if (!G.v) {
              const v = LOOSE.find(v => v.own);
              if (v) {
                enter4(v);
              }
            }
            fareJob();
          }, 300);
        })
      );
      row(
        I('dosa', '#ff7a1f'),
        'Robo Dosa',
        'Five hot dosas for five people',
        btn4('n-btn', '', 'Start', () => {
          phone4(0);
          if (city5 < 0.3) {
            travel4(100, 330, 'Neon Nagar');
            const w = setInterval(() => {
              if (!G.busy) {
                clearInterval(w);
                foodJob();
              }
            }, 200);
          } else foodJob();
        })
      );
      head('Races');
      for (const r of RACES) {
        const b = SV.races[r.id],
          n = NODE[r.L()[0]];
        row(
          I('flag', r.c),
          r.t,
          b ? 'Best place ' + b.k + ', time ' + clock4(b.t) : 'Not driven yet',
          btn4('n-btn', '', 'Race', () => {
            phone4(0);
            travel4(n.x, n.z, r.t);
            const w = setInterval(() => {
              if (!G.busy) {
                clearInterval(w);
                const v = newCar(SV.cars.includes('sport') ? 'sport' : 'hatch', G.p.x, G.p.y, G.p.z, 0, { a: '#ff2e88', b: '#19e3ff' });
                v.mine = v.stay = 1;
                LOOSE.push(v);
                enter4(v);
                raceJob(r);
              }
            }, 200);
          })
        );
      }
    }
    if (k == 'garage') {
      body.append(
        el('p', { className: 'n-note', textContent: 'Yours come to you at once. Others can be bought, or just share one from the street.' })
      );
      const own = Object.keys(CARS).filter(n => SV.cars.includes(n)),
        rest = Object.keys(CARS).filter(n => CARS[n].cost && !SV.cars.includes(n));
      for (const n of [...own, ...rest]) {
        const S1 = CARS[n],
          mine = SV.cars.includes(n);
        row(
          cvs('v' + n + ((SV.paint || {})[n] || ''), () =>
            snap4(n, 84, 60, S1.animal ? coat(n) : { A: rgb8((SV.paint || {})[n] || '#ff2e88') })
          ),
          S1.t,
          mine ? round(S1.v * 3.6) + ' km/h' : S1.cost + ' coins',
          btn4('n-btn' + (mine ? '' : ' two'), '', mine ? 'Call' : 'Buy', () => (mine ? callCar(n) : buyCar(n)))
        );
      }
      head('Paint');
      swatch([...NEONS, '#f4f6fb', '#22242e', '#e5322d', '#2f9a5a'], '', c => {
        SV.paint = SV.paint || {};
        const v = G.v && !CARS[G.v.n].animal ? G.v : LOOSE.find(v => v.own);
        if (!v) return hint4('Sit in a car, then pick a colour.');
        SV.paint[v.n] = c;
        v.A = rgb8(c);
        saveSoon();
      });
    }
    if (k == 'lab') {
      body.append(
        el('p', {
          className: 'n-note',
          textContent: SV.tokens ? 'Free upgrades left: ' + SV.tokens : 'Every 10 chips give one free upgrade.'
        })
      );
      for (const [id, n, s, m, c] of LAB) {
        const l = G.up[id];
        row(
          el('i', {
            className: 'n-ri',
            innerHTML: ic4({ jet: 'up', hook: 'rope', run: 'run', pulse: 'pulse', nitro: 'bolt', glide: 'plane' }[id])
          }),
          n + '  ' + 'I'.repeat(l),
          s,
          l >= m
            ? el('span', { className: 'n-done', textContent: 'Full' })
            : btn4('n-btn', '', SV.tokens ? 'Free' : c * (l + 1) + '', () => {
                if (buyUp(id)) phonePage('lab');
              })
        );
      }
    }
    if (k == 'craft') {
      const b = el('div', { className: 'n-bag' });
      for (const m in MATS) {
        const q = el('div', {}, el('i'), el('b', { textContent: BAG[m] }), el('span', { textContent: MATS[m][0] }));
        q.firstChild.style.setProperty('--c', MATS[m][1]);
        b.append(q);
      }
      body.append(b);
      for (const [n, s, w, f] of CRAFT) {
        const ok = Object.keys(w).every(m => BAG[m] >= w[m]),
          r = row(
            null,
            n,
            s,
            btn4('n-btn' + (ok ? '' : ' off'), '', 'Make', () => {
              if (!Object.keys(w).every(m => BAG[m] >= w[m]))
                return hint4(
                  'You need more ' +
                    Object.keys(w)
                      .filter(m => BAG[m] < w[m])
                      .map(m => MATS[m][0].toLowerCase())
                      .join(' and ') +
                    '.'
                );
              for (const m in w) BAG[m] -= w[m];
              f();
              sfx.magic();
              tell4(n + ': made!');
              event4('craft', n);
              bag4();
              saveSoon();
              phonePage('craft');
            })
          );
        r.querySelector('.n-rt').append(
          el('small', {
            innerHTML: Object.keys(w)
              .map(m => `<i style="--c:${MATS[m][1]}"></i>${w[m]} ${MATS[m][0]}`)
              .join(' ')
          })
        );
      }
      head('Whole buildings');
      const g = el('div', { className: 'n-chips' });
      for (const n in STAMPS)
        g.append(
          btn4('n-chip', '', n, () => {
            phone4(0);
            BB.stamp = n;
            build4(1);
            tell4('Look where it should stand and ' + (keys4 ? 'click' : 'tap Put'));
          })
        );
      body.append(g);
    }
    if (k == 'radio') {
      STN.forEach((s, i) => {
        const r = row(
          el('i', { className: 'n-ri', innerHTML: ic4('radio') }),
          s.n,
          s.l,
          btn4('n-btn' + (SND.radio && SND.st == i ? ' two' : ''), '', SND.radio && SND.st == i ? 'On air' : 'Play', () => {
            SND.radio = 1;
            SND.st = i;
            SND.t = 0;
            phonePage('radio');
          })
        );
        r.firstChild.style.setProperty('--c', s.c);
      });
      chips(
        [['Radio off', 0]],
        () => !SND.radio,
        () => {
          SND.radio = SND.radio ? 0 : 1;
          SND.t = 0;
          phonePage('radio');
        }
      );
      slider('Music', SND.music, v => {
        SND.music = v;
        SV.music = v;
      });
      slider('Other sounds', SND.vol, v => {
        SND.vol = v;
      });
    }
    if (k == 'album') {
      const n = Object.keys(SV.album).length;
      body.append(
        el('p', { className: 'n-note', textContent: n + ' of ' + ALBUM.length + ' found. Pet an animal or send your pulse near it.' })
      );
      const g = el('div', { className: 'n-alb' });
      for (const a of ALBUM) {
        const on = SV.album[a],
          c = el('div', { className: on ? 'on' : '' });
        c.append(
          on ? cvs('a' + a, () => snap4(a, 80, 62, coat(a)), 80, 62) : el('i', { textContent: '?' }),
          el('span', { textContent: on ? ALN[a] : 'Not found' })
        );
        g.append(c);
      }
      body.append(g);
      body.append(
        el('p', {
          className: 'n-note',
          textContent: SV.chips.filter(Boolean).length + ' of 100 green chips. ' + SV.towers.length + ' of ' + TOWERS4.length + ' towers.'
        })
      );
    }
    if (k == 'wear') {
      const L = G.look,
        g = el('div', { className: 'n-alb four' });
      for (const [m, n] of [
        ['hero', 'Veer'],
        ['hera', 'Kavya'],
        ['herot', 'Arjan'],
        ['herob', 'Robo']
      ]) {
        const c = el(
          'button',
          { className: L.m == m ? 'on' : '', attr: { type: 'button' } },
          cvs('w' + m + L.A + L.B, () => snap4(m, 80, 110, { A: rgb8(L.A), B: rgb8(L.B), yaw: 0.4, r: 1.16, cy: 1 }), 80, 110),
          el('span', { textContent: n })
        );
        c.onclick = () => {
          sfx.click();
          L.m = m;
          saveSoon();
          phonePage('wear');
        };
        g.append(c);
      }
      body.append(g);
      head('Jacket');
      swatch([...NEONS, '#f4f6fb', '#2b3048', '#e5322d', '#1f8a4a'], L.A, c => {
        L.A = c;
        saveSoon();
        phonePage('wear');
      });
      head('Light and trousers');
      swatch([...NEONS, '#ffffff', '#ff5a5a'], L.B, c => {
        L.B = c;
        saveSoon();
        phonePage('wear');
      });
    }
    if (k == 'help') {
      const H = keys4
        ? [
            ['W A S D', 'Walk and drive'],
            ['Mouse', 'Look around. Click once to catch the mouse'],
            ['Shift', 'Run, nitro in a car'],
            ['Space', 'Jump, again in the air, third time: glider. Drift in a car. Climb in a plane'],
            ['E', 'Get in, get out, talk, pet, ride'],
            ['G', 'Throw the rope at a wall or roof'],
            ['Q', 'Pulse: robots nap, blobs pop, machines wake up'],
            ['B', 'Build. Click to put, right click to dig'],
            ['X or Z', 'Down in the air and in the water'],
            ['H', 'Horn, or wave'],
            ['R', 'Next radio station'],
            ['C', 'Through your own eyes'],
            ['T', 'Taxi job'],
            ['K', 'Photo'],
            ['J', 'Light a rocket'],
            ['L', 'Dance'],
            ['M, P', 'Map, phone'],
            ['O', 'Put the car back on its wheels']
          ]
        : [
            ['Left thumb', 'Walk and drive. Push far to run'],
            ['Right thumb', 'Look around'],
            ['Jump', 'Again in the air, third time: glider'],
            ['Yellow button', 'Get in, get out, talk, pet, ride'],
            ['Rope', 'Look at a wall or a roof, then throw'],
            ['Pulse', 'Robots nap, blobs pop, machines wake up'],
            ['Build', 'Put and dig blocks'],
            ['Drift', 'Hold it in a bend. It fills the nitro']
          ];
      for (const [a, b] of H)
        body.append(el('div', { className: 'n-help' }, el('kbd', { textContent: a }), el('span', { textContent: b })));
      body.append(
        el('p', {
          className: 'n-note',
          textContent: 'Climb: run at any wall and keep going. The seven Sparks are the story. Everything else is up to you.'
        })
      );
    }
    if (k == 'set') {
      head('Time of day');
      chips(
        [
          ['Morning', 7.4],
          ['Noon', 12.5],
          ['Evening', 17.9],
          ['Night', 21.5]
        ],
        () => false,
        q => {
          sky5.t = q[1];
          lampDirty = 1;
        }
      );
      chips(
        [['Clock runs', 0]],
        () => sky5.rate > 0,
        () => {
          sky5.rate = sky5.rate ? 0 : 1 / 50;
          phonePage('set');
        }
      );
      head('Weather');
      chips(
        [
          ['Clear', 0, 0.42],
          ['Clouds', 0, 0.74],
          ['Rain', 0.8, 0.86],
          ['Storm', 1, 0.95]
        ],
        () => false,
        (q, i) => {
          sky5.wantRain = q[1];
          sky5.wantCloud = q[2];
          sky5.kind = ['clear', 'cloud', 'rain', 'storm'][i];
          sky5.next = 200;
        }
      );
      head('Picture');
      chips(
        [
          ['Automatic', -1],
          ['Fast', 0],
          ['Middle', 1],
          ['Beautiful', 2]
        ],
        q => (SV.pic == null ? -1 : SV.pic) == q[1],
        q => {
          SV.pic = q[1];
          setPic(q[1] < 0 ? AUTO4 : q[1]);
          saveSoon();
        }
      );
      head('Play');
      chips(
        [['Free play', 1]],
        () => !!G.free,
        () => {
          G.free = G.free ? 0 : 1;
          SV.free = G.free;
          G.heat = 0;
          tell4(G.free ? 'No robot police, endless blocks' : 'Normal play');
          phonePage('set');
          saveSoon();
        }
      );
      head('Leave');
      const r = el('div', { className: 'n-chips' });
      r.append(
        btn4('n-btn', 'exit', 'Back to the train set', () => {
          phone4(0);
          save4();
          leaveRide();
        }),
        btn4('n-btn two', '', 'Start all over', () =>
          ask4('Delete everything you did in Neon Nagar?', [
            ['Keep it', () => {}],
            ['Delete', wipe4]
          ])
        )
      );
      body.append(r);
    }
    function slider(n, v, f) {
      const i = el('input', { type: 'range', min: 0, max: 100, value: v * 100, attr: { 'aria-label': n } });
      i.oninput = () => f(i.value / 100);
      body.append(el('label', { className: 'n-slide' }, el('span', { textContent: n }), i));
    }
  }
  function wipe4() {
    phone4(0);
    Q = null;
    card4();
    Object.assign(SV, {
      sparks: [],
      chips: [],
      album: {},
      cars: ['hatch', 'scoot'],
      done: {},
      races: {},
      towers: [],
      tokens: 0,
      rockets: 3,
      seen: {},
      best: {},
      built: null,
      dug: null,
      at: null,
      paint: {}
    });
    for (const k in G.up) G.up[k] = 0;
    Object.assign(BAG, BAG0);
    VOX.clear();
    for (const S1 of VSQ.values()) {
      S1.L.clear();
      S1.dirty = 1;
    }
    EDIT.m.clear();
    V.uEdit.value.w = 0;
    for (let i = HOLOSP.length - 1; i >= 0; i--) if (HOLOSP[i].stay) HOLOSP.splice(i, 1);
    G.ship = null;
    G.shipFall = 0;
    G.fest = 0;
    G.storm = 0;
    sky5.t = 18.5;
    marks4();
    travel4(HERE.tower[0], HERE.tower[1] + 46, 'Neon Nagar');
    saveSoon();
  }
  const coat = n => {
      const c = (COATS[n] || [])[0];
      return c
        ? { A: rgb8(c[0]), B: rgb8(c[1]) }
        : n == 'dolphin'
          ? { A: rgb8('#5a86b8') }
          : n == 'whale'
            ? { A: rgb8('#3f6fa8') }
            : n == 'fish'
              ? { A: rgb8('#ff7a1f'), B: rgb8('#fff') }
              : n == 'gloop'
                ? { A: rgb8('#5b2a9a'), B: rgb8('#7affff') }
                : {};
    },
    hour4 = () => String(floor(sky5.t)).padStart(2, '0') + ':' + String(floor((sky5.t % 1) * 60)).padStart(2, '0');
  const trainRide = () => {
    let b = ML.trains[0],
      d = 1e9;
    for (const t of ML.trains) {
      const p = loopAt(t.s),
        q = hypot(p.x - G.p.x, p.z - G.p.z);
      if (q < d) {
        d = q;
        b = t;
      }
    }
    boardRail('train', { t: b, drive: 1 });
  };
  /* build mode and its row of blocks */
  function build4(on) {
    if (on && (G.v || G.rail || G.p.wet)) return hint4('Stand on your feet to build.');
    G.build = on ? 1 : 0;
    if (!on) BB.stamp = null;
    G.cam.still = 1;
    U4.bar.hidden = !on;
    if (!on) U4.hint.classList.remove('on');
    ng.classList.toggle('n-building', !!on);
    if (on) {
      hot4();
      if (!SV.seen.build) {
        SV.seen.build = 1;
        tell4(
          keys4
            ? 'Click puts a block, right click digs. 1 to 9 picks, T shape, R turns, B ends.'
            : 'Look at a spot. Put sets a block, Dig takes one away.'
        );
      }
    }
  }
  function hot4() {
    const d = U4.bar;
    d.innerHTML = '';
    BB.hot.forEach((b, i) => {
      const q = el(
        'button',
        { className: 'n-slot', attr: { type: 'button', 'aria-label': BLK[b][0], 'aria-pressed': b == BB.b && !BB.stamp } },
        blockPic(b),
        el('em', { textContent: G.free ? '' : BAG[BLK[b][4]] })
      );
      q.onclick = () => {
        if (BB.b == b && !BB.stamp) return allBlocks();
        BB.b = b;
        BB.stamp = null;
        sfx.click();
        hot4();
      };
      d.append(q);
    });
    const m = btn4('n-slot more', 'gift', '', allBlocks);
    d.append(m, el('span', { className: 'n-bn', textContent: BB.stamp || BLK[BB.b][0] + (BB.sh ? ', ' + SHP[BB.sh].toLowerCase() : '') }));
  }
  const bag4 = () => {
    if (G.build) hot4();
  };
  function blockPic(b) {
    const c = el('canvas', { width: 64, height: 64 }),
      g = c.getContext('2d'),
      [, st, a, q] = BLK[b],
      f = (P, k) => {
        g.beginPath();
        P.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p)));
        g.closePath();
        g.fillStyle = mix(a == '#000000' ? '#2a3a7a' : a, k > 0 ? 'white' : 'black', abs(k));
        g.fill();
      };
    f(
      [
        [32, 4],
        [60, 18],
        [32, 32],
        [4, 18]
      ],
      0.22
    );
    f(
      [
        [4, 18],
        [32, 32],
        [32, 62],
        [4, 47]
      ],
      0
    );
    f(
      [
        [60, 18],
        [32, 32],
        [32, 62],
        [60, 47]
      ],
      -0.24
    );
    g.strokeStyle = st == ST.neon || st == ST.glass || st == ST.win ? q : '#0003';
    g.lineWidth = 2;
    if ([ST.brick, ST.stone, ST.tiles, ST.wood].includes(st))
      for (const y of [28, 38]) {
        g.beginPath();
        g.moveTo(4, y);
        g.lineTo(32, y + 14);
        g.lineTo(60, y);
        g.stroke();
      }
    if (st == ST.win || st == ST.glass || st == ST.screen) {
      g.fillStyle = st == ST.screen ? '#ff2e88' : q;
      g.globalAlpha = 0.8;
      g.beginPath();
      g.moveTo(10, 28);
      g.lineTo(26, 36);
      g.lineTo(26, 50);
      g.lineTo(10, 42);
      g.fill();
      g.beginPath();
      g.moveTo(54, 28);
      g.lineTo(38, 36);
      g.lineTo(38, 50);
      g.lineTo(54, 42);
      g.fill();
    }
    return c;
  }
  function allBlocks() {
    phone4(1, 'craft');
    const b = U4.phone.querySelector('.n-pbody'),
      g = el('div', { className: 'n-alb' });
    BLK.forEach((q, i) => {
      const c = el(
        'button',
        { attr: { type: 'button' }, className: BB.b == i ? 'on' : '' },
        blockPic(i),
        el('span', { textContent: q[0] })
      );
      c.onclick = () => {
        const k = BB.hot.indexOf(BB.b);
        if (!BB.hot.includes(i)) BB.hot[k < 0 ? 8 : k] = i;
        BB.b = i;
        BB.stamp = null;
        sfx.click();
        phone4(0);
        build4(1);
      };
      g.append(c);
    });
    b.prepend(el('h4', { textContent: 'All blocks' }), g);
  }
  /* photo */
  function photo4(on) {
    G.photo = on;
    U4.snap.hidden = !on;
    ng.classList.toggle('n-photo', !!on);
    if (on) {
      if (document.pointerLockElement) document.exitPointerLock();
      U4.snap.innerHTML = '';
      U4.snap.append(
        btn4('n-dot', 'close', '', () => photo4(0)),
        btn4('n-shut', '', '', snapNow),
        btn4('n-dot', 'shirt', '', () => {
          G.pose = ((G.pose || 0) + 1) % 5;
        })
      );
    } else G.pose = 0;
  }
  function snapNow() {
    sfx.click();
    sfx.hiss(3000, 1200, 0, 0.08, 0.5, 2);
    const a = document.createElement('i');
    a.className = 'n-flash';
    ng.append(a);
    setTimeout(() => a.remove(), 500);
    paint4(ride);
    canvas.toBlob(
      b => {
        if (b) {
          event4('photo');
          try {
            cineShow({ kind: 'photo', blob: b, w: canvas.width, h: canvas.height });
          } catch (e) {
            tell4('The photo did not work here.');
          }
        }
      },
      'image/jpeg',
      0.93
    );
  }
  function rocket4() {
    if (!G.free && !(SV.rockets > 0)) return hint4('No rockets left. Make some in the Craft app.');
    if (!G.free) SV.rockets--;
    fireworks(G.p.x + sin(G.cam.yaw) * 40, G.p.y, G.p.z + cos(G.cam.yaw) * 40, 3);
    tell4('Look up!');
    event4('rocket');
    saveSoon();
  }

  /* ----- what is near enough to use ----- */
  let hotT = 0;
  function findHot() {
    const p = G.p,
      v = G.v;
    let b = null;
    const add = (d, t, i, f, far) => {
      if (d < far && (!b || d < b.d)) b = { d, t, i, f };
    };
    if (G.rail) {
      b = { d: 0, t: G.rail.k == 'train' ? 'Get off' : 'Get off', i: 'exit', f: leaveRail };
      return (G.hot = b);
    }
    if (v) {
      return (G.hot = { d: 0, t: CARS[v.n].animal ? 'Get off' : 'Get out', i: 'exit', f: () => leave4(), quiet: 1 });
    }
    for (const L of [LOOSE, TRAF])
      for (const c of L) {
        const S1 = CARS[c.n];
        if (abs(c.y - p.y) > S1.h + 1.6 || c.off > 0 || COPS.includes(c)) continue;
        const dx = p.x - c.x,
          dz = p.z - c.z,
          a = dx * sin(c.yaw) + dz * cos(c.yaw),
          s = dx * cos(c.yaw) - dz * sin(c.yaw),
          d = hypot(max(0, abs(a) - S1.l / 2), max(0, abs(s) - S1.w / 2));
        if (L == TRAF && c.v > 9) continue;
        add(
          d + 0.3,
          (S1.animal ? 'Ride ' : S1.air ? 'Fly ' : 'Get in: ') + S1.t,
          S1.animal ? 'paw' : S1.air ? 'plane' : 'car',
          () => enter4(c),
          2.6
        );
      }
    for (const a of ANIM) {
      const S1 = CARS[a.n],
        r = S1 ? max(S1.r || 1, S1.l * 0.4) : BEASTI[a.n][1],
        d = hypot(p.x - a.x, p.z - a.z) - r;
      if (abs(a.y - p.y) > 5) continue;
      add(
        d,
        S1 ? 'Ride ' + S1.t : 'Pet the ' + ALN[a.n].toLowerCase(),
        'paw',
        () => {
          if (S1) {
            scan4(a.n);
            a.tame = 1;
            a.sky = 0;
            a.follow = null;
            enter4(a);
          } else pet4(a);
        },
        2.6
      );
    }
    if (WHALE.v && WHALE.v != G.v && abs(WHALE.v.y - p.y) < 9)
      add(max(0, hypot(WHALE.v.x - p.x, WHALE.v.z - p.z) - 9), 'Ride Neela', 'wave', () => enter4(WHALE.v), 5);
    for (const d of POD)
      add(
        hypot(d.x - p.x, d.z - p.z) - 1,
        'Ride Dolly',
        'wave',
        () => {
          d.vy = 0;
          d.y = -1;
          enter4(d);
        },
        6
      );
    for (const q of PEDS) add(hypot(q.x - p.x, q.z - p.z) + 0.6, 'Say hello', 'star', () => greet4(q), 2.4);
    for (const s of STAND) add(hypot(s.x - p.x, s.z - p.z), 'Talk to ' + WHO[s.m][0], 'star', () => talkTo(s), 3.8);
    if (!Q)
      for (const m of MARKS) {
        if (m.big) add(hypot(m.x - p.x, m.z - p.z) - 2, 'Start: ' + m.n, 'star', m.f, 3.5);
        if (m.race)
          add(
            hypot(m.x - p.x, m.z - p.z) - 4,
            m.n,
            'flag',
            () => {
              const v = newCar(SV.cars.includes('sport') ? 'sport' : 'hatch', p.x, p.y, p.z, 0, { a: '#ff2e88', b: '#19e3ff' });
              v.mine = v.stay = 1;
              LOOSE.push(v);
              enter4(v);
              raceJob(m.race);
            },
            4
          );
      }
    for (const m of MARKS)
      if (m.tw != null)
        add(
          hypot(m.x - p.x, m.z - p.z) - 14,
          'Wake the ' + m.n,
          'tower',
          () => {
            SV.towers.push(m.tw);
            pulse4();
            earn4(40, m.n);
            fireworks(m.x, p.y, m.z, 4);
            banner4('Signal tower awake', SV.towers.length + ' of ' + TOWERS4.length);
            marks4();
            saveSoon();
          },
          4
        );
    add(hypot(HERE.garage[0] - p.x, HERE.garage[1] - p.z) - 3, 'Open the garage', 'car', () => phone4(1, 'garage'), 4);
    add(hypot(HERE.lab[0] - p.x, HERE.lab[1] - p.z) - 3, 'Open the Lab', 'lab', () => phone4(1, 'lab'), 4);
    for (const s of ML.stops) add(hypot(s.x - p.x, s.z - p.z) - 10, 'Drive the sky train', 'swap', trainRide, 5);
    add(hypot(196 - p.x, -1652 - p.z) - 4, 'Ride the roller coaster', 'wheel', () => boardRail('coaster'), 5);
    FAIR.wheels.forEach((w, i) =>
      add(hypot(w[0] - p.x, w[2] - p.z) - 9, 'Ride the big wheel', 'wheel', () => boardRail('wheel', { w: i }), 5)
    );
    add(hypot(FAIR.drop[0] - p.x, FAIR.drop[2] - p.z) - 3, 'Ride the drop tower', 'up', () => boardRail('drop'), 5);
    add(hypot(FAIR.carou[0] - p.x, FAIR.carou[2] - p.z) - 7, 'Ride the merry-go-round', 'star', () => boardRail('carou'), 4);
    for (const s of SPOTS) {
      if (s.k == 'metro')
        add(
          hypot(s.x - p.x, s.z - p.z) - 3,
          'Travel by metro',
          'swap',
          () => {
            bigMap4(1);
            tell4('Where to? Tap a place and press Travel now.');
          },
          4
        );
      if (s.k == 'stall')
        add(
          hypot(s.x - p.x, s.z - p.z),
          'Drink chai, 2 coins',
          'chai',
          () => {
            if (coins() < 2) return hint4('No coins. Find some first.');
            pay(-2);
            G.chai = 25;
            sfx.bubble();
            tell4('Chai power! You run faster for a while.');
            hearts(p.x, p.y + 2, p.z);
            event4('chai');
          },
          2.6
        );
    }
    G.hot = b;
  }
  function talkTo(s) {
    const st = storyNext();
    if (st && st.who == s.m && !Q) return startQ(missionOf(st));
    const L = {
      dadi: ['Beta, you look thin. Eat a paratha!', 'In my Lab I build boots that jump over houses.'],
      mika: ['Take any car on the street. They are all shared here!', 'Hold Space in a bend to drift. It fills your nitro.'],
      captain: ['The sky has no traffic lights, my friend.'],
      p1: ['Dolphins come when you swim far out. Be gentle with them.'],
      tara: ['The animals know a good heart. Walk up slowly and press E.'],
      prof: ['Up here the air is thin and the ideas are big!'],
      p4: ['Arre, welcome to my mustard fields! Take the tractor if you like.']
    }[s.m] || ['Namaste!'];
    talk4(s.m, WHO[s.m][0], L, s.m == 'dadi' ? () => phone4(1, 'lab') : s.m == 'mika' ? () => phone4(1, 'garage') : null);
  }

  /* ----- all signs, once per picture ----- */
  let hudT = 0,
    lastP = '';
  function hudStep(dt) {
    talkStep(dt);
    bubStep(dt);
    touchMode();
    const p = G.p,
      v = G.v;
    if ((hotT -= dt) < 0) {
      hotT = 0.1;
      if (G.busy || G.photo || G.build || talk || !U4.phone.hidden) G.hot = null;
      else findHot();
    }
    const h = G.hot,
      pr = U4.prompt;
    pr.hidden = !h || (!keys4 && h.quiet) || G.build || (h.quiet && hypot(p.vx, p.vz) > 6);
    if (!pr.hidden && pr.t != h.t) {
      pr.t = h.t;
      pr.innerHTML = (keys4 ? '<kbd>E</kbd>' : ic4(h.i)) + `<span>${h.t}</span>`;
    }
    if (U4.tb && !keys4) {
      const a = U4.tb.act;
      a.classList.toggle('dim', !h);
    }
    if (IN.act) {
      IN.act = 0;
      if (h && h.f) h.f();
    }
    const s = Q && !Q.bad && Q.S[Q.n];
    if (s && U4.jobn && STEP[s.k].hud) {
      const t = STEP[s.k].hud(s);
      if (U4.jobn.textContent != t) U4.jobn.textContent = t;
    }
    const m = U4.mark,
      a = GPS.at;
    if (a && !G.shot && !G.busy && !G.photo) {
      const y = a[2] == null ? max(colTop(a[0], a[1]), 0) + 3 : a[2] + 2.4,
        q = onGlass(a[0], y, a[1]),
        d = hypot(a[0] - p.x, a[1] - p.z),
        w = innerWidth,
        hh = innerHeight;
      let X = q.x,
        Y = q.y;
      const out = !q.in || X < 40 || X > w - 40 || Y < 90 || Y > hh - 150;
      if (!q.in) {
        X = w - X;
        Y = hh;
      }
      if (out) {
        const cx1 = w / 2,
          cy1 = hh / 2,
          dx = X - cx1,
          dy = (q.in ? Y : hh) - cy1,
          k = min((w / 2 - 46) / (abs(dx) || 1), (hh / 2 - (dy > 0 ? 170 : 100)) / (abs(dy) || 1));
        X = min(cx1 + dx * min(1, k), w - 84);
        Y = cy1 + dy * min(1, k);
        if ((U4.boxT = (U4.boxT || 0) - 1) < 0) {
          U4.boxT = 40;
          U4.box = [U4.mapbox, U4.tools, U4.job, U4.speed]
            .filter(e => e && !e.hidden && e.offsetParent)
            .map(e => e.getBoundingClientRect())
            .filter(b => b.width > 8 && b.width < w * 0.8);
        }
        for (const b of U4.box)
          if (X + 78 > b.left && X - 20 < b.right && Y + 20 > b.top && Y - 20 < b.bottom) Y = b.top > hh / 2 ? b.top - 26 : b.bottom + 28;
      }
      m.hidden = d < 5;
      m.style.transform = `translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`;
      m.style.setProperty('--c', GPS.col);
      const t = d > 950 ? (d / 1000).toFixed(1) + ' km' : round(d) + ' m';
      if (m.t != t) {
        m.t = t;
        m.textContent = t;
      }
    } else m.hidden = true;
    if ((hudT -= dt) < 0) {
      hudT = 0.12;
      const c = coins() + '';
      if (U4.money.t != c) {
        U4.money.t = c;
        U4.money.innerHTML = ic4('coin') + `<b>${c}</b>`;
      }
      const st = stars4(),
        sk = st + (heatT < 4 && st ? 'x' : '');
      if (U4.stars.t != sk) {
        U4.stars.t = sk;
        U4.stars.innerHTML = st ? [1, 2, 3, 4, 5].map(i => `<i class="${i <= st ? 'on' : ''}">${ic4('star')}</i>`).join('') : '';
        U4.stars.classList.toggle('low', heatT < 4);
      }
      const ck = hour4();
      if (U4.clock.t != ck) {
        U4.clock.t = ck;
        U4.clock.textContent = ck;
      }
      const pl = placeAt(p.x, p.z);
      if (pl && pl != lastP && !G.busy && !G.shot) {
        if (lastP && !Q) banner4(pl, placeLine(p.x, p.z));
        lastP = pl;
      }
      const S1 = v && CARS[v.n];
      U4.speed.hidden = !v || (S1.animal && !S1.air);
      if (v && !U4.speed.hidden) {
        const k = round(hypot(v.vx, v.vz) * 3.6),
          fr = clamp(k / (S1.v * 3.6 * 1.3), 0, 1);
        if (!U4.speed.b)
          U4.speed.innerHTML =
            '<svg viewBox="0 0 120 120"><path class="bg" d="M24 96A50 50 0 1 1 96 96" pathLength="100"/><path class="fg" d="M24 96A50 50 0 1 1 96 96" pathLength="100"/><path class="nt" d="M32 88A39 39 0 1 1 88 88" pathLength="100"/></svg><b></b><span>km/h</span>';
        const q = U4.speed;
        q.b = q.querySelector('b');
        q.b.textContent = k;
        q.querySelector('.fg').style.strokeDasharray = fr * 100 + ' 200';
        q.querySelector('.nt').style.strokeDasharray = G.nitro * 100 + ' 200';
        q.lastChild.textContent = S1.air || v.y > 60 ? round(v.y) + ' m high' : 'km/h';
      }
      U4.hold.hidden = !(G.hold > 0.02);
      if (!U4.hold.hidden) U4.hold.innerHTML = `Drive away!<i style="width:${round(G.hold * 100)}%"></i>`;
      U4.cross.classList.toggle('on', !!G.build || (!v && !G.rail && keys4));
      ng.classList.toggle('n-riding', !!v || !!G.rail);
      ng.classList.toggle('n-talking', !!talk);
      ng.classList.toggle('n-shot', !!G.shot);
    }
    smallMap();
  }
