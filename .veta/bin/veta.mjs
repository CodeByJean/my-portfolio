#!/usr/bin/env node
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, basename, relative } from "node:path";
import { execSync, execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const CONFIG_PATH = join(ROOT, ".veta", "config.json");
let config = {};
try {
  if (existsSync(CONFIG_PATH)) config = JSON.parse(readFileSync(CONFIG_PATH, "utf8"));
} catch (err) {
  console.error(`Invalid .veta/config.json: ${err.message}`);
  process.exit(1);
}
if (config.verify !== undefined && !Array.isArray(config.verify)) {
  console.error('Invalid .veta/config.json: "verify" must be a list of commands.');
  process.exit(1);
}
const TIMEOUT_MIN = config.timeoutMinutes ?? 10;
const BOOT_TOKEN_LIMIT = config.limits?.bootTokens ?? 800;
const SPEC_LINE_LIMIT = config.limits?.specLines ?? 50;
const SRC_DIRS = config.srcDirs ?? ["src"];
const VERIFY = config.verify ?? [];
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

async function runCheck() {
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
    const block = readFileSync(agentsPath, "utf8").match(/<!-- veta:start -->[\s\S]*?<!-- veta:end -->/);
    if (!block) errors.push("AGENTS.md has no VETA block. Run: veta-flow update");
    agentsChars = block ? block[0].length : 0;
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
        const gitTs = execFileSync("git", ["log", "-1", "--format=%ct", "--", ...SRC_DIRS], {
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

  // 5. Project rules (optional): .veta/checks.mjs exports default (root) => string[]
  const checksPath = join(ROOT, ".veta", "checks.mjs");
  if (existsSync(checksPath)) {
    const { default: projectChecks } = await import(pathToFileURL(checksPath).href);
    errors.push(...projectChecks(ROOT));
  }

  // 6. Project verification: the commands declared in .veta/config.json
  if (VERIFY.length === 0) {
    warnings.push("No verify commands in .veta/config.json: your code was NOT tested.");
  }
  for (const command of VERIFY) {
    console.log(`\n> ${command}`);
    try {
      execSync(command, { cwd: ROOT, stdio: "inherit", timeout: TIMEOUT_MIN * 60_000 });
    } catch {
      errors.push(`Verification failed: ${command}`);
    }
  }

  // 7. History: every archived spec must say how it ended
  for (const file of walkMarkdown(join(ROOT, ".veta", "history"))) {
    const result = readFileSync(file, "utf8").split(/^## Result[ \t]*$/m)[1];
    if (!result?.trim()) errors.push(`Archived spec without Result: ${relative(ROOT, file)}`);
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

  console.log(VERIFY.length ? "\nStatus: PASS\n" : "\nStatus: STRUCTURE OK (code not verified)\n");
}

const cmd = process.argv[2] || "check";
if (cmd === "check") {
  await runCheck();
} else {
  console.error(`Unknown VETA command: ${cmd}. Usage: node .veta/bin/veta.mjs check`);
  process.exitCode = 1;
}
