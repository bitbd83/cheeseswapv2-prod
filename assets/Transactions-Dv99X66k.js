import{u as W,a as F,r as p,S as C,j as o,g as T,C as j,q as a,E as R,W as G,b as J}from"./index-C2u2TBhR.js";import{A as Q,I as Y,H as V,g as X}from"./index-BHy24qkR.js";let $=null;const Z="https://gateway.thegraph.com/api/e74f872faa2b79699e978d00e61b412b/subgraphs/id/5xa2cK1KdB4enwsv27k8dqzuecbwDJnSfrHkoJA9RrHF",ee={watchQuery:{fetchPolicy:"cache-and-network",errorPolicy:"ignore"},query:{fetchPolicy:"network-only",errorPolicy:"all"}};function te(){return $||($=new Q({link:new V({uri:Z}),cache:new Y,defaultOptions:ee})),$}const oe=a.div`
  width: min(98vw, 1260px);
  max-width: 1260px;
  padding: 2rem 1.25rem 3.75rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin: 0 auto;
`,re=a.h1`
  margin: 0;
  font-size: 1.75rem;
  color: ${({theme:e})=>e.colors.text1};
`,ne=a.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`,se=G`
  0% {
    opacity: 0.3;
    transform: scale(0.9);
  }
  50% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0.3;
    transform: scale(0.9);
  }
`,ie=a.span`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${({theme:e})=>e.colors.green1||"#2ecc71"};
  box-shadow: 0 0 6px rgba(46, 204, 113, 0.7);
  animation: ${se} 1.4s ease-in-out infinite;
`,ae=a.div`
  width: 100%;
  border-radius: 28px;
  border: 1px solid ${({theme:e})=>e.colors.bg3};
  background: ${({theme:e})=>e.colors.bg1};
  box-shadow: 0 22px 48px rgba(0, 0, 0, 0.12);
  padding: 2rem;
  overflow-x: auto;
  overflow-y: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
  }
`,K=a.div`
  display: grid;
  grid-template-columns: minmax(260px, 1.35fr) minmax(260px, 1.35fr) minmax(200px, 0.9fr) minmax(220px, 0.9fr) minmax(140px, 0.6fr);
  gap: 1.2rem;
  align-items: center;
  min-width: 1080px;

  ${({theme:e})=>e.mediaWidth.upToSmall`
    min-width: 880px;
  `};
`,ce=a(K)`
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: ${({theme:e})=>e.colors.text1};
  margin-bottom: 0.75rem;
  padding: 0.5rem 0.25rem;
  border-radius: 16px;
  background: linear-gradient(135deg, ${({theme:e})=>e.colors.bg2} 0%, ${({theme:e})=>e.colors.bg3} 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
`,le=a(K)`
  padding: 1rem 0;
  border-top: 1px solid ${({theme:e})=>e.colors.bg3};
  font-size: 0.95rem;
`,I=a.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`,E=a(R)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: transform 0.15s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-1px);
  }
`,N=a.div`
  display: flex;
  flex-direction: column;
  line-height: 1.2;
  gap: 0.15rem;

  strong {
    color: ${({theme:e})=>e.colors.text1};
    font-size: 1rem;
  }

  span {
    color: ${({theme:e})=>e.colors.text2};
    font-size: 0.85rem;
  }
`,de=a(R)`
  font-weight: 600;
  color: ${({theme:e})=>e.colors.text1};
  text-decoration: none;
  word-break: break-all;

  &:hover {
    color: ${({theme:e})=>e.colors.primary1};
  }
`,me=a.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.85rem;
  text-transform: capitalize;
  color: ${({variant:e,theme:t})=>e==="success"||e==="failed"?t.colors.white:t.colors.text1};
  background: ${({variant:e,theme:t})=>{switch(e){case"success":return t.colors.primary1;case"failed":return t.colors.red1;default:return t.colors.bg3}}};
`,ue=a.div`
  padding: 2rem 0;
  text-align: center;
  color: ${({theme:e})=>e.colors.text2};
  font-size: 1rem;
`,pe=a.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  text-align: center;
  color: ${({theme:e})=>e.colors.text2};
  font-size: 0.85rem;
  margin-top: 12px;
