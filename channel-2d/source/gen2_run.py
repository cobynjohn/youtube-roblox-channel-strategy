import json,os,subprocess,sys
F=sys.argv[1]
MIA="{ skin: '#b07850', shirt: '#f08a2c', pants: '#2f5a9a', shoe: '#ffd23f', hair: 'curly', hairC: '#2a1820', print: 'zip', printC: '#ffe9a8' }"
styles='story pixel paper chalk noir comic wood neon riso poster stitch film glass blue scroll crayon west paint'.split()
chars=["{...SIS}","{...MOM}","{...DADP}","{...ME}","{...MIL[0]}","{...TOWN[1]}","{...MIL[1]}"]
eyes=['wide','open','happy','wide','open']; mo=['o','flat','laugh','smile','talk']
bg=[('#ffd23f','#ffb52e'),('#6fd0f0','#4db8ff'),('#ff9ec7','#ff7eb6'),('#8fe07a','#5fc05a'),('#b98cff','#9a6cf0')]
json.dump({'dur':3,'words':[],'lines':[{'start':0,'end':3,'say':0}]},open('words.json','w'))
def go(name,st,who,e,m,c,s=3.4,look=0):
    src=f"""// KIT: toon,town,props,story,decor,style
setStyle('{st}'); const Q={who};
window.draw=(t)=>{{T=t;const k=ST;ctx.setTransform(1,0,0,1,0,0);rays('{c[0]}','{c[1]}',16);full();bigFace(Q,{{eyes:'{e}',mouth:'{m}',look:{look},arms:[[14,8],[14,8]]}},{s},980);ctx.setTransform(1,0,0,1,0,0);if(window.POST)POST(t);}};
"""
    open(name+'.js','w').write(src)
    subprocess.run(['python3',F+'/build.py',name+'.js','words.json','w_'+name,'0'],check=True,stdout=subprocess.DEVNULL)
    return name

ME="{...ME, shirt:'#e2433a'}"
P=[go('q_a','comic',ME,'wide','laugh',('#ffd23f','#ffb52e'),3.3),go('q_b1','comic',ME,'wide','o',('#4db8ff','#6fd0f0'),3.3),go('q_b2','noir',ME,'wide','o',('#e2433a','#c8332c'),3.3)]
open('list2','w').write('\n'.join(P))
