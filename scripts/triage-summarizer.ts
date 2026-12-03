import {
  itemKey,
  type RepoReportSection,
  type TriageItem,
  type TriageSummaries,
} from "./triage-types.ts";

const GITHUB_MODELS_URL = "https://models.github.ai/inference/chat/completions";
const DEFAULT_MODEL = "openai/gpt-4.1-mini";

export interface SummarizeOptions {
  token?: string;
  model?: string;
  disableAi?: boolean;
  fetchImpl?: typeof fetch;
}

function collectAllItems(sections: RepoReportSection[]): TriageItem[] {
  const seen = new Map<string, TriageItem>();
  for (const section of sections) {
    for (const group of section.epicGroups) {
      if (group.epicItem) seen.set(itemKey(group.epicItem), group.epicItem);
      for (const item of group.items) seen.set(itemKey(item), item);
    }
    for (const item of section.standaloneIssues) seen.set(itemKey(item), item);
    for (const pr of section.pullRequests) seen.set(itemKey(pr), pr);
  }
  return [...seen.values()];
}

const BOT_AUTHORS = new Set([
  "github-actions",
  "azure-sdk-automation",
  "microsoft-github-policy-service",
  "dependabot",
  "codecov",
]);

function isBotAuthor(author: string): boolean {
  return BOT_AUTHORS.has(author.toLowerCase()) || author.endsWith("[bot]");
}

export function deterministicItemSummary(item: TriageItem): string {
  const parts: string[] = [];

  if (item.kind === "pr") {
    if (item.state === "MERGED") {
      parts.push(`Merged this week by @${item.author}.`);
    } else if (item.state === "CLOSED") {
      parts.push(`Closed without merge by @${item.author}.`);
    } else if (item.isNew) {
      parts.push(`Opened${item.isDraft ? " as draft" : ""} this week by @${item.author}.`);
    } else {
      parts.push(`Active${item.isDraft ? " draft" : ""} PR by @${item.author}.`);
    }
  } else {
    if (item.isNew && item.state === "CLOSED") {
      parts.push(`Opened and closed this week by @${item.author}.`);
    } else if (item.isNew) {
      parts.push(`New issue filed by @${item.author}.`);
    } else if (item.state === "CLOSED") {
      parts.push(`Closed this week${item.stateReason ? ` (${item.stateReason.toLowerCase()})` : ""}.`);
    } else {
      parts.push("Updated this week.");
    }
  }

  if (item.linkedPrs.length > 0) {
    const prList = item.linkedPrs
      .slice(0, 3)
      .map((pr) => `#${pr.number} (${pr.state.toLowerCase()})`)
      .join(", ");
    parts.push(`Linked PR${item.linkedPrs.length > 1 ? "s" : ""}: ${prList}.`);
  }

  if (item.recentComments.length > 0) {
    const humanComments = item.recentComments.filter((c) => !isBotAuthor(c.author));
    const latest =
      humanComments.length > 0
        ? humanComments[humanComments.length - 1]
        : item.recentComments[item.recentComments.length - 1];
    const commentCount = item.recentComments.length;
    const prefix =
      commentCount > 1
        ? `${commentCount} recent updates; latest from @${latest.author}: `
        : `Latest from @${latest.author}: `;
    parts.push(`${prefix}${latest.body}`);
  } else if (item.isNew && item.bodyExcerpt) {
    parts.push(item.bodyExcerpt);
  }

  return parts.join(" ");
}

export function buildDeterministicSummaries(
  sections: RepoReportSection[],
  aiNote?: string,
): TriageSummaries {
  const items = collectAllItems(sections);
  const itemSummaries: Record<string, string> = {};
  for (const item of items) {
    itemSummaries[itemKey(item)] = deterministicItemSummary(item);
  }

  const executiveSummary: string[] = [];
  for (const section of sections) {
    const s = section.stats;
    if (section.repoKey === "sdk") {
      executiveSummary.push(
        `${section.repo} (${section.labelFilter}): ${s.totalIssues} active issue${s.totalIssues === 1 ? "" : "s"} (${s.newIssues} new, ${s.updatedIssues} updated, ${s.closedIssues} closed)${s.activeEpics > 0 ? ` across ${s.activeEpics} epic${s.activeEpics === 1 ? "" : "s"}` : ""}.`,
      );
    } else {
      executiveSummary.push(
        `${section.repo} (${section.labelFilter}): ${s.totalIssues} active issue${s.totalIssues === 1 ? "" : "s"} (${s.newIssues} new, ${s.closedIssues} closed) and ${s.totalPrs} PR${s.totalPrs === 1 ? "" : "s"} (${s.mergedPrs} merged, ${s.newPrs} new, ${s.openPrs} open).`,
      );
    }
  }

  const mergedPrs = sections
    .flatMap((s) => s.pullRequests)
    .filter((p) => p.state === "MERGED")
    .slice(0, 3);
  if (mergedPrs.length > 0) {
    executiveSummary.push(
      `Notable merged PRs: ${mergedPrs.map((p) => `#${p.number} (${p.title})`).join("; ")}.`,
    );
  }

  return {
    executiveSummary,
    itemSummaries,
    aiMode: "deterministic-fallback",
    aiModel: null,
    aiNote,
  };
}

