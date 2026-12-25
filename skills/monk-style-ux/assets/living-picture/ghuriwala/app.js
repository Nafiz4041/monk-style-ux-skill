(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), seg = (v, a, b) => clamp((v - a) / (b - a)), ease = t => t * t * (3 - 2 * t), lerp = (a, b, t) => a + (b - a) * t, sm = (v, a, b) => ease(seg(v, a, b));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, tk = n => 'Tk ' + n.toLocaleString('en-US');

/* ================= the shop: works with or without the pictures ================= */
const C = { red: ['Crimson', '#b8222c'], ink: ['Indigo', '#2b3c9c'], leaf: ['Leaf', '#1d7f4c'], sun: ['Marigold', '#e98f12'], pink: ['Rani pink', '#e3148a'], sky: ['Sky', '#1f8fc9'], rice: ['Rice white', '#fbf1dc'] };
/* names used by the kite sellers of Old Dhaka; the drawing on each is ours */
const ART = { chand: ['Chand', 'the moon'], tara: ['Chand Tara', 'moon and star'], chokh: ['Chokhdar', 'the one with eyes'], mala: ['Maladar', 'the one with a garland'], alpona: ['Alpona', 'moon and water lily, drawn like rice paste on a floor'] };
const GOODS = [
  { id: 'chand', name: 'Chand', text: 'The fighter. One sheet, one moon, a small stiff tail. It turns the way you think it.', price: 320, box: [36, 28, 464, 459], art: true, col: ['red', 'ink', 'leaf', 'pink'], opt: ['Size', ['55 cm', '80 cm'], [0, 140]] },
  { id: 'latai', name: 'Latai', text: 'A turned wooden reel, already wound. It spins in your palm when the wind takes the kite.', price: 480, box: [537, 28, 461, 459], col: ['red', 'sun', 'ink', 'leaf'], opt: ['Line on it', ['300 m', '600 m', '1,000 m'], [0, 180, 360]] },
  { id: 'suta', name: 'Suta', text: 'Plain cotton line on cones. No glass on it, ever. Glass line cuts hands and birds.', price: 260, box: [1034, 28, 466, 459], col: ['red', 'sun', 'ink', 'pink'], opt: ['Cones', ['Three', 'Six'], [0, 230]] },
  { id: 'nijer', name: 'Nijer haate', text: 'With your own hands: split bamboo, folded paper, a pot of paste and a brush.', price: 550, box: [36, 522, 464, 486], col: ['red', 'ink', 'leaf', 'sun'], opt: ['Makes', ['Four kites', 'Eight kites'], [0, 400]] },
  { id: 'fanush', name: 'Fanush', text: 'A paper lantern for the roof table once the sun is down. Stand it, light it, talk late.', price: 180, box: [537, 522, 461, 486], col: ['rice', 'sun', 'pink', 'sky'], opt: ['How many', ['Single', 'Set of 5'], [0, 640]] },
  { id: 'lejwala', name: 'Lejwala', text: 'The one with a long tail. It lifts in a light breeze and stays where you put it. Start here.', price: 380, box: [1034, 522, 466, 486], col: ['red', 'pink', 'sky', 'leaf'], opt: ['Tail', ['2 m', '4 m'], [0, 60]] }];
