/* ── A–Z budget templates for NKÒ ──
   Every template runs A (Research & Development) → Z (Sales & Distribution), using the same
   department codes as the rest of the app, so the Budget view's Above the Line (A–C, E, F) /
   Below the Line / Contingency (V) split works on them unchanged.

   - FEATURE_FILM_ITEMS   built from the OBI AGU feature budget (BUDGET BREAKDOWN sheet)
   - SHORT_FILM_ITEMS     built from the Elektra short-film budget
   - COMMERCIAL_ITEMS     built from the Bardar Brandy campaign budget

   Rates are 0 on purpose: these are structures, not one production's fees. Quantities that depend
   on the shoot length are 1 here and are scaled by buildScriptBudget() when a script is uploaded.

   Lines marked `slot` are placeholders that buildScriptBudget() replaces with what the script
   actually contains (cast by tier, locations, picture vehicles).
*/

const L = (dept, description, unit = 'flat', qty = 1, extra = {}) => ({ dept, description, qty, unit, rate: 0, ...extra });

const A = 'A - Research & Development';
const B = 'B - Script & Story';
const C = 'C - Pre-Production Expenses';
const D = 'D - Production Team';
const E = 'E - Creative Team';
const F = 'F - Talents';
const G = 'G - Camera & Grip Team';
const H = 'H - Camera & Grip Equipment';
const I = 'I - Light & Power Team';
const J = 'J - Light & Power Equipment';
const K = 'K - Sound Team';
const LS = 'L - Sound Equipment';
const M = 'M - Art Team';
const N = 'N - Set & Prop Expenses';
const O = 'O - Location';
const P = 'P - Wardrobe';
const Q = 'Q - Makeup & Hair';
const R = 'R - SFX & Stunts';
const S = 'S - Production Logistics';
const T = 'T - Hospitality & Welfare';
const U = 'U - Overhead & General Expenses';
const V = 'V - Production Support';
const W = 'W - Post-Production Team';
const X = 'X - Post-Production Expenses';
const Y = 'Y - PR & Marketing';
const Z = 'Z - Sales & Distribution';

