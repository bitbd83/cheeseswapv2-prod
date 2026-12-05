import{bU as ee,r as f,j as e,q as m}from"./index-BUdpTKNq.js";import{ac as he,t as u,o as te,p as R,q as P,T as i,O as T,s as re,v as se,x as ae,f as b,L as O,ad as pe,ae as me,B as je,w as ue,c as fe,af as H,ag as V,A as w,k as ge,V as I,R as C,Q as M,Z as q,_ as G,S as ye,ah as be,d as ke,u as we,ai as ve,aj as Ee,ak as K,P as Se,C as Ce,N as Le,X as _,Y as Te,al as Ae,r as Y,j as N,am as Ue}from"./index-lvgYO0pS.js";import{D as ie,T as Re}from"./index-DP4I4nSK.js";import{R as ne,A as Fe,X as le,Y as de,T as oe,a as Pe,L as We,C as De,b as ze}from"./rechartsCompat-KifZEuZE.js";import{u as W,D as $,S as Ie}from"./index-DePmamJx.js";const Ne=m.div`
  height: 100%;
  max-height: 390px;

  @media screen and (max-width: 600px) {
    min-height: 200px;
  }
`,Ve=({account:r})=>{const s=ee(),a=he(r),[l,x]=f.useState(u.ALL_TIME);let y=te(l);const L=W("(max-width: 600px)"),g=W("(min-width: 1600px)"),o=[h=>h>y?h:y,"dataMax"],v=g?60/12:L?60/42:60/16,n=s.text1;return e.jsxs(Ne,{children:[L?e.jsxs(R,{mb:40,children:[e.jsx("div",{}),e.jsx(ie,{options:u,active:l,setActive:x})]}):e.jsxs(R,{mb:40,children:[e.jsx(P,{gap:"10px",children:e.jsx(i.main,{children:"Liquidity Value"})}),e.jsxs(P,{justify:"flex-end",gap:"4px",children:[e.jsx(T,{active:l===u.MONTH,onClick:()=>x(u.MONTH),children:"1M"}),e.jsx(T,{active:l===u.WEEK,onClick:()=>x(u.WEEK),children:"1W"}),e.jsx(T,{active:l===u.ALL_TIME,onClick:()=>x(u.ALL_TIME),title:"Please zoom out (-) to see all historical chart data.",children:"All"})]})]}),a?e.jsx(ne,{aspect:v,style:{height:"inherit"},children:e.jsxs(Fe,{margin:{top:0,right:10,bottom:6,left:0},barCategoryGap:1,data:a,children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:"colorUv",x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx("stop",{offset:"5%",stopColor:s.primary1,stopOpacity:.28}),e.jsx("stop",{offset:"95%",stopColor:s.primary1,stopOpacity:0})]})}),e.jsx(le,{tickLine:!1,axisLine:!1,interval:"preserveEnd",tickMargin:16,minTickGap:0,tickFormatter:h=>re(h),dataKey:"date",tick:{fill:n},type:"number",domain:o}),e.jsx(de,{type:"number",orientation:"right",tickFormatter:h=>"$"+se(h),axisLine:!1,tickLine:!1,interval:"preserveEnd",minTickGap:6,yAxisId:0,tick:{fill:n}}),e.jsx(oe,{cursor:!0,formatter:h=>b(h,!0),labelFormatter:h=>ae(h),labelStyle:{paddingTop:4},contentStyle:{padding:"10px 14px",borderRadius:16,border:`1px solid ${s.bg3}`,backgroundColor:s.bg1,color:s.text1},wrapperStyle:{top:-70,left:-10}}),e.jsx(Pe,{dataKey:"valueUSD",stackId:"2",strokeWidth:2,dot:!1,type:"monotone",name:"Liquidity",yAxisId:0,stroke:s.primary1,fill:"url(#colorUv)"},"other")]})}):e.jsx(O,{})]})},Be=m.div`
  max-height: 420px;

  @media screen and (max-width: 600px) {
    min-height: 200px;
  }
`,Me=m.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  margin-bottom: 40px;
`,U={VALUE:"Value",FEES:"Fees"},_e=({account:r,position:s})=>{const a=ee();let l=pe(s,r);const[x,y]=me(),L=W("(max-width: 600px)"),g=je(s==null?void 0:s.pair.token0.id),[o,v]=f.useState(U.VALUE);let n=te(x);l=l==null?void 0:l.filter(j=>j.date>=n);const h=L?60/42:60/16,k=a.text1;return e.jsxs(Be,{children:[L?e.jsxs(R,{mb:40,children:[e.jsx("div",{}),e.jsx(ie,{options:u,active:x,setActive:y})]}):e.jsxs(Me,{children:[e.jsxs(P,{gap:"6px",style:{flexWrap:"nowrap"},children:[e.jsx(T,{active:o===U.VALUE,onClick:()=>v(U.VALUE),children:"Liquidity"}),e.jsx(T,{active:o===U.FEES,onClick:()=>v(U.FEES),children:"Fees"})]}),e.jsxs(P,{justify:"flex-end",gap:"6px",children:[e.jsx(T,{active:x===u.WEEK,onClick:()=>y(u.WEEK),children:"1W"}),e.jsx(T,{active:x===u.MONTH,onClick:()=>y(u.MONTH),children:"1M"}),e.jsx(T,{active:x===u.ALL_TIME,onClick:()=>y(u.ALL_TIME),title:"Please zoom out (-) to see all historical chart data.",children:"All"})]})]}),e.jsx(ne,{aspect:h,children:l?e.jsxs(We,{margin:{top:0,right:0,bottom:0,left:0},barCategoryGap:1,data:l,children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:"colorUv",x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx("stop",{offset:"5%",stopColor:g,stopOpacity:.35}),e.jsx("stop",{offset:"95%",stopColor:g,stopOpacity:0})]})}),e.jsx(De,{strokeDasharray:"3 3",stroke:a.bg3}),e.jsx(le,{tickLine:!1,axisLine:!1,interval:"preserveEnd",tickMargin:14,tickFormatter:j=>re(j),dataKey:"date",tick:{fill:k},type:"number",domain:["dataMin","dataMax"]}),e.jsx(de,{type:"number",orientation:"right",tickFormatter:j=>"$"+se(j),axisLine:!1,tickLine:!1,interval:"preserveStartEnd",minTickGap:0,yAxisId:0,tick:{fill:k}}),e.jsx(oe,{cursor:!0,formatter:j=>b(j,!0),labelFormatter:j=>ae(j),labelStyle:{paddingTop:4},contentStyle:{padding:"10px 14px",borderRadius:10,border:`1px solid ${a.bg3}`,backgroundColor:a.bg1,color:a.text1},wrapperStyle:{top:-70,left:-10}}),e.jsx(ze,{type:"monotone",dataKey:o===U.VALUE?"usdValue":"fees",stroke:g,yAxisId:0,name:o===U.VALUE?"Liquidity":"Fees Earned (Cumulative)"})]}):e.jsx(O,{})})]})};ke.extend(we);const $e=m.div`
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 2em;
  margin-bottom: 0.5em;
