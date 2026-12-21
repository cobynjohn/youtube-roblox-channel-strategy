# Build shots.json from words.json line timings + per-line shot descriptions (Dec 21 2026, Studio episodes).
# python3 lib/make_shots.py stories/<name> <total_sec>   reads <story>/shotplan.json: {"look":..., "cast":..., "lines": [[desc, desc2?], ...], "end": desc}
# Lines longer than ~2.2 s are split into their descriptions evenly (cut every 1.5-2 s, as the hits do).
import json, sys
st, total = sys.argv[1], float(sys.argv[2]); W = json.load(open(f'{st}/audio/words.json')); P = json.load(open(f'{st}/shotplan.json'))
shots = []
for ln, descs in zip(W['lines'], P['lines']):
    a, b = ln['start'], ln['end']; n = len(descs)
    for k, d in enumerate(descs): shots.append({"t": [round(a + (b - a) * k / n, 2), round(a + (b - a) * (k + 1) / n, 2)], "desc": d})
shots.append({"t": [shots[-1]['t'][1], total], "desc": P['end']})
json.dump({"fps": 24, "duration": total, "size": [1080, 1920], "look": P['look'], "cast": P['cast'], "shots": shots}, open(f'{st}/shots.json', 'w'), indent=1)
print(len(shots), 'shots', max(s['t'][1] - s['t'][0] for s in shots))
