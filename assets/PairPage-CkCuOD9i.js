import{bU as Re,r as u,j as e,q as L,cr as Pe,cs as me}from"./index-BUdpTKNq.js";import{t as j,a2 as Le,a3 as We,a4 as $e,o as Ue,a5 as He,p as b,q as E,O as $,s as he,v as pe,x as je,f as h,y as Ie,L as ce,w as Ae,a6 as ze,B as De,G as ue,c as Fe,H as Be,a7 as Me,J as Oe,P as Ve,K as qe,M as Ne,a8 as Ke,T as r,N as Ye,A as N,R as f,W as ne,X as ge,Y as Ge,Q as le,Z as ye,_ as _e,$ as Qe,a0 as Xe,U as ee,j as S,V as B,a1 as se}from"./index-lvgYO0pS.js";import{R as ie,A as Je,X as fe,Y as be,T as Te,a as Ze,B as ke,c as es}from"./rechartsCompat-KifZEuZE.js";import{D as ve,T as ss}from"./index-DP4I4nSK.js";import{C as we,W as is,P as ts,a as oe}from"./index-ErnU2Bkm.js";import{u as M,S as rs,D as as}from"./index-DePmamJx.js";const Ce=L.div`
  height: 100%;
  max-height: 340px;

  @media screen and (max-width: 600px) {
    min-height: 200px;
  }
`,ns=L.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  margin-bottom: 40px;
`,m={VOLUME:"Volume",LIQUIDITY:"Liquidity",RATE0:"Rate 0",RATE1:"Rate 1"},ls=({address:a,color:d,base0:s,base1:i})=>{var O,V,p,F,Q,q,X,J,Z,w;const x=Re(),[l,C]=u.useState(m.LIQUIDITY),[g,o]=u.useState(j.MONTH),U=x.text1,c=u.useRef(),K=typeof window=="object",[H,Y]=u.useState((V=(O=c==null?void 0:c.current)==null?void 0:O.container)==null?void 0:V.clientWidth),[T,te]=u.useState((F=(p=c==null?void 0:c.current)==null?void 0:p.container)==null?void 0:F.clientHeight);u.useEffect(()=>{if(!K)return!1;function t(){var W,k,de,xe;Y(((k=(W=c==null?void 0:c.current)==null?void 0:W.container)==null?void 0:k.clientWidth)??H),te(((xe=(de=c==null?void 0:c.current)==null?void 0:de.container)==null?void 0:xe.clientHeight)??T)}return window.addEventListener("resize",t),()=>window.removeEventListener("resize",t)},[T,K,H]);const n=Le(a);let y=We(a);const I=$e(a,g),G=I&&I[0],A=I&&I[1],z=((Q=n==null?void 0:n.token0)==null?void 0:Q.symbol.length)>6?((q=n==null?void 0:n.token0)==null?void 0:q.symbol.slice(0,5))+"...":(X=n==null?void 0:n.token0)==null?void 0:X.symbol,R=((J=n==null?void 0:n.token1)==null?void 0:J.symbol.length)>6?((Z=n==null?void 0:n.token1)==null?void 0:Z.symbol.slice(0,5))+"...":(w=n==null?void 0:n.token1)==null?void 0:w.symbol,re=M("(max-width: 1600px)"),P=M("(max-width: 1080px)"),ae=M("(max-width: 600px)");let v=Ue(g);if(y=y==null?void 0:y.filter(t=>t.date>=v),y&&y.length===0)return e.jsxs(Ce,{children:[e.jsx(He,{height:"300px",children:"No historical data yet."})," "]});function _(t){if(l===m.RATE0)return h(t)+`<span style="font-size: 16px; margin-left: 4px;">${R}/${z}<span>`;if(l===m.RATE1)return h(t)+`<span style="font-size: 16px; margin-left: 4px;">${z}/${R}<span>`}const D=P?60/20:re?60/28:60/22;return e.jsxs(Ce,{children:[ae?e.jsxs(b,{mb:40,children:[e.jsx(ve,{options:m,active:l,setActive:C,color:d}),e.jsx(ve,{options:j,active:g,setActive:o,color:d})]}):e.jsxs(ns,{children:[e.jsxs(E,{gap:"4px",style:{flexWrap:"nowrap"},children:[e.jsx($,{active:l===m.LIQUIDITY,onClick:()=>{o(j.ALL_TIME),C(m.LIQUIDITY)},children:"Liquidity"}),e.jsx($,{active:l===m.VOLUME,onClick:()=>{o(j.ALL_TIME),C(m.VOLUME)},children:"Volume"}),e.jsx($,{active:l===m.RATE0,onClick:()=>{o(j.WEEK),C(m.RATE0)},children:n.token0?R+"/"+z:"-"}),e.jsx($,{active:l===m.RATE1,onClick:()=>{o(j.WEEK),C(m.RATE1)},children:n.token0?z+"/"+R:"-"})]}),e.jsxs(E,{justify:"flex-end",gap:"6px",children:[e.jsx($,{active:g===j.WEEK,onClick:()=>o(j.WEEK),children:"1W"}),e.jsx($,{active:g===j.MONTH,onClick:()=>o(j.MONTH),children:"1M"}),e.jsx($,{active:g===j.ALL_TIME,onClick:()=>o(j.ALL_TIME),title:"Please zoom out (-) to see all historical chart data.",children:"All"})]})]}),l===m.LIQUIDITY&&e.jsx(ie,{aspect:D,children:e.jsxs(Je,{margin:{top:0,right:10,bottom:6,left:0},barCategoryGap:1,data:y,children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:"colorUv",x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx("stop",{offset:"5%",stopColor:d,stopOpacity:.35}),e.jsx("stop",{offset:"95%",stopColor:d,stopOpacity:0})]})}),e.jsx(fe,{tickLine:!1,axisLine:!1,interval:"preserveEnd",tickMargin:14,minTickGap:80,tickFormatter:t=>he(t),dataKey:"date",tick:{fill:U},type:"number",domain:[t=>t>v?t:v,t=>{const W=t-v,k=Math.max(W*.02,g===j.MONTH?86400:0);return t+k}]}),e.jsx(be,{type:"number",orientation:"right",tickFormatter:t=>"$"+pe(t),axisLine:!1,tickLine:!1,interval:"preserveEnd",minTickGap:80,yAxisId:0,tickMargin:16,tick:{fill:U}}),e.jsx(Te,{cursor:!0,formatter:t=>h(t,!0),labelFormatter:t=>je(t),labelStyle:{paddingTop:4},contentStyle:{padding:"10px 14px",borderRadius:10,border:`1px solid ${x.bg3}`,backgroundColor:x.bg1,color:x.text1},wrapperStyle:{top:-70,left:-10}}),e.jsx(Ze,{strokeWidth:2,dot:!1,type:"monotone",name:" (USD)",dataKey:"reserveUSD",yAxisId:0,stroke:Ie(.12,d),fill:"url(#colorUv)"})]})}),l===m.RATE1&&(A?e.jsx(ie,{aspect:D,ref:c,children:e.jsx(we,{data:A,base:s,margin:!1,width:H,valueFormatter:_})}):e.jsx(ce,{})),l===m.RATE0&&(G?e.jsx(ie,{aspect:D,ref:c,children:e.jsx(we,{data:G,base:i,margin:!1,width:H,valueFormatter:_})}):e.jsx(ce,{})),l===m.VOLUME&&e.jsx(ie,{aspect:D,children:e.jsxs(ke,{margin:{top:0,right:0,bottom:6,left:P?0:10},barCategoryGap:1,data:y,children:[e.jsx(fe,{tickLine:!1,axisLine:!1,interval:"preserveEnd",minTickGap:80,tickMargin:14,tickFormatter:t=>he(t),dataKey:"date",tick:{fill:U},type:"number",domain:[t=>t>v?t:v,t=>t+(t-v)*.02]}),e.jsx(be,{type:"number",axisLine:!1,tickMargin:16,tickFormatter:t=>"$"+pe(t),tickLine:!1,interval:"preserveEnd",orientation:"right",minTickGap:80,yAxisId:0,tick:{fill:U}}),e.jsx(Te,{cursor:{fill:d,opacity:.1},formatter:t=>h(t,!0),labelFormatter:t=>je(t),labelStyle:{paddingTop:4},contentStyle:{padding:"10px 14px",borderRadius:10,border:`1px solid ${x.bg3}`,backgroundColor:x.bg1,color:x.text1},wrapperStyle:{top:-70,left:-10}}),e.jsx(es,{type:"monotone",name:"Volume",dataKey:"dailyVolumeUSD",fill:d,opacity:"0.4",yAxisId:0,stroke:d})]})})]})},os=L.div`
  width: 100%;
