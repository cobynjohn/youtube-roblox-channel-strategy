# One-time quality tuning pass (person approved Dec 19, 2026)

Goal: tune our three.js "In This Town" style once against viral references, then freeze the settings so every later episode is one prompt and cheap.

Steps (keep it to one focused session):
1. Grab 4-6 reference frames: from the RandomAI tutorial (https://youtu.be/uIqUz_-RrlQ, the "lie shrinks you" example in its first minute) and 1-2 viral "In This Town" Shorts. Use Claude in Chrome: pause the video at a moment, screenshot with save_to_disk. Person may also send screenshots.
2. Build a 4-second test clip from animation/ (horror_common.js + a scene file) at 540x960, ~120 frames, frames.js. Compare one still side by side with a reference (one image, not many).
3. Change one group at a time: lighting/tone mapping, materials (soft plastic, slight roughness), character proportions and faces, camera lens/DOF, set dressing density, caption style. Max ~5 test rounds.
4. Freeze: write the final values into animation/style.json (or constants in horror_common.js) and a short "STYLE LOCK" section in docs/LESSONS.md. Later episodes must not change them.
5. Also add the background ambience bed (roadmap item) to tools/mix.py while there.

Usage rules: snapshots at low res, check stills by contact sheet, no long polling, Opus 5.5 not Fable.