`,X=m.div`
  color: ${({theme:r})=>r.primary1};
  opacity: ${r=>r.faded?.3:1};
  padding: 0 20px;
  user-select: none;
  :hover {
    cursor: pointer;
  }
`,Oe=m(be)`
  -webkit-overflow-scrolling: touch;
`,Q=m.div`
  display: grid;
  grid-gap: 1em;
  grid-template-columns: 5px 0.5fr 1fr 1fr;
  grid-template-areas: 'number name cheeseswap return';
  align-items: flex-start;
  padding: 20px 0;

  > * {
    justify-content: flex-end;
    width: 100%;

    :first-child {
      justify-content: flex-start;
      text-align: left;
      width: 20px;
    }
  }

  @media screen and (min-width: 1200px) {
    grid-template-columns: 35px 2.5fr 1fr 1fr;
    grid-template-areas: 'number name cheeseswap return';
  }

  @media screen and (max-width: 740px) {
    grid-template-columns: 2.5fr 1fr 1fr;
    grid-template-areas: 'name cheeseswap return';
  }

  @media screen and (max-width: 500px) {
    grid-template-columns: 2.5fr 1fr;
    grid-template-areas: 'name cheeseswap';
  }
`,He=m.div``,Z=m(ye)`
  color: ${({theme:r})=>r.text1};
  &:hover {
    cursor: pointer;
    opacity: 0.6;
  }

  text-align: end;
  user-select: none;
