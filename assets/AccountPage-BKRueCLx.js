import{bX as ee,r as g,aw as e,q as p,bT as ue,aR as M,T as Ee,bP as pe,c1 as H}from"./index-bk8dhk9b.js";import{a7 as xe,t as f,r as te,g as F,o as W,T as n,O as A,s as ae,v as re,w as le,f as b,L as O,a8 as fe,a9 as ge,y as he,c as ye,aa as q,A as w,n as be,N,R as C,K as _,V as G,W as K,d as ke,u as we,ab as ve,ac as Se,ad as X,P as Te,C as Ce,J as Le,S as j,U as Ae,ae as Re,k as V,af as Ue}from"./index-Bo1BfDsb.js";import{D as ne,R as ie,A as Fe,X as se,Y as me,a as ce,b as Pe,L as We,C as De,c as ze,T as Ie}from"./rechartsCompat-JPVRH5B0.js";import{u as D,D as $,S as Ne}from"./index-BaexLsQ4.js";import"./index-DtDTv3r-.js";import"./chevron-right-tljy-rwj.js";import"./search-r6Xzvjsb.js";const Ve=p.div`
  height: 100%;
  max-height: 390px;

  @media screen and (max-width: 600px) {
    min-height: 200px;
  }
`,Me=({account:a})=>{const r=ee(),l=xe(a),[s,d]=g.useState(f.ALL_TIME);let y=te(s);const L=D("(max-width: 600px)"),h=D("(min-width: 1600px)"),c=[u=>u>y?u:y,"dataMax"],v=h?60/12:L?60/42:60/16,i=r.text1;return e.createElement(Ve,null,L?e.createElement(F,{mb:40},e.createElement("div",null),e.createElement(ne,{options:f,active:s,setActive:d})):e.createElement(F,{mb:40},e.createElement(W,{gap:"10px"},e.createElement(n.main,null,"Liquidity Value")),e.createElement(W,{justify:"flex-end",gap:"4px"},e.createElement(A,{active:s===f.MONTH,onClick:()=>d(f.MONTH)},"1M"),e.createElement(A,{active:s===f.WEEK,onClick:()=>d(f.WEEK)},"1W"),e.createElement(A,{active:s===f.ALL_TIME,onClick:()=>d(f.ALL_TIME),title:"Please zoom out (-) to see all historical chart data."},"All"))),l?e.createElement(ie,{aspect:v,style:{height:"inherit"}},e.createElement(Fe,{margin:{top:0,right:10,bottom:6,left:0},barCategoryGap:1,data:l},e.createElement("defs",null,e.createElement("linearGradient",{id:"colorUv",x1:"0",y1:"0",x2:"0",y2:"1"},e.createElement("stop",{offset:"5%",stopColor:r.primary1,stopOpacity:.28}),e.createElement("stop",{offset:"95%",stopColor:r.primary1,stopOpacity:0}))),e.createElement(se,{tickLine:!1,axisLine:!1,interval:"preserveEnd",tickMargin:16,minTickGap:0,tickFormatter:u=>ae(u),dataKey:"date",tick:{fill:i},type:"number",domain:c}),e.createElement(me,{type:"number",orientation:"right",tickFormatter:u=>"$"+re(u),axisLine:!1,tickLine:!1,interval:"preserveEnd",minTickGap:6,yAxisId:0,tick:{fill:i}}),e.createElement(ce,{cursor:!0,formatter:u=>b(u,!0),labelFormatter:u=>le(u),labelStyle:{paddingTop:4},contentStyle:{padding:"10px 14px",borderRadius:16,border:`1px solid ${r.bg3}`,backgroundColor:r.bg1,color:r.text1},wrapperStyle:{top:-70,left:-10}}),e.createElement(Pe,{key:"other",dataKey:"valueUSD",stackId:"2",strokeWidth:2,dot:!1,type:"monotone",name:"Liquidity",yAxisId:0,stroke:r.primary1,fill:"url(#colorUv)"}))):e.createElement(O,null))},Be=p.div`
  max-height: 420px;

  @media screen and (max-width: 600px) {
    min-height: 200px;
  }
`,_e=p.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  margin-bottom: 40px;
`,U={VALUE:"Value",FEES:"Fees"},je=({account:a,position:r})=>{const l=ee();let s=fe(r,a);const[d,y]=ge(),L=D("(max-width: 600px)"),h=he(r==null?void 0:r.pair.token0.id),[c,v]=g.useState(U.VALUE);let i=te(d);s=s==null?void 0:s.filter(x=>x.date>=i);const u=L?60/42:60/16,k=l.text1;return e.createElement(Be,null,L?e.createElement(F,{mb:40},e.createElement("div",null),e.createElement(ne,{options:f,active:d,setActive:y})):e.createElement(_e,null,e.createElement(W,{gap:"6px",style:{flexWrap:"nowrap"}},e.createElement(A,{active:c===U.VALUE,onClick:()=>v(U.VALUE)},"Liquidity"),e.createElement(A,{active:c===U.FEES,onClick:()=>v(U.FEES)},"Fees")),e.createElement(W,{justify:"flex-end",gap:"6px"},e.createElement(A,{active:d===f.WEEK,onClick:()=>y(f.WEEK)},"1W"),e.createElement(A,{active:d===f.MONTH,onClick:()=>y(f.MONTH)},"1M"),e.createElement(A,{active:d===f.ALL_TIME,onClick:()=>y(f.ALL_TIME),title:"Please zoom out (-) to see all historical chart data."},"All"))),e.createElement(ie,{aspect:u},s?e.createElement(We,{margin:{top:0,right:0,bottom:0,left:0},barCategoryGap:1,data:s},e.createElement("defs",null,e.createElement("linearGradient",{id:"colorUv",x1:"0",y1:"0",x2:"0",y2:"1"},e.createElement("stop",{offset:"5%",stopColor:h,stopOpacity:.35}),e.createElement("stop",{offset:"95%",stopColor:h,stopOpacity:0}))),e.createElement(De,{strokeDasharray:"3 3",stroke:l.bg3}),e.createElement(se,{tickLine:!1,axisLine:!1,interval:"preserveEnd",tickMargin:14,tickFormatter:x=>ae(x),dataKey:"date",tick:{fill:k},type:"number",domain:["dataMin","dataMax"]}),e.createElement(me,{type:"number",orientation:"right",tickFormatter:x=>"$"+re(x),axisLine:!1,tickLine:!1,interval:"preserveStartEnd",minTickGap:0,yAxisId:0,tick:{fill:k}}),e.createElement(ce,{cursor:!0,formatter:x=>b(x,!0),labelFormatter:x=>le(x),labelStyle:{paddingTop:4},contentStyle:{padding:"10px 14px",borderRadius:10,border:`1px solid ${l.bg3}`,backgroundColor:l.bg1,color:l.text1},wrapperStyle:{top:-70,left:-10}}),e.createElement(ze,{type:"monotone",dataKey:c===U.VALUE?"usdValue":"fees",stroke:h,yAxisId:0,name:c===U.VALUE?"Liquidity":"Fees Earned (Cumulative)"})):e.createElement(O,null)))};ke.extend(we);const $e=p.div`
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 2em;
  margin-bottom: 0.5em;
