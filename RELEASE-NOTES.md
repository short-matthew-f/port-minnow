# Port Minnow · Harbor and Road

### Steadier menus and minigames · `9bb5ee7ed39e9ccc`

Equipment filters keep the room tabs. Open menus keep their place when saving a program or refreshing the page in play. The Road and gold buttons reserve room for changing labels. The harbor keeps its residents and buttons between changes of light, visitors, weather and day. Removed the full-screen flash when changing destinations.

Fishing, tower defense, races, companions and party preparation now leave space for controls to change state. Market prices, offers and customer history have room to change without pushing Sell away. Close and return stock is beside Add fish, above the order in portrait and by the stock count in landscape.

On `691761f64dc44896`, choosing an equipment filter moved the controls up 45 CSS pixels. Pausing a cast moved Reel in 12 pixels sideways. Both changes disappeared on retest. The audit sampled 314 screens and states per orientation during idle updates, then varied crew status and balances and exercised repeated actions. Thirteen touch flows ran in Chromium and WebKit at 393 × 852 and 320 × 568 and their landscape equivalents. The market also passed a separate retest with returning buyers and counteroffers. These were simulated phones. The tests do not cover every possible save, text length or device.

### Steady battle window · `691761f64dc44896`

The battlefield keeps its rounded corners through an attack. Heavy hits shake the fighters and effects inside the frame. The controls reserve room for warnings, party status and Link so the battlefield stays the same size between turns.

On `ee2b9759cc8a683e`, tapping through Pip’s first fight exposed square corners during the replay. A longer hint moved the bottom edge by 20 pixels. Link changed it by another 10 to 14 pixels in later fights. The replay now shares the live scene’s grid cell. In touch tests on phone-sized Chromium and WebKit, the frame and action row stayed in place during manual and Auto turns in both orientations. A test slime with extra health survived long enough to land a heavy hit with shake enabled. Physical iPhone testing remains open.

### Above the Brass Kettle · `ee2b9759cc8a683e`

Find your room at the inn or through Crew. A personal visit continues after a victory with that hero. A pair can visit after eight shared wave wins and finish its story after another eight. The room remembers your answers, shelf and rug. Neighbors remember replies at their places of work. Six discoveries follow the harbor weather and time of day. Older saves keep their trinkets, bells and bonds and start with no invented conversations.

The cook and lamplighter walk their rounds, the ferry leaves and returns, and roofs change as you improve the town. Look for fresh illustrations at Willowbank and on the puzzle boards. Impacts, blocks, sales and celebrations have distinct feedback. Optional vibration appears in Settings on browsers that provide it.

Five independent agents played through the touch interface. The first three played `86ecd2443214cdc6`. The last two played `540e7bdae797b5a5`. Each session lasted about four to six minutes.

- The casual player won with Link but nearly left a new recruit behind. The rescue report now puts the seat first, and lunch previews name each recipient.
- The explorer got absorbed in fishing and won Harbor Watch. A perfect first watch now links to the night auction. The forge explains how it opens the yard.
- The returning player used a Hillpost save with a simulated week away. The victory report now recognizes an existing crossing.
- The collector found five souvenirs in a storm after using the test phone’s accessible controls to spot the first. The glints are brighter. Aquarium totals now show the individual collections, and logging a tracked fish ends tracking and links to the relevant guide page.
- The optimizer earned 378 gold before paying for a building. Local boats now supply 20 fish and the baker rents one icebox per town day. Your own catches can always be sold. The first price matches the first buyer, and reserving stock keeps Open in place.

We checked 642 screen states including route variants in both phone orientations, exercised touch and rotation in WebKit and Chromium, and ran the 21 test files. Twelve accelerated campaigns reached Starfall Peak. Phone sessions and simulations do not establish long-term retention. Testing on a physical iPhone remains open.

### Paper artwork on phones · `481acdbe703bc25e`

The world map keeps its southern stops in view. Landscape puts the market stall, puzzles and workshop activities beside their controls. Harbor Watch keeps the skyline above the board in portrait and uses the full playing height in landscape. Small phones have room for the sale button and all nine orchard lights. Equipment filters wrap, and progress counts, cellar clues and buttons have clearer contrast in the light theme.

