import{f as ve,bu as dt,ag as pt,ab as ut,bv as mt,r as k,bw as gt,bb as xt,bH as ht,bz as ft,j as t,O as bt,bx as N,L as kt,q as i,by as wt,bA as vt,bB as $,bC as he,bD as qe,bE as Qe,bF as At,bG as St}from"./index-Ejy49Tnx.js";const et=56,O="0xB8c0B207a2eC0FB7011FAF2F5d7Fb98D2222fF98",C={MANGO:"0x3D29cdB00CB183a0aEcEEa4fB73F55E1450af3d4",WBNB:"0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c",BUSD:"0xe9e7CEA3DedcA5984780Bafc599bD69ADd087D56",USDT:"0x55d398326f99059fF775485246999027B3197955",CHS:"0xaDD8A06fd58761A5047426e160B2B88AD3B9D464",PIZZA:"0x2cc26dd730F548dc4ac291ae7D84a0C96980d2cB",KITTY:"0x5b4963B964bAc5C2Db83e53ffFe46E0cb83a1346",PUP:"0x74E39070a40ce9eD64dC60CE51127b9394711EE2",ETH:"0x2170Ed0880ac9A755fd29B2688956BD959F933F8"},R=[{kind:"lp",pid:0,pair:"0xE5fE53149A278aF40ACb04334c4140eE7444BE4B",tokens:["MANGO","BUSD"]},{kind:"lp",pid:1,pair:"0xB0361a92E2646F9F11f1670484f09D585fe4a419",tokens:["MANGO","WBNB"]},{kind:"lp",pid:18,pair:"0xc4b3561619d37Bf1c44e303e480F14f7b9A34C4e",tokens:["KITTY","MANGO"]},{kind:"lp",pid:21,pair:"0x8E1D5fD5c3c390877615366398bF8B1C85dE8ACd",tokens:["PUP","MANGO"]},{kind:"lp",pid:10,pair:"0x4aB5135A7f7A814a67a3F0638e42F55C7caE2F69",tokens:["MANGO","USDT"]},{kind:"lp",pid:4,pair:"0xF63c29444fdE98d8227088Cd4AEb48E33B6b0000",tokens:["MANGO","CHS"]},{kind:"lp",pid:5,pair:"0x80bEC1095372cE1A01e3ACd2A5B5eC3140DdFA20",tokens:["MANGO","PIZZA"]},{kind:"lp",pid:2,pair:"0xF455f6f7988B752F75488E2CCcC030346d0Cac72",tokens:["WBNB","BUSD"]},{kind:"lp",pid:6,pair:"0x7d1a03b432c5f04A426F4Eaf41037fe8Dd695b89",tokens:["ETH","BUSD"]},{kind:"lp",pid:7,pair:"0xcfD63197d764cd70d07bB607e6367Ae0E869BaDD",tokens:["USDT","WBNB"]},{kind:"single",pid:11,token:"MANGO"},{kind:"single",pid:20,token:"KITTY"}],Bt=10512e3,tt=["function totalAllocPoint() view returns (uint256)","function mangoPerBlock() view returns (uint256)","function poolInfo(uint256 pid) view returns (address lpToken, uint256 allocPoint, uint256 lastRewardBlock, uint256 accMangoPerShare, uint16 depositFeeBP)","function userInfo(uint256 pid, address user) view returns (uint256 amount, uint256 rewardDebt)","function pendingMango(uint256 pid, address user) view returns (uint256)","function deposit(uint256 pid, uint256 amount)","function withdraw(uint256 pid, uint256 amount)"],yt=i.article`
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
`,jt=i.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
`,Ct=i.div`
  display: flex;
  flex: 0 0 52px;
  align-items: center;

  > div + div {
    margin-left: -13px;
    outline: 3px solid ${({theme:e})=>e.colors.bg1};
    border-radius: 50%;
  }