`,B=m(V)`
  align-items: center;
  text-align: center;
  color: ${({theme:r})=>r.text1};
  & > * {
    font-size: 1em;
  }

  @media screen and (max-width: 600px) {
    font-size: 13px;
  }
`,S={VALUE:"VALUE",cheeseswap_RETURN:"cheeseswap_RETURN"};function qe({positions:r}){const s=W("(max-width: 500px)"),a=W("(max-width: 740px)"),[l,x]=f.useState(1),[y,L]=f.useState(1),g=10,[o,v]=f.useState(!0),[n,h]=f.useState(S.VALUE);f.useEffect(()=>{L(1),x(1)},[r]),f.useEffect(()=>{if(r){let t=1;r.length%g===0&&(t=0),L(Math.floor(r.length/g)+t||1)}},[r]);const[k]=fe(),j=({position:t,index:c})=>{const E=t.liquidityTokenBalance/t.pair.totalSupply,A=E*t.pair.reserveUSD;return e.jsxs(Q,{style:{opacity:E>0?1:.6},focus:!0,children:[!a&&e.jsx(B,{area:"number",children:c}),e.jsxs(B,{area:"name",justifyContent:"flex-start",alignItems:"flex-start",children:[e.jsx(w,{gap:"8px",justify:"flex-start",align:"flex-start",children:e.jsx($,{size:16,a0:t.pair.token0.id,a1:t.pair.token1.id,margin:!a})}),e.jsxs(w,{gap:"8px",justify:"flex-start",style:{marginLeft:"20px"},children:[e.jsx(ge,{to:"/analytics/pair/"+t.pair.id,children:e.jsx(i.main,{style:{whiteSpace:"nowrap"},to:"/analytics/pair/",children:e.jsx(I,{text:t.pair.token0.symbol+"-"+t.pair.token1.symbol,maxCharacters:a?10:18})})}),e.jsxs(C,{gap:"8px",justify:"flex-start",children:[e.jsx(M,{external:!0,href:G(t.pair.token0.id,t.pair.token1.id),style:{marginRight:".5rem"},children:e.jsx(q,{style:{padding:"4px 6px",borderRadius:"4px"},children:"Add"})}),E>0&&e.jsx(M,{external:!0,href:G(t.pair.token0.id,t.pair.token1.id,!0),children:e.jsx(q,{style:{padding:"4px 6px",borderRadius:"4px"},children:"Remove"})})]})]})]}),e.jsx(B,{area:"cheeseswap",children:e.jsxs(w,{gap:"12px",justify:"flex-end",children:[e.jsx(i.main,{children:b(A,!0,!0)}),e.jsxs(w,{gap:"4px",justify:"flex-end",children:[e.jsxs(C,{children:[e.jsxs(i.small,{fontWeight:600,children:[b(E*parseFloat(t.pair.reserve0))," "]}),e.jsx(I,{text:t.pair.token0.symbol,maxCharacters:a?10:18,margin:!0,fontSize:"11px"})]}),e.jsxs(C,{children:[e.jsxs(i.small,{fontWeight:600,children:[b(E*parseFloat(t.pair.reserve1))," "]}),e.jsx(I,{text:t.pair.token1.symbol,maxCharacters:a?10:18,margin:!0,fontSize:"11px"})]})]})]})}),!s&&e.jsx(B,{area:"return",children:e.jsxs(w,{gap:"12px",justify:"flex-end",children:[e.jsx(i.main,{color:"green",children:e.jsx(C,{children:b(t==null?void 0:t.fees.sum,!0,!0)})}),e.jsxs(w,{gap:"4px",justify:"flex-end",children:[e.jsxs(C,{children:[e.jsxs(i.small,{fontWeight:600,children:[parseFloat(t.pair.token0.derivedETH)?b((t==null?void 0:t.fees.sum)/(parseFloat(t.pair.token0.derivedETH)*k)/2,!1,!0):0," "]}),e.jsx(I,{text:t.pair.token0.symbol,maxCharacters:a?10:18,margin:!0,fontSize:"11px"})]}),e.jsxs(C,{children:[e.jsxs(i.small,{fontWeight:600,children:[parseFloat(t.pair.token1.derivedETH)?b((t==null?void 0:t.fees.sum)/(parseFloat(t.pair.token1.derivedETH)*k)/2,!1,!0):0," "]}),e.jsx(I,{text:t.pair.token1.symbol,maxCharacters:a?10:18,margin:!0,fontSize:"11px"})]})]})]})})]})},F=r&&r.sort((t,c)=>{var E,A,d,p,D,z;if(n===S.PRINCIPAL)return((E=t==null?void 0:t.principal)==null?void 0:E.usd)>((A=c==null?void 0:c.principal)==null?void 0:A.usd)?o?-1:1:o?1:-1;if(n===S.HODL)return((d=t==null?void 0:t.hodl)==null?void 0:d.sum)>((p=c==null?void 0:c.hodl)==null?void 0:p.sum)?o?-1:1:o?1:-1;if(n===S.cheeseswap_RETURN)return((D=t==null?void 0:t.cheeseswap)==null?void 0:D.return)>((z=c==null?void 0:c.cheeseswap)==null?void 0:z.return)?o?-1:1:o?1:-1;if(n===S.VALUE){const ce=t.liquidityTokenBalance/t.pair.totalSupply*t.pair.reserveUSD,xe=c.liquidityTokenBalance/c.pair.totalSupply*c.pair.reserveUSD;return ce>xe?o?-1:1:o?1:-1}return 1}).slice(g*(l-1),l*g).map((t,c)=>e.jsxs("div",{children:[e.jsx(j,{index:(l-1)*10+c+1,position:t},c),e.jsx(H,{})]},c));return e.jsxs(He,{children:[e.jsxs(Q,{center:!0,style:{height:"32px",padding:0},children:[!a&&e.jsx(V,{alignItems:"flex-start",justifyContent:"flexStart",children:e.jsx(i.main,{area:"number",children:"#"})}),e.jsx(V,{alignItems:"flex-start",justifyContent:"flex-start",children:e.jsx(i.main,{area:"number",children:"Name"})}),e.jsx(V,{alignItems:"center",justifyContent:"flexEnd",children:e.jsxs(Z,{area:"cheeseswap",onClick:t=>{h(S.VALUE),v(n!==S.VALUE?!0:!o)},children:[a?"Value":"Liquidity"," ",n===S.VALUE?o?"↓":"↑":""]})}),!s&&e.jsx(V,{alignItems:"center",justifyContent:"flexEnd",children:e.jsxs(Z,{area:"return",onClick:()=>{h(S.cheeseswap_RETURN),v(n!==S.cheeseswap_RETURN?!0:!o)},children:[a?"Fees":"Total Fees Earned"," ",n===S.cheeseswap_RETURN?o?"↓":"↑":""]})})]}),e.jsx(H,{}),e.jsx(Oe,{p:0,children:F||e.jsx(O,{})}),e.jsxs($e,{children:[e.jsx("div",{onClick:()=>x(l===1?l:l-1),children:e.jsx(X,{faded:l===1,children:"←"})}),e.jsx(i.body,{children:"Page "+l+" of "+y}),e.jsx("div",{onClick:()=>x(l===y?l:l+1),children:e.jsx(X,{faded:l===y,children:"→"})})]})]})}const Ge=ue(qe),Ke=m.div`
  background-color: ${({theme:r})=>r.bg2};
  padding: 6px 16px;
  border-radius: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
