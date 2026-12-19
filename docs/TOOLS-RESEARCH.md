# How other creators make "In this town" videos with Claude (Dec 19 2026)

Everyone serious uses the same stack we already have: **Claude Code + Blender (scripted with Python) + a TTS voice + ffmpeg**. What separates good from cheap is (1) a library of ready-made characters, sets and animations, (2) real animation with springy motion, and (3) a feedback loop against a reference video.

## Tutorials found
- Stupi9, "How to Make Viral Roblox In This Town Shorts with Claude + Blender (Free Skill + Assets)", 46K views, https://www.youtube.com/watch?v=gXJih8qqosw. Method (read from the transcript):
  1. Give Claude ONE reference video and have it break it down frame by frame (camera, cuts, light).
  2. Make only 10 seconds at full quality first.
  3. Loop: analyse, compare with the reference, fix, score out of 100. His first try scored 0. Repeat until close.
  4. Always build from an asset library (rigs, textures, animations) and only make things from scratch when the library has nothing.
  5. Once the 10 seconds look right, save the settings as a skill so every future video is consistent.
  His demo story ("In this town, on your birthday, you can trade bodies with anyone until sunrise") is a ~2 min emotional/dark story.
- Cocajola (186K and 95K views), RandomAI (323K), laSenu (156K), Version Six (48K), Mooky, Mr Udo, Fuxol and others all have similar "free skill" tutorials. Cocajola's is the open-source engine below.
- Comments on these tutorials keep asking about the voice: ElevenLabs is the common answer (see IDEAS.md).

## Open-source tools found (MIT, on GitHub)
### CocajolaOffical/town-story-engine (best match)
https://github.com/CocajolaOffical/town-story-engine. A full engine for these videos, built for Claude Code, runs on Windows/Mac/Linux:
- `plan.json` per video: for each sentence, the set, where everyone stands, and actions on specific words (`"at": "w3"`). The engine turns that into animation, auto camera shots, background extras, footsteps and effects, then Blender renders.
- "Bounce" animation: every body part snaps to its next pose in 2-3 frames, overshoots 10-20% on a spring, settles, holds, then the next pose about every 0.3 s. Reverse-engineered from top Roblox animators. This is the "alive" look our stills lack.
- Ready sets (school hallway, cafeteria, school front, driveway, bedroom, park, dining room, night versions), a prop library, 33 characters, walk/sit/eat/ride/give verbs, crowds of extras.
- A `check` step that fails a video if the hook has no motion in the first second, if something a line names isn't on screen, or if characters overlap or face away.
- Rules worth stealing even if we don't use the code: cut at least every 3 s; every line happens in the place it names; backgrounds never empty; captions one lowercase word at a time, white with thick black outline; music 21 dB under the voice; foley on everything visible.
- Catch: its characters wear real Roblox catalogue clothing and use Roblox models (bundled "under Roblox's terms"). That matches the trend's look but differs from our "generic blocky, no Roblox assets" rule so far.
- Not run yet: running its code here was blocked pending the person's OK.

### youtube-shorts-skills/claude-blender-3d-faceless-shorts-generator
https://github.com/youtube-shorts-skills/claude-blender-3d-faceless-shorts-generator. Spanish-language skill: one JSON plan with primitives, toon materials, keyframed camera, EEVEE render. Simpler than ours; nothing to adopt beyond the "everything comes from one plan file" idea, which we already do.

## What we adopt now (regardless of engine choice)
1. **The 10-second loop** for each new style: render 10 s at full quality, compare with one reference video, score, fix, repeat. Then save what worked to LESSONS.md and the toolkit.
2. **Hook check:** the first second must show the rule happening, with real motion.
3. **Library first:** every set, prop and character we build goes into reusable files and gets reused.
4. **Springy pose-to-pose animation** as QUALITY-ROADMAP Step 1, using the engine's timing table as the target.

---

# Round 2: making any kind of video with Claude (Dec 19 2026)

Wider sweep of GitHub and tutorials beyond "In this town" Shorts. Nothing was installed or run; read-only research.

