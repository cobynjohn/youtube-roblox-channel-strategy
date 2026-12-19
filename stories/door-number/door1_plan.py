import json, sys
P = sys.argv[1]
plan = json.load(open(P))
B = plan["beats"]
plan["cast"] = {"kid": "red", "mom": "mom", "rose": "grandma", "guest": "teacher", "burglar": "pizza_guy",
                "nora": "nora", "theo": "theo"}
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
def beat(i, set_="driveway", place=None, do=None, signs=None, shots=None, look=None, life=(0, 0), frames=None, sfx=None, contacts=None):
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
NIGHT = "night"
S = lambda on, at=0, size="medium", **k: dict(on=on, at=at, size=size, height=k.pop("height", "chest"), **k)
# ---- intro (day)
beat(0, place={"kid": [16, -25.5, 0]}, do=[{"who": "kid", "do": "run", "to": [16, -10], "at": 0},
     {"who": "kid", "do": "face", "face": "joy", "at": 0}], sfx=[["door_open", 0, 0.6]],
     signs=[sign(2, hide=0.35), sign(1, show=0.35)],
     shots=[S(["kid", "prop:doorsign"], 0, "medium", az=0, follow=True), S("prop:doorsign", "w9", "medium", height="chest")])
beat(1, place={"guest": [12, -12, 160]}, do=[{"who": "guest", "do": "walk", "to": [16, -25.5], "at": 0},
     {"who": "guest", "do": "hide", "at": "w3"}],
     signs=[sign(2, hide="w3"), sign(3, show="w3")],
     shots=[S("guest", 0, "wide", az=40, follow=True), S("prop:doorsign", "w3", "medium", height="chest")])
beat(2, place={"guest": [16, -25.5, 0]}, do=[{"who": "guest", "do": "walk", "to": [14, -12], "at": "w0"},
     {"who": "guest", "do": "wave", "at": "w3"}],
     signs=[sign(3, hide="w2"), sign(2, show="w2")],
     shots=[S(["guest", "prop:doorsign"], 0, "wide", az=20)])
beat(3, place={"burglar": [6, -14, 120]}, do=[{"who": "burglar", "do": "face", "face": "sus", "at": 0},
     {"who": "burglar", "do": "scurry", "to": [15.5, -25.5], "at": "w0"},
     {"who": "burglar", "do": "hide", "at": "w3+0.3"}],
     signs=[sign(2, hide="w3+0.3"), sign(3, RED, show="w3+0.3")],
     shots=[S("burglar", 0, "medium", az=60, follow=True), S("prop:doorsign", "w3", "medium", height="chest")])
beat(4, place={"burglar": [16, -25.5, 0]}, do=[{"who": "burglar", "do": "run", "to": [10, 2], "at": 0},
     {"who": "burglar", "do": "face", "face": "terror", "at": 0}],
     signs=[sign(3, RED, hide="w1"), sign(2, show="w1")],
     shots=[S("burglar", 0, "medium", az=10, follow=True)])
beat(5, place={"kid": [16, -21, 0]}, do=[{"who": "kid", "do": "face", "face": "neutral", "at": 0},
     {"who": "kid", "do": "nod", "at": "w3"}], signs=[sign(2)],
     shots=[S(["kid", "prop:doorsign"], 0, "medium", az=0, move="push")])
beat(6, place={"rose": [-2, 4, 20]}, do=[{"who": "rose", "do": "wave", "at": "w1"},
     {"who": "rose", "do": "face", "face": "happy", "at": 0}],
     shots=[S("rose", 0, "medium", az=0)], life=(2, 0))
beat(7, place={"rose": [16, -21.5, 0]}, do=[{"who": "rose", "do": "face", "face": "neutral", "at": 0}],
     signs=[sign(1)], shots=[S(["rose", "prop:doorsign"], 0, "medium", az=-15)])
beat(8, place={"rose": [16, -21.5, 0]}, do=[{"who": "rose", "do": "face", "face": "sad", "at": 0},
     {"who": "rose", "do": "face", "face": "terror", "at": "w8"}],
     signs=[sign(1, hide="w8"), sign(2, RED, show="w8")],
     shots=[S("rose", 0, "close", az=10), S("prop:doorsign", "w8", "medium", height="chest"), S("rose", "w11", "close", az=-20)])
beat(9, place={"kid": [14, -21.5, 10], "mom": [18, -21.5, -10]},
     do=[{"who": "kid", "do": "face", "face": "happy", "at": 0}, {"who": "mom", "do": "face", "face": "happy", "at": 0}],
     signs=[sign(2)], shots=[S(["kid", "mom", "prop:doorsign"], 0, "medium", az=0)])
beat(10, place={"kid": [14, -21.5, 10], "mom": [18, -21.5, -10]},
     do=[{"who": "mom", "do": "hug", "to": "kid", "at": 0}], signs=[sign(2)],
     shots=[S(["kid", "mom"], 0, "medium", az=50)])
