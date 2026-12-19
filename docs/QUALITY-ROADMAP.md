# Quality roadmap

Do at least one unchecked item per new video, roughly in this order. Each step builds on the one before. Tick it and note the date and video when done. Render times assume the 4-core, no-GPU cloud machine.

## Before the next series
The person wants the quality upgrades done before starting the new town series (see IDEAS.md). Build the town as a reusable set in `kit.py` so every episode reuses it, and look into new plugins/connectors that could raise quality once their reference videos are in.

## Step 1: Make things move (biggest jump in quality)
- [ ] Blinks and eye darts on every face shot (swap face textures over a few frames).
- [ ] Mouth flaps when a character speaks, timed from `audio/words.json`.
- [ ] Short animated clips instead of stills for key moments: a 1-2 s head turn, door swinging, walking, hand reaching. Render at 12 fps ("Roblox-style" choppy motion looks intentional) and low samples with denoising to keep render time near today's.
- [ ] Real camera moves inside Blender (dolly, push-in, handheld wobble) for clips, instead of only zooming a flat still in the editor.

## Step 2: Make the world look lived-in
- [ ] Textures: wood floor, wallpaper, carpet, brick, made procedurally in `kit.py` (no downloads needed).
- [ ] Clutter kit: shoes by the door, pictures on walls, cups, books, toys, a rug. Reusable props in `kit.py`.
- [ ] Better lighting: volumetric haze in doorways, flicker on lights, colour contrast (warm safe rooms vs cold or red danger).
- [ ] Characters with personality: hair shapes, hoodies, accessories, unique colour per character.

## Step 3: Make it sound better
- [ ] Simple music bed per mood (tense pulse, calm, chase), generated in `lib/sfx.py`.
- [ ] Room tone and footsteps that match the floor.
- [ ] A second voice for other characters (Mom, the monster) from Kokoro's other voices.

## Step 4: Longer videos
- [ ] Shorts can now be up to 3 minutes. Try one 90-second single story (about 50 lines) and compare retention with the 40-60 s ones.
- [ ] Full-story compilation: stitch Parts 1-3 into one horizontal 16:9 long-form video (2-3 min) with a title card. Cheap, since the shots already exist; render 16:9 versions of the stills.
- [ ] A true long-form episode (4-8 min) once Step 1 and 2 are done, built from reusable sets.

## Step 5: Polish
- [ ] Thumbnail/cover frame designed on purpose for each video.
- [ ] Captions with a pop-in animation and a coloured emphasis word.
- [ ] Transition effects on scary cuts (glitch, black flash, zoom punch).

## Done
(nothing yet)