## The big picture
There are now hundreds of open-source "video skills" for Claude Code. A curated, security-graded list is **zhuyansen/awesome-claude-video-skills** (https://github.com/zhuyansen/awesome-claude-video-skills, ~4K stars, refreshed often). It sorts about 700 repos by type (stories & animation, Shorts, editing, explainers, motion graphics) and marks each SAFE or not. **Check a repo's grade there before installing anything.** Their end-to-end test of 16 skills also found that plain Claude Code with no skill passed the same basic checks; a skill earns its place by giving a distinct *look* or a proven *workflow*.

Three engines show up everywhere:
- **Blender (Python)**: what we use. Best lighting and real 3D, but slow on this machine (~33 min for 23 stills).
- **three.js in a browser, rendered to MP4** (via HyperFrames or Remotion): real 3D characters and smooth motion at every frame, usually a few minutes per Short on a laptop CPU.
- **Remotion / HTML + CSS**: best for captions, text, motion graphics and the final edit.

## Most relevant finds for this channel
### artemnovitckii/claude-animation-skills (~3K stars, graded SAFE)
https://github.com/artemnovitckii/claude-animation-skills. Sixteen one-command styles, including **`/roblox`**: a blocky game-world story with one-word captions. Built with three.js + GSAP, rendered with HyperFrames in about 2 minutes, 1080x1920, 30 fps.
- Its kit uses **generic blocky kids** (no Roblox catalogue assets), which fits our "generic blocky" rule better than town-story-engine.
- A pose library (`stand run hop crouch land panic point flail...`) with `mix()` for anticipation and follow-through, plus faces including `scared`, `shock`, `worry`, `wince`. That is exactly the motion our still-based renders lack.
- Rule: everything is a function of time `t`, so any frame can be re-rendered on its own.
- The built-in scene is 3 seconds; a full story means writing our own scene on its kit ("plan on a few rounds").
- **Worth a 10-second test** against a Blender scene for speed and look, once the person OKs installing it.

### mromidev/claude-animated-shorts (~7K stars)
https://github.com/mromidev/claude-animated-shorts. The free skill from the tutorial "How to Make Viral Animated Shorts Using Claude (Full Workflow)". 55-70 s story Shorts: 2D characters in a 3D painted world, three.js inside Remotion, music and sound effects synthesized in code. Different look from ours, but **the method is the lesson**:
- They measured 20 reference Shorts into a **style bible** plus seven reports (motion, depth, textures, characters, lighting, outlines, colour grade).
- They kept 38 reference frames and 20 contact sheets (60 frames each), and agents **compare every rendered frame against them** before the final render.
- Order: topic and facts, script, voice, shot plan, stills, then render.
- Adopt: build a small style bible from 5-10 top animated horror Shorts and check our stills against it.

### Other story-Short skills worth a look later (all graded SAFE on the list)
- playlikemen/roblox-reels-skill: Roblox-style "In this town" Shorts, word-synced captions.
- thuann-vn/claude-3d-animated-shorts: 3D story Shorts in three.js with office and home sets.
- JosuaZxz/ricks-clip-skill: hybrid Blender + Remotion pipeline with Whisper word sync, close to ours.
- SyedBahjat/claude-stickman-shorts: "You Decide" story Shorts, an engagement idea we could borrow (viewers vote in comments on what happens next).

## Tools by job
| Job | Tool | Notes |
|---|---|---|
| Captions, titles, final edit | **Remotion official skills** (https://github.com/remotion-dev/skills, ~5K stars) | Reliable; looks generic unless we give it our style. Our `assemble.py` already covers this. |
| HTML to video, editing | **HyperFrames by HeyGen** (https://github.com/heygen-com/hyperframes) | Open source, has an MCP guide. Slowest in the curated test (23.5 min for 15 s). Already chosen as a connector; check it is connected before use. |
| Driving Blender live | **Blender MCP** (https://github.com/ahujasid/mcp-for-blender, ~40K stars) | Lets Claude click around a running Blender. Needs desktop Blender, so it doesn't help our headless cloud pipeline. |
| Cut, trim, caption with ffmpeg | kajisho5/ffmpeg-skill (41 ffmpeg tools + MCP) | Overlaps our `assemble.py`; skip for now. |
| Voice | ElevenLabs (MCP and API) | The most common answer in tutorials and comments; needs a paid key. We stay on free local Kokoro for now (see IDEAS.md). |

## What we adopt now (no installs needed)
1. **Style bible from references** (from mromidev): pick 5-10 top animated horror or story Shorts, note their cut rate, camera moves, lighting and caption style, keep a few frames, and compare our stills to them before each final render.
2. **Pose library thinking** (from `/roblox`): every character beat is a named pose, blended with anticipation and follow-through, instead of a held still.
3. **Viewer-choice endings** (from the stickman "You Decide" skills): end a part with a choice and let comments pick, which feeds the growth playbook's comment strategy.

## Needs the person's OK
- Installing `artemnovitckii/claude-animation-skills` and running a 10-second `/roblox`-style test of a doorbell scene. If its 2-minute renders look good enough, it could cut render time from ~33 min a video to a few minutes and add real motion.
