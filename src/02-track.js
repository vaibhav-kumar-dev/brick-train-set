/* ===== Seasons and lands: colours for ground, hills, water, trees and sky, and what falls from the sky ===== */
const GREY = ['#aab1be', '#9aa3b2', '#bcc3ce'],
  BLUES = ['#2aa7f3', '#1e93e8', '#4cc0fa'];
const BASES = {
  spring: {
    sea: '#1587c9',
    dome: ['#5cc4f5', '#e9f8ff', '#8fd96c'],
    n: 'Spring',
    kind: 'grass',
    g: ['#8fd96c', '#83d060'],
    soil: '#e6c085',
    hill: ['#84d063', '#77c556', '#97dc78'],
    rock: GREY,
    cap: 'white',
    water: ['#49b9f7', '#38a8ee', '#7bd0fc'],
    leaf: ['#ffb0d0', '#ff97c1', '#ffd0e3'],
    pine: ['#45b05c', '#58bd68', '#3aa152'],
    fruit: 'white',
    bed: '#fdeccb',
    tie: '#a5693c',
    sky: ['#8adcff', '#4dbbf6'],
    frame: '#f0458c',
    fall: 'petals'
  },
  summer: {
    sea: '#0b6fb4',
    dome: ['#2f9df0', '#d3efff', '#62bd4b'],
    n: 'Summer',
    kind: 'grass',
    g: ['#66c24e', '#5cb846'],
    soil: '#e6c085',
    hill: ['#5fbb48', '#54ae3f', '#70c958'],
    rock: GREY,
    cap: 'white',
    water: BLUES,
    leaf: ['#4db53d', '#82c93a', '#36a34a'],
    pine: ['#23893f', '#2c9c49', '#1d7a37'],
    fruit: 'red',
    bed: '#f6e3ba',
    tie: '#8f5631',
    sky: ['#ffd640', '#ffb91c'],
    frame: '#1f6fe5'
  },
  monsoon: {
    sea: '#2c6c80',
    dome: ['#5f7f96', '#bfd0d6', '#3a9e50'],
    n: 'Monsoon',
    kind: 'grass',
    g: ['#3fa556', '#36994c'],
    soil: '#a97a4c',
    hill: ['#3a9c50', '#2f8f45', '#4bb062'],
    rock: ['#7f8a99', '#717c8c', '#8f9aa8'],
    cap: '#dfe8ee',
    water: ['#4f97b0', '#4389a3', '#79b8cb'],
    leaf: ['#2f9147', '#3fa34e', '#25803c'],
    pine: ['#1d7a3a', '#25883f', '#176a30'],
    fruit: 'yellow',
    bed: '#d9c9a6',
    tie: '#70442a',
    sky: ['#8fc0cc', '#5b96a8'],
    frame: '#12807c',
    fall: 'rain',
    dim: 0.72
  },
  autumn: {
    sea: '#1b77ad',
    dome: ['#4aa5dc', '#ffe9c9', '#cdb24a'],
    n: 'Autumn',
    kind: 'grass',
    g: ['#d3b84f', '#c9ad44'],
    soil: '#b98a52',
    hill: ['#cdb04a', '#bf9f3c', '#dcc25f'],
    rock: GREY,
    cap: 'white',
    water: ['#3c9fe0', '#3190d2', '#64b8ee'],
    leaf: ['#f47a2c', '#e2482b', '#ffb52c', '#cf3b2a'],
    pine: ['#5d8a3a', '#6c9744', '#c9762c'],
    fruit: 'red',
    bed: '#f3dfb4',
    tie: '#7d4a2b',
    sky: ['#7ad7de', '#38b2c4'],
    frame: '#a5371f',
    fall: 'leaves'
  },
  winter: {
    sea: '#3f9fc4',
    dome: ['#7fb4dd', '#f3f8ff', '#eef5fa'],
    n: 'Winter',
    kind: 'snow',
    snow: 1,
    g: ['#f6fafd', '#e8f1f8'],
    soil: '#b9cbdc',
    hill: ['#ffffff', '#eef5fa', '#dfeaf3'],
    rock: ['#8ba2c0', '#7a92b3', '#9fb4ce'],
    cap: 'white',
    water: ['#8edcf7', '#74cdf0', '#b5ebfb'],
    leaf: ['#5fae7a', '#79bf8e', '#4d9f6b'],
    pine: ['#23893f', '#2c9c49', '#1d7a37'],
    fruit: 'red',
    bed: '#c9d6e4',
    tie: '#7a4a2c',
    sky: ['#ff8f7d', '#f25f5c'],
    frame: '#d8262c',
    fall: 'snow'
  },
  desert: {
    sea: '#0a8f96',
    dome: ['#39a0e0', '#ffe6bd', '#f3cd84'],
    n: 'Desert',
    kind: 'sand',
    g: ['#f6d28c', '#f0c97e'],
    soil: '#dba25c',
    hill: ['#f0b465', '#e8a552', '#f7c67f'],
    rock: ['#ea8145', '#d9622f', '#f3a45d', '#c9502b'],
    cap: '#f9d08b',
    water: ['#1cc4b6', '#12b0a8', '#4fdccb'],
    leaf: ['#8fae45', '#a5bf52', '#7a9c3b'],
    pine: ['#5d9a4a', '#4c8a3d', '#6faa55'],
    fruit: 'orange',
    bed: '#fff3d6',
    tie: '#7d4a2b',
    sky: ['#4fd8d6', '#1fb5bf'],
    frame: '#f0782a'
  },
  candy: {
    sea: '#7a4028',
    dome: ['#ff9fd0', '#fff0f8', '#ffbcd9'],
    n: 'Candy land',
    kind: 'candy',
    g: ['#ffc4de', '#ffb6d5'],
    soil: '#a9623f',
    hill: ['#ff9ec8', '#ffb3d4', '#fff0f6'],
    rock: ['#8a4e36', '#7a4230', '#9d5d42', '#fbe6c8'],
    cap: '#fff4e2',
    water: ['#a5643f', '#96573a', '#b87650'],
    leaf: ['#9fe8d2', '#c9b2ff', '#ffd46b'],
    pine: ['#5fd0b0', '#8fe3c8', '#46bf9c'],
    fruit: 'hot',
    bed: '#fffaf0',
    tie: '#f0458c',
    sky: ['#8ff0dc', '#4fd3c0'],
    frame: '#8b4fd8',
    fall: 'petals'
  },
  space: {
    sea: '#12917f',
    dome: ['#0d0a2e', '#4b3aa0', '#b7b0da'],
    n: 'Space',
    kind: 'moon',
    g: ['#bdb6de', '#b2aad6'],
    soil: '#7d74a8',
    hill: ['#a9a1cf', '#9b92c4', '#b9b1dc'],
    rock: ['#8d84b8', '#7d74aa', '#9d95c6'],
    cap: '#e9e5ff',
    water: ['#35e0c0', '#22cdb0', '#7af0da'],
    leaf: ['#ff7ad0', '#7ae0ff', '#c98aff'],
    pine: ['#7d5cff', '#5fd6ff', '#a58bff'],
    fruit: 'yellow',
    bed: '#eceaff',
    tie: '#4b3f8f',
    sky: ['#5646c4', '#2a1f7c'],
    frame: '#ff8a1f',
    fall: 'stars'
  }
};
const SEASONS = ['spring', 'summer', 'monsoon', 'autumn', 'winter'],
  LANDS = ['desert', 'candy', 'space'];