/* ── Feature film (OBI AGU) ── */
export const FEATURE_FILM_ITEMS = [
  // A. Development
  L(A, 'Research & development'),
  L(A, 'Research materials & archival references'),
  L(A, 'Development workshop fees'),
  L(A, 'Writers workshop fees'),
  L(A, 'Translator'),
  // B. Script
  L(B, 'Writers'),
  L(B, 'Script consultant / editor'),
  L(B, 'Script hard copies'),
  L(B, 'Copyright registration'),
  // C. Pre-production
  L(C, 'Casting — Nigeria'),
  L(C, 'Rehearsals'),
  L(C, 'Table read'),
  L(C, 'Location recce'),
  L(C, 'Scheduling'),
  // E. Producers & directors (Above the Line)
  L(E, 'Executive producer'),
  L(E, 'Producer'),
  L(E, 'Line producer'),
  L(E, 'Director'),
  L(E, "Director's assistant"),
  // F. Talent — replaced by the script's cast when a script is uploaded
  L(F, 'Lead cast', 'flat', 1, { slot: 'talent' }),
  L(F, 'Support cast', 'flat', 1, { slot: 'talent' }),
  L(F, 'Day players / talking extras', 'day', 1, { slot: 'talent' }),
  L(F, 'Featured background actors', 'day', 1, { slot: 'talent' }),
  L(F, 'Background actors', 'day', 1, { slot: 'talent' }),
  // D. Production staff, ADs & continuity
  L(D, 'Associate producer — prep/shoot/wrap'),
  L(D, 'Production manager — prep/shoot/wrap'),
  L(D, 'Production coordinator — prep/shoot/wrap'),
  L(D, 'Production admin'),
  L(D, 'Production assistants — shoot', 'week'),
  L(D, 'Cast coordinator — shoot'),
  L(D, "Extras coordinator — shoot"),
  L(D, '1st AD — prep/shoot', 'week'),
  L(D, '2nd AD — shoot', 'week'),
  L(D, '3rd AD — shoot', 'day'),
  L(D, 'Script supervisor / continuity', 'week'),
  L(D, 'Location manager', 'week'),
  L(D, 'Location scout', 'week'),
  // G. Camera crew & data
  L(G, 'Director of photography — shoot'),
  L(G, 'Camera overtime', 'day'),
  L(G, '1st AC / focus puller — prep/shoot/wrap'),
  L(G, '2nd assistant camera — prep/shoot/wrap'),
  L(G, '2nd camera / VT assistant'),
  L(G, 'Camera technician', 'day'),
  L(G, 'DIT — prep/shoot/wrap', 'week'),
  L(G, 'DIT assistant', 'week'),
  L(G, 'Key grip — prep/shoot/wrap', 'week'),
  L(G, 'Grip best boy — shoot', 'week'),
  L(G, 'Grip assistants — shoot', 'week'),
  // H. Camera & grip equipment
  L(H, 'Cinema camera bodies (×2)', 'day'),
  L(H, 'Full-frame cine prime lens set', 'day'),
  L(H, 'Cine zoom lens', 'day'),
  L(H, 'Stabiliser / gimbal (Ronin, Tilta Float)', 'day'),
  L(H, 'Media: SSD cards & reader', 'day'),
  L(H, 'Director & focus monitors', 'day'),
  L(H, 'Follow-focus kit', 'day'),
  L(H, 'Filters: polariser & ND set', 'day'),
  L(H, 'Matte boxes', 'day'),
  L(H, 'Headset comms', 'day'),
  L(H, 'Wireless video transmitters (Teradek)', 'day'),
  L(H, 'Mag-liner / camera cart', 'week'),
  L(H, 'Tripods, baby legs & hi-hat with fluid head', 'day'),
  L(H, 'Dolly & track', 'day'),
  L(H, 'Shoulder rig', 'day'),
  L(H, 'Suction cups & car mount', 'day'),
  L(H, 'Slider', 'day'),
  L(H, 'Grip kit: apple boxes, clamps, straps, magic arms, wedges, sandbags', 'day'),
  L(H, 'Crane'),
  L(H, 'Process truck'),
  L(H, 'Camera consumables'),
  L(H, 'Grip consumables'),
  L(H, 'Camera box rentals', 'week'),
  // I. Lighting crew
  L(I, 'Gaffer — prep/shoot/wrap', 'week'),
  L(I, 'Best boy — prep/shoot/wrap', 'week'),
  L(I, 'Best boy 2', 'week'),
  L(I, 'Sparks', 'week'),
  L(I, 'Generator operator', 'week'),
  L(I, 'Pre-lighting team'),
  // J. Lighting & power equipment
  L(J, 'LED / soft light package', 'day'),
  L(J, 'Tube lights', 'day'),
  L(J, 'HMI package', 'day'),
  L(J, 'Haze machines', 'day'),
  L(J, 'Light stands: C-stands, combos, low boys, giant stands, boom arm', 'day'),
  L(J, 'Frames & rags: silks, bounce, solids, flags', 'day'),
  L(J, 'Grip support: clamps, magic arms, poly boards', 'day'),
  L(J, '100KVA generator incl. distribution, truck & driver', 'day'),
  L(J, '50KVA generator incl. distribution, truck & driver', 'day'),
  L(J, 'Power cables, distro & sockets', 'day'),
  L(J, 'V-lock batteries & D-tap', 'day'),
  L(J, 'Cherry picker', 'day'),
  L(J, 'Gels, diffusion & consumables'),
  L(J, 'Generator fuel', 'day'),
  L(J, 'Equipment bus', 'day'),
  // K. Sound crew
  L(K, 'Sound mixer — prep & shoot'),
  L(K, 'Assistant sound engineer — prep & shoot', 'week'),
  L(K, 'Boom swinger — shoot', 'week'),
  // L. Sound equipment
  L(LS, 'Location sound mixer / recorder & accessories', 'day'),
  L(LS, 'Shotgun microphones', 'day'),
  L(LS, 'Boom poles with wind shields', 'day'),
  L(LS, 'Lavalier microphones', 'day'),
  L(LS, 'Radio mic body packs', 'day'),
  L(LS, 'Wireless timecode generators', 'day'),
  L(LS, 'Director & producer monitoring headsets', 'day'),
  L(LS, 'On-camera reference sound', 'day'),
  L(LS, 'Batteries'),
  L(LS, 'Tape & belts'),
  // M. Art team
  L(M, 'Production designer — prep/shoot/wrap', 'week'),
  L(M, 'Production design coordinator', 'week'),
  L(M, 'Assistant art director — shoot', 'week'),
  L(M, 'Art department runner — shoot', 'week'),
  L(M, 'Graphic designer — prep & shoot', 'week'),
  L(M, 'Set decorator', 'week'),
  L(M, 'Set assistant & standby — shoot', 'week'),
  L(M, 'Props master — prep/shoot/wrap', 'week'),
  L(M, 'Standby props — prep/shoot/wrap', 'week'),
  // N. Set, props & picture vehicles
  L(N, 'Set dressing hire & purchasing'),
  L(N, 'Props hire & purchasing'),
  L(N, 'Market allowance'),
  L(N, 'Border allowance'),
  L(N, 'Art department box rentals', 'week'),
  L(N, 'Picture vehicles', 'day', 1, { slot: 'vehicles' }),
  L(N, 'Picture vehicle fuel allowance'),
  // O. Locations
  L(O, 'Location fees', 'day', 1, { slot: 'locations' }),
  L(O, 'Film permits'),
  L(O, 'Permissions & town council payouts'),
  // P. Wardrobe
  L(P, 'Stylist / costume designer — prep/shoot/wrap'),
  L(P, 'Wardrobe manager — prep/shoot/wrap', 'week'),
  L(P, 'Wardrobe mistress — prep/shoot/wrap', 'week'),
  L(P, 'Wardrobe standby — shoot', 'week'),
  L(P, 'Lead wardrobe manufacturing & materials'),
  L(P, 'Support wardrobe manufacturing & hire'),
  L(P, 'Laundry allowance'),
  // Q. Make-up & hair
  L(Q, 'Key make-up artist — prep/shoot/wrap'),
  L(Q, 'Make-up assistant', 'week'),
  L(Q, 'Special effects make-up', 'week'),
  L(Q, 'Make-up supplies'),
  L(Q, 'SFX make-up supplies'),
  L(Q, 'Lead hair dresser — prep/shoot/wrap', 'week'),
  L(Q, 'Assistant hair dresser — shoot', 'week'),
  L(Q, 'Hair consumables'),
  // R. SFX & stunts (script-specific lines are added by buildScriptBudget)
  L(R, 'Stunt director'),
  L(R, 'Emergency services standby', 'week'),
  // S. Transport
  L(S, 'Drivers — production & art department', 'week'),
  L(S, 'Drivers', 'week'),
  L(S, 'Production van', 'day'),
  L(S, 'Artist vehicle', 'day'),
  L(S, 'Director / DOP vehicle', 'day'),
  L(S, 'Crew coaster bus (30-seater)', 'day'),
  L(S, 'Camera van', 'day'),
  L(S, 'Light & grip truck', 'day'),
  L(S, 'Wardrobe van', 'day'),
  L(S, 'Glam team van', 'day'),
  L(S, 'Art department van', 'day'),
  L(S, 'Unit van', 'day'),
  L(S, 'Location scout vehicle', 'day'),
  L(S, 'Fuel allowance — cars', 'day'),
  L(S, 'Fuel allowance — vans, SUVs & bus', 'day'),
  L(S, 'Transport allowance'),
  L(S, 'Flights'),
  // T. Set operations, catering & accommodation
  L(T, 'Unit set captain'),
  L(T, 'On-set unit assistants', 'week'),
  L(T, 'Security', 'week'),
  L(T, 'Unit package', 'week'),
  L(T, 'Two-way radios & headsets', 'week'),
  L(T, 'Portable toilets', 'day'),
  L(T, 'Set nurse'),
  L(T, 'Medical kit (on-set & office)'),
  L(T, 'Crew catering — shoot (incl. weekends)', 'day'),
  L(T, 'Cast catering', 'day'),
  L(T, 'Water, soft drinks, coffee & tea'),
  L(T, 'Ice (for cooling)', 'day'),
  L(T, 'Craft services — crew', 'day'),
  L(T, 'Craft services — cast & day players', 'day'),
  L(T, 'Food delivery', 'day'),
  L(T, 'Background actors meals & water', 'day'),
  L(T, 'Accommodation — key cast', 'day'),
  L(T, 'Accommodation — above-the-line crew', 'day'),
  L(T, 'Accommodation — crew', 'day'),
  // U. Office & general
  L(U, 'Phones, telephone & data'),
  L(U, 'Courier / uploads'),
  L(U, 'Production office rental'),
  L(U, 'Office supplies'),
  // V. Legal, insurance & bond
  L(V, 'Legal fees'),
  L(V, 'Audit fees'),
  L(V, 'Bank fees'),
  L(V, 'Insurance — production package'),
  L(V, 'Completion bond'),
  L(V, 'VAT & withholding tax'),
  // W. Post-production team
  L(W, 'Post-production supervisor'),
  L(W, 'Sync & assembly editor', 'week'),
  L(W, 'Editor', 'week'),
  L(W, 'Online / conform editor', 'day'),
  L(W, 'Colourist', 'day'),
  L(W, 'VFX supervision & round trips'),
  L(W, 'Dialogue editor'),
  L(W, 'Sound FX editor'),
  L(W, 'Foley artist'),
  L(W, 'Re-recording mixer'),
  L(W, 'Composer — original score'),
  L(W, 'Post crew catering'),
  // X. Post-production expenses
  L(X, 'RAID storage drives'),
  L(X, 'Portable shuttle drives'),
  L(X, 'Lab & data-management software'),
  L(X, 'Editing software licences'),
  L(X, 'Online / conform system', 'day'),
  L(X, 'Grade system', 'day'),
  L(X, 'Cinema grade tweak'),
  L(X, 'VFX'),
  L(X, 'Titles & opening sequence'),
  L(X, 'End credits'),
  L(X, 'ADR'),
  L(X, 'Spotting'),
  L(X, 'Foley recording'),
  L(X, 'Premix'),
  L(X, 'Final mix — 5.1 & stereo'),
  L(X, 'M&E, DME & PM creation & delivery'),
  L(X, 'Music buy-out & library music'),
  L(X, 'Colour & mix reviews'),
  L(X, 'Internal QC'),
  L(X, 'Backup power'),
  // Y. Publicity & marketing
  L(Y, 'Stills photographer'),
  L(Y, 'BTS package'),
  L(Y, 'Marketing shoot'),
  L(Y, 'Marketing material design & development'),
  L(Y, 'Trailer edit'),
  L(Y, 'Trailer mix'),
  L(Y, 'Poster & key art'),
  L(Y, 'Premiere & press screening'),
  // Z. Deliverables, sales & distribution
  L(Z, '4K texted & textless masters'),
  L(Z, 'Trailer masters'),
  L(Z, 'QC & final deliveries'),
  L(Z, 'Subtitles, SDH & translations'),
  L(Z, 'DCP mastering & cinema delivery drive'),
  L(Z, 'Festival submissions'),
  L(Z, 'Sales agent & distribution fees'),
  L(Z, 'Archiving: masters, MP4s & DCP'),
];

