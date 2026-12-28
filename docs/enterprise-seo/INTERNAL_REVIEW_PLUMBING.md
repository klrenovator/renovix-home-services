# Internal plumbing review progress

**Status: in progress; specialist and professional language sign-off outstanding.** This working version is on `arena/e26d0613-renovix-home-services`, based on merge commit `a931226b75fcb2df7a47f810e6624d555049f28a`. Record a committed revision or matching preview before asking a reviewer to approve; later changes require re-review.

## Findings addressed

- Visible-pipe, concealed-leak, tap, toilet and drain pages: revised EN/MS/ZH scope lists and cost factors and existing process sections so methods, access, parts, testing, reinstatement and fees are assessed and quotation-specific. The visible-pipe Malay and Chinese source had no process section; none was added.
- Concealed-leak copy no longer promises exact leak location or a small opening, and does not treat a meter observation as a definitive diagnosis. Toilet copy no longer claims that a simple colour test uniquely establishes the cause.
- Drain copy no longer assigns every shared/main drain to an authority. Confirm responsibility with building management or the relevant operator. It also asks users to tell the contractor about chemicals already used.
- Prior expressions are preserved in `data/seo-planning/price-history/internal-review-plumbing-01.json` as historical source, not approved scope or technical advice.

## Still required

- A suitable plumbing/drainage professional must review the full rendered pages and safety, system suitability, access, shared-drain responsibility and appropriate testing in each language. A professional EN/MS/ZH reviewer must review meaning and terminology. Record reviewer role, decision and exact reviewed revision; availability is not sign-off.
- The owner gave general final owner approval in the conversation, not page-by-page approval of a specific revision or a fixed package. Confirm actual scope, labour, materials, inspection and fees in each written quotation.
- The rest of the 129-variant brief and site remains to be reviewed. Existing pages can be live; production deployment and correctness have not been established by local tests.

## Checks

Local build, lint, type-check, 165 Node tests, pricing, metadata-price and sub-service integrity audits passed. Built schema prices and FAQ presence were checked for the 15 revised localized pages, and the previous blanket shared-drain responsibility wording was absent. These checks do not establish full-page technical or language approval or production deployment.
