import {
  itemKey,
  type EpicGroup,
  type RepoReportSection,
  type TriageItem,
  type TriageManifestEntry,
  type WeeklyTriageReport,
} from "./triage-types.ts";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeGitHubUrl(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "https:" && parsed.hostname === "github.com") {
      return parsed.href;
    }
  } catch {
    // fall through
  }
  return "#";
}

function formatDateShort(iso: string): string {
  return iso.slice(0, 10);
}

function statusBadgeLabel(item: TriageItem): { label: string; cssClass: string } {
  if (item.kind === "pr") {
    if (item.state === "MERGED") return { label: "MERGED", cssClass: "badge-merged" };
    if (item.state === "CLOSED") return { label: "CLOSED", cssClass: "badge-closed" };
    if (item.isDraft) return { label: "DRAFT", cssClass: "badge-draft" };
    if (item.isNew) return { label: "NEW PR", cssClass: "badge-new" };
    return { label: "OPEN PR", cssClass: "badge-open" };
  }
  if (item.state === "CLOSED") return { label: "CLOSED", cssClass: "badge-closed" };
  if (item.isNew) return { label: "NEW", cssClass: "badge-new" };
  return { label: "UPDATED", cssClass: "badge-updated" };
}

function renderMarkdownItem(item: TriageItem, summary: string, indent = ""): string {
  const badge = statusBadgeLabel(item).label;
  const assignees = item.assignees.length > 0 ? ` · Assignee: ${item.assignees.map((a) => `@${a}`).join(", ")}` : "";
  const labels = item.labels.length > 0 ? ` · Labels: ${item.labels.map((l) => `\`${l}\``).join(", ")}` : "";
  const lines: string[] = [
    `${indent}- **[${badge}]** [#${item.number} ${item.title}](${safeGitHubUrl(item.url)}) (by @${item.author}, updated ${formatDateShort(item.updatedAt)}${assignees}${labels})`,
  ];
  if (summary) {
    lines.push(`${indent}  - ${summary}`);
  }
  if (item.linkedPrs.length > 0) {
    const prLinks = item.linkedPrs
      .map((pr) => `[#${pr.number}](${safeGitHubUrl(pr.url)}) (${pr.state.toLowerCase()})`)
      .join(", ");
    lines.push(`${indent}  - Linked PRs: ${prLinks}`);
  }
  if (item.closingIssues.length > 0) {
    const issueLinks = item.closingIssues
      .map((ci) => `[#${ci.number}](${safeGitHubUrl(ci.url)}) (${ci.state.toLowerCase()})`)
      .join(", ");
    lines.push(`${indent}  - Closes: ${issueLinks}`);
  }
  return lines.join("\n");
}

export function renderMarkdownReport(report: WeeklyTriageReport): string {
  const lines: string[] = [
    `# Weekly Triage Report (${report.reportDate})`,
    "",
    `Window: \`${formatDateShort(report.windowStart)}\` to \`${formatDateShort(report.windowEnd)}\` · Summary mode: \`${report.summaries.aiMode}\`${report.summaries.aiModel ? ` (\`${report.summaries.aiModel}\`)` : ""}`,
    "",
    "## Executive Summary",
    "",
    ...report.summaries.executiveSummary.map((b) => `- ${b}`),
    "",
  ];

  for (const section of report.sections) {
    lines.push(`## ${section.repo} (\`${section.labelFilter}\`)`);
    lines.push("");

    if (section.epicGroups.length === 0 && section.standaloneIssues.length === 0 && section.pullRequests.length === 0) {
      lines.push("_No activity in the past 7 days._");
      lines.push("");
      continue;
    }

    if (section.epicGroups.length > 0) {
      lines.push("### Epics");
      lines.push("");
      for (const group of section.epicGroups) {
        const progress =
          typeof group.epic.subIssuesTotal === "number" && group.epic.subIssuesTotal > 0
            ? ` (${group.epic.subIssuesCompleted ?? 0}/${group.epic.subIssuesTotal} sub-issues completed)`
            : "";
        lines.push(
          `#### Epic: [#${group.epic.number} ${group.epic.title}](${safeGitHubUrl(group.epic.url)}) \`${group.epic.state}\`${progress}`,
        );
        lines.push("");
        if (group.epicItem) {
          const epicSummary = report.summaries.itemSummaries[itemKey(group.epicItem)] ?? "";
          if (epicSummary) {
            lines.push(`> ${epicSummary}`);
            lines.push("");
          }
        }
        if (group.items.length === 0) {
          lines.push("- _Epic updated this week; no child issues updated this week._");
        } else {
          for (const item of group.items) {
            lines.push(renderMarkdownItem(item, report.summaries.itemSummaries[itemKey(item)] ?? ""));
          }
        }
        lines.push("");
      }
    }

    if (section.standaloneIssues.length > 0) {
      lines.push("### Issues (No Epic)");
      lines.push("");
      for (const item of section.standaloneIssues) {
        lines.push(renderMarkdownItem(item, report.summaries.itemSummaries[itemKey(item)] ?? ""));
      }
      lines.push("");
    }

    if (section.pullRequests.length > 0) {
      lines.push("### Pull Requests");
      lines.push("");
      for (const pr of section.pullRequests) {
        lines.push(renderMarkdownItem(pr, report.summaries.itemSummaries[itemKey(pr)] ?? ""));
      }
      lines.push("");
    }
  }

  return `${lines.join("\n").trimEnd()}\n`;
}