`,Mt=i.div`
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
`,Ft=i.span`
  margin-left: auto;
  padding: 6px 9px;
  border-radius: 999px;
  background: ${({theme:e})=>e.colors.primary6};
  color: ${({theme:e})=>e.colors.primaryText1};
  font-size: 0.67rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`,$t=i.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 22px;
`,Ve=i.div`
  min-width: 0;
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
`,fe=i.div`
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
`,Nt=i.label`
  display: block;
  margin-top: 18px;
  color: ${({theme:e})=>e.colors.text2};
  font-size: 0.75rem;
  font-weight: 700;
`,Et=i.div`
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
`,Dt=i.div`
  margin-top: 6px;
  color: ${({theme:e})=>e.colors.text3};
  font-size: 0.72rem;
  text-align: right;
`,Tt=i.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px;
  margin-top: 16px;
`,Z=i.button`
  min-height: 42px;
  padding: 0 12px;
  border: 1px solid ${({$primary:e,theme:o})=>e?o.colors.primary1:o.colors.bg3};
  border-radius: 11px;
  background: ${({$primary:e,theme:o})=>e?o.colors.primary1:o.colors.bg2};
  color: ${({$primary:e,theme:o})=>e?o.colors.white:o.colors.text1};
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
`,It=i.div`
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
`,Ot=i.p`
  margin: 12px 0 0;
  color: ${({theme:e})=>e.colors.red1};
  font-size: 0.75rem;
  line-height: 1.4;
  overflow-wrap: anywhere;
