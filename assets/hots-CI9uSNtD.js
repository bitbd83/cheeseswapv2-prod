import{f as xe,bu as lt,ag as ct,ab as dt,bv as pt,r as f,bw as ut,bb as Ye,bH as Ge,bz as mt,j as t,O as Xe,bx as M,L as xt,q as r,by as gt,bA as bt,bB as $,bC as de,bD as ze,bE as Je,bF as ht,bG as ft}from"./index-BUdpTKNq.js";const Qe=56,H="0x0093D493BB6fB0a4dCb76e636e8a350ACc7f5167",I={HOTS:"0x793766efcA4CEF8c55EE950E759AD6FF73D49c09",WBNB:"0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c",BUSD:"0xe9e7CEA3DedcA5984780Bafc599bD69ADd087D56",USDT:"0x55d398326f99059fF775485246999027B3197955",USDC:"0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d",CHS:"0xaDD8A06fd58761A5047426e160B2B88AD3B9D464",KP3RB:"0x5EA29eEe799aA7cC379FdE5cf370BC24f2Ea7c81",DAI:"0x1AF3F329e8BE154074D8769D1FFa4eE058B1DBc3"},O=[{pid:4,pair:"0xCF33801D538C7895c4405D13E801Af6F3C6fCEF8",fallbackSymbols:["HOTS","WBNB"]},{pid:14,pair:"0xb0694Cda0e4644dF144eb8e7F1a6A2e54C831bed",fallbackSymbols:["DOGEK","KSHIB"]},{pid:13,pair:"0xe05207A432f6B06Fe9f78B598c1f890b260Dec45",fallbackSymbols:["KP3RB","CHS"]},{pid:9,pair:"0xF455f6f7988B752F75488E2CCcC030346d0Cac72",fallbackSymbols:["BUSD","WBNB"]},{pid:8,pair:"0x2113bA4000d8a0B201C3e916E63Fe0DCDfBe476a",fallbackSymbols:["KP3RB","WBNB"]},{pid:10,pair:"0x578e8CEc62666D2750D92EcC70bE0961FF3Ab269",fallbackSymbols:["USDC","WBNB"]},{pid:6,pair:"0xA457b4dBC29bb20482Ecd2DEB8D41B154445d50d",fallbackSymbols:["KP3RB","BUSD"]},{pid:11,pair:"0xcfD63197d764cd70d07bB607e6367Ae0E869BaDD",fallbackSymbols:["WBNB","USDT"]},{pid:7,pair:"0x51A162dd678d75C269Ef6680193C019e0B4Bda7E",fallbackSymbols:["CHS","WBNB"]},{pid:12,pair:"0x89D20Dcda1DC49F47BcDA00C3b84Fe30AC3d127b",fallbackSymbols:["DAI","WBNB"]}],St=10512e3,Ze=["function totalAllocPoint() view returns (uint256)","function hotsPerBlock() view returns (uint256)","function poolInfo(uint256 pid) view returns (address lpToken, uint256 allocPoint, uint256 lastRewardBlock, uint256 accHotsPerShare)","function userInfo(uint256 pid, address user) view returns (uint256 amount, uint256 rewardDebt)","function pendingHots(uint256 pid, address user) view returns (uint256)","function deposit(uint256 pid, uint256 amount)","function withdraw(uint256 pid, uint256 amount)"],wt=r.article`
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
`,vt=r.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
`,kt=r.div`
  display: flex;
  flex: 0 0 52px;
  align-items: center;

  > div + div {
    margin-left: -13px;
    outline: 3px solid ${({theme:e})=>e.colors.bg1};
    border-radius: 50%;
  }