`,Y=p.div`
  color: ${({theme:a})=>a.primary1};
  opacity: ${a=>a.faded?.3:1};
  padding: 0 20px;
  user-select: none;
  :hover {
    cursor: pointer;
  }
`,Oe=p(pe)`
  -webkit-overflow-scrolling: touch;
`,J=p.div`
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
`,He=p.div``,Q=p(Ee)`
  color: ${({theme:a})=>a.text1};
  &:hover {
    cursor: pointer;
    opacity: 0.6;
  }

  text-align: end;
  user-select: none;
`,B=p(M)`
  align-items: center;
  text-align: center;
  color: ${({theme:a})=>a.text1};
  & > * {
    font-size: 1em;
  }

  @media screen and (max-width: 600px) {
    font-size: 13px;
  }
`,T={VALUE:"VALUE",cheeseswap_RETURN:"cheeseswap_RETURN"};function qe({positions:a}){const r=D("(max-width: 500px)"),l=D("(max-width: 740px)"),[s,d]=g.useState(1),[y,L]=g.useState(1),h=10,[c,v]=g.useState(!0),[i,u]=g.useState(T.VALUE);g.useEffect(()=>{L(1),d(1)},[a]),g.useEffect(()=>{if(a){let t=1;a.length%h===0&&(t=0),L(Math.floor(a.length/h)+t||1)}},[a]);const[k]=ye(),x=({position:t,index:o})=>{const S=t.liquidityTokenBalance/t.pair.totalSupply,R=S*t.pair.reserveUSD;return e.createElement(J,{style:{opacity:S>0?1:.6},focus:!0},!l&&e.createElement(B,{area:"number"},o),e.createElement(B,{area:"name",justifyContent:"flex-start",alignItems:"flex-start"},e.createElement(w,{gap:"8px",justify:"flex-start",align:"flex-start"},e.createElement($,{size:16,a0:t.pair.token0.id,a1:t.pair.token1.id,margin:!l})),e.createElement(w,{gap:"8px",justify:"flex-start",style:{marginLeft:"20px"}},e.createElement(be,{to:"/analytics/pair/"+t.pair.id},e.createElement(n.main,{style:{whiteSpace:"nowrap"},to:"/analytics/pair/"},e.createElement(N,{text:t.pair.token0.symbol+"-"+t.pair.token1.symbol,maxCharacters:l?10:18}))),e.createElement(C,{gap:"8px",justify:"flex-start"},e.createElement(_,{external:!0,href:G(t.pair.token0.id,t.pair.token1.id),style:{marginRight:".5rem"}},e.createElement(K,{style:{padding:"4px 6px",borderRadius:"4px"}},"Add")),S>0&&e.createElement(_,{external:!0,href:G(t.pair.token0.id,t.pair.token1.id,!0)},e.createElement(K,{style:{padding:"4px 6px",borderRadius:"4px"}},"Remove"))))),e.createElement(B,{area:"cheeseswap"},e.createElement(w,{gap:"12px",justify:"flex-end"},e.createElement(n.main,null,b(R,!0,!0)),e.createElement(w,{gap:"4px",justify:"flex-end"},e.createElement(C,null,e.createElement(n.small,{fontWeight:600},b(S*parseFloat(t.pair.reserve0))," "),e.createElement(N,{text:t.pair.token0.symbol,maxCharacters:l?10:18,margin:!0,fontSize:"11px"})),e.createElement(C,null,e.createElement(n.small,{fontWeight:600},b(S*parseFloat(t.pair.reserve1))," "),e.createElement(N,{text:t.pair.token1.symbol,maxCharacters:l?10:18,margin:!0,fontSize:"11px"}))))),!r&&e.createElement(B,{area:"return"},e.createElement(w,{gap:"12px",justify:"flex-end"},e.createElement(n.main,{color:"green"},e.createElement(C,null,b(t==null?void 0:t.fees.sum,!0,!0))),e.createElement(w,{gap:"4px",justify:"flex-end"},e.createElement(C,null,e.createElement(n.small,{fontWeight:600},parseFloat(t.pair.token0.derivedETH)?b((t==null?void 0:t.fees.sum)/(parseFloat(t.pair.token0.derivedETH)*k)/2,!1,!0):0," "),e.createElement(N,{text:t.pair.token0.symbol,maxCharacters:l?10:18,margin:!0,fontSize:"11px"})),e.createElement(C,null,e.createElement(n.small,{fontWeight:600},parseFloat(t.pair.token1.derivedETH)?b((t==null?void 0:t.fees.sum)/(parseFloat(t.pair.token1.derivedETH)*k)/2,!1,!0):0," "),e.createElement(N,{text:t.pair.token1.symbol,maxCharacters:l?10:18,margin:!0,fontSize:"11px"}))))))},P=a&&a.sort((t,o)=>{var S,R,m,E,z,I;if(i===T.PRINCIPAL)return((S=t==null?void 0:t.principal)==null?void 0:S.usd)>((R=o==null?void 0:o.principal)==null?void 0:R.usd)?c?-1:1:c?1:-1;if(i===T.HODL)return((m=t==null?void 0:t.hodl)==null?void 0:m.sum)>((E=o==null?void 0:o.hodl)==null?void 0:E.sum)?c?-1:1:c?1:-1;if(i===T.cheeseswap_RETURN)return((z=t==null?void 0:t.cheeseswap)==null?void 0:z.return)>((I=o==null?void 0:o.cheeseswap)==null?void 0:I.return)?c?-1:1:c?1:-1;if(i===T.VALUE){const oe=t.liquidityTokenBalance/t.pair.totalSupply*t.pair.reserveUSD,de=o.liquidityTokenBalance/o.pair.totalSupply*o.pair.reserveUSD;return oe>de?c?-1:1:c?1:-1}return 1}).slice(h*(s-1),s*h).map((t,o)=>e.createElement("div",{key:o},e.createElement(x,{key:o,index:(s-1)*10+o+1,position:t}),e.createElement(q,null)));return e.createElement(He,null,e.createElement(J,{center:!0,style:{height:"32px",padding:0}},!l&&e.createElement(M,{alignItems:"flex-start",justifyContent:"flexStart"},e.createElement(n.main,{area:"number"},"#")),e.createElement(M,{alignItems:"flex-start",justifyContent:"flex-start"},e.createElement(n.main,{area:"number"},"Name")),e.createElement(M,{alignItems:"center",justifyContent:"flexEnd"},e.createElement(Q,{area:"cheeseswap",onClick:t=>{u(T.VALUE),v(i!==T.VALUE?!0:!c)}},l?"Value":"Liquidity"," ",i===T.VALUE?c?"↓":"↑":"")),!r&&e.createElement(M,{alignItems:"center",justifyContent:"flexEnd"},e.createElement(Q,{area:"return",onClick:()=>{u(T.cheeseswap_RETURN),v(i!==T.cheeseswap_RETURN?!0:!c)}},l?"Fees":"Total Fees Earned"," ",i===T.cheeseswap_RETURN?c?"↓":"↑":""))),e.createElement(q,null),e.createElement(Oe,{p:0},P||e.createElement(O,null)),e.createElement($e,null,e.createElement("div",{onClick:()=>d(s===1?s:s-1)},e.createElement(Y,{faded:s===1},"←")),e.createElement(n.body,null,"Page "+s+" of "+y),e.createElement("div",{onClick:()=>d(s===y?s:s+1)},e.createElement(Y,{faded:s===y},"→"))))}const Ge=ue(qe),Ke=p.div`
  background-color: ${({theme:a})=>a.bg2};
  padding: 6px 16px;
  border-radius: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