const dye = Object.fromEntries(GOODS.map(g => [g.id, g.col[0]])), size1 = Object.fromEntries(GOODS.map(g => [g.id, 0])); let art = 'chand', pick = 0, dirty = true, paint = () => { }, thumb = () => null, play = () => { }; const bag = [];
const cost = (g, o) => g.price + g.opt[2][o], from = g => tk(g.price);
const shelf = $('#shelf'); GOODS.forEach((g, i) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<span class="tag"><b>${g.name}</b><strong>${from(g)}</strong></span>`; b.onclick = () => { choose(i); play('knock'); }; b.onpointerenter = () => { hover = i; dirty = true; }; b.onpointerleave = () => { hover = -1; dirty = true; }; shelf.append(b); });
let hover = -1;
const pickers = (box, name, list, now, html, set) => box.replaceChildren(...list.map(k => { const l = document.createElement('label'); l.innerHTML = `<input type="radio" name="${name}" value="${k}"${k === now ? ' checked' : ''}>${html(k)}`; l.firstChild.onchange = () => { set(k); dirty = true; play('paper'); }; return l; }));
function choose(i, quiet) {
  pick = i; dirty = true; const g = GOODS[i], say = t => { $('#said').textContent = t; }, money = () => { $('#price').textContent = tk(cost(g, size1[g.id])); };
  $('#pname').textContent = g.name; $('#ptext').textContent = g.text; money(); $$('#shelf button').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  $('#part').hidden = !g.art; if (g.art) pickers($('#part div'), 'art', Object.keys(ART), art, k => `<span class="art" data-art="${k}"></span><em>${ART[k][0]}</em>`, k => { art = k; paint(); say(`${ART[k][0]}, ${ART[k][1]}. It is on the kite you are flying too.`); });
  pickers($('#pcol div'), 'col', g.col, dye[g.id], k => `<span class="dot" style="--c:${C[k][1]}"></span><em class="vh">${C[k][0]}</em>`, k => { dye[g.id] = k; $('#cname').textContent = C[k][0]; if (g.art) { paint(); say(`The kite you are flying is ${C[k][0].toLowerCase()} now.`); } }); $('#cname').textContent = C[dye[g.id]][0];
  $('#oname').textContent = g.opt[0]; pickers($('#popt div'), 'opt', g.opt[1].map((_, k) => k), size1[g.id], k => `<span class="pill">${g.opt[1][k]}</span>`, k => { size1[g.id] = k; money(); });
  if (g.art) paint(true); if (!quiet) say('');
}
choose(0, true);
const dlg = $('#bag');
let door = ''; $$('[data-door]').forEach(b => b.onclick = () => { door = door === b.dataset.door ? '' : b.dataset.door; $$('[data-door]').forEach(e => { const on = e.dataset.door === door; e.setAttribute('aria-pressed', on); e.textContent = on ? 'We will hold it here' : 'Collect my order here'; }); showBag(); play('paper'); });
function showBag() {
  const POST = door ? 0 : 80; $('#how').textContent = door ? `Collect from ${door}` : 'Post, flat in a stiff box';
  const n = bag.reduce((a, b) => a + b.n, 0), sub = bag.reduce((a, b) => a + b.n * cost(b.g, b.o), 0); $('#count').textContent = n; $('#bagn').textContent = n ? `${n} ${n > 1 ? 'things' : 'thing'}` : ''; dlg.classList.toggle('empty', !n);
  $('#sub').textContent = tk(sub); $('#post').textContent = POST ? tk(POST) : 'Free'; $('#total').textContent = tk(sub + POST); $('#paytotal').textContent = tk(sub + POST);
  $('#items').replaceChildren(...bag.map(b => { const l = document.createElement('li'), what = [b.a && b.a !== 'chand' ? ART[b.a][0] : '', C[b.c][0], b.g.opt[1][b.o].replace(' ', '\u00a0')].filter(Boolean).join(', '); l.innerHTML = `<span class="pic"></span><div><h3>${b.g.name}<strong>${tk(b.n * cost(b.g, b.o))}</strong></h3><p>${what}</p><div class="end"><div class="step"><button type="button" aria-label="One ${b.g.name} fewer">−</button><output>${b.n}</output><button type="button" aria-label="One ${b.g.name} more">+</button></div><button type="button" class="rm" aria-label="Remove ${b.g.name}">Remove</button></div></div>`;
    const t = thumb(b.g, b.c, b.a); if (t) l.querySelector('.pic').append(t); const [m, p, x] = l.querySelectorAll('button'); m.onclick = () => { --b.n || bag.splice(bag.indexOf(b), 1); showBag(); }; p.onclick = () => { b.n++; showBag(); }; x.onclick = () => { bag.splice(bag.indexOf(b), 1); showBag(); play('paper'); }; return l; }));
  const kite = bag.some(b => b.g.id === 'chand' || b.g.id === 'lejwala'), line = bag.some(b => b.g.id === 'suta' || b.g.id === 'latai'); $('#also').hidden = !kite || line;
}
const put = (g, c, o, a) => { const e = bag.find(b => b.g === g && b.c === c && b.o === o && b.a === a); e ? e.n++ : bag.push({ g, c, o, a, n: 1 }); showBag(); $('#paid').textContent = ''; play('bag'); };
$('#add').onclick = () => { const g = GOODS[pick]; put(g, dye[g.id], size1[g.id], g.art ? art : ''); $('#said').textContent = `${g.name} is in the bag.`; };
$('#also button').onclick = () => put(GOODS[2], dye.suta, 0, ''); $('#look').onclick = () => { dlg.close(); $('#bar nav a[href="#shop"]').click(); };
$('#bagbtn').onclick = () => { showBag(); dlg.showModal(); }; dlg.onclick = e => { if (e.target === dlg) dlg.close(); }; $('#bagx').onclick = () => dlg.close(); $('#pay').onclick = () => { $('#paid').textContent = 'This is a concept piece, so nothing was charged or sent. Thank you for looking.'; }; showBag();
const menu = $('#menu'); $('#menubtn').onclick = () => menu.showModal(); $('#shut').onclick = () => menu.close(); menu.addEventListener('click', e => { if (e.target === menu || e.target.closest('a')) menu.close(); });
let n = 2; const people = () => { $('#n').textContent = n; $('[data-q="-1"]').disabled = n < 2; $('[data-q="1"]').disabled = n > 7; }; $$('[data-q]').forEach(b => b.onclick = () => { n = clamp(n + +b.dataset.q, 1, 8); people(); }); people();
$('#book form').onsubmit = e => { e.preventDefault(); const w = $('#who'), bad = !w.value.trim(); w.setAttribute('aria-invalid', bad); $('#err').textContent = bad ? 'We need a name for the list at the stairs.' : ''; if (bad) return w.focus(); $('#ok').textContent = `Held for ${w.value.trim()}: ${n} on the ${$('[name=roof]:checked').value} roof. This is a concept piece, so nothing was sent.`; $('#hold').disabled = true; };

/* ================= the camera's day, in window-heights of scroll ================= */
const RUN = 19.5, STOP = [13.5, 14.6, 15.7, 16.8, 17.9], VEIL = 3.32, DIVE = [4.85, 5.6], OUT = [6.75, 7.85], BACK = [9.3, 10.35], GO = [11.35, 12.35], DUSK = [18.45, 19.3], END = 20.7;
const back = $('#back'), front = $('#front'), O = { premultipliedAlpha: true, antialias: true }, A = back.getContext('webgl2', { ...O, alpha: false, stencil: true }), G = front.getContext('webgl2', { ...O, alpha: true });
root.style.setProperty('--run', RUN);
$$('#shelf button').forEach((b, i) => { const [x, y, w, h] = GOODS[i].box; b.style.cssText = `left:${x / 15.36}%;top:${y / 10.24}%;width:${w / 15.36}%;height:${h / 10.24}%`; });
if (!A || !G || calm) { root.classList.remove('live'); $('#still').hidden = true; return; } root.classList.add('live');

const VS = `attribute vec2 a;uniform vec2 R,P,Z;uniform vec4 UV;uniform mat3 M;uniform float K,B,T,AN,DP;varying vec2 t,q;varying float l;
void main(){ if(K<.5){ t=a; vec2 p=(a-.5)*2.; float z=B*p.x*p.x*.42+.022*sin(p.x*5.+p.y*4.-T*9.)*abs(p.x)*B+.08*B*max(0.,p.y)*p.y; vec3 v=M*vec3(p,z),n=M*normalize(vec3(-.84*B*p.x,-.2*B*max(0.,p.y),1.)); float s=3.4/(3.4+v.z); q=P+v.xy*Z*.5*s; l=dot(n,normalize(vec3(.42,-.30,.86))); }
 else { t=UV.xy+a*UV.zw; vec2 p=a-.5; float c=cos(AN),s=sin(AN); q=P+Z*.5+vec2(c*p.x-s*p.y,s*p.x+c*p.y)*Z; q.y+=DP*pow(max(0.,(a.y-.62)/.38),1.5); l=1.; } gl_Position=vec4(q.x/R.x*2.-1.,1.-q.y/R.y*2.,0.,1.);}`;
const FS = `precision highp float;uniform sampler2D S,S2;uniform float K,T,MK,O,G,LD,N,HS;uniform vec2 R,LT;uniform vec3 C,FC,MU;uniform vec4 HB,EF;uniform vec4 D1,D2,D3,D4,D5,D6;uniform vec3 S0,S1a,S2a;varying vec2 t,q;varying float l;
float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
vec3 dye(vec3 c,vec4 d){ if(d.a<.5)return c; float m=smoothstep(.10,.18,c.r)*(1.-smoothstep(.24,.36,c.g/max(c.r,.01)))*(1.-smoothstep(.36,.5,c.b/max(c.r,.01))); float v=c.r; return mix(c,d.rgb*v*1.26+pow(v,6.)*.10,m); }
vec3 sky(float w,float x){ vec3 c=mix(S0,S1a,smoothstep(0.,.85,w)); c=mix(c,S2a,smoothstep(.8,3.8,w)); return c+vec3(.20,.10,.0)*G*exp(-pow((1.02-x)*1.5,2.)-pow(max(0.,w-.12)*2.4,2.)); }
void main(){ vec4 c;
 if(K<.5){ c=texture2D(S,t,LD); if(c.a<.004)discard; vec3 k=dye(c.rgb/c.a,D1); float f=clamp(l,0.,1.); vec3 lit=k*(.52+.56*f); lit+=k*k*vec3(1.15,.95,.7)*(1.-f)*G*.9; k=mix(lit*MU,FC,MK); float w=EF.y>0.?smoothstep(EF.x-.09,EF.x+.09,t.y+(c.r/c.a-.6)*.16):1.; gl_FragColor=vec4(k*c.a,c.a)*O*w; }
 else if(K<1.5){ c=texture2D(S,t,LD); float e=EF.y>0.?smoothstep(EF.x,EF.y,t.y):1.; c.rgb=mix(c.rgb*MU,FC*c.a,MK); gl_FragColor=c*O*e; }
 else if(K<2.5){ c=mix(texture2D(S,t),texture2D(S2,t),N); float d=smoothstep(.99,.70,t.y); c.rgb=mix(c.rgb,FC,MK*d); c.rgb*=1.+G*(1.-.55*c.rgb); float e=smoothstep(EF.x,EF.y,t.y); gl_FragColor=vec4(c.rgb,1.)*e*O; }
 else if(K<3.5){ float a=texture2D(S,t,LD).a; gl_FragColor=vec4(C,1.)*a*O; }
 else if(K<4.5){ c=texture2D(S,t); vec3 k=dye(c.rgb,D1); vec2 b=min(t,1.-t); float m=MK>0.?smoothstep(0.,MK,b.x)*smoothstep(0.,MK,b.y):1.; vec2 d=(q-LT)/R.y; float g=exp(-dot(d,d)*(1.7+G)); k=mix(k,k*(.36+.74*g)+k*k*g*.16,N)*MU; gl_FragColor=vec4(k,1.)*m*O; }
 else if(K<5.5){ c=texture2D(S,t); vec2 p=t*vec2(1536.,1024.); vec3 k=c.rgb; if(p.y<505.){ if(p.x<518.)k=dye(k,D1); else if(p.x<1016.)k=dye(k,D2); else k=dye(k,D3); } else if(p.x<518.)k=dye(k,D4); else if(p.x<1016.){ if(D5.a>.5){ float m=smoothstep(.24,.44,k.g)*smoothstep(552.,572.,p.y)*(1.-smoothstep(866.,884.,p.y))*smoothstep(606.,616.,p.x)*(1.-smoothstep(922.,932.,p.x)); k=mix(k,k*mix(vec3(1.),D5.rgb*1.5,.82),m); } } else k=dye(k,D6); vec2 b=smoothstep(vec2(0.),vec2(26.),p-HB.xy)*smoothstep(vec2(0.),vec2(26.),HB.xy+HB.zw-p); float in_=b.x*b.y; k*=mix(1.,mix(.86,1.05,in_),HS); gl_FragColor=vec4(k,1.)*O; }
 else if(K<6.5){ vec2 p=t*vec2(1536.,1024.); float up=smoothstep(186.,20.,p.y)*step(540.,p.x); float ta=smoothstep(180.,350.,p.y)*(1.-smoothstep(356.,366.,p.y))*(step(p.x,531.)*step(440.,p.x)+step(1409.,p.x)); p.x+=up*sin(T*3.1+floor(p.x/170.)*2.)*5.+ta*sin(T*2.6+p.y*.03+p.x*.004)*9.; c=texture2D(S,p/vec2(1536.,1024.)); gl_FragColor=vec4(c.rgb*MU,c.a)*O; }
 else if(K<7.5){ vec2 d=(t-.5)*2.; float a=pow(max(0.,1.-dot(d,d)),1.6); gl_FragColor=vec4(C*a*O,a*O*MK); }
 else if(K<8.5){ float w=N+(1.-q.y/R.y); vec3 k=sky(w,q.x/R.x)+(h(q)-.5)/200.; gl_FragColor=vec4(k,1.); }
 else gl_FragColor=vec4(C,1.)*O; }`;
/* the map: Dhaka as NASA saw it in December 2026, on heights NASA measured; rivers and roads cut sharp from OpenStreetMap; the roofs of the climb scene give the detail a satellite cannot. One unit is a kilometre */
const WK = 24.45, HK = WK * 2611 / 2048, NEAR = .25, FAR = 90, TALL = .16;
const HEAD = `#version 300 es
precision highp float;uniform vec3 E,X,U,F;uniform vec4 V;uniform vec2 R;
vec4 pro(vec3 w,out float z){ vec3 v=w-E; z=dot(v,F); return vec4((V.x/R.x*2.-1.)*z+2.*V.z*dot(v,X)/R.x,(1.-V.y/R.y*2.)*z+2.*V.z*dot(v,U)/R.y,${((FAR + NEAR) / (FAR - NEAR)).toFixed(6)}*z-${(2 * FAR * NEAR / (FAR - NEAR)).toFixed(6)},z); }`;
const MV = HEAD + `
in vec2 a;out vec3 w;out float z;uniform sampler2D LA; void main(){ vec2 g=clamp(a,vec2(0.),vec2(1.)); float e=smoothstep(0.,.02,min(min(a.x,1.-a.x),min(a.y,1.-a.y))); w=vec3(a*vec2(${WK},${HK.toFixed(4)}),textureLod(LA,vec2(g.x,1.-g.y),0.).r*${TALL}*e); gl_Position=pro(w,z); }`;
const MF = `#version 300 es
precision highp float;uniform sampler2D Q,S,L,RE,LA,TC,TF;uniform vec3 HZ,E;uniform float T,NT,FO;in vec3 w;in float z;out vec4 o;
float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
vec3 soft(sampler2D Q,vec2 p,float l){ vec2 z=vec2(textureSize(Q,int(l))),q=p*z-.5,i=floor(q),f=q-i,f2=f*f,f3=f2*f; vec2 a=(1.-f)*(1.-f)*(1.-f)/6.,b=(4.-6.*f2+3.*f3)/6.,c=(1.+3.*f+3.*f2-3.*f3)/6.,d=f3/6.,s0=a+b,s1=c+d,o0=(i-.5+b/s0)/z,o1=(i+1.5+d/s1)/z; return mix(mix(textureLod(Q,o1,l).rgb,textureLod(Q,vec2(o0.x,o1.y),l).rgb,s0.x),mix(textureLod(Q,vec2(o1.x,o0.y),l).rgb,textureLod(Q,o0,l).rgb,s0.x),s0.y); }
vec2 uv(vec2 p){ return clamp(vec2(p.x/${WK},1.-p.y/${HK.toFixed(4)}),.001,.999); }
float km(sampler2D q,vec2 p){ return (soft(q,uv(p),0.).r-.5)*.2863; } float kq(sampler2D q,vec2 p){ return (texture(q,uv(p)).r-.5)*.2863; }
/* one photograph laid again and again, never twice the same way, so the eye finds no repeat */
vec3 lay(sampler2D t,vec2 p,float s){ vec2 u=vec2(p.x,-p.y*1.5)/s,x=dFdx(u),y=dFdy(u); float k=n(p*.9/s)*7.,f=fract(k),i=floor(k); vec2 a=vec2(h(vec2(i,3.)),h(vec2(i,7.))),b=vec2(h(vec2(i+1.,3.)),h(vec2(i+1.,7.))); vec3 A=textureGrad(t,u+a,x,y).rgb,B=textureGrad(t,u+b,x,y).rgb; return mix(A,B,smoothstep(.25,.75,f-.15*dot(A-B,vec3(1.)))); }
void main(){ vec2 p=w.xy; float px=max(length(dFdx(p)),length(dFdy(p))),e=max(px*.8,.0025);
 float wa=km(Q,p),ro=km(S,p),la=km(L,p); vec3 ld=soft(LA,uv(p),0.),real=soft(RE,uv(p),0.),calm=soft(RE,uv(p),1.); real=mix(mix(real,calm,.72),real,smoothstep(.006,.022,px)); float sun=ld.b*2.,ur=smoothstep(.25,.75,ld.g);
 /* what is there, and how green it is, comes from the satellite. The photographs only add grain at the same brightness */
 float far=smoothstep(.006,.016,px),amp=1.-smoothstep(.012,.040,px); vec3 city=lay(TC,p,.62),wild=lay(TF,p,.9); if(far>.0){ city=mix(city,lay(TC,p+3.,1.5),far); wild=mix(wild,lay(TF,p+3.,2.2),far); } float lc=dot(city,vec3(.3,.6,.1)),lw=dot(wild,vec3(.3,.6,.1));
 vec3 land=real*mix(1.,mix(clamp(lw/.35,.35,1.6),clamp(lc/.44,.25,1.75),ur),amp); land+=(city-lc)*.75*ur*amp+(wild-lw)*.35*(1.-ur)*amp;
 land*=mix(vec3(.66,.72,.86),vec3(1.40,1.32,1.18),clamp(sun*.95-.22,0.,1.35));
 land=mix(land,vec3(.66,.63,.58),(1.-smoothstep(-e,e,la+.004))*.26*amp); land=mix(land,vec3(.74,.70,.64),(1.-smoothstep(-e,e,ro+.004))*.46);
 vec3 V=normalize(E-w); float fr=pow(1.-max(V.z,0.),3.); vec2 q=p*vec2(30.,52.)+vec2(T*.45,-T*.3); vec2 gr=vec2(n(q)-n(q+vec2(.6,0.)),n(q)-n(q+vec2(0.,.6)))*(1.-smoothstep(.0015,.008,px)); vec3 N=normalize(vec3(gr*.34,1.)); vec3 Hh=normalize(V+normalize(vec3(-.62,.50,.42)));
 float deep=smoothstep(.0,-.09,wa); vec3 sea=mix(vec3(.21,.27,.20),vec3(.075,.165,.17),deep); sea=mix(sea,mix(HZ,vec3(.55,.68,.78),.55),clamp(fr*.72+.05,0.,.8)); sea+=vec3(1.,.86,.62)*pow(max(dot(N,Hh),0.),60.)*.45; sea*=1.+(n(p*vec2(9.,14.)+T*.05)-.5)*.10; sea=mix(sea,real*1.15,.30);
 float dry=smoothstep(-e,e,wa); vec3 k=mix(sea,mix(land,real*1.12,(1.-smoothstep(.002,.012+px*.5,wa))*.4),dry);
 k*=1.-.13*smoothstep(.56,.74,n(p*.20+vec2(T*.03,T*.012))*.7+n(p*.55+vec2(T*.03,T*.012))*.3);
 vec3 nk=k*vec3(.13,.18,.38)+vec3(.004,.008,.03); nk+=vec3(1.,.55,.20)*dry*(exp(-max(ro,0.)*60.)*.50+exp(-max(la,0.)*80.)*.24+ur*smoothstep(.50,.72,lc)*step(.55,n(p*90.))*.42); k=mix(k,nk,NT);
 vec2 g=vec2(p.x/${WK},p.y/${HK.toFixed(4)}); vec2 bd=smoothstep(vec2(.0),vec2(.13),g)*smoothstep(vec2(.0),vec2(.13),1.-g); float f=max(1.-exp(-pow(max(z-FO*.55,0.)/(FO*2.0),1.6)),1.-bd.x*bd.y); k=mix(k,HZ,f); k+=(h(gl_FragCoord.xy)-.5)/220.; o=vec4(k,1.); }`;
const LV = 'attribute vec3 a;uniform vec2 R;varying float o;void main(){o=a.z;gl_Position=vec4(a.x/R.x*2.-1.,1.-a.y/R.y*2.,0.,1.);}', LF = 'precision mediump float;varying float o;uniform vec3 C;void main(){gl_FragColor=vec4(C,1.)*o;}';
const RV = 'attribute vec3 a,b;uniform vec2 R;varying vec3 v;varying float o;void main(){o=a.z;v=b;gl_Position=vec4(a.x/R.x*2.-1.,1.-a.y/R.y*2.,0.,1.);}', RF = `precision highp float;varying vec3 v;varying float o;uniform vec3 C;uniform float X;
float h(float n){return fract(sin(n*91.7)*4375.5);}
void main(){ float w=v.z*X,c=v.x,z=sqrt(max(0.,1.-c*c)),tw=smoothstep(2.2,4.6,w); float p=v.y/(v.z*1.05)+c*.62,s=abs(fract(p)-.5)*2.,g=smoothstep(.50,1.,s); float up=clamp(.5-c*.42,0.,1.);
 vec3 k=C*mix(1.,.50+.62*z,.55+.45*tw)*(1.-.58*g*tw); k+=(C*.55+.16)*up*z*(1.-g*tw)*.34*tw; k*=1.+(h(floor(p)+floor(c*3.)*7.)-.5)*.20*tw;
 float e=1.-smoothstep(max(0.,1.-2.2/max(w,1.)),1.,abs(c)+g*.10*tw); gl_FragColor=vec4(k,1.)*o*e; }`;
const prog = (g, v, f) => { const p = g.createProgram(); for (const [k, s] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]]) { const o = g.createShader(k); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(o)); g.attachShader(p, o); } g.linkProgram(p); const u = {}; for (let i = 0; i < g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i++) { const m = g.getActiveUniform(p, i).name; u[m] = g.getUniformLocation(p, m); } return { p, u, a: g.getAttribLocation(p, 'a') }; };
const Q = 28, pts = [], idx = []; for (let y = 0; y <= Q; y++) for (let x = 0; x <= Q; x++) pts.push(x / Q, y / Q); for (let y = 0; y < Q; y++) for (let x = 0; x < Q; x++) { const i = y * (Q + 1) + x; idx.push(i, i + 1, i + Q + 1, i + 1, i + Q + 2, i + Q + 1); }
const I3 = [1, 0, 0, 0, 1, 0, 0, 0, 1], hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
/* a small painter for each canvas */
function painter(g) {
  const m = prog(g, VS, FS), ln = prog(g, LV, LF), rp = prog(g, RV, RF), rb = g.getAttribLocation(rp.p, 'b'), pb = g.createBuffer(), ib = g.createBuffer(), sb = g.createBuffer(), tx = {}; g.bindBuffer(g.ARRAY_BUFFER, pb); g.bufferData(g.ARRAY_BUFFER, new Float32Array(pts), g.STATIC_DRAW); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, ib); g.bufferData(g.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), g.STATIC_DRAW); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
  const an = g.getExtension('EXT_texture_filter_anisotropic'); const D = { P: [0, 0], Z: [1, 1], UV: [0, 0, 1, 1], M: I3, B: 0, AN: 0, DP: 0, MK: 0, O: 1, G: 0, LD: 0, N: 0, HS: 0, LT: [0, 0], C: [0, 0, 0], FC: [1, 1, 1], MU: [1, 1, 1], HB: [0, 0, 1, 1], EF: [0, 0, 0, 0], D1: [0, 0, 0, 0], D2: [0, 0, 0, 0], D3: [0, 0, 0, 0], D4: [0, 0, 0, 0], D5: [0, 0, 0, 0], D6: [0, 0, 0, 0], S0: [0, 0, 0], S1a: [0, 0, 0], S2a: [0, 0, 0] };
  const use = () => { g.useProgram(m.p); g.bindBuffer(g.ARRAY_BUFFER, pb); g.enableVertexAttribArray(m.a); g.vertexAttribPointer(m.a, 2, g.FLOAT, false, 0, 0); };
  return { g, tx, ready: k => !!tx[k],
    load(k, im) { const t = g.createTexture(); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, t); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); if (an) g.texParameterf(g.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8); tx[k] = t; },
    begin(W, H, T) { g.viewport(0, 0, g.canvas.width, g.canvas.height); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); use(); g.uniform2f(m.u.R, W, H); g.uniform1f(m.u.T, T); g.uniform1i(m.u.S, 0); g.uniform1i(m.u.S2, 1); this.W = W; this.H = H; },
    put(K, k, o) { if (k && !tx[k]) return; if (k) { g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, tx[k]); } if (o.two) { if (!tx[o.two]) return; g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, tx[o.two]); } g.uniform1f(m.u.K, K); for (const i in D) { const v = o[i] ?? D[i], w = m.u[i]; if (!w) continue; if (i === 'M') g.uniformMatrix3fv(w, false, v); else if (typeof v === 'number') g.uniform1f(w, v); else g['uniform' + v.length + 'fv'](w, v); } g.drawElements(g.TRIANGLES, idx.length, g.UNSIGNED_SHORT, 0); },
    city(o) {
      if (!this.rl) { const p = this.rl = prog(g, MV, MF), n = 240, m = 306, v = new Float32Array((n + 1) * (m + 1) * 2), x = new Uint32Array(n * m * 6); let i = 0; for (let y = 0; y <= m; y++) for (let k = 0; k <= n; k++) { v[i++] = k ? k === n ? 3 : (k - 1) / (n - 2) : -2; v[i++] = y ? y === m ? 3 : (y - 1) / (m - 2) : -2; } i = 0; for (let y = 0; y < m; y++) for (let k = 0; k < n; k++) { const q = y * (n + 1) + k; x[i++] = q; x[i++] = q + 1; x[i++] = q + n + 1; x[i++] = q + 1; x[i++] = q + n + 2; x[i++] = q + n + 1; }
        p.n = x.length; p.vb = g.createBuffer(); p.ib = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, p.vb); g.bufferData(g.ARRAY_BUFFER, v, g.STATIC_DRAW); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, p.ib); g.bufferData(g.ELEMENT_ARRAY_BUFFER, x, g.STATIC_DRAW);
        for (const k of ['tcity', 'tfield']) { g.bindTexture(g.TEXTURE_2D, tx[k]); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.REPEAT); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.REPEAT); } }
      const p = this.rl, u = p.u; g.disable(g.BLEND); g.enable(g.DEPTH_TEST); g.clearDepth(1); g.clear(g.DEPTH_BUFFER_BIT); g.useProgram(p.p);
      for (const a of ['E', 'X', 'U', 'F', 'HZ']) g.uniform3fv(u[a], o[a]); g.uniform4fv(u.V, o.V); g.uniform2f(u.R, this.W, this.H); for (const a of ['T', 'NT', 'FO']) g.uniform1f(u[a], o[a]);
      [['Q', 'water'], ['S', 'road'], ['L', 'lane'], ['RE', 'real'], ['LA', 'land'], ['TC', 'tcity'], ['TF', 'tfield']].forEach(([a, b], i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, tx[b]); g.uniform1i(u[a], i); });
      g.bindBuffer(g.ARRAY_BUFFER, p.vb); g.enableVertexAttribArray(p.a); g.vertexAttribPointer(p.a, 2, g.FLOAT, false, 0, 0); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, p.ib); g.drawElements(g.TRIANGLES, p.n, g.UNSIGNED_INT, 0);
      g.disable(g.DEPTH_TEST); g.enable(g.BLEND); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, ib); use();
    },
    line(L, w, c) { g.useProgram(ln.p); g.bindBuffer(g.ARRAY_BUFFER, sb); const v = []; L.forEach(([x, y, o, k = 1], i) => { const [a, b] = L[Math.max(0, i - 1)], [e, f] = L[Math.min(L.length - 1, i + 1)], l = Math.hypot(e - a, f - b) || 1, nx = -(f - b) / l * w * k / 2, ny = (e - a) / l * w * k / 2; v.push(x + nx, y + ny, o, x - nx, y - ny, o); }); g.bufferData(g.ARRAY_BUFFER, new Float32Array(v), g.DYNAMIC_DRAW); g.enableVertexAttribArray(ln.a); g.vertexAttribPointer(ln.a, 3, g.FLOAT, false, 0, 0); g.uniform2f(ln.u.R, this.W, this.H); g.uniform3fv(ln.u.C, c); g.drawArrays(g.TRIANGLE_STRIP, 0, L.length * 2); use(); },
    /* draw the map once, unseen and tiny, so the first visitor to reach it does not wait for its shader and mesh */
    warm() { const f = g.createFramebuffer(), c = g.createTexture(), d = g.createRenderbuffer(), n = 16; g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, c); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, n, n, 0, g.RGBA, g.UNSIGNED_BYTE, null); g.bindRenderbuffer(g.RENDERBUFFER, d); g.renderbufferStorage(g.RENDERBUFFER, g.DEPTH_COMPONENT16, n, n); g.bindFramebuffer(g.FRAMEBUFFER, f); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, c, 0); g.framebufferRenderbuffer(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.RENDERBUFFER, d);
      const W = this.W, H = this.H; this.W = this.H = n; g.viewport(0, 0, n, n); cam = { cx: 8, cy: 8, f: 16 }; this.city({ ...look(WK / 2, HK / 2, 14, .86, 0), T: 0, NT: 0, FO: 14, HZ: [0, 0, 0] }); g.bindFramebuffer(g.FRAMEBUFFER, null); g.deleteFramebuffer(f); g.deleteTexture(c); g.deleteRenderbuffer(d); this.W = W; this.H = H; dirty = true; },
    /* points: x, y, opacity, width in px. The twist is counted along the rope, so it never swims */
    rope(L, c, d = 0) { if (L.length < 2) return d; g.useProgram(rp.p); g.bindBuffer(g.ARRAY_BUFFER, sb); const v = []; L.forEach(([x, y, o, w], i) => { const [a, b] = L[Math.max(0, i - 1)], [e, f] = L[Math.min(L.length - 1, i + 1)], l = Math.hypot(e - a, f - b) || 1, nx = -(f - b) / l * w / 2, ny = (e - a) / l * w / 2; if (i) d += Math.hypot(x - a, y - b); v.push(x + nx, y + ny, o, 1, d, w, x - nx, y - ny, o, -1, d, w); }); g.bufferData(g.ARRAY_BUFFER, new Float32Array(v), g.DYNAMIC_DRAW); g.enableVertexAttribArray(rp.a); g.vertexAttribPointer(rp.a, 3, g.FLOAT, false, 24, 0); g.enableVertexAttribArray(rb); g.vertexAttribPointer(rb, 3, g.FLOAT, false, 24, 12); g.uniform2f(rp.u.R, this.W, this.H); g.uniform3fv(rp.u.C, c); g.uniform1f(rp.u.X, g.canvas.width / this.W); g.drawArrays(g.TRIANGLE_STRIP, 0, L.length * 2); if (rb !== m.a) g.disableVertexAttribArray(rb); use(); return d; } };
}
const bk = painter(A), fr = painter(G);
const MAPS = ['water', 'road', 'lane', 'real', 'land', 'tcity', 'tfield'];
const LOAD = [['roof', bk], ['girl', fr], ['kite1', fr], ['cloud', bk, fr], ['aerial', bk], ['knot', fr, bk], ['shelf', bk], ['van', bk], ['wheel', bk], ['street', bk], ['water', bk], ['road', bk], ['lane', bk], ['real', bk], ['land', bk], ['tcity', bk], ['tfield', bk], ['night', bk], ['lantern', bk, fr]];
const NEED = { cloud: 1, aerial: 1.5, knot: 5, shelf: 7, van: 10, wheel: 10, street: 10, night: 19.4, lantern: 19.4 };
const IM = {}, RICE = '#fdf4e2', GOLD = '#ffc414', disc = (g, x, y, q, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); }, petal = (g, x, y, a, l, w, c) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(w, -l * .3, w * .8, -l * .75, 0, -l); g.bezierCurveTo(-w * .8, -l * .75, -w, -l * .3, 0, 0); g.fill(); g.restore(); };
const both = f => { f(1); f(-1); }, PAT = {
  chand() { },
  tara(g) { g.fillStyle = GOLD; g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, q = i % 2 ? 30 : 74; g.lineTo(514 + Math.sin(a) * q, 398 - Math.cos(a) * q); } g.fill(); both(m => { disc(g, 514 + m * 250, 560, 15, RICE); disc(g, 514 + m * 205, 612, 15, RICE); disc(g, 514 + m * 158, 662, 15, RICE); disc(g, 514 + m * 108, 710, 15, RICE); disc(g, 514 + m * 56, 754, 15, RICE); }); },
  chokh(g) { both(m => { const x = 514 + m * 262, y = 478; g.save(); g.translate(x, y); g.rotate(m * -.12); g.fillStyle = RICE; g.beginPath(); g.moveTo(-92, 0); g.quadraticCurveTo(0, -84, 92, 0); g.quadraticCurveTo(0, 84, -92, 0); g.fill(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(0, 0, 36, 0, 7); g.fill(); g.globalCompositeOperation = 'source-over'; disc(g, 0, 0, 19, GOLD); g.restore(); for (let i = 0; i < 4; i++) petal(g, x - m * (54 - i * 36), y - 62 - Math.sin((i + .5) / 4 * Math.PI) * 14, m * (-.5 + i * .33), 34, 8, RICE); }); disc(g, 514, 690, 20, GOLD); both(m => disc(g, 514 + m * 52, 676, 12, RICE)); },
  mala(g) { for (let i = 0; i <= 20; i++) { const t = i / 20 * 2 - 1, x = 514 + t * 352, y = 748 - t * t * 262; for (let q = 0; q < 6; q++) disc(g, x + Math.cos(q * 1.047) * 11, y + Math.sin(q * 1.047) * 11, 9, i % 2 ? RICE : GOLD); disc(g, x, y, 6, i % 2 ? GOLD : RICE); } petal(g, 514, 706, Math.PI, 78, 24, RICE); both(m => petal(g, 514, 700, Math.PI + m * .6, 62, 18, GOLD)); both(m => { for (let i = 0; i < 3; i++) petal(g, 514 + m * 96, 210, m * (.3 + i * .5), 46, 12, RICE); }); },
  alpona(g) { g.strokeStyle = RICE; g.lineCap = 'round'; g.lineWidth = 9; [0, .44, .88, 1.30].forEach((a, i) => (i ? both : f => f(1))(m => petal(g, 514, 480, m * a, [150, 138, 118, 92][i], [30, 27, 23, 18][i], RICE))); [.22, .66, 1.1].forEach((a, i) => both(m => petal(g, 514, 478, m * a, [84, 74, 60][i], 11, GOLD)));
    both(m => { g.beginPath(); g.moveTo(514 + m * 30, 640); g.bezierCurveTo(514 + m * 110, 690, 514 + m * 214, 640, 514 + m * 208, 566); g.bezierCurveTo(514 + m * 204, 520, 514 + m * 262, 494, 514 + m * 288, 532); g.bezierCurveTo(514 + m * 300, 562, 514 + m * 262, 578, 514 + m * 252, 552); g.stroke(); for (let i = 0; i < 4; i++) petal(g, 514 + m * (78 + i * 40), 664 - i * i * 4, Math.PI - m * (.5 + i * .25), 40 - i * 3, 11, RICE); petal(g, 514 + m * 318, 500, m * 1.45, 62, 17, RICE); disc(g, 514 + m * 330, 540, 8, GOLD); });
    petal(g, 514, 660, Math.PI, 92, 22, RICE); both(m => petal(g, 514, 660, Math.PI + m * .55, 62, 15, GOLD)); both(m => { disc(g, 514 + m * 56, 214, 9, RICE); disc(g, 514 + m * 92, 246, 9, RICE); petal(g, 514 + m * 20, 226, m * .5, 60, 14, RICE); }); }
};
const sheet = (im, w = im.naturalWidth || im.width, h = im.naturalHeight || im.height) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, w, h); return [c, g]; };
const red8 = (d, i) => d[i] > 40 && d[i + 1] < d[i] * .36 && d[i + 2] < d[i] * .46;
function paste(g, name, x0, y0, k, ref) { if (name === 'chand') return; const n = Math.ceil(1024 * k), c = document.createElement('canvas'); c.width = c.height = n; const q = c.getContext('2d', { willReadFrequently: true }); q.scale(k, k); PAT[name](q); const a = g.getImageData(x0, y0, n, n), b = q.getImageData(0, 0, n, n).data, d = a.data; for (let i = 0; i < d.length; i += 4) if (b[i + 3] && d[i + 3] && red8(d, i)) { const l = Math.min(1.12, d[i] / ref), o = b[i + 3] / 255 * .97; for (let j = 0; j < 3; j++) d[i + j] = d[i + j] * (1 - o) + Math.min(255, b[i + j] * l) * o; } g.putImageData(a, x0, y0); }
const kiteOf = (name, n = 1024) => { const [c, g] = sheet(IM.kite1, n, n); paste(g, name, 0, 0, n / 1024, 205); return c; }, tint = (g, w, h, col) => { if (!col || col === 'red' || col === 'rice') return; const a = g.getImageData(0, 0, w, h), d = a.data, k = hex(C[col][1]); for (let i = 0; i < d.length; i += 4) if (d[i + 3] && red8(d, i)) { const v = d[i] * 1.26; for (let j = 0; j < 3; j++) d[i + j] = k[j] * v; } g.putImageData(a, 0, 0); };
const shelfOf = name => { const [c, g] = sheet(IM.shelf); paste(g, name, 279 - Math.round(514 * .399), 84 - Math.round(55 * .387), .394, 168); return c; };
paint = small => { if (!IM.kite1) return; try { $$('#part [data-art]').forEach(e => { const [c, g] = sheet(kiteOf(e.dataset.art, 144)); tint(g, 144, 144, dye.chand); e.replaceChildren(c); }); if (!small) { const c = kiteOf(art); fr.load('kite1', c); bk.load('kite1', c); if (IM.shelf) bk.load('shelf', shelfOf(art)); } } catch { } dirty = true; };
thumb = (g, c, a) => { if (!IM.shelf) return null; const [x, y, w] = g.box, q = 280; let e; try { e = document.createElement('canvas'); e.width = q; e.height = Math.round(q / 1.05); const k = e.getContext('2d', { willReadFrequently: true }); k.drawImage(a && a !== 'chand' ? shelfOf(a) : IM.shelf, x + 14, y + 6, w - 28, (w - 28) / 1.05, 0, 0, q, q / 1.05); tint(k, q, e.height, c); if (g.id === 'fanush' && c !== 'rice') { const a = k.getImageData(0, 0, q, e.height), d = a.data, t = hex(C[c][1]); for (let i = 0; i < d.length; i += 4) { const x = i / 4 % q, y = i / 4 / q | 0, m = clamp((d[i + 1] - 61) / 51) * (x > 40 && x < 240 && y > 14 && y < 245 ? 1 : 0); for (let j = 0; j < 3; j++) d[i + j] *= 1 + m * .82 * (t[j] * 1.5 - 1); } k.putImageData(a, 0, 0); } return e; } catch { return Object.assign(new Image(), { src: IM.shelf.src, alt: '', style: `width:${1536 / (w - 28) * 100}%;height:auto;max-width:none;translate:${-(x + 14) / 15.36}% ${-(y + 6) / 10.24}%` }); } };
let born = 0; const src = k => (window.PICS && window.PICS[k]) || $(`img[data-k=${k}]`)?.src || `img/${k}.webp`, get = ([k, ...to]) => new Promise(r => { const im = new Image(); im.decoding = 'async'; im.onload = () => im.decode().catch(() => { }).then(() => { IM[k] = im; to.forEach(p => p.load(k, im)); if (k === 'kite1') { bk.load(k, im); setTimeout(() => { ['tara', 'mala', 'alpona', 'chokh'].forEach((a, i) => setTimeout(() => { let c = im; try { c = kiteOf(a, 640); } catch { } bk.load('k-' + a, c); fr.load('k-' + a, c); }, i * 120)); paint(true); }, 60); } dirty = true; r(); }); im.onerror = r; im.src = src(k); });
Promise.all(LOAD.slice(0, 3).map(get)).then(async () => { born = performance.now(); root.classList.add('ready'); /* the pictures for where you are come first */ const q = LOAD.slice(3), near = ([k]) => Math.abs((NEED[k] ?? 13) - scrollY / H); await Promise.all([0, 1, 2, 3].map(async () => { while (q.length) { q.sort((a, b) => near(a) - near(b)); await get(q.shift()); } })); if (!bk.rl && MAPS.every(bk.ready)) requestAnimationFrame(() => bk.warm()); });

/* ================= geometry ================= */
let W = 1, H = 1, ph = false, res = 1, S = 1, keys = [], sh = {}, items = [];
const turn = (a, b, c) => { const [x, y, z] = [a, b, c].map(Math.cos), [X, Y, Z] = [a, b, c].map(Math.sin); return [y * z, y * Z, -Y, X * Y * z - x * Z, X * Y * Z + x * z, X * y, x * Y * z + X * Z, x * Y * Z - X * z, x * y]; };
const proj = (k, ax, ay, az = 0) => { const x = (ax - .5) * 2, y = (ay - .5) * 2, z = k.B * x * x * .42 + .08 * k.B * Math.max(0, y) * y + az, m = k.M, vx = m[0] * x + m[3] * y + m[6] * z, vy = m[1] * x + m[4] * y + m[7] * z, vz = m[2] * x + m[5] * y + m[8] * z, s = 3.4 / (3.4 + vz); return [k.x + vx * k.s * .5 * s, k.y + vy * k.s * .5 * s]; };
const spline = u => { let i = 0; while (i < keys.length - 2 && keys[i + 1][0] <= u) i++; const p = keys[Math.max(0, i - 1)], a = keys[i], b = keys[i + 1], q = keys[Math.min(keys.length - 1, i + 2)], t = seg(u, a[0], b[0]), h = b[0] - a[0]; return a.map((_, k) => { const d1 = (b[k] - p[k]) / ((b[0] - p[0]) || 1) * h, d2 = (q[k] - a[k]) / ((q[0] - a[0]) || 1) * h, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * a[k] + (t3 - 2 * t2 + t) * d1 + (3 * t2 - 2 * t3) * b[k] + (t3 - t2) * d2; }); };
/* a curve that never turns back: between two sizes it stays between them */
const KN = .21875; let mac = {}, size3 = []; const grow = u => { const K = size3; let i = 0; while (i < K.length - 2 && K[i + 1][0] <= u) i++; const d = j => j < 0 || j > K.length - 2 ? 0 : (K[j + 1][1] - K[j][1]) / (K[j + 1][0] - K[j][0]), m = j => { const a = d(j - 1), b = d(j); return a * b > 0 ? 2 * a * b / (a + b) : 0; }, h = K[i + 1][0] - K[i][0], t = seg(u, K[i][0], K[i + 1][0]), t2 = t * t, t3 = t2 * t; return Math.exp((2 * t3 - 3 * t2 + 1) * K[i][1] + (t3 - 2 * t2 + t) * h * m(i) + (3 * t2 - 2 * t3) * K[i + 1][1] + (t3 - t2) * h * m(i + 1)); };
function size() {
  W = root.clientWidth; H = back.clientHeight; ph = W < 760; const d = Math.min(devicePixelRatio || 1, 2) * res; for (const c of [back, front]) { c.width = Math.round(W * d); c.height = Math.round(H * d); }
  S = ph ? Math.min(W * .44, H * .30) : Math.min(H * .46, W * .30);
  //        u     x    y    size  tilt  turn  roll
  keys = ph ? [[-1, .77, .225, 1, -.28, .20, .30], [0, .77, .225, 1, -.28, .20, .30], [.7, .70, .27, 1.02, -.2, -.25, .1], [1.35, .60, .25, 1.05, -.35, .3, .28], [2.0, .42, .24, 1.08, -.1, .4, -.30], [2.6, .46, .24, 1.1, -.3, -.3, -.2], [3.3, .58, .26, 1.12, .2, .2, .2], [4.2, .60, .26, 1.16, .35, -.2, .25], [4.85, .60, .32, 1.6, .15, .1, .08], [9, .60, .32, 1.6, 0, 0, 0]]
    : [[-1, .815, .235, .84, -.28, .22, .34], [0, .815, .235, .84, -.28, .22, .34], [.7, .76, .28, .88, -.15, -.3, .05], [1.35, .72, .42, .92, -.35, .35, .30], [2.0, .46, .36, .95, -.05, .5, -.34], [2.6, .28, .46, .98, -.3, -.35, -.24], [3.3, .54, .40, 1.0, .2, .2, .2], [4.2, .74, .36, 1.04, .35, -.25, .25], [4.85, .68, .40, 1.5, .15, .1, .08], [9, .68, .40, 1.5, 0, 0, 0]];
  { const ax = W * (ph ? .60 : .654), ay = H * (ph ? .27 : .235); mac = { ax, ay, P: 1.02 * Math.max(ax / .513, (W - ax) / .487, ay * 1.5 / .511, (H - ay) * 1.5 / .489) }; size3 = keys.filter(k => k[0] < 4.5).map(k => [k[0], Math.log(k[3])]).concat([[4.85, Math.log(1.75)], [5.8, Math.log(mac.P / KN / S)], [OUT[0], Math.log(mac.P / KN / S * 1.05)], [9, Math.log(mac.P / KN / S * 1.05)]]); }
  const hw = ph ? Math.min(W * 1.02, H * .40 * 1.5) : Math.min(W * .62, H * .84 * 1.5); sh = { hw, s1: hw / 760, F: hw / 760 * 840, hx: ph ? .5 * W : .36 * W, hy: ph ? 62 + hw / 3 : .52 * H, far: Math.min(W * (ph ? .98 : .70) / 1536, H * .66 / 1024), fx: ph ? .5 : .54, road: ph ? .86 : .90 };
  const k = hw / 1536, L = sh.hx - hw / 2, T = sh.hy - hw / 3; $$('#shelf button').forEach((b, i) => { const [x, y, w, h] = GOODS[i].box; b.style.cssText = `left:${L + x * k}px;top:${T + y * k}px;width:${w * k}px;height:${h * k}px`; });
  items = $$('.live .w').map(e => ({ e, a: +e.dataset.a, b: +e.dataset.b, m: e.dataset.m, cy: getComputedStyle(e).getPropertyValue('--cy').trim() || '0%', on: null })); dirty = true;
}
/* the plain wide pictures cover the window; v0 = the row that sits at screen height y0 */
const cover = (iw, ih, z = 1) => { const s = Math.max(W / iw, H / ih) * z; return [iw * s, ih * s]; };
const alt = u => 3.4 * Math.pow(seg(u, .12, 3.5), 1.35);

/* ================= one frame = f(u, time) ================= */
let u = 0, time = 0, mx = 0, my = 0, tx = 0, ty = 0;
const DAY = [[.955, .80, .67], [.62, .745, .865], [.40, .60, .84]], NIGHT = [[.52, .27, .26], [.10, .14, .36], [.015, .03, .13]], mix3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t)), dyeOf = id => dye[id] === GOODS.find(g => g.id === id).col[0] ? [0, 0, 0, 0] : [...hex(C[dye[id]][1]), 1];
const LAN = Array.from({ length: 22 }, (_, i) => { const r = k => (Math.sin(i * 127.1 + k * 311.7) * 43758.5453) % 1; return [Math.abs(r(1)), Math.abs(r(2)), Math.pow(Math.abs(r(3)), 1.6)]; });
const OTH = [[.47, .78, .5, 2], [.90, 1.15, .75, 3], [.46, 1.7, .35, 3], [.08, 2.0, .85, 1], [.86, 2.35, .55, 2], [.60, 2.75, .8, 3], [.20, 2.95, .42, 2], [.60, .03, .92, 1], [.955, .0, .95, 2]];
const CLD = [[.02, 1.35, .9, .55], [.62, 1.75, 1.3, .8], [-.25, 2.35, 1.2, .9], [.5, 2.75, 1.7, .85], [-.3, 3.1, 2.1, .95], [.15, 3.35, 2.6, 1]];

/* the night never dims behind the form: it scrolls away with the page, still bright */
function leave() { const b = $('#book'), y = Math.max(0, scrollY - (ph ? b.offsetTop : b.offsetTop + b.offsetHeight - H)), t = y ? `translateY(${-Math.min(y, H * 1.1)}px)` : ''; if (back.style.transform !== t) back.style.transform = front.style.transform = t; }
function draw() {
  const T = time, a = alt(u), night = sm(u, ...DUSK), st = { mx, my }; bk.begin(W, H, T); fr.begin(W, H, T);
  const red = dyeOf('chand'), warm = [.72, .07, .12], pale = [.70, .28, .30];
  /* ---------- the hero kite ---------- */
  const k = spline(u), intro = calm ? 1 : born ? 1 - Math.pow(1 - clamp((performance.now() - born) / 2600), 3) : 0, live = 1 - sm(u, 4.45, 5.25);
  const kite = { x: (k[1] + mx * .018 * live) * W + Math.sin(T * .62) * 10 * live, y: (k[2] + my * .014 * live) * H + Math.sin(T * .9) * 8 * live, s: S * grow(u), B: .95 * live };
  if (intro < 1) { kite.x = lerp(W * (ph ? .5 : .42), kite.x, intro); kite.y = lerp(H * .70, kite.y, intro); }
  { const e = sm(u, 4.35, 5.30); if (e > 0) { kite.x = lerp(kite.x, mac.ax - .0032 * kite.s, e); kite.y = lerp(kite.y - .255 * kite.s, mac.ay, e) + .255 * kite.s; } }
  kite.M = turn(k[4] * live + (Math.sin(T * 1.1) * .07 + my * .12) * live, k[5] * live + (Math.sin(T * .8 + 1) * .12 + mx * .22) * live, k[6] * live + (Math.sin(T * 1.35) * .05 + (1 - intro) * .7) * live);

  if (u >= 12.52 && u < DUSK[1] - .1) atlas(night, red); else if ($('#pins').style.opacity !== '0') $('#pins').style.opacity = 0;

  /* ---------- roof, sky and climb ---------- */
  if (u < VEIL + .02 || night > 0) {
    const n = night > 0 ? 1 : 0, pal = [0, 1, 2].map(i => mix3(DAY[i], NIGHT[i], night)); if (!n || !bk.ready('night')) bk.put(8, null, { Z: [W, H], N: a, S0: pal[0], S1a: pal[1], S2a: pal[2], G: 1 });
    
    const [w, h] = cover(1536, 1024, 1.05), up = n ? 0 : a, al = n ? sm(u, DUSK[0] + .42, DUSK[1] - .05) : 1, y = H - h + up * H * .82, dp = up * H * .75; 
    if (y < H) bk.put(2, 'roof', { two: n ? 'night' : 'roof', P: [(W - w) / 2 - mx * W * .008, y - my * 5], Z: [w, h], N: n, DP: dp, EF: n ? [0, .001, 0, 0] : [.02, .42, 0, 0], O: al, FC: [.96, .84, .74], MK: n ? 0 : .10, G: n ? .55 : 0 });
    if (!n) for (const [x, w0, z, o] of CLD) { const y = H * (.6 - (w0 - a) * lerp(.7, 1.25, z / 2.6)); const cw = W * z * (ph ? 1.7 : .85), ch = cw * .3; if (y < -ch || y > H + ch) continue; bk.put(1, 'cloud', { P: [x * W + Math.sin(T * .03 + w0) * 30 - mx * 26 * z, y - ch / 2], Z: [cw, ch], O: o * .92, MU: [1.12, 1.1, 1.08] }); }
  }
  /* other people's kites */
  if (u < VEIL) for (const [i, [x, w0, far, t]] of OTH.entries()) { if (ph && (i === 0 || i === 3)) continue; const p = lerp(1.15, .55, far), y = H * (.45 - (w0 - a) * p) + Math.sin(T * .8 + i * 2) * 7, X = x * W + Math.sin(T * .5 + i) * 12 - mx * 22 * (1 - far), z = S * lerp(.52, .10, far); if (y < -z || y > H * 1.5) continue; const M = turn(-.4 + Math.sin(T + i) * .12, Math.sin(T * .8 + i * 3) * .4, (i % 2 ? .35 : -.3) + Math.sin(T * 1.3 + i) * .09), o = { x: X, y, s: z, B: .8, M }, L = [], P = proj(o, .5, .5); for (let q = 0; q <= 20; q++) { const r = q / 20; L.push([P[0] + (i % 2 ? 1 : -1) * r * r * W * .09, P[1] + r * H * 1.2, .42 * (1 - far * .75) * (1 - r * .85)]); } bk.line(L, 1.1, [.35, .22, .25]); bk.put(0, ['k-tara', 'k-mala', 'k-alpona'][t - 1], { P: [X, y], Z: [z, z], M, B: .8, D1: [...hex(C[['ink', 'leaf', 'pink', 'sky'][i % 4]][1]), 1], FC: [.78, .82, .88], MK: lerp(.06, .55, far), LD: far > .8 ? .8 : 0, G: 1 }); }

  /* ---------- looking down ---------- */
  if (u > VEIL && u < DIVE[1] + .1) {
    const z = lerp(2.15, 1.12, Math.pow(seg(u, VEIL, DIVE[1]), .8)), [w, h] = cover(1536, 1024, z), px = .47, py = .60, X = W * (ph ? .30 : .47) - w * px - mx * 14, Y = H * (ph ? .80 : .80) - h * py - my * 10, cx = clamp(X, W - w, 0), cy = clamp(Y, H - h, 0), gx = cx + w * px, gy = cy + h * py;
    bk.put(1, 'aerial', { P: [cx, cy], Z: [w, h], FC: [.93, .86, .80], MK: lerp(.06, .14, seg(u, VEIL, DIVE[1])), MU: [.80, .76, .76] });
    const v = Math.max(1 - sm(u, VEIL, VEIL + .42), 0); bk.put(9, null, { Z: [W, H], C: [.955, .93, .905], O: v });
  }
  { const v = u <= VEIL ? sm(u, VEIL - .5, VEIL) : 0; if (v > 0) bk.put(9, null, { Z: [W, H], C: [.955, .93, .905], O: v }); }

  /* ---------- the flyer and her line ---------- */
  const girl = (al, tint, dy) => { const gh = H * (ph ? .92 : 1.08), s = gh / 1536, x = ph ? W * -.10 : W * .13, y = H * (ph ? .345 : .37) + dy; if (y > H || al <= 0) return null; fr.put(1, 'girl', { P: [x - mx * 10, y], Z: [1024 * s, gh], O: al, MU: tint }); return { hand: [x - mx * 10 + 566 * s, y + 74 * s], reel: [x - mx * 10 + 772 * s, y + 822 * s], s }; };
  let hold = null; if (u < 2) { const g = girl(1, [1, 1, 1], a * H * 1.9 - my * 6); if (g) { const sag = lerp(.10, .045, intro) * H; hold = () => { fr.rope(curve(g.hand, bridle(kite), sag, 1), warm); fr.rope(curve(g.reel, g.hand, -6, 1, RW() * 1.2, RW() * 1.15), warm); }; } }
  if (!hold) hold = () => tail(kite, warm, 1 - sm(u, DIVE[0] - .05, DIVE[0] + .3));
  function tail(k, c, o = 1) { if (o <= 0) return; const b = bridle(k), L = [], dn = sm(u, VEIL - .1, VEIL + .6), w1 = lerp(RW() * 1.45, RW() * .62, dn), X = W * (ph ? .10 : lerp(.24, .40, dn)); for (let i = 0; i <= 60; i++) { const r = i / 60; L.push([lerp(b[0], X, r) - Math.sin(r * Math.PI) * W * .035 + Math.sin(r * 7 - T * 1.8) * 5 * Math.sin(r * Math.PI), lerp(b[1], H * 1.08, r) + 4 * r * (1 - r) * H * .06, o, lerp(RW() * .85, w1, r)]); } let i = L.findIndex(p => p[1] > k.y + k.s * .56); if (i < 1) i = 60; const d = fr.rope(L.slice(0, i + 1), c); bk.rope(L.slice(i), c, d); }

  /* ---------- through the knot: the kite, and a sharper picture of its own knot on top as soon as it is big enough ---------- */
  const zo = seg(u, ...OUT); if (u >= OUT[0] && u < 12.52) shop(zo);
  if (u < OUT[0]) { const lo = 1 - sm(u, DIVE[0] - .15, DIVE[0] + .15), g = u < 5.16 ? fr : bk; hero(1, undefined, kite, 1, lo, g); knot(g, kite.s * KN, kite.x + .0032 * kite.s, kite.y - .255 * kite.s, sm(u, 5.55, 6.15), sm(u, 4.7, 5.2)); if (u < 5.16) hold(); }
  function hero(o, tint = [1, 1, 1], kk = kite, G = 1, lo = 1, on = fr) { if (o <= 0) return; on.put(0, 'kite1', { P: [kk.x, kk.y], Z: [kk.s, kk.s], M: kk.M, B: kk.B, D1: red, G, O: o, MU: tint }); if (lo > 0) legs(kk, o * lo, tint[0] < .9 ? pale : warm); }

  /* ---------- the van drives off with its own kite ---------- */
  if (u > BACK[0] + .35 && u < 12.52) { const v = van(u); if (v) { const o = sm(u, BACK[0] + .45, BACK[1]) * (1 - sm(u, 12.1, 12.4)), p = v.at(1259, 98), ks = S * (ph ? .46 : .56), kk = { x: p[0] + W * (ph ? .11 : .13) + Math.sin(T * .7) * 9 + mx * 10 - (ph ? W * .05 : 0), y: p[1] - H * (ph ? .045 : .15) - lerp(-.12, 0, o) * H + Math.sin(T) * 6, s: ks, B: .95, M: turn(-.3 + Math.sin(T * 1.2) * .08, .3 + Math.sin(T * .8) * .15, .34 + Math.sin(T * 1.4) * .06 - v.go * .3) }; if (o > 0) { hero(o, mix3([1, 1, 1], [.55, .5, .62], night), kk); fr.rope(curve(p, bridle(kk), H * .05, o, RW() * .8, RW() * .7), warm); } } }

  wash(); puffs();

  /* ---------- night on the roof ---------- */
  if (night > .3) { const o = sm(night, .5, 1);
    if (bk.ready('lantern') && fr.ready('lantern')) LAN.forEach(([x, y, z], i) => { const p = (y + T * lerp(.006, .016, z) + u * lerp(.05, .16, z)) % 1, s = lerp(9, ph ? 54 : 92, z), X = x * W + Math.sin(T * .3 + i) * 12 - mx * 24 * z, Y = lerp(H * .70, -s * 1.5, p), al = o * Math.min(1, p * 7), g = z > .55 ? fr : bk; g.put(7, null, { P: [X - s * 2.2, Y - s * 1.6], Z: [s * 4.4, s * 4.4], C: [1, .50, .16], O: .16 * al, MK: 0 }); g.put(1, 'lantern', { P: [X - s / 2, Y - s * .62], Z: [s, s * 1.236], O: al, AN: Math.sin(T * .7 + i) * .07, MU: [1.35, 1.12, .95] }); });
    const g = girl(1, [1.02, .92, .96], (1 - o) * H * .70), kk = { x: W * (ph ? .74 : .465) + Math.sin(T * .6) * 12 + mx * 14, y: H * (ph ? .15 : .20) - (1 - o) * H * .55 + Math.sin(T * .9) * 8, s: S * (ph ? .72 : .62), B: .95, M: turn(-.3 + Math.sin(T) * .08, .25 + Math.sin(T * .8) * .14, .28 + Math.sin(T * 1.3) * .05) };
    hero(1, [.96, .86, .92], kk, .8); if (g) { fr.rope(curve(g.hand, bridle(kk), H * .05, 1), [.72, .16, .18]); fr.rope(curve(g.reel, g.hand, -6, 1, RW() * 1.2, RW() * 1.15), [.72, .16, .18]); } }
}
function knot(p, P, x, y, glow, o = 1, MU = [1, 1, 1]) { o *= sm(Math.log(P), 5.0, 6.3); if (o > 0) p.put(4, 'knot', { P: [x - P * .513, y - P / 1.5 * .511], Z: [P, P / 1.5], O: o, MK: lerp(.34, 0, sm(P, 320, mac.P * .96)), N: glow, G: ph ? 1.4 : 0, MU, D1: dyeOf('chand'), LT: [mac.ax + mx * W * .10 + Math.sin(time * .3) * 30, H * (ph ? .24 : .36) + my * H * .15] }); }
const TIE = [[.5, .245], [.5, .70]], bridle = k => proj(k, .5, .455, -.34);
/* two legs, each wound round the bamboo, meeting in one knot */
function legs(k, o, c) { const b = bridle(k), w = clamp(k.s * .011, 1.3, RW() * .7), e = .017; for (const [x, y] of TIE) { const p = proj(k, x, y); fr.rope([...Array(12)].map((_, i) => [lerp(p[0], b[0], i / 11), lerp(p[1], b[1], i / 11), o, w]), c); for (const d of [-.007, .007]) fr.rope([[...proj(k, x - e, y + d - .004), o, w * 1.25], [...proj(k, x + e, y + d + .004), o, w * 1.25]], c.map(v => v * .8)); } fr.rope([[b[0], b[1] - w * 1.6, o, w * 2.6], [b[0], b[1] + w * 1.6, o, w * 2.6]], c.map(v => v * .85)); }
const RW = () => ph ? 3.4 : 4.6; // rope width on screen
const curve = (a, b, sag, o, w0 = RW() * 1.15, w1 = RW() * .8) => [...Array(49)].map((_, i) => { const t = i / 48; return [lerp(a[0], b[0], t) + Math.sin(t * 9 - time * 2.1) * 1.6 * Math.sin(t * Math.PI), lerp(a[1], b[1], t) + 4 * t * (1 - t) * sag, o, lerp(w0, w1, t)]; });

/* the van is one flat picture, the shelf stands behind its hatch, the river behind both: three depths, one camera */
function van(u) {
  const b = ease(seg(u, ...BACK)), D0 = 240, D1 = sh.F / sh.far, D = D0 * Math.pow(D1 / D0, b), sv = sh.F / D, ss = sh.F / (D + 600), t = (sh.F / (D0 + 600) - ss) / (sh.F / (D0 + 600) - sh.F / (D1 + 600)), go = seg(u, ...GO), run = go * go * (W * 1.25 + 600 * sh.far * (ph ? 2 : 1));
  const cx = lerp(sh.hx, sh.fx * W + (975.7 - 768) * sh.far, t), cy = lerp(sh.hy, sh.road * H - (1017 - 433.5) * sh.far, t), bob = go > 0 && go < 1 ? Math.sin(run * .05) * 1.4 : 0; return { sv, ss, cx: cx - run, cy: cy + bob, b, go, run, at: (x, y) => [cx - run + (x - 975.7) * sv, cy + bob + (y - 433.5) * sv] };
}
function street(o, dark) { if (o <= 0) return; const v = van(u), kz = lerp(1.35, 1, v.b), need = Math.max(sh.road * H / .82, (1 - sh.road) * H / .17, W / 1.778) * 1.02 * kz, w = need * 1.7788, y = sh.road * H - need * .83 + (1 - v.b) * H * .3; bk.put(1, 'street', { P: [(W - w) / 2 + v.go * W * .015 - mx * 8, Math.min(0, y) + dark * Math.max(0, H * .70 - Math.min(0, y) - need * .497)], Z: [w, need], O: o, EF: [-.4 + .4 * dark, .3 * dark + .001, 0, 0], MU: mix3([1, 1, 1], [.10, .10, .22], dark) }); }
function shop(zo) {
  const hold = u < BACK[0], v = van(u), night = sm(u, ...DUSK), mu = mix3([1, 1, 1], [.4, .38, .6], night), o = 1 - sm(u, DUSK[0] + .15, DUSK[1]); if (o <= 0) return;
  let ss = v.ss, cx = v.cx, cy = v.cy, near = null;
  if (hold) { const s0 = mac.P * 1.05 / 73, s1 = v.ss, s = s0 * Math.pow(s1 / s0, zo * zo * (3 - 2 * zo)), r = (s0 - s) / (s0 - s1), kx = (278 / 1536 - .5) * 760, ky = (140 / 1024 - .5) * 760 / 1.5, ax = lerp(mac.ax, sh.hx + kx * s1, r), ay = lerp(mac.ay, sh.hy + ky * s1, r); near = [73 * s, ax, ay]; ss = s; cx = ax - kx * s; cy = ay - ky * s; bk.put(9, null, { Z: [W, H], C: [.085, .05, .04] }); if (zo > .5) bk.put(1, 'shelf', { P: [-W * .55, -H * .75], Z: [W * 1.9, W * 1.9 / 1.5], LD: 4.5, MU: [.20, .15, .12], O: sm(zo, .5, .9) }); }
  else if (night <= 0) street(1, 0);
  const box = (x0, y0, x1, y1) => { const p = v.at(x0, y0), q = v.at(x1, y1); return { P: p, Z: [q[0] - p[0], q[1] - p[1]] }; };
  if (!hold) bk.put(9, null, { ...box(640, 220, 1310, 700), C: [.085, .05, .04], O: o });
  const g = GOODS[hover >= 0 ? hover : pick], w = 760 * ss, hs = hold ? sm(zo, .8, 1) * (u > OUT[1] - .1 ? 1 : 0) * (1 - sm(u, BACK[0] - .12, BACK[0])) : 0; bk.put(5, 'shelf', { P: [cx - w / 2, cy - w / 3], Z: [w, w / 1.5], O: o, HB: g.box, HS: hs * .9, D1: dyeOf('chand'), D2: dyeOf('latai'), D3: dyeOf('suta'), D4: dyeOf('nijer'), D5: dyeOf('fanush'), D6: dyeOf('lejwala') });
  if (hold) { const f = sm(zo, .10, .55); knot(bk, ...near, 1 - sm(zo, 0, .34), 1, mix3([1, 1, 1], [.80, .92, .90], f)); return; }
  const wheel = (x, y, a, b) => { const p = v.at(x - a, y - b); bk.put(1, 'wheel', { P: p, Z: [2 * a * v.sv, 2 * b * v.sv], AN: -v.run / (a * v.sv), MU: mu.map(c => c * .96), O: o }); };
  const s = v.at(640, 1012); bk.put(7, null, { P: [s[0] - 840 * v.sv, s[1] - 60 * v.sv], Z: [1560 * v.sv, 120 * v.sv], C: [.10, .065, .06], O: .72 * o, MK: 1 }); const f = v.at(171, 1001), r2 = v.at(1054, 1017); for (const p of [f, r2]) bk.put(7, null, { P: [p[0] - 120 * v.sv, p[1] - 16 * v.sv], Z: [220 * v.sv, 34 * v.sv], C: [.04, .025, .03], O: 1.0 * o, MK: 1 });
  wheel(171, 834, 155, 168); const q = box(0, 0, 1536, 1024);
  /* the dark well behind the rear wheel is in the van picture, so the van goes first and that wheel on top of it, under the mudguard */
  bk.put(6, 'van', { ...q, MU: mu, O: o }); const gl = A; gl.enable(gl.SCISSOR_TEST); const d = back.height / H, top = v.at(0, 0)[1] + 690 * v.sv; gl.scissor(0, 0, back.width, Math.max(0, (H - top) * d)); wheel(1054, 852, 163.5, 166); gl.disable(gl.SCISSOR_TEST);
}

/* ================= the map: five doors in Dhaka, one string ================= */
const mer = d => Math.log(Math.tan(Math.PI / 4 + d * Math.PI / 360)) * 180 / Math.PI, MB = mer(23.64), MT = mer(23.92), at2 = ([x, y]) => [(x - 90.28) / .24 * WK, (mer(y) - MB) / (MT - MB) * HK];
const LL = [[90.4098, 23.7092], [90.3772, 23.7478], [90.3667, 23.8067], [90.4152, 23.7926], [90.3985, 23.8733]], ST = LL.map(at2), LEG = ST.map((b, i) => i ? Math.hypot(b[0] - ST[i - 1][0], b[1] - ST[i - 1][1]) : .2);
const FACE = ['kite1', 'k-tara', 'k-mala', 'k-alpona', 'k-chokh'], HUE = ['red', 'ink', 'leaf', 'pink', 'sky'].map((c, i) => i ? [...hex(C[c][1]), 1] : null);
let cam = null;
/* how high the ground is under the string, in sixteenths of each leg (land.py prints it) */
const LAND = [[0.593,0.702,0.506,0.516,0.524,0.518,0.434,0.498,0.22,0.571,0.585,0.653,0.751,0.628,0.649,0.478,0.398],[0.398,0.159,0.561,0.414,0.39,0.24,0.237,0.27,0.191,0.344,0.125,0.173,0.153,0.323,0.44,0.446,0.532],[0.532,0.513,0.491,0.434,0.381,0.021,0.225,0.224,0.337,0.158,0.15,0.111,0.57,0.547,0.085,0.54,0.526],[0.526,0.216,0.512,0.427,0.228,0.03,0.434,0.39,0.284,0.237,0.27,0.411,0.478,0.552,0.519,0.512,0.6]], ground = (i, t) => { const L = LAND[Math.min(i, 3)], q = (i > 3 ? 1 : t) * 16, k = Math.min(15, q | 0); return lerp(L[k], L[k + 1], q - k) * TALL; }, SZ = ST.map((_, i) => ground(i, 0));
const FOG = [...Array(9)].map((_, i) => [i * 3.6 - 2, HK + .4 + (i % 3) * .9, .9, 11, .95]).concat([...Array(8)].map((_, i) => [i % 2 ? WK + .8 : -.8, HK - 2 - (i >> 1) * 6, .8, 10, .95])).sort((a, b) => b[1] - a[1]);
const pins = $$('#pins b'), names = $$('#pins em').map(e => ({ e, p: at2(e.dataset.at.split(',').map(Number)) })), HOLD = .27;
function trip(u) { let i = 0; while (i < 4 && u > STOP[i + 1] - HOLD) i++; const t = i < 4 ? ease(seg(u, STOP[i] + HOLD, STOP[i + 1] - HOLD)) : 0; return { i, t, km: LEG.slice(1, i + 1).reduce((a, b) => a + b, 0) + (LEG[i + 1] || 0) * t }; }
function look(tx, ty, d, tilt, turnBy) { const s = Math.sin(tilt), c = Math.cos(tilt), a = Math.sin(turnBy), b = Math.cos(turnBy); return { E: [tx - a * d * s, ty - b * d * s, d * c], F: [a * s, b * s, -c], X: [b, -a, 0], U: [a * c, b * c, s], V: [cam.cx, cam.cy, cam.f, 0], d }; }
const on = (c, x, y, z) => { const v = [x - c.E[0], y - c.E[1], z - c.E[2]], q = a => a[0] * v[0] + a[1] * v[1] + a[2] * v[2], w = q(c.F); return [c.V[0] + c.V[2] * q(c.X) / w, c.V[1] - c.V[2] * q(c.U) / w, w]; };
function atlas(night, red) {
  if (!MAPS.every(bk.ready)) { bk.put(9, null, { Z: [W, H], C: mix3([.80, .87, .90], [.115, .16, .40], night) }); return; }
  const T = time, p = trip(u), A0 = ST[p.i], B0 = ST[Math.min(4, p.i + 1)], leg = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]), hump = Math.sin(p.t * Math.PI), rise = sm(u, 12.62, 13.25), up = sm(u, DUSK[0] - .15, DUSK[0] + .45);
  const zk = .98 + hump * .5 + ground(p.i, p.t), sway = [Math.sin(T * .6) * .035, Math.sin(T * .8 + 1) * .025], kx = lerp(A0[0], B0[0], p.t) + sway[0], ky = lerp(A0[1], B0[1], p.t) + sway[1];
  /* camera: the whole city first, then low beside the kite, up again between doors and at dusk */
  const wide = 1 - sm(u, 12.9, STOP[0] - .2), d0 = ph ? 5.6 : 5.0; cam = { cx: W * (ph ? .5 : lerp(.64, .56, wide)), cy: H * (ph ? lerp(.36, .40, wide) : .62), f: H * (ph ? .78 : 1.15) };
  const tilts = [.86, .80, .88, .82, .86], turns = [.30, -.22, .26, -.30, .16], n = Math.min(4, p.i + 1), pull = Math.max(wide, up * .7), D = lerp(d0 + hump * leg * .42, ph ? 25 : 14.5, pull), tl = lerp(lerp(tilts[p.i], tilts[n], p.t) - hump * .10, ph ? .70 : .86, pull), tr = lerp(turns[p.i], turns[n], p.t) * (1 - wide) + mx * .06 + Math.sin(T * .11) * .02;
  const c = look(lerp(kx - sway[0], ph ? 11.6 : 12.4, pull), lerp(ky - sway[1], ph ? 14.5 : 11.6, pull), D, tl + my * .03, tr);
  const hz = mix3([.80, .87, .90], [.09, .12, .33], night), k = on(c, kx, ky, zk);
  bk.put(9, null, { Z: [W, H], C: hz }); bk.city({ ...c, T, NT: night, FO: D, HZ: hz });
  /* cloud lies along the edge of the land, and a little drifts over it */
  for (const [x, y, z, w, o] of FOG) { const q = on(c, x + Math.sin(T * .02 + y) * .6, y, z); if (q[2] < 2.4) continue; const cw = w * c.V[2] / q[2], ch = cw * .3; if (q[0] < -cw || q[0] > W + cw || q[1] < -ch || q[1] > H + ch) continue; bk.put(1, 'cloud', { P: [q[0] - cw / 2, q[1] - ch / 2], Z: [cw, ch], O: o * clamp((q[2] - 2.4) / 5), MU: mix3([1.10, 1.10, 1.09], [.20, .24, .46], night) }); }
  { const o = sm(u, DUSK[0] + .06, DUSK[0] + .46); if (o > 0) bk.put(9, null, { Z: [W, H], C: [.115, .16, .40], O: o }); }
  /* the shop's kite over every door you are not at */
  const by = ST.map((s, i) => [i, on(c, s[0], s[1], .42 + SZ[i]), on(c, s[0], s[1], .02 + SZ[i])]).filter(([i, q]) => q[2] > .8).sort((a, b) => b[1][2] - a[1][2]), look1 = sm(u, 12.95, 13.35) * (1 - up);
  for (const [i, q, g] of by) { const d = Math.hypot(ST[i][0] - kx, ST[i][1] - ky), o = look1 * sm(d, .5, 1.3); if (o <= .01) continue; const z = S * .30 * clamp(D * 1.0 / q[2], .55, 1.2), M = turn(-.35 + Math.sin(T * 1.2 + i) * .1, Math.sin(T * .9 + i * 2) * .3, .2 + Math.sin(T * 1.4 + i) * .08), kk = { x: q[0], y: q[1] - z * .5, s: z, B: .9, M }; bk.put(0, FACE[i], { P: [kk.x, kk.y], Z: [z, z], M, B: .9, G: .8, O: o, D1: HUE[i] || red }); bk.rope(curve(g, bridle(kk), 4, o, 2.2, 1.8), [.45, .10, .12]); }
  /* one rope, tied at every door already visited, its last end on the kite */
  const path = [], tie = .05; for (let i = 0; i <= p.i; i++) { const a = ST[i], last = i === p.i, b = last ? [kx, ky] : ST[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), N = 30; for (let q = last && !i ? 0 : i ? 1 : 0; q <= N; q++) { const t = q / N; path.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t), last ? Math.max(ground(i, t * p.t) + .015, lerp(SZ[i] + tie, zk, t ** (1 + hump * 1.4))) : ground(i, t) + tie]); } }
  const o = rise * (1 - up), L = path.map(([x, y, z]) => on(c, x, y, z)); let run = []; const flush = () => { if (run.length > 1) bk.rope(run, warmR); run = []; }, warmR = mix3([.74, .06, .11], [.66, .18, .20], night);
  const s = S * (ph ? .80 : .74), kk = { x: k[0] + (ph ? W * .20 * wide : 0), y: k[1] + (ph ? H * .12 * wide : 0) - (1 - rise) * H * .9 - Math.pow(seg(up, .35, 1), 1.6) * H * 1.1, s, B: .95, M: turn(-.34 + Math.sin(T * 1.1) * .08 - hump * .08, (B0[0] - A0[0] > 0 ? 1 : -1) * hump * .26 + Math.sin(T * .8) * .14, .16 + Math.sin(T * 1.35) * .06 + (B0[0] - A0[0] > 0 ? .36 : -.36) * hump) }, tow = bridle(kk);
  L.forEach((v, i) => { if (v[2] < .5) return flush(); const j = i - (L.length - 31), f = j > 0 ? (j / 30) ** 2 : 0; run.push([lerp(v[0], tow[0], f), lerp(v[1], tow[1], f), o, RW() * clamp(D * 1.05 / v[2], .45, 1.25)]); }); const end = run.slice(-9); flush();
  if (up < 1) { const to = p.i > 3 ? 0 : p.i + 1, wet = p.i > 3 ? seg(u, 18.20, 18.62) : seg(p.t, .12, .88), skin = { P: [kk.x, kk.y], Z: [s, s], M: kk.M, B: kk.B, G: .8, MU: mix3([1, 1, 1], [.86, .78, .86], night) }; if (wet < 1) fr.put(0, FACE[p.i], { ...skin, D1: HUE[p.i] || red }); if (wet > 0) fr.put(0, FACE[to], { ...skin, D1: HUE[to] || red, EF: wet < 1 ? [lerp(1.2, -.2, wet), 1, 0, 0] : [0, 0, 0, 0] }); legs(kk, 1, warmR); if (end.length > 2) fr.rope(end, warmR); }
  const show = sm(u, 12.8, 13.0) * (1 - sm(u, DUSK[0] - .1, DUSK[0] + .2)); $('#pins').style.opacity = show.toFixed(3);
  const spot = (e, q, m) => { const ok = q[2] > .6 && q[0] > 8 && q[0] < W - m && q[1] > 76 && q[1] < H - 20; e.style.visibility = ok ? '' : 'hidden'; if (ok) e.style.transform = `translate(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px)`; };
  pins.forEach((e, i) => spot(e, on(c, ...ST[i], .02 + SZ[i]), 60)); names.forEach(({ e, p }, i) => { const q = on(c, ...p, 0); spot(e, q, 90); e.style.opacity = (clamp(1.9 - q[2] / D * .8) * (i === 1 || i === 2 ? 1 - sm(D, 6, 11) : 1)).toFixed(2); });
}
/* clouds close over the river and open over Asia */
function wash() {
  const a = seg(u, 12.12, 12.52), b = seg(u, 12.52, 12.98), v = ease(a) * (1 - ease(b)); if (v <= 0) return;
  bk.put(9, null, { Z: [W, H], C: [.955, .92, .87], O: Math.min(1, v * 1.15) });
}
function puffs() {
  const p = seg(u, 12.08, 13.1); if (p <= 0 || p >= 1) return;
  [[.10, .2, 1.5], [.75, .55, 1.9], [.35, .8, 2.3], [.9, .1, 1.4], [-.05, .6, 2.0], [.55, .35, 2.6]].forEach(([x, y, z], i) => { const g = p * 1.6 - .3 + i * .03, s = z * lerp(.7, 1.6, p), cw = W * s * (ph ? 1.8 : .9), ch = cw * .3, o = Math.sin(clamp(p * 1.15 - i * .02) * Math.PI) * .9; if (o > 0) fr.put(1, 'cloud', { P: [x * W - cw / 2 + (x - .5) * W * p * .9, lerp(-.5, 1.4, clamp(g * .7 + y * .4)) * H - ch / 2], Z: [cw, ch], O: o, MU: [1.12, 1.08, 1.02] }); });
}

/* ================= words ride the same number as the picture ================= */
let said = '', spot = -2; const NAV = [['#kite', 5.3, 6.9], ['#shop', 7.4, 9.4], ['#van', 9.9, 11.8], ['#map', 12.7, 18.6], ['#book', 18.9, 99]];
function words() {
  for (const i of items) { const mid = (i.a + i.b) / 2, x = (u - mid) / (i.b - i.a) * 2; let y = 0, o = 1; if (i.m === 'down') { const s = x * (.34 + .66 * x * x); y = s * H * .62; o = 1 - sm(Math.abs(x), .72, 1); } else if (i.m === 'sink') { y = alt(u) * H * .86; o = 1 - sm(u, .75, i.b); } else { const e = .16; o = Math.min(i.a < 0 ? 1 : sm(u, i.a, i.a + e), 1 - sm(u, i.b - e, i.b)); y = i.m === 'none' ? 0 : (1 - o) * 22; if (i.a < 0) y = alt(u) * H * .9 + (1 - o) * 10; } i.e.style.transform = `translate3d(0,calc(${i.cy} + ${y.toFixed(1)}px),0)`; i.e.style.opacity = o.toFixed(3); const on = o > .5; if (on !== i.on) { i.on = on; i.e.classList.toggle('in', on); i.e.style.pointerEvents = on ? '' : 'none'; } }
  const M = [[0, 3], [.3, 8], [1.35, 40], [2.45, 90], [4.25, 160], [5.6, 200], [RUN, 200], [END, 200]]; let j = 0; while (j < M.length - 2 && M[j + 1][0] < u) j++; let v = lerp(M[j][1], M[j + 1][1], seg(u, M[j][0], M[j + 1][0])); const far = u > STOP[0] && u < DUSK[1]; if (far) v = Math.max(200, trip(u).km * 1000 * (1 - sm(u, DUSK[0] - .1, DUSK[1] - .1))); const m = v < 1000 ? Math.round(v) + ' m' : (v / 1000).toFixed(1) + ' km';
  if (u > 12.7) { const s = u < STOP[0] - .4 || u > DUSK[0] ? -1 : trip(u).i + (trip(u).t > .5 ? 1 : 0); if (s !== spot) { spot = s; $$('.stops button').forEach((b, i) => i === s ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); } } if (m !== said) $('#out').textContent = said = m;
  $('#bar').classList.toggle('lt', (u > 3.75 && u < 9.55) || u > 12.82); $('#bar').classList.toggle('solid', $('footer').getBoundingClientRect().top < 60); for (const [h, a, b] of NAV) $(`#bar nav a[href="${h}"]`).classList.toggle('on', u > a && u < b);
}

