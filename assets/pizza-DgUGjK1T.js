import{a as bt,bn as Jt,a9 as te,a4 as ee,bo as ne,r as h,bp as ie,b4 as qt,j as e,z as yt,bq as j,L as ae,q as n,br as oe,bs as dt,bt as re,bu as S,bv as ut,bw as Rt,bx as Kt,by as se,bz as le,bf as pe}from"./index-C2u2TBhR.js";const ot=56,w="0xD3849bCefE2D032b7EA4e01aA18EA5D1797bdcc6",P=[{pid:1,pair:"0x8405Be915Af56589756A275d4894FA9f0Ff6CA0F",token:"PIZZA",quote:"BNB"},{pid:2,pair:"0x8cC2f287195F3a1c7736cFE6348DA80e390622f6",token:"PIZZA",quote:"BUSD"},{pid:3,pair:"0x1E90d3C88A3E830983b70E6EF9799Ff1c0deCE62",token:"PIZZA",quote:"CHS"},{pid:4,pair:"0x51A162dd678d75C269Ef6680193C019e0B4Bda7E",token:"CHS",quote:"BNB"},{pid:6,pair:"0xcfD63197d764cd70d07bB607e6367Ae0E869BaDD",token:"USDT",quote:"BNB"},{pid:10,pair:"0x2113bA4000d8a0B201C3e916E63Fe0DCDfBe476a",token:"KP3RB",quote:"BNB"},{pid:11,pair:"0x31295b81D5c9388fb3AfDd22bCA517AAF52840f8",token:"PIZZA",quote:"USDT"},{pid:13,pair:"0x36DCBA6A7b5769Acf74cEA7f58564EF1B44362C1",token:"PIZZA",quote:"USDC"},{pid:14,pair:"0xC928dd5D540971e322372EB13bb9003759862faE",token:"PIZZA",quote:"DAI"},{pid:18,pair:"0x46f68394943aA90C071a866b8250aa0b370d0659",token:"CAKE",quote:"PIZZA"},{pid:19,pair:"0xB91E194847576f84605B0d94Aa4E863558D86C84",token:"cPIZZA",quote:"BNB"},{pid:20,pair:"0x22Ba59adBd3FB5BA9E59CC8193878620bC63cCA4",token:"ETH",quote:"PIZZA"}],gt={PIZZA:"0x2cc26dd730F548dc4ac291ae7D84a0C96980d2cB",CHS:"0xaDD8A06fd58761A5047426e160B2B88AD3B9D464",USDT:"0x55d398326f99059fF775485246999027B3197955",KP3RB:"0x5EA29eEe799aA7cC379FdE5cf370BC24f2Ea7c81",CAKE:"0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82",cPIZZA:"0xda3684575afa20309938434F3d40799B12868057",ETH:"0x2170Ed0880ac9A755fd29B2688956BD959F933F8"},st={BNB:"0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c",BUSD:"0xe9e7CEA3DedcA5984780Bafc599bD69ADd087D56",CHS:"0xaDD8A06fd58761A5047426e160B2B88AD3B9D464",USDT:"0x55d398326f99059fF775485246999027B3197955",USDC:"0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d",DAI:"0x1AF3F329e8BE154074D8769D1FFa4eE058B1DBc3",PIZZA:"0x2cc26dd730F548dc4ac291ae7D84a0C96980d2cB"},rt=[{inputs:[{internalType:"contract PizzaToken",name:"_pizza",type:"address"},{internalType:"contract PastaBar",name:"_pasta",type:"address"},{internalType:"address",name:"_devaddr",type:"address"},{internalType:"uint256",name:"_pizzaPerBlock",type:"uint256"},{internalType:"uint256",name:"_startBlock",type:"uint256"}],stateMutability:"nonpayable",type:"constructor"},{anonymous:!1,inputs:[{indexed:!0,internalType:"address",name:"user",type:"address"},{indexed:!0,internalType:"uint256",name:"pid",type:"uint256"},{indexed:!1,internalType:"uint256",name:"amount",type:"uint256"}],name:"Deposit",type:"event"},{anonymous:!1,inputs:[{indexed:!0,internalType:"address",name:"user",type:"address"},{indexed:!0,internalType:"uint256",name:"pid",type:"uint256"},{indexed:!1,internalType:"uint256",name:"amount",type:"uint256"}],name:"EmergencyWithdraw",type:"event"},{anonymous:!1,inputs:[{indexed:!0,internalType:"address",name:"previousOwner",type:"address"},{indexed:!0,internalType:"address",name:"newOwner",type:"address"}],name:"OwnershipTransferred",type:"event"},{anonymous:!1,inputs:[{indexed:!0,internalType:"address",name:"user",type:"address"},{indexed:!0,internalType:"uint256",name:"pid",type:"uint256"},{indexed:!1,internalType:"uint256",name:"amount",type:"uint256"}],name:"Withdraw",type:"event"},{inputs:[],name:"BONUS_MULTIPLIER",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"uint256",name:"_allocPoint",type:"uint256"},{internalType:"contract IBEP20",name:"_lpToken",type:"address"},{internalType:"bool",name:"_withUpdate",type:"bool"}],name:"add",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"_pid",type:"uint256"},{internalType:"uint256",name:"_amount",type:"uint256"}],name:"deposit",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"address",name:"_devaddr",type:"address"}],name:"dev",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[],name:"devaddr",outputs:[{internalType:"address",name:"",type:"address"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"uint256",name:"_pid",type:"uint256"}],name:"emergencyWithdraw",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"_amount",type:"uint256"}],name:"enterStaking",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"_from",type:"uint256"},{internalType:"uint256",name:"_to",type:"uint256"}],name:"getMultiplier",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"uint256",name:"_amount",type:"uint256"}],name:"leaveStaking",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[],name:"massUpdatePools",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"_pid",type:"uint256"}],name:"migrate",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[],name:"migrator",outputs:[{internalType:"contract IMigratorChef",name:"",type:"address"}],stateMutability:"view",type:"function"},{inputs:[],name:"owner",outputs:[{internalType:"address",name:"",type:"address"}],stateMutability:"view",type:"function"},{inputs:[],name:"pasta",outputs:[{internalType:"contract PastaBar",name:"",type:"address"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"uint256",name:"_pid",type:"uint256"},{internalType:"address",name:"_user",type:"address"}],name:"pendingPizza",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[],name:"pizza",outputs:[{internalType:"contract PizzaToken",name:"",type:"address"}],stateMutability:"view",type:"function"},{inputs:[],name:"pizzaPerBlock",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"uint256",name:"",type:"uint256"}],name:"poolInfo",outputs:[{internalType:"contract IBEP20",name:"lpToken",type:"address"},{internalType:"uint256",name:"allocPoint",type:"uint256"},{internalType:"uint256",name:"lastRewardBlock",type:"uint256"},{internalType:"uint256",name:"accPizzaPerShare",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[],name:"poolLength",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[],name:"renounceOwnership",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"_pid",type:"uint256"},{internalType:"uint256",name:"_allocPoint",type:"uint256"},{internalType:"bool",name:"_withUpdate",type:"bool"}],name:"set",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"contract IMigratorChef",name:"_migrator",type:"address"}],name:"setMigrator",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[],name:"startBlock",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[],name:"totalAllocPoint",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"address",name:"newOwner",type:"address"}],name:"transferOwnership",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"multiplierNumber",type:"uint256"}],name:"updateMultiplier",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"_pid",type:"uint256"}],name:"updatePool",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"",type:"uint256"},{internalType:"address",name:"",type:"address"}],name:"userInfo",outputs:[{internalType:"uint256",name:"amount",type:"uint256"},{internalType:"uint256",name:"rewardDebt",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"uint256",name:"_pid",type:"uint256"},{internalType:"uint256",name:"_amount",type:"uint256"}],name:"withdraw",outputs:[],stateMutability:"nonpayable",type:"function"}],ce=n.article`
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 22px;
  border: 1px solid ${({theme:t})=>t.colors.bg3};
  border-radius: 20px;
  background: ${({theme:t})=>t.colors.bg1};
  box-shadow: 0 12px 30px ${({theme:t})=>t.colors.shadow1};
  transition: border-color 160ms ease, transform 160ms ease;

  &:hover {
    border-color: ${({theme:t})=>t.colors.primary1};
    transform: translateY(-2px);
  }
`,de=n.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
`,ue=n.div`
  display: flex;
  flex: 0 0 52px;
  align-items: center;

  > div + div {
    margin-left: -13px;
    outline: 3px solid ${({theme:t})=>t.colors.bg1};
    border-radius: 50%;
  }
