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

## Round 4 (Dec 19, 2026): RandomAI tutorial "How to Make Viral 'In This Town' Roblox Animations With Claude AI"
Saved by the person: https://youtu.be/uIqUz_-RrlQ (transcript read, not re-watched frame by frame).
- Format of the channel they study (107M views in 7 days): one town, one strange rule, one kid who breaks it. Their example ("every lie shrinks you 1 inch"; dad is tiny because he lies to protect his kid) is heartfelt, not horror: the twist recasts the "bad" character as the hero. Try an emotional-twist episode, not only scares.
- Pipeline: Blender only for assets (characters, houses), three.js for animation and camera, render ~30 min per minute of video. Blender-only animation took them 3-4 h render. This matches our three.js style.
- Quality came from a 4-second test clip matched against reference screenshots, then a couple of hours of iteration, then "save these quality settings" so later videos run hands-off. Usage note: that iteration is the expensive part; do it once, freeze settings in the repo, then make episodes with one prompt.
- Captions: Remotion for animated captions (we use our own word captions; Remotion is an option, ask before adding).
- Voice: speed + pitch up with ffmpeg (we already do: Kokoro am_adam, tape 1.35x). They used an audio MCP for TTS.
- Sound effects and background music composed in code (we do this in lib/sfx.py); add a constant background bed (person asked Dec 19).
- They used Opus 5.5 over Fable 5.2 because Fable costs much more usage for little gain.
- Paid kit in their Skool community; not needed, our toolkit covers the same parts.

