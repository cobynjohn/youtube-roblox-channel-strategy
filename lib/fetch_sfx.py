# Builds a real recorded sound-effect library from Freesound, CC0 (public domain) sounds only.
# usage: python3 lib/fetch_sfx.py <outdir> [per_query]
# Takes the most-downloaded CC0 results for each query below and saves their HQ previews as <name>_<n>.mp3,
# plus credits.tsv (id, author, link). CC0 needs no credit, but we keep the list anyway.
import re, sys, os, time, urllib.request, urllib.parse
OUT = sys.argv[1]; PER = int(sys.argv[2]) if len(sys.argv) > 2 else 2
Q = {
 'whistle': 'referee whistle', 'slide_whistle': 'slide whistle', 'boing': 'cartoon boing', 'whoosh': 'whoosh',
 'swoosh_fast': 'swoosh fast', 'pop': 'pop mouth', 'bubble_pop': 'bubble pop', 'ding': 'ding bell notification',
 'knock': 'door knock', 'door_creak': 'door creak', 'door_slam': 'door slam', 'doorbell': 'doorbell ding dong',
 'phone_ring': 'phone ringing', 'phone_vibrate': 'phone vibrate', 'text_msg': 'message notification',
 'steps_wood': 'footsteps wood', 'steps_grass': 'footsteps grass', 'steps_snow': 'footsteps snow', 'steps_run': 'running footsteps',
 'gasp': 'gasp', 'crowd_gasp': 'crowd gasp', 'crowd_laugh': 'crowd laugh', 'kid_laugh': 'child laugh', 'kids_playing': 'children playground',
 'crowd_cheer': 'crowd cheer', 'scream': 'scream', 'cry': 'crying', 'heartbeat': 'heartbeat',
 'monster_growl': 'monster growl', 'roar': 'monster roar', 'creature': 'creature breathing', 'horror_hit': 'horror impact hit',
 'riser': 'tension riser', 'sting': 'dramatic sting', 'record_scratch': 'record scratch', 'vine_boom': 'boom impact bass',
 'waves': 'ocean waves beach', 'seagulls': 'seagulls', 'wind': 'wind howling', 'rain': 'rain', 'thunder': 'thunder',
 'birds': 'birds morning', 'crickets': 'crickets night', 'fire': 'fire crackling', 'splash': 'water splash',
 'slurp': 'slurp drink', 'crunch': 'bite crunch', 'glass_break': 'glass break', 'punch': 'punch', 'thud': 'body fall thud',
 'jump': 'jump cartoon', 'magic': 'magic sparkle', 'shutter': 'camera shutter', 'clock_tick': 'clock ticking',
 'church_bell': 'church bell', 'school_bell': 'school bell', 'car_horn': 'car horn', 'dog_bark': 'dog bark', 'cat_meow': 'cat meow',
 'cash': 'cash register', 'typing': 'keyboard typing', 'zipper': 'zipper', 'click': 'click switch', 'lock': 'door lock key',
 'clap': 'single clap', 'ice_cream_truck': 'ice cream truck', 'sneeze': 'sneeze', 'snore': 'snoring', 'eat': 'eating chewing',
 'bowling': 'bowling strike', 'squeak_toy': 'squeaky toy', 'drag': 'dragging heavy', 'fair': 'carnival fair ambience', 'carousel': 'carousel music', 'growl_low': 'low growl', 'creepy_laugh': 'creepy toy', 'tray': 'cafeteria', 'lunchbox': 'metal box open', 'wedding_march': 'wedding march', 'swing_creak': 'swing creak', 'balloon_squeak': 'balloon squeak',
 'duck_quack': 'duck quack', 'gavel': 'gavel', 'boiling': 'boiling pot', 'spoon': 'spoon bowl',
 'goat': 'goat bleat', 'sleigh_bells': 'sleigh bells', 'ice_skate': 'ice skating', 'bike_bell': 'bicycle bell', 'glass_tap': 'glass tap', 'glass_squeak': 'glass squeak', 'metal_creak': 'metal creak groan', 'earthquake': 'earthquake rumble',
}
H = {'User-Agent': 'Mozilla/5.0'}
def get(u): return urllib.request.urlopen(urllib.request.Request(u, headers=H), timeout=30).read()
os.makedirs(OUT, exist_ok=True); cred = open(f'{OUT}/credits.tsv', 'a')
for name, q in Q.items():
    if any(f.startswith(name + '_') for f in os.listdir(OUT)): continue
    u = 'https://freesound.org/search/?' + urllib.parse.urlencode({'q': q, 'f': 'license:"Creative Commons 0" duration:[0 TO 20]', 's': 'Downloads (most first)'})
    try: html = get(u).decode('utf8', 'ignore')
    except Exception as e: print('ERR', name, e); continue
    seen = []
    for m in re.finditer(r'data-mp3="(https://cdn\.freesound\.org/previews/\d+/(\d+)_\d+)-lq\.mp3"', html):
        if m.group(2) not in [s[1] for s in seen]: seen.append((m.group(1), m.group(2)))
    for i, (base, sid) in enumerate(seen[:PER], 1):
        a = re.search(r'href="/people/([^/"]+)/sounds/%s/"' % sid, html)
        open(f'{OUT}/{name}_{i}.mp3', 'wb').write(get(base + '-hq.mp3'))
        cred.write(f'{name}_{i}.mp3\t{sid}\t{a.group(1) if a else "?"}\thttps://freesound.org/s/{sid}/\tCC0\n')
    print(name, len(seen[:PER])); time.sleep(1)
