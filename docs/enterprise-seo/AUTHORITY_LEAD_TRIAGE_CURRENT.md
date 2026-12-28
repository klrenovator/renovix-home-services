# Authority audit leads — internal triage snapshot

Branch `arena/2eba5d7d-renovix-home-services`, base `8ad9e11b41e025374c31771ca7b6cae67be82651`. Exact source lines and preliminary dispositions are recorded in `data/seo-planning/authority-lead-triage-current.json`; re-run `npm run audit:authority` after edits because line numbers and findings change.

The latest internal pass examined 75 textual leads: 54 mention emergency/urgency terms, including safety or health contexts and qualified tile questions, and 21 contain a negated guarantee or a qualification that work is not guaranteed. The current loose-tile review added two negated-guarantee leads since the preceding snapshot. These are textual findings, not 75 confirmed false claims or evidence that every surrounding claim has been independently validated. All remain pending professional review. The audit still exits non-zero; no file-wide allowlist, automatic waiver, or safety-message removal was added.

The 54 urgency leads span handyman, electrical, mould/painting, waterproofing, ceiling-stain and wiring content. Do not describe them as Renovix emergency availability without evidence. The 21 guarantee leads span ceiling, painting, waterproofing and two guides; do not treat a negative guarantee as an affirmative promise. Existing scanner behavior is conservative and may also miss claims elsewhere.

During contextual website review a separate handyman scope issue was found and corrected in EN/MS/ZH: photos no longer promise a fixed quote, and labour, materials, tools, access, testing and fees are quote-specific. This correction is not an independent specialist or language sign-off.