function renderHtmlItemCard(item: TriageItem, summary: string): string {
  const badge = statusBadgeLabel(item);
  const statusFilterKey =
    item.kind === "pr"
      ? item.state === "MERGED"
        ? "merged"
        : item.isNew
          ? "new"
          : item.state.toLowerCase()
      : item.state === "CLOSED"
        ? "closed"
        : item.isNew
          ? "new"
          : "updated";

  const labelsHtml = item.labels
    .map((l) => `<span class="label-chip">${escapeHtml(l)}</span>`)
    .join("");

  const linkedPrsHtml =
    item.linkedPrs.length > 0
      ? `<div class="related-row"><span class="related-label">Linked PRs:</span> ${item.linkedPrs
          .map(
            (pr) =>
              `<a class="related-link" href="${escapeHtml(safeGitHubUrl(pr.url))}" target="_blank" rel="noopener noreferrer">#${pr.number} ${escapeHtml(pr.title)} <span class="mini-state state-${pr.state.toLowerCase()}">${escapeHtml(pr.state)}</span></a>`,
          )
          .join("")}</div>`
      : "";

  const closingIssuesHtml =
    item.closingIssues.length > 0
      ? `<div class="related-row"><span class="related-label">Closes:</span> ${item.closingIssues
          .map(
            (ci) =>
              `<a class="related-link" href="${escapeHtml(safeGitHubUrl(ci.url))}" target="_blank" rel="noopener noreferrer">#${ci.number} ${escapeHtml(ci.title)}</a>`,
          )
          .join("")}</div>`
      : "";

  const assigneesHtml =
    item.assignees.length > 0
      ? `<span>Assignee: ${escapeHtml(item.assignees.map((a) => `@${a}`).join(", "))}</span>`
      : "";

  return `
    <article class="item-card" data-status="${escapeHtml(statusFilterKey)}" data-kind="${escapeHtml(item.kind)}">
      <div class="item-header">
        <span class="badge ${badge.cssClass}">${escapeHtml(badge.label)}</span>
        <a class="item-title" href="${escapeHtml(safeGitHubUrl(item.url))}" target="_blank" rel="noopener noreferrer">
          <span class="item-num">#${item.number}</span> ${escapeHtml(item.title)}
        </a>
      </div>
      <p class="item-summary">${escapeHtml(summary)}</p>
      ${linkedPrsHtml}
      ${closingIssuesHtml}
      <div class="item-meta">
        <span>by @${escapeHtml(item.author)}</span>
        <span>Updated ${escapeHtml(formatDateShort(item.updatedAt))}</span>
        ${item.recentComments.length > 0 ? `<span>${item.recentComments.length} update${item.recentComments.length === 1 ? "" : "s"} this week</span>` : ""}
        ${assigneesHtml}
        <span class="label-list">${labelsHtml}</span>
      </div>
    </article>`;
}

function renderHtmlEpicGroup(group: EpicGroup, summaries: Record<string, string>): string {
  const progress =
    typeof group.epic.subIssuesTotal === "number" && group.epic.subIssuesTotal > 0
      ? `<span class="epic-progress">${group.epic.subIssuesCompleted ?? 0}/${group.epic.subIssuesTotal} completed</span>`
      : "";
  const epicSummary = group.epicItem ? summaries[itemKey(group.epicItem)] : "";
  const epicSummaryHtml = epicSummary
    ? `<p class="epic-summary">${escapeHtml(epicSummary)}</p>`
    : "";
  const itemsHtml =
    group.items.length > 0
      ? group.items.map((item) => renderHtmlItemCard(item, summaries[itemKey(item)] ?? "")).join("")
      : `<p class="empty-note">Epic updated this week; no child issues updated this week.</p>`;

  return `
    <div class="epic-block">
      <div class="epic-header">
        <span class="badge badge-epic">EPIC</span>
        <a class="epic-title" href="${escapeHtml(safeGitHubUrl(group.epic.url))}" target="_blank" rel="noopener noreferrer">
          #${group.epic.number} ${escapeHtml(group.epic.title)}
        </a>
        <span class="mini-state state-${escapeHtml(group.epic.state.toLowerCase())}">${escapeHtml(group.epic.state)}</span>
        ${progress}
      </div>
      ${epicSummaryHtml}
      <div class="epic-items">
        ${itemsHtml}
      </div>
    </div>`;
}

function renderHtmlSection(section: RepoReportSection, summaries: Record<string, string>): string {
  const s = section.stats;
  const repoUrl = `https://github.com/${section.repo}`;
  const hasContent =
    section.epicGroups.length > 0 ||
    section.standaloneIssues.length > 0 ||
    section.pullRequests.length > 0;

  return `
    <section class="repo-section" data-repo="${escapeHtml(section.repoKey)}">
      <div class="section-header">
        <div>
          <h2><a href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(section.repo)}</a></h2>
          <p class="section-sub">Filter: <code>${escapeHtml(section.labelFilter)}</code> · Active in past 7 days</p>
        </div>
        <div class="section-pills">
          <span class="pill">${s.totalIssues} issue${s.totalIssues === 1 ? "" : "s"} (${s.newIssues} new, ${s.closedIssues} closed)</span>
          ${section.repoKey === "typespec" ? `<span class="pill">${s.totalPrs} PR${s.totalPrs === 1 ? "" : "s"} (${s.mergedPrs} merged, ${s.openPrs} open)</span>` : ""}
          ${s.activeEpics > 0 ? `<span class="pill">${s.activeEpics} epic${s.activeEpics === 1 ? "" : "s"}</span>` : ""}
        </div>
      </div>

      ${!hasContent ? `<p class="empty-note">No issues or pull requests were updated in the past 7 days.</p>` : ""}

      ${
        section.epicGroups.length > 0
          ? `<div class="subsection"><h3>Epics &amp; Grouped Issues</h3>${section.epicGroups
              .map((g) => renderHtmlEpicGroup(g, summaries))
              .join("")}</div>`
          : ""
      }

      ${
        section.standaloneIssues.length > 0
          ? `<div class="subsection"><h3>Standalone Issues</h3><div class="item-list">${section.standaloneIssues
              .map((item) => renderHtmlItemCard(item, summaries[itemKey(item)] ?? ""))
              .join("")}</div></div>`
          : ""
      }

      ${
        section.pullRequests.length > 0
          ? `<div class="subsection"><h3>Pull Requests</h3><div class="item-list">${section.pullRequests
              .map((pr) => renderHtmlItemCard(pr, summaries[itemKey(pr)] ?? ""))
              .join("")}</div></div>`
          : ""
      }
    </section>`;
}

