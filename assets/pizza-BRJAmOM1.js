import{a as We,bn as Xe,a9 as Je,a4 as et,bo as tt,r as B,bp as nt,b4 as Ue,j as t,z as ye,bq as z,L as it,q as n,br as at,bs as de,bt as ot,bu as C,bv as ue,bw as qe,bx as He,by as rt,bz as st,bf as lt}from"./index-bk8dhk9b.js";const oe=56,y="0xD3849bCefE2D032b7EA4e01aA18EA5D1797bdcc6",T=[{pid:1,pair:"0x8405Be915Af56589756A275d4894FA9f0Ff6CA0F",token:"PIZZA",quote:"BNB"},{pid:2,pair:"0x8cC2f287195F3a1c7736cFE6348DA80e390622f6",token:"PIZZA",quote:"BUSD"},{pid:3,pair:"0x1E90d3C88A3E830983b70E6EF9799Ff1c0deCE62",token:"PIZZA",quote:"CHS"},{pid:4,pair:"0x51A162dd678d75C269Ef6680193C019e0B4Bda7E",token:"CHS",quote:"BNB"},{pid:6,pair:"0xcfD63197d764cd70d07bB607e6367Ae0E869BaDD",token:"USDT",quote:"BNB"},{pid:10,pair:"0x2113bA4000d8a0B201C3e916E63Fe0DCDfBe476a",token:"KP3RB",quote:"BNB"},{pid:11,pair:"0x31295b81D5c9388fb3AfDd22bCA517AAF52840f8",token:"PIZZA",quote:"USDT"},{pid:13,pair:"0x36DCBA6A7b5769Acf74cEA7f58564EF1B44362C1",token:"PIZZA",quote:"USDC"},{pid:14,pair:"0xC928dd5D540971e322372EB13bb9003759862faE",token:"PIZZA",quote:"DAI"},{pid:18,pair:"0x46f68394943aA90C071a866b8250aa0b370d0659",token:"CAKE",quote:"PIZZA"},{pid:19,pair:"0xB91E194847576f84605B0d94Aa4E863558D86C84",token:"cPIZZA",quote:"BNB"},{pid:20,pair:"0x22Ba59adBd3FB5BA9E59CC8193878620bC63cCA4",token:"ETH",quote:"PIZZA"}],ge={PIZZA:"0x2cc26dd730F548dc4ac291ae7D84a0C96980d2cB",CHS:"0xaDD8A06fd58761A5047426e160B2B88AD3B9D464",USDT:"0x55d398326f99059fF775485246999027B3197955",KP3RB:"0x5EA29eEe799aA7cC379FdE5cf370BC24f2Ea7c81",CAKE:"0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82",cPIZZA:"0xda3684575afa20309938434F3d40799B12868057",ETH:"0x2170Ed0880ac9A755fd29B2688956BD959F933F8"},se={BNB:"0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c",BUSD:"0xe9e7CEA3DedcA5984780Bafc599bD69ADd087D56",CHS:"0xaDD8A06fd58761A5047426e160B2B88AD3B9D464",USDT:"0x55d398326f99059fF775485246999027B3197955",USDC:"0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d",DAI:"0x1AF3F329e8BE154074D8769D1FFa4eE058B1DBc3",PIZZA:"0x2cc26dd730F548dc4ac291ae7D84a0C96980d2cB"},re=[{inputs:[{internalType:"contract PizzaToken",name:"_pizza",type:"address"},{internalType:"contract PastaBar",name:"_pasta",type:"address"},{internalType:"address",name:"_devaddr",type:"address"},{internalType:"uint256",name:"_pizzaPerBlock",type:"uint256"},{internalType:"uint256",name:"_startBlock",type:"uint256"}],stateMutability:"nonpayable",type:"constructor"},{anonymous:!1,inputs:[{indexed:!0,internalType:"address",name:"user",type:"address"},{indexed:!0,internalType:"uint256",name:"pid",type:"uint256"},{indexed:!1,internalType:"uint256",name:"amount",type:"uint256"}],name:"Deposit",type:"event"},{anonymous:!1,inputs:[{indexed:!0,internalType:"address",name:"user",type:"address"},{indexed:!0,internalType:"uint256",name:"pid",type:"uint256"},{indexed:!1,internalType:"uint256",name:"amount",type:"uint256"}],name:"EmergencyWithdraw",type:"event"},{anonymous:!1,inputs:[{indexed:!0,internalType:"address",name:"previousOwner",type:"address"},{indexed:!0,internalType:"address",name:"newOwner",type:"address"}],name:"OwnershipTransferred",type:"event"},{anonymous:!1,inputs:[{indexed:!0,internalType:"address",name:"user",type:"address"},{indexed:!0,internalType:"uint256",name:"pid",type:"uint256"},{indexed:!1,internalType:"uint256",name:"amount",type:"uint256"}],name:"Withdraw",type:"event"},{inputs:[],name:"BONUS_MULTIPLIER",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"uint256",name:"_allocPoint",type:"uint256"},{internalType:"contract IBEP20",name:"_lpToken",type:"address"},{internalType:"bool",name:"_withUpdate",type:"bool"}],name:"add",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"_pid",type:"uint256"},{internalType:"uint256",name:"_amount",type:"uint256"}],name:"deposit",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"address",name:"_devaddr",type:"address"}],name:"dev",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[],name:"devaddr",outputs:[{internalType:"address",name:"",type:"address"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"uint256",name:"_pid",type:"uint256"}],name:"emergencyWithdraw",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"_amount",type:"uint256"}],name:"enterStaking",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"_from",type:"uint256"},{internalType:"uint256",name:"_to",type:"uint256"}],name:"getMultiplier",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"uint256",name:"_amount",type:"uint256"}],name:"leaveStaking",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[],name:"massUpdatePools",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"_pid",type:"uint256"}],name:"migrate",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[],name:"migrator",outputs:[{internalType:"contract IMigratorChef",name:"",type:"address"}],stateMutability:"view",type:"function"},{inputs:[],name:"owner",outputs:[{internalType:"address",name:"",type:"address"}],stateMutability:"view",type:"function"},{inputs:[],name:"pasta",outputs:[{internalType:"contract PastaBar",name:"",type:"address"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"uint256",name:"_pid",type:"uint256"},{internalType:"address",name:"_user",type:"address"}],name:"pendingPizza",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[],name:"pizza",outputs:[{internalType:"contract PizzaToken",name:"",type:"address"}],stateMutability:"view",type:"function"},{inputs:[],name:"pizzaPerBlock",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"uint256",name:"",type:"uint256"}],name:"poolInfo",outputs:[{internalType:"contract IBEP20",name:"lpToken",type:"address"},{internalType:"uint256",name:"allocPoint",type:"uint256"},{internalType:"uint256",name:"lastRewardBlock",type:"uint256"},{internalType:"uint256",name:"accPizzaPerShare",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[],name:"poolLength",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[],name:"renounceOwnership",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"_pid",type:"uint256"},{internalType:"uint256",name:"_allocPoint",type:"uint256"},{internalType:"bool",name:"_withUpdate",type:"bool"}],name:"set",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"contract IMigratorChef",name:"_migrator",type:"address"}],name:"setMigrator",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[],name:"startBlock",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[],name:"totalAllocPoint",outputs:[{internalType:"uint256",name:"",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"address",name:"newOwner",type:"address"}],name:"transferOwnership",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"multiplierNumber",type:"uint256"}],name:"updateMultiplier",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"_pid",type:"uint256"}],name:"updatePool",outputs:[],stateMutability:"nonpayable",type:"function"},{inputs:[{internalType:"uint256",name:"",type:"uint256"},{internalType:"address",name:"",type:"address"}],name:"userInfo",outputs:[{internalType:"uint256",name:"amount",type:"uint256"},{internalType:"uint256",name:"rewardDebt",type:"uint256"}],stateMutability:"view",type:"function"},{inputs:[{internalType:"uint256",name:"_pid",type:"uint256"},{internalType:"uint256",name:"_amount",type:"uint256"}],name:"withdraw",outputs:[],stateMutability:"nonpayable",type:"function"}],pt=n.article`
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
`,ct=n.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
`,dt=n.div`
  display: flex;
  flex: 0 0 52px;
  align-items: center;

  > div + div {
    margin-left: -13px;
    outline: 3px solid ${({theme:e})=>e.colors.bg1};
    border-radius: 50%;
  }
