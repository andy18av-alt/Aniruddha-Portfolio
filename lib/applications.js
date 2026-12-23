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
];

export const APPLICATION_MAP = Object.fromEntries(APPLICATIONS.map((a) => [a.slug, a]));
