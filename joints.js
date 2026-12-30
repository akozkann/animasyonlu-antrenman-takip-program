// Dinlenme duruşundaki eklem noktaları (metre, 1,91 m boy). Sol taraf; sağ taraf aynadır.
const JOINTS=(()=>{const d=Math.SQRT1_2,s=[.195,1.52,-.01],a=[s[0]+.31*d,s[1]-.31*d,s[2]],w=[a[0]+.27*d,a[1]-.27*d,a[2]],
 l=Math.hypot(.12,1),L=[.12/l,-1/l,0],h=[.1,.97,0],k=[h[0]+.45*L[0],h[1]+.45*L[1],0],n=[k[0]+.43*L[0],k[1]+.43*L[1],0];
 return{sh:s,el:a,wr:w,hip:h,kn:k,an:n,pel:[0,.99,0],sp:[0,1.08,-.01],ch:[0,1.24,-.015],nk:[0,1.61,-.02],cl:[.02,1.5,0]}})();
if(typeof module!=='undefined')module.exports=JOINTS;
