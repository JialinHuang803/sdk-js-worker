import { describe, expect, it, vi } from "vitest";
import {
  buildRepoSection,
  isWithinWindow,
} from "../scripts/triage-collector.ts";
import {
  buildDeterministicSummaries,
  summarizeTriageReport,
} from "../scripts/triage-summarizer.ts";
import {
  renderHtmlReport,
  renderMarkdownReport,
  upsertManifest,
} from "../scripts/triage-render.ts";
import type { TriageItem, WeeklyTriageReport } from "../scripts/triage-types.ts";

function makeItem(overrides: Partial<TriageItem> = {}): TriageItem {
  return {
    repo: "Azure/azure-sdk-for-js",
    repoKey: "sdk",
    kind: "issue",
    number: 100,
    title: "Sample issue",
    url: "https://github.com/Azure/azure-sdk-for-js/issues/100",
    state: "OPEN",
    author: "alice",
    assignees: [],
    labels: ["Mgmt"],
    createdAt: "2026-12-01T00:00:00Z",
    updatedAt: "2026-12-02T00:00:00Z",
    closedAt: null,
    mergedAt: null,
    isNew: true,
    isEpic: false,
    parentEpic: null,
    subIssuesTotal: 0,
    subIssuesCompleted: 0,
    linkedPrs: [],
    closingIssues: [],
    recentComments: [],
    bodyExcerpt: "Details about the issue.",
    ...overrides,
  };
}

describe("weekly triage collector", () => {
  it("filters out stale items outside the 7-day window", () => {
    const windowStartMs = Date.parse("2026-11-26T00:00:00Z");
    expect(
      isWithinWindow(
        {
          createdAt: "2025-01-01T00:00:00Z",
          updatedAt: "2025-06-15T00:00:00Z",
          closedAt: null,
          mergedAt: null,
        },
        windowStartMs,
      ),
    ).toBe(false);

    expect(
      isWithinWindow(
        {
          createdAt: "2025-01-01T00:00:00Z",
          updatedAt: "2026-11-27T10:00:00Z",
          closedAt: null,
          mergedAt: null,
        },
        windowStartMs,
      ),
    ).toBe(true);
  });

  it("groups related issues under their parent epic and separates standalone issues", () => {
    const epicRef = {
      number: 500,
      title: "[epic] Automate JS release",
      url: "https://github.com/Azure/azure-sdk-for-js/issues/500",
      state: "OPEN",
      subIssuesTotal: 4,
      subIssuesCompleted: 2,
    };
    const childA = makeItem({ number: 501, title: "Child A", parentEpic: epicRef });
    const childB = makeItem({ number: 502, title: "Child B", parentEpic: epicRef, isNew: false });
    const standalone = makeItem({ number: 600, title: "Standalone issue" });

    const section = buildRepoSection(
      "Azure/azure-sdk-for-js",
      "sdk",
      "Mgmt-EngSys, Mgmt",
      [childA, childB, standalone],
      [],
    );

    expect(section.epicGroups).toHaveLength(1);
    expect(section.epicGroups[0].epic.number).toBe(500);
    expect(section.epicGroups[0].items.map((i) => i.number)).toEqual([501, 502]);
    expect(section.standaloneIssues.map((i) => i.number)).toEqual([600]);
    expect(section.stats.activeEpics).toBe(1);
    expect(section.stats.totalIssues).toBe(3);
  });
});

describe("weekly triage summarizer", () => {
  it("uses GitHub Models JSON output when available", async () => {
    const section = buildRepoSection(
      "Azure/azure-sdk-for-js",
      "sdk",
      "Mgmt-EngSys, Mgmt",
      [makeItem({ number: 42, title: "Improve changelog" })],
      [],
    );
    const mockFetch = vi.fn(async () =>
      new Response(
        JSON.stringify({
          choices: [
            {
              message: {
                content: JSON.stringify({
                  executiveSummary: ["Changelog automation moved forward."],
                  itemSummaries: {
                    "Azure/azure-sdk-for-js#42": "Added API version tracking to changelog.",
                  },
                }),
              },
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    ) as unknown as typeof fetch;

    const result = await summarizeTriageReport([section], {
      token: "test-token",
      fetchImpl: mockFetch,
    });

    expect(result.aiMode).toBe("github-models");
    expect(result.executiveSummary).toEqual(["Changelog automation moved forward."]);
    expect(result.itemSummaries["Azure/azure-sdk-for-js#42"]).toBe(
      "Added API version tracking to changelog.",
    );
  });

  it("falls back deterministically when GitHub Models returns an error", async () => {
    const section = buildRepoSection(
      "Azure/azure-sdk-for-js",
      "sdk",
      "Mgmt-EngSys, Mgmt",
      [
        makeItem({
          number: 99,
          title: "Track1 deprecation",
          linkedPrs: [
            {
              number: 101,
              title: "Audit PR",
              url: "https://github.com/Azure/azure-sdk-for-js/pull/101",
              state: "OPEN",
              mergedAt: null,
            },
          ],
        }),
      ],
      [],
    );
    const mockFetch = vi.fn(async () => new Response("rate limited", { status: 429 })) as unknown as typeof fetch;

    const result = await summarizeTriageReport([section], {
      token: "test-token",
      fetchImpl: mockFetch,
    });

    expect(result.aiMode).toBe("deterministic-fallback");
    expect(result.aiNote).toContain("HTTP 429");
    expect(result.itemSummaries["Azure/azure-sdk-for-js#99"]).toContain("#101");
  });
});

describe("weekly triage renderer", () => {
  it("escapes untrusted HTML content and renders links, epics, and archive entries", () => {
    const epicRef = {
      number: 700,
      title: "Epic <script>alert(1)</script>",
      url: "https://github.com/Azure/typespec-azure/issues/700",
      state: "OPEN",
    };
    const issue = makeItem({
      repo: "Azure/typespec-azure",
      repoKey: "typespec",
      number: 701,
      title: "Fix <img src=x onerror=alert(1)>",
      url: "https://github.com/Azure/typespec-azure/issues/701",
      parentEpic: epicRef,
    });
    const section = buildRepoSection(
      "Azure/typespec-azure",
      "typespec",
      "emitter:typescript",
      [issue],
      [],
    );
    const report: WeeklyTriageReport = {
      reportDate: "2026-12-03",
      generatedAt: "2026-12-03T01:00:00Z",
      windowStart: "2026-11-26T01:00:00Z",
      windowEnd: "2026-12-03T01:00:00Z",
      sections: [section],
      summaries: buildDeterministicSummaries([section]),
    };

    const manifest = upsertManifest([], report);
    const html = renderHtmlReport(report, manifest, { isArchiveView: false });
    const md = renderMarkdownReport(report);

    expect(html).not.toContain("<script>alert(1)</script>");
    expect(html).not.toContain("<img src=x onerror=alert(1)>");
    expect(html).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
    expect(html).toContain("https://github.com/Azure/typespec-azure/issues/701");
    expect(html).toContain("./2026-12-03/");
    expect(md).toContain("https://github.com/Azure/typespec-azure/issues/700");
    expect(md).toContain("https://github.com/Azure/typespec-azure/issues/701");
  });
});
