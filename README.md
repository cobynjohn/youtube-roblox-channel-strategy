# youtube-roblox-channel-strategy
Toolkit for a faceless YouTube Shorts / TikTok channel of short, narrated spooky stories with blocky 3D characters (generic blocky style, no Roblox assets or branding).

**Tedwardo6: start in [for-Tedwardo6](for-Tedwardo6/README.md).**

## How a video is made

1. **Script:** `stories/<name>/lines.json`, one narration line per shot, with optional sound-effect cues.
2. **Voice:** `python3 lib/voice.py stories/<name>` uses Kokoro TTS, voice `am_adam`, at ~2x speed (`speed` 1.9), then pitched up 2 semitones. It writes `audio/narration.wav` and `audio/words.json` (word timings).
3. **Sound:** `python3 lib/sfx.py stories/<name>` mixes a creepy drone, sound effects and the narration into `audio/mix.wav`.
4. **Pictures:** `python3 blender/<name>.py [preview]` builds the scene in Blender (Cycles, CPU) and renders one still per shot (plus a second still for key moments) into `stories/<name>/stills/`. That's about 25 min for 18 stills at 1215x2160 on 4 cores.
5. **Edit:** `python3 lib/assemble.py stories/<name> out.mp4` uses `stories/<name>/edit.json` to add slow zooms and pans, cut on words, shake, word-by-word yellow captions and the end button.

Shot rules: whoever the voice talks about is on screen; every face is visible; anything held is big enough to read.

## Layout

- `blender/`: `kit.py` (blocky characters, materials, lights, camera), `face.py` (drawn face expressions), `doorbell.py` (the "Don't Answer the Doorbell" scene), `test_mom_door.py` (first Blender test)
- `lib/`: voice, sound, editor, plus the older three.js toolkit (`blocky.js`, `render.mjs`)
- `blender/doorbell2.py`, `blender/doorbell3.py`: Parts 2 and 3 (Part 3 reuses 7 Part 2 stills: copy p22b p10 p12 p16 p17 p01a p01b from `stories/doorbell2/stills/` into `stories/doorbell3/stills/` first)
- `stories/doorbell/`, `stories/doorbell2/`, `stories/doorbell3/`: script, shot list and upload text for each part
- `docs/LESSONS.md`, `docs/QUALITY-ROADMAP.md`, `docs/IDEAS.md`: what each video taught us, the next quality upgrades, and reference ideas. Read `CLAUDE.md` first.
- `story1/`: "The Streetlights" 10-second test (three.js)
- `scene/`, `render.mjs`, `docs/`, `out/upload-text.md`: the first video, "What if men and women swapped jobs for 24 hours?" (three.js)

## Setup

`./setup.sh` installs the packages and downloads the voice model. It also needs ffmpeg and Playwright with Chromium.
Rendered stills, audio and videos are not saved in the repository; the scripts regenerate them.
