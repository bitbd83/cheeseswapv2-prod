import{bT as T,r as f,aw as e,aR as c,q as m,T as q,bP as W}from"./index-bk8dhk9b.js";import{aa as F,T as I,aZ as Q,L as R,f as D,m as z,n as $,N as B,d as M,u as N}from"./index-Bo1BfDsb.js";import{u as V,D as G}from"./index-BaexLsQ4.js";M.extend(N);const H=m.div`
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 2em;
  margin-bottom: 0.5em;
`,O=m.div`
  color: ${({theme:a})=>a.primary1};
  opacity: ${a=>a.faded?.3:1};
  padding: 0 20px;
  user-select: none;
  :hover {
    cursor: pointer;
  }
`,Z=m(W)`
  -webkit-overflow-scrolling: touch;
`,U=m.div`
  display: grid;
  grid-gap: 1em;
  grid-template-columns: 100px 1fr 1fr;
  grid-template-areas: 'name liq vol';
  padding: 0 1.125rem;

  > * {
    justify-content: flex-end;

    :first-child {
      justify-content: flex-start;
      text-align: left;
      width: 20px;
    }
  }

  @media screen and (min-width: 740px) {
    padding: 0 1.125rem;
    grid-template-columns: 1.5fr 1fr 1fr};
    grid-template-areas: ' name liq vol pool ';
  }

  @media screen and (min-width: 1080px) {
    padding: 0 1.125rem;
    grid-template-columns: 1.5fr 1fr 1fr 1fr 1fr 1fr;
    grid-template-areas: ' name liq vol volWeek fees apy';
  }

  @media screen and (min-width: 1200px) {
    grid-template-columns: 1.5fr 1fr 1fr 1fr 1fr 1fr;
    grid-template-areas: ' name liq vol volWeek fees apy';
  }
`,J=m.div``,y=m(q)`
  color: ${({theme:a})=>a.text1};
  &:hover {
    cursor: pointer;
    opacity: 0.6;
  }
  text-align: end;
  user-select: none;
`,E=m(c)`
  align-items: center;
  text-align: center;
  color: ${({theme:a})=>a.text1};

  & > * {
    font-size: 16px;
  }

  @media screen and (max-width: 600px) {
    font-size: 14ßpx;
  }
`,t={LIQ:0,VOL:1,VOL_7DAYS:3,FEES:4,APY:5},b={[t.LIQ]:"trackedReserveUSD",[t.VOL]:"oneDayVolumeUSD",[t.VOL_7DAYS]:"oneWeekVolumeUSD",[t.FEES]:"oneDayVolumeUSD",[t.APY]:"apy"};function K({pairs:a,color:A,disbaleLinks:P,maxItems:j=20}){const S=V("(max-width: 600px)"),Y=V("(max-width: 740px)"),u=V("(max-width: 1080px)"),[s,L]=f.useState(1),[h,w]=f.useState(1),d=j,[o,p]=f.useState(!0),[l,g]=f.useState(t.LIQ);f.useEffect(()=>{w(1),L(1)},[a]),f.useEffect(()=>{if(a){let n=1;Object.keys(a).length%d===0&&(n=0),w(Math.floor(Object.keys(a).length/d)+n)}},[d,a]);const _=({pairAddress:n,index:i})=>{const r=a[n];if(r&&r.token0&&r.token1){const x=D(r.reserveUSD,!0),k=D(r.oneDayVolumeUSD,!0),v=z(r.oneDayVolumeUSD*.003*365*100/r.reserveUSD);return e.createElement(U,{style:{height:"48px"},disbaleLinks:P,focus:!0},e.createElement(E,{area:"name",fontWeight:"500"},!S&&e.createElement("div",{style:{marginRight:"20px",width:"10px"}},i),e.createElement(G,{size:S?16:20,a0:r.token0.id,a1:r.token1.id,margin:!Y}),e.createElement($,{style:{marginLeft:"20px",whiteSpace:"nowrap"},to:"/analytics/pair/"+n,color:A},e.createElement(B,{text:r.token0.symbol+"-"+r.token1.symbol,maxCharacters:S?8:16,adjustSize:!0,link:!0}))),e.createElement(E,{area:"liq"},x),e.createElement(E,{area:"vol"},k),!u&&e.createElement(E,{area:"volWeek"},D(r.oneWeekVolumeUSD,!0)),!u&&e.createElement(E,{area:"fees"},D(r.oneDayVolumeUSD*.003,!0)),!u&&e.createElement(E,{area:"apy"},v))}else return""},C=a&&Object.keys(a).sort((n,i)=>{const r=a[n],x=a[i];if(l===t.APY){const k=parseFloat(r.oneDayVolumeUSD*.003*356*100)/parseFloat(r.reserveUSD),v=parseFloat(x.oneDayVolumeUSD*.003*356*100)/parseFloat(x.reserveUSD);return k>v?(o?-1:1)*1:(o?-1:1)*-1}return parseFloat(r[b[l]])>parseFloat(x[b[l]])?(o?-1:1)*1:(o?-1:1)*-1}).slice(d*(s-1),s*d).map((n,i)=>n&&e.createElement("div",{key:i},e.createElement(_,{key:i,index:(s-1)*d+i+1,pairAddress:n}),e.createElement(F,null)));return e.createElement(J,null,e.createElement(U,{center:!0,disbaleLinks:P,style:{height:"fit-content",padding:"0 1.125rem 1rem 1.125rem"}},e.createElement(c,{alignItems:"center",justifyContent:"flexStart"},e.createElement(I.main,{area:"name"},"Name")),e.createElement(c,{alignItems:"center",justifyContent:"flexEnd"},e.createElement(y,{area:"liq",onClick:n=>{g(t.LIQ),p(l!==t.LIQ?!0:!o)}},"Liquidity ",l===t.LIQ?o?"↓":"↑":"")),e.createElement(c,{alignItems:"center"},e.createElement(y,{area:"vol",onClick:n=>{g(t.VOL),p(l!==t.VOL?!0:!o)}},"Volume (24hrs)",l===t.VOL?o?"↓":"↑":"")),!u&&e.createElement(c,{alignItems:"center",justifyContent:"flexEnd"},e.createElement(y,{area:"volWeek",onClick:n=>{g(t.VOL_7DAYS),p(l!==t.VOL_7DAYS?!0:!o)}},"Volume (7d) ",l===t.VOL_7DAYS?o?"↓":"↑":"")),!u&&e.createElement(c,{alignItems:"center",justifyContent:"flexEnd"},e.createElement(y,{area:"fees",onClick:n=>{g(t.FEES),p(l!==t.FEES?!0:!o)}},"Fees (24hr) ",l===t.FEES?o?"↓":"↑":"")),!u&&e.createElement(c,{alignItems:"center",justifyContent:"flexEnd"},e.createElement(y,{area:"apy",onClick:n=>{g(t.APY),p(l!==t.APY?!0:!o)}},"APY (%) ",l===t.APY?o?"↓":"↑":""),e.createElement(Q,{text:"Based on 24hr volume annualized"}))),e.createElement(F,null),e.createElement(Z,{p:0},C||e.createElement(R,null)),e.createElement(H,null,e.createElement("div",{onClick:n=>{L(s===1?s:s-1)}},e.createElement(O,{faded:s===1},"←")),e.createElement(I.body,null,"Page "+s+" of "+h),e.createElement("div",{onClick:n=>{L(s===h?s:s+1)}},e.createElement(O,{faded:s===h},"→"))))}const ae=T(K);export{ae as P};