`,ut=n.div`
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
`,mt=n.span`
  margin-left: auto;
  padding: 6px 9px;
  border-radius: 999px;
  background: ${({theme:e})=>e.colors.primary6};
  color: ${({theme:e})=>e.colors.primaryText1};
  font-size: 0.67rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`,xt=n.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 22px;
`,Re=n.div`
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
`,Le=n.div`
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
`,yt=n.label`
  display: block;
  margin-top: 18px;
  color: ${({theme:e})=>e.colors.text2};
  font-size: 0.75rem;
  font-weight: 700;
`,gt=n.div`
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
`,bt=n.div`
  margin-top: 6px;
  color: ${({theme:e})=>e.colors.text3};
  font-size: 0.72rem;
  text-align: right;
`,ft=n.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px;
  margin-top: 16px;
`,F=n.button`
  min-height: 42px;
  padding: 0 12px;
  border: 1px solid ${({$primary:e,theme:s})=>e?s.colors.primary1:s.colors.bg3};
  border-radius: 11px;
  background: ${({$primary:e,theme:s})=>e?s.colors.primary1:s.colors.bg2};
  color: ${({$primary:e,theme:s})=>e?s.colors.white:s.colors.text1};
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
`,ht=n.div`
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
`,wt=n.p`
  margin: 12px 0 0;
  color: ${({theme:e})=>e.colors.red1};
  font-size: 0.75rem;
  line-height: 1.4;
  overflow-wrap: anywhere;
