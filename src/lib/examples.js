export const EXAMPLE_PROBLEMS = [
  {
    id: 'saas',
    label: 'Scale a B2B SaaS',
    problem: "We have a B2B SaaS product with 200 paying customers at £99/month. Growth is 8% month-over-month. We have 14 months of runway. Should we raise a Series A, focus on profitability, or pivot to enterprise?"
  },
  {
    id: 'marketplace',
    label: 'Launch a Marketplace',
    problem: "We want to build a two-sided marketplace connecting independent UK tradespeople with homeowners. The chicken-and-egg problem is obvious. How do we get supply and demand simultaneously with a £50K budget?"
  },
  {
    id: 'ai_product',
    label: 'AI Product Strategy',
    problem: "We built an AI tool that automates financial report generation for UK accountancy firms. Three competitors launched similar products last month. Our tool is technically superior but we have no sales team and no brand recognition. What is our go-to-market strategy?"
  },
  {
    id: 'pivot',
    label: 'Pivot Decision',
    problem: "Our consumer fitness app has 50,000 free users and 800 paying subscribers. Revenue is £12,000/month and costs are £18,000/month. We are burning cash. A corporate wellness company offered to white-label our technology for £200K/year. Do we take the deal and pivot to B2B?"
  },
  {
    id: 'expansion',
    label: 'International Expansion',
    problem: "Our UK-based e-commerce brand selling sustainable homeware does £2M annual revenue. We want to expand to Europe but Brexit has complicated logistics and compliance. Germany and France are the target markets. What is the entry strategy?"
  }
];

