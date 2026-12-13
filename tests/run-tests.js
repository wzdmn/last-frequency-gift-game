'use strict';
/* Tests for Last Frequency. Extracts the embedded <script> from index.html,
   syntax-checks it, loads its pure logic in Node (no DOM), and simulates
   flights. Run: node tests/run-tests.js */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const htmlPath = path.join(__dirname, '..', 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
let pass = 0, fail = 0;
function ok(cond, name) {
  if (cond) { pass++; console.log('  ok   ' + name); }
  else { fail++; console.log('  FAIL ' + name); }
}
function near(a, b, eps) { return Math.abs(a - b) <= (eps || 1e-9); }

/* --- file-level checks --- */
ok(html.includes('<title>Last Frequency'), 'title present');
ok(!/https?:\/\//.test(html), 'no external URLs (fully offline, no CDN)');
ok(!/<img|<link|@import|url\(/.test(html), 'no external assets');
ok(html.includes('id="game"'), 'canvas present');
ok(html.includes('btnMute') && html.includes('btnPause') && html.includes('btnRestart'),
   'pause / mute / restart buttons present');
ok(html.includes('pointerdown') && html.includes('pointermove'), 'mouse+touch drag input wired');
ok(html.includes('AudioContext'), 'WebAudio sound present');
ok(html.length > 15000, 'game file is substantial (' + html.length + ' bytes)');

/* --- extract + syntax-check embedded JS --- */
const m = html.match(/<script>([\s\S]*)<\/script>/);
ok(!!m, 'embedded script found');
const tmp = path.join(os.tmpdir(), 'last-frequency-extracted.js');
fs.writeFileSync(tmp, m[1]);
let syntaxOk = true;
try { execFileSync(process.execPath, ['--check', tmp], { stdio: 'pipe' }); }
catch (e) { syntaxOk = false; console.log(String(e.stderr || e)); }
ok(syntaxOk, 'node --check on extracted script');

const G = require(tmp);

/* --- pure logic --- */
ok(G.clamp(5, 0, 3) === 3 && G.clamp(-1, 0, 3) === 0 && G.clamp(2, 0, 3) === 2, 'clamp');
ok(near(G.dist({ x: 0, y: 0 }, { x: 3, y: 4 }), 5), 'dist 3-4-5');
ok(near(G.angleDiff(0, Math.PI / 2), Math.PI / 2), 'angleDiff quarter turn');
ok(Math.abs(G.angleDiff(3.0, -3.0)) < 0.3, 'angleDiff wraps across +/-PI');
ok(near(G.turnToward(0, 1, 0.25), 0.25), 'turnToward caps turn rate');
ok(near(G.turnToward(0, 0.1, 0.25), 0.1), 'turnToward snaps when close');
ok(G.spawnInterval(0) > G.spawnInterval(7) && G.spawnInterval(7) > G.spawnInterval(14),
   'difficulty ramp: spawns get faster');
ok(G.spawnInterval(99) >= 2.3, 'spawn interval has a floor');
ok(G.planeSpeed(10, false) > G.planeSpeed(0, false), 'planes speed up as shift goes on');
ok(G.planeSpeed(5, true) > G.planeSpeed(5, false), 'urgent planes are faster');
ok(G.comboMultiplier(0) === 1 && G.comboMultiplier(3) === 1.5 && G.comboMultiplier(99) === 3,
   'combo multiplier steps and caps');
ok(G.scoreLanding({ urgent: false, streak: 0, pathLength: 900 }) === 100, 'base landing = 100');
ok(G.scoreLanding({ urgent: true, streak: 0, pathLength: 900 }) === 160, 'urgent bonus +60');
ok(G.scoreLanding({ urgent: false, streak: 0, pathLength: 300 }) === 125, 'smooth-path bonus +25');
ok(G.scoreLanding({ urgent: true, streak: 6, pathLength: 300 }) === 370, 'bonuses stack with combo');
ok(/^[A-Z0-9]{2}\d{4}$/.test(G.makeCallsign(() => 0)), 'callsign format (first)');
ok(/^[A-Z0-9]{2}\d{4}$/.test(G.makeCallsign(() => 0.9999)), 'callsign format (last)');
ok(G.isNearRunway({ x: G.RUNWAY.thresholdX, y: G.RUNWAY.y }), 'threshold is near runway');
ok(!G.isNearRunway({ x: 100, y: 100 }), 'far corner is not near runway');
ok(G.WIN_LANDINGS === 15, 'win at 15 landings (under 5 minutes)');
ok(G.STORY.length === 5 && G.STORY.every((s, i) => i === 0 || s.at > G.STORY[i - 1].at),
   'five story beats in order');
ok(G.STORY[G.STORY.length - 1].at < G.WIN_LANDINGS, 'last story beat lands before the win');

/* --- collision rules --- */
const a = { x: 100, y: 100, state: 'flying' }, b = { x: 115, y: 100, state: 'flying' };
const c = { x: 160, y: 100, state: 'flying' }, d = { x: 105, y: 100, state: 'landing' };
ok(G.isCollision(a, b), 'planes 15px apart collide');
ok(!G.isCollision(a, c) && G.isNearWarning(a, c), 'planes 60px apart warn but do not collide');
ok(!G.isCollision(a, d), 'a landing plane cannot collide');
ok(G.outOfBounds({ x: -100, y: 200 }) && !G.outOfBounds({ x: 480, y: 270 }), 'outOfBounds');

/* --- simulated flight: auto-route from three spawn sides must land --- */
function simulate(start) {
  const p = Object.assign({ angle: 0, speed: 60, state: 'flying', scale: 1, toRunway: true }, start);
  p.path = G.autoRoute(p);
  for (let t = 0; t < 60 * 45 && p.state !== 'landed'; t++) G.stepPlane(p, 1 / 60, { x: 0, y: 0 });
  return p;
}
[{ x: -20, y: 140 }, { x: 480, y: -20 }, { x: 980, y: 160 }, { x: 200, y: 380 }].forEach((s, i) => {
  const p = simulate(s);
  ok(p.state === 'landed', 'auto-routed flight ' + (i + 1) + ' from (' + s.x + ',' + s.y + ') lands');
  ok(Math.abs(p.y - G.RUNWAY.y) < 2, '  ...on the runway centreline');
});
const route = G.autoRoute({ x: 100, y: 100 });
ok(route.length === 15, 'autoRoute returns 15 points');
ok(near(route[route.length - 1].y, G.RUNWAY.y), 'autoRoute ends on runway heading');
ok(G.pathLengthOf([{ x: 3, y: 4 }], { x: 0, y: 0 }) === 5, 'pathLengthOf');

/* --- straight flight + wind drift --- */
const p2 = { x: 0, y: 0, angle: 0, speed: 100, state: 'flying', path: [], toRunway: false };
G.stepPlane(p2, 1, { x: 0, y: 10 });
ok(near(p2.x, 100) && near(p2.y, 10), 'stepPlane moves + wind drift applies');
const p3 = { x: 0, y: 0, angle: 0, speed: 100, state: 'landed', path: [] };
G.stepPlane(p3, 1, null);
ok(p3.x === 0, 'landed plane does not move');

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
