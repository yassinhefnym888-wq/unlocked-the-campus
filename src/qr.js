/* Minimal QR Code generator: byte mode, error correction M, versions 1-10 (up to ~213 characters). */
const QR=(()=>{
const ECC=[10,16,26,18,24,16,18,22,22,26],BLK=[1,1,2,2,4,4,4,5,5,5];
const rawMods=v=>{let r=(16*v+128)*v+64;if(v>=2){const n=Math.floor(v/7)+2;r-=(25*n-10)*n-55;if(v>=7)r-=36}return r};
const mul=(x,y)=>{let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x}return z};
const rsDiv=d=>{const r=new Array(d).fill(0);r[d-1]=1;let root=1;for(let i=0;i<d;i++){for(let j=0;j<d;j++){r[j]=mul(r[j],root);if(j+1<d)r[j]^=r[j+1]}root=mul(root,2)}return r};
const rsRem=(data,div)=>{const r=div.map(()=>0);for(const b of data){const f=b^r.shift();r.push(0);div.forEach((c,i)=>{r[i]^=mul(c,f)})}return r};
function encode(text){
const bytes=[...new TextEncoder().encode(text)];let v=1;
for(;v<=10;v++){const cap=Math.floor(rawMods(v)/8)-ECC[v-1]*BLK[v-1];if(Math.ceil((4+(v<10?8:16)+8*bytes.length)/8)<=cap)break}
if(v>10)throw new Error('Text too long for this QR generator');
const cap=Math.floor(rawMods(v)/8)-ECC[v-1]*BLK[v-1],bits=[];
const put=(val,n)=>{for(let i=n-1;i>=0;i--)bits.push((val>>>i)&1)};
put(4,4);put(bytes.length,v<10?8:16);bytes.forEach(b=>put(b,8));put(0,Math.min(4,cap*8-bits.length));put(0,(8-bits.length%8)%8);
const data=[];for(let i=0;i<bits.length;i+=8)data.push(parseInt(bits.slice(i,i+8).join(''),2));
for(let p=0xEC;data.length<cap;p^=0xEC^0x11)data.push(p);
const raw=Math.floor(rawMods(v)/8),nb=BLK[v-1],el=ECC[v-1],ns=nb-raw%nb,sl=Math.floor(raw/nb),div=rsDiv(el),blocks=[];
for(let i=0,k=0;i<nb;i++){const d=data.slice(k,k+sl-el+(i<ns?0:1));k+=d.length;const e=rsRem(d,div);if(i<ns)d.push(0);blocks.push(d.concat(e))}
const out=[];for(let i=0;i<blocks[0].length;i++)blocks.forEach((b,j)=>{if(i!==sl-el||j>=ns)out.push(b[i])});
const n=v*4+17,M=Array.from({length:n},()=>new Array(n).fill(false)),F=Array.from({length:n},()=>new Array(n).fill(false));
const setF=(x,y,d)=>{M[y][x]=d;F[y][x]=true};
for(let i=0;i<n;i++){setF(6,i,i%2===0);setF(i,6,i%2===0)}
const finder=(cx,cy)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy)),x=cx+dx,y=cy+dy;if(x>=0&&x<n&&y>=0&&y<n)setF(x,y,d!==2&&d!==4)}};
finder(3,3);finder(n-4,3);finder(3,n-4);
const na=v===1?0:Math.floor(v/7)+2;let al=[];
if(na){const step=Math.ceil((v*4+4)/(na*2-2))*2;al=[6];for(let p=n-7;al.length<na;p-=step)al.splice(1,0,p)}
for(let i=0;i<na;i++)for(let j=0;j<na;j++){if((i===0&&j===0)||(i===0&&j===na-1)||(i===na-1&&j===0))continue;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)setF(al[i]+dx,al[j]+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}
const fmt=mask=>{const d=mask;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);const b=((d<<10)|r)^0x5412,g=i=>((b>>>i)&1)===1;
for(let i=0;i<=5;i++)setF(8,i,g(i));setF(8,7,g(6));setF(8,8,g(7));setF(7,8,g(8));for(let i=9;i<15;i++)setF(14-i,8,g(i));
for(let i=0;i<8;i++)setF(n-1-i,8,g(i));for(let i=8;i<15;i++)setF(8,n-15+i,g(i));setF(8,n-8,true)};
fmt(0);
if(v>=7){let r=v;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1F25);const b=(v<<12)|r;for(let i=0;i<18;i++){const bit=((b>>>i)&1)===1,a=n-11+i%3,c=Math.floor(i/3);setF(a,c,bit);setF(c,a,bit)}}
let k=0;
for(let right=n-1;right>=1;right-=2){if(right===6)right=5;for(let vert=0;vert<n;vert++)for(let j=0;j<2;j++){const x=right-j,up=((right+1)&2)===0,y=up?n-1-vert:vert;if(!F[y][x]&&k<out.length*8){M[y][x]=((out[k>>>3]>>>(7-(k&7)))&1)===1;k++}}}
const inv=(m,x,y)=>[(x+y)%2===0,y%2===0,x%3===0,(x+y)%3===0,(Math.floor(x/3)+Math.floor(y/2))%2===0,x*y%2+x*y%3===0,(x*y%2+x*y%3)%2===0,((x+y)%2+x*y%3)%2===0][m];
const apply=m=>{for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(!F[y][x]&&inv(m,x,y))M[y][x]=!M[y][x]};
const penalty=()=>{let p=0,dark=0;
for(let y=0;y<n;y++){let run=1;for(let x=0;x<n;x++){if(M[y][x])dark++;if(x>0&&M[y][x]===M[y][x-1]){run++;if(run===5)p+=3;else if(run>5)p++}else run=1}}
for(let x=0;x<n;x++){let run=1;for(let y=1;y<n;y++){if(M[y][x]===M[y-1][x]){run++;if(run===5)p+=3;else if(run>5)p++}else run=1}}
for(let y=0;y<n-1;y++)for(let x=0;x<n-1;x++){const c=M[y][x];if(c===M[y][x+1]&&c===M[y+1][x]&&c===M[y+1][x+1])p+=3}
const t=n*n;return p+(Math.ceil(Math.abs(dark*20-t*10)/t)-1)*10};
let best=0,bp=1e9;for(let m=0;m<8;m++){apply(m);fmt(m);const p=penalty();if(p<bp){bp=p;best=m}apply(m)}
apply(best);fmt(best);return M}
function svg(text,quiet=4){const M=encode(text),n=M.length,s=n+quiet*2;let d='';
M.forEach((row,y)=>row.forEach((c,x)=>{if(c)d+=`M${x+quiet} ${y+quiet}h1v1h-1z`}));
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${s}" shape-rendering="crispEdges" role="img" aria-label="QR code for ${text.replace(/"/g,'')}"><rect width="${s}" height="${s}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`}
return{svg,encode}})();
