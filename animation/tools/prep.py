# python3 prep.py <scene.js> <words.json> <workdir> <extra_seconds>
import sys, json; from pathlib import Path
sys.path.insert(0, '/tmp/anim/cas/kit'); import anim
scene, words, work, extra = sys.argv[1], sys.argv[2], Path(sys.argv[3]), float(sys.argv[4])
spec = json.load(open(words)); dur = spec['dur'] + extra
kit = open('/tmp/anim/story_kit.js').read() + '\n' if 'KIT: story' in open(scene).readline() else ''
html = open('/tmp/anim/kit_head.html').read() + '\n' + open('/tmp/anim/style_lock.js').read() + '\n' + (open('/tmp/anim/roblox_look.js').read() if Path('/tmp/anim/roblox_look.js').exists() else '') + '\n' + open('/tmp/anim/horror_common.js').read() + '\n' + (open(Path(__file__).resolve().parent.parent / 'decor.js').read() if 'decor' in open(scene).read()[:4000] or 'buildTown(' in open(scene).read() else '') + '\n' + (open('/tmp/anim/shadow_common.js').read() if 'shadow' in scene else '') + '\n' + kit + open(scene).read()
tpl = Path('/tmp/anim/.tpl_' + Path(scene).stem + '.html'); tpl.write_text(html)
anim.prepare(tpl, spec, dur, work, three=True); print('ok', work, dur)