/* ── Short film (Elektra) ── */
export const SHORT_FILM_ITEMS = [
  L(A, 'Research & references'),
  L(B, 'Script writer'),
  L(B, 'Script printing'),
  L(C, 'Recce meeting'),
  L(C, 'Casting & auditions'),
  L(C, 'Rehearsals'),
  L(E, 'Producer'),
  L(E, 'Director'),
  L(E, 'Assistant director'),
  L(F, 'Lead cast', 'flat', 1, { slot: 'talent' }),
  L(F, 'Support cast', 'flat', 1, { slot: 'talent' }),
  L(F, 'Background actors', 'day', 1, { slot: 'talent' }),
  L(D, 'Production manager'),
  L(D, 'Production assistant', 'day'),
  L(D, 'Script supervisor', 'day'),
  L(G, 'Director of photography (DP)', 'day'),
  L(G, 'First AC', 'day'),
  L(G, 'Second AC', 'day'),
  L(G, 'Drone operator', 'day'),
  L(G, 'Key grip', 'day'),
  L(H, 'Camera package rental', 'day'),
  L(I, 'Gaffer', 'day'),
  L(I, 'Best boy', 'day'),
  L(J, 'Lighting kit rental', 'day'),
  L(J, 'Generator & fuel', 'day'),
  L(K, 'Sound mixer', 'day'),
  L(K, 'Boom swinger', 'day'),
  L(K, 'Sound utility', 'day'),
  L(LS, 'Sound equipment rental', 'day'),
  L(M, 'Art director'),
  L(M, 'Art assistant', 'day'),
  L(M, 'Props master'),
  L(N, 'Props'),
  L(N, 'Set dressing'),
  L(N, 'Picture vehicle rental', 'day', 1, { slot: 'vehicles' }),
  L(O, 'Location fees', 'day', 1, { slot: 'locations' }),
  L(O, 'Location permits'),
  L(P, 'Costume / wardrobe'),
  L(P, 'Wardrobe assistant', 'day'),
  L(P, 'Principal cast costumes'),
  L(Q, 'Make-up artist', 'day'),
  L(Q, 'Make-up assistant', 'day'),
  L(S, 'Equipment transport', 'day'),
  L(S, 'Cast & crew transport', 'day'),
  L(T, 'Meals', 'day'),
  L(T, 'Water', 'day'),
  L(T, 'Accommodation', 'day'),
  L(T, 'Medic', 'day'),
  L(U, 'Communication & data'),
  L(V, 'Insurance'),
  L(W, 'Edit'),
  L(W, 'Colour'),
  L(W, 'Sound design'),
  L(W, 'Final mix'),
  L(X, 'Storage drives'),
  L(X, 'Music licensing'),
  L(Y, 'BTS'),
  L(Y, 'Stills & poster'),
  L(Z, 'Festival submissions'),
  L(Z, 'Screening masters & deliverables'),
];