`,yt=r.div`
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
`,Bt=r.span`
  margin-left: auto;
  padding: 6px 9px;
  border-radius: 999px;
  background: ${({theme:e})=>e.colors.primary6};
  color: ${({theme:e})=>e.colors.primaryText1};
  font-size: 0.67rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`,Ct=r.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 22px;
`,We=r.div`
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
`,Ke=r.div`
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
`,At=r.label`
  display: block;
  margin-top: 18px;
  color: ${({theme:e})=>e.colors.text2};
  font-size: 0.75rem;
  font-weight: 700;
`,jt=r.div`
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
`,Dt=r.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px;
  margin-top: 16px;
`,W=r.button`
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
`,$t=r.div`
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
`,Ft=r.p`
  margin: 12px 0 0;
  color: ${({theme:e})=>e.colors.red1};
  font-size: 0.75rem;
  line-height: 1.4;
  overflow-wrap: anywhere;
`,pe=e=>Number(M(e,18)).toLocaleString("en-US",{maximumFractionDigits:4}),Et=e=>e===void 0?"—":new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",notation:"compact",maximumFractionDigits:2}).format(e);function Nt({farm:e}){const{account:s}=xe(),{chainId:k,isWrongNetwork:n,signer:g,switchNetwork:T}=lt(),l=ct(),y=dt(),b=pt(e.stakeTokenAddress),[c,h]=f.useState(""),[i,x]=f.useState(null),[S,B]=f.useState(null),d=f.useMemo(()=>{try{return c?ut(c,18):0n}catch{return 0n}},[c]),A=f.useMemo(()=>e.tokenSymbols.map((u,F)=>new Ye(Ge.MAINNET,e.tokenAddresses[F],e.tokenDecimals[F],u)),[e.tokenAddresses,e.tokenDecimals,e.tokenSymbols]),E=d>0n&&d<=e.walletBalance,R=d>0n&&e.allowance<d,z=k===Qe&&!n,N=async(u,F)=>{B(null),x(u);try{const C=await F();l(C,{summary:u}),h("")}catch(C){B(C instanceof Error?C.message:"Transaction failed. Check your wallet for details.")}finally{x(null)}},K=()=>{if(!(!b||!E))return N(`Approve ${e.tokenSymbols.join("/")} farm token`,async()=>b.approve(H,gt))},D=f.useMemo(()=>g?new mt(H,Ze,g):null,[g]),U=()=>{if(!(!D||!E))return N(`Stake ${e.tokenSymbols.join("/")} farm`,async()=>D.deposit(e.pid,d))},V=()=>{if(!(!D||d<=0n||d>e.stakedBalance))return N(`Withdraw ${e.tokenSymbols.join("/")} farm`,async()=>D.withdraw(e.pid,d))},q=()=>{if(!(!D||e.pendingRewards===0n))return N(`Harvest HOTS from farm ${e.pid}`,async()=>D.deposit(e.pid,0n))},Z=async()=>{B(null),x("Switch network");try{await T()}catch(u){B(u instanceof Error?u.message:"Unable to switch network.")}finally{x(null)}};return t.jsxs(wt,{children:[t.jsxs(vt,{children:[t.jsx(kt,{children:A.map(u=>t.jsx("div",{children:t.jsx(Xe,{currency:u,size:"34px"})},u.address))}),t.jsxs(yt,{children:[t.jsx("strong",{children:e.tokenSymbols.join(" / ")}),t.jsx("span",{children:"Liquidity provider farm"})]}),t.jsx(Bt,{children:"Live"})]}),t.jsxs(Ct,{children:[t.jsxs(We,{children:[t.jsx("span",{children:"APR"}),t.jsx("strong",{children:e.apr===void 0?"—":`${e.apr.toLocaleString("en-US",{maximumFractionDigits:2})}%`})]}),t.jsxs(We,{children:[t.jsx("span",{children:"Farm TVL"}),t.jsx("strong",{children:Et(e.tvlUsd)})]})]}),t.jsxs(Ke,{children:[t.jsx("span",{children:"Your staked LP"}),t.jsx("strong",{children:pe(e.stakedBalance)})]}),t.jsxs(Ke,{children:[t.jsx("span",{children:"Pending HOTS"}),t.jsx("strong",{children:pe(e.pendingRewards)})]}),s&&z&&t.jsxs(t.Fragment,{children:[t.jsx(At,{htmlFor:`hots-farm-amount-${e.pid}`,children:"Stake or withdraw amount"}),t.jsxs(jt,{children:[t.jsx("input",{id:`hots-farm-amount-${e.pid}`,inputMode:"decimal",onChange:u=>h(u.target.value),placeholder:"0.0",value:c}),t.jsx("button",{type:"button",onClick:()=>h(M(e.walletBalance,18)),children:"MAX"})]}),t.jsxs(Tt,{children:["Available: ",pe(e.walletBalance)]})]}),s?z?t.jsxs(Dt,{children:[R?t.jsx(W,{$primary:!0,disabled:!E||i!==null,onClick:K,children:i??"Approve LP"}):t.jsx(W,{$primary:!0,disabled:!E||i!==null,onClick:U,children:i??"Stake"}),t.jsx(W,{disabled:d<=0n||d>e.stakedBalance||i!==null,onClick:V,children:"Unstake"}),t.jsx(W,{disabled:e.pendingRewards===0n||i!==null,onClick:q,children:"Harvest HOTS"})]}):t.jsx(W,{$primary:!0,disabled:i!==null,onClick:Z,children:i==="Switch network"?"Switching…":"Switch to BNB Chain"}):t.jsx(W,{$primary:!0,onClick:y,children:"Connect wallet"}),S&&t.jsx(Ft,{role:"alert",children:S}),t.jsxs($t,{children:[t.jsx(xt,{to:`/add/${e.tokenAddresses[0]}/${e.tokenAddresses[1]}`,children:"Add liquidity"}),t.jsx("a",{href:`https://bscscan.com/address/${e.pair}`,target:"_blank",rel:"noopener noreferrer",children:"View on BscScan"})]})]})}const ue=new Je(ht),_=new Je(ft),Ot=Object.values(I),Ht=O.map(({pid:e})=>[e]),It=new Set([I.BUSD,I.USDT,I.USDC,I.DAI].map(e=>e.toLowerCase()));function Mt(e,s){const k=new Map(Array.from(It,n=>[n,1]));for(let n=0;n<Ot.length;n+=1){let g=!1;if(e.forEach(({token0:T,token1:l,reserve0:y,reserve1:b})=>{const c=T.toLowerCase(),h=l.toLowerCase(),i=s.get(c),x=s.get(h);if(i===void 0||x===void 0)return;const S=Number(M(y,i)),B=Number(M(b,x));if(S<=0||B<=0||!Number.isFinite(S)||!Number.isFinite(B))return;const d=k.get(c),A=k.get(h);d!==void 0&&A===void 0?(k.set(h,d*S/B),g=!0):A!==void 0&&d===void 0&&(k.set(c,A*B/S),g=!0)}),!g)break}return k}function Rt(){var be,he,fe;const{account:e,chainId:s,library:k}=xe(),n=s===Qe,g=f.useMemo(()=>!n||!k?null:bt(H,Ze,k),[n,k]),T=O.map(({pair:o})=>o),l=$(n?T:[],ue,"getReserves"),y=$(n?T:[],ue,"token0"),b=$(n?T:[],ue,"token1"),c=$(n?T:[],_,"totalSupply"),h=de(g,"poolInfo",n?Ht:[]),i=ze(g,"totalAllocPoint"),x=ze(g,"hotsPerBlock"),S=f.useMemo(()=>Array.from(new Set([...y,...b].flatMap(o=>{var a;return(a=o.result)!=null&&a[0]?[String(o.result[0]).toLowerCase()]:[]}))),[y,b]),B=$(n?S:[],_,"decimals"),d=$(n?S:[],_,"symbol"),A=f.useMemo(()=>{const o=new Map;return S.forEach((a,m)=>{var w,j;const p=(j=(w=B[m])==null?void 0:w.result)==null?void 0:j[0];p!==void 0&&o.set(a,Number(p))}),o},[S,B]),E=f.useMemo(()=>{const o=new Map;return S.forEach((a,m)=>{var w,j;const p=(j=(w=d[m])==null?void 0:w.result)==null?void 0:j[0];p!==void 0&&o.set(a,String(p))}),o},[S,d]),R=O.map((o,a)=>{var p,w;const m=(w=(p=h[a])==null?void 0:p.result)==null?void 0:w[0];return(m==null?void 0:m.toString())||o.pair}),z=$(n?R:[],_,"balanceOf",[H]),N=$(n&&e?R:[],_,"balanceOf",[e??H]),K=$(n&&e?R:[],_,"allowance",[e??H,H]),D=de(g,"userInfo",n&&e?O.map(({pid:o})=>[o,e]):[]),U=de(g,"pendingHots",n&&e?O.map(({pid:o})=>[o,e]):[]),V=$(n&&e?[I.HOTS]:[],_,"balanceOf",[e??H]),q=n&&[...l,...y,...b,...c,...h,...B,...d,...z,i,x,...e?[...N,...K,...D,...U,...V]:[]].some(o=>o.loading),Z=f.useMemo(()=>{const o=[];return O.forEach((a,m)=>{var Y,G,X,J,Q;const p=(Y=l[m])==null?void 0:Y.result,w=(X=(G=y[m])==null?void 0:G.result)==null?void 0:X[0],j=(Q=(J=b[m])==null?void 0:J.result)==null?void 0:Q[0];!p||!w||!j||o.push({token0:String(w),token1:String(j),reserve0:BigInt(p[0].toString()),reserve1:BigInt(p[1].toString())})}),o},[l,y,b]),u=f.useMemo(()=>Mt(Z,A),[Z,A]),F=u.get(I.HOTS.toLowerCase()),C=f.useMemo(()=>{var w,j,Y,G,X,J,Q,Se,we,ve,ke,ye,Be,Ce,Ae,je,Te,De,$e,Fe,Ee,Ne,Oe;if(!n||q)return;const o=BigInt(((j=(w=i.result)==null?void 0:w[0])==null?void 0:j.toString())??"0"),a=(Y=x.result)==null?void 0:Y[0];if(o===0n||a===void 0)return;const m=Number(M(a,18));if(!Number.isFinite(m))return;const p=[];for(let v=0;v<O.length;v+=1){const ee=O[v],He=(G=h[v])==null?void 0:G.result;if(!He)return;const Ie=BigInt(He[1].toString());if(Ie===0n)continue;const L=(Q=(J=(X=y[v])==null?void 0:X.result)==null?void 0:J[0])==null?void 0:Q.toString().toLowerCase(),P=(ve=(we=(Se=b[v])==null?void 0:Se.result)==null?void 0:we[0])==null?void 0:ve.toString().toLowerCase(),ae=(ke=l[v])==null?void 0:ke.result,le=L?A.get(L):void 0,ce=P?A.get(P):void 0,nt=L?E.get(L):void 0,rt=P?E.get(P):void 0,Me=(Be=(ye=c[v])==null?void 0:ye.result)==null?void 0:Be[0],Re=Me===void 0?0:Number(Me),Ue=(Ae=(Ce=z[v])==null?void 0:Ce.result)==null?void 0:Ae[0];if(!L||!P||!ae||le===void 0||ce===void 0||Re===0||Ue===void 0)return;const Le=u.get(L),Pe=u.get(P);let te,_e;if(Le!==void 0&&Pe!==void 0&&F!==void 0){const st=Number(Ue)/Re,it=Number(M(BigInt(ae[0].toString()),le))*Le,at=Number(M(BigInt(ae[1].toString()),ce))*Pe;te=(it+at)*st,te>0&&(_e=m*Number(Ie)*St*F/Number(o)/te*100)}const oe=e?(Te=(je=D[v])==null?void 0:je.result)==null?void 0:Te[0]:void 0,ne=e?($e=(De=U[v])==null?void 0:De.result)==null?void 0:$e[0]:void 0,re=e?(Ee=(Fe=N[v])==null?void 0:Fe.result)==null?void 0:Ee[0]:void 0,se=e?(Oe=(Ne=K[v])==null?void 0:Ne.result)==null?void 0:Oe[0]:void 0;if(e&&(oe===void 0||ne===void 0||re===void 0||se===void 0))return;p.push({pid:ee.pid,pair:ee.pair,tokenAddresses:[L,P],tokenDecimals:[le,ce],tokenSymbols:[nt??ee.fallbackSymbols[0],rt??ee.fallbackSymbols[1]],stakeTokenAddress:R[v].toLowerCase(),tvlUsd:te,apr:_e,stakedBalance:BigInt((oe==null?void 0:oe.toString())??"0"),pendingRewards:BigInt((ne==null?void 0:ne.toString())??"0"),walletBalance:BigInt((re==null?void 0:re.toString())??"0"),allowance:BigInt((se==null?void 0:se.toString())??"0")})}return p},[e,K,A,z,q,x.result,F,n,c,U,h,l,R,E,y,b,u,i.result,D,N]),et=C==null?void 0:C.reduce((o,a)=>o+(a.tvlUsd??0),0),tt=(C==null?void 0:C.filter(o=>o.tvlUsd===void 0).length)??0,ot=n&&e&&U.every(o=>{var a;return!o.loading&&((a=o.result)==null?void 0:a[0])!==void 0})?U.reduce((o,a)=>{var m,p;return o+BigInt(((p=(m=a.result)==null?void 0:m[0])==null?void 0:p.toString())??"0")},0n):void 0,ge=n&&e&&!((be=V[0])!=null&&be.loading)?(fe=(he=V[0])==null?void 0:he.result)==null?void 0:fe[0]:void 0;return{hotsUsdPrice:F,farmTvlUsd:et,unpricedFarmCount:tt,hotsToCollect:ot,hotsWalletBalance:ge===void 0?void 0:BigInt(ge.toString()),farms:C,isBsc:n,farmDataLoading:q}}const Ut=new Ye(Ge.MAINNET,I.HOTS,18,"HOTS"),Lt=r.main`
  width: min(1120px, 100%);
  margin: 0 auto;
  padding: 20px 16px 48px;
  color: ${({theme:e})=>e.colors.text1};