`,be=e=>Number(N(e,18)).toLocaleString("en-US",{maximumFractionDigits:4}),Lt=e=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",notation:"compact",maximumFractionDigits:2}).format(e);function Ut({farm:e}){const{account:o}=ve(),{chainId:b,isWrongNetwork:r,signer:m,switchNetwork:a}=dt(),B=pt(),w=ut(),p=mt(e.stakeTokenAddress),[d,c]=k.useState(""),[s,v]=k.useState(null),[A,u]=k.useState(null),l=k.useMemo(()=>{try{return d?gt(d,18):0n}catch{return 0n}},[d]),M=k.useMemo(()=>e.tokenSymbols.map(g=>new xt(ht.MAINNET,C[g],18,g)),[e.tokenSymbols]),E=l>0n&&l<=e.walletBalance,Y=l>0n&&e.allowance<l,_=b===et&&!r,D=async(g,ae)=>{u(null),v(g);try{const P=await ae();B(P,{summary:g}),c("")}catch(P){u(P instanceof Error?P.message:"Transaction failed. Check your wallet for details.")}finally{v(null)}},L=()=>{if(!(!p||!E))return D(`Approve ${e.tokenSymbols.join("/")} farm token`,async()=>p.approve(O,wt))},y=k.useMemo(()=>m?new ft(O,tt,m):null,[m]),q=()=>{if(!(!y||!E))return D(`Stake ${e.tokenSymbols.join("/")} farm`,async()=>y.deposit(e.pid,l))},T=()=>{if(!(!y||l<=0n||l>e.stakedBalance))return D(`Withdraw ${e.tokenSymbols.join("/")} farm`,async()=>y.withdraw(e.pid,l))},ie=()=>{if(!(!y||e.pendingRewards===0n))return D(`Harvest MANGO from farm ${e.pid}`,async()=>y.deposit(e.pid,0n))},U=async()=>{u(null),v("Switch network");try{await a()}catch(g){u(g instanceof Error?g.message:"Unable to switch network.")}finally{v(null)}},G=e.tokenSymbols.join(" / "),z=e.tokenSymbols[0],se=e.tokenSymbols[1];return t.jsxs(yt,{children:[t.jsxs(jt,{children:[t.jsx(Ct,{children:M.map(g=>t.jsx("div",{children:t.jsx(bt,{currency:g,size:"34px"})},g.address))}),t.jsxs(Mt,{children:[t.jsx("strong",{children:G}),t.jsx("span",{children:e.kind==="lp"?"Liquidity provider farm":"Single-token farm"})]}),t.jsx(Ft,{children:"Live"})]}),t.jsxs($t,{children:[t.jsxs(Ve,{children:[t.jsx("span",{children:"APR"}),t.jsxs("strong",{children:[e.apr.toLocaleString("en-US",{maximumFractionDigits:2}),"%"]})]}),t.jsxs(Ve,{children:[t.jsx("span",{children:"Farm TVL"}),t.jsx("strong",{children:Lt(e.tvlUsd)})]})]}),t.jsxs(fe,{children:[t.jsxs("span",{children:["Your staked ",e.kind==="lp"?"LP":e.tokenSymbols[0]]}),t.jsx("strong",{children:be(e.stakedBalance)})]}),t.jsxs(fe,{children:[t.jsx("span",{children:"Pending MANGO"}),t.jsx("strong",{children:be(e.pendingRewards)})]}),t.jsxs(fe,{children:[t.jsx("span",{children:"Deposit fee"}),t.jsxs("strong",{children:[(e.depositFeeBps/100).toLocaleString("en-US",{maximumFractionDigits:2}),"%"]})]}),o&&_&&t.jsxs(t.Fragment,{children:[t.jsx(Nt,{htmlFor:`mango-farm-amount-${e.pid}`,children:"Stake or withdraw amount"}),t.jsxs(Et,{children:[t.jsx("input",{id:`mango-farm-amount-${e.pid}`,inputMode:"decimal",onChange:g=>c(g.target.value),placeholder:"0.0",value:d}),t.jsx("button",{type:"button",onClick:()=>c(N(e.walletBalance,18)),children:"MAX"})]}),t.jsxs(Dt,{children:["Available: ",be(e.walletBalance)]})]}),o?_?t.jsxs(Tt,{children:[Y?t.jsx(Z,{$primary:!0,disabled:!E||s!==null,onClick:L,children:s??"Approve token"}):t.jsx(Z,{$primary:!0,disabled:!E||s!==null,onClick:q,children:s??"Stake"}),t.jsx(Z,{disabled:l<=0n||l>e.stakedBalance||s!==null,onClick:T,children:"Unstake"}),t.jsx(Z,{disabled:e.pendingRewards===0n||s!==null,onClick:ie,children:"Harvest MANGO"})]}):t.jsx(Z,{$primary:!0,disabled:s!==null,onClick:U,children:s==="Switch network"?"Switching…":"Switch to BNB Chain"}):t.jsx(Z,{$primary:!0,onClick:w,children:"Connect wallet"}),A&&t.jsx(Ot,{role:"alert",children:A}),t.jsxs(It,{children:[e.kind==="lp"&&se?t.jsx(kt,{to:`/add/${C[z]}/${C[se]}`,children:"Add liquidity"}):t.jsx("a",{href:`https://bscscan.com/token/${e.stakeTokenAddress}`,target:"_blank",rel:"noopener noreferrer",children:"View token"}),t.jsx("a",{href:`https://bscscan.com/${e.kind==="lp"?"address":"token"}/${e.kind==="lp"?e.pair:e.stakeTokenAddress}`,target:"_blank",rel:"noopener noreferrer",children:"View on BscScan"})]})]})}const Pt="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='%23f2ce36'%20d='M61.7%2032.2c-.9%204.8-3.1%209.3-5.6%2013.4-7.7%2012.7-22.4%2015.7-36.6%2016-3.9.1-7.9.1-11.6-1.3C6.9%2060%201%2057%20.1%2052.1c-.8-4.4%202.9-6.7%207.2-13.5%207.4-11.6%203.6-15.7%2010.8-25%202.6-3.4%206.5-8.4%2013.4-10.4%208.2-2.3%2017.3.7%2023.1%206.4%205.1%205%208.2%2014.3%207.3%2021.2-.1.5-.1.9-.2%201.4Z'/%3e%3cpath%20fill='%23fff'%20opacity='.15'%20d='M45.8%2014.9c-5.3.7-10.4%202.6-14.7%205.6-1.5%201-3.5%202.2-5%201.1-.4-.3-.7-.8-.9-1.2-1.3-3%20.7-6.3%203.1-8.4C32.9%208%2039.4%206.3%2045.4%207.5c7.3%201.4%208.3%206.4.4%207.4Z'/%3e%3cpath%20fill='%23c67640'%20d='M56.8%2013.8c.5-.8%202.4-1.7%203.2-.8.1.1.2.3.2.4.1.3.2.6.2.9-.1.7-1.6.8-2.2%201.2-.1.1-.3.1-.4.2-.2%200-.4-.1-.5-.3-.4-.6-.5-1.2-.3-1.6Z'/%3e%3cpath%20fill='%232a9e3a'%20d='M54.7%2020c-1.9%206-1.6%2012.7.1%2018.8%201.8%206.2%205%2011.9%208.9%2017-1.3-6.9-.1-14%20.2-21%20.2-4.8-.2-9.8-2.1-14.3-.5-1.2-2.2-5.4-3.7-5.6-1.6-.1-3%203.9-3.4%205.1Z'/%3e%3cpath%20fill='%233dad55'%20d='M58.2%2015c-1.5-.8-3.2%204.2-3.5%205-1.9%206-1.6%2012.7.1%2018.8%201.7%206%204.9%2011.9%208.8%2016.9-.9-1.1-.9-2.5-1.3-3.8-.5-1.4-1-2.9-1.5-4.4-2.1-6.9-2.6-14.2-2.2-21.3.1-1.9.3-3.7.4-5.6%200-1%200-1.9-.1-2.9-.1-.5-.1-2.4-.7-2.7Z'/%3e%3c/svg%3e",ke=new Qe(At),K=new Qe(St),Rt=tt,nt=Object.values(C),_t=R.map(({pid:e})=>[e]),Gt=new Set([C.BUSD,C.USDT].map(e=>e.toLowerCase()));function re(e,o){return o.get(e.toLowerCase())}function zt(e,o){const b=new Map(Array.from(Gt,r=>[r,1]));for(let r=0;r<nt.length;r+=1){let m=!1;if(e.forEach(({token0:a,token1:B,reserve0:w,reserve1:p})=>{const d=a.toLowerCase(),c=B.toLowerCase(),s=re(d,o),v=re(c,o);if(s===void 0||v===void 0)return;const A=Number(N(w,s)),u=Number(N(p,v));if(A<=0||u<=0||!Number.isFinite(A)||!Number.isFinite(u))return;const l=b.get(d),M=b.get(c);l!==void 0&&M===void 0?(b.set(c,l*A/u),m=!0):M!==void 0&&l===void 0&&(b.set(d,M*u/A),m=!0)}),!m)break}return b}function Wt(){var P,Ae,Se;const{account:e,chainId:o,library:b}=ve(),r=o===et,m=k.useMemo(()=>!r||!b?null:vt(O,Rt,b),[r,b]),a=R.filter(n=>n.kind==="lp"),B=a.map(n=>n.kind==="lp"?n.pair:void 0),w=$(r?B:[],ke,"getReserves"),p=$(r?B:[],ke,"token0"),d=$(r?B:[],ke,"token1"),c=$(r?B:[],K,"totalSupply"),s=he(m,"poolInfo",r?_t:[]),v=qe(m,"totalAllocPoint"),A=qe(m,"mangoPerBlock"),u=R.map((n,f)=>{var h,S;const x=(S=(h=s[f])==null?void 0:h.result)==null?void 0:S[0];return(x==null?void 0:x.toString())||(n.kind==="lp"?n.pair:C[n.token])}),l=Array.from(new Set([...nt,...u.map(n=>n.toLowerCase())])),M=$(r?l:[],K,"decimals"),E=$(r?u:[],K,"balanceOf",[O]),Y=$(r&&e?u:[],K,"balanceOf",[e??O]),_=$(r&&e?u:[],K,"allowance",[e??O,O]),D=he(m,"userInfo",r&&e?R.map(({pid:n})=>[n,e]):[]),L=he(m,"pendingMango",r&&e?R.map(({pid:n})=>[n,e]):[]),y=$(r&&e?[C.MANGO]:[],K,"balanceOf",[e??O]),q=r&&[...w,...p,...d,...c,...s,...M,...E,v,A,...e?[...Y,..._,...D,...L,...y]:[]].some(n=>n.loading),T=k.useMemo(()=>{const n=new Map;return l.forEach((f,x)=>{var S,I;const h=(I=(S=M[x])==null?void 0:S.result)==null?void 0:I[0];h!==void 0&&n.set(f.toLowerCase(),Number(h))}),n},[l,M]),ie=k.useMemo(()=>{const n=[];return a.forEach((f,x)=>{var V,X,J,Q,ee;const h=(V=w[x])==null?void 0:V.result,S=(J=(X=p[x])==null?void 0:X.result)==null?void 0:J[0],I=(ee=(Q=d[x])==null?void 0:Q.result)==null?void 0:ee[0];!h||!S||!I||n.push({token0:String(S),token1:String(I),reserve0:BigInt(h[0].toString()),reserve1:BigInt(h[1].toString())})}),n},[a,w,p,d]),U=k.useMemo(()=>zt(ie,T),[ie,T]),G=U.get(C.MANGO.toLowerCase()),z=k.useMemo(()=>{var S,I,V,X,J,Q,ee,Be,ye,je,Ce,Me,Fe,$e,Ne,Ee,De,Te,Ie,Oe,Le,Ue,Pe;if(!r||q||G===void 0)return;const n=BigInt(((I=(S=v.result)==null?void 0:S[0])==null?void 0:I.toString())??"0"),f=(V=A.result)==null?void 0:V[0];if(n===0n||f===void 0)return;const x=Number(N(f,18));if(!Number.isFinite(x))return;const h=[];for(let j=0;j<R.length;j+=1){const F=R[j],me=(X=s[j])==null?void 0:X.result;if(!me)return;const Re=BigInt(me[1].toString());if(Re===0n)continue;const _e=u[j].toLowerCase(),Ge=re(_e,T),ge=(Q=(J=E[j])==null?void 0:J.result)==null?void 0:Q[0];if(Ge===void 0||ge===void 0)return;let te,xe;if(F.kind==="lp"){const W=a.findIndex(lt=>lt.pid===F.pid),H=(ee=w[W])==null?void 0:ee.result,ne=(je=(ye=(Be=p[W])==null?void 0:Be.result)==null?void 0:ye[0])==null?void 0:je.toString().toLowerCase(),oe=(Fe=(Me=(Ce=d[W])==null?void 0:Ce.result)==null?void 0:Me[0])==null?void 0:Fe.toString().toLowerCase(),ze=(Ne=($e=c[W])==null?void 0:$e.result)==null?void 0:Ne[0],We=ze===void 0?0:Number(ze),it=Number(ge),He=ne?U.get(ne):void 0,Ze=oe?U.get(oe):void 0,Ke=ne?re(ne,T):void 0,Ye=oe?re(oe,T):void 0;if(!H||!ne||!oe||He===void 0||Ze===void 0||Ke===void 0||Ye===void 0||We===0)return;const st=it/We,at=Number(N(BigInt(H[0].toString()),Ke))*He,ct=Number(N(BigInt(H[1].toString()),Ye))*Ze;te=(at+ct)*st,xe=F.tokens.slice()}else{const W=C[F.token].toLowerCase(),H=U.get(W);if(H===void 0)return;te=Number(N(BigInt(ge.toString()),Ge))*H,xe=[F.token]}const ot=x*Number(Re)*Bt*G/Number(n),rt=te>0?ot/te*100:0,ce=e?(De=(Ee=D[j])==null?void 0:Ee.result)==null?void 0:De[0]:void 0,le=e?(Ie=(Te=L[j])==null?void 0:Te.result)==null?void 0:Ie[0]:void 0,de=e?(Le=(Oe=Y[j])==null?void 0:Oe.result)==null?void 0:Le[0]:void 0,pe=e?(Pe=(Ue=_[j])==null?void 0:Ue.result)==null?void 0:Pe[0]:void 0;if(e&&(ce===void 0||le===void 0||de===void 0||pe===void 0))return;h.push({pid:F.pid,kind:F.kind,pair:F.kind==="lp"?F.pair:void 0,tokenSymbols:xe,stakeTokenAddress:_e,tvlUsd:te,apr:rt,depositFeeBps:Number(me[4]),stakedBalance:BigInt((ce==null?void 0:ce.toString())??"0"),pendingRewards:BigInt((le==null?void 0:le.toString())??"0"),walletBalance:BigInt((de==null?void 0:de.toString())??"0"),allowance:BigInt((pe==null?void 0:pe.toString())??"0")})}return h},[_,e,T,E,q,r,c,G,A.result,L,s,a,w,u,p,d,U,v.result,D,Y]),se=z==null?void 0:z.reduce((n,f)=>n+f.tvlUsd,0),g=r&&e&&L.every(n=>{var f;return!n.loading&&((f=n.result)==null?void 0:f[0])!==void 0})?L.reduce((n,f)=>{var x,h;return n+BigInt(((h=(x=f.result)==null?void 0:x[0])==null?void 0:h.toString())??"0")},0n):void 0,ae=r&&e&&!((P=y[0])!=null&&P.loading)?(Se=(Ae=y[0])==null?void 0:Ae.result)==null?void 0:Se[0]:void 0;return{mangoUsdPrice:G,farmTvlUsd:se,mangoToCollect:g,mangoWalletBalance:ae===void 0?void 0:BigInt(ae.toString()),farms:z,isBsc:r,farmDataLoading:q}}const Ht=i.main`
  width: min(1120px, 100%);
  margin: 0 auto;
  padding: 20px 16px 48px;
  color: ${({theme:e})=>e.colors.text1};
