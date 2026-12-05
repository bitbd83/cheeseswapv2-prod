import{j as e,q as t,L as o}from"./index-Ejy49Tnx.js";const a=t.main`
  width: min(100%, 1120px);
  margin: 12px auto 0;
  padding: 40px 32px;
  color: ${({theme:r})=>r.colors.text1};
  background:
    radial-gradient(ellipse at 82% 4%, rgba(245, 196, 66, 0.2), transparent 36%),
    ${({theme:r})=>r.colors.bg1};
  border: 1px solid ${({theme:r})=>r.colors.bg3};
  border-radius: 24px;

  @media (max-width: 640px) {
    padding: 30px 20px;
    border-radius: 18px;
  }
`,n=t.p`
  margin: 0 0 12px;
  color: ${({theme:r})=>r.colors.primary1};
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`,s=t.h1`
  max-width: 760px;
  margin: 0;
  font-size: clamp(36px, 6vw, 64px);
  line-height: 1.05;
  letter-spacing: -0.04em;
`,p=t.p`
  max-width: 660px;
  margin: 18px 0 26px;
  color: ${({theme:r})=>r.colors.text2};
  font-size: 17px;
  line-height: 1.65;
`,l=t.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`,i=t(o)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  padding: 0 20px;
  border: 1px solid ${({theme:r})=>r.colors.primary1};
  border-radius: 12px;
  color: ${({theme:r})=>r.colors.text1};
  background: ${({theme:r})=>r.colors.primary1};
  font-weight: 700;
  text-decoration: none;
  transition: filter 0.15s ease;

  &:hover {
    filter: brightness(1.08);
  }

  &:last-child {
    color: ${({theme:r})=>r.colors.primary1};
    background: transparent;
  }
`;function c(){return e.jsxs(a,{children:[e.jsx(n,{children:"CheeseSwap · BNB Smart Chain"}),e.jsx(s,{children:"Trade and explore on BNB Smart Chain"}),e.jsx(p,{children:"Swap tokens, explore liquidity, and follow market activity with CheeseSwap’s trading and analytics tools."}),e.jsxs(l,{children:[e.jsx(i,{to:"/swap",children:"Start swapping"}),e.jsx(i,{to:"/analytics/home",children:"Explore analytics"})]})]})}export{c as default};