`,me=e=>Number(z(e,18)).toLocaleString("en-US",{maximumFractionDigits:4}),vt=e=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",notation:"compact",maximumFractionDigits:2}).format(e);function At({farm:e}){const{account:s}=We(),{chainId:k,isWrongNetwork:i,signer:a,switchNetwork:f}=Xe(),g=Je(),h=et(),S=tt(e.pair),[w,j]=B.useState(""),[c,v]=B.useState(null),[I,m]=B.useState(null),l=B.useMemo(()=>{try{return w?nt(w,18):0n}catch{return 0n}},[w]),Z=B.useMemo(()=>new Ue(oe,ge[e.token],18,e.token),[e.token]),_=B.useMemo(()=>new Ue(oe,se[e.quote],18,e.quote),[e.quote]),A=l>0n&&l<=e.walletBalance,U=l>0n&&e.allowance<l,$=k===oe&&!i,d=async(r,le)=>{m(null),v(r);try{const D=await le();g(D,{summary:r}),j("")}catch(D){m(D instanceof Error?D.message:"Transaction failed. Check your wallet for details.")}finally{v(null)}},V=()=>{if(!(!S||!A))return d(`Approve ${e.token}/${e.quote} LP`,async()=>await S.approve(y,at))},Y=()=>{if(!(!a||!A))return d(`Stake ${e.token}/${e.quote} LP`,async()=>new de(y,re,a).deposit(e.pid,l))},P=()=>{if(!(!a||l<=0n||l>e.stakedBalance))return d(`Withdraw ${e.token}/${e.quote} LP`,async()=>new de(y,re,a).withdraw(e.pid,l))},Q=()=>{if(!(!a||e.pendingRewards===0n))return d(`Harvest ${e.token}/${e.quote} farm`,async()=>new de(y,re,a).deposit(e.pid,0n))},q=async()=>{m(null),v("Switch network");try{await f()}catch(r){m(r instanceof Error?r.message:"Unable to switch network.")}finally{v(null)}};return t.jsxs(pt,{children:[t.jsxs(ct,{children:[t.jsxs(dt,{children:[t.jsx("div",{children:t.jsx(ye,{currency:Z,size:"34px"})}),t.jsx("div",{children:t.jsx(ye,{currency:_,size:"34px"})})]}),t.jsxs(ut,{children:[t.jsxs("strong",{children:[e.token," / ",e.quote]}),t.jsx("span",{children:"Liquidity provider farm"})]}),t.jsx(mt,{children:"Live"})]}),t.jsxs(xt,{children:[t.jsxs(Re,{children:[t.jsx("span",{children:"APR"}),t.jsxs("strong",{children:[e.apr.toLocaleString("en-US",{maximumFractionDigits:2}),"%"]})]}),t.jsxs(Re,{children:[t.jsx("span",{children:"Farm TVL"}),t.jsx("strong",{children:vt(e.tvlUsd)})]})]}),t.jsxs(Le,{children:[t.jsx("span",{children:"Your staked LP"}),t.jsx("strong",{children:me(e.stakedBalance)})]}),t.jsxs(Le,{children:[t.jsx("span",{children:"Pending PIZZA"}),t.jsx("strong",{children:me(e.pendingRewards)})]}),s&&$&&t.jsxs(t.Fragment,{children:[t.jsx(yt,{htmlFor:`farm-amount-${e.pid}`,children:"LP amount"}),t.jsxs(gt,{children:[t.jsx("input",{id:`farm-amount-${e.pid}`,inputMode:"decimal",onChange:r=>j(r.target.value),placeholder:"0.0",value:w}),t.jsx("button",{type:"button",onClick:()=>j(z(e.walletBalance,18)),children:"MAX"})]}),t.jsxs(bt,{children:["Available: ",me(e.walletBalance)," LP"]})]}),s?$?t.jsxs(ft,{children:[U?t.jsx(F,{$primary:!0,disabled:!A||c!==null,onClick:V,children:c??"Approve LP token"}):t.jsx(F,{$primary:!0,disabled:!A||c!==null,onClick:Y,children:c??"Stake LP"}),t.jsx(F,{disabled:l<=0n||l>e.stakedBalance||c!==null,onClick:P,children:"Unstake"}),t.jsx(F,{disabled:e.pendingRewards===0n||c!==null,onClick:Q,children:"Harvest PIZZA"})]}):t.jsx(F,{$primary:!0,disabled:c!==null,onClick:q,children:c==="Switch network"?"Switching…":"Switch to BNB Chain"}):t.jsx(F,{$primary:!0,onClick:h,children:"Connect wallet"}),I&&t.jsx(wt,{role:"alert",children:I}),t.jsxs(ht,{children:[t.jsx(it,{to:`/add/${se[e.quote]}/${ge[e.token]}`,children:"Add liquidity"}),t.jsx("a",{href:`https://bscscan.com/address/${e.pair}`,target:"_blank",rel:"noreferrer",children:"View LP"})]})]})}const Ne=new He(rt),K=new He(st),Bt=re,M=T.map(({pair:e})=>e),Tt=T.map(({pid:e})=>[e]),kt=new Set(["BUSD","USDT","USDC","DAI"]),Pt=10512e3;function Ct(){var fe,he,we;const{account:e,chainId:s,library:k}=We(),i=s===oe,a=B.useMemo(()=>!i||!k?null:ot(y,Bt,k),[i,k]),f=C(i?M:[],Ne,"getReserves"),g=C(i?M:[],Ne,"token0"),h=C(i?M:[],K,"totalSupply"),S=C(i?M:[],K,"balanceOf",[y]),w=C(i&&e?M:[],K,"balanceOf",[e??y]),j=C(i&&e?[ge.PIZZA]:[],K,"balanceOf",[e??y]),c=C(i&&e?M:[],K,"allowance",[e??y,y]),v=ue(a,"poolInfo",i?Tt:[]),I=ue(a,"userInfo",i&&e?T.map(({pid:o})=>[o,e]):[]),m=ue(a,"pendingPizza",i&&e?T.map(({pid:o})=>[o,e]):[]),l=qe(a,"totalAllocPoint"),Z=qe(a,"pizzaPerBlock"),_=o=>{var O,W,H;const p=T.findIndex(J=>J.pid===o),x=(O=f[p])==null?void 0:O.result,b=(H=(W=g[p])==null?void 0:W.result)==null?void 0:H[0];if(p<0||!x||!b)return;const R=se[T[p].quote].toLowerCase(),G=BigInt(b.toLowerCase()===R?x[0]:x[1]),X=BigInt(b.toLowerCase()===R?x[1]:x[0]),L=Number(z(G,18)),N=Number(z(X,18));if(!(L<=0||N<=0))return{quoteAmount:L,baseAmount:N}},A=_(1),U=_(6),$=_(4),d=U?U.baseAmount/U.quoteAmount:void 0,V=A?A.quoteAmount/A.baseAmount:void 0,Y=$?$.quoteAmount/$.baseAmount:void 0,P=d!==void 0&&V!==void 0?d*V:void 0,Q=d!==void 0&&Y!==void 0?d*Y:void 0,q=[...f,...g,...h,...S,...v,...e?[...w,...c,...I,...m]:[],...i?[l,Z]:[]].some(o=>o.loading),r=B.useMemo(()=>{var R,G,X,L,N,O,W,H,J,ve,Ae,Be,Te,ke,Pe,Ce,ze,Se,je;if(!i||q||!P||!d)return;const o=BigInt(((G=(R=l.result)==null?void 0:R[0])==null?void 0:G.toString())??"0"),p=(X=Z.result)==null?void 0:X[0];if(o===0n||p===void 0)return;const x=Number(z(p,18)),b=[];for(let u=0;u<T.length;u+=1){const Ie=(L=v[u])==null?void 0:L.result;if(!Ie)return;const $e=BigInt(Ie[1].toString());if($e===0n)continue;const pe=(N=f[u])==null?void 0:N.result,De=(W=(O=g[u])==null?void 0:O.result)==null?void 0:W[0],Ee=(J=(H=h[u])==null?void 0:H.result)==null?void 0:J[0],Fe=(Ae=(ve=S[u])==null?void 0:ve.result)==null?void 0:Ae[0];if(!pe||!De||!Ee||!Fe)return;const E=T[u],Ke=se[E.quote].toLowerCase(),Ve=BigInt(De.toLowerCase()===Ke?pe[0]:pe[1]),Me=BigInt(Ee),Ye=BigInt(Fe);if(Me===0n)continue;const Ze=Number(z(Ve*Ye/Me,18)),_e=kt.has(E.quote)?1:E.quote==="BNB"?d:E.quote==="PIZZA"?P:E.quote==="CHS"?Q:void 0;if(_e===void 0||!Number.isFinite(Ze))return;const ce=Ze*2*_e,Qe=x*Number($e)*Pt*P/Number(o),Ge=ce>0?Qe/ce*100:0,ee=e?(Te=(Be=I[u])==null?void 0:Be.result)==null?void 0:Te[0]:void 0,te=e?(Pe=(ke=m[u])==null?void 0:ke.result)==null?void 0:Pe[0]:void 0,ne=e?(ze=(Ce=w[u])==null?void 0:Ce.result)==null?void 0:ze[0]:void 0,ie=e?(je=(Se=c[u])==null?void 0:Se.result)==null?void 0:je[0]:void 0;if(e&&(ee===void 0||te===void 0||ne===void 0||ie===void 0))return;b.push({...E,tvlUsd:ce,apr:Ge,stakedBalance:BigInt((ee==null?void 0:ee.toString())??"0"),pendingRewards:BigInt((te==null?void 0:te.toString())??"0"),walletBalance:BigInt((ne==null?void 0:ne.toString())??"0"),allowance:BigInt((ie==null?void 0:ie.toString())??"0")})}return b},[e,c,d,Q,S,q,i,m,P,v,f,h,Z.result,g,l.result,I,w]),le=r==null?void 0:r.reduce((o,p)=>o+p.tvlUsd,0),D=i&&e&&m.every(o=>{var p;return!o.loading&&((p=o.result)==null?void 0:p[0])!==void 0})?m.reduce((o,p)=>{var x,b;return o+BigInt(((b=(x=p.result)==null?void 0:x[0])==null?void 0:b.toString())??"0")},0n):void 0,be=i&&e&&!((fe=j[0])!=null&&fe.loading)?(we=(he=j[0])==null?void 0:he.result)==null?void 0:we[0]:void 0;return{pizzaUsdPrice:P,farmTvlUsd:le,pizzaToCollect:D,pizzaWalletBalance:be===void 0?void 0:BigInt(be.toString()),farms:r,isBsc:i,farmDataLoading:q}}const zt=n.main`
  width: min(1120px, 100%);
  margin: 0 auto;
  padding: 20px 16px 48px;
  color: ${({theme:e})=>e.colors.text1};