function buildAiPayload(sections: RepoReportSection[]) {
  const items = collectAllItems(sections).map((item) => ({
    key: itemKey(item),
    kind: item.kind,
    title: item.title,
    state: item.state,
    isDraft: item.isDraft ?? false,
    isNew: item.isNew,
    author: item.author,
    labels: item.labels.slice(0, 6),
    epic: item.parentEpic ? `#${item.parentEpic.number} ${item.parentEpic.title}` : null,
    linkedPrs: item.linkedPrs.slice(0, 4).map((p) => `#${p.number} (${p.state}): ${p.title}`),
    recentComments: item.recentComments.slice(-4).map((c) => ({
      author: c.author,
      kind: c.kind ?? "comment",
      reviewState: c.reviewState,
      body: c.body.slice(0, 220),
    })),
    bodyExcerpt: item.isNew ? item.bodyExcerpt.slice(0, 220) : "",
  }));
  return { items };
}

export async function summarizeTriageReport(
  sections: RepoReportSection[],
  options: SummarizeOptions = {},
): Promise<TriageSummaries> {
  const items = collectAllItems(sections);
  if (items.length === 0) {
    return buildDeterministicSummaries(sections, "No active items in the 7-day window.");
  }

  const disableAi =
    options.disableAi ??
    (process.env.TRIAGE_DISABLE_AI === "1" || process.env.TRIAGE_DISABLE_AI === "true");
  const token = options.token ?? process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN;
  const model = options.model ?? process.env.TRIAGE_AI_MODEL ?? DEFAULT_MODEL;
  const fetchImpl = options.fetchImpl ?? fetch;

  if (disableAi || !token) {
    return buildDeterministicSummaries(
      sections,
      disableAi ? "AI summarization disabled via configuration." : "No GitHub token available for GitHub Models.",
    );
  }

  const systemPrompt = [
    "You are an engineering triage assistant summarizing weekly GitHub activity for Azure SDK JS and TypeSpec TypeScript emitter teams.",
    "Return ONLY valid JSON with this exact shape:",
    '{ "executiveSummary": ["bullet 1", "bullet 2", ...], "itemSummaries": { "owner/repo#123": "1-2 sentence progress summary" } }',
    "Rules:",
    "- executiveSummary: 3 to 5 concise, high-signal bullets covering key themes, newly landed PRs/fixes, new issues, and blockers.",
    "- itemSummaries: provide a crisp 1-2 sentence summary for EVERY item key in the input. Focus on what changed this week (comment progress, linked PR status, review decisions, or what a new issue asks for). Do not invent facts or issue numbers.",
  ].join("\n");

  const payload = buildAiPayload(sections);

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 45_000);
    const response = await fetchImpl(GITHUB_MODELS_URL, {
      method: "POST",
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: JSON.stringify(payload) },
        ],
      }),
    }).finally(() => clearTimeout(timer));

    if (!response.ok) {
      const text = await response.text().catch(() => "");
      return buildDeterministicSummaries(
        sections,
        `GitHub Models unavailable (HTTP ${response.status})${text ? `: ${text.slice(0, 120)}` : ""}; used deterministic fallback.`,
      );
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string | null } }>;
    };
    const rawContent = data.choices?.[0]?.message?.content;
    if (!rawContent) {
      return buildDeterministicSummaries(
        sections,
        "GitHub Models returned empty content; used deterministic fallback.",
      );
    }

    const parsed = JSON.parse(rawContent) as {
      executiveSummary?: unknown;
      itemSummaries?: unknown;
    };

    const exec = Array.isArray(parsed.executiveSummary)
      ? parsed.executiveSummary.filter((x): x is string => typeof x === "string" && x.trim().length > 0)
      : [];
    const rawMap =
      parsed.itemSummaries && typeof parsed.itemSummaries === "object"
        ? (parsed.itemSummaries as Record<string, unknown>)
        : {};

    const fallback = buildDeterministicSummaries(sections);
    const mergedItemSummaries: Record<string, string> = {};
    for (const item of items) {
      const key = itemKey(item);
      const aiText = rawMap[key];
      mergedItemSummaries[key] =
        typeof aiText === "string" && aiText.trim().length > 0
          ? aiText.trim()
          : fallback.itemSummaries[key];
    }

    return {
      executiveSummary: exec.length > 0 ? exec : fallback.executiveSummary,
      itemSummaries: mergedItemSummaries,
      aiMode: "github-models",
      aiModel: model,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return buildDeterministicSummaries(
      sections,
      `GitHub Models call failed (${message.slice(0, 120)}); used deterministic fallback.`,
    );
  }
}
