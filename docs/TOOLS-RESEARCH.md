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
