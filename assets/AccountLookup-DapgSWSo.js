import{r as o,j as e,q as n}from"./index-Ejy49Tnx.js";import{w as v,af as g,ag as d,T as r,L as P,k as w,R as T,f as A,ah as C,d as S,u as I,b8 as W,P as R,b5 as D,p as _,b9 as z,j as M}from"./index-XjjphORp.js";import{u as f,D as $,S as q}from"./index-BI7CoH8v.js";S.extend(I);const B=n.div`
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 2em;
  margin-bottom: 0.5em;
`,y=n.div`
  color: ${({theme:t})=>t.primary1};
  opacity: ${t=>t.faded?.3:1};
  padding: 0 20px;
  user-select: none;
  :hover {
    cursor: pointer;
  }
`,F=n(C)`
  -webkit-overflow-scrolling: touch;
`,L=n.div`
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
`,G=n.div``,m=n(d)`
  align-items: center;
  text-align: center;
  color: ${({theme:t})=>t.text1};
  & > * {
    font-size: 16px;
  }

  @media screen and (max-width: 600px) {
    font-size: 15px;
  }
`;function N({lps:t,disbaleLinks:l,maxItems:b=10}){const x=f("(max-width: 600px)"),k=f("(max-width: 800px)"),[s,u]=o.useState(1),[h,j]=o.useState(1),i=b;o.useEffect(()=>{j(1),u(1)},[t]),o.useEffect(()=>{if(t){let a=1;Object.keys(t).length%i===0&&(a=0),j(Math.floor(Object.keys(t).length/i)+a)}},[i,t]);const E=({lp:a,index:c})=>e.jsxs(L,{style:{height:"48px"},disbaleLinks:l,focus:!0,children:[!x&&e.jsx(m,{area:"number",fontWeight:"700",children:c}),e.jsx(m,{area:"name",fontWeight:"700",justifyContent:"flex-start",children:e.jsx(w,{style:{marginLeft:x?0:"1rem",whiteSpace:"nowrap"},to:"/analytics/account/"+a.user.id,children:k?a.user.id.slice(0,4)+"..."+a.user.id.slice(38,42):a.user.id})}),e.jsx(m,{children:e.jsx(w,{area:"pair",to:"/analytics/pair/"+a.pairAddress,children:e.jsxs(T,{children:[!x&&e.jsx($,{a0:a.token0,a1:a.token1,size:16,margin:!0}),a.pairName]})})}),e.jsx(m,{area:"value",children:A(a.usd,!0)})]}),p=t&&t.slice(i*(s-1),s*i).map((a,c)=>e.jsxs("div",{children:[e.jsx(E,{index:(s-1)*10+c+1,lp:a},c),e.jsx(g,{})]},c));return e.jsxs(G,{children:[e.jsxs(L,{center:!0,disbaleLinks:l,style:{height:"fit-content",padding:" 0 0 1rem 0"},children:[!x&&e.jsx(d,{alignItems:"center",justifyContent:"flex-start",children:e.jsx(r.main,{area:"number",children:"#"})}),e.jsx(d,{alignItems:"center",justifyContent:"flex-start",children:e.jsx(r.main,{area:"name",children:"Account"})}),e.jsx(d,{alignItems:"center",justifyContent:"flexEnd",children:e.jsx(r.main,{area:"pair",children:"Pair"})}),e.jsx(d,{alignItems:"center",justifyContent:"flexEnd",children:e.jsx(r.main,{area:"value",children:"Value"})})]}),e.jsx(g,{}),e.jsx(F,{p:0,children:p||e.jsx(P,{})}),e.jsxs(B,{children:[e.jsx("div",{onClick:()=>u(s===1?s:s-1),children:e.jsx(y,{faded:s===1,children:"←"})}),e.jsx(r.body,{children:"Page "+s+" of "+h}),e.jsx("div",{onClick:()=>u(s===h?s:s+1),children:e.jsx(y,{faded:s===h,children:"→"})})]})]})}const O=v(N),H=n.div`
  @media screen and (max-width: 600px) {
    width: 100%;
  }
`;function V(){o.useEffect(()=>{window.scrollTo(0,0)},[]);const t=W(),l=f("(max-width: 600px)");return e.jsx(R,{children:e.jsxs(D,{children:[e.jsxs(_,{children:[e.jsx(r.largeHeader,{children:"Wallet analytics"}),!l&&e.jsx(q,{small:!0})]}),e.jsx(H,{children:e.jsx(z,{})}),e.jsx(r.main,{fontSize:"1.125rem",style:{marginTop:"2rem"},children:"Top Liquidity Positions"}),e.jsx(M,{children:t&&t.length>0?e.jsx(O,{lps:t,maxItems:200}):e.jsx(P,{})})]})})}const Q=v(V);export{Q as default};
