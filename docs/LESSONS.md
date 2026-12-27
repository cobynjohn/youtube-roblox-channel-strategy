# Lessons log

Newest entries at the bottom. Every video adds one entry. The "Do" and "Don't" lists at the top are the running summary; update them when an entry teaches something new.

## Do

- Frame 1 is the scariest image, with big on-screen words that ask a question.
- THE 3-SECOND "WHAT IS GOING ON?" OPENER (person's rule, Dec 19 2026): the first 3 seconds show the main character doing a random, weird ACTION that has nothing to do with the story, e.g. squatting up and down super fast, a strange jerky dance, spinning in place. It's a pure attention grab; the story starts right after. Make a small library of these moves in the animation kit and reuse them. Sound for the squats opener: a clap on every squat (person, Dec 20), not a squeaky boing; see the claps block in `animation/tools/room_audio.py`.
- MOM AT THE DOOR WINS (our data, Dec 20): every video over 900 views is a mom/door/midnight story or Party Town. Lie Bell Part 1 (impostor Mom knocks at midnight, the bell says she's lying) is our best at 4.6K. Give new ideas a familiar danger (someone pretending to be family, something at the door) plus one simple rule the viewer can test along with the kid.
- Show the rule's object in frame 1 and give it a sound that repeats (the bell tower in shot 1, BONG on every lie). Viewers learn the rule in 3 seconds and wait for the next BONG.
- Pick ideas that are ONE kid with ONE power, or ONE creature you can see (top outliers 6-15x their channel's median; abstract rules flop). See docs/TOOLS-RESEARCH.md Round 6.
- Part 2 and later open with a one-line recap for new viewers.
- Change the picture every 2-3 seconds (new shot, zoom, shake or cut on a word).
- Whoever the voice talks about is on screen, every face is visible, anything held is big enough to read.
- Last line loops back into the first line, so a rewatch feels seamless.
- Keep the end badge to 1-2 seconds.
- LENGTH (person, Dec 19 2026, replaces the old 61-75 s rule): aim for about 30 seconds (25-35 s), one complete story, no parts unless it goes viral. Why: YouTube ranks Shorts on swipe-away rate and loops, and a short video that loops past 100% beats a long one held 70% once (GitHub growth toolkits, TOOLS-RESEARCH Round 6). Our own data agrees: Doorbell Part 1 (21 s) is our most-viewed video, while the 61-64 s videos got under 10 views. Trade-off: TikTok Creator Rewards only pays over 60 s, so revisit once a video takes off.
- Narrator: Kokoro am_adam read at speed 1.0, then played 1.35x faster (pitch rises with it). The person picked this from 4 samples on Dec 19; it imitates the ElevenLabs Adam voice used in trend videos. Real ElevenLabs Adam is pending their account.
- Titles and captions (person's rule, Dec 19 2026): Part 2 and later always say "Part 2", "Part 3" etc.; Part 1 never says "Part 1" anywhere (title, description, on screen).
- Upload copy: hook first in the title (about 40 characters show), 3-5 hashtags, pin an easy yes/no question, link Part N to Part N+1.
- Reuse sets from earlier parts. It saves render time and keeps the series consistent.
- MATCH THE REFERENCE (person, Dec 20 2026, the 2M-like Grandpa story): new shot every ~1.5 s, the characters do big readable actions (walk, fall, pull, hug) while the camera mostly holds or drifts, object close-ups between people shots, golden-hour light, white one-word captions with a black edge. Details: docs/REFERENCE-LOOK.md. Our 2D stick-figure/flat videos underperformed, so stay in 3D.

## Don't

- Don't use Roblox assets, logos or names in the video itself (generic blocky style only).
- Don't push the voice much past 1.35x. Part 1 at 1.9 felt rushed and only reached 21 seconds.
- Don't put 9+ hashtags in the description.
- Don't commit renders to git.

## Known weaknesses to fix next (from reviewing Parts 1-3)

- Every shot is a still picture with a slow zoom. Nothing moves: no walking, blinking, head turns or mouth movement.
- Rooms are sparse and flat-coloured. Walls and floors have no texture or clutter, so the house reads as "test scene".
- No music bed, just a drone and sound effects.
- Characters are plain boxes with drawn faces. They need a little more personality (hair shapes, clothes details, accessories).

## STYLE LOCK (three.js animated style, frozen Dec 19 2026)

Tuned once against the top "In This Town" Shorts (5.2M, 9.2M and 17M views): bright warm daylight, soft background blur, a longer lens, rich colour. The values live in `animation/style_lock.js` and load automatically through `horror_common.js`. Do not change them per episode.
- Lens 50 degrees (kit was 58); the camera dollies back so framing is unchanged. Existing shot lists still work.
- Background blur focused on whatever the camera looks at; foreground blurs at a third of that, so a kid near the lens stays readable.
- Warm rim light from behind the subject, filmic tone curve (exposure 1.1, contrast 1.13, saturation 1.2), cool shadows and warm highlights, vignette, light grain, faint surface texture on big plain blocks.
- Normal scenes use `setLook({ ...DAY_LOOK, at: [...] })` like the viral videos. Keep the dark night presets only for the scary beats; a whole episode at night looks flat next to the references.
- Render cost unchanged: about 0.8 s a frame on 4 cores.
- Every mix gets a background bed: `mix.py ... events.json room|wind|rain|crickets|none` (default room).
- Still not matched (needs asset work, not settings): textured sets (brick, cobblestone, lockers, tiles), detailed clothes and hair, crowds.

## Entries

### Don't Answer the Doorbell, Part 1 (Dec 16 2026)
- 21 s, 18 stills, voice speed 1.9. First Blender video. Cycles, ~25 min for 18 stills on 4 cores.
- Results: posted on TikTok. Numbers: not shared yet.

### Don't Answer the Doorbell, Part 2 (Dec 19 2026)
- 42 s, 23 stills, voice speed 1.35. Added stairs and bedroom sets, knock/slam/creak sounds.
- Final render ~33 min on 4 cores.
- Results: public on YouTube (youtube.com/shorts/e0OsFBiUU2A). Numbers: not shared yet.

### Don't Answer the Doorbell, Part 3 finale (Dec 19 2026)
- 42 s. Reuses 7 Part 2 stills; adds a car, the night porch and a wider bed. Ends with "THE END".
- Results: not posted yet.

### The Number Above The Door, Parts 1-2 (Dec 19 2026)
- First series on town-story-engine (real animation: walking, bouncing, door sign that counts). 64 s and 62 s.
- Cycles CPU at 540x960, samples 6, bounces 2, every other frame: about 10 frames/min on 4 shared cores (~2 h a part). Upscaled to 1080x1920.
- Fixed in preview: dining room too orange (use hall_night), captions over faces (moved lower), upbeat default music (replaced with a dark drone).
- "Mr." splits sentences in the engine: write "Mister".
- Results: not shared yet.

### The Lie Bell and Where Shadows Go (Dec 19 2026, spare series, not posted)
- First episodes in the three.js animated style the person picked (see `animation/README.md`). 2 parts each, 60-65 s.
- Renders about 1 s a frame on 4 cores even while Blender runs: a whole part in 30-40 min, far faster than Blender.
- Voice made sentence by sentence with 0.3 s gaps: a 230-word script lands near 61 s. One long Kokoro call came out much faster (43 s), so don't voice the whole script in one call.
- Every shot was checked on a contact sheet first. Most common bug: a head between camera and subject, or the camera inside a wall.
- Ideas that worked: red BONG caption + bell flash, a pale face (lerp skin colour to grey), flat black cut-out "shadows", a too-wide smile (scale the head sideways), gray crowd in fog.
- Results: not posted yet.

### Results: The Number Above The Door (posted Dec 19, 2026)
- Part 1 (63.9 s): public on YouTube ~5:20 AM Pacific, youtube.com/shorts/tiAPxuUpHm4. Views: (add when shared)
- Part 2 (62.1 s): public on YouTube ~7:15 AM Pacific, youtube.com/shorts/L43JMLO7gwQ. Views: (add when shared)
- door2 full render: 42 segments in ~105 min (Cycles CPU, 540x960, 6 samples, 2 jobs), then finish.sh upscale.

### A Text From My Own Number, Part 1 (Dec 19, 2026), low-usage run
- Person found the three.js/engine videos still low quality and costly in usage, so this went back to the original doorbell Blender stills pipeline (blender/textfromme.py, copied from doorbell.py).
- Not a door story (person: it doesn't always need to be about doors). Reused 8 stills of the house set, rendered 6 new ones (5 phone texts from "Me" + dark couch) in ~11 min. 61.5 s.
- Usage lessons: one short script edit instead of many shot fixes, one contact sheet instead of many image checks, long background renders with few check-ins. A new dark shot first came out fully black: check still brightness numerically (PIL mean) before assembling.

### Party Town, episode 1 (Dec 19 2026), new series, not posted yet
- "In this town, all we do is party at ASU": crazy things every Friday (dust storm swallows the party, scooter off a roof into the lake, palm trees dance, shoes melt), nobody remembers. Phone-in-a-bush recording reveals a smiling red-hoodie guy with tiny horns handing out iced coffee. Ending loops back into line 1.
- Upgrade this video: a second voice. Kayla speaks in the girl voice (`"voice": "girl"` in lines.json, Kokoro af_bella, tape 1.35x). Standing rule now in CLAUDE.md.
- New: party music bed + effects generated in `animation/tools/party_audio.py` (120 bpm beat for party scenes, drone for the scary recording, light melody for mornings); REC overlay (svg) for found-footage shots; camera zoom for the slow push-in on the man.
- Camera gotcha: style_lock's `camera.lookAt` dollies the camera back about 1.19x from the look point, so a far look target puts the lens way behind where you set it (it ended up inside a house). Use `fix: true` on a shot to give the real lens position (see party1_scene.js renderAt).
- Kids standing on porches: house fronts are at x = +-9, so put people at x = +-7.6 or they stand inside the wall.
- 64.6 s, 1938 frames. 3 frames.js workers in parallel on different time ranges (same output folder, it skips existing frames): about 17 min total instead of ~45.
- Results: (add when shared)

### Room Outside, episode 1 (Dec 20 2026), new series, Part 1 only
- "In this town, whatever you do in your room, you have to do outside": bed on the lawn, Leo gaming on the sidewalk, Mia's homework desk in the road, Dad brushing at the mailbox, goldfish in a porch bucket. Clues: clouds on strings, the sky shakes, the sun clicks off at nine. Twist: the town is a toy on a giant girl's bedroom floor (same `buildTown()` scaled 0.075 inside her room). Hook for Part 2: outside HER window the clouds hang on strings too.
- Opens with `OPENERS.franticSquats` next to the bed on the lawn (3 s), so the opener also shows the rule.
- Upgrade this video: music per mood (`animation/tools/room_audio.py`, sections keyed to narration lines) + click/rumble/creak/boom effects.
- New tricks: shot times come from narration lines (`SPEC.lines`, added in the words-json step), so retiming the voice doesn't break shots. A giant looking into a room = the normal kid scaled 16x, root rotated x +90 (face down) and placed 4.6 x scale back along -z so the head sits over the room.
- Gotchas: the camera far plane is 260, so far-away "outside" sets must fit inside that (my first window view rendered black). Don't name a helper `W` (clashes with the kit). `-x ** 2` is a JS syntax error, write `-(x ** 2)`.
- Low-usage run (person at 50% weekly usage): 2 contact sheets, 1 full render. 65.1 s, 1953 frames, 3 frames.js workers: ~22 min.
- Results: (add when shared)

### Three new series, Dec 20 2026 (Part 1 each, ~27 s)
- Person asked for one in the usual 3D style and two in NEW animation styles. Built a small 2D canvas kit (`animation/flat/`: build.py, frames.js, flat_common.js) with the same captions, end badge and squat opener.
- I Shrink When I Lie (3D, `animation/shrink1_scene.js`, 28.1 s): reuses the Room Outside town + bedroom. Render 0.81 s a frame (~12 min). Public on YouTube Dec 20 (youtube.com/shorts/9tFtIe3sqUE), first upload labelled AI.
- I Can Pause Time (stick figures on paper, boiling lines, 26.6 s): paused world = blue tint + PAUSED badge + lines stop boiling; music cuts out on each snap. Render 0.03 s a frame (27 s total!). Person liked its audio.
- My Dog Thinks I'm The Dog (flat pastel cartoon, thick outlines, thought bubbles, 26.4 s): same speed.
- Lesson: 2D styles cost almost nothing to render; the expensive part is writing the scene once. Audio for all three: `animation/tools/week_audio.py`.
- Fix found in snaps: over-the-shoulder 3D shots hide the other face; use side-on cameras for two-person talks.
- Results: (add views here)

### Ten more 2D Part 1s, Dec 20 2026 (overnight)
- Person: "these videos are great"; loves the cliffhangers (One Word/Emma, Monster), the voices, the squat opener (but vary it). Loud claps were "obnoxious on headphones": claps are now soft (gain .12, muffled).
- Moved the rigs into `animation/flat/stick_kit.js` and `toon_kit.js` (scene's first line `// KIT: stick|toon` pulls it in). New openers: `stickOpener('spin'|'windmill'|'squats')`, `kidOpener('spin'|'jitter'|'squats')`.
- Made: Word Above Heads, Draw It Real, Toaster Dragon, Monster Scared (scheduled on YouTube Sun/Mon), then Late Reflection, Dad's Thoughts, Sneeze Swap, Growing Goldfish, Teddy Blink, No-Shadow Sitter. Each ~25 s, ~0.02 s a frame to render (under 20 s per video).
- Lesson: the expensive part is now only writing the scene (~60-90 lines with the kits).

### Results: The Lie Bell Part 1 and Where Shadows Go Part 1 (checked Dec 20 2026, ~12:30 PM Pacific)
- Lie Bell P1 (63 s, youtube.com/shorts/ym4O9IrZMw4): 4,647 public views (Studio: 6.6K views incl. repeats, 3.2K engaged), 76.7% stayed vs 23.3% swiped, avg view 0:49 of 1:04 (~77%), 117 likes. Traffic: 88% Shorts feed, 5% search (incl. "in this town").
- Where Shadows Go P1 (67 s, same style, same night): 22 views, only 17.4% stayed, 82.6% swiped. Same look and length, so the difference is the idea and the opening, not the render style or length.
- Channel board then: Doorbell P1-3 939-1,337, Party Town P1-2 1,181-1,278, Lie Bell P2 63, Room Outside 27, Text 29, Door Number 17-21, the Dec 20 ~25 s power shorts 1-10 (only hours old).
- Takeaways: familiar threat (fake Mom at the door) + rule shown in frame 1 + repeating sound payoff + cliffhanger end ("I love you." BONG). A 63 s video held 77%, so length isn't what kills a video; the opening is.

### Reference look test (Dec 20 2026), 12 s, not for posting
- Person sent the 2M-like Grandpa story TikTok as the target look, plus the "roblox-story-bg.mp3" bed they want in many videos, plus a plugins video (see docs/PLUGINS.md).
- Built `animation/look_test_scene.js` (words: `animation/look_test_words.json`, no narration, bed only): sunset sky dome + sun disc, snowfall, footprints, beanie/scarf, crying close-up with tears, ice crack with impact lines + splash + shake, gold sparkle fade, reference-style white captions, 8 shots in 12 s.
- Render: 372 frames, 3 frames.js workers, ~0.8 s a frame, about 3 minutes.
- Gotchas: snapshot contact sheets sort t11 before t2 (name snaps with zero padding or read them in order). Cloning a kid's materials to fade them: keep the face material transparent (else the face goes black); only switch the body to transparent while it fades, or the DOF pass makes it look like glass.
- Still behind the reference: snow too white (should take the sunset colour), no hair under hats, no object close-ups or interiors yet. Next steps are listed in docs/REFERENCE-LOOK.md.

### Everyone Has A Superpower / Freeze Time, Part 1 (Dec 20 2026), first video in the reference look
- Story idea from the person ("in this town everyone has a superpower, mine is freezing time, I'm bored at school"), plus a crush (Lily, girl voice) and a cliffhanger asking viewers what to do. 33.6 s, 16 lines.
- Scene `animation/freeze1_scene.js`: one classroom set, a new shot every ~1.5 s (24 shots), object close-ups (clock, paper ball frozen mid-air), impact bursts on each snap and on the pencil hit, blue tint + white flash while time is frozen, everyone else's clock stops (`ft(t)`), me turning ice-blue when Lily unfreezes everyone but me (clone my materials, lerp to pale blue), white one-word captions.
- Audio `animation/tools/freeze_audio.py`: the person's default bed (roblox-story-bg, loudness-normalised to -12 LUFS so it sits ~6 dB under the -18.5 LUFS voice), soft claps, snap, time-stop / time-start sweeps, clock ticks, pencil bonk, a low hit under Lily's last line.
- Fixes from contact sheets: first close-ups were too tight (faces filled the frame); keep ~5.5 units from a seated kid's head. 'pony' hair reads as a boy from the front: use 'long' for girls. A camera looking +z flips left/right on screen (+x shows on the left). Big lean + nod hides a face: lean <= 4.
- Render 1008 frames, 3 workers, ~0.85 s a frame, ~13 min. YouTube public Dec 20 ~2:25 PM Pacific: youtube.com/shorts/dMndJufx990 (checks passed, no copyright issue with the bed).
- Results: (add when shared)

### Every Kid Gets A Snowman, Part 1 (Dec 20 2026), Christmas, 3D reference look
- Person's feedback on Freeze Time: everyone looked the same, town too plain, too slow to reach "In this town". Fixes: outfit kit (each person gets a printed shirt, scarf, hat/hair, skin from a seed), a decorated Christmas street (roof lights, wreaths, lamps, trees), "In this town" spoken from second 0 over the squats, then "Huss, huss, huss."
- YouTube research first (Grandma Is KING, It's Not Santa): printed costumes, richly decorated rooms, rule-as-text title card in frame 1, a creature reveal at the end.
- Gotchas: my cam values were pre-divided by the lens factor, which put cameras too close; dropped that so style_lock's dolly-back applies. A day-time sky sphere with colour 0 shows black, so hide it in day shots. Window frost: punched-out letters vanish against white snow; dark letters with a white edge read. Cute grins aren't scary: red eyes + angry brows on the smile.
- Ending: cut outside to the grinning crowd so the faces fill the frame under the badge.
- 29.6 s voice, 905 frames, ~14 min render with 3 workers.

### The Ice Cream Truck, Part 1 (Dec 20 2026), summer town, built from the Snowman template, not posted
- Same template, new setting (person: the Snowman episode is the template for styling, not the theme): green lawns, flower boxes, party bulbs, bunting over the street, a hollow pink ice cream truck with a striped awning, FREE menu, cone on the roof and a driver standing in the hatch.
- Object close-ups: the 3:00 alarm clock and the MAX name cone (roadmap prop kit).
- Gotchas: WT('word') finds the FIRST match, so a word said twice ("outside") pulled a later shot to the wrong time and froze 8 s of the video on one camera; use WT(word, 2). A spread like {...POSES.run(), armL: undefined} crashes pose(); use a conditional spread. Trees placed on house lawns kept blocking street cameras. A prop held in a raised hand hid inside the truck wall; placing it in world space in front of the character was simpler.
- 26.7 s voice, 820 frames, ~13 min render with 3 workers.

### The Beach Closes At Sunset, Part 1 (Dec 20 2026), beach town, Snowman template styling
- New setting kit: striped umbrellas, towels, palms, beach shacks with bulbs, boardwalk with string lights, lifeguard tower, snow cone stand, sandcastle, surfer, buoys; three looks in one video (day, sunset with a sun disc and a gradient sky, night).
- Creature: a giant eye in the seabed (sclera dome, glowing iris, black slit pupil that narrows and snaps toward the ringing phone). Keep the pupil OUTSIDE the iris sphere or it disappears.
- Gotchas: the eye aimed at a person at ground level put the iris under the sand; aim it up and forward. Umbrellas and palms blocked several cameras; check each shot's line of sight. A character's day pose after the opener must keep the same yaw, or the huss shot shows their back.
- 25.9 s voice, ~795 frames, ~12 min render with 3 workers.

### Crisp look + framing + sound set (Dec 21 2026)
- Person: ours felt "JV" next to the hits. Made the style lock crisp (no DOF/glow/grain, bevels x0.15, PCF shadows, sharpen .45) and added a minimum camera distance (11) after "too zoomed in". Same render cost (~1 s/frame).
- Measured: our narration runs 240-270 wpm vs ~164 on a top channel; person still picked the current fast Adam voice (sample A).
- Person's two sounds saved as the standard set (project music/): huss-huss-huss.mp3 and almost-almost.mp3, plus the mystery bed.

### I Knocked Back, flat 2D cartoon speed test (Dec 21 2026)
- Person: "Make me a 2D cartoon style video, see how fast we can make it." 28.6 s, 16 shots, about 6.5 minutes from request to finished mp4 (setup, script, voice, drawing, sound, render). Rendering was about 15 s: 0.045 s a frame, 3 workers.
- Upgrade over the Dec 20 flat videos: `person()` in `animation/flat/knock1_scene.js` (any outfit, hair, adult or kid, running, worried brows, props in hand), plus `house()` with boards, `street()` day/dusk, `livingRoom()` with a dark mode, `pow()` comic words. Copy that file for the next 2D story.
- Planted clue: the Millers' mailbox shows six people, but only five get in the car.
- Fixes from contact sheets: captions sit at y 1560 so they don't cover legs; words near the edge clip once the camera zooms past 1.4; the font must be loaded before frame 1 (now in `frames.js`).
- `build.py` and `frames.js` no longer need `/tmp/anim`: the font is in `animation/flat/fonts/` and Playwright comes from NODE_PATH.
- Results: not posted.

### Ten 2D stories, 50-60 s each (Dec 21 2026), scheduled for Dec 21, 4:20-7:40 PM Pacific
- Seven town stories (returned-brother, school-leaves, feed-the-moon, shoes-decide, crossing-guard, call-yourself, baby-weather) and three that aren't (friend-quit, tomorrow-machine, five-forever). Each has a rule in the first line, the kid breaking it, a clue planted early that pays off, and an ending that opens a bigger problem.
- New shared files: `animation/flat/town_kit.js` and `props_kit.js` (places, lights, props), `story_kit.js` (shots, camera moves, poses, close-up faces, weather; scenes start with `// KIT: toon,town,props,story`), and `animation/tools/toon_audio.py` (reads `stories/<k>/sfx.json`, so a new story needs no new sound script).
- Render: about 1 to 1.5 minutes a video with 4 workers. Writing the scene is the slow part.
- Bugs to watch for: check every word a scene or sfx.json points at really exists in the words file; a negative array index during a slide-in silently drops frames, so compare the frame count with length x 30; turning a character around mirrors text on signs; furniture needs its own floor height.
- Not checked: nobody has listened to the mixes yet, only the levels were measured (about -14.5 LUFS).

### Mr omi's tutorial, second and closer look (Dec 21 2026), youtu.be/OtbLL6OBNE4
Whole video covered at every 8th frame, plus every single frame for about 3 minutes of it, mostly the short clips. Already used in the ten stories: strange first sentence, "You see" turn, slow push-ins, light that follows the story, big close-up faces.
Seen in the closer look and NOT used yet, so try these next:
- Travel through something instead of cutting: zoom into a character's eye until the pupil becomes the next scene; push through an oven window or gate; let a pole passing the camera hide the cut; let a dust cloud fill the frame and clear on a new place; a quick white flash.
- One camera move joins two sizes: start tight on one person, crane up and back until a whole crowd shows. Or start on marching soldiers and sink to ankle height so they tower over you.
- Look straight down into a hole or at people lying on the ground, then tilt back up. Our 2D shots are nearly all straight-on.
- Things close to the lens (barrel, rope, railing) in front of the characters, which gives flat drawings depth.
- Dissolves of about 5 frames between calm shots, hard cuts for jokes.
- Characters blink and change expression 2-3 times inside one held shot, and lean while they talk.

### Seven Upgrades, version 2 (Dec 21 2026): original lead, sad switch, our own edit
- The new kid is now Sev, our own character (copper curls, teal coat, brass limbs, seven lamps in his chest). The first draft copied a show character. For any "edit" of a show, animate original characters and an original story; real show characters only appear in footage the person supplies.
- Person: "more dramatic", "very sad", no "My name is", end on "I'm special." The switch: classroom goes dark, music stops dead (`music_until` in sfx.json), two heartbeats, his lights go out, black, then the song.
- Our own edit: `animation/lamps1_scene.js`, 29.3 s cut to 125 BPM. A storm blacks out the town, he gives his lamps away to relight it, the last goes to Wren. Reusable: neon street with `setPower()` blackouts, flower hill at sunset or night, fuse boxes, lantern, kite.
- Kids sitting side by side need about 5.8 units between them (arms rest wide). `collide.js` passes on both scenes.
- Person (Dec 21): posts of these edits must not mention the show in the title, caption or hashtags, so the switch is a surprise. Put a short edit credit at the end.
- Posted: YouTube youtube.com/shorts/21r36IfeuMY and TikTok 7721933878834777358 (Sev story + the supplied edit). Our own edit is not posted.

### Three sad story halves and the camp rock (Dec 21 2026), not posted
- Person: "Great and some that might be good for unexpected edits". Three story halves with an open end for a clip the person finds: `waiting-for-the-bus` (21.1 s, "I only told one lie", for Your Lie in April), `one-hour` (21.4 s, "I was only gone an hour", for Interstellar), `walkie-talkie` (22.5 s, "Wait! What's your name?", for Your Name). One complete edit: `rock-with-toes` (13.9 s story, then 28.5 s of our own cut of the free film Spring).
- `animation/story_kit.js` is new: put `KIT: story` in a scene's first line and it brings outfits, captions, string lights, sky domes, trees, rain/leaves/snow and `runScene()`, which does the camera, looks, shakes and the slow ending where colour drains and black bars close. A new scene is now about 100 lines.
- What reads best: one object that carries the time (cake slices piling up, 1 to 27), the same framing twice with one thing changed (green summer bridge, then the snowy one), and an old character who keeps the same shirt and flower at every age.
- `story_mix.py` takes `"music"` and `"bed"`, so sad stories use `sad-piano-cc0.mp3`. It also runs in seconds now, not minutes.
- Gotchas: scene names `H`, `W`, `L`, `LE` are taken. Count words before using `WT('the', 4)`. Day ground colours need to be darker than you think or they blow out. Things held at chest height hide mouths, so keep them near the belly.
- For film edits, find the film's own cuts near each shot (`select='gt(scene,0.08)'` on a few seconds) so no shot jumps halfway.
- Nobody has listened to the mixes yet; levels are about -15 LUFS on the three halves.

### The Last Egg + Sintel (Dec 21 2026), first hands-off edit, not posted
- Person asked for edits they don't have to find clips for. 19.4 s story, then 28.2 s of our own cut of Sintel, an open film that allows reuse with credit (47.6 s). Sources and license terms for more: `docs/FREE-FILMS.md`.
- Wren has short red hair and a baby dragon so the cut lands on the film's girl holding hers. The story's black bars close to the 1080x1080 window the film plays in.
- New tools: `animation/tools/film_edit.py` (shot list in beats, zoom hits, cross-fades, credit line, music and effects) and `animation/tools/story_mix.py` (reads the `sfx.json` format).
- New reusable parts in `animation/egg1_scene.js`: `dragon()` (baby or giant), `egg()`, `knitHat()`, `duck()`, `turtle()`, the egg-stand square with blossom trees, a night bedroom, a giant sneaker. New faces `plead` and `vow` (talking and determined, with tears) in `roblox_look.js`.
- Shots counted in beats made the cut quick: 1 beat for feelings, half a beat for action. Dark cave shots needed `lift` 0.72 to read on a phone. Speed 1.25 makes a 24 fps film smooth at 30.
- Glitch check: only the turtle in front of Rosie is left, on purpose. Ground 1 unit thick shows up as false "inside ... size 58.0x1.0" lines.
- Render: 3 minutes for the story, about 3 to join. Nobody has listened to the mix yet; levels measured at -14.3 LUFS.

### Seven Upgrades + Cyberpunk: Edgerunners edit (Dec 21 2026), bait and switch, not posted
- New format from the person's example TikTok: a normal Roblox story, a new character halfway through, he says "My name is..." and it cuts to an anime edit the person supplied. 16.9 s of story, then 29.3 s of edit (46.2 s).
- `animation/tools/blend_edit.py` joins them. The edit's picture and sound stay in their original sync, the song sits low under the last word and jumps to full level when he stops talking, and the last story frames smear and fade into the edit's own black opening. The edit is shown whole with its creator's watermark, over a dim blurred copy of itself. Cut the edit just before TikTok's end card, which has a loud sound.
- New reusable parts in `animation/seven1_scene.js`: `robotArm()`, `robotLegs()`, `gift()`, `partyHat()`, the upgrade shop, and a decorated classroom with a door and window wall.
- Gotchas: random scarves and headphones from `outfit()` look odd in summer, so pass `scarf: null` to switch both off. Seated kids need `y: -.4`.
- Song tempo measured from the file: 125 BPM.
- Not checked: nobody has listened to the mix yet, only levels were measured.

### "My name is..." edit intro (Dec 21 2026), not posted
- New format from the person: a 15-25 s Roblox story, a new character arrives halfway and says "My name is", and it cuts to an edit they supply (here a Dune one). `animation/myname1_scene.js`, 17.8 s, original cafeteria story and characters. No squats-with-"In this town" line, because the story has to lead into the edit.
- `animation/tools/bait_switch.py` joins the halves. How the cue was found: look at every frame around the cut for the first frame of the new caption, then a spectrogram of the edit's sound for the gap between the two voices. The edit's music fades in during that gap (0.24 s before the cut), under our character's last word, so the other film's voice is never heard.
- Match cut: black bars close in during the last line until the picture is the same 1080x608 window the edit plays in. Works much better than a hard jump from full screen to a letterbox.
- Fixed in `roblox_look.js`: the angry and worried eyebrows were swapped, so every "angry" face looked worried in the earlier Roblox-look videos.
- Gotchas: cap brims hide faces from the raised camera, use hair instead. The random outfit kit adds headphones; this scene turns them off. Render about 1.1 s a frame, 4 workers, 2.5 minutes.
- Nobody has listened to the mix yet; timing was checked from levels and stills.

### Six 2D stories in six art styles, 54-62 s each (Dec 21 2026)
- Person: "too many of the videos are just so bland. They all look the same", then "They don't have to be cartoon 2D. It can be any type of 2D." So each video now has its own art style, setting, cast and ending: pets-pick-you (painted storybook), sister-dollar (pixel art), laugh-float (cut paper), lost-and-found (chalk on a blackboard), forget-vote (black, white and red), statue-tomorrow (superhero comic with panels).
- New shared files: `animation/flat/style_kit.js` (call `setStyle('story'|'pixel'|'paper'|'chalk'|'noir'|'comic')` on the scene's second line; load it last in the KIT line) and `decor_kit.js` (shops, lanterns, flags, bulbs, lampposts, flowers, fountain, carts, balloons, falling leaves, animals). New ways to change scene in `town_kit.js`: 'e' (blackboard eraser), 'i' (old-film circle), 'x' (slanted comic edge).
- Hand-made styles look right at 12-15 drawings a second; words and sound stay at 30.
- Chalk: colour everything at 56% and big flat areas at 11%, or the whole picture turns to mud. Black and white: keep one red thing on the lead so viewers can find them.
- Comic panels: `panel()` in `statue-tomorrow_scene.js`. Its camera centre is y 1080, not 960, or heads get cut off.
- Big comic words: keep "WHAM!" at size 250 or less for the frame width; captions longer than 10 letters shouldn't be highlighted (highlighted words are bigger and get cut off).
- Render: 2-3 minutes a video. Files are capped at 9 Mbit/s so they stay under GitHub's 100 MB upload limit.
- Not checked: nobody has listened to the mixes yet, only the levels were measured (about -14.4 LUFS).

### Never Dropped, a sad edit (Dec 21 2026), REJECTED by the person ("It's trash"), never posted; reason not known yet
- 16.3 s, original autumn orchard story and characters (`animation/never1_scene.js`, `stories/never-dropped/`). Otis has a giant mitt and catches everything; the girl telling the story falls from a tree right after he says "Don't worry. I'll catch you." The clip goes on at 16.27 s, mid-fall.
- Upgrade: a dramatic transition. When she lets go, time drops to one fifth speed, the colour drains out (`saturate()` on the canvas), the piano cuts out and only a heartbeat, soft wind and a riser are left, so the clip can hit at full level.
- Joined with the new `animation/tools/fall_cut.py`: the last 14 story frames rush at the viewer and go dark, 4 frames of black and total silence, then the edit hits at full level (16.4 s; 39 s in all). For full-screen 9:16 edits; use `bait_switch.py` or `blend_edit.py` for letterboxed ones.
- The edit is made for a vertical screen but some of its shots lie on their side on purpose. Left as its maker made it, because turning it would tip over the upright shots and the watermark. Cut before the maker's black sign-off and TikTok's loud end card.
- `toon_audio.py` takes `"music"` in `sfx.json` (here the sad piano) and now reads word files that have end times.
- Surprise rule (person, Dec 21 2026): titles, captions and tags for these edits never give away what the second half is.
- New reusable parts: `appleTree()`, barn, cider stand, hay, crates, scarecrow, mitt, pie, cat, breaking branch.
- Gotchas: raw three.js shapes come out black unless wrapped in `shaded()`; caught things should follow the mitt's real position (`mitt.localToWorld`), not typed-in numbers.
- Render 1.1 s a frame, 3 workers, about 3 minutes. Nobody has listened to the mix yet, only levels were measured.

### Three more 2D stories, three new art styles (Dec 21 2026)
- night-light (56 s), still-hiding (64 s), birthday-elevator (61 s). New styles in `animation/flat/style_kit.js`: `wood` (Japanese woodblock print), `riso` (three inks that don't line up) and `neon` (dark shapes with glowing outlines). Render about 1-1.5 min each.
- What looked best: a small set of colours for the whole video, and one huge character that keeps coming back. The seeker with its hands over its eyes stands in the background from the 1987 shot on.
- Gotchas: skin goes grey or green when the night tint meets a small palette, so give `LIGHTS.night` a nearly white `mul` or add dark skin tones to the palette. In neon, the outline colour is also the pupil colour, so it is mapped to dark by hand. A mid-brown monster vanishes in brown woods; make it pale.
- `WT('and', 3)` counts every earlier "and". Print the word times and count before snapping: most wrong shots came from this.
- Person, Dec 21, about the Dune and Cyberpunk Roblox edits: "great job with the animation. That's what we need to have for all of our videos." What those do: a big readable action in every shot, bright clean colours, people who walk in and react, and a slow push onto a face at the end.

### "My name is..." with our own edit: Rook Stormwhistle (Dec 21 2026), not posted
- Cobyn asked for our own edit without a creator's watermark. The new kid gets an original reveal: keeper of the last lighthouse, with a storm, a fleet and a sea monster. 37.2 s. Everything after 17.8 s is in the same scene file (`SEA` set at x = 1000).
- For these edits, make up our own hero. Don't rebuild a film or show character; for the real thing, cut footage the person uploads.
- What works: two slow lines in the letterbox window, then the window bursts open to full screen on the drop, ten shots of 0.96 s each on a 125 bpm grid with a zoom punch and a short flash. Then a dead-silent cut back to the cafeteria and a cliffhanger (an eye opens outside the window).
- `animation/tools/storm_beat.py` builds the beat from real recordings only (thud, clap, click, vine boom, thunder, roar).
- `collide.js` has a new optional start time, so long episodes can be checked in parts side by side. It ignores characters marked `noCollide` (seated kids), so look at stills for overlaps with them.
- Night sets blow out fast: point lights near a face need about 15-35, not 160, and the sea needs roughness near 1.
- Nobody has listened to the mix yet.

### Three more 2D stories: ski poster, embroidery, 1930s cartoon film (Dec 21 2026)
- yeti-race (61 s), grandma-soup (59 s), duck-lawyer (57 s). New styles in `animation/flat/style_kit.js`: `poster` (grainy flat travel poster), `stitch` (every shape made of slanted threads) and `film` (sepia, flicker, dust, dark corners). Render about 1.5 min each.
- Used the notes from the Roblox edits: one big action per shot, people react, slow push onto a face at the end.
- Best trick: the end reveal is one small object seen earlier. The other me licks a fork on the video, then the fork is in my hand. The bowl by the window sits in the background from the first shot.
- `film`: override `eyes` for pie-cut eyes, add `glove: '#fffdf4'` to a person for white gloves, use the 'i' circle to change scene. Colours only matter as light or dark, so give the lead black and white stripes. Captions stay in colour and are easy to read.
- `stitch`: small text can't be read in threads. Write signs at size 100 or more in a dark colour. `sharp: 1` on a style draws the comic words after the texture so they stay crisp.
- `poster`: an outline of width 0 still draws a ring; use a plain fill for the sun. A person with a scarf or a held prop may need `noArms: 1` or they get three arms.
- Use plain seconds from the printed word times in scenes instead of `WT()` counts. Far fewer wrong shots.
- Nobody has listened to the mixes yet, only levels were measured (about -14.4 LUFS).

### Three more 2D stories: stained glass, blueprint, illustrated scroll (Dec 21 2026)
- sorry-works (57 s), robot-dinner (58 s), dragon-reader (55 s). New styles in `animation/flat/style_kit.js`: `glass` (lead lines and glowing panes), `blue` (blueprint with one accent colour) and `scroll` (old pigments on parchment with a painted border).
- Best trick: pick a style that belongs to the story. Glass for a story about breaking things, a blueprint for a story about robots, a scroll for a fairy tale.
- Hide the ending in plain sight. In dragon-reader the sleeping mountain has a face in every outdoor shot. In robot-dinner only robots have orange on them.
- `bits(x, y, w, h, k, draw)` in `sorry-works_scene.js` breaks any drawing into flying pieces and puts it back together. Copy it for anything that shatters.
- `blue`: strong orange stays orange, everything else turns blue. Faces need light skin and near-black hair or they melt together.
- `pause` in lines.json is the silence BEFORE that line, not after it.
- Glow colours must be written in the long form (#fff4d8, not #fff) or the bulbs crash the render.
- A camera move starts at its time and takes about 0.7 s, so start it about 0.4 s before the word it's for.
- Nobody has listened to the mixes yet, only levels were measured.
- A slide-in draws the next shot a few frames before its start time, so anything picked by `Math.floor((t - start) / x)` must be clamped to 0 or the render crashes.
- Text on screen that carries the twist needs to be complete about 0.5 s before the cut, and the cut after it shouldn't be the zoom one.

### Three more 2D stories: crayon, western poster, oil paint (Dec 21 2026)
- bad-drawings (54 s), never-blink (61 s), moon-flashlight (59 s). New styles: `crayon`, `west`, `paint`.
- Put the twist on screen from the first frame and let the characters ignore it. In never-blink the creature is behind the saloon in every street shot, and viewers can spot it before anyone in the story does.
- Set up a code early and pay it off at the end. In moon-flashlight, "one long flash means come get me" is said at 6 seconds and used by the whole sky at 55.
- `paint`: long strokes turn faces to mush. Strokes 13 px long and 4 px wide, mixed about half with the clean picture, keep the eyes readable.
- `person()` with `noArms` has no hands, so `held` crashes. Draw the arm and the held thing yourself (see `maxJ`). `mouth: 'none'` now draws no mouth.
- Cowboy hats: `cow()` in `never-blink_scene.js` puts a hat on anybody. Don't combine it with curly dark hair and a dark hat.
- When something big moves in front of the characters in the last shot, move it away before the end so the last frame shows the scary part.

### Never Dropped, version 2: one landing across the cut (Dec 21 2026), POSTED on YouTube (Iao25nCsV-c) and TikTok; the person: "some of your finest work"
- Person: the switch must be smooth, the character does something that instantly becomes the edit doing something. So watch the edit FIRST, find its action, then write the last story shot to lead into it.
- She now falls away from the camera onto her back in a raked pile of leaves. The leaves burst at the lens, and the clip appears behind them on its own impact, 5 frames later, so two landings read as one. 31.2 s, clip from 17.1 s.
- Our shot has its own setting, pose and camera angle; it does not copy the film's shot. What joins them is the timing, the downward motion and the leaves.
- New tool `animation/tools/leaf_cut.py`: averages a 150 fps render of the last frames for real motion blur, draws the leaves over the cut, keeps the clip whole over a dim blurred copy of itself.
- The pile is on the ground from the start, so the landing is planted early. `toon_audio.py` takes `"pad"` so an impact can ring over the cut.
- Check where a sound effect peaks before placing it: `thud` peaks up to 0.37 s after its start.

### Don't Wake Up The New Kid (Dec 22 2026), complete 36 s story, not posted
- `animation/wake1_scene.js`, `stories/dont-wake-him/`. A new kid in pyjamas and a googly-eyed sleep mask is asleep on the school bus, in the bully's seat. The bully pops his snore bubble, the mask comes off and his dream gets out: the bus flies through a night sky and Kevin the duck is as big as a building. Started as the story half of an anime edit; Cobyn then asked us to finish the story ourselves with no clip.
- SMOOTH SWITCH (Cobyn, Dec 21: a character's movement should flow straight into the next scene). Here he throws the mask at the camera, it fills the screen for two frames, and it flies on into the dream, still spinning. The change of place hides behind it. Copy `post()` in this scene: it places a thing relative to the lens.
- Big moments: eight shots of 1 s each, cut on a 120 bpm track that jumps in volume on the first one, with a zoom punch, a short flash and speed lines.
- Two callbacks pay off what was planted: Alaska, and the bus bump from the first second.
- Avoid the most famous blindfold power (things stopping in the air) so he stays our own character.
- New reusable parts: the bus inside and out (moving scenery, folding door, wheels), dream sky (clouds, moon, lanterns, clocks), `duckK()` at any size, a mouth with closing teeth, polar bear and snow set, sleep mask, snore bubble, `speedLines()`. `runScene()` takes `slow`, `drain`, `release`, `color` and `post`. `story_mix.py` takes `cues` for a second track. New faces `snore`, `asleep`, `mutter`, `void`, `voidgrin`.
- Gotchas: a camera at a shallow angle gets lifted through the bus roof unless the shot has `low: true`. A sky dome has to move with a far-away set (radius 200). Raw daylight behind the teeth made them look black, so the inside of the mouth is dark and the teeth glow.
- If only the end changes, keep the frames that didn't: compare two of them first, then render the rest.
- Render 1.2 s a frame with 4 workers, about 6 minutes. Nobody has listened to the mix yet, only levels were measured (-14.4 LUFS).

### Six decorated 40 s 3D episodes (Dec 21 2026): grandpa-letters, snack-machine, lemonade-memory, balloon-pulls, worry-backpack, pumpkin-face
- Each one has its own set and time of day: a home at night, a sunset boardwalk, a lemonade hill, a party street at dusk, a spring mountain hike, and a Halloween night street. The decor kit is `animation/decor.js` (`buildTown(theme, seed, {houses, keep})`, `D_bulbs`, `D_tree`, `DPROP.*`).
- Brought over from the edits the person praised (Dec 21, 4:54 PM: "That's what we need to have for all of our videos"): closer chest-up framing, sun at 1.6, big pop-up keyword text (an SVG `tag()` at 540,520), hair instead of caps, and no headphones. `people_head` `outfit()` now respects `phones: undefined`.
- Camera bug: style_lock's `camera.lookAt` scales the camera offset by K = tan(29°)/tan(fov/2), so cameras ended up behind walls and inside trees. Dividing by K right after `camFrom` makes the shot list's numbers the real camera positions.
- `group(parent, x, y, z)` takes no rotation. Set `g.rotation.y = yaw * D` yourself, or props face +z. This hid every pumpkin face until it was fixed.
- To lay a character flat, set `k.root.rotation.set(82 * D, 0, 0)` after `pose()`. `tilt` doesn't lay the body down.
- Common collide.js failures: low lanterns or arches at head height, lawn props from `buildTown`, rocks or props held at face height, cheering arms in a tight crowd (keep about 5 units apart), and back rows hidden behind front heads (raise the camera).
- Render: about 1.2-1.3 s/frame, about 25 min per 38 s episode. The glitch check takes 5-10 min per episode.

### Lights Burn Dimmer, a dark song video (Dec 26-27 2026), 32.8 s
- An injured player limps home at night, sees his old self in a puddle and falls into the game. The song's words are things in the town: a flip board, shop TVs, a bus, a river, phone boxes, lanterns.
- To get a realistic look, the animation is made in three.js, exported frame by frame, and drawn with Blender Cycles. Real bounced light, cloth and wet stone made the biggest jump in quality so far. It costs about 20 to 30 seconds a picture without a graphics card, so approve the look on stills first.
- Fast words were hard to read. One steady shot per sung line, with the words staying until the line ends, fixed it.
- Never let a word appear before it is sung. Check word times two ways before placing any.
- An injury reads without showing it: a crutch, a brace, a limp, a TV headline and a last game poster.
- Dark is a choice. Keep it when the person asks for it, and only lift the light on the face.
- A small arena looked like a rec center. Upper decks, light rings, boards and a wider camera made it a stadium.
- Text laid over the picture should end on the cut, not a few frames after it.
file '/tmp/lb/z_d1/0/000.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/000.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/000.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/000.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/000.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/000.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/000.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/000.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/000.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/000.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/000.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/000.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/000.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/000.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/000.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/001.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/001.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/001.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/001.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/001.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/001.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/001.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/001.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/001.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/0/001.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/001.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/001.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/001.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/001.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/001.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/002.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/002.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/002.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/002.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/002.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/002.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/002.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/002.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/002.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/002.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/002.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/002.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/002.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/002.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/002.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/003.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/003.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/003.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/003.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/50/003.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/003.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/003.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/003.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/003.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/003.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/003.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/003.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/003.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/003.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/003.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/004.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/004.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/004.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/004.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/004.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/004.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/004.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/004.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/004.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/004.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/004.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/004.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/004.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/004.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/100/004.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/005.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/005.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/005.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/005.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/005.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/005.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/005.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/005.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/005.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/005.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/005.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/005.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/005.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/005.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/005.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/006.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/006.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/006.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/006.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/006.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/006.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/006.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/006.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/006.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/150/006.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/006.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/006.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/006.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/006.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/006.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/007.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/007.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/007.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/007.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/007.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/007.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/007.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/007.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/007.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/007.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/007.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/007.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/007.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/007.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/007.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/008.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/008.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/008.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/008.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/200/008.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/008.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/008.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/008.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/008.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/008.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/008.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/008.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/008.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/008.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/008.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/009.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/009.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/009.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/009.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/009.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/009.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/009.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/009.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/009.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/009.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/009.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/009.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/009.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/009.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/250/009.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/010.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/010.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/010.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/010.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/010.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/010.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/010.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/010.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/010.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/010.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/010.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/010.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/010.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/010.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/010.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/011.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/011.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/011.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/011.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/011.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/011.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/011.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/011.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/011.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/300/011.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/011.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/011.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/011.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/011.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/011.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/012.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/012.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/012.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/012.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/012.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/012.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/012.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/012.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/012.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/012.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/012.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/012.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/012.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/012.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/012.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/013.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/013.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/013.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/013.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/350/013.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/013.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/013.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/013.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/013.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/013.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/013.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/013.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/013.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/013.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/013.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/014.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/014.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/014.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/014.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/014.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/014.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/014.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/014.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/014.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/014.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/014.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/014.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/014.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/014.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/400/014.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/015.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/015.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/015.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/015.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/015.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/015.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/015.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/015.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/015.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/015.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/015.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/015.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/015.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/015.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/015.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/016.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/016.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/016.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/016.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/016.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/016.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/016.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/016.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/016.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/450/016.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/016.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/016.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/016.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/016.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/016.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/017.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/017.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/017.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/017.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/017.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/017.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/017.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/017.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/017.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/017.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/017.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/017.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/017.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/017.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/017.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/018.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/018.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/018.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/018.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/500/018.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/018.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/018.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/018.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/018.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/018.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/018.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/018.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/018.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/018.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/018.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/019.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/019.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/019.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/019.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/019.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/019.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/019.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/019.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/019.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/019.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/019.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/019.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/019.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/019.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/550/019.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/020.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/020.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/020.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/020.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/020.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/020.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/020.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/020.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/020.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/020.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/020.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/020.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/020.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/020.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/020.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/021.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/021.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/021.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/021.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/021.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/021.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/021.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/021.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/021.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/600/021.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/021.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/021.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/021.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/021.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/021.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/022.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/022.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/022.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/022.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/022.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/022.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/022.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/022.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/022.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/022.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/022.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/022.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/022.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/022.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/022.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/023.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/023.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/023.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/023.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/650/023.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/023.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/023.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/023.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/023.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/023.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/023.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/023.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/023.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/023.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/023.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/024.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/024.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/024.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/024.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/024.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/024.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/024.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/024.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/024.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/024.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/024.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/024.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/024.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/024.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d2/700/024.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/025.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/025.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/025.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/025.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/025.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/025.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/025.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/025.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/025.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/025.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/025.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/025.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/025.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/025.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/025.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/026.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/026.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/026.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/026.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/026.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/026.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/026.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/026.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/026.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/750/026.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/026.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/026.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/026.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/026.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/026.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/027.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/027.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/027.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/027.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/027.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/027.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/027.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/027.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/027.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/027.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/027.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/027.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/027.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/027.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/027.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/028.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/028.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/028.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/028.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/800/028.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/028.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/028.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/028.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/028.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/028.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/028.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/028.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/028.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/028.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/028.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/029.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/029.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/029.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/029.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/029.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/029.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/029.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/029.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/029.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/029.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/029.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/029.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/029.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/029.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/850/029.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/030.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/030.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/030.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/030.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/030.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/030.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/030.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/030.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/030.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/030.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/030.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/030.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/030.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/030.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/030.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/031.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/031.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/031.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/031.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/031.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/031.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/031.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/031.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/031.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/900/031.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/950/031.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/950/031.7333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/950/031.8000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/950/031.8667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/950/031.9333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/950/032.0000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/950/032.0667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/950/032.1333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/950/032.2000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/950/032.2667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/950/032.3333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/950/032.4000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/950/032.4667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/950/032.5333.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/950/032.6000.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/950/032.6667.jpg'
duration 0.0666667
file '/tmp/lb/z_d1/950/032.7333.jpg'
duration 0.0666667
- A hoop hidden to keep the words clear vanished in one frame during a steady shot. Hide things only while the camera is turning fast, and melt between the two pictures over about five frames. An automatic flash check missed it, so look at every stretch where something is switched off.
