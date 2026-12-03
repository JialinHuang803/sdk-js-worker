import type {
  EpicGroup,
  EpicRef,
  LinkedPr,
  RecentComment,
  RepoKey,
  RepoReportSection,
  TriageItem,
} from "./triage-types.ts";

const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql";
const MAX_PAGES = 4;
const PAGE_SIZE = 50;

export interface CollectTriageOptions {
  token?: string;
  fetchImpl?: typeof fetch;
  now?: Date;
  windowDays?: number;
}

interface GraphQlResponse<T> {
  data?: T;
  errors?: Array<{ message: string }>;
}

interface RawEpicNode {
  number: number;
  title: string;
  url: string;
  state: string;
  subIssuesSummary?: { total: number; completed: number } | null;
}

interface RawCommentNode {
  author?: { login: string } | null;
  createdAt: string;
  body: string;
  url: string;
}

interface RawReviewNode {
  author?: { login: string } | null;
  submittedAt: string | null;
  state: string;
  body: string;
  url: string;
}

interface RawPrRef {
  __typename?: string;
  number: number;
  title: string;
  url: string;
  state: "OPEN" | "CLOSED" | "MERGED";
  mergedAt: string | null;
}

interface RawIssueNode {
  __typename: "Issue";
  number: number;
  title: string;
  url: string;
  state: "OPEN" | "CLOSED";
  stateReason?: string | null;
  body?: string | null;
  createdAt: string;
  updatedAt: string;
  closedAt: string | null;
  author?: { login: string } | null;
  assignees?: { nodes: Array<{ login: string }> };
  labels?: { nodes: Array<{ name: string }> };
  parent?: RawEpicNode | null;
  subIssuesSummary?: { total: number; completed: number } | null;
  comments?: { nodes: RawCommentNode[] };
  closedByPullRequestsReferences?: { nodes: RawPrRef[] };
  timelineItems?: {
    nodes: Array<{
      __typename: string;
      source?: RawPrRef | null;
      subject?: RawPrRef | null;
    }>;
  };
}

interface RawPullRequestNode {
  __typename: "PullRequest";
  number: number;
  title: string;
  url: string;
  state: "OPEN" | "CLOSED" | "MERGED";
  isDraft: boolean;
  body?: string | null;
  createdAt: string;
  updatedAt: string;
  closedAt: string | null;
  mergedAt: string | null;
  author?: { login: string } | null;
  assignees?: { nodes: Array<{ login: string }> };
  labels?: { nodes: Array<{ name: string }> };
  comments?: { nodes: RawCommentNode[] };
  latestReviews?: { nodes: RawReviewNode[] };
  closingIssuesReferences?: {
    nodes: Array<{
      number: number;
      title: string;
      url: string;
      state: string;
      parent?: RawEpicNode | null;
    }>;
  };
}

interface SearchPageData {
  search: {
    issueCount: number;
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
    nodes: Array<RawIssueNode | RawPullRequestNode | Record<string, never>>;
  };
}

const SEARCH_ISSUES_QUERY = `
query SearchTriageIssues($q: String!, $after: String) {
  search(query: $q, type: ISSUE, first: ${PAGE_SIZE}, after: $after) {
    issueCount
    pageInfo { hasNextPage endCursor }
    nodes {
      __typename
      ... on Issue {
        number
        title
        url
        state
        stateReason
        body
        createdAt
        updatedAt
        closedAt
        author { login }
        assignees(first: 5) { nodes { login } }
        labels(first: 15) { nodes { name } }
        parent {
          number
          title
          url
          state
          subIssuesSummary { total completed }
        }
        subIssuesSummary { total completed }
        comments(last: 15) {
          nodes {
            author { login }
            createdAt
            body
            url
          }
        }
        closedByPullRequestsReferences(first: 10) {
          nodes {
            number
            title
            url
            state
            mergedAt
          }
        }
        timelineItems(itemTypes: [CONNECTED_EVENT, CROSS_REFERENCED_EVENT], last: 15) {
          nodes {
            __typename
            ... on ConnectedEvent {
              subject {
                __typename
                ... on PullRequest { number title url state mergedAt }
              }
            }
            ... on CrossReferencedEvent {
              source {
                __typename
                ... on PullRequest { number title url state mergedAt }
              }
            }
          }
        }
      }
    }
  }
}
`;