Rotating during battle could leave the cast at the previous size. A boss entering the scene could also end up separated from its health bar. Actors now use the stage's resting dimensions and resize in place.

Checked 632 screen states including route variants in Chromium at 393 × 852 and 320 × 568 and both landscape equivalents. Used opening encounters and prepared saves to reach active minigames and later menus. In WebKit, verified 21 touch actions at each size and rotated during battle. Also sampled larger controls and simulated safe areas. All 20 game test files passed. A physical iPhone remains untested.

### Below the pier · `ab9adc78498698bd`

The harbor background filled the entire fishing screen, so the water cut through the rooftops. The space above the water now shows the Founder fishing from the paper pier. The rod flexes with a catch. The angler scales separately to fit short screens. In phone landscape the fishing area fills the available height beside the controls.

In Chromium touch emulation, cast a line, tapped and dragged the hook, rotated mid-cast, paused, resumed and reeled in. Checked 320 × 568 through 430 × 932 portrait, 568 × 320 and 852 × 393 landscape, including reduced motion. All 20 game test files passed. Physical iPhone testing remains open.

### Landscape harbor · `7d7dc8823b929ce1`

At 568 × 320 the date nearly touched the map while navigation occupied a separate strip down the right. The map now shares the screen with one panel. The day and weather sit above gold and Improve, the current goal gets a wider button, and Harbor, Crew and Road sit together along the bottom of the panel. Portrait stays as it was.

Checked the reported Gull Beach view in Chromium touch emulation, tapped the date, gold, Improve, Settings and Inn, and rotated back to portrait. Also checked longer goals, larger controls, simulated safe areas and the update banner. All 20 game test files passed. A physical iPhone remains untested.

### Harbor spacing · `81ce05cdfa706281`

In the paper harbor release the header hid the top of the illustration and the map stretched behind the expedition card. The header and card now have their own space. Signs sit at the foot of each building. In landscape the controls move beside the map. Both character layers resize in place when the available space changes.

On a 393 × 852 Chromium touch screen matching the reported layout, the harbor went from 393 × 697 to 393 × 572. Checked early and late towns, larger controls, an update notice, portrait and landscape down to 320 × 568, button centers and edges, and actual taps on Settings and Inn after rotation. All 20 game test files passed. The status-bar clearance is unchanged. Physical iPhone testing remains open.

### Paper harbor · `ccb5328a1045bc16`

Port Minnow is cut from paper now. Heroes, creatures and bosses are puppets with their own idle, wind-up, strike, hurt and fall. The town, roads, villages, farm, races, fishing and watch match them. Menus are pale blue with navy text and red buttons, set in Bitter and Quicksand. The rules, prices and saves did not change.

The pictures are separate files in the installed game. The first update downloads about 18 MB. Later ones fetch only the pictures that changed, and an interrupted download continues where it stopped.

**Checked December 28.** All 20 test files pass. In phone-sized Chromium we updated from `59880bb6d7abc3fd` with a save, reloaded with the server off, and found the gold balance and every picture in place. We played the opening at 390 × 844, 320 × 568 and 844 × 390, and looked at about 80 screens from a fuller save. WebKit and a real iPhone were not tested with this release.

### Seven’s post · `59880bb6d7abc3fd`

**The first voyage.** Learn a few conditions at a time, or open the full editor. The forge sends you back to a glowing pier. Borrow a rod, haggle with Mina and try a first watch. Your party can keep walking during all three. Camps put the outcome and equippable finds ahead of optional lessons.

**A decision before the boss.** In Guided mode, the crew can call once on Gull Beach if a single Guard would save a hero from several hits. See the first knockout in the practice yard. Auto stops at the first boss encounter to show the opposition, incoming damage and opening orders. Take command or let your crew follow its rules. Repeated losses on a high-level story expedition bring a suitable training trip forward when the party is below the suggested level.

**The way to Hillpost.** Hear Nell’s request before choosing a crossing. Old Pass has new animals, a gate and a second way to win the ram fight. Seven carries nine optional letters, one for each chapter keeper. Old victories count. Visit Guild hall → Letters to catch up. You can track a town project from camp and see keepsakes and improvements in the harbor.

