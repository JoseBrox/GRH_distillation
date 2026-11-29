// Exact checks of the congruence-column cancellation and block identity.
// Independent finite checks, not a proof of the local distribution theorem.
function run() {
  let conjugations=0, rowChecks=0, columnChecks=0;
  for (const p of [2,3]) for (const j of [1,2]) for (const h of [1,2]) {
    const m=p**h, level=p**j, mod=m*level;
    const red=x=>((x%mod)+mod)%mod;
    const mul=(A,B)=>[
      red(A[0]*B[0]+A[1]*B[2]),red(A[0]*B[1]+A[1]*B[3]),
      red(A[2]*B[0]+A[3]*B[2]),red(A[2]*B[1]+A[3]*B[3])];
    const inv=A=>{
      const det=red(A[0]*A[3]-A[1]*A[2]);
      let t=1;while(t<mod&&red(t*det)!==1)t++;
      if(t===mod)throw Error("nonunit determinant");
      return [red(t*A[3]),red(-t*A[1]),red(-t*A[2]),red(t*A[0])];
    };
    const equal=(A,B)=>A.every((x,i)=>x===B[i]);
    const freq=new Int32Array(m*m);
    for(let n=0;n<m**4;n++){
      let z=n, digits=[];for(let i=0;i<4;i++){digits.push(z%m);z=Math.floor(z/m);}
      const D=[red(1+level*digits[0]),level*digits[1],
        level*digits[2],red(1+level*digits[3])];
      const ub=[1,1,0,1], ubinv=[1,mod-1,0,1], di=inv(D);
      const C=mul(mul(ubinv,di),ub), hb=mul(mul(mul(ubinv,D),ub),di);
      if(!equal(mul(C,hb),di)||!equal(mul(ub,hb),mul(mul(D,ub),di)))
        throw Error("block conjugation failure");
      if(red(hb[0]-1)%level||hb[1]%level||hb[2]%level||red(hb[3]-1)%level)
        throw Error("congruence failure");
      conjugations++;
      const x=red(C[0]-1)/level,y=C[2]/level;
      if(!Number.isInteger(x)||!Number.isInteger(y))throw Error("column");
      freq[x*m+y]++;
    }
    for(const n of freq){if(n!==m*m)throw Error("column uniformity");columnChecks++;}
    for(let a=0;a<m;a++)for(let b=0;b<m;b++){
      if(a%p===0&&b%p===0)continue;
      const exponents=new Int32Array(m);
      for(let x=0;x<m;x++)for(let y=0;y<m;y++)
        exponents[(a*x+b*y)%m]+=freq[x*m+y];
      // A primitive row maps onto Z/p^h; equal counts imply exact
      // vanishing of the nontrivial additive-character average.
      for(const n of exponents)if(n!==m**3)throw Error("phase count");
      rowChecks++;
    }
  }
  return {conjugations,rowChecks,columnChecks};
}
console.log(JSON.stringify(run()));