`,me=n.div`
  min-width: 0;

  strong {
    display: block;
    overflow: hidden;
    font-size: 1.05rem;
    font-weight: 800;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  span {
    display: block;
    margin-top: 4px;
    color: ${({theme:t})=>t.colors.text3};
    font-size: 0.75rem;
  }
`,xe=n.span`
  margin-left: auto;
  padding: 6px 9px;
  border-radius: 999px;
  background: ${({theme:t})=>t.colors.primary6};
  color: ${({theme:t})=>t.colors.primaryText1};
  font-size: 0.67rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`,ye=n.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 22px;
`,Lt=n.div`
  padding: 13px 14px;
  border-radius: 13px;
  background: ${({theme:t})=>t.colors.bg2};

  span {
    display: block;
    margin-bottom: 7px;
    color: ${({theme:t})=>t.colors.text3};
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  strong {
    display: block;
    overflow: hidden;
    font-size: 1rem;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,Nt=n.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 16px;
  padding: 0 2px;
  color: ${({theme:t})=>t.colors.text2};
  font-size: 0.82rem;

  strong {
    color: ${({theme:t})=>t.colors.text1};
    font-variant-numeric: tabular-nums;
  }
`,ge=n.label`
  display: block;
  margin-top: 18px;
  color: ${({theme:t})=>t.colors.text2};
  font-size: 0.75rem;
  font-weight: 700;
`,be=n.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 7px;
  padding: 6px 8px 6px 13px;
  border: 1px solid ${({theme:t})=>t.colors.bg3};
  border-radius: 12px;
  background: ${({theme:t})=>t.colors.bg2};

  input {
    width: 100%;
    min-width: 0;
    border: 0;
    outline: 0;
    background: transparent;
    color: ${({theme:t})=>t.colors.text1};
    font-size: 0.95rem;
    font-variant-numeric: tabular-nums;
  }

  button {
    padding: 6px 8px;
    border: 0;
    border-radius: 8px;
    background: ${({theme:t})=>t.colors.primary6};
    color: ${({theme:t})=>t.colors.primaryText1};
    cursor: pointer;
    font-size: 0.67rem;
    font-weight: 800;
  }
`,fe=n.div`
  margin-top: 6px;
  color: ${({theme:t})=>t.colors.text3};
  font-size: 0.72rem;
  text-align: right;
`,he=n.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px;
  margin-top: 16px;
`,E=n.button`
  min-height: 42px;
  padding: 0 12px;
  border: 1px solid ${({$primary:t,theme:i})=>t?i.colors.primary1:i.colors.bg3};
  border-radius: 11px;
  background: ${({$primary:t,theme:i})=>t?i.colors.primary1:i.colors.bg2};
  color: ${({$primary:t,theme:i})=>t?i.colors.white:i.colors.text1};
  cursor: pointer;
  font-size: 0.81rem;
  font-weight: 800;
  grid-column: ${({$primary:t})=>t?"1 / -1":"auto"};
  opacity: ${({disabled:t})=>t?.55:1};

  &:hover:not(:disabled) {
    filter: brightness(1.05);
  }

  &:disabled {
    cursor: not-allowed;
  }
`,we=n.div`
  display: flex;
  justify-content: space-between;
  margin-top: 18px;
  font-size: 0.75rem;

  a {
    color: ${({theme:t})=>t.colors.primaryText1};
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }
`,ve=n.p`
  margin: 12px 0 0;
  color: ${({theme:t})=>t.colors.red1};
  font-size: 0.75rem;
  line-height: 1.4;
  overflow-wrap: anywhere;
`,mt=t=>Number(j(t,18)).toLocaleString("en-US",{maximumFractionDigits:4}),Ae=t=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",notation:"compact",maximumFractionDigits:2}).format(t);function Be({farm:t}){const{account:i}=bt(),{chainId:z,isWrongNetwork:a,signer:p,switchNetwork:l}=Jt(),A=te(),B=ee(),m=ne(t.pair),[g,u]=h.useState(""),[o,T]=h.useState(null),[$,b]=h.useState(null),c=h.useMemo(()=>{try{return g?ie(g,18):0n}catch{return 0n}},[g]),Z=h.useMemo(()=>new qt(ot,gt[t.token],18,t.token),[t.token]),_=h.useMemo(()=>new qt(ot,st[t.quote],18,t.quote),[t.quote]),k=c>0n&&c<=t.walletBalance,U=c>0n&&t.allowance<c,I=z===ot&&!a,x=async(s,lt)=>{b(null),T(s);try{const F=await lt();A(F,{summary:s}),u("")}catch(F){b(F instanceof Error?F.message:"Transaction failed. Check your wallet for details.")}finally{T(null)}},V=()=>{if(!(!m||!k))return x(`Approve ${t.token}/${t.quote} LP`,async()=>await m.approve(w,oe))},Y=()=>{if(!(!p||!k))return x(`Stake ${t.token}/${t.quote} LP`,async()=>new dt(w,rt,p).deposit(t.pid,c))},C=()=>{if(!(!p||c<=0n||c>t.stakedBalance))return x(`Withdraw ${t.token}/${t.quote} LP`,async()=>new dt(w,rt,p).withdraw(t.pid,c))},Q=()=>{if(!(!p||t.pendingRewards===0n))return x(`Harvest ${t.token}/${t.quote} farm`,async()=>new dt(w,rt,p).deposit(t.pid,0n))},q=async()=>{b(null),T("Switch network");try{await l()}catch(s){b(s instanceof Error?s.message:"Unable to switch network.")}finally{T(null)}};return e.jsxs(ce,{children:[e.jsxs(de,{children:[e.jsxs(ue,{children:[e.jsx("div",{children:e.jsx(yt,{currency:Z,size:"34px"})}),e.jsx("div",{children:e.jsx(yt,{currency:_,size:"34px"})})]}),e.jsxs(me,{children:[e.jsxs("strong",{children:[t.token," / ",t.quote]}),e.jsx("span",{children:"Liquidity provider farm"})]}),e.jsx(xe,{children:"Live"})]}),e.jsxs(ye,{children:[e.jsxs(Lt,{children:[e.jsx("span",{children:"APR"}),e.jsxs("strong",{children:[t.apr.toLocaleString("en-US",{maximumFractionDigits:2}),"%"]})]}),e.jsxs(Lt,{children:[e.jsx("span",{children:"Farm TVL"}),e.jsx("strong",{children:Ae(t.tvlUsd)})]})]}),e.jsxs(Nt,{children:[e.jsx("span",{children:"Your staked LP"}),e.jsx("strong",{children:mt(t.stakedBalance)})]}),e.jsxs(Nt,{children:[e.jsx("span",{children:"Pending PIZZA"}),e.jsx("strong",{children:mt(t.pendingRewards)})]}),i&&I&&e.jsxs(e.Fragment,{children:[e.jsx(ge,{htmlFor:`farm-amount-${t.pid}`,children:"LP amount"}),e.jsxs(be,{children:[e.jsx("input",{id:`farm-amount-${t.pid}`,inputMode:"decimal",onChange:s=>u(s.target.value),placeholder:"0.0",value:g}),e.jsx("button",{type:"button",onClick:()=>u(j(t.walletBalance,18)),children:"MAX"})]}),e.jsxs(fe,{children:["Available: ",mt(t.walletBalance)," LP"]})]}),i?I?e.jsxs(he,{children:[U?e.jsx(E,{$primary:!0,disabled:!k||o!==null,onClick:V,children:o??"Approve LP token"}):e.jsx(E,{$primary:!0,disabled:!k||o!==null,onClick:Y,children:o??"Stake LP"}),e.jsx(E,{disabled:c<=0n||c>t.stakedBalance||o!==null,onClick:C,children:"Unstake"}),e.jsx(E,{disabled:t.pendingRewards===0n||o!==null,onClick:Q,children:"Harvest PIZZA"})]}):e.jsx(E,{$primary:!0,disabled:o!==null,onClick:q,children:o==="Switch network"?"Switching…":"Switch to BNB Chain"}):e.jsx(E,{$primary:!0,onClick:B,children:"Connect wallet"}),$&&e.jsx(ve,{role:"alert",children:$}),e.jsxs(we,{children:[e.jsx(ae,{to:`/add/${st[t.quote]}/${gt[t.token]}`,children:"Add liquidity"}),e.jsx("a",{href:`https://bscscan.com/address/${t.pair}`,target:"_blank",rel:"noreferrer",children:"View LP"})]})]})}const Ot=new Kt(se),K=new Kt(le),Te=rt,M=P.map(({pair:t})=>t),ke=P.map(({pid:t})=>[t]),Pe=new Set(["BUSD","USDT","USDC","DAI"]),ze=10512e3;function Ce(){var ht,wt,vt;const{account:t,chainId:i,library:z}=bt(),a=i===ot,p=h.useMemo(()=>!a||!z?null:re(w,Te,z),[a,z]),l=S(a?M:[],Ot,"getReserves"),A=S(a?M:[],Ot,"token0"),B=S(a?M:[],K,"totalSupply"),m=S(a?M:[],K,"balanceOf",[w]),g=S(a&&t?M:[],K,"balanceOf",[t??w]),u=S(a&&t?[gt.PIZZA]:[],K,"balanceOf",[t??w]),o=S(a&&t?M:[],K,"allowance",[t??w,w]),T=ut(p,"poolInfo",a?ke:[]),$=ut(p,"userInfo",a&&t?P.map(({pid:r})=>[r,t]):[]),b=ut(p,"pendingPizza",a&&t?P.map(({pid:r})=>[r,t]):[]),c=Rt(p,"totalAllocPoint"),Z=Rt(p,"pizzaPerBlock"),_=r=>{var O,W,H;const d=P.findIndex(J=>J.pid===r),f=(O=l[d])==null?void 0:O.result,v=(H=(W=A[d])==null?void 0:W.result)==null?void 0:H[0];if(d<0||!f||!v)return;const R=st[P[d].quote].toLowerCase(),G=BigInt(v.toLowerCase()===R?f[0]:f[1]),X=BigInt(v.toLowerCase()===R?f[1]:f[0]),L=Number(j(G,18)),N=Number(j(X,18));if(!(L<=0||N<=0))return{quoteAmount:L,baseAmount:N}},k=_(1),U=_(6),I=_(4),x=U?U.baseAmount/U.quoteAmount:void 0,V=k?k.quoteAmount/k.baseAmount:void 0,Y=I?I.quoteAmount/I.baseAmount:void 0,C=x!==void 0&&V!==void 0?x*V:void 0,Q=x!==void 0&&Y!==void 0?x*Y:void 0,q=[...l,...A,...B,...m,...T,...t?[...g,...o,...$,...b]:[],...a?[c,Z]:[]].some(r=>r.loading),s=h.useMemo(()=>{var R,G,X,L,N,O,W,H,J,At,Bt,Tt,kt,Pt,zt,Ct,St,jt,$t;if(!a||q||!C||!x)return;const r=BigInt(((G=(R=c.result)==null?void 0:R[0])==null?void 0:G.toString())??"0"),d=(X=Z.result)==null?void 0:X[0];if(r===0n||d===void 0)return;const f=Number(j(d,18)),v=[];for(let y=0;y<P.length;y+=1){const It=(L=T[y])==null?void 0:L.result;if(!It)return;const Ft=BigInt(It[1].toString());if(Ft===0n)continue;const pt=(N=l[y])==null?void 0:N.result,Dt=(W=(O=A[y])==null?void 0:O.result)==null?void 0:W[0],Et=(J=(H=B[y])==null?void 0:H.result)==null?void 0:J[0],Mt=(Bt=(At=m[y])==null?void 0:At.result)==null?void 0:Bt[0];if(!pt||!Dt||!Et||!Mt)return;const D=P[y],Vt=st[D.quote].toLowerCase(),Yt=BigInt(Dt.toLowerCase()===Vt?pt[0]:pt[1]),Zt=BigInt(Et),Qt=BigInt(Mt);if(Zt===0n)continue;const _t=Number(j(Yt*Qt/Zt,18)),Ut=Pe.has(D.quote)?1:D.quote==="BNB"?x:D.quote==="PIZZA"?C:D.quote==="CHS"?Q:void 0;if(Ut===void 0||!Number.isFinite(_t))return;const ct=_t*2*Ut,Gt=f*Number(Ft)*ze*C/Number(r),Xt=ct>0?Gt/ct*100:0,tt=t?(kt=(Tt=$[y])==null?void 0:Tt.result)==null?void 0:kt[0]:void 0,et=t?(zt=(Pt=b[y])==null?void 0:Pt.result)==null?void 0:zt[0]:void 0,nt=t?(St=(Ct=g[y])==null?void 0:Ct.result)==null?void 0:St[0]:void 0,it=t?($t=(jt=o[y])==null?void 0:jt.result)==null?void 0:$t[0]:void 0;if(t&&(tt===void 0||et===void 0||nt===void 0||it===void 0))return;v.push({...D,tvlUsd:ct,apr:Xt,stakedBalance:BigInt((tt==null?void 0:tt.toString())??"0"),pendingRewards:BigInt((et==null?void 0:et.toString())??"0"),walletBalance:BigInt((nt==null?void 0:nt.toString())??"0"),allowance:BigInt((it==null?void 0:it.toString())??"0")})}return v},[t,o,x,Q,m,q,a,b,C,T,l,B,Z.result,A,c.result,$,g]),lt=s==null?void 0:s.reduce((r,d)=>r+d.tvlUsd,0),F=a&&t&&b.every(r=>{var d;return!r.loading&&((d=r.result)==null?void 0:d[0])!==void 0})?b.reduce((r,d)=>{var f,v;return r+BigInt(((v=(f=d.result)==null?void 0:f[0])==null?void 0:v.toString())??"0")},0n):void 0,ft=a&&t&&!((ht=u[0])!=null&&ht.loading)?(vt=(wt=u[0])==null?void 0:wt.result)==null?void 0:vt[0]:void 0;return{pizzaUsdPrice:C,farmTvlUsd:lt,pizzaToCollect:F,pizzaWalletBalance:ft===void 0?void 0:BigInt(ft.toString()),farms:s,isBsc:a,farmDataLoading:q}}const Se=n.main`
  width: min(1120px, 100%);
  margin: 0 auto;
  padding: 20px 16px 48px;
  color: ${({theme:t})=>t.colors.text1};
`,je=n.section`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) repeat(4, minmax(110px, 0.66fr));
  align-items: center;
  gap: 14px;
  overflow: hidden;
  padding: clamp(22px, 4vw, 38px);
  border: 1px solid ${({theme:t})=>t.colors.bg3};
  border-radius: 24px;
  background:
    radial-gradient(ellipse at 10% 0%, ${({theme:t})=>t.colors.primary6}, transparent 48%),
    ${({theme:t})=>t.colors.bg1};
  box-shadow: 0 16px 44px ${({theme:t})=>t.colors.shadow1};

  ${({theme:t})=>t.mediaWidth.upToMedium`
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px;
  `}

  ${({theme:t})=>t.mediaWidth.upToSmall`
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: 22px 18px;
  `}
