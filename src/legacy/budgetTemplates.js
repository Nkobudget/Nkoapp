/* ── Budget templates for NKÒ ──
   Every template follows the Nollywood top sheet (OBI AGU): A Development, B Producers, C Directors,
   D Lead Cast above the line; E Below the Line Cast through BB Legal, Audit & Banking below it;
   CC Insurance & Bond. Contingency and production fee are worked out on the top sheet, not lines.

   - FEATURE_FILM_ITEMS   built from the OBI AGU feature budget (BUDGET BREAKDOWN sheet)
   - SHORT_FILM_ITEMS     built from the Elektra short-film budget
   - COMMERCIAL_ITEMS     built from the Bardar Brandy campaign budget
   - TELEVISION_ITEMS, VERTICAL_ITEMS, MUSIC_VIDEO_ITEMS, DOCUMENTARY_ITEMS, CREATOR_ITEMS,
     PODCAST_ITEMS, ANIMATION_ITEMS   one A–Z template per production type, priced throughout

   Rates are 0 on purpose: these are structures, not one production's fees. Quantities that depend
   on the shoot length are 1 here and are scaled by buildScriptBudget() when a script is uploaded.

   Lines marked `slot` are placeholders that buildScriptBudget() replaces with what the script
   actually contains (cast by tier, locations, picture vehicles).
*/

const L = (dept, description, unit = 'flat', qty = 1, extra = {}) => ({ dept, description, qty, unit, rate: 0, ...extra });

/* The A–CC structure of a Nollywood budget (OBI AGU): A–D above the line, E–BB below the line,
   CC insurance, bond & contingency. */
const DEV = 'A. Development';
const B = 'B. Producers';
const C = 'C. Directors';
const D = 'D. Lead Cast';
const E = 'E. Below the Line Cast';
const F = 'F. Production Staff';
const G = 'G. ADs & Continuity';
const H = 'H. Camera Crew';
const I = 'I. Camera Equipment';
const J = 'J. Lighting Crew';
const K = 'K. Lighting Equipment';
const GR = 'L. Grips Department';
const M = 'M. Sound Department';
const N = 'N. Set Design';
const O = 'O. Set Special FX';
const P = 'P. Set Dressing';
const Q = 'Q. Properties';
const R = 'R. Picture Vehicles';
const S = 'S. Wardrobe Department';
const T = 'T. Makeup & Hair Department';
const U = 'U. Set Operations, Accommodation, Catering & Per Diem';
const V = 'V. Transportation, Fuel & Toll Fees';
const W = 'W. Locations';
const X = 'X. Location Crew & Fees';
const Y = 'Y. Publicity, Sales & Marketing';
const Z = 'Z. Post Production';
const AA = 'AA. Production Office Expenses';
const BB = 'BB. Legal, Audit & Banking Fees';
const CC = 'CC. Insurance, Bond & Contingency';
export const DEPARTMENTS = [DEV, B, C, D, E, F, G, H, I, J, K, GR, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z, AA, BB, CC];
export const ABOVE_THE_LINE = [DEV, B, C, D];
export const INSURANCE_BOND_CONTINGENCY = CC;

/* ── Feature film (OBI AGU) ── */
export const FEATURE_FILM_ITEMS = [
  L(DEV, 'Research & development'),
  L(DEV, 'Research materials & archival references'),
  L(DEV, 'Development workshop fees'),
  L(DEV, 'Writers workshop fees'),
  L(DEV, 'Translator'),
  L(DEV, 'Writers'),
  L(DEV, 'Script consultant / editor'),
  L(DEV, 'Script hard copies'),
  L(DEV, 'Copyright registration'),
  L(B, 'Executive producer'),
  L(B, 'Producer'),
  L(B, 'Line producer'),
  L(B, 'Associate producer: prep/shoot/wrap'),
  L(C, 'Director'),
  L(C, "Director's assistant"),
  L(D, 'Lead cast', 'flat', 1, { slot: 'talent' }),
  L(E, 'Casting: Nigeria'),
  L(E, 'Rehearsals'),
  L(E, 'Table read'),
  L(E, 'Support cast', 'flat', 1, { slot: 'talent' }),
  L(E, 'Day players / talking extras', 'day', 1, { slot: 'talent' }),
  L(E, 'Featured background actors', 'day', 1, { slot: 'talent' }),
  L(E, 'Background actors', 'day', 1, { slot: 'talent' }),
  L(F, 'Scheduling'),
  L(F, 'Production manager: prep/shoot/wrap'),
  L(F, 'Production coordinator: prep/shoot/wrap'),
  L(F, 'Production assistants: shoot', 'week'),
  L(F, 'Cast coordinator: shoot'),
  L(F, "Extras coordinator: shoot"),
  L(F, 'Production admin'),
  L(G, '1st AD: prep/shoot', 'week'),
  L(G, '2nd AD: shoot', 'week'),
  L(G, '3rd AD: shoot', 'day'),
  L(G, 'Script supervisor / continuity', 'week'),
  L(H, 'Director of photography: shoot'),
  L(H, 'Camera overtime', 'day'),
  L(H, '1st AC / focus puller: prep/shoot/wrap'),
  L(H, '2nd assistant camera: prep/shoot/wrap'),
  L(H, '2nd camera / VT assistant'),
  L(H, 'Camera technician', 'day'),
  L(H, 'DIT: prep/shoot/wrap', 'week'),
  L(H, 'DIT assistant', 'week'),
  L(I, 'Camera & grip rental package (bodies ×2, lenses, support)', 'day'),
  L(I, 'Full-frame cine prime lens set', 'day'),
  L(I, 'Cine zoom lens', 'day'),
  L(I, 'Stabiliser / gimbal (Ronin, Tilta Float)', 'day'),
  L(I, 'Media: SSD cards & reader', 'day'),
  L(I, 'Director & focus monitors', 'day'),
  L(I, 'Follow-focus kit', 'day'),
  L(I, 'Filters: polariser & ND set', 'day'),
  L(I, 'Matte boxes', 'day'),
  L(I, 'Headset comms', 'day'),
  L(I, 'Wireless video transmitters (Teradek)', 'day'),
  L(I, 'Mag-liner / camera cart', 'week'),
  L(I, 'Tripods, baby legs & hi-hat with fluid head', 'day'),
  L(I, 'Shoulder rig', 'day'),
  L(I, 'Camera consumables'),
  L(I, 'Grip consumables'),
  L(I, 'Camera box rentals', 'week'),
  L(J, 'Gaffer: prep/shoot/wrap', 'week'),
  L(J, 'Best boy: prep/shoot/wrap', 'week'),
  L(J, 'Best boy 2', 'week'),
  L(J, 'Sparks', 'week'),
  L(J, 'Generator operator', 'week'),
  L(J, 'Pre-lighting team'),
  L(K, 'LED / soft light package', 'day'),
  L(K, 'Tube lights', 'day'),
  L(K, 'HMI package', 'day'),
  L(K, 'Haze machines', 'day'),
  L(K, '100KVA generator incl. distribution, truck & driver', 'day'),
  L(K, '50KVA generator incl. distribution, truck & driver', 'day'),
  L(K, 'Power cables, distro & sockets', 'day'),
  L(K, 'V-lock batteries & D-tap', 'day'),
  L(K, 'Cherry picker', 'day'),
  L(K, 'Gels, diffusion & consumables'),
  L(K, 'Generator fuel', 'day'),
  L(GR, 'Key grip: prep/shoot/wrap', 'week'),
  L(GR, 'Grip best boy: shoot', 'week'),
  L(GR, 'Grip assistants: shoot', 'week'),
  L(GR, 'Dolly & track', 'day'),
  L(GR, 'Suction cups & car mount', 'day'),
  L(GR, 'Slider', 'day'),
  L(GR, 'Grip kit: apple boxes, clamps, straps, magic arms, wedges, sandbags', 'day'),
  L(GR, 'Crane'),
  L(GR, 'Process truck'),
  L(GR, 'Light stands: C-stands, combos, low boys, giant stands, boom arm', 'day'),
  L(GR, 'Frames & rags: silks, bounce, solids, flags', 'day'),
  L(GR, 'Grip support: clamps, magic arms, poly boards', 'day'),
  L(M, 'Sound mixer: prep & shoot'),
  L(M, 'Assistant sound engineer: prep & shoot', 'week'),
  L(M, 'Boom swinger: shoot', 'week'),
  L(M, 'Location sound mixer / recorder & accessories', 'day'),
  L(M, 'Shotgun microphones', 'day'),
  L(M, 'Boom poles with wind shields', 'day'),
  L(M, 'Lavalier microphones', 'day'),
  L(M, 'Radio mic body packs', 'day'),
  L(M, 'Wireless timecode generators', 'day'),
  L(M, 'Director & producer monitoring headsets', 'day'),
  L(M, 'On-camera reference sound', 'day'),
  L(M, 'Batteries'),
  L(M, 'Tape & belts'),
  L(N, 'Production designer: prep/shoot/wrap', 'week'),
  L(N, 'Production design coordinator', 'week'),
  L(N, 'Assistant art director: shoot', 'week'),
  L(N, 'Art department runner: shoot', 'week'),
  L(N, 'Graphic designer: prep & shoot', 'week'),
  L(N, 'Art department box rentals', 'week'),
  L(O, 'Stunt director'),
  L(P, 'Set decorator', 'week'),
  L(P, 'Set assistant & standby: shoot', 'week'),
  L(P, 'Set dressing hire & purchasing'),
  L(P, 'Market allowance'),
  L(P, 'Border allowance'),
  L(Q, 'Props master: prep/shoot/wrap', 'week'),
  L(Q, 'Standby props: prep/shoot/wrap', 'week'),
  L(Q, 'Props hire & purchasing'),
  L(R, 'Picture vehicles', 'day', 1, { slot: 'vehicles' }),
  L(R, 'Picture vehicle fuel allowance'),
  L(S, 'Stylist / costume designer: prep/shoot/wrap'),
  L(S, 'Wardrobe manager: prep/shoot/wrap', 'week'),
  L(S, 'Wardrobe mistress: prep/shoot/wrap', 'week'),
  L(S, 'Wardrobe standby: shoot', 'week'),
  L(S, 'Lead wardrobe manufacturing & materials'),
  L(S, 'Support wardrobe manufacturing & hire'),
  L(S, 'Laundry allowance'),
  L(T, 'Key make-up artist: prep/shoot/wrap'),
  L(T, 'Make-up assistant', 'week'),
  L(T, 'Special effects make-up', 'week'),
  L(T, 'Make-up supplies'),
  L(T, 'SFX make-up supplies'),
  L(T, 'Lead hair dresser: prep/shoot/wrap', 'week'),
  L(T, 'Assistant hair dresser: shoot', 'week'),
  L(T, 'Hair consumables'),
  L(U, 'Emergency services standby', 'week'),
  L(U, 'Flights'),
  L(U, 'Unit set captain'),
  L(U, 'On-set unit assistants', 'week'),
  L(U, 'Security', 'week'),
  L(U, 'Unit package', 'week'),
  L(U, 'Two-way radios & headsets', 'week'),
  L(U, 'Portable toilets', 'day'),
  L(U, 'Set nurse'),
  L(U, 'Medical kit (on-set & office)'),
  L(U, 'Crew catering: shoot (incl. weekends)', 'day'),
  L(U, 'Cast catering', 'day'),
  L(U, 'Water, soft drinks, coffee & tea'),
  L(U, 'Ice (for cooling)', 'day'),
  L(U, 'Craft services: crew', 'day'),
  L(U, 'Craft services: cast & day players', 'day'),
  L(U, 'Food delivery', 'day'),
  L(U, 'Background actors meals & water', 'day'),
  L(U, 'Accommodation: key cast', 'day'),
  L(U, 'Accommodation: above-the-line crew', 'day'),
  L(U, 'Accommodation: crew', 'day'),
  L(V, 'Equipment bus', 'day'),
  L(V, 'Drivers: production & art department', 'week'),
  L(V, 'Drivers', 'week'),
  L(V, 'Production van', 'day'),
  L(V, 'Artist vehicle', 'day'),
  L(V, 'Director / DOP vehicle', 'day'),
  L(V, 'Crew coaster bus (30-seater)', 'day'),
  L(V, 'Camera van', 'day'),
  L(V, 'Light & grip truck', 'day'),
  L(V, 'Wardrobe van', 'day'),
  L(V, 'Glam team van', 'day'),
  L(V, 'Art department van', 'day'),
  L(V, 'Unit van', 'day'),
  L(V, 'Location scout vehicle', 'day'),
  L(V, 'Fuel allowance: cars', 'day'),
  L(V, 'Fuel allowance: vans, SUVs & bus', 'day'),
  L(V, 'Transport allowance'),
  L(W, 'Location fees', 'day', 1, { slot: 'locations' }),
  L(W, 'Film permits'),
  L(W, 'Permissions & town council payouts'),
  L(X, 'Location recce'),
  L(X, 'Location manager', 'week'),
  L(X, 'Location scout', 'week'),
  L(Y, 'Stills photographer'),
  L(Y, 'BTS package'),
  L(Y, 'Marketing shoot'),
  L(Y, 'Marketing material design & development'),
  L(Y, 'Trailer edit'),
  L(Y, 'Trailer mix'),
  L(Y, 'Poster & key art'),
  L(Y, 'Premiere & press screening'),
  L(Y, 'Festival submissions'),
  L(Y, 'Sales agent & distribution fees'),
  L(Y, "Publicist & PR agency", 'flat', 1, { rate: 1500000 }),
  L(Y, "Social media management", 'flat', 1, { rate: 1000000 }),
  L(Y, "Paid digital ads (Instagram, TikTok, YouTube)", 'flat', 1, { rate: 2000000 }),
  L(Y, "Influencer & creator campaign", 'flat', 1, { rate: 1500000 }),
  L(Y, "Media buying: radio, TV & outdoor", 'flat', 1, { rate: 2500000 }),
  L(Y, "Cinema distribution & screening fees", 'flat', 1, { rate: 1500000 }),
  L(Y, "EPK & press kit", 'flat', 1, { rate: 400000 }),
  L(Z, 'Post-production supervisor'),
  L(Z, 'Sync & assembly editor', 'week'),
  L(Z, 'Editor', 'week'),
  L(Z, 'Online / conform editor', 'day'),
  L(Z, 'Colourist', 'day'),
  L(Z, 'VFX supervision & round trips'),
  L(Z, 'Dialogue editor'),
  L(Z, 'Sound FX editor'),
  L(Z, 'Foley artist'),
  L(Z, 'Re-recording mixer'),
  L(Z, 'Composer: original score'),
  L(Z, 'Post crew catering'),
  L(Z, 'RAID storage drives'),
  L(Z, 'Portable shuttle drives'),
  L(Z, 'Lab & data-management software'),
  L(Z, 'Editing software licences'),
  L(Z, 'Online / conform system', 'day'),
  L(Z, 'Grade system', 'day'),
  L(Z, 'Cinema grade tweak'),
  L(Z, 'VFX'),
  L(Z, 'Titles & opening sequence'),
  L(Z, 'End credits'),
  L(Z, 'ADR'),
  L(Z, 'Spotting'),
  L(Z, 'Foley recording'),
  L(Z, 'Premix'),
  L(Z, 'Final mix: 5.1 & stereo'),
  L(Z, 'M&E, DME & PM creation & delivery'),
  L(Z, 'Music buy-out & library music'),
  L(Z, 'Colour & mix reviews'),
  L(Z, 'Internal QC'),
  L(Z, 'Backup power'),
  L(Z, '4K texted & textless masters'),
  L(Z, 'Trailer masters'),
  L(Z, 'QC & final deliveries'),
  L(Z, 'Subtitles, SDH & translations'),
  L(Z, 'DCP mastering & cinema delivery drive'),
  L(Z, 'Archiving: masters, MP4s & DCP'),
  L(AA, 'Phones, telephone & data'),
  L(AA, 'Courier / uploads'),
  L(AA, 'Production office rental'),
  L(AA, 'Office supplies'),
  L(BB, 'Legal fees'),
  L(BB, 'Audit fees'),
  L(BB, 'Bank fees'),
  L(CC, 'Insurance: production package'),
  L(CC, 'Completion bond'),
];

