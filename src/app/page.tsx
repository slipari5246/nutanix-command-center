"use client";
import { useState, useMemo } from "react";

// ── Data ──────────────────────────────────────────────────────────────────────
const ACCOUNTS = [
  { name: "Valero Energy", tier: "A", industry: "Energy / Refining", vertical: "Energy", city: "San Antonio", sam3yr: "$46.4M", samAnnual: "$15.5M", topProducts: ["NCI","NCM","NC2","NDB","NKP","NAI","Flow"], challenges: ["Infrastructure challenges cited as material 10-K risk — OT/IT convergence across 15 refineries","$5.8B invested in low-carbon (SAF, RNG, CCS) — greenfield sites need modern compute","Cybersecurity risk across critical infrastructure"], contacts: 13, status: "Active Prospecting", nc2Flag: true, priority: 1 },
  { name: "HEB", tier: "A", industry: "Grocery / Retail", vertical: "Retail", city: "San Antonio", sam3yr: "$15.4M", samAnnual: "$5.1M", topProducts: ["NCI","NCM","NC2","NKP","NAI","Flow"], challenges: ["$1B+ 2024 expansion — IT must scale without adding staff","9 e-commerce fulfillment centers driving AI/ML demand","Owns data centers; modernizing without losing architectural control"], contacts: 14, status: "Active Prospecting", nc2Flag: true, priority: 2 },
  { name: "iHeart Media", tier: "A", industry: "Media / Audio", vertical: "Media", city: "San Antonio", sam3yr: "$1.4M", samAnnual: "$453K", topProducts: ["NCI","NCM","NC2","NKP"], challenges: ["$150M net cost savings mandate — IT infrastructure in scope","Digital Audio growing 8.9%; elastic compute for peak loads","SmartAudio 250M+ listener profiles — security critical"], contacts: 6, status: "Active Prospecting", nc2Flag: true, priority: 3 },
  { name: "Frost Bank", tier: "A", industry: "Financial Services", vertical: "Financial Services", city: "San Antonio", sam3yr: "$714K", samAnnual: "$238K", topProducts: ["NAI","NC2","NKP","NDB","NUS"], challenges: ["Rapid Texas expansion straining IT to scale without adding headcount","Cybersecurity cited as top 10-K risk","Pursuing Gen AI partnerships requiring modern compute"], contacts: 10, status: "Active Prospecting", nc2Flag: true, priority: 4 },
  { name: "TX Mutual Insurance", tier: "A", industry: "Insurance / Workers' Comp", vertical: "Insurance", city: "Austin", sam3yr: "$536K", samAnnual: "$179K", topProducts: ["NC2","NCI"], challenges: ["Regulated insurer — data sovereignty limits public cloud","Core claims & underwriting require high availability","Growing fraud analytics & AI/ML strain legacy compute"], contacts: 2, status: "Active Prospecting", nc2Flag: true, priority: 5 },
  { name: "Bristow Group", tier: "A", industry: "Aviation / Energy Services", vertical: "Energy", city: "Houston", sam3yr: "$500K", samAnnual: "$167K", topProducts: ["NCI","NC2","NCP"], challenges: ["Declining government services revenue (-2.3%)","Data sovereignty across 40+ country footprint","Post-bankruptcy $689M debt — infrastructure cost reduction needed"], contacts: 2, status: "Active Prospecting", nc2Flag: true, priority: 6 },
  { name: "Epicor", tier: "A", industry: "Enterprise Software / ERP", vertical: "Technology", city: "Austin", sam3yr: "$357K", samAnnual: "$119K", topProducts: ["NCI","NC2","NKP","NDB"], challenges: ["Cloud-first transition requires global data center buildout","Multi-hyperscaler (AWS + Azure) cloud sprawl & cost overruns","ITAR/regulated workloads requiring sovereign cloud"], contacts: 0, status: "Needs Contacts", nc2Flag: true, priority: 7 },
  { name: "Indeed", tier: "A", industry: "HR Technology / Job Search", vertical: "Technology", city: "Austin", sam3yr: "$1.3M", samAnnual: "$433K", topProducts: ["NC2","NKP","NAI"], challenges: ["Post-layoff cost rationalization — cloud spend reduction priority","AI job-matching models require scalable GPU infrastructure","Multi-region workload portability and data sovereignty"], contacts: 0, status: "Needs Contacts", nc2Flag: true, priority: 8 },
  { name: "IBC Bank", tier: "A", industry: "Financial Services / Banking", vertical: "Financial Services", city: "San Antonio", sam3yr: "$296K", samAnnual: "$99K", topProducts: ["NCI","NC2","NDB"], challenges: ["Banking regulators require documented DR and security controls","185 branch locations need distributed compute","Cross-border digital banking growth"], contacts: 0, status: "Existing Customer", nc2Flag: false, priority: 9 },
  { name: "Quantlab", tier: "A", industry: "Quantitative Trading", vertical: "Financial Services", city: "Houston", sam3yr: "TBD", samAnnual: "TBD", topProducts: ["NCI","NC2","NAI"], challenges: ["Ultra-low latency trading infrastructure","Proprietary algorithm IP protection","High-performance compute for backtesting"], contacts: 0, status: "Needs Contacts", nc2Flag: false, priority: 10 },
  { name: "Enbridge", tier: "B", industry: "Energy / Pipeline", vertical: "Energy", city: "Houston", sam3yr: "$13.8M", samAnnual: "$4.6M", topProducts: ["NCI","NC2","NUS","NKP"], challenges: ["3 major U.S. gas utility acquisitions — post-M&A IT integration","OT/IT convergence — cybersecurity cited as material 10-K risk","$1.3B Mainline investment + hydrogen/CCS projects"], contacts: 0, status: "Needs Contacts", nc2Flag: true, priority: 11 },
  { name: "Ferrovial", tier: "C", industry: "Infrastructure / Toll Roads", vertical: "Infrastructure", city: "Dallas/Houston", sam3yr: "$3.5M", samAnnual: "$1.2M", topProducts: ["NCI","NC2"], challenges: ["Real-time dynamic tolling — mission-critical 24/7 OT/IT","Major divestitures drive IT consolidation","Greenfield sites need fast compute deployment"], contacts: 0, status: "Needs Contacts", nc2Flag: false, priority: 12 },
  { name: "Rush Enterprises", tier: "C", industry: "Commercial Vehicle", vertical: "Industrial", city: "San Antonio", sam3yr: "$2.8M", samAnnual: "$933K", topProducts: ["NCI","NCM","NUS"], challenges: ["143 distributed dealership locations","Cyber risk — DMS and transaction systems revenue-critical","Telematics & connected vehicle data expanding"], contacts: 0, status: "Needs Contacts", nc2Flag: false, priority: 13 },
  { name: "Waste Connections", tier: "C", industry: "Environmental Services", vertical: "Industrial", city: "Houston", sam3yr: "$3.2M", samAnnual: "$1.1M", topProducts: ["NCI","NC2","NAI"], challenges: ["24 acquisitions in 2024 — post-M&A IT integration","Regularly targeted by cyber threats","AI/Machine Vision on fleet — edge compute needed"], contacts: 0, status: "Needs Contacts", nc2Flag: false, priority: 14 },
];

