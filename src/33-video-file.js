/* ===== The film as a video file, made picture by picture: it runs smoothly however long one picture takes on this device ===== */

/* ----- a small writer for .mp4 files: one track of pictures, one track of sound ----- */
const n2 = v => [(v >> 8) & 255, v & 255],
  n4 = v => [(v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255],
  n4s = a => a.flatMap(n4),
  abc = s => [...s].map(c => c.charCodeAt(0)),
  zero = n => Array(n).fill(0),
  u8 = d => (d instanceof ArrayBuffer ? new Uint8Array(d) : new Uint8Array(d.buffer, d.byteOffset, d.byteLength));
const box4 = (name, ...p) => {
    const b = p.flat();
    return n4(b.length + 8).concat(abc(name), b);
  },
  full4 = (name, f, ...p) => box4(name, n4(f), ...p),
  tag4 = (t, b) => [t, 128, 128, 128, b.length, ...b];
const runs4 = a => {
  const o = [];
  for (const v of a)
    if (o.length && o[o.length - 1][1] === v) o[o.length - 1][0]++;
    else o.push([1, v]);
  return o;
};
const PLAIN4 = n4s([65536, 0, 0, 0, 65536, 0, 0, 0, 1073741824]),
  TONE4 = {
    rgb: 0,
    bt709: 1,
    bt470bg: 5,
    smpte170m: 6,
    linear: 8,
    bt2020: 9,
    'bt2020-ncl': 9,
    smpte432: 12,
    'iec61966-2-1': 13,
    pq: 16,
    hlg: 18
  };
// v: { w, h, fps, codec, desc, color, list: [{ b, key, t }] } with t counted in pictures; a: { rate, codec, desc, list: [{ b, d }] } with d counted in samples
function mp4(v, a) {
  const avc = /^avc/.test(v.codec),
    aac = /^mp4a/.test(a.codec),
    C = v.color || {},
    tone = (k, d) => (TONE4[C[k]] == null ? d : TONE4[C[k]]),
    prim = tone('primaries', 1),
    curve = tone('transfer', 1),
    mix = tone('matrix', 1),
    wide4 = C.fullRange ? 1 : 0,
    late = max(0, ...v.list.map((s, i) => i - s.t)),
    H = !aac && a.desc && a.desc.length > 18 ? new DataView(a.desc.buffer, a.desc.byteOffset) : null,
    skip = aac ? 0 : H ? H.getUint16(10, true) : 312;
  const eyes = [zero(6), n2(1), zero(16), n2(v.w), n2(v.h), n4s([4718592, 4718592, 0]), n2(1), zero(32), n2(24), n2(65535)],
    ears = [zero(6), n2(1), zero(8), n2(2), n2(16), zero(4), n4(a.rate * 65536)],
    [, prof, lev, deep] = v.codec.split('.').map(Number);
  const tr = [
    {
      kind: 'vide',
      scale: v.fps * 1000,
      list: v.list.map((s, i) => ({ b: s.b, key: s.key, d: 1000, c: (s.t - i + late) * 1000 })),
      from: late * 1000,
      head: full4('vmhd', 1, zero(8)),
      what: box4(
        avc ? 'avc1' : 'vp09',
        ...eyes,
        avc
          ? box4('avcC', [...v.desc])
          : full4('vpcC', 1 << 24, [prof || 0, lev || 40, ((deep || 8) << 4) | 2 | wide4, prim, curve, mix, 0, 0]),
        box4('colr', abc('nclx'), n2(prim), n2(curve), n2(mix), [wide4 << 7])
      )
    },
    {
      kind: 'soun',
      scale: a.rate,
      list: a.list,
      from: skip,
      head: full4('smhd', 0, zero(4)),
      what: box4(
        aac ? 'mp4a' : 'Opus',
        ...ears,
        aac
          ? full4(
              'esds',
              0,
              tag4(3, [0, 2, 0, ...tag4(4, [64, 21, 0, 0, 0, ...n4(160000), ...n4(160000), ...tag4(5, [...a.desc])]), ...tag4(6, [2])])
            )
          : box4('dOps', [0, 2], n2(skip), n4(a.rate), [0, 0, 0])
      )
    }
  ].filter(q => q.list.length);
  // one second of pictures, one second of sound, and so on
  for (const q of tr) {
    let t = 0,
      g = -1;
    q.cut = [];
    for (const s of q.list) {
      const k = floor(t / q.scale);
      if (k != g) {
        q.cut.push([]);
        g = k;
      }
      q.cut[q.cut.length - 1].push(s);
      t += s.d;
    }
    q.ms = round(((q.kind == 'soun' ? t - q.from : t) / q.scale) * 1000);
    q.t = t;
    q.at = [];
  }
  const body = [];
  let pos = 0;
  for (let k = 0; k < max(...tr.map(q => q.cut.length)); k++)
    for (const q of tr)
      if (q.cut[k]) {
        q.at.push(pos);
        for (const s of q.cut[k]) {
          body.push(s.b);
          pos += s.b.length;
        }
      }
  const len = max(...tr.map(q => q.ms)),
    table = (name, L) => full4(name, 0, n4(L.length), n4s(L.flat())),
    first = q => {
      let n = 1;
      return runs4(q.cut.map(g => g.length)).map(([c, s]) => {
        const e = [n, s, 1];
        n += c;
        return e;
      });
    };
  const moov = base =>
    box4(
      'moov',
      full4('mvhd', 0, zero(8), n4s([1000, len, 65536]), n2(256), zero(10), PLAIN4, zero(24), n4(tr.length + 1)),
      ...tr.map((q, i) => {
        const pic = q.kind == 'vide';
        return box4(
          'trak',
          full4(
            'tkhd',
            3,
            zero(8),
            n4s([i + 1, 0, q.ms]),
            zero(10),
            n2(pic ? 0 : 1),
            n2(pic ? 0 : 256),
            zero(2),
            PLAIN4,
            n4s(pic ? [v.w * 65536, v.h * 65536] : [0, 0])
          ),
          box4('edts', full4('elst', 0, n4s([1, q.ms, q.from, 65536]))),
          box4(
            'mdia',
            full4('mdhd', 0, zero(8), n4s([q.scale, q.t]), [85, 196, 0, 0]),
            full4('hdlr', 0, zero(4), abc(q.kind), zero(12), abc(pic ? 'Pictures\0' : 'Sound\0')),
            box4(
              'minf',
              q.head,
              box4('dinf', full4('dref', 0, n4(1), full4('url ', 1))),
              box4(
                'stbl',
                full4('stsd', 0, n4(1), q.what),
                table('stts', runs4(q.list.map(s => s.d))),
                pic && q.list.some(s => s.c) ? table('ctts', runs4(q.list.map(s => s.c))) : [],
                pic
                  ? table(
                      'stss',
                      q.list.flatMap((s, n) => (s.key ? [n + 1] : []))
                    )
                  : [],
                table('stsc', first(q)),
                full4('stsz', 0, n4s([0, q.list.length]), n4s(q.list.map(s => s.b.length))),
                table(
                  'stco',
                  q.at.map(p => p + base)
                )
              )
            )
          )
        );
      })
    );
  const top = box4('ftyp', abc('isom'), n4(512), abc('isomiso2' + (avc ? 'avc1' : 'iso6') + 'mp41')),
    base = top.length + moov(0).length + 8;
  return new Blob([new Uint8Array([...top, ...moov(base), ...n4(pos + 8), ...abc('mdat')]), ...body], { type: 'video/mp4' });
}

/* ----- which film can this device make? ----- */
const canCut = () => !!(window.VideoEncoder && window.VideoFrame && window.AudioEncoder && window.AudioData && window.OfflineAudioContext),
  SOUND4 = 48000;
const KINDS4 = [
  ['avc1.64002a', 'avc1.640028', 'avc1.4d002a', 'avc1.4d0028', 'avc1.42e02a', 'avc1.42e028', 'avc1.42001f'],
  ['vp09.00.41.08', 'vp09.00.40.08']
];
async function filmPlan(shape) {
  if (!canCut()) return null;
  const crawl = pace9 > 1 / 6,
    k = crawl ? 0.5 : pace9 > 1 / (SMALL ? 40 : 22) ? 2 / 3 : 1,
    [w, h] = SHAPE3[shape][2].map(n => round((n * k) / 2) * 2),
    rates = crawl ? [15] : pace9 < 1 / 50 && !SMALL && !lean ? [60, 30] : [30],
    ask = async (E, c) => {
      try {
        return (await E.isConfigSupported(c)).supported;
      } catch (e) {
        return false;
      }
    };
  let v = null,
    a = null;
  for (const L of KINDS4)
    for (const fps of rates)
      for (const codec of L)
        if (!v) {
          const c = {
            codec,
            width: w,
            height: h,
            framerate: fps,
            bitrate: round(w * h * (fps > 30 ? 4.6 : fps < 30 ? 2.4 : 3.4)),
            latencyMode: 'quality',
            ...(codec[0] == 'a' && { avc: { format: 'avc' } })
          };
          if (await ask(VideoEncoder, c)) v = c;
        }
  for (const codec of ['mp4a.40.2', 'opus'])
    if (!a) {
      const c = { codec, sampleRate: SOUND4, numberOfChannels: 2, bitrate: 160000 };
      if (await ask(AudioEncoder, c)) a = c;
    }
  return v && a ? { w, h, fps: v.framerate, v, a, light: gl2 && HD.want !== false && !crawl && (HD.can || k == 1) } : null;
}

/* ----- a second tape for the sound: every noise of the film is written down at the moment of the picture it belongs to ----- */
function soundTape(secs) {
  const off = new OfflineAudioContext(2, round(secs * SOUND4), SOUND4),
    out = off.createGain(),
    c = off.createDynamicsCompressor(),
    ac = {
      state: 'running',
      sampleRate: SOUND4,
      destination: off.destination,
      currentTime: 0,
      resume: () => Promise.resolve(),
      suspend: () => Promise.resolve()
    };
  out.gain.value = 0.5;
  out.connect(c);
  c.connect(off.destination);
  for (const k in off) if (/^create/.test(k) && typeof off[k] == 'function') ac[k] = (...q) => off[k](...q);
  return { off, out, ac };
}
// the music, two seconds at a time: much quicker than all notes at once
async function tuneTape(bars, only) {
  const n = SOUND4 * (bars * 2 + 3),
    T = new AudioBuffer({ numberOfChannels: 1, length: n, sampleRate: SOUND4 }),
    d = T.getChannelData(0);
  for (let b = 0; b < bars; b++) {
    const off = new OfflineAudioContext(1, SOUND4 * 5, SOUND4),
      g = off.createGain();
    g.gain.value = 1.3;
    g.connect(off.destination);
    filmBar({ a0: -b * 2, bars, only, tuneGain: g }, b, off);
    const p = (await off.startRendering()).getChannelData(0),
      at0 = b * 2 * SOUND4;
    for (let i = 0; i < p.length && at0 + i < n; i++) d[at0 + i] += p[i];
  }
  return T;
}
// films are heard on phones, one after the other: bring this one to the usual loudness, and never let it crackle
function loudness(buf, n) {
  const C = [0, 1].map(i => buf.getChannelData(i)),
    step = 19200,
    E = [],
    mean = a => a.reduce((x, y) => x + y, 0) / max(1, a.length);
  for (let i = 0; i + step <= n; i += step / 2) {
    let e = 0;
    for (let j = i; j < i + step; j += 3) e += C[0][j] ** 2 + C[1][j] ** 2;
    E.push((e * 3) / step);
  }
  const m = mean(E.filter(e => e > 1e-6)),
    k = m ? clamp(sqrt(0.034 / mean(E.filter(e => e > m * 0.1))), 0.4, 8) : 1;
  for (const c of C)
    for (let i = 0; i < n; i++) {
      const x = c[i] * k,
        a = abs(x);
      c[i] = a < 0.68 ? x : (x < 0 ? -1 : 1) * (0.68 + 0.2 * Math.tanh((a - 0.68) / 0.2));
    }
  return k;
}
async function soundCut(buf, secs, early, conf) {
  // cut it to the length of the film and pack it
  const n = min(buf.length, round(secs * SOUND4)),
    L = buf.getChannelData(0),
    Q = buf.getChannelData(1),
    a = { rate: SOUND4, codec: conf.codec, desc: null, list: [] },
    soft = SOUND4 * 0.6;
  let bad = null;
  loudness(buf, n);
  if (early)
    for (let i = max(0, n - soft); i < n; i++) {
      const k = (n - i) / soft;
      L[i] *= k;
      Q[i] *= k;
    }
  const E = new AudioEncoder({
    error: e => (bad = e),
    output: (c, m) => {
      const b = new Uint8Array(c.byteLength),
        d = m && m.decoderConfig;
      c.copyTo(b);
      if (d && d.description) a.desc = u8(d.description).slice();
      a.list.push({ b, d: /^mp4a/.test(conf.codec) ? 1024 : c.duration ? round((c.duration * SOUND4) / 1e6) : 960 });
    }
  });
  E.configure(conf);
  for (let i = 0; i < n; i += 9600) {
    const m = min(9600, n - i),
      d = new Float32Array(m * 2);
    d.set(L.subarray(i, i + m));
    d.set(Q.subarray(i, i + m), m);
    const x = new AudioData({
      format: 'f32-planar',
      sampleRate: SOUND4,
      numberOfFrames: m,
      numberOfChannels: 2,
      timestamp: round((i / SOUND4) * 1e6),
      data: d
    });
    E.encode(x);
    x.close();
  }
  await E.flush();
  E.close();
  if (bad) throw bad;
  if (/^mp4a/.test(conf.codec) && !a.desc) a.desc = new Uint8Array([17, 144]);
  return a;
}

/* ----- making it: the clock of the world waits for every picture ----- */
let cutting = 0;
function cutStart(r, q) {
  if (!sfx.noise) {
    const b = (sfx.noise = new AudioBuffer({ numberOfChannels: 1, length: SOUND4, sampleRate: SOUND4 })),
      d = b.getChannelData(0);
    for (let i = 0; i < SOUND4; i++) d[i] = random() * 2 - 1;
  }
  const { w, h, fps } = q,
    cv = $('#reel'),
    g = cv.getContext('2d', { alpha: false }),
    tape = soundTape(r.len + 1),
    tune = tuneTape(r.bars, r.only).catch(() => null),
    v = { w, h, fps, codec: q.v.codec, list: [] },
    was = { ac: sfx.ac, out: sfx.out, on: sfx.on, lean },
    M = $('#movie');
  let n = 0,
    over1 = 0,
    warm = 0,
    spent = 0,
    last1 = 0,
    told = 0;
  const E = new VideoEncoder({
    error: e => (c.bad = e),
    output: (p, m) => {
      const b = new Uint8Array(p.byteLength),
        d = m && m.decoderConfig;
      p.copyTo(b);
      if (d) {
        if (d.description) v.desc = u8(d.description).slice();
        if (d.colorSpace) v.color = d.colorSpace;
      }
      v.list.push({ b, key: p.type == 'key', t: round((p.timestamp * fps) / 1e6) });
    }
  });
  E.configure(q.v);
  const c = {
    cut: 1,
    w,
    h,
    cv,
    g,
    r,
    fps,
    tape,
    bad: null,
    sure: 0,
    whole: 0,
    /* how long will the whole film take, in seconds? */ busy: () => E.encodeQueueSize > 2,
    add() {
      const f = new VideoFrame(cv, { timestamp: round((n * 1e6) / fps), duration: round(1e6 / fps) });
      E.encode(f, { keyFrame: n % (fps * 2) == 0 || !!r.key });
      f.close();
      r.key = 0;
      n++;
    },
    tell(t0) {
      const t = performance.now();
      spent += t - t0 + (last1 ? min(100, t0 - last1) : 0);
      last1 = t;
      if (n < 9) warm = spent;
      else if (n > 28 && !this.sure) {
        this.sure = 1;
        this.whole = (((spent - warm) / (n - 8)) * r.len * fps) / 1000;
      }
      if (t - told < 250) return;
      told = t;
      const p = clamp(r.time / r.len, 0, 1),
        s = p > 0.02 ? ((spent / 1000) * (1 - p)) / p : 0;
      $('#reelfill').style.width = p * 100 + '%';
      $('#reelbar').setAttribute('aria-valuenow', round(p * 100));
      $('#reeltime').textContent =
        round(p * 100) +
        ' %' +
        (!s ? '' : s > 100 ? `, about ${round(s / 60)} min left` : s > 8 ? `, about ${round(s / 5) * 5} s left` : ', nearly ready');
    }
  };
  cv.width = w;
  cv.height = h;
  cv.hidden = false;
  M.classList.add('cut');
  $('#reelfill').style.width = 0;
  $('#reeltime').textContent = '';
  sfx.ac = tape.ac;
  sfx.out = tape.out;
  sfx.on = true;
  r.bar = r.bars;
  lean = false;
  if (HD.on != q.light) {
    HD.on = q.light;
    if (!HD.on) fxFree();
  }
  reel = c;
  resizeView();
  r.rec = {
    cut: 1,
    stop(early) {
      if (over1) return;
      over1 = 1;
      const secs = n / fps;
      if (c.bad || (early && secs < 5)) {
        try {
          E.close();
        } catch (e) {}
        return;
      }
      cutting = 1;
      this.end(secs, early)
        .catch(e => {
          console.warn(e);
          say('The film could not be put together on this device.', 5000);
        })
        .then(() => (cutting = 0));
    },
    async end(secs, early) {
      setTimeout(() => cutting && say('One moment, the sound is put to your film.', 6000), 0);
      const T = await tune;
      if (T) {
        const s = tape.off.createBufferSource();
        s.buffer = T;
        s.connect(tape.out);
        s.start(0);
      }
      const [buf] = await Promise.all([tape.off.startRendering(), E.flush()]);
      if (c.bad) throw c.bad;
      E.close();
      const a = await soundCut(buf, secs, early, q.a);
      await cineShow({ kind: 'film', blob: mp4(v, a), w, h });
    },
    close() {
      this.stop(1);
      Object.assign(sfx, { ac: was.ac, out: was.out, on: was.on });
      lean = was.lean;
      M.classList.remove('cut');
      cv.hidden = true;
      reel = null;
      resizeView();
    }
  };
}
function cutTick() {
  // called for every picture on the screen while a film is made
  const c = reel,
    r = c.r,
    t0 = performance.now(),
    dt = 1 / c.fps;
  if (c.bad) return cutFail(r);
  do {
    if (c.busy()) break;
    c.tape.ac.currentTime = r.time;
    advance(dt);
    if (reel != c) return;
    moveCamera(dt);
    detail();
    aimShadow();
    paint3d();
    frames++;
  } while (performance.now() - t0 < 18);
  c.tell(t0);
  if (c.whole) {
    const q = c.whole > (c.fps > 30 ? 100 : 240) && cutCheaper(r.o.plan),
      o = { ...r.o, plan: q };
    c.whole = 0;
    if (q) {
      r.o.back = 0;
      GAMES.movie.over(r, 1);
      startRide('movie', o);
    }
  }
}
// the same film with less work for a slow device: fewer pictures, no film light, smaller, and at last half as many pictures
function cutCheaper(q) {
  const less = (o, k) => ({
    ...q,
    ...o,
    v: { ...q.v, width: o.w || q.w, height: o.h || q.h, framerate: o.fps || q.fps, bitrate: round(q.v.bitrate * k) }
  });
  return q.fps > 30
    ? less({ fps: 30 }, 0.74)
    : q.light
      ? less({ light: false }, 1)
      : q.w * q.h > 1e6
        ? less({ w: round(q.w / 3) * 2, h: round(q.h / 3) * 2 }, 0.5)
        : q.fps > 15
          ? less({ fps: 15 }, 0.7)
          : null;
}
function cutFail(r) {
  // this device cannot do it after all: film it live
  console.warn(reel.bad);
  const o = { ...r.o, plan: null };
  r.o.back = 0;
  GAMES.movie.over(r, 1);
  if (reelKind()) return startRide('movie', o);
  photoOpen('film', o);
  say('This browser cannot make a video file.', 4500);
}
