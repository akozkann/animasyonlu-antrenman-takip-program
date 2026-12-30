// 3B sahne: vücut ağını iskelete bağlar, hareketleri oynatır, çalışan kasları renklendirir.
const MUSCLE_TR={chest:'Göğüs',fdelt:'Ön omuz',sdelt:'Yan omuz',rdelt:'Arka omuz',biceps:'Biseps',triceps:'Triseps',forearm:'Ön kol',lats:'Kanat',traps:'Trapez',upback:'Orta sırt',lowback:'Bel',abs:'Karın',obl:'Yan karın',glutes:'Kalça',quads:'Ön bacak',hams:'Arka bacak',calves:'Baldır',adduct:'İç bacak'};
const Figure=async(host,getBody)=>{
const T=THREE,V=(a,b,c)=>Array.isArray(a)?new T.Vector3(...a):new T.Vector3(a,b,c),D=Math.PI/180,J=JOINTS,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const body=await getBody(),raw=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
const rn=new T.WebGLRenderer({antialias:true,alpha:true});rn.setPixelRatio(Math.min(2,devicePixelRatio||1));rn.outputEncoding=T.sRGBEncoding;rn.shadowMap.enabled=true;rn.shadowMap.type=T.PCFSoftShadowMap;
const cv=rn.domElement;host.prepend(cv);cv.setAttribute('role','img');
const sc=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,30);
sc.add(new T.HemisphereLight(0xffffff,0x0d3a3e,.5));
const key=new T.DirectionalLight(0xffffff,.66);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-1.7,right:1.7,top:2.3,bottom:-1.2,near:.5,far:9});key.shadow.bias=-.0006;key.shadow.normalBias=.015;key.shadow.radius=4;sc.add(key,key.target);
const rim=new T.DirectionalLight(0xc4ebe8,.55);sc.add(rim,rim.target);
const disc=new T.Mesh(new T.CircleGeometry(1.55,72),new T.MeshBasicMaterial({color:0x07292d}));disc.rotation.x=-Math.PI/2;disc.position.y=-.003;sc.add(disc);
const sh=new T.Mesh(new T.PlaneGeometry(9,9),new T.ShadowMaterial({color:0x021315,opacity:.5}));sh.rotation.x=-Math.PI/2;sh.receiveShadow=true;sc.add(sh);
// vücut
const g=new T.BufferGeometry(),nv=body.nv,at=(n,a,s,z)=>g.setAttribute(n,new T.BufferAttribute(a,s,z));
const ps=new Int16Array(raw(body.pos)),fp=new Float32Array(nv*3);for(let i=0;i<fp.length;i++)fp[i]=ps[i]/10000;
at('position',fp,3);at('normal',new Int8Array(raw(body.nor)),3,true);at('skinIndex',new Uint8Array(raw(body.si)),4);
const swu=new Uint8Array(raw(body.sw)),swf=new Float32Array(nv*4);for(let i=0;i<swf.length;i++)swf[i]=swu[i]/255;at('skinWeight',swf,4);
g.setIndex(new T.BufferAttribute(new Uint16Array(raw(body.idx)),1));
const mi=new Uint8Array(raw(body.mi)),mw=new Uint8Array(raw(body.mw)),am=new Float32Array(nv*2);at('aM',am,2);
const uP={value:1},mat=new T.MeshStandardMaterial({color:0xdcdce2,roughness:.7,metalness:0,skinning:true});
mat.onBeforeCompile=s=>{s.uniforms.uP=uP;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 aM;varying vec2 vM;varying vec3 vR;').replace('#include <begin_vertex>','#include <begin_vertex>\nvM=aM;vR=position;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uP;varying vec2 vM;varying vec3 vR;').replace('#include <color_fragment>',`#include <color_fragment>
 float sho=1.-smoothstep(.084,.087,vR.y);float srt=smoothstep(.762,.765,vR.y+abs(vR.x)*.12)*(1.-smoothstep(1.052,1.055,vR.y))*step(abs(vR.x),.33);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.014,.016),max(sho,srt));
 float a=smoothstep(.05,.75,vM.x),b=smoothstep(.05,.75,vM.y);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.36,.2),b*.78);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.035,.012),a*(.8+.2*uP));`).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(.5,.02,.0)*a*uP*.55;')};
const mesh=new T.SkinnedMesh(g,mat);mesh.castShadow=true;mesh.frustumCulled=false;
const bones=body.bones.map(n=>{const b=new T.Bone();b.name=n;b.matrixAutoUpdate=false;mesh.add(b);return b}),BM=Object.fromEntries(bones.map(b=>[b.name,b.matrix]));
mesh.bind(new T.Skeleton(bones,bones.map(()=>new T.Matrix4())),new T.Matrix4());sc.add(mesh);
// eklem dolguları: derin bükülmede dirsek ve dizin incelmesini önler
const fill=[];for(const[r]of[[.046],[.046],[.061],[.061]]){const m=new T.Mesh(new T.SphereGeometry(r,20,14),new T.MeshStandardMaterial({color:0xdcdce2,roughness:.7}));m.castShadow=true;sc.add(m);fill.push(m)}
// kas etiket noktaları
const AN={};body.muscles.forEach((m,i)=>{let n=0,c=V(0,0,0),best=[];for(let v=0;v<nv;v++){const w=mi[v*2]===i?mw[v*2]:0;if(w>200&&fp[v*3]>.004){best.push(v);c.x+=fp[v*3];c.y+=fp[v*3+1];c.z+=fp[v*3+2];n++}}if(!n)return;c.multiplyScalar(1/n);let b=best[0],bd=9;for(const v of best){const d=Math.hypot(fp[v*3]-c.x,fp[v*3+1]-c.y,fp[v*3+2]-c.z);if(d<bd){bd=d;b=v}}AN[m]=b});
const skin=(v,flip,out)=>{const p=V(fp[v*3]*(flip?-1:1),fp[v*3+1],fp[v*3+2]);out.set(0,0,0);for(let k=0;k<4;k++){const w=swf[v*4+k];if(!w)continue;let n=body.bones[g.attributes.skinIndex.array[v*4+k]];if(flip)n=n.replace(/L$/,'#').replace(/R$/,'L').replace('#','R');out.addScaledVector(p.clone().applyMatrix4(BM[n]),w)}return out};
// duruş çözücü
const basis=(u,f)=>{const Y=u.clone().negate().normalize(),Z=f.clone().addScaledVector(Y,-f.dot(Y)).normalize(),X=Y.clone().cross(Z);return new T.Matrix4().makeBasis(X,Y,Z)};
const about=(p0,R,p1)=>new T.Matrix4().makeTranslation(p1.x,p1.y,p1.z).multiply(R).multiply(new T.Matrix4().makeTranslation(-p0.x,-p0.y,-p0.z));
const rx=(p,a)=>about(V(p),new T.Matrix4().makeRotationX(a*D),V(p));
const mir=(a,s)=>V(a[0]*s,a[1],a[2]),seg=(r0,r1,p0,p1,f)=>about(r0,basis(p1.clone().sub(p0),f).multiply(basis(r1.clone().sub(r0),V(0,0,1)).transpose()),p0);
const ik=(S,Tg,a,b,pole)=>{const d=Tg.clone().sub(S);let l=d.length();d.normalize();const m=(a+b)*.998;l=Math.min(l,m);l=Math.max(l,Math.abs(a-b)+.02);const e=pole.clone().addScaledVector(d,-pole.dot(d)).normalize(),x=(a*a-b*b+l*l)/(2*l),h=Math.sqrt(Math.max(0,a*a-x*x));return{m:S.clone().addScaledVector(d,x).addScaledVector(e,h),t:S.clone().addScaledVector(d,l),e}};
const side=(v,s,k)=>v&&!Array.isArray(v)?V(v[k]):mir(v,s),GR=.075,UA=.31,LA=.27+GR,TH=.45,SN=.43;
function solve(p){const o={hand:[],ank:[],knee:[],elb:[],ca:p.ca,root:p.root};
 BM.pelvis.copy(about(V(J.pel),new T.Matrix4().makeRotationX((p.pitch||0)*D),V(p.root)));BM.spine.copy(BM.pelvis).multiply(rx(J.sp,p.s1||0));BM.chest.copy(BM.spine).multiply(rx(J.ch,p.s2||0));BM.head.copy(BM.chest).multiply(rx(J.nk,p.neck||0));
 o.pt=(b,q)=>V(q).applyMatrix4(BM[b]);
 [['L',1],['R',-1]].forEach(([k,s],i)=>{
  const S0=mir(J.sh,s),E0=mir(J.el,s),W0=mir(J.wr,s),tg=p.hloc?mir(p.hloc[1],s).applyMatrix4(BM[p.hloc[0]]):side(p.hands,s,k),pole=mir(p.ep,s);
  const inv=BM.chest.clone().invert(),q=tg.clone().applyMatrix4(inv).sub(S0),up=Math.max(-.12,q.y/.65),fw=q.z/.65;
  const cl=about(mir(J.cl,s),new T.Matrix4().makeRotationY(-s*fw*10*D).multiply(new T.Matrix4().makeRotationZ(s*Math.max(0,up+.15)*26*D)),mir(J.cl,s));
  BM['clav'+k].copy(BM.chest).multiply(cl);const S=S0.clone().applyMatrix4(BM['clav'+k]),r=ik(S,tg,UA,LA,pole),f=r.e.clone().negate();
  BM['uarm'+k].copy(seg(S0,E0,S,r.m,f));BM['farm'+k].copy(seg(E0,W0,r.m,r.t,f));o.hand[i]=r.t;o.elb[i]=r.m;fill[i].position.copy(r.m);
  const H=mir(J.hip,s).applyMatrix4(BM.pelvis),K0=mir(J.kn,s),A0=mir(J.an,s),kr=ik(H,side(p.feet,s,k),TH,SN,mir(p.kp,s));
  BM['thigh'+k].copy(seg(mir(J.hip,s),K0,H,kr.m,kr.e));BM['shin'+k].copy(seg(K0,A0,kr.m,kr.t,kr.e));
  const ff=p['ff'+k]??p.ff;if(ff!==undefined)BM['foot'+k].copy(BM['shin'+k]).multiply(about(A0,new T.Matrix4().makeRotationX(ff*D),A0));
  else BM['foot'+k].copy(about(A0,new T.Matrix4().makeRotationY(s*(p.fy||4)*D).multiply(new T.Matrix4().makeRotationX((p['fp'+k]??p.fp??0)*D)),kr.t));
  o.ank[i]=kr.t;o.knee[i]=kr.m;fill[i+2].position.copy(kr.m)});
 return o}
// ekipman
const MT={steel:new T.MeshStandardMaterial({color:0x272d2f,roughness:.42,metalness:.25}),pad:new T.MeshStandardMaterial({color:0xb9c1c1,roughness:.8}),plate:new T.MeshStandardMaterial({color:0x111415,roughness:.55}),bar:new T.MeshStandardMaterial({color:0xe6eaea,roughness:.3,metalness:.35})};
function kit(G){const put=(m,p)=>{m.castShadow=m.receiveShadow=true;(p||G).add(m);return m};
 const k={group:()=>{const q=new T.Group();G.add(q);return q},
 box:(w,h,d,x,y,z,m='steel',r=0,p)=>{const b=put(new T.Mesh(new T.BoxGeometry(w,h,d),MT[m]),p);b.position.set(x,y,z);b.rotation.x=r*D;return b},
 disc:(r,w,x,y,z,p)=>{const b=put(new T.Mesh(new T.CylinderGeometry(r,r,w,40),MT.plate),p);b.rotation.z=Math.PI/2;b.position.set(x,y,z);const c=put(new T.Mesh(new T.CylinderGeometry(r*.34,r*.34,w+.006,24),MT.steel),p);c.rotation.z=Math.PI/2;c.position.set(x,y,z);return b},
 rod:(r,m)=>{const b=put(new T.Mesh(new T.CylinderGeometry(r,r,1,16),MT[m||'bar']));b.set=(a,c)=>{a=V(a);c=V(c);const d=c.clone().sub(a),l=d.length();b.position.copy(a).addScaledVector(d,.5);b.scale.y=Math.max(.001,l);b.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())};return b},
 cyl:(a,c,r,m='steel')=>{const b=k.rod(r,m);b.set(a,c);return b},
 stack:(z,h=1.3)=>{k.box(.3,h*.62,.13,0,h*.31+.04,z+.06,'plate');for(let i=1;i<7;i++)k.box(.305,.006,.135,0,.04+h*.62*i/7,z+.06,'bar')},
 barbell:(r,at)=>{const q=k.group(),b=put(new T.Mesh(new T.CylinderGeometry(.014,.014,2.05,16),MT.bar),q);b.rotation.z=Math.PI/2;for(const s of[1,-1]){k.disc(r,.05,s*.74,0,0,q);k.disc(r*.8,.04,s*.79,0,0,q);const c=put(new T.Mesh(new T.CylinderGeometry(.024,.024,.32,16),MT.bar),q);c.rotation.z=Math.PI/2;c.position.x=s*.87}return p=>{const c=at?at(p):p.hand[0].clone().add(p.hand[1]).multiplyScalar(.5);q.position.set(0,c.y,c.z)}},
 _db:()=>{const q=k.group(),b=put(new T.Mesh(new T.CylinderGeometry(.015,.015,.2,14),MT.bar),q);b.rotation.z=Math.PI/2;for(const s of[1,-1]){const d=put(new T.Mesh(new T.CylinderGeometry(.062,.062,.085,6),MT.plate),q);d.rotation.z=Math.PI/2;d.position.x=s*.105}return q},
 dumbbells:ax=>{const q=[k._db(),k._db()];return p=>q.forEach((d,i)=>{d.position.copy(p.hand[i]);const u=p.hand[i].clone().sub(p.elb[i]).normalize(),a=ax==='x'?V(1,0,0):V(0,0,1);a.addScaledVector(u,-a.dot(u)).normalize();d.quaternion.setFromUnitVectors(V(1,0,0),a)})},
 dumbbell1:()=>{const d=k._db();d.scale.setScalar(1.25);return p=>{d.position.copy(p.hand[0]).add(p.hand[1]).multiplyScalar(.5);const u=p.hand[0].clone().sub(p.elb[0]);u.x=0;d.quaternion.setFromUnitVectors(V(1,0,0),u.normalize());d.position.addScaledVector(u,.05)}}};return k}
let G,upd,mv,id,ph=0,last=0,az=0,el=0,taz=0,tel=0,play=!calm,speed=1,phase='',wide=1;
function load(n){if(G){sc.remove(G);G.traverse(o=>o.geometry&&o.geometry.dispose())}id=n;mv=MOVES[n];G=new T.Group();sc.add(G);upd=mv.eq?mv.eq(kit(G)):null;
 const a=new Set(mv.mus),b=new Set(mv.sec),nm=body.muscles;for(let v=0;v<nv;v++){let x=0,y=0;for(let k=0;k<2;k++){const w=mw[v*2+k]/255,m=nm[mi[v*2+k]];if(a.has(m))x=Math.max(x,w);else if(b.has(m))y=Math.max(y,w)}am[v*2]=x;am[v*2+1]=Math.min(y,1-x)}g.attributes.aM.needsUpdate=true}
const ez=t=>t*t*(3-2*t);
function time(p){if(mv.lead==='loop')return{t:p%1,k:'loop',c:.7};if(mv.lead==='hold')return{t:.5-.5*Math.cos(p*2*Math.PI),k:'hold',c:.6+.4*Math.sin(p*2*Math.PI)};
 const e=mv.lead==='ecc',a=e?.5:.32,h=.08,b=e?.3:.5;if(p<a){const u=ez(p/a);return{t:u,k:e?'down':'up',c:e?.35:u}}if(p<a+h)return{t:1,k:e?'down':'up',c:e?.4:1};if(p<a+h+b){const u=ez((p-a-h)/b);return{t:1-u,k:e?'up':'down',c:e?.5+.5*Math.sin(u*Math.PI):1-u*.65}}return{t:0,k:e?'up':'down',c:.35}}
function place(asp,c,Az,El,dn=0){const[, ,ty,ds,tz]=c,d=ds*1.12*Math.max(1,1.02/asp),t=V(0,ty-dn*d,tz||0),a=Az*D,e=El*D;cam.position.set(Math.sin(a)*Math.cos(e)*d,ty+Math.sin(e)*d,(tz||0)+Math.cos(a)*Math.cos(e)*d);cam.aspect=asp;cam.lookAt(t);cam.updateProjectionMatrix();
 const L=(o,da,h,r)=>{const q=(Az+da)*D;o.position.set(Math.sin(q)*r,h,Math.cos(q)*r+(tz||0));o.target.position.set(0,.6,tz||0)};L(key,-38,4,3);L(rim,150,2.4,3)}
function frame(p){const q=time(p),o=solve(mv.pose(q.t));if(upd)upd(o,p%1);uP.value=q.c;sc.updateMatrixWorld(true);mesh.skeleton.update();return q}
const lab=host.querySelector('[data-labels]'),svg=host.querySelector('[data-lines]'),tmp=V(0,0,0);let labs=[];
function labels(){const W=cv.clientWidth,H=cv.clientHeight,left=Math.sin(az*D)>=0,pos=labs.map(l=>{skin(AN[l.m],!left,tmp);tmp.project(cam);return{l,x:(tmp.x*.5+.5)*W,y:(-.5*tmp.y+.5)*H}});
 for(const s of[0,1]){const q=pos.filter(p=>(p.x>W/2?1:0)===s).sort((a,b)=>a.y-b.y);let y=64;q.forEach(p=>{p.ly=Math.max(y,Math.min(p.y-26,H-120));y=p.ly+38;p.lx=s?W-16:16;p.s=s})}
 let d='';for(const p of pos){const w=p.l.w;p.l.el.style.transform=`translate(${p.s?p.lx-w:p.lx}px,${p.ly}px)`;const x0=p.s?p.lx-w-4:p.lx+w+4;d+=`<path d="M${x0} ${p.ly+14}L${p.x} ${p.y}"/><circle cx="${p.x}" cy="${p.y}" r="4"/>`}svg.innerHTML=d}
const api={onPhase:null,get playing(){return play},
 show(n){if(!MOVES[n])return;load(n);ph=calm?(mv.lead==='loop'?.1:.36):0;az=taz=mv.cam[0];el=tel=mv.cam[1];lab.innerHTML='';labs=[...mv.mus.map(m=>[m,1]),...mv.sec.map(m=>[m,0])].slice(0,4).map(([m,a])=>{const e=document.createElement('span');e.textContent=MUSCLE_TR[m];if(!a)e.className='sec';lab.append(e);return{m,el:e,w:e.offsetWidth}});cv.setAttribute('aria-label','Hareketin 3B gösterimi, çalışan bölgeler: '+labs.map(l=>MUSCLE_TR[l.m]).join(', '));phase='';draw(0)},
 view(a){taz=a==='def'?mv.cam[0]:a;tel=a==='def'?mv.cam[1]:8;if(calm){az=taz;el=tel;draw(0)}},
 toggle(){play=!play;return play},speed(v){speed=v},
 seek(p){play=false;ph=p;draw(0)},
 thumb(n,w=150,h=150){const keep=id,rt=new T.WebGLRenderTarget(w*2,h*2);rt.texture.encoding=T.sRGBEncoding;load(n);place(w/h,mv.cam,mv.cam[0],mv.cam[1]);frame(mv.lead==='loop'?.08:mv.lead==='ecc'?.54:.36);rn.setRenderTarget(rt);rn.setClearColor(0x17555a,1);rn.clear();rn.render(sc,cam);const px=new Uint8Array(w*h*16);rn.readRenderTargetPixels(rt,0,0,w*2,h*2,px);rn.setRenderTarget(null);rn.setClearColor(0,0);rt.dispose();
  const a=document.createElement('canvas'),b=document.createElement('canvas');a.width=w*2;a.height=h*2;b.width=w;b.height=h;const c=a.getContext('2d'),im=c.createImageData(w*2,h*2);for(let y=0;y<h*2;y++)im.data.set(px.subarray((h*2-1-y)*w*8,(h*2-y)*w*8),y*w*8);c.putImageData(im,0,0);const x=b.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(a,0,0,w,h);if(keep)load(keep);return b.toDataURL('image/jpeg',.86)}};
function size(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;rn.setSize(w,h,false);wide=w/h;labs.forEach(l=>l.w=l.el.offsetWidth);if(mv)draw(0)}
function draw(dt){if(!mv||!host.clientWidth)return;if(play)ph+=dt*speed/(mv.dur||(mv.lead==='hold'?3.2:3.9));if(ph>1e4)ph=0;const u=Math.min(1,dt*7);az+=(taz-az)*u;el+=(tel-el)*u;place(wide,mv.cam,az,el,.035);const q=frame(ph%1);rn.render(sc,cam);labels();if(q.k!==phase){phase=q.k;api.onPhase&&api.onPhase(q.k,mv)}}
const ro=new ResizeObserver(size);ro.observe(host);
let on=true;const io=new IntersectionObserver(e=>{on=e[0].isIntersecting});io.observe(host);
let dr=null;cv.addEventListener('pointerdown',e=>{dr=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(!dr)return;taz-=(e.clientX-dr[0])*.6;az=taz;if(e.pointerType==='mouse')tel=el=Math.max(-4,Math.min(60,tel+(e.clientY-dr[1])*.4));dr=[e.clientX,e.clientY];if(calm)draw(0)});for(const x of['pointerup','pointercancel'])cv.addEventListener(x,()=>dr=null);
(function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;if(on&&!document.hidden&&(play||Math.abs(taz-az)>.05||Math.abs(tel-el)>.05))draw(dt);requestAnimationFrame(loop)})(0);
size();return api};
