# Plugins and skills

On Dec 20 2026 the person sent a TikTok (@promptifex) listing 5 Claude Code plugins and asked to plug all of them in. Status:

| Plugin (from the video) | What it does | Status here |
|---|---|---|
| Playwright | Lets Claude drive a browser (screenshots, clicking, filling forms) | ON. Enabled on the person's account, and Chromium + Playwright come pre-installed in the cloud sessions. Already used for rendering the three.js frames. |
| Humanizer (blader/humanizer, MIT) | Rewrites text so it doesn't sound AI-written | IN THE REPO: `.claude/skills/humanizer/` (copied from upstream commit 772ddef). Every session that opens this repo gets it. Also offered as an account plugin card (Anthropic directory) for the person to switch on. |
| Marketing Skills (coreyhaines31/marketingskills, MIT) | Copywriting, social posts, short-form video, marketing psychology, content ideas | IN THE REPO: `.claude/skills/{copywriting,copy-editing,social,video,marketing-psychology,content-strategy,marketing-ideas}/` (copied from upstream commit 90606af; picked the 7 that fit a Shorts channel out of 50+; the rest are SaaS/ads/email). They read `.claude/product-marketing.md` for channel context. Anthropic's own Marketing plugin was also offered as an account card. |
| Headroom (chopratejas/headroom, Apache-2.0) | Squeezes long tool output so Claude uses fewer tokens (cheaper runs) | NOT INSTALLABLE IN THESE SESSIONS. It works by wrapping the Claude Code program on your own computer (`headroom wrap claude`) as a local proxy. These are cloud sessions started from claude.ai, so there's nothing for it to wrap, and the person's Chromebook doesn't run Claude Code. If they ever run Claude Code on a Mac/Windows/Linux computer: `pip install "headroom-ai[all]"` then `headroom wrap claude`. A different directory plugin with the same name ("Headroom: Large File and Log Reader") exists but is a log reader, not this. |
| OmniRoute (diegosouzapw/OmniRoute, MIT) | A gateway that routes Claude Code to other AI providers/models (often free tiers) to save cost | NOT USEFUL HERE. It needs its own server plus API keys for other AI companies, and these sessions already run on Claude through the person's plan. Worth it only if they someday run Claude Code locally and want to mix in free models. |

How to use the repo skills: they load automatically in any Claude Code session in this repo. Use `humanizer` on titles, descriptions and narration scripts before publishing; use `copywriting` / `social` / `video` when writing upload copy, hooks and series ideas.

Updating them: re-clone the upstream repo and copy the same folders over (keep each folder's LICENSE).
