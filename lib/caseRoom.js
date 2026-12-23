// TrustOS case room: sample cases, demo policy library and the governed decision rule.
//
// Everything here is synthetic demo data written for the case room. TKT-1001 is based on the
// sample case in the TrustOS demo, with case details added so the agents have
// evidence to weigh; the other two are new practice cases.
// No real platform, seller or customer data is used.

export const SAMPLE_CASES = [
  {
    id: 'TKT-1001',
    kind: 'Counterfeit claim',
    title: 'AirPods Pro reported as fake',
    blurb: 'A customer says the earbuds from SELLER-1004 are counterfeit.',
    signal:
      'Ticket TKT-1001. Customer complaint: "The AirPods Pro I bought from SELLER-1004 are fake. The case feels light, the serial number does not register on the brand site and the sound is poor." Seller SELLER-1004: 14 months on the marketplace, 2 earlier counterfeit complaints on electronics (both closed without proof), listing price 38% below the category average, 3 listings for the same product under different titles. No authentication report or invoice from the seller on file yet.',
  },
  {
    id: 'RET-2047',
    kind: 'Return abuse',
    title: 'Phone returned, box empty',
    blurb: 'A long-standing customer returns a phone; the warehouse finds an empty box.',
    signal:
      'Return RET-2047. A customer returned a smartphone as "defective". The warehouse reports the sealed box arrived 180 g lighter than expected and contained no phone. Customer account: 3 years old, high lifetime value, 6 returns in the last 60 days, 4 of them marked "item missing" by the warehouse. The pickup agent photo shows a sealed box; the pickup agent was flagged once last month for a missing-item dispute on another order.',
  },
  {
    id: 'LST-3310',
    kind: 'Risky listing',
    title: 'Weight-loss capsules, "doctor approved"',
    blurb: 'A brand-new seller lists health capsules with strong claims.',
    signal:
      'Listing LST-3310. New seller registered 9 days ago lists "Herbal slimming capsules, doctor approved, guaranteed 10 kg loss in 10 days". 40 listings created in 48 hours. Seller bank account matches a seller account suspended last month for misleading health claims. No product certification uploaded. 0 orders so far.',
  },
];

// A small policy library written for this demo, so the policy agent has rules to cite.
export const DEMO_POLICIES = [
  { id: 'P-01', name: 'Counterfeit and authenticity', rule: 'Products must be genuine. Strong evidence of counterfeiting (failed authentication, brand confirmation) allows listing removal and seller action.' },
  { id: 'P-02', name: 'Misleading product claims', rule: 'Listings must not make false or unverifiable claims, including guaranteed results.' },
  { id: 'P-03', name: 'Return abuse', rule: 'Repeated returns of missing, swapped or empty items may lead to return restrictions after investigation.' },
  { id: 'P-04', name: 'Restricted health products', rule: 'Health and supplement listings need certification and may not make medical or weight-loss guarantees.' },
  { id: 'P-05', name: 'Linked accounts and evasion', rule: 'Accounts linked to a suspended account by payment, device or identity are reviewed as possible evasion.' },
  { id: 'P-06', name: 'Fair treatment of customers', rule: 'Customers keep their protections until wrongdoing is established; long-standing customers get a review before restrictions.' },
  { id: 'P-07', name: 'Logistics integrity', rule: 'Missing-item disputes must rule out loss or tampering in transit before blaming the customer.' },
];

// The governed decision rule from the TrustOS design: risk and confidence are kept apart,
// so a high-risk case with incomplete evidence never becomes automatic enforcement.
export function decide(riskLevel, confidence) {
  if (riskLevel === 'low' && confidence === 'high') {
    return {
      path: 'AI resolution',
      tone: 'good',
      detail: 'Low risk with strong evidence: resolve automatically and keep the standard audit log.',
      humanStep: 'No human step needed. The decision is logged for audit.',
    };
  }
  if (riskLevel === 'critical' && confidence === 'high') {
    return {
      path: 'Human approval',
      tone: 'danger',
      detail: 'Critical risk with strong evidence: prepare an explainable enforcement recommendation and require a human to authorise it.',
      humanStep: 'A reviewer must approve before any enforcement happens.',
    };
  }
  return {
    path: 'Manual review',
    tone: 'blue',
    detail: 'Risk and evidence do not justify automatic action: hold enforcement and route the case to a Trust & Safety reviewer.',
    humanStep: 'A reviewer decides. No automatic enforcement.',
  };
}

// Recorded run of TKT-1001. Score, confidence, rule count and outcome match the TrustOS
// case study page; signal wording follows the expanded case text above.
// Used when the live model is unavailable, so the case room always works.
export const RECORDED_RUN = {
  caseId: 'TKT-1001',
  recorded: true,
  stages: {
    evidence: {
      signals: [
        { signal: 'Customer alleges the AirPods Pro are counterfeit', weight: 'moderate' },
        { signal: 'Seller history includes earlier counterfeit complaints', weight: 'moderate' },
        { signal: 'Marketplace indicators of possible counterfeit electronics', weight: 'moderate' },
        { signal: 'No authentication report or invoice from the seller on file', weight: 'weak' },
        { signal: 'Price well below the category average, with repeat listings', weight: 'weak' },
      ],
      summary: '5 behavioural indicators gathered into one evidence set.',
    },
    policy: {
      matches: [
        { id: 'P-01', why: 'Counterfeit allegation on branded electronics.' },
        { id: 'P-02', why: 'The listing presents the product as genuine branded stock.' },
        { id: 'P-06', why: 'The customer keeps protection while the case is open.' },
      ],
    },
    authenticity: {
      conclusive: false,
      finding: 'Indicators point to possible counterfeiting, but there is no direct, conclusive evidence.',
    },
    risk: {
      score: 80,
      level: 'high',
      confidence: 'medium',
      rationale: 'High risk from the allegation, seller history and marketplace indicators, but no conclusive proof, so confidence stays medium.',
    },
  },
};
