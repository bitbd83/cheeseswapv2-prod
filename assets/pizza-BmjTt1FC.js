import{f as Ze,bu as We,ag as He,ab as Ke,bv as Ve,r as w,bw as Ye,bb as je,j as t,O as ue,bx as F,L as Ge,q as n,by as Qe,bz as pe,bA as Xe,bB as D,bC as le,bD as De,bE as Ue,bF as Je,bG as et,bm as tt}from"./index-vyy4a4l4.js";const ie=56,x="0xD3849bCefE2D032b7EA4e01aA18EA5D1797bdcc6",v=[{pid:1,pair:"0x8405Be915Af56589756A275d4894FA9f0Ff6CA0F",token:"PIZZA",quote:"BNB"},{pid:2,pair:"0x8cC2f287195F3a1c7736cFE6348DA80e390622f6",token:"PIZZA",quote:"BUSD"},{pid:3,pair:"0x1E90d3C88A3E830983b70E6EF9799Ff1c0deCE62",token:"PIZZA",quote:"CHS"},{pid:4,pair:"0x51A162dd678d75C269Ef6680193C019e0B4Bda7E",token:"CHS",quote:"BNB"},{pid:6,pair:"0xcfD63197d764cd70d07bB607e6367Ae0E869BaDD",token:"USDT",quote:"BNB"},{pid:10,pair:"0x2113bA4000d8a0B201C3e916E63Fe0DCDfBe476a",token:"KP3RB",quote:"BNB"},{pid:11,pair:"0x31295b81D5c9388fb3AfDd22bCA517AAF52840f8",token:"PIZZA",quote:"USDT"},{pid:13,pair:"0x36DCBA6A7b5769Acf74cEA7f58564EF1B44362C1",token:"PIZZA",quote:"USDC"},{pid:14,pair:"0xC928dd5D540971e322372EB13bb9003759862faE",token:"PIZZA",quote:"DAI"},{pid:18,pair:"0x46f68394943aA90C071a866b8250aa0b370d0659",token:"CAKE",quote:"PIZZA"},{pid:19,pair:"0xB91E194847576f84605B0d94Aa4E863558D86C84",token:"cPIZZA",quote:"BNB"},{pid:20,pair:"0x22Ba59adBd3FB5BA9E59CC8193878620bC63cCA4",token:"ETH",quote:"PIZZA"}],Ee={PIZZA:"0x2cc26dd730F548dc4ac291ae7D84a0C96980d2cB",CHS:"0xaDD8A06fd58761A5047426e160B2B88AD3B9D464",USDT:"0x55d398326f99059fF775485246999027B3197955",KP3RB:"0x5EA29eEe799aA7cC379FdE5cf370BC24f2Ea7c81",CAKE:"0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82",cPIZZA:"0xda3684575afa20309938434F3d40799B12868057",ETH:"0x2170Ed0880ac9A755fd29B2688956BD959F933F8"},oe={BNB:"0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c",BUSD:"0xe9e7CEA3DedcA5984780Bafc599bD69ADd087D56",CHS:"0xaDD8A06fd58761A5047426e160B2B88AD3B9D464",USDT:"0x55d398326f99059fF775485246999027B3197955",USDC:"0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d",DAI:"0x1AF3F329e8BE154074D8769D1FFa4eE058B1DBc3",PIZZA:"0x2cc26dd730F548dc4ac291ae7D84a0C96980d2cB"},ae=[{inputs:[{internalType:"contract PizzaToken",name:"_pizza",type:"address"},{internalType:"contract PastaBar",name:"_pasta",type:"address"},{internalType:"address",name:"_devaddr",type:"address"},{internalType:"uint256",name:"_pizzaPerBlock",type:"uint256"},{internalType:"uint256",name:"_startBlock",type:"uint256"}],stateMutability:"nonpayable",type:"constructor"},{anonymous:!1,inputs:[{indexed:!0,internalType:"address",name:"user",type:"address"},{indexed:!0,internalType:"uint256",name:"pid",type:"uint256"},{indexed:!1,internalType:"uint256",name:"amount",type:"uint256"}],name:"Deposit",type:"event"},{anonymous:!1,inputs:[{indexed:!0,internalType:"address",name:"user",type:"address"},{indexed:!0,internalType:"uint256",name:"pid",type:"uint256"},{indexed:!1,internalType:"uint256",name:"amount",type:"uint256"}],name:"EmergencyWithdraw",type:"event"},{anonymous:!1,inputs:[{indexed:!0,internalType:"address",name:"previousOwner",type:"address"},{indexed:!0,internalType:"address",name:"newOwner",type:"address"}],name:"OwnershipTransferred",type:"event"},{anonymous:!1,inputs:[{indexed:!0,internalType:"address",name:"user",type:"address"},{indexed:!0,internalType:"uint256",name:"pid",type:"uint256"},{indexed:!1,internalType:"uint256",name:"amount",type:"uint256"}],name:"Withdraw",type:"event"},{inputs:[],name:"BONUS_MULTIPLIER",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"uint256",name:"_allocPoint",type:"uint256"},{internalType:"contract IBEP20",name:"_lpToken",type:"address"},{internalType:"bool",name:"_withUpdate",type:"bool"}],name:"add",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"_pid",type:"uint256"},{internalType:"uint256",name:"_amount",type:"uint256"}],name:"deposit",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"address",name:"_devaddr",type:"address"}],name:"dev",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[],name:"devaddr",outputs:[{internalType:"address",name:"",type:"address"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"uint256",name:"_pid",type:"uint256"}],name:"emergencyWithdraw",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"_amount",type:"uint256"}],name:"enterStaking",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"_from",type:"uint256"},{internalType:"uint256",name:"_to",type:"uint256"}],name:"getMultiplier",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"uint256",name:"_amount",type:"uint256"}],name:"leaveStaking",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[],name:"massUpdatePools",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"_pid",type:"uint256"}],name:"migrate",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[],name:"migrator",outputs:[{internalType:"contract IMigratorChef",name:"",type:"address"}],stateMutability:"view",type:"function"},{inputs:[],name:"owner",outputs:[{internalType:"address",name:"",type:"address"}],stateMutability:"view",type:"function"},{inputs:[],name:"pasta",outputs:[{internalType:"contract PastaBar",name:"",type:"address"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"uint256",name:"_pid",type:"uint256"},{internalType:"address",name:"_user",type:"address"}],name:"pendingPizza",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[],name:"pizza",outputs:[{internalType:"contract PizzaToken",name:"",type:"address"}],stateMutability:"view",type:"function"},{inputs:[],name:"pizzaPerBlock",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"uint256",name:"",type:"uint256"}],name:"poolInfo",outputs:[{internalType:"contract IBEP20",name:"lpToken",type:"address"},{internalType:"uint256",name:"allocPoint",type:"uint256"},{internalType:"uint256",name:"lastRewardBlock",type:"uint256"},{internalType:"uint256",name:"accPizzaPerShare",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[],name:"poolLength",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[],name:"renounceOwnership",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"_pid",type:"uint256"},{internalType:"uint256",name:"_allocPoint",type:"uint256"},{internalType:"bool",name:"_withUpdate",type:"bool"}],name:"set",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"contract IMigratorChef",name:"_migrator",type:"address"}],name:"setMigrator",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[],name:"startBlock",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[],name:"totalAllocPoint",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"address",name:"newOwner",type:"address"}],name:"transferOwnership",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"multiplierNumber",type:"uint256"}],name:"updateMultiplier",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"_pid",type:"uint256"}],name:"updatePool",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"",type:"uint256"},{internalType:"address",name:"",type:"address"}],name:"userInfo",outputs:[{internalType:"uint256",name:"amount",type:"uint256"},{internalType:"uint256",name:"rewardDebt",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"uint256",name:"_pid",type:"uint256"},{internalType:"uint256",name:"_amount",type:"uint256"}],name:"withdraw",outputs:[],stateMutability:"nonpayable",type:"function"}],nt=n.article`
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 22px;
  border: 1px solid ${({theme:e})=>e.colors.bg3};
  border-radius: 20px;
  background: ${({theme:e})=>e.colors.bg1};
  box-shadow: 0 12px 30px ${({theme:e})=>e.colors.shadow1};
  transition: border-color 160ms ease, transform 160ms ease;

  &:hover {
    border-color: ${({theme:e})=>e.colors.primary1};
    transform: translateY(-2px);
  }
`,it=n.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
`,at=n.div`
  display: flex;
  flex: 0 0 52px;
  align-items: center;

  > div + div {
    margin-left: -13px;
    outline: 3px solid ${({theme:e})=>e.colors.bg1};
    border-radius: 50%;
  }
