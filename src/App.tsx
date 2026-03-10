import { useState, useEffect, useRef } from "react";

const QUARTERS = ["Q1 FY26", "Q2 FY26", "Q3 FY26", "Q4 FY26"];

const BUSINESSES = [
  { id: "retail",   name: "Retail",                    icon: "🏪", color: "#2B2BFF", desc: "Consumer buying & selling platform" },
  { id: "wholesale",name: "Wholesale",                 icon: "🏭", color: "#F59E0B", desc: "B2B dealer network & auctions" },
  { id: "nbfc",     name: "NBFC",                      icon: "💳", color: "#10B981", desc: "C24FS — loans, co-lending & collections" },
  { id: "vos",      name: "Vehicle Ownership Services",icon: "🔧", color: "#6366F1", desc: "Insurance, service, warranty & accessories" },
  { id: "newcars",  name: "New Cars",                  icon: "🚗", color: "#0EA5E9", desc: "New car sales platform" },
  { id: "teambhp",  name: "Team BHP",                  icon: "🏁", color: "#E8173A", desc: "Editorial & community platform" },
  { id: "australia",name: "Australia",                 icon: "🦘", color: "#00843D", desc: "Cars24 Australia — growth & operations" },
  { id: "uae",      name: "UAE",                       icon: "🇦🇪", color: "#C8A951", desc: "Cars24 UAE — Gulf market expansion" },
  { id: "genai",    name: "Gen AI",                    icon: "🤖", color: "#8B5CF6", desc: "Generative AI initiatives & roadmap" },
  { id: "platforms",name: "Platforms",                 icon: "🖥️", color: "#0891B2", desc: "Core platform & infrastructure strategy" },
];

const TABS = [
  { id: "okrs",      label: "Goal",                icon: "🎯" },
  { id: "strategy",  label: "Strategy",            icon: "♟️" },
  { id: "roadmap",   label: "Roadmap",             icon: "🗺️" },
  { id: "updates",   label: "Live Updates",        icon: "⚡" },
  { id: "decisions", label: "Reviews & Decisions", icon: "⚖️" },
  { id: "pnl",       label: "P&L Progress",        icon: "💰" },
  { id: "metrics",   label: "Key Metrics",         icon: "📊" },
  { id: "insights",  label: "Learnings",           icon: "💡" },
];

type ContentMap = Record<string, Record<string, Record<string, string>>>;

