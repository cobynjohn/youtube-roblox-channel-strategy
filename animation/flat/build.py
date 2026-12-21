# python3 build.py <scene.js> <words.json> <workdir> <extra_seconds>
# Glues a 2D canvas episode together: page head + SPEC (narration words/lines) + flat_common.js + the scene. No three.js.
import sys, json, shutil; from pathlib import Path
here = Path(__file__).parent; scene, words, work, extra = sys.argv[1], sys.argv[2], Path(sys.argv[3]), float(sys.argv[4])
spec = json.load(open(words)); spec['total'] = spec['dur'] + extra; work.mkdir(parents=True, exist_ok=True)
fonts = here / 'fonts'
if fonts.exists(): shutil.copytree(fonts, work / 'fonts', dirs_exist_ok=True)
head = """<!doctype html><html><head><meta charset=utf-8><style>
@font-face{font-family:'Montserrat';font-weight:800;src:url(fonts/montserrat-latin-800-normal.woff2) format('woff2')}
@font-face{font-family:'Archivo';src:url(fonts/archivo-black-400-normal.woff2) format('woff2')}
*{margin:0;padding:0}html,body{width:1080px;height:1920px;overflow:hidden;background:#fff}</style></head>
<body><canvas id=c width=1080 height=1920></canvas><script>"""
src = open(scene).read(); first = src.split('\n')[0]
kit = ''.join(open(here / (k.strip() + '_kit.js')).read() + '\n' for k in first.split('KIT:')[1].split(',')) if 'KIT:' in first else ''
html = head + 'const SPEC = ' + json.dumps(spec) + ';\n' + open(here / 'flat_common.js').read() + '\n' + kit + open(scene).read() + '\n</script></body></html>'
(work / 'index.html').write_text(html); print('ok', work, spec['total'])
