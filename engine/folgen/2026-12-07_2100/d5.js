// Bausteine 05.12. (Raster 100, Messbalken, Zähler, Panels) – Safe Zone: unter y 955 zentriert x 465, Breite ≤ 800
function panel(t,a,b,h=440,y=975){const o=env(t,a,b,0.25,0.25);return o>0?`<rect x="65" y="${y}" width="800" height="${h}" rx="30" fill="#05070c" opacity="${0.94*o}" stroke="#2a3444" stroke-width="${4*o}"/>`:''}
function minifig(x,y,col,sc=1){return `<g transform="translate(${x},${y}) scale(${sc})" stroke="${col}" stroke-width="5" stroke-linecap="round" fill="none"><circle cx="0" cy="-30" r="10" fill="${col}"/><line x1="0" y1="-20" x2="0" y2="8"/><line x1="0" y1="8" x2="-9" y2="26"/><line x1="0" y1="8" x2="9" y2="26"/><line x1="-11" y1="-8" x2="11" y2="-8"/></g>`}
function cardsW(t,y,items,o=1,mode={}){if(o<=0)return'';const w=385,g=30,x0=465-(2*w+g)/2;let s=`<g opacity="${o}">`;
 items.forEach((v,i)=>{const x=x0+i*(w+g);const hl=mode.hl===i,win=mode.win===i,dim=mode.win!=null&&!win;const col=win?GREEN:(hl?YEL:'#2a3444');const sz=Math.min(58,Math.floor(300/(v[0].length*0.64)));
  s+=`<g transform="translate(${x+w/2},${y}) scale(${hl?1.04:1})" opacity="${dim?0.35:1}"><rect x="${-w/2}" y="-95" width="${w}" height="190" rx="26" fill="${win?'#0f2a17':'#0b0f16'}" stroke="${col}" stroke-width="${hl||win?9:5}"/><circle cx="${-w/2+46}" cy="-50" r="28" fill="${col}"/>`+txt(-w/2+46,-39,'AB'[i],32,(hl||win)?'#05070c':WHITE,900)+txt(20,24,v[0],sz,WHITE,900)+txt(0,72,v[1],26,'#cfd6e6',900)+(win?txt(w/2-34,-50,'✓',50,GREEN,900):'')+(mode.badge&&mode.badge[i]?tag(0,-118,mode.badge[i][0],mode.badge[i][1],'#05070c',24):'')+'</g>';});
 return s+'</g>';}
// 100 Kästchen 20×5; groups=[[n,col,delay]], Rest grau
function grid100(t,a,y0,groups,o=1){if(o<=0)return'';let s=`<g opacity="${o}">`;let idx=0;const cols=[];groups.forEach(([n,c,d])=>{for(let k=0;k<n;k++)cols.push([c,d,k])});
 for(let i=0;i<100;i++){const c=i%20,r=Math.floor(i/20);const x=85+c*39.5,y=y0+r*40;let fill='#1a2030';const g=cols[i];
  if(g){const q=cl((t-a-g[1]-g[2]*0.025)/0.15);if(q>0)fill=g[0];s+=`<rect x="${x}" y="${y}" width="33" height="33" rx="6" fill="#1a2030"/>`;if(q>0)s+=`<rect x="${x+16.5*(1-q)}" y="${y+16.5*(1-q)}" width="${33*q}" height="${33*q}" rx="6" fill="${fill}"/>`;continue;}
  s+=`<rect x="${x}" y="${y}" width="33" height="33" rx="6" fill="${fill}"/>`;}
 return s+'</g>';}
function bars(t,a,y0,items,o=1,maxw=560){if(o<=0)return'';let s=`<g opacity="${o}">`;
 items.forEach(([lab,v,c,d],i)=>{const q=eo(cl((t-a-d)/0.9));const y=y0+i*120;
  s+=`<g opacity="${cl(q*2)}">`+txt(95,y,lab,30,WHITE,900,1,'start')+`<rect x="95" y="${y+16}" width="${maxw}" height="52" rx="12" fill="#1a2030"/><rect x="95" y="${y+16}" width="${maxw*v*q}" height="52" rx="12" fill="${c}"/>`+txt(95+maxw*v*q+14,y+56,Math.round(v*100*q)+' %',36,WHITE,900,1,'start')+'</g>';});
 return s+'</g>';}
function countUp(t,a,d,n){return Math.round(n*eo(cl((t-a)/d)))}
function meter(x,y,h,v,col,lab){return `<rect x="${x-34}" y="${y-h}" width="68" height="${h}" rx="14" fill="#1a2030"/><rect x="${x-34}" y="${y-h*v}" width="68" height="${h*v}" rx="14" fill="${col}"/>`+txt(x,y+44,lab,26,WHITE,900)}
