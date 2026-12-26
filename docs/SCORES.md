# Writing the music of one minute

Every minute has a score in plain text: `scores/HHMM.txt`. `score-tools/score.mjs` compiles it to notes, `orchestra/player.js` plays the notes with recordings of real instruments.

## The nine instruments

| | instrument | range | whose voice | how it sounds best |
|---|---|---|---|---|
| `r` | bassoon | A#1–G4 (best D2–D4) | **Bruno**; heavy, clumsy, proud, comic things, big machines | mixed slurs and short notes; tender in the high register; one player |
| `v` | violin pizzicato | G3–E6 (best G3–A5) | **Kefir** and other cats; secrets, drops, tiptoe, small mechanisms | witty tunes with holes, sly answers, light off-beats, two violins that disagree (`v`, `v2`); no long running lines; one step softer than you think |
| `f` | flute | D4–A6 (best G4–D6) | **birds**; wind, whistling, air, light heads | the best singer by day: lines with leaps and dots between G4 and D6, rags, dances; soft below G4, sharp above D6: keep that short and quiet; one player |
| `k` | kalimba | C3–G5 (best C#3–A4) | **children**, toys, first times | catchy syncopated tunes over plucked bass and piano; low and middle register, `mp`; with rests, else it sounds like a telephone |
| `s` | cellos, bowed | C2–C5 (best G2–G4) | **lovers**; warmth, home, longing, sea, sky | one singing line with upbeats and leaps over a moving piano, a counter-melody; pizzicato is not theirs; at most two notes at once, never two low ones |
| `a` | accordion | A2–A5 (best D3–E5) | **old people**; market, tram, dance, radio, memory | waltzes, bossas, tangos, musettes in medium tempo with bass and piano; one line or two notes, not thick chords, not long equal steps |
| `b` | double bass, plucked | E1–A3 (best E1–D3) | **steps, the city**, work, walking | the engine of every trio: walking lines, two-beat, bossa; may have the tune; one note where the step falls |
| `p` | soft grand piano | A#0–G7 | **night**, thoughts, water, snow, and the glue by day | two hands (`p` and `p2`) that do different things: a dry witty right hand over a stride or a walking left, or a singing right hand over moving tenths and triplets; pedal by itself |
| `g` | glockenspiel | C5–A7 (best C6–C7) | **the clock**, light, frost, stars, a coin, an idea | a member of the talk or nothing; never a single stroke at the end |

A character's instrument sings when the character matters in the scene. Everybody else may use any instrument that fits. When Kefir is in the picture, the pizzicato is his. A second player or the left hand is written with a 2: `p2`, `f2`, `s2`, `v2`, `a2`.

**Motifs** (in the key of your minute, changed as you like, whenever the person matters):
Bruno: a fifth up, one step back (`D3 A3 G3`). Kefir: three short steps and a stop, the last one a semitone higher (`E5' F5' E5' G#5'`). Vika: a sixth up, then sinking steps (`D4 | B4 A4 | G4. A4 B4 | E4`); her lullaby, complete only at 21:42. Hanna and Jozef: short–long leap of a sixth (`A4q F5h>`). Nina: a falling third, twice, tired (`G4 E4 | F4 D4`). Lev: even notes of a clock with one missing (`C5' C5' z C5'`). Solia: a skipping fourth up and down (`G4 C5 G4 A4`). Omar: a round, kneading figure (`F3 A3 G3 F3`). Ruta: a rising triplet that arrives early. Teo: a slow walk down four steps in the bass. Ruta and Teo together never finish the same phrase before 23:11. Ida: two notes of the tram bell, a fourth (`A5 E5`). Marko: a syncopated jump of an octave. Pylyp: long notes far apart, as in an empty hall. Aya: one repeated note, as a voice on the radio, over changing chords. The orange: five notes up like a small sun (`C5 E5 G5 A5 C6`), once. Rain: single drops far apart that slowly become a rhythm. Sea: two long chords that breathe.

## The day in keys

The day goes once round the circle of fifths. Your key: the home pair of the hour or a neighbour (one accidental more or less), the parallel minor or major, any mode. Change key inside the piece when the story turns. Not more than two minutes in a row in the same key.

| hours | home | | hours | home | | hours | home |
|---|---|---|---|---|---|---|---|
| 00, 01 | Db major, Bb minor | | 08, 09 | A major, F# minor | | 16, 17 | F major, D minor |
| 02, 03 | Gb major, Eb minor | | 10, 11 | D major, B minor | | 18, 19 | Bb major, G minor |
| 04, 05 | B major, G# minor | | 12, 13 | G major, E minor | | 20, 21 | Eb major, C minor |
| 06, 07 | E major, C# minor | | 14, 15 | C major, A minor | | 22, 23 | Ab major, F minor |

Night 00–05: piano, plucked bass, kalimba and pizzicato, `pp`–`mp`; a gait even when it is quiet (slow swing, habanera, barcarolle, music box), real emptiness only two or three times in half an hour. Morning 06–09: waking, light, short. 10–13: busy, dances, jokes. 14:00–15:40: heat, then the storm. 16–19: gold, long lines. 20–23: home, songs, then stars. At `xx00` the tower bell strikes the hour first, every 2.1 s: write little until it is over (12 strokes = 26 s).

## The language

```
# what this music knows                      first comment = the idea
key D major            modes: major minor dorian phrygian lydian mixolydian
meter 3/4              any: 2/4 3/4 4/4 5/4 6/8 9/8 12/8 7/8
tempo 104              quarter notes per minute (also in 6/8: dotted quarter 60 = tempo 90)
start 0.6              second of bar 1, beat 1
hit 11.7 = 9.1         second 11.7 is bar 9, beat 1 (in 6/8 a beat is an eighth). The tempo between hits may differ by −20…+24 %
rubato 4               slow, free pieces: every 4 bars breathe strongly (without it they breathe a little)
strict                 machine-like on purpose
swing .62              the second eighth of every beat comes late
rit 2                  the last 2 bars slow down (only when no hit follows)
ped bar                piano pedal: bar (normal) half beat none long
solo                   one instrument on purpose         quiet     almost empty on purpose
transpose -1           moves everything by semitones

chords: | D A7/C# | Bm | N | % | Z2 |                N = no chord; chords in one bar share it equally
r: mf | D3q' A3q' ( G3e F#3e ) E3q' | zq D3h.> | % | Z3 |
```

- A line may be split: the next `r:` goes on where the last one stopped. Every line has the same number of bars.
- Lengths `w h q e s t` (whole … thirty-second), dot `q.`, triplet `e3`, tied inside a bar `h+e`. Rest `zq`. Whole bars of rest `Z`, `Z3`. `%` repeats the last bar.
- After the length: `'` short, `>` accent, `_` joined to the next note (the same pitch = one long note over the bar line), `*` a wanted dissonance.
- `( … )` slur: one breath, one bow. `[D4 F#4 A4]q` chord, `~[…]h` rolled from below. `C#6g` grace note before the next note.
- `ppp pp p mp mf f ff`, `cresc`, `dim` (until the next mark) anywhere in the line, also before the first `|`.
- Chord names: major `D`, `Dm D7 Dmaj7 Dm7 D6 Dm6 Ddim Ddim7 Dm7b5 Daug Dsus4 Dsus2 D7sus4 Dadd9 Dmadd9 D9 Dmaj9 Dm9 D7b9 D7#5 D5 D6/9 D7b5 Dm11 D11 D13`, bass after a slash.

You do not write human mistakes: the player breathes, swells long notes, varies touch and time by itself.

## Check

```bash
node score-tools/check.mjs 0800-0829           # correct and well made?
node score-tools/check.mjs 0800-0829 --table   # key, metre, tempo, players side by side
node score-tools/check.mjs 0804 --balance      # who carries the tune, second by second
node score-tools/check.mjs 0804 --write        # put the minute into the player
node score-tools/roll.mjs roll.png 0804 0827   # a picture of the notes
node score-tools/same-as-site.mjs              # the player holds exactly what the scores say
```
