// Her hareketin figür duruşu: t=0 başlangıç, t=1 tekrarın diğer ucu. Birimler metre, açılar derece.
// lead: 'ecc' önce indirme, 'con' önce kaldırma, 'loop' sürekli döngü, 'hold' sabit duruş.
const MOVES=(()=>{
const D=Math.PI/180,L=(a,b,t)=>a+(b-a)*t,L3=(a,b,t)=>a.map((v,i)=>L(v,b[i],t)),sin=a=>Math.sin(a*D),cos=a=>Math.cos(a*D),ss=(a,b,t)=>{t=Math.min(1,Math.max(0,(t-a)/(b-a)));return t*t*(3-2*t)};
// parmak ucu yere basılıyken ayak bileği konumu
const toe=(x,y,z,th)=>{const a=.076,b=-.13,c=cos(th),s=sin(th);return[x,y+.02+a*c-b*s,z+a*s+b*c]};
const stand={root:[0,.965,0],pitch:0,feet:[.13,.096,0],kp:[.15,0,1],ep:[.3,-.1,-1]};
const FA=.345;
const M={};
// ---------- üst A
M.bench={cam:[48,24,.72,3.2,-.1],lead:'ecc',mus:['chest'],sec:['fdelt','triceps'],
 eq(k){k.box(.3,.09,1.25,0,.405,-.38,'pad');k.box(.06,.36,.06,0,.18,.12);k.box(.06,.36,.06,0,.18,-.88);k.box(.4,.04,.08,0,.02,.12);k.box(.4,.04,.08,0,.02,-.88);for(const s of[1,-1]){k.box(.05,1.12,.05,s*.56,.56,-.78);k.box(.05,.04,.16,s*.56,1.06,-.72);k.box(.05,.04,.5,s*.56,.02,-.72)}return k.barbell(.2)},
 pose:t=>({root:[0,.565,0],pitch:-90,s2:-6,neck:4,feet:[.27,.096,.36],kp:[.25,1,.5],hands:L3([.37,1.16,-.53],[.37,.745,-.42],t),ep:[1,-1,.55]})};
M.row={cam:[62,12,.78,3.3,.05],lead:'con',mus:['lats','upback'],sec:['rdelt','biceps','lowback'],
 eq:k=>k.barbell(.2),
 pose:t=>({root:[0,.86,-.2],pitch:52,s2:-6,neck:-22,feet:[.14,.096,0],kp:[.15,0,1],hands:L3([.26,.54,.2],[.27,.83,.09],t),ep:[.35,.5,-1]})};
M.ohp={cam:[38,10,1.02,3.3,0],lead:'con',mus:['fdelt','sdelt'],sec:['triceps','traps'],
 eq(k){k.box(.34,.09,.4,0,.405,.06,'pad');k.box(.3,.8,.08,0,.86,-.2,'pad',-8);k.box(.08,.36,.4,0,.18,-.02);k.box(.5,.04,.6,0,.02,0);return k.dumbbells('x')},
 pose:t=>({root:[0,.565,0],pitch:-7,feet:[.24,.096,.43],kp:[.2,1,.5],hands:L3([.36,1.14,.05],[.17,1.78,-.02],t),ep:[1,-1,.35],neck:4})};
M.pulldown={cam:[142,12,1.12,3.5,.05],lead:'con',mus:['lats'],sec:['biceps','upback','rdelt'],
 eq(k){k.box(.36,.09,.38,0,.405,.02,'pad');k.box(.08,.36,.08,0,.18,0);k.box(.5,.04,1.1,0,.02,.35);k.box(.12,2.2,.1,0,1.1,.82);k.box(.1,.08,.8,0,2.2,.5);k.stack(.92);k.cyl([-.2,.72,.3],[.2,.72,.3],.055,'pad');k.box(.05,.68,.05,0,.36,.34);const bar=k.rod(.016),cb=k.rod(.006),e1=k.rod(.016),e2=k.rod(.016);
  return(p)=>{const[l,r]=p.hand,y=l.y+.02;bar.set([l.x+.04,y,l.z],[r.x-.04,y,r.z]);e1.set([l.x+.04,y,l.z],[l.x+.16,y-.06,l.z]);e2.set([r.x-.04,y,r.z],[r.x-.16,y-.06,r.z]);cb.set([0,y,l.z],[0,2.16,.13])}},
 pose:t=>({root:[0,.565,0],pitch:L(-2,-16,t),neck:L(-12,-4,t),feet:[.2,.096,.36],kp:[.15,1,.6],hands:L3([.36,1.72,.12],[.37,1.24,.09],t),ep:[.6,-1,-.25]})};
M.lateral={cam:[18,8,1.02,3.4,0],lead:'con',mus:['sdelt'],sec:['traps','fdelt'],
 eq:k=>k.dumbbells('z'),
 pose:t=>{const a=L(9,86,t);return{...stand,pitch:4,hands:[.195+.62*sin(a),1.52-.62*cos(a),.1+.06*(1-t)],ep:[.1,.35*t,-1]}}};
M.pushdown={cam:[68,10,1.12,3.3,.1],lead:'con',mus:['triceps'],sec:['forearm'],
 eq(k){k.box(.12,2.1,.1,0,1.05,.92);k.box(.1,.08,.42,0,2.1,.74);k.box(.6,.04,.6,0,.02,.86);k.stack(1.02);const bar=k.rod(.015),cb=k.rod(.006);return p=>{const[l,r]=p.hand;bar.set([l.x+.07,l.y,l.z],[r.x-.07,r.y,r.z]);cb.set([0,l.y,l.z],[0,2.06,.56])}},
 pose:t=>{const a=L(112,14,t);return{...stand,root:[0,.955,-.05],pitch:11,neck:-6,hands:[.13,1.165-FA*cos(a),.05+FA*sin(a)],ep:[.35,-.35,-1]}}};
// ---------- alt A
M.squat={cam:[55,10,.92,3.6,0],lead:'ecc',mus:['quads','glutes'],sec:['adduct','lowback','hams'],
 eq(k){for(const s of[1,-1]){k.box(.07,1.75,.07,s*.6,.87,-.62);k.box(.07,.05,.7,s*.6,.03,-.5)}k.box(1.2,.07,.07,0,1.72,-.62);return k.barbell(.225,p=>p.pt('chest',[0,1.575,-.125]))},
 pose:t=>({root:L3([0,.962,-.02],[0,.5,-.25],t),pitch:L(6,40,t),s1:L(0,-4,t),s2:L(0,-8,t),neck:L(0,-26,t),feet:[.21,.096,0],fy:18,kp:[.42,0,1],hloc:['chest',[.37,1.56,-.1]],ep:[.35,-1,-.5]})};
M.kickback={cam:[118,8,.92,3.5,.08],lead:'con',mus:['glutes'],sec:['hams'],
 eq(k){k.box(.12,2.1,.1,0,1.05,.86);k.box(.6,.04,.6,0,.02,.8);k.stack(.96);for(const s of[1,-1])k.cyl([s*.18,1.12,.7],[s*.18,1.36,.7],.018,'bar');k.cyl([-.2,1.24,.78],[.2,1.24,.78],.02);const cb=k.rod(.006),cf=k.rod(.05,'plate');return p=>{const a=p.ank[0],n=p.knee[0].clone().sub(a).normalize(),t=a.clone().addScaledVector(n,.09),b=a.clone().addScaledVector(n,.03);cf.set([b.x,b.y,b.z],[t.x,t.y,t.z]);cb.set([a.x,a.y+.05,a.z],[0,.14,.8])}},
 pose:t=>{const a=L(-9,40,t);return{root:[0,.94,-.06],pitch:L(20,27,t),neck:-16,feet:{L:[.1,.925-.835*cos(a),-.05-.835*sin(a)],R:[-.1,.096,-.02]},ffL:L(0,12,t),kp:[.05,0,1],hands:[.18,1.24,.68],ep:[.6,-1,-.1]}}};
M.legpress={cam:[66,14,.72,3.6,.15],lead:'ecc',mus:['quads'],sec:['glutes','adduct'],
 eq(k){k.box(.44,.1,.8,0,.56,-.47,'pad',45);k.box(.44,.1,.36,0,.16,-.02,'pad',-14);k.box(.5,.05,1.7,0,.03,.15);for(const s of[1,-1]){k.cyl([s*.32,.1,.1],[s*.32,1.3,1.3],.028);k.cyl([s*.32,1.3,1.3],[s*.32,.05,1.0],.028);k.cyl([s*.3,.3,-.02],[s*.3,.42,.06],.016)}
  const g=k.group();k.box(.56,.5,.05,0,0,.045,'steel',0,g);for(const s of[1,-1])for(let i=0;i<2;i++)k.disc(.2,.045,s*(.36+i*.05),0,.12,g);
  return p=>{const a=p.ank[0];g.position.set(0,a.y+.07+.02,a.z+.07-.02);g.rotation.x=-45*D}},
 pose:t=>{const d=L(.84,.46,t);return{root:[0,.32,-.1],pitch:-45,s1:4,neck:14,feet:[.17,.32+d*.707,-.1+d*.707],fp:-135,kp:[.35,.8,-.5],hands:[.3,.42,.06],ep:[.6,.1,-1]}}};
M.legcurl={cam:[112,20,.72,3.4,.05],lead:'con',mus:['hams'],sec:['calves','glutes'],
 eq(k){k.box(.42,.1,1.5,0,.62,.32,'pad');k.box(.08,.56,.08,0,.28,.8);k.box(.08,.56,.08,0,.28,-.2);k.box(.5,.05,1.5,0,.03,.3);for(const s of[1,-1])k.cyl([s*.19,.5,.76],[s*.27,.5,.76],.018);const pad=k.rod(.05,'pad'),a1=k.rod(.022),a2=k.rod(.022);
  return p=>{const[l,r]=p.ank,y=(l.y+r.y)/2,z=(l.z+r.z)/2,c=p.ca;const o=[c[1]*.1,c[2]*.1];pad.set([.2,y+o[0],z+o[1]],[-.2,y+o[0],z+o[1]]);a1.set([.24,.72,-.44],[.24,y+o[0],z+o[1]]);a2.set([-.24,.72,-.44],[-.24,y+o[0],z+o[1]])}},
 pose:t=>{const a=L(6,112,t);return{root:[0,.79,0],pitch:90,neck:-20,feet:[.12,.745+.43*sin(a),-.47-.43*cos(a)],ff:10,kp:[0,-1,-.15],hands:[.23,.52,.76],ep:[1,-.2,.2],ca:[0,cos(a),sin(a)]}}};
M.calf={cam:[132,10,1.0,3.5,0],lead:'con',mus:['calves'],sec:[],
 eq(k){k.box(.7,.12,.3,0,.06,.24);k.box(.8,.04,.9,0,.02,.35);k.box(.14,2,.1,0,1,.72);k.stack(.84);const g=k.group();for(const s of[1,-1]){k.box(.11,.09,.34,s*.17,0,.02,'pad',0,g);k.box(.05,.05,.6,s*.17,.06,.36,'steel',0,g)}k.box(.4,.05,.06,0,.06,.64,'steel',0,g);return p=>{const q=p.pt('chest',[0,1.635,-.01]);g.position.set(0,q.y,q.z)}},
 pose:t=>{const th=L(-16,36,t),f=toe(.1,.12,.12,th);return{root:[0,f[1]+.866,f[2]*.5+.005],pitch:1,feet:f,fp:th,kp:[.1,0,1],hands:[.2,f[1]+1.44,.36],ep:[.5,-1,-.1]}}};
M.plank={cam:[62,6,.3,3.7,-.02],lead:'hold',mus:['abs'],sec:['obl','fdelt','glutes'],
 eq(k){k.box(.7,.015,2.2,0,.008,-.05,'pad')},
 pose:t=>({root:[0,.262+.006*t,-.02],pitch:82,s1:3,s2:2,neck:-12,feet:toe(.09,.02,-.925,78),fp:78,kp:[0,-1,.4],hands:[.13,.062,.78],ep:[.25,-1,-.55]})};
// ---------- üst B
M.incline={cam:[42,16,.86,3.2,-.1],lead:'ecc',mus:['chest','fdelt'],sec:['triceps'],
 eq(k){k.box(.32,.09,.36,0,.4,.06,'pad',-6);k.box(.3,.09,.95,0,.69,-.5,'pad',33);k.box(.07,.36,.07,0,.18,.05);k.box(.07,.66,.07,0,.33,-.6);k.box(.07,.05,1.1,0,.03,-.3);k.box(.44,.05,.08,0,.03,.2);k.box(.44,.05,.08,0,.03,-.8);return k.dumbbells('x')},
 pose:t=>({root:[0,.555,0],pitch:-57,s2:-5,neck:6,feet:[.25,.096,.4],kp:[.2,1,.5],hands:L3([.17,1.48,-.36],[.4,.99,-.36],t),ep:[1,-1,.2]})};
M.cablerow={cam:[128,14,.78,3.5,.2],lead:'con',mus:['upback','lats'],sec:['biceps','rdelt','lowback'],
 eq(k){k.box(.34,.09,.8,0,.345,-.02,'pad');k.box(.08,.3,.6,0,.15,0);k.box(.5,.04,2,0,.02,.5);k.box(.5,.34,.04,0,.3,.865,'steel',-20);k.box(.12,1.3,.1,0,.65,1.32);k.stack(1.42,1);const cb=k.rod(.006),h1=k.rod(.014),h2=k.rod(.014);return p=>{const[l,r]=p.hand,c=[0,l.y,l.z+.13];h1.set([l.x,l.y,l.z],c);h2.set([r.x,r.y,r.z],c);cb.set(c,[0,.72,1.28])}},
 pose:t=>({root:[0,.495,0],pitch:L(16,-5,t),s2:L(6,-7,t),neck:L(-12,0,t),feet:[.13,.3,.76],fp:-20,kp:[.15,1,.1],hands:L3([.05,.84,.72],[.075,.73,.21],t),ep:[.45,-.5,-1]})};
M.fly={cam:[20,8,1.08,4.5,.1],lead:'con',mus:['chest'],sec:['fdelt'],
 eq(k){for(const s of[1,-1]){k.box(.1,2.1,.12,s*1.15,1.05,-.12);k.box(.4,.04,.6,s*1.15,.02,-.12);k.box(.18,.8,.14,s*1.15,.45,-.26,'plate')}k.box(2.3,.08,.08,0,2.12,-.12);const a=k.rod(.006),b=k.rod(.006),h1=k.rod(.016),h2=k.rod(.016);return p=>{const[l,r]=p.hand;a.set([l.x,l.y,l.z],[1.1,1.85,-.1]);b.set([r.x,r.y,r.z],[-1.1,1.85,-.1]);h1.set([l.x,l.y-.06,l.z],[l.x,l.y+.06,l.z]);h2.set([r.x,r.y-.06,r.z],[r.x,r.y+.06,r.z])}},
 pose:t=>{const a=L(82,14,t);return{root:[0,.94,-.05],pitch:12,neck:-6,feet:{L:[.12,.096,.16],R:[-.13,.096,-.3]},fpR:10,kp:[.1,0,1],hands:[.1+.6*sin(a)-.1*t,L(1.38,1.18,t),.13+.55*cos(a)],ep:[1,-.35,-.6]}}};
M.facepull={cam:[150,12,1.18,3.4,.1],lead:'con',mus:['rdelt','upback'],sec:['traps','sdelt'],
 eq(k){k.box(.12,2.1,.1,0,1.05,1.3);k.box(.6,.04,.5,0,.02,1.3);k.stack(1.42);k.box(.1,.08,.14,0,1.62,1.2);const a=k.rod(.012,'pad'),b=k.rod(.012,'pad'),cb=k.rod(.006);return p=>{const[l,r]=p.hand,c=[0,1.62,Math.max(l.z+.16,.3)];a.set([l.x,l.y,l.z],c);b.set([r.x,r.y,r.z],c);cb.set(c,[0,1.62,1.14])}},
 pose:t=>({root:[0,.95,-.05],pitch:L(4,-3,t),feet:{L:[.13,.096,.14],R:[-.13,.096,-.22]},kp:[.1,0,1],hands:L3([.07,1.56,.62],[.31,1.7,.15],t),ep:[1,L(-.3,.12,t),-.45]})};
M.curl={cam:[36,10,1.05,3.3,0],lead:'con',mus:['biceps'],sec:['forearm'],
 eq:k=>k.dumbbells('x'),
 pose:t=>{const a=L(8,136,t);return{...stand,hands:[.265,1.215-FA*cos(a),.01+FA*sin(a)],ep:[.12,-.3,-1]}}};
M.overhead={cam:[118,12,1.12,3.5,0],lead:'con',mus:['triceps'],sec:['forearm'],
 eq(k){k.box(.36,.09,.42,0,.405,.04,'pad');k.box(.3,.42,.08,0,.68,-.2,'pad',-6);k.box(.08,.36,.4,0,.18,0);k.box(.5,.04,.6,0,.02,0);return k.dumbbell1()},
 pose:t=>{const a=L(118,8,t);return{root:[0,.565,0],pitch:0,feet:[.22,.096,.4],kp:[.15,1,.5],hands:[.045,1.415+.33*cos(a),.0-.33*sin(a)],ep:[.45,.75,1],neck:5}}};
// ---------- alt B
M.seatedcurl={cam:[74,3,.76,3.4,.15],lead:'con',mus:['hams'],sec:['calves'],
 eq(k){k.box(.42,.1,.42,0,.52,.06,'pad');k.box(.38,.75,.09,0,.95,-.23,'pad',-13);k.box(.1,.5,.4,0,.25,0);k.box(.5,.05,.9,0,.03,0);k.cyl([-.24,.8,.27],[.24,.8,.27],.05,'pad');for(const s of[1,-1])k.cyl([s*.25,.8,.27],[s*.25,.5,.1],.02);const pad=k.rod(.05,'pad'),a1=k.rod(.022),a2=k.rod(.022);return p=>{const[l,r]=p.ank,c=p.ca,y=(l.y+r.y)/2-c[1]*.095+.05*c[2],z=(l.z+r.z)/2-c[2]*.095-.05*c[1];pad.set([.2,y,z],[-.2,y,z]);a1.set([.25,.62,.44],[.25,y,z]);a2.set([-.25,.62,.44],[-.25,y,z])}},
 pose:t=>{const a=L(6,98,t);return{root:[0,.665,0],pitch:-13,neck:8,feet:[.12,.65-.43*sin(a),.45+.43*cos(a)],ff:-10,kp:[0,1,.35],hands:[.25,.78,.2],ep:[.6,-.2,-1],ca:[0,cos(a),sin(a)]}}};
M.lunge={cam:[66,8,.88,3.6,-.15],lead:'ecc',mus:['quads','glutes'],sec:['hams','adduct'],
 eq:k=>k.dumbbells('z'),
 pose:t=>{const r=L3([0,.962,0],[0,.52,-.33],t),th=L(0,56,ss(.1,.8,t)),b=toe(-.11,0,L(.13,-.72,ss(0,.9,t)),th);b[1]+=.09*Math.sin(Math.PI*Math.min(1,t/.9));return{root:r,pitch:L(1,9,t),neck:L(0,-5,t),feet:{L:[.11,.096,0],R:b},fpR:th,kp:[.08,0,1],hands:[.27,r[1]-.09+.02*t,r[2]+.02+.09*t],ep:[.3,0,-1]}}};
M.hipthrust={cam:[60,7,.5,3.3,0],lead:'con',mus:['glutes'],sec:['hams','quads'],
 eq(k){k.box(1.1,.12,.36,0,.38,-.6,'pad');k.box(1,.32,.3,0,.16,-.6);return k.barbell(.16,p=>p.pt('pelvis',[0,.975,.155]))},
 pose:t=>{const p=L(-52,-90,t),y=.555,z=-.5;return{root:[0,y-.46*cos(p),z-.46*sin(p)],pitch:p,neck:L(20,34,t),feet:[.18,.096,.42],fy:8,kp:[.2,1,.4],hloc:['pelvis',[.32,.98,.17]],ep:[1,.1,-.5]}}};
M.legext={cam:[58,10,.78,3.4,.15],lead:'con',mus:['quads'],sec:[],
 eq(k){k.box(.42,.1,.5,0,.52,.12,'pad');k.box(.38,.75,.09,0,.95,-.23,'pad',-13);k.box(.1,.5,.4,0,.25,0);k.box(.5,.05,.9,0,.03,0);for(const s of[1,-1])k.cyl([s*.27,.52,.1],[s*.27,.62,.1],.018);const pad=k.rod(.05,'pad'),a1=k.rod(.022),a2=k.rod(.022);return p=>{const[l,r]=p.ank,c=p.ca,y=(l.y+r.y)/2+c[1]*.085+.03*c[2],z=(l.z+r.z)/2+c[2]*.085-.03*c[1];pad.set([.2,y,z],[-.2,y,z]);a1.set([.25,.62,.44],[.25,y,z]);a2.set([-.25,.62,.44],[-.25,y,z])}},
 pose:t=>{const a=L(84,4,t);return{root:[0,.665,0],pitch:-13,neck:8,feet:[.12,.65-.43*sin(a),.45+.43*cos(a)],ff:-12,kp:[0,1,.35],hands:[.27,.66,.1],ep:[.5,0,-1],ca:[0,cos(a),sin(a)]}}};
M.seatedcalf={cam:[108,8,.72,3.3,.1],lead:'con',mus:['calves'],sec:[],
 eq(k){k.box(.4,.1,.42,0,.5,.02,'pad');k.box(.1,.45,.3,0,.22,0);k.box(.6,.1,.2,0,.05,.6);k.box(.5,.04,.9,0,.02,.2);const pad=k.rod(.05,'pad'),arm=k.rod(.025),g=k.group();k.disc(.18,.05,0,0,0,g);k.disc(.18,.05,.06,0,0,g);return p=>{const y=p.knee[0].y+.11,z=p.knee[0].z-.05;pad.set([.22,y,z],[-.22,y,z]);arm.set([0,y,z],[0,y+.02,z+.42]);g.position.set(-.03,y+.02,z+.36)}},
 pose:t=>{const th=L(-16,32,t),f=toe(.12,.1,.6,th);return{root:[0,.655,0],pitch:2,feet:f,fp:th,kp:[0,1,.5],hands:[.13,f[1]+.62,.36],ep:[.6,-.6,-.5]}}};
M.crunch={cam:[70,16,.32,3.0,0],lead:'con',mus:['abs'],sec:['obl'],
 eq(k){k.box(.75,.03,1.9,0,.015,-.1,'pad')},
 pose:t=>({root:[0,.15,0],pitch:-90,s1:L(0,17,t),s2:L(0,27,t),neck:L(6,14,t),feet:[.15,.126,.5],kp:[.05,1,.2],hloc:['head',[.115,1.8,.0]],ep:[1,.05,-.1]})};
// ---------- kardiyo
const gait=(ph,st,lift)=>{ph=((ph%1)+1)%1;if(ph<.6){const u=ph/.6;return{z:L(st,-st,u),y:.1*ss(.72,1,u)*.75,p:u<.18?L(-16,0,u/.18):L(0,42,ss(.6,1,u))}}const u=(ph-.6)/.4;return{z:L(-st,st,ss(0,1,u)),y:.075*(1-u)+lift*Math.sin(Math.PI*u),p:L(42,-16,ss(0,.9,u))}};
const walk=(ph,st,inc,lean)=>{const l=gait(ph,st,.05),r=gait(ph+.5,st,.05),k=Math.tan(inc*D),bob=.012*Math.cos(ph*4*Math.PI),a=26*Math.cos(ph*2*Math.PI),h=(x,a)=>[x,1.5-.635*cos(a)+.05*Math.max(0,sin(a)),.03+.6*sin(a)];
 return{root:[0,.925+bob,0],pitch:lean,neck:-lean*.6,feet:{L:[.09,.096+l.y+l.z*k,l.z],R:[-.09,.096+r.y+r.z*k,r.z]},fpL:l.p-inc,fpR:r.p-inc,kp:[.05,0,1],hands:{L:h(.27,-a),R:h(-.27,a)},ep:[.2,-.1,-1]}};
const stripes=(k,y,n,gap,inc)=>{const g=[...Array(n)].map(()=>k.box(.5,.004,.03,0,y,0,'pad'));return(ph,v)=>g.forEach((m,i)=>{const z=((i*gap-ph*v)%(n*gap)+n*gap)%(n*gap)-n*gap/2;m.position.z=z;m.position.y=y+z*Math.tan(inc*D);m.rotation.x=-inc*D})};
M.treadmill={cam:[58,10,.98,3.8,0],lead:'loop',dur:1.15,mus:['calves','glutes'],sec:['hams','quads'],
 eq(k){const m=(x,y,z,...a)=>k.box(...a,x,y+z*Math.tan(7*D),z,'steel',-7);m(0,-.055,0,.72,.09,1.75);for(const s of[1,-1]){m(s*.33,.01,0,.07,.05,1.75);k.cyl([s*.34,.1,.75],[s*.34,1.2,.9],.03);k.cyl([s*.34,1.08,.88],[s*.34,1.02,.45],.022)}k.box(.7,.26,.05,0,1.28,.92,'steel',-25);const f=stripes(k,-.004,5,1.1/3,7);return(p,ph)=>f(ph,1.1)},
 pose:t=>{const w=walk(t,.33,7,7);return w}};
M.walk={cam:[52,8,.98,3.7,0],lead:'loop',dur:1.05,mus:['calves','glutes'],sec:['hams','quads'],
 eq(k){const f=stripes(k,.003,6,.4,0);return(p,ph)=>f(ph,1.2)},pose:t=>walk(t,.36,0,3)};
M.bike={cam:[66,10,.9,3.7,.05],lead:'loop',dur:1.0,mus:['quads'],sec:['glutes','calves','hams'],
 eq(k){k.box(.17,.07,.28,0,.905,-.24,'pad');k.cyl([0,.88,-.24],[0,.36,.02],.03);k.cyl([0,.36,.1],[0,1.05,.5],.035);k.cyl([0,.36,.1],[0,.05,-.45],.035);k.cyl([0,.42,.14],[0,.05,.75],.035);k.cyl([-.25,.04,-.45],[.25,.04,-.45],.03);k.cyl([-.25,.04,.75],[.25,.04,.75],.03);k.cyl([-.25,1.08,.5],[.25,1.08,.5],.018);k.box(.2,.14,.03,0,1.2,.58,'steel',-30);k.disc(.23,.05,0,.36,.55);
  const c1=k.rod(.016),c2=k.rod(.016),p1=k.box(.09,.02,.1,0,0,0,'pad'),p2=k.box(.09,.02,.1,0,0,0,'pad');return(p,ph)=>{for(const[i,c,q]of[[0,c1,p1],[1,c2,p2]]){const s=i?-1:1,a=(ph+(i?.5:0))*2*Math.PI,y=.34+.165*Math.cos(a),z=.1+.165*Math.sin(a);c.set([s*.05,.34,.1],[s*.06,y,z]);q.position.set(s*.11,y,z)}}},
 pose:t=>{const f=(s,o)=>{const a=(t+o)*2*Math.PI;return[s*.11,.34+.165*Math.cos(a)+.115,.1+.165*Math.sin(a)-.06]},q=o=>8+10*Math.sin((t+o)*2*Math.PI-.6);return{root:[0,1.045,-.25],pitch:30,s2:6,neck:-20,feet:{L:f(1,0),R:f(-1,.5)},fpL:q(0),fpR:q(.5),kp:[.05,.5,1],hands:[.21,1.1,.5],ep:[.4,-1,-.3]}}};
M.elliptical={cam:[60,9,1.04,4.3,.05],lead:'loop',dur:1.15,mus:['quads','glutes'],sec:['hams','calves'],
 eq(k){k.box(.12,.07,1.9,0,.05,.05);k.box(.6,.05,.09,0,.03,-.88);k.box(.6,.05,.09,0,.03,.98);k.disc(.31,.12,0,.42,.72);k.cyl([0,.1,.55],[0,1.32,.62],.035);k.box(.24,.16,.04,0,1.4,.62,'steel',-25);k.cyl([-.27,.74,.6],[.27,.74,.6],.022);const S=[1,-1].map(()=>({f:k.box(.14,.03,.36,0,0,0,'pad'),b:k.rod(.022,'steel'),r:k.rod(.02,'steel'),h:k.rod(.018)}));
  return p=>S.forEach((q,i)=>{const s=i?-1:1,a=p.ank[i],h=p.hand[i],y=a.y-.115;q.f.position.set(a.x,y,a.z+.06);const x=s*.27,pz=.6-(h.z-.6)*.62,py=.3;q.b.set([a.x,y-.03,a.z+.2],[x,py,pz]);q.b.position.y-=0;q.r.set([a.x,y-.03,a.z-.1],[s*.12,.12,-.84]);const d=[h.x-x,h.y-.74,h.z-.6];q.h.set([x,py,pz],[h.x+d[0]*.1,h.y+d[1]*.12,h.z+d[2]*.12])})},
 pose:t=>{const f=(s,o)=>{const a=-(t+o)*2*Math.PI;return[s*.11,.4+.075*Math.sin(a),.0+.2*Math.cos(a)]},h=(s,o)=>[s*.25,1.5,.42-.13*Math.cos(-(t+o)*2*Math.PI)],q=o=>10-10*Math.cos((t+o)*2*Math.PI);return{root:[0,1.215+.01*Math.cos(t*4*Math.PI),-.02],pitch:5,neck:-3,feet:{L:f(1,0),R:f(-1,.5)},fpL:q(0),fpR:q(.5),kp:[.06,0,1],hands:{L:h(1,0),R:h(-1,.5)},ep:[.5,-1,-.3]}}};
return M})();
