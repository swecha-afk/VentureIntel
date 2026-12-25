import type { CompanyIntelligence } from "@/types/company";

// Demo-mode data only. Illustrative, not verified against live sources —
// VentureIntel's live pipeline (search -> scrape -> extract) replaces
// this entirely once VITE_API_URL is configured. Figures here are
// representative placeholders for interface demonstration, not
// investment-grade facts.

const northstarAI: CompanyIntelligence = {
  company_name: "Northstar AI",
  description:
    "Northstar AI builds infrastructure for running large language models in regulated industries, giving banks and healthcare providers a way to deploy generative AI without sending data outside their own environment.",
  industry: "Artificial Intelligence — Infrastructure",
  founded: "2022",
  headquarters: "San Francisco, CA",
  founders: ["Alex Morgan", "Sarah Chen"],
  ceo: "Alex Morgan",
  employees: "120",
  products_and_services: [
    "Northstar Runtime — private model-serving layer for regulated environments",
    "Northstar Vault — encrypted retrieval and document indexing",
    "Compliance Console — audit trails for model inputs and outputs",
  ],
  business_model:
    "Usage-based enterprise licensing, sold directly to compliance and engineering teams, with annual contracts for the largest accounts.",
  funding: "$42M across Seed and Series A",
  revenue: "Not publicly disclosed",
  competitors: [
    {
      name: "Anterior Labs",
      relationship: "Direct competitor",
      relevance:
        "Also targets regulated-industry model deployment, with a stronger healthcare footprint.",
    },
    {
      name: "Fieldstone AI",
      relationship: "Adjacent competitor",
      relevance:
        "Focuses on financial services compliance tooling rather than model infrastructure directly.",
    },
    {
      name: "Open-source self-hosting (vLLM, Ollama)",
      relationship: "Substitute",
      relevance:
        "Larger engineering teams sometimes build in-house rather than buy.",
    },
  ],
  mission:
    "To make private, auditable AI deployment the default for institutions that cannot use public model APIs.",
  recent_developments: [
    {
      date: "2026-06",
      headline: "Closed $42M Series A led by a growth-stage infrastructure fund",
      summary:
        "Round intended to fund expansion into healthcare compliance workflows.",
      source_url: "https://example.com/northstar-series-a",
    },
    {
      date: "2026-02",
      headline: "Announced SOC 2 Type II certification",
      summary: "Positions the platform for larger enterprise procurement cycles.",
      source_url: "https://example.com/northstar-soc2",
    },
    {
      date: "2025-09",
      headline: "Launched Compliance Console",
      summary: "First dedicated audit-trail product for regulated model usage.",
      source_url: "https://example.com/northstar-console",
    },
  ],
  sources: [
    {
      title: "Northstar AI raises $42M Series A",
      url: "https://example.com/northstar-series-a",
      source_type: "Press coverage",
      relevance: "Funding and investor detail",
    },
    {
      title: "Northstar AI — company site",
      url: "https://example.com/northstar",
      source_type: "Official source",
      relevance: "Product and mission language",
    },
    {
      title: "Northstar AI achieves SOC 2 Type II",
      url: "https://example.com/northstar-soc2",
      source_type: "Press release",
      relevance: "Compliance milestone",
    },
  ],
  opportunities: [
    {
      label: "Regulated-industry demand for private AI is early and growing",
      detail:
        "Compliance requirements are pushing banks and hospitals toward on-premise or VPC-hosted model deployment rather than public APIs.",
      status: "source_backed",
    },
    {
      label: "Recent SOC 2 certification lowers enterprise sales friction",
      detail:
        "Removes a common procurement blocker for the largest prospective accounts.",
      status: "source_backed",
    },
  ],
  risks: [
    {
      label: "Exposed to open-source self-hosting as model quality improves",
      detail:
        "Well-resourced engineering teams may choose to self-host rather than pay for a managed layer.",
      status: "public_information",
    },
    {
      label: "Customer concentration in early enterprise accounts",
      detail:
        "Not confirmed by available sources — worth direct diligence with the company.",
      status: "needs_verification",
    },
  ],
  unknowns: [
    {
      label: "Current revenue and growth rate",
      detail: "Not publicly disclosed in any indexed source.",
      status: "needs_verification",
    },
    {
      label: "Headcount growth trajectory",
      detail: "Only a point-in-time employee estimate is available.",
      status: "needs_verification",
    },
  ],
  funding_timeline: [
    { date: "2022", amount_usd: 4_000_000, round: "Seed" },
    { date: "2026", amount_usd: 42_000_000, round: "Series A" },
  ],
  last_researched: "2026-09-01",
};

