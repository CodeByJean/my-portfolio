#!/usr/bin/env node
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, basename, relative } from "node:path";
import { execSync } from "node:child_process";

const ROOT = process.cwd();
const BOOT_TOKEN_LIMIT = 800;
const SPEC_LINE_LIMIT = 50;
const STALE_DAYS_LIMIT = 14;

function walkMarkdown(dir) {
  const results = [];
  if (!existsSync(dir)) return results;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMarkdown(full));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      results.push(full);
    }
  }
  return results;
}

function stripCode(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`[^`\n]+`/g, "");
}

function runCheck() {
  const errors = [];
  const warnings = [];

  // 1. Boot Budget Check
  const agentsPath = join(ROOT, "AGENTS.md");
  const statePath = join(ROOT, ".veta", "memory", "00-state.md");

  let agentsChars = 0;
  let stateChars = 0;
  let stateContent = "";

  if (!existsSync(agentsPath)) {
    errors.push("Missing AGENTS.md at repository root.");
  } else {
    agentsChars = readFileSync(agentsPath, "utf8").length;
  }

  if (!existsSync(statePath)) {
    errors.push("Missing .veta/memory/00-state.md.");
  } else {
    stateContent = readFileSync(statePath, "utf8");
    stateChars = stateContent.length;
  }

  const estimatedTokens = Math.ceil((agentsChars + stateChars) / 4);
  if (estimatedTokens > BOOT_TOKEN_LIMIT) {
    errors.push(
      `Boot budget exceeded: ${estimatedTokens} est. tokens > ${BOOT_TOKEN_LIMIT} limit.`
    );
  }

  // 2. Micro-Spec Cap Check
  const specsDir = join(ROOT, ".veta", "specs");
  const specFiles = walkMarkdown(specsDir);
  for (const file of specFiles) {
    const lines = readFileSync(file, "utf8").split(/\r?\n/).length;
    if (lines > SPEC_LINE_LIMIT) {
      errors.push(
        `Micro-Spec too long (${lines} lines > ${SPEC_LINE_LIMIT}): ${relative(ROOT, file)}`
      );
    }
  }

  // 3. Obsidian Graph Check
  const memoryDir = join(ROOT, ".veta", "memory");
  const memoryFiles = walkMarkdown(memoryDir);
  const noteNames = new Set(
    memoryFiles.map((f) => basename(f, ".md").toLowerCase())
  );

  let totalLinks = 0;
  const brokenLinks = [];
  const linkRegex = /\[\[([^\]|#]+)(?:#[^\]|]+)?(?:\|[^\]]+)?\]\]/g;

  for (const file of memoryFiles) {
    const clean = stripCode(readFileSync(file, "utf8"));
    let match;
    while ((match = linkRegex.exec(clean)) !== null) {
      totalLinks += 1;
      const target = match[1].trim().replace(/\.md$/i, "");
      const targetBase = target.split("/").pop().toLowerCase();
      if (!noteNames.has(targetBase)) {
        brokenLinks.push(`${relative(ROOT, file)} -> [[${match[1]}]]`);
      }
    }
  }

  if (brokenLinks.length > 0) {
    errors.push(`Broken Obsidian wikilinks: ${brokenLinks.join(", ")}`);
  }

  // 4. Freshness Check
  let updatedDateStr = "missing";
  let freshnessStatus = "FAIL (missing updated field)";
  if (stateContent) {
    const dateMatch = stateContent.match(/^updated:\s*(\d{4}-\d{2}-\d{2})/m);
    if (!dateMatch) {
      errors.push("Missing `updated: YYYY-MM-DD` frontmatter in .veta/memory/00-state.md.");
    } else {
      updatedDateStr = dateMatch[1];
      const updatedMs = Date.parse(`${updatedDateStr}T23:59:59Z`);
      freshnessStatus = `OK (${updatedDateStr})`;

      try {
        const gitTs = execSync("git log -1 --format=%ct -- src", {
          cwd: ROOT,
          stdio: ["ignore", "pipe", "ignore"],
        })
          .toString()
          .trim();

        if (gitTs) {
          const latestSrcMs = Number(gitTs) * 1000;
          const diffDays = (latestSrcMs - updatedMs) / (1000 * 60 * 60 * 24);
          if (diffDays > STALE_DAYS_LIMIT) {
            const msg = `00-state.md (${updatedDateStr}) is ${Math.floor(diffDays)} days behind latest src/ commit.`;
            errors.push(msg);
            freshnessStatus = `STALE (${Math.floor(diffDays)}d behind src/)`;
          }
        }
      } catch {
        warnings.push("Git history unavailable; skipped src/ commit freshness diff.");
      }
    }
  }

  // Summary Output
  console.log("\nVETA Check Summary");
  console.log("------------------");
  console.log(`Boot tokens     : ${estimatedTokens} / ${BOOT_TOKEN_LIMIT}`);
  console.log(`Active specs    : ${specFiles.length} (cap: ${SPEC_LINE_LIMIT} lines)`);
  console.log(`Obsidian links  : ${totalLinks} checked, ${brokenLinks.length} broken`);
  console.log(`Memory freshness: ${freshnessStatus}`);

  if (warnings.length > 0) {
    for (const w of warnings) console.warn(`WARN: ${w}`);
  }

  if (errors.length > 0) {
    console.error("\nErrors:");
    for (const e of errors) console.error(`- ${e}`);
    process.exitCode = 1;
    return;
  }

  console.log("\nStatus: PASS\n");
}

const cmd = process.argv[2] || "check";
if (cmd === "check") {
  runCheck();
} else {
  console.error(`Unknown VETA command: ${cmd}. Usage: node .veta/bin/veta.mjs check`);
  process.exitCode = 1;
}