/* ===== Track pieces ===== */
// Which ways can a train run through a square whose open sides are the bits of m?
const sides = m => [0, 1, 2, 3].filter(d => (m >> d) & 1);
const routes = m => {
  const s = sides(m);
  return s.length == 4
    ? [
        [0, 2],
        [1, 3]
      ]
    : s.length == 3
      ? [
          [s[0], s[1]],
          [s[1], s[2]],
          [s[0], s[2]]
        ]
      : s.length == 2
        ? [s]
        : s.length == 1
          ? [[s[0], -1]]
          : [];
};
const bend = (a, b) => a >= 0 && b >= 0 && abs(a - b) != 2;
const segLen = (a, b) => (a < 0 || b < 0 ? 4.6 : bend(a, b) ? (PI * R) / 2 : S);
const isStraight = m => m == 5 || m == 10;
// Point at distance u on the way from side a to side b (-1 is a dead end in the middle)
function spot(a, b, u, o = {}) {
  if (b < 0) {
    const r = 4 - u;
    o.x = DX[a] * r;
    o.z = DZ[a] * r;
    o.dx = -DX[a];
    o.dz = -DZ[a];
  } else if (a < 0) {
    const r = u - 0.6;
    o.x = DX[b] * r;
    o.z = DZ[b] * r;
    o.dx = DX[b];
    o.dz = DZ[b];
  } else if (!bend(a, b)) {
    const r = u - 4;
    o.x = DX[b] * r;
    o.z = DZ[b] * r;
    o.dx = DX[b];
    o.dz = DZ[b];
  } else {
    const t = u / R,
      c = cos(t),
      s = sin(t);
    o.x = (DX[a] + DX[b] - DX[b] * c - DX[a] * s) * 4;
    o.z = (DZ[a] + DZ[b] - DZ[b] * c - DZ[a] * s) * 4;
    o.dx = DX[b] * s - DX[a] * c;
    o.dz = DZ[b] * s - DZ[a] * c;
  }
  return o;
}
// How far a spot in the square is from the middle of the track
const _o = {};
function offTrack(m, x, z) {
  let d = 99;
  for (const [a, b] of routes(m)) {
    if (bend(a, b)) d = min(d, abs(hypot(x - (DX[a] + DX[b]) * 4, z - (DZ[a] + DZ[b]) * 4) - R));
    else if (b < 0) {
      const l = x * DX[a] + z * DZ[a],
        p = abs(x * DZ[a]) + abs(z * DX[a]);
      d = min(d, l > -1 ? p : hypot(p, l + 1));
    } else d = min(d, abs(x * DZ[a]) + abs(z * DX[a]));
  }
  return d;
}
const RAILY = 0.56; // top of the rails
const TIEC = ['red', 'orange', 'yellow', 'green', 'sky', 'purple'];

/* Heights. Every square with a track has a height h in steps of two bricks. Between two squares the rails meet
   in the middle, and inside a square they follow a soft curve, so a climb has no kinks. Forks stay level. */
let edges = new Float32Array(0),
  hilly = [];
const fork = i => sides(cells[i].t).length > 2,
  bent = m => {
    const s = sides(m);
    return s.length == 2 && bend(s[0], s[1]);
  };
const joined = (i, d) => {
  const j = nb(i, d);
  return j >= 0 && (cells[i].t >> d) & 1 && (cells[j].t >> opp(d)) & 1 ? j : -1;
};
function heights() {
  edges = new Float32Array(W * H * 4);
  hilly = [];
  cells.forEach((c, i) => {
    if (!c.t) return;
    const m = c.h * LV,
      A = fork(i),
      la = bent(c.t) ? 2 * PI : S;
    let up = m != 0;
    for (const d of sides(c.t)) {
      const j = joined(i, d),
        y = j < 0 ? m : cells[j].h * LV,
        F = j >= 0 && fork(j),
        lb = j >= 0 && bent(cells[j].t) ? 2 * PI : S;
      const e = j < 0 || (A && !F) ? m : F && !A ? y : (m / la + y / lb) / (1 / la + 1 / lb);
      edges[i * 4 + d] = e;
      if (abs(e) > 0.01) up = true;
    }
    hilly[i] = up;
  });
}
// height of the rails in square i on the way from side a to side b, u from its start
function railY(i, a, b, u) {
  if (!hilly[i]) return 0;
  const m = cells[i].h * LV,
    p = a < 0 ? m : edges[i * 4 + a],
    q = b < 0 ? m : edges[i * 4 + b],
    t = clamp(u / segLen(a, b), 0, 1);
  return (1 - t) * (1 - t) * p + 2 * t * (1 - t) * m + t * t * q;
}
// places along a route: x,z in the square, y the height, dx,dz the direction, u the distance
function way(a, p, q, n) {
  const L = segLen(p, q),
    F = [];
  for (let j = 0; j <= n; j++) {
    const o = spot(p, q, (L * j) / n, {});
    o.u = (L * j) / n;
    o.y = a.y ? a.y(p, q, o.u) : 0;
    F.push(o);
  }
  return F;
}
// a track that runs below the sea lies in a glass tunnel
const tubeAt = i =>
  !!cells[i] &&
  (cells[i].g == 4 || (shaped(cells[i]) && !!cells[i].wt && !hill.tun[i])) &&
  !!cells[i].t &&
  (cells[i].h < 0 || sides(cells[i].t).some(d => edges[i * 4 + d] < -0.3));

