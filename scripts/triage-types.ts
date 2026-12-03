export type RepoKey = "sdk" | "typespec";

export interface LinkedPr {
  number: number;
  title: string;
  url: string;
  state: "OPEN" | "CLOSED" | "MERGED";
  mergedAt: string | null;
}

export interface RecentComment {
  author: string;
  createdAt: string;
  body: string;
  url: string;
  kind?: "comment" | "review";
  reviewState?: string;
}

export interface EpicRef {
  number: number;
  title: string;
  url: string;
  state: string;
  subIssuesTotal?: number;
  subIssuesCompleted?: number;
}

export interface TriageItem {
  repo: string;
  repoKey: RepoKey;
  kind: "issue" | "pr";
  number: number;
  title: string;
  url: string;
  state: "OPEN" | "CLOSED" | "MERGED";
  stateReason?: string | null;
  isDraft?: boolean;
  author: string;
  assignees: string[];
  labels: string[];
  createdAt: string;
  updatedAt: string;
  closedAt: string | null;
  mergedAt: string | null;
  isNew: boolean;
  isEpic: boolean;
  parentEpic: EpicRef | null;
  subIssuesTotal: number;
  subIssuesCompleted: number;
  linkedPrs: LinkedPr[];
  closingIssues: Array<{
    number: number;
    title: string;
    url: string;
    state: string;
    parentEpic: EpicRef | null;
  }>;
  recentComments: RecentComment[];
  bodyExcerpt: string;
}

export interface EpicGroup {
  epic: EpicRef;
  epicItem: TriageItem | null;
  items: TriageItem[];
}

export interface RepoReportSection {
  repo: string;
  repoKey: RepoKey;
  labelFilter: string;
  epicGroups: EpicGroup[];
  standaloneIssues: TriageItem[];
  pullRequests: TriageItem[];
  stats: {
    totalIssues: number;
    newIssues: number;
    updatedIssues: number;
    closedIssues: number;
    totalPrs: number;
    newPrs: number;
    mergedPrs: number;
    closedPrs: number;
    openPrs: number;
    activeEpics: number;
  };
}

export interface TriageSummaries {
  executiveSummary: string[];
  itemSummaries: Record<string, string>;
  aiMode: "github-models" | "deterministic-fallback";
  aiModel: string | null;
  aiNote?: string;
}

export interface WeeklyTriageReport {
  reportDate: string;
  generatedAt: string;
  windowStart: string;
  windowEnd: string;
  sections: RepoReportSection[];
  summaries: TriageSummaries;
}

export interface TriageManifestEntry {
  date: string;
  generatedAt: string;
  windowStart: string;
  windowEnd: string;
  aiMode: "github-models" | "deterministic-fallback";
  stats: {
    sdkIssues: number;
    typespecIssues: number;
    typespecPrs: number;
    activeEpics: number;
  };
}

export function itemKey(item: Pick<TriageItem, "repo" | "number">): string {
  return `${item.repo}#${item.number}`;
}
