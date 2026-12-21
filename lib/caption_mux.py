# Burn one-word captions (white, thick black edge) + an end badge onto a silent video and add the mixed audio.
# python3 lib/caption_mux.py <silent.mp4> <words.json> <mix.wav> <out.mp4> [end_text] [end_start_sec]
# Used for Roblox Studio renders (Dec 21 2026): Studio makes the footage, the cloud adds captions and sound.
import sys, json, subprocess, os
vid, words, mix, out = sys.argv[1:5]; end_text = sys.argv[5] if len(sys.argv) > 5 else 'FOLLOW FOR PART 2'
W = json.load(open(words)); ws = W['words']; end_t = float(sys.argv[6]) if len(sys.argv) > 6 else ws[-1]['t'] + 1.2
def ts(t): h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60; return f'{h}:{m:02d}:{s:05.2f}'
ass = ['[Script Info]', 'ScriptType: v4.00+', 'PlayResX: 1080', 'PlayResY: 1920', '', '[V4+ Styles]',
       'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
       'Style: W,Inter Display,118,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,9,4,5,60,60,0,1',
       'Style: E,Inter Display,92,&H00FFFFFF,&H00FFFFFF,&H001A1AE0,&H00000000,-1,0,0,0,100,100,0,0,3,26,0,5,60,60,0,1', '',
       '[Events]', 'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text']
for i, w in enumerate(ws):
    a = w['t']; b = ws[i + 1]['t'] if i + 1 < len(ws) else a + .6; b = min(b, a + .7)
    txt = w['w'].strip(',.?!').upper()
    # pop-in: 115% -> 100% in 80 ms
    ass.append(f'Dialogue: 1,{ts(a)},{ts(b)},W,,0,0,0,,{{\\pos(540,1190)\\fscx115\\fscy115\\t(0,80,\\fscx100\\fscy100)}}{txt}')
ass.append(f'Dialogue: 2,{ts(end_t)},{ts(end_t + 30)},E,,0,0,0,,{{\\pos(540,1500)\\fad(150,0)}}{end_text}')
p = out + '.ass'; open(p, 'w').write('\n'.join(ass) + '\n')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', vid, '-i', mix, '-vf', f"ass={p}", '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-crf', '18',
                '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out], check=True)
os.remove(p); print('ok', out)