function track(k, c, a) {
  const th = a.th,
    wild = c.tc == 'rainbow',
    bed = wild ? 'white' : c.tc || th.bed;
  const tie = i => (wild ? TIEC[((i % 6) + 6) % 6] : c.tc ? (c.tc == 'white' || c.tc == 'yellow' ? '#8f5631' : '#fff6e0') : th.tie);
  const music = c.a == 'music',
    boost = c.a == 'boost',
    slow = c.a == 'slow',
    end = y =>
      k.at(0, y, 0, () => {
        k.box(2.9, 0.9, 0.5, 0, 0.3, -1, 'red', 0.08);
        for (const s of [-0.9, 0, 0.9]) k.box(0.46, 0.92, 0.56, s, 0.32, -1, 'white', 0.05);
        k.studs(3, 1, 0, 1.2, -1, 'red', 0.28);
      });
  let n0 = 0;
  routes(c.t).forEach(([p, q], j) => {
    const L = segLen(p, q),
      dy = j * 0.015,
      straight = !bend(p, q);
    if (a.y) {
      const F = way(a, p, q, straight ? 8 : 10);
      k.strip(F, -1.85, 1.85, -0.3, 0.15 + dy, bed);
      for (const s of [-0.76, 0.76]) k.strip(F, s - 0.1, s + 0.1, 0.2, RAILY, 'steel');
      if (q < 0 && a.i !== raw) k.at(0, 0, 0, () => end(a.y(p, q, 4)), atan2(DX[p], DZ[p]));
    } else if (straight)
      k.at(
        0,
        0,
        0,
        () => {
          const l = q < 0 ? 5 : S,
            z = q < 0 ? 1.5 : 0;
          k.box(3.7, 0.15 + dy, l, 0, 0, z, bed, 0.05);
          for (const s of [-1, 1]) k.box(0.2, 0.26, l, s * 0.76, 0.3, z, 'steel', 0.04);
          if (q < 0 && a.i !== raw) end(0);
        },
        atan2(DX[p], DZ[p])
      );
    else
      k.at((DX[p] + DX[q]) * 4, 0, (DZ[p] + DZ[q]) * 4, () => {
        const a0 = atan2(-DZ[q], -DX[q]);
        let d = atan2(-DZ[p], -DX[p]) - a0;
        if (d > PI) d -= 2 * PI;
        if (d < -PI) d += 2 * PI;
        const [u, v] = d > 0 ? [a0, a0 + d] : [a0 + d, a0];
        k.arc(R - 1.85, R + 1.85, u, v, 0, 0.15 + dy, bed);
        for (const r of [-0.76, 0.76]) k.arc(R + r - 0.1, R + r + 0.1, u, v, 0.3, RAILY, 'steel');
      });
    if (c.a == 'jump' && straight && q >= 0) return;
    const n = round(L / (music ? 1.32 : 1.04));
    for (let i = 0; i < n; i++) {
      const u = ((i + 0.5) * L) / n,
        y = a.y ? a.y(p, q, u) : 0,
        tilt = a.y ? -atan2(a.y(p, q, min(L, u + 0.4)) - a.y(p, q, max(0, u - 0.4)), 0.8) : 0;
      spot(p, q, u, _o);
      k.at(
        _o.x,
        y + 0.1,
        _o.z,
        () => {
          if (music) {
            const w = 3.3 - i * 0.12;
            k.box(w, 0.3, 0.95, 0, 0.04, 0, NOTEC[(c.v || 0) % 8], 0.08);
            for (const s of [-1, 1]) k.cyl(0.12, 0.1, s * (w / 2 - 0.28), 0.32, 0, 'white', { n: 8, b: 0.02 });
          } else if (boost) {
            k.box(2.9, 0.26, 0.62, 0, 0, 0, '#3a3f52', 0.06);
            k.ph = i * 0.9;
            k.on('t', () => {
              k.box(0.52, 0.1, 0.42, 0, 0.24, 0, 'yellow', 0.03);
              for (const s of [-1, 1]) k.box(0.4, 0.1, 0.42, s * 1.18, 0.24, 0, 'orange', 0.03);
            });
          } else k.box(slow ? 2.9 : 2.7, 0.22 + dy, 0.54, 0, 0, 0, slow ? (i % 2 ? '#7ed0f7' : '#4a9fe0') : tie(i + n0), 0.06);
        },
        atan2(_o.dx, _o.dz),
        tilt
      );
    }
    n0 += n;
  });
  if (c.t == 15) k.at(0, a.y ? c.h * LV : 0, 0, () => k.box(3.1, 0.3, 3.1, 0, 0, 0, c.tc && !wild ? c.tc : th.bed, 0.05));
}
const NOTEC = ['red', 'orange', 'yellow', 'green', 'teal', 'blue', 'purple', 'pink'];

