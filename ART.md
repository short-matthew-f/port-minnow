# Paper art

Every hero, creature, place and icon is cut paper. The main heroes, the first beach animals, Bell Jelly and the Boulder Ram are 3D puppets built and posed in Blender, then rendered to frames. Other creatures, the town, backdrops, icons and small props began as pictures from Krea 2 or FLUX.2 Klein 4B. BiRefNet cut them out. The creatures were then bent into poses in code. No video model was used. Pip's shields, Nell's scarves, the pennants and a few small labels are drawn in code.

## Files

- `paper/loft.webp` is the original generated room above the Brass Kettle. The shelf, visitors, rug colors, lantern and hanging mobile live in `kettle.js` and `kettle.css`. Keep the surface of the shelf at 45.6% of the room height. The four objects use separate touch targets.

- `paper/<figure>.webp` holds the trimmed frames of one figure. `paper/<figure>_m.webp` marks the areas that take a new color, so gear, skin, hair and creature colors still follow the game.
- `paperdata.js` lists each frame's position and which frames belong to a pose. `paper.js` draws the figures and chooses battle backdrops.
- `artdata.js` lists the props on `paper/props.webp`. `paperart.js` draws the farm, fishing, watch, races, villages, quay and campfire.
- `paper.css` connects the pictures to the pages. `look.css` holds the menu fonts and every menu color.
- Small puzzle tiles, keepsakes and seals keep their drawn shapes with a cut edge.

The figures change nothing in the rules or the saves. The simulation tests have no pictures, so they run the original drawing code.

## Adding to it

- A new creature without its own sheet uses the paper figure of its `key`. Give it one by adding its frames to `paperdata.js` and its shape to `pass` in `paper.js`.
- Menu colors are variables. `--s152541` is the surface that used to be `#152541`. `--f`, `--l`, `--p` and `--k` stand for text, lines, main buttons and their labels. Use one of these in new styles. A plain color will not follow the scheme, and pale text disappears on the light pages.
- Painted scenes and boxes that stay dark are listed near the end of `look.css` and keep their own colors.

The earlier pixel art and its prompt are in the history up to `10e8b62`. The bundled combat and activity sounds in [effects.mp3](effects.mp3) came from OpenAI Sound.