`,Pt=r.section`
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
`,_t=r.div`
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
`,zt=r.div`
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
`,Wt=r.div`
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
`,Kt=r.span`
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
`,ie=r.div`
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
`,Vt=r.p`
  margin: 12px 4px 0;
  color: ${({theme:e})=>e.colors.text3};
  font-size: 0.76rem;
  line-height: 1.5;
`,qt=r.section`
  margin-top: 40px;
`,Yt=r.div`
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
`,Gt=r.span`
  flex: 0 0 auto;
  padding: 6px 10px;
  border-radius: 999px;
  background: ${({theme:e})=>e.colors.bg2};
  color: ${({theme:e})=>e.colors.text2};
  font-size: 0.72rem;
  font-weight: 800;
`,Xt=r.div`
  display: flex;
  gap: 6px;
  margin: 0 2px 16px;
`,Ve=r.button`
  padding: 8px 13px;
  border: 1px solid ${({$active:e,theme:s})=>e?s.colors.primary1:s.colors.bg3};
  border-radius: 999px;
  background: ${({$active:e,theme:s})=>e?s.colors.primary6:s.colors.bg1};
  color: ${({$active:e,theme:s})=>e?s.colors.primaryText1:s.colors.text2};
  cursor: pointer;
  font-size: 0.76rem;
  font-weight: 800;