const SEED_CONTENT: ContentMap = {
  retail: {
    "Q1 FY26": {
      okrs: `# Goals & OKRs — Retail, Q1 FY26\n\n## Objective 1: Grow Consumer GMV\n- **KR1**: Achieve ₹7,200 Cr retail GMV (vs ₹5,100 Cr Q1 FY25, +41% YoY)\n- **KR2**: Sell 1.55L units (vs 1.12L in Q1 FY25)\n- **KR3**: Avg. selling price ≥ ₹4.65L\n\n## Objective 2: Improve Buyer Experience\n- **KR1**: Buyer NPS ≥ 70\n- **KR2**: End-to-end transaction time ≤ 2.5 days\n- **KR3**: Post-purchase complaints < 6 per 1,000 units\n\n## Objective 3: Scale Digital-First Sales\n- **KR1**: 38% of purchases initiated digitally (app + web)\n- **KR2**: AI-assisted chat resolves 45% of buyer queries without agent\n- **KR3**: Virtual test drive feature launched in top 5 cities`,
      strategy: `# Retail Strategy — Q1 FY26\n\n## Core Thesis\nWin the trust of India's first-time used car buyer by combining transparent pricing, digital convenience, and guaranteed quality.\n\n## Strategic Bets\n\n### 1. Price Transparency as Differentiation\n- Launch C24 Fair Price Guarantee — publicly show how we price each car\n- Show market comparison vs OLX / CarDekho on listing page\n- Money-back if buyer finds cheaper equivalent within 7 days\n\n### 2. Digital-First Buyer Journey\n- Shorten funnel: Search → Book → Finance → Delivery in one session\n- WhatsApp-native booking (no app download required)\n- EMI calculator embedded at top of every listing\n\n### 3. City Cluster Strategy\n| Cluster | Cities | Focus |\n|---------|--------|-------|\n| Tier 1 | Delhi, Mumbai, Bangalore | Volume + Premium mix |\n| Tier 2 | Jaipur, Lucknow, Pune | First-time buyers, financing push |\n| Tier 3 | Indore, Patna, Bhopal | Aggressive expansion, hub-light model |`,
      roadmap: `# Product Roadmap — Retail, Q1 FY26\n\n## Theme: Frictionless Purchase\n\n| Feature | Priority | Status | ETA |\n|---------|----------|--------|-----|\n| AI Smart Search 3.0 (intent-based) | P0 | 🟢 Live | — |\n| One-tap EMI pre-approval | P0 | 🟡 Dev | Apr W2 |\n| Virtual inspection report viewer | P1 | 🟡 Dev | Apr W4 |\n| WhatsApp booking flow | P1 | 🔴 Design | May W2 |\n| C24 Fair Price badge on listings | P1 | 🟢 Live | — |\n| Saved search + price drop alerts | P2 | 🔴 Backlog | Jun |\n| Compare up to 4 cars side-by-side | P2 | 🟡 Dev | May W3 |\n\n## North Star Metric\n> **Monthly Transacting Buyers** — Q1 Target: **62,000** (vs 44,000 in Q1 FY25)`,
      updates: `# Live Product Updates — Retail, Q1 FY26\n\n## Week of Apr 7, 2026\n✅ **AI Smart Search 3.0** — Rolled out nationally. Showing +18% CTR on search results vs baseline.\n\n✅ **C24 Fair Price badge** — Live on 100% of listings. A/B test shows +11% increase in listing page time-spent.\n\n🔄 **EMI Pre-approval widget** — In UAT. Launch blocked on HDFC API integration (ETA: Apr 14).\n\n## Week of Mar 31, 2026\n✅ **New listing card design** — Deployed. Bounce rate on listing pages down 8%.\n✅ **WhatsApp shortlisting** — Users can now save cars to wishlist via WhatsApp.\n\n## Upcoming (Next 2 Weeks)\n- Launch EMI pre-approval (Apr 14)\n- Begin closed beta of virtual inspection viewer (Apr 18, 500 users)`,
      metrics: `# Key Metrics — Retail, Q1 FY26\n\n## Business Health\n| Metric | Q4 FY25 | Q1 FY26 (MTD) | Target |\n|--------|---------|----------------|--------|\n| GMV (₹ Cr) | 6,800 | 2,210 | 7,200 |\n| Units Sold | 1.42L | 46,200 | 1.55L |\n| Avg. Selling Price (₹) | 4.78L | 4.81L | 4.65L |\n| Take Rate | 4.2% | 4.4% | 4.5% |\n| Buyer NPS | 63 | 67 | 70 |\n| Avg. Days to Sell | 22 | 19 | 15 |\n\n## Funnel Metrics\n| Stage | Volume | Conv. % |\n|-------|--------|----------|\n| Listing Views | 4.2M | — |\n| Shortlists | 840K | 20% |\n| Test Drive Requests | 182K | 4.3% |\n| Bookings | 68K | 37% of TD |\n| Completions | 46K | 68% of Bkgs |\n\n## Channel Mix\n| Channel | Units | % |\n|---------|-------|---|\n| App | 22,100 | 48% |\n| Web | 16,400 | 35% |\n| Walk-in | 7,700 | 17% |`,
      insights: `# Insights & Learnings — Retail, Q1 FY26\n\n## 🔑 Key Insight 1: Price is the #1 Drop-off Trigger\nExit surveys reveal 41% of users who didn't buy cited "not sure if price is fair." Launching the Fair Price Guarantee is our highest-leverage lever.\n\n## 🔑 Key Insight 2: EMI Availability Drives Conversion\nListings with EMI shown upfront convert 2.3x better than those without. Expanding EMI display to 100% of listings is immediate opportunity.\n\n## 🔑 Key Insight 3: Weekend Demand Spike is Underserved\n68% of test drives happen Sat-Sun but only 52% of our hubs have full weekend staffing. We're losing ~4,000 test drives/month.\n\n## 🔑 Key Insight 4: Repeat Buyers are High-Value but Ignored\n12% of our buyers have bought from C24 before. These users convert 3.8x faster but receive zero differentiated experience. Launch VIP buyer flow.\n\n## ❌ What Didn't Work\n- Push notification re-engagement had < 1.2% CTR — discontinuing blanket campaigns\n- "Book Now, Decide Later" pilot had 34% cancellation rate — paused`,
      decisions: `# Key Decisions — Retail, Q1 FY26\n\n## ✅ Decision 1: Discontinue Walk-in Only Hubs\n**Context**: 8 hubs have <5 units sold/week with no digital demand\n**Decision**: Close 3 hubs (Faridabad, Thane, Surat old) and reallocate staff to Tier 2 expansion\n**Owner**: Ops + Retail GM\n**Date**: Mar 28, 2026\n\n## ✅ Decision 2: Adopt Auction-Style Flash Sales for Aged Inventory\n**Context**: 2,200 units aged >30 days; carrying cost increasing\n**Decision**: Bi-weekly 48hr flash sale with dynamic pricing for inventory >25 days old\n**Owner**: Product + Pricing\n**Date**: Apr 2, 2026\n\n## 🔄 Decision Pending: Should We Launch a Certified Pre-Owned (CPO) Program?\n**Options**:\n1. Launch C24 Certified with 200-point inspection + 1yr warranty — ₹15K premium\n2. Partner with OEMs for their CPO certification\n3. No CPO — focus on price competitiveness\n**Decision Owner**: CPTO + CEO\n**Deadline**: Apr 15, 2026`,
      pnl: `# P&L Progress — Retail, Q1 FY26\n\n_Click AI Assistant to populate this section._`,
    }
  },
  supply: {
    "Q1 FY26": {
      okrs: `# Goals & OKRs — Supply & Inspections, Q1 FY26\n\n## Objective 1: Build Deep Inventory\n- **KR1**: Source 68,000 vehicles in Q1 (vs 51,000 in Q1 FY25)\n- **KR2**: Maintain average inventory age ≤ 18 days at time of listing\n- **KR3**: Achieve inventory mix: 55% self-sourced, 45% dealer/partner\n\n## Objective 2: Inspection Excellence\n- **KR1**: Reduce avg. inspection time to 38 min (from 47 min)\n- **KR2**: Inspection accuracy score ≥ 93% (validated via post-sale returns)\n- **KR3**: Launch AI-assisted inspection in 20 hubs\n\n## Objective 3: Seller Experience\n- **KR1**: Seller NPS ≥ 65\n- **KR2**: Time from request to offer: ≤ 45 minutes\n- **KR3**: Same-day payment for 80% of completed sales`,
      metrics: `# Key Metrics — Supply & Inspections, Q1 FY26\n\n## Supply Metrics\n| Metric | Q4 FY25 | Q1 FY26 MTD | Target |\n|--------|---------|-------------|--------|\n| Vehicles Sourced | 58,200 | 19,400 | 68,000 |\n| Avg. Age at Listing (days) | 21 | 20 | 18 |\n| Self-sourced % | 51% | 53% | 55% |\n| Seller NPS | 59 | 62 | 65 |\n\n## Inspection Metrics\n| Metric | Q4 FY25 | Q1 FY26 MTD | Target |\n|--------|---------|-------------|--------|\n| Avg. Inspection Time (min) | 47 | 43 | 38 |\n| Accuracy Score | 89% | 91% | 93% |\n| Re-inspection Rate | 7% | 5.8% | < 4% |\n| AI-assisted Hubs | 8 | 11 | 20 |`,
      strategy: `# Supply Strategy — Q1 FY26\n\n## Sourcing Pillars\n\n### 1. Direct Consumer Sourcing (Sell to C24)\n- Aggressive digital campaigns targeting upgrade-intent buyers (4–7 yr old cars)\n- Instant price offer via app in < 30 seconds using AI valuation model\n- Target: 38,000 units via direct sourcing\n\n### 2. Dealer & Partner Network\n- Onboard 200 new dealer partners in Tier 2/3 cities\n- Launch C24 Partner Portal for real-time price discovery\n- Target: 25,000 units via dealer network\n\n### 3. Fleet & Corporate Sourcing\n- Partnerships with Ola, BluSmart for fleet car decommissioning\n- Corporate lease car acquisition (Mahindra Logistics, TCS, Infosys)\n- Target: 5,000 units via fleet/corporate\n\n## Inspection Innovation\n- **Phase 1**: Deploy tablet-based guided inspection app in all hubs\n- **Phase 2**: Computer vision for dent/scratch detection (20 pilot hubs)\n- **Phase 3**: OBD-based diagnostics integrated into inspection report`,
      roadmap: `# Product Roadmap — Supply & Inspections, Q1 FY26\n\n| Feature | Status | ETA |\n|---------|--------|-----|\n| AI Instant Price Offer v3 | 🟢 Live | — |\n| Guided Inspection App (tablet) | 🟡 Dev | Apr W3 |\n| Computer Vision — dent detection | 🟡 Pilot | May W1 |\n| Seller self-scheduling portal | 🔴 Design | May W4 |\n| OBD diagnostics integration | 🔴 Planning | Jun |\n| Partner dealer portal v2 | 🟡 Dev | Apr W4 |`,
      updates: `# Live Updates — Supply & Inspections, Q1 FY26\n\n✅ **AI Pricing Model v3** — Retrained on 2.1M transactions. MAE reduced to ₹8,200 (from ₹12,400).\n✅ **Inspection App** — Tablet rollout complete in 34 hubs. Avg. time now 43 min.\n🔄 **CV Dent Detection** — 3 hub pilot live. Accuracy at 84% — need 90%+ before scaling.\n⚠️ **Seller payment TAT** — Currently at 76% same-day vs 80% target. Bottleneck: bank NEFT cutoffs. Exploring IMPS upgrade.`,
      insights: `# Insights & Learnings — Supply & Inspections, Q1 FY26\n\n## 🔑 Insight 1: Price Accuracy is the Biggest Seller Trust Driver\n68% of sellers who rejected our offer said "price was too low." Model recalibration in Q4 brought offer acceptance rate from 54% → 61%.\n\n## 🔑 Insight 2: Tier 2 Sellers Have Higher Acceptance Rates\nIn Jaipur, Lucknow, Nagpur — offer acceptance is 71% vs 58% in metros. Less competition from local dealers.\n\n## 🔑 Insight 3: Fleet Cars are High-Quality, Low-Effort Source\nFleet vehicles have 40% lower refurbishment cost and sell 31% faster. Need to double down on fleet sourcing.`,
      decisions: `# Key Decisions — Supply & Inspections, Q1 FY26\n\n## ✅ Decision: Launch 24-hr Inspection Guarantee\n**Context**: Sellers complaining about wait times for inspection appointments\n**Decision**: Guarantee inspection within 24 hours of request in top 15 cities or ₹500 voucher\n**Owner**: Supply Head + Ops\n**Date**: Apr 5, 2026\n\n## 🔄 Pending: Outsource Inspections in Tier 3 vs Build Own?\n**Options**: (1) Train franchise inspectors in Tier 3 cities (2) Partner with local garages (3) Mobile inspection vans\n**Deadline**: Apr 20, 2026`,
      pnl: `# P&L Progress — Supply & Inspections, Q1 FY26\n\n_Click AI Assistant to populate this section._`,
    }
  }
};