`,ot=n.div`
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
    color: ${({theme:e})=>e.colors.text3};
    font-size: 0.75rem;
  }
`,rt=n.span`
  margin-left: auto;
  padding: 6px 9px;
  border-radius: 999px;
  background: ${({theme:e})=>e.colors.primary6};
  color: ${({theme:e})=>e.colors.primaryText1};
  font-size: 0.67rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`,st=n.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 22px;
`,Ie=n.div`
  padding: 13px 14px;
  border-radius: 13px;
  background: ${({theme:e})=>e.colors.bg2};

  span {
    display: block;
    margin-bottom: 7px;
    color: ${({theme:e})=>e.colors.text3};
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
`,Fe=n.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 16px;
  padding: 0 2px;
  color: ${({theme:e})=>e.colors.text2};
  font-size: 0.82rem;

  strong {
    color: ${({theme:e})=>e.colors.text1};
    font-variant-numeric: tabular-nums;
  }
`,pt=n.label`
  display: block;
  margin-top: 18px;
  color: ${({theme:e})=>e.colors.text2};
  font-size: 0.75rem;
  font-weight: 700;
`,lt=n.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 7px;
  padding: 6px 8px 6px 13px;
  border: 1px solid ${({theme:e})=>e.colors.bg3};
  border-radius: 12px;
  background: ${({theme:e})=>e.colors.bg2};

  input {
    width: 100%;
    min-width: 0;
    border: 0;
    outline: 0;
    background: transparent;
    color: ${({theme:e})=>e.colors.text1};
    font-size: 0.95rem;
    font-variant-numeric: tabular-nums;
  }

  button {
    padding: 6px 8px;
    border: 0;
    border-radius: 8px;
    background: ${({theme:e})=>e.colors.primary6};
    color: ${({theme:e})=>e.colors.primaryText1};
    cursor: pointer;
    font-size: 0.67rem;
    font-weight: 800;
  }
`,ct=n.div`
  margin-top: 6px;
  color: ${({theme:e})=>e.colors.text3};
  font-size: 0.72rem;
  text-align: right;
`,dt=n.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px;
  margin-top: 16px;