`,$e=n.div`
  display: flex;
  align-items: center;
  gap: 18px;
  min-width: 0;

  ${({theme:t})=>t.mediaWidth.upToMedium`
    grid-column: span 2;
  `}

  ${({theme:t})=>t.mediaWidth.upToSmall`
    grid-column: 1 / -1;
    padding-bottom: 4px;
  `}
`,Ie=n.div`
  display: grid;
  place-items: center;
  flex: 0 0 72px;
  width: 72px;
  height: 72px;
  border: 1px solid ${({theme:t})=>t.colors.bg3};
  border-radius: 20px;
  background: ${({theme:t})=>t.colors.bg2};
  box-shadow: inset 0 1px 0 ${({theme:t})=>t.colors.bg1};

  ${({theme:t})=>t.mediaWidth.upToSmall`
    flex-basis: 60px;
    width: 60px;
    height: 60px;
    border-radius: 17px;
  `}
`,Fe=n.div`
  min-width: 0;

  h1 {
    margin: 0;
    font-size: clamp(1.55rem, 3.4vw, 2.15rem);
    font-weight: 800;
    line-height: 1.12;
    letter-spacing: -0.04em;
  }

  p {
    margin: 8px 0 0;
    color: ${({theme:t})=>t.colors.text2};
    font-size: 0.92rem;
    line-height: 1.5;
  }