/* ── Short film (Elektra) ── */
export const SHORT_FILM_ITEMS = [
  L(DEV, 'Research & references'),
  L(DEV, 'Script writer'),
  L(DEV, 'Script printing'),
  L(B, 'Producer'),
  L(C, 'Director'),
  L(D, 'Lead cast', 'flat', 1, { slot: 'talent' }),
  L(E, 'Casting & auditions'),
  L(E, 'Rehearsals'),
  L(E, 'Support cast', 'flat', 1, { slot: 'talent' }),
  L(E, 'Background actors', 'day', 1, { slot: 'talent' }),
  L(F, 'Production manager'),
  L(F, 'Production assistant', 'day'),
  L(G, 'Assistant director'),
  L(G, 'Script supervisor', 'day'),
  L(H, 'Director of photography (DP)', 'day'),
  L(H, 'First AC', 'day'),
  L(H, 'Second AC', 'day'),
  L(H, 'Drone operator', 'day'),
  L(I, 'Camera package rental', 'day'),
  L(J, 'Gaffer', 'day'),
  L(J, 'Best boy', 'day'),
  L(K, 'Lighting kit rental', 'day'),
  L(K, 'Generator & fuel', 'day'),
  L(GR, 'Key grip', 'day'),
  L(M, 'Sound mixer', 'day'),
  L(M, 'Boom swinger', 'day'),
  L(M, 'Sound utility', 'day'),
  L(M, 'Sound equipment rental', 'day'),
  L(N, 'Art director'),
  L(N, 'Art assistant', 'day'),
  L(O, 'Special effects & stunts', 'flat'),                             // added: A–Z needs an R line
  L(P, 'Set dressing'),
  L(Q, 'Props master'),
  L(Q, 'Props'),
  L(R, 'Picture vehicle rental', 'day', 1, { slot: 'vehicles' }),
  L(S, 'Costume / wardrobe'),
  L(S, 'Wardrobe assistant', 'day'),
  L(S, 'Principal cast costumes'),
  L(T, 'Make-up artist', 'day'),
  L(T, 'Make-up assistant', 'day'),
  L(U, 'Meals', 'day'),
  L(U, 'Water', 'day'),
  L(U, 'Accommodation', 'day'),
  L(U, 'Medic', 'day'),
  L(V, 'Equipment transport', 'day'),
  L(V, 'Cast & crew transport', 'day'),
  L(W, 'Location fees', 'day', 1, { slot: 'locations' }),
  L(W, 'Location permits'),
  L(X, 'Recce meeting'),
  L(Y, 'BTS'),
  L(Y, 'Stills & poster'),
  L(Y, 'Festival submissions'),
  L(Y, "Social media campaign", 'flat', 1, { rate: 200000 }),
  L(Y, "Paid digital ads", 'flat', 1, { rate: 150000 }),
  L(Z, 'Edit'),
  L(Z, 'Colour'),
  L(Z, 'Sound design'),
  L(Z, 'Final mix'),
  L(Z, 'Storage drives'),
  L(Z, 'Music licensing'),
  L(Z, 'Screening masters & deliverables'),
  L(AA, 'Communication & data'),
  L(BB, "Legal & bank charges", 'flat', 1, { rate: 100000 }),
  L(CC, 'Insurance'),
];

/* ── TV / online commercial (Bardar Brandy campaign) ──
   Built from the Bardar Brandy campaign budget (sections A Producer … R Overheads), mapped onto
   the A–Z departments. Bardar has no research, script, pre-production, insurance or distribution
   sections; the short lines marked "added" give every template the same A → Z start and finish. */
export const COMMERCIAL_ITEMS = [
  L(DEV, 'Treatment, mood board & creative research'),                 // added
  L(DEV, 'Script / concept & storyboard'),                               // added
  L(B, 'Producer'),
  L(C, 'Director'),
  L(D, 'Models (5)', 'flat', 1, { slot: 'talent' }),
  L(E, 'Casting, recce & pre-production meeting (PPM)'),               // added
  L(E, 'Extras: background audience (20)', 'day', 1, { slot: 'talent' }),
  L(E, 'Talent usage & buy-out rights', 'flat', 1, { keep: true }),  // added
  L(E, 'Voice-over artist', 'flat', 1, { keep: true }),              // added
  L(F, 'Production managers', 'day'),
  L(F, 'Production coordinators', 'day'),
  L(F, 'Runners', 'day'),
  L(G, '1st assistant director', 'day'),
  L(H, 'DOP', 'day'),
  L(H, 'Camera operators', 'day'),
  L(H, 'Camera assistants', 'day'),
  L(I, 'Camera', 'day'),
  L(I, 'Grip accessories', 'day'),
  L(I, 'Camera accessories (lens, track/dolly, steadicam, etc.)', 'day'),
  L(J, 'Gaffer + best boy', 'day'),
  L(K, 'Lighting accessories', 'day'),
  L(GR, 'Grip', 'day'),
  L(M, 'Sound engineer and equipment (2)', 'day'),
  L(M, 'Sound equipment (if hired separately)', 'day'),               // added
  L(N, 'Art director, crew & set-up', 'day'),
  L(O, 'Special effects & stunts', 'flat'),                             // added
  L(P, "Set dressing", 'flat', 1, { rate: 500000 }),
  L(Q, 'Hero product & pack-shot props'),                              // added
  L(R, 'Picture vehicles', 'day', 1, { slot: 'vehicles' }),
  L(S, 'Wardrobe for talent (5)'),
  L(S, 'Stylist'),
  L(T, 'Hair and make-up (5 talent)', 'day'),
  L(U, 'Protocol officers (2)', 'day'),
  L(U, 'Catering: crew and talent (50)', 'day'),
  L(U, 'Catering: client (2)', 'day'),
  L(V, 'Transportation: crew', 'day'),
  L(V, 'Transportation: talents', 'day'),
  L(W, 'Studio', 'day', 1, { slot: 'locations' }),
  L(W, 'Kiosk', 'day', 1, { slot: 'locations' }),
  L(X, "Location manager & permits", 'flat', 1, { rate: 300000 }),
  L(Y, 'Campaign photography', 'day'),
  L(Y, "Social cut-downs & resizes", 'flat', 1, { rate: 150000 }),
  L(Z, 'Graphics'),
  L(Z, 'Editor', 'item'),
  L(Z, 'Colorist', 'item'),
  L(Z, 'Final mix', 'item'),
  L(Z, 'Title sequence'),
  L(Z, 'Music'),
  L(Z, 'Sound pack'),
  L(Z, 'Regulatory vetting & approval (e.g. ARCON)'),                  // added
  L(Z, 'Broadcast & platform deliverables'),                           // added
  L(AA, 'Hard drives, etc.', 'item', 2),
  L(BB, "Legal, contracts & bank charges", 'flat', 1, { rate: 250000 }),
  L(CC, 'Production insurance'),                                        // added
];

/* ── Templates for the other production types ──
   Each type has its own A–Z budget, shaped for how that kind of production is actually made
   (per-episode lines for series and podcasts, contributors for documentaries, voice cast and
   animators for animation). Every line carries an NKÒ starting rate for the producer to adjust. */

/* Television series (13 episodes): the NKÒ TV drama structure (writers room, block directors,
   series regulars, multi-cam, standing sets, broadcast deliverables), priced with NKÒ starting rates.
   Contingency is 10% of everything else. */
