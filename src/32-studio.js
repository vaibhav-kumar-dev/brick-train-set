/* ===== Photo and film studio: take pictures of your world, or let a camera crew make a film of it ===== */
const SHAPE3 = {
  wide: ['Wide', 16 / 9, [1920, 1080]],
  classic: ['Classic', 4 / 3, [1440, 1080]],
  square: ['Square', 1, [1080, 1080]],
  tall: ['Phone', 9 / 16, [1080, 1920]]
};
// how the picture is developed: name, what changes in the film light, and nearly the same for devices without it
const TINTS = {
  natural: ['Natural', {}, ''],
  film: ['Film', { sat: 1.12, con: 0.75, vig: 0.34, glow: 0.5, warm: 0.4 }, 'contrast(1.07) sepia(.14)'],
  candy: ['Candy', { sat: 1.42, con: 0.2, glow: 0.65, vig: 0.05 }, 'saturate(1.35)'],
  cool: ['Cool', { sat: 1.05, con: 0.45, warm: -0.9, vig: 0.22 }, 'hue-rotate(8deg) contrast(1.05)'],
  old: ['Old photo', { age: 1, con: 0.5, vig: 0.6 }, 'sepia(.85) contrast(1.05)']
};
const CINE = { photo: ['light', 'shape', 'tint', 'blur', 'words', 'sky'], film: ['light', 'shape', 'tint', 'words', 'music'] },
  CNAME = { light: 'Light', shape: 'Shape', tint: 'Look', blur: 'Blur', words: 'Words', sky: 'Background', music: 'Music' };