const SEARCH_PRS_QUERY = `
query SearchTriagePrs($q: String!, $after: String) {
  search(query: $q, type: ISSUE, first: ${PAGE_SIZE}, after: $after) {
    issueCount
    pageInfo { hasNextPage endCursor }
    nodes {
      __typename
      ... on PullRequest {
        number
        title
        url
        state
        isDraft
        body
        createdAt
        updatedAt
        closedAt
        mergedAt
        author { login }
        assignees(first: 5) { nodes { login } }
        labels(first: 15) { nodes { name } }
        comments(last: 15) {
          nodes {
            author { login }
            createdAt
            body
            url
          }
        }
        latestReviews(last: 5) {
          nodes {
            author { login }
            submittedAt
            state
            body
            url
          }
        }
        closingIssuesReferences(first: 10) {
          nodes {
            number
            title
            url
            state
            parent {
              number
              title
              url
              state
              subIssuesSummary { total completed }
            }
          }
        }
      }
    }
  }
}
`;

export function cleanExcerpt(text: string | null | undefined, maxLen = 280): string {
  if (!text) return "";
  const cleaned = text
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/```[\s\S]*?```/g, " [code] ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (cleaned.length <= maxLen) return cleaned;
  return `${cleaned.slice(0, maxLen - 1).trimEnd()}…`;
}

export function isWithinWindow(
  item: {
    createdAt: string;
    updatedAt: string;
    closedAt: string | null;
    mergedAt: string | null;
  },
  windowStartMs: number,
): boolean {
  const timestamps = [item.createdAt, item.updatedAt, item.closedAt, item.mergedAt]
    .filter((ts): ts is string => Boolean(ts))
    .map((ts) => Date.parse(ts))
    .filter((ms) => !Number.isNaN(ms));
  return timestamps.some((ms) => ms >= windowStartMs);
}

function toEpicRef(node: RawEpicNode | null | undefined): EpicRef | null {
  if (!node) return null;
  return {
    number: node.number,
    title: node.title,
    url: node.url,
    state: node.state,
    subIssuesTotal: node.subIssuesSummary?.total,
    subIssuesCompleted: node.subIssuesSummary?.completed,
  };
}

export function extractLinkedPrs(node: RawIssueNode): LinkedPr[] {
  const byUrl = new Map<string, LinkedPr>();
  const add = (pr: RawPrRef | null | undefined) => {
    if (!pr || typeof pr.number !== "number" || !pr.url) return;
    if (pr.__typename && pr.__typename !== "PullRequest") return;
    if (!byUrl.has(pr.url)) {
      byUrl.set(pr.url, {
        number: pr.number,
        title: pr.title,
        url: pr.url,
        state: pr.state,
        mergedAt: pr.mergedAt,
      });
    }
  };
  for (const pr of node.closedByPullRequestsReferences?.nodes ?? []) add(pr);
  for (const ev of node.timelineItems?.nodes ?? []) {
    if (ev.__typename === "ConnectedEvent") add(ev.subject);
    else if (ev.__typename === "CrossReferencedEvent") add(ev.source);
  }
  return [...byUrl.values()].sort((a, b) => b.number - a.number);
}

