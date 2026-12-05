// Bausteine 29.11. (2 Optionen, Teil-Zeile M21, Schluss-Karte)
// 2 Optionskarten unterhalb y 955: zentriert x 465, Gesamtbreite 800
function cards2g(t,y,items,o=1,mode={}){if(o<=0)return'';const w=385,g=30,x0=465-(2*w+g)/2;let s=`<g opacity="${o}">`;
 items.forEach((v,i)=>{const x=x0+i*(w+g);const hl=mode.hl===i,win=mode.win===i,dim=mode.win!=null&&!win;const col=win?GREEN:(hl?YEL:'#2a3444');
  s+=`<g transform="translate(${x+w/2},${y}) scale(${hl?1.04:1})" opacity="${dim?0.35:1}"><rect x="${-w/2}" y="-95" width="${w}" height="190" rx="26" fill="${win?'#0f2a17':'#0b0f16'}" stroke="${col}" stroke-width="${hl||win?9:5}"/><circle cx="${-w/2+46}" cy="-50" r="28" fill="${col}"/>`+txt(-w/2+46,-39,'AB'[i],32,(hl||win)?'#05070c':WHITE,900)+txt(24,22,v[0],v[0].length>6?60:70,WHITE,900)+txt(24,70,v[1],28,'#cfd6e6',900)+(win?txt(w/2-34,-50,'✓',50,GREEN,900):'')+'</g>';});
 return s+'</g>';}
function plane(x,y,sc,col=WHITE){return `<g transform="translate(${x},${y}) scale(${sc})"><path d="M-40,0 L40,-30 L10,34 L2,8 Z" fill="${col}"/><path d="M2,8 L40,-30" stroke="#05070c" stroke-width="4"/></g>`}
// Teil-Zeile (M21): weißer Kasten mit Papierflieger, zwei Zeilen, zentriert x 465
function shareTag(t,a,b,l1,l2,y=1060){const o=env(t,a,b,0.2,0.3);if(o<=0)return'';const q=eb(cl((t-a)/0.4));const fly=cl((t-a-0.2)/1.2);
 let s=`<g opacity="${o}" transform="translate(465,${y}) scale(${0.85+0.15*q})"><rect x="-400" y="-110" width="800" height="220" rx="28" fill="${WHITE}"/>`;
 s+=plane(-320+fly*30,-10-fly*16,1.0,'#05070c');
 s+=txt(40,-22,l1,Math.min(42,Math.floor(660/(l1.length*0.64))),'#05070c',900)+txt(40,34,l2,Math.min(38,Math.floor(660/(l2.length*0.62))),'#05070c',800);
 return s+'</g>';}
function endCard(t,t0,l1,l2,l3){const o=env(t,t0,99,0.2,0.2);if(o<=0)return'';let s=`<g opacity="${o}"><rect width="1080" height="1920" fill="#05070c" opacity=".94"/>`;
 const q=eb(cl((t-t0)/0.4));s+=`<g transform="translate(465,700) scale(${q})">`+plane(0,0,3.2,YEL)+'</g>';
 s+=txt(465,960,l1,70,WHITE,900,cl((t-t0-0.2)/0.3))+txt(465,1050,l2,l2.length>22?50:58,YEL,900,cl((t-t0-0.35)/0.3))+(l3?txt(465,1130,l3,l3.length>26?40:46,WHITE,800,cl((t-t0-0.5)/0.3)):'');
 s+=pill(465,1300,'FOLG BEN FÜR MEHR →',GREEN,'#05070c',40,cl((t-t0-0.8)/0.3),1+0.03*Math.sin(t*8));
 return s+'</g>';}
// Sprechblase
function bubble(x,y,s,col,o=1,sc=1,fg='#05070c'){if(o<=0)return'';const w=Math.max(70,s.length*30+40);return `<g opacity="${o}" transform="translate(${x},${y}) scale(${sc})"><rect x="${-w/2}" y="-36" width="${w}" height="62" rx="20" fill="${col}"/><path d="M-10,24 L0,44 L10,24 Z" fill="${col}"/>${txt(0,12,s,38,fg,900)}</g>`}
function drumO(t,a,b){return t>=a&&t<b?Math.sin((t-a)*60)*3:0}