/* ── TV / online commercial (Bardar Brandy campaign) ──
   Built from the Bardar Brandy campaign budget (sections A Producer … R Overheads), mapped onto
   the A–Z departments. Bardar has no research, script, pre-production, insurance or distribution
   sections; the short lines marked "added" give every template the same A → Z start and finish. */
export const COMMERCIAL_ITEMS = [
  L(A, 'Treatment, mood board & creative research'),                 // added
  L(B, 'Script / concept & storyboard'),                               // added
  L(C, 'Casting, recce & pre-production meeting (PPM)'),               // added
  // A. Producer · B. Director
  L(E, 'Producer'),
  L(E, 'Director'),
  // C. Talent — replaced by the script's cast when a script is uploaded
  L(F, 'Models (5)', 'flat', 1, { slot: 'talent' }),
  L(F, 'Extras — background audience (20)', 'day', 1, { slot: 'talent' }),
  L(F, 'Talent usage & buy-out rights', 'flat', 1, { keep: true }),  // added
  L(F, 'Voice-over artist', 'flat', 1, { keep: true }),              // added
  // B. Director (cont.) · D. Production staff
  L(D, '1st assistant director', 'day'),
  L(D, 'Production managers', 'day'),
  L(D, 'Production coordinators', 'day'),
  L(D, 'Runners', 'day'),
  // E. Camera department
  L(G, 'DOP', 'day'),
  L(G, 'Camera operators', 'day'),
  L(G, 'Camera assistants', 'day'),
  L(G, 'Grip', 'day'),
  L(H, 'Camera', 'day'),
  L(H, 'Camera accessories (lens, track/dolly, steadicam, etc.)', 'day'),
  L(H, 'Grip accessories', 'day'),
  // G. Lighting department
  L(I, 'Gaffer + best boy', 'day'),
  L(J, 'Lighting accessories', 'day'),
  // F. Sound department
  L(K, 'Sound engineer and equipment (2)', 'day'),
  // H. Art department
  L(M, 'Art director, crew & set-up', 'day'),
  L(N, 'Hero product & pack-shot props'),                              // added
  L(N, 'Picture vehicles', 'day', 1, { slot: 'vehicles' }),
  // K. Locations — replaced by the script's locations when a script is uploaded
  L(O, 'Studio', 'day', 1, { slot: 'locations' }),
  L(O, 'Kiosk', 'day', 1, { slot: 'locations' }),
  // I. Glam
  L(P, 'Wardrobe for talent (5)'),
  L(P, 'Stylist'),
  L(Q, 'Hair and make-up (5 talent)', 'day'),
  // L. Vehicles
  L(S, 'Transportation — crew', 'day'),
  L(S, 'Transportation — talents', 'day'),
  // J. Security · M. Welfare
  L(T, 'Protocol officers (2)', 'day'),
  L(T, 'Catering — crew and talent (50)', 'day'),
  L(T, 'Catering — client (2)', 'day'),
  // R. Overheads
  L(U, 'Hard drives, etc.', 'item', 2),
  L(V, 'Production insurance'),                                        // added
  // N. Graphics · Q. Post production
  L(W, 'Graphics'),
  L(W, 'Editor', 'item'),
  L(W, 'Colorist', 'item'),
  L(W, 'Final mix', 'item'),
  // N. Graphics (cont.) · O. Music
  L(X, 'Title sequence'),
  L(X, 'Music'),
  L(X, 'Sound pack'),
  // P. Photography
  L(Y, 'Campaign photography', 'day'),
  L(Z, 'Regulatory vetting & approval (e.g. ARCON)'),                  // added
  L(Z, 'Broadcast & platform deliverables'),                           // added
];

