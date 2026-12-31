  /* ----- Everything together: the way in, one step of the world, one picture ----- */
  let AUTO4 = SMALL ? 0 : 2,
    picNow = -1,
    slow4 = 0,
    frame4 = 0,
    sites4 = 0;
  function setPic(n) {
    if (n == picNow) return;
    picNow = n;
    Q4.mirror = n > 0;
    Q4.post = n > 1;
    Q4.radius = n > 1 ? 4 : 3;
    Q4.half = n < 1;
    if (sun4) {
      const s = n > 0 ? 2048 : 1024;
      if (sun4.shadow.mapSize.x != s) {
        sun4.shadow.mapSize.setScalar(s);
        if (sun4.shadow.map) {
          sun4.shadow.map.dispose();
          sun4.shadow.map = null;
        }
      }
    }
  }
  const streamIn = n => streamChunks(G.p.x, G.p.z, n),
    rest4 = () => new Promise(f => setTimeout(f, 0));
  async function open4(r) {
    const tell = p => {
      r.load = p;
      const b = $('#n-loadbar');
      if (b) b.style.setProperty('--p', p);
    };
    await rest4();
    if (ride != r) return;
    if (!sites4) {
      if (document.fonts && document.fonts.load)
        await Promise.race([
          Promise.all(
            ['400 40px Bungee', '700 40px "Chakra Petch"', '800 40px "Baloo 2"'].map(f =>
              document.fonts.load(f, f.includes('Baloo') ? 'चाय' : 'NAGAR').catch(() => 0)
            )
          ),
          new Promise(f => setTimeout(f, 2500))
        ]);
      await makeMap(p => tell(p * 0.5));
      if (ride != r) return;
      openView();
      tell(0.52);
      await rest4();
      openBricks();
      tell(0.6);
      await rest4();
      lateSites();
      makeDecks();
      tell(0.66);
      await rest4();
      makeLoop();
      makeCoaster();
      makeHere();
      makeChips();
      makeSkyline();
      tell(0.74);
      await rest4();
      FXB.make();
      FLT.make();
      makeRain();
      if (renderer.capabilities.isWebGL2) glowInit();
      sites4 = 1;
      load4();
      makeChart();
      V.tMap.value.needsUpdate = V.tWay.value.needsUpdate = true;
      setPic(SV.pic == null || SV.pic < 0 ? AUTO4 : SV.pic);
      if (SV.music != null) SND.music = SV.music;
      G.free = SV.free ? 1 : 0;
      for (const i of SV.sparks) HOLOSP.push(SKYH[i]);
      if (SV.done.m7) HOLOSP.push({ k: 'holo', x: 160, z: 140, y: 372, i: 2, n: 'jugnu', stay: 1 });
      if (SV.at) {
        G.p.x = SV.at[0];
        G.p.z = SV.at[1];
        G.cam.yaw = SV.at[2];
        if (SV.at[3] != null) sky5.t = SV.at[3];
      } else {
        G.p.x = HERE.tower[0];
        G.p.z = HERE.tower[1] + 46;
        G.p.yaw = G.cam.yaw = PI;
      }
    }
    if (ride != r) return;
    makeScreen();
    marks4();
    G.p.y = max(hS(G.p.x, G.p.z), 0) + 1;
    G.fresh = 1;
    let n = 99,
      all = 0;
    while (n > 0) {
      n = streamIn(3);
      all = max(all, n);
      tell(0.76 + 0.22 * (1 - n / (all || 1)));
      await rest4();
      if (ride != r) return;
    }
    {
      let y = floorAt(G.p.x, G.p.z, 50, 1);
      if (hS(G.p.x, G.p.z) < -1) y = max(y, -0.8);
      G.p.y = y;
    }
    cam4.position.set(G.p.x, G.p.y + 3, G.p.z + 6);
    cam4.lookAt(G.p.x, G.p.y + 1, G.p.z);
    for (let i = 0; i < 60; i++) spawnCars();
    for (let i = 0; i < 34; i++) spawnPeds();
    for (let i = 0; i < 30; i++) spawnBeasts();
    G.fresh = 0;
    ng.hidden = false;
    r.scene = S4;
    r.ready = 1;
    const L = $('#n-load');
    if (L) {
      L.classList.add('off');
      setTimeout(() => L.remove(), 700);
    }
    intro4();
  }
  function intro4() {
    const p = G.p,
      first = !SV.seen.intro;
    SV.seen.intro = 1;
    if (window.stepByHand) return;
    const y = p.y,
      b = [p.x - sin(G.cam.yaw) * 6, y + 3, p.z - cos(G.cam.yaw) * 6, p.x, y + 1.7, p.z];
    G.shot = {
      t: 0,
      P: first
        ? [
            [1500, 74, 760, 160, 130, 140, 6],
            [810, 52, 640, 160, 124, 140, 0.02],
            [690, 17, 321, 100, 34, 300, 4.4],
            [250, 9, 322, 104, 26, 262, 1.9],
            [...b, 0.1],
            [...b, 0.1]
          ]
        : [
            [p.x + 60, y + 60, p.z + 60, p.x, y + 4, p.z, 2],
            [...b, 0.1],
            [...b, 0.1]
          ],
      f: () => {
        if (first) tell4(keys4 ? 'W A S D to walk, mouse to look, E to talk to Jugnu' : 'Left thumb walks, right thumb looks. Go to Jugnu');
      }
    };
    banner4('Neon Nagar', first ? 'Seven Sparks are missing' : placeAt(p.x, p.z), 0, 1);
  }
  const loadCard = () => {
    const o = $('#n-load');
    if (o) o.remove();
    const d = el('div', {
      id: 'n-load',
      innerHTML: `<svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${(() => {
        const r = rng(12);
        let s = '';
        for (const [n, y, c, w] of [
          [26, 210, '#3a2170', 60],
          [20, 270, '#241552', 74]
        ])
          for (let i = 0; i < n; i++) {
            const h = 60 + r() * 170,
              x = (i * 1200) / n + r() * 14;
            s += `<path fill="${c}" d="M${x} 420V${y + 170 - h}h${w}V420z"/>`;
            for (let q = 0; q < 9; q++)
              if (r() < 0.7)
                s += `<path fill="${pickR(r, ['#ffb35a', '#ff2e88', '#19e3ff', '#ffd93a'])}" d="M${x + 8 + ((r() * 3) | 0) * (w / 4)} ${y + 184 - h + ((r() * 8) | 0) * 18}h9v8h-9z"/>`;
          }
        return s;
      })()}</svg><h2>Neon<br>Nagar</h2><div id="n-loadbar">${'<i></i>'.repeat(12)}</div><p></p>`
    });
    d.lastChild.textContent = pickR(random, [
      'Jump, jump again, and once more for the glider.',
      'Every car in town is shared. Just get in.',
      'Dolphins like people who swim far out.',
      'Run at a wall and you climb it.',
      'The green chips hide on roofs, too.',
      'Chai makes you faster.',
      'The tiger is friendly. Really.'
    ]);
    document.body.append(d);
    return d;
  };
  const under5 = [
    new THREE.Color('#0b5f7a').convertSRGBToLinear(),
    new THREE.Color('#1aa3b8').convertSRGBToLinear(),
    new THREE.Color('#083a5c').convertSRGBToLinear()
  ];
  function lights5() {
    // your lamps and the nearest ones of others
    let n = 0;
    const night = V.uNite.value,
      H = V.uHead.value,
      D = V.uHdir.value,
      put = (x, y, z, yaw, pitch, k) => {
        if (n >= HEADS) return;
        H[n].set(x, y, z, k);
        D[n].set(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch));
        n++;
      };
    const v = G.v,
      p = G.p,
      under = G.under > 0.4;
    if (night > 0.25 || under) {
      if (v) {
        const S1 = CARS[v.n],
          w = S1.animal ? 0.5 : 1;
        put(
          v.x + sin(v.yaw) * S1.l * 0.4,
          v.y + (S1.animal ? S1.h : 0.8),
          v.z + cos(v.yaw) * S1.l * 0.4,
          v.yaw,
          (v.pitch || 0) - 0.07,
          w * max(night, under ? 0.8 : 0)
        );
      } else if (city5 < 0.4 || under) put(p.x, p.y + 1.6, p.z, G.cam.yaw, -G.cam.pitch * 0.7 - 0.08, 0.7 * max(night, under ? 0.9 : 0));
      const L = TRAF.map(c => [hypot(c.x - cam4.position.x, c.z - cam4.position.z), c])
        .filter(q => q[0] < 90)
        .sort((a, b) => a[0] - b[0]);
      for (const [, c] of L) {
        if (n >= HEADS) break;
        put(c.x + sin(c.yaw) * 2, c.y + 0.7, c.z + cos(c.yaw) * 2, c.yaw, -0.09, 0.75 * night);
      }
    }
    for (; n < HEADS; n++) H[n].w = 0;
  }
  function showYou(dt) {
    const p = G.p,
      v = G.v,
      L = G.look,
      A = rgb8(L.A),
      B1 = rgb8(L.B),
      c = G.cam,
      fp = c.fpv && !G.photo && !G.shot;
    if (G.rail) {
    } else if (v) {
      if (CARS[v.n].seat && !(fp && !CARS[v.n].animal && CARS[v.n].k != 'car')) {
        if (!fp) rider5(v, L.m, A, B1, { hy: clamp(wrapA(c.yaw - v.yaw) * 0.5, -0.8, 0.8), ex: 0 });
      }
    } else if (!fp) {
      const u = {
        x: p.x,
        y: p.y + (p.pose == 8 && p.wet ? 0.9 : 0) - (p.land || 0) * 0.12,
        z: p.z,
        yaw: p.yaw,
        pitch: p.pitch,
        roll: p.roll,
        ph: p.ph,
        amp: p.amp,
        pose: G.pose ? [0, 4, 2, 6, 3][G.pose] : p.pose,
        hy: G.build || p.pose ? 0 : clamp(wrapA(c.yaw - p.yaw) * 0.45, -0.7, 0.7),
        hp: clamp(c.pitch * 0.4, -0.4, 0.4),
        ex: p.pose == 9 ? p.ex : p.jet || (p.glide && 0) ? 1.3 : 0,
        A,
        B: B1,
        s: 1
      };
      if (p.pose == 8) {
        u.y = p.y + 1.1;
        const k = -(p.pitch || 0);
        u.x -= sin(p.yaw) * sin(k) * 0.8;
        u.z -= cos(p.yaw) * sin(k) * 0.8;
        u.y -= (1 - cos(k)) * 0.1 + 0.2;
      }
      show4(L.m, u);
      if (p.glide) show4('glider', { ...u, y: u.y, A, B: B1 });
      if (G.build) show4('pick', { ...u, B: B1 });
      if (HOOK.on) {
        const h = seatAt({ x: p.x, y: p.y, z: p.z, yaw: p.yaw, pitch: p.pitch, roll: 0 }, -0.4, 2, 0),
          dx = HOOK.x - h.x,
          dy = HOOK.y - h.y,
          dz = HOOK.z - h.z,
          l = hypot(dx, dy, dz),
          f = min(1, HOOK.t / 0.12),
          n = min(110, (l * f) | 0),
          yaw = atan2(dx, dz),
          pitch = Math.asin(clamp(dy / l, -1, 1)),
          hx1 = h.x,
          hy1 = h.y,
          hz1 = h.z;
        for (let i = 0; i < n; i++)
          show4('hook', { x: hx1 + (dx / l) * i, y: hy1 + (dy / l) * i, z: hz1 + (dz / l) * i, yaw, pitch, B: B1 });
      }
      if (p.glide && random() < dt * 30)
        for (const s of [-1, 1]) {
          const w = seatAt(u, s * 2.9, 2.9, -0.3);
          FXB.add(w.x, w.y, w.z, 0, 0, 0, 0.1, 0.8, L.B, 1);
        }
    }
    // the little firefly robot: it waits at the tower, comes to meet you and then flies at your side, never between you and the camera
    const J = G.jug || (G.jug = { x: p.x, y: p.y + 2, z: p.z, yaw: 0, s: 1.5 }),
      off = !SV.done.m0 && !(Q && Q.M.id == 'm0'),
      T0 = HERE.tower,
      near = off && hypot(p.x - T0[0], p.z - T0[1]) < 16,
      sy = sin(c.yaw),
      cy = cos(c.yaw),
      up = p.y + (v ? CARS[v.n].h + 0.8 : 1.75);
    let tx, ty, tz;
    if (off && !near) {
      tx = T0[0];
      tz = T0[1];
      ty = 5;
    } else {
      const s = v ? 1.7 : near ? 1.5 : 0.95,
        f = near ? (v ? 4.6 : 2.9) : 0;
      tx = p.x + cy * s + sy * f;
      tz = p.z - sy * s + cy * f;
      ty = up;
    }
    const k = off && !HERE.jug ? 1 : ease(dt, hypot(tx - J.x, tz - J.z) > 40 ? 60 : near ? 3.5 : 6);
    J.x = lerp(J.x, tx, k);
    J.y = lerp(J.y, ty + sin(G.time * 2.4) * 0.13, k);
    J.z = lerp(J.z, tz, k);
    J.s = lerp(J.s, off ? (near ? 1.1 : 1.5) : 0.8, ease(dt, 4));
    if (!off) {
      const dx = J.x - tx,
        dy = J.y - ty,
        dz = J.z - tz,
        q = 1 / max(1, hypot(dx, dy, dz));
      J.x = tx + dx * q;
      J.y = ty + dy * q;
      J.z = tz + dz * q;
    } /* it keeps up, however fast you are */
    J.yaw = off
      ? atan2(p.x - J.x, p.z - J.z)
      : turnTo(J.yaw, talk && talk.who == 'jugnu' ? atan2(cam4.position.x - J.x, cam4.position.z - J.z) : v ? v.yaw : p.yaw, ease(dt, 5));
    if (hypot(J.x - cam4.position.x, J.y + 0.4 - cam4.position.y, J.z - cam4.position.z) > (fp ? 1.6 : 2.4) && !G.rail) {
      show4('jugnu', { x: J.x, y: J.y, z: J.z, yaw: J.yaw, s: J.s, ph: G.time * 30, amp: 1, A: rgb8('#ffe14d'), B: rgb8('#7affff') });
      if (V.uNite.value > 0.3) FLT.put(J.x, floorAt(J.x, J.z, J.y, 1) + 0.06, J.z, 0, 2.4, 2.4, 1, 1, 0.85, 0.3, 0.35 * V.uNite.value);
    }
    if (off) HERE.jug = 1;
    for (const s of STAND) {
      const d = hypot(s.x - cam4.position.x, s.z - cam4.position.z);
      if (d > 220) continue;
      if (s.y == null || d < 30) s.y = floorAt(s.x, s.z, max(hS(s.x, s.z), 0) + 3, 2);
      s.yaw = d < 24 ? turnTo(s.yaw, atan2(p.x - s.x, p.z - s.z), ease(dt, 4)) : s.yaw;
      show4(s.m, {
        x: s.x,
        y: s.y,
        z: s.z,
        yaw: s.yaw,
        pose: talk && talk.who == s.m ? 11 : d < 14 ? 4 * (sin(G.time * 0.6 + s.x) > 0.6) : 0,
        ph: G.time,
        A: rgb8(s.A),
        B: rgb8(s.B)
      });
    }
    for (const s of SPOTS) {
      if (s.k == 'mill') show4('mill4', { x: s.x, y: s.y - 0.3, z: s.z, yaw: 0.5, spin: G.time * 0.7, A: rgb8('#fff8ea') });
      else if (s.k == 'beam' && V.uNite.value > 0.2)
        for (const q of [0, PI]) {
          const a = G.time * 0.5 + q;
          FLT.put(s.x + sin(a) * 90, s.y, s.z + cos(a) * 90, a + PI, 13, 90, 4, 1, 0.95, 0.7, 0.5 * V.uNite.value);
        }
    }
    for (const m of MARKS) {
      const d = hypot(m.x - p.x, m.z - p.z);
      if (d > 700 || Q) continue;
      const y = max(hS(m.x, m.z), 0) + (city5 > 0.5 ? 0.4 : 0.15);
      if (m.big || m.race || m.tw != null) {
        const q = col(m.c);
        FLT.put(m.x, y, m.z, 0, m.big ? 2.6 : 3.4, m.big ? 2.6 : 3.4, 6, q[0], q[1], q[2], 1);
        FLT.put(m.x, y + 15, m.z, atan2(cam4.position.x - m.x, cam4.position.z - m.z), m.big ? 1.8 : 1.1, 0, 4, q[0], q[1], q[2], 0.6, 15);
      }
    }
    if (G.way)
      FLT.put(
        G.way[0],
        max(hS(...G.way), 0) + 20,
        G.way[1],
        atan2(cam4.position.x - G.way[0], cam4.position.z - G.way[1]),
        1.6,
        0,
        4,
        1,
        0.3,
        0.8,
        0.7,
        20
      );
    const S5 = G.ship;
    if (S5) {
      if (G.shipFall) {
        S5.y = max(30, S5.y - dt * 12);
        S5.z = lerp(S5.z, 330, ease(dt, 0.2));
      }
      S5.hit = max(0, (S5.hit || 0) - dt);
      show4('ship4', {
        x: S5.x + sin(G.time * 0.3) * 5,
        y: S5.y + sin(G.time * 0.5) * 3,
        z: S5.z,
        yaw: 0.6 + sin(G.time * 0.1) * 0.4,
        roll: (S5.hit || 0) * 0.2,
        A: rgb8('#3a2f6a'),
        B: rgb8(G.shipFall ? '#ffd93a' : '#ff2e55')
      });
    }
    if (G.fest > 0) {
      G.fest -= dt;
      if (random() < dt * 0.7) fireworks(160 + (random() - 0.5) * 300, 40, 140 + (random() - 0.5) * 300, 2);
    }
  }
  const R4 = {
    // the ride as the rest of the page knows it
    n: 'Neon Nagar',
    room: 1,
    unit: '',
    raw: 1,
    acts: [],
    ACTS: {},
    tip: ['', ''],
    start(r) {
      if (!renderer.capabilities.isWebGL2) {
        say('Neon Nagar needs a newer browser or device. The train set and all other games work here.', 6000);
        return false;
      }
      r.scene = new THREE.Scene();
      r.ready = 0;
      G.cam.zoom = G.cam.zoom || 1;
      document.body.classList.add('inside', 'nagar');
      if (!window.stepByHand) loadCard();
      open4(r).catch(e => {
        console.error(e);
        const L = $('#n-load');
        if (L) L.remove();
        leaveRide();
        say('Neon Nagar did not open on this device.');
      });
      return true;
    },
    step(r, dt) {
      if (!r.ready || (document.hidden && !window.stepByHand)) return;
      readInput(dt);
      G.time += dt;
      V.uTime.value = G.time % 1200;
      if (G.pulseT > 0) G.pulseT -= dt;
      if (G.chai > 0) G.chai -= dt;
      dayLight(dt);
      weather4(dt);
      const p = G.p,
        u = cam4.position.y < -0.25 && hS(cam4.position.x, cam4.position.z) < -0.4 ? 1 : 0;
      G.under = lerp(G.under || 0, u, ease(dt, 9));
      if (G.under > 0.01) {
        const k = G.under,
          n = 1 - V.uNite.value * 0.55;
        for (const [q, c] of [
          [V.uTop, 1],
          [V.uLow, 0],
          [V.uOpp, 2]
        ])
          q.value.lerp(_ca.copy(under5[c]).multiplyScalar(n), k);
        V.uHz.value = lerp(V.uHz.value, 0.024, k);
        V.uGlow.value.multiplyScalar(1 - k);
      }
      if (G.scan > 0) {
        G.scan += dt * 60;
        V.uScan.value.w = G.scan;
        if (G.scan > 90) {
          G.scan = 0;
          V.uScan.value.w = -1;
        }
      }
      clear4();
      FLT.n = 0;
      if (!G.busy) {
        if (G.shot) {
          IN.jumpHit = IN.jump = IN.run = IN.nitro = IN.x = 0;
          if (!(G.v && CARS[G.v.n].k == 'plane')) IN.y = 0;
        }
        if (G.rail) {
        } else if (G.v) rideStep4(dt);
        else {
          const c = G.up.run;
          if (G.chai > 0) G.up.run = c + 2;
          footStep(dt);
          G.up.run = c;
          blockFeel(p);
        }
        p.x = clamp(p.x, -HM + 20, HM - 20);
        p.z = clamp(p.z, -HM + 20, HM - 20);
        if (G.v) {
          G.v.x = clamp(G.v.x, -HM + 20, HM - 20);
          G.v.z = clamp(G.v.z, -HM + 20, HM - 20);
        }
        trafficStep(dt);
        pedStep(dt);
        beastStep(dt);
        copStep(dt);
        gloopStep(dt);
        pickStep(dt);
        chipStep();
        questStep(dt);
        skyTrains(dt);
        coasterStep(dt);
      }
      fairStep();
      airStep();
      birdStep(dt);
      fishStep(dt);
      podStep(dt);
      whaleStep(dt);
      pearlStep();
      G.rail && !G.shot ? railCamera(dt) : cameraStep(dt);
      cam4.aspect = vw / vh;
      cam4.updateProjectionMatrix();
      cam4.updateMatrixWorld();
      cam4.matrixWorldInverse.copy(cam4.matrixWorld).invert();
      buildStep(dt);
      holoStep(HOLOSP);
      fxStep(dt);
      gpsStep(dt);
      showYou(dt);
      showLife();
      send4();
      FLT.send();
      if (!G.busy) streamIn(1);
      lights5();
      hudStep(dt);
      soundStep(dt);
      IN.horn = 0;
      if (!IN.jump) IN.jumpHit = 0;
      if (!window.stepByHand && (SV.pic == null) | (SV.pic < 0) && ++frame4 > 60) {
        slow4 = pace9 > 0.027 ? slow4 + 1 : max(0, slow4 - 0.5);
        if (slow4 > 70 && AUTO4 > 0) {
          AUTO4--;
          setPic(AUTO4);
          slow4 = 0;
          frame4 = 0;
        }
      }
    },
    pose() {},
    hud: () => ({ v: 0 }),
    end(r) {
      if (r.ready) save4();
      sndStop();
      if (document.pointerLockElement) document.exitPointerLock();
      r.scene = null;
      if (ng) ng.hidden = true;
      const L = $('#n-load');
      if (L) L.remove();
      document.body.classList.remove('inside', 'nagar');
    }
  };
  function paint4(r) {
    if (!r.ready) {
      renderer.setClearColor('#0b0d2a', 1);
      renderer.clear();
      renderer.setClearColor(0, 0);
      return;
    }
    {
      const x = cam4.position.x,
        z = cam4.position.z;
      city5 = sm(-120, 60, rectD(x, z, -760, -900, 1000, 1240));
      V.uGy.value = max(0, hS(G.p.x, G.p.z));
      const at = V.uLampAt.value;
      if (V.uNite.value > 0.01 && (lampDirty || hypot(at.x - x, at.y - z) > 90)) {
        lampDirty = 0;
        at.set(x, z, 640);
        lampPicture(lampList(x, z));
      }
    }
    layGround();
    aimSun4(
      _cd.set(cam4.position.x + sin(G.cam.yaw) * 26, G.p.y, cam4.position.z + cos(G.cam.yaw) * 26).clone(),
      G.v && CARS[G.v.n].air ? 130 : 80
    );
    const inCity = city5 > 0.5;
    if (Q4.mirror && G.under < 0.5 && (inCity ? V.uWet.value > 0.05 : cam4.position.y < 260)) mirrorPass(inCity ? 3 : 0);
    else V.uMirY.value.y = 0;
    renderer.shadowMap.autoUpdate = false;
    if (!Q4.half || frames % 2 == 0) renderer.shadowMap.needsUpdate = true;
    sea4.material.side = G.under > 0.4 ? THREE.BackSide : THREE.FrontSide;
    renderer.render(S4, cam4);
    if (Q4.post) glowPass();
    renderer.shadowMap.autoUpdate = true;
  }
  return { ride: R4, paint: paint4 };
})();
GAMES.nagar = NAGAR.ride;