`,St=n.section`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) repeat(4, minmax(110px, 0.66fr));
  align-items: center;
  gap: 14px;
  overflow: hidden;
  padding: clamp(22px, 4vw, 38px);
  border: 1px solid ${({theme:e})=>e.colors.bg3};
  border-radius: 24px;
  background:
    radial-gradient(ellipse at 10% 0%, ${({theme:e})=>e.colors.primary6}, transparent 48%),
    ${({theme:e})=>e.colors.bg1};
  box-shadow: 0 16px 44px ${({theme:e})=>e.colors.shadow1};

  ${({theme:e})=>e.mediaWidth.upToMedium`
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px;
  `}

  ${({theme:e})=>e.mediaWidth.upToSmall`
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: 22px 18px;
  `}
`,jt=n.div`
  display: flex;
  align-items: center;
  gap: 18px;
  min-width: 0;

  ${({theme:e})=>e.mediaWidth.upToMedium`
    grid-column: span 2;
  `}

  ${({theme:e})=>e.mediaWidth.upToSmall`
    grid-column: 1 / -1;
    padding-bottom: 4px;
  `}
`,It=n.div`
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
`,$t=n.div`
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
`,Dt=n.span`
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
`,ae=n.div`
  min-width: 0;
  padding: 16px 12px;
  border: 1px solid ${({theme:e})=>e.colors.bg3};
  border-radius: 16px;
  background: ${({theme:e})=>e.colors.bg1};

  span {
    display: block;
    margin-bottom: 8px;
    color: ${({theme:e})=>e.colors.text3};
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 0.07em;
    text-transform: uppercase;
  }

  strong {
    display: block;
    overflow: hidden;
    color: ${({theme:e})=>e.colors.text1};
    font-size: clamp(0.78rem, 1.3vw, 0.98rem);
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  ${({theme:e})=>e.mediaWidth.upToSmall`
    padding: 14px 12px;
  `}
`,Et=n.p`
  margin: 16px 4px 0;
  color: ${({theme:e})=>e.colors.text3};
  font-size: 0.78rem;
  line-height: 1.5;
`,Ft=n.section`
  margin-top: 40px;
`,Mt=n.div`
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
`,Zt=n.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  align-items: stretch;
  gap: 16px;
`,xe=n.div`
  padding: 30px 22px;
  border: 1px solid ${({theme:e})=>e.colors.bg3};
  border-radius: 18px;
  background: ${({theme:e})=>e.colors.bg1};
  color: ${({theme:e})=>e.colors.text2};
  font-size: 0.9rem;
  line-height: 1.5;
  text-align: center;
`,_t=e=>!e||!Number.isFinite(e)?"—":`$${new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:e<.01?8:5}).format(e)}`,Ut=e=>e===void 0||!Number.isFinite(e)?"—":new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",notation:"compact",maximumFractionDigits:2}).format(e),Oe=e=>e===void 0?"—":Number(z(e,18)).toLocaleString("en-US",{maximumFractionDigits:4});function Rt(){const{pizzaUsdPrice:e,farmTvlUsd:s,pizzaToCollect:k,pizzaWalletBalance:i,farms:a,isBsc:f,farmDataLoading:g}=Ct();return t.jsxs(zt,{children:[t.jsxs(St,{"aria-label":"Pizza Farm overview",children:[t.jsxs(jt,{children:[t.jsx(It,{children:t.jsx(ye,{currency:lt,size:"48px"})}),t.jsxs($t,{children:[t.jsx(Dt,{children:"CheeseSwap Farms"}),t.jsx("h1",{children:"Pizza Farm"}),t.jsx("p",{children:"Stake liquidity tokens and earn PIZZA rewards."})]})]}),t.jsxs(ae,{children:[t.jsx("span",{children:"PIZZA price"}),t.jsx("strong",{children:_t(e)})]}),t.jsxs(ae,{children:[t.jsx("span",{children:"Farm TVL"}),t.jsx("strong",{children:Ut(s)})]}),t.jsxs(ae,{children:[t.jsx("span",{children:"PIZZA to collect"}),t.jsx("strong",{children:Oe(k)})]}),t.jsxs(ae,{children:[t.jsx("span",{children:"PIZZA on wallet"}),t.jsx("strong",{children:Oe(i)})]})]}),t.jsx(Et,{children:"Live metrics are estimates from BNB Chain. APR is annualized from current farm emissions and allocation."}),t.jsxs(Ft,{"aria-label":"Active Pizza farms",children:[t.jsxs(Mt,{children:[t.jsxs("div",{children:[t.jsx("h2",{children:"Active farms"}),t.jsx("p",{children:"Stake LP tokens to earn PIZZA. Connect your CheeseSwap wallet to manage a position."})]}),a&&t.jsxs("span",{children:[a.length," ",a.length===1?"farm":"farms"]})]}),f?g||a===void 0?t.jsx(xe,{children:g?"Loading live farm data…":"Farm data is currently unavailable."}):a.length===0?t.jsx(xe,{children:"There are no active Pizza farms at the moment."}):t.jsx(Zt,{children:a.map(h=>t.jsx(At,{farm:h},h.pid))}):t.jsx(xe,{children:"Connect your wallet and switch to BNB Chain to view and manage Pizza Farm positions."})]})]})}export{Rt as default};
