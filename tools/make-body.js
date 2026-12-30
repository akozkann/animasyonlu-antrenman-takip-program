// Vücut modelini üretir: kas/kemik hacimlerini yumuşak birleştirir, yüzey ağına çevirir,
// kemik ağırlıklarını ve kas bölgelerini hesaplar. Çıktı: ../body.json
const fs=require('fs'),path=require('path');
const add=(a,b,s=1)=>[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s],sub=(a,b)=>add(a,b,-1),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.hypot(...a);
const nrm=a=>{const l=len(a)||1;return a.map(v=>v/l)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const J=require('../joints.js');
const MUS=['chest','fdelt','sdelt','rdelt','biceps','triceps','forearm','lats','traps','upback','lowback','abs','obl','glutes','quads','hams','calves','adduct'];
const prims=[];
// e: elipsoit (merkez, yarıçaplar, eksen=uzun yön), c: koni kapsül
function E(c,r,m,ax,k){for(const s of [1,-1]){if(s<0&&Math.abs(c[0])<1e-6)continue;
  const C=[c[0]*s,c[1],c[2]],Y=nrm(ax?[ax[0]*s,ax[1],ax[2]]:[0,1,0]);let Z=nrm(sub([0,0,1],Y.map(v=>v*Y[2])));const X=cross(Y,Z);
  prims.push({t:0,c:C,r,X,Y,Z,m,k:k||.022,s,R:Math.max(...r)})}}
function C(a,b,r1,r2,k){for(const s of [1,-1]){if(s<0&&Math.abs(a[0])+Math.abs(b[0])<1e-6)continue;
  prims.push({t:1,a:[a[0]*s,a[1],a[2]],b:[b[0]*s,b[1],b[2]],r1,r2,k:k||.025,s})}}
const S=J.sh,El=J.el,W=J.wr,H=J.hip,K=J.kn,A=J.an,ad=nrm(sub(El,S)),ld=nrm(sub(K,H));
const arm=(t,z=0,o=0)=>{const p=add(S,ad,t);const out=[ -ad[1],ad[0],0];return add([p[0],p[1],p[2]+z],out,o)};
const leg=(t,z=0,o=0)=>{const p=add(H,ld,t);const out=[-ld[1],ld[0],0];return add([p[0],p[1],p[2]+z],out,o)};
// gövde
E([0,1.0,-.003],[.168,.108,.112],null,null,.04);
E([0,1.14,.008],[.156,.155,.114],null,null,.04);
E([0,1.37,-.006],[.176,.195,.124],null,null,.04);
C([0,1.54,-.022],[0,1.69,0],.078,.068,.04);
C([0.02,1.52,-.02],[.17,1.525,-.02],.05,.05,.035);
E([0,1.79,.012],[.083,.116,.101],null,null,.02);E([0,1.728,.042],[.062,.055,.06],null,null,.03);
E([0,1.775,.115],[.011,.02,.014],null,null,.016);E([.084,1.785,0],[.01,.028,.018],null,null,.008);
// gövde kasları
E([.076,1.438,.072],[.098,.082,.048],'chest',[-.35,1,-.12],.02);
for(const [y,h] of [[1.27,.034],[1.2,.034],[1.13,.036],[1.055,.045]])E([.034,y,.099],[.033,h,.025],'abs',null,.009);
E([.13,1.13,.024],[.036,.105,.072],'obl',null,.02);
E([.126,1.335,-.064],[.063,.155,.054],'lats',[.22,1,0],.02);
E([.08,1.575,-.035],[.042,.115,.042],'traps',[-1,.62,0],.025);
E([.035,1.47,-.1],[.045,.11,.03],'traps',[.25,1,.1],.018);
E([.085,1.42,-.103],[.045,.075,.026],'upback',[.35,1,0],.016);
E([.037,1.13,-.092],[.032,.14,.03],'lowback',null,.015);
E([.085,.965,-.078],[.086,.097,.074],'glutes',[.15,1,0],.018);
// omuz ve kol
E([S[0]+.016,S[1]-.012,.036],[.047,.078,.047],'fdelt',[.6,-1,0],.014);
E([S[0]+.045,S[1]-.012,-.006],[.052,.084,.053],'sdelt',[.75,-1,0],.014);
E([S[0]+.016,S[1]-.012,-.048],[.047,.078,.047],'rdelt',[.6,-1,0],.014);
C(S,El,.056,.045);
E(arm(.175,.02),[.043,.105,.041],'biceps',ad,.014);
E(arm(.16,-.024,.004),[.049,.125,.043],'triceps',ad,.014);
C(El,W,.044,.031);
E(arm(.385,.004,.006),[.049,.1,.044],'forearm',ad,.018);
E(add(W,ad,.07),[.043,.052,.04],null,ad,.015);E(add(add(W,ad,.055),[0,0,.034]),[.014,.034,.014],null,ad,.01);
// bacak
C(H,K,.09,.056,.03);
E(leg(.2,.036,.012),[.072,.205,.057],'quads',ld,.018);E(leg(.33,.03,-.03),[.032,.085,.034],'quads',ld,.014);E(leg(.3,.018,.045),[.028,.12,.04],'quads',ld,.014);
E(leg(.235,-.036),[.068,.185,.053],'hams',ld,.016);
E(leg(.13,-.002,-.045),[.04,.12,.056],'adduct',ld,.02);
E(leg(.452,.022),[.038,.045,.034],null,ld,.018);
C(K,A,.051,.036);
E(leg(.575,-.026,-.016),[.04,.12,.048],'calves',ld,.012);E(leg(.565,-.024,.018),[.038,.11,.045],'calves',ld,.012);
// ayakkabı
C([A[0],.04,-.035],[A[0]+.012,.034,.15],.042,.043,.02);E([A[0]+.008,.05,.055],[.046,.04,.1],null,null,.025);C([A[0],.05,-.015],A,.042,.038,.02);
function dp(p,q){if(q.t===0){const d=sub(p,q.c);const x=dot(d,q.X),y=dot(d,q.Y),z=dot(d,q.Z),r=q.r;const k0=Math.hypot(x/r[0],y/r[1],z/r[2]),k1=Math.hypot(x/r[0]**2,y/r[1]**2,z/r[2]**2);return k1<1e-6?-Math.min(...r):k0*(k0-1)/k1}
  const ab=sub(q.b,q.a);let t=dot(sub(p,q.a),ab)/dot(ab,ab);t=t<0?0:t>1?1:t;return len(sub(p,add(q.a,ab,t)))-(q.r1+(q.r2-q.r1)*t)}
function sdf(p){let d=1;for(const q of prims){if(Math.abs(p[0])>.12&&p[0]*q.s<0&&(q.t?q.a[0]:q.c[0])!==0)continue;const e=dp(p,q),k=q.k;const h=Math.max(k-Math.abs(d-e),0)/k;d=Math.min(d,e)-h*h*k*.25}
  return Math.max(d,.004-p[1])}
// surface nets
const h=+process.argv[2]||.0125,mn=[-.76,-.02,-.2],mx=[.76,1.95,.27],n=[0,1,2].map(i=>Math.ceil((mx[i]-mn[i])/h)+1);
const ix=(i,j,k)=>i+n[0]*(j+n[1]*k),V=new Float32Array(n[0]*n[1]*n[2]);
for(let k=0;k<n[2];k++)for(let j=0;j<n[1];j++)for(let i=0;i<n[0];i++)V[ix(i,j,k)]=sdf([mn[0]+i*h,mn[1]+j*h,mn[2]+k*h]);
const vid=new Int32Array(V.length).fill(-1),P=[],F=[];
const cs=[...Array(8)].map((_,c)=>[c&1,c>>1&1,c>>2&1]),es=[];for(let a=0;a<8;a++)for(const b of [1,2,4])if(!(a&b))es.push([a,a|b]);
for(let k=0;k<n[2]-1;k++)for(let j=0;j<n[1]-1;j++)for(let i=0;i<n[0]-1;i++){const v=cs.map(c=>V[ix(i+c[0],j+c[1],k+c[2])]);const s=v.filter(x=>x<0).length;if(!s||s===8)continue;
  let q=[0,0,0],m=0;for(const [a,b] of es)if(v[a]<0!==v[b]<0){const t=v[a]/(v[a]-v[b]);for(let d=0;d<3;d++)q[d]+=cs[a][d]+(cs[b][d]-cs[a][d])*t;m++}
  vid[ix(i,j,k)]=P.length;P.push([mn[0]+(i+q[0]/m)*h,mn[1]+(j+q[1]/m)*h,mn[2]+(k+q[2]/m)*h])}
const st=[1,n[0],n[0]*n[1]];
for(let k=1;k<n[2]-1;k++)for(let j=1;j<n[1]-1;j++)for(let i=1;i<n[0]-1;i++){const o=ix(i,j,k);for(let d=0;d<3;d++){const a=V[o]<0,b=V[o+st[d]]<0;if(a===b)continue;const u=st[(d+1)%3],w=st[(d+2)%3];
  const q=[vid[o],vid[o-u],vid[o-u-w],vid[o-w]];if(!a)q.reverse();F.push(q[0],q[1],q[2],q[0],q[2],q[3])}}
const grad=p=>{const e=.004;return nrm([0,1,2].map(d=>{const a=[...p],b=[...p];a[d]+=e;b[d]-=e;return sdf(a)-sdf(b)}))};
for(const p of P)for(let i=0;i<2;i++){const d=sdf(p),g=grad(p);for(let a=0;a<3;a++)p[a]-=g[a]*d*.8}
const N=P.map(grad);
// kemik ağırlıkları
const m1=p=>[-p[0],p[1],p[2]],B=[];const bone=(name,segs)=>B.push({name,segs});
bone('pelvis',[[[-.06,.99,0],[.06,.99,0],.1],[[-.07,.93,-.05],[.07,.93,-.05],.06]]);
bone('spine',[[[-.04,1.14,0],[.04,1.14,0],.1]]);
bone('chest',[[[-.07,1.33,0],[.07,1.33,0],.115],[[-.1,1.45,0],[.1,1.45,0],.1]]);
bone('head',[[[0,1.68,0],[0,1.82,.01],.075]]);
const wd=add(W,ad,.13);
for(const [s,f] of [['L',p=>p],['R',m1]]){
 bone('clav'+s,[[f([.1,1.545,-.02]),f([.165,1.54,-.01]),.045]]);
 bone('uarm'+s,[[f(add(S,ad,.05)),f(add(S,ad,.29)),.048]]);bone('farm'+s,[[f(add(El,ad,.03)),f(wd),.036]]);
 bone('thigh'+s,[[f(add(H,ld,.1)),f(add(H,ld,.41)),.075]]);bone('shin'+s,[[f(add(K,ld,.04)),f(add(K,ld,.37)),.045]]);
 bone('foot'+s,[[f([A[0],.045,-.03]),f([A[0]+.01,.04,.17]),.045]]);}
const segd=(p,[a,b,r])=>{const ab=sub(b,a);let t=dot(sub(p,a),ab)/dot(ab,ab);t=Math.min(1,Math.max(0,t));return Math.max(.006,len(sub(p,add(a,ab,t)))-r)};
const SI=[],SW=[],MI=[],ZW=[];
P.forEach((p)=>{let w=B.map((b,i)=>{let d=Math.min(...b.segs.map(s=>segd(p,s)))+.012;if((b.name.endsWith('L')&&p[0]<-.004)||(b.name.endsWith('R')&&p[0]>.004))return[i,0];return[i,1/d**4]}).sort((a,b)=>b[1]-a[1]).slice(0,4);const s=w.reduce((a,b)=>a+b[1],0);let q=w.map(x=>Math.round(x[1]/s*255));q[0]+=255-q.reduce((a,b)=>a+b);SI.push(...w.map(x=>x[0]));SW.push(...q);
 const mw={};for(const pr of prims)if(pr.m){if(Math.abs(p[0])>.004&&p[0]*pr.s<0)continue;const d=dp(p,pr);const v=Math.min(1,Math.max(0,1-d/.011));if(v>0)mw[pr.m]=Math.max(mw[pr.m]||0,v)}
 const e=Object.entries(mw).sort((a,b)=>b[1]-a[1]).slice(0,2);while(e.length<2)e.push(['chest',0]);
 const t=e[0][1]+e[1][1]>1&&e[0][1]>=1?1:0;MI.push(MUS.indexOf(e[0][0]),MUS.indexOf(e[1][0]));ZW.push(Math.round(e[0][1]*255),Math.round((t?Math.min(e[1][1],.5):e[1][1])*255));
});
const b64=t=>Buffer.from(t.buffer).toString('base64');
fs.writeFileSync(path.join(__dirname,'../body.json'),JSON.stringify({muscles:MUS,bones:B.map(b=>b.name),nv:P.length,pos:b64(Int16Array.from(P.flat().map(v=>Math.round(v*10000)))),nor:b64(Int8Array.from(N.flat().map(v=>Math.round(v*127)))),idx:b64(Uint16Array.from(F)),si:b64(Uint8Array.from(SI)),sw:b64(Uint8Array.from(SW)),mi:b64(Uint8Array.from(MI)),mw:b64(Uint8Array.from(ZW))}));
console.log('köşe',P.length,'üçgen',F.length/3,fs.statSync(path.join(__dirname,'../body.json')).size);
