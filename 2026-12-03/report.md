# Weekly Triage Report (2026-12-03)

Window: `2026-11-26` to `2026-12-03` · Summary mode: `deterministic-fallback`

## Executive Summary

- Azure/azure-sdk-for-js (Mgmt-EngSys, Mgmt): 7 active issues (6 new, 1 updated, 0 closed) across 1 epic.
- Azure/typespec-azure (emitter:typescript): 5 active issues (2 new, 1 closed) and 5 PRs (1 merged, 1 new, 4 open).
- Notable merged PRs: #6106 ([emitters] Add Java, Python, and TS Spector coverage for @clientLroResult).

## Azure/azure-sdk-for-js (`Mgmt-EngSys, Mgmt`)

### Epics

#### Epic: [#40248 Track end-to-end automation of the JavaScript SDK release workflow](https://github.com/Azure/azure-sdk-for-js/issues/40248) `OPEN` (1/10 sub-issues completed)

- **[NEW]** [#40926 [JS mgmt] How to detect Client name issues for JS ARM package at first beta release stage](https://github.com/Azure/azure-sdk-for-js/issues/40926) (by @JialinHuang803, updated 2026-11-30 · Assignee: @JialinHuang803 · Labels: `Mgmt-EngSys`)
  - New issue filed by @JialinHuang803. 2 recent updates; latest from @JialinHuang803: Proposal: Standardizing JS ARM Client Naming & First-Beta Validation Based on an audit of all 307 existing @azure/arm- packages in sdk/ : - Generation source : 2. @clientName (112), Swagger / AutoRest (88), 4. @service namespace (76), 1. typespec-title-map (27), 3. @client (4). - Suffix breakdown : ManagementClient (1…
- **[NEW]** [#40925 [JS mgmt] Consider general links in generated management SDK READMEs to avoid repeated ignore-links updates](https://github.com/Azure/azure-sdk-for-js/issues/40925) (by @JialinHuang803, updated 2026-11-30 · Assignee: @JialinHuang803 · Labels: `Mgmt-EngSys`)
  - New issue filed by @JialinHuang803. Linked PR: #40935 (open). Is your feature request related to a problem? Please describe. Generated JavaScript management SDK READMEs include package-specific npm and Learn API-reference links that may not exist before the package's first release. Consequently, new-package PRs frequently need to add URLs…
  - Linked PRs: [#40935](https://github.com/Azure/azure-sdk-for-js/pull/40935) (open)

### Issues (No Epic)

- **[NEW]** [#40936 [js-sdk-release-tool] Detect reordered same-type parameters as a breaking change](https://github.com/Azure/azure-sdk-for-js/issues/40936) (by @JialinHuang803, updated 2026-12-03 · Assignee: @skywing918 · Labels: `EngSys`, `Mgmt-EngSys`)
  - New issue filed by @JialinHuang803. Linked PR: #40958 (open). Latest from @github-actions: 🎯 Agentic Issue Triage Summary: The management SDK changelog tool appears to miss breaking changes when same-typed positional parameters are reordered (e.g. listResourceGroupLevelByRegion in @azure/arm-security ). 📋 Issue Details Package: @azure-tools/js-sdk-release-tools (version unknown) Affected API: changelog ge…
  - Linked PRs: [#40958](https://github.com/Azure/azure-sdk-for-js/pull/40958) (open)
- **[NEW]** [#40997 JavaScript: Add service API versions to management-plane SDK changelog](https://github.com/Azure/azure-sdk-for-js/issues/40997) (by @lirenhe, updated 2026-12-03 · Labels: `Mgmt`)
  - New issue filed by @lirenhe. Problem Management-plane SDK customers need a clear way to understand which service REST API versions an SDK package is built upon. Today, JavaScript release notes do not expose this information in a consistent format. Proposal Implement support to add the following line at the…
- **[NEW]** [#40937 [JS] Prevent unnecessary Copilot comments on ARM SDK PRs](https://github.com/Azure/azure-sdk-for-js/issues/40937) (by @JialinHuang803, updated 2026-12-01 · Assignee: @JialinHuang803 · Labels: `EngSys`, `Mgmt-EngSys`)
  - New issue filed by @JialinHuang803. 2 recent updates; latest from @JialinHuang803: Investigation: Recurring Copilot Review Comments on ARM AutoPRs (2026-08-30 to 2026-11-30) Analyzed 181 AutoPR @azure-arm- pull requests created in the past three months (2026-08-30 to 2026-11-30). Across these PRs, copilot-pull-request-reviewer posted 243 review threads: - 178 resolved directly by humans with no repl…
- **[NEW]** [#40959 [mgmt] Analyze if we still have un-deprecated track1 packages](https://github.com/Azure/azure-sdk-for-js/issues/40959) (by @kazrael2119, updated 2026-12-01 · Assignee: @kazrael2119, @Copilot · Labels: `Mgmt`)
  - New issue filed by @kazrael2119. Linked PR: #40960 (open). Latest from @github-actions: 🎯 Agentic Issue Triage Summary: Internal tracking task to audit \ 130 @azure/arm- packages and determine whether older track1 versions on npm remain un-deprecated. 📋 Issue Details Package: Many @azure/arm- packages (span dozens of services) Affected API: N/A (npm package deprecation status) Scenarios: - For each lis…
  - Linked PRs: [#40960](https://github.com/Azure/azure-sdk-for-js/pull/40960) (open)
- **[UPDATED]** [#37420 Move JavaScript SDK samples (management-plane and data-plane) to a centralized repository](https://github.com/Azure/azure-sdk-for-js/issues/37420) (by @MaryGao, updated 2026-12-03 · Assignee: @MaryGao, @v-jiaodi · Labels: `EngSys`, `Client`, `Mgmt`)
  - Updated this week. Latest from @MaryGao: @v-jiaodi Could you help verify what is the new format with new example cases? Thanks! - https://github.com/Azure/azure-rest-api-specs/tree/main/specification/commerce/resource-manager/Microsoft.Commerce/Commerce - https://github.com/Azure/azure-rest-api-specs/tree/main/specification/communitytraining/resource-manager…

## Azure/typespec-azure (`emitter:typescript`)

### Epics

#### Epic: [#5996 [epic] Integrate TCGC LRO and auth changes into emitters and remove SDK customization](https://github.com/Azure/typespec-azure/issues/5996) `OPEN` (0/7 sub-issues completed)

- **[UPDATED]** [#6141 [typespec-ts] Support paired endpoint/OAuth serviceConfigurations and Spector tests](https://github.com/Azure/typespec-azure/issues/6141) (by @tadelesh, updated 2026-11-30 · Assignee: @MaryGao · Labels: `feature`, `emitter:typescript`)
  - Updated this week. Linked PR: #6099 (open).
  - Linked PRs: [#6099](https://github.com/Azure/typespec-azure/pull/6099) (open)

### Issues (No Epic)

- **[CLOSED]** [#6185 [Copilot] Verify and implement Spector tests for 2 scenario groups](https://github.com/Azure/typespec-azure/issues/6185) (by @github-actions, updated 2026-11-30 · Assignee: @kazrael2119, @JialinHuang803 · Labels: `emitter:typescript`)
  - Opened and closed this week by @github-actions. Task: Verify and Implement Spector Integration Tests Use the typespec-ts-add-spector-test skill to attempt every scenario listed below. Not-implemented scenario groups: - Azure Core Authentication Configurations (2 scenarios: defaultConfiguration, governmentConfiguration) - Azur…
- **[NEW]** [#6177 [typespec-ts] Consume TCGC LRO status metadata and operation ID](https://github.com/Azure/typespec-azure/issues/6177) (by @JialinHuang803, updated 2026-11-26 · Assignee: @JialinHuang803 · Labels: `emitter:typescript`)
  - New issue filed by @JialinHuang803. Clear and concise description of the problem The TypeScript emitter needs to consume the TCGC LRO metadata introduced for @lroStatusMetadata , propertySegments , and @lroOperationId so generated JavaScript/TypeScript LRO pollers expose this information without handwritten SDK cu…
- **[UPDATED]** [#6128 [typespec-ts] Preserve `_`-prefixed exact names for extensible enum unions](https://github.com/Azure/typespec-azure/issues/6128) (by @kazrael2119, updated 2026-12-01 · Assignee: @kazrael2119 · Labels: `emitter:typescript`)
  - Updated this week. Linked PR: #6129 (open). Latest from @kazrael2119: Background we will test 4 cases about enable/disable and rename Union as different/same names with prefix . here is the typespec codes which we will test: typespec code: [code] case1: Enable Experimental extensible enums & rename Union as a different name with prefix repro playground in this case, emitter can't genera…
  - Linked PRs: [#6129](https://github.com/Azure/typespec-azure/pull/6129) (open)
- **[UPDATED]** [#5313 [typespec-ts] Spector Coverage Report](https://github.com/Azure/typespec-azure/issues/5313) (by @JialinHuang803, updated 2026-11-30 · Assignee: @JialinHuang803 · Labels: `emitter:typescript`)
  - Updated this week. Linked PRs: #6091 (merged), #6033 (closed), #5916 (merged). Latest from @github-actions: 🤖 Task issue 6185 has been created for 2 not-implemented scenario groups.
  - Linked PRs: [#6091](https://github.com/Azure/typespec-azure/pull/6091) (merged), [#6033](https://github.com/Azure/typespec-azure/pull/6033) (closed), [#5916](https://github.com/Azure/typespec-azure/pull/5916) (merged), [#5833](https://github.com/Azure/typespec-azure/pull/5833) (merged), [#5571](https://github.com/Azure/typespec-azure/pull/5571) (merged), [#5411](https://github.com/Azure/typespec-azure/pull/5411) (merged), [#5343](https://github.com/Azure/typespec-azure/pull/5343) (merged)

### Pull Requests

- **[MERGED]** [#6106 [emitters] Add Java, Python, and TS Spector coverage for @clientLroResult](https://github.com/Azure/typespec-azure/pull/6106) (by @JiaqiZhang-Dev, updated 2026-12-02 · Labels: `lib:azure-http-specs`, `emitter:python`, `emitter:typescript`, `emitter:java`)
  - Merged this week by @JiaqiZhang-Dev. 4 recent updates; latest from @JialinHuang803: Submitted review (APPROVED)
- **[NEW PR]** [#6220 update recorder helpers to ignore api-version in generated SDK tests](https://github.com/Azure/typespec-azure/pull/6220) (by @skywing918, updated 2026-12-03 · Labels: `emitter:typescript`)
  - Opened this week by @skywing918. 4 recent updates; latest from @pkg-pr-new: Open in StackBlitz [code] commit: 443e428
  - Closes: [#40801](https://github.com/Azure/azure-sdk-for-js/issues/40801) (open)
- **[DRAFT]** [#6099 [JS/TS] Support TCGC serviceConfigurations and add Spector test](https://github.com/Azure/typespec-azure/pull/6099) (by @tadelesh, updated 2026-12-03 · Assignee: @MaryGao · Labels: `emitter:typescript`)
  - Active draft PR by @tadelesh. 2 recent updates; latest from @MaryGao: Tracking the TCGC audience metadata dependency: this PR already implements paired endpoint/OAuth configuration support using the metadata from 5710. However, the full 6141 scope also requires consuming the shared serviceConfigurations.audience definition and naming overrides being added in 6189 / 6190, rather than der…
  - Closes: [#6141](https://github.com/Azure/typespec-azure/issues/6141) (open)
- **[DRAFT]** [#6129 [typespec-ts] Preserve leading underscores in exact model names](https://github.com/Azure/typespec-azure/pull/6129) (by @kazrael2119, updated 2026-11-30 · Labels: `emitter:typescript`)
  - Active draft PR by @kazrael2119.
  - Closes: [#6128](https://github.com/Azure/typespec-azure/issues/6128) (open)
- **[OPEN PR]** [#5822 [typespec-ts] remove `$DO_NOT_NORMALIZE$` for typespec-ts](https://github.com/Azure/typespec-azure/pull/5822) (by @kazrael2119, updated 2026-11-30 · Assignee: @MaryGao · Labels: `emitter:typescript`)
  - Active PR by @kazrael2119. Latest from @microsoft-github-policy-service: Hi @@kazrael2119. Your PR has had no update for 14 days and it is marked as a stale PR. If it is not updated within 14 days, the PR will automatically be closed. The stale label is removed automatically when you update or comment on your PR, or when a maintainer reviews it. You can also remove the label manually.
  - Closes: [#5807](https://github.com/Azure/typespec-azure/issues/5807) (open)
