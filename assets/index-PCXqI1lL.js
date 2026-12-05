import{r as h,j as e,q as p}from"./index-Ejy49Tnx.js";import{p as H,T as L,X as G,A as X,am as Y,b1 as Q,b2 as J,R as K,ag as A,af as F,L as Z,a5 as ee,S as te,ah as ne,Q as N,b3 as oe,f as D,V,b4 as re,d as ae,u as se}from"./index-XjjphORp.js";import{u as $}from"./index-BI7CoH8v.js";const ie=p.div`
  z-index: 20;
  position: relative;
  background-color: ${({theme:t})=>t.bg1};
  border: 1px solid ${({open:t,color:s,theme:x})=>t&&s?s:x.bg3};
  width: 100px;
  padding: 4px 10px;
  padding-right: 6px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;

  :hover {
    cursor: pointer;
  }
`,ce=p.div`
  position: absolute;
  top: 34px;
  padding-top: 40px;
  width: calc(100% - 40px);
  background-color: ${({theme:t})=>t.bg1};
  border: 1px solid ${({theme:t})=>t.bg3};
  padding: 10px 10px;
  border-radius: 8px;
  width: calc(100% - 20px);
  font-weight: 600;
  font-size: 1rem;
  color: ${({theme:t})=>t.text1};
  :hover {
    cursor: pointer;
  }
`,le=p(Q)`
  height: 20px;
  width: 20px;
  margin-left: 6px;
`,de=({options:t,active:s,setActive:x,color:f})=>{const[a,j]=h.useState(!1);return e.jsxs(ie,{open:a,color:f,children:[e.jsxs(H,{onClick:()=>j(!a),justify:"center",children:[e.jsx(L.main,{children:s}),e.jsx(G,{children:e.jsx(le,{})})]}),a&&e.jsx(ce,{children:e.jsx(X,{gap:"20px",children:Object.keys(t).map((S,T)=>{let c=t[S];return c!==s&&e.jsx(Y,{onClick:()=>{j(!a),x(c)},children:e.jsx(L.body,{fontSize:18,children:c})},T)})})})]})};ae.extend(se);const xe=p.div`
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 2em;
  margin-bottom: 0.5em;
`,W=p.div`
  color: ${({theme:t})=>t.primary1};
  opacity: ${t=>t.faded?.3:1};
  padding: 0 20px;
  user-select: none;
  :hover {
    cursor: pointer;
  }
`,me=p(ne)`
  -webkit-overflow-scrolling: touch;
`,z=p.div`
  display: grid;
  grid-gap: 1em;
  grid-template-columns: 100px 1fr 1fr;
  grid-template-areas: 'txn value time';

  > * {
    justify-content: flex-end;
    width: 100%;

    &:first-child {
      justify-content: flex-start;
      text-align: left;
      width: 100px;
    }
  }

  @media screen and (min-width: 500px) {
    > * {
      &:first-child {
        width: 180px;
      }
    }
  }

  @media screen and (min-width: 780px) {
    max-width: 1320px;
    grid-template-columns: 1.2fr 1fr 1fr 1fr 1fr;
    grid-template-areas: 'txn value amountToken amountOther time';

    > * {
      &:first-child {
        width: 180px;
      }
    }
  }

  @media screen and (min-width: 1080px) {
    max-width: 1320px;
    grid-template-columns: 1.2fr 1fr 1fr 1fr 1fr 1fr;
    grid-template-areas: 'txn value amountToken amountOther account time';
  }
`,M=p(te)`
  color: ${({theme:t})=>t.text1};
  user-select: none;
  text-align: end;

  &:hover {
    cursor: pointer;
    opacity: 0.6;
  }

  @media screen and (max-width: 640px) {
    font-size: 14px;
  }
`,k=p(A)`
  align-items: center;
  text-align: right;
  color: ${({theme:t})=>t.text1};

  & > * {
    font-size: 1em;
  }

  @media screen and (max-width: 40em) {
    font-size: 0.85rem;
  }
`,v=p.button`
  cursor: pointer;
  font-weight: ${({active:t,theme:s})=>t?700:600};
  margin-right: 0.75rem !important;
  border: none;
  background-color: transparent;
  font-size: 1rem;
  padding: 0px;
  color: ${({active:t,theme:s})=>t?s.text1:s.text3};
  outline: none;

  @media screen and (max-width: 600px) {
    font-size: 14px;
  }
`,d={VALUE:"amountUSD",AMOUNT0:"token0Amount",AMOUNT1:"token1Amount",TIMESTAMP:"timestamp"},i={ALL:"All",SWAP:"Swaps",ADD:"Adds",REMOVE:"Removes"},C=10;function ue(t,s,x){const f=(s==null?void 0:s.length)>8?s.slice(0,7)+"...":s,a=(x==null?void 0:x.length)>8?x.slice(0,7)+"...":x;switch(t){case i.ADD:return"Add "+f+" and "+a;case i.REMOVE:return"Remove "+f+" and "+a;case i.SWAP:return"Swap "+f+" for "+a;default:return""}}function ge({transactions:t,symbol0Override:s,symbol1Override:x,color:f}){const[a,j]=h.useState(1),[S,T]=h.useState(1),[c,b]=h.useState(!0),[m,w]=h.useState(d.TIMESTAMP),[O,_]=h.useState(),[g,y]=h.useState(i.ALL),[B]=J();h.useEffect(()=>{T(1),j(1)},[t]),h.useEffect(()=>{if(t&&t.mints&&t.burns&&t.swaps){let o=[];t.mints.length>0&&t.mints.map(n=>{let r={};return r.hash=n.transaction.id,r.timestamp=n.transaction.timestamp,r.type=i.ADD,r.token0Amount=n.amount0,r.token1Amount=n.amount1,r.account=n.to,r.token0Symbol=n.pair.token0.symbol,r.token1Symbol=n.pair.token1.symbol,r.amountUSD=n.amountUSD,o.push(r)}),t.burns.length>0&&t.burns.map(n=>{let r={};return r.hash=n.transaction.id,r.timestamp=n.transaction.timestamp,r.type=i.REMOVE,r.token0Amount=n.amount0,r.token1Amount=n.amount1,r.account=n.sender,r.token0Symbol=n.pair.token0.symbol,r.token1Symbol=n.pair.token1.symbol,r.amountUSD=n.amountUSD,o.push(r)}),t.swaps.length>0&&t.swaps.map(n=>{const r=n.amount0In-n.amount0Out,U=n.amount1In-n.amount1Out;let l={};return r<0?(l.token0Symbol=n.pair.token0.symbol,l.token1Symbol=n.pair.token1.symbol,l.token0Amount=Math.abs(r),l.token1Amount=Math.abs(U)):U<0&&(l.token0Symbol=n.pair.token1.symbol,l.token1Symbol=n.pair.token0.symbol,l.token0Amount=Math.abs(U),l.token1Amount=Math.abs(r)),l.hash=n.transaction.id,l.timestamp=n.transaction.timestamp,l.type=i.SWAP,l.amountUSD=n.amountUSD,l.account=n.to,o.push(l)});const u=o.filter(n=>g!==i.ALL?n.type===g:!0);_(u);let R=1;u.length%C===0&&(R=0),u.length===0?T(1):T(Math.floor(u.length/C)+R)}},[t,g]),h.useEffect(()=>{j(1)},[g]);const P=O&&O.sort((o,u)=>parseFloat(o[m])>parseFloat(u[m])?(c?-1:1)*1:(c?-1:1)*-1).slice(C*(a-1),a*C),I=$("(max-width: 1080px)"),E=$("(max-width: 780px)"),q=({item:o})=>(o.token0Symbol==="WETH"&&(o.token0Symbol="ETH"),o.token1Symbol==="WETH"&&(o.token1Symbol="ETH"),e.jsxs(z,{style:{height:"48px"},children:[e.jsx(k,{area:"txn",fontWeight:"700",children:e.jsx(N,{color:f,external:!0,href:oe.showTransaction(o.hash),children:ue(o.type,o.token1Symbol,o.token0Symbol)})}),e.jsx(k,{area:"value",children:B==="ETH"?"Ξ "+D(o.valueETH):D(o.amountUSD,!0)}),!E&&e.jsxs(e.Fragment,{children:[e.jsxs(k,{area:"amountOther",children:[D(o.token1Amount)+" "," ",e.jsx(V,{text:o.token1Symbol,maxCharacters:5,margin:!0})]}),e.jsxs(k,{area:"amountToken",children:[D(o.token0Amount)+" "," ",e.jsx(V,{text:o.token0Symbol,maxCharacters:5,margin:!0})]})]}),!I&&e.jsx(k,{area:"account",children:e.jsx(N,{color:f,external:!0,href:"https://bscscan.com/address/"+o.account,children:o.account&&o.account.slice(0,6)+"..."+o.account.slice(38,42)})}),e.jsx(k,{area:"time",children:re(o.timestamp)})]}));return e.jsxs(e.Fragment,{children:[e.jsxs(z,{center:!0,style:{height:"fit-content",padding:"0 0 1rem 0"},children:[E?e.jsx(H,{area:"txn",children:e.jsx(de,{options:i,active:g,setActive:y,color:f})}):e.jsxs(K,{area:"txn",gap:"10px",pl:4,children:[e.jsx(v,{onClick:()=>{y(i.ALL)},active:g===i.ALL,children:"All"}),e.jsx(v,{onClick:()=>{y(i.SWAP)},active:g===i.SWAP,children:"Swaps"}),e.jsx(v,{onClick:()=>{y(i.ADD)},active:g===i.ADD,children:"Adds"}),e.jsx(v,{onClick:()=>{y(i.REMOVE)},active:g===i.REMOVE,children:"Removes"})]}),e.jsx(A,{alignItems:"center",justifyContent:"flexStart",children:e.jsxs(M,{color:"textDim",area:"value",onClick:o=>{w(d.VALUE),b(m!==d.VALUE?!0:!c)},children:["Total Value ",m===d.VALUE?c?"↓":"↑":""]})}),!E&&e.jsx(A,{alignItems:"center",children:e.jsxs(M,{area:"amountToken",color:"textDim",onClick:()=>{w(d.AMOUNT0),b(m!==d.AMOUNT0?!0:!c)},children:[s?s+" Amount":"Token Amount"," ",m===d.AMOUNT0?c?"↑":"↓":""]})}),e.jsxs(e.Fragment,{children:[!E&&e.jsx(A,{alignItems:"center",children:e.jsxs(M,{area:"amountOther",color:"textDim",onClick:()=>{w(d.AMOUNT1),b(m!==d.AMOUNT1?!0:!c)},children:[x?x+" Amount":"Token Amount"," ",m===d.AMOUNT1?c?"↑":"↓":""]})}),!I&&e.jsx(A,{alignItems:"center",children:e.jsx(L.body,{area:"account",children:"Account"})}),e.jsx(A,{alignItems:"center",children:e.jsxs(M,{area:"time",color:"textDim",onClick:()=>{w(d.TIMESTAMP),b(m!==d.TIMESTAMP?!0:!c)},children:["Time ",m===d.TIMESTAMP?c?"↓":"↑":""]})})]})]}),e.jsx(F,{}),e.jsx(me,{p:0,children:P?P.length===0?e.jsx(ee,{children:"No recent transactions found."}):P.map((o,u)=>e.jsxs("div",{children:[e.jsx(q,{index:u+1,item:o},u),e.jsx(F,{})]},u)):e.jsx(Z,{})}),e.jsxs(xe,{children:[e.jsx("div",{onClick:o=>{j(a===1?a:a-1)},children:e.jsx(W,{faded:a===1,children:"←"})}),e.jsx(L.body,{children:"Page "+a+" of "+S}),e.jsx("div",{onClick:o=>{j(a===S?a:a+1)},children:e.jsx(W,{faded:a===S,children:"→"})})]})]})}export{de as D,ge as T};
