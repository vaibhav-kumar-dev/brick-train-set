# Brick train set

A 3D world of toy bricks that runs in the browser. Lay tracks and drive the trains yourself, play 32 games, or walk out into **Neon Nagar**, an open world of 8 by 8 kilometres. It works on a computer and on a phone. Nothing to install, no sign up.

**Play it here:** https://vaibhav-kumar-dev.github.io/brick-train-set/

[![The start screen: Neon Nagar, the train set, Railway Boss, the games and the film studio](docs/start.jpg)](https://vaibhav-kumar-dev.github.io/brick-train-set/)

## Neon Nagar

A giant world of bricks with 15 places: a neon city, a beach, a pier with a big wheel, a harbour, an airport, islands, a croc river, tiger plains, mustard fields, a snow mountain, a canyon, a fair, an island of dinosaurs, a lake and a town under the sea.

![A pink car on a street of the neon city in the evening](docs/neon-nagar-street.jpg)

- **Drive, fly and dive.** 21 vehicles: cars, tuk-tuk, bus, monster truck, tractor, bikes, a hover bike, a flying car, a helicopter, a plane, boats and a submarine.
- **Ride 14 animals.** Tiger, elephant, horse, camel, ostrich, zebra, giraffe, eagle, dolphin, whale, three dinosaurs and a flying one.
- **Follow the story.** Seven Sparks of light are lost. Eight missions bring them back. There are also six races, taxi rides, dosa deliveries and robot police that take a nap when you pulse them.
- **Dig and build anywhere.** The ground is made of bricks that you can take out. 24 kinds of blocks in seven shapes, and eight ready buildings to put down, from a house to a castle.
- **Go up.** Climb any wall, throw a rope, glide, or buy jet boots in the lab.
- **Listen.** Four radio stations, played live by the page.

<p>
  <img src="docs/neon-nagar-flying.jpg" width="49%" alt="A flying car above the neon city">
  <img src="docs/neon-nagar-under-the-sea.jpg" width="49%" alt="The town under the sea">
</p>
<p>
  <img src="docs/neon-nagar-elephant.jpg" width="49%" alt="Riding an elephant over the plains in the evening">
  <img src="docs/neon-nagar-eagle.jpg" width="49%" alt="Riding an eagle over the snow mountain">
</p>
<p>
  <img src="docs/neon-nagar-building.jpg" width="49%" alt="Building a watch tower next to a brick house and a neon arch">
  <img src="docs/neon-nagar-map.jpg" width="49%" alt="The map of the whole world with its 15 places">
</p>
<p>
  <img src="docs/neon-nagar-coaster.jpg" width="49%" alt="In the front seat of the roller coaster">
  <img src="docs/neon-nagar-menu.jpg" width="49%" alt="The phone in the game: map, story, garage, lab, craft, radio, album">
</p>

## The train set

A board full of things to put down and move around. Everything on it can be changed.

![The train set: tracks, houses, a mountain, a roller coaster and water on one board](docs/train-set.jpg)

- **Tracks.** Draw them with a finger. Bridges, tunnels, level crossings and ramps come by themselves or by hand, and the magic button joins loose ends.
- **Nine trains with faces.** Paint them, add wagons, blow the horn, or sit in the cab and drive.
- **Land.** Raise mountains, dig lakes, build with single blocks, and lay tracks over all of it.
- **Roller coasters.** Draw one on the board, or drive your own rail through the air in any direction, upside down too.
- **Under the sea.** Tracks in a glass tunnel, a submarine and a city between the corals.
- **Seasons and light.** Spring, monsoon, winter, desert, candy land, space. Day, evening, night and fireworks.
- **Eleven ready sets**, from a jungle to the eight wonders, and a button that makes a surprise.
- **Railway Boss.** Your railway becomes a company: fetch goods, earn coins, buy trains, grow the stations.
- **Photo and film studio.** Takes a photo up to 2560 pixels wide, or makes a short film with music and saves it as a video file.
- **Kids lock**, so that small hands can play without taking the set apart.

<p>
  <img src="docs/ready-made-sets.jpg" width="49%" alt="The window with the ready sets">
  <img src="docs/coaster-parts.jpg" width="49%" alt="The tray with the parts for roller coasters">
</p>
<p>
  <img src="docs/railway-boss.jpg" width="49%" alt="Railway Boss with orders at the stations">
  <img src="docs/film-studio.jpg" width="49%" alt="The photo and film studio">
</p>

## 32 games

![Cricket, football, a car race, pirates, the ghost train, scuba diving, the farm, the moon rocket and skiing](docs/games.jpg)

- **Adventure:** open city, pirates, ghost train, climbing, sky jump, scuba diving, submarine, plane, hunting, fishing
- **Sports:** cricket, football, kabaddi, car race, basketball, bowling, mini golf, table tennis, hurdles, skiing
- **Farm and machines:** farm, harbour crane, moon rocket, people express, jeep, aquarium
- **Build:** walk and build, free coaster, lay your own track, merge trains

Railway Boss and the film studio make it 32.

## On a phone

Left thumb moves, right thumb looks around, and the buttons change with what you are doing.

![Four phone screens: start, driving at night, the list of rides, the train set](docs/phones.jpg)

## Keys

**Neon Nagar**

| Key | What it does |
| --- | --- |
| `W` `A` `S` `D` | Walk and drive |
| Mouse | Look around. Click once to catch the mouse |
| `Shift` | Run. Nitro in a car |
| `Space` | Jump, again in the air, third time glide. Drift in a car, climb in a plane |
| `X` or `Z` | Down, in the air and in the water |
| `E` | Get in, get out, talk, ride |
| `G` | Throw the rope |
| `Q` | Pulse: robots nap, machines wake up |
| `B` | Build. Click puts a block, right click digs |
| `T` | Taxi job, in a taxi or a tuk-tuk |
| `R` | Next radio station |
| `C` | Through your own eyes |
| `K` | Photo |
| `L` | Dance |
| `M`, `P` | Map, phone |

**Train set**

| Key | What it does |
| --- | --- |
| Drag, wheel | Turn and zoom |
| `Space` | Stop and start the trains |
| `R` | Ride: drive, sit, dive, walk or fly |
| `G` | Games |
| `H`, `B` | Horn, boost |
| `N` | Day, evening, night |
| `C` | Next camera |
| `P` | Photo and film studio |
| `Ctrl` + `Z`, `Ctrl` + `Y` | Undo, redo |
| Arrow keys | While driving: up is faster, down is slower, left and right pick the track |

## What it keeps

Your set, your coins and your place in the story are saved in your own browser. There is no account, no tracking, and nothing is loaded from another server.

## How it is built

- Plain JavaScript and [three.js](https://threejs.org). No game engine and no framework.
- There are no 3D model files. Every brick, tree, person, animal and car is put together in code when the page starts.
- Neon Nagar is drawn in squares around you, near ones with every stud and far ones simpler, so the whole 8 by 8 kilometres are open from the first second.
- There are no sound files either. Engines, animals, rain and all the music are made with the Web Audio API.
- Where the browser allows it, the studio draws the film picture by picture and writes the video file itself, so a slow computer gets the same smooth film.
- On a slow device the page lowers the picture quality step by step to stay playable.

## How it runs

Any small web server will do:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

After a change in `src`:

```bash
npm install
npm run build                      # joins src into game.js
npx playwright install chromium    # once, for the test
npm test                           # opens the page, walks through Neon Nagar and starts the games
```

## Where things are

| Path | What is in it |
| --- | --- |
| `index.html`, `style.css` | The page |
| `src` | The train set and the games, one file per topic |
| `src/neon-nagar` | The open world |
| `game.js` | The built file that the page loads |
| `build.mjs` | Joins the files in `src` |
| `test/play.mjs` | Plays the page in a browser and looks for errors |
| `pics`, `icons`, `fonts`, `vendor` | Pictures of the start screen, app icons, fonts, three.js |
| `docs` | The pictures on this page |

## Thanks

[three.js](https://threejs.org) is under the MIT licence. The fonts [Titan One](https://fonts.google.com/specimen/Titan+One), [Baloo 2](https://fonts.google.com/specimen/Baloo+2), [Bungee](https://fonts.google.com/specimen/Bungee) and [Chakra Petch](https://fonts.google.com/specimen/Chakra+Petch) are under the SIL Open Font License 1.1. The licence texts are in `vendor` and `fonts`.

## License

© 2026 Vaibhav Kumar. All rights reserved. You are welcome to play the game and read the code. To use, copy or change any of it, please ask me first. The details are in [LICENSE](LICENSE). three.js and the fonts keep their own licences.
