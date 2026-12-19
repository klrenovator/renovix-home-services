# Link accessibility — local incremental review

The whole-corpus link audit reports ten repeated **visible** English and Malay anchor-text warnings. A repeated visible label is not automatically inaccessible: a link wrapping a card may also include the card title in its accessible name. Conversely, short standalone action links can benefit from the destination name. This phase does not suppress or claim to resolve the visible-anchor warnings.

The service-index standalone action now has an accessible label containing its localized action and service name; the service pricing-details action includes its localized service name. The two area and region project-section standalone actions include the localized project title when rendered. URLs, visible copy and project data were preserved. This extends the earlier target-specific sub-service details labels; it is not a complete accessibility audit, semantic uniqueness test or professional language review.

## Local checks

- `npm run test:card-link-accessibility` tests the rendered-HTML checker with synthetic EN/MS/ZH examples and missing labels.
- After `npm run build` and starting the local production server, `npm run audit:card-link-accessibility` checks standalone project actions on location/region pages, pricing details on service pages and service actions on the service index. The crawl checked 10 pricing and 4 service actions per language. **Zero area/region project actions were rendered in this local data**, so the crawl did not verify those component changes in a rendered project state; test them with appropriate verified project data before deployment. The checker confirms a nonempty suffix, not that it exactly matches the destination.
- `npm run audit:subservice-accessibility` checked 1,020 details links per language. `npm run audit:links` still reported 12 passes, 10 visible-anchor warnings and zero failures across 678 local pages. Full keyboard, screen-reader and professional language testing remain outstanding.

No deployment was made. Prior to deployment, perform staging tests with verified and permission-cleared project data; do not invent project locations merely to exercise the UI.