// Fill remaining businesses with placeholder content
["wholesale","nbfc","vos","newcars","teambhp","australia","uae","genai","platforms"].forEach(bId => {
  const bName = BUSINESSES.find(b => b.id === bId)!.name;
  const empty = (label: string) => `# ${label} — ${bName}, Q1 FY26\n\n_Click AI Assistant to populate this section._`;
  SEED_CONTENT[bId] = {
    "Q1 FY26": {
      okrs: `# Goals & OKRs — ${bName}, Q1 FY26\n\n_This section is ready. Use the AI Assistant to populate it with Q1 targets and key results._\n\n## How to get started\nClick **AI Assistant** and say: Create OKRs for ${bName} Q1 FY26 with 3 objectives and metrics`,
      strategy: empty("Strategy"),
      roadmap: empty("Product Roadmap"),
      updates: empty("Live Updates"),
      pnl: empty("P&L Progress"),
      metrics: empty("Key Metrics"),
      insights: empty("Insights & Learnings"),
      decisions: empty("Key Decisions"),
    }
  };
});

// Ensure all quarters exist for all businesses
["retail","wholesale","nbfc","vos","newcars","teambhp","australia","uae","genai","platforms"].forEach(bId => {
  const bName = BUSINESSES.find(b => b.id === bId)!.name;
  ["Q2 FY26","Q3 FY26","Q4 FY26"].forEach(q => {
    if (!SEED_CONTENT[bId][q]) {
      SEED_CONTENT[bId][q] = {};
      TABS.forEach(t => {
        SEED_CONTENT[bId][q][t.id] = `# ${t.label} — ${bName}, ${q}\n\n_Click AI Assistant to populate this section._`;
      });
    }
  });
});