`,De=n.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 9px;
  color: ${({theme:t})=>t.colors.primaryText1};
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.11em;
  text-transform: uppercase;

  &::before {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({theme:t})=>t.colors.primary1};
    content: '';
    box-shadow: 0 0 0 4px ${({theme:t})=>t.colors.primary6};
  }
`,at=n.div`
  min-width: 0;
  padding: 16px 12px;
  border: 1px solid ${({theme:t})=>t.colors.bg3};
  border-radius: 16px;
  background: ${({theme:t})=>t.colors.bg1};

  span {
    display: block;
    margin-bottom: 8px;
    color: ${({theme:t})=>t.colors.text3};
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 0.07em;
    text-transform: uppercase;
  }

  strong {
    display: block;
    overflow: hidden;
    color: ${({theme:t})=>t.colors.text1};
    font-size: clamp(0.78rem, 1.3vw, 0.98rem);
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  ${({theme:t})=>t.mediaWidth.upToSmall`
    padding: 14px 12px;
  `}
`,Ee=n.p`
  margin: 16px 4px 0;
  color: ${({theme:t})=>t.colors.text3};
  font-size: 0.78rem;
  line-height: 1.5;
`,Me=n.section`
  margin-top: 40px;
`,Ze=n.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  margin: 0 2px 18px;

  h2 {
    margin: 0;
    font-size: clamp(1.3rem, 3vw, 1.65rem);
    font-weight: 800;
    letter-spacing: -0.035em;
  }

  p {
    margin: 5px 0 0;
    color: ${({theme:t})=>t.colors.text3};
    font-size: 0.82rem;
  }

  span {
    flex: 0 0 auto;
    padding: 6px 10px;
    border-radius: 999px;
    background: ${({theme:t})=>t.colors.bg2};
    color: ${({theme:t})=>t.colors.text2};
    font-size: 0.72rem;
    font-weight: 800;
  }
