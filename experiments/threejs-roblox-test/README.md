# 10-second doorbell test with claude-animation-skills (/roblox kit)

A test of github.com/artemnovitckii/claude-animation-skills (MIT): three.js blocky characters rendered to MP4 with HyperFrames.
`doorbell.html` is the skill's `template.html` with the SCENE part replaced by a 10 s "Don't answer the doorbell" beat (the STYLE KIT part is the skill's own code).

To rebuild:
1. `git clone https://github.com/artemnovitckii/claude-animation-skills.git /tmp/anim/cas`
2. In `cas/kit`: `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm install`, then put `gsap.min.js` from the npm `gsap@3.12.5` package into `kit/vendor/` (cdnjs is blocked in cloud sessions).
3. Put `doorbell.html` in `/tmp/anim/door/` and run `python3 door_build.py door.json --snap 1,2.2,7.5` for stills, or without `--snap` for the full MP4.
   In a cloud session, render with `npx hyperframes@0.8.34 render .work/doorbell -o doorbell.mp4 --fps 30 --no-browser-gpu -w 4`.

Speed: stills take about a minute. A full render on a 4-core cloud machine with no GPU is slow (software WebGL). On a normal computer with a graphics card the skill says 1.5 to 2.5 minutes.