function extractRecentComments(
  comments: RawCommentNode[] | undefined,
  reviews: RawReviewNode[] | undefined,
  windowStartMs: number,
): RecentComment[] {
  const out: RecentComment[] = [];
  for (const c of comments ?? []) {
    const ms = Date.parse(c.createdAt);
    if (Number.isNaN(ms) || ms < windowStartMs) continue;
    const excerpt = cleanExcerpt(c.body, 320);
    if (!excerpt) continue;
    out.push({
      author: c.author?.login ?? "unknown",
      createdAt: c.createdAt,
      body: excerpt,
      url: c.url,
      kind: "comment",
    });
  }
  for (const r of reviews ?? []) {
    if (!r.submittedAt) continue;
    const ms = Date.parse(r.submittedAt);
    if (Number.isNaN(ms) || ms < windowStartMs) continue;
    const excerpt = cleanExcerpt(r.body, 240);
    out.push({
      author: r.author?.login ?? "unknown",
      createdAt: r.submittedAt,
      body: excerpt || `Submitted review (${r.state})`,
      url: r.url,
      kind: "review",
      reviewState: r.state,
    });
  }
  return out.sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt));
}

async function runGraphQlSearch(
  queryDoc: string,
  searchQuery: string,
  token: string,
  fetchImpl: typeof fetch,
): Promise<Array<RawIssueNode | RawPullRequestNode>> {
  const results: Array<RawIssueNode | RawPullRequestNode> = [];
  let after: string | null = null;
  for (let page = 0; page < MAX_PAGES; page += 1) {
    const response = await fetchImpl(GITHUB_GRAPHQL_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "sdk-js-worker-weekly-triage",
        "GraphQL-Features": "sub_issues",
      },
      body: JSON.stringify({
        query: queryDoc,
        variables: { q: searchQuery, after },
      }),
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`GitHub GraphQL error ${response.status}: ${text.slice(0, 300)}`);
    }
    const payload = (await response.json()) as GraphQlResponse<SearchPageData>;
    if (payload.errors?.length) {
      throw new Error(
        `GitHub GraphQL returned errors: ${payload.errors.map((e) => e.message).join("; ")}`,
      );
    }
    const search = payload.data?.search;
    if (!search) break;
    for (const node of search.nodes) {
      if (node && "__typename" in node && (node.__typename === "Issue" || node.__typename === "PullRequest")) {
        results.push(node);
      }
    }
    if (!search.pageInfo.hasNextPage || !search.pageInfo.endCursor) break;
    after = search.pageInfo.endCursor;
  }
  return results;
}

function normalizeIssue(
  node: RawIssueNode,
  repo: string,
  repoKey: RepoKey,
  windowStartMs: number,
): TriageItem {
  const labels = (node.labels?.nodes ?? []).map((l) => l.name);
  const subTotal = node.subIssuesSummary?.total ?? 0;
  const subCompleted = node.subIssuesSummary?.completed ?? 0;
  const hasEpicLabel = labels.some((l) => /\bepic\b/i.test(l)) || /^\[epic\]/i.test(node.title.trim());
  return {
    repo,
    repoKey,
    kind: "issue",
    number: node.number,
    title: node.title,
    url: node.url,
    state: node.state,
    stateReason: node.stateReason ?? null,
    author: node.author?.login ?? "unknown",
    assignees: (node.assignees?.nodes ?? []).map((a) => a.login),
    labels,
    createdAt: node.createdAt,
    updatedAt: node.updatedAt,
    closedAt: node.closedAt,
    mergedAt: null,
    isNew: Date.parse(node.createdAt) >= windowStartMs,
    isEpic: subTotal > 0 || hasEpicLabel,
    parentEpic: toEpicRef(node.parent),
    subIssuesTotal: subTotal,
    subIssuesCompleted: subCompleted,
    linkedPrs: extractLinkedPrs(node),
    closingIssues: [],
    recentComments: extractRecentComments(node.comments?.nodes, undefined, windowStartMs),
    bodyExcerpt: cleanExcerpt(node.body, 280),
  };
}