/* ===== Ground, water, bridges, hills and tunnels ===== */
function plate(k, c, a) {
  const i = a.i,
    two = ((i % W) + floor(i / W)) % 2,
    base = c.gc == 'rainbow' ? RAINBOW[((i % W) + floor(i / W)) % 6] : c.gc || a.th.g[two];
  k.box(S - 0.04, 0.6, S - 0.04, 0, -0.6, 0, base, 0.04);
  const hide = c.t ? 1.95 : 0;
  for (let x = -3.5; x < 4; x++)
    for (let z = -3.5; z < 4; z++)
      if (!hide || offTrack(c.t, x, z) > hide) {
        if (a.cover && a.cover(x, z)) continue;
        k.stud(x, 0, z, base);
      }
}
function water(k, c, a) {
  const w = c.gc == 'rainbow' ? RAINBOW : c.gc ? [c.gc, mix(c.gc, 'white', 0.2), mix(c.gc, 'black', 0.12)] : a.th.water;
  k.box(S, 0.3, S, 0, -2.4, 0, w[1], 0.01);
  for (let x = -3.5; x < 4; x++)
    for (let z = -3.5; z < 4; z++) {
      const q = a.r(),
        foam = a.r() < 0.035;
      a.copy('qb', x, -1.6, z, foam ? 'white' : w[q < 0.5 ? 0 : q < 0.8 ? 1 : 2]);
      if (!c.t || offTrack(c.t, x, z) > 2) a.copy('qs', x, -0.8, z, foam ? 'white' : w[q < 0.5 ? 0 : 2], 0.97, 0.8);
    }
  for (let d = 0; d < 4; d++) {
    const j = nb(a.i, d);
    if (j >= 0 && cells[j].g != 1 && cells[j].g != 4 && !(shaped(cells[j]) && cells[j].wt))
      k.at(DX[d] * 3.86, 0, DZ[d] * 3.86, () => k.box(S, 2.2, 0.3, 0, -2.4, 0, a.th.soil, 0.05), atan2(DX[d], DZ[d]));
  }
}
// pieces of the way F whose edge, s to the side, is clear of every other way through the square
function openRuns(m, F, s) {
  const L = [];
  let r = null;
  for (const o of F)
    if (offTrack(m, o.x + o.dz * s, o.z - o.dx * s) > 2) ((r || L[L.push([]) - 1]).push(o), (r = L[L.length - 1]));
    else r = null;
  return L.filter(q => q.length > 1);
}
// Track over water stands on a bridge. There are three kinds: steel arches, a stone viaduct and a rope bridge with towers.
function bridge(k, c, a) {
  const kind = c.v % 3,
    m = c.tc && c.tc != 'rainbow' ? c.tc : ['red', '#e9dcc0', 'orange'][kind],
    stone = kind == 1 ? '#d9c8a4' : '#e9e3d3';
  if (sides(c.t).length > 2) {
    // a fork on the water: one wide deck, low walls only where no train crosses
    k.box(S, 0.45, S, 0, -0.45, 0, stone, 0.05);
    for (const [p, q] of routes(c.t)) {
      const F = way({}, p, q, 14);
      for (const e of [-1, 1]) for (const r of openRuns(c.t, F, e * 2.2)) k.strip(r, e * 2.2 - 0.18, e * 2.2 + 0.18, -0.6, 0.75, m);
    }
    for (const x of [-2.6, 2.6]) for (const z of [-2.6, 2.6]) k.box(1.6, 2.1, 1.6, x, -2.4, z, stone, 0.1);
    if (c.g == 4)
      for (const x of [-2.6, 2.6])
        for (const z of [-2.6, 2.6]) {
          k.box(1.3, -2.3 - SEA, 1.3, x, SEA, z, stone, 0.1);
          k.box(2.2, 0.7, 2.2, x, SEA, z, 'slate', 0.1);
        }
    return;
  }
  for (const [p, q] of routes(c.t)) {
    if (c.g == 4) {
      const o = spot(p, q, segLen(p, q) / 2);
      k.at(
        o.x,
        SEA,
        o.z,
        () => {
          k.box(3.4, 0.7, 2.6, 0, 0, 0, 'slate', 0.1);
          k.box(2.4, -2.3 - SEA, 1.6, 0, 0, 0, stone, 0.1);
        },
        atan2(o.dx, o.dz)
      );
    }
    if (bend(p, q))
      k.at((DX[p] + DX[q]) * 4, 0, (DZ[p] + DZ[q]) * 4, () => {
        const a0 = atan2(-DZ[q], -DX[q]);
        let d = atan2(-DZ[p], -DX[p]) - a0;
        if (d > PI) d -= 2 * PI;
        if (d < -PI) d += 2 * PI;
        const [u, v] = d > 0 ? [a0, a0 + d] : [a0 + d, a0];
        k.arc(R - 2, R + 2, u, v, -0.45, 0, stone);
        k.arc(R - 2.35, R - 2, u, v, -0.6, 0.75, m);
        k.arc(R + 2, R + 2.35, u, v, -0.6, 0.75, m);
        k.at(cos((u + v) / 2) * R, -2.4, sin((u + v) / 2) * R, () => k.box(2.2, 2.1, 2.2, 0, 0, 0, stone, 0.1));
      });
    else
      k.at(
        0,
        0,
        0,
        () => {
          const l = q < 0 ? 5 : S,
            z = q < 0 ? 1.5 : 0,
            whole = q >= 0 && c.t != 15;
          k.box(4, 0.45, l, 0, -0.45, z, stone, 0.05);
          if (kind == 1) {
            for (const s of [-1, 1]) {
              k.box(0.4, 0.85, l, s * 2.18, 0, z, m, 0.06);
              for (let i = 0; i < 5; i++) k.box(0.5, 0.3, 0.7, s * 2.18, 0.85, z + ((i - 2) * l) / 5, stone, 0.06);
            }
            for (const t of [-2.9, 2.9]) k.box(4.6, 2.4, 1.5, 0, -2.4, t * (q < 0 ? 0.4 : 1), stone, 0.1);
            if (whole) k.at(0, -2.4, 0, () => arch(k, 4.2, 2.35, 0.5, 4.6, [m, stone], 9), RIGHT);
          } else {
            k.box(3.4, 2.1, 1.3, 0, -2.4, 0, stone, 0.1);
            for (const s of [-1, 1]) {
              k.box(0.36, kind ? 0.7 : 0.95, l, s * 2.18, -0.6 + (kind ? 0.35 : 0), z, m, 0.06);
              if (!whole) continue;
              let o = null;
              if (kind == 2) {
                k.box(0.62, 8, 0.62, s * 2.35, -1, 0, m, 0.1);
                k.ball(0.36, s * 2.35, 7.3, 0, 'gold', 9);
                for (let i = -8; i <= 8; i++) {
                  const t = i / 8,
                    P = [s * 2.35, 0.5 + 6.3 * (1 - abs(t)) ** 1.5, t * 4];
                  if (o) k.rod(o, P, 0.09, 'white', 5);
                  if (i % 2 && P[1] > 0.8) k.rod([P[0], 0.3, P[2]], P, 0.05, 'white', 4);
                  o = P;
                }
              } else
                for (let i = 0; i <= 8; i++) {
                  const t = i / 8 - 0.5,
                    P = [s * 2.18, 0.3 + 1.75 * sin(PI * (t + 0.5)), t * 7.7];
                  if (o) k.rod(o, P, 0.15, m, 6);
                  if (i % 2 == 0 && i % 8) k.rod([P[0], 0.2, P[2]], P, 0.1, 'white', 6);
                  o = P;
                }
            }
            if (kind == 2 && whole) k.box(5, 0.5, 0.5, 0, 6.3, 0, m, 0.1, 1);
          }
        },
        atan2(DX[p], DZ[p])
      );
  }
}
// opening w wide and h high, made of wedge stones
function arch(k, w, h, t, d, c, n = 9) {
  const r = w / 2,
    y = h - r,
    cs = Array.isArray(c) ? c : [c];
  for (const s of [-1, 1]) k.box(t, y + 0.01, d, s * (r + t / 2), 0, 0, cs[0], 0.05);
  for (let i = 0; i < n; i++) {
    const p = (PI * i) / n,
      q = (PI * (i + 1)) / n,
      g = 0.012;
    k.ext(
      [
        [r * cos(p + g), r * sin(p + g)],
        [(r + t) * cos(p + g), (r + t) * sin(p + g)],
        [(r + t) * cos(q - g), (r + t) * sin(q - g)],
        [r * cos(q - g), r * sin(q - g)]
      ],
      d,
      0,
      y,
      0,
      cs[i % cs.length]
    );
  }
}
// Raised track stands on legs: a steel trestle, a stone viaduct or a wooden trestle
const GROUND = c => (c.g == 1 ? -2.3 : c.g == 4 ? SEA : 0);
// what lies under the place lx, lz of square i, before any track or water
const bedAt = (i, lx, lz) =>
  isHill(cells[i])
    ? hill.h[(floor(i / W) * 4 + clamp(floor(lz / 2 + 2), 0, 3)) * hill.n + (i % W) * 4 + clamp(floor(lx / 2 + 2), 0, 3)] * B
    : GROUND(cells[i]);
