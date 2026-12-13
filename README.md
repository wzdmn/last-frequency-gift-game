# Last Frequency — a gift for the night-shift tower

A tiny, warm air-traffic-control game made as a gift for the people who keep
the night sky safe: tower controllers, ATC cadets, and everyone who has ever
stayed awake so strangers could come home.

It is the last night shift before the holiday. Snow is falling, the town below
is lighting its windows, and fifteen flights are still out there waiting for a
calm voice to bring them home. That voice is yours.

**Play time:** about 2–3 minutes a shift (well under 5). Replayable for score.

## How to play

- **Drag** (mouse or touch) from any plane to the glowing green runway
  threshold to draw its path home.
- Keep planes apart — red rings mean two aircraft are too close.
- **Amber planes** are low on fuel: land them before their timer runs out for
  a bonus, or they divert.
- **Snow gusts** periodically push every plane sideways; correct gently.
- Land **15 flights** to finish the shift. You have 3 chances; a collision or
  a plane leaving your airspace unlanded costs one.
- Smooth, short paths and landing streaks multiply your score.

### Keyboard

| Key | Action |
|---|---|
| `Tab` | Select next plane |
| `←` / `→` (or `A` / `D`) | Steer selected plane |
| `Enter` | Auto-route selected plane to the runway |
| `Space` / `P` / `Esc` | Pause |
| `M` | Mute |
| `R` | Restart shift |

On-screen Pause / Sound / Restart buttons are provided too.

## Running it

Open `index.html` in any modern browser. That's it — one self-contained file,
no build step, no external assets, no CDN, works fully offline. All art is
drawn in canvas and all sound is synthesized with WebAudio.

To embed on itch.io: upload `index.html` as an HTML5 game (zip it if the
upload form asks for an archive) and set the embed size to 960×540 (it scales
responsively).

## Tests

```sh
node tests/run-tests.js
```

49 checks: file/offline guarantees, `node --check` on the embedded script,
pure-logic units (scoring, difficulty ramp, collisions, callsigns), and
simulated auto-routed flights from four spawn points that must all land on
the runway centreline.

## Who this gift is for

For my fellow air-traffic-control cadets and the tower controllers we'll
become — and for anyone working a night shift while the rest of the world
celebrates. Made by an ATC undergraduate who spends his days thinking about
how people and cargo get home safely.

## License

MIT — see `LICENSE`. Original code, art, text, and synthesized sound.