## Round 5 (Dec 20, 2026): side-by-side with top "In This Town" Shorts
Watched as 12-frame contact sheets (tab was muted, so voices were not compared by ear) and set against Party Town Part 1.
- "You Are Not Allowed To Speak" 6.9M (43 s), "You Respawn" 3.5M (94 s, heartfelt twist: grandpa can't respawn), "If You Frown, The Grin Takes You" 354K in 5 days (71 s), "There Is a Town" 5.2M (11 s infinite zoom loop).
- All are made in real Roblox (Studio maps + real avatars), not Blender/three.js.
- Gaps vs ours, biggest first:
  1. Characters: textured shirts/hoodies with prints, real hair shapes, expressive face decals (blush, tears, wide eyes, grins), every character visually distinct. Ours are plain coloured blocks with simple faces; this is what reads as "low quality".
  2. A new place for almost every sentence (porch, train, bedroom, kitchen, tree, ship deck, woods, red-tinted monster shot, black-and-white flashback). Ours stays on one street for most of the video.
  3. Frame 1 shows the rule as a striking picture (a giant grinning stilt creature, a kid holding a "Hello!" sign, a kid jumping off a roof). Ours opens on a smiling crowd at night.
  4. One complete story per video (43-94 s) with a single twist; emotional twists do as well as horror. We split one 65 s story into two parts.
  5. Captions are one or two words, centred mid-screen, white with a coloured emphasis word. Ours are similar; small gap.

## Round 6 (Dec 20, 2026): GitHub research on getting the most views per Short
Read: Jakeschincariol/youtube-agent-skill (10.7K stars; skills yt-viral, yt-retention, yt-shorts) and sergebulaev/youtube-skills (references/algorithm-heuristics.md). Then applied their "outlier" method by hand to In This Town channels.
- **Rank ideas by how far a video beats its own channel's median, not by raw views** (yt-viral). Done on 6 channels (48 latest Shorts each, Dec 20):
  - cannonanimates (median 2.5M): best were "The Kid Who Could Phase Through Anything" (8.4x), "He Could See One Word Above Everyone's Head" (6.4x), "The Boy Who Could Borrow People's Talent" (6.0x). Weakest were abstract ideas ("Everyone Can See How Many People Miss Them", 112K).
  - jiegamingstudio (median 0.9M): relatable kid life in a blocky world: "Boys Vs Girls On Christmas Morning" (3.9x), "Everyone in my family has a SECRET account" (3.6x), "School Fire Drill" (3.6x).
  - ultimatelyAnimated (median 24K, 32 Shorts): one hit, "If You Frown, The Grin Takes You" (14.8x, a giant creature you can see in frame 1). Abstract rules flopped ("If Your Reflection Blinks First", 2K).
  - Gneef (median 4.3M): one-word emoji titles; volume and consistency. 
  - Pattern: hits are ONE kid with ONE power or ONE visible creature, said in under 8 words. Abstract rules and counters flop.
- **Shorts rank mainly on swipe-away rate and loops.** Frame 1 is the whole funnel; state the tension with on-screen text so it works muted; write the ending to flow into line 1. A Short that loops past 100% beats a longer one held 70% once. Under 60 s performs best on YouTube (but TikTok pays only over 60 s: test both).
- **Retention export** (yt-retention): Studio > video > Analytics > Engagement > retention chart > download. Fix the hook leak first (first 3 s on a Short), then cliffs (one steep drop = one bad moment), then the slow slide (cut).
- **Packaging:** title 40-60 chars, click words first, no keyword stuffing; never promise what the first seconds don't show. Reply to comments in the first hour.
- **Volume:** a hit comes after many tries (ultimatelyAnimated: 1 hit in 32). Post often and consistently rather than polishing one video for days.

### Our channel, public counts Dec 19 ~7:15 PM Pacific
Doorbell P1 1.1K, P2 924, P3 874; Party Town P1 424; Door Number P1 5, P2 3; Text From My Own Number 5; Party Town P2 10 (went public Dec 19 7:11 PM Pacific). The first series (mom, doorbell, clear danger) is still our best; the door-number and text videos barely got shown, which points at the hook/first frame, not the length.

## Round 7 (Dec 20, 2026): tutorial "How to Make Viral 3D Roblox Shorts Using Claude (Free Skill)"
https://www.youtube.com/watch?v=xYR6AItHfFI (303K views, 10 days old; transcript read). Same Claude + code pipeline as ours, no Roblox Studio or Blender.
- The channel it studies (34M views on one video, ~30 videos): early 30 s "I became a pirate" clips stayed under 2M. Hits came after switching to "a world with one strange rule", about 2 minutes long, one emoji in the title. NOTE: this cuts against our ~30 s rule; that channel already had an audience. Test one ~2 min story once a short video does well.
- ElevenLabs "Auto Tag" adds emotion cues (whisper, chuckle) so the narrator sounds like a storyteller. Another reason to get ElevenLabs when the person is ready.
- Every character gets a face sheet (fixed set of expressions) so faces stay consistent. Fits the character upgrade.
- 87 shots in a 2-minute story: a new shot on almost every sentence.
- Preview the storyboard (one still per shot) and fix it before rendering, to save time and usage. We already do this with contact sheets.
- Their example story is gentle and specific (every kid gets one key at ten; mine opens the broom cupboard; everyone calls me Mop). Concrete names, a funny low point, a mystery hook ("nobody knows who made the locks").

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

---

# Round 3: the most complete video tutorials, studied from their transcripts (Dec 19 2026)

I read the full transcripts in the browser. Ranked by how much they teach.

## 1. Mr omi, "How to Make Viral Animated Shorts Using Claude (Full Workflow)" (1.8M views, 12 min)
https://www.youtube.com/watch?v=OtbLL6OBNE4. Free skill: mromidev/claude-animated-shorts (see Round 2).
- **Make Claude watch every frame.** If you just ask it to "analyze a video" it samples a few frames. Ask it to go through the references at 30 fps; the quality is in micro-animation, small camera drift and light changes.
- **Measure, don't ask for opinions.** "You can't recreate an opinion. You can recreate a number." Claude wrote tools to make contact sheets (60 frames per image), track camera motion, flag cuts and measure brightness, contrast and saturation.
- **Script formula found in 20 hits:** a paradox in the first sentence with no intro, then escalation, a pivot ("You see..."), then payoff with a final twist line. About 4 words a second with no dead air.
- **Look:** saturated colour, warm highlights and cool blue shadows; lighting follows the story (warm for setup, deep night blue for the reveal); no pure black anywhere.
- **Camera:** it almost never hard-cuts. It glides into the next moment over about 23 frames with slow in and slow out, instead of snapping in 3 frames. It's moving slowly in about 65% of frames.
- **Check stills before rendering.** Stills caught a camera stuck inside a house, wrong colours and a prop blocking faces.
- **When it looks cheap,** put your frame next to a reference frame and have separate agents compare one topic each: colour, outlines, light and shadow, textures, characters, depth, motion. Give each rebuilding agent its own files so they don't overwrite each other.
- **Check facts first** if the story is true; a fact (the river was only 2 ft deep) became the best joke.
- Story pick: skip a topic the reference channel already covered.

## 2. laSenu, "How to Make ACTUALLY Viral Roblox Shorts (Full Free Workflow)" (157K views, 15 min)
https://www.youtube.com/watch?v=U62htHO08QI. Free skill: github.com/laSenu/roblox-in-t... (link truncated in the description). Claude builds the scenes **inside Roblox Studio** through Studio's Claude connection.
- **Story beats production.** Same channel, same look: one story got 140K likes, the next 5.5K. "Good animation gets you in the door. The story gets you the views."
- **Compare hits AND flops**, shot by shot. That gave 88 rules.
- Measured from hits: 71 to 108 seconds, the characters have **names**, the audio is **never silent** (a quarter of their first try was dead air), and the worlds are full.
- **More is not better.** Random extra characters reacting late made things worse.
- **Build places, not shots:** one place that's alive (one street, seven angles, background people reacting) beats four empty places.
- **Hook:** a face from the very first frame. The flop pattern was an aerial shot with the hero tiny and the first face at 3.6 s.
- **Characters:** each one gets an archetype and one strong colour you'd recognise from across the street. Don't spam the same shocked face.
- **Camera:** a wide "player camera" above head height with two or more people in frame, instead of 70% close-ups of one person. One continuous camera move instead of five cuts.
- Pros "barely animate": they pose characters and swap faces. Keep everything as code so a crash costs minutes, not days.
- **Script rules:** (1) the first line is a rule nobody's heard, said like it's normal; (2) a whole story with names, exact numbers and dialogue; (3) hide small details early that pay off at the end, so people rewatch; (4) an ending that flips the start; (5) give people a reason to comment.
- Give feedback in plain words ("too close", "feels dead", "way too much").

## 3. Goretska AI, "How I Make ANY Style of Viral 3D Shorts with Claude for FREE" (127K views, 31 min)
https://www.youtube.com/watch?v=8-iWyt-L20U. Ten styles in one video, including "In this town" Roblox.
- Same core method: sort the channel by **Popular**, take 3 or 4 top videos as references, have Claude study them frame by frame, write a **style bible**, then make a **10 to 15 second demo** before any full video.
- Name what's unique about the reference in the prompt (camera, transitions, faces) and ask for a **critique agent** that compares the demo to the references.
- Note recurring errors once ("objects must not pass through each other") so the skill remembers.
- For realistic 3D characters, it downloads rigged characters and animations (Mixamo) instead of modelling.
- Using many agents in parallel is faster but costs much more usage; use it only for the first style study.
- **Skip:** its tips for running Claude Code on "free" third-party model proxies, and paid AI video APIs. They add cost or account risk, and we don't need them.

## 4. Lumenstick Studio, "YouTube Demonetized Animation Channels? Here's Why" (92K views, Dec 4 2026, 20 min)
https://www.youtube.com/watch?v=XUiPZK5hYc4. **The most important risk for this channel.**
- A Roblox animated-story channel with 1M subscribers (a real team) lost monetization on all its linked channels in Nov 2026 for "inauthentic content". Stick figure, story-time and even hand-drawn channels were hit too.
- YouTube's July 2026 wording: "generic or repetitive" includes **templated story lines** and **characters put in the same situation over and over with the same outcome**; "unsatisfying" includes content with **no clear narrative arc**.
- A machine does the first review and judges patterns, and clusters of channels using the same AI template get removed together.
- **Protect the channel:**
  1. Every video is a **different story**. A series with the same characters is fine if each has a distinct storyline. Test: would a one-sentence summary sound like the last 10 videos?
  2. **Formula vs template:** repeating packaging (title style, thumbnail idea) is fine; repeating content isn't.
  3. Every video has a **setup, problem and payoff**.
  4. Put a **human touch** in: the creator's own ideas, jokes and point of view.
  5. Audit what a reviewer sees: main theme, top videos, newest videos and the About section. Say a real person makes the channel (no personal details needed).
  6. **Keep proof of process:** scripts, project files, storyboards. Our repo already does this.
  7. Never run clone channels or re-upload the same videos across channels.
- If it happens: appeal within 7 days (scheduled) or 21 days (suspended), **don't mass-delete videos first**, and make an unlisted appeal video under 5 minutes showing the process.

## What changes for us
1. **Story first.** Each episode needs a distinct storyline with named characters, exact details, a planted clue that pays off, and an ending that flips the start. The doorbell series qualifies; future series must not reuse the same "something's at the door" shape.
2. **No dead air, face in frame 1,** wide camera with more than one person when possible, glide the camera instead of hard cuts.
3. **Style bible from measured references** (5 to 10 top animated horror Shorts, every frame), then a 10 to 15 second demo per new style, checked by a critique pass before full renders.
4. **Keep proof of process** (this repo, scripts, render files) in case of an appeal, and keep the channel's About section saying a real person makes it.

## Round 8 (Dec 20, 2026): two more tutorials, quick look
- "Claude + Blender Is The Best Way To Make AI Videos (Full Course)" (814K views, OO6J2w_FBnE): Blender (via Blender MCP) is used only to block out scenes and camera moves for consistency, then the render is fed as a reference into paid AI video generators (Seedance, Higgsfield) that repaint it "realistic and cinematic". Not for us: paid, and AI-repainted video is the kind the Nov 2026 demonetization wave targeted. Takeaway we can use: render a clean blocking pass first, check it, then spend on the final look.
- "How to Make Viral Roblox 'In This Town' 3D Animations in One Prompt (FREE PRESET)" (301K, IJT0jXZidkY): no transcript available; skipped.

## Round 9 (Dec 21, 2026): why ours feels "JV" next to the hits
Person (Dec 20, 11:37 PM Pacific): ours feels like 720p vs 4K, "a kid made it". Findings:
- **Voice speed.** Tutorial "How to Make Huss Huss Huss Roblox Shorts Using Claude (Full Workflow)" (zsr5I4TqynY) measured a top channel: narration **164 words/min**, one music track ~11 dB under the voice, almost no sound effects, a hard cut about every 2 s on sentence starts, camera always slowly pushing in, one yellow caption word at a fixed height (Poppins Bold ~90 px), cover frame = the giant thing at its biggest. Voice: ElevenLabs "Scruffy Duck" (high-energy take); music: a looping Roblox-style track; they also export a no-music version for adding TikTok sounds. Their kit's light was a third too dark until fixed; "hair looked like popcorn" until rebuilt; faces blink and talk.
- Ours: beach 260, ice cream 270, snowman 238 words/min (tape 1.35x). About 1.6x too fast and pitched up. Biggest amateur signal.
- "Huss, huss, huss" should be three separate beats timed to the squats (~0.5 s apart), not one fast TTS phrase.
- **Image.** The 3.5M "You Respawn" Short streams at 720p, so it's not resolution: real Roblox is crisp (sharp part edges, almost no blur/glow). Our style lock adds strong DOF blur, glow halos and big rounded bevels, which read as soft/toy-like. Crisp test (DOF .35, glow .12, grain 0, vignette .12, block bevels x0.4): project style-tuning/dec20-current-vs-crisp.jpg.
- **Camera.** Many beach shots show the back of a head or cut faces off; hits keep a face visible from the front or 3/4 almost always.
- **Motion.** Our characters stand still between beats; hits always have small movement.
- Audio from other videos (the original huss clip, real songs): don't rip and repost (copyright claims, demonetization; the cloud can't reach YouTube/TikTok downloads anyway). Export a no-music version and add licensed sounds inside TikTok/YouTube.
- Voice samples (Kokoro, ~145-170 wpm, new huss timing): project voice-samples/dec20/.

