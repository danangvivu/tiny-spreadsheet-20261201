import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const A=process.env.MAKEFUN_INPUT_DIR??'/input',B=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const nn=v=>typeof v=='number',ss=v=>typeof v=='string';
const k=v=>ss(v)&&v[0]=='\x01';
const EC={V:'#VALUE!',D:'#DIV/0!',R:'#REF!',N:'#NAME?',A:'#N/A',U:'#NUM!',C:'#CIRC!'};
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const U=Date.UTC(1899,11,30);
function pa(s){const q=[];let m;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))q.push(m);let i=0;
const o=v=>q[i]&&q[i][5]==v;
const bn=(n,a)=>()=>{let x=n();while(q[i]&&a.includes(q[i][5]))x=['b',q[i++][5],x,n()];return x};
const pr=()=>{const t=q[i++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1).replace(/""/g,'"')];if(t[3]){const[a,b]=t[3].replace(/\$/g,'').split(':').map(at);const c=b||a;return['g',{c1:Math.min(a[0],c[0]),r1:Math.min(a[1],c[1]),c2:Math.max(a[0],c[0]),r2:Math.max(a[1],c[1])},!b]}if(t[4]){const w=t[4].toUpperCase();if(o('(')){i++;const a=[];while(!o(')')){a.push(cm());if(o(','))i++;else break}i++;return['f',w,a]}return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['w',w]}const e=cm();i++;return e};
const un=()=>o('-')||o('+')?['n',q[i++][5],un()]:pr();
const pc=()=>{let a=un();while(o('%')){i++;a=['p',a]}return a};
const cm=bn(bn(bn(bn(bn(pc,'^'),'*/'),'+-'),'&'),'<=>=<>&');
return cm()}
function wb(t){const M=new Map(),Y=[];
for(const l of t.split('\n')){if(!l)continue;const i=l.indexOf('\t'),r=l.slice(0,i),s=l.slice(i+1),x={};
if(s[0]=='='){x.a=pa(s.slice(1));x.f=1;Y.push(r)}else x.v=s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
M.set(at(r)[1]*32+at(r)[0],x)}
const sr=(n,c,r)=>n[0]=='g'?n[2]?n[1].c1==c&&n[1].r1==r:c>=n[1].c1&&c<=n[1].c2&&r>=n[1].r1&&r<=n[1].r2:n[0]=='b'?sr(n[2],c,r)||sr(n[3],c,r):n[0]=='n'?sr(n[2],c,r):n[0]=='p'?sr(n[1],c,r):n[0]=='f'?n[2].some(a=>sr(a,c,r)):false;
const G=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.v!=null)return x.v;if(x.u||sr(x.a,c,r))return'\x01C';x.u=1;x.v=V(x.a);x.u=0;if(x.v===null)x.v=0;return x.v};
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const fn=x=>isFinite(x)?x:'\x01U';
const tn=v=>{if(nn(v))return v;if(v==null)return 0;if(k(v))return v;if(typeof v=='boolean')return v?1:0;const m=R.exec(v);return m?m[2]?+m[1]/100:+m[1]:'\x01V'};
const tt=v=>ss(v)?v:v==null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):v==0?'0':''+Number(v.toPrecision(15));
const tb=v=>{if(typeof v=='boolean')return v;if(k(v))return v;if(v==null)return false;if(nn(v))return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:'\x01V'};
const rk=v=>nn(v)?0:ss(v)?1:2;
const od=(a,b)=>{if(a==null||b==null){if(a==null&&b==null)return 0;if(a==null)a=nn(b)?0:ss(b)?'':false;else b=nn(a)?0:ss(a)?'':false}const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){const c=a.toLowerCase(),d=b.toLowerCase();return c<d?-1:c>d?1:0}return a<b?-1:a>b?1:0};
const st=(a,b)=>a!=null&&b!=null&&!k(a)&&!k(b)&&rk(a)==rk(b);
const rc=n=>n[0]=='g'?n[1]:null;
const al=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(G(c,r));return o};
const nm=a=>{const o=[];for(const x of a){const q=rc(x);if(q)for(const v of al(q)){if(k(v))return v;if(nn(v))o.push(v)}else{const v=tn(V(x));if(k(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let g=-1;for(let i=0;i<l.length;i++){const x=l[i];if(!st(x,v))continue;const o=od(x,v);if(t==0){if(o==0)return i}else if(t==1?o<=0:o>=0)g=i;else break}return g};
const wh=v=>k(v)?v:Math.trunc(v);
const sd=(a,l)=>{if(a.length<1||a.length>2)return'\x01V';const t=tt(V(a[0]));if(k(t))return t;const n=a.length==2?wh(tn(V(a[1]))):1;if(k(n))return n;if(n<0)return'\x01V';return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,j)=>{if(a.length!=1)return'\x01V';let n=tn(V(a[0]));if(k(n))return n;n=Math.floor(n);if(n<61||n>2958465)return'\x01U';const w=new Date(U+n*864e5);return[w.getUTCFullYear(),w.getUTCMonth()+1,w.getUTCDate()][j]};
const sm=(a,d)=>{const x=nm(a);if(k(x))return x;let s=0;for(const v of x)s+=v;return d?x.length?fn(s/x.length):'\x01D':fn(s)};
const ex=(a,h)=>{const x=nm(a);if(k(x))return x;let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m};
const F={SUM:a=>sm(a,0),AVERAGE:a=>sm(a,1),MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of al(q))if(nn(v))n++;continue}const v=V(x);if(nn(v))n++;else if(typeof v=='boolean'||(ss(v)&&!k(tn(v))))n++}return n},
IF:a=>{if(a.length<2||a.length>3)return'\x01V';const c=tb(V(a[0]));return k(c)?c:c?V(a[1]):a.length==3?V(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return'\x01V';const v=V(a[0]);if(k(v))return v;if(v==null)return'\x01A';const q=rc(a[1]);if(!q)return'\x01V';const c=wh(tn(V(a[2])));if(k(c))return c;const p=a.length==4?tb(V(a[3])):true;if(k(p))return p;if(c<1)return'\x01V';if(c>q.c2-q.c1+1)return'\x01R';const j=lk(v,al({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),p?1:0);return j<0?'\x01A':G(q.c1+c-1,q.r1+j)},
INDEX:a=>{if(a.length<2||a.length>3)return'\x01V';const q=rc(a[0]);if(!q)return'\x01V';let r=wh(tn(V(a[1])));if(k(r))return r;let c=1;if(a.length==3){c=wh(tn(V(a[2])));if(k(c))return c}else if(q.r1==q.r2&&q.c2>q.c1){c=r;r=1}if(r<1||c<1)return'\x01V';if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return'\x01R';return G(q.c1+c-1,q.r1+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return'\x01V';const v=V(a[0]);if(k(v))return v;if(v==null)return'\x01A';const q=rc(a[1]);if(!q)return'\x01V';let t=1;if(a.length==3){t=wh(tn(V(a[2])));if(k(t))return t;t=Math.sign(t)}if(q.r1!=q.r2&&q.c1!=q.c2)return'\x01A';const j=lk(v,al(q),t);return j<0?'\x01A':j+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?al(q):[V(x)]){const t=tt(v);if(k(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!=1)return'\x01V';const t=tt(V(a[0]));return k(t)?t:t.length},
DATE:a=>{if(a.length!=3)return'\x01V';const p=[];for(const x of a){const v=wh(tn(V(x)));if(k(v))return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return'\x01U';const s=(Date.UTC(y,m-1,d)-U)/864e5;return s!=s||s<61||s>2958465?'\x01U':s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const bi=(o,a,b)=>{if(o=='&'){const s=tt(a);if(k(s))return s;const t=tt(b);return k(t)?t:s+t}if('<=>=<>'.includes(o)){if(k(a))return a;if(k(b))return b;const d=od(a,b);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}const x=tn(a);if(k(x))return x;const y=tn(b);if(k(y))return y;if(o=='+')return fn(x+y);if(o=='-')return fn(x-y);if(o=='*')return fn(x*y);if(o=='/')return y==0?'\x01D':fn(x/y);if(x==0&&y==0)return'\x01U';if(x==0&&y<0)return'\x01D';const p=x**y;return p!=p?'\x01U':fn(p)};
function V(n){const t=n[0];if(t=='l')return n[1];if(t=='g')return n[2]?G(n[1].c1,n[1].r1):'\x01V';if(t=='w')return'\x01N';if(t=='n'){const v=V(n[2]);if(n[1]=='+')return v;const x=tn(v);return k(x)?x:x==0?0:-x}if(t=='p'){const x=tn(V(n[1]));return k(x)?x:x/100}if(t=='f'){const g=F[n[1]];return g?g(n[2]):'\x01N'}return bi(n[1],V(n[2]),V(n[3]))}
const fm=v=>k(v)?EC[v[1]]:ss(v)?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(v==0?0:v);
return Y.map(r=>`${r}	${fm(G(...at(r)))}
`).join('')}
for(const id of readdirSync(A).sort()){const o=B+'/'+id;mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',wb(readFileSync(A+'/'+id+'/workbook.txt','utf8')))}
