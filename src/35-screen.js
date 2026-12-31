/* ===== Buttons and trays ===== */
const SHAPES = {
  share:
    'M6 9.200a2.800 2.800 0 1 0 0 5.600a2.800 2.800 0 1 0 0-5.600zM17.500 2.700a2.800 2.800 0 1 0 0 5.600a2.800 2.800 0 1 0 0-5.600zM17.500 15.700a2.800 2.800 0 1 0 0 5.600a2.800 2.800 0 1 0 0-5.600zM7 11.900l9.600-5.500 1 1.700-9.600 5.500zM7 12.100l1-1.700 9.600 5.500-1 1.700z',
  film: 'M3 10h18v9.500a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 19.500zm6.500 2.400v6l5.200-3zM2.800 6.300 19.500 2.200a.9.9 0 0 1 1.100.7l.5 2-18 4.500-.8-1.900a.9.9 0 0 1 .5-1.200z',
  dusk: 'M12 7a6 6 0 0 1 6 6H6a6 6 0 0 1 6-6zM2 15h20v2.200H2zm3 4.200h14v2.200H5zM11 2h2v3h-2zM3.900 6.300l1.400-1.400 2.100 2.100L6 8.400zM16.600 7l2.100-2.100 1.400 1.400L18 8.400z',
  go: 'M7 4.2v15.6a1 1 0 0 0 1.5.86l13-7.8a1 1 0 0 0 0-1.72l-13-7.8A1 1 0 0 0 7 4.2z',
  stop: 'M5.5 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm9 0h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z',
  boost: 'M14.2 1.8 4.4 13.6c-.5.6-.1 1.5.7 1.5h4.8l-1.6 6.6c-.2 1 1 1.6 1.7.8l9.7-11.9c.5-.6.1-1.5-.7-1.5h-4.7l1.6-6.5c.2-1-1-1.6-1.7-.8z',
  horn: 'M3 9.2h3.6L16 4.3a1 1 0 0 1 1.5.9v13.6a1 1 0 0 1-1.5.9l-9.4-4.9H3a1 1 0 0 1-1-1v-3.6a1 1 0 0 1 1-1zm3.5 6.8h3l1.2 4.3a1 1 0 0 1-1 1.2H8.2a1 1 0 0 1-1-.8zM19.5 8.5a5 5 0 0 1 0 7z',
  moon: 'M20.5 14.8A9 9 0 1 1 9.2 3.5a.8.8 0 0 1 1 1.1 7.2 7.2 0 0 0 9.2 9.2.8.8 0 0 1 1.1 1z',
  sun: 'M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zM11 1h2v4h-2zm0 18h2v4h-2zM1 11h4v2H1zm18 0h4v2h-4zM4.9 3.5l2.8 2.8-1.4 1.4-2.8-2.8zm12.8 12.8 2.8 2.8-1.4 1.4-2.8-2.8zM3.5 19.1l2.8-2.8 1.4 1.4-2.8 2.8zM16.3 6.3l2.8-2.8 1.4 1.4-2.8 2.8z',
  sound:
    'M3 9h4l5-4.5a.8.8 0 0 1 1.3.6v13.8a.8.8 0 0 1-1.3.6L7 15H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zm12.5-1.2a5.5 5.5 0 0 1 0 8.4zm1.6-4a9.5 9.5 0 0 1 0 16.4l-.9-1.7a7.6 7.6 0 0 0 0-13z',
  mute: 'M3 9h4l5-4.5a.8.8 0 0 1 1.3.6v13.8a.8.8 0 0 1-1.3.6L7 15H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zm13-.7 1.4-1.4 2.1 2.2 2.1-2.2L23 8.3l-2.1 2.2 2.1 2.1-1.4 1.4-2.1-2.1-2.1 2.1-1.4-1.4 2.1-2.1z',
  open: 'M7 10V7a5 5 0 0 1 9.7-1.7l-2.3.8A2.6 2.6 0 0 0 9.4 7v3H18a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 18 21H6a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 6 10z',
  shutlock:
    'M7 10V7a5 5 0 0 1 10 0v3h1a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 18 21H6a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 6 10zm2.4 0h5.2V7a2.6 2.6 0 0 0-5.2 0z',
  camera:
    'M9 4.5h6l1.5 2.5H20a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 19H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 7h3.5zm3 4.3a4.2 4.2 0 1 0 0 8.4 4.2 4.2 0 0 0 0-8.4zm0 2a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4z',
  spin: 'M12 4a8 8 0 0 1 7.7 5.8l2-.6-1.4 5.3-4.5-3 2-.6A5.8 5.8 0 0 0 7 9.2L5.2 7.9A8 8 0 0 1 12 4zM3.7 9.5l4.5 3-2 .6A5.8 5.8 0 0 0 17 14.8l1.8 1.3A8 8 0 0 1 4.3 14.2l-2 .6z',
  plus: 'M10.5 4h3v6.5H20v3h-6.5V20h-3v-6.5H4v-3h6.5z',
  minus: 'M4 10.5h16v3H4z',
  x: 'M5.6 3.5 12 9.9l6.4-6.4 2.1 2.1-6.4 6.4 6.4 6.4-2.1 2.1-6.4-6.4-6.4 6.4-2.1-2.1L9.9 12 3.5 5.6z',
  back: 'M10.5 4 2.8 12l7.7 8 2-2-4.2-4.5H21v-3H8.3L12.5 6z',
  look: 'M12 1.5 16 6h-2.6v4.6H18V8l4.5 4-4.5 4v-2.6h-4.6V18H16l-4 4.5L8 18h2.6v-4.6H6V16l-4.5-4L6 8v2.6h4.6V6H8z',
  paint:
    'M20.9 3.1a2.3 2.3 0 0 0-3.2 0L9.3 11.5l3.2 3.2 8.4-8.4a2.3 2.3 0 0 0 0-3.2zM8.2 12.9c-2.2 0-3.7 1.5-3.8 3.5-.1 1.7-.9 2.8-2.3 3.4 1.6 1.1 3.6 1.5 5.3 1.3 2.7-.3 4.4-2.1 4.4-4.6z',
  erase:
    'M15.7 3.2 21 8.5a2 2 0 0 1 0 2.8L13.3 19H21v2.4H7.5L3 16.9a2 2 0 0 1 0-2.8L13.9 3.2a1.3 1.3 0 0 1 1.8 0zM8.3 10.9l-3.6 3.6a1 1 0 0 0 0 1.4L7.8 19h2.2l3.6-2.8z',
  undo: 'M9.5 3.5 3 9.5l6.5 6V12H14a3.7 3.7 0 0 1 0 7.4H9v2.6h5a6.3 6.3 0 0 0 0-12.6H9.5z',
  redo: 'M14.5 3.5 21 9.5l-6.5 6V12H10a3.7 3.7 0 0 0 0 7.4h5v2.6h-5a6.3 6.3 0 0 1 0-12.6h4.5z',
  tick: 'M9.5 18.5 3 12l2.4-2.4 4.1 4.1 9.1-9.1L21 7z',
  wand: 'M14.7 7.3 17 9.6 6.8 19.8a1.6 1.6 0 0 1-2.3-2.3zM18 1l.9 2.6 2.6.9-2.6.9L18 8l-.9-2.6-2.6-.9 2.6-.9zM9 2l.7 2 2 .7-2 .7L9 7.4l-.7-2-2-.7 2-.7zm11.5 9 .7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z',
  loop: 'M12 5V1.5L7 6l5 4.5V7.4a4.8 4.8 0 1 1-4.8 4.8H4.8A7.2 7.2 0 1 0 12 5z',
  bird: 'M2 7c3-2 6-1 8 2 1-3 4-5 7-4l5 1-3.5 2.2C18 14 14 18 8 18c2-1 3-2 3.5-3.5C7.5 14.5 4 11.5 2 7z',
  dice: 'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 3.4a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zm8 0a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zM12 10.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zM8 14a1.8 1.8 0 1 0 0 3.6A1.8 1.8 0 0 0 8 14zm8 0a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6z',
  star: 'M12 1.800l3 6.500 7.100.900-5.200 4.900 1.400 7L12 17.600 5.700 21.100l1.400-7L1.900 9.200 9 8.300z',
  game: 'M7 6h10a5.500 5.500 0 0 1 5.400 6.600l-.900 4.400a3 3 0 0 1-5.200 1.300L14.600 16H9.400l-1.700 2.300A3 3 0 0 1 2.500 17l-.900-4.400A5.500 5.500 0 0 1 7 6zm0 2.800v1.900H5.100v2H7v1.900h2v-1.900h1.900v-2H9V8.800zm8.300.300a1.300 1.300 0 1 0 0 2.600 1.300 1.300 0 0 0 0-2.600zm2.500 2.700a1.300 1.300 0 1 0 0 2.600 1.300 1.300 0 0 0 0-2.600z',
  rails:
    'M8 2h2.400l-.700 4h4.600l-.700-4H16l3.500 20H17l-.700-4H7.700L7 22H4.500zm1.300 6.200-.4 2.600h6.200l-.4-2.600zm-.8 5-.4 2.600h7.800l-.4-2.600z',
  bulb: 'M12 2a7 7 0 0 1 4.2 12.6c-.7.6-1.2 1.300-1.200 2.200V17H9v-.2c0-.9-.5-1.600-1.200-2.200A7 7 0 0 1 12 2zM9 18.500h6V20a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2z',
  eye: 'M12 5c5 0 8.700 3.700 10.400 7-1.700 3.300-5.400 7-10.400 7S3.300 15.300 1.600 12C3.300 8.700 7 5 12 5zm0 2.800a4.200 4.200 0 1 0 0 8.400 4.200 4.200 0 0 0 0-8.400zm0 2.200a2 2 0 1 1 0 4 2 2 0 0 1 0-4z',
  seat: 'M7 2.500h5.500A1.500 1.500 0 0 1 14 4v8h4.500a2 2 0 0 1 2 2v3H18v4.500h-2.500V17H8v4.500H5.500V4A1.500 1.500 0 0 1 7 2.500z',
  wheel:
    'M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 2.600A7.400 7.400 0 0 0 4.800 10.300h14.400A7.400 7.400 0 0 0 12 4.600zM4.700 12.900a7.400 7.400 0 0 0 5.700 6.300c0-3.200-2-5.700-5.700-6.300zm14.600 0c-3.700.6-5.700 3.100-5.700 6.300a7.400 7.400 0 0 0 5.700-6.300z',
  swap: 'M7.500 3 2.500 8l5 5v-3.400H16V6.400H7.500zm9 8v3.400H8v3.200h8.500V21l5-5z',
  jump: 'M12 2.500 19.500 10l-2 2L13.500 8v8h-3V8l-4 4-2-2zM5 18.500h14v3H5z',
  up: 'M12 3.500 21 13l-2.200 2.200L13.600 10v11h-3.200V10l-5.200 5.200L3 13z',
  down: 'M12 20.500 3 11l2.200-2.200 5.200 5.200V3h3.200v11l5.200-5.200L21 11z',
  left: 'M9.500 3 3 9.500 9.500 16v-4.700H14c1.700 0 2.700 1 2.700 2.700v7h3.600v-7c0-3.700-2.600-6.300-6.300-6.300H9.500z',
  right: 'M14.500 3 21 9.500 14.500 16v-4.700H10c-1.700 0-2.700 1-2.700 2.700v7H3.700v-7c0-3.700 2.600-6.300 6.300-6.300h4.500z',
  left2: 'M3.500 12 13 3l2.200 2.200L10 10.400h11v3.200H10l5.200 5.200L13 21z',
  right2: 'M20.500 12 11 21l-2.200-2.200 5.200-5.200H3v-3.200h11L8.800 5.200 11 3z',
  ring: 'M12 3a8 8 0 0 1 5.200 14H21v3.200H3V17h3.800A8 8 0 0 1 12 3zm0 3.200a4.800 4.800 0 1 0 0 9.600 4.800 4.800 0 0 0 0-9.600z',
  drone:
    'M5.500 3a3.500 3.500 0 0 1 3.400 2.700l1.500 1.500h3.200l1.500-1.500A3.500 3.500 0 1 1 18.300 10l-1.500 1.500v1l1.500 1.500a3.500 3.500 0 1 1-3.200 4.300l-1.500-1.500h-3.200l-1.500 1.500A3.500 3.500 0 1 1 5.700 14l1.500-1.500v-1L5.700 10A3.500 3.500 0 0 1 5.500 3z'
};
const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${SHAPES[n]}"/></svg>`;
const el = (t, o = {}, ...kids) => {
  const e = Object.assign(document.createElement(t), o);
  for (const k in o.attr || {}) e.setAttribute(k, o.attr[k]);
  e.append(...kids);
  return e;
};
const hush = () => {
  clearTimeout(say.t);
  $('#toast').classList.remove('on');
};
const say = (s, ms = 2600) => {
  const t = $('#toast');
  t.textContent = s;
  t.classList.add('on');
  clearTimeout(say.t);
  say.at = performance.now();
  say.t = setTimeout(hush, ms);
};
const hint = s => {
  $('#hint').textContent = s;
};

// What each tab holds. o thing, l light, a add-on, g ground, do something at once, tool a tool of its own.
const TABS = [
  {
    id: 'tracks',
    n: 'Tracks',
    c: '#dd2f2a',
    items: [
      { tool: 'track', n: 'Draw track' },
      { do: 'join', n: 'Magic join', ic: 'wand' },
      { tool: 'up', n: 'Track up' },
      { tool: 'down', n: 'Track down' },
      { a: 'fatak' },
      { o: 'road' },
      { tool: 'bridge', n: 'Bridge' },
      { a: 'gate' },
      { do: 'lift', n: 'Lift all track', ic: 'erase' }
    ]
  },
  {
    id: 'blocks',
    n: 'Blocks',
    c: '#a3441f',
    rooms: [
      {
        n: 'Land',
        items: [
          { tool: 'raise', n: 'Raise land' },
          { tool: 'dig', n: 'Dig deeper' },
          { tool: 'level', n: 'Make flat' },
          { tool: 'soft', n: 'Smooth' },
          { tool: 'fill', n: 'Water in or out' },
          { do: 'range', n: 'Magic mountains', key: 'mrange' },
          { do: 'canyon', n: 'Magic lake', key: 'mlake' },
          { do: 'walkbuild', n: 'Walk and build', ic: 'seat' }
        ],
        more: 'land'
      },
      {
        n: 'Bricks',
        items: [{ tool: 'break', n: 'Break' }].concat(BRICK.map((q, i) => ({ brick: i, n: q.n, key: 'B' + i }))),
        more: 'bricks'
      },
      {
        n: 'Buildings',
        items: [
          { do: 'town3', n: 'Magic town', ic: 'wand' },
          { stamp: 'random', n: 'Surprise', ic: 'dice', key: 'Srandom' }
        ].concat(Object.keys(STAMPS).map(k => ({ stamp: k, n: STAMPS[k].n, key: 'S' + k }))),
        more: 'stamps'
      },
      {
        n: 'Ready mountains',
        items: [
          { g: 3, n: 'Big mountain' },
          { g: 2, n: 'Green hill' },
          { tool: 'over', n: 'Climb over' },
          { tool: 'up', n: 'Track up' },
          { tool: 'down', n: 'Track down' },
          { o: 'volcano' },
          { o: 'falls' },
          { o: 'goats' },
          { a: 'rainbow' },
          { a: 'sparkle' },
          { a: 'gatehouse' }
        ]
      }
    ]
  },
  {
    id: 'coaster',
    n: 'Coaster',
    c: '#7a45c9',
    rooms: [
      {
        n: 'Build',
        items: [
          { do: 'coaster', key: 'kmagic', n: 'Magic coaster', ic: 'wand' },
          { do: 'maker', n: 'Free coaster', key: 'freek' },
          { tool: 'coaster', n: 'Draw coaster' },
          { do: 'kjoin', n: 'Close the ring', ic: 'ring' },
          { tool: 'kup', n: 'Higher' },
          { tool: 'kdown', n: 'Lower' },
          { do: 'rideit', n: 'Ride it', ic: 'seat' },
          { do: 'kclear', n: 'Take it away', ic: 'erase' }
        ]
      },
      {
        n: 'Special pieces',
        items: [
          { tool: 'loop', n: 'Loop' },
          { tool: 'twist', n: 'Twist' },
          ...[3, 4, 5, 6, 7].map(i => ({ bit: i, n: KBITS[i].n, key: 'bit' + i }))
        ]
      },
      { n: 'Track design', items: Object.keys(KSTYLES).map(k => ({ style: k, n: KSTYLES[k].n, key: 'ks' + k })), more: 'style' },
      { n: 'Cars', items: Object.keys(CARS).map(k => ({ car: k })), more: 'cars' }
    ]
  },
  {
    id: 'sea',
    n: 'Sea',
    c: '#067ca8',
    rooms: [
      {
        n: 'Water and tunnels',
        items: [
          { g: 4, n: 'Deep sea' },
          { do: 'sea', n: 'Magic sea', ic: 'wand' },
          { tool: 'over', n: 'Dive tunnel', key: 'dive' },
          { do: 'divein', n: 'Dive in', ic: 'down' },
          { do: 'subin', n: 'Submarine', key: 'subpic' },
          { g: 1, n: 'River' },
          { o: 'pier' },
          { o: 'boat' },
          { o: 'duckpond' },
          { o: 'pond' },
          { o: 'lighthouse' }
        ]
      },
      {
        n: 'Underwater city',
        items: [{ do: 'seacity', n: 'Magic city', ic: 'wand' }].concat(
          ['bubble', 'seatower', 'seapark', 'seacastle', 'seafarm', 'seadock', 'jelly', 'statue'].map(o => ({ o }))
        )
      },
      { n: 'Sea floor', items: ['coral', 'kelp', 'clam', 'vent', 'wreck', 'chest', 'ruins'].map(o => ({ o })) }
    ]
  },
  {
    id: 'scenery',
    n: 'Scenery',
    c: '#23893f',
    rooms: [
      {
        n: 'Nature',
        items: ['tree', 'pine', 'palm', 'jungle', 'flowers', 'mushroom', 'cactus', 'pond', 'lolly', 'snowman', 'camp', 'turbine'].map(
          o => ({ o })
        )
      },
      {
        n: 'Town',
        items: ['house', 'flats', 'tower', 'shop', 'school', 'market', 'station', 'palace', 'castle', 'barn', 'mill', 'airfield'].map(
          o => ({ o })
        )
      },
      { n: 'Fun', items: ['aquarium', 'ferris', 'pool', 'fountain', 'robot', 'balloon', 'rocket', 'dino'].map(o => ({ o })) },
      { n: '8 wonders', items: ['taj', 'pyramids', 'greatwall', 'colosseum', 'petra', 'machu', 'chichen', 'eiffel'].map(o => ({ o })) },
      { n: 'Animals', items: ['deer', 'elephant', 'tigers', 'animals', 'goats'].map(o => ({ o })) }
    ]
  },
  { id: 'people', n: 'People', c: '#d6377f', items: ['walkers', 'fans', 'cricket', 'play', 'tea', 'picnic', 'band'].map(o => ({ o })) },
  {
    id: 'lights',
    n: 'Lights',
    c: '#ffc91f',
    t: '#1f2a5c',
    items: [
      { do: 'day', n: 'Day' },
      { do: 'evening', n: 'Evening' },
      { do: 'night', n: 'Night' },
      { do: 'fireworks', n: 'Fireworks' },
      { l: 'lamp' },
      { l: 'fairy' },
      { l: 'signal' },
      { o: 'lighthouse' },
      { o: 'xmas' },
      { o: 'party' }
    ]
  },
  {
    id: 'seasons',
    n: 'Seasons',
    c: '#0f8f95',
    items: [...SEASONS, ...LANDS]
      .map(b => ({ land: b, n: BASES[b].n }))
      .concat([
        { do: 'auto', n: 'Change by itself', ic: 'loop' },
        { do: 'birds', n: 'Birds', ic: 'bird' }
      ])
  },
  { id: 'trains', n: 'Trains', c: '#2b45b8', items: [] },
  {
    id: 'addons',
    n: 'Boosters',
    c: '#d9560b',
    items: ['boost', 'slow', 'jump', 'wash', 'music', 'confetti', 'whistle', 'stop', 'turn'].map(a => ({ a }))
  }
];
TABS.forEach(t => {
  if (t.rooms) {
    t.items = t.rooms.flatMap(r => r.items);
    t.room = 0;
  }
});
const nameOf = q => q.n || (q.car ? CARS[q.car].n + ' cars' : q.o ? THINGS[q.o].n : q.a ? ADDONS[q.a].n : LIGHTS[q.l].n);
const HOW = {
  track: 'Drag across the squares to draw a track. Cross a river and you get a bridge.',
  bridge: 'Tap a track to put it on a bridge. Tap again for another kind of bridge.',
  paint: 'Pick a colour, then tap or drag over anything: tracks, trains, houses, ground.',
  erase: 'Tap a thing to take it away. Drag to clear a whole path.',
  up: 'Tap a track to raise it. The track next to it climbs along.',
  down: 'Tap a track to lower it. In the deep sea it goes under water.',
  over: 'Tap a track in a mountain and it climbs over. Tap one in the sea and it dives into a glass tunnel.',
  coaster: 'Drag across the squares and come back to the start to close the ring. It flies over everything.',
  kup: 'Tap the roller coaster to make it higher there.',
  kdown: 'Tap the roller coaster to make it lower there. In the sea it goes under water.',
  loop: 'Tap a straight piece of the roller coaster for a loop. Tap again to take it out.',
  twist: 'Tap a straight piece of the roller coaster for a twist. Tap again to take it out.',
  g1: 'Drag to draw a river. Tracks over it become bridges.',
  g2: 'Drag to raise a hill. Put it over a track and you get a tunnel.',
  g3: 'Drag over many squares: the bigger the mountain, the higher its top. Tracks in it become tunnels.',
  g4: 'Drag to dig a deep sea. Then dive in, or send a track under water.',
  road: 'Drag to draw a road. Cars and people come by themselves.',
  fatak: 'Tap a straight track. The gates close when a train comes.',
  music: 'Tap a track to add a note. Tap it again for the next note.',
  raise: 'Tap or drag to pile up land. Tap the same place again and again: it grows as high as you like.',
  dig: 'Tap or drag to dig. Go as deep as you like, there is gold down there.',
  level: 'Drag from a place: everything you touch gets the same height.',
  soft: 'Drag over steps to make them gentle.',
  fill: 'Tap a hole to fill it with water. Tap again to let it out.',
  brick: 'Tap to put a brick there. Drag to build a whole row. Tap the side of a brick to build outwards.',
  break: 'Tap a brick or the land to take a piece out.',
  stamp: 'Tap where the building should stand. Its front looks at you.',
  bit3: 'Tap the rails: the cars shoot off here like a rocket. Tap again to take it out.',
  bit4: 'Tap the rails: the cars slow down here. Tap again to take it out.',
  bit5: 'Tap the rails to put rings of light round them.',
  bit6: 'Tap the rails to put a dark tunnel round them.',
  bit7: 'Tap the rails for a photo gate. When you ride through it, you get a picture.',
  pier: 'Tap a square at the shore. Water comes with it.',
  boat: 'Tap any square. Water comes with it.',
  duckpond: 'Tap any square. Water comes with it.',
  deep: 'Tap a sea square to put it on the sea floor.',
  station: 'Put it next to a straight track. Trains stop there and people get on.',
  a: 'Tap a track to fix it there. Tap again to take it off.',
  l: 'Tap any square to put a light there. Tap again to take it off.',
  o: 'Tap a square to build it. Tap it again to turn it round.'
};
let tab = '',
  tool = { k: 'look' },
  colour = 'red',
  chosen = null,
  pen = -1;