`,E=n.button`
  min-height: 42px;
  padding: 0 12px;
  border: 1px solid ${({$primary:e,theme:a})=>e?a.colors.primary1:a.colors.bg3};
  border-radius: 11px;
  background: ${({$primary:e,theme:a})=>e?a.colors.primary1:a.colors.bg2};
  color: ${({$primary:e,theme:a})=>e?a.colors.white:a.colors.text1};
  cursor: pointer;
  font-size: 0.81rem;
  font-weight: 800;
  grid-column: ${({$primary:e})=>e?"1 / -1":"auto"};
  opacity: ${({disabled:e})=>e?.55:1};

  &:hover:not(:disabled) {
    filter: brightness(1.05);
  }

  &:disabled {
    cursor: not-allowed;
  }
`,ut=n.div`
  display: flex;
  justify-content: space-between;
  margin-top: 18px;
  font-size: 0.75rem;

  a {
    color: ${({theme:e})=>e.colors.primaryText1};
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }
`,mt=n.p`
  margin: 12px 0 0;
  color: ${({theme:e})=>e.colors.red1};
  font-size: 0.75rem;
  line-height: 1.4;
  overflow-wrap: anywhere;
`,ce=e=>Number(F(e,18)).toLocaleString("en-US",{maximumFractionDigits:4}),yt=e=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",notation:"compact",maximumFractionDigits:2}).format(e);function xt({farm:e}){const{account:a}=Ze(),{chainId:c,isWrongNetwork:i,signer:o,switchNetwork:y}=We(),P=He(),M=Ke(),C=Ve(e.pair),[g,A]=w.useState(""),[d,b]=w.useState(null),[S,f]=w.useState(null),r=w.useMemo(()=>{try{return g?Ye(g,18):0n}catch{return 0n}},[g]),_=w.useMemo(()=>new je(ie,Ee[e.token],18,e.token),[e.token]),Z=w.useMemo(()=>new je(ie,oe[e.quote],18,e.quote),[e.quote]),h=r>0n&&r<=e.walletBalance,U=r>0n&&e.allowance<r,m=c===ie&&!i,B=async(l,s)=>{f(null),b(l);try{const p=await s();P(p,{summary:l}),A("")}catch(p){f(p instanceof Error?p.message:"Transaction failed. Check your wallet for details.")}finally{b(null)}},K=()=>{if(!(!C||!h))return B(`Approve ${e.token}/${e.quote} LP`,async()=>await C.approve(x,Qe))},T=()=>{if(!(!o||!h))return B(`Stake ${e.token}/${e.quote} LP`,async()=>new pe(x,ae,o).deposit(e.pid,r))},V=()=>{if(!(!o||r<=0n||r>e.stakedBalance))return B(`Withdraw ${e.token}/${e.quote} LP`,async()=>new pe(x,ae,o).withdraw(e.pid,r))},q=()=>{if(!(!o||e.pendingRewards===0n))return B(`Harvest ${e.token}/${e.quote} farm`,async()=>new pe(x,ae,o).deposit(e.pid,0n))},z=async()=>{f(null),b("Switch network");try{await y()}catch(l){f(l instanceof Error?l.message:"Unable to switch network.")}finally{b(null)}};return t.jsxs(nt,{children:[t.jsxs(it,{children:[t.jsxs(at,{children:[t.jsx("div",{children:t.jsx(ue,{currency:_,size:"34px"})}),t.jsx("div",{children:t.jsx(ue,{currency:Z,size:"34px"})})]}),t.jsxs(ot,{children:[t.jsxs("strong",{children:[e.token," / ",e.quote]}),t.jsx("span",{children:"Liquidity provider farm"})]}),t.jsx(rt,{children:"Live"})]}),t.jsxs(st,{children:[t.jsxs(Ie,{children:[t.jsx("span",{children:"APR"}),t.jsxs("strong",{children:[e.apr.toLocaleString("en-US",{maximumFractionDigits:2}),"%"]})]}),t.jsxs(Ie,{children:[t.jsx("span",{children:"Farm TVL"}),t.jsx("strong",{children:yt(e.tvlUsd)})]})]}),t.jsxs(Fe,{children:[t.jsx("span",{children:"Your staked LP"}),t.jsx("strong",{children:ce(e.stakedBalance)})]}),t.jsxs(Fe,{children:[t.jsx("span",{children:"Pending PIZZA"}),t.jsx("strong",{children:ce(e.pendingRewards)})]}),a&&m&&t.jsxs(t.Fragment,{children:[t.jsx(pt,{htmlFor:`farm-amount-${e.pid}`,children:"LP amount"}),t.jsxs(lt,{children:[t.jsx("input",{id:`farm-amount-${e.pid}`,inputMode:"decimal",onChange:l=>A(l.target.value),placeholder:"0.0",value:g}),t.jsx("button",{type:"button",onClick:()=>A(F(e.walletBalance,18)),children:"MAX"})]}),t.jsxs(ct,{children:["Available: ",ce(e.walletBalance)," LP"]})]}),a?m?t.jsxs(dt,{children:[U?t.jsx(E,{$primary:!0,disabled:!h||d!==null,onClick:K,children:d??"Approve LP token"}):t.jsx(E,{$primary:!0,disabled:!h||d!==null,onClick:T,children:d??"Stake LP"}),t.jsx(E,{disabled:r<=0n||r>e.stakedBalance||d!==null,onClick:V,children:"Unstake"}),t.jsx(E,{disabled:e.pendingRewards===0n||d!==null,onClick:q,children:"Harvest PIZZA"})]}):t.jsx(E,{$primary:!0,disabled:d!==null,onClick:z,children:d==="Switch network"?"Switching…":"Switch to BNB Chain"}):t.jsx(E,{$primary:!0,onClick:M,children:"Connect wallet"}),S&&t.jsx(mt,{role:"alert",children:S}),t.jsxs(ut,{children:[t.jsx(Ge,{to:`/add/${oe[e.quote]}/${Ee[e.token]}`,children:"Add liquidity"}),t.jsx("a",{href:`https://bscscan.com/address/${e.pair}`,target:"_blank",rel:"noreferrer",children:"View LP"})]})]})}const Me=new Ue(Je),ne=new Ue(et),gt=ae,I=v.map(({pair:e})=>e),bt=v.map(({pid:e})=>[e]),ft=new Set(["BUSD","USDT","USDC","DAI"]),ht=10512e3;function wt(){const{account:e,chainId:a,library:c}=Ze(),i=a===ie,o=w.useMemo(()=>!i||!c?null:Xe(x,gt,c),[i,c]),y=D(i?I:[],Me,"getReserves"),P=D(i?I:[],Me,"token0"),M=D(i?I:[],ne,"totalSupply"),C=D(i?I:[],ne,"balanceOf",[x]),g=D(i&&e?I:[],ne,"balanceOf",[e??x]),A=D(i&&e?I:[],ne,"allowance",[e??x,x]),d=le(o,"poolInfo",i?bt:[]),b=le(o,"userInfo",i&&e?v.map(({pid:s})=>[s,e]):[]),S=le(o,"pendingPizza",i&&e?v.map(({pid:s})=>[s,e]):[]),f=De(o,"totalAllocPoint"),r=De(o,"pizzaPerBlock"),_=s=>{var O,W,H;const p=v.findIndex(Q=>Q.pid===s),k=(O=y[p])==null?void 0:O.result,$=(H=(W=P[p])==null?void 0:W.result)==null?void 0:H[0];if(p<0||!k||!$)return;const R=oe[v[p].quote].toLowerCase(),Y=BigInt($.toLowerCase()===R?k[0]:k[1]),G=BigInt($.toLowerCase()===R?k[1]:k[0]),L=Number(F(Y,18)),N=Number(F(G,18));if(!(L<=0||N<=0))return{quoteAmount:L,baseAmount:N}},Z=_(1),h=_(6),U=_(4),m=h?h.baseAmount/h.quoteAmount:void 0,B=Z?Z.quoteAmount/Z.baseAmount:void 0,K=U?U.quoteAmount/U.baseAmount:void 0,T=m!==void 0&&B!==void 0?m*B:void 0,V=m!==void 0&&K!==void 0?m*K:void 0,q=[...y,...P,...M,...C,...d,...e?[...g,...A,...b,...S]:[],...i?[f,r]:[]].some(s=>s.loading),z=w.useMemo(()=>{var R,Y,G,L,N,O,W,H,Q,me,ye,xe,ge,be,fe,he,we,ve,Ae;if(!i||q||!T||!m)return;const s=BigInt(((Y=(R=f.result)==null?void 0:R[0])==null?void 0:Y.toString())??"0"),p=(G=r.result)==null?void 0:G[0];if(s===0n||p===void 0)return;const k=Number(F(p,18)),$=[];for(let u=0;u<v.length;u+=1){const Be=(L=d[u])==null?void 0:L.result;if(!Be)return;const Te=BigInt(Be[1].toString());if(Te===0n)continue;const re=(N=y[u])==null?void 0:N.result,ke=(W=(O=P[u])==null?void 0:O.result)==null?void 0:W[0],Pe=(Q=(H=M[u])==null?void 0:H.result)==null?void 0:Q[0],Ce=(ye=(me=C[u])==null?void 0:me.result)==null?void 0:ye[0];if(!re||!ke||!Pe||!Ce)return;const j=v[u],qe=oe[j.quote].toLowerCase(),Re=BigInt(ke.toLowerCase()===qe?re[0]:re[1]),Se=BigInt(Pe),Le=BigInt(Ce);if(Se===0n)continue;const ze=Number(F(Re*Le/Se,18)),$e=ft.has(j.quote)?1:j.quote==="BNB"?m:j.quote==="PIZZA"?T:j.quote==="CHS"?V:void 0;if($e===void 0||!Number.isFinite(ze))return;const se=ze*2*$e,Ne=k*Number(Te)*ht*T/Number(s),Oe=se>0?Ne/se*100:0,X=e?(ge=(xe=b[u])==null?void 0:xe.result)==null?void 0:ge[0]:void 0,J=e?(fe=(be=S[u])==null?void 0:be.result)==null?void 0:fe[0]:void 0,ee=e?(we=(he=g[u])==null?void 0:he.result)==null?void 0:we[0]:void 0,te=e?(Ae=(ve=A[u])==null?void 0:ve.result)==null?void 0:Ae[0]:void 0;if(e&&(X===void 0||J===void 0||ee===void 0||te===void 0))return;$.push({...j,tvlUsd:se,apr:Oe,stakedBalance:BigInt((X==null?void 0:X.toString())??"0"),pendingRewards:BigInt((J==null?void 0:J.toString())??"0"),walletBalance:BigInt((ee==null?void 0:ee.toString())??"0"),allowance:BigInt((te==null?void 0:te.toString())??"0")})}return $},[e,A,m,V,C,q,i,S,T,d,y,M,r.result,P,f.result,b,g]),l=z==null?void 0:z.reduce((s,p)=>s+p.tvlUsd,0);return{pizzaUsdPrice:T,farmTvlUsd:l,farms:z,isBsc:i,farmDataLoading:q}}const vt=n.main`
  width: min(1120px, 100%);
  margin: 0 auto;
  padding: 20px 16px 48px;
  color: ${({theme:e})=>e.colors.text1};
