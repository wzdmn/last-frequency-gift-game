# Submission pack — 2026 Gift Game Jam (itch.io)

- Jam page: https://itch.io/jam/2026-holiday-bash
- **Deadline: Dec 18, 11:59 PM PT = Dec 19, 15:59 Beijing time.** Submit at
  least a day early; do not leave the Bash.tv step to the last evening.
- Game: `index.html` in this folder (single file, offline, no external assets).
- Source repo: https://github.com/wzdmn/last-frequency-gift-game (if published;
  see the build report — if the repo step was blocked, the local folder is the
  source of truth).

## ⚠️ The one rule to respect: "Build your game using Bash.tv"

The jam requires the game to be **built using Bash.tv** and submitted with a
**public playable Bash link** *or* an HTML5 upload on an itch.io page.
Read that carefully: an HTML5 upload satisfies the *submission format*, but
the jam text also says the game must be *built using Bash.tv*. Uploading this
HTML file to itch.io alone may therefore **not** satisfy the Bash requirement,
and an entry that ignores it risks being disqualified.

**Recommended, honest path (do both):**

1. Create a free Bash.tv account (see steps below).
2. In Bash.tv, create/recreate the game there. Practical ways, in order:
   a. If Bash.tv lets you start from / import existing HTML/JS, import
      `index.html` and then make at least your final edits and publish from
      Bash so the public Bash link is genuinely the built game.
   b. If Bash.tv is a prompt/chat builder, paste the game description below
      ("Bash.tv rebuild prompt") and iterate until the Bash version plays
      like this one: drag paths to a runway, 15 landings, snow, story beats,
      ending card. Keep this HTML version as the reference for how it should
      feel, and copy the story/ending text in.
   c. Publish on Bash.tv and copy the **public playable Bash link**.
3. Create the itch.io page (fields below), upload `index.html` as the HTML5
   build (zip it first if itch asks for an archive), **and** put the public
   Bash link at the top of the description and in the jam submission if the
   form has a link field. That covers both readings of the rule.
4. If Bash.tv turns out to be unusable from your network, submit the itch.io
   HTML5 version anyway before the deadline and state plainly in the
   description how it was built — a submitted entry beats a perfect plan,
   but do not claim it was built in Bash if it wasn't.

### Bash.tv rebuild prompt (paste if rebuilding there)

> Build a cozy single-screen HTML5 game called "Last Frequency — a gift for
> the night-shift tower". Night, snow, a small airport with one runway and a
> lit control tower. Planes fly in from the edges; the player drags a path
> from each plane to the glowing runway threshold to land it (mouse + touch),
> or uses Tab to select, arrow keys to steer, Enter to auto-route. Land 15
> planes to win; 3 hearts, lost on collisions or planes leaving unlanded.
> Amber low-fuel planes have a countdown and pay a bonus. Occasional snow
> gusts push planes sideways. Spawn rate and plane speed rise as you land
> more. Short pilot radio messages appear after landings 1, 4, 7, 10, 13.
> Title screen, pause (Space), mute (M), restart (R), synthesized WebAudio
> sounds, score with streak multiplier, and a heartfelt ending card thanking
> night-shift tower controllers. Whole shift under 5 minutes. All art drawn
> in canvas, no external assets.

## Exact itch.io page fields

**Title**
```
Last Frequency — a gift for the night-shift tower
```

**Short description / tagline** (itch.io "short description" field)
```
Guide fifteen flights home through the snow. A 3-minute gift for everyone who keeps the night sky safe.
```

**Classification:** Games
**Kind of project:** HTML
**Release status:** Released
**Pricing:** No payments / free (jam entry — do not set a price)
**Embed size:** 960 × 540, "Click to play" off if offered, mobile friendly: yes,
fullscreen button: enabled.

**Full description** (paste as-is; replace the bracketed Bash line with your
real public Bash link)