`,_e=n.span`
  flex: 0 0 auto;
  padding: 6px 10px;
  border-radius: 999px;
  background: ${({theme:t})=>t.colors.bg2};
  color: ${({theme:t})=>t.colors.text2};
  font-size: 0.72rem;
  font-weight: 800;
`,Ue=n.div`
  display: flex;
  gap: 6px;
  margin: 0 2px 16px;
`,Wt=n.button`
  padding: 8px 13px;
  border: 1px solid ${({$active:t,theme:i})=>t?i.colors.primary1:i.colors.bg3};
  border-radius: 999px;
  background: ${({$active:t,theme:i})=>t?i.colors.primary6:i.colors.bg1};
  color: ${({$active:t,theme:i})=>t?i.colors.primaryText1:i.colors.text2};
  cursor: pointer;
  font-size: 0.76rem;
  font-weight: 800;
`,qe=n.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  align-items: stretch;
  gap: 16px;
`,xt=n.div`
  padding: 30px 22px;
  border: 1px solid ${({theme:t})=>t.colors.bg3};
  border-radius: 18px;
  background: ${({theme:t})=>t.colors.bg1};
  color: ${({theme:t})=>t.colors.text2};
  font-size: 0.9rem;
  line-height: 1.5;
  text-align: center;
`,Re=t=>!t||!Number.isFinite(t)?"—":`$${new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:t<.01?8:5}).format(t)}`,Le=t=>t===void 0||!Number.isFinite(t)?"—":new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",notation:"compact",maximumFractionDigits:2}).format(t),Ht=t=>t===void 0?"—":Number(j(t,18)).toLocaleString("en-US",{maximumFractionDigits:4});function Oe(){const{account:t}=bt(),{pizzaUsdPrice:i,farmTvlUsd:z,pizzaToCollect:a,pizzaWalletBalance:p,farms:l,isBsc:A,farmDataLoading:B}=Ce(),[m,g]=h.useState(!1),u=h.useMemo(()=>l==null?void 0:l.filter(o=>!m||o.stakedBalance>0n),[l,m]);return e.jsxs(Se,{children:[e.jsxs(je,{"aria-label":"Pizza Farm overview",children:[e.jsxs($e,{children:[e.jsx(Ie,{children:e.jsx(yt,{currency:pe,size:"48px"})}),e.jsxs(Fe,{children:[e.jsx(De,{children:"CheeseSwap Farms"}),e.jsx("h1",{children:"Pizza Farm"}),e.jsx("p",{children:"Stake liquidity tokens and earn PIZZA rewards."})]})]}),e.jsxs(at,{children:[e.jsx("span",{children:"PIZZA price"}),e.jsx("strong",{children:Re(i)})]}),e.jsxs(at,{children:[e.jsx("span",{children:"Farm TVL"}),e.jsx("strong",{children:Le(z)})]}),e.jsxs(at,{children:[e.jsx("span",{children:"PIZZA to collect"}),e.jsx("strong",{children:Ht(a)})]}),e.jsxs(at,{children:[e.jsx("span",{children:"PIZZA on wallet"}),e.jsx("strong",{children:Ht(p)})]})]}),e.jsx(Ee,{children:"Live metrics are estimates from BNB Chain. APR is annualized from current farm emissions and allocation."}),e.jsxs(Me,{"aria-label":"Active Pizza farms",children:[e.jsxs(Ze,{children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Active farms"}),e.jsx("p",{children:"Stake LP tokens to earn PIZZA. Connect your CheeseSwap wallet to manage a position."})]}),l&&e.jsxs(_e,{children:[l.length," ",l.length===1?"farm":"farms"]})]}),e.jsxs(Ue,{children:[e.jsx(Wt,{type:"button",$active:!m,onClick:()=>g(!1),children:"All Farms"}),e.jsx(Wt,{type:"button",$active:m,onClick:()=>g(!0),children:"My Farms"})]}),A?B||l===void 0?e.jsx(xt,{children:B?"Loading live farm data…":"Farm data is currently unavailable."}):(u==null?void 0:u.length)===0?e.jsx(xt,{children:m?t?"You do not have any active Pizza Farm positions.":"Connect your wallet to view your Pizza Farm positions.":"There are no active Pizza farms at the moment."}):e.jsx(qe,{children:u==null?void 0:u.map(o=>e.jsx(Be,{farm:o},o.pid))}):e.jsx(xt,{children:"Connect your wallet and switch to BNB Chain to view and manage Pizza Farm positions."})]})]})}export{Oe as default};
