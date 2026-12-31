# Weekly Triage Report (2026-12-31)

Window: `2026-12-24` to `2026-12-31` · Summary mode: `deterministic-fallback`

## Executive Summary

- Azure/azure-sdk-for-js (Mgmt-EngSys, Mgmt): 15 active issues (3 new, 12 updated, 8 closed) across 2 epics.
- Azure/typespec-azure (emitter:typescript): 3 active issues (1 new, 1 closed) and 13 PRs (6 merged, 0 new, 7 open).
- Notable merged PRs: #6483 ([Swagger Linter Migration] Fix `no-query-in-post` for duplicate template-source warnings); #6485 ([Swagger Linter Migration] Fix `lro-location-header` for duplicate template-source warnings); #6484 ([Swagger Linter Migration] Fix `use-model-request-body` for duplicate template-source warnings).

## Azure/azure-sdk-for-js (`Mgmt-EngSys, Mgmt`)

### Epics

#### Epic: [#41193 [Epic] Any tooling issues found by triage agent](https://github.com/Azure/azure-sdk-for-js/issues/41193) `OPEN` (8/12 sub-issues completed)

- **[CLOSED]** [#41207 [Tooling] The reviewer identified a missing required element in the changelog: PR or issue links...](https://github.com/Azure/azure-sdk-for-js/issues/41207) (by @MaryGao, updated 2026-12-28 · Labels: `Mgmt`)
  - Closed this week (not_planned).
- **[CLOSED]** [#41204 [Tooling] Reviewer noted that the pnpm-lock.yaml file needs to be re-generated after merging the...](https://github.com/Azure/azure-sdk-for-js/issues/41204) (by @MaryGao, updated 2026-12-28 · Labels: `Mgmt`)
  - Closed this week (not_planned).
- **[CLOSED]** [#41203 [Review Agent - CCR] Review guidance should clarify that live samples in 'samples-dev' and 'samples/v1-beta'...](https://github.com/Azure/azure-sdk-for-js/issues/41203) (by @MaryGao, updated 2026-12-28 · Labels: `Mgmt`)
  - Closed this week (not_planned).
- **[CLOSED]** [#41202 [Tooling] The package.json publish whitelist omits CHANGELOG.md, meaning consumers will not see r...](https://github.com/Azure/azure-sdk-for-js/issues/41202) (by @MaryGao, updated 2026-12-28 · Labels: `Mgmt`)
  - Closed this week (not_planned). Latest from @JialinHuang803: This is by design and we didn't find any similar comments after that.
- **[CLOSED]** [#41200 [Tooling] MaryGao requested that the ignore link issue in 'eng/ignore-links.txt' be auto-resolved...](https://github.com/Azure/azure-sdk-for-js/issues/41200) (by @MaryGao, updated 2026-12-28 · Labels: `Mgmt`)
  - Closed this week (duplicate). Linked PR: #40569 (open). Latest from @JialinHuang803: This should have been resolved.
  - Linked PRs: [#40569](https://github.com/Azure/azure-sdk-for-js/pull/40569) (open)
- **[CLOSED]** [#41201 [Tooling] The reviewer points out that the CHANGELOG.md incorrectly documents the version update,...](https://github.com/Azure/azure-sdk-for-js/issues/41201) (by @MaryGao, updated 2026-12-28 · Labels: `Mgmt`)
  - Closed this week (not_planned). Linked PR: #40448 (open). Latest from @JialinHuang803: This is a one-time issue with no more cases after that.
  - Linked PRs: [#40448](https://github.com/Azure/azure-sdk-for-js/pull/40448) (open)
- **[UPDATED]** [#41195 [Changelog Tool] Evaluate major version bump and Breaking Changes entry for writable-to-readonly property changes](https://github.com/Azure/azure-sdk-for-js/issues/41195) (by @MaryGao, updated 2026-12-28 · Assignee: @skywing918, @JialinHuang803 · Labels: `Mgmt`, `needs-triage`)
  - Updated this week. Latest from @JialinHuang803: Why this property becomes readonly: https://github.com/Azure/azure-rest-api-specs/pull/47308 anonated @visibility(Lifecycle.Read) on provisioningState. We should fix the changelog tool to detect and record writable-to-readonly breakings.
- **[UPDATED]** [#41194 [Review Agent - CCR] Consume breaking-change approval status and only escalate unapproved breaking changes](https://github.com/Azure/azure-sdk-for-js/issues/41194) (by @MaryGao, updated 2026-12-25 · Assignee: @JialinHuang803 · Labels: `Mgmt`, `needs-triage`)
  - Updated this week. Latest from @JialinHuang803: Action item: Use single source of instructions for the mgmt-review workflow and CCR.
- **[UPDATED]** [#41196 [Review Agent - Agentic Workflow] Allow same preview api-version across beta releases (api-version-not-newer false positive)](https://github.com/Azure/azure-sdk-for-js/issues/41196) (by @MaryGao, updated 2026-12-24 · Assignee: @kazrael2119 · Labels: `Mgmt`, `needs-triage`)
  - Updated this week. Linked PR: #41199 (open). Latest from @kazrael2119: message for myself: When a new generation based on the same API version as the last stable release introduces breaking changes, need add a comment to review. This is not allowed, need update our aw.
  - Linked PRs: [#41199](https://github.com/Azure/azure-sdk-for-js/pull/41199) (open)

#### Epic: [#40248 Track end-to-end automation of the JavaScript SDK release workflow](https://github.com/Azure/azure-sdk-for-js/issues/40248) `OPEN` (5/13 sub-issues completed)

- **[NEW]** [#41243 [mgmt-review] Track unexpected workflow review comments](https://github.com/Azure/azure-sdk-for-js/issues/41243) (by @JialinHuang803, updated 2026-12-28 · Labels: `Mgmt-EngSys`, `needs-triage`)
  - New issue filed by @JialinHuang803. Latest from @github-actions: 🎯 Agentic Issue Triage Summary: The mgmt-review agent flagged NetworkManagementClientOptionalParams.apiVersion in @azure/arm-network as a new public client option. That member is already inherited from ClientOptions in @azure-rest/core-client , so the finding is a reviewer false positive in the agentic workflow, not…
- **[CLOSED]** [#40925 [JS mgmt] Avoid repeated ignore-links updates for new management SDKs](https://github.com/Azure/azure-sdk-for-js/issues/40925) (by @JialinHuang803, updated 2026-12-30 · Assignee: @JialinHuang803 · Labels: `Mgmt-EngSys`)
  - Closed this week (completed). Linked PRs: #40935 (merged), #6371 (merged). Latest from @kazrael2119: @JialinHuang803 , this issue has been fixed in emitter, I think we should update release tool to remove the step of adding readme links into ignore-links?
  - Linked PRs: [#40935](https://github.com/Azure/azure-sdk-for-js/pull/40935) (merged), [#6371](https://github.com/Azure/typespec-azure/pull/6371) (merged)

### Issues (No Epic)

- **[NEW]** [#41248 [Changelog Tool] Discuss whether changelog tool should report re-exported APIs](https://github.com/Azure/azure-sdk-for-js/issues/41248) (by @kazrael2119, updated 2026-12-28 · Labels: `Mgmt-EngSys`)
  - New issue filed by @kazrael2119. Background The changelog tool does not report newly re-exported APIs. For example, 41231 adds these exports: [code] Both appear in the API report, but neither appears in the changelog. Discussion Should newly re-exported public APIs be reported under Features Added ? If so, how…
- **[NEW]** [#41247 [Changelog Tool] Changelog tool should report changes between long-running and non-long-running operations](https://github.com/Azure/azure-sdk-for-js/issues/41247) (by @kazrael2119, updated 2026-12-28 · Labels: `Mgmt-EngSys`)
  - New issue filed by @kazrael2119. Background Modular libraries are not sensitive to transitions between LRO and non-LRO operations from a return-type compatibility perspective: PollerLike extends Promise , so existing await calls remain compatible. Problem The changelog tool does not report when an operation cha…
- **[CLOSED]** [#40959 [mgmt] Analyze if we still have un-deprecated track1 packages](https://github.com/Azure/azure-sdk-for-js/issues/40959) (by @kazrael2119, updated 2026-12-30 · Assignee: @kazrael2119, @Copilot · Labels: `Mgmt`)
  - Closed this week (completed). Linked PR: #40960 (closed).
  - Linked PRs: [#40960](https://github.com/Azure/azure-sdk-for-js/pull/40960) (closed)
- **[UPDATED]** [#41185 [JS mgmt] How to avoid reapprovals on pnpm-lock commits](https://github.com/Azure/azure-sdk-for-js/issues/41185) (by @JialinHuang803, updated 2026-12-30 · Assignee: @MaryGao · Labels: `Mgmt-EngSys`)
  - Updated this week. Latest from @jeremymeng: I am thinking about remove the code owner entry for pnpm-lock.yaml file. We need a pipeline to at least run pnpm install and maybe build one package on latest main + PR changes before removing it.

## Azure/typespec-azure (`emitter:typescript`)

### Issues (No Epic)

- **[NEW]** [#6541 [typespec-ts] Reject "." and ".." as path parameter values](https://github.com/Azure/typespec-azure/issues/6541) (by @g2vinay, updated 2026-12-30 · Labels: `bug`, `emitter:typescript`)
  - New issue filed by @g2vinay. Describe the bug Generated JavaScript clients accept . and .. as path parameter values, and the request can then go to a different resource than the one the caller named. - expandUrlTemplate encodes each value with encodeURIComponent , which leaves . and .. unchanged (urlTemplat…
- **[CLOSED]** [#6177 [typespec-ts] Consume TCGC LRO status metadata and operation ID](https://github.com/Azure/typespec-azure/issues/6177) (by @JialinHuang803, updated 2026-12-29 · Assignee: @JialinHuang803 · Labels: `emitter:typescript`)
  - Closed this week (completed). Linked PR: #6070 (merged).
  - Linked PRs: [#6070](https://github.com/Azure/typespec-azure/pull/6070) (merged)
- **[UPDATED]** [#5313 [typespec-ts] Spector Coverage Report](https://github.com/Azure/typespec-azure/issues/5313) (by @JialinHuang803, updated 2026-12-28 · Assignee: @JialinHuang803 · Labels: `emitter:typescript`)
  - Updated this week. Linked PRs: #6091 (merged), #6033 (closed), #5916 (merged).
  - Linked PRs: [#6091](https://github.com/Azure/typespec-azure/pull/6091) (merged), [#6033](https://github.com/Azure/typespec-azure/pull/6033) (closed), [#5916](https://github.com/Azure/typespec-azure/pull/5916) (merged), [#5833](https://github.com/Azure/typespec-azure/pull/5833) (merged), [#5571](https://github.com/Azure/typespec-azure/pull/5571) (merged), [#5411](https://github.com/Azure/typespec-azure/pull/5411) (merged), [#5343](https://github.com/Azure/typespec-azure/pull/5343) (merged)

### Pull Requests

- **[MERGED]** [#6483 [Swagger Linter Migration] Fix `no-query-in-post` for duplicate template-source warnings](https://github.com/Azure/typespec-azure/pull/6483) (by @msyyc, updated 2026-12-30 · Labels: `lib:azure-core`, `lib:tcgc`, `lib:azure-resource-manager`, `emitter:autorest`, `eng`, `int:azure-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Merged this week by @msyyc. Latest from @markcowl: Submitted review (APPROVED)
- **[MERGED]** [#6485 [Swagger Linter Migration] Fix `lro-location-header` for duplicate template-source warnings](https://github.com/Azure/typespec-azure/pull/6485) (by @msyyc, updated 2026-12-29 · Labels: `lib:azure-core`, `lib:tcgc`, `lib:azure-resource-manager`, `emitter:autorest`, `eng`, `int:azure-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Merged this week by @msyyc. Latest from @markcowl: Submitted review (APPROVED)
- **[MERGED]** [#6484 [Swagger Linter Migration] Fix `use-model-request-body` for duplicate template-source warnings](https://github.com/Azure/typespec-azure/pull/6484) (by @msyyc, updated 2026-12-29 · Labels: `lib:azure-core`, `lib:tcgc`, `lib:azure-resource-manager`, `emitter:autorest`, `eng`, `int:azure-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Merged this week by @msyyc. Latest from @markcowl: Submitted review (APPROVED)
- **[MERGED]** [#6487 [Swagger Linter Migration] Fix `scope-path-segment-casing` for non-exposed template-route warnings](https://github.com/Azure/typespec-azure/pull/6487) (by @msyyc, updated 2026-12-29 · Labels: `lib:azure-core`, `lib:tcgc`, `lib:azure-resource-manager`, `emitter:autorest`, `eng`, `int:azure-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Merged this week by @msyyc. Latest from @markcowl: Submitted review (APPROVED)
- **[MERGED]** [#6486 [Swagger Linter Migration] Fix `operation-missing-api-version` for duplicate template-source warnings](https://github.com/Azure/typespec-azure/pull/6486) (by @msyyc, updated 2026-12-29 · Labels: `lib:azure-core`, `lib:tcgc`, `lib:azure-resource-manager`, `emitter:autorest`, `eng`, `int:azure-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Merged this week by @msyyc. Latest from @markcowl: Submitted review (APPROVED)
- **[MERGED]** [#6070 [JS/TS] Consume TCGC LRO status metadata and operation ID](https://github.com/Azure/typespec-azure/pull/6070) (by @iscai-msft, updated 2026-12-29 · Assignee: @JialinHuang803 · Labels: `eng`, `lib:azure-http-specs`, `emitter:typescript`)
  - Merged this week by @iscai-msft.
  - Closes: [#6177](https://github.com/Azure/typespec-azure/issues/6177) (closed)
- **[OPEN PR]** [#6478 [Swagger Linter Migration] Fix inherited-operation diagnostics in `use-standard-error`](https://github.com/Azure/typespec-azure/pull/6478) (by @msyyc, updated 2026-12-30 · Labels: `lib:azure-core`, `lib:tcgc`, `lib:azure-resource-manager`, `emitter:autorest`, `eng`, `int:azure-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Active PR by @msyyc. Latest from @markcowl: Minor documentation changes
- **[OPEN PR]** [#6482 [Swagger Linter Migration] Fix `no-query-in-point-op` for duplicate template-source warnings](https://github.com/Azure/typespec-azure/pull/6482) (by @msyyc, updated 2026-12-30 · Labels: `lib:azure-core`, `lib:tcgc`, `lib:azure-resource-manager`, `emitter:autorest`, `eng`, `int:azure-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Active PR by @msyyc. Latest from @markcowl: Target the main branch
- **[OPEN PR]** [#6466 [Swagger Linter Migration] Fix custom POST detection in `no-empty-post-response`](https://github.com/Azure/typespec-azure/pull/6466) (by @msyyc, updated 2026-12-30 · Labels: `lib:azure-core`, `lib:tcgc`, `lib:azure-resource-manager`, `emitter:autorest`, `eng`, `int:azure-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Active PR by @msyyc. Latest from @markcowl: Needs a documentation update, otherwise, lgtm
- **[OPEN PR]** [#5822 [typespec-ts] remove `$DO_NOT_NORMALIZE$` for typespec-ts](https://github.com/Azure/typespec-azure/pull/5822) (by @kazrael2119, updated 2026-12-30 · Assignee: @MaryGao · Labels: `emitter:typescript`)
  - Active PR by @kazrael2119.
  - Closes: [#5807](https://github.com/Azure/typespec-azure/issues/5807) (open)
- **[OPEN PR]** [#6489 [Swagger Linter Migration] Fix `no-response-body` for missed inherited-endpoint warnings](https://github.com/Azure/typespec-azure/pull/6489) (by @msyyc, updated 2026-12-29 · Labels: `lib:azure-core`, `lib:tcgc`, `lib:azure-resource-manager`, `emitter:autorest`, `eng`, `int:azure-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Active PR by @msyyc. Latest from @markcowl: Submitted review (APPROVED)
- **[OPEN PR]** [#6488 [Swagger Linter Migration] Fix `use-api-version` for missed inherited-endpoint validation](https://github.com/Azure/typespec-azure/pull/6488) (by @msyyc, updated 2026-12-29 · Labels: `lib:azure-core`, `lib:tcgc`, `lib:azure-resource-manager`, `emitter:autorest`, `eng`, `int:azure-specs`, `meta:website`, `emitter:python`, `emitter:typescript`, `emitter:java`, `emitter:go`, `linter`)
  - Active PR by @msyyc. Latest from @markcowl: Submitted review (APPROVED)
- **[DRAFT]** [#6499 [typespec-ts] Support TCGC serviceConfigurations and serviceConfigurations.audience](https://github.com/Azure/typespec-azure/pull/6499) (by @MaryGao, updated 2026-12-24 · Labels: `emitter:typescript`)
  - Active draft PR by @MaryGao.
  - Closes: [#6141](https://github.com/Azure/typespec-azure/issues/6141) (open)
