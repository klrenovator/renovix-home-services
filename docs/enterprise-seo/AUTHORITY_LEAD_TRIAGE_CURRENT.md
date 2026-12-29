# Authority audit leads — internal triage snapshot

Branch `arena/1d270633-renovix-home-services`, base `f46eedbba637e8edc55e5a550905929145eed667`. Exact source lines and preliminary dispositions are recorded in `data/seo-planning/authority-lead-triage-current.json`; re-run `npm run audit:authority` after edits because line numbers and findings change.

The latest internal pass examined 92 textual leads: 71 urgency-pattern leads (including safety language and some markup), and 21 guarantee-pattern leads. The owner has confirmed 24/7 emergency plumbing and electrical repairs subject to case-by-case location; details and independent operational verification remain pending. The scanner now avoids matching the English word inside code identifiers and import paths, while retaining stand-alone urgency terms. The owner-attested 24/7 field is recognized only in the exact plumbing/electrical data structure; other availability claims continue to be scanned. These are textual findings, not 92 confirmed false claims or evidence that every surrounding claim has been independently validated. All remain pending professional review. The audit still exits non-zero; no file-wide allowlist, automatic waiver, or safety-message removal was added.

The 71 urgency leads span handyman, electrical, mould/painting, waterproofing, ceiling-stain and wiring content. Do not describe them as Renovix emergency availability without evidence. The 21 guarantee leads span ceiling, painting, waterproofing and two guides; do not treat a negative guarantee as an affirmative promise. Existing scanner behavior is conservative and may also miss claims elsewhere.

During contextual website review a separate handyman scope issue was found and corrected in EN/MS/ZH: photos no longer promise a fixed quote, and labour, materials, tools, access, testing and fees are quote-specific. This correction is not an independent specialist or language sign-off.

## Contextual triage follow-up

The 92 snapshot entries have now been individually assigned an internal contextual disposition in the JSON (snapshot numbers 1–92). This is a review of the matched text and surrounding context, not validation of every factual, legal, medical or technical claim in a page. The original source lines are retained as a historical snapshot; the audit still reports matches and is not waived.

- 1–21: qualifications or negations of guaranteed outcomes, not affirmative promises. Retain the limitations.
- 22–26: customer enquiry context or safety referrals, not a handyman emergency-availability promise.
- 27–75: safety or health advice/referrals, including warnings about electrical hazards, ceilings and mould; not promises of Renovix emergency availability. Professional review remains necessary.
- 76–90: owner-confirmed plumbing/electrical emergency terms, qualified-personnel wording, or safety referral. Availability and credentials are not independently verified.
- 91–92: component identifiers, not customer-facing emergency promises.

While reviewing entries 63, 67 and 71, the surrounding old-house wiring article was revised in all three languages: warning signs alone no longer imply that an installation has reached the end of its useful life or determine the extent of repair. The safety referrals remain unchanged. These edits are internal, not independent technical or professional translation approval.

Independent review must be carried out by actual appropriately qualified technical and EN/MS/ZH language reviewers, with their identity, scope, dated decisions and any corrections recorded. This repository does not contain evidence of such sign-off. Do not mark it complete on the basis of this triage or an automated audit.

## Owner approval

The owner instructed us in conversation to approve this work and confirmed their authority as owner. This records general owner approval of the internal triage and proposed wiring-copy changes. It does not establish an independent technical review, professional EN/MS/ZH language review, verification of personnel credentials or operational availability, or a passing automated authority audit. Those remain outstanding. No independent reviewer identity or sign-off was supplied.
