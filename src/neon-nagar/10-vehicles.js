  /* ----- Everything you can ride: cars that drift and jump, bikes, hover bikes, flying cars, boats, planes and animals ----- */
  // k: way of moving; v top speed, a push, grip, turn, l length, w width, h height, cam distance, eye height, fp place of the eyes inside, seat of the rider with pose, s engine sound, dirt: how well it runs beside the road
  const CARS = {
    sport: {
      t: 'Bijli GT',
      k: 'car',
      v: 66,
      a: 27,
      grip: 7,
      turn: 2.5,
      l: 4.4,
      w: 2,
      h: 1.25,
      cam: 6.6,
      fp: [0.35, 1.02, -0.1],
      s: 1.5,
      dirt: 0.72,
      cost: 1500
    },
    hatch: {
      t: 'Chhotu',
      k: 'car',
      v: 40,
      a: 15,
      grip: 7.5,
      turn: 2.6,
      l: 3.7,
      w: 1.76,
      h: 1.5,
      cam: 6.3,
      fp: [0.34, 1.25, 0.1],
      s: 1.2,
      dirt: 0.78,
      cost: 300
    },
    suv: {
      t: 'Toofan',
      k: 'car',
      v: 47,
      a: 19,
      grip: 6.6,
      turn: 2.2,
      l: 4.5,
      w: 2.1,
      h: 2,
      cam: 7.4,
      eye: 1.9,
      fp: [0.4, 1.75, 0.1],
      s: 0.85,
      dirt: 1,
      cost: 800
    },
    taxi: {
      t: 'Tikdam Taxi',
      k: 'car',
      v: 44,
      a: 17,
      grip: 7,
      turn: 2.4,
      l: 4.1,
      w: 1.86,
      h: 1.5,
      cam: 6.6,
      fp: [0.36, 1.28, 0.1],
      s: 1,
      dirt: 0.76,
      cost: 400
    },
    police: {
      t: 'Rakshak',
      k: 'car',
      v: 58,
      a: 24,
      grip: 7.4,
      turn: 2.5,
      l: 4.4,
      w: 1.96,
      h: 1.5,
      cam: 6.8,
      fp: [0.36, 1.2, 0.1],
      s: 1.3,
      dirt: 0.82,
      cost: 1200
    },
    van: {
      t: 'Dabba',
      k: 'car',
      v: 38,
      a: 12,
      grip: 6,
      turn: 2,
      l: 4.8,
      w: 2.1,
      h: 2.4,
      cam: 7.8,
      eye: 2.2,
      fp: [0.5, 1.85, 1.3],
      s: 0.8,
      dirt: 0.74,
      cost: 350
    },
    auto: {
      t: 'Tuk-Tuk',
      k: 'car',
      v: 32,
      a: 14,
      grip: 8,
      turn: 3.2,
      l: 2.6,
      w: 1.45,
      h: 2.25,
      cam: 5.8,
      fp: [0, 1.5, 0.3],
      seat: [0, -0.03, 0.02, 1],
      s: 1.9,
      dirt: 0.85,
      cost: 200
    },
    bus: {
      t: 'Nagar Bus',
      k: 'car',
      v: 34,
      a: 9,
      grip: 6,
      turn: 1.4,
      l: 10,
      w: 2.5,
      h: 3,
      cam: 13,
      eye: 3,
      fp: [0.7, 2.1, 4.4],
      s: 0.55,
      dirt: 0.6,
      cost: 900
    },
    truck: {
      t: 'Raja Truck',
      k: 'car',
      v: 36,
      a: 10,
      grip: 6,
      turn: 1.6,
      l: 7.4,
      w: 2.5,
      h: 3.3,
      cam: 11,
      eye: 3,
      fp: [0.6, 2.6, 2.9],
      s: 0.5,
      dirt: 0.8,
      cost: 900
    },
    monster: {
      t: 'Haathi Truck',
      k: 'car',
      v: 44,
      a: 22,
      grip: 5.6,
      turn: 2.2,
      l: 4.5,
      w: 3.4,
      h: 3.2,
      cam: 9.4,
      eye: 2.8,
      fp: [0.4, 2.8, 0.2],
      s: 0.6,
      dirt: 1.05,
      climb: 2.4,
      cost: 2500
    },
    tractor: {
      t: 'Kisan',
      k: 'car',
      v: 17,
      a: 9,
      grip: 9,
      turn: 2,
      l: 3.2,
      w: 2,
      h: 3,
      cam: 7,
      eye: 2,
      fp: [0, 2.2, -0.6],
      seat: [0, 0.72, -0.85, 1],
      s: 0.5,
      dirt: 1.1,
      climb: 1.8,
      cost: 250
    },
    bike: {
      t: 'Phantom',
      k: 'car',
      two: 1,
      v: 70,
      a: 32,
      grip: 8,
      turn: 2.7,
      l: 2.1,
      w: 0.8,
      h: 1.4,
      cam: 5.4,
      eye: 1.4,
      fp: [0, 1.62, 0.1],
      seat: [0, 0.1, -0.32, 14, 0.34],
      s: 2.1,
      dirt: 0.86,
      cost: 1100
    },
    scoot: {
      t: 'Chirp',
      k: 'car',
      two: 1,
      v: 30,
      a: 14,
      grip: 9,
      turn: 3,
      l: 1.6,
      w: 0.7,
      h: 1.3,
      cam: 5,
      eye: 1.3,
      fp: [0, 1.6, 0],
      seat: [0, 0.02, -0.42, 1],
      s: 2.4,
      dirt: 0.8,
      cost: 150
    },
    hover: {
      t: 'Garuda',
      k: 'car',
      two: 1,
      float: 0.45,
      v: 74,
      a: 34,
      grip: 3.6,
      turn: 2.5,
      l: 2.8,
      w: 1,
      h: 1.4,
      cam: 6,
      eye: 1.5,
      fp: [0, 1.7, 0.1],
      seat: [0, 0.03, -0.36, 14, 0.4],
      s: 0,
      dirt: 1.05,
      cost: 3000
    },
    fly: {
      t: 'Vimaan',
      k: 'fly',
      air: 1,
      v: 78,
      a: 1.5,
      up: 22,
      turn: 1.5,
      l: 4.5,
      w: 2.6,
      h: 1.6,
      cam: 8.6,
      eye: 1.6,
      fp: [0.36, 1.3, 0.2],
      base: 0.2,
      s: 0,
      cost: 5000
    },
    heli: {
      t: 'Bhanwra',
      k: 'fly',
      air: 1,
      v: 62,
      a: 1.1,
      up: 17,
      turn: 1.4,
      l: 5,
      w: 2.2,
      h: 3,
      cam: 12,
      eye: 2.4,
      fp: [0.3, 1.9, 1.7],
      base: 0,
      rotor: 1,
      s: -1,
      cost: 4000
    },
    plane: {
      t: 'Patang One',
      k: 'plane',
      air: 1,
      v: 82,
      a: 0.7,
      up: 20,
      turn: 1.1,
      l: 6.8,
      w: 8,
      h: 2.8,
      cam: 13,
      eye: 2.6,
      fp: [0, 2.6, -0.4],
      seat: [0, 1.2, -0.62, 1],
      base: 0,
      s: -2,
      cost: 3500
    },
    boat: {
      t: 'Jheel',
      k: 'boat',
      v: 44,
      a: 17,
      grip: 2,
      turn: 1.5,
      l: 6.2,
      w: 2.3,
      h: 1.2,
      cam: 9,
      eye: 2,
      fp: [0.3, 1.6, -0.4],
      seat: [0.3, 0.28, -0.55, 1],
      s: 0.9,
      cost: 700
    },
    jetski: {
      t: 'Machhli',
      k: 'boat',
      v: 50,
      a: 26,
      grip: 3,
      turn: 2.4,
      l: 2.8,
      w: 0.9,
      h: 1,
      cam: 6,
      eye: 1.5,
      fp: [0, 1.7, 0],
      seat: [0, 0.12, -0.4, 14, 0.15],
      s: 1.7,
      cost: 450
    },
    airboat: {
      t: 'Pankha',
      k: 'boat',
      marsh: 1,
      v: 40,
      a: 18,
      grip: 1.5,
      turn: 1.9,
      l: 4.8,
      w: 2.2,
      h: 2.6,
      cam: 8,
      eye: 2.2,
      fp: [0, 2.1, 0.4],
      seat: [0, 0.62, 0.2, 1],
      s: -2,
      cost: 600
    },
    sub: { t: 'Dubki', k: 'fin', sub: 1, r: 1.6, v: 27, l: 5.4, w: 2.4, h: 2.4, cam: 11, eye: 0.8, fp: [0, 0.3, 2.6], s: -3, cost: 850 },
    whale: {
      t: 'Neela',
      k: 'fin',
      r: 3.6,
      v: 25,
      l: 19,
      w: 6,
      h: 6,
      cam: 25,
      eye: 4,
      fp: [0, 5.2, 3],
      seat: [0, 0.64, 0.3, 17],
      animal: 1
    },
    horse: {
      t: 'Ghoda',
      k: 'mount',
      v: 19,
      j: 11,
      r: 0.7,
      l: 2,
      w: 0.7,
      h: 1.8,
      cam: 6.4,
      eye: 2.4,
      fp: [0, 2.9, 0.1],
      seat: [0, 0.92, -0.05, 13],
      animal: 1
    },
    eleph: {
      t: 'Haathi',
      k: 'mount',
      v: 13,
      j: 7,
      r: 1.3,
      l: 3.4,
      w: 1.8,
      h: 3,
      cam: 10,
      eye: 3.8,
      fp: [0, 4.4, 0.3],
      seat: [0, 2.45, -0.05, 17],
      animal: 1,
      swim: 1,
      smash: 1
    },
    camel: {
      t: 'Oont',
      k: 'mount',
      v: 18,
      j: 9,
      r: 0.7,
      l: 2,
      w: 0.7,
      h: 2.2,
      cam: 7,
      eye: 2.9,
      fp: [0, 3.4, 0],
      seat: [0, 1.42, -0.13, 13],
      animal: 1
    },
    ostrich: {
      t: 'Shutur',
      k: 'mount',
      v: 25,
      j: 13,
      r: 0.5,
      l: 1.4,
      w: 0.7,
      h: 2,
      cam: 6,
      eye: 2.4,
      fp: [0, 2.8, 0.1],
      seat: [0, 1.2, -0.05, 13],
      animal: 1
    },
    tiger: {
      t: 'Sheru',
      k: 'mount',
      v: 23,
      j: 16,
      r: 0.7,
      l: 2,
      w: 0.7,
      h: 1.3,
      cam: 6.2,
      eye: 1.9,
      fp: [0, 2.2, 0.1],
      seat: [0, 0.42, -0.05, 13],
      animal: 1,
      swim: 1
    },
    zebra: {
      t: 'Zebra',
      k: 'mount',
      v: 21,
      j: 12,
      r: 0.7,
      l: 1.9,
      w: 0.7,
      h: 1.7,
      cam: 6.2,
      eye: 2.2,
      fp: [0, 2.7, 0.1],
      seat: [0, 0.68, -0.05, 13],
      animal: 1
    },
    giraffe: {
      t: 'Jiraf',
      k: 'mount',
      v: 17,
      j: 8,
      r: 0.8,
      l: 2,
      w: 0.8,
      h: 4,
      cam: 9,
      eye: 4,
      fp: [0, 4.3, 0.1],
      seat: [0, 2.05, -0.1, 13],
      animal: 1
    },
    rex: {
      t: 'Dino Raja',
      k: 'mount',
      v: 21,
      j: 12,
      r: 1.5,
      l: 5,
      w: 2,
      h: 5,
      cam: 13,
      eye: 5.4,
      fp: [0, 6.2, 0.2],
      seat: [0, 3.55, -0.1, 17],
      animal: 1,
      smash: 1
    },
    tri: {
      t: 'Teen Seeng',
      k: 'mount',
      v: 18,
      j: 8,
      r: 1.2,
      l: 3.4,
      w: 1.6,
      h: 2.4,
      cam: 9,
      eye: 3.2,
      fp: [0, 3.8, 0],
      seat: [0, 1.56, -0.1, 17],
      animal: 1,
      smash: 1
    },
    raptor: {
      t: 'Raptor',
      k: 'mount',
      v: 28,
      j: 15,
      r: 0.6,
      l: 2,
      w: 0.7,
      h: 2,
      cam: 6.4,
      eye: 2.4,
      fp: [0, 2.6, 0],
      seat: [0, 0.74, -0.1, 13],
      animal: 1
    },
    eagle: {
      t: 'Garud',
      k: 'fly',
      air: 1,
      animal: 1,
      wings: 1,
      v: 48,
      a: 1.6,
      up: 15,
      turn: 1.9,
      l: 2.6,
      w: 3,
      h: 1,
      cam: 9,
      eye: 1.6,
      fp: [0, 1.7, 0],
      seat: [0, -0.21, -0.1, 17],
      base: 0.8
    },
    ptera: {
      t: 'Pankhi',
      k: 'fly',
      air: 1,
      animal: 1,
      wings: 1,
      v: 54,
      a: 1.5,
      up: 16,
      turn: 1.8,
      l: 2.6,
      w: 3,
      h: 1,
      cam: 9.5,
      eye: 1.6,
      fp: [0, 1.7, 0],
      seat: [0, -0.36, -0.1, 17],
      base: 0.8
    },
    dolphin: {
      t: 'Dolly',
      k: 'fin',
      v: 26,
      a: 2,
      turn: 2,
      l: 3,
      w: 1,
      h: 1,
      cam: 7.5,
      eye: 1.2,
      fp: [0, 1.7, -0.1],
      seat: [0, -0.26, 0.3, 17],
      animal: 1
    }
  };
  const seatV = new THREE.Vector3(),
    seatAt = (v, x, y, z) => {
      const s = v.s || 1,
        a = -(v.roll || 0),
        b = -(v.pitch || 0),
        ca = cos(a),
        sa = sin(a),
        cb = cos(b),
        sb = sin(b),
        c = cos(v.yaw),
        q = sin(v.yaw),
        x1 = ca * x - sa * y,
        y1 = sa * x + ca * y,
        y2 = cb * y1 - sb * z,
        z2 = sb * y1 + cb * z;
      return seatV.set(v.x + (c * x1 + q * z2) * s, v.y + y2 * s, v.z + (-q * x1 + c * z2) * s);
    };
  const newCar = (n, x, y, z, yaw, o = {}) => ({
    n,
    x,
    y,
    z,
    yaw,
    vx: 0,
    vy: 0,
    vz: 0,
    f: 0,
    st: 0,
    yr: 0,
    pitch: 0,
    roll: 0,
    ground: 1,
    gy: 0,
    spin: 0,
    steer: 0,
    ph: random() * 6,
    amp: 0,
    glow: 0,
    boost: 0,
    slip: 0,
    air: 0,
    flip: 0,
    ex: 0,
    A: rgb8(o.a || pickR(random, CARCOL)),
    B: rgb8(o.b || pickR(random, NEONS)),
    id: ++carId,
    ...o.x
  });
  let carId = 0;
  const CARCOL = [
    '#e5322d',
    '#f4f6fb',
    '#2f6fd0',
    '#22242e',
    '#ffb02a',
    '#2f9a5a',
    '#8b4d9e',
    '#c9ced9',
    '#ff5aa0',
    '#19b5c8',
    '#ff7a1f',
    '#7a3f2f'
  ];
  const qv = { x: 0, z: 0 };
  let skidT = 0;
  function hitWalls(v, S1, y0, y1) {
    // three round bodies along the length; returns how hard it was
    const f0 = sin(v.yaw),
      f1 = cos(v.yaw),
      r = min(S1.w * 0.5, 1.7),
      L = max(0, S1.l / 2 - r * 0.9);
    let nx = 0,
      nz = 0,
      n = 0,
      tq = 0;
    for (const u of S1.l > 6 ? [L, 0, -L] : L > 0.2 ? [L, -L] : [0]) {
      qv.x = v.x + f0 * u;
      qv.z = v.z + f1 * u;
      const ox = qv.x,
        oz = qv.z;
      if (pushOut(qv, r, y0, y1)) {
        const dx = qv.x - ox,
          dz = qv.z - oz;
        v.x += dx;
        v.z += dz;
        nx += dx;
        nz += dz;
        n++;
        tq += (dx * f1 - dz * f0) * Math.sign(u);
      }
    }
    if (!n) return 0;
    const l = hypot(nx, nz);
    if (l < 1e-5) return 0;
    nx /= l;
    nz /= l;
    const d = v.vx * nx + v.vz * nz;
    if (d < 0) {
      v.vx -= nx * d * 1.28;
      v.vz -= nz * d * 1.28;
      v.yr = (v.yr || 0) + clamp(tq * 2.4, -1.4, 1.4) * min(1, -d / 12);
      hitN.x = nx;
      hitN.z = nz;
      return -d;
    }
    return 0;
  }
  const hitN = { x: 0, z: 0 };
  function drive(v, dt, gas, st, hand, nitro, you) {
    const S1 = CARS[v.n],
      f0 = sin(v.yaw),
      f1 = cos(v.yaw),
      r0 = -f1,
      r1 = f0;
    let vf = v.vx * f0 + v.vz * f1,
      vs = v.vx * r0 + v.vz * r1;
    const road = offRoad(v.x, v.z) < 0.5 || !v.ground || flo.k == 1,
      wet = S1.float ? 0 : 1,
      surf = road || kindAt(v.x, v.z) == GR.pave || kindAt(v.x, v.z) == GR.tar || kindAt(v.x, v.z) == GR.promo ? 1 : S1.dirt;
    let top = S1.v * surf * (you ? 1 + G.up.run * 0 : 1) * (v.boost > 0 ? 1.32 : 1);
    v.boost = max(0, (v.boost || 0) - dt);
    if (nitro && G.nitro > 0.02 && gas >= 0 && !S1.animal) {
      v.boost = 0.12;
      G.nitro = max(0, G.nitro - dt * (0.3 - G.up.nitro * 0.05));
      gas = 1;
    }
    v.ex = lerp(v.ex, v.boost > 0 ? 1.5 : gas > 0.2 && (S1.float || S1.air) ? 0.8 : 0, ease(dt, 9));
    if (v.ground) {
      if (gas > 0) vf += (vf < -1 ? 34 : S1.a * (v.boost > 0 ? 1.9 : 1) * max(0.0, 1 - max(0, vf) / top)) * gas * dt;
      else if (gas < 0) vf += (vf > 1.5 ? -36 : -S1.a * 0.7 * max(0, 1 + min(0, vf) / (top * 0.3))) * -gas * dt;
      vf *= Math.exp(-dt * (abs(gas) > 0.05 ? 0.03 : 0.5));
      if (vf > top) vf = lerp(vf, top, ease(dt, 1.6));
      vf -= sin(v.pitch) * 11 * dt * (abs(vf) < 1 && !gas ? 0 : 1);
      if (hand) vf *= Math.exp(-dt * 0.55);
      const g = hand ? 1.5 : S1.grip * (v.slipT > 0 ? 0.55 : 1),
        o = vs;
      vs *= Math.exp(-g * dt);
      vf += Math.sign(vf) * abs(o - vs) * (hand ? 0.3 : 0.42);
      v.slip = abs(vs);
      v.slipT = max(0, (v.slipT || 0) - dt);
      if (hand && abs(vf) > 8) v.slipT = 0.35;
      v.st = lerp(v.st, st, ease(dt, abs(st) > 0.05 ? 7 : 10));
      const lim = 1 / (1 + (max(0, vf) / S1.v) * 1.7),
        want = -v.st * S1.turn * clamp(vf / 6.5, -1, 1) * lim * (hand ? 1.75 : 1);
      v.yr = lerp(v.yr, want, ease(dt, hand ? 6 : 10));
      v.yaw += v.yr * dt;
      v.vx = f0 * vf + r0 * vs;
      v.vz = f1 * vf + r1 * vs;
    } else {
      v.yr = lerp(v.yr, -st * (hand ? 4.4 : 1.1), ease(dt, 5));
      v.yaw += v.yr * dt;
      if (you && hand) {
        v.pr = lerp(v.pr || 0, IN.y * -5.6, ease(dt, 6));
      } else v.pr = lerp(v.pr || 0, 0, ease(dt, 2));
      v.pitch += v.pr * dt;
      v.flip = (v.flip || 0) + v.pr * dt;
      v.spun = (v.spun || 0) + v.yr * dt;
      v.slip = 0;
    }
    v.f = vf;
    v.brake = gas < -0.05 && vf > 2;
    v.x += v.vx * dt;
    v.z += v.vz * dt;
    const L2 = S1.l * 0.34,
      up = S1.climb ? 1.6 : 0.85,
      wl = S1.float ? -0.0 : -999,
      h = (x, z) => max(floorAt(x, z, v.y, up) + (S1.float || 0), wl + (S1.float || 0)),
      hF = h(v.x + f0 * L2, v.z + f1 * L2),
      k1 = flo.k,
      hB = h(v.x - f0 * L2, v.z - f1 * L2),
      hL = h(v.x + f1 * S1.w * 0.38, v.z - f0 * S1.w * 0.38),
      hR = h(v.x - f1 * S1.w * 0.38, v.z + f0 * S1.w * 0.38),
      most = S1.climb || 1.15;
    if ((hF - hB) / (2 * L2) > most && vf > 0 && v.ground) {
      const s = hF - v.y;
      if (s > 0.7) {
        const q = min(vf, vf * 1.2);
        v.vx -= f0 * q;
        v.vz -= f1 * q;
        v.x -= f0 * vf * dt;
        v.z -= f1 * vf * dt;
        if (vf > 7) bump(v, vf, you);
      }
    }
    const tg = S1.two ? (hF + hB) / 2 : max((hF + hB) / 2, (hL + hR) / 2, (hF + hB + hL + hR) / 4);
    if (v.ground) {
      const dy = tg - v.y;
      if (dy < -0.28 - abs(vf) * dt * 0.22 && v.gy > -abs(vf) * 0.5 + (dy / dt) * 0.16) {
        v.ground = 0;
        v.vy = clamp(v.gy, -9, 26);
        v.air = 0;
        v.flip = v.spun = 0;
        v.pr = 0;
      } else {
        v.gy = lerp(v.gy, clamp(dy / dt, -30, 30), ease(dt, 14));
        v.y += dy * ease(dt, 24);
        v.pitch = lerp(v.pitch, atan2(hF - hB, 2 * L2) - clamp((v.lastF || 0) - vf, -1, 1) * 0.06, ease(dt, 13));
        const lean = S1.two ? clamp(v.st * abs(vf) * 0.028, -0.75, 0.75) : -clamp(vs * 0.016 - v.yr * vf * 0.0024, -0.1, 0.1);
        v.roll = lerp(v.roll, -atan2(hL - hR, S1.w * 0.76) * (S1.two ? 0.3 : 1) + lean, ease(dt, 10));
        v.vy = 0;
      }
    } else {
      v.vy -= 23 * dt;
      v.y += v.vy * dt;
      v.air += dt;
      v.roll = lerp(v.roll, 0, ease(dt, 2));
      if (v.y <= tg) {
        const hard = max(0, -(v.vy - v.gy * 0));
        v.y = tg;
        v.ground = 1;
        const tilt = wrapA(v.pitch);
        landed(v, hard, tilt, you);
        v.pitch = tilt;
        v.gy = 0;
        v.vy = 0;
      }
    }
    v.lastF = vf;
    const hit = hitWalls(v, S1, v.y + 0.55, v.y + S1.h);
    if (hit > 4) bump(v, hit, you);
    v.spin += (vf * dt) / (S1.climb && v.n == 'monster' ? 1 : 0.38);
    v.spin %= 6.2831853 * 50;
    v.steer = -v.st * 0.5;
    if (wet && hS(v.x, v.z) < -1 && v.y < -0.7) {
      v.sunk = (v.sunk || 0) + dt;
      v.vx *= Math.exp(-dt * 3);
      v.vz *= Math.exp(-dt * 3);
    } else v.sunk = 0;
    if (you && v.ground) {
      if (v.slip > 4.5 && abs(vf) > 7) {
        G.drift = (G.drift || 0) + dt * v.slip;
        G.nitro = min(1, G.nitro + dt * 0.13);
        if (random() < dt * 34)
          for (const s of [-1, 1]) {
            const w = seatAt(v, s * S1.w * 0.4, 0.1, -S1.l * 0.33);
            FXB.add(
              w.x,
              w.y,
              w.z,
              (random() - 0.5) * 1.5,
              0.8 + random(),
              (random() - 0.5) * 1.5,
              0.5,
              0.9,
              road ? '#d9dcec' : dustCol(v.x, v.z),
              0,
              1.6
            );
          }
        skid(v, S1);
      } else endDrift(v);
      G.nitro = min(1, G.nitro + dt * 0.012);
    }
    if (!road && v.ground && abs(vf) > 9 && !S1.float && random() < dt * 22) {
      const w = seatAt(v, (random() - 0.5) * S1.w, 0.1, -S1.l * 0.4);
      FXB.add(w.x, w.y, w.z, -f0 * 2, 1.4 + random(), -f1 * 2, 0.34, 0.8, dustCol(v.x, v.z), 0, 1.3);
    }
  }
  const DUSTC = {
      [GR.sand]: '#f0d8a0',
      [GR.desert]: '#eab868',
      [GR.redrock]: '#d9845a',
      [GR.dry]: '#d9c070',
      [GR.snow]: '#ffffff',
      [GR.soil]: '#a97a50',
      [GR.ash]: '#6a6470'
    },
    dustCol = (x, z) => DUSTC[kindAt(x, z)] || '#b8b08a';
  function skid(v, S1) {
    if ((skidT -= 1) > 0) return;
    skidT = 2;
    for (const s of [-1, 1]) {
      const w = seatAt(v, s * S1.w * 0.38, 0.03, -S1.l * 0.31);
      TRACKS.add(w.x, w.y + 0.02, w.z, v.yaw + clamp(v.slip * 0.02, 0, 0.4));
    }
  }
  function endDrift() {
    const d = G.drift || 0;
    G.drift = 0;
    if (d > 14) {
      const c = min(60, round(d / 5));
      earn4(c, 'Drift ' + round(d * 10));
      if (d > 40) sfx.cheer();
    }
  }
  function landed(v, hard, tilt, you) {
    if (v.air > 0.3) {
      for (let i = 0; i < min(16, hard); i++)
        FXB.add(
          v.x + (random() - 0.5) * 2,
          v.y + 0.1,
          v.z + (random() - 0.5) * 3,
          (random() - 0.5) * 6,
          random() * 2,
          (random() - 0.5) * 6,
          0.5,
          0.7,
          dustCol(v.x, v.z),
          0,
          1.4
        );
      if (you) {
        sfx.hiss(200, 80, 0, 0.22, min(0.8, hard * 0.04), 0.7);
        G.cam.shake = max(G.cam.shake, min(0.5, hard * 0.02));
      }
    }
    if (!you) return;
    const fl = round(abs(v.flip || 0) / 2 / PI),
      sp = round(abs(v.spun || 0) / PI) * 180;
    if (abs(tilt) > 1.05) {
      v.vx *= 0.4;
      v.vz *= 0.4;
      v.pitch = 0;
      tell4('Ouch! Land on the wheels.');
      return;
    }
    if (v.air > 1.1) {
      G.nitro = min(1, G.nitro + 0.16 + v.air * 0.05);
      const c = round(v.air * 6 + fl * 30 + (sp / 180) * 10);
      earn4(
        c,
        [fl ? (fl > 1 ? fl + ' flips' : 'Flip') : '', sp >= 360 ? sp + ' spin' : '', 'Jump ' + v.air.toFixed(1) + ' s']
          .filter(Boolean)
          .join(' + ')
      );
      G.stat && (G.stat.air = max(G.stat.air || 0, v.air));
      if (fl || v.air > 2) sfx.cheer();
      event4('jump', v.air, fl);
    }
  }
  function bump(v, hit, you) {
    const n = min(14, hit * 0.7),
      x = v.x - hitN.x * 1.2,
      z = v.z - hitN.z * 1.2;
    for (let i = 0; i < n; i++)
      FXB.add(
        x,
        v.y + 0.5 + random() * 0.6,
        z,
        (random() - 0.5) * 9 + hitN.x * 4,
        2 + random() * 5,
        (random() - 0.5) * 9 + hitN.z * 4,
        0.1,
        0.5,
        i % 2 ? '#ffd27a' : '#fff',
        1,
        0,
        16
      );
    if (hit > 13) for (let i = 0; i < 4; i++) debris(x, v.y + 0.8, z, v.A, 7);
    if (you) {
      sfx.hiss(260 + random() * 200, 90, 0, 0.16, min(0.9, hit * 0.045), 0.9);
      sfx.tone(90, 45, 0, 0.14, min(0.4, hit * 0.02), 'square');
      G.cam.shake = max(G.cam.shake, min(0.7, hit * 0.024));
      if (hit > 16) heatUp(0.12, 'wall');
    }
  }
  /* boats: the water carries them, the shore stops them */
  function sail(v, dt, gas, st, nitro, you) {
    const S1 = CARS[v.n],
      f0 = sin(v.yaw),
      f1 = cos(v.yaw),
      r0 = -f1,
      r1 = f0;
    let vf = v.vx * f0 + v.vz * f1,
      vs = v.vx * r0 + v.vz * r1;
    v.boost = max(0, (v.boost || 0) - dt);
    if (nitro && G.nitro > 0.02 && you) {
      v.boost = 0.12;
      G.nitro -= dt * 0.28;
      gas = 1;
    }
    const top = S1.v * (v.boost > 0 ? 1.35 : 1),
      under = min(hS(v.x + f0 * S1.l * 0.4, v.z + f1 * S1.l * 0.4), 0),
      dry = S1.marsh ? 0.7 : -0.6;
    if (v.ground) {
      if (gas > 0) vf += S1.a * (v.boost > 0 ? 1.8 : 1) * (1 - max(0, vf) / top) * gas * dt;
      else vf += S1.a * 0.6 * gas * (vf > 0 ? 1.4 : max(0, 1 + vf / 7)) * dt;
      vf *= Math.exp(-dt * (gas ? 0.05 : 0.55));
      const o = vs;
      vs *= Math.exp(-S1.grip * dt);
      vf += abs(o - vs) * 0.3 * Math.sign(vf);
      v.st = lerp(v.st, st, ease(dt, 5));
      v.yr = lerp(v.yr, (-v.st * S1.turn * clamp(vf / 9, -1, 1)) / (1 + (max(0, vf) / S1.v) * 0.7), ease(dt, 5));
      v.yaw += v.yr * dt;
      v.vx = f0 * vf + r0 * vs;
      v.vz = f1 * vf + r1 * vs;
    } else {
      v.yr = lerp(v.yr, -st * 1.6, ease(dt, 3));
      v.yaw += v.yr * dt;
    }
    v.f = vf;
    v.slip = abs(vs);
    const nx = v.x + v.vx * dt,
      nz = v.z + v.vz * dt,
      d = Math.sign(vf) * S1.l * 0.42;
    if (hS(nx + f0 * d, nz + f1 * d) > dry || hS(nx, nz) > dry) {
      if (abs(vf) > 5) bump(v, abs(vf) * 0.6, you);
      const e = 3,
        gx = hS(v.x + e, v.z) - hS(v.x - e, v.z),
        gz = hS(v.x, v.z + e) - hS(v.x, v.z - e),
        l = hypot(gx, gz) || 1;
      v.vx = v.vx * -0.18 - (gx / l) * 2.4;
      v.vz = v.vz * -0.18 - (gz / l) * 2.4;
      v.x += v.vx * dt;
      v.z += v.vz * dt;
    } else {
      v.x = nx;
      v.z = nz;
    }
    const T = G.time,
      wave = (x, z) => sin(x * 0.11 + T * 1.3) * 0.16 + sin(z * 0.13 - T * 1.1) * 0.13 + sin((x + z) * 0.05 + T * 0.7) * 0.2,
      lift = min(0.45, max(0, vf) * 0.011),
      base = S1.marsh ? max(0, colTop(v.x, v.z)) : 0,
      wy = base + wave(v.x, v.z) + lift;
    if (v.ground) {
      const want = wy,
        dv = (want - v.y) / dt;
      if (vf > 20 && dv < -3.4 && v.gy > 0.7) {
        v.ground = 0;
        v.vy = v.gy * 1.7;
        v.air = 0;
      } else {
        v.gy = lerp(v.gy, clamp(dv, -6, 6), ease(dt, 9));
        v.y = lerp(v.y, want, ease(dt, 11));
      }
      const a = wave(v.x + f0 * 2, v.z + f1 * 2) - wave(v.x - f0 * 2, v.z - f1 * 2);
      v.pitch = lerp(v.pitch, a * 0.25 + min(0.14, vf * 0.0036), ease(dt, 6));
      v.roll = lerp(v.roll, v.st * min(1, abs(vf) / 24) * 0.34, ease(dt, 5));
    } else {
      v.vy -= 15 * dt;
      v.y += v.vy * dt;
      v.air += dt;
      if (v.y < wy) {
        v.y = wy;
        v.ground = 1;
        if (you) splash(v.x, 0, v.z, 6 + v.air * 6);
        v.gy = 0;
      }
    }
    const hit = hitWalls(v, S1, v.y + 0.1, v.y + 1.4);
    if (hit > 4) bump(v, hit, you);
    v.spin += dt * (S1.marsh ? 12 + max(0, gas) * 26 : 0);
    if (abs(vf) > 6 && v.ground && random() < dt * (you ? 60 : 12))
      for (const s of [-1, 1]) {
        const w = seatAt(v, s * S1.w * 0.45, 0, S1.l * 0.12);
        FXB.add(
          w.x,
          0.1 + base,
          w.z,
          r0 * -s * (1 + vf * 0.06) * -1 + v.vx * 0.3,
          1 + random() * vf * 0.07,
          r1 * -s * (1 + vf * 0.06) * -1 + v.vz * 0.3,
          0.3,
          0.7,
          '#eaf8ff',
          0,
          1.2,
          8
        );
      }
    if (you && v.slip > 5) {
      G.nitro = min(1, G.nitro + dt * 0.1);
    }
    if (you && abs(vf) > 5 && (v.wk = (v.wk || 0) + dt) > 0.05) {
      v.wk = 0;
      WAKE.add(v.x - f0 * S1.l * 0.5, base + 0.05, v.z - f1 * S1.l * 0.5, v.yaw, 1 + min(1.4, abs(vf) * 0.04));
    }
  }
  /* up in the air: flying cars, the helicopter, the big birds */
  function flyStep(v, dt, gas, st, lift, nitro, you) {
    const S1 = CARS[v.n],
      f0 = sin(v.yaw),
      f1 = cos(v.yaw);
    v.boost = max(0, (v.boost || 0) - dt);
    if (nitro && G.nitro > 0.02 && you) {
      v.boost = 0.12;
      G.nitro = max(0, G.nitro - dt * 0.2);
      gas = 1;
    }
    let vf = v.vx * f0 + v.vz * f1,
      vs = v.vx * -f1 + v.vz * f0;
    const top = S1.v * (v.boost > 0 ? 1.4 : 1),
      fl = max(floorAt(v.x, v.z, v.y, 1.2), S1.animal ? 0.3 : 0) + S1.base,
      hi = v.y - fl,
      dive = S1.animal && you && gas > 0.1 ? -sin(G.cam.pitch - 0.12) * 1.2 : 0;
    if (S1.k == 'plane') {
      v.thr = clamp((v.thr || 0) + (gas > 0.05 ? 0.7 : gas < -0.05 ? -1.1 : hi > 1 ? (0.62 - (v.thr || 0)) * 0.5 : -0.25) * dt, 0, 1);
      vf = lerp(vf, top * v.thr, ease(dt, hi > 1 ? 0.5 : 0.62));
      const can = clamp((vf - 17) / 14, 0, 1);
      v.st = lerp(v.st, st, ease(dt, 3));
      v.yr = lerp(v.yr, -v.st * S1.turn * (hi > 1 ? 0.4 + can * 0.6 : min(1, vf / 8)), ease(dt, 3));
      v.vy = lerp(v.vy, hi < 0.1 && lift <= 0 ? 0 : lift * S1.up * can - (1 - can) * 11, ease(dt, 1.8));
    } else {
      vf = lerp(vf, gas * (gas < 0 ? top * 0.35 : top), ease(dt, S1.a * (abs(gas) > 0.05 ? 1 : 0.7)));
      v.st = lerp(v.st, st, ease(dt, 5));
      v.yr = lerp(v.yr, -v.st * S1.turn, ease(dt, 4));
      v.vy = lerp(v.vy, lift * S1.up + dive * abs(vf) * 0.7, ease(dt, 2.6));
    }
    v.yaw += v.yr * dt;
    vs *= Math.exp(-dt * 2.2);
    v.vx = f0 * vf - f1 * vs;
    v.vz = f1 * vf + f0 * vs;
    v.f = vf;
    v.x += v.vx * dt;
    v.z += v.vz * dt;
    v.y += v.vy * dt;
    const f2 = max(floorAt(v.x, v.z, v.y - v.vy * dt, 1.2), S1.animal ? 0.3 : 0) + S1.base;
    if (v.y < f2) {
      if (v.vy < -14 && you) bump(v, 9, you);
      v.y = f2;
      v.vy = max(0, v.vy);
    }
    v.y = min(v.y, 620);
    v.ground = v.y - f2 < 0.1 ? 1 : 0;
    v.hi = v.y - f2;
    const hit = hitWalls(v, { ...S1, w: min(S1.w, 2.6) }, v.y + 0.2, v.y + S1.h);
    if (hit > 5) bump(v, hit, you);
    const g = v.ground && S1.k != 'fly' ? 0 : 1;
    v.pitch = lerp(
      v.pitch,
      S1.k == 'plane'
        ? clamp(v.vy / max(14, vf), -0.6, 0.6)
        : S1.animal
          ? clamp(v.vy * 0.03, -0.7, 0.6)
          : (-vf / S1.v) * 0.2 * g + v.vy * 0.008,
      ease(dt, 3.4)
    );
    v.roll = lerp(v.roll, v.st * min(1, abs(vf) / 24) * (S1.k == 'plane' ? 0.85 : 0.5) * g, ease(dt, 3.4));
    if (!v.ground && S1.k == 'fly' && !S1.animal) {
      v.y += sin(G.time * 2 + v.id) * 0.004;
    }
    v.spin += dt * (S1.rotor ? (you || v.on ? 26 : 0) : S1.k == 'plane' ? 6 + (v.thr || 0) * 30 : 0);
    v.ex = lerp(v.ex, v.boost > 0 ? 1.8 : max(0, gas) * 0.9, ease(dt, 6));
    if (S1.wings) {
      v.amp = lerp(v.amp, v.ground ? 0.1 : lift > 0 || vf < 14 ? 1 : 0.32, ease(dt, 3));
      v.ph += dt * (lift > 0 || vf < 14 ? 9 : 4);
      if (v.ground) {
        v.ph += abs(vf) * dt;
      }
    }
  }
  /* on the back of an animal */
  function trot(v, dt, you) {
    const S1 = CARS[v.n],
      c = G.cam,
      m = min(1, hypot(IN.x, IN.y)),
      dir = c.yaw - (m > 0.05 ? atan2(IN.x, IN.y) : 0),
      fast = IN.run || IN.nitro,
      want = m * S1.v * (fast ? 1 : 0.58),
      wl = hS(v.x, v.z) < -1 && S1.swim ? -S1.h * 0.32 : -999;
    if (m > 0.08) v.yaw += clamp(wrapA(dir - v.yaw), -1, 1) * ease(dt, 6) * (v.ground ? 1 : 0.4) * 1;
    v.f = lerp(v.f, want, ease(dt, want > v.f ? 1.9 : 3.2));
    const f0 = sin(v.yaw),
      f1 = cos(v.yaw),
      hF = floorAt(v.x + f0 * S1.l * 0.4, v.z + f1 * S1.l * 0.4, v.y, 1.5),
      hB = floorAt(v.x - f0 * S1.l * 0.4, v.z - f1 * S1.l * 0.4, v.y, 1.5);
    if (hF - v.y > 2.6) v.f = min(v.f, 1);
    v.vx = f0 * v.f;
    v.vz = f1 * v.f;
    v.x += v.vx * dt;
    v.z += v.vz * dt;
    const fl = max((hF + hB) / 2, wl),
      sw = fl == wl;
    if (IN.jumpHit) {
      IN.jumpHit = 0;
      if (v.ground) {
        v.vy = S1.j * (sw ? 0.5 : 1);
        v.ground = 0;
        v.air = 0;
        sfx.tone(200, 420, 0, 0.14, 0.1, 'triangle');
      }
    }
    if (v.ground) {
      if (fl < v.y - 1.3) {
        v.ground = 0;
        v.vy = 0;
        v.air = 0;
      } else {
        v.y = lerp(v.y, fl, ease(dt, 15));
        v.vy = 0;
      }
      v.pitch = lerp(v.pitch, sw ? 0.12 : atan2(hF - hB, S1.l * 0.8) * 0.8 + sin(v.ph) * 0.035 * v.amp, ease(dt, 8));
    } else {
      v.vy -= 25 * dt;
      v.y += v.vy * dt;
      v.air += dt;
      v.pitch = lerp(v.pitch, clamp(v.vy * 0.03, -0.4, 0.4), ease(dt, 6));
      if (v.y <= fl) {
        v.y = fl;
        v.ground = 1;
        if (sw) splash(v.x, 0, v.z, 8);
        else if (S1.r > 1) {
          G.cam.shake = max(G.cam.shake, 0.3);
          dust(v.x, v.y, v.z, 10);
          sfx.hiss(160, 60, 0, 0.2, 0.6, 0.6);
        }
        if (S1.smash && v.air > 0.7) shockRing(v.x, v.y, v.z, 1);
      }
    }
    qv.x = v.x;
    qv.z = v.z;
    if (pushOut(qv, S1.r, v.y + 1.1, v.y + S1.h)) {
      v.x = qv.x;
      v.z = qv.z;
      const l = hypot(pushed.x, pushed.z) || 1,
        d = (f0 * pushed.x + f1 * pushed.z) / l;
      if (d < -0.5) v.f *= Math.exp(-dt * 9);
    }
    const o = v.ph;
    v.amp = lerp(v.amp, v.ground ? clamp(v.f / S1.v, 0, 1) * 0.95 + (sw ? 0.3 : 0) : 0.3, ease(dt, 7));
    v.ph += dt * (v.f > 0.3 || sw ? 3.4 + v.f * (S1.r > 1 ? 0.5 : 0.62) : 0);
    v.roll = 0;
    if (v.ground && v.f > 2 && floor(o / PI) != floor(v.ph / PI)) {
      sfx.hiss(S1.r > 1 ? 180 : 520, 120, 0, S1.r > 1 ? 0.12 : 0.05, S1.r > 1 ? 0.5 : 0.22, 1);
      if (S1.r > 1.2) G.cam.shake = max(G.cam.shake, 0.12);
      if (v.f > 12) dust(v.x, v.y, v.z, 2);
    }
    v.hp = lerp(v.hp || 0, v.f > 8 ? 0.12 : 0, ease(dt, 3));
    v.ex = lerp(v.ex, G.roar > 0 ? 0.7 : 0, ease(dt, 8));
  }
  /* a dolphin: under the water, over the water */
  function finStep(v, dt) {
    const S1 = CARS[v.n],
      c = G.cam,
      m = min(1, hypot(IN.x, IN.y)),
      dir = c.yaw - (m > 0.05 ? atan2(IN.x, IN.y) : 0),
      fast = IN.run || IN.nitro,
      sub = v.y < -0.35 || !!S1.sub;
    if (m > 0.08) v.yaw += clamp(wrapA(dir - v.yaw), -1.2, 1.2) * ease(dt, 3.4);
    v.f = lerp(v.f, m * S1.v * (fast ? 1 : 0.6), ease(dt, 1.8));
    if (sub) {
      const up = (IN.jump ? 1 : 0) - (IN.sink ? 1 : 0),
        w = up ? up * 0.8 : m > 0.1 ? clamp(-c.pitch * 1.1 + 0.12, -0.9, 0.9) : clamp(-0.8 - v.y, -0.5, 0.5) * 0.6;
      v.tilt = lerp(v.tilt || 0, w, ease(dt, 3));
      v.vy = lerp(v.vy, sin(v.tilt) * max(v.f, 4), ease(dt, 4));
    } else {
      v.vy -= 17 * dt;
    }
    const wasSub = sub,
      f = max(0, v.f) * (sub ? cos(v.tilt || 0) : 1);
    v.vx = sin(v.yaw) * f;
    v.vz = cos(v.yaw) * f;
    let nx = v.x + v.vx * dt,
      nz = v.z + v.vz * dt;
    if (hS(nx, nz) > -1 - (S1.r || 0.6)) {
      v.f *= -0.2;
      nx = v.x;
      nz = v.z;
    }
    v.x = nx;
    v.z = nz;
    v.y += v.vy * dt;
    if (S1.sub && v.y > -0.3) {
      v.y = lerp(v.y, -0.3 + sin(G.time * 1.6) * 0.08, ease(dt, 8));
      v.vy = min(v.vy, 0);
      v.tilt = min(v.tilt || 0, 0);
    }
    if (S1.r) {
      hitWalls(v, S1, v.y - 1, v.y + 1.4);
      const t = floorAt(v.x, v.z, v.y, S1.r);
      if (v.y < t + S1.r * 0.8 && t > hS(v.x, v.z) + 0.2) {
        v.y = t + S1.r * 0.8;
        v.vy = max(0, v.vy);
      }
    }
    v.spin -= dt * (2 + v.f * 1.4);
    const b = hS(v.x, v.z) + (S1.r || 0.8);
    if (v.y < b) {
      v.y = b;
      v.tilt = max(0, v.tilt || 0);
    }
    const now = v.y < -0.35 || !!S1.sub;
    if (wasSub != now) {
      splash(v.x, 0, v.z, 5 + abs(v.vy));
      if (!now) {
        v.top = 0;
        v.vy *= 1.25;
      } else if ((v.top || 0) > 3) {
        earn4(round(v.top * 3), 'Leap ' + v.top.toFixed(1) + ' m');
        event4('leap', v.top);
      }
    }
    if (!now) v.top = max(v.top || 0, v.y);
    v.pitch = lerp(v.pitch, clamp(atan2(v.vy, max(5, f)), -1.2, 1.2), ease(dt, 6));
    v.roll = lerp(v.roll, 0, ease(dt, 3));
    v.ph += dt * (4 + v.f * 0.5);
    v.amp = 0.3 + min(0.7, v.f * 0.04);
    v.ground = 0;
    if (now && v.f > 8 && random() < dt * 14) FXB.add(v.x, v.y, v.z, 0, 1.5, 0, 0.15, 1, '#c8f6ff', 0);
  }

  /* ----- getting in and out ----- */
  function enter4(v) {
    const p = G.p,
      S1 = CARS[v.n];
    if (G.v || G.busy) return;
    G.v = v;
    v.mine = 1;
    v.on = 1;
    G.build = 0;
    HOOK.on = 0;
    p.glide = 0;
    p.wet = 0;
    G.dance = 0;
    const n = TRAF.indexOf(v);
    if (n >= 0) {
      TRAF.splice(n, 1);
      LOOSE.push(v);
      if (!S1.animal && !v.bot) hopOut(v);
    } else if (!LOOSE.includes(v)) {
      const m = ANIM.indexOf(v);
      if (m >= 0) ANIM.splice(m, 1);
      LOOSE.push(v);
    }
    v.road = null;
    G.cam.still = 1;
    if (S1.animal) {
      animalVoice(v.n);
      hearts(v.x, v.y + S1.h + 0.4, v.z);
    } else {
      sfx.hiss(900, 300, 0, 0.09, 0.4, 1.4);
      if (S1.s) sfx.tone(60, 120, 0.1, 0.5, 0.2, 'sawtooth', 0.1);
    }
    hush4();
    banner4(
      S1.t,
      S1.animal
        ? 'Your friend for the ride'
        : S1.air
          ? 'Flying'
          : S1.k == 'boat'
            ? 'On the water'
            : S1.sub
              ? keys4
                ? 'Space up, X down, or look where you want to go'
                : 'Look where you want to go'
              : ''
    );
    event4('enter', v.n);
    G.radioT = 0.6;
  }
  function leave4(soft) {
    const v = G.v,
      p = G.p;
    if (!v) return;
    const S1 = CARS[v.n],
      fin = S1.k == 'fin',
      air = !fin && ((S1.air && v.hi > 3) || v.y > floorAt(v.x, v.z, v.y, 1) + 4);
    G.v = null;
    v.on = 0;
    v.ex = 0;
    v.mine = 1;
    endDrift();
    let ok = 0;
    for (const [a, b] of [
      [1, 0],
      [-1, 0],
      [0, -1],
      [0, 1],
      [1, 1],
      [-1, -1]
    ]) {
      const d = [a * (S1.w / 2 + 0.7), b * (S1.l / 2 + 0.9)],
        x = v.x + cos(v.yaw) * d[0] + sin(v.yaw) * d[1],
        z = v.z - sin(v.yaw) * d[0] + cos(v.yaw) * d[1];
      qv.x = x;
      qv.z = z;
      if (!pushOut(qv, 0.4, v.y + 0.7, v.y + 1.7)) {
        p.x = x;
        p.z = z;
        ok = 1;
        break;
      }
    }
    if (!ok) {
      p.x = v.x;
      p.z = v.z;
      p.y = v.y + S1.h;
    }
    p.y = air ? v.y : max(v.y, floorAt(p.x, p.z, v.y, 1.2));
    if (fin) {
      p.y = max(v.y + S1.h * 0.6, hS(p.x, p.z) + 1);
      p.wet = p.y < 0 ? 1 : 0;
      soft = 1;
    }
    p.vx = v.vx * 0.6;
    p.vy = air ? 6 : soft ? 0 : 3;
    p.vz = v.vz * 0.6;
    p.yaw = v.yaw;
    p.ground = 0;
    p.jumps = air ? 1 : 0;
    p.pitch = 0;
    p.air = 0.2;
    if (air) hint4(keys4 ? 'Press Space twice to open your glider' : 'Tap Jump twice to open your glider');
    G.cam.still = 1;
    hush4();
    sfx.hiss(500, 900, 0, 0.08, 0.3, 1.4);
    event4('leave', v.n);
  }
  function rideStep4(dt) {
    // your hands on the wheel
    const v = G.v,
      S1 = CARS[v.n],
      p = G.p;
    let gas = IN.y,
      st = IN.x;
    if (G.stop > 0) {
      gas = 0;
      st = 0;
    }
    if (S1.k == 'car') drive(v, dt, gas, st, IN.drift || (IN.jump && !IN.touch), IN.nitro || IN.run, 1);
    else if (S1.k == 'boat') sail(v, dt, gas, st, IN.nitro || IN.run, 1);
    else if (S1.k == 'mount') trot(v, dt, 1);
    else if (S1.k == 'fin') finStep(v, dt);
    else flyStep(v, dt, gas, st, clamp((IN.jump ? 1 : 0) - (IN.sink ? 1 : 0), -1, 1), IN.nitro || IN.run, 1);
    v.glow = (V.uNite.value > 0.3 && !S1.animal ? 1 : 0) + (v.brake ? 2 : 0);
    p.x = v.x;
    p.y = v.y;
    p.z = v.z;
    p.vx = v.vx;
    p.vy = v.vy;
    p.vz = v.vz;
    if (S1.k != 'mount') IN.jumpHit = 0;
    if (v.sunk > 1.1) {
      leave4(1);
      LOOSE.splice(LOOSE.indexOf(v), 1);
      splash(v.x, 0, v.z, 12);
      tell4('Your ' + S1.t + ' went swimming. The garage sends a new one.');
    }
    if (IN.horn) {
      IN.horn = 0;
      if (S1.animal) {
        animalVoice(v.n);
        if (S1.smash) {
          G.roar = 0.8;
          shockRing(v.x, v.y, v.z, 0);
        }
      } else horn4(v.n);
      event4('horn');
    }
    G.roar = max(0, (G.roar || 0) - dt);
    for (const o of [TRAF, LOOSE]) for (const q of o) if (q != v) carHit(v, q, 1);
    smash(v, S1, dt);
  }
  function carHit(v, q, you) {
    const A = CARS[v.n],
      B1 = CARS[q.n];
    if (abs(v.y - q.y) > 2.2 || A.k == 'fin' || B1.k == 'fin') return;
    const ra = min(A.w, 3) * 0.5,
      rb = min(B1.w, 3) * 0.5,
      la = max(0, A.l / 2 - ra),
      lb = max(0, B1.l / 2 - rb);
    if (hypot(v.x - q.x, v.z - q.z) > A.l / 2 + B1.l / 2 + 0.4) return;
    for (const a of la > 0.3 ? [-la, 0, la] : [0])
      for (const b of lb > 0.3 ? [-lb, 0, lb] : [0]) {
        const ax = v.x + sin(v.yaw) * a,
          az = v.z + cos(v.yaw) * a,
          bx = q.x + sin(q.yaw) * b,
          bz = q.z + cos(q.yaw) * b,
          dx = ax - bx,
          dz = az - bz,
          d = hypot(dx, dz) || 0.01,
          m = ra + rb - d;
        if (m <= 0) continue;
        const nx = dx / d,
          nz = dz / d,
          ma = A.l * A.w * A.h,
          mb = B1.l * B1.w * B1.h,
          s = mb / (ma + mb);
        v.x += nx * m * s;
        v.z += nz * m * s;
        q.x -= nx * m * (1 - s);
        q.z -= nz * m * (1 - s);
        const rv = (v.vx - q.vx) * nx + (v.vz - q.vz) * nz;
        if (rv < 0) {
          const j = -rv * 1.25;
          v.vx += nx * j * s;
          v.vz += nz * j * s;
          q.vx -= nx * j * (1 - s);
          q.vz -= nz * j * (1 - s);
          if (-rv > 3) {
            hitN.x = nx;
            hitN.z = nz;
            if (TRAF.includes(q)) {
              TRAF.splice(TRAF.indexOf(q), 1);
              LOOSE.push(q);
              q.loose = 5;
            } else q.loose = max(q.loose || 0, 4);
            q.yr = (q.yr || 0) + (b * (nx * cos(q.yaw) - nz * sin(q.yaw)) > 0 ? -1 : 1) * min(3, -rv * 0.1);
            bump(v, -rv * 0.8, you);
            if (you) {
              heatUp(q.n == 'police' ? 0.8 : -rv > 14 ? 0.34 : 0.06, 'car');
              event4('crash', -rv);
            }
          }
        }
        return;
      }
  }