const perplexity: CompanyIntelligence = {
  company_name: "Perplexity",
  description:
    "Perplexity operates an AI-powered answer engine that combines real-time web retrieval with large language models, positioning itself as an alternative to traditional search.",
  industry: "Artificial Intelligence — Search",
  founded: "2022",
  headquarters: "San Francisco, CA",
  founders: ["Aravind Srinivas", "Denis Yarats", "Johnny Ho", "Andy Konwinski"],
  ceo: "Aravind Srinivas",
  employees: "Several hundred (demo estimate)",
  products_and_services: [
    "Perplexity Search — conversational, citation-backed answer engine",
    "Perplexity Pro — subscription tier with extended model access",
    "Enterprise offering for internal knowledge search",
  ],
  business_model:
    "Freemium consumer product with a paid subscription tier, alongside enterprise and API licensing.",
  funding: "Multiple rounds; large late-stage valuation (demo estimate)",
  revenue: "Not publicly disclosed",
  competitors: [
    { name: "Google Search", relationship: "Incumbent", relevance: "Dominant in query volume and ad-based distribution." },
    { name: "OpenAI (ChatGPT Search)", relationship: "Direct competitor", relevance: "Overlapping conversational-search positioning." },
    { name: "Google Gemini / AI Overviews", relationship: "Platform competitor", relevance: "Bundled into the default search surface." },
  ],
  mission: "To replace the search engine with a direct answer engine.",
  recent_developments: [
    { date: "2026-04", headline: "Expanded enterprise search offering", summary: "Positioned toward internal knowledge workflows.", source_url: "https://example.com/perplexity-enterprise" },
    { date: "2025-11", headline: "Raised additional late-stage capital", summary: "Reported valuation increase in press coverage.", source_url: "https://example.com/perplexity-funding" },
  ],
  sources: [
    { title: "Perplexity — company site", url: "https://example.com/perplexity", source_type: "Official source", relevance: "Product overview" },
    { title: "Perplexity funding coverage", url: "https://example.com/perplexity-funding", source_type: "Press coverage", relevance: "Valuation and investor detail" },
  ],
  opportunities: [
    { label: "Growing user appetite for conversational search", detail: "Public usage reporting suggests fast query growth relative to incumbents.", status: "public_information" },
  ],
  risks: [
    { label: "Platform risk from Google and OpenAI bundling AI search natively", detail: "Both control default distribution surfaces.", status: "public_information" },
  ],
  unknowns: [
    { label: "Unit economics of free-tier usage", detail: "Not disclosed in available sources.", status: "needs_verification" },
  ],
  last_researched: "2026-09-05",
};