const CONTACTS = [
  // Valero
  { name: "Cheryl Thomas", company: "Valero", title: "CIO", product: "Platform", city: "San Antonio", tier: "C-Suite", gift: "QZ — Cal State Fresno", giftSent: true },
  { name: "Michael Zacho", company: "Valero", title: "VP Information Services & Technology", product: "NCP/NCM", city: "San Antonio", tier: "VP", gift: "QZ — Texas A&M", giftSent: true },
  { name: "Patrick Flinn", company: "Valero", title: "VP Enterprise Architecture & Dev Services", product: "NKP/NC2", city: "San Antonio", tier: "VP", gift: "QZ — UT Austin", giftSent: true },
  { name: "Matthew Barnfield", company: "Valero", title: "VP of Refining Systems", product: "NCI/Flow", city: "San Antonio", tier: "VP", gift: "QZ — Texas A&M", giftSent: true },
  { name: "Stephen Rosen", company: "Valero", title: "VP of Financial & Admin Systems", product: "NDB/NCI", city: "San Antonio", tier: "VP", gift: "QZ — UT Austin", giftSent: true },
  { name: "Ben Salter", company: "Valero", title: "Director Enterprise Architecture", product: "NKP/NC2", city: "San Antonio", tier: "Director", gift: "QZ — UGA", giftSent: true },
  { name: "Greg Jester", company: "Valero", title: "Sr Manager IT", product: "NDB/NCI", city: "San Antonio", tier: "Manager", gift: "QZ — Central Arkansas", giftSent: true },
  { name: "Samuel Kennedy", company: "Valero", title: "Manager of Data Science & AI", product: "NAI", city: "San Antonio", tier: "Manager", gift: "QZ — UTSA", giftSent: true },
  { name: "Chris Gill", company: "Valero", title: "", product: "NCI/NCM", city: "San Antonio", tier: "TBD", gift: "Charging Desk Pad", giftSent: true },
  { name: "Kent Arnott", company: "Valero", title: "", product: "NCI", city: "San Antonio", tier: "TBD", gift: "", giftSent: false },
  { name: "Jason F", company: "Valero", title: "", product: "NCI/NCM", city: "San Antonio", tier: "TBD", gift: "", giftSent: false },
  { name: "Lowman Gober", company: "Valero", title: "", product: "NCI/NCM", city: "San Antonio", tier: "TBD", gift: "", giftSent: false },
  { name: "Jason Beaulieu", company: "Valero", title: "Sr Controls Engineer, OT", product: "OT/Edge", city: "San Antonio", tier: "Engineer", gift: "QZ — Virginia Tech/ETSU", giftSent: true },
  // HEB
  { name: "Tiffany Goffe", company: "HEB", title: "VP of Platform Engineering", product: "NKP/NC2", city: "San Antonio", tier: "VP", gift: "Charging Desk Pad", giftSent: true },
  { name: "Lauren Luensmann", company: "HEB", title: "CISO/VP", product: "NCI/Flow", city: "Seguin", tier: "VP", gift: "QZ — Texas A&M", giftSent: true },
  { name: "Arvinthan Chandran Nadar", company: "HEB", title: "Group VP", product: "NAI/NDB", city: "Dallas", tier: "VP", gift: "QZ — Georgia Tech", giftSent: true },
  { name: "Derek Walsh", company: "HEB", title: "GVP, Foundational Technology", product: "NCI/NCM", city: "San Antonio", tier: "VP", gift: "Charging Desk Pad", giftSent: true },
  { name: "Chris Peters", company: "HEB", title: "VP, Experience Engineering", product: "TBD", city: "San Antonio", tier: "VP", gift: "Charging Desk Pad", giftSent: true },
  { name: "Matt Rasmussen", company: "HEB", title: "VP Engineering", product: "NKP", city: "San Antonio", tier: "VP", gift: "Charging Desk Pad", giftSent: true },
  { name: "Antony Messerli", company: "HEB", title: "Principal Engineer, Platform Engineering", product: "NKP/NC2", city: "San Antonio", tier: "Engineer", gift: "Charging Desk Pad", giftSent: true },
  { name: "Brian Walsh", company: "HEB", title: "Sr Manager, Cloud Engineering", product: "NC2", city: "San Antonio", tier: "Manager", gift: "QZ — UTSA", giftSent: true },
  { name: "Linda Anderson", company: "HEB", title: "Enterprise Architecture, DR", product: "NCI/DR", city: "San Antonio", tier: "Director", gift: "QZ — Texas State", giftSent: true },
  { name: "Tracy Smart", company: "HEB", title: "Sr Manager", product: "TBD", city: "San Antonio", tier: "Manager", gift: "QZ — Texas Tech", giftSent: true },
  { name: "Lara Beverly", company: "HEB", title: "Managing Director, CX Digital Product", product: "TBD", city: "San Antonio", tier: "Director", gift: "QZ — UT Austin", giftSent: true },
  { name: "Sarah Baine", company: "HEB", title: "Director, Business Management", product: "TBD", city: "San Antonio", tier: "Director", gift: "QZ — Texas A&M", giftSent: true },
  { name: "Hannah Cole", company: "HEB", title: "", product: "TBD", city: "San Antonio", tier: "TBD", gift: "Charging Desk Pad", giftSent: true },
  { name: "Jeff Highley", company: "HEB", title: "Managing Director, Store Operations", product: "TBD", city: "San Antonio", tier: "Director", gift: "", giftSent: false },
  // Frost Bank
  { name: "Tarun Dewan", company: "Frost Bank", title: "EVP, Director of Technology Transformation", product: "NAI/NKP", city: "San Antonio", tier: "C-Suite", gift: "Charging Desk Pad", giftSent: true },
  { name: "Bala Agrahara", company: "Frost Bank", title: "Banking Platform & Financial Infra Product Leader", product: "NDB", city: "Dallas", tier: "Director", gift: "QZ — NYU", giftSent: true },
  { name: "Hari Kodakalla", company: "Frost Bank", title: "CXO Data & Technology, Head of Data Analytics", product: "NAI/NC2", city: "Dallas", tier: "C-Suite", gift: "Charging Desk Pad", giftSent: true },
  { name: "Tony Garza", company: "Frost Bank", title: "VP, Server & Storage Manager", product: "NUS/NAI", city: "San Antonio", tier: "VP", gift: "QZ — SMU", giftSent: true },
  { name: "Pradeep W", company: "Frost Bank", title: "AI & Cloud Automation", product: "NAI/NC2/NKP", city: "San Antonio", tier: "Manager", gift: "Charging Desk Pad", giftSent: true },
  { name: "Jason Moody", company: "Frost Bank", title: "VP, Platform Engineering", product: "NKP", city: "San Antonio", tier: "VP", gift: "Charging Desk Pad", giftSent: true },
  { name: "Lee Evans", company: "Frost Bank", title: "OpenShift Architect", product: "NKP", city: "San Antonio", tier: "Engineer", gift: "Charging Desk Pad", giftSent: true },
  { name: "Joseph Gregorio", company: "Frost Bank", title: "", product: "NAI/NKP", city: "San Antonio", tier: "TBD", gift: "QZ — U of Colorado", giftSent: true },
  { name: "Anne Ratliff", company: "Frost Bank", title: "SVP Software Engineering", product: "NKP", city: "San Antonio", tier: "VP", gift: "Charging Desk Pad", giftSent: true },
  { name: "Anthony Smith", company: "Frost Bank", title: "VP Automation Engineering Manager", product: "NKP", city: "San Antonio", tier: "VP", gift: "QZ — UTSA", giftSent: true },
  // iHeart
  { name: "Ryan Mannion", company: "iHeart", title: "CTO", product: "NCP/NC2", city: "San Antonio", tier: "C-Suite", gift: "", giftSent: false },
  { name: "Ace Horan", company: "iHeart", title: "CIO", product: "Platform", city: "San Antonio", tier: "C-Suite", gift: "", giftSent: false },
  { name: "Harish Nagaraj", company: "iHeart", title: "VP Cloud Engineering & SRE", product: "NC2/NKP", city: "San Antonio", tier: "VP", gift: "", giftSent: false },
  { name: "Bob Brugnoni", company: "iHeart", title: "IT Director", product: "NCI/NCM", city: "San Antonio", tier: "Director", gift: "", giftSent: false },
  { name: "Glenn A Anderson", company: "iHeart", title: "Regional Broadcast Engineer", product: "NCI/DR", city: "Houston", tier: "Engineer", gift: "", giftSent: false },
  { name: "Sijin Rajamony S.", company: "iHeart", title: "Cloud Solutions Architect", product: "NKP/NC2", city: "San Antonio", tier: "Engineer", gift: "", giftSent: false },
  // Bristow
  { name: "Mark Cougle", company: "Bristow Group", title: "CIO", product: "Platform", city: "Houston", tier: "C-Suite", gift: "QZ — U of Houston", giftSent: true },
  { name: "Nathan Trahan", company: "Bristow Group", title: "IT Infra & Cloud Ops Leader", product: "NC2/NCP", city: "Lake Charles", tier: "Manager", gift: "Charging Desk Pad", giftSent: true },
  // TX Mutual
  { name: "Matt Smith", company: "TX Mutual", title: "", product: "NC2", city: "Austin", tier: "TBD", gift: "", giftSent: false },
  { name: "Sean Valigura", company: "TX Mutual", title: "", product: "NC2", city: "Austin", tier: "TBD", gift: "", giftSent: false },
];

const PRODUCTS = [
  { code: "NCI", name: "Cloud Infrastructure", replaces: "VMware/Broadcom vSphere + vSAN", pitch: "Compute + Hypervisor (AHV included free)", commission: "1x" },
  { code: "NCM", name: "Cloud Manager", replaces: "vRealize / ServiceNow ITSM", pitch: "Cloud Management / Ops — 5-month payback, 425% ROI", commission: "1x" },
  { code: "NC2", name: "Cloud Clusters", replaces: "Native cloud VMs / VMware Cloud", pitch: "Bare metal in AWS/Azure/GCP — ~40% cloud cost reduction", commission: "2x" },
  { code: "NDB", name: "Database Service", replaces: "Oracle RAC / manual DBA provisioning", pitch: "Database-as-a-Service — 291% ROI, 6-month payback", commission: "1x" },
  { code: "NKP", name: "Kubernetes Platform", replaces: "OpenShift / Rancher / Tanzu", pitch: "Kubernetes anywhere — hybrid & edge", commission: "1x" },
  { code: "NAI", name: "AI Infrastructure", replaces: "Cloud GPU instances / custom AI stack", pitch: "GPT-in-a-Box — on-prem AI with data sovereignty", commission: "1x" },
  { code: "NUS", name: "Unified Storage", replaces: "NetApp / Pure / EMC / Isilon", pitch: "~30% of incumbent cost — files, objects, block", commission: "1x" },
  { code: "Flow", name: "Network Security", replaces: "NSX / Illumio", pitch: "Microsegmentation included in NCI Ultimate", commission: "1x" },
];