function normalizePr(
  node: RawPullRequestNode,
  repo: string,
  repoKey: RepoKey,
  windowStartMs: number,
): TriageItem {
  const labels = (node.labels?.nodes ?? []).map((l) => l.name);
  return {
    repo,
    repoKey,
    kind: "pr",
    number: node.number,
    title: node.title,
    url: node.url,
    state: node.state,
    isDraft: node.isDraft,
    author: node.author?.login ?? "unknown",
    assignees: (node.assignees?.nodes ?? []).map((a) => a.login),
    labels,
    createdAt: node.createdAt,
    updatedAt: node.updatedAt,
    closedAt: node.closedAt,
    mergedAt: node.mergedAt,
    isNew: Date.parse(node.createdAt) >= windowStartMs,
    isEpic: false,
    parentEpic: null,
    subIssuesTotal: 0,
    subIssuesCompleted: 0,
    linkedPrs: [],
    closingIssues: (node.closingIssuesReferences?.nodes ?? []).map((ci) => ({
      number: ci.number,
      title: ci.title,
      url: ci.url,
      state: ci.state,
      parentEpic: toEpicRef(ci.parent),
    })),
    recentComments: extractRecentComments(
      node.comments?.nodes,
      node.latestReviews?.nodes,
      windowStartMs,
    ),
    bodyExcerpt: cleanExcerpt(node.body, 280),
  };
}

export function buildRepoSection(
  repo: string,
  repoKey: RepoKey,
  labelFilter: string,
  issues: TriageItem[],
  pullRequests: TriageItem[],
): RepoReportSection {
  const epicMap = new Map<number, EpicGroup>();
  const issueByNumber = new Map<number, TriageItem>();
  for (const issue of issues) issueByNumber.set(issue.number, issue);

  // First pass: register epics referenced as parentEpic by any issue this week,
  // or issues that are explicitly epics themselves.
  for (const issue of issues) {
    if (issue.parentEpic) {
      const parentNum = issue.parentEpic.number;
      if (!epicMap.has(parentNum)) {
        epicMap.set(parentNum, {
          epic: issue.parentEpic,
          epicItem: issueByNumber.get(parentNum) ?? null,
          items: [],
        });
      }
      epicMap.get(parentNum)!.items.push(issue);
    } else if (issue.isEpic) {
      if (!epicMap.has(issue.number)) {
        epicMap.set(issue.number, {
          epic: {
            number: issue.number,
            title: issue.title,
            url: issue.url,
            state: issue.state,
            subIssuesTotal: issue.subIssuesTotal || undefined,
            subIssuesCompleted: issue.subIssuesTotal ? issue.subIssuesCompleted : undefined,
          },
          epicItem: issue,
          items: [],
        });
      }
    }
  }

  const standaloneIssues: TriageItem[] = [];
  for (const issue of issues) {
    if (issue.parentEpic) continue;
    if (epicMap.has(issue.number)) continue;
    standaloneIssues.push(issue);
  }

  const sortByRecent = (a: TriageItem, b: TriageItem) => {
    if (a.isNew !== b.isNew) return a.isNew ? -1 : 1;
    return Date.parse(b.updatedAt) - Date.parse(a.updatedAt);
  };

  for (const group of epicMap.values()) {
    group.items.sort(sortByRecent);
  }
  standaloneIssues.sort(sortByRecent);

  const sortedPrs = [...pullRequests].sort((a, b) => {
    const rank = (p: TriageItem) =>
      p.state === "MERGED" ? 0 : p.isNew ? 1 : p.state === "OPEN" ? 2 : 3;
    const rDiff = rank(a) - rank(b);
    if (rDiff !== 0) return rDiff;
    return Date.parse(b.updatedAt) - Date.parse(a.updatedAt);
  });

  const epicGroups = [...epicMap.values()].sort((a, b) => {
    if (b.items.length !== a.items.length) return b.items.length - a.items.length;
    return b.epic.number - a.epic.number;
  });

  const newIssues = issues.filter((i) => i.isNew).length;
  const closedIssues = issues.filter((i) => i.state === "CLOSED").length;
  const updatedIssues = issues.filter((i) => !i.isNew).length;

  return {
    repo,
    repoKey,
    labelFilter,
    epicGroups,
    standaloneIssues,
    pullRequests: sortedPrs,
    stats: {
      totalIssues: issues.length,
      newIssues,
      updatedIssues,
      closedIssues,
      totalPrs: sortedPrs.length,
      newPrs: sortedPrs.filter((p) => p.isNew).length,
      mergedPrs: sortedPrs.filter((p) => p.state === "MERGED").length,
      closedPrs: sortedPrs.filter((p) => p.state === "CLOSED").length,
      openPrs: sortedPrs.filter((p) => p.state === "OPEN").length,
      activeEpics: epicGroups.length,
    },
  };
}