**Playtest, December 28.** Starting from `855afae`, we chose to keep Auto available and test one decision at a time. At 9 HP, Pip faced two hits for 5 and 4. Letting Auto attack left Nell to face Bell Jelly alone. A single Guard changed the damage to 5. With the same rules and equipment the crew then won on Auto. The next outing showed that teaching a recruit a move was easy to confuse with bringing her along. The departure plan now offers her a seat by name.

Touch runs used Chromium and WebKit with 390 × 844 and 320 × 568 portrait views and an 844 × 390 rotation. They used real combat with accelerated waits, both answers to Pip, a manual pass fight, two older saves, and a reload. Market stock and the first mailed reply used setup fixtures. Automated checks cover all nine letters, repeat taps, unchanged rules on older saves, training after two losses at The Long Table, and progression through and beyond Starfall. These are browser and simulation results. A physical iPhone and long-term player retention remain untested.

### Tansy’s Ambush lesson · `d5da7c330c3c2f05`

A player followed the rescue with a retry and lost the invitation. A run that skipped the forge also reached the old lesson before its editor was open. Guided mode now gives Tansy a campfire lesson with a free Volley demonstration and an explicit choice to teach or keep the current rules. A missed lesson stays in the Captain’s Book. Tansy’s Rules let you revisit it and move an older Ambush rule above Guard. Existing programs keep their order until you choose a change.

In two runs with Pip and Tansy on wave 6, Guard protected Tansy while Pip took 4 damage. Putting Ambush first stopped both gulls and the party took zero. The first use now appears at camp. Phone-sized Chromium and WebKit tests recovered a skipped lesson from `17e8183b8e37eb87` after winning Gull Beach, added the rule once and kept it through reload.

### Update ready · `17e8183b8e37eb87`

When a new download is ready, **Reload now** saves the game first. **Later** puts the choice in Settings and cancels the countdown for that version. Automatic reload waits for 30 idle seconds in the Harbor with no unfinished expedition, dispatch, or paused activity.

In phone-sized Chromium and WebKit tests, two successive updates arrived during a Gull Beach fight and a Harbor visit. The prompt stayed out of combat and fishing. We deferred it, forced a failed save, retried from Settings with the server unavailable, and verified the gold balance after reopening. The next download applied after the idle countdown. A clipped Harbor action led to a side panel in wide landscape. A canceled WebKit navigation led to a retry after eight seconds. Upgrading from `ad0bf333d7198122` in Chromium kept the first attack and let us continue offline.

### iPhone status bar · `ad0bf333d7198122`

A phone screenshot of the first camp showed the Gull Beach title blurred below the clock after the rotation update. The fixed frame stays in place during rotation again. On portrait phones with a top inset, a solid strip gives the first line up to 28 extra CSS pixels of clearance. The game limits its frame to the document’s touch area during a resize.

With simulated 59 and 34 pixel insets at 393 × 852, the title starts at y = 94 in both Chromium and WebKit. Rotating to 852 × 393 and back preserved the camp, and taps on Nell’s invitation, Harbor and Settings worked. These tests measure placement and touch targeting. The system effect itself needs a physical iPhone to verify.

### Phone rotation · `80487f434d26a824`

A WebKit touch test of the previous build hit the boat at the former position of Road during a viewport change. The game now shares one layout frame with its controls. Rotating clears any old combat overlay and rechecks the frame as the screen settles. Repeated portrait, landscape and portrait taps passed in WebKit and Chromium on the Harbor, party setup, settings, map and assignments screens. These are emulated phone checks.

Start with Pip at Gull Beach. The first campfire introduces Nell. Invite her on the next trip with one tap. The forge lights up the practice yard too. Try a side activity while your crew travels and call them up without leaving your cast or race behind. The Ferry Bell brings the map and a call when a crew needs an answer.

At camp, read the last hit, check the enemy’s remaining HP and see what you kept. A suggested tactic must save a hero in a replay of that round. Change the rule and retry together or retry for free with your current plan. Refilling potions shows the price. Smithy orders show every piece and its cost before you commit. Change coaching in Settings or at a lost fight.

The new three-part hero sheet keeps all ten rules, nine expedition slots, forged pieces and training paths. The Harbor signs have fixed positions. The diamonds group three levels of improvement each. A fourth active hero opens a second crew. Existing crews, old building ranks, stories, sets and equipment stay in the save.

