// Source registry for grounded answers and tailored pages.
//
// Every entry quotes a line that is already visible on the site. The Ask AI guide may
// only state facts found here, and it cites them as [S:id]. A citation scrolls to and
// highlights `target` on the home page, or opens `href` on another page.
// Tailored application pages (lib/applications.js) also pull their proof from here.
//
// To change a fact, change it on the page first, then mirror the wording here.

export const SOURCES = [
  // ---- Leadership impact tiles (#impact)
  {
    id: 'impact-years', label: 'Impact · 13+ years', href: '/#impact', target: 'src-impact-years',
    text: '13+ years of experience. Flipkart, July 2015 to July 2026, after retail operations at Bharat Petroleum (2010 to 2012). Scope: post-order experience, returns, Gross-to-Net, Trust & Safety design and marketplace policy. Now applying AI to operations, with working prototypes such as TrustOS and EVA.',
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
    text: 'Governed seller contact and incident management for marketplace operations: a seller-support footprint of about 200 people, alongside a directly managed team of 7. (Governance of the ~200 footprint, direct management of 7.)',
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
    text: 'EVA Command Center: an AI-powered operational decision-support platform that analyzes event incidents, recommends recovery strategies and orchestrates operational workflows using Google Gemini. Live demo and public GitHub repository.',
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

  // ---- Contact (#contact)
  {
    id: 'contact', label: 'Contact', href: '/#contact', target: 'contact',
    text: 'Contact: aniruddha.vanshiv@gmail.com · +91 9739 299 852 · linkedin.com/in/aniruddhavanshiv · based in Bengaluru, India. Open to leadership roles across Operations, Trust & Safety, CX Transformation, Marketplace Governance and AI-enabled Business Operations. Résumé download on the site.',
  },
];

export const SOURCE_MAP = Object.fromEntries(SOURCES.map((s) => [s.id, s]));

export function sourcesForPrompt() {
  return SOURCES.map((s) => `[${s.id}] ${s.text}`).join('\n');
}