export const TELEVISION_ITEMS = [
  L(DEV, "Series Bible & Concept Development", 'flat', 1, { rate: 1500000 }),
  L(DEV, "Pilot Treatment & Series Arc", 'flat', 1, { rate: 800000 }),
  L(DEV, "Format Rights & IP Acquisition", 'flat', 1, { rate: 1000000 }),
  L(DEV, "Research Materials & Archival Clearances", 'flat', 1, { rate: 300000 }),
  L(DEV, "Series Pitch Deck & Visual Bible", 'flat', 1, { rate: 400000 }),
  L(DEV, "Network / Platform Legal Clearances", 'flat', 1, { rate: 500000 }),
  L(DEV, "Showrunner / Head Writer Fee", 'flat', 1, { rate: 5000000 }),
  L(DEV, "Writers Room: Story Outline & Beat Sheets", 'flat', 1, { rate: 2000000 }),
  L(DEV, "Episodic Screenplays (per episode)", 'item', 13, { rate: 300000 }),
  L(DEV, "Script Editor / Story Editor", 'flat', 1, { rate: 1200000 }),
  L(DEV, "Script Coordinator & Writers Room Assistant", 'flat', 1, { rate: 600000 }),
  L(DEV, "Copyright & Broadcast Registrations", 'flat', 1, { rate: 150000 }),
  L(DEV, "Script Printing & Distribution", 'flat', 1, { rate: 300000 }),
  L(B, "Showrunner / Executive Producer", 'flat', 1, { rate: 6000000 }),
  L(B, "Line Producer / Supervising Producer", 'flat', 1, { rate: 3500000 }),
  L(C, "Lead / Block Director (Episodes 1-6)", 'flat', 1, { rate: 4000000 }),
  L(C, "Episodic / Block Director (Episodes 7-13)", 'flat', 1, { rate: 3500000 }),
  L(C, "Director Assistant / Shadow Director", 'flat', 1, { rate: 600000 }),
  L(C, "Storyboard Artist (Action sequences)", 'flat', 1, { rate: 500000 }),
  L(D, "Series Regular Leads (Tier 1)", 'person', 4, { rate: 3000000 }),
  L(E, "Casting Director & Ensemble Casting", 'flat', 1, { rate: 1500000 }),
  L(E, "Table Reads (Series Cast)", 'flat', 1, { rate: 400000 }),
  L(E, "Wardrobe Fittings & Makeup Tests", 'flat', 1, { rate: 400000 }),
  L(E, "Series Regular Supporting (Tier 2)", 'person', 6, { rate: 1200000 }),
  L(E, "Recurring Cast Members", 'person', 8, { rate: 500000 }),
  L(E, "Episodic Guest Stars", 'item', 13, { rate: 300000 }),
  L(E, "Day Players / Minor Roles", 'person', 20, { rate: 80000 }),
  L(E, "Background / Extras (Crowd calls)", 'person', 50, { rate: 30000 }),
  L(F, "Episodic Script Breakdown", 'item', 13, { rate: 30000 }),
  L(F, "Series Master Schedule & Cross-boarding", 'flat', 1, { rate: 500000 }),
  L(F, "Director & Department Head Pre-pro Meetings", 'flat', 1, { rate: 300000 }),
  L(F, "Production Manager", 'flat', 1, { rate: 2000000 }),
  L(F, "Production Coordinator", 'flat', 1, { rate: 1000000 }),
  L(F, "Production Accountant", 'flat', 1, { rate: 1200000 }),
  L(F, "Production Assistant (Office)", 'flat', 1, { rate: 400000 }),
  L(F, "Production Assistant (Floor / Set)", 'person', 2, { rate: 400000 }),
  L(G, "Series 1st Assistant Director (Block 1)", 'flat', 1, { rate: 1800000 }),
  L(G, "Series 1st Assistant Director (Block 2)", 'flat', 1, { rate: 1800000 }),
  L(G, "2nd Assistant Director", 'flat', 1, { rate: 900000 }),
  L(G, "2nd 2nd Assistant Director / Crowd AD", 'flat', 1, { rate: 600000 }),
  L(G, "Continuity / Script Supervisor", 'flat', 1, { rate: 900000 }),
  L(H, "Director of Photography (DoP)", 'flat', 1, { rate: 4000000 }),
  L(H, "Camera Operator A (A Cam)", 'flat', 1, { rate: 1800000 }),
  L(H, "Camera Operator B (B Cam / Multi-cam)", 'flat', 1, { rate: 1500000 }),
  L(H, "1st Assistant Camera A (Focus Puller)", 'flat', 1, { rate: 900000 }),
  L(H, "1st Assistant Camera B (Focus Puller)", 'flat', 1, { rate: 800000 }),
  L(H, "2nd Assistant Camera / Clapper Loader", 'flat', 1, { rate: 500000 }),
  L(H, "DIT (Digital Imaging Technician)", 'flat', 1, { rate: 900000 }),
  L(H, "Steadicam / Gimbal Specialist", 'flat', 1, { rate: 1200000 }),
  L(I, "Technical Camera Tests & Multi-cam Setup", 'flat', 1, { rate: 500000 }),
  L(I, "Primary Multi-Camera Package (2x Cinema Bodies + Cine Lenses)", 'flat', 1, { rate: 9000000 }),
  L(I, "Wireless Video Transmitters (Teradek 4-way)", 'flat', 1, { rate: 900000 }),
  L(I, "Director / Client Field Monitors & DIT Station", 'flat', 1, { rate: 800000 }),
  L(I, "Camera Media Storage Cards & Rugged Backup RAID Drives", 'flat', 1, { rate: 800000 }),
  L(I, "Camera & Equipment Transit Insurance", 'flat', 1, { rate: 400000 }),
  L(J, "Gaffer (Chief Lighting Technician)", 'flat', 1, { rate: 1800000 }),
  L(J, "Best Boy Electric", 'flat', 1, { rate: 900000 }),
  L(J, "Sparks / Electrics", 'person', 3, { rate: 600000 }),
  L(J, "Generator Operator & Technician", 'flat', 1, { rate: 600000 }),
  L(K, "Studio Lighting Package (SkyPanels, HMIs, LED Tubes)", 'flat', 1, { rate: 6000000 }),
  L(K, "Standing Set Practical Lighting & Dimmers", 'flat', 1, { rate: 600000 }),
  L(K, "Heavy-Duty Soundstage Generator & Fuel", 'flat', 1, { rate: 4500000 }),
  L(K, "Power Distribution Boxes, Cables & Distro", 'flat', 1, { rate: 600000 }),
  L(K, "Atmospheric Effects (Haze / Fog machines)", 'flat', 1, { rate: 300000 }),
  L(GR, "Dolly, Track & Bazooka Package", 'flat', 1, { rate: 1200000 }),
  L(GR, "Jib / Crane Arm & Remote Head", 'flat', 1, { rate: 1500000 }),
  L(GR, "Key Grip", 'flat', 1, { rate: 1200000 }),
  L(GR, "Best Boy Grip", 'flat', 1, { rate: 700000 }),
  L(GR, "Grip Rigging Package (C-stands, combos, diffusions, flags)", 'flat', 1, { rate: 1500000 }),
  L(M, "Production Sound Mixer", 'flat', 1, { rate: 1800000 }),
  L(M, "1st Boom Operator", 'flat', 1, { rate: 900000 }),
  L(M, "2nd Boom Operator / Sound Utility", 'flat', 1, { rate: 600000 }),
  L(M, "Multi-Track Field Recorder / Mixer (16+ tracks)", 'flat', 1, { rate: 900000 }),
  L(M, "Wireless Lavalier Microphone Kits (Ensemble setup)", 'item', 8, { rate: 60000 }),
  L(M, "Shotgun Mics, Booms & Wind Protection", 'item', 2, { rate: 150000 }),
  L(M, "Wireless IFB Monitoring for Director / Script / Producer", 'flat', 1, { rate: 300000 }),
  L(M, "Timecode Boxes (Tentacle Sync for all cameras & audio)", 'flat', 1, { rate: 300000 }),
  L(N, "Production Designer", 'flat', 1, { rate: 3500000 }),
  L(N, "Art Director", 'flat', 1, { rate: 1500000 }),
  L(N, "Lead Carpenter & Construction Crew", 'flat', 1, { rate: 1500000 }),
  L(N, "Scenic Painters", 'flat', 1, { rate: 600000 }),
  L(N, "Standing Permanent Sets Construction (Living Room / Office / Bar)", 'flat', 1, { rate: 6000000 }),
  L(N, "Standing Set Dressing Purchases & Rentals", 'flat', 1, { rate: 2500000 }),
  L(N, "Episodic Swing Sets & Turnaround Renovations", 'flat', 1, { rate: 1500000 }),
  L(N, "Art Consumables, Hardware & Lumber", 'flat', 1, { rate: 800000 }),
  L(O, "Stunt Coordinator", 'flat', 1, { rate: 1200000 }),
  L(O, "Stunt Performers / Stunt Doubles", 'person', 2, { rate: 400000 }),
  L(O, "Physical SFX (Squibs, bullet hits, smoke, rain)", 'flat', 1, { rate: 1000000 }),
  L(O, "Stunt Safety Pads, Rigging & First Aid Support", 'flat', 1, { rate: 400000 }),
  L(P, "Set Decorator", 'flat', 1, { rate: 900000 }),
  L(P, "On-Set Dresser / Standby Art", 'flat', 1, { rate: 500000 }),
  L(P, "Greenery, Plants & Set Dressing Flowers", 'flat', 1, { rate: 200000 }),
  L(Q, "Props Master", 'flat', 1, { rate: 900000 }),
  L(Q, "Assistant Props Master", 'flat', 1, { rate: 500000 }),
  L(Q, "Hero Props & Special Recurring Items", 'flat', 1, { rate: 800000 }),
  L(R, "Picture vehicles", 'day', 1, { slot: 'vehicles' }),
  L(S, "Cast Wardrobe & Fitting Allowances", 'flat', 1, { rate: 500000, keep: true }),
  L(S, "Costume Designer", 'flat', 1, { rate: 2000000 }),
  L(S, "Wardrobe Supervisor & Continuity Assistant", 'flat', 1, { rate: 900000 }),
  L(S, "Lead Characters Wardrobe Purchases (Multiple Doubles)", 'flat', 1, { rate: 3000000 }),
  L(S, "Supporting Cast & Extras Costumes / Uniforms", 'flat', 1, { rate: 1500000 }),
  L(S, "Costume Rentals, Tailoring & Alterations", 'flat', 1, { rate: 800000 }),
  L(S, "Dry Cleaning, Laundry & On-Set Wardrobe Maintenance", 'flat', 1, { rate: 400000 }),
  L(T, "Key Makeup Artist", 'flat', 1, { rate: 1500000 }),
  L(T, "Assistant Makeup Artist", 'flat', 1, { rate: 700000 }),
  L(T, "Key Hair Stylist & Wig Master", 'flat', 1, { rate: 1200000 }),
  L(T, "Continuity Makeup Supplies & Touch-up Kits", 'flat', 1, { rate: 600000 }),
  L(T, "Wigs, Hairpieces & Barbering", 'flat', 1, { rate: 500000 }),
  L(U, "Cast Per Diem & Transport Allowance", 'flat', 1, { rate: 1500000, keep: true }),
  L(U, "Intercity Travel & Hotel Accommodations", 'flat', 1, { rate: 3000000 }),
  L(U, "Full Production Catering (Breakfast & Lunch for cast & crew)", 'flat', 1, { rate: 12000000 }),
  L(U, "All-Day Craft Services, Snacks, Drinking Water & Beverages", 'flat', 1, { rate: 1500000 }),
  L(U, "On-Set Certified Paramedic / First Aid Medic & Medical Kit", 'flat', 1, { rate: 900000 }),
  L(U, "Mobile Restroom Trailer & Sanitation", 'flat', 1, { rate: 600000 }),
  L(V, "Cast & Crew Commuter Buses / Shuttles", 'item', 2, { rate: 2100000 }),
  L(V, "Equipment Trucks & Cargo Vans", 'item', 2, { rate: 1800000 }),
  L(V, "Production Vehicles Fuel & Tolls", 'flat', 1, { rate: 2500000 }),
  L(W, "Soundstage / Studio Facility Rental (Block Shoot)", 'flat', 1, { rate: 6000000 }),
  L(W, "External Practical Location Fees & Permits", 'flat', 1, { rate: 3000000 }),
  L(W, "Location Holding Area & Crew Parking", 'flat', 1, { rate: 500000 }),
  L(X, "Standing Set vs Practical Location Scouting", 'flat', 1, { rate: 800000 }),
  L(X, "Location Manager & Scouts", 'flat', 1, { rate: 1200000 }),
  L(X, "Site Security, Marshals & Community Settling", 'flat', 1, { rate: 1500000 }),
  L(Y, "Unit Still Photographer (Episodic gallery & press stills)", 'flat', 1, { rate: 800000 }),
  L(Y, "Behind-The-Scenes (BTS) / EPK Video Team", 'flat', 1, { rate: 1200000 }),
  L(Y, "Key Art Design, Episode Posters & Title Cards", 'flat', 1, { rate: 600000 }),
  L(Y, "Teaser & Trailer Editing and Sound Mix", 'flat', 1, { rate: 800000 }),
  L(Y, "Publicist & PR agency", 'flat', 1, { rate: 1000000 }),
  L(Y, "Social media management", 'flat', 1, { rate: 1000000 }),
  L(Y, "Paid digital ads", 'flat', 1, { rate: 1500000 }),
  L(Y, "Broadcaster & streaming platform sales", 'flat', 1, { rate: 500000 }),
  L(Z, "Post-Production Supervisor", 'flat', 1, { rate: 1500000 }),
  L(Z, "Lead Episodic Editor (Block 1)", 'flat', 1, { rate: 2500000 }),
  L(Z, "Episodic Editor (Block 2)", 'flat', 1, { rate: 2200000 }),
  L(Z, "Assistant Editor (Dailies sync, logging, project prep)", 'flat', 1, { rate: 900000 }),
  L(Z, "Colorist (Episodic Grade & Look Development)", 'flat', 1, { rate: 2000000 }),
  L(Z, "Supervising Sound Editor / Re-Recording Mixer", 'flat', 1, { rate: 2500000 }),
  L(Z, "Series Composer (Theme music & original episodic score)", 'flat', 1, { rate: 2500000 }),
  L(Z, "Offline & Online Editing Suites Rental", 'flat', 1, { rate: 1200000 }),
  L(Z, "Sound Design, Foley & ADR Recording Studio", 'flat', 1, { rate: 1500000 }),
  L(Z, "Series Main Title Sequence & VFX Graphics", 'flat', 1, { rate: 1500000 }),
  L(Z, "High-Resolution Cloud Storage & Long-Term LTO Archival", 'flat', 1, { rate: 600000 }),
  L(Z, "Broadcast / Streamer Delivery Master Packages (ProRes 4444 / IMF)", 'flat', 1, { rate: 800000 }),
  L(Z, "Closed Captioning, Subtitles & SDH Timing (All episodes)", 'item', 13, { rate: 40000 }),
  L(Z, "Independent Quality Control (QC) Broadcast Verification Pass", 'item', 13, { rate: 30000 }),
  L(Z, "Music Cue Sheets & Broadcast Clearance Deliverables", 'flat', 1, { rate: 200000 }),
  L(AA, "Production Office Rent & Utilities", 'flat', 1, { rate: 1500000 }),
  L(AA, "Office Supplies, Printing & High-Speed Internet", 'flat', 1, { rate: 600000 }),
  L(BB, "Bank Charges, Currency Conversion & Transfer Fees", 'flat', 1, { rate: 300000 }),
  L(BB, "Production Legal Counsel, Contracts & Clearances", 'flat', 1, { rate: 1500000 }),
  L(CC, "Production Insurance (Cast, Crew, Equipment, Third-Party)", 'flat', 1, { rate: 2000000 }),
];