### Checks for release `aa1a2de46239f4ac`

- On a 390 × 844 touch browser, the opening went from a single Attack to Guard, then Auto. After the first trip we used an accelerated battle clock between decisions. Nell joined on the second trip, Tansy on the third. The first boss fell on that trip. Also checked switching during fishing, defense, haggling, a race and a Well puzzle, editing and undoing a rule, reloading a fight and buying a priced set of upgrades before a camp retry.
- Checked 65 screens at four portrait sizes and one landscape size. The first landscape pass found overlapping Boat and Pier signs. They now have separate tap targets. The portrait bar measures 62 CSS pixels. Nine existing saves passed repeated migration with their resources, hero levels, rules and equipment preserved.
- The original balance test sometimes sent a crew through the first five waves again after shopping. Following the actual camp retry exposed up to 12 losses at Pearl Treasury. We added a priced refill at camp and on the smith’s receipt. The plain retry remains free. Enemy stats stayed the same.
- Eight guided simulations covered both story branches, both fork orders and two starting potion limits. All reached Starfall Peak, with up to four losses at one destination. A shopping-only run still took six losses at Choir Steps. Fully prepared crews saw zero or one loss across the same campaign. These accelerated runs measure progression. They do not establish real play time or enjoyment. The touch checks used Chromium. A physical iPhone remains untested.

## Earlier · A way back

## After a defeat

The report names what happened, offers one change and keeps a rematch available. Town follows the same plan. Recovery can offer a free fit in an open gear slot, a rule tested against that round, a smithy preview, a trip for help or a reachable training route. Review each item and the total before buying. A dry bag shows the refill cost beside Depart.

## Choosing a road

Twenty-seven of the 36 Bell Roads take you through the story. Choose either route through each chapter and revisit the other for an additional advantage. All first wins, favors, camps and higher-rank rewards keep their original IDs. Guide and favor checks now follow the actual heroes you send.

Read the captain’s next attack and watch for openings. Ordinary strikes, a clean block and a boss’s last hit have distinct feedback. The first three later act finales have five waves. Later expeditions grant XP according to the crossing and its length. Optional letters and past choices can change how those encounters play.

## Coming home

Open Stories, the Well and Beyond from Map. The Farm is in town, and the class screen puts a hero’s advanced training beside their base moves. Old World shortcuts open Map. The pier changes through the day and the Almanac describes the current scene. Nib remembers the first provision ordered in this version. Guilds that already chose one can still earn every upgrade by restoring the mill.

## Checking this build

Run `node test.mjs` for the regression suite and `node pacing.mjs` for the branch and camp comparisons. The simulations use earned resources and accelerated combat. They test whether a party can progress. A real-time player may choose different routes, strategies or places to spend time.

## Earlier · The bell roads

**Finding the way.** Pounce rules now match every pounce. Auto stays on when you tap Link. Camp restores the party when you arrive. The party screen shows its healing budget and available supplies. Reports reveal bell stories, let you try on drops and lead to the next goal. The fishing hook follows short downward drags. New customer prices, tower refund descriptions, the first race and the quest list have been revised.

**Trying again.** See the last hit and enemy HP, what you kept, how much closer you got and a shortcut to camp. Practice uses recorded gear and combat state. A suggested rule must save a hero in that round before it appears. Boss replays can jump to low health, the biggest hit or the last turn.

**Beyond Hillpost.** Nine illustrated chapters add 36 expeditions, 18 optional favors, 9 banners, 6 smithy designs and 72 higher-rank rematches. Returning guilds keep routes they have already attempted and can revisit them from the map. Chapter records, bell bosses, island voyages and atlas seals stay separate.

**Nightfall.** The Sky Dragon grows stronger at half health. Answer with a bell to stop two turns, strike its wings or revive your party. This is a one-trip option for returning guilds.

**Checks.** Run `node test.mjs` for the full suite. The campaign test plays from the shield lesson through Starfall on earned supplies and checks both rematch tiers in Cider Vale. Build with `node pack.mjs --pages` for the web app or `node pack.mjs` for a single offline file.

## Earlier · Quest & updates