// pictures for the parts
const demoTrack = (k, a, t, x = {}) => {
  a.c = { ...newCell(), t, ...x };
  a.len = segLen(...routes(t)[0]);
  plate(k, a.c, a);
  track(k, a.c, a);
};
// a list of loose bricks as one model, for pictures
function brickModel(k, a, L) {
  const M = new Map(L.map(q => [q[0] + ',' + q[1] + ',' + q[2], q])),
    X = L.map(q => q[0]),
    Z = L.map(q => q[2]),
    mx = (min(...X) + max(...X)) / 2,
    mz = (min(...Z) + max(...Z)) / 2,
    at5 = (x, l, z) => M.get(x + ',' + l + ',' + z),
    full = q => q && BRICK[q[3]].full;
  for (const [x, l, z, s, c, r = 2] of M.values()) {
    const T = BRICK[s],
      up = at5(x, l + 1, z),
      dn = at5(x, l - 1, z);
    let m = 0;
    if (T.full || T.clear) {
      if (!full(up)) m |= 1;
      for (let d = 0; d < 4; d++) if (!full(at5(x + DX[d], l, z + DZ[d]))) m |= 4 << d;
      if (!m) continue;
    } else m = up ? 0 : 1;
    k.at(
      (x - mx) * 2,
      l * B,
      (z - mz) * 2,
      () => T.make(k, a, tint3(c, l), m, { up: up ? up[3] : -1, down: dn ? dn[3] : -1, k: (x * 5 + z * 3 + l * 7) & 7, key: 0 }),
      T.turn ? [PI, PI / 2, 0, -PI / 2][r] : 0
    );
  }
}
const stampModel = (k, a, id, s = 1) => {
  const L = [];
  STAMPS[id].make((x, l, z, h, c, r) => L.push([x, l, z, h, c, r]), s, '', rng(5));
  brickModel(k, a, L);
};
const pile = (k, a, H1, over) => {
  const L = [];
  H1.forEach((r, z) =>
    r.forEach((h, x) => {
      for (let l = 0; l < h; l++) L.push([x, l, z, 0, l == h - 1 && h < 4 ? 'green' : l > 4 ? 'white' : l < 1 ? 'tan' : 'grey']);
    })
  );
  brickModel(k, a, L);
};
function partPicture(q) {
  if (q.brick != null)
    return () =>
      sample((k, a) => {
        const T = BRICK[q.brick],
          c = T.c;
        if (q.brick == 7)
          brickModel(k, a, [
            [0, 0, 0, 7, c],
            [0, 1, 0, 7, c]
          ]);
        else if (q.brick == 12 || q.brick == 17) {
          if (q.brick == 17) for (let l = 0; l < 3; l++) k.box(2, B, 1, 0, l * B, -1.5, 'grey', 0.06);
          brickModel(
            k,
            a,
            [0, 1, 2].map(l => [0, l, 0, q.brick, c])
          );
        } else brickModel(k, a, [[0, 0, 0, q.brick, c]]);
      });
  if (q.stamp == 'name')
    return () =>
      sample((k, a) => {
        const b = letters('ABC', 9),
          L = [];
        for (let y = 0; y < b.h; y++)
          for (let x = 0; x < b.w; x++)
            if (b.on[y * b.w + x]) L.push([x, b.h - 1 - y, 0, 0, ['red', 'yellow', 'sky', 'green'][b.no[x] % 4]]);
        letters.k = '';
        brickModel(k, a, L);
      });
  if (q.stamp && STAMPS[q.stamp]) return () => sample((k, a) => stampModel(k, a, q.stamp, ['tower'].includes(q.stamp) ? 1 : 1));
  if (q.tool == 'raise')
    return () =>
      sample((k, a) => {
        pile(k, a, [
          [0, 1, 1, 0, 0],
          [1, 3, 4, 2, 0],
          [1, 4, 7, 3, 1],
          [0, 2, 3, 2, 0],
          [0, 0, 1, 0, 0]
        ]);
        k.at(
          3.4,
          4.4,
          2.6,
          () =>
            k.ext(
              [
                [-0.55, -1.2],
                [0.55, -1.2],
                [0.55, 0.2],
                [1.25, 0.2],
                [0, 1.6],
                [-1.25, 0.2],
                [-0.55, 0.2]
              ],
              0.5,
              0,
              0,
              0,
              'green'
            ),
          0.5
        );
      });
  if (q.tool == 'dig')
    return () =>
      sample((k, a) => {
        const L = [];
        for (let z = 0; z < 5; z++)
          for (let x = 0; x < 5; x++) {
            const h = [
              [5, 5, 5, 5, 5],
              [5, 3, 2, 3, 5],
              [5, 2, 0, 2, 5],
              [5, 3, 2, 3, 5],
              [5, 5, 4, 5, 5]
            ][z][x];
            for (let l = 0; l < max(h, 1); l++)
              L.push([x, l, z, 0, h == 5 && l == 4 ? 'green' : l < 2 ? ((x + z + l) % 4 ? 'slate' : 'gold') : 'tan']);
          }
        brickModel(k, a, L);
        k.at(
          0,
          6.6,
          0,
          () =>
            k.ext(
              [
                [-0.55, 1.2],
                [0.55, 1.2],
                [0.55, -0.2],
                [1.25, -0.2],
                [0, -1.6],
                [-1.25, -0.2],
                [-0.55, -0.2]
              ],
              0.5,
              0,
              0,
              0,
              'red'
            ),
          0.5
        );
      });
  if (q.tool == 'level')
    return () =>
      sample((k, a) => {
        pile(k, a, [
          [2, 2, 2, 2, 1],
          [2, 2, 2, 2, 1],
          [2, 2, 2, 2, 0],
          [2, 2, 2, 1, 0]
        ]);
        k.at(0, 3.4, 0, () => k.box(8, 0.5, 2, 0, 0, 0, 'yellow', 0.1));
      });
  if (q.tool == 'soft')
    return () =>
      sample((k, a) =>
        pile(k, a, [
          [1, 1, 2, 1, 1],
          [1, 2, 3, 2, 1],
          [2, 3, 3, 3, 2],
          [1, 2, 3, 2, 1],
          [1, 1, 2, 1, 1]
        ])
      );
  if (q.tool == 'fill')
    return () =>
      sample((k, a) => {
        const L = [];
        for (let z = 0; z < 5; z++)
          for (let x = 0; x < 5; x++) {
            const h = x && z && x < 4 && z < 4 ? 1 : 4;
            for (let l = 0; l < h; l++) L.push([x, l, z, 0, h == 4 && l == 3 ? 'green' : 'tan']);
            if (h == 1) for (let l = 1; l < 3; l++) L.push([x, l, z, 15, 'sky']);
          }
        brickModel(k, a, L);
      });
  if (q.tool == 'break')
    return () =>
      sample((k, a) => {
        brickModel(k, a, [
          [0, 0, 0, 0, 'red'],
          [1, 0, 0, 0, 'yellow'],
          [0, 1, 0, 0, 'blue'],
          [0, 0, 1, 0, 'green']
        ]);
        k.at(
          1.6,
          3.4,
          0.4,
          () => {
            k.rod([0, -2.2, 0], [0, 1.6, 0], 0.16, 'brown', 7);
            k.ext(
              [
                [-1.7, 0.9],
                [0, 1.75],
                [1.7, 0.9],
                [1.3, 1.35],
                [0, 2.15],
                [-1.3, 1.35]
              ],
              0.34,
              0,
              -0.2,
              0,
              'steel'
            );
          },
          0,
          0,
          -0.7
        );
      });
  if (q.do == 'range')
    return () =>
      sample((k, a) => {
        const r = rng(3),
          H1 = Array.from({ length: 9 }, (_, z) =>
            Array.from({ length: 9 }, (_, x) => {
              const p = (u, v, h, w) => h * max(0, 1 - hypot(x - u, z - v) / w);
              return round(max(p(3, 3, 9, 4.4), p(6.4, 5.4, 7, 3.4)) + r() * 0.8);
            })
          );
        const L = [];
        H1.forEach((R1, z) =>
          R1.forEach((h, x) => {
            for (let l = 0; l < h; l++) L.push([x, l, z, 0, l > 5 ? 'white' : l < 2 ? 'green' : r() < 0.5 ? 'grey' : 'slate']);
          })
        );
        brickModel(k, a, L);
      });
  if (q.do == 'canyon')
    return () =>
      sample((k, a) => {
        const r = rng(4),
          L = [];
        for (let z = 0; z < 8; z++)
          for (let x = 0; x < 8; x++) {
            const h = clamp(round(hypot(x - 3.5, z - 3.5) * 1.7 - 0.8 + r() * 0.7), 0, 4);
            for (let l = 0; l <= h; l++) L.push([x, l, z, 0, l == 4 ? 'green' : l > 2 ? 'tan' : 'slate']);
            for (let l = h + 1; l < 4; l++) L.push([x, l, z, 15, 'sky']);
          }
        brickModel(k, a, L);
      });
  if (q.style) return () => sample(k => railSample(k, { k: q.style }));
  if (q.bit) return () => sample(k => railSample(k, {}, q.bit));
  if (q.key == 'freek')
    return () =>
      sample(k => {
        GAMES.free.q0 = { x: 0, y: 3, z: 0, a: 4, s: '', shut: 0 };
        const w = GAMES.free.walk(codeOf(0, 0, 0).repeat(2) + CIRCLE + codeOf(0, 0, 0).repeat(2), freeStart(GAMES.free.q0));
        const R1 = { raw: w.raw, list: w.list, e: w.e },
          P = GAMES.free.lean(R1, 0, w.raw.length),
          C1 = Object.create(Coaster.prototype),
          n = P.length - 1,
          D = new Float32Array((n + 1) * 13);
        P.forEach((p, i) => {
          for (let j = 0; j < 9; j++) D[i * 13 + j] = p[j];
          const a = P[max(0, i - 1)],
            b = P[min(n, i + 1)],
            f = unit3([0, 1, 2].map(j => b[j] - a[j]));
          D[i * 13 + 9] = f[0];
          D[i * 13 + 10] = f[1];
          D[i * 13 + 11] = f[2];
          D[i * 13 + 12] = p[9];
        });
        const was = kstyle;
        kstyle = { ...KPLAIN };
        Object.assign(C1, { list: w.list, shut: false, n, d: 0.4, len: n * 0.4, D });
        C1.build(k);
        kstyle = was;
      });
  if (q.key == 'subpic') return () => sample((k, a) => SWIM.sub.make(k, a));
  if (q.o)
    return () =>
      sample(
        (k, a) => {
          a.sides = 15;
          THINGS[q.o].make(k, a);
        },
        { len: S }
      );
  if (['whistle', 'stop', 'slow'].includes(q.a))
    return () =>
      sample((k, a) => {
        a.c = { ...newCell(), t: 5, a: q.a };
        ADDONS[q.a].make(k, a);
      });
  if (q.a == 'music')
    return () =>
      sample((k, a) => {
        a.c = { ...newCell(), t: 5, a: 'music', v: 7 };
        k.at(-3.2, 1.2, -2.6, () => ADDONS.music.make(k, a));
        [0, 2, 4, 5].forEach((n, i) => k.box(3.4 - i * 0.25, 0.4, 0.95, 0, 0, i * 1.25 - 1.6, NOTEC[n], 0.1));
        for (const x of [-0.8, 0.8]) k.box(0.2, 0.16, 5.2, x, 0.4, 0.3, 'steel', 0.04);
      });
  if (q.a == 'turn')
    return () =>
      sample((k, a) => {
        a.c = { ...newCell(), t: 5, a: 'turn' };
        k.at(-3.2, 0, -3.2, () => ADDONS.turn.make(k, a));
      });
  if (q.a)
    return () =>
      sample((k, a) => {
        demoTrack(k, a, 5, { a: q.a, v: 2 });
        ADDONS[q.a].make(k, a);
      });
  if (q.l)
    return () =>
      sample((k, a) => {
        if (q.l == 'fairy') plate(k, a.c, a);
        else a.c.t = 5;
        if (q.l == 'fairy') a.c.t = 0;
        LIGHTS[q.l].make(k, a);
      });
  if (q.land)
    return () =>
      sample(
        (k, a) => {
          plate(k, a.c, a);
          const n = a.th.kind;
          if (n == 'sand') {
            cactus(k, a, -1.4, 0, -1, 1.3);
            palm(k, a, 1.8, 0, 0.6, 0.8);
          } else if (n == 'candy') {
            lolly(k, a, -1.5, 0, -1, 1.1);
            lolly(k, a, 1.7, 0, 0.8, 0.8);
          } else if (n == 'moon') {
            k.at(1.8, 0, 0.6, () => k.ring(1.1, 0.3, 0, 0, 0, a.th.rock[0], { n: 18, m: 6 }), 0, PI / 2);
            pine(k, a, -1.4, 0, -1, 1.1);
          } else {
            tree(k, a, -1.4, 0, -1, 1.15);
            pine(k, a, 2.1, 0, 0.9, 0.82);
          }
        },
        { base: q.land, th: BASES[q.land] }
      );
  if (q.tool == 'track') return () => sample((k, a) => demoTrack(k, a, 6), { th: BASES.summer });
  if (q.tool == 'bridge')
    return () =>
      sample(
        (k, a) => {
          a.c = { ...newCell(), t: 10, g: 1, v: 0 };
          k.box(8, 1.6, 8, 0, -2.4, 0, 'sky', 0.1);
          bridge(k, a.c, a);
          track(k, a.c, a);
        },
        { th: BASES.summer }
      );
  const arrow = (k, up, x, y, c) =>
    k.at(
      x,
      y,
      2.6,
      () =>
        k.ext(
          up
            ? [
                [-0.55, -1.2],
                [0.55, -1.2],
                [0.55, 0.2],
                [1.25, 0.2],
                [0, 1.6],
                [-1.25, 0.2],
                [-0.55, 0.2]
              ]
            : [
                [-0.55, 1.2],
                [0.55, 1.2],
                [0.55, -0.2],
                [1.25, -0.2],
                [0, -1.6],
                [-1.25, -0.2],
                [-0.55, -0.2]
              ],
          0.5,
          0,
          0,
          0,
          c
        ),
      0.5
    );
  const loopy = (k, r, y, n = 34) => {
    const P = (q, x) =>
      Array.from({ length: n + 1 }, (_, i) => {
        const t = (i / n) * 2 * PI - PI / 2;
        return [cos(t) * q, y + r + sin(t) * q, x + (i / n - 0.5) * 1.6];
      });
    for (const s of [-0.4, 0.4]) k.pipe(P(r - 0.5, s), 0.15, 'yellow', 6);
    k.pipe(P(r, 0), 0.3, 'blue', 7);
  };
  if (q.tool == 'up' || q.tool == 'down')
    return () =>
      sample(
        (k, a) => {
          a.c = { ...newCell(), t: 10, h: 1, v: q.tool == 'up' ? 1 : 0 };
          a.y = (p, e, u) => (q.tool == 'up' ? 2.2 + u * 0.3 : 3.4 - u * 0.3);
          plate(k, { ...a.c, t: 0 }, a);
          track(k, a.c, a);
          stand(k, a.c, a);
          arrow(k, q.tool == 'up', 0, 7, q.tool == 'up' ? 'green' : 'red');
        },
        { th: BASES.summer }
      );
  if (q.tool == 'over' && q.key)
    return () =>
      sample(
        (k, a) => {
          const c = { ...newCell(), t: 10, g: 4, h: -3 };
          k.box(8, 0.6, 8, 0, -4.6, 0, '#f4dba0', 0.06);
          k.at(0, 0, 0, () => {
            const F = way({ y: () => -2.6 }, 1, 3, 4);
            k.strip(F, -1.85, 1.85, -0.3, 0.15, 'white');
            for (const s of [-0.76, 0.76]) k.strip(F, s - 0.1, s + 0.1, 0.2, RAILY, 'steel');
            for (let i = 0; i < 4; i++)
              k.at(-3.2 + i * 2.1, -0.3, 0, () => k.ring(3, 0.2, 0, 0, 0, 'white', { a0: -0.4, a1: PI + 0.4, n: 18, m: 6 }), RIGHT);
          });
          k.on('g', () => k.box(8, 5.4, 6.4, 0, -4, 0, '#4cc0fa', 0.1));
          coralAt(k, a, -2.6, 3.4, 0, 1, 'hot');
          for (const [x, y] of [
            [1.6, 0.6],
            [2.6, -0.4]
          ])
            k.at(x, y, 3.5, () => {
              k.blob(0.5, 0.32, 0.16, 0, 0, 0, 'orange', { n: 12, m: 7 });
              k.ext(
                [
                  [-0.4, 0],
                  [-0.85, 0.35],
                  [-0.85, -0.35]
                ],
                0.1,
                0,
                0,
                0,
                'orange'
              );
            });
        },
        { th: BASES.summer }
      );
  if (q.tool == 'over')
    return () =>
      sample(
        (k, a) => {
          for (let x = 0; x < 4; x++)
            for (let z = 0; z < 4; z++) {
              const h = [2, 4, 4, 2][x] + [0, 1, 1, 0][z] * (x == 1 || x == 2 ? 1 : 0);
              for (let l = 0; l < h; l++)
                k.box(1.98, B, 1.98, x * 2 - 3, l * B, z * 2 - 3, l > 3 ? 'white' : l < 1 ? '#5fbb48' : GREY[(a.r() * 3) | 0], 0.1);
              k.studs(2, 2, x * 2 - 3, h * B, z * 2 - 3, h > 4 ? 'white' : GREY[0]);
            }
          const F = [];
          for (let i = 0; i <= 12; i++) {
            const x = (i / 12) * 10 - 5;
            F.push({ x, z: 4.2, y: 0.4 + 4.4 * cos(((x / 5) * PI) / 2), dx: 1, dz: 0 });
          }
          k.strip(F, -1, 1, -0.4, 0.1, '#f6e3ba', 1);
          for (const s of [-0.45, 0.45]) k.strip(F, s - 0.1, s + 0.1, 0.1, 0.4, 'steel');
          for (const o of F) k.rod([o.x, -0.2, o.z], [o.x, o.y, o.z], 0.14, 'red', 5);
        },
        { th: BASES.summer }
      );
  if (q.tool == 'coaster' || q.do == 'coaster')
    return () =>
      sample(k => {
        const P = Array.from({ length: 23 }, (_, i) => {
          const x = (i / 22) * 10 - 5;
          return [x, 2.6 + 2.1 * cos(x * 1.05), 0];
        });
        for (const s of [-0.55, 0.55])
          k.pipe(
            P.map(p => [p[0], p[1], s]),
            0.15,
            'yellow',
            6
          );
        k.pipe(
          P.map(p => [p[0], p[1] - 0.6, 0]),
          0.28,
          'blue',
          7
        );
        for (const i of [2, 7, 11, 15, 20]) k.rod([P[i][0], 0, 0], [P[i][0], P[i][1] - 0.6, 0], 0.2, 'white', 7);
        for (let i = 1; i < 22; i += 2) k.rod([P[i][0], P[i][1], -0.55], [P[i][0], P[i][1], 0.55], 0.1, 'blue', 5);
        k.box(10.4, 0.3, 3, 0, -0.3, 0, '#5cb846', 0.06);
      });
  if (q.tool == 'kup' || q.tool == 'kdown')
    return () =>
      sample(k => {
        const P = Array.from({ length: 15 }, (_, i) => {
          const x = (i / 14) * 7 - 3.5;
          return [x, q.tool == 'kup' ? 1 + (x + 3.5) * 0.45 : 4.1 - (x + 3.5) * 0.45, 0];
        });
        for (const s of [-0.55, 0.55])
          k.pipe(
            P.map(p => [p[0], p[1], s]),
            0.15,
            'yellow',
            6
          );
        k.pipe(
          P.map(p => [p[0], p[1] - 0.6, 0]),
          0.28,
          'blue',
          7
        );
        for (const i of [2, 7, 12]) k.rod([P[i][0], 0, 0], [P[i][0], P[i][1] - 0.6, 0], 0.2, 'white', 7);
        arrow(k, q.tool == 'kup', q.tool == 'kup' ? -1.6 : 1.6, 4.6, q.tool == 'kup' ? 'green' : 'red');
      });
  if (q.tool == 'loop') return () => sample(k => loopy(k, 2.9, 0.4));
  if (q.tool == 'twist')
    return () =>
      sample(k => {
        const P = (r, o) =>
          Array.from({ length: 31 }, (_, i) => {
            const u = i / 30,
              t = u * 2 * PI + o;
            return [u * 8 - 4, 2 + sin(t) * r, cos(t) * r];
          });
        k.pipe(P(0.95, 0), 0.16, 'yellow', 6);
        k.pipe(P(0.95, 1.1), 0.16, 'yellow', 6);
        k.pipe(P(1.35, 0.55 + 0.02), 0.3, 'blue', 7);
      });
  if (q.car)
    return () =>
      sample(k => {
        CARS[q.car].make(k, 0, 2);
        riders(k, 0);
      });
  if (q.g == 4)
    return () =>
      sample((k, a) => {
        k.box(8, 0.7, 8, 0, -5.4, 0, '#f4dba0', 0.06);
        for (let i = 0; i < 7; i++) k.at(0, -4.7, 0, () => coralAt(k, a, cos(i * 2.4) * 2.8, sin(i * 2.4) * 2.8, i % 5, 0.9, ''));
        for (const [x, y, c] of [
          [2.4, -2.2, 'orange'],
          [0.4, -1.5, 'yellow'],
          [-1.8, -2.6, 'hot']
        ])
          k.at(x, y, 4.12, () => {
            k.blob(0.62, 0.38, 0.16, 0, 0, 0, c, { n: 12, m: 7 });
            k.ext(
              [
                [-0.5, 0],
                [-1.05, 0.42],
                [-1.05, -0.42]
              ],
              0.1,
              0,
              0,
              0,
              c
            );
          });
        k.on('g', () => k.box(8, 4.6, 8, 0, -4.7, 0, '#2aa7f3', 0.06));
        for (let x = -3; x < 4; x += 2)
          for (let z = -3; z < 4; z += 2) {
            const c = BLUES[(a.r() * 3) | 0];
            k.box(1.94, 0.4, 1.94, x, -0.3, z, c, 0.06);
            k.studs(2, 2, x, 0.1, z, c);
          }
      });
  if (q.g == 1)
    return () =>
      sample((k, a) => {
        k.box(8, 0.8, 8, 0, -1.7, 0, '#1e93e8', 0.1);
        for (let x = -3.5; x < 4; x++)
          for (let z = -3.5; z < 4; z++) {
            const c = BLUES[(a.r() * 3) | 0];
            k.box(0.95, 0.3 + a.r() * 0.3, 0.95, x, -0.95, z, c, 0.06);
            k.stud(x, -0.55, z, c);
          }
        for (const s of [-1, 1]) k.box(1.2, 2, 8, s * 4.2, -1.7, 0, '#66c24e', 0.1);
      });
  if (q.g)
    return () =>
      sample((k, a) => {
        const big = q.g == 3,
          n = big ? 6 : 4;
        for (let x = 0; x < n; x++)
          for (let z = 0; z < n; z++) {
            const d = min(x, z, n - 1 - x, n - 1 - z),
              h = big ? [2, 6, 10][d] + ((a.r() * 3) | 0) : 2 + d * 2 + ((a.r() * 2) | 0),
              px = (x - (n - 1) / 2) * 2,
              pz = (z - (n - 1) / 2) * 2,
              gate = z >= n / 2 && abs(px) < 1.5;
            for (let l = gate ? 4 : max(0, h - 5); l < max(h, gate ? 6 : 0); l++)
              k.box(
                1.98,
                B,
                1.98,
                px,
                l * B,
                pz,
                big ? (l > 8 ? 'white' : l < 2 ? '#5fbb48' : GREY[(a.r() * 3) | 0]) : BASES.summer.hill[(a.r() * 3) | 0],
                0.09,
                1
              );
            if (max(0, h - 5) && !gate) k.box(1.96, max(0, h - 5) * B, 1.96, px, 0, pz, GREY[1], 0.02);
            k.studs(2, 2, px, max(h, gate ? 6 : 0) * B, pz, big ? (h > 9 ? 'white' : GREY[0]) : '#5fbb48');
          }
        k.at(0, 0, n, () => {
          arch(k, 4.1, 4.75, 0.8, 0.8, ['#eef0f4', '#cfd6e0'], 9);
          k.box(4, 4.6, 0.1, 0, 0, -1, '#2b3045', 0.01);
        });
      });
  if (q.do == 'fireworks')
    return () =>
      sample(k => {
        for (const [x, y, r, c] of [
          [-0.9, 0.5, 1.7, 'hot'],
          [1.3, 1.6, 1.3, 'yellow'],
          [0.9, -1, 1, 'sky']
        ])
          for (let i = 0; i < 14; i++) {
            const t = (i / 14) * 2 * PI,
              a = [cos(t), sin(t)];
            k.rod([x + a[0] * r * 0.35, y + a[1] * r * 0.35, 0], [x + a[0] * r, y + a[1] * r, 0], 0.09, i % 2 ? c : 'white', 5);
            k.ball(0.13, x + a[0] * r * 1.12, y + a[1] * r * 1.12, 0, c, 6);
          }
      });
  if (q.do == 'day' || q.do == 'evening' || q.do == 'night')
    return () =>
      sample(k => {
        if (q.do == 'night') {
          k.ring(1.6, 0.95, 0, 0, 0, 'yellow', { a0: 0.6, a1: PI * 1.6, n: 22, m: 10 });
          for (const [x, y] of [
            [1.9, 1.5],
            [2.4, -0.4],
            [1, 2.6]
          ])
            k.ball(0.24, x, y, 0, 'white', 8);
        } else {
          const e = q.do == 'evening';
          k.tube(1.9, 0.8, 0, e ? 0.6 : 0, -0.4, e ? 'orange' : 'yellow', { n: 26, b: 0.2 });
          for (let i = 0; i < 10; i++) {
            const t = (i * PI) / 5;
            if (!e || sin(t) > -0.1)
              k.at(
                cos(t) * 2.75,
                sin(t) * 2.75 + (e ? 0.6 : 0),
                0,
                () => k.box(0.45, 1, 0.5, 0, -0.5, 0, e ? 'red' : 'orange', 0.12, 1),
                0,
                0,
                t - PI / 2
              );
          }
          if (e) for (let i = 0; i < 3; i++) k.box(6 - i, 0.55, 1, 0, -1.2 - i * 0.75, 0, i % 2 ? 'sky' : 'blue', 0.12, 1);
        }
      }, {});
}
const pictureOf = {}; // every picture is drawn once and copied afterwards
function part(cv, key, make, o) {
  const p = pictureOf[key];
  if (p && p.width > 1 && p.done) {
    cv.width = p.width;
    cv.height = p.height;
    cv.getContext('2d').drawImage(p, 0, 0);
    return;
  }
  if (p) {
    (p.also = p.also || []).push(cv);
    return;
  }
  pictureOf[key] = cv;
  cv.also = [];
  picture(
    cv,
    () => {
      requestAnimationFrame(() => {
        cv.done = 1;
        cv.also.forEach(c => {
          c.width = cv.width;
          c.height = cv.height;
          c.getContext('2d').drawImage(cv, 0, 0);
        });
      });
      return make();
    },
    o
  );
}
const keyOf = q =>
  q.key || (q.car && 'c' + q.car) || q.o || (q.a && 'a' + q.a) || (q.l && 'l' + q.l) || q.land || q.tool || q.do || 'g' + q.g;
