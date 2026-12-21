# Animated style (three.js) for new series

The person picked this style on Dec 19 2026 ("The test is solid... let's just work with that for now"): blocky three.js
characters from github.com/artemnovitckii/claude-animation-skills (MIT, the /roblox kit), darkened for horror with a red danger light.
The door-number series stays on town-story-engine (see `../engine-patches/`).

## Files
- `style_lock.js`: the frozen look (lens, background blur, rim light, colour grade, grain, `DAY_LOOK`). Loaded by `tools/prep.py` before `horror_common.js`. Don't change it per episode; see STYLE LOCK in `docs/LESSONS.md`.
- `horror_common.js`: night stage, church bell, street lamps, couch, TV, night window, word captions from narration timings,
  end badge ("FOLLOW FOR PART 2" / "THE END"), shot list helpers, bell swing/flash/shake.
- Openers (`OPENERS` in `horror_common.js`): reusable 3-second "what is going on?" moves for the first shot of every video (person's rule). `OPENERS.franticSquats(t)` is the first; `openerShake(t)` adds the punch-in + shake. Demo: `opener_squats_test_scene.js` (3 s, words file `{"dur":3,"words":[]}`).
- `room1_scene.js` (Room Outside): reusable `bedroom()` with a lifting ceiling, `bed()`, `car()`, `mailbox()`, `bucket()`, `cloudOnString()`, and `buildTown()` that can be scaled down into a toy. `tools/room_audio.py`: music per mood.
- `shadow_common.js`: extra pieces for "Where Shadows Go" (flat black shadow cut-outs, dog, mailbox, forest).
- `<story><part>_scene.js`: one episode each. A shot list (`SHOTS`) of sets + camera keys, then `update(t)` poses everyone.
- `tools/prep.py`: glues the kit's STYLE KIT part + common + scene into a render folder.
- `tools/snap.js`: test stills at chosen times (check every shot before a full render).
- `tools/frames.js`: renders every frame as JPEG (about 1 s a frame on 4 cloud cores; skips frames already there, so it resumes).
- `tools/bell_sfx.py`: makes the church bell sound. `tools/mix.py`: narration + music + sound effects. `*_events.json`: effect timings.

## Make an episode
1. Clone the kit: `git clone https://github.com/artemnovitckii/claude-animation-skills /tmp/anim/cas`, then in `cas/kit`:
   `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm install` and copy `gsap.min.js` from npm `gsap@3.12.5` into `kit/vendor/`.
2. `kit_head.html` = `experiments/threejs-roblox-test/doorbell.html` up to the line before `#  SCENE` (the kit's own code).
3. Voice: `python3 lib/voice_sentences.py <clip>` (Kokoro am_adam per sentence, 0.3 s gaps), then tape 1.35x with
   `ffmpeg -af asetrate=24000*1.35,aresample=24000`, then town-story-engine `vo_prep.py <clip> script.txt 300 0.5` for word times.
   Export words to `<name>_words.json` as `{dur, words: [[word, start, end], ...]}`.
4. Copy `style_lock.js`, `horror_common.js` (and `shadow_common.js`) into `/tmp/anim/`, then `python3 tools/prep.py <scene>.js <name>_words.json /tmp/anim/work_<name> 1.7`
5. `node tools/snap.js /tmp/anim/work_<name> snaps 0.5,4,8,...` and look at a contact sheet. Fix blocked cameras (most common problem:
   a character's head between camera and subject; remember yaw 0 faces +z and yaw 90 faces +x).
5b. `node tools/collide.js /tmp/anim/work_<name> <duration> 0.1` must print "no glitches found" (overlaps, walking through buildings, blocked faces) before the full render.
6. `node tools/frames.js /tmp/anim/work_<name> /tmp/anim/f_<name> 0 <duration>`
7. `python3 tools/mix.py vo.wav music.wav mix.wav <duration> <name>_events.json room` (last word: room, wind, rain, crickets or none), then
   `ffmpeg -framerate 30 -i f/%05d.jpg -i mix.wav -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -shortest out.mp4`,
   then `loudnorm=I=-14:TP=-1.5`.