`,At=n.section`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) repeat(2, minmax(170px, 0.38fr));
  align-items: center;
  gap: 18px;
  overflow: hidden;
  padding: clamp(22px, 4vw, 38px);
  border: 1px solid ${({theme:e})=>e.colors.bg3};
  border-radius: 24px;
  background:
    radial-gradient(ellipse at 10% 0%, ${({theme:e})=>e.colors.primary6}, transparent 48%),
    ${({theme:e})=>e.colors.bg1};
  box-shadow: 0 16px 44px ${({theme:e})=>e.colors.shadow1};

  ${({theme:e})=>e.mediaWidth.upToMedium`
    grid-template-columns: minmax(0, 1fr) repeat(2, minmax(130px, 0.42fr));
    gap: 12px;
  `}

  ${({theme:e})=>e.mediaWidth.upToSmall`
    grid-template-columns: 1fr 1fr;
    padding: 22px 18px;
  `}
`,Bt=n.div`
  display: flex;
  align-items: center;
  gap: 18px;
  min-width: 0;

  ${({theme:e})=>e.mediaWidth.upToSmall`
    grid-column: 1 / -1;
    padding-bottom: 4px;
  `}
`,Tt=n.div`
  display: grid;
  place-items: center;
  flex: 0 0 72px;
  width: 72px;
  height: 72px;
  border: 1px solid ${({theme:e})=>e.colors.bg3};
  border-radius: 20px;
  background: ${({theme:e})=>e.colors.bg2};
  box-shadow: inset 0 1px 0 ${({theme:e})=>e.colors.bg1};

  ${({theme:e})=>e.mediaWidth.upToSmall`
    flex-basis: 60px;
    width: 60px;
    height: 60px;
    border-radius: 17px;
  `}