/* ── Cast classification ──
   lead          named characters carrying the story
   support       other named characters (incl. one-scene day players)
   talkingExtras unnamed speaking roles: "SOLDIER 1", "OLD WOMAN", "NEWSCASTER", "SOLDIERS"
   background    non-speaking crowds found in the action lines ("traders", "mourners") */
const GENERIC_ROLE = /\b(?:SOLDIERS?|OFFICERS?|PASSENGERS?|DRIVERS?|WAITERS?|WAITRESS(?:ES)?|VILLAGERS?|MOURNERS?|NURSES?|DOCTORS?|GUARDS?|MEN|MAN|WOMEN|WOMAN|BOYS?|GIRLS?|CHILD|CHILDREN|KIDS?|VENDORS?|TRADERS?|NEWSCASTER|REPORTERS?|ANNOUNCER|VOICE|CROWD|STRANGERS?|POLICE(?:MAN|MEN)?|COMMANDER|SERGEANT|PRIEST|PASTOR|CUSTOMERS?|STUDENTS?|ELDERS?|REFUGEES?|PATIENTS?|SPECTATORS?|EVERYONE|ALL)\b/;
const isGenericRole = name => GENERIC_ROLE.test(name) || /\s\d+$/.test(name) || /^SOME\s/.test(name);

