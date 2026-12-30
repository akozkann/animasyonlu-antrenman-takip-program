// Hesaplar: Mifflin-St Jeor, makrolar, öğün porsiyonları.
const targets=p=>{const bmr=10*p.kg+6.25*p.cm-5*p.age+5,tdee=bmr*p.act,d={cut:-500,keep:0,gain:250}[p.goal]??-500,kcal=Math.max(1800,Math.round((tdee+d)/50)*50),pr=Math.round(1.8*p.kg/5)*5,fat=Math.round(kcal*.28/9/5)*5,cb=Math.round((kcal-pr*4-fat*9)/4);return{bmr:Math.round(bmr),tdee:Math.round(tdee),d,kcal,p:pr,f:fat,c:cb,water:Math.round(p.kg*35/250)*250}};
const portion=(meal,oi,kcal,FOOD)=>{const it=meal.o[oi].i,aim=meal.p*kcal,base=it.reduce((s,[f,g,x])=>x?s:s+g*FOOD[f][1]/100,0),t={k:0,p:0,c:0,f:0};
 const rows=it.map(([f,g,x])=>{const F=FOOD[f];if(x){const st=F[5]?(F[5]>=60?F[5]/2:F[5]):f==='badem'||f==='ceviz'?5:10;g=Math.max(st,Math.round((aim-base)/(F[1]/100)/st)*st)}t.k+=g*F[1]/100;t.p+=g*F[2]/100;t.c+=g*F[3]/100;t.f+=g*F[4]/100;
  const n=v=>String(Math.round(v*10)/10).replace('.',',');return{n:F[0],q:F[5]?`${n(g/F[5])} ${F[6]}`:`${g} ${F[6]||'g'}`,g}});for(const k in t)t[k]=Math.round(t[k]);return{rows,t}};
if(typeof module!=='undefined')module.exports={targets,portion};