function stand(k, c, a) {
  const mine = shaped(c),
    kind = mine && c.v % 3 == 1 ? 0 : c.v % 3,
    G0 = GROUND(c),
    m = c.tc && c.tc != 'rainbow' ? c.tc : ['red', '#d9c8a4', '#8a5a33'][kind],
    pale = kind == 1 ? '#efe2c6' : kind ? '#a9743f' : 'white';
  if (
    c.g == 2 ||
    c.g == 3 ||
    (mine && (hill.tun[a.i] || routes(c.t).every(([p, q]) => way(a, p, q, 6).every(o => o.y - bedAt(a.i, o.x, o.z) < 1.3))))
  ) {
    for (const [p, q] of routes(c.t)) k.strip(way(a, p, q, 8), -2, 2, -1.5, -0.25, a.th.rock[0]);
    return;
  }
  for (const [p, q] of routes(c.t)) {
    const L = segLen(p, q),
      F = way(a, p, q, bend(p, q) ? 10 : 8),
      y = u => a.y(p, q, u),
      low = min(...F.map(o => o.y));
    k.strip(F, -2.05, 2.05, -0.75, -0.3, pale, 1);
    for (const s of [-1, 1])
      for (const r of sides(c.t).length > 2 ? openRuns(c.t, way(a, p, q, 14), s * 2.2) : [F])
        k.strip(r, s * 2.2 - 0.16, s * 2.2 + 0.16, -0.95, 0.42, m);
    if (kind == 1 && !bend(p, q) && q >= 0 && c.t != 15) {
      const G = G0,
        t = u => y(u) - 0.7,
        r = clamp(low - G - 2.1, 0, 2.7),
        leg = low - G - 1.9 - r,
        P = [
          [-4, G],
          [-4, t(0)]
        ];
      for (let i = 1; i <= 6; i++) P.push([(i * S) / 6 - 4, t((i * S) / 6)]);
      P.push([4, G]);
      if (r > 0.8) {
        P.push([r, G]);
        for (let i = 0; i <= 10; i++) P.push([r * cos((PI * i) / 10), G + leg + r * sin((PI * i) / 10)]);
        P.push([-r, G]);
      }
      if (low - G > 0.8) k.at(0, 0, 0, () => k.ext(P, 3.3, 0, 0, 0, m, pale), atan2(DX[p], DZ[p]) + RIGHT);
      continue;
    }
    for (const u of kind == 1 || q < 0 ? [L / 2] : [L * 0.25, L * 0.75]) {
      const o = spot(p, q, u),
        G = mine ? bedAt(a.i, o.x, o.z) : G0,
        h = y(u) - 0.75 - G;
      if (h < 0.3) continue;
      k.at(
        o.x,
        G,
        o.z,
        () => {
          if (kind == 1) {
            k.box(2.6, h, 1.6, 0, 0, 0, m, 0.1);
            k.box(3.2, 0.5, 2.1, 0, max(0, h - 0.5), 0, pale, 0.06);
            return;
          }
          const f = h * 0.09,
            X = t => 1.55 + f * (1 - t),
            n = max(1, round(h / 3.4));
          for (const s of [-1, 1]) {
            k.rod([s * X(0), 0, 0], [s * X(1), h, 0], 0.19, m, 6);
            k.box(0.8, 0.3, 0.8, s * X(0), 0, 0, pale, 0.06);
          }
          for (let i = 0; i < n; i++) {
            const t = i / n,
              v = (i + 1) / n;
            if (h > 1.6) for (const s of [-1, 1]) k.rod([s * X(t), t * h + 0.2, 0], [-s * X(v), v * h - 0.1, 0], 0.09, pale, 4);
            k.rod([-X(v), v * h - 0.1, 0], [X(v), v * h - 0.1, 0], 0.13, m, 5);
          }
        },
        atan2(o.dx, o.dz)
      );
    }
  }
}

/* Deep sea: sandy floor, cliffs, a surface of clear plates, and a glass tunnel for tracks that dive */
const SEA = -12.6,
  SURFACE = -0.8,
  TUBE = 3.3,
  AXIS = 2.7; // floor, water level, size of the glass tunnel and its middle above the track
