# Weekly Triage Report (2026-12-17)

Window: `2026-12-10` to `2026-12-17` · Summary mode: `deterministic-fallback`

## Executive Summary

- Azure/azure-sdk-for-js (Mgmt-EngSys, Mgmt): 7 active issues (2 new, 5 updated, 3 closed) across 2 epics.
- Azure/typespec-azure (emitter:typescript): 4 active issues (1 new, 0 closed) and 4 PRs (1 merged, 2 new, 3 open).
- Notable merged PRs: #6371 ([typespec-ts] use search links for npm and API reference in generated README).

## Azure/azure-sdk-for-js (`Mgmt-EngSys, Mgmt`)

### Epics

#### Epic: [#40248 Track end-to-end automation of the JavaScript SDK release workflow](https://github.com/Azure/azure-sdk-for-js/issues/40248) `OPEN` (3/11 sub-issues completed)

- **[NEW]** [#41142 [JS mgmt] Trigger mgmt-review agentic workflows when new commits are added](https://github.com/Azure/azure-sdk-for-js/issues/41142) (by @JialinHuang803, updated 2026-12-15 · Assignee: @JialinHuang803 · Labels: `Mgmt-EngSys`)
  - New issue filed by @JialinHuang803.
- **[CLOSED]** [#40801 [JS] Ignore api-version checking in `playback` mode of test recorder](https://github.com/Azure/azure-sdk-for-js/issues/40801) (by @JialinHuang803, updated 2026-12-16 · Assignee: @skywing918, @kazrael2119 · Labels: `EngSys`, `Mgmt-EngSys`)
  - Closed this week (completed). Linked PRs: #41020 (merged), #41019 (merged), #41018 (merged). Latest from @kazrael2119: close as completed
  - Linked PRs: [#41020](https://github.com/Azure/azure-sdk-for-js/pull/41020) (merged), [#41019](https://github.com/Azure/azure-sdk-for-js/pull/41019) (merged), [#41018](https://github.com/Azure/azure-sdk-for-js/pull/41018) (merged), [#41016](https://github.com/Azure/azure-sdk-for-js/pull/41016) (merged), [#41002](https://github.com/Azure/azure-sdk-for-js/pull/41002) (merged), [#40804](https://github.com/Azure/azure-sdk-for-js/pull/40804) (merged), [#6220](https://github.com/Azure/typespec-azure/pull/6220) (merged)
- **[UPDATED]** [#40925 [JS mgmt] Avoid repeated ignore-links updates for new management SDKs](https://github.com/Azure/azure-sdk-for-js/issues/40925) (by @JialinHuang803, updated 2026-12-15 · Assignee: @JialinHuang803 · Labels: `Mgmt-EngSys`)
  - Updated this week. Linked PRs: #40935 (merged), #6371 (merged). 3 recent updates; latest from @raych1: Link verification is a central EngSys policy and helps prevent broken links which may give customer the impression of low quality. /cc Ray Chen (@raych1) Laurent Mazuel (@lmazuel) I’d recommend handling links consistently across data-plane and management-plane packages. Either remove the links from both or replace the…
  - Linked PRs: [#40935](https://github.com/Azure/azure-sdk-for-js/pull/40935) (merged), [#6371](https://github.com/Azure/typespec-azure/pull/6371) (merged)
- **[CLOSED]** [#40926 [JS mgmt] How to detect Client name issues for JS ARM package at first beta release stage](https://github.com/Azure/azure-sdk-for-js/issues/40926) (by @JialinHuang803, updated 2026-12-10 · Assignee: @JialinHuang803 · Labels: `Mgmt-EngSys`)
  - Closed this week (completed). Latest from @JialinHuang803: As talked offline, we would not take any action on the emitter or pipeline. We can consider adding suggestions into the naming skill. Current Client names of the ARM packages: arm-client-name-investigation.xlsx

#### Epic: [#17476 [SDK Release]: Automate changelog release date update for zero-touch SDK release](https://github.com/Azure/azure-sdk-tools/issues/17476) `OPEN` (0/5 sub-issues completed)

- **[NEW]** [#41144 [Changelog] Use (Current) marker instead of release date in JS/TS changelog tool](https://github.com/Azure/azure-sdk-for-js/issues/41144) (by @tadelesh, updated 2026-12-16 · Assignee: @skywing918 · Labels: `EngSys`, `Mgmt-EngSys`, `needs-triage`)
  - New issue filed by @tadelesh. 2 recent updates; latest from @JialinHuang803: We should confirm whether this applies to both mgmt and data planes.

### Issues (No Epic)

- **[CLOSED]** [#40937 [JS] Prevent unnecessary Copilot comments on ARM SDK PRs](https://github.com/Azure/azure-sdk-for-js/issues/40937) (by @JialinHuang803, updated 2026-12-10 · Assignee: @JialinHuang803 · Labels: `EngSys`, `Mgmt-EngSys`)
  - Closed this week (completed). Linked PR: #41077 (merged).
  - Linked PRs: [#41077](https://github.com/Azure/azure-sdk-for-js/pull/41077) (merged)
- **[UPDATED]** [#40625 [js-sdk-release-tool]Class property type-change reporting causes unexpected major version bumps for unchanged operation-group properties](https://github.com/Azure/azure-sdk-for-js/issues/40625) (by @skywing918, updated 2026-12-10 · Assignee: @skywing918 · Labels: `question`, `EngSys`, `Mgmt-EngSys`)
  - Updated this week. Linked PR: #40626 (open).
  - Linked PRs: [#40626](https://github.com/Azure/azure-sdk-for-js/pull/40626) (open)

## Azure/typespec-azure (`emitter:typescript`)

### Issues (No Epic)

- **[NEW]** [#6333 [JS] Remove handwritten LRO result customizations and migrate SDKs to @clientLroResult](https://github.com/Azure/typespec-azure/issues/6333) (by @JiaqiZhang-Dev, updated 2026-12-14 · Assignee: @l0lawrence, @JialinHuang803 · Labels: `emitter:typescript`)
  - New issue filed by @JiaqiZhang-Dev. Summary Track downstream JavaScript/TypeScript (Modular) SDK migration and handwritten LRO customization removal following 5837 and @azure-tools/typespec-ts@0.58.2 . Context & Prerequisites - Tracker: 5944 / 5996 - TCGC / Core change: 5837 (released in @azure-tools/typespec-clie…
- **[UPDATED]** [#6251 [typespec-ts] Export provider namespace and resource types to SDK metadata file](https://github.com/Azure/typespec-azure/issues/6251) (by @tadelesh, updated 2026-12-14 · Assignee: @skywing918, @kazrael2119 · Labels: `feature`, `emitter:typescript`)
  - Updated this week. Linked PR: #6257 (merged). 2 recent updates; latest from @skywing918: Check if js sdk release tool needs any changes or not. I checked js-sdk-release-tools . No changes are needed. The release tools invoke the TypeSpec emitter and do not rewrite metadata.json afterward. The existing API-version reader only uses apiVersion and apiVersions , so the new field does not affect its behavior.
  - Linked PRs: [#6257](https://github.com/Azure/typespec-azure/pull/6257) (merged)
- **[UPDATED]** [#5313 [typespec-ts] Spector Coverage Report](https://github.com/Azure/typespec-azure/issues/5313) (by @JialinHuang803, updated 2026-12-14 · Assignee: @JialinHuang803 · Labels: `emitter:typescript`)
  - Updated this week. Linked PRs: #6091 (merged), #6033 (closed), #5916 (merged).
  - Linked PRs: [#6091](https://github.com/Azure/typespec-azure/pull/6091) (merged), [#6033](https://github.com/Azure/typespec-azure/pull/6033) (closed), [#5916](https://github.com/Azure/typespec-azure/pull/5916) (merged), [#5833](https://github.com/Azure/typespec-azure/pull/5833) (merged), [#5571](https://github.com/Azure/typespec-azure/pull/5571) (merged), [#5411](https://github.com/Azure/typespec-azure/pull/5411) (merged), [#5343](https://github.com/Azure/typespec-azure/pull/5343) (merged)
- **[UPDATED]** [#6177 [typespec-ts] Consume TCGC LRO status metadata and operation ID](https://github.com/Azure/typespec-azure/issues/6177) (by @JialinHuang803, updated 2026-12-10 · Assignee: @JialinHuang803 · Labels: `emitter:typescript`)
  - Updated this week. Linked PR: #6070 (open).
  - Linked PRs: [#6070](https://github.com/Azure/typespec-azure/pull/6070) (open)

### Pull Requests

- **[MERGED]** [#6371 [typespec-ts] use search links for npm and API reference in generated README](https://github.com/Azure/typespec-azure/pull/6371) (by @JialinHuang803, updated 2026-12-16 · Labels: `emitter:typescript`)
  - Merged this week by @JialinHuang803. 5 recent updates; latest from @MaryGao: Submitted review (APPROVED)
- **[NEW PR]** [#6449 [typespec-ts] Respect @access(Access.internal) on operations and internal-only types](https://github.com/Azure/typespec-azure/pull/6449) (by @JialinHuang803, updated 2026-12-17 · Labels: `emitter:typescript`)
  - Opened this week by @JialinHuang803. 4 recent updates; latest from @pkg-pr-new: Open in StackBlitz @azure-tools/typespec-autorest [code] @azure-tools/typespec-azure-examples [code] @azure-tools/typespec-azure-resource-manager [code] @azure-tools/typespec-azure-rulesets [code] @azure-tools/typespec-client-generator-core [code] @azure-tools/typespec-ts [code] commit: fc3cee1
- **[OPEN PR]** [#6070 [JS/TS] Consume TCGC LRO status metadata and operation ID](https://github.com/Azure/typespec-azure/pull/6070) (by @iscai-msft, updated 2026-12-17 · Assignee: @JialinHuang803 · Labels: `eng`, `lib:azure-http-specs`, `emitter:typescript`)
  - Active PR by @iscai-msft. Latest from @copilot-pull-request-reviewer: 🟡 Changes recommended A truthiness guard skips decoding valid falsy response values, leaving zero timestamps as numbers and empty base64 bytes as strings instead of their expected types. 1 open issue - Falsy response values bypass deseria…
  - Closes: [#6177](https://github.com/Azure/typespec-azure/issues/6177) (open)
- **[OPEN PR]** [#5822 [typespec-ts] remove `$DO_NOT_NORMALIZE$` for typespec-ts](https://github.com/Azure/typespec-azure/pull/5822) (by @kazrael2119, updated 2026-12-14 · Assignee: @MaryGao · Labels: `emitter:typescript`)
  - Active PR by @kazrael2119.
  - Closes: [#5807](https://github.com/Azure/typespec-azure/issues/5807) (open)
