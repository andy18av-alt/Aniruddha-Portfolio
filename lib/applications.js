// Tailored application pages: aniruddhavanshiv.com/for/<slug>
//
// One entry per job you apply to. Each page is unlisted: not linked from the site, not in
// the sitemap, and marked noindex, so only people you send the link to will see it.
// Proof is quoted from lib/sources.js (lines already on the site); nothing else is shown.
//
// Fields:
//   slug       the link, e.g. 'accenture-song-head-trust-safety'
//   company    company name as you want it shown
//   role       job title from the posting
//   prepared   date shown on the page (YYYY-MM-DD)
//   example    true only for the sample page; shows an "example" banner
//   needs      4 or 5 things the role asks for, most important first:
//     need       the requirement in a few words
//     match      'Direct' | 'Transferable' | 'Not documented'
//     note       one honest line: how the record meets it, or what is not shown
//     sources    ids from lib/sources.js to quote as proof
//
// Cost: none per visit. The page is static; no AI call happens when someone opens it.

export const APPLICATIONS = [
  {
    slug: 'example',
    company: 'Example Company',
    role: 'Head of Trust & Safety',
    prepared: '2026-12-24',
    example: true,
    needs: [
      {
        need: 'Lead Trust & Safety strategy for a large marketplace',
        match: 'Direct',
        note: 'Led Trust & Safety transformation and marketplace governance at Flipkart, July 2015 to July 2026.',
        sources: ['exp-flipkart', 'work-flipkart'],
      },
      {
        need: 'Deliver measurable business outcomes',
        match: 'Direct',
        note: 'Quantified results from the Gross-to-Net and returns programmes.',
        sources: ['impact-80cr', 'impact-g2n'],
      },
      {
        need: 'Reduce fraud and abuse without hurting customers',
        match: 'Direct',
        note: 'Fraud prevention frameworks alongside a measurable lift in the returns experience.',
        sources: ['exp-flipkart', 'impact-returns'],
      },
      {
        need: 'Apply AI to risk investigations',
        match: 'Transferable',
        note: 'Built TrustOS, a working multi-agent investigation prototype. A production deployment is not shown.',
        sources: ['trustos'],
      },
      {
        need: 'Build and lead a large operations team',
        match: 'Transferable',
        note: 'Directly managed a team of 7 and governed a seller-support footprint of about 200 people.',
        sources: ['exp-team'],
      },
    ],
  },
  {
    slug: 'accenture-song-retail-service-reinvention',
    company: 'Accenture Song',
    role: 'Retail Service Reinvention, Senior Manager',
    prepared: '2026-12-24',
    needs: [
      {
        need: 'Transform customer service inside a large retailer',
        match: 'Direct',
        note: 'Led customer experience, reverse logistics and Trust & Safety redesign at Flipkart from inside the business, July 2015 to July 2026.',
        sources: ['exp-flipkart', 'work-flipkart'],
      },
      {
        need: 'Fix returns, refunds and post-order service',
        match: 'Direct',
        note: 'Redesigned customer-facing and operational returns mechanisms: returns experience score up 100+ bps, returns imperfections down 1,200+ ppm.',
        sources: ['impact-returns'],
      },
      {
        need: 'Tie service change to measurable business outcomes',
        match: 'Direct',
        note: '₹80Cr+ business impact realized across the portfolio of programs, and marketplace Gross-to-Net up 250+ bps.',
        sources: ['impact-80cr', 'impact-g2n'],
      },
      {
        need: 'Govern service with policy, rules and escalation',
        match: 'Direct',
        note: 'Cut policy deployment turnaround from 7 days to 24 hours, with the Rules Platform migration among the charters. Governed seller contact and incident management for a footprint of about 200 people.',
        sources: ['impact-enterprise', 'exp-team'],
      },
      {
        need: 'Shape AI-native, human-in-the-loop service models',
        match: 'Transferable',
        note: 'Built TrustOS, a working multi-agent prototype where a person approves consequential actions, plus EVA and AI workflow automation. A production deployment is not shown.',
        sources: ['trustos', 'eva', 'work-automation'],
      },
    ],
  },
];

export const APPLICATION_MAP = Object.fromEntries(APPLICATIONS.map((a) => [a.slug, a]));
