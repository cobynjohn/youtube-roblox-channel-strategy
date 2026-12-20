# Reference look: the 2M-like Grandpa story (TikTok, @whatifstoriess_)

The person sent this on Dec 20 2026 as THE look to copy ("it has 2 million likes... great quality... good cliffhanger. That's what we need to replicate"). They also said our 2D videos (stick figures, flat cartoon) aren't doing well, so new videos go back to the 3D animated style, upgraded toward this reference. Studied from stills and short frame strips (Claude can't play video or hear it).

## What the video is
- 124 s, vertical, a sad family story: Grandpa dies, Grandma, a girl (Lily) falls through the ice on Miller Pond, footprints in the snow, Grandpa "saved me"... ends with him vanishing in gold sparkles. Real-Roblox-style 3D (looks like Roblox Studio with good lighting, or Blender).
- Sad music under the narration for the sad parts (person). Voice is a narrator reading one word at a time on screen.

## How it moves (the part the person stressed)
- **A new shot every ~1.5 s.** 79 cuts in 124 s (scene-change count). Never a long hold.
- **The camera mostly holds still or drifts slowly; the characters do the moving.** Big body actions you can read in one glance: a hug with arms swinging in, walking with a full stride while the camera tracks alongside at knee height, a girl dropping through the ice, someone pulling her out, a head slowly turning, tears running.
- **Comic impact lines** (white lines bursting from the centre) plus a snow splash on the big beat ("fell through the ice").
- **Extreme close-ups of objects** between people shots: a wall clock, a stack of pancakes with butter, a calendar with a red circle, a newspaper headline, a dog's sad face. These carry the story without words.
- **Low and close angles**: over-the-shoulder, knee-height tracking, faces filling the frame.
- **Smooth 30 fps**, motion blur on fast moves.

## How it looks
- **Golden-hour sunset**: low sun on the horizon, purple-to-orange sky, long shadows, the snow takes the sunset colour (pink/orange, not white). Interiors are warm daylight with wallpaper, wood floors, fridge, TV, family photos.
- **Falling snow** in most outdoor shots; **footprints** trailing behind walkers.
- **Characters**: blocky R6 bodies but real 3D hair (curly, swoop, buns), beanies with pompoms, scarves, zip jackets with printed logos, mustaches, glasses, a sweater-vest grandpa. Faces drawn but very expressive: worried brows, tears streaming, small smiles.
- **Shallow depth of field** (background soft), gentle film colour.
- **Captions**: ONE word at a time, white, thin black outline, medium size, centred just below the middle of the frame. No yellow, no tilt, no bounce. (Ours were big yellow words.)
- Story shape: calm sad setup, a mystery clue (footprints that aren't hers), a twist, and a cliffhanger/emotional ending.

## Our first try (Dec 20 2026): `animation/look_test_scene.js`
12 s test, three.js animated style + STYLE LOCK, rendered at ~0.8 s a frame (372 frames, 3 workers, ~3 min). Comparison image and clip in the project folder `style-tuning/` (`reference-vs-ours.jpg`, `reference-look-test-12s.mp4`).
- New reusable pieces in the scene file: `SUNSET` look + `skyDome()` (gradient sky that follows the camera, low sun disc), `snowfall()`, `footprints()`, `scarf()`, `tears()`, `sparkles()` (fade-out into gold), `impactLines()`, `refCaptions()` (white, black edge), `walk()` (a real walk, not the run pose), tracking shots (`track: true` adds the walkers' z to the camera).
- Matched: sunset sky + sun disc, snow falling, footprints, beanie/scarf/glasses, crying close-up, impact lines on the crack, white captions, a new shot every 1.5 s, gold sparkle fade.
- Not matched yet (next steps, in this order):
  1. The snow should take the sunset colour (ours is near-white and bright). Tint the ground and fog warmer/pinker in `SUNSET`.
  2. Hair under hats and more hair styles (curly, buns), mustaches, printed jacket logos.
  3. Object close-up inserts (clock, food, calendar, newspaper, pet) between people shots. Build a small prop kit.
  4. Interiors with wallpaper, fridge, TV, photos (the kit's `makeRoom` + clutter).
  5. Wider establishing shots with the sun in frame and long shadows, like the reference's "walking toward the sunset".

## Sound
- The person's chosen bed (Dec 20): `roblox-story-bg.mp3` ("free to use, no need to credit", per the TikTok that shared it). Saved as project file `music/mystery-bed-roblox-story-bg.mp3` (78 s of the 2:29 song; the recording cut off). The person wants it in a LOT of videos, not just mysteries. Loop or trim it under the voice; keep the voice on top.
- Sad stories: a soft sad music bed under the voice, as in the reference.