`,Xe=p.div``,Ye=p.div`
  width: 100%;
`,Je=p.div`
  position: relative;
  margin-bottom: 1rem;
  border: 1px solid ${({theme:a})=>a.bg3};
  border-radius: 12px;
`,Qe=p.div`
  position: absolute;
  top: 38px;
  left: -1px;
  width: 100%;
  background-color: ${({theme:a})=>a.bg1};
  z-index: 999;
  border-bottom-right-radius: 10px;
  border-bottom-left-radius: 10px;
  padding-top: 4px;
  border: 1px solid ${({theme:a})=>a.bg3};
  border-top: none;
`,Z=p(Ue)`
  width: 100%;
  padding: 12px 0;
  padding-left: 12px;

  :hover {
    cursor: pointer;
    background-color: ${({theme:a})=>a.bg2};
  }
`,Ze=p.div`
  grid-template-columns: 1fr;
  grid-template-rows: max-content;
  gap: 6px;
  display: inline-grid;
  width: 100%;
  align-items: start;
`,et=p.div`
  background-color: ${({theme:a})=>a.bg2};
  color: ${({theme:a})=>a.text1};
  padding: 1rem;
  font-weight: 600;
  border-radius: 10px;
  margin-bottom: 1rem;
  width: calc(100% - 2rem);