/* ================= clock ================= */
let last = 0, paused = calm, sum = 0, cnt = 0, gov = 0, was = 0;
const govern = dt => { if (gov > 1 || document.hidden || !born || !bk.ready('lantern')) return; sum += dt; if (++cnt < 70) return; const v = sum / cnt; sum = cnt = 0; if (gov === 0) { if (v > .023) { was = v; res = .72; gov = 1; size(); } } else { if (v > was * .88) { res = 1; size(); } gov = 2; } };
function tick(t) {
  requestAnimationFrame(tick); const raw = (t - last) / 1000 || .016, dt = Math.min(.05, raw); last = t; const goal = Math.min(scrollY / H, END + 1), u0 = u; if (!paused) time += dt; u = calm ? goal : clamp(u, goal - 1.5, goal + 1.5); u += (goal - u) * (1 - Math.exp(-dt * 8)); if (Math.abs(goal - u) < .0004) u = goal; if (!paused) { mx += (tx - mx) * (1 - Math.exp(-dt * 4)); my += (ty - my) * (1 - Math.exp(-dt * 4)); }
  leave(); if (paused && u === u0 && !dirty) return; dirty = false; if (born && u < END + .6) draw(); words(); govern(raw); hear(u0, dt);
}
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { tx = e.clientX / W * 2 - 1; ty = e.clientY / H * 2 - 1; } }, { passive: true });
let lw = 0; addEventListener('resize', () => { if (innerWidth !== lw || Math.abs(back.clientHeight - H) > 2) { lw = innerWidth; size(); } }); for (const c of [back, front]) c.addEventListener('webglcontextlost', () => root.classList.remove('live'));
const fly = (to, ms) => { if (calm) return scrollTo(0, to); const from = scrollY, t0 = performance.now(), go = t => { const p = clamp((t - t0) / ms); scrollTo(0, lerp(from, to, p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2)); if (p < 1 && !stop) requestAnimationFrame(go);; }; let stop = false; const halt = () => { stop = true; }; addEventListener('wheel', halt, { once: true, passive: true }); addEventListener('touchstart', halt, { once: true, passive: true }); addEventListener('keydown', halt, { once: true }); requestAnimationFrame(go); };
const where = id => id === '#book' ? $('#book .in').getBoundingClientRect().top + scrollY - Math.max(80, H * (ph ? .42 : .16)) : +$(id).dataset.go * H;
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const y = where(a.hash); fly(y, clamp(Math.abs(y - scrollY) / H * 420, 900, 4200)); history.replaceState(null, '', a.hash); }));
addEventListener('focusin', e => { const s = e.target.closest?.('.stage'), i = e.target.closest?.('.w'); if (s && i && !i.classList.contains('in')) scrollTo(0, i.classList.contains('card') ? (+i.dataset.a + +i.dataset.b) / 2 * H : where('#' + s.id)); });
$$('.stops button').forEach(b => b.onclick = () => { const y = STOP[b.dataset.stop] * H; fly(y, clamp(Math.abs(y - scrollY) / H * 1500, 900, 4200)); });
/* sound: made here, no recordings. Three things only: mild wind in the open air, the van's bell, the festival at night. The shop is quiet */
let air = null;
function orchestra() {
  const ac = new AudioContext(), R = ac.sampleRate, out = ac.createGain(), rnd = Math.random; out.gain.value = 0; out.connect(ac.destination);
  const make = (sec, f) => { const B = ac.createBuffer(1, Math.ceil(sec * R), R), d = B.getChannelData(0); f(d); return B; }, level = (d, v) => { let p = 0; for (const x of d) p = Math.max(p, Math.abs(x)); for (let i = 0; i < d.length; i++) d[i] *= v / p; };
  /* soft air: smooth noise, its end folded into its start */
  const AIR = make(6, d => { const n = d.length, z = R | 0, x = new Float32Array(n + z); let a = 0, b = 0; for (let i = 0; i < n + z; i++) { a += .02 * (rnd() * 2 - 1 - a); b += .06 * (a - b); x[i] = b; } for (let i = 0; i < n; i++) d[i] = i < z ? x[i] * Math.sqrt(i / z) + x[n + i] * Math.sqrt(1 - i / z) : x[i]; level(d, .9); });
  /* the bell of a cycle van: a thumb lever spins two clappers inside a steel dome. Trrring, trrring */
  const BELL = make(2.4, d => { const P = [[2290, 1, .42], [2312, .7, .38], [4730, .55, .22], [4778, .34, .20], [7640, .26, .10], [10900, .10, .05]]; for (const at of [.01, .52]) for (let k = 0; k < 9; k++) { const t0 = (at + k * .041 + rnd() * .004) * R | 0, v = [.45, .8, 1, .95, .9, .8, .65, .5, .35][k] * (.9 + rnd() * .2); for (const [f, a, q] of P) { const w = 6.28318 * f / R, h = rnd() * 6; for (let i = 0; i < q * 5 * R && t0 + i < d.length; i++) d[t0 + i] += v * a * Math.sin(w * i + h) * Math.exp(-i / R / q) * Math.min(1, i / 24); } } const n = d.length; for (let i = n - R * .3 | 0; i < n; i++) d[i] *= (n - i) / (R * .3); level(d, .9); });
  const s = ac.createBufferSource(), k = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = AIR; s.loop = true; k.type = 'lowpass'; k.frequency.value = 300; k.Q.value = .3; g.gain.value = 0; s.connect(k).connect(g).connect(out); s.start();
  const far = ac.createBiquadFilter(), fg = ac.createGain(); far.type = 'lowpass'; far.frequency.value = 500; far.Q.value = .2; fg.gain.value = 0; far.connect(fg).connect(out);
  const me = { ac, out, on: false, air: { f: k.frequency, g: g.gain }, fest: { f: far.frequency, g: fg.gain, node: null, B: null },
    bell() { if (ac.currentTime - (me.rang || -9) > 1.1) { me.rang = ac.currentTime; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = BELL; g.gain.value = .30; s.connect(g).connect(out); s.start(); } },
    /* the band begins when you come near and plays on for as long as you stay */
    band(go) { const f = me.fest; if (go && !f.node && f.B) { const n = f.node = ac.createBufferSource(); n.buffer = f.B; n.loop = true; n.loopStart = f.L; n.loopEnd = f.L * 2; n.connect(far); n.start(); } if (!go && f.node) { f.node.stop(ac.currentTime + 1.5); f.node = null; } } };
  setTimeout(() => festival(R, make, level, rnd).then(([B, L]) => { me.fest.B = B; me.fest.L = L; }), 900); return me;
}
/* Shakrain on the roofs of Old Dhaka: dhol, dhak, kanshi, mandira, dotara, khamak and harmonium in a swinging six-beat, a folk scale of seven notes with the flat seventh, claps, and the shout "bhokatta!" when a line is cut. The tune is our own */
async function festival(R, make, level, rnd) {
  const E = Math.round(R * .163) / R, L = E * 96, o = new OfflineAudioContext(2, Math.round(L * 2 * R), R), bus = o.createDynamicsCompressor(), room = o.createConvolver(), wet = o.createGain(), breathe = () => new Promise(r => setTimeout(r, 0)), TAU = 6.283185;
  bus.threshold.value = -15; bus.ratio.value = 2.6; bus.attack.value = .005; bus.release.value = .14; bus.connect(o.destination); wet.gain.value = .15; room.connect(wet).connect(bus);
  /* an open roof: a few early slaps off walls, almost no hall */
  { const n = .5 * R | 0, B = o.createBuffer(2, n, R); for (const c of [0, 1]) { const d = B.getChannelData(c); let a = 0; for (let i = 0; i < n; i++) { a += .4 * (rnd() * 2 - 1 - a); d[i] = a * .5 * Math.exp(-i / R / .11); } for (const [t, v] of [[.031, .7], [.067, .45], [.118, .25]]) d[(t + c * .006) * R | 0] += v; } room.buffer = B; }
  const strips = {}, strip = (k, pan, send) => { const S = o.createBuffer(1, Math.round(L * R), R), s = o.createBufferSource(), p = o.createStereoPanner(), w = o.createGain(); strips[k] = S.getChannelData(0); s.buffer = S; s.loop = true; p.pan.value = pan; w.gain.value = send; s.connect(p); p.connect(bus); p.connect(w).connect(room); s.start(); };
  for (const a of [['dhol', -.10, .35], ['dhak', .30, .5], ['brass', .42, .4], ['cups', -.38, .4], ['pluck', -.28, .3], ['reed', .12, .35], ['khamak', -.45, .3], ['folk', .05, 1]]) strip(...a);
  const hit = (k, B, t, v, rate = 1) => { const x = B.getChannelData(0), d = strips[k], n = d.length, m = Math.floor((x.length - 1) / rate), i0 = Math.round((t + L) * R); for (let i = 0; i < m; i++) { const p = i * rate, j = p | 0; d[(i0 + i) % n] += v * (x[j] + (x[j + 1] - x[j]) * (p - j)); } };
  /* a skin: modes, a pitch that moves while it rings (the heel of the hand pushes the bass skin up), and the touch of stick or finger */
  const skin = (sec, f, modes, tap, tq) => make(sec, d => { const h = modes.map(() => 0); let z = 0; for (let i = 0; i < d.length; i++) { const t = i / R, w = TAU * f(t) / R; let v = 0; modes.forEach(([m, a, q], j) => { h[j] += w * m; v += a * Math.sin(h[j]) * Math.exp(-t / q); }); const n = rnd() * 2 - 1; z += .5 * (n - z); d[i] = (v + tap * z * Math.exp(-t / tq)) * Math.min(1, i / 16) * Math.min(1, (d.length - i) / 400); } level(d, .9); });
  const GHE = skin(.42, t => 92 + 58 * Math.min(1, t / .13) ** 1.4, [[1, 1, .13], [2, .45, .09], [3, .2, .05]], .35, .005), GE = skin(.34, t => 104 + 40 * Math.exp(-t / .02), [[1, 1, .10], [1.6, .5, .06], [2.3, .3, .04]], .6, .005), NA = skin(.2, () => 392, [[1, .9, .045], [2, .8, .04], [3, .45, .03], [4.02, .3, .02]], 1.1, .004), TI = skin(.09, () => 520, [[1, .5, .014], [1.7, .5, .012], [2.6, .4, .01]], 1.6, .005);
  const KATHI = skin(.16, t => 236 + 60 * Math.exp(-t / .008), [[1, .9, .035], [1.62, .7, .028], [2.35, .5, .02], [3.4, .35, .014]], 1.8, .008); await breathe();
  const metal = (sec, P, noise) => make(sec, d => { let a = 0; for (let i = 0; i < d.length; i++) { const t = i / R, n = rnd() * 2 - 1; a += .5 * (n - a); let v = noise * (n - a) * Math.exp(-t / .006); for (const [f, g, q] of P) v += g * Math.sin(TAU * f * t) * Math.exp(-t / q); d[i] = v * Math.min(1, i / 10) * Math.min(1, (d.length - i) / 400); } level(d, .8); });
  /* kanshi: a flat brass plate held in the hand, so it says "kain" and stops */
  const KAIN = metal(.16, [[1510, .7, .040], [2370, 1, .036], [3340, .8, .030], [4480, .5, .022], [6150, .3, .015]], .9), NANA = metal(.09, [[1560, .6, .016], [2450, 1, .015], [3420, .7, .013], [5100, .4, .01]], 1.1), CUP = metal(.75, [[3180, 1, .20], [3204, .8, .18], [6890, .4, .08], [9400, .2, .04]], .5), SHUT = metal(.07, [[3180, 1, .012], [5200, .6, .01], [6890, .5, .008]], 1); await breathe();
  /* dotara: gut strings on a skin belly, a short dry pluck. khamak: one string whose tension the player pulls, "gub-gubaa" */
  const string = (f, sec, q, bend) => make(sec, d => { const N = Math.min(14, 7000 / f | 0), h = new Float64Array(N + 1); for (let i = 0; i < d.length; i++) { const t = i / R, w = TAU * f * bend(t) / R; let v = 0; for (let k = 1; k <= N; k++) { h[k] += w * k; v += Math.sin(h[k]) * Math.abs(Math.sin(k * .55)) / Math.pow(k, .75) * Math.exp(-t / (q / (1 + .32 * (k - 1)))); } d[i] = (v + (rnd() - .5) * 1.1 * Math.exp(-t / .003)) * Math.min(1, i / 12) * Math.min(1, (d.length - i) / 300); } level(d, .8); });
  const SA = 277.18, N = { S: 1, R: 9 / 8, G: 5 / 4, M: 4 / 3, P: 3 / 2, D: 5 / 3, n: 16 / 9, H: 2, r: 9 / 4, l: 5 / 6, p: 3 / 4 }, SONG = 'S-GG-M P--PDP M-GR-G M--G-- S-GG-M P--PDn D-PM-G R-GS-- P-DH-H H--nDP n-DP-M G-MP-- G-MP-D nD-PM- G-MR-G S-----'.replace(/ /g, ''), DO = {}; for (const c of new Set(SONG + 'pS')) if (c !== '-') { DO[c] = string(SA * N[c], .5, .20, () => 1); await breathe(); }
  const GUB = string(118, .42, .15, t => 1 + .75 * Math.sin(Math.min(1, t / .24) * Math.PI) ** 1.3), BAA = string(128, .5, .20, t => 1 + .95 * Math.min(1, t / .20)); await breathe();
  /* harmonium: two brass reeds a hair apart and one below, opened by the bellows */
  const wave = new Float32Array(2049); { for (let k = 1; k <= 18; k++) { const a = (1 / k) * (1 + 1.5 * Math.exp(-(((k * 300 - 1500) / 700) ** 2))) * (k % 2 ? 1 : .8); for (let i = 0; i <= 2048; i++) wave[i] += a * Math.sin(TAU * k * i / 2048 + k * k * .7); } level(wave, 1); }
  const reed = (f, t0, len, v) => { const d = strips.reed, n = d.length, m = (len + .07) * R | 0, i0 = Math.round((t0 + L) * R), P = [[f, .5], [f * 1.0022, .42], [f / 2 * .9992, .30]], h = [0, 700, 1300]; for (let i = 0; i < m; i++) { const t = i / R, e = Math.min(1, t / .022) * Math.min(1, Math.max(0, (len + .06 - t) / .055)) * (.94 + .06 * Math.sin(t * 24 + t0)); let x = 0; for (let j = 0; j < 3; j++) { h[j] = (h[j] + P[j][0] * 2048 / R) % 2048; const p = h[j] | 0; x += P[j][1] * (wave[p] + (wave[p + 1] - wave[p]) * (h[j] - p)); } d[(i0 + i) % n] += v * e * x; } };
  const CLAP = make(.12, d => { for (let k = 0; k < 14; k++) { const t0 = rnd() * .026 * R | 0, q = .007 + rnd() * .006, c = .2 + rnd() * .25; let a = 0, b = 0; for (let i = 0; t0 + i < d.length; i++) { const x = (rnd() * 2 - 1) * Math.exp(-i / R / q); a += c * (x - a); b += .07 * (x - b); d[t0 + i] += a - b; } } level(d, .8); }), BOOM = make(1.5, d => { let a = 0, b = 0; for (let i = 0; i < d.length; i++) { const t = i / R, k = .06 * Math.exp(-t / .3) + .012; a += k * (rnd() * 2 - 1 - a); b += k * 2 * (a - b); d[i] = b * Math.min(1, t / .003) * Math.exp(-t / .35); } level(d, .9); }); await breathe();
  /* a roof full of people: bho - kat - ta! Each voice is a buzz through the shape of the mouth */
  const shout = async at => { const V = { o: [470, 860, 2500], a: [760, 1280, 2600] }, seg = [['o', 0, .17], ['a', .20, .31], ['a', .39, 1.0]]; for (let v = 0; v < 16; v++) { const kid = v % 3 === 2, f0 = kid ? 270 + rnd() * 90 : 135 + rnd() * 75, late = rnd() * .09, size = kid ? 1.17 : 1, y = [[0, 0], [0, 0], [0, 0]], d = strips.folk, n = d.length, i0 = Math.round((at + late + L) * R), g = .5 + rnd() * .5; let h = rnd(); for (let i = 0; i < 1.12 * R; i++) { const t = i / R; let q = null; for (const s of seg) if (t >= s[1] && t < s[2] + .04) q = s; h += f0 * (1 + .30 * Math.min(1, t / .42) - .22 * Math.max(0, t - .55) + .012 * Math.sin(t * 34 + v)) / R; h -= h | 0; const e = q ? Math.min(1, (t - q[1]) / .014) * Math.min(1, Math.max(0, (q[2] + .04 - t) / (q[1] > .3 ? .30 : .035))) : 0, puff = q && q[1] ? Math.exp(-(t - q[1]) / .012) * 1.4 : 0, x = ((1 - 2 * h) * .8 + (rnd() * 2 - 1) * (.16 + puff)) * e, F = V[q ? q[0] : 'a']; let out = 0; for (let j = 0; j < 3; j++) { const r = Math.exp(-Math.PI * [90, 120, 190][j] / R), c = 2 * r * Math.cos(TAU * F[j] * size / R), z = (1 - r) * x * 2 + c * y[j][0] - r * r * y[j][1]; y[j][1] = y[j][0]; y[j][0] = z; out += z * [1, .8, .35][j]; } d[(i0 + i) % n] += out * g * .0125; } if (v % 4 === 3) await breathe(); } };
  /* the lilt: long, short, long. Dha dhin na, dha tin na */
  const lilt = [0, .10, .02, 0, .10, .02];
  for (let b = 0; b < 16; b++) { const T = b * 6 * E, four = b % 4 === 3, at = i => T + (i + lilt[i % 1 ? 0 : i % 6]) * E + rnd() * .004, v = () => .88 + rnd() * .22;
    hit('dhol', GE, at(0), .54 * v()); hit('dhol', GHE, at(b % 2 ? 4 : 5), .46 * v()); if (b % 2) hit('dhol', GE, at(1), .32 * v()); else hit('dhol', GHE, at(2), .30 * v());
    for (const [i, q] of [[0, .6], [2, .95], [3, .8], [5, .9]]) hit('dhol', NA, at(i), .34 * q * v()); for (const i of [1, 4, 4.5]) hit('dhol', TI, at(i), .24 * v());
    if (four) for (let i = 0; i < 12; i++) hit('dhak', KATHI, T + (3 + i * .25) * E, (.20 + i * .030) * v(), 1 + rnd() * .03); else for (const [i, q] of [[0, 1], [.5, .35], [1, .5], [2, .7], [3, .9], [3.5, .35], [4, .5], [5, .7]]) hit('dhak', KATHI, at(i), .34 * q * v(), .98 + rnd() * .05);
    for (const [B, i, q] of [[KAIN, 0, 1], [NANA, 1, .6], [NANA, 2, .7], [KAIN, 3, .85], [NANA, 4, .6], [NANA, 5, .7]]) hit('brass', B, at(i), .38 * q * v()); hit('cups', CUP, at(0), .13 * v()); hit('cups', SHUT, at(2), .16 * v()); hit('cups', CUP, at(3), .085 * v()); hit('cups', SHUT, at(5), .14 * v());
    hit('khamak', GUB, at(0), .26 * v()); hit('khamak', b % 2 ? BAA : GUB, at(3), .30 * v()); if (b > 7 || four) for (const i of [0, 3]) hit('folk', CLAP, at(i), .24 * v()); if (b % 4 === 0) await breathe(); }
  [...SONG].forEach((c, i) => { const t = (i + lilt[i % 6]) * E; if (c === '-') { hit('pluck', DO[i % 3 === 1 ? 'S' : 'p'], t, .15); return; } let n = 1; while (SONG[i + n] === '-') n++; hit('pluck', DO[c], t, .42); if (n > 1) hit('pluck', DO[c], t + E * .5, .20); reed(SA * N[c], t, n * E * .94, .24); });
  await breathe(); for (let b = 0; b < 16; b += 2) { reed(SA / 2, b * 6 * E, 12 * E, .06); reed(SA * .75, b * 6 * E, 12 * E, .045); } await shout(E * 45.2); await shout(E * 91.2); for (const [i, v, r] of [[20, .34, 1], [23, .22, 1.25], [68, .30, .9]]) hit('folk', BOOM, i * E, v, r);
  return [await o.startRendering(), L];
}
play = () => { };
function hear(u0, dt) {
  if (!air || !air.on) return; const a = air, n = a.ac.currentTime, set = (p, v, k) => p.setTargetAtTime(v, n, k), du = Math.abs(u - u0), go = clamp(du / Math.max(dt, .008) / 1.3), cross = x => (u0 < x) !== (u < x);
  /* the wind never stops dead: it settles to a breath when you stand still. Up the climb, on through the knot, gone before the shop; back over the city */
  const climb = 1 - sm(u, 5.9, 6.75), fly = sm(u, 12.45, 13.0) * (1 - sm(u, DUSK[0], DUSK[1])), t = fly ? Math.sin(trip(u).t * Math.PI) : 0, night = sm(u, ...DUSK), open = climb * (.45 + .55 * Math.min(1, alt(u) / 2)) + fly * (.5 + .5 * t) + night * .25, gust = .85 + .15 * Math.sin(n * .41) * Math.sin(n * .23 + 1), up = go > (a.go || 0);
  a.go = go; set(a.air.g, open * gust * (.42 + .58 * Math.pow(go, .8)) * .10, up ? .14 : .7); set(a.air.f, 300 + 480 * go, up ? .2 : .8);
  if (cross(10.12) || cross(GO[0] + .05) || cross(GO[0] + .52)) a.bell();
  /* heard from far off first, then you are among them. It leaves with the roof: silent once "Before you ask" is on screen */
  const near = sm(u, DUSK[0] + .1, DUSK[1] + .1), top = u > 19 ? $('footer h2').getBoundingClientRect().top / H : 9, least = top - (root.scrollHeight - H - scrollY) / H, read = sm(top, Math.max(.55, least + .05), 1.05); a.band(near > 0); set(a.fest.g, near * near * read * .27, .35); set(a.fest.f, 420 * Math.pow(30, near), .3);
}
const sound = on => { if (!air) { if (!on) return; air = orchestra(); } air.on = on; const n = air.ac.currentTime; if (on) air.ac.resume(); air.out.gain.cancelScheduledValues(n); air.out.gain.setTargetAtTime(on ? 1 : 0, n, on ? .2 : .06); clearTimeout(air.off); if (!on) air.off = setTimeout(() => air.on || air.ac.suspend(), 500); $$('.snd').forEach(e => { e.setAttribute('aria-pressed', on); e.querySelector('span').textContent = on ? 'Sound off' : 'Sound on'; }); };
$$('.snd').forEach(b => b.onclick = () => sound(!(air && air.on))); $('#start').addEventListener('click', () => { if (!air) sound(true); });
document.addEventListener('visibilitychange', () => { if (air && air.on) document.hidden ? air.ac.suspend() : air.ac.resume(); });
$('#still').onclick = e => { paused = !paused; const b = e.currentTarget; b.setAttribute('aria-pressed', paused); for (const e of [b, $('#still2')]) e.querySelector('span').textContent = paused ? 'Play motion' : 'Pause motion'; }; $('#still2').onclick = () => $('#still').click(); if (calm) $('#still').hidden = true;
window.__at = v => { scrollTo(0, v * H); u = v; dirty = true; }; window.__s = () => ({ u, W, H, res, gov, air, grow });
size(); if (location.hash && $(location.hash)) requestAnimationFrame(() => { scrollTo(0, where(location.hash)); u = scrollY / H; }); document.fonts?.ready.then(size); requestAnimationFrame(tick);
const at = +new URLSearchParams(location.search).get('at'); if (at) { history.scrollRestoration = 'manual'; requestAnimationFrame(() => __at(at)); }
})();