export async function collectWeeklyTriageData(
  options: CollectTriageOptions = {},
): Promise<{
  windowStart: string;
  windowEnd: string;
  sections: RepoReportSection[];
}> {
  const token = options.token ?? process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN;
  if (!token) {
    throw new Error("GITHUB_TOKEN or GH_TOKEN is required to query GitHub GraphQL API.");
  }
  const fetchImpl = options.fetchImpl ?? fetch;
  const now = options.now ?? new Date();
  const windowDays = options.windowDays ?? 7;
  const windowStartDate = new Date(now.getTime() - windowDays * 24 * 60 * 60 * 1000);
  const windowStartMs = windowStartDate.getTime();
  const sinceDateStr = windowStartDate.toISOString().slice(0, 10);

  const sdkQuery = `repo:Azure/azure-sdk-for-js is:issue label:Mgmt-EngSys,Mgmt updated:>=${sinceDateStr}`;
  const tsIssueQuery = `repo:Azure/typespec-azure is:issue label:"emitter:typescript" updated:>=${sinceDateStr}`;
  const tsPrQuery = `repo:Azure/typespec-azure is:pr label:"emitter:typescript" updated:>=${sinceDateStr}`;

  const [sdkRaw, tsIssuesRaw, tsPrsRaw] = await Promise.all([
    runGraphQlSearch(SEARCH_ISSUES_QUERY, sdkQuery, token, fetchImpl),
    runGraphQlSearch(SEARCH_ISSUES_QUERY, tsIssueQuery, token, fetchImpl),
    runGraphQlSearch(SEARCH_PRS_QUERY, tsPrQuery, token, fetchImpl),
  ]);

  const sdkIssues = sdkRaw
    .filter((n): n is RawIssueNode => n.__typename === "Issue")
    .filter((n) => isWithinWindow({ createdAt: n.createdAt, updatedAt: n.updatedAt, closedAt: n.closedAt, mergedAt: null }, windowStartMs))
    .map((n) => normalizeIssue(n, "Azure/azure-sdk-for-js", "sdk", windowStartMs));

  const tsIssues = tsIssuesRaw
    .filter((n): n is RawIssueNode => n.__typename === "Issue")
    .filter((n) => isWithinWindow({ createdAt: n.createdAt, updatedAt: n.updatedAt, closedAt: n.closedAt, mergedAt: null }, windowStartMs))
    .map((n) => normalizeIssue(n, "Azure/typespec-azure", "typespec", windowStartMs));

  const tsPrs = tsPrsRaw
    .filter((n): n is RawPullRequestNode => n.__typename === "PullRequest")
    .filter((n) => isWithinWindow({ createdAt: n.createdAt, updatedAt: n.updatedAt, closedAt: n.closedAt, mergedAt: n.mergedAt }, windowStartMs))
    .map((n) => normalizePr(n, "Azure/typespec-azure", "typespec", windowStartMs));

  const sdkSection = buildRepoSection(
    "Azure/azure-sdk-for-js",
    "sdk",
    "Mgmt-EngSys, Mgmt",
    sdkIssues,
    [],
  );
  const tsSection = buildRepoSection(
    "Azure/typespec-azure",
    "typespec",
    "emitter:typescript",
    tsIssues,
    tsPrs,
  );

  return {
    windowStart: windowStartDate.toISOString(),
    windowEnd: now.toISOString(),
    sections: [sdkSection, tsSection],
  };
}