export function renderHtmlReport(
  report: WeeklyTriageReport,
  manifest: TriageManifestEntry[],
  options: { isArchiveView?: boolean } = {},
): string {
  const isArchiveView = options.isArchiveView ?? false;
  const archivePrefix = isArchiveView ? "../" : "./";
  const mdHref = isArchiveView ? "./report.md" : `./${report.reportDate}/report.md`;
  const jsonHref = isArchiveView ? "./report.json" : `./${report.reportDate}/report.json`;

  const sdkStats = report.sections.find((s) => s.repoKey === "sdk")?.stats;
  const tsStats = report.sections.find((s) => s.repoKey === "typespec")?.stats;
  const totalEpics = (sdkStats?.activeEpics ?? 0) + (tsStats?.activeEpics ?? 0);

  const archiveOptions = manifest
    .map((entry) => {
      const href = `${archivePrefix}${entry.date}/`;
      const selected = entry.date === report.reportDate ? " selected" : "";
      return `<option value="${escapeHtml(href)}"${selected}>${escapeHtml(entry.date)} (${entry.stats.sdkIssues} SDK, ${entry.stats.typespecIssues} TS issues, ${entry.stats.typespecPrs} TS PRs)</option>`;
    })
    .join("");

  const aiLabel =
    report.summaries.aiMode === "github-models"
      ? `AI summarized (${report.summaries.aiModel ?? "GitHub Models"})`
      : "Deterministic summary";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Weekly Triage Report — ${escapeHtml(report.reportDate)}</title>
  <style>
    :root {
      --bg: #f6f8fa;
      --surface: #ffffff;
      --border: #d0d7de;
      --text: #1f2328;
      --muted: #656d76;
      --accent: #0969da;
      --new-bg: #dafbe1; --new-fg: #116329;
      --updated-bg: #ddf4ff; --updated-fg: #0969da;
      --merged-bg: #fbefff; --merged-fg: #8250df;
      --closed-bg: #ffebe9; --closed-fg: #cf222e;
      --draft-bg: #eaeef2; --draft-fg: #57606a;
      --epic-bg: #fff8c5; --epic-fg: #9a6700;
    }
    @media (prefers-color-scheme: dark) {
      :root {
        --bg: #0d1117;
        --surface: #161b22;
        --border: #30363d;
        --text: #e6edf3;
        --muted: #8b949e;
        --accent: #58a6ff;
        --new-bg: #12261e; --new-fg: #3fb950;
        --updated-bg: #13233a; --updated-fg: #58a6ff;
        --merged-bg: #271a38; --merged-fg: #bc8cff;
        --closed-bg: #321619; --closed-fg: #f85149;
        --draft-bg: #21262d; --draft-fg: #8b949e;
        --epic-bg: #2e2410; --epic-fg: #e3b341;
      }
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0;
      background: var(--bg);
      color: var(--text);
      font: 15px/1.55 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    }
    .container { max-width: 1080px; margin: 0 auto; padding: 28px 20px 64px; }
    header.topbar {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start;
      gap: 16px; margin-bottom: 24px; padding-bottom: 18px; border-bottom: 1px solid var(--border);
    }
    h1 { margin: 0 0 6px; font-size: 1.65rem; line-height: 1.25; }
    .subtitle { margin: 0; color: var(--muted); font-size: 0.92rem; }
    .controls { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
    select, .btn-link {
      background: var(--surface); color: var(--text); border: 1px solid var(--border);
      border-radius: 6px; padding: 6px 10px; font-size: 0.88rem; text-decoration: none;
    }
    .btn-link:hover { border-color: var(--accent); color: var(--accent); }
    .kpi-grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
      gap: 12px; margin-bottom: 22px;
    }
    .kpi-card {
      background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 14px 16px;
    }
    .kpi-label { font-size: 0.8rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.04em; }
    .kpi-value { font-size: 1.65rem; font-weight: 700; margin: 4px 0 2px; }
    .kpi-sub { font-size: 0.82rem; color: var(--muted); }
    .exec-card {
      background: var(--surface); border: 1px solid var(--border); border-left: 4px solid var(--accent);
      border-radius: 8px; padding: 16px 20px; margin-bottom: 22px;
    }
    .exec-card h2 { margin: 0 0 10px; font-size: 1.08rem; }
    .exec-card ul { margin: 0; padding-left: 20px; }
    .exec-card li { margin-bottom: 6px; }
    .filter-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 22px; }
    .filter-btn {
      background: var(--surface); color: var(--text); border: 1px solid var(--border);
      border-radius: 999px; padding: 5px 13px; font-size: 0.85rem; cursor: pointer;
    }
    .filter-btn.active { background: var(--accent); color: #fff; border-color: var(--accent); }
    .repo-section {
      background: var(--surface); border: 1px solid var(--border); border-radius: 10px;
      padding: 20px; margin-bottom: 24px;
    }
    .section-header {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline;
      gap: 10px; padding-bottom: 12px; margin-bottom: 16px; border-bottom: 1px solid var(--border);
    }
    .section-header h2 { margin: 0; font-size: 1.25rem; }
    .section-header h2 a { color: var(--text); text-decoration: none; }
    .section-header h2 a:hover { color: var(--accent); text-decoration: underline; }
    .section-sub { margin: 4px 0 0; color: var(--muted); font-size: 0.86rem; }
    .section-pills { display: flex; flex-wrap: wrap; gap: 6px; }
    .pill {
      background: var(--bg); border: 1px solid var(--border); border-radius: 999px;
      padding: 3px 10px; font-size: 0.8rem; color: var(--muted);
    }
    .subsection { margin-top: 18px; }
    .subsection h3 { margin: 0 0 12px; font-size: 1rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.04em; }
    .epic-block {
      border: 1px solid var(--border); border-radius: 8px; padding: 14px 16px;
      margin-bottom: 14px; background: var(--bg);
    }
    .epic-header { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 8px; }
    .epic-title { font-weight: 600; color: var(--text); text-decoration: none; font-size: 1rem; }
    .epic-title:hover { color: var(--accent); text-decoration: underline; }
    .epic-progress { font-size: 0.82rem; color: var(--muted); }
    .epic-summary { margin: 4px 0 10px; font-size: 0.9rem; color: var(--muted); }
    .epic-items, .item-list { display: flex; flex-direction: column; gap: 10px; }
    .item-card {
      background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 12px 14px;
    }
    .item-card.hidden { display: none; }
    .item-header { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; }
    .item-title { font-weight: 600; color: var(--text); text-decoration: none; }
    .item-title:hover { color: var(--accent); text-decoration: underline; }
    .item-num { color: var(--muted); font-weight: 500; }
    .item-summary { margin: 6px 0 8px; font-size: 0.92rem; }
    .related-row { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-bottom: 8px; font-size: 0.85rem; }
    .related-label { color: var(--muted); font-weight: 600; }
    .related-link {
      background: var(--bg); border: 1px solid var(--border); border-radius: 6px;
      padding: 2px 8px; color: var(--accent); text-decoration: none;
    }
    .related-link:hover { text-decoration: underline; }
    .item-meta { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; font-size: 0.8rem; color: var(--muted); }
    .label-list { display: flex; flex-wrap: wrap; gap: 4px; }
    .label-chip {
      background: var(--bg); border: 1px solid var(--border); border-radius: 999px;
      padding: 1px 7px; font-size: 0.75rem;
    }
    .badge {
      display: inline-block; padding: 2px 7px; border-radius: 999px;
      font-size: 0.72rem; font-weight: 700; letter-spacing: 0.03em;
    }
    .badge-new { background: var(--new-bg); color: var(--new-fg); }
    .badge-updated, .badge-open { background: var(--updated-bg); color: var(--updated-fg); }
    .badge-merged { background: var(--merged-bg); color: var(--merged-fg); }
    .badge-closed { background: var(--closed-bg); color: var(--closed-fg); }
    .badge-draft { background: var(--draft-bg); color: var(--draft-fg); }
    .badge-epic { background: var(--epic-bg); color: var(--epic-fg); }
    .mini-state { font-size: 0.72rem; font-weight: 600; padding: 1px 5px; border-radius: 4px; }
    .state-open { background: var(--new-bg); color: var(--new-fg); }
    .state-merged { background: var(--merged-bg); color: var(--merged-fg); }
    .state-closed { background: var(--closed-bg); color: var(--closed-fg); }
    .empty-note { color: var(--muted); font-style: italic; margin: 6px 0; }
    footer { margin-top: 32px; color: var(--muted); font-size: 0.82rem; text-align: center; }
  </style>
</head>
<body>
  <div class="container">
    <header class="topbar">
      <div>
        <h1>Weekly Triage Report</h1>
        <p class="subtitle">
          Week ending <strong>${escapeHtml(report.reportDate)}</strong>
          · Window: ${escapeHtml(formatDateShort(report.windowStart))} → ${escapeHtml(formatDateShort(report.windowEnd))}
          · ${escapeHtml(aiLabel)}
        </p>
      </div>
      <div class="controls">
        ${isArchiveView ? `<a class="btn-link" href="../">Latest Report</a>` : ""}
        ${manifest.length > 0 ? `<select id="archive-select" aria-label="Select report week">${archiveOptions}</select>` : ""}
        <a class="btn-link" href="${escapeHtml(mdHref)}">Markdown</a>
        <a class="btn-link" href="${escapeHtml(jsonHref)}">JSON</a>
      </div>
    </header>

    <section class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">SDK JS Issues</div>
        <div class="kpi-value">${sdkStats?.totalIssues ?? 0}</div>
        <div class="kpi-sub">${sdkStats?.newIssues ?? 0} new · ${sdkStats?.updatedIssues ?? 0} updated · ${sdkStats?.closedIssues ?? 0} closed</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">TypeSpec TS Issues</div>
        <div class="kpi-value">${tsStats?.totalIssues ?? 0}</div>
        <div class="kpi-sub">${tsStats?.newIssues ?? 0} new · ${tsStats?.updatedIssues ?? 0} updated · ${tsStats?.closedIssues ?? 0} closed</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">TypeSpec TS PRs</div>
        <div class="kpi-value">${tsStats?.totalPrs ?? 0}</div>
        <div class="kpi-sub">${tsStats?.mergedPrs ?? 0} merged · ${tsStats?.newPrs ?? 0} new · ${tsStats?.openPrs ?? 0} open</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Active Epics</div>
        <div class="kpi-value">${totalEpics}</div>
        <div class="kpi-sub">Grouped across both repos</div>
      </div>
    </section>

    <section class="exec-card">
      <h2>Executive Summary</h2>
      <ul>
        ${report.summaries.executiveSummary.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
      </ul>
      ${report.summaries.aiNote ? `<p class="subtitle" style="margin-top:8px;">Note: ${escapeHtml(report.summaries.aiNote)}</p>` : ""}
    </section>

    <div class="filter-bar" role="group" aria-label="Filter items">
      <button class="filter-btn active" data-filter="all" type="button">All items</button>
      <button class="filter-btn" data-filter="new" type="button">New this week</button>
      <button class="filter-btn" data-filter="updated" type="button">Updated</button>
      <button class="filter-btn" data-filter="merged" type="button">Merged PRs</button>
      <button class="filter-btn" data-filter="closed" type="button">Closed</button>
    </div>

    ${report.sections.map((section) => renderHtmlSection(section, report.summaries.itemSummaries)).join("")}

    <footer>
      Generated at ${escapeHtml(report.generatedAt)} · Only items active in the past 7 days are included.
    </footer>
  </div>
  <script>
    const sel = document.getElementById("archive-select");
    if (sel) {
      sel.addEventListener("change", () => {
        if (sel.value) window.location.href = sel.value;
      });
    }
    const buttons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".item-card");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const f = btn.getAttribute("data-filter");
        cards.forEach((card) => {
          const st = card.getAttribute("data-status");
          card.classList.toggle("hidden", f !== "all" && st !== f);
        });
      });
    });
  </script>
</body>
</html>
`;
}

export function upsertManifest(
  existing: TriageManifestEntry[],
  report: WeeklyTriageReport,
): TriageManifestEntry[] {
  const sdkStats = report.sections.find((s) => s.repoKey === "sdk")?.stats;
  const tsStats = report.sections.find((s) => s.repoKey === "typespec")?.stats;
  const entry: TriageManifestEntry = {
    date: report.reportDate,
    generatedAt: report.generatedAt,
    windowStart: report.windowStart,
    windowEnd: report.windowEnd,
    aiMode: report.summaries.aiMode,
    stats: {
      sdkIssues: sdkStats?.totalIssues ?? 0,
      typespecIssues: tsStats?.totalIssues ?? 0,
      typespecPrs: tsStats?.totalPrs ?? 0,
      activeEpics: (sdkStats?.activeEpics ?? 0) + (tsStats?.activeEpics ?? 0),
    },
  };
  const filtered = existing.filter((e) => e.date !== entry.date);
  return [entry, ...filtered].sort((a, b) => b.date.localeCompare(a.date));
}