- The top bar keeps the story visible during side activities. Open it to resume a manual turn, answer a camp or boss choice, see results and catch up on discoveries. Town and the Guild charter update during Auto.
- A defeat shows the last hit up front. New recruits, Link, Ambush and battle lessons explain how to use them. A result stays marked until you open it deliberately or act on it.
- Dim controls explain what they need when tapped. Gear shows where an away hero is and links back to the assignment. Guild and Log share a count for new highlights. Ordinary receipts stay in the log.
- The route picker favors crews who can leave. The scout description changes after rescue. Crossings show what is missing. Island victories offer the port and a replay of the correct island, including replays from the log.

## Earlier · One home for everything

The menus now lead somewhere. No income, damage, drop or difficulty numbers changed.

- **Next step:** town always shows one thing worth doing and a button that starts it. Reports end the same way, with “On to Sunken Keep” after a win and the most useful fix after a loss.
- **Coaching:** it fills empty seats, teaches Guard and points out affordable upgrades before sending you back out.
- **Rooms:** every building and tab shows its rooms across the top. Pages that only listed other pages are gone.
- **Guild** replaces More as the fifth tab. It holds the charter, log, trades, trinkets and letters. Settings stays on the gear, and the shortcut buttons are set there.
- **Heroes** is the guild hall. Recruit above the roster, then see a hero’s stats, tactics, gear, jobs and talents as five rooms of one page.
- **Gold dots** mark what is new or ready, on buildings, rooms and tabs. They clear when you look.
- **Town works** lists what you can build first and standing buildings below, with the east quay and upgrades alongside.
- **Practice yard** gathers drills, timed practice and apprenticeships.
- **Map** gathers the Sound, the islands, the atlas and the tide bells. The next destination pulses, and so does the usual plot for a new building.

Tests changed on purpose: `guild-test.mjs` and `kit-test.mjs` checked the old charter menu and equipment lobby. They now check the same early-game unlocks through the rooms. `interface-test.mjs` walks every reachable page for one home and one gold button, and checks each story step, coaching, dots and old page names.

Checked in Chromium at 390 × 844, 320 × 568 and landscape. Safari and a physical iPhone were not available.

## Earlier · Touch and layout

A pass over every screen for reading, reaching and undoing. No income, damage, drop or difficulty numbers changed.

- **The school atlas** opens after Starfall Peak instead of after the first outing. Guilds that have already started it keep it.
- **Names under icons** are on by default. Existing guilds get them once. Aa in town and Settings still switch them off.
- **Notes** moved from the bottom of the screen to the title bar, where they cover no combat or watch buttons.
- **Party setup** fits who goes, where and Depart on the first screen. Tap a seat to add or swap a hero.
- **Undo** follows removing a rule, copying Pip’s program, teaching the party and loading a saved program.
- **Back** is an arrow on the left and returns to the spot you left. × now only closes or removes. Tapping outside a dialog closes it.
- **Combat** shows each foe’s next attack with its name and health, letters for twins and health numbers for the whole party.
- **Fishing** raises the hook above your fingertip while you drag.
- **Names** no longer overlap: Smithy gear, Equipment and Armory are three different things, and the Port party is now the Terns.
- **Smaller fixes:** guild log entries open with one tap anywhere, race buttons are at least 44 px high, stacked buttons have gaps, and hero health is a whole number.
- **iPhone Home Screen** sizing no longer relies on `100dvh`, dropdowns no longer trigger zoom, and Settings has a Screen line for checking sizes.

`interface-test.mjs` covers back, labels, undo, party seats, combat labels and the hook. One existing test changed: `atlas-test.mjs` expected the first road to be open after the tutorial and now expects it to wait for the Peak. About 165 screens per test save were scanned in Chromium at 390 × 844 and 320 × 568, with fights, casts, watches and races in landscape too, and saves from the previous version opened intact. Safari and a physical iPhone were not available.

Rejected: a confirmation before every rule change, attack labels floating over sprites, and a full roster below the party orders. The README explains why.

## Earlier · The school atlas

