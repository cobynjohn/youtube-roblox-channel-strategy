# Quality roadmap

Do at least one unchecked item per new video, roughly in this order. Each step builds on the one before. Tick it and note the date and video when done. Render times assume the 4-core, no-GPU cloud machine.

## Before the next series
The person wants the quality upgrades done before starting the new town series (see IDEAS.md). Build the town as a reusable set in `kit.py` so every episode reuses it, and look into new plugins/connectors that could raise quality once their reference videos are in.

## Step 1: Make things move (biggest jump in quality)
- [ ] Blinks and eye darts on every face shot (swap face textures over a few frames).
- [ ] Mouth flaps when a character speaks, timed from `audio/words.json`.
- [x] Short animated clips instead of stills (Dec 19: whole videos now animate, town-story-engine and three.js) for key moments: a 1-2 s head turn, door swinging, walking, hand reaching. Render at 12 fps ("Roblox-style" choppy motion looks intentional) and low samples with denoising to keep render time near today's.
- [x] Real camera moves (Dec 19: dolly/push-in shot keys in the three.js scenes) (dolly, push-in, handheld wobble) for clips, instead of only zooming a flat still in the editor.

## Step 2: Make the world look lived-in
- [ ] Textures: wood floor, wallpaper, carpet, brick, made procedurally in `kit.py` (no downloads needed).
- [ ] Clutter kit: shoes by the door, pictures on walls, cups, books, toys, a rug. Reusable props in `kit.py`.
- [x] Better lighting (Dec 19: warm lamp vs red danger light, bell flash, siren lights): volumetric haze in doorways, flicker on lights, colour contrast (warm safe rooms vs cold or red danger).
- [x] Characters with personality (Dec 19: kit hair, hoodies, hats, glasses, badges): hair shapes, hoodies, accessories, unique colour per character.

## Step 3: Make it sound better
- [x] Simple music bed per mood. Done Dec 20 in Room Outside: `animation/tools/room_audio.py` switches between silly plucks, a ticking mystery pulse, a tense pulse, a drone and a music-box "wonder" theme, timed from the narration lines. Copy it and re-map PARTS for the next story.
- [ ] Room tone and footsteps that match the floor.
- [x] A second voice for other characters (Mom, the monster) from Kokoro's other voices. Done Dec 19 in Party Town: girl voice `af_bella` (tape 1.35x) via `"voice": "girl"` in lines.json. Next: a deep voice for monsters/men.

- [ ] Idea (Dec 20): a reusable "giant world" trick: build a set once, then show it as a tiny toy inside a bigger room (scale the same builder by 0.075). Cheap twist reveals.

## Step 4: Longer videos
- [ ] Shorts can now be up to 3 minutes. Try one 90-second single story (about 50 lines) and compare retention with the 40-60 s ones.
- [ ] Full-story compilation: stitch Parts 1-3 into one horizontal 16:9 long-form video (2-3 min) with a title card. Cheap, since the shots already exist; render 16:9 versions of the stills.
- [ ] A true long-form episode (4-8 min) once Step 1 and 2 are done, built from reusable sets.

## Step 4b: Reference look (Dec 20 2026, docs/REFERENCE-LOOK.md)
- [x] Golden-hour sky, snow, footprints, impact lines, tears, sparkle fade, white captions (Dec 20, look test).
- [ ] Snow/ground that takes the sunset colour.
- [ ] Hair under hats, more hair styles, mustaches, printed jacket logos.
- [ ] Object close-up prop kit (clock, pancakes, calendar, newspaper, pet) cut in between people shots. (Dec 20: clock + paper ball inserts used in Freeze Time P1; still need a reusable kit.)
- [ ] Warm interiors with wallpaper, fridge, TV and photos.
- [x] Outfit kit: printed shirts (plaid, stripes, dots, sweater, camo, hearts...), scarves, headphones, random hair/hat/skin per seed (Dec 20, Snowman P1). Next: move it into a shared animation/outfits.js.
- [x] Decorated town set: string lights on roofs, wreaths, lit lamps with garlands, trees, presents, fences (Dec 20, Snowman P1).
- [ ] A whole-town aerial establishing shot (many streets, shops, a square).

## Step 5: Polish
- [ ] Thumbnail/cover frame designed on purpose for each video.
- [ ] Captions with a pop-in animation and a coloured emphasis word.
- [x] New animation styles (Dec 20): hand-drawn stick figures and flat pastel cartoon, both 2D canvas in `animation/flat/` (0.03 s a frame vs 0.8 s for 3D).
- [x] 2D story kit (Dec 21): shared places, props, camera moves and sound list for 50-60 s flat cartoons (`animation/flat/story_kit.js`, `animation/tools/toon_audio.py`).
- [ ] 2D travel-through transitions (Dec 21): eye zoom, through a window, pole or dust wipe, straight-down shots, close foreground objects. See the tutorial notes in LESSONS.md.
- [ ] Transition effects on scary cuts (glitch, black flash, zoom punch).

## Done
- Dec 19 2026: STYLE LOCK for the three.js style (see docs/LESSONS.md).
- [ ] Next: textured sets (brick, cobblestone, tile, lockers) and detailed clothes, the remaining gap to the viral references.

- [x] Background sound bed under every video (done Dec 19 in animation/tools/mix.py, 6th argument) (person asked Dec 19, 2026: "like other shorts you see online"). Add a steady ambience layer in lib/sfx.py (room tone, wind, rain, TV hum, crickets; pick per scene) on top of the drone, a few dB under the voice, so there is never silence between lines.