// Daily opener rotation - agent will generate new ones each day
const DAILY_OPENERS = [
  [
    { product: "NCI/AHV", opener: "I've been hearing from a lot of infrastructure leaders in [VERTICAL] that their renewal pricing came back 2-3x higher than expected. Has that conversation hit your desk yet?", context: "VMware displacement — primary entry point" },
    { product: "NC2", opener: "One thing I keep running into with [VERTICAL] companies — cloud bills that were supposed to be 30% cheaper ended up 40% more expensive. How's your cloud spend trending vs. what was projected?", context: "Cloud cost — leads to NC2 2x commission" },
    { product: "NAI", opener: "I was reading [COMPANY]'s latest earnings call and noticed AI came up several times. How are you thinking about keeping sensitive data on-prem while still giving your teams access to LLMs?", context: "AI data sovereignty — NAI positioning" },
  ],
  [
    { product: "NDB", opener: "I was talking with a CIO at a [VERTICAL] company last week who said their DBAs spend 80% of their time on provisioning instead of optimization. Does that ratio sound familiar to your team?", context: "Database pain — NDB entry" },
    { product: "NUS", opener: "With NetApp and Pure renewals trending up across the board, I'm curious — when does your storage refresh cycle hit, and are you seeing the same pricing pressure?", context: "Storage displacement — NUS" },
    { product: "Platform", opener: "The smartest infrastructure leaders I work with stopped optimizing for the best deal today and started optimizing for the most flexibility tomorrow. Where does that idea land for you?", context: "Strategic — full platform conversation" },
  ],
  [
    { product: "NC2", opener: "We just helped a Fortune 500 [VERTICAL] company cut their AWS bill by 60% by moving to bare metal in the cloud — same workloads, same cloud, fraction of the cost. Would a conversation around cloud economics be worth 30 minutes?", context: "NC2 proof point — 2x commission" },
    { product: "NKP", opener: "I'm seeing a pattern where [VERTICAL] companies have Kubernetes running in 3-4 different environments with no unified management. Is container sprawl something your platform team is wrestling with?", context: "Kubernetes — NKP entry" },
    { product: "Flow", opener: "After the wave of ransomware attacks on Texas [VERTICAL] organizations last year, how are you thinking about east-west traffic segmentation? A lot of teams I talk to still have flat networks internally.", context: "Security — Flow microsegmentation" },
  ],
  [
    { product: "NC2", opener: "I had an interesting conversation with an AWS rep last week about how their customers are using Nutanix on bare metal to get cloud flexibility without cloud cost. Is your team exploring anything in that hybrid space?", context: "AWS partnership — NC2 co-sell angle" },
    { product: "NCI", opener: "When your servers go end-of-life next cycle, what does the refresh evaluation look like for you? I ask because that's where we see the biggest opportunity to consolidate vendors and cut cost.", context: "Hardware refresh — NCI entry" },
    { product: "NAI", opener: "Every board I hear about is asking their CIO for an AI strategy. But the question I find most leaders are stuck on isn't 'should we do AI' — it's 'where does the data live?' How's that conversation going internally?", context: "AI governance — NAI" },
  ],
  [
    { product: "Platform", opener: "We delivered the original promise of the cloud — highly reliable, scalable, performant infrastructure — but on-prem, in the public cloud, and at the edge. What would it mean for your team to have one platform across all three?", context: "Positioning line — full platform" },
    { product: "NCM", opener: "How does your team handle cost allocation and chargeback across business units today? I ask because that's usually where we find 20-30% in hidden infrastructure waste.", context: "FinOps — NCM entry, 5-month payback" },
    { product: "NUS", opener: "A [VERTICAL] company we work with just replaced their entire NetApp environment for about 30% of what the renewal would have cost. Their CIO said it was the easiest yes of his career. What does your storage landscape look like?", context: "Storage proof point — NUS" },
  ],
];

const SIGNAL_SETS = [
  [
    { signal: '"Our renewal came in and we were shocked"', product: "NCI + AHV + NCM", action: "Lead with platform displacement. Get the renewal date. Pull in SE immediately." },
    { signal: '"Our cloud bill is out of control"', product: "NC2 (2x)", action: "Ask what % of workloads, what cloud. 40% cost reduction pitch." },
    { signal: '"Storage refresh is coming up"', product: "NUS", action: "~30% of incumbent cost. Set up NUS specialist call." },
    { signal: '"Our DBAs spend all their time on provisioning"', product: "NDB", action: "291% ROI, 6-month payback. Schedule deep dive." },
    { signal: '"The board wants an AI strategy"', product: "NAI", action: "Data sovereignty angle. GPT-in-a-Box." },
  ],
  [
    { signal: '"We had a ransomware incident"', product: "Flow + NUS", action: "East-west segmentation + Data Lens 10-min containment." },
    { signal: '"We\'re running Citrix"', product: "NCI + AHV", action: "Classic landing zone. High IO workload. AHV DR outperforms production." },
    { signal: '"I need to increase resiliency while reducing complexity"', product: "NCI + NCM", action: "Most common CIO tension — platform consolidation story." },
    { signal: '"We\'re really interested in AI at the edge"', product: "NAI", action: "O&G: predictive maintenance, anomaly detection. Honeywell/Emerson certified." },
    { signal: '"We\'re evaluating containers"', product: "NKP", action: "Run K8s anywhere — same platform on-prem and cloud. Edward Jones reference." },
  ],
  [
    { signal: '"Our secondary DR site is expensive"', product: "NC2 (2x)", action: "Pilot Light DR — 3 cloud nodes, spin up in minutes. Eliminate DR data center." },
    { signal: '"We just went through an acquisition"', product: "NCI + NCM + NUS", action: "Post-M&A IT consolidation — one platform to unify everything." },
    { signal: '"We need to modernize but can\'t rip and replace"', product: "NCI + AHV", action: "Run AHV alongside ESXi — migrate workloads at their pace." },
    { signal: '"Splunk is killing our budget"', product: "NCI", action: "Splunk is high IO. Nutanix architecture reduces cost of running significantly." },
    { signal: '"We\'re multi-cloud but can\'t manage it"', product: "NC2 + NCM (2x)", action: "One management plane across AWS, Azure, GCP, and on-prem." },
  ],
];

// Vertical content pillars
const VERTICAL_PILLARS = [
  { vertical: "Energy / O&G", accounts: "Valero, Bristow, Enbridge", themes: [
    "OT/IT convergence in refining and upstream operations",
    "Edge compute for predictive maintenance and anomaly detection",
    "Cybersecurity for critical infrastructure (Colonial Pipeline era)",
    "Low-carbon/energy transition greenfield site infrastructure",
    "Data sovereignty across multi-country operations",
  ]},
  { vertical: "Financial Services", accounts: "Frost Bank, IBC, Quantlab", themes: [
    "Regulatory compliance and documented DR audit trails",
    "Gen AI in banking — data sovereignty vs. cloud LLM access",
    "Distributed branch infrastructure at scale",
    "High-frequency trading compute and ultra-low latency",
    "Cross-border digital banking modernization",
  ]},
  { vertical: "Retail / Grocery", accounts: "HEB", themes: [
    "E-commerce fulfillment center infrastructure scaling",
    "AI/ML for demand forecasting and inventory optimization",
    "Store expansion IT — scaling without scaling headcount",
    "Private data center ownership vs. cloud migration debate",
    "Supply chain visibility and real-time analytics at the edge",
  ]},
  { vertical: "Media / Entertainment", accounts: "iHeart Media", themes: [
    "Elastic compute for live events and peak streaming",
    "Audience data platform security and compliance (250M+ profiles)",
    "Cost reduction mandates post-restructuring",
    "Podcast and streaming infrastructure at scale",
    "Advertising technology and real-time bidding compute",
  ]},
  { vertical: "Insurance", accounts: "TX Mutual", themes: [
    "Regulated workload data sovereignty requirements",
    "Claims processing and underwriting high availability",
    "Fraud analytics and AI/ML on legacy compute",
    "Workers' comp automation and digital transformation",
    "Cyber insurance underwriting driving internal security posture",
  ]},
  { vertical: "Technology / Software", accounts: "Epicor, Indeed", themes: [
    "SaaS platform infrastructure modernization",
    "Multi-hyperscaler cloud cost optimization",
    "ITAR and regulated workload sovereign cloud",
    "Post-layoff IT rationalization and cloud spend reduction",
    "AI/ML model training infrastructure at scale",
  ]},
];

// Persona content pillars
const PERSONA_PILLARS = [
  { persona: "CIO / CTO", icon: "C", color: "#ef4444", topics: [
    "Total cost of ownership across hybrid environments",
    "Board-level AI strategy and data governance",
    "Vendor consolidation as competitive advantage",
    "Platform flexibility — avoiding 5-year regret decisions",
    "Risk reduction in infrastructure modernization",
  ]},
  { persona: "VP of Infrastructure / Platform Engineering", icon: "V", color: "#f59e0b", topics: [
    "One operational model across on-prem and cloud",
    "Hypervisor choice without vendor lock-in",
    "Self-service provisioning for dev teams",
    "Lifecycle management without maintenance windows",
    "Cloud cost allocation and chargeback visibility",
  ]},
  { persona: "Director / Sr Manager", icon: "D", color: "#3b82f6", topics: [
    "Day-to-day operational simplification",
    "Automation of provisioning, patching, and scaling",
    "Reducing ticket volume and escalations",
    "Performance benchmarks and proof points",
    "Migration planning and timeline expectations",
  ]},
  { persona: "Cloud / DevOps Engineer", icon: "E", color: "#10b981", topics: [
    "Kubernetes on any infrastructure — NKP",
    "CI/CD pipeline integration",
    "Infrastructure-as-code and API-first management",
    "Container workload portability",
    "Developer self-service without shadow IT",
  ]},
  { persona: "Security / CISO", icon: "S", color: "#8b5cf6", topics: [
    "Microsegmentation and east-west traffic control (Flow)",
    "Ransomware lateral movement prevention",
    "Zero-trust architecture at the infrastructure layer",
    "Data Lens — 10-minute threat containment",
    "Compliance automation for regulated industries",
  ]},
  { persona: "Finance / CFO", icon: "F", color: "#ec4899", topics: [
    "Predictable subscription pricing vs. surprise renewals",
    "40% cloud cost reduction with NC2",
    "ROI payback timelines (NCM: 5 months, NDB: 6 months)",
    "Capex to opex conversion benefits",
    "Vendor consolidation savings quantified",
  ]},
];

const CITIES_MAP: Record<string, string> = { "Houston": "#f97316", "San Antonio": "#3b82f6", "Austin": "#10b981", "Dallas": "#8b5cf6", "Other": "#6b7280" };

