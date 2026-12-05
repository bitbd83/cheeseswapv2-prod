import{r as u,j as e,q as et,U as tt,a as Le,p as nt,V as it,X as te,Y as t,Z as st,J as Ue,_ as M,$ as B,a0 as Se,a1 as ot,a2 as at,a3 as Ye,M as rt,a4 as lt,a5 as dt,a6 as ct,a7 as ut,a8 as ht,a9 as pt,aa as X,ab as $,K as W,A as xt,ac as mt,ad as gt,ae as Ct,af as ft,h as H,l as ve,R as T,T as m,ag as Rt,y as Et,ah as Z,G as de,ai as ye,aj as Q,z as ee,n as Ne,o as z,ak as ce,H as _e,al as It,am as Tt,an as L,D as bt,ao as jt,I as wt,ap as ke,aq as Ut,m as St,ar as Yt,B as vt,as as yt,at as De,au as Nt,av as _t}from"./index-C2u2TBhR.js";const kt=et.input`
  -webkit-appearance: none; /* Hides the slider so that custom slider can be made */
  width: 100%; /* Specific width is required for Firefox. */
  background: transparent; /* Otherwise white in Chrome */
  cursor: pointer;

  &:focus {
    outline: none;
  }

  &::-moz-focus-outer {
    border: 0;
  }

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    height: ${({size:s})=>s}px;
    width: ${({size:s})=>s}px;
    background-color: #565a69;
    border-radius: 100%;
    border: none;
    transform: translateY(-50%);
    color: ${({theme:s})=>s.colors.bg1};

    &:hover,
    &:focus {
      box-shadow: 0px 0px 1px rgba(0, 0, 0, 0.1), 0px 4px 8px rgba(0, 0, 0, 0.08), 0px 16px 24px rgba(0, 0, 0, 0.06),
        0px 24px 32px rgba(0, 0, 0, 0.04);
    }
  }

  &::-moz-range-thumb {
    height: ${({size:s})=>s}px;
    width: ${({size:s})=>s}px;
    background-color: #565a69;
    border-radius: 100%;
    border: none;
    color: ${({theme:s})=>s.colors.bg1};

    &:hover,
    &:focus {
      box-shadow: 0px 0px 1px rgba(0, 0, 0, 0.1), 0px 4px 8px rgba(0, 0, 0, 0.08), 0px 16px 24px rgba(0, 0, 0, 0.06),
        0px 24px 32px rgba(0, 0, 0, 0.04);
    }
  }

  &::-ms-thumb {
    height: ${({size:s})=>s}px;
    width: ${({size:s})=>s}px;
    background-color: #565a69;
    border-radius: 100%;
    color: ${({theme:s})=>s.colors.bg1};

    &:hover,
    &:focus {
      box-shadow: 0px 0px 1px rgba(0, 0, 0, 0.1), 0px 4px 8px rgba(0, 0, 0, 0.08), 0px 16px 24px rgba(0, 0, 0, 0.06),
        0px 24px 32px rgba(0, 0, 0, 0.04);
    }
  }

  &::-webkit-slider-runnable-track {
    background: linear-gradient(90deg, ${({theme:s})=>s.colors.bg5}, ${({theme:s})=>s.colors.bg3});
    height: 2px;
  }

  &::-moz-range-track {
    background: linear-gradient(90deg, ${({theme:s})=>s.colors.bg5}, ${({theme:s})=>s.colors.bg3});
    height: 2px;
  }

  &::-ms-track {
    width: 100%;
    border-color: transparent;
    color: transparent;

    background: ${({theme:s})=>s.colors.bg5};
    height: 2px;
  }
  &::-ms-fill-lower {
    background: ${({theme:s})=>s.colors.bg5};
  }
  &::-ms-fill-upper {
    background: ${({theme:s})=>s.colors.bg3};
  }
`;function Dt({value:s,onChange:h,min:p=0,step:i=1,max:n=100,size:r=28}){const o=u.useCallback(I=>{h(parseInt(I.target.value))},[h]);return e.jsx(kt,{size:r,type:"range",value:s,style:{width:"90%",marginLeft:15,marginRight:15,padding:"15px 0"},onChange:o,"aria-labelledby":"input slider",step:i,min:p,max:n})}function Lt(s,h,p=100){const[i,n]=u.useState(()=>s),r=u.useRef(),o=u.useCallback(I=>{n(I),r.current&&clearTimeout(r.current),r.current=setTimeout(()=>{h(I),r.current=void 0},p)},[p,h]);return u.useEffect(()=>{r.current&&(clearTimeout(r.current),r.current=void 0),n(s)},[s]),[i,o]}function Pe(){return tt(s=>s.burn)}function Pt(s,h){var V;const{account:p,chainId:i}=Le(),{independentField:n,typedValue:r}=Pe(),[,o]=nt(s,h),I=it(p??void 0,[o==null?void 0:o.liquidityToken]),d=I==null?void 0:I[((V=o==null?void 0:o.liquidityToken)==null?void 0:V.address)??""],[g,C]=[te(s,i),te(h,i)],F={[t.CURRENCY_A]:g,[t.CURRENCY_B]:C,[t.LIQUIDITY]:o==null?void 0:o.liquidityToken},b=st(o==null?void 0:o.liquidityToken),v=o&&b&&d&&g&&Ue.greaterThanOrEqual(b.raw,d.raw)?new M(g,o.getLiquidityValue(g,b,d,!1).raw):void 0,c=o&&b&&d&&C&&Ue.greaterThanOrEqual(b.raw,d.raw)?new M(C,o.getLiquidityValue(C,b,d,!1).raw):void 0,l={[t.CURRENCY_A]:v,[t.CURRENCY_B]:c};let f=new B("0","100");if(n===t.LIQUIDITY_PERCENT)f=new B(r,"100");else if(n===t.LIQUIDITY){if(o!=null&&o.liquidityToken){const j=Se(r,o.liquidityToken);j&&d&&!j.greaterThan(d)&&(f=new B(j.raw,d.raw))}}else if(F[n]){const j=Se(r,F[n]),U=l[n];j&&U&&!j.greaterThan(U)&&(f=new B(j.raw,U.raw))}const y={[t.LIQUIDITY_PERCENT]:f,[t.LIQUIDITY]:d&&f&&f.greaterThan("0")?new M(d.token,f.multiply(d.raw).quotient):void 0,[t.CURRENCY_A]:g&&f&&f.greaterThan("0")&&v?new M(g,f.multiply(v.raw).quotient):void 0,[t.CURRENCY_B]:C&&f&&f.greaterThan("0")&&c?new M(C,f.multiply(c.raw).quotient):void 0};let N;return p||(N="Connect Wallet"),(!y[t.LIQUIDITY]||!y[t.CURRENCY_A]||!y[t.CURRENCY_B])&&(N=N??"Enter an amount"),{pair:o,parsedAmounts:y,error:N}}function qt(){const s=ot();return{onUserInput:u.useCallback((p,i)=>{s(at({field:p,typedValue:i}))},[s])}}function $t({history:s,match:{params:{currencyIdA:h,currencyIdB:p}}}){var ge,Ce,fe,Re,Ee,Ie,Te;const[i,n]=[Ye(h)??void 0,Ye(p)??void 0],{account:r,chainId:o,library:I}=Le(),[d,g]=u.useMemo(()=>[te(i,o),te(n,o)],[i,n,o]),C=u.useContext(rt),F=lt(),{independentField:b,typedValue:v}=Pe(),{pair:c,parsedAmounts:l,error:f}=Pt(i??void 0,n??void 0),{onUserInput:y}=qt(),N=!f,[V,j]=u.useState(!1),[U,qe]=u.useState(!1),[Ae,ne]=u.useState(!1),[G,ue]=u.useState(""),[he]=dt(),[ie]=ct(),P={[t.LIQUIDITY_PERCENT]:l[t.LIQUIDITY_PERCENT].equalTo("0")?"0":l[t.LIQUIDITY_PERCENT].lessThan(new B("1","100"))?"<1":l[t.LIQUIDITY_PERCENT].toFixed(0),[t.LIQUIDITY]:b===t.LIQUIDITY?v:((ge=l[t.LIQUIDITY])==null?void 0:ge.toSignificant(6))??"",[t.CURRENCY_A]:b===t.CURRENCY_A?v:((Ce=l[t.CURRENCY_A])==null?void 0:Ce.toSignificant(6))??"",[t.CURRENCY_B]:b===t.CURRENCY_B?v:((fe=l[t.CURRENCY_B])==null?void 0:fe.toSignificant(6))??""},se=(Re=l[t.LIQUIDITY_PERCENT])==null?void 0:Re.equalTo(new B("1")),pe=ut((Ee=c==null?void 0:c.liquidityToken)==null?void 0:Ee.address),[E,oe]=u.useState(null),[_,$e]=ht(l[t.LIQUIDITY],ke);async function We(){if(!pe||!c||!I)throw new Error("missing dependencies");const a=l[t.LIQUIDITY];if(!a)throw new Error("missing liquidity amount");const S=await pe.nonces(r),O=Math.ceil(Date.now()/1e3)+he,w=[{name:"name",type:"string"},{name:"version",type:"string"},{name:"chainId",type:"uint256"},{name:"verifyingContract",type:"address"}],k={name:"CheeseSwap LPs",version:"1",chainId:o,verifyingContract:c.liquidityToken.address},Y=[{name:"owner",type:"address"},{name:"spender",type:"address"},{name:"value",type:"uint256"},{name:"nonce",type:"uint256"},{name:"deadline",type:"uint256"}],J={owner:r,spender:ke,value:a.raw.toString(),nonce:"0x"+BigInt(S).toString(16),deadline:O},K=JSON.stringify({types:{EIP712Domain:w,Permit:Y},domain:k,primaryType:"Permit",message:J});I.send("eth_signTypedData_v4",[r,K]).then(R=>Ut.from(R)).then(R=>{oe({v:R.v,r:R.r,s:R.s,deadline:O})}).catch(R=>{(R==null?void 0:R.code)!==4001&&$e()})}const x=u.useCallback((a,S)=>(oe(null),y(a,S)),[y]),Qe=u.useCallback(a=>x(t.LIQUIDITY,a),[x]),ze=u.useCallback(a=>x(t.CURRENCY_A,a),[x]),Be=u.useCallback(a=>x(t.CURRENCY_B,a),[x]),Oe=pt();async function Me(){if(!o||!I||!r)throw new Error("missing dependencies");const{[t.CURRENCY_A]:a,[t.CURRENCY_B]:S}=l;if(!a||!S)throw new Error("missing currency amounts");const O=yt(o,I,r),w={[t.CURRENCY_A]:De(a,ie)[0],[t.CURRENCY_B]:De(S,ie)[0]};if(!i||!n)throw new Error("missing tokens");const k=l[t.LIQUIDITY];if(!k)throw new Error("missing liquidity amount");const Y=n===z,J=i===z||Y,K=Math.ceil(Date.now()/1e3)+he;if(!d||!g)throw new Error("could not wrap");let R,D;if(_===L.APPROVED)J?(R=["removeLiquidityETH","removeLiquidityETHSupportingFeeOnTransferTokens"],D=[Y?d.address:g.address,k.raw.toString(),w[Y?t.CURRENCY_A:t.CURRENCY_B].toString(),w[Y?t.CURRENCY_B:t.CURRENCY_A].toString(),r,K]):(R=["removeLiquidity"],D=[d.address,g.address,k.raw.toString(),w[t.CURRENCY_A].toString(),w[t.CURRENCY_B].toString(),r,K]);else if(E!==null)J?(R=["removeLiquidityETHWithPermit","removeLiquidityETHWithPermitSupportingFeeOnTransferTokens"],D=[Y?d.address:g.address,k.raw.toString(),w[Y?t.CURRENCY_A:t.CURRENCY_B].toString(),w[Y?t.CURRENCY_B:t.CURRENCY_A].toString(),r,E.deadline,!1,E.v,E.r,E.s]):(R=["removeLiquidityWithPermit"],D=[d.address,g.address,k.raw.toString(),w[t.CURRENCY_A].toString(),w[t.CURRENCY_B].toString(),r,E.deadline,!1,E.v,E.r,E.s]);else throw new Error("Attempting to confirm without approval or a signature. Please contact support.");const be=await Promise.all(R.map((q,le)=>O.getFunction(q).estimateGas(...D).then(Nt).catch(A=>{console.error("estimateGas failed",le,q,D,A)}))),re=be.findIndex(q=>typeof q=="bigint");if(re===-1)console.error("This transaction would fail. Please contact support.");else{const q=R[re],le=be[re];ne(!0),await O[q](...D,{gasLimit:le}).then(A=>{var je,we;ne(!1),Oe(A,{summary:"Remove "+((je=l[t.CURRENCY_A])==null?void 0:je.toSignificant(3))+" "+(i==null?void 0:i.symbol)+" and "+((we=l[t.CURRENCY_B])==null?void 0:we.toSignificant(3))+" "+(n==null?void 0:n.symbol)}),ue(A.hash),_t.event({category:"Liquidity",action:"Remove",label:[i==null?void 0:i.symbol,n==null?void 0:n.symbol].join("/")})}).catch(A=>{ne(!1),console.error(A)})}}function He(){var a,S;return e.jsxs(H,{gap:"md",style:{marginTop:"20px"},children:[e.jsxs(T,{align:"flex-end",children:[e.jsx(m,{fontSize:24,fontWeight:700,children:(a=l[t.CURRENCY_A])==null?void 0:a.toSignificant(6)}),e.jsxs(Q,{gap:"4px",children:[e.jsx(ee,{currency:i,size:"24px"}),e.jsx(m,{fontSize:24,fontWeight:700,style:{marginLeft:"10px"},children:i==null?void 0:i.symbol})]})]}),e.jsx(Q,{children:e.jsx(_e,{size:"16",color:C.colors.text1})}),e.jsxs(T,{align:"flex-end",children:[e.jsx(m,{fontSize:24,fontWeight:700,children:(S=l[t.CURRENCY_B])==null?void 0:S.toSignificant(6)}),e.jsxs(Q,{gap:"4px",children:[e.jsx(ee,{currency:n,size:"24px"}),e.jsx(m,{fontSize:24,fontWeight:700,style:{marginLeft:"10px"},children:n==null?void 0:n.symbol})]})]}),e.jsx(St.Italic,{fontSize:12,color:C.colors.text2,textAlign:"left",padding:"12px 0 0 0",children:`Output is estimated. If the price changes by more than ${ie/100}% your transaction will revert.`})]})}function Fe(){var a;return e.jsxs(e.Fragment,{children:[e.jsxs(T,{children:[e.jsxs(m,{color:C.colors.text2,fontWeight:700,fontSize:16,children:["Cheese-LP"+(i==null?void 0:i.symbol)+"/"+(n==null?void 0:n.symbol)," Burned"]}),e.jsxs(Q,{children:[e.jsx(Yt,{currency0:i,currency1:n,margin:!0}),e.jsx(m,{fontWeight:700,fontSize:16,children:(a=l[t.LIQUIDITY])==null?void 0:a.toSignificant(6)})]})]}),c&&e.jsxs(e.Fragment,{children:[e.jsxs(T,{children:[e.jsx(m,{color:C.colors.text2,fontWeight:700,fontSize:16,children:"Price"}),e.jsxs(m,{fontWeight:700,fontSize:16,color:C.colors.text1,children:["1 ",i==null?void 0:i.symbol," = ",d?c.priceOf(d).toSignificant(6):"-"," ",n==null?void 0:n.symbol]})]}),e.jsxs(T,{children:[e.jsx("div",{}),e.jsxs(m,{fontWeight:700,fontSize:16,color:C.colors.text1,children:["1 ",n==null?void 0:n.symbol," = ",g?c.priceOf(g).toSignificant(6):"-"," ",i==null?void 0:i.symbol]})]})]}),e.jsx(vt,{disabled:!(_===L.APPROVED||E!==null),onClick:Me,children:e.jsx(m,{fontWeight:700,fontSize:20,children:"Confirm"})})]})}const Ve=`Removing ${(Ie=l[t.CURRENCY_A])==null?void 0:Ie.toSignificant(6)} ${i==null?void 0:i.symbol} and ${(Te=l[t.CURRENCY_B])==null?void 0:Te.toSignificant(6)} ${n==null?void 0:n.symbol}`,Ge=u.useCallback(a=>{x(t.LIQUIDITY_PERCENT,a.toString())},[x]),xe=i===z||n===z,ae=!!(o&&(i&&X($[o],i)||n&&X($[o],n))),Je=u.useCallback(a=>{p&&W(a)===p?s.push(`/remove/${W(a)}/${h}`):s.push(`/remove/${W(a)}/${p}`)},[h,p,s]),Ke=u.useCallback(a=>{h&&W(a)===h?s.push(`/remove/${p}/${W(a)}`):s.push(`/remove/${h}/${W(a)}`)},[h,p,s]),me=u.useCallback(()=>{j(!1),oe(null),G&&x(t.LIQUIDITY_PERCENT,"0"),ue("")},[x,G]),[Xe,Ze]=Lt(Number.parseInt(l[t.LIQUIDITY_PERCENT].toFixed(0)),Ge);return e.jsxs(e.Fragment,{children:[e.jsxs(xt,{children:[e.jsx(mt,{adding:!0}),e.jsxs(gt,{children:[e.jsx(Ct,{isOpen:V,onDismiss:me,attemptingTxn:Ae,hash:G||"",content:()=>e.jsx(ft,{title:"You will receive",onDismiss:me,topContent:He,bottomContent:Fe}),pendingText:Ve}),e.jsxs(H,{gap:"md",children:[e.jsx(ve,{children:e.jsxs(H,{gap:"20px",children:[e.jsxs(T,{children:[e.jsx(m,{fontWeight:700,children:"Amount"}),e.jsx(Rt,{fontWeight:700,onClick:()=>{qe(!U)},children:U?"Simple":"Detailed"})]}),e.jsx(Et,{style:{alignItems:"flex-end"},children:e.jsxs(m,{fontSize:72,fontWeight:700,children:[P[t.LIQUIDITY_PERCENT],"%"]})}),!U&&e.jsxs(e.Fragment,{children:[e.jsx(Dt,{value:Xe,onChange:Ze}),e.jsxs(T,{children:[e.jsx(Z,{onClick:()=>x(t.LIQUIDITY_PERCENT,"25"),width:"20%",children:"25%"}),e.jsx(Z,{onClick:()=>x(t.LIQUIDITY_PERCENT,"50"),width:"20%",children:"50%"}),e.jsx(Z,{onClick:()=>x(t.LIQUIDITY_PERCENT,"75"),width:"20%",children:"75%"}),e.jsx(Z,{onClick:()=>x(t.LIQUIDITY_PERCENT,"100"),width:"20%",children:"Max"})]})]})]})}),!U&&e.jsxs(e.Fragment,{children:[e.jsx(de,{children:e.jsx(ye,{size:"16",color:C.colors.text4})}),e.jsx(ve,{children:e.jsxs(H,{gap:"10px",children:[e.jsxs(T,{children:[e.jsx(m,{fontSize:24,fontWeight:700,children:P[t.CURRENCY_A]||"-"}),e.jsxs(Q,{children:[e.jsx(ee,{currency:i,style:{marginRight:"12px"}}),e.jsx(m,{fontSize:24,fontWeight:700,id:"remove-liquidity-tokena-symbol",children:i==null?void 0:i.symbol})]})]}),e.jsxs(T,{children:[e.jsx(m,{fontSize:24,fontWeight:700,children:P[t.CURRENCY_B]||"-"}),e.jsxs(Q,{children:[e.jsx(ee,{currency:n,style:{marginRight:"12px"}}),e.jsx(m,{fontSize:24,fontWeight:700,id:"remove-liquidity-tokenb-symbol",children:n==null?void 0:n.symbol})]})]}),o&&(ae||xe)?e.jsx(T,{style:{justifyContent:"flex-end"},children:xe?e.jsx(Ne,{to:`/remove/${i===z?$[o].address:h}/${n===z?$[o].address:p}`,children:"Receive WBNB"}):ae?e.jsx(Ne,{to:`/remove/${i&&X(i,$[o])?"ETH":h}/${n&&X(n,$[o])?"ETH":p}`,children:"Receive BNB"}):null}):null]})})]}),U&&e.jsxs(e.Fragment,{children:[e.jsx(ce,{value:P[t.LIQUIDITY],onUserInput:Qe,onMax:()=>{x(t.LIQUIDITY_PERCENT,"100")},showMaxButton:!se,disableCurrencySelect:!0,currency:c==null?void 0:c.liquidityToken,pair:c,id:"liquidity-amount"}),e.jsx(de,{children:e.jsx(ye,{size:"16",color:C.colors.text4})}),e.jsx(ce,{hideBalance:!0,value:P[t.CURRENCY_A],onUserInput:ze,onMax:()=>x(t.LIQUIDITY_PERCENT,"100"),showMaxButton:!se,currency:i,label:"Output",onCurrencySelect:Je,id:"remove-liquidity-tokena"}),e.jsx(de,{children:e.jsx(_e,{size:"16",color:C.colors.text2})}),e.jsx(ce,{hideBalance:!0,value:P[t.CURRENCY_B],onUserInput:Be,onMax:()=>x(t.LIQUIDITY_PERCENT,"100"),showMaxButton:!se,currency:n,label:"Output",onCurrencySelect:Ke,id:"remove-liquidity-tokenb"})]}),c&&e.jsxs("div",{style:{padding:"10px 20px"},children:[e.jsxs(T,{children:["Price:",e.jsxs("div",{children:["1 ",i==null?void 0:i.symbol," = ",d?c.priceOf(d).toSignificant(6):"-"," ",n==null?void 0:n.symbol]})]}),e.jsxs(T,{children:[e.jsx("div",{}),e.jsxs("div",{children:["1 ",n==null?void 0:n.symbol," = ",g?c.priceOf(g).toSignificant(6):"-"," ",i==null?void 0:i.symbol]})]})]}),e.jsx("div",{style:{position:"relative"},children:r?e.jsxs(T,{children:[e.jsx(Tt,{onClick:We,confirmed:_===L.APPROVED||E!==null,disabled:_!==L.NOT_APPROVED||E!==null,mr:"0.5rem",fontWeight:700,fontSize:16,children:_===L.PENDING?e.jsx(bt,{children:"Approving"}):_===L.APPROVED||E!==null?"Approved":"Approve"}),e.jsx(jt,{onClick:()=>{j(!0)},disabled:!N||E===null&&_!==L.APPROVED,error:!N&&!!l[t.CURRENCY_A]&&!!l[t.CURRENCY_B],children:e.jsx(m,{fontSize:16,fontWeight:700,children:f||"Remove"})})]}):e.jsx(It,{onClick:F,children:"Connect Wallet"})})]})]})]}),c?e.jsx(H,{style:{minWidth:"27rem",marginTop:"1rem"},children:e.jsx(wt,{showUnwrapped:ae,pair:c})}):null]})}export{$t as default};
