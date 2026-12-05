import{r as u,aD as z,q as f,j as o}from"./index-BUdpTKNq.js";import{a9 as E,U as V,ba as ie,h as ce,bb as le,g as de,z as ue,a2 as xe,b6 as H,bc as pe,T as U,N as X,R as he,V as Y,bd as J,be as fe,bf as me,bg as ge,am as K,M as be}from"./index-lvgYO0pS.js";function q(){return q=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var a=arguments[i];for(var c in a)Object.prototype.hasOwnProperty.call(a,c)&&(t[c]=a[c])}return t},q.apply(this,arguments)}function we(t,i){if(t==null)return{};var a=ye(t,i),c,l;if(Object.getOwnPropertySymbols){var d=Object.getOwnPropertySymbols(t);for(l=0;l<d.length;l++)c=d[l],!(i.indexOf(c)>=0)&&Object.prototype.propertyIsEnumerable.call(t,c)&&(a[c]=t[c])}return a}function ye(t,i){if(t==null)return{};var a={},c=Object.keys(t),l,d;for(d=0;d<c.length;d++)l=c[d],!(i.indexOf(l)>=0)&&(a[l]=t[l]);return a}var _=u.forwardRef(function(t,i){var a=t.color,c=a===void 0?"currentColor":a,l=t.size,d=l===void 0?24:l,h=we(t,["color","size"]);return z.createElement("svg",q({ref:i,xmlns:"http://www.w3.org/2000/svg",width:d,height:d,viewBox:"0 0 24 24",fill:"none",stroke:c,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},h),z.createElement("circle",{cx:"11",cy:"11",r:"8"}),z.createElement("line",{x1:"21",y1:"21",x2:"16.65",y2:"16.65"}))});_.propTypes={color:E.string,size:E.oneOfType([E.string,E.number])};_.displayName="Search";var je=typeof window=="object",M=function(t,i){i===void 0&&(i=!1);var a=u.useState(je?function(){return window.matchMedia(t).matches}:i),c=a[0],l=a[1];return u.useEffect(function(){var d=!0,h=window.matchMedia(t),s=function(){d&&l(!!h.matches)};return h.addListener(s),l(h.matches),function(){d=!1,h.removeListener(s)}},[t]),c};function ve({a0:t,a1:i,size:a=26,margin:c=!1}){const l=f.div`
    position: relative;
    display: flex;
    flex-direction: row;
    margin-right: ${({sizeraw:s,margin:y})=>y&&(s/3+8).toString()+"px"};
  `,d=f(V)`
    z-index: 2;
    background-color: none;
    border-radius: 50%;
  `,h=f(V)`
    position: absolute;
    left: ${({sizeraw:s})=>(s/2).toString()+"px"};
    background-color: none;
    border-radius: 50%;
  `;return o.jsxs(l,{sizeraw:a,margin:c,children:[o.jsx(d,{address:t,size:a.toString()+"px",sizeraw:a}),o.jsx(h,{address:i,size:a.toString()+"px",sizeraw:a})]})}const I=(t,i)=>{try{if(!i||typeof i!="string")return"transparent";const a=i.toLowerCase();return a.includes("gradient")||a.includes("linear-gradient")||a.includes("radial-gradient")?"transparent":be(t,i)}catch{return"transparent"}},ke=f.div`
  height: 48px;
  z-index: 30;
  position: relative;

  @media screen and (max-width: 600px) {
    width: 100%;
  }
`,Se=f.div`
  display: flex;
  position: relative;
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  padding: 12px 16px;
  border-radius: 12px;
  background: ${({theme:t,small:i,open:a})=>i?a?I(.4,t.bg1):"none":I(.4,t.bg6)};
  border-bottom-right-radius: ${({open:t})=>t?"0px":"12px"};
  border-bottom-left-radius: ${({open:t})=>t?"0px":"12px"};
  z-index: 9999;
  width: 100%;
  min-width: 300px;
  box-sizing: border-box;
  box-shadow: ${({open:t,small:i})=>!t&&!i?"0px 24px 32px rgba(0, 0, 0, 0.04), 0px 16px 24px rgba(0, 0, 0, 0.04), 0px 4px 8px rgba(0, 0, 0, 0.04), 0px 0px 1px rgba(0, 0, 0, 0.04) ":"none"};
  @media screen and (max-width: 500px) {
    background: ${({theme:t})=>I(.4,t.bg1)};
    box-shadow: ${({open:t})=>t?"none":"0px 24px 32px rgba(0, 0, 0, 0.04), 0px 16px 24px rgba(0, 0, 0, 0.04), 0px 4px 8px rgba(0, 0, 0, 0.04), 0px 0px 1px rgba(0, 0, 0, 0.04) "};
  }
`,Ee=f.input`
  position: relative;
  display: flex;
  align-items: center;
  white-space: nowrap;
  background: none;
  border: none;
  outline: none;
  width: 100%;
  color: ${({theme:t})=>t.text1};
  font-size: ${({large:t})=>t?"20px":"16px"};

  ::placeholder {
    color: ${({theme:t})=>t.text3};
    font-size: 16px;
  }

  @media screen and (max-width: 640px) {
    ::placeholder {
      font-size: 1rem;
    }
  }
`,Te=f(_)`
  height: 20px;
  width: 20px;
  margin-right: 0.5rem;
  position: absolute;
  right: 10px;
  pointer-events: none;
  color: ${({theme:t})=>t.text3};
`,Re=f(ge)`
  height: 20px;
  width: 20px;
  margin-right: 0.5rem;
  position: absolute;
  right: 10px;
  color: ${({theme:t})=>t.text3};
  :hover {
    cursor: pointer;
  }
`,Ce=f.div`
  display: flex;
  flex-direction: column;
  z-index: 9999;
  width: 100%;
  top: 50px;
  max-height: 540px;
  overflow: scroll;
  left: 0;
  padding-bottom: 20px;
  background: ${({theme:t})=>t.bg1};
  border: 1px solid ${({theme:t})=>t.bg3};
  border-bottom-right-radius: 12px;
  border-bottom-left-radius: 12px;
  box-shadow: 0 12px 30px ${({theme:t})=>t.shadow1};
  display: ${({hide:t})=>t&&"none"};
`,T=f(K)`
  padding: 1rem;
  font-size: 14px;
  & > * {
    margin-right: 6px;
  }
  :hover {
    cursor: pointer;
    background-color: ${({theme:t})=>t.bg2};
  }
`,R=f(K)`
  padding: 1rem;
  display: ${({hide:t=!1})=>t&&"none"};
`,Q=f.span`
  color: ${({theme:t})=>t.text3};
`,Z=f.span`
  color: ${({theme:t})=>t.primary1};
  :hover {
    cursor: pointer;
  }
`,Oe=({small:t=!1})=>{let i=ie();const a=ce();let c=le();const l=de(),[d,h]=u.useState(!1),[s,y]=u.useState(""),[,F]=u.useState(!1),[,N]=u.useState(!1);ue(s),xe(s);const ee=M("(max-width: 700px)"),te=M("(max-width: 470px)"),ne=M("(max-width: 410px)");u.useEffect(()=>{h(s!=="")},[s]);const[se,re]=u.useState([]),[oe,ae]=u.useState([]);u.useEffect(()=>{async function e(){var x;try{if((s==null?void 0:s.length)>0){let n=await J.query({variables:{value:s?s.toUpperCase():"",id:s},query:fe}),r=await J.query({query:me,variables:{tokens:(x=n.data.asSymbol)==null?void 0:x.map(S=>S.id),id:s}});ae(r.data.as0.concat(r.data.as1).concat(r.data.asAddress));let k=n.data.asSymbol.concat(n.data.asAddress).concat(n.data.asName);re(k)}}catch(n){console.log(n)}}e()},[s]);function m(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}i=i.concat(se.filter(e=>{let x=!1;return i.map(n=>(n.id===e.id&&(x=!0),!0)),!x}));let j=[],W={};i&&i.map(e=>(W[e.id]||(W[e.id]=!0,j.push(e)),!0)),c=c.concat(oe.filter(e=>{let x=!1;return c.map(n=>(n.id===e.id&&(x=!0),!0)),!x}));let v=[],B={};c&&c.map(e=>(B[e.id]||(B[e.id]=!0,v.push(e)),!0));const w=u.useMemo(()=>j?j.sort((e,x)=>{if(H.includes(e.id))return 1;if(H.includes(x.id))return-1;const n=a[e.id],r=a[x.id];return n!=null&&n.oneDayVolumeUSD&&(r!=null&&r.oneDayVolumeUSD)?n.oneDayVolumeUSD>r.oneDayVolumeUSD?-1:1:n!=null&&n.oneDayVolumeUSD&&!(r!=null&&r.oneDayVolumeUSD)||!(n!=null&&n.oneDayVolumeUSD)&&(r!=null&&r.oneDayVolumeUSD)&&(n==null?void 0:n.totalLiquidity)>(r==null?void 0:r.totalLiquidity)?-1:1}).filter(e=>H.includes(e.id)?!1:Object.keys(e).map(n=>{const r=s.slice(0,2)==="0x";return n==="id"&&r?e[n].match(new RegExp(m(s),"i")):n==="symbol"&&!r?e[n].match(new RegExp(m(s),"i")):n==="name"&&!r?e[n].match(new RegExp(m(s),"i")):!1}).some(n=>n)):[],[a,j,s]),g=u.useMemo(()=>v?v.sort((e,x)=>{const n=l[e.id],r=l[x.id];return n!=null&&n.trackedReserveETH&&(r!=null&&r.trackedReserveETH)?parseFloat(n.trackedReserveETH)>parseFloat(r.trackedReserveETH)?-1:1:n!=null&&n.trackedReserveETH&&!(r!=null&&r.trackedReserveETH)?-1:!(n!=null&&n.trackedReserveETH)&&(r!=null&&r.trackedReserveETH)?1:0}).filter(e=>{var n,r,k,S;if(pe.includes(e.id))return!1;if(s&&s.includes(" ")){const p=(n=s.split(" ")[0])==null?void 0:n.toUpperCase(),b=(r=s.split(" ")[1])==null?void 0:r.toUpperCase();return(e.token0.symbol.includes(p)||e.token0.symbol.includes(b))&&(e.token1.symbol.includes(p)||e.token1.symbol.includes(b))}if(s&&s.includes("-")){const p=(k=s.split("-")[0])==null?void 0:k.toUpperCase(),b=(S=s.split("-")[1])==null?void 0:S.toUpperCase();return(e.token0.symbol.includes(p)||e.token0.symbol.includes(b))&&(e.token1.symbol.includes(p)||e.token1.symbol.includes(b))}return Object.keys(e).map(p=>{const b=s.slice(0,2)==="0x";return p==="id"&&b?e[p].match(new RegExp(m(s),"i")):p==="token0"?e[p].symbol.match(new RegExp(m(s),"i"))||e[p].name.match(new RegExp(m(s),"i")):p==="token1"?e[p].symbol.match(new RegExp(m(s),"i"))||e[p].name.match(new RegExp(m(s),"i")):!1}).some(p=>p)}):[],[l,v,s]);u.useEffect(()=>{Object.keys(w).length>2?F(!0):F(!1)},[w]),u.useEffect(()=>{Object.keys(g).length>2?N(!0):N(!1)},[g]);const[C,D]=u.useState(3),[$,O]=u.useState(3);function A(){O(3),D(3),h(!1),y("")}const L=u.useRef(),P=u.useRef(),G=e=>{!(P.current&&P.current.contains(e.target))&&!(L.current&&L.current.contains(e.target))&&(O(3),D(3),h(!1))};return u.useEffect(()=>(document.addEventListener("click",G),()=>{document.removeEventListener("click",G)})),o.jsxs(ke,{small:t,children:[o.jsxs(Se,{open:d,shadow:!0,small:t,children:[o.jsx(Ee,{large:!t,type:"text",ref:L,placeholder:t?"":ne?"Search...":te?"Search CheeseSwap...":ee?"Search pairs and tokens...":"Search CheeseSwap pairs and tokens...",value:s,onChange:e=>{y(e.target.value)},onFocus:()=>{d||h(!0)}}),d?o.jsx(Re,{onClick:()=>h(!1)}):o.jsx(Te,{})]}),o.jsxs(Ce,{hide:!d,ref:P,children:[o.jsx(R,{children:o.jsx(Q,{children:"Pairs"})}),o.jsxs("div",{children:[g&&Object.keys(g).length===0&&o.jsx(T,{children:o.jsx(U.body,{children:"No results"})}),g&&g.slice(0,$).map(e=>{var x,n,r;return((x=e==null?void 0:e.token0)==null?void 0:x.id)==="0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c"&&(e.token0.name="ETH (Wrapped)",e.token0.symbol="ETH"),(e==null?void 0:e.token1.id)==="0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c"&&(e.token1.name="ETH (Wrapped)",e.token1.symbol="ETH"),o.jsx(X,{to:"/analytics/pair/"+e.id,onClick:A,children:o.jsxs(T,{children:[o.jsx(ve,{a0:(n=e==null?void 0:e.token0)==null?void 0:n.id,a1:(r=e==null?void 0:e.token1)==null?void 0:r.id,margin:!0}),o.jsxs(U.body,{style:{marginLeft:"10px"},children:[e.token0.symbol+"-"+e.token1.symbol," Pair"]})]})},e.id)}),o.jsx(R,{hide:!(Object.keys(g).length>3&&Object.keys(g).length>=$),children:o.jsx(Z,{onClick:()=>{O($+5)},children:"See more..."})})]}),o.jsx(R,{children:o.jsx(Q,{children:"Tokens"})}),o.jsxs("div",{children:[Object.keys(w).length===0&&o.jsx(T,{children:o.jsx(U.body,{children:"No results"})}),w.slice(0,C).map(e=>o.jsx(X,{to:"/analytics/token/"+e.id,onClick:A,children:o.jsx(T,{children:o.jsxs(he,{children:[o.jsx(V,{address:e.id,style:{marginRight:"10px"}}),o.jsx(Y,{text:e.name,maxCharacters:20,style:{marginRight:"6px"}}),"(",o.jsx(Y,{text:e.symbol,maxCharacters:6}),")"]})})},e.id)),o.jsx(R,{hide:!(Object.keys(w).length>3&&Object.keys(w).length>=C),children:o.jsx(Z,{onClick:()=>{D(C+5)},children:"See more..."})})]})]})]})};export{ve as D,Oe as S,M as u};
