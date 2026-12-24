# Weekly Triage Report (2026-12-10)

Window: `2026-12-03` to `2026-12-10` · Summary mode: `deterministic-fallback`

## Executive Summary

- Azure/azure-sdk-for-js (Mgmt-EngSys, Mgmt): 8 active issues (0 new, 8 updated, 3 closed) across 1 epic.
- Azure/typespec-azure (emitter:typescript): 11 active issues (1 new, 2 closed) and 4 PRs (2 merged, 1 new, 1 open).
- Notable merged PRs: #6311 (Publish TypeSpec Azure 0.75.0); #6220 (update recorder helpers to ignore api-version in generated SDK tests).

## Azure/azure-sdk-for-js (`Mgmt-EngSys, Mgmt`)

### Epics

#### Epic: [#40248 Track end-to-end automation of the JavaScript SDK release workflow](https://github.com/Azure/azure-sdk-for-js/issues/40248) `OPEN` (2/10 sub-issues completed)

- **[UPDATED]** [#40801 [JS] Ignore api-version checking in `playback` mode of test recorder](https://github.com/Azure/azure-sdk-for-js/issues/40801) (by @JialinHuang803, updated 2026-12-10 · Assignee: @skywing918, @kazrael2119 · Labels: `EngSys`, `Mgmt-EngSys`)
  - Updated this week. Linked PRs: #41020 (open), #41019 (open), #41018 (open).
  - Linked PRs: [#41020](https://github.com/Azure/azure-sdk-for-js/pull/41020) (open), [#41019](https://github.com/Azure/azure-sdk-for-js/pull/41019) (open), [#41018](https://github.com/Azure/azure-sdk-for-js/pull/41018) (open), [#41016](https://github.com/Azure/azure-sdk-for-js/pull/41016) (open), [#41002](https://github.com/Azure/azure-sdk-for-js/pull/41002) (open), [#40804](https://github.com/Azure/azure-sdk-for-js/pull/40804) (merged), [#6220](https://github.com/Azure/typespec-azure/pull/6220) (merged)
- **[CLOSED]** [#40926 [JS mgmt] How to detect Client name issues for JS ARM package at first beta release stage](https://github.com/Azure/azure-sdk-for-js/issues/40926) (by @JialinHuang803, updated 2026-12-10 · Assignee: @JialinHuang803 · Labels: `Mgmt-EngSys`)
  - Closed this week (completed). Latest from @JialinHuang803: As talked offline, we would not take any action on the emitter or pipeline. We can consider adding suggestions into the naming skill. Current Client names of the ARM packages: arm-client-name-investigation.xlsx
- **[UPDATED]** [#40925 [JS mgmt] Avoid repeated ignore-links updates for new management SDKs](https://github.com/Azure/azure-sdk-for-js/issues/40925) (by @JialinHuang803, updated 2026-12-03 · Assignee: @JialinHuang803 · Labels: `Mgmt-EngSys`)
  - Updated this week. Linked PR: #40935 (merged). Latest from @jeremymeng: maybe linking to the search of package? - existing: https://learn.microsoft.com/en-us/javascript/api/?term=%40azure%2Fstorage-blob - not onboarded yet: https://learn.microsoft.com/en-us/javascript/api/?term=%40azure%2Fiot-device-registry-software-update
  - Linked PRs: [#40935](https://github.com/Azure/azure-sdk-for-js/pull/40935) (merged)

### Issues (No Epic)

- **[CLOSED]** [#40937 [JS] Prevent unnecessary Copilot comments on ARM SDK PRs](https://github.com/Azure/azure-sdk-for-js/issues/40937) (by @JialinHuang803, updated 2026-12-10 · Assignee: @JialinHuang803 · Labels: `EngSys`, `Mgmt-EngSys`)
  - Closed this week (completed). Linked PR: #41077 (merged).
  - Linked PRs: [#41077](https://github.com/Azure/azure-sdk-for-js/pull/41077) (merged)
- **[UPDATED]** [#40625 [js-sdk-release-tool]Class property type-change reporting causes unexpected major version bumps for unchanged operation-group properties](https://github.com/Azure/azure-sdk-for-js/issues/40625) (by @skywing918, updated 2026-12-10 · Assignee: @skywing918 · Labels: `question`, `EngSys`, `Mgmt-EngSys`)
  - Updated this week. Linked PR: #40626 (open).
  - Linked PRs: [#40626](https://github.com/Azure/azure-sdk-for-js/pull/40626) (open)
- **[CLOSED]** [#40936 [js-sdk-release-tool] Detect reordered same-type parameters as a breaking change](https://github.com/Azure/azure-sdk-for-js/issues/40936) (by @JialinHuang803, updated 2026-12-10 · Assignee: @skywing918 · Labels: `EngSys`, `Mgmt-EngSys`)
  - Closed this week (completed). Linked PR: #40958 (merged).
  - Linked PRs: [#40958](https://github.com/Azure/azure-sdk-for-js/pull/40958) (merged)
- **[UPDATED]** [#40997 JavaScript: Add service API versions to management-plane SDK changelog](https://github.com/Azure/azure-sdk-for-js/issues/40997) (by @lirenhe, updated 2026-12-09 · Assignee: @skywing918 · Labels: `Mgmt`)
  - Updated this week. Linked PR: #41076 (open).
  - Linked PRs: [#41076](https://github.com/Azure/azure-sdk-for-js/pull/41076) (open)
- **[UPDATED]** [#37420 Move JavaScript SDK samples (management-plane and data-plane) to a centralized repository](https://github.com/Azure/azure-sdk-for-js/issues/37420) (by @MaryGao, updated 2026-12-08 · Assignee: @MaryGao, @v-jiaodi · Labels: `EngSys`, `Client`, `Mgmt`)
  - Updated this week. Latest from @MaryGao: Proposal: keep sample sources in Git, generate published samples In addition to centralizing samples, could we stop committing the generated samples/ directory and keep only samples-dev/ plus its configuration and supporting files in azure-sdk-for-js ? For packages using the standard workflow, we currently keep the Ty…

## Azure/typespec-azure (`emitter:typescript`)

### Epics

#### Epic: [#5432 [epic] LRO customization classification and cross-language improvements](https://github.com/Azure/typespec-azure/issues/5432) `OPEN` (2/10 sub-issues completed)

- **[UPDATED]** [#4771 [typespec-ts] Add support for skipping the final resource fetch in LRO](https://github.com/Azure/typespec-azure/issues/4771) (by @maorleger, updated 2026-12-10 · Assignee: @MaryGao · Labels: `emitter:typescript`)
  - Updated this week. Linked PR: #33286 (merged).
  - Linked PRs: [#33286](https://github.com/Azure/azure-sdk-for-js/pull/33286) (merged)

### Issues (No Epic)

- **[NEW]** [#6251 [typespec-ts] Export provider namespace and resource types to SDK metadata file](https://github.com/Azure/typespec-azure/issues/6251) (by @tadelesh, updated 2026-12-10 · Assignee: @skywing918, @kazrael2119 · Labels: `feature`, `emitter:typescript`)
  - New issue filed by @tadelesh. Linked PR: #6257 (merged). Latest from @JialinHuang803: Check if js sdk release tool needs any changes or not.
  - Linked PRs: [#6257](https://github.com/Azure/typespec-azure/pull/6257) (merged)
- **[UPDATED]** [#6177 [typespec-ts] Consume TCGC LRO status metadata and operation ID](https://github.com/Azure/typespec-azure/issues/6177) (by @JialinHuang803, updated 2026-12-10 · Assignee: @JialinHuang803 · Labels: `emitter:typescript`)
  - Updated this week. Linked PR: #6070 (open).
  - Linked PRs: [#6070](https://github.com/Azure/typespec-azure/pull/6070) (open)
- **[CLOSED]** [#4775 [typespec-ts] Revisit the wordings in README files for RLC and Modular](https://github.com/Azure/typespec-azure/issues/4775) (by @MaryGao, updated 2026-12-10 · Assignee: @MaryGao · Labels: `emitter:typescript`)
  - Closed this week (completed).
- **[CLOSED]** [#4779 [typespec-ts] Refactor the generate-test logic to a single place with simpler setting](https://github.com/Azure/typespec-azure/issues/4779) (by @MaryGao, updated 2026-12-10 · Assignee: @MaryGao · Labels: `emitter:typescript`)
  - Closed this week (completed). Linked PR: #3809 (merged).
  - Linked PRs: [#3809](https://github.com/Azure/autorest.typescript/pull/3809) (merged)
- **[UPDATED]** [#4735 Support non-standard api version parameter decorated with `@apiVersion`](https://github.com/Azure/typespec-azure/issues/4735) (by @MaryGao, updated 2026-12-10 · Assignee: @MaryGao, @JialinHuang803 · Labels: `emitter:typescript`)
  - Updated this week. Linked PR: #3283 (merged).
  - Linked PRs: [#3283](https://github.com/Azure/autorest.typescript/pull/3283) (merged)
- **[UPDATED]** [#4742 Review the current behavior of query and header parameters when encoded with collection format](https://github.com/Azure/typespec-azure/issues/4742) (by @JialinHuang803, updated 2026-12-10 · Assignee: @MaryGao, @JialinHuang803 · Labels: `emitter:typescript`)
  - Updated this week. Linked PR: #3659 (merged).
  - Linked PRs: [#3659](https://github.com/Azure/autorest.typescript/pull/3659) (merged)
- **[UPDATED]** [#4780 [typespec-ts] `ErrorModel` missing exported/re-exported types](https://github.com/Azure/typespec-azure/issues/4780) (by @MaryGao, updated 2026-12-10 · Assignee: @MaryGao · Labels: `emitter:typescript`)
  - Updated this week.
- **[UPDATED]** [#4773 [typespec-ts] Reference external types Implementation](https://github.com/Azure/typespec-azure/issues/4773) (by @lmazuel, updated 2026-12-10 · Assignee: @MaryGao · Labels: `emitter:typescript`)
  - Updated this week. Latest from @MaryGao: Marked as low priority since no real usage noticed.
- **[UPDATED]** [#6128 [typespec-ts] Preserve `_`-prefixed exact names for extensible enum unions](https://github.com/Azure/typespec-azure/issues/6128) (by @kazrael2119, updated 2026-12-10 · Assignee: @MaryGao, @kazrael2119 · Labels: `emitter:typescript`)
  - Updated this week. Linked PR: #6129 (open).
  - Linked PRs: [#6129](https://github.com/Azure/typespec-azure/pull/6129) (open)
- **[UPDATED]** [#5313 [typespec-ts] Spector Coverage Report](https://github.com/Azure/typespec-azure/issues/5313) (by @JialinHuang803, updated 2026-12-07 · Assignee: @JialinHuang803 · Labels: `emitter:typescript`)
  - Updated this week. Linked PRs: #6091 (merged), #6033 (closed), #5916 (merged).
  - Linked PRs: [#6091](https://github.com/Azure/typespec-azure/pull/6091) (merged), [#6033](https://github.com/Azure/typespec-azure/pull/6033) (closed), [#5916](https://github.com/Azure/typespec-azure/pull/5916) (merged), [#5833](https://github.com/Azure/typespec-azure/pull/5833) (merged), [#5571](https://github.com/Azure/typespec-azure/pull/5571) (merged), [#5411](https://github.com/Azure/typespec-azure/pull/5411) (merged), [#5343](https://github.com/Azure/typespec-azure/pull/5343) (merged)

### Pull Requests

- **[MERGED]** [#6311 Publish TypeSpec Azure 0.75.0](https://github.com/Azure/typespec-azure/pull/6311) (by @catalinaperalta, updated 2026-12-09 · Labels: `lib:azure-core`, `lib:tcgc`, `lib:azure-resource-manager`, `emitter:autorest`, `lib:azure-http-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`)
  - Merged this week by @catalinaperalta. 6 recent updates; latest from @markcowl: Submitted review (APPROVED)
- **[MERGED]** [#6220 update recorder helpers to ignore api-version in generated SDK tests](https://github.com/Azure/typespec-azure/pull/6220) (by @skywing918, updated 2026-12-04 · Assignee: @JialinHuang803 · Labels: `emitter:typescript`)
  - Merged this week by @skywing918. Latest from @xirzec: Changes look good, but one recommended change via copilot
- **[OPEN PR]** [#6070 [JS/TS] Consume TCGC LRO status metadata and operation ID](https://github.com/Azure/typespec-azure/pull/6070) (by @iscai-msft, updated 2026-12-10 · Assignee: @JialinHuang803 · Labels: `lib:azure-http-specs`, `emitter:typescript`)
  - Active PR by @iscai-msft. 2 recent updates; latest from @copilot-pull-request-reviewer: 🟡 Changes recommended A truthiness guard skips decoding valid falsy response values, leaving zero timestamps as numbers and empty base64 bytes as strings instead of their expected types. 1 open issue - Falsy response values bypass deseria…
  - Closes: [#6177](https://github.com/Azure/typespec-azure/issues/6177) (open)
- **[CLOSED]** [#5855 Warn when action reuse changes its action segment](https://github.com/Azure/typespec-azure/pull/5855) (by @copilot-swe-agent, updated 2026-12-09 · Assignee: @markcowl, @Copilot · Labels: `lib:azure-core`, `lib:tcgc`, `lib:azure-resource-manager`, `eng`, `stale`, `lib:azure-http-specs`, `int:azure-specs`, `meta:website`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Closed without merge by @copilot-swe-agent. Latest from @microsoft-github-policy-service: Hi @@Copilot. This PR will be closed since it has had no update for 28 days. If this change is still relevant, please reopen the PR.
  - Closes: [#297](https://github.com/Azure/typespec-azure/issues/297) (open)
