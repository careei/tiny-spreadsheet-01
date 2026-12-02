import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const _0='#VALUE!',_1='#NUM!',_2='#DIV/0!',_3='#N/A';
const e=(c=_0)=>({e:c}),H=v=>v?.e,z=x=>isFinite(x)?x:e(_1);
const T=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v==null?0:H(v)?v:typeof v=='string'?(q=>q?+q[1]/(q[4]?100:1):e())(T.exec(v)):v?1:0;
const S=v=>typeof v=='string'?v:v==null?'':H(v)?v:v===true?'TRUE':v===false?'FALSE':''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:H(v)?v:v==null?false:v===+v?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??e();
const K=v=>v===+v?0:typeof v=='string'?1:2;
const C=(a,x,y)=>a.length<x||a.length>y;
const Z=(a,b)=>{const r=(x,y)=>x??(y===+y?0:typeof y=='string'?'':false);a=r(a,b);b=r(b,a);const x=K(a),y=K(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function p(s){const t=[];let m;while(m=R.exec(s))t.push(m);let i=0;const o=v=>t[i]?.[5]==v;const b=(n,x)=>()=>{let v=n(),q;while((q=t[i]?.[5])&&x.includes(q)){i++;v=['b',q,v,n()]}return v};const g=()=>{const q=t[i++];if(q[1]!=null)return['n',+q[1]];if(q[2]!=null)return['n',q[2].slice(1,-1).replace(/""/g,'"')];if(q[3]!=null){const h=q[3].replace(/\$/g,'').split(':'),a=h[0].charCodeAt(0)-64,r=+h[0].slice(1);if(h.length<2)return['r',a,r];const c=h[1].charCodeAt(0)-64,s=+h[1].slice(1);return['R',Math.min(a,c),Math.min(r,s),Math.max(a,c),Math.max(r,s)]}if(q[4]!=null){const k=q[4].toUpperCase();if(o('(')){i++;const A=[];while(!o(')')){A.push(y());if(!o(','))break;i++}i++;return['f',k,A]}if(k=='TRUE'||k=='FALSE')return['n',k=='TRUE'];return['N',k]}const z=y();return i++,z};const u=()=>o('-')||o('+')?['u',t[i++][5],u()]:g();const c=()=>{let x=u();while(o('%')){i++;x=['%',x]}return x};let y=c;for(const x of['^','*/','+-','&','= <> < > <= >='.split(' ')])y=b(y,x);return y()}
let M=new Map();
const A=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.c)return e('#CIRC!');if(x.w==null)x.w=ev(x.f)??0;return x.w};
const t=n=>n[0]=='R'?n:n[0]=='r'?['R',n[1],n[2],n[1],n[2]]:null;
const u=(q,e)=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=(e??q[3]);c++)o.push(A(c,r));return o};
const n=a=>{const o=[];for(const x of a){const q=t(x);if(q){for(const v of u(q)){if(H(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(ev(x));if(H(v))return v;o.push(v)}}return o};
const G=(a,f)=>{const x=n(a);if(H(x))return x;return f(x)};
const l=(v,a,s)=>{let f=-1;for(let k=0;k<a.length;k++){const x=a[k];if(x==null||H(x)||K(x)-K(v))continue;const o=Z(x,v);if(!s){if(!o)return k}else if(s>0?o<=0:o>=0)f=k;else break}return f};
const j=a=>{const v=N(ev(a));return H(v)?v:Math.trunc(v)};
function bn(o,a,b){if(o=='&'){const s=S(a);if(H(s))return s;const t=S(b);return H(t)?t:s+t}if('=<>'.includes(o[0])){if(H(a))return a;if(H(b))return b;const c=Z(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}const x=N(a);if(H(x))return x;const y=N(b);if(H(y))return y;const r={'+':x+y,'-':x-y,'*':x*y,'/':y==0?e(_2):x/y,'^':x==0?(y==0?e(_1):y<0?e(_2):0):x**y}[o];return H(r)?r:r!=r?e(_1):z(r)}
const sd=(a,g)=>{if(C(a,1,2))return e();const t=S(ev(a[0]));if(H(t))return t;let n=1;if(a.length==2){n=j(a[1]);if(H(n))return n}if(n<0)return e();return g?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{if(C(a,1,1))return e();let n=N(ev(a[0]));if(H(n))return n;n|=0;if(n<61||n>2958465)return e(_1);const d=new Date(-2209161600000+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const FN={
SUM:a=>G(a,x=>z(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>G(a,x=>x.length?z(x.reduce((s,v)=>s+v,0)/x.length):e(_2)),
MIN:a=>G(a,x=>x.length?Math.min(...x):0),
MAX:a=>G(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let c=0;for(const x of a){const q=t(x);if(q){for(const v of u(q))if(typeof v=='number')c++}else{const v=ev(x);c+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!H(N(v))}}return c},
IF:a=>{if(C(a,2,3))return e();const c=B(ev(a[0]));if(H(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(C(a,3,4))return e();const v=ev(a[0]);if(H(v))return v;if(v==null)return e(_3);const q=t(a[1]);if(!q)return e();let c=j(a[2]);if(H(c))return c;const ap=a.length==4?B(ev(a[3])):true;if(H(ap))return ap;if(c<1)return e();if(c>q[3]-q[1]+1)return e('#REF!');const k=l(v,u(q,q[1]),ap?1:0);if(k<0)return e(_3);return A(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(C(a,2,3))return e();const q=t(a[0]);if(!q)return e();let r=j(a[1]);if(H(r))return r;let c=1;if(a.length==3){c=j(a[2]);if(H(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return e();if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return e('#REF!');return A(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(C(a,2,3))return e();const v=ev(a[0]);if(H(v))return v;if(v==null)return e(_3);const q=t(a[1]);if(!q)return e();let s=1;if(a.length==3){s=j(a[2]);if(H(s))return s;s=Math.sign(s)}if(q[2]!=q[4]&&q[1]!=q[3])return e(_3);const k=l(v,u(q),s);return k<0?e(_3):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=t(x);for(const v of q?u(q):[ev(x)]){const y=S(v);if(H(y))return y;s+=y}}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{if(C(a,1,1))return e();const t=S(ev(a[0]));return H(t)?t:t.length},
DATE:a=>{if(C(a,3,3))return e();const p=a.map(j);for(const v of p)if(H(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return e(_1);const s=(Date.UTC(y,m-1,d)+2209161600000)/864e5;return s>60&&s<2958466?s:e(_1)},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function ev(n){const k=n[0];if(k=='n')return n[1];if(k=='r')return A(n[1],n[2]);if(k=='R'||k=='N')return e(k=='R'?_0:'#NAME?');if(k=='u'){const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return H(x)?x:-x}if(k=='%'){const x=N(ev(n[1]));return H(x)?x:x/100}if(k=='f'){const f=FN[n[1]];return f?f(n[2]):e('#NAME?')}return bn(n[1],ev(n[2]),ev(n[3]))}
const dp=n=>{const o=[];const g=(c,r)=>{const x=M.get(r*32+c);if(x&&x.f)o.push(x)};const w=x=>{if(!Array.isArray(x))return;if(x[0]=='r')g(x[1],x[2]);else if(x[0]=='R'){for(let r=x[2];r<=x[4];r++)for(let j=x[1];j<=x[3];j++)g(j,r)}else for(const y of x)w(y)};w(n);return o};
const fm=v=>H(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
for(const id of f.readdirSync(I)){const ls=f.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n');M=new Map();const ord=[],fs=[];for(const s of ls){if(!s)continue;const[r,c]=s.split('\t');const x={f:null};if(c[0]=='='){x.f=p(c.slice(1));ord.push(r);fs.push(x)}else x.v=c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:+c==c?+c:c;M.set(r.slice(1)*32+r.charCodeAt(0)-64,x)}for(const y of fs)y.d=dp(y.f);for(const y of fs){const sn=new Set([y]),st=[...y.d];for(const h of st){if(h===y){y.c=true;break}if(sn.has(h))continue;sn.add(h);st.push(...h.d)}}f.mkdirSync(O+'/'+id,{recursive:true});f.writeFileSync(O+'/'+id+'/values.txt',ord.map(r=>r+'\t'+fm(A(r.charCodeAt(0)-64,r.slice(1)))+'\n').join(''))}