let PH = null;
const gl2 = renderer.capabilities.isWebGL2;
// a phone opens its share sheet, where a picture can go straight to the photos; a computer downloads the file
async function keepFile(name, blob) {
  const f = new File([blob], name, { type: blob.type });
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] }))
    try {
      await navigator.share({ files: [f] });
      return true;
    } catch (e) {
      if (e.name == 'AbortError') return false;
    }
  const a = el('a', { href: URL.createObjectURL(blob), download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  return true;
}

/* ----- the panel ----- */
function photoOpen(which, o) {
  if (boss) bossEnd(1);
  if (ride) leaveRide();
  hideCard();
  if (tab) openTab(tab);
  useTool({ k: 'look' });
  setSpin(false);
  const s = store.get('cine') || {},
    one3 = (T, v, d) => (Object.hasOwn(T, v) ? v : d);
  PH = {
    tab: which || 'photo',
    grp: 'light',
    shape: one3(SHAPE3, s.shape, vw < vh ? 'tall' : 'wide'),
    tint: one3(TINTS, s.tint, 'natural'),
    blur: s.blur == null ? 0.3 : clamp(+s.blur || 0, 0, 1),
    words: (o && o.words) || '',
    sky: s.sky ? 1 : 0,
    music: s.music == null ? 1 : s.music ? 1 : 0,
    flight: (o && o.flight) || 'auto',
    at: null,
    on: null,
    hd: HD.on,
    was: goalNight
  };
  if (HD.can && !HD.no && HD.want !== false) HD.on = true;
  document.body.classList.add('cine3');
  $('#cine').hidden = false;
  photoPanel();
  photoFrame();
  wholeSet();
  goal.el = min(goal.el, 0.42);
  goal.d *= 0.82;
  if (!o && vw > 760) say('Turn and zoom until you like the picture. Tap something to make it sharp.', 4200);
}
function photoClose() {
  if (!PH) return;
  const p = PH;
  PH = null;
  if (!p.hd) {
    HD.on = false;
    fxFree();
  }
  store.set('cine', { shape: p.shape, tint: p.tint, blur: p.blur, sky: p.sky, music: p.music });
  canvas.style.filter = $('#sky').style.filter = '';
  document.body.classList.remove('cine3');
  $('#cine').hidden = true;
  if (goalNight != p.was && !p.keep) {
    setNight(p.was);
    marks();
  }
  goal.el = max(goal.el, 0.3);
  insets();
  wholeSet();
}
// the frame shows exactly what will be on the picture
function photoFrame() {
  if (!PH) return;
  const top = $('#cinetop').getBoundingClientRect().bottom + 12,
    low = $('#cinepanel').getBoundingClientRect().top - 14,
    fw = vw - 24,
    fh = max(60, low - top),
    a = SHAPE3[PH.shape][1],
    w = min(fw, fh * a),
    h = w / a,
    x = (vw - w) / 2,
    y = top + (fh - h) / 2;
  PH.box = [x, y, w, h];
  Object.assign($('#shot').style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
  const W1 = $('#shotwords');
  W1.textContent = PH.words;
  W1.style.fontSize = wordSize(PH.words, w, h) + 'px';
  W1.style.bottom = h * 0.055 + 'px';
  inset.l = x;
  inset.r = vw - x - w;
  inset.t = y;
  inset.b = vh - y - h;
  if (mode == 'all') wholeSet();
}
const wordSize = (s, w, h) => min(h * 0.13, (w * 0.9) / max(1, String(s).length * 0.62));
function photoPanel() {
  const p = PH,
    film1 = p.tab == 'film',
    O = $('#cineopts'),
    B = (t, on, f, ic) => {
      const b = el('button', { className: 'opt', attr: { 'aria-pressed': !!on } });
      if (ic) b.innerHTML = icon(ic);
      b.append(el('span', { textContent: t }));
      b.onclick = () => {
        sfx.start();
        sfx.click();
        f();
        photoPanel();
        photoFrame();
      };
      return b;
    };
  if (!CINE[p.tab].includes(p.grp)) p.grp = 'light';
  for (const b of document.querySelectorAll('#cinetabs button')) b.setAttribute('aria-pressed', b.dataset.c == p.tab);
  $('#cinegrps').replaceChildren(
    ...CINE[p.tab].map(g => {
      const b = el('button', { textContent: CNAME[g], attr: { 'aria-pressed': g == p.grp } });
      b.onclick = () => {
        sfx.click();
        p.grp = g;
        photoPanel();
        photoFrame();
      };
      return b;
    })
  );
  const G = {
    light: () =>
      film1
        ? [
            ['auto', 'Day to night', 'spin'],
            ['day', 'Day', 'sun'],
            ['evening', 'Evening', 'dusk'],
            ['night', 'Night', 'moon']
          ].map(([k, n, i]) =>
            B(
              n,
              p.flight == k,
              () => {
                p.flight = k;
                if (k != 'auto') setNight({ day: 0, evening: 0.5, night: 1 }[k]);
              },
              i
            )
          )
        : [
            [0, 'Day', 'sun'],
            [0.5, 'Evening', 'dusk'],
            [1, 'Night', 'moon']
          ]
            .map(([v, n, i]) =>
              B(
                n,
                goalNight == v,
                () => {
                  setNight(v);
                  marks();
                },
                i
              )
            )
            .concat(
              B(
                'Fireworks',
                false,
                () => {
                  p.keep = 0;
                  fireworks(16);
                },
                'star'
              )
            ),
    shape: () =>
      Object.keys(SHAPE3).map(k => {
        const b = B(SHAPE3[k][0], p.shape == k, () => {
            p.shape = k;
          }),
          a = SHAPE3[k][1];
        b.prepend(el('i', { attr: { style: `width:${a >= 1 ? 26 : 26 * a}px;height:${a >= 1 ? 26 / a : 26}px` } }));
        return b;
      }),
    tint: () =>
      Object.keys(TINTS)
        .map(k =>
          B(TINTS[k][0], p.tint == k, () => {
            p.tint = k;
          })
        )
        .concat(
          HD.can
            ? B(
                HD.on ? 'Film light is on' : 'Film light is off',
                HD.on,
                () => {
                  setHD(!HD.on);
                  p.hd = HD.on;
                },
                'bulb'
              )
            : []
        ),
    blur: () => {
      const i = el('input', { type: 'range', min: 0, max: 100, value: p.blur * 100, attr: { 'aria-label': 'Blur' } });
      i.oninput = () => (p.blur = i.value / 100);
      return [
        el('span', { textContent: 'Sharp' }),
        i,
        el('span', { textContent: 'Soft' }),
        el('small', { textContent: 'Tap a train or a house to make it sharp.' })
      ];
    },
    words: () => {
      const i = el('input', {
        id: 'cinewords',
        type: 'text',
        maxLength: 26,
        value: p.words,
        placeholder: film1 ? 'Title of your film' : 'Words on the picture',
        attr: { autocomplete: 'off', 'aria-label': 'Words' }
      });
      i.oninput = () => {
        p.words = i.value;
        photoFrame();
      };
      return [i];
    },
    sky: () => [B('Sky and hills', p.sky, () => (p.sky = 1)), B('Toy table', !p.sky, () => (p.sky = 0))],
    music: () => [B('Music', p.music, () => (p.music = 1), 'sound'), B('Only trains', !p.music, () => (p.music = 0), 'horn')]
  };
  O.replaceChildren(...G[p.grp]());
  $('#snap').hidden = film1;
  $('#filmgo').hidden = !film1;
  $('#filmrec').hidden = !film1 || !canFilm();
  $('#shot').classList.toggle('film', film1);
  canvas.style.filter = HD.on ? '' : TINTS[p.tint][2];
  $('#sky').style.filter = TINTS[p.tint][2];
}
// the lens of this moment
function photoLens(big) {
  const p = PH,
    T = TINTS[p.tint][1];
  camera.getWorldDirection(_b1);
  if (p.on && trains.includes(p.on.t) && p.on.t.path.length) _b2.copy(p.on.t.cars[min(p.on.j, p.on.t.show)].g.position);
  else if (p.at) _b2.copy(p.at);
  else _b2.set(cam.x, cam.y + 1, cam.z);
  const z = max(4, _b2.sub(camera.position).dot(_b1));
  p.z = p.z ? lerp(p.z, z, big ? 1 : 0.2) : z;
  return {
    ...HD,
    ...T,
    ex: 1 + 0.4 * U.uNight.value,
    blur: p.tab == 'photo' && p.blur > 0.02 ? 0.4 + p.blur * 5 : 0,
    most: 0.003 + p.blur * 0.016,
    focus: p.z,
    taps: big ? 90 : 26
  };
}
function photoTap(x, y) {
  const p = PH,
    h = trainAt(x, y);
  if (p.tab != 'photo') return;
  p.on = h ? { t: h.t, j: h.j } : null;
  if (!h) {
    const i = cellAt(x, y, true),
      r = aim(x, y),
      n = r.direction.y < -0.01 ? -r.origin.y / r.direction.y : 0;
    p.at = i >= 0 ? new THREE.Vector3(cx(i), baseY(i) + 2, cz(i)) : n ? r.origin.clone().addScaledVector(r.direction, min(n, 400)) : null;
  }
  const R1 = $('#shotring');
  R1.style.left = x - p.box[0] + 'px';
  R1.style.top = y - p.box[1] + 'px';
  R1.classList.remove('go');
  void R1.offsetWidth;
  R1.classList.add('go');
  sfx.tone(1200, 1200, 0, 0.05, 0.08);
  if (p.blur < 0.02) p.blur = 0.3;
}

/* ----- the photo ----- */
function backdrop(g, w, h) {
  // the coloured table behind the toy, as the page shows it
  const css = getComputedStyle(document.documentElement),
    v = n => css.getPropertyValue(n).trim(),
    dusk = 1 - abs(night - 0.5) * 2,
    dark = smooth(clamp(night * 2 - 1, 0, 1));
  g.save();
  g.translate(w / 2, h * 0.26);
  g.scale(1.2 * w, 0.95 * h);
  const q = g.createRadialGradient(0, 0, 0, 0, 0, 1);
  q.addColorStop(0, v('--sky1') || BASES[base].sky[0]);
  q.addColorStop(0.78, v('--sky2') || BASES[base].sky[1]);
  g.fillStyle = q;
  g.fillRect(-2, -2, 4, 4);
  g.restore();
  if (dusk > 0) {
    const q = g.createLinearGradient(0, 0, 0, h);
    q.addColorStop(0, '#5b3f9e');
    q.addColorStop(0.46, '#f2668b');
    q.addColorStop(0.88, '#ffb45e');
    g.globalAlpha = dusk;
    g.fillStyle = q;
    g.fillRect(0, 0, w, h);
  }
  if (dark > 0) {
    const q = g.createLinearGradient(0, 0, 0, h),
      r = rng(7);
    q.addColorStop(0, '#141a4e');
    q.addColorStop(1, '#3a2f86');
    g.globalAlpha = dark;
    g.fillStyle = q;
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#fff';
    for (let i = 0; i < 130; i++) {
      g.beginPath();
      g.arc(r() * w, r() * h * 0.8, h * (0.0008 + r() * 0.0016), 0, 7);
      g.fill();
    }
  }
  g.globalAlpha = 1;
}
function inkWords(g, s, w, h, y, size, a = 1) {
  if (!s || a <= 0) return;
  g.save();
  g.globalAlpha = a;
  g.font = `400 ${size}px "Titan One","Baloo 2",sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  g.lineJoin = 'round';
  g.lineWidth = size * 0.24;
  g.strokeStyle = '#1f2a5c';
  g.strokeText(s, w / 2, y);
  g.fillStyle = '#ffd640';
  g.fillText(s, w / 2, y);
  g.restore();
}
function bigPicture(w, h) {
  const p = PH,
    f0 = camera.fov,
    k0 = halo.material.uniforms.k.value,
    F = (Math.tan((f0 * PI) / 360) * p.box[3]) / vh,
    cv = el('canvas', { width: w, height: h }),
    g = cv.getContext('2d');
  renderer.setPixelRatio(1);
  renderer.setSize(w, h, false);
  camera.clearViewOffset();
  camera.aspect = w / h;
  camera.fov = (Math.atan(F) * 360) / PI;
  camera.updateProjectionMatrix();
  halo.material.uniforms.k.value = h / 2 / F;
  renderer.shadowMap.autoUpdate = true;
  renderer.shadowMap.needsUpdate = true;
  renderer.render(scene, camera);
  if (gl2)
    try {
      hdDraw(scene, camera, photoLens(1));
    } catch (e) {}
  g.filter = TINTS[p.tint][2] || 'none';
  if (!p.sky) backdrop(g, w, h);
  if (gl2) g.filter = 'none';
  g.drawImage(canvas, 0, 0, w, h);
  g.filter = 'none';
  inkWords(g, p.words, w, h, h - h * 0.055 - wordSize(p.words, w, h) * 0.12, wordSize(p.words, w, h));
  camera.fov = f0;
  halo.material.uniforms.k.value = k0;
  resizeView();
  if (!HD.on) fxFree();
  return cv;
}
function photoShoot() {
  if (!PH || PH.busy) return;
  PH.busy = 1;
  sfx.start();
  sfx.hiss(3000, 1200, 0, 0.08, 0.5, 2);
  sfx.hiss(2400, 900, 0.11, 0.07, 0.4, 2);
  const f = $('#flash');
  f.classList.remove('go');
  void f.offsetWidth;
  f.classList.add('go');
  setTimeout(
    () => {
      if (!PH) return;
      const a = SHAPE3[PH.shape][1],
        most = min(SMALL ? 1920 : 2560, renderer.capabilities.maxTextureSize),
        w = round((a >= 1 ? most : most * a) / 2) * 2,
        h = round((a >= 1 ? most / a : most) / 2) * 2;
      try {
        const cv = bigPicture(w, h);
        cv.toBlob(
          b => {
            PH && (PH.busy = 0);
            if (b) cineShow({ kind: 'photo', blob: b, w, h });
            else say('This device could not make the picture. Try a smaller window.');
          },
          'image/jpeg',
          0.93
        );
      } catch (e) {
        PH.busy = 0;
        resizeView();
        say('This device could not make the picture.');
      }
    },
    CALM ? 0 : 60
  );
}
// the finished picture or film, with everything needed to keep it
let shown = null;
function cineShow(q) {
  const D = $('#cineshow');
  if (shown) URL.revokeObjectURL(shown.url);
  q.url = URL.createObjectURL(q.blob);
  shown = q;
  const film1 = q.kind == 'film',
    m = film1
      ? el('video', { src: q.url, controls: true, loop: true, playsInline: true })
      : el('img', { src: q.url, alt: 'The photo of your railway' });
  q.ext = film1 ? (/mp4/.test(q.blob.type) ? 'mp4' : 'webm') : 'jpg';
  m.style.setProperty('--a', q.w / q.h);
  $('#showpic').replaceChildren(m);
  $('#showhead').textContent = film1 ? 'Your film' : 'Your photo';
  $('#showtip').textContent = `Press Save to keep your ${film1 ? 'film' : 'picture'}.`;
  $('#showsize').textContent = `${q.w} × ${q.h}, ${(q.blob.size / 1e6).toFixed(1)} MB`;
  if (!D.open) D.showModal();
  if (film1) m.play().catch(() => {});
}
async function keepIt() {
  const q = shown,
    name =
      (sign || 'My railway')
        .replace(/[^\w ]+/g, '')
        .trim()
        .toLowerCase()
        .replace(/ +/g, '-') || 'my-railway';
  if (!q) return;
  try {
    if (await keepFile(name + '-' + (q.kind == 'film' ? 'film' : 'photo') + '.' + q.ext, q.blob)) say('Saved');
  } catch (e) {
    say('It was not saved. Press Save again.', 5000);
  }
}

/* ----- the film: a list of shots made for the board that is there ----- */
const _f1 = new THREE.Vector3(),
  _f2 = new THREE.Vector3(),
  _f3 = new THREE.Vector3();
// where the engine is and which way it drives
const noseOf = (t, p, f) => {
  const c = t.cars[0].g,
    y = c.rotation.y;
  p.copy(c.position);
  f.set(sin(y), 0, cos(y)).multiplyScalar(t.dir);
};
// how long can this train be filmed in the open air?
function skyWay(t) {
  if (!t.path.length) return -9;
  let n = t.show * 0.4 + (t.v > 1 ? 2 : -3) + (t.dir > 0 ? 1 : -4) + random(),
    g = t.dir > 0 ? t.path[t.path.length - 1] : t.path[0];
  for (let k = 0; k < 6; k++) {
    const i = g.i;
    if ((hill.tun && hill.tun[i]) || tubeAt(i) || cells[i].h < 0) break;
    n += 1.4;
    const m =
      floor(i / W) * 0 +
      max(
        ...[0, 1, 2, 3].map(d => {
          const j = nb(i, d);
          return j < 0 ? 0 : cells[j].o ? TALLNESS[cells[j].o] || 4 : 0;
        })
      );
    if (m > 10) n -= 0.5;
    const h = t.dir > 0 ? ahead(g, t) : behind(g, t);
    if (!h) break;
    g = h;
  }
  return n;
}
const starTrain = r => {
  const L = trains
    .filter(t => t.path.length)
    .map(t => [t, skyWay(t) - (t == r.star ? 3 : 0) - (t == r.star2 ? 1.5 : 0)])
    .sort((a, b) => b[1] - a[1]);
  r.star2 = r.star;
  return (r.star = L[0] && L[0][0]);
};
// lift the camera until nothing stands between it and what it looks at
function seeOver(r, dt, most = 30) {
  const P = r.P,
    L = r.L;
  let need = 0;
  for (const q of [1, 0.84, 0.68, 0.52, 0.38, 0.26]) {
    const x = lerp(L.x, P.x, q),
      z = lerp(L.z, P.z, q),
      h = topAt(x, z) + (q == 1 ? 1.4 : 0.5);
    if (h > lerp(L.y, P.y, q)) need = max(need, L.y + (h - L.y) / q - P.y);
  }
  need = min(need, most);
  r.lift = r.lift == null ? need : lerp(r.lift, need, ease(dt, need > r.lift ? 5 : 1.4));
  P.y += r.lift;
}
const SIGHTS = [
  'taj',
  'eiffel',
  'castle',
  'palace',
  'colosseum',
  'petra',
  'machu',
  'chichen',
  'pyramids',
  'ferris',
  'volcano',
  'lighthouse',
  'tower',
  'mill',
  'balloon',
  'xmas',
  'dino',
  'fountain',
  'market',
  'house'
];
function crew(o) {
  const L = [],
    big = hypot(W * R, H * R),
    X = W * R,
    Z = H * R,
    add = (d, light, cam3, start, soft) => L.push({ d, light, cam: cam3, start, soft }),
    orbit = (r, az, el1, d, y) => {
      r.P.set(sin(az) * cos(el1) * d, sin(el1) * d + y, cos(az) * cos(el1) * d);
      r.L.set(0, y, 0);
    };
  const thing3 = SIGHTS.map(k => cells.findIndex((c, i) => c.o == k && c.g != 4))
    .filter(i => i >= 0)
    .slice(0, 2);
  // 1. over the edge of the board, up and round: this is the place
  add(6, 0, (r, s, u) => {
    const k = smooth(u);
    orbit(r, 0.72 - k * 0.5, lerp(0.07, 0.36, k), big * lerp(1.02, 1.42, k), 4);
    r.fov = lerp(42, 36, k);
  });
  // 2. a train comes towards you
  add(
    4,
    0,
    (r, s, u, t, dt) => {
      const T1 = s.t;
      if (!T1 || !T1.path.length) return;
      noseOf(T1, _f1, _f2);
      const a = _f2,
        b = _f3.set(a.z, 0, -a.x);
      r.P.copy(_f1)
        .addScaledVector(a, lerp(17, 10.5, u))
        .addScaledVector(b, s.side * 2);
      r.P.y += 2.7;
      r.L.copy(_f1).addScaledVector(a, 1.2);
      r.L.y += 2.1;
      r.fov = 43;
      seeOver(r, dt, 14);
    },
    (r, s) => {
      s.t = starTrain(r);
      s.side = random() < 0.5 ? 1 : -1;
    },
    1.5
  );
  // 3. beside it, from the last wagon to the engine
  add(
    4,
    0,
    (r, s, u, t, dt) => {
      const T1 = s.t;
      if (!T1 || !T1.path.length) return;
      noseOf(T1, _f1, _f2);
      const a = _f2,
        b = _f3.set(a.z, 0, -a.x),
        l = T1.len;
      r.P.copy(_f1)
        .addScaledVector(a, lerp(-l * 0.75, 3.5, smooth(u)))
        .addScaledVector(b, s.side * 9.5);
      r.P.y += 3.2;
      r.L.copy(_f1).addScaledVector(a, lerp(-l * 0.45, 0, smooth(u)));
      r.L.y += 1.6;
      r.fov = 47;
      seeOver(r, dt, 20);
    },
    (r, s) => {
      // which train, and from which side, can be seen best?
      let best = 1e9;
      const P = _f1,
        F = _f2;
      for (const T1 of trains)
        if (T1.path.length) {
          noseOf(T1, P, F);
          const l = T1.len,
            way = max(0, 8 - skyWay(T1)) * 1.5 + (T1 == r.star ? 4 : 0) + (T1.v > 1 ? 0 : 6);
          for (const q of [1, -1]) {
            let n = way;
            for (const [a, b, h] of [
              [-l * 0.75, 9.5, 2.4],
              [-l * 0.4, 9.5, 2.4],
              [0, 9.5, 2.4],
              [4, 9.5, 2.4],
              [10, 9.5, 2.4],
              [16, 9.5, 2.4],
              [-l * 0.4, 5.5, 1.6],
              [0, 5.5, 1.6],
              [6, 5.5, 1.6],
              [12, 5.5, 1.6]
            ])
              n += max(0, topAt(P.x + F.x * a + F.z * b * q, P.z + F.z * a - F.x * b * q) - P.y - h);
            if (n < best) {
              best = n;
              s.t = T1;
              s.side = q;
            }
          }
        }
      r.star2 = r.star;
      r.star = s.t;
    },
    1.2
  );
  // 4. round something worth seeing
  for (const i of thing3.slice(0, 1))
    add(
      4,
      0,
      (r, s, u, t, dt) => {
        const h = TALLNESS[cells[i].o] || 5,
          a = s.a + u * 0.75;
        r.L.set(cx(i), baseY(i) + h * 0.52, cz(i));
        r.P.set(cx(i) + sin(a) * (10 + h * 0.75), baseY(i) + h * 0.5 + 1.5 + u * 1.5, cz(i) + cos(a) * (10 + h * 0.75));
        r.fov = 46;
        seeOver(r, dt, 16);
      },
      (r, s) => {
        let b = 1e9;
        for (let k = 0; k < 12; k++) {
          const a = (k * PI) / 6;
          let n = 0;
          for (const q of [0.3, 0.7]) n += max(0, topAt(cx(i) + sin(a + q) * 15, cz(i) + cos(a + q) * 15) - 2);
          if (n < b) {
            b = n;
            s.a = a;
          }
        }
      }
    );
  // 5. a drone flies low over roofs and trees
  add(
    4,
    0.5,
    (r, s, u, t, dt) => {
      const x = lerp(-X * 0.82, X * 0.62, u),
        z = lerp(Z * 0.72, -Z * 0.5, u) + sin(u * 5) * 4,
        dx = (X * 1.44) / 4,
        dz = (-Z * 1.22) / 4 + cos(u * 5) * 5,
        l = hypot(dx, dz);
      let h = 0;
      for (const q of [0, 6, 12, 18]) h = max(h, topAt(x + (dx / l) * q, z + (dz / l) * q));
      s.y = s.y == null ? h + 5 : lerp(s.y, h + 4.6, ease(dt, 2.6));
      r.P.set(x, s.y, z);
      r.L.set(x + (dx / l) * 18, s.y - 5, z + (dz / l) * 18);
      r.fov = 62;
      r.roll = cos(u * 5) * 0.09;
    },
    (r, s) => (s.y = null)
  );
  // 6. down the big drop of the roller coaster
  if (coasters.length)
    add(
      4,
      0.5,
      (r, s, u, t, dt) => {
        const k = coasters[0],
          a = k.at(k.s - 11, _ax),
          up = a.y;
        r.P.copy(a.p).addScaledVector(up, 4.9);
        const b = k.at(k.s + 6, _ax);
        r.L.copy(b.p).addScaledVector(b.y, 0.8);
        r.up.lerp(_f1.set(up.x, up.y, up.z).normalize(), s.first ? 1 : ease(dt, 5));
        s.first = 0;
        r.fov = 64;
      },
      (r, s) => {
        s.first = 1;
        const k = coasters[0];
        k.wait = 0;
        k.push = 1;
      }
    );
  // 7. on the roof of the engine
  add(
    4,
    0.5,
    (r, s, u, t, dt) => {
      const T1 = s.t;
      if (!T1 || !T1.path.length) return;
      noseOf(T1, _f1, _f2);
      const y = atan2(_f2.x, _f2.z);
      s.y = s.y == null ? y : s.y + atan2(sin(y - s.y), cos(y - s.y)) * ease(dt, 6);
      _f2.set(sin(s.y), 0, cos(s.y));
      r.P.copy(_f1).addScaledVector(_f2, -5.4);
      r.P.y += 6.2;
      r.L.copy(_f1).addScaledVector(_f2, 13);
      r.L.y += 1.4;
      r.fov = 62;
    },
    (r, s) => {
      s.t = starTrain(r);
      s.y = null;
    }
  );
  // 8. into the sea
  {
    const F = cells
      .map((c, i) => i)
      .filter(
        i =>
          cells[i].g == 4 &&
          cells[i].o &&
          !cells[i].t &&
          ![
            [-2, 0],
            [-1, 0],
            [1, 0],
            [2, 0],
            [0, 1],
            [0, -1],
            [0, 2]
          ].some(([x, z]) => {
            const j = at((i % W) + x, floor(i / W) + z);
            return j < 0 || cells[j].g != 4 || cells[j].t;
          })
      )
      .sort((a, b) => (TALLNESS[cells[b].o] || THINGS[cells[b].o].tall || 0) - (TALLNESS[cells[a].o] || THINGS[cells[a].o].tall || 0));
    if (F.length)
      add(
        4,
        0.5,
        (r, s, u) => {
          const i = F[0],
            k = smooth(clamp(u * 1.25, 0, 1)),
            a = s.a + u * 0.5;
          r.L.set(cx(i), lerp(-3, SEA + 4.6, k), cz(i));
          r.P.set(cx(i) + sin(a) * lerp(26, 10, k), lerp(8, SEA + 6.4, k), cz(i) + cos(a) * lerp(26, 10, k));
          r.fov = 58;
        },
        (r, s) => (s.a = 0.4)
      );
  }
  // 9. night, lamps and fireworks
  add(
    8,
    1,
    (r, s, u) => {
      const k = smooth(u);
      orbit(r, -0.35 + k * 0.7, lerp(0.2, 0.46, k), big * lerp(1.1, 1.75, k), 5 + k * 5);
      r.fov = 40;
    },
    r => fireworks(9)
  );
  return L;
}
GAMES.movie = {
  n: 'Film',
  unit: '',
  tip: ['', ''],
  hud: () => ({ v: 0 }),
  keys: (r, k) => (k == 'escape' || (!r.o.rec && (k == ' ' || k == 'enter'))) && (GAMES.movie.over(r, 1), true),
  start(r, o) {
    if (!trains.some(t => t.path.length)) {
      say('Put a train on the track first.');
      return false;
    }
    Object.assign(r, {
      o,
      list: crew(o),
      i: -1,
      time: 0,
      P: new THREE.Vector3(),
      L: new THREE.Vector3(),
      up: new THREE.Vector3(0, 1, 0),
      fov: 40,
      roll: 0,
      lift: null,
      bar: 0,
      was: goalNight,
      ran: running,
      cap: ['', '', 0],
      hd: HD.on
    });
    r.len = r.list.reduce((n, s) => n + s.d, 0);
    r.bars = round(r.len / 2);
    if (HD.can && !HD.no && HD.want !== false) HD.on = true;
    r.lens = { ...HD, vig: 0.22, con: 0.42, ...TINTS[o.tint || 'natural'][1], blur: 0, taps: 26, most: 0.011 };
    setGo(true);
    trains.forEach(t => (t.hold = false));
    r.only = !o.music;
    sfx.soft = o.music ? 0.42 : 0.2;
    document.body.classList.add('movie3');
    $('#movie').hidden = false;
    $('#movie').classList.toggle('rec', !!o.rec);
    $('#moviestop').textContent = o.rec ? 'Stop filming' : 'Stop';
    blend = 1;
    if (o.rec) o.plan ? cutStart(r, o.plan) : reelStart(r);
    if (sfx.ok) r.a0 = o.plan ? 0 : sfx.ac.currentTime + 0.12;
  },
  step(r, dt) {
    const a = r.a0 != null && sfx.ok && !window.stepByHand && !(reel && reel.cut) ? sfx.ac.currentTime - r.a0 : null;
    r.time += dt;
    if (a != null && abs(a - r.time) > 0.12) r.time = max(0, a);
    const t = r.time;
    if (t > r.len + 0.3) return this.over(r);
    let i = 0,
      s0 = 0;
    while (i < r.list.length - 1 && t >= s0 + r.list[i].d) s0 += r.list[i++].d;
    const s = r.list[i],
      u = clamp((t - s0) / s.d, 0, 1);
    if (i != r.i) {
      r.i = i;
      r.cut = r.key = 1;
      r.lift = null;
      r.roll = 0;
      r.up.set(0, 1, 0);
      const n = { day: 0, evening: 0.5, night: 1 }[r.o.flight],
        v = n == null ? s.light : n;
      if (goalNight != v) {
        setNight(v);
        night = goalNight;
        paintSky();
        daylight(0);
      }
      if (s.start) s.start(r, s);
    }
    s.cam(r, s, u, t - s0, dt);
    r.lens.ex = 1 + 0.35 * U.uNight.value;
    r.lens.focus = max(4, r.P.distanceTo(r.L));
    r.lens.blur = s.soft && HD.on ? s.soft : 0;
    while (r.bar < r.bars && t > r.bar * 2 - 0.5) filmBar(r, r.bar++);
    const name = r.o.words || sign || 'My railway',
      e = r.len - t;
    r.cap[0] = t < 6 || e < 6.2 ? name : '';
    r.cap[1] = e < 6.2 ? 'Made with Brick train set' : '';
    r.cap[2] =
      t < 6
        ? smooth(clamp((t - 1) / 0.8, 0, 1)) * smooth(clamp((5.6 - t) / 0.7, 0, 1))
        : e < 6.2
          ? smooth(clamp((6.2 - e) / 0.9, 0, 1))
          : 0;
    r.dark = max(1 - clamp(t / 0.9, 0, 1), 1 - clamp(e / 1.1, 0, 1));
    const c = $('#movcap'),
      v = r.cap[2].toFixed(2);
    if (c.dataset.v != v + r.cap[0]) {
      c.dataset.v = v + r.cap[0];
      c.style.opacity = v;
      if (r.cap[0]) {
        c.firstElementChild.textContent = r.cap[0];
        c.firstElementChild.style.fontSize = min(vh * 0.13, (vw * 0.86) / max(4, r.cap[0].length * 0.62)) + 'px';
        c.lastElementChild.textContent = r.cap[1];
      }
    }
    $('#movdark').style.opacity = r.dark.toFixed(2);
  },
  pose(r, o) {
    _mm.lookAt(r.P, r.L, r.up);
    o.q.setFromRotationMatrix(_mm);
    if (r.roll) o.q.multiply(_qa.setFromAxisAngle(_p1.set(0, 0, 1), r.roll));
    o.p.copy(r.P);
    const tall = vw < vh;
    o.fov = tall ? min(88, r.fov * 1.42) : r.fov;
  },
  over(r, stop) {
    if (r.fin) return;
    r.fin = 1;
    const o = r.o;
    if (r.rec) r.rec.stop(stop);
    leaveRide();
    if (o.back) photoOpen('film', o);
  },
  end(r) {
    sfx.soft = 1;
    document.body.classList.remove('movie3');
    $('#movie').hidden = true;
    showT = 0;
    if (r.rec) r.rec.close();
    if (r.tuneGain && !(r.rec && r.rec.cut)) {
      const g = r.tuneGain,
        n = sfx.ac.currentTime;
      g.gain.cancelScheduledValues(n);
      g.gain.setTargetAtTime(0, n, 0.12);
      setTimeout(() => g.disconnect(), 1500);
    }
    if (goalNight != r.was) {
      setNight(r.was);
      night = goalNight;
      paintSky();
      marks();
    }
    if (!r.ran) setGo(false);
    if (!r.hd && HD.on) {
      HD.on = false;
      fxFree();
    }
  }
};
function filmStart(rec) {
  const p = PH;
  if (!p || p.busy) return;
  if (cutting) return say('One moment, the last film is nearly ready.');
  sfx.start();
  const wait = [],
    o = { rec: rec ? p.shape : 0, tint: p.tint, words: p.words, flight: p.flight, music: p.music, back: 1 },
    go = () => {
      if (PH != p) return;
      p.busy = 0;
      if (rec && !o.plan && !reelKind()) {
        $('#filmrec').hidden = true;
        return say('This browser cannot make a video file.', 4500);
      }
      photoClose();
      startRide('movie', o);
    };
  if (sfx.ac && sfx.ac.state != 'running') wait.push(Promise.race([sfx.ac.resume(), new Promise(f => setTimeout(f, 400))]));
  if (rec) wait.push(filmPlan(p.shape).then(q => (o.plan = q)));
  if (!wait.length) return go();
  p.busy = 1;
  Promise.all(wait).then(go, go);
}

/* ----- the music of the film: 120 beats a minute, two seconds a bar, all of it made here ----- */
const TUNE = {
  ch: [
    [48, [60, 64, 67]],
    [47, [59, 62, 67]],
    [45, [60, 64, 69]],
    [41, [60, 65, 69]],
    [48, [60, 64, 67]],
    [43, [59, 62, 67]],
    [41, [57, 60, 65]],
    [43, [59, 62, 65]]
  ],
  a: ['76.79.8179..', '74.79.7774..', '72.76.8179..', '77.81.7977..', '76.79.8184..', '83.79.7779..', '81..7977.74.', '79....7179..']
};
function filmBar(r, b, ac = sfx.ac) {
  if ((ac == sfx.ac && !sfx.ok) || r.a0 == null) return;
  if (!r.tuneGain) {
    r.tuneGain = ac.createGain();
    r.tuneGain.gain.value = 1.3;
    r.tuneGain.connect(sfx.out);
  }
  const T0 = r.a0 + b * 2,
    last = b >= r.bars - 4,
    end = b == r.bars - 1,
    [root, chord] = end ? [48, [60, 64, 67, 72]] : TUNE.ch[b % 8],
    hz = m => 440 * 2 ** ((m - 69) / 12),
    note = (m, t, d, v, type, at0 = 0.006, cut = 0) => {
      const n = T0 + t,
        o = ac.createOscillator(),
        g = ac.createGain();
      o.type = type;
      o.frequency.value = hz(m);
      g.gain.setValueAtTime(0.0001, n);
      g.gain.exponentialRampToValueAtTime(v, n + at0);
      g.gain.exponentialRampToValueAtTime(0.0001, n + d);
      if (cut) {
        const f = ac.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.setValueAtTime(cut, n);
        f.frequency.exponentialRampToValueAtTime(max(200, cut * 0.3), n + d);
        o.connect(f);
        f.connect(g);
      } else o.connect(g);
      g.connect(r.tuneGain);
      o.start(n);
      o.stop(n + d + 0.02);
    },
    tick = (t, f, d, v, q = 1) => {
      const n = T0 + t,
        s = ac.createBufferSource(),
        w = ac.createBiquadFilter(),
        g = ac.createGain();
      s.buffer = sfx.noise;
      w.type = 'bandpass';
      w.frequency.value = f;
      w.Q.value = q;
      g.gain.setValueAtTime(v, n);
      g.gain.exponentialRampToValueAtTime(0.0001, n + d);
      s.connect(w);
      w.connect(g);
      g.connect(r.tuneGain);
      s.start(n, random() * 0.4);
      s.stop(n + d + 0.02);
    },
    kick = t => {
      const n = T0 + t,
        o = ac.createOscillator(),
        g = ac.createGain();
      o.frequency.setValueAtTime(140, n);
      o.frequency.exponentialRampToValueAtTime(44, n + 0.13);
      g.gain.setValueAtTime(0.5, n);
      g.gain.exponentialRampToValueAtTime(0.0001, n + 0.22);
      o.connect(g);
      g.connect(r.tuneGain);
      o.start(n);
      o.stop(n + 0.24);
    };
  if (r.only) {
    // no music, only the wheels: chuff, chuff, and the gaps between the rails
    if (end) return tick(0, 1500, 1.9, 0.3, 0.5);
    const k = b < 1 ? 0.8 : 1.6;
    for (let i = 0; i < 8; i++) tick(i * 0.25, i % 2 ? 2100 : 1250, i % 2 ? 0.12 : 0.19, (i % 4 ? 0.16 : 0.3) * k, 0.9);
    for (const t of [0.1, 0.21, 1.1, 1.21]) tick(t, 780, 0.045, 0.34 * k, 2.5);
    return;
  }
  if (end) {
    note(root, 0, 2.2, 0.3, 'triangle');
    chord.forEach((m, i) => {
      note(m, i * 0.03, 2.4, 0.13, 'triangle', 0.01, 3200);
      note(m + 12, i * 0.03, 1.8, 0.05, 'sine');
    });
    tick(0, 6000, 1.6, 0.25, 0.5);
    kick(0);
    return;
  }
  // the wheels: chuff, chuff, chuff
  for (let i = 0; i < 8; i++) tick(i * 0.25, i % 2 ? 2600 : 1500, i % 2 ? 0.06 : 0.1, (i % 4 ? 0.1 : 0.2) * (b < 1 ? 0.6 : 1), 1.1);
  if (b < 1) {
    note(root + 12, 0, 1.8, 0.16, 'triangle', 0.3);
    return;
  }
  kick(0);
  kick(1);
  if (b > 2) {
    tick(0.5, 1800, 0.13, 0.26, 0.7);
    tick(1.5, 1800, 0.13, 0.26, 0.7);
  }
  if (b > 2) for (let i = 0; i < 16; i++) tick(i * 0.125, 8200, 0.035, i % 4 == 2 ? 0.09 : 0.04, 1.4);
  for (const [t, m, d] of [
    [0, root, 0.42],
    [0.5, root + 7, 0.2],
    [0.75, root, 0.2],
    [1, root, 0.42],
    [1.5, root + 12, 0.2],
    [1.75, root + 7, 0.2]
  ])
    note(m, t, d, 0.27, 'triangle', 0.008, 900);
  for (const t of [0.25, 0.75, 1.25, 1.75]) chord.forEach((m, i) => note(m, t + i * 0.012, 0.2, 0.07, 'sawtooth', 0.004, 2400));
  if (b > 1) {
    const s = TUNE.a[b % 8].match(/\d\d|\./g);
    s.forEach((q, i) => {
      if (q == '.') return;
      const m = +q,
        t = i * 0.25;
      if (t >= 2) return;
      note(m, t, 0.5, 0.15, 'sine', 0.004);
      note(m + 12, t, 0.3, 0.05, 'sine', 0.003);
      note(m, t, 0.16, 0.04, 'square', 0.003, 3000);
      if (last) note(m + 7 > 90 ? m - 5 : m + 12, t + 0.125, 0.22, 0.035, 'sine');
    });
  }
  if (b == r.bars - 5) {
    const n = T0,
      s = ac.createBufferSource(),
      w = ac.createBiquadFilter(),
      g = ac.createGain();
    s.buffer = sfx.noise;
    s.loop = true;
    w.type = 'bandpass';
    w.frequency.setValueAtTime(300, n);
    w.frequency.exponentialRampToValueAtTime(6000, n + 2);
    g.gain.setValueAtTime(0.0001, n);
    g.gain.exponentialRampToValueAtTime(0.24, n + 1.95);
    g.gain.exponentialRampToValueAtTime(0.0001, n + 2.1);
    s.connect(w);
    w.connect(g);
    g.connect(r.tuneGain);
    s.start(n);
    s.stop(n + 2.2);
  }
  if (b == r.bars - 4) tick(0, 5200, 1.3, 0.3, 0.5);
}

/* ----- the film as a video file ----- */
const REELS = [
    'video/mp4;codecs=avc1.640028,mp4a.40.2',
    'video/mp4;codecs=avc1.42E01F,mp4a.40.2',
    'video/mp4',
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm'
  ],
  reelKind = () => {
    try {
      return REELS.find(t => MediaRecorder.isTypeSupported(t));
    } catch (e) {
      return '';
    }
  },
  canFilm = () => canCut() || !!(HTMLCanvasElement.prototype.captureStream && reelKind());
let reel = null;
function reelStart(r) {
  if (pace9 > 1 / 26 && HD.on) {
    HD.on = false;
    fxFree();
  }
  const q = pace9 > 1 / 22 ? 0.5 : SMALL || lean || pace9 > 1 / 38 ? 2 / 3 : 1,
    [w, h] = SHAPE3[r.o.rec][2].map(n => round((n * q) / 2) * 2),
    cv = $('#reel'),
    g = cv.getContext('2d', { alpha: false }),
    parts = [];
  cv.width = w;
  cv.height = h;
  cv.hidden = false;
  reel = { w, h, cv, g, r };
  resizeView();
  const st = cv.captureStream(30);
  let to = null;
  if (sfx.ac && sfx.comp)
    try {
      to = sfx.ac.createMediaStreamDestination();
      sfx.comp.connect(to);
      st.addTrack(to.stream.getAudioTracks()[0]);
    } catch (e) {
      to = null;
    }
  const m = new MediaRecorder(st, { mimeType: reelKind(), videoBitsPerSecond: w * h * 6.2, audioBitsPerSecond: 160000 });
  m.ondataavailable = e => {
    if (e.data && e.data.size) parts.push(e.data);
  };
  let drop = 0;
  const hidden = () => {
    if (document.hidden && ride == r) {
      drop = 1;
      GAMES.movie.over(r, 1);
      say('Filming stopped because the page was hidden. Keep it open while the film is made.', 5500);
    }
  };
  document.addEventListener('visibilitychange', hidden);
  m.onstop = () => {
    document.removeEventListener('visibilitychange', hidden);
    st.getTracks().forEach(t => t.stop());
    if (to)
      try {
        sfx.comp.disconnect(to);
      } catch (e) {}
    if (drop || r.time < 5) return;
    const b = new Blob(parts, { type: (m.mimeType || 'video/webm').split(';')[0] });
    if (b.size > 2000) cineShow({ kind: 'film', blob: b, w, h });
  };
  m.start(500);
  r.rec = {
    m,
    stop() {
      if (m.state != 'inactive') m.stop();
    },
    close() {
      this.stop();
      cv.hidden = true;
      reel = null;
      resizeView();
    }
  };
}
// one picture of the film: the world, black bars, the title, the dark at the beginning and the end
function reelFrame() {
  const { g, w, h, r } = reel,
    b = w > h ? h * 0.075 : 0;
  g.fillStyle = '#0d1020';
  g.fillRect(0, 0, w, h);
  g.filter = HD.on ? 'none' : TINTS[r.o.tint][2] || 'none';
  g.drawImage(canvas, 0, 0, w, h);
  g.filter = 'none';
  if (b) {
    g.fillStyle = '#0d1020';
    g.fillRect(0, 0, w, b);
    g.fillRect(0, h - b, w, b);
  }
  const [a, c, k] = r.cap;
  if (a && k > 0) {
    const z = min(h * 0.13, (w * 0.86) / max(4, a.length * 0.62)),
      y = h * 0.5 + z * 0.3;
    inkWords(g, a, w, h, y, z, k);
    if (c) {
      g.save();
      g.globalAlpha = k;
      g.font = `700 ${max(16, z * 0.3)}px "Baloo 2",sans-serif`;
      g.textAlign = 'center';
      g.fillStyle = '#fff';
      g.shadowColor = '#1f2a5c';
      g.shadowBlur = z * 0.14;
      g.fillText(c, w / 2, y + z * 0.72);
      g.restore();
    }
  }
  if (r.dark > 0) {
    g.globalAlpha = min(1, r.dark);
    g.fillStyle = '#0d1020';
    g.fillRect(0, 0, w, h);
    g.globalAlpha = 1;
  }
  if (reel.cut) reel.add();
}