const SHOTS = {
  brick: { az: 0.6, el: 0.42 },
  stamp: { az: 0.5, el: 0.28 },
  mrange: { az: 0.5, el: 0.34 },
  mlake: { az: 0.5, el: 0.6 },
  raise: { az: 0.4, el: 0.36 },
  dig: { az: 0.5, el: 0.72 },
  fill: { az: 0.5, el: 0.6 },
  break: { az: 0.3, el: 0.26 },
  style: { az: 0.35, el: 0.3 },
  bit3: { az: 0.4, el: 0.42 },
  bit4: { az: 0.4, el: 0.4 },
  bit5: { az: 0.5, el: 0.2 },
  bit6: { az: 0.62, el: 0.25 },
  bit7: { az: 0.5, el: 0.2 },
  railbot: { az: 0.7, el: 0.28 },
  subpic: { az: 0.9, el: 0.2 },
  tower: { el: 0.2 },
  eiffel: { el: 0.16 },
  petra: { az: 0.3, el: 0.2 },
  turbine: { el: 0.16 },
  volcano: { zoom: 0.86 },
  coral: { zoom: 0.8 },
  chest: { zoom: 0.8, el: 0.5 },
  loop: { az: 0.5, el: 0.12 },
  twist: { az: 0.35, el: 0.25 },
  coaster: { az: 0.3, el: 0.3 },
  kup: { az: 0.25, el: 0.22 },
  kdown: { az: 0.25, el: 0.22 },
  up: { az: 0.3, el: 0.3 },
  down: { az: 0.3, el: 0.3 },
  boat: { az: -0.75, el: 0.2 },
  duckpond: { zoom: 0.55 },
  whistle: { az: -0.5, el: 0.2 },
  stop: { az: 0.3, el: 0.1 },
  slow: { az: 1.2, el: 0.3 },
  turn: { az: 0.3, el: 0.5 },
  boost: { zoom: 0.8 },
  animals: { zoom: 0.8 },
  camp: { zoom: 0.84 },
  walkers: { zoom: 0.84 },
  cricket: { zoom: 0.84 },
  picnic: { zoom: 0.8 }
};
const FLAT = { day: 1, evening: 1, night: 1 };

function tile(q, on, press) {
  const b = el('button', { className: 'tile', attr: { 'aria-pressed': !!on, 'data-key': keyOf(q) } });
  if (q.ic) b.append(el('span', { className: 'ic', innerHTML: icon(q.ic) }));
  else {
    const cv = el('canvas', { width: 1, height: 1, attr: { 'aria-hidden': true } });
    b.append(cv);
    part(
      cv,
      keyOf(q),
      partPicture(q),
      FLAT[q.do]
        ? { az: 0, el: 0 }
        : q.tool == 'track' || q.o == 'road'
          ? { el: 0.8 }
          : SHOTS[q.brick != null ? 'brick' : q.stamp ? 'stamp' : q.style ? 'style' : q.o || q.a || q.tool || q.key] || {}
    );
  }
  b.append(el('span', { textContent: nameOf(q) }));
  b.onclick = () => {
    sfx.start();
    sfx.click();
    press(b);
  };
  return b;
}
function openTab(id) {
  hideCard();
  tab = tab == id ? '' : id;
  const t = TABS.find(t => t.id == tab);
  document.body.classList.toggle('open', !!t || tool.k == 'paint');
  document.querySelectorAll('#tabs button').forEach(b => b.setAttribute('aria-expanded', b.dataset.id == tab));
  if (!t) {
    useTool({ k: 'look' });
    $('#tray').hidden = true;
    chosen = null;
    if (mode == 'follow') wholeSet();
    insets();
    return;
  }
  $('#tray').style.setProperty('--c', t.c);
  $('#tray').style.setProperty('--t', t.t || '#fff');
  $('#trayname').textContent = t.n;
  $('#tray').hidden = false;
  chosen = null;
  useTool({ k: 'look' });
  fillTray();
  insets();
}
function fillTray() {
  const box = $('#items'),
    t = TABS.find(t => t.id == tab),
    at = box.scrollLeft;
  box.replaceChildren();
  $('#rooms').hidden = $('#mine').hidden = $('#opts').hidden = true;
  if (tool.k == 'paint')
    return box.append(
      swatchBox(
        'Pick a colour',
        colour,
        c => {
          colour = c;
          useTool({ k: 'paint' });
        },
        1
      )
    );
  if (!t) return;
  $('#rooms').hidden = $('#mine').hidden = true;
  if (t.id == 'trains') return chosen ? workshop(box) : trainYard(box);
  if (t.rooms)
    roomTabs(
      t.rooms.map(r => r.n),
      t.room,
      i => {
        t.room = i;
        useTool({ k: 'look' });
        fillTray();
        box.scrollLeft = 0;
      }
    );
  const R0 = t.rooms ? t.rooms[t.room] : t;
  R0.items.forEach(q => box.append(tile(q, isOn(q), () => press(q))));
  if (['land', 'bricks', 'stamps'].includes(R0.more)) {
    const O1 = $('#opts'),
      x = O1.scrollLeft;
    O1.replaceChildren();
    O1.hidden = false;
    design(O1, R0.more);
    O1.scrollLeft = x;
  } else if (R0.more) design(box, R0.more);
  if (t.id == 'tracks')
    box.append(
      swatchBox(
        'Colour of new track',
        trackColour,
        c => {
          trackColour = c;
          useTool({ k: 'track' });
          fillTray();
        },
        1
      )
    );
  box.scrollLeft = at;
}
const roomTabs = (L, now, f) => {
  const R1 = $('#rooms');
  R1.hidden = false;
  R1.replaceChildren(
    ...L.map((n, i) => {
      const b = el('button', { className: 'tool', textContent: n, attr: { 'aria-pressed': now == i } });
      b.onclick = () => {
        sfx.start();
        sfx.click();
        f(i);
      };
      return b;
    })
  );
};
const words = (title, list, now, f) => {
  const g = el('div', { className: 'swatches' });
  Object.keys(list).forEach(k => {
    const b = el('button', { className: 'tool', textContent: list[k], attr: { 'aria-pressed': now == k, style: 'white-space:nowrap' } });
    b.onclick = () => {
      sfx.start();
      f(k);
    };
    g.append(b);
  });
  return el('div', { className: 'set' }, el('b', { textContent: title }), g);
};
// the look of the roller coaster: colours, legs, speed and cars
function restyle(q) {
  keep();
  kstyle = { ...kstyle, ...q };
  coasterPlan();
  changed();
  sfx.click();
  fillTray();
  if (!coasters.length) say('Build a roller coaster first: press Magic coaster.');
}
const again = f => k => {
  f(k);
  sfx.click();
  fillTray();
};
function design(box, w) {
  if (w == 'land')
    return box.append(
      words(
        'Size of the brush',
        { 1: '1 block', 2: '1 square', 3: 'Hill', 4: 'Mountain' },
        String(BT.r),
        again(k => (BT.r = +k))
      ),
      words(
        'How much',
        { 1: 'Little', 3: 'More', 8: 'Huge' },
        String(BT.step),
        again(k => (BT.step = +k))
      ),
      swatchBox(
        'Colour of the land',
        BT.land,
        c => {
          BT.land = c;
        },
        1,
        BRICKC
      ),
      words(
        'New track on hills',
        { climb: 'Climbs up', tunnel: 'Goes through' },
        trackWay,
        again(k => (trackWay = k))
      )
    );
  if (w == 'bricks')
    return box.append(
      swatchBox(
        'Colour',
        BT.col,
        c => {
          BT.col = c;
          if (tool.k != 'brick') useTool({ k: 'brick' });
        },
        1,
        BRICKC
      ),
      words(
        'Size',
        { 1: '1', 2: '2 x 2', 4: '4 x 4' },
        String(BT.size),
        again(k => (BT.size = +k))
      ),
      words(
        'How high',
        { 1: '1', 3: '3', 8: '8', 20: '20' },
        String(BT.tall),
        again(k => (BT.tall = +k))
      )
    );
  if (w == 'stamps')
    return box.append(
      words(
        'Size',
        { 1: 'Small', 2: 'Big', 3: 'Huge', 4: 'Giant' },
        String(BT.big),
        again(k => (BT.big = +k))
      ),
      swatchBox(
        'Colour',
        BT.col,
        c => {
          BT.col = c;
        },
        1,
        BRICKC
      )
    );
  if (w == 'style')
    box.append(
      swatchBox('Rails', kstyle.rail, c => restyle({ rail: c }), 1),
      swatchBox('Beam under the rails', kstyle.spine, c => restyle({ spine: c }), 1),
      swatchBox('Legs', kstyle.leg, c => restyle({ leg: c }), 1),
      words('Kind of legs', KLEGS, kstyle.legs, k => restyle({ legs: k })),
      words('Speed', KPACE, kstyle.pace, k => restyle({ pace: k }))
    );
  else
    box.append(
      swatchBox('Colour of the cars', kstyle.car, c => restyle({ car: c }), 1),
      words('How many cars', { 0: 'Auto', 1: '1', 2: '2', 3: '3', 4: '4', 5: '5', 6: '6' }, String(kstyle.n), k => restyle({ n: +k }))
    );
}
let trackColour = '',
  auto = false,
  trackWay = 'climb';
const isOn = q =>
  q.brick != null
    ? tool.k == 'brick' && BT.shape == q.brick
    : q.stamp
      ? tool.k == 'stamp' && BT.stamp == q.stamp
      : q.style
        ? kstyle.k == q.style
        : q.bit
          ? tool.k == 'bit' && tool.id == q.bit
          : q.car
            ? coasterCar == q.car
            : q.tool
              ? tool.k == q.tool
              : q.land
                ? base == q.land
                : q.do == 'auto'
                  ? auto
                  : q.do == 'birds'
                    ? birds.on
                    : q.do == 'day'
                      ? goalNight == 0
                      : q.do == 'evening'
                        ? goalNight == 0.5
                        : q.do == 'night'
                          ? goalNight == 1
                          : q.o
                            ? tool.k == 'o' && tool.id == q.o
                            : q.a
                              ? tool.k == 'a' && tool.id == q.a
                              : q.l
                                ? tool.k == 'l' && tool.id == q.l
                                : q.g
                                  ? tool.k == 'g' && tool.id == q.g
                                  : false;
function press(q) {
  if (q.brick != null || q.stamp) {
    const on = isOn(q);
    if (q.stamp) BT.stamp = q.stamp;
    else BT.shape = q.brick;
    useTool(on ? { k: 'look' } : { k: q.stamp ? 'stamp' : 'brick' });
    return marks();
  }
  if (q.do == 'range' || q.do == 'canyon' || q.do == 'town3') {
    keep();
    const n = q.do == 'town3' ? blockTown() : rangeOf(q.do == 'range');
    if (n) {
      blockFlush();
      refresh();
      changed();
      sfx.magic();
      wholeSet();
      say(
        {
          range: 'New mountains! Lay a track over them or through them.',
          canyon: 'A deep lake! Dive in, or let a track run through it.',
          town3: 'A town of bricks. Break it, paint it or build on it.'
        }[q.do]
      );
    } else {
      hist.pop();
      sfx.off();
      say('There is no free land left. Take something away or choose a bigger board under Train sets.');
    }
    return;
  }
  if (q.style) return restyle({ k: q.style, rail: '', spine: '', leg: '' });
  if (q.do == 'maker') return startRide('free');
  if (q.do == 'walkbuild') return startRide('build');
  if (q.do == 'subin') return startRide('sub');
  if (q.do == 'seacity') return seaCity();
  if (q.car) {
    keep();
    coasterCar = q.car;
    coasters.forEach(c => c.makeCars());
    changed();
    if (!coasters.length) say('Press Magic coaster first, then these cars run on it.');
  } else if (q.do == 'coaster') {
    keep();
    const P = magicCoaster();
    if (P) {
      refresh(P);
      changed();
      sfx.magic();
      wholeSet();
      say('A new roller coaster! Press Ride it.');
    } else {
      hist.pop();
      sfx.off();
      say('There is no room for one more ring. Take something away or choose a bigger board.');
    }
  } else if (q.do == 'kjoin') {
    keep();
    const P = closeRing();
    if (P) {
      refresh(P);
      changed();
      sfx.magic();
      say('The ring is closed');
    } else {
      hist.pop();
      say(cells.some(c => c.k) ? 'The ring is closed already.' : 'Draw some coaster first.');
    }
  } else if (q.do == 'kclear') {
    if (!cells.some(c => c.k)) say('There is no roller coaster yet.');
    else {
      keep();
      cells.forEach(c => Object.assign(c, { k: 0, kh: 0, ks: 0, kc: '' }));
      refresh();
      changed();
      sfx.off();
      say('Roller coaster taken away. Undo brings it back.');
    }
  } else if (q.do == 'rideit') return startRide('coaster');
  else if (q.do == 'divein') return startRide('scuba');
  else if (q.do == 'sea') {
    keep();
    if (magicSea()) {
      changed();
      sfx.magic();
      say('A new sea! Press Dive in to swim.');
    } else {
      hist.pop();
      sfx.off();
      say('There is no room for a sea. Choose a bigger board under Train sets.');
    }
  } else if (q.land) {
    keep();
    setLand(q.land);
    changed();
    say(q.n);
  } else if (q.do == 'fireworks') {
    fireworks(18);
    changed();
    say('Look up!');
  } else if (q.do == 'day' || q.do == 'evening' || q.do == 'night') {
    setNight(q.do == 'day' ? 0 : q.do == 'evening' ? 0.5 : 1);
    changed();
  } else if (q.do == 'auto') {
    auto = !auto;
    autoT = 6;
    say(auto ? 'Seasons, day and night now change by themselves' : 'Seasons stay as they are');
  } else if (q.do == 'birds') {
    birds.on = !birds.on;
  } else if (q.do == 'join') {
    keep();
    const d = magicJoin();
    if (d.length) {
      refresh(d);
      changed();
      sfx.magic();
      say('Joined the loose ends');
    } else {
      hist.pop();
      say('No loose ends to join. Draw some track first.');
    }
  } else if (q.do == 'lift') {
    keep();
    cells.forEach((c, i) => {
      c.t = 0;
      c.a = '';
      c.h = 0;
    });
    refresh([], {});
    changed();
    say('All track lifted. Press Undo to bring it back.');
  } else {
    const k = q.bit
      ? { k: 'bit', id: q.bit }
      : q.tool
        ? { k: q.tool }
        : q.o
          ? { k: 'o', id: q.o }
          : q.a
            ? { k: 'a', id: q.a }
            : q.l
              ? { k: 'l', id: q.l }
              : { k: 'g', id: q.g };
    useTool(isOn(q) ? { k: 'look' } : k);
  }
  marks();
}
function marks() {
  const t = TABS.find(t => t.id == tab);
  if (t)
    t.items.forEach(q => {
      const b = $(`#items [data-key="${keyOf(q)}"]`);
      if (b) b.setAttribute('aria-pressed', !!isOn(q));
    });
  document.querySelectorAll('[data-tool]').forEach(b => b.setAttribute('aria-pressed', tool.k == b.dataset.tool));
  $('#undo').disabled = !hist.length;
  $('#redo').disabled = !future.length;
}
function useTool(t) {
  const was = tool.k;
  tool = t;
  pen = -1;
  cursorOff();
  canvas.style.cursor = t.k == 'look' ? 'grab' : 'crosshair';
  if (t.k == 'look')
    hint(tab ? 'Pick a part below, or drag to look around.' : 'Drag to look around. Tap a train to drive it or sit inside.');
  else hint(HOW[t.k + (t.id || '')] || HOW[t.id] || (t.k == 'o' && THINGS[t.id].deep && HOW.deep) || HOW[t.k]);
  if (t.k != 'look' && mode == 'follow') wholeSet();
  if (was != t.k && (was == 'paint' || t.k == 'paint')) fillTray();
  marks();
}
function swatchBox(title, now, pick, none, list = PAINTS) {
  const g = el('div', { className: 'swatches' });
  if (none)
    g.append(
      el('button', {
        className: 'sw',
        innerHTML: icon('x'),
        attr: { style: '--p:#fffdf6', 'aria-label': 'Original colour', 'aria-pressed': now == '' }
      })
    );
  list.forEach(p =>
    g.append(
      el('button', {
        className: 'sw',
        attr: {
          style: `--p:${p == 'rainbow' ? 'conic-gradient(#e5322d,#ff8a1f,#ffc91f,#3fae49,#4fc0f7,#8b4fd8,#e5322d)' : C[p]}`,
          'aria-label': p,
          'aria-pressed': now == p,
          'data-p': p
        }
      })
    )
  );
  g.onclick = e => {
    const b = e.target.closest('.sw');
    if (!b) return;
    g.querySelectorAll('.sw').forEach(q => q.setAttribute('aria-pressed', q == b));
    sfx.start();
    sfx.click();
    pick(b.dataset.p || '');
  };
  return el('div', { className: 'set' }, el('b', { textContent: title }), g);
}

