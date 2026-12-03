import { appendFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { collectWeeklyTriageData } from "./triage-collector.ts";
import { summarizeTriageReport } from "./triage-summarizer.ts";
import {
  renderHtmlReport,
  renderMarkdownReport,
  upsertManifest,
} from "./triage-render.ts";
import type { TriageManifestEntry, WeeklyTriageReport } from "./triage-types.ts";

function formatReportDateUtcPlus8(date: Date): string {
  const shifted = new Date(date.getTime() + 8 * 60 * 60 * 1000);
  return shifted.toISOString().slice(0, 10);
}

async function readManifest(manifestPath: string): Promise<TriageManifestEntry[]> {
  try {
    const raw = await readFile(manifestPath, "utf8");
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed as TriageManifestEntry[];
  } catch (error) {
    if (!(error instanceof Error && "code" in error && error.code === "ENOENT")) {
      console.warn(`Could not read existing manifest at ${manifestPath}:`, error);
    }
  }
  return [];
}

async function main(): Promise<void> {
  const now = new Date();
  const outputDir = resolve(process.env.TRIAGE_OUTPUT_DIR ?? ".tmp/triage");
  const windowDays = Number(process.env.TRIAGE_WINDOW_DAYS ?? "7");
  if (!Number.isFinite(windowDays) || windowDays < 1 || windowDays > 30) {
    throw new Error(`Invalid TRIAGE_WINDOW_DAYS: ${process.env.TRIAGE_WINDOW_DAYS}`);
  }

  console.log(`Collecting weekly triage data (${windowDays}-day window)...`);
  const collected = await collectWeeklyTriageData({ now, windowDays });

  console.log("Summarizing collected items...");
  const summaries = await summarizeTriageReport(collected.sections);

  const reportDate = formatReportDateUtcPlus8(now);
  const report: WeeklyTriageReport = {
    reportDate,
    generatedAt: now.toISOString(),
    windowStart: collected.windowStart,
    windowEnd: collected.windowEnd,
    sections: collected.sections,
    summaries,
  };

  await mkdir(outputDir, { recursive: true });
  const manifestPath = join(outputDir, "manifest.json");
  const existingManifest = await readManifest(manifestPath);
  const manifest = upsertManifest(existingManifest, report);

  const markdown = renderMarkdownReport(report);
  const latestHtml = renderHtmlReport(report, manifest, { isArchiveView: false });
  const archiveHtml = renderHtmlReport(report, manifest, { isArchiveView: true });

  const archiveDir = join(outputDir, reportDate);
  await mkdir(archiveDir, { recursive: true });

  await Promise.all([
    writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8"),
    writeFile(join(outputDir, "index.html"), latestHtml, "utf8"),
    writeFile(join(archiveDir, "index.html"), archiveHtml, "utf8"),
    writeFile(join(archiveDir, "report.md"), markdown, "utf8"),
    writeFile(join(archiveDir, "report.json"), `${JSON.stringify(report, null, 2)}\n`, "utf8"),
  ]);

  if (process.env.GITHUB_STEP_SUMMARY) {
    await appendFile(process.env.GITHUB_STEP_SUMMARY, `${markdown}\n`, "utf8");
  }

  const sdkStats = report.sections.find((s) => s.repoKey === "sdk")?.stats;
  const tsStats = report.sections.find((s) => s.repoKey === "typespec")?.stats;
  console.log(
    `Generated weekly triage report for ${reportDate} (${summaries.aiMode}): ` +
      `SDK JS ${sdkStats?.totalIssues ?? 0} issues, ` +
      `TypeSpec TS ${tsStats?.totalIssues ?? 0} issues & ${tsStats?.totalPrs ?? 0} PRs.`,
  );
  if (summaries.aiNote) {
    console.log(`AI summary note: ${summaries.aiNote}`);
  }
  console.log(`Output written to ${outputDir}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