`,Ye=m.div``,Xe=m.div`
  width: 100%;
`,Qe=m.div`
  position: relative;
  margin-bottom: 1rem;
  border: 1px solid ${({theme:r})=>r.bg3};
  border-radius: 12px;
`,Ze=m.div`
  position: absolute;
  top: 38px;
  left: -1px;
  width: 100%;
  background-color: ${({theme:r})=>r.bg1};
  z-index: 999;
  border-bottom-right-radius: 10px;
  border-bottom-left-radius: 10px;
  padding-top: 4px;
  border: 1px solid ${({theme:r})=>r.bg3};
  border-top: none;
`,J=m(Ue)`
  width: 100%;
  padding: 12px 0;
  padding-left: 12px;

  :hover {
    cursor: pointer;
    background-color: ${({theme:r})=>r.bg2};
  }
`,Je=m.div`
  grid-template-columns: 1fr;
  grid-template-rows: max-content;
  gap: 6px;
  display: inline-grid;
  width: 100%;
  align-items: start;
`,et=m.div`
  background-color: ${({theme:r})=>r.bg2};
  color: ${({theme:r})=>r.text1};
  padding: 1rem;
  font-weight: 600;
  border-radius: 10px;
  margin-bottom: 1rem;
  width: calc(100% - 2rem);