function MarkdownRenderer({ content }: { content: string }) {
  const renderInline = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);
    return parts.map((p, i) => {
      if (p.startsWith("**") && p.endsWith("**")) return <strong key={i}>{p.slice(2,-2)}</strong>;
      if (p.startsWith("`") && p.endsWith("`")) return <code key={i} style={{background:"#f0f0f0",padding:"1px 5px",borderRadius:3,fontSize:"0.9em",fontFamily:"monospace"}}>{p.slice(1,-1)}</code>;
      return p;
    });
  };
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].startsWith("|")) { tableLines.push(lines[i]); i++; }
      const rows = tableLines.filter(r => !r.match(/^\|[-| :]+\|$/));
      elements.push(
        <div key={`t${i}`} style={{overflowX:"auto",margin:"14px 0"}}>
          <table style={{borderCollapse:"collapse",width:"100%",fontSize:13}}>
            {rows.map((row,ri) => {
              const cells = row.split("|").slice(1,-1).map(c=>c.trim());
              return <tr key={ri} style={{background:ri===0?"#f8f8f8":ri%2===0?"#fafafa":"white"}}>
                {cells.map((c,ci) => ri===0
                  ? <th key={ci} style={{padding:"8px 12px",textAlign:"left",fontWeight:700,borderBottom:"2px solid #e0e0e0",color:"#111",whiteSpace:"nowrap"}}>{renderInline(c)}</th>
                  : <td key={ci} style={{padding:"7px 12px",borderBottom:"1px solid #eee",color:"#333"}}>{renderInline(c)}</td>)}
              </tr>;
            })}
          </table>
        </div>
      );
      continue;
    }
    if (line.startsWith("### "))      elements.push(<h3 key={i} style={{fontSize:14,fontWeight:700,marginTop:18,marginBottom:6,color:"#111"}}>{renderInline(line.slice(4))}</h3>);
    else if (line.startsWith("## ")) elements.push(<h2 key={i} style={{fontSize:17,fontWeight:700,marginTop:22,marginBottom:8,color:"#111",borderBottom:"1px solid #eee",paddingBottom:4}}>{renderInline(line.slice(3))}</h2>);
    else if (line.startsWith("# "))  elements.push(<h1 key={i} style={{fontSize:22,fontWeight:800,marginBottom:14,color:"#0a0a0a"}}>{renderInline(line.slice(2))}</h1>);
    else if (line.startsWith("> "))  elements.push(<blockquote key={i} style={{borderLeft:"3px solid #E8173A",paddingLeft:12,margin:"10px 0",color:"#555",fontStyle:"italic"}}>{renderInline(line.slice(2))}</blockquote>);
    else if (/^[-*] /.test(line))    elements.push(<li key={i} style={{marginLeft:20,marginBottom:4,color:"#333",lineHeight:1.7}}>{renderInline(line.slice(2))}</li>);
    else if (/^\d+\. /.test(line))   elements.push(<li key={i} style={{marginLeft:20,marginBottom:4,color:"#333",listStyleType:"decimal",lineHeight:1.7}}>{renderInline(line.replace(/^\d+\. /,""))}</li>);
    else if (line === "")            elements.push(<div key={i} style={{height:6}}/>);
    else                             elements.push(<p key={i} style={{margin:"3px 0 7px",color:"#333",lineHeight:1.75}}>{renderInline(line)}</p>);
    i++;
  }
  return <div>{elements}</div>;
}

