const { chromium } = require('playwright'); const fs=require('fs');
const img=(n)=>`o_${n}/t1.00.jpg`;
const R=['comic','noir','stitch','glass','neon','crayon','blue','west','paint','riso','film','chalk','paper','wood','story','scroll','poster','pixel'].map(x=>'b_'+x);
const cols=['#e2433a','#ff8a2c','#f0b400','#2fa866','#2b8fe0','#7b4fd0','#e0489a'];
const font=`<style>@font-face{font-family:M;src:url(m.woff2)}*{margin:0;box-sizing:border-box}body{font-family:M;overflow:hidden}</style>`;
const face=(n,x,y,w,h)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;overflow:hidden;border:5px solid #1a1022"><img src="${img(n)}" style="position:absolute;width:${w*1.22}px;left:${-w*.11-5}px;top:${h/2-w*1.22*.91-5}px"></div>`;
function banner(name,tag){ const w=237,h=338,x0=406.5; let s='',k=0;
  for(let r=-2;r<3;r++){ const xs=[]; if(r===0){for(let c=0;c<3;c++)xs.push(x0-c*w,x0+w+761+c*w);xs.sort((a,b)=>a-b)} else for(let c=-3;c<9;c++) xs.push(x0+c*w+(r%2?w/2:0)); xs.forEach((x,c)=>{if(x>-w&&x<2048) s+=face(R[(c*5+(r+2)*8+3)%18],x,407+r*h,w,h)}); }
  let i=0; const letters=[...name].map(ch=>ch===' '?'&nbsp;':`<span style="color:${cols[i++%7]}">${ch}</span>`).join('');
  return font+`<body style="width:2048px;height:1152px;background:#1a1022">${s}<div style="position:absolute;left:${x0+w}px;top:407px;width:761px;height:338px;background:#fff8e8;border:5px solid #1a1022;display:flex;flex-direction:column;align-items:center;justify-content:center"><div id=n style="font-size:112px;white-space:nowrap;letter-spacing:-2px;-webkit-text-stroke:14px #1a1022;paint-order:stroke fill;stroke-linejoin:round">${letters}</div><div style="font-size:31px;color:#1a1022;margin-top:14px">${tag}</div></div></body>`;}
const pfp=font+`<body style="width:800px;height:800px;background:#1a1022;position:relative">`+[['p_neon',0,0],['p_stitch',1,0],['p_noir',0,1],['p_comic',1,1]].map(([n,a,b])=>`<div style="position:absolute;left:${a*400}px;top:${b*400}px;width:400px;height:400px;overflow:hidden"><img src="${img(n)}" style="position:absolute;width:800px;left:${-a*400}px;top:${-422-b*400}px"></div>`).join('')+`<div style="position:absolute;left:395px;top:0;width:10px;height:800px;background:#fff8e8"></div><div style="position:absolute;top:395px;left:0;height:10px;width:800px;background:#fff8e8"></div></body>`;
(async()=>{const b=await chromium.launch(); const go=async(h,w,ht,o)=>{fs.writeFileSync('x.html',h);const p=await b.newPage({viewport:{width:w,height:ht}});await p.goto('file:///tmp/art/x.html');await p.evaluate(()=>document.fonts.ready);await p.evaluate(()=>{const n=document.getElementById('n');if(n){let z=112;while(n.offsetWidth>690&&z>40)n.style.fontSize=--z+'px'}});await p.waitForTimeout(300);await p.screenshot({path:o});await p.close();};
await go(pfp,800,800,'profile-picture.png');
await go(banner('WEIRD IN 2D','strange little stories, drawn every way'),2048,1152,'banner-weird-in-2d.png');
await go(banner('FLAT OUT WEIRD','strange little stories, drawn every way'),2048,1152,'banner-flat-out-weird.png');
await go(banner('DRAWN WRONG','strange little stories, drawn every way'),2048,1152,'banner-drawn-wrong.png');
await b.close()})();