/* Vertical series / microdrama (about 40 short episodes, 7-day shoot). Per-episode lines use the item unit (qty = episodes). NKÒ starting rates (NGN) on every line. */
export const VERTICAL_ITEMS = [
  L(DEV, "Concept & audience research", 'flat', 1, { rate: 150000 }),
  L(DEV, "Trend & platform research", 'flat', 1, { rate: 50000 }),
  L(DEV, "Writer", 'item', 40, { rate: 15000 }),
  L(DEV, "Script editor", 'flat', 1, { rate: 100000 }),
  L(DEV, "Script printing", 'flat', 1, { rate: 30000 }),
  L(B, "Producer", 'flat', 1, { rate: 800000 }),
  L(B, "Line producer", 'flat', 1, { rate: 400000 }),
  L(C, "Director", 'flat', 1, { rate: 700000 }),
  L(C, "Director's assistant", 'flat', 1, { rate: 100000 }),
  L(D, "Lead cast", 'flat', 1, { slot: 'talent' }),
  L(E, "Casting & auditions", 'flat', 1, { rate: 150000 }),
  L(E, "Rehearsal day", 'flat', 1, { rate: 60000 }),
  L(E, "Support cast", 'flat', 1, { slot: 'talent' }),
  L(E, "Background actors", 'day', 1, { slot: 'talent' }),
  L(F, "Production manager", 'day', 1, { rate: 40000 }),
  L(F, "Production assistants", 'day', 1, { rate: 30000 }),
  L(G, "1st AD", 'day', 1, { rate: 40000 }),
  L(G, "Continuity", 'day', 1, { rate: 20000 }),
  L(H, "DOP / camera operator", 'day', 1, { rate: 80000 }),
  L(H, "Camera assistant", 'day', 1, { rate: 25000 }),
  L(I, "Camera package (vertical rig, lenses)", 'day', 1, { rate: 120000 }),
  L(I, "Gimbal & phone rig", 'day', 1, { rate: 25000 }),
  L(I, "Media & data", 'day', 1, { rate: 10000 }),
  L(J, "Gaffer", 'day', 1, { rate: 35000 }),
  L(J, "Electrician", 'day', 1, { rate: 20000 }),
  L(K, "LED light kit", 'day', 1, { rate: 50000 }),
  L(K, "Generator & fuel", 'day', 1, { rate: 60000 }),
  L(GR, "Grip", 'day', 1, { rate: 20000 }),
  L(M, "Sound recordist", 'day', 1, { rate: 35000 }),
  L(M, "Wireless lavs & recorder", 'day', 1, { rate: 25000 }),
  L(N, "Art director", 'flat', 1, { rate: 150000 }),
  L(O, "Simple SFX & fight choreography", 'flat', 1, { rate: 100000 }),
  L(P, "Set dressing", 'flat', 1, { rate: 100000 }),
  L(Q, "Props assistant", 'day', 1, { rate: 15000 }),
  L(Q, "Props & set dressing", 'flat', 1, { rate: 200000 }),
  L(R, "Picture vehicles", 'day', 1, { slot: 'vehicles' }),
  L(S, "Wardrobe stylist", 'flat', 1, { rate: 150000 }),
  L(S, "Costumes", 'flat', 1, { rate: 250000 }),
  L(T, "Make-up & hair artist", 'day', 1, { rate: 30000 }),
  L(T, "Make-up supplies", 'flat', 1, { rate: 60000 }),
  L(U, "Meals: cast & crew", 'day', 1, { rate: 90000 }),
  L(U, "Water & snacks", 'day', 1, { rate: 15000 }),
  L(V, "Cast & crew transport", 'day', 1, { rate: 60000 }),
  L(V, "Equipment transport", 'day', 1, { rate: 30000 }),
  L(W, "Location fees", 'day', 1, { slot: 'locations' }),
  L(W, "Permits", 'flat', 1, { rate: 50000 }),
  L(X, "Location recce", 'flat', 1, { rate: 80000 }),
  L(Y, "Hooks, teasers & cut-downs", 'flat', 1, { rate: 150000 }),
  L(Y, "Paid social promotion", 'flat', 1, { rate: 300000 }),
  L(Y, "Thumbnails & covers", 'flat', 1, { rate: 50000 }),
  L(Y, "Platform upload & scheduling", 'flat', 1, { rate: 50000 }),
  L(Y, "App / platform distribution fees", 'flat', 1, { rate: 150000 }),
  L(Y, "Influencer & creator seeding", 'flat', 1, { rate: 200000 }),
  L(Z, "Editor (vertical cuts)", 'item', 40, { rate: 10000 }),
  L(Z, "Colourist", 'flat', 1, { rate: 150000 }),
  L(Z, "Sound mix", 'flat', 1, { rate: 120000 }),
  L(Z, "Music licensing", 'flat', 1, { rate: 100000 }),
  L(Z, "Captions & subtitles", 'item', 40, { rate: 2000 }),
  L(Z, "Storage drives", 'flat', 1, { rate: 80000 }),
  L(AA, "Phones, data & internet", 'flat', 1, { rate: 60000 }),
  L(AA, "Office & admin", 'flat', 1, { rate: 50000 }),
  L(BB, "Legal & releases", 'flat', 1, { rate: 100000 }),
  L(CC, "Insurance", 'flat', 1, { rate: 100000 }),
];

/* Music video (2-day shoot). NKÒ starting rates (NGN) on every line. */
export const MUSIC_VIDEO_ITEMS = [
  L(DEV, "Treatment & mood board", 'flat', 1, { rate: 250000 }),
  L(DEV, "Reference research", 'flat', 1, { rate: 50000 }),
  L(DEV, "Concept & storyboard", 'flat', 1, { rate: 200000 }),
  L(DEV, "Shot list", 'flat', 1, { rate: 50000 }),
  L(B, "Producer", 'flat', 1, { rate: 600000 }),
  L(B, "Line producer", 'flat', 1, { rate: 250000 }),
  L(C, "Director", 'flat', 1, { rate: 1500000 }),
  L(C, "Choreographer", 'flat', 1, { rate: 400000 }),
  L(D, "Lead talent / co-star", 'flat', 1, { slot: 'talent' }),
  L(E, "Casting: models & dancers", 'flat', 1, { rate: 150000 }),
  L(E, "Choreography rehearsals", 'day', 1, { rate: 80000 }),
  L(E, "Models & dancers", 'day', 1, { slot: 'talent' }),
  L(E, "Background extras", 'day', 1, { slot: 'talent' }),
  L(F, "Production manager", 'day', 1, { rate: 50000 }),
  L(F, "Production assistants", 'day', 1, { rate: 40000 }),
  L(G, "1st AD", 'day', 1, { rate: 60000 }),
  L(H, "Director of photography", 'day', 1, { rate: 300000 }),
  L(H, "Focus puller", 'day', 1, { rate: 60000 }),
  L(H, "Steadicam / gimbal operator", 'day', 1, { rate: 100000 }),
  L(I, "Cinema camera package", 'day', 1, { rate: 300000 }),
  L(I, "Specialty lenses", 'day', 1, { rate: 80000 }),
  L(I, "Drone & operator", 'day', 1, { rate: 150000 }),
  L(J, "Gaffer", 'day', 1, { rate: 70000 }),
  L(J, "Sparks", 'day', 1, { rate: 50000 }),
  L(K, "Lighting package (LED, tubes, haze)", 'day', 1, { rate: 250000 }),
  L(K, "Generator & fuel", 'day', 1, { rate: 100000 }),
  L(GR, "Grip", 'day', 1, { rate: 30000 }),
  L(GR, "Slider, dolly & crane", 'day', 1, { rate: 120000 }),
  L(M, "Playback operator", 'day', 1, { rate: 40000 }),
  L(M, "Playback speakers & system", 'day', 1, { rate: 50000 }),
  L(N, "Art director", 'flat', 1, { rate: 300000 }),
  L(N, "Set build & dressing", 'flat', 1, { rate: 800000 }),
  L(O, "SFX: smoke, haze, confetti, sparks", 'flat', 1, { rate: 250000 }),
  L(P, "Set dressers", 'day', 1, { rate: 30000 }),
  L(Q, "Props", 'flat', 1, { rate: 300000 }),
  L(R, "Picture vehicles", 'day', 1, { slot: 'vehicles' }),
  L(S, "Stylist", 'flat', 1, { rate: 400000 }),
  L(S, "Wardrobe: artist & dancers", 'flat', 1, { rate: 600000 }),
  L(T, "Make-up artist", 'day', 1, { rate: 60000 }),
  L(T, "Hair stylist", 'day', 1, { rate: 50000 }),
  L(T, "Make-up & hair supplies", 'flat', 1, { rate: 80000 }),
  L(U, "Catering", 'day', 1, { rate: 120000 }),
  L(U, "Water & snacks", 'day', 1, { rate: 20000 }),
  L(V, "Crew & talent transport", 'day', 1, { rate: 90000 }),
  L(V, "Equipment van", 'day', 1, { rate: 50000 }),
  L(W, "Location fees", 'day', 1, { slot: 'locations' }),
  L(W, "Permits", 'flat', 1, { rate: 100000 }),
  L(X, "Location recce", 'flat', 1, { rate: 100000 }),
  L(Y, "BTS videographer", 'day', 1, { rate: 60000 }),
  L(Y, "Stills photographer", 'day', 1, { rate: 80000 }),
  L(Y, "Teasers & cut-downs", 'flat', 1, { rate: 150000 }),
  L(Y, "Release push & premiere", 'flat', 1, { rate: 300000 }),
  L(Y, "Paid social promotion", 'flat', 1, { rate: 200000 }),
  L(Y, "Press, blog & playlist push", 'flat', 1, { rate: 150000 }),
  L(Z, "Editor", 'flat', 1, { rate: 400000 }),
  L(Z, "Colourist", 'flat', 1, { rate: 300000 }),
  L(Z, "VFX artist", 'flat', 1, { rate: 300000 }),
  L(Z, "Storage drives", 'flat', 1, { rate: 80000 }),
  L(Z, "Lyric & title graphics", 'flat', 1, { rate: 150000 }),
  L(Z, "Mastering & deliverables", 'flat', 1, { rate: 50000 }),
  L(Z, "TV & platform delivery", 'flat', 1, { rate: 100000 }),
  L(AA, "Phones & data", 'flat', 1, { rate: 40000 }),
  L(AA, "Admin", 'flat', 1, { rate: 50000 }),
  L(BB, "Releases & legal", 'flat', 1, { rate: 80000 }),
  L(CC, "Insurance", 'flat', 1, { rate: 150000 }),
];

