# Films and clips we can cut edits from without asking anyone (Dec 21 2026)

For the hands-off "edit" format: our Roblox story, a last line that sets it up, then our own cut of a film. Everything here allows reuse on a channel that earns money. We don't pull normal movies, shows or other creators' edits.

**Always:** put the credit line last in the caption (without naming the film, so the switch stays a surprise), show the film's name on screen after the switch, say the film was cropped and re-cut, and mute the film. A film's music often has its own, stricter license. Put free music under it instead (`music/` in the project folder has two public domain tracks).

| Film | Good for | License (checked on) | Credit to paste |
| --- | --- | --- | --- |
| Sintel (2010) | Girl searching for her dragon, sad. USED in `last-egg` | CC BY 3.0 ([official page](https://durian.blender.org/sharing/)). Its score is CC BY-NC-ND, so never use it ([page](https://durian.blender.org/news/complete-score-available-for-download)) | © copyright Blender Foundation \| durian.blender.org |
| Tears of Steel (2012) | Robots, sci-fi Amsterdam, a breakup that ends the world. Live action | CC BY 3.0 ([official page](https://mango.blender.org/sharing/)). Its soundtrack is no-derivatives, so mute it | (CC) Blender Foundation \| mango.blender.org |
| Spring (2019) | Shepherd girl, dog, giant forest spirits. Beautiful, magical. USED in `rock-with-toes` (get the file from video.blender.org) | CC BY 4.0 ([official page](https://studio.blender.org/films/spring/pages/about/)) | © Blender Foundation \| cloud.blender.org/spring |
| Sprite Fright (2021) | Teens vs mushroom creatures, funny horror | Creative Commons Attribution ([official page](https://studio.blender.org/films/sprite-fright/pages/about)) | (CC) Blender Foundation \| studio.blender.org |
| Big Buck Bunny (2008), Elephants Dream (2006) | Funny revenge; strange machine world | CC BY 3.0 and CC BY 2.5 ([list](https://en.wikipedia.org/wiki/List_of_open-source_films); check the official page before using) | On each film's site |
| Night of the Living Dead (1968) | Zombies, black and white, scary | Public domain in the US: released without a copyright notice ([why](https://www.plagiarismtoday.com/?p=25093)). Use the plain old copy, not a restored one, and mute it | None needed |
| Sita Sings the Blues (2008) | Colorful heartbreak cartoon | CC0 picture ([official page](https://sitasingstheblues.com/license.html)). The old songs in it have their own rights, so mute it | None needed |

Loose clips to mix in:

- **NASA** (space, rockets, Earth): generally not copyrighted in the US. Credit NASA, no NASA logo, and don't suggest NASA backs us ([rules](https://nasa.gov/nasa-brand-center/images-and-media)).
- **Pexels videos** (rain, cities, oceans): free for commercial use, no credit needed. Has to be part of something we made, not posted alone, and never presented as footage we shot ([license](https://help.pexels.com/hc/en-us/articles/360042295174-What-is-the-license-of-the-photos-and-videos-on-Pexels), [terms](https://pexels.com/terms-of-service)).

Known risk: YouTube's automatic system has wrongly flagged Sintel before ([2014](https://torrentfreak.com/sony-blocks-creative-commons-movie-with-bogus-dmca-takedown-140406/)). The license is our answer; the wording is in `stories/last-egg/upload.txt`.

## How to make one

1. Pick a film and make contact sheets of it (one frame every 2 s with the time on it) to choose shots.
2. Write a story whose last line is a promise or question that the film answers, with a lead who looks like the film's lead.
3. Find the beat and the drop in the music, then write `stories/<name>/edit.json` (shots counted in beats; copy `stories/last-egg/edit.json`).
4. Check the shots without rendering the video: `python3 animation/tools/film_edit.py <edit.json> <film> <music> <any folder with one .jpg> x x --sheet stills.jpg`
5. `python3 animation/tools/story_mix.py stories/<name> story.wav`, render the story frames, then run `film_edit.py` for real (about 3 minutes).