`,kt=n.div`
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
    color: ${({theme:e})=>e.colors.text2};
    font-size: 0.92rem;
    line-height: 1.5;
  }
`,Pt=n.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 9px;
  color: ${({theme:e})=>e.colors.primaryText1};
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.11em;
  text-transform: uppercase;

  &::before {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({theme:e})=>e.colors.primary1};
    content: '';
    box-shadow: 0 0 0 4px ${({theme:e})=>e.colors.primary6};
  }
`,_e=n.div`
  min-width: 0;
  padding: 17px 18px;
  border: 1px solid ${({theme:e})=>e.colors.bg3};
  border-radius: 16px;
  background: ${({theme:e})=>e.colors.bg1};

  span {
    display: block;
    margin-bottom: 8px;
    color: ${({theme:e})=>e.colors.text3};
    font-size: 0.7rem;
    font-weight: 800;
    letter-spacing: 0.09em;
    text-transform: uppercase;
  }

  strong {
    display: block;
    overflow: hidden;
    color: ${({theme:e})=>e.colors.text1};
    font-size: clamp(1rem, 2vw, 1.28rem);
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  ${({theme:e})=>e.mediaWidth.upToSmall`
    padding: 14px;
  `}
`,Ct=n.p`
  margin: 16px 4px 0;
  color: ${({theme:e})=>e.colors.text3};
  font-size: 0.78rem;
  line-height: 1.5;
`,St=n.section`
  margin-top: 40px;
`,zt=n.div`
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
    color: ${({theme:e})=>e.colors.text3};
    font-size: 0.82rem;
  }

  span {
    flex: 0 0 auto;
    padding: 6px 10px;
    border-radius: 999px;
    background: ${({theme:e})=>e.colors.bg2};
    color: ${({theme:e})=>e.colors.text2};
    font-size: 0.72rem;
    font-weight: 800;
  }
`,$t=n.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  align-items: stretch;
  gap: 16px;
