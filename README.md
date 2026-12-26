<div align="center">

<img src="docs/media/icon.png" alt="An orange with a leaf" width="104" height="104" />

# Half Past Orange

**A clock that draws every minute of the day: 1,440 one-minute scenes of one city, each with its own small piece of music.**

by [Edwin Novak](https://github.com/edwin0912-00)

![Canvas 2D](https://img.shields.io/badge/Canvas%202D-no%20video%20files-FF7A00?style=flat-square)
![Web Audio](https://img.shields.io/badge/Web%20Audio-404%20real%20recordings-7A3E6B?style=flat-square)
![Dependencies](https://img.shields.io/badge/page-no%20dependencies-2F6F6B?style=flat-square)

**[Open the clock](https://clock.artpoint.club)** · [Try it](#try-it) · [Follow the orange](#follow-the-orange) · [How it works](#how-it-works) · [Entry map](#entry-map) · [Limits](#limits) · [Українською](README.uk.md)

</div>

<table>
  <tr>
    <td width="33%" align="center"><img src="docs/media/bees.gif" alt="A bud opens while bees wait in a queue" width="100%" /><br /><sub><b>08:51</b><br />It opens when it likes and the queue is already buzzing.</sub></td>
    <td width="33%" align="center"><img src="docs/media/sunset.gif" alt="The sun sets, the beach applauds, the sun comes back for a bow" width="100%" /><br /><sub><b>19:05</b><br />The sun goes down and comes back for an encore.</sub></td>
    <td width="33%" align="center"><img src="docs/media/dance.gif" alt="An old couple dances in the kitchen while the pot boils" width="100%" /><br /><sub><b>20:14</b><br />Fifty-one years he leads and she decides.</sub></td>
  </tr>
</table>
<p align="center"><sub>Recorded from the real scenes, sped up two to four times. In the clock every scene lasts its full minute.</sub></p>

Open it at 08:51 and you see 08:51. A minute later that scene is gone until tomorrow. To see everything you have to live a whole day with it, or cheat with the arrow keys.

## Try it

Open [clock.artpoint.club](https://clock.artpoint.club). It works on a phone too.

To run it yourself you need Node.js 20 or newer. From the project folder:

```bash
npm ci
npm start
```

Open `http://127.0.0.1:1440`. The page starts silent; press **S** for music.

| Key or address | What it does |
| --- | --- |
| `←` `→` | One minute back or forward |
| `M` | The whole day on one map |
| `P` | Follow somebody through the day |
| `S` | Music on or off |
| `F` | Full screen |
| `L` | English or Ukrainian |
| `#2014` | Opens 20:14 |
| `#kefir/0715` | Walks with Kefir from 07:15. Also `bruno`, `ruta`, `orange` |
| `?at=11:59:30` | Starts the clock at another time |

`npm run build` packs everything, music included, into one offline file: `dist/half-past-orange.html`.

## Follow the orange

It is late September in a southern port city without a name. The same people live through the same day, so scenes hours apart belong together. An orange travels from hand to hand through 50 of them, and nothing else in the city is pure orange.

You do not have to wait for the next meeting. **Follow…** walks with Kefir, Bruno, Ruta and Teo or the orange, minute by minute. When one of them is in the scene, a quiet line says when they are back.

| Wait for | What happens |
| --- | --- |
| 06:50, 07:15 … 11:11 | Kefir, a white cat, has seven breakfasts in seven homes |
| 08:05 → 19:26 | Bruno the dog runs after a pigeon and is found eleven hours later |
| 09:12 … 20:36 | Ruta, a courier, and Teo, a double bass player, miss each other nine times. Then comes 23:11 |
| 12:00 | The shadows hide under their people |
| 15:22 → 21:42 | Tram 14 skips every stop, and the city grows by one person |
| 20:14 | Hanna and Jozef dance in the kitchen, as they do every day |
| 23:59 | The last window goes dark |

<p align="center"><img src="docs/media/day.jpg" alt="All 1,440 scenes as one picture, from midnight at the top to midnight at the bottom" width="100%" /><br /><sub>All 1,440 scenes in order. Fog, sunrise, the storm at three and the sunset are easy to find.</sub></p>

## How it works

```mermaid
flowchart LR
  T[time of day] --> S["scenes/HHMM.js<br/>draw(g, t, k)"]
  K["kit.js<br/>people, animals, light, colour"] --> S
  S --> C[canvas]
  X["scores/HHMM.txt"] -->|score.mjs| N["orchestra/scores/HH.json"]
  N --> P["orchestra/player.js"]
  R[404 recorded notes] --> P
  P --> A[Web Audio]
```

**A scene is a function of time.** It gets the canvas `g`, the second `t` and the drawing kit `k`. It keeps no state, so you can arrive in the middle of a minute and see the right moment. This is a whole scene file in miniature:

```js
export default {
  uk: 'Апельсин думає', en: 'An orange, thinking',
  draw(g, t, k) {
    k.bg(k.P.bg, k.P.bg2);                      // the colours of this exact minute
    k.shadow(0, 210, 120, 16);
    k.orange(0, 120 + 6 * k.osc(t, 3), 90);     // breathes every three seconds
  }
};
```

**A score is text.** Every note, chord and slur is written out, and `hit` nails a bar to a second of the picture. Bruno's minute, 08:04, starts like this:

```
key D major
meter 4/4
tempo 96
hit 51.0 = 21.2
r: mp | D3q' A3q' ( G3e F#3e ) E3q' | ( F#3e G3e ) A3q' D3q> zq |
```

**Everybody has an instrument.** Bruno is a bassoon. Kefir is a plucked violin.

| Instrument | Whose voice |
| --- | --- |
| Bassoon | Bruno, and everything heavy, proud or clumsy |
| Plucked violin | Kefir and other cats, secrets, drops |
| Flute | Birds, wind, whistling |
| Kalimba | Children |
| Bowed cellos | Lovers, home, the sea |
| Accordion | Old people, the market, the tram |
| Plucked double bass | Steps and the city |
| Soft grand piano | Night and thoughts |
| Glockenspiel | The clock itself, stars, a coin |

## Entry map

| Part | Path | Role |
| --- | --- | --- |
| Page and clock | [`index.html`](index.html), [`engine.js`](engine.js) | Time, keys, map, language, frame loop |
| Walks | [`stories.js`](stories.js) | Who can be followed, and through which minutes |
| Drawing kit | [`kit.js`](kit.js) | People, animals, hands, light, weather. Guide: [`docs/KIT.md`](docs/KIT.md) |
| Scenes | [`scenes/`](scenes) | 1,440 files, one per minute |
| Scores | [`scores/`](scores) | 1,440 text files. Language: [`docs/SCORES.md`](docs/SCORES.md) |
| Score compiler | [`score-tools/score.mjs`](score-tools/score.mjs) | Text to notes |
| Orchestra | [`orchestra/player.js`](orchestra/player.js) | Plays the notes with recorded instruments |
| Sound | [`sound.js`](sound.js) | Starts the music; the tower bell and the flap of the clock |
| Checks | [`tools/check-scenes.mjs`](tools/check-scenes.mjs) | Run by `npm test` |

`npm test` draws every scene on a wide and a tall canvas. It fails when a pixel stays unpainted, when nothing moves, when the same second gives two different pictures, or when the player holds other notes than the score files.

## Limits

- The page needs a server, because browsers do not load modules from disk. The single file from `npm run build` opens with a double click.
- Music starts only after a key or a click. Browsers require it.
- It was tested in Chromium and in the macOS WebKit engine, not on a physical iPhone.
- Titles exist in English and Ukrainian. There are no words inside the pictures.

## Credits

Idea and direction by Edwin Novak. The scenes, the scores and the code were written with AI models, mainly Claude. The recordings come from VSCO 2 CE, VCSL, FreePats and the University of Iowa; [`CREDITS.md`](CREDITS.md) names every single one.

Original project code by [Edwin Novak](https://github.com/edwin0912-00). Publication grants no additional license to reuse, modify or redistribute this work. Existing licenses, contributor rights and third-party notices remain in effect.
