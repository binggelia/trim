# Trim Changelog

## v0.80c — 7 December 2026

### Current release: TPS v1.0 local pilot

The 0.80c release uses the locked 3 Dec 2026 workbook specification. Keyboard-friendly dropdowns replace the old experimental score. BTS is calculated from Severity, Urgency and Delay; VTS draft additionally needs Effort, Reach and Frequency. Risk = (S+U)/2; Efficiency = D (BTS) or (D+R+F)/3 (VTS); TPS = round(25 × (0.65 × Risk + 0.35 × Efficiency − 1)). Effort is not part of TPS. Severity 1–3 is Waste; 4–5 is Defect. Red: S=5 or TPS≥80 and S≥4; Amber: S=4 or TPS≥61; otherwise Green. All scores are rounded before classification. The dropdowns have five bands from the workbook. Severity anchors and question tooltips are included.

The default Reach scale is Team. Enterprise can be configured at deployment in `TRIM_TPS_CONFIG.reachScale` in `src/model.js`; this is not a per-user toggle. Optional exact reach determines the band. At reach ≥1,000 the local gross time estimate requires exact audience, delay, reader share and an evidence note. >10,000 h/year is marked as requiring a second review, not verified. Evidence attachments are not implemented. The gross hours estimate is NOT the Time Gained KPI. The high-reach extension is a local pilot, not an approved production workflow.

My Flags uses Red/Amber/Green order; within Red/Amber the preview ranks by TPS / estimated effort (default 10 h without VTS); Green ranks by gross hours / estimated effort when available, otherwise by BTS. The VTS is an unreviewed draft; its lower colour never downgrades BTS. BTS due date is calculated from local flag creation (weekends excluded, no public holidays). Red 2 business days, Amber 5, Green backlog. No automated sending, escalation, recurrence detection, cohort median, reviewer identity/approval, deadline restart on approved upgrade, operational flag register, status changes, audit trail, or KPI dashboard is implemented in this release. The existing 10-session storage limit remains. Feedback and existing classification/help stay local and unchanged.

JSON preserves session and popup schema identifiers; new `tps` object includes raw inputs, model/version, settings and separate BTS/VTS draft results. `priority_metrics` is null for new flags to avoid misinterpreting the old experimental scale. Saved 0.75c exports are not migrated. Old release notes below are historical.

Run `node tests/test-tps.js` for all 125 BTS and 3,125 VTS combinations, 13 workbook cases (cached BEFORE results) and boundary/Reach/deadline tests. Browser acceptance testing remains required.

---


## v0.75c — 7 October 2026

Feedback, Vocabulary & Help, search, naming and priority-order update based on v0.74c.

### Added

- **Feedback on Trim**
  - local-only feedback form inside Vocabulary & Help
  - stored in `chrome.storage.local`
  - export as `trim.feedback.export/0.1` JSON
  - local clear/delete function
  - no automatic sending or backend

- **Searchable Vocabulary & Help**
  - searches Lean Information pairs and Improvement Suggestions
  - includes the requested `Timeliness → Meaningless → Relevant: Needed` taxonomy example

- **Search My Flags**
  - filters the current session by code, taxonomy, suggestions, selected text and comment

- **Information protection guidance**
  - covers organizational approval, allowed information, privacy/confidentiality and proprietary-information considerations

### Fixed

- My Flags now sorts primarily by the current Criticality/Efficiency/Cadence score from highest to lowest.
- Legacy Important/Urgent priority remains only as a fallback.
- My Flags displays the current score when available.
- Popup version display is updated to `v0.75c`.

### Changed

- User-facing product naming is standardized as **Trim**.
- Extension manifest version is `0.75.3`.
- Display version is `0.75c`.

### Deferred / out of scope for this local-only release

- artifact-level prioritization
- My Flags analytics across all saved sessions
- routing flags to a central system or directly to an information owner
- automatic contact workflow
- AI duplicate detection
- AI conversion of free-text comments into Lean vocabulary

### Compatibility

- Session schema remains `trim.capture.session/0.7`.
- Popup export schema remains `trim.capture.export/0.7`.
- Feedback uses the separate local export schema `trim.feedback.export/0.1`.
- Existing historical sessions are not migrated automatically.

---

## v0.74c — 7 October 2026

Lean Information wording update based on the keyboard-oriented v0.72c branch.

### Changed

- Renamed the classification-table heading from **Improvement Suggestions** to **Improvement Suggestions for its Audience**.
- Updated **Incorrect → Correct**:
  - Guidance is now `Ensure it is authentic and governed.`
  - `Verified` is replaced by `Authentic`.
  - `Governed` remains unchanged.
