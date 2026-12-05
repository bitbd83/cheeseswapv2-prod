import{r as c,j as e,q as h}from"./index-Ejy49Tnx.js";import{w as T,b6 as P,ag as x,af as S,T as k,S as O,ah as U,am as A,U as V,k as R,V as E,f as y,G as M,d as q,u as B}from"./index-XjjphORp.js";import{u as w}from"./index-BI7CoH8v.js";q.extend(B);const F=h.div`
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 2em;
  margin-bottom: 2em;
`,D=h.div`
  color: ${({theme:i})=>i.primary1};
  opacity: ${i=>i.faded?.3:1};
  padding: 0 20px;
  user-select: none;
  :hover {
    cursor: pointer;
  }
`,G=h(U)`
  -webkit-overflow-scrolling: touch;
`,I=h.div`
  display: grid;
  grid-gap: 1em;
  min-width: 900px;
  grid-template-columns: 1.5fr 0.6fr 1fr 1fr 1fr 1fr;
  grid-template-areas: 'name symbol liq vol price change';
  padding: 0 1.125rem;

  > * {
    justify-content: flex-end;

    &:first-child {
      justify-content: flex-start;
      text-align: left;
      width: 100px;
    }
  }
`,W=h.div`
  overflow-x: auto;
`,p=h(O)`
  text-align: end;
  &:hover {
    cursor: pointer;
    opacity: 0.6;
  }
  user-select: none;
  color: ${({theme:i})=>i.text1};

  @media screen and (max-width: 640px) {
    font-size: 0.85rem;
  }
`,f=h(x)`
  align-items: center;
  text-align: center;
  color: ${({theme:i})=>i.text1};

  & > * {
    font-size: 14px;
  }

  @media screen and (max-width: 600px) {
    font-size: 16px;
  }
`,r={LIQ:"totalLiquidityUSD",VOL:"oneDayVolumeUSD",SYMBOL:"symbol",NAME:"name",PRICE:"priceUSD",CHANGE:"priceChangeUSD"};function Y({tokens:i,itemMax:l=10}){const[a,g]=c.useState(1),[j,L]=c.useState(1),[n,u]=c.useState(!0),[s,m]=c.useState(r.LIQ),b=w("(max-width: 680px)"),N=w("(max-width: 600px)");c.useEffect(()=>{L(1),g(1)},[i]);const d=c.useMemo(()=>i&&Object.keys(i).filter(t=>!P.includes(t)).map(t=>i[t]),[i]);c.useEffect(()=>{if(i&&d){let t=1;d.length%l===0&&(t=0),L(Math.floor(d.length/l)+t)}},[i,d,l]);const C=c.useMemo(()=>d&&d.sort((t,o)=>s===r.SYMBOL||s===r.NAME?t[s]>o[s]?(n?-1:1)*1:(n?-1:1)*-1:parseFloat(t[s])>parseFloat(o[s])?(n?-1:1)*1:(n?-1:1)*-1).slice(l*(a-1),a*l),[d,l,a,n,s]),v=({item:t,index:o})=>e.jsxs(I,{style:{height:"48px"},focus:!0,children:[e.jsx(f,{area:"name",fontWeight:"700",children:e.jsxs(A,{children:[!b&&e.jsx("div",{style:{marginRight:"1rem",width:"10px"},children:o}),e.jsx(V,{address:t.id}),e.jsx(R,{style:{marginLeft:"16px",whiteSpace:"nowrap"},to:"/analytics/token/"+t.id,children:e.jsx(E,{text:t.name,maxCharacters:N?8:16,adjustSize:!0,link:!0})})]})}),e.jsx(f,{area:"symbol",color:"text",fontWeight:"700",children:e.jsx(E,{text:t.symbol.toUpperCase(),maxCharacters:5})}),e.jsx(f,{area:"liq",children:y(t.totalLiquidityUSD,!0)}),e.jsx(f,{area:"vol",children:Number.isFinite(Number(t.oneDayVolumeUSD))?y(t.oneDayVolumeUSD,!0):"—"}),e.jsx(f,{area:"price",color:"text",fontWeight:"700",children:Number.isFinite(Number(t.priceUSD))?y(t.priceUSD,!0):"—"}),e.jsx(f,{area:"change",children:M(t.priceChangeUSD)})]});return e.jsxs(W,{children:[e.jsxs(I,{center:!0,style:{height:"fit-content",padding:"0 1.125rem 1rem 1.125rem"},children:[e.jsx(x,{alignItems:"center",justifyContent:"flexStart",children:e.jsxs(p,{color:"text",area:"name",fontWeight:"700",onClick:t=>{m(r.NAME),u(s!==r.NAME?!0:!n)},children:["Name ",s===r.NAME?n?"↓":"↑":""]})}),e.jsx(x,{alignItems:"center",children:e.jsxs(p,{area:"symbol",onClick:t=>{m(r.SYMBOL),u(s!==r.SYMBOL?!0:!n)},children:["Symbol ",s===r.SYMBOL?n?"↓":"↑":""]})}),e.jsx(x,{alignItems:"center",children:e.jsxs(p,{area:"liq",onClick:t=>{m(r.LIQ),u(s!==r.LIQ?!0:!n)},children:["Liquidity ",s===r.LIQ?n?"↓":"↑":""]})}),e.jsx(x,{alignItems:"center",children:e.jsxs(p,{area:"vol",onClick:t=>{m(r.VOL),u(s!==r.VOL?!0:!n)},children:["Volume (24hrs)",s===r.VOL?n?"↓":"↑":""]})}),e.jsx(x,{alignItems:"center",children:e.jsxs(p,{area:"price",onClick:t=>{m(r.PRICE),u(s!==r.PRICE?!0:!n)},children:["Price ",s===r.PRICE?n?"↓":"↑":""]})}),e.jsx(x,{alignItems:"center",children:e.jsxs(p,{area:"change",onClick:t=>{m(r.CHANGE),u(s!==r.CHANGE?!0:!n)},children:["Price Change (24hrs)",s===r.CHANGE?n?"↓":"↑":""]})})]}),e.jsx(S,{}),e.jsx(G,{p:0,children:C&&C.map((t,o)=>e.jsxs("div",{children:[e.jsx(v,{index:(a-1)*l+o+1,item:t},o),e.jsx(S,{})]},o))}),e.jsxs(F,{children:[e.jsx("div",{onClick:()=>g(a===1?a:a-1),children:e.jsx(D,{faded:a===1,children:"←"})}),e.jsx(k.body,{children:"Page "+a+" of "+j}),e.jsx("div",{onClick:()=>g(a===j?a:a+1),children:e.jsx(D,{faded:a===j,children:"→"})})]})]})}const z=T(Y);export{z as T};