`;function nt({account:r}){var c,E,A;const s=ve(r),a=Ee(r),l=((c=s==null?void 0:s.swaps)==null?void 0:c.length)+((E=s==null?void 0:s.burns)==null?void 0:E.length)+((A=s==null?void 0:s.mints)==null?void 0:A.length);let x=f.useMemo(()=>s!=null&&s.swaps?s==null?void 0:s.swaps.reduce((d,p)=>d+parseFloat(p.amountUSD),0):0,[s]);const[y,L]=f.useState(!1);f.useEffect(()=>{if(a)for(let d=0;d<a.length;d++)(K.includes(a[d].pair.token0.id)||K.includes(a[d].pair.token1.id))&&L(!0)},[a]);const g=a&&a.length===0,[o,v]=f.useState(!1),[n,h]=f.useState(),k=n?[n]:a,j=k==null?void 0:k.reduce(function(d,p){return d+p.fees.sum},0),F=f.useMemo(()=>k?k.reduce((d,p)=>{var D,z;return d+parseFloat(p==null?void 0:p.liquidityTokenBalance)/parseFloat((D=p==null?void 0:p.pair)==null?void 0:D.totalSupply)*((z=p==null?void 0:p.pair)==null?void 0:z.reserveUSD)},0):null,[k]);f.useEffect(()=>{window.scrollTo({behavior:"smooth",top:0})},[]);const t=W("(max-width: 600px)");return e.jsx(Se,{children:e.jsxs(Ce,{children:[e.jsxs(R,{children:[e.jsxs(i.body,{children:[e.jsx(Le,{to:"/analytics/accounts",children:"Accounts "}),"→"," ",e.jsxs(M,{lineHeight:"145.23%",href:"https://bscscan.com/address/"+r,target:"_blank",children:[" ",r==null?void 0:r.slice(0,42)," "]})]}),!t&&e.jsx(Ie,{small:!0})]}),e.jsx(Ye,{children:e.jsxs(R,{children:[e.jsxs("span",{children:[e.jsx(i.header,{fontSize:24,children:(r==null?void 0:r.slice(0,6))+"..."+(r==null?void 0:r.slice(38,42))}),e.jsx(M,{lineHeight:"145.23%",href:"https://bscscan.com/address/"+r,target:"_blank",children:e.jsx(i.main,{fontSize:18,children:"View on BscScan"})})]}),e.jsx(Ke,{children:e.jsx(_,{children:e.jsx(Te,{style:{opacity:.4}})})})]})}),e.jsxs(Xe,{children:[y&&e.jsx(et,{children:"Fees cannot currently be calculated for pairs that include AMPL."}),!g&&e.jsxs(Qe,{children:[e.jsxs(Ae,{width:"100%",onClick:()=>v(!o),open:o,children:[!n&&e.jsxs(C,{children:[e.jsx(_,{children:e.jsx(Y,{size:16})}),e.jsx(i.body,{ml:"10px",children:"All Positions"})]}),n&&e.jsxs(C,{children:[e.jsx($,{a0:n.pair.token0.id,a1:n.pair.token1.id,size:16}),e.jsxs(i.body,{ml:"16px",children:[n.pair.token0.symbol,"-",n.pair.token1.symbol," Position"]})]})]}),o&&e.jsx(Ze,{children:e.jsxs(w,{gap:"0px",children:[a==null?void 0:a.map((d,p)=>(d.pair.token1.symbol==="WBNB"&&(d.pair.token1.symbol="BNB"),d.pair.token0.symbol==="WBNB"&&(d.pair.token0.symbol="BNB"),d.pair.id!==(n==null?void 0:n.pair.id)&&e.jsxs(J,{onClick:()=>{h(d),v(!1)},children:[e.jsx($,{a0:d.pair.token0.id,a1:d.pair.token1.id,size:16}),e.jsxs(i.body,{ml:"16px",children:[d.pair.token0.symbol,"-",d.pair.token1.symbol," Position"]})]},p))),n&&e.jsx(J,{onClick:()=>{h(),v(!1)},children:e.jsxs(C,{children:[e.jsx(_,{children:e.jsx(Y,{size:16})}),e.jsx(i.body,{ml:"10px",children:"All Positions"})]})})]})})]}),!g&&e.jsx(N,{style:{height:"100%",marginBottom:"1rem"},children:e.jsxs(P,{gap:"20px",children:[e.jsxs(w,{gap:"10px",children:[e.jsxs(R,{children:[e.jsx(i.body,{children:"Liquidity (Including Fees)"}),e.jsx("div",{})]}),e.jsx(C,{align:"flex-end",children:e.jsx(i.header,{fontSize:"24px",lineHeight:1,children:F?b(F,!0):F===0?b(0,!0):"-"})})]}),e.jsxs(w,{gap:"10px",children:[e.jsxs(R,{children:[e.jsx(i.body,{children:"Fees Earned (Cumulative)"}),e.jsx("div",{})]}),e.jsx(C,{align:"flex-end",children:e.jsx(i.header,{fontSize:"24px",lineHeight:1,color:j&&"green",children:j?b(j,!0,!0):"-"})})]})]})}),!g&&e.jsx(Je,{children:e.jsx(N,{style:{gridColumn:"1"},children:n?e.jsx(_e,{account:r,position:n}):e.jsx(Ve,{account:r,position:n})})}),e.jsx(i.main,{fontSize:"1.125rem",style:{marginTop:"3rem"},children:"Positions"})," ",e.jsx(N,{style:{marginTop:"1.5rem"},children:e.jsx(Ge,{positions:a})}),e.jsx(i.main,{fontSize:"1.125rem",style:{marginTop:"3rem"},children:"Transactions"})," ",e.jsx(N,{style:{marginTop:"1.5rem"},children:e.jsx(Re,{transactions:s})}),e.jsx(i.main,{fontSize:"1.125rem",style:{marginTop:"3rem"},children:"Wallet Stats"})," ",e.jsx(N,{style:{marginTop:"1.5rem"},children:e.jsxs(P,{gap:"20px",children:[e.jsxs(w,{gap:"8px",children:[e.jsx(i.header,{fontSize:24,children:x?b(x,!0):"-"}),e.jsx(i.main,{children:"Total Value Swapped"})]}),e.jsxs(w,{gap:"8px",children:[e.jsx(i.header,{fontSize:24,children:x?b(x*.003,!0):"-"}),e.jsx(i.main,{children:"Total Fees Paid"})]}),e.jsxs(w,{gap:"8px",children:[e.jsx(i.header,{fontSize:24,children:l||"-"}),e.jsx(i.main,{children:"Total Transactions"})]})]})})]})]})})}export{nt as default};