- Updated **Incomplete → Complete**:
  - Guidance is now `Keep it inclusive and contextualized.`
  - Suggestions are now `Inclusive` and `Contextualized`.
  - `Transferable` is removed.
- Meaningless → Relevant and Ambiguous → Specific remain unchanged.
- Updated German UI equivalents for the changed guidance and suggestions.
- Extension manifest version is `0.74.3`.
- Display version is `0.74c`.

### Compatibility

- Session schema remains `trim.capture.session/0.7`.
- Popup export schema remains `trim.capture.export/0.7`.
- Canonical stored suggestion value `Verified` changes to `Authentic` for new markings.
- `Transferable` is no longer offered for new markings.
- Existing historical session JSON is not migrated automatically.

---

## v0.72c — 30 September 2026

Experimental scoring-model branch based on v0.72.

### Added

- **Criticality**
  - Urgency / Fix in Days
  - Severity: Low, Medium, High or Critical

- **Efficiency**
  - Minutes Saved
  - Audience Size

- **Cadence**
  - Creation Frequency: Once, Yearly, Monthly, Weekly or Daily

- **Numerical Score**
  - Trim calculates a score from Criticality, Efficiency and Cadence.
  - The score updates when one of the scoring inputs changes.

### Score model

The current experimental formula combines:

- inverse urgency based on Fix in Days
- severity weight
- logarithmic Minutes Saved
- logarithmic Audience Size
- creation-frequency weight

Severity weights:

- Low = 1
- Medium = 2
- High = 3
- Critical = 4

Creation Frequency weights:

- Once = 1
- Yearly = 2
- Monthly = 3
- Weekly = 4
- Daily = 5

Current calculation:

```text
urgency_score = max(1, 10 / urgency_days)

efficiency_score =
    log10(1 + minutes_saved)
  + log10(1 + audience_size)

score =
    urgency_score
  + (severity_weight × 2)
  + efficiency_score
  + frequency_weight
```

The score is rounded to one decimal place.

The formula is intentionally provisional and intended for user testing.

### Changed

- The v0.72 Important × Urgent matrix is replaced in the cockpit by the v0.72c scoring controls.
- Priority help text now describes Criticality, Efficiency and Cadence.
- German and English UI texts were extended for the new scoring model.
- Extension manifest version is `0.72.3`.
- Display version is `0.72c`.

### Data model

Each marking can contain:

```json
"priority_metrics": {
  "urgency_days": 2,
  "severity": "high",
  "minutes_saved": 15,
  "audience_size": 50,
  "creation_frequency": "daily",
  "score": 18.9
}
```

### Compatibility

- Session schema identifier remains `trim.capture.session/0.7`.
- Popup export schema identifier remains `trim.capture.export/0.7`.
- Existing fields remain available for compatibility.
- `priority_metrics` is an additive field introduced by v0.72c.

---

## v0.72 — 11 September 2026

Maintenance release based on v0.7.

### Changed

- **German UI localization**
  - The cockpit and popup now show translated German labels, guidance, help text, and footer copy when DE is selected.
  - Pair labels and suggestion chips in the German view are localized, while the stored JSON values remain canonical.

### Compatibility

- No data-model change from v0.7.
- Session schema remains `trim.capture.session/0.7`.
- Popup export schema remains `trim.capture.export/0.7`.

---

## v0.71 — 10 September 2026

Maintenance release based on v0.7.

### Fixed

- **Keyboard capture shortcut (`Alt+Shift+T`)**
  - Resolve the active tab explicitly in the Manifest V3 background service worker.
  - If the content script is missing on an already-open page after install/reload, inject `src/model.js` and `src/content.js` and retry.
  - Add an in-page `Alt+Shift+T` fallback when the keystroke reaches the page.
  - Show a temporary `!` action badge when capture cannot start on a protected/unsupported page.

### Changed

- **Footer attribution**
  - Credit now reads: `Lean Information framework © Ron Hyams & Andreas Binggeli`.
  - Add `lead.clarus.news` as a clickable link to `https://lead.clarus.news`.
  - The link opens in a new browser tab/window via `target="_blank"` and uses `rel="noopener noreferrer"`.
  - Applied to both the Trim cockpit footer and the extension popup footer.

### Compatibility

- No data-model change from v0.7.
- Session schema remains `trim.capture.session/0.7`.
- Popup export schema remains `trim.capture.export/0.7`.

---

## v0.7 — 9 September 2026

- Separate complete Wasteful → Lean Information attribute pairs from Improvement Suggestions.
- Alphabetic flags A, B, C, … and improved My Flags overview.
- Important × Urgent priority matrix.
- Vocabulary & Help.
- Removed Task / session context.
- Updated cockpit layout and v0.7 JSON schema.