## Round 10 (Dec 21 2026): motion, acting, monster scenes

Source: laSenu/roblox-in-this-town (free, open-source Claude skill built from measured hit Shorts; it drives Roblox Studio over MCP, so it needs a Windows/Mac PC and can't run on a Chromebook or in cloud sessions, but its rules apply to our three.js pipeline). Plus the "Grin" monster Short and the zsr5I4TqynY huss tutorial.

- **Voice speed is fine.** Hit narrators measure 3.5-4.7 words/s (210-280 wpm), pitch 170-213 Hz. Our voice A sits in that range; the 164 wpm figure in Round 9 came from one tutorial only.
- **Player camera.** Hits look like a Roblox player camera: lens 55-70 (Roblox 70), camera 2-6 studs above head height looking down 15-30 degrees, 9-16 studs away, two or more people in 25-60% of shots, close-ups only 7-15%. Done: `style_lock.js` fov 65 and an elevation floor (below 14 degrees the camera is lifted to 18; `camera.userData.low = true` for a deliberate low angle).
- **Moving hold.** Never a dead freeze; extras move out of sync. Done: `style_lock.js` wraps `pose()` with a small sway/breath per character with its own phase (`{ still: true }` turns it off for one pose).
- **Characters doing things.** Extras should be busy (eating, phone, surfing, playing), not standing. Next scene upgrade.
- **Comic stickers.** Speed lines, ZZZ, ???, "1 HOUR LATER": one at a time, 0.5-2 s, never over a face. Next upgrade.
- **Monster scenes (Grin).** The creature is huge and simple with one striking feature; the kid's held reaction face (wide glossy eyes, tears) carries the fear, shown in a slow push-in.
- **Faces.** Simple readable faces, each character with a default attitude face.
- **Toy-world look.** Pastel self-made blocks read as a toy; hits use real-looking Roblox kits and textures. Longer-term asset upgrade.
- **Mix.** -14 to -16 LUFS, music 8-12 dB under the voice.
- Before/after (8 s): project `style-tuning/dec21-player-camera-moving-hold-8s.mp4`.

### Round 10b (Dec 21 2026): sound effects and the "varsity" gap
- Our sound effects were all synthesized (sine waves + noise in `animation/tools/*_audio.py`, `lib/sfx.py`), which is why the whistle didn't sound like a whistle. Now: 139 real CC0 recordings from Freesound in project `sfx/` (`lib/fetch_sfx.py` builds it, `lib/sfxlib.py` loads it; `credits.tsv` lists sources).
- The hits are built in real Roblox Studio (real avatars, clothing, lighting, materials); the "Using Claude" tutorial (qGhhl_mp5Pk) has Claude Code build the whole place through the Roblox Studio MCP and screen-records it. That's the biggest remaining gap vs our three.js imitation. Roblox's 3D avatar API is blocked from cloud sessions.
- Roblox Studio has no ChromeOS app. Options: Linux on the Chromebook + Vinegar (free, unofficial, Intel/AMD Chromebook, 8 GB RAM recommended); Chrome Remote Desktop to a PC/Mac; or a cloud Windows PC (~20-50 EUR/month). Source: space-node.net/blog/roblox-studio-chromebook-2026 (a seller of cloud PCs).