/* Feature documentary. Contributors are listed under Talents from the script or treatment. NKÒ starting rates (NGN) on every line. */
export const DOCUMENTARY_ITEMS = [
  L(DEV, "Research & development", 'flat', 1, { rate: 800000 }),
  L(DEV, "Archive research", 'flat', 1, { rate: 400000 }),
  L(DEV, "Fixers & local researchers", 'day', 1, { rate: 30000 }),
  L(DEV, "Writer / story producer", 'flat', 1, { rate: 800000 }),
  L(DEV, "Transcription & translation", 'flat', 1, { rate: 300000 }),
  L(B, "Executive producer", 'flat', 1, { rate: 1500000 }),
  L(B, "Producer", 'flat', 1, { rate: 1500000 }),
  L(B, "Associate producer", 'flat', 1, { rate: 500000 }),
  L(C, "Director", 'flat', 1, { rate: 2500000 }),
  L(C, "Narrator / presenter", 'flat', 1, { rate: 500000 }),
  L(D, "Main contributors", 'flat', 1, { slot: 'talent' }),
  L(E, "Other contributors", 'flat', 1, { slot: 'talent' }),
  L(E, "Contributor releases & honoraria", 'flat', 1, { rate: 150000, keep: true }),
  L(F, "Pre-interviews & access", 'flat', 1, { rate: 300000 }),
  L(F, "Production manager", 'week', 1, { rate: 120000 }),
  L(F, "Production coordinator", 'week', 1, { rate: 80000 }),
  L(F, "Fixer / local coordinator", 'day', 1, { rate: 30000 }),
  L(G, "Continuity & logging assistant", 'day', 1, { rate: 20000 }),
  L(H, "DOP / camera operator", 'day', 1, { rate: 120000 }),
  L(H, "Second shooter", 'day', 1, { rate: 60000 }),
  L(H, "Camera assistant", 'day', 1, { rate: 25000 }),
  L(I, "Documentary camera package", 'day', 1, { rate: 120000 }),
  L(I, "Lenses", 'day', 1, { rate: 40000 }),
  L(I, "Drone & operator", 'day', 1, { rate: 100000 }),
  L(I, "Media & data", 'day', 1, { rate: 15000 }),
  L(J, "Lighting technician", 'day', 1, { rate: 35000 }),
  L(K, "Interview lighting kit", 'day', 1, { rate: 40000 }),
  L(K, "Portable power & batteries", 'day', 1, { rate: 20000 }),
  L(GR, "Grip & camera support (slider, tripod dolly)", 'day', 1, { rate: 30000 }),
  L(M, "Sound recordist", 'day', 1, { rate: 50000 }),
  L(M, "Sound kit (lavs, boom, recorder)", 'day', 1, { rate: 30000 }),
  L(N, "Interview set & art assistant", 'flat', 1, { rate: 100000 }),
  L(O, "Safety & security for sensitive locations", 'flat', 1, { rate: 200000 }),
  L(P, "Location dressing", 'flat', 1, { rate: 80000 }),
  L(Q, "Props & set dressing for interviews", 'flat', 1, { rate: 100000 }),
  L(R, "Picture vehicles", 'day', 1, { slot: 'vehicles' }),
  L(S, "Presenter wardrobe", 'flat', 1, { rate: 100000 }),
  L(T, "Make-up for interviews", 'day', 1, { rate: 25000 }),
  L(U, "Flights", 'flat', 1, { rate: 800000 }),
  L(U, "Per diems", 'day', 1, { rate: 60000 }),
  L(U, "Accommodation", 'day', 1, { rate: 80000 }),
  L(U, "Meals", 'day', 1, { rate: 50000 }),
  L(V, "Vehicles", 'day', 1, { rate: 70000 }),
  L(V, "Fuel", 'day', 1, { rate: 30000 }),
  L(W, "Location fees", 'day', 1, { slot: 'locations' }),
  L(W, "Filming permits & access fees", 'flat', 1, { rate: 300000 }),
  L(X, "Recce & travel planning", 'flat', 1, { rate: 400000 }),
  L(Y, "Trailer", 'flat', 1, { rate: 200000 }),
  L(Y, "Poster & key art", 'flat', 1, { rate: 150000 }),
  L(Y, "Impact & outreach screenings", 'flat', 1, { rate: 500000 }),
  L(Y, "Festival submissions", 'flat', 1, { rate: 300000 }),
  L(Y, "Sales agent & distribution fees", 'flat', 1, { rate: 500000 }),
  L(Y, "Social media campaign", 'flat', 1, { rate: 300000 }),
  L(Y, "Publicist & PR", 'flat', 1, { rate: 500000 }),
  L(Z, "Editor", 'flat', 1, { rate: 2000000 }),
  L(Z, "Assistant editor", 'flat', 1, { rate: 400000 }),
  L(Z, "Colourist", 'flat', 1, { rate: 400000 }),
  L(Z, "Sound designer & mixer", 'flat', 1, { rate: 500000 }),
  L(Z, "Composer", 'flat', 1, { rate: 600000 }),
  L(Z, "Archive footage licensing", 'flat', 1, { rate: 1000000 }),
  L(Z, "Music licensing", 'flat', 1, { rate: 300000 }),
  L(Z, "Graphics & animation", 'flat', 1, { rate: 400000 }),
  L(Z, "Subtitles & translation", 'flat', 1, { rate: 200000 }),
  L(Z, "Storage drives", 'flat', 1, { rate: 200000 }),
  L(Z, "DCP & deliverables", 'flat', 1, { rate: 300000 }),
  L(AA, "Production office & admin", 'flat', 1, { rate: 300000 }),
  L(AA, "Phones & data", 'flat', 1, { rate: 100000 }),
  L(BB, "Legal & clearances", 'flat', 1, { rate: 400000 }),
  L(CC, "Insurance", 'flat', 1, { rate: 300000 }),
];

/* Creator content (4-episode online series). Per-episode lines use the item unit (qty = episodes). NKÒ starting rates (NGN) on every line. */
export const CREATOR_ITEMS = [
  L(DEV, "Topic & trend research", 'flat', 1, { rate: 50000 }),
  L(DEV, "Audience analytics tools", 'flat', 1, { rate: 30000 }),
  L(DEV, "Script writer", 'item', 4, { rate: 20000 }),
  L(DEV, "Script editing", 'flat', 1, { rate: 30000 }),
  L(B, "Producer", 'flat', 1, { rate: 150000 }),
  L(C, "Creator / host fee", 'flat', 1, { rate: 150000 }),
  L(C, "Director", 'flat', 1, { rate: 100000 }),
  L(D, "Featured talent", 'flat', 1, { slot: 'talent' }),
  L(E, "Supporting talent", 'flat', 1, { slot: 'talent' }),
  L(F, "Planning & pre-production meeting", 'flat', 1, { rate: 20000 }),
  L(F, "Production assistant", 'day', 1, { rate: 15000 }),
  L(G, "Shoot coordinator / continuity", 'day', 1, { rate: 15000 }),
  L(H, "Videographer / second shooter", 'day', 1, { rate: 40000 }),
  L(I, "Camera kit rental", 'day', 1, { rate: 40000 }),
  L(I, "Gimbal & tripod", 'day', 1, { rate: 10000 }),
  L(I, "Media cards", 'flat', 1, { rate: 20000 }),
  L(J, "Lighting assistant", 'day', 1, { rate: 10000 }),
  L(K, "LED & ring lights", 'day', 1, { rate: 15000 }),
  L(K, "Power backup / inverter", 'day', 1, { rate: 10000 }),
  L(GR, "Grip & rigging assistant", 'day', 1, { rate: 10000 }),
  L(M, "Audio engineer", 'day', 1, { rate: 20000 }),
  L(M, "Wireless mics", 'day', 1, { rate: 10000 }),
  L(N, "Set stylist", 'flat', 1, { rate: 40000 }),
  L(O, "Practical effects", 'flat', 1, { rate: 20000 }),
  L(P, "Set dressing", 'flat', 1, { rate: 30000 }),
  L(Q, "Props & backdrop", 'flat', 1, { rate: 40000 }),
  L(R, "Picture vehicles", 'day', 1, { slot: 'vehicles' }),
  L(S, "Wardrobe", 'flat', 1, { rate: 50000 }),
  L(T, "Make-up & grooming", 'day', 1, { rate: 20000 }),
  L(U, "Meals & water", 'day', 1, { rate: 15000 }),
  L(V, "Transport", 'day', 1, { rate: 15000 }),
  L(W, "Location fees", 'day', 1, { slot: 'locations' }),
  L(X, "Location recce", 'flat', 1, { rate: 20000 }),
  L(Y, "Paid promotion", 'flat', 1, { rate: 100000 }),
  L(Y, "Cut-downs for reels & shorts", 'flat', 1, { rate: 30000 }),
  L(Y, "Platform upload & distribution", 'flat', 1, { rate: 10000 }),
  L(Y, "Brand partnership sales commission", 'flat', 1, { rate: 50000 }),
  L(Z, "Editor", 'item', 4, { rate: 30000 }),
  L(Z, "Thumbnail designer", 'item', 4, { rate: 5000 }),
  L(Z, "Music & sound effects library", 'flat', 1, { rate: 20000 }),
  L(Z, "Captions", 'item', 4, { rate: 2000 }),
  L(AA, "Data & internet", 'flat', 1, { rate: 30000 }),
  L(AA, "Software subscriptions", 'flat', 1, { rate: 30000 }),
  L(BB, "Releases & legal", 'flat', 1, { rate: 20000 }),
  L(CC, "Equipment insurance", 'flat', 1, { rate: 30000 }),
];

/* Podcast (10-episode season, audio and video). Per-episode lines use the item unit (qty = episodes). NKÒ starting rates (NGN) on every line. */
export const PODCAST_ITEMS = [
  L(DEV, "Topic & guest research", 'flat', 1, { rate: 100000 }),
  L(DEV, "Audience research", 'flat', 1, { rate: 50000 }),
  L(DEV, "Episode outlines & scripts", 'item', 10, { rate: 10000 }),
  L(DEV, "Show notes", 'item', 10, { rate: 5000 }),
  L(B, "Executive producer", 'flat', 1, { rate: 200000 }),
  L(B, "Producer", 'item', 10, { rate: 20000 }),
  L(C, "Host fee", 'item', 10, { rate: 25000 }),
  L(C, "Co-host fee", 'item', 10, { rate: 15000 }),
  L(D, "Headline guest fees", 'item', 10, { rate: 30000, keep: true }),
  L(E, "Guest honoraria", 'item', 10, { rate: 20000, keep: true }),
  L(F, "Guest booking & coordination", 'flat', 1, { rate: 80000 }),
  L(F, "Pre-interviews", 'flat', 1, { rate: 40000 }),
  L(F, "Production assistant", 'item', 10, { rate: 5000 }),
  L(G, "Run-of-show & continuity", 'item', 10, { rate: 5000 }),
  L(H, "Camera operators (video episodes)", 'item', 10, { rate: 20000 }),
  L(I, "Camera kit (video episodes)", 'item', 10, { rate: 25000 }),
  L(J, "Lighting technician", 'item', 10, { rate: 5000 }),
  L(K, "Studio lighting", 'item', 10, { rate: 5000 }),
  L(K, "Power backup / inverter", 'item', 10, { rate: 5000 }),
  L(GR, "Mic arms, stands & rigging", 'flat', 1, { rate: 40000 }),
  L(M, "Recording engineer", 'item', 10, { rate: 15000 }),
  L(M, "Mics, interface & headphones (gear share)", 'flat', 1, { rate: 60000 }),
  L(N, "Set design & branding", 'flat', 1, { rate: 150000 }),
  L(O, "Live-show effects (lights, haze)", 'flat', 1, { rate: 30000 }),
  L(P, "Set dressing & plants", 'flat', 1, { rate: 40000 }),
  L(Q, "Set props & backdrop", 'flat', 1, { rate: 80000 }),
  L(R, "Picture vehicles (on-location episodes)", 'flat', 1, { rate: 50000 }),
  L(S, "Host wardrobe", 'flat', 1, { rate: 60000 }),
  L(T, "Host grooming", 'item', 10, { rate: 5000 }),
  L(U, "Refreshments", 'item', 10, { rate: 5000 }),
  L(V, "Guest transport", 'item', 10, { rate: 5000 }),
  L(W, "Recording studio / room rental", 'item', 10, { rate: 25000 }),
  L(X, "Studio booking & facility fees", 'flat', 1, { rate: 50000 }),
  L(Y, "Social clips & audiograms", 'item', 10, { rate: 10000 }),
  L(Y, "Cover art", 'flat', 1, { rate: 30000 }),
  L(Y, "Paid promotion", 'flat', 1, { rate: 100000 }),
  L(Y, "Distribution to Spotify, Apple & YouTube", 'flat', 1, { rate: 10000 }),
  L(Y, "Sponsorship sales commission", 'flat', 1, { rate: 50000 }),
  L(Y, "Social media management", 'flat', 1, { rate: 50000 }),
  L(Z, "Audio editor & mixer", 'item', 10, { rate: 20000 }),
  L(Z, "Video editor", 'item', 10, { rate: 20000 }),
  L(Z, "Intro & outro music licensing", 'flat', 1, { rate: 30000 }),
  L(Z, "Transcription", 'item', 10, { rate: 4000 }),
  L(AA, "Hosting platform fee", 'flat', 1, { rate: 60000 }),
  L(AA, "Software subscriptions", 'flat', 1, { rate: 40000 }),
  L(BB, "Guest releases & legal", 'flat', 1, { rate: 30000 }),
  L(CC, "Equipment insurance", 'flat', 1, { rate: 50000 }),
];

