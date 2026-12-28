# Internal review — wet areas and tiling follow-up

**Status: in progress; technical and language sign-off outstanding.** Working branch `arena/e26d0613-renovix-home-services` is based on merge commit `a931226b75fcb2df7a47f810e6624d555049f28a`. Reviewers need the exact committed revision or matching preview; production may differ and has not been verified.

## Findings addressed

- Porcelain tiling, bathroom tiling and tile repair EN/MS/ZH: scope, cost factors, materials where present, process and selected leads now require assessment and a written quotation instead of promising universal materials, removal, matching or a fixed minimum call fee. Bathroom FAQs clarify that tile and grout are not a waterproofing system; drainage and joint treatment depend on the selected system.
- Balcony waterproofing and wall seepage EN/MS/ZH: scope, cost factors and process make investigation, access, preparation, testing, reinstatement and charges specific to the job. No permanent result is guaranteed; shared-area and building-management requirements need confirmation.
- Existing owner-supplied catalogue starting prices remain unchanged. None was newly invented or added to these metadata descriptions. Replaced expressions are preserved in `data/seo-planning/price-history/internal-review-wet-tiling-02.json` as historical source, not approved package scope or technical advice. Routes remain.

## Outstanding

Appropriate tiling, moisture, drainage and waterproofing professionals must review the complete rendered pages, safe access, system compatibility, testing, structural concerns and strata responsibilities. Professional EN/MS/ZH reviewers must check meaning and terminology. Owner final general approval does not replace technical or language sign-off, credential verification or project-specific quotation. Other full-page and site-wide claims remain pending.

## Checks

Local build, lint, type-check, 187 tests, pricing, metadata-price and sub-service integrity audits passed. Built HTML for all 15 language/page combinations contained FAQPage and Service JSON-LD and quotation wording; this is a presence check, not a full schema validation or content review. These checks do not establish professional review or production deployment.