[Play the update](https://short-matthew-f.github.io/port-minnow/) · [Guide](README.md) · [Background artwork and sound](ART.md)

The five fixes below were made in order, one commit each, starting from [45c6533](https://github.com/short-matthew-f/port-minnow/commit/45c6533). The larger campaign and combat presentation follow in a separate commit. The school atlas opened after Pip’s first trip in that release. I kept the review’s shorter route to Starfall Peak and preserved the lighthouse story. The long game runs alongside it.

## Work order results

### 1. [Camp orders](https://github.com/short-matthew-f/port-minnow/commit/8d417d7)

Before, even a proven Auto party was still at the first fork eight hours later. Now a party that can win finishes one previously cleared route with either named path. Both refill supplies and work from camp starts. Ask me continues to wait, including on old saves. First encounters with bosses wait. An explicit return takes precedence. The plan warns if a short path would forfeit a long-path challenge.

The eight-hour test covers both paths, Ask me, manual, checkpoint, first boss and no extra trip. New dispatch orders only run while the game is open. Closing or suspending the game ends the set. No new expeditions start offline.

### 2. [The Keep, Peak and Reef](https://github.com/short-matthew-f/port-minnow/commit/9bc7579)

Attempts from two fresh starts, excluding the scripted opening loss. The trained party used Knight, Medic and Mage from Briar Wood, prioritized heavy-hit Guard and used Link. Both runs bought equipment with earned gold and took full routes. No potion, minigame, trinket or new armory bonus was used. These tests use their own baseline. The review’s party took different paths and purchased different gear.

| Route | Trained before | Trained after | Default before | Default after |
|---|---:|---:|---:|---:|
| Gull Beach | 2 | 2 | 2 | 2 |
| Old Pass | 1 | 1 | 1 | 1 |
| Briar Wood | 1 | 1 | 2 | 2 |
| Sunken Keep | 1 | 1 | 4 | 4 |
| Starfall Peak | 6 | 1 | 21 | 8 |
| Endless Reef, first depth | 18 | 1 | 31 | 1 |

Strength is now 0 / 1 / 3 / 5 / 6 / 7. The Keep stays at 5. After this change alone the trained and default Reef runs took 3 and 2 attempts. The last row includes the swarm change below. The previous stock checkpoint test now caps attempts at 20 instead of 210. The new full-route test allows six attempts per trained route and demands at least twice as many default attempts at the Keep and Peak. Guard alone still loses. Full-route gold yield still increases at each step.

### 3. [Marigold Cay](https://github.com/short-matthew-f/port-minnow/commit/3ea176f)

The trained party went directly from the Peak to Marigold at level 32. The Cay took 33 attempts on the original build, five after the strength change and three with the extra swarm flier at half HP, rounded up. The full sequence was 3 / 2 / 4 / 4 / 1 / 3 attempts, within the required limits of ten on the Cay and six on each subsequent island. The test checks the actual flier HP. Island positions, original enemies, relics and trinkets retain their IDs.

### 4. [Harbor choices](https://github.com/short-matthew-f/port-minnow/commit/1327671)

| Activity | Before | After |
|---|---|---|
| Defense | Echo only protected all three targets on all eight maps | Echo only saved 3/3/1/1 on regular and 1/1/0/0 on Expert. Mixed towers still saved every target on all eight. |
| Jobs | At level 8, an unmatched crew could take the Fast road for free | No free Fast road in 1,000 checks covering five jobs at every level through 200. An unmatched veteran crew needs at least one lunch. |
| Market | Always Likely earned 179.85 gold per day with no refusals. Asking price earned 107.98. | Across 100 simulated days, Likely earned 145.33 with 161 refusals. Remembered offers earned 162.48 with 77 refusals, about 12% more. |
| Snails | The greedy strategy swept all five regular courses in all seasons | Normal rewards stay intact. On Champion the greedy strategy won 0/0/0/0/0 seasons per course for one trait set and 0/0/0/1/0 for the second. Planning won four seasons on every course in both sets. |
| Fishing | The dive stopped at the 90-line warning | A one-second stationary check fell to 80.9 instead of remaining at 89.9. The warning fires once and line drains. A snap keeps stored catches. Ordinary casts remain safe. |

**Fishing income is still unmeasured.** No human was available to play the requested ten minutes. The balance numbers above come from automated tests. I left fishing rates unchanged. An [optional local ten-minute trial](https://short-matthew-f.github.io/port-minnow/?haul=10) starts on the next fresh cast, counts menu time, excludes hidden time and writes to Reports on that device. It values landed fish at the dock’s 2g and 18g prices plus chest gold. It excludes one-time awards and market markups. Its comparison is the best full win in the recent expedition history or during the test at 1.55 seconds per turn. Reloading resets the trial. The timer and accounting were tested with a simulated clock only.

### 5. [Progressive Charter](https://github.com/short-matthew-f/port-minnow/commit/93e090c)

The original ten entries now start at zero after a first outing with no away report. Restoring the smithy reveals Workshop. The yard adds Practice. Bells, a first trinket, a letter, a first report, guild rank two and the Sky bell unlock their corresponding entries. Tide challenges has its own label. New markers clear individually on opening. The same visibility check controls the town button, Shortcuts and favorites. A finished legacy save has all ten with no new markers.

### Tuning decisions and rejected approaches

- No value marked tested in the work order was changed. Beam damage is 35% against intact armor, including bosses. Exempting bosses allowed an Echo-only perfect defense on two Expert maps.
- The Fast road needs three per hero plus one and existing extras. Skill rises by one at levels 8 and 16, with three for the right job and two per lunch. The novice fixture now needs two lunches. Attempting an underqualified gamble still requires a packed lunch or specialist.
- The seasonal offset is −1, 0 or +1. It stays fixed through that season. A fresh roll for each visit would invalidate the customer notes.
- A single Champion score failed across inherited traits. Each course now computes a target from the optimal full-training score for that season, track and bloodline, with margins of 1 / 2 / 3 / 1 / 5 points. Champion rewards give medals and a ribbon. The original 28 trinkets are unchanged.
- The prior dive test required a pause. Its replacement checks the warning, ongoing loss, reload and safe catch. Auto path tests exercise real camp orders. No route cap was relaxed.

## Longer campaign and combat feel

The Atlas contains 108 routes, 60 named local enemies and 36 named chapter bosses, with 12 combat roles and shared sprite families. Each difficulty adds hazards and changes pressure. The east quay adds 36 follow-up objectives. The other progression systems include nine equipment slots, seven rarities, inherited items, 12 advanced callings, eight talent decisions, 30 ranks in each of eight professions, 114 fish across the native, island and field guides, and 35 quay upgrades.

A single scripted team started at the tutorial, cleared the original campaign through the Peak and then ran the Atlas. The Atlas clock below counts successful expedition turns at standard Auto speed. The test supplies fixed midrange equipment stats after the Peak and stronger equipment in the final nine Night watch routes. It uses trained tactics and advanced skills. It checks that fights can be won and the old route records remain separate. It does not time an actual person, equipment acquisition, retries, menus or first-boss decisions.

| Cumulative seals | Lead level | Cumulative combat |
|---:|---:|---:|
| 108 | 102 | 3 h 52 min |
| 216 | 151 | 9 h 56 min |
| 324 | 193 | 17 h 40 min |
| 432 | 200 | 28 h 46 min |

This works out to roughly four to eight weeks at 30–60 minutes per day if played sequentially at standard speed. Two parties, Fast Auto and away play shorten that time. The estimate applies to the four Atlas difficulties together. The original lighthouse story remains accessible much sooner.

Hero windups, timed contact, an impact hold, pushback, shield sparks, counter text, arrows, spell trails, team Links, recovery, HP trails and equipment reveals follow the resolved turns. The same rules still govern manual, suggested and unattended combat. The founder and recruits have animated bodies and job gear. Settings control motion, shake, sound and pace. Construction, crafting, fishing, defense, racing and sales also have action feedback.

## Verification

- `node test.mjs` exercises the old and new modules, including the 432-seal run, bounded dispatch, paused away work, training, inheritance, salvage, field guide and backup validation. Both the standalone HTML and Pages builds succeed.
- Exported an actual save with the original commit’s UI and imported it through the new file picker in Chromium and WebKit. Both live parties, all 28 trinkets, five bells, six island records, selected islands and equipped relic matched. Old orders defaulted to Ask me.
- Installed the original service worker, staged the update while in Settings, returned to town for the refresh and reloaded with the server unavailable. Both browser engines kept the test save and worked offline.
- Tested phone layouts including 320 × 568 and 390 × 844, larger labels, landscape, combat targets, audio playback, menus and save recovery. These were browser tests, with no physical iPhone or multiweek human playthrough available.
