# Video #1 design: "What if men and women swapped jobs for 24 hours?"

## Intent
First video for a faceless Shorts/TikTok channel in the "What if ___?" simulation style:
blocky 3D city, real numbers with sources on screen. Made from code and rendered locally,
not AI video.

## Goals
- 1080x1920 vertical MP4, about 30 s, 30 fps, no audio (user adds voice/music in CapCut).
- Every on-screen number is sourced (BLS CPS 2024 annual averages, American Time Use Survey).
- Title, caption, hashtags delivered alongside.

## Non-goals / anti-goals
- No stereotype comedy, no mocking either group.
- No Roblox logos/characters: generic blocky style only.
- Data reported as men/women (that is how the source data is collected).

## Approaches considered
1. Data-driven job swap (picked): stats drive the visuals, credible and comment-friendly.
2. Comedy-stereotype swap: opinion-based, loses the format's sourced-facts hook.

## Beats
1. Hook (0-3 s): city at 8 AM, title text.
2. Countdown 3-2-1, swap pop (3-6 s).
3. Construction site, fact card (6-11 s).
4. Hospital/nurses, fact card (11-16 s).
5. Preschool classroom, fact card (16-21 s).
6. Home after work, ATUS housework/childcare card (21-26 s).
7. Ending question + follow prompt (26-30 s).

## Builder's calls
Three.js scene in headless Chromium, frame-by-frame capture, ffmpeg encode.
Palette and characters in the reference clip's spirit (navy night-blue, yellow hoodie, warm accents), original designs.
