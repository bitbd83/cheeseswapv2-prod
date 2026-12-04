import{a as he,bn as mt,a9 as xt,a4 as gt,bo as ft,r as v,bp as ht,b4 as Ze,bA as et,bs as bt,j as t,z as tt,bq as M,L as wt,q as r,br as vt,bt as kt,bu as F,bv as me,bw as Ve,bx as ot,by as yt,bz as St}from"./index-bk8dhk9b.js";const nt=56,N="0x2fE9263BF105095e16167C093C4d28140e936E1b",I={KIWI:"0xCfDf8A80fECAeeCC144fa74c0Df8691BFd0e26e3",WBNB:"0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c",BUSD:"0xe9e7CEA3DedcA5984780Bafc599bD69ADd087D56",USDT:"0x55d398326f99059fF775485246999027B3197955",USDC:"0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d",CHS:"0xaDD8A06fd58761A5047426e160B2B88AD3B9D464",PUP:"0x74E39070a40ce9eD64dC60CE51127b9394711EE2",MANGO:"0x3D29cdB00CB183a0aEcEEa4fB73F55E1450af3d4"},K=[{pid:1,pair:"0xDf8481f4ffb688d940f59F839c2613cc6C40a79E"},{pid:7,pair:"0x8E1D5fD5c3c390877615366398bF8B1C85dE8ACd"},{pid:2,pair:"0x6254C5be216B7E17ff27E82d06e96BAdF799885B"},{pid:3,pair:"0xab2c09F73FB62B033C6B5CfDb929C422033B0619"},{pid:4,pair:"0xaC8532CD60CF37440e00c86c0EFDe31C1Dbcf099"},{pid:6,pair:"0xF5Cfb60d7265f423736cF69b20953AC745d8d223"},{pid:5,pair:"0xcfD63197d764cd70d07bB607e6367Ae0E869BaDD"}],Z=[...K.map(({pair:e})=>e),"0x4aB5135A7f7A814a67a3F0638e42F55C7caE2F69"],Ct=10512e3,rt=["function totalAllocPoint() view returns (uint256)","function kiwiPerBlock() view returns (uint256)","function poolInfo(uint256 pid) view returns (address lpToken, uint256 allocPoint, uint256 lastRewardBlock, uint256 accKiwiPerShare)","function userInfo(uint256 pid, address user) view returns (uint256 amount, uint256 rewardDebt)","function pendingKiwi(uint256 pid, address user) view returns (uint256)","function deposit(uint256 pid, uint256 amount)","function withdraw(uint256 pid, uint256 amount)"],jt=r.article`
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
`,It=r.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
`,Bt=r.div`
  display: flex;
  flex: 0 0 52px;
  align-items: center;

  > div + div {
    margin-left: -13px;
    outline: 3px solid ${({theme:e})=>e.colors.bg1};
    border-radius: 50%;
  }
`,At=r.div`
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
`,$t=r.span`
  margin-left: auto;
  padding: 6px 9px;
  border-radius: 999px;
  background: ${({theme:e})=>e.colors.primary6};
  color: ${({theme:e})=>e.colors.primaryText1};
  font-size: 0.67rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`,Ft=r.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 22px;
`,Ye=r.div`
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
`,Ge=r.div`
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
`,Et=r.label`
  display: block;
  margin-top: 18px;
  color: ${({theme:e})=>e.colors.text2};
  font-size: 0.75rem;
  font-weight: 700;
`,Dt=r.div`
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
`,Tt=r.div`
  margin-top: 6px;
  color: ${({theme:e})=>e.colors.text3};
  font-size: 0.72rem;
  text-align: right;
`,Nt=r.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px;
  margin-top: 16px;
`,O=r.button`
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
`,Kt=r.div`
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
`,Mt=r.p`
  margin: 12px 0 0;
  color: ${({theme:e})=>e.colors.red1};
  font-size: 0.75rem;
  line-height: 1.4;
  overflow-wrap: anywhere;
