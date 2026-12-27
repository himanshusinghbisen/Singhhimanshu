import type { BlogPost } from "@/lib/posts";

export const coverageArchitecturePartFour: BlogPost[] = [
  {
    slug: "healthcare-claims-intake-and-adjudication",
    title: "Claims intake and adjudication: from receipt to a coverage decision",
    summary:
      "Part 4 of 6. Receive a claim, match it to member and coverage as of the date of service, apply edits and pricing, and finalize a pay, deny, or pend result.",
    seoTitle:
      "Healthcare Claims Intake and Adjudication: Matching, Edits, and Finalization",
    seoDescription:
      "Learn how a payer platform receives claims, matches member and coverage history, applies edits and pricing, and finalizes payment, denial, or pend decisions.",
    date: "2026-12-26",
    readingMinutes: 15,
    tags: [
      "Healthcare",
      "Claims",
      "Adjudication",
      "Payer Systems",
      "Payment Integrity",
    ],
    body: [
      {
        type: "figure",
        src: "/images/blog/healthcare-claims-adjudication-cover.svg",
        alt: "Claims adjudication workflow from receipt through matching, edits, pricing, and finalization.",
        caption:
          "Adjudication uses coverage as of the date of service, not the member’s current status.",
      },
      "Parts 1 through 3 established the business vocabulary, the logical data model, and the eligibility and enrollment history. This article follows the next operational path: a claim arrives, the platform reconstructs the coverage context, and a rules engine decides whether the service is payable.",
      "A claim is not finished when it is loaded. Intake proves that the submission can be processed. Adjudication decides what the coverage arrangement owes. Those are related steps, and they fail in different ways. A rejected claim never became a coverage decision. A denied claim did.",
      {
        type: "heading",
        text: "1. Separate receipt, rejection, and adjudication",
      },
      "Receipt records that a claim or claim batch arrived from a provider, clearinghouse, portal, or internal channel. The platform should store the submitter, received date, interchange or batch identifier, and the original payload. Front-end validation then checks whether the submission meets the required format and minimum content. A batch or claim that fails those checks is rejected for correction and resubmission. It is not yet an adjudicated denial.",
      "Electronic claims commonly arrive as an ASC X12 837 transaction. Paper and portal claims still need the same logical content: member, provider, dates of service, diagnoses, procedures or revenue codes, billed amounts, and supporting identifiers. The architecture should normalize those channels into one claim record without discarding the original submission.",
      {
        type: "heading",
        text: "2. Keep header and line grain distinct",
      },
      "A professional or institutional claim usually has a header and one or more service lines. The header carries member, provider, billing, and claim-level facts. Each line carries the service, units, dates, and charges. Accumulators, pricing, and many edits operate at line grain. Payment and remittance later roll those line results back to the claim and the payment.",
      "Do not flatten a multi-line claim into one row and then try to recover the lines. Store the submitted header, submitted lines, working adjudication state, and finalized result as related records. A later adjustment needs that structure.",
      {
        type: "figure",
        src: "/images/blog/healthcare-claims-adjudication-flow.svg",
        alt: "Four adjudication stages: identity, coverage as of the date of service, clinical and benefit rules, and the financial result.",
        caption:
          "Adjudication resolves identity and coverage before it applies benefit and pricing rules.",
      },
      {
        type: "heading",
        text: "3. Match the member, provider, and date of service",
      },
      "The first adjudication question is identity. Which member does this claim belong to? Which billing and rendering providers are involved? What is the date of service? Matching should use stable identifiers and documented fallback rules. A name-and-date match that is good enough for a search screen is not automatically good enough to pay a claim.",
      "Once the member is known, the platform must resolve coverage as of the date of service. Part 3 stored eligibility and enrollment as time-bounded records for that reason. A claim received today for a service last month must use last month’s enrollment, plan, and coordination-of-benefits context. Current member status is the wrong lookup.",
      {
        type: "heading",
        text: "4. Apply edits in a governed order",
      },
      "Edits are the controlled checks that decide whether a claim can continue. Some are structural: missing required fields, invalid codes, or impossible dates. Some are coverage edits: the member was not enrolled, the service is excluded, or authorization was required and missing. Some are clinical or payment-policy edits: diagnosis and procedure combinations, duplicate services, or timely filing.",
      "Order matters. Identity and coverage failures should not be hidden behind later pricing messages. Duplicate detection needs a defined key and a lookback window. Authorization matching needs the member, provider or facility, service, and date range. Each failed edit should produce a reason the submitter or an internal reviewer can act on.",
      {
        type: "heading",
        text: "5. Pend when the claim needs a human or another system",
      },
      "Not every incomplete claim should deny. A pend is a controlled pause. The claim may need medical review, an authorization image, a coordination-of-benefits questionnaire, or a provider correction that the operating model allows after intake. Store why the claim pended, who owns the work, and when it must be resolved.",
      "A pend queue without ownership becomes an invisible backlog. The architecture should make pended inventory, age, and reason visible. When the missing information arrives, adjudication should resume from a known state rather than re-keying the claim.",
      {
        type: "heading",
        text: "6. Price against the applicable contract or fee schedule",
      },
      "Pricing determines the allowed amount. That amount may come from a provider contract, a fee schedule, a Medicare or Medicaid methodology, or another governed rate source. The billed amount is an input. It is not the allowed amount. Out-of-network services, bundled procedures, and multiple-procedure reductions can all change the result.",
      "Keep the pricing inputs with the claim result: contract or schedule identifier, rate effective date, units, and any reduction reason. If a later audit asks why a line paid a particular amount, the platform should be able to reconstruct the rate that applied on the date of service.",
      {
        type: "heading",
        text: "7. Apply coordination of benefits before final liability",
      },
      "If the member has other coverage, adjudication must determine payer order. Part 2 treated coordination of benefits as a time- and context-dependent relationship, not a single flag. The claims engine uses that relationship. A secondary payer needs the primary payer’s result, or a documented reason that primary payment is unavailable.",
      "Do not assume one program always pays first. Medicare, Medicaid, employer coverage, and other insurance can have different payer-order rules. The claim result should store whether this payer acted as primary, secondary, or tertiary, and what other-payer amounts were considered.",
      {
        type: "heading",
        text: "8. Finalize a pay, deny, or partial result",
      },
      "Finalization writes the coverage decision. A line may pay in full, pay in part, or deny. A claim may mix those outcomes. Store the finalized status, reason codes, allowed amount, and the coverage context used. Those reasons later appear on remittance advice and member notices.",
      "Finalization should be idempotent. Reprocessing the same finalized claim without an adjustment path can create duplicate payments. If the claim must be reopened, do it through a controlled adjustment or reversal, not by silently rewriting the original result.",
      {
        type: "heading",
        text: "9. Preserve history for audit and reprocessing",
      },
      "Claims operations need three views: what was submitted, what the engine decided, and what was later changed. Overwriting the submitted claim with the adjudicated claim destroys the evidence of what the provider sent. Overwriting the first finalized result with an adjustment destroys the payment history.",
      "Store status history, edit history, and user or system actions. When a claim is reprocessed after a retroactive enrollment change, keep both the original decision and the new decision. Payment integrity, appeals, and provider questions all depend on that trail.",
      {
        type: "heading",
        text: "10. What adjudication needs from earlier architecture",
      },
      "Adjudication consumes the earlier parts of this series. It needs carrier, plan, and benefit configuration from Parts 1 and 2. It needs eligibility and enrollment as of the date of service from Part 3. It needs provider, contract, authorization, and code-set data from surrounding operational systems. The claims engine should not invent those facts at payment time.",
      "It also should not become the system of record for enrollment or benefits. If a claim fails because coverage cannot be resolved, the defect may be in enrollment history rather than in the claim. Route that work to the owning process.",
      {
        type: "heading",
        text: "11. Practical implementation principles",
      },
      "Separate rejection from denial. Keep header and line grain. Match identity with governed rules. Resolve coverage as of the date of service. Apply edits in a documented order. Treat pends as owned work. Price from effective-dated contracts or schedules. Apply coordination of benefits explicitly. Finalize once, then adjust through a controlled path. Preserve submitted, adjudicated, and adjusted history.",
      { type: "heading", text: "Conclusion" },
      "Claims intake and adjudication turn a submitted bill into a coverage decision. The platform receives and validates the claim, matches member and provider, reconstructs coverage on the date of service, applies edits and pricing, and finalizes a payable, denied, or pended result. The quality of that decision depends on the enrollment history and benefit configuration behind it.",
      "In Part 5, the series will go deeper into benefit calculation: covered services, allowed amounts, deductibles, copayments, coinsurance, out-of-pocket limits, and the accumulators that make the next claim depend on the last one.",
      { type: "heading", text: "References and further reading" },
      "Claim formats, edit rules, and payment policy change. Use the current official guidance for the relevant program and jurisdiction. This article is an educational architecture discussion, not a claims-processing manual.",
      {
        type: "links",
        items: [
          {
            label: "CMS — Electronic health care claims",
            href: "https://www.cms.gov/medicare/coding-billing/electronic-billing/electronic-healthcare-claims",
          },
          {
            label: "CMS — Medicare Claims Processing Manual",
            href: "https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c24.pdf",
          },
          {
            label: "CMS — How to enroll in Medicare EDI",
            href: "https://www.cms.gov/medicare/coding-billing/electronic-billing/how-to-enroll-medicare-electronic-data-interchange",
          },
        ],
      },
      "This article is educational and does not describe a specific payer's production claims engine or provide legal, regulatory, or billing advice.",
    ],
  },
];