/* Animation (2D episode, about 11 minutes). Live-action departments carry their animation equivalent (camera = layout, lighting = compositing, location = studio). NKÒ starting rates (NGN) on every line. */
export const ANIMATION_ITEMS = [
  L(DEV, "Concept & world research", 'flat', 1, { rate: 300000 }),
  L(DEV, "Cultural & visual reference research", 'flat', 1, { rate: 100000 }),
  L(DEV, "Writer", 'flat', 1, { rate: 300000 }),
  L(DEV, "Script editor", 'flat', 1, { rate: 100000 }),
  L(B, "Producer", 'flat', 1, { rate: 600000 }),
  L(B, "Line producer", 'flat', 1, { rate: 300000 }),
  L(C, "Animation director", 'flat', 1, { rate: 800000 }),
  L(C, "Storyboard artist", 'flat', 1, { rate: 400000 }),
  L(D, "Lead voice actors", 'flat', 1, { slot: 'talent' }),
  L(E, "Voice casting", 'flat', 1, { rate: 100000 }),
  L(E, "Supporting voice actors", 'flat', 1, { slot: 'talent' }),
  L(E, "Walla & crowd voices", 'day', 1, { slot: 'talent' }),
  L(F, "Animatic planning & scheduling", 'flat', 1, { rate: 100000 }),
  L(F, "Production manager", 'week', 1, { rate: 80000 }),
  L(F, "Production coordinator", 'week', 1, { rate: 50000 }),
  L(G, "Production assistant / continuity checker", 'flat', 1, { rate: 100000 }),
  L(H, "Layout & camera artist", 'flat', 1, { rate: 300000 }),
  L(I, "Workstations & software licences", 'flat', 1, { rate: 400000 }),
  L(I, "Render farm / cloud rendering", 'flat', 1, { rate: 300000 }),
  L(J, "Lighting & compositing artist", 'flat', 1, { rate: 300000 }),
  L(K, "Studio power backup (inverter & fuel)", 'flat', 1, { rate: 150000 }),
  L(GR, "Character rigging artist", 'flat', 1, { rate: 300000 }),
  L(M, "Voice recording engineer", 'day', 1, { rate: 30000 }),
  L(M, "Recording studio hire", 'day', 1, { rate: 50000 }),
  L(N, "Art director", 'flat', 1, { rate: 400000 }),
  L(N, "Character designer", 'flat', 1, { rate: 300000 }),
  L(N, "Background designer", 'flat', 1, { rate: 300000 }),
  L(N, "Asset library & model purchases", 'flat', 1, { rate: 100000 }),
  L(O, "FX animator (fire, water, particles)", 'flat', 1, { rate: 250000 }),
  L(P, "Background clean-up & dressing artist", 'flat', 1, { rate: 150000 }),
  L(Q, "Prop & asset designer", 'flat', 1, { rate: 150000 }),
  L(R, "Vehicle & transport designs", 'flat', 1, { rate: 100000 }),
  L(S, "Character costume design", 'flat', 1, { rate: 100000 }),
  L(T, "Character colour & texture styling", 'flat', 1, { rate: 150000 }),
  L(U, "Studio meals & refreshments", 'week', 1, { rate: 40000 }),
  L(V, "Transport for recording days", 'day', 1, { rate: 20000 }),
  L(W, "Studio space rental", 'flat', 1, { rate: 300000 }),
  L(X, "Studio manager & facility fees", 'flat', 1, { rate: 100000 }),
  L(Y, "Trailer & teasers", 'flat', 1, { rate: 150000 }),
  L(Y, "Key art", 'flat', 1, { rate: 100000 }),
  L(Y, "Social media campaign", 'flat', 1, { rate: 200000 }),
  L(Y, "Festival submissions", 'flat', 1, { rate: 100000 }),
  L(Y, "Distribution fees", 'flat', 1, { rate: 200000 }),
  L(Y, "Paid digital ads", 'flat', 1, { rate: 200000 }),
  L(Y, "Licensing & merchandise sales", 'flat', 1, { rate: 150000 }),
  L(Z, "Animators (key & in-between)", 'flat', 1, { rate: 2000000 }),
  L(Z, "Clean-up & colour artists", 'flat', 1, { rate: 600000 }),
  L(Z, "Editor", 'flat', 1, { rate: 200000 }),
  L(Z, "Composer", 'flat', 1, { rate: 300000 }),
  L(Z, "Sound designer & mixer", 'flat', 1, { rate: 250000 }),
  L(Z, "Music licensing", 'flat', 1, { rate: 80000 }),
  L(Z, "Subtitles & dubbing", 'flat', 1, { rate: 150000 }),
  L(Z, "Storage & backup", 'flat', 1, { rate: 80000 }),
  L(Z, "Broadcaster / platform deliverables", 'flat', 1, { rate: 150000 }),
  L(AA, "Internet & cloud storage", 'flat', 1, { rate: 100000 }),
  L(AA, "Office admin", 'flat', 1, { rate: 80000 }),
  L(BB, "Legal & voice talent contracts", 'flat', 1, { rate: 100000 }),
  L(CC, "Insurance", 'flat', 1, { rate: 50000 }),
];

/* ── Reference rates (NGN) ──
   Taken from the source budgets so a new budget opens with real figures instead of ₦0.
   A number keeps the line's unit; { rate, unit } also changes it — used where the source books a
   lump sum ("allow") on a line that would otherwise be multiplied by shoot days or weeks.
   Lines the source leaves at 0 stay at 0. Rates are in naira; buildScriptBudget converts them. */
const withRates = (items, rates, label) => {
  Object.entries(rates).forEach(([description, r]) => {
    const it = items.find(i => i.description === description);
    if (!it) throw new Error(`${label} rate for unknown line: ${description}`);
    const { rate, unit } = typeof r === 'number' ? { rate: r } : r;
    it.rate = rate;
    if (unit) it.unit = unit;
  });
};
const flat = rate => ({ rate, unit: 'flat' });

// OBI AGU feature budget (BUDGET BREAKDOWN sheet), naira.
withRates(FEATURE_FILM_ITEMS, {
  'Development workshop fees': 850000,
  'Writers workshop fees': 400000,
  'Script hard copies': 279550,
  'Table read': 363750,
  'Location recce': 4231872,
  'Line producer': 2000000,
  'Director': 10000000,
  'Associate producer: prep/shoot/wrap': 1000000,
  'Production manager: prep/shoot/wrap': 1000000,
  'Production coordinator: prep/shoot/wrap': 700000,
  'Production assistants: shoot': flat(300000),          // 2 × ₦150,000
  'Extras coordinator: shoot': 250000,
  '1st AD: prep/shoot': 600000,                         // per week
  '2nd AD: shoot': 150000,                              // per week
  '3rd AD: shoot': 100000,                              // per call
  'Director of photography: shoot': 5000000,
  '1st AC / focus puller: prep/shoot/wrap': 2100000,
  '2nd assistant camera: prep/shoot/wrap': 400000,
  'Camera technician': flat(600000),
  'Key grip: prep/shoot/wrap': flat(1300000),
  'Camera & grip rental package (bodies ×2, lenses, support)': 2150000, // ₦38.7M over 18 days
  'Camera consumables': 380000,
  'Grip consumables': 150000,
  'Gaffer: prep/shoot/wrap': 400000,                    // per week
  'Best boy: prep/shoot/wrap': 200000,
  'Best boy 2': 100000,
  'Sparks': 400000,
  'Cherry picker': flat(3300000),                        // 6 days × ₦550,000
  'Gels, diffusion & consumables': 555700,
  'Sound mixer: prep & shoot': 750000,
  'Assistant sound engineer: prep & shoot': 200000,     // per week
  'Boom swinger: shoot': 150000,                        // per week
  'Batteries': 340000,
  'Production designer: prep/shoot/wrap': flat(22309700),
  'Stylist / costume designer: prep/shoot/wrap': 12000000,
  'Key make-up artist: prep/shoot/wrap': 12880000,
  'Crew coaster bus (30-seater)': flat(3045500),
  'Light & grip truck': flat(1350000),
  'Fuel allowance: cars': flat(6000000),                // 10 × ₦600,000
  'Transport allowance': 10000,
  'Flights': 10080450,
  'Unit set captain': 150000,
  'On-set unit assistants': 150000,                      // per week
  'Security': flat(2385000),
  'Unit package': flat(800000),
  'Portable toilets': 210000,                            // per day
  'Set nurse': 300000,
  'Cast catering': flat(12305600),
  'Water, soft drinks, coffee & tea': 665500,
  'Ice (for cooling)': 20000,                            // 2 × ₦10,000 per day
  'Craft services: crew': 60000,                        // 60 × ₦1,000 per day
  'Craft services: cast & day players': 15000,          // 10 × ₦1,500 per day
  'Food delivery': 30000,                                // per day
  'Accommodation: key cast': flat(8587500),
  'Accommodation: crew': flat(13140000),
  'Phones, telephone & data': 200000,
  'Office supplies': 300000,
  'Legal fees': 1250000,
  'Lab & data-management software': 5000000,
  'Stills photographer': 1700000,
  'BTS package': 2300000,
}, 'feature');

// Elektra has no rates; these are OBI AGU fees as day rates (fee ÷ 18 shoot days), rounded.
// Department lump sums (art, wardrobe, make-up) are not converted — a feature's department
// total is not a fair price for a short — so those lines stay at 0 for the producer to price.
withRates(SHORT_FILM_ITEMS, {
  'Producer': { rate: 110000, unit: 'day' },
  'Director': { rate: 555000, unit: 'day' },
  'Assistant director': { rate: 100000, unit: 'day' },
  'Production manager': { rate: 55000, unit: 'day' },
  'Production assistant': 25000,
  'Director of photography (DP)': 280000,
  'First AC': 115000,
  'Second AC': 20000,
  'Key grip': 215000,
  'Camera package rental': 2150000,
  'Gaffer': 65000,
  'Best boy': 35000,
  'Lighting kit rental': 30000,
  'Sound mixer': 40000,
  'Boom swinger': 25000,
  'Sound utility': 35000,
  'Location fees': 120000,
  'Water': 35000,
  'Medic': 15000,
  'Meals': 90000,
}, 'short');