`,xe=e=>Number(M(e,18)).toLocaleString("en-US",{maximumFractionDigits:4}),Wt=e=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",notation:"compact",maximumFractionDigits:2}).format(e);function Lt({farm:e}){const{account:o}=he(),{chainId:b,isWrongNetwork:n,signer:p,switchNetwork:g}=mt(),y=xt(),k=gt(),l=ft(e.stakeTokenAddress),[u,a]=v.useState(""),[s,S]=v.useState(null),[f,w]=v.useState(null),c=v.useMemo(()=>{try{return u?ht(u,18):0n}catch{return 0n}},[u]),$=v.useMemo(()=>e.tokenSymbols.map(d=>new Ze(et.MAINNET,I[d],18,d)),[e.tokenSymbols]),E=c>0n&&c<=e.walletBalance,H=c>0n&&e.allowance<c,_=b===nt&&!n,B=async(d,te)=>{w(null),S(d);try{const W=await te();y(W,{summary:d}),a("")}catch(W){w(W instanceof Error?W.message:"Transaction failed. Check your wallet for details.")}finally{S(null)}},V=()=>{if(!(!l||!E))return B(`Approve ${e.tokenSymbols.join("/")} farm token`,async()=>l.approve(N,vt))},A=v.useMemo(()=>p?new bt(N,rt,p):null,[p]),D=()=>{if(!(!A||!E))return B(`Stake ${e.tokenSymbols.join("/")} farm`,async()=>A.deposit(e.pid,c))},ee=()=>{if(!(!A||c<=0n||c>e.stakedBalance))return B(`Withdraw ${e.tokenSymbols.join("/")} farm`,async()=>A.withdraw(e.pid,c))},P=()=>{if(!(!A||e.pendingRewards===0n))return B(`Harvest KIWI from farm ${e.pid}`,async()=>A.deposit(e.pid,0n))},U=async()=>{w(null),S("Switch network");try{await g()}catch(d){w(d instanceof Error?d.message:"Unable to switch network.")}finally{S(null)}},z=e.tokenSymbols.join(" / "),[ae,ce]=e.tokenSymbols;return t.jsxs(jt,{children:[t.jsxs(It,{children:[t.jsx(Bt,{children:$.map(d=>t.jsx("div",{children:t.jsx(tt,{currency:d,size:"34px"})},d.address))}),t.jsxs(At,{children:[t.jsx("strong",{children:z}),t.jsx("span",{children:"Liquidity provider farm"})]}),t.jsx($t,{children:"Live"})]}),t.jsxs(Ft,{children:[t.jsxs(Ye,{children:[t.jsx("span",{children:"APR"}),t.jsxs("strong",{children:[e.apr.toLocaleString("en-US",{maximumFractionDigits:2}),"%"]})]}),t.jsxs(Ye,{children:[t.jsx("span",{children:"Farm TVL"}),t.jsx("strong",{children:Wt(e.tvlUsd)})]})]}),t.jsxs(Ge,{children:[t.jsx("span",{children:"Your staked LP"}),t.jsx("strong",{children:xe(e.stakedBalance)})]}),t.jsxs(Ge,{children:[t.jsx("span",{children:"Pending KIWI"}),t.jsx("strong",{children:xe(e.pendingRewards)})]}),o&&_&&t.jsxs(t.Fragment,{children:[t.jsx(Et,{htmlFor:`kiwi-farm-amount-${e.pid}`,children:"Stake or withdraw amount"}),t.jsxs(Dt,{children:[t.jsx("input",{id:`kiwi-farm-amount-${e.pid}`,inputMode:"decimal",onChange:d=>a(d.target.value),placeholder:"0.0",value:u}),t.jsx("button",{type:"button",onClick:()=>a(M(e.walletBalance,18)),children:"MAX"})]}),t.jsxs(Tt,{children:["Available: ",xe(e.walletBalance)]})]}),o?_?t.jsxs(Nt,{children:[H?t.jsx(O,{$primary:!0,disabled:!E||s!==null,onClick:V,children:s??"Approve token"}):t.jsx(O,{$primary:!0,disabled:!E||s!==null,onClick:D,children:s??"Stake"}),t.jsx(O,{disabled:c<=0n||c>e.stakedBalance||s!==null,onClick:ee,children:"Unstake"}),t.jsx(O,{disabled:e.pendingRewards===0n||s!==null,onClick:P,children:"Harvest KIWI"})]}):t.jsx(O,{$primary:!0,disabled:s!==null,onClick:U,children:s==="Switch network"?"Switching…":"Switch to BNB Chain"}):t.jsx(O,{$primary:!0,onClick:k,children:"Connect wallet"}),f&&t.jsx(Mt,{role:"alert",children:f}),t.jsxs(Kt,{children:[t.jsx(wt,{to:`/add/${I[ae]}/${I[ce]}`,children:"Add liquidity"}),t.jsx("a",{href:`https://bscscan.com/address/${e.pair}`,target:"_blank",rel:"noopener noreferrer",children:"View on BscScan"})]})]})}const ge=new ot(yt),q=new ot(St),it=Object.values(I),Rt=K.map(({pid:e})=>[e]),_t=new Set([I.BUSD,I.USDT,I.USDC].map(e=>e.toLowerCase())),Xe=new Map(Object.entries(I).map(([e,o])=>[o.toLowerCase(),e]));function Pt(e,o){const b=new Map(Array.from(_t,n=>[n,1]));for(let n=0;n<it.length;n+=1){let p=!1;if(e.forEach(({token0:g,token1:y,reserve0:k,reserve1:l})=>{const u=g.toLowerCase(),a=y.toLowerCase(),s=o.get(u),S=o.get(a);if(s===void 0||S===void 0)return;const f=Number(M(k,s)),w=Number(M(l,S));if(f<=0||w<=0||!Number.isFinite(f)||!Number.isFinite(w))return;const c=b.get(u),$=b.get(a);c!==void 0&&$===void 0?(b.set(a,c*f/w),p=!0):$!==void 0&&c===void 0&&(b.set(u,$*w/f),p=!0)}),!p)break}return b}function Ut(){var te,W,be;const{account:e,chainId:o,library:b}=he(),n=o===nt,p=v.useMemo(()=>!n||!b?null:kt(N,rt,b),[n,b]),g=K.map(({pair:i})=>i),y=F(n?Z:[],ge,"getReserves"),k=F(n?Z:[],ge,"token0"),l=F(n?Z:[],ge,"token1"),u=F(n?g:[],q,"totalSupply"),a=me(p,"poolInfo",n?Rt:[]),s=Ve(p,"totalAllocPoint"),S=Ve(p,"kiwiPerBlock"),f=K.map((i,h)=>{var x,C;const m=(C=(x=a[h])==null?void 0:x.result)==null?void 0:C[0];return(m==null?void 0:m.toString())||i.pair}),w=Array.from(new Set([...it,...f.map(i=>i.toLowerCase())])),c=F(n?w:[],q,"decimals"),$=F(n?f:[],q,"balanceOf",[N]),E=F(n&&e?f:[],q,"balanceOf",[e??N]),H=F(n&&e?f:[],q,"allowance",[e??N,N]),_=me(p,"userInfo",n&&e?K.map(({pid:i})=>[i,e]):[]),B=me(p,"pendingKiwi",n&&e?K.map(({pid:i})=>[i,e]):[]),V=F(n&&e?[I.KIWI]:[],q,"balanceOf",[e??N]),A=n&&[...y,...k,...l,...u,...a,...c,...$,s,S,...e?[...E,...H,..._,...B,...V]:[]].some(i=>i.loading),D=v.useMemo(()=>{const i=new Map;return w.forEach((h,m)=>{var C,T;const x=(T=(C=c[m])==null?void 0:C.result)==null?void 0:T[0];x!==void 0&&i.set(h.toLowerCase(),Number(x))}),i},[w,c]),ee=v.useMemo(()=>{const i=[];return Z.forEach((h,m)=>{var Y,G,X,J,Q;const x=(Y=y[m])==null?void 0:Y.result,C=(X=(G=k[m])==null?void 0:G.result)==null?void 0:X[0],T=(Q=(J=l[m])==null?void 0:J.result)==null?void 0:Q[0];!x||!C||!T||i.push({token0:String(C),token1:String(T),reserve0:BigInt(x[0].toString()),reserve1:BigInt(x[1].toString())})}),i},[y,k,l]),P=v.useMemo(()=>Pt(ee,D),[ee,D]),U=P.get(I.KIWI.toLowerCase()),z=v.useMemo(()=>{var C,T,Y,G,X,J,Q,we,ve,ke,ye,Se,Ce,je,Ie,Be,Ae,$e,Fe,Ee,De,Te,Ne;if(!n||A||U===void 0)return;const i=BigInt(((T=(C=s.result)==null?void 0:C[0])==null?void 0:T.toString())??"0"),h=(Y=S.result)==null?void 0:Y[0];if(i===0n||h===void 0)return;const m=Number(M(h,18));if(!Number.isFinite(m))return;const x=[];for(let j=0;j<K.length;j+=1){const le=K[j],Ke=(G=a[j])==null?void 0:G.result;if(!Ke)return;const Me=BigInt(Ke[1].toString());if(Me===0n)continue;const We=f[j].toLowerCase(),st=D.get(We),Le=(J=(X=$[j])==null?void 0:X.result)==null?void 0:J[0],de=Z.findIndex(ut=>ut.toLowerCase()===le.pair.toLowerCase()),pe=(Q=y[de])==null?void 0:Q.result,L=(ke=(ve=(we=k[de])==null?void 0:we.result)==null?void 0:ve[0])==null?void 0:ke.toString().toLowerCase(),R=(Ce=(Se=(ye=l[de])==null?void 0:ye.result)==null?void 0:Se[0])==null?void 0:Ce.toString().toLowerCase(),Re=(Ie=(je=u[j])==null?void 0:je.result)==null?void 0:Ie[0],_e=Re===void 0?0:Number(Re),Pe=L?P.get(L):void 0,Ue=R?P.get(R):void 0,ze=L?D.get(L):void 0,Oe=R?D.get(R):void 0,qe=L?Xe.get(L):void 0,He=R?Xe.get(R):void 0;if(st===void 0||Le===void 0||!pe||!L||!R||Pe===void 0||Ue===void 0||ze===void 0||Oe===void 0||!qe||!He||_e===0)return;const at=Number(Le)/_e,ct=Number(M(BigInt(pe[0].toString()),ze))*Pe,lt=Number(M(BigInt(pe[1].toString()),Oe))*Ue,ue=(ct+lt)*at,dt=m*Number(Me)*Ct*U/Number(i),pt=ue>0?dt/ue*100:0,oe=e?(Ae=(Be=_[j])==null?void 0:Be.result)==null?void 0:Ae[0]:void 0,ne=e?(Fe=($e=B[j])==null?void 0:$e.result)==null?void 0:Fe[0]:void 0,re=e?(De=(Ee=E[j])==null?void 0:Ee.result)==null?void 0:De[0]:void 0,ie=e?(Ne=(Te=H[j])==null?void 0:Te.result)==null?void 0:Ne[0]:void 0;if(e&&(oe===void 0||ne===void 0||re===void 0||ie===void 0))return;x.push({pid:le.pid,pair:le.pair,tokenSymbols:[qe,He],stakeTokenAddress:We,tvlUsd:ue,apr:pt,stakedBalance:BigInt((oe==null?void 0:oe.toString())??"0"),pendingRewards:BigInt((ne==null?void 0:ne.toString())??"0"),walletBalance:BigInt((re==null?void 0:re.toString())??"0"),allowance:BigInt((ie==null?void 0:ie.toString())??"0")})}return x},[e,H,D,$,A,n,S.result,U,u,y,k,l,B,a,f,P,s.result,_,E]),ae=z==null?void 0:z.reduce((i,h)=>i+h.tvlUsd,0),ce=n&&e&&B.every(i=>{var h;return!i.loading&&((h=i.result)==null?void 0:h[0])!==void 0})?B.reduce((i,h)=>{var m,x;return i+BigInt(((x=(m=h.result)==null?void 0:m[0])==null?void 0:x.toString())??"0")},0n):void 0,d=n&&e&&!((te=V[0])!=null&&te.loading)?(be=(W=V[0])==null?void 0:W.result)==null?void 0:be[0]:void 0;return{kiwiUsdPrice:U,farmTvlUsd:ae,kiwiToCollect:ce,kiwiWalletBalance:d===void 0?void 0:BigInt(d.toString()),farms:z,isBsc:n,farmDataLoading:A}}const zt=new Ze(et.MAINNET,I.KIWI,18,"KIWI"),Ot=r.main`
  width: min(1120px, 100%);
  margin: 0 auto;
  padding: 20px 16px 48px;
  color: ${({theme:e})=>e.colors.text1};