```
🎁 A gift game for the 2026 Gift Game Jam

▶ Playable Bash link: [PASTE YOUR PUBLIC BASH.TV LINK HERE]
(The HTML5 build on this page is the same game.)

WHO THIS GIFT IS FOR
For my fellow air-traffic-control cadets, for the tower controllers we are
training to become, and for everyone who works a night shift while the rest
of the world celebrates — the people who stay awake, calm and precise, so
that strangers can come home.

I'm an air traffic control undergraduate at the Civil Aviation University of
China. My days are separation minima, phraseology, and wondering how people
and cargo get home safely. This little game is my thank-you, in advance, to
the person I'll be on some future snowy night shift — and to everyone
already sitting in that tower window.

THE GAME
It is the last night shift before the holiday. Snow is falling, the town
below is lighting its windows, and fifteen flights are still out there,
waiting for a calm voice to bring them home. That voice is yours.

• Drag from any plane to the glowing green runway threshold to draw its way home
• Keep planes apart — red rings mean a conflict
• Amber low-fuel planes pay a bonus if you land them in time
• Snow gusts push everyone sideways; correct gently
• Land all 15 to finish the shift. Three chances. About 2–3 minutes.
• Pilots radio in as the night goes on. Listen to them.

Keyboard: Tab select · ← → steer · Enter auto-route · Space pause · M mute · R restart.
Mouse and touch both work. Sound is synthesized in your browser (mutable).

Made as a gift. No downloads, no accounts — just open the frequency.
```

**Genre:** Simulation (itch genre field; if only one choice, pick Simulation)
**Tags** (itch allows ~10):
```
cozy, air-traffic-control, planes, winter, snow, gift, short, relaxing,
mouse, touch
```
**Community:** leave default (comments on) — jam judges/players like to comment.
**Visibility:** Public (must be public for the jam).

## Screenshot shot list (take 4–5, 960×540 or larger)

1. **Title screen** — panel + snowy airport behind it (the gift framing).
2. **Early shift** — 2–3 planes, one dotted path being drawn to the green threshold.
3. **Busy moment** — 5+ planes, an amber low-fuel plane, a red proximity ring.
4. **Story beat** — a pilot radio message toast over the field.
5. **Ending card** — "ALL FLIGHTS HOME" with score (finish a shift, or land
   15 with auto-route + Enter if you need it fast).
Also grab one **cover image** (itch recommends 630×500): crop the title
screen or a busy-shift shot with the tower and moon visible; keep the game
title text in frame.

## Exact user steps (only you can do these)

1. **itch.io account** — register at https://itch.io/register with your own
   email and a password you set yourself (never share it). Verify the email.
2. **Join the jam** — open https://itch.io/jam/2026-holiday-bash and click
   **Join jam** while logged in.
3. **Bash.tv account** — register at Bash.tv with your own email/password,
   then follow "Recommended, honest path" above to build/publish there and
   copy the **public playable Bash link**. Test the link in a private/incognito
   window to confirm it plays without login.
4. **Create the itch.io project** — Dashboard → Create new project; paste the
   fields above; upload `index.html` (zip it as `last-frequency.zip` first if
   itch asks for an archive — the zip must contain `index.html` at its root);
   tick "This file will be played in the browser"; set embed 960×540;
   add screenshots + cover; set visibility Public; Save.
5. **Playtest the itch page** in an incognito window: title → drag a plane →
   land it → pause/mute/restart. Fix the embed size if it looks stretched.
6. **Submit to the jam** — on the jam page, **Submit your project**, select
   the Last Frequency page, and include the Bash link if there's a field for
   it (it's also at the top of the description). Submit **before Dec 19,
   15:59 Beijing** — ideally Dec 18.
7. **Prize note** — prizes are $1,000 / $600 / $400 via Tremendous. If you
   place, claim with your own details when contacted; China is not on
   Tremendous' unsupported list per the jam info, but check the claim email's
   terms when it arrives. Never pay anything to claim a prize.

## Pre-submit checklist

- [ ] Public Bash link works logged-out
- [ ] itch page is Public and plays in incognito
- [ ] Description says who the gift is for (it does, above)
- [ ] Screenshots + cover uploaded
- [ ] Submitted via the jam page (not just published) before Dec 19 15:59 Beijing