const nearest = (F, x, z) => {
  let b = 99,
    y = 0;
  for (const o of F) {
    const e = hypot(o.x - x, o.z - z);
    if (e < b) {
      b = e;
      y = o.y;
    }
  }
  return [b, y];
};
function sea(k, c, a) {
  const th = a.th,
    sand = th.kind == 'candy' ? '#fff0f6' : th.kind == 'moon' ? '#a9a1cf' : '#f4dba0',
    F = tubeAt(a.i) ? routes(c.t).map(([p, q]) => way(a, p, q, 10)) : [];
  k.box(S, 0.8, S, 0, SEA - 0.8, 0, sand, 0.01);
  for (let i = 0; i < 14; i++) k.stud(floor(a.r() * 8) - 3.5, SEA, floor(a.r() * 8) - 3.5, i % 3 ? sand : mix(sand, 'orange', 0.18));
  const w = c.gc == 'rainbow' ? RAINBOW : c.gc ? [c.gc, mix(c.gc, 'white', 0.25)] : [th.water[0], th.water[2], th.water[1]];
  for (const x of [-3, -1, 1, 3])
    for (const z of [-3, -1, 1, 3]) {
      const q = a.r(),
        t = w[(q * w.length) | 0];
      if (F.length > 1 && cells[a.i].h * LV + AXIS + sqrt(max(0, (HALL + 0.3) ** 2 - x * x - z * z)) > SURFACE - 0.4 && hypot(x, z) < HALL)
        continue;
      if (
        F.some(f => {
          const [b, y] = nearest(f, x, z),
            v = SURFACE - 0.2 - y - AXIS;
          return abs(v) < TUBE + 0.1 && b < sqrt((TUBE + 0.1) ** 2 - v * v) + 0.9;
        })
      )
        continue;
      a.copy('sb', x, SURFACE - 0.34, z, t);
      for (const u of [-0.5, 0.5]) for (const v of [-0.5, 0.5]) a.copy('ss', x + u, SURFACE, z + v, t, 0.97, 0.7);
    }
  for (let d = 0; d < 4; d++) {
    const j = nb(a.i, d);
    if (j < 0 || cells[j].g == 4 || (shaped(cells[j]) && cells[j].wt)) continue;
    const top = cells[j].g == 1 ? -1.7 : -0.5,
      r = rng(a.i * 13 + d); // cliff made of layers
    k.at(
      DX[d] * 3.8,
      0,
      DZ[d] * 3.8,
      () => {
        const n = 5,
          h = (top - SEA) / n;
        for (let i = 0; i < n; i++)
          for (const s of [-2, 2])
            k.box(
              3.98,
              h - 0.02,
              0.4 + r() * 0.5,
              s,
              SEA + i * h,
              -0.1,
              i == n - 1 ? th.soil : th.rock[(i + (s > 0) + ((r() * 2) | 0)) % th.rock.length],
              0.1
            );
      },
      atan2(DX[d], DZ[d])
    );
  }
}
const HALL = 5.2; // the glass hall over a fork: the tunnels fit exactly into its openings
function hall(k, c, a, ring) {
  const y = c.h * LV,
    N = 28,
    M = 12,
    on = d => (c.t >> d) & 1,
    P = (t, u) => [cos(t) * cos(u) * HALL, sin(u) * HALL, sin(t) * cos(u) * HALL],
    out = q => [0, 1, 2, 3].some(d => on(d) && q[0] * DX[d] + q[2] * DZ[d] > 3.95),
    low = -asin_((AXIS + 0.5) / HALL),
    c0 = col('#d9f6ff');
  k.at(0, y, 0, () => {
    k.lathe(
      [
        [3.4, -1.1],
        [4.5, -0.75],
        [4.5, -0.22],
        [0, -0.22]
      ],
      '#e9eef5',
      28
    );
    k.on('b', () => {
      for (let i = 0; i < 16; i++) {
        const t = (i / 16) * 2 * PI + 0.2;
        if (offTrack(c.t, cos(t) * 4, sin(t) * 4) > 2.2) k.cyl(0.2, 0.14, cos(t) * 4, -0.2, sin(t) * 4, '#8fe9ff', { n: 8 });
      }
    });
    k.at(0, AXIS, 0, () => {
      k.on('v', () => {
        for (let i = 0; i < N; i++)
          for (let j = 0; j < M; j++) {
            const t = (i / N) * 2 * PI,
              u = ((i + 1) / N) * 2 * PI,
              e = lerp(low, PI / 2, j / M),
              f = lerp(low, PI / 2, (j + 1) / M),
              m = P((t + u) / 2, (e + f) / 2);
            if (!out(m)) k.poly([P(t, e), P(u, e), P(u, f), P(t, f)], m, c0);
          }
      });
      for (let i = 0; i < 4; i++) {
        const t = ((i + 0.5) * PI) / 2;
        k.pipe(
          Array.from({ length: 13 }, (_, j) => P(t, lerp(low, PI / 2, j / 12))),
          0.15,
          ring == 'white' && i % 2 ? '#e9eef5' : ring,
          6
        );
      }
      k.at(0, HALL, 0, () => {
        k.cyl(0.9, 0.5, 0, -0.2, 0, 'yellow', { n: 14 });
        k.on('b', () => k.ball(0.42, 0, 0.55, 0, '#8fe9ff', 10));
      });
      for (let d = 0; d < 4; d++)
        if (on(d))
          k.at(
            DX[d] * 3.95,
            0,
            DZ[d] * 3.95,
            () => k.ring(TUBE + 0.1, 0.24, 0, 0, 0, ring == 'white' ? '#1f6fe5' : ring, { a0: -0.62, a1: PI + 0.62, n: 20, m: 6 }),
            atan2(DX[d], DZ[d])
          );
    });
  });
  const F0 = bedAt(a.i, 0, 0),
    h = y - 1.1 - F0;
  k.at(0, F0, 0, () => {
    k.cyl(2.6, 0.7, 0, 0, 0, 'slate', { n: 18 });
    if (h > 0.3) k.cyl(1.7, h, 0, 0, 0, '#e9eef5', { n: 16, t: 2.6 });
  });
  a.glow(0, y + 5, 0, '#8fe9ff', 7, 0.8);
}
const asin_ = Math.asin;
function tube(k, c, a) {
  const ring = c.tc && c.tc != 'rainbow' ? c.tc : 'white',
    wild = c.tc == 'rainbow';
  if (sides(c.t).length > 2) hall(k, c, a, wild ? 'yellow' : ring);
  else
    for (const [p, q] of routes(c.t)) {
      const L = segLen(p, q),
        n = bend(p, q) ? 10 : 8,
        F = way(a, p, q, n),
        M = 12,
        A = -0.42,
        Z = PI + 0.42,
        at = (o, t, r) => [o.x + o.dz * cos(t) * r, o.y + AXIS + sin(t) * r, o.z - o.dx * cos(t) * r],
        c0 = col('#d9f6ff');
      k.strip(F, -3.25, 3.25, -0.75, -0.2, '#e9eef5', 1);
      k.strip(F, -2.2, 2.2, -0.2, 0, '#c9d3e0');
      for (const s of [-1, 1]) {
        k.strip(F, s * 2.9 - 0.26, s * 2.9 + 0.26, -0.2, 0.16, ring);
        k.on('b', () => k.strip(F, s * 2.62 - 0.07, s * 2.62 + 0.07, 0.16, 0.24, '#8fe9ff'));
        k.on('v', () => k.strip(F, s * 3.01 - 0.02, s * 3.01 + 0.02, 0.16, AXIS + sin(A) * TUBE, '#d9f6ff'));
      }
      k.on('v', () => {
        for (let j = 0; j < n; j++)
          for (let i = 0; i < M; i++) {
            const t = lerp(A, Z, i / M),
              u = lerp(A, Z, (i + 1) / M),
              m = (t + u) / 2,
              o = F[j];
            k.poly(
              [at(o, t, TUBE), at(o, u, TUBE), at(F[j + 1], u, TUBE), at(F[j + 1], t, TUBE)],
              [o.dz * cos(m), sin(m), -o.dx * cos(m)],
              c0
            );
          }
      });
      for (const u of [0.17, 0.5, 0.83]) {
        const o = spot(p, q, u * L),
          y = a.y(p, q, u * L),
          tilt = -atan2(a.y(p, q, min(L, u * L + 0.4)) - a.y(p, q, max(0, u * L - 0.4)), 0.8);
        k.at(
          o.x,
          y + AXIS,
          o.z,
          () => k.ring(TUBE + 0.04, 0.13, 0, 0, 0, wild ? TIEC[((u * 6) | 0) % 6] : ring, { a0: A, a1: Z, n: 16, m: 6 }),
          atan2(o.dx, o.dz),
          tilt
        );
      }
      const m = spot(p, q, L / 2),
        F0 = bedAt(a.i, m.x, m.z),
        h = a.y(p, q, L / 2) - 0.75 - F0;
      if (h > 0.3)
        k.at(m.x, F0, m.z, () => {
          k.cyl(1.5, 0.6, 0, 0, 0, 'slate', { n: 12 });
          k.cyl(0.8, max(0.2, h - 0.3), 0, 0.3, 0, '#e9eef5', { n: 12 });
          k.cyl(0.8, 0.8, 0, max(0.6, h - 0.8), 0, '#e9eef5', { n: 12, t: 2 });
        });
    }
  // the mouth of the tunnel
  for (const d of sides(c.t)) {
    const j = joined(a.i, d);
    if (j >= 0 && tubeAt(j)) continue;
    const y = edges[a.i * 4 + d];
    k.at(
      DX[d] * 3.7,
      y,
      DZ[d] * 3.7,
      () => {
        arch(k, 5.7, 6.2, 0.75, 0.9, [ring == 'white' ? '#1f6fe5' : ring, 'white'], 11);
        for (const s of [-1, 1]) {
          k.box(1.5, 2.2, 1.1, s * 3.2, -2.2, 0, '#e9eef5', 0.1);
          k.cyl(0.5, 0.4, s * 2.9, 0, 0.5, 'yellow', { n: 12 });
        }
        k.box(5.2, 1.5, 0.8, 0, -2, 0, '#e9eef5', 0.08);
        k.at(0, 7.4, 0.1, () => {
          k.box(3.4, 1.3, 0.4, 0, -0.45, 0, '#1f6fe5', 0.12);
          k.blob(0.62, 0.34, 0.1, 0.12, 0.2, 0.24, 'orange', { n: 14, m: 8 });
          k.ext(
            [
              [-0.4, 0.2],
              [-0.95, 0.55],
              [-0.95, -0.15]
            ],
            0.14,
            0,
            0,
            0.24,
            'orange'
          );
          k.ball(0.08, 0.42, 0.28, 0.33, '#20222c', 6);
        });
        a.glow(0, 4, 1, '#8fe9ff', 6, 0.9);
      },
      atan2(DX[d], DZ[d])
    );
  }
}