`,Zt=i.section`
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
`,Kt=i.div`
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
`,Yt=i.div`
  display: grid;
  place-items: center;
  flex: 0 0 72px;
  width: 72px;
  height: 72px;
  border: 1px solid ${({theme:e})=>e.colors.bg3};
  border-radius: 20px;
  background: ${({theme:e})=>e.colors.bg2};
  box-shadow: inset 0 1px 0 ${({theme:e})=>e.colors.bg1};

  img {
    width: 52px;
    height: 52px;
  }

  ${({theme:e})=>e.mediaWidth.upToSmall`
    flex-basis: 60px;
    width: 60px;
    height: 60px;
    border-radius: 17px;

    img {
      width: 44px;
      height: 44px;
    }
  `}
`,qt=i.div`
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
`,Vt=i.span`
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
`,ue=i.div`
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
`,Xt=i.section`
  margin-top: 40px;
`,Jt=i.div`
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
    line-height: 1.5;
  }

  @media (max-width: 560px) {
    align-items: flex-start;
    flex-direction: column;
  }
`,Qt=i.span`
  flex: 0 0 auto;
  padding: 6px 10px;
  border-radius: 999px;
  background: ${({theme:e})=>e.colors.bg2};
  color: ${({theme:e})=>e.colors.text2};
  font-size: 0.72rem;
  font-weight: 800;
