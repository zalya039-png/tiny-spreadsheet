import*as f from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
const isE=v=>v?.e,TH=v=>{if(isE(v))throw v;return v;};
const[V,D,RF,NA,NM,CI,NME]='#VALUE! #DIV/0! #REF! #N/A #NUM! #CIRC! #NAME?'.split(' ').map(c=>({e:c}));
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TR=/\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function parse(s){
  const t=[...s.matchAll(TR)];
  let i=0;
  const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
  const pre=()=>{
    const x=t[i++];
    if(x[1])return[0,+x[1]];
    if(x[2])return[0,x[2].slice(1,-1)];
    if(x[3]){
      const p=x[3].replaceAll('$','').split(':'),a=at(p[0]),b=at(p[1]||p[0]),u=Math.min,v=Math.max;
      return p[1]?[2,u(a[0],b[0]),u(a[1],b[1]),v(a[0],b[0]),v(a[1],b[1])]:[1,a[0],a[1]];
    }
    if(x[4]){
      const w=x[4].toUpperCase();
      if(t[i]?.[5]==='('){
        i++;const a=[];
        if(t[i]?.[5]!==')'){a.push(ex(0));while(t[i]?.[5]===','){i++;a.push(ex(0));}}
        i++;return[4,w,a];
      }
      return w==='TRUE'||w==='FALSE'?[0,w==='TRUE']:[3,w];
    }
    if(x[5]==='-'||x[5]==='+')return[5,x[5],ex(6)];
    const g=ex(0);i++;return g;
  };
  const ex=p=>{
    let a=pre();
    for(;;){
      if(t[i]?.[5]==='%'){i++;a=[6,a];continue;}
      const o=t[i]?.[5],q=P[o];
      if(q===undefined||q<p)break;
      i++;a=[7,o,a,ex(q+1)];
    }
    return a;
  };
  return ex(0);
}
const DM=['getUTCFullYear','getUTCMonth','getUTCDate'];
function wb(text){
  const C=[];
  for(const l of text.split('\n')){
    if(!l)continue;
    const[ref,s]=l.split('\t'),[c,r]=at(ref),x={c,r,ref};
    if(s[0]==='=')x.a=parse(s.slice(1));
    else x.v=s[0]==="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':s!==''&&+s==s?+s:s;
    C[r*32+c]=x;
  }
  const L=C.filter(x=>x&&x.a),st=[];
  const fin=x=>isFinite(x)?x:NM;
  const gv=(c,r)=>{
    const x=C[r*32+c];
    if(!x)return null;
    if(!x.a)return x.v;
    if(x.v!==undefined)return x.v;
    const j=st.indexOf(x);
    if(j>=0){st.slice(j).forEach(y=>y.p=1);return CI;}
    st.push(x);
    let v;
    try{v=ev(x.a)??0;}catch(e){v=isE(e)?e:V;}
    st.pop();
    return x.v=x.p?CI:v;
  };
  const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%)?\s*$/;
  const N=v=>{if(+v===v)return v;if(v===null)return 0;if(isE(v))return v;if(typeof v=='boolean')return v?1:0;const m=NT.exec(v);return m?m[2]?+m[1]/100:+m[1]:V;};
  const T=v=>typeof v=='string'?v:v===null?'':isE(v)?v:v===true?'TRUE':v===false?'FALSE':v===0?'0':''+ +v.toPrecision(15);
  const B=v=>{if(typeof v=='boolean')return v;if(isE(v))return v;if(v===null)return false;if(+v===v)return v!==0;const u=v.toUpperCase();return u==='TRUE'||u==='FALSE'?u==='TRUE':V;};
  const z=v=>+v===v?0:typeof v=='string'?'':false;
  const or2=(a,b)=>{
    a=a===null?z(b):a;b=b===null?z(a):b;
    const x=+a===a?0:typeof a=='string'?1:2,y=+b===b?0:typeof b=='string'?1:2;
    if(x!==y)return x-y;
    if(x===1){const u=a.toLowerCase(),w=b.toLowerCase();return(u>w)-(u<w);}
    return(a>b)-(a<b);
  };
  const rc=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
  const cells=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(gv(c,r));return o;};
  const nums=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cells(q)){if(isE(v))throw v;if(+v===v)o.push(v);}}else o.push(TH(N(ev(n))));}return o;};
  const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(typeof x!=typeof v)continue;const o=or2(x,v);if(!t&&!o)return k;if(t&&(t>0?o<=0:o>=0))f=k;else if(t)break;}return f;};
  const ar=(f,l,h)=>a=>a.length>=l&&a.length<=h?f(a):V;
  const G=(a,i)=>Math.trunc(TH(N(ev(a[i]))));
  const agg=(a,f)=>f(nums(a));
  const side=(a,l)=>{const t=TH(T(ev(a[0])));const n=a.length===2?G(a,1):1;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n);};
  const part=(a,k)=>{const n=Math.floor(TH(N(ev(a[0]))));if(n<61||n>2958465)return NM;const d=new Date((n-25569)*864e5);return d[DM[k]]()+(k===1);};
  const FN={
    SUM:a=>agg(a,x=>fin(x.reduce((s,y)=>s+y,0))),
    AVERAGE:a=>agg(a,x=>x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):D),
    MIN:a=>agg(a,x=>x.length?Math.min(...x):0),
    MAX:a=>agg(a,x=>x.length?Math.max(...x):0),
    COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cells(q))if(+v===v)n++;continue;}let v;try{v=ev(x);}catch(e){continue;}if(+v===v||typeof v=='boolean'||typeof v=='string'&&!isE(N(v)))n++;}return n;},
    IF:ar(a=>{const c=TH(B(ev(a[0])));return c?ev(a[1]):a.length===3?ev(a[2]):false;},2,3),
    VLOOKUP:ar(a=>{const v=TH(ev(a[0]));if(v===null)return NA;const q=rc(a[1]);if(!q)return V;const c=G(a,2),p=a.length===4?TH(B(ev(a[3]))):true,k=c<1?V:c>q[3]-q[1]+1?RF:look(v,cells([2,q[1],q[2],q[1],q[4]]),p?1:0);return isE(k)?k:k<0?NA:gv(q[1]+c-1,q[2]+k);},3,4),
    INDEX:ar(a=>{const q=rc(a[0]);if(!q)return V;let r=G(a,1),c=a.length===3?G(a,2):1;if(a.length===2&&q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1||r>q[4]-q[2]+1||c>q[3]-q[1]+1)return r<1||c<1?V:RF;return gv(q[1]+c-1,q[2]+r-1);},2,3),
    MATCH:ar(a=>{const v=TH(ev(a[0]));if(v===null)return NA;const q=rc(a[1]);if(!q)return V;const t=a.length===3?Math.sign(G(a,2)):1;if(q[2]!==q[4]&&q[1]!==q[3])return NA;const k=look(v,cells(q),t);return k<0?NA:k+1;},2,3),
    CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cells(q):[ev(x)])s+=TH(T(v));}return s;},
    LEFT:ar(a=>side(a,1),1,2),RIGHT:ar(a=>side(a,0),1,2),
    LEN:ar(a=>TH(T(ev(a[0]))).length,1,1),
    DATE:ar(a=>{const y=G(a,0),m=G(a,1),d=G(a,2);const s=(Date.UTC(y,m-1,1)+(d-1)*864e5)/864e5+25569;return y<1900||y>9999||s<61||s>2958465?NM:s;},3,3),
    YEAR:ar(a=>part(a,0),1,1),MONTH:ar(a=>part(a,1),1,1),DAY:ar(a=>part(a,2),1,1),
  };
  function ev(n){
    switch(n[0]){
      case 0:return n[1];
      case 1:return gv(n[1],n[2]);
      case 2:return V;
      case 3:return NME;
      case 5:{const v=ev(n[2]);return n[1]==='+'?v:-TH(N(v))||0;}
      case 6:return TH(N(ev(n[1])))/100;
      case 4:{const f=FN[n[1]];if(f===undefined)return NME;try{return f(n[2]);}catch(e){return e?.e?e:V;}}
      case 7:{
        const a=ev(n[2]),b=ev(n[3]),op=n[1];
        if(op==='&')return TH(T(a))+TH(T(b));
        if(op==='='||op==='<>'||op==='<'||op==='>'||op==='<='||op==='>='){
          const o=or2(TH(a),TH(b));
          return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];
        }
        const x=TH(N(a)),y=TH(N(b));
        if(op==='+')return fin(x+y);
        if(op==='-')return fin(x-y);
        if(op==='*')return fin(x*y);
        if(op==='/')return y===0?D:fin(x/y);
        if(x===0&&y===0)return NM;
        if(x===0&&y<0)return D;
        const p=Math.pow(x,y);
        return p!==p?NM:fin(p);
      }
    }
  }
  const fmt=v=>isE(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':''+v;
  return L.map(x=>x.ref+'\t'+fmt(gv(x.c,x.r))+'\n').join('');
}
for(const id of f.readdirSync(I)){
  const o=O+'/'+id;
  f.mkdirSync(o,{recursive:true});
  f.writeFileSync(o+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