const zepto: CompanyIntelligence = {
  company_name: "Zepto",
  description:
    "Zepto operates a quick-commerce grocery delivery service in India, built around a dark-store network designed for delivery within minutes of ordering.",
  industry: "Quick Commerce / E-commerce",
  founded: "2021",
  headquarters: "Mumbai, India",
  founders: ["Aadit Palicha", "Kaivalya Vohra"],
  ceo: "Aadit Palicha",
  employees: "Several thousand including delivery network (demo estimate)",
  products_and_services: [
    "Zepto app — on-demand grocery and household delivery",
    "Dark-store fulfillment network across major Indian cities",
    "Zepto Cafe — quick-commerce food and beverage pilot",
  ],
  business_model:
    "Direct-to-consumer delivery with delivery and platform fees, supported by a dense dark-store logistics network.",
  funding: "Multiple growth-stage rounds (demo estimate)",
  revenue: "Growing; not fully disclosed",
  competitors: [
    { name: "Blinkit", relationship: "Direct competitor", relevance: "Largest quick-commerce rival in the same metros." },
    { name: "Swiggy Instamart", relationship: "Direct competitor", relevance: "Backed by an existing food-delivery user base." },
    { name: "BigBasket", relationship: "Adjacent competitor", relevance: "Slower delivery but broader catalog." },
  ],
  mission: "To make grocery delivery fast enough that planning ahead becomes unnecessary.",
  recent_developments: [
    { date: "2026-05", headline: "Expanded dark-store footprint into new tier-2 cities", summary: "Part of a broader push beyond the largest metros.", source_url: "https://example.com/zepto-expansion" },
    { date: "2025-12", headline: "Piloted quick-commerce cafe format", summary: "Tests adjacent category beyond groceries.", source_url: "https://example.com/zepto-cafe" },
  ],
  sources: [
    { title: "Zepto — company site", url: "https://example.com/zepto", source_type: "Official source", relevance: "Product and market detail" },
    { title: "Zepto expansion coverage", url: "https://example.com/zepto-expansion", source_type: "Press coverage", relevance: "Growth and footprint" },
  ],
  opportunities: [
    { label: "Large underpenetrated tier-2 city market", detail: "Quick-commerce adoption is still early outside the largest metros.", status: "public_information" },
  ],
  risks: [
    { label: "Thin delivery-economics margins are common in the category", detail: "Not confirmed specifically for this company.", status: "needs_verification" },
    { label: "Intense competition from well-capitalized rivals", detail: "Multiple direct competitors with comparable dark-store models.", status: "public_information" },
  ],
  unknowns: [
    { label: "Path to profitability timeline", detail: "Not disclosed in available sources.", status: "needs_verification" },
  ],
  last_researched: "2026-08-28",
};

const sarvamAI: CompanyIntelligence = {
  company_name: "Sarvam AI",
  description:
    "Sarvam AI develops large language models tuned for Indian languages, aiming to make generative AI usable across India's linguistic diversity rather than English alone.",
  industry: "Artificial Intelligence — Language Models",
  founded: "2023",
  headquarters: "Bengaluru, India",
  founders: ["Vivek Raghavan", "Pratyush Kumar"],
  ceo: "Vivek Raghavan",
  employees: "Small, research-heavy team (demo estimate)",
  products_and_services: [
    "Sarvam-1 — multilingual foundation model for Indian languages",
    "Speech-to-text and text-to-speech for Indian languages",
    "Enterprise and government deployment partnerships",
  ],
  business_model:
    "Model licensing and government/enterprise partnerships, alongside API access.",
  funding: "Early-stage rounds plus government-backed compute support (demo estimate)",
  revenue: "Pre-revenue or early revenue; not disclosed",
  competitors: [
    { name: "Krutrim", relationship: "Direct competitor", relevance: "Also building India-focused foundation models." },
    { name: "Global foundation model providers", relationship: "Indirect competitor", relevance: "Multilingual support is improving but not India-specialized." },
  ],
  mission: "To bring generative AI to every Indian language, not just English.",
  recent_developments: [
    { date: "2026-03", headline: "Selected for national AI compute initiative", summary: "Access to subsidized GPU capacity for model training.", source_url: "https://example.com/sarvam-compute" },
    { date: "2025-10", headline: "Released updated multilingual model", summary: "Expanded language coverage and benchmark performance.", source_url: "https://example.com/sarvam-model" },
  ],
  sources: [
    { title: "Sarvam AI — company site", url: "https://example.com/sarvam", source_type: "Official source", relevance: "Mission and product detail" },
    { title: "National compute initiative coverage", url: "https://example.com/sarvam-compute", source_type: "Press coverage", relevance: "Government partnership" },
  ],
  opportunities: [
    { label: "Government-backed compute access reduces training cost pressure", detail: "A structural advantage relative to unsubsidized competitors.", status: "source_backed" },
  ],
  risks: [
    { label: "Competing against well-funded global labs on general capability", detail: "Differentiation rests on language specialization holding up over time.", status: "public_information" },
  ],
  unknowns: [
    { label: "Commercial traction outside government partnerships", detail: "Not disclosed in available sources.", status: "needs_verification" },
  ],
  last_researched: "2026-09-10",
};