// Hills are worked out for the whole board on a grid of 2 x 2 stud columns, so neighbouring squares join into one mountain.
const TUNNEL = 5; // height of the tunnel in bricks: a train with a hat fits through
// Ground of kind 5 was shaped by hand: every column has its own height, also below zero. NONE says that a column has no tunnel in it.
const NONE = -100,
  shaped = c => c.g == 5;
let hill = { n: 0, h: [], lo: [], up: [], tun: [] };
const isHill = c => c.g == 2 || c.g == 3 || c.g == 5;
const bumps = (x, z) => {
  const X = floor(x),
    Z = floor(z),
    f = smooth(x - X),
    g = smooth(z - Z),
    r = (u, w) => rng(u * 3747 + w * 6682 + 11)();
  return lerp(lerp(r(X, Z), r(X + 1, Z), f), lerp(r(X, Z + 1), r(X + 1, Z + 1), f), g);
};
function hillGrid() {
  const X = W * 4,
    Z = H * 4,
    N = X * Z,
    d = new Float32Array(N),
    h = new Int8Array(N),
    lo = new Int8Array(N).fill(NONE),
    up = new Int8Array(N).fill(NONE),
    tun = [];
  if (!cells.some(isHill)) return (hill = { n: X, h, lo, up, tun, peak: -1, flag: -1, snow: 99 });
  for (let i = 0; i < N; i++) {
    const g = cells[((i / X) >> 2) * W + ((i % X) >> 2)].g;
    d[i] = g == 2 || g == 3 ? 99 : 0;
  }
  const look = (x, z) => (x < 0 || z < 0 || x >= X || z >= Z ? 0 : d[z * X + x]);
  for (let p = 0; p < 2; p++) {
    for (let z = 0; z < Z; z++)
      for (let x = 0; x < X; x++)
        if (d[z * X + x])
          d[z * X + x] = min(d[z * X + x], look(x - 1, z) + 1, look(x, z - 1) + 1, look(x - 1, z - 1) + 1.4, look(x + 1, z - 1) + 1.4);
    for (let z = Z - 1; z >= 0; z--)
      for (let x = X - 1; x >= 0; x--)
        if (d[z * X + x])
          d[z * X + x] = min(d[z * X + x], look(x + 1, z) + 1, look(x, z + 1) + 1, look(x + 1, z + 1) + 1.4, look(x - 1, z + 1) + 1.4);
  }
  for (let z = 0; z < Z; z++)
    for (let x = 0; x < X; x++) {
      const i = z * X + x,
        c = cells[(z >> 2) * W + (x >> 2)];
      if (shaped(c)) {
        h[i] = c.f[(z & 3) * 4 + (x & 3)];
        continue;
      }
      if (!d[i]) continue;
      const r = rng((x >> 1) * 73 + (z >> 1) * 1951 + 7)(),
        r2 = rng(x * 31 + z * 517)();
      h[i] = clamp(
        round(
          c.g == 2 ? 1 + min(d[i], 6) * 0.95 + (r > 0.6 ? 1 : 0) : 0.6 + d[i] * (1.15 + 1.35 * bumps(x / 5.5, z / 5.5)) + r * 2.4 + r2 * 1.1
        ),
        1,
        27
      );
    }
  // a track through a hill is a tunnel where the hill is high enough above it, and a ledge where it is not
  cells.forEach((c, i) => {
    if (!isHill(c) || !c.t) return;
    const a = { y: hilly[i] ? (p, q, u) => railY(i, p, q, u) : 0 },
      F = routes(c.t).flatMap(([p, q]) => way(a, p, q, 8)),
      lim = c.t == 15 || isStraight(c.t) ? 2 : 3.45,
      near = [];
    for (let z = 0; z < 4; z++)
      for (let x = 0; x < 4; x++) {
        const px = x * 2 - 3,
          pz = z * 2 - 3,
          t = offTrack(c.t, px, pz);
        if (t < 4.6) {
          const y = nearest(F, px, pz)[1];
          const f = floor((y + 0.05) / B);
          near.push([(floor(i / W) * 4 + z) * X + (i % W) * 4 + x, t, shaped(c) ? f : max(0, f), Math.ceil((y + TUNNEL * B - 0.05) / B)]);
        }
      }
    const on = near.filter(q => q[1] < lim);
    if (shaped(c)) {
      // a tunnel where the land is high enough, a cutting where it is not; over a hole the track stands on legs
      tun[i] = on.every(([g, , , e]) => h[g] > e) && near.filter(([g, , , e]) => h[g] < e).length < 3;
      for (const [g, t, f, e] of near)
        if (tun[i]) {
          if (t < lim) {
            lo[g] = f;
            up[g] = e;
          } else h[g] = max(h[g], e);
        } else if (t < lim) h[g] = min(h[g], f);
      return;
    }
    tun[i] = !hilly[i] || on.filter(([g, , f]) => h[g] >= f + TUNNEL).length > on.length * 0.7;
    for (const [g, t, f, e] of near)
      if (t < lim) {
        if (tun[i]) {
          lo[g] = f;
          up[g] = e;
          h[g] = max(h[g], e + 2);
        } else h[g] = f;
      } else if (tun[i]) h[g] = max(h[g], e + (d[g] > 1.2 ? 1 : 0));
  });
  let peak = -1,
    flag = -1,
    top = 0;
  h.forEach((v, i) => {
    if (shaped(cells[((i / X) >> 2) * W + ((i % X) >> 2)])) top = max(top, v);
    else if (v >= 9 && (flag < 0 || v > h[flag])) flag = i;
    if (v >= 9 && (peak < 0 || v > h[peak])) peak = i;
  });
  return (hill = { n: X, h, lo, up, tun, peak, flag, snow: top < 12 ? 99 : max(11, round((top * 0.66) / 3) * 3) });
}
function mountain(k, c, a) {
  const th = a.th,
    X0 = (a.i % W) * 4,
    Z0 = floor(a.i / W) * 4,
    n = hill.n,
    HT = (x, z) => (x < 0 || z < 0 || x >= n || z >= H * 4 ? 0 : hill.h[z * n + x]),
    big = c.g == 3;
  const snow = hill.flag >= 0 ? max(8, hill.h[hill.flag] * 0.62) : 99,
    wild = c.gc == 'rainbow',
    paint = !wild && c.gc,
    odd = th.kind == 'sand' || th.kind == 'candy';
  if (shaped(c) || carveAt.has(a.i)) terrain(k, c, a);
  else {
    k.box(S, 0.6, S, 0, -0.6, 0, th.g[0], 0.02);
    const tone = (l, top, q) =>
      wild
        ? RAINBOW[l % 6]
        : paint
          ? mix(paint, l % 2 ? 'white' : 'black', 0.05 + q * 0.1)
          : !big || l < 2
            ? th.hill[(q * th.hill.length) | 0]
            : th.kind != 'sand' && l >= snow + q * 2.6
              ? th.cap
              : odd
                ? th.rock[l % 4]
                : th.rock[(q * th.rock.length) | 0];
    for (let z = 0; z < 4; z++)
      for (let x = 0; x < 4; x++) {
        const gx = X0 + x,
          gz = Z0 + z,
          top = HT(gx, gz),
          lo = hill.lo[gz * n + gx],
          hol = lo > NONE,
          px = x * 2 - 3,
          pz = z * 2 - 3;
        if (!top) continue;
        const low = min(HT(gx - 1, gz), HT(gx + 1, gz), HT(gx, gz - 1), HT(gx, gz + 1)),
          floor0 = hol ? hill.up[gz * n + gx] : 0,
          from = max(floor0, min(low, top - 1));
        let q = a.r();
        if (from > floor0) k.box(1.99, (from - floor0) * B, 1.99, px, floor0 * B, pz, tone(from - 1, top, q), 0.01, hol);
        if (hol && lo > 0) for (let l = min(low, lo - 1); l < lo; l++) k.box(1.98, B, 1.98, px, l * B, pz, tone(l, top, a.r()), 0.09);
        for (let l = from; l < top; l++) {
          q = a.r();
          k.box(1.98, B, 1.98, px, l * B, pz, tone(l, top, q), 0.09, l == floor0 && hol);
        }
        const cc = tone(top - 1, top, q),
          t = c.t ? offTrack(c.t, px, pz) : 9;
        if (t > 1.9 || hol) k.studs(2, 2, px, top * B, pz, cc);
        if (top <= 5 && !hol && !paint && !wild && a.r() < 0.3 && t > 3.4)
          th.kind == 'sand'
            ? cactus(k, a, px, top * B, pz, 0.55)
            : th.kind == 'candy'
              ? lolly(k, a, px, top * B, pz, 0.6)
              : pine(k, a, px, top * B, pz, 0.52);
        if (!big && !paint && !wild && t > 2.2 && a.r() < 0.3)
          k.at(px, top * B, pz, () => flower(k, a, 0.5, 0.5, a.pick(['red', 'yellow', 'white', 'pink'])));
        if (big && top >= 9 && hill.flag == gz * n + gx) {
          k.rod([px, top * B, pz], [px, top * B + 3.2, pz], 0.1, 'white');
          a.flag(px, top * B + 2.2, pz, 'red');
        }
      }
  }
  if (!c.t || !hill.tun[a.i]) return;
  // inside of the tunnel: dark walls with a lamp every few studs
  const dark = '#3b4157',
    lit = '#ffd36b';
  for (const [p, q] of routes(c.t)) {
    const L = segLen(p, q),
      F = way(a, p, q, bend(p, q) ? 8 : a.y ? 6 : 1);
    k.on('m', () => {
      if (sides(c.t).length < 3) for (const s of [-1, 1]) k.strip(F, s * 2.12 - 0.07, s * 2.12 + 0.07, -0.2, TUNNEL * B, dark);
      k.strip(F, -2.15, 2.15, TUNNEL * B - 0.12, TUNNEL * B + 0.04, dark, 1);
    });
    if (sides(c.t).length < 3)
      for (const t of [0.2, 0.5, 0.8]) {
        spot(p, q, t * L, _o);
        const y = a.y ? a.y(p, q, t * L) : 0;
        k.at(
          _o.x,
          y + 4.5,
          _o.z,
          () => {
            for (const s of [-1, 1]) {
              k.box(0.16, 0.34, 0.7, s * 1.96, -0.05, 0, 'gold', 0.04);
              k.on('b', () => k.box(0.2, 0.22, 0.56, s * 1.88, 0, 0, lit, 0.05));
            }
          },
          atan2(_o.dx, _o.dz)
        );
        a.glow(_o.x, y, _o.z, '#ffb84d', 4, 0.6);
      }
  }
  for (const d of sides(c.t)) {
    const j = nb(a.i, d);
    if (j >= 0 && hill.tun[j]) continue;
    const st = th.kind == 'candy' ? ['white', 'pink'] : th.kind == 'sand' ? ['#ffe2a8', '#f6c67a'] : ['#eef0f4', '#cfd6e0'];
    k.at(
      DX[d] * 3.95,
      a.y ? edges[a.i * 4 + d] : 0,
      DZ[d] * 3.95,
      () => {
        arch(k, 4.1, 5.85, 0.8, 0.8, st, 9);
        k.box(0.9, 1.15, 1, 0, 5.6, 0.05, 'yellow', 0.1);
        for (const s of [-1, 1]) {
          k.box(1.1, 0.5, 1.1, s * 2.45, 0, 0, st[1], 0.08);
          k.on('b', () => k.ball(0.26, s * 2.45, 3.5, 0.6, '#ffe08a', 10));
          k.box(0.2, 0.5, 0.3, s * 2.45, 3.35, 0.4, 'navy', 0.04);
          a.glow(s * 2.45, 3, 1, '#ffc65c', 4.5, 0.75);
        }
      },
      atan2(DX[d], DZ[d])
    );
  }
}
