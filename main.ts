import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',g=v=>v&&v.e,f=Math.floor;
const D0={e:'#DIV/0!'},V0={e:'#VALUE!'},R0={e:'#REF!'},N0={e:'#NAME?'},A0={e:'#N/A'},U0={e:'#NUM!'},C0={e:'#CIRC!'};
const K=new RegExp('\\s*(?:(\\d+(?:\\.\\d+)?)|("(?:[^"]|"")*")|(\\$?[A-Z]\\$?[1-9]\\d{0,2}(?::\\$?[A-Z]\\$?[1-9]\\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))','y');
const v=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){
s=s.trim();const t=[];let m;K.lastIndex=0;
while(K.lastIndex<s.length){m=K.exec(s);if(!m)throw new Error('tok');t.push(m)}
let i=0;const o=x=>t[i]&&t[i][5]===x;
const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=[7,t[i++][5],a,n()];return a};
const q=()=>{
const x=t[i++];if(!x)throw new Error('end');
if(x[1]!==undefined)return[0,+x[1]];
if(x[2]!==undefined)return[0,x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]!==undefined){const[A,B]=x[3].replaceAll('$','').split(':');const G=v(A),H=B?v(B):G;return B?[2,G[0],G[1],H[0],H[1]]:[1,G[0],G[1]]}
if(x[4]!==undefined){const W=x[4].toUpperCase();if(o('(')){i++;const A=[];if(!o(')')){A.push(C());while(o(',')){i++;A.push(C())}}i++;return[4,W,A]}return W==='TRUE'?[0,true]:W==='FALSE'?[0,false]:[3,W]}
const k=C();i++;return k;
};
const u=()=>o('-')||o('+')?[5,t[i++][5],u()]:q();
const p=()=>{let a=u();while(o('%')){i++;a=[6,a]}return a};
const w=b(p,['^']),r=b(w,['*','/']),y=b(r,['+','-']),a=b(y,['&']),C=b(a,['=','<>','<','>','<=','>=']);
const z=C();if(i<t.length)throw new Error('trail');return z;
}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=(v,m)=>typeof v=='number'?v:v===null?0:g(v)?v:typeof v=='boolean'?(v?1:0):(m=v.match(NT))?m[2]?+m[1]/100:+m[1]:V0;
const S=v=>typeof v=='string'?v:v===null?'':g(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':String(Number(v.toPrecision(15)));
const B=(v,U)=>typeof v=='boolean'?v:g(v)?v:v===null?false:typeof v=='number'?v!==0:(U=v.toUpperCase())==='TRUE'?true:U==='FALSE'?false:V0;
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const C=(a,b)=>{
if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;
if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;
const x=k(a),y=k(b);
if(x!==y)return x<y?-1:1;
if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0}
return a<b?-1:a>b?1:0;
};
const F=x=>Number.isFinite(x)?x:U0;
const W=v=>g(v)?v:Math.trunc(v);
const ac=(a,l,h)=>a.length<l||a.length>h;
function R(text){
const A=[],o=[];
for(const D of text.split('\n')){
if(!D)continue;
const j=D.indexOf('\t'),s=D.slice(0,j),u=D.slice(j+1),x=s.charCodeAt(0)-64,y=+s.slice(1),z={s,x,y,w:u[0]==='='};
if(z.w){z.a=P(u.slice(1));o.push(z)}
else z.v=u[0]==="'"?u.slice(1):u==='TRUE'?true:u==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(u)?+u:u;
A[y*32+x]=z;
}
const Y=new Set(),Q=[];
const V=(x,y)=>{
const z=A[y*32+x];
if(!z)return null;
if(!z.w)return z.v;
if(Y.has(z))return C0;
if(z.v!==undefined)return z.v;
if(Q.includes(z)){Y.add(z);return C0}
Q.push(z);
const v=Ev(z.a);
Q.pop();
if(Y.has(z))return C0;
z.v=v===null?0:v;
return z.v;
};
const t=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
const G=q=>{const o=[];for(let y=q[2];y<=q[4];y++)for(let x=q[1];x<=q[3];x++)o.push(V(x,y));return o};
const U=a=>{const o=[];for(const x of a){const q=t(x);for(const v of q?G(q):[Ev(x)]){const w=q?v:N(v);if(g(w))return w;if(typeof w=='number')o.push(w)}}return o};
const L=(v,l,t)=>{let F=-1;for(let j=0;j<l.length;j++){const x=l[j];if(x===null||g(x)||k(x)!==k(v))continue;const o=C(x,v);if(!t){if(!o)return j;continue}if((t>0&&o>0)||(t<0&&o<0))break;F=j}return F};
const vl=a=>{const v=Ev(a[0]);return v===null?A0:v};
const S2=(a,l)=>{if(ac(a,1,2))return V0;const t=S(Ev(a[0]));if(g(t))return t;const n=a.length===2?W(N(Ev(a[1]))):1;if(g(n))return n;return n<0?V0:l?t.slice(0,n):n===0?'':t.slice(-n)};
const A2=(a,k)=>{if(ac(a,1,1))return V0;let n=N(Ev(a[0]));if(g(n))return n;n=f(n);if(n<61||n>2958465)return U0;const w=new Date((n-25569)*864e5);return[w.getUTCFullYear(),w.getUTCMonth()+1,w.getUTCDate()][k]};
const R2=(a,f)=>{const x=U(a);return g(x)?x:f(x)};
const Z={
SUM:a=>R2(a,x=>F(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>R2(a,x=>x.length?F(x.reduce((s,y)=>s+y,0)/x.length):D0),
MIN:a=>R2(a,x=>x.length?Math.min(...x):0),
MAX:a=>R2(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=t(x),l=q?G(q):[Ev(x)];for(const v of l)if(typeof v=='number')n++;else if(!q&&(typeof v=='boolean'||(typeof v=='string'&&!g(N(v)))))n++}return n},
IF(a){if(ac(a,2,3))return V0;const c=B(Ev(a[0]));return g(c)?c:c?Ev(a[1]):a.length===3?Ev(a[2]):false},
VLOOKUP(a){if(ac(a,3,4))return V0;const v=vl(a);if(g(v))return v;const q=t(a[1]);if(!q)return V0;const c=W(N(Ev(a[2])));if(g(c))return c;const p=a.length===4?B(Ev(a[3])):true;if(g(p))return p;if(c<1)return V0;if(c>q[3]-q[1]+1)return R0;const k=L(v,G([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return A0;return V(q[1]+c-1,q[2]+k)},
INDEX(a){if(ac(a,2,3))return V0;const q=t(a[0]);if(!q)return V0;let r=W(N(Ev(a[1])));if(g(r))return r;let c=1;if(a.length===3){c=W(N(Ev(a[2])));if(g(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V0;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R0;return V(q[1]+c-1,q[2]+r-1)},
MATCH(a){if(ac(a,2,3))return V0;const v=vl(a);if(g(v))return v;const q=t(a[1]);if(!q)return V0;let T=1;if(a.length===3){T=W(N(Ev(a[2])));if(g(T))return T;T=Math.sign(T)}if(q[2]!==q[4]&&q[1]!==q[3])return A0;const k=L(v,G(q),T);return k<0?A0:k+1},
CONCAT(a){let s='';for(const x of a){const q=t(x);for(const v of q?G(q):[Ev(x)]){const y=S(v);if(g(y))return y;s+=y}}return s},
LEFT:a=>S2(a,1),
RIGHT:a=>S2(a,0),
LEN(a){if(ac(a,1,1))return V0;const t=S(Ev(a[0]));return g(t)?t:t.length},
DATE(a){if(ac(a,3,3))return V0;const p=[];for(const x of a){const v=W(N(Ev(x)));if(g(v))return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return U0;const s=f(Date.UTC(y,m-1,d)/864e5)+25569;return s<61||s>2958465?U0:s},
YEAR:a=>A2(a,0),
MONTH:a=>A2(a,1),
DAY:a=>A2(a,2)
};
function Ev(n){
const k=n[0];
if(k===0)return n[1];
if(k===1)return V(n[1],n[2]);
if(k===2||k===3)return k===2?V0:N0;
if(k===4){const z=Z[n[1]];return z?z(n[2]):N0}
if(k===5){if(n[1]==='+')return Ev(n[2]);const v=N(Ev(n[2]));return g(v)?v:v===0?0:-v}
if(k===6){const v=N(Ev(n[1]));return g(v)?v:v/100}
const a=Ev(n[2]),b=Ev(n[3]),o=n[1];
if(o==='&'){const s=S(a),t=S(b);return g(s)?s:g(t)?t:s+t}
if(o==='='||o==='<>'||o==='<'||o==='>'||o==='<='||o==='>='){if(g(a))return a;if(g(b))return b;const c=C(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0}
const x=N(a);if(g(x))return x;
const y=N(b);if(g(y))return y;
if(o==='^'){if(x===0&&y===0)return U0;if(x===0&&y<0)return D0;const p=Math.pow(x,y);return Number.isNaN(p)?U0:F(p)}
return o==='+'?F(x+y):o==='-'?F(x-y):o==='*'?F(x*y):y===0?D0:F(x/y);
}
const F2=v=>g(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v);
return o.map(z=>z.s+'\t'+F2(V(z.x,z.y))+'\n').join('');
}
for(const id of readdirSync(I)){
mkdirSync(O+'/'+id,{recursive:true});
writeFileSync(O+'/'+id+'/values.txt',R(readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