// Bardar Brandy campaign budget, naira (NO. × RATE).
withRates(COMMERCIAL_ITEMS, {
  'Producer': 2000000,
  'Director': 2000000,
  'Models (5)': 1500000,
  'Extras: background audience (20)': 1000000,          // 20 × ₦50,000 per day
  '1st assistant director': flat(1000000),
  'Production managers': 500000,
  'Production coordinators': 300000,
  'Runners': 50000,
  'DOP': 1500000,
  'Camera operators': 200000,
  'Camera assistants': 100000,
  'Grip': 500000,
  'Camera': 850000,
  'Camera accessories (lens, track/dolly, steadicam, etc.)': 2000000,
  'Grip accessories': 750000,
  'Gaffer + best boy': 500000,
  'Lighting accessories': 1500000,
  'Sound engineer and equipment (2)': 1000000,           // 2 × ₦500,000 per day
  'Art director, crew & set-up': flat(7000000),             // one package, not per day
  'Studio': 3000000,
  'Kiosk': 2000000,
  'Wardrobe for talent (5)': 1000000,                    // 5 × ₦200,000
  'Stylist': 2000000,
  'Hair and make-up (5 talent)': 1250000,                // 5 × ₦250,000 per day
  'Transportation: crew': 200000,
  'Transportation: talents': 200000,
  'Protocol officers (2)': 400000,                       // 2 × ₦200,000 per day
  'Catering: crew and talent (50)': 1000000,            // 50 × ₦20,000 per day
  'Catering: client (2)': 60000,                        // 2 × ₦30,000 per day
  'Hard drives, etc.': 100000,                           // × 2
  'Graphics': 1500000,
  'Editor': 1500000,
  'Colorist': 1000000,
  'Final mix': 500000,
  'Title sequence': 1500000,
  'Music': 2500000,
  'Sound pack': 800000,
  'Campaign photography': flat(10000000),                   // one campaign shoot package
}, 'commercial');

/* ── NKÒ starting rates (NGN) ──
   The source budgets left many lines at 0 (OBI AGU booked kit inside one camera package and priced
   post, marketing and distribution elsewhere; Elektra has no figures at all). A line at ₦0 reads as an
   error, so every unpriced line gets a starting rate here: a mid-range Lagos market figure per unit
   (per day, per week or flat), for the producer to replace with their own quotes.
   The source rates above always win; these only fill lines that would otherwise be ₦0.
   VAT & withholding tax stays at 0 on purpose: the Budget page adds VAT on top of the total. */
export const STARTING_RATES = {
  feature: {
    'Research & development': 500000, 'Research materials & archival references': 200000, 'Translator': 150000,
    'Writers': 2500000, 'Script consultant / editor': 500000, 'Copyright registration': 50000,
    'Casting: Nigeria': 600000, 'Rehearsals': 500000, 'Scheduling': 250000,
    'Executive producer': 3000000, 'Producer': 5000000, "Director's assistant": 300000,
    'Production admin': 300000, 'Cast coordinator: shoot': 300000, 'Script supervisor / continuity': 150000,
    'Location manager': 150000, 'Location scout': 100000,
    'Camera overtime': 50000, '2nd camera / VT assistant': 300000, 'DIT: prep/shoot/wrap': 120000, 'DIT assistant': 60000,
    'Grip best boy: shoot': 80000, 'Grip assistants: shoot': 120000,
    'Full-frame cine prime lens set': 150000, 'Cine zoom lens': 80000, 'Stabiliser / gimbal (Ronin, Tilta Float)': 50000,
    'Media: SSD cards & reader': 25000, 'Director & focus monitors': 40000, 'Follow-focus kit': 20000,
    'Filters: polariser & ND set': 15000, 'Matte boxes': 15000, 'Headset comms': 20000,
    'Wireless video transmitters (Teradek)': 50000, 'Mag-liner / camera cart': 30000,
    'Tripods, baby legs & hi-hat with fluid head': 30000, 'Dolly & track': 80000, 'Shoulder rig': 15000,
    'Suction cups & car mount': 30000, 'Slider': 20000, 'Grip kit: apple boxes, clamps, straps, magic arms, wedges, sandbags': 40000,
    'Crane': 1500000, 'Process truck': 800000, 'Camera box rentals': 30000,
    'Generator operator': 100000, 'Pre-lighting team': 300000,
    'LED / soft light package': 150000, 'Tube lights': 40000, 'HMI package': 150000, 'Haze machines': 25000,
    'Light stands: C-stands, combos, low boys, giant stands, boom arm': 30000, 'Frames & rags: silks, bounce, solids, flags': 30000,
    'Grip support: clamps, magic arms, poly boards': 20000, '100KVA generator incl. distribution, truck & driver': 250000,
    '50KVA generator incl. distribution, truck & driver': 150000, 'Power cables, distro & sockets': 30000,
    'V-lock batteries & D-tap': 20000, 'Generator fuel': 120000, 'Equipment bus': 60000,
    'Location sound mixer / recorder & accessories': 60000, 'Shotgun microphones': 15000, 'Boom poles with wind shields': 10000,
    'Lavalier microphones': 15000, 'Radio mic body packs': 20000, 'Wireless timecode generators': 15000,
    'Director & producer monitoring headsets': 10000, 'On-camera reference sound': 5000, 'Tape & belts': 30000,
    'Production design coordinator': 120000, 'Assistant art director: shoot': 150000, 'Art department runner: shoot': 40000,
    'Graphic designer: prep & shoot': 80000, 'Set decorator': 120000, 'Set assistant & standby: shoot': 60000,
    'Props master: prep/shoot/wrap': 100000, 'Standby props: prep/shoot/wrap': 60000,
    'Set dressing hire & purchasing': 3000000, 'Props hire & purchasing': 2000000, 'Market allowance': 300000,
    'Border allowance': 150000, 'Art department box rentals': 30000, 'Picture vehicle fuel allowance': 300000,
    'Film permits': 500000, 'Permissions & town council payouts': 600000,
    'Wardrobe manager: prep/shoot/wrap': 120000, 'Wardrobe mistress: prep/shoot/wrap': 80000, 'Wardrobe standby: shoot': 50000,
    'Lead wardrobe manufacturing & materials': 2500000, 'Support wardrobe manufacturing & hire': 1200000, 'Laundry allowance': 200000,
    'Make-up assistant': 80000, 'Special effects make-up': 200000, 'Make-up supplies': 400000, 'SFX make-up supplies': 300000,
    'Lead hair dresser: prep/shoot/wrap': 120000, 'Assistant hair dresser: shoot': 60000, 'Hair consumables': 300000,
    'Stunt director': 800000, 'Emergency services standby': 150000,
    'Drivers: production & art department': 180000, 'Drivers': 270000, 'Production van': 50000, 'Artist vehicle': 45000,
    'Director / DOP vehicle': 45000, 'Camera van': 50000, 'Wardrobe van': 45000, 'Glam team van': 45000,
    'Art department van': 50000, 'Unit van': 45000, 'Location scout vehicle': 40000, 'Fuel allowance: vans, SUVs & bus': 60000,
    'Two-way radios & headsets': 40000, 'Medical kit (on-set & office)': 100000, 'Crew catering: shoot (incl. weekends)': 300000,
    'Background actors meals & water': 50000, 'Accommodation: above-the-line crew': 150000,
    'Courier / uploads': 150000, 'Production office rental': 600000,
    'Audit fees': 500000, 'Bank fees': 150000, 'Insurance: production package': 1500000, 'Completion bond': 1000000,
    'Post-production supervisor': 1000000, 'Sync & assembly editor': 100000, 'Editor': 250000, 'Online / conform editor': 80000,
    'Colourist': 150000, 'VFX supervision & round trips': 800000, 'Dialogue editor': 600000, 'Sound FX editor': 500000,
    'Foley artist': 400000, 'Re-recording mixer': 600000, 'Composer: original score': 2000000, 'Post crew catering': 200000,
    'RAID storage drives': 1200000, 'Portable shuttle drives': 300000, 'Editing software licences': 400000,
    'Online / conform system': 50000, 'Grade system': 80000, 'Cinema grade tweak': 300000, 'VFX': 3000000,
    'Titles & opening sequence': 300000, 'End credits': 100000, 'ADR': 500000, 'Spotting': 100000, 'Foley recording': 400000,
    'Premix': 500000, 'Final mix: 5.1 & stereo': 1000000, 'M&E, DME & PM creation & delivery': 400000,
    'Music buy-out & library music': 800000, 'Colour & mix reviews': 150000, 'Internal QC': 150000, 'Backup power': 300000,
    'Marketing shoot': 800000, 'Marketing material design & development': 400000, 'Trailer edit': 400000, 'Trailer mix': 200000,
    'Poster & key art': 300000, 'Premiere & press screening': 5000000,
    '4K texted & textless masters': 300000, 'Trailer masters': 100000, 'QC & final deliveries': 400000,
    'Subtitles, SDH & translations': 500000, 'DCP mastering & cinema delivery drive': 600000, 'Festival submissions': 400000,
    'Sales agent & distribution fees': 1000000, 'Archiving: masters, MP4s & DCP': 150000,
  },
  short: {
    'Research & references': 100000, 'Script writer': 300000, 'Script printing': 30000,
    'Recce meeting': 50000, 'Casting & auditions': 150000, 'Rehearsals': 100000, 'Script supervisor': 25000,
    'Drone operator': 150000, 'Generator & fuel': 80000, 'Sound equipment rental': 50000,
    'Art director': 200000, 'Art assistant': 15000, 'Props master': 80000, 'Props': 150000, 'Set dressing': 150000,
    'Location permits': 50000, 'Costume / wardrobe': 150000, 'Wardrobe assistant': 15000, 'Principal cast costumes': 150000,
    'Make-up artist': 40000, 'Make-up assistant': 15000, 'Equipment transport': 50000, 'Cast & crew transport': 80000,
    'Accommodation': 100000, 'Communication & data': 50000, 'Insurance': 100000,
    'Edit': 300000, 'Colour': 200000, 'Sound design': 200000, 'Final mix': 150000,
    'Storage drives': 120000, 'Music licensing': 150000, 'BTS': 100000, 'Stills & poster': 80000,
    'Festival submissions': 150000, 'Screening masters & deliverables': 200000,
    'Special effects & stunts': 100000,
  },
  commercial: {
    'Treatment, mood board & creative research': 500000, 'Script / concept & storyboard': 600000,
    'Casting, recce & pre-production meeting (PPM)': 600000, 'Talent usage & buy-out rights': 1500000,
    'Voice-over artist': 300000, 'Hero product & pack-shot props': 500000, 'Production insurance': 500000,
    'Regulatory vetting & approval (e.g. ARCON)': 350000, 'Broadcast & platform deliverables': 300000,
    'Sound equipment (if hired separately)': 150000, 'Special effects & stunts': 500000,
  },
};

/* Starting rates for lines built from the script itself, matched on how their description starts. */
const SCRIPT_LINE_RATES = [
  ['Armourer & prop weapons', 150000], ['Blank rounds & bullet-hit squibs', 300000],
  ['Pyrotechnics technician & effects', 400000], ['Fight / stunt coordinator & stunt performers', 300000],
  ['Water safety team & divers', 250000], ['Smoke & atmospherics', 100000],
  ['Intimacy coordinator', 150000], ['Uniforms: manufacture & hire', 400000],
];

// Lines saved before the dashes were taken out ("Gaffer — prep/shoot/wrap") still find their starting rate.
const descKey = (d = '') => String(d).replace(/\s+—\s+/g, ': ');
const rateKey = (type = '') => {
  const t = String(type).toLowerCase();
  if (/short/.test(t)) return 'short';
  if (/branded|commercial/.test(t)) return 'commercial';
  if (/television|tv\b|series \/ tv|tv show/.test(t)) return 'tv';
  if (/vertical|micro/.test(t)) return 'vertical';
  if (/music video/.test(t)) return 'musicvideo';
  if (/documentary/.test(t)) return 'documentary';
  if (/creator/.test(t)) return 'creator';
  if (/podcast/.test(t)) return 'podcast';
  if (/animation|cartoon/.test(t)) return 'animation';
  return 'feature';
};

/* The A–Z template for a production type. "Other" and unknown types use the feature structure. */
export function templateForType(type = '') {
  return {
    short: SHORT_FILM_ITEMS, commercial: COMMERCIAL_ITEMS, tv: TELEVISION_ITEMS, vertical: VERTICAL_ITEMS,
    musicvideo: MUSIC_VIDEO_ITEMS, documentary: DOCUMENTARY_ITEMS, creator: CREATOR_ITEMS,
    podcast: PODCAST_ITEMS, animation: ANIMATION_ITEMS,
  }[rateKey(type)] || FEATURE_FILM_ITEMS;
}

/* A copy of a template with every ₦0 line given its starting rate (the source rates are untouched). */
export function withStartingRates(items = [], type = '') {
  const table = STARTING_RATES[rateKey(type)] || {};
  return items.map(it => ((Number(it.rate) || 0) > 0 || !(descKey(it.description) in table) ? { ...it } : { ...it, rate: table[descKey(it.description)] }));
}