`,Jt=r.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  align-items: stretch;
  gap: 16px;
`,me=r.div`
  padding: 30px 22px;
  border: 1px solid ${({theme:e})=>e.colors.bg3};
  border-radius: 18px;
  background: ${({theme:e})=>e.colors.bg1};
  color: ${({theme:e})=>e.colors.text2};
  font-size: 0.9rem;
  line-height: 1.5;
  text-align: center;
`,Qt=e=>!e||!Number.isFinite(e)?"—":`$${new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:e<.01?8:5}).format(e)}`,Zt=e=>e===void 0||!Number.isFinite(e)?"—":new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",notation:"compact",maximumFractionDigits:2}).format(e),qe=e=>e===void 0?"—":Number(M(e,18)).toLocaleString("en-US",{maximumFractionDigits:4});function oo(){const{account:e}=xe(),{hotsUsdPrice:s,farmTvlUsd:k,unpricedFarmCount:n,hotsToCollect:g,hotsWalletBalance:T,farms:l,isBsc:y,farmDataLoading:b}=Rt(),[c,h]=f.useState(!1),i=f.useMemo(()=>l==null?void 0:l.filter(x=>!c||x.stakedBalance>0n),[l,c]);return t.jsxs(Lt,{children:[t.jsxs(Pt,{"aria-label":"HOTS Farm overview",children:[t.jsxs(_t,{children:[t.jsx(zt,{children:t.jsx(Xe,{currency:Ut,size:"52px"})}),t.jsxs(Wt,{children:[t.jsx(Kt,{children:"CheeseSwap Farms"}),t.jsx("h1",{children:"HOTS Farm"}),t.jsx("p",{children:"Stake CheeseSwap LP tokens to earn HOTS rewards."})]})]}),t.jsxs(ie,{children:[t.jsx("span",{children:"HOTS price"}),t.jsx("strong",{children:Qt(s)})]}),t.jsxs(ie,{children:[t.jsx("span",{children:"Farm TVL"}),t.jsx("strong",{children:Zt(k)})]}),t.jsxs(ie,{children:[t.jsx("span",{children:"HOTS to collect"}),t.jsx("strong",{children:qe(g)})]}),t.jsxs(ie,{children:[t.jsx("span",{children:"HOTS on wallet"}),t.jsx("strong",{children:qe(T)})]})]}),n>0&&t.jsxs(Vt,{children:["Farm TVL excludes ",n," pool",n===1?"":"s"," whose tokens do not have a connected USD market in the available farm pairs."]}),t.jsxs(qt,{"aria-label":"HOTS farms",children:[t.jsxs(Yt,{children:[t.jsxs("div",{children:[t.jsx("h2",{children:"Active farms"}),t.jsx("p",{children:"Stake CheeseSwap LP tokens to earn HOTS. Connect your CheeseSwap wallet to manage a position."})]}),l&&t.jsxs(Gt,{children:[l.length," ",l.length===1?"farm":"farms"]})]}),e&&t.jsxs(Xt,{children:[t.jsx(Ve,{type:"button",$active:!c,onClick:()=>h(!1),children:"All farms"}),t.jsx(Ve,{type:"button",$active:c,onClick:()=>h(!0),children:"My farms"})]}),y?b||l===void 0?t.jsx(me,{children:b?"Loading live farm data…":"HOTS Farm data is currently unavailable."}):(i==null?void 0:i.length)===0?t.jsx(me,{children:c?"You do not have any active HOTS Farm positions.":"There are no active HOTS farms."}):t.jsx(Jt,{children:i==null?void 0:i.map(x=>t.jsx(Nt,{farm:x},x.pid))}):t.jsx(me,{children:"Switch your wallet to BNB Chain to view and manage HOTS Farm positions."})]})]})}export{oo as default};
