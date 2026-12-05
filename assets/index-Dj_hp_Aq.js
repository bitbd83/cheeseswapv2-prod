import{r as x,j as e,q as d}from"./index-BUdpTKNq.js";import{w as N,af as P,ag as c,T as F,b7 as T,L as W,f as y,G as q,k as Q,V as R,S as z,ah as $,d as B,u as M}from"./index-lvgYO0pS.js";import{u as b,D as G}from"./index-DePmamJx.js";B.extend(M);const H=d.div`
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 2em;
  margin-bottom: 0.5em;
`,U=d.div`
  color: ${({theme:s})=>s.primary1};
  opacity: ${s=>s.faded?.3:1};
  padding: 0 20px;
  user-select: none;
  :hover {
    cursor: pointer;
  }
`,J=d($)`
  -webkit-overflow-scrolling: touch;
`,w=d.div`
  display: grid;
  grid-gap: 1em;
  min-width: 900px;
  grid-template-columns: 1.5fr 1fr 1fr 1fr 1fr 1fr;
  grid-template-areas: 'name liq vol volWeek fees apy';
  padding: 0 1.125rem;

  > * {
    justify-content: flex-end;

    :first-child {
      justify-content: flex-start;
      text-align: left;
      width: 20px;
    }
  }
`,K=d.div`
  overflow-x: auto;
`,p=d(z)`
  color: ${({theme:s})=>s.text1};
  &:hover {
    cursor: pointer;
    opacity: 0.6;
  }
  text-align: end;
  user-select: none;
`,m=d(c)`
  align-items: center;
  text-align: center;
  color: ${({theme:s})=>s.text1};

  & > * {
    font-size: 16px;
  }

  @media screen and (max-width: 600px) {
    font-size: 14ßpx;
  }
`,t={LIQ:0,VOL:1,VOL_7DAYS:3,FEES:4,APY:5},C={[t.LIQ]:"trackedReserveUSD",[t.VOL]:"oneDayVolumeUSD",[t.VOL_7DAYS]:"oneWeekVolumeUSD",[t.FEES]:"oneDayVolumeUSD",[t.APY]:"apy"};function X({pairs:s,color:I,disbaleLinks:v,maxItems:O=20}){const D=b("(max-width: 600px)"),A=b("(max-width: 740px)"),[i,g]=x.useState(1),[S,V]=x.useState(1),u=O,[o,f]=x.useState(!0),[a,h]=x.useState(t.LIQ);x.useEffect(()=>{V(1),g(1)},[s]),x.useEffect(()=>{if(s){let r=1;Object.keys(s).length%u===0&&(r=0),V(Math.floor(Object.keys(s).length/u)+r)}},[u,s]);const Y=({pairAddress:r,index:l})=>{const n=s[r];if(n&&n.token0&&n.token1){const j=y(n.reserveUSD,!0),L=Number.isFinite(Number(n.oneDayVolumeUSD))?y(n.oneDayVolumeUSD,!0):"—",k=Number.isFinite(Number(n.oneDayVolumeUSD))?y(n.oneDayVolumeUSD*.003,!0):"—",_=q(n.oneDayVolumeUSD*.003*365*100/n.reserveUSD);return e.jsxs(w,{style:{height:"48px"},disbaleLinks:v,focus:!0,children:[e.jsxs(m,{area:"name",fontWeight:"500",children:[!D&&e.jsx("div",{style:{marginRight:"20px",width:"10px"},children:l}),e.jsx(G,{size:D?16:20,a0:n.token0.id,a1:n.token1.id,margin:!A}),e.jsx(Q,{style:{marginLeft:"20px",whiteSpace:"nowrap"},to:"/analytics/pair/"+r,color:I,children:e.jsx(R,{text:n.token0.symbol+"-"+n.token1.symbol,maxCharacters:D?8:16,adjustSize:!0,link:!0})})]}),e.jsx(m,{area:"liq",children:j}),e.jsx(m,{area:"vol",children:L}),e.jsx(m,{area:"volWeek",children:Number.isFinite(Number(n.oneWeekVolumeUSD))?y(n.oneWeekVolumeUSD,!0):"—"}),e.jsx(m,{area:"fees",children:k}),e.jsx(m,{area:"apy",children:_})]})}else return""},E=s&&Object.keys(s).sort((r,l)=>{const n=s[r],j=s[l];if(a===t.APY){const L=parseFloat(n.oneDayVolumeUSD*.003*365*100)/parseFloat(n.reserveUSD),k=parseFloat(j.oneDayVolumeUSD*.003*365*100)/parseFloat(j.reserveUSD);return L>k?(o?-1:1)*1:(o?-1:1)*-1}return parseFloat(n[C[a]])>parseFloat(j[C[a]])?(o?-1:1)*1:(o?-1:1)*-1}).slice(u*(i-1),i*u).map((r,l)=>r&&e.jsxs("div",{children:[e.jsx(Y,{index:(i-1)*u+l+1,pairAddress:r},l),e.jsx(P,{})]},l));return e.jsxs(K,{children:[e.jsxs(w,{center:!0,disbaleLinks:v,style:{height:"fit-content",padding:"0 1.125rem 1rem 1.125rem"},children:[e.jsx(c,{alignItems:"center",justifyContent:"flexStart",children:e.jsx(F.main,{area:"name",children:"Name"})}),e.jsx(c,{alignItems:"center",justifyContent:"flexEnd",children:e.jsxs(p,{area:"liq",onClick:r=>{h(t.LIQ),f(a!==t.LIQ?!0:!o)},children:["Liquidity ",a===t.LIQ?o?"↓":"↑":""]})}),e.jsx(c,{alignItems:"center",children:e.jsxs(p,{area:"vol",onClick:r=>{h(t.VOL),f(a!==t.VOL?!0:!o)},children:["Volume (24hrs)",a===t.VOL?o?"↓":"↑":""]})}),e.jsx(c,{alignItems:"center",justifyContent:"flexEnd",children:e.jsxs(p,{area:"volWeek",onClick:r=>{h(t.VOL_7DAYS),f(a!==t.VOL_7DAYS?!0:!o)},children:["Volume (7d) ",a===t.VOL_7DAYS?o?"↓":"↑":""]})}),e.jsx(c,{alignItems:"center",justifyContent:"flexEnd",children:e.jsxs(p,{area:"fees",onClick:r=>{h(t.FEES),f(a!==t.FEES?!0:!o)},children:["Fees (24hr) ",a===t.FEES?o?"↓":"↑":""]})}),e.jsxs(c,{alignItems:"center",justifyContent:"flexEnd",children:[e.jsxs(p,{area:"apy",onClick:r=>{h(t.APY),f(a!==t.APY?!0:!o)},children:["APY (%) ",a===t.APY?o?"↓":"↑":""]}),e.jsx(T,{text:"Based on 24hr volume annualized"})]})]}),e.jsx(P,{}),e.jsx(J,{p:0,children:E||e.jsx(W,{})}),e.jsxs(H,{children:[e.jsx("div",{onClick:r=>{g(i===1?i:i-1)},children:e.jsx(U,{faded:i===1,children:"←"})}),e.jsx(F.body,{children:"Page "+i+" of "+S}),e.jsx("div",{onClick:r=>{g(i===S?i:i+1)},children:e.jsx(U,{faded:i===S,children:"→"})})]})]})}const ne=N(X);export{ne as P};