const sceneNum = s => String(s.sceneNumber ?? '').trim();

export function classifyCast(scenes = []) {
  const speaking = new Map();
  const crowds = new Map();
  scenes.forEach(sc => {
    const n = sceneNum(sc);
    (sc.cast || []).forEach(raw => {
      const name = String(raw).trim().toUpperCase();
      if (!name) return;
      if (!speaking.has(name)) speaking.set(name, []);
      if (!speaking.get(name).includes(n)) speaking.get(name).push(n);
    });
    (sc.backgroundGroups || []).forEach(g => {
      if (!crowds.has(g)) crowds.set(g, []);
      if (!crowds.get(g).includes(n)) crowds.get(g).push(n);
    });
  });

  const entries = [...speaking.entries()].map(([name, nums]) => ({ name, scenes: nums, count: nums.length }));
  const named = entries.filter(e => !isGenericRole(e.name)).sort((a, b) => b.count - a.count);
  const generic = entries.filter(e => isGenericRole(e.name)).sort((a, b) => b.count - a.count);

  // A lead carries a real share of the script; the two biggest named roles always lead.
  const leadMin = Math.max(2, Math.min(5, Math.ceil(scenes.length * 0.15)));
  const lead = named.filter((e, i) => i < 2 || e.count >= leadMin);
  const support = named.filter(e => !lead.includes(e));

  const background = [...crowds.entries()]
    .map(([name, nums]) => ({ name, scenes: nums, count: nums.length }))
    .sort((a, b) => b.count - a.count);

  return { lead, support, talkingExtras: generic, background };
}

