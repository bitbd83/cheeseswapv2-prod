import{bT as N,r as c,aw as e,aR as u,q as d,T as O,bP as A}from"./index-bk8dhk9b.js";import{aY as R,aa as b,T as q,af as M,M as j,n as U,N as v,f as C,m as V,d as B,u as Y}from"./index-Bo1BfDsb.js";import{u as S}from"./index-BaexLsQ4.js";B.extend(Y);const W=d.div`
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 2em;
  margin-bottom: 2em;
`,T=d.div`
  color: ${({theme:l})=>l.primary1};
  opacity: ${l=>l.faded?.3:1};
  padding: 0 20px;
  user-select: none;
  :hover {
    cursor: pointer;
  }
`,F=d(A)`
  -webkit-overflow-scrolling: touch;
`,D=d.div`
  display: grid;
  grid-gap: 1em;
  grid-template-columns: 100px 1fr 1fr;
  grid-template-areas: 'name liq vol';
  padding: 0 1.125rem;

  > * {
    justify-content: flex-end;

    &:first-child {
      justify-content: flex-start;
      text-align: left;
      width: 100px;
    }
  }

  @media screen and (min-width: 680px) {
    display: grid;
    grid-gap: 1em;
    grid-template-columns: 180px 1fr 1fr 1fr;
    grid-template-areas: 'name symbol liq vol ';

    > * {
      justify-content: flex-end;
      width: 100%;

      &:first-child {
        justify-content: flex-start;
      }
    }
  }

  @media screen and (min-width: 1080px) {
    display: grid;
    grid-gap: 0.5em;
    grid-template-columns: 1.5fr 0.6fr 1fr 1fr 1fr 1fr;
    grid-template-areas: 'name symbol liq vol price change';
  }
`,G=d.div``,E=d(O)`
  text-align: end;
  &:hover {
    cursor: pointer;
    opacity: 0.6;
  }
  user-select: none;
  color: ${({theme:l})=>l.text1};

  @media screen and (max-width: 640px) {
    font-size: 0.85rem;
  }
`,g=d(u)`
  align-items: center;
  text-align: center;
  color: ${({theme:l})=>l.text1};

  & > * {
    font-size: 14px;
  }

  @media screen and (max-width: 600px) {
    font-size: 16px;
  }
`,r={LIQ:"totalLiquidityUSD",VOL:"oneDayVolumeUSD",SYMBOL:"symbol",NAME:"name",PRICE:"priceUSD",CHANGE:"priceChangeUSD"};function Q({tokens:l,itemMax:s=10}){const[o,y]=c.useState(1),[L,w]=c.useState(1),[n,p]=c.useState(!0),[a,f]=c.useState(r.LIQ),h=S("(max-width: 1080px)"),x=S("(max-width: 680px)"),P=S("(max-width: 600px)");c.useEffect(()=>{w(1),y(1)},[l]);const m=c.useMemo(()=>l&&Object.keys(l).filter(t=>!R.includes(t)).map(t=>l[t]),[l]);c.useEffect(()=>{if(l&&m){let t=1;m.length%s===0&&(t=0),w(Math.floor(m.length/s)+t)}},[l,m,s]);const I=c.useMemo(()=>m&&m.sort((t,i)=>a===r.SYMBOL||a===r.NAME?t[a]>i[a]?(n?-1:1)*1:(n?-1:1)*-1:parseFloat(t[a])>parseFloat(i[a])?(n?-1:1)*1:(n?-1:1)*-1).slice(s*(o-1),o*s),[m,s,o,n,a]),k=({item:t,index:i})=>e.createElement(D,{style:{height:"48px"},focus:!0},e.createElement(g,{area:"name",fontWeight:"700"},e.createElement(M,null,!x&&e.createElement("div",{style:{marginRight:"1rem",width:"10px"}},i),e.createElement(j,{address:t.id}),e.createElement(U,{style:{marginLeft:"16px",whiteSpace:"nowrap"},to:"/analytics/token/"+t.id},e.createElement(v,{text:x?t.symbol:t.name,maxCharacters:P?8:16,adjustSize:!0,link:!0})))),!x&&e.createElement(g,{area:"symbol",color:"text",fontWeight:"700"},e.createElement(v,{text:t.symbol.toUpperCase(),maxCharacters:5})),e.createElement(g,{area:"liq"},C(t.totalLiquidityUSD,!0)),e.createElement(g,{area:"vol"},C(t.oneDayVolumeUSD,!0)),!h&&e.createElement(g,{area:"price",color:"text",fontWeight:"700"},C(t.priceUSD,!0)),!h&&e.createElement(g,{area:"change"},V(t.priceChangeUSD)));return e.createElement(G,null,e.createElement(D,{center:!0,style:{height:"fit-content",padding:"0 1.125rem 1rem 1.125rem"}},e.createElement(u,{alignItems:"center",justifyContent:"flexStart"},e.createElement(E,{color:"text",area:"name",fontWeight:"700",onClick:t=>{f(r.NAME),p(a!==r.NAMe?!0:!n)}},x?"Symbol":"Name"," ",a===r.NAME?n?"↓":"↑":"")),!x&&e.createElement(u,{alignItems:"center"},e.createElement(E,{area:"symbol",onClick:t=>{f(r.SYMBOL),p(a!==r.SYMBOL?!0:!n)}},"Symbol ",a===r.SYMBOL?n?"↓":"↑":"")),e.createElement(u,{alignItems:"center"},e.createElement(E,{area:"liq",onClick:t=>{f(r.LIQ),p(a!==r.LIQ?!0:!n)}},"Liquidity ",a===r.LIQ?n?"↓":"↑":"")),e.createElement(u,{alignItems:"center"},e.createElement(E,{area:"vol",onClick:t=>{f(r.VOL),p(a!==r.VOL?!0:!n)}},"Volume (24hrs)",a===r.VOL?n?"↓":"↑":"")),!h&&e.createElement(u,{alignItems:"center"},e.createElement(E,{area:"price",onClick:t=>{f(r.PRICE),p(a!==r.PRICE?!0:!n)}},"Price ",a===r.PRICE?n?"↓":"↑":"")),!h&&e.createElement(u,{alignItems:"center"},e.createElement(E,{area:"change",onClick:t=>{f(r.CHANGE),p(a!==r.CHANGE?!0:!n)}},"Price Change (24hrs)",a===r.CHANGE?n?"↓":"↑":""))),e.createElement(b,null),e.createElement(F,{p:0},I&&I.map((t,i)=>e.createElement("div",{key:i},e.createElement(k,{key:i,index:(o-1)*s+i+1,item:t}),e.createElement(b,null)))),e.createElement(W,null,e.createElement("div",{onClick:()=>y(o===1?o:o-1)},e.createElement(T,{faded:o===1},"←")),e.createElement(q.body,null,"Page "+o+" of "+L),e.createElement("div",{onClick:()=>y(o===L?o:o+1)},e.createElement(T,{faded:o===L},"→"))))}const H=N(Q);export{H as T};