// Fully specified fallback debate for the SaaS example. Used when the Groq API
// is unavailable so the app still showcases the full debate flow.
export const FALLBACK_DEBATE = {
  problem: EXAMPLE_PROBLEMS[0].problem,
  round1: {
    growth: {
      position: "Raise a Series A now and deploy it into aggressive land-and-expand.",
      analysis: "Eight percent MoM compounds to roughly 2.5x ARR within a year. That is top-decile SaaS growth and exactly the profile that Series A funds are chasing. With 14 months of runway you still have negotiating leverage; wait six months and you will be raising from weakness. Enterprise is a distraction: a two-quarter sales cycle will consume cash without producing bookings fast enough to matter. Instead, double paid acquisition, hire two AEs, and push into adjacent verticals where the existing product already fits. First-mover positioning compounds: every customer won now is a case study and a referral for the next twelve. Profitability is the wrong frame at 200 customers, you do not optimise margin before you have distribution.",
      key_claims: ["8% MoM growth is Series A worthy", "14 months runway is peak leverage", "Enterprise has the wrong cycle time"],
      confidence: 82,
      initial_recommendation: "Raise £3-5M Series A inside the next 90 days."
    },
    risk: {
      position: "Do not raise until the retention story is proven. Focus on profitability first.",
      analysis: "Growth of 8% MoM at 200 customers means you are adding roughly 16 customers a month off a tiny base. That is impressive on paper but statistically fragile. What is the net revenue retention? What is churn by cohort? A Series A raised on a small-sample growth curve is the classic setup for a down round in 18 months when cohort decay becomes visible. The macro environment has tightened valuations materially; SaaS multiples are compressed versus 2022, so dilution-per-pound is worse today. Fourteen months of runway is not a crisis, it is an opportunity to demonstrate durable unit economics and raise from strength when NRR exceeds 115% for two consecutive quarters.",
      key_claims: ["Small-sample growth masks cohort risk", "Current SaaS multiples punish weak retention", "14 months is enough to prove durability"],
      confidence: 78,
      initial_recommendation: "Defer Series A 6-9 months. Prove NRR above 115%, then raise."
    },
    finance: {
      position: "Show me the unit economics. No decision without CAC payback and NRR.",
      analysis: "At £99 MRR per customer the annualised ARPA is £1,188. Without explicit CAC the whole debate is noise. If CAC is under £800, payback is under 8 months and Series A makes sense because capital will print ARR. If CAC is above £1,500, payback exceeds 15 months and raising money to accelerate that is destroying value, not creating it. The 8% MoM is meaningless without knowing whether it is net-new ARR or gross-new ARR, and whether it includes expansion revenue. Before any strategic decision: publish monthly CAC, CAC payback period, gross margin, NRR, and logo churn. If gross margin is below 75%, SaaS multiples do not apply to this business and the Series A conversation is hypothetical.",
      key_claims: ["CAC payback under 12 months is non-negotiable", "Gross margin floor is 75% for SaaS pricing power", "Unknown NRR makes the decision un-makeable"],
      confidence: 88,
      initial_recommendation: "Publish unit economics dashboard. Decision is contingent on CAC payback under 12 months."
    },
    customer: {
      position: "You have not asked why the 200 customers bought. Find out before scaling anything.",
      analysis: "Two hundred paying customers at £99 a month is an extremely narrow ICP signal. Has anyone actually run customer development interviews on why they bought, what job the product is being hired for, and what alternatives they rejected? Scaling without that answer means you will acquire the wrong customers faster. The enterprise question is a Jobs-to-be-Done question, not a pricing question: are enterprise buyers hiring the same product for the same job as your current customers, or a different job entirely? If the job is the same, moving upmarket is a packaging and trust exercise. If the job is different, it is a new product, not a pivot. You cannot know which without talking to twenty buyers on each side.",
      key_claims: ["ICP clarity must precede scaling", "Enterprise is a job-to-be-done question, not a pricing one", "Customer development precedes fundraising"],
      confidence: 76,
      initial_recommendation: "Run 40 customer development interviews before committing to Series A or enterprise."
    },
    innovation: {
      position: "You are all debating the wrong question. The real play is a self-serve enterprise wedge.",
      analysis: "Series A versus profitability versus enterprise is a false trilemma. The interesting move nobody is considering is a product-led enterprise motion: keep the £99 self-serve plan, but ship workspace, SSO, audit log, and usage-based pricing so that a single enterprise account expands from one team to fifty inside the existing product. This captures enterprise revenue without a sales cycle. Stripe, Figma, and Notion all did this. It resolves the tension: you keep capital-efficient self-serve acquisition (Finance is happy), you compound NRR through expansion (Risk is happy), you move upmarket economics without a sales org (Growth is happy), and you keep the product anchored to the job your current customers love (Customer is happy). Raise a smaller seed-extension to fund the enterprise-ready features rather than a full Series A.",
      key_claims: ["Product-led enterprise beats sales-led enterprise", "Expansion revenue compounds NRR without sales org", "Seed-extension beats full Series A at this stage"],
      confidence: 81,
      initial_recommendation: "Ship SSO + workspaces + usage pricing. Raise a £1.5M bridge instead of a full Series A."
    }
  },
  round2: [
    {
      attacker: 'growth', target: 'risk',
      target_agent: 'risk',
      claim_attacked: "Small-sample growth masks cohort risk",
      critique: "Risk treats 200 customers as statistically fragile but ignores that SaaS venture investors underwrite trajectory, not cohort depth, at this stage. Waiting 6-9 months to raise from 'strength' is a romantic narrative; the reality is that capital markets are mean-reverting and current SaaS multiples have bottomed. By the time NRR is proven the window may have closed or the round may be flat. The cost of waiting is optionality, not just time.",
      evidence: "Series A medians in Q1 2026 show Arr-multiples rebounding 18% from Q3 2025 troughs. Windows close faster than they open.",
      suggested_correction: "Risk should concede that 'wait to raise from strength' is itself a risk exposure.",
      attack_confidence: 72
    },
    {
      attacker: 'risk', target: 'growth',
      target_agent: 'growth',
      claim_attacked: "14 months runway is peak leverage",
      critique: "Fourteen months is only peak leverage if the round closes inside four months. Series A processes in 2026 are averaging 5-7 months from first partner meeting to wired funds. You will negotiate with ten months of runway on the board which is not leverage, it is visibly desperate. Growth is pattern-matching to 2021 raise timelines. The Series A is also contingent on NRR data you do not have yet; going in without it invites a down-round term sheet.",
      evidence: "Series A close-times per Pitchbook Q4 2025 are 5.4 months median, up from 3.1 in 2021.",
      suggested_correction: "Growth should concede that 14 months runway is borderline, not peak, and that NRR data is a precondition.",
      attack_confidence: 80
    },
    {
      attacker: 'finance', target: 'innovation',
      target_agent: 'innovation',
      claim_attacked: "Ship SSO + workspaces + usage pricing. Raise a £1.5M bridge",
      critique: "Innovation proposes a product-led enterprise motion but offers no unit economics for the enterprise tier. SSO and audit log are 6-9 months of engineering spend with no committed revenue attached. A £1.5M bridge that funds 9 months of engineering produces zero incremental ARR until the features ship. What is the expansion revenue model, what is the conversion rate from self-serve to enterprise expansion, and what is the gross margin impact of usage-based pricing at scale?",
      evidence: "Comparable PLG companies report 18-month payback on enterprise-ready feature investment. The bridge assumption collapses without that math.",
      suggested_correction: "Innovation should concede the plan needs an explicit enterprise unit-economics model before capital allocation.",
      attack_confidence: 74
    },
    {
      attacker: 'customer', target: 'finance',
      target_agent: 'finance',
      claim_attacked: "Gross margin floor is 75% for SaaS pricing power",
      critique: "Finance treats 75% gross margin as an inviolable floor but this framing ignores whether customers would pay more for the product at its current value. Pricing power is a customer research question, not a spreadsheet question. If customer development reveals willingness-to-pay at £199, gross margin structurally improves without any engineering work. The 75% rule is a heuristic from a different era of SaaS where distribution was cheaper. Finance is solving the wrong equation.",
      evidence: "ProfitWell pricing studies show 40% of B2B SaaS companies underprice by 25% because they optimise margin before testing willingness-to-pay.",
      suggested_correction: "Finance should concede that pricing power derives from customer value, not from margin targets.",
      attack_confidence: 70
    },
    {
      attacker: 'innovation', target: 'customer',
      target_agent: 'customer',
      claim_attacked: "Run 40 customer development interviews before committing",
      critique: "Customer wants to freeze strategic decisions for two months of interviews. Forty interviews at a SaaS company with 200 customers is an overcorrection that produces diminishing returns after twelve interviews. The real research move is behavioural, not conversational: instrument product usage, segment the 200 accounts by engagement depth, and let revealed behaviour tell you which expansion path has pull. Interviews produce stated preferences; product data produces revealed preferences. The latter is what you actually want.",
      evidence: "Teresa Torres' continuous-discovery research shows 8-10 interviews per segment hits saturation; 40 is overkill.",
      suggested_correction: "Customer should concede that behavioural data plus 12 interviews beats 40 interviews.",
      attack_confidence: 68
    }
  ],
  round3: [
    {
      defender: 'risk', attacker: 'growth',
      response_type: 'concede',
      rebuttal: "Growth has a point about capital-markets mean reversion. Waiting to raise from 'strength' is itself a timing bet and that bet has its own probability of being wrong. I still maintain that raising without NRR data is structurally weak, but I concede that indefinite deferral exposes the company to a worse macro window.",
      revised_position: "Raise a Series A within 6 months, conditional on publishing NRR cohort data and CAC payback figures first. Do not defer indefinitely.",
      concession_detail: "Timing: 'wait indefinitely for strength' is itself a risk exposure, not a pure risk reduction.",
      updated_confidence: 72
    },
    {
      defender: 'growth', attacker: 'risk',
      response_type: 'concede',
      rebuttal: "The Pitchbook data on Series A close-times is correct and I was pattern-matching to 2021 timelines. A 5-7 month process with 14 months of runway does put the company in a visibly tight position by close. I concede that the NRR data is a precondition, not an optional data point, and that the raise should begin only after one quarter of clean cohort data is available.",
      revised_position: "Begin Series A process after Q2 2026 with one clean quarter of NRR above 110%. Target close inside 5 months to preserve 9+ months post-close runway.",
      concession_detail: "Raise timing: runway math requires NRR data in-hand before process starts.",
      updated_confidence: 76
    },
    {
      defender: 'innovation', attacker: 'finance',
      response_type: 'defend',
      rebuttal: "The enterprise unit-economics concern is fair but the framing is backwards. Finance is asking for conversion rates on a feature set that does not exist yet, which is unknowable. The right decision gate is: build SSO and workspaces for the top 20 self-serve accounts who have explicitly asked for them, then measure expansion revenue on that cohort before deciding whether to fund the full enterprise motion. That is a £300K decision, not a £1.5M decision. The bridge funds the test, not the full rollout.",
      revised_position: "Ship SSO + workspaces to top 20 self-serve accounts first. Measure expansion. Only expand the investment if cohort expansion exceeds 130%.",
      concession_detail: "",
      updated_confidence: 79
    },
    {
      defender: 'finance', attacker: 'customer',
      response_type: 'concede',
      rebuttal: "Customer is correct that pricing power precedes margin targets in the causal chain. A willingness-to-pay study at the current 200-customer base is both cheap and high-signal. I concede that treating 75% as a floor without first testing whether price can be raised is solving the margin equation with a variable locked. The right sequence is: test pricing, then evaluate margin, then evaluate capital need.",
      revised_position: "Run a willingness-to-pay study with the existing 200 customers within 30 days. Re-evaluate capital strategy after pricing data returns.",
      concession_detail: "Pricing power is upstream of margin targets; the order of analysis was wrong.",
      updated_confidence: 81
    },
    {
      defender: 'customer', attacker: 'innovation',
      response_type: 'defend',
      rebuttal: "Innovation's revealed-preference point is valid for feature prioritisation but insufficient for the strategic decision at hand. Product data tells you which existing paths have engagement; it does not tell you whether an enterprise buyer would hire this product for their job, because no enterprise buyers are in the product yet. Behavioural data cannot answer a counterfactual question. I will concede that 12 interviews suffice rather than 40, but interviews remain required for the enterprise decision.",
      revised_position: "Twelve targeted customer development interviews across existing ICP and three prospective enterprise buyers. Pair with product analytics on the existing 200 accounts.",
      concession_detail: "Interview count: 12 interviews, not 40.",
      updated_confidence: 73
    }
  ],
  synthesis: {
    strategy_title: "Conditional Bridge: Prove the Expansion Motion, Then Raise From Strength",
    executive_summary: "Do not raise a full Series A today and do not defer it indefinitely. Ship an enterprise-ready feature set to the top 20 self-serve accounts, run a willingness-to-pay study with existing customers, and begin a Series A process after one clean quarter of NRR data above 110%. The expansion motion funds the proof; the proof funds the raise.",
    consensus_points: [
      { point: "NRR and CAC payback data are preconditions to any capital decision", supporting_agents: ["risk", "finance", "growth"] },
      { point: "Enterprise motion should begin product-led, not sales-led", supporting_agents: ["innovation", "finance", "customer"] },
      { point: "Customer development is required before expansion, but 12 interviews suffice", supporting_agents: ["customer", "innovation"] }
    ],
    resolved_conflicts: [
      { conflict: "Raise Series A now vs. defer indefinitely", resolution: "Raise in Q3 2026 after one clean NRR quarter", winning_agent: "growth", losing_agent: "risk", reasoning: "Capital-market timing risk is real and Risk conceded indefinite deferral has its own cost" },
      { conflict: "Full Series A vs. seed-extension bridge", resolution: "Bridge to fund expansion-motion test, full Series A after proof", winning_agent: "innovation", losing_agent: "growth", reasoning: "Innovation's bridge-first approach reduces dilution while preserving optionality" },
      { conflict: "Pricing floor vs. pricing power", resolution: "Test willingness-to-pay before optimising margin", winning_agent: "customer", losing_agent: "finance", reasoning: "Finance conceded that pricing power is causally upstream of margin targets" },
      { conflict: "40 interviews vs. behavioural data", resolution: "12 interviews plus product analytics", winning_agent: "innovation", losing_agent: "customer", reasoning: "Saturation research supports lower interview count when paired with behavioural data" }
    ],
    concessions_incorporated: [
      { agent: "risk", concession: "Indefinite deferral is itself a risk exposure", impact: "Enables a Series A timeline rather than an indefinite wait" },
      { agent: "growth", concession: "NRR data is a precondition, not optional", impact: "Delays the raise to Q3 2026 for cohort proof" },
      { agent: "finance", concession: "Pricing power precedes margin targets", impact: "Adds a willingness-to-pay study to the 30-day plan" },
      { agent: "customer", concession: "12 interviews suffice when paired with behavioural data", impact: "Reduces research window from 8 weeks to 3 weeks" }
    ],
    final_recommendations: [
      { recommendation: "Publish internal dashboard of CAC payback, NRR by cohort, gross margin, and logo churn within 14 days", attributed_to: "finance", priority: "high", timeline: "14 days" },
      { recommendation: "Run willingness-to-pay study with existing 200 customers", attributed_to: "customer", priority: "high", timeline: "30 days" },
      { recommendation: "Ship SSO + workspaces to 20 highest-engagement self-serve accounts and measure expansion", attributed_to: "innovation", priority: "high", timeline: "90 days" },
      { recommendation: "Conduct 12 customer development interviews across existing ICP and 3 prospective enterprise buyers", attributed_to: "customer", priority: "medium", timeline: "30 days" },
      { recommendation: "Begin Series A process after one clean NRR quarter above 110%", attributed_to: "growth", priority: "high", timeline: "Q3 2026" },
      { recommendation: "Raise a £1.5M bridge to fund the expansion-motion test rather than a full Series A today", attributed_to: "innovation", priority: "medium", timeline: "60 days" }
    ],
    remaining_risks: [
      "Capital-market window may close before NRR data is available",
      "Expansion-motion test may reveal enterprise buyers are hiring for a different job, invalidating the bridge thesis",
      "Willingness-to-pay study may return flat signal, leaving margin question unresolved"
    ],
    viability_score: 78,
    killer_question: "If the 20-account expansion-motion test returns NRR below 115%, do you abandon the enterprise motion entirely or fund a sales-led pivot?"
  }
};