type Message = { role: "user" | "assistant"; content: string };

export default function Portal() {
  const [content, setContent] = useState<ContentMap>(SEED_CONTENT);
  const [activeBiz, setActiveBiz] = useState("retail");
  const [activeQuarter, setActiveQuarter] = useState("Q1 FY26");
  const [activeTab, setActiveTab] = useState("okrs");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<{ biz: typeof BUSINESSES[0]; qtr: string; tab: typeof TABS[0]; preview: string }[]>([]);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [aiMessages, setAiMessages] = useState<Message[]>([{
    role: "assistant",
    content: "Hi! I'm your AI assistant for the Cars24 Strategy Portal.\n\nI can help you:\n- **Populate any section** — OKRs, Strategy, Roadmap, Metrics, etc.\n- **Add real numbers** — metrics tables, targets, actuals\n- **Draft decisions and insights**\n- **Update any quarter** for any business\n\nJust tell me what you need, or I can auto-fill a whole business space!"
  }]);
  const [aiLoading, setAiLoading] = useState(false);
  const aiEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => { aiEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [aiMessages]);

  const currentContent = content[activeBiz]?.[activeQuarter]?.[activeTab] || `# ${TABS.find(t=>t.id===activeTab)?.label}\n\n_No content yet. Use AI Assistant to populate._`;
  const currentBiz = BUSINESSES.find(b => b.id === activeBiz) || BUSINESSES[0];

  const handleSearch = (q: string) => {
    setSearchQuery(q);
    if (!q.trim()) { setSearchResults([]); return; }
    const lower = q.toLowerCase();
    const results: typeof searchResults = [];
    BUSINESSES.forEach(biz => {
      QUARTERS.forEach(qtr => {
        TABS.forEach(tab => {
          const c = content[biz.id]?.[qtr]?.[tab.id] || "";
          if (c.toLowerCase().includes(lower) && !c.includes("_No content yet")) {
            results.push({ biz, qtr, tab, preview: c.split("\n").find(l => l.toLowerCase().includes(lower) && !l.startsWith("#"))?.slice(0,80) || "" });
          }
        });
      });
    });
    setSearchResults(results.slice(0, 12));
  };

  const sendAiMessage = async () => {
    if (!aiInput.trim() || aiLoading) return;
    const userMsg = aiInput.trim();
    setAiInput("");
    const msgs: Message[] = [...aiMessages, { role: "user", content: userMsg }];
    setAiMessages(msgs);
    setAiLoading(true);

    const systemPrompt = `You are the AI assistant embedded in the Cars24 Internal Strategy Portal.
The portal has businesses: Retail, Wholesale, NBFC, Vehicle Ownership Services, New Cars, Team BHP, Australia, UAE, Gen AI, Platforms.
Each has 4 quarters (Q1-Q4 FY26) and tabs: okrs, strategy, roadmap, updates, pnl, metrics, insights, decisions.

Currently viewing: Business="${currentBiz?.name}", Quarter="${activeQuarter}", Tab="${TABS.find(t=>t.id===activeTab)?.label}"
Current content:\n${currentContent.slice(0,600)}

Business IDs: retail, wholesale, nbfc, vos, newcars, teambhp, australia, uae, genai, platforms
Tab IDs: okrs, strategy, roadmap, updates, pnl, metrics, insights, decisions
Quarter values: "Q1 FY26", "Q2 FY26", "Q3 FY26", "Q4 FY26"

If the user wants to CREATE or UPDATE content for a specific business/quarter/tab, respond ONLY with this JSON (no other text):
{"action":"update","bizId":"<id>","quarter":"<quarter>","tabId":"<tabId>","content":"<full markdown content>"}

Write rich, professional markdown with tables, metrics, bold text, and actionable content.
For all other requests, respond conversationally in markdown.`;

    try {
      const res = await fetch("/.netlify/functions/claude", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 2000,
          system: systemPrompt,
          messages: msgs.map(m => ({ role: m.role, content: m.content }))
        })
      });
      const data = await res.json();
      const reply: string = data.content?.[0]?.text || data.error || "Error receiving response.";
      try {
        const parsed = JSON.parse(reply.trim());
        if (parsed.action === "update") {
          setContent(prev => ({
            ...prev,
            [parsed.bizId]: {
              ...prev[parsed.bizId],
              [parsed.quarter]: {
                ...prev[parsed.bizId]?.[parsed.quarter],
                [parsed.tabId]: parsed.content
              }
            }
          }));
          const b = BUSINESSES.find(b => b.id === parsed.bizId)?.name;
          const t = TABS.find(t => t.id === parsed.tabId)?.label;
          setAiMessages(prev => [...prev, { role: "assistant", content: `✅ Updated **${t}** for **${b}** (${parsed.quarter})!\n\nClick on ${b} → ${parsed.quarter} → ${t} to view it.` }]);
        }
      } catch {
        setAiMessages(prev => [...prev, { role: "assistant", content: reply }]);
      }
    } catch {
      setAiMessages(prev => [...prev, { role: "assistant", content: "Connection error. Please check your network and try again." }]);
    }
    setAiLoading(false);
  };

  const tabColor = currentBiz?.color || "#E8173A";

  return (
    <div style={{fontFamily:"-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif",background:"#f4f4f6",minHeight:"100vh",display:"flex",flexDirection:"column"}}>
      {/* Top Nav */}
      <div style={{background:"#fff",color:"#111",height:56,display:"flex",alignItems:"center",padding:"0 20px",gap:20,position:"sticky",top:0,zIndex:200,boxShadow:"0 1px 0 #e8e8e8"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer",flexShrink:0}} onClick={()=>{setSearchQuery("");setSearchResults([]);}}>
          <img
            src="https://www.cars24.com/static/media/cars24-logo.svg"
            alt="Cars24"
            style={{height:30,objectFit:"contain"}}
            onError={(e)=>{
              (e.target as HTMLImageElement).onerror=null;
              (e.target as HTMLImageElement).src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Cars24_Logo.svg/320px-Cars24_Logo.svg.png";
            }}
          />
          <span style={{background:"#2B2BFF",color:"white",borderRadius:4,padding:"2px 7px",fontWeight:700,fontSize:10,letterSpacing:0.5,marginLeft:4}}>Pitstop</span>
          <span style={{color:"#bbb",fontSize:10,marginLeft:2,letterSpacing:0.5}}>INTERNAL</span>
        </div>
        <div style={{flex:1,maxWidth:440,position:"relative"}}>
          <span style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",fontSize:13,color:"#555"}}>🔍</span>
          <input value={searchQuery} onChange={e=>handleSearch(e.target.value)}
            placeholder="Search across all businesses, quarters, tabs..."
            style={{width:"100%",background:"#f4f6fa",border:"1px solid #e0e7f0",borderRadius:7,padding:"6px 12px 6px 32px",color:"#111",fontSize:12,outline:"none",boxSizing:"border-box"}}/>
          {searchResults.length > 0 && (
            <div style={{position:"absolute",top:"calc(100% + 4px)",left:0,right:0,background:"#fff",border:"1px solid #e0e7f0",borderRadius:8,maxHeight:300,overflowY:"auto",zIndex:300,boxShadow:"0 8px 24px rgba(26,110,255,0.08)"}}>
              {searchResults.map((r,i) => (
                <div key={i} onClick={()=>{setActiveBiz(r.biz.id);setActiveQuarter(r.qtr);setActiveTab(r.tab.id);setSearchQuery("");setSearchResults([]);}}
                  style={{padding:"9px 14px",cursor:"pointer",borderBottom:"1px solid #f0f4fb",display:"flex",gap:10,alignItems:"center"}}
                  onMouseEnter={e=>(e.currentTarget.style.background="#f0f6ff")}
                  onMouseLeave={e=>(e.currentTarget.style.background="transparent")}>
                  <span style={{fontSize:16}}>{r.biz.icon}</span>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:12,fontWeight:600,color:"#111"}}>{r.biz.name} · {r.qtr} · {r.tab.label}</div>
                    {r.preview && <div style={{fontSize:11,color:"#888",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r.preview}</div>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:10}}>
          <span style={{fontSize:11,color:"#555"}}>CPTO View</span>
          <button onClick={()=>setAiOpen(o=>!o)} style={{background:aiOpen?"#1550cc":"#1A6EFF",border:"none",borderRadius:7,padding:"7px 16px",color:"white",fontWeight:700,fontSize:12,cursor:"pointer",display:"flex",alignItems:"center",gap:6,boxShadow:"0 2px 8px rgba(26,110,255,0.25)"}}>
            ✨ AI Assistant
          </button>
        </div>
      </div>

      <div style={{display:"flex",flex:1,minHeight:0}}>
        {/* Left Sidebar */}
        <div style={{width:200,background:"#111",flexShrink:0,overflowY:"auto",display:"flex",flexDirection:"column"}}>
          <div style={{padding:"14px 14px 6px",fontSize:9,fontWeight:700,color:"#444",letterSpacing:1.5,textTransform:"uppercase"}}>Lines of Business</div>
          {BUSINESSES.map(b => {
            const active = activeBiz === b.id;
            return (
              <div key={b.id} onClick={()=>setActiveBiz(b.id)}
                style={{padding:"14px 16px",cursor:"pointer",borderLeft:`3px solid ${active ? b.color : "transparent"}`,background:active?"#1a1a1a":"transparent",transition:"all 0.15s"}}
                onMouseEnter={e=>{if(!active)(e.currentTarget as HTMLElement).style.background="#161616";}}
                onMouseLeave={e=>{if(!active)(e.currentTarget as HTMLElement).style.background="transparent";}}>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <span style={{fontSize:17}}>{b.icon}</span>
                  <span style={{fontSize:13,fontWeight:active?700:400,color:active?"#fff":"#888",lineHeight:1.3}}>{b.name}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Area */}
        <div style={{flex:1,display:"flex",flexDirection:"column",minWidth:0,overflow:"hidden"}}>
          {/* Business Header */}
          <div style={{background:"white",borderBottom:"1px solid #e8e8e8",padding:"0 28px"}}>
            <div style={{display:"flex",alignItems:"center",gap:12,paddingTop:16,paddingBottom:8}}>
              <span style={{fontSize:32}}>{currentBiz?.icon}</span>
              <div>
                <h1 style={{margin:0,fontSize:26,fontWeight:800,color:"#0a0a0a"}}>{currentBiz?.name}</h1>
                <p style={{margin:0,fontSize:13,color:"#999",marginTop:3}}>{currentBiz?.desc}</p>
              </div>
            </div>
            <div style={{display:"flex",gap:4,marginBottom:0,paddingBottom:0}}>
              {QUARTERS.map(q => (
                <button key={q} onClick={()=>setActiveQuarter(q)}
                  style={{padding:"6px 14px",border:"none",background:"transparent",fontWeight:activeQuarter===q?700:400,color:activeQuarter===q?tabColor:"#888",borderBottom:activeQuarter===q?`2.5px solid ${tabColor}`:"2.5px solid transparent",cursor:"pointer",fontSize:13,transition:"all 0.15s"}}>
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Bar */}
          <div style={{background:"white",borderBottom:"1px solid #e8e8e8",padding:"0 28px",display:"flex",gap:2,overflowX:"auto"}}>
            {TABS.map(t => {
              const act = activeTab === t.id;
              return (
                <button key={t.id} onClick={()=>setActiveTab(t.id)}
                  style={{padding:"12px 16px",border:"none",background:act?`${tabColor}12`:"transparent",color:act?tabColor:"#666",fontWeight:act?700:400,fontSize:13,cursor:"pointer",borderRadius:"6px 6px 0 0",display:"flex",alignItems:"center",gap:5,whiteSpace:"nowrap",borderBottom:act?`2px solid ${tabColor}`:"2px solid transparent",transition:"all 0.15s"}}>
                  <span>{t.icon}</span>{t.label}
                </button>
              );
            })}
          </div>

          {/* Content */}
          <div style={{flex:1,overflowY:"auto",padding:"28px 36px"}}>
            <div style={{maxWidth:860,background:"white",borderRadius:12,border:"1px solid #e8e8e8",padding:"32px 40px",minHeight:400}}>
              <div style={{display:"flex",justifyContent:"flex-end",marginBottom:16}}>
                <button onClick={()=>{
                  setAiMessages(prev=>[...prev,{role:"user",content:`I'm on ${currentBiz?.name} > ${activeQuarter} > ${TABS.find(t=>t.id===activeTab)?.label}. Help me update this section.`}]);
                  setAiOpen(true);
                }} style={{background:`${tabColor}12`,border:`1px solid ${tabColor}40`,color:tabColor,borderRadius:6,padding:"5px 12px",fontSize:11,cursor:"pointer",fontWeight:700}}>
                  ✨ Edit with AI
                </button>
              </div>
              <MarkdownRenderer content={currentContent} />
            </div>
          </div>
        </div>

        {/* AI Sidebar */}
        {aiOpen && (
          <div style={{width:380,background:"white",borderLeft:"1px solid #e8e8e8",display:"flex",flexDirection:"column",flexShrink:0,height:"calc(100vh - 56px)",position:"sticky",top:56}}>
            <div style={{padding:"14px 18px",borderBottom:"1px solid #e0e7f0",background:"#fff",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <svg width="22" height="22" viewBox="0 0 34 34" fill="none"><path d="M17 3C9.268 3 3 9.268 3 17C3 24.732 9.268 31 17 31C21.5 31 25.5 28.8 28 25.4" stroke="#1A6EFF" strokeWidth="3.5" strokeLinecap="round"/></svg>
                <span style={{fontWeight:800,fontSize:14,color:"#111"}}>AI Assistant</span>
                <span style={{background:"#1A6EFF",color:"white",borderRadius:4,padding:"1px 6px",fontSize:9,fontWeight:700}}>Pitstop</span>
              </div>
              <button onClick={()=>setAiOpen(false)} style={{background:"none",border:"none",color:"#aaa",fontSize:18,cursor:"pointer",lineHeight:1}}>×</button>
            </div>
            <div style={{flex:1,overflowY:"auto",padding:"14px",display:"flex",flexDirection:"column",gap:10}}>
              {aiMessages.map((m,i) => (
                <div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start"}}>
                  <div style={{maxWidth:"88%",background:m.role==="user"?"#1A6EFF":"#f4f7ff",color:m.role==="user"?"white":"#111",borderRadius:10,padding:"9px 13px",fontSize:12,lineHeight:1.6}}>
                    <MarkdownRenderer content={m.content}/>
                  </div>
                </div>
              ))}
              {aiLoading && (
                <div style={{display:"flex",gap:5,padding:"10px 13px",background:"#f5f5f7",borderRadius:10,width:54,alignItems:"center"}}>
                  {[0,1,2].map(i=><div key={i} style={{width:6,height:6,background:"#bbb",borderRadius:"50%",animation:`bounce 1.2s ${i*0.2}s infinite`}}/>)}
                </div>
              )}
              <div ref={aiEndRef}/>
            </div>
            <div style={{padding:"12px 14px",borderTop:"1px solid #eee"}}>
              <div style={{marginBottom:8,display:"flex",flexWrap:"wrap",gap:5}}>
                {[
                  `Fill ${currentBiz?.name} ${activeTab}`,
                  `Add Q1 metrics for ${currentBiz?.name}`,
                  "Draft OKRs for Wholesale Q1",
                  "Create NBFC lending strategy",
                  "Add roadmap for VOS Q2",
                ].map(s=>(
                  <button key={s} onClick={()=>setAiInput(s)} style={{background:"#f0f0f2",border:"none",borderRadius:20,padding:"4px 9px",fontSize:10,cursor:"pointer",color:"#555"}}>{s}</button>
                ))}
              </div>
              <div style={{display:"flex",gap:8}}>
                <textarea value={aiInput} onChange={e=>setAiInput(e.target.value)}
                  onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendAiMessage();}}}
                  placeholder={`Update ${currentBiz?.name} > ${activeQuarter} > ${TABS.find(t=>t.id===activeTab)?.label}...`}
                  style={{flex:1,border:"1px solid #ddd",borderRadius:8,padding:"9px 11px",fontSize:12,resize:"none",height:58,outline:"none",fontFamily:"inherit",lineHeight:1.5}}/>
                <button onClick={sendAiMessage} disabled={aiLoading}
                  style={{background:"#E8173A",border:"none",borderRadius:8,padding:"0 14px",color:"white",fontWeight:700,cursor:"pointer",fontSize:16,alignSelf:"stretch"}}>↑</button>
              </div>
            </div>
          </div>
        )}
      </div>
      <style>{`@keyframes bounce{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-5px)}}`}</style>
    </div>
  );
}
