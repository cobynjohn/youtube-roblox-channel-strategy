# town-story-engine patches (door-number series)

CocajolaOffical/town-story-engine (MIT) renders with EEVEE, which needs a GPU. In cloud sessions:
- `town-story-engine.patch`: adds `RENDER_ENGINE=CYCLES` (CPU Cycles, `CYCLES_BOUNCES`), forces the compositor to CPU, and
  `RENDER_STEP=2` (render every other frame and duplicate it). Also moves captions lower (post.py 0.61 -> 0.74).
  Apply with `git apply` inside the engine clone.
- `bpy-blender`: stand-in "blender" command that runs scripts with the `bpy` PyPI module. Put its path in settings.json "blender".
- settings.json used: voice provider kokoro, kokoro_voice am_adam.
- Render: `RENDER_ENGINE=CYCLES CYCLES_BOUNCES=2 RENDER_STEP=2 python3 bounce/tools/story_render.py bounce/clips/<clip> --res 540x960 --samples 6 --jobs 2`
  (about 10 frames a minute when sharing 4 cores; a 64 s part takes about 2 hours). Upscale to 1080x1920 afterwards.
- `stories/door-number/door*_plan.py` write the staged plan.json (reset beats to text only before re-running).
