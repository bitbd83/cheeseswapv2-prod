import{r as i,q as m,aw as s,bU as re,aX as ae}from"./index-bk8dhk9b.js";import{M as I,b0 as se,i as oe,b1 as ie,h as le,x as ce,_ as de,aY as P,b2 as ue,T as M,J as B,R as me,N as W,b3 as A,b4 as pe,b5 as xe,af as G}from"./index-Bo1BfDsb.js";import{S as fe}from"./search-r6Xzvjsb.js";var ge=typeof window<"u",he=function(t,l){return ge?window.matchMedia(t).matches:!1},O=function(t,l){var o=i.useState(he(t)),p=o[0],f=o[1];return i.useEffect(function(){var x=!0,u=window.matchMedia(t),r=function(){x&&f(!!u.matches)};return u.addEventListener("change",r),f(u.matches),function(){x=!1,u.removeEventListener("change",r)}},[t]),p};function be({a0:t,a1:l,size:o=26,margin:p=!1}){const f=m.div`
    position: relative;
    display: flex;
    flex-direction: row;
    margin-right: ${({sizeraw:r,margin:w})=>w&&(r/3+8).toString()+"px"};
  `,x=m(I)`
    z-index: 2;
    background-color: none;
    border-radius: 50%;
  `,u=m(I)`
    position: absolute;
    left: ${({sizeraw:r})=>(r/2).toString()+"px"};
    background-color: none;
    border-radius: 50%;
  `;return s.createElement(f,{sizeraw:o,margin:p},s.createElement(x,{address:t,size:o.toString()+"px",sizeraw:o}),s.createElement(u,{address:l,size:o.toString()+"px",sizeraw:o}))}const z=(t,l)=>{try{if(!l||typeof l!="string")return"transparent";const o=l.toLowerCase();return o.includes("gradient")||o.includes("linear-gradient")||o.includes("radial-gradient")?"transparent":ae(t,l)}catch{return"transparent"}},Ee=m.div`
  height: 48px;
  z-index: 30;
  position: relative;

  @media screen and (max-width: 600px) {
    width: 100%;
  }
`,we=m.div`
  display: flex;
  position: relative;
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  padding: 12px 16px;
  border-radius: 12px;
  background: ${({theme:t,small:l,open:o})=>l?o?z(.4,t.bg1):"none":z(.4,t.bg6)};
  border-bottom-right-radius: ${({open:t})=>t?"0px":"12px"};
  border-bottom-left-radius: ${({open:t})=>t?"0px":"12px"};
  z-index: 9999;
  width: 100%;
  min-width: 300px;
  box-sizing: border-box;
  box-shadow: ${({open:t,small:l})=>!t&&!l?"0px 24px 32px rgba(0, 0, 0, 0.04), 0px 16px 24px rgba(0, 0, 0, 0.04), 0px 4px 8px rgba(0, 0, 0, 0.04), 0px 0px 1px rgba(0, 0, 0, 0.04) ":"none"};
  @media screen and (max-width: 500px) {
    background: ${({theme:t})=>z(.4,t.bg1)};
    box-shadow: ${({open:t})=>t?"none":"0px 24px 32px rgba(0, 0, 0, 0.04), 0px 16px 24px rgba(0, 0, 0, 0.04), 0px 4px 8px rgba(0, 0, 0, 0.04), 0px 0px 1px rgba(0, 0, 0, 0.04) "};
  }
`,ye=m.input`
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
`,Se=m(fe)`
  height: 20px;
  width: 20px;
  margin-right: 0.5rem;
  position: absolute;
  right: 10px;
  pointer-events: none;
  color: ${({theme:t})=>t.text3};
`,ke=m(re)`
  height: 20px;
  width: 20px;
  margin-right: 0.5rem;
  position: absolute;
  right: 10px;
  color: ${({theme:t})=>t.text3};
  :hover {
    cursor: pointer;
  }
`,ve=m.div`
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
`,T=m(G)`
  padding: 1rem;
  font-size: 14px;
  & > * {
    margin-right: 6px;
  }
  :hover {
    cursor: pointer;
    background-color: ${({theme:t})=>t.bg2};
  }
`,R=m(G)`
  padding: 1rem;
  display: ${({hide:t=!1})=>t&&"none"};
`,X=m.span`
  color: ${({theme:t})=>t.text3};
`,Y=m.span`
  color: ${({theme:t})=>t.primary1};
  :hover {
    cursor: pointer;
  }
`,Ce=({small:t=!1})=>{let l=se();const o=oe();let p=ie();const f=le(),[x,u]=i.useState(!1),[r,w]=i.useState(""),[,j]=i.useState(!1),[,V]=i.useState(!1);ce(r),de(r);const J=O("(max-width: 700px)"),Q=O("(max-width: 470px)"),Z=O("(max-width: 410px)");i.useEffect(()=>{u(r!=="")},[r]);const[K,ee]=i.useState([]),[te,ne]=i.useState([]);i.useEffect(()=>{async function e(){var c;try{if((r==null?void 0:r.length)>0){let n=await A.query({variables:{value:r?r.toUpperCase():"",id:r},query:pe}),a=await A.query({query:xe,variables:{tokens:(c=n.data.asSymbol)==null?void 0:c.map(v=>v.id),id:r}});ne(a.data.as0.concat(a.data.as1).concat(a.data.asAddress));let k=n.data.asSymbol.concat(n.data.asAddress).concat(n.data.asName);ee(k)}}catch(n){console.log(n)}}e()},[r]);function g(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}l=l.concat(K.filter(e=>{let c=!1;return l.map(n=>(n.id===e.id&&(c=!0),!0)),!c}));let y=[],q={};l&&l.map(e=>(q[e.id]||(q[e.id]=!0,y.push(e)),!0)),p=p.concat(te.filter(e=>{let c=!1;return p.map(n=>(n.id===e.id&&(c=!0),!0)),!c}));let S=[],F={};p&&p.map(e=>(F[e.id]||(F[e.id]=!0,S.push(e)),!0));const E=i.useMemo(()=>y?y.sort((e,c)=>{if(P.includes(e.id))return 1;if(P.includes(c.id))return-1;const n=o[e.id],a=o[c.id];return n!=null&&n.oneDayVolumeUSD&&(a!=null&&a.oneDayVolumeUSD)?n.oneDayVolumeUSD>a.oneDayVolumeUSD?-1:1:n!=null&&n.oneDayVolumeUSD&&!(a!=null&&a.oneDayVolumeUSD)||!(n!=null&&n.oneDayVolumeUSD)&&(a!=null&&a.oneDayVolumeUSD)&&(n==null?void 0:n.totalLiquidity)>(a==null?void 0:a.totalLiquidity)?-1:1}).filter(e=>P.includes(e.id)?!1:Object.keys(e).map(n=>{const a=r.slice(0,2)==="0x";return n==="id"&&a?e[n].match(new RegExp(g(r),"i")):n==="symbol"&&!a?e[n].match(new RegExp(g(r),"i")):n==="name"&&!a?e[n].match(new RegExp(g(r),"i")):!1}).some(n=>n)):[],[o,y,r]),h=i.useMemo(()=>S?S.sort((e,c)=>{const n=f[e.id],a=f[c.id];return n!=null&&n.trackedReserveETH&&(a!=null&&a.trackedReserveETH)?parseFloat(n.trackedReserveETH)>parseFloat(a.trackedReserveETH)?-1:1:n!=null&&n.trackedReserveETH&&!(a!=null&&a.trackedReserveETH)?-1:!(n!=null&&n.trackedReserveETH)&&(a!=null&&a.trackedReserveETH)?1:0}).filter(e=>{var n,a,k,v;if(ue.includes(e.id))return!1;if(r&&r.includes(" ")){const d=(n=r.split(" ")[0])==null?void 0:n.toUpperCase(),b=(a=r.split(" ")[1])==null?void 0:a.toUpperCase();return(e.token0.symbol.includes(d)||e.token0.symbol.includes(b))&&(e.token1.symbol.includes(d)||e.token1.symbol.includes(b))}if(r&&r.includes("-")){const d=(k=r.split("-")[0])==null?void 0:k.toUpperCase(),b=(v=r.split("-")[1])==null?void 0:v.toUpperCase();return(e.token0.symbol.includes(d)||e.token0.symbol.includes(b))&&(e.token1.symbol.includes(d)||e.token1.symbol.includes(b))}return Object.keys(e).map(d=>{const b=r.slice(0,2)==="0x";return d==="id"&&b?e[d].match(new RegExp(g(r),"i")):d==="token0"?e[d].symbol.match(new RegExp(g(r),"i"))||e[d].name.match(new RegExp(g(r),"i")):d==="token1"?e[d].symbol.match(new RegExp(g(r),"i"))||e[d].name.match(new RegExp(g(r),"i")):!1}).some(d=>d)}):[],[f,S,r]);i.useEffect(()=>{Object.keys(E).length>2?j(!0):j(!1)},[E]),i.useEffect(()=>{Object.keys(h).length>2?V(!0):V(!1)},[h]);const[D,C]=i.useState(3),[$,L]=i.useState(3);function N(){L(3),C(3),u(!1),w("")}const H=i.useRef(),U=i.useRef(),_=e=>{!(U.current&&U.current.contains(e.target))&&!(H.current&&H.current.contains(e.target))&&(L(3),C(3),u(!1))};return i.useEffect(()=>(document.addEventListener("click",_),()=>{document.removeEventListener("click",_)})),s.createElement(Ee,{small:t},s.createElement(we,{open:x,shadow:!0,small:t},s.createElement(ye,{large:!t,type:"text",ref:H,placeholder:t?"":Z?"Search...":Q?"Search CheeseSwap...":J?"Search pairs and tokens...":"Search CheeseSwap pairs and tokens...",value:r,onChange:e=>{w(e.target.value)},onFocus:()=>{x||u(!0)}}),x?s.createElement(ke,{onClick:()=>u(!1)}):s.createElement(Se,null)),s.createElement(ve,{hide:!x,ref:U},s.createElement(R,null,s.createElement(X,null,"Pairs")),s.createElement("div",null,h&&Object.keys(h).length===0&&s.createElement(T,null,s.createElement(M.body,null,"No results")),h&&h.slice(0,$).map(e=>{var c,n,a;return((c=e==null?void 0:e.token0)==null?void 0:c.id)==="0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c"&&(e.token0.name="ETH (Wrapped)",e.token0.symbol="ETH"),(e==null?void 0:e.token1.id)==="0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c"&&(e.token1.name="ETH (Wrapped)",e.token1.symbol="ETH"),s.createElement(B,{to:"/analytics/pair/"+e.id,key:e.id,onClick:N},s.createElement(T,null,s.createElement(be,{a0:(n=e==null?void 0:e.token0)==null?void 0:n.id,a1:(a=e==null?void 0:e.token1)==null?void 0:a.id,margin:!0}),s.createElement(M.body,{style:{marginLeft:"10px"}},e.token0.symbol+"-"+e.token1.symbol," Pair")))}),s.createElement(R,{hide:!(Object.keys(h).length>3&&Object.keys(h).length>=$)},s.createElement(Y,{onClick:()=>{L($+5)}},"See more..."))),s.createElement(R,null,s.createElement(X,null,"Tokens")),s.createElement("div",null,Object.keys(E).length===0&&s.createElement(T,null,s.createElement(M.body,null,"No results")),E.slice(0,D).map(e=>s.createElement(B,{to:"/analytics/token/"+e.id,key:e.id,onClick:N},s.createElement(T,null,s.createElement(me,null,s.createElement(I,{address:e.id,style:{marginRight:"10px"}}),s.createElement(W,{text:e.name,maxCharacters:20,style:{marginRight:"6px"}}),"(",s.createElement(W,{text:e.symbol,maxCharacters:6}),")")))),s.createElement(R,{hide:!(Object.keys(E).length>3&&Object.keys(E).length>=D)},s.createElement(Y,{onClick:()=>{C(D+5)}},"See more...")))))};export{be as D,Ce as S,O as u};