`,qt=r.section`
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
`,Ht=r.div`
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
`,Vt=r.div`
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
`,Yt=r.div`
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
`,Gt=r.span`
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
`,se=r.div`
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
`,Xt=r.section`
  margin-top: 40px;
`,Jt=r.div`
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
`,Qt=r.span`
  flex: 0 0 auto;
  padding: 6px 10px;
  border-radius: 999px;
  background: ${({theme:e})=>e.colors.bg2};
  color: ${({theme:e})=>e.colors.text2};
  font-size: 0.72rem;
  font-weight: 800;
`,Zt=r.div`
  display: flex;
  gap: 6px;
  margin: 0 2px 16px;
`,Je=r.button`
  padding: 8px 13px;
  border: 1px solid ${({$active:e,theme:o})=>e?o.colors.primary1:o.colors.bg3};
  border-radius: 999px;
  background: ${({$active:e,theme:o})=>e?o.colors.primary6:o.colors.bg1};
  color: ${({$active:e,theme:o})=>e?o.colors.primaryText1:o.colors.text2};
  cursor: pointer;
  font-size: 0.76rem;
  font-weight: 800;
`,eo=r.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  align-items: stretch;
  gap: 16px;
`,fe=r.div`
  padding: 30px 22px;
  border: 1px solid ${({theme:e})=>e.colors.bg3};
  border-radius: 18px;
  background: ${({theme:e})=>e.colors.bg1};
  color: ${({theme:e})=>e.colors.text2};
  font-size: 0.9rem;
  line-height: 1.5;
  text-align: center;
`,to=e=>!e||!Number.isFinite(e)?"—":`$${new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:e<.01?8:5}).format(e)}`,oo=e=>e===void 0||!Number.isFinite(e)?"—":new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",notation:"compact",maximumFractionDigits:2}).format(e),Qe=e=>e===void 0?"—":Number(M(e,18)).toLocaleString("en-US",{maximumFractionDigits:4});function ro(){const{account:e}=he(),{kiwiUsdPrice:o,farmTvlUsd:b,kiwiToCollect:n,kiwiWalletBalance:p,farms:g,isBsc:y,farmDataLoading:k}=Ut(),[l,u]=v.useState(!1),a=v.useMemo(()=>g==null?void 0:g.filter(s=>!l||s.stakedBalance>0n),[g,l]);return t.jsxs(Ot,{children:[t.jsxs(qt,{"aria-label":"Kiwi Farm overview",children:[t.jsxs(Ht,{children:[t.jsx(Vt,{children:t.jsx(tt,{currency:zt,size:"52px"})}),t.jsxs(Yt,{children:[t.jsx(Gt,{children:"CheeseSwap Farms"}),t.jsx("h1",{children:"Kiwi Farm"}),t.jsx("p",{children:"Stake liquidity tokens to earn KIWI rewards."})]})]}),t.jsxs(se,{children:[t.jsx("span",{children:"KIWI price"}),t.jsx("strong",{children:to(o)})]}),t.jsxs(se,{children:[t.jsx("span",{children:"Farm TVL"}),t.jsx("strong",{children:oo(b)})]}),t.jsxs(se,{children:[t.jsx("span",{children:"KIWI to collect"}),t.jsx("strong",{children:Qe(n)})]}),t.jsxs(se,{children:[t.jsx("span",{children:"KIWI on wallet"}),t.jsx("strong",{children:Qe(p)})]})]}),t.jsxs(Xt,{"aria-label":"Kiwi farms",children:[t.jsxs(Jt,{children:[t.jsxs("div",{children:[t.jsx("h2",{children:"Active farms"}),t.jsx("p",{children:"Stake liquidity tokens to earn KIWI. Connect your CheeseSwap wallet to manage a position."})]}),g&&t.jsxs(Qt,{children:[g.length," ",g.length===1?"farm":"farms"]})]}),e&&t.jsxs(Zt,{children:[t.jsx(Je,{type:"button",$active:!l,onClick:()=>u(!1),children:"All farms"}),t.jsx(Je,{type:"button",$active:l,onClick:()=>u(!0),children:"My farms"})]}),y?k||g===void 0?t.jsx(fe,{children:k?"Loading live farm data…":"Kiwi Farm data is currently unavailable."}):(a==null?void 0:a.length)===0?t.jsx(fe,{children:l?"You do not have any active Kiwi Farm positions.":"There are no active Kiwi farms."}):t.jsx(eo,{children:a==null?void 0:a.map(s=>t.jsx(Lt,{farm:s},s.pid))}):t.jsx(fe,{children:"Switch your wallet to BNB Chain to view and manage Kiwi Farm positions."})]})]})}export{ro as default};