`,cs=L.div`
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: max-content;
  gap: 6px;
  display: inline-grid;
  width: 100%;
  align-items: start;
  @media screen and (max-width: 1024px) {
    grid-template-columns: 1fr;
    align-items: stretch;
    > * {
      grid-column: 1 / 4;
    }

    > * {
      &:first-child {
        width: 100%;
      }
    }
  }
`,ds=L.div`
  display: inline-grid;
  width: 100%;
  grid-template-columns: auto auto auto auto 1fr;
  column-gap: 60px;
  align-items: start;

  &:last-child {
    align-items: center;
    justify-items: end;
  }
  @media screen and (max-width: 1024px) {
    grid-template-columns: 1fr;
    align-items: stretch;
    > * {
      grid-column: 1 / 4;
      margin-bottom: 1rem;
    }

    &:last-child {
      align-items: start;
      justify-items: start;
    }
  }
`,Se=L(S)`
  width: fit-content;
  padding: 8px 12px;
  border-radius: 10px;

  :hover {
    cursor: pointer;
    background-color: ${({theme:a})=>a.bg2};
  }
`,Ee=L.span`
  :hover {
    cursor: pointer;
    opacity: 0.7;
  }
`,xs=L.div`
  opacity: ${({disabled:a})=>a&&"0.4"};
  pointer-events: ${({disabled:a})=>a&&"none"};