// ── Components ────────────────────────────────────────────────────────────────
const Badge = ({ children, color = "#3b82f6" }: { children: React.ReactNode; color?: string }) => (
  <span style={{ background: color + "18", color, padding: "2px 10px", borderRadius: 12, fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" }}>{children}</span>
);
const TierBadge = ({ tier }: { tier: string }) => {
  const colors: Record<string, string> = { A: "#f59e0b", B: "#3b82f6", C: "#8b5cf6", D: "#6b7280" };
  return <Badge color={colors[tier] || "#6b7280"}>Tier {tier}</Badge>;
};
const NC2Badge = () => <Badge color="#ff6b35">NC2 2x</Badge>;
const CityBadge = ({ city }: { city: string }) => <Badge color={CITIES_MAP[city] || CITIES_MAP["Other"]}>{city}</Badge>;
const StatusDot = ({ status }: { status: string }) => {
  const colors: Record<string, string> = { "Active Prospecting": "#10b981", "Existing Customer": "#3b82f6", "Needs Contacts": "#f59e0b", "Deprioritized": "#6b7280" };
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13 }}><span style={{ width: 8, height: 8, borderRadius: "50%", background: colors[status] || "#6b7280" }} />{status}</span>;
};
const Card = ({ children, style = {}, onClick }: { children: React.ReactNode; style?: Record<string, unknown>; onClick?: () => void }) => (
  <div onClick={onClick} style={{ background: "#fff", borderRadius: 12, border: "1px solid #e5e7eb", padding: 20, ...style, cursor: onClick ? "pointer" : "default" }}>{children}</div>
);
const SectionTitle = ({ children, sub }: { children: React.ReactNode; sub?: string }) => (
  <div style={{ marginBottom: 16 }}>
    <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#111827" }}>{children}</h2>
    {sub && <p style={{ margin: "4px 0 0", fontSize: 13, color: "#6b7280" }}>{sub}</p>}
  </div>
);
const StatCard = ({ label, value, sub, color = "#111" }: { label: string; value: string | number; sub?: string; color?: string }) => (
  <Card style={{ textAlign: "center", flex: 1, minWidth: 130 }}>
    <div style={{ fontSize: 26, fontWeight: 800, color, lineHeight: 1.1 }}>{value}</div>
    <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>{label}</div>
    {sub && <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 2 }}>{sub}</div>}
  </Card>
);

