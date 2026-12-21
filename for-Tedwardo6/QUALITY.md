# Video quality

The target is Roblox-style characters inside our decorated 3D town, looking as crisp as the million-view "In this town" Shorts.

## Files that control the look

| File | What it does |
| --- | --- |
| [animation/style_lock.js](../animation/style_lock.js) | Lens, light, colour and sharpness for every video |
| [animation/snow1_scene.js](../animation/snow1_scene.js) | The template episode: decorated town and the outfit kit |
| [animation/README.md](../animation/README.md) | How to set up and render an episode |
| [roblox_look.js](https://github.com/cobynjohn/youtube-roblox-channel-strategy/blob/claude/project-thread-figtz0/animation/roblox_look.js) | Roblox-style heads and faces (newest work) |
| [collide.js](https://github.com/cobynjohn/youtube-roblox-channel-strategy/blob/claude/project-thread-figtz0/animation/tools/collide.js) | Finds characters overlapping or walking through walls (newest work) |
| [number25_scene.js](https://github.com/cobynjohn/youtube-roblox-channel-strategy/blob/claude/project-thread-figtz0/animation/number25_scene.js) | Scene for the latest episode, Everyone Has A Number Above Their Head (newest work) |

The three marked "newest work" are not on `main` yet. They're in [PR 28](https://github.com/cobynjohn/youtube-roblox-channel-strategy/pull/28), on the branch `claude/project-thread-figtz0`. That branch also has a newer `style_lock.js`, a wider camera and a sound effects helper, so **start from that branch** until PR 28 is merged.

## Already decided, please keep

- Crisp picture: no background blur, glow or grain.
- Camera not too close, with a face visible in most shots.
- Every character in a different outfit, and every set decorated.
- Real recorded sound effects, never computer-made ones.
- The current narrator voice.

## Still weak

- Walls and floors are plain. Brick, cobblestone, tile, lockers and wallpaper would help most.
- Hair under hats, more hair styles and more detailed clothes.
- Faces need blinks, eye movement, and mouths that move with the words.
- Background people stand around. Give them something to do.
- Monsters should be huge and simple, with a scared close-up reaction.
- Captions could pop in, with one coloured word for emphasis.

The full list is in [QUALITY-ROADMAP.md](../docs/QUALITY-ROADMAP.md), and the look we're chasing is in [REFERENCE-LOOK.md](../docs/REFERENCE-LOOK.md). Rendered videos and sounds aren't stored on GitHub, so ask for those files directly.