`,en=i.div`
  display: flex;
  gap: 6px;
  margin: 0 2px 16px;
`,Xe=i.button`
  padding: 8px 13px;
  border: 1px solid ${({$active:e,theme:o})=>e?o.colors.primary1:o.colors.bg3};
  border-radius: 999px;
  background: ${({$active:e,theme:o})=>e?o.colors.primary6:o.colors.bg1};
  color: ${({$active:e,theme:o})=>e?o.colors.primaryText1:o.colors.text2};
  cursor: pointer;
  font-size: 0.76rem;
  font-weight: 800;
`,tn=i.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  align-items: stretch;
  gap: 16px;
`,we=i.div`
  padding: 30px 22px;
  border: 1px solid ${({theme:e})=>e.colors.bg3};
  border-radius: 18px;
  background: ${({theme:e})=>e.colors.bg1};
  color: ${({theme:e})=>e.colors.text2};
  font-size: 0.9rem;
  line-height: 1.5;
  text-align: center;
`,nn=e=>!e||!Number.isFinite(e)?"—":`$${new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:e<.01?8:5}).format(e)}`,on=e=>e===void 0||!Number.isFinite(e)?"—":new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",notation:"compact",maximumFractionDigits:2}).format(e),Je=e=>e===void 0?"—":Number(N(e,18)).toLocaleString("en-US",{maximumFractionDigits:4});function sn(){const{account:e}=ve(),{mangoUsdPrice:o,farmTvlUsd:b,mangoToCollect:r,mangoWalletBalance:m,farms:a,isBsc:B,farmDataLoading:w}=Wt(),[p,d]=k.useState(!1),c=k.useMemo(()=>a==null?void 0:a.filter(s=>!p||s.stakedBalance>0n),[a,p]);return t.jsxs(Ht,{children:[t.jsxs(Zt,{"aria-label":"Mango Farm overview",children:[t.jsxs(Kt,{children:[t.jsx(Yt,{children:t.jsx("img",{src:Pt,alt:"MANGO logo"})}),t.jsxs(qt,{children:[t.jsx(Vt,{children:"CheeseSwap Farms"}),t.jsx("h1",{children:"Mango Farm"}),t.jsx("p",{children:"Stake liquidity or MANGO tokens to earn MANGO rewards."})]})]}),t.jsxs(ue,{children:[t.jsx("span",{children:"MANGO price"}),t.jsx("strong",{children:nn(o)})]}),t.jsxs(ue,{children:[t.jsx("span",{children:"Farm TVL"}),t.jsx("strong",{children:on(b)})]}),t.jsxs(ue,{children:[t.jsx("span",{children:"MANGO to collect"}),t.jsx("strong",{children:Je(r)})]}),t.jsxs(ue,{children:[t.jsx("span",{children:"MANGO on wallet"}),t.jsx("strong",{children:Je(m)})]})]}),t.jsxs(Xt,{"aria-label":"Mango farms",children:[t.jsxs(Jt,{children:[t.jsxs("div",{children:[t.jsx("h2",{children:"Active farms"}),t.jsx("p",{children:"Stake to earn MANGO. Connect your CheeseSwap wallet to manage a position."})]}),a&&t.jsxs(Qt,{children:[a.length," ",a.length===1?"farm":"farms"]})]}),e&&t.jsxs(en,{children:[t.jsx(Xe,{type:"button",$active:!p,onClick:()=>d(!1),children:"All farms"}),t.jsx(Xe,{type:"button",$active:p,onClick:()=>d(!0),children:"My farms"})]}),B?w||a===void 0?t.jsx(we,{children:w?"Loading live farm data…":"Mango Farm data is currently unavailable."}):(c==null?void 0:c.length)===0?t.jsx(we,{children:p?"You do not have any active Mango Farm positions.":"There are no active Mango farms."}):t.jsx(tn,{children:c==null?void 0:c.map(s=>t.jsx(Ut,{farm:s},s.pid))}):t.jsx(we,{children:"Switch your wallet to BNB Chain to view and manage Mango Farm positions."})]})]})}export{sn as default};