// ── Tab: Daily Brief ──────────────────────────────────────────────────────────
const DailyBrief = () => {
  const today = new Date();
  const dayOfWeek = today.getDay();
  const dateStr = today.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  const openerSet = DAILY_OPENERS[dayOfWeek % DAILY_OPENERS.length];
  const signalSet = SIGNAL_SETS[dayOfWeek % SIGNAL_SETS.length];
  const giftsSent = CONTACTS.filter(c => c.giftSent).length;
  const tierCounts: Record<string, number> = { "C-Suite": 0, VP: 0, Director: 0, Manager: 0, Engineer: 0, TBD: 0 };
  CONTACTS.forEach(c => { if (tierCounts[c.tier] !== undefined) tierCounts[c.tier]++; });

  // Prioritized news feed - ordered by account priority
  const prioritizedAccounts = ACCOUNTS.filter(a => a.status !== "Deprioritized").sort((a, b) => a.priority - b.priority);

  return (
    <div>
      <SectionTitle sub={dateStr}>Good Morning, Suzanne</SectionTitle>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
        <StatCard label="Active Accounts" value="13" sub="9A + 1B + 3C" color="#f59e0b" />
        <StatCard label="Annual SAM" value="$26.4M" sub="Excl. Vitol" color="#10b981" />
        <StatCard label="Contacts" value={CONTACTS.length} sub={`${giftsSent} gifts sent`} color="#3b82f6" />
        <StatCard label="NC2 (2x)" value={ACCOUNTS.filter(a => a.nc2Flag).length} color="#ff6b35" />
      </div>

      {/* Contact Pyramid */}
      <Card style={{ marginBottom: 16 }}>
        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Relationship Pyramid</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {Object.entries(tierCounts).filter(([,v]) => v > 0).map(([tier, count]) => (
            <div key={tier} style={{ flex: 1, minWidth: 80, textAlign: "center", padding: "8px 4px", background: tier === "C-Suite" ? "#fef2f218" : tier === "VP" ? "#fffbeb18" : "#f9fafb", borderRadius: 8, border: "1px solid #f3f4f6" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: tier === "C-Suite" ? "#ef4444" : tier === "VP" ? "#f59e0b" : tier === "Director" ? "#3b82f6" : "#6b7280" }}>{count}</div>
              <div style={{ fontSize: 11, color: "#6b7280" }}>{tier === "TBD" ? "Needs Title" : tier + "s"}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Priority Actions */}
      <Card style={{ marginBottom: 16, border: "2px solid #fef3c7", background: "#fffbeb" }}>
        <div style={{ fontWeight: 700, color: "#92400e", marginBottom: 8, fontSize: 15 }}>Priority Actions</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { tag: "URGENT", color: "#991b1b", bg: "#fee2e2", text: "Complete secondary outreach emails for April prospecting plan", sub: "First-touch gifts delivered — email follow-ups need tailoring for each contact" },
            { tag: "BUILD", color: "#92400e", bg: "#fef3c7", text: "Map contacts for Epicor, Indeed, Quantlab, Enbridge", sub: "4 accounts with zero contacts — agent will research via LinkedIn and public sources" },
            { tag: "NC2 2x", color: "#9a3412", bg: "#fff7ed", text: "Identify AWS reps covering your Tier A accounts", sub: "NC2 = double commission + double quota retirement — AWS rep co-sell is critical" },
          ].map((a, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <span style={{ background: a.bg, color: a.color, borderRadius: 6, padding: "2px 8px", fontSize: 11, fontWeight: 700, marginTop: 2, whiteSpace: "nowrap" }}>{a.tag}</span>
              <div><div style={{ fontSize: 14, fontWeight: 600 }}>{a.text}</div><div style={{ fontSize: 12, color: "#6b7280" }}>{a.sub}</div></div>
            </div>
          ))}
        </div>
      </Card>

      {/* Prioritized News Feed */}
      <SectionTitle sub="Accounts ordered by priority — Tier A first, then by SAM and engagement level">Account News Feed</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
        {prioritizedAccounts.slice(0, 8).map((a, i) => (
          <Card key={i} style={{ padding: "14px 16px", borderLeft: `4px solid ${a.tier === "A" ? "#f59e0b" : a.tier === "B" ? "#3b82f6" : "#8b5cf6"}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontWeight: 700, fontSize: 14 }}>#{a.priority} {a.name}</span>
                <TierBadge tier={a.tier} />
                {a.nc2Flag && <NC2Badge />}
                <CityBadge city={a.city} />
              </div>
              <span style={{ fontSize: 12, color: "#9ca3af" }}>{a.samAnnual}/yr</span>
            </div>
            <div style={{ fontSize: 12, color: "#6b7280", fontStyle: "italic" }}>
              Agent will populate: latest news, job postings, leadership changes, earnings commentary, event appearances
            </div>
          </Card>
        ))}
        <div style={{ fontSize: 12, color: "#9ca3af", textAlign: "center", padding: 8 }}>+ {prioritizedAccounts.length - 8} more accounts monitored</div>
      </div>

      {/* Today's Openers */}
      <SectionTitle sub="Fresh variations daily — practice these before your first call">Today's Best Openers</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
        {openerSet.map((o, i) => (
          <Card key={i} style={{ borderLeft: `4px solid ${o.product.includes("NC2") ? "#ff6b35" : "#3b82f6"}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <Badge color={o.product.includes("NC2") ? "#ff6b35" : "#3b82f6"}>{o.product}</Badge>
              <span style={{ fontSize: 11, color: "#9ca3af" }}>{o.context}</span>
            </div>
            <div style={{ fontSize: 14, color: "#111827", fontStyle: "italic", lineHeight: 1.5 }}>"{o.opener}"</div>
          </Card>
        ))}
      </div>

      {/* Today's Signal Drill */}
      <SectionTitle sub="Rotating set — stay sharp on signal-to-product mapping">Signal Recognition Drill</SectionTitle>
      <Card>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {signalSet.map((s, i) => (
            <div key={i} style={{ display: "flex", gap: 12, padding: "8px 0", borderBottom: i < signalSet.length - 1 ? "1px solid #f3f4f6" : "none", fontSize: 13, alignItems: "flex-start" }}>
              <div style={{ flex: 2, fontStyle: "italic", color: "#374151" }}>{s.signal}</div>
              <div style={{ flex: 1 }}><Badge color={s.product.includes("NC2") ? "#ff6b35" : "#3b82f6"}>{s.product}</Badge></div>
              <div style={{ flex: 2, color: "#6b7280" }}>{s.action}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

// ── Tab: Accounts ─────────────────────────────────────────────────────────────
const AccountsDashboard = () => {
  const [filterTier, setFilterTier] = useState("all");
  const [filterCity, setFilterCity] = useState("all");
  const filtered = ACCOUNTS.filter(a => {
    if (filterTier !== "all" && a.tier !== filterTier) return false;
    if (filterCity !== "all" && !a.city.includes(filterCity)) return false;
    return true;
  });
  return (
    <div>
      <SectionTitle sub={`${ACCOUNTS.length} accounts — sorted by priority`}>Account Dashboard</SectionTitle>
      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        {["all","A","B","C"].map(t => (
          <button key={t} onClick={() => setFilterTier(t)} style={{ padding: "6px 14px", borderRadius: 8, border: filterTier === t ? "2px solid #3b82f6" : "1px solid #d1d5db", background: filterTier === t ? "#eff6ff" : "#fff", fontSize: 13, fontWeight: 600, color: filterTier === t ? "#1d4ed8" : "#374151", cursor: "pointer" }}>
            {t === "all" ? "All Tiers" : `Tier ${t}`}
          </button>
        ))}
        <div style={{ width: 1, background: "#e5e7eb" }} />
        {["all","Houston","Austin","San Antonio"].map(c => (
          <button key={c} onClick={() => setFilterCity(c)} style={{ padding: "6px 14px", borderRadius: 8, border: filterCity === c ? "2px solid #3b82f6" : "1px solid #d1d5db", background: filterCity === c ? "#eff6ff" : "#fff", fontSize: 13, fontWeight: 600, color: filterCity === c ? "#1d4ed8" : "#374151", cursor: "pointer" }}>
            {c === "all" ? "All Cities" : c}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {filtered.map((a, i) => (
          <Card key={i}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <span style={{ fontSize: 17, fontWeight: 700 }}>{a.name}</span>
                  <TierBadge tier={a.tier} />
                  {a.nc2Flag && <NC2Badge />}
                  <CityBadge city={a.city} />
                  {a.status === "Existing Customer" && <Badge color="#10b981">Customer</Badge>}
                </div>
                <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 8 }}>{a.industry}</div>
                <div style={{ display: "flex", gap: 16, fontSize: 13, flexWrap: "wrap" }}>
                  <span><strong>3-Yr SAM:</strong> {a.sam3yr}</span>
                  <span><strong>Annual:</strong> {a.samAnnual}</span>
                  <span><strong>Contacts:</strong> <span style={{ color: a.contacts === 0 ? "#ef4444" : "#111" }}>{a.contacts}</span></span>
                  <StatusDot status={a.status} />
                </div>
              </div>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap", maxWidth: 240 }}>
                {a.topProducts.slice(0, 6).map((p, j) => (
                  <span key={j} style={{ background: p === "NC2" ? "#ff6b3518" : "#f3f4f6", color: p === "NC2" ? "#ff6b35" : "#374151", padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600 }}>{p}</span>
                ))}
              </div>
            </div>
            {a.challenges && a.challenges.length > 0 && (
              <div style={{ marginTop: 10, padding: "8px 12px", background: "#f9fafb", borderRadius: 8, fontSize: 12, color: "#4b5563" }}>
                <strong>Top Challenge:</strong> {a.challenges[0]}
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};

// ── Tab: Contacts ─────────────────────────────────────────────────────────────
const ContactsView = () => {
  const [search, setSearch] = useState("");
  const [filterCompany, setFilterCompany] = useState("all");
  const [filterTierLevel, setFilterTierLevel] = useState("all");
  const companies = [...new Set(CONTACTS.map(c => c.company))].sort();
  const tiers = ["C-Suite","VP","Director","Manager","Engineer","TBD"];
  const tierCounts: Record<string, number> = {};
  tiers.forEach(t => { tierCounts[t] = CONTACTS.filter(c => c.tier === t).length; });

  const filtered = CONTACTS.filter(c => {
    if (search && !c.name.toLowerCase().includes(search.toLowerCase()) && !c.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterCompany !== "all" && c.company !== filterCompany) return false;
    if (filterTierLevel !== "all" && c.tier !== filterTierLevel) return false;
    return true;
  });

  return (
    <div>
      <SectionTitle sub={`${CONTACTS.length} contacts across ${companies.length} companies`}>Contact Profiles</SectionTitle>

      {/* Seniority Breakdown */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        {tiers.map(t => (
          <div key={t} onClick={() => setFilterTierLevel(filterTierLevel === t ? "all" : t)} style={{ flex: 1, minWidth: 90, textAlign: "center", padding: "10px 4px", background: filterTierLevel === t ? "#eff6ff" : "#fff", borderRadius: 10, border: filterTierLevel === t ? "2px solid #3b82f6" : "1px solid #e5e7eb", cursor: "pointer" }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: t === "C-Suite" ? "#ef4444" : t === "VP" ? "#f59e0b" : t === "Director" ? "#3b82f6" : t === "Manager" ? "#10b981" : t === "Engineer" ? "#8b5cf6" : "#9ca3af" }}>{tierCounts[t]}</div>
            <div style={{ fontSize: 11, color: "#6b7280", fontWeight: 600 }}>{t === "TBD" ? "Needs Title" : t + "s"}</div>
          </div>
        ))}
      </div>

      {/* City Breakdown */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        {Object.entries(CITIES_MAP).filter(([c]) => c !== "Other").map(([city, color]) => {
          const count = CONTACTS.filter(c => c.city.includes(city)).length;
          return (
            <Card key={city} style={{ flex: 1, minWidth: 100, textAlign: "center", borderTop: `3px solid ${color}`, padding: 12 }}>
              <div style={{ fontSize: 22, fontWeight: 800, color }}>{count}</div>
              <div style={{ fontSize: 11, color: "#6b7280" }}>{city}</div>
            </Card>
          );
        })}
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or title..." style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid #d1d5db", fontSize: 13, width: 220 }} />
        <select value={filterCompany} onChange={e => setFilterCompany(e.target.value)} style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid #d1d5db", fontSize: 13 }}>
          <option value="all">All Companies</option>
          {companies.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <button onClick={() => { setFilterTierLevel("all"); setFilterCompany("all"); setSearch(""); }} style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid #d1d5db", background: "#fff", fontSize: 13, cursor: "pointer" }}>Clear</button>
      </div>

      {/* Table */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#f9fafb", borderBottom: "2px solid #e5e7eb" }}>
              {["Name","Company","Title","Level","Products","City","Gift","Sent"].map(h => (
                <th key={h} style={{ padding: "10px 12px", textAlign: "left", fontWeight: 700, color: "#374151", fontSize: 11, textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((c, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #f3f4f6", background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                <td style={{ padding: "10px 12px", fontWeight: 600 }}>{c.name}</td>
                <td style={{ padding: "10px 12px" }}>{c.company}</td>
                <td style={{ padding: "10px 12px", maxWidth: 200, color: c.title ? "#374151" : "#d1d5db" }}>{c.title || "— needs research"}</td>
                <td style={{ padding: "10px 12px" }}><Badge color={c.tier === "C-Suite" ? "#ef4444" : c.tier === "VP" ? "#f59e0b" : c.tier === "Director" ? "#3b82f6" : "#6b7280"}>{c.tier}</Badge></td>
                <td style={{ padding: "10px 12px" }}>
                  <div style={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
                    {c.product.split("/").map((p, j) => (
                      <span key={j} style={{ background: p.trim() === "NC2" ? "#ff6b3518" : "#f3f4f6", color: p.trim() === "NC2" ? "#ff6b35" : "#374151", padding: "1px 6px", borderRadius: 4, fontSize: 11 }}>{p.trim()}</span>
                    ))}
                  </div>
                </td>
                <td style={{ padding: "10px 12px" }}><CityBadge city={c.city} /></td>
                <td style={{ padding: "10px 12px", fontSize: 12, color: "#6b7280" }}>{c.gift || "—"}</td>
                <td style={{ padding: "10px 12px", textAlign: "center" }}>{c.giftSent ? <span style={{ color: "#10b981" }}>Y</span> : <span style={{ color: "#d1d5db" }}>—</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ── Tab: NC2 ──────────────────────────────────────────────────────────────────
const NC2Tracker = () => {
  const nc2Accounts = ACCOUNTS.filter(a => a.nc2Flag);
  return (
    <div>
      <SectionTitle sub="2x Commission + 2x Quota Retirement — your highest-leverage product">NC2 Pipeline & AWS Rep Tracker</SectionTitle>
      <Card style={{ marginBottom: 20, background: "#fff7ed", border: "2px solid #fed7aa" }}>
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap", alignItems: "center" }}>
          <div><div style={{ fontSize: 32, fontWeight: 800, color: "#ff6b35" }}>{nc2Accounts.length}</div><div style={{ fontSize: 13, color: "#9a3412" }}>NC2-qualified accounts</div></div>
          <div style={{ flex: 1, fontSize: 13, color: "#78350f", lineHeight: 1.6 }}>
            <strong>Why NC2 wins:</strong> Bare metal in AWS — same Nutanix platform on-prem and in cloud. ~40% cloud cost reduction. Cutover in under 5 minutes. Hyperscaler reps are compensated on utilization — they will co-sell with you.
          </div>
        </div>
      </Card>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {nc2Accounts.map((a, i) => {
          const nc2Contacts = CONTACTS.filter(c => c.product.includes("NC2") && (a.name.toLowerCase().includes(c.company.toLowerCase()) || c.company.toLowerCase().includes(a.name.split(" ")[0].toLowerCase())));
          return (
            <Card key={i}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8, flexWrap: "wrap", gap: 8 }}>
                <div><div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ fontSize: 16, fontWeight: 700 }}>{a.name}</span><TierBadge tier={a.tier} /><CityBadge city={a.city} /></div><div style={{ fontSize: 13, color: "#6b7280", marginTop: 2 }}>{a.industry}</div></div>
                <div style={{ textAlign: "right", fontSize: 13 }}><strong style={{ color: "#ff6b35" }}>{a.samAnnual}</strong>/yr</div>
              </div>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#6b7280", marginBottom: 4, textTransform: "uppercase" }}>NC2-Aligned Contacts</div>
                  {nc2Contacts.length > 0 ? nc2Contacts.map((c, j) => (
                    <div key={j} style={{ fontSize: 13, padding: "2px 0" }}><strong>{c.name}</strong> — {c.title || "title TBD"} {c.giftSent && <span style={{ color: "#10b981", fontSize: 11 }}>(gift sent)</span>}</div>
                  )) : <div style={{ fontSize: 13, color: "#d97706" }}>No NC2 contacts yet</div>}
                </div>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#6b7280", marginBottom: 4, textTransform: "uppercase" }}>AWS Rep</div>
                  <div style={{ fontSize: 13, color: "#d97706", fontStyle: "italic" }}>Not yet identified — agent will research</div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

// Product news - agent refreshes weekly
const PRODUCT_NEWS = [
  { code: "NCI", headline: "Agent will populate weekly", items: [
    "Latest customer wins and deployment stories",
    "New features and release notes",
    "Competitive positioning updates vs. Broadcom/VMware",
    "Analyst coverage and Gartner/Forrester mentions",
  ]},
  { code: "NC2", headline: "Agent will populate weekly", items: [
    "AWS/Azure/GCP partnership announcements",
    "Customer cloud cost reduction case studies",
    "New bare metal instance types and regions",
    "Hyperscaler co-sell program updates",
  ]},
  { code: "NDB", headline: "Agent will populate weekly", items: [
    "Database modernization customer stories",
    "New database engine support announcements",
    "Forrester/IDC ROI study updates",
    "Competitive wins against Oracle RAC / manual DBA",
  ]},
  { code: "NKP", headline: "Agent will populate weekly", items: [
    "Kubernetes adoption trends in enterprise",
    "NKP vs. OpenShift/Tanzu positioning updates",
    "Customer containerization journey stories",
    "Edge Kubernetes deployment case studies",
  ]},
  { code: "NAI", headline: "Agent will populate weekly", items: [
    "GPT-in-a-Box customer deployments",
    "On-prem AI vs. cloud GPU cost comparisons",
    "Data sovereignty and AI governance news",
    "New model support and GPU partnership updates",
  ]},
  { code: "NUS", headline: "Agent will populate weekly", items: [
    "NetApp/Pure/EMC competitive displacement stories",
    "Ransomware protection and Data Lens updates",
    "Storage cost reduction proof points",
    "New files/objects/block capability releases",
  ]},
  { code: "NCM", headline: "Agent will populate weekly", items: [
    "Cloud cost management and FinOps stories",
    "Self-service provisioning customer wins",
    "IDC 425% ROI study highlights",
    "Automation and compliance feature updates",
  ]},
  { code: "Flow", headline: "Agent will populate weekly", items: [
    "Microsegmentation adoption in enterprise",
    "Ransomware lateral movement prevention stories",
    "NSX competitive displacement case studies",
    "Zero-trust infrastructure positioning updates",
  ]},
];

// ── Tab: Playbook ─────────────────────────────────────────────────────────────
const PlaybookView = () => {
  const [subTab, setSubTab] = useState("products");
  const dayOfWeek = new Date().getDay();
  const signalSet = SIGNAL_SETS[dayOfWeek % SIGNAL_SETS.length];
  return (
    <div>
      <SectionTitle sub="Product reference, weekly news, and rotating signal drills">Product Playbook</SectionTitle>
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {[["products","Product Cards"],["news","Weekly Product News"],["signals","Signal Drill"]].map(([id, label]) => (
          <button key={id} onClick={() => setSubTab(id)} style={{ padding: "8px 16px", borderRadius: 8, border: subTab === id ? "2px solid #3b82f6" : "1px solid #d1d5db", background: subTab === id ? "#eff6ff" : "#fff", fontSize: 13, fontWeight: 600, color: subTab === id ? "#1d4ed8" : "#374151", cursor: "pointer" }}>{label}</button>
        ))}
      </div>

      {subTab === "products" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {PRODUCTS.map((p, i) => (
            <Card key={i} style={{ borderLeft: `4px solid ${p.code === "NC2" ? "#ff6b35" : "#3b82f6"}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 16, fontWeight: 800, color: p.code === "NC2" ? "#ff6b35" : "#111" }}>{p.code}</span>
                <span style={{ fontSize: 14, color: "#6b7280" }}>{p.name}</span>
                {p.commission === "2x" && <NC2Badge />}
              </div>
              <div style={{ fontSize: 13, color: "#374151", marginBottom: 4 }}>{p.pitch}</div>
              <div style={{ fontSize: 12, color: "#9ca3af" }}><strong>Replaces:</strong> {p.replaces}</div>
            </Card>
          ))}
        </div>
      )}

      {subTab === "news" && (
        <div>
          <Card style={{ marginBottom: 16, background: "#f0fdf4", border: "1px solid #bbf7d0" }}>
            <div style={{ fontSize: 13, color: "#166534", lineHeight: 1.5 }}>
              <strong>Refreshed weekly by agent.</strong> Covers customer wins, new features, competitive intel, analyst coverage, and marketing updates for each product. Read this to stay current on how Nutanix is being positioned in the market.
            </div>
          </Card>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {PRODUCT_NEWS.map((p, i) => (
              <Card key={i} style={{ borderLeft: `4px solid ${p.code === "NC2" ? "#ff6b35" : "#3b82f6"}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <span style={{ fontSize: 16, fontWeight: 800, color: p.code === "NC2" ? "#ff6b35" : "#111" }}>{p.code}</span>
                  <span style={{ fontSize: 12, color: "#9ca3af" }}>This Week's Intel</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {p.items.map((item, j) => (
                    <div key={j} style={{ fontSize: 13, color: "#4b5563", padding: "6px 10px", background: "#f9fafb", borderRadius: 6, borderLeft: "3px solid #e5e7eb" }}>
                      <span style={{ color: "#9ca3af", marginRight: 6, fontSize: 11 }}>PENDING</span> {item}
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {subTab === "signals" && (
        <div>
          <SectionTitle sub={`Set ${(dayOfWeek % SIGNAL_SETS.length) + 1} of ${SIGNAL_SETS.length} — rotates to keep you sharp`}>This Week's Signal Drill</SectionTitle>
          <Card>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {signalSet.map((s, i) => (
                <div key={i} style={{ display: "flex", gap: 12, padding: "8px 0", borderBottom: i < signalSet.length - 1 ? "1px solid #f3f4f6" : "none", fontSize: 13, alignItems: "flex-start" }}>
                  <div style={{ flex: 2, fontStyle: "italic", color: "#374151" }}>{s.signal}</div>
                  <div style={{ flex: 1 }}><Badge color={s.product.includes("NC2") ? "#ff6b35" : "#3b82f6"}>{s.product}</Badge></div>
                  <div style={{ flex: 2, color: "#6b7280" }}>{s.action}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

// ── Tab: Content ──────────────────────────────────────────────────────────────
const ContentView = () => {
  const [subTab, setSubTab] = useState("calendar");
  return (
    <div>
      <SectionTitle sub="LinkedIn strategy, vertical pillars, persona pillars, and quarterly newsletter">Content & Social Selling</SectionTitle>
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {[["calendar","Weekly Calendar"],["verticals","By Vertical"],["personas","By Persona"],["newsletter","Suzanne's Newsletter"]].map(([id, label]) => (
          <button key={id} onClick={() => setSubTab(id)} style={{ padding: "8px 16px", borderRadius: 8, border: subTab === id ? "2px solid #3b82f6" : "1px solid #d1d5db", background: subTab === id ? "#eff6ff" : "#fff", fontSize: 13, fontWeight: 600, color: subTab === id ? "#1d4ed8" : "#374151", cursor: "pointer" }}>{label}</button>
        ))}
      </div>

      {subTab === "calendar" && (
        <div>
          <Card style={{ marginBottom: 16, background: "#f0fdf4", border: "1px solid #bbf7d0" }}>
            <div style={{ fontWeight: 700, color: "#166534", marginBottom: 4 }}>Your LinkedIn</div>
            <div style={{ fontSize: 13 }}><a href="https://www.linkedin.com/in/suzanne-bessire-lipari-8850a8102" style={{ color: "#2563eb" }}>linkedin.com/in/suzanne-bessire-lipari-8850a8102</a> <span style={{ fontSize: 12, color: "#6b7280", marginLeft: 8 }}>Sales Navigator: Active</span></div>
          </Card>
          {[
            { day: "Tuesday", theme: "Industry Insight", desc: "Share a trend from your account industries. Tag companies or leaders. Show you understand their world.", audience: "Prospects + Thought Leaders", example: "\"Texas grocery is booming — HEB alone is adding 10+ stores. The IT challenge? Scaling infra without scaling headcount...\"" },
            { day: "Thursday", theme: "Nutanix + Hyperscaler", desc: "NC2, AWS/Azure partnerships, cloud cost stories. Tag hyperscaler reps. Bridge on-prem and cloud.", audience: "Partners + Prospects", example: "\"40% cloud cost reduction. Under 5-min cutover. Same platform on-prem and in AWS. NC2 isn't a migration — it's an extension.\"" },
            { day: "Saturday", theme: "Personal Brand", desc: "Career lessons, team wins, event recaps. Human side of enterprise sales.", audience: "Network Growth", example: "\"Best advice from 10 years of selling: understand how your customer makes money before you pitch how you'll save it.\"" },
          ].map((s, i) => (
            <Card key={i} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ background: "#3b82f6", color: "#fff", padding: "4px 12px", borderRadius: 6, fontSize: 13, fontWeight: 700 }}>{s.day}</span><span style={{ fontWeight: 700 }}>{s.theme}</span></div>
                <Badge color="#6b7280">{s.audience}</Badge>
              </div>
              <div style={{ fontSize: 13, color: "#374151", marginBottom: 8 }}>{s.desc}</div>
              <div style={{ background: "#f9fafb", padding: "10px 14px", borderRadius: 8, fontSize: 12, color: "#6b7280", fontStyle: "italic", borderLeft: "3px solid #d1d5db" }}>Example: {s.example}</div>
            </Card>
          ))}
        </div>
      )}

      {subTab === "verticals" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {VERTICAL_PILLARS.map((v, i) => (
            <Card key={i} style={{ borderLeft: "4px solid #3b82f6" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ fontSize: 16, fontWeight: 700 }}>{v.vertical}</span>
                <span style={{ fontSize: 12, color: "#6b7280" }}>{v.accounts}</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {v.themes.map((t, j) => (
                  <div key={j} style={{ fontSize: 13, color: "#374151", padding: "4px 0", borderBottom: j < v.themes.length - 1 ? "1px solid #f3f4f6" : "none" }}>
                    <span style={{ color: "#9ca3af", marginRight: 8 }}>{j + 1}.</span>{t}
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}

      {subTab === "personas" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {PERSONA_PILLARS.map((p, i) => (
            <Card key={i} style={{ borderLeft: `4px solid ${p.color}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: p.color + "20", color: p.color, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16 }}>{p.icon}</div>
                <span style={{ fontSize: 16, fontWeight: 700 }}>{p.persona}</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {p.topics.map((t, j) => (
                  <div key={j} style={{ fontSize: 13, color: "#374151", padding: "4px 0", borderBottom: j < p.topics.length - 1 ? "1px solid #f3f4f6" : "none" }}>{t}</div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}

      {subTab === "newsletter" && (
        <div>
          <Card style={{ marginBottom: 16, background: "#faf5ff", border: "2px solid #e9d5ff" }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#7c3aed", marginBottom: 6 }}>Suzanne's Quarterly Newsletter</div>
            <div style={{ fontSize: 13, color: "#6b21a8", lineHeight: 1.6 }}>
              Each quarter, the agent will synthesize the top news stories from your account news feed into a polished newsletter you can share with prospects and contacts.
              It positions you as a thought leader who tracks what matters in their industries — not just someone selling infrastructure.
            </div>
          </Card>
          <Card>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Newsletter Structure</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 13, color: "#374151" }}>
              <div style={{ padding: "8px 12px", background: "#f9fafb", borderRadius: 8 }}><strong>1. Macro Trend</strong> — One big theme across your verticals (e.g., "Texas enterprises are repatriating cloud workloads")</div>
              <div style={{ padding: "8px 12px", background: "#f9fafb", borderRadius: 8 }}><strong>2. Industry Spotlight</strong> — 2-3 notable moves from companies in your territory (earnings, expansions, tech investments)</div>
              <div style={{ padding: "8px 12px", background: "#f9fafb", borderRadius: 8 }}><strong>3. Technology Watch</strong> — Key shifts in hybrid cloud, AI, security, or Broadcom/VMware landscape</div>
              <div style={{ padding: "8px 12px", background: "#f9fafb", borderRadius: 8 }}><strong>4. Events & Conferences</strong> — Upcoming industry events worth attending or following</div>
              <div style={{ padding: "8px 12px", background: "#f9fafb", borderRadius: 8 }}><strong>5. Suzanne's Take</strong> — Your personal POV on one trend. This is what makes it yours.</div>
            </div>
            <div style={{ marginTop: 12, fontSize: 12, color: "#9ca3af" }}>First edition: Q2 2026 (April–June) — agent will compile from daily feed data</div>
          </Card>
        </div>
      )}
    </div>
  );
};

// Channel one-pager ideas - agent generates tailored messaging for each partner
const CHANNEL_ONE_PAGERS = [
  { partner: "AWS", status: "Template Ready", color: "#ff6b35", hook: "NC2 on AWS — 2x commission", pitch: "Nutanix runs on bare metal EC2. AWS reps get credited for utilization. NC2 accelerates cloud adoption without application refactoring.", themes: [
    "NC2 bare metal architecture on AWS — how it works technically",
    "Customer cloud cost reduction proof points (40-60% savings)",
    "Migration speed: VMware to NC2 on AWS in under 5 minutes cutover",
    "AWS rep compensation alignment — why they should co-sell with you",
    "Joint customer reference stories (use the Texas Mutual template as model)",
  ]},
  { partner: "Cisco", status: "Idea Phase", color: "#049fd9", hook: "Nutanix on Cisco UCS", pitch: "Nutanix software runs on Cisco UCS hardware. Joint customers get best-of-breed networking with Nutanix simplicity.", themes: [
    "Nutanix + Cisco UCS validated architecture",
    "Why Cisco reps should position Nutanix over VMware on UCS",
    "Joint HCI story — Cisco networking + Nutanix compute/storage",
    "Cisco ACI + Nutanix Flow complementary positioning",
  ]},
  { partner: "Azure", status: "Idea Phase", color: "#0078d4", hook: "NC2 on Azure", pitch: "Same Nutanix platform in Azure data centers. Appeals to Microsoft-first shops running Hyper-V and Azure Local.", themes: [
    "NC2 on Azure bare metal architecture",
    "Hyper-V and Azure Local complementary positioning",
    "Microsoft-first shops: hybrid cloud without leaving the Microsoft ecosystem",
    "Azure rep co-sell incentive structure",
  ]},
  { partner: "Dell", status: "Idea Phase", color: "#007db8", hook: "Nutanix on Dell PowerEdge", pitch: "Run Nutanix on Dell hardware. Competes with VxRail but gives customer hypervisor choice and cloud portability.", themes: [
    "Nutanix vs. VxRail — why Dell reps should consider both",
    "Dell hardware + Nutanix software: customer choice story",
    "Storage play: NUS vs. PowerStore competitive positioning",
    "When Dell reps win by positioning Nutanix over VMware",
  ]},
  { partner: "HPE", status: "Idea Phase", color: "#01a982", hook: "Nutanix on HPE ProLiant", pitch: "Nutanix certified on HPE hardware. Strong play for HPE reps displacing VMware on existing ProLiant footprint.", themes: [
    "HPE ProLiant + Nutanix validated configurations",
    "VMware displacement on existing HPE hardware base",
    "HPE GreenLake integration and positioning",
    "Joint customer cost reduction stories",
  ]},
  { partner: "Pure Storage", status: "Idea Phase", color: "#fe5000", hook: "Coexistence + NUS positioning", pitch: "Nutanix coexists with Pure for block storage but NUS competes on files/objects. Know when to co-sell vs. compete.", themes: [
    "Where Nutanix and Pure coexist vs. compete",
    "NUS files/objects vs. Pure FlashBlade positioning",
    "Joint infrastructure modernization story",
    "When Pure reps benefit from Nutanix compute platform",
  ]},
  { partner: "Cohesity", status: "Idea Phase", color: "#34b44a", hook: "Backup & Data Management", pitch: "Cohesity for backup/recovery on Nutanix platform. Complementary — not competitive.", themes: [
    "Cohesity backup on Nutanix infrastructure architecture",
    "Joint ransomware protection and cyber resilience story",
    "Data management across hybrid cloud environments",
    "Co-sell into accounts with backup modernization needs",
  ]},
  { partner: "NetApp", status: "Competitive", color: "#0067c5", hook: "NUS displacement target", pitch: "NetApp is a primary NUS displacement target. Know the competitive positioning and when to lead with storage.", themes: [
    "NUS vs. NetApp ONTAP total cost comparison",
    "Migration tooling and customer transition planning",
    "Ransomware protection: Data Lens vs. NetApp security",
    "When NetApp renewals create Nutanix entry points",
  ]},
];

// ── Tab: Channel ──────────────────────────────────────────────────────────────
const ChannelView = () => {
  const [subTab, setSubTab] = useState("reps");
  return (
    <div>
      <SectionTitle sub="Sell alongside Cisco, AWS, Azure, Dell, HPE, Pure, NetApp, Cohesity">Channel & OEM Partners</SectionTitle>
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {[["reps","Rep Tracker"],["onepagers","One-Pager Ideas"],["relationships","Key Relationships"]].map(([id, label]) => (
          <button key={id} onClick={() => setSubTab(id)} style={{ padding: "8px 16px", borderRadius: 8, border: subTab === id ? "2px solid #3b82f6" : "1px solid #d1d5db", background: subTab === id ? "#eff6ff" : "#fff", fontSize: 13, fontWeight: 600, color: subTab === id ? "#1d4ed8" : "#374151", cursor: "pointer" }}>{label}</button>
        ))}
      </div>

      {subTab === "reps" && (
        <div>
          <Card style={{ marginBottom: 16, background: "#faf5ff", border: "1px solid #e9d5ff" }}>
            <div style={{ fontSize: 13, color: "#6b21a8", lineHeight: 1.6 }}>
              Priority: <strong>AWS reps for NC2 accounts (2x commission)</strong>. Agent will research and populate rep assignments per account.
            </div>
          </Card>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {["Cisco","AWS","Azure","Cohesity","HPE","Dell","Pure","NetApp"].map((oem, i) => (
              <Card key={i} style={{ flex: "1 1 200px", textAlign: "center", borderTop: `3px solid ${oem === "AWS" ? "#ff6b35" : "#d1d5db"}` }}>
                <div style={{ fontSize: 16, fontWeight: 800, color: oem === "AWS" ? "#ff6b35" : "#374151" }}>{oem}</div>
                <div style={{ fontSize: 12, color: oem === "AWS" ? "#ff6b35" : "#6b7280", marginTop: 4 }}>{oem === "AWS" ? "Priority — NC2 2x" : "Mapping in progress"}</div>
                <div style={{ marginTop: 8, fontSize: 24, fontWeight: 800, color: "#d1d5db" }}>—</div>
                <div style={{ fontSize: 11, color: "#9ca3af" }}>reps mapped</div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {subTab === "onepagers" && (
        <div>
          <Card style={{ marginBottom: 16, background: "#fff7ed", border: "1px solid #fed7aa" }}>
            <div style={{ fontSize: 13, color: "#9a3412", lineHeight: 1.5 }}>
              <strong>Agent-generated one-pager ideas</strong> for each partner — explaining what Nutanix does and how it complements their offering. Model: your AWS x Nutanix one-pager for Texas Mutual. Agent will draft tailored versions.
            </div>
          </Card>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {CHANNEL_ONE_PAGERS.map((p, i) => (
              <Card key={i} style={{ borderLeft: `4px solid ${p.color}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 16, fontWeight: 800, color: p.color }}>{p.partner}</span>
                    <Badge color={p.status === "Template Ready" ? "#10b981" : p.status === "Competitive" ? "#ef4444" : "#6b7280"}>{p.status}</Badge>
                  </div>
                  <span style={{ fontSize: 12, color: "#6b7280", fontWeight: 600 }}>{p.hook}</span>
                </div>
                <div style={{ fontSize: 13, color: "#374151", marginBottom: 8 }}>{p.pitch}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#6b7280", marginBottom: 4, textTransform: "uppercase" }}>One-Pager Sections Agent Will Draft</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  {p.themes.map((t, j) => (
                    <div key={j} style={{ fontSize: 12, color: "#4b5563", padding: "4px 8px", background: "#f9fafb", borderRadius: 4 }}>{t}</div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {subTab === "relationships" && (
        <Card>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>Key Channel Relationships</div>
          <div style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.6 }}>
            60+ contacts across Pellera, SHI, WWT, Palo Alto, Cohesity, Fortinet, and Seneca. Notable: <strong>Craig Gaines</strong> (Pellera RVP — Hot, prior manager, internal champion).
            Nutanix is Switzerland — you sell alongside all of these players.
          </div>
        </Card>
      )}
    </div>
  );
};

// ── Tab: Events ───────────────────────────────────────────────────────────────
const EVENTS = [
  { name: "Nutanix .NEXT 2026", date: "May 2026", location: "TBD", type: "Nutanix", relevance: "Your own company's flagship event — meet prospects in person, bring Tier A contacts",
    accountSignals: ["All accounts — invite key contacts", "AWS/Azure/GCP partners will attend"],
    attendees: "Agent will monitor: LinkedIn RSVPs, speaker announcements, company registrations" },
  { name: "Gartner IT Infrastructure & Operations", date: "June 2026", location: "Las Vegas, NV", type: "Analyst", relevance: "VP/Director of Infra from your accounts likely attend. Nutanix is a Gartner MQ Leader.",
    accountSignals: ["Valero, HEB, Frost — enterprise IT teams attend", "iHeart — cost optimization track relevant to $150M mandate"],
    attendees: "Agent will monitor: speaker lists, company sponsorships, LinkedIn event engagement" },
  { name: "AWS re:Invent 2026", date: "Dec 2026", location: "Las Vegas, NV", type: "Hyperscaler", relevance: "NC2 on AWS showcase opportunity. Meet AWS reps and prospect cloud teams in one place.",
    accountSignals: ["Epicor, Indeed, iHeart — cloud-heavy accounts", "TX Mutual — NC2 candidate, free year offer"],
    attendees: "Agent will monitor: session proposals, company booth bookings, LinkedIn posts" },
  { name: "Microsoft Ignite 2026", date: "Nov 2026", location: "TBD", type: "Hyperscaler", relevance: "Azure Local / Hyper-V positioning. Relevant for Microsoft-first accounts.",
    accountSignals: ["Frost Bank — Microsoft ecosystem likely", "IBC Bank — potential Azure customer"],
    attendees: "Agent will monitor: attendee posts, session registrations" },
  { name: "CERAWeek", date: "Mar 2027", location: "Houston, TX", type: "Industry", relevance: "Premier energy conference. Valero, Bristow, Enbridge leadership attend. OT/IT convergence conversations.",
    accountSignals: ["Valero — senior leadership speaks/attends", "Enbridge, Bristow — energy infrastructure"],
    attendees: "Agent will monitor: speaker announcements, sponsor lists, Houston energy exec LinkedIn activity" },
  { name: "Grocery Shop / ShopTalk", date: "Fall 2026", location: "Las Vegas, NV", type: "Industry", relevance: "Retail technology conference. HEB technology leadership attends. AI/ML for retail track.",
    accountSignals: ["HEB — retail tech leadership", "Supply chain and AI/ML focus"],
    attendees: "Agent will monitor: retail CIO/CTO speaker lists, exhibitor announcements" },
  { name: "Texas Bankers Association Annual Convention", date: "May 2026", location: "San Antonio, TX", type: "Industry", relevance: "Regional banking event. Frost Bank and IBC leadership likely attend. Local event = easy to attend.",
    accountSignals: ["Frost Bank — Texas-only focus, relationship banking", "IBC Bank — existing customer, expansion opportunity"],
    attendees: "Agent will monitor: TBA website, LinkedIn posts from Texas banking executives" },
  { name: "RIMS (Risk & Insurance)", date: "Apr 2027", location: "TBD", type: "Industry", relevance: "Insurance industry conference. TX Mutual leadership and peers attend. Cyber risk and data sovereignty tracks.",
    accountSignals: ["TX Mutual — workers' comp industry leaders", "Fraud analytics and AI/ML discussion"],
    attendees: "Agent will monitor: insurance CIO/CTO speaker announcements" },
  { name: "KubeCon North America 2026", date: "Oct 2026", location: "TBD", type: "Technology", relevance: "Kubernetes conference. NKP positioning. Prospect cloud/DevOps engineers attend.",
    accountSignals: ["HEB — Antony Messerli (Principal Engineer, Platform)", "Frost Bank — Lee Evans (OpenShift Architect), Jason Moody (VP Platform Eng)"],
    attendees: "Agent will monitor: speaker submissions, CNCF member companies, LinkedIn engagement" },
];

const EventsView = () => {
  const [filterType, setFilterType] = useState("all");
  const types = ["all", "Nutanix", "Hyperscaler", "Industry", "Technology", "Analyst"];
  const filtered = EVENTS.filter(e => filterType === "all" || e.type === filterType);
  const typeColors: Record<string, string> = { Nutanix: "#024DA1", Hyperscaler: "#ff6b35", Industry: "#10b981", Technology: "#8b5cf6", Analyst: "#f59e0b" };

  return (
    <div>
      <SectionTitle sub="Events your prospects attend — agent monitors LinkedIn engagement, speaker lists, and company sponsorships">Events & Conference Calendar</SectionTitle>

      <Card style={{ marginBottom: 16, background: "#fffbeb", border: "1px solid #fef3c7" }}>
        <div style={{ fontSize: 13, color: "#92400e", lineHeight: 1.5 }}>
          <strong>How the agent tracks attendance:</strong> Monitors LinkedIn activity (RSVPs, posts mentioning events, speaker announcements), conference websites (sponsor/exhibitor lists), and company press releases. Flags when your contacts or their companies show engagement with an upcoming event.
        </div>
      </Card>

      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        {types.map(t => (
          <button key={t} onClick={() => setFilterType(t)} style={{ padding: "6px 14px", borderRadius: 8, border: filterType === t ? "2px solid #3b82f6" : "1px solid #d1d5db", background: filterType === t ? "#eff6ff" : "#fff", fontSize: 13, fontWeight: 600, color: filterType === t ? "#1d4ed8" : "#374151", cursor: "pointer" }}>
            {t === "all" ? "All Events" : t}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map((e, i) => (
          <Card key={i} style={{ borderLeft: `4px solid ${typeColors[e.type] || "#6b7280"}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8, flexWrap: "wrap", gap: 8 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 16, fontWeight: 700 }}>{e.name}</span>
                  <Badge color={typeColors[e.type]}>{e.type}</Badge>
                </div>
                <div style={{ fontSize: 13, color: "#6b7280" }}>{e.date} — {e.location}</div>
              </div>
            </div>
            <div style={{ fontSize: 13, color: "#374151", marginBottom: 10 }}>{e.relevance}</div>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: 250 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#6b7280", marginBottom: 4, textTransform: "uppercase" }}>Account Signals</div>
                {e.accountSignals.map((s, j) => (
                  <div key={j} style={{ fontSize: 12, color: "#4b5563", padding: "3px 0" }}>{s}</div>
                ))}
              </div>
              <div style={{ flex: 1, minWidth: 250 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#6b7280", marginBottom: 4, textTransform: "uppercase" }}>Attendee Tracking</div>
                <div style={{ fontSize: 12, color: "#d97706", fontStyle: "italic" }}>{e.attendees}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ── Main App ──────────────────────────────────────────────────────────────────
const TABS = [
  { id: "brief", label: "Daily Brief", icon: "☀" },
  { id: "accounts", label: "Accounts", icon: "◆" },
  { id: "contacts", label: "Contacts", icon: "●" },
  { id: "nc2", label: "NC2 Pipeline", icon: "▲" },
  { id: "events", label: "Events", icon: "◎" },
  { id: "playbook", label: "Playbook", icon: "■" },
  { id: "content", label: "Content", icon: "◇" },
  { id: "channel", label: "Channel", icon: "★" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("brief");
  const renderTab = () => {
    switch (activeTab) {
      case "brief": return <DailyBrief />;
      case "accounts": return <AccountsDashboard />;
      case "contacts": return <ContactsView />;
      case "nc2": return <NC2Tracker />;
      case "events": return <EventsView />;
      case "playbook": return <PlaybookView />;
      case "content": return <ContentView />;
      case "channel": return <ChannelView />;
      default: return <DailyBrief />;
    }
  };
  return (
    <div style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", background: "#f8fafc", minHeight: "100vh" }}>
      <div style={{ background: "linear-gradient(135deg, #024DA1 0%, #00A5E0 100%)", color: "#fff", padding: "14px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: 1200, margin: "0 auto" }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.5 }}>NUTANIX COMMAND CENTER</div>
            <div style={{ fontSize: 12, opacity: 0.85 }}>Suzanne Lipari — Advisory Enterprise AE — Houston Territory</div>
          </div>
          <div style={{ textAlign: "right", fontSize: 12, opacity: 0.85 }}>
            <div>SAM: <strong>$26.4M/yr</strong> (excl. Vitol)</div>
            <div>9A + 1B + 3C active</div>
          </div>
        </div>
      </div>
      <div style={{ background: "#fff", borderBottom: "1px solid #e5e7eb", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ display: "flex", maxWidth: 1200, margin: "0 auto", overflowX: "auto" }}>
          {TABS.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ padding: "12px 18px", background: "none", border: "none", borderBottom: activeTab === tab.id ? "3px solid #024DA1" : "3px solid transparent", fontSize: 13, fontWeight: activeTab === tab.id ? 700 : 500, color: activeTab === tab.id ? "#024DA1" : "#6b7280", cursor: "pointer", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 10 }}>{tab.icon}</span> {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 20px" }}>{renderTab()}</div>
      <div style={{ textAlign: "center", padding: "16px", fontSize: 11, color: "#9ca3af" }}>Internal Use Only — Mac Mini agent not yet connected — Reference docs updatable via dashboard admin (coming)</div>
    </div>
  );
}
