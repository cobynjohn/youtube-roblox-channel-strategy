import json, sys
P = sys.argv[1]
plan = json.load(open(P))
B = plan["beats"]
plan["cast"] = {"kid": "red", "mom": "mom", "fogg": "fogg", "s1": "gary", "s2": "skye", "s3": "dex"}
SIGN = [16, -28.0, 8.7]
GREEN, RED = "#22c55e", "#ef4444"
FRAME = {"name": "doorsign", "pos": [16, -28.0, 5.2], "size": [5.0, 0.5, 5.2]}
HOUSE = {"name": "house", "pos": [10, -36, 0], "size": [44, 16, 15]}
DOORF = {"name": "frontdoor", "pos": [16, -28.6, 0], "size": [6, 1, 11]}
def sign(t, col=GREEN, show=None, hide=None, sfx=None):
    s = {"text": str(t), "pos": SIGN, "color": col, "size": 1.3}
    if show is not None: s["show"] = show
    if hide is not None: s["hide"] = hide
    s["sfx"] = sfx or ("ui_pop" if col == GREEN else "ui_error")
    return s
def beat(i, set_="driveway", place=None, do=None, signs=None, shots=None, look=None, life=(0, 0), frames=None, sfx=None, contacts=None, bus=None):
    b = B[i]
    b["set"] = set_; b["place"] = place or {}; b["do"] = do or []; b["life"] = list(life)
    if signs: b["signs"] = signs
    fr = list(frames or [])
    if set_ == "driveway":
        fr += [FRAME, HOUSE, DOORF]
        b["props"] = [{"prop": "door_leaf", "name": "door", "pos": [16, -28.45, 0], "yaw": 0}]
    if fr: b["frames"] = fr
    if shots: b["shots"] = shots
    if look: b["look"] = look
    if sfx: b["sfx"] = sfx
    if contacts: b["contacts"] = contacts
    if bus: b["bus"] = bus
NIGHT = "night"
S = lambda on, at=0, size="medium", **k: dict(on=on, at=at, size=size, height=k.pop("height", "chest"), **k)

N = NIGHT
DUO = lambda y=-21.5: {"kid": [14, y, 10], "mom": [18, y, -10]}
beat(0, place={"kid": [14.3, -25.5, 0], "mom": [18.2, -25.5, 0]}, look=N, sfx=[["door_open", 0, 0.6], ["whoosh", 0.3, 0.5]],
     do=[{"who": "kid", "do": "run", "to": [13, -6], "at": 0}, {"who": "mom", "do": "run", "to": [18, -6], "at": 0},
         {"who": "kid", "do": "face", "face": "terror", "at": 0}, {"who": "mom", "do": "face", "face": "terror", "at": 0}],
     signs=[sign(5, RED, hide=0.5), sign(3, RED, show=0.5, sfx="ui_glitch")],
     shots=[S(["kid", "mom", "prop:doorsign"], 0, "medium", az=0, follow=True), S("prop:doorsign", "w8", "medium")])
beat(1, place=DUO(), do=[{"who": "mom", "do": "hug", "to": "kid", "at": 0}, {"who": "kid", "do": "face", "face": "happy", "at": 0}],
     signs=[sign(2)], shots=[S(["kid", "mom", "prop:doorsign"], 0, "medium", az=0)])
beat(2, look=N, signs=[sign(2, hide="w4"), sign(5, RED, show="w4", sfx="ui_glitch")], sfx=[["whoosh", "w4", 0.4]],
     shots=[S("prop:doorsign", 0, "medium", punch="w4")])
beat(3, place={"kid": [15, -21, 0]}, look=N, do=[{"who": "kid", "do": "face", "face": "terror", "at": 0}],
     shots=[S("kid", 0, "close", az=0)])
beat(4, place={"kid": [14, -25.5, 0], "mom": [18.5, -25.5, 0]}, look=N,
     do=[{"who": "kid", "do": "run", "to": [12, 4], "at": 0}, {"who": "mom", "do": "run", "to": [17, 4], "at": 0}],
     shots=[S(["kid", "mom"], 0, "medium", az=0, follow=True, height="ground")])
beat(5, place={"kid": [8, 2, 160], "mom": [11, 2, 160]}, look=N, contacts=[["mom", "kid", 0, "end"]],
     do=[{"who": "kid", "do": "run", "to": [-6, 14], "at": 0}, {"who": "mom", "do": "run", "to": [-3, 14], "at": 0}],
     shots=[S(["kid", "mom"], 0, "wide", az=180, follow=True)])
