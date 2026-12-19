# Job-swap video Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (native; user approved building).

**Goal:** Render a 30 s 1080x1920 MP4 "What if men and women swapped jobs for 24 hours?"
**Architecture:** One Three.js page (`scene/index.html`) exposes `window.renderFrame(t)`; a Node Playwright script steps t at 30 fps, screenshots each frame; ffmpeg encodes.
**Tech Stack:** three (npm, vendored), Playwright (preinstalled Chromium), ffmpeg.
**Spec:** docs/2026-12-16-job-swap-video-design.md

## Global Constraints
- 1080x1920, 30 fps, 900 frames, H.264 yuv420p, no audio.
- Facts (BLS CPS 2024 Table 11; BLS ATUS 2024 Table 1):
  construction laborers 3.5% women; registered nurses 86.8% women;
  preschool & kindergarten teachers 96.8% women;
  household activities: women 2.34 h/day, men 1.67 h/day (whole population).
- Generic blocky characters, no Roblox branding.

## Review Focus
1. Text overflowing the 1080-wide frame or sitting under TikTok/Shorts UI (bottom 20%, right edge): keep captions in the safe area.
2. Deterministic frames: no Math.random / clock time; seeded RNG, time from t only.
3. Swap readable at phone size: men/women visually distinct (hair + colors) at small scale.
4. Fact card shows source line on every card.
5. Frame count and duration exactly 900 / 30.0 s.

### Task 1: Scene + renderer
Files: `scene/index.html`, `scene/three.module.js`, `render.mjs`, `out/`.
- [ ] Build scene with `renderFrame(t:number):void` (sets up camera, characters, overlays for time t in seconds).
- [ ] Render a contact sheet at t = 1,4,8,13,18,23,28 and check each beat visually.
- [ ] Render all frames, encode `out/whatif-job-swap.mp4`; verify with ffprobe (1080x1920, 30.0 s).

### Task 2: Copy
- [ ] `out/upload-text.md`: title, caption with sources, hashtags.
