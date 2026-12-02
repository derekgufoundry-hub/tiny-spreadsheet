import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'fs';
process.umask(0o22);
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[VE,DE,NE,RE,UE,CE,AE]='#VALUE! #DIV/0! #N/A #REF! #NUM! #CIRC! #NAME?'.split(' ').map(s=>'\x01'+s);
const Z=v=>v&&v[0]==='\x01';
const H=v=>Math.trunc(v);
const R2='\\$?[A-Z]\\$?[1-9]\\d?\\d?',TOK=new RegExp('\\s*(?:(\\d+(?:\\.\\d+)?)|("(?:[^"]|"")*")|('+R2+'(?::'+R2+')?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))','y');
function P(src){const t=[];TOK.lastIndex=0;for(let m;(m=TOK.exec(src));)t.push(m);let i=0;
const o=v=>t[i]&&t[i][5]===v;
const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a;};
const r=()=>{const e=t[i++];if(e[1])return['l',+e[1]];if(e[2])return['l',e[2].slice(1,-1).replaceAll('""','"')];
if(e[3]){const y=e[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]),a=y[0],k=y[1]||a;for(let i=0;i<2;i++)if(a[i]>k[i]){[a[i],k[i]]=[k[i],a[i]];}return['g',{a:a[0],b:a[1],c:k[0],d:k[1]},y.length<2];}
if(e[4]){const w=e[4].toUpperCase(),a=[];if(!o('('))return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['w',w];for(i++;!o(')');o(',')&&i++)a.push(n());i++;return['f',w,a];}
const x=n();i++;return x;};
const u=()=>o('-')||o('+')?['u',t[i++][5],u()]:r();
const pc=()=>{let a=u();while(o('%')){i++;a=['p',a];}return a;};
const n=b(b(b(b(b(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
const e=n();if(i<t.length)throw 0;return e}
function W(text){const M=[],o=[];
for(const l of text.split('\n')){if(!l)continue;const[f,s]=l.split('\t'),c=f.charCodeAt(0)-64,r=+f.slice(1),x={};if(s[0]==='='){try{x.a=P(s.slice(1));}catch{x.e=VE;}o.push([f,c,r]);}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;M[r*32+c]=x;}
const d=x=>{if(!x._d){const e=x._d=new Set(),w=n=>{const k=n[0];if(k==='g'){const q=n[1];for(let r=q.b;r<=q.d;r++)for(let c=q.a;c<=q.c;c++){const y=M[r*32+c];y&&y.a&&e.add(y);}return;}if(k==='f')return n[2].forEach(w);if(k==='b')w(n[3]);if(n[2]||n[1]&&k==='p')w(n[2]||n[1]);};w(x.a);}return x._d;};
const h=new Set(),cyc=(f,s=new Set([f]),o=f)=>{for(const y of d(f)){if(y===o)return 1;if(!s.has(y)&&cyc(y,s.add(y),o))return 1;}return 0;};
for(const f of M)if(f&&f.a&&cyc(f))h.add(f);
const G=(c,r)=>{const x=M[r*32+c]||{v:null};if(h.has(x))throw CE;if(Z(x.e))throw x.e;if(x.v!==undefined)return x.v;try{x.v=Y(x.a);}catch(e){throw x.e=e;}return x.v;};
const C=(q,j)=>{const o=[];for(let r=q.b;r<=q.d;r++)for(let c=q.a;c<=q.c;c++)try{o.push(G(c,r));}catch(e){if(j)o.push(e);else throw e}return o;};
const N=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(Z(v))throw v;if(typeof v==='boolean')return+v;const m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);if(!m)throw VE;return+m[1]/(m[2]?100:1);};
const T=v=>{if(typeof v==='string')return v;if(v===null)return '';if(Z(v))throw v;return typeof v==='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);};
const B=v=>{if(typeof v==='boolean')return v;if(Z(v))throw v;if(v===null)return false;if(typeof v==='number')return!!v;return{TRUE:true,FALSE:false}[v.toUpperCase()]??(()=>{throw VE})();};
const Q=v=>v===+v?0:typeof v==='string'?1:2;
const R=(a,b)=>{if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;if(b===null)b=typeof a==='number'?0:typeof a==='string'?'':false;const x=Q(a)-Q(b);if(x)return x<0?-1:1;if(typeof a==='string')a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const V=(a,b)=>a!==null&&b!==null&&!Z(a)&&!Z(b)&&Q(a)===Q(b);
const g=n=>n[0]==='g'?n[1]:null;
const K=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!V(x,v))continue;const o=R(x,v);if(t===0){if(o===0)return k;continue;}if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const U=a=>a.flatMap(n=>{const q=g(n);return q?C(q).filter(v=>v===+v):[N(Y(n))];});
const s=(a,l)=>{L(a,1,2);const t=T(Y(a[0])),n=a.length===2?H(N(Y(a[1]))):1;if(n<0)throw VE;return l?t.slice(0,n):n===0?'':t.slice(-n);};
const p=(a,k)=>{L(a,1,1);let n=H(N(Y(a[0])));if(n<61||n>2958465)throw UE;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const $=x=>{if(!isFinite(x))throw UE;return x};
const L=(a,l,h)=>{if(a.length<l||a.length>h)throw VE};
const F={
SUM:a=>$(U(a).reduce((s,v)=>s+v,0)),
AVERAGE:a=>{const x=U(a);if(!x.length)throw DE;return $(F.SUM(a)/x.length);},
MIN:a=>{const x=U(a);return x.length?Math.min(...x):0;},
MAX:a=>{const x=U(a);return x.length?Math.max(...x):0;},
COUNT:a=>{let n=0;for(const x of a){const q=g(x);if(q){for(const v of C(q,1))if(v===+v)n++;}else{try{const v=Y(x);n+=v===+v||typeof v==='boolean'||(typeof v==='string'&&(N(v),1));}catch{}}}return n;},
IF:a=>{L(a,2,3);const c=B(Y(a[0]));return c?Y(a[1]):a.length===3?Y(a[2]):false;},
VLOOKUP:a=>{L(a,3,4);const v=Y(a[0]);if(v===null)throw NE;const q=g(a[1]);if(!q)throw VE;const c=H(N(Y(a[2]))),ap=a.length===4?B(Y(a[3])):true;if(c<1)throw VE;if(c>q.c-q.a+1)throw RE;const k=K(v,C({...q,c:q.a},1),ap?1:0);if(k<0)throw NE;return G(q.a+c-1,q.b+k);},
INDEX:a=>{L(a,2,3);const q=g(a[0]);if(!q)throw VE;let r=H(N(Y(a[1]))),c=1;if(a.length===3)c=H(N(Y(a[2])));else if(q.b===q.d&&q.c>q.a){c=r;r=1;}if(r<1||c<1)throw VE;if(r>q.d-q.b+1||c>q.c-q.a+1)throw RE;return G(q.a+c-1,q.b+r-1);},
MATCH:a=>{L(a,2,3);const v=Y(a[0]);if(v===null)throw NE;const q=g(a[1]);if(!q)throw VE;let t=1;if(a.length===3)t=Math.sign(H(N(Y(a[2]))));if(q.b!==q.d&&q.a!==q.c)throw NE;const k=K(v,C(q,1),t);if(k<0)throw NE;return k+1;},
CONCAT:a=>a.flatMap(n=>{const q=g(n);return q?C(q):[Y(n)];}).map(T).join(''),
LEFT:a=>s(a,1),RIGHT:a=>s(a,0),
LEN:a=>{L(a,1,1);return T(Y(a[0])).length;},
DATE:a=>{L(a,3,3);const y=a.map(n=>H(N(Y(n))));y[1]--;if(y[0]<1900||y[0]>9999)throw UE;const s=Date.UTC(...y)/864e5+25569;if(!Number.isFinite(s)||s<61||s>2958465)throw UE;return s;},
YEAR:a=>p(a,0),MONTH:a=>p(a,1),DAY:a=>p(a,2)};
function Y(n){switch(n[0]){
case'l':return n[1];
case'w':throw AE;
case'g':if(!n[2])throw VE;return G(n[1].a,n[1].b);
case'u':{const v=Y(n[2]);return n[1]==='+'?v:-N(v)||0;}
case'p':return N(Y(n[1]))/100;
case'f':return(F[n[1]]||(()=>{throw AE})())(n[2]);
case'b':return X(n[1],Y(n[2]),Y(n[3]));}throw VE}
function X(o,a,b){if(o==='&')return T(a)+T(b);if(/[<>=]/.test(o)){const r=R(a,b);return o==='='?r===0:o==='<>'?r!==0:o==='<'?r<0:o==='>'?r>0:o==='<='?r<=0:r>=0;}const x=N(a),y=N(b);if(o==='+')return $(x+y);if(o==='-')return $(x-y);if(o==='*')return $(x*y);if(o==='/'){if(y===0)throw DE;return $(x/y);}if(!x){if(!y)throw UE;if(y<0)throw DE;}const q=x**y;if(q!=q)throw UE;return $(q);}
const f=v=>v===null?'0':typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+v;
return o.map(([r,c,e])=>{try{return r+'\t'+f(G(c,e))+'\n';}catch(t){return r+'\t'+t.slice(1)+'\n';}}).join('')}
for(const id of readdirSync(I)){let t;try{t=readFileSync(I+'/'+id+'/workbook.txt','utf8');}catch{continue;}
const d=O+'/'+id;mkdirSync(d,{recursive:true});writeFileSync(d+'/values.txt',W(t))}