/* ── Locations ── "NNAJI FAMILY HOUSE (LIVING-ROOM)" and "THE NNAJI FAMILY HOUSE (ROOF TOP)" are one location. */
export function baseLocation(loc = '') {
  return String(loc)
    .toUpperCase()
    .replace(/[’`]/g, "'")
    .replace(/\s*\(.*$/, '')
    .replace(/^THE\s+/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const sceneList = nums => {
  const shown = nums.slice(0, 6).join(', ');
  return nums.length > 6 ? `${shown}…` : shown;
};
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

/* Days of principal photography, from script length. Nollywood features shoot roughly 5 pages a day. */
export function estimateShootDays(scenes = [], type = '') {
  const eighths = scenes.reduce((sum, s) => sum + (Number(s.pages8) || 0), 0);
  const pages = eighths > 0 ? eighths / 8 : scenes.length * 1.25;
  const t = String(type).toLowerCase();
  if (/commercial|branded|music video|creator/.test(t)) return Math.max(1, Math.min(5, Math.ceil(scenes.length / 8)));
  const perDay = /short/.test(t) ? 4 : 5;
  return Math.max(1, Math.min(90, Math.ceil(pages / perDay)));
}

/* Script-driven SFX/stunt/wardrobe lines, from the elements the breakdown found. */
function scriptSpecificLines(scenes) {
  const byElement = new Map();
  scenes.forEach(sc => (sc.productionElements || []).forEach(e => {
    const name = e?.name || e;
    if (!byElement.has(name)) byElement.set(name, []);
    const n = sceneNum(sc);
    if (!byElement.get(name).includes(n)) byElement.get(name).push(n);
  }));
  const has = (...names) => names.flatMap(n => byElement.get(n) || []);
  const out = [];
  const add = (dept, desc, nums, unit = 'day') => {
    const uniq = [...new Set(nums)];
    if (uniq.length) out.push(L(dept, `${desc} (scenes ${sceneList(uniq)})`, unit, unit === 'flat' ? 1 : uniq.length, { lockDept: true }));
  };
  add(R, 'Armourer & prop weapons', has('Firearms', 'Grenades (prop)', 'Gunfire & bullet hits FX'));
  add(R, 'Blank rounds & bullet-hit squibs', has('Gunfire & bullet hits FX'), 'flat');
  add(R, 'Pyrotechnics technician & effects', has('Explosions & pyro'));
  add(R, 'Fight / stunt coordinator & stunt performers', has('Fight choreography', 'Vehicle stunts'));
  add(R, 'Water safety team & divers', has('Water stunt & safety divers'));
  add(R, 'Smoke & atmospherics', has('Atmospheric smoke'), 'flat');
  add(D, 'Intimacy coordinator', has('Intimacy / closed set'));
  add(P, 'Uniforms — manufacture & hire', has('Uniforms'), 'flat');
  return out;
}

/* Build a budget tailored to the uploaded script.
   baseItems: the template for the chosen production type (one of the arrays above, or any app template).
   Returns plain line objects: {dept, description, qty, unit, rate, lockDept}. */
export function buildScriptBudget({ baseItems = FEATURE_FILM_ITEMS, scenes = [], type = '' } = {}) {
  const days = estimateShootDays(scenes, type);
  const weeks = Math.max(1, Math.ceil(days / 6));
  const scaled = it => ({
    ...it,
    qty: it.unit === 'day' ? days : it.unit === 'week' ? weeks : (Number(it.qty) || 1),
  });

  const cast = classifyCast(scenes);
  const talent = [
    ...cast.lead.map(c => L(F, `Lead — ${c.name} (${plural(c.count, 'scene')})`, 'flat', 1)),
    ...cast.support.map(c => L(F, `Support — ${c.name} (${plural(c.count, 'scene')})`, 'flat', 1)),
    ...cast.talkingExtras.map(c => L(F, `Talking extra — ${c.name} (scenes ${sceneList(c.scenes)})`, 'day', c.count)),
    ...cast.background.map(c => L(F, `Background — ${c.name} (scenes ${sceneList(c.scenes)})`, 'day', c.count)),
  ].map(l => ({ ...l, lockDept: true }));

  const locMap = new Map();
  scenes.forEach(sc => {
    const loc = baseLocation(sc.location || '');
    if (!loc || loc === 'UNTITLED') return;
    if (!locMap.has(loc)) locMap.set(loc, []);
    const n = sceneNum(sc);
    if (!locMap.get(loc).includes(n)) locMap.get(loc).push(n);
  });
  const locations = [...locMap.entries()]
    .sort((a, b) => b[1].length - a[1].length)
    .map(([loc, nums]) => L(O, `Location — ${loc} (${plural(nums.length, 'scene')})`, 'day', 1, { lockDept: true }));

  const vehMap = new Map();
  scenes.forEach(sc => (sc.pictureVehicles || []).forEach(v => {
    const name = v?.name || v;
    if (!name) return;
    if (!vehMap.has(name)) vehMap.set(name, []);
    const n = sceneNum(sc);
    if (!vehMap.get(name).includes(n)) vehMap.get(name).push(n);
  }));
  const vehicles = [...vehMap.entries()]
    .map(([name, nums]) => L(N, `Picture vehicle — ${name} (scenes ${sceneList(nums)})`, 'day', 1, { lockDept: true }));

  const out = [];
  const inserted = new Set();
  const insertOnce = (slot, lines) => {
    if (inserted.has(slot)) return;
    inserted.add(slot);
    out.push(...lines);
  };
  const generated = { talent, locations, vehicles };

  baseItems.forEach(it => {
    if (it.slot) {
      const lines = generated[it.slot] || [];
      if (lines.length) return insertOnce(it.slot, lines);
      if (it.slot === 'vehicles') return;     // no vehicles in the script → no vehicle line
      out.push({ ...scaled(it), lockDept: true }); // nothing found → keep the template placeholder
      return;
    }
    // Templates without talent slots (music video, documentary…): their generic talent lines are
    // replaced by the script's cast, keeping deliberate extras like usage rights.
    if (it.dept === F && !it.keep && talent.length) return insertOnce('talent', talent);
    out.push({ ...scaled(it), lockDept: true });
  });

  if (!inserted.has('talent') && talent.length) out.push(...talent);
  if (!inserted.has('locations') && locations.length) out.push(...locations);
  if (!inserted.has('vehicles') && vehicles.length) out.push(...vehicles);

  // Script-specific SFX / stunt / wardrobe needs, placed with their department.
  const extras = scriptSpecificLines(scenes);
  extras.forEach(line => {
    const at = out.map(l => l.dept).lastIndexOf(line.dept);
    if (at >= 0) { out.splice(at + 1, 0, line); return; }
    // Template has no such department yet: put it before the first later department, keeping A–Z order.
    const later = out.findIndex(l => l.dept > line.dept);
    if (later >= 0) out.splice(later, 0, line); else out.push(line);
  });

  return out.map(({ slot: _slot, keep: _keep, ...rest }) => rest);
}
