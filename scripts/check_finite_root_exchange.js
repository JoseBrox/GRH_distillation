// Node.js, no dependencies. Exact arithmetic; no random sampling.
// This checks GL_4(F_2) and every nonzero vector in its first frame.
function check() {
  const r=4, I=0x8421;
  function mul(a,b) { let out=0; for(let i=0;i<r;i++){let s=0; for(let j=0;j<r;j++)if((a>>(4*i+j))&1)s^=(b>>(4*j))&15;out|=s<<(4*i);}return out; }
  function trans(w,l){let a=I;for(let i=0;i<r;i++)if((w>>i)&1)a^=l<<(4*i);return a;}
  function parity(n){let p=0;while(n){p^=1;n&=n-1;}return p;}
  function generators(v){let a=[]; if(v===0){for(let i=0;i<r;i++)for(let j=0;j<r;j++)if(i!==j)a.push(trans(1<<i,1<<j));}
    else for(let w=1;w<16;w++)for(let l=1;l<16;l++)if(parity(w&l)===0&&parity(v&l)===0)a.push(trans(w,l));return a; }
  function phase(i){const ranks=[0,1,2,i];let roots=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(ranks[a]<ranks[b])roots.push(4*a+b);
    let p=new Map();for(let j=0;j<2**roots.length;j++){let g=I;for(let t=0;t<roots.length;t++)if((j>>t)&1)g^=1<<roots[t];p.set(g,parity(g&((1<<1)|(1<<6)))?-1:1);}return p; }
  function gcd(a,b){while(b){let c=a%b;a=b;b=c;}return a<0n?-a:a;}
  function orbit_test(v,f,g){let gens=generators(v),seen=new Set(),a=0n,b=1n,n=0,nn=0,checked=0;for(let x of [...f.keys(),...g.keys()]){
    if(seen.has(x))continue;let queue=[x];seen.add(x);let u=0,vv=0;for(let j=0;j<queue.length;j++){const h=queue[j];u+=f.get(h)||0;vv+=g.get(h)||0;for(let t of gens){const h2=mul(mul(t,h),t);if(!seen.has(h2)){seen.add(h2);queue.push(h2);}}}
    if(u!==vv)throw Error("unequal orbit means");n++;checked+=queue.length;if(u!==0){nn++;let c=BigInt(u*u),d=BigInt(queue.length);a=a*d+c*b;b=b*d;let e=gcd(a,b);a/=e;b/=e;}
    }return {fixer:v,orbits:n,nonzero_orbits:nn,points:checked,mass:`${a}/${b}`}; }
  const f=phase(1), g=phase(2);
  if(f.size!==32||g.size!==32)throw Error("wrong hook order");
  let rows=[0,1,2,3].map(v=>orbit_test(v,f,g));
  return {field:2,rank:r,phase_order:f.size,rows};
}
console.log(JSON.stringify(check(),null,2));