beat(6, look=N, signs=[sign(5, RED, hide="w5"), sign(3, RED, show="w5", sfx="ui_glitch")],
     shots=[S("prop:doorsign", 0, "medium")])
beat(7, place={"kid": [-12, 4, 20], "mom": [-8.5, 4, -20]}, look=N,
     do=[{"who": "mom", "do": "hold", "item": "remote", "at": 0}, {"who": "kid", "do": "face", "face": "worried", "at": 0}],
     shots=[S(["kid", "mom"], 0, "medium", az=0)])
beat(8, place={"fogg": [-20, 24, -90]}, look=N, do=[{"who": "fogg", "do": "walk", "to": [8, 24], "at": 0},
     {"who": "fogg", "do": "face", "face": "smug", "at": 0}], shots=[S("fogg", 0, "medium", az=30, follow=True)])
beat(9, place={"fogg": [16, -14, 180]}, look=N, sfx=[["door_open", "w6", 0.6]],
     do=[{"who": "fogg", "do": "hold", "item": "remote", "at": 0}, {"who": "fogg", "do": "walk", "to": [16, -26], "at": 0},
         {"who": "fogg", "do": "hide", "at": "w7"}], shots=[S(["fogg", "prop:frontdoor"], 0, "medium", az=150)])
beat(10, look=N, signs=[sign(3, RED, hide="w4"), sign(4, RED, show="w4")], shots=[S("prop:doorsign", 0, "medium")])
beat(11, place={"kid": [-12, 4, 20], "mom": [-8.5, 4, -20]}, look=N,
     do=[{"who": "kid", "do": "face", "face": "worried", "at": 0}, {"who": "mom", "do": "face", "face": "worried", "at": 0}],
     shots=[S(["kid", "mom"], 0, "wide", az=20)])
beat(12, place={"kid": [-12, 4, 20]}, look=N, do=[{"who": "kid", "do": "face", "face": "sus", "at": 0}], shots=[S("kid", 0, "close", az=10)])
beat(13, place={"mom": [-8.5, 4, -20]}, look=N, do=[{"who": "mom", "do": "face", "face": "worried", "at": 0}], shots=[S("mom", 0, "close", az=-10)])
beat(14, look=N, signs=[sign(4, RED)], shots=[S("prop:doorsign", 0, "medium", move="push")])
beat(15, look=N, signs=[sign(4, RED)], shots=[S("prop:frontdoor", 0, "medium", move="push")])
beat(16, set_="dining_room", look="hall_night", place={"fogg": [30, 30, 0]}, frames=[{"name": "room", "pos": [0, 2, 0], "size": [14, 6, 7]}],
     shots=[S("prop:room", 0, "wide", move="push")])
beat(17, set_="bedroom", look="hall_night", frames=[{"name": "room", "pos": [0, -1, 0], "size": [10, 8, 7]}],
     shots=[S("prop:room", 0, "wide", move="push")])
beat(18, look=N, signs=[sign(4, RED)], shots=[S("prop:house", 0, "wide")])
beat(19, look=N, signs=[sign(4, RED)], shots=[S("prop:doorsign", 0, "medium", move="push")])
beat(20, look=N, signs=[sign(4, RED, hide=0.05), sign(3, RED, show=0.05, sfx="ui_glitch")], sfx=[["whoosh", 0, 0.4]],
     shots=[S("prop:doorsign", 0, "medium", punch=0.05)])
beat(21, place={"mom": [-8.5, 4, -20]}, look=N, do=[{"who": "mom", "do": "face", "face": "worried", "at": 0}], shots=[S("mom", 0, "close", az=-10)])
beat(22, place={"kid": [-12, 4, 20]}, look=N, do=[{"who": "kid", "do": "face", "face": "terror", "at": "w2"}], shots=[S("kid", 0, "close", az=10)])
beat(23, place={"kid": [-12, 4, 20]}, look=N, do=[{"who": "kid", "do": "shock", "at": "w2"}], shots=[S("kid", 0, "medium", az=0)])
beat(24, look=N, signs=[sign(3, RED)], shots=[S("prop:house", 0, "wide", move="push")])
beat(25, set_="bedroom", look="hall_night", place={"fogg": [0, -2, 0]},
     do=[{"who": "fogg", "do": "face", "face": "grin", "at": 0}, {"who": "fogg", "do": "wave", "at": "w4"}],
     shots=[S("fogg", 0, "medium", az=0)])
