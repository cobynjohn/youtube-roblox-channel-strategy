# Read this before making or changing any video

This repo is the channel's memory. Every video should come out a little better than the last, so each session builds on what earlier sessions learned instead of starting over.

## Before you start a new video

1. Read `docs/LESSONS.md` (what worked, what didn't, what viewers said). Apply every "Do" item.
2. Read `docs/QUALITY-ROADMAP.md` and pick the next unchecked upgrade. Build at least one upgrade into this video, so quality climbs one step per video.
3. Read `docs/IDEAS.md` for the person's TikTok references and story ideas, and `docs/TOOLS-RESEARCH.md` for how other creators make these videos (10-second reference loop, library first).
4. Read `docs/STORY-PLAYBOOK.md` and run its checklist on the script before animating anything (person, Dec 21 2026: hook and storyline come first).
5. Start from the template's files, not from scratch: copy `animation/snow1_scene.js` and `stories/snowmen/` (or the newest 3D story built from it) and change them. Reusable parts (characters, sets, lights, sounds) belong in `blender/kit.py`, `blender/face.py`, `lib/`.

## Standing rules for every video

- TEMPLATE (person, Dec 20 2026, 3:46 PM Pacific: "These are the videos that we need to be making from now on"): "Every Kid Gets Their Own Snowman" is the template for every new video. Start from `animation/snow1_scene.js`, `animation/tools/snow_audio.py` and `stories/snowmen/` and match its look: a decorated 3D town, everyone in a different outfit, "In this town" over the squats, then "Huss, huss, huss", about 30 s, a new shot every 1.5-2 s, one visible creature or power, and a creepy cliffhanger reveal with "Follow for Part 2". It's a template for QUALITY AND STYLING, not for the theme (person, Dec 20 2026): stories are NOT all Christmas or snowmen; pick a fresh setting each time (school, beach, mall, summer town, spooky woods...) and decorate that setting just as richly.
- Girls talk in their own voice (person, Dec 19 2026): when a girl or woman is in the story, give her spoken lines and voice them with the girl voice. In `lines.json` add `"voice": "girl"` to her lines (`lib/voice.py` uses Kokoro `af_bella` with the same 1.35x tape speed-up as the narrator).
- Titles (person, Dec 19 2026): Part 1 never says "Part 1". Part 2 and later always say the part number in the title (e.g. "... (Part 2)") and caption.
- Every video gets a background sound bed (music or ambience) under the voice, with the narrator talking on top (person, Dec 20 2026). Default bed (person, Dec 20 2026): `music/mystery-bed-roblox-story-bg.mp3` in the project folder, in a lot of videos, not just mysteries (`animation/tools/freeze_audio.py` shows how). Sad stories get soft sad music.
- AI label (person, Dec 20 2026, 12:54 PM Pacific; replaces the earlier "label every video as AI" rule): do NOT mark new videos as AI when posting (YouTube "altered or synthetic content" = No; TikTok "AI-generated content" off).
- Prune low views (person, Dec 20 2026, ~11:40 PM Pacific): any public YouTube video or Short with under 100 views that was posted more than 24 hours ago gets set to Private. Never delete it. Skip scheduled videos and anything under 24 hours old, and reload Studio before acting because its view counts lag. Leave TikTok alone until a few videos there reach 1,000 views.
- Endings (person, Dec 20 2026): every story ends on a CRAZY cliffhanger that makes viewers need the next one, like "The Monster Under My Bed" ("don't look up" -> the ceiling thing) and "One Word Above Everyone's Head" (a word floating with no one under it). Keep stories creative and weird. Asking viewers "what should I do?" at the frozen moment works too (person, Dec 20).
- Style (person, Dec 20 2026, ~2 PM Pacific; replaces the earlier "2D is the default" rule): the 2D videos aren't doing well, so use the 3D animated style (three.js, `animation/`) upgraded toward the target look: the 2M-like Grandpa story TikTok, see `docs/REFERENCE-LOOK.md` (a new shot every ~1.5 s, big body actions, white one-word captions with a black edge). First episode in it: `animation/freeze1_scene.js`; the template to copy now is `animation/snow1_scene.js`.
- Skills in `.claude/skills/` (see `docs/PLUGINS.md`): run `humanizer` on titles, descriptions and scripts; use `copywriting`/`social` for upload copy.
- CRISP LOOK (person, Dec 21 2026: "needs to get crispier"): `animation/style_lock.js` now has no depth-of-field blur, no glow, no grain, sharp part edges (bevel x0.15), crisp shadows and a light sharpen. Don't add blur or glow back. Before/after: project `style-tuning/dec21-before-after-crisp-10s.mp4`.
- FRAMING (person, Dec 21 2026: shots felt "too zoomed in" on characters): the camera is never closer than `STYLE.minDist` (11) to what it looks at; for a deliberate close-up set `camera.userData.close = true` for that shot only. Keep a face visible (front or 3/4) in most shots, not the back of a head.
- SOUND SET (person, Dec 21 2026: "that's what we want to use most of the time"), all in the project `music/` folder: `huss-huss-huss.mp3` (the real meme sound: two "huss huss huss" triples, the first at about 0.3-0.9 s) replaces the narrator's TTS "Huss, huss, huss" line in most videos; `almost-almost.mp3` (the "almost" sound, speech about 0.4-5.1 s) should be used as much as possible, but only where it fits: a natural "almost" moment (someone says or nearly does something and it's "almost..."). It can go in the intro but doesn't have to; don't force it into a video with no such moment (person, Dec 21 2026); `mystery-bed-roblox-story-bg.mp3` stays the default background bed. Narrator voice stays Kokoro am_adam with the 1.35x tape (person picked sample A over slower voices, Dec 21 2026).
- TREND SPICE, only every once in a while (person, Dec 21 2026: "I don't want it to be the new style every video"): it's an OPTION, not the standard. Sometimes a whole video is built around a trend; other times a line or two; most videos have none. Episodes that use it work in current Gen Z slang and trends (mogging, aura farming, chopped, larp, -maxxing...) and original town characters with the energy of hyped or roasted internet personalities. Keep it light, not cringy. Nods to viral real people (e.g. a streamer, a famous athlete) stay as original characters with a similar vibe: never their name, face or a lookalike shown saying or doing things they didn't. Ideas list: `docs/IDEAS.md`.
- Length (person, Dec 20 2026): about 30 seconds (25-35 s), one complete story; matches the research in PR 7.
- The first 3 seconds are a random weird action (squats, spinning, windmill arms, jitter jumps...: vary it, the person wants new attention grabbers; squats are liked); the squats get a SOFT, quiet clap on every squat (person, Dec 20 2026: loud claps were obnoxious on headphones; see `animation/tools/week_audio.py`).
- Open in the town and start talking at once (person, Dec 20 2026, ~2:25 PM Pacific): the first spoken words are "In this town, ..." OVER the squats (don't wait for them to finish), and the next line is always "Huss, huss, huss." Frame 1 shows a decorated town, sometimes the whole town.
- Everyone looks different in every video (person, Dec 20 2026): give each character its own outfit (printed shirts, hats, hair, scarves) with the outfit kit in `animation/snow1_scene.js` (`outfit(seed)` / `person()`); use new seeds each episode so nobody repeats. Sets get decorated (lights, wreaths, lamps, props), not plain blocks.
- Before each new series, watch a few current YouTube "In this town" Shorts first (12-frame contact sheets) and note what to copy (person, Dec 20 2026).

## After the video is done

1. Commit the story's script, shot list and scene file to `stories/<name>/` and `blender/<name>.py` (never the renders).
2. Add a dated entry to `docs/LESSONS.md`: what you changed, what looked better or worse, render time.
3. Tick the roadmap item you did, and add any new idea you thought of.
4. When the person shares view numbers or Studio screenshots, add them to the video's row in `docs/LESSONS.md` under "Results".

## Storage rules

- Code, scripts and notes live here in the repo. Renders (stills, audio, mp4) never do: `.gitignore` blocks them.
- Finished mp4s go to the project's `videos/` folder only until they are live on both YouTube and TikTok. Then delete the mp4 (keep its .txt). The person chose this on Dec 19; YouTube Studio's Download is the backup. GitHub Releases are blocked for these sessions, so there is no GitHub copy.
- Each video's title, description and tags live in `stories/<name>/upload.txt`.
- Clean up after every video and every test (the person asked for this, Dec 19): delete samples that weren't picked, test renders, scratch files, and project `uploads/` copies of files that are already saved elsewhere. Once a PR that moves files into this repo is merged, delete the project-folder copies (e.g. `video-toolkit/`). Never delete anything that helps future videos: memory, notes, scripts, the toolkit, channel art, the chosen voice setup, research. Only true throwaways go. Ask before deleting anything you're not sure about.