const ramp: CompanyIntelligence = {
  company_name: "Ramp",
  description:
    "Ramp provides corporate cards and spend-management software, combining payments with automated expense controls, accounting integrations, and bill pay.",
  industry: "Fintech — Spend Management",
  founded: "2019",
  headquarters: "New York, NY",
  founders: ["Eric Glyman", "Karim Atiyeh"],
  ceo: "Eric Glyman",
  employees: "Over a thousand (demo estimate)",
  products_and_services: [
    "Ramp Card — corporate charge cards with built-in controls",
    "Bill pay and accounts payable automation",
    "Expense management and accounting-software integrations",
  ],
  business_model:
    "Interchange revenue from card spend, plus software subscription tiers for larger finance teams.",
  funding: "Multiple growth-stage rounds; large late-stage valuation (demo estimate)",
  revenue: "Growing rapidly; not fully disclosed",
  competitors: [
    { name: "Brex", relationship: "Direct competitor", relevance: "Closest positioning in corporate cards and spend management." },
    { name: "Airbase", relationship: "Direct competitor", relevance: "Overlaps in accounts-payable automation." },
    { name: "American Express corporate cards", relationship: "Incumbent", relevance: "Legacy default for larger enterprises." },
  ],
  mission: "To help finance teams save time and money automatically, not just track spend after the fact.",
  recent_developments: [
    { date: "2026-06", headline: "Expanded accounts-payable automation suite", summary: "Broadened beyond cards into full AP workflows.", source_url: "https://example.com/ramp-ap" },
    { date: "2026-01", headline: "Reported continued revenue growth in press coverage", summary: "Cited as one of the faster-growing fintech companies by revenue run-rate.", source_url: "https://example.com/ramp-growth" },
  ],
  sources: [
    { title: "Ramp — company site", url: "https://example.com/ramp", source_type: "Official source", relevance: "Product detail" },
    { title: "Ramp growth coverage", url: "https://example.com/ramp-growth", source_type: "Press coverage", relevance: "Revenue and momentum signal" },
  ],
  opportunities: [
    { label: "Expanding from cards into full finance-team software suite", detail: "Broader product surface increases account stickiness.", status: "public_information" },
  ],
  risks: [
    { label: "Interchange-dependent revenue is sensitive to card-network economics", detail: "Structural exposure common across the spend-management category.", status: "public_information" },
  ],
  unknowns: [
    { label: "Net revenue retention and churn", detail: "Not disclosed in available sources.", status: "needs_verification" },
  ],
  last_researched: "2026-09-12",
};

const COMPANIES: Record<string, CompanyIntelligence> = {
  "northstar ai": northstarAI,
  perplexity: perplexity,
  zepto: zepto,
  "sarvam ai": sarvamAI,
  ramp: ramp,
};

function normalize(name: string): string {
  return name.trim().toLowerCase();
}

export function hasMockCompany(name: string): boolean {
  return normalize(name) in COMPANIES;
}

export function getMockCompany(name: string): CompanyIntelligence {
  return COMPANIES[normalize(name)];
}

export function slugify(name: string): string {
  return normalize(name).replace(/\s+/g, "-");
}

export function unslugify(slug: string): string {
  return slug.replace(/-/g, " ");
}
