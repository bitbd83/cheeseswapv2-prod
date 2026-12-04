import{bT as P,r as s,aw as e,aR as m,q as l,bP as T}from"./index-bk8dhk9b.js";import{aa as h,T as r,L as v,n as y,R as A,f as C,d as S,u as I,a_ as R,P as W,aX as _,g as D,a$ as $,k as z}from"./index-Bo1BfDsb.js";import{u as E,D as M,S as q}from"./index-BaexLsQ4.js";import"./index-DtDTv3r-.js";import"./chevron-right-tljy-rwj.js";import"./search-r6Xzvjsb.js";S.extend(I);const B=l.div`
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 2em;
  margin-bottom: 0.5em;
`,w=l.div`
  color: ${({theme:t})=>t.primary1};
  opacity: ${t=>t.faded?.3:1};
  padding: 0 20px;
  user-select: none;
  :hover {
    cursor: pointer;
  }
`,F=l(T)`
  -webkit-overflow-scrolling: touch;
`,L=l.div`
  display: grid;
  grid-gap: 1em;
  grid-template-columns: 10px 1.5fr 1fr 1fr;
  grid-template-areas: 'number name pair value';
  padding: 0 4px;

  > * {
    justify-content: flex-end;
  }

  @media screen and (max-width: 1080px) {
    grid-template-columns: 10px 1.5fr 1fr 1fr;
    grid-template-areas: 'number name pair value';
  }

  @media screen and (max-width: 600px) {
    grid-template-columns: 1fr 1fr 1fr;
    grid-template-areas: 'name pair value';
  }
`,G=l.div``,d=l(m)`
  align-items: center;
  text-align: center;
  color: ${({theme:t})=>t.text1};
  & > * {
    font-size: 16px;
  }

  @media screen and (max-width: 600px) {
    font-size: 15px;
  }
`;function N({lps:t,disbaleLinks:o,maxItems:b=10}){const u=E("(max-width: 600px)"),k=E("(max-width: 800px)"),[n,f]=s.useState(1),[p,g]=s.useState(1),c=b;s.useEffect(()=>{g(1),f(1)},[t]),s.useEffect(()=>{if(t){let a=1;Object.keys(t).length%c===0&&(a=0),g(Math.floor(Object.keys(t).length/c)+a)}},[c,t]);const j=({lp:a,index:i})=>e.createElement(L,{style:{height:"48px"},disbaleLinks:o,focus:!0},!u&&e.createElement(d,{area:"number",fontWeight:"700"},i),e.createElement(d,{area:"name",fontWeight:"700",justifyContent:"flex-start"},e.createElement(y,{style:{marginLeft:u?0:"1rem",whiteSpace:"nowrap"},to:"/analytics/account/"+a.user.id},k?a.user.id.slice(0,4)+"..."+a.user.id.slice(38,42):a.user.id)),e.createElement(d,null,e.createElement(y,{area:"pair",to:"/analytics/pair/"+a.pairAddress},e.createElement(A,null,!u&&e.createElement(M,{a0:a.token0,a1:a.token1,size:16,margin:!0}),a.pairName))),e.createElement(d,{area:"value"},C(a.usd,!0))),x=t&&t.slice(c*(n-1),n*c).map((a,i)=>e.createElement("div",{key:i},e.createElement(j,{key:i,index:(n-1)*10+i+1,lp:a}),e.createElement(h,null)));return e.createElement(G,null,e.createElement(L,{center:!0,disbaleLinks:o,style:{height:"fit-content",padding:" 0 0 1rem 0"}},!u&&e.createElement(m,{alignItems:"center",justifyContent:"flex-start"},e.createElement(r.main,{area:"number"},"#")),e.createElement(m,{alignItems:"center",justifyContent:"flex-start"},e.createElement(r.main,{area:"name"},"Account")),e.createElement(m,{alignItems:"center",justifyContent:"flexEnd"},e.createElement(r.main,{area:"pair"},"Pair")),e.createElement(m,{alignItems:"center",justifyContent:"flexEnd"},e.createElement(r.main,{area:"value"},"Value"))),e.createElement(h,null),e.createElement(F,{p:0},x||e.createElement(v,null)),e.createElement(B,null,e.createElement("div",{onClick:()=>f(n===1?n:n-1)},e.createElement(w,{faded:n===1},"←")),e.createElement(r.body,null,"Page "+n+" of "+p),e.createElement("div",{onClick:()=>f(n===p?n:n+1)},e.createElement(w,{faded:n===p},"→"))))}const O=P(N),H=l.div`
  @media screen and (max-width: 600px) {
    width: 100%;
  }
`;function V(){s.useEffect(()=>{window.scrollTo(0,0)},[]);const t=R(),o=E("(max-width: 600px)");return e.createElement(W,null,e.createElement(_,null,e.createElement(D,null,e.createElement(r.largeHeader,null,"Wallet analytics"),!o&&e.createElement(q,{small:!0})),e.createElement(H,null,e.createElement($,null)),e.createElement(r.main,{fontSize:"1.125rem",style:{marginTop:"2rem"}},"Top Liquidity Positions"),e.createElement(z,null,t&&t.length>0?e.createElement(O,{lps:t,maxItems:200}):e.createElement(v,null))))}const Z=P(V);export{Z as default};