/* ===== The train yard and the workshop ===== */
const trainPicture = (cv, d, key) =>
  part(
    cv,
    key,
    () => {
      const t = { d, turn: 0.3, joy: 0, roll: 0.6, fast: 0, v: 0 },
        k = new Kit(),
        g = new THREE.Group(),
        a = ctx(k, g, { seed: 7, tr: t }),
        T = LOCOS[d.b || d.k];
      dressLoco(k, d.c && d.c != 'rainbow' ? d.c : T.c, a, d);
      for (const z of T.ax)
        for (const s of [-1, 1])
          k.at(
            s * 0.84,
            WR,
            z,
            () => {
              k.lathe(
                [
                  [WR, 0],
                  [WR, 0.16],
                  [0.1, 0.2]
                ],
                '#3d414f',
                16
              );
              k.lathe(
                [
                  [WR - 0.08, 0.19],
                  [0.1, 0.24]
                ],
                d.wc && d.wc != 'rainbow' ? d.wc : T.wc,
                14
              );
            },
            0,
            0,
            (-s * PI) / 2
          );
      const m = k.mesh();
      while (m.children.length) g.add(m.children[0]);
      a.anim.forEach(n => n.tick(n.g, 1.2, 0.016, 0, n.s));
      return g;
    },
    { az: 0.72, el: 0.3, zoom: 0.86 }
  );
function trainYard(box) {
  Object.keys(LOCOS).forEach(k => {
    const t = trains.find(t => t.d.k == k),
      b = el('button', { className: 'tile', attr: { 'data-key': 'T' + k } }),
      cv = el('canvas', { width: 1, height: 1 });
    b.append(cv, el('span', { textContent: LOCOS[k].n }));
    if (t) b.append(el('span', { className: 'tick', innerHTML: icon('tick'), attr: { 'aria-label': 'on the track' } }));
    trainPicture(cv, newTrain(k), 'T' + k);
    b.onclick = () => {
      sfx.start();
      let q = trains.find(t => t.d.k == k);
      if (!q) {
        if (trains.length >= LAMPS) return say('Eight trains is the most. Put one away first.');
        keep();
        q = addTrain(newTrain(k));
        changed();
      }
      if (!q) return;
      if (!q.path.length) say('No room on the track. Draw more track first.');
      q.toot();
      chosen = q;
      followTrain(q, 30);
      fillTray();
      hint('Build your own engine: shape, colours, hats, glasses, wagons and horn.');
    };
    box.append(b);
  });
  const s = el('input', {
    type: 'range',
    id: 'speed',
    min: 3,
    max: 20,
    value: round(rate * 10),
    attr: { 'aria-label': 'Speed of all trains' }
  });
  s.oninput = () => {
    rate = s.value / 10;
    changed();
  };
  box.append(el('div', { className: 'set slide' }, el('b', { textContent: 'Speed: slow to fast' }), s));
}
const ROOMS = { shape: 'Engine', colour: 'Colours', dress: 'Dress up', wagons: 'Wagons', sound: 'Smoke and horn' };
let roomNow = 'shape';
function workshop(box) {
  const t = chosen,
    d = t.d,
    group = (n, ...k) => el('div', { className: 'set' }, el('b', { textContent: n }), el('div', {}, ...k)),
    redo = f => {
      keep();
      f();
      t.build();
      t.check();
      changed();
      fillTray();
    },
    small = (n, ic, f, on) => {
      const b = el('button', { className: 'tile', attr: { 'aria-pressed': !!on } });
      if (typeof ic == 'string') b.append(el('span', { className: 'ic', innerHTML: icon(ic) }));
      else b.append(ic);
      b.append(el('span', { textContent: n }));
      b.onclick = () => {
        sfx.start();
        sfx.click();
        f();
      };
      return b;
    },
    at = workshop.at || 0,
    shot = (key, f, o) => {
      const cv = el('canvas', { width: 1, height: 1 });
      part(cv, key, () => sample(f), o);
      return cv;
    };
  $('#trayname').textContent = nameOfTrain(t);
  const R1 = $('#rooms');
  R1.hidden = false;
  R1.replaceChildren(
    ...Object.keys(ROOMS).map(r => {
      const b = el('button', { className: 'tool', textContent: ROOMS[r], attr: { 'aria-pressed': roomNow == r } });
      b.onclick = () => {
        sfx.start();
        sfx.click();
        roomNow = r;
        workshop.at = 0;
        fillTray();
      };
      return b;
    })
  );
  box.append(
    small('All trains', 'back', () => {
      chosen = null;
      workshop.at = 0;
      $('#trayname').textContent = 'Trains';
      wholeSet();
      fillTray();
    }),
    small('Drive it', 'wheel', () => startRide('cab', { t }))
  );
  const list = (title, T, key, tag, make, o) =>
    group(
      title,
      small('None', 'x', () => redo(() => (d[key] = '')), !d[key]),
      ...Object.keys(T).map(h =>
        small(
          T[h].n,
          shot(tag + h, (k, a) => make(k, a, T[h]), o),
          () => redo(() => (d[key] = h)),
          d[key] == h
        )
      )
    );
  const me = $('#mine'),
    pic2 = el('canvas', { width: 1, height: 1, attr: { 'aria-label': 'Your engine' } });
  me.replaceChildren(pic2);
  me.hidden = false;
  const mk = 'me' + JSON.stringify({ ...d, w: 0 });
  if (workshop.k != mk) {
    delete pictureOf[workshop.k];
    workshop.k = mk;
  }
  trainPicture(pic2, d, mk);
  if (roomNow == 'shape') {
    box.append(
      group(
        'Engine shape',
        ...Object.keys(LOCOS).map(b => {
          const cv = el('canvas', { width: 1, height: 1 });
          trainPicture(cv, newTrain(b), 'T' + b);
          return small(LOCOS[b].n, cv, () => redo(() => (d.b = b)), (d.b || d.k) == b);
        })
      ),
      list('Front part', FRONTS, 'front', 'F', (k, a, q) => q.make(k, a), { az: 0.6, el: 0.25 }),
      words('Power', POWERS, d.pow, k => redo(() => (d.pow = k))),
      group(
        '',
        small('Put away', 'x', () => {
          keep();
          dropTrain(t);
          chosen = null;
          changed();
          $('#trayname').textContent = 'Trains';
          wholeSet();
          fillTray();
        })
      )
    );
  } else if (roomNow == 'colour') {
    const name = el('input', {
      value: d.name || '',
      maxLength: 8,
      autocomplete: 'off',
      placeholder: 'Name',
      attr: { 'aria-label': 'Name plate, 8 letters or numbers' }
    });
    name.oninput = () => {
      const v = plateText(name.value);
      if (v != name.value) name.value = v;
      clearTimeout(name.t);
      name.t = setTimeout(() => {
        keep();
        d.name = v;
        t.car(0);
        changed();
        $('#trayname').textContent = nameOfTrain(t);
        const mk = 'me' + JSON.stringify({ ...d, w: 0 }),
          cv = el('canvas', { width: 1, height: 1 });
        $('#mine').replaceChildren(cv);
        trainPicture(cv, d, mk);
      }, 350);
    };
    name.onkeydown = e => e.stopPropagation();
    box.append(
      swatchBox(
        'Main colour',
        d.c,
        c =>
          redo(() => {
            d.c = c;
            d.w.forEach(w => (w.c = ''));
          }),
        1
      ),
      swatchBox('Second colour', d.c2, c => redo(() => (d.c2 = c)), 1),
      swatchBox('Wheels', d.wc, c => redo(() => (d.wc = c == 'rainbow' ? 'hot' : c)), 1),
      el('label', { className: 'set plate' }, el('b', { textContent: 'Name plate' }), name),
      list(
        'Stickers',
        STICKERS,
        'st',
        'K',
        (k, a, q) => {
          k.box(1.7, 1.05, 0.2, 0, -0.52, -0.14, 'blue', 0.08);
          q.make(k);
        },
        { az: 0.35, el: 0.12 }
      )
    );
  } else if (roomNow == 'dress')
    box.append(
      group(
        'Hat',
        ...Object.keys(HATS).map(h =>
          h == 'none'
            ? small('None', 'x', () => redo(() => (d.hat = h)), d.hat == h)
            : small(
                HATS[h].n,
                shot('H' + h, (k, a) => HATS[h].make(k, a), { el: 0.25 }),
                () => redo(() => (d.hat = h)),
                d.hat == h
              )
        )
      ),
      list(
        'Glasses',
        GLASSES,
        'eye',
        'G',
        (k, a, q) => {
          eyes(k, 0, 0, 0, 0.45, 0.5);
          q.make(k, 0.5, 0.45);
        },
        { az: 0.3, el: 0.1 }
      ),
      list('Face', FACES, 'face', 'M', (k, a, q) => q.make(k, a), { az: 0.25, el: 0.1 })
    );
  else if (roomNow == 'wagons') {
    const pic = w =>
      shot(
        'W' + w,
        (k, a) => {
          k.box(1.9, 0.36, 3.1, 0, 0.55, 0, INK, 0.07, 1);
          for (const z of [-0.95, 0.95])
            for (const s of [-1, 1])
              k.at(
                s * 0.84,
                WR,
                z,
                () =>
                  k.lathe(
                    [
                      [WR, 0],
                      [WR, 0.16],
                      [0, 0.2]
                    ],
                    '#3d414f',
                    14
                  ),
                0,
                0,
                (-s * PI) / 2
              );
          WAGONS[w].make(k, 'sky', a);
        },
        { az: 0.8, el: 0.35 }
      );
    if (d.w.length)
      box.append(
        group(
          'Its wagons (tap one to take it off)',
          ...d.w.map((w, i) => small(WAGONS[w.k].n, pic(w.k), () => redo(() => d.w.splice(i, 1))))
        )
      );
    box.append(
      group(
        'Add a wagon (5 at most)',
        ...Object.keys(WAGONS).map(w =>
          small(WAGONS[w].n, pic(w), () => {
            if (d.w.length > 4) return say('Five wagons is the most. Take one off first.');
            redo(() => d.w.push({ k: w, c: '' }));
          })
        )
      )
    );
  } else
    box.append(
      words('Smoke', SMOKES, d.smoke, k => {
        redo(() => (d.smoke = k));
        t.smoke(null, 1.4);
      }),
      words('Horn', HORNS, d.horn, k => {
        redo(() => (d.horn = k));
        t.toot();
      })
    );
  box.scrollLeft = at;
  box.onscroll = () => {
    if (chosen && tool.k != 'paint') workshop.at = box.scrollLeft;
  };
}

/* ===== The card that opens when you tap a train or the roller coaster ===== */
function hideCard() {
  const c = $('#card');
  if (c) c.hidden = true;
  clearTimeout(showCard.t);
}
function showCard(t, k) {
  if (ride) return;
  const c = $('#card'),
    B = (ic, n, f, col) => {
      const b = el('button', { className: 'act', innerHTML: icon(ic), attr: { style: '--c:' + col } });
      b.append(el('span', { textContent: n }));
      b.onclick = () => {
        sfx.start();
        f();
      };
      return b;
    },
    stay = () => {
      clearTimeout(showCard.t);
      showCard.t = setTimeout(hideCard, 9000);
    },
    locked = document.body.classList.contains('locked');
  const L = t
    ? [
        B('wheel', 'Drive', () => startRide('cab', { t }), '#2ea043'),
        B('seat', 'Sit inside', () => startRide('seat', { t }), '#1f6fe5'),
        B(
          t.hold ? 'go' : 'stop',
          t.hold ? 'Go' : 'Stop',
          () => {
            t.hold = !t.hold;
            if (!t.hold && !running) setGo(true);
            sfx.bell();
            showCard(t);
          },
          '#e59a00'
        ),
        B(
          'horn',
          'Horn',
          () => {
            t.toot();
            stay();
          },
          '#e5322d'
        ),
        B(
          'swap',
          'Turn back',
          () => {
            t.back(false);
            t.joy = 0.8;
            sfx.boing();
            stay();
          },
          '#0f8f95'
        ),
        B(
          'eye',
          'Follow',
          () => {
            hideCard();
            followTrain(t, 34);
          },
          '#4a3fc0'
        )
      ].concat(
        locked
          ? []
          : [
              B(
                'paint',
                'Change',
                () => {
                  hideCard();
                  if (tab != 'trains') openTab('trains');
                  chosen = t;
                  roomNow = 'shape';
                  followTrain(t, 30);
                  fillTray();
                },
                '#8b4fd8'
              )
            ]
      )
    : [
        B('seat', 'Ride it', () => startRide('coaster', { c: k }), '#2ea043'),
        B(
          'boost',
          'Faster',
          () => {
            k.push = 1.6;
            k.wait = 0;
            sfx.whoosh();
            stay();
          },
          '#ff7a1a'
        )
      ].concat(
        k.free && !locked
          ? [
              B('plus', 'Build on', () => startRide('free', { q: k.q }), '#7a45c9'),
              B(
                'erase',
                'Take away',
                () => {
                  keep();
                  frees = frees.filter(q => q != k.q);
                  refresh();
                  changed();
                  hideCard();
                  sfx.off();
                  say('Taken away. Undo brings it back.');
                },
                '#b3261e'
              )
            ]
          : []
      );
  c.replaceChildren(
    el('b', { textContent: t ? nameOfTrain(t) + (t.pax ? ', ' + t.pax + ' people' : '') : 'Roller coaster' }),
    el('div', {}, ...L)
  );
  c.hidden = false;
  stay();
}

// a wonder of the world: where it is and what is special about it
function showAbout(T) {
  const c = $('#card');
  c.replaceChildren(el('b', { textContent: T.n + ', ' + T.about[0] }), el('p', { textContent: T.about[1] }));
  c.hidden = false;
  clearTimeout(showCard.t);
  showCard.t = setTimeout(hideCard, 11000);
}
// a place where a game waits: the airfield, the aquarium, the pier and the submarine dock
function showPlace(T) {
  const c = $('#card'),
    k = T.open,
    G = GAMES[k],
    b = el('button', {
      className: 'chip',
      textContent: { tank: 'Open my aquarium', jump: 'Sky jump', fishing: 'Go fishing', sub: 'Take the submarine' }[k],
      attr: { style: '--c:#2ea043' }
    });
  b.onclick = () => {
    sfx.start();
    startRide(k);
  };
  const L = [b];
  if (k == 'jump') {
    const f = el('button', { className: 'chip', textContent: 'Fly the plane', attr: { style: '--c:#1f6fe5' } });
    f.onclick = () => {
      sfx.start();
      startRide('plane');
    };
    L.push(f);
  }
  c.replaceChildren(el('b', { textContent: T.n }), el('div', {}, ...L));
  c.hidden = false;
  clearTimeout(showCard.t);
  showCard.t = setTimeout(hideCard, 9000);
  return G;
}
// one tap: houses, towers and tunnels on the sea floor
function seaCity() {
  keep();
  if (!cells.some(c => c.g == 4) && !magicSea()) {
    hist.pop();
    return say('There is no room for a sea. Pick the set Underwater city.');
  }
  const D = [
      'bubble',
      'seatower',
      'seapark',
      'bubble',
      'seacastle',
      'jelly',
      'seatower',
      'seafarm',
      'seadock',
      'statue',
      'bubble',
      'clam',
      'vent',
      'coral'
    ],
    P = cells
      .flatMap((c, i) =>
        c.g == 4 &&
        !c.t &&
        (!c.o || THINGS[c.o].deep) &&
        [0, 1, 2, 3].every(d => {
          const j = nb(i, d);
          return j < 0 || cells[j].g == 4;
        })
          ? [i]
          : []
      )
      .sort(() => random() - 0.5);
  P.forEach((i, n) => {
    if (random() < 0.72) {
      cells[i].o = D[n % D.length];
      cells[i].oc = '';
      cells[i].v = (random() * 8) | 0;
    }
  });
  refresh([], {});
  changed();
  sfx.magic();
  say(P.length ? 'A new city under the sea! Press Dive in to visit it.' : 'The sea is too small for a city. Dig it bigger.');
}

/* ===== Undo, redo, saving ===== */
const hist = [],
  future = [],
  store = {
    get(k) {
      try {
        return JSON.parse(localStorage.getItem('bricktrain.' + k));
      } catch (e) {
        return null;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem('bricktrain.' + k, JSON.stringify(v));
        return true;
      } catch (e) {
        return false;
      }
    }
  };
const keep = () => {
  hist.push(JSON.stringify(pack()));
  if (hist.length > 60) hist.shift();
  future.length = 0;
};
function changed() {
  marks();
  clearTimeout(changed.t);
  changed.t = setTimeout(() => store.set('now', { ...pack(), rate }), 500);
}
function step(from, to) {
  if (!from.length) return;
  to.push(JSON.stringify(pack()));
  const was = W * 100 + H;
  putBack(JSON.parse(from.pop()));
  if (was != W * 100 + H) wholeSet();
  if (chosen && !trains.includes(chosen)) {
    chosen = null;
    $('#trayname').textContent = 'Trains';
  }
  if (tab == 'trains') fillTray();
  pen = -1;
  cursorOff();
  sfx.start();
  sfx.off();
  changed();
}

/* ===== Building with a finger or a mouse ===== */
const cursor = new Kit();
{
  for (const s of [-1, 1]) {
    cursor.box(8.1, 0.16, 0.5, 0, 0, s * 3.85, 'white', 0.05);
    cursor.box(0.5, 0.16, 7.3, s * 3.85, 0, 0, 'white', 0.05);
  }
}
const mark = cursor.mesh(false);
mark.children[0].material = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.9 });
mark.visible = false;
scene.add(mark, ghost);
let markAt = -1;
function cursorOff() {
  markAt = -1;
  showGhost(null);
}
function marker(dt) {
  if (flushWait) {
    flushWait = 0;
    blockFlush();
  }
  const i = markAt >= 0 ? markAt : pen,
    on = i >= 0 && i < W * H;
  mark.visible = on;
  if (!on) return;
  const c = cells[i],
    y = c.g > 1 ? 0.4 : 0.34;
  mark.position.x = lerp(mark.position.x, cx(i), ease(dt, 26));
  mark.position.z = lerp(mark.position.z, cz(i), ease(dt, 26));
  mark.position.y = y;
  const s = 1 + sin(performance.now() / 180) * 0.018;
  mark.scale.set(s, 1, s);
  mark.children[0].material.depthTest = c.g < 2;
  mark.children[0].material.color.set(
    tool.k == 'erase' ? '#ff5a4d' : tool.k == 'paint' && colour && colour != 'rainbow' ? C[colour] : '#ffffff'
  );
}
// squares between two squares, side by side
function between(i, j) {
  const P = [];
  let x = i % W,
    z = floor(i / W);
  const u = j % W,
    v = floor(j / W);
  while (x != u || z != v) {
    if (abs(u - x) >= abs(v - z)) x += Math.sign(u - x);
    else z += Math.sign(v - z);
    P.push(at(x, z));
  }
  return P;
}
// Lay track from a to b along the cheapest way that does not need a crossing
function wayTo(a, b) {
  const D = Array(W * H).fill(1e9),
    from = Array(W * H).fill(-1),
    open = new Set([a]);
  D[a] = 0;
  while (open.size) {
    let i = -1;
    for (const j of open) if (i < 0 || D[j] < D[i]) i = j;
    open.delete(i);
    if (i == b) break;
    for (let d = 0; d < 4; d++) {
      const j = nb(i, d);
      if (j < 0) continue;
      const w = D[i] + 1 + (cells[j].t && j != b ? 6 : 0) + (cells[j].o ? 2 : 0) + (from[i] >= 0 && nb(from[i], d) != i ? 0.3 : 0);
      if (w < D[j]) {
        D[j] = w;
        from[j] = i;
        open.add(j);
      }
    }
  }
  const P = [b];
  while (from[P[0]] >= 0) P.unshift(from[P[0]]);
  return P.slice(1);
}
let stroke = null;
// track, roads, rivers and hills are drawn on the ground, even behind a mountain; the other tools pick what is seen
const KT = ['kup', 'kdown', 'loop', 'twist', 'bit'],
  under = (x, y) => {
    if (KT.includes(tool.k)) {
      const i = coasterAt(x, y);
      if (i >= 0) return i;
    }
    return cellAt(
      x,
      y,
      tool.k == 'erase' || tool.k == 'paint',
      tool.k == 'track' || tool.k == 'coaster' || tool.k == 'g' || tool.id == 'road'
    );
  };
