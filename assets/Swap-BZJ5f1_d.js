import{r as a,aw as H,ax as V,j as t,q as y,a as se,M as ee,ay as Ee,h as v,R as P,m as f,E as Ue,g as xt,az as Rt,aA as _t,aB as we,aC as $e,aD as be,T as Q,aE as Lt,aF as Ft,aj as C,aG as G,Q as K,aH as d,aI as re,ao as me,aJ as mt,z as fe,aK as Xe,ai as Se,aL as Dt,aM as ft,B as gt,aN as wt,aO as Be,aP as Ht,af as Vt,o as le,aQ as Pe,ae as Gt,aa as ge,aR as Ye,a6 as bt,aS as qt,W as yt,aT as Ze,aU as Je,aV as Xt,aW as Yt,aX as jt,aY as Tt,aZ as Ct,a9 as vt,a_ as Qe,au as Zt,as as Jt,a$ as Ke,$ as et,J as Ae,b0 as tt,b1 as Qt,b2 as Kt,a0 as en,ab as nt,b3 as tn,a3 as ot,b4 as ve,a4 as nn,b5 as on,a5 as rn,b6 as sn,b7 as an,b8 as cn,b9 as ln,ba as un,an as O,bb as dn,av as pn,bc as rt,bd as st,be as it,bf as at,A as hn,f as xn,bg as mn,ak as ct,k as lt,bh as ut,bi as dt,bj as fn,al as gn,bk as wn,am as bn,bl as yn}from"./index-bk8dhk9b.js";import{C as jn}from"./chevron-right-tljy-rwj.js";function ke(){return ke=Object.assign||function(e){for(var n=1;n<arguments.length;n++){var r=arguments[n];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e},ke.apply(this,arguments)}function Tn(e,n){if(e==null)return{};var r=Cn(e,n),o,s;if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(s=0;s<i.length;s++)o=i[s],!(n.indexOf(o)>=0)&&Object.prototype.propertyIsEnumerable.call(e,o)&&(r[o]=e[o])}return r}function Cn(e,n){if(e==null)return{};var r={},o=Object.keys(e),s,i;for(i=0;i<o.length;i++)s=o[i],!(n.indexOf(s)>=0)&&(r[s]=e[s]);return r}var Ne=a.forwardRef(function(e,n){var r=e.color,o=r===void 0?"currentColor":r,s=e.size,i=s===void 0?24:s,l=Tn(e,["color","size"]);return H.createElement("svg",ke({ref:n,xmlns:"http://www.w3.org/2000/svg",width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:o,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},l),H.createElement("polyline",{points:"17 1 21 5 17 9"}),H.createElement("path",{d:"M3 11V9a4 4 0 0 1 4-4h14"}),H.createElement("polyline",{points:"7 23 3 19 7 15"}),H.createElement("path",{d:"M21 13v2a4 4 0 0 1-4 4H3"}))});Ne.propTypes={color:V.string,size:V.oneOfType([V.string,V.number])};Ne.displayName="Repeat";function Ie(){return Ie=Object.assign||function(e){for(var n=1;n<arguments.length;n++){var r=arguments[n];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e},Ie.apply(this,arguments)}function vn(e,n){if(e==null)return{};var r=Sn(e,n),o,s;if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(s=0;s<i.length;s++)o=i[s],!(n.indexOf(o)>=0)&&Object.prototype.propertyIsEnumerable.call(e,o)&&(r[o]=e[o])}return r}function Sn(e,n){if(e==null)return{};var r={},o=Object.keys(e),s,i;for(i=0;i<o.length;i++)s=o[i],!(n.indexOf(s)>=0)&&(r[s]=e[s]);return r}var Oe=a.forwardRef(function(e,n){var r=e.color,o=r===void 0?"currentColor":r,s=e.size,i=s===void 0?24:s,l=vn(e,["color","size"]);return H.createElement("svg",Ie({ref:n,xmlns:"http://www.w3.org/2000/svg",width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:o,strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},l),H.createElement("polyline",{points:"23 6 13.5 15.5 8.5 10.5 1 18"}),H.createElement("polyline",{points:"17 6 23 6 23 12"}))});Oe.propTypes={color:V.string,size:V.oneOfType([V.string,V.number])};Oe.displayName="TrendingUp";const Pn=y.div`
  width: 100%;
  height: ${({chartHeight:e})=>e?`${e}px`:"100%"};
  min-height: ${({chartHeight:e})=>e?`${e}px`:"420px"};
  max-height: ${({chartHeight:e})=>e?`${e}px`:"none"};
  background: ${({theme:e})=>e.colors.bg1};
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid ${({theme:e})=>e.colors.bg3};
  box-shadow:
    0 4px 16px rgba(0, 0, 0, 0.08),
    0 0 0 1px ${({theme:e})=>e.colors.primary6};
  border-radius: 24px;
  padding: 1rem;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    box-shadow:
      0 8px 24px rgba(0, 0, 0, 0.12),
      0 0 0 1px ${({theme:e})=>e.colors.primary5};
  }

  ${({theme:e})=>e.mediaWidth.upToSmall`
    height: auto;
    min-height: 360px;
    max-height: none;
  `}
`;function An({symbol:e="BINANCE:BNBUSDT",height:n}){const r=a.useRef(null),o=a.useRef(`tradingview_chart_${Math.random().toString(36).slice(2)}`),s=a.useRef(null);a.useEffect(()=>{if(typeof window>"u")return;const l=()=>{!window.TradingView||!r.current||(s.current=new window.TradingView.widget({autosize:!0,symbol:e,interval:"15",timezone:"Etc/UTC",theme:"dark",style:"1",locale:"en",toolbar_bg:"#1c1c1c",enable_publishing:!1,hide_top_toolbar:!1,hide_side_toolbar:!1,allow_symbol_change:!0,save_image:!1,container_id:o.current,studies:["Volume@tv-basicstudies"],disabled_features:["use_localstorage_for_settings","header_saveload","header_screenshot"],enabled_features:["hide_left_toolbar_by_default"],overrides:{"mainSeriesProperties.candleStyle.upColor":"#26a69a","mainSeriesProperties.candleStyle.downColor":"#ef5350","mainSeriesProperties.candleStyle.borderUpColor":"#26a69a","mainSeriesProperties.candleStyle.borderDownColor":"#ef5350","mainSeriesProperties.candleStyle.wickUpColor":"#26a69a","mainSeriesProperties.candleStyle.wickDownColor":"#ef5350"}}))};if(window.TradingView)return l(),()=>{var h;(h=s.current)==null||h.remove(),s.current=null};const c="tradingview-widget-script";let u=document.getElementById(c);return u?u.addEventListener("load",l):(u=document.createElement("script"),u.id=c,u.src="https://s3.tradingview.com/tv.js",u.async=!0,u.onload=l,document.head.appendChild(u)),()=>{var h;(h=s.current)==null||h.remove(),s.current=null,u==null||u.removeEventListener("load",l)}},[e]),a.useEffect(()=>{var l;(l=s.current)!=null&&l.resize&&s.current.resize()},[n]);const i=n?Math.max(n-32,280):void 0;return t.jsx(Pn,{chartHeight:n,children:t.jsx("div",{id:o.current,ref:r,style:{height:i?`${i}px`:"100%",flex:1}})})}const kn=y.div`
  ${({theme:e})=>e.flexColumnNoWrap}
  position: relative;
  border-radius: 1.25rem;
  background-color: ${({theme:e})=>e.colors.bg1};
  z-index: 1;
  width: 100%;
`,In=y.div`
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 1.25rem;
  border: 2px solid ${({error:e,theme:n})=>e?n.colors.red1:n.colors.bg2};
  transition: border-color 300ms ${({error:e})=>e?"step-end":"step-start"},
    color 500ms ${({error:e})=>e?"step-end":"step-start"};
  background-color: ${({theme:e})=>e.colors.bg1};
`,En=y.div`
  flex: 1;
  padding: 1rem;
`,Un=y.input`
  font-size: 1.25rem;
  outline: none;
  border: none;
  flex: 1 1 auto;
  width: 0;14
  background-color: ${({theme:e})=>e.colors.bg1};
  transition: color 300ms ${({error:e})=>e?"step-end":"step-start"};
  color: ${({error:e,theme:n})=>e?n.colors.red1:n.colors.primary1};
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: 700;
  width: 100%;
  ::placeholder {
    color: ${({theme:e})=>e.colors.text4};
  }
  padding: 0px;
  -webkit-appearance: textfield;

  ::-webkit-search-decoration {
    -webkit-appearance: none;
  }

  ::-webkit-outer-spin-button,
  ::-webkit-inner-spin-button {
    -webkit-appearance: none;
  }

  ::placeholder {
    color: ${({theme:e})=>e.colors.text4};
  }
`;function $n({id:e,value:n,onChange:r}){const{chainId:o}=se(),s=a.useContext(ee),{address:i,loading:l,name:c}=Ee(n),u=a.useCallback(p=>{const S=p.target.value.replace(/\s+/g,"");r(S)},[r]),h=n.length>0&&!l&&!i;return t.jsx(kn,{id:e,children:t.jsx(In,{error:h,children:t.jsx(En,{children:t.jsxs(v,{gap:"md",children:[t.jsxs(P,{children:[t.jsx(f.Black,{color:s.colors.text2,fontWeight:700,fontSize:14,children:"Recipient"}),i&&o&&t.jsx(Ue,{href:xt(o,c??i,"address"),style:{fontSize:"14px"},children:"(View on bscscan)"})]}),t.jsx(Un,{className:"recipient-address-input",type:"text",autoComplete:"off",autoCorrect:"off",autoCapitalize:"off",spellCheck:"false",placeholder:"Wallet Address or ENS name",error:h,pattern:"^(0x[a-fA-F0-9]{40})$",onChange:u,value:n})]})})})})}function St({priceImpact:e}){return t.jsx(Rt,{fontWeight:700,fontSize:14,severity:we(e),children:e?e.lessThan(_t)?"<0.01%":`${e.toFixed(2)}%`:"-"})}function Bn({trade:e,onConfirm:n,allowedSlippage:r,swapErrorMessage:o,disabledConfirm:s}){var S,$;const[i,l]=a.useState(!1),c=a.useContext(ee),u=a.useMemo(()=>$e(e,r),[r,e]),{priceImpactWithoutFee:h,realizedLPFee:p}=a.useMemo(()=>be(e),[e]),j=we(h);return t.jsxs(t.Fragment,{children:[t.jsxs(v,{gap:"0px",children:[t.jsxs(P,{align:"center",children:[t.jsx(Q,{fontWeight:600,fontSize:14,color:c.colors.text2,children:"Price"}),t.jsxs(Q,{fontWeight:700,fontSize:14,color:c.colors.text1,style:{justifyContent:"center",alignItems:"center",display:"flex",textAlign:"right",paddingLeft:"10px"},children:[Lt(e,i),t.jsx(Ft,{onClick:()=>l(!i),children:t.jsx(Ne,{size:16})})]})]}),t.jsxs(P,{children:[t.jsxs(C,{children:[t.jsx(f.Black,{fontSize:14,fontWeight:600,color:c.colors.text2,children:e.tradeType===G.EXACT_INPUT?"Minimum received":"Maximum sold"}),t.jsx(K,{text:"Your transaction will revert if there is a large, unfavorable price movement before it is confirmed."})]}),t.jsxs(C,{children:[t.jsx(f.Black,{fontSize:14,children:e.tradeType===G.EXACT_INPUT?((S=u[d.OUTPUT])==null?void 0:S.toSignificant(6))??"-":(($=u[d.INPUT])==null?void 0:$.toSignificant(6))??"-"}),t.jsx(f.Black,{fontSize:14,marginLeft:"4px",children:e.tradeType===G.EXACT_INPUT?e.outputAmount.currency.symbol:e.inputAmount.currency.symbol})]})]}),t.jsxs(P,{children:[t.jsxs(C,{children:[t.jsx(f.Black,{color:c.colors.text2,fontSize:14,fontWeight:600,children:"Price Impact"}),t.jsx(K,{text:"The difference between the market price and your price due to trade size."})]}),t.jsx(St,{priceImpact:h})]}),t.jsxs(P,{children:[t.jsxs(C,{children:[t.jsx(f.Black,{fontSize:14,fontWeight:600,color:c.colors.text2,children:"Liquidity Provider Fee"}),t.jsx(K,{text:"For each trade a 0.2% fee is paid. 0.17% goes to liquidity providers and 0.03% goes to the CheeseSwap treasury."})]}),t.jsx(f.Black,{fontSize:14,children:p?(p==null?void 0:p.toSignificant(6))+" "+e.inputAmount.currency.symbol:"-"})]})]}),t.jsxs(re,{children:[t.jsx(me,{onClick:n,disabled:s,error:j>3,style:{margin:"10px 0 0 0",padding:"11.2px 16px",fontSize:"12.8px"},id:"confirm-swap-or-send",children:t.jsx(Q,{fontSize:14,fontWeight:700,children:j>3?"Swap Anyway":"Confirm Swap"})}),o?t.jsx(mt,{error:o}):null]})]})}function Nn({trade:e,allowedSlippage:n,recipient:r,showAcceptChanges:o,onAcceptChanges:s}){var h,p;const i=a.useMemo(()=>$e(e,n),[e,n]),{priceImpactWithoutFee:l}=a.useMemo(()=>be(e),[e]),c=we(l),u=a.useContext(ee);return t.jsxs(v,{gap:"md",style:{marginTop:"20px"},children:[t.jsxs(P,{align:"flex-end",children:[t.jsxs(C,{gap:"0px",children:[t.jsx(fe,{currency:e.inputAmount.currency,size:"24px",style:{marginRight:"12px"}}),t.jsx(Xe,{fontSize:24,fontWeight:700,color:o&&e.tradeType===G.EXACT_OUTPUT?u.colors.primary1:"",children:e.inputAmount.toSignificant(6)})]}),t.jsx(C,{gap:"0px",children:t.jsx(Q,{fontSize:24,fontWeight:700,style:{marginLeft:"10px"},children:e.inputAmount.currency.symbol})})]}),t.jsx(C,{children:t.jsx(Se,{size:"16",color:u.colors.text2,style:{marginLeft:"4px",minWidth:"16px"}})}),t.jsxs(P,{align:"flex-end",children:[t.jsxs(C,{gap:"10px",children:[t.jsx(fe,{currency:e.outputAmount.currency,size:"24px",style:{marginRight:"12px"}}),t.jsx(Xe,{fontSize:24,fontWeight:700,color:c>2?u.colors.red1:o&&e.tradeType===G.EXACT_INPUT?u.colors.primary1:"",children:e.outputAmount.toSignificant(6)})]}),t.jsx(C,{gap:"0px",children:t.jsx(Q,{fontSize:24,fontWeight:700,style:{marginLeft:"10px"},children:e.outputAmount.currency.symbol})})]}),o?t.jsx(Dt,{justify:"flex-start",gap:"0px",children:t.jsxs(P,{children:[t.jsxs(C,{children:[t.jsx(ft,{size:20,style:{marginRight:"8px",minWidth:24}}),t.jsx(f.Main,{color:u.colors.primary1,children:" Price Updated"})]}),t.jsx(gt,{style:{padding:".5rem",width:"fit-content",fontSize:"0.825rem",borderRadius:"12px"},onClick:s,children:"Accept"})]})}):null,t.jsx(v,{justify:"flex-start",gap:"sm",style:{padding:"12px 0 0 0px"},children:e.tradeType===G.EXACT_INPUT?t.jsxs(f.Italic,{textAlign:"left",style:{width:"100%"},children:["Output is estimated. You will receive at least ",t.jsxs("b",{children:[(h=i[d.OUTPUT])==null?void 0:h.toSignificant(6)," ",e.outputAmount.currency.symbol]})," or the transaction will revert."]}):t.jsxs(f.Italic,{textAlign:"left",style:{width:"100%"},children:["Input is estimated. You will sell at most ",t.jsxs("b",{children:[(p=i[d.INPUT])==null?void 0:p.toSignificant(6)," ",e.inputAmount.currency.symbol]})," or the transaction will revert."]})}),r!==null?t.jsx(v,{justify:"flex-start",gap:"sm",style:{padding:"12px 0 0 0px"},children:t.jsxs(f.Main,{children:["Output will be sent to"," ",t.jsx("b",{title:r,children:wt(r)?Be(r):r})]})}):null]})}function On(e,n){return e.tradeType!==n.tradeType||!ge(e.inputAmount.currency,n.inputAmount.currency)||!e.inputAmount.equalTo(n.inputAmount)||!ge(e.outputAmount.currency,n.outputAmount.currency)||!e.outputAmount.equalTo(n.outputAmount)}function Wn({trade:e,originalTrade:n,onAcceptChanges:r,allowedSlippage:o,onConfirm:s,onDismiss:i,recipient:l,swapErrorMessage:c,isOpen:u,attemptingTxn:h,txHash:p}){var B,A,x,w,I,W;const j=a.useMemo(()=>!!(e&&n&&On(e,n)),[n,e]),S=a.useCallback(()=>e?t.jsx(Nn,{trade:e,allowedSlippage:o,recipient:l,showAcceptChanges:j,onAcceptChanges:r}):null,[o,r,l,j,e]),$=a.useCallback(()=>e?t.jsx(Bn,{onConfirm:s,trade:e,disabledConfirm:j,swapErrorMessage:c,allowedSlippage:o}):null,[o,s,j,c,e]),ie=`Swapping ${(B=e==null?void 0:e.inputAmount)==null?void 0:B.toSignificant(6)} ${(x=(A=e==null?void 0:e.inputAmount)==null?void 0:A.currency)==null?void 0:x.symbol} for ${(w=e==null?void 0:e.outputAmount)==null?void 0:w.toSignificant(6)} ${(W=(I=e==null?void 0:e.outputAmount)==null?void 0:I.currency)==null?void 0:W.symbol}`,T=a.useCallback(()=>c?t.jsx(Ht,{onDismiss:i,message:c}):t.jsx(Vt,{title:"Confirm Swap",onDismiss:i,topContent:S,bottomContent:$}),[i,$,S,c]),te=a.useMemo(()=>{var g,E,z;if(!e)return;const k=e.inputAmount.currency;if(k===le)return e.outputAmount.currency;if(k instanceof Object&&"address"in k){const M=(g=k.address)==null?void 0:g.toLowerCase(),R=(z=(E=Pe)==null?void 0:E.address)==null?void 0:z.toLowerCase();if(M&&R&&M===R)return e.outputAmount.currency}return e.inputAmount.currency},[e]);return t.jsx(Gt,{isOpen:u,onDismiss:i,attemptingTxn:h,hash:p,content:T,pendingText:ie,currencyToAdd:te})}const zn=a.memo(function({trade:n}){const r=a.useContext(ee);return t.jsx(Ye,{px:"1rem",py:"0.5rem",my:"0.5rem",style:{border:`1px solid ${r.colors.bg3}`,borderRadius:"1rem"},flexWrap:"wrap",width:"100%",justifyContent:"space-evenly",alignItems:"center",children:n.route.path.map((o,s,i)=>{const l=s===i.length-1;return t.jsxs(a.Fragment,{children:[t.jsxs(Ye,{my:"0.5rem",alignItems:"center",style:{flexShrink:0},children:[t.jsx(fe,{currency:o,size:"1.5rem"}),t.jsx(f.Black,{fontSize:14,color:r.colors.text1,ml:"0.5rem",children:o.symbol})]}),l?null:t.jsx(jn,{color:r.colors.text2})]},s)})})}),Mn=y(Ue)`
  width: 100%;
  margin-top: 12px;
  padding: 12px;
  border-radius: 14px;
  text-align: center;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.01em;
  background: linear-gradient(135deg, #5f6fff 0%, #4b5aff 100%);
  color: #f8f9ff;
  text-decoration: none;
  box-shadow: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  &:hover {
    background: linear-gradient(135deg, #6a78ff 0%, #5765ff 100%);
  }
`;function Rn({trade:e,allowedSlippage:n}){var c,u;const r=a.useContext(ee),{priceImpactWithoutFee:o,realizedLPFee:s}=be(e),i=e.tradeType===G.EXACT_INPUT,l=$e(e,n);return t.jsx(t.Fragment,{children:t.jsxs(v,{style:{padding:"0 24px"},children:[t.jsxs(P,{children:[t.jsxs(C,{children:[t.jsx(f.Black,{fontSize:14,fontWeight:600,color:r.colors.text2,children:i?"Minimum received":"Maximum sold"}),t.jsx(K,{text:"Your transaction will revert if there is a large, unfavorable price movement before it is confirmed."})]}),t.jsx(C,{children:t.jsx(f.Black,{color:r.colors.text1,fontSize:14,children:i?l[d.OUTPUT]?`${(c=l[d.OUTPUT])==null?void 0:c.toSignificant(4)} ${e.outputAmount.currency.symbol}`:"-":l[d.INPUT]?`${(u=l[d.INPUT])==null?void 0:u.toSignificant(4)} ${e.inputAmount.currency.symbol}`:"-"})})]}),t.jsxs(P,{children:[t.jsxs(C,{children:[t.jsx(f.Black,{fontSize:14,fontWeight:600,color:r.colors.text2,children:"Price Impact"}),t.jsx(K,{text:"The difference between the market price and estimated price due to trade size."})]}),t.jsx(St,{priceImpact:o})]}),t.jsxs(P,{children:[t.jsxs(C,{children:[t.jsx(f.Black,{fontSize:14,fontWeight:600,color:r.colors.text2,children:"Liquidity Provider Fee"}),t.jsx(K,{text:"For each trade a 0.2% fee is paid. 0.17% goes to liquidity providers and 0.03% goes to the CheeseSwap treasury."})]}),t.jsx(f.Black,{fontSize:14,color:r.colors.text1,children:s?`${s.toSignificant(6)} ${e.inputAmount.currency.symbol}`:"-"})]})]})})}function _n({trade:e}){const n=a.useContext(ee),[r]=bt(),o=!!(e&&e.route.path.length>2);return t.jsx(v,{gap:"md",children:e&&t.jsxs(t.Fragment,{children:[t.jsx(Rn,{trade:e,allowedSlippage:r}),o&&t.jsxs(t.Fragment,{children:[t.jsx(qt,{}),t.jsxs(v,{style:{padding:"0 24px"},children:[t.jsxs(C,{children:[t.jsx(f.Black,{fontSize:14,fontWeight:600,color:n.colors.text2,children:"Route"}),t.jsx(K,{text:"Routing through these tokens resulted in the best price for your trade."})]}),t.jsx(zn,{trade:e})]})]}),t.jsx(v,{style:{padding:"0 24px"},children:t.jsx(Mn,{href:"/#/analytics/pair/"+e.route.pairs[0].liquidityToken.address,children:"View Pair Analytics ↗"})})]})})}const Ln=yt`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`,Fn=yt`
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
`,Dn=y.div`
  padding-top: calc(16px + 2rem);
  padding-bottom: 24px;
  margin-top: -2rem;
  width: 100%;
  max-width: none;
  border-bottom-left-radius: 20px;
  border-bottom-right-radius: 20px;
  color: ${({theme:e})=>e.colors.text2};
  background: transparent;
  border-top: none;
  box-shadow: none;
  z-index: -1;
  pointer-events: ${({show:e})=>e?"auto":"none"};

  opacity: ${({show:e})=>e?1:0};
  animation: ${({show:e})=>e?Ln:Fn} 400ms ease-in-out;
  transition: opacity 400ms ease-in-out;
`;function Hn({trade:e,...n}){return t.jsx(Dn,{show:!!e,children:t.jsx(_n,{...n,trade:e})})}function Vn(e){if(e.lessThan(Ze)){if(!e.lessThan(Je))return window.confirm(`This swap has a price impact of at least ${Je.toFixed(0)}%. Please confirm that you would like to continue with this swap.`)}else return window.prompt(`This swap has a price impact of at least ${Ze.toFixed(0)}%. Please type the word "confirm" to continue with this swap.`)==="confirm";return!0}const Gn=y.div`
  background: ${({theme:e})=>jt(.6,e.colors.bg3)};
  padding: 0.75rem;
  border-radius: 20px;
`,qn=y.div`
  max-width: 420px;
  width: 100%;
  padding: 1rem;
  background: rgba(255 217 245);
  border: 2px solid #c9499a;
  border-radius: 20px;
  overflow: auto;
`,Xn=y(ft)`
  stroke: ${({theme:e})=>e.colors.red2};
`;function Yn({token:e}){var l,c;const{chainId:n}=se(),r=((l=e==null?void 0:e.symbol)==null?void 0:l.toLowerCase())??"",o=((c=e==null?void 0:e.name)==null?void 0:c.toLowerCase())??"",s=Yt(),i=a.useMemo(()=>!e||!n?!1:Object.keys(s).some(u=>{var p,j;const h=s[u];return h.equals(e)?!1:((p=h.symbol)==null?void 0:p.toLowerCase())===r||((j=h.name)==null?void 0:j.toLowerCase())===o}),[e,n,s,r,o]);return e?t.jsx(Gn,{error:i,children:t.jsxs(re,{gap:"6px",children:[t.jsxs(v,{gap:"24px",children:[t.jsx(fe,{currency:e,size:"16px"}),t.jsx("div",{children:" "})]}),t.jsxs(v,{gap:"10px",justify:"flex-start",children:[t.jsxs(f.Main,{children:[e&&e.name&&e.symbol&&e.name!==e.symbol?`${e.name} (${e.symbol})`:e.name||e.symbol," "]}),n&&t.jsx(Ue,{style:{fontWeight:600},href:xt(n,e.address,"token"),children:t.jsxs(f.Blue,{title:e.address,children:[Be(e.address)," (View on BscScan)"]})})]})]})}):null}function Zn({isOpen:e,tokens:n,onConfirm:r}){const[o,s]=a.useState(!1),i=a.useCallback(()=>s(c=>!c),[]),l=a.useCallback(()=>null,[]);return t.jsx(Xt,{isOpen:e,onDismiss:l,maxHeight:90,children:t.jsx(qn,{className:"token-warning-container",children:t.jsxs(v,{gap:"lg",children:[t.jsxs(re,{gap:"6px",children:[t.jsx(Xn,{}),t.jsx(f.Main,{color:"#e82020",children:"Token imported"})]}),t.jsxs(f.Body,{color:"#e82020",children:["Anyone can create an BEP20 token on BSC with ",t.jsx("em",{children:"any"})," name, including creating fake versions of existing tokens and tokens that claim to represent projects that do not have a token."]}),t.jsx(f.Body,{color:"#e82020",children:"This interface can load arbitrary tokens by token addresses. Please take extra caution and do your research when interacting with arbitrary BEP20 tokens."}),t.jsxs(f.Body,{color:"#e82020",children:["If you purchase an arbitrary token, ",t.jsx("strong",{children:"you may be unable to sell it back."})]}),n.map(c=>t.jsx(Yn,{token:c},c.address)),t.jsxs(P,{children:[t.jsx("div",{children:t.jsxs("label",{style:{cursor:"pointer",userSelect:"none"},children:[t.jsx("input",{type:"checkbox",className:"understand-checkbox",checked:o,onChange:i})," ","I understand"]})}),t.jsx(me,{disabled:!o,error:!0,width:"140px",padding:"0.5rem 1rem",className:"token-dismiss-button",style:{borderRadius:"10px"},onClick:()=>{r()},children:t.jsx(f.Body,{color:"white",children:"Continue"})})]})]})})})}const Jn=y(v)`
  margin-top: 1.25rem;
`,Qn=y(P)`
  width: 50%;
`,pt=y.div`
  min-width: 20px;
  min-height: 20px;
  background-color: ${({theme:e,confirmed:n,disabled:r})=>r?e.colors.bg4:n?e.colors.green1:e.colors.primary1};
  border-radius: 50%;
  color: ${({theme:e})=>e.colors.white};
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 8px;
  font-size: 12px;
`,Kn=y.div`
  width: calc(100% - 20px);
  display: flex;
  align-items: center;
`,eo=y.div`
  width: 100%;
  height: 2px;
  background-color: ;
  background: linear-gradient(
    90deg,
    ${({theme:e,prevConfirmed:n})=>jt(.5,n?e.colors.green1:e.colors.primary1)} 0%,
    ${({theme:e,prevConfirmed:n})=>n?e.colors.primary1:e.colors.bg4} 80%
  );
  opacity: 0.6;
`;function to({steps:e}){return t.jsx(Jn,{justify:"center",children:t.jsxs(Qn,{children:[e.map((n,r)=>t.jsxs(Kn,{children:[t.jsx(pt,{confirmed:n,disabled:!e[r-1]&&r!==0,children:n?"✓":r+1}),t.jsx(eo,{prevConfirmed:n})]},r)),t.jsx(pt,{disabled:!e[e.length-1],children:e.length+1})]})})}function no(e,n=Tt,r=Ct,o){const{account:s,chainId:i,library:l}=se(),{address:c}=Ee(o),u=o===null?s:c;return a.useMemo(()=>{if(!e||!u||!l||!s||!i)return[];const h=Jt(i,l,s);if(!h)return[];const p=[];return p.push(Ke.swapCallParameters(e,{feeOnTransfer:!1,allowedSlippage:new et(Ae.BigInt(n),tt),recipient:u,ttl:r})),e.tradeType===G.EXACT_INPUT&&p.push(Ke.swapCallParameters(e,{feeOnTransfer:!0,allowedSlippage:new et(Ae.BigInt(n),tt),recipient:u,ttl:r})),p.map(j=>({parameters:j,contract:h}))},[s,n,i,r,l,u,e])}function oo(e,n=Tt,r=Ct,o){const{account:s,chainId:i,library:l}=se(),c=no(e,n,r,o),u=vt(),{address:h}=Ee(o),p=o===null?s:h;return a.useMemo(()=>!e||!l||!s||!i?{state:0,callback:null,error:"Missing dependencies"}:p?{state:2,callback:async function(){const S=await Promise.all(c.map(x=>{const{parameters:{methodName:w,args:I,value:W},contract:k}=x,g=!W||Qe(W)?{}:{value:W},E=k.getFunction(w);return E.estimateGas(...I,g).then(z=>({call:x,gasEstimate:z})).catch(z=>(console.debug("Gas estimate failed, trying eth_call to extract error",x),E.staticCall(...I,g).then(M=>(console.debug("Unexpected successful call after failed estimate gas",x,z,M),{call:x,error:new Error("Unexpected issue with estimating the gas. Please try again.")})).catch(M=>{console.debug("Call threw error",x,M);let R;switch(M.reason){case"CheeseSwapRouter: INSUFFICIENT_OUTPUT_AMOUNT":case"CheeseSwapRouter: EXCESSIVE_INPUT_AMOUNT":R="This transaction will not succeed either due to price movement or fee on transfer. Try increasing your slippage tolerance.";break;default:R=`The transaction cannot succeed due to error: ${M.reason}. This is probably an issue with one of the tokens you are swapping.`}return{call:x,error:new Error(R)}})))})),$=S.find((x,w,I)=>"gasEstimate"in x&&(w===I.length-1||"gasEstimate"in I[w+1]));if(!$){const x=S.filter(w=>"error"in w);throw x.length>0?x[x.length-1].error:new Error("Unexpected error. Please contact support: none of the calls threw an error")}const{call:{contract:ie,parameters:{methodName:T,args:te,value:B}},gasEstimate:A}=$;return ie[T](...te,{gasLimit:Zt(A),...B&&!Qe(B)?{value:B,from:s}:{from:s}}).then(x=>{const w=e.inputAmount.currency.symbol,I=e.outputAmount.currency.symbol,W=e.inputAmount.toSignificant(3),k=e.outputAmount.toSignificant(3),g=`Swap ${W} ${w} for ${k} ${I}`,E=p===s?g:`${g} to ${o&&wt(o)?Be(o):o}`;return u(x,{summary:E}),x.hash}).catch(x=>{throw(x==null?void 0:x.code)===4001?new Error("Transaction rejected."):(console.error("Swap failed",x,T,te,B),new Error(`Swap failed: ${x.message}`))})},error:null}:o!==null?{state:0,callback:null,error:"Invalid recipient"}:{state:1,callback:null,error:null},[e,l,s,i,p,o,c,u])}var xe=(e=>(e[e.NOT_APPLICABLE=0]="NOT_APPLICABLE",e[e.WRAP=1]="WRAP",e[e.UNWRAP=2]="UNWRAP",e))(xe||{});const ht={wrapType:0};function ro(e,n,r){const{chainId:o,account:s}=se(),i=Qt(),l=Kt(s??void 0,e),c=a.useMemo(()=>en(r,e),[e,r]),u=vt();return a.useMemo(()=>{if(!i||!o||!e||!n)return ht;const h=c&&l&&!l.lessThan(c);return e===le&&ge(nt[o],n)?{wrapType:1,execute:h&&c?async()=>{try{const p=await i.deposit({value:`0x${c.raw.toString(16)}`});u(p,{summary:`Wrap ${c.toSignificant(6)} BNB to WBNB`})}catch(p){console.error("Could not deposit",p)}}:void 0,inputError:h?void 0:"Insufficient BNB balance"}:ge(nt[o],e)&&n===le?{wrapType:2,execute:h&&c?async()=>{try{const p=await i.withdraw(`0x${c.raw.toString(16)}`);u(p,{summary:`Unwrap ${c.toSignificant(6)} WBNB to BNB`})}catch(p){console.error("Could not withdraw",p)}}:void 0,inputError:h?void 0:"Insufficient WBNB balance"}:ht},[i,o,e,n,c,l,u])}const so=y.div`
  display: flex;
  flex-direction: row;
  align-items: stretch;
  gap: 0.85rem;
  width: 100%;
  max-width: ${({showChart:e})=>e?"1120px":"480px"};
  margin: 0 auto;
  justify-content: ${({showChart:e})=>e?"flex-start":"center"};
  transition: max-width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  
  ${({theme:e})=>e.mediaWidth.upToMedium`
    flex-direction: column;
    max-width: 100%;
  `}
`,io=y.div`
  width: 100%;
  max-width: 480px;
  flex-shrink: 0;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  
  ${({theme:e})=>e.mediaWidth.upToMedium`
    max-width: 100%;
  `}
`,ao=y.div`
  flex: 1;
  min-width: 0;
  display: flex;
  height: ${({targetHeight:e})=>e?`${Math.round(Number(e)*.85)}px`:"85%"};
  min-height: ${({targetHeight:e})=>e?`${Math.round(Number(e)*.85)}px`:"357px"};
  max-height: ${({targetHeight:e})=>e?`${Math.round(Number(e)*.85)}px`:"none"};
  opacity: ${({isVisible:e})=>e?1:0};
  transform: translateX(${({isVisible:e})=>e?"0":"-17px"});
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  
  ${({theme:e})=>e.mediaWidth.upToMedium`
    height: auto;
    min-height: 357px;
    max-height: none;
  `}
`,co=y.button`
  background: ${({theme:e,active:n})=>n?e.colors.bg3:"transparent"};
  border: 1px solid ${({theme:e})=>e.colors.bg3};
  color: ${({theme:e,active:n})=>n?e.colors.primary1:e.colors.text1};
  cursor: pointer;
  padding: 0.425rem 0.64rem;
  display: flex;
  align-items: center;
  gap: 0.425rem;
  border-radius: 10px;
  transition: all 0.2s;
  font-weight: 600;
  font-size: 12px;
  
  &:hover {
    background: ${({theme:e})=>e.colors.bg3};
    color: ${({theme:e})=>e.colors.primary1};
  }
  
  svg {
    width: 15px;
    height: 15px;
  }
  
  ${({theme:e})=>e.mediaWidth.upToSmall`
    padding: 0.425rem;
    span {
      display: none;
    }
  `}
`,lo=y.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  gap: 0.85rem;
`;function ho(){var Fe,De,He,Ve,Ge;const e=tn(),[n,r]=[ot(e==null?void 0:e.inputCurrencyId),ot(e==null?void 0:e.outputCurrencyId)],[o,s]=a.useState(!1),[i,l]=a.useState(!1),c=a.useRef(null),[u,h]=a.useState(null),p=a.useMemo(()=>[n,r].filter(b=>b instanceof ve)??[],[n,r]),j=a.useCallback(()=>{s(!0)},[]),{account:S}=se(),$=a.useContext(ee),ie=nn(),[T]=on(),[te]=rn(),[B]=bt(),{independentField:A,typedValue:x,recipient:w}=sn(),{v2Trade:I,currencyBalances:W,parsedAmount:k,currencies:g,inputError:E}=an(),{wrapType:z,execute:M,inputError:R}=ro(g[d.INPUT],g[d.OUTPUT],x),F=z!==xe.NOT_APPLICABLE,{address:We}=cn(w),m=F?void 0:I,ue=F?{[d.INPUT]:k,[d.OUTPUT]:k}:{[d.INPUT]:A===d.INPUT?k:m==null?void 0:m.inputAmount,[d.OUTPUT]:A===d.OUTPUT?k:m==null?void 0:m.outputAmount},{onSwitchTokens:Pt,onCurrencySelection:ne,onUserInput:D,onChangeRecipient:ye}=ln(),de=!E,ze=A===d.INPUT?d.OUTPUT:d.INPUT;a.useEffect(()=>{const b=c.current;if(!b)return;const N=()=>h(b.offsetHeight);if(N(),typeof window<"u"){const J=window.ResizeObserver;if(J){const L=new J(()=>N());return L.observe(b),()=>L.disconnect()}return window.addEventListener("resize",N),()=>window.removeEventListener("resize",N)}},[i]);const Me=i&&u?u:void 0,At=a.useCallback(b=>{D(d.INPUT,b)},[D]),kt=a.useCallback(b=>{D(d.OUTPUT,b)},[D]),[{showConfirm:q,tradeToConfirm:X,swapErrorMessage:Y,attemptingTxn:ae,txHash:oe},Z]=a.useState({showConfirm:!1,tradeToConfirm:void 0,attemptingTxn:!1,swapErrorMessage:void 0,txHash:void 0}),Re={[A]:x,[ze]:F?((Fe=ue[A])==null?void 0:Fe.toExact())??"":((De=ue[ze])==null?void 0:De.toSignificant(6))??""},It=m==null?void 0:m.route,Et=!!(g[d.INPUT]&&g[d.OUTPUT]&&((He=ue[A])!=null&&He.greaterThan(Ae.BigInt(0)))),Ut=!It,[U,$t]=un(m,B),[pe,je]=a.useState(!1);a.useEffect(()=>{U===O.PENDING&&je(!0)},[U,pe]);const ce=dn(W[d.INPUT]),Bt=!!(ce&&((Ve=ue[d.INPUT])!=null&&Ve.equalTo(ce))),{callback:Te,error:_e}=oo(m,B,te,w),{priceImpactWithoutFee:he}=be(m),Ce=a.useCallback(()=>{he&&!Vn(he)||Te&&(Z({attemptingTxn:!0,tradeToConfirm:X,showConfirm:q,swapErrorMessage:void 0,txHash:void 0}),Te().then(b=>{var N,J,L,qe;Z({attemptingTxn:!1,tradeToConfirm:X,showConfirm:q,swapErrorMessage:void 0,txHash:b}),pn.event({category:"Swap",action:w===null?"Swap w/o Send":(We??w)===S?"Swap w/o Send + recipient":"Swap w/ Send",label:[(J=(N=m==null?void 0:m.inputAmount)==null?void 0:N.currency)==null?void 0:J.symbol,(qe=(L=m==null?void 0:m.outputAmount)==null?void 0:L.currency)==null?void 0:qe.symbol,"V2"].join("/")})}).catch(b=>{Z({attemptingTxn:!1,tradeToConfirm:X,showConfirm:q,swapErrorMessage:b.message,txHash:void 0})}))},[X,S,he,w,We,q,Te,m]),_=we(he),Le=!E&&(U===O.NOT_APPROVED||U===O.PENDING||pe&&U===O.APPROVED)&&!(_>3&&!T),Nt=a.useCallback(()=>{Z({showConfirm:!1,tradeToConfirm:X,attemptingTxn:ae,swapErrorMessage:Y,txHash:oe}),oe&&D(d.INPUT,"")},[ae,D,Y,X,oe]),Ot=a.useCallback(()=>{Z({tradeToConfirm:m,swapErrorMessage:Y,txHash:oe,attemptingTxn:ae,showConfirm:q})},[ae,q,Y,m,oe]),Wt=a.useCallback(b=>{je(!1),ne(d.INPUT,b);const N=[Pe,rt,st,it,at];b instanceof ve&&N.some(L=>L.address.toLowerCase()===b.address.toLowerCase())&&!g[d.OUTPUT]&&ne(d.OUTPUT,le)},[ne,g]),zt=a.useCallback(()=>{ce&&D(d.INPUT,ce.toExact())},[ce,D]),Mt=a.useCallback(b=>{ne(d.OUTPUT,b);const N=[Pe,rt,st,it,at];b instanceof ve&&N.some(L=>L.address.toLowerCase()===b.address.toLowerCase())&&!g[d.INPUT]&&ne(d.INPUT,le)},[ne,g]);return t.jsxs(t.Fragment,{children:[t.jsx(Zn,{isOpen:p.length>0&&!o,tokens:p,onConfirm:j}),t.jsxs(so,{showChart:i,children:[i&&t.jsx(ao,{isVisible:i,targetHeight:Me,children:t.jsx(An,{symbol:"BINANCE:BNBUSDT",height:Me})}),t.jsxs(io,{ref:c,children:[t.jsxs(hn,{children:[t.jsxs(lo,{children:[t.jsx(xn,{active:"swap"}),t.jsxs(co,{active:i,onClick:()=>l(!i),title:i?"Hide Chart":"Show Chart",children:[t.jsx(Oe,{}),t.jsx("span",{children:i?"Hide Chart":"Chart"})]})]}),t.jsxs(mn,{id:"swap-page",children:[t.jsx(Wn,{isOpen:q,trade:m,originalTrade:X,onAcceptChanges:Ot,attemptingTxn:ae,txHash:oe,recipient:w,allowedSlippage:B,onConfirm:Ce,swapErrorMessage:Y,onDismiss:Nt}),t.jsxs(v,{gap:"md",children:[t.jsx(ct,{label:A===d.OUTPUT&&!F&&m?"Sell (estimated)":lt(76,"Sell"),value:Re[d.INPUT],showMaxButton:!Bt,currency:g[d.INPUT],onUserInput:At,onMax:zt,onCurrencySelect:Wt,otherCurrency:g[d.OUTPUT],id:"swap-currency-input"}),t.jsx(v,{justify:"space-between",children:t.jsxs(re,{justify:T?"space-between":"center",style:{padding:"0 1rem"},children:[t.jsx(ut,{clickable:!0,children:t.jsx(Se,{size:"16",onClick:()=>{je(!1),Pt()},color:g[d.INPUT]&&g[d.OUTPUT]?$.colors.primary1:$.colors.text2})}),w===null&&!F&&T?t.jsx(dt,{id:"add-recipient-button",onClick:()=>ye(""),children:"+ Add a send (optional)"}):null]})}),t.jsx(ct,{value:Re[d.OUTPUT],onUserInput:kt,label:A===d.INPUT&&!F&&m?"Buy (estimated)":lt(80,"Buy"),showMaxButton:!1,currency:g[d.OUTPUT],onCurrencySelect:Mt,otherCurrency:g[d.INPUT],id:"swap-currency-output"}),w!==null&&!F?t.jsxs(t.Fragment,{children:[t.jsxs(re,{justify:"space-between",style:{padding:"0 1.5rem"},children:[t.jsx(ut,{clickable:!1,children:t.jsx(Se,{size:"16",color:"#7C8CFF"})}),t.jsx(dt,{id:"remove-recipient-button",onClick:()=>ye(null),children:"- Remove send"})]}),t.jsx($n,{id:"recipient",value:w,onChange:ye})]}):null]}),t.jsxs(fn,{children:[S?F?t.jsx(gt,{disabled:!!R,onClick:M,children:R??(z===xe.WRAP?"Wrap":z===xe.UNWRAP?"Unwrap":null)}):Ut&&Et?t.jsx(wn,{style:{textAlign:"center"},children:t.jsx(f.Main,{mb:"4px",children:"Insufficient liquidity for this trade."})}):Le?t.jsxs(P,{children:[t.jsx(bn,{onClick:$t,disabled:U!==O.NOT_APPROVED||pe,width:"48%",altDisabledStyle:U===O.PENDING,confirmed:U===O.APPROVED,children:U===O.PENDING?t.jsxs(re,{gap:"6px",justify:"center",children:["Approving ",t.jsx(yn,{stroke:"white"})]}):pe&&U===O.APPROVED?"Approved":"Approve "+((Ge=g[d.INPUT])==null?void 0:Ge.symbol)}),t.jsx(me,{onClick:()=>{T?Ce():Z({tradeToConfirm:m,attemptingTxn:!1,swapErrorMessage:void 0,showConfirm:!0,txHash:void 0})},width:"48%",id:"swap-button",disabled:!de||U!==O.APPROVED||_>3&&!T,error:de&&_>2,children:t.jsx(Q,{fontSize:16,fontWeight:700,children:_>3&&!T?"Price Impact High":`Swap${_>2?" Anyway":""}`})})]}):t.jsx(me,{onClick:()=>{T?Ce():Z({tradeToConfirm:m,attemptingTxn:!1,swapErrorMessage:void 0,showConfirm:!0,txHash:void 0})},id:"swap-button",disabled:!de||_>3&&!T||!!_e,error:de&&_>2&&!_e,children:t.jsx(Q,{fontSize:20,fontWeight:700,children:E||(_>3&&!T?"Price Impact Too High":`Swap${_>2?" Anyway":""}`)})}):t.jsxs(gn,{onClick:ie,children:[t.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",style:{marginRight:"0.5rem"},children:[t.jsx("path",{d:"M21 12V7H5a2 2 0 0 1 0-4h14v4"}),t.jsx("path",{d:"M3 5v14a2 2 0 0 0 2 2h16v-5"}),t.jsx("path",{d:"M18 12a2 2 0 0 0 0 4h4v-4Z"})]}),"Connect Wallet"]}),Le&&t.jsx(to,{steps:[U===O.APPROVED]}),T&&Y?t.jsx(mt,{error:Y}):null]})]})]}),t.jsx(Hn,{trade:m})]})]})]})}export{ho as default};