/* Rates for the lines buildScriptBudget generates from the script, per production type (NGN).
   feature    lead = average of OBI AGU's priced leads, support = OBI AGU's typical support fee,
              talking extras = OBI AGU day-player call, location = OBI AGU locations ÷ 23 sets
   commercial lead/support = Bardar model fee, extras = Bardar ₦50,000 per extra per day,
              location = average of Bardar's studio and kiosk day rates
   short      feature talent fees as day rates (÷ 18), extras as feature */
export const SCRIPT_PRICING = {
  feature: {
    lead: { rate: 3250000, unit: 'flat' }, support: { rate: 1000000, unit: 'flat' },
    talkingExtra: 100000, extraPerHead: 50000, backgroundHeads: 10, location: 120000, vehicle: 60000,
  },
  short: {
    lead: { rate: 180000, unit: 'day' }, support: { rate: 55000, unit: 'day' },
    talkingExtra: 100000, extraPerHead: 50000, backgroundHeads: 10, location: 120000, vehicle: 40000,
  },
  commercial: {
    lead: { rate: 300000, unit: 'flat' }, support: { rate: 300000, unit: 'flat' },
    talkingExtra: 50000, extraPerHead: 50000, backgroundHeads: 20, location: 2500000, vehicle: 100000,
  },
  // NKÒ starting fees for the other types (series fees for TV, honoraria for documentary contributors).
  tv: {
    lead: { rate: 4000000, unit: 'flat' }, support: { rate: 1200000, unit: 'flat' },
    talkingExtra: 80000, extraPerHead: 40000, backgroundHeads: 10, location: 150000, vehicle: 60000,
  },
  vertical: {
    lead: { rate: 400000, unit: 'flat' }, support: { rate: 150000, unit: 'flat' },
    talkingExtra: 25000, extraPerHead: 10000, backgroundHeads: 8, location: 60000, vehicle: 35000,
  },
  musicvideo: {
    lead: { rate: 300000, unit: 'flat' }, support: { rate: 150000, unit: 'flat' },
    talkingExtra: 50000, extraPerHead: 15000, backgroundHeads: 10, location: 250000, vehicle: 80000,
  },
  documentary: {
    lead: { rate: 100000, unit: 'flat' }, support: { rate: 50000, unit: 'flat' },
    talkingExtra: 20000, extraPerHead: 10000, backgroundHeads: 5, location: 50000, vehicle: 40000,
  },
  creator: {
    lead: { rate: 100000, unit: 'flat' }, support: { rate: 50000, unit: 'flat' },
    talkingExtra: 15000, extraPerHead: 8000, backgroundHeads: 5, location: 30000, vehicle: 25000,
  },
  // Studio-recorded: no location or picture-vehicle lines from the script.
  podcast: {
    lead: { rate: 25000, unit: 'flat' }, support: { rate: 20000, unit: 'flat' },
    talkingExtra: 10000, extraPerHead: 0, backgroundHeads: 0, location: 0, vehicle: 0, studioOnly: true,
  },
  animation: {
    lead: { rate: 150000, unit: 'flat' }, support: { rate: 80000, unit: 'flat' },
    talkingExtra: 30000, extraPerHead: 20000, backgroundHeads: 3, location: 0, vehicle: 0, studioOnly: true,
  },
};
export const pricingForType = (type = '') => SCRIPT_PRICING[rateKey(type)] || SCRIPT_PRICING.feature;

/* The starting rate (NGN) for a line already in a budget, found by its description. Used to fill
   ₦0 lines in budgets built before every line had a figure. Returns 0 when NKÒ has no rate for it. */
export function startingRateFor(description = '', type = '') {
  const d = descKey(String(description || '').trim());
  if (!d) return 0;
  const key = rateKey(type);
  const ALL = [FEATURE_FILM_ITEMS, SHORT_FILM_ITEMS, COMMERCIAL_ITEMS, TELEVISION_ITEMS, VERTICAL_ITEMS,
    MUSIC_VIDEO_ITEMS, DOCUMENTARY_ITEMS, CREATOR_ITEMS, PODCAST_ITEMS, ANIMATION_ITEMS];
  // This production type's own rates first, then any other template that has the same line.
  const sources = [STARTING_RATES[key], templateForType(type), ...Object.values(STARTING_RATES), ...ALL];
  for (const src of sources) {
    if (Array.isArray(src)) { const it = src.find(i => i.description === d && i.rate > 0); if (it) return it.rate; }
    else if (src && src[d] > 0) return src[d];
  }
  const scripted = SCRIPT_LINE_RATES.find(([start]) => d.startsWith(start));
  if (scripted) return scripted[1];
  const P = SCRIPT_PRICING[key] || SCRIPT_PRICING.feature;
  const rateOf = r => (typeof r === 'number' ? r : r.rate);
  if (/^Lead: /.test(d)) return rateOf(P.lead);
  if (/^Support: /.test(d)) return rateOf(P.support);
  if (/^Talking extra: /.test(d)) return rateOf(P.talkingExtra);
  if (/^Background: /.test(d)) return P.extraPerHead * P.backgroundHeads;
  if (/^Location: /.test(d)) return P.location;
  if (/^Picture vehicle: /.test(d)) return P.vehicle || 60000;
  return 0;
}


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
  add(O, 'Armourer & prop weapons', has('Firearms', 'Grenades (prop)', 'Gunfire & bullet hits FX'));
  add(O, 'Blank rounds & bullet-hit squibs', has('Gunfire & bullet hits FX'), 'flat');
  add(O, 'Pyrotechnics technician & effects', has('Explosions & pyro'));
  add(O, 'Fight / stunt coordinator & stunt performers', has('Fight choreography', 'Vehicle stunts'));
  add(O, 'Water safety team & divers', has('Water stunt & safety divers'));
  add(O, 'Smoke & atmospherics', has('Atmospheric smoke'), 'flat');
  add(F, 'Intimacy coordinator', has('Intimacy / closed set'));
  add(S, 'Uniforms: manufacture & hire', has('Uniforms'), 'flat');
  return out;
}

/* Build a budget tailored to the uploaded script.
   baseItems: the template for the chosen production type (one of the arrays above, or any app template).
   pricing:    rates for the generated cast / location lines (pricingForType); defaults from the type.
   rateFactor: naira → production currency (1 for NGN). Template rates are naira too.
   Returns plain line objects: {dept, description, qty, unit, rate, lockDept}. */
export function buildScriptBudget({ baseItems = FEATURE_FILM_ITEMS, scenes = [], type = '', pricing, rateFactor = 1 } = {}) {
  const days = estimateShootDays(scenes, type);
  const weeks = Math.max(1, Math.ceil(days / 6));
  const qtyFor = (unit, fallback) => (unit === 'day' ? days : unit === 'week' ? weeks : fallback);
  const scaled = it => ({ ...it, qty: qtyFor(it.unit, Number(it.qty) || 1) });
  const P = pricing || pricingForType(type);
  const rateOf = r => (typeof r === 'number' ? r : r.rate);

  const cast = classifyCast(scenes);
  // Lead cast is above the line (D); everyone else the script names is below-the-line cast (E).
  const tierLine = (label, c, tier, dept) =>
    L(dept, `${label}: ${c.name} (${plural(c.count, 'scene')})`, tier.unit, qtyFor(tier.unit, 1), { rate: tier.rate });
  const talent = [
    ...cast.lead.map(c => tierLine('Lead', c, P.lead, D)),
    ...cast.support.map(c => tierLine('Support', c, P.support, E)),
    // One call per scene the role speaks in.
    ...cast.talkingExtras.map(c => L(E, `Talking extra: ${c.name} (scenes ${sceneList(c.scenes)})`, 'day', c.count, { rate: rateOf(P.talkingExtra) })),
    // Headcount is not in the script: priced for a typical group, per day the group is needed.
    ...(P.backgroundHeads > 0 ? cast.background : [])
      .map(c => L(E, `Background: ${c.name}, about ${P.backgroundHeads} extras (scenes ${sceneList(c.scenes)})`, 'day', c.count, { rate: P.extraPerHead * P.backgroundHeads })),
  ].map(l => ({ ...l, lockDept: true }));

  const locMap = new Map();
  scenes.forEach(sc => {
    const loc = baseLocation(sc.location || '');
    if (!loc || loc === 'UNTITLED') return;
    if (!locMap.has(loc)) locMap.set(loc, []);
    const n = sceneNum(sc);
    if (!locMap.get(loc).includes(n)) locMap.get(loc).push(n);
  });
  const locations = P.studioOnly ? [] : [...locMap.entries()]
    .sort((a, b) => b[1].length - a[1].length)
    // Days at a location: its scenes at the script's overall pace of scenes per shoot day.
    .map(([loc, nums]) => L(W, `Location: ${loc} (${plural(nums.length, 'scene')})`, 'day', Math.max(1, Math.round(nums.length / Math.max(1, scenes.length / days))), { rate: P.location, lockDept: true }));

  const vehMap = new Map();
  scenes.forEach(sc => (sc.pictureVehicles || []).forEach(v => {
    const name = v?.name || v;
    if (!name) return;
    if (!vehMap.has(name)) vehMap.set(name, []);
    const n = sceneNum(sc);
    if (!vehMap.get(name).includes(n)) vehMap.get(name).push(n);
  }));
  const vehicles = P.studioOnly ? [] : [...vehMap.entries()]
    .map(([name, nums]) => L(R, `Picture vehicle: ${name} (scenes ${sceneList(nums)})`, 'day', nums.length, { rate: P.vehicle || 60000, lockDept: true }));

  const out = [];
  const inserted = new Set();
  const insertOnce = (slot, lines) => {
    if (inserted.has(slot)) return;
    inserted.add(slot);
    out.push(...lines);
  };
  const generated = { talent, locations, vehicles };
  const hasTalentSlot = baseItems.some(it => it.slot === 'talent');

  baseItems.forEach(it => {
    if (it.slot) {
      const lines = generated[it.slot] || [];
      if (lines.length) return insertOnce(it.slot, lines);
      if (it.slot === 'vehicles') return;     // no vehicles in the script → no vehicle line
      out.push({ ...scaled(it), lockDept: true }); // nothing found → keep the template placeholder
      return;
    }
    // Templates without talent slots (TV series regulars, podcasts…): their generic cast lines are
    // replaced by the script's cast, keeping deliberate extras (usage rights, allowances, casting).
    if (!hasTalentSlot && (it.dept === D || it.dept === E) && !it.keep && talent.length
      && !/casting|audition|rehears|table read|coordinator|allowance/i.test(it.description)) return insertOnce('talent', talent);
    out.push({ ...scaled(it), lockDept: true });
  });

  if (!inserted.has('talent') && talent.length) out.push(...talent);
  if (!inserted.has('locations') && locations.length) out.push(...locations);
  if (!inserted.has('vehicles') && vehicles.length) out.push(...vehicles);

  // Script-specific SFX / stunt / wardrobe needs, then everything in A → CC order (stable, so lines
  // keep their order inside a department and new lines land at the end of theirs).
  out.push(...scriptSpecificLines(scenes));
  const rank = d => { const i = DEPARTMENTS.indexOf(d); return i >= 0 ? i : DEPARTMENTS.length; };
  out.sort((a, b) => rank(a.dept) - rank(b.dept));

  // No line leaves at ₦0: unpriced template lines take their starting rate, script-built SFX/stunt
  // lines theirs, and a talent or location placeholder the script didn't fill takes the type's fee.
  const table = STARTING_RATES[rateKey(type)] || {};
  const placeholderRate = it => {
    if (it.slot === 'locations') return P.location;
    if (it.slot !== 'talent') return 0;
    if (/lead|main contributor|featured talent|co-star|models \(/i.test(it.description)) return rateOf(P.lead);
    if (/support|other contributor|models & dancers/i.test(it.description)) return rateOf(P.support);
    if (/day player|talking/i.test(it.description)) return rateOf(P.talkingExtra);
    return P.extraPerHead * P.backgroundHeads;
  };
  const fill = l => {
    if ((Number(l.rate) || 0) > 0) return l;
    if (descKey(l.description) in table) return { ...l, rate: table[descKey(l.description)] };
    const scripted = SCRIPT_LINE_RATES.find(([start]) => l.description.startsWith(start));
    if (scripted) return { ...l, rate: scripted[1] };
    const ph = placeholderRate(l);
    return ph ? { ...l, rate: ph } : l;
  };
  const convert = r => (rateFactor === 1 ? r : Math.round(r * rateFactor * 100) / 100);
  return out.map(fill).map(({ slot: _slot, keep: _keep, ...rest }) => ({ ...rest, rate: convert(Number(rest.rate) || 0) }));
}
