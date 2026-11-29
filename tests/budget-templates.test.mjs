import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  FEATURE_FILM_ITEMS, SHORT_FILM_ITEMS, COMMERCIAL_ITEMS,
  buildScriptBudget, classifyCast, baseLocation, estimateShootDays,
} from '../src/legacy/budgetTemplates.js';
import { parseScriptFile } from '../src/legacy/scriptBreakdownParser.js';

// The app's department list and units, read from the app so the test can't drift from it.
const app = fs.readFileSync(path.resolve('src/legacy/LegacyApp.jsx'), 'utf8');
const DEPTS = JSON.parse(app.match(/const DEPTS=(\[[^\]]*\]);/)[1]);
const UNITS = ['day', 'week', 'flat', 'person', 'item'];
const TEMPLATES = { feature: FEATURE_FILM_ITEMS, short: SHORT_FILM_ITEMS, commercial: COMMERCIAL_ITEMS };
// Departments a source budget genuinely has no section for. Script-specific SFX lines are added on upload.
const NOT_IN_SOURCE = {
  feature: [],
  short: ['R - SFX & Stunts'],                                   // Elektra has no SFX/stunts section
  commercial: ['L - Sound Equipment', 'R - SFX & Stunts'],       // Bardar books sound crew + kit as one line
};

for (const [name, items] of Object.entries(TEMPLATES)) {
  test(`${name} template runs A (Research & Development) to Z (Sales & Distribution)`, () => {
    const depts = new Set(items.map(i => i.dept));
    for (const d of DEPTS) assert.ok(depts.has(d) || NOT_IN_SOURCE[name].includes(d), `${name} is missing ${d}`);
    for (const i of items) {
      assert.ok(DEPTS.includes(i.dept), `${name}: unknown department ${i.dept}`);
      assert.ok(UNITS.includes(i.unit), `${name}: unknown unit ${i.unit} on ${i.description}`);
      assert.equal(i.rate, 0, `${name}: template rates are left for the producer`);
    }
    assert.equal(items[0].dept, 'A - Research & Development');
    assert.equal(items.at(-1).dept, 'Z - Sales & Distribution');
  });
}

const SCRIPT = `
1 EXT. RIVERTOWN TRAIN STATION – NIGHT 1
Traders pack up their goods. The train rolls in and passengers alight.
KELECHI
Help me with this box.
OBINNA
I have it.
OLD WOMAN
How much?
2 INT. KELECHI'S HOUSE (LIVING-ROOM) - DAY 2
Kelechi and Obinna eat in silence.
KELECHI
Eat.
OBINNA
I am eating.
3 EXT. KELECHI'S HOUSE (COMPOUND) - DAY 3
Soldiers march past with rifles. Gunshots ring out.
SOLDIER 1
Move!
KELECHI
Run!
4 EXT. MARKET - DAY 4
A taxi waits. Obinna argues with Chidi.
CHIDI
You owe me.
OBINNA
Tomorrow.
`;

test('classifyCast splits lead, support, talking extras and background', () => {
  const { scenes } = parseScriptFile(SCRIPT, 'script.txt');
  const tiers = classifyCast(scenes);
  assert.deepEqual(tiers.lead.map(c => c.name), ['KELECHI', 'OBINNA']);
  assert.deepEqual(tiers.support.map(c => c.name), ['CHIDI']);
  assert.deepEqual(tiers.talkingExtras.map(c => c.name).sort(), ['OLD WOMAN', 'SOLDIER 1']);
  assert.deepEqual(tiers.background.map(c => c.name).sort(), ['Passengers', 'Soldiers', 'Traders']);
});