beat(11, set_="school_front", place={"kid": [-3.5, 0.5, 15], "nora": [0, 1.5, 0], "theo": [3.5, 0.5, -15]},
     do=[{"who": "kid", "do": "nod", "at": "w2"}, {"who": "nora", "do": "nod", "at": "w3"}], life=(3, 1),
     shots=[S(["kid", "nora", "theo"], 0, "medium", az=0)])
beat(12, place={"kid": [16, -20, 0]}, do=[{"who": "kid", "do": "face", "face": "worried", "at": 0},
     {"who": "kid", "do": "shock", "at": "w4"}],
     signs=[sign(4, RED)], shots=[S(["kid", "prop:doorsign"], 0, "medium", az=10), S("kid", "w5", "close", az=0)])
beat(13, place={"kid": [16, -19, 0]}, do=[{"who": "kid", "do": "face", "face": "terror", "at": 0},
     {"who": "kid", "do": "run", "to": [16, 12], "at": 0}], signs=[sign(4, RED)], sfx=[["whoosh", 0, 0.5]],
     shots=[S("kid", 0, "medium", az=0, follow=True, height="ground")])
# ---- last night
beat(14, place={"kid": [2, 16, 200], "mom": [7, 16, 200]}, look=NIGHT,
     do=[{"who": "kid", "do": "walk", "to": [13.5, -16], "at": 0}, {"who": "mom", "do": "walk", "to": [18.5, -16], "at": 0}],
     signs=[sign(3, RED)], shots=[S(["kid", "mom"], 0, "wide", az=20, follow=True)])
beat(15, place={"kid": [13.5, -17, 180], "mom": [17.5, -17, 180]}, look=NIGHT,
     shots=[S("prop:house", 0, "wide", az=0, height="chest")], signs=[sign(3, RED, show=99)])
beat(16, place={"kid": [14, -20, 0], "mom": [18, -20, 0]}, look=NIGHT,
     do=[{"who": "kid", "do": "face", "face": "worried", "at": 0}, {"who": "kid", "do": "look", "turn": 25, "at": "w1"}],
     shots=[S("kid", 0, "close", az=-10)])
beat(17, place={"mom": [16, -26.5, 0]}, look=NIGHT, sfx=[["wood_knock", "w2", 0.6]],
     do=[{"who": "mom", "do": "face", "face": "worried", "at": 0}],
     shots=[S(["mom", "prop:frontdoor"], 0, "medium", az=60)])
beat(18, place={"kid": [14, -21.5, 0], "mom": [18, -21.5, 0]}, look=NIGHT,
     do=[{"who": "kid", "do": "look", "nod": -25, "at": "w2"}, {"who": "mom", "do": "look", "nod": -25, "at": "w2"}],
     shots=[S(["kid", "mom"], 0, "medium", az=0, height="ground")])
beat(19, place={"kid": [14, -21.5, 0], "mom": [18, -21.5, 0]}, look=NIGHT,
     signs=[sign(3, RED, show="w2", sfx="ui_glitch")], sfx=[["whoosh", "w2", 0.4]],
     shots=[S("prop:doorsign", 0, "close", height="chest", punch="w2")])
beat(20, place={"kid": [14, -21.5, 10], "mom": [18, -21.5, -10]}, look=NIGHT,
     do=[{"who": "kid", "do": "face", "face": "shock", "at": 0}, {"who": "mom", "do": "face", "face": "shock", "at": 0}],
     signs=[sign(3, RED)], shots=[S(["kid", "mom"], 0, "medium", az=0, move="push")])
beat(21, place={"kid": [14, -18, 0], "mom": [18, -18, 0]}, look=NIGHT, signs=[sign(3, RED)],
     do=[{"who": "kid", "do": "face", "face": "terror", "at": 0}],
     shots=[S(["kid", "mom", "prop:doorsign"], 0, "wide", az=-25)])
beat(22, place={"kid": [14.6, -20, 10], "mom": [17.6, -20, -10]}, look=NIGHT, contacts=[["mom", "kid", 0, "end"]],
     do=[{"who": "mom", "do": "face", "face": "terror", "at": 0}, {"who": "kid", "do": "face", "face": "pain", "at": "w6"}],
     shots=[S(["kid", "mom"], 0, "medium", az=30), S("kid", "w6", "close", az=0)])
beat(23, place={"kid": [14, -20, 10], "mom": [18, -20, -10]}, look=NIGHT,
     do=[{"who": "mom", "do": "face", "face": "grin", "at": "w2"}, {"who": "kid", "do": "face", "face": "worried", "at": 0}],
     shots=[S("mom", 0, "medium", az=-20), S("kid", "w6", "close", az=15)])
beat(24, place={"kid": [14, -20, 0]}, look=NIGHT, signs=[sign(3, RED)],
     do=[{"who": "kid", "do": "face", "face": "sus", "at": 0}],
     shots=[S("prop:doorsign", 0, "close", height="chest", move="push")])
beat(25, place={"mom": [16, -20, 180], "kid": [14, -19, 170]}, look=NIGHT, sfx=[["door_open", "w3", 0.7]],
     do=[{"who": "mom", "do": "walk", "to": [16, -26], "at": 0}, {"who": "mom", "do": "hide", "at": "w4"}],
     shots=[S(["mom", "prop:frontdoor"], 0, "medium", az=150)])