`;function ms({pairAddress:a,history:d}){const{token0:s,token1:i,reserve0:x,reserve1:l,reserveUSD:C,trackedReserveUSD:g,oneDayVolumeUSD:o,volumeChangeUSD:U,oneDayVolumeUntracked:c,volumeChangeUntracked:K,liquidityChangeUSD:H}=Le(a);u.useEffect(()=>{const t=Pe(window.location.pathname);if(!(s!=null&&s.symbol)||!(i!=null&&i.symbol)){me(t);return}const W=`${s.symbol}/${i.symbol}`;me({...t,title:`${W} Pair Analytics | CheeseSwap`,description:`Explore indexed liquidity, trading volume, estimated fees, and price history for the ${W} pair (${a}) on BNB Smart Chain.`})},[a,s==null?void 0:s.symbol,i==null?void 0:i.symbol]),u.useEffect(()=>{document.querySelector("body").scrollTo(0,0)},[]);const Y=ze(a),T=De(a),te=g?h(g,!0):C?h(C,!0):"-",n=ue(H),[y,I]=u.useState(!0);u.useEffect(()=>{I(!!g)},[g]);const G=o||o===0?h(o===0?c:o,!0):o===0?"$0":"-",[A,z]=u.useState(!1);u.useEffect(()=>{z(o===0)},[o]);const R=ue(A?K:U),re=o||o===0?A?h(c*.003,!0):h(o*.003,!0):"-",[P]=Fe(),ae=s!=null&&s.derivedETH&&P?h(parseFloat(s.derivedETH)*parseFloat(P),!0):"",v=i!=null&&i.derivedETH&&P?h(parseFloat(i.derivedETH)*parseFloat(P),!0):"",_=x&&l?h(l/x):"-",D=x&&l?h(x/l):"-",O=(s==null?void 0:s.symbol.length)>6?(s==null?void 0:s.symbol.slice(0,5))+"...":s==null?void 0:s.symbol,V=(i==null?void 0:i.symbol.length)>6?(i==null?void 0:i.symbol.slice(0,5))+"...":i==null?void 0:i.symbol,p=M("(max-width: 1080px)"),F=M("(max-width: 900px)"),Q=M("(max-width: 600px)"),[q,X]=Be(d.location.pathname);u.useEffect(()=>{window.scrollTo({behavior:"smooth",top:0})},[]);const[J,Z]=Me(),w=Oe();return e.jsxs(Ve,{children:[e.jsx(qe,{backgroundColor:Ne(.6,T)}),e.jsx("span",{}),e.jsx(is,{type:"pair",show:!q&&w&&!(w.includes(s==null?void 0:s.id)&&w.includes(i==null?void 0:i.id)),setShow:X,address:a}),e.jsxs(Ke,{children:[e.jsxs(b,{children:[e.jsxs(r.body,{children:[e.jsx(Ye,{to:"/analytics/pairs",children:"Pairs "}),"→ ",s==null?void 0:s.symbol,"-",i==null?void 0:i.symbol]}),!Q&&e.jsx(rs,{small:!0})]}),e.jsx(xs,{disabled:!q&&w&&!(w.includes(s==null?void 0:s.id)&&w.includes(i==null?void 0:i.id)),children:e.jsxs(os,{children:[e.jsx(N,{gap:"40px",style:{marginBottom:"1.5rem"},children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap",width:"100%"},children:[e.jsx(f,{style:{flexWrap:"wrap",minWidth:"100px"},children:e.jsxs(f,{children:[s&&i&&e.jsx(as,{a0:(s==null?void 0:s.id)||"",a1:(i==null?void 0:i.id)||"",size:32,margin:!0})," ",e.jsx(r.main,{fontSize:p?"1.5rem":"2rem",style:{margin:"0 1rem"},children:s&&i?e.jsxs(e.Fragment,{children:[e.jsx(Ee,{onClick:()=>d.push(`/analytics/token/${s==null?void 0:s.id}`),children:s.symbol}),e.jsx("span",{children:"-"}),e.jsx(Ee,{onClick:()=>d.push(`/analytics/token/${i==null?void 0:i.id}`),children:i.symbol})," ","Pair"]}):""})]})}),e.jsxs(f,{ml:F?"0":"2.5rem",mt:p&&"1rem",style:{flexDirection:p?"row-reverse":"initial"},children:[!J[a]&&!p?e.jsx(ne,{onClick:()=>Z(a,s.id,i.id,s.symbol,i.symbol),children:e.jsx(ge,{children:e.jsx(ts,{style:{marginRight:"0.5rem"}})})}):p?e.jsx(e.Fragment,{}):e.jsx(ge,{children:e.jsx(Ge,{style:{marginRight:"0.5rem",opacity:.4}})}),e.jsx(le,{external:!0,href:_e(s==null?void 0:s.id,i==null?void 0:i.id),children:e.jsx(ye,{color:T,children:"+ Add Liquidity"})}),e.jsx(le,{external:!0,href:Xe(s==null?void 0:s.id,i==null?void 0:i.id),children:e.jsx(Qe,{ml:!p&&".5rem",mr:p&&".5rem",color:T,children:"Trade"})})]})]})}),e.jsxs(E,{gap:"6px",style:{width:"fit-content",marginTop:F?"1rem":"0",marginBottom:F?"0":"2rem",flexWrap:"wrap"},children:[e.jsx(Se,{onClick:()=>d.push(`/analytics/token/${s==null?void 0:s.id}`),children:e.jsxs(f,{children:[e.jsx(ee,{address:s==null?void 0:s.id,size:"16px"}),e.jsx(r.main,{fontSize:"16px",lineHeight:1,fontWeight:700,ml:"4px",children:s&&i?`1 ${O} = ${_} ${V} ${parseFloat(s==null?void 0:s.derivedETH)?"("+ae+")":""}`:"-"})]})}),e.jsx(Se,{onClick:()=>d.push(`/analytics/token/${i==null?void 0:i.id}`),children:e.jsxs(f,{children:[e.jsx(ee,{address:i==null?void 0:i.id,size:"16px"}),e.jsx(r.main,{fontSize:"16px",lineHeight:1,fontWeight:700,ml:"4px",children:s&&i?`1 ${V} = ${D} ${O}  ${parseFloat(i==null?void 0:i.derivedETH)?"("+v+")":""}`:"-"})]})})]}),e.jsxs(e.Fragment,{children:[!p&&e.jsx(r.main,{fontSize:"1.125rem",children:"Pair Stats"}),e.jsxs(cs,{style:{marginTop:"1.5rem"},children:[e.jsx(S,{style:{height:"100%"},children:e.jsxs(N,{gap:"20px",children:[e.jsxs(b,{children:[e.jsxs(r.main,{children:["Total Liquidity ",y?"":"(Untracked)"]}),e.jsx("div",{})]}),e.jsxs(b,{align:"flex-end",children:[e.jsx(r.main,{fontSize:"1.5rem",lineHeight:1,fontWeight:700,children:te}),e.jsx(r.main,{children:n})]})]})}),e.jsx(S,{style:{height:"100%"},children:e.jsxs(N,{gap:"20px",children:[e.jsxs(b,{children:[e.jsxs(r.main,{children:["Volume (24hrs) ",A&&"(Untracked)"]}),e.jsx("div",{})]}),e.jsxs(b,{align:"flex-end",children:[e.jsx(r.main,{fontSize:"1.5rem",lineHeight:1,fontWeight:700,children:G}),e.jsx(r.main,{children:R})]})]})}),e.jsx(S,{style:{height:"100%"},children:e.jsxs(N,{gap:"20px",children:[e.jsxs(b,{children:[e.jsx(r.main,{children:"Fees (24hrs)"}),e.jsx("div",{})]}),e.jsxs(b,{align:"flex-end",children:[e.jsx(r.main,{fontSize:"1.5rem",lineHeight:1,fontWeight:700,children:re}),e.jsx(r.main,{children:R})]})]})}),e.jsx(S,{style:{height:"100%"},children:e.jsxs(N,{gap:"20px",children:[e.jsxs(b,{children:[e.jsx(r.main,{children:"Pooled Tokens"}),e.jsx("div",{})]}),e.jsx(ne,{onClick:()=>d.push(`/analytics/token/${s==null?void 0:s.id}`),fade:!0,children:e.jsxs(E,{gap:"4px",children:[e.jsx(ee,{address:s==null?void 0:s.id}),e.jsx(r.main,{fontSize:20,lineHeight:1,fontWeight:700,children:e.jsxs(f,{children:[x?h(x):""," ",e.jsx(B,{text:(s==null?void 0:s.symbol)??"",maxCharacters:8,margin:!0})]})})]})}),e.jsx(ne,{onClick:()=>d.push(`/analytics/token/${i==null?void 0:i.id}`),fade:!0,children:e.jsxs(E,{gap:"4px",children:[e.jsx(ee,{address:i==null?void 0:i.id}),e.jsx(r.main,{fontSize:20,lineHeight:1,fontWeight:700,children:e.jsxs(f,{children:[l?h(l):""," ",e.jsx(B,{text:(i==null?void 0:i.symbol)??"",maxCharacters:8,margin:!0})]})})]})})]})}),e.jsx(S,{style:{gridColumn:p?"1":"2/4",gridRow:p?"":"1/5"},children:e.jsx(ls,{address:a,color:T,base0:l/x,base1:x/l})})]}),e.jsx(r.main,{fontSize:"1.125rem",style:{marginTop:"3rem"},children:"Transactions"})," ",e.jsx(S,{style:{marginTop:"1.5rem"},children:Y?e.jsx(ss,{transactions:Y}):e.jsx(ce,{})}),e.jsxs(b,{style:{marginTop:"3rem"},children:[e.jsx(r.main,{fontSize:"1.125rem",children:"Pair Information"})," "]}),e.jsx(S,{rounded:!0,style:{marginTop:"1.5rem"},p:20,children:e.jsxs(ds,{children:[e.jsxs(se,{children:[e.jsx(r.main,{children:"Pair Name"}),e.jsx(r.main,{style:{marginTop:".5rem"},children:e.jsxs(f,{children:[e.jsx(B,{text:(s==null?void 0:s.symbol)??"",maxCharacters:8}),"-",e.jsx(B,{text:(i==null?void 0:i.symbol)??"",maxCharacters:8})]})})]}),e.jsxs(se,{children:[e.jsx(r.main,{children:"Pair Address"}),e.jsxs(E,{align:"flex-end",children:[e.jsx(r.main,{style:{marginTop:".5rem"},children:a.slice(0,6)+"..."+a.slice(38,42)}),e.jsx(oe,{toCopy:a})]})]}),e.jsxs(se,{children:[e.jsx(r.main,{children:e.jsxs(f,{children:[e.jsx(B,{text:(s==null?void 0:s.symbol)??"",maxCharacters:8})," ",e.jsx("span",{style:{marginLeft:"4px"},children:"Address"})]})}),e.jsxs(E,{align:"flex-end",children:[e.jsx(r.main,{style:{marginTop:".5rem"},children:s&&s.id.slice(0,6)+"..."+s.id.slice(38,42)}),e.jsx(oe,{toCopy:s==null?void 0:s.id})]})]}),e.jsxs(se,{children:[e.jsx(r.main,{children:e.jsxs(f,{children:[e.jsx(B,{text:(i==null?void 0:i.symbol)??"",maxCharacters:8})," ",e.jsx("span",{style:{marginLeft:"4px"},children:"Address"})]})}),e.jsxs(E,{align:"flex-end",children:[e.jsx(r.main,{style:{marginTop:".5rem"},fontSize:16,children:i&&i.id.slice(0,6)+"..."+i.id.slice(38,42)}),e.jsx(oe,{toCopy:i==null?void 0:i.id})]})]}),e.jsx(ye,{color:T,children:e.jsx(le,{color:T,external:!0,href:"https://bscscan.com/address/"+a,children:"View on BscScan ↗"})})]})})]})]})})]})]})}const fs=Ae(ms);export{fs as default};