`,fe=a(R)`
  font-weight: 600;
  color: ${({theme:e})=>e.colors.primary1};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`,ge=a.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.75rem;
  margin-top: 0.75rem;
  width: 100%;
`,_=a.button`
  border: 1px solid ${({theme:e})=>e.colors.bg3};
  background: ${({theme:e})=>e.colors.bg1};
  color: ${({theme:e})=>e.colors.text1};
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &:not(:disabled):hover {
    color: ${({theme:e})=>e.colors.primary1};
    border-color: ${({theme:e})=>e.colors.primary1};
  }
`,he=a.span`
  font-size: 0.85rem;
  color: ${({theme:e})=>e.colors.text2};
  min-width: 110px;
  text-align: center;
`,k=20,O=100,xe=3e4,U="cheeseswap:transactions:routerRows:v1",ye=X`
  query TransactionSwaps($first: Int!) {
    swaps(first: $first, orderBy: timestamp, orderDirection: desc) {
      id
      transaction {
        id
        timestamp
      }
      amount0In
      amount0Out
      amount1In
      amount1Out
      pair {
        id
        token0 {
          id
          symbol
          decimals
        }
        token1 {
          id
          symbol
          decimals
        }
      }
    }
  }
`;function be(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++){const s=e[n],i=t[n];if(!i||s.rowKey!==i.rowKey||s.hash!==i.hash||s.fromAmount!==i.fromAmount||s.fromSymbol!==i.fromSymbol||s.toAmount!==i.toAmount||s.toSymbol!==i.toSymbol||s.timestamp!==i.timestamp)return!1}return!0}function Se(e){if(!e)return{};const t=/Swap\s([\d.,]+)\s([^\s]+)\sfor\s([\d.,]+)\s([^\s]+)/i,n=e.match(t);return n?{inputAmount:n[1],inputSymbol:n[2],outputAmount:n[3],outputSymbol:n[4]}:{}}function A(e,t){const n=[];return t&&n.push(J(t)),e&&n.push(`/images/coins/${e.toUpperCase()}.png`,`/images/coins/${e.toLowerCase()}.png`),n.push("/images/coins/token.png"),n}function z(e){const t=Number(e??"0");return!Number.isFinite(t)||t===0?"0":t>=1?t.toLocaleString(void 0,{maximumFractionDigits:4}):t.toPrecision(4)}function we(e){return e.receipt?e.receipt.status?"success":"failed":"pending"}function D(e){return`${e.slice(0,6)}...${e.slice(-4)}`}function ke(e){if(!e||Number.isNaN(e))return"—";try{return new Date(e).toLocaleString(void 0,{year:"numeric",month:"short",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}catch{return"—"}}function je(e){var w,l;const t=e.pair;if(!(t!=null&&t.token0)||!(t!=null&&t.token1))return null;const n=Number(e.amount0In??"0"),s=Number(e.amount0Out??"0"),i=n>0?t.token0:t.token1,h=s>0?t.token0:t.token1,b=n>0?e.amount0In:e.amount1In,d=s>0?e.amount0Out:e.amount1Out;if(!i||!h||!Number(b??"0")&&!Number(d??"0"))return null;const f=i.symbol||i.id.slice(0,6),S=h.symbol||h.id.slice(0,6),v=(w=e.transaction)!=null&&w.timestamp?Number(e.transaction.timestamp)*1e3:void 0,x=((l=e.transaction)==null?void 0:l.id)??e.id;return{rowKey:e.id,hash:x,fromAmount:z(b),fromSymbol:f,fromLogoSrcs:A(f,i.id),fromTokenAddress:i.id,toAmount:z(d),toSymbol:S,toLogoSrcs:A(S,h.id),toTokenAddress:h.id,timestamp:v,status:"success"}}function H(e){if(typeof window>"u")return[];try{const t=window.localStorage.getItem(U);if(!t)return[];const n=JSON.parse(t);return!n||n.chainId!==e||!Array.isArray(n.rows)?[]:n.rows.map((s,i)=>({...s,rowKey:s.rowKey??`${s.hash}-${s.timestamp??0}-${i}`}))}catch(t){return console.warn("Failed to read router cache",t),[]}}function Ae(e,t){if(!(typeof window>"u"))try{const n={chainId:e,rows:t,updatedAt:Date.now()};window.localStorage.setItem(U,JSON.stringify(n))}catch(n){console.warn("Failed to persist router cache",n)}}function $e(){const e=W(),{chainId:t}=F(),n=t??C,[s,i]=p.useState(()=>H(n)),[h,b]=p.useState(!1),[d,f]=p.useState(0),S=p.useMemo(()=>te(),[]);p.useEffect(()=>{i(H(n))},[n]),p.useEffect(()=>{if(!S){b(!1);return}let r=!1;const c=async()=>{b(!0);try{const{data:u}=await S.query({query:ye,variables:{first:O}});if(r)return;const g=((u==null?void 0:u.swaps)??[]).map(je).filter(y=>!!y);i(y=>be(y,g)?y:(Ae(n,g),g))}catch(u){r||console.error("Unable to load swaps from subgraph",u)}finally{r||b(!1)}};c();const m=setInterval(c,xe);return()=>{r=!0,clearInterval(m)}},[S,n]);const v=p.useMemo(()=>Object.values(e??{}).filter(c=>{var m;return(m=c.summary)==null?void 0:m.toLowerCase().startsWith("swap ")}).sort((c,m)=>m.addedTime-c.addedTime).slice(0,O).map(c=>{const{inputAmount:m,inputSymbol:u,outputAmount:g,outputSymbol:y}=Se(c.summary);return{rowKey:`local-${c.hash}`,hash:c.hash,fromAmount:m??"—",fromSymbol:u??"Unknown",fromLogoSrcs:A(u),toAmount:g??"—",toSymbol:y??"Unknown",toLogoSrcs:A(y),timestamp:c.addedTime,status:we(c)}}),[e]),x=s.length?s:v,w=s.length>0,l=x.length?Math.ceil(x.length/k):0,q=x.slice(d*k,d*k+k),L=x.length>k&&l>0;p.useEffect(()=>{f(0)},[w]),p.useEffect(()=>{if(!l&&d!==0){f(0);return}l&&d>=l&&f(l-1)},[l,d]);const B=()=>f(r=>Math.max(r-1,0)),M=()=>f(r=>Math.min(r+1,Math.max(l-1,0))),P=r=>o.jsxs(ge,{style:r,children:[o.jsx(_,{onClick:B,disabled:d===0,children:"Previous"}),o.jsxs(he,{children:["Page ",d+1," / ",l]}),o.jsx(_,{onClick:M,disabled:d+1>=l,children:"Next"})]});return o.jsxs(oe,{children:[o.jsxs(ne,{children:[o.jsx(re,{children:"Transactions"}),o.jsx(ie,{"aria-label":"Live feed indicator"})]}),o.jsxs(ae,{children:[L&&P({marginTop:0,marginBottom:"0.75rem"}),o.jsxs(ce,{children:[o.jsx("div",{children:"From"}),o.jsx("div",{children:"To"}),o.jsx("div",{children:"Tx Hash"}),o.jsx("div",{children:"Time Stamp"}),o.jsx("div",{children:"Status"})]}),x.length===0?o.jsx(ue,{children:h?"Loading recent swaps from router…":"No recent swap transactions yet."}):q.map(r=>{const c=t??C,m=r.hash?T(c,r.hash,"transaction"):void 0,u=r.fromTokenAddress?T(c,r.fromTokenAddress,"token"):void 0,g=r.toTokenAddress?T(c,r.toTokenAddress,"token"):void 0;return o.jsxs(le,{children:[o.jsxs(I,{children:[u?o.jsx(E,{href:u,target:"_blank",rel:"noopener noreferrer",children:o.jsx(j,{size:"44px",srcs:r.fromLogoSrcs,alt:`${r.fromSymbol} logo`})}):o.jsx(j,{size:"44px",srcs:r.fromLogoSrcs,alt:`${r.fromSymbol} logo`}),o.jsxs(N,{children:[o.jsx("strong",{children:r.fromAmount}),o.jsx("span",{children:r.fromSymbol})]})]}),o.jsxs(I,{children:[g?o.jsx(E,{href:g,target:"_blank",rel:"noopener noreferrer",children:o.jsx(j,{size:"44px",srcs:r.toLogoSrcs,alt:`${r.toSymbol} logo`})}):o.jsx(j,{size:"44px",srcs:r.toLogoSrcs,alt:`${r.toSymbol} logo`}),o.jsxs(N,{children:[o.jsx("strong",{children:r.toAmount}),o.jsx("span",{children:r.toSymbol})]})]}),m?o.jsxs(de,{href:m,target:"_blank",rel:"noopener noreferrer",children:[D(r.hash)," ↗"]}):o.jsx("span",{children:D(r.hash)}),o.jsx("span",{children:ke(r.timestamp)}),o.jsx(me,{variant:r.status,children:r.status})]},r.rowKey)}),L&&P()]}),o.jsxs(pe,{children:[o.jsx("span",{children:w?"Showing last tracked transactions by GraphQL API. To view more details & depth data visit":"GraphQL feed temporarily unavailable. Displaying your latest wallet swaps instead."}),o.jsx(fe,{href:"/#/analytics/home",children:"Analytics ↗"})]})]})}export{$e as default};
