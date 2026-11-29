// Node.js, exact BigInt counts and cyclotomic reduction; no dependencies.
function check() {
  const rows=[];
  for(const p of [2,3,5]) for(const k of [2,3,4]) for(const d of [0,1,2]) for(const e of [0,1,2,3,4]) {
    const t=Math.max(0,2*d-e), h=Math.max(t,d), R=p**h, N=p**t, P=p**d;
    if(R>625)continue;
    const mod=(a,m)=>((a%m)+m)%m;
    // unramified monogenic quadratic: θ²+θ+1 at 2; θ²-D at odd p
    const D=p===3?2:2;
    const norm=(a,b)=>mod(p===2?a*a-a*b+b*b:a*a-D*b*b,N);
    const tr=(a,b)=>mod(p===2?2*a-b:2*a,P);
    const one=Array(N).fill(0n), first=Array.from({length:N},()=>Array(P).fill(0n));
    for(let a=0;a<R;a++)for(let b=0;b<R;b++){
      const n=norm(a,b), c=tr(a,b);one[n]++;first[n][c]++;
    }
    let rest=Array(N).fill(0n);rest[0]=1n;
    for(let j=1;j<k;j++){
      const next=Array(N).fill(0n);
      for(let a=0;a<N;a++)for(let b=0;b<N;b++)next[(a+b)%N]+=rest[a]*one[b];
      rest=next;
    }
    const coeff=Array(P).fill(0n);
    for(let a=0;a<N;a++)for(let c=0;c<P;c++)coeff[c]+=first[a][c]*rest[mod(-a,N)];
    // Exact evaluation at a primitive P-th root, by cyclotomic reduction.
    let val=coeff[0];
    if(d>0){
      const base=P/p;
      for(let c=0;c<base;c++){
        const last=coeff[c+(p-1)*base];
        for(let j=0;j<p-1;j++){
          const v=coeff[c+j*base]-last;
          if(c===0&&j===0)val=v;
          else if(v!==0n)throw Error(`nonconstant ${p} ${k} ${d} ${e}`);
        }
      }
    }
    const num=val*BigInt(p)**BigInt(e+2*k*d),den=BigInt(R)**BigInt(2*k);
    let expectedNum, expectedDen;
    const sign=k%2?-1n:1n, q=BigInt(p);
    if(d===0){expectedNum=q**BigInt(e);expectedDen=1n;}
    else if(e===0){expectedNum=q-1n-sign*q**BigInt(k-1);expectedDen=q;}
    else if(e===1){expectedNum=-sign*q**BigInt(k);expectedDen=1n;}
    else {expectedNum=0n;expectedDen=1n;}
    if(num*expectedDen!==den*expectedNum)throw Error(`mismatch p=${p},k=${k},d=${d},e=${e}: ${num}/${den} vs ${expectedNum}/${expectedDen}`);
    rows.push({p,k,d,e,value:`${expectedNum}/${expectedDen}`});
  }
  return {checks:rows.length,fields:[2,3,5],ranks:[2,3,4],rows};
}
console.log(JSON.stringify(check(),null,2));