`;function mt({account:a}){var o,S,R;const r=ve(a),l=Se(a),s=((o=r==null?void 0:r.swaps)==null?void 0:o.length)+((S=r==null?void 0:r.burns)==null?void 0:S.length)+((R=r==null?void 0:r.mints)==null?void 0:R.length);let d=g.useMemo(()=>r!=null&&r.swaps?r==null?void 0:r.swaps.reduce((m,E)=>m+parseFloat(E.amountUSD),0):0,[r]);const[y,L]=g.useState(!1);g.useEffect(()=>{if(l)for(let m=0;m<l.length;m++)(X.includes(l[m].pair.token0.id)||X.includes(l[m].pair.token1.id))&&L(!0)},[l]);const h=l&&l.length===0,[c,v]=g.useState(!1),[i,u]=g.useState(),k=i?[i]:l,x=k==null?void 0:k.reduce(function(m,E){return m+E.fees.sum},0),P=g.useMemo(()=>k?k.reduce((m,E)=>{var z,I;return m+parseFloat(E==null?void 0:E.liquidityTokenBalance)/parseFloat((z=E==null?void 0:E.pair)==null?void 0:z.totalSupply)*((I=E==null?void 0:E.pair)==null?void 0:I.reserveUSD)},0):null,[k]);g.useEffect(()=>{window.scrollTo({behavior:"smooth",top:0})},[]);const t=D("(max-width: 600px)");return e.createElement(Te,null,e.createElement(Ce,null,e.createElement(F,null,e.createElement(n.body,null,e.createElement(Le,{to:"/analytics/accounts"},"Accounts "),"→"," ",e.createElement(_,{lineHeight:"145.23%",href:"https://bscscan.com/address/"+a,target:"_blank"}," ",a==null?void 0:a.slice(0,42)," ")),!t&&e.createElement(Ne,{small:!0})),e.createElement(Xe,null,e.createElement(F,null,e.createElement("span",null,e.createElement(n.header,{fontSize:24},(a==null?void 0:a.slice(0,6))+"..."+(a==null?void 0:a.slice(38,42))),e.createElement(_,{lineHeight:"145.23%",href:"https://bscscan.com/address/"+a,target:"_blank"},e.createElement(n.main,{fontSize:18},"View on BscScan"))),e.createElement(Ke,null,e.createElement(j,null,e.createElement(Ae,{style:{opacity:.4}}))))),e.createElement(Ye,null,y&&e.createElement(et,null,"Fees cannot currently be calculated for pairs that include AMPL."),!h&&e.createElement(Je,null,e.createElement(Re,{width:"100%",onClick:()=>v(!c),open:c},!i&&e.createElement(C,null,e.createElement(j,null,e.createElement(H,{size:16})),e.createElement(n.body,{ml:"10px"},"All Positions")),i&&e.createElement(C,null,e.createElement($,{a0:i.pair.token0.id,a1:i.pair.token1.id,size:16}),e.createElement(n.body,{ml:"16px"},i.pair.token0.symbol,"-",i.pair.token1.symbol," Position"))),c&&e.createElement(Qe,null,e.createElement(w,{gap:"0px"},l==null?void 0:l.map((m,E)=>(m.pair.token1.symbol==="WBNB"&&(m.pair.token1.symbol="BNB"),m.pair.token0.symbol==="WBNB"&&(m.pair.token0.symbol="BNB"),m.pair.id!==(i==null?void 0:i.pair.id)&&e.createElement(Z,{onClick:()=>{u(m),v(!1)},key:E},e.createElement($,{a0:m.pair.token0.id,a1:m.pair.token1.id,size:16}),e.createElement(n.body,{ml:"16px"},m.pair.token0.symbol,"-",m.pair.token1.symbol," Position")))),i&&e.createElement(Z,{onClick:()=>{u(),v(!1)}},e.createElement(C,null,e.createElement(j,null,e.createElement(H,{size:16})),e.createElement(n.body,{ml:"10px"},"All Positions")))))),!h&&e.createElement(V,{style:{height:"100%",marginBottom:"1rem"}},e.createElement(W,{gap:"20px"},e.createElement(w,{gap:"10px"},e.createElement(F,null,e.createElement(n.body,null,"Liquidity (Including Fees)"),e.createElement("div",null)),e.createElement(C,{align:"flex-end"},e.createElement(n.header,{fontSize:"24px",lineHeight:1},P?b(P,!0):P===0?b(0,!0):"-"))),e.createElement(w,{gap:"10px"},e.createElement(F,null,e.createElement(n.body,null,"Fees Earned (Cumulative)"),e.createElement("div",null)),e.createElement(C,{align:"flex-end"},e.createElement(n.header,{fontSize:"24px",lineHeight:1,color:x&&"green"},x?b(x,!0,!0):"-"))))),!h&&e.createElement(Ze,null,e.createElement(V,{style:{gridColumn:"1"}},i?e.createElement(je,{account:a,position:i}):e.createElement(Me,{account:a,position:i}))),e.createElement(n.main,{fontSize:"1.125rem",style:{marginTop:"3rem"}},"Positions")," ",e.createElement(V,{style:{marginTop:"1.5rem"}},e.createElement(Ge,{positions:l})),e.createElement(n.main,{fontSize:"1.125rem",style:{marginTop:"3rem"}},"Transactions")," ",e.createElement(V,{style:{marginTop:"1.5rem"}},e.createElement(Ie,{transactions:r})),e.createElement(n.main,{fontSize:"1.125rem",style:{marginTop:"3rem"}},"Wallet Stats")," ",e.createElement(V,{style:{marginTop:"1.5rem"}},e.createElement(W,{gap:"20px"},e.createElement(w,{gap:"8px"},e.createElement(n.header,{fontSize:24},d?b(d,!0):"-"),e.createElement(n.main,null,"Total Value Swapped")),e.createElement(w,{gap:"8px"},e.createElement(n.header,{fontSize:24},d?b(d*.003,!0):"-"),e.createElement(n.main,null,"Total Fees Paid")),e.createElement(w,{gap:"8px"},e.createElement(n.header,{fontSize:24},s||"-"),e.createElement(n.main,null,"Total Transactions")))))))}export{mt as default};