test('buildScriptBudget tailors the template to the script', () => {
  const { scenes } = parseScriptFile(SCRIPT, 'script.txt');
  const lines = buildScriptBudget({ baseItems: FEATURE_FILM_ITEMS, scenes, type: 'Feature Film' });
  const F = lines.filter(l => l.dept === 'F - Talents').map(l => l.description);

  // Cast listed by tier under the talent department, placeholders gone
  assert.ok(F.includes('Lead — KELECHI (3 scenes)'));
  assert.ok(F.includes('Lead — OBINNA (3 scenes)'));
  assert.ok(F.includes('Support — CHIDI (1 scene)'));
  assert.ok(F.some(d => d.startsWith('Talking extra — SOLDIER 1')));
  assert.ok(F.some(d => d.startsWith('Background — Traders')));
  assert.ok(!F.includes('Lead cast') && !F.includes('Background actors'));

  // One line per location (sub-rooms merged) and per picture vehicle
  const O = lines.filter(l => l.dept === 'O - Location').map(l => l.description);
  assert.ok(O.includes("Location — KELECHI'S HOUSE (2 scenes)"));
  assert.ok(!O.includes('Location fees'));
  const N = lines.filter(l => l.dept === 'N - Set & Prop Expenses').map(l => l.description);
  assert.ok(N.some(d => d.startsWith('Picture vehicle — Train')));
  assert.ok(N.some(d => d.startsWith('Picture vehicle — Taxi')));

  // Script-specific needs only when the script has them
  const R = lines.filter(l => l.dept === 'R - SFX & Stunts').map(l => l.description);
  assert.ok(R.some(d => d.startsWith('Armourer & prop weapons (scenes 3)')));
  assert.ok(!lines.some(l => l.description.startsWith('Intimacy coordinator')));

  // Still a complete A–Z budget, in order, with clean rows the database accepts
  const order = lines.map(l => l.dept);
  assert.equal(new Set(order).size, 26);
  for (let i = 1; i < order.length; i++) assert.ok(order[i] >= order[i - 1] || order[i - 1].startsWith('F') || order[i - 1].startsWith('E'), `out of order at ${lines[i].description}`);
  for (const l of lines) {
    assert.ok(!('slot' in l) && !('keep' in l));
    assert.equal(l.lockDept, true);
    if (l.unit === 'flat') assert.equal(l.qty, 1, `flat line with qty ${l.qty}: ${l.description}`);
  }
});

test('buildScriptBudget keeps placeholders when the script has nothing to fill them', () => {
  const lines = buildScriptBudget({ baseItems: SHORT_FILM_ITEMS, scenes: [], type: 'Short Film' });
  const F = lines.filter(l => l.dept === 'F - Talents').map(l => l.description);
  assert.deepEqual(F, ['Lead cast', 'Support cast', 'Background actors']);
  assert.ok(!lines.some(l => l.description === 'Picture vehicle rental'), 'no vehicles in the script → no vehicle line');
});

test('commercial follows the Bardar Brandy budget and is tailored to the script', () => {
  const descs = COMMERCIAL_ITEMS.map(i => i.description);
  for (const d of ['Producer', 'Director', '1st assistant director', 'DOP', 'Camera', 'Gaffer + best boy',
    'Art director, crew & set-up', 'Stylist', 'Protocol officers (2)', 'Studio', 'Kiosk', 'Graphics',
    'Title sequence', 'Music', 'Sound pack', 'Campaign photography', 'Editor', 'Colorist', 'Final mix', 'Hard drives, etc.']) {
    assert.ok(descs.includes(d), `Bardar line missing: ${d}`);
  }

  const { scenes } = parseScriptFile(SCRIPT, 'script.txt');
  const lines = buildScriptBudget({ baseItems: COMMERCIAL_ITEMS, scenes, type: 'Branded Content' });
  const F = lines.filter(l => l.dept === 'F - Talents').map(l => l.description);
  assert.ok(F.includes('Talent usage & buy-out rights'));
  assert.ok(F.includes('Voice-over artist'));
  assert.ok(F.includes('Lead — KELECHI (3 scenes)'));
  assert.ok(!F.includes('Models (5)'));
  const O = lines.filter(l => l.dept === 'O - Location').map(l => l.description);
  assert.ok(!O.includes('Studio') && !O.includes('Kiosk'), 'script locations replace the studio/kiosk placeholders');
  assert.ok(O.some(d => d.startsWith('Location — MARKET')));
  // A short commercial shoot: day lines scale to 1 day, not the feature's weeks
  assert.equal(lines.find(l => l.description === 'DOP').qty, 1);
});

test('shoot days and locations helpers', () => {
  assert.equal(baseLocation("THE NNAJI FAMILY HOUSE (ROOF TOP)"), 'NNAJI FAMILY HOUSE');
  assert.equal(baseLocation('OSAGIE’S HOUSE (ROOM)'), "OSAGIE'S HOUSE");
  const scenes = Array.from({ length: 80 }, (_, i) => ({ sceneNumber: String(i + 1), pages8: 11 }));
  assert.equal(estimateShootDays(scenes, 'Feature Film'), 22);  // 110 pages at 5 a day
  assert.equal(estimateShootDays(scenes, 'Short Film'), 28);
  assert.equal(estimateShootDays(scenes.slice(0, 6), 'Branded Content'), 1);
});
