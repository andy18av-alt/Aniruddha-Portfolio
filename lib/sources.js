// Source registry for grounded answers and tailored pages.
//
// Every entry repeats something already public on the site or in the résumé PDF. The
// Ask AI guide and the fit check may only state facts found here. A citation scrolls to
// and highlights `target` on the home page, or opens `href` (a page or the résumé).
// Tailored application pages (lib/applications.js) also pull their proof from here.
//
// To change a fact, change it on the page or résumé first, then mirror the wording here.

const RESUME = '/Aniruddha_Vanshiv_Resume.pdf';

export const SOURCES = [
  // ---- Leadership impact tiles (#impact)
  {
    id: 'impact-years', label: 'Impact · 13+ years', href: '/#impact', target: 'src-impact-years',
    text: '13+ years of experience in operations and strategy. 11 years at Flipkart, July 2015 to July 2026, after retail operations at Bharat Petroleum (2010 to 2012). Scope: post-order experience, returns, Gross-to-Net, Trust & Safety design and marketplace policy. Now applying AI to operations, with working prototypes such as TrustOS and EVA.',
  },
  {
    id: 'impact-80cr', label: 'Impact · ₹80Cr+', href: '/#impact', target: 'src-impact-80cr',
    text: '₹80Cr+ business impact realized across the portfolio of programs. Connected customer experience, returns, policy and operational mechanisms, working with Product, Engineering, Analytics, Finance and Business.',
  },
  {
    id: 'impact-g2n', label: 'Impact · 250+ bps G2N', href: '/#impact', target: 'src-impact-g2n',
    text: 'Marketplace Gross-to-Net improved by 250+ bps. Prioritized interventions through structured problem decomposition and data, and built scalable mechanisms instead of one-off fixes.',
  },
  {
    id: 'impact-returns', label: 'Impact · returns experience', href: '/#impact', target: 'src-impact-returns',
    text: 'Redesigned customer-facing and operational returns mechanisms, using data to find experience defects and failure points. Returns experience score up 100+ bps; returns imperfections down 1,200+ ppm. Customers impacted: millions, across trust, CX and reverse logistics.',
  },
  {
    id: 'impact-enterprise', label: 'Impact · charters', href: '/#impact', target: 'src-impact-enterprise',
    text: 'Charters: Smartchecks personalization, Rules Platform migration, Perfect Order Experience and hyperlocal expansion, working with Product, Engineering, Analytics, Operations, Finance and Business teams. Policy deployment turnaround improved from 7 days to 24 hours.',
  },

  // ---- Experience (#experience)
  {
    id: 'exp-flipkart', label: 'Experience · Flipkart', href: '/#experience', target: 'src-exp-flipkart',
    text: 'Flipkart India Pvt Ltd, Associate Director — Gross to Net / Trust & Safety / CX, Jul 2015 — Jul 2026, Bengaluru. Trust & Safety transformation across the marketplace ecosystem; reverse logistics and customer experience redesign; fraud prevention and marketplace governance frameworks; hyperlocal initiatives and operational redesign; AI-enabled operational systems and intelligent automation; large-scale cross-functional execution across Product, Engineering, Analytics, Finance and Business.',
  },
  {
    id: 'exp-team', label: 'Experience · team and footprint', href: '/#experience', target: 'src-exp-flipkart',
    text: 'Governed seller contact and incident management for marketplace operations: a seller-support footprint of about 200 people, alongside a directly managed team of 7.',
  },
  {
    id: 'exp-counterfeit', label: 'Experience · anti-counterfeit', href: '/#experience', target: 'src-exp-flipkart',
    text: 'Orchestrated anti-counterfeit strategy by proactively tracking violations, enabling faster takedowns, and strengthening brand governance frameworks, reducing platform counterfeits by 5 bps.',
  },
  {
    id: 'exp-bpcl', label: 'Experience · Bharat Petroleum', href: '/#experience', target: 'src-exp-bpcl',
    text: 'Bharat Petroleum Corporation Ltd, Executive Engineer — Retail, 2010 — 2012. Distributed operations across multi-site retail infrastructure; compliance and regulatory governance; infrastructure execution and process standardization; multi-site operational management.',
  },

  // ---- Case studies (#work and case pages)
  {
    id: 'trustos', label: 'Case study · TrustOS', href: '/case-studies/trustos', target: 'src-trustos',
    text: 'TrustOS, an AI-native Trust & Safety operating system: orchestrates explainable investigations, policy interpretation, risk intelligence and human-governed enforcement workflows. Built independently, end to end: the product thesis, the agent design, the governance rules and the working prototype. A multi-agent prototype with five specialist engines (evidence, policy, brand, risk council and decision) that turns a suspicious signal into an explainable recommendation, with human approval for consequential actions. Built with Lovable, React, Make and OpenAI. Live demo and public GitHub repository.',
  },
  {
    id: 'trustos-case', label: 'TrustOS · sample investigation', href: '/case-studies/trustos#walkthrough', target: null,
    text: 'TrustOS sample case TKT-1001: a customer alleges that AirPods Pro sold by SELLER-1004 are counterfeit. Risk score 80/100 (high), AI confidence medium, 3 matched policy rules, 5 behavioural indicators. No direct, conclusive evidence of counterfeiting, so no immediate enforcement: routed to manual Trust & Safety review with human approval required. Completed in 4.2 seconds. Representative, synthetic demo data.',
  },
  {
    id: 'eva', label: 'Case study · EVA', href: '/case-studies/eva', target: 'src-eva',
    text: 'EVA Command Center: an AI-powered operational decision-support platform that analyzes event incidents, recommends recovery strategies and orchestrates operational workflows. Architected for Google Gemini; the published demo runs on preset (deterministic) scenarios, and live Gemini orchestration is on the roadmap. Built for the Be10X AI Generalist Hackathon: product concept, multi-agent decision flow, dashboard and published prototype, using React, TypeScript, Vite, Tailwind CSS and Lovable. Live demo and public GitHub repository.',
  },
  {
    id: 'work-flipkart', label: 'Case study · Flipkart T&S', href: '/#work', target: 'src-work-0',
    text: 'Flipkart Trust & Safety Transformation: led strategic product initiatives that improved customer trust, strengthened marketplace integrity and optimized Gross-to-Net performance across large-scale commerce platforms (₹80Cr+ business impact, 250+ bps G2N improvement).',
  },
  {
    id: 'work-automation', label: 'Case study · AI workflow automation', href: '/#work', target: 'src-work-1',
    text: 'AI Workflow Automation: built AI-powered workflow automation systems, operational copilots and productivity solutions using LLMs, n8n and modern AI tooling.',
  },
  {
    id: 'ai-learning', label: 'AI Leadership Accelerator', href: '/#ai', target: 'ai',
    text: 'AI Leadership Accelerator, all modules completed: AI foundations (generative AI, prompt engineering, LLM workflows); AI product development; AI agents and automation (agents, RAG, MCP, voice AI, Claude, Microsoft Copilot); AI analytics and storytelling; AI leadership; applied projects (TrustOS, EVA Command Center, AI workflow automation, AI Generalist Hackathon capstone). Current focus: building enterprise AI operating systems.',
  },

  // ---- Voices (#voices)
  {
    id: 'awards', label: 'Awards', href: '/#voices', target: 'src-awards',
    text: 'Awards: 2nd Runner-up, Be10X AI Generalist Hackathon, July 2026, for EVA. Mission Impossible Award, Flipkart. Captain Cool Award, Flipkart.',
  },
  {
    id: 'voice-parvathy', label: 'Recommendation · Parvathy Kartha', href: '/#voices', target: 'src-voice-primary',
    text: 'Parvathy Kartha (Product Operations · Trust & Safety · Policy, Product & AI): "Aniruddha consistently demonstrated an ability to navigate complex and ambiguous problem spaces with clarity and focus. He brings a rare balance of strategic thinking and practical execution… One of his standout qualities is his composure in high-pressure situations."',
  },
  {
    id: 'voice-bhargava', label: 'Recommendation · Bhargava Krishna', href: '/#voices', target: 'src-voice-0',
    text: 'Bhargava Krishna (Fintech & E-commerce Leader): "Aniruddha is a rare professional who combines deep domain expertise with an incredible sense of ownership."',
  },
  {
    id: 'voice-balaji', label: 'Recommendation · Balaji Chandran', href: '/#voices', target: 'src-voice-1',
    text: 'Balaji Chandran (Product Leader): "He brought structure to ambiguous problem spaces, aligned diverse teams toward common goals, and drove execution with discipline."',
  },
  {
    id: 'voice-saurabh', label: 'Recommendation · Saurabh Sharma', href: '/#voices', target: 'src-voice-2',
    text: 'Saurabh Sharma (Startup Operator): "Aniruddha is a dependable leader who brings clarity, ownership, and execution excellence to complex problem spaces."',
  },

  // ---- Education (#education)
  {
    id: 'edu-iimb', label: 'Education · IIM Bangalore', href: '/#education', target: 'src-edu-iimb',
    text: 'IIM Bangalore (Indian Institute of Management Bangalore), MBA, 2013 — 2015.',
  },
  {
    id: 'edu-coep', label: 'Education · COEP', href: '/#education', target: 'src-edu-coep',
    text: 'COEP Technological University, Pune, BTech in Mechanical Engineering, 2006 — 2010.',
  },

  // ---- Beyond work (#beyond). Ids start with "life-": the fit check leaves them out.
  {
    id: 'life-karate', label: 'Beyond work · karate', href: '/#beyond', target: 'src-life-karate',
    text: 'Outside work: ranked first in the Shotokan karate black belt examination, won a silver medal at state level and taught self-defence for two years.',
  },
  {
    id: 'life-games', label: 'Beyond work · volunteering', href: '/#beyond', target: 'src-life-games',
    text: 'Volunteering: Press Operations Volunteer at the Commonwealth Youth Games, Pune, 2008.',
  },
  {
    id: 'life-robocon', label: 'Beyond work · robotics', href: '/#beyond', target: 'src-life-robocon',
    text: 'As a student he designed and strategised three robots for Robocon 2009, an international-level robotics competition.',
  },
  {
    id: 'life-home', label: 'Beyond work · home', href: '/#beyond', target: 'src-life-home',
    text: 'At home: a father and a family person, with two dogs, a golden retriever and a Shih Tzu.',
  },

  // ---- Contact (#contact)
  {
    id: 'contact', label: 'Contact', href: '/#contact', target: 'contact',
    text: 'Contact: aniruddha.vanshiv@gmail.com · +91 9739 299 852 · linkedin.com/in/aniruddhavanshiv · based in Bengaluru, India. Open to leadership roles across Operations, Trust & Safety, CX Transformation, Marketplace Governance and AI-enabled Business Operations. Résumé download on the site.',
  },
  // ---- Also on the site
  {
    id: 'availability', label: 'Availability', href: '/#top', target: 'top',
    text: 'Available for executive leadership opportunities. Based in Bengaluru, India.',
  },
  {
    id: 'notice-relocation', label: 'Notice period and relocation', href: '/#contact', target: 'contact',
    text: 'Notice period and relocation, in his words: "I can join immediately, with no notice period. I\'m based in Bengaluru and open to discussing relocation for the right role."',
  },
  {
    id: 'expertise', label: 'Expertise · core', href: '/#expertise', target: 'expertise',
    text: 'Core expertise: Strategic Operations, Trust & Safety, Marketplace Operations, Hyperlocal Commerce, Customer Experience Transformation, Reverse Logistics, Business Transformation, Program Management, Product Operations, Operational Excellence, Performance Governance, Risk Mitigation, Stakeholder Leadership, Process Design, Data-driven Decisions, Cross-functional Execution.',
  },
  {
    id: 'skills', label: 'Expertise · AI and product', href: '/#ai-domain-product', target: null,
    text: 'AI, data and product skills shown on the site: Generative AI, LLMs, AI agents, RAG, multi-agent systems, decision intelligence, API integrations, MCP, SQL and data analysis, Figma, UI/UX, product design, AI-assisted development, n8n, Make, AI governance and guardrails. Healthcare, insurance, financial services, and legal and compliance are industries he is learning about, not work experience.',
  },
  {
    id: 'philosophy', label: 'Leadership philosophy', href: '/#philosophy', target: null,
    text: 'Leadership philosophy: known for bringing clarity, structure and calm execution to high-scale, ambiguous operational environments. Principles: Customer Obsession, Systems Thinking, Structured Execution, Ownership Mindset, Scalable Mechanism Building, Data-driven Decisions, Cross-functional Leadership, Continuous Improvement, AI-augmented Productivity, Calm Execution Under Ambiguity.',
  },
  {
    id: 'case-room', label: 'TrustOS · case room', href: '/#case-room', target: 'case-room',
    text: 'The TrustOS case room on this site is a live demo on synthetic cases. Agents gather evidence, match policy, check for actual proof and score risk and confidence separately. High risk alone never triggers enforcement: a fixed rule weighs risk against proof, and a person signs off.',
  },
  {
    id: 'hackathon', label: 'Voices · hackathon interview', href: '/#voices', target: 'src-hackathon-video',
    text: 'In his own words on the hackathon: "At work I used to set the problem statements for hackathons. This time I was on the other side, and landed a working solution."',
  },

  // ---- Résumé (public PDF on the site)
  {
    id: 'cv-personas', label: 'Résumé · customer personas', href: RESUME, target: null,
    text: 'At Flipkart, defined and led a customer persona and segmentation strategy: risk-based personas, including fraud-risk and trusted or premium segments, with differentiated, persona-aware treatment across verification, adjudication and service. Designed and scaled personalized verification pathways and "green channeling" for trusted customers.',
  },
  {
    id: 'cv-governance', label: 'Résumé · policy and governance', href: RESUME, target: null,
    text: 'Owned written adjudication frameworks and policy design for fraud and abuse programs. Owned process diagnostics, root-cause analysis and end-to-end redesign across returns, post-order experience and marketplace risk. Established operating reviews, KPI frameworks, controls and cross-functional roadmaps, with recommendations to senior leadership.',
  },
  {
    id: 'cv-operations', label: 'Résumé · operating results', href: RESUME, target: null,
    text: 'Supported real-time adjudication processes serving approximately 400K customers per month at a 2.5-minute SLA. Reduced CTU (contact-to-units, the customer contact rate per unit) by approximately 50 bps through operational and process interventions.',
  },
  {
    id: 'cv-attrition', label: 'Résumé · team retention', href: RESUME, target: null,
    text: 'Sustained 0% voluntary attrition within the directly managed team of 7, versus an approximately 8% benchmark.',
  },
  {
    id: 'cv-bpcl', label: 'Résumé · Bharat Petroleum', href: RESUME, target: null,
    text: 'At Bharat Petroleum in Nagpur (June 2010 to June 2012), managed store-level operations across 90+ retail locations, led operational audits, compliance reviews and inspections, designed standard operating procedures and governance controls, and partnered with regulatory authorities.',
  },
  {
    id: 'cv-automation', label: 'Résumé · automation and AI tools', href: RESUME, target: null,
    text: 'Personal Chief of Staff: an independently built n8n workflow (Telegram input, AI extraction, structured data, Notion, automated confirmation), a personal automation project and not enterprise software. Applied or working knowledge of Gemini, ChatGPT, n8n, Notion, Vercel, Emergent, ElevenLabs, Canva, Google Flow, NotebookLM and Suno.',
  },
  {
    id: 'cv-certifications', label: 'Résumé · certifications', href: RESUME, target: null,
    text: 'Certifications, 2026: Advanced AI Leadership & Applied AI; AI Agents & Autonomous Systems; Build Products & Launch an AI-Powered Business; AI-Powered Data Analytics & Storytelling (House of EdTech); GenAI for Everyone; Effective Leadership: Master Management Styles (Coursera).',
  },
];

export const SOURCE_MAP = Object.fromEntries(SOURCES.map((s) => [s.id, s]));

export function sourcesForPrompt() {
  return SOURCES.map((s) => `[${s.id}] ${s.text}`).join('\n');
}
