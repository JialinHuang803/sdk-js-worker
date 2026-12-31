# Weekly Triage Report (2026-12-24)

Window: `2026-12-17` to `2026-12-24` · Summary mode: `deterministic-fallback`

## Executive Summary

- Azure/azure-sdk-for-js (Mgmt-EngSys, Mgmt): 20 active issues (14 new, 6 updated, 3 closed) across 3 epics.
- Azure/typespec-azure (emitter:typescript): 8 active issues (3 new, 1 closed) and 21 PRs (3 merged, 16 new, 16 open).
- Notable merged PRs: #6497 (Backmerge December 2026 release into main); #6496 (Bump version for hotfix: typespec-ts@0.58.3); #6449 ([typespec-ts] Respect @access(Access.internal) on operations and internal-only types).

## Azure/azure-sdk-for-js (`Mgmt-EngSys, Mgmt`)

### Epics

#### Epic: [#41193 [Epic] Any tooling issues found by triage agent](https://github.com/Azure/azure-sdk-for-js/issues/41193) `OPEN` (1/12 sub-issues completed)

> New issue filed by @MaryGao. Latest from @github-actions: 🎯 Agentic Issue Triage Summary: This is an epic tracking tooling gaps found during triage of 41189 ( @azure/arm-machinelearning 4.1.0). It has two open sub-issues: changelog/version-bump handling of writable-to- readonly property changes ( 41195), and the review agent not consuming breaking-change approval status ( 4…

- **[NEW]** [#41207 [Tooling] The reviewer identified a missing required element in the changelog: PR or issue links...](https://github.com/Azure/azure-sdk-for-js/issues/41207) (by @MaryGao, updated 2026-12-22 · Labels: `Mgmt`)
  - New issue filed by @MaryGao. Tracked as a sub-issue of Azure/azure-sdk-for-js 41193. Source Finding - Scope: Mgmt (JS Management-Plane AutoPR) - Review Comment: https://github.com/Azure/azure-sdk-for-js/pull/40317 discussion r4445617788 ( review comment:4445617788 , source= copilot-code-review ) - Path: sdk…
- **[NEW]** [#41205 [Review Agent] Reviewers should not flag exposure of `@access.internal` operations as a defect in JS m...](https://github.com/Azure/azure-sdk-for-js/issues/41205) (by @MaryGao, updated 2026-12-22 · Labels: `Mgmt`, `needs-triage`)
  - New issue filed by @MaryGao. Latest from @github-actions: 🎯 Agentic Issue Triage Summary: Requests a change to Mgmt AutoPR reviewer guidance so reviewers stop flagging exposure of @access.internal operations as defects, since the JS emitter does not yet filter them. The issue is a guidance-change request, not a runtime defect. 📋 Issue Details Package: None named in the iss…
- **[NEW]** [#41206 [Tooling] Copilot code review failed due to an error in repository configuration, specifically wi...](https://github.com/Azure/azure-sdk-for-js/issues/41206) (by @MaryGao, updated 2026-12-22 · Labels: `Mgmt`)
  - New issue filed by @MaryGao. Linked PR: #40030 (merged). Tracked as a sub-issue of Azure/azure-sdk-for-js 41193. Source Finding - Scope: Mgmt (JS Management-Plane AutoPR) - Review Comment: https://github.com/Azure/azure-sdk-for-js/pull/40030 issuecomment-6450150064 ( issue comment:6450150064 , source= copilot-code-review ) - Triage ve…
  - Linked PRs: [#40030](https://github.com/Azure/azure-sdk-for-js/pull/40030) (merged)
- **[NEW]** [#41202 [Tooling] The package.json publish whitelist omits CHANGELOG.md, meaning consumers will not see r...](https://github.com/Azure/azure-sdk-for-js/issues/41202) (by @MaryGao, updated 2026-12-22 · Labels: `Mgmt`)
  - New issue filed by @MaryGao. Tracked as a sub-issue of Azure/azure-sdk-for-js 41193. Source Finding - Scope: Mgmt (JS Management-Plane AutoPR) - Review Comment: https://github.com/Azure/azure-sdk-for-js/pull/40030 discussion r4064250070 ( review comment:4064250070 , source= copilot-code-review ) - Path: sdk…
- **[NEW]** [#41204 [Tooling] Reviewer noted that the pnpm-lock.yaml file needs to be re-generated after merging the...](https://github.com/Azure/azure-sdk-for-js/issues/41204) (by @MaryGao, updated 2026-12-22 · Labels: `Mgmt`)
  - New issue filed by @MaryGao. Tracked as a sub-issue of Azure/azure-sdk-for-js 41193. Source Finding - Scope: Mgmt (JS Management-Plane AutoPR) - Review Comment: https://github.com/Azure/azure-sdk-for-js/pull/40030 discussion r4124952378 ( review comment:4124952378 , source= human ) - Path: pnpm-lock.yaml:11…
- **[NEW]** [#41203 [Review Agent - CCR] Review guidance should clarify that live samples in 'samples-dev' and 'samples/v1-beta'...](https://github.com/Azure/azure-sdk-for-js/issues/41203) (by @MaryGao, updated 2026-12-22 · Labels: `Mgmt`)
  - New issue filed by @MaryGao. Tracked as a sub-issue of Azure/azure-sdk-for-js 41193. Source Finding - Scope: Mgmt (JS Management-Plane AutoPR) - Review Comment: https://github.com/Azure/azure-sdk-for-js/pull/40030 discussion r4089432143 ( review comment:4089432143 , source= copilot-code-review ) - Review Sy…
- **[NEW]** [#41201 [Tooling] The reviewer points out that the CHANGELOG.md incorrectly documents the version update,...](https://github.com/Azure/azure-sdk-for-js/issues/41201) (by @MaryGao, updated 2026-12-22 · Labels: `Mgmt`)
  - New issue filed by @MaryGao. Tracked as a sub-issue of Azure/azure-sdk-for-js 41193. Source Finding - Scope: Mgmt (JS Management-Plane AutoPR) - Review Comment: https://github.com/Azure/azure-sdk-for-js/pull/40448 discussion r4356936107 ( review comment:4356936107 , source= human ) - Path: sdk/managednetwor…
- **[NEW]** [#41200 [Tooling] MaryGao requested that the ignore link issue in 'eng/ignore-links.txt' be auto-resolved...](https://github.com/Azure/azure-sdk-for-js/issues/41200) (by @MaryGao, updated 2026-12-22 · Labels: `Mgmt`)
  - New issue filed by @MaryGao. Linked PR: #40569 (open). Tracked as a sub-issue of Azure/azure-sdk-for-js 41193. Source Finding - Scope: Mgmt (JS Management-Plane AutoPR) - Review Comment: https://github.com/Azure/azure-sdk-for-js/pull/40569 issuecomment-6515509165 ( issue comment:6515509165 , source= human ) - Triage verdict: confirm…
  - Linked PRs: [#40569](https://github.com/Azure/azure-sdk-for-js/pull/40569) (open)
- **[CLOSED]** [#41197 [Review Agent - CCR] Suppress non-critical comments on generated SDK code (e.g. *Context.ts credentials.scopes)](https://github.com/Azure/azure-sdk-for-js/issues/41197) (by @MaryGao, updated 2026-12-22 · Labels: `Mgmt`, `needs-triage`)
  - Opened and closed this week by @MaryGao. Linked PR: #41198 (merged). 2 recent updates; latest from @MaryGao: Fix Agent Analysis - Can fix directly: Yes - Root cause: While 41077 added a narrow exclusion for Context.ts default token scopes, .github/instructions/reviewer/mgmt-sdk.instructions.md still directs Copilot Code Review to routinely review src/ on generated ARM packages. - Draft PR: https://github.com/Azure/azure-sdk-…
  - Linked PRs: [#41198](https://github.com/Azure/azure-sdk-for-js/pull/41198) (merged)
- **[NEW]** [#41196 [Review Agent - Agentic Workflow] Allow same preview api-version across beta releases (api-version-not-newer false positive)](https://github.com/Azure/azure-sdk-for-js/issues/41196) (by @MaryGao, updated 2026-12-22 · Labels: `Mgmt`, `needs-triage`)
  - New issue filed by @MaryGao. Linked PR: #41199 (open). 3 recent updates; latest from @MaryGao: Fix Agent Analysis (Updated) - Can fix directly: No ( awaiting conclusion — pending PM policy confirmation from @joshfree above) - Reason: The exact policy for releases keeping the same api-version (doc/metadata-only changes vs. real API/code changes, and preview vs. stable releases) needs PM confirmation before final…
  - Linked PRs: [#41199](https://github.com/Azure/azure-sdk-for-js/pull/41199) (open)
- **[NEW]** [#41195 [Changelog Tool] Evaluate major version bump and Breaking Changes entry for writable-to-readonly property changes](https://github.com/Azure/azure-sdk-for-js/issues/41195) (by @MaryGao, updated 2026-12-22 · Labels: `Mgmt`, `needs-triage`)
  - New issue filed by @MaryGao. 2 recent updates; latest from @MaryGao: Fix Agent Analysis - Can fix directly: No ( awaiting conclusion — held for manual triage) - Reason: Requires a policy decision first on whether writable → readonly property changes on generated ARM models (such as provisioningState ) should force a major version bump and a Breaking Changes changelog entry, before modi…
- **[NEW]** [#41194 [Review Agent - CCR] Consume breaking-change approval status and only escalate unapproved breaking changes](https://github.com/Azure/azure-sdk-for-js/issues/41194) (by @MaryGao, updated 2026-12-22 · Labels: `Mgmt`, `needs-triage`)
  - New issue filed by @MaryGao. 2 recent updates; latest from @MaryGao: Fix Agent Analysis - Can fix directly: No ( awaiting conclusion — held for manual triage) - Reason: Copilot Code Review (CCR) only sees the PR diff and instruction files and cannot natively query azure-rest-api-specs breaking-change approval labels. - Decision needed: Should breaking-change approval consumption be han…

#### Epic: [#40248 Track end-to-end automation of the JavaScript SDK release workflow](https://github.com/Azure/azure-sdk-for-js/issues/40248) `OPEN` (5/12 sub-issues completed)

- **[NEW]** [#41193 [Epic] Any tooling issues found by triage agent](https://github.com/Azure/azure-sdk-for-js/issues/41193) (by @MaryGao, updated 2026-12-22 · Assignee: @MaryGao · Labels: `Mgmt`, `Mgmt-EngSys`)
  - New issue filed by @MaryGao. Latest from @github-actions: 🎯 Agentic Issue Triage Summary: This is an epic tracking tooling gaps found during triage of 41189 ( @azure/arm-machinelearning 4.1.0). It has two open sub-issues: changelog/version-bump handling of writable-to- readonly property changes ( 41195), and the review agent not consuming breaking-change approval status ( 4…
- **[CLOSED]** [#40925 [JS mgmt] Avoid repeated ignore-links updates for new management SDKs](https://github.com/Azure/azure-sdk-for-js/issues/40925) (by @JialinHuang803, updated 2026-12-24 · Assignee: @JialinHuang803 · Labels: `Mgmt-EngSys`)
  - Closed this week (completed). Linked PRs: #40935 (merged), #6371 (merged).
  - Linked PRs: [#40935](https://github.com/Azure/azure-sdk-for-js/pull/40935) (merged), [#6371](https://github.com/Azure/typespec-azure/pull/6371) (merged)
- **[UPDATED]** [#41142 [JS mgmt] Trigger mgmt-review agentic workflows when new commits are added](https://github.com/Azure/azure-sdk-for-js/issues/41142) (by @JialinHuang803, updated 2026-12-21 · Assignee: @JialinHuang803 · Labels: `Mgmt-EngSys`)
  - Updated this week.
- **[UPDATED]** [#40703 [mgmt review workflow] Review breaking changes during SDK PR phase](https://github.com/Azure/azure-sdk-for-js/issues/40703) (by @JialinHuang803, updated 2026-12-17 · Labels: `Mgmt-EngSys`)
  - Updated this week.

#### Epic: [#17476 [SDK Release]: Automate changelog release date update for zero-touch SDK release](https://github.com/Azure/azure-sdk-tools/issues/17476) `OPEN` (0/5 sub-issues completed)

- **[UPDATED]** [#41144 [Changelog] Use (Current) marker instead of release date in JS/TS changelog tool](https://github.com/Azure/azure-sdk-for-js/issues/41144) (by @tadelesh, updated 2026-12-17 · Assignee: @skywing918 · Labels: `EngSys`, `Mgmt-EngSys`, `needs-triage`)
  - Updated this week. Latest from @lirenhe: Apply to both data plane and mgmt. plane.

### Issues (No Epic)

- **[NEW]** [#41185 [JS mgmt] How to avoid reapprovals on pnpm-lock commits](https://github.com/Azure/azure-sdk-for-js/issues/41185) (by @JialinHuang803, updated 2026-12-23 · Assignee: @MaryGao · Labels: `Mgmt-EngSys`)
  - New issue filed by @JialinHuang803. Latest from @MaryGao: @jeremymeng Could we get your thoughts on the two main options in the issue description? - Option 1 (Bot auto-reapproval): After a DRI approves once, a separate GitHub App verifies that a resolve-autopr-lockfile.yml commit changed only pnpm-lock.yaml ( package.json unchanged) and auto-approves it so service teams can…
- **[UPDATED]** [#37420 Move JavaScript SDK samples (management-plane and data-plane) to a centralized repository](https://github.com/Azure/azure-sdk-for-js/issues/37420) (by @MaryGao, updated 2026-12-23 · Assignee: @MaryGao, @v-jiaodi · Labels: `EngSys`, `Client`, `Mgmt`)
  - Updated this week. Latest from @MaryGao: @jeremymeng @maorleger I'd like to drive this effort. Could you review and confirm the updated plan above? In particular, could you confirm whether data-plane packages should be in scope alongside management-plane? Here is how the two differ for Learn / Docs ingestion: | Plane | Learn / Docs consumer | Needs committed…
- **[CLOSED]** [#40997 JavaScript: Add service API versions to management-plane SDK changelog](https://github.com/Azure/azure-sdk-for-js/issues/40997) (by @lirenhe, updated 2026-12-22 · Assignee: @skywing918 · Labels: `EngSys`, `Mgmt`, `Mgmt-EngSys`)
  - Closed this week (completed). Linked PRs: #41234 (open), #41192 (merged), #41076 (merged).
  - Linked PRs: [#41234](https://github.com/Azure/azure-sdk-for-js/pull/41234) (open), [#41192](https://github.com/Azure/azure-sdk-for-js/pull/41192) (merged), [#41076](https://github.com/Azure/azure-sdk-for-js/pull/41076) (merged)

## Azure/typespec-azure (`emitter:typescript`)

### Epics

#### Epic: [#6492 [typespec-ts] Track emitter issues found during AutoRP review process](https://github.com/Azure/typespec-azure/issues/6492) `OPEN` (0/2 sub-issues completed)

> New issue filed by @MaryGao. [typespec-ts] Track emitter issues found during AutoRP review process

- **[NEW]** [#6494 [typespec-ts] The review finding demonstrates a clear defect: the user agent string (userAgentInfo) i...](https://github.com/Azure/typespec-azure/issues/6494) (by @MaryGao, updated 2026-12-22 · Labels: `external:mgmt`, `emitter:typescript`)
  - New issue filed by @MaryGao. Tracked as a sub-issue of Azure/typespec-azure 6492. Source Finding - Scope: Mgmt (JS Management-Plane AutoPR) - Review Comment: https://github.com/Azure/azure-sdk-for-js/pull/40448 discussion r4356898599 ( review comment:4356898599 , source= agentic-workflow ) - Path: sdk/manag…
- **[NEW]** [#6493 [typespec-ts] The finding highlights that paging operations in generated SDKs do not carry over opera...](https://github.com/Azure/typespec-azure/issues/6493) (by @MaryGao, updated 2026-12-22 · Labels: `external:mgmt`, `emitter:typescript`)
  - New issue filed by @MaryGao. Tracked as a sub-issue of Azure/typespec-azure 6492. Source Finding - Scope: Mgmt (JS Management-Plane AutoPR) - Review Comment: https://github.com/Azure/azure-sdk-for-js/pull/40947 discussion r4744625029 ( review comment:4744625029 , source= copilot-code-review ) - Path: sdk/gu…

#### Epic: [#5996 [epic] Integrate TCGC LRO and auth changes into emitters and remove SDK customization](https://github.com/Azure/typespec-azure/issues/5996) `OPEN` (2/7 sub-issues completed)

- **[UPDATED]** [#6141 [typespec-ts] Support paired endpoint/OAuth serviceConfigurations and Spector tests](https://github.com/Azure/typespec-azure/issues/6141) (by @tadelesh, updated 2026-12-23 · Assignee: @MaryGao · Labels: `feature`, `emitter:typescript`)
  - Updated this week. Linked PRs: #41221 (open), #6499 (open), #6099 (closed).
  - Linked PRs: [#41221](https://github.com/Azure/azure-sdk-for-js/pull/41221) (open), [#6499](https://github.com/Azure/typespec-azure/pull/6499) (open), [#6099](https://github.com/Azure/typespec-azure/pull/6099) (closed)

### Issues (No Epic)

- **[CLOSED]** [#4776 [typespec-ts] Operation-level @access(Access.internal) is not respected (internal ops exposed, internal-only models exported)](https://github.com/Azure/typespec-azure/issues/4776) (by @JialinHuang803, updated 2026-12-24 · Assignee: @JialinHuang803 · Labels: `emitter:typescript`)
  - Closed this week (completed). Linked PR: #6449 (merged). Latest from @JialinHuang803: Resolved by https://github.com/Azure/typespec-azure/pull/6449
  - Linked PRs: [#6449](https://github.com/Azure/typespec-azure/pull/6449) (merged)
- **[UPDATED]** [#5313 [typespec-ts] Spector Coverage Report](https://github.com/Azure/typespec-azure/issues/5313) (by @JialinHuang803, updated 2026-12-21 · Assignee: @JialinHuang803 · Labels: `emitter:typescript`)
  - Updated this week. Linked PRs: #6091 (merged), #6033 (closed), #5916 (merged).
  - Linked PRs: [#6091](https://github.com/Azure/typespec-azure/pull/6091) (merged), [#6033](https://github.com/Azure/typespec-azure/pull/6033) (closed), [#5916](https://github.com/Azure/typespec-azure/pull/5916) (merged), [#5833](https://github.com/Azure/typespec-azure/pull/5833) (merged), [#5571](https://github.com/Azure/typespec-azure/pull/5571) (merged), [#5411](https://github.com/Azure/typespec-azure/pull/5411) (merged), [#5343](https://github.com/Azure/typespec-azure/pull/5343) (merged)
- **[UPDATED]** [#6333 [JS] Remove handwritten LRO result customizations and migrate SDKs to @clientLroResult](https://github.com/Azure/typespec-azure/issues/6333) (by @JiaqiZhang-Dev, updated 2026-12-17 · Assignee: @l0lawrence, @JialinHuang803 · Labels: `emitter:typescript`)
  - Updated this week. Latest from @JiaqiZhang-Dev: @JialinHuang803 Checking on the JS/TS side: - Azure/azure-sdk-for-js 37183 already removed sdk/healthinsights due to service retirement, and RadiologyInsights/tspconfig.yaml uses is-modular-library: false (RLC). - TrialMatcher was preview-only ( 2024-08-01-preview ) and removed in 2024-10-01 . Could you confirm whethe…
- **[UPDATED]** [#6251 [typespec-ts] Export provider namespace and resource types to SDK metadata file](https://github.com/Azure/typespec-azure/issues/6251) (by @tadelesh, updated 2026-12-17 · Assignee: @kazrael2119 · Labels: `feature`, `emitter:typescript`)
  - Updated this week. Linked PR: #6257 (merged).
  - Linked PRs: [#6257](https://github.com/Azure/typespec-azure/pull/6257) (merged)

### Pull Requests

- **[MERGED]** [#6497 Backmerge December 2026 release into main](https://github.com/Azure/typespec-azure/pull/6497) (by @JialinHuang803, updated 2026-12-23 · Labels: `lib:azure-core`, `lib:tcgc`, `lib:azure-resource-manager`, `emitter:autorest`, `eng`, `int:azure-specs`, `meta:website`, `emitter:typescript`, `linter`)
  - Merged this week by @JialinHuang803. 5 recent updates; latest from @tadelesh: Submitted review (APPROVED)
- **[MERGED]** [#6496 Bump version for hotfix: typespec-ts@0.58.3](https://github.com/Azure/typespec-azure/pull/6496) (by @JialinHuang803, updated 2026-12-23 · Labels: `emitter:typescript`)
  - Merged this week by @JialinHuang803. 3 recent updates; latest from @kazrael2119: Submitted review (APPROVED)
- **[MERGED]** [#6449 [typespec-ts] Respect @access(Access.internal) on operations and internal-only types](https://github.com/Azure/typespec-azure/pull/6449) (by @JialinHuang803, updated 2026-12-22 · Labels: `emitter:typescript`)
  - Merged this week by @JialinHuang803. Latest from @MaryGao: LGTM! Two quick things to confirm before merging: 1. Base branch: This PR targets release/december-2026 instead of main — just confirming that's intentional. 2. Minor edge case ( build-project-files.ts ): When hierarchy-client: false , get…
- **[DRAFT]** [#6505 docs(typespec-ts): clarify typespec-title-map uses TCGC client names, not @service title](https://github.com/Azure/typespec-azure/pull/6505) (by @MaryGao, updated 2026-12-24 · Labels: `meta:website`, `emitter:typescript`)
  - Opened as draft this week by @MaryGao. 4 recent updates; latest from @pkg-pr-new: Open in StackBlitz [code] commit: e0df4a1
- **[DRAFT]** [#6499 [typespec-ts] Support TCGC serviceConfigurations and serviceConfigurations.audience](https://github.com/Azure/typespec-azure/pull/6499) (by @MaryGao, updated 2026-12-23 · Labels: `emitter:typescript`)
  - Opened as draft this week by @MaryGao. 5 recent updates; latest from @copilot-pull-request-reviewer: 🟡 Changes recommended Duplicate region and apiVersion declarations prevent generated SDKs from compiling, with additional defects in proto configuration handling and test fixture typing. 4 open issues - Guard against redeclaring apiVersio…
  - Closes: [#6141](https://github.com/Azure/typespec-azure/issues/6141) (open)
- **[CLOSED]** [#6495 Bump version for hotfix: typespec-ts@0.58.3](https://github.com/Azure/typespec-azure/pull/6495) (by @JialinHuang803, updated 2026-12-23 · Labels: `emitter:typescript`)
  - Closed without merge by @JialinHuang803. 5 recent updates; latest from @JialinHuang803: Superseded by 6496, which has the identical version bump on the required publish/ head.
- **[NEW PR]** [#6482 [Swagger Linter Migration] Fix `no-query-in-point-op` for duplicate template-source warnings](https://github.com/Azure/typespec-azure/pull/6482) (by @msyyc, updated 2026-12-22 · Labels: `lib:tcgc`, `lib:azure-resource-manager`, `eng`, `int:azure-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Opened this week by @msyyc. 6 recent updates; latest from @copilot-pull-request-reviewer: 🟢 Approval recommended The linter update has no active review issues blocking approval. No open issues 🎉 Review effort: Balanced
- **[NEW PR]** [#6466 [Swagger Linter Migration] Fix custom POST detection in `no-empty-post-response`](https://github.com/Azure/typespec-azure/pull/6466) (by @msyyc, updated 2026-12-22 · Labels: `lib:tcgc`, `lib:azure-resource-manager`, `eng`, `int:azure-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Opened this week by @msyyc. 5 recent updates; latest from @copilot-pull-request-reviewer: 🟡 Changes recommended The rule misses inherited ARM POST operations from non-provider namespaces and incorrectly diagnoses generic interface members when checking operation aliases. 2 open issues - Skip template members when checking inhe…
- **[NEW PR]** [#6486 [Swagger Linter Migration] Fix `operation-missing-api-version` for duplicate template-source warnings](https://github.com/Azure/typespec-azure/pull/6486) (by @msyyc, updated 2026-12-22 · Labels: `lib:azure-core`, `lib:tcgc`, `eng`, `int:azure-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Opened this week by @msyyc. 5 recent updates; latest from @pkg-pr-new: Open in StackBlitz @azure-tools/typespec-autorest [code] @azure-tools/typespec-azure-core [code] @azure-tools/typespec-azure-examples [code] @azure-tools/typespec-azure-resource-manager [code] @azure-tools/typespec-azure-rulesets [code] @azure-tools/typespec-client-generator-core [code] commit: 3d9ae7c
- **[NEW PR]** [#6483 [Swagger Linter Migration] Fix `no-query-in-post` for duplicate template-source warnings](https://github.com/Azure/typespec-azure/pull/6483) (by @msyyc, updated 2026-12-22 · Labels: `lib:tcgc`, `lib:azure-resource-manager`, `eng`, `int:azure-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Opened this week by @msyyc. 6 recent updates; latest from @copilot-pull-request-reviewer: 🟢 Approval recommended No active review issues require changes. No open issues 🎉 Review effort: Balanced
- **[NEW PR]** [#6484 [Swagger Linter Migration] Fix `use-model-request-body` for duplicate template-source warnings](https://github.com/Azure/typespec-azure/pull/6484) (by @msyyc, updated 2026-12-22 · Labels: `lib:tcgc`, `lib:azure-resource-manager`, `eng`, `int:azure-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Opened this week by @msyyc. 5 recent updates; latest from @pkg-pr-new: Open in StackBlitz @azure-tools/typespec-autorest [code] @azure-tools/typespec-azure-core [code] @azure-tools/typespec-azure-examples [code] @azure-tools/typespec-azure-resource-manager [code] @azure-tools/typespec-azure-rulesets [code] @azure-tools/typespec-client-generator-core [code] commit: 6d1dd37
- **[NEW PR]** [#6478 [Swagger Linter Migration] Fix inherited-operation diagnostics in `use-standard-error`](https://github.com/Azure/typespec-azure/pull/6478) (by @msyyc, updated 2026-12-22 · Labels: `lib:tcgc`, `lib:azure-resource-manager`, `eng`, `int:azure-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Opened this week by @msyyc. 5 recent updates; latest from @copilot-pull-request-reviewer: 🟢 Approval recommended No active review issues remain for the inherited-operation diagnostic targeting fix. No open issues 🎉 Review effort: Balanced
- **[NEW PR]** [#6487 [Swagger Linter Migration] Fix `scope-path-segment-casing` for non-exposed template-route warnings](https://github.com/Azure/typespec-azure/pull/6487) (by @msyyc, updated 2026-12-22 · Labels: `lib:tcgc`, `lib:azure-resource-manager`, `eng`, `int:azure-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Opened this week by @msyyc. 5 recent updates; latest from @pkg-pr-new: Open in StackBlitz @azure-tools/typespec-autorest [code] @azure-tools/typespec-azure-core [code] @azure-tools/typespec-azure-examples [code] @azure-tools/typespec-azure-resource-manager [code] @azure-tools/typespec-azure-rulesets [code] @azure-tools/typespec-client-generator-core [code] commit: 79f0139
- **[NEW PR]** [#6488 [Swagger Linter Migration] Fix `use-api-version` for missed inherited-endpoint validation](https://github.com/Azure/typespec-azure/pull/6488) (by @msyyc, updated 2026-12-22 · Labels: `lib:tcgc`, `lib:azure-resource-manager`, `eng`, `int:azure-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Opened this week by @msyyc. 5 recent updates; latest from @pkg-pr-new: Open in StackBlitz @azure-tools/typespec-autorest [code] @azure-tools/typespec-azure-core [code] @azure-tools/typespec-azure-examples [code] @azure-tools/typespec-azure-resource-manager [code] @azure-tools/typespec-azure-rulesets [code] @azure-tools/typespec-client-generator-core [code] commit: bbc1bf7
- **[NEW PR]** [#6485 [Swagger Linter Migration] Fix `lro-location-header` for duplicate template-source warnings](https://github.com/Azure/typespec-azure/pull/6485) (by @msyyc, updated 2026-12-22 · Labels: `lib:tcgc`, `lib:azure-resource-manager`, `eng`, `int:azure-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Opened this week by @msyyc. 5 recent updates; latest from @pkg-pr-new: Open in StackBlitz @azure-tools/typespec-autorest [code] @azure-tools/typespec-azure-core [code] @azure-tools/typespec-azure-examples [code] @azure-tools/typespec-azure-resource-manager [code] @azure-tools/typespec-azure-rulesets [code] @azure-tools/typespec-client-generator-core [code] commit: 903e34a
- **[NEW PR]** [#6489 [Swagger Linter Migration] Fix `no-response-body` for missed inherited-endpoint warnings](https://github.com/Azure/typespec-azure/pull/6489) (by @msyyc, updated 2026-12-22 · Labels: `lib:tcgc`, `lib:azure-resource-manager`, `eng`, `int:azure-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Opened this week by @msyyc. 5 recent updates; latest from @pkg-pr-new: Open in StackBlitz @azure-tools/typespec-autorest [code] @azure-tools/typespec-azure-core [code] @azure-tools/typespec-azure-examples [code] @azure-tools/typespec-azure-resource-manager [code] @azure-tools/typespec-azure-rulesets [code] @azure-tools/typespec-client-generator-core [code] commit: 4782bf3
- **[DRAFT]** [#6481 Migrate formatting from Prettier to oxfmt](https://github.com/Azure/typespec-azure/pull/6481) (by @timotheeguerin, updated 2026-12-21 · Labels: `lib:azure-core`, `lib:tcgc`, `lib:azure-resource-manager`, `emitter:autorest`, `eng`, `lib:azure-http-specs`, `int:azure-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Opened as draft this week by @timotheeguerin. 5 recent updates; latest from @pkg-pr-new: Open in StackBlitz @azure-tools/azure-http-specs [code] @azure-tools/typespec-autorest [code] @azure-tools/typespec-autorest-canonical [code] @azure-tools/typespec-azure-core [code] @azure-tools/typespec-azure-examples [code] @azure-tools/typespec-azure-portal-core [code] @azure-tools/typespec-azure-resource-manager […
- **[OPEN PR]** [#6070 [JS/TS] Consume TCGC LRO status metadata and operation ID](https://github.com/Azure/typespec-azure/pull/6070) (by @iscai-msft, updated 2026-12-24 · Assignee: @JialinHuang803 · Labels: `eng`, `lib:azure-http-specs`, `emitter:typescript`)
  - Active PR by @iscai-msft. Latest from @MaryGao: Submitted review (APPROVED)
  - Closes: [#6177](https://github.com/Azure/typespec-azure/issues/6177) (open)
- **[OPEN PR]** [#5822 [typespec-ts] remove `$DO_NOT_NORMALIZE$` for typespec-ts](https://github.com/Azure/typespec-azure/pull/5822) (by @kazrael2119, updated 2026-12-23 · Assignee: @MaryGao · Labels: `emitter:typescript`)
  - Active PR by @kazrael2119. 2 recent updates; latest from @MaryGao: @xirzec feel free to take a look again, Thanks!
  - Closes: [#5807](https://github.com/Azure/typespec-azure/issues/5807) (open)
- **[DRAFT]** [#6129 [typespec-ts] Preserve leading underscores in exact model names](https://github.com/Azure/typespec-azure/pull/6129) (by @kazrael2119, updated 2026-12-17 · Labels: `stale`, `emitter:typescript`)
  - Active draft PR by @kazrael2119. Latest from @microsoft-github-policy-service: Hi @@kazrael2119. Your PR has had no update for 14 days and it is marked as a stale PR. If it is not updated within 14 days, the PR will automatically be closed. The stale label is removed automatically when you update or comment on your PR, or when a maintainer reviews it. You can also remove the label manually.
  - Closes: [#6128](https://github.com/Azure/typespec-azure/issues/6128) (open)
- **[CLOSED]** [#6099 [JS/TS] Support TCGC serviceConfigurations and add Spector test](https://github.com/Azure/typespec-azure/pull/6099) (by @tadelesh, updated 2026-12-23 · Assignee: @MaryGao · Labels: `stale`, `emitter:typescript`)
  - Closed without merge by @tadelesh. Latest from @microsoft-github-policy-service: Hi @@tadelesh. Your PR has had no update for 14 days and it is marked as a stale PR. If it is not updated within 14 days, the PR will automatically be closed. The stale label is removed automatically when you update or comment on your PR, or when a maintainer reviews it. You can also remove the label manually.
  - Closes: [#6141](https://github.com/Azure/typespec-azure/issues/6141) (open)