# ---- inside
IN = "hall_night"
beat(26, set_="dining_room", place={"kid": [-2, 5, 0], "mom": [2, 5, 0]}, look=IN,
     do=[{"who": "kid", "do": "face", "face": "worried", "at": 0}, {"who": "mom", "do": "face", "face": "worried", "at": 0}],
     shots=[S(["kid", "mom"], 0, "medium", az=0)])
beat(27, set_="dining_room", place={"kid": [-6, 5, 20], "mom": [6, 5, -20]}, look=IN,
     do=[{"who": "kid", "do": "walk", "to": [-2.5, 5.5], "at": 0}, {"who": "mom", "do": "look", "turn": -40, "at": "w1"}],
     shots=[S(["kid", "mom"], 0, "medium", az=0)])
beat(28, set_="dining_room", place={"kid": [-8, 5, 60]}, look=IN,
     do=[{"who": "kid", "do": "look", "turn": 40, "at": 0}], shots=[S("kid", 0, "medium", az=-30)])
beat(29, set_="dining_room", place={"kid": [0, 4, 0]}, look=IN,
     do=[{"who": "kid", "do": "look", "nod": 35, "at": 0}], shots=[S("kid", 0, "medium", az=35, height="ground")])
beat(30, set_="dining_room", place={"kid": [0, 4, 0]}, look=IN,
     do=[{"who": "kid", "do": "face", "face": "sus", "at": 0}], shots=[S("kid", 0, "close", az=0)])
beat(31, set_="bedroom", place={"kid": [0, -5, 0]}, look=IN,
     do=[{"who": "kid", "do": "walk", "to": [0, 0], "at": 0}], shots=[S("kid", 0, "medium", az=0, follow=True)])
beat(32, set_="bedroom", place={"kid": [0, 0, 0]}, look=IN,
     do=[{"who": "kid", "do": "look", "nod": 35, "turn": -30, "at": 0}], shots=[S("kid", 0, "medium", az=-30)])
beat(33, set_="bedroom", place={"kid": [0, 0, 0]}, look=IN,
     do=[{"who": "kid", "do": "turn", "yaw": 70, "at": 0}, {"who": "kid", "do": "face", "face": "worried", "at": "w2"}],
     shots=[S("kid", 0, "medium", az=40)])
beat(34, set_="bedroom", place={"kid": [-2, 0, 20], "mom": [2, 0, -20]}, look=IN,
     do=[{"who": "mom", "do": "hug", "to": "kid", "at": 0}, {"who": "mom", "do": "face", "face": "happy", "at": 0}],
     shots=[S(["kid", "mom"], 0, "medium", az=50)])
beat(35, set_="bedroom", place={"kid": [-2, 0, 20], "mom": [2, 0, -20]}, look=IN,
     do=[{"who": "mom", "do": "face", "face": "grin", "at": 0}], shots=[S("mom", 0, "close", az=-15)])
beat(36, set_="bedroom", place={"kid": [-2.2, 0, 25], "mom": [2.2, 0, -25]}, look=IN,
     do=[{"who": "kid", "do": "face", "face": "sus", "at": 0}], shots=[S("kid", 0, "close", az=20)])
beat(37, set_="bedroom", place={"kid": [-2.2, 0, 25], "mom": [2.2, 0, -25]}, look=IN,
     do=[{"who": "kid", "do": "point", "xy": [2.2, 0], "at": 0}], shots=[S(["kid", "mom"], 0, "medium", az=0)])
beat(38, set_="bedroom", place={"kid": [-2.2, 0, 25], "mom": [2.2, 0, -25]}, look=IN,
     do=[{"who": "kid", "do": "point", "xy": [-2.2, 3], "at": 0}], shots=[S("kid", 0, "medium", az=15)])
beat(39, set_="bedroom", place={"kid": [0, 0, 0]}, look=IN,
     do=[{"who": "kid", "do": "turn", "yaw": -70, "at": "w2"}], shots=[S("kid", 0, "medium", az=-40)])
beat(40, place={}, look=NIGHT, signs=[sign(3, RED, hide="w2"), sign(5, RED, show="w2", sfx="ui_glitch")],
     sfx=[["whoosh", "w2", 0.5]], shots=[S("prop:doorsign", 0, "close", height="chest", punch="w2")])
beat(41, place={}, look=NIGHT, signs=[sign(5, RED)], shots=[S("prop:house", 0, "wide", az=0, move="push")])
beat(42, set_="bedroom", place={"kid": [-2, 0, 20], "mom": [2, 0, -20]}, look=IN,
     do=[{"who": "kid", "do": "face", "face": "terror", "at": 0}, {"who": "mom", "do": "face", "face": "neutral", "at": 0}],
     shots=[S("kid", 0, "close", az=10)])
beat(43, look=NIGHT, signs=[sign(5, RED)], shots=[S("prop:doorsign", 0, "close", height="chest", move="push")])
json.dump(plan, open(P, "w"), indent=1)
print("ok", len(B))