beat(26, set_="bedroom", look="hall_night", place={"fogg": [-4, -1, 15], "s1": [-0.5, -3, 0], "s2": [2.5, -3.5, -5], "s3": [5, -2, -15]},
     do=[{"who": w, "do": "face", "face": "evil", "at": 0} for w in ("s1", "s2", "s3")] + [{"who": "fogg", "do": "face", "face": "grin", "at": 0}],
     shots=[S(["fogg", "s1", "s2", "s3"], 0, "medium", az=0)])
beat(27, set_="bedroom", look="hall_night", place={"s1": [-4.5, -2, 10], "s2": [0, -2.5, 0], "s3": [4.5, -2, -10]},
     do=[{"who": w, "do": "wave", "at": "w%d" % k} for k, w in enumerate(("s1", "s2", "s3"))] +
        [{"who": w, "do": "face", "face": "evil", "at": 0} for w in ("s1", "s2", "s3")],
     shots=[S(["s1", "s2", "s3"], 0, "medium", az=0)])
beat(28, look=N, signs=[sign(3, RED)], shots=[S("prop:doorsign", 0, "medium")])
beat(29, set_="bedroom", look="hall_night", place={"fogg": [0, -1, 0]}, do=[{"who": "fogg", "do": "face", "face": "evil", "at": 0}],
     shots=[S("fogg", 0, "close", az=0, move="push")])
beat(30, place={"kid": [-9, 4, 140], "mom": [-4.5, 4, 140]}, look=N,
     do=[{"who": "kid", "do": "run", "to": [-20, 22], "at": 0}, {"who": "mom", "do": "run", "to": [-17, 22], "at": 0}],
     shots=[S(["kid", "mom"], 0, "wide", az=180, follow=True)])
beat(31, look=N, signs=[sign(3, RED)], shots=[S("prop:frontdoor", 0, "medium", move="push")])
beat(32, set_="school_front", look=N, place={"kid": [-2, 0.5, 10], "mom": [2, 0.5, -10]}, bus="w1",
     do=[{"who": "kid", "do": "face", "face": "sad", "at": 0}], shots=[S(["kid", "mom"], 0, "medium", az=0)])
beat(33, set_="park", place={"kid": [-2, 0, 10], "mom": [2, 0, -10]}, life=(3, 1),
     do=[{"who": "kid", "do": "face", "face": "neutral", "at": 0}, {"who": "mom", "do": "face", "face": "happy", "at": 0}],
     shots=[S(["kid", "mom"], 0, "medium", az=0)])
beat(34, set_="park", place={"kid": [0, 0, 0]}, life=(2, 1), do=[{"who": "kid", "do": "look", "turn": 30, "at": 0}],
     shots=[S("kid", 0, "medium", az=20)])
beat(35, set_="park", place={"kid": [0, 0, 0]}, life=(2, 1), do=[{"who": "kid", "do": "face", "face": "happy", "at": 0}],
     shots=[S("kid", 0, "close", az=0)])
beat(36, set_="bedroom", look="hall_night", place={"mom": [0, 0, 0]}, do=[{"who": "mom", "do": "sleep", "on": "bed", "at": 0}])
beat(37, set_="bedroom", look="hall_night", place={"kid": [0, 0, 0]}, do=[{"who": "kid", "do": "sit", "on": "bed", "at": 0},
     {"who": "kid", "do": "face", "face": "worried", "at": "w4"}])
for i, who in ((38, "s1"), (39, "s2"), (40, "s3")):
    beat(i, set_="bedroom", look="hall_night", place={who: [0, -2, 0]}, do=[{"who": who, "do": "face", "face": "evil", "at": 0}],
         sfx=[["ui_glitch", 0, 0.4]], shots=[S(who, 0, "close", az=0)])
beat(41, set_="bedroom", look="hall_night", place={"fogg": [0, -2, 0]}, sfx=[["ui_glitch", 0, 0.6], ["whoosh", 0, 0.5]],
     do=[{"who": "fogg", "do": "face", "face": "evil", "at": 0}], shots=[S("fogg", 0, "close", az=0, punch=0.1)])
json.dump(plan, open(P, "w"), indent=1)
print("ok", len(B))
