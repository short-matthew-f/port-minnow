# Port Minnow

[Play the game](https://short-matthew-f.github.io/port-minnow/)

The tide is late and your first recruit has borrowed your shield. Teach Pip to fight, then take an afternoon off at the pier.

## Getting started

- Use Attack twice. When the next slime puffs up, try Guard. Teaching Pip unlocks a choice between suggested moves and automatic play.
- Tap a party portrait to check on a fight, then tap it again to go back. The house always takes you home. Hold an icon to read its name or tap Aa in town.
- You keep XP and loot after a defeat. Restore the smithy and practice yard with the hammer. Your first pier, market or watchtower is free. You can sample all three before spending the grant.
- The founder’s portrait opens your quest. The star opens activities and lets you change the two favorites beside the parties. Check Reports for waiting decisions and receipts.
- The first bell brings back the ferry. The next crossing can be made four ways. Each one has its own rewards. You only need one.

## Saving and installation

The game stores progress in local storage for the current browser. In Settings, export a backup before changing devices or adding the game to your Home Screen. Import it from Settings in the new installation. There is no account or cloud save.

The Pages version installs for offline play after the first successful online load. To play full screen on iPhone, use Safari’s **Share → Add to Home Screen**. Automatic turns, deliveries and weather run while the game is open. The simulation stops when the page is hidden. Casts and battles at the watch pause when you switch activities. The service worker stages new releases and refreshes in town.

## Project

- `index.html`, `core.js`, `game.js` and `style.css` handle the phone interface, sound, shared state and clock.
- `world.js` and `villages.js` draw the map and towns, place buildings, track seasons and manage local quests.
- `adventure.js` runs the roster, training, equipment and expedition system. All three styles of combat use the same turn rules.
- `water.js` runs the underwater and harbor watch simulations.
- `trade.js` covers jobs, shop rounds, supply orders and Hillpost activities.

Run `node test.mjs` for all simulation tests. Run `node pack.mjs` to build a single offline HTML file in the parent directory, or `node pack.mjs --pages` for the installable version in `_site`. Serve the latter over localhost or HTTPS. No project dependencies are required. The GitHub Actions workflow runs tests and builds Pages on pushes to main.

Town, battle scenery, portrait and icon assets come from the supplied Port Minnow design. Additional sprites and landscapes are drawn in code. Harbor and battle music were generated for this game with OpenAI Sound and faded for looping. Font licenses are in `fonts/`.
