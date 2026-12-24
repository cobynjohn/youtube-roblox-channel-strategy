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
P=[]
for i,(st,c) in enumerate(zip(['comic','pixel','stitch','noir','crayon','paint','neon','paper'],[bg[1],bg[0],bg[2],('#e2433a','#c8332c'),bg[3],('#2f5aa8','#24489a'),bg[4],bg[0]])): P.append(go('p_'+st,st,MIA,'wide','o',c,3.15))
for i,st in enumerate(styles): P.append(go('b_'+st,st,chars[i%7] if i%4 else MIA,eyes[i%5],mo[i%5],bg[(i*2+i//5)%5],3.0,[-.5,.5,0][i%3]))
open('list','w').write('\n'.join(P))