`,de=n.div`
  padding: 30px 22px;
  border: 1px solid ${({theme:e})=>e.colors.bg3};
  border-radius: 18px;
  background: ${({theme:e})=>e.colors.bg1};
  color: ${({theme:e})=>e.colors.text2};
  font-size: 0.9rem;
  line-height: 1.5;
  text-align: center;
`,jt=e=>!e||!Number.isFinite(e)?"—":`$${new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:e<.01?8:5}).format(e)}`,Dt=e=>e===void 0||!Number.isFinite(e)?"—":new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",notation:"compact",maximumFractionDigits:2}).format(e);function It(){const{pizzaUsdPrice:e,farmTvlUsd:a,farms:c,isBsc:i,farmDataLoading:o}=wt();return t.jsxs(vt,{children:[t.jsxs(At,{"aria-label":"Pizza Farm overview",children:[t.jsxs(Bt,{children:[t.jsx(Tt,{children:t.jsx(ue,{currency:tt,size:"48px"})}),t.jsxs(kt,{children:[t.jsx(Pt,{children:"CheeseSwap Farms"}),t.jsx("h1",{children:"Pizza Farm"}),t.jsx("p",{children:"Stake liquidity tokens and earn PIZZA rewards."})]})]}),t.jsxs(_e,{children:[t.jsx("span",{children:"PIZZA price"}),t.jsx("strong",{children:jt(e)})]}),t.jsxs(_e,{children:[t.jsx("span",{children:"Farm TVL"}),t.jsx("strong",{children:Dt(a)})]})]}),t.jsx(Ct,{children:"Live metrics are estimates from BNB Chain. APR is annualized from current farm emissions and allocation."}),t.jsxs(St,{"aria-label":"Active Pizza farms",children:[t.jsxs(zt,{children:[t.jsxs("div",{children:[t.jsx("h2",{children:"Active farms"}),t.jsx("p",{children:"Stake LP tokens to earn PIZZA. Connect your CheeseSwap wallet to manage a position."})]}),c&&t.jsxs("span",{children:[c.length," ",c.length===1?"farm":"farms"]})]}),i?o||c===void 0?t.jsx(de,{children:o?"Loading live farm data…":"Farm data is currently unavailable."}):c.length===0?t.jsx(de,{children:"There are no active Pizza farms at the moment."}):t.jsx($t,{children:c.map(y=>t.jsx(xt,{farm:y},y.pid))}):t.jsx(de,{children:"Connect your wallet and switch to BNB Chain to view and manage Pizza Farm positions."})]})]})}export{It as default};