const wet = c => c.g == 1;
// the nearest track inside the same mountain or sea as square i
function innerTrack(i) {
  const g = c => (isHill(c) ? 3 : c.g),
    k = g(cells[i]);
  if (k != 3 && k != 4) return -1;
  const Q = [i],
    seen = new Set(Q);
  while (Q.length) {
    const a = Q.shift();
    if (cells[a].t) return a;
    for (let d = 0; d < 4; d++) {
      const b = nb(a, d);
      if (b >= 0 && !seen.has(b) && g(cells[b]) == k) {
        seen.add(b);
        Q.push(b);
      }
    }
  }
  return -1;
}
// do the work of the tool on square i; quiet while dragging
function work(i, drag) {
  let c = cells[i];
  const q = tool;
  if (!c) return false;
  const no = s => {
    if (!drag) {
      say(s);
      sfx.off();
    }
    return false;
  };
  if (q.k == 'o') {
    const T = THINGS[q.id];
    if (c.t) return no('There is a track here. Pick an empty square.');
    if (c.o == q.id && !drag && q.id != 'road') {
      c.r = (c.r + 1) % 4;
      c.v = (c.v + 1) % 32;
      return true;
    }
    if (c.o == q.id) return false;
    if (shaped(c) && !T.deep && (!T.water || c.wt)) {
      if (T.water) c.f = c.f.map(v => min(v, -2));
      c.o = q.id;
      if (!T.water) levelSquare(i);
      dirtyB.clear();
    } else {
      c.g = T.deep ? 4 : T.water ? (c.g == 4 ? 4 : 1) : 0;
      tidy(i);
    }
    c.o = q.id;
    c.r = 0;
    c.v = (random() * 8) | 0;
    c.oc = '';
    if (q.id == 'road') c.l = '';
    return true;
  }
  if (q.k == 'a') {
    if (!c.t) return no('Add-ons go on a track. Tap a track square.');
    if (c.a == q.id) {
      if (drag) return false;
      if (q.id == 'music') {
        c.v = (c.v + 1) % 8;
        sfx.note(c.v);
        return true;
      }
      c.a = '';
      return true;
    }
    if (ADDONS[q.id].land && c.g) return no('This one needs flat land, not water or a hill.');
    if (isHill(c) && !shaped(c)) return no('This track is inside a hill. Pick another one.');
    if (c.h < 0) return no('This track is under water. Pick another one.');
    if (grounded(q.id) && (c.h || hilly[i])) return no('This one needs a level track on the ground.');
    if (!fits(i, q.id)) return no(ADDONS[q.id].straight ? 'This one needs a straight track.' : 'Pick a track without a fork.');
    c.a = q.id;
    c.oc = '';
    if (q.id == 'music') {
      c.v = (random() * 8) | 0;
      sfx.note(c.v);
    }
    if (q.id == 'fatak') {
      c.l = '';
      for (const d of c.t == 10 ? [0, 2] : [1, 3]) {
        const j = nb(i, d);
        if (j >= 0 && !cells[j].t && !cells[j].o && !cells[j].g) {
          cells[j].o = 'road';
          stroke && stroke.done.add(j);
        }
      }
    }
    return true;
  }
  if (q.k == 'l') {
    if (c.g > 1 && !shaped(c)) return no('Lights go on land or beside a river.');
    if (c.l == q.id) {
      if (drag) return false;
      c.l = '';
      return true;
    }
    c.l = q.id;
    return true;
  }
  if (q.k == 'g') {
    const same = c.g == q.id;
    if (stroke && stroke.off == null) stroke.off = same;
    if (stroke.off) {
      if (!same) return false;
      c.g = 0;
      if (c.o && (THINGS[c.o].water || THINGS[c.o].deep)) c.o = '';
      tidy(i);
      return true;
    }
    if (same) return false;
    c.g = q.id;
    if (c.o && !(((q.id == 1 || q.id == 4) && THINGS[c.o].water) || (q.id == 4 && THINGS[c.o].deep))) c.o = '';
    if (q.id > 1) c.l = '';
    tidy(i);
    return true;
  }
  if (q.k == 'bridge') {
    if (!c.t) return no('Tap a track to put it on a bridge.');
    if (tubeAt(i)) return no('This track runs under water. Raise it first.');
    if (wet(c) || c.g == 4 || (hilly[i] && !isHill(c))) {
      if (drag) return false;
      c.v = (c.v + 1) % 3;
      return true;
    }
    if (isHill(c)) return no('This track is inside a hill.');
    c.g = 1;
    c.v = 0;
    tidy(i);
    return true;
  }
  if (q.k == 'up' || q.k == 'down') {
    if (drag) return false;
    if (!c.t && isHill(c)) {
      i = innerTrack(i);
      c = cells[i];
    }
    if (i < 0 || !c.t) return no('Tap a square with a track.');
    const n = lift(i, c.h + (q.k == 'up' ? 1 : -1));
    if (n) {
      lift.done.forEach(j => stroke.done.add(j));
      sfx.tone(300 + c.h * 60, 380 + c.h * 60, 0, 0.1, 0.2, 'triangle');
      return true;
    }
    return no(
      level0(i)
        ? 'A station, a gate or a ramp keeps this track where it is.'
        : q.k == 'up'
          ? c.h >= HIGH
            ? 'That is as high as it goes.'
            : 'The track next to it holds it down. Raise a square further away from forks and stations.'
          : c.g == 4
            ? 'The shore or a fork is too close. Lower a square further out.'
            : 'It is on the ground. It can go lower in the deep sea, or in land that you shaped under Blocks.'
    );
  }
  if (q.k == 'over') {
    if (drag) return false;
    const i2 = innerTrack(i);
    if (i2 < 0) return no('First draw a track through a mountain or over the sea. Then tap it here.');
    if (!overUnder(i2))
      return no(c.g == 4 ? 'The sea is too narrow here. Dig it wider first.' : 'The mountain is too narrow here. Make it bigger first.');
    lift.done.forEach(j => stroke.done.add(j));
    sfx.magic();
    return true;
  }
  if (KT.includes(q.k)) {
    if (drag) return false;
    if (!c.k) return no(coasters.length ? 'Tap the rails of the roller coaster.' : 'Build a roller coaster first.');
    if (q.k == 'kup' || q.k == 'kdown') {
      if (!klift(i, c.kh + (q.k == 'kup' ? 1 : -1))) return no(q.k == 'kup' ? 'That is as high as it goes.' : 'It is on the ground here.');
      sfx.tone(300 + c.kh * 40, 380 + c.kh * 40, 0, 0.1, 0.2, 'triangle');
      return true;
    }
    const n = q.k == 'loop' ? 1 : q.k == 'twist' ? 2 : q.id;
    if (n < 3 && !isStraight(c.k)) return no('Pick a straight piece, not a bend.');
    if (
      n < 3 &&
      c.ks != n &&
      [0, 1, 2, 3].some(d => {
        const j = kjoined(i, d);
        return j >= 0 && cells[j].ks > 0 && cells[j].ks < 3;
      })
    )
      return no('Leave one square between two of these.');
    c.ks = c.ks == n ? 0 : n;
    sfx.whoosh();
    return true;
  }
  if (q.k == 'erase') {
    if (drag) {
      if (!(c.t || c.o || c.l || c.a || c.g || c.tc || c.gc || c.b)) return false;
      if (c.t) unlay(i);
      const { k, kh, ks, kc } = c;
      Object.assign(c, newCell(), { k, kh, ks, kc });
      return true;
    }
    if (c.o) c.o = c.oc = '';
    else if (c.a) c.a = c.oc = '';
    else if (c.l) c.l = '';
    else if (c.t) {
      unlay(i);
      c.tc = '';
    } else if (c.b) c.b = null;
    else if (c.g) {
      c.g = 0;
      tidy(i);
    } else if (c.gc) c.gc = '';
    else return false;
    return true;
  }
  if (q.k == 'paint') {
    const f =
      (stroke && stroke.f) ||
      (c.o ? 'oc' : c.a && !['music', 'stop', 'whistle', 'fatak', 'boost'].includes(c.a) && !drag ? 'oc' : c.t && c.g < 2 ? 'tc' : 'gc');
    if (stroke) stroke.f = f;
    if ((f == 'oc' && !c.o && !c.a) || (f == 'tc' && !c.t) || c[f] == colour) return false;
    c[f] = colour;
    return true;
  }
  return false;
}
function beginStroke(i) {
  keep();
  stroke = { last: i, done: new Set(), n: 0, off: null };
}
function paintSquare(i, drag) {
  if (i < 0 || (stroke.seen && stroke.seen.has(i) && drag)) return;
  (stroke.seen = stroke.seen || new Set()).add(i);
  if (work(i, drag)) {
    stroke.done.add(i);
    stroke.n++;
  }
}
function flush() {
  if (!stroke.done.size) return;
  const l = [...stroke.done];
  stroke.done.clear();
  refresh(l);
  if (tool.k == 'erase') sfx.off();
  else sfx.click();
}
// how high a track lies on this square when it follows the land or the bricks there
const onLand = i => {
  const c = cells[i],
    T = c.b ? capsOf(c.b) : null,
    H1 = [5, 6, 9, 10].map(n => max(shaped(c) ? c.f[n] : 0, T && T[n] > -100 ? T[n] + 1 : -99));
  return clamp(round(min(...H1) / 2), -8, HIGH);
};
function lay1(i, j) {
  const had = (cells[i].t >> [0, 1, 2, 3].find(d => nb(i, d) == j)) & 1;
  if (had) return;
  if (!cells[i].t && (shaped(cells[i]) || cells[i].b)) {
    cells[i].h = onLand(i);
    stroke.climb = 1;
  }
  if (shaped(cells[j]) || cells[j].b) stroke.climb = 1;
  if (!cells[j].t)
    cells[j].h = stroke.climb
      ? trackWay == 'tunnel'
        ? cells[i].h
        : clamp(onLand(j), cells[i].h - 1, cells[i].h + 1)
      : cells[i].t
        ? max(0, cells[i].h)
        : 0;
  join(i, j);
  for (const q of [i, j]) {
    if (trackColour || !cells[q].tc) cells[q].tc = trackColour;
    stroke.done.add(q);
  }
  stroke.n++;
}
// draw the roller coaster from square to square
function klay(i, j) {
  const d = [0, 1, 2, 3].find(d => nb(i, d) == j);
  if (d === undefined || (cells[i].k >> d) & 1) return;
  if (!cells[i].k) cells[i].kh = 2;
  const fresh = !cells[j].k;
  if (!kjoin(i, j)) {
    if (!stroke.full) say('Two rails already meet here. Rub one out first.');
    stroke.full = 1;
    return;
  }
  if (fresh) cells[j].kh = cells[i].kh;
  for (const q of [i, j]) stroke.done.add(q);
  stroke.n++;
}
// the shortest way that brings two loose ends of a coaster together
function closeRing() {
  const E = cells.flatMap((c, i) => (sides(c.k).length == 1 ? [i] : []));
  if (E.length < 2) return null;
  const s = E[0],
    from = new Map([[s, -1]]),
    Q = [s];
  let e = -1;
  const own = new Set([s]);
  {
    const q = [s];
    while (q.length) {
      const a = q.pop();
      for (let d = 0; d < 4; d++) {
        const b = kjoined(a, d);
        if (b >= 0 && !own.has(b)) {
          own.add(b);
          q.push(b);
        }
      }
    }
  }
  const other = E.slice(1).filter(i => own.has(i)),
    T = other.length ? other : E.slice(1);
  while (Q.length && e < 0) {
    const a = Q.shift();
    for (let d = 0; d < 4; d++) {
      const b = nb(a, d);
      if (b < 0 || from.has(b) || (a == s && (cells[s].k >> d) & 1)) continue;
      if (T.includes(b)) {
        from.set(b, a);
        e = b;
        break;
      }
      if (cells[b].k) continue;
      from.set(b, a);
      Q.push(b);
    }
  }
  if (e < 0) return null;
  const P = [e];
  while (from.get(P[0]) >= 0) P.unshift(from.get(P[0]));
  const h0 = cells[s].kh,
    h1 = cells[e].kh;
  for (let n = 0; n + 1 < P.length; n++) {
    kjoin(P[n], P[n + 1]);
    if (n) cells[P[n]].kh = round(lerp(h0, h1, n / (P.length - 1)));
  }
  return P;
}
function dragTo(i) {
  if (i < 0 || i == stroke.last) return;
  for (const j of between(stroke.last, i)) {
    if (tool.k == 'track') lay1(stroke.last, j);
    else if (tool.k == 'coaster') klay(stroke.last, j);
    else paintSquare(j, true);
    stroke.last = j;
  }
  markAt = i;
  flush();
}
function endStroke(i) {
  if (tool.k == 'track' || tool.k == 'coaster') pen = stroke.last;
  if (!stroke.n) hist.pop();
  stroke = null;
  markAt = -1;
  changed();
}
function tapBuild(i, x, y) {
  if (tool.k == 'paint') {
    const h = trainAt(x, y);
    if (h) {
      keep();
      if (h.j) h.t.d.w[h.j - 1].c = colour;
      else h.t.d.c = colour;
      h.t.car(h.j);
      sfx.click();
      return changed();
    }
  }
  if (tool.k == 'paint' || tool.k == 'erase') {
    const F = freeAt(x, y);
    if (F) {
      keep();
      if (tool.k == 'paint') F.q.c = colour;
      else frees = frees.filter(q => q != F.q);
      refresh();
      sfx.click();
      return changed();
    }
    const q = coasterAt(x, y),
      k = q >= 0 && coasters.find(k => k.list.some(e => e.i == q));
    if (k) {
      keep();
      if (tool.k == 'paint') k.list.forEach(e => (cells[e.i].kc = colour));
      else kunlay(q);
      refresh();
      sfx.click();
      return changed();
    }
  }
  if (i < 0) return;
  beginStroke(i);
  if (tool.k == 'track') {
    if (pen >= 0 && pen != i) {
      let p = pen;
      for (const j of wayTo(pen, i)) {
        lay1(p, j);
        p = j;
      }
      flush();
    } else if (pen < 0) say('Now tap another square, or drag, to lay the track.');
    stroke.last = i;
    endStroke();
    return;
  }
  if (tool.k == 'coaster') {
    if (pen >= 0 && pen != i) {
      let p = pen;
      for (const j of between(pen, i)) {
        klay(p, j);
        p = j;
      }
      flush();
    } else if (pen < 0) say('Now drag to the next squares, or tap one, to lay the rails.');
    stroke.last = i;
    endStroke();
    return;
  }
  paintSquare(i);
  flush();
  endStroke();
}
// with no tool in hand, everything answers a tap
function tapPlay(x, y, right) {
  if (ride && GAMES[ride.k]) {
    const G = GAMES[ride.k];
    if (G.tap && !ride.done) G.tap(ride, x, y, right);
    return;
  }
  if (PH) return photoTap(x, y);
  if (boss && !ride && bossTap(x, y)) return;
  const h = trainAt(x, y);
  if (h && ride && ride.t == h.t) return;
  if (h) {
    h.t.toot();
    hero = h.t;
    return showCard(h.t);
  }
  {
    const F = !ride && freeAt(x, y);
    if (F) return showCard(null, F);
  }
  if (!ride && coasterAt(x, y) >= 0) {
    const q = coasterAt(x, y),
      k = coasters.find(k => k.list.some(e => e.i == q));
    return showCard(null, k);
  }
  hideCard();
  const i = cellAt(x, y, true);
  if (i < 0) return;
  const b = built[i],
    c = cells[i];
  if (!b) return;
  b.w = 1;
  const T = c.o && THINGS[c.o];
  if (T && T.open) showPlace(T);
  if (T && T.about && !ride) showAbout(T);
  if (T) {
    sfx[T.snd || 'boing']();
    b.anim.forEach(n => {
      if (c.o == 'rocket' && !n.s.go) n.s.go = 1;
    });
    if (c.o == 'house' || c.o == 'flats') burst(cx(i), 6, cz(i), 8, 5, 2);
  } else if (c.a) {
    const A = ADDONS[c.a];
    if (c.a == 'music') sfx.note(c.v % 8);
    else if (c.a == 'confetti') {
      burst(cx(i), 3, cz(i), 40, 13, 4);
      sfx.pop();
    } else if (c.a == 'whistle') sfx.horn('choo');
    else sfx[A.snd || 'boing']();
  } else if (wet(c)) {
    for (let n = 0; n < 10; n++)
      puffs.add(
        cx(i) + (random() - 0.5) * 3,
        0,
        cz(i) + (random() - 0.5) * 3,
        (random() - 0.5) * 4,
        5 + random() * 4,
        (random() - 0.5) * 4,
        0.2 + random() * 0.2,
        1,
        random() < 0.5 ? 'white' : '#9fe3ff',
        { g: 14, grow: 0 }
      );
    sfx.bubble();
  } else if (c.l) sfx.magic();
  else sfx.click();
}
const fingers = new Map();
let grab = null;
canvas.addEventListener('contextmenu', e => e.preventDefault());
canvas.addEventListener('pointerdown', e => {
  try {
    canvas.setPointerCapture(e.pointerId);
  } catch (x) {}
  sfx.start();
  fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  spin && setSpin(false);
  calm = glide = 0;
  if (fingers.size == 1) {
    const build = tool.k != 'look' && e.button == 0 && !e.shiftKey;
    grab = {
      x: e.clientX,
      y: e.clientY,
      k: build ? 'build' : e.button == 1 || e.shiftKey || (e.button == 2 && tool.k == 'look') ? 'pan' : 'turn',
      far: 0,
      i: build ? under(e.clientX, e.clientY) : -1,
      vx: 0
    };
    if (build && blockTool()) {
      grab.k = 'block';
      markAt = -1;
    } else if (build && (tool.k == 'paint' || tool.k == 'erase')) {
      const q = pickBlock(e.clientX, e.clientY);
      if (q && q.brick >= 0) grab.k = 'block';
    }
    if (build && grab.k == 'build' && grab.i >= 0) markAt = grab.i;
    const G = ride && GAMES[ride.k];
    if (G && G.grab && !ride.done && G.grab(ride, e.clientX, e.clientY)) grab.has = 1;
  } else if (fingers.size == 2) {
    if (stroke) {
      endStroke();
    }
    if (bstroke) blockEnd();
    const [a, b] = [...fingers.values()];
    grab = { k: 'pinch', d: hypot(a.x - b.x, a.y - b.y), t: atan2(b.y - a.y, b.x - a.x), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    markAt = -1;
  }
});
const free = () => {
  if (mode == 'all') mode = 'free';
  brisk = 0.25;
};
function slide(dx, dy) {
  free();
  if (mode == 'follow') mode = 'free';
  const k = (goal.d * 2 * Math.tan((camera.fov * PI) / 360)) / vh,
    c = cos(goal.az),
    s = sin(goal.az);
  goal.x = clamp(goal.x - (dx * c + dy * s * 1.4) * k, -W * R, W * R);
  goal.z = clamp(goal.z - (-dx * s + dy * c * 1.4) * k, -H * R, H * R);
  goal.y = lerp(goal.y, 0, 0.05);
}
const zoom = f => {
  if (ride) return;
  free();
  goal.d = clamp(goal.d * f, NEAR, max(FAR, goal.d));
};
canvas.addEventListener('pointermove', e => {
  const p = fingers.get(e.pointerId);
  if (!p) {
    if (tool.k != 'look' && e.pointerType == 'mouse' && !ride) {
      const T = blockTool(),
        q = T || tool.k == 'paint' || tool.k == 'erase' ? pickBlock(e.clientX, e.clientY) : null;
      if (T) {
        markAt = -1;
        showGhost(q);
      } else if (q && q.brick >= 0) {
        markAt = -1;
        showGhost(q);
      } else {
        showGhost(null);
        markAt = under(e.clientX, e.clientY);
      }
    }
    return;
  }
  const dx = e.clientX - p.x,
    dy = e.clientY - p.y;
  p.x = e.clientX;
  p.y = e.clientY;
  if (!grab) return;
  grab.far += hypot(dx, dy);
  if (grab.has && ride) return GAMES[ride.k].move(ride, e.clientX, e.clientY);
  if (grab.far < 7 && grab.k != 'pinch') return;
  if (ride) {
    if (ride.scene && !GAMES[ride.k].look) return;
    const k = ((camera.fov * PI) / 180 / vh) * (e.pointerType == 'mouse' ? 1.5 : 1.7);
    turned.gy += dx * k;
    turned.gp = clamp(turned.gp + dy * k, -1.35, 1.35);
    return;
  }
  if (grab.k == 'turn') {
    free();
    goal.az -= dx * 0.0065;
    goal.el = clamp(goal.el + dy * 0.0052, 0.16, 1.5);
    grab.vx = dx;
  } else if (grab.k == 'pan') slide(dx, dy);
  else if (grab.k == 'block') {
    if (!bstroke) {
      const q = pickBlock(e.clientX - dx, e.clientY - dy);
      if (q) startBlock(q);
    }
    if (bstroke) {
      blockDrag(e.clientX, e.clientY);
      if (e.pointerType == 'mouse') showGhost(bstroke.kind == 'brick' ? null : pickBlock(e.clientX, e.clientY));
    }
  } else if (grab.k == 'build') {
    if (!stroke) {
      if (grab.i < 0) return;
      beginStroke(grab.i);
      if (tool.k != 'track' && tool.k != 'coaster') {
        paintSquare(grab.i, true);
        flush();
      }
    }
    dragTo(tool.k == 'erase' || tool.k == 'paint' ? cellAt(e.clientX, e.clientY, false) : under(e.clientX, e.clientY));
  } else if (grab.k == 'pinch' && fingers.size == 2) {
    const [a, b] = [...fingers.values()],
      d = hypot(a.x - b.x, a.y - b.y),
      t = atan2(b.y - a.y, b.x - a.x),
      mx = (a.x + b.x) / 2,
      my = (a.y + b.y) / 2;
    zoom(clamp(grab.d / max(d, 1), 0.8, 1.25));
    let r = t - grab.t;
    if (r > PI) r -= 2 * PI;
    if (r < -PI) r += 2 * PI;
    goal.az += r;
    slide(mx - grab.x, my - grab.y);
    Object.assign(grab, { d, t, x: mx, y: my });
  }
});
const letGo = e => {
  if (!fingers.delete(e.pointerId) || !grab) return;
  if (grab.has) {
    const f = grab.far;
    grab = null;
    if (ride && GAMES[ride.k].drop) GAMES[ride.k].drop(ride, e.clientX, e.clientY, f);
    return;
  }
  if (grab.k == 'block') {
    if (bstroke) blockEnd();
    else if (e.type == 'pointerup' && grab.far < 7) {
      const q = pickBlock(e.clientX, e.clientY);
      if (q) {
        startBlock(q);
        blockEnd();
        if (e.pointerType == 'mouse') showGhost(pickBlock(e.clientX, e.clientY));
      }
    }
    if (e.pointerType != 'mouse') showGhost(null);
  } else if (grab.k == 'build') {
    if (stroke) endStroke();
    else if (e.type == 'pointerup' && grab.far < 7) tapBuild(grab.i, e.clientX, e.clientY);
    if (e.pointerType != 'mouse') markAt = -1;
  } else if (grab.k == 'turn') {
    if (grab.far < 7 && e.type == 'pointerup') tapPlay(e.clientX, e.clientY, e.button == 2);
    else if (!ride) {
      goal.az -= clamp(grab.vx, -40, 40) * 0.02;
      brisk = 0;
      calm = 0.5;
    }
  }
  if (!fingers.size) grab = null;
  else grab = { k: 'rest', far: 0 };
};
canvas.addEventListener('pointerup', letGo);
canvas.addEventListener('pointercancel', letGo);
canvas.addEventListener('pointerleave', () => {
  if (!fingers.size) {
    markAt = -1;
    showGhost(null);
  }
});
function startBlock(q) {
  const k = tool.k == 'paint' ? 'tint' : tool.k == 'erase' ? 'break' : tool.k;
  blockBegin(q, k);
  if (bstroke && tool.k == 'break') bstroke.dig = 1;
}
canvas.addEventListener(
  'wheel',
  e => {
    e.preventDefault();
    zoom(Math.exp(clamp(e.deltaY, -90, 90) * (e.ctrlKey ? 0.009 : 0.0017)));
    brisk = 0.12;
  },
  { passive: false }
);

/* ===== The big buttons ===== */
function setGo(v) {
  running = v;
  const b = $('#go');
  b.innerHTML = icon(v ? 'stop' : 'go');
  b.append(el('span', { textContent: v ? 'Stop' : 'Go' }));
  b.style.setProperty('--c', v ? '#2ea043' : '#ffb000');
  b.setAttribute('aria-label', v ? 'Stop the trains' : 'Start the trains');
}
function setSpin(v) {
  spin = v;
  $('#spin').setAttribute('aria-pressed', v);
  if (v && mode == 'all') mode = 'free';
}
function nextView() {
  const m = mode == 'follow' ? 'cab' : mode == 'all' || mode == 'free' ? 'follow' : 'all';
  if (m != 'all' && !trains.some(t => t.path.length)) return say('Put a train on the track first.');
  setSpin(false);
  hideCard();
  if (tool.k != 'look') useTool({ k: 'look' });
  if (m == 'follow') {
    followTrain(null, 34);
    say('Following ' + nameOfTrain(hero) + '. Press again to sit in the engine.');
  } else if (m == 'cab') startRide('cab');
  else {
    wholeSet();
    say('Whole board');
  }
}
function boostAll() {
  if (!running) setGo(true);
  trains.forEach(t => {
    t.boost = 3.6;
    t.slow = 0;
    t.wait = 0;
  });
  coasters.forEach(c => {
    c.push = 1.2;
    c.wait = 0;
  });
  sfx.whoosh();
  trains.forEach(t => {
    if (t.path.length) {
      const p = t.cars[0].g.position;
      burst(p.x, 2, p.z, 8, 6, 4);
    }
  });
}
function hornAll() {
  const l = trains.filter(t => t.path.length);
  l.forEach((t, i) => setTimeout(() => t.toot(), i * 420));
}
function setLock(v) {
  document.body.classList.toggle('locked', v);
  $('#lock').setAttribute('aria-pressed', v);
  $('#lock').innerHTML = icon(v ? 'shutlock' : 'open');
  $('#lock').setAttribute('aria-label', v ? 'Kids lock is on. Hold for two seconds to open it' : 'Kids lock');
  if (v) {
    if (tab) openTab(tab);
    useTool({ k: 'look' });
    say('Kids lock is on. Building is hidden. Hold the lock for 2 seconds to open it.', 4200);
  }
  insets();
}
let autoT = 0;
setInterval(() => {
  if (!auto || document.hidden) return;
  autoT -= 1;
  if (autoT > 0) return;
  autoT = 14;
  if (goalNight == 0) setNight(0.5);
  else if (goalNight == 0.5) setNight(1);
  else {
    setNight(0);
    const j = SEASONS.indexOf(base);
    setLand(SEASONS[(j + 1) % 5]);
  }
  marks();
}, 1000);
// room taken by the buttons, so that the board sits between them
function insets(now) {
  if (PH) return photoFrame();
  const r = s => $(s).getBoundingClientRect(),
    wide = vw > 760,
    d = document.body.classList.contains('locked') ? 0 : vh - r('#dock').top;
  inset.t = wide ? 56 : r('#head').bottom * 0.96;
  inset.b = d + 12;
  inset.l = wide ? 78 : 14;
  inset.r = wide ? 92 : 14;
  const hb = r('#head').bottom,
    tb = r('#top').bottom,
    end = vh - d - 14,
    S = document.documentElement.style,
    B = document.body.classList;
  S.setProperty('--dock', d + 'px');
  S.setProperty('--midl', (hb + end) / 2 + 'px');
  S.setProperty('--midr', (tb + end) / 2 + 'px');
  B.toggle('tight', end - hb < 235);
  B.toggle('tighter', end - tb < (wide ? 505 : 435));
  B.toggle('tiny', end - tb < 375);
  B.toggle('cramped', end - tb < 190);
  if (boss && !B.contains('bossbuild')) {
    const o = r('#orders'),
      low = r('#bossbtns'),
      side = vw > 760 || vh < 520;
    inset.t = r('#bossbar').bottom + 26;
    inset.r = side ? vw - o.left + 10 : 12;
    inset.l = vw > 760 ? 74 : 12;
    inset.b = side ? vh - low.top + 8 : vh - o.top + 10;
  }
  if (mode == 'all') wholeSet(now);
}

function wire() {
  $('#sound').innerHTML = icon('sound');
  $('#lock').innerHTML = icon('open');
  $('#share').innerHTML = icon('share');
  $('#camera').innerHTML = icon('camera');
  $('#spin').innerHTML = icon('spin');
  $('#zin').innerHTML = icon('plus');
  $('#zout').innerHTML = icon('minus');
  $('#shut').innerHTML = $('#closesets').innerHTML = icon('x');
  for (const [id, i] of [
    ['#boost', 'boost'],
    ['#horn', 'horn'],
    ['#light', 'moon'],
    ['#undo', 'undo'],
    ['#redo', 'redo'],
    ['[data-tool=look]', 'look'],
    ['[data-tool=paint]', 'paint'],
    ['[data-tool=erase]', 'erase']
  ])
    $(id).insertAdjacentHTML('afterbegin', icon(i));
  for (const [id, l] of [
    ['#undo', 'Undo'],
    ['#redo', 'Redo'],
    ['[data-tool=look]', 'Look around'],
    ['[data-tool=paint]', 'Paint'],
    ['[data-tool=erase]', 'Rub out'],
    ['#boost', 'Boost all trains'],
    ['#horn', 'Horn'],
    ['#light', 'Day or night']
  ])
    $(id).setAttribute('aria-label', l);
  setGo(running);
  TABS.forEach(t => {
    const cv = el('canvas', { width: 1, height: 1, attr: { 'aria-hidden': true } }),
      b = el(
        'button',
        { attr: { 'data-id': t.id, 'aria-expanded': false, style: `--c:${t.c};--t:${t.t || '#fff'}` } },
        cv,
        el('span', { textContent: t.n })
      );
    b.onclick = () => {
      sfx.start();
      sfx.click();
      openTab(t.id);
    };
    $('#tabs').append(b);
    const q = {
      tracks: { tool: 'track' },
      blocks: { do: 'range', key: 'mrange' },
      scenery: { o: 'house' },
      coaster: { tool: 'loop' },
      sea: { g: 4 },
      people: { o: 'walkers1' },
      lights: { l: 'lamp' },
      seasons: { land: 'autumn' },
      addons: { o: 'rocketpad' }
    }[t.id];
    if (t.id == 'trains') trainPicture(cv, newTrain('toot'), 'Ttoot');
    else if (t.id == 'people')
      part(
        cv,
        'folk',
        () =>
          sample((k, a) => {
            person(k, -0.55, 0, 0, 'orange', { ...a, r: () => 0.6, pick: v => v[0] }, 1, 0.5);
            person(k, 0.55, 0, 0.1, 'teal', { ...a, r: () => 0.4, pick: v => v[2] }, 1, 0.5);
          }),
        { el: 0.2 }
      );
    else if (t.id == 'lights')
      part(
        cv,
        'bulb',
        () =>
          sample(k => {
            k.on('b', () => k.blob(1, 1.05, 1, 0, 1.9, 0, '#fff0a8', { n: 18 }));
            k.lathe(
              [
                [0.5, 0.1],
                [0.62, 0.3],
                [0.62, 0.95],
                [0.5, 1.05]
              ],
              'steel',
              16
            );
            k.lathe(
              [
                [0.3, -0.1],
                [0.5, 0.1]
              ],
              INK,
              14
            );
          }),
        { el: 0.1 }
      );
    else if (t.id == 'addons')
      part(
        cv,
        'rkt',
        () =>
          sample(k => {
            k.at(
              0,
              0,
              0,
              () => {
                k.lathe(
                  [
                    [0.55, 0],
                    [1, 0.6],
                    [1.05, 2],
                    [0.6, 3.5],
                    [0, 4.3]
                  ],
                  'white',
                  18,
                  1
                );
                k.lathe(
                  [
                    [0.63, 3.45],
                    [0.4, 3.95],
                    [0, 4.4]
                  ],
                  'red',
                  16,
                  1
                );
                for (let i = 0; i < 3; i++)
                  k.at(
                    0,
                    0.1,
                    0,
                    () =>
                      k.ext(
                        [
                          [0.8, 0.1],
                          [1.9, -0.6],
                          [1.9, 0.4],
                          [1, 1.7]
                        ],
                        0.22,
                        0,
                        0,
                        0,
                        'red'
                      ),
                    i * 2.1 + 0.3
                  );
                k.ball(0.42, 0.5, 2.2, 0.85, 'sky', 12);
                k.at(0, 0.1, 0, () =>
                  k.lathe(
                    [
                      [0, -1.6],
                      [0.5, -0.4],
                      [0.45, 0]
                    ],
                    'yellow',
                    12,
                    1
                  )
                );
              },
              0,
              0,
              -0.45
            );
          }),
        { el: 0.15 }
      );
    else part(cv, keyOf(q), partPicture(q), q.tool == 'track' ? { el: 0.8 } : SHOTS[q.tool] || {});
  });
  document.querySelectorAll('[data-tool]').forEach(
    b =>
      (b.onclick = () => {
        sfx.start();
        sfx.click();
        useTool({ k: b.dataset.tool });
      })
  );
  $('#undo').onclick = () => step(hist, future);
  $('#redo').onclick = () => step(future, hist);
  $('#shut').onclick = () => {
    sfx.click();
    openTab(tab);
  };
  $('#go').onclick = () => {
    sfx.start();
    sfx.click();
    setGo(!running);
  };
  $('#boost').onclick = () => {
    sfx.start();
    boostAll();
  };
  $('#horn').onclick = () => {
    sfx.start();
    hornAll();
  };
  const lightLabel = () => {
    const n = goalNight > 0.6 ? 0 : goalNight > 0.3 ? 2 : 1;
    $('#light').innerHTML = icon(['sun', 'dusk', 'moon'][n]);
    $('#light').append(el('span', { textContent: ['Day', 'Evening', 'Night'][n] }));
    $('#light').style.setProperty('--c', ['#c27800', '#c4472a', '#4a3fc0'][n]);
  };
  $('#light').onclick = () => {
    sfx.start();
    sfx.click();
    setNight(goalNight > 0.6 ? 0 : goalNight > 0.3 ? 1 : 0.5);
    changed();
    marks();
  };
  wire.label = lightLabel;
  lightLabel();
  $('#sound').onclick = () => {
    sfx.on = !sfx.on;
    sfx.start();
    if (sfx.ac && !sfx.on) sfx.out.gain.value = 0;
    else if (sfx.ac) sfx.out.gain.value = 0.5;
    $('#sound').innerHTML = icon(sfx.on ? 'sound' : 'mute');
    $('#sound').setAttribute('aria-pressed', sfx.on);
    sfx.bell();
  };
  $('#camera').onclick = () => {
    sfx.start();
    sfx.click();
    nextView();
  };
  $('#spin').onclick = () => {
    sfx.start();
    setSpin(!spin);
  };
  for (const [id, f] of [
    ['#zin', 0.72],
    ['#zout', 1.39]
  ])
    $(id).onclick = () => {
      sfx.start();
      zoom(f);
      brisk = 0;
    };
  $('#share').onclick = async () => {
    sfx.start();
    sfx.click();
    const url = location.href.split('#')[0];
    try {
      if (navigator.share && matchMedia('(pointer:coarse)').matches) await navigator.share({ title: 'Brick train set', url });
      else {
        await navigator.clipboard.writeText(url);
        say('Link copied. Send it to a friend.');
      }
    } catch (e) {
      if (e.name != 'AbortError') say(url, 6000);
    }
  };
  // kids lock: one tap closes it, holding it for two seconds opens it
  const L = $('#lock'),
    locked = () => document.body.classList.contains('locked');
  let down = 0,
    timer = 0,
    fresh = false;
  const unlock = () => {
    clearTimeout(timer);
    down = 0;
    if (!locked()) return;
    fresh = true;
    setLock(false);
    say('Kids lock is off.');
  };
  L.onpointerdown = e => {
    fresh = false;
    if (locked()) {
      down = e.timeStamp;
      timer = setTimeout(unlock, 1900);
    }
  };
  L.onpointerup = e => {
    clearTimeout(timer);
    if (down && e.timeStamp - down > 1800) unlock();
    down = 0;
  };
  L.onpointerleave = () => {
    clearTimeout(timer);
    down = 0;
  };
  L.oncontextmenu = e => e.preventDefault();
  L.onclick = () => {
    if (fresh) {
      fresh = false;
      return;
    }
    if (!locked()) setLock(true);
    else say('Hold the lock for 2 seconds to open it.');
  };
  const I = $('#items'),
    arrows = () => {
      const more = I.scrollWidth - I.clientWidth;
      $('#prev').hidden = more < 8 || I.scrollLeft < 8;
      $('#next').hidden = more < 8 || I.scrollLeft > more - 8;
    };
  I.addEventListener(
    'wheel',
    e => {
      if (abs(e.deltaY) > abs(e.deltaX)) {
        e.preventDefault();
        I.scrollLeft += e.deltaY;
      }
    },
    { passive: false }
  );
  I.addEventListener('scroll', arrows, { passive: true });
  new MutationObserver(arrows).observe(I, { childList: true });
  new ResizeObserver(arrows).observe(I);
  $('#prev').innerHTML = $('#next').innerHTML = icon('back');
  $('#prev').onclick = () => I.scrollBy({ left: -I.clientWidth * 0.8, behavior: CALM ? 'auto' : 'smooth' });
  $('#next').onclick = () => I.scrollBy({ left: I.clientWidth * 0.8, behavior: CALM ? 'auto' : 'smooth' });
  /* sets */
  const D = $('#sets'),
    done = () => {
      D.close();
      chosen = null;
      if (tab == 'trains') {
        $('#trayname').textContent = 'Trains';
        fillTray();
      }
      setLand(base, 1);
      wholeSet();
      wire.label();
      changed();
    };
  $('#opensets').onclick = () => {
    sfx.start();
    sfx.click();
    slots();
    $('#signtext').value = sign;
    sizes();
    D.showModal();
  };
  $('#closesets').onclick = () => D.close();
  D.onclick = e => {
    if (e.target == D) D.close();
  };
  const PIC = {
      boss: { o: 'market' },
      world: { g: 3 },
      wonders: { o: 'taj' },
      atlantis: { o: 'seapark' },
      metro: { o: 'tower' },
      safari: { o: 'jungle' },
      valley: { land: 'summer' },
      snow: { o: 'xmas' },
      desert: { land: 'desert' },
      candy: { land: 'candy' }
    },
    TINT = { boss: '#ffc36b', atlantis: '#5cc4f5', wonders: '#ffb27a', metro: '#c3cbe0', safari: '#8fd96c' },
    open1 = (n, f) => {
      keep();
      f();
      done();
      sfx.magic();
      say(n + '. Undo brings the old one back.');
    };
  [
    ...Object.keys(SETS).map(k => [SETS[k].n, TINT[k] || BASES[SETS[k].base].sky[0], () => openSet(k), PIC[k]]),
    ['Empty board', '#a9e08f', openEmpty, 0]
  ].forEach(([n, c, f, q]) => {
    const cv = el('canvas', { width: 1, height: 1 }),
      b = el('button', { attr: { style: `--c:${c}` } }, cv, el('span', { textContent: n }));
    if (q) part(cv, keyOf(q), partPicture(q), SHOTS[q.o] || {});
    else part(cv, 'plate', () => sample((k, a) => plate(k, a.c, a), { th: BASES.summer }), { el: 0.7 });
    b.onclick = () => open1(n, f);
    $('#setgrid').append(b);
  });
  // the surprise: tick what it should have
  const wish = { ...WISH, ...(store.get('wish') || {}) },
    WN = {
      sea: 'Underwater city and tunnels',
      city: 'Big city',
      hill: 'Mountains',
      coaster: 'Roller coaster',
      river: 'River',
      wild: 'Wild animals'
    },
    wishes = () => {
      $('#wish').replaceChildren(
        ...Object.keys(WN).map(k => {
          const b = el('button', { className: 'pick', attr: { 'aria-pressed': !!wish[k] }, innerHTML: icon('tick') });
          b.append(el('span', { textContent: WN[k] }));
          b.onclick = () => {
            wish[k] = wish[k] ? 0 : 1;
            store.set('wish', wish);
            sfx.start();
            sfx.click();
            wishes();
          };
          return b;
        })
      );
      $('#crew').replaceChildren(
        ...[1, 3, 5, 8].map(n => {
          const b = el('button', { textContent: n + (n > 1 ? ' trains' : ' train'), attr: { 'aria-pressed': wish.trains == n } });
          b.onclick = () => {
            wish.trains = n;
            store.set('wish', wish);
            sfx.click();
            wishes();
          };
          return b;
        })
      );
    };
  wishes();
  $('#surprise').insertAdjacentHTML('afterbegin', icon('dice'));
  $('#surprise').onclick = () => {
    sfx.start();
    open1('Surprise', () => openRandom(wish));
  };
  $('#signtext').oninput = e => {
    sign = e.target.value.slice(0, 22);
    frame();
    changed();
  };
  function sizes() {
    $('#sizes').replaceChildren(
      ...[
        ['Small', 11, 8],
        ['Medium', 14, 10],
        ['Big', 20, 14],
        ['Huge', 26, 18],
        ['Giant', 34, 24]
      ].map(([n, w, h]) => {
        const b = el('button', { textContent: n, attr: { 'aria-pressed': w == W && h == H } });
        b.onclick = () => {
          if (w == W && h == H) return;
          keep();
          resize(w, h);
          resizeView();
          wholeSet();
          sizes();
          changed();
        };
        return b;
      })
    );
  }
  function slots() {
    $('#slots').replaceChildren(
      ...[1, 2, 3].map(n => {
        const s = store.get('slot' + n),
          box = el('div', { className: 'slot' }),
          row = el('div');
        if (s && s.pic && /^data:image\/jpeg;base64,[\w+/=]+$/.test(s.pic)) box.append(el('img', { src: s.pic, alt: 'Saved set ' + n }));
        else box.append(el('span', { className: 'no', textContent: 'Empty' }));
        if (s) {
          const o = el('button', { textContent: 'Open' });
          o.onclick = () => {
            keep();
            if (unpack(s.set, 1)) {
              done();
              say('Opened your saved set');
            }
          };
          row.append(o);
        }
        const v = el('button', { textContent: 'Save here' });
        v.onclick = () => {
          if (store.set('slot' + n, { set: pack(), pic: snapshot() })) {
            say('Saved in this browser');
            slots();
          } else say('This browser does not allow saving here. Copy your code instead.');
        };
        row.append(v);
        box.append(row);
        return box;
      })
    );
    const old = store.get('old'),
      O = $('#oldset');
    O.hidden = !old;
    if (old)
      O.onclick = () => {
        keep();
        if (unpack(old, 1)) {
          done();
          say('Opened the set you had before');
        }
      };
  }
  $('#copy').onclick = async () => {
    const s = 'TRAIN' + btoa(unescape(encodeURIComponent(JSON.stringify(pack()))));
    try {
      await navigator.clipboard.writeText(s);
      say('Code copied');
    } catch (e) {
      $('#code').value = s;
      $('#code').select();
      say('Copy the code from the box');
    }
  };
  $('#opencode').onclick = () => {
    let s = null;
    try {
      s = JSON.parse(
        decodeURIComponent(
          escape(
            atob(
              $('#code')
                .value.trim()
                .replace(/^TRAIN/, '')
            )
          )
        )
      );
    } catch (e) {}
    if (sound_(s)) {
      keep();
      unpack(s, 1);
      $('#code').value = '';
      resizeView();
      done();
      say("Opened your friend's set");
    } else say('That code does not work. Copy all of it and try again.');
  };
  addEventListener('resize', () => {
    resizeView();
    insets();
  });
  new ResizeObserver(() => insets()).observe($('#dock'));
  new ResizeObserver(() => {
    const h = $('#info').offsetHeight;
    if (h) document.body.style.setProperty('--panel', h + 'px');
  }).observe($('#info'));
  document.addEventListener('visibilitychange', () => {
    last = performance.now();
    if (sfx.ac) document.hidden ? sfx.ac.suspend() : sfx.on && sfx.ac.resume().catch(() => {});
  });
  /* riding */
  $('#ridebtn').insertAdjacentHTML('afterbegin', icon('seat'));
  const Q = $('#rides');
  $('#ridebtn').onclick = () => {
    sfx.start();
    sfx.click();
    hideCard();
    Q.showModal();
  };
  $('#closerides').innerHTML = icon('x');
  $('#closerides').onclick = () => Q.close();
  Q.onclick = e => {
    if (e.target == Q) Q.close();
  };
  const RIDE = [
    ['cab', 'Drive the engine', 'You hold the lever', '#2ea043'],
    ['seat', 'Sit in a coach', 'Look out of the window', '#1f6fe5'],
    ['coaster', 'Roller coaster', 'Loops and big drops', '#8b4fd8'],
    ['scuba', 'Dive in the sea', 'Visit the underwater city', '#067ca8'],
    ['walk', 'Walk around', 'See it from the ground', '#d9560b'],
    ['fly', 'Fly a drone', 'FPV over the board', '#d6377f']
  ];
  RIDE.forEach(([k, n, d, c]) => {
    const cv = el('canvas', { width: 1, height: 1 }),
      b = el('button', { attr: { style: '--c:' + c } }, cv, el('b', { textContent: n }), el('span', { textContent: d }));
    part(cv, 'R' + k, RIDEPIC[k], RIDEPIC[k].o);
    b.onclick = () => {
      Q.close();
      sfx.click();
      startRide(k);
    };
    $('#ridegrid').append(b);
  });
  $('#gamesbtn').insertAdjacentHTML('afterbegin', icon('game'));
  const Y1 = $('#games');
  $('#gamesbtn').onclick = () => {
    sfx.start();
    sfx.click();
    hideCard();
    openGames();
  };
  $('#closegames').innerHTML = icon('x');
  $('#closegames').onclick = () => Y1.close();
  Y1.onclick = e => {
    if (e.target == Y1) Y1.close();
  };
  /* the studio */
  {
    $('#cinebtn').innerHTML = icon('film');
    $('#cinebtn').onclick = () => {
      sfx.start();
      sfx.click();
      photoOpen();
    };
    $('#cineoff').innerHTML = icon('x');
    $('#cineoff').onclick = () => {
      sfx.click();
      photoClose();
    };
    for (const b of document.querySelectorAll('#cinetabs button'))
      b.onclick = () => {
        sfx.start();
        sfx.click();
        PH.tab = b.dataset.c;
        photoPanel();
        photoFrame();
      };
    $('#snap').onclick = photoShoot;
    $('#filmgo').insertAdjacentHTML('afterbegin', icon('go'));
    $('#filmrec').insertAdjacentHTML('afterbegin', icon('film'));
    $('#filmgo').onclick = () => filmStart();
    $('#filmrec').onclick = () => filmStart(1);
    $('#moviestop').onclick = () => {
      if (ride && ride.k == 'movie') GAMES.movie.over(ride, 1);
    };
    $('#closeshow').innerHTML = icon('x');
    const D4 = $('#cineshow');
    $('#closeshow').onclick = () => D4.close();
    D4.onclick = e => {
      if (e.target == D4) D4.close();
    };
    D4.addEventListener('close', () => $('#showpic').replaceChildren());
    $('#keepit').onclick = keepIt;
    new ResizeObserver(() => PH && photoFrame()).observe($('#cinepanel'));
  }
  /* Railway Boss */
  {
    const D3 = $('#bossask');
    $('#closeboss').innerHTML = icon('x');
    $('#closeboss').onclick = () => D3.close();
    D3.onclick = e => {
      if (e.target == D3) D3.close();
    };
    $('#bossup').onclick = () => {
      sfx.start();
      sfx.click();
      const U1 = $('#upg');
      U1.hidden = !U1.hidden;
      hideCard();
      if (!U1.hidden) bossShop();
    };
    $('#bossoff').onclick = () => {
      sfx.click();
      bossEnd();
    };
    $('#bossbld').onclick = () => {
      sfx.start();
      sfx.click();
      hideCard();
      $('#upg').hidden = true;
      const on = document.body.classList.toggle('bossbuild');
      $('#bossbld').textContent = on ? 'Back to work' : 'Build';
      if (!on) {
        if (tab) openTab(tab);
        useTool({ k: 'look' });
      } else say('Build more tracks and stations. The trains keep on working.', 3800);
      insets();
    };
  }
  PLAYS.forEach(([title, L], i) => {
    const h = el('h3', { textContent: title, id: 'sec' + i }),
      grid = el('div', { className: 'tiles' }),
      jump = el('button', {
        className: 'chip',
        textContent: title,
        attr: { style: '--c:' + ['#c2410c', '#1c7a3f', '#3a3f9a', '#8b4fd8'][i] }
      });
    jump.onclick = () => {
      sfx.click();
      h.scrollIntoView({ behavior: CALM ? 'auto' : 'smooth', block: 'start' });
    };
    $('#gamejump').append(jump);
    $('#gamegrid').append(h, grid);
    L.forEach(([k, n, d, c, go]) => {
      const cv = el('canvas', { width: 1, height: 1 }),
        b = el(
          'button',
          { attr: { style: '--c:' + c, 'data-g': k } },
          cv,
          el('b', { textContent: n }),
          el('span', { textContent: d }),
          el('em')
        );
      b.pic = () => {
        if (PLAYPIC[k]) return part(cv, 'Y' + k, PLAYPIC[k][0], PLAYPIC[k][1]);
        if (cv.width > 1) return;
        const m = new Image();
        m.onload = () => {
          cv.width = 360;
          cv.height = 220;
          const s = max(360 / m.width, 220 / m.height);
          cv.getContext('2d').drawImage(m, -60, (220 - m.height * s) / 2, m.width * s, m.height * s);
        };
        m.src = PIC5.n0;
      };
      b.onclick = () => {
        Y1.close();
        sfx.click();
        go ? go() : startRide(k);
      };
      grid.append(b);
    });
  });
  {
    const T = () => (ride && ride.k == 'title' ? ride : null),
      off = f => () => {
        if (!T()) return;
        sfx.start();
        sfx.click();
        leaveRide();
        f();
      };
    $('#playbig').onclick = () => {
      const r = T();
      if (r) GAMES.title.play(r);
    };
    $('#opgames').onclick = off(openGames);
    $('#opboss').onclick = off(() => bossAsk());
    $('#opfilm').onclick = off(() => photoOpen());
    $('#opcity').onclick = off(() => startRide('nagar'));
    const pic5 = (q, n, at) => Object.assign(q.style, { backgroundImage: `url(${PIC5[n]})`, backgroundPosition: at });
    document.querySelectorAll('.oppics i').forEach((q, i) => pic5(q, 'n' + i, ['94% 55%', '38% 45%', '22% 62%', '32% 50%'][i]));
    document.querySelectorAll('#oprow i').forEach((q, i) =>
      pic5(
        q,
        ...[
          ['set', '50% 30%'],
          ['boss', '60% 46%'],
          ['games', '50% 60%'],
          ['film', '50% 58%']
        ][i]
      )
    );
    addEventListener('pointermove', e => {
      const r = T();
      if (r && e.pointerType != 'touch') {
        r.mx = (e.clientX / vw) * 2 - 1;
        r.my = (e.clientY / vh) * 2 - 1;
      }
    });
  }
  $('#leave').insertAdjacentHTML('afterbegin', icon('back'));
  $('#leave').onclick = () => {
    sfx.click();
    leaveRide();
  };
  for (const [k, i] of [
    ['auto', ''],
    ['up', 'up'],
    ['left', 'left2'],
    ['down', 'down'],
    ['right', 'right2']
  ]) {
    const b = el('button', { attr: { 'data-k': k, 'aria-label': k == 'auto' ? 'Auto: drives by itself' : k } });
    b.innerHTML = (i ? icon(i) : '<b>AUTO</b>') + '<span></span>';
    if (k == 'auto') b.lastChild.textContent = 'by itself';
    b.onpointerdown = e => {
      e.preventDefault();
      sfx.start();
      try {
        b.setPointerCapture(e.pointerId);
      } catch (x) {}
      if (ride) padPress(k);
    };
    b.onpointerup = b.onpointercancel = () => padLift(k);
    b.oncontextmenu = e => e.preventDefault();
    b.onclick = e => {
      if (e.detail == 0 && ride) {
        padPress(k);
        setTimeout(() => padLift(k), 180);
      }
    };
    $('#pad').append(b);
  }
  {
    const F = $('#fire'),
      on = v => {
        const G = ride && GAMES[ride.k];
        if (!G || !!held.fire == v) return;
        held.fire = v ? 1 : 0;
        F.classList.toggle('on', v);
        if (v && G.fireDown) G.fireDown(ride);
        if (!v && G.fireUp) G.fireUp(ride);
      };
    wire.fire = on;
    F.onpointerdown = e => {
      e.preventDefault();
      sfx.start();
      try {
        F.setPointerCapture(e.pointerId);
      } catch (x) {}
      on(true);
    };
    F.onpointerup = F.onpointercancel = () => on(false);
    F.oncontextmenu = e => e.preventDefault();
    F.onclick = e => {
      if (e.detail == 0) {
        on(true);
        setTimeout(() => on(false), 160);
      }
    };
  }
  const V = $('#lever'),
    pull = e => {
      const r = V.getBoundingClientRect();
      setLever(round((1 - clamp((e.clientY - r.top - 26) / (r.height - 52), 0, 1)) * 5) - 1);
    };
  V.onpointerdown = e => {
    e.preventDefault();
    sfx.start();
    V.setPointerCapture(e.pointerId);
    V.drag = 1;
    pull(e);
  };
  V.onpointermove = e => {
    if (V.drag) pull(e);
  };
  V.onpointerup = V.onpointercancel = () => (V.drag = 0);
  V.onkeydown = e => {
    const k = e.key;
    if (k == 'ArrowUp' || k == 'ArrowDown') {
      e.preventDefault();
      e.stopPropagation();
      setLever(notch() + (k == 'ArrowUp' ? 1 : -1));
    }
  };
  const T = $('#stick'),
    push = e => {
      const r = T.getBoundingClientRect(),
        m = r.width / 2;
      let x = (e.clientX - r.left - m) / (m * 0.72),
        y = (e.clientY - r.top - m) / (m * 0.72);
      const l = hypot(x, y);
      if (l > 1) {
        x /= l;
        y /= l;
      }
      stick.x = abs(x) < 0.14 ? 0 : x;
      stick.y = abs(y) < 0.14 ? 0 : y;
      T.firstElementChild.style.translate = `${x * m * 0.55}px ${y * m * 0.55}px`;
    },
    rest = () => {
      T.drag = 0;
      stick.x = stick.y = 0;
      T.firstElementChild.style.translate = '';
    };
  T.onpointerdown = e => {
    e.preventDefault();
    sfx.start();
    T.setPointerCapture(e.pointerId);
    T.drag = 1;
    push(e);
  };
  T.onpointermove = e => {
    if (T.drag) push(e);
  };
  T.onpointerup = T.onpointercancel = rest;
  for (const [id, k, i] of [
    ['#rise', 'rise', 'up'],
    ['#sink', 'sink', 'down']
  ]) {
    const b = $(id);
    b.innerHTML = icon(i);
    b.onpointerdown = e => {
      e.preventDefault();
      b.setPointerCapture(e.pointerId);
      held[k] = 1;
    };
    b.onpointerup = b.onpointercancel = () => (held[k] = 0);
    b.oncontextmenu = e => e.preventDefault();
  }
  const HOLD = {
    w: 'up',
    arrowup: 'up',
    s: 'down',
    arrowdown: 'down',
    arrowleft: 'left',
    arrowright: 'right',
    a: 'sideL',
    d: 'sideR',
    e: 'rise',
    pageup: 'rise',
    q: 'sink',
    pagedown: 'sink',
    shift: 'fast'
  };
  addEventListener('keyup', e => {
    const q = HOLD[e.key.toLowerCase()];
    if (q) held[q] = 0;
  });
  addEventListener('blur', () => {
    for (const q in held) held[q] = 0;
  });
  const PADKEY = {
    arrowup: 'up',
    w: 'up',
    arrowdown: 'down',
    s: 'down',
    arrowleft: 'left',
    a: 'left',
    arrowright: 'right',
    d: 'right',
    enter: 'auto'
  };
  addEventListener('keyup', e => {
    const k = e.key.toLowerCase();
    if (PADKEY[k]) padLift(PADKEY[k]);
    if (k == ' ' || k == 'enter') {
      held.rise = 0;
      wire.fire(false);
    }
  });
  const rideKey = (e, k) => {
    if (k == 'escape') {
      ride.k == 'movie' ? GAMES.movie.over(ride, 1) : leaveRide();
      return true;
    }
    if (k == 'n' && !ride.scene) {
      $('#light').click();
      return true;
    }
    const G = GAMES[ride.k],
      pad = padKind();
    if (ride.done) return false;
    if (pad && PADKEY[k] && !(G && k == 'enter' && G.pad[4] === 0)) {
      padPress(PADKEY[k], e.repeat);
      return true;
    }
    if (G) {
      if (G.keys && G.keys(ride, k)) return true;
      if (k == ' ' || k == 'enter') {
        if (G.fire && !$('#fire').hidden) {
          if (!e.repeat) wire.fire(true);
        } else held.rise = 1;
        return true;
      }
      if (HOLD[k]) {
        held[HOLD[k]] = 1;
        return true;
      }
      return false;
    }
    if (ride.k == 'cab') {
      if (k == ' ') {
        setLever(0);
        return true;
      }
      if (k == 'h') {
        ride.t.toot();
        return true;
      }
      if (k == 'l') {
        $('#acts [data-a=lamp]').click();
        return true;
      }
      if (k == 't') {
        setLaying(!ride.t.man.lay);
        return true;
      }
      if (k == 'c') {
        startRide('seat', { t: ride.t });
        return true;
      }
      return false;
    }
    if (ride.t) {
      if (k == 'c') startRide('cab', { t: ride.t });
      else if (k == 'h' || k == ' ') ride.t.toot();
      else if (k == 'arrowleft') turned.gy += 0.35;
      else if (k == 'arrowright') turned.gy -= 0.35;
      else return false;
      return true;
    }
    if (ride.c) {
      if (k == ' ') setLever(4);
      else if (k == 'p') ridePhoto();
      else if (k == 'c') ACTS.cseat[2]();
      else return false;
      return true;
    }
    if (k == ' ') {
      if (ride.k == 'walk') ACTS.jump[2]();
      else held.rise = 1;
      return true;
    }
    if (HOLD[k]) {
      held[HOLD[k]] = 1;
      return true;
    }
    return false;
  };
  addEventListener('keydown', e => {
    if (D.open || Q.open || Y1.open || $('#bossask').open || $('#cineshow').open || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (PH && !e.ctrlKey && !e.metaKey) {
      const k = e.key.toLowerCase();
      if (k == 'escape') return photoClose();
      if ((k == ' ' || k == 'enter') && e.target.tagName != 'BUTTON') {
        e.preventDefault();
        return PH.tab == 'photo' ? photoShoot() : filmStart();
      }
      if (/^[rgcvbhpu]$/.test(k)) return;
    }
    if (ride) {
      if (e.ctrlKey || e.metaKey || e.altKey || (e.target.tagName == 'BUTTON' && (e.key == ' ' || e.key == 'Enter'))) return;
      if (rideKey(e, e.key.toLowerCase())) e.preventDefault();
      return;
    }
    const k = e.key.toLowerCase(),
      K = {
        r: () => $('#ridebtn').click(),
        g: () => $('#gamesbtn').click(),
        ' ': () => setGo(!running),
        h: hornAll,
        b: boostAll,
        n: () => $('#light').click(),
        c: nextView,
        v: nextView,
        '+': () => zoom(0.8),
        '=': () => zoom(0.8),
        '-': () => zoom(1.25),
        u: () => boss && $('#bossup').click(),
        p: () => photoOpen(),
        escape: () =>
          boss && !document.body.classList.contains('bossbuild')
            ? $('#bossoff').click()
            : tool.k != 'look'
              ? useTool({ k: 'look' })
              : tab && openTab(tab)
      };
    if ((e.ctrlKey || e.metaKey) && k == 'z') {
      e.preventDefault();
      return e.shiftKey ? step(future, hist) : step(hist, future);
    }
    if ((e.ctrlKey || e.metaKey) && k == 'y') {
      e.preventDefault();
      return step(future, hist);
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.tagName == 'BUTTON' && (k == ' ' || k == 'enter')) return;
    if (/^arrow/.test(k)) {
      e.preventDefault();
      const d = { arrowup: 0, arrowright: 1, arrowdown: 2, arrowleft: 3 }[k];
      if (tool.k != 'look') {
        const i = markAt >= 0 ? markAt : at(W >> 1, H >> 1),
          j = markAt < 0 ? i : nb(i, d);
        if (j >= 0) markAt = j;
      } else {
        free();
        if (d % 2) goal.az += d == 1 ? -0.16 : 0.16;
        else goal.el = clamp(goal.el + (d ? -0.09 : 0.09), 0.16, 1.5);
      }
    } else if (k == 'enter' && tool.k != 'look' && markAt >= 0) {
      const m = markAt;
      tapBuild(m, -99, -99);
      markAt = m;
    } else if (K[k]) {
      e.preventDefault();
      K[k]();
    }
  });
}
function snapshot() {
  try {
    paint3d();
    const c = el('canvas', { width: 320, height: 200 }),
      g = c.getContext('2d'),
      s = min(canvas.width / 320, canvas.height / 200);
    g.fillStyle = night > 0.5 ? '#2c2f86' : BASES[base].sky[1];
    g.fillRect(0, 0, 320, 200);
    g.drawImage(canvas, (canvas.width - 320 * s) / 2, (canvas.height - 200 * s) / 2, 320 * s, 200 * s, 0, 0, 320, 200);
    return c.toDataURL('image/jpeg', 0.72);
  } catch (e) {
    return '';
  }
}

/* ===== Open the box ===== */
const RIDEPIC = {
  cab: () =>
    sample((k, a) => {
      a.tr = { v: 6, joy: 0, fast: 0, turn: 0, id: 1, man: { lever: 2 } };
      cabin(k, a, 'red', { k: 'toot' });
    }),
  seat: () =>
    sample((k, a) => {
      a.tr = { v: 0, joy: 0, fast: 0, turn: 0, id: 1 };
      WAGONS.coach.make(k, 'sky', a);
      k.box(1.9, 0.36, 3.1, 0, 0.55, 0, INK, 0.07, 1);
      for (const z of [-0.95, 0.95])
        for (const s of [-1, 1])
          k.at(
            s * 0.84,
            WR,
            z,
            () =>
              k.lathe(
                [
                  [WR, 0],
                  [WR, 0.16],
                  [0, 0.2]
                ],
                '#3d414f',
                14
              ),
            0,
            0,
            (-s * PI) / 2
          );
    }),
  coaster: () =>
    sample(k => {
      CARS.dragon.make(k, 0, 2);
      riders(k, 0);
    }),
  scuba: () =>
    sample((k, a) => {
      SWIM.diver.make(k, a);
      k.at(0, -1.6, 0.4, () => coralAt(k, a, 1.1, 0, 0, 0.9, 'hot'));
      for (const [x, y, z, c] of [
        [-1.1, 0.6, 1.4, 'yellow'],
        [1.2, 0.9, 0.2, 'orange']
      ])
        k.at(x, y, z, () => {
          k.blob(0.15, 0.27, 0.44, 0, 0, 0, c, { n: 10, m: 7 });
          k.at(
            0,
            0,
            -0.4,
            () =>
              k.ext(
                [
                  [0, 0],
                  [-0.32, 0.28],
                  [-0.32, -0.28]
                ],
                0.07,
                0,
                0,
                0,
                c
              ),
            PI / 2
          );
        });
    }),
  walk: () =>
    sample((k, a) => {
      person(k, -0.5, 0, 0, 'orange', { ...a, r: () => 0.6, pick: v => v[0] }, 1, 0.4);
      person(k, 0.5, 0, -0.2, 'teal', { ...a, r: () => 0.4, pick: v => v[2] }, 1, 0.4);
      k.box(3, 0.3, 2.4, 0, -0.3, 0, '#5cb846', 0.06);
      k.studs(3, 2, 0, 0, 0.6, '#5cb846');
    }),
  fly: () =>
    sample(k => {
      k.box(1.1, 0.4, 1.6, 0, 0, 0, INK, 0.12, 1);
      k.box(0.7, 0.2, 0.8, 0, 0.4, 0, 'hot', 0.08);
      k.at(0, 0.1, 0.85, () => k.tube(0.24, 0.2, 0, 0, 0, 'sky', { n: 14 }));
      for (const x of [-1, 1])
        for (const z of [-1, 1]) {
          k.rod([x * 0.4, 0.2, z * 0.5], [x * 1.4, 0.3, z * 1.4], 0.09, INK, 6);
          k.cyl(0.16, 0.3, x * 1.4, 0.2, z * 1.4, 'hot', { n: 10 });
          k.cyl(0.85, 0.05, x * 1.4, 0.56, z * 1.4, '#cfd6e0', { n: 22, b: 0.01 });
        }
    })
};
RIDEPIC.cab.o = { az: 2.5, el: 0.22, zoom: 0.8 };
RIDEPIC.seat.o = { az: 0.85, el: 0.25 };
RIDEPIC.coaster.o = { az: 0.7, el: 0.25 };
RIDEPIC.scuba.o = { az: 1.1, el: 0.2, zoom: 0.72 };
RIDEPIC.walk.o = { el: 0.22 };
RIDEPIC.fly.o = { az: 0.6, el: 0.5, zoom: 0.84 };
// the games: key, name, what it is, colour, and what to do when it is not a kind of ride by itself
const PLAYS = [
    [
      'Adventure',
      [
        ['nagar', 'Neon Nagar', 'Giant open world: drive, fly, dive, build', '#c2185b'],
        ['boss', 'Railway Boss', 'Fetch goods, earn coins, buy trains', '#b3261e', () => bossAsk()],
        ['cine', 'Photo and film', 'Make pictures and videos of your world', '#1f3f8f', () => photoOpen()],
        ['hero', 'Open city', 'Any car, eight missions', '#c2410c'],
        ['pirate', 'Pirates', 'Ghost ships and a treasure', '#1b5f9e'],
        ['ghost', 'Ghost train', 'A little scary', '#4a2f7a'],
        ['climb', 'Climbing', 'Up a cliff of bricks', '#5d6a7a'],
        ['jump', 'Sky jump', 'Rings, parachute, target', '#1f6fe5'],
        ['scuba', 'Scuba diving', 'Pearls, treasure, photos', '#067ca8'],
        ['sub', 'Submarine', 'Treasure of the deep', '#5b3fb0'],
        ['plane', 'Fly a plane', 'Twelve rings in the sky', '#d9560b'],
        ['hunt', 'Hunting', 'Bow, arrows, wild animals', '#8a5a22'],
        ['fishing', 'Fishing', 'Cast, hook, reel it in', '#0f8f95']
      ]
    ],
    [
      'Sports',
      [
        ['cricket', 'Cricket', 'Two overs, hit sixes', '#1c7a3f'],
        ['football', 'Football', 'Shoot, then keep goal', '#2563c9'],
        ['kabaddi', 'Kabaddi', 'Touch them and run home', '#b8441a'],
        ['race', 'Car race', 'Three laps, five rivals', '#c21f3a'],
        ['hoops', 'Basketball', 'Sixty seconds of hoops', '#c65a12'],
        ['bowl', 'Bowling', 'Five frames, real pins', '#6b3fb8'],
        ['golf', 'Mini golf', 'Seven brick courses', '#2f8f3a'],
        ['ttennis', 'Table tennis', 'First to seven', '#1f6f8f'],
        ['hurdles', 'Hurdles', 'Run and jump', '#c4472a'],
        ['ski', 'Skiing', 'Gates, jumps, trees', '#2a7fc4']
      ]
    ],
    [
      'Farm, machines',
      [
        ['farm', 'My farm', 'Sow, harvest, feed, tractor', '#4a8a1f'],
        ['crane', 'Harbour crane', 'Load the train', '#c26a0a'],
        ['rocket', 'Moon rocket', 'Start, stages, landing', '#3a3f9a'],
        ['express', 'People express', 'Station to station in time', '#23893f', () => startRide('cab', { job: 1 })],
        ['car', 'Drive a jeep', 'Stars, hills, race track', '#b5302a'],
        ['tank', 'My aquarium', 'Feed and merge fish', '#2b45b8']
      ]
    ],
    [
      'Build',
      [
        ['build', 'Walk and build', 'Bricks in your own hands', '#a3441f'],
        ['free', 'Free coaster', 'Up, down, upside down', '#7a45c9'],
        ['lay', 'Lay your own track', 'Drive anywhere you like', '#a3441f', () => startRide('cab', { lay: 1 })],
        ['merge', 'Merge trains', 'Two the same make a better one', '#c2247a']
      ]
    ]
  ],
  PLAY = PLAYS.flatMap(q => q[1]);
const PLAYPIC = {
  cine: [
    () =>
      sample(k => {
        k.box(4.6, 3, 1.5, 0, 0, 0, '#2b3045', 0.2);
        k.box(4.7, 0.5, 1.6, 0, 1.9, 0, 'red', 0.08);
        k.box(1.7, 0.7, 1.2, 0, 3, 0, '#2b3045', 0.14);
        k.at(0, 1.35, 0.75, () => {
          k.at(
            0,
            0,
            0,
            () => {
              k.lathe(
                [
                  [1.15, 0],
                  [1.15, 0.5],
                  [1, 0.62],
                  [0.82, 0.62],
                  [0.78, 0.3],
                  [0, 0.3]
                ],
                '#3d4460',
                26
              );
            },
            0,
            PI / 2
          );
          k.at(
            0,
            0,
            0.3,
            () =>
              k.lathe(
                [
                  [0.76, 0],
                  [0.5, 0.2],
                  [0, 0.28]
                ],
                'sky',
                20
              ),
            0,
            PI / 2
          );
          k.ring(0.98, 0.07, 0, 0, 0.62, 'yellow', { n: 26, m: 6 });
        });
        k.cyl(0.3, 0.3, 1.7, 3, 0, 'yellow', { n: 14, b: 0.06 });
        k.box(0.7, 0.5, 0.2, -1.7, 2.35, 0.72, 'white', 0.05);
        for (let i = 0; i < 6; i++) k.box(0.62, 0.5, 1.1, -3 + i * 0.62 + 3.4, 4.6 + 0 * i, -0.6, i % 2 ? 'white' : INK, 0.04);
        k.box(4, 1.9, 0.9, 2, 2.7 + 0.1, -1.6, INK, 0.08);
      }),
    { az: 0.45, el: 0.2 }
  ],
  boss: [
    () =>
      sample((k, a) => {
        k.at(-0.4, 0, 0, () => dressLoco(k, 'red', a, newTrain('toot', { hat: 'crown' })), 0.55);
        [
          ['gifts', 2.7, 1.5],
          ['milk', 3.7, 0.5],
          ['gems', 2.6, 2.9],
          ['sweets', 3.9, 1.9],
          ['apples', 1.2, 3.4]
        ].forEach(([g, x, z]) => k.at(x, 0, z, () => GOODS[g].make(k), 0, 0, 0, 1.15));
        for (const [x, z, n] of [
          [-2.7, 2.6, 5],
          [-2.2, 3, 6],
          [-2.9, 3.4, 4]
        ])
          for (let i = 0; i < n; i++) k.cyl(0.42, 0.16, x, i * 0.17, z, i % 2 ? 'gold' : 'yellow', { n: 14, b: 0.04 });
      }),
    { az: 0.45, el: 0.3 }
  ],
  kabaddi: [
    () =>
      sample((k, a) => {
        k.box(5, 0.3, 3.4, 0, -0.3, 0, '#f08a3c', 0.06);
        k.box(0.14, 0.02, 3.4, 0.1, 0, 0, 'white', 0.005);
        k.at(
          -1,
          0,
          0.2,
          () => {
            a.gait = 1.2;
            a.ph = 1.2;
            mate(k, a, 'red', { hat: 'none', leg: 'yellow' });
          },
          1.4
        );
        const b = { ...a, gait: 0.9, ph: 2.4, hold: 1 };
        k.at(1.2, 0, -0.2, () => mate(k, b, 'blue', { hat: 'none', leg: 'navy', skin: SKIN[3] }), -1.4);
      }),
    { az: 0.35, el: 0.24 }
  ],
  golf: [
    () =>
      sample((k, a) => {
        for (let x = 0; x < 3; x++)
          for (let z = 0; z < 3; z++) k.box(1.995, 0.3, 1.995, (x - 1) * 2, 0, (z - 1) * 2, (x + z) % 2 ? '#4fb545' : '#5cc152', 0.01);
        for (let i = 0; i < 4; i++) {
          k.box(1.98, 1, 1.98, (i - 1) * 2 - 2, 0, -4, i % 2 ? 'red' : 'white', 0.07);
          k.studs(2, 2, (i - 1) * 2 - 2, 1, -4, i % 2 ? 'red' : 'white');
          if (i) {
            k.box(1.98, 1, 1.98, -4, 0, (i - 2) * 2, i % 2 ? 'white' : 'red', 0.07);
            k.studs(2, 2, -4, 1, (i - 2) * 2, i % 2 ? 'white' : 'red');
          }
        }
        k.cyl(0.5, 0.02, 0, 0.3, 0, '#14301a', { n: 22, b: 0.005 });
        k.rod([0.5, 0.3, -0.5], [0.5, 3.8, -0.5], 0.07, 'white', 6);
        a.flag(0.5, 3.1, -0.5, 'red');
        k.ball(0.42, 1.5, 0.72, 1.6, 'white', 18);
      }),
    { az: 0.5, el: 0.5 }
  ],
  ski: [
    () =>
      sample((k, a) => {
        k.at(0, 0, 0, () => k.box(5, 0.4, 5, 0, -0.45, 0, '#e9f3ff', 0.1), 0, 0.16);
        for (const s of [-1, 1]) {
          k.rod([s * 1.9, -0.3, -1.2], [s * 1.9, 2.4, -1.2], 0.08, 'red', 7);
          k.box(0.9, 0.8, 0.07, s * 1.9 + s * 0.5, 1.5, -1.2, 'red', 0.03);
          k.box(0.17, 0.05, 2.4, s * 0.17, 0, 0.3, 'yellow', 0.02);
          k.rod([s * 0.55, 0.8, 0.6], [s * 0.85, 0.05, -0.5], 0.03, 'steel', 5);
        }
        a.hold = 1;
        mate(k, a, 'red', { hat: 'blue', leg: 'navy', shoe: 'yellow' });
      }),
    { az: 0.5, el: 0.16 }
  ],
  ttennis: [
    () =>
      sample(k => {
        k.box(5, 0.18, 6.4, 0, -0.18, 0, '#1f6fb5', 0.04);
        k.box(0.07, 0.02, 6.4, 0, 0, 0, 'white', 0.004);
        for (const s of [-1, 1]) {
          k.box(0.1, 0.02, 6.4, s * 2.44, 0, 0, 'white', 0.004);
          k.box(5, 0.02, 0.1, 0, 0, s * 3.15, 'white', 0.004);
        }
        k.box(5.5, 0.06, 0.05, 0, 0.7, 0, 'white', 0.01);
        for (let i = 0; i < 28; i++) k.box(0.025, 0.7, 0.025, -2.7 + i * 0.2, 0, 0, '#dfe6f5', 0.002);
        for (let i = 1; i < 5; i++) k.box(5.4, 0.02, 0.025, 0, i * 0.14, 0, '#dfe6f5', 0.002);
        k.at(
          1,
          1.4,
          2.6,
          () => {
            k.at(
              0,
              0,
              0,
              () => {
                k.cyl(0.95, 0.14, 0, 0, 0, 'red', { n: 24, b: 0.04 });
                k.cyl(0.97, 0.07, 0, -0.07, 0, '#e8c07a', { n: 24, b: 0.02 });
              },
              0,
              PI / 2
            );
            k.box(0.32, 0.9, 0.16, 0, -1.75, 0, '#e8c07a', 0.06);
          },
          0,
          0,
          -0.35
        );
        k.ball(0.24, -0.9, 0.9, 1.7, 'orange', 14);
      }),
    { az: 0.4, el: 0.3 }
  ],
  hurdles: [
    () =>
      sample((k, a) => {
        k.box(6, 0.2, 2.6, 0, -0.2, 0, '#e0683f', 0.05);
        k.box(6, 0.02, 0.1, 0, 0, 1.2, 'white', 0.005);
        for (const s of [-1, 1]) {
          k.rod([0.9, 0, s * 0.95], [0.9, 0.95, s * 0.95], 0.05, 'white', 5);
          k.rod([0.9, 0.03, s * 0.95], [0.4, 0.03, s * 0.95], 0.05, 'white', 5);
        }
        for (let q = 0; q < 6; q++) k.box(0.08, 0.24, 0.34, 0.9, 0.8, (q - 2.5) * 0.34, q % 2 ? 'white' : 'blue', 0.02);
        a.air = 1;
        k.at(0.7, 0.85, 0, () => mate(k, a, 'red', { hat: 'none', leg: 'white' }), PI / 2);
      }),
    { az: 0.5, el: 0.14 }
  ],
  race: [
    () =>
      sample((k, a) => {
        k.at(0, 0, 0.4, () => VEH.sport.make(k, a, 'red'), 0.4);
        k.at(-2.6, 0, -2.2, () => VEH.sport.make(k, a, 'yellow'), 0.4);
      }),
    { az: 0.5, el: 0.24 }
  ],
  farm: [
    () =>
      sample((k, a) => {
        k.at(-1.6, 0, 0.2, () => tractor3(k, a), 0.5);
        k.box(2.1, 0.3, 2.1, 1.7, 0.05, 0.8, '#7a4e2d', 0.06);
        k.at(1.7, 0, 0.8, () => cropAt(k, 'corn', 1));
        k.at(0.4, 0, 2.4, () => hen3(k), 0.6);
      }),
    { az: 0.45, el: 0.3 }
  ],
  rocket: [
    () =>
      sample((k, a) => {
        [0, 5, 8.2].forEach((y, i) => k.at(0, y, 0, () => rocketStage[i](k, a)));
        k.on('b', () =>
          k.lathe(
            [
              [0, -3],
              [0.7, -1.6],
              [0.5, -0.6]
            ],
            'orange',
            12
          )
        );
        for (const [x, y, s] of [
          [-3, 1, 1],
          [3.2, 7, 1.3],
          [-2.7, 9, 0.8]
        ])
          k.on('b', () =>
            k.ext(
              shape.star.map(p => [p[0] * s * 1.6, p[1] * s * 1.6]),
              0.2,
              x,
              y,
              0,
              'yellow'
            )
          );
      }),
    { az: 0.4, el: 0.08 }
  ],
  crane: [
    () =>
      sample(k => {
        k.box(6.6, 0.4, 2.3, 0, 0.5, 0, 'slate', 0.06);
        for (const s of [-1, 1]) k.box(0.2, 0.9, 2.3, s * 3.15, 0.85, 0, 'blue', 0.05);
        for (const x of [-2.4, -1.4, 1.4, 2.4])
          k.at(x, 0.34, 1, () =>
            k.at(
              0,
              0,
              0,
              () =>
                k.lathe(
                  [
                    [0, -0.1],
                    [0.4, -0.1],
                    [0.4, 0.1],
                    [0, 0.1]
                  ],
                  INK,
                  14
                ),
              0,
              PI / 2
            )
          );
        k.at(0.2, 2.2, 0, () => {
          box3(k, 'blue');
          k.box(5.6, 0.36, 2, 0, 2.5, 0, 'yellow', 0.06);
          for (const x of [-1, 1]) for (const z of [-1, 1]) k.rod([x * 1.6, 2.8, z * 0.6], [x * 0.3, 5, z * 0.2], 0.06, INK, 4);
        });
      }),
    { az: 0.5, el: 0.2 }
  ],
  cricket: [
    () =>
      sample((k, a) => {
        for (let i = -1; i < 2; i++) k.cyl(0.07, 1.5, i * 0.24 + 1, 0, -0.6, '#f2d9a0', { n: 8, b: 0.02 });
        k.at(
          -0.2,
          0.1,
          0.3,
          () => {
            k.box(0.62, 1.7, 0.2, 0, 0, 0, '#e8c07a', 0.08);
            k.rod([0, 1.7, 0], [0, 2.4, 0], 0.08, 'red', 8);
          },
          0,
          0,
          0.35
        );
        k.ball(0.36, 1.1, 0.36, 1, '#d8232a', 18);
        k.at(1.1, 0.36, 1, () => k.ring(0.365, 0.03, 0, 0, 0, 'white', { n: 20, m: 5 }), 0.4);
      }),
    { az: 0.4, el: 0.16 }
  ],
  football: [
    () =>
      sample(k => {
        goalFrame(k, 6, 2.6);
        k.at(0.4, 0.75, 1.6, () => footballBall(k), 0.5, 0.4, 0, 3.1);
      }),
    { az: 0.35, el: 0.14 }
  ],
  hoops: [
    () =>
      sample(k => {
        k.box(2.7, 1.8, 0.12, 0, 0.2, -0.7, 'white', 0.05);
        k.box(1, 0.08, 0.05, 0, 1.3, -0.62, 'red', 0.01);
        k.box(1, 0.08, 0.05, 0, 0.6, -0.62, 'red', 0.01);
        for (const s of [-1, 1]) k.box(0.08, 0.7, 0.05, s * 0.46, 0.62, -0.62, 'red', 0.01);
        k.at(0, 0.4, 0, () => k.ring(0.5, 0.06, 0, 0, 0, 'orange', { n: 26, m: 7 }), 0, PI / 2);
        for (let i = 0; i < 12; i++) {
          const t = (i / 12) * 2 * PI,
            u = t + 0.5;
          k.rod([cos(t) * 0.5, 0.4, sin(t) * 0.5], [cos(u) * 0.3, -0.3, sin(u) * 0.3], 0.018, 'white', 3);
        }
        k.ball(0.34, 0.5, 1.5, 0.3, '#e8761f', 18);
        k.at(0.5, 1.5, 0.3, () => k.ring(0.342, 0.016, 0, 0, 0, '#23252f', { n: 24, m: 4 }), 0.6);
      }),
    { az: 0.4, el: 0.1 }
  ],
  bowl: [
    () =>
      sample(k => {
        for (const [x, z] of [
          [0, 0],
          [-0.55, -0.5],
          [0.55, -0.5],
          [-1.1, -1],
          [0, -1],
          [1.1, -1]
        ])
          k.at(x, 0, z, () => {
            k.lathe(
              [
                [0.14, 0],
                [0.24, 0.4],
                [0.2, 0.76],
                [0.1, 1.08],
                [0.14, 1.28],
                [0, 1.44]
              ],
              'white',
              14,
              1
            );
            k.lathe(
              [
                [0.125, 1.02],
                [0.13, 1.07],
                [0.125, 1.12]
              ],
              'red',
              14
            );
          });
        k.ball(0.52, 0.9, 0.52, 1.1, 'purple', 20);
      }),
    { az: 0.4, el: 0.2 }
  ],
  pirate: [() => sample((k, a) => galleon(k, a, { stripe: 'red' })), { az: 0.8, el: 0.14 }],
  ghost: [
    () =>
      sample((k, a) => {
        SCARE.ghost(k, a);
        k.at(1.7, -0.5, 0.6, () => BRICK[21].make(k, { glows: Array(99) }, 'orange', 1, {}), 0.3);
      }),
    { az: 0.3, el: 0.1 }
  ],
  climb: [
    () =>
      sample((k, a) => {
        for (let y = 0; y < 5; y++)
          for (let x = 0; x < 4; x++) k.box(1.98, 1.18, 1, x * 2 - 3, y * 1.2, -0.9, GREY[(x * 7 + y * 3) % 3], 0.08);
        for (const [x, y, c] of [
          [-1, 1.6, 'yellow'],
          [1.2, 2.9, 'red'],
          [-0.6, 4.2, 'sky'],
          [2.2, 1.2, 'lime']
        ])
          k.blob(0.4, 0.26, 0.34, x, y, -0.25, c, { n: 9, m: 6 });
        a.climb = 1;
        a.ph = 1;
        k.at(0.2, 1, 0.1, () => mate(k, a, 'red', { hat: 'yellow', bag: 'blue' }), PI);
      }),
    { az: 0.4, el: 0.12 }
  ],
  hero: [
    () =>
      sample((k, a) => {
        k.at(0.4, 0, -0.3, () => VEH.sport.make(k, a, 'red'), 0.5);
        k.at(
          -1.5,
          0,
          1.6,
          () => {
            a.gait = 0;
            mate(k, a, 'blue', { hat: 'yellow', bag: 'orange' });
          },
          0.5
        );
      }),
    { az: 0.5, el: 0.22 }
  ],
  jump: [
    () =>
      sample((k, a) => {
        k.at(0, 0, 0, () => canopy(k));
        k.at(0, 0, 0, () => jumper(k, a, 1));
      }),
    { az: 0.4, el: 0.1 }
  ],
  scuba: [() => RIDEPIC.scuba(), { az: 1.1, el: 0.2, zoom: 0.72 }],
  fishing: [
    () =>
      sample((k, a) => {
        k.at(0, 0.3, 0, () => fishy(k, a, 'parrot'), 0, -0.7);
        k.rod([-1.1, -1.4, -0.4], [0.7, 2.2, 1.6], 0.06, '#8a5a33', 6);
        k.rod([0.7, 2.2, 1.6], [0, 0.9, 1], 0.02, 'white', 3);
        for (let i = 0; i < 9; i++)
          k.ball(0.12 + (i % 3) * 0.05, cos(i * 0.7) * 1, -0.7 + (i % 2) * 0.25, sin(i * 0.7) * 0.8, i % 2 ? 'white' : '#9fe3ff', 8);
      }),
    { az: 1.1, el: 0.16 }
  ],
  hunt: [
    () =>
      sample((k, a) => {
        beast(k, a, 'deer', 1);
        k.at(
          1.5,
          1.6,
          0.4,
          () => {
            const P = [];
            for (let i = 0; i <= 14; i++) {
              const t = -1.15 + (i / 14) * 2.3;
              P.push([0, sin(t) * 1.3, -cos(t) * 0.7]);
            }
            k.pipe(P, 0.07, '#a5602f', 6);
            k.rod([0, 0, 0.5], [0, 0, -1.2], 0.04, '#f3dcb8', 5);
            k.at(
              0,
              0,
              -1.2,
              () =>
                k.lathe(
                  [
                    [0.05, 0],
                    [0.2, 0.2],
                    [0, 0.1]
                  ],
                  'red',
                  9
                ),
              0,
              -PI / 2
            );
          },
          -0.4
        );
      }),
    { az: 0.9, el: 0.16 }
  ],
  tank: [
    () =>
      sample((k, a) => {
        k.box(4.6, 0.3, 2, 0, 0, 0, 'navy', 0.05);
        k.box(4.3, 0.2, 1.7, 0, 0.3, 0, '#f4dba0', 0.02);
        k.at(-0.8, 1.7, 0, () => fishy(k, a, 'clown'), -0.7);
        k.at(1, 2.2, 0, () => fishy(k, a, 'tang'), 1.3);
        k.at(-1.5, 0.5, 0, () => coralAt(k, a, 0, 0, 0, 0.7, 'hot'));
        k.at(1.6, 0.5, 0.2, () => coralAt(k, a, 0, 0, 1, 0.7, 'yellow'));
        k.on('g', () => k.box(4.4, 2.8, 1.8, 0, 0.3, 0, '#4cc0fa', 0.03));
        k.box(4.6, 0.3, 2, 0, 3.1, 0, 'navy', 0.05);
      }),
    { az: 0.4, el: 0.2 }
  ],
  merge: [
    () =>
      sample((k, a) => {
        const e = (b, x, z, s, h) => k.at(x, 0, z, () => dressLoco(k, LOCOS[b].c, a, newTrain(b, { hat: h || 'none' })), 0.5, 0, 0, s);
        e('puff', -2.6, -1.4, 0.62);
        e('puff', -2.6, 2.2, 0.62);
        e('zoom', 1.9, 0.4, 1.05, 'crown');
        k.at(
          -0.5,
          1.4,
          1.4,
          () =>
            k.ext(
              [
                [-0.6, -0.2],
                [0.1, -0.2],
                [0.1, -0.6],
                [0.9, 0],
                [0.1, 0.6],
                [0.1, 0.2],
                [-0.6, 0.2]
              ],
              0.24,
              0,
              0,
              0,
              'yellow'
            ),
          0.3
        );
      }),
    { az: 0.2, el: 0.3 }
  ],
  plane: [
    () =>
      sample((k, a) => {
        k.at(0, 0, 0, () => plane3(k, a, 'red', 1), 0, -0.2, 0.25);
      }),
    { az: 0.8, el: 0.24 }
  ],
  car: [() => sample((k, a) => jeep(k, a)), { az: 0.75, el: 0.3 }],
  sub: [() => sample((k, a) => SWIM.sub.make(k, a)), { az: 0.9, el: 0.2 }],
  express: [
    () =>
      sample((k, a) => {
        WAGONS.coach.make(k, 'orange', a);
        for (const [x, z, q] of [
          [-2.2, 0.9, 'purple'],
          [2.1, 1, 'teal'],
          [2.2, -0.4, 'red'],
          [-2.1, -0.6, 'blue']
        ])
          person(k, x, 0.4, z, q, a);
        k.box(6, 0.4, 4.6, 0, 0, 0, '#dfe3e9', 0.06);
      }),
    { az: 0.6, el: 0.28 }
  ],
  lay: [
    () =>
      sample(
        (k, a) => {
          k.at(0, 0.2, 1, () => railBot(k, a));
          a.c = { ...newCell(), t: 5 };
          k.box(8, 0.5, 8, 0, -0.5, 0, '#5cb846', 0.05);
          track(k, a.c, a);
        },
        { th: BASES.summer }
      ),
    { az: 0.7, el: 0.4 }
  ],
  free: [() => partPicture({ key: 'freek' })(), { az: 0.35, el: 0.2 }],
  build: [() => sample((k, a) => stampModel(k, a, 'house')), { az: 0.6, el: 0.3 }]
};
function openGames() {
  if (!openGames.did) {
    openGames.did = 1;
    document.querySelectorAll('#gamegrid button').forEach(b => b.pic());
  }
  $('#purse').textContent = short(coins()) + ' coins';
  const NO = ['lay', 'free', 'merge', 'tank', 'farm', 'cine'];
  $('#starsum').innerHTML = icon('star') + starSum() + '<span>of ' + ((PLAY.length - NO.length - 1) * 3 + 24) + '</span>';
  document.querySelectorAll('#gamegrid button').forEach(b => {
    const k = b.dataset.g,
      n = bestOf(k),
      s = starsOf(k),
      e = b.querySelector('em');
    e.replaceChildren();
    if (!NO.includes(k)) {
      if (k == 'hero') e.innerHTML = `<i class="on">${icon('star')}</i>` + s + ' of 24';
      else e.innerHTML = [1, 2, 3].map(i => `<i class="${i <= s ? 'on' : ''}">${icon('star')}</i>`).join('');
    }
    if (n) e.append(' Best ' + short(n));
  });
  $('#games').showModal();
}
function start(was) {
  HD.can = !SMALL && renderer.capabilities.isWebGL2;
  {
    const h = store.get('hd');
    HD.want = h == null ? null : !!h;
  }
  wire();
  resizeView();
  makeClouds();
  const s = (was && was.set) || store.get('now');
  if (s && s.rate) rate = clamp(+s.rate || 1, 0.3, 2);
  let ok = false;
  let fromOld = false;
  if (s && s.v < 3) {
    store.set('old', s);
    fromOld = true;
  } else
    try {
      ok = unpack(s);
    } catch (e) {
      ok = false;
    }
  if (!ok) openSet('world', 0);
  resizeView();
  setNight(goalNight);
  night = goalNight;
  paintSky();
  wire.label();
  hero = trains[0] || null;
  insets(true);
  wholeSet(true);
  const small = vw < 760 && vh > vw && hero && !(was && was.set);
  if (small && CALM) {
    followTrain(hero, 84);
    goal.az = 0.62;
    goal.el = 0.7;
    Object.assign(cam, goal);
  }
  if (!CALM) {
    if (small) {
      cam.d *= 1.25;
      cam.az -= 0.4;
      glide = 3.4;
    } else {
      cam.d *= 0.5;
      cam.el *= 0.62;
      cam.az -= 0.55;
    }
    calm = 3.2;
  }
  document.body.classList.add('ready');
  useTool({ k: 'look' });
  {
    const old5 = store.get('news') != 6,
      t = fromOld
        ? 'New: games, blocks to build with and a bigger world! Your old set is under Train sets.'
        : s && old5 && !(was && was.set)
          ? 'New: Neon Nagar, a giant open world! You find it on the start screen and under Games.'
          : '';
    store.set('news', 6);
    if (t)
      openTitle.news = () => {
        openTitle.news = null;
        setTimeout(() => ride || say(t, 7500), 900);
      };
  }
  if (CALM) hint('Press Go to start the trains.');
  if (document.fonts && document.fonts.load)
    document.fonts
      .load('40px "Titan One"')
      .then(() => {
        rimLook = '';
        frame();
        insets();
      })
      .catch(() => {});
  if (!(was && was.set) && (!window.stepByHand || window.withTitle)) openTitle();
  else if (openTitle.news) openTitle.news();
  last = performance.now();
  if (!window.stepByHand) requestAnimationFrame(loop);
}
